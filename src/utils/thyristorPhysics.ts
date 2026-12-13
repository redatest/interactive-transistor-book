// Modèles physiques de la filière « Thyristors » : SCR, TRIAC, DIAC, SIDAC, optotriac.
// Les valeurs de composants sont des valeurs typiques de fiche technique (ordre de grandeur) ;
// toutes les grandeurs internes sont en unités SI (V, A, Ω, F, H, W, °C, rad).
import { BiText, Lang } from '../types';
import { VoltageCalcReport } from './voltageCalculations';
import { fmtA, fmtF, fmtHz, fmtOhm, fmtS, fmtV, fmtW, InductorStep, ScopePlot } from './inductorPhysics';

export { fmtA, fmtF, fmtHz, fmtOhm, fmtS, fmtV, fmtW };

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

// ---------------------------------------------------------------------------
// Secteur et composants de référence
// ---------------------------------------------------------------------------
export const MAINS_F = 50;
export const OMEGA = 2 * Math.PI * MAINS_F;
export const vPeak = (vRms: number) => vRms * Math.SQRT2;
export const DEG = Math.PI / 180;

/** SCR BT151 (TO-220, 12 A) : valeurs typiques. */
export const SCR = { name: 'BT151', igt: 2e-3, ih: 7e-3, il: 10e-3, vgt: 0.6, vt: 1.0, vbo0: 700 };
/** TRIAC BT136-600 (TO-220, 4 A) : I_GT typiques / max par quadrant (Q1..Q4). */
export const TRIAC = { name: 'BT136-600', igtTyp: [5e-3, 8e-3, 11e-3, 30e-3], igtMax: [35e-3, 35e-3, 35e-3, 70e-3], ih: 2.2e-3, vt: 1.0, vbo0: 650 };
/** DIAC DB3 : retournement 28–36 V (typ. 32 V), repli ΔV ≥ 5 V. */
export const DIAC = { name: 'DB3', vbo: 32, dv: 5 };
/** SIDAC K1200 : retournement ≈ 120 V, retombe à ≈ 1 V. */
export const SIDAC = { name: 'K1200', vbo: 120, von: 1.1 };

export type TriacPart = 'bt136' | 'bta16';
export const TRIAC_PARTS: Record<TriacPart, { name: string; itRms: number; vt0: number; rt: number; rthJc: number; rthJa: number; tjMax: number }> = {
  bt136: { name: 'BT136-600', itRms: 4, vt0: 0.9, rt: 0.1, rthJc: 3.0, rthJa: 60, tjMax: 125 },
  bta16: { name: 'BTA16-600', itRms: 16, vt0: 0.85, rt: 0.025, rthJc: 1.2, rthJa: 60, tjMax: 125 },
};
/** Graisse + isolant entre boîtier et dissipateur. */
export const RTH_CS = 0.5;

export type OptoPart = 'moc3063' | 'moc3052';
export const OPTOS: Record<OptoPart, { name: string; ift: number; zeroCross: boolean; vdrm: number }> = {
  moc3063: { name: 'MOC3063', ift: 5e-3, zeroCross: true, vdrm: 600 },
  moc3052: { name: 'MOC3052', ift: 10e-3, zeroCross: false, vdrm: 600 },
};
export const OPTO_VF = 1.2;

/** Capacité parasite triac + câblage vue par la charge à l'ouverture. */
export const C_JUNCTION = 50e-12;
/** Ordre de grandeur du (dV/dt)c supporté par un triac standard. */
export const DVDT_COM = 5e6;

// ---------------------------------------------------------------------------
// Formules réutilisées (outils, contrôles)
// ---------------------------------------------------------------------------
/** Fraction de puissance d'une charge résistive en gradateur double alternance (α en rad). */
export const phaseFrac = (a: number) => Math.max(0, 1 - a / Math.PI + Math.sin(2 * a) / (2 * Math.PI));
/** Tension moyenne d'un redressement commandé simple alternance. */
export const halfWaveAvg = (vm: number, a: number) => (vm / (2 * Math.PI)) * (1 + Math.cos(a));
/** Tension efficace d'un redressement commandé simple alternance. */
export const halfWaveRms = (vm: number, a: number) => vm * Math.sqrt(Math.max(0, Math.PI - a + Math.sin(2 * a) / 2) / (4 * Math.PI));

/** Réseau de déclenchement RC + DIAC : angle d'amorçage (rad) ou null si jamais atteint. */
export function dimmerAlpha(r: number, c: number, vRms: number, vbo = DIAC.vbo) {
  const x = OMEGA * r * c;
  const vcm = vPeak(vRms) / Math.sqrt(1 + x * x);
  const phi = Math.atan(x);
  const alpha = vcm > vbo ? phi + Math.asin(vbo / vcm) : null;
  return { vcm, phi, alpha: alpha !== null && alpha < Math.PI * 0.97 ? alpha : null };
}

/** Oscillateur à relaxation : période de charge de vEnd à vbo sous E à travers R. */
export const relaxPeriod = (e: number, r: number, c: number, vbo: number, vEnd: number) => (e > vbo ? r * c * Math.log((e - vEnd) / (e - vbo)) : Infinity);

/** Charge R-L en gradateur : angle d'extinction β (rad) pour un amorçage α > φ. */
export function extinctionAngle(alpha: number, phi: number) {
  if (alpha <= phi) return alpha + Math.PI;
  const tq = Math.tan(phi);
  const f = (t: number) => Math.sin(t - phi) - Math.sin(alpha - phi) * Math.exp(-(t - alpha) / tq);
  let lo = alpha + 1e-4;
  let hi = lo;
  const step = 0.2 * DEG;
  while (hi < alpha + Math.PI + step && f(hi) > 0) {
    lo = hi;
    hi += step;
  }
  for (let k = 0; k < 50; k++) {
    const m = (lo + hi) / 2;
    if (f(m) > 0) lo = m;
    else hi = m;
  }
  return Math.min((lo + hi) / 2, alpha + Math.PI);
}

/** Pertes de conduction d'un triac en pleine onde sinusoïdale. */
export const triacLoss = (iRms: number, part: TriacPart) => {
  const d = TRIAC_PARTS[part];
  return d.vt0 * ((2 * Math.SQRT2) / Math.PI) * iRms + d.rt * iRms * iRms;
};

/** Quadrant de déclenchement d'un triac (1..4). */
export const quadrantOf = (mt2Pos: boolean, gatePos: boolean) => (mt2Pos ? (gatePos ? 1 : 2) : gatePos ? 4 : 3);

// ---------------------------------------------------------------------------
// Paramètres de simulation
// ---------------------------------------------------------------------------
export type ThyTopology = 'scr-dc' | 'iv' | 'scr-ac' | 'relax' | 'quadrant' | 'dimmer' | 'phase' | 'inductive' | 'burst' | 'thermal' | 'rectifier';
export type RectKind = 'half' | 'mixed' | 'full';
export type IvDevice = 'scr' | 'triac' | 'diac' | 'sidac';

export interface ThyristorSimParams {
  chapterId: number;
  exampleId: string;
  topology: ThyTopology;
  plotMode: 'default' | 'alt';
  /** Alimentation continue (SCR en continu, relaxation, quadrants). */
  supplyV: number;
  /** Secteur (valeur efficace). */
  mainsV: number;
  loadOhm: number;
  /** Courant de gâchette (A). */
  ig: number;
  latched: boolean;
  device: IvDevice;
  alphaDeg: number;
  mt2Pos: boolean;
  gatePos: boolean;
  rTrig: number;
  cTrig: number;
  relaxDev: 'diac' | 'sidac';
  loadL: number;
  snubber: boolean;
  rSnub: number;
  cSnub: number;
  nOn: number;
  nTot: number;
  mcuV: number;
  rLed: number;
  opto: OptoPart;
  part: TriacPart;
  ambientC: number;
  heatsink: boolean;
  rthSa: number;
  /** ch. 11 : type de redresseur commandé. */
  rectKind: RectKind;
  /** ch. 11 : diode de roue libre (simple alternance). */
  freewheel: boolean;
  /** ch. 11 : f.é.m. E de la charge (moteur à courant continu), en V. */
  emfV: number;
}

export function createDefaultThyristorParams(o: Partial<ThyristorSimParams> = {}): ThyristorSimParams {
  return {
    chapterId: 1,
    exampleId: '',
    topology: 'scr-dc',
    plotMode: 'default',
    supplyV: 12,
    mainsV: 230,
    loadOhm: 60,
    ig: 5e-3,
    latched: false,
    device: 'scr',
    alphaDeg: 90,
    mt2Pos: true,
    gatePos: true,
    rTrig: 100e3,
    cTrig: 100e-9,
    relaxDev: 'diac',
    loadL: 0.1,
    snubber: true,
    rSnub: 100,
    cSnub: 100e-9,
    nOn: 3,
    nTot: 10,
    mcuV: 5,
    rLed: 330,
    opto: 'moc3063',
    part: 'bt136',
    ambientC: 25,
    heatsink: false,
    rthSa: 5,
    rectKind: 'full',
    freewheel: false,
    emfV: 0,
    ...o,
  };
}

// ---------------------------------------------------------------------------
// Sortie de simulation
// ---------------------------------------------------------------------------
export interface ThyCard {
  label: BiText;
  value: string;
  valueBi?: BiText;
  tone: 'cyan' | 'amber' | 'sky' | 'emerald' | 'rose' | 'indigo' | 'stone';
}

export interface ThyristorSimReadout {
  cards: ThyCard[];
  steps: InductorStep[];
  summary: string;
  status: BiText;
  warning?: BiText;
  plot: ScopePlot;
  /** 0..1 intensité du courant principal (vitesse d'animation). */
  flow: number;
  /** 0..1 : le thyristor conduit (ou part du temps où il conduit). */
  on: number;
  /** 0..1 : luminosité / puissance de la charge. */
  load: number;
  /** 0..1 : échauffement du composant de puissance. */
  heat: number;
  v: Record<string, number>;
}

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const linspace = (a: number, b: number, n: number) => Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1));
const logspace = (a: number, b: number, n: number) => linspace(Math.log10(a), Math.log10(b), n).map((x) => 10 ** x);
const mA = (i: number) => +(i * 1000).toFixed(4);
const f1 = (v: number) => v.toFixed(1);
const f2 = (v: number) => v.toFixed(2);
const deg = (a: number) => `${(a / DEG).toFixed(1)}°`;
const pct = (x: number) => `${(x * 100).toFixed(1)} %`;

export function computeThyristorSimulation(p: ThyristorSimParams): ThyristorSimReadout {
  switch (p.topology) {
    case 'iv':
      return simIv(p);
    case 'scr-ac':
      return simScrAc(p);
    case 'relax':
      return simRelax(p);
    case 'quadrant':
      return simQuadrant(p);
    case 'dimmer':
      return simDimmer(p);
    case 'phase':
      return simPhase(p);
    case 'inductive':
      return simInductive(p);
    case 'burst':
      return simBurst(p);
    case 'thermal':
      return simThermal(p);
    case 'rectifier':
      return simRectifier(p);
    case 'scr-dc':
    default:
      return simScrDc(p);
  }
}

// ----- ch. 1 : SCR en continu (amorçage, accrochage, maintien) ---------------
/** Le SCR accroche-t-il sur une impulsion de gâchette ? */
export function scrCanLatch(p: ThyristorSimParams) {
  const ia = Math.max(0, (p.supplyV - SCR.vt) / p.loadOhm);
  return p.ig >= SCR.igt && ia >= SCR.il;
}

function simScrDc(p: ThyristorSimParams): ThyristorSimReadout {
  const E = p.supplyV;
  const iaOn = Math.max(0, (E - SCR.vt) / p.loadOhm);
  const on = p.latched && iaOn >= SCR.ih;
  const ia = on ? iaOn : 0;
  const pl = ia * ia * p.loadOhm;
  const gateOk = p.ig >= SCR.igt;
  const latchOk = iaOn >= SCR.il;
  const holdOk = iaOn >= SCR.ih;
  const thr = (x: number[]) => x.map((r) => [r, mA(Math.max(0, (E - SCR.vt) / r))] as [number, number]);
  const plot: ScopePlot =
    p.plotMode === 'alt'
      ? {
          title: bi('Courant d’anode possible selon la tension E', 'تيار المصعد الممكن بدلالة الجهد E', 'Possible anode current vs supply E'),
          xLabel: bi('Tension E', 'الجهد E', 'Supply E'),
          xUnit: 'V',
          traces: [
            { label: `I_A (mA) · R_L = ${fmtOhm(p.loadOhm)}`, color: '#22d3ee', unit: 'mA', points: linspace(0, 30, 61).map((e) => [e, mA(Math.max(0, (e - SCR.vt) / p.loadOhm))] as [number, number]) },
            { label: 'I_L (mA)', color: '#f59e0b', unit: 'mA', dashed: true, points: [[0, mA(SCR.il)], [30, mA(SCR.il)]] },
            { label: 'I_H (mA)', color: '#f43f5e', unit: 'mA', dashed: true, points: [[0, mA(SCR.ih)], [30, mA(SCR.ih)]] },
          ],
          markerX: E,
          markerY: mA(iaOn),
        }
      : {
          title: bi('Courant d’anode selon la charge : seuils d’accrochage et de maintien', 'تيار المصعد بدلالة الحمل: عتبتا الإمساك والبقاء', 'Anode current vs load: latching and holding thresholds'),
          xLabel: bi('Résistance de charge R_L', 'مقاومة الحمل R_L', 'Load resistance R_L'),
          xUnit: 'Ω',
          xLog: true,
          yLog: true,
          traces: [
            { label: 'I_A (mA)', color: '#22d3ee', unit: 'mA', points: thr(logspace(10, 1e4, 80)) },
            { label: 'I_L (mA)', color: '#f59e0b', unit: 'mA', dashed: true, points: [[10, mA(SCR.il)], [1e4, mA(SCR.il)]] },
            { label: 'I_H (mA)', color: '#f43f5e', unit: 'mA', dashed: true, points: [[10, mA(SCR.ih)], [1e4, mA(SCR.ih)]] },
          ],
          markerX: p.loadOhm,
          markerY: mA(Math.max(1e-6, iaOn)),
        };
  return {
    cards: [
      { label: bi('État du SCR', 'حالة SCR', 'SCR state'), value: '', valueBi: on ? bi('Conduit (accroché)', 'يوصل (ممسوك)', 'Conducting (latched)') : bi('Bloqué', 'مسدود', 'Blocked'), tone: on ? 'emerald' : 'stone' },
      { label: bi('Courant d’anode I_A', 'تيار المصعد I_A', 'Anode current I_A'), value: fmtA(ia), tone: 'cyan' },
      { label: bi('Courant de gâchette I_G', 'تيار البوابة I_G', 'Gate current I_G'), value: fmtA(p.ig), tone: gateOk ? 'amber' : 'rose' },
      { label: bi('Puissance lampe', 'قدرة المصباح', 'Lamp power'), value: fmtW(pl), tone: 'sky' },
    ],
    steps: [
      { label: bi('Courant si le SCR conduit', 'التيار إذا وصل SCR', 'Current if the SCR conducts'), formula: 'I_A = (E − V_T) / R_L', substitution: `(${f1(E)} − ${f1(SCR.vt)}) V / ${fmtOhm(p.loadOhm)}`, result: fmtA(iaOn), tone: 'sky' },
      { label: bi('Amorçage par la gâchette', 'القدح بالبوابة', 'Gate triggering'), formula: 'I_G ≥ I_GT', substitution: `${fmtA(p.ig)} ${gateOk ? '≥' : '<'} ${fmtA(SCR.igt)}`, result: gateOk ? 'OK' : '✗', tone: gateOk ? 'emerald' : 'rose' },
      { label: bi('Accrochage (gâchette relâchée)', 'الإمساك (بعد ترك البوابة)', 'Latching (gate released)'), formula: 'I_A ≥ I_L', substitution: `${fmtA(iaOn)} ${latchOk ? '≥' : '<'} ${fmtA(SCR.il)}`, result: latchOk ? 'OK' : '✗', tone: latchOk ? 'emerald' : 'rose' },
      { label: bi('Maintien', 'البقاء في التوصيل', 'Holding'), formula: 'I_A ≥ I_H', substitution: `${fmtA(iaOn)} ${holdOk ? '≥' : '<'} ${fmtA(SCR.ih)}`, result: holdOk ? 'OK' : '✗', tone: holdOk ? 'emerald' : 'rose' },
    ],
    summary: `I_A = (E − V_T)/R_L = ${fmtA(iaOn)} · I_L = ${fmtA(SCR.il)} · I_H = ${fmtA(SCR.ih)}`,
    status: on
      ? bi(
          `Le SCR reste accroché sans courant de gâchette : seule une coupure (ou I_A < I_H = ${fmtA(SCR.ih)}) l’éteint.`,
          `يبقى SCR ممسوكاً دون تيار بوابة: لا يطفئه إلا قطع التغذية (أو I_A < I_H = ${fmtA(SCR.ih)}).`,
          `The SCR stays latched with no gate current: only cutting the supply (or I_A < I_H = ${fmtA(SCR.ih)}) turns it off.`
        )
      : !gateOk
      ? bi(`I_G = ${fmtA(p.ig)} est inférieur à I_GT = ${fmtA(SCR.igt)} : l’impulsion n’amorce pas le SCR.`, `I_G = ${fmtA(p.ig)} أقل من I_GT = ${fmtA(SCR.igt)}: النبضة لا تقدح SCR.`, `I_G = ${fmtA(p.ig)} is below I_GT = ${fmtA(SCR.igt)}: the pulse does not trigger the SCR.`)
      : !latchOk
      ? bi(
          `L’impulsion amorce le SCR, mais I_A = ${fmtA(iaOn)} < I_L = ${fmtA(SCR.il)} : il se rebloque dès que la gâchette est relâchée.`,
          `تقدح النبضة SCR لكن I_A = ${fmtA(iaOn)} < I_L = ${fmtA(SCR.il)}: يعود إلى الحجب بمجرد ترك البوابة.`,
          `The pulse triggers the SCR, but I_A = ${fmtA(iaOn)} < I_L = ${fmtA(SCR.il)}: it blocks again as soon as the gate is released.`
        )
      : bi('SCR bloqué : envoyez une impulsion de gâchette pour l’amorcer.', 'SCR مسدود: أرسل نبضة بوابة لقدحه.', 'SCR blocked: send a gate pulse to trigger it.'),
    warning:
      iaOn > 12
        ? bi(`${fmtA(iaOn)} dépasse les 12 A efficaces du BT151 : un fusible doit protéger le circuit.`, `${fmtA(iaOn)} تتجاوز 12 A الفعّالة لـ BT151: يجب حماية الدارة بمنصهر.`, `${fmtA(iaOn)} exceeds the BT151’s 12 A RMS: a fuse must protect the circuit.`)
        : undefined,
    plot,
    flow: on ? clamp01(ia / 0.2) : 0,
    on: on ? 1 : 0,
    load: on ? clamp01(pl / 2.4) : 0,
    heat: on ? clamp01((ia * SCR.vt) / 5) : 0,
    v: { E, ia, iaOn, on: on ? 1 : 0, pl, gateOk: gateOk ? 1 : 0, latchOk: latchOk ? 1 : 0, holdOk: holdOk ? 1 : 0 },
  };
}

// ----- ch. 2 : caractéristique I-V ------------------------------------------
/** Tension de retournement d'un SCR/TRIAC selon I_G (modèle qualitatif linéaire). */
export const breakover = (vbo0: number, ig: number, igt: number) => Math.max(SCR.vt, vbo0 * (1 - ig / igt));

function ivTraces(dev: IvDevice, ig: number) {
  if (dev === 'diac' || dev === 'sidac') {
    const vbo = dev === 'diac' ? DIAC.vbo : SIDAC.vbo;
    const fwd: [number, number][] =
      dev === 'diac'
        ? [[0, 0], [vbo * 0.95, 0.02], [vbo, 0.05], [vbo - 2, 3], [vbo - DIAC.dv, 10], [vbo - DIAC.dv - 1.5, 40]]
        : [[0, 0], [vbo * 0.97, 0.01], [vbo, 0.05], [30, 20], [SIDAC.von + 0.4, 60], [SIDAC.von, 80], [SIDAC.von + 0.3, 200]];
    return { vbo, xMax: dev === 'diac' ? 50 : 160, fwd, rev: fwd.map(([x, y]) => [-x, -y] as [number, number]) };
  }
  const d = dev === 'scr' ? SCR : TRIAC;
  const igt = dev === 'scr' ? SCR.igt : TRIAC.igtTyp[0];
  const vbo = breakover(d.vbo0, ig, igt);
  const ih = dev === 'scr' ? SCR.ih : TRIAC.ih;
  const fwd: [number, number][] = [[0, 0], [vbo * 0.97, 0.02], [vbo, 0.05], [d.vt + 0.5, mA(ih)], [d.vt, mA(ih) + 5], [d.vt + 0.4, 100]];
  const rev: [number, number][] = dev === 'scr' ? [[0, 0], [-700, -0.02], [-720, -5], [-725, -40]] : fwd.map(([x, y]) => [-x, -y] as [number, number]);
  return { vbo, xMax: 800, fwd, rev };
}

function simIv(p: ThyristorSimParams): ThyristorSimReadout {
  const dev = p.device;
  const gated = dev === 'scr' || dev === 'triac';
  const tr0 = ivTraces(dev, gated ? p.ig : 0);
  const igt = dev === 'scr' ? SCR.igt : TRIAC.igtTyp[0];
  const name = dev === 'scr' ? SCR.name : dev === 'triac' ? TRIAC.name : dev === 'diac' ? DIAC.name : SIDAC.name;
  const ih = dev === 'scr' ? SCR.ih : dev === 'triac' ? TRIAC.ih : 0;
  const plot: ScopePlot =
    p.plotMode === 'alt' && gated
      ? {
          title: bi('Tension de retournement selon le courant de gâchette', 'جهد الانقلاب بدلالة تيار البوابة', 'Breakover voltage vs gate current'),
          xLabel: bi('Courant de gâchette I_G', 'تيار البوابة I_G', 'Gate current I_G'),
          xUnit: 'mA',
          traces: [{ label: 'V_BO (V)', color: '#22d3ee', unit: 'V', points: linspace(0, 1.2 * igt, 40).map((g) => [mA(g), breakover(dev === 'scr' ? SCR.vbo0 : TRIAC.vbo0, g, igt)] as [number, number]) }],
          markerX: mA(p.ig),
          markerY: tr0.vbo,
        }
      : {
          title: bi(`Caractéristique I(V) du ${name}`, `المميّزة I(V) لـ ${name}`, `${name} I(V) characteristic`),
          xLabel: bi('Tension V (A→K ou MT2→MT1)', 'الجهد V (A→K أو MT2→MT1)', 'Voltage V (A→K or MT2→MT1)'),
          xUnit: 'V',
          traces: [
            { label: tr0.fwd === tr0.rev ? 'I (mA)' : 'I (mA) · direct', color: '#22d3ee', unit: 'mA', points: tr0.fwd },
            { label: 'I (mA) · inverse', color: dev === 'scr' ? '#94a3b8' : '#22d3ee', unit: 'mA', dashed: dev === 'scr', points: tr0.rev },
          ],
          markerX: tr0.vbo,
          markerY: 0.05,
        };
  const cards: ThyCard[] = [
    { label: bi('Retournement V_BO', 'جهد الانقلاب V_BO', 'Breakover V_BO'), value: `${gated ? '' : '±'}${f1(tr0.vbo)} V`, tone: 'cyan' },
    { label: bi('Symétrie', 'التناظر', 'Symmetry'), value: '', valueBi: dev === 'scr' ? bi('Un seul sens (A→K)', 'اتجاه واحد (A→K)', 'One way only (A→K)') : bi('Les deux sens', 'الاتجاهان', 'Both directions'), tone: 'indigo' },
    gated
      ? { label: bi('Courant de gâchette', 'تيار البوابة', 'Gate current'), value: `${fmtA(p.ig)} / I_GT ${fmtA(igt)}`, tone: p.ig >= igt ? 'emerald' : 'amber' }
      : { label: bi('Gâchette', 'البوابة', 'Gate'), value: '', valueBi: bi('Aucune : seuil fixe', 'لا توجد: عتبة ثابتة', 'None: fixed threshold'), tone: 'stone' },
    dev === 'diac'
      ? { label: bi('Repli ΔV', 'الارتداد ΔV', 'Foldback ΔV'), value: `≥ ${DIAC.dv} V`, tone: 'rose' }
      : dev === 'sidac'
      ? { label: bi('Tension en conduction', 'الجهد أثناء التوصيل', 'On-state voltage'), value: `≈ ${SIDAC.von} V`, tone: 'rose' }
      : { label: bi('Maintien I_H', 'تيار البقاء I_H', 'Holding I_H'), value: fmtA(ih), tone: 'rose' },
  ];
  const steps: InductorStep[] = gated
    ? [
        { label: bi('Retournement sans gâchette', 'الانقلاب دون بوابة', 'Breakover with no gate'), formula: 'V_BO0', substitution: name, result: `${dev === 'scr' ? SCR.vbo0 : TRIAC.vbo0} V`, tone: 'sky' },
        { label: bi('Effet du courant de gâchette (modèle simplifié)', 'أثر تيار البوابة (نموذج مبسّط)', 'Effect of gate current (simplified model)'), formula: 'V_BO ≈ V_BO0 · (1 − I_G / I_GT)', substitution: `${dev === 'scr' ? SCR.vbo0 : TRIAC.vbo0} × (1 − ${fmtA(p.ig)} / ${fmtA(igt)})`, result: `${f1(tr0.vbo)} V`, tone: 'amber' },
      ]
    : [
        { label: bi('Seuil de retournement', 'عتبة الانقلاب', 'Breakover threshold'), formula: 'V_BO', substitution: name, result: `±${tr0.vbo} V`, tone: 'sky' },
        dev === 'diac'
          ? { label: bi('Tension après retournement', 'الجهد بعد الانقلاب', 'Voltage after breakover'), formula: 'V_BO − ΔV', substitution: `${DIAC.vbo} − ${DIAC.dv}`, result: `${DIAC.vbo - DIAC.dv} V`, tone: 'amber' }
          : { label: bi('Tension après retournement', 'الجهد بعد الانقلاب', 'Voltage after breakover'), formula: 'V_T', substitution: SIDAC.name, result: `${SIDAC.von} V`, tone: 'amber' },
      ];
  return {
    cards,
    steps,
    summary: gated ? `V_BO(I_G) = ${f1(tr0.vbo)} V · I_GT = ${fmtA(igt)}` : `V_BO = ±${tr0.vbo} V`,
    status:
      dev === 'scr'
        ? bi(
            'Le SCR bloque dans les deux sens tant que V < V_BO ; la gâchette abaisse ce seuil jusqu’à le faire conduire comme une diode. En inverse, il bloque toujours.',
            'يحجب SCR في الاتجاهين ما دام V < V_BO؛ والبوابة تخفض هذه العتبة حتى يوصل كدايود. وفي الاتجاه العكسي يبقى حاجباً.',
            'The SCR blocks in both directions while V < V_BO; the gate lowers this threshold until it conducts like a diode. In reverse it always blocks.'
          )
        : dev === 'triac'
        ? bi('Le TRIAC se comporte comme deux SCR tête-bêche commandés par une seule gâchette : la courbe est symétrique.', 'يتصرّف TRIAC كـ SCR اثنين متعاكسين تتحكّم فيهما بوابة واحدة: المنحنى متناظر.', 'The TRIAC behaves like two back-to-back SCRs driven by one gate: the curve is symmetric.')
        : dev === 'diac'
        ? bi(
            `Le DIAC bloque jusqu’à ±${DIAC.vbo} V puis « se replie » : la tension retombe d’au moins ${DIAC.dv} V. Ce saut libère une impulsion nette.`,
            `يحجب DIAC حتى ±${DIAC.vbo} V ثم « يرتدّ »: ينخفض الجهد بـ ${DIAC.dv} V على الأقل. هذه القفزة تحرّر نبضة حادّة.`,
            `The DIAC blocks up to ±${DIAC.vbo} V then “folds back”: the voltage drops by at least ${DIAC.dv} V. This jump releases a sharp pulse.`
          )
        : bi(
            `Le SIDAC bloque jusqu’à ±${SIDAC.vbo} V puis retombe à ≈ ${SIDAC.von} V et laisse passer de forts courants : un DIAC de puissance.`,
            `يحجب SIDAC حتى ±${SIDAC.vbo} V ثم ينخفض إلى ≈ ${SIDAC.von} V ويمرّر تيارات قوية: إنه DIAC للقدرة.`,
            `The SIDAC blocks up to ±${SIDAC.vbo} V then drops to ≈ ${SIDAC.von} V and passes large currents: a power DIAC.`
          ),
    plot,
    flow: 0.3,
    on: gated && p.ig >= igt ? 1 : 0.3,
    load: 0,
    heat: 0,
    v: { vbo: tr0.vbo, ig: p.ig, igt, ih },
  };
}

// ----- ch. 3 : SCR en alternatif, simple alternance commandée -----------------
const angleAxis = (n = 2) => linspace(0, 360 * n, 360 * n + 1);

function simScrAc(p: ThyristorSimParams): ThyristorSimReadout {
  const vm = vPeak(p.mainsV);
  const a = p.alphaDeg * DEG;
  const vAvg = halfWaveAvg(vm, a);
  const vRms = halfWaveRms(vm, a);
  const P = (vRms * vRms) / p.loadOhm;
  const pFull = (p.mainsV * p.mainsV) / p.loadOhm;
  const plot: ScopePlot =
    p.plotMode === 'alt'
      ? {
          title: bi('Puissance dans la charge selon l’angle α (simple alternance)', 'القدرة في الحمل بدلالة الزاوية α (نصف موجة)', 'Load power vs firing angle α (half-wave)'),
          xLabel: bi('Angle d’amorçage α', 'زاوية القدح α', 'Firing angle α'),
          xUnit: '°',
          traces: [{ label: 'P (W)', color: '#22d3ee', unit: 'W', points: linspace(0, 180, 91).map((x) => [x, halfWaveRms(vm, x * DEG) ** 2 / p.loadOhm] as [number, number]) }],
          markerX: p.alphaDeg,
          markerY: P,
        }
      : {
          title: bi('Tension secteur et tension de charge (SCR amorcé à α)', 'جهد الشبكة وجهد الحمل (SCR مقدوح عند α)', 'Mains and load voltage (SCR fired at α)'),
          xLabel: bi('Angle ωt', 'الزاوية ωt', 'Angle ωt'),
          xUnit: '°',
          traces: [
            { label: 'v_secteur (V)', color: '#94a3b8', unit: 'V', dashed: true, points: angleAxis().map((t) => [t, vm * Math.sin(t * DEG)] as [number, number]) },
            { label: 'v_charge (V)', color: '#22d3ee', unit: 'V', points: angleAxis().map((t) => [t, t % 360 >= p.alphaDeg && t % 360 < 180 ? vm * Math.sin(t * DEG) : 0] as [number, number]) },
          ],
          markerX: p.alphaDeg,
          markerY: vm * Math.sin(a),
        };
  return {
    cards: [
      { label: bi('Angle α', 'الزاوية α', 'Angle α'), value: `${p.alphaDeg.toFixed(0)}°`, tone: 'amber' },
      { label: bi('Tension moyenne', 'الجهد المتوسط', 'Average voltage'), value: fmtV(vAvg), tone: 'cyan' },
      { label: bi('Tension efficace', 'الجهد الفعّال', 'RMS voltage'), value: fmtV(vRms), tone: 'sky' },
      { label: bi('Puissance charge', 'قدرة الحمل', 'Load power'), value: fmtW(P), tone: 'rose' },
    ],
    steps: [
      { label: bi('Tension crête du secteur', 'الجهد الأقصى للشبكة', 'Mains peak voltage'), formula: 'V̂ = V · √2', substitution: `${p.mainsV} × 1,414`, result: fmtV(vm), tone: 'sky' },
      { label: bi('Tension moyenne', 'الجهد المتوسط', 'Average voltage'), formula: 'V_moy = V̂/(2π) · (1 + cos α)', substitution: `${f1(vm)}/6,283 × (1 + cos ${p.alphaDeg.toFixed(0)}°)`, result: fmtV(vAvg), tone: 'amber' },
      { label: bi('Tension efficace', 'الجهد الفعّال', 'RMS voltage'), formula: 'V_eff = V̂ · √[(π − α + sin 2α / 2) / 4π]', substitution: `α = ${deg(a)}`, result: fmtV(vRms), tone: 'amber' },
      { label: bi('Puissance', 'القدرة', 'Power'), formula: 'P = V_eff² / R', substitution: `${f1(vRms)}² / ${fmtOhm(p.loadOhm)}`, result: `${fmtW(P)} (${pct(P / pFull)} × V²/R)`, tone: 'rose' },
    ],
    summary: `α = ${p.alphaDeg.toFixed(0)}° → V_moy = ${fmtV(vAvg)}, P = ${fmtW(P)}`,
    status: bi(
      `Le SCR ne conduit que sur l’alternance positive, à partir de α = ${p.alphaDeg.toFixed(0)}°, et s’éteint seul au passage par zéro. Au mieux (α = 0) il fournit la moitié de la puissance pleine onde.`,
      `لا يوصل SCR إلا في النصف الموجب ابتداءً من α = ${p.alphaDeg.toFixed(0)}° وينطفئ وحده عند المرور بالصفر. وفي أحسن الأحوال (α = 0) يعطي نصف قدرة الموجة الكاملة.`,
      `The SCR conducts only on the positive half-cycle, from α = ${p.alphaDeg.toFixed(0)}°, and turns itself off at the zero crossing. At best (α = 0) it delivers half the full-wave power.`
    ),
    plot,
    flow: clamp01(P / pFull) * 2,
    on: clamp01((180 - p.alphaDeg) / 360),
    load: clamp01((2 * P) / pFull),
    heat: clamp01(P / pFull),
    v: { vm, vAvg, vRms, P, pFull, frac: P / pFull },
  };
}

// ----- ch. 4 : DIAC et SIDAC, oscillateur à relaxation -------------------------
export function relaxParams(dev: 'diac' | 'sidac') {
  return dev === 'diac' ? { vbo: DIAC.vbo, vEnd: DIAC.vbo - DIAC.dv, name: DIAC.name } : { vbo: SIDAC.vbo, vEnd: 2, name: SIDAC.name };
}

function simRelax(p: ThyristorSimParams): ThyristorSimReadout {
  const E = p.supplyV;
  const { vbo, vEnd, name } = relaxParams(p.relaxDev);
  const tau = p.rTrig * p.cTrig;
  const T = relaxPeriod(E, p.rTrig, p.cTrig, vbo, vEnd);
  const t0 = E > vbo ? tau * Math.log(E / (E - vbo)) : Infinity;
  const osc = Number.isFinite(T);
  const f = osc ? 1 / T : 0;
  const W = 0.5 * p.cTrig * (vbo * vbo - vEnd * vEnd);
  const pAvg = W * f;
  const tMax = osc ? t0 + 2.5 * T : 5 * tau;
  const ts = linspace(0, tMax, 600);
  const vc = (t: number) => {
    if (!osc || t < t0) return E * (1 - Math.exp(-t / tau));
    const k = (t - t0) % T;
    return E - (E - vEnd) * Math.exp(-k / tau);
  };
  const plot: ScopePlot =
    p.plotMode === 'alt'
      ? {
          title: bi('Fréquence des impulsions selon R', 'تردد النبضات بدلالة R', 'Pulse frequency vs R'),
          xLabel: bi('Résistance de charge du condensateur R', 'مقاومة شحن المكثّف R', 'Capacitor charging resistor R'),
          xUnit: 'Ω',
          xLog: true,
          yLog: true,
          traces: [{ label: 'f (Hz)', color: '#22d3ee', unit: 'Hz', points: logspace(1e3, 1e7, 80).map((r) => [r, 1 / relaxPeriod(E, r, p.cTrig, vbo, vEnd)] as [number, number]).filter(([, y]) => Number.isFinite(y) && y > 0) }],
          markerX: p.rTrig,
          markerY: osc ? f : undefined,
        }
      : {
          title: bi(`Tension du condensateur : dents de scie entre ${vEnd} V et ${vbo} V`, `جهد المكثّف: أسنان منشار بين ${vEnd} V و ${vbo} V`, `Capacitor voltage: sawtooth between ${vEnd} V and ${vbo} V`),
          xLabel: bi('Temps', 'الزمن', 'Time'),
          xUnit: 'ms',
          traces: [
            { label: 'v_C (V)', color: '#22d3ee', unit: 'V', points: ts.map((t) => [t * 1e3, vc(t)] as [number, number]) },
            { label: 'V_BO (V)', color: '#f59e0b', unit: 'V', dashed: true, points: [[0, vbo], [tMax * 1e3, vbo]] },
          ],
          markerX: osc ? t0 * 1e3 : undefined,
          markerY: osc ? vbo : undefined,
        };
  return {
    cards: [
      { label: bi('Période T', 'الدور T', 'Period T'), value: osc ? fmtS(T) : '∞', tone: 'cyan' },
      { label: bi('Fréquence', 'التردد', 'Frequency'), value: osc ? fmtHz(f) : '—', tone: 'sky' },
      { label: bi('Énergie par impulsion', 'الطاقة لكل نبضة', 'Energy per pulse'), value: `${+(W * 1e6).toPrecision(3)} µJ`, tone: 'amber' },
      { label: bi('Constante τ = RC', 'الثابت τ = RC', 'Time constant τ = RC'), value: fmtS(tau), tone: 'indigo' },
    ],
    steps: [
      { label: bi('Constante de temps', 'ثابت الزمن', 'Time constant'), formula: 'τ = R · C', substitution: `${fmtOhm(p.rTrig)} × ${fmtF(p.cTrig)}`, result: fmtS(tau), tone: 'sky' },
      { label: bi('Charge de V_fin à V_BO', 'الشحن من V_fin إلى V_BO', 'Charge from V_end to V_BO'), formula: 'T = τ · ln[(E − V_fin) / (E − V_BO)]', substitution: osc ? `${fmtS(tau)} × ln[(${E} − ${vEnd}) / (${E} − ${vbo})]` : `E = ${E} V ≤ V_BO`, result: osc ? fmtS(T) : '∞', tone: 'amber' },
      { label: bi('Énergie libérée à chaque décharge', 'الطاقة المحرَّرة في كل تفريغ', 'Energy released per discharge'), formula: 'W = ½ C (V_BO² − V_fin²)', substitution: `0,5 × ${fmtF(p.cTrig)} × (${vbo}² − ${vEnd}²)`, result: `${+(W * 1e6).toPrecision(3)} µJ`, tone: 'rose' },
    ],
    summary: osc ? `T = RC·ln[(E − ${vEnd})/(E − ${vbo})] = ${fmtS(T)} → f = ${fmtHz(f)}` : `E = ${E} V ≤ V_BO = ${vbo} V`,
    status: osc
      ? bi(
          `Le condensateur se charge à travers R jusqu’à ${vbo} V ; le ${name} bascule, vide l’énergie dans la charge puis se rebloque à ${vEnd} V. ${fmtHz(f)} d’impulsions.`,
          `يشحن المكثّف عبر R حتى ${vbo} V؛ ثم ينقلب ${name} ويفرغ الطاقة في الحمل ويعود إلى الحجب عند ${vEnd} V. ${fmtHz(f)} من النبضات.`,
          `The capacitor charges through R up to ${vbo} V; the ${name} switches, dumps the energy into the load, then blocks again at ${vEnd} V. ${fmtHz(f)} of pulses.`
        )
      : bi(`E = ${E} V ne dépasse pas V_BO = ${vbo} V : le condensateur plafonne sous le seuil et rien n’oscille.`, `E = ${E} V لا يتجاوز V_BO = ${vbo} V: يتوقّف المكثّف تحت العتبة ولا يحدث تذبذب.`, `E = ${E} V does not exceed V_BO = ${vbo} V: the capacitor levels off below the threshold and nothing oscillates.`),
    warning: osc ? undefined : bi('Augmentez E au-dessus de la tension de retournement.', 'ارفع E فوق جهد الانقلاب.', 'Raise E above the breakover voltage.'),
    plot,
    flow: osc ? clamp01(Math.log10(Math.max(1, f)) / 3) : 0,
    on: osc ? 0.5 : 0,
    load: osc ? clamp01(pAvg / 0.05) : 0,
    heat: 0,
    v: { E, tau, T: osc ? T : 0, f, W, pAvg, vbo, vEnd, osc: osc ? 1 : 0 },
  };
}

// ----- ch. 5 : les quatre quadrants du TRIAC ---------------------------------
function simQuadrant(p: ThyristorSimParams): ThyristorSimReadout {
  const q = quadrantOf(p.mt2Pos, p.gatePos);
  const igt = TRIAC.igtTyp[q - 1];
  const fires = p.ig >= igt;
  const E = p.supplyV;
  const ia = fires ? Math.max(0, (E - TRIAC.vt) / p.loadOhm) : 0;
  const pl = ia * ia * p.loadOhm;
  const plot: ScopePlot = {
    title:
      p.plotMode === 'alt'
        ? bi('I_GT maximal garanti (fiche technique) par quadrant', 'I_GT الأقصى المضمون (ورقة البيانات) لكل ربع', 'Guaranteed maximum I_GT (datasheet) per quadrant')
        : bi('I_GT typique par quadrant et courant de gâchette appliqué', 'I_GT النموذجي لكل ربع وتيار البوابة المطبَّق', 'Typical I_GT per quadrant and applied gate current'),
    xLabel: bi('Quadrant', 'الربع', 'Quadrant'),
    xUnit: 'Q',
    traces: [
      { label: p.plotMode === 'alt' ? 'I_GT max (mA)' : 'I_GT typ (mA)', color: '#22d3ee', unit: 'mA', points: (p.plotMode === 'alt' ? TRIAC.igtMax : TRIAC.igtTyp).map((g, i) => [i + 1, mA(g)] as [number, number]) },
      { label: 'I_G (mA)', color: '#f59e0b', unit: 'mA', dashed: true, points: [[1, mA(p.ig)], [4, mA(p.ig)]] },
    ],
    markerX: q,
    markerY: mA((p.plotMode === 'alt' ? TRIAC.igtMax : TRIAC.igtTyp)[q - 1]),
  };
  const qName = ['Q1 (MT2+, G+)', 'Q2 (MT2+, G−)', 'Q3 (MT2−, G−)', 'Q4 (MT2−, G+)'][q - 1];
  return {
    cards: [
      { label: bi('Quadrant', 'الربع', 'Quadrant'), value: qName, tone: q === 4 ? 'rose' : 'indigo' },
      { label: bi('I_GT typique', 'I_GT النموذجي', 'Typical I_GT'), value: fmtA(igt), tone: 'amber' },
      { label: bi('État', 'الحالة', 'State'), value: '', valueBi: fires ? bi('Amorcé', 'مقدوح', 'Triggered') : bi('Bloqué', 'مسدود', 'Blocked'), tone: fires ? 'emerald' : 'stone' },
      { label: bi('Courant lampe', 'تيار المصباح', 'Lamp current'), value: fmtA(ia), tone: 'cyan' },
    ],
    steps: [
      { label: bi('Quadrant de fonctionnement', 'ربع التشغيل', 'Operating quadrant'), formula: 'signe(V_MT2) , signe(I_G)', substitution: `${p.mt2Pos ? '+' : '−'} , ${p.gatePos ? '+' : '−'}`, result: `Q${q}`, tone: 'sky' },
      { label: bi('Condition d’amorçage', 'شرط القدح', 'Trigger condition'), formula: `|I_G| ≥ I_GT(Q${q})`, substitution: `${fmtA(p.ig)} ${fires ? '≥' : '<'} ${fmtA(igt)}`, result: fires ? 'OK' : '✗', tone: fires ? 'emerald' : 'rose' },
      { label: bi('Courant dans la lampe', 'التيار في المصباح', 'Lamp current'), formula: 'I = (E − V_T) / R_L', substitution: fires ? `(${E} − ${TRIAC.vt}) / ${fmtOhm(p.loadOhm)}` : '—', result: fmtA(ia), tone: 'amber' },
    ],
    summary: `Q${q} : I_G = ${fmtA(p.ig)} ${fires ? '≥' : '<'} I_GT = ${fmtA(igt)}`,
    status: fires
      ? bi(`Q${q} : le TRIAC s’amorce et conduit ${fmtA(ia)}.`, `Q${q}: يُقدح TRIAC ويمرّر ${fmtA(ia)}.`, `Q${q}: the TRIAC triggers and conducts ${fmtA(ia)}.`)
      : bi(
          `Q${q} : ${fmtA(p.ig)} ne suffit pas, il faut au moins ${fmtA(igt)} dans ce quadrant.${q === 4 ? ' Q4 est le moins sensible : on l’évite.' : ''}`,
          `Q${q}: ${fmtA(p.ig)} لا يكفي، يلزم ${fmtA(igt)} على الأقل في هذا الربع.${q === 4 ? ' Q4 هو الأقل حساسية: نتجنّبه.' : ''}`,
          `Q${q}: ${fmtA(p.ig)} is not enough, at least ${fmtA(igt)} is needed in this quadrant.${q === 4 ? ' Q4 is the least sensitive: avoid it.' : ''}`
        ),
    warning:
      q === 4
        ? bi('Les TRIAC « 3 quadrants » (snubberless, BTA…CW) ne garantissent pas du tout Q4 : commandez la gâchette en négatif (Q2, Q3).', 'لا تضمن TRIAC « ثلاثية الأرباع » (snubberless، BTA…CW) الربع Q4 إطلاقاً: قُد البوابة بتيار سالب (Q2، Q3).', '“3-quadrant” TRIACs (snubberless, BTA…CW) do not guarantee Q4 at all: drive the gate negative (Q2, Q3).')
        : undefined,
    plot,
    flow: fires ? clamp01(ia / 0.2) : 0,
    on: fires ? 1 : 0,
    load: fires ? clamp01(pl / 2.4) : 0,
    heat: 0,
    v: { q, igt, fires: fires ? 1 : 0, ia, pl },
  };
}

// ----- ch. 6 : déclenchement RC + DIAC (variateur de lampe) --------------------
function simDimmer(p: ThyristorSimParams): ThyristorSimReadout {
  const vm = vPeak(p.mainsV);
  const { vcm, phi, alpha } = dimmerAlpha(p.rTrig, p.cTrig, p.mainsV);
  const lit = alpha !== null;
  const a = alpha ?? Math.PI;
  const frac = lit ? phaseFrac(a) : 0;
  const pFull = (p.mainsV * p.mainsV) / p.loadOhm;
  const P = pFull * frac;
  const x = OMEGA * p.rTrig * p.cTrig;
  const ad = a / DEG;
  const fired = (t: number) => lit && t % 180 >= ad;
  const plot: ScopePlot =
    p.plotMode === 'alt'
      ? {
          title: bi('Angle d’amorçage selon la résistance du réseau RC', 'زاوية القدح بدلالة مقاومة شبكة RC', 'Firing angle vs RC network resistance'),
          xLabel: bi('Résistance R (potentiomètre + butée)', 'المقاومة R (مقاومة متغيرة + حدّ)', 'Resistance R (pot + end-stop)'),
          xUnit: 'Ω',
          xLog: true,
          traces: [
            {
              label: 'α (°)',
              color: '#22d3ee',
              unit: '°',
              points: logspace(2e3, 1e6, 90)
                .map((r) => [r, dimmerAlpha(r, p.cTrig, p.mainsV).alpha] as [number, number | null])
                .filter((pt): pt is [number, number] => pt[1] !== null)
                .map(([r, al]) => [r, al / DEG] as [number, number]),
            },
          ],
          markerX: p.rTrig,
          markerY: lit ? ad : undefined,
        }
      : {
          title: bi('Secteur, tension du condensateur et tension de la lampe', 'الشبكة وجهد المكثّف وجهد المصباح', 'Mains, capacitor voltage and lamp voltage'),
          xLabel: bi('Angle ωt', 'الزاوية ωt', 'Angle ωt'),
          xUnit: '°',
          traces: [
            { label: 'v_secteur (V)', color: '#94a3b8', unit: 'V', dashed: true, points: angleAxis(1).map((t) => [t, vm * Math.sin(t * DEG)] as [number, number]) },
            { label: 'v_C (V)', color: '#f59e0b', unit: 'V', points: angleAxis(1).map((t) => [t, vcm * Math.sin(t * DEG - phi)] as [number, number]) },
            { label: 'v_lampe (V)', color: '#22d3ee', unit: 'V', points: angleAxis(1).map((t) => [t, fired(t) ? vm * Math.sin(t * DEG) : 0] as [number, number]) },
          ],
          markerX: lit ? ad : undefined,
          markerY: lit ? DIAC.vbo : undefined,
        };
  return {
    cards: [
      { label: bi('Angle α', 'الزاوية α', 'Angle α'), value: lit ? `${ad.toFixed(1)}°` : '—', tone: 'amber' },
      { label: bi('Amplitude de v_C', 'سعة v_C', 'v_C amplitude'), value: fmtV(vcm), tone: 'indigo' },
      { label: bi('Puissance lampe', 'قدرة المصباح', 'Lamp power'), value: `${fmtW(P)} (${pct(frac)})`, tone: 'rose' },
      { label: bi('Déphasage φ', 'زاوية الطور φ', 'Phase lag φ'), value: deg(phi), tone: 'cyan' },
    ],
    steps: [
      { label: bi('Réactance relative du réseau', 'المفاعلة النسبية للشبكة', 'Network relative reactance'), formula: 'ωRC', substitution: `314,16 × ${fmtOhm(p.rTrig)} × ${fmtF(p.cTrig)}`, result: f2(x), tone: 'sky' },
      { label: bi('Amplitude et retard de v_C', 'سعة v_C وتأخّره', 'v_C amplitude and lag'), formula: 'V̂_C = V̂ / √(1 + (ωRC)²) ; φ = arctan(ωRC)', substitution: `${f1(vm)} / √(1 + ${f2(x)}²)`, result: `${fmtV(vcm)} ; ${deg(phi)}`, tone: 'sky' },
      { label: bi('Instant où v_C atteint V_BO du DIAC', 'لحظة بلوغ v_C جهد V_BO للـ DIAC', 'When v_C reaches the DIAC’s V_BO'), formula: 'α = φ + arcsin(V_BO / V̂_C)', substitution: lit ? `${deg(phi)} + arcsin(${DIAC.vbo} / ${f1(vcm)})` : `V̂_C ≤ ${DIAC.vbo} V`, result: lit ? `${ad.toFixed(1)}°` : '—', tone: 'amber' },
      { label: bi('Puissance (charge résistive)', 'القدرة (حمل مقاوم)', 'Power (resistive load)'), formula: 'P = P_max · [1 − α/π + sin 2α / 2π]', substitution: `${fmtW(pFull)} × ${f2(frac)}`, result: fmtW(P), tone: 'rose' },
    ],
    summary: lit ? `α = φ + arcsin(V_BO/V̂_C) = ${ad.toFixed(1)}° → P = ${fmtW(P)}` : `V̂_C = ${fmtV(vcm)} < V_BO`,
    status: lit
      ? bi(
          `Le condensateur, en retard de ${deg(phi)} sur le secteur, atteint ${DIAC.vbo} V à ${ad.toFixed(0)}° : le DIAC décharge C dans la gâchette et le TRIAC s’amorce, à chaque alternance.`,
          `المكثّف المتأخّر بـ ${deg(phi)} عن الشبكة يبلغ ${DIAC.vbo} V عند ${ad.toFixed(0)}°: يفرغ DIAC المكثّف في البوابة ويُقدح TRIAC في كل نصف موجة.`,
          `The capacitor, lagging the mains by ${deg(phi)}, reaches ${DIAC.vbo} V at ${ad.toFixed(0)}°: the DIAC dumps C into the gate and the TRIAC fires, every half-cycle.`
        )
      : bi(`Avec ${fmtOhm(p.rTrig)}, v_C ne dépasse pas ${fmtV(vcm)} : jamais ${DIAC.vbo} V, la lampe reste éteinte.`, `مع ${fmtOhm(p.rTrig)} لا يتجاوز v_C ${fmtV(vcm)}: لا يبلغ ${DIAC.vbo} V أبداً ويبقى المصباح مطفأ.`, `With ${fmtOhm(p.rTrig)}, v_C never exceeds ${fmtV(vcm)}: never ${DIAC.vbo} V, the lamp stays off.`),
    plot,
    flow: clamp01(frac * 1.4),
    on: lit ? clamp01((180 - ad) / 180) : 0,
    load: frac,
    heat: clamp01(frac * 0.3),
    v: { vm, vcm, phi, alpha: lit ? ad : 0, lit: lit ? 1 : 0, frac, P, pFull, x },
  };
}

// ----- ch. 7 : gradateur à angle de phase (charge résistive) -------------------
function simPhase(p: ThyristorSimParams): ThyristorSimReadout {
  const vm = vPeak(p.mainsV);
  const a = p.alphaDeg * DEG;
  const frac = phaseFrac(a);
  const pFull = (p.mainsV * p.mainsV) / p.loadOhm;
  const P = pFull * frac;
  const vRms = p.mainsV * Math.sqrt(frac);
  const iRms = vRms / p.loadOhm;
  const pf = Math.sqrt(frac);
  const plot: ScopePlot =
    p.plotMode === 'alt'
      ? {
          title: bi('Puissance relative et facteur de puissance selon α', 'القدرة النسبية ومعامل القدرة بدلالة α', 'Relative power and power factor vs α'),
          xLabel: bi('Angle d’amorçage α', 'زاوية القدح α', 'Firing angle α'),
          xUnit: '°',
          traces: [
            { label: 'P / P_max (%)', color: '#22d3ee', unit: '%', points: linspace(0, 180, 91).map((x) => [x, 100 * phaseFrac(x * DEG)] as [number, number]) },
            { label: 'FP (%)', color: '#f59e0b', unit: '%', dashed: true, points: linspace(0, 180, 91).map((x) => [x, 100 * Math.sqrt(phaseFrac(x * DEG))] as [number, number]) },
          ],
          markerX: p.alphaDeg,
          markerY: 100 * frac,
        }
      : {
          title: bi('Tension secteur et tension de charge (amorçage à α sur chaque alternance)', 'جهد الشبكة وجهد الحمل (قدح عند α في كل نصف موجة)', 'Mains and load voltage (fired at α every half-cycle)'),
          xLabel: bi('Angle ωt', 'الزاوية ωt', 'Angle ωt'),
          xUnit: '°',
          traces: [
            { label: 'v_secteur (V)', color: '#94a3b8', unit: 'V', dashed: true, points: angleAxis().map((t) => [t, vm * Math.sin(t * DEG)] as [number, number]) },
            { label: 'v_charge (V)', color: '#22d3ee', unit: 'V', points: angleAxis().map((t) => [t, t % 180 >= p.alphaDeg ? vm * Math.sin(t * DEG) : 0] as [number, number]) },
          ],
          markerX: p.alphaDeg,
          markerY: vm * Math.sin(a),
        };
  return {
    cards: [
      { label: bi('Puissance', 'القدرة', 'Power'), value: `${fmtW(P)} (${pct(frac)})`, tone: 'rose' },
      { label: bi('Tension efficace charge', 'الجهد الفعّال للحمل', 'Load RMS voltage'), value: fmtV(vRms), tone: 'cyan' },
      { label: bi('Courant efficace', 'التيار الفعّال', 'RMS current'), value: fmtA(iRms), tone: 'amber' },
      { label: bi('Facteur de puissance', 'معامل القدرة', 'Power factor'), value: pf.toFixed(3), tone: 'indigo' },
    ],
    steps: [
      { label: bi('Fraction de puissance', 'نسبة القدرة', 'Power fraction'), formula: 'k(α) = 1 − α/π + sin 2α / 2π', substitution: `α = ${p.alphaDeg.toFixed(0)}° = ${f2(a)} rad`, result: f2(frac), tone: 'amber' },
      { label: bi('Puissance dans la charge', 'القدرة في الحمل', 'Load power'), formula: 'P = (V² / R) · k(α)', substitution: `${fmtW(pFull)} × ${f2(frac)}`, result: fmtW(P), tone: 'rose' },
      { label: bi('Tension efficace', 'الجهد الفعّال', 'RMS voltage'), formula: 'V_eff = V · √k(α)', substitution: `${p.mainsV} × √${f2(frac)}`, result: fmtV(vRms), tone: 'sky' },
      { label: bi('Facteur de puissance vu du réseau', 'معامل القدرة من جهة الشبكة', 'Power factor seen by the grid'), formula: 'FP = P / (V · I_eff) = √k(α)', substitution: `${fmtW(P)} / (${p.mainsV} × ${fmtA(iRms)})`, result: pf.toFixed(3), tone: 'emerald' },
    ],
    summary: `P = P_max · k(${p.alphaDeg.toFixed(0)}°) = ${fmtW(pFull)} × ${f2(frac)} = ${fmtW(P)}`,
    status: bi(
      `Amorcer à ${p.alphaDeg.toFixed(0)}° supprime le début de chaque alternance : ${pct(frac)} de la puissance. La relation n’est pas linéaire : α = 90° donne exactement 50 %.`,
      `القدح عند ${p.alphaDeg.toFixed(0)}° يحذف بداية كل نصف موجة: ${pct(frac)} من القدرة. العلاقة ليست خطية: α = 90° تعطي 50 % بالضبط.`,
      `Firing at ${p.alphaDeg.toFixed(0)}° removes the start of each half-cycle: ${pct(frac)} of the power. The relation is not linear: α = 90° gives exactly 50 %.`
    ),
    warning:
      frac < 0.98 && frac > 0.02 && pFull > 1000
        ? bi('Un gradateur de plus de 1 kW renvoie des harmoniques sur le réseau : un filtre (self + condensateur X2) est nécessaire.', 'المُخفِّت الذي يتجاوز 1 kW يُرجع توافقيات إلى الشبكة: يلزم مرشّح (وشيعة + مكثّف X2).', 'A dimmer above 1 kW injects harmonics into the grid: a filter (choke + X2 capacitor) is needed.')
        : undefined,
    plot,
    flow: clamp01(frac * 1.4),
    on: clamp01((180 - p.alphaDeg) / 180),
    load: frac,
    heat: clamp01(iRms / 10),
    v: { vm, frac, P, pFull, vRms, iRms, pf },
  };
}

// ----- ch. 8 : charge inductive et snubber ------------------------------------
/** Réponse de la tension du triac après extinction (montée de v_T) : tension v(t) et dv/dt max. */
export function commutationTransient(vStep: number, rLoad: number, l: number, snub: { r: number; c: number } | null, tEnd = 200e-6, n = 2000) {
  const c = snub ? snub.c : C_JUNCTION;
  const rs = snub ? snub.r : 0;
  const dt = tEnd / n;
  let i = 0;
  let vc = 0;
  let dvMax = 0;
  const pts: [number, number][] = [[0, 0]];
  const sub = snub ? 10 : 40;
  const h = dt / sub;
  const di = (ii: number, v: number) => (vStep - (rLoad + rs) * ii - v) / l;
  for (let k = 0; k < n; k++) {
    for (let s = 0; s < sub; s++) {
      const k1i = di(i, vc);
      const k1v = i / c;
      const k2i = di(i + (h / 2) * k1i, vc + (h / 2) * k1v);
      const k2v = (i + (h / 2) * k1i) / c;
      const k3i = di(i + (h / 2) * k2i, vc + (h / 2) * k2v);
      const k3v = (i + (h / 2) * k2i) / c;
      const k4i = di(i + h * k3i, vc + h * k3v);
      const k4v = (i + h * k3i) / c;
      i += (h / 6) * (k1i + 2 * k2i + 2 * k3i + k4i);
      vc += (h / 6) * (k1v + 2 * k2v + 2 * k3v + k4v);
      const dv = Math.abs(rs * di(i, vc) + i / c);
      if (dv > dvMax) dvMax = dv;
    }
    pts.push([(k + 1) * dt * 1e6, rs * i + vc]);
  }
  return { pts, dvMax, vMax: Math.max(...pts.map(([, v]) => v)) };
}

function simInductive(p: ThyristorSimParams): ThyristorSimReadout {
  const vm = vPeak(p.mainsV);
  const R = p.loadOhm;
  const xl = OMEGA * p.loadL;
  const z = Math.hypot(R, xl);
  const phi = Math.atan2(xl, R);
  const a = p.alphaDeg * DEG;
  const full = a <= phi;
  const beta = extinctionAngle(a, phi);
  const tq = Math.tan(phi);
  const iOf = (t: number) => {
    // t en rad dans [0, 2π) ; alternance positive amorcée à α, négative à α + π
    const half = t >= Math.PI ? 1 : 0;
    const tt = t - half * Math.PI;
    const s = half ? -1 : 1;
    if (full) return (vm / z) * Math.sin(t - phi);
    // conduction de α à β (β peut dépasser π : courant résiduel de l'alternance précédente)
    const cur = (u: number) => (vm / z) * (Math.sin(u - phi) - Math.sin(a - phi) * Math.exp(-(u - a) / tq));
    if (tt >= a && tt <= beta) return s * cur(tt);
    if (tt + Math.PI <= beta) return -s * cur(tt + Math.PI);
    return 0;
  };
  const N = 720;
  let sq = 0;
  for (let k = 0; k < N; k++) sq += iOf((2 * Math.PI * k) / N) ** 2;
  const iRms = Math.sqrt(sq / N);
  const P = R * iRms * iRms;
  const zeroAt = full ? phi : beta;
  const vStep = Math.abs(vm * Math.sin(zeroAt));
  const bare = commutationTransient(vStep, R, p.loadL, null);
  const snub = commutationTransient(vStep, R, p.loadL, { r: p.rSnub, c: p.cSnub });
  const dv = p.snubber ? snub.dvMax : bare.dvMax;
  const ok = dv <= DVDT_COM;
  const leak = p.snubber ? p.mainsV * OMEGA * p.cSnub : 0;
  const plot: ScopePlot =
    p.plotMode === 'alt'
      ? {
          title: bi('Tension du triac juste après l’extinction : sans et avec snubber', 'جهد TRIAC مباشرة بعد الانطفاء: دون snubber ومعه', 'TRIAC voltage right after turn-off: without and with snubber'),
          xLabel: bi('Temps après le passage du courant par zéro', 'الزمن بعد مرور التيار بالصفر', 'Time after current zero'),
          xUnit: 'µs',
          traces: [
            { label: 'v_T sans snubber (V)', color: '#f43f5e', unit: 'V', points: bare.pts.filter((_, k) => k % 2 === 0) },
            { label: `v_T avec ${fmtOhm(p.rSnub)} + ${fmtF(p.cSnub)} (V)`, color: '#22d3ee', unit: 'V', points: snub.pts.filter((_, k) => k % 2 === 0) },
          ],
        }
      : {
          title: bi('Tension secteur, courant de charge et tension du triac', 'جهد الشبكة وتيار الحمل وجهد TRIAC', 'Mains voltage, load current and TRIAC voltage'),
          xLabel: bi('Angle ωt', 'الزاوية ωt', 'Angle ωt'),
          xUnit: '°',
          traces: [
            { label: 'v_secteur (V)', color: '#94a3b8', unit: 'V', dashed: true, points: angleAxis(1).map((t) => [t, vm * Math.sin(t * DEG)] as [number, number]) },
            { label: 'v_triac (V)', color: '#f59e0b', unit: 'V', points: angleAxis(1).map((t) => [t, Math.abs(iOf((t % 360) * DEG)) > 1e-6 ? 0 : vm * Math.sin(t * DEG)] as [number, number]) },
            { label: 'i × 100 (A)', color: '#22d3ee', unit: 'A×100', points: angleAxis(1).map((t) => [t, 100 * iOf((t % 360) * DEG)] as [number, number]) },
          ],
          markerX: (zeroAt / DEG) % 360,
          markerY: 0,
        };
  return {
    cards: [
      { label: bi('Déphasage de la charge φ', 'زاوية طور الحمل φ', 'Load phase angle φ'), value: deg(phi), tone: 'indigo' },
      { label: bi('Extinction β', 'زاوية الانطفاء β', 'Extinction angle β'), value: full ? '' : deg(beta), valueBi: full ? bi('Pleine onde', 'موجة كاملة', 'Full wave') : undefined, tone: 'amber' },
      { label: bi('dV/dt à l’extinction', 'dV/dt عند الانطفاء', 'dV/dt at turn-off'), value: `${+(dv / 1e6).toPrecision(3)} V/µs`, tone: ok ? 'emerald' : 'rose' },
      { label: bi('Puissance', 'القدرة', 'Power'), value: fmtW(P), tone: 'cyan' },
    ],
    steps: [
      { label: bi('Déphasage de la charge R-L', 'زاوية طور الحمل R-L', 'R-L load phase angle'), formula: 'φ = arctan(ωL / R)', substitution: `arctan(${f1(xl)} / ${f1(R)})`, result: deg(phi), tone: 'sky' },
      {
        label: bi('Fin de conduction (courant nul)', 'نهاية التوصيل (تيار منعدم)', 'End of conduction (zero current)'),
        formula: full ? 'α ≤ φ → conduction permanente' : 'sin(β − φ) = sin(α − φ) · e^{−(β − α)/tan φ}',
        substitution: `α = ${p.alphaDeg.toFixed(0)}°`,
        result: full ? `β = φ + 180°` : deg(beta),
        tone: 'amber',
      },
      { label: bi('Tension réappliquée au triac', 'الجهد المعاد على TRIAC', 'Voltage reapplied to the TRIAC'), formula: 'V_s = |V̂ · sin β|', substitution: `${f1(vm)} × |sin ${deg(zeroAt)}|`, result: fmtV(vStep), tone: 'sky' },
      {
        label: bi('Vitesse de remontée de la tension', 'سرعة صعود الجهد', 'Voltage rise rate'),
        formula: p.snubber ? 'dV/dt ≈ V_s / √(L·C_s)' : 'dV/dt ≈ V_s / √(L·C_j)',
        substitution: p.snubber ? `${f1(vStep)} / √(${p.loadL} × ${fmtF(p.cSnub)})` : `${f1(vStep)} / √(${p.loadL} × 50 pF)`,
        result: `${+(dv / 1e6).toPrecision(3)} V/µs ${ok ? '≤' : '>'} 5 V/µs`,
        tone: ok ? 'emerald' : 'rose',
      },
    ],
    summary: `φ = ${deg(phi)} · dV/dt = ${+(dv / 1e6).toPrecision(3)} V/µs (${p.snubber ? 'snubber' : 'sans snubber'})`,
    status: ok
      ? bi(
          `Le courant s’annule ${full ? `à φ = ${deg(phi)}` : `à β = ${deg(beta)}`}, alors que le secteur vaut encore ${fmtV(vStep)}. Le snubber ralentit la remontée de tension : le triac se bloque proprement.`,
          `ينعدم التيار ${full ? `عند φ = ${deg(phi)}` : `عند β = ${deg(beta)}`} بينما جهد الشبكة لا يزال ${fmtV(vStep)}. يبطّئ الـ snubber صعود الجهد فينحجب TRIAC بشكل سليم.`,
          `The current reaches zero ${full ? `at φ = ${deg(phi)}` : `at β = ${deg(beta)}`}, while the mains is still at ${fmtV(vStep)}. The snubber slows the voltage rise: the TRIAC blocks cleanly.`
        )
      : bi(
          `Sans snubber, ${fmtV(vStep)} réapparaissent en quelques microsecondes (${+(dv / 1e6).toPrecision(3)} V/µs) : le triac risque de se réamorcer seul et le moteur ne se règle plus.`,
          `دون snubber يعود ${fmtV(vStep)} في بضع ميكروثوانٍ (${+(dv / 1e6).toPrecision(3)} V/µs): قد يُعاد قدح TRIAC وحده ولا يعود ضبط المحرّك ممكناً.`,
          `Without a snubber, ${fmtV(vStep)} reappear within microseconds (${+(dv / 1e6).toPrecision(3)} V/µs): the TRIAC may retrigger by itself and the motor can no longer be controlled.`
        ),
    warning:
      p.snubber && leak > 5e-3
        ? bi(`Le snubber laisse passer ${fmtA(leak)} quand le triac est bloqué : la charge n’est jamais totalement hors tension.`, `يمرّر الـ snubber ${fmtA(leak)} حين يكون TRIAC مسدوداً: لا يُفصل الحمل عن الجهد كلياً أبداً.`, `The snubber passes ${fmtA(leak)} while the TRIAC is off: the load is never fully de-energised.`)
        : full && p.alphaDeg > 0
        ? bi(`α ≤ φ : avec une impulsion de gâchette courte, le triac peut rater une alternance. Utilisez un train d’impulsions ou α > ${deg(phi)}.`, `α ≤ φ: مع نبضة بوابة قصيرة قد يفوّت TRIAC نصف موجة. استعمل سلسلة نبضات أو α > ${deg(phi)}.`, `α ≤ φ: with a short gate pulse the TRIAC may miss a half-cycle. Use a pulse train or α > ${deg(phi)}.`)
        : undefined,
    plot,
    flow: clamp01(iRms / 6),
    on: clamp01((beta - a) / Math.PI),
    load: clamp01(iRms / 6),
    heat: clamp01(iRms / 6),
    v: { phi: phi / DEG, beta: beta / DEG, full: full ? 1 : 0, iRms, P, vStep, dvBare: bare.dvMax, dvSnub: snub.dvMax, dv, ok: ok ? 1 : 0, vMaxBare: bare.vMax, leak },
  };
}

// ----- ch. 9 : commutation au zéro, train d'ondes, optotriac -------------------
function simBurst(p: ThyristorSimParams): ThyristorSimReadout {
  const vm = vPeak(p.mainsV);
  const o = OPTOS[p.opto];
  const nTot = Math.max(1, Math.round(p.nTot));
  const nOn = Math.max(0, Math.min(nTot, Math.round(p.nOn)));
  const pFull = (p.mainsV * p.mainsV) / p.loadOhm;
  const P = (pFull * nOn) / nTot;
  const iF = Math.max(0, (p.mcuV - OPTO_VF) / p.rLed);
  const ledOk = iF >= o.ift;
  const pinOk = iF <= 20e-3;
  const T = 1 / MAINS_F;
  const ts = linspace(0, nTot * T, nTot * 48 + 1);
  const plot: ScopePlot =
    p.plotMode === 'alt'
      ? {
          title: bi('Puissance moyenne selon le nombre de périodes passantes', 'القدرة المتوسطة بدلالة عدد الأدوار الموصِلة', 'Average power vs number of conducting cycles'),
          xLabel: bi('Périodes passantes N_on', 'الأدوار الموصِلة N_on', 'Conducting cycles N_on'),
          xUnit: '',
          traces: [{ label: 'P (W)', color: '#22d3ee', unit: 'W', points: linspace(0, nTot, nTot + 1).map((n) => [n, (pFull * n) / nTot] as [number, number]) }],
          markerX: nOn,
          markerY: P,
        }
      : {
          title: bi(`Train d’ondes : ${nOn} périodes sur ${nTot}, commutées au zéro`, `قطار موجات: ${nOn} أدوار من ${nTot} تُبدَّل عند الصفر`, `Burst firing: ${nOn} cycles out of ${nTot}, switched at zero`),
          xLabel: bi('Temps', 'الزمن', 'Time'),
          xUnit: 'ms',
          traces: [
            { label: 'v_secteur (V)', color: '#94a3b8', unit: 'V', dashed: true, points: ts.map((t) => [t * 1e3, vm * Math.sin(OMEGA * t)] as [number, number]) },
            { label: 'v_charge (V)', color: '#22d3ee', unit: 'V', points: ts.map((t) => [t * 1e3, ledOk && Math.floor(t / T + 1e-9) < nOn ? vm * Math.sin(OMEGA * t) : 0] as [number, number]) },
          ],
        };
  const pEff = ledOk ? P : 0;
  return {
    cards: [
      { label: bi('Puissance moyenne', 'القدرة المتوسطة', 'Average power'), value: fmtW(pEff), tone: 'rose' },
      { label: bi('Rapport cyclique', 'النسبة الدورية', 'Duty ratio'), value: `${nOn}/${nTot} = ${pct(nOn / nTot)}`, tone: 'amber' },
      { label: bi(`Courant LED (${o.name})`, `تيار LED (${o.name})`, `LED current (${o.name})`), value: fmtA(iF), tone: ledOk && pinOk ? 'emerald' : 'rose' },
      { label: bi('Commutation', 'التبديل', 'Switching'), value: '', valueBi: o.zeroCross ? bi('Au zéro de tension', 'عند صفر الجهد', 'At voltage zero') : bi('Phase aléatoire', 'طور عشوائي', 'Random phase'), tone: o.zeroCross ? 'emerald' : 'amber' },
    ],
    steps: [
      { label: bi('Puissance moyenne', 'القدرة المتوسطة', 'Average power'), formula: 'P = (V² / R) · N_on / N', substitution: `${fmtW(pFull)} × ${nOn}/${nTot}`, result: fmtW(P), tone: 'rose' },
      { label: bi('Courant dans la LED de l’optotriac', 'تيار LED المقرنة الضوئية', 'Optotriac LED current'), formula: 'I_F = (V_µC − V_F) / R_LED', substitution: `(${p.mcuV} − ${OPTO_VF}) / ${fmtOhm(p.rLed)}`, result: fmtA(iF), tone: 'sky' },
      { label: bi('Seuil de déclenchement de l’optotriac', 'عتبة قدح المقرنة الضوئية', 'Optotriac trigger threshold'), formula: 'I_F ≥ I_FT', substitution: `${fmtA(iF)} ${ledOk ? '≥' : '<'} ${fmtA(o.ift)} (${o.name})`, result: ledOk ? 'OK' : '✗', tone: ledOk ? 'emerald' : 'rose' },
    ],
    summary: `P = ${fmtW(pFull)} × ${nOn}/${nTot} = ${fmtW(P)} · I_F = ${fmtA(iF)}`,
    status: !ledOk
      ? bi(`I_F = ${fmtA(iF)} est sous le seuil I_FT = ${fmtA(o.ift)} du ${o.name} : le triac ne sera pas commandé de façon fiable. Réduisez R_LED.`, `I_F = ${fmtA(iF)} تحت العتبة I_FT = ${fmtA(o.ift)} لـ ${o.name}: لن يُقاد TRIAC بشكل موثوق. قلّل R_LED.`, `I_F = ${fmtA(iF)} is below the ${o.name}’s I_FT = ${fmtA(o.ift)}: the TRIAC will not be driven reliably. Reduce R_LED.`)
      : o.zeroCross
      ? bi(
          `Le ${o.name} n’amorce le triac qu’au passage par zéro : des périodes entières passent, sans front raide, donc sans parasites. Idéal pour un radiateur, pas pour une lampe (scintillement).`,
          `لا يقدح ${o.name} TRIAC إلا عند المرور بالصفر: تمرّ أدوار كاملة دون حواف حادّة، إذن دون تشويش. مثالي للمدفأة لا للمصباح (وميض).`,
          `The ${o.name} fires the TRIAC only at the zero crossing: whole cycles pass, with no steep edge, hence no interference. Ideal for a heater, not for a lamp (flicker).`
        )
      : bi(
          `Le ${o.name} est à phase aléatoire : il amorce dès que la LED s’allume. Il permet le gradateur à angle de phase, mais un train d’ondes doit alors être synchronisé par le microcontrôleur.`,
          `${o.name} بطور عشوائي: يقدح بمجرد إضاءة LED. يتيح المُخفِّت بزاوية الطور، لكن قطار الموجات يجب حينها مزامنته بالمتحكّم.`,
          `The ${o.name} is random-phase: it fires as soon as the LED lights. It allows phase-angle control, but burst firing must then be synchronised by the microcontroller.`
        ),
    warning: !pinOk
      ? bi(`${fmtA(iF)} dépasse ce qu’une broche de microcontrôleur fournit sans risque (≈ 20 mA).`, `${fmtA(iF)} تتجاوز ما يوفّره منفذ المتحكّم بأمان (≈ 20 mA).`, `${fmtA(iF)} exceeds what a microcontroller pin safely sources (≈ 20 mA).`)
      : undefined,
    plot,
    flow: ledOk ? clamp01((nOn / nTot) * 1.3) : 0,
    on: ledOk ? nOn / nTot : 0,
    load: ledOk ? nOn / nTot : 0,
    heat: 0,
    v: { P, pFull, iF, ledOk: ledOk ? 1 : 0, duty: nOn / nTot, nOn, nTot },
  };
}

// ----- ch. 10 : dissipation et dissipateur --------------------------------------
function simThermal(p: ThyristorSimParams): ThyristorSimReadout {
  const d = TRIAC_PARTS[p.part];
  const iRms = p.mainsV / p.loadOhm;
  const pLoad = p.mainsV * iRms;
  const pT = triacLoss(iRms, p.part);
  const rth = p.heatsink ? d.rthJc + RTH_CS + p.rthSa : d.rthJa;
  const tj = p.ambientC + pT * rth;
  const rsaMax = (d.tjMax - p.ambientC) / pT - d.rthJc - RTH_CS;
  const over = iRms > d.itRms;
  const hot = tj > d.tjMax;
  const plot: ScopePlot =
    p.plotMode === 'alt'
      ? {
          title: bi(`Pertes du ${d.name} selon le courant efficace`, `ضياعات ${d.name} بدلالة التيار الفعّال`, `${d.name} losses vs RMS current`),
          xLabel: bi('Courant efficace I', 'التيار الفعّال I', 'RMS current I'),
          xUnit: 'A',
          traces: [{ label: 'P_T (W)', color: '#22d3ee', unit: 'W', points: linspace(0, d.itRms * 1.25, 60).map((i) => [i, triacLoss(i, p.part)] as [number, number]) }],
          markerX: iRms,
          markerY: pT,
        }
      : {
          title: bi('Température de jonction selon le dissipateur', 'حرارة الوصلة بدلالة المبدّد', 'Junction temperature vs heatsink'),
          xLabel: bi('Résistance thermique du dissipateur R_th(s-a)', 'المقاومة الحرارية للمبدّد R_th(s-a)', 'Heatsink thermal resistance R_th(s-a)'),
          xUnit: 'K/W',
          traces: [
            { label: 'T_j (°C)', color: '#22d3ee', unit: '°C', points: linspace(0.5, 20, 60).map((r) => [r, p.ambientC + pT * (d.rthJc + RTH_CS + r)] as [number, number]) },
            { label: 'T_j max (°C)', color: '#f43f5e', unit: '°C', dashed: true, points: [[0.5, d.tjMax], [20, d.tjMax]] },
          ],
          markerX: p.heatsink ? p.rthSa : undefined,
          markerY: p.heatsink ? tj : undefined,
        };
  return {
    cards: [
      { label: bi('Courant efficace', 'التيار الفعّال', 'RMS current'), value: `${fmtA(iRms)} / ${d.itRms} A`, tone: over ? 'rose' : 'amber' },
      { label: bi('Pertes du triac', 'ضياعات TRIAC', 'TRIAC losses'), value: fmtW(pT), tone: 'cyan' },
      { label: bi('Température de jonction', 'حرارة الوصلة', 'Junction temperature'), value: `${tj.toFixed(0)} °C`, tone: hot ? 'rose' : 'emerald' },
      { label: bi('R_th(s-a) maximale', 'R_th(s-a) القصوى', 'Max R_th(s-a)'), value: rsaMax > 0 ? `${rsaMax.toFixed(1)} K/W` : '—', tone: 'indigo' },
    ],
    steps: [
      { label: bi('Courant dans la charge', 'التيار في الحمل', 'Load current'), formula: 'I = V / R', substitution: `${p.mainsV} / ${fmtOhm(p.loadOhm)}`, result: `${fmtA(iRms)} (${fmtW(pLoad)})`, tone: 'sky' },
      { label: bi('Pertes de conduction', 'ضياعات التوصيل', 'Conduction losses'), formula: 'P_T = V_T0 · 0,9 · I + r_T · I²', substitution: `${d.vt0} × 0,9 × ${f2(iRms)} + ${d.rt} × ${f2(iRms)}²`, result: fmtW(pT), tone: 'amber' },
      {
        label: bi('Échauffement de la jonction', 'تسخين الوصلة', 'Junction temperature rise'),
        formula: p.heatsink ? 'T_j = T_a + P_T · (R_jc + R_cs + R_sa)' : 'T_j = T_a + P_T · R_ja',
        substitution: p.heatsink ? `${p.ambientC} + ${f2(pT)} × (${d.rthJc} + ${RTH_CS} + ${p.rthSa})` : `${p.ambientC} + ${f2(pT)} × ${d.rthJa}`,
        result: `${tj.toFixed(0)} °C`,
        tone: hot ? 'rose' : 'emerald',
      },
      { label: bi('Dissipateur nécessaire', 'المبدّد اللازم', 'Heatsink needed'), formula: 'R_sa ≤ (T_jmax − T_a)/P_T − R_jc − R_cs', substitution: `(${d.tjMax} − ${p.ambientC}) / ${f2(pT)} − ${d.rthJc} − ${RTH_CS}`, result: rsaMax > 0 ? `${rsaMax.toFixed(1)} K/W` : '—', tone: 'sky' },
    ],
    summary: `P_T = ${fmtW(pT)} → T_j = ${tj.toFixed(0)} °C (${p.heatsink ? `R_sa = ${p.rthSa} K/W` : `R_ja = ${d.rthJa} K/W`})`,
    status: over
      ? bi(`${fmtA(iRms)} dépasse les ${d.itRms} A du ${d.name} : changez de triac avant même de parler de dissipateur.`, `${fmtA(iRms)} تتجاوز ${d.itRms} A لـ ${d.name}: غيّر TRIAC قبل الحديث عن المبدّد.`, `${fmtA(iRms)} exceeds the ${d.name}’s ${d.itRms} A: change the TRIAC before even discussing a heatsink.`)
      : hot
      ? bi(`T_j = ${tj.toFixed(0)} °C dépasse ${d.tjMax} °C : il faut un dissipateur d’au plus ${Math.max(0, rsaMax).toFixed(1)} K/W.`, `T_j = ${tj.toFixed(0)} °C تتجاوز ${d.tjMax} °C: يلزم مبدّد لا يتجاوز ${Math.max(0, rsaMax).toFixed(1)} K/W.`, `T_j = ${tj.toFixed(0)} °C exceeds ${d.tjMax} °C: a heatsink of at most ${Math.max(0, rsaMax).toFixed(1)} K/W is needed.`)
      : bi(`T_j = ${tj.toFixed(0)} °C reste sous ${d.tjMax} °C : le montage tient.`, `T_j = ${tj.toFixed(0)} °C تبقى تحت ${d.tjMax} °C: التركيب صامد.`, `T_j = ${tj.toFixed(0)} °C stays below ${d.tjMax} °C: the design holds.`),
    warning:
      !over && !hot && tj > d.tjMax - 20
        ? bi('Moins de 20 °C de marge : prévoyez un dissipateur plus grand ou une ventilation.', 'هامش أقل من 20 °C: خطّط لمبدّد أكبر أو تهوية.', 'Less than 20 °C margin: plan a larger heatsink or airflow.')
        : undefined,
    plot,
    flow: clamp01(iRms / 10),
    on: 1,
    load: clamp01(pLoad / 2000),
    heat: clamp01((tj - p.ambientC) / (d.tjMax - p.ambientC)),
    v: { iRms, pLoad, pT, rth, tj, rsaMax, over: over ? 1 : 0, hot: hot ? 1 : 0 },
  };
}

// ---------------------------------------------------------------------------
// ----- ch. 11 : étages de puissance — redresseurs commandés -------------------
export interface RectifierResult {
  vd: number;
  iAvg: number;
  iRms: number;
  iMin: number;
  iMax: number;
  pR: number;
  pE: number;
  pGrid: number;
  isRms: number;
  pf: number;
  cont: boolean;
  /** Part de la période où la charge est parcourue par un courant. */
  conduction: number;
  /** Angle d'extinction β (°, 0 si conduction continue). */
  betaDeg: number;
  pts: { th: number; vs: number; vd: number; i: number }[];
}

/** E réellement appliquée : la f.é.m. négative n'a de sens qu'avec le pont complet (onduleur assisté). */
export const rectEmf = (p: Pick<ThyristorSimParams, 'rectKind' | 'emfV'>) => (p.rectKind === 'full' ? p.emfV : Math.max(0, p.emfV));

/**
 * Intégration temporelle exacte par pas (v_d constante sur un pas) de L·di/dt = v_d − R·i − E,
 * composants idéaux, jusqu'au régime établi. États : 0 bloqué, 1 (T1 ou T1-T4), 2 (T2 ou T2-T3), 3 roue libre (D_RL).
 */
export function simulateRectifier(p: ThyristorSimParams, N = 720): RectifierResult {
  const vm = vPeak(p.mainsV);
  const R = Math.max(0.1, p.loadOhm);
  const L = Math.max(1e-4, p.loadL);
  const E = rectEmf(p);
  const kind = p.rectKind;
  const T = 1 / MAINS_F;
  const dt = T / N;
  const tau = L / R;
  const k = Math.exp(-dt / tau);
  const cycles = Math.min(300, Math.ceil((6 * tau) / T) + 4);
  const aIdx = Math.min(N - 1, Math.round((Math.max(0, Math.min(180, p.alphaDeg)) / 360) * N));
  const bIdx = (aIdx + N / 2) % N;
  const vdOf = (st: number, vs: number) => {
    if (st === 0) return E;
    if (st === 3) return 0;
    if (kind === 'mixed') return st === 1 ? Math.max(vs, 0) : Math.max(-vs, 0);
    return st === 1 ? vs : -vs;
  };
  let i = 0;
  let st = 0;
  let sVd = 0, sI = 0, sI2 = 0, sP = 0, sIs2 = 0, nOn = 0, iMin = Infinity, iMax = 0, betaIdx = -1;
  const pts: RectifierResult['pts'] = [];
  const sinTab = Array.from({ length: N }, (_, n) => vm * Math.sin((2 * Math.PI * (n + 0.5)) / N));
  const dec = Math.max(1, Math.round(N / 360));
  for (let c = 0; c < cycles; c++) {
    const last = c === cycles - 1;
    const rec = c >= cycles - 2;
    for (let n = 0; n < N; n++) {
      const vs = sinTab[n];
      if (n === aIdx && ((st !== 0 && vs > vdOf(st, vs)) || (st === 0 && vs > E))) st = 1;
      if (kind !== 'half' && n === bIdx && ((st !== 0 && -vs > vdOf(st, vs)) || (st === 0 && -vs > E))) st = 2;
      if (kind === 'half' && st === 1 && p.freewheel && vs < 0) st = 3;
      if (kind === 'half' && st === 3 && vs > 0 && n === aIdx) st = 1;
      let vd = vdOf(st, vs);
      const was = st;
      if (st !== 0) {
        i = i * k + ((vd - E) / R) * (1 - k);
        if (i <= 0) {
          i = 0;
          st = 0;
          vd = E;
        }
      }
      const is = was === 0 || i === 0 ? 0 : kind === 'half' ? (was === 1 ? i : 0) : kind === 'full' ? (was === 1 ? i : -i) : was === 1 && vs > 0 ? i : was === 2 && vs < 0 ? -i : 0;
      if (last) {
        sVd += vd;
        sI += i;
        sI2 += i * i;
        sP += vs * is;
        sIs2 += is * is;
        if (i > 0) nOn++;
        iMin = Math.min(iMin, i);
        iMax = Math.max(iMax, i);
        if (was !== 0 && st === 0) betaIdx = n;
      }
      if (rec && n % dec === 0) pts.push({ th: (c - (cycles - 2)) * 360 + (n / N) * 360, vs, vd, i });
    }
  }
  const vd = sVd / N;
  const iAvg = sI / N;
  const iRms = Math.sqrt(sI2 / N);
  const isRms = Math.sqrt(sIs2 / N);
  const pGrid = sP / N;
  const cont = iMin > 1e-6;
  let betaDeg = 0;
  if (!cont && betaIdx >= 0) {
    betaDeg = (betaIdx / N) * 360;
    const a0 = kind === 'half' ? p.alphaDeg : p.alphaDeg % 180;
    while (betaDeg < a0) betaDeg += kind === 'half' ? 360 : 180;
  }
  return {
    vd,
    iAvg,
    iRms,
    iMin: Number.isFinite(iMin) ? iMin : 0,
    iMax,
    pR: R * iRms * iRms,
    pE: E * iAvg,
    pGrid,
    isRms,
    pf: isRms > 1e-9 ? pGrid / (p.mainsV * isRms) : 0,
    cont,
    conduction: nOn / N,
    betaDeg,
    pts,
  };
}

/** Valeur moyenne théorique de v_d (conduction continue, ou roue libre). */
export function rectifierVdTheory(kind: RectKind, vm: number, a: number, freewheel = true) {
  if (kind === 'full') return ((2 * vm) / Math.PI) * Math.cos(a);
  if (kind === 'mixed') return (vm / Math.PI) * (1 + Math.cos(a));
  return freewheel ? halfWaveAvg(vm, a) : NaN;
}

function simRectifier(p: ThyristorSimParams): ThyristorSimReadout {
  const vm = vPeak(p.mainsV);
  const a = p.alphaDeg * DEG;
  const E = rectEmf(p);
  const r = simulateRectifier(p);
  const kind = p.rectKind;
  const fw = kind === 'half' ? p.freewheel : true;
  let vdTh = rectifierVdTheory(kind, vm, a, fw);
  let thFormula = kind === 'full' ? 'V_d = 2V̂/π · cos α' : kind === 'mixed' ? 'V_d = V̂/π · (1 + cos α)' : 'V_d = V̂/2π · (1 + cos α)';
  let thSub = kind === 'full' ? `2 × ${f1(vm)} / π × cos ${p.alphaDeg}°` : kind === 'mixed' ? `${f1(vm)} / π × (1 + cos ${p.alphaDeg}°)` : `${f1(vm)} / 2π × (1 + cos ${p.alphaDeg}°)`;
  if (kind === 'half' && !p.freewheel && r.betaDeg > 0 && E === 0) {
    vdTh = (vm / (2 * Math.PI)) * (Math.cos(a) - Math.cos(r.betaDeg * DEG));
    thFormula = 'V_d = V̂/2π · (cos α − cos β)';
    thSub = `${f1(vm)} / 2π × (cos ${p.alphaDeg}° − cos ${r.betaDeg.toFixed(1)}°)`;
  }
  const inverter = r.pGrid < -1;
  const gamma = 180 - p.alphaDeg;
  const pLoad = r.pR + r.pE;
  const iScale = [50, 20, 10, 5, 2, 1].find((s) => s * r.iMax <= 0.8 * vm) ?? 1;
  const plot: ScopePlot =
    p.plotMode === 'alt'
      ? (() => {
          const alphas = linspace(0, 180, 19);
          const sim = alphas.map((al) => [al, simulateRectifier({ ...p, alphaDeg: al }, 360).vd] as [number, number]);
          const th = alphas.map((al) => [al, rectifierVdTheory(kind, vm, al * DEG, true)] as [number, number]);
          return {
            title: bi('Tension moyenne V_d selon l’angle de retard α', 'الجهد المتوسط V_d بدلالة زاوية التأخير α', 'Average voltage V_d vs firing angle α'),
            xLabel: bi('Angle de retard α', 'زاوية التأخير α', 'Firing angle α'),
            xUnit: '°',
            traces: [
              { label: `V_d ${kind === 'full' ? '2V̂/π·cos α' : kind === 'mixed' ? 'V̂/π·(1+cos α)' : 'V̂/2π·(1+cos α)'} (V)`, color: '#94a3b8', unit: 'V', dashed: true, points: th },
              { label: 'V_d simulée (V)', color: '#f59e0b', unit: 'V', points: sim },
            ],
            markerX: p.alphaDeg,
            markerY: r.vd,
          };
        })()
      : {
          title: bi('Tension secteur, tension redressée v_d et courant de charge', 'جهد الشبكة والجهد المقوّم v_d وتيار الحمل', 'Mains voltage, rectified voltage v_d and load current'),
          xLabel: bi('Angle ωt', 'الزاوية ωt', 'Angle ωt'),
          xUnit: '°',
          traces: [
            { label: 'v_secteur (V)', color: '#94a3b8', unit: 'V', dashed: true, points: r.pts.map((q) => [q.th, q.vs] as [number, number]) },
            { label: 'v_d (V)', color: '#f59e0b', unit: 'V', points: r.pts.map((q) => [q.th, q.vd] as [number, number]) },
            { label: `i × ${iScale} (A)`, color: '#22d3ee', unit: `A×${iScale}`, points: r.pts.map((q) => [q.th, iScale * q.i] as [number, number]) },
          ],
          markerX: p.alphaDeg,
          markerY: 0,
        };
  const kindName =
    kind === 'full'
      ? bi('Le pont complet', 'الجسر الكامل', 'The full bridge')
      : kind === 'mixed'
      ? bi('Le pont mixte', 'الجسر المختلط', 'The half-controlled bridge')
      : bi('Le redresseur simple alternance', 'المقوّم أحادي النوبة', 'The half-wave rectifier');
  const status = inverter
    ? bi(
        `Onduleur assisté : V_d = ${fmtV(r.vd)} < 0 alors que le courant reste positif (${fmtA(r.iAvg)}). La machine (E = ${fmtV(E)}) fournit ${fmtW(-r.pGrid)} au réseau ; le secteur impose les commutations.`,
        `مموّج مُساعَد: V_d = ${fmtV(r.vd)} < 0 بينما يبقى التيار موجباً (${fmtA(r.iAvg)}). تعطي الآلة (E = ${fmtV(E)}) ${fmtW(-r.pGrid)} للشبكة، والشبكة هي التي تفرض التبديلات.`,
        `Line-commutated inverter: V_d = ${fmtV(r.vd)} < 0 while the current stays positive (${fmtA(r.iAvg)}). The machine (E = ${fmtV(E)}) returns ${fmtW(-r.pGrid)} to the grid; the mains forces the commutations.`
      )
    : r.cont
    ? bi(
        `${kindName.fr} débite en conduction continue : V_d = ${fmtV(r.vd)} (théorie ${fmtV(vdTh)}), I_d = ${fmtA(r.iAvg)}, ondulation ${fmtA(r.iMin)} → ${fmtA(r.iMax)}.`,
        `${kindName.ar} يعمل في توصيل مستمرّ: V_d = ${fmtV(r.vd)} (نظرياً ${fmtV(vdTh)})، I_d = ${fmtA(r.iAvg)}، تموّج ${fmtA(r.iMin)} → ${fmtA(r.iMax)}.`,
        `${kindName.en} runs in continuous conduction: V_d = ${fmtV(r.vd)} (theory ${fmtV(vdTh)}), I_d = ${fmtA(r.iAvg)}, ripple ${fmtA(r.iMin)} → ${fmtA(r.iMax)}.`
      )
    : r.iAvg < 1e-3
    ? bi(
        `Aucun courant : à α = ${p.alphaDeg}°, la tension appliquée ne dépasse pas E = ${fmtV(E)}.`,
        `لا تيار: عند α = ${p.alphaDeg}° لا يتجاوز الجهد المطبّق E = ${fmtV(E)}.`,
        `No current: at α = ${p.alphaDeg}°, the applied voltage never exceeds E = ${fmtV(E)}.`
      )
    : bi(
        `${kindName.fr} débite en conduction discontinue : le courant s’annule à β = ${r.betaDeg.toFixed(1)}°. V_d = ${fmtV(r.vd)}, I_d = ${fmtA(r.iAvg)}.`,
        `${kindName.ar} يعمل في توصيل متقطّع: ينعدم التيار عند β = ${r.betaDeg.toFixed(1)}°. V_d = ${fmtV(r.vd)}، I_d = ${fmtA(r.iAvg)}.`,
        `${kindName.en} runs in discontinuous conduction: the current reaches zero at β = ${r.betaDeg.toFixed(1)}°. V_d = ${fmtV(r.vd)}, I_d = ${fmtA(r.iAvg)}.`
      );
  const warning =
    kind === 'full' && p.alphaDeg > 150 && r.iAvg > 1e-3
      ? bi(
          `Marge d’extinction γ = 180° − α = ${gamma}° trop faible : avec l’empiètement réel (inductance du réseau) et le temps t_q du thyristor, la commutation peut échouer et court-circuiter E sur le réseau. On limite α à ≈ 150°.`,
          `هامش الانطفاء γ = 180° − α = ${gamma}° صغير جداً: مع التداخل الحقيقي (حثّ الشبكة) وزمن t_q للثايرستور قد يفشل التبديل فيُقصَر E على الشبكة. تُحدّ α عند ≈ 150°.`,
          `Extinction margin γ = 180° − α = ${gamma}° is too small: with real overlap (grid inductance) and the thyristor t_q, commutation can fail and short E onto the grid. α is limited to ≈ 150°.`
        )
      : kind === 'half' && !p.freewheel && r.iAvg > 1e-3
      ? bi(
          `Sans diode de roue libre, l’inductance prolonge la conduction après 180° : v_d devient négative jusqu’à β = ${r.betaDeg.toFixed(1)}° et la tension moyenne chute.`,
          `دون صمام العجلة الحرّة يطيل الحثّ التوصيل بعد 180°: يصبح v_d سالباً حتى β = ${r.betaDeg.toFixed(1)}° وينخفض الجهد المتوسط.`,
          `Without a freewheeling diode, the inductance extends conduction past 180°: v_d goes negative until β = ${r.betaDeg.toFixed(1)}° and the average voltage drops.`
        )
      : kind === 'full' && !r.cont && r.iAvg > 1e-3
      ? bi(
          'Conduction discontinue : la formule 2V̂/π·cos α ne s’applique plus ; augmentez L ou le courant de charge.',
          'توصيل متقطّع: لا تنطبق العلاقة 2V̂/π·cos α؛ زِد L أو تيار الحمل.',
          'Discontinuous conduction: 2V̂/π·cos α no longer applies; increase L or the load current.'
        )
      : undefined;
  const steps: InductorStep[] = [
    { label: bi('Tension crête du secteur', 'الجهد الأقصى للشبكة', 'Mains peak voltage'), formula: 'V̂ = √2 · V', substitution: `√2 × ${p.mainsV}`, result: fmtV(vm), tone: 'sky' },
    {
      label: bi('Tension moyenne redressée', 'الجهد المتوسط المقوّم', 'Average rectified voltage'),
      formula: thFormula,
      substitution: thSub,
      result: Number.isFinite(vdTh) ? `${fmtV(vdTh)} (simulée ${fmtV(r.vd)})` : fmtV(r.vd),
      tone: 'amber',
    },
    {
      label: bi('Courant moyen de charge', 'التيار المتوسط للحمل', 'Average load current'),
      formula: 'I_d = (V_d − E) / R',
      substitution: `(${f1(r.vd)} − ${f1(E)}) / ${f1(p.loadOhm)}`,
      result: fmtA(r.iAvg),
      tone: 'sky',
    },
    {
      label: bi('Bilan de puissance', 'حصيلة القدرة', 'Power balance'),
      formula: 'P = R · I_eff² + E · I_d',
      substitution: `${f1(p.loadOhm)} × ${f2(r.iRms)}² + ${f1(E)} × ${f2(r.iAvg)}`,
      result: fmtW(pLoad),
      tone: inverter ? 'emerald' : 'sky',
    },
    {
      label: bi('Facteur de puissance côté réseau', 'معامل القدرة من جهة الشبكة', 'Grid-side power factor'),
      formula: 'FP = P_réseau / (V · I_s,eff)',
      substitution: `${f1(r.pGrid)} / (${p.mainsV} × ${f2(r.isRms)})`,
      result: f2(r.pf),
      tone: 'sky',
    },
  ];
  if (kind === 'full' && p.alphaDeg > 90) steps.push({ label: bi('Marge d’extinction', 'هامش الانطفاء', 'Extinction margin'), formula: 'γ = 180° − α', substitution: `180° − ${p.alphaDeg}°`, result: `${gamma}° ${gamma < 30 ? '< 30°' : '≥ 30°'}`, tone: gamma < 30 ? 'rose' : 'emerald' });
  return {
    cards: [
      { label: bi('Tension moyenne V_d', 'الجهد المتوسط V_d', 'Average voltage V_d'), value: fmtV(r.vd), tone: r.vd < 0 ? 'rose' : 'amber' },
      { label: bi('Courant moyen I_d', 'التيار المتوسط I_d', 'Average current I_d'), value: fmtA(r.iAvg), tone: 'cyan' },
      inverter
        ? { label: bi('Renvoyé au réseau', 'المعاد إلى الشبكة', 'Returned to grid'), value: fmtW(-r.pGrid), tone: 'emerald' }
        : { label: bi('Puissance absorbée', 'القدرة الممتصّة', 'Power drawn'), value: fmtW(r.pGrid), tone: 'sky' },
      {
        label: bi('Conduction', 'التوصيل', 'Conduction'),
        value: '',
        valueBi: r.iAvg < 1e-3 ? bi('Nulle', 'منعدم', 'None') : r.cont ? bi('Continue', 'مستمرّ', 'Continuous') : bi(`Discontinue (β = ${r.betaDeg.toFixed(0)}°)`, `متقطّع (β = ${r.betaDeg.toFixed(0)}°)`, `Discontinuous (β = ${r.betaDeg.toFixed(0)}°)`),
        tone: r.cont ? 'emerald' : 'amber',
      },
    ],
    steps,
    summary: `V_d = ${fmtV(r.vd)} · I_d = ${fmtA(r.iAvg)} · P_réseau = ${fmtW(r.pGrid)}`,
    status,
    warning,
    plot,
    flow: clamp01(Math.abs(r.iAvg) / 10),
    on: clamp01(r.conduction),
    load: clamp01(Math.abs(pLoad) / 2000),
    heat: clamp01(r.iRms / 15),
    v: {
      vd: r.vd,
      vdTh: Number.isFinite(vdTh) ? vdTh : r.vd,
      iAvg: r.iAvg,
      iRms: r.iRms,
      iMin: r.iMin,
      iMax: r.iMax,
      pR: r.pR,
      pE: r.pE,
      pGrid: r.pGrid,
      pf: r.pf,
      cont: r.cont ? 1 : 0,
      beta: r.betaDeg,
      E,
      gamma,
      inverter: inverter ? 1 : 0,
    },
  };
}


export function buildThyristorReport(sim: ThyristorSimReadout, lang: Lang): VoltageCalcReport {
  return {
    headerTitle: lang === 'fr' ? 'Calcul pas à pas' : lang === 'ar' ? 'الحساب خطوة بخطوة' : 'Step-by-step calculation',
    summaryEquation: sim.summary,
    steps: sim.steps.map((s) => ({ label: s.label[lang], formula: s.formula, substitution: s.substitution, result: s.result, tone: s.tone })),
  };
}
