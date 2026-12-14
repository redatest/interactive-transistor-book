// Cas pratique « Chargeur solaire MPPT » : deux panneaux de 100 W en série (72 cellules en quatre chaînes de 18,
// chacune avec sa diode de dérivation) → condensateur d'entrée → abaisseur synchrone 2 × IRF3205 à 40 kHz (pilote IR2104, L = 47 µH)
// → batterie au plomb 12 V. Le microcontrôleur applique l'algorithme « perturbe et observe » (P&O) toutes les 100 ms.
// Modèle de cellule à une diode (sans résistance parallèle) : V(I) explicite, inversé par dichotomie.
// Unités SI.
import { BiText, Lang } from '../types';
import { VoltageCalcReport } from './voltageCalculations';
import { ScopePlot } from './inductorPhysics';

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });
const f1 = (x: number, d = 1) => x.toFixed(d);

export type MpProbe = 'pv' | 'iv' | 'track' | 'buck';
export type MpAlgo = 'po' | 'scan' | 'pwm';
export type MpFault = 'none' | 'shade' | 'cap-esr' | 'fet-short';
export type MpMode = 'sleep' | 'mppt' | 'limit' | 'direct' | 'overcharge';

export const MP = {
  cells: 72,
  strings: 4,
  sub: 18,
  vocCell: 22 / 36,
  isc: 5.8,
  nIdeal: 1.2,
  rs: 0.35, // résistance série des deux panneaux (Ω)
  kVoc: -0.0033, // /K
  kIsc: 0.0005, // /K
  vBypass: 0.4,
  shadeG: 0.25, // fraction d'éclairement de la chaîne ombrée
  rds: 8e-3, // IRF3205
  kRds: 0.007,
  tsw: 60e-9,
  fsw: 40e3,
  L: 47e-6,
  dcr: 0.015,
  cin: 3 * 470e-6,
  esrOk: 0.02, // trois 470 µF en parallèle
  esrBad: 0.5,
  rthFet: 6,
  rthCap: 15,
  rBat: 0.03,
  vAbs: 14.4,
  iMax: 20,
  dMax: 0.95,
  vWake: 0.5, // le chargeur démarre quand V_oc > V_bat + 0,5 V
  pAux: 0.35,
  tAmb: 25,
  dt: 0.1, // période de l'algorithme (s)
  nIter: 90,
};

export interface MpSimParams {
  chapterId: number;
  exampleId: string;
  /** éclairement (W/m²) */
  g: number;
  /** température des cellules (°C) */
  tc: number;
  /** tension à vide de la batterie (état de charge) */
  vbat: number;
  /** pas de l'algorithme P&O (V) */
  step: number;
  algo: MpAlgo;
  probe: MpProbe;
  fault: MpFault;
}

export function createDefaultMpParams(o: Partial<MpSimParams> = {}): MpSimParams {
  return { chapterId: 1, exampleId: '', g: 1000, tc: 25, vbat: 12.6, step: 0.2, algo: 'po', probe: 'pv', fault: 'none', ...o };
}

// ------------------------------------------------------------------ panneau

interface Panel {
  iph: number[];
  i0: number;
  a: number; // n·k·T/q par cellule
  isc: number;
}

function panelOf(p: MpSimParams): Panel {
  const tk = p.tc + 273.15;
  const a = (MP.nIdeal * 1.380649e-23 * tk) / 1.602176634e-19;
  const dT = p.tc - 25;
  const isc = MP.isc * (1 + MP.kIsc * dT);
  const voc = MP.vocCell * (1 + MP.kVoc * dT);
  const i0 = isc / (Math.exp(voc / a) - 1);
  const g = Math.max(0, p.g) / 1000;
  const g2 = p.fault === 'shade' ? g * MP.shadeG : g;
  return { iph: [isc * g, isc * g, isc * g, isc * g2], i0, a, isc };
}

/** Tension du panneau pour un courant donné (bypass compris). */
export function panelV(pn: Panel, i: number) {
  let v = 0;
  for (const iph of pn.iph) {
    if (i < iph) v += MP.sub * pn.a * Math.log((iph - i) / pn.i0 + 1);
    else v -= MP.vBypass;
  }
  return v - i * MP.rs;
}

/** Courant du panneau pour une tension donnée (V(I) est décroissante). */
export function panelI(pn: Panel, v: number) {
  const imax = Math.max(...pn.iph);
  if (imax <= 0 || v >= panelV(pn, 0)) return 0;
  let lo = 0;
  let hi = imax;
  for (let k = 0; k < 50; k++) {
    const m = 0.5 * (lo + hi);
    if (panelV(pn, m) > v) lo = m;
    else hi = m;
  }
  return 0.5 * (lo + hi);
}

/** Courbe P-V échantillonnée et point de puissance maximale global. */
function curve(pn: Panel) {
  const voc = panelV(pn, 0);
  const pts: { v: number; i: number; p: number }[] = [];
  const n = 160;
  for (let k = 0; k <= n; k++) {
    const v = (voc * k) / n;
    const i = panelI(pn, v);
    pts.push({ v, i, p: v * i });
  }
  let best = pts[0];
  for (const q of pts) if (q.p > best.p) best = q;
  // affinage autour du maximum
  let lo = Math.max(0, best.v - voc / n);
  let hi = Math.min(voc, best.v + voc / n);
  for (let k = 0; k < 40; k++) {
    const m1 = lo + (hi - lo) / 3;
    const m2 = hi - (hi - lo) / 3;
    if (m1 * panelI(pn, m1) < m2 * panelI(pn, m2)) lo = m1;
    else hi = m2;
  }
  const vm = 0.5 * (lo + hi);
  return { voc, pts, vmp: vm, imp: panelI(pn, vm), pmp: vm * panelI(pn, vm) };
}

// ------------------------------------------------------------------ convertisseur

interface Conv {
  pOut: number;
  iBat: number;
  vTerm: number;
  d: number;
  pCond: number;
  pSw: number;
  pL: number;
  pLoss: number;
  dI: number;
  iCin: number;
  dVin: number;
  tj: number;
}

const rdsAt = (tj: number) => MP.rds * (1 + MP.kRds * (tj - 25));

/** Abaisseur synchrone : puissance d'entrée donnée, batterie de tension à vide vbat. */
function convert(p: MpSimParams, vin: number, pin: number, esr: number, rd: number, direct: boolean): Conv {
  let iBat = Math.max(0, pin / Math.max(1, p.vbat));
  let tj = 30;
  let c: Conv = { pOut: 0, iBat: 0, vTerm: p.vbat, d: 0, pCond: 0, pSw: 0, pL: 0, pLoss: 0, dI: 0, iCin: 0, dVin: 0, tj: MP.tAmb };
  for (let k = 0; k < 30; k++) {
    const vTerm = p.vbat + iBat * MP.rBat;
    const rds = rdsAt(tj);
    if (direct) {
      const pCond = iBat * iBat * rds;
      const pOut = Math.max(0, pin - pCond - MP.pAux);
      c = { pOut, iBat, vTerm, d: 1, pCond, pSw: 0, pL: 0, pLoss: pCond + MP.pAux, dI: 0, iCin: 0, dVin: 0, tj: MP.tAmb + pCond * MP.rthFet };
    } else {
      const d = Math.min(MP.dMax, vTerm / Math.max(vin, 1e-3));
      const dI = (vTerm * (1 - d)) / (MP.L * MP.fsw);
      const i2 = iBat * iBat + (dI * dI) / 12;
      const pCond = i2 * rds;
      const pSw = 0.5 * vin * iBat * MP.tsw * 2 * MP.fsw;
      const pL = i2 * MP.dcr;
      const pLoss = pCond + pSw + pL + MP.pAux;
      const pOut = Math.max(0, pin - pLoss);
      const iCin = iBat * Math.sqrt(Math.max(0, d * (1 - d)));
      // l'ondulation du courant pulsé se partage entre C (ESR) et le panneau (résistance dynamique rd)
      const zEsr = (esr * rd) / (esr + rd);
      const dVin = iBat * zEsr + (iBat * d * (1 - d)) / (MP.cin * MP.fsw);
      c = { pOut, iBat, vTerm, d, pCond, pSw, pL, pLoss, dI, iCin, dVin, tj: MP.tAmb + (pCond + pSw) * MP.rthFet };
    }
    const nI = c.pOut / vTerm;
    tj = c.tj;
    if (Math.abs(nI - iBat) < 1e-7) break;
    iBat = nI;
  }
  c.iBat = c.pOut / c.vTerm;
  return c;
}

/** Puissance moyenne prélevée au panneau quand sa tension ondule (deux paliers : D et 1 − D). */
function avgPower(pn: Panel, v: number, dV: number, d: number) {
  if (dV < 1e-4) return v * panelI(pn, v);
  // pendant D T le courant pulsé fait chuter la tension, pendant (1 − D) T elle remonte : on intègre un triangle
  let s = 0;
  const n = 16;
  for (let k = 0; k < n; k++) {
    const x = v + dV * ((k + 0.5) / n - 0.5);
    s += x * panelI(pn, x);
  }
  void d;
  return s / n;
}

// ------------------------------------------------------------------ simulation complète

export interface MpWave {
  curve: { v: number; i: number; p: number }[];
  t: number[];
  vpv: number[];
  ppv: number[];
  zt: number[];
  zsw: number[];
  zi: number[];
}

export interface MpValues {
  voc: number;
  vmp: number;
  imp: number;
  pmp: number;
  vpv: number;
  ipv: number;
  ppv: number;
  track: number;
  pOut: number;
  iBat: number;
  vTerm: number;
  eta: number;
  etaTot: number;
  d: number;
  pLoss: number;
  pCond: number;
  pSw: number;
  pL: number;
  tj: number;
  dI: number;
  iCin: number;
  pCap: number;
  tCap: number;
  dVin: number;
  esr: number;
  /** gain par rapport à un régulateur PWM (panneau tiré à la tension batterie) */
  pPwm: number;
  tSettle: number;
}

export interface MpCard {
  label: BiText;
  value: string;
  tone: 'orange' | 'rose' | 'amber' | 'sky' | 'emerald' | 'indigo' | 'stone';
}

export interface MpSimReadout {
  mode: MpMode;
  v: MpValues;
  cards: MpCard[];
  status: BiText;
  warning?: BiText;
  plot: ScopePlot;
  wave: MpWave;
}

export function computeMpSimulation(p: MpSimParams): MpSimReadout {
  const pn = panelOf(p);
  const cv = curve(pn);
  const esr = p.fault === 'cap-esr' ? MP.esrBad : MP.esrOk;
  const direct = p.algo === 'pwm' || p.fault === 'fet-short';
  // résistance dynamique du panneau près du point de fonctionnement
  const rdAt = (v: number) => {
    const h = 0.05;
    const di = panelI(pn, v - h) - panelI(pn, v + h);
    return di > 1e-6 ? (2 * h) / di : 1e3;
  };
  const W: MpWave = { curve: cv.pts, t: [], vpv: [], ppv: [], zt: [], zsw: [], zi: [] };
  const evalAt = (v: number) => {
    const i0 = panelI(pn, v);
    const pin0 = v * i0;
    const c0 = convert(p, v, pin0, esr, rdAt(v), false);
    const pin = avgPower(pn, v, c0.dVin, c0.d);
    return { pin, c: convert(p, v, pin, esr, rdAt(v), false) };
  };
  let mode: MpMode = 'mppt';
  let vop: number;
  let tSettle = 0;
  const vMin = (p.vbat + 0.3) / MP.dMax;
  if (cv.voc < p.vbat + MP.vWake && !direct) {
    mode = 'sleep';
    vop = cv.voc;
    for (let k = 0; k < MP.nIter; k++) {
      W.t.push(k * MP.dt);
      W.vpv.push(cv.voc);
      W.ppv.push(0);
    }
  } else if (direct) {
    mode = p.fault === 'fet-short' ? 'overcharge' : 'direct';
    // panneau relié à la batterie : V_pv = V_bat + R·I (point d'intersection)
    let lo = 0;
    let hi = cv.voc;
    for (let k = 0; k < 50; k++) {
      const m = 0.5 * (lo + hi);
      const ii = panelI(pn, m);
      if (m > p.vbat + ii * MP.rBat + ii * MP.rds) hi = m;
      else lo = m;
    }
    vop = 0.5 * (lo + hi);
    for (let k = 0; k < MP.nIter; k++) {
      W.t.push(k * MP.dt);
      W.vpv.push(vop);
      W.ppv.push(vop * panelI(pn, vop));
    }
    if (p.fault !== 'fet-short') mode = 'direct';
  } else {
    // perturbe et observe (avec balayage initial pour l'algorithme « scan »)
    let v = cv.voc - 0.2;
    let dir = -1;
    let pPrev = -1;
    let nOver = 0;
    const n0 = p.algo === 'scan' ? 24 : 0;
    let bestV = v;
    let bestP = -1;
    let lastMove = 0;
    for (let k = 0; k < MP.nIter; k++) {
      let r = evalAt(v);
      if (k < n0) {
        // balayage de V_oc à V_min
        if (r.pin > bestP) {
          bestP = r.pin;
          bestV = v;
        }
        v = cv.voc - 0.2 - ((cv.voc - 0.2 - vMin) * (k + 1)) / n0;
        if (k === n0 - 1) v = bestV;
      } else {
        const over = r.c.vTerm > MP.vAbs || r.c.iBat > MP.iMax;
        if (over) {
          // régulation de charge : on s'éloigne du MPP vers les hautes tensions
          v = Math.min(cv.voc - 0.05, v + p.step);
          if (k >= MP.nIter - 16) nOver++;
          dir = -1;
          pPrev = -1;
        } else {
          if (pPrev >= 0 && r.pin < pPrev) dir = -dir;
          pPrev = r.pin;
          const nv = Math.max(vMin, Math.min(cv.voc - 0.05, v + dir * p.step));
          if (Math.abs(nv - v) > 1e-9) lastMove = k;
          v = nv;
        }
      }
      r = evalAt(v);
      W.t.push(k * MP.dt);
      W.vpv.push(v);
      W.ppv.push(r.pin);
      void lastMove;
    }
    // régime établi : moyenne sur les 16 dernières itérations
    const tail = W.vpv.slice(-16);
    vop = tail.reduce((a, b) => a + b, 0) / tail.length;
    if (nOver > 0) mode = 'limit';
    // temps d'établissement : première itération à 97 % de la puissance finale moyenne
    const ks = W.ppv.findIndex((x, j) => j >= n0 && x >= 0.97 * cv.pmp);
    tSettle = ks < 0 ? MP.nIter * MP.dt : ks * MP.dt;
  }
  // grandeurs en régime établi (moyennes sur l'oscillation P&O)
  let ppv = 0;
  let c: Conv = convert(p, vop, 0, esr, 1, direct);
  if (mode === 'mppt' || mode === 'limit') {
    const tailV = W.vpv.slice(-16);
    let sp = 0;
    let so = 0;
    let last: Conv = c;
    for (const x of tailV) {
      const r = evalAt(x);
      sp += r.pin;
      so += r.c.pOut;
      last = r.c;
    }
    ppv = sp / tailV.length;
    c = { ...last, pOut: so / tailV.length };
    c.iBat = c.pOut / c.vTerm;
  } else if (mode === 'direct' || mode === 'overcharge') {
    ppv = vop * panelI(pn, vop);
    c = convert(p, vop, ppv, esr, 1, true);
  }
  // régulateur PWM de référence
  let lo = 0;
  let hi = cv.voc;
  for (let k = 0; k < 50; k++) {
    const m = 0.5 * (lo + hi);
    if (m > p.vbat + panelI(pn, m) * MP.rBat) hi = m;
    else lo = m;
  }
  const pPwm = lo * panelI(pn, lo);
  if (mode === 'overcharge' && c.vTerm <= MP.vAbs) mode = 'direct';
  const ipv = vop > 0 ? ppv / vop : 0;
  const pCap = mode === 'mppt' || mode === 'limit' ? c.iCin ** 2 * esr : 0;
  const v: MpValues = {
    voc: cv.voc,
    vmp: cv.vmp,
    imp: cv.imp,
    pmp: cv.pmp,
    vpv: vop,
    ipv,
    ppv,
    track: cv.pmp > 0.01 ? ppv / cv.pmp : 0,
    pOut: c.pOut,
    iBat: c.iBat,
    vTerm: c.vTerm,
    eta: ppv > 0.01 ? c.pOut / ppv : 0,
    etaTot: cv.pmp > 0.01 ? c.pOut / cv.pmp : 0,
    d: c.d,
    pLoss: c.pLoss,
    pCond: c.pCond,
    pSw: c.pSw,
    pL: c.pL,
    tj: c.tj,
    dI: c.dI,
    iCin: c.iCin,
    pCap,
    tCap: Math.min(150, MP.tAmb + pCap * MP.rthCap),
    dVin: mode === 'mppt' || mode === 'limit' ? c.dVin : 0,
    esr,
    pPwm,
    tSettle,
  };
  // zoom de découpage (3 périodes)
  const T = 1 / MP.fsw;
  for (let k = 0; k <= 300; k++) {
    const t = (3 * T * k) / 300;
    const ph = (t / T) % 1;
    const on = ph < v.d && (mode === 'mppt' || mode === 'limit');
    W.zt.push(t * 1e6);
    W.zsw.push(mode === 'mppt' || mode === 'limit' ? (on ? v.vpv : 0) : mode === 'sleep' ? 0 : v.vpv);
    const tri = ph < v.d ? -0.5 + ph / Math.max(v.d, 1e-6) : 0.5 - (ph - v.d) / Math.max(1 - v.d, 1e-6);
    W.zi.push(mode === 'mppt' || mode === 'limit' ? v.iBat + v.dI * tri : v.iBat);
  }
  const cards = buildCards(v, mode);
  const { status, warning } = buildStatus(p, v, mode);
  return { mode, v, cards, status, warning, plot: buildPlot(p, v, W), wave: W };
}

export const fmtW = (w: number) => (w < 1 ? `${(w * 1e3).toFixed(0)} mW` : w < 100 ? `${w.toPrecision(3)} W` : `${w.toFixed(0)} W`);
export const fmtA = (a: number) => (Math.abs(a) < 1 ? `${(a * 1e3).toFixed(0)} mA` : `${a.toPrecision(3)} A`);

function buildCards(v: MpValues, mode: MpMode): MpCard[] {
  const on = mode !== 'sleep';
  return [
    { label: bi('Point du panneau', 'نقطة اللوح', 'Panel operating point'), value: on ? `${f1(v.vpv, 1)} V · ${fmtA(v.ipv)}` : `${f1(v.voc, 1)} V · 0 A`, tone: 'sky' },
    { label: bi('Puissance du panneau', 'قدرة اللوح', 'Panel power'), value: fmtW(v.ppv), tone: 'amber' },
    { label: bi('MPP disponible', 'MPP المتاح', 'Available MPP'), value: `${fmtW(v.pmp)} @ ${f1(v.vmp, 1)} V`, tone: 'stone' },
    { label: bi('Efficacité de poursuite', 'فعالية التتبّع', 'Tracking efficiency'), value: on ? `${f1(v.track * 100, 1)} %` : '—', tone: v.track > 0.97 ? 'emerald' : v.track > 0.85 ? 'amber' : 'rose' },
    { label: bi('Courant de charge', 'تيار الشحن', 'Charge current'), value: `${fmtA(v.iBat)} @ ${f1(v.vTerm, 2)} V`, tone: 'orange' },
    { label: bi('Rendement du convertisseur', 'مردود المحوّل', 'Converter efficiency'), value: on && v.ppv > 0.5 ? `${f1(v.eta * 100, 1)} %` : '—', tone: 'emerald' },
    { label: bi('Gain sur un régulateur PWM', 'الربح مقارنة بمنظّم PWM', 'Gain over a PWM regulator'), value: v.pPwm > 0.5 ? `${v.pOut >= v.pPwm ? '+' : ''}${f1((v.pOut / v.pPwm - 1) * 100, 0)} %` : '—', tone: v.pOut >= v.pPwm ? 'emerald' : 'rose' },
    { label: bi('Condensateur d’entrée', 'مكثّف المدخل', 'Input capacitor'), value: `${f1(v.tCap, 0)} °C · ΔV ${f1(v.dVin, 2)} V`, tone: v.tCap > 85 ? 'rose' : v.tCap > 50 ? 'amber' : 'stone' },
  ];
}

function buildStatus(p: MpSimParams, v: MpValues, mode: MpMode): { status: BiText; warning?: BiText } {
  const warns: BiText[] = [];
  if (p.fault === 'shade')
    warns.push(
      bi(
        `Ombrage : une chaîne de 18 cellules (sur quatre) ne reçoit que ${MP.shadeG * 100} % de la lumière. Sa diode de dérivation conduit et la courbe P-V a deux bosses. ${v.track < 0.95 ? `Le P&O reste bloqué sur la bosse locale : ${fmtW(v.ppv)} sur ${fmtW(v.pmp)} disponibles.` : 'Le point trouvé est bien le maximum global.'}`,
        `تظليل: لا تتلقّى سلسلة من 18 خلية (من أربع) إلا ${MP.shadeG * 100} % من الضوء. يوصل دايود التحويل الخاص بها فيصير لمنحنى P-V سنامان. ${v.track < 0.95 ? `يبقى P&O عالقاً على السنام المحلّي: ${fmtW(v.ppv)} من ${fmtW(v.pmp)} متاحة.` : 'النقطة الموجودة هي فعلاً القيمة القصوى الشاملة.'}`,
        `Shading: one 18-cell string (out of four) receives only ${MP.shadeG * 100} % of the light. Its bypass diode conducts and the P-V curve has two humps. ${v.track < 0.95 ? `P&O stays stuck on the local hump: ${fmtW(v.ppv)} of ${fmtW(v.pmp)} available.` : 'The point found is indeed the global maximum.'}`
      )
    );
  if (p.fault === 'cap-esr')
    warns.push(
      bi(
        `Condensateur d’entrée desséché (ESR ${MP.esrBad} Ω) : la tension du panneau ondule de ${f1(v.dVin, 1)} V autour du point choisi et le panneau ne reste plus sur son sommet. Le condensateur dissipe ${fmtW(v.pCap)}.`,
        `مكثّف المدخل جافّ (ESR ‏${MP.esrBad} Ω): يتموّج جهد اللوح بـ ${f1(v.dVin, 1)} V حول النقطة المختارة فلا يبقى اللوح على قمّته. يبدّد المكثّف ${fmtW(v.pCap)}.`,
        `Dried-out input capacitor (ESR ${MP.esrBad} Ω): panel voltage ripples by ${f1(v.dVin, 1)} V around the chosen point and the panel no longer sits on its peak. The capacitor dissipates ${fmtW(v.pCap)}.`
      )
    );
  if (p.fault === 'fet-short')
    warns.push(
      bi(
        `Q1 en court-circuit : le panneau est relié directement à la batterie. Plus de MPPT (${fmtW(v.ppv)} au lieu de ${fmtW(v.pmp)}) et plus de régulation de charge${v.vTerm > MP.vAbs ? ` : la batterie monte à ${f1(v.vTerm, 2)} V > ${MP.vAbs} V et dégaze` : ''}.`,
        `Q1 في قصر: اللوح موصول مباشرة بالبطارية. لا MPPT بعد الآن (${fmtW(v.ppv)} بدل ${fmtW(v.pmp)}) ولا تنظيم للشحن${v.vTerm > MP.vAbs ? `: تصعد البطارية إلى ${f1(v.vTerm, 2)} V > ${MP.vAbs} V وتُطلق غازات` : ''}.`,
        `Q1 shorted: the panel is tied straight to the battery. No more MPPT (${fmtW(v.ppv)} instead of ${fmtW(v.pmp)}) and no more charge regulation${v.vTerm > MP.vAbs ? `: the battery rises to ${f1(v.vTerm, 2)} V > ${MP.vAbs} V and gasses` : ''}.`
      )
    );
  if (mode === 'limit')
    warns.push(
      bi(
        `Régulation de charge : la batterie atteint ${MP.vAbs} V (ou ${MP.iMax} A). Le chargeur quitte volontairement le MPP et remonte la tension du panneau.`,
        `تنظيم الشحن: تبلغ البطارية ${MP.vAbs} V (أو ${MP.iMax} A). يغادر الشاحن MPP عمداً ويرفع جهد اللوح.`,
        `Charge regulation: the battery reaches ${MP.vAbs} V (or ${MP.iMax} A). The charger deliberately leaves the MPP and raises the panel voltage.`
      )
    );
  if (mode === 'sleep')
    return {
      status: bi(
        `Veille : V_oc = ${f1(v.voc, 1)} V ne dépasse pas la batterie de ${MP.vWake} V. Le convertisseur est arrêté.`,
        `استعداد: ‏V_oc = ${f1(v.voc, 1)} V لا تتجاوز البطارية بـ ${MP.vWake} V. المحوّل متوقّف.`,
        `Sleep: V_oc = ${f1(v.voc, 1)} V does not exceed the battery by ${MP.vWake} V. The converter is off.`
      ),
    };
  const status = bi(
    `Panneau à ${f1(v.vpv, 1)} V, ${fmtW(v.ppv)} ; batterie ${fmtA(v.iBat)} sous ${f1(v.vTerm, 2)} V${mode === 'direct' ? ' (liaison directe)' : `, D = ${f1(v.d * 100, 0)} %`}.`,
    `اللوح عند ${f1(v.vpv, 1)} V و${fmtW(v.ppv)}؛ البطارية ${fmtA(v.iBat)} تحت ${f1(v.vTerm, 2)} V${mode === 'direct' ? ' (وصل مباشر)' : `، ‏D = ${f1(v.d * 100, 0)} %`}.`,
    `Panel at ${f1(v.vpv, 1)} V, ${fmtW(v.ppv)}; battery ${fmtA(v.iBat)} at ${f1(v.vTerm, 2)} V${mode === 'direct' ? ' (direct connection)' : `, D = ${f1(v.d * 100, 0)} %`}.`
  );
  const warning = warns.length ? { fr: warns.map((x) => x.fr).join(' '), ar: warns.map((x) => x.ar).join(' '), en: warns.map((x) => x.en).join(' ') } : undefined;
  return { status, warning };
}

function buildPlot(p: MpSimParams, v: MpValues, w: MpWave): ScopePlot {
  const volt = bi('Tension du panneau', 'جهد اللوح', 'Panel voltage');
  const mark = (y0: number, y1: number) => [[v.vpv, y0], [v.vpv, y1]] as [number, number][];
  if (p.probe === 'iv')
    return {
      title: bi('Caractéristique I-V du panneau et point de fonctionnement', 'خاصية I-V للّوح ونقطة التشغيل', 'Panel I-V characteristic and operating point'),
      xLabel: volt,
      xUnit: 'V',
      traces: [
        { label: 'I_pv', color: '#0ea5e9', unit: 'A', points: w.curve.map((q) => [q.v, q.i] as [number, number]) },
        { label: 'V_op', color: '#f97316', unit: 'A', points: mark(0, Math.max(0.1, v.ipv)), dashed: true },
      ],
    };
  if (p.probe === 'track')
    return {
      title: bi('Poursuite P&O : tension et puissance du panneau à chaque itération (100 ms)', 'تتبّع P&O: جهد اللوح وقدرته عند كل تكرار (100 ms)', 'P&O tracking: panel voltage and power at each iteration (100 ms)'),
      xLabel: bi('Temps', 'الزمن', 'Time'),
      xUnit: 's',
      traces: [
        { label: 'P_pv', color: '#f59e0b', unit: 'W', points: w.t.map((t, k) => [t, w.ppv[k]] as [number, number]) },
        { label: 'V_pv', color: '#0ea5e9', unit: 'V', points: w.t.map((t, k) => [t, w.vpv[k]] as [number, number]) },
      ],
    };
  if (p.probe === 'buck')
    return {
      title: bi('Découpage à 40 kHz : nœud de commutation et courant de l’inductance', 'التقطيع عند 40 kHz: عقدة التبديل وتيار الوشيعة', '40 kHz switching: switch node and inductor current'),
      xLabel: bi('Temps', 'الزمن', 'Time'),
      xUnit: 'µs',
      traces: [
        { label: 'v_sw', color: '#f97316', unit: 'V', points: w.zt.map((t, k) => [t, w.zsw[k]] as [number, number]) },
        { label: 'i_L', color: '#0ea5e9', unit: 'A', points: w.zt.map((t, k) => [t, w.zi[k]] as [number, number]) },
      ],
    };
  return {
    title: bi('Courbe P-V du panneau et point de fonctionnement', 'منحنى P-V للّوح ونقطة التشغيل', 'Panel P-V curve and operating point'),
    xLabel: volt,
    xUnit: 'V',
    traces: [
      { label: 'P_pv', color: '#f59e0b', unit: 'W', points: w.curve.map((q) => [q.v, q.p] as [number, number]) },
      { label: 'V_op', color: '#f97316', unit: 'W', points: mark(0, Math.max(1, v.ppv)), dashed: true },
    ],
  };
}

export function buildMpReport(p: MpSimParams, sim: MpSimReadout, lang: Lang): VoltageCalcReport {
  const v = sim.v;
  const L = (fr: string, ar: string, en: string) => ({ fr, ar, en })[lang];
  return {
    headerTitle: L('Calculs : chargeur solaire MPPT', 'الحسابات: شاحن شمسي MPPT', 'Calculations: MPPT solar charger'),
    summaryEquation: `${p.g} W/m² · ${p.tc} °C · ${p.vbat} V · ${p.algo.toUpperCase()}`,
    steps: [
      { label: L('Tension à vide', 'جهد الدارة المفتوحة', 'Open-circuit voltage'), formula: 'V_oc = 36·V_oc,cell·(1 − 0,33 %/K·ΔT)', substitution: `ΔT = ${p.tc - 25} K`, result: `${f1(v.voc, 2)} V`, tone: 'sky' },
      { label: L('Point de puissance maximale', 'نقطة القدرة القصوى', 'Maximum power point'), formula: 'P_mp = V_mp · I_mp', substitution: `${f1(v.vmp, 2)} V × ${f1(v.imp, 2)} A`, result: fmtW(v.pmp), tone: 'amber' },
      { label: L('Rapport cyclique', 'نسبة الدور', 'Duty cycle'), formula: 'D = V_bat / V_pv', substitution: `${f1(v.vTerm, 2)} / ${f1(v.vpv, 2)}`, result: `${f1(v.d * 100, 1)} %`, tone: 'sky' },
      { label: L('Courant de charge', 'تيار الشحن', 'Charge current'), formula: 'I_bat = η · P_pv / V_bat', substitution: `${f1(v.eta, 3)} × ${f1(v.ppv, 1)} / ${f1(v.vTerm, 2)}`, result: fmtA(v.iBat), tone: 'emerald' },
      { label: L('Ondulation de l’inductance', 'تموّج الوشيعة', 'Inductor ripple'), formula: 'ΔI = V_bat·(1 − D) / (L·f_sw)', substitution: `${f1(v.vTerm, 2)} × ${f1(1 - v.d, 3)} / (47 µH × 40 kHz)`, result: fmtA(v.dI), tone: 'amber' },
      { label: L('Pertes du convertisseur', 'ضياعات المحوّل', 'Converter losses'), formula: 'P = I²R_DS + ½VI·t_sw·2f + I²R_L + P_aux', substitution: `${fmtW(v.pCond)} + ${fmtW(v.pSw)} + ${fmtW(v.pL)} + ${MP.pAux} W`, result: fmtW(v.pLoss), tone: 'rose' },
    ],
  };
}
