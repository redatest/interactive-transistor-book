// Modèles physiques de la filière « Diodes » (redressement, signal, LED, protection).
// Toutes les grandeurs internes sont en unités SI (V, A, Ω, F, H, s, Hz).
//
// Modèle de diode utilisé partout : Shockley avec résistance série,
//   V_D(I) = n·V_T·ln(1 + I/I_S) + R_S·I  −  2 mV/K × (T − 25 °C)
// où I_S est calé pour que la tension directe vaille la valeur typique de la fiche technique.
import { BiText, Lang } from '../types';
import { VoltageCalcReport } from './voltageCalculations';
import { fmtA, fmtOhm, fmtV, fmtW, fmtF, fmtH, fmtS, InductorStep, ScopePlot } from './inductorPhysics';

export { fmtA, fmtOhm, fmtV, fmtW, fmtF, fmtH, fmtS };

export const VT = 0.02585; // tension thermique à 25 °C
export const TC_VF = -0.002; // V/K

export type DiodeKind = '1N4148' | '1N4007' | '1N5819' | 'OA90' | 'LED-red' | 'LED-green' | 'LED-blue' | 'LED-white';

export interface DiodeSpec {
  kind: DiodeKind;
  name: BiText;
  /** Tension directe typique au courant de référence. */
  vfRef: number;
  iRef: number;
  n: number;
  rs: number;
  /** Tension inverse maximale répétitive. */
  vrrm: number;
  /** Courant direct moyen maximal. */
  ifMax: number;
  /** Courant de fuite inverse typique à 25 °C. */
  ir: number;
  led?: string;
}

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

export const DIODES: Record<DiodeKind, DiodeSpec> = {
  '1N4148': { kind: '1N4148', name: bi('1N4148 (signal, Si)', '1N4148 (إشارة، سيليسيوم)', '1N4148 (signal, Si)'), vfRef: 0.72, iRef: 0.01, n: 1.75, rs: 0.6, vrrm: 100, ifMax: 0.2, ir: 25e-9 },
  '1N4007': { kind: '1N4007', name: bi('1N4007 (redressement 1 A)', '1N4007 (تقويم 1 A)', '1N4007 (1 A rectifier)'), vfRef: 0.93, iRef: 1, n: 1.9, rs: 0.04, vrrm: 1000, ifMax: 1, ir: 50e-9 },
  '1N5819': { kind: '1N5819', name: bi('1N5819 (Schottky)', '1N5819 (شوتكي)', '1N5819 (Schottky)'), vfRef: 0.45, iRef: 1, n: 1.1, rs: 0.08, vrrm: 40, ifMax: 1, ir: 10e-6 },
  OA90: { kind: 'OA90', name: bi('OA90 (germanium)', 'OA90 (جرمانيوم)', 'OA90 (germanium)'), vfRef: 0.25, iRef: 0.001, n: 1.3, rs: 10, vrrm: 30, ifMax: 0.05, ir: 2e-6 },
  'LED-red': { kind: 'LED-red', name: bi('LED rouge', 'LED حمراء', 'Red LED'), vfRef: 1.95, iRef: 0.02, n: 2, rs: 2, vrrm: 5, ifMax: 0.03, ir: 1e-9, led: '#ef4444' },
  'LED-green': { kind: 'LED-green', name: bi('LED verte', 'LED خضراء', 'Green LED'), vfRef: 2.1, iRef: 0.02, n: 2, rs: 2, vrrm: 5, ifMax: 0.03, ir: 1e-9, led: '#22c55e' },
  'LED-blue': { kind: 'LED-blue', name: bi('LED bleue', 'LED زرقاء', 'Blue LED'), vfRef: 3.1, iRef: 0.02, n: 2.5, rs: 5, vrrm: 5, ifMax: 0.03, ir: 1e-9, led: '#3b82f6' },
  'LED-white': { kind: 'LED-white', name: bi('LED blanche', 'LED بيضاء', 'White LED'), vfRef: 3.2, iRef: 0.02, n: 2.5, rs: 5, vrrm: 5, ifMax: 0.03, ir: 1e-9, led: '#f8fafc' },
};
export const DIODE_KINDS = Object.keys(DIODES) as DiodeKind[];
export const isLed = (k: DiodeKind) => k.startsWith('LED');

/** Courant de saturation I_S qui donne V_F(I_ref) = vfRef à 25 °C. */
export function satCurrent(d: DiodeSpec): number {
  return d.iRef / Math.expm1((d.vfRef - d.rs * d.iRef) / (d.n * VT));
}

/** Tension directe pour un courant I ≥ 0. */
export function diodeVoltage(d: DiodeSpec, i: number, tempC = 25): number {
  if (i <= 0) return 0;
  return d.n * VT * Math.log1p(i / satCurrent(d)) + d.rs * i + TC_VF * (tempC - 25);
}

/**
 * Courant de fuite inverse à la température T. Ordre de grandeur classique : il double environ
 * tous les 10 K (valeur de la fiche donnée à 25 °C). Sert à montrer l'emballement d'une Schottky à chaud.
 */
export function leakAt(d: DiodeSpec, tempC = 25): number {
  return d.ir * Math.pow(2, (tempC - 25) / 10);
}

/** Courant pour une tension directe V (≥ 0), par dichotomie sur le modèle complet. */
export function diodeCurrent(d: DiodeSpec, v: number, tempC = 25): number {
  if (v <= 0) return 0;
  let lo = 0;
  let hi = Math.max(1e-12, v / Math.max(d.rs, 1e-3));
  if (diodeVoltage(d, hi, tempC) < v) hi = 1e3;
  for (let k = 0; k < 90; k++) {
    const m = (lo + hi) / 2;
    if (diodeVoltage(d, m, tempC) < v) lo = m;
    else hi = m;
  }
  return (lo + hi) / 2;
}

/** Résistance dynamique r_d = dV/dI au courant I. */
export function diodeDynamicResistance(d: DiodeSpec, i: number): number {
  return (d.n * VT) / (i + satCurrent(d)) + d.rs;
}

/** Point de fonctionnement de « E → R → diode » (E > 0 : sens direct). */
export function solveSeries(d: DiodeSpec, e: number, r: number, tempC = 25): { i: number; vd: number } {
  if (e <= 0) {
    const i = -Math.min(leakAt(d, tempC), Math.abs(e) / r);
    return { i, vd: e - r * i };
  }
  let lo = 0;
  let hi = e / r;
  for (let k = 0; k < 90; k++) {
    const m = (lo + hi) / 2;
    if (r * m + diodeVoltage(d, m, tempC) < e) lo = m;
    else hi = m;
  }
  const i = (lo + hi) / 2;
  return { i, vd: e - r * i };
}

/** Résistance série d'une LED : R = (E − V_F) / I. */
export function ledResistor(e: number, vf: number, i: number): number {
  return (e - vf) / i;
}

// ---------------------------------------------------------------------------
// Paramètres de simulation
// ---------------------------------------------------------------------------
export type DiodeTopology = 'dc' | 'rectifier' | 'clipper' | 'flyback';
export type RectMode = 'half' | 'bridge' | 'center';
export type ClipKind = 'shunt' | 'antiparallel' | 'biased' | 'clamp';
export type FlybackMode = 'none' | 'diode' | 'zener';

export interface DiodeSimParams {
  chapterId: number;
  exampleId: string;
  topology: DiodeTopology;
  plotMode: 'default' | 'alt';
  diode: DiodeKind;
  tempC: number;

  // ch. 1-3 : source continue + résistance
  sourceV: number;
  resistanceOhm: number;

  // ch. 4-6 : redressement
  rectMode: RectMode;
  amplitudeV: number; // crête du secondaire (par demi-enroulement en point milieu)
  freqHz: number;
  loadOhm: number;
  capUF: number;

  // ch. 7 : écrêteur
  clipKind: ClipKind;
  biasV: number;

  // ch. 8 : roue libre
  flyback: FlybackMode;
  coilmH: number;
  coilOhm: number;
  switchOn: boolean;
}

export function createDefaultDiodeParams(o: Partial<DiodeSimParams> = {}): DiodeSimParams {
  return {
    chapterId: 1,
    exampleId: '',
    topology: 'dc',
    plotMode: 'default',
    diode: '1N4148',
    tempC: 25,
    sourceV: 9,
    resistanceOhm: 1000,
    rectMode: 'half',
    amplitudeV: 12,
    freqHz: 50,
    loadOhm: 1000,
    capUF: 0,
    clipKind: 'antiparallel',
    biasV: 2,
    flyback: 'diode',
    coilmH: 500,
    coilOhm: 240,
    switchOn: false,
    ...o,
  };
}

// ---------------------------------------------------------------------------
// Sortie de simulation
// ---------------------------------------------------------------------------
export interface DiodeCard {
  label: BiText;
  value: string;
  valueBi?: BiText;
  tone: 'indigo' | 'amber' | 'sky' | 'emerald' | 'rose' | 'stone';
}

export interface DiodeSimReadout {
  cards: DiodeCard[];
  steps: InductorStep[];
  summary: string;
  status: BiText;
  warning?: BiText;
  plot: ScopePlot;
  /** 0..1 courant (vitesse d'animation). */
  flow: number;
  /** 0..1 ouverture du clapet (analogie). */
  open: number;
  /** La diode conduit en direct. */
  conducting: boolean;
  /** 0..1 luminosité de la LED éventuelle. */
  glow: number;
  /** 0..1 échauffement de la diode / de l'interrupteur. */
  heat: number;
  /** Valeurs utiles au dessin de la carte. */
  v: Record<string, number>;
}

const linspace = (a: number, b: number, n: number) => Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1));
const logspace = (a: number, b: number, n: number) => linspace(Math.log10(a), Math.log10(b), n).map((x) => 10 ** x);
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const mA = (i: number) => i * 1000;
const f2 = (v: number) => v.toFixed(2);

export function computeDiodeSimulation(p: DiodeSimParams): DiodeSimReadout {
  switch (p.topology) {
    case 'rectifier':
      return simRectifier(p);
    case 'clipper':
      return simClipper(p);
    case 'flyback':
      return simFlyback(p);
    case 'dc':
    default:
      return simDc(p);
  }
}

// ----- ch. 1-3 : E, R, une diode ------------------------------------------
function simDc(p: DiodeSimParams): DiodeSimReadout {
  const d = DIODES[p.diode];
  const E = p.sourceV;
  const R = p.resistanceOhm;
  const { i, vd } = solveSeries(d, E, R, p.tempC);
  const irT = leakAt(d, p.tempC);
  const fwd = i > 1e-6;
  const pd = Math.abs(vd * i);
  const pr = i * i * R;
  const led = isLed(p.diode);
  const over = i > d.ifMax;
  const revOver = E < 0 && -E > d.vrrm;
  const iMax = Math.max(1.4 * Math.abs(i), led ? 0.03 : 0.02, 1e-4);

  const curve = (k: DiodeKind, t = p.tempC) =>
    logspace(1e-7, iMax, 70)
      .map((x) => [diodeVoltage(DIODES[k], x, t), mA(x)] as [number, number])
      .filter(([v]) => v < 4);
  let plot: ScopePlot;
  if ((p.chapterId === 3 || p.chapterId === 9) && p.plotMode === 'alt') {
    const schottky = p.chapterId === 9;
    const fam: DiodeKind[] = schottky ? ['1N5819', '1N4007', '1N4148'] : ['OA90', '1N5819', '1N4148', 'LED-red', 'LED-blue'];
    const famColors = schottky ? ['#f59e0b', '#38bdf8', '#818cf8'] : ['#a3a3a3', '#f59e0b', '#818cf8', '#ef4444', '#3b82f6'];
    plot = {
      title: schottky
        ? bi('Schottky contre silicium : le même courant coûte moins de tension', 'شوتكي مقابل سيليسيوم: التيار نفسه يكلّف جهداً أقل', 'Schottky vs silicon: the same current costs less voltage')
        : bi('Familles de diodes : où commence la conduction ?', 'عائلات الدايودات: أين يبدأ التوصيل؟', 'Diode families: where does conduction start?'),
      xLabel: bi('Tension directe V_F', 'الجهد المباشر V_F', 'Forward voltage V_F'),
      xUnit: 'V',
      traces: fam.map((k, j) => ({
        label: `${k} (mA)`,
        color: famColors[j],
        unit: 'mA',
        points: logspace(1e-7, schottky ? 1.5 : 0.03, 70).map((x) => [diodeVoltage(DIODES[k], x, 25), mA(x)] as [number, number]),
      })),
      markerX: fwd ? vd : undefined,
      markerY: mA(i),
    };
  } else if (p.plotMode === 'alt') {
    plot = {
      title: bi('Échelle logarithmique : une droite de pente 1/(n·V_T)', 'سلّم لوغاريتمي: خط مستقيم ميله 1/(n·V_T)', 'Log scale: a straight line of slope 1/(n·V_T)'),
      xLabel: bi('Tension directe V_F', 'الجهد المباشر V_F', 'Forward voltage V_F'),
      xUnit: 'V',
      yLog: true,
      traces: [
        { label: `I @ ${p.tempC} °C (mA)`, color: '#818cf8', unit: 'mA', points: curve(p.diode) },
        ...(p.tempC !== 25 ? [{ label: 'I @ 25 °C (mA)', color: '#94a3b8', unit: 'mA', dashed: true, points: curve(p.diode, 25) }] : []),
      ],
      markerX: fwd ? vd : undefined,
      markerY: fwd ? mA(i) : undefined,
    };
  } else {
    const lim = mA(iMax) * 1.05;
    const vmax = Math.max(1.2, d.vfRef + 0.6);
    plot = {
      title: bi('Caractéristique I(V) et droite de charge', 'المميّزة I(V) وخط الحمل', 'I(V) characteristic and load line'),
      xLabel: bi('Tension V_AK', 'الجهد V_AK', 'Voltage V_AK'),
      xUnit: 'V',
      traces: [
        {
          label: 'I_D (mA)',
          color: '#818cf8',
          unit: 'mA',
          points: [[-Math.max(2, Math.abs(Math.min(E, 0)) + 1), -mA(irT)] as [number, number], [0, 0] as [number, number], ...curve(p.diode).filter(([v, y]) => v <= vmax && y <= lim)],
        },
        ...(p.tempC !== 25 ? [{ label: 'I_D 25 °C (mA)', color: '#94a3b8', unit: 'mA', dashed: true, points: curve(p.diode, 25).filter(([v, y]) => v <= vmax && y <= lim) }] : []),
        ...(E > 0
          ? [
              {
                label: '(E − V)/R',
                color: '#f59e0b',
                unit: 'mA',
                dashed: true,
                points: linspace(0, vmax, 40)
                  .map((x) => [x, mA((E - x) / R)] as [number, number])
                  .filter(([, y]) => y >= 0 && y <= lim),
              },
            ]
          : []),
      ],
      markerX: vd,
      markerY: mA(i),
    };
  }

  const steps: InductorStep[] = fwd
    ? [
        { label: bi('Diode passante : tension de seuil', 'دايود مارّ: جهد العتبة', 'Diode conducting: threshold voltage'), formula: led ? 'V_F ≈ 1,8 … 3,3 V (LED)' : 'V_F ≈ 0,6 … 0,7 V (Si)', substitution: `V_F(${fmtA(i)}) = ${f2(vd)} V`, result: fmtV(vd), tone: 'emerald' },
        { label: bi('Courant (loi des mailles)', 'التيار (قانون العروة)', 'Current (KVL)'), formula: 'I = (E − V_F) / R', substitution: `(${f2(E)} − ${f2(vd)}) / ${fmtOhm(R)}`, result: fmtA(i), tone: 'amber' },
        { label: bi('Puissances', 'القدرات', 'Powers'), formula: 'P_D = V_F·I · P_R = R·I²', substitution: `${f2(vd)} × ${fmtA(i)} · ${fmtOhm(R)} × ${fmtA(i)}²`, result: `${fmtW(pd)} · ${fmtW(pr)}`, tone: 'rose' },
      ]
    : [
        { label: bi('Diode bloquée (polarisation inverse)', 'دايود محجوب (انحياز عكسي)', 'Diode blocked (reverse bias)'), formula: 'I ≈ −I_R ≈ 0', substitution: `I_R ≈ ${fmtA(irT)}`, result: fmtA(i), tone: 'sky' },
        { label: bi('Toute la tension sur la diode', 'كل الجهد على الدايود', 'All the voltage across the diode'), formula: 'V_AK = E − R·I ≈ E', substitution: `${f2(E)} − ${fmtOhm(R)} × ${fmtA(i)}`, result: fmtV(vd), tone: 'emerald' },
        { label: bi('Tenue en tension inverse', 'تحمّل الجهد العكسي', 'Reverse voltage rating'), formula: '|V_AK| < V_RRM', substitution: `${f2(Math.abs(vd))} V < ${d.vrrm} V ?`, result: Math.abs(vd) < d.vrrm ? 'OK' : '✗', tone: Math.abs(vd) < d.vrrm ? 'emerald' : 'rose' },
      ];

  if (!fwd && p.chapterId === 9) {
    steps.push({
      label: bi('Puissance dissipée par la fuite', 'القدرة المبدّدة بسبب التسرّب', 'Power dissipated by the leakage'),
      formula: 'P_R = V_AK · I_R',
      substitution: `${f2(Math.abs(vd))} V × ${fmtA(Math.abs(i))}`,
      result: fmtW(Math.abs(vd * i)),
      tone: 'rose',
    });
  }

  const status = fwd
    ? bi(
        `Sens direct : la diode conduit, ${f2(vd)} V à ses bornes ; la résistance absorbe les ${f2(E - vd)} V restants et fixe I = ${fmtA(i)}.`,
        `الاتجاه المباشر: الدايود يمرّر، ${f2(vd)} V بين طرفيه؛ وتمتصّ المقاومة ${f2(E - vd)} V الباقية وتحدّد I = ${fmtA(i)}.`,
        `Forward: the diode conducts with ${f2(vd)} V across it; the resistor drops the remaining ${f2(E - vd)} V and sets I = ${fmtA(i)}.`
      )
    : E <= 0
    ? bi(
        `Sens inverse : la diode bloque, seul un courant de fuite de ${fmtA(irT)} circule ; la charge est protégée.`,
        `الاتجاه العكسي: الدايود يحجب ولا يمرّ إلا تيار تسرّب ${fmtA(irT)}؛ فالحمل محميّ.`,
        `Reverse: the diode blocks, only a ${fmtA(irT)} leakage current flows; the load is protected.`
      )
    : bi(`Tension trop faible pour franchir le seuil de la diode.`, `الجهد أضعف من عتبة الدايود.`, `Voltage too low to overcome the diode threshold.`);

  const warning = revOver
    ? bi(
        `Attention : ${f2(-E)} V en inverse dépasse V_RRM = ${d.vrrm} V : la jonction claque${led ? ' (une LED ne supporte que 5 V en inverse !)' : ''}.`,
        `تنبيه: ${f2(-E)} V عكسياً يتجاوز V_RRM = ${d.vrrm} V: تنهار الوصلة${led ? ' (لا يتحمّل الـ LED إلا 5 V عكسياً!)' : ''}.`,
        `Warning: ${f2(-E)} V reverse exceeds V_RRM = ${d.vrrm} V: the junction breaks down${led ? ' (an LED only withstands 5 V reverse!)' : ''}.`
      )
    : over
    ? bi(`Surintensité : ${fmtA(i)} > I_F max = ${fmtA(d.ifMax)}. Augmentez R.`, `تيار زائد: ${fmtA(i)} > I_F max = ${fmtA(d.ifMax)}. زِد R.`, `Over-current: ${fmtA(i)} > I_F max = ${fmtA(d.ifMax)}. Increase R.`)
    : undefined;

  return {
    cards: [
      { label: bi('Tension V_AK', 'الجهد V_AK', 'Voltage V_AK'), value: fmtV(vd), tone: 'indigo' },
      { label: bi('Courant I', 'التيار I', 'Current I'), value: fmtA(i), tone: 'amber' },
      { label: bi('Puissance diode', 'قدرة الدايود', 'Diode power'), value: fmtW(pd), tone: 'rose' },
      { label: bi('État', 'الحالة', 'State'), value: '', valueBi: fwd ? bi('Passante', 'مارّ', 'Conducting') : bi('Bloquée', 'محجوب', 'Blocked'), tone: 'stone' },
    ],
    steps,
    summary: `E = R·I + V_AK → ${f2(E)} V = ${fmtOhm(R)} × ${fmtA(i)} + ${f2(vd)} V`,
    status,
    warning,
    plot,
    flow: clamp01(Math.abs(i) / (led ? 0.02 : 0.015)),
    open: fwd ? clamp01(0.25 + i / 0.02) : 0,
    conducting: fwd,
    glow: led ? clamp01(i / 0.02) : 0,
    heat: clamp01(pd / (led ? 0.1 : 0.5) - 0.3),
    v: { E, R, vd, i, pd },
  };
}

// ----- ch. 4-6 : redressement + filtrage -----------------------------------
export interface RectifierResult {
  t: number[];
  vin: number[];
  vout: number[];
  id: number[];
  vd: number[];
  vdc: number;
  ripple: number;
  vpk: number;
  idPeak: number;
  idAvg: number;
  iload: number;
  piv: number;
  conduction: number;
  nDiodes: number;
}

/**
 * Simulation temporelle (Euler implicite) d'un redresseur sur charge R ∥ C. Chaque diode est
 * linéarisée autour d'un courant estimé (tangente du modèle de Shockley) ; l'enroulement a
 * 0,5 Ω de résistance. On simule 12 périodes et on garde les 2 dernières (régime établi).
 */
export function simulateRectifier(mode: RectMode, amp: number, f: number, rl: number, cF: number, kind: DiodeKind = '1N4007', wRes = 0.5): RectifierResult {
  const d = DIODES[kind];
  const nD = mode === 'bridge' ? 2 : 1;
  const iEst = Math.max(1e-4, (amp / rl) * (cF > 0 ? 4 : 1));
  const rd = diodeDynamicResistance(d, iEst);
  const von = diodeVoltage(d, iEst) - rd * iEst;
  const rTot = wRes + nD * rd;
  const vonTot = nD * Math.max(0, von);
  const T = 1 / f;
  const N = 1200;
  const dt = T / N;
  const cycles = cF > 0 ? Math.min(60, Math.max(12, Math.ceil((5 * rl * cF) / T))) : 3;
  let v = 0;
  const t: number[] = [];
  const vin: number[] = [];
  const vout: number[] = [];
  const id: number[] = [];
  const vd: number[] = [];
  const keepFrom = (cycles - 2) * N;
  const g = cF / dt;
  for (let k = 0; k <= cycles * N; k++) {
    const tt = k * dt;
    const s = amp * Math.sin(2 * Math.PI * f * tt);
    const drive = mode === 'half' ? s : Math.abs(s);
    let vn = (g * v + (drive - vonTot) / rTot) / (g + 1 / rl + 1 / rTot);
    let i = (drive - vonTot - vn) / rTot;
    if (i <= 0) {
      i = 0;
      vn = (g * v) / (g + 1 / rl);
    }
    v = vn;
    if (k >= keepFrom) {
      t.push((tt - keepFrom * dt) * 1000);
      vin.push(s);
      vout.push(v);
      // grandeurs de la diode D1 (celle qui conduit pendant l'alternance positive)
      const on1 = i > 0 && s > 0;
      const i1 = on1 ? i : 0;
      id.push(i1);
      let rev: number;
      if (mode === 'half' || mode === 'center') rev = s - v; // anode côté enroulement, cathode sur la sortie
      else rev = s > 0 ? s - v - vonTot / 2 : -(v + vonTot / 2); // pont : D1 bloquée voit ≈ −(V_out + V_F)
      vd.push(on1 ? diodeVoltage(d, i1) : Math.min(0, rev));
    }
  }
  const vdc = vout.reduce((a, b) => a + b, 0) / vout.length;
  const vmax = Math.max(...vout);
  const vmin = Math.min(...vout);
  const idPeak = Math.max(...id);
  const idMean = id.reduce((a, b) => a + b, 0) / id.length;
  const conduction = (id.filter((x) => x > 1e-6).length / id.length) * (mode === 'half' ? 1 : 2);
  const piv = -Math.min(...vd);
  return { t, vin, vout, id, vd, vdc, ripple: vmax - vmin, vpk: vmax, idPeak, idAvg: idMean, iload: vdc / rl, piv, conduction, nDiodes: mode === 'bridge' ? 4 : mode === 'center' ? 2 : 1 };
}

function simRectifier(p: DiodeSimParams): DiodeSimReadout {
  const cF = p.capUF * 1e-6;
  const r = simulateRectifier(p.rectMode, p.amplitudeV, p.freqHz, p.loadOhm, cF, p.diode);
  const d = DIODES[p.diode];
  const fr = p.rectMode === 'half' ? p.freqHz : 2 * p.freqHz;
  const nD = p.rectMode === 'bridge' ? 2 : 1;
  const vfTyp = diodeVoltage(d, Math.max(1e-4, r.idPeak * 0.6));
  const rippleApprox = cF > 0 ? r.iload / (fr * cF) : NaN;
  const vrms = Math.sqrt(r.vout.reduce((a, b) => a + b * b, 0) / r.vout.length);
  const acRipple = Math.sqrt(Math.max(0, vrms * vrms - r.vdc * r.vdc));
  const modeTxt: Record<RectMode, BiText> = {
    half: bi('simple alternance', 'نصف موجة', 'half-wave'),
    bridge: bi('pont de Graetz', 'جسر غريتز', 'Graetz bridge'),
    center: bi('point milieu', 'النقطة الوسطى', 'centre-tap'),
  };
  const pivNeed = p.rectMode === 'bridge' ? p.amplitudeV : cF > 0 || p.rectMode === 'center' ? 2 * p.amplitudeV : p.amplitudeV;

  const plot: ScopePlot =
    p.plotMode === 'alt'
      ? {
          title: bi('Courant et tension d’une diode', 'تيار دايود وجهده', 'Current and voltage of one diode'),
          xLabel: bi('Temps', 'الزمن', 'Time'),
          xUnit: 'ms',
          traces: [
            { label: 'i_D (mA)', color: '#f59e0b', unit: 'mA', points: r.t.map((x, k) => [x, mA(r.id[k])] as [number, number]) },
            { label: 'v_D (V)', color: '#818cf8', unit: 'V', points: r.t.map((x, k) => [x, r.vd[k]] as [number, number]) },
          ],
        }
      : {
          title: bi(`Entrée et sortie : ${modeTxt[p.rectMode].fr}`, `الدخل والخرج: ${modeTxt[p.rectMode].ar}`, `Input and output: ${modeTxt[p.rectMode].en}`),
          xLabel: bi('Temps', 'الزمن', 'Time'),
          xUnit: 'ms',
          traces: [
            { label: 'v_s (V)', color: '#94a3b8', unit: 'V', dashed: true, points: r.t.map((x, k) => [x, r.vin[k]] as [number, number]) },
            { label: 'v_out (V)', color: '#818cf8', unit: 'V', points: r.t.map((x, k) => [x, r.vout[k]] as [number, number]) },
            ...(p.rectMode !== 'half' ? [{ label: '|v_s| (V)', color: '#64748b', unit: 'V', dashed: true, points: r.t.map((x, k) => [x, Math.abs(r.vin[k])] as [number, number]) }] : []),
          ],
        };

  const steps: InductorStep[] = [
    {
      label: bi('Crête de sortie', 'قمّة الخرج', 'Output peak'),
      formula: p.rectMode === 'bridge' ? 'V̂_out = V̂_s − 2·V_F' : 'V̂_out = V̂_s − V_F',
      substitution: `${f2(p.amplitudeV)} − ${nD} × ${f2(vfTyp)}`,
      result: fmtV(r.vpk),
      tone: 'sky',
    },
    cF > 0
      ? { label: bi('Ondulation (approx.)', 'التموّج (تقريباً)', 'Ripple (approx.)'), formula: 'ΔV ≈ I / (f_r·C)', substitution: `${fmtA(r.iload)} / (${fr} Hz × ${fmtF(cF)})`, result: fmtV(rippleApprox), tone: 'amber' }
      : { label: bi('Valeur moyenne', 'القيمة المتوسطة', 'Mean value'), formula: p.rectMode === 'half' ? 'V_moy ≈ V̂_out / π' : 'V_moy ≈ 2·V̂_out / π', substitution: `${p.rectMode === 'half' ? '' : '2 × '}${f2(r.vpk)} / π`, result: fmtV(r.vdc), tone: 'amber' },
    { label: bi('Tension inverse max (PIV)', 'أقصى جهد عكسي (PIV)', 'Peak inverse voltage (PIV)'), formula: p.rectMode === 'bridge' ? 'PIV ≈ V̂_s' : cF > 0 || p.rectMode === 'center' ? 'PIV ≈ 2·V̂_s' : 'PIV ≈ V̂_s', substitution: `${f2(pivNeed)} V (${tr0(d.vrrm)})`, result: fmtV(r.piv), tone: r.piv < d.vrrm ? 'emerald' : 'rose' },
    { label: bi('Courant de crête diode', 'تيار ذروة الدايود', 'Diode peak current'), formula: 'î_D ≫ I_moy quand C est grand', substitution: `conduction ${(r.conduction * 100).toFixed(0)} %`, result: fmtA(r.idPeak), tone: 'rose' },
  ];

  const warning =
    r.piv > d.vrrm
      ? bi(`PIV = ${f2(r.piv)} V dépasse V_RRM = ${d.vrrm} V de la ${p.diode}.`, `PIV = ${f2(r.piv)} V يتجاوز V_RRM = ${d.vrrm} V للدايود ${p.diode}.`, `PIV = ${f2(r.piv)} V exceeds the ${p.diode} V_RRM = ${d.vrrm} V.`)
      : r.idAvg > d.ifMax
      ? bi(`Courant moyen par diode ${fmtA(r.idAvg)} > ${fmtA(d.ifMax)} : diode sous-dimensionnée.`, `التيار المتوسط لكل دايود ${fmtA(r.idAvg)} > ${fmtA(d.ifMax)}.`, `Mean current per diode ${fmtA(r.idAvg)} > ${fmtA(d.ifMax)}: diode undersized.`)
      : undefined;

  return {
    cards: [
      { label: bi('V_moy sortie', 'V_moy الخرج', 'Mean V_out'), value: fmtV(r.vdc), tone: 'indigo' },
      { label: bi('Ondulation crête-crête', 'التموّج قمّة-قمّة', 'Ripple pk-pk'), value: fmtV(r.ripple), tone: 'amber' },
      { label: bi('Courant de charge', 'تيار الحمل', 'Load current'), value: fmtA(r.iload), tone: 'emerald' },
      { label: bi('Crête diode / PIV', 'ذروة الدايود / PIV', 'Diode peak / PIV'), value: `${fmtA(r.idPeak)} · ${f2(r.piv)} V`, tone: 'rose' },
    ],
    steps,
    summary: `${modeTxt[p.rectMode].fr} · V̂_s = ${f2(p.amplitudeV)} V → V_moy = ${f2(r.vdc)} V, ΔV = ${f2(r.ripple)} V (${f2(acRipple)} V eff.)`,
    status: bi(
      cF > 0
        ? `Redressement ${modeTxt[p.rectMode].fr} filtré : C se recharge ${fr === p.freqHz ? 'une fois' : 'deux fois'} par période (${(r.conduction * 100).toFixed(0)} % du temps) et alimente seul la charge le reste du temps.`
        : `Redressement ${modeTxt[p.rectMode].fr} : la charge ne reçoit que ${p.rectMode === 'half' ? 'les alternances positives' : 'des bosses toutes du même signe'} ; la tension est unidirectionnelle mais pas continue.`,
      cF > 0
        ? `تقويم ${modeTxt[p.rectMode].ar} مع ترشيح: يُعاد شحن C ${fr === p.freqHz ? 'مرة' : 'مرتين'} في كل دور (${(r.conduction * 100).toFixed(0)} % من الوقت) ويغذّي الحمل وحده بقية الوقت.`
        : `تقويم ${modeTxt[p.rectMode].ar}: لا يتلقّى الحمل إلا ${p.rectMode === 'half' ? 'الأنصاف الموجبة' : 'حدبات كلها بالإشارة نفسها'}؛ الجهد أحادي الاتجاه لكنه غير مستمر.`,
      cF > 0
        ? `Filtered ${modeTxt[p.rectMode].en} rectifier: C recharges ${fr === p.freqHz ? 'once' : 'twice'} per period (${(r.conduction * 100).toFixed(0)} % of the time) and feeds the load alone the rest of the time.`
        : `${modeTxt[p.rectMode].en} rectifier: the load only receives ${p.rectMode === 'half' ? 'the positive half-cycles' : 'humps all of the same sign'}; the voltage is unidirectional but not DC.`
    ),
    warning,
    plot,
    flow: clamp01(r.iload / 0.1),
    open: clamp01(r.conduction * 2),
    conducting: r.idPeak > 1e-4,
    glow: 0,
    heat: clamp01((r.idAvg * vfTyp) / 0.8),
    v: { vdc: r.vdc, ripple: r.ripple, vpk: r.vpk, iload: r.iload, idPeak: r.idPeak, piv: r.piv, conduction: r.conduction },
  };
}
const tr0 = (vrrm: number) => `V_RRM ${vrrm} V`;

// ----- ch. 7 : écrêteurs et verrouillage ----------------------------------
/** Sortie instantanée d'un écrêteur à diode(s) en dérivation, R série, sans charge. */
export function clipperOut(kind: ClipKind, vin: number, r: number, bias: number, dk: DiodeKind = '1N4148'): number {
  const d = DIODES[dk];
  const iD = (v: number) => {
    if (kind === 'shunt') return v > 0 ? diodeCurrent(d, v) : 0;
    if (kind === 'biased') return v > bias ? diodeCurrent(d, v - bias) : 0;
    return v >= 0 ? diodeCurrent(d, v) : -diodeCurrent(d, -v); // antiparallèle
  };
  let lo = Math.min(0, vin);
  let hi = Math.max(0, vin);
  for (let k = 0; k < 70; k++) {
    const m = (lo + hi) / 2;
    if ((vin - m) / r - iD(m) > 0) lo = m;
    else hi = m;
  }
  return (lo + hi) / 2;
}

function simClipper(p: DiodeSimParams): DiodeSimReadout {
  const d = DIODES[p.diode];
  const A = p.amplitudeV;
  const R = p.resistanceOhm;
  const T = 1000 / p.freqHz;
  const ts = linspace(0, 2 * T, 240);
  const vfC = diodeVoltage(d, 1e-3);
  let outs: number[];
  let ids: number[];
  if (p.clipKind === 'clamp') {
    // C en série puis diode vers la masse : C se charge à V̂ − V_F, la sortie est décalée vers le bas
    const shift = Math.max(0, A - vfC);
    outs = ts.map((t) => A * Math.sin((2 * Math.PI * t) / T) - shift);
    ids = outs.map((v) => (v > vfC * 0.98 ? 0.2 : 0));
  } else {
    outs = ts.map((t) => clipperOut(p.clipKind, A * Math.sin((2 * Math.PI * t) / T), R, p.biasV, p.diode));
    ids = ts.map((t, k) => (A * Math.sin((2 * Math.PI * t) / T) - outs[k]) / R);
  }
  const ins = ts.map((t) => A * Math.sin((2 * Math.PI * t) / T));
  const vmax = Math.max(...outs);
  const vmin = Math.min(...outs);
  const iPk = Math.max(...ids.map(Math.abs));
  const clipping = p.clipKind === 'clamp' ? true : vmax < A * 0.97 || vmin > -A * 0.97;
  const kindTxt: Record<ClipKind, BiText> = {
    shunt: bi('une diode en dérivation', 'دايود واحد على التوازي', 'one shunt diode'),
    antiparallel: bi('deux diodes tête-bêche', 'دايودان متعاكسان', 'two antiparallel diodes'),
    biased: bi('diode polarisée par V_ref', 'دايود منحاز بـ V_ref', 'diode biased by V_ref'),
    clamp: bi('verrouillage (C + diode)', 'تثبيت المستوى (C + دايود)', 'clamp (C + diode)'),
  };
  const plot: ScopePlot =
    p.plotMode === 'alt' && p.clipKind !== 'clamp'
      ? {
          title: bi('Caractéristique de transfert v_out(v_in)', 'مميّزة التحويل v_out(v_in)', 'Transfer characteristic v_out(v_in)'),
          xLabel: bi('Entrée v_in', 'الدخل v_in', 'Input v_in'),
          xUnit: 'V',
          traces: [
            { label: 'v_out (V)', color: '#818cf8', unit: 'V', points: linspace(-A, A, 120).map((x) => [x, clipperOut(p.clipKind, x, R, p.biasV, p.diode)] as [number, number]) },
            { label: 'v_out = v_in', color: '#94a3b8', unit: 'V', dashed: true, points: [[-A, -A], [A, A]] },
          ],
        }
      : {
          title: bi(`Signal écrêté : ${kindTxt[p.clipKind].fr}`, `الإشارة المقصوصة: ${kindTxt[p.clipKind].ar}`, `Clipped signal: ${kindTxt[p.clipKind].en}`),
          xLabel: bi('Temps', 'الزمن', 'Time'),
          xUnit: 'ms',
          traces: [
            { label: 'v_in (V)', color: '#94a3b8', unit: 'V', dashed: true, points: ts.map((t, k) => [t, ins[k]] as [number, number]) },
            { label: 'v_out (V)', color: '#818cf8', unit: 'V', points: ts.map((t, k) => [t, outs[k]] as [number, number]) },
          ],
        };
  const steps: InductorStep[] =
    p.clipKind === 'clamp'
      ? [
          { label: bi('Charge de C au premier sommet', 'شحن C عند أول قمّة', 'C charges at the first peak'), formula: 'V_C = V̂ − V_F', substitution: `${f2(A)} − ${f2(vfC)}`, result: fmtV(A - vfC), tone: 'sky' },
          { label: bi('Sortie décalée', 'الخرج المُزاح', 'Shifted output'), formula: 'v_out = v_in − V_C', substitution: `[${f2(-A)} ; ${f2(A)}] − ${f2(A - vfC)}`, result: `${f2(vmin)} … ${f2(vmax)} V`, tone: 'emerald' },
        ]
      : [
          { label: bi('Seuil d’écrêtage', 'عتبة القصّ', 'Clipping threshold'), formula: p.clipKind === 'biased' ? 'V_clip = V_ref + V_F' : 'V_clip ≈ ±V_F', substitution: p.clipKind === 'biased' ? `${f2(p.biasV)} + ${f2(vfC)}` : `V_F ≈ ${f2(vfC)} V`, result: `${f2(vmin)} … ${f2(vmax)} V`, tone: 'sky' },
          { label: bi('Courant de crête dans la diode', 'تيار الذروة في الدايود', 'Peak diode current'), formula: 'î = (V̂ − V_clip) / R', substitution: `(${f2(A)} − ${f2(Math.max(Math.abs(vmax), Math.abs(vmin)))}) / ${fmtOhm(R)}`, result: fmtA(iPk), tone: 'amber' },
        ];
  return {
    cards: [
      { label: bi('Sortie max', 'أقصى خرج', 'Output max'), value: fmtV(vmax), tone: 'indigo' },
      { label: bi('Sortie min', 'أدنى خرج', 'Output min'), value: fmtV(vmin), tone: 'sky' },
      { label: bi('Crête d’entrée', 'قمّة الدخل', 'Input peak'), value: fmtV(A), tone: 'stone' },
      { label: bi('Courant diode crête', 'تيار الدايود الأقصى', 'Peak diode current'), value: p.clipKind === 'clamp' ? '≈ 0' : fmtA(iPk), tone: 'amber' },
    ],
    steps,
    summary: `${kindTxt[p.clipKind].fr} : v_out ∈ [${f2(vmin)} ; ${f2(vmax)}] V pour v_in = ±${f2(A)} V`,
    status:
      p.clipKind === 'clamp'
        ? bi(
            `Verrouillage : la forme du signal est intacte, mais tout est décalé de ${f2(-(A - vfC))} V ; le sommet est « collé » à +${f2(vfC)} V.`,
            `تثبيت المستوى: شكل الإشارة سليم، لكن كلّها مُزاحة بـ ${f2(-(A - vfC))} V؛ والقمّة « ملتصقة » بـ +${f2(vfC)} V.`,
            `Clamp: the waveform is intact but shifted by ${f2(-(A - vfC))} V; its top is “clamped” at +${f2(vfC)} V.`
          )
        : clipping
        ? bi(`Écrêtage : au-delà du seuil la diode conduit et dérive l’excédent dans R ; la sortie ne dépasse pas ${f2(Math.max(vmax, -vmin))} V.`, `القصّ: بعد العتبة يمرّر الدايود ويحوّل الفائض إلى R؛ لا يتجاوز الخرج ${f2(Math.max(vmax, -vmin))} V.`, `Clipping: beyond the threshold the diode conducts and diverts the excess into R; the output never exceeds ${f2(Math.max(vmax, -vmin))} V.`)
        : bi('Signal trop faible : les diodes restent bloquées, la sortie recopie l’entrée.', 'الإشارة ضعيفة: تبقى الدايودات محجوبة ويعيد الخرج نسخ الدخل.', 'Signal too small: the diodes stay off, the output copies the input.'),
    warning: iPk > d.ifMax ? bi(`Courant de crête ${fmtA(iPk)} > ${fmtA(d.ifMax)} : augmentez R.`, `تيار الذروة ${fmtA(iPk)} > ${fmtA(d.ifMax)}: زِد R.`, `Peak current ${fmtA(iPk)} > ${fmtA(d.ifMax)}: increase R.`) : undefined,
    plot,
    flow: clamp01(iPk / 0.01),
    open: clipping ? 0.7 : 0.05,
    conducting: clipping,
    glow: 0,
    heat: 0,
    v: { vmax, vmin, A, iPk, vf: vfC },
  };
}

// ----- ch. 8 : diode de roue libre -----------------------------------------
export interface FlybackResult {
  t: number[];
  i: number[];
  vsw: number[];
  vPeak: number;
  tRelease: number;
  energy: number;
  i0: number;
  eSwitch: number;
}

export const SWITCH_VBR = 60; // avalanche C-E du transistor de commande (BC337 ≈ 50…60 V)
export const C_PAR = 150e-12; // capacité parasite bobine + transistor
export const ZENER_CLAMP = 24;

/** Coupure du courant d'une bobine (relais) à t = 0 selon la protection choisie. */
export function simulateFlyback(vs: number, l: number, r: number, mode: FlybackMode, dk: DiodeKind = '1N4148'): FlybackResult {
  const d = DIODES[dk];
  const i0 = vs / r;
  const tau = l / r;
  const energy = 0.5 * l * i0 * i0;
  const vIdeal = vs + i0 * Math.sqrt(l / C_PAR);
  // tension de blocage pendant la décroissance du courant
  const vClamp = mode === 'diode' ? vs + diodeVoltage(d, i0) : mode === 'zener' ? vs + ZENER_CLAMP + diodeVoltage(d, i0) : Math.min(vIdeal, SWITCH_VBR);
  const tEnd = mode === 'diode' ? 5 * tau : Math.max(4 * tau * 0.3, (l * i0) / Math.max(1e-3, vClamp - vs) * 3);
  const ts = linspace(-0.15 * tEnd, tEnd, 500);
  const it: number[] = [];
  const vt: number[] = [];
  let tRelease = 0;
  // décroissance : L di/dt = −(R·i + (V_clamp − V_s))
  const vex = vClamp - vs; // tension « en trop » qui freine le courant
  for (const t of ts) {
    if (t < 0) {
      it.push(i0);
      vt.push(0.1);
      continue;
    }
    let i: number;
    if (mode === 'diode') {
      const vf = diodeVoltage(d, i0 * 0.5);
      i = Math.max(0, (i0 + vf / r) * Math.exp(-t / tau) - vf / r);
    } else {
      i = Math.max(0, (i0 + vex / r) * Math.exp(-t / tau) - vex / r);
    }
    if (i > 0) tRelease = t;
    it.push(i);
    vt.push(i > 1e-6 ? (mode === 'diode' ? vs + diodeVoltage(d, i) : vClamp) : vs);
  }
  // énergie dissipée dans l'interrupteur (avalanche) quand rien ne la récupère
  const eSwitch = mode === 'none' && vIdeal > SWITCH_VBR ? energy : 0;
  return { t: ts, i: it, vsw: vt, vPeak: mode === 'none' ? vClamp : Math.max(...vt), tRelease, energy, i0, eSwitch };
}

function simFlyback(p: DiodeSimParams): DiodeSimReadout {
  const L = p.coilmH / 1000;
  const R = p.coilOhm;
  const Vs = p.sourceV;
  const r = simulateFlyback(Vs, L, R, p.flyback, p.diode);
  const tau = L / R;
  const ms = (s: number) => s * 1000;
  const modeTxt: Record<FlybackMode, BiText> = {
    none: bi('sans protection', 'بدون حماية', 'unprotected'),
    diode: bi('diode de roue libre', 'دايود العجلة الحرّة', 'freewheel diode'),
    zener: bi('diode + Zener 24 V', 'دايود + زينر 24 V', 'diode + 24 V Zener'),
  };
  const vIdeal = Vs + r.i0 * Math.sqrt(L / C_PAR);
  const plot: ScopePlot = {
    title: bi(`Ouverture de l’interrupteur : ${modeTxt[p.flyback].fr}`, `فتح القاطع: ${modeTxt[p.flyback].ar}`, `Switch opening: ${modeTxt[p.flyback].en}`),
    xLabel: bi('Temps après l’ouverture', 'الزمن بعد الفتح', 'Time after opening'),
    xUnit: 'ms',
    traces:
      p.plotMode === 'alt'
        ? [{ label: 'v_CE (V)', color: '#f43f5e', unit: 'V', points: r.t.map((x, k) => [ms(x), r.vsw[k]] as [number, number]) }]
        : [
            { label: 'i_L (mA)', color: '#f59e0b', unit: 'mA', points: r.t.map((x, k) => [ms(x), mA(r.i[k])] as [number, number]) },
            { label: 'v_CE (V)', color: '#f43f5e', unit: 'V', points: r.t.map((x, k) => [ms(x), r.vsw[k]] as [number, number]) },
          ],
  };
  const steps: InductorStep[] = [
    { label: bi('Courant établi dans la bobine', 'التيار المستقرّ في الوشيعة', 'Steady coil current'), formula: 'I₀ = V_s / R_bobine', substitution: `${f2(Vs)} / ${fmtOhm(R)}`, result: fmtA(r.i0), tone: 'amber' },
    { label: bi('Énergie magnétique stockée', 'الطاقة المغناطيسية المخزّنة', 'Stored magnetic energy'), formula: 'W = ½·L·I₀²', substitution: `0,5 × ${fmtH(L)} × ${fmtA(r.i0)}²`, result: `${(r.energy * 1000).toFixed(3)} mJ`, tone: 'sky' },
    p.flyback === 'none'
      ? { label: bi('Surtension sans diode', 'فرط الجهد بدون دايود', 'Spike without a diode'), formula: 'v = V_s + I₀·√(L/C_p) → avalanche', substitution: `${f2(Vs)} + ${fmtA(r.i0)} × √(${fmtH(L)} / 150 pF) = ${fmtV(vIdeal)}`, result: `${SWITCH_VBR} V (${tr(SWITCH_VBR)})`, tone: 'rose' }
      : { label: bi('Tension sur l’interrupteur', 'الجهد على القاطع', 'Voltage on the switch'), formula: p.flyback === 'diode' ? 'v_CE = V_s + V_F' : 'v_CE = V_s + V_Z + V_F', substitution: p.flyback === 'diode' ? `${f2(Vs)} + ${f2(r.vPeak - Vs)}` : `${f2(Vs)} + ${ZENER_CLAMP} + V_F`, result: fmtV(r.vPeak), tone: 'emerald' },
    { label: bi('Durée de décroissance du courant', 'مدّة تناقص التيار', 'Current decay time'), formula: p.flyback === 'diode' ? '≈ 3…5 τ, τ = L/R' : 't ≈ L·I₀ / (v − V_s)', substitution: `τ = ${fmtS(tau)}`, result: fmtS(r.tRelease), tone: 'sky' },
  ];
  const status: Record<FlybackMode, BiText> = {
    none: bi(
      `Sans diode, la bobine force son courant à continuer : la tension monte jusqu’à l’avalanche du transistor (${SWITCH_VBR} V) qui absorbe ${(r.energy * 1000).toFixed(2)} mJ à chaque coupure.`,
      `بدون دايود تفرض الوشيعة استمرار تيارها: يرتفع الجهد حتى انهيار الترانزستور (${SWITCH_VBR} V) الذي يمتصّ ${(r.energy * 1000).toFixed(2)} mJ عند كل قطع.`,
      `Without a diode the coil forces its current to keep flowing: the voltage rises until the transistor avalanches (${SWITCH_VBR} V) and absorbs ${(r.energy * 1000).toFixed(2)} mJ at every turn-off.`
    ),
    diode: bi(
      `La diode offre un chemin au courant de la bobine : v_CE ne dépasse pas ${f2(r.vPeak)} V, mais le courant décroît lentement (τ = ${fmtS(tau)}) : le relais retombe plus tard.`,
      `يوفّر الدايود مساراً لتيار الوشيعة: لا يتجاوز v_CE ${f2(r.vPeak)} V، لكن التيار يتناقص ببطء (τ = ${fmtS(tau)}): فيتأخّر تحرّر المرحّل.`,
      `The diode gives the coil current a path: v_CE never exceeds ${f2(r.vPeak)} V, but the current decays slowly (τ = ${fmtS(tau)}): the relay releases later.`
    ),
    zener: bi(
      `Diode + Zener : la tension est bornée à ${f2(r.vPeak)} V (sous l’avalanche) et le courant s’annule vite (${fmtS(r.tRelease)}) : relâchement rapide et transistor protégé.`,
      `دايود + زينر: الجهد محدود عند ${f2(r.vPeak)} V (دون الانهيار) والتيار ينعدم بسرعة (${fmtS(r.tRelease)}): تحرّر سريع وترانزستور محميّ.`,
      `Diode + Zener: the voltage is limited to ${f2(r.vPeak)} V (below avalanche) and the current dies quickly (${fmtS(r.tRelease)}): fast release and a protected transistor.`
    ),
  };
  return {
    cards: [
      { label: bi('Courant bobine I₀', 'تيار الوشيعة I₀', 'Coil current I₀'), value: fmtA(r.i0), tone: 'amber' },
      { label: bi('Pic sur v_CE', 'ذروة v_CE', 'v_CE peak'), value: fmtV(r.vPeak), tone: p.flyback === 'none' ? 'rose' : 'emerald' },
      { label: bi('Énergie ½LI²', 'الطاقة ½LI²', 'Energy ½LI²'), value: `${(r.energy * 1000).toFixed(2)} mJ`, tone: 'sky' },
      { label: bi('Retombée du courant', 'تلاشي التيار', 'Current release'), value: fmtS(r.tRelease), tone: 'indigo' },
    ],
    steps,
    summary: `v_CE,max = ${f2(r.vPeak)} V · W = ½·L·I² = ${(r.energy * 1000).toFixed(3)} mJ · τ = L/R = ${fmtS(tau)}`,
    status: status[p.flyback],
    warning:
      p.flyback === 'none'
        ? bi(
            `Surtension destructrice : sans protection, la tension théorique atteindrait ${fmtV(vIdeal)} ; le transistor claque à chaque coupure.`,
            `فرط جهد مدمّر: بدون حماية يبلغ الجهد النظري ${fmtV(vIdeal)}؛ وينهار الترانزستور عند كل قطع.`,
            `Destructive spike: unprotected, the theoretical voltage would reach ${fmtV(vIdeal)}; the transistor breaks down at every turn-off.`
          )
        : undefined,
    plot,
    flow: p.switchOn ? clamp01(r.i0 / 0.06) : 0,
    open: p.flyback === 'none' ? 0 : 0.8,
    conducting: !p.switchOn && p.flyback !== 'none',
    glow: 0,
    heat: p.flyback === 'none' ? 0.9 : 0,
    v: { i0: r.i0, vPeak: r.vPeak, energy: r.energy, tRelease: r.tRelease, tau },
  };
}
const tr = (v: number) => `BV_CEO ≈ ${v} V`;

// ---------------------------------------------------------------------------
// Outils
// ---------------------------------------------------------------------------
export const E12 = [1, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2];
/** Valeur E12 la plus proche supérieure ou égale (pour ne pas dépasser le courant visé). */
export function nextE12(r: number): number {
  if (!(r > 0)) return 0;
  const dec = 10 ** Math.floor(Math.log10(r));
  for (const m of E12) if (m * dec >= r * 0.9999) return +(m * dec).toPrecision(3);
  return 10 * dec;
}

/** Capacité de filtrage pour une ondulation donnée : C = I / (f_r · ΔV). */
export function smoothingCap(iLoad: number, fr: number, ripple: number): number {
  return iLoad / (fr * ripple);
}

export function buildDiodeReport(sim: DiodeSimReadout, lang: Lang): VoltageCalcReport {
  return {
    headerTitle: lang === 'fr' ? 'Calcul pas à pas' : lang === 'ar' ? 'الحساب خطوة بخطوة' : 'Step-by-step calculation',
    summaryEquation: sim.summary,
    steps: sim.steps.map((s) => ({ label: s.label[lang], formula: s.formula, substitution: s.substitution, result: s.result, tone: s.tone })),
  };
}
