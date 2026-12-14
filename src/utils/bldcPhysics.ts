// Cas pratique « Variateur BLDC triphasé » (ESC 24 V, 200 W) :
//   onduleur 6 × IRF1405, commande six-step par capteurs Hall, MLI sur le transistor haut (H-PWM, redressement
//   synchrone), condensateur de bus 470 µF, limitation de courant logicielle, déclenchement matériel à 40 A.
// Moteur : 4 paires de pôles, f.é.m. trapézoïdale (K_e entre phases = 0,06 V·s/rad), R = 0,12 Ω et L = 0,15 mH par phase.
// Le régime permanent est obtenu en cherchant la vitesse où le couple moyen (simulation électrique moyennée sur la MLI)
// équilibre la charge. Les formes d'onde sont simulées dans le temps ; le zoom MLI est simulé à part, à pleine résolution.
// Unités SI.
import { BiText, Lang } from '../types';
import { VoltageCalcReport } from './voltageCalculations';
import { ScopePlot } from './inductorPhysics';

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });
const f1 = (x: number, d = 1) => x.toFixed(d);

export type BlProbe = 'currents' | 'emf' | 'hall' | 'pwm';
export type BlFault = 'none' | 'hall-fail' | 'fet-short' | 'cap-esr';
export type BlMode = 'idle' | 'run' | 'limit' | 'stall' | 'trip';

export const BL = {
  pp: 4,
  ke: 0.06, // V·s/rad entre phases (= K_t en N·m/A)
  rPh: 0.12,
  lPh: 0.15e-3,
  tf0: 0.02, // frottement sec (N·m)
  bVisc: 1e-4, // frottement visqueux (N·m·s/rad)
  rds: 5.3e-3, // IRF1405 à 25 °C
  kRds: 0.007,
  tsw: 80e-9,
  vDiode: 0.7,
  iLim: 20,
  iTrip: 40,
  cBus: 470e-6,
  esrOk: 0.03,
  esrBad: 0.6,
  rthCap: 40,
  capMax: 105,
  rthJc: 0.75,
  rthCs: 0.5,
  rthHs: 2.0,
  tAmb: 25,
  tjMax: 175,
  pAux: 0.8,
};

export interface BlSimParams {
  chapterId: number;
  exampleId: string;
  vbat: number;
  /** rapport cyclique demandé par la poignée (0…1) */
  duty: number;
  /** couple de charge (N·m) */
  load: number;
  fsw: number;
  probe: BlProbe;
  fault: BlFault;
}

export function createDefaultBlParams(o: Partial<BlSimParams> = {}): BlSimParams {
  return { chapterId: 1, exampleId: '', vbat: 24, duty: 0.8, load: 0.3, fsw: 20e3, probe: 'currents', fault: 'none', ...o };
}

export interface BlWave {
  /** angle électrique (°) */
  th: number[];
  ia: number[];
  ib: number[];
  ic: number[];
  ea: number[];
  eb: number[];
  ec: number[];
  va: number[];
  ha: number[];
  hb: number[];
  hc: number[];
  step: number[];
  /** zoom MLI */
  zt: number[];
  zv: number[];
  zi: number[];
  zbus: number[];
}

export interface BlValues {
  dEff: number;
  omega: number;
  rpm: number;
  fe: number;
  torque: number;
  ripple: number;
  iPh: number;
  iPhPk: number;
  iBat: number;
  pIn: number;
  pMech: number;
  eta: number;
  pFet: number;
  pFetHot: number;
  tj: number;
  tHs: number;
  iCapRms: number;
  pCap: number;
  tCap: number;
  dVbus: number;
  dI: number;
  esr: number;
  /** pertes cuivre du moteur (W) */
  pCu: number;
}

export interface BlCard {
  label: BiText;
  value: string;
  tone: 'orange' | 'rose' | 'amber' | 'sky' | 'emerald' | 'indigo' | 'stone';
}

export interface BlSimReadout {
  mode: BlMode;
  v: BlValues;
  cards: BlCard[];
  status: BiText;
  warning?: BiText;
  plot: ScopePlot;
  wave: BlWave;
}

// ------------------------------------------------------------------ f.é.m., Hall, commutation

/** Forme trapézoïdale normalisée (±1, plateaux de 120°) en fonction de l'angle électrique (°). */
export function trap(deg: number) {
  const a = ((deg % 360) + 360) % 360;
  if (a < 30) return a / 30;
  if (a < 150) return 1;
  if (a < 210) return 1 - (a - 150) / 30;
  if (a < 330) return -1;
  return -1 + (a - 330) / 30;
}

/** Signaux Hall idéaux (décalés de 30° : les fronts tombent au milieu des rampes de f.é.m.). */
export function hallOf(deg: number): [number, number, number] {
  const h = (off: number) => ((((deg - 30 - off) % 360) + 360) % 360 < 180 ? 1 : 0);
  return [h(0), h(120), h(240)];
}

/** Pas de commutation : phase haute, phase basse (0 = A, 1 = B, 2 = C). */
export const STEPS: [number, number][] = [
  [0, 1], // A+ B−
  [0, 2], // A+ C−
  [1, 2], // B+ C−
  [1, 0], // B+ A−
  [2, 0], // C+ A−
  [2, 1], // C+ B−
];

/** Table Hall → pas, construite à partir des milieux de secteurs (comme on l'étalonne sur un vrai moteur). */
const HALL_TABLE: Record<number, number> = (() => {
  const t: Record<number, number> = {};
  for (let k = 0; k < 6; k++) {
    const mid = 60 + 60 * k; // milieu du pas k (30° + 60k … 90° + 60k)
    const [a, b, c] = hallOf(mid);
    t[a * 4 + b * 2 + c] = k;
  }
  return t;
})();

/** Index de l'échantillon le plus proche d'un angle électrique donné. */
export function idxAt(th: number[], deg: number) {
  let best = 0;
  for (let j = 1; j < th.length; j++) if (Math.abs(th[j] - deg) < Math.abs(th[best] - deg)) best = j;
  return best;
}

export const hallCode = (h: [number, number, number]) => h[0] * 4 + h[1] * 2 + h[2];

function stepOf(deg: number, fault: BlFault): number {
  const h = hallOf(deg);
  if (fault === 'hall-fail') h[1] = 0; // capteur B : sortie collée à 0 (pull-up coupé / capteur claqué)
  const s = HALL_TABLE[hallCode(h)];
  return s === undefined ? -1 : s;
}

const rdsAt = (tj: number) => BL.rds * (1 + BL.kRds * (tj - 25));

// ------------------------------------------------------------------ simulation électrique moyennée

interface ElecResult {
  te: number;
  teMin: number;
  teMax: number;
  iPh: number;
  iPk: number;
  iBat: number;
  i2: number;
  W?: BlWave;
}

function simElec(p: BlSimParams, d: number, omega: number, rds: number, stepsPer: number, nPer: number, record: boolean): ElecResult {
  const we = BL.pp * omega;
  const tel = (2 * Math.PI) / we;
  const dt = tel / stepsPer;
  const r = BL.rPh + rds;
  const L = BL.lPh;
  const V = p.vbat;
  const kE = (BL.ke / 2) * omega;
  const i = [0, 0, 0];
  let te = 0;
  let teMin = Infinity;
  let teMax = -Infinity;
  let iAbs = 0;
  let iPk = 0;
  let iBat = 0;
  let i2 = 0;
  let nRec = 0;
  const W: BlWave = { th: [], ia: [], ib: [], ic: [], ea: [], eb: [], ec: [], va: [], ha: [], hb: [], hc: [], step: [], zt: [], zv: [], zi: [], zbus: [] };
  const dec = Math.max(1, Math.round(stepsPer / 720));
  const v = [0, 0, 0];
  const e = [0, 0, 0];
  for (let per = 0; per < nPer; per++) {
    const last = per === nPer - 1;
    for (let n = 0; n < stepsPer; n++) {
      const deg = (360 * n) / stepsPer;
      for (let x = 0; x < 3; x++) e[x] = kE * trap(deg - 120 * x);
      const s = stepOf(deg, p.fault);
      const hi = s >= 0 ? STEPS[s][0] : -1;
      const lo = s >= 0 ? STEPS[s][1] : -1;
      const S: number[] = [];
      for (let x = 0; x < 3; x++) {
        if (x === hi) v[x] = d * V;
        else if (x === lo) v[x] = 0;
        else if (i[x] > 1e-9) v[x] = -BL.vDiode;
        else if (i[x] < -1e-9) v[x] = V + BL.vDiode;
        else continue;
        S.push(x);
      }
      let vn = 0;
      if (S.length >= 2) {
        vn = S.reduce((a, x) => a + v[x] - r * i[x] - e[x], 0) / S.length;
        // une phase flottante sans courant ne s'allume par ses diodes que si sa tension sort de [−0,7 ; V + 0,7]
        for (let x = 0; x < 3; x++) {
          if (S.includes(x)) continue;
          const vt = e[x] + vn;
          if (vt > V + BL.vDiode || vt < -BL.vDiode) {
            v[x] = vt > V ? V + BL.vDiode : -BL.vDiode;
            S.push(x);
            vn = S.reduce((a, y) => a + v[y] - r * i[y] - e[y], 0) / S.length;
          }
        }
        for (const x of S) {
          // R·i implicite : stable même quand dt dépasse τ = L/R (très basse vitesse)
          const ni = (i[x] + ((v[x] - e[x] - vn) / L) * dt) / (1 + (r * dt) / L);
          const fl = x !== hi && x !== lo;
          i[x] = fl && ni * i[x] < 0 ? 0 : ni;
        }
        // Σi = 0 (corrige la dérive numérique)
        const m = (i[0] + i[1] + i[2]) / 3;
        for (const x of S) i[x] -= (m * 3) / S.length;
      } else {
        i[0] = i[1] = i[2] = 0;
      }
      if (!last) continue;
      const pe = e[0] * i[0] + e[1] * i[1] + e[2] * i[2];
      const tq = omega > 0 ? pe / omega : 0;
      te += tq;
      teMin = Math.min(teMin, tq);
      teMax = Math.max(teMax, tq);
      const ih = hi >= 0 ? i[hi] : 0;
      iAbs += hi >= 0 ? Math.abs(ih) : 0;
      iBat += hi >= 0 ? ih * d : 0;
      // diodes de roue libre côté bus (phase flottante vers +V)
      for (let x = 0; x < 3; x++) if (x !== hi && x !== lo && i[x] < 0) iBat += i[x];
      i2 += (i[0] ** 2 + i[1] ** 2 + i[2] ** 2) / 3;
      iPk = Math.max(iPk, Math.abs(i[0]), Math.abs(i[1]), Math.abs(i[2]));
      nRec++;
      if (record && n % dec === 0) {
        const h = hallOf(deg);
        if (p.fault === 'hall-fail') h[1] = 0;
        W.th.push(deg);
        W.ia.push(i[0]);
        W.ib.push(i[1]);
        W.ic.push(i[2]);
        W.ea.push(e[0]);
        W.eb.push(e[1]);
        W.ec.push(e[2]);
        // tension de la borne A (moyenne sur la MLI) ; flottante : e_A + v_n
        W.va.push(S.includes(0) ? v[0] : e[0] + vn);
        W.ha.push(h[0]);
        W.hb.push(h[1]);
        W.hc.push(h[2]);
        W.step.push(s);
      }
    }
  }
  return { te: te / nRec, teMin, teMax, iPh: iAbs / nRec, iPk, iBat: iBat / nRec, i2: i2 / nRec, W: record ? W : undefined };
}

/** Couple résistant total à la vitesse ω. */
const tLoad = (p: BlSimParams, omega: number) => (omega > 0 || p.load > 0 ? p.load + BL.tf0 + BL.bVisc * omega : 0);

/** Vitesse de régime pour un rapport cyclique donné (dichotomie sur le couple moyen). */
function solveSpeed(p: BlSimParams, d: number, rds: number) {
  const wMax = (d * p.vbat) / BL.ke;
  if (wMax < 1) return 0;
  const f = (w: number) => simElec(p, d, w, rds, 700, 3, false).te - tLoad(p, w);
  // en dessous de ~3 rad/s (30 tr/min) on considère le moteur comme calé
  let lo = Math.max(0.01 * wMax, 3);
  if (lo >= wMax) return 0;
  let hi = wMax;
  if (f(lo) <= 0) return 0;
  for (let k = 0; k < 20; k++) {
    const m = 0.5 * (lo + hi);
    if (f(m) > 0) lo = m;
    else hi = m;
  }
  return 0.5 * (lo + hi);
}

// ------------------------------------------------------------------ calcul principal

function zoomPwm(p: BlSimParams, d: number, omega: number, iMid: number, rds: number, esr: number): Pick<BlWave, 'zt' | 'zv' | 'zi' | 'zbus'> & { dI: number; dV: number } {
  // paire de phases en conduction au milieu d'un pas : L_LL di/dt = v − e_LL − R_LL i
  const LL = 2 * BL.lPh;
  const RL = 2 * (BL.rPh + rds);
  // f.é.m. vue en moyenne : celle qui donne I_moyen = iMid avec la tension moyenne D·V (régime établi sur la MLI)
  const eLL = d * p.vbat - RL * iMid;
  void omega;
  const T = 1 / p.fsw;
  const dt = T / 400;
  // départ au creux du triangle théorique pour éviter une dérive lente (τ = L/R ≫ T)
  let i = Math.max(0, iMid - (p.vbat * d * (1 - d) * T) / (2 * LL));
  let vc = p.vbat;
  const iAvg = iMid * d;
  const Z = { zt: [] as number[], zv: [] as number[], zi: [] as number[], zbus: [] as number[] };
  let iMin = Infinity;
  let iMax = -Infinity;
  let vMin = Infinity;
  let vMax = -Infinity;
  for (let k = 0; k < 400 * 8; k++) {
    const ph = (k % 400) / 400;
    const on = ph < d;
    const vbus = vc - esr * ((on ? i : 0) - iAvg);
    const vt = on ? vbus : 0;
    i += ((vt - eLL - RL * i) / LL) * dt;
    if (i < 0) i = 0;
    // la batterie (avec son câble) fournit le courant moyen, le condensateur fournit la différence
    vc += (-(on ? i : 0) + iAvg) / BL.cBus * dt;
    vc += (p.vbat - vc) * (dt / 2e-3);
    if (k >= 400 * 4) {
      iMin = Math.min(iMin, i);
      iMax = Math.max(iMax, i);
      vMin = Math.min(vMin, vbus);
      vMax = Math.max(vMax, vbus);
      if (k % 2 === 0) {
        Z.zt.push(((k - 1600) * dt) * 1e6);
        Z.zv.push(vt);
        Z.zi.push(i);
        Z.zbus.push(vbus);
      }
    }
  }
  return { ...Z, dI: iMax - iMin, dV: vMax - vMin };
}

export function computeBlSimulation(p: BlSimParams): BlSimReadout {
  const esr = p.fault === 'cap-esr' ? BL.esrBad : BL.esrOk;
  let mode: BlMode = 'run';
  let d = Math.max(0, Math.min(1, p.duty));
  let tj = 40;
  let omega = 0;
  let e: ElecResult = { te: 0, teMin: 0, teMax: 0, iPh: 0, iPk: 0, iBat: 0, i2: 0 };
  if (p.fault === 'fet-short' && d > 0.005) mode = 'trip';
  else if (d < 0.02) mode = 'idle';
  if (mode === 'run') {
    // deux passes pour coupler R_DS(on) et T_j
    for (let pass = 0; pass < 2; pass++) {
      const rds = rdsAt(tj);
      omega = solveSpeed(p, d, rds);
      if (omega > 0) e = simElec(p, d, omega, rds, 900, 3, false);
      // limitation de courant : on réduit D jusqu'à I_phase = I_lim
      const iDem = omega > 0 ? e.iPh : (d * p.vbat) / (2 * (BL.rPh + rds));
      if (iDem > BL.iLim) {
        let lo = 0;
        let hi = d;
        for (let k = 0; k < 14; k++) {
          const m = 0.5 * (lo + hi);
          const w = solveSpeed(p, m, rds);
          const ii = w > 0 ? simElec(p, m, w, rds, 600, 3, false).iPh : (m * p.vbat) / (2 * (BL.rPh + rds));
          if (ii > BL.iLim) hi = m;
          else lo = m;
        }
        d = lo;
        omega = solveSpeed(p, d, rds);
        mode = 'limit';
      }
      if (omega <= 0) mode = 'stall';
      tj = Math.min(400, tjOf(p, d, omega, e, rds).tj);
    }
  }
  const rds = rdsAt(tj);
  const stallI = mode === 'stall' ? (d * p.vbat) / (2 * (BL.rPh + rds)) : 0;
  const rec = mode === 'run' || mode === 'limit' ? simElec(p, d, omega, rds, 1440, 3, true) : null;
  if (rec) e = rec;
  if (mode === 'stall') e = { te: Math.min(p.load + BL.tf0, BL.ke * stallI), teMin: 0, teMax: 0, iPh: stallI, iPk: stallI, iBat: stallI * d, i2: (2 / 3) * stallI ** 2 };
  const th = tjOf(p, d, omega, e, rds);
  const W: BlWave = rec?.W ?? staticWave(p, mode, stallI);
  const z = mode === 'run' || mode === 'limit' || mode === 'stall' ? zoomPwm(p, d, omega, Math.max(e.iPh, stallI), rds, esr) : { zt: [0, 1], zv: [0, 0], zi: [0, 0], zbus: [p.vbat, p.vbat], dI: 0, dV: 0 };
  W.zt = z.zt;
  W.zv = z.zv;
  W.zi = z.zi;
  W.zbus = z.zbus;
  const iCapRms = Math.max(e.iPh, stallI) * Math.sqrt(Math.max(0, d * (1 - d)));
  const pCap = iCapRms ** 2 * esr;
  const pMech = omega * e.te;
  const pIn = p.vbat * Math.max(0, e.iBat) + BL.pAux;
  const v: BlValues = {
    dEff: d,
    omega,
    rpm: (omega * 60) / (2 * Math.PI),
    fe: (BL.pp * omega) / (2 * Math.PI),
    torque: e.te,
    ripple: e.te > 0.01 ? (e.teMax - e.teMin) / e.te : 0,
    iPh: Math.max(e.iPh, stallI),
    iPhPk: e.iPk,
    iBat: pIn / p.vbat,
    pIn,
    pMech: Math.max(0, pMech - (BL.tf0 + BL.bVisc * omega) * omega),
    eta: 0,
    pFet: th.pFet,
    pFetHot: th.pHot,
    tj: th.tj,
    tHs: th.tHs,
    iCapRms,
    pCap,
    tCap: Math.min(150, BL.tAmb + pCap * BL.rthCap),
    dVbus: z.dV,
    dI: z.dI,
    esr,
    pCu: 3 * BL.rPh * e.i2,
  };
  v.eta = pIn > 0 && v.pMech > 0 ? (omega * p.load) / pIn : 0;
  if (mode === 'run' && th.tj > BL.tjMax) mode = 'trip';
  const cards = buildCards(p, v, mode);
  const { status, warning } = buildStatus(p, v, mode);
  return { mode, v, cards, status, warning, plot: buildPlot(p, v, W), wave: W };
}

function tjOf(p: BlSimParams, d: number, omega: number, e: ElecResult, rds: number) {
  // chaque bras : 1/3 du temps en haut (MLI), 1/3 en bas (conduction pleine)
  const i = e.iPh;
  const iRms2 = i * i;
  const pHigh = (iRms2 * rds * d + 0.5 * p.vbat * i * BL.tsw * p.fsw * 2) / 3;
  const pLowSync = (iRms2 * rds * (1 - d)) / 3; // redressement synchrone pendant le temps mort de la MLI
  const pLow = (iRms2 * rds) / 3 + pLowSync;
  const pFet = 3 * (pHigh + pLow);
  const tHs = BL.tAmb + pFet * BL.rthHs;
  const pHot = Math.max(pHigh, pLow);
  void omega;
  return { pFet, pHot, tHs, tj: tHs + pHot * (BL.rthJc + BL.rthCs) };
}

function staticWave(p: BlSimParams, mode: BlMode, iSt: number): BlWave {
  const W: BlWave = { th: [], ia: [], ib: [], ic: [], ea: [], eb: [], ec: [], va: [], ha: [], hb: [], hc: [], step: [], zt: [], zv: [], zi: [], zbus: [] };
  for (let k = 0; k <= 360; k += 2) {
    const h = hallOf(60);
    W.th.push(k);
    W.ia.push(mode === 'stall' ? iSt : 0);
    W.ib.push(mode === 'stall' ? -iSt : 0);
    W.ic.push(0);
    W.ea.push(0);
    W.eb.push(0);
    W.ec.push(0);
    W.va.push(mode === 'stall' ? p.duty * p.vbat : 0);
    W.ha.push(h[0]);
    W.hb.push(p.fault === 'hall-fail' ? 0 : h[1]);
    W.hc.push(h[2]);
    W.step.push(0);
  }
  return W;
}

export const fmtW = (w: number) => (w < 1 ? `${(w * 1e3).toFixed(0)} mW` : w < 100 ? `${w.toPrecision(3)} W` : `${w.toFixed(0)} W`);
export const fmtA = (a: number) => (Math.abs(a) < 1 ? `${(a * 1e3).toFixed(0)} mA` : `${a.toPrecision(3)} A`);
export const fmtHz = (f: number) => (f >= 1e3 ? `${+(f / 1e3).toPrecision(3)} kHz` : `${f.toFixed(0)} Hz`);

function buildCards(p: BlSimParams, v: BlValues, mode: BlMode): BlCard[] {
  const on = mode === 'run' || mode === 'limit';
  return [
    { label: bi('Vitesse', 'السرعة', 'Speed'), value: `${f1(v.rpm, 0)} tr/min`, tone: mode === 'stall' ? 'rose' : 'sky' },
    { label: bi('Couple moyen', 'متوسّط العزم', 'Mean torque'), value: `${f1(v.torque, 3)} N·m`, tone: 'indigo' },
    { label: bi('Ondulation de couple', 'تموّج العزم', 'Torque ripple'), value: on ? `${f1(v.ripple * 100, 0)} %` : '—', tone: v.ripple > 0.8 ? 'rose' : v.ripple > 0.4 ? 'amber' : 'emerald' },
    { label: bi('Courant de phase', 'تيار الطور', 'Phase current'), value: fmtA(v.iPh), tone: mode === 'limit' || mode === 'stall' ? 'rose' : 'orange' },
    { label: bi('Courant batterie', 'تيار البطارية', 'Battery current'), value: fmtA(v.iBat), tone: 'amber' },
    { label: bi('Rendement', 'المردود', 'Efficiency'), value: on && v.eta > 0 ? `${f1(v.eta * 100, 1)} %` : '—', tone: 'emerald' },
    { label: bi(`T_j MOSFET (max ${BL.tjMax} °C)`, `T_j ‏MOSFET (الأقصى ${BL.tjMax} °C)`, `MOSFET T_j (max ${BL.tjMax} °C)`), value: `${f1(v.tj, 0)} °C`, tone: v.tj > BL.tjMax ? 'rose' : v.tj > 110 ? 'amber' : 'stone' },
    { label: bi('Condensateur de bus', 'مكثّف الخط', 'Bus capacitor'), value: `${v.tCap >= 150 ? "> 150" : f1(v.tCap, 0)} °C · ${fmtW(v.pCap)}`, tone: v.tCap > BL.capMax ? 'rose' : v.tCap > 60 ? 'amber' : 'stone' },
  ];
}

function buildStatus(p: BlSimParams, v: BlValues, mode: BlMode): { status: BiText; warning?: BiText } {
  if (mode === 'trip' && p.fault === 'fet-short')
    return {
      status: bi('Déclenchement matériel : le comparateur de surintensité coupe les pilotes au premier pas A+.', 'فصل عتادي: يقطع مقارن التيار الزائد المشغّلات عند أول خطوة A+.', 'Hardware trip: the overcurrent comparator shuts the drivers down at the first A+ step.'),
      warning: bi(`Q2 (bas A) en court-circuit : dès que Q1 (haut A) conduit, le bus ${p.vbat} V est court-circuité. Le courant dépasse ${BL.iTrip} A en quelques microsecondes.`, `Q2 (أسفل A) في قصر: ما إن يوصل Q1 (أعلى A) حتى يُقصَر خط ${p.vbat} V. يتجاوز التيار ${BL.iTrip} A في بضع ميكروثوانٍ.`, `Q2 (low A) shorted: as soon as Q1 (high A) conducts, the ${p.vbat} V bus is shorted. Current exceeds ${BL.iTrip} A within microseconds.`),
    };
  if (mode === 'trip')
    return {
      status: bi(`Surchauffe : T_j ${f1(v.tj, 0)} °C > ${BL.tjMax} °C, les MOSFET sont coupés.`, `ارتفاع الحرارة: ‏T_j ${f1(v.tj, 0)} °C > ${BL.tjMax} °C، فتُقطع MOSFET.`, `Overheating: T_j ${f1(v.tj, 0)} °C > ${BL.tjMax} °C, the MOSFETs are shut off.`),
    };
  if (mode === 'idle') return { status: bi('Poignée à zéro : pilotes au repos, moteur libre.', 'المقبض عند الصفر: المشغّلات في الراحة والمحرّك حرّ.', 'Throttle at zero: drivers idle, motor coasting.') };
  const warns: BiText[] = [];
  if (p.fault === 'hall-fail') warns.push(bi(`Capteur Hall B collé à 0 : trois secteurs sur six sont mal décodés (dont un code invalide). Ondulation de couple ${f1(v.ripple * 100, 0)} %, pointes de ${fmtA(v.iPhPk)}.`, `حسّاس Hall B عالق عند 0: تُفكّ ثلاثة قطاعات من ستّة بشكل خاطئ (منها رمز غير صالح). تموّج العزم ${f1(v.ripple * 100, 0)} % وذروات ${fmtA(v.iPhPk)}.`, `Hall sensor B stuck at 0: three sectors out of six are mis-decoded (one as an invalid code). Torque ripple ${f1(v.ripple * 100, 0)} %, peaks of ${fmtA(v.iPhPk)}.`));
  if (p.fault === 'cap-esr') warns.push(bi(`Condensateur de bus desséché (ESR ${BL.esrBad} Ω) : ${f1(v.dVbus, 1)} V d’ondulation sur le bus et ${fmtW(v.pCap)} dans le condensateur${v.tCap > BL.capMax ? ` : au-delà de ${BL.capMax} °C, il gonfle puis ouvre son évent` : `, qui monte à ${f1(v.tCap, 0)} °C`}.`, `مكثّف الخط جافّ (ESR ‏${BL.esrBad} Ω): تموّج ${f1(v.dVbus, 1)} V على الخط و${fmtW(v.pCap)} في المكثّف${v.tCap > BL.capMax ? `: فوق ${BL.capMax} °C ينتفخ ثم ينفتح صمّام أمانه` : ` الذي يصعد إلى ${f1(v.tCap, 0)} °C`}.`, `Dried-out bus capacitor (ESR ${BL.esrBad} Ω): ${f1(v.dVbus, 1)} V of ripple on the bus and ${fmtW(v.pCap)} in the capacitor${v.tCap > BL.capMax ? `: above ${BL.capMax} °C it bulges, then its vent opens` : `, which reaches ${f1(v.tCap, 0)} °C`}.`));
  if (mode === 'limit') warns.push(bi(`Limitation de courant : D réduit à ${f1(v.dEff * 100, 0)} % pour tenir ${BL.iLim} A par phase.`, `تحديد التيار: خُفّضت D إلى ${f1(v.dEff * 100, 0)} % للحفاظ على ${BL.iLim} A لكل طور.`, `Current limit: D cut to ${f1(v.dEff * 100, 0)} % to hold ${BL.iLim} A per phase.`));
  if (mode === 'stall') warns.push(bi(`Moteur bloqué : la charge dépasse le couple disponible à ${BL.iLim} A (${f1(BL.ke * BL.iLim, 2)} N·m). Sans f.é.m., toute la puissance part en chaleur : ${fmtW(v.pCu)} dans le bobinage.`, `المحرّك مُعطَّل: يتجاوز الحمل العزم المتاح عند ${BL.iLim} A ‏(${f1(BL.ke * BL.iLim, 2)} N·m). يجري التيار دون ق.د.ك. فتتحوّل القدرة كلّها إلى حرارة: ${fmtW(v.pCu)} في اللفّ.`, `Motor stalled: the load exceeds the torque available at ${BL.iLim} A (${f1(BL.ke * BL.iLim, 2)} N·m). Current flows with no back-EMF: all the power turns into heat: ${fmtW(v.pCu)} in the winding.`));
  const status =
    mode === 'stall'
      ? bi(`Bloqué : ${fmtA(v.iPh)} dans deux phases, 0 tr/min.`, `مُعطَّل: ‏${fmtA(v.iPh)} في طورين و0 دورة/د.`, `Stalled: ${fmtA(v.iPh)} in two phases, 0 rpm.`)
      : bi(
          `${f1(v.rpm, 0)} tr/min sous ${f1(v.torque, 2)} N·m : ${fmtW(p.load * v.omega)} utiles, ${fmtA(v.iBat)} à la batterie.`,
          `${f1(v.rpm, 0)} دورة/د تحت ${f1(v.torque, 2)} N·m: ‏${fmtW(p.load * v.omega)} مفيدة و${fmtA(v.iBat)} من البطارية.`,
          `${f1(v.rpm, 0)} rpm at ${f1(v.torque, 2)} N·m: ${fmtW(p.load * v.omega)} useful, ${fmtA(v.iBat)} from the battery.`
        );
  const warning = warns.length ? { fr: warns.map((x) => x.fr).join(' '), ar: warns.map((x) => x.ar).join(' '), en: warns.map((x) => x.en).join(' ') } : undefined;
  return { status, warning };
}

function buildPlot(p: BlSimParams, v: BlValues, w: BlWave): ScopePlot {
  const ang = bi('Angle électrique', 'الزاوية الكهربائية', 'Electrical angle');
  const pts = (ys: number[], off = 0) => w.th.map((x, k) => [x, ys[k] + off] as [number, number]);
  if (p.probe === 'emf')
    return {
      title: bi('F.é.m. trapézoïdales des trois phases et tension de la borne A', 'ق.د.ك. شبه المنحرفة للأطوار الثلاثة وجهد الطرف A', 'Trapezoidal back-EMFs of the three phases and terminal A voltage'),
      xLabel: ang,
      xUnit: '°',
      traces: [
        { label: 'e_A', color: '#ef4444', unit: 'V', points: pts(w.ea) },
        { label: 'e_B', color: '#22c55e', unit: 'V', points: pts(w.eb) },
        { label: 'e_C', color: '#3b82f6', unit: 'V', points: pts(w.ec) },
        { label: 'v_A', color: '#a8a29e', unit: 'V', points: pts(w.va), dashed: true },
      ],
    };
  if (p.probe === 'hall')
    return {
      title: bi('Capteurs Hall (décalés pour la lisibilité) et pas de commutation 0…5', 'حسّاسات Hall (مزاحة للوضوح) وخطوة التبديل 0…5', 'Hall sensors (offset for readability) and commutation step 0…5'),
      xLabel: ang,
      xUnit: '°',
      traces: [
        { label: 'H_A', color: '#ef4444', unit: '', points: pts(w.ha, 6) },
        { label: 'H_B', color: '#22c55e', unit: '', points: pts(w.hb, 4) },
        { label: 'H_C', color: '#3b82f6', unit: '', points: pts(w.hc, 2) },
        { label: 'pas', color: '#f59e0b', unit: '', points: w.th.map((x, k) => [x, w.step[k] < 0 ? -1 : w.step[k] / 5] as [number, number]) },
      ],
    };
  if (p.probe === 'pwm')
    return {
      title: bi('Zoom MLI au milieu d’un pas : borne haute, courant de la paire, tension du bus', 'تكبير MLI في منتصف خطوة: الطرف العلوي وتيار الزوج وجهد الخط', 'PWM zoom mid-step: high terminal, pair current, bus voltage'),
      xLabel: bi('Temps', 'الزمن', 'Time'),
      xUnit: 'µs',
      traces: [
        { label: 'v_haut', color: '#f97316', unit: 'V', points: w.zt.map((x, k) => [x, w.zv[k]] as [number, number]) },
        { label: 'v_bus', color: '#a855f7', unit: 'V', points: w.zt.map((x, k) => [x, w.zbus[k]] as [number, number]) },
        { label: 'i_phase ×1', color: '#0ea5e9', unit: 'A', points: w.zt.map((x, k) => [x, w.zi[k]] as [number, number]) },
      ],
    };
  return {
    title: bi('Courants des trois phases sur une période électrique', 'تيارات الأطوار الثلاثة على دور كهربائي', 'Three phase currents over one electrical period'),
    xLabel: ang,
    xUnit: '°',
    traces: [
      { label: 'i_A', color: '#ef4444', unit: 'A', points: pts(w.ia) },
      { label: 'i_B', color: '#22c55e', unit: 'A', points: pts(w.ib) },
      { label: 'i_C', color: '#3b82f6', unit: 'A', points: pts(w.ic) },
    ],
  };
}

export function buildBlReport(p: BlSimParams, sim: BlSimReadout, lang: Lang): VoltageCalcReport {
  const v = sim.v;
  const L = (fr: string, ar: string, en: string) => ({ fr, ar, en })[lang];
  const rds = BL.rds * (1 + BL.kRds * (v.tj - 25));
  const rLL = 2 * (BL.rPh + rds);
  return {
    headerTitle: L('Calculs : variateur BLDC six-step', 'الحسابات: متحكّم BLDC بستّ خطوات', 'Calculations: six-step BLDC drive'),
    summaryEquation: `${p.vbat} V · D ${f1(p.duty * 100, 0)} % · ${p.load} N·m · MLI ${fmtHz(p.fsw)}`,
    steps: [
      { label: L('Courant pour le couple de charge', 'التيار لعزم الحمل', 'Current for the load torque'), formula: 'I = (T_L + T_f + B·ω) / K_t', substitution: `(${p.load} + ${BL.tf0} + ${BL.bVisc}·${f1(v.omega, 0)}) / ${BL.ke}`, result: fmtA((p.load + BL.tf0 + BL.bVisc * v.omega) / BL.ke), tone: 'amber' },
      { label: L('Vitesse (modèle continu)', 'السرعة (النموذج المستمر)', 'Speed (DC model)'), formula: 'ω = (D·V − R_LL·I) / K_e', substitution: `(${f1(v.dEff, 2)}×${p.vbat} − ${f1(rLL, 3)}×${f1(v.iPh, 2)}) / ${BL.ke}`, result: `${f1((v.dEff * p.vbat - rLL * v.iPh) / BL.ke, 0)} rad/s`, tone: 'sky' },
      { label: L('Vitesse simulée', 'السرعة المحاكاة', 'Simulated speed'), formula: 'n = 60·ω / 2π', substitution: `60 × ${f1(v.omega, 1)} / 2π`, result: `${f1(v.rpm, 0)} tr/min`, tone: 'sky' },
      { label: L('Fréquence électrique', 'التردد الكهربائي', 'Electrical frequency'), formula: 'f_e = p·ω / 2π', substitution: `${BL.pp} × ${f1(v.omega, 1)} / 2π`, result: `${f1(v.fe, 1)} Hz`, tone: 'sky' },
      { label: L('Ondulation de courant MLI', 'تموّج تيار MLI', 'PWM current ripple'), formula: 'ΔI ≈ V·D(1−D) / (2L·f_sw)', substitution: `${p.vbat} × ${f1(v.dEff, 2)} × ${f1(1 - v.dEff, 2)} / (${2 * BL.lPh * 1e3} mH × ${fmtHz(p.fsw)})`, result: fmtA(v.dI), tone: 'amber' },
      { label: L('Courant efficace du condensateur', 'التيار الفعّال للمكثّف', 'Capacitor RMS current'), formula: 'I_C = I·√(D(1−D))', substitution: `${f1(v.iPh, 2)} × √(${f1(v.dEff, 2)}×${f1(1 - v.dEff, 2)})`, result: `${fmtA(v.iCapRms)} → ${fmtW(v.pCap)}`, tone: v.pCap > 1 ? 'rose' : 'emerald' },
    ],
  };
}
