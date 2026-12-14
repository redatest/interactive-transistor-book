import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { Lang, tr } from '../../types';
import { fmtA, fmtW, INV, InvSimParams, InvSimReadout, nearOn } from '../../utils/inverterPhysics';
import { Pcb, PcbFrame, Pt, clamp } from '../pcb/PcbEngine';

/**
 * Carte onduleur : côté 12 V à gauche (bornier batterie, deux rangées d'IRF3205 sur radiateurs, SG3525,
 * pinces RCD), transformateur au centre, côté 360 V à droite (pont redresseur, condensateur de bus,
 * pont en H de 4 × IRF840 piloté par l'EGS002, filtre L1/C5 et bornier de sortie 230 V).
 * Couches : drains et grilles en surface, sources (masse) et retours de pince sur la face cuivre du dessous.
 */

interface Props {
  params: InvSimParams;
  sim: InvSimReadout;
  lang: Lang;
}

const ROSE = '#fda4af';
const SKY = '#7dd3fc';
const AMBER = '#fcd34d';
const ORANGE = '#fdba74';
const VIOLET = '#c4b5fd';

const ROW_A = 12;
const ROW_B = 46;
const HV_P = 6; // rail + 360 V
const HV_N = 62; // rail − 360 V (dessous)

function rowXs(n: number) {
  return n <= 1 ? [20] : n === 2 ? [16, 24] : [12, 20, 28];
}

function buildBoard(b: Pcb, p: InvSimParams, sim: InvSimReadout, k: number, side: 'A' | 'B', lang: Lang): string {
  const L = (fr: string, ar: string, en: string) => tr(lang, fr, ar, en);
  const v = sim.v;
  const w = sim.wave;
  const running = sim.mode !== 'lvc' && sim.mode !== 'overload' && sim.mode !== 'overheat';
  const ppOn = running && v.iIn > 0.5;
  const vab = w.vab[k] ?? 0;
  const vo = w.vo[k] ?? 0;
  const iL = w.iL[k] ?? 0;
  const ipk = Math.max(0.05, ...w.iL.map(Math.abs));
  const flOut = running && p.pload > 0.5 ? clamp(0.2 + Math.abs(iL) / ipk, 0, 1) : 0;
  const flPp = ppOn ? clamp(0.3 + v.iIn / INV.iInMax, 0, 1) : 0;
  const vBat = clamp(v.vbatEff / 15, 0, 1) * 0.35;
  const heatOf = (tj: number) => clamp((tj - INV.tAmb) / (INV.tjMax - INV.tAmb), 0, 1);
  const xs = rowXs(p.npar);
  const fets = (s: 'A' | 'B') => v.fets.filter((f) => f.side === s);
  const hvOn = running;
  const vHv = clamp(v.vBus / 400, 0, 1);
  const q3 = hvOn && vab > 1;
  const q5 = hvOn && vab < -1;
  const st = p.fault === 'shoot-through';

  // ------------------------------------------------------------ batterie
  const j1 = b.terminal('J1', 5, 32, 90, `${p.vbat.toFixed(1)} V`, ['−', '+'], 'dc');
  const ct: Pt = [41, 30];
  b.padTht(ct[0], ct[1], 1.1);
  b.net({ paths: [], v: vBat, flow: flPp, bottom: [[j1.p2, [9, j1.p2[1]], [9, 29], [38, 29], [38, 30], ct]] });

  // ------------------------------------------------------------ rangées de MOSFET du push-pull
  const tr1 = b.transformer('TR1', 50, 30, '2+2:80', ppOn ? { color: '#f97316', amount: 0.15 + 0.3 * flPp } : undefined);
  const sg = b.soic8('U1', 24, 33, 'SG3525');
  for (const s of ['A', 'B'] as const) {
    const y = s === 'A' ? ROW_A : ROW_B;
    const py = y + 1;
    const dBar = y + 6;
    const gBus = y + 10;
    const sBar = s === 'A' ? 26 : 59;
    const fs = fets(s);
    const hot = Math.max(...fs.map((f) => f.tj));
    b.heatsink(20, y, 26, 8, heatOf(hot) * 0.8);
    const parts = xs.map((x, j) => {
      const f = fs[j];
      const dead = f && !f.on;
      return { x, f, q: b.to220(f?.name ?? `Q${j + 1}${s}`, x, y, dead ? 'G ✕' : 'IRF3205', f ? heatOf(f.tj) : 0), dead };
    });
    const active = ppOn && side === s;
    // drains (surface) → extrémité du demi-primaire
    const end = s === 'A' ? tr1.p1 : tr1.p2;
    b.net({
      paths: [...parts.map(({ x }) => [[x, py], [x, dBar]] as Pt[]), [[xs[0], dBar], [34, dBar], [34, end[1]], end]],
      v: active ? 0.02 : clamp((2 * v.vbatEff) / 70, 0, 1),
      flow: active ? flPp : 0,
      rev: true,
    });
    // grilles : traversée par le dessous puis bus en surface vers le SG3525
    for (const { x, dead } of parts) {
      const gx = x - 2.54;
      b.net({ paths: [], v: 0.15, flow: active && !dead ? 0.3 : 0, bottom: [b.bottomBridge([[gx, py], [gx, gBus]])] });
    }
    const gx0 = xs[0] - 2.54;
    const sgPin = s === 'A' ? sg[5] : sg[4];
    if (s === 'A') b.net({ paths: [[[gx0, gBus], [sgPin[0], gBus], sgPin]], v: 0.15, flow: active ? 0.3 : 0 });
    else b.net({ paths: [[[gx0, gBus], [sgPin[0], gBus]], [[sgPin[0], 40], sgPin]], v: 0.15, flow: active ? 0.3 : 0, bottom: [b.bottomBridge([[sgPin[0], gBus], [sgPin[0], 40]])] });
    // sources (dessous) → masse batterie
    const sx = parts.map(({ x }) => x + 2.54);
    const ret: Pt[] = s === 'A' ? [[5, sBar], [5, j1.p1[1]]] : [[2, sBar], [2, j1.p1[1]], j1.p1];
    b.net({ paths: [], v: 0, flow: active ? flPp : 0, bottom: [...sx.map((x) => [[x, py], [x, sBar]] as Pt[]), [[sx[sx.length - 1], sBar], ...ret]] });
    // pince RCD : D → R ∥ C → retour au point milieu (dessous)
    const yc = s === 'A' ? 9 : 44;
    const noClamp = p.fault === 'no-clamp';
    const d = b.diode(s === 'A' ? 'D5' : 'D6', 39, yc, 0, { label: noClamp ? '✕' : 'UF4007', glow: active && !noClamp ? { color: '#f43f5e', amount: 0.5 } : undefined });
    const c = b.cap(s === 'A' ? 'C1' : 'C2', 46, yc, 0, 10e-9, 100, { alarm: noClamp });
    const r = b.res(s === 'A' ? 'R1' : 'R2', 46, yc + 6, 0, '102');
    b.net({ paths: [[[34, s === 'A' ? dBar : 35], [34, yc], d.p1]], v: 0.5, flow: 0 });
    if (!noClamp) {
      b.net({ paths: [[d.p2, c.p1], [[43, yc], [43, yc + 6], r.p1]], v: 0.65, flow: active ? 0.5 : 0 });
      b.net({ paths: [[c.p2, [52, yc], [52, yc + 6], r.p2]], v: vBat, flow: 0, bottom: [s === 'A' ? [[52, yc + 6], [52, 20], [38, 20], [38, 29]] : [[52, yc + 6], [52, 41], [38, 41], [38, 30]]] });
    }
  }

  // ------------------------------------------------------------ redressement et bus 360 V
  // pont de 4 diodes ultra-rapides (secondaire à 20–25 kHz : un pont 50 Hz type DB107 y chaufferait)
  const dg = ppOn ? { color: '#f97316', amount: 0.35 } : undefined;
  b.diode('D1', 62, 21, -90, { label: 'UF5408', glow: dg });
  b.diode('D3', 62, 29, -90, { label: 'UF5408', glow: dg });
  b.diode('D2', 67, 31, -90, { label: 'UF5408', glow: dg });
  b.diode('D4', 67, 39, -90, { label: 'UF5408', glow: dg });
  b.net({ paths: [[tr1.s1, [62, tr1.s1[1]]], [[62, 23.4], [62, 26.6]]], v: vHv * 0.5, ac: true, flow: ppOn ? 0.4 : 0 });
  b.net({ paths: [[tr1.s2, [67, tr1.s2[1]]], [[67, 33.4], [67, 36.6]]], v: vHv * 0.5, ac: true, flow: ppOn ? 0.4 : 0, rev: true });
  const cbus = b.cap('C3', 62, 54, 0, 100e-6, 400, { charge: v.vBus / 400 });
  b.net({ paths: [[[62, 18.6], [62, 16], [71, 16], [71, HV_P], [92, HV_P]], [[67, 28.6], [71, 28.6], [71, 16]]], v: vHv, flow: hvOn ? 0.4 : 0, bottom: [[cbus.p1, [57, cbus.p1[1]], [57, HV_P], [71, HV_P]]] });
  b.net({ paths: [], v: 0, flow: hvOn ? 0.4 : 0, rev: true, bottom: [b.bottomBridge([[62, 31.4], [62, HV_N]]), b.bottomBridge([[67, 41.4], [67, HV_N]]), [[62, HV_N], [94.54, HV_N]], [cbus.p2, [cbus.p2[0], HV_N]]] });

  // ------------------------------------------------------------ pont en H
  const tjHb = heatOf(v.tjHb);
  const qa = b.to220('Q3', 78, 16, st ? 'IRF840 !' : 'IRF840', q3 || st ? tjHb : tjHb * 0.4);
  const qb = b.to220('Q4', 78, 42, st ? 'IRF840 !' : 'IRF840', !q3 || st ? tjHb : tjHb * 0.4);
  const qc = b.to220('Q5', 92, 16, 'IRF840', q5 ? tjHb : tjHb * 0.4);
  const qd = b.to220('Q6', 92, 42, 'IRF840', !q5 ? tjHb : tjHb * 0.4);
  const vA = hvOn ? (vab > 1 ? vHv : 0.02) : 0;
  const vB = hvOn ? (vab < -1 ? vHv : 0.02) : 0;
  b.net({ paths: [[qa[1], [78, HV_P]], [qc[1], [92, HV_P]]], v: vHv, flow: q3 || q5 ? flOut : 0 });
  b.net({ paths: [[qa[2], [80.54, 30]], [qb[1], [78, 30], [80.54, 30]], [[78, 30], [73, 30], [73, 50]]], v: vA, flow: flOut, rev: iL < 0 });
  b.net({ paths: [[qc[2], [94.54, 30]], [qd[1], [92, 30], [94.54, 30]], [[94.54, 30], [99, 30], [99, 58.54]]], v: vB, flow: flOut, rev: iL >= 0 });
  b.net({ paths: [], v: 0, flow: hvOn && !q3 ? flOut * 0.6 : 0, bottom: [[qb[2], [80.54, HV_N]], [qd[2], [94.54, HV_N]]] });
  const egs = b.soic8('U2', 86, 30, 'EGS002');
  const gNet = (pts: Pt[][], on: boolean, bottom?: Pt[][]) => b.net({ paths: pts, v: 0.15, flow: hvOn && on ? 0.35 : 0, bottom });
  gNet([[[84.095, 24], egs[8]]], q3, [b.bottomBridge([qa[0], [75.46, 24], [84.095, 24]])]);
  gNet([[[84.095, 36], egs[1]]], !q3, [b.bottomBridge([qb[0], [75.46, 36], [84.095, 36]])]);
  gNet([[qc[0], [89.46, 24], [87.905, 24], egs[5]]], q5);
  gNet([[qd[0], [89.46, 36], [87.905, 36], egs[4]]], !q5);

  // ------------------------------------------------------------ filtre LC et sortie
  const l1 = b.inductor('L1', 85, 50, 0, 'smd', '2mH', { glow: flOut > 0.05 ? { color: '#f97316', amount: 0.1 + 0.3 * flOut } : undefined });
  const c5 = b.cap('C5', 85, 59, 0, 2.2e-6, 400, { x2: true });
  const j2 = b.terminal('J2', 97, 56, 90, '230 V~', ['~', '~'], 'ac');
  const vOutN = clamp(Math.abs(vo) / 400, 0, 1);
  b.net({ paths: [[[73, 50], l1.p1]], v: vA, flow: flOut, rev: iL < 0, ac: true });
  b.net({ paths: [[l1.p2, [95, l1.p2[1]], [95, j2.p1[1]], j2.p1], [c5.p2, [91.5, c5.p2[1]], [91.5, l1.p2[1]]]], v: vOutN, flow: flOut, rev: iL < 0, ac: true });
  b.net({ paths: [[[99, 58.54], j2.p2], [c5.p1, [c5.p1[0], 63], [99, 63], [99, 58.54]]], v: vB, flow: flOut, rev: iL >= 0, ac: true });

  // ------------------------------------------------------------ repères
  const hotA = fets('A').reduce((a, f) => (f.tj > a.tj ? f : a), fets('A')[0]);
  b.co(5, 32, 9, `${fmtA(v.iIn)} · ${v.vbatEff.toFixed(2)} V`, AMBER, 10, 120);
  b.co(20, ROW_A, 18, `${hotA.name} ${fmtA(hotA.iOn)} · T_j ${hotA.tj.toFixed(0)} °C`, p.fault === 'fet-open' || hotA.tj > INV.tjMax ? '#f87171' : ORANGE, -40, -50);
  b.co(39, 9, 2, `V_DS ${v.vdsPk.toFixed(0)} V${p.fault === 'no-clamp' ? ' > 55 V' : ''}`, p.fault === 'no-clamp' ? '#f87171' : ROSE, 30, -70);
  b.co(62, 54, 14, `${L('Bus', 'الخط', 'Bus')} ${v.vBus.toFixed(0)} V`, VIOLET, -70, 70);
  b.co(78, 16, 14, st ? `${L('Conduction croisée', 'توصيل متقاطع', 'Shoot-through')} ${fmtW(v.pSt)}` : `v_AB ${vab.toFixed(0)} V · T_j ${v.tjHb.toFixed(0)} °C`, st || v.tjHb > INV.tjMax ? '#f87171' : ORANGE, 20, -60);
  b.co(97, 56, 9, running ? `${vo.toFixed(0)} V · ${fmtA(iL)}` : '0 V', SKY, 10, 70);

  if (!running) return sim.status[lang];
  if (!ppOn) return L('À vide : le pont maintient 230 V, le push-pull ne fournit que les pertes', 'في الفراغ: يحافظ الجسر على 230 V ولا يقدّم push-pull إلا الضياعات', 'No load: the bridge holds 230 V, the push-pull only supplies the losses');
  return `${L('Côté', 'الجهة', 'Side')} ${side} · v_AB ${vab.toFixed(0)} V · ${fmtW(v.pOut)}`;
}

const BTN = 'px-2 py-1 rounded-md text-[11px] font-semibold border cursor-pointer';
const OFF = 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200';

export const InverterPcbView: React.FC<Props> = ({ params, sim, lang }) => {
  const n = sim.wave.t.length;
  const kp = nearOn(sim.wave.vab, Math.round(n * 0.25), 1);
  const kn = nearOn(sim.wave.vab, Math.round(n * 0.75), -1);
  const marks = [
    { k: kp, s: 'A' as const, t: { fr: 'Crête + · côté A', ar: 'القمّة + · الجهة A', en: 'Peak + · side A' } },
    { k: kp, s: 'B' as const, t: { fr: 'Crête + · côté B', ar: 'القمّة + · الجهة B', en: 'Peak + · side B' } },
    { k: kn, s: 'A' as const, t: { fr: 'Crête − · côté A', ar: 'القمّة − · الجهة A', en: 'Peak − · side A' } },
  ];
  const [m, setM] = useState(0);
  const [k, setK] = useState(marks[0].k);
  const [side, setSide] = useState<'A' | 'B'>('A');
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (!play) return;
    const id = window.setInterval(() => {
      setK((x) => (x + Math.max(1, Math.round(n / 24))) % n);
      setSide((s) => (s === 'A' ? 'B' : 'A'));
    }, 300);
    return () => window.clearInterval(id);
  }, [play, n]);
  return (
    <div className="flex flex-col gap-2">
      <PcbFrame lang={lang} build={(b) => buildBoard(b, params, sim, Math.min(k, n - 1), side, lang)} umax={`${Math.round(sim.v.vBus)} V`} tag="INV·300 W 12→230 V rev B · 2026-12" />
      <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 px-3 py-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPlay((x) => !x)}
            className="p-1.5 rounded-md border border-stone-300 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-800 cursor-pointer"
            title={play ? tr(lang, 'Pause', 'إيقاف مؤقت', 'Pause') : tr(lang, 'Lecture', 'تشغيل', 'Play')}
          >
            {play ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
          {marks.map((mk, j) => (
            <button key={j} type="button" onClick={() => (setPlay(false), setM(j), setK(mk.k), setSide(mk.s))} className={`${BTN} ${!play && m === j && k === mk.k && side === mk.s ? 'bg-cyan-600 border-cyan-600 text-white' : OFF}`}>
              {mk.t[lang]}
            </button>
          ))}
        </div>
        <p className="mt-1.5 text-xs text-stone-700 dark:text-stone-200" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          {sim.status[lang]}
        </p>
      </div>
    </div>
  );
};
