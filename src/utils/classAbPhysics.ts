// Cas pratique « Amplificateur audio classe AB » : étage de sortie push-pull complémentaire (TIP41C / TIP42C),
// polarisation par multiplicateur de V_BE, résistances d'émetteur 0,22 Ω, contre-réaction globale (gain 23).
// Étage de sortie résolu exactement (diodes exponentielles + R_E) et tabulé ; boucle fermée quasi statique :
//   v_b = A·(k·v_in − v_o/G), A = T(f)·G, k = (1 + T)/T (gain linéaire exact, distorsion divisée par 1 + T), gain de boucle T(f) = min(T_max, T_1k·1 kHz / f).
// Thermique : T_h = T_a + P_tot·R_th(radiateur), T_j = T_h + P_transistor·R_th(j-c), V_BE dérive de −2,2 mV/°C.
// Unités SI.
import { BiText, Lang } from '../types';
import { VoltageCalcReport } from './voltageCalculations';
import { ScopePlot, ScopeTrace } from './inductorPhysics';

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

export type AbProbe = 'out' | 'currents' | 'error' | 'spectrum';
export type AbFault = 'none' | 'bias-short' | 'thermal' | 'q-short';
export type AbMode = 'idle' | 'ok' | 'clip' | 'xover' | 'runaway' | 'dc';

export const AB = {
  gain: 23, // 1 + 22 kΩ / 1 kΩ
  re: 0.22,
  vt: 0.026,
  vbe0: 1.25, // V_BE pilote + sortie (montage Darlington complémentaire) à 50 mA, 25 °C
  i0: 0.05,
  tcVbe: 4.4e-3, // deux jonctions en série : 2 × 2,2 mV/°C
  t1k: 30, // gain de boucle à 1 kHz
  tMax: 300,
  vasHead: 1.0, // marge du VAS sous chaque rail
  rthHs: 2.5, // radiateur commun (°C/W)
  rthJc: 1.92, // TIP41C
  tAmb: 25,
  tjMax: 150,
  kComp: 1.15, // couplage thermique du multiplicateur de V_BE
};

export interface AbSimParams {
  chapterId: number;
  exampleId: string;
  vcc: number;
  /** amplitude crête de l'entrée (V) */
  vin: number;
  f: number;
  rl: number;
  /** courant de repos réglé à froid (A) */
  iq: number;
  probe: AbProbe;
  fault: AbFault;
}

export function createDefaultAbParams(o: Partial<AbSimParams> = {}): AbSimParams {
  return { chapterId: 1, exampleId: '', vcc: 20, vin: 0.3, f: 1000, rl: 8, iq: 0.05, probe: 'out', fault: 'none', ...o };
}

/** Courant de collecteur d'un transistor de sortie pour une tension base – point milieu u (V_BE + I·R_E = u). */
function icOf(u: number, dT: number): number {
  const vbe0 = AB.vbe0 - AB.tcVbe * dT;
  // u = vbe0 + 2·Vt·ln(I/I0) + I·Re (pilote + sortie) ; Newton sur x = ln(I/I0)
  const n = 2 * AB.vt;
  let x = Math.min(10, (u - vbe0) / n);
  if (x < -60) return AB.i0 * Math.exp(x);
  for (let k = 0; k < 40; k++) {
    const i = AB.i0 * Math.exp(x);
    const g = vbe0 + n * x + i * AB.re - u;
    const dg = n + i * AB.re;
    const nx = x - g / dg;
    if (Math.abs(nx - x) < 1e-10) {
      x = nx;
      break;
    }
    x = Math.max(-80, Math.min(12, nx));
  }
  return AB.i0 * Math.exp(x);
}

/** Courant de repos pour une tension de polarisation V_bias et un échauffement dT des jonctions. */
export function iqOf(vbias: number, dT: number): number {
  return icOf(vbias / 2, dT);
}

/** Tension de polarisation qui donne iq à 25 °C. */
export const vbiasFor = (iq: number) => 2 * (AB.vbe0 + 2 * AB.vt * Math.log(iq / AB.i0) + iq * AB.re);

export const loopGain = (f: number) => Math.min(AB.tMax, (AB.t1k * 1000) / f);

interface Stage {
  vbias: number;
  dT: number;
}

/** v_b nécessaire pour obtenir v_o sur R_L (bissection, v_b croissant avec v_o). */
function vbFor(vo: number, rl: number, s: Stage): number {
  const target = vo / rl;
  let lo = vo - 30;
  let hi = vo + 30;
  for (let k = 0; k < 60; k++) {
    const vb = (lo + hi) / 2;
    const i = icOf(vb + s.vbias / 2 - vo, s.dT) - icOf(vo - (vb - s.vbias / 2), s.dT);
    if (i > target) hi = vb;
    else lo = vb;
  }
  return (lo + hi) / 2;
}

export interface AbValues {
  vbias: number;
  iq: number;
  th: number;
  tj: number;
  vpk: number;
  vclip: number;
  ipk: number;
  pout: number;
  pin: number;
  pdis: number;
  eta: number;
  thd: number;
  harm: number[];
  loop: number;
  clip: boolean;
}

export interface AbCard {
  label: BiText;
  value: string;
  tone: 'orange' | 'rose' | 'amber' | 'sky' | 'emerald' | 'indigo' | 'stone';
}

export interface AbSimReadout {
  mode: AbMode;
  v: AbValues;
  cards: AbCard[];
  status: BiText;
  warning?: BiText;
  plot: ScopePlot;
  wave: { t: number[]; vin: number[]; vo: number[]; ic1: number[]; ic2: number[] };
}

/** Dissipation moyenne des deux transistors pour une sinusoïde d'amplitude vp (formule de classe B + repos). */
function pDissOf(vcc: number, vp: number, rl: number, iq: number): number {
  const ip = vp / rl;
  return Math.max(0, (2 * vcc * ip) / Math.PI - (vp * ip) / 2) + 2 * vcc * iq;
}

function thermal(p: AbSimParams, vp: number): { vbias: number; iq: number; th: number; tj: number; runaway: boolean } {
  const vbias0 = p.fault === 'bias-short' ? 0 : vbiasFor(p.iq);
  let th = AB.tAmb;
  let tj = AB.tAmb;
  let iq = 0;
  let vbias = vbias0;
  for (let k = 0; k < 400; k++) {
    // le multiplicateur suit le radiateur (sauf s'il n'y est pas fixé)
    const comp = p.fault === 'thermal' || p.fault === 'bias-short' ? 0 : AB.kComp;
    vbias = Math.max(0, vbias0 - comp * 2 * AB.tcVbe * (th - AB.tAmb) * (vbias0 > 0 ? 1 : 0));
    iq = iqOf(vbias, tj - AB.tAmb);
    const pd = pDissOf(p.vcc, vp, p.rl, iq);
    const nth = AB.tAmb + pd * AB.rthHs;
    const ntj = nth + (pd / 2) * AB.rthJc;
    if (ntj > 400) return { vbias, iq, th: nth, tj: ntj, runaway: true };
    th += 0.5 * (nth - th);
    tj += 0.5 * (ntj - tj);
  }
  return { vbias, iq, th, tj, runaway: tj > AB.tjMax };
}

const N = 200;

function dftHarm(x: number[]): number[] {
  const out: number[] = [];
  for (let h = 1; h <= 9; h++) {
    let re = 0;
    let im = 0;
    for (let n = 0; n < x.length; n++) {
      const a = (2 * Math.PI * h * n) / x.length;
      re += x[n] * Math.cos(a);
      im -= x[n] * Math.sin(a);
    }
    out.push((2 * Math.hypot(re, im)) / x.length);
  }
  return out;
}

function solve(p: AbSimParams) {
  const G = AB.gain;
  const T = loopGain(p.f);
  const A = T * G;
  const vpIdeal = Math.min(G * p.vin, p.vcc);
  const th0 = thermal(p, vpIdeal);
  const st: Stage = { vbias: th0.vbias, dT: th0.tj - AB.tAmb };
  const vbMax = p.vcc - AB.vasHead - st.vbias / 2;
  // table v_o → v_b nécessaire
  const M = 241;
  const voT: number[] = [];
  const vbT: number[] = [];
  for (let k = 0; k < M; k++) {
    const vo = -p.vcc + (2 * p.vcc * k) / (M - 1);
    voT.push(vo);
    vbT.push(vbFor(vo, p.rl, st));
  }
  const interp = (xs: number[], ys: number[], x: number) => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[xs.length - 1]) return ys[ys.length - 1];
    let lo = 0;
    let hi = xs.length - 1;
    while (hi - lo > 1) {
      const m = (lo + hi) >> 1;
      if (xs[m] <= x) lo = m;
      else hi = m;
    }
    return ys[lo] + ((ys[hi] - ys[lo]) * (x - xs[lo])) / (xs[hi] - xs[lo]);
  };
  // résidu r(v_o) = v_b(v_o) + A·v_o/G, croissant : on l'inverse
  const rT = voT.map((vo, k) => vbT[k] + (A * vo) / G);
  // entrée corrigée de (1 + T)/T : le gain linéaire vaut exactement G (dans un vrai ampli, la phase de T rend l'erreur de gain négligeable)
  const kIn = (1 + T) / T;
  const voClipHi = interp(vbT, voT, vbMax);
  const voClipLo = interp(vbT, voT, -vbMax);
  const outOf = (vin: number) => {
    let vo = interp(rT, voT, A * kIn * vin);
    vo = Math.min(voClipHi, Math.max(voClipLo, vo));
    const vb = interp(voT, vbT, vo);
    return { vo, ic1: icOf(vb + st.vbias / 2 - vo, st.dT), ic2: icOf(vo - (vb - st.vbias / 2), st.dT) };
  };
  const per: number[] = [];
  const w = { t: [] as number[], vin: [] as number[], vo: [] as number[], ic1: [] as number[], ic2: [] as number[] };
  for (let n = 0; n < 2 * N; n++) {
    const ph = (2 * Math.PI * n) / N;
    const vin = p.vin * Math.sin(ph);
    const o = p.fault === 'q-short' ? { vo: (p.vcc * p.rl) / (p.rl + AB.re), ic1: p.vcc / (p.rl + AB.re), ic2: 0 } : outOf(vin);
    if (n < N) per.push(o.vo);
    w.t.push(((n / N) * 1e3) / p.f);
    w.vin.push(vin);
    w.vo.push(o.vo);
    w.ic1.push(o.ic1);
    w.ic2.push(o.ic2);
  }
  const harm = dftHarm(per);
  const fund = harm[0];
  const thd = fund > 1e-6 ? Math.sqrt(harm.slice(1).reduce((s, h) => s + h * h, 0)) / fund : 0;
  const vpk = Math.max(...per.map(Math.abs));
  const clip = vpk >= Math.min(voClipHi, -voClipLo) - 0.01;
  const pout = per.reduce((s, x) => s + x * x, 0) / N / p.rl;
  const th = thermal(p, fund);
  const pdis = pDissOf(p.vcc, fund, p.rl, th.iq);
  const pin = pout + pdis;
  const v: AbValues = {
    vbias: th.vbias,
    iq: th.iq,
    th: th.th,
    tj: th.tj,
    vpk,
    vclip: Math.min(voClipHi, -voClipLo),
    ipk: vpk / p.rl,
    pout,
    pin,
    pdis,
    eta: pin > 0 ? pout / pin : 0,
    thd,
    harm,
    loop: T,
    clip,
  };
  return { v, w, runaway: th.runaway };
}

const f1 = (x: number, d = 1) => x.toFixed(d).replace('.', ',');
export const fmtW = (w: number) => (w < 1 ? `${(w * 1e3).toFixed(0)} mW` : `${w.toPrecision(3)} W`);
export const fmtA = (a: number) => (Math.abs(a) < 1 ? `${(a * 1e3).toFixed(0)} mA` : `${a.toPrecision(3)} A`);
export const fmtPct = (x: number) => (x < 0.001 ? `${(x * 100).toFixed(3)} %` : x < 0.01 ? `${(x * 100).toFixed(2)} %` : `${(x * 100).toFixed(1)} %`);
export const fmtHz = (f: number) => (f >= 1e3 ? `${+(f / 1e3).toPrecision(3)} kHz` : `${f.toFixed(0)} Hz`);

function buildPlot(p: AbSimParams, v: AbValues, w: AbSimReadout['wave']): ScopePlot {
  const time = bi('Temps', 'الزمن', 'Time');
  const tr = (label: string, color: string, unit: string, ys: number[], dashed?: boolean): ScopeTrace => ({
    label,
    color,
    unit,
    points: w.t.map((x, i) => [x, ys[i]] as [number, number]),
    dashed,
  });
  if (p.probe === 'currents')
    return {
      title: bi('Courants de collecteur : Q1 (NPN) pousse, Q2 (PNP) tire', 'تيارا المجمّع: Q1 (NPN) يدفع وQ2 (PNP) يسحب', 'Collector currents: Q1 (NPN) pushes, Q2 (PNP) pulls'),
      xLabel: time,
      xUnit: 'ms',
      traces: [tr('i_C Q1', '#f97316', 'A', w.ic1), tr('i_C Q2', '#0ea5e9', 'A', w.ic2)],
    };
  if (p.probe === 'error')
    return {
      title: bi('Résidu de distorsion : v_out − G·v_in', 'بقايا التشويه: v_out − G·v_in', 'Distortion residual: v_out − G·v_in'),
      xLabel: time,
      xUnit: 'ms',
      traces: [tr('erreur', '#e11d48', 'mV', w.vo.map((x, i) => (x - AB.gain * w.vin[i]) * 1e3)), tr('v_in', '#a8a29e', 'V', w.vin, true)],
    };
  if (p.probe === 'spectrum') {
    const fund = v.harm[0] || 1e-9;
    const pts: [number, number][] = [];
    v.harm.forEach((h, k) => {
      const db = Math.max(-120, 20 * Math.log10(Math.max(1e-9, h / fund)));
      pts.push([k + 1, -120], [k + 1, db], [k + 1, -120]);
    });
    return {
      title: bi('Spectre : harmoniques rapportées au fondamental', 'الطيف: التوافقيات منسوبة إلى الأساسية', 'Spectrum: harmonics relative to the fundamental'),
      xLabel: bi('Rang harmonique', 'رتبة التوافقية', 'Harmonic order'),
      xUnit: '×f',
      traces: [{ label: 'dBc', color: '#a855f7', unit: 'dB', points: pts }],
    };
  }
  return {
    title: bi('Sortie haut-parleur et image idéale G·v_in', 'مخرج مكبّر الصوت والصورة المثالية G·v_in', 'Speaker output and the ideal G·v_in'),
    xLabel: time,
    xUnit: 'ms',
    traces: [tr('G·v_in', '#a8a29e', 'V', w.vin.map((x) => x * AB.gain), true), tr('v_out', '#f97316', 'V', w.vo)],
  };
}

export function computeAbSimulation(p: AbSimParams): AbSimReadout {
  const { v, w, runaway } = solve(p);
  let mode: AbMode = 'ok';
  if (p.fault === 'q-short') mode = 'dc';
  else if (runaway) mode = 'runaway';
  else if (p.vin < 1e-4) mode = 'idle';
  else if (v.clip) mode = 'clip';
  else if (v.thd > 0.002 && v.iq < 0.005) mode = 'xover';
  const cards: AbCard[] =
    mode === 'dc'
      ? [
          { label: bi('Tension continue sur le HP', 'جهد مستمر على مكبّر الصوت', 'DC on the speaker'), value: `${f1((p.vcc * p.rl) / (p.rl + AB.re), 1)} V`, tone: 'rose' },
          { label: bi('Courant continu', 'تيار مستمر', 'DC current'), value: fmtA(p.vcc / (p.rl + AB.re)), tone: 'rose' },
          { label: bi('Puissance dans la bobine', 'القدرة في الملف', 'Power in the voice coil'), value: fmtW((p.vcc * p.vcc * p.rl) / (p.rl + AB.re) ** 2), tone: 'rose' },
          { label: bi('Signal audio', 'الإشارة الصوتية', 'Audio signal'), value: '—', tone: 'stone' },
        ]
      : [
          { label: bi('Puissance de sortie', 'قدرة المخرج', 'Output power'), value: fmtW(v.pout), tone: 'orange' },
          { label: bi('Tension crête sur le HP', 'الجهد الأقصى على مكبّر الصوت', 'Peak speaker voltage'), value: `${f1(v.vpk, 2)} V`, tone: v.clip ? 'rose' : 'sky' },
          { label: bi('Distorsion THD', 'التشويه THD', 'Distortion THD'), value: fmtPct(v.thd), tone: v.thd > 0.01 ? 'rose' : v.thd > 0.001 ? 'amber' : 'emerald' },
          { label: bi('Courant de repos I_q', 'تيار السكون I_q', 'Quiescent current I_q'), value: mode === 'runaway' ? '∞' : fmtA(v.iq), tone: mode === 'runaway' ? 'rose' : 'indigo' },
        ];
  cards.push(
    { label: bi('Dissipation (2 transistors)', 'التبديد (ترانزستوران)', 'Dissipation (2 transistors)'), value: mode === 'dc' ? '—' : mode === 'runaway' ? '↑↑' : fmtW(v.pdis), tone: 'amber' },
    { label: bi('Rendement', 'المردود', 'Efficiency'), value: mode === 'dc' || mode === 'runaway' || v.pin === 0 ? '—' : `${f1(v.eta * 100, 0)} %`, tone: 'emerald' },
    { label: bi(`T_j sortie (max ${AB.tjMax} °C)`, `T_j الخرج (الأقصى ${AB.tjMax} °C)`, `Output T_j (max ${AB.tjMax} °C)`), value: mode === 'runaway' ? `> ${AB.tjMax} °C` : mode === 'dc' ? '—' : `${f1(v.tj, 0)} °C`, tone: mode === 'runaway' || v.tj > AB.tjMax ? 'rose' : v.tj > 100 ? 'amber' : 'stone' },
    { label: bi('Gain de boucle à f', 'كسب الحلقة عند f', 'Loop gain at f'), value: `${f1(v.loop, 1)} (${f1(20 * Math.log10(v.loop), 0)} dB)`, tone: 'sky' }
  );
  const { status, warning } = buildStatus(p, v, mode);
  return { mode, v, cards, status, warning, plot: buildPlot(p, v, w), wave: w };
}

function buildStatus(p: AbSimParams, v: AbValues, mode: AbMode): { status: BiText; warning?: BiText } {
  if (mode === 'dc')
    return {
      status: bi('Q1 en court-circuit collecteur-émetteur : le haut-parleur est relié au rail +.', 'Q1 في قصر بين المجمّع والباعث: مكبّر الصوت موصول بالخط +.', 'Q1 shorted collector to emitter: the speaker is tied to the + rail.'),
      warning: bi(
        `Le haut-parleur reçoit ${f1((p.vcc * p.rl) / (p.rl + AB.re), 1)} V continus, soit ${fmtW((p.vcc * p.vcc * p.rl) / (p.rl + AB.re) ** 2)} dans une bobine qui ne bouge plus : elle grille en quelques secondes. Q2, qui tente de ramener la sortie à 0 V, conduit sur le court-circuit. C’est pour cela qu’on ajoute un relais de protection DC qui débranche le haut-parleur.`,
        `يتلقّى مكبّر الصوت ${f1((p.vcc * p.rl) / (p.rl + AB.re), 1)} V مستمرّة، أي ${fmtW((p.vcc * p.vcc * p.rl) / (p.rl + AB.re) ** 2)} في ملف لم يعد يتحرّك: يحترق في ثوانٍ. وQ2 الذي يحاول إعادة المخرج إلى 0 V يوصل على القصر. لهذا نضيف مرحّل حماية DC يفصل مكبّر الصوت.`,
        `The speaker gets ${f1((p.vcc * p.rl) / (p.rl + AB.re), 1)} V DC, i.e. ${fmtW((p.vcc * p.vcc * p.rl) / (p.rl + AB.re) ** 2)} into a coil that no longer moves: it burns within seconds. Q2, trying to pull the output back to 0 V, conducts into the short. This is why a DC protection relay disconnects the speaker.`
      ),
    };
  if (mode === 'runaway')
    return {
      status: bi('Emballement thermique : le courant de repos ne se stabilise pas.', 'انفلات حراري: لا يستقرّ تيار السكون.', 'Thermal runaway: the quiescent current does not settle.'),
      warning: bi(
        'Le multiplicateur de V_BE n’est pas fixé sur le radiateur : il ne voit pas l’échauffement. Les V_BE des transistors de sortie baissent de 2,2 mV/°C, la polarisation fixe fait donc grimper I_q, qui chauffe davantage… jusqu’à la destruction.',
        'مضاعف V_BE غير مثبّت على المشتّت: لا يرى التسخين. ينخفض V_BE لترانزستورات الخرج بمقدار 2.2 mV/°C فيرفع الاستقطاب الثابت I_q الذي يسخّن أكثر… حتى التلف.',
        'The V_BE multiplier is not mounted on the heatsink: it does not see the heating. The output transistors’ V_BE falls by 2.2 mV/°C, so the fixed bias pushes I_q up, which heats more… until destruction.'
      ),
    };
  if (mode === 'idle') return { status: bi(`Pas de signal : les deux transistors conduisent ${fmtA(v.iq)} au repos et dissipent ${fmtW(v.pdis)}.`, `لا إشارة: يوصل الترانزستوران ${fmtA(v.iq)} في السكون ويبدّدان ${fmtW(v.pdis)}.`, `No signal: both transistors idle at ${fmtA(v.iq)} and dissipate ${fmtW(v.pdis)}.`) };
  const warn: BiText[] = [];
  if (mode === 'clip')
    warn.push(
      bi(
        `Écrêtage : la sortie plafonne à ±${f1(v.vclip, 1)} V alors que G·v_in demande ±${f1(AB.gain * p.vin, 1)} V. Les sommets plats sont riches en harmoniques impaires (THD ${fmtPct(v.thd)}).`,
        `قصّ: يبلغ المخرج سقف ±${f1(v.vclip, 1)} V بينما يطلب G·v_in قيمة ±${f1(AB.gain * p.vin, 1)} V. القمم المسطّحة غنية بالتوافقيات الفردية (THD ${fmtPct(v.thd)}).`,
        `Clipping: the output tops out at ±${f1(v.vclip, 1)} V while G·v_in asks for ±${f1(AB.gain * p.vin, 1)} V. Flat tops are rich in odd harmonics (THD ${fmtPct(v.thd)}).`
      )
    );
  if (v.iq < 0.005 && !v.clip)
    warn.push(
      bi(
        `Distorsion de croisement : avec I_q = ${fmtA(v.iq)}, aucun transistor ne conduit franchement autour de 0 V. La contre-réaction (gain de boucle ${f1(v.loop, 0)}) réduit le défaut sans l’effacer.`,
        `تشويه التقاطع: مع I_q = ${fmtA(v.iq)} لا يوصل أيّ ترانزستور بوضوح حول 0 V. تقلّل التغذية العكسية (كسب الحلقة ${f1(v.loop, 0)}) العيب دون أن تمحوه.`,
        `Crossover distortion: with I_q = ${fmtA(v.iq)}, neither transistor conducts properly around 0 V. Feedback (loop gain ${f1(v.loop, 0)}) reduces the defect without erasing it.`
      )
    );
  if (v.tj > 100) warn.push(bi(`T_j = ${f1(v.tj, 0)} °C : le radiateur est juste.`, `T_j = ${f1(v.tj, 0)} °C: المشتّت بالكاد يكفي.`, `T_j = ${f1(v.tj, 0)} °C: the heatsink is marginal.`));
  const cat = (xs: BiText[]) => (xs.length ? { fr: xs.map((x) => x.fr).join(' '), ar: xs.map((x) => x.ar).join(' '), en: xs.map((x) => x.en).join(' ') } : undefined);
  return {
    status: bi(
      `${fmtW(v.pout)} dans ${p.rl} Ω à ${fmtHz(p.f)} : ${f1(v.vpk, 2)} V crête, THD ${fmtPct(v.thd)}, I_q ${fmtA(v.iq)}.`,
      `${fmtW(v.pout)} في ${p.rl} Ω عند ${fmtHz(p.f)}: ‏${f1(v.vpk, 2)} V قمّة، THD ${fmtPct(v.thd)}، I_q ${fmtA(v.iq)}.`,
      `${fmtW(v.pout)} into ${p.rl} Ω at ${fmtHz(p.f)}: ${f1(v.vpk, 2)} V peak, THD ${fmtPct(v.thd)}, I_q ${fmtA(v.iq)}.`
    ),
    warning: cat(warn),
  };
}

export function buildAbReport(p: AbSimParams, sim: AbSimReadout, lang: Lang): VoltageCalcReport {
  const v = sim.v;
  const L = (fr: string, ar: string, en: string) => ({ fr, ar, en })[lang];
  const steps: VoltageCalcReport['steps'] = [
    { label: L('Gain en tension (contre-réaction)', 'كسب الجهد (التغذية العكسية)', 'Voltage gain (feedback)'), formula: 'G = 1 + R_f / R_g', substitution: '1 + 22 kΩ / 1 kΩ', result: `${AB.gain} (${f1(20 * Math.log10(AB.gain), 1)} dB)`, tone: 'amber' },
    { label: L('Polarisation (multiplicateur de V_BE)', 'الاستقطاب (مضاعف V_BE)', 'Bias (V_BE multiplier)'), formula: 'V_bias = 2·V_BE(I_q) + 2·I_q·R_E', substitution: `I_q = ${fmtA(p.iq)} à 25 °C`, result: `${f1(sim.v.vbias, 3)} V`, tone: 'sky' },
  ];
  if (sim.mode !== 'dc' && sim.mode !== 'runaway') {
    steps.push(
      { label: L('Tension crête de sortie', 'الجهد الأقصى للمخرج', 'Peak output voltage'), formula: 'V_pk = min(G·v_in, V_clip)', substitution: `min(${AB.gain} × ${f1(p.vin, 3)}, ${f1(v.vclip, 2)})`, result: `${f1(v.vpk, 2)} V`, tone: v.clip ? 'rose' : 'sky' },
      { label: L('Puissance de sortie', 'قدرة المخرج', 'Output power'), formula: 'P = V_eff² / R_L', substitution: `${f1(v.vpk / Math.SQRT2, 2)}² / ${p.rl}`, result: fmtW(v.pout), tone: 'emerald' },
      { label: L('Dissipation des transistors', 'تبديد الترانزستورات', 'Transistor dissipation'), formula: 'P_d = 2·V_CC·I_pk/π − V_pk·I_pk/2 + 2·V_CC·I_q', substitution: `${p.vcc} V · I_pk ${fmtA(v.ipk)} · I_q ${fmtA(v.iq)}`, result: fmtW(v.pdis), tone: 'amber' },
      { label: L('Température de jonction', 'درجة حرارة الوصلة', 'Junction temperature'), formula: 'T_j = T_a + P_d·R_th(rad) + (P_d/2)·R_th(j-c)', substitution: `25 + ${f1(v.pdis, 2)} × ${AB.rthHs} + ${f1(v.pdis / 2, 2)} × ${AB.rthJc}`, result: `${f1(v.tj, 0)} °C`, tone: v.tj > 100 ? 'rose' : 'sky' },
      { label: L('Gain de boucle', 'كسب الحلقة', 'Loop gain'), formula: 'T(f) = T_1k · 1 kHz / f', substitution: `${AB.t1k} × 1 kHz / ${fmtHz(p.f)}`, result: `${f1(v.loop, 1)}`, tone: 'sky' }
    );
  }
  return {
    headerTitle: L('Calculs : amplificateur classe AB', 'الحسابات: مضخّم من الصنف AB', 'Calculations: class AB amplifier'),
    summaryEquation: `±${p.vcc} V · ${p.rl} Ω · v_in ${f1(p.vin, 2)} V crête · ${fmtHz(p.f)} · I_q ${fmtA(p.iq)}`,
    steps,
  };
}
