import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { Lang, tr } from '../../types';
import { LnSimParams, LnSimReadout } from '../../utils/linear5vPhysics';
import { Pcb, PcbFrame, clamp } from '../pcb/PcbEngine';

/**
 * Carte d'alimentation linéaire 220 V / 5 V — 1 A :
 * Primaire HV à gauche (J1, F1, RV1) -> Transformateur 50 Hz TR1 à cheval sur la barrière d'isolation (x = 33)
 * -> Pont redresseur BR1 -> Condensateur réservoir C1 + C2 -> Régulateur linéaire LM7805 (U1) sur radiateur
 * -> C3, résistance R1, LED témoin D_led, sortie bornier J2 (+5 V / GND).
 */

interface Props {
  params: LnSimParams;
  sim: LnSimReadout;
  lang: Lang;
}

const SKY = '#7dd3fc';
const AMBER = '#fcd34d';
const ORANGE = '#fdba74';
const EMERALD = '#6ee7b7';
const ROSE = '#fda4af';
const GND = 56;
const RAIL = 10;

function buildBoard(b: Pcb, p: LnSimParams, sim: LnSimReadout, half: 'pos' | 'neg', lang: Lang): string {
  const L = (fr: string, ar: string, en: string) => tr(lang, fr, ar, en);
  const v = sim.v;
  const diodeOpen = p.fault === 'diode-open';
  const c1Dry = p.fault === 'c1-dry';
  const noHs = p.fault === 'no-heatsink';
  const heat = clamp((v.tJ - 35) / 90, 0, 1);
  const flow = clamp(p.iOut / 1.1, 0.08, 1);
  const outOn = !v.thermalTrip && v.vOutAvg > 2;
  const activeAc = !(diodeOpen && half === 'neg');

  // ------------------------------------------------------------ Barrière d'isolation HV / LV
  b.outline(33, 32, 0.7, 60);
  b.text(33, 62, L('ISOLATION', 'العزل', 'ISOLATION'), 1.8, 'middle', '#fca5a5');
  b.text(4, 3.5, 'HV 220V~', 2.2, 'start', '#fda4af');
  b.text(96, 3.5, 'LV 5V DC', 2.2, 'end', '#93c5fd');

  // ------------------------------------------------------------ Primaire secteur (HV) — zéro croisement
  const j1 = b.terminal('J1', 6, 32, 90, `${p.vac.toFixed(0)}V~`, ['L', 'N'], 'ac');
  const f1 = b.fuse('F1', 13, 21, 0, { glow: flow * 0.25 });
  const rv1 = b.mov('RV1', 19.5, 32, 90, { label: '275V' });
  const tr1 = b.transformer('TR1', 33, 32, '220/9V', { color: '#f59e0b', amount: flow * 0.22 });

  // Phase L : J1.p1 -> F1 -> RV1.p1 et TR1.p1 (strictement au-dessus de y = 29,5)
  b.net({
    paths: [
      [j1.p1, [6, 21], f1.p1],
      [f1.p2, [24, 21], tr1.p1],
      [[19.5, 21], rv1.p1],
    ],
    v: 1,
    ac: true,
    flow,
  });
  // Neutre N : J1.p2 -> RV1.p2 et TR1.p2 (strictement en dessous de y = 34,5)
  b.net({
    paths: [
      [j1.p2, [6, 37], tr1.p2],
      [[19.5, 37], rv1.p2],
    ],
    v: 0.25,
    ac: true,
    flow,
  });

  // ------------------------------------------------------------ Pont redresseur BR1 (rot = 180 : broches vers le haut)
  // pos = [55.2, 27.2], ac1 = [52.4, 27.2], ac2 = [49.6, 27.2], neg = [46.8, 27.2]
  const br = b.bridge('BR1', 51, 30, 180, {
    label: 'KBP206',
    glow: diodeOpen ? 0.85 : flow * 0.25,
  });
  if (diodeOpen) b.text(51, 36, '✕ 50 Hz', 2, 'middle', '#f87171');
  // AC1 (face composants) : TR1.s1 -> BR1.ac1 sans croiser le rail + (x >= 55.2) ni neg (y >= 27.2)
  b.net({
    paths: [[tr1.s1, [42, 20], [br.ac1[0], 20], br.ac1]],
    v: 0.65,
    ac: true,
    flow: activeAc ? flow : 0,
  });
  // AC2 (face dessous) : TR1.s2 -> BR1.ac2 en passant à gauche de neg (x = 44.5 < 46.8)
  b.net({
    paths: [],
    v: 0.65,
    ac: true,
    flow: activeAc ? flow : 0,
    bottom: [b.bottomBridge([tr1.s2, [44.5, 37], [44.5, 23.5], [br.ac2[0], 23.5], br.ac2])],
  });

  // ------------------------------------------------------------ Filtrage C1 + découplage C2
  const c1 = b.cap('C1', 62, 34, 90, p.c1, 25, { charge: clamp(v.vBusAvg / 16, 0, 1), alarm: c1Dry, heat: c1Dry ? 0.45 : 0 });
  if (c1Dry) b.text(62, 23, L('SEC!', 'جاف!', 'DRY!'), 2, 'middle', '#f87171');
  const c2 = b.cap('C2', 69, 44, 90, 100e-9, 50, { charge: 0.7 });

  // Rail DC non régulé (pos) : sort directement vers le haut de BR1 jusqu'à U1.IN
  b.net({
    paths: [
      [br.pos, [br.pos[0], RAIL], [76.46, RAIL], [76.46, 25]],
      [c1.p1, [c1.p1[0], RAIL]],
      [c2.p1, [c2.p1[0], RAIL]],
    ],
    v: clamp(v.vBusAvg / 15, 0.2, 0.95),
    flow: activeAc ? flow : flow * 0.35,
  });
  // Masse DC GND (face dessous) : descend verticalement depuis BR1.neg sans croiser AC2
  b.net({
    paths: [],
    v: 0,
    flow,
    rev: true,
    bottom: [
      [br.neg, [br.neg[0], GND], [94, GND]],
      [c1.p2, [c1.p2[0], GND]],
      [c2.p2, [c2.p2[0], GND]],
    ],
  });

  // ------------------------------------------------------------ Régulateur LM7805 + radiateur
  if (!noHs) b.heatsink(79, 17, 16, 6, heat);
  else b.text(79, 14, L('RADIATEUR ABSENT', 'المبدّد غائب', 'NO HEATSINK'), 1.9, 'middle', '#f87171');
  const u1 = b.to220('U1', 79, 24, '7805', heat);
  // Broche 1 = IN (déjà reliée au rail), broche 2 = GND, broche 3 = OUT (+5 V)
  b.net({ paths: [], v: 0, flow: flow * 0.2, rev: true, bottom: [[u1[1], [u1[1][0], GND]]] });

  // ------------------------------------------------------------ Sortie 5 V (y = 28), C3, R1, LED, J2
  const c3 = b.cap('C3', 85, 38, 90, 10e-6, 16, { charge: outOn ? 0.65 : 0 });
  const r1 = b.res('R1', 89, 34, 90, '331');
  const led = b.led('D_LED', 89, 44, 90, outOn ? 0.9 : 0.05, '#22c55e');
  const j2 = b.terminal('J2', 94, 34, 90, '5 V DC', ['+', '−'], 'dc');

  b.net({
    paths: [
      [u1[2], [81.54, 28], [94, 28], j2.p1],
      [c3.p1, [c3.p1[0], 28]],
      [r1.p1, [r1.p1[0], 28]],
    ],
    v: outOn ? 0.45 : 0.05,
    flow: outOn ? flow : 0,
  });
  b.net({ paths: [[r1.p2, led.p1]], v: outOn ? 0.25 : 0, flow: outOn ? 0.2 : 0 });
  b.net({
    paths: [],
    v: 0,
    flow: outOn ? flow : 0,
    rev: true,
    bottom: [
      [c3.p2, [c3.p2[0], GND]],
      [led.p2, [led.p2[0], GND]],
      [j2.p2, [j2.p2[0], GND]],
    ],
  });

  // ------------------------------------------------------------ Repères 3D
  b.co(33, 32, 13, `TR1 · ${v.vSecRms.toFixed(1)} V~`, SKY, 0, -56);
  b.co(51, 32, 6, diodeOpen ? L('1 diode coupée', 'دايود مقطوع', '1 open diode') : `BR1 · ${v.fRect} Hz`, diodeOpen ? '#f87171' : AMBER, -10, 56);
  b.co(62, 34, 11, `${v.vBusAvg.toFixed(1)} V · ΔV ${v.dVbus.toFixed(1)} V`, c1Dry ? '#f87171' : AMBER, 0, 58);
  b.co(79, 24, 14, `${Math.round(v.tJ)} °C · ${v.pReg.toFixed(2)} W`, v.thermalTrip ? ROSE : ORANGE, -6, -60);
  b.co(94, 34, 7, `${v.vOutAvg.toFixed(2)} V · ${p.iOut.toFixed(2)} A`, outOn ? EMERALD : ROSE, -8, 56);

  if (v.thermalTrip)
    return L(
      `Protection thermique LM7805 : T_j = ${Math.round(v.tJraw)} °C (> 125 °C). Réduisez le courant ou montez un radiateur plus grand.`,
      `الحماية الحرارية لـ LM7805: T_j = ${Math.round(v.tJraw)} °C (> 125 °C). اخفض التيار أو كبّر المبدّد.`,
      `LM7805 thermal trip: T_j = ${Math.round(v.tJraw)} °C (> 125 °C). Lower load current or fit a larger heatsink.`
    );
  if (half === 'neg' && diodeOpen)
    return L(
      'Alternance négative bloquée : une diode de BR1 est coupée, C₁ doit tenir 20 ms sans recharge.',
      'النوبة السالبة محجوبة: دايود مقطوع في BR1، يصمد C₁ مدة 20 ms دون شحن.',
      'Negative half-cycle blocked: an open diode in BR1 forces C₁ to hold up for 20 ms.'
    );
  return L(
    `Alternance ${half === 'pos' ? 'positive' : 'négative'} : ${p.vac.toFixed(0)} V~ → ${v.vSecRms.toFixed(1)} V~ → ${v.vBusAvg.toFixed(1)} V sur C₁ → ${v.vOutAvg.toFixed(2)} V régulé (η = ${Math.round(v.eta * 100)} %).`,
    `النوبة ${half === 'pos' ? 'الموجبة' : 'السالبة'}: ${p.vac.toFixed(0)} V~ ← ${v.vSecRms.toFixed(1)} V~ ← ${v.vBusAvg.toFixed(1)} V على C₁ ← ${v.vOutAvg.toFixed(2)} V منظّم.`,
    `${half === 'pos' ? 'Positive' : 'Negative'} half-cycle: ${p.vac.toFixed(0)} V~ → ${v.vSecRms.toFixed(1)} V~ → ${v.vBusAvg.toFixed(1)} V on C₁ → ${v.vOutAvg.toFixed(2)} V regulated (${Math.round(v.eta * 100)}% eff.).`
  );
}

const BTN = 'px-2 py-1 rounded-md text-[11px] font-semibold border cursor-pointer';
const OFF = 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200';

export const Linear5vPcbView: React.FC<Props> = ({ params, sim, lang }) => {
  const [half, setHalf] = useState<'pos' | 'neg'>('pos');
  const [play, setPlay] = useState(true);
  useEffect(() => {
    if (!play) return;
    const id = window.setInterval(() => setHalf((h) => (h === 'pos' ? 'neg' : 'pos')), 1150);
    return () => window.clearInterval(id);
  }, [play]);

  const marks = [
    { id: 'pos' as const, t: { fr: 'Alternance +', ar: 'النوبة +', en: 'Half +' } },
    { id: 'neg' as const, t: { fr: 'Alternance −', ar: 'النوبة −', en: 'Half −' } },
  ];

  return (
    <div className="flex flex-col gap-2">
      <PcbFrame
        lang={lang}
        build={(b) => buildBoard(b, params, sim, half, lang)}
        umax="250 V~"
        tag="LIN-220/5V · 1 A · rev A"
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
          {marks.map((mk) => (
            <button
              key={mk.id}
              type="button"
              onClick={() => (setPlay(false), setHalf(mk.id))}
              className={`${BTN} ${!play && half === mk.id ? 'bg-sky-600 border-sky-600 text-white' : OFF}`}
            >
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
