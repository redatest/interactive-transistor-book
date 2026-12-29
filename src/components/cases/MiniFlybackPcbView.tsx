import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { Lang, tr } from '../../types';
import { MfSimParams, MfSimReadout } from '../../utils/miniFlybackPhysics';
import { Pcb, PcbFrame, clamp } from '../pcb/PcbEngine';

/**
 * Reproduction 3D/2D fidèle à la photo du mini-module Flyback 220 V / 5 V :
 * L/N -> R1 fusible -> BR1 (AVANT le transfo) -> C_aux + C1 (400 V bleu) -> U1 PSR (face dessous)
 * -> T1 ferrite EE13 -> CY1 bleu sécurité -> D3 Schottky -> R6 précharge -> C2 (470 µF) -> + / −.
 */

interface Props {
  params: MfSimParams;
  sim: MfSimReadout;
  lang: Lang;
}

const SKY = '#7dd3fc';
const AMBER = '#fcd34d';
const VIOLET = '#c4b5fd';
const EMERALD = '#6ee7b7';
const ROSE = '#fda4af';
const RAIL = 11;
const GND = 54;

function buildBoard(b: Pcb, p: MfSimParams, sim: MfSimReadout, phase: 'on' | 'off', lang: Lang): string {
  const L = (fr: string, ar: string, en: string) => tr(lang, fr, ar, en);
  const v = sim.v;
  const c1Dry = p.fault === 'c1-dry';
  const d3Open = p.fault === 'd3-open';
  const r6Open = p.fault === 'r6-open';
  const isOn = phase === 'on';
  const flow = clamp(p.iOut / 1.1, 0.1, 1);

  // Barrière d'isolation
  b.outline(58, 32, 0.7, 60);
  b.text(58, 62, L('ISOLATION', 'العزل', 'ISOLATION'), 1.8, 'middle', '#fca5a5');
  b.text(4, 3.5, 'HV 310V DC', 2.1, 'start', '#fda4af');
  b.text(96, 3.5, 'LV 5V DC', 2.1, 'end', '#6ee7b7');

  // Entrée secteur + fusible R1
  const j1 = b.terminal('J1', 6, 32, 90, `${p.vac.toFixed(0)}V~`, ['L', 'N'], 'ac');
  const r1 = b.res('R1', 12, 20, 0, '10R');

  // Pont BR1 MB6S (rot = 180 : pos=[24.2,26.2], ac1=[21.4,26.2], ac2=[18.6,26.2], neg=[15.8,26.2])
  const br = b.bridge('BR1', 20, 29, 180, { label: 'MB6S', glow: flow * 0.25 });

  // L (face dessus) : J1.p1 -> R1 -> BR1.ac1
  b.net({
    paths: [
      [j1.p1, [6, 20], r1.p1],
      [r1.p2, [21.4, 20], br.ac1],
    ],
    v: 1,
    ac: true,
    flow,
  });
  // N (face dessus) : J1.p2 -> BR1.ac2 (sans toucher br.neg qui descend en face dessous)
  b.net({
    paths: [[j1.p2, [18.6, 34.54], br.ac2]],
    v: 0.25,
    ac: true,
    flow,
  });

  // Condensateurs HV + puce PSR
  const c1 = b.cap('C1', 33, 30, 90, p.c1, 400, { charge: clamp(v.vDcAvg / 340, 0, 1), alarm: c1Dry, heat: c1Dry ? 0.5 : 0 });
  if (c1Dry) b.text(33, 18, L('SEC!', 'جاف!', 'DRY!'), 2, 'middle', '#f87171');
  const cAux = b.cap('CAUX', 27, 43, 90, 4.7e-6, 50, { charge: 0.65 });
  const u1 = b.soic8('U1', 41, 44, 'PSR');

  // Transformateur ferrite EE13
  const t1 = b.transformer('T1', 58, 32, 'EE13', { color: '#ef4444', amount: isOn ? 0.45 : 0.2 });
  // Condensateur de sécurité CY1 bleu
  const cy1 = b.cap('CY1', 58, 52, 0, 1e-9, 400, { charge: 0.35 });

  // Rail HV +310 V (face dessus) : BR1.pos -> C1 -> T1.p1
  b.net({
    paths: [
      [br.pos, [br.pos[0], RAIL], [49, RAIL], t1.p1],
      [c1.p1, [c1.p1[0], RAIL]],
    ],
    v: clamp(v.vDcAvg / 340, 0.3, 0.98),
    flow: isOn ? flow : flow * 0.3,
  });

  // Drain U1 -> T1.p2
  b.net({
    paths: [[u1[8], [39.095, 37], t1.p2]],
    v: isOn ? 0.1 : 0.95,
    flow: isOn ? flow : 0,
  });

  // Masse HV (face dessous) : BR1.neg -> C1 -> C_aux -> U1 -> CY1
  b.net({
    paths: [],
    v: 0,
    flow,
    rev: true,
    bottom: [
      [br.neg, [br.neg[0], GND], [55.5, GND], cy1.p1],
      [c1.p2, [c1.p2[0], GND]],
      [cAux.p2, [cAux.p2[0], GND]],
      [u1[1], [u1[1][0], GND]],
    ],
  });
  b.net({ paths: [], v: 0.2, flow: 0.1, bottom: [[cAux.p1, [33, 42], u1[4]]] });

  // Secondaire basse tension (D3, R6, C2, J2)
  const d3 = b.diode('D3', 74, 27, 0, {
    label: 'SS34',
    glow: d3Open ? { color: '#ef4444', amount: 0.8 } : !isOn ? { color: '#38bdf8', amount: 0.6 } : undefined,
  });
  if (d3Open) b.text(74, 22, '✕', 2.8, 'middle', '#f87171');
  const r6 = b.res('R6', 79, 38, 90, '152');
  if (r6Open) b.text(79, 43.5, '✕', 2.3, 'middle', '#f87171');
  const c2 = b.cap('C2', 86, 38, 90, 470e-6, 10, { charge: d3Open ? 0 : 0.7 });
  const j2 = b.terminal('J2', 94, 34, 90, '5 V DC', ['+', '−'], 'dc');

  b.net({ paths: [[t1.s1, d3.p1]], v: !isOn ? 0.5 : 0.05, flow: !isOn && !d3Open ? flow : 0 });
  b.net({
    paths: [
      [d3.p2, [94, 27], j2.p1],
      [r6.p1, [r6.p1[0], 27]],
      [c2.p1, [c2.p1[0], 27]],
    ],
    v: d3Open ? 0 : 0.55,
    flow: d3Open ? 0 : flow,
  });
  b.net({
    paths: [],
    v: 0,
    flow: d3Open ? 0 : flow,
    rev: true,
    bottom: [
      [t1.s2, [67, GND], [94, GND]],
      [cy1.p2, [cy1.p2[0], GND]],
      [r6.p2, [r6.p2[0], GND]],
      [c2.p2, [c2.p2[0], GND]],
      [j2.p2, [j2.p2[0], GND]],
    ],
  });

  // Repères 3D
  b.co(20, 29, 6, `BR1 · MB6S`, AMBER, -10, -56);
  b.co(33, 30, 14, `${Math.round(v.vDcAvg)} V DC`, c1Dry ? ROSE : AMBER, 0, -54);
  b.co(41, 44, 3, `U1 · ${(p.fSw / 1e3).toFixed(0)} kHz`, VIOLET, -14, 54);
  b.co(58, 32, 13, `T1 · EE13`, SKY, 0, -54);
  b.co(74, 27, 3, d3Open ? L('D3 coupée', 'D3 مقطوع', 'D3 open') : `D3 · ${v.iSecPk.toFixed(1)} A pk`, d3Open ? ROSE : SKY, 2, -52);
  b.co(94, 34, 7, `${v.vOut.toFixed(2)} V · ${Math.round(v.eta * 100)} %`, d3Open ? ROSE : EMERALD, -8, 54);

  return isOn
    ? L(
        `Phase ON : bus ${Math.round(v.vDcAvg)} V (pont AVANT transfo) charge le primaire de T1 à ${(p.fSw / 1e3).toFixed(0)} kHz.`,
        `طور ON: خط ${Math.round(v.vDcAvg)} V يشحن ملف T1 الابتدائي عند ${(p.fSw / 1e3).toFixed(0)} kHz.`,
        `ON phase: ${Math.round(v.vDcAvg)} V bus (bridge BEFORE transformer) charges T1's primary at ${(p.fSw / 1e3).toFixed(0)} kHz.`
      )
    : L(
        `Phase OFF (flyback) : D3 conduit et transfère l’énergie dans C2 (${v.vOut.toFixed(2)} V, η = ${Math.round(v.eta * 100)} %).`,
        `طور OFF: يوصل D3 لنقل الطاقة إلى C2 (${v.vOut.toFixed(2)} V).`,
        `OFF phase (flyback): D3 conducts and dumps energy into C2 (${v.vOut.toFixed(2)} V, ${Math.round(v.eta * 100)}% eff.).`
      );
}

const BTN = 'px-2 py-1 rounded-md text-[11px] font-semibold border cursor-pointer';
const OFF = 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200';

export const MiniFlybackPcbView: React.FC<Props> = ({ params, sim, lang }) => {
  const [phase, setPhase] = useState<'on' | 'off'>('on');
  const [play, setPlay] = useState(true);
  useEffect(() => {
    if (!play) return;
    const id = window.setInterval(() => setPhase((p) => (p === 'on' ? 'off' : 'on')), 1150);
    return () => window.clearInterval(id);
  }, [play]);

  const marks = [
    { id: 'on' as const, t: { fr: 'Phase ON', ar: 'طور ON', en: 'ON phase' } },
    { id: 'off' as const, t: { fr: 'Phase OFF', ar: 'طور OFF', en: 'OFF phase' } },
  ];

  return (
    <div className="flex flex-col gap-2">
      <PcbFrame
        lang={lang}
        build={(b) => buildBoard(b, params, sim, phase, lang)}
        umax="400 V DC"
        tag="MINI-FLY-5W · PSR · rev A"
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
              onClick={() => (setPlay(false), setPhase(mk.id))}
              className={`${BTN} ${!play && phase === mk.id ? 'bg-emerald-600 border-emerald-600 text-white' : OFF}`}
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
