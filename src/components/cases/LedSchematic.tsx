import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { BiText, Lang, tr } from '../../types';
import { fmtA, fmtHz, LD, LdSimParams, LdSimReadout } from '../../utils/ledPhysics';
import { Header, Ref, Term } from './SchParts';

// Schéma du driver LED (viewBox 760 × 300) : V_IN → R_S → trois LED → L1 → nœud SW → MOSFET interne de U1 → masse ;
// D4 (Schottky) ramène le courant du nœud SW vers V_IN pendant la roue libre. Le comparateur de U1 lit la tension
// sur R_S (seuils 85 / 115 mV). Mini-oscillogramme du courant d'inductance en bas à gauche.

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });
const STROKE = 'stroke-stone-500 dark:stroke-stone-400';
const INK = 'stroke-stone-700 dark:stroke-stone-200';
const TXT = 'fill-stone-800 dark:fill-stone-100';
const SUB = 'fill-stone-500 dark:fill-stone-400';

interface Props {
  params: LdSimParams;
  sim: LdSimReadout;
  lang: Lang;
}

const Led: React.FC<{ x: number; y: number; glow: number; bad?: boolean }> = ({ x, y, glow, bad }) => (
  <g>
    {glow > 0.02 && <circle cx={x} cy={y} r={16} fill="#fde047" opacity={0.15 + 0.5 * glow} />}
    <path d={`M${x - 8} ${y - 9} L${x + 8} ${y} L${x - 8} ${y + 9} Z`} className={bad ? 'fill-rose-100 stroke-rose-500' : 'fill-white stroke-stone-700 dark:fill-stone-900 dark:stroke-stone-200'} strokeWidth={1.6} />
    <line x1={x + 8} y1={y - 9} x2={x + 8} y2={y + 9} className={bad ? 'stroke-rose-500' : INK} strokeWidth={2} />
    <path d={`M${x + 2} ${y - 12} l5 -7 M${x + 7} ${y - 11} l5 -7`} className="stroke-amber-500" strokeWidth={1.2} opacity={glow > 0.02 ? 1 : 0.3} />
    {bad && <line x1={x - 12} y1={y + 13} x2={x + 12} y2={y + 13} className="stroke-rose-500" strokeWidth={2} />}
  </g>
);

export const LedSchematic: React.FC<Props> = ({ params, sim, lang }) => {
  const [swOn, setSwOn] = useState(true);
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (!play) return;
    const id = window.setInterval(() => setSwOn((x) => !x), 600);
    return () => window.clearInterval(id);
  }, [play]);
  const v = sim.v;
  const reg = sim.mode === 'reg';
  const live = sim.mode !== 'off';
  const on = live && (sim.mode === 'dropout' || swOn);
  const fw = live && !on;
  const duty = params.dimMode === 'pwm' ? params.dim : 1;
  const glow = live ? Math.min(1, (v.lm / LD.phi0) * (0.4 + 0.6 * duty)) : 0;
  const sat = v.iPk > (params.fault === 'l-sat' ? LD.isatBad : LD.isat);
  // mini-oscillogramme
  const zt = sim.wave.zt;
  const zi = sim.wave.zi;
  const tMax = zt.length ? zt[zt.length - 1] : 1;
  const iMax = Math.max(0.05, v.iHi * 1.3, v.iPk * 1.05);
  const px = (t: number) => 186 + (228 * t) / tMax;
  const py = (i: number) => 180 - (40 * i) / iMax;
  const path = reg ? zt.map((t, k) => `${k ? 'L' : 'M'}${px(t).toFixed(1)} ${py(zi[k]).toFixed(1)}`).join(' ') : `M186 ${py(v.iOn)} H414`;
  const marks = [
    { on: true, t: bi('MOSFET fermé', 'MOSFET مغلق', 'MOSFET on'), d: bi('Le MOSFET de U1 relie L1 à la masse : V_IN − V_LED s’applique à L1 et le courant monte jusqu’au seuil haut (115 mV sur R_S).', 'يصل MOSFET في U1 الوشيعة L1 بالأرضي: يُطبَّق V_IN − V_LED على L1 ويصعد التيار حتى العتبة العليا (115 mV على R_S).', 'U1’s MOSFET ties L1 to ground: V_IN − V_LED is applied across L1 and current rises to the high threshold (115 mV on R_S).') },
    { on: false, t: bi('Roue libre (D4)', 'عجلة حرّة (D4)', 'Freewheel (D4)'), d: bi('Le MOSFET s’ouvre : L1 pousse son courant à travers D4, retour vers V_IN, R_S et les LED. Le courant descend jusqu’au seuil bas (85 mV).', 'ينفتح MOSFET: تدفع L1 تيارها عبر D4 عائداً نحو V_IN وR_S والصمامات. ينزل التيار حتى العتبة الدنيا (85 mV).', 'The MOSFET opens: L1 pushes its current through D4, back to V_IN, R_S and the LEDs. Current falls to the low threshold (85 mV).') },
  ];
  const BTN = 'px-2 py-1 rounded-md text-[11px] font-semibold border cursor-pointer';
  const OFF = 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200';
  const mk = marks.find((m) => m.on === swOn);
  const ledX = [270, 340, 410];
  return (
    <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-3" dir="ltr">
      <style>{`@keyframes ldflow{to{stroke-dashoffset:-20}} .ld-live{stroke-dasharray:7 5;animation:ldflow .7s linear infinite}`}</style>
      <svg viewBox="0 0 760 300" className="w-full h-auto" role="img" aria-label={tr(lang, 'Schéma du driver LED', 'مخطط مشغّل LED', 'LED driver schematic')}>
        {/* fils */}
        <path d="M60 60 V40 H170 M210 40 H262 M278 40 H332 M348 40 H402 M418 40 H470 M530 40 H560 V150 M60 100 V250 H640 M110 40 V112 M110 128 V250 M560 110 H620 V96 M620 72 V20 H140 V40 M560 190 V250" fill="none" className={STROKE} strokeWidth={1.8} />
        {/* chemins du courant */}
        {on && <path d="M60 60 V40 H530 M560 40 V190 V250" fill="none" className="stroke-orange-500 ld-live" strokeWidth={2.6} />}
        {fw && <path d="M560 40 V110 H620 V20 H140 V40 H530" fill="none" className="stroke-sky-500 ld-live" strokeWidth={2.6} />}
        {/* source */}
        <circle cx={60} cy={80} r={20} className="fill-white stroke-stone-600 dark:fill-stone-900 dark:stroke-stone-300" strokeWidth={1.6} />
        <text x={60} y={77} textAnchor="middle" className={`${TXT} text-[10px] font-bold`}>+</text>
        <text x={60} y={92} textAnchor="middle" className={`${TXT} text-[10px] font-bold`}>−</text>
        <text x={32} y={122} textAnchor="middle" className="fill-sky-600 text-[10px] font-bold">{params.vin.toFixed(1)} V</text>
        <Term x={60} y={52} />
        <Term x={60} y={160} />
        <Ref x={48} y={55} t="J1" a="end" />
        {/* C1 */}
        <line x1={98} y1={112} x2={122} y2={112} className={INK} strokeWidth={2.4} />
        <path d="M98 128 Q110 121 122 128" fill="none" className={INK} strokeWidth={2.4} />
        <Ref x={126} y={118} t="C1" />
        <text x={126} y={129} className={`${SUB} text-[8px]`}>100 µF</text>
        {/* R_S */}
        <rect x={170} y={33} width={40} height={14} rx={2} className={params.fault === 'rs-low' ? 'fill-rose-50 stroke-rose-500' : 'fill-white stroke-stone-600 dark:fill-stone-900'} strokeWidth={1.4} />
        <text x={190} y={64} textAnchor="middle" className={`${params.fault === 'rs-low' ? 'fill-rose-600' : TXT} text-[9px] font-bold`}><tspan className="fill-sky-700 dark:fill-sky-300">RS</tspan> {v.rsEff} Ω</text>
        <text x={190} y={76} textAnchor="middle" className="fill-amber-600 text-[8px] font-bold">{live ? `${(v.iOn * v.rsEff * 1e3).toFixed(0)} mV` : '0 mV'}</text>
        {/* LED */}
        {ledX.map((x, j) => (
          <Led key={j} x={x} y={40} glow={params.fault === 'led-short' && j === 1 ? 0 : glow} bad={params.fault === 'led-short' && j === 1} />
        ))}
        {ledX.map((x, j) => (
          <Ref key={`r${j}`} x={x} y={66} t={`D${j + 1}`} a="middle" bad={params.fault === 'led-short' && j === 1} />
        ))}
        {params.fault === 'led-short' && <path d="M326 56 H354" className="stroke-rose-500" strokeWidth={2} />}
        <text x={340} y={78} textAnchor="middle" className="fill-orange-600 text-[10px] font-bold">{live ? `${fmtA(v.iAvg)} · ${v.vLed.toFixed(2)} V` : '0 A'}</text>
        <text x={340} y={91} textAnchor="middle" className={`${v.tj > LD.tjMax ? 'fill-rose-600' : SUB} text-[8px]`}>T_j {v.tj.toFixed(0)} °C · {v.flux.toFixed(0)} lm</text>
        {/* L1 */}
        <path d="M470 40 q7.5 -14 15 0 q7.5 -14 15 0 q7.5 -14 15 0 q7.5 -14 15 0" fill="none" className={sat ? 'stroke-rose-500' : INK} strokeWidth={2} />
        <text x={500} y={18} textAnchor="middle" className={`${sat ? 'fill-rose-600' : TXT} text-[9px] font-bold`}><tspan className="fill-sky-700 dark:fill-sky-300">L1</tspan> · {(params.l * 1e6).toFixed(0)} µH{sat ? ' · SAT' : ''}</text>
        <text x={500} y={62} textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[8px] font-bold">{reg ? `${fmtA(v.iVal)} … ${fmtA(v.iPk)}` : fmtA(v.iOn)}</text>
        <circle cx={560} cy={110} r={3} className="fill-stone-600 dark:fill-stone-300" />
        <text x={548} y={106} textAnchor="end" className={`${SUB} text-[8px] font-bold`}>SW</text>
        {/* D4 */}
        <path d="M611 96 L629 96 L620 80 Z" className={fw ? 'fill-sky-500' : 'fill-stone-500 dark:fill-stone-400'} />
        <line x1={611} y1={78} x2={629} y2={78} className={fw ? 'stroke-sky-500' : INK} strokeWidth={2} />
        <path d="M620 78 V72" className={STROKE} strokeWidth={1.8} />
        <text x={634} y={92} className={`${TXT} text-[9px] font-bold`}><tspan className="fill-sky-700 dark:fill-sky-300">D4</tspan> SS34</text>
        {/* U1 */}
        <rect x={470} y={130} width={210} height={90} rx={5} className="fill-violet-50/50 stroke-violet-500 dark:fill-violet-950/30" strokeWidth={1.3} strokeDasharray="5 3" />
        <text x={676} y={144} textAnchor="end" className="fill-violet-700 dark:fill-violet-300 text-[9px] font-bold"><tspan className="fill-sky-700 dark:fill-sky-300">U1</tspan> · {tr(lang, 'régulateur à hystérésis', 'منظّم بالتخلّف', 'hysteretic regulator')}</text>
        {on && <circle cx={560} cy={170} r={17} fill="#f97316" opacity={0.3} />}
        <rect x={548} y={155} width={24} height={30} rx={3} className="fill-stone-100 stroke-stone-600 dark:fill-stone-800 dark:stroke-stone-300" strokeWidth={1.4} />
        <line x1={556} y1={161} x2={556} y2={179} className={INK} strokeWidth={1.6} />
        <line x1={560} y1={161} x2={560} y2={179} className={INK} strokeWidth={1.6} strokeDasharray="4 2" />
        <text x={576} y={196} className={`${TXT} text-[8px] font-bold`}>0,6 Ω</text>
        <path d="M498 150 L498 190 L528 170 Z" className="fill-white stroke-violet-600 dark:fill-stone-900" strokeWidth={1.4} />
        <text x={506} y={173} className="fill-violet-700 dark:fill-violet-300 text-[9px] font-bold">±</text>
        <path d="M528 170 H548" className="stroke-violet-500" strokeWidth={1.2} />
        <text x={480} y={208} className="fill-violet-700 dark:fill-violet-300 text-[8px]">{`${(v.iLo * v.rsEff * 1e3).toFixed(0)} / ${(v.iHi * v.rsEff * 1e3).toFixed(0)} mV`}</text>
        <text x={600} y={208} className="fill-violet-700 dark:fill-violet-300 text-[8px]">{reg ? `${fmtHz(v.f)} · D ${(v.d * 100).toFixed(0)} %` : sim.mode === 'dropout' ? 'D 100 %' : 'OFF'}</text>
        <path d="M212 47 V100 H460 V160 H498 M168 47 V114 H452 V180 H498" fill="none" className="stroke-violet-500" strokeWidth={1} strokeDasharray="3 2" />
        {/* DIM */}
        <path d="M380 200 H470 M322 200 H300" className="stroke-violet-500" strokeWidth={1.2} />
        <Header x={294} y={194} n={2} pitch={12} />
        <Ref x={284} y={203} t="J3" a="end" />
        <rect x={322} y={190} width={58} height={20} rx={3} className="fill-white stroke-violet-500 dark:fill-stone-900" strokeWidth={1.2} />
        <text x={351} y={204} textAnchor="middle" className="fill-violet-700 dark:fill-violet-300 text-[9px] font-bold">
          DIM {(params.dim * 100).toFixed(0)} %
        </text>
        <text x={351} y={224} textAnchor="middle" className={`${SUB} text-[8px]`}>
          {params.dimMode === 'pwm' ? `PWM ${LD.fDim} Hz` : tr(lang, 'analogique', 'تناظري', 'analog')}
        </text>
        {/* mini-oscillogramme */}
        <rect x={180} y={124} width={240} height={62} rx={4} className="fill-stone-50 stroke-stone-300 dark:fill-stone-900 dark:stroke-stone-700" strokeWidth={1} />
        {live && <line x1={186} y1={py(v.iHi)} x2={414} y2={py(v.iHi)} stroke="#f43f5e" strokeWidth={0.8} strokeDasharray="3 2" />}
        {live && <line x1={186} y1={py(v.iLo)} x2={414} y2={py(v.iLo)} stroke="#10b981" strokeWidth={0.8} strokeDasharray="3 2" />}
        {live && <path d={path} fill="none" stroke="#0ea5e9" strokeWidth={1.4} />}
        <text x={186} y={134} className={`${SUB} text-[8px]`}>i_L</text>
        <text x={414} y={134} textAnchor="end" className="fill-sky-600 text-[8px] font-bold">{live ? fmtA(v.iOn) : '—'}</text>
      </svg>
      <div className="mt-2 flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => setPlay((x) => !x)}
          className="p-1.5 rounded-md border border-stone-300 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-800 cursor-pointer"
          title={play ? tr(lang, 'Pause', 'إيقاف مؤقت', 'Pause') : tr(lang, 'Lecture', 'تشغيل', 'Play')}
        >
          {play ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        </button>
        {marks.map((m, j) => (
          <button key={j} type="button" onClick={() => (setPlay(false), setSwOn(m.on))} className={`${BTN} ${!play && swOn === m.on ? 'bg-fuchsia-600 border-fuchsia-600 text-white' : OFF}`}>
            {m.t[lang]}
          </button>
        ))}
      </div>
      <p className="mt-1.5 text-xs text-stone-700 dark:text-stone-200" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        {reg && mk && !play ? mk.d[lang] : sim.status[lang]}
      </p>
    </div>
  );
};
