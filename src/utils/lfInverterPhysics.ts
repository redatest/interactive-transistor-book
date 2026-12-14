// Cas pratique « Onduleur 600 W basse fréquence » : batterie 24 V (2 × 12 V plomb) → bus de découplage 4 × 2200 µF →
// pont en H de 4 interrupteurs, chacun fait de n IRF3205 en parallèle, piloté en SPWM unipolaire (contrôleur de type
// EG8010 + 2 × IR2110 : un bras découpe à f_sw, l'autre bascule à 50 Hz) → transformateur 50 Hz 14 V : 230 V dont
// l'inductance de fuite forme, avec le condensateur de sortie, le filtre LC → 230 V~ 50 Hz.
// Régime permanent par phaseurs (côté primaire), pertes et équilibre thermique par itération, saturation du noyau
// par une caractéristique ψ(i) à deux pentes. Unités SI.
import { BiText, Lang } from '../types';
import { VoltageCalcReport } from './voltageCalculations';
import { ScopePlot } from './inductorPhysics';

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });
const f1 = (x: number, d = 1) => x.toFixed(d);
const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));

export type LfProbe = 'spwm' | 'out' | 'share' | 'bat';
export type LfFault = 'none' | 'gate-open' | 'dc-bias' | 'cap-dry';
export type LfMode = 'run' | 'sag' | 'lowbat' | 'overload' | 'hot' | 'ocp' | 'ovp';

export const LF = {
  f: 50,
  vOut: 230,
  /** tension nominale du primaire (V eff) */
  vPri: 14,
  n: 230 / 14,
  /** résistance interne des deux batteries (Ω) */
  rBat: 0.012,
  /** câbles 25 mm², fusible et cosses (Ω) */
  rCable: 0.008,
  vCut: 21,
  vLowWarn: 22,
  vOvp: 31,
  cBus: 8.8e-3,
  /** ESR des 4 condensateurs en parallèle (Ω) */
  esr: 0.005,
  esrBad: 0.08,
  /** IRF3205 : R_DS(on) à 25 °C et coefficient de température (≈ ×2 à 175 °C) */
  rds25: 8e-3,
  kRds: 0.0067,
  /** dispersion de R_DS(on) des MOSFET d'un même interrupteur */
  spread: [-0.06, 0.04, 0.09, -0.02],
  /** charge de commutation Q_gs2 + Q_gd par MOSFET (C) et courant de grille effectif (A) */
  qsw: 60e-9,
  iGate: 1.0,
  qrr: 0.2e-6,
  rjc: 0.75,
  /** boîtier → radiateur avec isolant silicone (K/W) */
  rcs: 1.0,
  /** radiateur à convection naturelle (K/W) et air intérieur du coffret (°C) */
  rHs: 1.5,
  tAmb: 35,
  thsTrip: 85,
  tjMax: 175,
  /** cuivre du transformateur ramené au primaire (Ω) et inductance de fuite (H) */
  rCu: 0.016,
  lLeak: 10e-6,
  cOut: 4.7e-6,
  /** inductance magnétisante (H), pertes fer à 14 V (W), coude de saturation (× ψ nominal), pente saturée (÷) */
  lm: 37e-3,
  pCore: 12,
  satK: 1.25,
  satDiv: 40,
  pAux: 6,
  mMax: 0.97,
  iOcp: 180,
  pRated: 600,
  pTrip: 720,
  /** déséquilibre de commande de la panne « composante continue » */
  eps: 0.012,
  /** courant limite d'un IRF3205 (boîtier TO-220) (A) */
  iDevMax: 75,
};

export interface LfSimParams {
  chapterId: number;
  exampleId: string;
  /** tension à vide de la batterie (V) */
  vBat: number;
  /** puissance demandée par la charge sous 230 V (W) */
  pLoad: number;
  /** facteur de puissance de la charge (inductive) */
  pf: number;
  /** nombre de MOSFET en parallèle par interrupteur */
  nPar: number;
  /** fréquence de découpage (Hz) */
  fSw: number;
  probe: LfProbe;
  fault: LfFault;
}

export function createDefaultLfParams(o: Partial<LfSimParams> = {}): LfSimParams {
  return { chapterId: 1, exampleId: '', vBat: 25, pLoad: 600, pf: 1, nPar: 3, fSw: 20e3, probe: 'out', fault: 'none', ...o };
}

type C = [number, number];
const cAdd = (a: C, b: C): C => [a[0] + b[0], a[1] + b[1]];
const cMul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const cDiv = (a: C, b: C): C => {
  const d = b[0] * b[0] + b[1] * b[1];
  return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d];
};
const cAbs = (a: C) => Math.hypot(a[0], a[1]);
const cArg = (a: C) => Math.atan2(a[1], a[0]);

/** Fonction de Bessel J0 (série entière, x < 4). */
export function besselJ0(x: number) {
  let s = 0;
  let term = 1;
  for (let k = 0; k < 30; k++) {
    if (k > 0) term *= -((x / 2) ** 2) / (k * k);
    s += term;
  }
  return s;
}

/** R_DS(on) d'un IRF3205 à T_j. */
export const rdsAt = (tj: number, j = 0) => LF.rds25 * (1 + (LF.spread[j] ?? 0)) * (1 + LF.kRds * (tj - 25));

/** Courant magnétisant (A) pour un flux ψ (V·s) : linéaire puis pente saturée. */
export function magI(psi: number) {
  const psiS = (LF.satK * LF.vPri * Math.SQRT2) / (2 * Math.PI * LF.f);
  const a = Math.abs(psi);
  const i = a <= psiS ? a / LF.lm : psiS / LF.lm + (a - psiS) / (LF.lm / LF.satDiv);
  return Math.sign(psi) * i;
}

const NS = 360;
const meanMag = (psi0: number, psiPk: number) => {
  let s = 0;
  for (let j = 0; j < NS; j++) s += magI(psi0 - psiPk * Math.cos((2 * Math.PI * j) / NS));
  return s / NS;
};

export interface LfValues {
  vOut: number;
  k: number;
  m: number;
  pOut: number;
  pIn: number;
  eta: number;
  vTerm: number;
  vBusAvg: number;
  vBusMin: number;
  iBatAvg: number;
  iBatPk: number;
  iBatRms: number;
  /** part du courant à 100 Hz fournie par la batterie */
  hb: number;
  iPrms: number;
  iPpk: number;
  iDevPk: number;
  shares: number[];
  tj: number[];
  ths: number;
  rsw: number;
  tTr: number;
  pCond: number;
  pSw: number;
  pCu: number;
  pCore: number;
  pCable: number;
  pEsr: number;
  pMos: number;
  pLoss: number;
  thd: number;
  f0: number;
  iCapHf: number;
  ripBus: number;
  idc: number;
  imPk: number;
  phiDeg: number;
  nAct: number;
  s: number;
}

export interface LfWave {
  /** une période (ms) */
  t: number[];
  vOut: number[];
  iP: number[];
  iBat: number[];
  vBus: number[];
  /** courant de chaque MOSFET de l'interrupteur haut gauche */
  iDev: number[][];
}

export interface LfCard {
  label: BiText;
  value: string;
  tone: 'orange' | 'rose' | 'amber' | 'sky' | 'emerald' | 'indigo' | 'stone';
}

export interface LfSimReadout {
  mode: LfMode;
  running: boolean;
  v: LfValues;
  cards: LfCard[];
  status: BiText;
  warning?: BiText;
  plot: ScopePlot;
  wave: LfWave;
}

export function computeLfSimulation(p: LfSimParams): LfSimReadout {
  const w = 2 * Math.PI * LF.f;
  const n = LF.n;
  const cPri = LF.cOut * n * n;
  const nPar = Math.round(clamp(p.nPar, 1, 4));
  // un seul MOSFET par interrupteur et grille coupée : demi-pont inopérant (calcul mené comme s'il conduisait)
  const halfDead = p.fault === 'gate-open' && nPar === 1;
  const dead = p.fault === 'gate-open' && nPar > 1 ? 0 : -1;
  const nAct = nPar - (dead >= 0 ? 1 : 0);
  const esr = p.fault === 'cap-dry' ? LF.esrBad : LF.esr;
  const pf = clamp(p.pf, 0.3, 1);
  const phi = Math.acos(pf);
  const R = LF.rBat + LF.rCable;
  const zc: C = [esr, -1 / (2 * Math.PI * 2 * LF.f * LF.cBus)];
  const hbC = cDiv(zc, cAdd(zc, [R, 0]));
  const hb = cAbs(hbC);
  const hc = cAbs(cDiv([R, 0], cAdd(zc, [R, 0])));

  let tj = Array.from({ length: nPar }, () => 60);
  let ths = 50;
  let k = 1;
  let st = {
    shares: [] as number[],
    rsw: 0,
    ip: [0, 0] as C,
    ipn: [0, 0] as C,
    vinv: [0, 0] as C,
    iPrms: 0,
    iPpk: 0,
    imPk: 0,
    idc: 0,
    psi0: 0,
    pSw: 0,
    tTr: 0,
    pBus: 0,
    iBatAvg: 0,
    vBusAvg: p.vBat,
    vTerm: p.vBat,
    vBusMin: p.vBat,
    iBatPk: 0,
    m: 0,
    collapse: false,
    pEsr: 0,
    iCapHf: 0,
    pDev: [] as number[],
    s: 0,
  };
  for (let it = 0; it < 60; it++) {
    // --- interrupteur équivalent
    const g = tj.map((t, j) => (j === dead ? 0 : 1 / rdsAt(t, j)));
    const G = g.reduce((a, b) => a + b, 0);
    const rsw = G > 0 ? 1 / G : 1e3;
    const shares = g.map((x) => (G > 0 ? x / G : 0));
    const rser = LF.rCu + 2 * rsw;
    // --- phaseurs côté primaire (référence : tension primaire)
    const vp = LF.vPri * k;
    const pOut = p.pLoad * k * k;
    const iL = vp > 0 ? pOut / pf / vp : 0;
    const iload: C = [iL * Math.cos(-phi), iL * Math.sin(-phi)];
    const icap: C = [0, w * cPri * vp];
    const icore: C = [(LF.pCore * k * k) / Math.max(1e-6, vp), 0];
    const ipn = cAdd(cAdd(iload, icap), icore);
    const imag: C = [0, -vp / (w * LF.lm)];
    const ip = cAdd(ipn, imag);
    const vinv = cAdd([vp, 0], cMul(ip, [rser, w * LF.lLeak]));
    // --- courant primaire échantillonné (avec saturation et composante continue)
    const psiPk = (vp * Math.SQRT2) / w;
    const idc = p.fault === 'dc-bias' ? (LF.eps * st.vBusAvg) / (2 * rsw + LF.rCu / 2) : 0;
    let psi0 = 0;
    if (idc > 0) {
      let lo = 0;
      let hi = 50 * psiPk;
      for (let q = 0; q < 50; q++) {
        const mid = (lo + hi) / 2;
        if (meanMag(mid, psiPk) > idc) hi = mid;
        else lo = mid;
      }
      psi0 = (lo + hi) / 2;
    }
    const aN = cAbs(ipn) * Math.SQRT2;
    const phN = cArg(ipn);
    let s2 = 0;
    let ipk = 0;
    let imPk = 0;
    for (let j = 0; j < NS; j++) {
      const th = (2 * Math.PI * j) / NS;
      const im = magI(psi0 - psiPk * Math.cos(th));
      const i = aN * Math.sin(th + phN) + im;
      s2 += i * i;
      ipk = Math.max(ipk, Math.abs(i));
      imPk = Math.max(imPk, Math.abs(im));
    }
    const iPrms = Math.sqrt(s2 / NS);
    // --- commutation
    const tTr = (Math.max(1, nAct) * LF.qsw) / LF.iGate;
    const iAbs = (2 * Math.SQRT2 * iPrms) / Math.PI;
    const pSw = nAct > 0 ? st.vBusAvg * iAbs * tTr * p.fSw + 0.5 * st.vBusAvg * LF.qrr * nAct * p.fSw : 0;
    // --- condensateurs de bus : courant HF (découpage) et 100 Hz
    const m = (cAbs(vinv) * Math.SQRT2) / Math.max(1, st.vBusMin);
    const ang = cArg(vinv) - cArg(ip);
    let a1 = 0;
    let a2 = 0;
    for (let j = 0; j < 180; j++) {
      const th = ((j + 0.5) / 180) * Math.PI;
      const d = clamp(m, 0, 1) * Math.sin(th);
      const i = cAbs(ip) * Math.SQRT2 * Math.sin(th - ang);
      a1 += d * i * i;
      a2 += (d * i) ** 2;
    }
    const iCapHf = Math.sqrt(Math.max(0, a1 / 180 - a2 / 180));
    const sVA = cAbs(vinv) * cAbs(ip);
    const ir = sVA / Math.max(1, st.vBusAvg);
    const pEsr = (iCapHf ** 2 + (ir * hc) ** 2 / 2) * esr;
    // --- bilan côté bus et batterie
    const pBridge = vinv[0] * ip[0] + vinv[1] * ip[1] + (iPrms ** 2 - cAbs(ip) ** 2) * rser;
    const pBus = pBridge + pSw + pEsr + LF.pAux;
    const disc = p.vBat * p.vBat - 4 * R * pBus;
    const collapse = disc < 0;
    const iBatAvg = collapse ? p.vBat / (2 * R) : (p.vBat - Math.sqrt(disc)) / (2 * R);
    const vTerm = p.vBat - LF.rBat * iBatAvg;
    const vBusAvg = p.vBat - R * iBatAvg;
    const iBatPk = iBatAvg + ir * hb;
    const vBusMin = p.vBat - R * iBatPk;
    const mNeed = (cAbs(vinv) * Math.SQRT2) / Math.max(1, vBusMin);
    // --- pertes par MOSFET et thermique
    const pDev = tj.map((t, j) => (j === dead ? 0 : (iPrms ** 2 / 2) * shares[j] ** 2 * rdsAt(t, j) + pSw / (4 * Math.max(1, nAct))));
    const pMos = 4 * pDev.reduce((a, b) => a + b, 0);
    const thsN = LF.tAmb + LF.rHs * pMos;
    ths = ths + 0.5 * (thsN - ths);
    tj = tj.map((t, j) => t + 0.5 * (ths + pDev[j] * (LF.rjc + LF.rcs) - t));
    // --- régulation : réduire la tension si l'indice de modulation sature
    const kN = mNeed > LF.mMax ? k * (LF.mMax / mNeed) ** 0.8 : Math.min(1, k * (LF.mMax / mNeed) ** 0.8);
    k = clamp(kN, 0.05, 1);
    st = { shares, rsw, ip, ipn, vinv, iPrms, iPpk: ipk, imPk, idc, psi0, pSw, tTr, pBus, iBatAvg, vBusAvg, vTerm, vBusMin, iBatPk, m: Math.min(mNeed, LF.mMax), collapse, pEsr, iCapHf, pDev, s: sVA };
  }

  const pOut = p.pLoad * k * k;
  const vOut = LF.vOut * k;
  const R2 = st.iBatAvg;
  const iBatRms = Math.sqrt(R2 * R2 + ((st.iBatPk - st.iBatAvg) ** 2) / 2);
  const pCable = iBatRms ** 2 * LF.rCable;
  const pCond = 2 * st.rsw * st.iPrms ** 2;
  const pCu = LF.rCu * st.iPrms ** 2;
  const pCore = LF.pCore * k * k;
  const pMos = 4 * st.pDev.reduce((a, b) => a + b, 0);
  const pIn = st.pBus + pCable;
  // --- filtre LC (fuite + C ramené) et taux de distorsion
  const f0 = 1 / (2 * Math.PI * Math.sqrt(LF.lLeak * cPri));
  const wh = 2 * Math.PI * p.fSw;
  const vp = LF.vPri * k;
  const zcap: C = [0, -1 / (wh * cPri)];
  const iL = pOut > 0 ? pOut / pf / vp : 0;
  let zpar = zcap;
  if (iL > 1e-6) {
    const zl: C = [(vp / iL) * pf, (vp / iL) * Math.sin(phi) * (wh / w)];
    zpar = cDiv(cMul(zcap, zl), cAdd(zcap, zl));
  }
  const h = cAbs(cDiv(zpar, cAdd(zpar, [LF.rCu + 2 * st.rsw, wh * LF.lLeak])));
  const vh = (2 / Math.PI) * st.vBusAvg * Math.abs(besselJ0((st.m * Math.PI) / 2));
  const thd = vp > 0 ? (vh * h) / Math.SQRT2 / vp : 0;
  const ripBus = st.iPpk * esr + (st.iPpk * 0.25) / (LF.cBus * p.fSw);
  const iDevPk = st.iPpk * Math.max(...st.shares);

  // --- mode
  let mode: LfMode = k < 220 / 230 ? 'sag' : 'run';
  if (st.iPpk > LF.iOcp) mode = 'ocp';
  if (ths > LF.thsTrip) mode = 'hot';
  if (pOut > LF.pTrip) mode = 'overload';
  if (st.collapse || st.vBusAvg < LF.vCut) mode = 'lowbat';
  if (halfDead) mode = 'ocp';
  if (p.vBat > LF.vOvp) mode = 'ovp';
  const running = mode === 'run' || mode === 'sag';

  const v: LfValues = {
    vOut: running ? vOut : 0,
    k,
    m: st.m,
    pOut: running ? pOut : 0,
    pIn: running ? pIn : 0,
    eta: running && pIn > 0 ? pOut / pIn : 0,
    vTerm: running ? st.vTerm : p.vBat,
    vBusAvg: running ? st.vBusAvg : p.vBat,
    vBusMin: running ? st.vBusMin : p.vBat,
    iBatAvg: running ? st.iBatAvg : 0,
    iBatPk: running ? st.iBatPk : 0,
    iBatRms: running ? iBatRms : 0,
    hb,
    iPrms: st.iPrms,
    iPpk: st.iPpk,
    iDevPk,
    shares: st.shares,
    tj,
    ths,
    rsw: st.rsw,
    tTr: st.tTr,
    pCond,
    pSw: st.pSw,
    pCu,
    pCore,
    pCable,
    pEsr: st.pEsr,
    pMos,
    pLoss: pIn - pOut,
    thd,
    f0,
    iCapHf: st.iCapHf,
    ripBus,
    idc: st.idc,
    imPk: st.imPk,
    phiDeg: (phi * 180) / Math.PI,
    nAct: halfDead ? 0 : nAct,
    s: st.s,
  };

  // --- formes d'onde sur une période
  const W: LfWave = { t: [], vOut: [], iP: [], iBat: [], vBus: [], iDev: st.shares.map(() => []) };
  const NW = 200;
  const psiPk = (vp * Math.SQRT2) / w;
  const aN = cAbs(st.ipn) * Math.SQRT2;
  const phN = cArg(st.ipn);
  const sPh = cArg(st.vinv) - cArg(st.ip);
  for (let j = 0; j <= NW; j++) {
    const th = (2 * Math.PI * j) / NW;
    W.t.push((j / NW) * 20);
    if (!running) {
      W.vOut.push(0);
      W.iP.push(0);
      W.iBat.push(0);
      W.vBus.push(p.vBat);
      W.iDev.forEach((a) => a.push(0));
      continue;
    }
    const ipi = aN * Math.sin(th + phN) + magI(st.psi0 - psiPk * Math.cos(th));
    W.vOut.push(vOut * Math.SQRT2 * Math.sin(th));
    W.iP.push(ipi);
    // puissance instantanée : P − S·cos(2θ − φ) ; la batterie en fournit la part hb
    const ib = st.iBatAvg - (st.iBatPk - st.iBatAvg) * Math.cos(2 * th - sPh);
    W.iBat.push(ib);
    W.vBus.push(p.vBat - R * ib);
    W.iDev.forEach((a, q) => a.push(th < Math.PI ? Math.max(0, ipi) * st.shares[q] : 0));
  }
  const cards = buildCards(p, v, mode, running);
  const { status, warning } = buildStatus(p, v, mode);
  return { mode, running, v, cards, status, warning, plot: buildPlot(p, v, W, running), wave: W };
}

export const fmtA = (a: number) => (Math.abs(a) < 1 ? `${(a * 1e3).toFixed(0)} mA` : `${a.toPrecision(3)} A`);
export const fmtW = (x: number) => (x < 1 ? `${(x * 1e3).toFixed(0)} mW` : `${x.toPrecision(3)} W`);
const fmtHz = (f: number) => (f >= 1e3 ? `${(f / 1e3).toPrecision(3)} kHz` : `${f.toFixed(0)} Hz`);

function buildCards(p: LfSimParams, v: LfValues, mode: LfMode, running: boolean): LfCard[] {
  const tjMax = Math.max(...v.tj);
  return [
    { label: bi('Sortie (THD)', 'المخرج (THD)', 'Output (THD)'), value: running ? `${f1(v.vOut, 0)} V · ${f1(v.thd * 100, 1)} %` : '0 V', tone: mode === 'sag' ? 'amber' : running ? 'sky' : 'rose' },
    { label: bi('Puissance sortie / batterie', 'قدرة المخرج / البطارية', 'Output / battery power'), value: running ? `${fmtW(v.pOut)} / ${fmtW(v.pIn)}` : '—', tone: 'indigo' },
    { label: bi('Rendement', 'المردود', 'Efficiency'), value: running && v.pIn > 1 ? `${f1(v.eta * 100, 1)} %` : '—', tone: 'emerald' },
    { label: bi('Batterie : moyen / crête', 'البطارية: المتوسّط / الذروة', 'Battery: mean / peak'), value: running ? `${f1(v.iBatAvg, 1)} / ${f1(v.iBatPk, 0)} A` : '0 A', tone: 'amber' },
    { label: bi('Indice de modulation', 'مؤشّر التضمين', 'Modulation index'), value: `m = ${f1(v.m, 2)}`, tone: v.m >= LF.mMax - 1e-3 ? 'rose' : 'stone' },
    { label: bi('Primaire : eff. / crête', 'الابتدائي: الفعّال / الذروة', 'Primary: rms / peak'), value: `${f1(v.iPrms, 1)} / ${f1(v.iPpk, 0)} A`, tone: v.iPpk > LF.iOcp ? 'rose' : 'orange' },
    { label: bi('MOSFET : T_j max / radiateur', 'MOSFET: ‏T_j القصوى / المبدّد', 'MOSFET: max T_j / heatsink'), value: `${f1(tjMax, 0)} / ${f1(v.ths, 0)} °C`, tone: v.ths > LF.thsTrip || tjMax > 150 ? 'rose' : tjMax > 110 ? 'amber' : 'stone' },
    { label: bi('Pertes MOSFET (cond. + com.)', 'ضياعات MOSFET (توصيل + تبديل)', 'MOSFET losses (cond. + sw.)'), value: `${fmtW(v.pCond)} + ${fmtW(v.pSw)}`, tone: 'orange' },
  ];
  void p;
}

function buildStatus(p: LfSimParams, v: LfValues, mode: LfMode): { status: BiText; warning?: BiText } {
  const warns: BiText[] = [];
  const tjMax = Math.max(...v.tj);
  if (p.fault === 'gate-open')
    warns.push(
      v.nAct === 0
        ? bi(
            'Grille de l’unique MOSFET de l’interrupteur haut gauche coupée : une alternance manque, le transformateur voit une tension continue et la protection de surintensité coupe tout.',
            'بوابة MOSFET الوحيد في المفتاح العلوي الأيسر مقطوعة: تغيب نصف موجة فيرى المحوّل جهداً مستمراً وتقطع حماية فرط التيار كلّ شيء.',
            'Gate of the only MOSFET in the top-left switch open: one half-cycle is missing, the transformer sees DC and the overcurrent protection shuts everything down.'
          )
        : bi(
            `Grille de Q1 coupée (résistance de grille ouverte) : Q1 ne conduit plus, les ${v.nAct} autres MOSFET de l’interrupteur se partagent ${f1(v.iPpk, 0)} A crête (${f1(v.iDevPk, 0)} A chacun au pire). Leur T_j monte à ${f1(tjMax, 0)} °C, Q1 reste plus froid que ses voisins sur le même radiateur : c’est le MOSFET le plus froid qui est en panne.`,
            `بوابة Q1 مقطوعة (مقاومة البوابة مفتوحة): لم يعد Q1 يوصّل، ويتقاسم الـ ${v.nAct} الآخرون ${f1(v.iPpk, 0)} A ذروةً (${f1(v.iDevPk, 0)} A لكلّ منها في أسوأ الحالات). ترتفع T_j إلى ${f1(tjMax, 0)} °C بينما يبقى Q1 أبرد من جيرانه على المبدّد نفسه: الترانزستور الأبرد هو المعطوب.`,
            `Q1 gate open (gate resistor open): Q1 no longer conducts, the other ${v.nAct} MOSFETs share ${f1(v.iPpk, 0)} A peak (${f1(v.iDevPk, 0)} A each at worst). Their T_j rises to ${f1(tjMax, 0)} °C while Q1 stays cooler than its neighbours on the same heatsink: the coolest MOSFET is the faulty one.`
          )
    );
  if (p.fault === 'dc-bias')
    warns.push(
      bi(
        `Commande dissymétrique (${f1(LF.eps * 100, 1)} % de rapport cyclique en plus sur une alternance) : ${f1(LF.eps * v.vBusAvg, 2)} V continus sur un primaire de quelques mΩ font circuler ${f1(v.idc, 1)} A continus. Le noyau sature d’un côté : pics de ${f1(v.iPpk, 0)} A au lieu de ${f1(v.iPrms * Math.SQRT2, 0)} A, transformateur qui ronfle et chauffe.`,
        `قيادة غير متناظرة (${f1(LF.eps * 100, 1)} % زيادة في نسبة الدور على نصف موجة): ‏${f1(LF.eps * v.vBusAvg, 2)} V مستمرّة على ابتدائي ببضعة mΩ تمرّر ${f1(v.idc, 1)} A مستمرّة. يتشبّع النواة من جهة: ذرى ${f1(v.iPpk, 0)} A بدل ${f1(v.iPrms * Math.SQRT2, 0)} A، ومحوّل يطنّ ويسخن.`,
        `Asymmetric drive (${f1(LF.eps * 100, 1)} % extra duty on one half-cycle): ${f1(LF.eps * v.vBusAvg, 2)} V DC across a primary of a few mΩ drives ${f1(v.idc, 1)} A DC. The core saturates on one side: ${f1(v.iPpk, 0)} A peaks instead of ${f1(v.iPrms * Math.SQRT2, 0)} A, the transformer hums and heats.`
      )
    );
  if (p.fault === 'cap-dry')
    warns.push(
      bi(
        `Condensateurs de bus asséchés (ESR ${f1(LF.esrBad * 1e3, 0)} mΩ au lieu de ${f1(LF.esr * 1e3, 0)} mΩ) : ondulation de découpage de ${f1(v.ripBus, 1)} V crête-à-crête sur le bus et ${fmtW(v.pEsr)} dissipés dans les condensateurs, qui gonflent. Les surtensions aux bornes des MOSFET augmentent.`,
        `مكثّفات الخط جافّة (ESR ‏${f1(LF.esrBad * 1e3, 0)} mΩ بدل ${f1(LF.esr * 1e3, 0)} mΩ): تموّج تقطيع ${f1(v.ripBus, 1)} V من القمّة إلى القمّة على الخط و${fmtW(v.pEsr)} تتبدّد في المكثّفات فتنتفخ. وتزداد فوق الجهود على MOSFET.`,
        `Dried-out bus capacitors (ESR ${f1(LF.esrBad * 1e3, 0)} mΩ instead of ${f1(LF.esr * 1e3, 0)} mΩ): ${f1(v.ripBus, 1)} V peak-to-peak switching ripple on the bus and ${fmtW(v.pEsr)} dissipated in the capacitors, which bulge. Voltage spikes across the MOSFETs increase.`
      )
    );
  if (v.iDevPk > LF.iDevMax && mode !== 'ocp')
    warns.push(bi(`${f1(v.iDevPk, 0)} A crête dans un seul IRF3205 : au-delà des ${LF.iDevMax} A admis par les broches du TO-220.`, `${f1(v.iDevPk, 0)} A ذروةً في IRF3205 واحد: فوق ${LF.iDevMax} A التي تتحمّلها أطراف TO-220.`, `${f1(v.iDevPk, 0)} A peak in a single IRF3205: above the ${LF.iDevMax} A the TO-220 leads allow.`));
  if (tjMax > 150 && mode !== 'hot') warns.push(bi(`T_j = ${f1(tjMax, 0)} °C : marge thermique épuisée.`, `‏T_j = ${f1(tjMax, 0)} °C: نفد الهامش الحراري.`, `T_j = ${f1(tjMax, 0)} °C: thermal margin used up.`));
  if (mode === 'run' && v.vTerm < LF.vLowWarn) warns.push(bi(`Batterie à ${f1(v.vTerm, 1)} V sous charge : alarme de batterie faible (coupure à ${LF.vCut} V).`, `البطارية عند ${f1(v.vTerm, 1)} V تحت الحمل: إنذار بطارية ضعيفة (القطع عند ${LF.vCut} V).`, `Battery at ${f1(v.vTerm, 1)} V under load: low-battery alarm (cut-off at ${LF.vCut} V).`));
  const warning = warns.length ? { fr: warns.map((x) => x.fr).join(' '), ar: warns.map((x) => x.ar).join(' '), en: warns.map((x) => x.en).join(' ') } : undefined;
  const st: Record<LfMode, BiText> = {
    run: bi(
      `${f1(v.vOut, 0)} V~ 50 Hz, ${fmtW(v.pOut)} : la batterie fournit ${f1(v.iBatAvg, 1)} A en moyenne (${f1(v.iBatPk, 0)} A en crête, à 100 Hz), m = ${f1(v.m, 2)}, rendement ${f1(v.eta * 100, 1)} %.`,
      `${f1(v.vOut, 0)} V~ ‏50 Hz، ${fmtW(v.pOut)}: تقدّم البطارية ${f1(v.iBatAvg, 1)} A في المتوسّط (${f1(v.iBatPk, 0)} A ذروةً عند 100 Hz)، ‏m = ${f1(v.m, 2)}، المردود ${f1(v.eta * 100, 1)} %.`,
      `${f1(v.vOut, 0)} V~ 50 Hz, ${fmtW(v.pOut)}: the battery supplies ${f1(v.iBatAvg, 1)} A on average (${f1(v.iBatPk, 0)} A peak, at 100 Hz), m = ${f1(v.m, 2)}, efficiency ${f1(v.eta * 100, 1)} %.`
    ),
    sag: bi(
      `Indice de modulation en butée (m = ${LF.mMax}) : le bus ne descend qu’à ${f1(v.vBusMin, 1)} V en crête de courant, la sortie tombe à ${f1(v.vOut, 0)} V.`,
      `مؤشّر التضمين في حدّه (m = ${LF.mMax}): ينزل الخط إلى ${f1(v.vBusMin, 1)} V عند ذروة التيار، فينخفض المخرج إلى ${f1(v.vOut, 0)} V.`,
      `Modulation index at its limit (m = ${LF.mMax}): the bus drops to ${f1(v.vBusMin, 1)} V at the current peak, the output falls to ${f1(v.vOut, 0)} V.`
    ),
    lowbat: bi(
      `Coupure batterie faible : sous cette charge, le bus tomberait sous ${LF.vCut} V (10,5 V par batterie). L’onduleur s’arrête pour ne pas sulfater les batteries.`,
      `قطع البطارية الضعيفة: تحت هذا الحمل سينزل الخط تحت ${LF.vCut} V (10,5 V لكلّ بطارية). يتوقّف العاكس كي لا تتكبرت البطاريتان.`,
      `Low-battery cut-off: under this load the bus would fall below ${LF.vCut} V (10.5 V per battery). The inverter stops to avoid sulphating the batteries.`
    ),
    overload: bi(
      `Surcharge : ${fmtW(p.pLoad * v.k * v.k)} > ${LF.pTrip} W (120 % du nominal). L’onduleur coupe sa sortie.`,
      `حمل زائد: ${fmtW(p.pLoad * v.k * v.k)} > ${LF.pTrip} W (120 % من الاسمي). يقطع العاكس مخرجه.`,
      `Overload: ${fmtW(p.pLoad * v.k * v.k)} > ${LF.pTrip} W (120 % of rating). The inverter shuts its output down.`
    ),
    hot: bi(
      `Sécurité thermique : le radiateur atteindrait ${f1(v.ths, 0)} °C (> ${LF.thsTrip} °C), le thermostat du radiateur arrête l’onduleur.`,
      `حماية حرارية: سيبلغ المبدّد ${f1(v.ths, 0)} °C (> ${LF.thsTrip} °C)، فيوقف منظّم حرارة المبدّد العاكس.`,
      `Thermal protection: the heatsink would reach ${f1(v.ths, 0)} °C (> ${LF.thsTrip} °C), the heatsink thermostat stops the inverter.`
    ),
    ocp: bi(
      `Protection de surintensité : ${v.nAct === 0 ? 'demi-pont inopérant' : `${f1(v.iPpk, 0)} A crête > ${LF.iOcp} A`} sur le shunt du pont. Les IR2110 sont bloqués (broche SD).`,
      `حماية فرط التيار: ${v.nAct === 0 ? 'نصف جسر معطّل' : `${f1(v.iPpk, 0)} A ذروةً > ${LF.iOcp} A`} على مقاومة قياس الجسر. تُحجَب IR2110 (الطرف SD).`,
      `Overcurrent protection: ${v.nAct === 0 ? 'half-bridge inoperative' : `${f1(v.iPpk, 0)} A peak > ${LF.iOcp} A`} on the bridge shunt. The IR2110s are disabled (SD pin).`
    ),
    ovp: bi(`Surtension batterie : ${f1(p.vBat, 1)} V > ${LF.vOvp} V, l’onduleur refuse de démarrer.`, `فرط جهد البطارية: ${f1(p.vBat, 1)} V > ${LF.vOvp} V، يرفض العاكس الإقلاع.`, `Battery overvoltage: ${f1(p.vBat, 1)} V > ${LF.vOvp} V, the inverter refuses to start.`),
  };
  return { status: st[mode], warning };
}

const DEV_COL = ['#f43f5e', '#f97316', '#0ea5e9', '#10b981'];

function buildPlot(p: LfSimParams, v: LfValues, W: LfWave, running: boolean): ScopePlot {
  const time = bi('Temps', 'الزمن', 'Time');
  const pts = (ys: number[]) => W.t.map((t, j) => [t, ys[j]] as [number, number]);
  if (p.probe === 'spwm') {
    // une période complète au vrai f_sw : bras en SPWM (0 / ±V_bus) et tension primaire filtrée
    const vab: [number, number][] = [];
    const vf: [number, number][] = [];
    const T = 1e3 / p.fSw;
    const nP = Math.round(20 / T);
    const vb = v.vBusAvg;
    for (let c = 0; c < nP; c++) {
      const t0 = c * T;
      const th = (2 * Math.PI * (t0 + T / 2)) / 20;
      const s = Math.sin(th);
      const d = running ? v.m * Math.abs(s) : 0;
      const lvl = (s >= 0 ? 1 : -1) * vb;
      const a = t0 + (T * (1 - d)) / 2;
      const b = a + d * T;
      vab.push([t0, 0], [a, 0], [a, lvl], [b, lvl], [b, 0]);
    }
    for (let j = 0; j <= 200; j++) {
      const t = (j / 200) * 20;
      vf.push([t, running ? (v.vOut / LF.n) * Math.SQRT2 * Math.sin((2 * Math.PI * t) / 20) : 0]);
    }
    return {
      title: bi(`SPWM unipolaire à ${fmtHz(p.fSw)} : tension du pont v_AB et tension primaire filtrée`, `SPWM أحادي القطب عند ${fmtHz(p.fSw)}: جهد الجسر v_AB والجهد الابتدائي المرشَّح`, `Unipolar SPWM at ${fmtHz(p.fSw)}: bridge voltage v_AB and filtered primary voltage`),
      xLabel: time,
      xUnit: 'ms',
      traces: [
        { label: 'v_AB', color: '#f97316', unit: 'V', points: vab },
        { label: 'v_prim', color: '#0ea5e9', unit: 'V', points: vf },
      ],
    };
  }
  if (p.probe === 'share') {
    return {
      title: bi(`Partage du courant entre les ${p.nPar} IRF3205 de l’interrupteur haut gauche (une alternance)`, `تقاسم التيار بين ${p.nPar} IRF3205 في المفتاح العلوي الأيسر (نصف موجة)`, `Current sharing between the ${p.nPar} IRF3205s of the top-left switch (one half-cycle)`),
      xLabel: time,
      xUnit: 'ms',
      traces: W.iDev.map((a, q) => ({ label: `Q${q + 1}`, color: DEV_COL[q], unit: 'A', points: pts(a).filter(([t]) => t <= 10.001), dashed: q === 0 && p.fault === 'gate-open' })),
    };
  }
  if (p.probe === 'bat') {
    return {
      title: bi('Batterie : courant (ondulation à 100 Hz) et tension du bus', 'البطارية: التيار (تموّج عند 100 Hz) وجهد الخط', 'Battery: current (100 Hz ripple) and bus voltage'),
      xLabel: time,
      xUnit: 'ms',
      traces: [
        { label: 'i_bat', color: '#f59e0b', unit: 'A', points: pts(W.iBat) },
        { label: 'v_bus', color: '#8b5cf6', unit: 'V', points: pts(W.vBus) },
      ],
    };
  }
  return {
    title: bi('Sortie 230 V~ et courant primaire du transformateur', 'المخرج 230 V~ والتيار الابتدائي للمحوّل', '230 V~ output and transformer primary current'),
    xLabel: time,
    xUnit: 'ms',
    traces: [
      { label: 'v_out', color: '#0ea5e9', unit: 'V', points: pts(W.vOut) },
      { label: 'i_prim', color: '#f43f5e', unit: 'A', points: pts(W.iP) },
    ],
  };
}

export function buildLfReport(p: LfSimParams, sim: LfSimReadout, lang: Lang): VoltageCalcReport {
  const v = sim.v;
  const L = (fr: string, ar: string, en: string) => ({ fr, ar, en })[lang];
  return {
    headerTitle: L('Calculs : onduleur 600 W basse fréquence', 'الحسابات: عاكس 600 W منخفض التردد', 'Calculations: 600 W low-frequency inverter'),
    summaryEquation: `${f1(p.vBat, 1)} V · ${p.pLoad.toFixed(0)} W · cos φ ${f1(p.pf, 2)} · ${p.nPar}×IRF3205 · ${fmtHz(p.fSw)}`,
    steps: [
      { label: L('Rapport du transformateur', 'نسبة المحوّل', 'Transformer ratio'), formula: 'n = V_out / V_prim', substitution: `230 / ${LF.vPri}`, result: `n = ${f1(LF.n, 2)}`, tone: 'sky' },
      { label: L('Courant primaire', 'التيار الابتدائي', 'Primary current'), formula: 'I_p ≈ n·P / (V_out·cos φ) + I_C + I_m', substitution: `${f1(LF.n, 2)} × ${p.pLoad.toFixed(0)} / (230 × ${f1(p.pf, 2)}) + …`, result: `${f1(v.iPrms, 1)} A eff`, tone: 'amber' },
      { label: L('Courant batterie', 'تيار البطارية', 'Battery current'), formula: 'I_bat = P_in / V_bus ; crête = I_bat + h·S/V_bus', substitution: `${fmtW(v.pIn)} / ${f1(v.vBusAvg, 2)} V, h = ${f1(v.hb, 2)}`, result: `${f1(v.iBatAvg, 1)} A / ${f1(v.iBatPk, 0)} A`, tone: 'amber' },
      { label: L('Indice de modulation', 'مؤشّر التضمين', 'Modulation index'), formula: 'm = √2·|V_inv| / V_bus,min', substitution: `V_bus,min = ${f1(v.vBusMin, 2)} V`, result: `m = ${f1(v.m, 2)}`, tone: 'sky' },
      { label: L('Conduction (4 interrupteurs)', 'التوصيل (4 مفاتيح)', 'Conduction (4 switches)'), formula: 'P = 2·I_p²·R_DS(on)/n', substitution: `2 × ${f1(v.iPrms, 1)}² × ${f1(v.rsw * 1e3, 2)} mΩ`, result: fmtW(v.pCond), tone: 'rose' },
      { label: L('Commutation', 'التبديل', 'Switching'), formula: 'P = V_bus·|i|_moy·t_c·f_sw + ½V_bus·Q_rr·n·f_sw', substitution: `t_c = n·Q_sw/I_G = ${f1(v.tTr * 1e9, 0)} ns`, result: fmtW(v.pSw), tone: 'rose' },
      { label: L('Filtre LC (fuite + C)', 'مرشّح LC (التسرّب + C)', 'LC filter (leakage + C)'), formula: 'f₀ = 1 / 2π√(L_f·n²C)', substitution: `${f1(LF.lLeak * 1e6, 0)} µH, ${f1(LF.cOut * 1e6, 1)} µF × ${f1(LF.n ** 2, 0)}`, result: `${fmtHz(v.f0)} · THD ${f1(v.thd * 100, 1)} %`, tone: 'emerald' },
      { label: L('Radiateur et jonction', 'المبدّد والوصلة', 'Heatsink and junction'), formula: 'T_r = T_a + R_r·ΣP ; T_j = T_r + P·(R_jc + R_cs)', substitution: `${LF.tAmb} + ${LF.rHs} × ${fmtW(v.pMos)}`, result: `${f1(v.ths, 0)} / ${f1(Math.max(...v.tj), 0)} °C`, tone: Math.max(...v.tj) > 150 ? 'rose' : 'emerald' },
    ],
  };
}
