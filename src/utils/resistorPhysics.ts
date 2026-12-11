// Modèles physiques de la filière « Résistances » (loi d'Ohm, associations, puissance,
// tolérance, coefficient de température, potentiomètre, capteurs résistifs).
// Toutes les grandeurs internes sont en unités SI (V, A, Ω, W, °C).
import { BiText, Lang } from '../types';
import { VoltageCalcReport } from './voltageCalculations';
import { fmtA, fmtOhm, fmtV, fmtW, InductorStep, ScopePlot } from './inductorPhysics';

export { fmtA, fmtOhm, fmtV, fmtW };

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

// ---------------------------------------------------------------------------
// Séries normalisées et code des couleurs (CEI 60062 / CEI 60063)
// ---------------------------------------------------------------------------
export const E12 = [1.0, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2];
export const E24 = [1.0, 1.1, 1.2, 1.3, 1.5, 1.6, 1.8, 2.0, 2.2, 2.4, 2.7, 3.0, 3.3, 3.6, 3.9, 4.3, 4.7, 5.1, 5.6, 6.2, 6.8, 7.5, 8.2, 9.1];
export const E96 = [
  100, 102, 105, 107, 110, 113, 115, 118, 121, 124, 127, 130, 133, 137, 140, 143, 147, 150, 154, 158, 162, 165, 169, 174, 178, 182, 187, 191, 196, 200, 205, 210, 215, 221, 226, 232, 237, 243, 249, 255, 261, 267, 274, 280, 287, 294, 301, 309,
  316, 324, 332, 340, 348, 357, 365, 374, 383, 392, 402, 412, 422, 432, 442, 453, 464, 475, 487, 499, 511, 523, 536, 549, 562, 576, 590, 604, 619, 634, 649, 665, 681, 698, 715, 732, 750, 768, 787, 806, 825, 845, 866, 887, 909, 931, 953, 976,
].map((v) => v / 100);

export type ESeries = 'E12' | 'E24' | 'E96';
export const SERIES: Record<ESeries, number[]> = { E12, E24, E96 };
/** Série normalisée associée à une tolérance (E12 : 10 %, E24 : 5 %, E96 : 1 %). */
export const seriesForTol = (tolPct: number): ESeries => (tolPct <= 2 ? 'E96' : tolPct <= 5 ? 'E24' : 'E12');

/** Valeur normalisée la plus proche (en échelle logarithmique). */
export function nearestE(r: number, s: ESeries): number {
  if (!(r > 0)) return 0;
  const dec = 10 ** Math.floor(Math.log10(r));
  const cands = [...SERIES[s].map((m) => m * dec), 10 * dec, SERIES[s][SERIES[s].length - 1] * dec * 0.1];
  let best = cands[0];
  for (const c of cands) if (Math.abs(Math.log(c / r)) < Math.abs(Math.log(best / r))) best = c;
  return +best.toPrecision(3);
}
/** Valeur normalisée immédiatement supérieure ou égale. */
export function nextE(r: number, s: ESeries): number {
  if (!(r > 0)) return 0;
  const dec = 10 ** Math.floor(Math.log10(r));
  for (const m of SERIES[s]) if (m * dec >= r * 0.9999) return +(m * dec).toPrecision(3);
  return +(10 * dec).toPrecision(3);
}

export interface Band {
  color: string;
  name: BiText;
}
const DIGIT: Band[] = [
  { color: '#111111', name: bi('noir', 'أسود', 'black') },
  { color: '#7c3f12', name: bi('marron', 'بنّي', 'brown') },
  { color: '#dc2626', name: bi('rouge', 'أحمر', 'red') },
  { color: '#f97316', name: bi('orange', 'برتقالي', 'orange') },
  { color: '#facc15', name: bi('jaune', 'أصفر', 'yellow') },
  { color: '#16a34a', name: bi('vert', 'أخضر', 'green') },
  { color: '#2563eb', name: bi('bleu', 'أزرق', 'blue') },
  { color: '#7c3aed', name: bi('violet', 'بنفسجي', 'violet') },
  { color: '#6b7280', name: bi('gris', 'رمادي', 'grey') },
  { color: '#f8fafc', name: bi('blanc', 'أبيض', 'white') },
];
const GOLD: Band = { color: '#d4a017', name: bi('or', 'ذهبي', 'gold') };
const SILVER: Band = { color: '#c0c0c0', name: bi('argent', 'فضّي', 'silver') };
export const TOLERANCES = [0.1, 0.25, 0.5, 1, 2, 5, 10];
const TOL_BAND: Record<string, Band> = {
  '0.1': DIGIT[7],
  '0.25': DIGIT[6],
  '0.5': DIGIT[5],
  '1': DIGIT[1],
  '2': DIGIT[2],
  '5': GOLD,
  '10': SILVER,
};
export const DIGIT_BANDS = DIGIT;
export const MULT_BANDS: { exp: number; band: Band }[] = [...DIGIT.map((b, i) => ({ exp: i, band: b })), { exp: -1, band: GOLD }, { exp: -2, band: SILVER }];
export const TOL_BANDS = TOLERANCES.map((t) => ({ tol: t, band: TOL_BAND[String(t)] }));

/**
 * Anneaux d'une résistance : 4 anneaux (2 chiffres) si la tolérance ≥ 2 %, sinon 5 anneaux (3 chiffres).
 * Renvoie aussi la valeur effectivement codée (arrondie à 2 ou 3 chiffres significatifs).
 */
export function colorBands(r: number, tolPct: number): { bands: Band[]; value: number; digits: number } {
  const digits = tolPct >= 2 ? 2 : 3;
  let exp = Math.floor(Math.log10(r)) - (digits - 1);
  let mant = Math.round(r / 10 ** exp);
  if (mant >= 10 ** digits) {
    mant = Math.round(mant / 10);
    exp += 1;
  }
  exp = Math.max(-2, Math.min(9, exp));
  const ds = String(mant).padStart(digits, '0').split('').map(Number);
  const mult = exp === -1 ? GOLD : exp === -2 ? SILVER : DIGIT[exp];
  const tolBand = TOL_BAND[String(tolPct)] ?? GOLD;
  return { bands: [...ds.map((d) => DIGIT[d]), mult, tolBand], value: +(mant * 10 ** exp).toPrecision(digits), digits };
}

// ---------------------------------------------------------------------------
// Technologies et capteurs
// ---------------------------------------------------------------------------
export type ResTech = 'carbon' | 'thick' | 'metal' | 'shunt' | 'copper';
export const TECHS: Record<ResTech, { name: BiText; alphaPpm: number; color: string; body: string }> = {
  carbon: { name: bi('Couche carbone', 'طبقة كربونية', 'Carbon film'), alphaPpm: -300, color: '#a16207', body: '#d6c4a0' },
  thick: { name: bi('Couche épaisse CMS', 'طبقة سميكة SMD', 'Thick-film SMD'), alphaPpm: 100, color: '#64748b', body: '#1c1c1e' },
  metal: { name: bi('Couche métallique', 'طبقة معدنية', 'Metal film'), alphaPpm: 25, color: '#3b82f6', body: '#5b8bd9' },
  shunt: { name: bi('Shunt manganine', 'شنت منغانين', 'Manganin shunt'), alphaPpm: 10, color: '#10b981', body: '#9ca3af' },
  copper: { name: bi('Fil de cuivre', 'سلك نحاسي', 'Copper wire'), alphaPpm: 3930, color: '#f97316', body: '#b45309' },
};
export const TECH_KINDS = Object.keys(TECHS) as ResTech[];
/** R(T) = R₂₅ · (1 + α·(T − 25 °C)). */
export const resAtTemp = (r25: number, tech: ResTech, tC: number) => r25 * (1 + TECHS[tech].alphaPpm * 1e-6 * (tC - 25));

export type SensorKind = 'ntc' | 'pt1000' | 'ldr';
export const NTC_R25 = 10000;
export const NTC_B = 3950;
/** Constante de dissipation d'une CTN perle (≈ 1,5 mW/K dans l'air calme). */
export const NTC_DELTA = 1.5e-3;
export const LDR_R10 = 15000;
export const LDR_GAMMA = 0.6;
export const LDR_DARK = 1e6;
/** CTN : R = R₂₅ · exp(B · (1/T − 1/T₂₅)), T en kelvins. */
export const ntcR = (tC: number) => NTC_R25 * Math.exp(NTC_B * (1 / (tC + 273.15) - 1 / 298.15));
/** Pt1000 (CEI 60751, T ≥ 0 °C) : R = 1000 · (1 + A·T + B·T²) ; le terme C sous 0 °C est négligé. */
export const pt1000R = (tC: number) => 1000 * (1 + 3.9083e-3 * tC - 5.775e-7 * tC * tC);
/** Photorésistance type GL5528 : R = R₁₀ · (E/10 lx)^(−γ), plafonnée à la résistance d'obscurité. */
export const ldrR = (lux: number) => Math.min(LDR_DARK, LDR_R10 * (Math.max(lux, 1e-3) / 10) ** -LDR_GAMMA);
export const sensorR = (k: SensorKind, tC: number, lux: number) => (k === 'ntc' ? ntcR(tC) : k === 'pt1000' ? pt1000R(tC) : ldrR(lux));

// ---------------------------------------------------------------------------
// Puissance : courbe de déclassement des résistances à couche (pleine puissance jusqu'à 70 °C, nulle à 155 °C)
// ---------------------------------------------------------------------------
export const T_RATED = 70;
export const T_MAX = 155;
export const RATINGS = [0.125, 0.25, 0.5, 1, 2, 3];
/** Résistance thermique équivalente (K/W) déduite de la courbe de déclassement. */
export const thermalRes = (ratingW: number) => (T_MAX - T_RATED) / ratingW;
/** Puissance admissible à la température ambiante Ta. */
export const deratedPower = (ratingW: number, ta: number) => (ta <= T_RATED ? ratingW : ta >= T_MAX ? 0 : (ratingW * (T_MAX - ta)) / (T_MAX - T_RATED));
/** Température du point chaud : T = Ta + P · R_th. */
export const hotSpot = (p: number, ratingW: number, ta: number) => ta + p * thermalRes(ratingW);

export const parallel = (...rs: number[]) => 1 / rs.reduce((s, r) => s + 1 / r, 0);

// ---------------------------------------------------------------------------
// Paramètres de simulation
// ---------------------------------------------------------------------------
export type ResTopology = 'ohm' | 'series' | 'parallel' | 'power' | 'tolerance' | 'tempco' | 'pot' | 'sensor';
export type PotMode = 'divider' | 'rheostat';

export interface ResistorSimParams {
  chapterId: number;
  exampleId: string;
  topology: ResTopology;
  plotMode: 'default' | 'alt';
  sourceV: number;
  r1: number;
  r2: number;
  r3: number;
  nRes: 2 | 3;
  // puissance
  ratingW: number;
  ambientC: number;
  // tolérance
  tolPct: number;
  // température
  tech: ResTech;
  tempC: number;
  // potentiomètre
  potOhm: number;
  wiper: number;
  potMode: PotMode;
  loadOhm: number;
  loadOn: boolean;
  // capteurs
  sensor: SensorKind;
  sensorTop: boolean;
  lux: number;
}

export function createDefaultResistorParams(o: Partial<ResistorSimParams> = {}): ResistorSimParams {
  return {
    chapterId: 1,
    exampleId: '',
    topology: 'ohm',
    plotMode: 'default',
    sourceV: 9,
    r1: 1000,
    r2: 2000,
    r3: 1500,
    nRes: 2,
    ratingW: 0.25,
    ambientC: 25,
    tolPct: 5,
    tech: 'metal',
    tempC: 25,
    potOhm: 10000,
    wiper: 0.5,
    potMode: 'divider',
    loadOhm: 10000,
    loadOn: false,
    sensor: 'ntc',
    sensorTop: true,
    lux: 10,
    ...o,
  };
}

// ---------------------------------------------------------------------------
// Sortie de simulation
// ---------------------------------------------------------------------------
export interface ResistorCard {
  label: BiText;
  value: string;
  valueBi?: BiText;
  tone: 'rose' | 'amber' | 'sky' | 'emerald' | 'indigo' | 'stone';
}

export interface ResistorSimReadout {
  cards: ResistorCard[];
  steps: InductorStep[];
  summary: string;
  status: BiText;
  warning?: BiText;
  plot: ScopePlot;
  /** 0..1 intensité du courant principal (vitesse d'animation). */
  flow: number;
  /** 0..1 échauffement de chaque résistance (R1, R2, R3). */
  heat: [number, number, number];
  /** Valeurs utiles au dessin des schémas et de la carte. */
  v: Record<string, number>;
}

const linspace = (a: number, b: number, n: number) => Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1));
const logspace = (a: number, b: number, n: number) => linspace(Math.log10(a), Math.log10(b), n).map((x) => 10 ** x);
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const mA = (i: number) => i * 1000;
const f2 = (v: number) => v.toFixed(2);
const pct = (x: number, d = 2) => `${(x * 100).toFixed(d)} %`;
/** Échauffement visuel : 0 à 25 mW, 1 vers 0,25 W (puissance d'une résistance ¼ W). */
const heatOf = (p: number, rating = 0.25) => clamp01((p / rating - 0.1) / 0.9);

export function computeResistorSimulation(p: ResistorSimParams): ResistorSimReadout {
  switch (p.topology) {
    case 'series':
      return simSeries(p);
    case 'parallel':
      return simParallel(p);
    case 'power':
      return simPower(p);
    case 'tolerance':
      return simTolerance(p);
    case 'tempco':
      return simTempco(p);
    case 'pot':
      return simPot(p);
    case 'sensor':
      return simSensor(p);
    case 'ohm':
    default:
      return simOhm(p);
  }
}

// ----- ch. 1 : loi d'Ohm -----------------------------------------------------
function simOhm(p: ResistorSimParams): ResistorSimReadout {
  const E = p.sourceV;
  const R = p.r1;
  const I = E / R;
  const G = 1 / R;
  const P = E * I;
  const plot: ScopePlot =
    p.plotMode === 'alt'
      ? {
          title: bi(`À tension fixe (${f2(E)} V) : I = E / R, une hyperbole`, `بجهد ثابت (${f2(E)} V): I = E / R، قطع زائد`, `At fixed voltage (${f2(E)} V): I = E / R, a hyperbola`),
          xLabel: bi('Résistance R', 'المقاومة R', 'Resistance R'),
          xUnit: 'Ω',
          xLog: true,
          yLog: true,
          traces: [{ label: 'I (mA)', color: '#fb7185', unit: 'mA', points: logspace(10, 1e6, 80).map((r) => [r, mA(E / r)] as [number, number]) }],
          markerX: R,
          markerY: mA(I),
        }
      : {
          title: bi('Caractéristique U(I) : une droite de pente R', 'المميّزة U(I): خط مستقيم ميله R', 'U(I) characteristic: a straight line of slope R'),
          xLabel: bi('Tension U', 'الجهد U', 'Voltage U'),
          xUnit: 'V',
          traces: [
            { label: `I (mA) · R = ${fmtOhm(R)}`, color: '#fb7185', unit: 'mA', points: linspace(0, Math.max(1, 1.5 * Math.abs(E)), 30).map((u) => [u, mA(u / R)] as [number, number]) },
            { label: `I (mA) · 2R = ${fmtOhm(2 * R)}`, color: '#94a3b8', unit: 'mA', dashed: true, points: linspace(0, Math.max(1, 1.5 * Math.abs(E)), 30).map((u) => [u, mA(u / (2 * R))] as [number, number]) },
          ],
          markerX: E,
          markerY: mA(I),
        };
  return {
    cards: [
      { label: bi('Courant I', 'التيار I', 'Current I'), value: fmtA(I), tone: 'amber' },
      { label: bi('Conductance G', 'الموصلية G', 'Conductance G'), value: `${+(G * 1000).toPrecision(3)} mS`, tone: 'emerald' },
      { label: bi('Puissance P', 'القدرة P', 'Power P'), value: fmtW(P), tone: 'rose' },
      { label: bi('Tension U', 'الجهد U', 'Voltage U'), value: fmtV(E), tone: 'sky' },
    ],
    steps: [
      { label: bi('Loi d’Ohm', 'قانون أوم', 'Ohm’s law'), formula: 'I = U / R', substitution: `${f2(E)} V / ${fmtOhm(R)}`, result: fmtA(I), tone: 'amber' },
      { label: bi('Conductance', 'الموصلية', 'Conductance'), formula: 'G = 1 / R', substitution: `1 / ${fmtOhm(R)}`, result: `${+(G * 1000).toPrecision(3)} mS`, tone: 'emerald' },
      { label: bi('Puissance dissipée (effet Joule)', 'القدرة المبدّدة (أثر جول)', 'Power dissipated (Joule heating)'), formula: 'P = U · I = U² / R', substitution: `${f2(E)} × ${fmtA(I)}`, result: fmtW(P), tone: 'rose' },
    ],
    summary: `U = R·I → ${f2(E)} V = ${fmtOhm(R)} × ${fmtA(I)}`,
    status: bi(
      `La résistance impose I = U/R = ${fmtA(I)} : doubler U double I, doubler R divise I par deux.`,
      `تفرض المقاومة I = U/R = ${fmtA(I)}: مضاعفة U تضاعف I، ومضاعفة R تقسم I على اثنين.`,
      `The resistor sets I = U/R = ${fmtA(I)}: doubling U doubles I, doubling R halves I.`
    ),
    warning:
      P > 0.25
        ? bi(
            `${fmtW(P)} dépasse ce qu’une résistance ¼ W peut dissiper : voir le chapitre 4.`,
            `${fmtW(P)} تتجاوز ما تبدّده مقاومة ¼ W: انظر الفصل 4.`,
            `${fmtW(P)} exceeds what a ¼ W resistor can dissipate: see chapter 4.`
          )
        : undefined,
    plot,
    flow: clamp01(Math.abs(I) / 0.02),
    heat: [heatOf(P), 0, 0],
    v: { E, R, I, G, P },
  };
}

// ----- ch. 2 : série ---------------------------------------------------------
function simSeries(p: ResistorSimParams): ResistorSimReadout {
  const E = p.sourceV;
  const rs = p.nRes === 3 ? [p.r1, p.r2, p.r3] : [p.r1, p.r2];
  const req = rs.reduce((a, b) => a + b, 0);
  const I = E / req;
  const us = rs.map((r) => r * I);
  const ps = us.map((u) => u * I);
  const names = rs.map((_, k) => `R${k + 1}`);
  // profil de potentiel le long de la chaîne
  const prof: [number, number][] = [[0, E]];
  let acc = E;
  rs.forEach((_, k) => {
    acc -= us[k];
    prof.push([k + 1, acc]);
  });
  const last = rs.length - 1;
  const others = req - rs[last];
  const plot: ScopePlot =
    p.plotMode === 'alt'
      ? {
          title: bi(`Courant en fonction de R${last + 1} (les autres fixes)`, `التيار بدلالة R${last + 1} (الباقي ثابت)`, `Current versus R${last + 1} (others fixed)`),
          xLabel: bi(`R${last + 1}`, `R${last + 1}`, `R${last + 1}`),
          xUnit: 'Ω',
          xLog: true,
          traces: [{ label: 'I (mA)', color: '#fb7185', unit: 'mA', points: logspace(10, 1e5, 80).map((r) => [r, mA(E / (others + r))] as [number, number]) }],
          markerX: rs[last],
          markerY: mA(I),
        }
      : {
          title: bi('Le potentiel descend d’une marche à chaque résistance', 'ينزل الكمون درجة عند كل مقاومة', 'The potential steps down at each resistor'),
          xLabel: bi('Position dans la chaîne (après Rk)', 'الموضع في السلسلة (بعد Rk)', 'Position in the chain (after Rk)'),
          xUnit: '',
          traces: [{ label: 'V (V)', color: '#fb7185', unit: 'V', points: prof }],
          markerX: 1,
          markerY: prof[1][1],
        };
  const hi = us.indexOf(Math.max(...us));
  return {
    cards: [
      { label: bi('R équivalente', 'R المكافئة', 'Equivalent R'), value: fmtOhm(req), tone: 'rose' },
      { label: bi('Courant I (partout)', 'التيار I (في كل مكان)', 'Current I (everywhere)'), value: fmtA(I), tone: 'amber' },
      ...us.slice(0, 2).map((u, k) => ({ label: bi(`Tension U${k + 1}`, `الجهد U${k + 1}`, `Voltage U${k + 1}`), value: fmtV(u), tone: 'sky' as const })),
    ],
    steps: [
      { label: bi('Résistance équivalente', 'المقاومة المكافئة', 'Equivalent resistance'), formula: `R_eq = ${names.join(' + ')}`, substitution: rs.map(fmtOhm).join(' + '), result: fmtOhm(req), tone: 'emerald' },
      { label: bi('Courant commun', 'التيار المشترك', 'Common current'), formula: 'I = E / R_eq', substitution: `${f2(E)} V / ${fmtOhm(req)}`, result: fmtA(I), tone: 'amber' },
      ...us.map((u, k) => ({ label: bi(`Chute dans R${k + 1}`, `الهبوط في R${k + 1}`, `Drop across R${k + 1}`), formula: `U${k + 1} = R${k + 1} · I`, substitution: `${fmtOhm(rs[k])} × ${fmtA(I)}`, result: fmtV(u), tone: 'sky' as const })),
      { label: bi('Vérification (loi des mailles)', 'التحقّق (قانون العروة)', 'Check (KVL)'), formula: `${us.map((_, k) => `U${k + 1}`).join(' + ')} = E`, substitution: us.map(f2).join(' + '), result: fmtV(us.reduce((a, b) => a + b, 0)), tone: 'emerald' },
    ],
    summary: `R_eq = ${rs.map(fmtOhm).join(' + ')} = ${fmtOhm(req)} → I = ${fmtA(I)}`,
    status: bi(
      `Le même courant ${fmtA(I)} traverse ${names.join(', ')} ; la plus grande (R${hi + 1}) prend la plus grande part de la tension (${fmtV(us[hi])}).`,
      `يمرّ التيار نفسه ${fmtA(I)} عبر ${names.join('، ')}؛ وتأخذ الأكبر (R${hi + 1}) أكبر حصّة من الجهد (${fmtV(us[hi])}).`,
      `The same ${fmtA(I)} flows through ${names.join(', ')}; the largest (R${hi + 1}) takes the largest share of the voltage (${fmtV(us[hi])}).`
    ),
    plot,
    flow: clamp01(Math.abs(I) / 0.01),
    heat: [heatOf(ps[0]), heatOf(ps[1]), heatOf(ps[2] ?? 0)],
    v: { E, req, I, u1: us[0], u2: us[1], u3: us[2] ?? 0, p1: ps[0], p2: ps[1], p3: ps[2] ?? 0 },
  };
}

// ----- ch. 3 : parallèle -----------------------------------------------------
function simParallel(p: ResistorSimParams): ResistorSimReadout {
  const E = p.sourceV;
  const rs = p.nRes === 3 ? [p.r1, p.r2, p.r3] : [p.r1, p.r2];
  const req = parallel(...rs);
  const is = rs.map((r) => E / r);
  const I = is.reduce((a, b) => a + b, 0);
  const ps = is.map((i) => E * i);
  const names = rs.map((_, k) => `R${k + 1}`);
  const rMin = Math.min(...rs);
  const others = rs.slice(0, -1);
  const last = rs.length - 1;
  const plot: ScopePlot =
    p.plotMode === 'alt'
      ? {
          title: bi('Chaque branche suit sa propre loi d’Ohm', 'يتبع كل فرع قانون أوم الخاص به', 'Each branch follows its own Ohm’s law'),
          xLabel: bi('Tension E', 'الجهد E', 'Voltage E'),
          xUnit: 'V',
          traces: [
            ...rs.map((r, k) => ({ label: `I${k + 1} (mA)`, color: ['#fb7185', '#38bdf8', '#a3e635'][k], unit: 'mA', points: linspace(0, Math.max(1, 1.5 * E), 30).map((u) => [u, mA(u / r)] as [number, number]) })),
            { label: 'I (mA)', color: '#fbbf24', unit: 'mA', dashed: true, points: linspace(0, Math.max(1, 1.5 * E), 30).map((u) => [u, mA(u / req)] as [number, number]) },
          ],
          markerX: E,
          markerY: mA(I),
        }
      : {
          title: bi(`R_eq en fonction de R${last + 1} : toujours sous la plus petite branche`, `R_eq بدلالة R${last + 1}: دائماً أصغر من أصغر فرع`, `R_eq versus R${last + 1}: always below the smallest branch`),
          xLabel: bi(`R${last + 1}`, `R${last + 1}`, `R${last + 1}`),
          xUnit: 'Ω',
          xLog: true,
          traces: [
            { label: 'R_eq (Ω)', color: '#fb7185', unit: 'Ω', points: logspace(10, 1e5, 80).map((r) => [r, parallel(...others, r)] as [number, number]) },
            { label: `${others.length === 1 ? 'R1' : 'R1 ∥ R2'} (Ω)`, color: '#94a3b8', unit: 'Ω', dashed: true, points: [[10, parallel(...others)], [1e5, parallel(...others)]] },
          ],
          markerX: rs[last],
          markerY: req,
        };
  return {
    cards: [
      { label: bi('R équivalente', 'R المكافئة', 'Equivalent R'), value: fmtOhm(req), tone: 'rose' },
      { label: bi('Courant total I', 'التيار الكلي I', 'Total current I'), value: fmtA(I), tone: 'amber' },
      ...is.slice(0, 2).map((i, k) => ({ label: bi(`Branche I${k + 1}`, `الفرع I${k + 1}`, `Branch I${k + 1}`), value: fmtA(i), tone: 'sky' as const })),
    ],
    steps: [
      { label: bi('Même tension sur chaque branche', 'الجهد نفسه على كل فرع', 'Same voltage on every branch'), formula: `U = E`, substitution: names.map((n) => `U_${n}`).join(' = '), result: fmtV(E), tone: 'sky' },
      ...is.map((i, k) => ({ label: bi(`Courant de R${k + 1}`, `تيار R${k + 1}`, `Current in R${k + 1}`), formula: `I${k + 1} = E / R${k + 1}`, substitution: `${f2(E)} V / ${fmtOhm(rs[k])}`, result: fmtA(i), tone: 'amber' as const })),
      { label: bi('Loi des nœuds', 'قانون العقد', 'KCL'), formula: `I = ${is.map((_, k) => `I${k + 1}`).join(' + ')}`, substitution: is.map(fmtA).join(' + '), result: fmtA(I), tone: 'amber' },
      { label: bi('Résistance équivalente', 'المقاومة المكافئة', 'Equivalent resistance'), formula: `1/R_eq = ${names.map((n) => `1/${n}`).join(' + ')}`, substitution: rs.length === 2 ? `(${fmtOhm(rs[0])} × ${fmtOhm(rs[1])}) / (${fmtOhm(rs[0])} + ${fmtOhm(rs[1])})` : `1 / (${rs.map((r) => `1/${fmtOhm(r)}`).join(' + ')})`, result: fmtOhm(req), tone: 'emerald' },
    ],
    summary: `R_eq = ${names.join(' ∥ ')} = ${fmtOhm(req)} < ${fmtOhm(rMin)} → I = ${fmtA(I)}`,
    status: bi(
      `Chaque branche reçoit ${fmtV(E)} ; la plus petite résistance tire le plus de courant. R_eq = ${fmtOhm(req)} reste sous la plus petite branche (${fmtOhm(rMin)}).`,
      `يتلقّى كل فرع ${fmtV(E)}؛ وتسحب أصغر مقاومة أكبر تيار. وتبقى R_eq = ${fmtOhm(req)} أصغر من أصغر فرع (${fmtOhm(rMin)}).`,
      `Each branch gets ${fmtV(E)}; the smallest resistor draws the most current. R_eq = ${fmtOhm(req)} stays below the smallest branch (${fmtOhm(rMin)}).`
    ),
    plot,
    flow: clamp01(Math.abs(I) / 0.025),
    heat: [heatOf(ps[0]), heatOf(ps[1]), heatOf(ps[2] ?? 0)],
    v: { E, req, I, i1: is[0], i2: is[1], i3: is[2] ?? 0, p1: ps[0], p2: ps[1], p3: ps[2] ?? 0 },
  };
}

// ----- ch. 4 : puissance et échauffement -----------------------------------
function simPower(p: ResistorSimParams): ResistorSimReadout {
  const E = p.sourceV;
  const R = p.r1;
  const I = E / R;
  const P = E * I;
  const rating = p.ratingW;
  const ta = p.ambientC;
  const pAdm = deratedPower(rating, ta);
  const rth = thermalRes(rating);
  const tHot = hotSpot(P, rating, ta);
  const load = pAdm > 0 ? P / pAdm : Infinity;
  const advise = RATINGS.find((r) => r >= 2 * P && deratedPower(r, ta) >= 2 * P) ?? RATINGS[RATINGS.length - 1];
  const plot: ScopePlot =
    p.plotMode === 'alt'
      ? {
          title: bi('Température du point chaud : T = Ta + P · R_th', 'حرارة النقطة الساخنة: T = Ta + P · R_th', 'Hot-spot temperature: T = Ta + P · R_th'),
          xLabel: bi('Puissance dissipée P', 'القدرة المبدّدة P', 'Dissipated power P'),
          xUnit: 'W',
          traces: [
            { label: `T (°C) · ${rating} W`, color: '#fb7185', unit: '°C', points: linspace(0, Math.max(2 * rating, 1.2 * P), 40).map((x) => [x, hotSpot(x, rating, ta)] as [number, number]) },
            { label: `T_max = ${T_MAX} °C`, color: '#94a3b8', unit: '°C', dashed: true, points: [[0, T_MAX], [Math.max(2 * rating, 1.2 * P), T_MAX]] },
          ],
          markerX: P,
          markerY: tHot,
        }
      : {
          title: bi('Courbe de déclassement : puissance admissible selon l’ambiante', 'منحنى التخفيض: القدرة المسموحة بحسب حرارة المحيط', 'Derating curve: allowed power versus ambient'),
          xLabel: bi('Température ambiante Ta', 'حرارة المحيط Ta', 'Ambient temperature Ta'),
          xUnit: '°C',
          traces: [
            { label: `P_max (W) · ${rating} W`, color: '#fb7185', unit: 'W', points: [[-55, rating], [T_RATED, rating], [T_MAX, 0]] },
            { label: 'P (W)', color: '#fbbf24', unit: 'W', dashed: true, points: [[-55, P], [T_MAX, P]] },
          ],
          markerX: ta,
          markerY: P,
        };
  const ok = load <= 1;
  return {
    cards: [
      { label: bi('Puissance P', 'القدرة P', 'Power P'), value: fmtW(P), tone: 'rose' },
      { label: bi('Admissible à Ta', 'المسموح عند Ta', 'Allowed at Ta'), value: fmtW(pAdm), tone: 'emerald' },
      { label: bi('Point chaud T', 'النقطة الساخنة T', 'Hot spot T'), value: `${tHot.toFixed(0)} °C`, tone: tHot > T_MAX ? 'rose' : 'amber' },
      { label: bi('Taux de charge', 'نسبة التحميل', 'Load ratio'), value: Number.isFinite(load) ? `${(load * 100).toFixed(0)} %` : '∞', tone: ok ? 'emerald' : 'rose' },
    ],
    steps: [
      { label: bi('Puissance dissipée', 'القدرة المبدّدة', 'Dissipated power'), formula: 'P = U² / R', substitution: `${f2(E)}² / ${fmtOhm(R)}`, result: fmtW(P), tone: 'rose' },
      { label: bi('Puissance admissible (déclassement)', 'القدرة المسموحة (التخفيض)', 'Allowed power (derating)'), formula: ta <= T_RATED ? 'P_adm = P_n (Ta ≤ 70 °C)' : 'P_adm = P_n · (155 − Ta) / 85', substitution: ta <= T_RATED ? `${rating} W` : `${rating} × (155 − ${ta}) / 85`, result: fmtW(pAdm), tone: 'emerald' },
      { label: bi('Résistance thermique', 'المقاومة الحرارية', 'Thermal resistance'), formula: 'R_th = (155 − 70) / P_n', substitution: `85 / ${rating}`, result: `${rth.toFixed(0)} K/W`, tone: 'sky' },
      { label: bi('Point chaud', 'النقطة الساخنة', 'Hot spot'), formula: 'T = Ta + P · R_th', substitution: `${ta} + ${P.toPrecision(3)} × ${rth.toFixed(0)}`, result: `${tHot.toFixed(0)} °C`, tone: tHot > T_MAX ? 'rose' : 'amber' },
    ],
    summary: `P = U²/R = ${fmtW(P)} · P_adm(${ta} °C) = ${fmtW(pAdm)} · T ≈ ${tHot.toFixed(0)} °C`,
    status: ok
      ? bi(
          `${fmtW(P)} sur une ${rating} W : ${(load * 100).toFixed(0)} % de sa capacité, point chaud ≈ ${tHot.toFixed(0)} °C.${load > 0.5 ? ` Règle de sécurité (marge ×2) : prendre ${advise} W.` : ''}`,
          `${fmtW(P)} على مقاومة ${rating} W: ${(load * 100).toFixed(0)} % من قدرتها، والنقطة الساخنة ≈ ${tHot.toFixed(0)} °C.${load > 0.5 ? ` قاعدة الأمان (هامش ×2): اختر ${advise} W.` : ''}`,
          `${fmtW(P)} on a ${rating} W part: ${(load * 100).toFixed(0)} % of its capacity, hot spot ≈ ${tHot.toFixed(0)} °C.${load > 0.5 ? ` Safety rule (×2 margin): use ${advise} W.` : ''}`
        )
      : bi(`Surcharge : ${fmtW(P)} > ${fmtW(pAdm)} admissibles.`, `حمل زائد: ${fmtW(P)} > ${fmtW(pAdm)} مسموحة.`, `Overload: ${fmtW(P)} > ${fmtW(pAdm)} allowed.`),
    warning: ok
      ? undefined
      : bi(
          `Le point chaud atteindrait ≈ ${tHot.toFixed(0)} °C (> ${T_MAX} °C) : la couche brunit, la valeur dérive puis la résistance s’ouvre. Prendre au moins ${advise} W.`,
          `ستبلغ النقطة الساخنة ≈ ${tHot.toFixed(0)} °C (> ${T_MAX} °C): تسودّ الطبقة وتنحرف القيمة ثم تنقطع المقاومة. اختر ${advise} W على الأقل.`,
          `The hot spot would reach ≈ ${tHot.toFixed(0)} °C (> ${T_MAX} °C): the film browns, the value drifts, then the resistor opens. Use at least ${advise} W.`
        ),
    plot,
    flow: clamp01(Math.abs(I) / 0.05),
    heat: [clamp01((tHot - 40) / (T_MAX - 40)), 0, 0],
    v: { E, R, I, P, pAdm, tHot, rth, load, advise },
  };
}

// ----- ch. 5 : tolérance, séries E et code couleur -------------------------
export function dividerWorstCase(E: number, r1: number, r2: number, tol: number) {
  const t = tol / 100;
  const nom = (E * r2) / (r1 + r2);
  const lo = (E * r2 * (1 - t)) / (r1 * (1 + t) + r2 * (1 - t));
  const hi = (E * r2 * (1 + t)) / (r1 * (1 - t) + r2 * (1 + t));
  return { nom, lo, hi };
}

function simTolerance(p: ResistorSimParams): ResistorSimReadout {
  const E = p.sourceV;
  const t = p.tolPct;
  const { nom, lo, hi } = dividerWorstCase(E, p.r1, p.r2, t);
  const s = seriesForTol(t);
  const c1 = colorBands(p.r1, t);
  const inSeries = Math.abs(nearestE(p.r1, s) - p.r1) / p.r1 < 0.002;
  const plot: ScopePlot =
    p.plotMode === 'alt'
      ? {
          title: bi('Séries E12 et E24 : chaque valeur ≈ la précédente × constante', 'السلسلتان E12 وE24: كل قيمة ≈ السابقة × ثابت', 'E12 and E24 series: each value ≈ the previous one × a constant'),
          xLabel: bi('Rang dans la décade', 'الرتبة في العقد', 'Rank within the decade'),
          xUnit: '',
          yLog: true,
          traces: [
            { label: 'E12 (×12√10 ≈ 1,21)', color: '#fb7185', unit: '', points: E12.map((v, i) => [i * 2, v] as [number, number]) },
            { label: 'E24 (×24√10 ≈ 1,10)', color: '#38bdf8', unit: '', dashed: true, points: E24.map((v, i) => [i, v] as [number, number]) },
          ],
        }
      : {
          title: bi('Pont diviseur : plage de V_out au pire cas selon la tolérance', 'مقسّم الجهد: مجال V_out في أسوأ حالة بحسب التفاوت', 'Divider: worst-case V_out range versus tolerance'),
          xLabel: bi('Tolérance des deux résistances', 'تفاوت المقاومتين', 'Tolerance of both resistors'),
          xUnit: '%',
          traces: [
            { label: 'V_out max (V)', color: '#fb7185', unit: 'V', points: linspace(0, 10, 41).map((x) => [x, dividerWorstCase(E, p.r1, p.r2, x).hi] as [number, number]) },
            { label: 'V_out nominal (V)', color: '#94a3b8', unit: 'V', dashed: true, points: [[0, nom], [10, nom]] },
            { label: 'V_out min (V)', color: '#38bdf8', unit: 'V', points: linspace(0, 10, 41).map((x) => [x, dividerWorstCase(E, p.r1, p.r2, x).lo] as [number, number]) },
          ],
          markerX: t,
          markerY: hi,
        };
  const bandNames = (b: Band[], lang: Lang) => b.map((x) => x.name[lang]).join(' · ');
  return {
    cards: [
      { label: bi('V_out nominal', 'V_out الاسمي', 'Nominal V_out'), value: fmtV(nom), tone: 'stone' },
      { label: bi('V_out min (pire cas)', 'V_out الأدنى (أسوأ حالة)', 'V_out min (worst case)'), value: fmtV(lo), tone: 'sky' },
      { label: bi('V_out max (pire cas)', 'V_out الأقصى (أسوأ حالة)', 'V_out max (worst case)'), value: fmtV(hi), tone: 'rose' },
      { label: bi('Anneaux de R1', 'حلقات R1', 'R1 bands'), value: '', valueBi: bi(bandNames(c1.bands, 'fr'), bandNames(c1.bands, 'ar'), bandNames(c1.bands, 'en')), tone: 'amber' },
    ],
    steps: [
      { label: bi('Lecture du code couleur de R1', 'قراءة رمز ألوان R1', 'Reading R1’s colour code'), formula: c1.digits === 2 ? 'R = (10·a + b) × 10^m' : 'R = (100·a + 10·b + c) × 10^m', substitution: `${c1.bands.length} × ⬤ · ±${t} %`, result: fmtOhm(c1.value), tone: 'amber' },
      { label: bi('Valeur nominale', 'القيمة الاسمية', 'Nominal value'), formula: 'V_out = E · R2 / (R1 + R2)', substitution: `${f2(E)} × ${fmtOhm(p.r2)} / (${fmtOhm(p.r1)} + ${fmtOhm(p.r2)})`, result: fmtV(nom), tone: 'emerald' },
      { label: bi('Pire cas bas : R1 max, R2 min', 'أسوأ حالة دنيا: R1 أقصى، R2 أدنى', 'Low worst case: R1 max, R2 min'), formula: 'E·R2(1−t) / [R1(1+t) + R2(1−t)]', substitution: `t = ${t} %`, result: fmtV(lo), tone: 'sky' },
      { label: bi('Pire cas haut : R1 min, R2 max', 'أسوأ حالة عليا: R1 أدنى، R2 أقصى', 'High worst case: R1 min, R2 max'), formula: 'E·R2(1+t) / [R1(1−t) + R2(1+t)]', substitution: `t = ${t} %`, result: fmtV(hi), tone: 'rose' },
    ],
    summary: `V_out = ${fmtV(nom)} (${fmtV(lo)} … ${fmtV(hi)}) · ±${t} % · ${s}`,
    status: bi(
      `Avec ±${t} %, la sortie peut valoir n’importe quoi entre ${fmtV(lo)} et ${fmtV(hi)} (±${(((hi - nom) / nom) * 100).toFixed(1)} %). R1 = ${fmtOhm(p.r1)} ${inSeries ? `appartient à la série ${s}` : `n’est pas une valeur ${s}`}.`,
      `مع ±${t} %، قد يأخذ الخرج أي قيمة بين ${fmtV(lo)} و${fmtV(hi)} (±${(((hi - nom) / nom) * 100).toFixed(1)} %). R1 = ${fmtOhm(p.r1)} ${inSeries ? `تنتمي إلى السلسلة ${s}` : `ليست قيمة من ${s}`}.`,
      `With ±${t} %, the output can be anywhere between ${fmtV(lo)} and ${fmtV(hi)} (±${(((hi - nom) / nom) * 100).toFixed(1)} %). R1 = ${fmtOhm(p.r1)} ${inSeries ? `is an ${s} value` : `is not an ${s} value`}.`
    ),
    plot,
    flow: clamp01(E / (p.r1 + p.r2) / 0.005),
    heat: [0, 0, 0],
    v: { E, nom, lo, hi, tol: t, coded: c1.value },
  };
}

// ----- ch. 6 : technologies et coefficient de température -------------------
function simTempco(p: ResistorSimParams): ResistorSimReadout {
  const E = p.sourceV;
  const T = p.tempC;
  const tech = TECHS[p.tech];
  const rT = resAtTemp(p.r1, p.tech, T);
  const d = rT / p.r1 - 1;
  const I = E / rT;
  const I25 = E / p.r1;
  const kinds: ResTech[] = p.plotMode === 'alt' || p.tech === 'copper' ? TECH_KINDS : TECH_KINDS.filter((k) => k !== 'copper');
  const plot: ScopePlot = {
    title:
      p.plotMode === 'alt'
        ? bi('Avec le cuivre : les résistances de précision paraissent plates', 'مع النحاس: تبدو مقاومات الدقة مسطّحة', 'With copper: precision resistors look flat')
        : bi('Dérive relative ΔR/R₂₅ selon la température', 'الانحراف النسبي ΔR/R₂₅ بدلالة الحرارة', 'Relative drift ΔR/R₂₅ versus temperature'),
    xLabel: bi('Température T', 'الحرارة T', 'Temperature T'),
    xUnit: '°C',
    traces: kinds.map((k) => ({
      label: `${TECHS[k].name.en.split(' ')[0]} (${TECHS[k].alphaPpm > 0 ? '+' : ''}${TECHS[k].alphaPpm} ppm/K) %`,
      color: TECHS[k].color,
      unit: '%',
      dashed: k !== p.tech,
      points: linspace(-40, 150, 39).map((x) => [x, 100 * (resAtTemp(1, k, x) - 1)] as [number, number]),
    })),
    markerX: T,
    markerY: 100 * d,
  };
  return {
    cards: [
      { label: bi(`R à ${T} °C`, `R عند ${T} °C`, `R at ${T} °C`), value: fmtOhm(rT), tone: 'rose' },
      { label: bi('Dérive ΔR/R', 'الانحراف ΔR/R', 'Drift ΔR/R'), value: `${d >= 0 ? '+' : ''}${(d * 100).toFixed(3)} %`, tone: Math.abs(d) > 0.01 ? 'amber' : 'emerald' },
      { label: bi('Coefficient α', 'المعامل α', 'Coefficient α'), value: `${tech.alphaPpm > 0 ? '+' : ''}${tech.alphaPpm} ppm/K`, tone: 'sky' },
      { label: bi('Courant I', 'التيار I', 'Current I'), value: fmtA(I), tone: 'amber' },
    ],
    steps: [
      { label: bi('Écart de température', 'فرق الحرارة', 'Temperature difference'), formula: 'ΔT = T − 25 °C', substitution: `${T} − 25`, result: `${T - 25} K`, tone: 'sky' },
      { label: bi('Résistance à chaud', 'المقاومة عند الحرارة', 'Resistance at temperature'), formula: 'R(T) = R₂₅ · (1 + α · ΔT)', substitution: `${fmtOhm(p.r1)} × (1 + ${tech.alphaPpm}e-6 × ${T - 25})`, result: fmtOhm(rT), tone: 'rose' },
      { label: bi('Effet sur le courant', 'الأثر على التيار', 'Effect on the current'), formula: 'I = E / R(T)', substitution: `${f2(E)} V / ${fmtOhm(rT)}`, result: `${fmtA(I)} (${((I / I25 - 1) * 100).toFixed(2)} %)`, tone: 'amber' },
    ],
    summary: `R(${T} °C) = ${fmtOhm(p.r1)} × (1 ${tech.alphaPpm >= 0 ? '+' : '−'} ${Math.abs(tech.alphaPpm)}e-6 × ${T - 25}) = ${fmtOhm(rT)}`,
    status: bi(
      `${tech.name.fr} à ${T} °C : ${d >= 0 ? '+' : ''}${(d * 100).toFixed(3)} % (${d >= 0 ? '+' : ''}${fmtOhm(rT - p.r1)}).`,
      `${tech.name.ar} عند ${T} °C: ${d >= 0 ? '+' : ''}${(d * 100).toFixed(3)} % (${d >= 0 ? '+' : ''}${fmtOhm(rT - p.r1)}).`,
      `${tech.name.en} at ${T} °C: ${d >= 0 ? '+' : ''}${(d * 100).toFixed(3)} % (${d >= 0 ? '+' : ''}${fmtOhm(rT - p.r1)}).`
    ),
    plot,
    flow: clamp01(I / 0.01),
    heat: [clamp01((T - 40) / 110), 0, 0],
    v: { E, rT, d, I, alpha: tech.alphaPpm },
  };
}

// ----- ch. 7 : potentiomètre ---------------------------------------------
export function potDivider(E: number, rp: number, x: number, rl: number | null) {
  const rb = x * rp;
  const ra = (1 - x) * rp;
  const rbl = rl ? (rb > 0 ? parallel(rb, rl) : 0) : rb;
  return (E * rbl) / (ra + rbl || 1);
}

function simPot(p: ResistorSimParams): ResistorSimReadout {
  const E = p.sourceV;
  const rp = p.potOhm;
  const x = Math.max(0, Math.min(1, p.wiper));
  if (p.potMode === 'rheostat') {
    const rs = p.r1;
    const rv = x * rp;
    const I = E / (rs + rv);
    const pPot = I * I * rv;
    const plot: ScopePlot = {
      title: bi('Rhéostat : courant selon la portion de piste en circuit', 'المقاومة المتغيّرة: التيار بحسب جزء المسار في الدارة', 'Rheostat: current versus track portion in circuit'),
      xLabel: bi('Position du curseur x', 'موضع المزلق x', 'Wiper position x'),
      xUnit: '',
      traces: [{ label: 'I (mA)', color: '#fb7185', unit: 'mA', points: linspace(0, 1, 41).map((k) => [k, mA(E / (rs + k * rp))] as [number, number]) }],
      markerX: x,
      markerY: mA(I),
    };
    return {
      cards: [
        { label: bi('Courant I', 'التيار I', 'Current I'), value: fmtA(I), tone: 'amber' },
        { label: bi('Piste en circuit', 'المسار في الدارة', 'Track in circuit'), value: fmtOhm(rv), tone: 'rose' },
        { label: bi('I max (x = 0)', 'I الأقصى (x = 0)', 'I max (x = 0)'), value: fmtA(E / rs), tone: 'sky' },
        { label: bi('Puissance piste', 'قدرة المسار', 'Track power'), value: fmtW(pPot), tone: 'stone' },
      ],
      steps: [
        { label: bi('Portion de piste', 'جزء المسار', 'Track portion'), formula: 'R_v = x · R_P', substitution: `${x.toFixed(2)} × ${fmtOhm(rp)}`, result: fmtOhm(rv), tone: 'rose' },
        { label: bi('Courant', 'التيار', 'Current'), formula: 'I = E / (R_s + R_v)', substitution: `${f2(E)} / (${fmtOhm(rs)} + ${fmtOhm(rv)})`, result: fmtA(I), tone: 'amber' },
        { label: bi('Butée : R_s protège', 'عند الحدّ: R_s تحمي', 'End stop: R_s protects'), formula: 'I_max = E / R_s', substitution: `${f2(E)} / ${fmtOhm(rs)}`, result: fmtA(E / rs), tone: 'sky' },
      ],
      summary: `I = E / (R_s + x·R_P) = ${f2(E)} / (${fmtOhm(rs)} + ${fmtOhm(rv)}) = ${fmtA(I)}`,
      status: bi(
        `Monté en rhéostat, le potentiomètre ajoute ${fmtOhm(rv)} au circuit : I = ${fmtA(I)} (de ${fmtA(E / (rs + rp))} à ${fmtA(E / rs)}).`,
        `في وضع المقاومة المتغيّرة يضيف المقياس ${fmtOhm(rv)} إلى الدارة: I = ${fmtA(I)} (من ${fmtA(E / (rs + rp))} إلى ${fmtA(E / rs)}).`,
        `Used as a rheostat, the pot adds ${fmtOhm(rv)} to the circuit: I = ${fmtA(I)} (from ${fmtA(E / (rs + rp))} to ${fmtA(E / rs)}).`
      ),
      warning: !(rs > 0)
        ? undefined
        : E / rs > 0.1
          ? bi(`À x = 0, ${fmtA(E / rs)} traverseraient le curseur : un potentiomètre courant ne tient que quelques dizaines de mA.`, `عند x = 0 سيمرّ ${fmtA(E / rs)} عبر المزلق: لا يتحمّل المقياس العادي إلا بضع عشرات من mA.`, `At x = 0, ${fmtA(E / rs)} would flow through the wiper: a typical pot handles only a few tens of mA.`)
          : undefined,
      plot,
      flow: clamp01(I / 0.03),
      heat: [heatOf(I * I * rs), heatOf(pPot), 0],
      v: { E, I, rv, x, vout: E - I * rs, pPot },
    };
  }
  const rl = p.loadOn ? p.loadOhm : null;
  const vo = potDivider(E, rp, x, rl);
  const vNo = x * E;
  const rb = x * rp;
  const ra = (1 - x) * rp;
  const rbl = rl ? (rb > 0 ? parallel(rb, rl) : 0) : rb;
  const err = vNo > 0 ? vo / vNo - 1 : 0;
  const plot: ScopePlot = {
    title: bi('Diviseur : V_out selon le curseur, à vide et en charge', 'المقسّم: V_out بحسب المزلق، بلا حمل ومع حمل', 'Divider: V_out versus wiper, unloaded and loaded'),
    xLabel: bi('Position du curseur x', 'موضع المزلق x', 'Wiper position x'),
    xUnit: '',
    traces: [
      { label: 'V_out à vide (V)', color: '#94a3b8', unit: 'V', dashed: true, points: [[0, 0], [1, E]] },
      { label: `V_out · R_L = ${fmtOhm(p.loadOhm)} (V)`, color: '#fb7185', unit: 'V', points: linspace(0, 1, 41).map((k) => [k, potDivider(E, rp, k, p.loadOhm)] as [number, number]) },
    ],
    markerX: x,
    markerY: vo,
  };
  const iTop = (E - vo) / (ra || 1e-9);
  return {
    cards: [
      { label: bi('V_out', 'V_out', 'V_out'), value: fmtV(vo), tone: 'rose' },
      { label: bi('V_out à vide', 'V_out بلا حمل', 'Unloaded V_out'), value: fmtV(vNo), tone: 'stone' },
      { label: bi('Erreur de charge', 'خطأ التحميل', 'Loading error'), value: `${(err * 100).toFixed(1)} %`, tone: Math.abs(err) > 0.05 ? 'amber' : 'emerald' },
      { label: bi('Courant piste', 'تيار المسار', 'Track current'), value: fmtA(ra > 0 ? iTop : E / rp), tone: 'sky' },
    ],
    steps: [
      { label: bi('Partage de la piste', 'تقسيم المسار', 'Splitting the track'), formula: 'R_a = (1 − x)·R_P · R_b = x·R_P', substitution: `x = ${x.toFixed(2)}`, result: `${fmtOhm(ra)} · ${fmtOhm(rb)}`, tone: 'sky' },
      ...(rl
        ? [{ label: bi('Charge en parallèle sur R_b', 'الحمل على التوازي مع R_b', 'Load in parallel with R_b'), formula: 'R_b ∥ R_L', substitution: `${fmtOhm(rb)} ∥ ${fmtOhm(rl)}`, result: fmtOhm(rbl), tone: 'amber' as const }]
        : []),
      { label: bi('Tension de sortie', 'جهد الخرج', 'Output voltage'), formula: rl ? 'V_out = E · (R_b∥R_L) / (R_a + R_b∥R_L)' : 'V_out = x · E', substitution: rl ? `${f2(E)} × ${fmtOhm(rbl)} / (${fmtOhm(ra)} + ${fmtOhm(rbl)})` : `${x.toFixed(2)} × ${f2(E)}`, result: fmtV(vo), tone: 'rose' },
    ],
    summary: `V_out = ${fmtV(vo)}${rl ? ` (à vide : ${fmtV(vNo)})` : ''}`,
    status: rl
      ? bi(
          `La charge ${fmtOhm(rl)} se met en parallèle sur la partie basse (${fmtOhm(rb)}) : V_out tombe à ${fmtV(vo)} au lieu de ${fmtV(vNo)}. Règle : R_L ≥ 10 × R_P.`,
          `يصبح الحمل ${fmtOhm(rl)} على التوازي مع الجزء السفلي (${fmtOhm(rb)}): ينخفض V_out إلى ${fmtV(vo)} بدل ${fmtV(vNo)}. القاعدة: R_L ≥ 10 × R_P.`,
          `The ${fmtOhm(rl)} load sits in parallel with the lower part (${fmtOhm(rb)}): V_out drops to ${fmtV(vo)} instead of ${fmtV(vNo)}. Rule: R_L ≥ 10 × R_P.`
        )
      : bi(`À vide, la sortie est proportionnelle à la position : V_out = x · E = ${fmtV(vo)}.`, `بلا حمل يتناسب الخرج مع الموضع: V_out = x · E = ${fmtV(vo)}.`, `Unloaded, the output is proportional to the position: V_out = x · E = ${fmtV(vo)}.`),
    plot,
    flow: clamp01(E / rp / 0.002),
    heat: [0, 0, 0],
    v: { E, vo, vNo, x, ra, rb, err },
  };
}

// ----- ch. 8 : CTN, Pt1000, photorésistance -------------------------------
function simSensor(p: ResistorSimParams): ResistorSimReadout {
  const E = p.sourceV;
  const rf = p.r2;
  const rsn = sensorR(p.sensor, p.tempC, p.lux);
  const top = p.sensorTop;
  const vo = top ? (E * rf) / (rsn + rf) : (E * rsn) / (rsn + rf);
  const I = E / (rsn + rf);
  const pS = I * I * rsn;
  const selfHeat = p.sensor === 'ntc' ? pS / NTC_DELTA : 0;
  const isLight = p.sensor === 'ldr';
  const xs = isLight ? logspace(0.1, 10000, 80) : linspace(p.sensor === 'pt1000' ? 0 : -20, p.sensor === 'pt1000' ? 200 : 100, 61);
  const rOf = (x: number) => (isLight ? sensorR('ldr', 25, x) : sensorR(p.sensor, x, 10));
  const voOf = (x: number) => {
    const r = rOf(x);
    return top ? (E * rf) / (r + rf) : (E * r) / (r + rf);
  };
  const xNow = isLight ? p.lux : p.tempC;
  const name = p.sensor === 'ntc' ? 'CTN 10 kΩ' : p.sensor === 'pt1000' ? 'Pt1000' : 'LDR';
  const plot: ScopePlot =
    p.plotMode === 'alt'
      ? {
          title: bi('Tension de sortie du pont diviseur', 'جهد خرج المقسّم', 'Divider output voltage'),
          xLabel: isLight ? bi('Éclairement', 'الإضاءة', 'Illuminance') : bi('Température', 'الحرارة', 'Temperature'),
          xUnit: isLight ? 'lx' : '°C',
          xLog: isLight,
          traces: [{ label: 'V_out (V)', color: '#fb7185', unit: 'V', points: xs.map((x) => [x, voOf(x)] as [number, number]) }],
          markerX: xNow,
          markerY: vo,
        }
      : {
          title: isLight ? bi('Photorésistance : R chute quand la lumière monte', 'المقاومة الضوئية: تنخفض R حين يزداد الضوء', 'LDR: R falls as light rises') : p.sensor === 'ntc' ? bi('CTN : R chute fortement avec la température', 'CTN: تنخفض R بقوة مع الحرارة', 'NTC: R falls steeply with temperature') : bi('Pt1000 : R monte presque linéairement', 'Pt1000: ترتفع R خطّياً تقريباً', 'Pt1000: R rises almost linearly'),
          xLabel: isLight ? bi('Éclairement', 'الإضاءة', 'Illuminance') : bi('Température', 'الحرارة', 'Temperature'),
          xUnit: isLight ? 'lx' : '°C',
          xLog: isLight,
          yLog: p.sensor !== 'pt1000',
          traces: [
            { label: `${name} (Ω)`, color: '#fb7185', unit: 'Ω', points: xs.map((x) => [x, rOf(x)] as [number, number]) },
            { label: `R_fixe = ${fmtOhm(rf)}`, color: '#94a3b8', unit: 'Ω', dashed: true, points: [[xs[0], rf], [xs[xs.length - 1], rf]] },
          ],
          markerX: xNow,
          markerY: rsn,
        };
  const formula = p.sensor === 'ntc' ? 'R = R₂₅ · e^{B(1/T − 1/298,15)}' : p.sensor === 'pt1000' ? 'R = 1000 · (1 + A·T + B·T²)' : 'R = R₁₀ · (E_v / 10 lx)^(−γ)';
  const subst = p.sensor === 'ntc' ? `10 kΩ · e^{3950 (1/${(p.tempC + 273.15).toFixed(2)} − 1/298,15)}` : p.sensor === 'pt1000' ? `A = 3,908e-3 · B = −5,775e-7 · T = ${p.tempC}` : `15 kΩ · (${+p.lux.toPrecision(3)} / 10)^(−0,6)`;
  return {
    cards: [
      { label: bi(`R du capteur (${name})`, `R المستشعر (${name})`, `Sensor R (${name})`), value: fmtOhm(rsn), tone: 'rose' },
      { label: bi('V_out', 'V_out', 'V_out'), value: fmtV(vo), tone: 'sky' },
      { label: bi('Courant du pont', 'تيار المقسّم', 'Divider current'), value: fmtA(I), tone: 'amber' },
      p.sensor === 'ntc'
        ? { label: bi('Auto-échauffement', 'التسخين الذاتي', 'Self-heating'), value: `+${selfHeat.toFixed(2)} K`, tone: selfHeat > 0.5 ? 'amber' : 'emerald' }
        : { label: bi('Puissance capteur', 'قدرة المستشعر', 'Sensor power'), value: fmtW(pS), tone: 'stone' },
    ],
    steps: [
      { label: bi('Résistance du capteur', 'مقاومة المستشعر', 'Sensor resistance'), formula, substitution: subst, result: fmtOhm(rsn), tone: 'rose' },
      { label: bi('Pont diviseur', 'مقسّم الجهد', 'Voltage divider'), formula: top ? 'V_out = E · R_fixe / (R_capteur + R_fixe)' : 'V_out = E · R_capteur / (R_capteur + R_fixe)', substitution: `${f2(E)} × ${fmtOhm(top ? rf : rsn)} / (${fmtOhm(rsn)} + ${fmtOhm(rf)})`, result: fmtV(vo), tone: 'sky' },
      ...(p.sensor === 'ntc'
        ? [{ label: bi('Auto-échauffement de la CTN', 'التسخين الذاتي للـ CTN', 'NTC self-heating'), formula: 'ΔT = R·I² / δ (δ ≈ 1,5 mW/K)', substitution: `${fmtW(pS)} / 1,5 mW/K`, result: `${selfHeat.toFixed(2)} K`, tone: (selfHeat > 0.5 ? 'rose' : 'emerald') as 'rose' | 'emerald' }]
        : []),
    ],
    summary: `R_${p.sensor} = ${fmtOhm(rsn)} → V_out = ${fmtV(vo)}`,
    status: isLight
      ? bi(
          `${+p.lux.toPrecision(3)} lx : la LDR vaut ${fmtOhm(rsn)} ; V_out = ${fmtV(vo)} ${top ? 'monte' : 'descend'} quand la lumière augmente.`,
          `${+p.lux.toPrecision(3)} lx: قيمة LDR هي ${fmtOhm(rsn)}؛ و V_out = ${fmtV(vo)} ${top ? 'يرتفع' : 'ينخفض'} حين يزداد الضوء.`,
          `${+p.lux.toPrecision(3)} lx: the LDR is ${fmtOhm(rsn)}; V_out = ${fmtV(vo)} ${top ? 'rises' : 'falls'} as light increases.`
        )
      : bi(
          `${p.tempC} °C : ${name} = ${fmtOhm(rsn)} ; V_out = ${fmtV(vo)} ${(p.sensor === 'ntc') === top ? 'monte' : 'descend'} quand la température augmente.`,
          `${p.tempC} °C: ${name} = ${fmtOhm(rsn)}؛ و V_out = ${fmtV(vo)} ${(p.sensor === 'ntc') === top ? 'يرتفع' : 'ينخفض'} حين ترتفع الحرارة.`,
          `${p.tempC} °C: ${name} = ${fmtOhm(rsn)}; V_out = ${fmtV(vo)} ${(p.sensor === 'ntc') === top ? 'rises' : 'falls'} as temperature rises.`
        ),
    warning:
      selfHeat > 0.5
        ? bi(
            `La CTN s’échauffe de ${selfHeat.toFixed(1)} K à cause de son propre courant : la mesure est faussée. Augmentez R_fixe ou baissez E.`,
            `يسخن الـ CTN بمقدار ${selfHeat.toFixed(1)} K بسبب تياره: القياس خاطئ. زِد R_fixe أو اخفض E.`,
            `The NTC heats itself by ${selfHeat.toFixed(1)} K: the reading is wrong. Increase R_fixed or lower E.`
          )
        : undefined,
    plot,
    flow: clamp01(I / 0.001),
    heat: [clamp01(selfHeat / 2), 0, 0],
    v: { E, rsn, vo, I, pS, selfHeat },
  };
}

// ---------------------------------------------------------------------------
export function buildResistorReport(sim: ResistorSimReadout, lang: Lang): VoltageCalcReport {
  return {
    headerTitle: lang === 'fr' ? 'Calcul pas à pas' : lang === 'ar' ? 'الحساب خطوة بخطوة' : 'Step-by-step calculation',
    summaryEquation: sim.summary,
    steps: sim.steps.map((s) => ({ label: s.label[lang], formula: s.formula, substitution: s.substitution, result: s.result, tone: s.tone })),
  };
}
