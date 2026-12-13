// Cas pratique « Gradateur à triac 230 V » : BTA16-600 sur radiateur, réseau de déclenchement RC (simple ou double)
// + DIAC DB3, self d'antiparasitage, snubber RC, charge lampe halogène (R) ou ventilateur (R-L).
// Simulation temporelle (2000 pas par période, 8 périodes d'établissement) :
//   réseau : C1·dvA/dt = (v_T − vA)/R_a − (vA − vB)/R_b ; C2·dvB/dt = (vA − vB)/R_b (réseau double) ;
//   DIAC : |vB| ≥ V_BO ⇒ impulsion de gâchette, vB recule de ΔV ;
//   TRIAC : passant jusqu'à l'annulation du courant ; au blocage sur charge inductive, dV/dt = V_saut·max(R_s/L, 1/√(L·C))
//   comparé au (dV/dt)c ⇒ réamorçage spontané.
// Unités SI.
import { BiText, Lang } from '../types';
import { VoltageCalcReport } from './voltageCalculations';
import { ScopePlot, ScopeTrace } from './inductorPhysics';

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });
const f1 = (x: number, d = 1) => x.toFixed(d);

export type DmProbe = 'load' | 'triac' | 'trigger' | 'spectrum';
export type DmFault = 'none' | 'triac-short' | 'c-dry' | 'snub-open';
export type DmLoad = 'lamp' | 'fan';
export type DmNet = 'single' | 'double';
export type DmMode = 'off' | 'dim' | 'full' | 'short' | 'refire';

export const DM = {
  rFix: 3.3e3, // butée série du potentiomètre
  rPot: 220e3, // potentiomètre (linéaire)
  c1: 100e-9,
  c1Dry: 22e-9,
  r2: 10e3,
  c2: 47e-9,
  vbo: 32, // DB3
  dvFire: 10, // décharge de C2 dans la gâchette à chaque amorçage
  vt0: 0.85, // BTA16-600
  rt: 0.025,
  ih: 0.05, // courant de maintien (marge de simulation)
  rs: 100, // snubber
  cs: 100e-9,
  cj: 50e-12,
  dvdtCom: 5e6, // (dV/dt)c ≈ 5 V/µs
  lChoke: 1e-3, // self d'antiparasitage
  rthJc: 1.2,
  rthCs: 0.5,
  rthHs: 6,
  tAmb: 25,
  tjMax: 125,
  fanCos: 0.7, // cos φ du ventilateur à pleine tension
};

export interface DmSimParams {
  chapterId: number;
  exampleId: string;
  vrms: number;
  f: number;
  /** position du potentiomètre 0 (lumière max) … 1 (lumière min) */
  pot: number;
  load: DmLoad;
  /** puissance nominale de la charge à pleine tension (W) */
  power: number;
  net: DmNet;
  probe: DmProbe;
  fault: DmFault;
}

export function createDefaultDmParams(o: Partial<DmSimParams> = {}): DmSimParams {
  return { chapterId: 1, exampleId: '', vrms: 230, f: 50, pot: 0.4, load: 'lamp', power: 500, net: 'double', probe: 'load', fault: 'none', ...o };
}

export interface DmValues {
  /** angle d'amorçage (rad) dans l'alternance positive, null si pas d'impulsion */
  alpha: number | null;
  alphaNeg: number | null;
  /** angle d'extinction (rad) sur charge inductive */
  beta: number | null;
  vLoadRms: number;
  iRms: number;
  p: number;
  pFull: number;
  pf: number;
  pTriac: number;
  tj: number;
  thdI: number;
  harm: number[];
  dvdt: number;
  phi: number;
  rLoad: number;
  lLoad: number;
  refire: boolean;
  tRise: number;
}

export interface DmCard {
  label: BiText;
  value: string;
  tone: 'orange' | 'rose' | 'amber' | 'sky' | 'emerald' | 'indigo' | 'stone';
}

export interface DmWave {
  t: number[];
  v: number[];
  vl: number[];
  i: number[];
  vt: number[];
  vc: number[];
  gate: number[];
}

export interface DmSimReadout {
  mode: DmMode;
  v: DmValues;
  cards: DmCard[];
  status: BiText;
  warning?: BiText;
  plot: ScopePlot;
  wave: DmWave;
}

export const potR = (pot: number) => DM.rFix + DM.rPot * Math.max(0, Math.min(1, pot));

/** Paramètres électriques de la charge : R et L série. */
export function loadRL(p: DmSimParams) {
  const v2 = p.vrms * p.vrms;
  if (p.load === 'lamp') return { r: v2 / p.power, l: 0, phi: 0 };
  const phi = Math.acos(DM.fanCos);
  const z = (v2 * DM.fanCos) / p.power;
  return { r: z * DM.fanCos, l: (z * Math.sin(phi)) / (2 * Math.PI * p.f), phi };
}

const M = 2000;
const CYCLES = 8;

function simulate(p: DmSimParams) {
  const { r, l, phi } = loadRL(p);
  const vp = p.vrms * Math.SQRT2;
  const w = 2 * Math.PI * p.f;
  const dt = 1 / (p.f * M);
  const ra = potR(p.pot);
  const c1 = p.fault === 'c-dry' ? DM.c1Dry : DM.c1;
  const dbl = p.net === 'double';
  let va = 0;
  let vb = 0;
  let on = p.fault === 'triac-short';
  let i = 0;
  let refire = false;
  let latched = false;
  const kRL = l > 0 ? Math.exp((-r * dt) / l) : 0;
  let dvdtMax = 0;
  const last0 = (CYCLES - 2) * M;
  const W: DmWave = { t: [], v: [], vl: [], i: [], vt: [], vc: [], gate: [] };
  const per = { i: [] as number[], vl: [] as number[], vt: [] as number[] };
  let alpha: number | null = null;
  let alphaNeg: number | null = null;
  let beta: number | null = null;
  for (let n = 0; n < CYCLES * M; n++) {
    const th = (n % M) * (2 * Math.PI / M);
    const v = vp * Math.sin(w * n * dt);
    // tension aux bornes du triac
    let vt: number;
    if (on) vt = Math.sign(i || v) * (DM.vt0 + DM.rt * Math.abs(i));
    else vt = v;
    if (p.fault === 'triac-short') vt = i * 0.02;
    // réseau de déclenchement
    if (dbl) {
      const ia = (vt - va) / ra;
      const ib = (va - vb) / DM.r2;
      va += ((ia - ib) / c1) * dt;
      vb += (ib / DM.c2) * dt;
    } else {
      va += ((vt - va) / ra / c1) * dt;
      vb = va;
    }
    let pulse = false;
    if (Math.abs(vb) >= DM.vbo) {
      const s = Math.sign(vb);
      if (dbl) vb -= s * DM.dvFire;
      else {
        va -= s * DM.dvFire;
        vb = va;
      }
      pulse = true;
      if (!on) on = true;
      if (n >= (CYCLES - 1) * M) {
        if (th < Math.PI && alpha === null && v > 0) alpha = th;
        if (th >= Math.PI && alphaNeg === null && v < 0) alphaNeg = th - Math.PI;
      }
    }
    // courant de charge
    const prevI = i;
    if (on) {
      if (l > 0) {
        // intégration exacte du R-L sur un pas (entrée constante)
        const u = v - (p.fault === 'triac-short' ? 0 : Math.sign(i || v) * DM.vt0);
        i = u / r + (i - u / r) * kRL;
      }
      else i = (v - (p.fault === 'triac-short' ? 0 : Math.sign(v) * (DM.vt0 + DM.rt * Math.abs(v / r)))) / r;
      if (l === 0 && Math.abs(v) < DM.vt0 + DM.ih * r) i = 0;
    } else i = 0;
    if (on && Math.abs(i) > DM.ih) latched = true;
    // blocage à l'annulation du courant
    if (on && latched && p.fault !== 'triac-short' && !pulse && (Math.abs(i) < DM.ih || (prevI !== 0 && Math.sign(i) !== Math.sign(prevI)))) {
      latched = false;
      const vjump = Math.abs(v);
      let dvdt = 0;
      if (l > 0) {
        const c = p.fault === 'snub-open' ? DM.cj : DM.cs;
        const rs = p.fault === 'snub-open' ? 0 : DM.rs;
        dvdt = vjump * Math.max(rs / l, 1 / Math.sqrt(l * c));
      }
      if (n >= last0) dvdtMax = Math.max(dvdtMax, dvdt);
      if (dvdt > DM.dvdtCom && vjump > 5) {
        refire = true; // le triac se réamorce sans impulsion de gâchette
      } else {
        on = false;
        i = 0;
        if (n >= (CYCLES - 1) * M && l > 0 && beta === null && th > 0 && th < 1.5 * Math.PI && prevI > 0) beta = th;
      }
    }
    const vtNow = on ? (p.fault === 'triac-short' ? i * 0.02 : Math.sign(i || v) * (DM.vt0 + DM.rt * Math.abs(i))) : v;
    const vl = v - vtNow;
    if (n >= (CYCLES - 1) * M) {
      per.i.push(i);
      per.vl.push(on ? vl : 0);
      per.vt.push(vtNow);
    }
    if (n >= last0 && (n - last0) % 5 === 0) {
      W.t.push(((n - last0) * dt) * 1e3);
      W.v.push(v);
      W.vl.push(on ? vl : 0);
      W.i.push(i);
      W.vt.push(vtNow);
      W.vc.push(vb);
      W.gate.push(pulse ? 1 : 0);
    }
  }
  // grandeurs sur la dernière période
  const rms = (x: number[]) => Math.sqrt(x.reduce((s, a) => s + a * a, 0) / x.length);
  const iRms = rms(per.i);
  const vLoadRms = l > 0 ? Math.sqrt(rms(per.vl) ** 2) : rms(per.vl);
  const pw = r * iRms * iRms;
  const pTriac = per.i.reduce((s, a, k) => s + Math.abs(a * per.vt[k]), 0) / per.i.length;
  const harm: number[] = [];
  for (let h = 1; h <= 15; h += 2) {
    let re = 0;
    let im = 0;
    for (let k = 0; k < M; k++) {
      const a = (2 * Math.PI * h * k) / M;
      re += per.i[k] * Math.cos(a);
      im -= per.i[k] * Math.sin(a);
    }
    harm.push((2 * Math.hypot(re, im)) / M / Math.SQRT2);
  }
  const fund = harm[0];
  const thdI = fund > 1e-6 ? Math.sqrt(Math.max(0, iRms * iRms - fund * fund)) / fund : 0;
  const zFull = Math.hypot(r, w * l);
  const pFull = (r * p.vrms * p.vrms) / (zFull * zFull);
  const tj = DM.tAmb + pTriac * (DM.rthJc + DM.rthCs + DM.rthHs);
  // temps de montée du courant à l'amorçage (self d'antiparasitage)
  const tRise = (2.2 * DM.lChoke) / r;
  const v: DmValues = {
    alpha,
    alphaNeg,
    beta,
    vLoadRms,
    iRms,
    p: pw,
    pFull,
    pf: iRms > 1e-6 ? pw / (p.vrms * iRms) : 0,
    pTriac,
    tj,
    thdI,
    harm,
    dvdt: dvdtMax,
    phi,
    rLoad: r,
    lLoad: l,
    refire,
    tRise,
  };
  return { v, w: W };
}

export const fmtW = (w: number) => (w < 1 ? `${(w * 1e3).toFixed(0)} mW` : w < 100 ? `${w.toPrecision(3)} W` : `${w.toFixed(0)} W`);
export const fmtA = (a: number) => (Math.abs(a) < 1 ? `${(a * 1e3).toFixed(0)} mA` : `${a.toPrecision(3)} A`);
export const fmtDeg = (a: number | null) => (a === null ? '—' : `${((a * 180) / Math.PI).toFixed(0)}°`);
export const fmtDvdt = (x: number) => (x >= 1e6 ? `${(x / 1e6).toPrecision(2)} V/µs` : `${(x / 1e3).toPrecision(2)} V/ms`);

function buildPlot(p: DmSimParams, v: DmValues, w: DmWave): ScopePlot {
  const time = bi('Temps', 'الزمن', 'Time');
  const tr = (label: string, color: string, unit: string, ys: number[], dashed?: boolean): ScopeTrace => ({
    label,
    color,
    unit,
    points: w.t.map((x, k) => [x, ys[k]] as [number, number]),
    dashed,
  });
  if (p.probe === 'triac')
    return {
      title: bi('Tension aux bornes du triac et courant de charge', 'الجهد على طرفي الترياك وتيار الحمل', 'Triac voltage and load current'),
      xLabel: time,
      xUnit: 'ms',
      traces: [tr('v_T', '#e11d48', 'V', w.vt), tr('i', '#0ea5e9', 'A', w.i)],
    };
  if (p.probe === 'trigger')
    return {
      title: bi('Condensateur de déclenchement C2 et seuil du DIAC (±32 V)', 'مكثّف القدح C2 وعتبة DIAC ‏(±32 V)', 'Trigger capacitor C2 and DIAC threshold (±32 V)'),
      xLabel: time,
      xUnit: 'ms',
      traces: [
        tr('v_C2', '#a855f7', 'V', w.vc),
        tr('+V_BO', '#a8a29e', 'V', w.t.map(() => DM.vbo), true),
        tr('−V_BO', '#a8a29e', 'V', w.t.map(() => -DM.vbo), true),
      ],
    };
  if (p.probe === 'spectrum') {
    const fund = v.harm[0] || 1e-9;
    const pts: [number, number][] = [];
    v.harm.forEach((h, k) => {
      const pct = (100 * h) / fund;
      pts.push([2 * k + 1, 0], [2 * k + 1, pct], [2 * k + 1, 0]);
    });
    return {
      title: bi('Harmoniques du courant (% du fondamental, rangs impairs)', 'توافقيات التيار (% من الأساسي، الرتب الفردية)', 'Current harmonics (% of fundamental, odd orders)'),
      xLabel: bi('Rang harmonique', 'رتبة التوافقية', 'Harmonic order'),
      xUnit: '×50 Hz',
      traces: [{ label: 'I_h / I_1', color: '#f97316', unit: '%', points: pts }],
    };
  }
  return {
    title: bi('Secteur et tension sur la charge (découpage de phase)', 'الشبكة والجهد على الحمل (تقطيع الطور)', 'Mains and load voltage (phase cutting)'),
    xLabel: time,
    xUnit: 'ms',
    traces: [tr('v_secteur', '#a8a29e', 'V', w.v, true), tr('v_charge', '#f97316', 'V', w.vl)],
  };
}

export function computeDmSimulation(p: DmSimParams): DmSimReadout {
  const { v, w } = simulate(p);
  let mode: DmMode = 'dim';
  if (p.fault === 'triac-short') mode = 'short';
  else if (v.refire) mode = 'refire';
  else if (v.iRms < 1e-3) mode = 'off';
  else if (v.p > 0.95 * v.pFull) mode = 'full';
  const lampLike = p.load === 'lamp';
  const cards: DmCard[] = [
    { label: bi('Angle d’amorçage α', 'زاوية القدح α', 'Firing angle α'), value: mode === 'short' ? '—' : mode === 'refire' ? fmtDeg(v.alpha) + ' ⚠' : fmtDeg(v.alpha), tone: mode === 'refire' ? 'rose' : 'indigo' },
    { label: bi('Puissance dans la charge', 'القدرة في الحمل', 'Load power'), value: `${fmtW(v.p)} (${f1((100 * v.p) / v.pFull, 0)} %)`, tone: 'orange' },
    { label: bi('Tension efficace charge', 'الجهد الفعّال على الحمل', 'Load RMS voltage'), value: `${f1(v.vLoadRms, 0)} V`, tone: 'sky' },
    { label: bi('Courant efficace', 'التيار الفعّال', 'RMS current'), value: fmtA(v.iRms), tone: 'sky' },
    { label: bi('Facteur de puissance', 'عامل القدرة', 'Power factor'), value: v.iRms > 1e-3 ? f1(v.pf, 2) : '—', tone: v.pf < 0.7 ? 'amber' : 'emerald' },
    { label: bi('Distorsion du courant', 'تشويه التيار', 'Current distortion'), value: v.iRms > 1e-3 ? `${f1(v.thdI * 100, 0)} %` : '—', tone: v.thdI > 0.5 ? 'rose' : v.thdI > 0.1 ? 'amber' : 'emerald' },
    { label: bi('Pertes du triac', 'ضياعات الترياك', 'Triac losses'), value: fmtW(v.pTriac), tone: 'amber' },
    lampLike
      ? { label: bi(`T_j triac (max ${DM.tjMax} °C)`, `T_j الترياك (الأقصى ${DM.tjMax} °C)`, `Triac T_j (max ${DM.tjMax} °C)`), value: `${f1(v.tj, 0)} °C`, tone: v.tj > 100 ? 'rose' : 'stone' }
      : { label: bi('dV/dt au blocage', 'dV/dt عند الحجب', 'dV/dt at turn-off'), value: v.dvdt > 0 ? fmtDvdt(v.dvdt) : '—', tone: v.dvdt > DM.dvdtCom ? 'rose' : 'emerald' },
  ];
  const { status, warning } = buildStatus(p, v, mode);
  return { mode, v, cards, status, warning, plot: buildPlot(p, v, w), wave: w };
}

function buildStatus(p: DmSimParams, v: DmValues, mode: DmMode): { status: BiText; warning?: BiText } {
  const P = fmtW(v.p);
  if (mode === 'short')
    return {
      status: bi('Triac en court-circuit : la charge reçoit toute la sinusoïde, le potentiomètre n’a plus d’effet.', 'الترياك في قصر: يتلقّى الحمل الجيب كاملاً ولم يعد للمقاومة المتغيّرة أيّ أثر.', 'Triac shorted: the load gets the full sine wave, the pot has no effect.'),
      warning: bi(`${P} en permanence. Panne la plus fréquente après une surcharge ou une surtension.`, `${P} باستمرار. العطل الأكثر شيوعاً بعد حمل زائد أو جهد زائد.`, `${P} all the time. The most common failure after an overload or a surge.`),
    };
  if (mode === 'refire')
    return {
      status: bi(`Réamorçage spontané : au blocage, dV/dt = ${fmtDvdt(v.dvdt)} dépasse le (dV/dt)c du triac.`, `إعادة قدح تلقائية: عند الحجب يتجاوز dV/dt = ${fmtDvdt(v.dvdt)} قيمة (dV/dt)c للترياك.`, `Spontaneous re-firing: at turn-off, dV/dt = ${fmtDvdt(v.dvdt)} exceeds the triac’s (dV/dt)c.`),
      warning: bi('Sans snubber, le ventilateur tourne à pleine vitesse quel que soit le réglage.', 'دون snubber تدور المروحة بأقصى سرعة مهما كان الضبط.', 'Without a snubber, the fan runs at full speed whatever the setting.'),
    };
  if (mode === 'off')
    return { status: bi('Le condensateur de déclenchement n’atteint jamais 32 V : le DIAC ne s’amorce pas, la charge est éteinte.', 'لا يبلغ مكثّف القدح 32 V أبداً: لا يُقدح DIAC والحمل منطفئ.', 'The trigger capacitor never reaches 32 V: the DIAC does not fire, the load is off.') };
  return {
    status: bi(
      `α = ${fmtDeg(v.alpha)} : ${P} sur ${fmtW(v.pFull)}, ${f1(v.vLoadRms, 0)} V efficaces, ${fmtA(v.iRms)}.`,
      `α = ${fmtDeg(v.alpha)}: ‏${P} من ${fmtW(v.pFull)}، ${f1(v.vLoadRms, 0)} V فعّالة، ${fmtA(v.iRms)}.`,
      `α = ${fmtDeg(v.alpha)}: ${P} of ${fmtW(v.pFull)}, ${f1(v.vLoadRms, 0)} V RMS, ${fmtA(v.iRms)}.`
    ),
    warning: v.alpha !== null && v.alphaNeg !== null && Math.abs(v.alpha - v.alphaNeg) > (8 * Math.PI) / 180
      ? bi('Amorçage asymétrique entre les deux alternances : composante continue dans la charge.', 'قدح غير متناظر بين النصفين: مركّبة مستمرّة في الحمل.', 'Asymmetric firing between half-cycles: DC component in the load.')
      : undefined,
  };
}

export function buildDmReport(p: DmSimParams, sim: DmSimReadout, lang: Lang): VoltageCalcReport {
  const v = sim.v;
  const L = (fr: string, ar: string, en: string) => ({ fr, ar, en })[lang];
  const ra = potR(p.pot);
  const steps: VoltageCalcReport['steps'] = [
    { label: L('Résistance de charge du réseau', 'مقاومة شحن الشبكة', 'Network charging resistance'), formula: 'R_a = R1 + x·P1', substitution: `3,3 kΩ + ${f1(p.pot, 2)} × 220 kΩ`, result: `${f1(ra / 1e3, 1)} kΩ`, tone: 'sky' },
    { label: L('Constante de temps', 'ثابت الزمن', 'Time constant'), formula: 'τ = R_a·C1', substitution: `${f1(ra / 1e3, 1)} kΩ × ${p.fault === 'c-dry' ? '22' : '100'} nF`, result: `${f1(ra * (p.fault === 'c-dry' ? DM.c1Dry : DM.c1) * 1e3, 2)} ms`, tone: 'sky' },
    { label: L('Charge', 'الحمل', 'Load'), formula: p.load === 'lamp' ? 'R = V² / P' : 'Z = V²·cos φ / P', substitution: `${p.vrms}² / ${p.power} W`, result: p.load === 'lamp' ? `${f1(v.rLoad, 1)} Ω` : `R ${f1(v.rLoad, 0)} Ω · L ${f1(v.lLoad, 2)} H`, tone: 'amber' },
    { label: L('Puissance transmise', 'القدرة المنقولة', 'Power delivered'), formula: 'P = R·I_eff²', substitution: `${f1(v.rLoad, 1)} × ${f1(v.iRms, 3)}²`, result: fmtW(v.p), tone: 'emerald' },
    { label: L('Montée du courant (self 1 mH)', 'صعود التيار (وشيعة 1 mH)', 'Current rise (1 mH choke)'), formula: 't_r ≈ 2,2·L / R', substitution: `2,2 × 1 mH / ${f1(v.rLoad, 1)} Ω`, result: `${f1(v.tRise * 1e6, 0)} µs`, tone: 'sky' },
    { label: L('Température du triac', 'درجة حرارة الترياك', 'Triac temperature'), formula: 'T_j = T_a + P_T·(R_jc + R_cs + R_rad)', substitution: `25 + ${f1(v.pTriac, 2)} × ${DM.rthJc + DM.rthCs + DM.rthHs}`, result: `${f1(v.tj, 0)} °C`, tone: v.tj > 100 ? 'rose' : 'amber' },
  ];
  return {
    headerTitle: L('Calculs : gradateur à triac', 'الحسابات: مغيّر الإضاءة بالترياك', 'Calculations: triac dimmer'),
    summaryEquation: `${p.vrms} V ${p.f} Hz · ${p.load === 'lamp' ? L('lampe', 'مصباح', 'lamp') : L('ventilateur', 'مروحة', 'fan')} ${p.power} W · ${L('réseau', 'شبكة', 'network')} ${p.net === 'double' ? 'RC×2' : 'RC'} · α ${fmtDeg(v.alpha)}`,
    steps,
  };
}
