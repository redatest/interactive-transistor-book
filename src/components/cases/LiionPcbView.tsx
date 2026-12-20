import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { Lang, tr } from '../../types';
import { fmtI, LI, LiSimParams, LiSimReadout, LiState, MODE_TXT } from '../../utils/liionPhysics';
import { Pcb, PcbFrame, clamp } from '../pcb/PcbEngine';
import { liPhases } from './LiionSchematic';

/** Carte chargeur : entrée USB à gauche, TP4056 + LED au centre, DW01A + FS8205A en bas à droite, cellule sur J2. */

interface Props {
  params: LiSimParams;
  sim: LiSimReadout;
  lang: Lang;
}

const VCC = 18;
const GND = 60;
const ROSE = '#fda4af';
const SKY = '#7dd3fc';
const AMBER = '#fcd34d';
const ORANGE = '#fdba74';

function buildBoard(b: Pcb, p: LiSimParams, sim: LiSimReadout, st: LiState, soc: number, lang: Lang): string {
  const L = (fr: string, ar: string, en: string) => tr(lang, fr, ar, en);
  const on = st.i > 0;
  const flow = on ? clamp(0.2 + st.i / 1.2, 0.2, 1) : 0;
  const vIn = clamp(st.vin / 5.5, 0, 1);
  const vB = clamp(st.vbat / 5.5, 0, 1);
  const chrg = st.mode === 'pre' || st.mode === 'cc' || st.mode === 'cv';

  // ------------------------------------------------------------ entrée USB
  const j1 = b.terminal('J1', 5, 32, 90, `USB ${p.vusb} V`, ['+', '−'], 'dc');
  b.usbc('USB1', 8, 9, 0);
  b.bargraph('SOC', 68, 10, 0, clamp(soc, 0, 1));
  const cin = b.cap('C1', 16, 26, 90, 10e-6, 10, { charge: vIn });
  b.net({ paths: [[j1.p1, [10, j1.p1[1]], [10, VCC], [28, VCC]], [cin.p1, [16, VCC]], [[28, VCC], [28, 27], [43.095, 27], [43.095, 31]]], v: vIn, flow, bottom: [[[28, VCC + 2], [28, 42], [46.905, 42], [46.905, 37]]] });
  b.net({ paths: [[j1.p2, [10, j1.p2[1]], [10, GND], [92, GND]], [cin.p2, [16, GND]]], v: 0, flow });

  // ------------------------------------------------------------ U1 et LED
  const u1 = b.soic8('U1', 45, 34, 'TP4056');
  const r1 = b.res('R1', 34, 12, 0, '102');
  const r2 = b.res('R2', 34, 6, 0, '102');
  const d1 = b.led('D1', 41, 12, 0, chrg ? 1 : 0, '#ef4444');
  const d2 = b.led('D2', 41, 6, 0, st.mode === 'done' ? 1 : 0, '#22c55e');
  b.net({ paths: [[[28, VCC], [28, 6], r2.p1], [[28, 12], r1.p1]], v: vIn, flow: 0 });
  b.net({ paths: [[r1.p2, d1.p1]], v: vIn * 0.6, flow: chrg ? 0.25 : 0 });
  b.net({ paths: [[r2.p2, d2.p1]], v: vIn * 0.6, flow: st.mode === 'done' ? 0.25 : 0 });
  b.net({ paths: [[d1.p2, [44.365, 12], u1[7]]], v: 0.05, flow: chrg ? 0.25 : 0 });
  b.net({ paths: [[d2.p2, [45.635, 6], u1[6]]], v: 0.05, flow: st.mode === 'done' ? 0.25 : 0 });
  b.net({ paths: [[u1[3], [45.635, GND]]], v: 0, flow: 0 });
  // R_PROG
  const rp = b.res('R_PROG', 38, 49, 90, p.rprog >= 1000 ? `${(p.rprog / 1000).toFixed(1).replace('.', 'K')}` : `${p.rprog}`);
  b.net({ paths: [[u1[2], [44.365, 39.5], [38, 39.5], rp.p1]], v: 0.18, flow: on ? 0.2 : 0 });
  b.net({ paths: [[rp.p2, [38, GND]]], v: 0, flow: 0 });

  // ------------------------------------------------------------ sortie BAT
  const cout = b.cap('C2', 58, 30, 90, 10e-6, 10, { charge: vB });
  b.net({ paths: [[u1[5], [46.905, 24], [90, 24], [90, 29.46], [95, 29.46]], [cout.p1, [58, 24]]], v: vB, flow });
  b.net({ paths: [[cout.p2, [58, GND]]], v: 0, flow: 0 });

  // ------------------------------------------------------------ cellule et CTN
  const j2 = b.terminal('J2', 95, 32, 90, `Li-ion ${st.vcell.toFixed(2)} V`, ['B+', 'B−'], 'dc');
  const ntc = b.bead('RT1', 84, 12, 'ntc', p.tamb > LI.tHot ? 1 : 0);
  b.net({ paths: [], v: 0.15, flow: 0, bottom: [[u1[1], [43.095, 56], [80, 56], [80, 15], ntc.p1]] });
  b.net({ paths: [], v: 0, flow: 0, bottom: [[ntc.p2, [88, 15], [88, 58], [92, 58], [92, GND]]] });

  // ------------------------------------------------------------ protection DW01A + FS8205A
  const q = b.soic8('U3', 74, 48, '8205A');
  const dw = b.sot23('U2', 84, 52, 'DW01A', st.mode === 'ovp' ? { color: '#ef4444', amount: 0.8 } : undefined);
  b.net({ paths: [[j2.p2, [90, j2.p2[1]], [90, 40], [73.365, 40], q[7]], [[72.095, 40], q[8]]], v: 0.02, flow });
  b.net({ paths: [[q[2], [73.365, GND]], [q[3], [74.635, 53], [73.365, 53]]], v: 0, flow });
  b.net({ paths: [[dw[0], [75.905, 54.5], q[4]]], v: 0.6, flow: 0 });
  b.net({ paths: [[dw[2], [84, 43], [75.905, 43], q[5]]], v: st.mode === 'ovp' ? 0 : 0.6, flow: 0 });

  // ------------------------------------------------------------ repères
  b.co(16, 26, 8, `VCC ${st.vin.toFixed(2)} V`, p.fault === 'cable' || st.limit === 'dropout' ? '#f87171' : ROSE, -40, -70);
  b.co(45, 34, 2, `T_j ${st.tj.toFixed(0)} °C · ${(st.pPass * 1000).toFixed(0)} mW`, st.limit === 'thermal' ? '#f87171' : ORANGE, 40, 95);
  b.co(95, 32, 9, `${fmtI(st.i)} · ${Math.round(Math.min(1, soc) * 100)} %`, SKY, -40, -90);
  b.co(74, 48, 2, st.mode === 'ovp' ? L('Q_charge bloqué', 'Q_charge محجوب', 'Q_charge blocked') : `${(st.i * 2 * (p.fault === 'path-r' ? LI.rFetBad : LI.rFet) * 1000).toFixed(0)} mV`, st.mode === 'ovp' || p.fault === 'path-r' ? '#f87171' : AMBER, 20, 80);

  return `${MODE_TXT[st.mode][lang]} · ${fmtI(st.i)} · V_BAT ${st.vbat.toFixed(2)} V`;
}

const BTN = 'px-2 py-1 rounded-md text-[11px] font-semibold border cursor-pointer';
const OFF = 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200';

export const LiionPcbView: React.FC<Props> = ({ params, sim, lang }) => {
  const phases = liPhases(params);
  const [phase, setPhase] = useState(-1);
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (!play) return;
    const id = window.setInterval(() => setPhase((k) => (k < 0 ? 0 : (k + 1) % phases.length)), 1800);
    return () => window.clearInterval(id);
  }, [play, phases.length]);
  const st = phase < 0 ? sim.st : phases[phase].st;
  const soc = phase < 0 ? params.soc : phases[phase].soc;
  return (
    <div className="flex flex-col gap-2">
      <PcbFrame lang={lang} build={(b) => buildBoard(b, params, sim, st, soc, lang)} umax={`${params.vusb} V`} tag="LI·CHARGE USB 1S rev B · 2026-12" />
      <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 px-3 py-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => (setPlay((x) => !x), phase < 0 && setPhase(0))}
            className="p-1.5 rounded-md border border-stone-300 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-800 cursor-pointer"
            title={play ? tr(lang, 'Pause', 'إيقاف مؤقت', 'Pause') : tr(lang, 'Lecture', 'تشغيل', 'Play')}
          >
            {play ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
          {phases.map((ph, i) => (
            <button key={i} type="button" onClick={() => (setPlay(false), setPhase(i))} className={`${BTN} ${i === phase ? 'bg-orange-500 border-orange-500 text-white' : OFF}`}>
              {MODE_TXT[ph.st.mode][lang]} · {Math.round(ph.soc * 100)} %
            </button>
          ))}
          <button type="button" onClick={() => (setPlay(false), setPhase(-1))} className={`${BTN} ${phase < 0 ? 'bg-violet-600 border-violet-600 text-white' : OFF}`}>
            {tr(lang, 'Instant observé', 'اللحظة المرصودة', 'Observed instant')}
          </button>
        </div>
        <p className="mt-1.5 text-xs text-stone-700 dark:text-stone-200" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          {phase >= 0 && !['cold', 'hot', 'ovp'].includes(phases[phase].st.mode) ? phases[phase].t[lang] : sim.status[lang]}
        </p>
      </div>
    </div>
  );
};
