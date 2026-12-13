// Cas pratique « Alimentation à découpage » : flyback auto-oscillant (RCC, Ringing Choke Converter).
// Modèle quasi statique moyenné sur un cycle de découpage, en conduction critique (BCM) :
//   P_in = ½·L_p·I_p²·f  ·  t_on = L_p·I_p / V_in  ·  t_off = L_p·I_p / V_OR  ·  f = 1 / (t_on + t_off + t_q)
// Valeurs de composants typiques d'un petit bloc 5 V / 12 V (≈ 10 W). Unités SI.
import { BiText, Lang } from '../types';
import { VoltageCalcReport } from './voltageCalculations';
import { fmtA, fmtHz, fmtV, fmtW, ScopePlot, ScopeTrace } from './inductorPhysics';

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

// ---------------------------------------------------------------------------
// Constantes du montage
// ---------------------------------------------------------------------------
export const SMPS = {
  mainsF: 50,
  vfBridge: 0.9, // 1N4007, deux diodes en série à chaque alternance
  lp: 4e-3, // inductance primaire de TR1
  llk: 100e-6, // inductance de fuite (2,5 % de L_p, typique d'un petit RCC)
  cNode: 47e-12, // capacité du nœud collecteur (T2 + enroulement)
  n2: 15, // N_p / N_s2 (sortie régulée OUT_2)
  n1: 6, // N_p / N_s1 (sortie OUT_1)
  vf2: 0.45, // D8 Schottky SR360
  vf1: 0.9, // D7 rapide FR107
  rw2: 0.05, // résistance ramenée de l'enroulement OUT_2
  rw1: 1.5, // résistance ramenée de l'enroulement OUT_1
  ipMax: 0.45, // limite naturelle du RCC : I_C max = β·I_B (désaturation de T2)
  fMax: 130e3, // au-delà : fonctionnement par salves
  r5: 100e3, // résistance du snubber RCD
  vceMax: 700, // MJE13003 : V_CEV
  vceSat: 0.5,
  tOverlap: 50e-9, // recouvrement effectif à l'ouverture (C4 ralentit le front)
  pFixed: 0.25, // R3/R4, TL431, LED, diviseur
  vref: 2.495, // TL431
  r9: 10e3,
  vMinReg: 4.0, // en dessous, TL431 + LED ne peuvent plus réguler
  c7: 1000e-6,
  esrGood: 0.04,
  esrBad: 1.5,
  c7Rating: 16,
  c6Rating: 25,
  c2Rating: 400,
};

export type SmpsProbe = 'ac' | 'rect' | 'dc' | 'sw' | 'pri' | 'sec' | 'out' | 'fb';
export type SmpsFault = 'none' | 'r3-open' | 'c2-dry' | 'snubber-open' | 'd8-short' | 'c7-esr' | 'opto-open' | 'c5-open';
export type SmpsMode = 'off' | 'regulated' | 'burst' | 'overload' | 'runaway' | 'hiccup' | 'broken';

export interface SmpsSimParams {
  chapterId: number;
  exampleId: string;
  /** Tension secteur efficace (V). */
  vac: number;
  /** Capacité de C2 (F). */
  c2: number;
  /** Ajustable R8 (Ω), bas du diviseur R9/R8. */
  r8: number;
  /** Courant tiré sur OUT_2 (A). */
  i2: number;
  /** Courant tiré sur OUT_1 (A). */
  i1: number;
  probe: SmpsProbe;
  fault: SmpsFault;
}

export const createDefaultSmpsParams = (o: Partial<SmpsSimParams> = {}): SmpsSimParams => ({
  chapterId: 1,
  exampleId: '',
  vac: 230,
  c2: 22e-6,
  r8: 10e3,
  i2: 1,
  i1: 0.1,
  probe: 'sw',
  fault: 'none',
  ...o,
});

export interface SmpsCard {
  label: BiText;
  value: string;
  tone: 'orange' | 'rose' | 'amber' | 'sky' | 'emerald' | 'indigo' | 'stone';
}

export interface SmpsValues {
  vpk: number;
  vbus: number;
  vbusMin: number;
  ripBus: number;
  pin: number;
  pout: number;
  eta: number;
  vset: number;
  v2: number;
  v1: number;
  vor: number;
  ip: number;
  f: number;
  ton: number;
  toff: number;
  tq: number;
  duty: number;
  vclamp: number;
  vcePk: number;
  isPk2: number;
  ripOut: number;
  iLed: number;
  pSnub: number;
  pT2: number;
  pDiodes: number;
  /** 0..1 : charge relative de T2 (I_p / I_p,max). */
  stress: number;
}

export interface SmpsSimReadout {
  mode: SmpsMode;
  v: SmpsValues;
  cards: SmpsCard[];
  status: BiText;
  warning?: BiText;
  plot: ScopePlot;
  /** 0..1 activité de découpage (animation). */
  flow: number;
}

// ---------------------------------------------------------------------------
// Formules réutilisables
// ---------------------------------------------------------------------------
export const vOutSet = (r8: number, r9 = SMPS.r9) => SMPS.vref * (1 + r9 / r8);
export const peakFromRms = (vac: number) => vac * Math.SQRT2;
/** Ondulation du réservoir (double alternance) : ΔV ≈ I / (2·f·C). */
export const busRipple = (i: number, c: number, f = SMPS.mainsF) => i / (2 * f * c);
/** Temps d'attente de la vallée (demi-période de résonance L_p·C). */
export const valleyTime = () => (Math.PI * Math.sqrt(SMPS.lp * SMPS.cNode)) / 2;
/** Courant crête primaire en conduction critique pour une puissance d'entrée donnée. */
export function peakCurrent(pin: number, vin: number, vor: number, lp = SMPS.lp, tq = valleyTime()) {
  const k = 1 / vin + 1 / vor;
  const b = pin * lp * k;
  return (b + Math.sqrt(b * b + 2 * lp * pin * tq)) / lp;
}
/** Puissance transférable au courant crête maximal (limite naturelle du RCC). */
export function maxPower(vin: number, vor: number, ip = SMPS.ipMax, lp = SMPS.lp, tq = valleyTime()) {
  const t = lp * ip * (1 / vin + 1 / vor) + tq;
  return (0.5 * lp * ip * ip) / t;
}
/** Tension de clamp RCD au-dessus du rail : V_c² / R5 = ½·L_lk·I_p²·f · V_c / (V_c − V_OR). */
export function clampVoltage(ip: number, f: number, vor: number, r5 = SMPS.r5, llk = SMPS.llk) {
  const e = 0.5 * llk * ip * ip * f;
  // V_c·(V_c − V_OR) = R5·E  →  racine positive
  return vor / 2 + Math.sqrt((vor * vor) / 4 + r5 * e);
}

// ---------------------------------------------------------------------------
// Simulation
// ---------------------------------------------------------------------------
const ZERO: SmpsValues = {
  vpk: 0, vbus: 0, vbusMin: 0, ripBus: 0, pin: 0, pout: 0, eta: 0, vset: 0, v2: 0, v1: 0, vor: 0, ip: 0, f: 0, ton: 0, toff: 0, tq: 0,
  duty: 0, vclamp: 0, vcePk: 0, isPk2: 0, ripOut: 0, iLed: 0, pSnub: 0, pT2: 0, pDiodes: 0, stress: 0,
};

/** OUT_1 suit OUT_2 par le rapport de spires (régulation croisée). */
export const crossOut1 = (v2: number, i2: number, i1: number) =>
  Math.max(0, (v2 + SMPS.vf2 + SMPS.rw2 * i2) * (SMPS.n2 / SMPS.n1) - SMPS.vf1 - SMPS.rw1 * i1);

interface Op {
  pin: number;
  ip: number;
  f: number;
  ton: number;
  toff: number;
  tq: number;
  vclamp: number;
  pSnub: number;
  pT2: number;
  pDiodes: number;
}

function operatingPoint(pout: number, vin: number, vor: number, i1: number, i2: number, snubber: boolean): Op {
  const tq = valleyTime();
  const pDiodes = SMPS.vf2 * i2 + SMPS.vf1 * i1 + SMPS.rw2 * i2 * i2 + SMPS.rw1 * i1 * i1;
  let pin = pout + SMPS.pFixed + pDiodes + 0.04 * pout;
  let op: Op = { pin, ip: 0, f: 0, ton: 0, toff: 0, tq, vclamp: 0, pSnub: 0, pT2: 0, pDiodes };
  for (let k = 0; k < 6; k++) {
    const ip = peakCurrent(pin, vin, vor);
    const ton = (SMPS.lp * ip) / vin;
    const toff = (SMPS.lp * ip) / vor;
    const f = 1 / (ton + toff + tq);
    const vclamp = snubber ? clampVoltage(ip, f, vor) : 0;
    const pSnub = snubber ? (vclamp * vclamp) / SMPS.r5 : 0.5 * SMPS.llk * ip * ip * f; // sans snubber : dissipé en avalanche dans T2
    const irms = ip * Math.sqrt(ton * f / 3);
    const pT2 = SMPS.vceSat * irms + 0.5 * (vin + (snubber ? vclamp : vor)) * ip * SMPS.tOverlap * f;
    pin = pout + SMPS.pFixed + pDiodes + 0.04 * pout + pSnub + pT2;
    op = { pin, ip, f, ton, toff, tq, vclamp, pSnub, pT2, pDiodes };
  }
  return op;
}

export function computeSmpsSimulation(p: SmpsSimParams): SmpsSimReadout {
  const fault = p.fault;
  const vpk = Math.max(0, peakFromRms(p.vac) - 2 * SMPS.vfBridge);
  const c2 = fault === 'c2-dry' ? p.c2 * 0.08 : p.c2;
  const vset = vOutSet(p.r8);
  const vreg = Math.max(SMPS.vMinReg, vset);
  const snubber = fault !== 'snubber-open';
  const esr = fault === 'c7-esr' ? SMPS.esrBad : SMPS.esrGood;
  let mode: SmpsMode = 'regulated';
  let v: SmpsValues = { ...ZERO, vpk, vset };

  if (fault === 'r3-open') {
    mode = 'off';
    v = { ...v, vbus: vpk, vbusMin: vpk };
  } else if (fault === 'd8-short') {
    // Court-circuit de l'enroulement OUT_2 pendant t_on : T2 désature à chaque essai, la sortie reste à zéro.
    mode = 'hiccup';
    const pin = 0.6;
    const rip = busRipple(pin / vpk, c2);
    v = { ...v, vbus: vpk - rip / 2, vbusMin: vpk - rip, ripBus: rip, pin, ip: SMPS.ipMax, stress: 1, f: 0, v2: 0.05, v1: 0.1 };
  } else {
    // 1) Point de fonctionnement demandé
    let v2 = vreg;
    let v1 = crossOut1(v2, p.i2, p.i1);
    const outPower = (a: number, b: number) => a * (p.i2 + a / (SMPS.r9 + p.r8)) + b * p.i1;
    let pout = outPower(v2, v1);
    // Le rail moyen dépend de la charge : 3 itérations
    let vbus = vpk;
    let vmin = vpk;
    let rip = 0;
    let op = operatingPoint(pout, vbus, SMPS.n2 * (v2 + SMPS.vf2), p.i1, p.i2, snubber);
    for (let k = 0; k < 4; k++) {
      rip = Math.min(vpk * 0.95, busRipple(op.pin / Math.max(vbus, 1), c2));
      vbus = vpk - rip / 2;
      vmin = vpk - rip;
      op = operatingPoint(pout, vbus, SMPS.n2 * (v2 + SMPS.vf2), p.i1, p.i2, snubber);
    }
    let vor = SMPS.n2 * (v2 + SMPS.vf2);
    const pmax = maxPower(vbus, vor);

    if (fault === 'opto-open') {
      // Plus de frein : T2 va toujours jusqu'à I_p,max. La sortie monte jusqu'à ce que la charge absorbe P_max.
      mode = 'runaway';
      let lo = vreg;
      let hi = vreg * 6;
      for (let k = 0; k < 40; k++) {
        const mid = (lo + hi) / 2;
        const b = crossOut1(mid, p.i2, p.i1);
        const o = operatingPoint(outPower(mid, b) + 0.02 * mid * mid, vbus, SMPS.n2 * (mid + SMPS.vf2), p.i1, p.i2, snubber);
        if (o.pin < maxPower(vbus, SMPS.n2 * (mid + SMPS.vf2))) lo = mid;
        else hi = mid;
      }
      v2 = Math.min(lo, 3.2 * vreg);
      v1 = crossOut1(v2, p.i2, p.i1);
      vor = SMPS.n2 * (v2 + SMPS.vf2);
      pout = outPower(v2, v1);
      op = operatingPoint(pout + 0.02 * v2 * v2, vbus, vor, p.i1, p.i2, snubber);
    } else if (op.pin > pmax) {
      // Surcharge : la puissance plafonne, les sorties (charges à courant constant) s'effondrent.
      mode = 'overload';
      // Charges vues comme des résistances équivalentes : P_out ∝ V², le point d'équilibre existe toujours.
      const v1n = crossOut1(vreg, p.i2, p.i1);
      const pR = (a: number) => {
        const k = a / vreg;
        const b = crossOut1(a, p.i2 * k, p.i1 * k);
        return { b, pw: a * p.i2 * k + b * p.i1 * (b / Math.max(v1n, 1e-3)) };
      };
      let lo = 0;
      let hi = v2;
      for (let k = 0; k < 40; k++) {
        const mid = (lo + hi) / 2;
        const vorM = Math.max(SMPS.n2 * (mid + SMPS.vf2), 5);
        const o = operatingPoint(pR(mid).pw, vbus, vorM, p.i1, p.i2, snubber);
        if (o.pin < maxPower(vbus, vorM)) lo = mid;
        else hi = mid;
      }
      v2 = lo;
      v1 = pR(lo).b;
      vor = Math.max(SMPS.n2 * (v2 + SMPS.vf2), 5);
      pout = pR(lo).pw;
      op = operatingPoint(pout, vbus, vor, p.i1 * (v2 / vreg), p.i2 * (v2 / vreg), snubber);
    } else if (op.f > SMPS.fMax) {
      mode = 'burst';
    }

    if (mode === 'overload' || mode === 'runaway') {
      rip = Math.min(vpk * 0.95, busRipple(op.pin / Math.max(vbus, 1), c2));
      vbus = vpk - rip / 2;
      vmin = vpk - rip;
    }
    const fEff = Math.min(op.f, SMPS.fMax);
    const duty = op.ton * op.f;
    const isPk2 = (2 * p.i2) / Math.max(0.05, op.toff * op.f);
    const ripOut = isPk2 * esr + (p.i2 * op.ton) / SMPS.c7;
    const vspike = snubber ? op.vclamp : op.ip * Math.sqrt(SMPS.llk / SMPS.cNode) + vor;
    const vcePk = vbus + vspike;
    const brokenNow = !snubber && vcePk > SMPS.vceMax;
    // Courant LED de l'optocoupleur : maximal à vide (on freine beaucoup), minimal à pleine charge.
    const iLed = mode === 'regulated' || mode === 'burst' ? Math.max(0.15e-3, 3e-3 * (1 - op.pin / pmax)) : 0;
    if (brokenNow) mode = 'broken';
    v = {
      vpk,
      vbus: brokenNow ? vpk : vbus,
      vbusMin: brokenNow ? vpk : vmin,
      ripBus: brokenNow ? 0 : rip,
      pin: brokenNow ? 0 : op.pin,
      pout: brokenNow ? 0 : pout,
      eta: brokenNow || op.pin <= 0 ? 0 : pout / op.pin,
      vset,
      v2: brokenNow ? 0 : v2,
      v1: brokenNow ? 0 : v1,
      vor,
      ip: op.ip,
      f: fEff,
      ton: op.ton,
      toff: op.toff,
      tq: op.tq,
      duty,
      vclamp: op.vclamp,
      vcePk,
      isPk2,
      ripOut,
      iLed,
      pSnub: op.pSnub,
      pT2: op.pT2,
      pDiodes: op.pDiodes,
      stress: Math.min(1.2, op.ip / SMPS.ipMax),
    };
  }

  const cards = buildCards(v, mode);
  const { status, warning } = describe(p, v, mode);
  return { mode, v, cards, status, warning, plot: buildPlot(p, v, mode, c2, esr), flow: mode === 'off' || mode === 'broken' ? 0 : mode === 'hiccup' ? 0.15 : Math.min(1, 0.3 + v.pin / 15) };
}

// ---------------------------------------------------------------------------
// Cartes et textes
// ---------------------------------------------------------------------------
const f1 = (x: number, d = 1) => (Math.abs(x) < 1e-12 ? '0' : x.toFixed(d));
export const fmtKHz = (f: number) => (f >= 1e3 ? `${f1(f / 1e3, f >= 1e5 ? 0 : 1)} kHz` : fmtHz(f));

function buildCards(v: SmpsValues, mode: SmpsMode): SmpsCard[] {
  const dead = mode === 'off' || mode === 'broken';
  return [
    { label: bi('Rail HV (C2)', 'خط الجهد العالي (C2)', 'HV rail (C2)'), value: `${f1(v.vbus, 0)} V`, tone: 'rose' },
    { label: bi('Ondulation du rail', 'تموّج الخط', 'Rail ripple'), value: `${f1(v.ripBus, 1)} V`, tone: 'amber' },
    { label: bi('Fréquence de découpage', 'تردد التقطيع', 'Switching frequency'), value: dead || mode === 'hiccup' ? '—' : `${mode === 'burst' ? '≤ ' : ''}${fmtKHz(v.f)}`, tone: 'orange' },
    { label: bi('Courant crête I_p', 'التيار الأقصى I_p', 'Peak current I_p'), value: dead ? '0 A' : fmtA(v.ip), tone: v.stress >= 0.99 ? 'rose' : 'orange' },
    { label: bi('OUT_2 (régulée)', 'OUT_2 (منظَّمة)', 'OUT_2 (regulated)'), value: `${f1(v.v2, 2)} V`, tone: 'sky' },
    { label: bi('OUT_1', 'OUT_1', 'OUT_1'), value: `${f1(v.v1, 2)} V`, tone: 'indigo' },
    { label: bi('V_CE crête de T2', 'V_CE القصوى لـ T2', 'T2 peak V_CE'), value: dead && mode === 'off' ? `${f1(v.vbus, 0)} V` : `${f1(v.vcePk, 0)} V`, tone: v.vcePk > SMPS.vceMax ? 'rose' : 'amber' },
    { label: bi('Rendement η', 'المردود η', 'Efficiency η'), value: v.pin > 0 && v.pout > 0 ? `${f1(v.eta * 100, 0)} %` : '—', tone: 'emerald' },
  ];
}

function describe(p: SmpsSimParams, v: SmpsValues, mode: SmpsMode): { status: BiText; warning?: BiText } {
  const vb = f1(v.vbus, 0);
  const safety = bi(
    `Attention : C2 reste chargé à ≈ ${vb} V même débranché. Décharger avant toute intervention.`,
    `تحذير: يبقى C2 مشحوناً بنحو ${vb} V حتى بعد الفصل. فرّغه قبل أي تدخّل.`,
    `Warning: C2 stays charged at ≈ ${vb} V even when unplugged. Discharge it before any work.`
  );
  switch (mode) {
    case 'off':
      return {
        status: bi(
          'R3/R4 coupée : T2 ne reçoit jamais son courant de démarrage. Rien n’oscille, les sorties restent à 0 V… mais le rail HV est bien là.',
          'R3/R4 مقطوعة: لا يتلقّى T2 أبداً تيار الإقلاع. لا شيء يهتزّ، والمخارج تبقى عند 0 V… لكن خط الجهد العالي موجود فعلاً.',
          'R3/R4 open: T2 never gets its start-up current. Nothing oscillates, the outputs stay at 0 V… but the HV rail is there.'
        ),
        warning: safety,
      };
    case 'hiccup':
      return {
        status: bi(
          'D8 en court-circuit : le secondaire est court-circuité pendant t_on, T2 désature aussitôt. L’alimentation redémarre en boucle : le « tic-tic » typique.',
          'D8 في قصر: الثانوي مقصور أثناء t_on فيخرج T2 من التشبّع فوراً. تعيد التغذية الإقلاع باستمرار: «تك-تك» المعروف.',
          'D8 shorted: the secondary is shorted during t_on, T2 desaturates at once. The supply restarts over and over: the typical “tick-tick”.'
        ),
        warning: bi('Ne pas insister : T2 chauffe à chaque tentative. Testez D8 en mode diode (≈ 0,2–0,45 V en direct, OL en inverse).', 'لا تُلحّ: يسخن T2 في كل محاولة. اختبر D8 بوضع الصمام (≈ 0.2–0.45 V أمامياً، OL عكسياً).', 'Do not insist: T2 heats at every attempt. Test D8 in diode mode (≈ 0.2–0.45 V forward, OL reverse).'),
      };
    case 'broken':
      return {
        status: bi(
          `Sans snubber, le pic dû à la fuite atteint ${f1(v.vcePk, 0)} V > ${SMPS.vceMax} V : T2 claque, F1 fond. Le rail reste chargé.`,
          `دون snubber تبلغ ذروة التسرّب ${f1(v.vcePk, 0)} V > ${SMPS.vceMax} V: ينهار T2 ويحترق F1. ويبقى الخط مشحوناً.`,
          `Without snubber, the leakage spike reaches ${f1(v.vcePk, 0)} V > ${SMPS.vceMax} V: T2 fails, F1 blows. The rail stays charged.`
        ),
        warning: safety,
      };
    case 'runaway':
      return {
        status: bi(
          `Optocoupleur coupé : T1 ne freine plus, T2 va toujours jusqu’à I_p,max. OUT_2 grimpe à ${f1(v.v2, 1)} V au lieu de ${f1(v.vset, 1)} V.`,
          `المقرنة الضوئية مقطوعة: لم يعد T1 يكبح، ويذهب T2 دائماً حتى I_p,max. ترتفع OUT_2 إلى ${f1(v.v2, 1)} V بدل ${f1(v.vset, 1)} V.`,
          `Optocoupler open: T1 no longer brakes, T2 always goes to I_p,max. OUT_2 climbs to ${f1(v.v2, 1)} V instead of ${f1(v.vset, 1)} V.`
        ),
        warning: v.v2 > SMPS.c7Rating * 0.9 || v.v1 > SMPS.c6Rating * 0.9
          ? bi(`Surtension : C7 (${SMPS.c7Rating} V) et C6 (${SMPS.c6Rating} V) sont en danger, l’appareil alimenté aussi.`, `جهد زائد: C7 (${SMPS.c7Rating} V) وC6 (${SMPS.c6Rating} V) في خطر، والجهاز المغذّى أيضاً.`, `Overvoltage: C7 (${SMPS.c7Rating} V) and C6 (${SMPS.c6Rating} V) are at risk, and so is the powered device.`)
          : bi('Surtension sur les sorties : l’appareil alimenté est en danger.', 'جهد زائد على المخارج: الجهاز المغذّى في خطر.', 'Overvoltage on the outputs: the powered device is at risk.'),
      };
    case 'overload':
      return {
        status: bi(
          `Surcharge : il faudrait plus que I_p,max = ${fmtA(SMPS.ipMax)} (limite β·I_B de T2). La puissance plafonne et OUT_2 s’effondre à ${f1(v.v2, 2)} V.`,
          `حمل زائد: يلزم أكثر من I_p,max = ${fmtA(SMPS.ipMax)} (حدّ β·I_B لـ T2). تبلغ القدرة سقفها وتنهار OUT_2 إلى ${f1(v.v2, 2)} V.`,
          `Overload: more than I_p,max = ${fmtA(SMPS.ipMax)} would be needed (T2’s β·I_B limit). Power hits its ceiling and OUT_2 collapses to ${f1(v.v2, 2)} V.`
        ),
        warning: p.vac < 150 ? bi('Secteur bas : le rail est plus faible, donc chaque cycle transfère moins d’énergie.', 'شبكة منخفضة: الخط أضعف، فكل دورة تنقل طاقة أقل.', 'Low mains: the rail is lower, so each cycle transfers less energy.') : undefined,
      };
    default: {
      const base = bi(
        `Régulé : t_on = ${f1(v.ton * 1e6, 1)} µs, t_off = ${f1(v.toff * 1e6, 1)} µs, D = ${f1(v.duty * 100, 0)} %. T1 coupe T2 dès que l’énergie suffit à tenir OUT_2 = ${f1(v.v2, 2)} V.`,
        `منظَّم: t_on = ${f1(v.ton * 1e6, 1)} µs وt_off = ${f1(v.toff * 1e6, 1)} µs وD = ${f1(v.duty * 100, 0)} %. يقطع T1 الترانزستور T2 حين تكفي الطاقة لإبقاء OUT_2 = ${f1(v.v2, 2)} V.`,
        `Regulated: t_on = ${f1(v.ton * 1e6, 1)} µs, t_off = ${f1(v.toff * 1e6, 1)} µs, D = ${f1(v.duty * 100, 0)} %. T1 cuts T2 as soon as the energy is enough to hold OUT_2 = ${f1(v.v2, 2)} V.`
      );
      const burst = mode === 'burst'
        ? bi(' Charge faible : le RCC passe en salves (quelques cycles, puis pause).', ' حمل ضعيف: يعمل RCC بالدفعات (بضع دورات ثم توقّف).', ' Light load: the RCC runs in bursts (a few cycles, then a pause).')
        : bi('', '', '');
      const status = bi(base.fr + burst.fr, base.ar + burst.ar, base.en + burst.en);
      let warning: BiText | undefined;
      if (p.fault === 'c7-esr') warning = bi(`C7 fatigué (ESR ${SMPS.esrBad} Ω) : ondulation ${f1(v.ripOut, 2)} V crête-crête sur OUT_2. L’appareil alimenté plante ou siffle.`, `C7 متعب (ESR ${SMPS.esrBad} Ω): تموّج ${f1(v.ripOut, 2)} V قمة-قمة على OUT_2. يتعطّل الجهاز المغذّى أو يصفر.`, `Worn C7 (ESR ${SMPS.esrBad} Ω): ${f1(v.ripOut, 2)} V peak-to-peak ripple on OUT_2. The powered device crashes or whistles.`);
      else if (p.fault === 'c2-dry') warning = bi(`C2 asséché : le rail ondule de ${f1(v.ripBus, 0)} V à 100 Hz. Au creux, T2 travaille plus dur ; à forte charge un ronflement passe en sortie.`, `C2 جافّ: يتموّج الخط بـ ${f1(v.ripBus, 0)} V عند 100 Hz. في القاع يعمل T2 بجهد أكبر؛ وتحت حمل كبير يمرّ طنين إلى المخرج.`, `Dried-out C2: the rail ripples by ${f1(v.ripBus, 0)} V at 100 Hz. At the valley T2 works harder; at heavy load a hum reaches the output.`);
      else if (p.fault === 'c5-open') warning = bi('C5 absent : la boucle n’est plus amortie. OUT_2 oscille autour de la consigne à chaque variation de charge.', 'C5 غائب: لم تعد الحلقة مُخمَّدة. تتذبذب OUT_2 حول القيمة المرجعية عند كل تغيّر للحمل.', 'C5 missing: the loop is no longer damped. OUT_2 rings around the set-point at every load change.');
      else if (p.fault === 'snubber-open') warning = bi(`Snubber absent : pic à ${f1(v.vcePk, 0)} V, l’énergie de fuite est dissipée en avalanche dans T2.`, `Snubber غائب: ذروة ${f1(v.vcePk, 0)} V، وتتبدّد طاقة التسرّب انهيارياً في T2.`, `Snubber missing: ${f1(v.vcePk, 0)} V spike, the leakage energy is dumped into T2 by avalanche.`);
      else if (v.vcePk > SMPS.vceMax * 0.9) warning = bi(`V_CE crête ${f1(v.vcePk, 0)} V : marge insuffisante sur les ${SMPS.vceMax} V de T2.`, `V_CE القصوى ${f1(v.vcePk, 0)} V: هامش غير كافٍ أمام ${SMPS.vceMax} V لـ T2.`, `Peak V_CE ${f1(v.vcePk, 0)} V: not enough margin under T2’s ${SMPS.vceMax} V.`);
      else if (v.v2 > SMPS.c7Rating * 0.8 || v.v1 > SMPS.c6Rating * 0.8) warning = bi(`Consigne trop haute : OUT_2 = ${f1(v.v2, 1)} V, OUT_1 = ${f1(v.v1, 1)} V approchent la tenue de C7 (${SMPS.c7Rating} V) / C6 (${SMPS.c6Rating} V).`, `قيمة مرجعية مرتفعة: OUT_2 = ${f1(v.v2, 1)} V وOUT_1 = ${f1(v.v1, 1)} V تقتربان من تحمّل C7 (${SMPS.c7Rating} V) / C6 (${SMPS.c6Rating} V).`, `Set-point too high: OUT_2 = ${f1(v.v2, 1)} V, OUT_1 = ${f1(v.v1, 1)} V approach the rating of C7 (${SMPS.c7Rating} V) / C6 (${SMPS.c6Rating} V).`);
      else if (v.vset < SMPS.vMinReg) warning = bi(`R8 trop grande : la consigne ${f1(v.vset, 2)} V est sous le minimum régulable (≈ ${SMPS.vMinReg} V = 2,5 V + LED).`, `R8 كبيرة جداً: القيمة المرجعية ${f1(v.vset, 2)} V تحت أدنى قيمة قابلة للتنظيم (≈ ${SMPS.vMinReg} V = 2.5 V + LED).`, `R8 too large: the ${f1(v.vset, 2)} V set-point is below the minimum regulable level (≈ ${SMPS.vMinReg} V = 2.5 V + LED).`);
      return { status, warning };
    }
  }
}

// ---------------------------------------------------------------------------
// Oscillogrammes (8 points de mesure, comme les 8 étapes du parcours)
// ---------------------------------------------------------------------------
const N = 320;
const range = (n: number, fn: (i: number) => [number, number]) => Array.from({ length: n }, (_, i) => fn(i));

function mainsTraces(v: SmpsValues, p: SmpsSimParams, c2: number) {
  // Simulation pas à pas du pont + réservoir sur 3 périodes, on garde les 2 dernières.
  const T = 1 / SMPS.mainsF;
  const steps = 1200;
  const dt = (3 * T) / steps;
  const vm = peakFromRms(p.vac);
  const iLoad = v.pin > 0 ? v.pin / Math.max(1, v.vbus) : 0;
  let vc = Math.max(0, vm - 2 * SMPS.vfBridge);
  let prevRect = 0;
  const vac: [number, number][] = [];
  const rect: [number, number][] = [];
  const vcap: [number, number][] = [];
  const iin: [number, number][] = [];
  for (let k = 0; k <= steps; k++) {
    const t = k * dt;
    const s = vm * Math.sin(2 * Math.PI * SMPS.mainsF * t);
    const r = Math.max(0, Math.abs(s) - 2 * SMPS.vfBridge);
    let ich = 0;
    if (r >= vc && r > prevRect) {
      ich = c2 * (r - vc) / dt + iLoad;
      vc = r;
    } else {
      vc = Math.max(0, vc - (iLoad * dt) / c2);
    }
    prevRect = r;
    if (t >= T) {
      const ms = (t - T) * 1e3;
      vac.push([ms, s]);
      rect.push([ms, r]);
      vcap.push([ms, vc]);
      iin.push([ms, Math.min(ich, 20)]);
    }
  }
  return { vac, rect, vcap, iin };
}

function switchingWave(v: SmpsValues, kind: 'vce' | 'ip' | 'is' | 'sec' | 'vout', snubber: boolean, esr: number, i2: number) {
  const T = v.ton + v.toff + v.tq;
  const cycles = 2;
  const pts: [number, number][] = [];
  const ringW = 1 / (2 * v.tq); // demi-période de résonance = 2·t_q
  for (let i = 0; i <= N; i++) {
    const t = (i / N) * cycles * T;
    const tc = t % T;
    let y = 0;
    if (kind === 'vce') {
      if (tc < v.ton) y = SMPS.vceSat;
      else if (tc < v.ton + v.toff) {
        const dtk = tc - v.ton;
        const spike = snubber ? v.vclamp - v.vor : v.vcePk - v.vbus - v.vor;
        y = v.vbus + v.vor + spike * Math.exp(-dtk / (0.06 * v.toff)) * (snubber ? 1 : Math.abs(Math.cos(dtk * 2 * Math.PI * 3e6)));
      } else {
        const dtk = tc - v.ton - v.toff;
        y = v.vbus + v.vor * Math.cos(Math.PI * ringW * dtk);
      }
    } else if (kind === 'ip') {
      y = tc < v.ton ? (v.ip * tc) / v.ton : 0;
    } else if (kind === 'is') {
      y = tc >= v.ton && tc < v.ton + v.toff ? v.isPk2 * (1 - (tc - v.ton) / v.toff) : 0;
    } else if (kind === 'sec') {
      const vsec = v.vbus / SMPS.n2;
      if (tc < v.ton) y = -vsec;
      else if (tc < v.ton + v.toff) y = v.v2 + SMPS.vf2;
      else y = (v.vor / SMPS.n2) * Math.cos(Math.PI * ringW * (tc - v.ton - v.toff));
    } else {
      // OUT_2 : chute linéaire pendant t_on (C7 seul fournit), saut ESR quand D8 conduit
      const dropOn = (i2 * v.ton) / SMPS.c7;
      if (tc < v.ton) y = v.v2 + dropOn / 2 - (dropOn * tc) / v.ton;
      else if (tc < v.ton + v.toff) {
        const x = (tc - v.ton) / v.toff;
        y = v.v2 - dropOn / 2 + v.isPk2 * (1 - x) * esr + dropOn * x;
      } else y = v.v2 + dropOn / 2;
    }
    pts.push([t * 1e6, y]);
  }
  return pts;
}

function buildPlot(p: SmpsSimParams, v: SmpsValues, mode: SmpsMode, c2: number, esr: number): ScopePlot {
  const ms = bi('Temps', 'الزمن', 'Time');
  const dead = mode === 'off' || mode === 'broken';
  const flat = (y: number, x1: number): [number, number][] => [[0, y], [x1, y]];
  const t = (label: string, color: string, unit: string, points: [number, number][], dashed?: boolean): ScopeTrace => ({ label, color, unit, points, dashed });

  if (p.probe === 'ac' || p.probe === 'rect' || p.probe === 'dc') {
    const m = mainsTraces(v, p, c2);
    if (p.probe === 'ac')
      return { title: bi('Entrée secteur AC_IN (après F1)', 'مدخل الشبكة AC_IN (بعد F1)', 'Mains input AC_IN (after F1)'), xLabel: ms, xUnit: 'ms', traces: [t('v_AC', '#e11d48', 'V', m.vac)] };
    if (p.probe === 'rect')
      return {
        title: bi('Sortie du pont D1–D4 (sans C2 / avec C2)', 'مخرج الجسر D1–D4 (دون C2 / مع C2)', 'Bridge D1–D4 output (without C2 / with C2)'),
        xLabel: ms,
        xUnit: 'ms',
        traces: [t('|v| redressé', '#f97316', 'V', m.rect), t('v_C2', '#e11d48', 'V', m.vcap, true)],
      };
    return {
      title: bi('Rail HV : tension de C2 et courant de charge', 'خط الجهد العالي: جهد C2 وتيار الشحن', 'HV rail: C2 voltage and charging current'),
      xLabel: ms,
      xUnit: 'ms',
      traces: [t('v_C2', '#e11d48', 'V', m.vcap), t('i_pont', '#0ea5e9', 'A', m.iin)],
    };
  }

  const us = bi('Temps', 'الزمن', 'Time');
  if (dead || mode === 'hiccup') {
    // Rien ne découpe : traces plates (ou hoquet en ms)
    if (mode === 'hiccup') {
      const pts = range(N, (i) => {
        const tt = (i / N) * 1000;
        const ph = tt % 250;
        return [tt, ph < 4 ? (p.probe === 'sw' ? v.vbus + 120 * Math.exp(-ph) : SMPS.ipMax * (ph < 2 ? 1 : 0)) : p.probe === 'sw' ? v.vbus : 0];
      });
      return { title: bi('Hoquet : un essai de démarrage toutes les ≈ 250 ms', 'تقطّع: محاولة إقلاع كل ≈ 250 ms', 'Hiccup: one start attempt every ≈ 250 ms'), xLabel: ms, xUnit: 'ms', traces: [t(p.probe === 'sw' ? 'v_CE' : 'signal', '#f97316', p.probe === 'sw' ? 'V' : 'A', pts)] };
    }
    const y = p.probe === 'sw' ? v.vbus : 0;
    return { title: bi('Pas de découpage : trace plate', 'لا تقطيع: أثر مسطّح', 'No switching: flat trace'), xLabel: us, xUnit: 'µs', traces: [t(p.probe === 'sw' ? 'v_CE (T2)' : 'signal', '#78716c', 'V', flat(y, 30))] };
  }

  const snubber = p.fault !== 'snubber-open';
  if (p.probe === 'sw')
    return {
      title: bi('Collecteur de T2 : v_CE et i_C', 'مجمّع T2: v_CE وi_C', 'T2 collector: v_CE and i_C'),
      xLabel: us,
      xUnit: 'µs',
      traces: [t('v_CE', '#f97316', 'V', switchingWave(v, 'vce', snubber, esr, p.i2)), t('i_C', '#0ea5e9', 'A', switchingWave(v, 'ip', snubber, esr, p.i2))],
    };
  if (p.probe === 'pri')
    return {
      title: bi('TR1 : courant primaire puis secondaire (OUT_2)', 'TR1: تيار الابتدائي ثم الثانوي (OUT_2)', 'TR1: primary then secondary current (OUT_2)'),
      xLabel: us,
      xUnit: 'µs',
      traces: [t('i_p', '#f97316', 'A', switchingWave(v, 'ip', snubber, esr, p.i2)), t('i_s2', '#0284c7', 'A', switchingWave(v, 'is', snubber, esr, p.i2), true)],
    };
  if (p.probe === 'sec')
    return {
      title: bi('Enroulement OUT_2 avant D8', 'ملف OUT_2 قبل D8', 'OUT_2 winding before D8'),
      xLabel: us,
      xUnit: 'µs',
      traces: [t('v_s2', '#0284c7', 'V', switchingWave(v, 'sec', snubber, esr, p.i2)), t('i_D8', '#10b981', 'A', switchingWave(v, 'is', snubber, esr, p.i2), true)],
    };
  if (p.probe === 'out') {
    if (p.fault === 'c2-dry' || p.fault === 'c5-open' || mode === 'overload' || mode === 'burst') {
      // Échelle lente : 100 Hz, oscillation de boucle, ou salves
      const pts = range(N, (i) => {
        const tt = (i / N) * 20;
        let y = v.v2;
        if (p.fault === 'c2-dry') {
          const sag = Math.max(0, v.pin - maxPower(v.vbusMin, v.vor)) / Math.max(v.pin, 1e-6);
          y -= v.v2 * sag * Math.max(0, Math.cos(2 * Math.PI * 100 * tt * 1e-3 - Math.PI)) + 0.01 * Math.sin(2 * Math.PI * 100 * tt * 1e-3);
        } else if (p.fault === 'c5-open') y += 0.25 * Math.sin(2 * Math.PI * 0.6 * tt);
        else if (mode === 'burst') y += 0.03 * (((tt * 2) % 1) < 0.3 ? 1 - ((tt * 2) % 1) / 0.3 : -((tt * 2) % 1 - 0.3) / 0.7) - 0.0;
        else y += 0.05 * Math.sin(2 * Math.PI * 0.1 * tt);
        return [tt, y];
      });
      return { title: bi('OUT_2 sur 20 ms', 'OUT_2 على 20 ms', 'OUT_2 over 20 ms'), xLabel: ms, xUnit: 'ms', traces: [t('v_OUT2', '#0284c7', 'V', pts)] };
    }
    return {
      title: bi('OUT_2 : ondulation de découpage', 'OUT_2: تموّج التقطيع', 'OUT_2: switching ripple'),
      xLabel: us,
      xUnit: 'µs',
      traces: [t('v_OUT2', '#0284c7', 'V', switchingWave(v, 'vout', snubber, esr, p.i2))],
    };
  }
  // fb : échelon de charge sur OUT_2 (de 20 % à 100 % du courant réglé) à t = 2 ms
  const zeta = p.fault === 'c5-open' ? 0.04 : 0.45;
  const w0 = 2 * Math.PI * 600;
  const wd = w0 * Math.sqrt(1 - zeta * zeta);
  const dI = 0.8 * p.i2;
  const dip = 0.12 * dI + 0.02;
  const runaway = mode === 'runaway';
  const ledHi = 3e-3 * (1 - (v.pin - 0.8 * p.i2 * v.v2) / Math.max(1e-6, maxPower(v.vbus, v.vor)));
  const pts = range(N, (i) => {
    const tt = (i / N) * 12;
    if (runaway || tt < 2) return [tt, v.v2];
    const s = (tt - 2) * 1e-3;
    return [tt, v.v2 - (dip * Math.exp(-zeta * w0 * s) * Math.sin(wd * s)) / Math.sqrt(1 - zeta * zeta)];
  });
  const led = range(N, (i) => {
    const tt = (i / N) * 12;
    if (runaway) return [tt, 0];
    if (tt < 2) return [tt, Math.max(0.15, ledHi * 1e3)];
    const s = (tt - 2) * 1e-3;
    const settle = 1 - Math.exp(-zeta * w0 * s) * (Math.cos(wd * s) + (zeta / Math.sqrt(1 - zeta * zeta)) * Math.sin(wd * s));
    return [tt, Math.max(0, ledHi * 1e3 + (v.iLed * 1e3 - ledHi * 1e3) * settle)];
  });
  return {
    title: bi('Boucle : échelon de charge sur OUT_2 à t = 2 ms', 'الحلقة: قفزة حمل على OUT_2 عند t = 2 ms', 'Loop: load step on OUT_2 at t = 2 ms'),
    xLabel: ms,
    xUnit: 'ms',
    traces: [t('v_OUT2', '#0284c7', 'V', pts), t('I_LED (OK1)', '#a855f7', 'mA', led, true)],
  };
}

// ---------------------------------------------------------------------------
// Rapport de calcul
// ---------------------------------------------------------------------------
export function buildSmpsReport(p: SmpsSimParams, sim: SmpsSimReadout, lang: Lang): VoltageCalcReport {
  const v = sim.v;
  const L = (fr: string, ar: string, en: string) => ({ fr, ar, en })[lang];
  const c2 = p.fault === 'c2-dry' ? p.c2 * 0.08 : p.c2;
  const steps: VoltageCalcReport['steps'] = [
    { label: L('Crête redressée', 'الذروة بعد التقويم', 'Rectified peak'), formula: 'V_pk = V_AC·√2 − 2·V_F', substitution: `${p.vac} × 1,414 − 2 × ${SMPS.vfBridge} V`, result: `${f1(v.vpk, 0)} V`, tone: 'rose' },
    { label: L('Ondulation du rail (C2)', 'تموّج الخط (C2)', 'Rail ripple (C2)'), formula: 'ΔV ≈ (P_in / V_bus) / (2·f·C2)', substitution: `(${f1(v.pin, 2)} W / ${f1(v.vbus, 0)} V) / (2 × 50 Hz × ${f1(c2 * 1e6, 1)} µF)`, result: `${f1(v.ripBus, 1)} V`, tone: 'amber' },
    { label: L('Consigne OUT_2 (TL431)', 'القيمة المرجعية OUT_2 (TL431)', 'OUT_2 set-point (TL431)'), formula: 'V_OUT2 = 2,5 V · (1 + R9 / R8)', substitution: `2,495 × (1 + 10 kΩ / ${f1(p.r8 / 1e3, 2)} kΩ)`, result: `${f1(v.vset, 2)} V`, tone: 'sky' },
    { label: L('Tension réfléchie au primaire', 'الجهد المنعكس على الابتدائي', 'Voltage reflected to the primary'), formula: 'V_OR = (N_p / N_s2) · (V_OUT2 + V_F)', substitution: `${SMPS.n2} × (${f1(v.v2, 2)} + ${SMPS.vf2}) V`, result: `${f1(v.vor, 0)} V`, tone: 'amber' },
    { label: L('Régulation croisée OUT_1', 'التنظيم المتقاطع OUT_1', 'OUT_1 cross-regulation'), formula: 'V_OUT1 ≈ (N_s1 / N_s2)·(V_OUT2 + V_F2) − V_F1 − R_w1·I_1', substitution: `${SMPS.n2 / SMPS.n1} × ${f1(v.v2 + SMPS.vf2, 2)} − ${SMPS.vf1} − ${SMPS.rw1} × ${f1(p.i1, 2)}`, result: `${f1(v.v1, 2)} V`, tone: 'sky' },
  ];
  if (sim.mode !== 'off' && sim.mode !== 'broken' && sim.mode !== 'hiccup') {
    steps.push(
      { label: L('Courant crête primaire', 'التيار الأقصى في الابتدائي', 'Primary peak current'), formula: 'P_in = ½·L_p·I_p²·f', substitution: `I_p = √(2 × ${f1(v.pin, 2)} W / (${SMPS.lp * 1e3} mH × ${f1(v.f / 1e3, 1)} kHz))`, result: fmtA(v.ip), tone: v.stress >= 0.99 ? 'rose' : 'amber' },
      { label: L('Temps de conduction / de démagnétisation', 'زمن التوصيل / زمن إزالة المغنطة', 'On-time / demagnetisation time'), formula: 't_on = L_p·I_p / V_bus · t_off = L_p·I_p / V_OR', substitution: `${f1(v.ton * 1e6, 2)} µs · ${f1(v.toff * 1e6, 2)} µs (+ vallée ${f1(v.tq * 1e6, 2)} µs)`, result: `D = ${f1(v.duty * 100, 0)} %`, tone: 'emerald' },
      { label: L('Tension crête sur T2', 'الجهد الأقصى على T2', 'Peak voltage on T2'), formula: 'V_CE,pk = V_bus + V_clamp', substitution: `${f1(v.vbus, 0)} + ${f1(v.vcePk - v.vbus, 0)} V`, result: `${f1(v.vcePk, 0)} V`, tone: v.vcePk > SMPS.vceMax ? 'rose' : 'amber' },
      { label: L('Rendement', 'المردود', 'Efficiency'), formula: 'η = P_out / P_in', substitution: `${f1(v.pout, 2)} W / ${f1(v.pin, 2)} W`, result: `${f1(v.eta * 100, 0)} %`, tone: 'emerald' }
    );
  }
  return {
    headerTitle: L('Calculs du flyback RCC', 'حسابات flyback RCC', 'RCC flyback calculations'),
    summaryEquation: `V_bus = ${f1(v.vbus, 0)} V · OUT_2 = ${f1(v.v2, 2)} V · OUT_1 = ${f1(v.v1, 2)} V`,
    steps,
  };
}

export { fmtA, fmtV, fmtW };
