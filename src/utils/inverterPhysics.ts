// Cas pratique « Onduleur 12 V → 230 V 50 Hz pur sinus » :
//   étage 1 : push-pull SG3525 (25 kHz par interrupteur), n_par × IRF3205 en parallèle par demi-primaire,
//             transformateur 2+2 : 80 spires (rapport 40), redressement → bus 360 V régulé, pince RCD sur chaque drain ;
//   étage 2 : pont en H 4 × IRF840, SPWM unipolaire (f_sw), filtre LC 2 mH / 2,2 µF, charge résistive.
// Bilan de puissance et thermique résolus par point fixe (R_DS(on) dépend de T_j, partage du courant entre MOSFET
// en parallèle selon leurs conductances). Le pont en H est simulé dans le temps (pas de 0,5 µs) pour la forme d'onde.
// Unités SI.
import { BiText, Lang } from '../types';
import { VoltageCalcReport } from './voltageCalculations';
import { ScopePlot, ScopeTrace } from './inductorPhysics';

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });
const f1 = (x: number, d = 1) => x.toFixed(d);

export type InvProbe = 'output' | 'spwm' | 'pushpull' | 'share';
export type InvFault = 'none' | 'fet-open' | 'no-clamp' | 'shoot-through';
export type InvMode = 'idle' | 'ok' | 'sag' | 'lvc' | 'overload' | 'overheat';

export const INV = {
  // batterie et câblage
  rBat: 0.02,
  rCable: 0.008,
  vLvc: 10.5,
  iInMax: 45,
  // push-pull
  fPp: 25e3, // fréquence de chaque interrupteur
  nTr: 40, // spires secondaire / demi-primaire
  dMax: 0.45,
  rds25Pp: [7.6e-3, 8.0e-3, 8.4e-3], // IRF3205 : dispersion de fabrication
  kRds: 0.007, // R_DS(on) ∝ 1 + k·(T_j − 25)
  tswPp: 100e-9,
  lLk: 0.1e-6, // inductance de fuite ramenée au primaire
  vClamp: 45,
  vBr: 69, // claquage en avalanche (55 V nominal × 1,25)
  etaTr: 0.96, // transformateur + redresseur
  pAux: 6, // SG3525, EGS002, pilotes, magnétisation
  // pont en H
  vBusSet: 360,
  rds25Hb: 0.85, // IRF840
  tswHb: 60e-9,
  tSt: 50e-9, // recouvrement en conduction croisée
  iSt: 30,
  l: 2e-3,
  c: 2.2e-6,
  rL: 0.15,
  vOut: 230,
  f: 50,
  // thermique
  rthJcPp: 0.75,
  rthJcHb: 1.0,
  rthCs: 0.5,
  rthHsPp: 1.0,
  rthHsHb: 3.0,
  tAmb: 25,
  tjMax: 175,
  tHsTrip: 90,
};

export interface InvSimParams {
  chapterId: number;
  exampleId: string;
  vbat: number;
  /** puissance demandée par la charge sous 230 V (W) */
  pload: number;
  /** fréquence de découpage du pont en H (Hz) */
  fsw: number;
  /** MOSFET en parallèle par demi-primaire */
  npar: number;
  probe: InvProbe;
  fault: InvFault;
}

export function createDefaultInvParams(o: Partial<InvSimParams> = {}): InvSimParams {
  return { chapterId: 1, exampleId: '', vbat: 12.6, pload: 200, fsw: 20e3, npar: 2, probe: 'output', fault: 'none', ...o };
}

export interface InvFet {
  name: string;
  side: 'A' | 'B';
  on: boolean;
  share: number;
  iOn: number;
  rds: number;
  p: number;
  pAval: number;
  tj: number;
}

export interface InvValues {
  vbatEff: number;
  iIn: number;
  pIn: number;
  d: number;
  iOn: number;
  vBus: number;
  m: number;
  vOut: number;
  iOut: number;
  pOut: number;
  thd: number;
  ripple: number;
  eta: number;
  fets: InvFet[];
  pPp: number;
  pClamp: number;
  pHb: number;
  pSt: number;
  tjHb: number;
  thPp: number;
  thHb: number;
  vdsPk: number;
  rLoad: number;
}

export interface InvCard {
  label: BiText;
  value: string;
  tone: 'orange' | 'rose' | 'amber' | 'sky' | 'emerald' | 'indigo' | 'stone';
}

export interface InvWave {
  t: number[];
  vab: number[];
  vo: number[];
  iL: number[];
  ref: number[];
  /** zoom pleine résolution (pas de 0,5 µs) entre 4 et 5 ms */
  zt: number[];
  zvab: number[];
  zvo: number[];
}

export interface InvSimReadout {
  mode: InvMode;
  v: InvValues;
  cards: InvCard[];
  status: BiText;
  warning?: BiText;
  plot: ScopePlot;
  wave: InvWave;
}

const rdsAt = (r25: number, tj: number) => r25 * (1 + INV.kRds * (tj - 25));

/** Gain complexe du filtre LC chargé à 50 Hz. */
function filterGain(rLoad: number) {
  const w = 2 * Math.PI * INV.f;
  // Z_par = R ∥ 1/(jωC)
  const yr = rLoad > 0 && Number.isFinite(rLoad) ? 1 / rLoad : 0;
  const yc = w * INV.c;
  const den = yr * yr + yc * yc;
  const zpRe = yr / den;
  const zpIm = -yc / den;
  const tRe = INV.rL + zpRe;
  const tIm = w * INV.l + zpIm;
  const zpMag = Math.hypot(zpRe, zpIm);
  return { h: zpMag / Math.hypot(tRe, tIm), zpMag };
}

function solve(p: InvSimParams) {
  const rLoad = p.pload > 0.5 ? (INV.vOut * INV.vOut) / p.pload : Infinity;
  const { h, zpMag } = filterGain(rLoad);
  const nA = p.fault === 'fet-open' ? Math.max(0, p.npar - 1) : p.npar;
  const fetsDef: { name: string; side: 'A' | 'B'; on: boolean; r25: number }[] = [];
  for (let k = 0; k < p.npar; k++) fetsDef.push({ name: `Q${k + 1}A`, side: 'A', on: k < nA, r25: INV.rds25Pp[k % 3] });
  for (let k = 0; k < p.npar; k++) fetsDef.push({ name: `Q${k + 1}B`, side: 'B', on: true, r25: INV.rds25Pp[k % 3] });
  const tj = fetsDef.map(() => INV.tAmb);
  let tjHb = INV.tAmb;
  let vbatEff = p.vbat;
  let iIn = 0;
  let out = {} as Omit<InvValues, 'thd' | 'ripple'>;
  for (let it = 0; it < 200; it++) {
    const vBusMax = 2 * INV.nTr * INV.dMax * vbatEff * 0.97;
    const vBus = Math.max(0, Math.min(INV.vBusSet, vBusMax));
    let m = vBus > 1 ? (INV.vOut * Math.SQRT2) / (vBus * h) : 1;
    m = Math.min(1, m);
    const vOut = Number.isFinite(rLoad) ? (m * vBus * h) / Math.SQRT2 : Math.min(INV.vOut, (m * vBus * h) / Math.SQRT2);
    const pOut = Number.isFinite(rLoad) ? (vOut * vOut) / rLoad : 0;
    const iOut = vOut / zpMag; // courant dans l'inductance (charge + condensateur)
    // pont en H
    const rdsHb = rdsAt(INV.rds25Hb, tjHb);
    const pCondHb = iOut * iOut * 2 * rdsHb;
    const pSwHb = 2 * 0.5 * vBus * (0.9 * iOut) * INV.tswHb * p.fsw * 2;
    const pSt = p.fault === 'shoot-through' ? 0.5 * vBus * INV.iSt * INV.tSt * 4 * p.fsw : 0;
    const pHb = pCondHb + pSwHb + pSt;
    const pFilt = INV.rL * iOut * iOut;
    const pBus = pOut + pHb + pFilt;
    // push-pull
    const d = Math.min(INV.dMax, vBus / (2 * INV.nTr * Math.max(1, vbatEff) * 0.97));
    const pPri = pBus / INV.etaTr + INV.pAux;
    const iOn = d > 0 ? Math.max(0, iIn) / (2 * d) : 0;
    const fets: InvFet[] = [];
    let pClamp = 0;
    let pPp = 0;
    for (const side of ['A', 'B'] as const) {
      const idx = fetsDef.map((f, k) => k).filter((k) => fetsDef[k].side === side);
      const g = idx.map((k) => (fetsDef[k].on ? 1 / rdsAt(fetsDef[k].r25, tj[k]) : 0));
      const gs = g.reduce((a, b) => a + b, 0) || 1;
      idx.forEach((k, j) => {
        const f = fetsDef[k];
        const share = g[j] / gs;
        const rds = rdsAt(f.r25, tj[k]);
        const ik = iOn * share;
        const cond = ik * ik * rds * d;
        const sw = 0.5 * 2 * vbatEff * ik * INV.tswPp * INV.fPp;
        const eLk = 0.5 * INV.lLk * iOn * iOn;
        const aval = p.fault === 'no-clamp' ? eLk * (INV.vBr / (INV.vBr - 2 * vbatEff)) * INV.fPp * share : 0;
        const pk = f.on ? cond + sw + aval : 0;
        fets.push({ name: f.name, side, on: f.on, share, iOn: ik, rds, p: pk, pAval: aval, tj: tj[k] });
        pPp += pk;
      });
      if (p.fault !== 'no-clamp') pClamp += 0.5 * INV.lLk * iOn * iOn * (INV.vClamp / (INV.vClamp - 2 * vbatEff)) * INV.fPp;
    }
    const pIn = pPri + pPp + pClamp + iIn * iIn * (INV.rBat + INV.rCable);
    const nIIn = pIn / p.vbat;
    iIn += 0.5 * (nIIn - iIn);
    vbatEff = p.vbat - iIn * (INV.rBat + INV.rCable);
    // thermique
    const thPp = INV.tAmb + pPp * INV.rthHsPp;
    fets.forEach((f, k) => {
      const nt = thPp + f.p * (INV.rthJcPp + INV.rthCs);
      tj[k] += 0.5 * (Math.min(400, nt) - tj[k]);
      f.tj = tj[k];
    });
    const thHb = INV.tAmb + pHb * INV.rthHsHb;
    tjHb += 0.5 * (thHb + (pHb / 4) * (INV.rthJcHb + INV.rthCs) - tjHb);
    const vdsPk = 2 * vbatEff + (p.fault === 'no-clamp' ? INV.vBr - 2 * vbatEff : INV.vClamp - 2 * vbatEff);
    out = {
      vbatEff,
      iIn,
      pIn,
      d,
      iOn,
      vBus,
      m,
      vOut,
      iOut,
      pOut,
      eta: iIn > 0 ? pOut / (vbatEff * iIn) : 0, // rendement aux bornes de l'onduleur (hors câble et batterie)
      fets,
      pPp,
      pClamp,
      pHb,
      pSt,
      tjHb,
      thPp,
      thHb,
      vdsPk,
      rLoad,
    };
  }
  return out;
}

/** Simulation temporelle du pont en H (SPWM unipolaire) + filtre LC + charge, sur une période de 50 Hz. */
function simulateBridge(p: InvSimParams, vBus: number, m: number, rLoad: number, running: boolean) {
  const dt = 0.5e-6;
  const T = 1 / INV.f;
  const nStep = Math.round(T / dt);
  // conditions initiales = régime permanent sinusoïdal (évite le transitoire de résonance du LC à vide)
  const w = 2 * Math.PI * INV.f;
  const yRe = Number.isFinite(rLoad) ? 1 / rLoad : 0;
  const yIm = w * INV.c;
  // Z_tot = rL + jωL + 1/(yRe + j·yIm) ; V_ab = m·V_bus (phasor réel → sin)
  const dY = yRe * yRe + yIm * yIm;
  const zRe = INV.rL + yRe / dY;
  const zIm = w * INV.l - yIm / dY;
  const vab1 = running ? m * vBus : 0;
  const dZ = zRe * zRe + zIm * zIm;
  const iRe = (vab1 * zRe) / dZ;
  const iIm = (-vab1 * zIm) / dZ;
  // V_c = I / Y
  const vcRe = (iRe * yRe + iIm * yIm) / dY;
  const vcIm = (iIm * yRe - iRe * yIm) / dY;
  let iL = iIm; // x(t) = Im(X·e^{jωt}) → x(0) = Im(X)
  let vc = vcIm;
  void vcRe;
  const W: InvWave = { t: [], vab: [], vo: [], iL: [], ref: [], zt: [], zvab: [], zvo: [] };
  const last: number[] = [];
  const dec = Math.max(1, Math.round(nStep / 2000));
  const gL = 1 / INV.l;
  const yR = Number.isFinite(rLoad) ? 1 / rLoad : 0;
  for (let cyc = 0; cyc < 3; cyc++) {
    for (let n = 0; n < nStep; n++) {
      const t = n * dt;
      const ref = m * Math.sin(2 * Math.PI * INV.f * t);
      // moyenne exacte (16 sous-échantillons) de l'état des bras sur le pas : évite le bruit de quantification du MLI
      let sA = 0;
      let sB = 0;
      if (running)
        for (let q = 0; q < 16; q++) {
          const ph = ((t + ((q + 0.5) / 16) * dt) * p.fsw) % 1;
          const tri = ph < 0.5 ? 4 * ph - 1 : 3 - 4 * ph;
          if (ref > tri) sA += 1 / 16;
          if (-ref > tri) sB += 1 / 16;
        }
      const vab = vBus * (sA - sB);
      // intégration semi-implicite LC
      iL += (vab - vc - INV.rL * iL) * gL * dt;
      if (!running && Math.abs(iL) < 1e-3) iL = 0;
      vc += ((iL - vc * yR) / INV.c) * dt;
      if (cyc === 2) {
        last.push(vc);
        if (t >= 4e-3 && t <= 5e-3) {
          W.zt.push(t * 1e3);
          W.zvab.push(vab);
          W.zvo.push(vc);
        }
        if (n % dec === 0) {
          W.t.push(t * 1e3);
          W.vab.push(vab);
          W.vo.push(vc);
          W.iL.push(iL);
          W.ref.push(ref);
        }
      }
    }
  }
  // THD de la tension de sortie (fondamental par DFT exacte, reste = résidu)
  let re = 0;
  let im = 0;
  let s2 = 0;
  for (let k = 0; k < last.length; k++) {
    const a = (2 * Math.PI * k) / last.length;
    re += last[k] * Math.cos(a);
    im += last[k] * Math.sin(a);
    s2 += last[k] * last[k];
  }
  const fund = (2 * Math.hypot(re, im)) / last.length / Math.SQRT2;
  const rms = Math.sqrt(s2 / last.length);
  const thd = fund > 1 ? Math.sqrt(Math.max(0, rms * rms - fund * fund)) / fund : 0;
  // ondulation résiduelle à f_sw : écart maximal à la sinusoïde fondamentale
  const ph0 = Math.atan2(re, im);
  let ripple = 0;
  for (let k = 0; k < last.length; k++) {
    const a = (2 * Math.PI * k) / last.length;
    ripple = Math.max(ripple, Math.abs(last[k] - fund * Math.SQRT2 * Math.sin(a + ph0)));
  }
  return { W, thd, ripple };
}

/** Indice le plus proche de `k0` où le pont applique ±V_bus (pour montrer un instant de conduction). */
export function nearOn(vab: number[], k0: number, sign: 1 | -1) {
  for (let d = 0; d < 60; d++) for (const k of [k0 + d, k0 - d]) if (k >= 0 && k < vab.length && vab[k] * sign > 1) return k;
  return k0;
}

export const fmtW = (w: number) => (w < 1 ? `${(w * 1e3).toFixed(0)} mW` : w < 100 ? `${w.toPrecision(3)} W` : `${w.toFixed(0)} W`);
export const fmtA = (a: number) => (Math.abs(a) < 1 ? `${(a * 1e3).toFixed(0)} mA` : `${a.toPrecision(3)} A`);
export const fmtHz = (f: number) => (f >= 1e3 ? `${+(f / 1e3).toPrecision(3)} kHz` : `${f.toFixed(0)} Hz`);

/** Formes d'onde du push-pull (côté A) sur deux périodes de commutation. */
function pushPullWave(p: InvSimParams, v: InvValues) {
  const T = 1 / INV.fPp;
  const N = 400;
  const t: number[] = [];
  const vds: number[] = [];
  const ids: number[][] = v.fets.filter((f) => f.side === 'A').map(() => []);
  const vr = 2 * v.vbatEff;
  const vPk = v.vdsPk;
  const tSpike = vPk > vr ? (INV.lLk * v.iOn) / (vPk - vr) : 0;
  const fA = v.fets.filter((f) => f.side === 'A');
  for (let k = 0; k < N; k++) {
    const tt = (2 * T * k) / N;
    const ph = (tt % T) / T;
    let vd: number;
    let on = false;
    const dOn = v.d;
    if (ph < dOn) {
      on = true;
      vd = v.iOn * (fA.find((f) => f.on)?.rds ?? 0) * (fA.find((f) => f.on)?.share ?? 0) * 1 || 0.2;
    } else {
      const ta = (ph - dOn) * T;
      if (ta < tSpike) vd = vPk;
      else if (ph >= 0.5 && ph < 0.5 + dOn) {
        // l'autre demi-primaire conduit : 2·V_bat (+ oscillation amortie)
        const tb = (ph - 0.5) * T;
        vd = vr + (p.fault === 'no-clamp' ? 8 : 2) * Math.exp(-tb / 1e-6) * Math.cos(tb * 2 * Math.PI * 4e6);
      } else {
        const tr = ta - tSpike;
        vd = v.vbatEff + (vPk - v.vbatEff) * Math.exp(-tr / 0.4e-6) * Math.cos(tr * 2 * Math.PI * 3e6);
      }
    }
    vd = Math.max(-0.7, vd); // diode interne
    if (v.iIn < 0.01) {
      vd = v.vbatEff;
      on = false;
    }
    t.push(tt * 1e6);
    vds.push(vd);
    fA.forEach((f, j) => ids[j].push(on && f.on ? f.iOn * (0.92 + 0.16 * (ph / Math.max(0.01, dOn))) : 0));
  }
  return { t, vds, ids, names: fA.map((f) => f.name) };
}

function buildPlot(p: InvSimParams, v: InvValues, w: InvWave): ScopePlot {
  const time = bi('Temps', 'الزمن', 'Time');
  const tr = (label: string, color: string, unit: string, ys: number[], dashed?: boolean): ScopeTrace => ({
    label,
    color,
    unit,
    points: w.t.map((x, k) => [x, ys[k]] as [number, number]),
    dashed,
  });
  if (p.probe === 'spwm') {
    // zoom sur 1 ms autour de la crête : modulante et tension du pont
    const pick = (ys: number[]) => w.zt.map((x, k) => [x, ys[k]] as [number, number]);
    return {
      title: bi('SPWM unipolaire : tension du pont v_AB (zoom 1 ms près de la crête)', 'SPWM أحادي القطب: جهد الجسر v_AB (تكبير 1 ms قرب القمّة)', 'Unipolar SPWM: bridge voltage v_AB (1 ms zoom near the peak)'),
      xLabel: time,
      xUnit: 'ms',
      traces: [
        { label: 'v_AB', color: '#f97316', unit: 'V', points: pick(w.zvab) },
        { label: 'v_out', color: '#0ea5e9', unit: 'V', points: pick(w.zvo) },
      ],
    };
  }
  if (p.probe === 'pushpull' || p.probe === 'share') {
    const pp = pushPullWave(p, v);
    if (p.probe === 'pushpull')
      return {
        title: bi('Push-pull : V_DS d’un MOSFET du côté A (deux périodes)', 'Push-pull: ‏V_DS لـ MOSFET من الجهة A (على دورين)', 'Push-pull: V_DS of a side-A MOSFET (two periods)'),
        xLabel: time,
        xUnit: 'µs',
        traces: [
          { label: 'V_DS', color: '#e11d48', unit: 'V', points: pp.t.map((x, k) => [x, pp.vds[k]] as [number, number]) },
          { label: '55 V', color: '#a8a29e', unit: 'V', points: pp.t.map((x) => [x, 55] as [number, number]), dashed: true },
        ],
      };
    const colors = ['#f97316', '#0ea5e9', '#a855f7'];
    return {
      title: bi('Courant de drain de chaque MOSFET en parallèle (côté A)', 'تيار المصرف لكل MOSFET على التوازي (الجهة A)', 'Drain current of each paralleled MOSFET (side A)'),
      xLabel: time,
      xUnit: 'µs',
      traces: pp.ids.map((ys, j) => ({ label: `I_D ${pp.names[j]}`, color: colors[j % 3], unit: 'A', points: pp.t.map((x, k) => [x, ys[k]] as [number, number]) })),
    };
  }
  return {
    title: bi('Sortie 230 V : tension filtrée et courant de l’inductance', 'مخرج 230 V: الجهد المرشّح وتيار الوشيعة', '230 V output: filtered voltage and inductor current'),
    xLabel: time,
    xUnit: 'ms',
    traces: [tr('v_out', '#0ea5e9', 'V', w.vo), tr('i_L', '#f97316', 'A', w.iL)],
  };
}

export function computeInvSimulation(p: InvSimParams): InvSimReadout {
  const v0 = solve(p);
  let mode: InvMode = 'ok';
  const fetMax = Math.max(...v0.fets.map((f) => f.tj));
  // un seul MOSFET par côté et sa grille coupée : le flux du transformateur dérive (seul le côté B est excité) → saturation
  const halfDead = p.fault === 'fet-open' && p.npar < 2 ;
  if (p.vbat - v0.iIn * (INV.rBat + INV.rCable) < INV.vLvc || p.vbat < INV.vLvc) mode = 'lvc';
  else if (v0.iIn > INV.iInMax || halfDead) mode = 'overload';
  else if (fetMax > INV.tjMax || v0.tjHb > INV.tjMax || v0.thPp > INV.tHsTrip || v0.thHb > INV.tHsTrip) mode = 'overheat';
  else if (p.pload < 0.5) mode = 'idle';
  else if (v0.m >= 1 && v0.vOut < 0.97 * INV.vOut) mode = 'sag';
  const running = mode !== 'lvc' && mode !== 'overload' && mode !== 'overheat';
  const sim = simulateBridge(p, v0.vBus, v0.m, v0.rLoad, running);
  const v: InvValues = running
    ? { ...v0, thd: sim.thd, ripple: sim.ripple }
    : { ...v0, vOut: 0, pOut: 0, iOut: 0, eta: 0, thd: 0, ripple: 0 };
  const hot = v.fets.reduce((a, b) => (b.tj > a.tj ? b : a), v.fets[0]);
  const cards: InvCard[] = [
    { label: bi('Tension de sortie', 'جهد المخرج', 'Output voltage'), value: running ? `${f1(v.vOut, 0)} V` : '0 V', tone: running && v.vOut > 0.97 * INV.vOut ? 'sky' : 'rose' },
    { label: bi('Puissance de sortie', 'قدرة المخرج', 'Output power'), value: fmtW(v.pOut), tone: 'orange' },
    { label: bi('Courant batterie', 'تيار البطارية', 'Battery current'), value: fmtA(v0.iIn), tone: v0.iIn > INV.iInMax ? 'rose' : 'amber' },
    { label: bi('Rendement', 'المردود', 'Efficiency'), value: running && v.pOut > 0 ? `${f1(v.eta * 100, 1)} %` : '—', tone: 'emerald' },
    { label: bi('Bus continu', 'الخط المستمر', 'DC bus'), value: `${f1(v.vBus, 0)} V · m ${f1(v.m, 2)}`, tone: v.m >= 1 ? 'rose' : 'indigo' },
    { label: bi(`T_j ${hot.name} (max ${INV.tjMax} °C)`, `T_j ${hot.name} (الأقصى ${INV.tjMax} °C)`, `T_j ${hot.name} (max ${INV.tjMax} °C)`), value: hot.tj > 300 ? '> 300 °C' : `${f1(hot.tj, 0)} °C`, tone: hot.tj > INV.tjMax ? 'rose' : hot.tj > 120 ? 'amber' : 'stone' },
    { label: bi('T_j pont en H', 'T_j جسر H', 'H-bridge T_j'), value: v.tjHb > 300 ? '> 300 °C' : `${f1(v.tjHb, 0)} °C`, tone: v.tjHb > INV.tjMax ? 'rose' : v.tjHb > 120 ? 'amber' : 'stone' },
    { label: bi('Distorsion de sortie', 'تشويه المخرج', 'Output distortion'), value: running && v.pOut > 0 ? `${f1(v.thd * 100, 1)} %` : '—', tone: v.thd > 0.05 ? 'rose' : v.thd > 0.02 ? 'amber' : 'emerald' },
  ];
  const { status, warning } = buildStatus(p, v, mode, hot);
  return { mode, v, cards, status, warning, plot: buildPlot(p, v, sim.W), wave: sim.W };
}

function buildStatus(p: InvSimParams, v: InvValues, mode: InvMode, hot: InvFet): { status: BiText; warning?: BiText } {
  if (mode === 'lvc')
    return {
      status: bi(`Coupure basse tension : ${f1(v.vbatEff, 2)} V aux bornes de l’onduleur, seuil ${INV.vLvc} V.`, `قطع الجهد المنخفض: ‏${f1(v.vbatEff, 2)} V على طرفي العاكس، والعتبة ${INV.vLvc} V.`, `Low-voltage cut-off: ${f1(v.vbatEff, 2)} V at the inverter terminals, threshold ${INV.vLvc} V.`),
      warning: bi('La protection évite de décharger profondément la batterie au plomb.', 'تحمي الوقاية بطارية الرصاص من التفريغ العميق.', 'The protection prevents deep discharge of the lead-acid battery.'),
    };
  if (mode === 'overload' && p.fault === 'fet-open' && p.npar < 2)
    return {
      status: bi('Arrêt : le côté A n’a plus aucun MOSFET actif, seul le côté B magnétise le transformateur.', 'توقّف: لم يعد للجهة A أيّ MOSFET فعّال، والجهة B وحدها تمغنط المحوّل.', 'Shutdown: side A has no working MOSFET left, only side B magnetises the transformer.'),
      warning: bi('Le flux ne s’inverse plus, le noyau sature et le courant primaire explose : la protection coupe.', 'لم يعد التدفّق ينعكس فيتشبّع القلب ويقفز تيار الابتدائي: تقطع الوقاية.', 'The flux no longer reverses, the core saturates and primary current soars: the protection trips.'),
    };
  if (mode === 'overload')
    return {
      status: bi(`Surcharge : ${fmtA(v.iIn)} demandés à la batterie, limite ${INV.iInMax} A.`, `حمل زائد: ‏${fmtA(v.iIn)} مطلوبة من البطارية، والحدّ ${INV.iInMax} A.`, `Overload: ${fmtA(v.iIn)} drawn from the battery, limit ${INV.iInMax} A.`),
      warning: bi('L’onduleur se coupe pour protéger les MOSFET du push-pull et le câblage.', 'يتوقّف العاكس لحماية MOSFET طور push-pull والأسلاك.', 'The inverter shuts down to protect the push-pull MOSFETs and the wiring.'),
    };
  if (mode === 'overheat') {
    const hs = Math.max(v.thPp, v.thHb);
    const where = v.thHb >= v.thPp ? bi('du pont en H', 'جسر H', 'H-bridge') : bi('du push-pull', 'طور push-pull', 'push-pull');
    return {
      status: bi(`Coupure thermique : radiateur ${where.fr} à ${f1(hs, 0)} °C (seuil ${INV.tHsTrip} °C), T_j ${f1(Math.max(v.tjHb, hot.tj), 0)} °C.`, `قطع حراري: مشتّت ${where.ar} عند ${f1(hs, 0)} °C (العتبة ${INV.tHsTrip} °C)، و‏T_j ‏${f1(Math.max(v.tjHb, hot.tj), 0)} °C.`, `Thermal cut-out: ${where.en} heatsink at ${f1(hs, 0)} °C (threshold ${INV.tHsTrip} °C), T_j ${f1(Math.max(v.tjHb, hot.tj), 0)} °C.`),
      warning:
        p.fault === 'shoot-through'
          ? bi(`Conduction croisée : ${fmtW(v.pSt)} perdus à chaque commutation, même à vide. La sonde du radiateur arrête l’onduleur avant la destruction des IRF840.`, `توصيل متقاطع: ‏${fmtW(v.pSt)} تضيع عند كل تبديل حتى في الفراغ. يوقف مسبار المشتّت العاكس قبل تلف IRF840.`, `Shoot-through: ${fmtW(v.pSt)} lost at every switching edge, even at no load. The heatsink sensor stops the inverter before the IRF840s are destroyed.`)
          : undefined,
    };
  }
  const warns: BiText[] = [];
  if (p.fault === 'fet-open') warns.push(bi(`Grille de Q${p.npar}A coupée : ${hot.name} porte ${fmtA(hot.iOn)} seul et chauffe à ${f1(hot.tj, 0)} °C.`, `بوابة Q${p.npar}A مقطوعة: يحمل ${hot.name} ‏${fmtA(hot.iOn)} وحده ويسخن إلى ${f1(hot.tj, 0)} °C.`, `Q${p.npar}A gate open: ${hot.name} carries ${fmtA(hot.iOn)} alone and heats to ${f1(hot.tj, 0)} °C.`));
  if (p.fault === 'no-clamp') warns.push(bi(`Sans pince RCD, V_DS monte à ${f1(v.vdsPk, 0)} V : avalanche à chaque blocage, ${fmtW(v.fets.reduce((s, f) => s + f.pAval, 0))} absorbés par les MOSFET.`, `دون ملقط RCD يصعد V_DS إلى ${f1(v.vdsPk, 0)} V: انهيار عند كل حجب، و${fmtW(v.fets.reduce((s, f) => s + f.pAval, 0))} تمتصّها MOSFET.`, `Without the RCD clamp, V_DS rises to ${f1(v.vdsPk, 0)} V: avalanche at every turn-off, ${fmtW(v.fets.reduce((s, f) => s + f.pAval, 0))} absorbed by the MOSFETs.`));
  if (p.fault === 'shoot-through') warns.push(bi(`Temps mort nul : ${fmtW(v.pSt)} de conduction croisée dans le pont.`, `زمن ميت معدوم: ‏${fmtW(v.pSt)} من التوصيل المتقاطع في الجسر.`, `Zero dead time: ${fmtW(v.pSt)} of shoot-through in the bridge.`));
  if (mode === 'sag') warns.push(bi(`Bus trop bas (${f1(v.vBus, 0)} V) : modulation saturée, la sortie tombe à ${f1(v.vOut, 0)} V.`, `الخط منخفض جداً (${f1(v.vBus, 0)} V): التعديل مشبع وينخفض المخرج إلى ${f1(v.vOut, 0)} V.`, `Bus too low (${f1(v.vBus, 0)} V): modulation saturated, the output drops to ${f1(v.vOut, 0)} V.`));
  const status =
    mode === 'idle'
      ? bi(`À vide : ${fmtA(v.iIn)} consommés (pilotes, magnétisation), bus ${f1(v.vBus, 0)} V.`, `في الفراغ: ‏${fmtA(v.iIn)} مستهلكة (المشغّلات، المغنطة)، والخط ${f1(v.vBus, 0)} V.`, `No load: ${fmtA(v.iIn)} drawn (drivers, magnetising), bus ${f1(v.vBus, 0)} V.`)
      : bi(
          `${fmtW(v.pOut)} sous ${f1(v.vOut, 0)} V : ${fmtA(v.iIn)} à la batterie, rendement ${f1(v.eta * 100, 1)} %.`,
          `${fmtW(v.pOut)} تحت ${f1(v.vOut, 0)} V: ‏${fmtA(v.iIn)} من البطارية، والمردود ${f1(v.eta * 100, 1)} %.`,
          `${fmtW(v.pOut)} at ${f1(v.vOut, 0)} V: ${fmtA(v.iIn)} from the battery, efficiency ${f1(v.eta * 100, 1)} %.`
        );
  const warning = warns.length ? { fr: warns.map((x) => x.fr).join(' '), ar: warns.map((x) => x.ar).join(' '), en: warns.map((x) => x.en).join(' ') } : undefined;
  return { status, warning };
}

export function buildInvReport(p: InvSimParams, sim: InvSimReadout, lang: Lang): VoltageCalcReport {
  const v = sim.v;
  const L = (fr: string, ar: string, en: string) => ({ fr, ar, en })[lang];
  const fA = v.fets.filter((f) => f.side === 'A' && f.on);
  const steps: VoltageCalcReport['steps'] = [
    { label: L('Rapport cyclique du push-pull', 'نسبة الدور لطور push-pull', 'Push-pull duty cycle'), formula: 'V_bus = 0,97 · 2·n·D·V_bat', substitution: `D = ${f1(v.vBus, 0)} / (0,97 × 2 × ${INV.nTr} × ${f1(v.vbatEff, 2)})`, result: `${f1(v.d * 100, 1)} %`, tone: 'sky' },
    { label: L('Courant pendant la conduction', 'التيار أثناء التوصيل', 'Current while conducting'), formula: 'I_on = I_bat / (2·D)', substitution: `${f1(v.iIn, 2)} / (2 × ${f1(v.d, 3)})`, result: fmtA(v.iOn), tone: 'amber' },
    { label: L('Partage entre MOSFET en parallèle', 'التقاسم بين MOSFET على التوازي', 'Sharing between paralleled MOSFETs'), formula: 'I_k = I_on · (1/R_k) / Σ(1/R_i)', substitution: fA.map((f) => `${f.name} ${f1(f.rds * 1e3, 2)} mΩ`).join(' · '), result: fA.map((f) => fmtA(f.iOn)).join(' / '), tone: 'amber' },
    { label: L('Indice de modulation', 'مؤشّر التعديل', 'Modulation index'), formula: 'm = 230·√2 / (V_bus·|H|)', substitution: `325 / (${f1(v.vBus, 0)} × |H|)`, result: f1(v.m, 3), tone: 'sky' },
    { label: L('Fréquence de coupure du filtre', 'تردد قطع المرشّح', 'Filter corner frequency'), formula: 'f_0 = 1 / (2π·√(L·C))', substitution: '2 mH · 2,2 µF', result: `${f1(1 / (2 * Math.PI * Math.sqrt(INV.l * INV.c)), 0)} Hz`, tone: 'sky' },
    { label: L('Rendement global', 'المردود الإجمالي', 'Overall efficiency'), formula: 'η = P_out / (V_bornes·I_bat)', substitution: `${f1(v.pOut, 1)} / (${f1(v.vbatEff, 2)} × ${f1(v.iIn, 2)})`, result: v.pOut > 0 ? `${f1(v.eta * 100, 1)} %` : '—', tone: 'emerald' },
  ];
  return {
    headerTitle: L('Calculs : onduleur 12 V → 230 V', 'الحسابات: عاكس 12 V ← 230 V', 'Calculations: 12 V → 230 V inverter'),
    summaryEquation: `${p.vbat} V · ${p.pload} W · ${p.npar}×IRF3205 ${L('par côté', 'لكل جهة', 'per side')} · SPWM ${fmtHz(p.fsw)}`,
    steps,
  };
}
