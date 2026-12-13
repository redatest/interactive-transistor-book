import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { Lang, tr } from '../../types';
import { fmtHz, HB, HbSimParams, HbSimReadout } from '../../utils/hbridgePhysics';
import { Pcb, PcbFrame, Pt, clamp } from '../pcb/PcbEngine';
import { HbSeg, hbPhases } from './HBridgeSchematic';

/** Carte du variateur : bus à gauche, pont de 4 MOSFET au centre, shunt + LM393 en bas à droite, moteur sur J2. */

interface Props {
  params: HbSimParams;
  sim: HbSimReadout;
  lang: Lang;
}

const RAIL = 6;
const GND = 60;
const LOW = 52; // retour commun des MOSFET bas, avant le shunt
const ROSE = '#fda4af';
const SKY = '#7dd3fc';
const AMBER = '#fcd34d';
const ORANGE = '#fdba74';

function buildBoard(b: Pcb, p: HbSimParams, sim: HbSimReadout, lang: Lang, phase: number): string {
  const v = sim.v;
  const L = (fr: string, ar: string, en: string) => tr(lang, fr, ar, en);
  const dead = sim.mode === 'broken';
  const idle = dead || sim.mode === 'nodrive' || sim.mode === 'stop';
  const flow = idle ? 0 : clamp(0.25 + v.i / HB.iLim, 0.25, 1);
  const vb = 0.9;
  const phases = hbPhases(p, sim);
  const segs = new Set<HbSeg>(phase < 0 ? phases.flatMap((x) => x.segs) : phases[phase].segs);
  const fl = (...s: HbSeg[]) => (!idle && s.some((x) => segs.has(x)) ? flow : 0);
  const heatOf = (q: 'Q1' | 'Q2' | 'Q3' | 'Q4') => {
    if (dead) return q === 'Q1' || q === 'Q2' ? 1 : 0;
    if (idle) return 0;
    const diag = sim.dir >= 0 ? ['Q1', 'Q4'] : ['Q3', 'Q2'];
    const fr = (v.tj - HB.tAmb) / (HB.tjMax - HB.tAmb);
    return clamp(diag.includes(q) ? fr : fr * 0.4, 0, 1);
  };

  // ------------------------------------------------------------ alimentation
  const j1 = b.terminal('J1', 5, 32, 90, `${p.vbus} V`, ['+', '−'], 'dc');
  const cb = b.cap('C_bus', 17, 33, 90, 1000e-6, 50, { charge: vb, alarm: v.regen && !idle });
  b.net({ paths: [[j1.p1, [9, j1.p1[1]], [9, RAIL]], [[9, RAIL], [34, RAIL]], [cb.p1, [17, RAIL]]], v: vb, flow: fl('busL') });
  b.net({ paths: [[[34, RAIL], [58, RAIL]]], v: vb, flow: fl('busR') });
  b.net({ paths: [[j1.p2, [9, j1.p2[1]], [9, GND]], [[9, GND], [80, GND]], [cb.p2, [17, GND]]], v: 0, flow: fl('botR') });

  // ------------------------------------------------------------ pont en H
  const q1 = b.to220('Q1', 34, 16, 'IRFZ44N', heatOf('Q1'));
  const q2 = b.to220('Q2', 34, 44, 'IRFZ44N', heatOf('Q2'));
  const q3 = b.to220('Q3', 58, 16, 'IRFZ44N', heatOf('Q3'));
  const q4 = b.to220('Q4', 58, 44, 'IRFZ44N', heatOf('Q4'));
  const vA = sim.dir >= 0 ? clamp(v.d, 0, 1) * vb : 0.05;
  const vB = sim.dir < 0 ? clamp(v.d, 0, 1) * vb : 0.05;
  b.net({ paths: [[q1[1], [34, RAIL]], [q1[2], [36.54, 30]]], v: vb, flow: fl('q1') });
  b.net({ paths: [[q2[1], [34, 30], [36.54, 30]], [q2[2], [36.54, LOW]]], v: vA, flow: fl('q2') });
  b.net({ paths: [[q3[1], [58, RAIL]], [q3[2], [60.54, 30]]], v: vb, flow: fl('q3') });
  b.net({ paths: [[q4[1], [58, 30], [60.54, 30]], [q4[2], [60.54, LOW]]], v: vB, flow: fl('q4') });
  b.net({ paths: [[[36.54, LOW], [60.54, LOW]]], v: 0.02, flow: fl('botL') });
  const rs = b.res('R_s', 75, LOW, 0, 'R010');
  b.net({ paths: [[[60.54, LOW], rs.p1], [rs.p2, [80, LOW], [80, GND]]], v: 0.02, flow: fl('botR') });

  // ------------------------------------------------------------ moteur
  const j2 = b.terminal('J2', 95, 32, 90, L('MOTEUR', 'المحرّك', 'MOTOR'), ['A', 'B'], 'dc');
  b.net({ paths: [[[36.54, 30], [40, 30]], [[91, j2.p1[1]], j2.p1]], v: vA, flow: fl('mot'), bottom: [[[40, 30], [40, 25], [91, 25], [91, j2.p1[1]]]] });
  b.net({ paths: [[[60.54, 30], [60.54, j2.p2[1]], j2.p2]], v: vB, flow: fl('mot') });

  // ------------------------------------------------------------ pilotes de grille et commande
  const gate = (pts: Pt[][], on: boolean, bottom?: Pt[][]) => b.net({ paths: pts, v: 0.1, flow: idle || !on ? 0 : 0.3, bottom });
  const u1 = b.soic8('U1', 26, 36, 'IR2104');
  const u2 = b.soic8('U2', 50, 36, 'IR2104');
  const ph = phase < 0 ? null : phases[phase];
  const gOn = (q: 'Q1' | 'Q2' | 'Q3' | 'Q4') => (ph ? ph.on.includes(q) : true) && !(q === 'Q4' && p.fault === 'gate-open');
  gate([[u1[7], [25.365, 22], [31.46, 22], q1[0]]], gOn('Q1'));
  gate([[u1[5], [29.5, 33], [29.5, 40], [31.46, 40], q2[0]]], gOn('Q2'));
  gate([[u2[7], [49.365, 22], [55.46, 22], q3[0]]], gOn('Q3'));
  if (p.fault === 'gate-open') {
    b.net({ paths: [[u2[5], [53.5, 33], [53.5, 40]]], v: 0.1, flow: 0 });
    b.co(55.46, 42, 2, L('R_G de Q4 ouverte', 'R_G لـ Q4 مفتوحة', 'Q4 R_G open'), '#f87171', 40, 80);
  } else gate([[u2[5], [53.5, 33], [53.5, 40], [55.46, 40], q4[0]]], gOn('Q4'));
  const mcu = b.soic8('U3', 24, 54, 'ATtiny85');
  b.net({ paths: [[mcu[7], [23.365, 47], [25.365, 47], u1[2]]], v: 0.1, flow: idle ? 0 : 0.25 });
  b.net({ paths: [], v: 0.1, flow: idle ? 0 : 0.25, bottom: [[mcu[6], [24.635, 49], [49.365, 49], u2[2]]] });
  b.net({ paths: [[mcu[4], [25.905, GND]]], v: 0, flow: 0 });
  const j3 = b.header('J3', 4, 50, ['CMD', 'GND']);
  b.net({ paths: [], v: 0.1, flow: idle ? 0 : 0.2, bottom: [[j3[0], [12, j3[0][1]], [12, 58.2], [22.095, 58.2], mcu[1]]] });
  b.net({ paths: [[j3[1], [9, j3[1][1]]]], v: 0, flow: 0 });

  // ------------------------------------------------------------ limitation de courant
  const u4 = b.soic8('U4', 84, 46, 'LM393');
  const limit = sim.mode === 'limit';
  b.net({ paths: [[rs.p1, [72.1, 50.5], [84.635, 50.5], u4[3]]], v: 0.03, flow: limit ? 0.5 : 0 });
  b.net({ paths: [], v: 0.1, flow: limit ? 0.5 : 0, bottom: [[u4[1], [82.095, 58.8], [24.635, 58.8], mcu[3]]] });

  // ------------------------------------------------------------ repères
  if (phase >= 0 && !idle) for (const [q, x, y] of [['Q1', 34, 16], ['Q2', 34, 44], ['Q3', 58, 16], ['Q4', 58, 44]] as const) if (phases[phase].on.includes(q)) b.text(x, y + 6.8, 'ON', 2.6, 'middle', '#4ade80');
  b.co(17, 33, 14, `${L('Bus', 'الخط', 'Bus')} ${p.vbus} V`, ROSE, -60, -70);
  b.co(95, 32, 6, idle ? L('Moteur arrêté', 'المحرّك متوقّف', 'Motor stopped') : `${(v.vm * (sim.dir || 1)).toFixed(1)} V · ${Math.round(v.rpm * (sim.dir || 1))} ${L('tr/min', 'دورة/د', 'rpm')}`, SKY, -30, -90);
  b.co(75, LOW, 2, `${(v.i * HB.rsh * 1e3).toFixed(0)} / ${HB.iLim * HB.rsh * 1e3} mV`, limit ? '#f87171' : AMBER, 30, 90);
  b.co(sim.dir < 0 ? 58 : 34, 16, 14, dead ? L('Q1/Q2 claqués', 'Q1/Q2 منهاران', 'Q1/Q2 failed') : `T_j ${v.tj.toFixed(0)} °C · ${fmtHz(p.f)}`, dead || v.tj > HB.tjMax ? '#f87171' : ORANGE, sim.dir < 0 ? 40 : -60, -60);

  if (dead) return L('Conduction croisée : bras gauche détruit', 'توصيل متقاطع: الذراع اليسرى متلفة', 'Shoot-through: left leg destroyed');
  if (sim.mode === 'nodrive') return L('Q4 ne se ferme pas : marche avant impossible', 'لا ينغلق Q4: السير الأمامي مستحيل', 'Q4 never turns on: no forward drive');
  if (sim.mode === 'stop') return L('Commande nulle : moteur freiné par Q2 + Q4', 'أمر معدوم: المحرّك مكبوح عبر Q2 + Q4', 'Zero command: motor braked by Q2 + Q4');
  if (phase >= 0) {
    const on = phases[phase].on.join(' + ');
    return `${L('Phase', 'المرحلة', 'Phase')} ${phase + 1} : ${on} ${L('passants', 'موصلان', 'on')}`;
  }
  return L(`D = ${(v.d * 100).toFixed(0)} %, I_M = ${v.i.toFixed(2)} A`, `D = ${(v.d * 100).toFixed(0)} %، I_M = ${v.i.toFixed(2)} A`, `D = ${(v.d * 100).toFixed(0)} %, I_M = ${v.i.toFixed(2)} A`);
}

const BTN = 'px-2 py-1 rounded-md text-[11px] font-semibold border cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed';
const OFF = 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200';

export const HBridgePcbView: React.FC<Props> = ({ params, sim, lang }) => {
  const phases = hbPhases(params, sim);
  const idle = sim.mode === 'broken' || sim.mode === 'nodrive' || sim.mode === 'stop';
  const [phase, setPhase] = useState(0);
  const [play, setPlay] = useState(true);
  useEffect(() => {
    if (!play || idle) return;
    const id = window.setInterval(() => setPhase((k) => (k < 0 ? 0 : (k + 1) % phases.length)), 1600);
    return () => window.clearInterval(id);
  }, [play, idle, phases.length]);
  const ph = idle || phase < 0 ? -1 : phase % phases.length;
  return (
    <div className="flex flex-col gap-2">
      <PcbFrame lang={lang} build={(b) => buildBoard(b, params, sim, lang, ph)} umax={`${params.vbus} V`} tag="MOTOR·LAB H-BRIDGE rev A · 2026-12" />
      <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 px-3 py-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            disabled={idle}
            onClick={() => (setPlay((x) => !x), phase < 0 && setPhase(0))}
            className="p-1.5 rounded-md border border-stone-300 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-800 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            title={play ? tr(lang, 'Pause', 'إيقاف مؤقت', 'Pause') : tr(lang, 'Lecture', 'تشغيل', 'Play')}
          >
            {play && !idle ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
          {phases.map((_, i) => (
            <button key={i} type="button" disabled={idle} onClick={() => (setPlay(false), setPhase(i))} className={`${BTN} ${i === ph ? 'bg-orange-500 border-orange-500 text-white' : OFF}`}>
              {tr(lang, 'Phase', 'المرحلة', 'Phase')} {i + 1}
            </button>
          ))}
          <button type="button" onClick={() => (setPlay(false), setPhase(-1))} className={`${BTN} ${ph < 0 && !idle ? 'bg-violet-600 border-violet-600 text-white' : OFF}`}>
            {tr(lang, 'Vue moyenne', 'العرض المتوسّط', 'Average view')}
          </button>
        </div>
        <p className="mt-1.5 text-xs text-stone-700 dark:text-stone-200" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          {ph >= 0 ? phases[ph].t[lang] : idle ? sim.status[lang] : tr(lang, 'Toutes les pistes parcourues au cours d’une période.', 'كل المسارات التي يجتازها التيار خلال دور.', 'All traces carrying current during one period.')}
        </p>
      </div>
    </div>
  );
};
