import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { Lang, tr } from '../../types';
import { IN, InSimParams, InSimReadout } from '../../utils/inductionPhysics';
import { Pcb, PcbFrame, Pt, clamp } from '../pcb/PcbEngine';

/**
 * Carte de puissance d'une plaque à induction 2 kW : bornier secteur, fusible, X2 et self de filtrage à gauche,
 * pont de quatre diodes, condensateur de bus film 5 µF, IGBT 1200 V sur radiateur avec sa CTN, condensateur de
 * résonance MKP vers le bornier de la bobine plate (hors carte), et en bas la commande (MCU + driver) avec le
 * transformateur de courant qui mesure la ligne.
 */

interface Props {
  params: InSimParams;
  sim: InSimReadout;
  lang: Lang;
}

const SKY = '#7dd3fc';
const AMBER = '#fcd34d';
const ORANGE = '#fdba74';
const VIOLET = '#c4b5fd';
const RED = '#f87171';
const BUSP = 6;
const GND = 50;

function buildBoard(b: Pcb, p: InSimParams, sim: InSimReadout, k: number, lang: Lang): string {
  const L = (fr: string, ar: string, en: string) => tr(lang, fr, ar, en);
  const v = sim.v;
  const W = sim.wave;
  const mode = sim.mode;
  const active = sim.running && W.tc.length > 1;
  const fuseOpen = mode === 'fuse';
  const iL = active ? (W.ic[k] ?? 0) : 0;
  const vce = active ? (W.vc[k] ?? 0) : fuseOpen ? 0 : v.vPk;
  const ipk = Math.max(1, v.ipk);
  const fl = active ? clamp(0.15 + Math.abs(iL) / ipk, 0, 1) : 0;
  const flIn = active ? clamp(0.2 + v.iIn / 12, 0, 1) : 0;
  const onPhase = active && vce < 5;
  const vb = fuseOpen ? 0 : 0.35;
  const heat = clamp((v.tj - p.tAmb) / 90, 0, 1);

  // ------------------------------------------------------------ entrée secteur et filtre
  const j1 = b.terminal('J1', 5, 30, 90, `${p.vMains} V~`, ['L', 'N'], 'ac');
  const f1 = b.res('F1', 14, 12, 0, fuseOpen ? '✕' : `${IN.fuse}A`);
  const cx = b.cap('C_X2', 16, 34, 90, 1e-6, 275, { x2: true });
  const l1 = b.inductor('L1', 27, 12, 0, 'drum', '2mH', { glow: flIn > 0.05 ? { color: '#f97316', amount: 0.1 + 0.25 * flIn } : undefined });
  const ct = b.inductor('T1', 27, 44, 0, 'toroid', 'CT 1:1000', { size: 0.55 });
  b.net({ paths: [[j1.p1, [9, j1.p1[1]], [9, 12], f1.p1]], v: fuseOpen ? 0.2 : 0.3, flow: flIn, ac: true });
  b.net({ paths: [[f1.p2, [19, 12], [19, cx.p1[1]], cx.p1], [[19, 12], l1.p1]], v: fuseOpen ? 0 : 0.3, flow: fuseOpen ? 0 : flIn, ac: true });
  b.net({ paths: [[j1.p2, [9, j1.p2[1]], [9, 40], [16, 40], cx.p2], [[16, 40], [16, 44], ct.p1]], v: 0, flow: flIn, rev: true, ac: true });

  // ------------------------------------------------------------ pont redresseur (A = phase, B = neutre)
  const A: Pt = [36, 20];
  const B: Pt = [44, 38];
  const d1 = b.diode('D1', 36, 12, -90, { label: 'RHRP' });
  const d3 = b.diode('D3', 36, 28, -90, { label: 'RHRP' });
  const d2 = b.diode('D2', 44, 30, -90, { label: 'RHRP' });
  const d4 = b.diode('D4', 44, 46, -90, { label: 'RHRP' });
  b.net({ paths: [[l1.p2, [32, 12], [32, A[1]], A], [d1.p1, A], [A, d3.p2]], v: 0.3, flow: flIn, ac: true });
  b.net({ paths: [[ct.p2, [34, ct.p2[1]], [34, B[1]], B], [d2.p1, B], [B, d4.p2]], v: 0, flow: flIn, rev: true, ac: true });

  // ------------------------------------------------------------ bus continu
  const cbus = b.cap('C_bus', 52, 28, 90, 5e-6, 400, { x2: true, charge: active ? 0.5 : vb });
  b.net({ paths: [[d1.p2, [36, BUSP], [84, BUSP]], [d2.p2, [44, BUSP]], [cbus.p1, [52, BUSP]]], v: vb, flow: flIn });
  b.net({ paths: [[d3.p1, [36, GND - 4], [40, GND - 4], [40, GND + 2], [72, GND + 2]], [d4.p1, [44, GND + 2]], [cbus.p2, [52, GND + 2]]], v: 0, flow: flIn, rev: true });

  // ------------------------------------------------------------ IGBT sur radiateur + CTN
  b.heatsink(66, 22, 22, 8, heat);
  const q1 = b.to220('Q1', 66, 22, p.fault === 'igbt-short' ? 'C-E ✕' : 'H20R1203', fuseOpen ? 1 : heat);
  const rt = b.axial('RT1', 66, 12, 0, ['#1c1917', '#1c1917', '#ea580c'], { body: '#1e293b', label: 'NTC' });
  // collecteur → C_r et bobine ; émetteur → masse
  const cr = b.cap('C_r', 80, 30, 90, v.cr, 1200, { x2: true, alarm: p.fault === 'cap-weak', charge: active ? clamp(vce / IN.vceLim, 0, 1) : 0 });
  const j2 = b.terminal('J2', 95, 30, 90, L('BOBINE', 'وشيعة', 'COIL'), ['L+', 'L−'], 'ac');
  const vcN = clamp(vce / IN.vceMax, 0, 1);
  b.net({ paths: [[[84, BUSP], [90, BUSP], [90, j2.p1[1]], j2.p1], [cr.p1, [80, BUSP]]], v: vb, flow: fl, rev: iL < 0 });
  b.net({ paths: [[q1[1], [66, 27], [76, 27], [76, 38], [80, 38], cr.p2], [cr.p2, [80, 40], [90, 40], [90, j2.p2[1]], j2.p2]], v: vcN, flow: fl, rev: iL < 0 });
  b.net({ paths: [[q1[2], [68.54, GND + 2]], [[68.54, GND + 2], [72, GND + 2]]], v: 0, flow: onPhase ? fl : 0, rev: iL < 0 });
  b.net({ paths: [[rt.p1, [58, 12], [58, 40]], [rt.p2, [74, 12], [74, 18]]], v: 0.1, flow: 0 });

  // ------------------------------------------------------------ commande
  b.qfn('U1', 52, 56, 'MCU');
  const u2 = b.sot23('U2', 62, 44, 'DRV', onPhase ? { color: '#a78bfa', amount: 0.5 } : undefined);
  b.net({ paths: [[[55.7, 56], [62, 56], [62, u2[0][1] + 2], u2[0]]], v: 0.12, flow: active ? 0.3 : 0 });
  b.net({ paths: [[u2[2], [62, 38], [q1[0][0], 38], q1[0]]], v: onPhase ? 0.25 : 0.05, flow: onPhase ? 0.4 : 0 });
  b.net({ paths: [], v: 0.05, flow: 0, bottom: [b.bottomBridge([[27, 48], [27, 58], [48.3, 58]]), b.bottomBridge([[58, 40], [58, 52]])] });

  // ------------------------------------------------------------ repères
  b.co(14, 12, 3, fuseOpen ? L('Fusible fondu', 'المصهر منصهر', 'Fuse blown') : `I_in ${v.iIn.toFixed(1)} A · PF ${v.pf.toFixed(3)}`, fuseOpen ? RED : SKY, -10, -70);
  b.co(52, 28, 6, `V_bus ≤ ${v.vPk.toFixed(0)} V`, AMBER, -20, -80);
  b.co(66, 22, 10, p.fault === 'igbt-short' ? L('IGBT C-E en court-circuit', 'IGBT في قصر C-E', 'IGBT C-E shorted') : `V_CE ${vce.toFixed(0)} V · Tj ${v.tj.toFixed(0)} °C`, p.fault === 'igbt-short' ? RED : VIOLET, 20, -70);
  b.co(80, 30, 6, `${(v.cr * 1e9).toFixed(0)} nF · f0 ${(v.f0 / 1e3).toFixed(1)} kHz`, p.fault === 'cap-weak' ? RED : ORANGE, 30, 70);
  b.co(66, 12, 2, p.fault === 'ntc-open' ? L('CTN coupée', 'CTN مقطوعة', 'NTC open') : `${v.tSink.toFixed(0)} °C`, p.fault === 'ntc-open' ? RED : AMBER, -30, -50);

  if (!active) return sim.status[lang];
  const t = W.tc[k] ?? 0;
  return L(
    `t = ${t.toFixed(1)} µs · V_CE ${vce.toFixed(0)} V · i_L ${iL.toFixed(1)} A · ${v.pPan.toFixed(0)} W`,
    `t = ${t.toFixed(1)} µs · V_CE ${vce.toFixed(0)} V · i_L ${iL.toFixed(1)} A · ${v.pPan.toFixed(0)} W`,
    `t = ${t.toFixed(1)} µs · V_CE ${vce.toFixed(0)} V · i_L ${iL.toFixed(1)} A · ${v.pPan.toFixed(0)} W`
  );
}

const BTN = 'px-2 py-1 rounded-md text-[11px] font-semibold border cursor-pointer';
const OFF = 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200';

export const InductionPcbView: React.FC<Props> = ({ params, sim, lang }) => {
  const W = sim.wave;
  const nW = Math.max(1, W.tc.length);
  const kTop = W.vc.reduce((b, x, j) => (x > (W.vc[b] ?? 0) ? j : b), 0);
  const marks = [
    { k: 1, t: { fr: 'T_on', ar: 'T_on', en: 'T_on' } },
    { k: kTop, t: { fr: 'Sommet V_CE', ar: 'ذروة V_CE', en: 'V_CE peak' } },
    { k: Math.max(0, nW - 2), t: { fr: 'Fin de cycle', ar: 'نهاية الدورة', en: 'Cycle end' } },
  ];
  const [k, setK] = useState(1);
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (!play) return;
    const id = window.setInterval(() => setK((x) => (x + Math.max(1, Math.round(nW / 40))) % nW), 220);
    return () => window.clearInterval(id);
  }, [play, nW]);
  const kk = Math.min(k, nW - 1);
  return (
    <div className="flex flex-col gap-2">
      <PcbFrame lang={lang} build={(b) => buildBoard(b, params, sim, kk, lang)} umax="1200 V" tag="IH-2000 power board rev B · 2026-12" />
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
          {sim.running &&
            marks.map((mk, j) => (
              <button key={j} type="button" onClick={() => (setPlay(false), setK(mk.k))} className={`${BTN} ${!play && kk === mk.k ? 'bg-orange-600 border-orange-600 text-white' : OFF}`}>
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
