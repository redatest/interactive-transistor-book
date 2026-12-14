// Cas pratique « Plaque à induction 2 kW » : convertisseur quasi-résonant à un seul IGBT (topologie la plus courante des
// plaques à un foyer). Le 230 V est redressé par un pont, filtré par une self et un petit condensateur de bus (5 µF : la
// tension de bus suit |sin|). La bobine plate (L, avec la casserole qui ramène une résistance R) est en parallèle avec un
// condensateur de résonance C_r ; l'IGBT relie le bas de la bobine à la masse.
//  • IGBT fermé pendant T_on : le courant de la bobine croît (L di/dt = V_bus).
//  • IGBT ouvert : L et C_r oscillent ; V_CE monte jusqu'à V_bus + √(V_bus² + (I·Z₀)²) puis redescend ; quand V_CE
//    revient à 0, la diode conduit et l'IGBT se referme sans pertes (commutation à tension nulle, ZVS).
// La puissance se règle par T_on (fixe sur toute l'alternance). Sous la puissance minimale continue, la commande passe
// en mode intermittent. Le microcontrôleur limite V_CE crête et surveille la température du radiateur.
// Simulation numérique cycle par cycle jusqu'au régime établi, pour plusieurs phases du secteur. Unités SI.
import { BiText, Lang } from '../types';
import { VoltageCalcReport } from './voltageCalculations';
import { ScopePlot } from './inductorPhysics';

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });
const f0 = (x: number) => x.toFixed(0);
const f1 = (x: number, d = 1) => x.toFixed(d);
const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));

export type InProbe = 'vce' | 'mains' | 'power' | 'pan';
export type InPan = 'iron' | 'steel' | 'alu' | 'none';
export type InFault = 'none' | 'igbt-short' | 'cap-weak' | 'ntc-open';
export type InMode = 'run' | 'burst' | 'vlimit' | 'nopan' | 'hot' | 'fuse' | 'sensor';

export const IN = {
  /** résistance cuivre de la bobine (Ω) */
  rCoil: 0.1,
  /** casseroles : inductance vue par l'IGBT (H) et résistance ramenée (Ω) */
  pans: {
    iron: { l: 85e-6, r: 6.5 },
    steel: { l: 90e-6, r: 4.5 },
    alu: { l: 60e-6, r: 0.35 },
    none: { l: 100e-6, r: 0.02 },
  } as Record<InPan, { l: number; r: number }>,
  crNom: 0.27e-6,
  /** perte de capacité du condensateur de résonance dégradé */
  capWeak: 0.6,
  tonMin: 5e-6,
  tonMax: 40e-6,
  /** consigne de V_CE crête du microcontrôleur et tenue de l'IGBT (V) */
  vceLim: 1100,
  vceMax: 1200,
  vceSat: 1.8,
  /** énergie de blocage par ampère coupé (J/A) */
  eOffPerA: 3e-5,
  /** pont redresseur : chute par diode (V) */
  vBridge: 1.0,
  /** nombre maximal d'oscillations d'une impulsion test avant de conclure « pas de casserole » */
  panCount: 12,
  rthJc: 0.4,
  rthSa: 0.3,
  /** arrêt si le radiateur dépasse (°C) */
  tSinkTrip: 95,
  fuse: 15,
  /** puissance minimale en régime continu (W) */
  pMinCont: 900,
  /** condensateur de bus + condensateur X2 du filtre secteur (F) */
  cFilter: 7e-6,
  burstPeriod: 2,
};

export interface InSimParams {
  chapterId: number;
  exampleId: string;
  pSet: number;
  vMains: number;
  /** condensateur de résonance (F) */
  cr: number;
  tAmb: number;
  pan: InPan;
  probe: InProbe;
  fault: InFault;
}

export function createDefaultInParams(o: Partial<InSimParams> = {}): InSimParams {
  return { chapterId: 1, exampleId: '', pSet: 2000, vMains: 230, cr: IN.crNom, tAmb: 30, pan: 'steel', probe: 'vce', fault: 'none', ...o };
}

/** Un cycle de découpage en régime établi pour une tension de bus donnée. */
interface Cycle {
  ton: number;
  toff: number;
  ipk: number;
  i0: number;
  vcePk: number;
  /** puissance dans R (W) */
  p: number;
  /** courant moyen tiré sur le bus (A) */
  iBus: number;
  /** V_CE à la remise en conduction (0 si ZVS) */
  vOn: number;
  /** traces d'un cycle : t (s), iL (A), vce (V) */
  tr?: { t: number[]; i: number[]; v: number[] };
}

function simCycle(vb: number, ton: number, l: number, r: number, c: number, trace = false): Cycle {
  const z0 = Math.sqrt(l / c);
  const w0 = 1 / Math.sqrt(l * c);
  const dt = 1 / w0 / 40;
  let i0 = 0;
  let out: Cycle = { ton, toff: 0, ipk: 0, i0: 0, vcePk: vb, p: 0, iBus: 0, vOn: 0 };
  for (let it = 0; it < 60; it++) {
    const tr = trace ? { t: [] as number[], i: [] as number[], v: [] as number[] } : undefined;
    // phase de conduction (V_L = V_bus) : solution exacte, intégrales de i et i²
    const tau = l / r;
    const iInf = vb / r;
    const a = i0 - iInf;
    const e = Math.exp(-ton / tau);
    const ipk = iInf + a * e;
    const intI = iInf * ton + a * tau * (1 - e);
    const intI2 = iInf * iInf * ton + 2 * iInf * a * tau * (1 - e) + a * a * (tau / 2) * (1 - e * e);
    if (tr) {
      for (let k = 0; k <= 20; k++) {
        const t = (ton * k) / 20;
        tr.t.push(t);
        tr.i.push(iInf + a * Math.exp(-t / tau));
        tr.v.push(0);
      }
    }
    // phase libre : L di/dt = vC − R i ; C dvC/dt = −i ; V_CE = V_bus − vC
    let i = ipk;
    let vc = vb;
    let t = 0;
    let e2 = 0;
    let vcePk = 0;
    let sawNeg = false;
    let done = false;
    const tLim = (4 * Math.PI) / w0;
    while (t < tLim) {
      const di1 = (vc - r * i) / l;
      const dv1 = -i / c;
      const im = i + di1 * dt * 0.5;
      const vm = vc + dv1 * dt * 0.5;
      const di2 = (vm - r * im) / l;
      const dv2 = -im / c;
      e2 += im * im * dt;
      i += di2 * dt;
      vc += dv2 * dt;
      t += dt;
      const vce = vb - vc;
      vcePk = Math.max(vcePk, vce);
      if (i < 0) sawNeg = true;
      if (tr && Math.round(t / dt) % 2 === 0) {
        tr.t.push(ton + t);
        tr.i.push(i);
        tr.v.push(Math.max(0, vce));
      }
      // V_CE revient à 0 : la diode conduit, remise en conduction sans pertes (ZVS)
      if (sawNeg && vc >= vb) {
        done = true;
        break;
      }
      // le courant repasse positif avant que V_CE ne revienne à 0 : creux de V_CE, commutation dure
      if (sawNeg && i >= 0) break;
    }
    const toff = t;
    const iNext = done ? i : Math.max(0, i);
    const vOn = done ? 0 : Math.max(0, vb - vc);
    const T = ton + toff;
    const p = (r * (intI2 + e2)) / T;
    out = { ton, toff, ipk, i0, vcePk: Math.max(vcePk, vb), p, iBus: intI / T, vOn, tr };
    if (Math.abs(iNext - i0) < 1e-3) break;
    i0 = iNext;
  }
  return out;
}

const PHASES = 8;

interface Avg {
  ton: number;
  p: number;
  pLoss: number;
  vcePk: number;
  fSw: number;
  ipk: number;
  iIn: number;
  hard: number;
}

/** Moyenne sur une demi-alternance du secteur, T_on constant. */
function average(vPk: number, ton: number, l: number, r: number, c: number): Avg {
  let p = 0;
  let pl = 0;
  let vce = 0;
  let fs = 0;
  let ipk = 0;
  let iIn2 = 0;
  let hard = 0;
  for (let k = 0; k < PHASES; k++) {
    const th = (Math.PI * (k + 0.5)) / PHASES;
    const vb = Math.max(5, vPk * Math.sin(th));
    const cy = simCycle(vb, ton, l, r, c);
    const f = 1 / (cy.ton + cy.toff);
    const iOnAvg = cy.iBus;
    const pIgbt = IN.vceSat * Math.max(0, iOnAvg) + IN.eOffPerA * cy.ipk * f + 0.5 * c * cy.vOn * cy.vOn * f;
    p += cy.p;
    pl += pIgbt;
    vce = Math.max(vce, cy.vcePk);
    fs += f;
    ipk = Math.max(ipk, cy.ipk);
    const iin = cy.iBus;
    iIn2 += iin * iin;
    hard = Math.max(hard, cy.vOn);
  }
  // crêtes : le cycle à la crête exacte du secteur (les phases échantillonnées ne l'atteignent pas)
  const top = simCycle(vPk, ton, l, r, c);
  vce = Math.max(vce, top.vcePk);
  ipk = Math.max(ipk, top.ipk);
  hard = Math.max(hard, top.vOn);
  const iIn = Math.sqrt(iIn2 / PHASES);
  return { ton, p: p / PHASES, pLoss: pl / PHASES, vcePk: vce, fSw: fs / PHASES, ipk, iIn, hard };
}

export interface InValues {
  l: number;
  r: number;
  cr: number;
  z0: number;
  f0: number;
  ton: number;
  fSw: number;
  /** puissance dans la casserole (moyenne) */
  pPan: number;
  pIn: number;
  pIgbt: number;
  pBridge: number;
  eta: number;
  vcePk: number;
  ipk: number;
  iIn: number;
  pf: number;
  /** puissance maximale atteignable sous la limite de V_CE */
  pMax: number;
  burstDuty: number;
  tj: number;
  tSink: number;
  /** nombre d'oscillations de l'impulsion test */
  nRing: number;
  vPk: number;
  hard: number;
}

export interface InWave {
  /** un cycle de découpage à la crête : t (µs), iL (A), vce (V) */
  tc: number[];
  ic: number[];
  vc: number[];
  /** secteur sur 20 ms : t (ms), V_bus, I_ligne */
  tm: number[];
  vm: number[];
  im: number[];
  /** courbe P(T_on) et V_CE crête */
  tonUs: number[];
  pTon: number[];
  vTon: number[];
  /** impulsion test : t (µs), i */
  tp: number[];
  ip: number[];
  ipNone: number[];
}

export interface InCard {
  label: BiText;
  value: string;
  tone: 'orange' | 'rose' | 'amber' | 'sky' | 'emerald' | 'indigo' | 'stone';
}

export interface InSimReadout {
  mode: InMode;
  running: boolean;
  v: InValues;
  cards: InCard[];
  status: BiText;
  warning?: BiText;
  plot: ScopePlot;
  wave: InWave;
}

function ringCount(l: number, r: number, c: number) {
  const alpha = r / (2 * l);
  const T0 = 2 * Math.PI * Math.sqrt(l * c);
  return Math.log(10) / (alpha * T0);
}

function testPulse(l: number, r: number, c: number, vb: number) {
  const tp: number[] = [];
  const ip: number[] = [];
  const alpha = r / (2 * l);
  const wd = Math.sqrt(Math.max(1, 1 / (l * c) - alpha * alpha));
  const i0 = (vb * 3e-6) / l;
  for (let k = 0; k <= 300; k++) {
    const t = (k / 300) * 300e-6;
    tp.push(t * 1e6);
    ip.push(i0 * Math.exp(-alpha * t) * Math.cos(wd * t));
  }
  return { tp, ip };
}

export function computeInSimulation(p: InSimParams): InSimReadout {
  const pan = IN.pans[p.pan];
  const l = pan.l;
  const r = pan.r + IN.rCoil;
  const cr = p.cr * (p.fault === 'cap-weak' ? IN.capWeak : 1);
  const z0 = Math.sqrt(l / cr);
  const fr0 = 1 / (2 * Math.PI * Math.sqrt(l * cr));
  const vPk = Math.SQRT2 * p.vMains - 2 * IN.vBridge;
  const nRing = ringCount(l, r, cr);

  // courbe P(T_on) à la tension du secteur
  const tonUs: number[] = [];
  const pTon: number[] = [];
  const vTon: number[] = [];
  const curve: Avg[] = [];
  for (let k = 0; k <= 12; k++) {
    const ton = IN.tonMin + ((IN.tonMax - IN.tonMin) * k) / 12;
    const a = average(vPk, ton, l, r, cr);
    curve.push(a);
    tonUs.push(ton * 1e6);
    pTon.push(a.p);
    vTon.push(a.vcePk);
  }
  // T_on maximal permis par la limite de V_CE
  let tonCap = IN.tonMax;
  for (let k = 1; k < curve.length; k++) {
    if (curve[k].vcePk > IN.vceLim) {
      const a = curve[k - 1];
      const b = curve[k];
      tonCap = a.vcePk >= IN.vceLim ? IN.tonMin : a.ton + ((IN.vceLim - a.vcePk) / (b.vcePk - a.vcePk)) * (b.ton - a.ton);
      break;
    }
  }
  const pAt = (ton: number) => average(vPk, ton, l, r, cr);
  const pMaxAvg = pAt(tonCap);
  const pMax = (pMaxAvg.p * pan.r) / r;
  const pMin = Math.max((pAt(IN.tonMin).p * pan.r) / r, IN.pMinCont);

  let mode: InMode = 'run';
  if (p.fault === 'igbt-short') mode = 'fuse';
  else if (p.fault === 'ntc-open') mode = 'sensor';
  else if (nRing > IN.panCount) mode = 'nopan';

  let op: Avg = pAt(IN.tonMin);
  let duty = 1;
  const bisect = (target: number) => {
    let lo = IN.tonMin;
    let hi = tonCap;
    for (let k = 0; k < 18; k++) {
      const m = (lo + hi) / 2;
      if (pAt(m).p < target) lo = m;
      else hi = m;
    }
    return pAt((lo + hi) / 2);
  };
  if (mode === 'run') {
    if (p.pSet > (pMax * pan.r) / r + 1) {
      op = pMaxAvg;
      mode = 'vlimit';
    } else if (p.pSet < pMin) {
      // mode intermittent : marche à P_min pendant une fraction de la période
      op = bisect((pMin * r) / pan.r);
      duty = clamp((p.pSet * r) / pan.r / op.p, 0, 1);
      mode = 'burst';
    } else op = bisect((p.pSet * r) / pan.r);
  }
  const running = mode === 'run' || mode === 'burst' || mode === 'vlimit';
  const pPan = running ? op.p * duty * (pan.r / r) : 0;
  const pCoil = running ? op.p * duty * (IN.rCoil / r) : 0;
  const pIgbt = running ? op.pLoss * duty : 0;
  const pBridge = running ? 2 * IN.vBridge * (op.iIn * 0.9) * duty : 0;
  const pIn = pPan + pCoil + pIgbt + pBridge + (running ? 6 : 2);
  const tSink = p.tAmb + pIgbt * IN.rthSa + (running ? 3 : 0);
  const tj = tSink + pIgbt * IN.rthJc;
  if (running && tSink > IN.tSinkTrip) mode = 'hot';
  // courant de ligne pendant les phases de marche : courant actif + courant capacitif du filtre (C_bus + X2)
  const pOn = running ? pIn / duty : 0;
  const iCap = p.vMains * 2 * Math.PI * 50 * IN.cFilter;
  const iInRms = running ? Math.hypot(pOn / p.vMains, iCap) : 0;
  const pf = running ? pOn / (p.vMains * iInRms) : 0;

  // traces
  const crest = simCycle(vPk, op.ton, l, r, cr, true);
  const tc = (crest.tr?.t ?? []).map((x) => x * 1e6);
  const T1 = (crest.ton + crest.toff) * 1e6;
  const tc2 = [...tc, ...tc.map((x) => x + T1)];
  const ic2 = [...(crest.tr?.i ?? []), ...(crest.tr?.i ?? [])];
  const vc2 = [...(crest.tr?.v ?? []), ...(crest.tr?.v ?? [])];
  const tm: number[] = [];
  const vm: number[] = [];
  const im: number[] = [];
  for (let k = 0; k <= 80; k++) {
    const t = (k / 80) * 0.02;
    const s = Math.sin(2 * Math.PI * 50 * t);
    tm.push(t * 1e3);
    vm.push(running || mode === 'nopan' ? Math.abs(vPk * s) : mode === 'fuse' ? 0 : Math.abs(vPk * s));
    im.push(running ? Math.SQRT2 * iInRms * s : 0);
  }
  const tpTest = testPulse(l, r, cr, vPk);
  const tpNone = testPulse(IN.pans.none.l, IN.pans.none.r + IN.rCoil, cr, vPk);
  const wave: InWave = {
    tc: running ? tc2 : [0, 1],
    ic: running ? ic2 : [0, 0],
    vc: running ? vc2 : [0, 0],
    tm,
    vm,
    im,
    tonUs,
    pTon,
    vTon,
    tp: tpTest.tp,
    ip: tpTest.ip,
    ipNone: tpNone.ip,
  };

  const v: InValues = {
    l,
    r,
    cr,
    z0,
    f0: fr0,
    ton: running ? op.ton : 0,
    fSw: running ? op.fSw : 0,
    pPan,
    pIn,
    pIgbt,
    pBridge,
    eta: running ? pPan / pIn : 0,
    vcePk: running ? op.vcePk : mode === 'fuse' ? 0 : vPk,
    ipk: running ? op.ipk : 0,
    iIn: iInRms,
    pf,
    pMax,
    burstDuty: duty,
    tj,
    tSink,
    nRing,
    vPk,
    hard: running ? op.hard : 0,
  };
  const { status, warning } = buildStatus(p, v, mode);
  return { mode, running: mode === 'run' || mode === 'burst' || mode === 'vlimit', v, cards: buildCards(p, v, mode), status, warning, plot: buildPlot(p, v, wave, mode), wave };
}

const fmtW = (w: number) => (w >= 1000 ? `${f1(w / 1000, 2)} kW` : `${f0(w)} W`);

function buildCards(p: InSimParams, v: InValues, mode: InMode): InCard[] {
  const on = mode === 'run' || mode === 'burst' || mode === 'vlimit';
  return [
    { label: bi('Puissance dans la casserole', 'القدرة في القِدر', 'Power into the pan'), value: on ? fmtW(v.pPan) : '0 W', tone: 'orange' },
    { label: bi('État', 'الحالة', 'State'), value: mode === 'run' ? 'ON' : mode === 'burst' ? `ON ${f0(v.burstDuty * 100)} %` : mode.toUpperCase(), tone: mode === 'run' ? 'emerald' : mode === 'burst' || mode === 'vlimit' ? 'amber' : 'rose' },
    { label: bi('T_on · fréquence', 'T_on · التردد', 'T_on · frequency'), value: on ? `${f1(v.ton * 1e6, 1)} µs · ${f1(v.fSw / 1e3, 1)} kHz` : '—', tone: 'sky' },
    { label: bi('V_CE crête', 'ذروة V_CE', 'Peak V_CE'), value: `${f0(v.vcePk)} V`, tone: v.vcePk > IN.vceLim ? 'rose' : v.vcePk > 950 ? 'amber' : 'indigo' },
    { label: bi('Courant bobine crête', 'ذروة تيار الوشيعة', 'Peak coil current'), value: on ? `${f0(v.ipk)} A` : '0 A', tone: 'amber' },
    { label: bi('Secteur', 'الشبكة', 'Mains'), value: on ? `${f1(v.iIn, 1)} A · PF ${f1(v.pf, 2)}` : '0 A', tone: 'sky' },
    { label: bi('IGBT', 'IGBT', 'IGBT'), value: on ? `${f0(v.pIgbt)} W · T_j ${f0(v.tj)} °C` : '—', tone: v.tj > 110 ? 'rose' : 'stone' },
    { label: bi('Rendement', 'المردود', 'Efficiency'), value: on ? `${f1(v.eta * 100, 1)} %` : '—', tone: 'emerald' },
  ];
}

const PAN_NAME: Record<InPan, BiText> = {
  iron: bi('fonte', 'حديد زهر', 'cast iron'),
  steel: bi('inox à fond magnétique', 'فولاذ مقاوم بقاع مغناطيسي', 'magnetic stainless steel'),
  alu: bi('aluminium', 'ألومنيوم', 'aluminium'),
  none: bi('aucune casserole', 'دون قِدر', 'no pan'),
};

function buildStatus(p: InSimParams, v: InValues, mode: InMode): { status: BiText; warning?: BiText } {
  const pn = PAN_NAME[p.pan];
  const st: Record<InMode, BiText> = {
    run: bi(
      `Foyer en marche : ${fmtW(v.pPan)} dans la casserole (${pn.fr}). L’IGBT conduit ${f1(v.ton * 1e6, 1)} µs, puis la bobine et C_r oscillent : V_CE monte à ${f0(v.vcePk)} V et revient à 0 avant la remise en conduction (ZVS). Fréquence moyenne ${f1(v.fSw / 1e3, 1)} kHz.`,
      `الموقد يعمل: ‏${fmtW(v.pPan)} في القِدر (${pn.ar}). يوصّل IGBT مدّة ${f1(v.ton * 1e6, 1)} µs ثم تتذبذب الوشيعة وC_r: يصعد V_CE إلى ${f0(v.vcePk)} V ويعود إلى 0 قبل إعادة التوصيل (ZVS). التردد المتوسّط ${f1(v.fSw / 1e3, 1)} kHz.`,
      `Hob running: ${fmtW(v.pPan)} into the pan (${pn.en}). The IGBT conducts for ${f1(v.ton * 1e6, 1)} µs, then the coil and C_r ring: V_CE rises to ${f0(v.vcePk)} V and returns to 0 before the next turn-on (ZVS). Average frequency ${f1(v.fSw / 1e3, 1)} kHz.`
    ),
    burst: bi(
      `Puissance demandée ${fmtW(p.pSet)} inférieure au minimum en continu : la plaque chauffe à ${fmtW(v.pPan / Math.max(1e-3, v.burstDuty))} pendant ${f0(v.burstDuty * 100)} % du temps (cycles de ${IN.burstPeriod} s). On entend le ventilateur et le léger « tic » des reprises.`,
      `القدرة المطلوبة ${fmtW(p.pSet)} أقلّ من الحدّ الأدنى المستمرّ: يسخن الموقد بـ ${fmtW(v.pPan / Math.max(1e-3, v.burstDuty))} خلال ${f0(v.burstDuty * 100)} % من الزمن (دورات ${IN.burstPeriod} s). نسمع المروحة و«النقرة» الخفيفة عند كلّ استئناف.`,
      `Requested power ${fmtW(p.pSet)} is below the continuous minimum: the hob heats at ${fmtW(v.pPan / Math.max(1e-3, v.burstDuty))} for ${f0(v.burstDuty * 100)} % of the time (${IN.burstPeriod} s cycles). You hear the fan and a faint “tick” at each restart.`
    ),
    vlimit: bi(
      `Limite de V_CE : pour délivrer ${fmtW(p.pSet)}, V_CE dépasserait ${IN.vceLim} V. Le microcontrôleur plafonne T_on à ${f1(v.ton * 1e6, 1)} µs : ${fmtW(v.pPan)} seulement.`,
      `حدّ V_CE: لتقديم ${fmtW(p.pSet)} سيتجاوز V_CE ‏${IN.vceLim} V. يحدّ المتحكّم T_on عند ${f1(v.ton * 1e6, 1)} µs: ‏${fmtW(v.pPan)} فقط.`,
      `V_CE limit: delivering ${fmtW(p.pSet)} would push V_CE above ${IN.vceLim} V. The microcontroller caps T_on at ${f1(v.ton * 1e6, 1)} µs: only ${fmtW(v.pPan)}.`
    ),
    nopan: bi(
      `Pas de casserole compatible (${pn.fr}) : l’impulsion test oscille ${f0(v.nRing)} fois avant de s’éteindre (seuil ${IN.panCount}). Presque rien n’absorbe l’énergie : la plaque refuse de chauffer et clignote.`,
      `لا قِدر متوافقاً (${pn.ar}): تتذبذب نبضة الاختبار ${f0(v.nRing)} مرّة قبل أن تخمد (العتبة ${IN.panCount}). لا شيء تقريباً يمتصّ الطاقة: يرفض الموقد التسخين ويومض.`,
      `No compatible pan (${pn.en}): the test pulse rings ${f0(v.nRing)} times before dying out (threshold ${IN.panCount}). Almost nothing absorbs the energy: the hob refuses to heat and blinks.`
    ),
    hot: bi(
      `Surchauffe : le radiateur atteint ${f0(v.tSink)} °C > ${IN.tSinkTrip} °C (IGBT ${f0(v.pIgbt)} W, T_j ${f0(v.tj)} °C). La plaque s’arrête et le ventilateur continue de tourner.`,
      `ارتفاع الحرارة: يبلغ المبدّد ${f0(v.tSink)} °C > ${IN.tSinkTrip} °C ‏(IGBT ‏${f0(v.pIgbt)} W، T_j ‏${f0(v.tj)} °C). يتوقّف الموقد وتواصل المروحة الدوران.`,
      `Overheating: the heatsink reaches ${f0(v.tSink)} °C > ${IN.tSinkTrip} °C (IGBT ${f0(v.pIgbt)} W, T_j ${f0(v.tj)} °C). The hob stops and the fan keeps running.`
    ),
    fuse: bi(
      `Fusible ${IN.fuse} A grillé dès la mise sous tension : l’IGBT est en court-circuit collecteur-émetteur, le bus de ${f0(v.vPk)} V se décharge directement à travers la bobine.`,
      `المصهر ${IN.fuse} A محترق منذ التشغيل: IGBT في قصر بين المجمّع والباعث، ويُفرَّغ الناقل ${f0(v.vPk)} V مباشرة عبر الوشيعة.`,
      `${IN.fuse} A fuse blown at power-up: the IGBT is shorted collector-emitter, the ${f0(v.vPk)} V bus discharges straight through the coil.`
    ),
    sensor: bi(
      'Capteur de température du radiateur coupé : le microcontrôleur lit une valeur hors plage, affiche un code d’erreur et refuse de démarrer.',
      'حسّاس حرارة المبدّد مقطوع: يقرأ المتحكّم قيمة خارج المجال ويعرض رمز خطأ ويرفض التشغيل.',
      'Heatsink temperature sensor open: the microcontroller reads an out-of-range value, shows an error code and refuses to start.'
    ),
  };
  const warns: BiText[] = [];
  if (p.fault === 'igbt-short')
    warns.push(bi('Après remplacement de l’IGBT, contrôler le pont redresseur et le condensateur de résonance, et tester avec une ampoule en série avant de remettre le fusible.', 'بعد استبدال IGBT افحصوا قنطرة التقويم ومكثّف الرنين، واختبروا بمصباح على التسلسل قبل إعادة المصهر.', 'After replacing the IGBT, check the bridge rectifier and the resonant capacitor, and test with a series lamp before refitting the fuse.'));
  if (p.fault === 'cap-weak')
    warns.push(
      bi(
        `Condensateur de résonance dégradé : ${f0(v.cr * 1e9)} nF au lieu de ${f0(p.cr * 1e9)} nF. Z₀ passe à ${f1(v.z0, 1)} Ω : V_CE monte plus vite et la commande doit réduire T_on (puissance max ${fmtW(v.pMax)}). Symptôme : chauffe faible et sifflement aigu.`,
        `مكثّف الرنين متدهور: ‏${f0(v.cr * 1e9)} nF بدل ${f0(p.cr * 1e9)} nF. يصير Z₀ ‏${f1(v.z0, 1)} Ω: يصعد V_CE أسرع ويجب على التحكّم تقليص T_on (أقصى قدرة ${fmtW(v.pMax)}). العرض: تسخين ضعيف وصفير حادّ.`,
        `Degraded resonant capacitor: ${f0(v.cr * 1e9)} nF instead of ${f0(p.cr * 1e9)} nF. Z₀ rises to ${f1(v.z0, 1)} Ω: V_CE climbs faster and the control must cut T_on (max power ${fmtW(v.pMax)}). Symptom: weak heating and a high-pitched whine.`
      )
    );
  if (v.hard > 20 && mode !== 'fuse')
    warns.push(bi(`V_CE ne revient pas à 0 (${f0(v.hard)} V à la remise en conduction) : commutation dure, pertes accrues dans l’IGBT.`, `لا يعود V_CE إلى 0 ‏(${f0(v.hard)} V عند إعادة التوصيل): تبديل قاسٍ وضياعات أكبر في IGBT.`, `V_CE does not return to 0 (${f0(v.hard)} V at turn-on): hard switching, higher IGBT losses.`));
  const warning = warns.length ? { fr: warns.map((x) => x.fr).join(' '), ar: warns.map((x) => x.ar).join(' '), en: warns.map((x) => x.en).join(' ') } : undefined;
  return { status: st[mode], warning };
}

function buildPlot(p: InSimParams, v: InValues, W: InWave, mode: InMode): ScopePlot {
  const zip = (xs: number[], ys: number[]) => xs.map((x, k) => [x, ys[k]] as [number, number]);
  if (p.probe === 'mains')
    return {
      title: bi('Côté secteur : tension de bus redressée et courant de ligne (20 ms)', 'جهة الشبكة: جهد الناقل المقوَّم وتيار الخطّ (20 ms)', 'Mains side: rectified bus voltage and line current (20 ms)'),
      xLabel: bi('Temps', 'الزمن', 'Time'),
      xUnit: 'ms',
      traces: [
        { label: 'V_bus', color: '#0ea5e9', unit: 'V', points: zip(W.tm, W.vm) },
        { label: 'I_ligne', color: '#f59e0b', unit: 'A', points: zip(W.tm, W.im) },
      ],
    };
  if (p.probe === 'power')
    return {
      title: bi('Puissance et V_CE crête selon le temps de conduction T_on', 'القدرة وذروة V_CE بدلالة زمن التوصيل T_on', 'Power and peak V_CE versus on-time T_on'),
      xLabel: bi('T_on', 'T_on', 'T_on'),
      xUnit: 'µs',
      traces: [
        { label: 'P', color: '#f97316', unit: 'W', points: zip(W.tonUs, W.pTon) },
        { label: 'V_CE', color: '#8b5cf6', unit: 'V', points: zip(W.tonUs, W.vTon), dashed: true },
        { label: 'V_lim', color: '#e11d48', unit: 'V', points: [[W.tonUs[0], IN.vceLim], [W.tonUs[W.tonUs.length - 1], IN.vceLim]], dashed: true },
      ],
      markerX: v.ton > 0 ? v.ton * 1e6 : undefined,
    };
  if (p.probe === 'pan')
    return {
      title: bi(`Impulsion test de détection : ${PAN_NAME[p.pan].fr} (plein) et sans casserole (pointillé)`, `نبضة اختبار الكشف: ${PAN_NAME[p.pan].ar} (متّصل) ودون قِدر (متقطّع)`, `Pan-detection test pulse: ${PAN_NAME[p.pan].en} (solid) and no pan (dashed)`),
      xLabel: bi('Temps', 'الزمن', 'Time'),
      xUnit: 'µs',
      traces: [
        { label: 'i_L', color: '#f97316', unit: 'A', points: zip(W.tp, W.ip) },
        { label: 'i_L (∅)', color: '#94a3b8', unit: 'A', points: zip(W.tp, W.ipNone), dashed: true },
      ],
    };
  return {
    title: bi(mode === 'run' || mode === 'burst' || mode === 'vlimit' ? 'Deux cycles à la crête du secteur : V_CE de l’IGBT et courant de la bobine' : 'IGBT à l’arrêt', 'دورتان عند ذروة الشبكة: V_CE لـ IGBT وتيار الوشيعة', 'Two cycles at the mains crest: IGBT V_CE and coil current'),
    xLabel: bi('Temps', 'الزمن', 'Time'),
    xUnit: 'µs',
    traces: [
      { label: 'V_CE', color: '#8b5cf6', unit: 'V', points: zip(W.tc, W.vc) },
      { label: 'i_L', color: '#f97316', unit: 'A', points: zip(W.tc, W.ic) },
    ],
  };
}

export function buildInReport(p: InSimParams, sim: InSimReadout, lang: Lang): VoltageCalcReport {
  const v = sim.v;
  const L = (fr: string, ar: string, en: string) => ({ fr, ar, en })[lang];
  return {
    headerTitle: L('Calculs : plaque à induction', 'الحسابات: موقد الحثّ', 'Calculations: induction hob'),
    summaryEquation: `${f0(p.vMains)} V · ${PAN_NAME[p.pan][lang]} · C_r ${f0(v.cr * 1e9)} nF · P ${fmtW(p.pSet)}`,
    steps: [
      { label: L('Bus redressé (crête)', 'الناقل المقوَّم (الذروة)', 'Rectified bus (peak)'), formula: 'V = √2·V_eff − 2V_D', substitution: `1,414 × ${f0(p.vMains)} − 2`, result: `${f0(v.vPk)} V`, tone: 'sky' },
      { label: L('Fréquence de résonance', 'تردد الرنين', 'Resonant frequency'), formula: 'f₀ = 1 / 2π√(L·C_r)', substitution: `L ${f0(v.l * 1e6)} µH, C_r ${f0(v.cr * 1e9)} nF`, result: `${f1(v.f0 / 1e3, 1)} kHz`, tone: 'amber' },
      { label: L('Impédance caractéristique', 'الممانعة المميّزة', 'Characteristic impedance'), formula: 'Z₀ = √(L / C_r)', substitution: `√(${f0(v.l * 1e6)} µH / ${f0(v.cr * 1e9)} nF)`, result: `${f1(v.z0, 1)} Ω`, tone: 'amber' },
      { label: L('Courant crête en fin de T_on', 'ذروة التيار في نهاية T_on', 'Peak current at end of T_on'), formula: 'I ≈ I₀ + V·T_on / L', substitution: `${f0(v.vPk)} V × ${f1(v.ton * 1e6, 1)} µs / ${f0(v.l * 1e6)} µH`, result: `${f0(v.ipk)} A`, tone: 'rose' },
      { label: L('V_CE crête', 'ذروة V_CE', 'Peak V_CE'), formula: 'V_CE ≈ V + √(V² + (I·Z₀)²)', substitution: `${f0(v.vPk)} + √(${f0(v.vPk)}² + (${f0(v.ipk)} × ${f1(v.z0, 1)})²)`, result: `${f0(v.vPk + Math.sqrt(v.vPk ** 2 + (v.ipk * v.z0) ** 2))} V (sim. ${f0(v.vcePk)} V)`, tone: 'rose' },
      { label: L('Bilan', 'الحصيلة', 'Balance'), formula: 'η = P_casserole / P_secteur', substitution: `${f0(v.pPan)} / ${f0(v.pIn)} W`, result: sim.running ? `${f1(v.eta * 100, 1)} %` : '—', tone: 'emerald' },
    ],
  };
}
