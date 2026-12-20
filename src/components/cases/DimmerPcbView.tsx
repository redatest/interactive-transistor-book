import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { Lang, tr } from '../../types';
import { DM, DmSimParams, DmSimReadout, fmtA, fmtDeg, fmtW } from '../../utils/dimmerPhysics';
import { Pcb, PcbFrame, clamp } from '../pcb/PcbEngine';

/**
 * Carte gradateur : bornier secteur à gauche, condensateur X2 et self L1, triac BTA16 sur radiateur,
 * réseau P1/R1/C1/R2/C2/DB3 en bas, snubber près du triac, charge (lampe ou ventilateur) sur J2.
 * Couleur de tension : |v| rapportée à la crête du secteur.
 */

interface Props {
  params: DmSimParams;
  sim: DmSimReadout;
  lang: Lang;
}

const L_ROW = 8; // phase
const N_ROW = 60; // neutre
const ROSE = '#fda4af';
const SKY = '#7dd3fc';
const AMBER = '#fcd34d';
const ORANGE = '#fdba74';
const VIOLET = '#c4b5fd';

function buildBoard(b: Pcb, p: DmSimParams, sim: DmSimReadout, k: number, lang: Lang): string {
  const L = (fr: string, ar: string, en: string) => tr(lang, fr, ar, en);
  const w = sim.wave;
  const vp = p.vrms * Math.SQRT2;
  const v = w.v[k] ?? 0;
  const cur = w.i[k] ?? 0;
  const vt = w.vt[k] ?? 0;
  const vc = w.vc[k] ?? 0;
  const ipk = Math.max(0.05, ...w.i.map(Math.abs));
  const fl = Math.min(1, Math.abs(cur) / ipk);
  const rev = cur < 0;
  const vn = (x: number) => clamp(Math.abs(x) / vp, 0, 1);
  const heat = clamp((sim.v.tj - DM.tAmb) / (DM.tjMax - DM.tAmb), 0, 1);
  const fan = p.load === 'fan';
  const fault = p.fault;
  const pulse = w.gate.slice(Math.max(0, k - 3), k + 1).some((g) => g > 0);

  // ------------------------------------------------------------ entrée secteur + filtre
  const j1 = b.terminal('J1', 5, 30, 90, `${p.vrms} V~`, ['L', 'N'], 'ac');
  const cx = b.cap('C_X2', 15, 30, 90, 100e-9, 275, { x2: true });
  b.mov('RV1', 15, 46, 0, { label: '275V' });
  const l1 = b.inductor('L1', 28, 16, 0, 'drum', '1mH', { glow: fl > 0.05 ? { color: '#f97316', amount: 0.15 + 0.3 * fl } : undefined });
  b.net({ paths: [[j1.p1, [10, j1.p1[1]], [10, L_ROW], [15, L_ROW]], [cx.p1, [15, L_ROW]], [[15, L_ROW], [20, L_ROW], [20, l1.p1[1]], l1.p1]], v: vn(v), flow: fl, rev, ac: true });
  b.net({ paths: [[j1.p2, [10, j1.p2[1]], [10, N_ROW], [92, N_ROW]], [cx.p2, [15, N_ROW]]], v: 0, flow: fl, rev: !rev, ac: true });

  // ------------------------------------------------------------ charge (bornier J2 + aperçu)
  const j2 = b.terminal('J2', 95, 30, 90, fan ? L('VENTIL.', 'مروحة', 'FAN') : L('LAMPE', 'مصباح', 'LAMP'), ['~', '~'], 'ac');
  b.net({ paths: [[l1.p2, [40, l1.p2[1]], [40, L_ROW], [91, L_ROW], [91, j2.p1[1]], j2.p1]], v: vn(v), flow: fl, rev, ac: true });
  const ld = fan
    ? b.motor('M1', 80, 20, Math.abs(cur) > 0.01 ? 3000 * (sim.v.p / Math.max(1, sim.v.pFull)) : 0, 'FAN', { r: 5, blades: true })
    : b.lamp('LA1', 80, 22, clamp(sim.v.p / Math.max(1, sim.v.pFull), 0, 1) * (fl > 0.02 ? 1 : 0.6));
  void ld;

  // ------------------------------------------------------------ triac sur radiateur
  b.heatsink(62, 30, 18, 6, heat);
  const q = b.to220('Q1', 62, 30, fault === 'triac-short' ? 'BTA16 ✕' : 'BTA16', Math.max(heat, fl * 0.3));
  // MT1 = broche 1, MT2 = broche 2, G = broche 3 (brochage BTA : A1-A2-G)
  b.net({ paths: [[j2.p2, [88, j2.p2[1]], [88, 40], [62, 40], q[1]]], v: vn(v - vt), flow: fl, rev: !rev, ac: true });
  b.net({ paths: [[q[0], [59.46, 44], [56, 44], [56, N_ROW]]], v: 0, flow: fl, rev: !rev, ac: true });

  // ------------------------------------------------------------ snubber
  const rs = b.res('R_s', 74, 46, 90, fault === 'snub-open' ? 'OPEN' : '101');
  const cs = b.cap('C_s', 74, 55, 90, 100e-9, 400, { x2: true, alarm: fault === 'snub-open' && sim.mode === 'refire' });
  b.net({ paths: [[[74, 40], rs.p1]], v: vn(v - vt), flow: 0 });
  b.net({ paths: [[rs.p2, cs.p1]], v: 0.3, flow: 0 });
  b.net({ paths: [[cs.p2, [74, N_ROW]]], v: 0, flow: 0 });

  // ------------------------------------------------------------ réseau de déclenchement
  const pot = b.pot('P1', 26, 36, p.pot, '220K');
  const r1 = b.res('R1', 38, 26, 0, '332');
  const c1 = b.cap('C1', 36, 50, 90, fault === 'c-dry' ? 22e-9 : 100e-9, 400, { alarm: fault === 'c-dry' });
  const r2 = b.res('R2', 44, 44, 90, '103');
  const c2 = b.cap('C2', 44, 54, 90, 47e-9, 100, { charge: Math.abs(vc) / DM.vbo });
  const d1 = b.diode('D1', 52, 36, 90, { label: 'DB3', glow: pulse ? { color: '#a855f7', amount: 0.8 } : undefined, body: '#d97706' });
  const vnet = vn(vt);
  b.net({ paths: [[[46, 40], [46, 26], r1.p2], [r1.p1, [30, 26], [30, 28], [pot[2][0], 28], pot[2]]], v: vnet, flow: 0.1 });
  b.net({ paths: [[pot[1], [26, 46], [36, 46], c1.p1], [[36, 46], [36, 41], [44, 41], r2.p1]], v: clamp(Math.abs(vc) * 1.5 / vp, 0, 1), flow: 0.1 });
  b.net({ paths: [[c1.p2, [36, N_ROW]]], v: 0, flow: 0 });
  b.net({ paths: [[r2.p2, c2.p1], [[44, 48], [49, 48], [49, d1.p2[1]], [52, d1.p2[1]], d1.p2]], v: clamp(Math.abs(vc) / vp, 0, 1), flow: pulse ? 0.6 : 0 });
  b.net({ paths: [[c2.p2, [44, N_ROW]]], v: 0, flow: 0 });
  b.net({ paths: [[d1.p1, [52, 30], [56, 30], [56, 34], [64.54, 34], q[2]]], v: 0.05, flow: pulse ? 0.8 : 0 });
  // MT2 relié au réseau
  b.net({ paths: [[[62, 40], [46, 40]]], v: vn(v - vt), flow: 0 });

  // ------------------------------------------------------------ repères
  b.co(5, 30, 9, `${v.toFixed(0)} V`, ROSE, -20, -75);
  b.co(62, 30, 14, fault === 'triac-short' ? L('Triac en court-circuit', 'ترياك في قصر', 'Triac shorted') : `v_T ${vt.toFixed(Math.abs(vt) < 10 ? 1 : 0)} V · T_j ${sim.v.tj.toFixed(0)} °C`, fault === 'triac-short' || sim.mode === 'refire' ? '#f87171' : ORANGE, -30, -95);
  b.co(44, 54, 3, `v_C2 ${vc.toFixed(1)} V · α ${fmtDeg(sim.v.alpha)}`, fault === 'c-dry' ? '#f87171' : VIOLET, -70, 70);
  b.co(95, 30, 9, `${fmtA(cur)} · ${fmtW(sim.v.p)}`, SKY, -20, -110);
  b.co(74, 46, 2, sim.v.dvdt > 0 ? `dV/dt ${(sim.v.dvdt / 1e6).toPrecision(2)} V/µs` : 'R_s 100 Ω', sim.mode === 'refire' ? '#f87171' : AMBER, 70, 50);

  if (fault === 'triac-short') return L('Triac en court-circuit : pleine onde sur la charge', 'ترياك في قصر: موجة كاملة على الحمل', 'Shorted triac: full wave on the load');
  if (sim.mode === 'refire') return L('Réamorçage spontané : le triac ne se bloque plus', 'إعادة قدح تلقائية: لم يعد الترياك ينحجب', 'Spontaneous re-firing: the triac no longer turns off');
  if (sim.mode === 'off') return L('Le DIAC ne s’amorce pas : charge éteinte', 'لا يُقدح DIAC: الحمل منطفئ', 'The DIAC does not fire: load off');
  return `α ${fmtDeg(sim.v.alpha)} · ${fmtW(sim.v.p)} · i ${fmtA(cur)}`;
}

const BTN = 'px-2 py-1 rounded-md text-[11px] font-semibold border cursor-pointer';
const OFF = 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200';

export const DimmerPcbView: React.FC<Props> = ({ params, sim, lang }) => {
  const n = Math.floor(sim.wave.t.length / 2);
  const a = sim.v.alpha ?? Math.PI / 4;
  const idx = (th: number) => Math.round((th / (2 * Math.PI)) * n) % n;
  const marks = [
    { k: idx(Math.max(0.05, a / 2)), t: { fr: 'Triac bloqué', ar: 'الترياك محجوب', en: 'Triac off' } },
    { k: idx((a + Math.PI) / 2), t: { fr: 'Conduction +', ar: 'توصيل +', en: 'Conduction +' } },
    { k: idx(Math.PI + (a + Math.PI) / 2), t: { fr: 'Conduction −', ar: 'توصيل −', en: 'Conduction −' } },
  ];
  const [k, setK] = useState(marks[1].k);
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (!play) return;
    const id = window.setInterval(() => setK((x) => (x + Math.max(1, Math.round(n / 24))) % n), 250);
    return () => window.clearInterval(id);
  }, [play, n]);
  return (
    <div className="flex flex-col gap-2">
      <PcbFrame lang={lang} build={(b) => buildBoard(b, params, sim, Math.min(k, sim.wave.t.length - 1), lang)} umax={`${Math.round(params.vrms * Math.SQRT2)} V`} tag="DIM·230 BTA16 1 kW rev A · 2026-12" />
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
          {marks.map((m, j) => (
            <button key={j} type="button" onClick={() => (setPlay(false), setK(m.k))} className={`${BTN} ${m.k === k ? 'bg-amber-600 border-amber-600 text-white' : OFF}`}>
              {m.t[lang]}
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
