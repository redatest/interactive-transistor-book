// Modèles physiques de la filière « Condensateurs ».
// Grandeurs internes en unités SI (V, A, Ω, F, H, s, Hz, J, W) ; capacités saisies en µF.
//
//  - condensateur plan : C = N·ε0·εr·A/d, Q = C·U, E = U/d ;
//  - i = C·du/dt sur des formes d’onde exactes (triangle, sinus, trapèze) ;
//  - charge RC : u_C = U(1 − e^(−t/τ)), énergie stockée ½CU² et énergie perdue dans R ;
//  - régime sinusoïdal : X_C = 1/(ωC), impédances complexes ;
//  - condensateur réel : Z = ESR + jωESL + (R_fuite ∥ 1/(jωC)) ;
//  - lissage : simulation pas à pas du pont redresseur + condensateur réservoir.
import { BiText, Lang } from '../types';
import { VoltageCalcReport } from './voltageCalculations';
import { InductorStep, ScopePlot, ScopeTrace } from './inductorPhysics';

export const EPS0 = 8.854187817e-12;
const TAU = 2 * Math.PI;

export type CapTopology = 'principle' | 'capacitance' | 'didt' | 'energy' | 'combination' | 'dc-ac' | 'reactance' | 'rc' | 'real' | 'application';

export interface CapSimParams {
  chapterId: number;
  exampleId: string;
  topology: CapTopology;
  plotMode: 'default' | 'alt';
  // geometry
  areaCm2: number;
  gapUm: number;
  epsR: number;
  layers: number;
  connected: boolean;
  // generic circuit
  supplyV: number;
  capUF: number;
  resOhm: number;
  freqHz: number;
  // i = C du/dt
  wave: 'triangle' | 'sine' | 'square';
  riseUs: number;
  // combination
  c1UF: number;
  c2UF: number;
  c3UF: number;
  combo: 'series' | 'parallel' | 'mixed';
  ratedV: number;
  // DC / AC
  sourceMode: 'dc' | 'ac' | 'mixed';
  dcOffsetV: number;
  // RC transient
  rcMode: 'charge' | 'discharge' | 'square';
  squareHz: number;
  // real capacitor
  esrOhm: number;
  eslNH: number;
  leakMOhm: number;
  rippleA: number;
  // applications
  app: 'smoothing' | 'timer' | 'lowpass';
  loadA: number;
  transformerV: number;
}

export function createDefaultCapParams(overrides: Partial<CapSimParams> = {}): CapSimParams {
  return {
    chapterId: 1,
    exampleId: '',
    topology: 'principle',
    plotMode: 'default',
    areaCm2: 100,
    gapUm: 1000,
    epsR: 1,
    layers: 1,
    connected: true,
    supplyV: 100,
    capUF: 100,
    resOhm: 100,
    freqHz: 50,
    wave: 'triangle',
    riseUs: 1,
    c1UF: 10,
    c2UF: 22,
    c3UF: 47,
    combo: 'parallel',
    ratedV: 16,
    sourceMode: 'dc',
    dcOffsetV: 5,
    rcMode: 'charge',
    squareHz: 1000,
    esrOhm: 0.05,
    eslNH: 20,
    leakMOhm: 0.1,
    rippleA: 2,
    app: 'smoothing',
    loadA: 0.5,
    transformerV: 12,
    ...overrides,
  };
}

// ---------------------------------------------------------------------------
// Formatting & helpers
// ---------------------------------------------------------------------------
export function eng(value: number, unit: string, digits = 3): string {
  if (!Number.isFinite(value)) return `∞ ${unit}`;
  const a = Math.abs(value);
  if (a < 1e-15) return `0 ${unit}`;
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
      const v = +(value / f).toPrecision(digits);
      const av = Math.abs(v);
      const dec = av >= 100 ? Math.max(0, digits - 3) : av >= 10 ? Math.max(0, digits - 2) : Math.max(0, digits - 1);
      return `${v.toFixed(dec)} ${p}${unit}`;
    }
  }
  return `${value.toExponential(2)} ${unit}`;
}
export const fmtF = (f: number) => eng(f, 'F');
export const fmtV = (v: number) => eng(v, 'V');
export const fmtA = (a: number) => eng(a, 'A');
export const fmtOhm = (r: number) => eng(r, 'Ω');
export const fmtS = (s: number) => eng(s, 's');
export const fmtHz = (f: number) => eng(f, 'Hz');
export const fmtJ = (j: number) => eng(j, 'J');
export const fmtW = (w: number) => eng(w, 'W');
export const fmtC = (q: number) => eng(q, 'C');
export const fmtPct = (x: number) => `${(x * 100).toFixed(1)} %`;

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });
const linspace = (a: number, b: number, n: number) => Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1));
const logspace = (a: number, b: number, n: number) => linspace(Math.log10(a), Math.log10(b), n).map((x) => 10 ** x);
const clamp = (x: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, x));
const s3 = (v: number) => (+v.toPrecision(3)).toString();
const f1 = (v: number) => v.toFixed(1);
const f2 = (v: number) => v.toFixed(2);
const deg = (r: number) => (r * 180) / Math.PI;
const uf = (x: number) => x * 1e-6;

/** Pick a time unit for a plot spanning `span` seconds. */
function timeUnit(span: number): { k: number; unit: string; fr: string; ar: string; en: string } {
  if (span >= 2) return { k: 1, unit: 's', fr: 'Temps t', ar: 'الزمن t', en: 'Time t' };
  if (span >= 2e-3) return { k: 1e3, unit: 'ms', fr: 'Temps t', ar: 'الزمن t', en: 'Time t' };
  return { k: 1e6, unit: 'µs', fr: 'Temps t', ar: 'الزمن t', en: 'Time t' };
}
/** Pick a current unit for a peak value. */
const curUnit = (peak: number) => (Math.abs(peak) >= 1 ? { k: 1, unit: 'A' } : Math.abs(peak) >= 1e-3 ? { k: 1e3, unit: 'mA' } : { k: 1e6, unit: 'µA' });

// ---------------------------------------------------------------------------
// Output types
// ---------------------------------------------------------------------------
export interface CapCard {
  label: BiText;
  value: string;
  valueBi?: BiText;
  tone: 'fuchsia' | 'amber' | 'sky' | 'emerald' | 'rose' | 'stone';
}

export interface CapSimReadout {
  cards: CapCard[];
  steps: InductorStep[];
  summary: string;
  status: BiText;
  warning?: BiText;
  plot: ScopePlot;
  /** 0..1 current level (wire animation). */
  flow: number;
  /** −1..1 charge level of the (main) capacitor, sign = polarity of the top plate. */
  charge: number;
  /** True when the source is alternating (plates oscillate). */
  ac: boolean;
  labels: Record<string, string>;
}

const card = (label: BiText, value: string, tone: CapCard['tone'], valueBi?: BiText): CapCard => ({ label, value, tone, valueBi });
const step = (label: BiText, formula: string, substitution: string, result: string, tone?: InductorStep['tone']): InductorStep => ({ label, formula, substitution, result, tone });

const L = {
  c: bi('Capacité C', 'السعة C', 'Capacitance C'),
  q: bi('Charge Q', 'الشحنة Q', 'Charge Q'),
  u: bi('Tension U', 'الجهد U', 'Voltage U'),
  i: bi('Courant I', 'التيار I', 'Current I'),
  w: bi('Énergie W', 'الطاقة W', 'Energy W'),
  tau: bi('Constante de temps τ', 'ثابت الزمن τ', 'Time constant τ'),
  xc: bi('Réactance X_C', 'المفاعلة X_C', 'Reactance X_C'),
};

// ---------------------------------------------------------------------------
// 1 & 2. Parallel-plate capacitor
// ---------------------------------------------------------------------------
export const plateCapacitance = (areaCm2: number, gapUm: number, epsR: number, layers = 1) => (layers * EPS0 * epsR * areaCm2 * 1e-4) / (gapUm * 1e-6);

/**
 * Charge state of a plate capacitor. Connected: U imposed. Isolated: charged in vacuum/air at U, disconnected,
 * then the dielectric εr is inserted — Q is kept, the voltage becomes U/εr.
 */
export function plateState(p: CapSimParams) {
  const c = plateCapacitance(p.areaCm2, p.gapUm, p.epsR, p.layers);
  const c0 = plateCapacitance(p.areaCm2, p.gapUm, 1, p.layers);
  const q = p.connected ? c * p.supplyV : c0 * p.supplyV;
  const u = q / c;
  const e = u / (p.gapUm * 1e-6);
  const w = 0.5 * q * u;
  const sigma = q / (p.layers * p.areaCm2 * 1e-4);
  return { c, c0, q, u, e, w, sigma };
}

function simPrinciple(p: CapSimParams): CapSimReadout {
  const s = plateState(p);
  const eKvMm = s.e / 1e6;
  const breakdown = p.epsR < 1.5 && eKvMm > 3;
  const plot: ScopePlot =
    p.plotMode === 'alt'
      ? (() => {
          const ers = logspace(1, 100, 60);
          const w0 = 0.5 * s.c0 * p.supplyV ** 2;
          return {
            title: bi('Énergie stockée quand on introduit le diélectrique', 'الطاقة المخزّنة عند إدخال العازل', 'Stored energy as the dielectric is inserted'),
            xLabel: bi('Permittivité relative εr', 'السماحية النسبية εr', 'Relative permittivity εr'),
            xUnit: '—',
            xLog: true,
            yLog: true,
            traces: [
              { label: 'W (U = cste)', color: '#e879f9', unit: 'µJ', points: ers.map((er) => [er, w0 * er * 1e6] as [number, number]) },
              { label: 'W (Q = cste)', color: '#38bdf8', unit: 'µJ', dashed: true, points: ers.map((er) => [er, (w0 / er) * 1e6] as [number, number]) },
            ],
            markerX: clamp(p.epsR, 1, 100),
            markerY: s.w * 1e6,
          };
        })()
      : {
          title: bi('Charge Q en fonction de la tension U', 'الشحنة Q بدلالة الجهد U', 'Charge Q versus voltage U'),
          xLabel: bi('Tension U', 'الجهد U', 'Voltage U'),
          xUnit: 'V',
          traces: [
            { label: `Q = C·U (εr = ${s3(p.epsR)})`, color: '#e879f9', unit: 'nC', points: linspace(0, Math.max(10, 1.5 * p.supplyV), 40).map((u) => [u, s.c * u * 1e9] as [number, number]) },
            { label: 'εr = 1', color: '#64748b', unit: 'nC', dashed: true, points: linspace(0, Math.max(10, 1.5 * p.supplyV), 40).map((u) => [u, s.c0 * u * 1e9] as [number, number]) },
          ],
          markerX: s.u,
          markerY: s.q * 1e9,
        };
  return {
    cards: [
      card(L.c, fmtF(s.c), 'fuchsia'),
      card(L.q, fmtC(s.q), 'amber'),
      card(bi('Tension entre armatures', 'الجهد بين اللبوسين', 'Voltage across plates'), fmtV(s.u), 'sky'),
      card(bi('Champ E = U/d', 'الحقل E = U/d', 'Field E = U/d'), `${s3(eKvMm)} kV/mm`, breakdown ? 'rose' : 'emerald'),
      card(L.w, fmtJ(s.w), 'stone'),
    ],
    steps: [
      step(bi('Capacité du condensateur plan', 'سعة المكثّف المستوي', 'Parallel-plate capacitance'), 'C = ε0·εr·A / d', `8.854e-12 × ${s3(p.epsR)} × ${s3(p.areaCm2 * 1e-4)} / ${s3(p.gapUm * 1e-6)}`, fmtF(s.c)),
      p.connected
        ? step(bi('Charge (source branchée : U imposée)', 'الشحنة (المنبع موصول: U مفروض)', 'Charge (source connected: U imposed)'), 'Q = C·U', `${fmtF(s.c)} × ${p.supplyV} V`, fmtC(s.q))
        : step(bi('Charge conservée (source débranchée)', 'شحنة محفوظة (المنبع مفصول)', 'Charge kept (source disconnected)'), 'Q = C0·U0 ; U = Q/C', `${fmtC(s.q)} / ${fmtF(s.c)}`, fmtV(s.u)),
      step(bi('Champ entre les armatures', 'الحقل بين اللبوسين', 'Field between plates'), 'E = U / d', `${f2(s.u)} / ${s3(p.gapUm * 1e-6)} m`, `${s3(eKvMm)} kV/mm`, breakdown ? 'rose' : undefined),
      step(bi('Énergie stockée', 'الطاقة المخزّنة', 'Stored energy'), 'W = ½·Q·U', `0.5 × ${fmtC(s.q)} × ${fmtV(s.u)}`, fmtJ(s.w), 'emerald'),
    ],
    summary: p.connected ? `Q = C·U = ${fmtC(s.q)}` : `U = Q/C = ${fmtV(s.u)}`,
    status: p.connected
      ? bi(
          `Source branchée : la pile pousse ${fmtC(s.q)} d’électrons d’une armature vers l’autre à travers le circuit, jamais à travers l’isolant.`,
          `المنبع موصول: يدفع العمود ${fmtC(s.q)} من الإلكترونات من لبوس إلى آخر عبر الدارة، وليس عبر العازل أبداً.`,
          `Source connected: the battery pushes ${fmtC(s.q)} of electrons from one plate to the other through the circuit, never through the insulator.`
        )
      : bi(
          `Source débranchée : la charge ne peut pas partir. Avec εr = ${s3(p.epsR)}, la tension tombe à ${fmtV(s.u)} et l’énergie à ${fmtJ(s.w)}.`,
          `المنبع مفصول: لا يمكن للشحنة أن تغادر. مع εr = ${s3(p.epsR)} ينخفض الجهد إلى ${fmtV(s.u)} والطاقة إلى ${fmtJ(s.w)}.`,
          `Source disconnected: the charge cannot leave. With εr = ${s3(p.epsR)} the voltage drops to ${fmtV(s.u)} and the energy to ${fmtJ(s.w)}.`
        ),
    warning: breakdown
      ? bi('Champ supérieur à ≈ 3 kV/mm : l’air devient conducteur (étincelle, claquage).', 'حقل أكبر من ≈ 3 kV/mm: يصبح الهواء ناقلاً (شرارة، انهيار).', 'Field above ≈ 3 kV/mm: the air breaks down (spark).')
      : undefined,
    plot,
    flow: p.connected ? 0.15 : 0,
    charge: clamp(s.u / Math.max(1, p.supplyV), 0, 1),
    ac: false,
    labels: { C: fmtF(s.c), Q: fmtC(s.q), U: fmtV(s.u), E: `${s3(eKvMm)} kV/mm`, er: `εr = ${s3(p.epsR)}` },
  };
}

function simCapacitance(p: CapSimParams): CapSimReadout {
  const c = plateCapacitance(p.areaCm2, p.gapUm, p.epsR, p.layers);
  const plot: ScopePlot =
    p.plotMode === 'alt'
      ? {
          title: bi('Capacité en fonction de la permittivité', 'السعة بدلالة السماحية', 'Capacitance versus permittivity'),
          xLabel: bi('Permittivité relative εr', 'السماحية النسبية εr', 'Relative permittivity εr'),
          xUnit: '—',
          xLog: true,
          yLog: true,
          traces: [{ label: 'C(εr)', color: '#e879f9', unit: 'µF', points: logspace(1, 10000, 60).map((er) => [er, plateCapacitance(p.areaCm2, p.gapUm, er, p.layers) * 1e6] as [number, number]) }],
          markerX: p.epsR,
          markerY: c * 1e6,
        }
      : {
          title: bi('Capacité en fonction de l’épaisseur d’isolant', 'السعة بدلالة سمك العازل', 'Capacitance versus insulator thickness'),
          xLabel: bi('Épaisseur d', 'السمك d', 'Thickness d'),
          xUnit: 'µm',
          xLog: true,
          yLog: true,
          traces: [{ label: 'C(d)', color: '#e879f9', unit: 'µF', points: logspace(0.01, 10000, 60).map((d) => [d, plateCapacitance(p.areaCm2, d, p.epsR, p.layers) * 1e6] as [number, number]) }],
          markerX: p.gapUm,
          markerY: c * 1e6,
        };
  return {
    cards: [
      card(L.c, fmtF(c), 'fuchsia'),
      card(bi('En pF', 'بـ pF', 'In pF'), `${s3(c * 1e12)} pF`, 'stone'),
      card(bi('En nF', 'بـ nF', 'In nF'), `${s3(c * 1e9)} nF`, 'stone'),
      card(bi('En µF', 'بـ µF', 'In µF'), `${s3(c * 1e6)} µF`, 'stone'),
      card(bi('Surface totale N·A', 'المساحة الكلّية N·A', 'Total area N·A'), `${s3(p.layers * p.areaCm2)} cm²`, 'amber'),
      card(bi('Charge sous 1 V', 'الشحنة تحت 1 V', 'Charge at 1 V'), fmtC(c), 'sky'),
    ],
    steps: [
      step(bi('Conversion des unités', 'تحويل الوحدات', 'Unit conversion'), 'A [m²] ; d [m]', `${s3(p.areaCm2)} cm² = ${s3(p.areaCm2 * 1e-4)} m² ; ${s3(p.gapUm)} µm = ${s3(p.gapUm * 1e-6)} m`, '—'),
      step(bi('Une couche', 'طبقة واحدة', 'One layer'), 'C1 = ε0·εr·A / d', `8.854e-12 × ${s3(p.epsR)} × ${s3(p.areaCm2 * 1e-4)} / ${s3(p.gapUm * 1e-6)}`, fmtF(c / p.layers)),
      step(bi('Empilement de N couches (en parallèle)', 'تكديس N طبقة (على التوازي)', 'Stack of N layers (in parallel)'), 'C = N·C1', `${Math.round(p.layers)} × ${fmtF(c / p.layers)}`, fmtF(c), 'emerald'),
    ],
    summary: `C = N·ε0·εr·A/d = ${fmtF(c)}`,
    status: bi(
      `1 F est énorme : ce condensateur fait ${fmtF(c)}. Pour gagner en capacité : grande surface, isolant très mince, εr élevé.`,
      `الفاراد ضخم جداً: هذا المكثّف ${fmtF(c)}. لزيادة السعة: مساحة كبيرة، عازل رقيق جداً، εr مرتفع.`,
      `1 F is huge: this capacitor is ${fmtF(c)}. To gain capacitance: large area, very thin insulator, high εr.`
    ),
    plot,
    flow: 0,
    charge: 0.6,
    ac: false,
    labels: { C: fmtF(c), A: `${s3(p.areaCm2)} cm²`, d: `${s3(p.gapUm)} µm`, er: `εr = ${s3(p.epsR)}`, N: `N = ${Math.round(p.layers)}` },
  };
}

// ---------------------------------------------------------------------------
// 3. i = C·du/dt
// ---------------------------------------------------------------------------
/** Exact voltage & current of an ideal capacitor driven by a periodic waveform (peak amplitude A). */
export function didtWave(wave: CapSimParams['wave'], a: number, f: number, c: number, riseS: number) {
  const T = 1 / f;
  if (wave === 'sine') {
    const ts = linspace(0, 2 * T, 241);
    return {
      u: ts.map((t) => [t, a * Math.sin(TAU * f * t)] as [number, number]),
      i: ts.map((t) => [t, c * a * TAU * f * Math.cos(TAU * f * t)] as [number, number]),
      slope: a * TAU * f,
      ipk: c * a * TAU * f,
    };
  }
  if (wave === 'triangle') {
    const slope = 4 * a * f;
    const u: [number, number][] = [];
    const i: [number, number][] = [];
    for (let k = 0; k < 2; k++) {
      const t0 = k * T;
      u.push([t0, -a], [t0 + T / 2, a]);
      i.push([t0, c * slope], [t0 + T / 2, c * slope], [t0 + T / 2, -c * slope], [t0 + T, -c * slope]);
    }
    u.push([2 * T, -a]);
    i.push([2 * T, c * slope]);
    return { u, i, slope, ipk: c * slope };
  }
  // trapezoid (square wave with finite rise time)
  const tr = Math.min(riseS, T / 4);
  const slope = (2 * a) / tr;
  const u: [number, number][] = [];
  const i: [number, number][] = [];
  for (let k = 0; k < 2; k++) {
    const t0 = k * T;
    u.push([t0, -a], [t0 + tr, a], [t0 + T / 2, a], [t0 + T / 2 + tr, -a]);
    i.push([t0, 0], [t0, c * slope], [t0 + tr, c * slope], [t0 + tr, 0], [t0 + T / 2, 0], [t0 + T / 2, -c * slope], [t0 + T / 2 + tr, -c * slope], [t0 + T / 2 + tr, 0]);
  }
  u.push([2 * T, -a]);
  i.push([2 * T, 0]);
  return { u, i, slope, ipk: c * slope };
}

function simDidt(p: CapSimParams): CapSimReadout {
  const c = uf(p.capUF);
  const a = p.supplyV;
  const w = didtWave(p.wave, a, p.freqHz, c, p.riseUs * 1e-6);
  const tu = timeUnit(2 / p.freqHz);
  const cu = curUnit(w.ipk);
  const plot: ScopePlot = {
    title: bi('Tension appliquée u(t) et courant i(t) = C·du/dt', 'الجهد المطبّق u(t) والتيار i(t) = C·du/dt', 'Applied voltage u(t) and current i(t) = C·du/dt'),
    xLabel: bi(tu.fr, tu.ar, tu.en),
    xUnit: tu.unit,
    traces: [
      { label: 'u(t)', color: '#38bdf8', unit: 'V', points: w.u.map(([t, v]) => [t * tu.k, v]) },
      { label: 'i(t)', color: '#e879f9', unit: cu.unit, points: w.i.map(([t, v]) => [t * tu.k, v * cu.k]) },
    ],
  };
  const big = w.ipk > 5;
  const slopeTxt = eng(w.slope, 'V/s');
  return {
    cards: [
      card(bi('Pente max du/dt', 'أقصى ميل du/dt', 'Max slope du/dt'), slopeTxt, 'sky'),
      card(bi('Courant crête', 'التيار الأعظمي', 'Peak current'), fmtA(w.ipk), big ? 'rose' : 'fuchsia'),
      card(L.c, fmtF(c), 'stone'),
      card(
        bi('Forme de i(t)', 'شكل i(t)', 'Shape of i(t)'),
        '',
        'amber',
        p.wave === 'triangle'
          ? bi('créneau', 'مربّع', 'square')
          : p.wave === 'sine'
          ? bi('sinus en avance de 90°', 'جيب متقدّم بـ 90°', 'sine leading by 90°')
          : bi('impulsions aux fronts', 'نبضات عند الحواف', 'spikes on edges')
      ),
    ],
    steps: [
      p.wave === 'triangle'
        ? step(bi('Pente du triangle', 'ميل المثلث', 'Triangle slope'), 'du/dt = 2A / (T/2) = 4·A·f', `4 × ${a} × ${p.freqHz}`, slopeTxt)
        : p.wave === 'sine'
        ? step(bi('Pente maximale du sinus', 'أقصى ميل للجيب', 'Max slope of the sine'), 'du/dt max = ω·A', `${s3(TAU * p.freqHz)} × ${a}`, slopeTxt)
        : step(bi('Pente d’un front', 'ميل الحافة', 'Edge slope'), 'du/dt = 2A / t_r', `${2 * a} / ${s3(p.riseUs * 1e-6)}`, slopeTxt),
      step(bi('Courant dans le condensateur', 'التيار في المكثّف', 'Capacitor current'), 'i = C · du/dt', `${fmtF(c)} × ${slopeTxt}`, fmtA(w.ipk), big ? 'rose' : 'emerald'),
    ],
    summary: `i = C·du/dt → ${fmtA(w.ipk)}`,
    status:
      p.wave === 'triangle'
        ? bi('Pente constante → courant constant : le triangle de tension donne un créneau de courant.', 'ميل ثابت ← تيار ثابت: مثلث الجهد يعطي تياراً مربّعاً.', 'Constant slope → constant current: a triangle voltage gives a square current.')
        : p.wave === 'sine'
        ? bi('Le courant est maximal quand la tension passe par zéro (pente maximale) : i est en avance de 90° sur u.', 'يكون التيار أعظمياً حين يمرّ الجهد بالصفر (أقصى ميل): i متقدّم بـ 90° على u.', 'The current peaks when the voltage crosses zero (steepest slope): i leads u by 90°.')
        : bi('Entre les fronts la tension est constante : i = 0. Sur chaque front très raide, une impulsion de courant énorme.', 'بين الحواف الجهد ثابت: i = 0. وعند كل حافة حادّة جداً نبضة تيار ضخمة.', 'Between edges the voltage is constant: i = 0. On each very steep edge, a huge current spike.'),
    warning: big
      ? bi(
          `Pic de ${fmtA(w.ipk)} : c’est le « courant d’appel » d’un condensateur. En pratique, la résistance série (ESR, câblage, source) le limite.`,
          `ذروة ${fmtA(w.ipk)}: إنه « تيار الاندفاع » للمكثّف. في الواقع تحدّه المقاومة التسلسلية (ESR، الأسلاك، المنبع).`,
          `A ${fmtA(w.ipk)} spike: this is a capacitor’s inrush current. In practice, series resistance (ESR, wiring, source) limits it.`
        )
      : undefined,
    plot,
    flow: clamp(w.ipk / 1, 0.15, 1),
    charge: 0.5,
    ac: true,
    labels: { src: p.wave === 'sine' ? `${a} V · ${s3(p.freqHz)} Hz` : `±${a} V · ${s3(p.freqHz)} Hz`, C: fmtF(c), I: fmtA(w.ipk) },
  };
}

// ---------------------------------------------------------------------------
// 4. Energy (charge through R)
// ---------------------------------------------------------------------------
export const capEnergy = (c: number, u: number) => 0.5 * c * u * u;

function simEnergy(p: CapSimParams): CapSimReadout {
  const c = uf(p.capUF);
  const u = p.supplyV;
  const tau = p.resOhm * c;
  const w = capEnergy(c, u);
  const ipk = u / p.resOhm;
  let plot: ScopePlot;
  if (p.plotMode === 'alt') {
    plot = {
      title: bi('Énergie stockée en fonction de la tension', 'الطاقة المخزّنة بدلالة الجهد', 'Stored energy versus voltage'),
      xLabel: bi('Tension U', 'الجهد U', 'Voltage U'),
      xUnit: 'V',
      traces: [{ label: 'W = ½·C·U²', color: '#e879f9', unit: 'J', points: linspace(0, 1.5 * u, 50).map((x) => [x, capEnergy(c, x)] as [number, number]) }],
      markerX: u,
      markerY: w,
    };
  } else {
    const tu = timeUnit(5 * tau);
    const ts = linspace(0, 5 * tau, 120);
    plot = {
      title: bi('Charge à travers R : énergies au cours du temps', 'الشحن عبر R: الطاقات بمرور الزمن', 'Charging through R: energies over time'),
      xLabel: bi(tu.fr, tu.ar, tu.en),
      xUnit: tu.unit,
      traces: [
        { label: 'W_C', color: '#e879f9', unit: 'J', points: ts.map((t) => [t * tu.k, capEnergy(c, u * (1 - Math.exp(-t / tau)))] as [number, number]) },
        { label: 'W_R', color: '#fb923c', unit: 'J', points: ts.map((t) => { const uc = u * (1 - Math.exp(-t / tau)); return [t * tu.k, c * u * uc - capEnergy(c, uc)] as [number, number]; }) },
        { label: 'W_source', color: '#64748b', unit: 'J', dashed: true, points: ts.map((t) => [t * tu.k, c * u * u * (1 - Math.exp(-t / tau))] as [number, number]) },
      ],
      markerX: tau * tu.k,
    };
  }
  return {
    cards: [
      card(bi('Énergie stockée ½CU²', 'الطاقة المخزّنة ½CU²', 'Stored energy ½CU²'), fmtJ(w), 'fuchsia'),
      card(bi('Énergie perdue dans R', 'الطاقة الضائعة في R', 'Energy lost in R'), fmtJ(w), 'rose'),
      card(bi('Rendement de charge', 'مردود الشحن', 'Charging efficiency'), '50 %', 'amber'),
      card(L.tau, fmtS(tau), 'sky'),
      card(bi('Courant initial U/R', 'التيار الابتدائي U/R', 'Initial current U/R'), fmtA(ipk), 'stone'),
      card(L.q, fmtC(c * u), 'emerald'),
    ],
    steps: [
      step(bi('Énergie stockée', 'الطاقة المخزّنة', 'Stored energy'), 'W = ½·C·U²', `0.5 × ${fmtF(c)} × ${u}²`, fmtJ(w), 'emerald'),
      step(bi('Énergie fournie par la source', 'الطاقة التي يقدّمها المنبع', 'Energy delivered by the source'), 'W_s = U·Q = C·U²', `${fmtF(c)} × ${u}²`, fmtJ(2 * w)),
      step(bi('Énergie dissipée dans R', 'الطاقة المبدّدة في R', 'Energy dissipated in R'), 'W_R = W_s − W', `${fmtJ(2 * w)} − ${fmtJ(w)}`, fmtJ(w), 'amber'),
      step(bi('Durée de charge (≈ 5τ)', 'مدّة الشحن (≈ 5τ)', 'Charging time (≈ 5τ)'), 'τ = R·C', `${s3(p.resOhm)} × ${fmtF(c)}`, `${fmtS(tau)} → 5τ = ${fmtS(5 * tau)}`),
    ],
    summary: `W = ½·C·U² = ${fmtJ(w)}`,
    status: bi(
      `Quelle que soit R, la source fournit C·U² = ${fmtJ(2 * w)} : la moitié est stockée, l’autre moitié chauffe la résistance. R ne change que la durée (τ = ${fmtS(tau)}).`,
      `مهما كانت R يقدّم المنبع C·U² = ${fmtJ(2 * w)}: يُخزَّن نصفها ويسخّن النصف الآخر المقاومة. R لا تغيّر إلا المدّة (τ = ${fmtS(tau)}).`,
      `Whatever R, the source delivers C·U² = ${fmtJ(2 * w)}: half is stored, the other half heats the resistor. R only changes the duration (τ = ${fmtS(tau)}).`
    ),
    warning:
      w > 10
        ? bi('Plus de 10 J : un tel condensateur chargé est dangereux (brûlures, choc). Décharger avant toute manipulation.', 'أكثر من 10 J: مكثّف مشحون كهذا خطير (حروق، صدمة). يجب تفريغه قبل أيّ لمس.', 'More than 10 J: such a charged capacitor is dangerous (burns, shock). Discharge it before handling.')
        : undefined,
    plot,
    flow: 0.4,
    charge: 1,
    ac: false,
    labels: { U: `${u} V`, R: fmtOhm(p.resOhm), C: fmtF(c), W: fmtJ(w) },
  };
}

// ---------------------------------------------------------------------------
// 5. Series / parallel
// ---------------------------------------------------------------------------
export function combineCaps(c1: number, c2: number, c3: number, combo: CapSimParams['combo'], u: number) {
  if (combo === 'parallel') {
    const ceq = c1 + c2 + c3;
    return { ceq, q: ceq * u, us: [u, u, u], qs: [c1 * u, c2 * u, c3 * u] };
  }
  if (combo === 'series') {
    const ceq = 1 / (1 / c1 + 1 / c2 + 1 / c3);
    const q = ceq * u;
    return { ceq, q, us: [q / c1, q / c2, q / c3], qs: [q, q, q] };
  }
  const c23 = c2 + c3;
  const ceq = (c1 * c23) / (c1 + c23);
  const q = ceq * u;
  const u23 = q / c23;
  return { ceq, q, us: [q / c1, u23, u23], qs: [q, c2 * u23, c3 * u23] };
}

function simCombination(p: CapSimParams): CapSimReadout {
  const [c1, c2, c3] = [uf(p.c1UF), uf(p.c2UF), uf(p.c3UF)];
  const r = combineCaps(c1, c2, c3, p.combo, p.supplyV);
  const over = r.us.map((x, i) => (x > p.ratedV + 1e-9 ? i + 1 : 0)).filter(Boolean);
  const wTot = 0.5 * r.ceq * p.supplyV ** 2;
  let plot: ScopePlot;
  if (p.plotMode === 'alt') {
    const us = linspace(0, 2 * p.supplyV, 40);
    plot = {
      title: bi('Tension sur chaque condensateur selon la tension totale', 'الجهد على كل مكثّف بدلالة الجهد الكلّي', 'Voltage on each capacitor versus total voltage'),
      xLabel: bi('Tension totale U', 'الجهد الكلّي U', 'Total voltage U'),
      xUnit: 'V',
      traces: [
        { label: 'U₁', color: '#e879f9', unit: 'V', points: us.map((u) => [u, combineCaps(c1, c2, c3, p.combo, u).us[0]] as [number, number]) },
        { label: 'U₂', color: '#38bdf8', unit: 'V', points: us.map((u) => [u, combineCaps(c1, c2, c3, p.combo, u).us[1]] as [number, number]) },
        { label: 'U₃', color: '#34d399', unit: 'V', points: us.map((u) => [u, combineCaps(c1, c2, c3, p.combo, u).us[2]] as [number, number]) },
        { label: 'U_max', color: '#f43f5e', unit: 'V', dashed: true, points: [[0, p.ratedV], [2 * p.supplyV, p.ratedV]] },
      ],
      markerX: p.supplyV,
      markerY: r.us[0],
    };
  } else {
    const xs = logspace(p.c2UF / 10, p.c2UF * 10, 50);
    plot = {
      title: bi('Capacité équivalente quand on fait varier C₂', 'السعة المكافئة عند تغيير C₂', 'Equivalent capacitance as C₂ varies'),
      xLabel: bi('C₂', 'C₂', 'C₂'),
      xUnit: 'µF',
      xLog: true,
      yLog: true,
      traces: [
        { label: 'C₁∥C₂∥C₃', color: '#e879f9', unit: 'µF', dashed: p.combo !== 'parallel', points: xs.map((x) => [x, combineCaps(c1, uf(x), c3, 'parallel', 1).ceq * 1e6] as [number, number]) },
        { label: 'C₁–C₂–C₃', color: '#38bdf8', unit: 'µF', dashed: p.combo !== 'series', points: xs.map((x) => [x, combineCaps(c1, uf(x), c3, 'series', 1).ceq * 1e6] as [number, number]) },
        { label: 'C₁–(C₂∥C₃)', color: '#34d399', unit: 'µF', dashed: p.combo !== 'mixed', points: xs.map((x) => [x, combineCaps(c1, uf(x), c3, 'mixed', 1).ceq * 1e6] as [number, number]) },
      ],
      markerX: p.c2UF,
      markerY: r.ceq * 1e6,
    };
  }
  const formula = p.combo === 'parallel' ? 'C = C₁ + C₂ + C₃' : p.combo === 'series' ? '1/C = 1/C₁ + 1/C₂ + 1/C₃' : 'C = C₁·(C₂+C₃) / (C₁+C₂+C₃)';
  const subst = p.combo === 'parallel' ? `${s3(p.c1UF)} + ${s3(p.c2UF)} + ${s3(p.c3UF)} µF` : p.combo === 'series' ? `1/${s3(p.c1UF)} + 1/${s3(p.c2UF)} + 1/${s3(p.c3UF)}` : `${s3(p.c1UF)} × ${s3(p.c2UF + p.c3UF)} / ${s3(p.c1UF + p.c2UF + p.c3UF)}`;
  return {
    cards: [
      card(bi('Capacité équivalente', 'السعة المكافئة', 'Equivalent capacitance'), fmtF(r.ceq), 'fuchsia'),
      card(bi('Charge totale Q', 'الشحنة الكلّية Q', 'Total charge Q'), fmtC(r.q), 'amber'),
      card(bi('U₁ (sur C₁)', 'U₁ (على C₁)', 'U₁ (on C₁)'), fmtV(r.us[0]), over.includes(1) ? 'rose' : 'sky'),
      card(bi('U₂ (sur C₂)', 'U₂ (على C₂)', 'U₂ (on C₂)'), fmtV(r.us[1]), over.includes(2) ? 'rose' : 'sky'),
      card(bi('U₃ (sur C₃)', 'U₃ (على C₃)', 'U₃ (on C₃)'), fmtV(r.us[2]), over.includes(3) ? 'rose' : 'sky'),
      card(bi('Énergie totale', 'الطاقة الكلّية', 'Total energy'), fmtJ(wTot), 'stone'),
    ],
    steps: [
      step(bi('Capacité équivalente', 'السعة المكافئة', 'Equivalent capacitance'), formula, subst, fmtF(r.ceq), 'emerald'),
      step(bi('Charge fournie par la source', 'الشحنة التي يقدّمها المنبع', 'Charge from the source'), 'Q = C_eq·U', `${fmtF(r.ceq)} × ${p.supplyV} V`, fmtC(r.q)),
      p.combo === 'parallel'
        ? step(bi('Même tension, charges réparties', 'نفس الجهد، شحنات موزّعة', 'Same voltage, shared charge'), 'Q_k = C_k·U', `${fmtC(r.qs[0])} · ${fmtC(r.qs[1])} · ${fmtC(r.qs[2])}`, `U = ${p.supplyV} V`)
        : step(bi('Tension sur C₁ (même charge en série)', 'الجهد على C₁ (نفس الشحنة على التوالي)', 'Voltage on C₁ (same charge in series)'), 'U₁ = Q/C₁', `${fmtC(r.qs[0])} / ${fmtF(c1)}`, fmtV(r.us[0]), over.includes(1) ? 'rose' : undefined),
    ],
    summary: `${formula} = ${fmtF(r.ceq)}`,
    status:
      p.combo === 'parallel'
        ? bi('En parallèle, les surfaces s’ajoutent : les capacités s’additionnent et chaque condensateur voit toute la tension.', 'على التوازي تتجمّع المساحات: تُجمع السعات ويرى كل مكثّف كامل الجهد.', 'In parallel the areas add up: capacitances add and each capacitor sees the full voltage.')
        : p.combo === 'series'
        ? bi('En série, la même charge traverse tout : le plus petit condensateur prend la plus grande tension (U = Q/C).', 'على التوالي تمرّ نفس الشحنة في الكل: أصغر مكثّف يأخذ أكبر جهد (U = Q/C).', 'In series the same charge flows through all: the smallest capacitor takes the largest voltage (U = Q/C).')
        : bi('Mixte : on réduit d’abord C₂ ∥ C₃, puis la mise en série avec C₁.', 'مختلط: نختزل أولاً C₂ ∥ C₃ ثم التوالي مع C₁.', 'Mixed: first reduce C₂ ∥ C₃, then the series combination with C₁.'),
    warning: over.length
      ? bi(
          `Tension nominale (${p.ratedV} V) dépassée sur C${over.join(', C')} : risque de claquage. En série, il faut des condensateurs identiques ou des résistances d’équilibrage.`,
          `تمّ تجاوز الجهد الاسمي (${p.ratedV} V) على C${over.join('، C')}: خطر انهيار. على التوالي يلزم مكثّفات متماثلة أو مقاومات موازنة.`,
          `Rated voltage (${p.ratedV} V) exceeded on C${over.join(', C')}: breakdown risk. In series, use identical capacitors or balancing resistors.`
        )
      : undefined,
    plot,
    flow: 0.2,
    charge: 0.8,
    ac: false,
    labels: { U: `${p.supplyV} V`, C1: `${s3(p.c1UF)} µF`, C2: `${s3(p.c2UF)} µF`, C3: `${s3(p.c3UF)} µF`, U1: fmtV(r.us[0]), U2: fmtV(r.us[1]), U3: fmtV(r.us[2]), Ceq: fmtF(r.ceq) },
  };
}

// ---------------------------------------------------------------------------
// 6. DC vs AC behaviour (series R-C)
// ---------------------------------------------------------------------------
export function rcAc(u: number, f: number, r: number, c: number) {
  const xc = 1 / (TAU * f * c);
  const z = Math.hypot(r, xc);
  const i = u / z;
  const phi = Math.atan2(xc, r); // current leads voltage
  return { xc, z, i, phi, ur: i * r, uc: i * xc, p: i * i * r };
}

function simDcAc(p: CapSimParams): CapSimReadout {
  const c = uf(p.capUF);
  const r = p.resOhm;
  const tau = r * c;
  if (p.sourceMode === 'dc') {
    const tu = timeUnit(5 * tau);
    const i0 = p.supplyV / r;
    const cu = curUnit(i0);
    const ts = linspace(0, 5 * tau, 120);
    return {
      cards: [
        card(bi('Courant à t = 0', 'التيار عند t = 0', 'Current at t = 0'), fmtA(i0), 'fuchsia'),
        card(bi('Courant final', 'التيار النهائي', 'Final current'), '0 A', 'emerald'),
        card(bi('Tension finale u_C', 'الجهد النهائي u_C', 'Final voltage u_C'), fmtV(p.supplyV), 'sky'),
        card(L.tau, fmtS(tau), 'amber'),
        card(bi('Lampe', 'المصباح', 'Lamp'), '', 'stone', bi('flash puis éteinte', 'وميض ثم تنطفئ', 'flash then off')),
      ],
      steps: [
        step(bi('Au premier instant (condensateur vide = fil)', 'في اللحظة الأولى (المكثّف الفارغ = سلك)', 'First instant (empty capacitor = wire)'), 'i(0) = U/R', `${p.supplyV} / ${s3(r)}`, fmtA(i0)),
        step(bi('Ensuite le courant décroît', 'ثم يتناقص التيار', 'Then the current decays'), 'i(t) = (U/R)·e^(−t/τ)', `τ = ${s3(r)} × ${fmtF(c)}`, fmtS(tau)),
        step(bi('Régime permanent (condensateur chargé = interrupteur ouvert)', 'النظام الدائم (المكثّف المشحون = قاطعة مفتوحة)', 'Steady state (charged capacitor = open switch)'), 'i(∞) = 0 ; u_C = U', `après ≈ 5τ = ${fmtS(5 * tau)}`, '0 A', 'emerald'),
      ],
      summary: `DC : i → 0 après ≈ 5τ = ${fmtS(5 * tau)}`,
      status: bi(
        'En continu, le condensateur se charge puis bloque le courant : il se comporte comme un circuit ouvert.',
        'في التيار المستمر يُشحن المكثّف ثم يحجب التيار: يتصرّف كدارة مفتوحة.',
        'On DC the capacitor charges and then blocks the current: it behaves like an open circuit.'
      ),
      plot: {
        title: bi('Mise sous tension continue', 'التوصيل بجهد مستمر', 'Switching on a DC voltage'),
        xLabel: bi(tu.fr, tu.ar, tu.en),
        xUnit: tu.unit,
        traces: [
          { label: 'u_C(t)', color: '#38bdf8', unit: 'V', points: ts.map((t) => [t * tu.k, p.supplyV * (1 - Math.exp(-t / tau))] as [number, number]) },
          { label: 'i(t)', color: '#e879f9', unit: cu.unit, points: ts.map((t) => [t * tu.k, i0 * Math.exp(-t / tau) * cu.k] as [number, number]) },
        ],
        markerX: tau * tu.k,
      },
      flow: 0,
      charge: 1,
      ac: false,
      labels: { src: `${p.supplyV} V =`, R: fmtOhm(r), C: fmtF(c), I: '0 A' },
    };
  }
  if (p.sourceMode === 'ac') {
    const a = rcAc(p.supplyV, p.freqHz, r, c);
    const T = 1 / p.freqHz;
    const tu = timeUnit(2 * T);
    const cu = curUnit(a.i * Math.SQRT2);
    const ts = linspace(0, 2 * T, 200);
    return {
      cards: [
        card(L.xc, fmtOhm(a.xc), 'fuchsia'),
        card(bi('Courant efficace I', 'التيار الفعّال I', 'RMS current I'), fmtA(a.i), 'amber'),
        card(bi('Déphasage φ (i en avance)', 'فرق الطور φ (i متقدّم)', 'Phase φ (i leads)'), `${f1(deg(a.phi))}°`, 'sky'),
        card(bi('U_C', 'U_C', 'U_C'), fmtV(a.uc), 'stone'),
        card(bi('U_R', 'U_R', 'U_R'), fmtV(a.ur), 'stone'),
        card(bi('Lampe', 'المصباح', 'Lamp'), '', 'emerald', bi('allumée en permanence', 'مضاء باستمرار', 'stays lit')),
      ],
      steps: [
        step(bi('Réactance du condensateur', 'مفاعلة المكثّف', 'Capacitor reactance'), 'X_C = 1 / (2π·f·C)', `1 / (2π × ${p.freqHz} × ${fmtF(c)})`, fmtOhm(a.xc)),
        step(bi('Impédance du circuit RC', 'ممانعة الدارة RC', 'RC circuit impedance'), 'Z = √(R² + X_C²)', `√(${s3(r)}² + ${s3(a.xc)}²)`, fmtOhm(a.z)),
        step(bi('Courant efficace', 'التيار الفعّال', 'RMS current'), 'I = U / Z', `${p.supplyV} / ${s3(a.z)}`, fmtA(a.i), 'emerald'),
        step(bi('Avance du courant', 'تقدّم التيار', 'Current lead'), 'φ = arctan(X_C / R)', `arctan(${s3(a.xc)} / ${s3(r)})`, `${f1(deg(a.phi))}°`),
      ],
      summary: `I = U/√(R² + X_C²) = ${fmtA(a.i)}`,
      status: bi(
        'En alternatif, le condensateur se charge et se décharge à chaque alternance : le courant circule en permanence dans le circuit, sans jamais traverser l’isolant.',
        'في التيار المتناوب يُشحن المكثّف ويُفرَّغ في كل تناوب: يمرّ التيار باستمرار في الدارة دون أن يعبر العازل أبداً.',
        'On AC the capacitor charges and discharges every half-cycle: current flows continuously in the circuit, without ever crossing the insulator.'
      ),
      plot: {
        title: bi('Régime sinusoïdal : u(t) et i(t)', 'النظام الجيبي: u(t) و i(t)', 'Sinusoidal steady state: u(t) and i(t)'),
        xLabel: bi(tu.fr, tu.ar, tu.en),
        xUnit: tu.unit,
        traces: [
          { label: 'u(t)', color: '#38bdf8', unit: 'V', points: ts.map((t) => [t * tu.k, p.supplyV * Math.SQRT2 * Math.sin(TAU * p.freqHz * t)] as [number, number]) },
          { label: 'i(t)', color: '#e879f9', unit: cu.unit, points: ts.map((t) => [t * tu.k, a.i * Math.SQRT2 * Math.sin(TAU * p.freqHz * t + a.phi) * cu.k] as [number, number]) },
        ],
      },
      flow: clamp(a.i / (p.supplyV / r), 0.1, 1),
      charge: 0.7,
      ac: true,
      labels: { src: `${p.supplyV} V ~ ${s3(p.freqHz)} Hz`, R: fmtOhm(r), C: fmtF(c), I: fmtA(a.i) },
    };
  }
  // mixed: DC offset + AC through a coupling capacitor, output across R
  const a = rcAc(1, p.freqHz, r, c);
  const gain = r / a.z;
  const amp = p.supplyV * Math.SQRT2;
  const T = 1 / p.freqHz;
  const tu = timeUnit(2 * T);
  const ts = linspace(0, 2 * T, 200);
  const fc = 1 / (TAU * r * c);
  return {
    cards: [
      card(bi('Fréquence de coupure', 'تردّد القطع', 'Cut-off frequency'), fmtHz(fc), 'fuchsia'),
      card(bi('Gain alternatif', 'الكسب المتناوب', 'AC gain'), `${(gain * 100).toFixed(1)} %`, 'amber'),
      card(bi('Composante continue en sortie', 'المركّبة المستمرّة في المخرج', 'DC at the output'), '0 V', 'emerald'),
      card(bi('Composante continue en entrée', 'المركّبة المستمرّة في المدخل', 'DC at the input'), fmtV(p.dcOffsetV), 'stone'),
      card(L.xc, fmtOhm(a.xc), 'sky'),
    ],
    steps: [
      step(bi('Le continu est bloqué', 'المستمر محجوب', 'DC is blocked'), 'X_C(f = 0) = ∞', '—', `${fmtV(p.dcOffsetV)} → 0 V`),
      step(bi('Fréquence de coupure du passe-haut', 'تردّد قطع المرشّح ممرّر الترددات العالية', 'High-pass cut-off'), 'f_c = 1 / (2π·R·C)', `1 / (2π × ${s3(r)} × ${fmtF(c)})`, fmtHz(fc)),
      step(bi('L’alternatif passe', 'المتناوب يمرّ', 'AC passes'), 'G = R / √(R² + X_C²)', `${s3(r)} / ${s3(a.z)}`, `${(gain * 100).toFixed(1)} %`, 'emerald'),
    ],
    summary: `G = R/√(R² + X_C²) = ${(gain * 100).toFixed(1)} %`,
    status: bi(
      'Condensateur de liaison : il laisse passer le signal alternatif et bloque la composante continue (polarisation d’un étage).',
      'مكثّف الربط: يمرّر الإشارة المتناوبة ويحجب المركّبة المستمرّة (استقطاب طابق).',
      'Coupling capacitor: it passes the AC signal and blocks the DC component (bias of a stage).'
    ),
    plot: {
      title: bi('Entrée (continu + signal) et sortie sur R', 'المدخل (مستمر + إشارة) والمخرج على R', 'Input (DC + signal) and output across R'),
      xLabel: bi(tu.fr, tu.ar, tu.en),
      xUnit: tu.unit,
      traces: [
        { label: 'u_e(t)', color: '#38bdf8', unit: 'V', points: ts.map((t) => [t * tu.k, p.dcOffsetV + amp * Math.sin(TAU * p.freqHz * t)] as [number, number]) },
        { label: 'u_s(t)', color: '#e879f9', unit: 'V', points: ts.map((t) => [t * tu.k, gain * amp * Math.sin(TAU * p.freqHz * t + a.phi)] as [number, number]) },
      ],
    },
    flow: 0.5,
    charge: 0.6,
    ac: true,
    labels: { src: `${p.dcOffsetV} V + ${p.supplyV} V~`, R: fmtOhm(r), C: fmtF(c), I: fmtA((p.supplyV * gain) / r) },
  };
}

// ---------------------------------------------------------------------------
// 7. Capacitive reactance
// ---------------------------------------------------------------------------
export const reactance = (f: number, c: number) => 1 / (TAU * f * c);

function simReactance(p: CapSimParams): CapSimReadout {
  const c = uf(p.capUF);
  const xc = reactance(p.freqHz, c);
  const i = p.supplyV / xc;
  const q = p.supplyV * i;
  const fs = logspace(1, 1e6, 80);
  const plot: ScopePlot =
    p.plotMode === 'alt'
      ? {
          title: bi('Courant efficace en fonction de la fréquence', 'التيار الفعّال بدلالة التردّد', 'RMS current versus frequency'),
          xLabel: bi('Fréquence f', 'التردّد f', 'Frequency f'),
          xUnit: 'Hz',
          xLog: true,
          yLog: true,
          traces: [{ label: 'I = U·2πfC', color: '#e879f9', unit: 'A', points: fs.map((f) => [f, p.supplyV / reactance(f, c)] as [number, number]) }],
          markerX: p.freqHz,
          markerY: i,
        }
      : {
          title: bi('Réactance capacitive en fonction de la fréquence', 'المفاعلة السعوية بدلالة التردّد', 'Capacitive reactance versus frequency'),
          xLabel: bi('Fréquence f', 'التردّد f', 'Frequency f'),
          xUnit: 'Hz',
          xLog: true,
          yLog: true,
          traces: [
            { label: `X_C (${fmtF(c)})`, color: '#e879f9', unit: 'Ω', points: fs.map((f) => [f, reactance(f, c)] as [number, number]) },
            { label: `X_C (${fmtF(10 * c)})`, color: '#64748b', unit: 'Ω', dashed: true, points: fs.map((f) => [f, reactance(f, 10 * c)] as [number, number]) },
          ],
          markerX: p.freqHz,
          markerY: xc,
        };
  return {
    cards: [
      card(L.xc, fmtOhm(xc), 'fuchsia'),
      card(bi('Courant efficace I', 'التيار الفعّال I', 'RMS current I'), fmtA(i), 'amber'),
      card(bi('Puissance réactive Q', 'القدرة الردّية Q', 'Reactive power Q'), `${s3(q)} var`, 'sky'),
      card(bi('Puissance active P', 'القدرة الفعّالة P', 'Active power P'), '0 W', 'emerald'),
      card(bi('Pulsation ω', 'النبض ω', 'Angular frequency ω'), `${s3(TAU * p.freqHz)} rad/s`, 'stone'),
    ],
    steps: [
      step(bi('Pulsation', 'النبض', 'Angular frequency'), 'ω = 2π·f', `2π × ${p.freqHz}`, `${s3(TAU * p.freqHz)} rad/s`),
      step(bi('Réactance', 'المفاعلة', 'Reactance'), 'X_C = 1 / (ω·C)', `1 / (${s3(TAU * p.freqHz)} × ${fmtF(c)})`, fmtOhm(xc), 'emerald'),
      step(bi('Loi d’Ohm en alternatif', 'قانون أوم في المتناوب', 'Ohm’s law on AC'), 'I = U / X_C', `${p.supplyV} / ${s3(xc)}`, fmtA(i)),
      step(bi('Puissance réactive (aucun échauffement)', 'القدرة الردّية (دون تسخين)', 'Reactive power (no heating)'), 'Q = U·I', `${p.supplyV} × ${fmtA(i)}`, `${s3(q)} var`),
    ],
    summary: `X_C = 1/(2πfC) = ${fmtOhm(xc)}`,
    status: bi(
      'Plus la fréquence (ou la capacité) est grande, plus le condensateur « laisse passer » : X_C est inversement proportionnelle à f et à C.',
      'كلما كبر التردّد (أو السعة) زاد « تمرير » المكثّف: X_C تتناسب عكسياً مع f ومع C.',
      'The higher the frequency (or the capacitance), the more the capacitor “lets through”: X_C is inversely proportional to f and C.'
    ),
    plot,
    flow: clamp(Math.log10(1 + i * 50) / 2, 0.1, 1),
    charge: 0.7,
    ac: true,
    labels: { src: `${p.supplyV} V ~ ${s3(p.freqHz)} Hz`, C: fmtF(c), I: fmtA(i), X: fmtOhm(xc) },
  };
}

// ---------------------------------------------------------------------------
// 8. RC transient
// ---------------------------------------------------------------------------
export const rcCharge = (u: number, t: number, tau: number) => u * (1 - Math.exp(-t / tau));
/** Steady-state extremes of u_C for a 0/U square wave (50 % duty) applied to RC. */
export function rcSquareLevels(u: number, fHz: number, tau: number) {
  const a = Math.exp(-1 / (2 * fHz * tau));
  return { hi: u / (1 + a), lo: (a * u) / (1 + a) };
}

function simRc(p: CapSimParams): CapSimReadout {
  const c = uf(p.capUF);
  const r = p.resOhm;
  const tau = r * c;
  const u = p.supplyV;
  if (p.rcMode === 'square') {
    const T = 1 / p.squareHz;
    const { hi, lo } = rcSquareLevels(u, p.squareHz, tau);
    const tu = timeUnit(2 * T);
    const pts: [number, number][] = [];
    const ins: [number, number][] = [];
    const urs: [number, number][] = [];
    for (let k = 0; k < 2; k++) {
      const t0 = k * T;
      ins.push([t0 * tu.k, 0], [t0 * tu.k, u], [(t0 + T / 2) * tu.k, u], [(t0 + T / 2) * tu.k, 0]);
      for (const t of linspace(0, T / 2, 40)) {
        const v = u + (lo - u) * Math.exp(-t / tau);
        pts.push([(t0 + t) * tu.k, v]);
        urs.push([(t0 + t) * tu.k, u - v]);
      }
      for (const t of linspace(0, T / 2, 40)) {
        const v = hi * Math.exp(-t / tau);
        pts.push([(t0 + T / 2 + t) * tu.k, v]);
        urs.push([(t0 + T / 2 + t) * tu.k, -v]);
      }
    }
    ins.push([2 * T * tu.k, 0]);
    const ratio = tau / (T / 2);
    const role = ratio > 3 ? bi('intégrateur (lissage)', 'مكامل (تنعيم)', 'integrator (smoothing)') : ratio < 0.3 ? bi('dérivateur (impulsions)', 'مفاضل (نبضات)', 'differentiator (spikes)') : bi('intermédiaire', 'وسيط', 'intermediate');
    return {
      cards: [
        card(L.tau, fmtS(tau), 'fuchsia'),
        card(bi('Demi-période T/2', 'نصف الدور T/2', 'Half-period T/2'), fmtS(T / 2), 'stone'),
        card(bi('τ / (T/2)', 'τ / (T/2)', 'τ / (T/2)'), s3(ratio), 'amber'),
        card(bi('u_C min → max', 'u_C أدنى ← أقصى', 'u_C min → max'), `${f2(lo)} → ${f2(hi)} V`, 'sky'),
        card(bi('Rôle du circuit', 'دور الدارة', 'Circuit role'), '', 'emerald', role),
      ],
      steps: [
        step(L.tau, 'τ = R·C', `${s3(r)} × ${fmtF(c)}`, fmtS(tau)),
        step(bi('Niveau haut en régime établi', 'المستوى الأعلى في النظام المستقر', 'Steady-state high level'), 'U_max = U / (1 + e^(−T/2τ))', `${u} / (1 + e^(−${s3(T / 2 / tau)}))`, fmtV(hi)),
        step(bi('Ondulation', 'التموّج', 'Ripple'), 'ΔU = U_max − U_min', `${f2(hi)} − ${f2(lo)}`, fmtV(hi - lo), 'emerald'),
      ],
      summary: `τ = R·C = ${fmtS(tau)} · ΔU = ${fmtV(hi - lo)}`,
      status: bi(
        'Si τ ≫ T, u_C reste proche de la moyenne (filtre, intégrateur). Si τ ≪ T, u_C suit le créneau et u_R ne garde que des pointes aux fronts (dérivateur).',
        'إذا كان τ ≫ T يبقى u_C قريباً من المتوسّط (مرشّح، مكامل). وإذا كان τ ≪ T يتبع u_C المربّع ولا يحتفظ u_R إلا بنبضات عند الحواف (مفاضل).',
        'If τ ≫ T, u_C stays near the average (filter, integrator). If τ ≪ T, u_C follows the square wave and u_R keeps only spikes at the edges (differentiator).'
      ),
      plot: {
        title: p.plotMode === 'alt' ? bi('Créneau et tension u_R (dérivateur)', 'المربّع والجهد u_R (مفاضل)', 'Square wave and u_R (differentiator)') : bi('Créneau et tension u_C', 'المربّع والجهد u_C', 'Square wave and u_C'),
        xLabel: bi(tu.fr, tu.ar, tu.en),
        xUnit: tu.unit,
        traces: [
          { label: 'u_e', color: '#64748b', unit: 'V', dashed: true, points: ins },
          p.plotMode === 'alt' ? { label: 'u_R', color: '#fb923c', unit: 'V', points: urs } : { label: 'u_C', color: '#e879f9', unit: 'V', points: pts },
        ],
      },
      flow: clamp(1 / (ratio + 0.3), 0.1, 1),
      charge: (hi + lo) / 2 / Math.max(1e-9, u),
      ac: true,
      labels: { src: `0/${u} V · ${fmtHz(p.squareHz)}`, R: fmtOhm(r), C: fmtF(c), tau: fmtS(tau) },
    };
  }
  const charging = p.rcMode === 'charge';
  const tu = timeUnit(5 * tau);
  const i0 = u / r;
  const cu = curUnit(i0);
  const ts = linspace(0, 5 * tau, 120);
  const uc = (t: number) => (charging ? rcCharge(u, t, tau) : u * Math.exp(-t / tau));
  const ic = (t: number) => (charging ? 1 : -1) * i0 * Math.exp(-t / tau);
  return {
    cards: [
      card(L.tau, fmtS(tau), 'fuchsia'),
      card(bi('u_C à t = τ', 'u_C عند t = τ', 'u_C at t = τ'), `${fmtV(uc(tau))} (${charging ? '63,2' : '36,8'} %)`, 'sky'),
      card(bi('Durée ≈ 5τ (99,3 %)', 'المدّة ≈ 5τ (99.3 %)', 'Duration ≈ 5τ (99.3 %)'), fmtS(5 * tau), 'amber'),
      card(bi('Mi-chemin t = τ·ln 2', 'المنتصف t = τ·ln 2', 'Halfway t = τ·ln 2'), fmtS(tau * Math.LN2), 'stone'),
      card(bi('Courant initial', 'التيار الابتدائي', 'Initial current'), fmtA(charging ? i0 : -i0), 'rose'),
    ],
    steps: [
      step(L.tau, 'τ = R·C', `${s3(r)} Ω × ${fmtF(c)}`, fmtS(tau)),
      charging
        ? step(bi('Loi de charge', 'قانون الشحن', 'Charging law'), 'u_C(t) = U·(1 − e^(−t/τ))', `${u} × (1 − e^(−1))`, `${fmtV(uc(tau))} à t = τ`)
        : step(bi('Loi de décharge', 'قانون التفريغ', 'Discharging law'), 'u_C(t) = U·e^(−t/τ)', `${u} × e^(−1)`, `${fmtV(uc(tau))} à t = τ`),
      step(bi('Courant', 'التيار', 'Current'), 'i(t) = ±(U/R)·e^(−t/τ)', `${u} / ${s3(r)}`, `${fmtA(i0)} → 0`),
      step(bi('Fin pratique', 'النهاية العملية', 'Practical end'), 't ≈ 5τ', `5 × ${fmtS(tau)}`, fmtS(5 * tau), 'emerald'),
    ],
    summary: `τ = R·C = ${fmtS(tau)}`,
    status: charging
      ? bi('La charge est rapide au début puis ralentit : la tangente à l’origine coupe U au bout de τ.', 'يكون الشحن سريعاً في البداية ثم يتباطأ: يقطع المماس عند الأصل U بعد τ.', 'Charging is fast at first and then slows down: the tangent at the origin reaches U after τ.')
      : bi('En décharge, le courant change de sens : le condensateur se comporte comme un générateur qui s’épuise.', 'عند التفريغ يغيّر التيار اتجاهه: يتصرّف المكثّف كمولّد ينفد.', 'When discharging, the current reverses: the capacitor behaves like a source that runs down.'),
    plot: {
      title: charging ? bi('Charge du condensateur', 'شحن المكثّف', 'Capacitor charging') : bi('Décharge du condensateur', 'تفريغ المكثّف', 'Capacitor discharging'),
      xLabel: bi(tu.fr, tu.ar, tu.en),
      xUnit: tu.unit,
      traces: [
        { label: 'u_C(t)', color: '#e879f9', unit: 'V', points: ts.map((t) => [t * tu.k, uc(t)] as [number, number]) },
        { label: 'i(t)', color: '#38bdf8', unit: cu.unit, points: ts.map((t) => [t * tu.k, ic(t) * cu.k] as [number, number]) },
      ],
      markerX: tau * tu.k,
      markerY: uc(tau),
    },
    flow: 0.5,
    charge: charging ? 0.63 : 0.37,
    ac: false,
    labels: { src: charging ? `${u} V` : '0 V', R: fmtOhm(r), C: fmtF(c), tau: fmtS(tau) },
  };
}

// ---------------------------------------------------------------------------
// 9. Real capacitor
// ---------------------------------------------------------------------------
export function realImpedance(f: number, c: number, esr: number, esl: number, rLeak: number) {
  const w = TAU * f;
  // Z = ESR + jωL + (R_p ∥ 1/(jωC)) = ESR + jωL + R_p / (1 + jωR_pC)
  const den = 1 + (w * rLeak * c) ** 2;
  const re = esr + rLeak / den;
  const im = w * esl - (w * rLeak * rLeak * c) / den;
  return { re, im, mag: Math.hypot(re, im) };
}
export const selfResonance = (c: number, esl: number) => 1 / (TAU * Math.sqrt(c * esl));

function simReal(p: CapSimParams): CapSimReadout {
  const c = uf(p.capUF);
  const esl = p.eslNH * 1e-9;
  const rl = p.leakMOhm * 1e6;
  const srf = selfResonance(c, esl);
  const z = realImpedance(p.freqHz, c, p.esrOhm, esl, rl);
  const tanD = p.esrOhm * TAU * p.freqHz * c;
  const pr = p.rippleA ** 2 * p.esrOhm;
  const ileak = p.supplyV / rl;
  const tauL = rl * c;
  const inductive = p.freqHz > srf;
  let plot: ScopePlot;
  if (p.plotMode === 'alt') {
    const tu = timeUnit(3 * tauL);
    const ts = linspace(0, 3 * tauL, 80);
    plot = {
      title: bi('Autodécharge par la résistance de fuite', 'التفريغ الذاتي عبر مقاومة التسرّب', 'Self-discharge through the leakage resistance'),
      xLabel: bi(tu.fr, tu.ar, tu.en),
      xUnit: tu.unit,
      traces: [{ label: 'u_C(t)', color: '#e879f9', unit: 'V', points: ts.map((t) => [t * tu.k, p.supplyV * Math.exp(-t / tauL)] as [number, number]) }],
      markerX: tauL * tu.k,
      markerY: p.supplyV * Math.exp(-1),
    };
  } else {
    const fs = logspace(10, 1e8, 140);
    plot = {
      title: bi('Module de l’impédance |Z(f)|', 'طويلة الممانعة |Z(f)|', 'Impedance magnitude |Z(f)|'),
      xLabel: bi('Fréquence f', 'التردّد f', 'Frequency f'),
      xUnit: 'Hz',
      xLog: true,
      yLog: true,
      traces: [
        { label: '|Z|', color: '#e879f9', unit: 'Ω', points: fs.map((f) => [f, realImpedance(f, c, p.esrOhm, esl, rl).mag] as [number, number]) },
        { label: '1/ωC', color: '#64748b', unit: 'Ω', dashed: true, points: fs.map((f) => [f, reactance(f, c)] as [number, number]) },
      ],
      markerX: p.freqHz,
      markerY: z.mag,
    };
  }
  return {
    cards: [
      card(bi('Résonance propre f₀', 'الرنين الذاتي f₀', 'Self-resonance f₀'), fmtHz(srf), 'fuchsia'),
      card(bi('|Z| à f', '|Z| عند f', '|Z| at f'), fmtOhm(z.mag), inductive ? 'rose' : 'sky'),
      card(bi('Facteur de pertes tan δ', 'معامل الضياع tan δ', 'Loss factor tan δ'), s3(tanD), 'amber'),
      card(bi('Échauffement I²·ESR', 'التسخين I²·ESR', 'Heating I²·ESR'), fmtW(pr), pr > 0.5 ? 'rose' : 'emerald'),
      card(bi('Courant de fuite', 'تيار التسرّب', 'Leakage current'), fmtA(ileak), 'stone'),
      card(bi('Autodécharge τ = R_f·C', 'التفريغ الذاتي τ = R_f·C', 'Self-discharge τ = R_l·C'), fmtS(tauL), 'stone'),
    ],
    steps: [
      step(bi('Fréquence de résonance série (C avec ESL)', 'تردّد الرنين التسلسلي (C مع ESL)', 'Series resonance (C with ESL)'), 'f₀ = 1 / (2π·√(ESL·C))', `1 / (2π·√(${s3(esl)} × ${fmtF(c)}))`, fmtHz(srf)),
      step(bi('Impédance à f', 'الممانعة عند f', 'Impedance at f'), '|Z| = |ESR + j(ωL − 1/ωC)|', `f = ${fmtHz(p.freqHz)}`, fmtOhm(z.mag)),
      step(bi('Puissance dissipée par l’ondulation', 'القدرة المبدّدة بالتموّج', 'Ripple power dissipation'), 'P = I_rms²·ESR', `${p.rippleA}² × ${p.esrOhm}`, fmtW(pr), pr > 0.5 ? 'amber' : undefined),
      step(bi('Fuite', 'التسرّب', 'Leakage'), 'I_f = U / R_f', `${p.supplyV} / ${s3(rl)}`, fmtA(ileak)),
    ],
    summary: `f₀ = 1/(2π√(ESL·C)) = ${fmtHz(srf)}`,
    status: inductive
      ? bi(`Au-dessus de f₀ = ${fmtHz(srf)}, l’ESL domine : le « condensateur » se comporte comme une bobine. D’où les petits condensateurs céramiques placés en parallèle des gros.`, `فوق f₀ = ${fmtHz(srf)} يسيطر ESL: يتصرّف « المكثّف » كوشيعة. لذلك توضع مكثّفات خزفية صغيرة على التوازي مع الكبيرة.`, `Above f₀ = ${fmtHz(srf)} the ESL dominates: the “capacitor” behaves like an inductor. Hence small ceramic capacitors placed in parallel with large ones.`)
      : bi(`Sous f₀, le composant est capacitif. Au creux (f₀), |Z| ≈ ESR = ${fmtOhm(p.esrOhm)}.`, `تحت f₀ يكون المكوّن سعوياً. وعند القاع (f₀) يكون |Z| ≈ ESR = ${fmtOhm(p.esrOhm)}.`, `Below f₀ the part is capacitive. At the dip (f₀), |Z| ≈ ESR = ${fmtOhm(p.esrOhm)}.`),
    warning:
      pr > 0.5
        ? bi(`${fmtW(pr)} dissipés dans l’ESR : un électrolytique chauffe, sèche et gonfle. Choisir un modèle « low ESR » ou en mettre plusieurs en parallèle.`, `${fmtW(pr)} تتبدّد في ESR: يسخن المكثّف الكهركيميائي ويجفّ وينتفخ. اختر نموذج « low ESR » أو ضع عدّة مكثّفات على التوازي.`, `${fmtW(pr)} dissipated in the ESR: an electrolytic heats up, dries out and bulges. Choose a “low ESR” part or put several in parallel.`)
        : undefined,
    plot,
    flow: 0.4,
    charge: 0.7,
    ac: true,
    labels: { C: fmtF(c), ESR: fmtOhm(p.esrOhm), ESL: `${s3(p.eslNH)} nH`, Rf: fmtOhm(rl), f0: fmtHz(srf) },
  };
}

// ---------------------------------------------------------------------------
// 10. Applications
// ---------------------------------------------------------------------------
export const DIODE_DROP = 0.7;

/** Full-wave bridge + reservoir capacitor + constant-current load, stepped in time. */
export function smoothingSim(vRms: number, fMains: number, c: number, iLoad: number) {
  const vpk = vRms * Math.SQRT2 - 2 * DIODE_DROP;
  const T = 1 / fMains;
  const n = 4000;
  const dt = (5 * T) / n;
  let v = vpk;
  const out: [number, number, number][] = [];
  let conduct = 0;
  for (let k = 0; k <= n; k++) {
    const t = k * dt;
    const vs = Math.abs(vRms * Math.SQRT2 * Math.sin(TAU * fMains * t)) - 2 * DIODE_DROP;
    let on = false;
    if (vs >= v) {
      v = vs;
      on = true;
    } else v = Math.max(0, v - (iLoad * dt) / c);
    if (t >= 3 * T) {
      out.push([t - 3 * T, vs, v]);
      if (on) conduct++;
    }
  }
  const vs = out.map((o) => o[2]);
  const max = Math.max(...vs);
  const min = Math.min(...vs);
  const avg = vs.reduce((a, b) => a + b, 0) / vs.length;
  return { vpk, out, ripple: max - min, avg, min, conductFrac: conduct / out.length, approx: iLoad / (2 * fMains * c) };
}
export const TIMER_LN3 = Math.log(3);

function simApplication(p: CapSimParams): CapSimReadout {
  const c = uf(p.capUF);
  if (p.app === 'smoothing') {
    const s = smoothingSim(p.transformerV, p.freqHz, c, p.loadA);
    const lowDip = s.min < 0.75 * s.vpk;
    return {
      cards: [
        card(bi('Tension crête redressée', 'الجهد الأعظمي المقوَّم', 'Rectified peak'), fmtV(s.vpk), 'sky'),
        card(bi('Ondulation ΔU (simulée)', 'التموّج ΔU (محاكى)', 'Ripple ΔU (simulated)'), fmtV(s.ripple), lowDip ? 'rose' : 'fuchsia'),
        card(bi('Estimation I/(2fC)', 'التقدير I/(2fC)', 'Estimate I/(2fC)'), fmtV(s.approx), 'amber'),
        card(bi('Tension moyenne', 'الجهد المتوسّط', 'Average voltage'), fmtV(s.avg), 'emerald'),
        card(bi('Durée de conduction des diodes', 'مدّة توصيل الدايودات', 'Diode conduction time'), fmtPct(s.conductFrac), 'stone'),
      ],
      steps: [
        step(bi('Crête après le pont (2 diodes)', 'الذروة بعد الجسر (دايودان)', 'Peak after the bridge (2 diodes)'), 'Û = U·√2 − 2·0,7', `${p.transformerV} × 1.414 − 1.4`, fmtV(s.vpk)),
        step(bi('Décharge entre deux crêtes (T/2)', 'التفريغ بين ذروتين (T/2)', 'Discharge between peaks (T/2)'), 'ΔU ≈ I / (2·f·C)', `${p.loadA} / (2 × ${p.freqHz} × ${fmtF(c)})`, fmtV(s.approx)),
        step(bi('Valeur simulée (décharge réellement plus courte)', 'القيمة المحاكاة (التفريغ أقصر فعلاً)', 'Simulated value (discharge actually shorter)'), 'ΔU = U_max − U_min', `${f2(s.vpk)} − ${f2(s.min)}`, fmtV(s.ripple), 'emerald'),
      ],
      summary: `ΔU ≈ I/(2fC) = ${fmtV(s.approx)}`,
      status: bi(
        'Le condensateur réservoir se recharge brièvement à chaque crête puis alimente seul la charge : les diodes ne conduisent que pendant une petite fraction du temps, par impulsions de fort courant.',
        'يُعاد شحن مكثّف الخزّان لفترة قصيرة عند كل ذروة ثم يغذّي الحمل وحده: لا توصل الدايودات إلا جزءاً صغيراً من الوقت، بنبضات تيار قوية.',
        'The reservoir capacitor recharges briefly at each peak and then feeds the load alone: the diodes conduct only for a small fraction of the time, in high-current pulses.'
      ),
      warning: lowDip ? bi('Ondulation trop forte : augmenter C ou réduire le courant de charge.', 'تموّج كبير جداً: زد C أو قلّل تيار الحمل.', 'Ripple too large: increase C or reduce the load current.') : undefined,
      plot: {
        title: bi('Redressement double alternance et lissage', 'تقويم الموجة الكاملة والتنعيم', 'Full-wave rectification and smoothing'),
        xLabel: bi('Temps t', 'الزمن t', 'Time t'),
        xUnit: 'ms',
        traces: [
          { label: '|u|', color: '#64748b', unit: 'V', dashed: true, points: s.out.filter((_, i) => i % 4 === 0).map((o) => [o[0] * 1000, Math.max(0, o[1])] as [number, number]) },
          { label: 'u_C', color: '#e879f9', unit: 'V', points: s.out.filter((_, i) => i % 4 === 0).map((o) => [o[0] * 1000, o[2]] as [number, number]) },
        ],
      },
      flow: clamp(p.loadA, 0.15, 1),
      charge: s.avg / Math.max(1, s.vpk),
      ac: true,
      labels: { src: `${p.transformerV} V ~ ${p.freqHz} Hz`, C: fmtF(c), I: fmtA(p.loadA), U: fmtV(s.avg) },
    };
  }
  if (p.app === 'timer') {
    const tau = p.resOhm * c;
    const t = tau * TIMER_LN3;
    const tu = timeUnit(3 * tau);
    const ts = linspace(0, 3 * tau, 100);
    return {
      cards: [
        card(bi('Durée de la temporisation', 'مدّة التأجيل', 'Delay time'), fmtS(t), 'fuchsia'),
        card(L.tau, fmtS(tau), 'sky'),
        card(bi('Seuil (2/3 de U)', 'العتبة (2/3 من U)', 'Threshold (2/3 of U)'), fmtV((2 / 3) * p.supplyV), 'amber'),
        card(bi('Rapport T / RC', 'النسبة T / RC', 'Ratio T / RC'), 'ln 3 ≈ 1,1', 'stone'),
      ],
      steps: [
        step(L.tau, 'τ = R·C', `${s3(p.resOhm)} × ${fmtF(c)}`, fmtS(tau)),
        step(bi('Instant où u_C atteint 2U/3', 'اللحظة التي يبلغ فيها u_C قيمة 2U/3', 'When u_C reaches 2U/3'), 'U(1 − e^(−t/τ)) = 2U/3 ⇒ t = τ·ln 3', `${fmtS(tau)} × 1.0986`, fmtS(t), 'emerald'),
      ],
      summary: `T = R·C·ln 3 ≈ 1,1·R·C = ${fmtS(t)}`,
      status: bi(
        'Monostable de type 555 : le condensateur se charge à travers R ; quand u_C atteint 2/3 de l’alimentation, le comparateur bascule et la sortie retombe. La durée ne dépend pas de la tension d’alimentation.',
        'دارة أحادية الاستقرار من نوع 555: يُشحن المكثّف عبر R؛ وحين يبلغ u_C ثلثي التغذية ينقلب المقارن وتنخفض المخرجة. لا تتعلّق المدّة بجهد التغذية.',
        '555-type monostable: the capacitor charges through R; when u_C reaches 2/3 of the supply, the comparator flips and the output falls. The delay does not depend on the supply voltage.'
      ),
      plot: {
        title: bi('Charge jusqu’au seuil de 2/3', 'الشحن حتى عتبة 2/3', 'Charging up to the 2/3 threshold'),
        xLabel: bi(tu.fr, tu.ar, tu.en),
        xUnit: tu.unit,
        traces: [
          { label: 'u_C(t)', color: '#e879f9', unit: 'V', points: ts.map((x) => [x * tu.k, rcCharge(p.supplyV, x, tau)] as [number, number]) },
          { label: '2U/3', color: '#f43f5e', unit: 'V', dashed: true, points: [[0, (2 / 3) * p.supplyV], [3 * tau * tu.k, (2 / 3) * p.supplyV]] },
        ],
        markerX: t * tu.k,
        markerY: (2 / 3) * p.supplyV,
      },
      flow: 0.3,
      charge: 2 / 3,
      ac: false,
      labels: { src: `${p.supplyV} V`, R: fmtOhm(p.resOhm), C: fmtF(c), T: fmtS(t) },
    };
  }
  // RC low-pass filter
  const fc = 1 / (TAU * p.resOhm * c);
  const h = (f: number) => 1 / Math.sqrt(1 + (f / fc) ** 2);
  const g = h(p.freqHz);
  const fs = logspace(Math.max(1, fc / 1000), fc * 1000, 100);
  return {
    cards: [
      card(bi('Fréquence de coupure f_c', 'تردّد القطع f_c', 'Cut-off frequency f_c'), fmtHz(fc), 'fuchsia'),
      card(bi('Gain à f', 'الكسب عند f', 'Gain at f'), `${(20 * Math.log10(g)).toFixed(1)} dB`, 'sky'),
      card(bi('Rapport U_s / U_e', 'النسبة U_s / U_e', 'Ratio U_out / U_in'), `${(g * 100).toFixed(1)} %`, 'amber'),
      card(bi('Déphasage', 'فرق الطور', 'Phase shift'), `−${f1(deg(Math.atan(p.freqHz / fc)))}°`, 'stone'),
    ],
    steps: [
      step(bi('Fréquence de coupure', 'تردّد القطع', 'Cut-off frequency'), 'f_c = 1 / (2π·R·C)', `1 / (2π × ${s3(p.resOhm)} × ${fmtF(c)})`, fmtHz(fc)),
      step(bi('Gain à la fréquence f', 'الكسب عند التردّد f', 'Gain at frequency f'), '|H| = 1 / √(1 + (f/f_c)²)', `f/f_c = ${s3(p.freqHz / fc)}`, `${(20 * Math.log10(g)).toFixed(1)} dB`, 'emerald'),
    ],
    summary: `f_c = 1/(2πRC) = ${fmtHz(fc)}`,
    status: bi(
      'Filtre passe-bas RC : aux basses fréquences X_C est grande et u_s ≈ u_e ; au-delà de f_c, le condensateur court-circuite le signal (−20 dB par décade).',
      'مرشّح RC ممرّر للترددات المنخفضة: في الترددات المنخفضة تكون X_C كبيرة و u_s ≈ u_e؛ وبعد f_c يقصر المكثّف الإشارة (−20 dB لكل عقد).',
      'RC low-pass filter: at low frequency X_C is large and u_out ≈ u_in; beyond f_c the capacitor shorts the signal (−20 dB per decade).'
    ),
    plot: {
      title: bi('Diagramme de Bode du filtre RC', 'مخطّط بود للمرشّح RC', 'Bode plot of the RC filter'),
      xLabel: bi('Fréquence f', 'التردّد f', 'Frequency f'),
      xUnit: 'Hz',
      xLog: true,
      traces: [{ label: '|H| (dB)', color: '#e879f9', unit: 'dB', points: fs.map((f) => [f, 20 * Math.log10(h(f))] as [number, number]) }],
      markerX: p.freqHz,
      markerY: 20 * Math.log10(g),
    },
    flow: 0.4,
    charge: g,
    ac: true,
    labels: { src: `${fmtHz(p.freqHz)}`, R: fmtOhm(p.resOhm), C: fmtF(c), fc: fmtHz(fc) },
  };
}

// ---------------------------------------------------------------------------
// Dispatcher & report
// ---------------------------------------------------------------------------
export function computeCapSimulation(p: CapSimParams): CapSimReadout {
  switch (p.topology) {
    case 'principle':
      return simPrinciple(p);
    case 'capacitance':
      return simCapacitance(p);
    case 'didt':
      return simDidt(p);
    case 'energy':
      return simEnergy(p);
    case 'combination':
      return simCombination(p);
    case 'dc-ac':
      return simDcAc(p);
    case 'reactance':
      return simReactance(p);
    case 'rc':
      return simRc(p);
    case 'real':
      return simReal(p);
    case 'application':
    default:
      return simApplication(p);
  }
}

export function buildCapReport(sim: CapSimReadout, lang: Lang): VoltageCalcReport {
  return {
    headerTitle: lang === 'fr' ? 'Calcul pas à pas' : lang === 'ar' ? 'الحساب خطوة بخطوة' : 'Step-by-step calculation',
    summaryEquation: sim.summary,
    steps: sim.steps.map((s) => ({ label: s.label[lang], formula: s.formula, substitution: s.substitution, result: s.result, tone: s.tone })),
  };
}

// ---------------------------------------------------------------------------
// Tools
// ---------------------------------------------------------------------------
const TOL: Record<string, number> = { B: 0.1, C: 0.25, D: 0.5, F: 1, G: 2, J: 5, K: 10, M: 20, Z: 80 };

/** Decode a 3-digit capacitor code (e.g. "104", "473J", "2A104K") → pF value and tolerance. */
export function decodeCapCode(raw: string): { pF: number; tolPct?: number; voltage?: string } | null {
  const s = raw.trim().toUpperCase().replace(/\s+/g, '');
  const m = /^(\d[A-Z])?(\d{2})(\d)([BCDFGJKMZ])?$/.exec(s);
  if (m) {
    const mult = Number(m[3]);
    const base = Number(m[2]);
    const pF = mult === 9 ? base * 0.1 : mult === 8 ? base * 0.01 : base * 10 ** mult;
    return { pF, tolPct: m[4] ? TOL[m[4]] : undefined, voltage: m[1] ?? undefined };
  }
  const r = /^(\d+)R(\d+)$/.exec(s);
  if (r) return { pF: Number(`${r[1]}.${r[2]}`) };
  return null;
}
