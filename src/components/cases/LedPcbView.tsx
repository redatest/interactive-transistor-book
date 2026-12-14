import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { Lang, tr } from '../../types';
import { fmtA, fmtHz, LD, LdSimParams, LdSimReadout } from '../../utils/ledPhysics';
import { Pcb, PcbFrame, clamp } from '../pcb/PcbEngine';

/**
 * Carte driver LED : bornier d'alimentation et condensateur d'entrée à gauche, résistance de mesure R_S en tête,
 * trois LED de puissance sur étoiles alu en haut, inductance à tambour à droite, régulateur U1 et diode
 * Schottky D4 au centre, connecteur DIM en bas. V_IN et la masse passent par la face du dessous.
 */

interface Props {
  params: LdSimParams;
  sim: LdSimReadout;
  lang: Lang;
}

const ROSE = '#fda4af';
const SKY = '#7dd3fc';
const AMBER = '#fcd34d';
const ORANGE = '#fdba74';
const VIOLET = '#c4b5fd';
const GND = 58;

function buildBoard(b: Pcb, p: LdSimParams, sim: LdSimReadout, swOn: boolean, lang: Lang): string {
  const L = (fr: string, ar: string, en: string) => tr(lang, fr, ar, en);
  const v = sim.v;
  const reg = sim.mode === 'reg';
  const live = sim.mode !== 'off';
  const on = live && (sim.mode === 'dropout' || swOn);
  const vIn = clamp(p.vin / 30, 0, 1);
  const fl = live ? clamp(0.2 + v.iOn / 1.5, 0, 1) : 0;
  const duty = p.dimMode === 'pwm' ? p.dim : 1;
  const glow = live ? clamp((v.lm / LD.phi0) * (0.4 + 0.6 * duty), 0, 1) : 0;
  const vLed = clamp((p.vin - v.vLed) / 30, 0, 1);

  // ------------------------------------------------------------ alimentation
  const j1 = b.terminal('J1', 5, 24, 90, `${p.vin.toFixed(1)} V`, ['+', '−'], 'dc');
  const c1 = b.cap('C1', 16, 18, 0, 100e-6, 35, { charge: p.vin / 35 });
  const rs = b.res('RS', 28, 8, 0, p.fault === 'rs-low' ? 'R068' : 'R100');
  b.net({ paths: [[j1.p1, [10, j1.p1[1]], [10, 8], rs.p1], [[c1.p1[0], c1.p1[1]], [c1.p1[0], 8]]], v: vIn, flow: fl });
  b.net({ paths: [], v: vIn, flow: live && !on ? fl : 0, bottom: [b.bottomBridge([[20, 8], [20, 30], [72.4, 30]]), b.bottomBridge([[49.365, 43.5], [49.365, 30]])] });
  b.net({ paths: [[[49.365, 45], [49.365, 43.5]]], v: vIn, flow: 0 });
  b.net({ paths: [], v: 0, flow: on ? fl : 0, rev: true, bottom: [[j1.p2, [3, j1.p2[1]], [3, GND], [49.365, GND]], [c1.p2, [c1.p2[0], GND]]] });

  // ------------------------------------------------------------ trois LED sur étoiles
  const xs = [42, 58, 74];
  const leds = xs.map((x, j) => {
    b.outline(x, 12, 13, 13, 0, true);
    const shorted = p.fault === 'led-short' && j === 1;
    const d = b.led(`D${j + 1}`, x, 12, 0, shorted ? 0 : glow, '#fef9c3');
    if (shorted) b.text(x, 17.5, '✕ 0 V', 2, 'middle', '#f87171');
    return d;
  });
  b.net({ paths: [[rs.p2, [40.3, 8], leds[0].p1]], v: vIn * 0.99, flow: fl });
  b.net({ paths: [[leds[0].p2, leds[1].p1]], v: vIn * 0.66, flow: fl });
  b.net({ paths: [[leds[1].p2, leds[2].p1]], v: p.fault === 'led-short' ? vIn * 0.66 : vIn * 0.33, flow: fl });
  b.text(58, 3, L('radiateur alu', 'مبدّد ألومنيوم', 'aluminium heatsink'), 1.8, 'middle', '#cbd5e1');

  // ------------------------------------------------------------ inductance, nœud SW, diode, régulateur
  const l1 = b.inductor('L1', 88, 36, 90, 'drum', `${(p.l * 1e6).toFixed(0)}µH`, { glow: v.iPk > (p.fault === 'l-sat' ? LD.isatBad : LD.isat) ? { color: '#f43f5e', amount: 0.6 } : reg ? { color: '#f97316', amount: 0.15 } : undefined });
  b.net({ paths: [[leds[2].p2, [88, 12], l1.p1]], v: vLed, flow: fl });
  const vSw = !live ? 0 : on ? 0.02 : vIn;
  const d4 = b.diode('D4', 70, 30, 0, { label: 'SS34', glow: live && !on ? { color: '#f97316', amount: 0.3 } : undefined });
  const u1 = b.soic8('U1', 50, 48, 'LED DRV');
  b.net({ paths: [[l1.p2, [88, 42], [51.905, 42], u1[5]], [d4.p1, [67.6, 42]]], v: vSw, flow: fl });
  b.net({ paths: [[d4.p2, [72.4, 30]]], v: vIn, flow: live && !on ? fl : 0 });
  // CSN : mesure côté LED de R_S
  b.net({ paths: [[u1[8], [48.095, 40], [34, 40], [34, 8]]], v: vIn * 0.99, flow: 0 });

  // ------------------------------------------------------------ gradation
  const j3 = b.header('J3', 32, 52, ['DIM', 'GND']);
  b.net({ paths: [[u1[1], [48.095, 54.5], [36, 54.5], [36, j3[0][1]], j3[0]]], v: live ? 0.15 : 0, flow: live && p.dim < 1 ? 0.3 : 0 });
  b.net({ paths: [], v: 0, flow: 0, bottom: [[j3[1], [32, GND]], [u1[2], [u1[2][0], GND]]] });

  // ------------------------------------------------------------ repères
  b.co(28, 8, 4, live ? `R_S ${v.rsEff} Ω · ${(v.iOn * v.rsEff * 1e3).toFixed(0)} mV` : `R_S ${v.rsEff} Ω`, p.fault === 'rs-low' ? '#f87171' : AMBER, -10, -55);
  b.co(58, 12, 3, live ? `${fmtA(v.iAvg)} · ${v.vLed.toFixed(2)} V · T_j ${v.tj.toFixed(0)} °C` : L('LED éteintes', 'الصمامات مطفأة', 'LEDs off'), v.tj > LD.tjMax ? '#f87171' : ORANGE, 0, -48);
  b.co(88, 36, 8, reg ? `i_L ${fmtA(v.iVal)} … ${fmtA(v.iPk)}` : sim.mode === 'dropout' ? `i_L ${fmtA(v.iOn)} (DC)` : 'i_L 0', v.iPk > (p.fault === 'l-sat' ? LD.isatBad : LD.isat) ? '#f87171' : ROSE, -10, 60);
  b.co(50, 48, 3, reg ? `${fmtHz(v.f)} · D ${(v.d * 100).toFixed(0)} %` : sim.mode === 'dropout' ? 'D 100 %' : 'OFF', VIOLET, 30, 60);
  b.co(5, 24, 9, `${fmtA(v.pIn / Math.max(1, p.vin))} · η ${(v.eta * 100).toFixed(0)} %`, SKY, 10, 70);

  if (!live) return sim.status[lang];
  if (sim.mode === 'dropout') return L('Décrochage : le MOSFET de U1 reste fermé, le courant n’est plus régulé', 'انفلات: يبقى MOSFET في U1 مغلقاً ولم يعد التيار منظَّماً', 'Dropout: U1’s MOSFET stays on, current is no longer regulated');
  return on
    ? L(`MOSFET fermé : V_IN → R_S → LED → L1 → U1 → masse, le courant monte jusqu’à ${fmtA(v.iHi)}`, `MOSFET مغلق: ‏V_IN ← R_S ← الصمامات ← L1 ← U1 ← الأرضي، يصعد التيار حتى ${fmtA(v.iHi)}`, `MOSFET on: V_IN → R_S → LEDs → L1 → U1 → ground, current rises to ${fmtA(v.iHi)}`)
    : L(`MOSFET ouvert : L1 renvoie le courant par D4 vers V_IN puis les LED ; il descend jusqu’à ${fmtA(v.iLo)}`, `MOSFET مفتوح: تُعيد L1 التيار عبر D4 نحو V_IN ثم الصمامات؛ ينزل حتى ${fmtA(v.iLo)}`, `MOSFET off: L1 returns the current through D4 to V_IN and the LEDs; it falls to ${fmtA(v.iLo)}`);
}

const BTN = 'px-2 py-1 rounded-md text-[11px] font-semibold border cursor-pointer';
const OFF = 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200';

export const LedPcbView: React.FC<Props> = ({ params, sim, lang }) => {
  const [on, setOn] = useState(true);
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (!play) return;
    const id = window.setInterval(() => setOn((x) => !x), 700);
    return () => window.clearInterval(id);
  }, [play]);
  const marks = [
    { on: true, t: { fr: 'MOSFET fermé', ar: 'MOSFET مغلق', en: 'MOSFET on' } },
    { on: false, t: { fr: 'Roue libre (D4)', ar: 'عجلة حرّة (D4)', en: 'Freewheel (D4)' } },
  ];
  return (
    <div className="flex flex-col gap-2">
      <PcbFrame lang={lang} build={(b) => buildBoard(b, params, sim, on, lang)} umax={`${params.vin.toFixed(0)} V`} tag="LED-DRV 1 A · rev B · 2026-12" />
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
            <button key={j} type="button" onClick={() => (setPlay(false), setOn(mk.on))} className={`${BTN} ${!play && on === mk.on ? 'bg-fuchsia-600 border-fuchsia-600 text-white' : OFF}`}>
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
