import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { BiText, Lang, tr } from '../../types';
import { fmtI, LiSimParams, LiSimReadout, LiState, liState, LI, MODE_TXT } from '../../utils/liionPhysics';
import { Cap, Ref, Term } from './SchParts';

// Schéma du chargeur (viewBox 760 × 300) : USB → câble → TP4056 → cellule → FS8205A → retour.
// Le lecteur parcourt les étapes de la charge (précharge, CC, CV, fin) ; « Instant observé » montre l'état réglé.

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

export interface LiPhase {
  soc: number;
  st: LiState;
  t: BiText;
}

/** Quatre instants représentatifs d'une charge complète, calculés avec les réglages du banc. */
export function liPhases(p: LiSimParams): LiPhase[] {
  const mk = (soc: number, t: BiText): LiPhase => ({ soc, st: liState(p, soc), t });
  return [
    mk(0, bi('Cellule à 2,7 V : précharge à C/10 tant que la tension reste sous 2,9 V.', 'خلية عند 2.7 V: شحن تمهيدي عند C/10 ما دام الجهد تحت 2.9 V.', 'Cell at 2.7 V: pre-charge at C/10 while the voltage stays below 2.9 V.')),
    mk(0.4, bi('Cellule à 40 % : la boucle de courant tient la consigne R_PROG.', 'خلية عند 40 %: تحافظ حلقة التيار على القيمة المضبوطة بـ R_PROG.', 'Cell at 40 %: the current loop holds the R_PROG setpoint.')),
    mk(0.97, bi('Cellule à 97 % : la broche BAT est tenue à 4,20 V, le courant décroît.', 'خلية عند 97 %: الطرف BAT مثبّت عند 4.20 V والتيار يتناقص.', 'Cell at 97 %: the BAT pin is held at 4.20 V, the current falls.')),
    mk(1, bi('Cellule pleine : courant sous C/10, U1 coupe et allume la LED verte.', 'خلية ممتلئة: التيار تحت C/10، يقطع U1 ويضيء المصباح الأخضر.', 'Cell full: current below C/10, U1 shuts off and lights the green LED.')),
  ];
}

type Seg = 'usb' | 'in' | 'bat' | 'ret';
const SEG: Record<Seg, string> = {
  usb: 'M60 128 V60 H150',
  in: 'M200 60 H260',
  bat: 'M400 60 H600 V108',
  ret: 'M600 192 V250 H60 V172',
};
const STROKE = 'stroke-stone-500 dark:stroke-stone-400';
const TXT = 'fill-stone-800 dark:fill-stone-100';

const Nmos: React.FC<{ x: number; y: number; label: string; on: boolean }> = ({ x, y, label, on }) => (
  <g>
    <rect x={x - 18} y={y - 14} width={36} height={28} rx={4} className={on ? 'fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/50' : 'fill-rose-50 stroke-rose-500 dark:fill-rose-950/50'} strokeWidth={1.5} />
    <line x1={x - 8} y1={y - 8} x2={x + 8} y2={y - 8} className="stroke-stone-700 dark:stroke-stone-200" strokeWidth={2} strokeDasharray={on ? undefined : '4 3'} />
    <line x1={x - 8} y1={y - 3} x2={x + 8} y2={y - 3} className="stroke-stone-700 dark:stroke-stone-200" strokeWidth={2} />
    <text x={x} y={y + 10} textAnchor="middle" className={`${TXT} text-[9px] font-bold`}>
      {label}
    </text>
  </g>
);

const Led: React.FC<{ x: number; y: number; on: boolean; color: string; label: string; left?: boolean }> = ({ x, y, on, color, label, left }) => (
  <g>
    {on && <circle cx={x} cy={y} r={13} fill={color} opacity={0.3} />}
    <polygon points={`${x - 7},${y - 6} ${x + 7},${y - 6} ${x},${y + 6}`} fill={on ? color : 'none'} stroke={color} strokeWidth={1.6} />
    <line x1={x - 7} y1={y + 6} x2={x + 7} y2={y + 6} stroke={color} strokeWidth={1.6} />
    <text x={left ? x - 12 : x + 12} y={y + 3} textAnchor={left ? 'end' : 'start'} className={`${TXT} text-[9px] font-bold`}>
      {label}
    </text>
  </g>
);

interface Props {
  params: LiSimParams;
  sim: LiSimReadout;
  lang: Lang;
}

export const LiionSchematic: React.FC<Props> = ({ params, sim, lang }) => {
  const phases = liPhases(params);
  const [phase, setPhase] = useState(-1);
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (!play) return;
    const id = window.setInterval(() => setPhase((k) => (k < 0 ? 0 : (k + 1) % phases.length)), 1800);
    return () => window.clearInterval(id);
  }, [play, phases.length]);
  const st = phase < 0 ? sim.st : phases[phase].st;
  const on = st.i > 0;
  const w = 2 + 3 * Math.min(1, st.i / Math.max(0.2, sim.icc));
  const chrg = st.mode === 'pre' || st.mode === 'cc' || st.mode === 'cv';
  const stdby = st.mode === 'done';
  const ocOn = st.mode !== 'ovp';
  const fmtV = (v: number) => `${v.toFixed(2)} V`;
  const BTN = 'px-2 py-1 rounded-md text-[11px] font-semibold border cursor-pointer';
  const OFF = 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200';
  return (
    <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-3" dir="ltr">
      <style>{`@keyframes liflow{to{stroke-dashoffset:-20}} .li-live{stroke-dasharray:7 5;animation:liflow .7s linear infinite}`}</style>
      <svg viewBox="0 0 760 300" className="w-full h-auto" role="img" aria-label={tr(lang, 'Schéma du chargeur Li-ion', 'مخطط شاحن Li-ion', 'Li-ion charger schematic')}>
        {(Object.keys(SEG) as Seg[]).map((s) => (
          <g key={s}>
            <path d={SEG[s]} fill="none" className={STROKE} strokeWidth={1.6} />
            {on && <path d={SEG[s]} fill="none" className="stroke-orange-500 li-live" strokeWidth={w} />}
          </g>
        ))}
        {/* source USB */}
        <circle cx={60} cy={150} r={22} className="fill-white stroke-stone-600 dark:fill-stone-900 dark:stroke-stone-300" strokeWidth={1.6} />
        <text x={60} y={146} textAnchor="middle" className="fill-rose-600 text-[13px] font-bold">+</text>
        <text x={60} y={164} textAnchor="middle" className={`${TXT} text-[11px] font-bold`}>{params.vusb} V</text>
        <text x={60} y={196} textAnchor="middle" className={`${TXT} text-[10px]`}>USB</text>
        <Term x={100} y={60} />
        <Term x={100} y={250} />
        <Ref x={100} y={50} t="J1" a="middle" />
        <Cap x={245} y1={60} y2={250} />
        <Ref x={234} y={148} t="C1" a="end" />
        <Cap x={566} y1={60} y2={250} />
        <Ref x={556} y={148} t="C2" a="end" />
        <Term x={600} y={86} />
        <Term x={600} y={222} />
        <Ref x={612} y={89} t="J2" />
        {/* câble */}
        <rect x={150} y={52} width={50} height={16} rx={3} className={params.fault === 'cable' ? 'fill-rose-100 stroke-rose-500 dark:fill-rose-950' : 'fill-white stroke-stone-500 dark:fill-stone-900'} strokeWidth={1.4} />
        <text x={175} y={44} textAnchor="middle" className={`${TXT} text-[10px]`}>R_câble {params.fault === 'cable' ? LI.rCableBad : LI.rCable} Ω</text>
        {/* U1 */}
        <rect x={260} y={40} width={140} height={110} rx={8} className="fill-stone-100 stroke-stone-600 dark:fill-stone-800 dark:stroke-stone-300" strokeWidth={1.6} />
        <text x={330} y={92} textAnchor="middle" className={`${TXT} text-[13px] font-bold`}>U1 TP4056</text>
        <text x={330} y={108} textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 text-[10px]">
          {MODE_TXT[st.mode][lang]}
        </text>
        <text x={266} y={56} className={`${TXT} text-[9px]`}>VCC</text>
        <text x={394} y={56} textAnchor="end" className={`${TXT} text-[9px]`}>BAT</text>
        <text x={300} y={146} textAnchor="middle" className={`${TXT} text-[9px]`}>PROG</text>
        <text x={360} y={146} textAnchor="middle" className={`${TXT} text-[9px]`}>TEMP</text>
        <text x={330} y={132} textAnchor="middle" className={`${st.tj >= LI.tReg - 0.5 ? 'fill-rose-600' : 'fill-orange-600'} text-[10px] font-bold`}>
          T_j {st.tj.toFixed(0)} °C · {(st.pPass * 1000).toFixed(0)} mW
        </text>
        {/* LED */}
        <line x1={300} y1={40} x2={300} y2={22} className={STROKE} strokeWidth={1.4} />
        <line x1={350} y1={40} x2={350} y2={22} className={STROKE} strokeWidth={1.4} />
        <Led x={300} y={18} on={chrg} color="#ef4444" label="D1 CHRG" left />
        <Led x={350} y={18} on={stdby} color="#22c55e" label="D2 STDBY" />
        <rect x={297} y={27} width={6} height={10} rx={1} className="fill-white stroke-stone-600 dark:fill-stone-900" strokeWidth={1} />
        <rect x={347} y={27} width={6} height={10} rx={1} className="fill-white stroke-stone-600 dark:fill-stone-900" strokeWidth={1} />
        <Ref x={307} y={35} t="R1" />
        <Ref x={357} y={35} t="R2" />
        {/* R_PROG */}
        <path d="M300 150 V180 M300 220 V250" fill="none" className={STROKE} strokeWidth={1.4} />
        <rect x={292} y={180} width={16} height={40} rx={3} className="fill-white stroke-stone-500 dark:fill-stone-900" strokeWidth={1.4} />
        <text x={314} y={204} className={`${TXT} text-[10px]`}>R_PROG {params.rprog >= 1000 ? `${+(params.rprog / 1000).toPrecision(3)} kΩ` : `${params.rprog} Ω`}</text>
        {/* CTN */}
        <path d="M360 150 V170 H520" fill="none" className={STROKE} strokeWidth={1.4} />
        <rect x={520} y={162} width={30} height={16} rx={3} className={params.tamb < LI.tCold || params.tamb > LI.tHot ? 'fill-sky-100 stroke-sky-500 dark:fill-sky-950' : 'fill-white stroke-stone-500 dark:fill-stone-900'} strokeWidth={1.4} />
        <text x={535} y={194} textAnchor="middle" className={`${TXT} text-[9px]`}><tspan className="fill-sky-700 dark:fill-sky-300 font-bold">RT1</tspan> {params.tamb} °C</text>
        {/* cellule */}
        <rect x={576} y={108} width={48} height={84} rx={6} className="fill-sky-50 stroke-sky-600 dark:fill-sky-950/50" strokeWidth={1.6} />
        <rect x={580} y={192 - 80 * Math.min(1, phase < 0 ? params.soc : phases[phase].soc)} width={40} height={80 * Math.min(1, phase < 0 ? params.soc : phases[phase].soc)} className="fill-emerald-400/60" />
        <text x={600} y={124} textAnchor="middle" className="fill-rose-600 text-[12px] font-bold">+</text>
        <text x={634} y={140} className={`${TXT} text-[10px] font-bold`}>Li-ion</text>
        <text x={634} y={154} className={`${TXT} text-[10px]`}>{params.cap} mAh</text>
        <text x={634} y={168} className="fill-sky-700 dark:fill-sky-300 text-[10px] font-bold">{fmtV(st.vcell)}</text>
        {/* protection */}
        <Nmos x={540} y={250} label="Q_c" on={ocOn} />
        <Nmos x={480} y={250} label="Q_d" on />
        <rect x={470} y={204} width={80} height={24} rx={4} className={st.mode === 'ovp' ? 'fill-rose-100 stroke-rose-500 dark:fill-rose-950' : 'fill-white stroke-stone-500 dark:fill-stone-900'} strokeWidth={1.4} />
        <text x={510} y={220} textAnchor="middle" className={`${TXT} text-[10px] font-bold`}><tspan className="fill-sky-700 dark:fill-sky-300">U2</tspan> DW01A</text>
        <text x={510} y={292} textAnchor="middle" className={`${TXT} text-[8px]`}><tspan className="fill-sky-700 dark:fill-sky-300 font-bold">U3</tspan> 8205A (Q_d + Q_c)</text>
        <path d="M490 228 V236 M530 228 V236" fill="none" className={STROKE} strokeWidth={1.2} strokeDasharray="3 2" />
        {/* lectures */}
        <text x={218} y={80} textAnchor="middle" className="fill-rose-600 text-[10px] font-bold">{fmtV(st.vin)}</text>
        <text x={470} y={52} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-bold">
          {fmtV(st.vbat)} · {fmtI(st.i)}
        </text>
      </svg>
      <div className="flex flex-wrap items-center gap-1.5 mt-1">
        <button
          type="button"
          onClick={() => (setPlay((x) => !x), phase < 0 && setPhase(0))}
          className="p-1.5 rounded-md border border-stone-300 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-800 cursor-pointer"
          title={play ? tr(lang, 'Pause', 'إيقاف مؤقت', 'Pause') : tr(lang, 'Lecture', 'تشغيل', 'Play')}
        >
          {play ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        </button>
        {phases.map((ph, i) => (
          <button key={i} type="button" onClick={() => (setPlay(false), setPhase(i))} className={`${BTN} ${i === phase ? 'bg-orange-500 border-orange-500 text-white' : OFF}`}>
            {MODE_TXT[ph.st.mode][lang]} · {Math.round(ph.soc * 100)} %
          </button>
        ))}
        <button type="button" onClick={() => (setPlay(false), setPhase(-1))} className={`${BTN} ${phase < 0 ? 'bg-violet-600 border-violet-600 text-white' : OFF}`}>
          {tr(lang, 'Instant observé', 'اللحظة المرصودة', 'Observed instant')}
        </button>
      </div>
      <p className="mt-1.5 text-xs text-stone-700 dark:text-stone-200" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        {phase >= 0 && !['cold', 'hot', 'ovp'].includes(phases[phase].st.mode) ? phases[phase].t[lang] : sim.status[lang]}
      </p>
    </div>
  );
};
