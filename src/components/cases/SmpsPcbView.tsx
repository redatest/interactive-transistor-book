import React from 'react';
import { Lang, tr } from '../../types';
import { SmpsCompId } from '../../data/smpsCircuit';
import { fmtA, fmtKHz, SMPS, SmpsSimParams, SmpsSimReadout } from '../../utils/smpsPhysics';
import { Pcb, PcbFrame, clamp } from '../pcb/PcbEngine';

/** Carte du flyback RCC : primaire à gauche, barrière d'isolation à x = 66, secondaire à droite. */

interface Props {
  params: SmpsSimParams;
  sim: SmpsSimReadout;
  lang: Lang;
  lit: SmpsCompId[];
}

const RAIL = 12;
const GND = 58;
const ROSE = '#fda4af';
const SKY = '#7dd3fc';
const AMBER = '#fcd34d';
const ORANGE = '#fdba74';
const VIOLET = '#d8b4fe';
const BEIGE = '#d6c4a0';
const FOCUS = { color: '#fb923c', amount: 0.55 };
const FAULT = { color: '#ef4444', amount: 0.8 };

function buildBoard(b: Pcb, p: SmpsSimParams, sim: SmpsSimReadout, lang: Lang, lit: Set<SmpsCompId>): string {
  const v = sim.v;
  const f = p.fault;
  const run = sim.mode !== 'off' && sim.mode !== 'broken';
  const flow = clamp(sim.flow, 0, 1);
  const sw = run ? flow : 0;
  const vb = clamp(v.vbus / Math.max(1, v.vpk), 0, 1);
  const lv = (x: number) => clamp(x / Math.max(1, v.vpk), 0.02, 0.25);
  const focus = (id: SmpsCompId) => (lit.has(id) ? FOCUS : undefined);

  // ------------------------------------------------------------ barrière d'isolation
  b.outline(66, 32, 0.8, 60);
  b.text(66, 63, tr(lang, 'ISOLATION', 'العزل', 'ISOLATION'), 1.8, 'middle', '#fca5a5');
  b.text(3, 3, 'HV', 2.4, 'start', '#fda4af');
  b.text(97, 3, 'LV', 2.4, 'end', '#93c5fd');

  // ------------------------------------------------------------ entrée secteur, fusible, varistance, pont
  const j1 = b.terminal('J1', 5, 30, 90, `${p.vac.toFixed(0)} V~`, ['L', 'N'], 'ac');
  const f1 = b.fuse('F1', 13, 6, 0, { blown: f === 'snubber-open' && sim.mode === 'broken', glow: flow * 0.25 });
  const rv1 = b.mov('RV1', 13, 15, 0, { label: '275V' });
  const d1 = b.diode('D1', 22, 20, 270, { label: '4007', glow: focus('BR'), size: 1 });
  const d3 = b.diode('D3', 22, 32, 270, { label: '4007', glow: focus('BR') });
  const d2 = b.diode('D2', 29, 20, 270, { label: '4007', glow: focus('BR') });
  const d4 = b.diode('D4', 29, 32, 270, { label: '4007', glow: focus('BR') });
  b.net({ paths: [[j1.p1, [5, 6], f1.p1]], v: 1, ac: true, flow });
  b.net({ paths: [[f1.p2, [18.08, 26], [22, 26]], [d1.p1, d3.p2], [rv1.p2, [18.08, 15]]], v: 0.8, ac: true, flow });
  b.net({ paths: [[d2.p1, d4.p2]], v: 0.2, ac: true, flow, bottom: [[j1.p2, [12, j1.p2[1]], [12, 26], [29, 26]], [rv1.p1, [10.5, 26]]] });

  // ------------------------------------------------------------ C2 et rail HV
  const c2 = b.cap('C2', 37, 34, 90, p.c2, 400, { charge: vb, alarm: f === 'c2-dry', heat: f === 'c2-dry' ? 0.3 : 0 });
  b.net({ paths: [[d1.p2, [22, RAIL]], [d2.p2, [29, RAIL]], [[22, RAIL], [57, RAIL]], [c2.p1, [37, RAIL]]], v: vb, flow: sw });
  b.net({ paths: [[d3.p1, [22, GND]], [d4.p1, [29, GND]], [c2.p2, [37, GND]], [[8, GND], [56, GND]]], v: 0, flow: sw });

  // ------------------------------------------------------------ démarrage R3/R4, T2, TR1
  const r3 = b.axial('R3', 46, 19, 90, f === 'r3-open' ? ['#111827', '#111827', '#111827'] : ['#f97316', '#f97316', '#facc15', '#c9a227'], { body: BEIGE, label: f === 'r3-open' ? 'OPEN' : '330k' });
  const r4 = b.axial('R4', 46, 31, 90, ['#f97316', '#f97316', '#facc15', '#c9a227'], { body: BEIGE, label: '330k' });
  b.net({ paths: [[[46, RAIL], r3.p1]], v: vb, flow: 0 });
  b.net({ paths: [[r3.p2, r4.p1]], v: f === 'r3-open' ? 0 : 0.4, flow: 0 });
  const t2 = b.to220('T2', 53, 44, 'MJE13003', run ? clamp(v.pT2 / 1.2, 0, 1) : f === 'snubber-open' ? 1 : 0);
  const tr1 = b.transformer('TR1', 66, 24, 'EE19', lit.has('TR1') ? FOCUS : run ? { color: '#f59e0b', amount: 0.12 + 0.25 * flow } : undefined);
  // broches supplémentaires de TR1 : auxiliaire (primaire) et OUT_1 (secondaire)
  b.padTht(59, 34, 1);
  b.padTht(75, 14, 1);
  b.net({ paths: [[[57, RAIL], tr1.p1]], v: vb, flow: sw });
  b.net({ paths: [[t2[1], [53, 39], [57, 39], tr1.p2]], v: run ? 0.7 : vb, flow: sw });
  b.net({ paths: [[t2[2], [55.54, GND]]], v: 0, flow: sw });
  b.net({ paths: [[r4.p2, [46, 40], [50.46, 40], t2[0]], [[41.1, 40], [46, 40]]], v: 0.01, flow: run ? 0.3 : 0 });

  // ------------------------------------------------------------ snubber RCD
  const r5 = b.res('R5', 51, 19, 90, '104');
  const c4 = b.cap('C4', 53.6, 19, 90, 2.2e-9, 50, {});
  b.net({ paths: [[[51, RAIL], r5.p1], [[53.6, RAIL], c4.p1]], v: vb, flow: 0 });
  if (f !== 'snubber-open') {
    const d5 = b.diode('D5', 52.5, 27, 270, { label: 'FR107', glow: focus('D5') });
    b.net({ paths: [[r5.p2, [51, 23], [52.5, 23], d5.p2], [c4.p2, [53.6, 23], [52.5, 23]]], v: clamp((v.vbus + v.vclamp) / Math.max(1, v.vpk), 0, 1), flow: sw * 0.5 });
    b.net({ paths: [[d5.p1, [52.5, 29], tr1.p2]], v: run ? 0.7 : vb, flow: sw * 0.5 });
  } else {
    b.net({ paths: [[r5.p2, [51, 23], [53.6, 23], c4.p2]], v: vb, flow: 0 });
    b.co(52.5, 27, 2, tr(lang, 'D5 absente', 'D5 غائب', 'D5 missing'), '#f87171', -60, -30);
  }

  // ------------------------------------------------------------ réaction R2/C3, alimentation du feedback D6
  const c3 = b.cap('C3', 48, 52, 0, 22e-9, 50, {});
  const r2 = b.res('R2', 42, 47, 90, '271');
  b.net({ paths: [[r2.p1, [41.1, 44.1], [41.1, 40]], [r2.p2, [42, 52], c3.p1]], v: 0.01, flow: run ? 0.3 : 0 });
  const d6 = b.diode('D6', 60, 40, 90, { label: '4148', glow: focus('D6') });
  b.net({ paths: [[[59, 34], [60, 36], d6.p1]], v: 0.05, flow: run ? 0.3 : 0, bottom: [[[59, 34], [61, 34], [61, 52], c3.p2]] });

  // ------------------------------------------------------------ T1 (frein) et liaison optocoupleur
  const t1 = b.to92('T1', 12, 47, 'C945', focus('T1'));
  const r1 = b.res('R1', 8, 53, 90, '102');
  const c1 = b.cap('C1', 17, 53, 90, 10e-9, 50, {});
  const r6 = b.res('R6', 20, 44, 0, '471');
  b.net({ paths: [[t1[0], [9.46, GND]], [r1.p2, [8, GND]], [c1.p2, [17, GND]]], v: 0, flow: 0 });
  b.net({ paths: [[t1[2], [14.54, 49.5], [8, 49.5], r1.p1], [[14.54, 49.5], [17, 49.5], c1.p1], [[14.54, 47], [14.54, 44], r6.p1]], v: 0.02, flow: run && v.iLed > 0 ? 0.25 : 0 });
  const ok1 = b.dip4('OK1', 66, 48, 'PC817', f === 'opto-open' ? FAULT : lit.has('OK1') ? FOCUS : v.iLed > 0 ? { color: '#f59e0b', amount: clamp(v.iLed / 3e-3, 0.1, 0.7) } : undefined);
  b.net({ paths: [[d6.p2, [60, 46.73], ok1[4]]], v: 0.04, flow: run ? 0.2 : 0 });
  b.net({ paths: [[ok1[3], [60, 49.27], [60, 55]]], v: 0.02, flow: run && v.iLed > 0 ? 0.25 : 0, bottom: [[[60, 55], [24, 55], [24, 44], r6.p2]] });
  b.net({ paths: [[t1[1], [12, 42]]], v: 0.01, flow: run ? 0.2 : 0, bottom: [[[12, 42], [12, 38], [41.1, 38], [41.1, 40]]] });

  // ------------------------------------------------------------ secondaire
  const d7 = b.diode('D7', 80, 10, 0, { label: 'FR107', glow: focus('D7') });
  const d8 = b.diode('D8', 80, 19, 0, { label: 'SR360', glow: f === 'd8-short' ? FAULT : focus('D8') });
  const c6 = b.cap('C6', 88, 10.5, 90, 470e-6, 25, { charge: lv(v.v1) * 3, alarm: v.v1 > SMPS.c6Rating });
  const c7 = b.cap('C7', 83, 31, 90, 1000e-6, 16, { charge: lv(v.v2) * 3, alarm: f === 'c7-esr' || v.v2 > SMPS.c7Rating, heat: f === 'c7-esr' ? 0.6 : 0 });
  const j2 = b.header('J2', 97, 30, ['OUT1', 'OUT2', 'COM']);
  b.net({ paths: [[[75, 14], [76.5, 14], [76.5, 10], d7.p1]], v: lv(v.v1), flow: sw });
  b.net({ paths: [[tr1.s1, [77.6, 19], d8.p1]], v: lv(v.v2), flow: sw });
  b.net({ paths: [[d7.p2, [88, 10], c6.p1], [[88, 8], [97, 8], j2[0]]], v: lv(v.v1), flow: sw * 0.6 });
  b.net({ paths: [[d8.p2, [84, 19], [84, 25], [83, 25], c7.p1], [[84, 25], [95, 25], [95, 30], j2[1]], [[95, 30], [95, 40], [80, 40]]], v: lv(v.v2), flow: sw });
  b.net({ paths: [[j2[2], [98.5, 32.54], [98.5, 61], [80, 61]]], v: 0, flow: sw * 0.5, bottom: [[tr1.s2, [75, 36], [98.5, 36]], [c7.p2, [83, 36]], [c6.p2, [92.5, 13], [92.5, 36]]] });

  // ------------------------------------------------------------ boucle de régulation (secondaire)
  const r7 = b.res('R7', 76, 44, 0, '471');
  const u1 = b.to92('U1', 79, 54, 'TL431', f === 'opto-open' ? undefined : focus('U1'));
  const r9 = b.res('R9', 90, 45, 90, '103');
  const r8 = b.pot('R8', 91, 50, clamp((p.r8 - 2.2e3) / (22e3 - 2.2e3), 0, 1), `${(p.r8 / 1e3).toFixed(1)}k`);
  b.net({ paths: [[[80, 40], [80, 44], r7.p2], [[90, 40], r9.p1]], v: lv(v.v2), flow: 0.15 });
  b.net({ paths: [[ok1[1], [72, 46.73], [72, 44], r7.p1]], v: lv(v.v2), flow: v.iLed > 0 ? 0.25 : 0 });
  b.net({ paths: [[ok1[2], [72, 49.27], [72, 51], [81.54, 51], u1[2]]], v: lv(2.5), flow: v.iLed > 0 ? 0.25 : 0 });
  b.net({ paths: [[r9.p2, [90, 49], [86, 49], [86, 56], [88.5, 56]], [[86, 49], [76.46, 49], u1[0]]], v: lv(2.5), flow: 0 });
  b.net({ paths: [[u1[1], [79, 61]], [[93.5, 56], [93.5, 61]], [[91, 56], [93.5, 56]]], v: 0, flow: v.iLed > 0 ? 0.25 : 0 });
  if (f !== 'c5-open') {
    const c5 = b.cap('C5', 76, 58, 0, 47e-9, 50, {});
    b.net({ paths: [[c5.p1, [74.4, 51]], [c5.p2, [77.6, 49]]], v: lv(2.5), flow: 0 });
  } else {
    b.co(76, 58, 1, tr(lang, 'C5 absent', 'C5 غائب', 'C5 missing'), '#f87171', -40, 30);
  }
  void r8;

  // ------------------------------------------------------------ repères
  if (sim.mode === 'off') b.co(46, 19, 6, tr(lang, 'R3 ouverte : pas de démarrage', 'R3 مفتوحة: لا إقلاع', 'R3 open: no start-up'), '#f87171', -70, -40);
  b.co(37, 34, 16, `${tr(lang, 'Rail', 'الخط', 'Rail')} ${v.vbus.toFixed(0)} V`, ROSE, -80, -55);
  if (run) b.co(53, 44, 14, `V_CE ${v.vcePk.toFixed(0)} V · ${fmtKHz(v.f)}`, v.vcePk > SMPS.vceMax ? '#f87171' : ORANGE, -50, 135);
  else if (sim.mode === 'broken') b.co(53, 44, 14, tr(lang, 'T2 claqué', 'T2 منهار', 'T2 failed'), '#f87171', -50, 135);
  b.co(66, 24, 14, run ? `I_p ${fmtA(v.ip)}` : tr(lang, 'Arrêt', 'متوقّف', 'Stopped'), AMBER, -15, -75);
  b.co(97, 30, 4, `OUT_2 ${v.v2.toFixed(2)} V · OUT_1 ${v.v1.toFixed(1)} V`, SKY, -25, -110);
  if (v.iLed > 0) b.co(66, 48, 4, `I_LED ${(v.iLed * 1e3).toFixed(2)} mA`, VIOLET, 20, 70);
  if (f === 'd8-short') b.co(80, 19, 3, tr(lang, 'D8 en court-circuit', 'D8 في قصر', 'D8 shorted'), '#f87171', 30, -60);
  if (f === 'c7-esr') b.co(88, 31, 18, `ESR ${SMPS.esrBad} Ω`, '#f87171', 30, -50);
  if (f === 'opto-open') b.co(66, 48, 4, tr(lang, 'OK1 coupé', 'OK1 مقطوع', 'OK1 open'), '#f87171', 20, 70);

  const L = (fr: string, ar: string, en: string) => tr(lang, fr, ar, en);
  switch (sim.mode) {
    case 'off':
      return L(`Rail chargé à ${v.vbus.toFixed(0)} V, rien n’oscille`, `الخط مشحون بـ ${v.vbus.toFixed(0)} V ولا شيء يهتزّ`, `Rail charged to ${v.vbus.toFixed(0)} V, nothing oscillates`);
    case 'broken':
      return L(`T2 claqué (pic ${v.vcePk.toFixed(0)} V), F1 fondu`, `T2 منهار (ذروة ${v.vcePk.toFixed(0)} V) وF1 محترق`, `T2 failed (${v.vcePk.toFixed(0)} V spike), F1 blown`);
    case 'hiccup':
      return L('Hoquet : D8 court-circuite la sortie', 'تقطّع: D8 يقصر المخرج', 'Hiccup: D8 shorts the output');
    default:
      return L(
        `Flyback RCC : ${fmtKHz(v.f)}, OUT_2 = ${v.v2.toFixed(2)} V, η = ${(v.eta * 100).toFixed(0)} %`,
        `Flyback RCC: ${fmtKHz(v.f)}، OUT_2 = ${v.v2.toFixed(2)} V، η = ${(v.eta * 100).toFixed(0)} %`,
        `RCC flyback: ${fmtKHz(v.f)}, OUT_2 = ${v.v2.toFixed(2)} V, η = ${(v.eta * 100).toFixed(0)} %`
      );
  }
}

export const SmpsPcbView: React.FC<Props> = ({ params, sim, lang, lit }) => {
  const set = new Set(lit);
  return <PcbFrame lang={lang} build={(b) => buildBoard(b, params, sim, lang, set)} umax={`${sim.v.vpk.toFixed(0)} V`} tag="SMPS·LAB RCC rev A · 2026-12" />;
};
