// Cas pratique « Driver LED à courant constant » : alimentation 24 V → régulateur abaisseur à hystérésis de type PT4115
// (MOSFET interne côté masse, R_DS(on) ≈ 0,6 Ω, seuils 115 / 85 mV sur R_S) → trois LED blanches de puissance en série
// (≈ 3,15 V à 1 A chacune, ≈ 10 W) → inductance 68 µH → interrupteur ; diode Schottky de roue libre vers V_IN.
// Le courant d'inductance est intégré pas à pas (avec retard du comparateur et saturation de L) ; le point thermique
// (jonction ↔ radiateur) est résolu par itération. Unités SI.
import { BiText, Lang } from '../types';
import { VoltageCalcReport } from './voltageCalculations';
import { ScopePlot } from './inductorPhysics';

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });
const f1 = (x: number, d = 1) => x.toFixed(d);

export type LdProbe = 'il' | 'dim' | 'iv' | 'temp';
export type LdDimMode = 'pwm' | 'analog';
export type LdFault = 'none' | 'led-short' | 'rs-low' | 'l-sat';
export type LdMode = 'off' | 'reg' | 'dropout';

export const LD = {
  nLed: 3,
  /** LED : V = nVT·ln(1 + I/I_s) + R_d·I + k_T·(T_j − 25) */
  nVt: 0.0514,
  iS: 3.2e-25,
  rD: 0.25,
  kT: -0.002,
  rs: 0.1,
  rsBad: 0.068,
  vHi: 0.115,
  vLo: 0.085,
  td: 200e-9,
  rds: 0.6,
  vd: 0.42,
  rdD: 0.05,
  dcr: 0.15,
  isat: 1.5,
  isatBad: 0.9,
  satFrac: 0.25,
  tsw: 20e-9,
  vUvlo: 6,
  fDim: 500,
  /** jonction → étoile/radiateur, par LED (K/W) */
  rthJ: 6,
  /** constante de temps du radiateur (s) */
  tauHs: 150,
  tAmb: 25,
  /** flux d'une LED à 1 A et 25 °C (lm) */
  phi0: 320,
  kPhi: 0.003,
  /** part de la puissance électrique des LED convertie en lumière */
  lightFrac: 0.35,
  tjMax: 125,
};

export interface LdSimParams {
  chapterId: number;
  exampleId: string;
  vin: number;
  /** niveau de gradation 0…1 */
  dim: number;
  dimMode: LdDimMode;
  /** inductance (H) */
  l: number;
  /** résistance thermique du radiateur vers l'air (K/W) */
  rth: number;
  probe: LdProbe;
  fault: LdFault;
}

export function createDefaultLdParams(o: Partial<LdSimParams> = {}): LdSimParams {
  return { chapterId: 1, exampleId: '', vin: 24, dim: 1, dimMode: 'pwm', l: 68e-6, rth: 6, probe: 'il', fault: 'none', ...o };
}

/** Tension d'une LED (V) à courant i et température de jonction tj. */
export function ledV(i: number, tj: number) {
  const ii = Math.max(0, i);
  return LD.nVt * Math.log(1 + ii / LD.iS) + LD.rD * ii + LD.kT * (tj - LD.tAmb);
}

/** Courant d'une LED à tension v (inversion par dichotomie). */
export function ledI(v: number, tj: number) {
  if (ledV(0, tj) >= v) return 0;
  let lo = 0;
  let hi = 10;
  for (let k = 0; k < 60; k++) {
    const m = (lo + hi) / 2;
    if (ledV(m, tj) > v) hi = m;
    else lo = m;
  }
  return (lo + hi) / 2;
}

export interface LdValues {
  nOn: number;
  rsEff: number;
  iSet: number;
  iHi: number;
  iLo: number;
  /** courant moyen pendant la conduction (A) */
  iOn: number;
  /** courant moyen des LED (avec gradation PWM) (A) */
  iAvg: number;
  iPk: number;
  iVal: number;
  dI: number;
  f: number;
  d: number;
  vLed: number;
  pLed: number;
  pIn: number;
  pSw: number;
  pCond: number;
  pD: number;
  pRs: number;
  pL: number;
  pLoss: number;
  eta: number;
  tj: number;
  ths: number;
  flux: number;
  fluxRel: number;
  lm: number;
  err: number;
}

export interface LdWave {
  /** fenêtre de découpage : t (µs), i_L, v_sw */
  zt: number[];
  zi: number[];
  zsw: number[];
  sat: boolean;
}

export interface LdCard {
  label: BiText;
  value: string;
  tone: 'orange' | 'rose' | 'amber' | 'sky' | 'emerald' | 'indigo' | 'stone';
}

export interface LdSimReadout {
  mode: LdMode;
  v: LdValues;
  cards: LdCard[];
  status: BiText;
  warning?: BiText;
  plot: ScopePlot;
  wave: LdWave;
}

const lOf = (p: LdSimParams, i: number) => {
  const isat = p.fault === 'l-sat' ? LD.isatBad : LD.isat;
  const x = (Math.max(0, i) / isat) ** 10;
  return p.l * (LD.satFrac + (1 - LD.satFrac) / (1 + x));
};

interface Run {
  ok: boolean;
  zt: number[];
  zi: number[];
  zsw: number[];
  iOn: number;
  i2: number;
  iPk: number;
  iVal: number;
  f: number;
  d: number;
  iSwRms2: number;
  iDAvg: number;
  vLedAvg: number;
  sat: boolean;
}

/** Intègre le hacheur à hystérésis jusqu'au régime établi ; renvoie les trois dernières périodes. */
function simulate(p: LdSimParams, nOn: number, rsEff: number, iHi: number, iLo: number, tj: number): Run {
  const vS = (i: number) => nOn * ledV(i, tj);
  // pas d'intégration : ~1/400 de la plus courte demi-période estimée
  const su0 = Math.max(1e3, (p.vin - vS(iHi)) / lOf(p, iHi));
  const sd0 = (vS(iHi) + LD.vd) / lOf(p, iHi);
  const dt = Math.max(2e-10, Math.min(5e-9, ((iHi - iLo) / Math.max(su0, sd0)) / 400));
  const tMax = 600e-6;
  let t = 0;
  let i = iLo;
  let on = true;
  let pend = -1;
  const edges: { t: number; on: boolean }[] = [{ t: 0, on: true }];
  const tr: { t: number; i: number; on: boolean }[] = [];
  let sat = false;
  while (t < tMax) {
    const L = lOf(p, i);
    if (L < 0.7 * p.l) sat = true;
    const vLed = vS(i);
    const di = on ? (p.vin - vLed - i * (rsEff + LD.rds + LD.dcr)) / L : -(vLed + (i > 0 ? LD.vd + LD.rdD * i : 0) + i * (rsEff + LD.dcr)) / L;
    i = Math.max(0, i + di * dt);
    t += dt;
    if (pend < 0) {
      if (on && i >= iHi) pend = t + LD.td;
      else if (!on && i <= iLo) pend = t + LD.td;
    } else if (t >= pend) {
      on = !on;
      pend = -1;
      edges.push({ t, on });
    }
    tr.push({ t, i, on });
    if (edges.length >= 24) break;
    // régime de saturation du rapport cyclique : courant stabilisé sous le seuil haut
    if (on && pend < 0 && Math.abs(di) * dt < 1e-9 && t > 50e-6) break;
  }
  const rises = edges.filter((e) => e.on);
  if (rises.length < 6)
    return { ok: false, zt: [], zi: [], zsw: [], iOn: i, i2: i * i, iPk: i, iVal: i, f: 0, d: 1, iSwRms2: i * i, iDAvg: 0, vLedAvg: vS(i), sat };
  const t0 = rises[rises.length - 4].t;
  const t1 = rises[rises.length - 1].t;
  const seg = tr.filter((q) => q.t >= t0 && q.t <= t1);
  let sI = 0;
  let sI2 = 0;
  let sSw = 0;
  let sD = 0;
  let sV = 0;
  let tOn = 0;
  let iPk = 0;
  let iVal = Infinity;
  for (const q of seg) {
    sI += q.i;
    sI2 += q.i * q.i;
    sV += vS(q.i);
    if (q.on) {
      sSw += q.i * q.i;
      tOn++;
    } else sD += q.i;
    iPk = Math.max(iPk, q.i);
    iVal = Math.min(iVal, q.i);
  }
  const n = seg.length;
  const step = Math.max(1, Math.floor(n / 600));
  const zt: number[] = [];
  const zi: number[] = [];
  const zsw: number[] = [];
  for (let k = 0; k < n; k += step) {
    const q = seg[k];
    zt.push((q.t - t0) * 1e6);
    zi.push(q.i);
    // nœud SW (drain du MOSFET interne) : ≈ 0 en conduction, V_IN + V_D en roue libre (0 → V_IN − V_LED si i = 0)
    zsw.push(q.on ? q.i * LD.rds : q.i > 0 ? p.vin + LD.vd : p.vin - vS(0));
  }
  return { ok: true, zt, zi, zsw, iOn: sI / n, i2: sI2 / n, iPk, iVal, f: 3 / (t1 - t0), d: tOn / n, iSwRms2: sSw / n, iDAvg: sD / n, vLedAvg: sV / n, sat };
}

export function computeLdSimulation(p: LdSimParams): LdSimReadout {
  const nOn = p.fault === 'led-short' ? LD.nLed - 1 : LD.nLed;
  const rsEff = p.fault === 'rs-low' ? LD.rsBad : LD.rs;
  const lvl = Math.max(0, Math.min(1, p.dim));
  const ana = p.dimMode === 'analog' ? lvl : 1;
  const duty = p.dimMode === 'pwm' ? lvl : 1;
  const iSet = (0.1 / rsEff) * ana;
  const iHi = (LD.vHi / rsEff) * ana;
  const iLo = (LD.vLo / rsEff) * ana;
  const off = p.vin < LD.vUvlo || lvl <= 0.005;
  let mode: LdMode = off ? 'off' : 'reg';
  let tj = LD.tAmb;
  let ths = LD.tAmb;
  let run: Run | null = null;
  let iOn = 0;
  let i2 = 0;
  let vLed = 0;
  let pSw = 0;
  let pCond = 0;
  let pD = 0;
  let pRs = 0;
  let pL = 0;
  let f = 0;
  let d = 0;
  let pLedOn = 0;
  if (!off) {
    for (let it = 0; it < 6; it++) {
      run = simulate(p, nOn, rsEff, iHi, iLo, tj);
      if (!run.ok) {
        // dropout : V_IN trop faible, le MOSFET reste fermé ; I = solution de V_IN = n·V_LED(I) + I·(R_S + R_DS + DCR)
        mode = 'dropout';
        let lo = 0;
        let hi = 3;
        for (let k = 0; k < 60; k++) {
          const m = (lo + hi) / 2;
          if (nOn * ledV(m, tj) + m * (rsEff + LD.rds + LD.dcr) > p.vin) hi = m;
          else lo = m;
        }
        iOn = (lo + hi) / 2;
        i2 = iOn * iOn;
        f = 0;
        d = 1;
        pCond = i2 * LD.rds;
        pSw = 0;
        pD = 0;
        vLed = nOn * ledV(iOn, tj);
      } else {
        mode = 'reg';
        iOn = run.iOn;
        i2 = run.i2;
        f = run.f;
        d = run.d;
        pCond = run.iSwRms2 * LD.rds;
        pSw = p.vin * iOn * LD.tsw * f;
        pD = run.iDAvg * LD.vd + (i2 - run.iSwRms2) * LD.rdD;
        vLed = run.vLedAvg;
      }
      pRs = i2 * rsEff;
      pL = i2 * LD.dcr;
      pLedOn = vLed * iOn + nOn * LD.rD * Math.max(0, i2 - iOn * iOn);
      const heatPer = (duty * pLedOn * (1 - LD.lightFrac)) / nOn;
      ths = LD.tAmb + heatPer * nOn * p.rth;
      const tjN = ths + heatPer * LD.rthJ;
      if (Math.abs(tjN - tj) < 0.05) {
        tj = tjN;
        break;
      }
      tj = tjN;
    }
  }
  // gradation PWM : montée du courant à chaque front (le courant part de 0) — perte de ~t_r/T_dim sur la moyenne
  const su = run && run.ok ? (p.vin - vLed) / lOf(p, iOn / 2) : 0;
  const tRise = su > 0 ? iLo / su : 0;
  const dimEff = p.dimMode === 'pwm' && !off ? Math.max(0, duty - (tRise * LD.fDim) / 2) : duty;
  const scaleP = off ? 0 : dimEff;
  const pLed = pLedOn * scaleP;
  const pLossOn = pSw + pCond + pD + pRs + pL + p.vin * 1e-4;
  const pLoss = off ? 0 : pLossOn * scaleP + p.vin * 1e-4 * (1 - scaleP);
  const pIn = pLed + pLoss;
  const iAvg = iOn * scaleP;
  const lmPer = off ? 0 : LD.phi0 * Math.max(0, iOn) ** 0.9 * (1 - LD.kPhi * (tj - LD.tAmb));
  const lm = lmPer * nOn * scaleP;
  const lmRef = LD.phi0 * LD.nLed;
  const v: LdValues = {
    nOn,
    rsEff,
    iSet,
    iHi,
    iLo,
    iOn,
    iAvg,
    iPk: run && run.ok ? run.iPk : iOn,
    iVal: run && run.ok ? run.iVal : iOn,
    dI: run && run.ok ? run.iPk - run.iVal : 0,
    f,
    d,
    vLed,
    pLed,
    pIn,
    pSw: pSw * scaleP,
    pCond: pCond * scaleP,
    pD: pD * scaleP,
    pRs: pRs * scaleP,
    pL: pL * scaleP,
    pLoss,
    eta: pIn > 0 ? pLed / pIn : 0,
    tj,
    ths,
    flux: lm,
    fluxRel: lm / lmRef,
    lm: lmPer,
    err: iSet > 0 && mode === 'reg' ? iOn / iSet - 1 : 0,
  };
  const W: LdWave = { zt: run?.zt ?? [], zi: run?.zi ?? [], zsw: run?.zsw ?? [], sat: !!run?.sat };
  const cards = buildCards(p, v, mode);
  const { status, warning } = buildStatus(p, v, mode, W);
  return { mode, v, cards, status, warning, plot: buildPlot(p, v, mode, W, tRise), wave: W };
}

export const fmtA = (a: number) => (Math.abs(a) < 1 ? `${(a * 1e3).toFixed(0)} mA` : `${a.toPrecision(3)} A`);
export const fmtW = (w: number) => (w < 1 ? `${(w * 1e3).toFixed(0)} mW` : `${w.toPrecision(3)} W`);
export const fmtHz = (f: number) => (f >= 1e6 ? `${(f / 1e6).toPrecision(3)} MHz` : `${(f / 1e3).toPrecision(3)} kHz`);

function buildCards(p: LdSimParams, v: LdValues, mode: LdMode): LdCard[] {
  const on = mode !== 'off';
  return [
    { label: bi('Courant des LED', 'تيار الصمامات', 'LED current'), value: on ? fmtA(v.iAvg) : '0 mA', tone: v.iOn > 1.2 ? 'rose' : 'orange' },
    { label: bi('Tension des LED', 'جهد الصمامات', 'LED voltage'), value: on ? `${f1(v.vLed, 2)} V (${v.nOn} LED)` : '—', tone: 'sky' },
    { label: bi('Ondulation / fréquence', 'التموّج / التردد', 'Ripple / frequency'), value: mode === 'reg' ? `±${f1((v.dI / 2) * 1e3, 0)} mA · ${fmtHz(v.f)}` : '—', tone: 'amber' },
    { label: bi('Rapport cyclique', 'نسبة الدور', 'Duty cycle'), value: on ? `${f1(v.d * 100, 0)} %` : '—', tone: 'stone' },
    { label: bi('Rendement', 'المردود', 'Efficiency'), value: on && v.pIn > 0.05 ? `${f1(v.eta * 100, 1)} %` : '—', tone: 'emerald' },
    { label: bi('Puissance LED / entrée', 'قدرة الصمامات / المدخل', 'LED / input power'), value: `${fmtW(v.pLed)} / ${fmtW(v.pIn)}`, tone: 'indigo' },
    { label: bi('Jonction / radiateur', 'الوصلة / المبدّد', 'Junction / heatsink'), value: `${f1(v.tj, 0)} / ${f1(v.ths, 0)} °C`, tone: v.tj > LD.tjMax ? 'rose' : v.tj > 90 ? 'amber' : 'stone' },
    { label: bi('Flux lumineux', 'التدفّق الضوئي', 'Luminous flux'), value: `${f1(v.flux, 0)} lm (${f1(v.fluxRel * 100, 0)} %)`, tone: 'amber' },
  ];
  void p;
}

function buildStatus(p: LdSimParams, v: LdValues, mode: LdMode, w: LdWave): { status: BiText; warning?: BiText } {
  const warns: BiText[] = [];
  if (p.fault === 'led-short')
    warns.push(
      bi(
        `LED 2 en court-circuit : la chaîne ne compte plus que ${v.nOn} LED (${f1(v.vLed, 2)} V). Le régulateur garde ${fmtA(v.iOn)} : les deux LED restantes ne souffrent pas, mais la lumière baisse d’un tiers. En mode diode, la LED défectueuse mesure ≈ 0 V au lieu de ≈ 2,5 V.`,
        `الصمام 2 في قصر: لم يبقَ في السلسلة إلا ${v.nOn} صمامان (${f1(v.vLed, 2)} V). يحافظ المنظّم على ${fmtA(v.iOn)}: لا يتضرّر الصمامان الباقيان، لكن الضوء ينخفض بالثلث. في وضع الدايود يقيس الصمام المعطوب ≈ 0 V بدل ≈ 2,5 V.`,
        `LED 2 shorted: the string only has ${v.nOn} LEDs left (${f1(v.vLed, 2)} V). The regulator keeps ${fmtA(v.iOn)}: the two remaining LEDs are not stressed, but light drops by a third. In diode mode, the faulty LED reads ≈ 0 V instead of ≈ 2.5 V.`
      )
    );
  if (p.fault === 'rs-low')
    warns.push(
      bi(
        `R_S remplacée par une 0,068 Ω (marquage R068 au lieu de R100) : le seuil devient 100 mV / 0,068 Ω = ${fmtA(0.1 / LD.rsBad)}. Les LED reçoivent ${fmtA(v.iOn)}, leur jonction monte à ${f1(v.tj, 0)} °C.`,
        `استُبدلت R_S بمقاومة 0,068 Ω (الرمز R068 بدل R100): تصير العتبة 100 mV / 0,068 Ω = ${fmtA(0.1 / LD.rsBad)}. تتلقّى الصمامات ${fmtA(v.iOn)} وترتفع حرارة وصلتها إلى ${f1(v.tj, 0)} °C.`,
        `R_S replaced by a 0.068 Ω part (marking R068 instead of R100): the threshold becomes 100 mV / 0.068 Ω = ${fmtA(0.1 / LD.rsBad)}. The LEDs get ${fmtA(v.iOn)} and their junction rises to ${f1(v.tj, 0)} °C.`
      )
    );
  if (p.fault === 'l-sat' && w.sat)
    warns.push(
      bi(
        `Inductance saturée (I_sat = ${LD.isatBad} A) : au-dessus de ${LD.isatBad} A, L s’effondre à ${LD.satFrac * 100} % et le courant monte en flèche pendant le retard du comparateur. Crête ${fmtA(v.iPk)}, fréquence ${fmtHz(v.f)}.`,
        `الوشيعة مشبَعة (I_sat = ${LD.isatBad} A): فوق ${LD.isatBad} A تنهار L إلى ${LD.satFrac * 100} % ويقفز التيار خلال تأخّر المقارن. الذروة ${fmtA(v.iPk)} والتردد ${fmtHz(v.f)}.`,
        `Saturated inductor (I_sat = ${LD.isatBad} A): above ${LD.isatBad} A, L collapses to ${LD.satFrac * 100} % and current shoots up during the comparator delay. Peak ${fmtA(v.iPk)}, frequency ${fmtHz(v.f)}.`
      )
    );
  if (p.fault !== 'l-sat' && w.sat)
    warns.push(bi(`L’inductance sature : crête ${fmtA(v.iPk)}.`, `الوشيعة تتشبّع: الذروة ${fmtA(v.iPk)}.`, `The inductor saturates: peak ${fmtA(v.iPk)}.`));
  if (v.tj > LD.tjMax)
    warns.push(
      bi(
        `Jonction à ${f1(v.tj, 0)} °C > ${LD.tjMax} °C : la LED vieillit très vite (perte de flux, jaunissement du luminophore).`,
        `الوصلة عند ${f1(v.tj, 0)} °C > ${LD.tjMax} °C: يشيخ الصمام بسرعة كبيرة (فقدان التدفّق واصفرار الفوسفور).`,
        `Junction at ${f1(v.tj, 0)} °C > ${LD.tjMax} °C: the LED ages very fast (flux loss, yellowing phosphor).`
      )
    );
  const warning = warns.length ? { fr: warns.map((x) => x.fr).join(' '), ar: warns.map((x) => x.ar).join(' '), en: warns.map((x) => x.en).join(' ') } : undefined;
  if (mode === 'off')
    return {
      status:
        p.vin < LD.vUvlo
          ? bi(`V_IN = ${f1(p.vin, 1)} V < ${LD.vUvlo} V : verrouillage de sous-tension, le régulateur est arrêté.`, `‏V_IN = ${f1(p.vin, 1)} V < ${LD.vUvlo} V: قفل الجهد المنخفض، المنظّم متوقّف.`, `V_IN = ${f1(p.vin, 1)} V < ${LD.vUvlo} V: undervoltage lockout, the regulator is off.`)
          : bi('Gradation à 0 : broche DIM à la masse, MOSFET ouvert, LED éteintes.', 'الإعتام عند 0: الطرف DIM إلى الأرضي، MOSFET مفتوح، الصمامات مطفأة.', 'Dimming at 0: DIM pin grounded, MOSFET open, LEDs off.'),
      warning,
    };
  if (mode === 'dropout')
    return {
      status: bi(
        `Décrochage : V_IN = ${f1(p.vin, 1)} V ne suffit pas pour ${v.nOn} LED + pertes. Le MOSFET reste fermé (D = 100 %) et le courant n’est plus régulé : ${fmtA(v.iOn)} au lieu de ${fmtA(v.iSet)}.`,
        `انفلات: ‏V_IN = ${f1(p.vin, 1)} V لا يكفي لـ ${v.nOn} صمامات مع الضياعات. يبقى MOSFET مغلقاً (D = 100 %) ولم يعد التيار منظَّماً: ${fmtA(v.iOn)} بدل ${fmtA(v.iSet)}.`,
        `Dropout: V_IN = ${f1(p.vin, 1)} V is not enough for ${v.nOn} LEDs plus losses. The MOSFET stays on (D = 100 %) and current is no longer regulated: ${fmtA(v.iOn)} instead of ${fmtA(v.iSet)}.`
      ),
      warning,
    };
  const dimTxt =
    p.dim < 0.999
      ? p.dimMode === 'pwm'
        ? bi(` Gradation PWM ${f1(p.dim * 100, 0)} % à ${LD.fDim} Hz : ${fmtA(v.iOn)} pendant la conduction, ${fmtA(v.iAvg)} en moyenne.`, ` إعتام PWM ‏${f1(p.dim * 100, 0)} % عند ${LD.fDim} Hz: ${fmtA(v.iOn)} أثناء التوصيل و${fmtA(v.iAvg)} في المتوسّط.`, ` PWM dimming ${f1(p.dim * 100, 0)} % at ${LD.fDim} Hz: ${fmtA(v.iOn)} while on, ${fmtA(v.iAvg)} on average.`)
        : bi(` Gradation analogique ${f1(p.dim * 100, 0)} % : seuils réduits, consigne ${fmtA(v.iSet)}, écart ${f1(v.err * 100, 1)} %.`, ` إعتام تناظري ${f1(p.dim * 100, 0)} %: عتبات مخفّضة، القيمة المرجعية ${fmtA(v.iSet)}، الانحراف ${f1(v.err * 100, 1)} %.`, ` Analog dimming ${f1(p.dim * 100, 0)} %: thresholds reduced, set point ${fmtA(v.iSet)}, error ${f1(v.err * 100, 1)} %.`)
      : bi('', '', '');
  const status = bi(
    `Régulation : ${fmtA(v.iOn)} entre ${fmtA(v.iVal)} et ${fmtA(v.iPk)} (seuils ${fmtA(v.iLo)} / ${fmtA(v.iHi)}), ${fmtHz(v.f)}, D = ${f1(v.d * 100, 0)} %.${dimTxt.fr}`,
    `تنظيم: ${fmtA(v.iOn)} بين ${fmtA(v.iVal)} و${fmtA(v.iPk)} (العتبتان ${fmtA(v.iLo)} / ${fmtA(v.iHi)})، ${fmtHz(v.f)}، ‏D = ${f1(v.d * 100, 0)} %.${dimTxt.ar}`,
    `Regulation: ${fmtA(v.iOn)} between ${fmtA(v.iVal)} and ${fmtA(v.iPk)} (thresholds ${fmtA(v.iLo)} / ${fmtA(v.iHi)}), ${fmtHz(v.f)}, D = ${f1(v.d * 100, 0)} %.${dimTxt.en}`
  );
  return { status, warning };
}

function buildPlot(p: LdSimParams, v: LdValues, mode: LdMode, w: LdWave, tRise: number): ScopePlot {
  const time = bi('Temps', 'الزمن', 'Time');
  if (p.probe === 'iv') {
    const pts: [number, number][] = [];
    const ptsHot: [number, number][] = [];
    for (let k = 0; k <= 60; k++) {
      const i = (k / 60) * 1.6;
      pts.push([LD.nLed * ledV(i, 25), i]);
      ptsHot.push([LD.nLed * ledV(i, 85), i]);
    }
    const vop = (v.vLed / v.nOn) * LD.nLed;
    return {
      title: bi('Caractéristique I-V de la chaîne de 3 LED (25 °C et 85 °C) et point de fonctionnement', 'خاصية I-V لسلسلة 3 صمامات (25 °C و85 °C) ونقطة التشغيل', 'I-V characteristic of the 3-LED string (25 °C and 85 °C) and operating point'),
      xLabel: bi('Tension de la chaîne', 'جهد السلسلة', 'String voltage'),
      xUnit: 'V',
      traces: [
        { label: 'I (25 °C)', color: '#0ea5e9', unit: 'A', points: pts },
        { label: 'I (85 °C)', color: '#f43f5e', unit: 'A', points: ptsHot, dashed: true },
        {
          label: 'V_op',
          color: '#f97316',
          unit: 'A',
          points: mode === 'off' ? [] : [[vop, 0], [vop, v.iOn]],
          dashed: true,
        },
      ],
    };
  }
  if (p.probe === 'temp') {
    const pts: [number, number][] = [];
    const lm: [number, number][] = [];
    const dTh = v.ths - LD.tAmb;
    const dTj = v.tj - v.ths;
    for (let k = 0; k <= 80; k++) {
      const t = (k / 80) * 600;
      const ths = LD.tAmb + dTh * (1 - Math.exp(-t / LD.tauHs));
      const tj = k === 0 ? LD.tAmb : ths + dTj;
      pts.push([t, tj]);
      lm.push([t, mode === 'off' ? 0 : (v.flux / Math.max(1e-9, 1 - LD.kPhi * (v.tj - LD.tAmb))) * (1 - LD.kPhi * (tj - LD.tAmb)) / LD.nLed / LD.phi0 * 100]);
    }
    return {
      title: bi('Mise sous tension : température de jonction et flux relatif (10 min)', 'التشغيل: حرارة الوصلة والتدفّق النسبي (10 دقائق)', 'Power-up: junction temperature and relative flux (10 min)'),
      xLabel: time,
      xUnit: 's',
      traces: [
        { label: 'T_j', color: '#f43f5e', unit: '°C', points: pts },
        { label: 'Φ', color: '#f59e0b', unit: '%', points: lm },
      ],
    };
  }
  if (p.probe === 'dim') {
    // deux périodes de gradation (ms)
    const T = 1e3 / LD.fDim;
    const pts: [number, number][] = [];
    const dimS: [number, number][] = [];
    const duty = p.dimMode === 'pwm' ? p.dim : 1;
    const lvl = mode === 'off' ? 0 : v.iOn;
    const tr = (tRise * 1e3) || 0;
    for (let c = 0; c < 2; c++) {
      const t0 = c * T;
      const tOn = duty * T;
      pts.push([t0, 0]);
      if (duty > 0 && lvl > 0) {
        pts.push([t0 + Math.min(tr, tOn), Math.min(lvl, (lvl * Math.min(tr, tOn)) / Math.max(1e-9, tr))]);
        pts.push([t0 + tOn, lvl]);
        pts.push([t0 + tOn + 0.005, 0]);
      }
      pts.push([t0 + T, 0]);
      dimS.push([t0, duty > 0 ? 1 : 0], [t0 + tOn, duty > 0 ? 1 : 0], [t0 + tOn + 1e-3, 0], [t0 + T, 0]);
    }
    return {
      title: bi(`Gradation : signal DIM (${LD.fDim} Hz) et courant des LED`, `الإعتام: إشارة DIM ‏(${LD.fDim} Hz) وتيار الصمامات`, `Dimming: DIM signal (${LD.fDim} Hz) and LED current`),
      xLabel: time,
      xUnit: 'ms',
      traces: [
        { label: 'I_LED', color: '#f97316', unit: 'A', points: pts },
        { label: 'DIM', color: '#8b5cf6', unit: '1', points: dimS, dashed: true },
      ],
    };
  }
  return {
    title: bi('Découpage : courant de l’inductance (fourchette d’hystérésis) et nœud SW', 'التقطيع: تيار الوشيعة (نطاق التخلّف) والعقدة SW', 'Switching: inductor current (hysteresis band) and SW node'),
    xLabel: time,
    xUnit: 'µs',
    traces: [
      { label: 'i_L', color: '#0ea5e9', unit: 'A', points: mode === 'reg' ? w.zt.map((t, k) => [t, w.zi[k]] as [number, number]) : [[0, v.iOn], [10, v.iOn]] },
      { label: 'I_hi', color: '#f43f5e', unit: 'A', points: mode === 'reg' && w.zt.length ? [[0, v.iHi], [w.zt[w.zt.length - 1], v.iHi]] : [], dashed: true },
      { label: 'I_lo', color: '#10b981', unit: 'A', points: mode === 'reg' && w.zt.length ? [[0, v.iLo], [w.zt[w.zt.length - 1], v.iLo]] : [], dashed: true },
      { label: 'v_SW', color: '#f97316', unit: 'V', points: mode === 'reg' ? w.zt.map((t, k) => [t, w.zsw[k]] as [number, number]) : [[0, mode === 'dropout' ? v.iOn * LD.rds : p.vin], [10, mode === 'dropout' ? v.iOn * LD.rds : p.vin]] },
    ],
  };
}

export function buildLdReport(p: LdSimParams, sim: LdSimReadout, lang: Lang): VoltageCalcReport {
  const v = sim.v;
  const L = (fr: string, ar: string, en: string) => ({ fr, ar, en })[lang];
  const vl = v.vLed;
  return {
    headerTitle: L('Calculs : driver LED à courant constant', 'الحسابات: مشغّل LED بتيار ثابت', 'Calculations: constant-current LED driver'),
    summaryEquation: `${f1(p.vin, 1)} V · ${v.nOn} LED · ${(p.l * 1e6).toFixed(0)} µH · DIM ${(p.dim * 100).toFixed(0)} % ${p.dimMode}`,
    steps: [
      { label: L('Consigne de courant', 'التيار المرجعي', 'Current set point'), formula: 'I = 100 mV / R_S', substitution: `${p.dimMode === 'analog' ? `${f1(p.dim, 2)} × ` : ''}0,1 / ${v.rsEff}`, result: fmtA(v.iSet), tone: 'amber' },
      { label: L('Fourchette d’hystérésis', 'نطاق التخلّف', 'Hysteresis band'), formula: 'I_lo = 85 mV / R_S, I_hi = 115 mV / R_S', substitution: `${fmtA(v.iLo)} … ${fmtA(v.iHi)}`, result: `±${f1(((v.iHi - v.iLo) / 2) * 1e3, 0)} mA`, tone: 'amber' },
      { label: L('Pente de montée (MOSFET fermé)', 'ميل الصعود (MOSFET مغلق)', 'Rise slope (MOSFET on)'), formula: 'di/dt = (V_IN − V_LED − I·R) / L', substitution: `(${f1(p.vin, 1)} − ${f1(vl, 2)} − ${f1(v.iOn * (v.rsEff + LD.rds + LD.dcr), 2)}) / ${(p.l * 1e6).toFixed(0)} µH`, result: `${f1(((p.vin - vl - v.iOn * (v.rsEff + LD.rds + LD.dcr)) / p.l) / 1e3, 0)} mA/µs`, tone: 'sky' },
      { label: L('Pente de descente (roue libre)', 'ميل الهبوط (العجلة الحرّة)', 'Fall slope (freewheel)'), formula: 'di/dt = −(V_LED + V_D) / L', substitution: `(${f1(vl, 2)} + ${LD.vd}) / ${(p.l * 1e6).toFixed(0)} µH`, result: `${f1(((vl + LD.vd) / p.l) / 1e3, 0)} mA/µs`, tone: 'sky' },
      { label: L('Fréquence', 'التردد', 'Frequency'), formula: 'f = 1 / (t_on + t_off)', substitution: `ΔI = ${fmtA(v.dI)}, D = ${f1(v.d * 100, 0)} %`, result: sim.mode === 'reg' ? fmtHz(v.f) : '—', tone: 'amber' },
      { label: L('Pertes', 'الضياعات', 'Losses'), formula: 'P = I²R_DS·D + V_D·I(1−D) + I²(R_S + DCR) + P_com', substitution: `${fmtW(v.pCond)} + ${fmtW(v.pD)} + ${fmtW(v.pRs + v.pL)} + ${fmtW(v.pSw)}`, result: fmtW(v.pLoss), tone: 'rose' },
      { label: L('Température de jonction', 'حرارة الوصلة', 'Junction temperature'), formula: 'T_j = T_a + P_th·R_th,rad + P_th/n·R_th,j', substitution: `${LD.tAmb} + … (R_th,rad = ${p.rth} K/W)`, result: `${f1(v.tj, 0)} °C`, tone: v.tj > LD.tjMax ? 'rose' : 'emerald' },
    ],
  };
}
