import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { BiText, Lang, tr } from '../../types';
import { DM, DmSimParams, DmSimReadout, fmtA, fmtDeg } from '../../utils/dimmerPhysics';
import { Cap, Ref, Term } from './SchParts';

// Schéma du gradateur (viewBox 760 × 300) : secteur → self L1 → charge → triac → retour,
// réseau P1 + R1 / C1 / R2 / C2 / DIAC aux bornes du triac, snubber R_s + C_s en parallèle.
// Le lecteur parcourt une période du secteur.

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });
const STROKE = 'stroke-stone-500 dark:stroke-stone-400';
const TXT = 'fill-stone-800 dark:fill-stone-100';
const SUB = 'fill-stone-500 dark:fill-stone-400';

const ResH: React.FC<{ x: number; y: number; w: number; label: string; bad?: boolean; below?: boolean }> = ({ x, y, w, label, bad, below }) => (
  <g>
    <rect x={x} y={y - 6} width={w} height={12} rx={2} className={bad ? 'fill-rose-50 stroke-rose-500 dark:fill-rose-950/50' : 'fill-white stroke-stone-500 dark:fill-stone-900 dark:stroke-stone-400'} strokeWidth={1.4} />
    <text x={x + w / 2} y={below ? y + 19 : y - 10} textAnchor="middle" className={`${bad ? 'fill-rose-600 dark:fill-rose-400' : TXT} text-[9px]`}>
      {label}
    </text>
  </g>
);

const CapV: React.FC<{ x: number; y: number; label: string; bad?: boolean; left?: boolean }> = ({ x, y, label, bad, left }) => (
  <g>
    <rect x={x - 10} y={y - 5} width={20} height={10} className="fill-white dark:fill-stone-900" />
    <line x1={x - 10} y1={y - 3} x2={x + 10} y2={y - 3} className={bad ? 'stroke-rose-500' : 'stroke-stone-700 dark:stroke-stone-200'} strokeWidth={2.2} />
    <line x1={x - 10} y1={y + 3} x2={x + 10} y2={y + 3} className={bad ? 'stroke-rose-500' : 'stroke-stone-700 dark:stroke-stone-200'} strokeWidth={2.2} />
    <text x={left ? x - 14 : x + 14} y={y + 3} textAnchor={left ? 'end' : 'start'} className={`${bad ? 'fill-rose-600 dark:fill-rose-400' : TXT} text-[9px]`}>
      {label}
    </text>
  </g>
);

interface Props {
  params: DmSimParams;
  sim: DmSimReadout;
  lang: Lang;
}

export const DimmerSchematic: React.FC<Props> = ({ params, sim, lang }) => {
  const w = sim.wave;
  const n = Math.floor(w.t.length / 2);
  const a = sim.v.alpha ?? Math.PI / 4;
  const idx = (th: number) => Math.round((th / (2 * Math.PI)) * n) % n;
  const marks = [
    { k: idx(Math.max(0.05, a / 2)), t: bi('Triac bloqué', 'الترياك محجوب', 'Triac off'), d: bi('Le triac est bloqué : il supporte la tension du secteur, le réseau RC charge C1 puis C2.', 'الترياك محجوب: يتحمّل جهد الشبكة وتشحن شبكة RC المكثّف C1 ثم C2.', 'The triac is off: it holds off the mains voltage, the RC network charges C1 then C2.') },
    { k: idx((a + Math.PI) / 2), t: bi('Conduction +', 'توصيل +', 'Conduction +'), d: bi('Après l’impulsion du DIAC, le triac conduit : la charge reçoit la fin de l’alternance positive.', 'بعد نبضة DIAC يوصل الترياك: يتلقّى الحمل نهاية نصف الموجة الموجب.', 'After the DIAC pulse, the triac conducts: the load receives the end of the positive half-cycle.') },
    { k: idx(Math.PI + (a + Math.PI) / 2), t: bi('Conduction −', 'توصيل −', 'Conduction −'), d: bi('Même chose dans l’alternance négative : le DIAC bascule à −32 V, le courant s’inverse.', 'الأمر نفسه في نصف الموجة السالب: ينقلب DIAC عند −32 V وينعكس التيار.', 'Same in the negative half-cycle: the DIAC breaks over at −32 V, the current reverses.') },
  ];
  const [k, setK] = useState(marks[1].k);
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (!play) return;
    const id = window.setInterval(() => setK((x) => (x + Math.max(1, Math.round(n / 80))) % n), 60);
    return () => window.clearInterval(id);
  }, [play, n]);
  const i = Math.min(k, w.t.length - 1);
  const cur = w.i[i] ?? 0;
  const ipk = Math.max(0.05, ...w.i.map(Math.abs));
  const on = Math.abs(cur) > 0.01 * ipk;
  const fan = params.load === 'fan';
  const fault = params.fault;
  const vt = w.vt[i] ?? 0;
  const vc = w.vc[i] ?? 0;
  const glow = Math.min(1, Math.abs(cur) / ipk);
  const loop = 'M45 128 V40 H620 V95 M620 205 V260 H45 V172';
  // mini oscillogramme
  const vmax = Math.max(...w.v.slice(0, n).map(Math.abs), 1);
  const px = (j: number) => 104 + (166 * j) / n;
  const py = (v: number) => 205 - (40 * v) / vmax;
  const path = (ys: number[]) => ys.slice(0, n).map((v, j) => `${j ? 'L' : 'M'}${px(j).toFixed(1)} ${py(v).toFixed(1)}`).join(' ');
  const BTN = 'px-2 py-1 rounded-md text-[11px] font-semibold border cursor-pointer';
  const OFF = 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200';
  const mk = marks.find((m) => m.k === k);
  return (
    <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-3" dir="ltr">
      <style>{`@keyframes dmflow{to{stroke-dashoffset:-20}} .dm-live{stroke-dasharray:7 5;animation:dmflow .7s linear infinite} .dm-rev{animation-direction:reverse}`}</style>
      <svg viewBox="0 0 760 300" className="w-full h-auto" role="img" aria-label={tr(lang, 'Schéma du gradateur à triac', 'مخطط مغيّر الإضاءة بالترياك', 'Triac dimmer schematic')}>
        {/* fils de puissance */}
        <path d={loop} fill="none" className={STROKE} strokeWidth={1.8} />
        <path d="M620 95 H700 V112 M700 138 V162 M700 178 V205 H620" fill="none" className={STROKE} strokeWidth={1.4} />
        {on && <path d={loop} fill="none" className={`${cur >= 0 ? 'stroke-orange-500' : 'stroke-sky-500'} dm-live ${cur < 0 ? 'dm-rev' : ''}`} strokeWidth={2 + 3 * glow} />}
        {/* réseau de déclenchement */}
        <path d="M620 95 H520 M440 95 H300 V160 M300 176 V260 M300 130 H340 M400 130 H440 V160 M440 176 V260 M440 130 H470 M530 130 H560 V172 H596" fill="none" className={STROKE} strokeWidth={1.3} />

        {/* source */}
        <circle cx={45} cy={150} r={22} className="fill-white stroke-stone-600 dark:fill-stone-900 dark:stroke-stone-300" strokeWidth={1.6} />
        <path d="M33 150 q6 -11 12 0 t12 0" fill="none" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth={1.6} />
        <text x={100} y={120} className={`${TXT} text-[11px] font-bold`}>{params.vrms} V~</text>
        <text x={100} y={134} className={`${SUB} text-[9px]`}>50 Hz</text>
        <text x={18} y={36} className={`${SUB} text-[9px]`}>L</text>
        <text x={18} y={274} className={`${SUB} text-[9px]`}>N</text>

        <Term x={70} y={40} />
        <Term x={70} y={260} />
        <Ref x={70} y={30} t="J1" a="middle" />
        <Cap x={84} y1={40} y2={260} />
        <Ref x={98} y={150} t="C_X2" />
        <Term x={352} y={40} />
        <Term x={428} y={40} />
        <Ref x={352} y={30} t="J2" a="middle" />
        <Ref x={390} y={72} t={fan ? 'M1' : 'LA1'} a="middle" />
        {/* self d'antiparasitage */}
        <path d="M100 40 q7 -12 14 0 q7 -12 14 0 q7 -12 14 0 q7 -12 14 0" fill="none" className="stroke-stone-700 dark:stroke-stone-200" strokeWidth={1.8} />
        <rect x={98} y={36} width={60} height={8} className="fill-white dark:fill-stone-900" opacity={0} />
        <Ref x={118} y={22} t="L1" a="middle" />
        <text x={136} y={22} textAnchor="middle" className={`${SUB} text-[8px]`}>1 mH</text>

        {/* charge */}
        <circle cx={390} cy={40} r={18} className={fan ? 'fill-white stroke-stone-600 dark:fill-stone-900 dark:stroke-stone-300' : 'fill-white stroke-stone-600 dark:fill-stone-900 dark:stroke-stone-300'} strokeWidth={1.6} />
        {!fan && <circle cx={390} cy={40} r={16} fill="#facc15" opacity={0.15 + 0.7 * glow * (sim.v.p / Math.max(1, sim.v.pFull))} />}
        {fan ? (
          <text x={390} y={45} textAnchor="middle" className={`${TXT} text-[14px] font-bold`}>M</text>
        ) : (
          <path d="M378 28 L402 52 M402 28 L378 52" className="stroke-stone-700 dark:stroke-stone-200" strokeWidth={1.6} />
        )}
        <text x={416} y={24} className={`${TXT} text-[10px] font-bold`}>
          {fan ? tr(lang, 'Ventilateur', 'مروحة', 'Fan') : tr(lang, 'Lampe', 'مصباح', 'Lamp')} {params.power} W
        </text>
        <text x={416} y={64} className="fill-orange-600 dark:fill-orange-400 text-[10px] font-bold">{(w.vl[i] ?? 0).toFixed(0)} V · {fmtA(cur)}</text>

        {/* triac */}
        <g>
          {on && <circle cx={620} cy={150} r={34} fill={fault === 'triac-short' || sim.mode === 'refire' ? '#ef4444' : '#f97316'} opacity={0.12 + 0.25 * glow} />}
          <rect x={596} y={110} width={48} height={80} rx={6} className={fault === 'triac-short' ? 'fill-rose-50 stroke-rose-500 dark:fill-rose-950/50' : 'fill-stone-100 stroke-stone-600 dark:fill-stone-800 dark:stroke-stone-300'} strokeWidth={1.6} />
          <polygon points="606,135 634,135 620,152" className="fill-stone-700 dark:fill-stone-200" />
          <polygon points="606,168 634,168 620,151" className="fill-stone-700 dark:fill-stone-200" />
          <line x1={604} y1={151} x2={636} y2={151} className="stroke-stone-700 dark:stroke-stone-200" strokeWidth={1.6} />
          {fault === 'triac-short' && <line x1={620} y1={112} x2={620} y2={188} stroke="#e11d48" strokeWidth={3} />}
          <line x1={620} y1={95} x2={620} y2={110} className={STROKE} strokeWidth={1.8} />
          <line x1={620} y1={190} x2={620} y2={205} className={STROKE} strokeWidth={1.8} />
          <text x={650} y={103} className={`${SUB} text-[8px]`}>MT2</text>
          <text x={650} y={204} className={`${SUB} text-[8px]`}>MT1</text>
          <text x={590} y={168} textAnchor="end" className={`${SUB} text-[8px]`}>G</text>
          <text x={620} y={226} textAnchor="middle" className={`${TXT} text-[10px] font-bold`}><tspan className="fill-sky-700 dark:fill-sky-300">Q1</tspan> · BTA16-600</text>
          <text x={560} y={222} textAnchor="end" className="fill-rose-600 dark:fill-rose-400 text-[10px] font-bold">v_T {vt.toFixed(vt > -10 && vt < 10 ? 1 : 0)} V</text>
        </g>

        {/* snubber */}
        <rect x={694} y={112} width={12} height={26} rx={2} className={fault === 'snub-open' ? 'fill-rose-50 stroke-rose-500 dark:fill-rose-950/50' : 'fill-white stroke-stone-500 dark:fill-stone-900 dark:stroke-stone-400'} strokeWidth={1.4} />
        {fault === 'snub-open' && <line x1={690} y1={130} x2={710} y2={120} stroke="#e11d48" strokeWidth={2.2} />}
        <text x={712} y={128} className={`${fault === 'snub-open' ? 'fill-rose-600 dark:fill-rose-400' : TXT} text-[9px]`}>R_s</text>
        <CapV x={700} y={170} label="C_s" />
        <text x={700} y={226} textAnchor="middle" className={`${SUB} text-[8px]`}>snubber</text>

        {/* réseau RC + DIAC */}
        <ResH x={440} y={95} w={80} label={`P1+R1 ${((DM.rFix + DM.rPot * params.pot) / 1e3).toFixed(0)} kΩ`} />
        <CapV x={300} y={168} label={fault === 'c-dry' ? 'C1 22 nF' : 'C1 100 nF'} bad={fault === 'c-dry'} />
        {params.net === 'double' ? (
          <>
            <ResH x={340} y={130} w={60} label="R2 10 kΩ" />
            <CapV x={440} y={168} label="C2 47 nF" />
          </>
        ) : (
          <path d="M340 130 H400" className={STROKE} strokeWidth={1.3} strokeDasharray="3 3" />
        )}
        <g>
          <polygon points="478,122 478,138 500,130" className="fill-none stroke-violet-600 dark:stroke-violet-400" strokeWidth={1.4} />
          <polygon points="522,122 522,138 500,130" className="fill-none stroke-violet-600 dark:stroke-violet-400" strokeWidth={1.4} />
          <line x1={500} y1={120} x2={500} y2={140} className="stroke-violet-600 dark:stroke-violet-400" strokeWidth={1.6} />
          <line x1={470} y1={130} x2={478} y2={130} className={STROKE} strokeWidth={1.3} />
          <line x1={522} y1={130} x2={530} y2={130} className={STROKE} strokeWidth={1.3} />
          <text x={500} y={114} textAnchor="middle" className="fill-violet-700 dark:fill-violet-300 text-[9px] font-bold"><tspan className="fill-sky-700 dark:fill-sky-300">D1</tspan> · DB3</text>
          {(w.gate.slice(Math.max(0, i - 3), i + 1).some((g) => g > 0)) && <circle cx={500} cy={130} r={14} fill="#a855f7" opacity={0.35} />}
        </g>
        <text x={452} y={200} className="fill-violet-700 dark:fill-violet-300 text-[10px] font-bold">v_C2 {vc.toFixed(1)} V</text>
        <text x={452} y={213} className={`${SUB} text-[9px]`}>α = {fmtDeg(sim.v.alpha)}</text>

        {/* mini oscillogramme */}
        <rect x={98} y={162} width={178} height={88} rx={6} className="fill-stone-950/90 stroke-stone-700" strokeWidth={1} />
        <line x1={104} y1={205} x2={270} y2={205} stroke="#94a3b8" strokeOpacity={0.5} strokeWidth={0.8} />
        <path d={path(w.v)} fill="none" stroke="#a8a29e" strokeWidth={1} strokeDasharray="3 2" />
        <path d={path(w.vl)} fill="none" stroke="#f97316" strokeWidth={1.6} />
        <line x1={px(i % n)} y1={164} x2={px(i % n)} y2={246} stroke="#a855f7" strokeWidth={1.2} />
        <text x={106} y={174} className="fill-stone-300 text-[9px]">v_charge</text>
      </svg>
      <div className="flex flex-wrap items-center gap-1.5 mt-1">
        <button
          type="button"
          onClick={() => setPlay((x) => !x)}
          className="p-1.5 rounded-md border border-stone-300 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-800 cursor-pointer"
          title={play ? tr(lang, 'Pause', 'إيقاف مؤقت', 'Pause') : tr(lang, 'Lecture', 'تشغيل', 'Play')}
        >
          {play ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        </button>
        {marks.map((m, j) => (
          <button key={j} type="button" onClick={() => (setPlay(false), setK(m.k))} className={`${BTN} ${m.k === k ? 'bg-amber-600 border-amber-600 text-white' : OFF}`}>
            {m.t[lang]}
          </button>
        ))}
      </div>
      <p className="mt-1.5 text-xs text-stone-700 dark:text-stone-200" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        {mk && sim.mode === 'dim' && params.fault === 'none' ? mk.d[lang] : sim.status[lang]}
      </p>
    </div>
  );
};
