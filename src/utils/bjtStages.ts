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

export const BJT_STAGE_EXAMPLES = new Set(['bjt-lowside', 'bjt-highside', 'push-pull', 'bjt-hbridge']);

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
  kind: 'low' | 'high' | 'push' | 'bridge';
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

export function computeBjtStage(p: SimParams): BjtStageDetail {
  switch (p.exampleId) {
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
