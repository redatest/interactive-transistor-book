import type { SimParams, SimReadout } from './physics';

/**
 * Chapitre 11 — étages de puissance bipolaires.
 *  - côté bas : NPN saturé (TIP31C) contre Darlington (TIP120) ;
 *  - côté haut : piège du NPN émetteur suiveur contre PNP saturé (TIP32C) ;
 *  - demi-pont : push-pull complémentaire TIP41C / TIP42C en classe B ou AB ;
 *  - pont en H : transistors discrets, Darlington ou L298.
 * Valeurs typiques de fiches techniques (ON Semi / ST) ; boîtier TO-220 sans dissipateur : R_θJA = 62,5 °C/W.
 */

export type LsDevice = 'single' | 'darlington';
export type HsMode = 'follower' | 'pnp';
export type PpBias = 'B' | 'AB';
export type HbTech = 'discrete' | 'darlington' | 'l298';
export type HbDir = 'fwd' | 'rev' | 'brake' | 'coast';

export const BJT_STAGE_EXAMPLES = new Set(['bjt-lowside', 'bjt-highside', 'push-pull', 'bjt-hbridge', 'series-regulator', 'current-limit', 'bjt-parallel', 'bjt-soa']);

export const STAGE_U = 12; // alimentation (V) ; ±12 V pour le push-pull
export const MCU_V = 5; // niveau haut d'une broche de microcontrôleur
export const MCU_ROUT = 25; // résistance de sortie d'une broche (Ω)
export const MCU_IMAX_MA = 20; // courant conseillé par broche (ATmega328P : 40 mA max absolu)
export const RTH_JA = 62.5; // TO-220 sans dissipateur (°C/W)
export const BETA_POWER = 40; // TIP31C/TIP32C vers 1 A (min. garanti 25 à 0,3 A, 10 à 3 A)
export const BETA_DARL = 1000; // TIP120/TIP125 (min. garanti 1000)
export const FORCED_BETA = 15; // β forcé choisi pour saturer franchement un transistor seul
export const PP_RL = 8; // haut-parleur 8 Ω
export const PP_RE = 0.47; // résistances d'émetteur (Ω)
export const PP_VBIAS = 0.67; // chute d'une 1N4148 vers 5 mA (V), une par côté
const VT = 0.02585;
const PP_I0 = 0.5 * Math.exp(-0.75 / VT); // TIP41C/42C : I_C = 0,5 A pour V_BE = 0,75 V

export interface BjtStageLoss {
  fr: string;
  ar: string;
  en: string;
  w: number;
}

export interface BjtStageDetail {
  kind: 'low' | 'high' | 'push' | 'bridge' | 'reg' | 'par' | 'soa';
  vLoad: number;
  iLoad: number;
  pLoad: number;
  losses: BjtStageLoss[];
  /** Puissance dissipée dans le(s) transistor(s) de puissance. */
  pQ: number;
  tj: number;
  ibMA: number;
  rb?: number;
  vce: number;
  vbe: number;
  beta: number;
  saturated: boolean;
  part: string;
  // push-pull
  vin?: number[];
  vout?: number[];
  thdPct?: number;
  iqMA?: number;
  voutPk?: number;
  effPct?: number;
  pSupply?: number;
  // pont
  dropHi?: number;
  dropLo?: number;
  onSet?: boolean[];
  reg?: RegDetail;
  par?: BjtParDetail;
  soa?: BjtSoaDetail;
}

export type RegLimit = 'none' | 'constant' | 'foldback';

export interface RegDetail {
  vin: number;
  vz: number;
  iz: number;
  vb: number;
  vout: number;
  i: number;
  rl: number;
  rs: number;
  k: number;
  mode: RegLimit;
  limited: boolean;
  zenerOff: boolean;
  dropout: boolean;
  ilim: number;
  isc: number;
  vceQ: number;
  pQ: number;
  rth: number;
  eff: number;
  zener: string;
  /** Caractéristique V_out(I) obtenue en balayant la charge de 200 Ω au court-circuit. */
  curve: { v: number; i: number }[];
}

export interface BjtParDetail {
  n: number;
  i: number[];
  iCold: number[];
  tj: number[];
  p: number[];
  ts: number;
  pTot: number;
  runaway: boolean;
  re: number;
  vce: number;
}

export interface BjtSoaDetail {
  vce: number;
  ic: number;
  p: number;
  rth: number;
  tj: number;
  pMaxHere: number;
  iSb: number;
  rsaMax: number;
  inSoa: boolean;
  limit: 'ic' | 'vce' | 'sb' | 'pd' | 'thermal' | null;
}

const r2 = (x: number) => Math.round(x * 100) / 100;

/** V_CE(sat) d'un transistor de puissance seul (TIP31C/32C/41C/42C) selon I_C et le β forcé. */
export function vceSatSingle(ic: number, forcedBeta: number, beta = BETA_POWER): number {
  const k = Math.min(1, forcedBeta / beta);
  return 0.05 + 0.15 * ic * (1 + 1.5 * k * k);
}

/** V_CE(sat) d'un Darlington (TIP120/125) : V_BE du second transistor + saturation du premier. */
export function vceSatDarl(ic: number, forcedBeta = 250): number {
  const k = Math.min(1, forcedBeta / BETA_DARL);
  return 0.72 + 0.08 * ic * (1 + k * k);
}

export const vbeSingle = (ic: number) => 0.65 + 0.1 * Math.max(0, ic);
export const vbeDarl = (ic: number) => 1.25 + 0.12 * Math.max(0, ic);

/** Chutes typiques du L298 (fiche ST : 1,35 V + 1,2 V à 1 A ; 2,0 V + 1,7 V à 2 A). */
export const l298Hi = (i: number) => 0.7 + 0.65 * i;
export const l298Lo = (i: number) => 0.7 + 0.5 * i;

const tjOf = (p: number) => 25 + p * RTH_JA;

// ------------------------------------------------------------------ côté bas
export function lowSideStage(p: SimParams): BjtStageDetail {
  const U = STAGE_U;
  const iNom = p.stageLoadA ?? 1;
  const rl = U / iNom;
  const darl = (p.lsDevice ?? 'single') === 'darlington';
  const ib = (p.lsBaseMA ?? 20) / 1000;
  const beta = darl ? BETA_DARL : BETA_POWER;
  let ic = Math.min(beta * ib, U / rl);
  let vce = U - ic * rl;
  // saturation : le courant que la base autorise dépasse celui que la charge laisse passer
  let sat = false;
  let icSat = U / rl;
  for (let k = 0; k < 4; k++) {
    const fb = icSat / Math.max(ib, 1e-9);
    const vs = darl ? vceSatDarl(icSat, fb) : vceSatSingle(icSat, fb);
    icSat = (U - vs) / rl;
  }
  if (beta * ib >= icSat) {
    sat = true;
    ic = icSat;
    vce = U - ic * rl;
  }
  if (ib <= 0) {
    ic = 0;
    vce = U;
  }
  const vbe = darl ? vbeDarl(ic) : vbeSingle(ic);
  const rb = (MCU_V - vbe) / Math.max(ib, 1e-9);
  const pce = vce * ic;
  const pbe = vbe * ib;
  const prb = (MCU_V - vbe) * ib;
  const pQ = pce + pbe;
  return {
    kind: 'low',
    vLoad: ic * rl,
    iLoad: ic,
    pLoad: ic * ic * rl,
    losses: [
      { fr: 'Q1 : V_CE × I_C', ar: 'Q1: V_CE × I_C', en: 'Q1: V_CE × I_C', w: pce },
      { fr: 'Jonction B-E', ar: 'وصلة B-E', en: 'B-E junction', w: pbe },
      { fr: 'R_B', ar: 'R_B', en: 'R_B', w: prb },
    ],
    pQ,
    tj: tjOf(pQ),
    ibMA: ib * 1000,
    rb,
    vce,
    vbe,
    beta,
    saturated: sat,
    part: darl ? 'TIP120' : 'TIP31C',
  };
}

// ------------------------------------------------------------------ côté haut
export function highSideStage(p: SimParams): BjtStageDetail {
  const U = STAGE_U;
  const iNom = p.stageLoadA ?? 1;
  const rl = U / iNom;
  if ((p.hsMode ?? 'follower') === 'follower') {
    // NPN TIP31C, collecteur au +12 V, base sur la broche 5 V du µC, charge dans l'émetteur
    let ve = 4;
    let ie = 0;
    let ib = 0;
    let vbe = 0.7;
    for (let k = 0; k < 30; k++) {
      ie = Math.max(0, ve) / rl;
      ib = ie / (BETA_POWER + 1);
      vbe = vbeSingle(ie);
      ve = Math.max(0, MCU_V - ib * MCU_ROUT - vbe);
    }
    ie = ve / rl;
    const vce = U - ve;
    const pce = vce * ie;
    const pbe = vbe * ib;
    return {
      kind: 'high',
      vLoad: ve,
      iLoad: ie,
      pLoad: ve * ie,
      losses: [
        { fr: 'Q1 : V_CE × I_C', ar: 'Q1: V_CE × I_C', en: 'Q1: V_CE × I_C', w: pce },
        { fr: 'Jonction B-E', ar: 'وصلة B-E', en: 'B-E junction', w: pbe },
      ],
      pQ: pce + pbe,
      tj: tjOf(pce + pbe),
      ibMA: ib * 1000,
      vce,
      vbe,
      beta: BETA_POWER,
      saturated: false,
      part: 'TIP31C',
    };
  }
  // PNP TIP32C saturé, base tirée à la masse via R_B par un BC547 (décaleur de niveau)
  let ic = U / rl;
  const ib = ic / FORCED_BETA;
  const vbe = vbeSingle(ic);
  const vsatShift = 0.1; // V_CE(sat) du BC547
  const rb = (U - vbe - vsatShift) / ib;
  let vce = 0;
  for (let k = 0; k < 4; k++) {
    vce = vceSatSingle(ic, FORCED_BETA);
    ic = (U - vce) / rl;
  }
  const pce = vce * ic;
  const pbe = vbe * ib;
  const prb = ib * ib * rb;
  return {
    kind: 'high',
    vLoad: U - vce,
    iLoad: ic,
    pLoad: (U - vce) * ic,
    losses: [
      { fr: 'Q1 : V_EC × I_C', ar: 'Q1: V_EC × I_C', en: 'Q1: V_EC × I_C', w: pce },
      { fr: 'Jonction E-B', ar: 'وصلة E-B', en: 'E-B junction', w: pbe },
      { fr: 'R_B', ar: 'R_B', en: 'R_B', w: prb },
    ],
    pQ: pce + pbe,
    tj: tjOf(pce + pbe),
    ibMA: ib * 1000,
    rb,
    vce,
    vbe,
    beta: FORCED_BETA,
    saturated: true,
    part: 'TIP32C',
  };
}

// ------------------------------------------------------------------ push-pull
/** Courant d'un transistor avec résistance d'émetteur : I = I0·exp((x − I·R_E)/V_T). */
function junctionI(x: number): number {
  if (x <= 0) return PP_I0 * Math.exp(Math.max(-700, x / VT));
  let lo = 0;
  let hi = x / PP_RE;
  for (let k = 0; k < 48; k++) {
    const m = (lo + hi) / 2;
    const e = (x - m * PP_RE) / VT;
    const h = m - PP_I0 * Math.exp(Math.min(700, e));
    if (h > 0) hi = m;
    else lo = m;
  }
  return (lo + hi) / 2;
}

/** Point de fonctionnement du push-pull pour une tension d'entrée (bases) donnée. */
export function pushPullPoint(vin: number, bias: PpBias, U = STAGE_U): { vout: number; inA: number; ipA: number } {
  const vb = bias === 'AB' ? PP_VBIAS : 0;
  const bn = Math.min(vin + vb, U - 0.3);
  const bp = Math.max(vin - vb, -U + 0.3);
  let lo = -U;
  let hi = U;
  let inA = 0;
  let ipA = 0;
  for (let k = 0; k < 48; k++) {
    const m = (lo + hi) / 2;
    inA = junctionI(bn - m);
    ipA = junctionI(m - bp);
    const f = inA - ipA - m / PP_RL;
    if (f > 0) lo = m;
    else hi = m;
  }
  const vout = (lo + hi) / 2;
  return { vout, inA: junctionI(bn - vout), ipA: junctionI(vout - bp) };
}

export function pushPullStage(p: SimParams): BjtStageDetail {
  const U = STAGE_U;
  const bias = p.ppBias ?? 'B';
  const A = p.ppVinPk ?? 2;
  const N = 128;
  const vin: number[] = [];
  const vout: number[] = [];
  let sumP2 = 0;
  let sumSup = 0;
  let pkI = 0;
  for (let k = 0; k < N; k++) {
    const x = A * Math.sin((2 * Math.PI * k) / N);
    const pt = pushPullPoint(x, bias, U);
    vin.push(x);
    vout.push(pt.vout);
    sumP2 += pt.vout * pt.vout;
    sumSup += U * (pt.inA + pt.ipA);
    pkI = Math.max(pkI, pt.inA, pt.ipA);
  }
  // DFT : fondamental et harmoniques 2..15
  const harm = (h: number) => {
    let re = 0;
    let im = 0;
    for (let k = 0; k < N; k++) {
      const a = (2 * Math.PI * h * k) / N;
      re += vout[k] * Math.cos(a);
      im += vout[k] * Math.sin(a);
    }
    return (2 / N) * Math.hypot(re, im);
  };
  const h1 = harm(1);
  let hs = 0;
  for (let h = 2; h <= 15; h++) hs += harm(h) ** 2;
  const thd = h1 > 1e-3 ? Math.min(100, (100 * Math.sqrt(hs)) / h1) : 100;
  const pOut = sumP2 / N / PP_RL;
  const pSup = sumSup / N;
  const q0 = pushPullPoint(0, bias, U);
  const pDiss = Math.max(0, pSup - pOut);
  const pPerQ = pDiss / 2;
  const voutPk = Math.max(...vout);
  const vceAtPk = U - voutPk;
  return {
    kind: 'push',
    vLoad: voutPk,
    iLoad: voutPk / PP_RL,
    pLoad: pOut,
    losses: [
      { fr: 'Q1 (NPN)', ar: 'Q1 (NPN)', en: 'Q1 (NPN)', w: pPerQ },
      { fr: 'Q2 (PNP)', ar: 'Q2 (PNP)', en: 'Q2 (PNP)', w: pPerQ },
    ],
    pQ: pDiss,
    tj: tjOf(pPerQ),
    ibMA: (pkI / BETA_POWER) * 1000,
    vce: vceAtPk,
    vbe: bias === 'AB' ? PP_VBIAS : 0,
    beta: BETA_POWER,
    saturated: false,
    part: 'TIP41C / TIP42C',
    vin,
    vout,
    thdPct: thd,
    iqMA: q0.inA * 1000,
    voutPk,
    effPct: pSup > 1e-6 ? (100 * pOut) / pSup : 0,
    pSupply: pSup,
  };
}

// ------------------------------------------------------------------ pont en H
export function bridgeStageBjt(p: SimParams): BjtStageDetail {
  const U = STAGE_U;
  const tech = p.hbTech ?? 'discrete';
  const dir = p.hbDir ?? 'fwd';
  const drive = dir === 'fwd' || dir === 'rev';
  const i = drive ? (p.stageLoadA ?? 1) : 0;
  const onSet = dir === 'fwd' ? [true, false, false, true] : dir === 'rev' ? [false, true, true, false] : dir === 'brake' ? [false, false, true, true] : [false, false, false, false];
  let hi = 0;
  let lo = 0;
  let ibMA = 0;
  let part = '';
  if (tech === 'discrete') {
    hi = vceSatSingle(i, FORCED_BETA);
    lo = vceSatSingle(i, FORCED_BETA);
    ibMA = (i / FORCED_BETA) * 1000;
    part = 'TIP42C / TIP41C';
  } else if (tech === 'darlington') {
    hi = vceSatDarl(i);
    lo = vceSatDarl(i);
    ibMA = (i / 250) * 1000;
    part = 'TIP125 / TIP120';
  } else {
    hi = l298Hi(i);
    lo = l298Lo(i);
    ibMA = 0.1;
    part = 'L298N';
  }
  if (!drive) {
    hi = 0;
    lo = 0;
  }
  const drop = hi + lo;
  const vm = drive ? U - drop : 0;
  const pHi = hi * i;
  const pLo = lo * i;
  const pQ = pHi + pLo;
  return {
    kind: 'bridge',
    vLoad: vm,
    iLoad: i,
    pLoad: vm * i,
    losses: [
      { fr: 'Transistor haut', ar: 'الترانزستور العلوي', en: 'High-side transistor', w: pHi },
      { fr: 'Transistor bas', ar: 'الترانزستور السفلي', en: 'Low-side transistor', w: pLo },
    ],
    pQ,
    tj: tjOf(tech === 'l298' ? pQ * (35 / RTH_JA) : Math.max(pHi, pLo)), // L298 Multiwatt : R_θJA ≈ 35 °C/W
    ibMA,
    vce: drop,
    vbe: tech === 'darlington' ? vbeDarl(i) : vbeSingle(i),
    beta: tech === 'discrete' ? FORCED_BETA : tech === 'darlington' ? 250 : 0,
    saturated: drive,
    part,
    dropHi: hi,
    dropLo: lo,
    onSet,
  };
}

// ------------------------------------------------------------------ ch. 12 : régulateur série
export const REG_R1 = 220; // résistance de polarisation de la Zener (Ω)
export const REG_RZ = 7; // résistance dynamique de la Zener 1 W (Ω)
export const REG_IZT = 0.02; // courant d'essai de la Zener (A)
export const REG_VBE2 = 0.65; // seuil du transistor de limitation BC547
export const REG_RSA = 5; // dissipateur du ballast (K/W)
export const RTH_CS = 0.5; // graisse + isolant (K/W)
export const TIP31_RJC = 3.125; // 40 W, T_j max 150 °C
export const TIP41_RJC = 1.92; // 65 W, T_j max 150 °C
export const TIP120_RJC = 1.92;
/** Shunt et pont diviseur de la limitation : constante R_S = 0,47 Ω ; repliement R_S = 1 Ω, R4 = 330 Ω, R5 = 2,2 kΩ. */
export const regSense = (mode: RegLimit) => (mode === 'constant' ? { rs: 0.47, k: 1 } : mode === 'foldback' ? { rs: 1, k: 2200 / 2530 } : { rs: 0, k: 1 });

function regSolve(vin: number, rl: number, darl: boolean, mode: RegLimit) {
  const vzNom = darl ? 6.2 : 5.6;
  const vz0 = vzNom - REG_RZ * REG_IZT;
  const beta = darl ? BETA_DARL : BETA_POWER;
  const { rs, k } = regSense(mode);
  const base = (ib: number) => {
    let vb = (vz0 + REG_RZ * (vin / REG_R1 - ib)) / (1 + REG_RZ / REG_R1);
    let iz = (vin - vb) / REG_R1 - ib;
    let off = false;
    if (iz < 0 || vb > vin) {
      off = true;
      iz = 0;
      vb = vin - ib * REG_R1;
    }
    return { vb, iz, off };
  };
  const vbe = (i: number) => (darl ? vbeDarl(i) : vbeSingle(i));
  const vsat = (i: number) => (darl ? vceSatDarl(i) : vceSatSingle(i, beta));
  const drive = (i: number) => {
    const b = base(i / beta);
    const veB = b.vb - vbe(i);
    const veS = vin - vsat(i);
    return { ve: Math.max(0, Math.min(veB, veS)), dropout: veS < veB, ...b };
  };
  const vOut = (i: number) => drive(i).ve - i * rs;
  let lo = 0;
  let hi = 10;
  if (vOut(hi) - hi * rl > 0) lo = hi;
  else
    for (let n = 0; n < 80; n++) {
      const m = (lo + hi) / 2;
      if (vOut(m) - m * rl > 0) lo = m;
      else hi = m;
    }
  let i = lo;
  let vout = Math.max(0, Math.min(vOut(i), i * rl));
  const ilimAt = (v: number) => (REG_VBE2 + v * (1 - k)) / (k * rs);
  let limited = false;
  if (mode !== 'none' && i > ilimAt(vout)) {
    const den = k * rs - rl * (1 - k);
    if (den > 0) {
      i = REG_VBE2 / den;
      vout = i * rl;
      limited = true;
    }
  }
  const d = drive(i);
  const vceQ = vin - vout - i * rs;
  return { i, vout, vceQ, vz: d.off ? d.vb : d.vb, iz: base(i / beta).iz, vb: base(i / beta).vb, zenerOff: base(i / beta).off, dropout: d.dropout && !limited, limited, rs, k, beta, ilim: mode === 'none' ? Infinity : ilimAt(vout), isc: mode === 'none' ? NaN : REG_VBE2 / (k * rs), vzNom };
}

export function regulatorStage(p: SimParams): BjtStageDetail {
  const ex = p.exampleId;
  const darl = ex === 'current-limit' || (p.regDevice ?? 'single') === 'darlington';
  const mode: RegLimit = ex === 'current-limit' ? (p.regLimit ?? 'constant') : 'none';
  const vin = p.regVin ?? 12;
  const rl = ex === 'current-limit' ? Math.max(0, p.regRl ?? 10) : 5 / Math.max(0.01, p.stageLoadA ?? 1);
  const r = regSolve(vin, rl, darl, mode);
  const curve: { v: number; i: number }[] = [];
  for (let n = 0; n <= 48; n++) {
    const rr = n === 48 ? 0 : 200 * Math.pow(0.82, n);
    const c = regSolve(vin, rr, darl, mode);
    curve.push({ v: c.vout, i: c.i });
  }
  const pQ = r.vceQ * r.i;
  const pRs = r.i * r.i * r.rs;
  const iR1 = (vin - r.vb) / REG_R1;
  const pZ = r.vb * r.iz;
  const pR1 = (vin - r.vb) * iR1;
  const pLoad = r.vout * r.i;
  const rth = (darl ? TIP120_RJC : TIP31_RJC) + RTH_CS + REG_RSA;
  const losses: BjtStageLoss[] = [
    { fr: 'Ballast Q1 : (V_in − V_out)·I', ar: 'الموازن Q1: (V_in − V_out)·I', en: 'Pass Q1: (V_in − V_out)·I', w: pQ },
    { fr: 'Zener + R1', ar: 'زينر + R1', en: 'Zener + R1', w: pZ + pR1 },
  ];
  if (r.rs > 0) losses.push({ fr: 'Shunt R_S', ar: 'مقاومة القياس R_S', en: 'Sense R_S', w: pRs });
  return {
    kind: 'reg',
    vLoad: r.vout,
    iLoad: r.i,
    pLoad,
    losses,
    pQ,
    tj: 25 + pQ * rth,
    ibMA: (r.i / r.beta) * 1000,
    vce: r.vceQ,
    vbe: darl ? vbeDarl(r.i) : vbeSingle(r.i),
    beta: r.beta,
    saturated: r.dropout,
    part: darl ? 'TIP120' : 'TIP31C',
    reg: {
      vin,
      vz: r.vb,
      iz: r.iz,
      vb: r.vb,
      vout: r.vout,
      i: r.i,
      rl,
      rs: r.rs,
      k: r.k,
      mode,
      limited: r.limited,
      zenerOff: r.zenerOff,
      dropout: r.dropout,
      ilim: r.ilim,
      isc: r.isc,
      vceQ: r.vceQ,
      pQ,
      rth,
      eff: (pLoad / Math.max(1e-9, vin * (r.i + iR1))) * 100,
      zener: darl ? '1N4735A 6,2 V' : '1N4734A 5,6 V',
      curve,
    },
  };
}

// ------------------------------------------------------------------ ch. 13 : parallèle, emballement, SOA
export const PAR_VCE = 12; // tension aux bornes des ballasts en régime linéaire (V)
export const PAR_RINT = 0.05; // résistance interne d'émetteur d'un TIP41C (Ω)
export const VBE_TC = 0.0022; // dérive de V_BE (V/°C)
const PAR_RJS = TIP41_RJC + RTH_CS;

/** Courant d'un transistor pour une tension de base commune, ballast compris (résolution implicite). */
function icOf(vb: number, off: number, tj: number, rt: number) {
  let lo = 0;
  let hi = 60;
  for (let n = 0; n < 70; n++) {
    const m = (lo + hi) / 2;
    const u = vb - m * rt + off + VBE_TC * (tj - 25) - 0.7;
    if (Math.exp(u / VT) > m) lo = m;
    else hi = m;
  }
  return (lo + hi) / 2;
}

function shareOf(itot: number, offs: number[], tjs: number[], rt: number) {
  let lo = -2;
  let hi = 3;
  for (let n = 0; n < 70; n++) {
    const m = (lo + hi) / 2;
    const s = offs.reduce((a, o, k) => a + icOf(m, o, tjs[k], rt), 0);
    if (s > itot) hi = m;
    else lo = m;
  }
  const vb = (lo + hi) / 2;
  return offs.map((o, k) => icOf(vb, o, tjs[k], rt));
}

export function bjtParallelStage(p: SimParams): BjtStageDetail {
  const itot = p.btIa ?? 3;
  const dv = (p.btVbeMv ?? 20) / 1000;
  const re = p.btRe ?? 0;
  const rsa = p.btRsa ?? 1.5;
  const offs = [dv, 0];
  const rt = re + PAR_RINT;
  const iCold = shareOf(itot, offs, [25, 25], rt);
  let tj = [25, 25];
  let i = iCold;
  let pw = [0, 0];
  let ts = 25;
  let runaway = false;
  for (let it = 0; it < 400; it++) {
    i = shareOf(itot, offs, tj, rt);
    pw = i.map((x) => (PAR_VCE - x * re) * x);
    ts = 25 + (pw[0] + pw[1]) * rsa;
    const next = pw.map((w) => ts + w * PAR_RJS);
    tj = tj.map((t, k) => t + 0.3 * (next[k] - t));
    if (Math.max(...tj) > 400) {
      runaway = true;
      break;
    }
  }
  if (Math.max(...tj) > 200 || i[0] > 0.97 * itot) runaway = true;
  const pTot = pw[0] + pw[1];
  return {
    kind: 'par',
    vLoad: PAR_VCE,
    iLoad: itot,
    pLoad: 0,
    losses: [
      { fr: 'Q1', ar: 'Q1', en: 'Q1', w: pw[0] },
      { fr: 'Q2', ar: 'Q2', en: 'Q2', w: pw[1] },
    ],
    pQ: pTot,
    tj: Math.max(...tj),
    ibMA: (itot / BETA_POWER) * 1000,
    vce: PAR_VCE,
    vbe: 0.7,
    beta: BETA_POWER,
    saturated: false,
    part: '2 × TIP41C',
    par: { n: 2, i, iCold, tj, p: pw, ts, pTot, runaway, re, vce: PAR_VCE },
  };
}

/** SOA en continu d'un TIP41C (T_C = 25 °C) : 6 A, 65 W, second claquage au-delà de 30 V (pente −2), 100 V. */
export const SOA41 = { ic: 6, pd: 65, vsb: 30, vceo: 100, tjMax: 150 };
export const soaSbLimit = (v: number) => (v <= SOA41.vsb ? Math.min(SOA41.ic, SOA41.pd / v) : (SOA41.pd / SOA41.vsb) * (SOA41.vsb / v) ** 2);

export function bjtSoaStage(p: SimParams): BjtStageDetail {
  const vce = p.btVce ?? 40;
  const ic = p.btIa ?? 0.8;
  const hs = p.btHeatsink ?? true;
  const rth = hs ? TIP41_RJC + RTH_CS + (p.btRsa ?? 1) : RTH_JA;
  const pw = vce * ic;
  const tj = 25 + pw * rth;
  const iSb = soaSbLimit(vce);
  const limit: BjtSoaDetail['limit'] = ic > SOA41.ic ? 'ic' : vce > SOA41.vceo ? 'vce' : vce > SOA41.vsb && ic > iSb ? 'sb' : pw > SOA41.pd ? 'pd' : tj > SOA41.tjMax ? 'thermal' : null;
  return {
    kind: 'soa',
    vLoad: vce,
    iLoad: ic,
    pLoad: 0,
    losses: [{ fr: 'Q1 : V_CE × I_C', ar: 'Q1: V_CE × I_C', en: 'Q1: V_CE × I_C', w: pw }],
    pQ: pw,
    tj,
    ibMA: (ic / BETA_POWER) * 1000,
    vce,
    vbe: vbeSingle(ic),
    beta: BETA_POWER,
    saturated: false,
    part: 'TIP41C',
    soa: { vce, ic, p: pw, rth, tj, pMaxHere: (SOA41.tjMax - 25) / rth, iSb, rsaMax: (125 - 25) / pw - TIP41_RJC - RTH_CS, inSoa: limit === null, limit },
  };
}

export function computeBjtStage(p: SimParams): BjtStageDetail {
  switch (p.exampleId) {
    case 'series-regulator':
    case 'current-limit':
      return regulatorStage(p);
    case 'bjt-parallel':
      return bjtParallelStage(p);
    case 'bjt-soa':
      return bjtSoaStage(p);
    case 'bjt-highside':
      return highSideStage(p);
    case 'push-pull':
      return pushPullStage(p);
    case 'bjt-hbridge':
      return bridgeStageBjt(p);
    default:
      return lowSideStage(p);
  }
}

const tr3 = (fr: string, ar: string, en: string): [string, string, string] => [fr, ar, en];
const fW = (w: number) => (w < 1 ? `${Math.round(w * 1000)} mW` : `${w.toFixed(2)} W`);

/** Lecture complète du chapitre 11 pour l'établi. */
export function computeBjtStageSim(p: SimParams): SimReadout {
  const st = computeBjtStage(p);
  const base: Omit<SimReadout, 'statusFr' | 'statusAr' | 'statusEn'> = {
    vbe: r2(st.vbe),
    vce: st.vce,
    vc: st.vce,
    ibUA: st.ibMA * 1000,
    icMA: st.iLoad * 1000,
    betaEff: st.beta,
    brightness: Math.min(1, st.pLoad / 12),
    conducting: st.iLoad > 0.001,
    staircaseLeds: 0,
    powerW: st.pQ,
    bjtStage: st,
  };
  const hot = st.tj > 150;
  const warmFr = hot ? ` · T_j ≈ ${st.tj.toFixed(0)} °C sans dissipateur : radiateur obligatoire` : '';
  const warmAr = hot ? ` · T_j ≈ ${st.tj.toFixed(0)} °C دون مبدّد: المبدّد ضروري` : '';
  const warmEn = hot ? ` · T_j ≈ ${st.tj.toFixed(0)} °C without heatsink: heatsink required` : '';
  if (st.kind === 'reg') {
    const r = st.reg!;
    const lim = r.mode === 'constant' ? tr3('limitation constante', 'تحديد ثابت', 'constant limit') : r.mode === 'foldback' ? tr3('repliement (foldback)', 'تحديد بالانطواء', 'foldback') : null;
    const wFr = r.zenerOff ? `Zener éteinte : R1 ne fournit plus assez de courant de base (I_B = ${st.ibMA.toFixed(1)} mA), V_out s’effondre à ${r.vout.toFixed(2)} V.` : r.iz < 0.003 ? `Zener presque éteinte (I_Z = ${(r.iz * 1000).toFixed(1)} mA) : le courant de base du ballast lui vole son courant.` : st.tj > 150 && !(r.mode === 'none' && r.rl < 1) ? `T_j ≈ ${st.tj.toFixed(0)} °C : ${fW(st.pQ)} dans le ballast, le dissipateur de ${REG_RSA} K/W ne suffit plus.` : r.mode === 'none' && r.rl < 1 ? `Court-circuit sans limitation : ${r.i >= 9.99 ? '> 10' : r.i.toFixed(2)} A et ${fW(st.pQ)} dans Q1.` : undefined;
    const wAr = r.zenerOff ? `الزينر منطفئ: لم تعد R1 تزوّد تيار قاعدة كافياً (I_B = ${st.ibMA.toFixed(1)} mA)، وينهار V_out إلى ${r.vout.toFixed(2)} V.` : r.iz < 0.003 ? `الزينر شبه منطفئ (I_Z = ${(r.iz * 1000).toFixed(1)} mA): تيار قاعدة الموازن يسرق تياره.` : st.tj > 150 && !(r.mode === 'none' && r.rl < 1) ? `T_j ≈ ${st.tj.toFixed(0)} °C: ${fW(st.pQ)} في الموازن، ولم يعد مبدّد ${REG_RSA} K/W كافياً.` : r.mode === 'none' && r.rl < 1 ? `قصر دون تحديد: ${r.i >= 9.99 ? '> 10' : r.i.toFixed(2)} A و${fW(st.pQ)} في Q1.` : undefined;
    const wEn = r.zenerOff ? `Zener off: R1 no longer supplies enough base current (I_B = ${st.ibMA.toFixed(1)} mA), V_out collapses to ${r.vout.toFixed(2)} V.` : r.iz < 0.003 ? `Zener nearly off (I_Z = ${(r.iz * 1000).toFixed(1)} mA): the pass transistor’s base current steals its current.` : st.tj > 150 && !(r.mode === 'none' && r.rl < 1) ? `T_j ≈ ${st.tj.toFixed(0)} °C: ${fW(st.pQ)} in the pass transistor, the ${REG_RSA} K/W heatsink is no longer enough.` : r.mode === 'none' && r.rl < 1 ? `Short circuit with no limit: ${r.i >= 9.99 ? '> 10' : r.i.toFixed(2)} A and ${fW(st.pQ)} in Q1.` : undefined;
    const lt = r.limited ? 1 : 0;
    return {
      ...base,
      warningFr: wFr,
      warningAr: wAr,
      warningEn: wEn,
      statusFr: `${st.part} · V_out = ${r.vout.toFixed(2)} V · I = ${r.i.toFixed(2)} A · I_Z = ${(r.iz * 1000).toFixed(1)} mA · P_Q = ${fW(st.pQ)} · η = ${r.eff.toFixed(0)} %${lim ? ` · ${lim[0]}${lt ? ' active' : ''}` : ''}`,
      statusAr: `${st.part} · V_out = ${r.vout.toFixed(2)} V · I = ${r.i.toFixed(2)} A · I_Z = ${(r.iz * 1000).toFixed(1)} mA · P_Q = ${fW(st.pQ)} · η = ${r.eff.toFixed(0)} %${lim ? ` · ${lim[1]}${lt ? ' مفعّل' : ''}` : ''}`,
      statusEn: `${st.part} · V_out = ${r.vout.toFixed(2)} V · I = ${r.i.toFixed(2)} A · I_Z = ${(r.iz * 1000).toFixed(1)} mA · P_Q = ${fW(st.pQ)} · η = ${r.eff.toFixed(0)} %${lim ? ` · ${lim[2]}${lt ? ' active' : ''}` : ''}`,
    };
  }
  if (st.kind === 'par') {
    const q = st.par!;
    const pct = (q.i[0] / (q.i[0] + q.i[1])) * 100;
    const bad = q.runaway || pct > 65;
    return {
      ...base,
      warningFr: q.runaway ? `Emballement thermique : Q1 prend ${q.i[0].toFixed(2)} A sur ${st.iLoad.toFixed(1)} A et atteint ${q.tj[0].toFixed(0)} °C. Ajoutez des résistances de ballast.` : bad ? `Partage déséquilibré : Q1 porte ${pct.toFixed(0)} % du courant (${q.tj[0].toFixed(0)} °C contre ${q.tj[1].toFixed(0)} °C).` : undefined,
      warningAr: q.runaway ? `انفلات حراري: يأخذ Q1 ${q.i[0].toFixed(2)} A من ${st.iLoad.toFixed(1)} A ويبلغ ${q.tj[0].toFixed(0)} °C. أضف مقاومات موازنة.` : bad ? `تقاسم غير متوازن: يحمل Q1 ${pct.toFixed(0)} % من التيار (${q.tj[0].toFixed(0)} °C مقابل ${q.tj[1].toFixed(0)} °C).` : undefined,
      warningEn: q.runaway ? `Thermal runaway: Q1 takes ${q.i[0].toFixed(2)} A of ${st.iLoad.toFixed(1)} A and reaches ${q.tj[0].toFixed(0)} °C. Add ballast resistors.` : bad ? `Unbalanced sharing: Q1 carries ${pct.toFixed(0)} % of the current (${q.tj[0].toFixed(0)} °C vs ${q.tj[1].toFixed(0)} °C).` : undefined,
      statusFr: `2 × TIP41C · R_E = ${q.re} Ω · ${q.i[0].toFixed(2)} A / ${q.i[1].toFixed(2)} A · T_j ${q.tj[0].toFixed(0)} / ${q.tj[1].toFixed(0)} °C · P = ${fW(q.pTot)}`,
      statusAr: `2 × TIP41C · R_E = ${q.re} Ω · ${q.i[0].toFixed(2)} A / ${q.i[1].toFixed(2)} A · T_j ${q.tj[0].toFixed(0)} / ${q.tj[1].toFixed(0)} °C · P = ${fW(q.pTot)}`,
      statusEn: `2 × TIP41C · R_E = ${q.re} Ω · ${q.i[0].toFixed(2)} A / ${q.i[1].toFixed(2)} A · T_j ${q.tj[0].toFixed(0)} / ${q.tj[1].toFixed(0)} °C · P = ${fW(q.pTot)}`,
    };
  }
  if (st.kind === 'soa') {
    const o = st.soa!;
    const why: Record<string, [string, string, string]> = {
      ic: ['I_C > 6 A', 'I_C > 6 A', 'I_C > 6 A'],
      vce: ['V_CE > V_CEO = 100 V', 'V_CE > V_CEO = 100 V', 'V_CE > V_CEO = 100 V'],
      sb: [`second claquage : au-delà de 30 V, I_C max = ${o.iSb.toFixed(2)} A alors que P = ${fW(o.p)} < 65 W`, `الانهيار الثانوي: فوق 30 V يكون I_C الأقصى ${o.iSb.toFixed(2)} A رغم أن P = ${fW(o.p)} < 65 W`, `second breakdown: above 30 V, max I_C = ${o.iSb.toFixed(2)} A even though P = ${fW(o.p)} < 65 W`],
      pd: ['P > 65 W', 'P > 65 W', 'P > 65 W'],
      thermal: [`T_j ≈ ${o.tj.toFixed(0)} °C > 150 °C`, `T_j ≈ ${o.tj.toFixed(0)} °C > 150 °C`, `T_j ≈ ${o.tj.toFixed(0)} °C > 150 °C`],
    };
    const w = o.limit ? why[o.limit] : null;
    return {
      ...base,
      warningFr: w ? `Hors SOA — ${w[0]}.` : o.tj > 125 ? `Dans la SOA, mais T_j ≈ ${o.tj.toFixed(0)} °C : marge thermique faible.` : undefined,
      warningAr: w ? `خارج SOA — ${w[1]}.` : o.tj > 125 ? `داخل SOA لكن T_j ≈ ${o.tj.toFixed(0)} °C: هامش حراري ضعيف.` : undefined,
      warningEn: w ? `Outside the SOA — ${w[2]}.` : o.tj > 125 ? `Inside the SOA, but T_j ≈ ${o.tj.toFixed(0)} °C: thin thermal margin.` : undefined,
      statusFr: `TIP41C · ${o.vce} V × ${o.ic.toFixed(2)} A = ${fW(o.p)} · R_th = ${o.rth.toFixed(2)} K/W · T_j ≈ ${o.tj.toFixed(0)} °C · ${o.inSoa ? 'dans la SOA' : 'hors SOA'}`,
      statusAr: `TIP41C · ${o.vce} V × ${o.ic.toFixed(2)} A = ${fW(o.p)} · R_th = ${o.rth.toFixed(2)} K/W · T_j ≈ ${o.tj.toFixed(0)} °C · ${o.inSoa ? 'داخل SOA' : 'خارج SOA'}`,
      statusEn: `TIP41C · ${o.vce} V × ${o.ic.toFixed(2)} A = ${fW(o.p)} · R_th = ${o.rth.toFixed(2)} K/W · T_j ≈ ${o.tj.toFixed(0)} °C · ${o.inSoa ? 'inside the SOA' : 'outside the SOA'}`,
    };
  }
  if (st.kind === 'low') {
    const mcu = st.ibMA > MCU_IMAX_MA;
    return {
      ...base,
      warningFr: mcu ? `I_B = ${st.ibMA.toFixed(0)} mA dépasse les ~${MCU_IMAX_MA} mA conseillés par broche de microcontrôleur : il faut un étage de commande.` : !st.saturated && st.iLoad > 0 ? `Q1 n’est pas saturé : β × I_B < I_charge, V_CE = ${st.vce.toFixed(2)} V et ${fW(st.pQ)} dissipés.${warmFr}` : hot ? warmFr.slice(3) : undefined,
      warningAr: mcu ? `I_B = ${st.ibMA.toFixed(0)} mA يتجاوز ~${MCU_IMAX_MA} mA المنصوح بها لمنفذ المتحكّم: تلزم مرحلة قيادة.` : !st.saturated && st.iLoad > 0 ? `Q1 غير مشبع: β × I_B < تيار الحمل، V_CE = ${st.vce.toFixed(2)} V و${fW(st.pQ)} مبدّدة.${warmAr}` : hot ? warmAr.slice(3) : undefined,
      warningEn: mcu ? `I_B = ${st.ibMA.toFixed(0)} mA exceeds the ~${MCU_IMAX_MA} mA advised per microcontroller pin: a driver stage is needed.` : !st.saturated && st.iLoad > 0 ? `Q1 is not saturated: β × I_B < I_load, V_CE = ${st.vce.toFixed(2)} V and ${fW(st.pQ)} dissipated.${warmEn}` : hot ? warmEn.slice(3) : undefined,
      statusFr: `${st.part} ${st.saturated ? 'saturé' : 'en régime linéaire'} · V_CE = ${st.vce.toFixed(2)} V · I = ${st.iLoad.toFixed(2)} A · P_Q = ${fW(st.pQ)}`,
      statusAr: `${st.part} ${st.saturated ? 'مشبع' : 'في المنطقة الخطية'} · V_CE = ${st.vce.toFixed(2)} V · I = ${st.iLoad.toFixed(2)} A · P_Q = ${fW(st.pQ)}`,
      statusEn: `${st.part} ${st.saturated ? 'saturated' : 'in linear region'} · V_CE = ${st.vce.toFixed(2)} V · I = ${st.iLoad.toFixed(2)} A · P_Q = ${fW(st.pQ)}`,
    };
  }
  if (st.kind === 'high') {
    const fol = st.part === 'TIP31C';
    return {
      ...base,
      warningFr: fol ? `Piège : l’émetteur suit la base moins V_BE → la charge ne reçoit que ${st.vLoad.toFixed(2)} V sur ${STAGE_U} V et Q1 dissipe ${fW(st.pQ)}.${warmFr}` : hot ? warmFr.slice(3) : undefined,
      warningAr: fol ? `فخ: الباعث يتبع القاعدة ناقص V_BE ← الحمل لا يتلقّى إلا ${st.vLoad.toFixed(2)} V من ${STAGE_U} V وQ1 يبدّد ${fW(st.pQ)}.${warmAr}` : hot ? warmAr.slice(3) : undefined,
      warningEn: fol ? `Trap: the emitter follows the base minus V_BE → the load only gets ${st.vLoad.toFixed(2)} V out of ${STAGE_U} V and Q1 dissipates ${fW(st.pQ)}.${warmEn}` : hot ? warmEn.slice(3) : undefined,
      statusFr: `${fol ? 'NPN suiveur' : 'PNP saturé'} · U_charge = ${st.vLoad.toFixed(2)} V · I = ${st.iLoad.toFixed(2)} A · P_Q = ${fW(st.pQ)}`,
      statusAr: `${fol ? 'NPN تابع' : 'PNP مشبع'} · U_الحمل = ${st.vLoad.toFixed(2)} V · I = ${st.iLoad.toFixed(2)} A · P_Q = ${fW(st.pQ)}`,
      statusEn: `${fol ? 'NPN follower' : 'Saturated PNP'} · U_load = ${st.vLoad.toFixed(2)} V · I = ${st.iLoad.toFixed(2)} A · P_Q = ${fW(st.pQ)}`,
    };
  }
  if (st.kind === 'push') {
    const thd = st.thdPct ?? 0;
    const bad = thd > 3;
    return {
      ...base,
      warningFr: bad ? `Distorsion de croisement : THD ≈ ${thd.toFixed(1)} % (zone morte ±${(0.6).toFixed(1)} V autour de zéro).` : undefined,
      warningAr: bad ? `تشوّه التقاطع: THD ≈ ${thd.toFixed(1)} % (منطقة ميتة ±0.6 V حول الصفر).` : undefined,
      warningEn: bad ? `Crossover distortion: THD ≈ ${thd.toFixed(1)} % (dead zone ±0.6 V around zero).` : undefined,
      statusFr: `Classe ${p.ppBias ?? 'B'} · ±${(st.voutPk ?? 0).toFixed(2)} V sur 8 Ω · P_out = ${fW(st.pLoad)} · THD ${thd.toFixed(thd < 1 ? 2 : 1)} % · I_repos ${(st.iqMA ?? 0).toFixed(1)} mA`,
      statusAr: `الصنف ${p.ppBias ?? 'B'} · ±${(st.voutPk ?? 0).toFixed(2)} V على 8 Ω · P_out = ${fW(st.pLoad)} · THD ${thd.toFixed(thd < 1 ? 2 : 1)} % · تيار الراحة ${(st.iqMA ?? 0).toFixed(1)} mA`,
      statusEn: `Class ${p.ppBias ?? 'B'} · ±${(st.voutPk ?? 0).toFixed(2)} V into 8 Ω · P_out = ${fW(st.pLoad)} · THD ${thd.toFixed(thd < 1 ? 2 : 1)} % · idle ${(st.iqMA ?? 0).toFixed(1)} mA`,
    };
  }
  const dir = p.hbDir ?? 'fwd';
  const dFr = dir === 'fwd' ? 'Avant Q1+Q4' : dir === 'rev' ? 'Arrière Q2+Q3' : dir === 'brake' ? 'Freinage Q3+Q4' : 'Roue libre';
  const dAr = dir === 'fwd' ? 'أمام Q1+Q4' : dir === 'rev' ? 'خلف Q2+Q3' : dir === 'brake' ? 'فرملة Q3+Q4' : 'دوران حر';
  const dEn = dir === 'fwd' ? 'Forward Q1+Q4' : dir === 'rev' ? 'Reverse Q2+Q3' : dir === 'brake' ? 'Brake Q3+Q4' : 'Coast';
  return {
    ...base,
    warningFr: p.hbTech === 'l298' && st.iLoad > 0 ? `L298 : ${st.vce.toFixed(2)} V perdus dans le pont, le moteur ne voit que ${st.vLoad.toFixed(2)} V.${warmFr}` : hot ? warmFr.slice(3) : undefined,
    warningAr: p.hbTech === 'l298' && st.iLoad > 0 ? `L298: ${st.vce.toFixed(2)} V تضيع في الجسر، والمحرك لا يرى إلا ${st.vLoad.toFixed(2)} V.${warmAr}` : hot ? warmAr.slice(3) : undefined,
    warningEn: p.hbTech === 'l298' && st.iLoad > 0 ? `L298: ${st.vce.toFixed(2)} V lost in the bridge, the motor only sees ${st.vLoad.toFixed(2)} V.${warmEn}` : hot ? warmEn.slice(3) : undefined,
    statusFr: `${dFr} · ${st.part} · chute ${st.vce.toFixed(2)} V · U_M = ${st.vLoad.toFixed(2)} V · pertes ${fW(st.pQ)}`,
    statusAr: `${dAr} · ${st.part} · هبوط ${st.vce.toFixed(2)} V · U_M = ${st.vLoad.toFixed(2)} V · ضياع ${fW(st.pQ)}`,
    statusEn: `${dEn} · ${st.part} · drop ${st.vce.toFixed(2)} V · U_M = ${st.vLoad.toFixed(2)} V · losses ${fW(st.pQ)}`,
  };
}
