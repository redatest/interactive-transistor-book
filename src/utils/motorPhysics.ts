// Modèles physiques de la filière « Moteurs électriques ».
// Grandeurs internes en unités SI (V, A, Ω, H, N·m, rad/s, W, s, Hz) ; vitesses affichées en min⁻¹ (tr/min).
//
//  - MCC : U = E + R·I, E = k·Ω, T_em = k·I, couple de pertes constant T_0 ;
//  - asynchrone : schéma équivalent monophasé complet (R1, X1, Xm, R2'/g, X2'), réactances ∝ f ;
//  - synchrone : modèle de Behn-Eschenburg (E, X_s), P = 3·V·E·sin δ / X_s ;
//  - pas à pas : couple de décrochage T(f) = T_maintien / √(1 + (ω_e·L/R_eff)²) ;
//  - BLDC : comme un MCC (K_v ↔ k) avec hélice T = k_p·Ω² et commutation 6 étapes ;
//  - hacheur : courant exact par morceaux d’exponentielles (diode de roue libre, conduction discontinue).
import { BiText, Lang } from '../types';
import { VoltageCalcReport } from './voltageCalculations';
import { fmtA, fmtOhm, fmtV, fmtW, InductorStep, ScopePlot, ScopeTrace } from './inductorPhysics';

export { fmtA, fmtOhm, fmtV, fmtW };

export const G = 9.81;
const TAU = 2 * Math.PI;

export type MotorTopology = 'principle' | 'classification' | 'dc' | 'induction' | 'synchronous' | 'stepper' | 'bldc' | 'efficiency' | 'drive' | 'application' | 'stage';
/** Étage de puissance d’un MCC : un interrupteur côté bas / côté haut, demi-pont, pont en H. */
export type MotorStage = 'low' | 'high' | 'half' | 'full';
export type BridgeCmd = 'fwd' | 'rev' | 'brake' | 'coast';
export type MotorKind = 'dc' | 'induction' | 'synchronous' | 'stepper' | 'bldc';

export interface MotorSimParams {
  chapterId: number;
  exampleId: string;
  topology: MotorTopology;
  plotMode: 'default' | 'alt';
  // principle (Laplace force)
  fieldT: number;
  coilCurrentA: number;
  lengthCm: number;
  radiusCm: number;
  turns: number;
  coils: number;
  commutator: boolean;
  angleDeg: number;
  // classification
  kind: MotorKind;
  // DC motor (also used by efficiency, drive/pwm, application/hoist)
  supplyV: number;
  armatureOhm: number;
  kVs: number; // V·s/rad = N·m/A
  loadNm: number;
  frictionNm: number;
  inertia: number; // kg·m²
  inductanceMH: number;
  // AC machines
  freqHz: number;
  polePairs: number;
  phaseV: number;
  r1: number;
  r2: number;
  x1: number;
  x2: number;
  xm: number;
  excitationV: number;
  xs: number;
  acFrictionNm: number;
  ironW: number;
  // stepper
  stepRateHz: number;
  stepsPerRev: number;
  microsteps: number;
  holdNm: number;
  stepCoilMH: number;
  stepCoilOhm: number;
  stepRatedA: number;
  stepDriveV: number;
  // BLDC
  kv: number;
  bldcOhm: number;
  noLoadA: number;
  propK: number; // N·m/(rad/s)²
  throttle: number; // 0..1
  // drive
  driveMode: 'pwm' | 'vf';
  duty: number;
  pwmHz: number;
  // power stage (low side / high side / half bridge / H-bridge)
  stage: MotorStage;
  bridgeCmd: BridgeCmd;
  rdsOnMohm: number;
  deadTimeNs: number;
  // application
  app: 'fan' | 'hoist';
  massKg: number;
  liftMs: number;
  drumCm: number;
  gear: number;
  gearEff: number;
}

export function createDefaultMotorParams(overrides: Partial<MotorSimParams> = {}): MotorSimParams {
  return {
    chapterId: 1,
    exampleId: '',
    topology: 'principle',
    plotMode: 'default',
    fieldT: 0.5,
    coilCurrentA: 2,
    lengthCm: 5,
    radiusCm: 1.5,
    turns: 50,
    coils: 1,
    commutator: true,
    angleDeg: 90,
    kind: 'dc',
    supplyV: 12,
    armatureOhm: 1.2,
    kVs: 0.025,
    loadNm: 0.05,
    frictionNm: 0.005,
    inertia: 2e-5,
    inductanceMH: 1,
    freqHz: 50,
    polePairs: 2,
    phaseV: 230,
    r1: 3.2,
    r2: 2.9,
    x1: 6,
    x2: 6,
    xm: 120,
    excitationV: 230,
    xs: 30,
    acFrictionNm: 0.25,
    ironW: 60,
    stepRateHz: 1000,
    stepsPerRev: 200,
    microsteps: 1,
    holdNm: 0.45,
    stepCoilMH: 2.8,
    stepCoilOhm: 1.5,
    stepRatedA: 1.7,
    stepDriveV: 24,
    kv: 920,
    bldcOhm: 0.1,
    noLoadA: 0.5,
    propK: 1.13e-7,
    throttle: 1,
    driveMode: 'pwm',
    duty: 0.5,
    pwmHz: 20000,
    stage: 'low',
    bridgeCmd: 'fwd',
    rdsOnMohm: 20,
    deadTimeNs: 200,
    app: 'fan',
    massKg: 200,
    liftMs: 0.5,
    drumCm: 10,
    gear: 20,
    gearEff: 0.85,
    ...overrides,
  };
}

// ---------------------------------------------------------------------------
// Formatting & helpers
// ---------------------------------------------------------------------------
function eng(value: number, unit: string, digits = 3): string {
  if (!Number.isFinite(value)) return `∞ ${unit}`;
  const a = Math.abs(value);
  if (a < 1e-9) return `0 ${unit}`;
  const prefixes: [number, string][] = [
    [1e6, 'M'],
    [1e3, 'k'],
    [1, ''],
    [1e-3, 'm'],
    [1e-6, 'µ'],
  ];
  for (const [f, p] of prefixes) {
    if (a >= f * 0.9995) {
      const v = value / f;
      const av = Math.abs(v);
      const dec = av >= 100 ? Math.max(0, digits - 3) : av >= 10 ? Math.max(0, digits - 2) : Math.max(0, digits - 1);
      return `${v.toFixed(dec)} ${p}${unit}`;
    }
  }
  return `${value.toExponential(2)} ${unit}`;
}
export const fmtNm = (t: number) => eng(t, 'N·m');
export const fmtRpm = (n: number) => `${Math.round(n)} min⁻¹`;
export const fmtPct = (x: number) => (Number.isFinite(x) ? `${(x * 100).toFixed(1)} %` : '—');
export const rpmOf = (w: number) => (w * 60) / TAU;
export const radsOf = (n: number) => (n * TAU) / 60;

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const linspace = (a: number, b: number, n: number) => Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1));
const f1 = (v: number) => v.toFixed(1);
const f2 = (v: number) => v.toFixed(2);
const f3 = (v: number) => v.toFixed(3);
const deg = (r: number) => (r * 180) / Math.PI;

function bisect(f: (x: number) => number, lo: number, hi: number, n = 80): number {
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

interface Cx {
  re: number;
  im: number;
}
const cx = (re: number, im = 0): Cx => ({ re, im });
const cAdd = (a: Cx, b: Cx): Cx => cx(a.re + b.re, a.im + b.im);
const cSub = (a: Cx, b: Cx): Cx => cx(a.re - b.re, a.im - b.im);
const cMul = (a: Cx, b: Cx): Cx => cx(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
const cDiv = (a: Cx, b: Cx): Cx => {
  const d = b.re * b.re + b.im * b.im;
  return cx((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d);
};
const cAbs = (a: Cx) => Math.hypot(a.re, a.im);
const cArg = (a: Cx) => Math.atan2(a.im, a.re);

// ---------------------------------------------------------------------------
// Output types
// ---------------------------------------------------------------------------
export interface MotorCard {
  label: BiText;
  value: string;
  valueBi?: BiText;
  tone: 'orange' | 'amber' | 'sky' | 'emerald' | 'rose' | 'stone';
}

export interface MotorSimReadout {
  cards: MotorCard[];
  steps: InductorStep[];
  summary: string;
  status: BiText;
  warning?: BiText;
  plot: ScopePlot;
  /** Rotor speed in min⁻¹ (signed), drives the rotor animation. */
  speedRpm: number;
  /** 0..1 current level (wire animation). */
  flow: number;
  /** 0..1 load torque relative to the available maximum. */
  load: number;
  /** 0..1 efficiency (NaN when not modelled). */
  efficiency: number;
  /** Static rotor angle (deg) for drawings that need it. */
  rotorDeg: number;
  /** Load angle δ (deg) for the synchronous machine. */
  deltaDeg?: number;
  stalled: boolean;
  labels: Record<string, string>;
}

const card = (label: BiText, value: string, tone: MotorCard['tone'], valueBi?: BiText): MotorCard => ({ label, value, tone, valueBi });
const step = (label: BiText, formula: string, substitution: string, result: string, tone?: InductorStep['tone']): InductorStep => ({ label, formula, substitution, result, tone });

const L = {
  speed: bi('Vitesse n', 'السرعة n', 'Speed n'),
  torque: bi('Couple T', 'العزم T', 'Torque T'),
  current: bi('Courant I', 'التيار I', 'Current I'),
  pin: bi('Puissance absorbée', 'القدرة الممتصّة', 'Input power'),
  pout: bi('Puissance utile', 'القدرة النافعة', 'Output power'),
  eff: bi('Rendement η', 'المردود η', 'Efficiency η'),
  emf: bi('F.c.é.m. E', 'القوة ض.ك.ع E', 'Back-EMF E'),
  slip: bi('Glissement g', 'الانزلاق g', 'Slip s'),
  ns: bi('Vitesse de synchronisme', 'سرعة التزامن', 'Synchronous speed'),
};

// ---------------------------------------------------------------------------
// 1. Principle: Laplace force & torque on a coil
// ---------------------------------------------------------------------------
/** Torque on N commutated coils (only the best-placed coil is fed). */
export function coilTorque(tMax: number, thetaRad: number, coils: number, commutator: boolean): number {
  if (!commutator) return tMax * Math.sin(thetaRad);
  let best = 0;
  for (let k = 0; k < coils; k++) best = Math.max(best, Math.abs(Math.sin(thetaRad + (k * Math.PI) / coils)));
  return tMax * best;
}

function simPrinciple(p: MotorSimParams): MotorSimReadout {
  const Lm = p.lengthCm / 100;
  const r = p.radiusCm / 100;
  const F = p.turns * p.fieldT * p.coilCurrentA * Lm; // force on one side
  const tMax = 2 * F * r; // N·B·I·A with A = L·2r
  const th = (p.angleDeg * Math.PI) / 180;
  const t = coilTorque(tMax, th, Math.max(1, Math.round(p.coils)), p.commutator);
  const pts = linspace(0, 360, 181);
  const avg = pts.reduce((s, a) => s + coilTorque(tMax, (a * Math.PI) / 180, Math.round(p.coils), p.commutator), 0) / pts.length;
  const ripple = p.commutator ? (tMax - Math.min(...pts.map((a) => coilTorque(tMax, (a * Math.PI) / 180, Math.round(p.coils), true)))) / tMax : 2;
  const traces: ScopeTrace[] = [
    { label: p.commutator ? `T(θ), ${Math.round(p.coils)} × coil` : 'T(θ)', color: '#fb923c', unit: 'mN·m', points: pts.map((a) => [a, 1000 * coilTorque(tMax, (a * Math.PI) / 180, Math.round(p.coils), p.commutator)]) },
    { label: 'N·B·I·A·sin θ', color: '#64748b', unit: 'mN·m', dashed: true, points: pts.map((a) => [a, 1000 * tMax * Math.sin((a * Math.PI) / 180)]) },
  ];
  return {
    cards: [
      card(bi('Force sur un côté F', 'القوة على ضلع F', 'Force on one side F'), eng(F, 'N'), 'orange'),
      card(bi('Couple maximal', 'العزم الأقصى', 'Peak torque'), fmtNm(tMax), 'amber'),
      card(bi('Couple à θ', 'العزم عند θ', 'Torque at θ'), fmtNm(t), t >= 0 ? 'emerald' : 'rose'),
      card(bi('Couple moyen', 'العزم المتوسّط', 'Mean torque'), fmtNm(avg), 'sky'),
    ],
    steps: [
      step(bi('Force de Laplace (N spires)', 'قوة لابلاس (N لفة)', 'Laplace force (N turns)'), 'F = N·B·I·L', `${p.turns} × ${p.fieldT} × ${p.coilCurrentA} × ${f3(Lm)}`, eng(F, 'N'), 'amber'),
      step(bi('Couple maximal', 'العزم الأقصى', 'Peak torque'), 'T_max = 2·F·r = N·B·I·A', `2 × ${f3(F)} × ${f3(r)}`, fmtNm(tMax), 'sky'),
      step(bi('Couple à l’angle θ', 'العزم عند الزاوية θ', 'Torque at angle θ'), !p.commutator ? 'T = T_max·sin θ' : Math.round(p.coils) > 1 ? 'T = T_max·max_k |sin(θ + k·π/N)|' : 'T = T_max·|sin θ|', `${f3(tMax)} × ${Math.round(p.coils) > 1 ? `max |sin(${p.angleDeg}° + k·${Math.round(180 / Math.round(p.coils))}°)|` : `|sin ${p.angleDeg}°|`}`, fmtNm(t), 'emerald'),
    ],
    summary: `T = N·B·I·A·sin θ = ${fmtNm(t)}`,
    status: p.commutator
      ? bi(
          `Le collecteur inverse le courant tous les demi-tours : le couple reste de même signe. Ondulation ${(ripple * 100).toFixed(0)} % avec ${Math.round(p.coils)} bobine(s).`,
          `يعكس المبدّل التيار كل نصف دورة: يبقى العزم بالإشارة نفسها. التموّج ${(ripple * 100).toFixed(0)} % مع ${Math.round(p.coils)} وشيعة.`,
          `The commutator reverses the current every half-turn: the torque keeps the same sign. Ripple ${(ripple * 100).toFixed(0)} % with ${Math.round(p.coils)} coil(s).`
        )
      : bi(
          'Sans collecteur, le couple change de signe à chaque demi-tour : la bobine oscille autour de θ = 0 au lieu de tourner.',
          'بدون مبدّل يغيّر العزم إشارته كل نصف دورة: تتأرجح الوشيعة حول θ = 0 بدل الدوران.',
          'Without a commutator, the torque changes sign every half-turn: the coil rocks around θ = 0 instead of turning.'
        ),
    plot: { title: bi('Couple en fonction de l’angle du rotor', 'العزم بدلالة زاوية الدوّار', 'Torque versus rotor angle'), xLabel: bi('Angle θ', 'الزاوية θ', 'Angle θ'), xUnit: '°', traces, markerX: p.angleDeg },
    speedRpm: p.commutator ? 60 + 240 * clamp01(avg / 0.05) : 0,
    flow: clamp01(p.coilCurrentA / 5),
    load: 0,
    efficiency: NaN,
    rotorDeg: p.angleDeg,
    stalled: !p.commutator,
    labels: { B: `B = ${p.fieldT} T`, I: `I = ${p.coilCurrentA} A`, F: eng(F, 'N'), N: `N = ${p.turns}` },
  };
}

// ---------------------------------------------------------------------------
// 2. Classification: normalised torque-speed curves
// ---------------------------------------------------------------------------
export const KIND_INFO: Record<MotorKind, { name: BiText; supply: BiText; speed: BiText; brushes: BiText; eff: string; use: BiText; color: string }> = {
  dc: {
    name: bi('Courant continu (MCC)', 'تيار مستمر', 'DC (brushed)'),
    supply: bi('Continu', 'مستمر', 'DC'),
    speed: bi('n ∝ U', 'n ∝ U', 'n ∝ U'),
    brushes: bi('Balais + collecteur', 'فرش + مبدّل', 'Brushes + commutator'),
    eff: '50–85 %',
    use: bi('Jouets, essuie-glaces, outils', 'ألعاب، ماسحات، أدوات', 'Toys, wipers, tools'),
    color: '#fb923c',
  },
  induction: {
    name: bi('Asynchrone (induction)', 'لاتزامني (تحريضي)', 'Induction (asynchronous)'),
    supply: bi('Alternatif tri/mono', 'متناوب ثلاثي/أحادي', 'AC three/single-phase'),
    speed: bi('n légèrement < n_s', 'n أقل قليلاً من n_s', 'n slightly < n_s'),
    brushes: bi('Aucun (cage)', 'لا شيء (قفص)', 'None (cage)'),
    eff: '75–96 %',
    use: bi('Pompes, ventilateurs, convoyeurs', 'مضخّات، مراوح، ناقلات', 'Pumps, fans, conveyors'),
    color: '#38bdf8',
  },
  synchronous: {
    name: bi('Synchrone', 'تزامني', 'Synchronous'),
    supply: bi('Alternatif + excitation', 'متناوب + تهييج', 'AC + excitation'),
    speed: bi('n = n_s exactement', 'n = n_s تماماً', 'n = n_s exactly'),
    brushes: bi('Aucun (aimants) ou bagues', 'لا شيء (مغانط) أو حلقات', 'None (magnets) or slip rings'),
    eff: '90–98 %',
    use: bi('Horloges, TGV, alternateurs', 'الساعات، القطارات، المولّدات', 'Clocks, trains, alternators'),
    color: '#a78bfa',
  },
  stepper: {
    name: bi('Pas à pas', 'خطوي', 'Stepper'),
    supply: bi('Impulsions (driver)', 'نبضات (مشغّل)', 'Pulses (driver)'),
    speed: bi('n ∝ f_pas', 'n ∝ f_خطوة', 'n ∝ f_step'),
    brushes: bi('Aucun', 'لا شيء', 'None'),
    eff: '30–70 %',
    use: bi('Imprimantes 3D, CNC', 'طابعات ثلاثية الأبعاد، CNC', '3D printers, CNC'),
    color: '#34d399',
  },
  bldc: {
    name: bi('Brushless (BLDC)', 'بدون فرش (BLDC)', 'Brushless (BLDC)'),
    supply: bi('Continu + onduleur', 'مستمر + عاكس', 'DC + inverter'),
    speed: bi('n ≈ K_v·U', 'n ≈ K_v·U', 'n ≈ K_v·U'),
    brushes: bi('Aucun (commutation électronique)', 'لا شيء (تبديل إلكتروني)', 'None (electronic commutation)'),
    eff: '80–95 %',
    use: bi('Drones, ventilateurs PC, VE', 'طائرات مسيّرة، مراوح الحاسوب، سيارات', 'Drones, PC fans, EVs'),
    color: '#f472b6',
  },
};

const SPEED_LAW: Record<MotorKind, string> = {
  dc: 'n = 60·(U − R·I)/(2π·k)',
  induction: 'n = (1 − g)·60·f/p',
  synchronous: 'n = 60·f/p',
  stepper: 'n = 60·f_pas/N_pas',
  bldc: 'n ≈ K_v·U',
};

function normCurve(kind: MotorKind): [number, number][] {
  const xs = linspace(0, 1.5, 151);
  switch (kind) {
    case 'dc':
    case 'bldc': {
      const n0 = kind === 'dc' ? 1.15 : 1.1;
      const ts = kind === 'dc' ? 6 : 8;
      return xs.filter((x) => x <= n0).map((x) => [x, ts * (1 - x / n0)]);
    }
    case 'induction': {
      // Kloss formula, s_k = 0.2, T_k = 2.8 T_N, n_s = 1.033 n_N
      const ns = 1.033;
      return xs
        .filter((x) => x <= ns)
        .map((x) => {
          const s = Math.max(1e-6, 1 - x / ns);
          return [x, (2 * 2.8) / (s / 0.2 + 0.2 / s)];
        });
    }
    case 'synchronous':
      return [
        [1, 0],
        [1, 2],
      ];
    case 'stepper':
      return xs.map((x) => [x, 2.2 / Math.sqrt(1 + (x / 0.7) ** 2)]);
  }
}

function simClassification(p: MotorSimParams): MotorSimReadout {
  const k = p.kind;
  const info = KIND_INFO[k];
  const kinds: MotorKind[] = ['dc', 'induction', 'synchronous', 'stepper', 'bldc'];
  const traces: ScopeTrace[] = kinds.map((kk) => ({ label: KIND_INFO[kk].name.en, color: KIND_INFO[kk].color, unit: '× T_N', dashed: kk !== k, points: normCurve(kk) }));
  traces.sort((a, b) => Number(!!a.dashed) - Number(!!b.dashed));
  return {
    cards: [
      card(bi('Alimentation', 'التغذية', 'Supply'), '', 'orange', info.supply),
      card(bi('Vitesse', 'السرعة', 'Speed'), '', 'sky', info.speed),
      card(bi('Commutation', 'التبديل', 'Commutation'), '', 'amber', info.brushes),
      card(bi('Rendement typique', 'المردود النموذجي', 'Typical efficiency'), info.eff, 'emerald'),
    ],
    steps: [
      step(bi('Loi de vitesse', 'قانون السرعة', 'Speed law'), SPEED_LAW[k], '—', info.speed.en, 'sky'),
      step(bi('Rendement typique', 'المردود النموذجي', 'Typical efficiency'), 'η = P_u / P_a', '—', info.eff, 'emerald'),
    ],
    summary: SPEED_LAW[k],
    status: info.use,
    plot: {
      title: bi('Caractéristiques couple-vitesse normalisées', 'مميّزات العزم-السرعة المعيارية', 'Normalised torque-speed curves'),
      xLabel: bi('Vitesse n / n_N', 'السرعة n / n_N', 'Speed n / n_N'),
      xUnit: '× n_N',
      traces,
      markerX: k === 'synchronous' ? 1 : undefined,
    },
    speedRpm: k === 'synchronous' ? 1500 : k === 'stepper' ? 300 : k === 'induction' ? 1450 : 2500,
    flow: 0.5,
    load: 0.4,
    efficiency: NaN,
    rotorDeg: 0,
    stalled: false,
    labels: { kind: info.name.en },
  };
}

// ---------------------------------------------------------------------------
// 3 & 8. Brushed DC motor
// ---------------------------------------------------------------------------
export interface DcPoint {
  i: number;
  w: number;
  e: number;
  pin: number;
  pout: number;
  eff: number;
  stalled: boolean;
}

/** Steady state of a DC motor fed by U with load torque TL (constant) and loss torque T0. */
export function dcSteady(u: number, r: number, k: number, tl: number, t0: number): DcPoint {
  const iStall = u / r;
  let i = (tl + t0) / k;
  let stalled = false;
  if (i >= iStall) {
    i = iStall;
    stalled = true;
  }
  const w = Math.max(0, (u - r * i) / k);
  const pin = u * i;
  const pout = tl * w;
  return { i, w, e: k * w, pin, pout, eff: pin > 0 ? pout / pin : 0, stalled };
}

/** Current at maximum efficiency (constant loss torque): I = √(I0·I_stall). */
export const dcMaxEffCurrent = (u: number, r: number, k: number, t0: number) => Math.sqrt((t0 / k) * (u / r));

/** Start-up transient (Euler, dt = 20 µs). */
export function dcStartup(p: MotorSimParams, tEnd: number, n = 160) {
  const { supplyV: u, armatureOhm: r, kVs: k, loadNm: tl, frictionNm: t0, inertia: J } = p;
  const Lh = Math.max(1e-5, p.inductanceMH / 1000);
  const dt = Math.min(2e-5, Lh / r / 20, tEnd / 2000);
  let i = 0;
  let w = 0;
  let iPeak = 0;
  const out: { t: number; i: number; w: number }[] = [];
  const every = Math.max(1, Math.floor(tEnd / dt / n));
  let kk = 0;
  for (let t = 0; t <= tEnd; t += dt, kk++) {
    if (kk % every === 0) out.push({ t, i, w });
    const di = (u - r * i - k * w) / Lh;
    const tem = k * i;
    let dw = 0;
    if (w > 0 || tem > tl + t0) dw = (tem - tl - t0) / J;
    i += di * dt;
    w = Math.max(0, w + dw * dt);
    iPeak = Math.max(iPeak, i);
  }
  return { out, iPeak };
}

function simDc(p: MotorSimParams): MotorSimReadout {
  const { supplyV: u, armatureOhm: r, kVs: k, loadNm: tl, frictionNm: t0 } = p;
  const s = dcSteady(u, r, k, tl, t0);
  const iStall = u / r;
  const tStall = k * iStall - t0;
  const w0 = (u - (r * t0) / k) / k;
  const n0 = rpmOf(w0);
  const tauM = (p.inertia * r) / (k * k);
  let plot: ScopePlot;
  if (p.plotMode === 'alt') {
    const tEnd = Math.max(5 * tauM, 0.01);
    const sim = dcStartup(p, tEnd);
    plot = {
      title: bi('Démarrage : vitesse et courant', 'الإقلاع: السرعة والتيار', 'Start-up: speed and current'),
      xLabel: bi('Temps t', 'الزمن t', 'Time t'),
      xUnit: 'ms',
      traces: [
        { label: 'n(t)', color: '#fb923c', unit: 'min⁻¹', points: sim.out.map((o) => [o.t * 1000, rpmOf(o.w)]) },
        { label: 'i(t)', color: '#38bdf8', unit: 'A', points: sim.out.map((o) => [o.t * 1000, o.i]) },
      ],
      markerX: tauM * 1000,
    };
  } else {
    const ts = linspace(0, Math.max(tStall, 0), 60);
    plot = {
      title: bi('Caractéristique mécanique n(T) et courant', 'المميّزة الميكانيكية n(T) والتيار', 'Mechanical characteristic n(T) and current'),
      xLabel: bi('Couple de charge T', 'عزم الحمل T', 'Load torque T'),
      xUnit: 'mN·m',
      traces: [
        { label: 'n(T)', color: '#fb923c', unit: 'min⁻¹', points: ts.map((t) => [t * 1000, rpmOf(dcSteady(u, r, k, t, t0).w)]) },
        { label: 'I(T)', color: '#38bdf8', unit: 'A', points: ts.map((t) => [t * 1000, dcSteady(u, r, k, t, t0).i]) },
      ],
      markerX: tl * 1000,
      markerY: rpmOf(s.w),
    };
  }
  return {
    cards: [
      card(L.speed, fmtRpm(rpmOf(s.w)), 'orange'),
      card(L.current, fmtA(s.i), 'sky'),
      card(L.emf, fmtV(s.e), 'amber'),
      card(L.eff, fmtPct(s.eff), 'emerald'),
      card(bi('Courant de démarrage', 'تيار الإقلاع', 'Starting current'), fmtA(iStall), 'rose'),
      card(bi('Couple de démarrage', 'عزم الإقلاع', 'Starting torque'), fmtNm(tStall), 'rose'),
      card(bi('Vitesse à vide n₀', 'السرعة على الفراغ n₀', 'No-load speed n₀'), fmtRpm(n0), 'stone'),
      card(L.pout, fmtW(s.pout), 'emerald'),
    ],
    steps: [
      step(bi('Couple → courant', 'العزم ← التيار', 'Torque → current'), 'I = (T_L + T_0)/k', `(${f3(tl)} + ${f3(t0)}) / ${k}`, fmtA(s.i), 'sky'),
      step(bi('Loi des mailles de l’induit', 'قانون الحلقة للمتحرّض', 'Armature loop'), 'E = U − R·I', `${u} − ${r} × ${f2(s.i)}`, fmtV(s.e), 'amber'),
      step(bi('Vitesse', 'السرعة', 'Speed'), 'Ω = E/k ; n = 60·Ω/2π', `${f2(s.e)} / ${k}`, `${f1(s.w)} rad/s = ${fmtRpm(rpmOf(s.w))}`, 'emerald'),
      step(bi('Bilan de puissance', 'حصيلة القدرة', 'Power balance'), 'η = T_L·Ω / (U·I)', `${f3(tl)} × ${f1(s.w)} / (${u} × ${f2(s.i)})`, fmtPct(s.eff), 'emerald'),
      step(bi('Démarrage (Ω = 0, E = 0)', 'الإقلاع (Ω = 0، E = 0)', 'Start (Ω = 0, E = 0)'), 'I_d = U/R', `${u} / ${r}`, fmtA(iStall), 'rose'),
    ],
    summary: `U = E + R·I → n = ${fmtRpm(rpmOf(s.w))}, I = ${fmtA(s.i)}`,
    status: s.stalled
      ? bi('Moteur calé : le couple de charge dépasse le couple de démarrage.', 'المحرّك متوقّف: عزم الحمل يتجاوز عزم الإقلاع.', 'Motor stalled: the load torque exceeds the starting torque.')
      : bi(
          `La f.c.é.m. E = ${f2(s.e)} V s’oppose à U : seule la différence ${f2(u - s.e)} V fait circuler le courant dans R. Constante de temps mécanique τ = J·R/k² = ${f1(tauM * 1000)} ms.`,
          `القوة ض.ك.ع E = ${f2(s.e)} V تعاكس U: الفرق ${f2(u - s.e)} V وحده يمرّر التيار في R. الثابت الزمني الميكانيكي τ = J·R/k² = ${f1(tauM * 1000)} ms.`,
          `The back-EMF E = ${f2(s.e)} V opposes U: only the difference ${f2(u - s.e)} V drives current through R. Mechanical time constant τ = J·R/k² = ${f1(tauM * 1000)} ms.`
        ),
    warning: s.stalled ? bi(`Courant de calage ${fmtA(iStall)} : l’induit chauffe en R·I² = ${fmtW(r * iStall * iStall)}.`, `تيار التوقّف ${fmtA(iStall)}: يسخن المتحرّض بـ R·I² = ${fmtW(r * iStall * iStall)}.`, `Stall current ${fmtA(iStall)}: the armature heats by R·I² = ${fmtW(r * iStall * iStall)}.`) : undefined,
    plot,
    speedRpm: rpmOf(s.w),
    flow: clamp01(s.i / iStall),
    load: clamp01(tl / Math.max(tStall, 1e-9)),
    efficiency: s.eff,
    rotorDeg: 0,
    stalled: s.stalled,
    labels: { U: `${u} V`, R: fmtOhm(r), E: fmtV(s.e), I: fmtA(s.i), n: fmtRpm(rpmOf(s.w)), T: fmtNm(tl) },
  };
}

function simEfficiency(p: MotorSimParams): MotorSimReadout {
  const { supplyV: u, armatureOhm: r, kVs: k, loadNm: tl, frictionNm: t0 } = p;
  const s = dcSteady(u, r, k, tl, t0);
  const iStall = u / r;
  const tStall = k * iStall - t0;
  const iBest = dcMaxEffCurrent(u, r, k, t0);
  const tBest = k * iBest - t0;
  const best = dcSteady(u, r, k, tBest, t0);
  const iPmax = (u / r + t0 / k) / 2;
  const tPmax = k * iPmax - t0;
  const pmax = dcSteady(u, r, k, tPmax, t0);
  const pj = r * s.i * s.i;
  const pf = t0 * s.w;
  const ts = linspace(0, tStall, 80);
  const pts = ts.map((t) => ({ t, ...dcSteady(u, r, k, t, t0) }));
  const plot: ScopePlot =
    p.plotMode === 'alt'
      ? {
          title: bi('Vitesse et courant en fonction du couple', 'السرعة والتيار بدلالة العزم', 'Speed and current versus torque'),
          xLabel: bi('Couple utile T', 'العزم النافع T', 'Output torque T'),
          xUnit: 'mN·m',
          traces: [
            { label: 'n', color: '#fb923c', unit: 'min⁻¹', points: pts.map((o) => [o.t * 1000, rpmOf(o.w)]) },
            { label: 'I', color: '#38bdf8', unit: 'A', points: pts.map((o) => [o.t * 1000, o.i]) },
          ],
          markerX: tl * 1000,
        }
      : {
          title: bi('Rendement et puissance utile', 'المردود والقدرة النافعة', 'Efficiency and output power'),
          xLabel: bi('Couple utile T', 'العزم النافع T', 'Output torque T'),
          xUnit: 'mN·m',
          traces: [
            { label: 'η', color: '#34d399', unit: '%', points: pts.map((o) => [o.t * 1000, o.eff * 100]) },
            { label: 'P_u', color: '#fb923c', unit: 'W', points: pts.map((o) => [o.t * 1000, o.pout]) },
          ],
          markerX: tl * 1000,
          markerY: s.eff * 100,
        };
  return {
    cards: [
      card(L.pin, fmtW(s.pin), 'sky'),
      card(L.pout, fmtW(s.pout), 'orange'),
      card(L.eff, fmtPct(s.eff), 'emerald'),
      card(bi('Pertes Joule R·I²', 'ضياع جول R·I²', 'Copper loss R·I²'), fmtW(pj), 'rose'),
      card(bi('Pertes mécaniques T₀·Ω', 'الضياع الميكانيكي T₀·Ω', 'Friction loss T₀·Ω'), fmtW(pf), 'amber'),
      card(bi('η max (à T)', 'η القصوى (عند T)', 'Max η (at T)'), `${fmtPct(best.eff)} · ${fmtNm(tBest)}`, 'emerald'),
      card(bi('P_u max (à T)', 'P_u القصوى (عند T)', 'Max P_out (at T)'), `${fmtW(pmax.pout)} · ${fmtNm(tPmax)}`, 'orange'),
      card(L.speed, fmtRpm(rpmOf(s.w)), 'stone'),
    ],
    steps: [
      step(bi('Puissance absorbée', 'القدرة الممتصّة', 'Input power'), 'P_a = U·I', `${u} × ${f2(s.i)}`, fmtW(s.pin), 'sky'),
      step(bi('Puissance utile', 'القدرة النافعة', 'Output power'), 'P_u = T·Ω', `${f3(tl)} × ${f1(s.w)}`, fmtW(s.pout), 'amber'),
      step(bi('Bilan des pertes', 'حصيلة الضياع', 'Loss balance'), 'P_a = P_u + R·I² + T₀·Ω', `${f2(s.pout)} + ${f2(pj)} + ${f2(pf)}`, fmtW(s.pout + pj + pf), 'rose'),
      step(bi('Rendement', 'المردود', 'Efficiency'), 'η = P_u / P_a', `${f2(s.pout)} / ${f2(s.pin)}`, fmtPct(s.eff), 'emerald'),
      step(bi('Rendement maximal', 'المردود الأقصى', 'Peak efficiency'), 'I_ηmax = √(I₀·I_d)', `√(${f3(t0 / k)} × ${f2(iStall)})`, `${fmtA(iBest)} → ${fmtPct(best.eff)}`, 'emerald'),
    ],
    summary: `η = T·Ω/(U·I) = ${fmtPct(s.eff)}`,
    status: bi(
      `Rendement maximal ${fmtPct(best.eff)} à ${fmtNm(tBest)} (faible charge) ; puissance maximale ${fmtW(pmax.pout)} vers la moitié du couple de démarrage, avec un rendement de ${fmtPct(pmax.eff)} seulement.`,
      `المردود الأقصى ${fmtPct(best.eff)} عند ${fmtNm(tBest)} (حمل خفيف)؛ والقدرة القصوى ${fmtW(pmax.pout)} قرب نصف عزم الإقلاع بمردود ${fmtPct(pmax.eff)} فقط.`,
      `Peak efficiency ${fmtPct(best.eff)} at ${fmtNm(tBest)} (light load); maximum power ${fmtW(pmax.pout)} near half the starting torque, at only ${fmtPct(pmax.eff)} efficiency.`
    ),
    warning: s.stalled ? bi('Moteur calé : toute la puissance part en chaleur.', 'المحرّك متوقّف: كل القدرة تتحوّل إلى حرارة.', 'Motor stalled: all the power turns into heat.') : undefined,
    plot,
    speedRpm: rpmOf(s.w),
    flow: clamp01(s.i / iStall),
    load: clamp01(tl / tStall),
    efficiency: s.eff,
    rotorDeg: 0,
    stalled: s.stalled,
    labels: { U: `${u} V`, R: fmtOhm(r), E: fmtV(s.e), I: fmtA(s.i), n: fmtRpm(rpmOf(s.w)), T: fmtNm(tl), Pin: fmtW(s.pin), Pout: fmtW(s.pout), Pj: fmtW(pj), Pf: fmtW(pf) },
  };
}

// ---------------------------------------------------------------------------
// 4. Induction motor (per-phase equivalent circuit, star connection)
// ---------------------------------------------------------------------------
export interface InductionModel {
  /** Iron losses (W, added to the input) and friction torque (N·m, subtracted from the shaft). */
  pFe?: number;
  tf?: number;
  v: number; // phase voltage (V rms)
  f: number;
  p: number; // pole pairs
  r1: number;
  r2: number;
  x1: number; // at 50 Hz
  x2: number;
  xm: number;
}

export interface InductionPoint {
  s: number;
  /** Shaft torque (after friction). */
  torque: number;
  /** Electromagnetic torque. */
  tem: number;
  i1: number;
  pf: number;
  pin: number;
  pmech: number;
  eff: number;
  n: number;
  ns: number;
}

export const syncRpm = (f: number, p: number) => (60 * f) / p;

export function inductionAt(m: InductionModel, s: number): InductionPoint {
  const sc = m.f / 50;
  const ss = Math.max(1e-7, s);
  const z2 = cx(m.r2 / ss, m.x2 * sc);
  const zm = cx(0, m.xm * sc);
  const zp = cDiv(cMul(zm, z2), cAdd(zm, z2));
  const z = cAdd(cx(m.r1, m.x1 * sc), zp);
  const i1 = cDiv(cx(m.v), z);
  const i2 = cMul(i1, cDiv(zm, cAdd(zm, z2)));
  const ws = (TAU * m.f) / m.p;
  const pag = 3 * cAbs(i2) ** 2 * (m.r2 / ss);
  const tem = pag / ws;
  const sc2 = m.f / 50;
  const tf = (m.tf ?? 0) * Math.min(1, sc2);
  const pFe = (m.pFe ?? 0) * sc2 ** 1.5;
  const torque = Math.max(0, tem - tf); // shaft torque
  const ns = syncRpm(m.f, m.p);
  const w = radsOf((1 - ss) * ns);
  const pmech = torque * w;
  const pf = Math.cos(cArg(z));
  const pin = 3 * m.v * cAbs(i1) * pf + pFe;
  return { s: ss, torque, tem, i1: cAbs(i1), pf, pin, pmech, eff: pin > 0 ? pmech / pin : 0, n: (1 - ss) * ns, ns };
}

/** Breakdown slip and torque (dense log scan + refinement). */
export function inductionBreakdown(m: InductionModel): { s: number; t: number } {
  let best = { s: 1, t: inductionAt(m, 1).torque };
  for (let e = -4; e <= 0; e += 0.01) {
    const s = 10 ** e;
    const t = inductionAt(m, s).torque;
    if (t > best.t) best = { s, t };
  }
  let lo = best.s / 1.03;
  let hi = Math.min(1, best.s * 1.03);
  for (let k = 0; k < 50; k++) {
    const a = lo + (hi - lo) / 3;
    const b = hi - (hi - lo) / 3;
    if (inductionAt(m, a).torque < inductionAt(m, b).torque) lo = a;
    else hi = b;
  }
  const s = (lo + hi) / 2;
  return { s, t: inductionAt(m, s).torque };
}

/** Operating point for a load torque law TL(n) on the stable branch, or null (stall). */
export function inductionOperating(m: InductionModel, load: (n: number) => number): InductionPoint | null {
  const bd = inductionBreakdown(m);
  const ns = syncRpm(m.f, m.p);
  const g = (s: number) => inductionAt(m, s).torque - load((1 - s) * ns);
  if (g(bd.s) < 0) return null;
  const s = bisect(g, 1e-7, bd.s, 70);
  return inductionAt(m, s);
}

export const inductionModelOf = (p: MotorSimParams, f = p.freqHz, v = p.phaseV): InductionModel => ({ v, f, p: p.polePairs, r1: p.r1, r2: p.r2, x1: p.x1, x2: p.x2, xm: p.xm, pFe: p.ironW, tf: p.acFrictionNm });

/** V/f law: constant flux below 50 Hz, constant voltage above. */
export const vfVoltage = (vn: number, f: number) => vn * Math.min(f, 50) / 50;

function torqueCurve(m: InductionModel, n = 90): [number, number][] {
  const ns = syncRpm(m.f, m.p);
  return linspace(0, 0.9995, n).map((x) => {
    const s = 1 - x;
    return [x * ns, inductionAt(m, s).torque];
  });
}

function simInduction(p: MotorSimParams): MotorSimReadout {
  const m = inductionModelOf(p);
  const op = inductionOperating(m, () => p.loadNm);
  const bd = inductionBreakdown(m);
  const start = inductionAt(m, 1);
  const ns = syncRpm(m.f, m.p);
  const pt = op ?? start;
  const fr = pt.s * m.f;
  const curve = torqueCurve(m);
  const plot: ScopePlot =
    p.plotMode === 'alt'
      ? {
          title: bi('Courant statorique et facteur de puissance', 'تيار الساكن ومعامل القدرة', 'Stator current and power factor'),
          xLabel: bi('Vitesse n', 'السرعة n', 'Speed n'),
          xUnit: 'min⁻¹',
          traces: [
            { label: 'I₁', color: '#38bdf8', unit: 'A', points: linspace(0, 0.9995, 90).map((x) => [x * ns, inductionAt(m, 1 - x).i1]) },
            { label: 'cos φ', color: '#34d399', unit: 'cos φ', points: linspace(0, 0.9995, 90).map((x) => [x * ns, inductionAt(m, 1 - x).pf]) },
          ],
          markerX: pt.n,
        }
      : {
          title: bi('Couple moteur T(n) et couple de charge', 'عزم المحرّك T(n) وعزم الحمل', 'Motor torque T(n) and load torque'),
          xLabel: bi('Vitesse n', 'السرعة n', 'Speed n'),
          xUnit: 'min⁻¹',
          traces: [
            { label: 'T_moteur', color: '#38bdf8', unit: 'N·m', points: curve },
            { label: 'T_charge', color: '#fb923c', unit: 'N·m', dashed: true, points: [
              [0, p.loadNm],
              [ns, p.loadNm],
            ] },
          ],
          markerX: pt.n,
          markerY: op ? op.torque : start.torque,
        };
  return {
    cards: [
      card(L.ns, fmtRpm(ns), 'stone'),
      card(L.speed, fmtRpm(pt.n), 'orange'),
      card(L.slip, fmtPct(pt.s), 'amber'),
      card(bi('Courant de ligne I', 'تيار الخطّ I', 'Line current I'), fmtA(pt.i1), 'sky'),
      card(bi('Facteur de puissance', 'معامل القدرة', 'Power factor'), `cos φ = ${f2(pt.pf)}`, 'sky'),
      card(L.eff, fmtPct(pt.eff), 'emerald'),
      card(bi('Couple maximal T_max', 'العزم الأقصى T_max', 'Breakdown torque'), fmtNm(bd.t), 'rose'),
      card(bi('Démarrage I_d / T_d', 'الإقلاع I_d / T_d', 'Start I / T'), `${fmtA(start.i1)} · ${fmtNm(start.torque)}`, 'rose'),
    ],
    steps: [
      step(L.ns, 'n_s = 60·f/p', `60 × ${m.f} / ${m.p}`, fmtRpm(ns), 'sky'),
      step(bi('Glissement au point de fonctionnement', 'الانزلاق عند نقطة العمل', 'Slip at the operating point'), 'g = (n_s − n)/n_s', `(${Math.round(ns)} − ${Math.round(pt.n)}) / ${Math.round(ns)}`, fmtPct(pt.s), 'amber'),
      step(bi('Fréquence des courants rotoriques', 'تردّد تيارات الدوّار', 'Rotor current frequency'), 'f_r = g·f', `${f3(pt.s)} × ${m.f}`, `${f2(fr)} Hz`),
      step(bi('Puissance utile', 'القدرة النافعة', 'Output power'), 'P_u = T_u·Ω', `${f2(pt.torque)} × ${f1(radsOf(pt.n))}`, fmtW(pt.pmech), 'emerald'),
      step(bi('Rendement (fer + frottements inclus)', 'المردود (مع ضياع الحديد والاحتكاك)', 'Efficiency (iron + friction included)'), 'η = P_u / P_a', `${f1(pt.pmech)} / ${f1(pt.pin)}`, fmtPct(pt.eff), 'emerald'),
      step(bi('Puissance absorbée (3 phases)', 'القدرة الممتصّة (3 أطوار)', 'Input power (3 phases)'), 'P_a = 3·V·I·cos φ + P_fer', `3 × ${m.v} × ${f2(pt.i1)} × ${f2(pt.pf)} + ${m.pFe ?? 0}`, fmtW(pt.pin), 'sky'),
    ],
    summary: `n = (1 − g)·n_s = ${fmtRpm(pt.n)} · g = ${fmtPct(pt.s)}`,
    status: op
      ? bi(
          `Le rotor tourne ${f1(pt.s * 100)} % moins vite que le champ : c’est ce glissement qui induit les courants rotoriques (${f2(fr)} Hz) et donc le couple.`,
          `يدور الدوّار أبطأ من الحقل بـ ${f1(pt.s * 100)} %: هذا الانزلاق هو الذي يحرّض تيارات الدوّار (${f2(fr)} Hz) ومن ثمّ العزم.`,
          `The rotor turns ${f1(pt.s * 100)} % slower than the field: this slip induces the rotor currents (${f2(fr)} Hz) and hence the torque.`
        )
      : bi('Le couple de charge dépasse le couple maximal : le moteur décroche et cale.', 'عزم الحمل يتجاوز العزم الأقصى: يتوقّف المحرّك.', 'The load torque exceeds the breakdown torque: the motor pulls out and stalls.'),
    warning: !op
      ? bi(`Moteur calé : il absorbe le courant de démarrage ${fmtA(start.i1)} en permanence.`, `المحرّك متوقّف: يمتصّ تيار الإقلاع ${fmtA(start.i1)} باستمرار.`, `Motor stalled: it draws the starting current ${fmtA(start.i1)} continuously.`)
      : undefined,
    plot,
    speedRpm: op ? pt.n : 0,
    flow: clamp01(pt.i1 / start.i1),
    load: clamp01(p.loadNm / bd.t),
    efficiency: op ? pt.eff : 0,
    rotorDeg: 0,
    stalled: !op,
    labels: { V: `${m.v} V`, f: `${m.f} Hz`, ns: fmtRpm(ns), n: fmtRpm(op ? pt.n : 0), s: fmtPct(pt.s), I: fmtA(pt.i1), p: `p = ${m.p}` },
  };
}

// ---------------------------------------------------------------------------
// 5. Synchronous motor (cylindrical rotor, R neglected)
// ---------------------------------------------------------------------------
export function syncPoint(v: number, e: number, xs: number, f: number, p: number, tl: number) {
  const ws = (TAU * f) / p;
  const xsf = (xs * f) / 50;
  const tMax = (3 * v * e) / (xsf * ws);
  const ok = tl <= tMax;
  const delta = ok ? Math.asin(tl / tMax) : Math.PI / 2;
  const ev = cx(e * Math.cos(-delta), e * Math.sin(-delta));
  const i = cDiv(cSub(cx(v), ev), cx(0, xsf));
  const phi = -cArg(i); // > 0 : lagging current
  const pw = 3 * v * cAbs(i) * Math.cos(phi);
  const q = 3 * v * cAbs(i) * Math.sin(phi);
  return { tMax, delta, ok, i: cAbs(i), pf: Math.cos(phi), lagging: phi > 1e-6, p: pw, q, ns: syncRpm(f, p), ws };
}

function simSynchronous(p: MotorSimParams): MotorSimReadout {
  const sp = syncPoint(p.phaseV, p.excitationV, p.xs, p.freqHz, p.polePairs, p.loadNm);
  const ds = linspace(0, 180, 91);
  const plot: ScopePlot =
    p.plotMode === 'alt'
      ? {
          title: bi('Courbe en V : courant en fonction de l’excitation', 'منحنى V: التيار بدلالة التهييج', 'V-curve: current versus excitation'),
          xLabel: bi('F.é.m. E', 'ق.د.ك E', 'EMF E'),
          xUnit: 'V',
          traces: [
            {
              label: 'I(E)',
              color: '#a78bfa',
              unit: 'A',
              points: linspace(Math.max(20, p.excitationV * 0.4), p.excitationV * 1.8, 80)
                .map((e) => [e, syncPoint(p.phaseV, e, p.xs, p.freqHz, p.polePairs, p.loadNm)] as const)
                .filter(([, s]) => s.ok)
                .map(([e, s]) => [e, s.i] as [number, number]),
            },
          ],
          markerX: p.excitationV,
          markerY: sp.ok ? sp.i : undefined,
        }
      : {
          title: bi('Couple en fonction de l’angle interne δ', 'العزم بدلالة الزاوية الداخلية δ', 'Torque versus load angle δ'),
          xLabel: bi('Angle interne δ', 'الزاوية الداخلية δ', 'Load angle δ'),
          xUnit: '°',
          traces: [
            { label: 'T(δ)', color: '#a78bfa', unit: 'N·m', points: ds.map((d) => [d, sp.tMax * Math.sin((d * Math.PI) / 180)]) },
            { label: 'T_charge', color: '#fb923c', unit: 'N·m', dashed: true, points: [
              [0, p.loadNm],
              [180, p.loadNm],
            ] },
          ],
          markerX: sp.ok ? deg(sp.delta) : 90,
          markerY: sp.ok ? p.loadNm : sp.tMax,
        };
  const excit = !sp.ok ? bi('—', '—', '—') : sp.lagging ? bi('Sous-excité (inductif)', 'تحت التهييج (حثّي)', 'Under-excited (lagging)') : bi('Surexcité (capacitif)', 'فوق التهييج (سعوي)', 'Over-excited (leading)');
  return {
    cards: [
      card(L.speed, fmtRpm(sp.ok ? sp.ns : 0), 'orange'),
      card(bi('Angle interne δ', 'الزاوية الداخلية δ', 'Load angle δ'), sp.ok ? `${f1(deg(sp.delta))}°` : '> 90°', sp.ok ? 'amber' : 'rose'),
      card(bi('Couple de décrochage', 'عزم الانفلات', 'Pull-out torque'), fmtNm(sp.tMax), 'rose'),
      card(L.current, sp.ok ? fmtA(sp.i) : '—', 'sky'),
      card(bi('cos φ', 'cos φ', 'cos φ'), sp.ok ? f3(sp.pf) : '—', 'sky'),
      card(bi('Excitation', 'التهييج', 'Excitation'), '', sp.lagging ? 'amber' : 'emerald', excit),
      card(bi('Puissance active P', 'القدرة الفعّالة P', 'Active power P'), sp.ok ? fmtW(sp.p) : '—', 'emerald'),
      card(bi('Puissance réactive Q', 'القدرة الردّية Q', 'Reactive power Q'), sp.ok ? `${(sp.q / 1000).toFixed(2)} kvar` : '—', 'stone'),
    ],
    steps: [
      step(L.ns, 'n = n_s = 60·f/p', `60 × ${p.freqHz} / ${p.polePairs}`, fmtRpm(sp.ns), 'sky'),
      step(bi('Couple maximal', 'العزم الأقصى', 'Maximum torque'), 'T_max = 3·V·E / (X_s·Ω_s)', `3 × ${p.phaseV} × ${p.excitationV} / (${f1((p.xs * p.freqHz) / 50)} × ${f1(sp.ws)})`, fmtNm(sp.tMax), 'rose'),
      step(bi('Angle interne', 'الزاوية الداخلية', 'Load angle'), 'sin δ = T / T_max', `${p.loadNm} / ${f2(sp.tMax)}`, sp.ok ? `δ = ${f1(deg(sp.delta))}°` : 'T > T_max', 'amber'),
      step(bi('Courant statorique', 'تيار الساكن', 'Stator current'), 'I = (V − E·e^{−jδ}) / (j·X_s)', '—', sp.ok ? `${fmtA(sp.i)} · cos φ = ${f3(sp.pf)}` : '—', 'sky'),
    ],
    summary: `n = 60·f/p = ${fmtRpm(sp.ns)} · δ = ${sp.ok ? f1(deg(sp.delta)) : '>90'}°`,
    status: sp.ok
      ? bi(
          `Le rotor tourne exactement à ${fmtRpm(sp.ns)}, avec un retard δ = ${f1(deg(sp.delta))}° sur le champ tournant. Plus la charge augmente, plus δ grandit, mais la vitesse ne change pas.`,
          `يدور الدوّار تماماً بـ ${fmtRpm(sp.ns)} بتأخّر δ = ${f1(deg(sp.delta))}° عن الحقل الدوّار. كلما زاد الحمل كبرت δ، لكن السرعة لا تتغيّر.`,
          `The rotor turns at exactly ${fmtRpm(sp.ns)}, lagging the rotating field by δ = ${f1(deg(sp.delta))}°. More load means a larger δ, but the speed does not change.`
        )
      : bi('δ dépasserait 90° : le rotor décroche du champ tournant et s’arrête (perte de synchronisme).', 'ستتجاوز δ 90°: ينفلت الدوّار من الحقل الدوّار ويتوقّف (فقدان التزامن).', 'δ would exceed 90°: the rotor slips out of step with the rotating field and stops (loss of synchronism).'),
    warning: sp.ok ? undefined : bi(`Perte de synchronisme : T_charge = ${fmtNm(p.loadNm)} > T_max = ${fmtNm(sp.tMax)}. Augmentez E (excitation) ou réduisez la charge.`, `فقدان التزامن: T_charge = ${fmtNm(p.loadNm)} > T_max = ${fmtNm(sp.tMax)}. زد E (التهييج) أو خفّف الحمل.`, `Loss of synchronism: T_load = ${fmtNm(p.loadNm)} > T_max = ${fmtNm(sp.tMax)}. Raise E (excitation) or reduce the load.`),
    plot,
    speedRpm: sp.ok ? sp.ns : 0,
    flow: sp.ok ? clamp01(sp.i / 40) : 0,
    load: clamp01(p.loadNm / sp.tMax),
    efficiency: NaN,
    rotorDeg: 0,
    deltaDeg: sp.ok ? deg(sp.delta) : 95,
    stalled: !sp.ok,
    labels: { V: `${p.phaseV} V`, E: `${p.excitationV} V`, f: `${p.freqHz} Hz`, ns: fmtRpm(sp.ns), delta: sp.ok ? `δ = ${f1(deg(sp.delta))}°` : 'δ > 90°' },
  };
}

// ---------------------------------------------------------------------------
// 6. Stepper motor (2-phase hybrid, chopper driver)
// ---------------------------------------------------------------------------
export const stepAngle = (stepsPerRev: number, micro: number) => 360 / (stepsPerRev * micro);
export const stepperRpm = (fPulse: number, stepsPerRev: number, micro: number) => (60 * fPulse) / (stepsPerRev * micro);

/** Pull-out torque at a pulse rate: the winding current cannot follow when ω_e·L ≫ R_eff. */
export function stepperPullout(p: MotorSimParams, fPulse: number): number {
  const reff = Math.max(p.stepCoilOhm, p.stepDriveV / p.stepRatedA);
  const we = (TAU * fPulse) / (4 * p.microsteps);
  return p.holdNm / Math.sqrt(1 + ((we * p.stepCoilMH) / 1000 / reff) ** 2);
}

function simStepper(p: MotorSimParams): MotorSimReadout {
  const ang = stepAngle(p.stepsPerRev, p.microsteps);
  const n = stepperRpm(p.stepRateHz, p.stepsPerRev, p.microsteps);
  const tpo = stepperPullout(p, p.stepRateHz);
  const lost = p.loadNm > tpo;
  const reff = Math.max(p.stepCoilOhm, p.stepDriveV / p.stepRatedA);
  const fCorner = (4 * p.microsteps * reff) / (TAU * (p.stepCoilMH / 1000));
  const inc = p.holdNm * Math.sin(Math.PI / 2 / p.microsteps);
  const fMax = 3 * Math.max(fCorner, p.stepRateHz);
  let plot: ScopePlot;
  if (p.plotMode === 'alt') {
    const nSteps = 12;
    const per = 1 / p.stepRateHz;
    const cmd: [number, number][] = [];
    const act: [number, number][] = [];
    const stopAt = 3;
    for (let k = 0; k <= nSteps; k++) {
      const t0 = k * per * 1000;
      const t1 = (k + 1) * per * 1000;
      cmd.push([t0, k * ang], [t1, k * ang]);
      const a = lost ? Math.min(k, stopAt) * ang : k * ang;
      act.push([t0, a], [t1, a]);
    }
    plot = {
      title: bi('Position commandée et position réelle', 'الموضع المطلوب والموضع الفعلي', 'Commanded and actual position'),
      xLabel: bi('Temps t', 'الزمن t', 'Time t'),
      xUnit: 'ms',
      traces: [
        { label: 'θ_commande', color: '#64748b', unit: '°', dashed: true, points: cmd },
        { label: 'θ_rotor', color: '#34d399', unit: '°', points: act },
      ],
    };
  } else {
    const fs = linspace(10, fMax, 90);
    plot = {
      title: bi('Couple de décrochage en fonction de la vitesse', 'عزم الانفلات بدلالة السرعة', 'Pull-out torque versus speed'),
      xLabel: bi('Vitesse n', 'السرعة n', 'Speed n'),
      xUnit: 'min⁻¹',
      traces: [
        { label: 'T_décrochage', color: '#34d399', unit: 'N·m', points: fs.map((f) => [stepperRpm(f, p.stepsPerRev, p.microsteps), stepperPullout(p, f)]) },
        { label: 'T_charge', color: '#fb923c', unit: 'N·m', dashed: true, points: [
          [0, p.loadNm],
          [stepperRpm(fMax, p.stepsPerRev, p.microsteps), p.loadNm],
        ] },
      ],
      markerX: n,
      markerY: tpo,
    };
  }
  return {
    cards: [
      card(bi('Angle par pas', 'الزاوية لكل خطوة', 'Step angle'), `${+ang.toFixed(4)}°`, 'emerald'),
      card(bi('Pas par tour', 'خطوات لكل دورة', 'Steps per rev'), `${p.stepsPerRev * p.microsteps}`, 'stone'),
      card(L.speed, fmtRpm(lost ? 0 : n), 'orange'),
      card(bi('Couple disponible', 'العزم المتاح', 'Available torque'), fmtNm(tpo), lost ? 'rose' : 'emerald'),
      card(bi('Couple de maintien', 'عزم المسك', 'Holding torque'), fmtNm(p.holdNm), 'amber'),
      card(bi('Couple par micro-pas', 'العزم لكل خطوة دقيقة', 'Torque per microstep'), fmtNm(inc), 'sky'),
      card(bi('Fréquence de coupure', 'تردّد القطع', 'Corner rate'), `${Math.round(fCorner)} Hz`, 'sky'),
      card(bi('État', 'الحالة', 'State'), '', lost ? 'rose' : 'emerald', lost ? bi('Pas perdus', 'خطوات ضائعة', 'Missed steps') : bi('Synchronisé', 'متزامن', 'In step')),
    ],
    steps: [
      step(bi('Résolution angulaire', 'الدقّة الزاوية', 'Angular resolution'), 'α = 360° / (N_pas·μ)', `360 / (${p.stepsPerRev} × ${p.microsteps})`, `${+ang.toFixed(4)}°`, 'emerald'),
      step(bi('Vitesse', 'السرعة', 'Speed'), 'n = 60·f / (N_pas·μ)', `60 × ${p.stepRateHz} / ${p.stepsPerRev * p.microsteps}`, fmtRpm(n), 'sky'),
      step(bi('Résistance effective du driver', 'المقاومة الفعّالة للمشغّل', 'Driver effective resistance'), 'R_eff = max(R, U/I_n)', `max(${p.stepCoilOhm}, ${p.stepDriveV}/${p.stepRatedA})`, fmtOhm(reff)),
      step(bi('Couple disponible', 'العزم المتاح', 'Available torque'), 'T = T_m / √(1 + (ω_e·L/R_eff)²)', `ω_e = 2π·${p.stepRateHz}/${4 * p.microsteps}`, fmtNm(tpo), lost ? 'rose' : 'emerald'),
    ],
    summary: `α = ${+ang.toFixed(3)}° · n = ${fmtRpm(n)} · T = ${fmtNm(tpo)}`,
    status: lost
      ? bi(
          `À cette cadence le courant n’a plus le temps de s’établir dans les bobines (L = ${p.stepCoilMH} mH) : le couple disponible ${fmtNm(tpo)} est inférieur à la charge. Le rotor décroche et perd des pas, sans que le driver le sache.`,
          `بهذه الوتيرة لا يجد التيار وقتاً ليستقرّ في الوشائع (L = ${p.stepCoilMH} mH): العزم المتاح ${fmtNm(tpo)} أقل من الحمل. ينفلت الدوّار ويضيّع خطوات دون علم المشغّل.`,
          `At this rate the current no longer has time to build up in the coils (L = ${p.stepCoilMH} mH): the available torque ${fmtNm(tpo)} is below the load. The rotor pulls out and loses steps without the driver knowing.`
        )
      : bi(
          `Chaque impulsion avance le rotor de ${+ang.toFixed(3)}° : la position est connue sans capteur tant que le couple de charge reste sous ${fmtNm(tpo)}.`,
          `كل نبضة تقدّم الدوّار بـ ${+ang.toFixed(3)}°: الموضع معروف دون مستشعر ما دام عزم الحمل دون ${fmtNm(tpo)}.`,
          `Each pulse moves the rotor by ${+ang.toFixed(3)}°: the position is known without a sensor as long as the load torque stays below ${fmtNm(tpo)}.`
        ),
    warning: lost ? bi('Perte de pas : la position réelle ne correspond plus à la position commandée (boucle ouverte).', 'ضياع خطوات: لم يعد الموضع الفعلي يطابق الموضع المطلوب (حلقة مفتوحة).', 'Missed steps: the actual position no longer matches the commanded one (open loop).') : undefined,
    plot,
    speedRpm: lost ? 0 : n,
    flow: clamp01(tpo / p.holdNm),
    load: clamp01(p.loadNm / Math.max(tpo, 1e-9)),
    efficiency: NaN,
    rotorDeg: ((p.angleDeg % 360) + 360) % 360,
    stalled: lost,
    labels: { f: `${p.stepRateHz} Hz`, alpha: `${+ang.toFixed(3)}°`, n: fmtRpm(n), micro: `1/${p.microsteps}` },
  };
}

// ---------------------------------------------------------------------------
// 7. BLDC motor with a propeller load
// ---------------------------------------------------------------------------
export const kvToK = (kv: number) => 60 / (TAU * kv);

export function bldcPoint(p: MotorSimParams, throttle = p.throttle) {
  const k = kvToK(p.kv);
  const u = throttle * p.supplyV;
  const r = p.bldcOhm;
  const t0 = k * p.noLoadA;
  // k·(u − kΩ)/r − t0 − kp·Ω² = 0
  const a = p.propK;
  const b = (k * k) / r;
  const c = t0 - (k * u) / r;
  const w = c >= 0 ? 0 : (-b + Math.sqrt(b * b - 4 * a * c)) / (2 * a);
  const i = w > 0 ? (u - k * w) / r : Math.min(p.noLoadA, u / r);
  const tl = a * w * w;
  const pin = u * i;
  const pout = tl * w;
  return { k, u, w, i, tl, pin, pout, eff: pin > 0 ? pout / pin : 0 };
}

/** Normalised trapezoidal back-EMF of phase `ph` (0, 1, 2) at electrical angle θ (deg). */
export function trapEmf(thetaDeg: number, ph: number): number {
  const t = (((thetaDeg - ph * 120) % 360) + 360) % 360;
  if (t < 30) return t / 30;
  if (t < 150) return 1;
  if (t < 210) return 1 - (t - 150) / 30;
  if (t < 330) return -1;
  return -1 + (t - 330) / 30;
}

export const BLDC_SECTORS = ['A+ B−', 'A+ C−', 'B+ C−', 'B+ A−', 'C+ A−', 'C+ B−'];
export const bldcSector = (thetaDeg: number) => Math.floor(((((thetaDeg - 30) % 360) + 360) % 360) / 60);

function simBldc(p: MotorSimParams): MotorSimReadout {
  const b = bldcPoint(p);
  const n = rpmOf(b.w);
  const n0 = p.kv * b.u;
  const sector = bldcSector(p.angleDeg);
  let plot: ScopePlot;
  if (p.plotMode === 'alt') {
    const th = linspace(0, 360, 181);
    plot = {
      title: bi('F.c.é.m. trapézoïdales et commutation 6 étapes', 'القوى ض.ك.ع شبه المنحرفة والتبديل بـ 6 خطوات', 'Trapezoidal back-EMFs and 6-step commutation'),
      xLabel: bi('Angle électrique θ', 'الزاوية الكهربائية θ', 'Electrical angle θ'),
      xUnit: '°',
      traces: [
        { label: 'e_A', color: '#fb923c', unit: 'V', points: th.map((t) => [t, trapEmf(t, 0) * b.k * b.w]) },
        { label: 'e_B', color: '#38bdf8', unit: 'V', points: th.map((t) => [t, trapEmf(t, 1) * b.k * b.w]) },
        { label: 'e_C', color: '#a78bfa', unit: 'V', points: th.map((t) => [t, trapEmf(t, 2) * b.k * b.w]) },
      ],
      markerX: p.angleDeg,
    };
  } else {
    const ths = linspace(0, 1, 41);
    plot = {
      title: bi('Vitesse et courant en fonction de la commande (gaz)', 'السرعة والتيار بدلالة الأمر (الخانق)', 'Speed and current versus throttle'),
      xLabel: bi('Commande', 'الأمر', 'Throttle'),
      xUnit: '%',
      traces: [
        { label: 'n', color: '#f472b6', unit: 'min⁻¹', points: ths.map((t) => [t * 100, rpmOf(bldcPoint(p, t).w)]) },
        { label: 'I', color: '#38bdf8', unit: 'A', points: ths.map((t) => [t * 100, bldcPoint(p, t).i]) },
      ],
      markerX: p.throttle * 100,
      markerY: n,
    };
  }
  return {
    cards: [
      card(L.speed, fmtRpm(n), 'orange'),
      card(L.current, fmtA(b.i), 'sky'),
      card(L.pin, fmtW(b.pin), 'sky'),
      card(L.eff, fmtPct(b.eff), 'emerald'),
      card(bi('Vitesse à vide K_v·U', 'السرعة على الفراغ K_v·U', 'No-load speed K_v·U'), fmtRpm(n0), 'stone'),
      card(bi('Constante k = K_t', 'الثابت k = K_t', 'Constant k = K_t'), `${(b.k * 1000).toFixed(2)} mN·m/A`, 'amber'),
      card(bi('Couple hélice', 'عزم المروحة', 'Propeller torque'), fmtNm(b.tl), 'amber'),
      card(bi('Phases alimentées', 'الأطوار المغذّاة', 'Energised phases'), BLDC_SECTORS[sector], 'rose'),
    ],
    steps: [
      step(bi('Constante de couple', 'ثابت العزم', 'Torque constant'), 'k = 60 / (2π·K_v)', `60 / (2π × ${p.kv})`, `${(b.k * 1000).toFixed(2)} mV·s/rad`, 'amber'),
      step(bi('Tension moyenne appliquée', 'الجهد المتوسّط المطبّق', 'Average applied voltage'), 'U = α·U_bat', `${f2(p.throttle)} × ${p.supplyV}`, fmtV(b.u), 'sky'),
      step(bi('Équilibre moteur / hélice', 'توازن المحرّك / المروحة', 'Motor / propeller balance'), 'k·(U − k·Ω)/R = T₀ + k_p·Ω²', '—', `Ω = ${f1(b.w)} rad/s`, 'emerald'),
      step(bi('Courant', 'التيار', 'Current'), 'I = (U − k·Ω)/R', `(${f2(b.u)} − ${f2(b.k * b.w)}) / ${p.bldcOhm}`, fmtA(b.i), 'sky'),
      step(L.eff, 'η = T·Ω / (U·I)', `${f2(b.pout)} / ${f2(b.pin)}`, fmtPct(b.eff), 'emerald'),
    ],
    summary: `n ≈ K_v·U − pertes = ${fmtRpm(n)} (${fmtRpm(n0)} à vide)`,
    status: bi(
      `Pas de balais : le contrôleur lit la position du rotor (capteurs Hall ou f.c.é.m.) et alimente deux phases à la fois, ici ${BLDC_SECTORS[sector]}. Le couple d’hélice croît comme Ω² : doubler la vitesse demande environ 8 fois plus de puissance.`,
      `لا فرش: يقرأ المتحكّم موضع الدوّار (مستشعرات هول أو ق.ض.ك.ع) ويغذّي طورين في آن واحد، هنا ${BLDC_SECTORS[sector]}. يزداد عزم المروحة مع Ω²: مضاعفة السرعة تتطلّب قرابة 8 أضعاف القدرة.`,
      `No brushes: the controller reads the rotor position (Hall sensors or back-EMF) and energises two phases at a time, here ${BLDC_SECTORS[sector]}. Propeller torque grows as Ω²: doubling the speed needs about 8 times the power.`
    ),
    warning: b.i > 30 ? bi('Courant élevé : vérifiez le contrôleur (ESC) et la batterie.', 'تيار مرتفع: تحقّق من المتحكّم (ESC) والبطارية.', 'High current: check the controller (ESC) and the battery.') : undefined,
    plot,
    speedRpm: n,
    flow: clamp01(b.i / 25),
    load: clamp01(b.tl / 0.2),
    efficiency: b.eff,
    rotorDeg: p.angleDeg,
    stalled: false,
    labels: { U: fmtV(b.u), I: fmtA(b.i), n: fmtRpm(n), kv: `K_v = ${p.kv}`, sector: BLDC_SECTORS[sector] },
  };
}

// ---------------------------------------------------------------------------
// 9. Drives: PWM chopper on a DC motor, V/f on an induction motor
// ---------------------------------------------------------------------------
interface PwmWave {
  iMin: number;
  iMax: number;
  iAvg: number;
  vAvg: number;
  discontinuous: boolean;
  sample: (t: number) => { v: number; i: number };
}

/** Periodic steady state of a chopper (switch + freewheel diode) feeding R-L-E. */
export function pwmSteady(u: number, r: number, lh: number, e: number, d: number, fHz: number, vf = 0): PwmWave {
  const T = 1 / fHz;
  const ton = d * T;
  const toff = T - ton;
  const tau = lh / r;
  const iOn = (u - e) / r;
  const iOffInf = (-vf - e) / r;
  const onEnd = (i0: number) => iOn + (i0 - iOn) * Math.exp(-ton / tau);
  const offEnd = (i1: number) => {
    const v = iOffInf + (i1 - iOffInf) * Math.exp(-toff / tau);
    return Math.max(0, v);
  };
  let i0 = 0;
  for (let k = 0; k < 400; k++) {
    const n = offEnd(Math.max(0, onEnd(i0)));
    if (Math.abs(n - i0) < 1e-9) {
      i0 = n;
      break;
    }
    i0 = n;
  }
  // on-phase current may cross zero if E > U (generator) — clamp
  const i1 = Math.max(0, onEnd(i0));
  const tz = i1 <= 0 ? 0 : iOffInf < 0 ? Math.min(toff, tau * Math.log((i1 - iOffInf) / (0 - iOffInf))) : toff;
  const disc = tz < toff - 1e-12;
  const area = (iInf: number, i0_: number, dt: number) => iInf * dt + (i0_ - iInf) * tau * (1 - Math.exp(-dt / tau));
  const q = area(iOn, i0, ton) + area(iOffInf, i1, tz);
  const iAvg = q / T;
  const vAvg = (u * ton - vf * tz + e * (toff - tz)) / T;
  const sample = (t: number) => {
    const tt = ((t % T) + T) % T;
    if (tt < ton) return { v: u, i: Math.max(0, iOn + (i0 - iOn) * Math.exp(-tt / tau)) };
    const to = tt - ton;
    if (to < tz) return { v: -vf, i: Math.max(0, iOffInf + (i1 - iOffInf) * Math.exp(-to / tau)) };
    return { v: e, i: 0 };
  };
  return { iMin: disc ? 0 : i0, iMax: i1, iAvg, vAvg, discontinuous: disc, sample };
}

export function pwmMotor(p: MotorSimParams, d = p.duty) {
  const { supplyV: u, armatureOhm: r, kVs: k, loadNm: tl, frictionNm: t0 } = p;
  const lh = Math.max(1e-6, p.inductanceMH / 1000);
  const need = (tl + t0) / k;
  const at = (e: number) => pwmSteady(u, r, lh, e, d, p.pwmHz);
  if (d <= 0 || at(0).iAvg < need) {
    const w = at(0);
    return { e: 0, w: 0, wave: w, stalled: true };
  }
  const e = bisect((x) => at(x).iAvg - need, 0, u, 60);
  return { e, w: e / k, wave: at(e), stalled: false };
}

function simDrive(p: MotorSimParams): MotorSimReadout {
  if (p.driveMode === 'vf') return simVf(p);
  const s = pwmMotor(p);
  const T = 1 / p.pwmHz;
  const ripple = s.wave.iMax - s.wave.iMin;
  const n = rpmOf(s.w);
  let plot: ScopePlot;
  if (p.plotMode === 'alt') {
    const ds = linspace(0, 1, 26);
    plot = {
      title: bi('Vitesse en fonction du rapport cyclique', 'السرعة بدلالة النسبة الدورية', 'Speed versus duty cycle'),
      xLabel: bi('Rapport cyclique α', 'النسبة الدورية α', 'Duty cycle α'),
      xUnit: '%',
      traces: [
        { label: 'n(α)', color: '#fb923c', unit: 'min⁻¹', points: ds.map((d) => [d * 100, rpmOf(pwmMotor(p, d).w)]) },
        { label: 'n = (α·U − R·I)/k', color: '#64748b', unit: 'min⁻¹', dashed: true, points: ds.map((d) => [d * 100, Math.max(0, rpmOf((d * p.supplyV - (p.armatureOhm * (p.loadNm + p.frictionNm)) / p.kVs) / p.kVs))]) },
      ],
      markerX: p.duty * 100,
      markerY: n,
    };
  } else {
    const ts = linspace(0, 3 * T, 241);
    plot = {
      title: bi('Tension et courant moteur sur 3 périodes', 'جهد المحرّك وتياره خلال 3 أدوار', 'Motor voltage and current over 3 periods'),
      xLabel: bi('Temps t (µs)', 'الزمن t (µs)', 'Time t (µs)'),
      xUnit: 'µs',
      traces: [
        { label: 'u_M(t)', color: '#fbbf24', unit: 'V', points: ts.map((t) => [t * 1e6, s.wave.sample(t).v]) },
        { label: 'i(t)', color: '#38bdf8', unit: 'A', points: ts.map((t) => [t * 1e6, s.wave.sample(t).i]) },
      ],
    };
  }
  return {
    cards: [
      card(bi('Tension moyenne ⟨u⟩', 'الجهد المتوسّط ⟨u⟩', 'Average voltage ⟨u⟩'), fmtV(s.wave.vAvg), 'amber'),
      card(L.speed, fmtRpm(n), 'orange'),
      card(bi('Courant moyen', 'التيار المتوسّط', 'Average current'), fmtA(s.wave.iAvg), 'sky'),
      card(bi('Ondulation ΔI', 'التموّج ΔI', 'Ripple ΔI'), fmtA(ripple), ripple > s.wave.iAvg ? 'rose' : 'sky'),
      card(bi('Fréquence de découpage', 'تردّد التقطيع', 'Switching frequency'), p.pwmHz >= 1000 ? `${+(p.pwmHz / 1000).toFixed(2)} kHz` : `${p.pwmHz} Hz`, 'stone'),
      card(bi('Conduction', 'التوصيل', 'Conduction'), '', s.wave.discontinuous ? 'rose' : 'emerald', s.wave.discontinuous ? bi('Discontinue', 'متقطّعة', 'Discontinuous') : bi('Continue', 'مستمرّة', 'Continuous')),
    ],
    steps: [
      step(bi('Tension moyenne (conduction continue)', 'الجهد المتوسّط (توصيل مستمر)', 'Average voltage (continuous)'), '⟨u⟩ = α·U', `${f2(p.duty)} × ${p.supplyV}`, fmtV(p.duty * p.supplyV), 'amber'),
      step(bi('Courant moyen imposé par la charge', 'التيار المتوسّط المفروض من الحمل', 'Average current set by the load'), '⟨i⟩ = (T_L + T_0)/k', `(${f3(p.loadNm)} + ${f3(p.frictionNm)}) / ${p.kVs}`, fmtA((p.loadNm + p.frictionNm) / p.kVs), 'sky'),
      step(bi('Vitesse', 'السرعة', 'Speed'), 'Ω = (⟨u⟩ − R·⟨i⟩)/k', `(${f2(s.wave.vAvg)} − ${p.armatureOhm} × ${f2(s.wave.iAvg)}) / ${p.kVs}`, fmtRpm(n), 'emerald'),
      step(bi('Ondulation (approx.)', 'التموّج (تقريبي)', 'Ripple (approx.)'), 'ΔI ≈ U·α·(1 − α)/(L·f)', `${p.supplyV} × ${f2(p.duty)} × ${f2(1 - p.duty)} / (${p.inductanceMH} mH × ${p.pwmHz} Hz)`, fmtA((p.supplyV * p.duty * (1 - p.duty)) / ((p.inductanceMH / 1000) * p.pwmHz)), 'rose'),
    ],
    summary: `⟨u⟩ = α·U = ${fmtV(s.wave.vAvg)} → n = ${fmtRpm(n)}`,
    status: s.wave.discontinuous
      ? bi(
          'Découpage trop lent pour l’inductance du moteur : le courant s’annule pendant chaque période (conduction discontinue). La vitesse ne suit plus α linéairement et le couple pulse.',
          'التقطيع أبطأ من أن تناسبه محاثة المحرّك: ينعدم التيار في كل دور (توصيل متقطّع). لم تعد السرعة تتبع α خطّياً ويتذبذب العزم.',
          'Switching too slow for the motor inductance: the current drops to zero in every period (discontinuous conduction). Speed no longer follows α linearly and the torque pulses.'
        )
      : bi(
          `Le transistor hache la tension à ${p.pwmHz} Hz ; l’inductance de l’induit lisse le courant (ΔI = ${fmtA(ripple)}). Le moteur ne « voit » que la valeur moyenne α·U.`,
          `يقطّع الترانزستور الجهد بـ ${p.pwmHz} Hz؛ وتنعّم محاثة المتحرّض التيار (ΔI = ${fmtA(ripple)}). لا « يرى » المحرّك إلا القيمة المتوسّطة α·U.`,
          `The transistor chops the voltage at ${p.pwmHz} Hz; the armature inductance smooths the current (ΔI = ${fmtA(ripple)}). The motor only “sees” the average α·U.`
        ),
    warning: s.stalled ? bi('Rapport cyclique trop faible : le couple ne suffit pas à vaincre la charge.', 'النسبة الدورية ضعيفة جداً: العزم لا يكفي لتجاوز الحمل.', 'Duty cycle too low: the torque cannot overcome the load.') : undefined,
    plot,
    speedRpm: n,
    flow: clamp01(s.wave.iAvg / 5),
    load: clamp01(p.duty),
    efficiency: NaN,
    rotorDeg: 0,
    stalled: s.stalled,
    labels: { U: `${p.supplyV} V`, alpha: `α = ${Math.round(p.duty * 100)} %`, u: fmtV(s.wave.vAvg), E: fmtV(s.e), I: fmtA(s.wave.iAvg), n: fmtRpm(n), f: `${p.pwmHz} Hz` },
  };
}

function simVf(p: MotorSimParams): MotorSimReadout {
  const v = vfVoltage(p.phaseV, p.freqHz);
  const m = inductionModelOf(p, p.freqHz, v);
  const op = inductionOperating(m, () => p.loadNm);
  const bd = inductionBreakdown(m);
  const ns = syncRpm(p.freqHz, p.polePairs);
  const pt = op ?? inductionAt(m, 1);
  let plot: ScopePlot;
  if (p.plotMode === 'alt') {
    const fs = linspace(5, 70, 40);
    plot = {
      title: bi('Couple maximal et vitesse en fonction de f', 'العزم الأقصى والسرعة بدلالة f', 'Breakdown torque and speed versus f'),
      xLabel: bi('Fréquence f', 'التردد f', 'Frequency f'),
      xUnit: 'Hz',
      traces: [
        { label: 'T_max(f)', color: '#f43f5e', unit: 'N·m', points: fs.map((f) => [f, inductionBreakdown(inductionModelOf(p, f, vfVoltage(p.phaseV, f))).t]) },
        { label: 'n(f)', color: '#fb923c', unit: 'min⁻¹', points: fs.map((f) => [f, inductionOperating(inductionModelOf(p, f, vfVoltage(p.phaseV, f)), () => p.loadNm)?.n ?? 0]) },
      ],
      markerX: p.freqHz,
    };
  } else {
    const fam = [10, 20, 30, 40, 50];
    const traces: ScopeTrace[] = fam.map((f) => ({
      label: `${f} Hz`,
      color: Math.abs(f - p.freqHz) < 0.5 ? '#38bdf8' : '#475569',
      unit: 'N·m',
      dashed: Math.abs(f - p.freqHz) >= 0.5,
      points: torqueCurve(inductionModelOf(p, f, vfVoltage(p.phaseV, f)), 60),
    }));
    if (!fam.some((f) => Math.abs(f - p.freqHz) < 0.5)) traces.unshift({ label: `${p.freqHz} Hz`, color: '#38bdf8', unit: 'N·m', points: torqueCurve(m, 60) });
    traces.sort((a, b) => Number(!!a.dashed) - Number(!!b.dashed));
    traces.push({ label: 'T_charge', color: '#fb923c', unit: 'N·m', dashed: true, points: [
      [0, p.loadNm],
      [syncRpm(Math.max(50, p.freqHz), p.polePairs), p.loadNm],
    ] });
    plot = {
      title: bi('Variateur U/f : réseau de caractéristiques', 'المغيّر U/f: شبكة المميّزات', 'V/f drive: family of curves'),
      xLabel: bi('Vitesse n', 'السرعة n', 'Speed n'),
      xUnit: 'min⁻¹',
      traces,
      markerX: pt.n,
      markerY: op ? op.torque : undefined,
    };
  }
  return {
    cards: [
      card(bi('Tension de phase', 'جهد الطور', 'Phase voltage'), fmtV(v), 'amber'),
      card(L.ns, fmtRpm(ns), 'stone'),
      card(L.speed, fmtRpm(op ? pt.n : 0), 'orange'),
      card(L.slip, fmtPct(pt.s), 'amber'),
      card(bi('Couple maximal', 'العزم الأقصى', 'Breakdown torque'), fmtNm(bd.t), 'rose'),
      card(L.current, fmtA(pt.i1), 'sky'),
    ],
    steps: [
      step(bi('Loi U/f (flux constant)', 'قانون U/f (تدفّق ثابت)', 'V/f law (constant flux)'), 'V = V_N·f / 50 Hz', `${p.phaseV} × ${p.freqHz} / 50`, fmtV(v), 'amber'),
      step(L.ns, 'n_s = 60·f/p', `60 × ${p.freqHz} / ${p.polePairs}`, fmtRpm(ns), 'sky'),
      step(bi('Vitesse réelle', 'السرعة الفعلية', 'Actual speed'), 'n = (1 − g)·n_s', `(1 − ${f3(pt.s)}) × ${Math.round(ns)}`, fmtRpm(op ? pt.n : 0), 'emerald'),
      step(bi('Glissement en tr/min', 'الانزلاق بـ tr/min', 'Slip in rpm'), 'n_s − n', `${Math.round(ns)} − ${Math.round(pt.n)}`, fmtRpm(ns - pt.n)),
    ],
    summary: `f = ${p.freqHz} Hz, V = ${fmtV(v)} → n = ${fmtRpm(op ? pt.n : 0)}`,
    status: bi(
      p.freqHz > 50
        ? 'Au-delà de 50 Hz la tension est plafonnée : le flux diminue (défluxage) et le couple maximal chute.'
        : `En gardant V/f constant, la courbe de couple se décale sans changer de forme : le glissement en tr/min reste presque le même (${Math.round(ns - pt.n)} min⁻¹). À très basse fréquence, la chute dans R₁ réduit le couple maximal.`,
      p.freqHz > 50
        ? 'فوق 50 Hz يُحدّ الجهد: يقلّ التدفّق (إضعاف الحقل) وينخفض العزم الأقصى.'
        : `بإبقاء V/f ثابتاً، ينزاح منحنى العزم دون أن يتغيّر شكله: يبقى الانزلاق بـ tr/min شبه ثابت (${Math.round(ns - pt.n)} min⁻¹). وفي التردّدات المنخفضة جداً يقلّل الهبوط في R₁ العزمَ الأقصى.`,
      p.freqHz > 50
        ? 'Above 50 Hz the voltage is capped: the flux drops (field weakening) and the breakdown torque falls.'
        : `Keeping V/f constant shifts the torque curve without changing its shape: the slip in rpm stays almost the same (${Math.round(ns - pt.n)} min⁻¹). At very low frequency the drop across R₁ reduces the breakdown torque.`
    ),
    warning: op ? undefined : bi('Couple insuffisant à cette fréquence : le moteur cale.', 'عزم غير كافٍ عند هذا التردّد: يتوقّف المحرّك.', 'Not enough torque at this frequency: the motor stalls.'),
    plot,
    speedRpm: op ? pt.n : 0,
    flow: clamp01(pt.i1 / 15),
    load: clamp01(p.loadNm / bd.t),
    efficiency: op ? pt.eff : 0,
    rotorDeg: 0,
    stalled: !op,
    labels: { V: fmtV(v), f: `${p.freqHz} Hz`, ns: fmtRpm(ns), n: fmtRpm(op ? pt.n : 0) },
  };
}

// ---------------------------------------------------------------------------
// 10. Applications: fan (quadratic load + V/f) and hoist sizing
// ---------------------------------------------------------------------------
export const IEC_POWERS_KW = [0.18, 0.25, 0.37, 0.55, 0.75, 1.1, 1.5, 2.2, 3, 4, 5.5, 7.5, 11, 15, 18.5, 22, 30];

export function hoistSizing(massKg: number, v: number, drumR: number, gear: number, eff: number) {
  const force = massKg * G;
  const pLoad = force * v;
  const pMotor = pLoad / eff;
  const wDrum = v / drumR;
  const wMotor = wDrum * gear;
  const tMotor = (force * drumR) / (gear * eff);
  const kw = IEC_POWERS_KW.find((x) => x * 1000 >= pMotor) ?? null;
  return { force, pLoad, pMotor, nMotor: rpmOf(wMotor), tMotor, kw };
}

/** Fan torque: T = T_N·(n/n_N)², calibrated to 10 N·m at 1450 min⁻¹. */
export const fanTorque = (n: number, tn = 10, nn = 1450) => tn * (n / nn) ** 2;

function simApplication(p: MotorSimParams): MotorSimReadout {
  if (p.app === 'hoist') {
    const h = hoistSizing(p.massKg, p.liftMs, p.drumCm / 100, p.gear, p.gearEff);
    const ms = linspace(0, p.massKg * 2, 41);
    const plot: ScopePlot = {
      title: bi('Couple et puissance moteur en fonction de la masse', 'عزم المحرّك وقدرته بدلالة الكتلة', 'Motor torque and power versus mass'),
      xLabel: bi('Masse levée m', 'الكتلة المرفوعة m', 'Lifted mass m'),
      xUnit: 'kg',
      traces: [
        { label: 'T_moteur', color: '#fb923c', unit: 'N·m', points: ms.map((m) => [m, hoistSizing(m, p.liftMs, p.drumCm / 100, p.gear, p.gearEff).tMotor]) },
        { label: 'P_moteur', color: '#38bdf8', unit: 'W', points: ms.map((m) => [m, hoistSizing(m, p.liftMs, p.drumCm / 100, p.gear, p.gearEff).pMotor]) },
      ],
      markerX: p.massKg,
    };
    return {
      cards: [
        card(bi('Force de levage', 'قوة الرفع', 'Lifting force'), eng(h.force, 'N'), 'stone'),
        card(bi('Puissance utile m·g·v', 'القدرة النافعة m·g·v', 'Useful power m·g·v'), fmtW(h.pLoad), 'emerald'),
        card(bi('Puissance moteur', 'قدرة المحرّك', 'Motor power'), fmtW(h.pMotor), 'orange'),
        card(bi('Vitesse moteur', 'سرعة المحرّك', 'Motor speed'), fmtRpm(h.nMotor), 'sky'),
        card(bi('Couple moteur', 'عزم المحرّك', 'Motor torque'), fmtNm(h.tMotor), 'amber'),
        card(bi('Moteur normalisé', 'المحرّك القياسي', 'Standard motor'), h.kw ? `${h.kw} kW` : '> 30 kW', 'rose'),
      ],
      steps: [
        step(bi('Puissance de levage', 'قدرة الرفع', 'Lifting power'), 'P = m·g·v', `${p.massKg} × 9.81 × ${p.liftMs}`, fmtW(h.pLoad), 'emerald'),
        step(bi('Puissance moteur (réducteur)', 'قدرة المحرّك (المخفّض)', 'Motor power (gearbox)'), 'P_m = P / η_red', `${f1(h.pLoad)} / ${p.gearEff}`, fmtW(h.pMotor), 'amber'),
        step(bi('Vitesse moteur', 'سرعة المحرّك', 'Motor speed'), 'n_m = 60·i·v / (2π·r)', `60 × ${p.gear} × ${p.liftMs} / (2π × ${p.drumCm / 100})`, fmtRpm(h.nMotor), 'sky'),
        step(bi('Couple moteur', 'عزم المحرّك', 'Motor torque'), 'T_m = m·g·r / (i·η)', `${f1(h.force)} × ${p.drumCm / 100} / (${p.gear} × ${p.gearEff})`, fmtNm(h.tMotor), 'amber'),
      ],
      summary: `P_m = m·g·v/η = ${fmtW(h.pMotor)} → ${h.kw ?? '>30'} kW`,
      status: bi(
        `Le réducteur ${p.gear}:1 multiplie le couple et divise la vitesse : le moteur tourne à ${fmtRpm(h.nMotor)} avec seulement ${fmtNm(h.tMotor)}. On choisit la puissance normalisée immédiatement supérieure (${h.kw ?? '> 30'} kW).`,
        `يضاعف المخفّض ${p.gear}:1 العزم ويقسم السرعة: يدور المحرّك بـ ${fmtRpm(h.nMotor)} بعزم ${fmtNm(h.tMotor)} فقط. نختار القدرة القياسية الأعلى مباشرة (${h.kw ?? '> 30'} kW).`,
        `The ${p.gear}:1 gearbox multiplies the torque and divides the speed: the motor turns at ${fmtRpm(h.nMotor)} with only ${fmtNm(h.tMotor)}. Pick the next standard power up (${h.kw ?? '> 30'} kW).`
      ),
      plot,
      speedRpm: h.nMotor,
      flow: clamp01(h.pMotor / 3000),
      load: clamp01(p.massKg / 500),
      efficiency: p.gearEff,
      rotorDeg: 0,
      stalled: false,
      labels: { m: `${p.massKg} kg`, v: `${p.liftMs} m/s`, gear: `${p.gear}:1`, P: fmtW(h.pMotor), n: fmtRpm(h.nMotor) },
    };
  }
  // Fan on an induction motor with a V/f drive
  const at = (f: number) => inductionOperating(inductionModelOf(p, f, vfVoltage(p.phaseV, f)), (n) => fanTorque(n));
  const op = at(p.freqHz);
  const op50 = at(50);
  const fs = linspace(10, 50, 41);
  const plot: ScopePlot = {
    title: bi('Ventilateur : puissance absorbée et vitesse en fonction de f', 'المروحة: القدرة الممتصّة والسرعة بدلالة f', 'Fan: input power and speed versus f'),
    xLabel: bi('Fréquence f', 'التردد f', 'Frequency f'),
    xUnit: 'Hz',
    traces: [
      { label: 'P_a(f)', color: '#38bdf8', unit: 'W', points: fs.map((f) => [f, at(f)?.pin ?? 0]) },
      { label: 'n(f)', color: '#fb923c', unit: 'min⁻¹', points: fs.map((f) => [f, at(f)?.n ?? 0]) },
    ],
    markerX: p.freqHz,
    markerY: op?.pin,
  };
  const ratio = op && op50 ? op.pin / op50.pin : NaN;
  return {
    cards: [
      card(L.speed, fmtRpm(op?.n ?? 0), 'orange'),
      card(bi('Couple ventilateur', 'عزم المروحة', 'Fan torque'), fmtNm(op?.torque ?? 0), 'amber'),
      card(L.pin, fmtW(op?.pin ?? 0), 'sky'),
      card(bi('Puissance vs 50 Hz', 'القدرة مقارنة بـ 50 Hz', 'Power vs 50 Hz'), fmtPct(ratio), 'emerald'),
    ],
    steps: [
      step(bi('Couple de ventilateur', 'عزم المروحة', 'Fan torque'), 'T = T_N·(n/n_N)²', `10 × (${Math.round(op?.n ?? 0)}/1450)²`, fmtNm(op?.torque ?? 0), 'amber'),
      step(bi('Puissance mécanique', 'القدرة الميكانيكية', 'Mechanical power'), 'P = T·Ω ∝ n³', `${f2(op?.torque ?? 0)} × ${f1(radsOf(op?.n ?? 0))}`, fmtW(op?.pmech ?? 0), 'emerald'),
      step(bi('Puissance absorbée', 'القدرة الممتصّة', 'Input power'), 'P_a = 3·V·I·cos φ', '—', fmtW(op?.pin ?? 0), 'sky'),
      step(bi('Économie par rapport à 50 Hz', 'التوفير مقارنة بـ 50 Hz', 'Saving versus 50 Hz'), 'P_a(f) / P_a(50 Hz)', `${f1(op?.pin ?? 0)} / ${f1(op50?.pin ?? 0)}`, fmtPct(ratio), 'emerald'),
    ],
    summary: `P ∝ n³ → ${fmtPct(ratio)} de la puissance à 50 Hz`,
    status: bi(
      `Pour un ventilateur ou une pompe centrifuge, le couple varie comme n² et la puissance comme n³ : à ${p.freqHz} Hz le moteur absorbe ${fmtPct(ratio)} de la puissance à 50 Hz. C’est la principale source d’économies des variateurs.`,
      `بالنسبة لمروحة أو مضخّة طاردة يتغيّر العزم مع n² والقدرة مع n³: عند ${p.freqHz} Hz يمتصّ المحرّك ${fmtPct(ratio)} من القدرة عند 50 Hz. وهذا أكبر مصدر لتوفير المغيّرات.`,
      `For a fan or centrifugal pump, torque varies as n² and power as n³: at ${p.freqHz} Hz the motor draws ${fmtPct(ratio)} of its 50 Hz power. This is where drives save the most energy.`
    ),
    plot,
    speedRpm: op?.n ?? 0,
    flow: clamp01((op?.i1 ?? 0) / 6),
    load: clamp01((op?.torque ?? 0) / 12),
    efficiency: op?.eff ?? 0,
    rotorDeg: 0,
    stalled: !op,
    labels: { f: `${p.freqHz} Hz`, n: fmtRpm(op?.n ?? 0), P: fmtW(op?.pin ?? 0), ns: fmtRpm(syncRpm(p.freqHz, p.polePairs)) },
  };
}

// ---------------------------------------------------------------------------
// 11. Étages de puissance : côté bas, côté haut, demi-pont, pont en H
// ---------------------------------------------------------------------------
/** Chute d’une diode Schottky de roue libre (SS54 vers 2 A). */
export const VF_SCHOTTKY = 0.45;
/** Chute de la diode interne (body diode) d’un MOSFET pendant le temps mort. */
export const VF_BODY = 0.8;
/** Durée d’un front de commutation (montée ou descente). */
export const T_SW = 50e-9;
/** Tension de commande grille-source visée. */
export const GATE_DRV = 10;

export const STAGE_INFO: Record<MotorStage, { name: BiText; short: string; switches: number; quadrants: number; cmds: BridgeCmd[] }> = {
  low: { name: bi('Côté bas (low side)', 'الجهة السفلى (low side)', 'Low side'), short: 'LS', switches: 1, quadrants: 1, cmds: ['fwd', 'coast'] },
  high: { name: bi('Côté haut (high side)', 'الجهة العليا (high side)', 'High side'), short: 'HS', switches: 1, quadrants: 1, cmds: ['fwd', 'coast'] },
  half: { name: bi('Demi-pont', 'نصف جسر', 'Half bridge'), short: '½H', switches: 2, quadrants: 2, cmds: ['fwd', 'brake', 'coast'] },
  full: { name: bi('Pont en H', 'جسر H', 'H-bridge'), short: 'H', switches: 4, quadrants: 4, cmds: ['fwd', 'rev', 'brake', 'coast'] },
};

export const CMD_INFO: Record<BridgeCmd, BiText> = {
  fwd: bi('Marche avant', 'دوران أمامي', 'Forward'),
  rev: bi('Marche arrière', 'دوران خلفي', 'Reverse'),
  brake: bi('Freinage', 'كبح', 'Brake'),
  coast: bi('Roue libre', 'دوران حرّ', 'Coast'),
};

/** Commande effectivement possible avec l’étage choisi. */
export function stageCmd(p: MotorSimParams): BridgeCmd {
  return STAGE_INFO[p.stage].cmds.includes(p.bridgeCmd) ? p.bridgeCmd : 'fwd';
}

/** Fraction de période passée en temps mort (deux fronts par période). */
export const deadFrac = (p: MotorSimParams) => Math.min(0.2, 2 * p.deadTimeNs * 1e-9 * p.pwmHz);

export interface StagePoint {
  /** f.c.é.m. (V) */
  e: number;
  w: number;
  iAvg: number;
  uAvg: number;
  sync: boolean;
  discontinuous: boolean;
  iMin: number;
  iMax: number;
  sample: (t: number) => { v: number; i: number };
  loss: { cond: number; fw: number; sw: number; total: number };
  stalled: boolean;
}

/** Régime établi du MCC alimenté en MLI par l’étage `stage` (marche avant). */
export function stageMotor(p: MotorSimParams, stage: MotorStage = p.stage, d = p.duty): StagePoint {
  const { supplyV: u, armatureOhm: r, kVs: k, pwmHz: f } = p;
  const lh = Math.max(1e-6, p.inductanceMH / 1000);
  const rds = p.rdsOnMohm / 1000;
  const need = (p.loadNm + p.frictionNm) / k;
  const T = 1 / f;
  if (stage === 'low' || stage === 'high') {
    // un interrupteur + diode de roue libre : le courant ne peut pas s’inverser
    const uOn = u - need * rds;
    const at = (e: number) => pwmSteady(uOn, r, lh, e, d, f, VF_SCHOTTKY);
    const stalled = d <= 0 || at(0).iAvg < need;
    const e = stalled ? 0 : bisect((x) => at(x).iAvg - need, 0, u, 60);
    const w = at(e);
    const i = w.iAvg;
    const cond = d * i * i * rds;
    const fw = VF_SCHOTTKY * i * (1 - d);
    const sw = u * i * T_SW * f;
    return { e, w: e / k, iAvg: i, uAvg: w.vAvg, sync: false, discontinuous: w.discontinuous, iMin: w.iMin, iMax: w.iMax, sample: w.sample, loss: { cond, fw, sw, total: cond + fw + sw }, stalled };
  }
  // demi-pont / pont en H : redressement synchrone, le courant peut s’inverser
  const n = stage === 'full' ? 2 : 1;
  const dt = deadFrac(p);
  const uAvg = d * u - n * need * rds - dt * (VF_BODY - need * rds);
  const stalled = uAvg - r * need <= 0;
  const e = stalled ? 0 : uAvg - r * need;
  const iAvg = stalled ? Math.max(0, uAvg) / r : need;
  const uOn = u - n * iAvg * rds;
  const uOff = -n * iAvg * rds;
  const tau = lh / r;
  const ton = d * T;
  const a1 = (uOn - e) / r;
  const a2 = (uOff - e) / r;
  const x1 = Math.exp(-ton / tau);
  const x2 = Math.exp(-(T - ton) / tau);
  const i0 = (a2 * (1 - x2) + x2 * a1 * (1 - x1)) / (1 - x1 * x2);
  const i1 = a1 + (i0 - a1) * x1;
  const sample = (t: number) => {
    const tt = ((t % T) + T) % T;
    return tt < ton ? { v: uOn, i: a1 + (i0 - a1) * Math.exp(-tt / tau) } : { v: uOff, i: a2 + (i1 - a2) * Math.exp(-(tt - ton) / tau) };
  };
  const cond = n * iAvg * iAvg * rds;
  const fw = dt * VF_BODY * iAvg;
  const sw = u * iAvg * T_SW * f;
  return { e, w: e / k, iAvg, uAvg, sync: true, discontinuous: false, iMin: Math.min(i0, i1), iMax: Math.max(i0, i1), sample, loss: { cond, fw, sw, total: cond + fw + sw }, stalled };
}

/** Pertes de l’étage (W) en fonction de α, à courant de charge fixé. */
export function stageLoss(p: MotorSimParams, stage: MotorStage, d: number): number {
  const i = (p.loadNm + p.frictionNm) / p.kVs;
  const rds = p.rdsOnMohm / 1000;
  const sw = p.supplyV * i * T_SW * p.pwmHz;
  if (stage === 'low' || stage === 'high') return d * i * i * rds + (1 - d) * VF_SCHOTTKY * i + sw;
  const n = stage === 'full' ? 2 : 1;
  return n * i * i * rds + deadFrac(p) * VF_BODY * i + sw;
}

/** Arrêt depuis la vitesse w0 : freinage (induit court-circuité) ou roue libre (induit ouvert). */
export function stageStop(p: MotorSimParams, w0: number, brake: boolean) {
  const rt = p.armatureOhm + (p.stage === 'full' ? 2 : 1) * (p.rdsOnMohm / 1000);
  const a = brake ? (p.kVs * p.kVs) / (p.inertia * rt) : 0;
  const b = (p.loadNm + p.frictionNm) / p.inertia;
  const tStop = w0 <= 0 ? 0 : a > 0 ? (b > 0 ? Math.log(1 + (a * w0) / b) / a : 5 / a) : b > 0 ? w0 / b : Infinity;
  const at = (t: number) => {
    if (t >= tStop) return 0;
    if (a > 0) return Math.max(0, (w0 + b / a) * Math.exp(-a * t) - b / a);
    return Math.max(0, w0 - b * t);
  };
  return { tStop, at, iPeak: brake ? (p.kVs * w0) / rt : 0, rt };
}

function simStage(p: MotorSimParams): MotorSimReadout {
  const info = STAGE_INFO[p.stage];
  const cmd = stageCmd(p);
  const s = stageMotor(p);
  const sign = cmd === 'rev' ? -1 : 1;
  const running = cmd === 'fwd' || cmd === 'rev';
  const bridge = p.stage === 'half' || p.stage === 'full';
  const nSeries = p.stage === 'full' ? 2 : 1;
  const rds = p.rdsOnMohm / 1000;
  const n = running ? sign * rpmOf(s.w) : 0;
  const coast = stageStop(p, s.w, false);
  const brk = stageStop(p, s.w, true);
  const stop = cmd === 'brake' ? brk : coast;
  const pm = Math.max(0, s.uAvg * s.iAvg);
  const eta = running && pm > 0 ? pm / (pm + s.loss.total) : NaN;
  const shoot = bridge && p.deadTimeNs < T_SW * 1e9;
  const iShort = p.supplyV / (2 * rds);
  const gate = p.stage === 'low' ? `V_GS = ${GATE_DRV} V` : `V_G = ${fmtV(p.supplyV + GATE_DRV)}`;
  const T = 1 / p.pwmHz;
  const ms = (t: number) => (Number.isFinite(t) ? `${(t * 1000).toFixed(1)} ms` : '∞');

  let plot: ScopePlot;
  if (!running) {
    const tEnd = Math.max(1e-3, 1.15 * Math.max(coast.tStop, cmd === 'brake' || bridge ? brk.tStop : 0));
    const ts = linspace(0, tEnd, 161);
    const traces: ScopeTrace[] = [{ label: 'coast', color: '#38bdf8', unit: 'min⁻¹', points: ts.map((t) => [t * 1000, rpmOf(coast.at(t))]) }];
    if (bridge) traces.unshift({ label: 'brake', color: '#fb923c', unit: 'min⁻¹', points: ts.map((t) => [t * 1000, rpmOf(brk.at(t))]) });
    plot = {
      title: bi('Arrêt du moteur : freinage contre roue libre', 'توقّف المحرّك: الكبح مقابل الدوران الحرّ', 'Stopping the motor: brake versus coast'),
      xLabel: bi('Temps t (ms)', 'الزمن t (ms)', 'Time t (ms)'),
      xUnit: 'ms',
      traces,
      markerX: stop.tStop * 1000,
      markerY: 0,
    };
  } else if (p.plotMode === 'alt') {
    const ds = linspace(0.02, 1, 50);
    plot = {
      title: bi('Pertes de l’étage selon α (même moteur, même charge)', 'ضياعات المرحلة بدلالة α (المحرّك والحمل نفسهما)', 'Stage losses versus α (same motor, same load)'),
      xLabel: bi('Rapport cyclique α', 'النسبة الدورية α', 'Duty cycle α'),
      xUnit: '%',
      traces: [
        { label: 'low/high side + diode', color: '#fbbf24', unit: 'W', points: ds.map((d) => [d * 100, stageLoss(p, 'low', d)]) },
        { label: 'half bridge', color: '#34d399', unit: 'W', points: ds.map((d) => [d * 100, stageLoss(p, 'half', d)]) },
        { label: 'H-bridge', color: '#a78bfa', unit: 'W', points: ds.map((d) => [d * 100, stageLoss(p, 'full', d)]) },
      ],
      markerX: p.duty * 100,
      markerY: s.loss.total,
    };
  } else {
    const ts = linspace(0, 3 * T, 241);
    plot = {
      title: bi('Tension et courant moteur sur 3 périodes', 'جهد المحرّك وتياره خلال 3 أدوار', 'Motor voltage and current over 3 periods'),
      xLabel: bi('Temps t (µs)', 'الزمن t (µs)', 'Time t (µs)'),
      xUnit: 'µs',
      traces: [
        { label: 'u_M(t)', color: '#fbbf24', unit: 'V', points: ts.map((t) => [t * 1e6, sign * s.sample(t).v]) },
        { label: 'i(t)', color: '#38bdf8', unit: 'A', points: ts.map((t) => [t * 1e6, sign * s.sample(t).i]) },
      ],
    };
  }

  const cards: MotorCard[] = running
    ? [
        card(bi('Tension moyenne ⟨u_M⟩', 'الجهد المتوسّط ⟨u_M⟩', 'Average voltage ⟨u_M⟩'), fmtV(sign * s.uAvg), 'amber'),
        card(L.speed, fmtRpm(n), 'orange'),
        card(bi('Courant moyen', 'التيار المتوسّط', 'Average current'), fmtA(sign * s.iAvg), 'sky'),
        card(bi('Pertes de l’étage', 'ضياعات المرحلة', 'Stage losses'), fmtW(s.loss.total), s.loss.total > 1 ? 'rose' : 'emerald'),
        card(bi('Rendement de l’étage', 'مردود المرحلة', 'Stage efficiency'), fmtPct(eta), 'emerald'),
      ]
    : [
        card(bi('Vitesse de départ', 'سرعة البداية', 'Initial speed'), fmtRpm(rpmOf(s.w)), 'orange'),
        card(bi('Temps d’arrêt', 'زمن التوقّف', 'Stopping time'), ms(stop.tStop), cmd === 'brake' ? 'emerald' : 'sky'),
        card(cmd === 'brake' ? bi('Pic de courant de freinage', 'ذروة تيار الكبح', 'Peak braking current') : bi('Courant moteur', 'تيار المحرّك', 'Motor current'), fmtA(cmd === 'brake' ? -brk.iPeak : 0), cmd === 'brake' ? 'rose' : 'stone'),
        card(cmd === 'brake' ? bi('Roue libre (comparaison)', 'دوران حرّ (للمقارنة)', 'Coast (for comparison)') : bi('Freinage (comparaison)', 'الكبح (للمقارنة)', 'Brake (for comparison)'), cmd === 'brake' ? ms(coast.tStop) : bridge ? ms(brk.tStop) : '—', 'stone'),
        card(bi('F.c.é.m. au départ', 'ق.ض.ك.ع عند البداية', 'Back-EMF at start'), fmtV(s.e), 'amber'),
      ];
  cards.push(
    card(bi('Commande de grille', 'أمر البوابة', 'Gate drive'), gate, p.stage === 'low' ? 'emerald' : 'amber'),
    card(bi('Quadrants', 'الأرباع', 'Quadrants'), `${info.quadrants}`, 'stone', bi(`${info.quadrants} · ${info.switches} transistor${info.switches > 1 ? 's' : ''}`, `${info.quadrants} · ${info.switches} ترانزستور`, `${info.quadrants} · ${info.switches} transistor${info.switches > 1 ? 's' : ''}`)),
    card(bi('Commande', 'الأمر', 'Command'), '', shoot ? 'rose' : 'stone', CMD_INFO[cmd])
  );

  const steps: InductorStep[] = [];
  if (running && !s.sync) {
    steps.push(
      step(bi('Tension moyenne (diode de roue libre)', 'الجهد المتوسّط (دايود عجلة حرّة)', 'Average voltage (freewheel diode)'), '⟨u⟩ = α·(U − I·R_DS) − (1 − α)·V_F', `${f2(p.duty)} × (${p.supplyV} − ${f2(s.iAvg)} × ${f3(rds)}) − ${f2(1 - p.duty)} × ${VF_SCHOTTKY}`, fmtV(s.uAvg), 'amber'),
      step(L.speed, 'Ω = (⟨u⟩ − R·I)/k', `(${f2(s.uAvg)} − ${p.armatureOhm} × ${f2(s.iAvg)}) / ${p.kVs}`, fmtRpm(rpmOf(s.w)), 'emerald'),
      step(bi('Conduction du transistor', 'توصيل الترانزستور', 'Transistor conduction'), 'P = α·I²·R_DS', `${f2(p.duty)} × ${f2(s.iAvg)}² × ${f3(rds)}`, fmtW(s.loss.cond), 'sky'),
      step(bi('Diode de roue libre', 'دايود العجلة الحرّة', 'Freewheel diode'), 'P = (1 − α)·V_F·I', `${f2(1 - p.duty)} × ${VF_SCHOTTKY} × ${f2(s.iAvg)}`, fmtW(s.loss.fw), 'rose'),
      step(bi('Commutation', 'التبديل', 'Switching'), 'P = U·I·t_c·f', `${p.supplyV} × ${f2(s.iAvg)} × 50 ns × ${p.pwmHz} Hz`, fmtW(s.loss.sw))
    );
  } else if (running) {
    steps.push(
      step(bi('Tension moyenne (redressement synchrone)', 'الجهد المتوسّط (تقويم متزامن)', 'Average voltage (synchronous rectification)'), `⟨u⟩ = α·U − ${nSeries}·I·R_DS − 2·t_m·f·(V_F − I·R_DS)`, `${f2(p.duty)} × ${p.supplyV} − ${nSeries} × ${f2(s.iAvg)} × ${f3(rds)} − ${f3(deadFrac(p))} × (${VF_BODY} − ${f3(s.iAvg * rds)})`, fmtV(s.uAvg), 'amber'),
      step(L.speed, 'Ω = (⟨u⟩ − R·I)/k', `(${f2(s.uAvg)} − ${p.armatureOhm} × ${f2(s.iAvg)}) / ${p.kVs}`, fmtRpm(rpmOf(s.w)), 'emerald'),
      step(bi('Conduction (toujours ' + nSeries + ' transistor' + (nSeries > 1 ? 's' : '') + ' en série)', 'التوصيل (دائماً ' + nSeries + ' ترانزستور على التوالي)', 'Conduction (always ' + nSeries + ' transistor' + (nSeries > 1 ? 's' : '') + ' in series)'), `P = ${nSeries}·I²·R_DS`, `${nSeries} × ${f2(s.iAvg)}² × ${f3(rds)}`, fmtW(s.loss.cond), 'sky'),
      step(bi('Diode interne pendant le temps mort', 'الدايود الداخلي أثناء الزمن الميت', 'Body diode during dead time'), 'P = 2·t_m·f·V_F·I', `2 × ${p.deadTimeNs} ns × ${p.pwmHz} Hz × ${VF_BODY} × ${f2(s.iAvg)}`, fmtW(s.loss.fw), 'rose'),
      step(bi('Commutation', 'التبديل', 'Switching'), 'P = U·I·t_c·f', `${p.supplyV} × ${f2(s.iAvg)} × 50 ns × ${p.pwmHz} Hz`, fmtW(s.loss.sw))
    );
  } else {
    const a = (p.kVs * p.kVs) / (p.inertia * brk.rt);
    const b2 = (p.loadNm + p.frictionNm) / p.inertia;
    steps.push(
      step(bi('Vitesse avant l’ordre', 'السرعة قبل الأمر', 'Speed before the command'), 'Ω₀ = (⟨u⟩ − R·I)/k', `(${f2(s.uAvg)} − ${p.armatureOhm} × ${f2(s.iAvg)}) / ${p.kVs}`, `${f1(s.w)} rad/s`, 'amber'),
      step(bi('Roue libre : seule la charge freine', 'دوران حرّ: الحمل وحده يكبح', 'Coast: only the load slows it'), 't = J·Ω₀/(T_L + T₀)', `${p.inertia} × ${f1(s.w)} / ${f3(p.loadNm + p.frictionNm)}`, ms(coast.tStop), 'sky')
    );
    if (bridge)
      steps.push(
        step(bi('Freinage : courant de court-circuit', 'الكبح: تيار القصر', 'Brake: short-circuit current'), 'I = −k·Ω₀/(R + n·R_DS)', `${p.kVs} × ${f1(s.w)} / ${f3(brk.rt)}`, fmtA(-brk.iPeak), 'rose'),
        step(bi('Freinage : temps d’arrêt', 'الكبح: زمن التوقّف', 'Brake: stopping time'), 't = ln(1 + a·Ω₀/b)/a, a = k²/(J·R_t), b = (T_L + T₀)/J', `a = ${f1(a)} s⁻¹, b = ${f1(b2)} rad/s²`, ms(brk.tStop), 'emerald')
      );
  }

  const STATUS: Record<MotorStage, BiText> = {
    low: bi(
      'Le transistor N relie le moteur à la masse : sa source est à 0 V, donc 10 V sur la grille suffisent (commande directe par un driver ou un microcontrôleur « logic level »). À l’ouverture, le courant de la bobine continue dans la diode de roue libre. Un seul sens de rotation, pas de freinage actif. Moteur à l’arrêt : ses deux bornes restent à +U.',
      'يصل ترانزستور N المحرّكَ بالأرضي: منبعه عند 0 V، فتكفي 10 V على البوابة (قيادة مباشرة من مشغّل أو متحكّم « logic level »). عند الفتح يستمرّ تيار الوشيعة في دايود العجلة الحرّة. اتجاه دوران واحد ولا كبح فعّال. والمحرّك متوقّف: يبقى طرفاه عند +U.',
      'The N-MOSFET ties the motor to ground: its source sits at 0 V, so 10 V on the gate is enough (direct drive from a driver or a logic-level microcontroller). At turn-off, the coil current carries on through the freewheel diode. One direction only, no active braking. Motor off: both its terminals stay at +U.'
    ),
    high: bi(
      `Le transistor relie le moteur au +U : la charge reste à la masse, ce qui est plus sûr (un fil du moteur qui touche le châssis ne le met pas en marche). Mais pour un N-MOS, la source monte jusqu’à U : il faut ${fmtV(p.supplyV + GATE_DRV)} sur la grille (bootstrap ou pompe de charge). Avec un P-MOS, il suffit de tirer la grille vers 0 V, au prix d’un R_DS(on) plus élevé.`,
      `يصل الترانزستور المحرّكَ بـ +U: يبقى الحمل على الأرضي وهذا أكثر أماناً (سلك محرّك يلمس الهيكل لا يشغّله). لكن منبع N-MOS يرتفع حتى U: يلزم ${fmtV(p.supplyV + GATE_DRV)} على البوابة (bootstrap أو مضخّة شحن). ومع P-MOS يكفي سحب البوابة نحو 0 V، مقابل R_DS(on) أكبر.`,
      `The switch ties the motor to +U: the load stays grounded, which is safer (a motor wire touching the chassis does not start it). But an N-MOSFET source rises to U: the gate needs ${fmtV(p.supplyV + GATE_DRV)} (bootstrap or charge pump). A P-MOSFET only needs its gate pulled to 0 V, at the cost of a higher R_DS(on).`
    ),
    half: bi(
      'Deux transistors en totem : quand le haut s’ouvre, le bas se ferme et remplace la diode (redressement synchrone) : la perte passe de V_F·I à I²·R_DS. Fermer le bas seul court-circuite l’induit : freinage actif. Un temps mort sépare les deux commandes pour éviter de court-circuiter l’alimentation.',
      'ترانزستوران في عمود: حين ينفتح العلوي يُغلق السفلي ويحلّ محلّ الدايود (تقويم متزامن): ينتقل الضياع من V_F·I إلى I²·R_DS. وإغلاق السفلي وحده يقصّر المتحرّض: كبح فعّال. ويفصل زمن ميت بين الأمرين لتجنّب قصر التغذية.',
      'Two transistors in a totem pole: when the top one opens, the bottom one closes and replaces the diode (synchronous rectification): the loss drops from V_F·I to I²·R_DS. Closing only the bottom one shorts the armature: active braking. A dead time separates the two commands to avoid shorting the supply.'
    ),
    full: bi(
      'Deux demi-ponts, le moteur au milieu : en fermant la diagonale Q1–Q4 ou Q2–Q3, on choisit le sens du courant, donc le sens de rotation. Les deux transistors du bas fermés = freinage ; tout ouvert = roue libre. C’est le seul étage 4 quadrants : avant, arrière, et freinage dans les deux sens.',
      'نصفا جسر والمحرّك في الوسط: بإغلاق القطر Q1–Q4 أو Q2–Q3 نختار اتجاه التيار، أي اتجاه الدوران. إغلاق الترانزستورين السفليين = كبح؛ وفتح الكل = دوران حرّ. إنها المرحلة الوحيدة ذات 4 أرباع: أمامي وخلفي وكبح في الاتجاهين.',
      'Two half bridges with the motor in between: closing diagonal Q1–Q4 or Q2–Q3 picks the current direction, hence the direction of rotation. Both bottom transistors on = brake; everything off = coast. It is the only four-quadrant stage: forward, reverse, and braking in both directions.'
    ),
  };

  return {
    cards,
    steps,
    summary: running ? `⟨u_M⟩ = ${fmtV(sign * s.uAvg)} → n = ${fmtRpm(n)} · P_étage = ${fmtW(s.loss.total)}` : `${CMD_INFO[cmd].fr} : t_arrêt = ${ms(stop.tStop)}`,
    status: STATUS[p.stage],
    warning: shoot
      ? bi(
          `Temps mort (${p.deadTimeNs} ns) plus court qu’un front de commutation (50 ns) : pendant un instant, les deux transistors d’un bras conduisent ensemble (shoot-through). Le courant de court-circuit atteint ≈ U/(2·R_DS) = ${fmtA(iShort)} : échauffement brutal, voire destruction.`,
          `الزمن الميت (${p.deadTimeNs} ns) أقصر من جبهة التبديل (50 ns): للحظة يوصل ترانزستورا الذراع معاً (shoot-through). يبلغ تيار القصر ≈ U/(2·R_DS) = ${fmtA(iShort)}: تسخين عنيف بل وإتلاف.`,
          `Dead time (${p.deadTimeNs} ns) shorter than a switching edge (50 ns): for an instant both transistors of a leg conduct together (shoot-through). The short-circuit current reaches ≈ U/(2·R_DS) = ${fmtA(iShort)}: violent heating, even destruction.`
        )
      : running && s.stalled
        ? bi('Rapport cyclique trop faible : le couple ne suffit pas à vaincre la charge.', 'النسبة الدورية ضعيفة جداً: العزم لا يكفي لتجاوز الحمل.', 'Duty cycle too low: the torque cannot overcome the load.')
        : undefined,
    plot,
    speedRpm: n,
    flow: running ? clamp01(s.iAvg / 5) : 0,
    load: clamp01(p.duty),
    efficiency: eta,
    rotorDeg: 0,
    stalled: running && s.stalled,
    labels: {
      U: `${p.supplyV} V`,
      alpha: `α = ${Math.round(p.duty * 100)} %`,
      u: fmtV(sign * s.uAvg),
      I: fmtA(running ? sign * s.iAvg : 0),
      n: fmtRpm(n),
      f: p.pwmHz >= 1000 ? `${+(p.pwmHz / 1000).toFixed(2)} kHz` : `${p.pwmHz} Hz`,
      P: fmtW(s.loss.total),
      cmd: CMD_INFO[cmd].fr,
      gate,
      stop: ms(stop.tStop),
    },
  };
}

// ---------------------------------------------------------------------------
// Dispatcher & report
// ---------------------------------------------------------------------------
export function computeMotorSimulation(p: MotorSimParams): MotorSimReadout {
  switch (p.topology) {
    case 'principle':
      return simPrinciple(p);
    case 'classification':
      return simClassification(p);
    case 'dc':
      return simDc(p);
    case 'induction':
      return simInduction(p);
    case 'synchronous':
      return simSynchronous(p);
    case 'stepper':
      return simStepper(p);
    case 'bldc':
      return simBldc(p);
    case 'efficiency':
      return simEfficiency(p);
    case 'drive':
      return simDrive(p);
    case 'stage':
      return simStage(p);
    case 'application':
    default:
      return simApplication(p);
  }
}

export function buildMotorReport(sim: MotorSimReadout, lang: Lang): VoltageCalcReport {
  return {
    headerTitle: lang === 'fr' ? 'Calcul pas à pas' : lang === 'ar' ? 'الحساب خطوة بخطوة' : 'Step-by-step calculation',
    summaryEquation: sim.summary,
    steps: sim.steps.map((s) => ({ label: s.label[lang], formula: s.formula, substitution: s.substitution, result: s.result, tone: s.tone })),
  };
}
