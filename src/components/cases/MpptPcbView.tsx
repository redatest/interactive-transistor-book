import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { Lang, tr } from '../../types';
import { fmtA, fmtW, MP, MpSimParams, MpSimReadout } from '../../utils/mpptPhysics';
import { Pcb, PcbFrame, Pt, clamp } from '../pcb/PcbEngine';

/**
 * Carte chargeur MPPT : bornier panneaux et trois condensateurs d'entrée à gauche, demi-pont synchrone
 * Q1/Q2 (IRF3205) sur radiateur, pilote IR2104 et microcontrôleur en bas, inductance torique, condensateur
 * de sortie, shunt et bornier batterie à droite. Masse sur la face du dessous.
 */

interface Props {
  params: MpSimParams;
  sim: MpSimReadout;
  lang: Lang;
}

const ROSE = '#fda4af';
const SKY = '#7dd3fc';
const AMBER = '#fcd34d';
const ORANGE = '#fdba74';
const VIOLET = '#c4b5fd';
const GND = 58;

function buildBoard(b: Pcb, p: MpSimParams, sim: MpSimReadout, hiOn: boolean, lang: Lang): string {
  const L = (fr: string, ar: string, en: string) => tr(lang, fr, ar, en);
  const v = sim.v;
  const sw = sim.mode === 'mppt' || sim.mode === 'limit';
  const direct = sim.mode === 'direct' || sim.mode === 'overcharge';
  const live = sw || direct;
  const short = p.fault === 'fet-short';
  const vIn = clamp(v.vpv / 50, 0, 1);
  const vOut = clamp(v.vTerm / 50, 0, 1);
  const flIn = live ? clamp(0.2 + v.ipv / 6, 0, 1) : 0;
  const flOut = live ? clamp(0.2 + v.iBat / 20, 0, 1) : 0;
  const q1 = direct || (sw && hiOn);
  const q2 = sw && !hiOn;
  const heat = clamp((v.tj - MP.tAmb) / 120, 0, 1);

  // ------------------------------------------------------------ entrée panneaux et condensateurs
  const j1 = b.terminal('J1', 5, 20, 90, `${v.voc.toFixed(0)} V oc`, ['+', '−'], 'dc');
  const capAlarm = p.fault === 'cap-esr';
  const cs = [8, 30, 44].map((y, j) => b.cap(`C${j + 1}`, 18, y, 0, 470e-6, 63, { alarm: capAlarm && v.tCap > 60, heat: clamp((v.tCap - MP.tAmb) / 100, 0, 1), charge: v.vpv / 63 }));
  b.net({
    paths: [[j1.p1, [12, j1.p1[1]]], [[12, 8], [12, 44]], ...cs.map((c) => [c.p1, [12, c.p1[1]]] as Pt[]), [[12, 18], [40, 18], [40, 13]]],
    v: vIn,
    flow: flIn,
  });
  b.net({ paths: [], v: 0, flow: live ? flIn : 0, rev: true, bottom: [[j1.p2, [3, j1.p2[1]], [3, GND]], ...cs.map((c) => [c.p2, [23, c.p2[1]], [23, GND]] as Pt[])] });

  // ------------------------------------------------------------ demi-pont synchrone
  b.heatsink(40, 12, 14, 6, heat * 0.8);
  b.to220('Q1', 40, 12, short ? 'D-S ✕' : 'IRF3205', short ? 1 : q1 ? heat + 0.2 : heat * 0.5);
  b.to220('Q2', 40, 40, 'IRF3205', q2 ? heat + 0.2 : heat * 0.5);
  const vSw = !live ? 0 : direct || hiOn ? vIn : 0.02;
  b.net({ paths: [[[42.54, 30], [40, 30], [40, 41]], [[42.54, 30], [48, 30]]], v: vSw, flow: flOut, bottom: [b.bottomBridge([[42.54, 13], [42.54, 30]])] });
  b.net({ paths: [], v: 0, flow: q2 ? flOut : 0, bottom: [[[42.54, 41], [42.54, GND]]] });

  // ------------------------------------------------------------ pilote et microcontrôleur
  const drv = b.soic8('U1', 30, 50, 'IR2104');
  b.net({ paths: [[drv[5], [31.905, 45], [37.46, 45], [37.46, 41]]], v: 0.15, flow: q2 ? 0.4 : 0 });
  b.net({ paths: [], v: 0.15, flow: q1 && sw ? 0.4 : 0, bottom: [b.bottomBridge([drv[7], [29.365, 22], [37.46, 22], [37.46, 13]])] });
  const mcu = b.soic8('U2', 52, 52, 'MCU');
  b.net({ paths: [[mcu[1], [mcu[1][0], 57], [29.365, 57], drv[2]]], v: 0.12, flow: sw ? 0.3 : 0 });

  // ------------------------------------------------------------ inductance, sortie, shunt, batterie
  const l1 = b.inductor('L1', 56, 28, 0, 'toroid', '47µH', { glow: sw ? { color: '#f97316', amount: 0.1 + 0.3 * flOut } : undefined });
  const cout = b.cap('C4', 74, 40, 0, 1000e-6, 25, { charge: v.vTerm / 25 });
  const rs = b.res('RS', 80, 24, 0, 'R005');
  const j2 = b.terminal('J2', 95, 30, 90, `${v.vTerm.toFixed(1)} V`, ['+', '−'], 'dc');
  b.net({ paths: [[[48, 30], l1.p1]], v: vSw, flow: flOut });
  b.net({ paths: [[l1.p2, [68, l1.p2[1]], [68, 24], rs.p1], [[68, 30], [68, 40], cout.p1], [rs.p2, [95, 24], j2.p1]], v: vOut, flow: flOut });
  b.net({ paths: [], v: 0, flow: live ? flOut : 0, rev: true, bottom: [[cout.p2, [cout.p2[0], GND]], [j2.p2, [95, GND], [3, GND]]] });

  // ------------------------------------------------------------ repères
  b.co(5, 20, 9, live ? `${v.vpv.toFixed(1)} V · ${fmtA(v.ipv)}` : `${v.voc.toFixed(1)} V · 0 A`, AMBER, 10, -60);
  b.co(18, 30, 14, capAlarm ? `ΔV ${v.dVin.toFixed(1)} V · ${fmtW(v.pCap)}` : `C_in ${v.tCap.toFixed(0)} °C`, capAlarm ? '#f87171' : VIOLET, -20, 90);
  b.co(40, 12, 16, short ? L('Q1 en court-circuit', 'Q1 في قصر', 'Q1 shorted') : `Q1 · T_j ${v.tj.toFixed(0)} °C · D ${(v.d * 100).toFixed(0)} %`, short ? '#f87171' : ORANGE, 10, -50);
  b.co(56, 28, 10, sw ? `i_L ${fmtA(v.iBat)} ± ${(v.dI / 2).toFixed(1)} A` : v.iBat > 0 ? `i_L ${fmtA(v.iBat)} (DC)` : 'i_L 0 A', ROSE, 20, -60);
  b.co(95, 30, 9, `${fmtA(v.iBat)} · ${v.vTerm.toFixed(2)} V`, v.vTerm > MP.vAbs ? '#f87171' : SKY, -30, 80);
  b.co(52, 52, 3, `${p.algo === 'pwm' ? 'PWM' : p.algo === 'scan' ? L('Balayage + P&O', 'مسح + P&O', 'Sweep + P&O') : 'P&O'} · ${fmtW(v.ppv)}`, VIOLET, 40, 60);

  if (sim.mode === 'sleep') return sim.status[lang];
  if (direct) return L(`Liaison directe : le panneau est tiré à ${v.vpv.toFixed(1)} V`, `وصل مباشر: يُسحب اللوح إلى ${v.vpv.toFixed(1)} V`, `Direct connection: the panel is pulled to ${v.vpv.toFixed(1)} V`);
  return hiOn
    ? L(`Q1 conduit (${(v.d * 100).toFixed(0)} % du temps) : le panneau charge L1 et la batterie`, `يوصل Q1 ‏(${(v.d * 100).toFixed(0)} % من الوقت): يشحن اللوح L1 والبطارية`, `Q1 conducts (${(v.d * 100).toFixed(0)} % of the time): the panel charges L1 and the battery`)
    : L('Q2 conduit (roue libre synchrone) : L1 continue de pousser le courant dans la batterie', 'يوصل Q2 (عجلة حرّة متزامنة): تواصل L1 دفع التيار في البطارية', 'Q2 conducts (synchronous freewheel): L1 keeps pushing current into the battery');
}

const BTN = 'px-2 py-1 rounded-md text-[11px] font-semibold border cursor-pointer';
const OFF = 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200';

export const MpptPcbView: React.FC<Props> = ({ params, sim, lang }) => {
  const [hi, setHi] = useState(true);
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (!play) return;
    const id = window.setInterval(() => setHi((x) => !x), 700);
    return () => window.clearInterval(id);
  }, [play]);
  const marks = [
    { on: true, t: { fr: 'Q1 conduit', ar: 'يوصل Q1', en: 'Q1 on' } },
    { on: false, t: { fr: 'Q2 conduit', ar: 'يوصل Q2', en: 'Q2 on' } },
  ];
  return (
    <div className="flex flex-col gap-2">
      <PcbFrame lang={lang} build={(b) => buildBoard(b, params, sim, hi, lang)} umax={`${Math.round(sim.v.voc)} V`} tag="MPPT·20 A 12 V rev C · 2026-12" />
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
            <button key={j} type="button" onClick={() => (setPlay(false), setHi(mk.on))} className={`${BTN} ${!play && hi === mk.on ? 'bg-amber-600 border-amber-600 text-white' : OFF}`}>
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
