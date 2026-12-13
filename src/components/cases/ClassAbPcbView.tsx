import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { Lang, tr } from '../../types';
import { AB, AbSimParams, AbSimReadout, fmtA } from '../../utils/classAbPhysics';
import { Pcb, PcbFrame, clamp } from '../pcb/PcbEngine';

/**
 * Carte amplificateur : alimentation symétrique à gauche, paire différentielle + VAS au centre,
 * radiateur en haut à droite avec Q1/Q5/Q2, sortie haut-parleur sur J3.
 * Couleur de tension : rail − = 0, masse = 0,5, rail + = 1.
 */

interface Props {
  params: AbSimParams;
  sim: AbSimReadout;
  lang: Lang;
}

const P = 6; // rail +
const N = 60; // rail −
const OUT = 38;
const ROSE = '#fda4af';
const SKY = '#7dd3fc';
const AMBER = '#fcd34d';
const ORANGE = '#fdba74';
const VIOLET = '#c4b5fd';

function buildBoard(b: Pcb, p: AbSimParams, sim: AbSimReadout, k: number, lang: Lang): string {
  const L = (fr: string, ar: string, en: string) => tr(lang, fr, ar, en);
  const w = sim.wave;
  const v = sim.v;
  const dc = sim.mode === 'dc';
  const runaway = sim.mode === 'runaway';
  const ipk = Math.max(0.05, ...w.ic1, ...w.ic2);
  const ic1 = dc ? ipk : w.ic1[k] ?? 0;
  const ic2 = dc ? 0 : w.ic2[k] ?? 0;
  const vo = w.vo[k] ?? 0;
  const vn = (x: number) => clamp((x + p.vcc) / (2 * p.vcc), 0, 1);
  const f1 = runaway ? 1 : clamp(ic1 / ipk, 0, 1);
  const f2 = runaway ? 0 : clamp(ic2 / ipk, 0, 1);
  const heat = runaway ? 1 : clamp((v.tj - AB.tAmb) / (AB.tjMax - AB.tAmb), 0, 1);
  const onHs = p.fault !== 'thermal';

  // ------------------------------------------------------------ alimentation symétrique
  const j1 = b.terminal('J1', 5, 14, 90, `+${p.vcc} V`, ['+', '0'], 'dc');
  const j2 = b.terminal('J2', 5, 50, 90, `−${p.vcc} V`, ['0', '−'], 'dc');
  const c1 = b.cap('C1', 18, 16, 90, 2200e-6, 35, { charge: 1 });
  const c2 = b.cap('C2', 18, 48, 90, 2200e-6, 35, { charge: 1 });
  b.net({ paths: [[j1.p1, [10, j1.p1[1]], [10, P], [92, P]], [c1.p1, [18, P]]], v: 1, flow: f1 * 0.9 });
  b.net({ paths: [[j2.p2, [10, j2.p2[1]], [10, N], [92, N]], [c2.p2, [18, N]]], v: 0, flow: f2 * 0.9, rev: true });
  b.net({ paths: [[j1.p2, [12, j1.p2[1]], [12, 32]], [j2.p1, [12, j2.p1[1]], [12, 32]], [c1.p2, [18, 32]], [c2.p1, [18, 32]], [[12, 32], [24, 32]]], v: 0.5, flow: 0 });

  // ------------------------------------------------------------ entrée, paire différentielle, contre-réaction
  const jin = b.header('J4', 26, 54, ['IN', 'GND']);
  const q3 = b.to92('Q3', 30, 40, 'BC546');
  const q4 = b.to92('Q4', 40, 40, 'BC546');
  b.net({ paths: [[jin[0], [jin[0][0], 46], [q3[1][0], 46], q3[1]]], v: vn(sim.wave.vin[k] ?? 0), flow: 0.2 });
  b.net({ paths: [[q3[2], [32.54, 36], [37.46, 36], q4[0]]], v: 0.47, flow: 0.15 });
  const rt = b.res('R_T', 35, 30, 0, '222');
  b.net({ paths: [[[35, 36], [35, 33]], [rt.p1, [32.1, 26], [32.1, P]]], v: 0.48, flow: 0.15 });
  const rf = b.res('R_f', 50, OUT + 6, 0, '223');
  const rg = b.res('R_g', 42, 50, 90, '102');
  b.net({ paths: [[q4[1], [40, 44], rf.p1], [[40, 44], [42, 44], rg.p1]], v: vn(vo / AB.gain), flow: 0.1 });
  b.net({ paths: [[rg.p2, [42, 56], [30, 56], [30, 32], [24, 32]]], v: 0.5, flow: 0 });

  // ------------------------------------------------------------ VAS et multiplicateur de V_BE
  const q6 = b.to92('Q6', 50, 30, 'BD140');
  const cdom = b.cap('C_dom', 50, 20, 0, 100e-12, 50);
  b.net({ paths: [[q4[2], [42.54, 34], [47.46, 34], q6[0]]], v: 0.55, flow: 0.15 });
  b.net({ paths: [[cdom.p1, [47.46, 20], [47.46, 26], q6[0]]], v: 0.55, flow: 0 });
  const vtop = vn(vo + v.vbias / 2 + 1.25);
  const vbot = vn(vo - v.vbias / 2 - 1.25);
  const q5pos: [number, number] = onHs ? [76, 20] : [58, 14];
  const q5 = onHs ? b.to220('Q5', q5pos[0], q5pos[1], 'BD139', heat * 0.7) : b.to92('Q5', q5pos[0], q5pos[1], 'BD139', { color: '#ef4444', amount: 0.6 });
  const vr = b.pot('VR1', 58, 46, clamp((p.iq - 0.001) / 0.2, 0, 1), '500');

  // ------------------------------------------------------------ étage de sortie sur radiateur
  b.heatsink(76, 20, 34, 10, heat);
  const q1 = b.to220('Q1', 66, 20, p.fault === 'q-short' ? 'TIP41C ✕' : 'TIP41C', Math.max(heat, f1 * 0.4));
  const q2 = b.to220('Q2', 86, 20, 'TIP42C', Math.max(heat, f2 * 0.4));
  // collecteurs vers les rails
  b.net({ paths: [[q1[1], [66, P]]], v: 1, flow: f1 });
  b.net({ paths: [], v: 0, flow: f2, rev: true, bottom: [[q2[1], [86, 26], [96, 26], [96, N], [92, N]]] });
  // bases ← nœuds du multiplicateur
  b.net({ paths: [[q1[0], [63.46, 28], [55, 28], [55, 24], [q5[1][0], 24], q5[1]]], v: vtop, flow: 0.2 });
  b.net({ paths: [[q2[0], [83.46, 30], [q5[2][0], 30], q5[2]]], v: vbot, flow: 0.2 });
  b.net({ paths: [[q6[2], [52.54, 33], [62, 33], [62, 30], [q5[2][0], 30]]], v: vbot, flow: 0.15 });
  b.net({ paths: [[vr[0], [55.5, 40], [q5[0][0], 40], q5[0]], [vr[2], [60.5, 54], [64, 54], [64, 30]]], v: vn(vo), flow: 0.05 });
  // émetteurs → R_E → sortie
  const re1 = b.res('R_E1', 68.54, 30, 90, 'R22');
  const re2 = b.res('R_E2', 88.54, 30, 90, 'R22');
  b.net({ paths: [[q1[2], re1.p1]], v: vn(vo + ic1 * AB.re), flow: f1 });
  b.net({ paths: [[q2[2], re2.p1]], v: vn(vo - ic2 * AB.re), flow: f2, rev: true });
  b.net({ paths: [[re1.p2, [68.54, OUT], [80, OUT]], [re2.p2, [88.54, OUT], [80, OUT]], [[80, OUT], [80, OUT + 6], rf.p2]], v: vn(vo), flow: Math.max(f1, f2) });

  // ------------------------------------------------------------ haut-parleur
  const j3 = b.terminal('J3', 95, 48, 90, `${p.rl} Ω`, ['HP', '0'], 'dc');
  b.net({ paths: [[[80, OUT], [80, 42], [91, 42], [91, j3.p1[1]], j3.p1]], v: vn(vo), flow: dc ? 1 : Math.max(f1, f2), rev: !dc && f2 > f1 });
  b.net({ paths: [], v: 0.5, flow: 0, bottom: [[j3.p2, [88, j3.p2[1]], [88, 56], [42, 56]]] });

  // ------------------------------------------------------------ repères
  b.co(66, 20, 14, dc ? L('Q1 en court-circuit', 'Q1 في قصر', 'Q1 shorted') : `i_C1 ${fmtA(ic1)}`, dc ? '#f87171' : ORANGE, -40, -60);
  b.co(86, 20, 14, `i_C2 ${fmtA(ic2)}`, SKY, 75, -35);
  b.co(q5pos[0], q5pos[1], onHs ? 14 : 4, p.fault === 'bias-short' ? 'V_bias 0 V' : `V_bias ${v.vbias.toFixed(2)} V`, p.fault === 'none' ? VIOLET : '#f87171', onHs ? -5 : -50, onHs ? -125 : -40);
  b.co(68.54, 30, 2, `V_RE ${(Math.min(ic1, 9.99) * AB.re * 1000).toFixed(0)} mV`, AMBER, -90, 70);
  b.co(95, 48, 9, `${(dc ? w.vo[0] : vo).toFixed(2)} V`, dc ? '#f87171' : ROSE, 45, -30);
  b.co(76, 20, 0, runaway ? L('Emballement', 'انفلات', 'Runaway') : `T_h ${v.th.toFixed(0)} °C · T_j ${v.tj.toFixed(0)} °C`, runaway || v.tj > AB.tjMax ? '#f87171' : ORANGE, 120, -105);

  if (dc) return L(`Q1 claqué : ${w.vo[0].toFixed(1)} V continus sur le haut-parleur`, `Q1 منهار: ${w.vo[0].toFixed(1)} V مستمرّة على مكبّر الصوت`, `Q1 blown: ${w.vo[0].toFixed(1)} V DC on the speaker`);
  if (runaway) return L('Emballement thermique : I_q diverge', 'انفلات حراري: يتباعد I_q', 'Thermal runaway: I_q diverges');
  return `v_out ${vo.toFixed(2)} V · i_C1 ${fmtA(ic1)} · i_C2 ${fmtA(ic2)}`;
}

const BTN = 'px-2 py-1 rounded-md text-[11px] font-semibold border cursor-pointer';
const OFF = 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200';

export const ClassAbPcbView: React.FC<Props> = ({ params, sim, lang }) => {
  const n = Math.floor(sim.wave.t.length / 2);
  const marks = [
    { k: Math.round(n / 4), t: { fr: 'Crête positive', ar: 'القمّة الموجبة', en: 'Positive peak' } },
    { k: 0, t: { fr: 'Passage par zéro', ar: 'المرور بالصفر', en: 'Zero crossing' } },
    { k: Math.round((3 * n) / 4), t: { fr: 'Crête négative', ar: 'القمّة السالبة', en: 'Negative peak' } },
  ];
  const [k, setK] = useState(marks[0].k);
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (!play) return;
    const id = window.setInterval(() => setK((x) => (x + Math.max(1, Math.round(n / 24))) % n), 250);
    return () => window.clearInterval(id);
  }, [play, n]);
  return (
    <div className="flex flex-col gap-2">
      <PcbFrame lang={lang} build={(b) => buildBoard(b, params, sim, Math.min(k, sim.wave.t.length - 1), lang)} umax={`± ${params.vcc} V`} tag="AB·AMP 2×TIP41/42 rev C · 2026-12" />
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
          {marks.map((m) => (
            <button key={m.k} type="button" onClick={() => (setPlay(false), setK(m.k))} className={`${BTN} ${m.k === k ? 'bg-violet-600 border-violet-600 text-white' : OFF}`}>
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
