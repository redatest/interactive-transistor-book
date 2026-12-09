// Modèles physiques de la filière « Bobines & Inductance ».
// Toutes les grandeurs internes sont en unités SI (H, A, V, Ω, s, Hz, F).
import { BiText, Lang } from '../types';
import { VoltageCalcReport, VoltageCalcStep } from './voltageCalculations';

export const MU0 = 4 * Math.PI * 1e-7; // H/m

export type InductorTopology =
  | 'solenoid'
  | 'didt'
  | 'energy'
  | 'ac-reactance'
  | 'combination'
  | 'transformer'
  | 'rl-transient'
  | 'real-coil'
  | 'buck'
  | 'lc-filter'
  | 'relay-flyback';

export interface InductorSimParams {
  chapterId: number;
  exampleId: string;
  topology: InductorTopology;
  /** Plot variant for topologies that can show two kinds of graph. */
  plotMode: 'default' | 'alt';

  // Solenoid geometry (ch. 1-2)
  turns: number;
  lengthMM: number;
  diameterMM: number;
  mur: number;

  // Generic electrical quantities
  inductanceMH: number; // L in mH (ch. 3-8, 10 relay/lc)
  inductanceUH: number; // L in µH (ch. 9, buck)
  currentA: number;
  voltageV: number; // E, U_rms, V_in or V_supply depending on topology
  resistanceOhm: number; // R series, R load, R clamp, DCR…
  freqHz: number;

  // ch. 3 – current ramp
  riseMs: number;
  fallMs: number;

  // ch. 6 – associations
  l2MH: number;
  l3MH: number;
  coilCount: 2 | 3;
  combination: 'series' | 'parallel';

  // ch. 7 – transformer
  n2: number;
  kCoupling: number;

  // ch. 8 – RL transient
  rlPhase: 'rise' | 'decay';
  timeRatioTau: number;

  // ch. 9 – real coil
  cpPF: number;
  isatA: number;

  // ch. 10 – applications
  voutV: number;
  capacitanceUF: number;
  flybackDiode: boolean;
}

export function createDefaultInductorParams(overrides: Partial<InductorSimParams> = {}): InductorSimParams {
  return {
    chapterId: 1,
    exampleId: '',
    topology: 'solenoid',
    plotMode: 'default',
    turns: 100,
    lengthMM: 50,
    diameterMM: 20,
    mur: 1,
    inductanceMH: 10,
    inductanceUH: 100,
    currentA: 1,
    voltageV: 12,
    resistanceOhm: 100,
    freqHz: 50,
    riseMs: 2,
    fallMs: 2,
    l2MH: 10,
    l3MH: 10,
    coilCount: 2,
    combination: 'series',
    n2: 100,
    kCoupling: 1,
    rlPhase: 'rise',
    timeRatioTau: 1,
    cpPF: 10,
    isatA: 3,
    voutV: 5,
    capacitanceUF: 10,
    flybackDiode: true,
    ...overrides,
  };
}

// ---------------------------------------------------------------------------
// Small complex-number helper (phasors)
// ---------------------------------------------------------------------------
export interface Cx {
  re: number;
  im: number;
}
const cx = (re: number, im = 0): Cx => ({ re, im });
const cAdd = (a: Cx, b: Cx): Cx => cx(a.re + b.re, a.im + b.im);
const cMul = (a: Cx, b: Cx): Cx => cx(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
const cDiv = (a: Cx, b: Cx): Cx => {
  const d = b.re * b.re + b.im * b.im;
  return cx((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d);
};
const cAbs = (a: Cx) => Math.hypot(a.re, a.im);
const cArg = (a: Cx) => Math.atan2(a.im, a.re);

// ---------------------------------------------------------------------------
// Formatting helpers (engineering prefixes)
// ---------------------------------------------------------------------------
function eng(value: number, unit: string, digits = 3): string {
  if (!Number.isFinite(value)) return `∞ ${unit}`;
  const a = Math.abs(value);
  if (a === 0) return `0 ${unit}`;
  const prefixes: [number, string][] = [
    [1e9, 'G'],
    [1e6, 'M'],
    [1e3, 'k'],
    [1, ''],
    [1e-3, 'm'],
    [1e-6, 'µ'],
    [1e-9, 'n'],
    [1e-12, 'p'],
  ];
  for (const [f, p] of prefixes) {
    if (a >= f * 0.9995) {
      const v = value / f;
      const av = Math.abs(v);
      const dec = av >= 100 ? Math.max(0, digits - 3) : av >= 10 ? Math.max(0, digits - 2) : Math.max(0, digits - 1);
      return `${v.toFixed(dec)} ${p}${unit}`;
    }
  }
  return `${(value / 1e-12).toFixed(2)} p${unit}`;
}
export const fmtH = (h: number) => eng(h, 'H');
export const fmtA = (a: number) => eng(a, 'A');
export const fmtV = (v: number) => eng(v, 'V');
export const fmtOhm = (r: number) => eng(r, 'Ω');
export const fmtS = (s: number) => eng(s, 's');
export const fmtHz = (f: number) => eng(f, 'Hz');
export const fmtJ = (j: number) => eng(j, 'J');
export const fmtW = (w: number) => eng(w, 'W');
export const fmtF = (f: number) => eng(f, 'F');

// ---------------------------------------------------------------------------
// Simulation output
// ---------------------------------------------------------------------------
export interface ScopeTrace {
  label: string;
  color: string;
  unit: string;
  points: [number, number][];
  dashed?: boolean;
}

export interface ScopePlot {
  title: BiText;
  xLabel: BiText;
  xUnit: string;
  xLog?: boolean;
  yLog?: boolean;
  traces: ScopeTrace[];
  markerX?: number;
  /** Optional y of the marker dot (left axis); otherwise the nearest point of the first trace is used. */
  markerY?: number;
}

export interface InductorCard {
  label: BiText;
  value: string;
  tone: 'violet' | 'amber' | 'sky' | 'emerald' | 'rose' | 'stone';
}

export interface InductorStep {
  label: BiText;
  formula: string;
  substitution: string;
  result: string;
  tone?: VoltageCalcStep['tone'];
}

export interface InductorSimReadout {
  cards: InductorCard[];
  steps: InductorStep[];
  summary: string;
  status: BiText;
  warning?: BiText;
  plot: ScopePlot;
  /** 0..1, used by the schematic & analogy animations */
  flow: number;
  /** signed −1..1 (positive = source pushes, negative = coil pushes back) */
  pressure: number;
  /** Highlight components in the schematic */
  hot?: 'coil' | 'switch' | 'load' | 'none';
  /** Live numbers reused by schematics */
  labels: Record<string, string>;
}

const linspace = (a: number, b: number, n: number) => Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1));
const logspace = (a: number, b: number, n: number) => linspace(Math.log10(a), Math.log10(b), n).map((x) => 10 ** x);
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

// ---------------------------------------------------------------------------
// Individual models (exported for the tools view & the physics checks)
// ---------------------------------------------------------------------------

/** Long-solenoid inductance L = µ0·µr·N²·A / l (SI units). */
export function solenoidInductance(turns: number, lengthM: number, diameterM: number, mur = 1): number {
  const area = Math.PI * (diameterM / 2) ** 2;
  return (MU0 * mur * turns * turns * area) / lengthM;
}

/** Wheeler’s single-layer air-coil formula (± 1 % for l > 0.4·d). Inputs in metres, result in henries. */
export function wheelerInductance(turns: number, lengthM: number, diameterM: number): number {
  const dIn = diameterM / 0.0254;
  const lIn = lengthM / 0.0254;
  const uH = (dIn * dIn * turns * turns) / (18 * dIn + 40 * lIn);
  return uH * 1e-6;
}

/** Soft saturation model: L drops by 30 % when I = I_sat (common datasheet definition). */
export function saturatedInductance(l0: number, current: number, isat: number): number {
  const x = Math.abs(current) / Math.max(isat, 1e-9);
  return l0 / (1 + (0.3 / 0.7) * x ** 6);
}

/** Impedance of a real coil: (R_s + jωL) in parallel with C_p. */
export function realCoilImpedance(l: number, rs: number, cp: number, f: number): Cx {
  const w = 2 * Math.PI * f;
  const zl = cx(rs, w * l);
  if (cp <= 0) return zl;
  const yc = cx(0, w * cp);
  const y = cAdd(cDiv(cx(1), zl), yc);
  return cDiv(cx(1), y);
}

/** Coupled-coil transformer driven by an ideal source U1, loaded by R on the secondary. */
export function solveTransformer(u1: number, f: number, l1: number, l2: number, k: number, rLoad: number) {
  const w = 2 * Math.PI * f;
  const m = k * Math.sqrt(l1 * l2);
  const jwm = cx(0, w * m);
  const zSec = cx(rLoad, w * l2);
  // Mesh equations: U1 = jωL1·I1 − jωM·I2 ; 0 = −jωM·I1 + (R + jωL2)·I2  (I2 = load current)
  // Substituting I2 = jωM·I1 / (R + jωL2) gives Z_in = jωL1 + ω²M² / (R + jωL2)
  const zIn = cAdd(cx(0, w * l1), cDiv(cx(w * w * m * m), zSec));
  const i1 = cDiv(cx(u1), zIn);
  const i2 = cDiv(cMul(jwm, i1), zSec);
  const u2 = cMul(i2, cx(rLoad));
  return { m, i1, i2, u2, zIn };
}

/** Buck converter (CCM) inductor ripple. */
export function buckRipple(vin: number, vout: number, l: number, fsw: number) {
  const d = Math.min(0.99, Math.max(0.01, vout / vin));
  const ripple = ((vin - vout) * d) / (l * fsw);
  return { d, ripple };
}

// ---------------------------------------------------------------------------
// Main dispatcher
// ---------------------------------------------------------------------------
export function computeInductorSimulation(p: InductorSimParams): InductorSimReadout {
  switch (p.topology) {
    case 'solenoid':
      return simSolenoid(p);
    case 'didt':
      return simDidt(p);
    case 'energy':
      return simEnergy(p);
    case 'ac-reactance':
      return simAc(p);
    case 'combination':
      return simCombination(p);
    case 'transformer':
      return simTransformer(p);
    case 'rl-transient':
      return simRl(p);
    case 'real-coil':
      return simRealCoil(p);
    case 'buck':
      return simBuck(p);
    case 'lc-filter':
      return simLcFilter(p);
    case 'relay-flyback':
    default:
      return simRelay(p);
  }
}

// ----- ch. 1-2 : solenoid ---------------------------------------------------
function simSolenoid(p: InductorSimParams): InductorSimReadout {
  const l = p.lengthMM / 1000;
  const d = p.diameterMM / 1000;
  const area = Math.PI * (d / 2) ** 2;
  const L = solenoidInductance(p.turns, l, d, p.mur);
  const B = (MU0 * p.mur * p.turns * p.currentA) / l;
  const phi = B * area;
  const linkage = p.turns * phi;
  const W = 0.5 * L * p.currentA ** 2;
  const shortCoil = l < 2 * d;

  const plot: ScopePlot =
    p.plotMode === 'alt'
      ? {
          title: bi('L en fonction du nombre de spires N (L ∝ N²)', 'L بدلالة عدد اللفّات N (L ∝ N²)', 'L versus number of turns N (L ∝ N²)'),
          xLabel: bi('Spires N', 'عدد اللفّات N', 'Turns N'),
          xUnit: '',
          traces: [
            {
              label: 'L (mH)',
              color: '#8b5cf6',
              unit: 'mH',
              points: linspace(0, 1000, 101).map((n) => [n, solenoidInductance(n, l, d, p.mur) * 1000]),
            },
          ],
          markerX: p.turns,
        }
      : {
          title: bi('Flux total NΦ en fonction du courant (pente = L)', 'التدفق الكلي NΦ بدلالة التيار (الميل = L)', 'Flux linkage NΦ versus current (slope = L)'),
          xLabel: bi('Courant I', 'التيار I', 'Current I'),
          xUnit: 'A',
          traces: [
            {
              label: 'NΦ (mWb)',
              color: '#8b5cf6',
              unit: 'mWb',
              points: linspace(0, 5, 51).map((i) => [i, L * i * 1000]),
            },
          ],
          markerX: p.currentA,
        };

  return {
    cards: [
      { label: bi('Inductance L', 'المحاثة L', 'Inductance L'), value: fmtH(L), tone: 'violet' },
      { label: bi('Champ B au centre', 'الحقل B في المركز', 'Field B at centre'), value: eng(B, 'T'), tone: 'sky' },
      { label: bi('Flux total NΦ', 'التدفق الكلي NΦ', 'Flux linkage NΦ'), value: eng(linkage, 'Wb'), tone: 'amber' },
      { label: bi('Énergie ½LI²', 'الطاقة ½LI²', 'Energy ½LI²'), value: fmtJ(W), tone: 'emerald' },
    ],
    steps: [
      {
        label: bi('Section de la bobine', 'مساحة مقطع الوشيعة', 'Coil cross-section'),
        formula: 'A = π·(d/2)²',
        substitution: `π·(${(d * 500).toFixed(1)} mm)²`,
        result: `${(area * 1e6).toFixed(1)} mm²`,
        tone: 'sky',
      },
      {
        label: bi('Inductance du solénoïde', 'محاثة الوشيعة الطويلة', 'Solenoid inductance'),
        formula: 'L = µ0·µr·N²·A / l',
        substitution: `4π·10⁻⁷ × ${p.mur} × ${p.turns}² × ${(area * 1e6).toFixed(1)} mm² / ${p.lengthMM} mm`,
        result: fmtH(L),
        tone: 'amber',
      },
      {
        label: bi('Champ magnétique', 'الحقل المغناطيسي', 'Magnetic field'),
        formula: 'B = µ0·µr·N·I / l',
        substitution: `4π·10⁻⁷ × ${p.mur} × ${p.turns} × ${p.currentA.toFixed(2)} A / ${p.lengthMM} mm`,
        result: eng(B, 'T'),
        tone: 'sky',
      },
      {
        label: bi('Vérification L = NΦ / I', 'التحقق L = NΦ / I', 'Check L = NΦ / I'),
        formula: 'NΦ = N·B·A',
        substitution: `${p.turns} × ${eng(B, 'T')} × ${(area * 1e6).toFixed(1)} mm²`,
        result: eng(linkage, 'Wb'),
        tone: 'emerald',
      },
    ],
    summary: `L = NΦ/I = ${eng(linkage, 'Wb')} / ${p.currentA.toFixed(2)} A = ${fmtH(L)}`,
    status: bi(
      `Chaque ampère crée un flux total de ${eng(L, 'Wb')} : c’est la définition de L = ${fmtH(L)}.`,
      `كل أمبير يُنشئ تدفقاً كلياً قدره ${eng(L, 'Wb')}: وهذا هو تعريف L = ${fmtH(L)}.`,
      `Each ampere creates a flux linkage of ${eng(L, 'Wb')}: that is the definition of L = ${fmtH(L)}.`
    ),
    warning: shortCoil
      ? bi(
          `Bobine courte (l < 2·d) : la formule du solénoïde long surestime L. Utilisez la formule de Wheeler (onglet Outils) pour une valeur réaliste.`,
          `وشيعة قصيرة (l < 2·d): صيغة الوشيعة الطويلة تبالغ في تقدير L. استعمل صيغة Wheeler (تبويب الأدوات) للحصول على قيمة واقعية.`,
          `Short coil (l < 2·d): the long-solenoid formula overestimates L. Use Wheeler’s formula (Tools tab) for a realistic value.`
        )
      : undefined,
    plot,
    flow: clamp01(p.currentA / 5),
    pressure: 0,
    hot: 'coil',
    labels: { L: fmtH(L), I: fmtA(p.currentA), N: `N = ${p.turns}`, B: eng(B, 'T') },
  };
}

// ----- ch. 3 : u = L·di/dt ---------------------------------------------------
function simDidt(p: InductorSimParams): InductorSimReadout {
  const L = p.inductanceMH / 1000;
  const tr = p.riseMs / 1000;
  const tf = p.fallMs / 1000;
  const didtRise = p.currentA / tr;
  const didtFall = -p.currentA / tf;
  const uRise = L * didtRise;
  const uFall = L * didtFall;
  const toff = tr; // pause between pulses
  const period = tr + tf + toff;

  const ptsI: [number, number][] = [];
  const ptsU: [number, number][] = [];
  for (let c = 0; c < 2; c++) {
    const t0 = c * period;
    ptsI.push([t0 * 1000, 0], [(t0 + tr) * 1000, p.currentA], [(t0 + tr + tf) * 1000, 0], [(t0 + period) * 1000, 0]);
    const eps = 1e-6;
    ptsU.push(
      [t0 * 1000, 0],
      [(t0 + eps) * 1000, uRise],
      [(t0 + tr) * 1000, uRise],
      [(t0 + tr + eps) * 1000, uFall],
      [(t0 + tr + tf) * 1000, uFall],
      [(t0 + tr + tf + eps) * 1000, 0],
      [(t0 + period) * 1000, 0]
    );
  }
  const spike = Math.abs(uFall) > 100;

  return {
    cards: [
      { label: bi('Pente montée di/dt', 'ميل الصعود di/dt', 'Rise slope di/dt'), value: eng(didtRise, 'A/s'), tone: 'amber' },
      { label: bi('u_L pendant la montée', 'u_L أثناء الصعود', 'u_L while rising'), value: fmtV(uRise), tone: 'violet' },
      { label: bi('u_L pendant la descente', 'u_L أثناء النزول', 'u_L while falling'), value: fmtV(uFall), tone: spike ? 'rose' : 'sky' },
      { label: bi('u_L courant constant', 'u_L عند تيار ثابت', 'u_L at constant current'), value: '0 V', tone: 'emerald' },
    ],
    steps: [
      {
        label: bi('Vitesse de variation (montée)', 'سرعة التغير (صعود)', 'Rate of change (rise)'),
        formula: 'di/dt = ΔI / Δt',
        substitution: `${p.currentA.toFixed(2)} A / ${p.riseMs} ms`,
        result: eng(didtRise, 'A/s'),
        tone: 'amber',
      },
      {
        label: bi('Tension induite (montée)', 'الجهد المتحرّض (صعود)', 'Induced voltage (rise)'),
        formula: 'u = L·di/dt',
        substitution: `${fmtH(L)} × ${eng(didtRise, 'A/s')}`,
        result: fmtV(uRise),
        tone: 'amber',
      },
      {
        label: bi('Tension induite (descente)', 'الجهد المتحرّض (نزول)', 'Induced voltage (fall)'),
        formula: 'u = L·di/dt',
        substitution: `${fmtH(L)} × (−${p.currentA.toFixed(2)} A / ${p.fallMs} ms)`,
        result: fmtV(uFall),
        tone: spike ? 'rose' : 'sky',
      },
    ],
    summary: `u = L·di/dt : ${fmtV(uRise)} ↗ · 0 V → · ${fmtV(uFall)} ↘`,
    status: bi(
      `La bobine ne réagit qu’aux variations : ${fmtV(uRise)} pendant la montée, 0 V quand le courant est stable, ${fmtV(uFall)} (polarité inversée) pendant la descente.`,
      `لا تتفاعل الوشيعة إلا مع التغيرات: ${fmtV(uRise)} أثناء الصعود، و0 V عندما يكون التيار ثابتاً، و${fmtV(uFall)} (بقطبية معكوسة) أثناء النزول.`,
      `The coil only reacts to changes: ${fmtV(uRise)} while rising, 0 V when the current is steady, ${fmtV(uFall)} (reversed polarity) while falling.`
    ),
    warning: spike
      ? bi(
          `Coupure brutale : ${fmtV(uFall)} ! Une telle surtension détruit un transistor de commande. Il faut une diode de roue libre (chapitre 10).`,
          `قطع مفاجئ: ${fmtV(uFall)}! مثل هذا الجهد الزائد يُتلف ترانزستور التحكم. يلزم دايود الحماية (الفصل 10).`,
          `Abrupt cut-off: ${fmtV(uFall)}! Such an overvoltage destroys a driving transistor. A flyback diode is needed (chapter 10).`
        )
      : undefined,
    plot: {
      title: bi('Courant i(t) et tension u_L(t)', 'التيار i(t) والجهد u_L(t)', 'Current i(t) and voltage u_L(t)'),
      xLabel: bi('Temps', 'الزمن', 'Time'),
      xUnit: 'ms',
      traces: [
        { label: 'i(t)', color: '#f59e0b', unit: 'A', points: ptsI },
        { label: 'u_L(t)', color: '#8b5cf6', unit: 'V', points: ptsU },
      ],
    },
    flow: clamp01(p.currentA / 3),
    pressure: Math.max(-1, Math.min(1, uFall / 100)),
    hot: spike ? 'switch' : 'coil',
    labels: { L: fmtH(L), I: fmtA(p.currentA), U: fmtV(uRise) },
  };
}

// ----- ch. 4 : energy -------------------------------------------------------
function simEnergy(p: InductorSimParams): InductorSimReadout {
  const L = p.inductanceMH / 1000;
  const I = p.currentA;
  const R = p.resistanceOhm;
  const W = 0.5 * L * I * I;
  const tau = L / R;
  const vPeak = I * R;
  const p0 = I * I * R;

  const plot: ScopePlot =
    p.plotMode === 'alt'
      ? {
          title: bi('Énergie stockée W = ½·L·I² (parabole)', 'الطاقة المخزّنة W = ½·L·I² (قطع مكافئ)', 'Stored energy W = ½·L·I² (parabola)'),
          xLabel: bi('Courant I', 'التيار I', 'Current I'),
          xUnit: 'A',
          traces: [{ label: 'W (mJ)', color: '#10b981', unit: 'mJ', points: linspace(0, 5, 51).map((i) => [i, 0.5 * L * i * i * 1000]) }],
          markerX: I,
        }
      : {
          title: bi('Restitution après ouverture : i(t) et tension sur R', 'تفريغ الطاقة بعد الفتح: i(t) والجهد على R', 'Release after opening: i(t) and voltage across R'),
          xLabel: bi('Temps après ouverture', 'الزمن بعد الفتح', 'Time after opening'),
          xUnit: 'ms',
          traces: [
            { label: 'i(t)', color: '#f59e0b', unit: 'A', points: linspace(0, 5 * tau, 81).map((t) => [t * 1000, I * Math.exp(-t / tau)]) },
            { label: 'u_R(t)', color: '#f43f5e', unit: 'V', points: linspace(0, 5 * tau, 81).map((t) => [t * 1000, vPeak * Math.exp(-t / tau)]) },
          ],
        };

  return {
    cards: [
      { label: bi('Énergie stockée W', 'الطاقة المخزّنة W', 'Stored energy W'), value: fmtJ(W), tone: 'emerald' },
      { label: bi('Pic de tension sur R', 'ذروة الجهد على R', 'Peak voltage on R'), value: fmtV(vPeak), tone: vPeak > 100 ? 'rose' : 'amber' },
      { label: bi('Constante τ = L/R', 'ثابت الزمن τ = L/R', 'Time constant τ = L/R'), value: fmtS(tau), tone: 'violet' },
      { label: bi('Puissance initiale I²R', 'القدرة الابتدائية I²R', 'Initial power I²R'), value: fmtW(p0), tone: 'sky' },
    ],
    steps: [
      {
        label: bi('Énergie magnétique', 'الطاقة المغناطيسية', 'Magnetic energy'),
        formula: 'W = ½·L·I²',
        substitution: `0,5 × ${fmtH(L)} × (${I.toFixed(2)} A)²`,
        result: fmtJ(W),
        tone: 'emerald',
      },
      {
        label: bi('Le courant continue dans R', 'يستمر التيار عبر R', 'Current keeps flowing in R'),
        formula: 'u_R(0⁺) = I·R',
        substitution: `${I.toFixed(2)} A × ${fmtOhm(R)}`,
        result: fmtV(vPeak),
        tone: vPeak > 100 ? 'rose' : 'amber',
      },
      {
        label: bi('Durée de restitution', 'مدة التفريغ', 'Release duration'),
        formula: 'τ = L/R ; ≈ 5τ',
        substitution: `${fmtH(L)} / ${fmtOhm(R)}`,
        result: `${fmtS(tau)} (5τ = ${fmtS(5 * tau)})`,
        tone: 'sky',
      },
    ],
    summary: `∫ R·i² dt = ½·L·I² = ${fmtJ(W)}`,
    status: bi(
      `La bobine contient ${fmtJ(W)}. À l’ouverture, elle maintient le courant ${I.toFixed(2)} A dans R et y dissipe toute cette énergie en ≈ ${fmtS(5 * tau)}.`,
      `تختزن الوشيعة ${fmtJ(W)}. عند فتح الدارة تحافظ على التيار ${I.toFixed(2)} A عبر R وتبدّد فيها هذه الطاقة كلها خلال ≈ ${fmtS(5 * tau)}.`,
      `The coil holds ${fmtJ(W)}. When opened, it keeps ${I.toFixed(2)} A flowing through R and dissipates all that energy in ≈ ${fmtS(5 * tau)}.`
    ),
    warning:
      vPeak > 100
        ? bi(
            `Avec R = ${fmtOhm(R)}, la tension grimpe à ${fmtV(vPeak)} : plus R est grand, plus la décharge est courte mais violente.`,
            `مع R = ${fmtOhm(R)} يرتفع الجهد إلى ${fmtV(vPeak)}: كلما كبرت R قصر التفريغ لكنه يصبح عنيفاً.`,
            `With R = ${fmtOhm(R)}, the voltage climbs to ${fmtV(vPeak)}: the larger R, the shorter but more violent the release.`
          )
        : undefined,
    plot,
    flow: clamp01(I / 5),
    pressure: -clamp01(vPeak / 500),
    hot: 'load',
    labels: { L: fmtH(L), I: fmtA(I), R: fmtOhm(R), W: fmtJ(W) },
  };
}

// ----- ch. 5 : AC reactance -------------------------------------------------
function simAc(p: InductorSimParams): InductorSimReadout {
  const L = p.inductanceMH / 1000;
  const f = p.freqHz;
  const R = p.resistanceOhm;
  const U = p.voltageV;
  const w = 2 * Math.PI * f;
  const XL = w * L;
  const Z = Math.hypot(R, XL);
  const phi = Math.atan2(XL, R);
  const I = U / Z;
  const UL = I * XL;
  const UR = I * R;
  const fc = R / (2 * Math.PI * L);

  const plot: ScopePlot =
    p.plotMode === 'alt'
      ? {
          title: bi('Réactance X_L = 2πfL (droite)', 'المفاعلة X_L = 2πfL (خط مستقيم)', 'Reactance X_L = 2πfL (straight line)'),
          xLabel: bi('Fréquence', 'التردد', 'Frequency'),
          xUnit: 'Hz',
          xLog: true,
          yLog: true,
          traces: [
            { label: 'X_L (Ω)', color: '#8b5cf6', unit: 'Ω', points: logspace(10, 1e6, 80).map((x) => [x, 2 * Math.PI * x * L]) },
            { label: 'R (Ω)', color: '#f59e0b', unit: 'Ω', points: [[10, R], [1e6, R]], dashed: true },
          ],
          markerX: f,
        }
      : (() => {
          const T = 1 / f;
          const ts = linspace(0, 2 * T, 161);
          const k = f >= 10000 ? 1e6 : 1e3; // display in µs or ms
          return {
            title: bi('u(t) et i(t) : le courant est en retard de φ', 'u(t) و i(t): التيار متأخر بالزاوية φ', 'u(t) and i(t): the current lags by φ'),
            xLabel: bi('Temps', 'الزمن', 'Time'),
            xUnit: f >= 10000 ? 'µs' : 'ms',
            traces: [
              { label: 'u(t)', color: '#8b5cf6', unit: 'V', points: ts.map((t) => [t * k, U * Math.SQRT2 * Math.sin(w * t)] as [number, number]) },
              { label: 'i(t)', color: '#f59e0b', unit: 'A', points: ts.map((t) => [t * k, I * Math.SQRT2 * Math.sin(w * t - phi)] as [number, number]) },
            ],
          };
        })();

  return {
    cards: [
      { label: bi('Réactance X_L', 'المفاعلة X_L', 'Reactance X_L'), value: fmtOhm(XL), tone: 'violet' },
      { label: bi('Impédance |Z|', 'الممانعة |Z|', 'Impedance |Z|'), value: fmtOhm(Z), tone: 'sky' },
      { label: bi('Courant I (eff.)', 'التيار I (فعّال)', 'Current I (rms)'), value: fmtA(I), tone: 'amber' },
      { label: bi('Déphasage φ', 'فرق الطور φ', 'Phase shift φ'), value: `${((phi * 180) / Math.PI).toFixed(1)}°`, tone: 'emerald' },
    ],
    steps: [
      {
        label: bi('Réactance inductive', 'المفاعلة الحثية', 'Inductive reactance'),
        formula: 'X_L = 2π·f·L',
        substitution: `2π × ${fmtHz(f)} × ${fmtH(L)}`,
        result: fmtOhm(XL),
        tone: 'amber',
      },
      {
        label: bi('Impédance série R-L', 'ممانعة R-L على التوالي', 'Series R-L impedance'),
        formula: '|Z| = √(R² + X_L²)',
        substitution: `√(${R.toFixed(1)}² + ${XL.toFixed(1)}²)`,
        result: fmtOhm(Z),
        tone: 'sky',
      },
      {
        label: bi('Courant efficace', 'التيار الفعّال', 'RMS current'),
        formula: 'I = U / |Z|',
        substitution: `${U.toFixed(1)} V / ${fmtOhm(Z)}`,
        result: fmtA(I),
        tone: 'emerald',
      },
      {
        label: bi('Déphasage', 'فرق الطور', 'Phase shift'),
        formula: 'φ = arctan(X_L / R)',
        substitution: `arctan(${XL.toFixed(1)} / ${R.toFixed(1)})`,
        result: `${((phi * 180) / Math.PI).toFixed(1)}°`,
        tone: 'amber',
      },
    ],
    summary: `U² = U_R² + U_L² → ${U.toFixed(2)}² = ${UR.toFixed(2)}² + ${UL.toFixed(2)}²   (f_c = R/2πL = ${fmtHz(fc)})`,
    status: bi(
      `À ${fmtHz(f)}, la bobine oppose ${fmtOhm(XL)}. ${XL > R ? 'Elle domine le circuit : le courant est fortement limité et en retard.' : 'La résistance domine encore : la bobine laisse presque passer.'}`,
      `عند ${fmtHz(f)} تعارض الوشيعة بـ ${fmtOhm(XL)}. ${XL > R ? 'إنها تهيمن على الدارة: التيار محدود بقوة ومتأخر.' : 'ما زالت المقاومة هي المهيمنة: الوشيعة تكاد تمرّر التيار.'}`,
      `At ${fmtHz(f)}, the coil opposes ${fmtOhm(XL)}. ${XL > R ? 'It dominates the circuit: the current is strongly limited and lagging.' : 'The resistor still dominates: the coil almost lets current through.'}`
    ),
    plot,
    flow: clamp01(I / 1),
    pressure: Math.sin(phi),
    hot: XL > R ? 'coil' : 'load',
    labels: { L: fmtH(L), R: fmtOhm(R), U: `${U.toFixed(1)} V~`, f: fmtHz(f), XL: fmtOhm(XL) },
  };
}

// ----- ch. 6 : series / parallel -------------------------------------------
export function combineInductors(values: number[], mode: 'series' | 'parallel'): number {
  if (mode === 'series') return values.reduce((a, b) => a + b, 0);
  return 1 / values.reduce((a, b) => a + 1 / b, 0);
}

function simCombination(p: InductorSimParams): InductorSimReadout {
  const vals = [p.inductanceMH, p.l2MH, p.l3MH].slice(0, p.coilCount);
  const Leq = combineInductors(vals, p.combination);
  const series = p.combination === 'series';
  const sweepMax = 50;
  const plot: ScopePlot = {
    title: series
      ? bi('L_eq en fonction de L₂ (série : droite)', 'L_eq بدلالة L₂ (توالي: خط مستقيم)', 'L_eq versus L₂ (series: straight line)')
      : bi('L_eq en fonction de L₂ (parallèle : plafonne sous L₁)', 'L_eq بدلالة L₂ (توازي: تبقى أقل من L₁)', 'L_eq versus L₂ (parallel: stays below L₁)'),
    xLabel: bi('Valeur de L₂', 'قيمة L₂', 'Value of L₂'),
    xUnit: 'mH',
    traces: [
      {
        label: 'L_eq (mH)',
        color: '#8b5cf6',
        unit: 'mH',
        points: linspace(0.5, sweepMax, 100).map((x) => {
          const v = [p.inductanceMH, x, p.l3MH].slice(0, p.coilCount);
          return [x, combineInductors(v, p.combination)];
        }),
      },
      { label: 'L₁', color: '#f59e0b', unit: 'mH', points: [[0.5, p.inductanceMH], [sweepMax, p.inductanceMH]], dashed: true },
    ],
    markerX: p.l2MH,
  };
  const shares = vals.map((v) => (series ? v / Leq : Leq / v));
  const names = ['L₁', 'L₂', 'L₃'];
  return {
    cards: [
      { label: bi('Inductance équivalente', 'المحاثة المكافئة', 'Equivalent inductance'), value: `${Leq.toFixed(2)} mH`, tone: 'violet' },
      {
        label: series ? bi('Part de tension sur L₁', 'حصة الجهد على L₁', 'Voltage share on L₁') : bi('Part de courant dans L₁', 'حصة التيار في L₁', 'Current share in L₁'),
        value: `${(shares[0] * 100).toFixed(1)} %`,
        tone: 'amber',
      },
      {
        label: series ? bi('Part de tension sur L₂', 'حصة الجهد على L₂', 'Voltage share on L₂') : bi('Part de courant dans L₂', 'حصة التيار في L₂', 'Current share in L₂'),
        value: `${(shares[1] * 100).toFixed(1)} %`,
        tone: 'sky',
      },
      {
        label: bi('Contrôle', 'تحقّق', 'Check'),
        value: series ? `L_eq > max = ${Math.max(...vals).toFixed(1)}` : `L_eq < min = ${Math.min(...vals).toFixed(1)}`,
        tone: 'emerald',
      },
    ],
    steps: [
      {
        label: series ? bi('Association en série', 'التركيب على التوالي', 'Series combination') : bi('Association en parallèle', 'التركيب على التوازي', 'Parallel combination'),
        formula: series ? 'L_eq = L₁ + L₂ (+ L₃)' : '1/L_eq = 1/L₁ + 1/L₂ (+ 1/L₃)',
        substitution: series ? vals.map((v) => `${v.toFixed(1)}`).join(' + ') + ' mH' : vals.map((v) => `1/${v.toFixed(1)}`).join(' + '),
        result: `${Leq.toFixed(2)} mH`,
        tone: 'amber',
      },
      ...vals.map((v, i) => ({
        label: series
          ? bi(`Tension sur ${names[i]} (même di/dt)`, `الجهد على ${names[i]} (نفس di/dt)`, `Voltage on ${names[i]} (same di/dt)`)
          : bi(`Courant dans ${names[i]} (même tension)`, `التيار في ${names[i]} (نفس الجهد)`, `Current in ${names[i]} (same voltage)`),
        formula: series ? `u_k / u = L_k / L_eq` : `i_k / i = L_eq / L_k`,
        substitution: series ? `${v.toFixed(1)} / ${Leq.toFixed(2)}` : `${Leq.toFixed(2)} / ${v.toFixed(1)}`,
        result: `${(shares[i] * 100).toFixed(1)} %`,
        tone: 'sky' as const,
      })),
    ],
    summary: `${series ? 'Σ u_k' : 'Σ i_k'} = ${(shares.reduce((a, b) => a + b, 0) * 100).toFixed(1)} %  ·  L_eq = ${Leq.toFixed(2)} mH`,
    status: series
      ? bi(
          `En série, les inductances s’additionnent comme des résistances : L_eq = ${Leq.toFixed(2)} mH.`,
          `على التوالي تُجمع المحاثات مثل المقاومات: L_eq = ${Leq.toFixed(2)} mH.`,
          `In series, inductances add like resistors: L_eq = ${Leq.toFixed(2)} mH.`
        )
      : bi(
          `En parallèle, L_eq = ${Leq.toFixed(2)} mH, toujours plus petite que la plus petite bobine.`,
          `على التوازي L_eq = ${Leq.toFixed(2)} mH، وهي دائماً أصغر من أصغر وشيعة.`,
          `In parallel, L_eq = ${Leq.toFixed(2)} mH, always smaller than the smallest coil.`
        ),
    warning: undefined,
    plot,
    flow: 0.5,
    pressure: 0,
    hot: 'coil',
    labels: { L1: `${p.inductanceMH.toFixed(1)} mH`, L2: `${p.l2MH.toFixed(1)} mH`, L3: `${p.l3MH.toFixed(1)} mH`, Leq: `${Leq.toFixed(2)} mH` },
  };
}

// ----- ch. 7 : mutual inductance & transformer ------------------------------
function simTransformer(p: InductorSimParams): InductorSimReadout {
  const N1 = p.turns;
  const N2 = p.n2;
  const L1 = p.inductanceMH / 1000;
  const ratio = N2 / N1;
  const L2 = L1 * ratio * ratio;
  const f = p.freqHz;
  const U1 = p.voltageV;
  const R = p.resistanceOhm;
  const k = p.kCoupling;
  const sol = solveTransformer(U1, f, L1, L2, k, R);
  const U2 = cAbs(sol.u2);
  const I1 = cAbs(sol.i1);
  const I2 = cAbs(sol.i2);
  const U2ideal = U1 * ratio;
  const w = 2 * Math.PI * f;
  const T = 1 / f;
  const ts = linspace(0, 2 * T, 161);
  const scaleT = f >= 10000 ? 1e6 : 1e3;
  const ph2 = cArg(sol.u2);

  return {
    cards: [
      { label: bi('Rapport m = N₂/N₁', 'النسبة m = N₂/N₁', 'Ratio m = N₂/N₁'), value: ratio.toFixed(3), tone: 'violet' },
      { label: bi('Tension secondaire U₂', 'الجهد الثانوي U₂', 'Secondary voltage U₂'), value: fmtV(U2), tone: 'emerald' },
      { label: bi('Courant primaire I₁', 'التيار الابتدائي I₁', 'Primary current I₁'), value: fmtA(I1), tone: 'amber' },
      { label: bi('Mutuelle M = k√(L₁L₂)', 'المحاثة المتبادلة M', 'Mutual M = k√(L₁L₂)'), value: fmtH(sol.m), tone: 'sky' },
    ],
    steps: [
      {
        label: bi('Inductance du secondaire (même noyau)', 'محاثة الثانوي (النواة نفسها)', 'Secondary inductance (same core)'),
        formula: 'L₂ = L₁·(N₂/N₁)²',
        substitution: `${fmtH(L1)} × (${N2}/${N1})²`,
        result: fmtH(L2),
        tone: 'sky',
      },
      {
        label: bi('Inductance mutuelle', 'المحاثة المتبادلة', 'Mutual inductance'),
        formula: 'M = k·√(L₁·L₂)',
        substitution: `${k.toFixed(2)} × √(${fmtH(L1)} × ${fmtH(L2)})`,
        result: fmtH(sol.m),
        tone: 'amber',
      },
      {
        label: bi('Tension idéale (k = 1)', 'الجهد المثالي (k = 1)', 'Ideal voltage (k = 1)'),
        formula: 'U₂ = U₁·N₂/N₁',
        substitution: `${U1.toFixed(1)} V × ${ratio.toFixed(3)}`,
        result: fmtV(U2ideal),
        tone: 'emerald',
      },
      {
        label: bi('Tension réelle en charge (calcul complexe)', 'الجهد الفعلي تحت الحمل (حساب عقدي)', 'Actual loaded voltage (phasor solve)'),
        formula: 'U₂ = R·jωM·I₁ / (R + jωL₂)',
        substitution: `R = ${fmtOhm(R)}, k = ${k.toFixed(2)}, f = ${fmtHz(f)}`,
        result: fmtV(U2),
        tone: U2 < 0.9 * U2ideal ? 'rose' : 'emerald',
      },
      {
        label: bi('Courant secondaire', 'التيار الثانوي', 'Secondary current'),
        formula: 'I₂ = U₂ / R',
        substitution: `${fmtV(U2)} / ${fmtOhm(R)}`,
        result: fmtA(I2),
        tone: 'sky',
      },
    ],
    summary: `U₂/U₁ = ${(U2 / U1).toFixed(3)}  (idéal ${ratio.toFixed(3)})  ·  I₂/I₁ = ${(I2 / I1).toFixed(2)}`,
    status: bi(
      `Le flux de la bobine 1 traverse la bobine 2 : ${U1.toFixed(1)} V → ${fmtV(U2)} (idéal ${fmtV(U2ideal)}).`,
      `يعبر تدفق الوشيعة 1 الوشيعةَ 2: ${U1.toFixed(1)} V → ${fmtV(U2)} (القيمة المثالية ${fmtV(U2ideal)}).`,
      `Coil 1’s flux passes through coil 2: ${U1.toFixed(1)} V → ${fmtV(U2)} (ideal ${fmtV(U2ideal)}).`
    ),
    warning:
      k < 0.9
        ? bi(
            `Couplage faible (k = ${k.toFixed(2)}) : une partie du flux « fuit » sans traverser le secondaire. U₂ chute dès qu’on charge.`,
            `اقتران ضعيف (k = ${k.toFixed(2)}): جزء من التدفق «يتسرّب» دون أن يعبر الثانوي. ينخفض U₂ بمجرد التحميل.`,
            `Weak coupling (k = ${k.toFixed(2)}): part of the flux “leaks” without crossing the secondary. U₂ drops as soon as it is loaded.`
          )
        : undefined,
    plot: {
      title: bi('Tensions primaire u₁(t) et secondaire u₂(t)', 'الجهدان الابتدائي u₁(t) والثانوي u₂(t)', 'Primary u₁(t) and secondary u₂(t) voltages'),
      xLabel: bi('Temps', 'الزمن', 'Time'),
      xUnit: f >= 10000 ? 'µs' : 'ms',
      traces: [
        { label: 'u₁(t)', color: '#8b5cf6', unit: 'V', points: ts.map((t) => [t * scaleT, U1 * Math.SQRT2 * Math.sin(w * t)] as [number, number]) },
        { label: 'u₂(t)', color: '#10b981', unit: 'V', points: ts.map((t) => [t * scaleT, U2 * Math.SQRT2 * Math.sin(w * t + ph2)] as [number, number]) },
      ],
    },
    flow: clamp01(I2 / 2),
    pressure: 0.5,
    hot: 'coil',
    labels: { N1: `N₁ = ${N1}`, N2: `N₂ = ${N2}`, U1: `${U1.toFixed(1)} V~`, U2: fmtV(U2), R: fmtOhm(R), k: `k = ${k.toFixed(2)}` },
  };
}

// ----- ch. 8 : RL transient -------------------------------------------------
export function rlTransient(e: number, r: number, l: number, t: number, phase: 'rise' | 'decay') {
  const tau = l / r;
  const iFinal = e / r;
  if (phase === 'rise') {
    const i = iFinal * (1 - Math.exp(-t / tau));
    const uL = e * Math.exp(-t / tau);
    return { tau, iFinal, i, uL, uR: r * i };
  }
  const i = iFinal * Math.exp(-t / tau);
  return { tau, iFinal, i, uL: -r * i, uR: r * i };
}

function simRl(p: InductorSimParams): InductorSimReadout {
  const E = p.voltageV;
  const R = p.resistanceOhm;
  const L = p.inductanceMH / 1000;
  const tau = L / R;
  const t = p.timeRatioTau * tau;
  const s = rlTransient(E, R, L, t, p.rlPhase);
  const rise = p.rlPhase === 'rise';
  const ts = linspace(0, 5 * tau, 101);
  const pct = (s.i / s.iFinal) * 100;

  return {
    cards: [
      { label: bi('Constante τ = L/R', 'ثابت الزمن τ = L/R', 'Time constant τ = L/R'), value: fmtS(tau), tone: 'violet' },
      { label: bi('Courant i(t)', 'التيار i(t)', 'Current i(t)'), value: fmtA(s.i), tone: 'amber' },
      { label: bi('Tension u_L(t)', 'الجهد u_L(t)', 'Voltage u_L(t)'), value: fmtV(s.uL), tone: 'sky' },
      { label: bi('Niveau i / I_max', 'النسبة i / I_max', 'Level i / I_max'), value: `${pct.toFixed(1)} %`, tone: 'emerald' },
    ],
    steps: [
      {
        label: bi('Constante de temps', 'ثابت الزمن', 'Time constant'),
        formula: 'τ = L / R',
        substitution: `${fmtH(L)} / ${fmtOhm(R)}`,
        result: fmtS(tau),
        tone: 'amber',
      },
      {
        label: bi('Courant final (bobine = fil)', 'التيار النهائي (الوشيعة = سلك)', 'Final current (coil = wire)'),
        formula: 'I_max = E / R',
        substitution: `${E.toFixed(1)} V / ${fmtOhm(R)}`,
        result: fmtA(s.iFinal),
        tone: 'emerald',
      },
      {
        label: rise ? bi('Établissement du courant', 'نشوء التيار', 'Current build-up') : bi('Extinction du courant', 'انطفاء التيار', 'Current decay'),
        formula: rise ? 'i(t) = I_max·(1 − e^(−t/τ))' : 'i(t) = I_max·e^(−t/τ)',
        substitution: `t = ${p.timeRatioTau.toFixed(1)}τ = ${fmtS(t)}`,
        result: fmtA(s.i),
        tone: 'sky',
      },
      {
        label: bi('Tension aux bornes de L', 'الجهد على طرفي L', 'Voltage across L'),
        formula: rise ? 'u_L = E·e^(−t/τ)' : 'u_L = −R·i(t)',
        substitution: rise ? `${E.toFixed(1)} V × e^(−${p.timeRatioTau.toFixed(1)})` : `−${fmtOhm(R)} × ${fmtA(s.i)}`,
        result: fmtV(s.uL),
        tone: 'amber',
      },
    ],
    summary: rise
      ? `KVL : E = u_R + u_L → ${E.toFixed(2)} = ${s.uR.toFixed(2)} + ${s.uL.toFixed(2)} V`
      : `KVL : 0 = u_R + u_L → ${s.uR.toFixed(2)} + (${s.uL.toFixed(2)}) = 0 V`,
    status: rise
      ? bi(
          `À t = ${p.timeRatioTau.toFixed(1)}τ le courant atteint ${pct.toFixed(1)} % de ${fmtA(s.iFinal)}. La bobine freine sa montée.`,
          `عند t = ${p.timeRatioTau.toFixed(1)}τ يبلغ التيار ${pct.toFixed(1)} % من ${fmtA(s.iFinal)}. الوشيعة تكبح صعوده.`,
          `At t = ${p.timeRatioTau.toFixed(1)}τ the current reaches ${pct.toFixed(1)} % of ${fmtA(s.iFinal)}. The coil slows its rise.`
        )
      : bi(
          `Source retirée : la bobine entretient le courant, qui vaut encore ${pct.toFixed(1)} % à t = ${p.timeRatioTau.toFixed(1)}τ.`,
          `بعد إزالة المصدر تحافظ الوشيعة على التيار، الذي ما زال ${pct.toFixed(1)} % عند t = ${p.timeRatioTau.toFixed(1)}τ.`,
          `Source removed: the coil keeps the current going; it is still ${pct.toFixed(1)} % at t = ${p.timeRatioTau.toFixed(1)}τ.`
        ),
    plot: {
      title: bi('Régime transitoire RL : i(t) et u_L(t)', 'النظام الانتقالي RL: i(t) و u_L(t)', 'RL transient: i(t) and u_L(t)'),
      xLabel: bi('Temps', 'الزمن', 'Time'),
      xUnit: 'ms',
      traces: [
        { label: 'i(t)', color: '#f59e0b', unit: 'A', points: ts.map((x) => [x * 1000, rlTransient(E, R, L, x, p.rlPhase).i]) },
        { label: 'u_L(t)', color: '#8b5cf6', unit: 'V', points: ts.map((x) => [x * 1000, rlTransient(E, R, L, x, p.rlPhase).uL]) },
      ],
      markerX: t * 1000,
    },
    flow: clamp01(s.i / Math.max(s.iFinal, 1e-9)),
    pressure: Math.max(-1, Math.min(1, s.uL / Math.max(E, 1e-9))),
    hot: 'coil',
    labels: { E: `${E.toFixed(1)} V`, R: fmtOhm(R), L: fmtH(L), I: fmtA(s.i) },
  };
}

// ----- ch. 9 : real coil ----------------------------------------------------
function simRealCoil(p: InductorSimParams): InductorSimReadout {
  const L0 = p.inductanceUH * 1e-6;
  const Rs = p.resistanceOhm;
  const Cp = p.cpPF * 1e-12;
  const f = p.freqHz;
  const I = p.currentA;
  const Leff = saturatedInductance(L0, I, p.isatA);
  const srf = 1 / (2 * Math.PI * Math.sqrt(Leff * Cp));
  const Z = realCoilImpedance(Leff, Rs, Cp, f);
  const Q = (2 * Math.PI * f * Leff) / Rs;
  const Pcu = I * I * Rs;
  const capacitive = f > srf;
  const satDrop = (1 - Leff / L0) * 100;

  const plot: ScopePlot =
    p.plotMode === 'alt'
      ? {
          title: bi('Saturation : L_eff en fonction du courant', 'التشبّع: L_eff بدلالة التيار', 'Saturation: L_eff versus current'),
          xLabel: bi('Courant continu I', 'التيار المستمر I', 'DC current I'),
          xUnit: 'A',
          traces: [
            { label: 'L_eff (µH)', color: '#8b5cf6', unit: 'µH', points: linspace(0, p.isatA * 2, 81).map((i) => [i, saturatedInductance(L0, i, p.isatA) * 1e6]) },
            { label: '0,7·L₀', color: '#f43f5e', unit: 'µH', points: [[0, 0.7 * L0 * 1e6], [p.isatA * 2, 0.7 * L0 * 1e6]], dashed: true },
          ],
          markerX: I,
        }
      : {
          title: bi('|Z| réel (violet) vs bobine idéale 2πfL (pointillés)', '|Z| الحقيقي (بنفسجي) مقابل الوشيعة المثالية 2πfL (متقطع)', 'Real |Z| (violet) vs ideal coil 2πfL (dashed)'),
          xLabel: bi('Fréquence', 'التردد', 'Frequency'),
          xUnit: 'Hz',
          xLog: true,
          yLog: true,
          traces: [
            { label: '|Z| réel', color: '#8b5cf6', unit: 'Ω', points: logspace(1e3, 1e9, 160).map((x) => [x, cAbs(realCoilImpedance(Leff, Rs, Cp, x))]) },
            { label: '2πfL', color: '#94a3b8', unit: 'Ω', points: logspace(1e3, 1e9, 40).map((x) => [x, 2 * Math.PI * x * Leff]), dashed: true },
          ],
          markerX: f,
        };

  return {
    cards: [
      { label: bi('Fréquence d’autorésonance', 'تردد الرنين الذاتي', 'Self-resonant frequency'), value: fmtHz(srf), tone: 'violet' },
      { label: bi('|Z| à f', '|Z| عند f', '|Z| at f'), value: fmtOhm(cAbs(Z)), tone: capacitive ? 'rose' : 'sky' },
      { label: bi('Facteur de qualité Q', 'عامل الجودة Q', 'Quality factor Q'), value: Q.toFixed(1), tone: 'amber' },
      { label: bi('L effective (saturation)', 'L الفعلية (التشبّع)', 'Effective L (saturation)'), value: `${(Leff * 1e6).toFixed(1)} µH`, tone: satDrop > 30 ? 'rose' : 'emerald' },
    ],
    steps: [
      {
        label: bi('Résonance avec la capacité parasite', 'الرنين مع السعة الطفيلية', 'Resonance with parasitic capacitance'),
        formula: 'SRF = 1 / (2π·√(L·C_p))',
        substitution: `1 / (2π·√(${(Leff * 1e6).toFixed(1)} µH × ${p.cpPF} pF))`,
        result: fmtHz(srf),
        tone: 'amber',
      },
      {
        label: bi('Facteur de qualité', 'عامل الجودة', 'Quality factor'),
        formula: 'Q = 2π·f·L / R_s',
        substitution: `2π × ${fmtHz(f)} × ${(Leff * 1e6).toFixed(1)} µH / ${fmtOhm(Rs)}`,
        result: Q.toFixed(1),
        tone: 'sky',
      },
      {
        label: bi('Pertes cuivre', 'الضياع في النحاس', 'Copper loss'),
        formula: 'P = I²·R_s',
        substitution: `(${I.toFixed(2)} A)² × ${fmtOhm(Rs)}`,
        result: fmtW(Pcu),
        tone: 'rose',
      },
      {
        label: bi('Chute d’inductance (saturation)', 'انخفاض المحاثة (التشبّع)', 'Inductance drop (saturation)'),
        formula: 'L_eff = L₀ / (1 + 0,43·(I/I_sat)⁶)',
        substitution: `I/I_sat = ${(I / p.isatA).toFixed(2)}`,
        result: `−${satDrop.toFixed(1)} %`,
        tone: satDrop > 30 ? 'rose' : 'emerald',
      },
    ],
    summary: `Z(f) = (R_s + j2πfL) ∥ 1/(j2πfC_p) → ${capacitive ? 'f > SRF : comportement capacitif' : 'f < SRF : comportement inductif'}`,
    status: capacitive
      ? bi(
          `Au-delà de ${fmtHz(srf)}, la capacité parasite l’emporte : la « bobine » se comporte comme un condensateur !`,
          `فوق ${fmtHz(srf)} تتغلّب السعة الطفيلية: «الوشيعة» تتصرّف كمكثف!`,
          `Above ${fmtHz(srf)}, the parasitic capacitance wins: the “coil” behaves like a capacitor!`
        )
      : bi(
          `À ${fmtHz(f)}, la bobine est bien inductive (Q = ${Q.toFixed(1)}). Elle restera utile jusqu’à environ SRF/10.`,
          `عند ${fmtHz(f)} الوشيعة حثّية فعلاً (Q = ${Q.toFixed(1)}). تبقى مفيدة حتى حوالي SRF/10.`,
          `At ${fmtHz(f)}, the coil is truly inductive (Q = ${Q.toFixed(1)}). It stays useful up to about SRF/10.`
        ),
    warning:
      satDrop > 30
        ? bi(
            `I = ${I.toFixed(2)} A > I_sat : le noyau sature, L chute de ${satDrop.toFixed(0)} % et le courant peut s’emballer.`,
            `I = ${I.toFixed(2)} A > I_sat: النواة مشبّعة، تنخفض L بنسبة ${satDrop.toFixed(0)} % وقد يرتفع التيار بلا تحكم.`,
            `I = ${I.toFixed(2)} A > I_sat: the core saturates, L drops by ${satDrop.toFixed(0)} % and the current can run away.`
          )
        : undefined,
    plot,
    flow: clamp01(I / (p.isatA * 2)),
    pressure: 0,
    hot: satDrop > 30 ? 'coil' : 'none',
    labels: { L: `${(Leff * 1e6).toFixed(1)} µH`, R: fmtOhm(Rs), C: `${p.cpPF} pF`, f: fmtHz(f) },
  };
}

// ----- ch. 10 : applications -------------------------------------------------
function simBuck(p: InductorSimParams): InductorSimReadout {
  const vin = p.voltageV;
  const vout = Math.min(p.voutV, vin * 0.99);
  const L = p.inductanceUH * 1e-6;
  const fsw = p.freqHz;
  const iout = p.currentA;
  const { d, ripple } = buckRipple(vin, vout, L, fsw);
  const ipk = iout + ripple / 2;
  const imin = iout - ripple / 2;
  const dcm = imin < 0;
  const T = 1 / fsw;
  const ptsI: [number, number][] = [];
  const ptsV: [number, number][] = [];
  for (let c = 0; c < 3; c++) {
    const t0 = c * T;
    const lo = Math.max(0, imin);
    ptsI.push([t0 * 1e6, lo], [(t0 + d * T) * 1e6, ipk]);
    if (dcm) {
      const tFall = (ipk * L) / vout;
      ptsI.push([(t0 + d * T + tFall) * 1e6, 0], [(t0 + T) * 1e6, 0]);
    } else ptsI.push([(t0 + T) * 1e6, imin]);
    const eps = T * 1e-4;
    ptsV.push([t0 * 1e6, vin], [(t0 + d * T) * 1e6, vin], [(t0 + d * T + eps) * 1e6, 0], [(t0 + T - eps) * 1e6, 0]);
  }
  return {
    cards: [
      { label: bi('Rapport cyclique D', 'نسبة الدورة D', 'Duty cycle D'), value: `${(d * 100).toFixed(1)} %`, tone: 'amber' },
      { label: bi('Ondulation ΔI_L', 'تموّج التيار ΔI_L', 'Ripple ΔI_L'), value: fmtA(ripple), tone: 'violet' },
      { label: bi('Courant crête I_pk', 'التيار الأقصى I_pk', 'Peak current I_pk'), value: fmtA(ipk), tone: 'rose' },
      { label: bi('Mode', 'نمط التشغيل', 'Mode'), value: dcm ? 'DCM' : 'CCM', tone: dcm ? 'rose' : 'emerald' },
    ],
    steps: [
      {
        label: bi('Rapport cyclique (idéal)', 'نسبة الدورة (مثالية)', 'Duty cycle (ideal)'),
        formula: 'D = V_out / V_in',
        substitution: `${vout.toFixed(2)} V / ${vin.toFixed(1)} V`,
        result: `${(d * 100).toFixed(1)} %`,
        tone: 'amber',
      },
      {
        label: bi('Pente pendant T_on (u = L·di/dt)', 'الميل أثناء T_on (u = L·di/dt)', 'Slope during T_on (u = L·di/dt)'),
        formula: 'di/dt = (V_in − V_out) / L',
        substitution: `(${vin.toFixed(1)} − ${vout.toFixed(2)}) V / ${(L * 1e6).toFixed(1)} µH`,
        result: eng((vin - vout) / L, 'A/s'),
        tone: 'sky',
      },
      {
        label: bi('Ondulation du courant', 'تموّج التيار', 'Current ripple'),
        formula: 'ΔI = (V_in − V_out)·D / (L·f)',
        substitution: `${(vin - vout).toFixed(2)} × ${d.toFixed(3)} / (${(L * 1e6).toFixed(1)} µH × ${fmtHz(fsw)})`,
        result: fmtA(ripple),
        tone: 'emerald',
      },
      {
        label: bi('Courant crête (choix de I_sat)', 'التيار الأقصى (لاختيار I_sat)', 'Peak current (sizes I_sat)'),
        formula: 'I_pk = I_out + ΔI/2',
        substitution: `${iout.toFixed(2)} + ${(ripple / 2).toFixed(3)}`,
        result: fmtA(ipk),
        tone: 'rose',
      },
    ],
    summary: `V_out = D·V_in = ${(d * vin).toFixed(2)} V · ΔI/I_out = ${((ripple / iout) * 100).toFixed(0)} % (cible 20–40 %)`,
    status: bi(
      `La bobine lisse le courant haché : ${fmtA(iout)} de sortie avec ±${fmtA(ripple / 2)} d’ondulation à ${fmtHz(fsw)}.`,
      `تُنعّم الوشيعة التيار المقطّع: ${fmtA(iout)} في المخرج مع تموّج ±${fmtA(ripple / 2)} عند ${fmtHz(fsw)}.`,
      `The coil smooths the chopped current: ${fmtA(iout)} output with ±${fmtA(ripple / 2)} ripple at ${fmtHz(fsw)}.`
    ),
    warning: dcm
      ? bi(
          `ΔI/2 > I_out : le courant s’annule à chaque cycle (mode discontinu). Augmentez L ou f.`,
          `ΔI/2 > I_out: يبلغ التيار الصفر في كل دورة (النمط المتقطع). زِد L أو f.`,
          `ΔI/2 > I_out: the current drops to zero every cycle (discontinuous mode). Increase L or f.`
        )
      : undefined,
    plot: {
      title: bi('Courant dans la bobine i_L(t) et nœud de commutation', 'تيار الوشيعة i_L(t) وعقدة التبديل', 'Inductor current i_L(t) and switch node'),
      xLabel: bi('Temps', 'الزمن', 'Time'),
      xUnit: 'µs',
      traces: [
        { label: 'i_L(t)', color: '#f59e0b', unit: 'A', points: ptsI },
        { label: 'V_SW', color: '#8b5cf6', unit: 'V', points: ptsV },
      ],
    },
    flow: clamp01(iout / 5),
    pressure: d,
    hot: dcm ? 'coil' : 'none',
    labels: { Vin: `${vin.toFixed(1)} V`, Vout: `${vout.toFixed(2)} V`, L: `${(L * 1e6).toFixed(1)} µH`, f: fmtHz(fsw), I: fmtA(iout) },
  };
}

export function lcLowpassGain(l: number, c: number, r: number, f: number): number {
  const w = 2 * Math.PI * f;
  const zrc = cDiv(cx(r), cx(1, w * r * c));
  const h = cDiv(zrc, cAdd(cx(0, w * l), zrc));
  return cAbs(h);
}

function simLcFilter(p: InductorSimParams): InductorSimReadout {
  const L = p.inductanceMH / 1000;
  const C = p.capacitanceUF * 1e-6;
  const R = p.resistanceOhm;
  const f = p.freqHz;
  const f0 = 1 / (2 * Math.PI * Math.sqrt(L * C));
  const Q = R * Math.sqrt(C / L);
  const g = lcLowpassGain(L, C, R, f);
  const gDb = 20 * Math.log10(g);
  const peakDb = 20 * Math.log10(lcLowpassGain(L, C, R, f0));
  return {
    cards: [
      { label: bi('Fréquence de coupure f₀', 'تردد القطع f₀', 'Cut-off frequency f₀'), value: fmtHz(f0), tone: 'violet' },
      { label: bi('Gain à f', 'الكسب عند f', 'Gain at f'), value: `${gDb.toFixed(1)} dB`, tone: gDb < -20 ? 'emerald' : 'amber' },
      { label: bi('Atténuation au-delà de f₀', 'التخميد فوق f₀', 'Roll-off above f₀'), value: '−40 dB/dec', tone: 'sky' },
      { label: bi('Surtension à f₀ (Q)', 'التجاوز عند f₀ (Q)', 'Peaking at f₀ (Q)'), value: `${peakDb.toFixed(1)} dB · Q = ${Q.toFixed(2)}`, tone: Q > 2 ? 'rose' : 'stone' },
    ],
    steps: [
      {
        label: bi('Fréquence propre LC', 'التردد الذاتي LC', 'LC natural frequency'),
        formula: 'f₀ = 1 / (2π·√(L·C))',
        substitution: `1 / (2π·√(${fmtH(L)} × ${fmtF(C)}))`,
        result: fmtHz(f0),
        tone: 'amber',
      },
      {
        label: bi('Réactance de la bobine à f', 'مفاعلة الوشيعة عند f', 'Coil reactance at f'),
        formula: 'X_L = 2π·f·L',
        substitution: `2π × ${fmtHz(f)} × ${fmtH(L)}`,
        result: fmtOhm(2 * Math.PI * f * L),
        tone: 'sky',
      },
      {
        label: bi('Gain du filtre chargé par R', 'كسب المرشح المحمّل بـ R', 'Filter gain loaded by R'),
        formula: 'H = Z_RC / (jωL + Z_RC)',
        substitution: `R = ${fmtOhm(R)}, f = ${fmtHz(f)}`,
        result: `${gDb.toFixed(1)} dB`,
        tone: 'emerald',
      },
    ],
    summary: `Passe-bas LC : f ≪ f₀ → 0 dB · f = 10·f₀ → ≈ −40 dB · Q = R·√(C/L) = ${Q.toFixed(2)}`,
    status: bi(
      `La bobine bloque les hautes fréquences, le condensateur les court-circuite : à ${fmtHz(f)} le signal est à ${gDb.toFixed(1)} dB.`,
      `الوشيعة تحجب الترددات العالية والمكثف يقصّرها إلى الأرضي: عند ${fmtHz(f)} يكون الإشارة عند ${gDb.toFixed(1)} dB.`,
      `The coil blocks high frequencies, the capacitor shorts them: at ${fmtHz(f)} the signal is at ${gDb.toFixed(1)} dB.`
    ),
    warning:
      Q > 2
        ? bi(
            `Q = ${Q.toFixed(1)} : le filtre résonne et amplifie ${peakDb.toFixed(0)} dB autour de f₀. Amortissez-le (R série ou charge plus faible).`,
            `Q = ${Q.toFixed(1)}: يرنّ المرشح ويضخّم ${peakDb.toFixed(0)} dB حول f₀. أضف تخميداً (مقاومة على التوالي أو حمل أصغر).`,
            `Q = ${Q.toFixed(1)}: the filter rings and amplifies ${peakDb.toFixed(0)} dB around f₀. Damp it (series R or a heavier load).`
          )
        : undefined,
    plot: {
      title: bi('Réponse en fréquence |H(f)|', 'الاستجابة الترددية |H(f)|', 'Frequency response |H(f)|'),
      xLabel: bi('Fréquence', 'التردد', 'Frequency'),
      xUnit: 'Hz',
      xLog: true,
      traces: [
        { label: '|H| (dB)', color: '#8b5cf6', unit: 'dB', points: logspace(10, 1e6, 160).map((x) => [x, 20 * Math.log10(lcLowpassGain(L, C, R, x))]) },
      ],
      markerX: f,
    },
    flow: clamp01(g),
    pressure: 0,
    hot: 'coil',
    labels: { L: fmtH(L), C: fmtF(C), R: fmtOhm(R), f0: fmtHz(f0) },
  };
}

export const DIODE_VF = 0.7;
export const RELAY_PARASITIC_C = 100e-12;

function simRelay(p: InductorSimParams): InductorSimReadout {
  const L = p.inductanceMH / 1000;
  const R = p.resistanceOhm;
  const Vs = p.voltageV;
  const I0 = Vs / R;
  const tau = L / R;
  const W = 0.5 * L * I0 * I0;
  const C = RELAY_PARASITIC_C;
  const z0 = Math.sqrt(L / C);
  const vPeakNoDiode = Vs + I0 * z0;
  const diode = p.flybackDiode;
  const vPeak = diode ? Vs + DIODE_VF : vPeakNoDiode;

  let traces: ScopeTrace[];
  let unit = 'ms';
  if (diode) {
    const ts = linspace(0, 5 * tau, 101);
    traces = [
      { label: 'V_C (transistor)', color: '#8b5cf6', unit: 'V', points: [[-0.2 * tau * 1000, 0.1], [0, 0.1], ...ts.map((t) => [t * 1000, Vs + DIODE_VF * Math.min(1, Math.exp(-t / tau) * 20)] as [number, number])] },
      { label: 'i_L(t)', color: '#f59e0b', unit: 'A', points: [[-0.2 * tau * 1000, I0], ...ts.map((t) => [t * 1000, I0 * Math.exp(-t / tau)] as [number, number])] },
    ];
  } else {
    const w0 = 1 / Math.sqrt(L * C);
    const alpha = R / (2 * L);
    const T0 = (2 * Math.PI) / w0;
    const ts = linspace(0, 6 * T0, 241);
    unit = 'µs';
    traces = [
      {
        label: 'V_C (transistor)',
        color: '#f43f5e',
        unit: 'V',
        points: [[-0.5 * T0 * 1e6, 0.1], [0, 0.1], ...ts.map((t) => [t * 1e6, Vs + I0 * z0 * Math.exp(-alpha * t) * Math.sin(w0 * t)] as [number, number])],
      },
      { label: 'i_L(t)', color: '#f59e0b', unit: 'A', points: [[-0.5 * T0 * 1e6, I0], ...ts.map((t) => [t * 1e6, I0 * Math.exp(-alpha * t) * Math.cos(w0 * t)] as [number, number])] },
    ];
  }

  return {
    cards: [
      { label: bi('Courant bobine I₀', 'تيار الوشيعة I₀', 'Coil current I₀'), value: fmtA(I0), tone: 'amber' },
      { label: bi('Énergie à évacuer', 'الطاقة الواجب تصريفها', 'Energy to dump'), value: fmtJ(W), tone: 'emerald' },
      { label: bi('Pic sur le transistor', 'الذروة على الترانزستور', 'Peak on the transistor'), value: fmtV(vPeak), tone: diode ? 'emerald' : 'rose' },
      { label: bi('Retombée du relais (≈ 5τ)', 'تحرّر المرحّل (≈ 5τ)', 'Relay release (≈ 5τ)'), value: diode ? fmtS(5 * tau) : '≈ µs', tone: 'violet' },
    ],
    steps: [
      {
        label: bi('Courant établi dans la bobine', 'التيار المستقر في الوشيعة', 'Steady coil current'),
        formula: 'I₀ = V_s / R_bobine',
        substitution: `${Vs.toFixed(1)} V / ${fmtOhm(R)}`,
        result: fmtA(I0),
        tone: 'amber',
      },
      {
        label: bi('Énergie stockée', 'الطاقة المخزّنة', 'Stored energy'),
        formula: 'W = ½·L·I₀²',
        substitution: `0,5 × ${fmtH(L)} × (${fmtA(I0)})²`,
        result: fmtJ(W),
        tone: 'emerald',
      },
      diode
        ? {
            label: bi('Avec diode 1N4148/1N4007 : écrêtage', 'مع دايود 1N4148/1N4007: قصّ الجهد', 'With 1N4148/1N4007 diode: clamping'),
            formula: 'V_C,max = V_s + V_F',
            substitution: `${Vs.toFixed(1)} V + ${DIODE_VF} V`,
            result: fmtV(vPeak),
            tone: 'emerald',
          }
        : {
            label: bi('Sans diode : énergie → capacité parasite', 'دون دايود: الطاقة → السعة الطفيلية', 'No diode: energy → parasitic capacitance'),
            formula: '½·L·I₀² = ½·C·V² → V = I₀·√(L/C)',
            substitution: `${fmtA(I0)} × √(${fmtH(L)} / 100 pF) + V_s`,
            result: fmtV(vPeak),
            tone: 'rose',
          },
    ],
    summary: diode
      ? `Roue libre : i(t) ≈ I₀·e^(−t·R/L) (V_F négligée) circule dans la diode · V_C ≤ ${fmtV(vPeak)}`
      : `Sans diode : V_C,max ≈ ${fmtV(vPeak)} ≫ V_CE(max) d’un BC547 (45 V)`,
    status: diode
      ? bi(
          `La diode offre un chemin au courant de la bobine : la tension reste limitée à ${fmtV(vPeak)}.`,
          `يوفّر الدايود مساراً لتيار الوشيعة: يبقى الجهد محدوداً عند ${fmtV(vPeak)}.`,
          `The diode gives the coil current a path: the voltage stays limited to ${fmtV(vPeak)}.`
        )
      : bi(
          `Aucun chemin pour le courant : la bobine fait monter la tension jusqu’à ≈ ${fmtV(vPeak)} (modèle sans claquage).`,
          `لا مسار للتيار: ترفع الوشيعة الجهد حتى ≈ ${fmtV(vPeak)} (نموذج دون انهيار).`,
          `No path for the current: the coil drives the voltage up to ≈ ${fmtV(vPeak)} (model without breakdown).`
        ),
    warning: diode
      ? undefined
      : bi(
          `Surtension destructrice ! En réalité la jonction du transistor claque en avalanche bien avant. Ajoutez une diode en inverse sur la bobine.`,
          `جهد زائد مدمّر! في الواقع تنهار وصلة الترانزستور قبل ذلك بكثير. أضف دايوداً معكوساً على طرفي الوشيعة.`,
          `Destructive overvoltage! In reality the transistor junction avalanches well before. Add a reverse diode across the coil.`
        ),
    plot: {
      title: bi('Après la coupure du transistor (t = 0)', 'بعد قطع الترانزستور (t = 0)', 'After the transistor turns off (t = 0)'),
      xLabel: bi('Temps', 'الزمن', 'Time'),
      xUnit: unit,
      traces,
    },
    flow: clamp01(I0 / 0.1),
    pressure: diode ? -0.1 : -1,
    hot: diode ? 'none' : 'switch',
    labels: { Vs: `${Vs.toFixed(1)} V`, L: fmtH(L), R: fmtOhm(R), V: fmtV(vPeak) },
  };
}

/** Decodes an inductor SMD marking (value in µH, R = decimal point in µH, N = decimal point in nH). */
export function decodeInductorCode(code: string): number | null {
  const c = code.trim().toUpperCase();
  if (!c) return null;
  if (/^\d*R\d*$/.test(c) && c.length <= 4) {
    const v = parseFloat(c.replace('R', '.'));
    return Number.isFinite(v) ? v : null;
  }
  if (/^\d*N\d*$/.test(c) && c.length <= 4) {
    const v = parseFloat(c.replace('N', '.'));
    return Number.isFinite(v) ? v / 1000 : null;
  }
  if (/^\d{3}$/.test(c)) return parseInt(c.slice(0, 2), 10) * 10 ** parseInt(c[2], 10);
  return null;
}

// ---------------------------------------------------------------------------
// Report adapter for VoltageCalculationCard
// ---------------------------------------------------------------------------
export function buildInductorReport(sim: InductorSimReadout, lang: Lang): VoltageCalcReport {
  return {
    headerTitle: lang === 'fr' ? 'Calcul pas à pas' : lang === 'ar' ? 'الحساب خطوة بخطوة' : 'Step-by-step calculation',
    summaryEquation: sim.summary,
    steps: sim.steps.map((s) => ({
      label: s.label[lang],
      formula: s.formula,
      substitution: s.substitution,
      result: s.result,
      tone: (s.tone as string) === 'violet' ? 'sky' : s.tone,
    })),
  };
}
