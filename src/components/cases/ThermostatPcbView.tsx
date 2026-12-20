import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { Lang, tr } from '../../types';
import { TH, ThSimParams, ThSimReadout } from '../../utils/thermostatPhysics';
import { Pcb, PcbFrame, clamp } from '../pcb/PcbEngine';

/**
 * Carte thermostat : bornier 12 V et condensateur à gauche, CTN (sur fils) et R1 en pont, LM393 au centre avec R_in, R_f
 * et le potentiomètre de consigne, tirage R_pu et R_b, BC337, relais avec sa diode 1N4148, bornier de charge 230 V à droite.
 * +12 V en haut sur la face composants, masse en bas sur la face du dessous.
 */

interface Props {
  params: ThSimParams;
  sim: ThSimReadout;
  lang: Lang;
}

const ROSE = '#fda4af';
const SKY = '#7dd3fc';
const AMBER = '#fcd34d';
const ORANGE = '#fdba74';
const VIOLET = '#c4b5fd';
const GND = 58;
const VCC = 5;

function buildBoard(b: Pcb, p: ThSimParams, sim: ThSimReadout, heatReq: boolean, lang: Lang): string {
  const L = (fr: string, ar: string, en: string) => tr(lang, fr, ar, en);
  const v = sim.v;
  const open = p.fault === 'ntc-open';
  const weld = p.fault === 'contact-weld';
  const out = open || heatReq;
  const contact = out || weld;
  const vB = open ? 0 : out ? v.vOn : v.vOff;
  const k = (x: number) => clamp(x / 12, 0, 1);
  const fC = out ? 0.5 : 0;

  // ------------------------------------------------------------ alimentation 12 V
  const j1 = b.terminal('J1', 5, 20, 90, '12 V', ['+', '−'], 'dc');
  const c1 = b.cap('C1', 15, 12, 0, 100e-6, 25, { charge: 0.5 });
  b.net({ paths: [[j1.p1, [9, j1.p1[1]], [9, VCC], [73, VCC]], [c1.p1, [c1.p1[0], VCC]]], v: 1, flow: fC });
  b.net({ paths: [], v: 0, flow: fC, rev: true, bottom: [[j1.p2, [3, j1.p2[1]], [3, GND], [75, GND]], [c1.p2, [c1.p2[0], GND]]] });

  // ------------------------------------------------------------ pont CTN
  const th = b.bead('TH1', 14, 34, 'ntc', clamp((v.tMean - 20) / 50, 0, 1));
  if (open) b.text(14, 31, '✕', 3, 'middle', '#f87171');
  const r1 = b.res('R1', 22, 44, 90, '103');
  b.net({ paths: [[th.p1, [12.73, 30], [9, 30], [9, 17.46]]], v: 1, flow: 0.1 });
  b.net({ paths: [[th.p2, [22, 37], r1.p1]], v: k(vB), flow: open ? 0 : 0.1 });
  b.net({ paths: [], v: k(vB), flow: 0, bottom: [b.bottomBridge([[22, 39], [39.365, 39], [39.365, 43]])] });
  b.net({ paths: [], v: 0, flow: 0, bottom: [[r1.p2, [22, GND]]] });

  // ------------------------------------------------------------ comparateur, hystérésis, consigne
  const u1 = b.soic8('U1', 40, 40, 'LM393');
  b.net({ paths: [[u1[8], [u1[8][0], VCC]]], v: 1, flow: 0 });
  b.net({ paths: [], v: 0, flow: 0, bottom: [[u1[4], [u1[4][0], GND]]] });
  const rf = b.res('RF', 41, 52, 0, p.rf >= 1e6 ? `${(p.rf / 1e6).toFixed(1).replace('.0', '')}M` : `${Math.round(p.rf / 1e3)}k`);
  const rin = b.res('RIN', 52, 47, 0, '103');
  const pot = b.pot('RV1', 62, 38, (v.vRef - 3) / 7, L('consigne', 'المرجع', 'set point'));
  const vPlus = out ? v.vOff : v.vOn;
  b.net({ paths: [[u1[3], [u1[3][0], 47], rin.p1], [rf.p2, [rf.p2[0], 47]]], v: k(vPlus), flow: 0 });
  b.net({ paths: [[rin.p2, [62, 47], pot[1]]], v: k(v.vRef), flow: 0 });
  b.net({ paths: [[pot[2], [67, pot[2][1]], [67, VCC]]], v: 1, flow: 0 });
  b.net({ paths: [], v: 0, flow: 0, bottom: [[pot[0], [pot[0][0], GND]]] });

  // ------------------------------------------------------------ sortie, tirage, transistor
  const rpu = b.res('RPU', 33, 30, 90, '472');
  const rb = b.res('RB', 50, 56, 0, '472');
  const vOut = out ? v.vOh : TH.vol;
  b.net({ paths: [[u1[1], [u1[1][0], 56], rb.p1], [rf.p1, [u1[1][0], 52]], [rpu.p2, [33, 50], [u1[1][0], 50]]], v: k(vOut), flow: out ? 0.3 : 0 });
  b.net({ paths: [[rpu.p1, [33, VCC]]], v: 1, flow: out ? 0.3 : 0 });
  const q1 = b.to92('Q1', 72, 52, 'BC337', out ? { color: '#f97316', amount: 0.2 } : undefined);
  b.net({ paths: [[rb.p2, [72, 56], q1[1]]], v: out ? 0.06 : 0, flow: out ? 0.3 : 0 });
  b.net({ paths: [], v: 0, flow: out ? 0.5 : 0, rev: true, bottom: [[q1[2], [q1[2][0], GND]]] });

  // ------------------------------------------------------------ relais et diode
  const k1 = b.relay('K1', 80, 32, contact);
  const vC = out ? TH.vceSat : TH.vcc;
  b.net({ paths: [[k1.c1, [69.46, 36], q1[0]], [k1.c1, [73, 42], [75.6, 42]]], v: k(vC), flow: out ? 0.5 : 0 });
  const d1 = b.diode('D1', 78, 42, 0, { label: '4148', glow: p.fault === 'no-diode' ? { color: '#f43f5e', amount: 0.5 } : undefined });
  if (p.fault === 'no-diode') b.text(78, 46.5, L('absente', 'غائب', 'missing'), 1.8, 'middle', '#f87171');
  b.net({ paths: [[k1.c2, [73, VCC]]], v: 1, flow: out ? 0.5 : 0 });
  if (p.fault !== 'no-diode') b.net({ paths: [], v: 1, flow: 0, bottom: [b.bottomBridge([d1.p2, [80.4, 24], [73, 24]])] });

  // ------------------------------------------------------------ charge 230 V + buzzer alarme
  const j3 = b.terminal('J3', 95, 30, 90, '230 V~', ['L', '→'], 'ac');
  b.buzzer('BZ1', 89, 53, 0, open ? 0.9 : weld ? 0.85 : 0);
  b.net({ paths: [[k1.no, [82, 22], [95, 22], j3.p1]], v: contact ? 0.9 : 0, flow: contact ? 0.6 : 0, ac: true });
  b.net({ paths: [[k1.com, [91, 32], [91, j3.p2[1]], j3.p2]], v: 0.9, flow: contact ? 0.6 : 0, ac: true });

  // ------------------------------------------------------------ repères
  b.co(14, 34, 3, open ? L('CTN coupée · 0 V', 'CTN مقطوعة · 0 V', 'NTC open · 0 V') : `T ${v.tMean.toFixed(1)} °C · ${vB.toFixed(2)} V`, open ? '#f87171' : AMBER, -10, -60);
  b.co(40, 40, 3, `V+ ${vPlus.toFixed(2)} V · ${L('sortie', 'المخرج', 'out')} ${vOut.toFixed(2)} V`, VIOLET, 10, -70);
  b.co(72, 52, 4, out ? `I_C ${(v.iCoil * 1e3).toFixed(1)} mA · β ${v.betaF.toFixed(0)}` : `V_CE ${TH.vcc} V`, ORANGE, -20, 60);
  b.co(80, 32, 8, weld ? L('contact soudé', 'تماس ملحوم', 'welded contact') : contact ? L('chauffage ON', 'التسخين ON', 'heater ON') : L('chauffage OFF', 'التسخين OFF', 'heater OFF'), weld ? '#f87171' : contact ? ROSE : SKY, 10, -60);
  b.co(62, 38, 6, `V_ref ${v.vRef.toFixed(2)} V · ${p.tSet.toFixed(0)} °C`, SKY, 20, 60);

  if (open) return L('CTN coupée : 0 V sur l’entrée inverseuse, chauffage forcé', 'CTN مقطوعة: 0 V على المدخل العاكس، تسخين قسري', 'Open NTC: 0 V on the inverting input, heater forced on');
  if (out)
    return L(
      `Chauffe : pont ${vB.toFixed(2)} V < seuil ${v.vOff.toFixed(2)} V, sortie à ${v.vOh.toFixed(2)} V, Q1 saturé, bobine ${(v.iCoil * 1e3).toFixed(1)} mA`,
      `تسخين: القنطرة ${vB.toFixed(2)} V < العتبة ${v.vOff.toFixed(2)} V، المخرج عند ${v.vOh.toFixed(2)} V، ‏Q1 مشبَع، الملف ${(v.iCoil * 1e3).toFixed(1)} mA`,
      `Heating: divider ${vB.toFixed(2)} V < threshold ${v.vOff.toFixed(2)} V, output at ${v.vOh.toFixed(2)} V, Q1 saturated, coil ${(v.iCoil * 1e3).toFixed(1)} mA`
    );
  return weld
    ? L('Arrêt demandé : bobine coupée… mais le contact soudé alimente toujours la charge', 'إيقاف مطلوب: الملف مقطوع… لكن التماس الملحوم ما زال يغذّي الحمل', 'Stop requested: coil released… but the welded contact still powers the load')
    : L(
        `Arrêt : pont ${vB.toFixed(2)} V > seuil ${v.vOn.toFixed(2)} V, sortie basse, Q1 bloqué, relais retombé`,
        `إيقاف: القنطرة ${vB.toFixed(2)} V > العتبة ${v.vOn.toFixed(2)} V، المخرج منخفض، ‏Q1 مقطوع، المرحّل مرتخٍ`,
        `Off: divider ${vB.toFixed(2)} V > threshold ${v.vOn.toFixed(2)} V, output low, Q1 off, relay released`
      );
}

const BTN = 'px-2 py-1 rounded-md text-[11px] font-semibold border cursor-pointer';
const OFF = 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200';

export const ThermostatPcbView: React.FC<Props> = ({ params, sim, lang }) => {
  const [heat, setHeat] = useState(true);
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (!play) return;
    const id = window.setInterval(() => setHeat((x) => !x), 1200);
    return () => window.clearInterval(id);
  }, [play]);
  const marks = [
    { on: true, t: { fr: 'Chauffe', ar: 'تسخين', en: 'Heating' } },
    { on: false, t: { fr: 'Arrêt', ar: 'إيقاف', en: 'Off' } },
  ];
  return (
    <div className="flex flex-col gap-2">
      <PcbFrame
        lang={lang}
        build={(b) => buildBoard(b, params, sim, heat, lang)}
        umax="12 V"
        tag="THERMO-37 · rev A · 2026-12"
      />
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
            <button key={j} type="button" onClick={() => (setPlay(false), setHeat(mk.on))} className={`${BTN} ${!play && heat === mk.on ? 'bg-rose-600 border-rose-600 text-white' : OFF}`}>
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
