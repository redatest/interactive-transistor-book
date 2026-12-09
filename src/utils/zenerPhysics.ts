// Modèles physiques de la filière « Diodes Zener ».
// Toutes les grandeurs internes sont en unités SI (V, A, Ω, W, K, s, Hz).
//
// Modèle de diode Zener utilisé partout :
//  - sens inverse : coude adouci « softplus » I_Z = (s/r_z)·ln(1 + e^{(V_R − V_0)/s}),
//    calé pour que V_R(I_ZT) = V_Z (à 25 °C) et que la résistance dynamique tende vers r_z ;
//  - sens direct : diode de Shockley I = I_S·(e^{V/V_T} − 1) ;
//  - température : V_Z(T) = V_Z + TC(V_Z)·(T − 25 °C), V_F baisse de 2 mV/K.
import { BiText, Lang } from '../types';
import { VoltageCalcReport } from './voltageCalculations';
import { fmtA, fmtOhm, fmtV, fmtW, InductorStep, ScopePlot, ScopeTrace } from './inductorPhysics';

export { fmtA, fmtOhm, fmtV, fmtW };

export const VT = 0.02585; // thermal voltage at 25 °C
export const DIODE_IS = 1e-14; // → V_F ≈ 0.71 V at 10 mA
export const DIODE_TC = -0.002; // V/K
const BJT_IS = 0.01 * Math.exp(-0.65 / VT); // → V_BE = 0.65 V at 10 mA

export type ZenerTopology =
  | 'principle'
  | 'breakdown'
  | 'regulator'
  | 'design'
  | 'power'
  | 'params'
  | 'association'
  | 'clipper'
  | 'ballast';

export interface ZenerSimParams {
  chapterId: number;
  exampleId: string;
  topology: ZenerTopology;
  plotMode: 'default' | 'alt';

  // Zener model
  vz: number; // V at I_ZT, 25 °C
  rz: number; // Ω, dynamic resistance at I_ZT
  iztMA: number;
  izkMA: number;
  pmaxW: number;

  // Circuit
  sourceV: number; // E (signed for 'principle'), V_in otherwise
  resistanceOhm: number; // series R
  loadOhm: number;
  loadOn: boolean;
  tempC: number; // junction (ch. 3, 9) or ambient (ch. 7) temperature

  // ch. 6 – design window
  vinMinV: number;
  vinMaxV: number;
  ilMinMA: number;
  ilMaxMA: number;

  // ch. 7 – thermal
  rthKW: number;
  tjMaxC: number;

  // ch. 8 – datasheet
  partIndex: number;
  testCurrentMA: number;

  // ch. 9 – associations
  assoc: 'series' | 'parallel' | 'zener-diode';
  vz2: number;

  // ch. 9-10 – clipper
  amplitudeV: number;
  freqHz: number;
  clipMode: 'single' | 'double';

  // ch. 10 – ballast transistor
  beta: number;
}

export function createDefaultZenerParams(overrides: Partial<ZenerSimParams> = {}): ZenerSimParams {
  return {
    chapterId: 1,
    exampleId: '',
    topology: 'principle',
    plotMode: 'default',
    vz: 5.1,
    rz: 5,
    iztMA: 20,
    izkMA: 1,
    pmaxW: 1,
    sourceV: -12,
    resistanceOhm: 470,
    loadOhm: 1000,
    loadOn: true,
    tempC: 25,
    vinMinV: 9,
    vinMaxV: 15,
    ilMinMA: 0,
    ilMaxMA: 30,
    rthKW: 150,
    tjMaxC: 200,
    partIndex: 1,
    testCurrentMA: 49,
    assoc: 'series',
    vz2: 5.1,
    amplitudeV: 12,
    freqHz: 50,
    clipMode: 'single',
    beta: 100,
    ...overrides,
  };
}

// ---------------------------------------------------------------------------
// Datasheet parts (série 1N47xxA, 1 W, valeurs typiques à 25 °C)
// ---------------------------------------------------------------------------
export interface ZenerPart {
  ref: string;
  vz: number;
  iztMA: number;
  zzt: number;
  izkMA: number;
  zzk: number;
  izmMA: number;
  pmaxW: number;
}

export const ZENER_PARTS: ZenerPart[] = [
  { ref: '1N4728A', vz: 3.3, iztMA: 76, zzt: 10, izkMA: 1, zzk: 400, izmMA: 276, pmaxW: 1 },
  { ref: '1N4733A', vz: 5.1, iztMA: 49, zzt: 7, izkMA: 1, zzk: 550, izmMA: 178, pmaxW: 1 },
  { ref: '1N4735A', vz: 6.2, iztMA: 41, zzt: 2, izkMA: 1, zzk: 700, izmMA: 146, pmaxW: 1 },
  { ref: '1N4739A', vz: 9.1, iztMA: 28, zzt: 5, izkMA: 0.5, zzk: 700, izmMA: 100, pmaxW: 1 },
  { ref: '1N4742A', vz: 12, iztMA: 21, zzt: 9, izkMA: 0.25, zzk: 700, izmMA: 76, pmaxW: 1 },
  { ref: '1N4744A', vz: 15, iztMA: 17, zzt: 14, izkMA: 0.25, zzk: 700, izmMA: 61, pmaxW: 1 },
];

/** E24 voltages available as standard Zener diodes. */
export const ZENER_E24 = [2.4, 2.7, 3.0, 3.3, 3.6, 3.9, 4.3, 4.7, 5.1, 5.6, 6.2, 6.8, 7.5, 8.2, 9.1, 10, 11, 12, 13, 15, 16, 18, 20, 22, 24, 27, 30, 33, 36, 39, 43, 47];

/** 1N47xxA reference for a voltage of the E24 list (1N4728A = 3.3 V … 1N4756A = 47 V). */
export function ref1N47(vz: number): string | null {
  const i = ZENER_E24.findIndex((v) => Math.abs(v - vz) < 1e-6);
  const i33 = ZENER_E24.indexOf(3.3);
  if (i < i33) return null;
  return `1N47${28 + i - i33}A`;
}

/** Decode a BZX-style marking: "BZX84-C5V1" → 5.1 V ±5 %, "BZX55C12" → 12 V ±5 %, "4V7" → 4.7 V. */
export function decodeZenerCode(code: string): { vz: number; tolPct: number | null } | null {
  const c = code.toUpperCase().replace(/\s+/g, '');
  const m = c.match(/(?:BZ[XVT]\d+-?)?([ABCD])?(\d{1,3})(?:V(\d))?$/);
  if (!m) return null;
  const whole = Number(m[2]);
  const frac = m[3] !== undefined ? Number(m[3]) / 10 : 0;
  const vz = whole + frac;
  if (!(vz > 0) || vz > 400) return null;
  const tol: Record<string, number> = { A: 1, B: 2, C: 5, D: 10 };
  return { vz: +vz.toFixed(2), tolPct: m[1] ? tol[m[1]] : null };
}

// ---------------------------------------------------------------------------
// Core device model
// ---------------------------------------------------------------------------
export interface ZenerModel {
  vz: number;
  rz: number;
  izt: number; // A
  tempC: number;
}

const TC_TABLE: [number, number][] = [
  [2.4, -2.6],
  [3.3, -2.3],
  [4.7, -1.2],
  [5.1, -0.3],
  [5.6, 0.9],
  [6.2, 2.1],
  [8.2, 4.7],
  [10, 6.5],
  [12, 8.4],
  [15, 11],
  [24, 20],
  [33, 29],
  [47, 43],
];

/** Typical temperature coefficient of V_Z, in V/K (order of magnitude, BZX/1N47xx families). */
export function zenerTc(vz: number): number {
  const t = TC_TABLE;
  if (vz <= t[0][0]) return t[0][1] / 1000;
  for (let i = 1; i < t.length; i++) {
    if (vz <= t[i][0]) {
      const [x0, y0] = t[i - 1];
      const [x1, y1] = t[i];
      return (y0 + ((y1 - y0) * (vz - x0)) / (x1 - x0)) / 1000;
    }
  }
  const [x0, y0] = t[t.length - 2];
  const [x1, y1] = t[t.length - 1];
  return (y1 + ((y1 - y0) * (vz - x1)) / (x1 - x0)) / 1000;
}

const lnExpm1 = (x: number) => (x > 30 ? x : Math.log(Math.expm1(x)));
const softplus = (a: number) => (a > 40 ? a : Math.log1p(Math.exp(a)));
const kneeS = (m: ZenerModel) => Math.min(0.3, Math.max(0.004, (m.izt * m.rz) / 5));
export const zenerVzAtTemp = (m: ZenerModel) => m.vz + zenerTc(m.vz) * (m.tempC - 25);
const v0Of = (m: ZenerModel) => zenerVzAtTemp(m) - kneeS(m) * lnExpm1((m.izt * m.rz) / kneeS(m));

export function diodeForwardCurrent(v: number, tempC = 25): number {
  return DIODE_IS * (Math.exp(Math.min(80, (v - DIODE_TC * (tempC - 25)) / VT)) - 1);
}
export function diodeForwardVoltage(i: number, tempC = 25): number {
  return VT * Math.log(Math.max(i, 0) / DIODE_IS + 1) + DIODE_TC * (tempC - 25);
}

/** Current cathode→anode for a voltage V_R = V_K − V_A (positive in breakdown, negative when forward biased). */
export function zenerReverseCurrent(m: ZenerModel, vr: number): number {
  const s = kneeS(m);
  return (s / m.rz) * softplus((vr - v0Of(m)) / s) - diodeForwardCurrent(-vr, m.tempC);
}

/** Reverse voltage V_R for a reverse current I > 0 (inverse of the breakdown branch). */
export function zenerVoltageAt(m: ZenerModel, i: number): number {
  if (i <= 0) return 0;
  const s = kneeS(m);
  return Math.max(0, v0Of(m) + s * lnExpm1((i * m.rz) / s));
}

/** Dynamic resistance dV_R/dI at a reverse current I. */
export function zenerDynamicResistance(m: ZenerModel, i: number): number {
  const s = kneeS(m);
  return m.rz / -Math.expm1((-Math.max(i, 1e-15) * m.rz) / s);
}

function bisect(f: (x: number) => number, lo: number, hi: number, n = 90): number {
  let flo = f(lo);
  for (let k = 0; k < n; k++) {
    const mid = (lo + hi) / 2;
    const fm = f(mid);
    if (fm > 0 === flo > 0) {
      lo = mid;
      flo = fm;
    } else hi = mid;
  }
  return (lo + hi) / 2;
}

/** Shunt regulator: V_s → R → node ; Zener (cathode on node) and optional load R_L to ground. */
export function solveShunt(m: ZenerModel, vs: number, r: number, rl: number | null) {
  const iel = (v: number) => zenerReverseCurrent(m, v);
  const v = bisect((x) => (vs - x) / r - iel(x) - (rl ? x / rl : 0), Math.min(vs, 0) - 2, Math.max(vs, 0) + 2);
  return { v, iz: iel(v), ir: (vs - v) / r, il: rl ? v / rl : 0 };
}

/** Current through two Zeners in anti-series (back-to-back) for a voltage v across the pair. */
export function antiSeriesCurrent(m: ZenerModel, v: number): number {
  const a = Math.abs(v);
  const g = (lg: number) => {
    const i = 10 ** lg;
    return a - zenerVoltageAt(m, i) - diodeForwardVoltage(i, m.tempC);
  };
  if (g(-15) <= 0) return 0;
  const lg = bisect(g, -15, 2, 70);
  return Math.sign(v) * 10 ** lg;
}

/** Zener + NPN emitter-follower ("ballast") regulator. */
export function solveBallast(m: ZenerModel, vs: number, r: number, rl: number, beta: number) {
  const emitter = (vn: number) => (vn <= 0 ? 0 : bisect((ve) => BJT_IS * Math.exp(Math.min(80, (vn - ve) / VT)) - ve / rl, 0, vn, 70));
  const ib = (vn: number) => emitter(vn) / rl / (beta + 1);
  const vn = bisect((x) => (vs - x) / r - zenerReverseCurrent(m, x) - ib(x), 0, Math.max(vs, 0.01));
  const ve = emitter(vn);
  const ie = ve / rl;
  return { vn, ve, ie, ib: ie / (beta + 1), iz: zenerReverseCurrent(m, vn), ir: (vs - vn) / r, vbe: vn - ve, pq: (vs - ve) * ie };
}

// ---------------------------------------------------------------------------
// Simulation output
// ---------------------------------------------------------------------------
export interface ZenerCard {
  label: BiText;
  value: string;
  /** Language-dependent value (overrides value). */
  valueBi?: BiText;
  tone: 'teal' | 'amber' | 'sky' | 'emerald' | 'rose' | 'stone';
}

export type ZenerRegion = 'forward' | 'off' | 'knee' | 'breakdown';

export interface ZenerSimReadout {
  cards: ZenerCard[];
  steps: InductorStep[];
  summary: string;
  status: BiText;
  warning?: BiText;
  plot: ScopePlot;
  /** 0..1 current through the series resistor (animation speed). */
  flow: number;
  /** 0..1 share of that current taken by the Zener. */
  spill: number;
  /** 0..1.2 output voltage relative to V_Z (tank level in the analogy). */
  level: number;
  region: ZenerRegion;
  hot?: 'zener' | 'resistor' | 'transistor' | 'none';
  labels: Record<string, string>;
}

const linspace = (a: number, b: number, n: number) => Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1));
const logspace = (a: number, b: number, n: number) => linspace(Math.log10(a), Math.log10(b), n).map((x) => 10 ** x);
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });
const mA = (i: number) => i * 1000;
const f2 = (v: number) => v.toFixed(2);
const fmtMA = (i: number) => fmtA(i);
const fmtT = (t: number) => `${t.toFixed(0)} °C`;
const fmtTc = (tc: number) => `${tc >= 0 ? '+' : ''}${(tc * 1000).toFixed(1)} mV/K`;

export const modelOf = (p: ZenerSimParams, vz = p.vz, tempC = p.tempC): ZenerModel => ({ vz, rz: p.rz, izt: p.iztMA / 1000, tempC });

function regionOf(m: ZenerModel, vr: number, iz: number, izk: number): ZenerRegion {
  if (vr < 0 && -iz > 1e-4) return 'forward';
  if (iz >= izk) return 'breakdown';
  if (iz > izk * 0.02 && vr > 0) return 'knee';
  void m;
  return 'off';
}

const REGION_TXT: Record<ZenerRegion, BiText> = {
  forward: bi('Directe', 'مباشر', 'Forward'),
  off: bi('Bloquée', 'محجوب', 'Blocked'),
  knee: bi('Coude', 'المنعطف', 'Knee'),
  breakdown: bi('Zone Zener', 'منطقة زينر', 'Zener region'),
};

/** Full I-V curve of a Zener in the standard convention (x = V_AK in V, y = I_AK in mA). */
function ivCurve(m: ZenerModel, iMax: number): [number, number][] {
  const rev = logspace(1e-7, iMax, 70)
    .reverse()
    .map((i) => [-zenerVoltageAt(m, i), -mA(i)] as [number, number]);
  const fwd = logspace(1e-7, iMax, 50).map((i) => [diodeForwardVoltage(i, m.tempC), mA(i)] as [number, number]);
  return [...rev, [0, 0], ...fwd];
}

// ---------------------------------------------------------------------------
// Dispatcher
// ---------------------------------------------------------------------------
export function computeZenerSimulation(p: ZenerSimParams): ZenerSimReadout {
  switch (p.topology) {
    case 'principle':
      return simPrinciple(p);
    case 'breakdown':
      return simBreakdown(p);
    case 'regulator':
      return simRegulator(p);
    case 'design':
      return simDesign(p);
    case 'power':
      return simPower(p);
    case 'params':
      return simParams(p);
    case 'association':
      return simAssociation(p);
    case 'clipper':
      return simClipper(p);
    case 'ballast':
    default:
      return simBallast(p);
  }
}

// ----- ch. 1, 2, 4 : one Zener, one resistor, a signed source ---------------
function simPrinciple(p: ZenerSimParams): ZenerSimReadout {
  const m = modelOf(p);
  const E = p.sourceV;
  const R = p.resistanceOhm;
  const sol = solveShunt(m, -E, R, null); // node = cathode, source applied to the anode side
  const vr = sol.v;
  const vak = -vr;
  const iak = (E - vak) / R;
  const izk = p.izkMA / 1000;
  const region = regionOf(m, vr, -iak, izk);
  const pd = Math.abs(vak * iak);
  const vzT = zenerVzAtTemp(m);

  const iMax = Math.max(1.4 * Math.abs(iak), 0.03, Math.abs(E) / R / 2);
  const lim = mA(iMax) * 1.05;
  const xs = linspace(-(vzT + 3), 1.2, 60);
  const plot: ScopePlot =
    p.plotMode === 'alt'
      ? {
          title: bi('Zoom sur le coude Zener (courant en échelle log)', 'تكبير منعطف زينر (التيار بسلّم لوغاريتمي)', 'Zoom on the Zener knee (log current scale)'),
          xLabel: bi('Tension inverse V_R', 'الجهد العكسي V_R', 'Reverse voltage V_R'),
          xUnit: 'V',
          yLog: true,
          traces: [
            { label: 'I_Z (mA)', color: '#14b8a6', unit: 'mA', points: logspace(1e-6, Math.max(3 * m.izt, 1.5 * Math.abs(iak)), 90).map((i) => [zenerVoltageAt(m, i), mA(i)]) },
            { label: 'I_ZK', color: '#f59e0b', unit: 'mA', dashed: true, points: [[vzT - 0.8, p.izkMA], [vzT + 0.5, p.izkMA]] },
            { label: 'I_ZT', color: '#38bdf8', unit: 'mA', dashed: true, points: [[vzT - 0.8, p.iztMA], [vzT + 0.5, p.iztMA]] },
          ],
          markerX: vr > 0 && -iak > 1e-6 ? vr : undefined,
          markerY: -mA(iak),
        }
      : {
          title: bi('Caractéristique I(V) et droite de charge', 'المميّزة I(V) وخط الحمل', 'I(V) characteristic and load line'),
          xLabel: bi('Tension V_AK', 'الجهد V_AK', 'Voltage V_AK'),
          xUnit: 'V',
          traces: [
            { label: 'I_AK (mA)', color: '#14b8a6', unit: 'mA', points: ivCurve(m, iMax).filter(([, y]) => Math.abs(y) <= lim) },
            {
              label: '(E − V)/R',
              color: '#f59e0b',
              unit: 'mA',
              dashed: true,
              points: xs.map((x) => [x, mA((E - x) / R)] as [number, number]).filter(([, y]) => Math.abs(y) <= lim),
            },
          ],
          markerX: vak,
          markerY: mA(iak),
        };

  const steps: InductorStep[] =
    region === 'forward'
      ? [
          { label: bi('Diode passante en direct', 'الدايود مارّ في الاتجاه المباشر', 'Diode forward conducting'), formula: 'V_AK ≈ V_F ≈ 0,7 V', substitution: `V_AK = ${f2(vak)} V`, result: fmtV(vak), tone: 'emerald' },
          { label: bi('Courant (loi des mailles)', 'التيار (قانون العروة)', 'Current (KVL)'), formula: 'I = (E − V_F) / R', substitution: `(${f2(E)} − ${f2(vak)}) / ${fmtOhm(R)}`, result: fmtMA(iak), tone: 'amber' },
        ]
      : region === 'breakdown' || region === 'knee'
      ? [
          { label: bi('Zener en claquage inverse', 'زينر في الانهيار العكسي', 'Zener in reverse breakdown'), formula: 'V_R ≈ V_Z + r_z·I_Z', substitution: `${f2(vzT)} V (± r_z·ΔI)`, result: fmtV(vr), tone: 'sky' },
          { label: bi('Courant Zener', 'تيار زينر', 'Zener current'), formula: 'I_Z = (|E| − V_Z) / R', substitution: `(${f2(Math.abs(E))} − ${f2(vr)}) / ${fmtOhm(R)}`, result: fmtMA(-iak), tone: 'amber' },
          { label: bi('Puissance dans la Zener', 'القدرة في زينر', 'Power in the Zener'), formula: 'P_Z = V_Z · I_Z', substitution: `${f2(vr)} V × ${fmtMA(-iak)}`, result: fmtW(pd), tone: 'rose' },
        ]
      : [
          { label: bi('Tension inverse insuffisante', 'جهد عكسي غير كافٍ', 'Reverse voltage too low'), formula: '|E| < V_Z ⇒ I ≈ 0', substitution: `${f2(Math.abs(E))} V < ${f2(vzT)} V`, result: fmtMA(-iak), tone: 'sky' },
          { label: bi('Toute la tension sur la diode', 'كل الجهد على الدايود', 'All the voltage across the diode'), formula: 'V_R = |E| − R·I ≈ |E|', substitution: `${f2(Math.abs(E))} − ${fmtOhm(R)} × ${fmtMA(-iak)}`, result: fmtV(vr), tone: 'emerald' },
        ];

  const statusMap: Record<ZenerRegion, BiText> = {
    forward: bi(
      `Polarisation directe : la Zener conduit comme une diode ordinaire, V_AK ≈ ${f2(vak)} V.`,
      `انحياز مباشر: يمرّر زينر التيار مثل دايود عادي، V_AK ≈ ${f2(vak)} V.`,
      `Forward bias: the Zener conducts like an ordinary diode, V_AK ≈ ${f2(vak)} V.`
    ),
    off: bi(
      `Polarisation inverse sous V_Z : la diode bloque, presque toute la tension (${f2(vr)} V) est à ses bornes.`,
      `انحياز عكسي تحت V_Z: الدايود يحجب، وكل الجهد تقريباً (${f2(vr)} V) بين طرفيه.`,
      `Reverse bias below V_Z: the diode blocks, almost all the voltage (${f2(vr)} V) is across it.`
    ),
    knee: bi(
      `Juste au coude : la Zener commence à conduire mais I_Z < I_ZK, la tension n’est pas encore bien fixée.`,
      `عند المنعطف تماماً: بدأ زينر يمرّر لكن I_Z < I_ZK، فالجهد لم يثبت بعد جيداً.`,
      `Right at the knee: the Zener starts conducting but I_Z < I_ZK, the voltage is not yet well pinned.`
    ),
    breakdown: bi(
      `Zone Zener : la tension reste bloquée près de ${f2(vr)} V ; l’excédent (${f2(Math.abs(E) - vr)} V) tombe dans R.`,
      `منطقة زينر: يبقى الجهد مثبّتاً قرب ${f2(vr)} V؛ والفائض (${f2(Math.abs(E) - vr)} V) يسقط في R.`,
      `Zener region: the voltage stays pinned near ${f2(vr)} V; the excess (${f2(Math.abs(E) - vr)} V) drops across R.`
    ),
  };

  return {
    cards: [
      { label: bi('Tension V_AK', 'الجهد V_AK', 'Voltage V_AK'), value: fmtV(vak), tone: 'teal' },
      { label: bi('Courant I_AK', 'التيار I_AK', 'Current I_AK'), value: fmtMA(iak), tone: 'amber' },
      { label: bi('Puissance diode', 'قدرة الدايود', 'Diode power'), value: fmtW(pd), tone: 'rose' },
      { label: bi('Région', 'المنطقة', 'Region'), value: '', valueBi: REGION_TXT[region], tone: 'stone' },
    ],
    steps,
    summary: `E = R·I + V_AK → ${f2(E)} V = ${fmtOhm(R)} × ${fmtMA(iak)} + ${f2(vak)} V`,
    status: statusMap[region],
    warning: pd > p.pmaxW ? overPower(pd, p.pmaxW) : undefined,
    plot,
    flow: clamp01(Math.abs(iak) / 0.06),
    spill: region === 'breakdown' ? 1 : region === 'knee' ? 0.3 : 0,
    level: clamp01(Math.max(vr, 0) / Math.max(vzT, 0.1)) * (region === 'breakdown' ? 1.05 : 1),
    region,
    hot: pd > p.pmaxW ? 'zener' : 'none',
    labels: { E: `${f2(E)} V`, R: fmtOhm(R), Vz: `${f2(p.vz)} V`, V: fmtV(vak), I: fmtMA(iak) },
  };
}

function overPower(p: number, pmax: number): BiText {
  return bi(
    `Surcharge : P = ${fmtW(p)} dépasse P_max = ${fmtW(pmax)}. La jonction surchauffe et la Zener finit en court-circuit.`,
    `حمل زائد: P = ${fmtW(p)} تتجاوز P_max = ${fmtW(pmax)}. تسخن الوصلة ويتحوّل زينر في النهاية إلى دارة قصيرة.`,
    `Overload: P = ${fmtW(p)} exceeds P_max = ${fmtW(pmax)}. The junction overheats and the Zener ends up shorted.`
  );
}

// ----- ch. 3 : breakdown voltage, mechanism and temperature ----------------
function simBreakdown(p: ZenerSimParams): ZenerSimReadout {
  const m25 = modelOf(p, p.vz, 25);
  const mT = modelOf(p);
  const i = p.iztMA / 1000;
  const v25 = zenerVoltageAt(m25, i);
  const vT = zenerVoltageAt(mT, i);
  const tc = zenerTc(p.vz);
  const dv = vT - v25;
  const mech: BiText =
    p.vz < 5
      ? bi('l’effet Zener (tunnel)', 'تأثير زينر (النفق)', 'the Zener (tunnelling) effect')
      : p.vz > 6.5
      ? bi('l’effet d’avalanche', 'تأثير الانهيار الجليدي', 'the avalanche effect')
      : bi('un mélange des effets Zener et avalanche', 'مزيج من تأثيري زينر والانهيار الجليدي', 'a mix of the Zener and avalanche effects');

  const plot: ScopePlot =
    p.plotMode === 'alt'
      ? {
          title: bi('Coefficient de température typique selon V_Z', 'معامل الحرارة النموذجي حسب V_Z', 'Typical temperature coefficient vs V_Z'),
          xLabel: bi('Tension Zener V_Z', 'جهد زينر V_Z', 'Zener voltage V_Z'),
          xUnit: 'V',
          traces: [
            { label: 'TC (mV/K)', color: '#14b8a6', unit: 'mV/K', points: linspace(2.4, 24, 120).map((v) => [v, zenerTc(v) * 1000]) },
            { label: '0', color: '#64748b', unit: 'mV/K', dashed: true, points: [[2.4, 0], [24, 0]] },
          ],
          markerX: p.vz,
          markerY: tc * 1000,
        }
      : {
          title: bi('Zone de claquage à 25 °C et à la température choisie', 'منطقة الانهيار عند 25 °C وعند الحرارة المختارة', 'Breakdown region at 25 °C and at the chosen temperature'),
          xLabel: bi('Tension inverse V_R', 'الجهد العكسي V_R', 'Reverse voltage V_R'),
          xUnit: 'V',
          traces: [
            { label: `I_Z @ ${fmtT(p.tempC)}`, color: '#14b8a6', unit: 'mA', points: logspace(1e-6, 2 * i, 80).map((x) => [zenerVoltageAt(mT, x), mA(x)]) },
            { label: 'I_Z @ 25 °C', color: '#94a3b8', unit: 'mA', dashed: true, points: logspace(1e-6, 2 * i, 80).map((x) => [zenerVoltageAt(m25, x), mA(x)]) },
          ],
          markerX: vT,
          markerY: p.iztMA,
        };

  return {
    cards: [
      { label: bi('V_Z à 25 °C', 'V_Z عند 25 °C', 'V_Z at 25 °C'), value: fmtV(v25), tone: 'teal' },
      { label: bi(`V_Z à ${fmtT(p.tempC)}`, `V_Z عند ${fmtT(p.tempC)}`, `V_Z at ${fmtT(p.tempC)}`), value: fmtV(vT), tone: 'sky' },
      { label: bi('Coefficient TC', 'المعامل TC', 'Coefficient TC'), value: fmtTc(tc), tone: tc >= 0 ? 'rose' : 'sky' },
      { label: bi('Dérive ΔV_Z', 'الانجراف ΔV_Z', 'Drift ΔV_Z'), value: `${dv >= 0 ? '+' : ''}${(dv * 1000).toFixed(0)} mV`, tone: 'amber' },
    ],
    steps: [
      { label: bi('Mécanisme de claquage', 'آلية الانهيار', 'Breakdown mechanism'), formula: 'V_Z < 5 V : Zener · V_Z > 6 V : avalanche', substitution: `V_Z = ${f2(p.vz)} V`, result: p.vz < 5 ? 'Zener' : p.vz > 6.5 ? 'avalanche' : 'Zener + avalanche', tone: 'sky' },
      { label: bi('Coefficient de température', 'معامل الحرارة', 'Temperature coefficient'), formula: 'TC = ΔV_Z / ΔT', substitution: `${(tc * 1000).toFixed(2)} mV/K = ${((tc / p.vz) * 100).toFixed(3)} %/K`, result: fmtTc(tc), tone: 'amber' },
      { label: bi('Dérive thermique', 'الانجراف الحراري', 'Thermal drift'), formula: 'ΔV_Z = TC · (T − 25 °C)', substitution: `${(tc * 1000).toFixed(2)} mV/K × ${(p.tempC - 25).toFixed(0)} K`, result: `${(dv * 1000).toFixed(0)} mV`, tone: 'emerald' },
    ],
    summary: `V_Z(T) = V_Z(25 °C) + TC·(T − 25) = ${f2(v25)} + ${(tc * 1000).toFixed(2)}·10⁻³ × ${(p.tempC - 25).toFixed(0)} = ${f2(vT)} V`,
    status: bi(
      `À ${f2(p.vz)} V, le claquage est dû à ${mech.fr} : V_Z ${tc > 0.0002 ? 'augmente' : tc < -0.0002 ? 'diminue' : 'varie très peu'} quand la jonction chauffe.`,
      `عند ${f2(p.vz)} V يعود الانهيار إلى ${mech.ar}: V_Z ${tc > 0.0002 ? 'يزداد' : tc < -0.0002 ? 'ينقص' : 'يتغيّر قليلاً جداً'} عندما تسخن الوصلة.`,
      `At ${f2(p.vz)} V, breakdown is due to ${mech.en}: V_Z ${tc > 0.0002 ? 'rises' : tc < -0.0002 ? 'falls' : 'barely changes'} as the junction heats up.`
    ),
    plot,
    flow: 0.6,
    spill: 1,
    level: 1,
    region: 'breakdown',
    hot: Math.abs(p.tempC - 25) > 40 ? 'zener' : 'none',
    labels: { Vz: fmtV(vT), I: fmtMA(i), T: fmtT(p.tempC), tc: fmtTc(tc) },
  };
}

// ----- ch. 5 : shunt regulator ---------------------------------------------
function simRegulator(p: ZenerSimParams): ZenerSimReadout {
  const m = modelOf(p);
  const vin = p.sourceV;
  const R = p.resistanceOhm;
  const rl = p.loadOn ? p.loadOhm : null;
  const s = solveShunt(m, vin, R, rl);
  const izk = p.izkMA / 1000;
  const region = regionOf(m, s.v, s.iz, izk);
  const pz = s.v * Math.max(s.iz, 0);
  const pr = s.ir * s.ir * R;
  const dV = 1;
  const lineReg = (solveShunt(m, vin + dV, R, rl).v - solveShunt(m, vin - dV, R, rl).v) / (2 * dV);
  const vNoLoad = solveShunt(m, vin, R, null).v;
  const loadReg = vNoLoad - s.v;
  const vNoZener = rl ? (vin * rl) / (R + rl) : vin;
  const vzT = zenerVzAtTemp(m);

  const vMax = Math.max(2 * vin, vzT + 6);
  const plot: ScopePlot =
    p.plotMode === 'alt'
      ? (() => {
          const pts = logspace(Math.max(R / 8, 1), 1e6, 90)
            .reverse()
            .map((r) => ({ r, s: solveShunt(m, vin, R, r) }));
          return {
            title: bi('Régulation de charge : V_out et I_Z selon le courant demandé', 'تنظيم الحمل: V_out و I_Z حسب التيار المطلوب', 'Load regulation: V_out and I_Z vs the current drawn'),
            xLabel: bi('Courant de charge I_L', 'تيار الحمل I_L', 'Load current I_L'),
            xUnit: 'mA',
            traces: [
              { label: 'V_out (V)', color: '#14b8a6', unit: 'V', points: pts.map(({ s: q }) => [mA(q.il), q.v] as [number, number]) },
              { label: 'I_Z (mA)', color: '#f59e0b', unit: 'mA', points: pts.map(({ s: q }) => [mA(q.il), mA(Math.max(q.iz, 0))] as [number, number]) },
            ],
            markerX: mA(s.il),
            markerY: s.v,
          };
        })()
      : {
          title: bi('Régulation de ligne : V_out et I_Z selon V_in', 'تنظيم الخط: V_out و I_Z حسب V_in', 'Line regulation: V_out and I_Z vs V_in'),
          xLabel: bi('Tension d’entrée V_in', 'جهد الدخل V_in', 'Input voltage V_in'),
          xUnit: 'V',
          traces: [
            { label: 'V_out (V)', color: '#14b8a6', unit: 'V', points: linspace(0, vMax, 90).map((x) => [x, solveShunt(m, x, R, rl).v] as [number, number]) },
            { label: 'I_Z (mA)', color: '#f59e0b', unit: 'mA', points: linspace(0, vMax, 90).map((x) => [x, mA(Math.max(0, solveShunt(m, x, R, rl).iz))] as [number, number]) },
          ],
          markerX: vin,
          markerY: s.v,
        };

  let warning: BiText | undefined;
  if (pz > p.pmaxW) warning = overPower(pz, p.pmaxW);
  else if (region !== 'breakdown')
    warning = bi(
      `I_Z = ${fmtMA(s.iz)} < I_ZK = ${fmtMA(izk)} : la Zener sort de sa zone, V_out n’est plus régulée (${f2(s.v)} V).`,
      `I_Z = ${fmtMA(s.iz)} < I_ZK = ${fmtMA(izk)}: يخرج زينر من منطقته، ولم يعد V_out منظَّماً (${f2(s.v)} V).`,
      `I_Z = ${fmtMA(s.iz)} < I_ZK = ${fmtMA(izk)}: the Zener leaves its region, V_out is no longer regulated (${f2(s.v)} V).`
    );

  return {
    cards: [
      { label: bi('Sortie V_out', 'الخرج V_out', 'Output V_out'), value: fmtV(s.v), tone: 'teal' },
      { label: bi('Courant Zener I_Z', 'تيار زينر I_Z', 'Zener current I_Z'), value: fmtMA(s.iz), tone: 'amber' },
      { label: bi('Courant charge I_L', 'تيار الحمل I_L', 'Load current I_L'), value: fmtMA(s.il), tone: 'sky' },
      { label: bi('Régulation ΔV_out/ΔV_in', 'التنظيم ΔV_out/ΔV_in', 'Regulation ΔV_out/ΔV_in'), value: `${(lineReg * 100).toFixed(1)} %`, tone: 'emerald' },
    ],
    steps: [
      { label: bi('Courant dans R', 'التيار في R', 'Current in R'), formula: 'I_R = (V_in − V_Z) / R', substitution: `(${f2(vin)} − ${f2(s.v)}) / ${fmtOhm(R)}`, result: fmtMA(s.ir), tone: 'amber' },
      { label: bi('Courant de charge', 'تيار الحمل', 'Load current'), formula: 'I_L = V_Z / R_L', substitution: rl ? `${f2(s.v)} / ${fmtOhm(rl)}` : 'R_L = ∞', result: fmtMA(s.il), tone: 'sky' },
      { label: bi('Loi des nœuds', 'قانون العُقد', 'Current law (KCL)'), formula: 'I_Z = I_R − I_L', substitution: `${fmtMA(s.ir)} − ${fmtMA(s.il)}`, result: fmtMA(s.iz), tone: 'emerald' },
      { label: bi('Atténuation des variations', 'توهين التغيّرات', 'Ripple attenuation'), formula: 'ΔV_out/ΔV_in ≈ (r_z ∥ R_L) / (R + r_z ∥ R_L)', substitution: `r_z = ${fmtOhm(zenerDynamicResistance(m, Math.max(s.iz, 1e-9)))}`, result: `${(lineReg * 100).toFixed(2)} %`, tone: 'sky' },
    ],
    summary: `I_R = I_Z + I_L → ${fmtMA(s.ir)} = ${fmtMA(s.iz)} + ${fmtMA(s.il)}   ·   V_out(Z ✗) = ${f2(vNoZener)} V   ·   ΔV_out(R_L = ∞ → R_L) = ${(loadReg * 1000).toFixed(0)} mV`,
    status:
      region === 'breakdown'
        ? bi(
            `Régulation active : V_out = ${f2(s.v)} V. Une variation de 1 V à l’entrée ne déplace la sortie que de ${(lineReg * 1000).toFixed(0)} mV. P_Z = ${fmtW(pz)}, P_R = ${fmtW(pr)}.`,
            `التنظيم فعّال: V_out = ${f2(s.v)} V. تغيّر 1 V في الدخل لا يحرّك الخرج إلا بـ ${(lineReg * 1000).toFixed(0)} mV. P_Z = ${fmtW(pz)}، P_R = ${fmtW(pr)}.`,
            `Regulation active: V_out = ${f2(s.v)} V. A 1 V change at the input moves the output by only ${(lineReg * 1000).toFixed(0)} mV. P_Z = ${fmtW(pz)}, P_R = ${fmtW(pr)}.`
          )
        : bi(
            `Pas assez de courant pour la Zener : la sortie suit simplement le pont diviseur R / R_L.`,
            `التيار غير كافٍ لزينر: يتبع الخرج ببساطة مقسّم الجهد R / R_L.`,
            `Not enough current for the Zener: the output simply follows the R / R_L divider.`
          ),
    warning,
    plot,
    flow: clamp01(s.ir / 0.06),
    spill: clamp01(Math.max(s.iz, 0) / Math.max(s.ir, 1e-9)),
    level: Math.min(1.2, Math.max(0, s.v / vzT)),
    region,
    hot: pz > p.pmaxW ? 'zener' : 'none',
    labels: { Vin: `${f2(vin)} V`, R: fmtOhm(R), RL: rl ? fmtOhm(rl) : '∞', Vout: fmtV(s.v), Iz: fmtMA(s.iz), Ir: fmtMA(s.ir), Il: fmtMA(s.il), Vz: `${f2(p.vz)} V` },
  };
}

// ----- ch. 6 : choosing the limiting resistor ------------------------------
export const E12 = [1, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2];

export function zenerResistorWindow(vinMin: number, vinMax: number, vz: number, ilMin: number, ilMax: number, izMin: number, izMax: number) {
  const rMax = (vinMin - vz) / (ilMax + izMin);
  const rMin = (vinMax - vz) / (ilMin + izMax);
  return { rMin, rMax, feasible: rMin <= rMax && rMax > 0 };
}

/** Largest E12 value not above `max`, or null if it falls below `min`. */
export function pickE12Below(max: number, min: number): number | null {
  if (!(max > 0)) return null;
  const dec = 10 ** Math.floor(Math.log10(max));
  for (const k of [10, ...[...E12].reverse()].map((x) => x * dec).concat([...E12].reverse().map((x) => (x * dec) / 10)))
    if (k <= max * 1.0001) return k >= min * 0.9999 ? +k.toPrecision(2) : null;
  return null;
}

function simDesign(p: ZenerSimParams): ZenerSimReadout {
  const vz = p.vz;
  const izMin = p.izkMA / 1000;
  const izMax = p.pmaxW / vz;
  const ilMin = p.ilMinMA / 1000;
  const ilMax = p.ilMaxMA / 1000;
  const R = p.resistanceOhm;
  const { rMin, rMax, feasible } = zenerResistorWindow(p.vinMinV, p.vinMaxV, vz, ilMin, ilMax, izMin, izMax);
  const izLow = (p.vinMinV - vz) / R - ilMax;
  const izHigh = (p.vinMaxV - vz) / R - ilMin;
  const prMax = (p.vinMaxV - vz) ** 2 / R;
  const pzMax = vz * Math.max(izHigh, 0);
  const ok = izLow >= izMin && izHigh <= izMax;
  const e12 = feasible ? pickE12Below(rMax, rMin) : null;
  const rating = [0.25, 0.5, 1, 2, 3, 5, 10].find((w) => w >= 2 * prMax) ?? 10;

  const plot: ScopePlot =
    p.plotMode === 'alt'
      ? (() => {
          const lo = Math.max(1, Math.min(rMin > 0 ? rMin : rMax, rMax) / 3);
          const hi = Math.max(rMax, rMin) * 3;
          const rs = logspace(lo, hi, 90);
          return {
            title: bi('Fenêtre de R : I_Z dans les deux cas extrêmes', 'نافذة R: I_Z في الحالتين القصويين', 'R window: I_Z in both worst cases'),
            xLabel: bi('Résistance R', 'المقاومة R', 'Resistance R'),
            xUnit: 'Ω',
            xLog: true,
            traces: [
              { label: 'I_Z min (mA)', color: '#38bdf8', unit: 'mA', points: rs.map((r) => [r, mA((p.vinMinV - vz) / r - ilMax)] as [number, number]) },
              { label: 'I_Z max (mA)', color: '#f43f5e', unit: 'mA', points: rs.map((r) => [r, mA((p.vinMaxV - vz) / r - ilMin)] as [number, number]) },
              { label: 'I_ZK', color: '#f59e0b', unit: 'mA', dashed: true, points: [[lo, mA(izMin)], [hi, mA(izMin)]] },
              { label: 'I_ZM', color: '#e11d48', unit: 'mA', dashed: true, points: [[lo, mA(izMax)], [hi, mA(izMax)]] },
            ].map((t) => ({ ...t, points: t.points.map(([x, y]) => [x, Math.max(-mA(izMax) * 0.3, Math.min(y, mA(izMax) * 1.6))] as [number, number]) })) as ScopeTrace[],
            markerX: R,
          };
        })()
      : (() => {
          const xs = linspace(p.vinMinV * 0.85, p.vinMaxV * 1.1, 60);
          return {
            title: bi('I_Z selon V_in, aux deux charges extrêmes', 'I_Z حسب V_in عند الحملين الأقصيين', 'I_Z vs V_in at both load extremes'),
            xLabel: bi('Tension d’entrée V_in', 'جهد الدخل V_in', 'Input voltage V_in'),
            xUnit: 'V',
            traces: [
              { label: 'I_Z @ I_L max', color: '#38bdf8', unit: 'mA', points: xs.map((x) => [x, mA((x - vz) / R - ilMax)] as [number, number]) },
              { label: 'I_Z @ I_L min', color: '#f43f5e', unit: 'mA', points: xs.map((x) => [x, mA((x - vz) / R - ilMin)] as [number, number]) },
              { label: 'I_ZK', color: '#f59e0b', unit: 'mA', dashed: true, points: [[xs[0], mA(izMin)], [xs[xs.length - 1], mA(izMin)]] },
              { label: 'I_ZM', color: '#e11d48', unit: 'mA', dashed: true, points: [[xs[0], mA(izMax)], [xs[xs.length - 1], mA(izMax)]] },
            ],
          };
        })();

  return {
    cards: [
      { label: bi('R max', 'R القصوى', 'R max'), value: rMax > 0 ? fmtOhm(rMax) : '—', tone: 'sky' },
      { label: bi('R min', 'R الدنيا', 'R min'), value: fmtOhm(rMin), tone: 'rose' },
      { label: bi('Valeur E12 proposée', 'قيمة E12 المقترحة', 'Suggested E12 value'), value: e12 ? fmtOhm(e12) : '—', tone: 'teal' },
      { label: bi('P_R au pire cas', 'P_R في أسوأ حالة', 'Worst-case P_R'), value: fmtW(prMax), tone: 'amber' },
    ],
    steps: [
      { label: bi('Cas le plus défavorable bas', 'أسوأ حالة دنيا', 'Low worst case'), formula: 'R_max = (V_in,min − V_Z) / (I_L,max + I_Z,min)', substitution: `(${f2(p.vinMinV)} − ${f2(vz)}) / (${fmtMA(ilMax)} + ${fmtMA(izMin)})`, result: fmtOhm(rMax), tone: 'sky' },
      { label: bi('Courant Zener maximal', 'أقصى تيار زينر', 'Maximum Zener current'), formula: 'I_ZM = P_Z,max / V_Z', substitution: `${fmtW(p.pmaxW)} / ${f2(vz)} V`, result: fmtMA(izMax), tone: 'rose' },
      { label: bi('Cas le plus défavorable haut', 'أسوأ حالة قصوى', 'High worst case'), formula: 'R_min = (V_in,max − V_Z) / (I_L,min + I_ZM)', substitution: `(${f2(p.vinMaxV)} − ${f2(vz)}) / (${fmtMA(ilMin)} + ${fmtMA(izMax)})`, result: fmtOhm(rMin), tone: 'amber' },
      { label: bi('Vérification avec R choisie', 'التحقّق بالمقاومة المختارة', 'Check with the chosen R'), formula: 'I_Z ∈ [I_ZK ; I_ZM] ?', substitution: `${fmtMA(izLow)} … ${fmtMA(izHigh)}`, result: ok ? 'OK' : '✗', tone: ok ? 'emerald' : 'rose' },
    ],
    summary: `${fmtOhm(rMin)} ≤ R ≤ ${fmtOhm(rMax)}   ·   R = ${fmtOhm(R)} → I_Z = ${fmtMA(izLow)} … ${fmtMA(izHigh)} · P_Z,max = ${fmtW(pzMax)}`,
    status: ok
      ? bi(
          `R = ${fmtOhm(R)} convient : la Zener reste entre ${fmtMA(izLow)} et ${fmtMA(izHigh)} sur toute la plage. Résistance de ${fmtW(rating)} au minimum (marge ×2).`,
          `R = ${fmtOhm(R)} مناسبة: يبقى زينر بين ${fmtMA(izLow)} و ${fmtMA(izHigh)} على كامل المجال. مقاومة ${fmtW(rating)} على الأقل (هامش ×2).`,
          `R = ${fmtOhm(R)} works: the Zener stays between ${fmtMA(izLow)} and ${fmtMA(izHigh)} over the full range. Use at least a ${fmtW(rating)} resistor (×2 margin).`
        )
      : bi(
          izLow < izMin ? `R trop grande : à V_in min et charge max, I_Z = ${fmtMA(izLow)} < I_ZK, la régulation décroche.` : `R trop petite : à V_in max à vide, I_Z = ${fmtMA(izHigh)} > I_ZM, la Zener surchauffe.`,
          izLow < izMin ? `R كبيرة جداً: عند V_in الدنيا والحمل الأقصى I_Z = ${fmtMA(izLow)} < I_ZK فيسقط التنظيم.` : `R صغيرة جداً: عند V_in القصوى دون حمل I_Z = ${fmtMA(izHigh)} > I_ZM فيسخن زينر.`,
          izLow < izMin ? `R too large: at V_in min and max load, I_Z = ${fmtMA(izLow)} < I_ZK, regulation drops out.` : `R too small: at V_in max with no load, I_Z = ${fmtMA(izHigh)} > I_ZM, the Zener overheats.`
        ),
    warning: feasible
      ? undefined
      : bi(
          'Aucune résistance ne convient (R_min > R_max) : prenez une Zener plus puissante, réduisez la plage de V_in ou ajoutez un transistor ballast (chapitre 10).',
          'لا توجد مقاومة مناسبة (R_min > R_max): خذ زينر أقوى، أو قلّل مجال V_in، أو أضف ترانزستور تمرير (الفصل 10).',
          'No resistor works (R_min > R_max): use a more powerful Zener, narrow the V_in range or add a ballast transistor (chapter 10).'
        ),
    plot,
    flow: clamp01(((p.vinMaxV + p.vinMinV) / 2 - vz) / R / 0.06),
    spill: clamp01(Math.max(izLow, 0) / Math.max((p.vinMinV - vz) / R, 1e-9)),
    level: ok ? 1 : 0.8,
    region: ok ? 'breakdown' : 'knee',
    hot: izHigh > izMax ? 'zener' : 'none',
    labels: { Vin: `${f2(p.vinMinV)}…${f2(p.vinMaxV)} V`, R: fmtOhm(R), RL: `${p.ilMinMA}…${p.ilMaxMA} mA`, Vout: `${f2(vz)} V`, Vz: `${f2(vz)} V`, Iz: `${fmtMA(izLow)}…${fmtMA(izHigh)}`, Ir: '', Il: '' },
  };
}

// ----- ch. 7 : dissipated power and thermal derating -----------------------
export function zenerDeratedPmax(pmax: number, ta: number, tjMax: number, rth: number): number {
  return Math.max(0, Math.min(pmax, (tjMax - ta) / rth));
}

/** Operating point including self-heating (V_Z drifts with T_j). */
export function solvePowerPoint(p: ZenerSimParams, vin: number, rl: number | null) {
  let tj = p.tempC;
  let s = solveShunt(modelOf(p, p.vz, tj), vin, p.resistanceOhm, rl);
  for (let k = 0; k < 6; k++) {
    tj = p.tempC + p.rthKW * s.v * Math.max(s.iz, 0);
    s = solveShunt(modelOf(p, p.vz, tj), vin, p.resistanceOhm, rl);
  }
  return { ...s, pz: s.v * Math.max(s.iz, 0), tj };
}

function simPower(p: ZenerSimParams): ZenerSimReadout {
  const vin = p.sourceV;
  const R = p.resistanceOhm;
  const rl = p.loadOn ? p.loadOhm : null;
  const op = solvePowerPoint(p, vin, rl);
  const noLoad = solvePowerPoint(p, vin, null);
  const pmaxTa = zenerDeratedPmax(p.pmaxW, p.tempC, p.tjMaxC, p.rthKW);
  const pr = op.ir * op.ir * R;
  const pl = op.v * op.il;
  const pin = vin * op.ir;
  const eta = pin > 0 ? pl / pin : 0;

  const plot: ScopePlot =
    p.plotMode === 'alt'
      ? {
          title: bi('Courbe de déclassement P_max(T_a)', 'منحنى تخفيض القدرة P_max(T_a)', 'Derating curve P_max(T_a)'),
          xLabel: bi('Température ambiante T_a', 'الحرارة المحيطة T_a', 'Ambient temperature T_a'),
          xUnit: '°C',
          traces: [
            { label: 'P_max (W)', color: '#f43f5e', unit: 'W', points: linspace(0, p.tjMaxC, 80).map((t) => [t, zenerDeratedPmax(p.pmaxW, t, p.tjMaxC, p.rthKW)] as [number, number]) },
            { label: 'P_Z (W)', color: '#14b8a6', unit: 'W', dashed: true, points: [[0, op.pz], [p.tjMaxC, op.pz]] },
          ],
          markerX: p.tempC,
          markerY: op.pz,
        }
      : (() => {
          const xs = linspace(0, Math.max(2 * vin, p.vz + 6), 70);
          const pts = xs.map((x) => ({ x, q: solvePowerPoint(p, x, rl) }));
          return {
            title: bi('Puissances dissipées selon V_in', 'القدرات المبدّدة حسب V_in', 'Dissipated power vs V_in'),
            xLabel: bi('Tension d’entrée V_in', 'جهد الدخل V_in', 'Input voltage V_in'),
            xUnit: 'V',
            traces: [
              { label: 'P_Z (W)', color: '#14b8a6', unit: 'W', points: pts.map(({ x, q }) => [x, q.pz] as [number, number]) },
              { label: 'P_R (W)', color: '#f59e0b', unit: 'W', points: pts.map(({ x, q }) => [x, q.ir * q.ir * R] as [number, number]) },
              { label: `P_max @ ${fmtT(p.tempC)}`, color: '#f43f5e', unit: 'W', dashed: true, points: [[0, pmaxTa], [xs[xs.length - 1], pmaxTa]] },
            ],
            markerX: vin,
            markerY: op.pz,
          };
        })();

  const over = op.pz > pmaxTa;
  const overNoLoad = noLoad.pz > pmaxTa;
  return {
    cards: [
      { label: bi('Puissance Zener P_Z', 'قدرة زينر P_Z', 'Zener power P_Z'), value: fmtW(op.pz), tone: over ? 'rose' : 'teal' },
      { label: bi('P_max à T_a', 'P_max عند T_a', 'P_max at T_a'), value: fmtW(pmaxTa), tone: 'amber' },
      { label: bi('Jonction T_j', 'الوصلة T_j', 'Junction T_j'), value: fmtT(op.tj), tone: op.tj > p.tjMaxC ? 'rose' : 'sky' },
      { label: bi('Rendement η', 'المردود η', 'Efficiency η'), value: `${(eta * 100).toFixed(0)} %`, tone: 'emerald' },
    ],
    steps: [
      { label: bi('Puissance Zener', 'قدرة زينر', 'Zener power'), formula: 'P_Z = V_Z · I_Z', substitution: `${f2(op.v)} V × ${fmtMA(op.iz)}`, result: fmtW(op.pz), tone: 'sky' },
      { label: bi('Température de jonction', 'حرارة الوصلة', 'Junction temperature'), formula: 'T_j = T_a + R_θJA · P_Z', substitution: `${p.tempC.toFixed(0)} + ${p.rthKW} × ${op.pz.toFixed(3)}`, result: fmtT(op.tj), tone: 'amber' },
      { label: bi('Puissance admissible', 'القدرة المسموح بها', 'Allowed power'), formula: 'P_max(T_a) = (T_j,max − T_a) / R_θJA', substitution: `(${p.tjMaxC} − ${p.tempC.toFixed(0)}) / ${p.rthKW} (≤ ${fmtW(p.pmaxW)})`, result: fmtW(pmaxTa), tone: 'rose' },
      { label: bi('Pire cas : charge débranchée', 'أسوأ حالة: الحمل مفصول', 'Worst case: load disconnected'), formula: 'P_Z,0 = V_Z · (V_in − V_Z)/R', substitution: `${f2(noLoad.v)} × ${fmtMA(noLoad.iz)}`, result: fmtW(noLoad.pz), tone: overNoLoad ? 'rose' : 'emerald' },
    ],
    summary: `P_in = P_R + P_Z + P_L → ${fmtW(pin)} = ${fmtW(pr)} + ${fmtW(op.pz)} + ${fmtW(pl)}`,
    status: bi(
      `La Zener dissipe ${fmtW(op.pz)} (${((op.pz / Math.max(pmaxTa, 1e-9)) * 100).toFixed(0)} % de ce qu’elle supporte à ${fmtT(p.tempC)}). Sa jonction monte à ${fmtT(op.tj)} ; V_Z vaut alors ${f2(op.v)} V (effet de r_z et de la température).`,
      `يبدّد زينر ${fmtW(op.pz)} (${((op.pz / Math.max(pmaxTa, 1e-9)) * 100).toFixed(0)} % مما يتحمّله عند ${fmtT(p.tempC)}). ترتفع حرارة وصلته إلى ${fmtT(op.tj)}؛ ويصبح V_Z عندئذ ${f2(op.v)} V (أثر r_z والحرارة).`,
      `The Zener dissipates ${fmtW(op.pz)} (${((op.pz / Math.max(pmaxTa, 1e-9)) * 100).toFixed(0)} % of what it can handle at ${fmtT(p.tempC)}). Its junction reaches ${fmtT(op.tj)}; V_Z is then ${f2(op.v)} V (effect of r_z and temperature).`
    ),
    warning: over
      ? overPower(op.pz, pmaxTa)
      : overNoLoad
      ? bi(
          `Attention : si la charge est débranchée, P_Z monte à ${fmtW(noLoad.pz)} > ${fmtW(pmaxTa)}. Un régulateur Zener doit supporter le fonctionnement à vide.`,
          `انتبه: إذا فُصل الحمل ترتفع P_Z إلى ${fmtW(noLoad.pz)} > ${fmtW(pmaxTa)}. يجب أن يتحمّل منظّم زينر العمل دون حمل.`,
          `Beware: if the load is disconnected, P_Z rises to ${fmtW(noLoad.pz)} > ${fmtW(pmaxTa)}. A Zener regulator must survive no-load operation.`
        )
      : undefined,
    plot,
    flow: clamp01(op.ir / 0.08),
    spill: clamp01(Math.max(op.iz, 0) / Math.max(op.ir, 1e-9)),
    level: Math.min(1.2, op.v / p.vz),
    region: 'breakdown',
    hot: over ? 'zener' : pr > 0.5 ? 'resistor' : 'none',
    labels: { Vin: `${f2(vin)} V`, R: fmtOhm(R), RL: rl ? fmtOhm(rl) : '∞', Vout: fmtV(op.v), Iz: fmtMA(op.iz), Ir: fmtMA(op.ir), Il: fmtMA(op.il), Vz: `${f2(p.vz)} V`, T: fmtT(op.tj) },
  };
}

// ----- ch. 8 : datasheet parameters ----------------------------------------
export const partModel = (part: ZenerPart, tempC = 25): ZenerModel => ({ vz: part.vz, rz: part.zzt, izt: part.iztMA / 1000, tempC });

function simParams(p: ZenerSimParams): ZenerSimReadout {
  const part = ZENER_PARTS[Math.max(0, Math.min(ZENER_PARTS.length - 1, Math.round(p.partIndex)))];
  const m = partModel(part);
  const i = p.testCurrentMA / 1000;
  const v = zenerVoltageAt(m, i);
  const rd = zenerDynamicResistance(m, i);
  const pw = v * i;
  const izm = part.izmMA / 1000;
  const region: ZenerRegion = i >= part.izkMA / 1000 ? 'breakdown' : 'knee';

  const plot: ScopePlot =
    p.plotMode === 'alt'
      ? {
          title: bi('Résistance dynamique r_z selon I_Z (modèle)', 'المقاومة الديناميكية r_z حسب I_Z (النموذج)', 'Dynamic resistance r_z vs I_Z (model)'),
          xLabel: bi('Courant Zener I_Z', 'تيار زينر I_Z', 'Zener current I_Z'),
          xUnit: 'mA',
          xLog: true,
          yLog: true,
          traces: [
            { label: 'r_z (Ω)', color: '#14b8a6', unit: 'Ω', points: logspace(0.05, part.izmMA, 80).map((x) => [x, zenerDynamicResistance(m, x / 1000)] as [number, number]) },
            { label: `Z_ZT = ${part.zzt} Ω`, color: '#38bdf8', unit: 'Ω', dashed: true, points: [[0.05, part.zzt], [part.izmMA, part.zzt]] },
          ],
          markerX: p.testCurrentMA,
          markerY: rd,
        }
      : {
          title: bi(`${part.ref} : zone Zener et repères de la fiche technique`, `${part.ref}: منطقة زينر ومعالم ورقة البيانات`, `${part.ref}: Zener region and datasheet markers`),
          xLabel: bi('Tension inverse V_R', 'الجهد العكسي V_R', 'Reverse voltage V_R'),
          xUnit: 'V',
          traces: [
            { label: 'I_Z (mA)', color: '#14b8a6', unit: 'mA', points: linspace(0, part.izmMA * 1.1, 90).map((x) => [zenerVoltageAt(m, x / 1000), x] as [number, number]) },
            ...([
              ['I_ZT', part.iztMA, '#38bdf8'],
              ['I_ZM', part.izmMA, '#f43f5e'],
            ] as const).map(([lab, y, color]) => ({ label: `${lab} = ${y} mA`, color, unit: 'mA', dashed: true, points: [[part.vz - 1, y], [zenerVoltageAt(m, izm * 1.1), y]] as [number, number][] })),
          ],
          markerX: v,
          markerY: p.testCurrentMA,
        };

  return {
    cards: [
      { label: bi('V_Z mesurée', 'V_Z المقيسة', 'Measured V_Z'), value: fmtV(v), tone: 'teal' },
      { label: bi('Résistance r_z', 'المقاومة r_z', 'Resistance r_z'), value: fmtOhm(rd), tone: 'sky' },
      { label: bi('Puissance P', 'القدرة P', 'Power P'), value: fmtW(pw), tone: pw > part.pmaxW ? 'rose' : 'amber' },
      { label: bi('Part de I_ZM', 'نسبة من I_ZM', 'Share of I_ZM'), value: `${((i / izm) * 100).toFixed(0)} %`, tone: i > izm ? 'rose' : 'emerald' },
    ],
    steps: [
      { label: bi('Tension nominale', 'الجهد الاسمي', 'Nominal voltage'), formula: 'V_Z @ I_ZT', substitution: `${part.ref} : I_ZT = ${part.iztMA} mA`, result: `${part.vz} V ± 5 %`, tone: 'sky' },
      { label: bi('Impédance dynamique', 'الممانعة الديناميكية', 'Dynamic impedance'), formula: 'Z_ZT @ I_ZT · Z_ZK @ I_ZK', substitution: `I_ZK = ${part.izkMA} mA`, result: `${part.zzt} Ω · ${part.zzk} Ω`, tone: 'amber' },
      { label: bi('Courant maximal', 'التيار الأقصى', 'Maximum current'), formula: 'I_ZM ≈ P_Z,max / V_Z', substitution: `${part.pmaxW} W / ${part.vz} V = ${((part.pmaxW / part.vz) * 1000).toFixed(0)} mA`, result: `${part.izmMA} mA`, tone: 'rose' },
      { label: bi('Au courant d’essai', 'عند تيار الاختبار', 'At the test current'), formula: 'V_Z(I) ≈ V_Z + r_z·(I − I_ZT)', substitution: `I = ${fmtMA(i)}`, result: fmtV(v), tone: 'emerald' },
    ],
    summary: `${part.ref} · V_Z = ${part.vz} V @ ${part.iztMA} mA · Z_ZT = ${part.zzt} Ω · I_ZK = ${part.izkMA} mA (Z_ZK = ${part.zzk} Ω) · I_ZM = ${part.izmMA} mA · P = ${part.pmaxW} W`,
    status: bi(
      region === 'knee'
        ? `Sous I_ZK (${part.izkMA} mA), la tension s’effondre et r_z devient énorme : la Zener ne régule plus.`
        : `À ${fmtMA(i)}, V_Z = ${f2(v)} V avec r_z ≈ ${fmtOhm(rd)} : 1 mA de plus ne change la tension que de ${(rd).toFixed(1)} mV.`,
      region === 'knee'
        ? `تحت I_ZK (${part.izkMA} mA) ينهار الجهد وتصبح r_z ضخمة: لم يعد زينر ينظّم.`
        : `عند ${fmtMA(i)}، V_Z = ${f2(v)} V مع r_z ≈ ${fmtOhm(rd)}: 1 mA إضافي لا يغيّر الجهد إلا بـ ${(rd).toFixed(1)} mV.`,
      region === 'knee'
        ? `Below I_ZK (${part.izkMA} mA), the voltage collapses and r_z becomes huge: the Zener no longer regulates.`
        : `At ${fmtMA(i)}, V_Z = ${f2(v)} V with r_z ≈ ${fmtOhm(rd)}: 1 mA more changes the voltage by only ${(rd).toFixed(1)} mV.`
    ),
    warning: i > izm ? overPower(pw, part.pmaxW) : undefined,
    plot,
    flow: clamp01(i / izm),
    spill: 1,
    level: 1,
    region,
    hot: i > izm ? 'zener' : 'none',
    labels: { ref: part.ref, Vz: fmtV(v), Iz: fmtMA(i), rz: fmtOhm(rd) },
  };
}

// ----- ch. 9 : associations -------------------------------------------------
export function seriesZenerVoltage(m1: ZenerModel, m2: ZenerModel, i: number): number {
  return zenerVoltageAt(m1, i) + zenerVoltageAt(m2, i);
}

function simAssociation(p: ZenerSimParams): ZenerSimReadout {
  const m1 = modelOf(p, p.vz);
  const m2 = modelOf(p, p.vz2);
  const vs = p.sourceV;
  const R = p.resistanceOhm;

  if (p.assoc === 'parallel') {
    const both = (v: number) => zenerReverseCurrent(m1, v) + zenerReverseCurrent(m2, v);
    const v = bisect((x) => (vs - x) / R - both(x), -2, vs + 2);
    const i1 = zenerReverseCurrent(m1, v);
    const i2 = zenerReverseCurrent(m2, v);
    const tot = i1 + i2;
    const share = tot > 0 ? Math.max(i1, i2) / tot : 0.5;
    const vmin = Math.min(p.vz, p.vz2) - 0.6;
    const vmax = Math.max(v, Math.max(p.vz, p.vz2)) + 0.3;
    const xs = linspace(vmin, vmax, 90);
    const cap = mA(Math.max(tot * 1.4, 0.02));
    return {
      cards: [
        { label: bi('Tension commune', 'الجهد المشترك', 'Common voltage'), value: fmtV(v), tone: 'teal' },
        { label: bi(`I dans Z₁ (${f2(p.vz)} V)`, `I في Z₁ (${f2(p.vz)} V)`, `I in Z₁ (${f2(p.vz)} V)`), value: fmtMA(i1), tone: 'amber' },
        { label: bi(`I dans Z₂ (${f2(p.vz2)} V)`, `I في Z₂ (${f2(p.vz2)} V)`, `I in Z₂ (${f2(p.vz2)} V)`), value: fmtMA(i2), tone: 'sky' },
        { label: bi('Part de la plus chargée', 'حصّة الأكثر تحميلاً', 'Busiest diode share'), value: `${(share * 100).toFixed(0)} %`, tone: share > 0.7 ? 'rose' : 'emerald' },
      ],
      steps: [
        { label: bi('Même tension imposée', 'الجهد نفسه مفروض', 'Same imposed voltage'), formula: 'V = V_Z1 = V_Z2', substitution: `${f2(p.vz)} V / ${f2(p.vz2)} V`, result: fmtV(v), tone: 'sky' },
        { label: bi('Courant total', 'التيار الكلي', 'Total current'), formula: 'I = (V_s − V) / R', substitution: `(${f2(vs)} − ${f2(v)}) / ${fmtOhm(R)}`, result: fmtMA(tot), tone: 'amber' },
        { label: bi('Partage', 'التقاسم', 'Sharing'), formula: 'I_k = (V − V_0k) / r_zk', substitution: `ΔV_Z = ${((p.vz2 - p.vz) * 1000).toFixed(0)} mV`, result: `${fmtMA(i1)} / ${fmtMA(i2)}`, tone: share > 0.7 ? 'rose' : 'emerald' },
      ],
      summary: `I = I₁ + I₂ → ${fmtMA(tot)} = ${fmtMA(i1)} + ${fmtMA(i2)}`,
      status: bi(
        `La Zener de plus faible V_Z prend ${(share * 100).toFixed(0)} % du courant : les Zener en parallèle ne se partagent pas la charge.`,
        `يأخذ زينر صاحب V_Z الأصغر ${(share * 100).toFixed(0)} % من التيار: لا تتقاسم ثنائيات زينر على التوازي الحمل.`,
        `The Zener with the lower V_Z takes ${(share * 100).toFixed(0)} % of the current: parallel Zeners do not share the load.`
      ),
      warning:
        share > 0.7
          ? bi(
              'À éviter : une seule diode encaisse presque tout, chauffe, voit sa V_Z bouger… et finit par lâcher. Pour plus de puissance, utilisez une Zener plus grosse ou un transistor ballast.',
              'يجب تجنّبه: دايود واحد يتحمّل كل شيء تقريباً فيسخن ويتغيّر V_Z ثم يتلف. لمزيد من القدرة استعمل زينر أكبر أو ترانزستور تمرير.',
              'Avoid this: a single diode takes almost everything, heats up, its V_Z drifts… and it eventually fails. For more power, use a bigger Zener or a ballast transistor.'
            )
          : undefined,
      plot: {
        title: bi('Deux Zener en parallèle : courant dans chacune', 'زينر على التوازي: التيار في كلّ منهما', 'Two Zeners in parallel: current in each'),
        xLabel: bi('Tension commune V', 'الجهد المشترك V', 'Common voltage V'),
        xUnit: 'V',
        traces: [
          { label: 'I₁ + I₂', color: '#14b8a6', unit: 'mA', points: xs.map((x) => [x, Math.min(cap, mA(Math.max(both(x), 0)))] as [number, number]) },
          { label: 'I₁', color: '#f59e0b', unit: 'mA', points: xs.map((x) => [x, Math.min(cap, mA(Math.max(zenerReverseCurrent(m1, x), 0)))] as [number, number]) },
          { label: 'I₂', color: '#38bdf8', unit: 'mA', points: xs.map((x) => [x, Math.min(cap, mA(Math.max(zenerReverseCurrent(m2, x), 0)))] as [number, number]) },
        ],
        markerX: v,
        markerY: mA(tot),
      },
      flow: clamp01(tot / 0.06),
      spill: tot > 0 ? i1 / tot : 0.5,
      level: 1,
      region: 'breakdown',
      hot: share > 0.7 ? 'zener' : 'none',
      labels: { Vs: `${f2(vs)} V`, R: fmtOhm(R), V: fmtV(v), I1: fmtMA(i1), I2: fmtMA(i2), Vz1: `${f2(p.vz)} V`, Vz2: `${f2(p.vz2)} V` },
    };
  }

  if (p.assoc === 'zener-diode') {
    const vref = (m: ZenerModel, i: number) => zenerVoltageAt(m, i) + diodeForwardVoltage(i, m.tempC);
    const i = bisect((x) => vs - R * x - vref(m1, x), 0, Math.max(vs / R, 1e-6));
    const v = vref(m1, i);
    const vz = zenerVoltageAt(m1, i);
    const tcZ = zenerTc(p.vz);
    const tcTot = tcZ + DIODE_TC;
    const at = (t: number) => {
      const mt = modelOf(p, p.vz, t);
      return { z: zenerVoltageAt(mt, i), zd: vref(mt, i) };
    };
    const ref25 = at(25);
    const temps = linspace(-20, 100, 61);
    const span = at(100).zd - at(-20).zd;
    return {
      cards: [
        { label: bi('Référence V_ref', 'المرجع V_ref', 'Reference V_ref'), value: fmtV(v), tone: 'teal' },
        { label: bi('TC Zener seule', 'TC زينر وحده', 'TC Zener alone'), value: fmtTc(tcZ), tone: 'rose' },
        { label: bi('TC Zener + diode', 'TC زينر + دايود', 'TC Zener + diode'), value: fmtTc(tcTot), tone: Math.abs(tcTot) < 0.0005 ? 'emerald' : 'amber' },
        { label: bi('Dérive −20…100 °C', 'الانجراف −20…100 °C', 'Drift −20…100 °C'), value: `${(span * 1000).toFixed(0)} mV`, tone: 'sky' },
      ],
      steps: [
        { label: bi('Tension de référence', 'جهد المرجع', 'Reference voltage'), formula: 'V_ref = V_Z + V_F', substitution: `${f2(vz)} + ${f2(v - vz)}`, result: fmtV(v), tone: 'sky' },
        { label: bi('Compensation thermique', 'التعويض الحراري', 'Thermal compensation'), formula: 'TC = TC_Z + TC_D (≈ −2 mV/K)', substitution: `${(tcZ * 1000).toFixed(1)} + (−2.0)`, result: fmtTc(tcTot), tone: 'amber' },
        { label: bi('Courant de polarisation', 'تيار الانحياز', 'Bias current'), formula: 'I = (V_s − V_ref) / R', substitution: `(${f2(vs)} − ${f2(v)}) / ${fmtOhm(R)}`, result: fmtMA(i), tone: 'emerald' },
      ],
      summary: `V_ref(T) = V_Z(T) + V_F(T) · TC_tot = ${(tcZ * 1000).toFixed(1)} − 2.0 = ${(tcTot * 1000).toFixed(1)} mV/K`,
      status: bi(
        Math.abs(tcTot) < 0.0005
          ? `Les dérives s’annulent presque : +${(tcZ * 1000).toFixed(1)} mV/K pour la Zener, −2 mV/K pour la diode. La référence est quasi insensible à la température.`
          : `La compensation est imparfaite : il reste ${fmtTc(tcTot)}. Elle fonctionne au mieux avec une Zener ≈ 6,2 V (TC ≈ +2 mV/K).`,
        Math.abs(tcTot) < 0.0005
          ? `يكاد الانجرافان يتلاشيان: +${(tcZ * 1000).toFixed(1)} mV/K لزينر و −2 mV/K للدايود. المرجع شبه مستقل عن الحرارة.`
          : `التعويض غير تامّ: يبقى ${fmtTc(tcTot)}. يعمل على أفضل وجه مع زينر ≈ 6.2 V (TC ≈ +2 mV/K).`,
        Math.abs(tcTot) < 0.0005
          ? `The drifts almost cancel: +${(tcZ * 1000).toFixed(1)} mV/K for the Zener, −2 mV/K for the diode. The reference is nearly temperature-independent.`
          : `The compensation is imperfect: ${fmtTc(tcTot)} remains. It works best with a ≈ 6.2 V Zener (TC ≈ +2 mV/K).`
      ),
      plot: {
        title: bi('Dérive thermique : Zener seule ou compensée par une diode', 'الانجراف الحراري: زينر وحده أو معوَّض بدايود', 'Thermal drift: Zener alone or compensated by a diode'),
        xLabel: bi('Température de jonction', 'حرارة الوصلة', 'Junction temperature'),
        xUnit: '°C',
        traces: [
          { label: 'ΔV Zener (mV)', color: '#f43f5e', unit: 'mV', points: temps.map((t) => [t, (at(t).z - ref25.z) * 1000] as [number, number]) },
          { label: 'ΔV Zener + diode (mV)', color: '#14b8a6', unit: 'mV', points: temps.map((t) => [t, (at(t).zd - ref25.zd) * 1000] as [number, number]) },
        ],
        markerX: p.tempC,
        markerY: (at(p.tempC).z - ref25.z) * 1000,
      },
      flow: clamp01(i / 0.03),
      spill: 1,
      level: 1,
      region: 'breakdown',
      hot: 'none',
      labels: { Vs: `${f2(vs)} V`, R: fmtOhm(R), V: fmtV(v), Vz1: `${f2(p.vz)} V`, I: fmtMA(i), T: fmtT(p.tempC) },
    };
  }

  // series
  const i = bisect((x) => vs - R * x - seriesZenerVoltage(m1, m2, x), 0, Math.max(vs / R, 1e-6));
  const v1 = zenerVoltageAt(m1, i);
  const v2 = zenerVoltageAt(m2, i);
  const v = v1 + v2;
  const tc = zenerTc(p.vz) + zenerTc(p.vz2);
  const iMax = Math.max(1.5 * i, 0.03);
  const is = linspace(0, iMax, 80);
  return {
    cards: [
      { label: bi('Tension totale', 'الجهد الكلي', 'Total voltage'), value: fmtV(v), tone: 'teal' },
      { label: bi('Courant commun I', 'التيار المشترك I', 'Common current I'), value: fmtMA(i), tone: 'amber' },
      { label: bi('P₁ / P₂', 'P₁ / P₂', 'P₁ / P₂'), value: `${fmtW(v1 * i)} / ${fmtW(v2 * i)}`, tone: 'sky' },
      { label: bi('TC total', 'TC الكلي', 'Total TC'), value: fmtTc(tc), tone: 'rose' },
    ],
    steps: [
      { label: bi('Les tensions s’ajoutent', 'الجهود تُجمع', 'Voltages add up'), formula: 'V = V_Z1 + V_Z2', substitution: `${f2(v1)} + ${f2(v2)}`, result: fmtV(v), tone: 'sky' },
      { label: bi('Même courant', 'التيار نفسه', 'Same current'), formula: 'I = (V_s − V) / R', substitution: `(${f2(vs)} − ${f2(v)}) / ${fmtOhm(R)}`, result: fmtMA(i), tone: 'amber' },
      { label: bi('Puissance répartie', 'القدرة موزّعة', 'Shared power'), formula: 'P_k = V_Zk · I', substitution: `${f2(v1)} × ${fmtMA(i)} ; ${f2(v2)} × ${fmtMA(i)}`, result: fmtW(v * i), tone: 'emerald' },
    ],
    summary: `V_s = R·I + V_Z1 + V_Z2 → ${f2(vs)} = ${f2(R * i)} + ${f2(v1)} + ${f2(v2)} V`,
    status: bi(
      v < vs - 0.1
        ? `Deux Zener en série se comportent comme une Zener de ${f2(v)} V : même courant, puissance partagée entre les deux boîtiers.`
        : `V_s est trop faible pour faire claquer les deux diodes : il faut V_s > V_Z1 + V_Z2.`,
      v < vs - 0.1
        ? `ثنائيا زينر على التوالي يتصرّفان كزينر واحد بجهد ${f2(v)} V: التيار نفسه والقدرة موزّعة على العلبتين.`
        : `V_s ضعيف جداً لإحداث انهيار الدايودين: يجب V_s > V_Z1 + V_Z2.`,
      v < vs - 0.1
        ? `Two Zeners in series behave like one ${f2(v)} V Zener: same current, power shared between both packages.`
        : `V_s is too low to break both diodes down: you need V_s > V_Z1 + V_Z2.`
    ),
    plot: {
      title: bi('Caractéristiques inverses : Z₁, Z₂ et Z₁ + Z₂', 'المميّزات العكسية: Z₁ و Z₂ و Z₁ + Z₂', 'Reverse characteristics: Z₁, Z₂ and Z₁ + Z₂'),
      xLabel: bi('Tension inverse V_R', 'الجهد العكسي V_R', 'Reverse voltage V_R'),
      xUnit: 'V',
      traces: [
        { label: 'Z₁ + Z₂', color: '#14b8a6', unit: 'mA', points: is.map((x) => [seriesZenerVoltage(m1, m2, x), mA(x)] as [number, number]) },
        { label: 'Z₁', color: '#f59e0b', unit: 'mA', points: is.map((x) => [zenerVoltageAt(m1, x), mA(x)] as [number, number]) },
        { label: 'Z₂', color: '#38bdf8', unit: 'mA', points: is.map((x) => [zenerVoltageAt(m2, x), mA(x)] as [number, number]) },
        { label: '(V_s − V)/R', color: '#94a3b8', unit: 'mA', dashed: true, points: [[Math.max(0, vs - R * iMax), mA(iMax)], [vs, 0]] },
      ],
      markerX: v,
      markerY: mA(i),
    },
    flow: clamp01(i / 0.06),
    spill: 1,
    level: 1,
    region: v < vs - 0.1 ? 'breakdown' : 'off',
    hot: v1 * i > p.pmaxW || v2 * i > p.pmaxW ? 'zener' : 'none',
    labels: { Vs: `${f2(vs)} V`, R: fmtOhm(R), V: fmtV(v), Vz1: `${f2(p.vz)} V`, Vz2: `${f2(p.vz2)} V`, I: fmtMA(i) },
  };
}

// ----- ch. 9-10 : clipper / protection --------------------------------------
export function clipperOutput(m: ZenerModel, vin: number, r: number, rl: number | null, mode: 'single' | 'double'): number {
  const iel = (v: number) => (mode === 'double' ? antiSeriesCurrent(m, v) : zenerReverseCurrent(m, v));
  return bisect((x) => (vin - x) / r - iel(x) - (rl ? x / rl : 0), -Math.abs(vin) - 2, Math.abs(vin) + 2, 60);
}

function simClipper(p: ZenerSimParams): ZenerSimReadout {
  const m = modelOf(p);
  const A = p.amplitudeV;
  const R = p.resistanceOhm;
  const rl = p.loadOn ? p.loadOhm : null;
  const T = 1 / p.freqHz;
  const ts = linspace(0, 2 * T, 161);
  const k = p.freqHz >= 10000 ? 1e6 : 1e3;
  const samples = ts.map((t) => {
    const vin = A * Math.sin(2 * Math.PI * p.freqHz * t);
    const vout = clipperOutput(m, vin, R, rl, p.clipMode);
    const iz = (vin - vout) / R - (rl ? vout / rl : 0);
    return { t, vin, vout, iz };
  });
  const vMax = Math.max(...samples.map((s) => s.vout));
  const vMin = Math.min(...samples.map((s) => s.vout));
  const izPk = Math.max(...samples.map((s) => Math.abs(s.iz)));
  const pAvg = samples.slice(0, -1).reduce((acc, s) => acc + Math.abs(s.vout * s.iz), 0) / (samples.length - 1);
  const vNoClip = rl ? (A * rl) / (R + rl) : A;
  const clipping = vMax < vNoClip * 0.97;

  const plot: ScopePlot =
    p.plotMode === 'alt'
      ? {
          title: bi('Caractéristique de transfert V_out(V_in)', 'مميّزة التحويل V_out(V_in)', 'Transfer characteristic V_out(V_in)'),
          xLabel: bi('Tension d’entrée V_in', 'جهد الدخل V_in', 'Input voltage V_in'),
          xUnit: 'V',
          traces: [
            { label: 'V_out', color: '#14b8a6', unit: 'V', points: linspace(-A, A, 101).map((x) => [x, clipperOutput(m, x, R, rl, p.clipMode)] as [number, number]) },
            { label: 'V_out = V_in', color: '#64748b', unit: 'V', dashed: true, points: [[-A, -A], [A, A]] },
          ],
        }
      : {
          title: bi('Écrêtage : entrée et sortie', 'القصّ: الدخل والخرج', 'Clipping: input and output'),
          xLabel: bi('Temps', 'الزمن', 'Time'),
          xUnit: p.freqHz >= 10000 ? 'µs' : 'ms',
          traces: [
            { label: 'V_in', color: '#94a3b8', unit: 'V', dashed: true, points: samples.map((s) => [s.t * k, s.vin] as [number, number]) },
            { label: 'V_out', color: '#14b8a6', unit: 'V', points: samples.map((s) => [s.t * k, s.vout] as [number, number]) },
          ],
        };

  const vzT = zenerVzAtTemp(m);
  const theoHi = p.clipMode === 'double' ? vzT + 0.7 : vzT;
  const theoLo = p.clipMode === 'double' ? -(vzT + 0.7) : -0.7;
  return {
    cards: [
      { label: bi('Sortie max', 'الخرج الأقصى', 'Output max'), value: fmtV(vMax), tone: 'teal' },
      { label: bi('Sortie min', 'الخرج الأدنى', 'Output min'), value: fmtV(vMin), tone: 'sky' },
      { label: bi('Crête I_Z', 'قمة I_Z', 'Peak I_Z'), value: fmtMA(izPk), tone: 'amber' },
      { label: bi('P moy. Zener', 'P المتوسطة لزينر', 'Avg Zener P'), value: fmtW(pAvg), tone: pAvg > p.pmaxW ? 'rose' : 'emerald' },
    ],
    steps: [
      { label: bi('Seuil haut', 'العتبة العليا', 'Upper threshold'), formula: p.clipMode === 'double' ? 'V_out,max ≈ V_Z + V_F' : 'V_out,max ≈ V_Z', substitution: p.clipMode === 'double' ? `${f2(vzT)} + 0,7` : `${f2(vzT)} V`, result: fmtV(theoHi), tone: 'sky' },
      { label: bi('Seuil bas', 'العتبة الدنيا', 'Lower threshold'), formula: p.clipMode === 'double' ? 'V_out,min ≈ −(V_Z + V_F)' : 'V_out,min ≈ −V_F', substitution: p.clipMode === 'double' ? `−(${f2(vzT)} + 0,7)` : '−0,7 V', result: fmtV(theoLo), tone: 'emerald' },
      { label: bi('Courant de crête', 'تيار القمة', 'Peak current'), formula: 'I_pk ≈ (V̂_in − V_seuil) / R', substitution: `(${f2(A)} − ${f2(theoHi)}) / ${fmtOhm(R)}`, result: fmtMA(Math.max(0, (A - theoHi) / R)), tone: 'amber' },
    ],
    summary: `V̂_in = ${f2(A)} V → V_out ∈ [${f2(vMin)} ; ${f2(vMax)}] V${rl ? ` · R_L = ${fmtOhm(rl)}` : ''}`,
    status: clipping
      ? bi(
          `La Zener écrête tout ce qui dépasse ${f2(vMax)} V${p.clipMode === 'double' ? ` et ${f2(vMin)} V` : ''} : le circuit en aval est protégé, l’excédent est absorbé par R.`,
          `يقصّ زينر كل ما يتجاوز ${f2(vMax)} V${p.clipMode === 'double' ? ` و ${f2(vMin)} V` : ''}: الدارة اللاحقة محميّة والفائض تمتصّه R.`,
          `The Zener clips everything beyond ${f2(vMax)} V${p.clipMode === 'double' ? ` and ${f2(vMin)} V` : ''}: the downstream circuit is protected, the excess is absorbed by R.`
        )
      : bi(
          `L’amplitude reste sous le seuil : la Zener ne conduit pas, le signal passe intact.`,
          `يبقى الاتساع تحت العتبة: لا يمرّر زينر التيار ويمرّ الإشارة سليمة.`,
          `The amplitude stays below the threshold: the Zener does not conduct, the signal passes intact.`
        ),
    warning: pAvg > p.pmaxW ? overPower(pAvg, p.pmaxW) : undefined,
    plot,
    flow: clamp01(izPk / 0.06),
    spill: clipping ? 0.8 : 0,
    level: Math.min(1.2, vMax / Math.max(vzT, 0.1)),
    region: clipping ? 'breakdown' : 'off',
    hot: pAvg > p.pmaxW ? 'zener' : 'none',
    labels: { A: `${f2(A)} V`, R: fmtOhm(R), RL: rl ? fmtOhm(rl) : '∞', Vz: `${f2(p.vz)} V`, Vmax: fmtV(vMax), Vmin: fmtV(vMin), f: `${p.freqHz} Hz` },
  };
}

// ----- ch. 10 : Zener + ballast transistor ----------------------------------
function simBallast(p: ZenerSimParams): ZenerSimReadout {
  const m = modelOf(p);
  const vs = p.sourceV;
  const R = p.resistanceOhm;
  const rl = p.loadOhm;
  const b = solveBallast(m, vs, R, rl, p.beta);
  const shunt = solveShunt(m, vs, R, rl);
  const izk = p.izkMA / 1000;
  const dropout = vs - b.ve < 0.3;
  const rls = logspace(Math.max(2, b.ve / 2), 1e5, 80).reverse();

  const plot: ScopePlot =
    p.plotMode === 'alt'
      ? {
          title: bi('V_out selon V_in : ballast', 'V_out حسب V_in: مع ترانزستور التمرير', 'V_out vs V_in: ballast'),
          xLabel: bi('Tension d’entrée V_in', 'جهد الدخل V_in', 'Input voltage V_in'),
          xUnit: 'V',
          traces: [
            { label: 'V_out (V)', color: '#14b8a6', unit: 'V', points: linspace(0.5, Math.max(2 * vs, p.vz + 6), 60).map((x) => [x, solveBallast(m, x, R, rl, p.beta).ve] as [number, number]) },
          ],
          markerX: vs,
          markerY: b.ve,
        }
      : {
          title: bi('Régulation de charge : avec ballast ou Zener seule', 'تنظيم الحمل: مع ترانزستور التمرير أو زينر وحده', 'Load regulation: with ballast or Zener alone'),
          xLabel: bi('Courant de charge I_L', 'تيار الحمل I_L', 'Load current I_L'),
          xUnit: 'mA',
          traces: [
            { label: 'Z + Q', color: '#14b8a6', unit: 'V', points: rls.map((r) => { const q = solveBallast(m, vs, R, r, p.beta); return [mA(q.ie), q.ve] as [number, number]; }) },
            { label: 'Z', color: '#f59e0b', unit: 'V', points: rls.map((r) => { const q = solveShunt(m, vs, R, r); return [mA(q.il), q.v] as [number, number]; }) },
          ],
          markerX: mA(b.ie),
          markerY: b.ve,
        };

  return {
    cards: [
      { label: bi('Sortie V_out', 'الخرج V_out', 'Output V_out'), value: fmtV(b.ve), tone: 'teal' },
      { label: bi('Courant charge I_L', 'تيار الحمل I_L', 'Load current I_L'), value: fmtMA(b.ie), tone: 'sky' },
      { label: bi('Courant Zener I_Z', 'تيار زينر I_Z', 'Zener current I_Z'), value: fmtMA(b.iz), tone: 'amber' },
      { label: bi('P transistor', 'P الترانزستور', 'Transistor P'), value: fmtW(b.pq), tone: b.pq > 1 ? 'rose' : 'emerald' },
    ],
    steps: [
      { label: bi('Sortie = Zener − V_BE', 'الخرج = زينر − V_BE', 'Output = Zener − V_BE'), formula: 'V_out = V_Z − V_BE', substitution: `${f2(b.vn)} − ${f2(b.vbe)}`, result: fmtV(b.ve), tone: 'sky' },
      { label: bi('Courant de base', 'تيار القاعدة', 'Base current'), formula: 'I_B = I_L / (β + 1)', substitution: `${fmtMA(b.ie)} / ${p.beta + 1}`, result: fmtMA(b.ib), tone: 'amber' },
      { label: bi('La Zener ne fournit que I_B', 'زينر لا يوفّر إلا I_B', 'The Zener only supplies I_B'), formula: 'I_Z = I_R − I_B', substitution: `${fmtMA(b.ir)} − ${fmtMA(b.ib)}`, result: fmtMA(b.iz), tone: 'emerald' },
      { label: bi('Dissipation transistor', 'تبديد الترانزستور', 'Transistor dissipation'), formula: 'P_Q = (V_in − V_out) · I_L', substitution: `(${f2(vs)} − ${f2(b.ve)}) × ${fmtMA(b.ie)}`, result: fmtW(b.pq), tone: 'rose' },
    ],
    summary: `V_out = V_Z − V_BE = ${f2(b.vn)} − ${f2(b.vbe)} = ${f2(b.ve)} V   ·   V_out(Z, R_L) = ${f2(shunt.v)} V`,
    status: bi(
      `Le transistor fournit ${fmtMA(b.ie)} à la charge ; la Zener ne doit plus fournir que ${fmtMA(b.ib)} de courant de base. Le courant de charge est divisé par β + 1 = ${p.beta + 1}.`,
      `يوفّر الترانزستور ${fmtMA(b.ie)} للحمل؛ ولم يعد على زينر سوى توفير ${fmtMA(b.ib)} تيار قاعدة. يُقسم تيار الحمل على β + 1 = ${p.beta + 1}.`,
      `The transistor delivers ${fmtMA(b.ie)} to the load; the Zener only has to supply ${fmtMA(b.ib)} of base current. The load current is divided by β + 1 = ${p.beta + 1}.`
    ),
    warning: dropout
      ? bi('V_in trop proche de V_out : le transistor sature, la régulation est perdue (prévoir V_in ≥ V_out + 2 V).', 'V_in قريب جداً من V_out: يتشبّع الترانزستور ويضيع التنظيم (يلزم V_in ≥ V_out + 2 V).', 'V_in too close to V_out: the transistor saturates, regulation is lost (allow V_in ≥ V_out + 2 V).')
      : b.iz < izk
      ? bi(`I_Z = ${fmtMA(b.iz)} < I_ZK : diminuez R pour garder la Zener polarisée.`, `I_Z = ${fmtMA(b.iz)} < I_ZK: قلّل R لإبقاء زينر منحازاً.`, `I_Z = ${fmtMA(b.iz)} < I_ZK: reduce R to keep the Zener biased.`)
      : b.pq > 1
      ? bi(`Le transistor dissipe ${fmtW(b.pq)} : un radiateur est indispensable.`, `يبدّد الترانزستور ${fmtW(b.pq)}: المشتّت الحراري ضروري.`, `The transistor dissipates ${fmtW(b.pq)}: a heatsink is required.`)
      : undefined,
    plot,
    flow: clamp01(b.ie / 0.5),
    spill: clamp01(b.iz / Math.max(b.ir, 1e-9)),
    level: Math.min(1.2, b.vn / zenerVzAtTemp(m)),
    region: b.iz >= izk ? 'breakdown' : 'knee',
    hot: b.pq > 1 ? 'transistor' : 'none',
    labels: { Vin: `${f2(vs)} V`, R: fmtOhm(R), RL: fmtOhm(rl), Vout: fmtV(b.ve), Vz: `${f2(p.vz)} V`, Iz: fmtMA(b.iz), Il: fmtMA(b.ie), beta: `β = ${p.beta}` },
  };
}

// ---------------------------------------------------------------------------
// Report adapter for VoltageCalculationCard
// ---------------------------------------------------------------------------
export function buildZenerReport(sim: ZenerSimReadout, lang: Lang): VoltageCalcReport {
  return {
    headerTitle: lang === 'fr' ? 'Calcul pas à pas' : lang === 'ar' ? 'الحساب خطوة بخطوة' : 'Step-by-step calculation',
    summaryEquation: sim.summary,
    steps: sim.steps.map((s) => ({ label: s.label[lang], formula: s.formula, substitution: s.substitution, result: s.result, tone: s.tone })),
  };
}
