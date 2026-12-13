// Cas pratique SMPS, chapitres 6 à 10 : les cinq grandes topologies isolées à fréquence fixe (PWM).
// Modèle moyenné en régime établi, boucle fermée : le contrôleur ajuste D pour tenir V_OUT = 12 V.
//   Flyback (dérivé du buck-boost) : CCM  V_o' = V_in·D / (n·(1 − D))   ·   DCM  P_in = V_in²·D² / (2·L_m·f)
//   Dérivés du buck (forward, push-pull, demi-pont, pont complet) : V_o' = V_s·D_eff
//     V_s = amplitude secondaire (V_in/n, V_in/n, V_in/(2n), V_in/n) · D_eff = D (forward) ou 2·D (symétriques)
// V_o' = V_OUT + V_F (diode de sortie Schottky). Les pertes (conduction, commutation, C_oss, clamp, diodes,
// cuivre, noyau) sont recalculées en boucle pour obtenir P_in et η. Unités SI.
import { BiText, Lang } from '../types';
import { VoltageCalcReport } from './voltageCalculations';
import { ScopePlot, ScopeTrace } from './inductorPhysics';

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

export type TopoId = 'flyback' | 'forward' | 'pushpull' | 'halfbridge' | 'fullbridge';
export type TopoProbe = 'sw' | 'pri' | 'sec' | 'out';
export type TopoFault = 'none' | 'clamp-open' | 'reset-open' | 'imbalance' | 'no-deadtime' | 'diode-open';
export type TopoMode = 'ccm' | 'dcm' | 'dropout' | 'saturation' | 'broken';

/** Chapitres du cas SMPS consacrés aux topologies. */
export const TOPO_CHAPTER: Record<number, TopoId> = { 6: 'flyback', 7: 'forward', 8: 'pushpull', 9: 'halfbridge', 10: 'fullbridge' };
export const isTopoChapter = (id: number) => id in TOPO_CHAPTER;
export const TOPO_ORDER: TopoId[] = ['flyback', 'forward', 'pushpull', 'halfbridge', 'fullbridge'];

export const TOPO_COMMON = {
  vout: 12,
  vf: 0.5, // Schottky de sortie
  co: 2200e-6,
  esr: 0.015,
  tsw: 25e-9, // durée d'une transition de l'interrupteur
  rLo: 0.003, // cuivre de la self de sortie
  coreFrac: 0.01, // pertes noyau + cuivre du transformateur ≈ 1 % de P_out
};

export interface TopoSpec {
  name: BiText;
  vin: number;
  vinMin: number;
  vinMax: number;
  iout: number;
  ioutMax: number;
  n: number;
  nMin: number;
  nMax: number;
  f: number;
  lm: number;
  llk: number;
  lo: number;
  dMax: number;
  vSwMax: number;
  rds: number;
  coss: number;
  switches: number;
  /** Impulsions de puissance par période (fréquence de la self de sortie = pulses·f). */
  pulses: 1 | 2;
  bipolar: boolean;
  pFixed: number;
  part: string;
  fault: Exclude<TopoFault, 'none'>;
  faultLabel: BiText;
  range: string;
}

export const TOPO: Record<TopoId, TopoSpec> = {
  flyback: {
    name: bi('Flyback', 'Flyback', 'Flyback'),
    vin: 325, vinMin: 90, vinMax: 400, iout: 3, ioutMax: 6, n: 8, nMin: 4, nMax: 16, f: 100e3,
    lm: 600e-6, llk: 9e-6, lo: 0, dMax: 0.5, vSwMax: 650, rds: 0.4, coss: 100e-12, switches: 1, pulses: 1, bipolar: false, pFixed: 0.3,
    part: 'MOSFET 650 V · 0,4 Ω', fault: 'clamp-open',
    faultLabel: bi('Clamp RCD absent', 'مثبّت RCD غائب', 'RCD clamp missing'),
    range: '< 100 W',
  },
  forward: {
    name: bi('Forward', 'Forward', 'Forward'),
    vin: 325, vinMin: 150, vinMax: 400, iout: 10, ioutMax: 20, n: 9, nMin: 5, nMax: 16, f: 100e3,
    lm: 3e-3, llk: 0, lo: 33e-6, dMax: 0.5, vSwMax: 900, rds: 1.2, coss: 50e-12, switches: 1, pulses: 1, bipolar: false, pFixed: 0.4,
    part: 'MOSFET 900 V · 1,2 Ω', fault: 'reset-open',
    faultLabel: bi('Enroulement de démagnétisation coupé', 'ملف إزالة المغنطة مقطوع', 'Reset winding open'),
    range: '50 – 300 W',
  },
  pushpull: {
    name: bi('Push-pull', 'Push-pull', 'Push-pull'),
    vin: 48, vinMin: 24, vinMax: 72, iout: 10, ioutMax: 25, n: 2.5, nMin: 1.5, nMax: 5, f: 100e3,
    lm: 200e-6, llk: 0, lo: 10e-6, dMax: 0.45, vSwMax: 150, rds: 0.012, coss: 1e-9, switches: 2, pulses: 2, bipolar: true, pFixed: 0.3,
    part: 'MOSFET 150 V · 12 mΩ', fault: 'imbalance',
    faultLabel: bi('Déséquilibre Q1/Q2 (+2 % de D)', 'عدم توازن Q1/Q2 (+2 % من D)', 'Q1/Q2 imbalance (+2 % of D)'),
    range: '100 – 500 W (basse tension)',
  },
  halfbridge: {
    name: bi('Demi-pont', 'نصف جسر', 'Half-bridge'),
    vin: 325, vinMin: 150, vinMax: 400, iout: 20, ioutMax: 40, n: 9, nMin: 5, nMax: 16, f: 100e3,
    lm: 3e-3, llk: 0, lo: 15e-6, dMax: 0.45, vSwMax: 500, rds: 0.19, coss: 80e-12, switches: 2, pulses: 2, bipolar: true, pFixed: 0.5,
    part: 'MOSFET 500 V · 0,19 Ω', fault: 'no-deadtime',
    faultLabel: bi('Temps mort nul (conduction croisée)', 'زمن ميت منعدم (توصيل متقاطع)', 'Zero dead time (shoot-through)'),
    range: '200 – 1000 W',
  },
  fullbridge: {
    name: bi('Pont complet', 'جسر كامل', 'Full-bridge'),
    vin: 325, vinMin: 150, vinMax: 400, iout: 40, ioutMax: 80, n: 18, nMin: 10, nMax: 30, f: 100e3,
    lm: 6e-3, llk: 0, lo: 8e-6, dMax: 0.45, vSwMax: 500, rds: 0.19, coss: 80e-12, switches: 4, pulses: 2, bipolar: true, pFixed: 0.6,
    part: 'MOSFET 500 V · 0,19 Ω', fault: 'diode-open',
    faultLabel: bi('Une diode de sortie coupée', 'دايود مخرج مقطوع', 'One output diode open'),
    range: '> 500 W',
  },
};

export interface TopoSimParams {
  chapterId: number;
  exampleId: string;
  topo: TopoId;
  vin: number;
  iout: number;
  f: number;
  n: number;
  probe: TopoProbe;
  fault: TopoFault;
}

export function createDefaultTopoParams(topo: TopoId, o: Partial<TopoSimParams> = {}): TopoSimParams {
  const s = TOPO[topo];
  const chapterId = Number(Object.keys(TOPO_CHAPTER).find((k) => TOPO_CHAPTER[+k] === topo));
  return { chapterId, exampleId: '', topo, vin: s.vin, iout: s.iout, f: s.f, n: s.n, probe: 'sw', fault: 'none', ...o };
}

export interface TopoValues {
  vin: number;
  vout: number;
  pout: number;
  pin: number;
  eta: number;
  d: number;
  dNeed: number;
  deff: number;
  vs: number;
  vor: number;
  fo: number;
  ipk: number;
  iv: number;
  irms: number;
  im: number;
  dil: number;
  isPk: number;
  t2: number;
  vds: number;
  ripple: number;
  util: number;
  losses: { cond: number; sw: number; diode: number; clamp: number; misc: number };
  dcm: boolean;
}

export interface TopoCard {
  label: BiText;
  value: string;
  tone: 'orange' | 'rose' | 'amber' | 'sky' | 'emerald' | 'indigo' | 'stone';
}

export interface TopoSimReadout {
  mode: TopoMode;
  v: TopoValues;
  cards: TopoCard[];
  status: BiText;
  warning?: BiText;
  plot: ScopePlot;
}

const f1 = (x: number, d = 1) => x.toFixed(d).replace('.', ',');
const pct = (x: number) => `${f1(x * 100, 0)} %`;
const fmtI = (a: number) => (a < 1 ? `${(a * 1e3).toFixed(0)} mA` : `${a.toPrecision(3)} A`);
const fmtP = (w: number) => (w < 10 ? `${w.toFixed(2)} W` : `${w.toPrecision(3)} W`);
export const fmtF = (f: number) => (f >= 1e6 ? `${+(f / 1e6).toPrecision(3)} MHz` : `${+(f / 1e3).toPrecision(3)} kHz`);

/** Amplitude de la tension secondaire pendant une impulsion (dérivés du buck). */
export function secondaryPulse(topo: TopoId, vin: number, n: number): number {
  return topo === 'halfbridge' ? vin / (2 * n) : vin / n;
}

/** Rapport cyclique demandé (par interrupteur) en CCM pour tenir V_o'. */
export function dutyCcm(topo: TopoId, vin: number, n: number, vop: number, pulses = TOPO[topo].pulses): number {
  if (topo === 'flyback') return (n * vop) / (vin + n * vop);
  return vop / secondaryPulse(topo, vin, n) / pulses;
}

/** Tension d'entrée minimale avant décrochage (D = D_max, CCM). */
export function vinMinReg(topo: TopoId, n: number, vop = TOPO_COMMON.vout + TOPO_COMMON.vf): number {
  const s = TOPO[topo];
  if (topo === 'flyback') return (n * vop * (1 - s.dMax)) / s.dMax;
  const k = topo === 'halfbridge' ? 2 : 1;
  return (k * n * vop) / (s.pulses * s.dMax);
}

function solve(p: TopoSimParams): { v: TopoValues; mode: TopoMode } {
  const s = TOPO[p.topo];
  const C = TOPO_COMMON;
  const f = p.f;
  const n = p.n;
  const vin = p.vin;
  const fault = p.fault;
  let vout = C.vout;
  let vop = vout + C.vf;
  const vor = n * vop;
  let mode: TopoMode = 'ccm';
  let pin = (vout * p.iout) / 0.85 + s.pFixed;
  let d = 0;
  let dNeed = 0;
  let deff = 0;
  let ipk = 0;
  let iv = 0;
  let irms = 0;
  let im = 0;
  let dil = 0;
  let isPk = 0;
  let t2 = 0;
  let vds = 0;
  let vs = 0;
  let fo = f;
  let dcm = false;
  let losses = { cond: 0, sw: 0, diode: 0, clamp: 0, misc: 0 };

  for (let it = 0; it < 12; it++) {
    vout = C.vout;
    vop = vout + C.vf;
    const pout = vout * p.iout;
    if (p.topo === 'flyback') {
      const vorNow = n * vop;
      const dC = vorNow / (vin + vorNow);
      dNeed = dC;
      const dD = Math.sqrt(2 * s.lm * f * pin) / vin;
      if (dC > s.dMax) {
        // Décrochage : D bloqué à D_max, V_OUT chute (CCM)
        mode = 'dropout';
        d = s.dMax;
        vop = (vin * d) / (n * (1 - d));
        vout = Math.max(0, vop - C.vf);
        dcm = false;
      } else if (dD < dC) {
        dcm = true;
        mode = 'dcm';
        d = dD;
      } else {
        dcm = false;
        mode = 'ccm';
        d = dC;
      }
      const vorE = n * vop;
      const pinE = mode === 'dropout' ? vout * p.iout + losses.cond + losses.sw + losses.diode + losses.clamp + losses.misc : pin;
      if (dcm) {
        ipk = (vin * d) / (s.lm * f);
        iv = 0;
        irms = ipk * Math.sqrt(d / 3);
        t2 = (s.lm * ipk) / vorE;
      } else {
        const ia = pinE / (vin * d);
        const di = (vin * d) / (s.lm * f);
        ipk = ia + di / 2;
        iv = Math.max(0, ia - di / 2);
        irms = Math.sqrt((d * (ipk * ipk + ipk * iv + iv * iv)) / 3);
        t2 = (1 - d) / f;
      }
      isPk = n * ipk;
      dil = n * (ipk - iv);
      const vc = 2 * vorE; // clamp RCD réglé à ≈ 2·V_OR
      vds = fault === 'clamp-open' ? vin + vorE + ipk * Math.sqrt(s.llk / s.coss) : vin + vc;
      const vOff = vin + vorE;
      const pClamp = fault === 'clamp-open' ? 0.5 * s.llk * ipk * ipk * f : 0.5 * s.llk * ipk * ipk * f * (vc / (vc - vorE));
      const pSw = 0.5 * vOff * (ipk + iv) * C.tsw * f + 0.5 * s.coss * (dcm ? Math.max(vin - vorE, 0) ** 2 : vOff * vOff) * f;
      losses = {
        cond: s.rds * irms * irms,
        sw: pSw,
        diode: C.vf * p.iout,
        clamp: pClamp,
        misc: C.coreFrac * pout + s.pFixed,
      };
      deff = d;
      vs = vin / n;
    } else {
      // Dérivés du buck
      const pulses = fault === 'diode-open' ? 1 : s.pulses;
      fo = pulses * f;
      vs = secondaryPulse(p.topo, vin, n);
      const deffMax = pulses * s.dMax;
      const ccmNeed = vop / vs;
      dNeed = ccmNeed / pulses;
      const dilCcm = (vop * (1 - Math.min(ccmNeed, 1))) / (s.lo * fo);
      if (ccmNeed > deffMax) {
        mode = 'dropout';
        deff = deffMax;
        vop = vs * deff;
        vout = Math.max(0, vop - C.vf);
        dil = ((vs - vop) * deff) / (s.lo * fo);
        dcm = false;
      } else if (p.iout < dilCcm / 2) {
        dcm = true;
        mode = 'dcm';
        deff = Math.sqrt((2 * s.lo * fo * p.iout * vop) / ((vs - vop) * vs));
        dil = ((vs - vop) * deff) / (s.lo * fo);
      } else {
        dcm = false;
        mode = 'ccm';
        deff = ccmNeed;
        dil = dilCcm;
      }
      d = deff / pulses;
      // Courant magnétisant crête (unipolaire pour le forward, ± pour les symétriques)
      const vpri = p.topo === 'halfbridge' ? vin / 2 : vin;
      im = s.bipolar ? (vpri * d) / (s.lm * f) / 2 : (vpri * d) / (s.lm * f);
      const ilPk = dcm ? dil : p.iout + dil / 2;
      const ilMin = dcm ? 0 : Math.max(0, p.iout - dil / 2);
      ipk = ilPk / n + im;
      iv = ilMin / n;
      isPk = ilPk;
      irms = Math.sqrt(d) * Math.sqrt(p.iout * p.iout + (dil * dil) / 12) / n;
      if (fault === 'imbalance') {
        // Le flux dérive d'un cycle à l'autre : le noyau sature en fin de conduction de Q1
        mode = 'saturation';
        ipk *= 3;
        irms *= 1.6;
      }
      const vOffSw = p.topo === 'forward' || p.topo === 'pushpull' ? 2 * vin : vin;
      const ring = p.topo === 'forward' ? 1.08 : p.topo === 'pushpull' ? 1.15 : 1.05;
      vds = vOffSw * ring;
      const nSw = s.switches;
      const fSw = f; // chaque interrupteur commute une fois par période
      const pSwEach = 0.5 * vOffSw * (iv + ipk) * C.tsw * fSw + 0.5 * s.coss * vOffSw * vOffSw * fSw;
      losses = {
        cond: nSw * s.rds * irms * irms,
        sw: nSw * pSwEach,
        diode: C.vf * p.iout,
        clamp: 0,
        misc: C.coreFrac * pout + s.pFixed + C.rLo * p.iout * p.iout,
      };
      t2 = 0;
    }
    const lossSum = losses.cond + losses.sw + losses.diode + losses.clamp + losses.misc;
    const next = vout * p.iout + lossSum;
    if (Math.abs(next - pin) < 1e-6) {
      pin = next;
      break;
    }
    pin = next;
  }

  const pout = vout * p.iout;
  if ((p.topo === 'forward' && fault === 'reset-open') || (p.topo === 'halfbridge' && fault === 'no-deadtime')) mode = 'broken';
  if (p.topo === 'forward' && fault === 'reset-open') vds = vin + im * Math.sqrt(s.lm / s.coss);
  if (vds > s.vSwMax) mode = 'broken';

  const v: TopoValues = {
    vin,
    vout: mode === 'broken' ? 0 : vout,
    pout: mode === 'broken' ? 0 : pout,
    pin: mode === 'broken' ? 0 : pin,
    eta: mode === 'broken' || pin <= 0 ? 0 : pout / pin,
    d,
    dNeed,
    deff,
    vs,
    vor,
    fo,
    ipk,
    iv,
    irms,
    im,
    dil,
    isPk,
    t2,
    vds,
    ripple: 0,
    util: 0,
    losses,
    dcm,
  };
  v.util = mode === 'broken' ? 0 : pout / (s.switches * Math.max(vds, 1) * Math.max(ipk, 1e-9));
  return { v, mode };
}

// ---------------------------------------------------------------------------
// Formes d'onde (deux périodes de découpage)
// ---------------------------------------------------------------------------
const NPTS = 480;

interface Wave {
  t: number[];
  vds: number[];
  id: number[];
  vpri: number[];
  ipri: number[];
  vsec: number[];
  isec: number[];
  vout: number[];
}

function waves(p: TopoSimParams, v: TopoValues, mode: TopoMode): Wave {
  const s = TOPO[p.topo];
  const C = TOPO_COMMON;
  const T = 1 / p.f;
  const ton = v.d * T;
  const vin = p.vin;
  const vop = v.vout + C.vf;
  const vorE = p.n * vop;
  const w: Wave = { t: [], vds: [], id: [], vpri: [], ipri: [], vsec: [], isec: [], vout: [] };
  const sub = 16;
  const dt = (2 * T) / (NPTS * sub);
  // Self de sortie (dérivés du buck) : départ au minimum du courant
  let iL = v.dcm ? 0 : Math.max(0, p.iout - v.dil / 2);
  const icap: number[] = [];
  for (let k = 0; k <= NPTS * sub; k++) {
    const tt = k * dt;
    const tau = tt % T;
    let vds = 0;
    let id = 0;
    let vpri = 0;
    let ipri = 0;
    let vsec = 0;
    let isec = 0;
    if (p.topo === 'flyback') {
      if (tau < ton) {
        id = v.iv + (v.ipk - v.iv) * (tau / ton);
        vds = id * s.rds;
        vpri = vin;
        ipri = id;
        vsec = -vin / p.n;
      } else {
        const x = tau - ton;
        const tring = 2 * Math.PI * Math.sqrt(s.llk * s.coss);
        if (p.fault === 'clamp-open') {
          vds = vin + vorE + (v.vds - vin - vorE) * Math.exp(-x / (1.5 * tring)) * Math.cos((2 * Math.PI * x) / tring);
        } else {
          const tcl = (s.llk * v.ipk) / vorE;
          vds = x < tcl ? vin + 2 * vorE : vin + vorE;
        }
        if (x < v.t2) {
          isec = v.dcm ? p.n * v.ipk * (1 - x / v.t2) : p.n * (v.ipk - (v.ipk - v.iv) * (x / v.t2));
          vsec = vop;
        } else {
          const tr = 2 * Math.PI * Math.sqrt(s.lm * s.coss);
          vds = vin + vorE * Math.cos((2 * Math.PI * (x - v.t2)) / tr) * Math.exp(-(x - v.t2) / (4 * tr));
          vsec = (vds - vin) / p.n;
        }
        vpri = vin - vds;
      }
      icap.push(isec - p.iout);
    } else {
      const pulses = p.fault === 'diode-open' ? 1 : s.pulses;
      const half = T / 2;
      const inA = tau < ton;
      const inB = s.pulses === 2 && tau >= half && tau < half + ton;
      const vpriAmp = p.topo === 'halfbridge' ? vin / 2 : vin;
      const rectOn = inA || (inB && pulses === 2);
      vsec = rectOn ? v.vs : 0;
      // Intégration de la self de sortie
      const diL = ((rectOn ? v.vs - vop : -vop) / s.lo) * dt;
      iL = Math.max(0, iL + diL);
      isec = iL;
      // Courant magnétisant
      let imag = 0;
      if (s.bipolar) {
        if (inA) imag = -v.im + (2 * v.im * tau) / ton;
        else if (inB) imag = v.im - (2 * v.im * (tau - half)) / ton;
        else imag = tau < half ? v.im : -v.im;
      } else {
        imag = inA ? (v.im * tau) / ton : tau < 2 * ton ? v.im * (1 - (tau - ton) / ton) : 0;
      }
      if (p.topo === 'forward') {
        if (inA) {
          vpri = vin;
          ipri = iL / p.n + imag;
          id = ipri;
          vds = id * s.rds;
        } else if (tau < 2 * ton) {
          vpri = -vin;
          const x = tau - ton;
          vds = 2 * vin * (1 + 0.08 * Math.exp(-x / 6e-8) * Math.cos(x / 2e-8));
          ipri = 0;
        } else {
          vpri = 0;
          vds = vin;
        }
      } else {
        vpri = inA ? vpriAmp : inB ? -vpriAmp : 0;
        const iRef = (inA || inB ? iL / p.n : 0) + Math.abs(imag) * (inA || inB ? 1 : 0);
        ipri = inA ? iL / p.n + imag : inB ? -(iL / p.n) + imag : imag;
        if (inA) {
          id = iL / p.n + imag;
          if (mode === 'saturation') id += 2 * v.ipk * 0.33 * Math.pow(tau / ton, 8);
          vds = id * s.rds;
        } else if (inB) {
          const x = tau - half;
          const full = p.topo === 'pushpull' ? 2 * vin : vin;
          const ring = p.topo === 'pushpull' ? 0.15 : 0.05;
          vds = full * (1 + ring * Math.exp(-x / 6e-8) * Math.cos(x / 2e-8));
          id = 0;
        } else {
          vds = p.topo === 'pushpull' ? vin : vin / 2;
          id = 0;
        }
        void iRef;
      }
      icap.push(iL - p.iout);
    }
    if (k % sub === 0) {
      w.t.push(tt * 1e6);
      w.vds.push(vds);
      w.id.push(id);
      w.vpri.push(vpri);
      w.ipri.push(ipri);
      w.vsec.push(vsec);
      w.isec.push(isec);
    }
  }
  // Ondulation de sortie : intégrale du courant condensateur + ESR, moyenne retirée
  let q = 0;
  const raw: number[] = [];
  for (let k = 0; k < icap.length; k++) {
    q += (icap[k] * dt) / C.co;
    if (k % sub === 0) raw.push(q + C.esr * icap[k]);
  }
  // Retire la dérive linéaire (déséquilibre numérique) et la moyenne
  const drift = (raw[raw.length - 1] - raw[0]) / (raw.length - 1);
  const flat = raw.map((y, i) => y - drift * i);
  const mean = flat.reduce((a, b) => a + b, 0) / flat.length;
  w.vout = flat.map((y) => (y - mean) * 1e3);
  return w;
}

function buildPlot(p: TopoSimParams, v: TopoValues, mode: TopoMode, w: Wave | null): ScopePlot {
  const time = bi('Temps', 'الزمن', 'Time');
  const tr = (label: string, color: string, unit: string, ys: number[], x: number[], dashed?: boolean): ScopeTrace => ({
    label,
    color,
    unit,
    points: x.map((xx, i) => [xx, ys[i]] as [number, number]),
    dashed,
  });
  if (mode === 'broken' || !w) {
    const T = 2e6 / p.f;
    return {
      title: bi('Interrupteur détruit : plus rien ne commute', 'المفتاح متلف: لا شيء يقطّع', 'Switch destroyed: nothing switches any more'),
      xLabel: time,
      xUnit: 'µs',
      traces: [{ label: 'v_DS (Q1)', color: '#78716c', unit: 'V', points: [[0, 0], [T, 0]] }],
    };
  }
  const x = w.t;
  const fly = p.topo === 'flyback';
  if (p.probe === 'sw')
    return {
      title: bi('Interrupteur Q1 : v_DS et i_D', 'المفتاح Q1: v_DS وi_D', 'Switch Q1: v_DS and i_D'),
      xLabel: time,
      xUnit: 'µs',
      traces: [tr('v_DS', '#f97316', 'V', w.vds, x), tr('i_D', '#0ea5e9', 'A', w.id, x)],
    };
  if (p.probe === 'pri')
    return {
      title: fly
        ? bi('Primaire : tension et courant (stockage dans L_m)', 'الابتدائي: الجهد والتيار (تخزين في L_m)', 'Primary: voltage and current (storing in L_m)')
        : bi('Primaire du transformateur : tension et courant', 'ابتدائي المحوّل: الجهد والتيار', 'Transformer primary: voltage and current'),
      xLabel: time,
      xUnit: 'µs',
      traces: [tr('v_pri', '#e11d48', 'V', w.vpri, x), tr('i_pri', '#0ea5e9', 'A', w.ipri, x)],
    };
  if (p.probe === 'sec')
    return {
      title: fly
        ? bi('Secondaire : tension d’enroulement et courant de diode', 'الثانوي: جهد الملف وتيار الدايود', 'Secondary: winding voltage and diode current')
        : bi('Après redressement : tension avant L_o et courant de L_o', 'بعد التقويم: الجهد قبل L_o وتيار L_o', 'After rectification: voltage before L_o and L_o current'),
      xLabel: time,
      xUnit: 'µs',
      traces: [tr(fly ? 'v_s' : 'v_rect', '#0284c7', 'V', w.vsec, x), tr(fly ? 'i_D' : 'i_Lo', '#10b981', 'A', w.isec, x)],
    };
  return {
    title: bi('Ondulation de sortie (couplage AC)', 'تموّج المخرج (اقتران AC)', 'Output ripple (AC coupled)'),
    xLabel: time,
    xUnit: 'µs',
    traces: [tr('Δv_OUT', '#6366f1', 'mV', w.vout, x)],
  };
}

function buildCards(p: TopoSimParams, v: TopoValues, mode: TopoMode): TopoCard[] {
  const s = TOPO[p.topo];
  const dead = mode === 'broken';
  return [
    { label: bi(`Rapport cyclique D (max ${pct(s.dMax)})`, `نسبة الدورة D (الأقصى ${pct(s.dMax)})`, `Duty cycle D (max ${pct(s.dMax)})`), value: dead ? '—' : pct(v.d), tone: mode === 'dropout' ? 'rose' : 'emerald' },
    { label: bi('V_OUT (consigne 12 V)', 'V_OUT (المرجع 12 V)', 'V_OUT (12 V set-point)'), value: `${f1(v.vout, 2)} V`, tone: mode === 'dropout' || dead ? 'rose' : 'sky' },
    { label: bi(`V_DS crête (tenue ${s.vSwMax} V)`, `V_DS الأقصى (التحمّل ${s.vSwMax} V)`, `Peak V_DS (rating ${s.vSwMax} V)`), value: `${f1(v.vds, 0)} V`, tone: v.vds > 0.9 * s.vSwMax ? 'rose' : 'amber' },
    { label: bi('I crête interrupteur', 'التيار الأقصى في المفتاح', 'Switch peak current'), value: dead ? '—' : fmtI(v.ipk), tone: mode === 'saturation' ? 'rose' : 'amber' },
    { label: bi('Ondulation de sortie', 'تموّج المخرج', 'Output ripple'), value: dead ? '—' : `${f1(v.ripple * 1e3, 0)} mV`, tone: 'indigo' },
    { label: bi('Rendement η', 'المردود η', 'Efficiency η'), value: dead ? '—' : pct(v.eta), tone: 'emerald' },
    { label: bi('Puissance de sortie', 'قدرة المخرج', 'Output power'), value: fmtP(v.pout), tone: 'orange' },
    { label: bi('Utilisation des interrupteurs', 'استغلال المفاتيح', 'Switch utilisation'), value: dead ? '—' : pct(v.util), tone: 'stone' },
  ];
}

function buildStatus(p: TopoSimParams, v: TopoValues, mode: TopoMode): { status: BiText; warning?: BiText } {
  const s = TOPO[p.topo];
  const D = pct(v.d);
  const F = fmtF(p.f);
  if (mode === 'broken') {
    if (p.fault === 'reset-open')
      return {
        status: bi('Forward sans démagnétisation : Q1 a claqué.', 'Forward دون إزالة مغنطة: انهار Q1.', 'Forward with no reset: Q1 has failed.'),
        warning: bi(
          `À l’ouverture, l’énergie magnétisante n’a plus de chemin : la tension monte jusqu’à ≈ ${f1(v.vds, 0)} V, très au-delà des ${s.vSwMax} V de Q1.`,
          `عند الفتح لا تجد طاقة المغنطة مساراً: يصعد الجهد إلى ≈ ${f1(v.vds, 0)} V، أعلى بكثير من ${s.vSwMax} V لـ Q1.`,
          `At turn-off the magnetising energy has no path: the voltage climbs to ≈ ${f1(v.vds, 0)} V, far beyond Q1’s ${s.vSwMax} V.`
        ),
      };
    if (p.fault === 'no-deadtime')
      return {
        status: bi('Conduction croisée : Q1 et Q2 ont court-circuité le bus.', 'توصيل متقاطع: قصّر Q1 وQ2 الخط.', 'Shoot-through: Q1 and Q2 shorted the bus.'),
        warning: bi(
          'Sans temps mort, Q1 et Q2 conduisent ensemble pendant chaque commutation : un courant limité par leurs seules R_DS(on) traverse le bras, les MOSFET et le fusible lâchent.',
          'دون زمن ميت يوصل Q1 وQ2 معاً أثناء كل تبديل: يمرّ في الذراع تيار لا تحدّه إلا R_DS(on)، فتنهار MOSFET والمصهر.',
          'With no dead time, Q1 and Q2 conduct together at every transition: a current limited only by their R_DS(on) flows through the leg, and the MOSFETs and fuse fail.'
        ),
      };
    return {
      status: bi(`Q1 a claqué : V_DS = ${f1(v.vds, 0)} V > ${s.vSwMax} V.`, `انهار Q1: V_DS = ${f1(v.vds, 0)} V > ${s.vSwMax} V.`, `Q1 has failed: V_DS = ${f1(v.vds, 0)} V > ${s.vSwMax} V.`),
      warning:
        p.fault === 'clamp-open'
          ? bi(
              'Sans clamp RCD, l’énergie de l’inductance de fuite résonne avec C_oss : la pointe dépasse la tenue du MOSFET, qui part en avalanche.',
              'دون مثبّت RCD ترنّ طاقة محاثة التسرّب مع C_oss: تتجاوز القمّة تحمّل MOSFET فينهار بالانهيار الجليدي.',
              'Without the RCD clamp, the leakage-inductance energy rings with C_oss: the spike exceeds the MOSFET rating and it avalanches.'
            )
          : bi('Tension d’entrée trop haute pour cet interrupteur.', 'جهد الدخل مرتفع جداً لهذا المفتاح.', 'Input voltage too high for this switch.'),
    };
  }
  if (mode === 'dropout')
    return {
      status: bi(
        `Décrochage : il faudrait D = ${pct(v.dNeed)}, mais le contrôleur plafonne à ${pct(s.dMax)}. V_OUT tombe à ${f1(v.vout, 2)} V.`,
        `فقدان التنظيم: يلزم D = ${pct(v.dNeed)} لكن المتحكّم يتوقّف عند ${pct(s.dMax)}. ينخفض V_OUT إلى ${f1(v.vout, 2)} V.`,
        `Dropout: D = ${pct(v.dNeed)} would be needed, but the controller caps it at ${pct(s.dMax)}. V_OUT falls to ${f1(v.vout, 2)} V.`
      ),
      warning:
        p.fault === 'diode-open'
          ? bi(
              'Une seule alternance sur deux est redressée : la self ne reçoit plus qu’une impulsion par période, il faudrait doubler D.',
              'تُقوَّم نصف النبضات فقط: لا تتلقّى الوشيعة إلا نبضة واحدة في الدور، ويلزم مضاعفة D.',
              'Only one half-cycle in two is rectified: the inductor gets a single pulse per period, D would have to double.'
            )
          : undefined,
    };
  if (mode === 'saturation')
    return {
      status: bi(
        `Régulé à ${f1(v.vout, 2)} V, mais Q1 conduit un peu plus longtemps que Q2 : le flux dérive à chaque période.`,
        `منظَّم عند ${f1(v.vout, 2)} V، لكن Q1 يوصل أطول قليلاً من Q2: ينحرف التدفّق في كل دور.`,
        `Regulated at ${f1(v.vout, 2)} V, but Q1 conducts slightly longer than Q2: the flux walks every period.`
      ),
      warning: bi(
        `Le noyau sature en fin de conduction de Q1 : pointe de courant à ${fmtI(v.ipk)}. En commande en mode tension, Q1 surchauffe puis claque. La commande en mode courant corrige ce déséquilibre.`,
        `تتشبّع النواة في نهاية توصيل Q1: قمّة تيار ${fmtI(v.ipk)}. في التحكّم بنمط الجهد يسخن Q1 ثم ينهار. التحكّم بنمط التيار يصحّح هذا الاختلال.`,
        `The core saturates at the end of Q1’s conduction: current spike to ${fmtI(v.ipk)}. Under voltage-mode control Q1 overheats then fails. Current-mode control corrects this imbalance.`
      ),
    };
  const mm = v.dcm ? bi('conduction discontinue (DCM)', 'توصيل متقطّع (DCM)', 'discontinuous conduction (DCM)') : bi('conduction continue (CCM)', 'توصيل مستمر (CCM)', 'continuous conduction (CCM)');
  return {
    status: bi(
      `${s.name.fr} régulé : D = ${D} à ${F}, ${mm.fr}, η = ${pct(v.eta)}.`,
      `${s.name.ar} منظَّم: D = ${D} عند ${F}، ${mm.ar}، η = ${pct(v.eta)}.`,
      `${s.name.en} regulated: D = ${D} at ${F}, ${mm.en}, η = ${pct(v.eta)}.`
    ),
    warning:
      v.vds > 0.9 * s.vSwMax
        ? bi(
            `Marge faible : V_DS = ${f1(v.vds, 0)} V pour un MOSFET de ${s.vSwMax} V (moins de 10 % de réserve).`,
            `هامش ضعيف: V_DS = ${f1(v.vds, 0)} V لـ MOSFET بـ ${s.vSwMax} V (احتياطي أقل من 10 %).`,
            `Thin margin: V_DS = ${f1(v.vds, 0)} V on a ${s.vSwMax} V MOSFET (less than 10 % headroom).`
          )
        : undefined,
  };
}

export function computeTopoSimulation(p: TopoSimParams): TopoSimReadout {
  const { v, mode } = solve(p);
  const w = mode === 'broken' ? null : waves(p, v, mode);
  if (w) {
    // Ondulation crête à crête sur la seconde période (régime établi)
    const half = w.vout.slice(Math.floor(w.vout.length / 2));
    v.ripple = (Math.max(...half) - Math.min(...half)) / 1e3;
  }
  const { status, warning } = buildStatus(p, v, mode);
  return { mode, v, cards: buildCards(p, v, mode), status, warning, plot: buildPlot(p, v, mode, w) };
}

export function buildTopoReport(p: TopoSimParams, sim: TopoSimReadout, lang: Lang): VoltageCalcReport {
  const v = sim.v;
  const s = TOPO[p.topo];
  const C = TOPO_COMMON;
  const L = (fr: string, ar: string, en: string) => ({ fr, ar, en })[lang];
  const vop = C.vout + C.vf;
  const steps: VoltageCalcReport['steps'] = [];
  const transfer: Record<TopoId, [string, string]> = {
    flyback: ['V_o\' = V_in·D / (n·(1 − D))  ⇒  D = n·V_o\' / (V_in + n·V_o\')', `${f1(p.n, 1)} × ${f1(vop, 1)} / (${p.vin} + ${f1(p.n * vop, 0)})`],
    forward: ['V_o\' = (V_in / n)·D', `${f1(vop, 1)} / (${p.vin} / ${f1(p.n, 1)})`],
    pushpull: ['V_o\' = (V_in / n)·2·D', `${f1(vop, 1)} / (2 × ${p.vin} / ${f1(p.n, 1)})`],
    halfbridge: ['V_o\' = (V_in / 2n)·2·D', `${f1(vop, 1)} / (2 × ${p.vin} / (2 × ${f1(p.n, 1)}))`],
    fullbridge: ['V_o\' = (V_in / n)·2·D', `${f1(vop, 1)} / (2 × ${p.vin} / ${f1(p.n, 1)})`],
  };
  steps.push({
    label: L('Rapport cyclique demandé (CCM)', 'نسبة الدورة المطلوبة (CCM)', 'Required duty cycle (CCM)'),
    formula: transfer[p.topo][0],
    substitution: p.fault === 'diode-open' ? `${f1(vop, 1)} / (${p.vin} / ${f1(p.n, 1)})` : transfer[p.topo][1],
    result: `D = ${pct(v.dNeed)} (max ${pct(s.dMax)})`,
    tone: v.dNeed > s.dMax ? 'rose' : 'emerald',
  });
  steps.push({
    label: L('Tension d’entrée minimale régulée', 'أدنى جهد دخل منظَّم', 'Minimum regulated input voltage'),
    formula: p.topo === 'flyback' ? 'V_in,min = n·V_o\'·(1 − D_max) / D_max' : p.topo === 'halfbridge' ? 'V_in,min = 2n·V_o\' / (2·D_max)' : p.topo === 'forward' ? 'V_in,min = n·V_o\' / D_max' : 'V_in,min = n·V_o\' / (2·D_max)',
    substitution: `n = ${f1(p.n, 1)}, V_o' = ${f1(vop, 1)} V, D_max = ${pct(s.dMax)}`,
    result: `${f1(vinMinReg(p.topo, p.n), 0)} V`,
    tone: p.vin < vinMinReg(p.topo, p.n) ? 'rose' : 'sky',
  });
  const vdsF: Record<TopoId, [string, string]> = {
    flyback: p.fault === 'clamp-open' ? ['V_DS = V_in + n·V_o\' + I_pk·√(L_lk / C_oss)', `${p.vin} + ${f1(p.n * vop, 0)} + ${f1(v.ipk, 2)} × √(${s.llk * 1e6} µH / ${s.coss * 1e12} pF)`] : ['V_DS = V_in + V_clamp (V_clamp ≈ 2·n·V_o\')', `${p.vin} + 2 × ${f1(p.n * vop, 0)}`],
    forward: p.fault === 'reset-open' ? ['V_DS = V_in + I_m·√(L_m / C_oss)', `${p.vin} + ${f1(v.im, 2)} × √(${s.lm * 1e3} mH / ${s.coss * 1e12} pF)`] : ['V_DS = 2·V_in (+ 8 % de sur-oscillation)', `2 × ${p.vin} × 1,08`],
    pushpull: ['V_DS = 2·V_in (+ 15 % de fuite)', `2 × ${p.vin} × 1,15`],
    halfbridge: ['V_DS = V_in (+ 5 %)', `${p.vin} × 1,05`],
    fullbridge: ['V_DS = V_in (+ 5 %)', `${p.vin} × 1,05`],
  };
  steps.push({
    label: L('Tension crête sur l’interrupteur', 'الجهد الأقصى على المفتاح', 'Peak switch voltage'),
    formula: vdsF[p.topo][0],
    substitution: vdsF[p.topo][1],
    result: `${f1(v.vds, 0)} V / ${s.vSwMax} V`,
    tone: v.vds > s.vSwMax ? 'rose' : 'amber',
  });
  if (sim.mode !== 'broken') {
    steps.push(
      p.topo === 'flyback'
        ? {
            label: L('Courant crête primaire', 'التيار الأقصى في الابتدائي', 'Primary peak current'),
            formula: v.dcm ? 'I_pk = V_in·D / (L_m·f)' : 'I_pk = P_in / (V_in·D) + V_in·D / (2·L_m·f)',
            substitution: v.dcm ? `${p.vin} × ${f1(v.d, 3)} / (${s.lm * 1e6} µH × ${fmtF(p.f)})` : `${f1(v.pin, 1)} / (${p.vin} × ${f1(v.d, 3)}) + ${p.vin} × ${f1(v.d, 3)} / (2 × ${s.lm * 1e6} µH × ${fmtF(p.f)})`,
            result: fmtI(v.ipk),
            tone: 'amber',
          }
        : {
            label: L('Ondulation de la self de sortie', 'تموّج وشيعة المخرج', 'Output inductor ripple'),
            formula: v.dcm ? 'ΔI_L = (V_s − V_o\')·D_eff / (L_o·f_o)' : 'ΔI_L = V_o\'·(1 − D_eff) / (L_o·f_o)',
            substitution: `L_o = ${s.lo * 1e6} µH, f_o = ${fmtF(v.fo)}, D_eff = ${pct(v.deff)}`,
            result: `${f1(v.dil, 2)} A`,
            tone: 'sky',
          },
      {
        label: L('Courant crête interrupteur', 'التيار الأقصى في المفتاح', 'Switch peak current'),
        formula: p.topo === 'flyback' ? 'I_pk (primaire)' : 'I_pk = (I_out + ΔI_L/2) / n + I_m',
        substitution: p.topo === 'flyback' ? `I_s,pk = n·I_pk = ${f1(v.isPk, 2)} A` : `(${f1(p.iout, 1)} + ${f1(v.dil / 2, 2)}) / ${f1(p.n, 1)} + ${f1(v.im, 3)}`,
        result: fmtI(v.ipk),
        tone: sim.mode === 'saturation' ? 'rose' : 'amber',
      },
      {
        label: L('Bilan de pertes', 'حصيلة الضياعات', 'Loss budget'),
        formula: 'P_pertes = conduction + commutation + diodes + clamp + divers',
        substitution: `${fmtP(v.losses.cond)} + ${fmtP(v.losses.sw)} + ${fmtP(v.losses.diode)} + ${fmtP(v.losses.clamp)} + ${fmtP(v.losses.misc)}`,
        result: fmtP(v.pin - v.pout),
        tone: 'amber',
      },
      {
        label: L('Rendement', 'المردود', 'Efficiency'),
        formula: 'η = P_out / P_in',
        substitution: `${fmtP(v.pout)} / ${fmtP(v.pin)}`,
        result: pct(v.eta),
        tone: 'emerald',
      }
    );
  }
  return {
    headerTitle: L(`Calculs : ${s.name.fr}`, `الحسابات: ${s.name.ar}`, `Calculations: ${s.name.en}`),
    summaryEquation: `V_in = ${p.vin} V · n = ${f1(p.n, 1)} · f = ${fmtF(p.f)} · V_OUT = ${f1(v.vout, 2)} V`,
    steps,
  };
}
