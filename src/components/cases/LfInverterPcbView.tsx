import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { Lang, tr } from '../../types';
import { fmtW, LF, LfSimParams, LfSimReadout } from '../../utils/lfInverterPhysics';
import { Pcb, PcbFrame, Pt, clamp } from '../pcb/PcbEngine';

/**
 * Carte de puissance de l'onduleur 600 W : bornier batterie et 4 condensateurs de bus à gauche, deux rangées de MOSFET
 * sur radiateurs (rangée haute S1 | S3, rangée basse S2 | S4, n × IRF3205 chacun), deux IR2110 entre les rangées,
 * contrôleur SPWM et bornier du primaire du transformateur à droite. Masse et shunt sur la face cuivre du dessous.
 */

interface Props {
  params: LfSimParams;
  sim: LfSimReadout;
  lang: Lang;
}

const ROSE = '#fda4af';
const SKY = '#7dd3fc';
const AMBER = '#fcd34d';
const ORANGE = '#fdba74';
const VIOLET = '#c4b5fd';

const TOP = 12;
const BOT = 48;
const A_X0 = 30;
const B_X0 = 60;
const PITCH = 6.5;

function buildBoard(b: Pcb, p: LfSimParams, sim: LfSimReadout, k: number, lang: Lang): string {
  const L = (fr: string, ar: string, en: string) => tr(lang, fr, ar, en);
  const v = sim.v;
  const W = sim.wave;
  const run = sim.running;
  const n = Math.max(1, Math.min(4, Math.round(p.nPar)));
  const ip = W.iP[k] ?? 0;
  const ipk = Math.max(1, ...W.iP.map(Math.abs));
  const pos = (W.t[k] ?? 0) < 10;
  const fl = run ? clamp(0.15 + Math.abs(ip) / ipk, 0, 1) : 0;
  const vBat = clamp(p.vBat / 30, 0, 1) * 0.4;
  const heatOf = (tj: number) => clamp((tj - LF.tAmb) / (150 - LF.tAmb), 0, 1);
  const xs = (x0: number) => Array.from({ length: n }, (_, j) => x0 + j * PITCH);
  const s1 = run && pos;
  const s4 = run && pos;
  const s3 = run && !pos;
  const s2 = run && !pos;
  const vA = run ? (pos ? vBat : 0.02) : 0;
  const vB = run ? (pos ? 0.02 : vBat) : 0;

  // ------------------------------------------------------------ batterie et bus
  const j1 = b.terminal('J1', 4, 32, 90, `${p.vBat.toFixed(1)} V`, ['+', '−'], 'dc');
  const caps = [9, 23, 41, 55].map((y, j) => b.cap(`C${j + 1}`, 15, y, 0, 2200e-6, 35, { charge: p.vBat / 35, alarm: p.fault === 'cap-dry', heat: p.fault === 'cap-dry' ? 0.8 : 0 }));
  b.net({ paths: [[j1.p1, [8, j1.p1[1]], [8, 3], [88, 3]], ...caps.map((c) => [c.p1, [c.p1[0], 3]] as Pt[])], v: vBat, flow: run ? fl * 0.8 : 0 });
  const shunt = b.res('R1', 24, 61, 0, 'R002');
  b.net({ paths: [], v: 0, flow: run ? fl * 0.8 : 0, rev: true, bottom: [[shunt.p1, [10, 61], [10, j1.p2[1]], j1.p2], ...caps.map((c) => [c.p2, [c.p2[0] + 1.5, c.p2[1]], [c.p2[0] + 1.5, 61]] as Pt[])] });

  // ------------------------------------------------------------ rangées de MOSFET
  b.heatsink(56, TOP, 60, 12, heatOf(Math.max(...v.tj)) * 0.8);
  b.heatsink(56, BOT, 60, 12, heatOf(Math.max(...v.tj)) * 0.8);
  const row = (x0: number, y: number, name: string, on: boolean, deadFirst: boolean) =>
    xs(x0).map((x, j) => {
      const dead = deadFirst && j === 0;
      const tj = v.tj[j] ?? LF.tAmb;
      return { x, dead, q: b.to220(`${name}${j + 1}`, x, y, dead ? 'G ✕' : 'IRF3205', on && !dead ? heatOf(tj) : heatOf(tj) * 0.5) };
    });
  const rS1 = row(A_X0, TOP, 'Q1', s1, p.fault === 'gate-open');
  const rS3 = row(B_X0, TOP, 'Q3', s3, false);
  const rS2 = row(A_X0, BOT, 'Q2', s2, false);
  const rS4 = row(B_X0, BOT, 'Q4', s4, false);
  // drains côté haut → rail +
  for (const [r, on] of [[rS1, s1], [rS3, s3]] as const) b.net({ paths: r.map(({ x }) => [[x, TOP + 1], [x, 3]] as Pt[]), v: vBat, flow: on ? fl : 0 });
  // nœuds A et B : sources du haut (barre y 20) et drains du bas (barre y 42) reliés par une colonne
  const node = (top: typeof rS1, bot: typeof rS1, xc: number, vv: number, on: boolean, rev: boolean) =>
    b.net({
      paths: [...top.map(({ x }) => [[x + 2.54, TOP + 1], [x + 2.54, 20]] as Pt[]), [[top[0].x + 2.54, 20], [xc, 20], [xc, 42]], ...bot.map(({ x }) => [[x, BOT + 1], [x, 42]] as Pt[]), [[bot[0].x, 42], [xc, 42]]],
      v: vv,
      flow: on ? fl : 0,
      rev,
    });
  const xA = A_X0 + 3 * PITCH + 4.5;
  const xB = B_X0 + 3 * PITCH + 4.5;
  node(rS1, rS2, xA, vA, run, !pos);
  node(rS3, rS4, xB, vB, run, pos);
  // sources du bas → masse (dessous)
  for (const [r, on] of [[rS2, s2], [rS4, s4]] as const) b.net({ paths: [], v: 0, flow: on ? fl : 0, bottom: [...r.map(({ x }) => [[x + 2.54, BOT + 1], [x + 2.54, 61]] as Pt[]), [[r[r.length - 1].x + 2.54, 61], shunt.p2]] });
  b.net({ paths: [], v: 0, flow: run ? fl * 0.6 : 0, bottom: [[shunt.p2, [shunt.p2[0], 61], [A_X0 + 2.54, 61]]] });

  // ------------------------------------------------------------ pilotes et commande
  const u1 = b.soic8('U1', A_X0 + 8, 31, 'IR2110');
  const u2 = b.soic8('U2', B_X0 + 8, 31, 'IR2110');
  b.qfn('U3', 92, 50, 'EG8010');
  const gate = (r: typeof rS1, y: number, pin: Pt, on: boolean) =>
    b.net({ paths: [[[r[0].x - 2.54, y], [pin[0], y], pin]], v: 0.15, flow: on ? 0.35 : 0, bottom: r.map(({ x }) => b.bottomBridge([[x - 2.54, y < 31 ? TOP + 1 : BOT + 1], [x - 2.54, y]])) });
  gate(rS1, 25, u1[7], s1 && p.fault !== 'gate-open');
  gate(rS2, 37, u1[1], s2);
  gate(rS3, 25, u2[7], s3);
  gate(rS4, 37, u2[1], s4);
  b.net({ paths: [[u1[4], [u1[4][0], 39], [88, 39], [88, 46.3]], [u2[4], [u2[4][0], 39]]], v: 0.2, flow: run ? 0.25 : 0 });

  // ------------------------------------------------------------ primaire du transformateur
  const j2 = b.terminal('J2', 96, 28, 90, 'T1 14 V~', ['A', 'B'], 'ac');
  b.net({ paths: [[[xB, 30], [92, 30], [92, j2.p2[1]], j2.p2]], v: vB, ac: true, flow: run ? fl : 0, rev: pos });
  b.net({ paths: [[j2.p1, [90, j2.p1[1]], [90, 27]]], v: vA, ac: true, flow: run ? fl : 0, rev: !pos, bottom: [b.bottomBridge([[xA, 27], [90, 27]])] });

  // ------------------------------------------------------------ repères
  const tjMax = Math.max(...v.tj);
  b.co(4, 32, 9, run ? `${v.iBatAvg.toFixed(1)} A · ${v.vBusAvg.toFixed(2)} V` : `${p.vBat.toFixed(1)} V`, AMBER, 10, 120);
  b.co(15, 9, 14, p.fault === 'cap-dry' ? `ESR ${(LF.esrBad * 1e3).toFixed(0)} mΩ · ${fmtW(v.pEsr)}` : `4 × 2200 µF · ${v.ripBus.toFixed(2)} Vpp`, p.fault === 'cap-dry' ? '#f87171' : VIOLET, -30, -60);
  b.co(A_X0, TOP, 18, `S1 ${n}× · T_j ${tjMax.toFixed(0)} °C${p.fault === 'gate-open' ? ' · Q11 ✕' : ''}`, p.fault === 'gate-open' || tjMax > 110 ? '#f87171' : ORANGE, -20, -70);
  b.co(xA, 31, 4, `A ${run ? (pos ? `${v.vBusAvg.toFixed(1)} V PWM` : '0 V') : '—'}`, ROSE, 20, 70);
  b.co(96, 28, 9, run ? `${ip.toFixed(0)} A · ${v.iPrms.toFixed(1)} A eff${p.fault === 'dc-bias' ? ` · DC ${v.idc.toFixed(0)} A` : ''}` : '0 A', p.fault === 'dc-bias' ? '#f87171' : SKY, 10, -70);
  b.co(92, 50, 4, `m ${v.m.toFixed(2)} · ${(p.fSw / 1e3).toFixed(0)} kHz`, VIOLET, 10, 70);

  if (!run) return sim.status[lang];
  return pos
    ? L(`Alternance + : S1 découpe, S4 fermé · i_prim ${ip.toFixed(0)} A`, `نصف موجة +: يقطّع S1 وS4 مغلق · i_prim ${ip.toFixed(0)} A`, `Half-cycle +: S1 switching, S4 on · i_prim ${ip.toFixed(0)} A`)
    : L(`Alternance − : S3 découpe, S2 fermé · i_prim ${ip.toFixed(0)} A`, `نصف موجة −: يقطّع S3 وS2 مغلق · i_prim ${ip.toFixed(0)} A`, `Half-cycle −: S3 switching, S2 on · i_prim ${ip.toFixed(0)} A`);
}

const BTN = 'px-2 py-1 rounded-md text-[11px] font-semibold border cursor-pointer';
const OFF = 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200';

export const LfInverterPcbView: React.FC<Props> = ({ params, sim, lang }) => {
  const nW = sim.wave.t.length;
  const marks = [
    { k: Math.round(nW * 0.25), t: { fr: 'Crête +', ar: 'القمّة +', en: 'Peak +' } },
    { k: Math.round(nW * 0.75), t: { fr: 'Crête −', ar: 'القمّة −', en: 'Peak −' } },
  ];
  const [k, setK] = useState(marks[0].k);
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (!play) return;
    const id = window.setInterval(() => setK((x) => (x + Math.max(1, Math.round(nW / 20))) % nW), 300);
    return () => window.clearInterval(id);
  }, [play, nW]);
  return (
    <div className="flex flex-col gap-2">
      <PcbFrame lang={lang} build={(b) => buildBoard(b, params, sim, Math.min(k, nW - 1), lang)} umax={`${params.vBat.toFixed(0)} V`} tag="INV·600 W 24→230 V LF rev A · 2026-12" />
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
            <button key={j} type="button" onClick={() => (setPlay(false), setK(mk.k))} className={`${BTN} ${!play && k === mk.k ? 'bg-orange-600 border-orange-600 text-white' : OFF}`}>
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
