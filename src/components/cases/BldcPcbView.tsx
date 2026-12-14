import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { Lang, tr } from '../../types';
import { BL, BlSimParams, BlSimReadout, fmtA, fmtW, idxAt, STEPS } from '../../utils/bldcPhysics';
import { Pcb, PcbFrame, Pt, clamp } from '../pcb/PcbEngine';

/**
 * Carte variateur BLDC : bornier batterie et condensateur de bus à gauche, trois demi-ponts IRF1405
 * (rangée haute et rangée basse sur radiateurs), trois IR2101, microcontrôleur et connecteur Hall en bas
 * à gauche, shunt de mesure dans le retour de masse, moteur à droite.
 * Couches : rail + et phases en surface ; sources basses, masse et commande des grilles hautes en dessous.
 */

interface Props {
  params: BlSimParams;
  sim: BlSimReadout;
  lang: Lang;
}

const ROSE = '#fda4af';
const SKY = '#7dd3fc';
const AMBER = '#fcd34d';
const ORANGE = '#fdba74';
const VIOLET = '#c4b5fd';
const TEAL = '#5eead4';

const XS = [30, 46, 62];
const YJ = [24, 27, 30];
const HI_Y = 12;
const LO_Y = 40;
const RAIL = 18;
const GND = 57;

function buildBoard(b: Pcb, p: BlSimParams, sim: BlSimReadout, k: number, lang: Lang): string {
  const L = (fr: string, ar: string, en: string) => tr(lang, fr, ar, en);
  const v = sim.v;
  const w = sim.wave;
  const running = sim.mode === 'run' || sim.mode === 'limit';
  const stalled = sim.mode === 'stall';
  const live = running || stalled;
  const s = live ? (stalled ? 0 : w.step[k] ?? -1) : -1;
  const hi = s >= 0 ? STEPS[s][0] : -1;
  const lo = s >= 0 ? STEPS[s][1] : -1;
  const iph = [w.ia[k] ?? 0, w.ib[k] ?? 0, w.ic[k] ?? 0];
  const ipk = Math.max(0.5, v.iPhPk, ...iph.map(Math.abs));
  const flow = (i: number) => (live ? clamp(0.15 + Math.abs(i) / ipk, 0, 1) : 0);
  const vBus = clamp(p.vbat / 30, 0, 1) * 0.55;
  const heatOf = (tj: number) => clamp((tj - BL.tAmb) / (BL.tjMax - BL.tAmb), 0, 1);
  const short = p.fault === 'fet-short';
  const tjN = heatOf(v.tj);

  // ------------------------------------------------------------ batterie et condensateur de bus
  const j1 = b.terminal('J1', 5, 24, 90, `${p.vbat.toFixed(0)} V`, ['−', '+'], 'dc');
  const c1 = b.cap('C1', 18, 34, 90, BL.cBus, 35, { alarm: p.fault === 'cap-esr' && v.tCap > 60, heat: clamp((v.tCap - BL.tAmb) / 100, 0, 1), charge: p.vbat / 35 });
  const flBat = live ? clamp(0.2 + v.iBat / 20, 0, 1) : 0;
  b.net({ paths: [[j1.p2, [18, j1.p2[1]], c1.p1], [[18, j1.p2[1]], [18, RAIL], [XS[2], RAIL]], ...XS.map((x) => [[x, HI_Y + 1], [x, RAIL]] as Pt[])], v: vBus, flow: flBat });

  // ------------------------------------------------------------ demi-ponts
  b.heatsink(46, HI_Y, 44, 10, tjN * 0.8);
  b.heatsink(46, LO_Y, 44, 10, tjN * 0.8);
  for (let ph = 0; ph < 3; ph++) {
    const x = XS[ph];
    const yj = YJ[ph];
    const name = 'ABC'[ph];
    const hOn = ph === hi;
    const lOn = ph === lo;
    const dead = short && ph === 0;
    b.to220(`Q${2 * ph + 1}`, x, HI_Y, 'IRF1405', hOn ? tjN + 0.15 : tjN * 0.5);
    b.to220(`Q${2 * ph + 2}`, x, LO_Y, dead ? 'D-S ✕' : 'IRF1405', dead ? 1 : lOn ? tjN + 0.15 : tjN * 0.5);
    const i = iph[ph];
    const vPh = !live ? 0 : hOn ? vBus * p.duty : lOn ? 0.02 : vBus * 0.5;
    // nœud de phase : source haute (dessous) → jonction → drain bas, puis départ vers le moteur
    b.net({
      paths: [[[x + 2.54, yj], [x, yj], [x, LO_Y + 1]], [[x + 2.54, yj], [[84.6, 88, 91.4][ph], yj], [[84.6, 88, 91.4][ph], 21.5]]],
      v: vPh,
      flow: flow(i),
      rev: i < 0,
      bottom: [b.bottomBridge([[x + 2.54, HI_Y + 1], [x + 2.54, yj]])],
    });
    // sources basses → rail de masse (dessous)
    b.net({ paths: [], v: 0, flow: lOn ? flow(i) : 0, bottom: [[[x + 2.54, LO_Y + 1], [x + 2.54, GND]]] });
    // pilote IR2101 : LO en surface, HO par le dessous
    const xd = x - 6;
    const drv = b.soic8(`U${ph + 1}`, xd, 52, 'IR2101');
    b.net({ paths: [[drv[5], [xd + 1.905, 46], [x - 2.54, 46], [x - 2.54, LO_Y + 1]]], v: 0.15, flow: lOn ? 0.35 : 0 });
    b.net({ paths: [], v: 0.15, flow: hOn ? 0.35 : 0, bottom: [b.bottomBridge([drv[7], [xd - 0.635, 20], [x - 2.54, 20], [x - 2.54, HI_Y + 1]])] });
    b.text(x + 4.5, yj - 0.6, name, 2.2, 'start', TEAL);
  }
  b.net({ paths: [], v: 0, flow: live ? flBat : 0, bottom: [b.bottomBridge([[XS[0] + 2.54, GND], [70.1, GND]])] });

  // ------------------------------------------------------------ shunt de mesure et retour batterie
  const rs = b.res('RS', 73, GND, 0, 'R002');
  void rs.p1;
  b.net({ paths: [], v: 0, flow: live ? flBat : 0, rev: true, bottom: [b.bottomBridge([rs.p2, [78, GND], [78, 3], [3, 3], [3, j1.p1[1]], j1.p1]), [c1.p2, [3, c1.p2[1]], [3, j1.p1[1]]]] });

  // ------------------------------------------------------------ microcontrôleur et capteurs Hall
  const mcu = b.soic8('U4', 14, 50, 'MCU');
  const hall = b.header('J3', 5, 50, ['H_A', 'H_B', 'H_C']);
  const hv = (j: number) => (live ? (j === 0 ? w.ha[k] : j === 1 ? w.hb[k] : w.hc[k]) ?? 0 : 0);
  b.net({ paths: [[hall[0], [mcu[8][0], hall[0][1]], mcu[8]]], v: hv(0) * 0.12, flow: 0 });
  b.net({ paths: [], v: hv(1) * 0.12, flow: 0, bottom: [b.bottomBridge([hall[1], [8, hall[1][1]], [8, 44.5], [mcu[7][0], 44.5], mcu[7]])] });
  b.net({ paths: [[hall[2], [9, hall[2][1]], [9, 55.5], [mcu[1][0], 55.5], mcu[1]]], v: hv(2) * 0.12, flow: 0 });
  const drvIn = XS.map((x) => x - 6 - 0.635);
  b.net({ paths: [[mcu[4], [mcu[4][0], 59.5], [drvIn[2], 59.5]], ...drvIn.map((x) => [[x, 59.5], [x, 55]] as Pt[])], v: 0.12, flow: live ? 0.25 : 0 });

  // ------------------------------------------------------------ moteur
  b.motor('M1', 88, 12, running ? v.rpm : 0, 'BLDC 4p', { r: 7, pins: 3, heat: clamp(v.pCu / 100, 0, 1) });

  // ------------------------------------------------------------ repères
  b.co(5, 24, 9, `${fmtA(v.iBat)} · ${p.vbat} V`, AMBER, 10, 110);
  b.co(18, 34, 12, `C1 ${v.tCap >= 150 ? '> 150' : v.tCap.toFixed(0)} °C · ${fmtW(v.pCap)}`, p.fault === 'cap-esr' ? '#f87171' : VIOLET, -20, 80);
  b.co(88, 12, 16, running ? `${v.rpm.toFixed(0)} ${L('tr/min', 'دورة/د', 'rpm')} · ${v.torque.toFixed(2)} N·m` : stalled ? L('Bloqué', 'مُعطَّل', 'Stalled') : '0', SKY, 10, -40);
  b.co(73, GND, 3, `RS · ${fmtA(v.iPh)}`, short ? '#f87171' : ROSE, 40, 70);
  if (short) b.co(XS[0], LO_Y, 14, `Q2 D-S ✕ · > ${BL.iTrip} A`, '#f87171', -40, 60);
  else if (live && hi >= 0) b.co(XS[hi], HI_Y, 14, `Q${2 * hi + 1} · T_j ${v.tj.toFixed(0)} °C`, ORANGE, -30, -50);
  if (p.fault === 'hall-fail') b.co(5, 50, 3, 'H_B = 0', '#f87171', -30, 60);

  if (sim.mode === 'trip' || sim.mode === 'idle') return sim.status[lang];
  if (stalled) return L(`Bloqué : ${fmtA(v.iPh)} par A+ B−, ${fmtW(v.pCu)} dans le bobinage`, `مُعطَّل: ${fmtA(v.iPh)} عبر A+ B−، و${fmtW(v.pCu)} في اللفّ`, `Stalled: ${fmtA(v.iPh)} through A+ B−, ${fmtW(v.pCu)} in the winding`);
  if (s < 0) return L('Code Hall invalide : pilotes coupés pendant ce secteur', 'رمز Hall غير صالح: المشغّلات مقطوعة خلال هذا القطاع', 'Invalid Hall code: drivers off during this sector');
  return `${L('Pas', 'الخطوة', 'Step')} ${s} · ${'ABC'[hi]}+ ${'ABC'[lo]}− · θ ${(w.th[k] ?? 0).toFixed(0)}° · i ${fmtA(Math.abs(iph[hi]))}`;
}

const BTN = 'px-2 py-1 rounded-md text-[11px] font-semibold border cursor-pointer';
const OFF = 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200';

export const BldcPcbView: React.FC<Props> = ({ params, sim, lang }) => {
  const th = sim.wave.th;
  const n = th.length;
  const marks = [60, 180, 300].map((deg) => ({ k: idxAt(th, deg), t: { fr: `θ = ${deg}°`, ar: `θ = ${deg}°`, en: `θ = ${deg}°` } }));
  const [k, setK] = useState(marks[0].k);
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (!play) return;
    const id = window.setInterval(() => setK((x) => (x + Math.max(1, Math.round(n / 36))) % n), 260);
    return () => window.clearInterval(id);
  }, [play, n]);
  return (
    <div className="flex flex-col gap-2">
      <PcbFrame lang={lang} build={(b) => buildBoard(b, params, sim, Math.min(k, n - 1), lang)} umax={`${params.vbat} V`} tag="ESC·BLDC 24 V 6×IRF1405 rev A · 2026-12" />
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
            <button key={j} type="button" onClick={() => (setPlay(false), setK(mk.k))} className={`${BTN} ${!play && k === mk.k ? 'bg-teal-600 border-teal-600 text-white' : OFF}`}>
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
