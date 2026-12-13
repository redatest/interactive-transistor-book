import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { BiText, Lang, tr } from '../../types';
import { HbSimParams, HbSimReadout } from '../../utils/hbridgePhysics';

// Schéma du pont en H (viewBox 760 × 300) avec le chemin du courant surligné phase par phase.

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

export type HbSeg = 'busL' | 'busR' | 'q1' | 'q2' | 'q3' | 'q4' | 'mot' | 'botL' | 'botR';
export type HbSw = 'Q1' | 'Q2' | 'Q3' | 'Q4';

export interface HbPhase {
  segs: HbSeg[];
  on: HbSw[];
  diodes: HbSw[];
  t: BiText;
}

/** Deux phases par période : conduction de la diagonale, puis roue libre. */
export function hbPhases(p: HbSimParams, sim: HbSimReadout): HbPhase[] {
  const fwd = sim.dir >= 0;
  const slow = p.decay === 'slow';
  const drive: HbPhase = fwd
    ? {
        segs: ['busL', 'q1', 'mot', 'q4', 'botR'],
        on: ['Q1', 'Q4'],
        diodes: [],
        t: bi('Conduction : Q1 + Q4 appliquent +V_bus, le courant monte de A vers B et traverse le shunt.', 'التوصيل: يطبّق Q1 + Q4 الجهد ‎+V_bus، فيصعد التيار من A إلى B ويعبر مقاومة القياس.', 'Conduction: Q1 + Q4 apply +V_bus, current rises from A to B and flows through the shunt.'),
      }
    : {
        segs: ['busL', 'busR', 'q3', 'mot', 'q2', 'botL', 'botR'],
        on: ['Q3', 'Q2'],
        diodes: [],
        t: bi('Conduction : Q3 + Q2 appliquent −V_bus, le courant circule de B vers A et traverse le shunt.', 'التوصيل: يطبّق Q3 + Q2 الجهد ‎−V_bus، فيدور التيار من B إلى A ويعبر مقاومة القياس.', 'Conduction: Q3 + Q2 apply −V_bus, current flows from B to A and through the shunt.'),
      };
  const free: HbPhase = slow
    ? fwd
      ? {
          segs: ['mot', 'q4', 'botL', 'q2'],
          on: ['Q2', 'Q4'],
          diodes: [],
          t: bi('Roue libre lente : Q1 s’ouvre, Q2 se ferme. Le courant boucle par Q2 + Q4 sans passer par le shunt et décroît doucement.', 'عجلة حرّة بطيئة: ينفتح Q1 وينغلق Q2. يدور التيار عبر Q2 + Q4 دون المرور بمقاومة القياس ويتناقص ببطء.', 'Slow freewheel: Q1 opens, Q2 closes. The current loops through Q2 + Q4 without touching the shunt and decays slowly.'),
        }
      : {
          segs: ['mot', 'q2', 'botL', 'q4'],
          on: ['Q2', 'Q4'],
          diodes: [],
          t: bi('Roue libre lente : Q3 s’ouvre, Q4 se ferme. Le courant boucle par Q4 + Q2 sans passer par le shunt.', 'عجلة حرّة بطيئة: ينفتح Q3 وينغلق Q4. يدور التيار عبر Q4 + Q2 دون المرور بمقاومة القياس.', 'Slow freewheel: Q3 opens, Q4 closes. The current loops through Q4 + Q2 without touching the shunt.'),
        }
    : fwd
      ? {
          segs: ['botR', 'botL', 'q2', 'mot', 'q3', 'busR', 'busL'],
          on: ['Q2', 'Q3'],
          diodes: ['Q2', 'Q3'],
          t: bi('Roue libre rapide : la diagonale opposée Q3 + Q2 applique −V_bus. Le courant revient au bus et traverse le shunt à l’envers.', 'عجلة حرّة سريعة: يطبّق القطر المقابل Q3 + Q2 الجهد ‎−V_bus. يعود التيار إلى الخط ويعبر المقاومة بالعكس.', 'Fast freewheel: the opposite diagonal Q3 + Q2 applies −V_bus. The current returns to the bus and flows backwards through the shunt.'),
        }
      : {
          segs: ['botR', 'q4', 'mot', 'q1', 'busL'],
          on: ['Q1', 'Q4'],
          diodes: ['Q1', 'Q4'],
          t: bi('Roue libre rapide : la diagonale Q1 + Q4 applique +V_bus. Le courant revient au bus et traverse le shunt à l’envers.', 'عجلة حرّة سريعة: يطبّق القطر Q1 + Q4 الجهد ‎+V_bus. يعود التيار إلى الخط ويعبر المقاومة بالعكس.', 'Fast freewheel: the Q1 + Q4 diagonal applies +V_bus. The current returns to the bus and flows backwards through the shunt.'),
        };
  return [drive, free];
}

const SEG: Record<HbSeg, string> = {
  busL: 'M60 120 V40 H220',
  busR: 'M220 40 H500',
  q1: 'M220 40 V150',
  q2: 'M220 150 V245',
  q3: 'M500 40 V150',
  q4: 'M500 150 V245',
  mot: 'M220 150 H500',
  botL: 'M220 245 H500',
  botR: 'M500 245 H600 M640 245 H680 V270 H60 V180',
};

const STROKE = 'stroke-stone-500 dark:stroke-stone-400';

const Mos: React.FC<{ x: number; y: number; label: HbSw; on: boolean; diode: boolean; hot: boolean }> = ({ x, y, label, on, diode, hot }) => (
  <g>
    <rect x={x - 16} y={y - 22} width={32} height={44} rx={5} className={hot ? 'fill-rose-100 stroke-rose-600 dark:fill-rose-950' : on ? 'fill-orange-100 stroke-orange-500 dark:fill-orange-950/60' : 'fill-white stroke-stone-400 dark:fill-stone-900 dark:stroke-stone-500'} strokeWidth={1.6} />
    <line x1={x - 6} y1={y - 12} x2={x - 6} y2={y + 12} className="stroke-stone-700 dark:stroke-stone-200" strokeWidth={2} />
    <line x1={x - 1} y1={y - 12} x2={x - 1} y2={y + 12} className="stroke-stone-700 dark:stroke-stone-200" strokeWidth={2} strokeDasharray={on ? undefined : '4 3'} />
    {/* diode de corps */}
    <polygon points={`${x + 9},${y + 6} ${x + 3},${y + 6} ${x + 6},${y - 2}`} className={diode ? 'fill-amber-500' : 'fill-stone-500 dark:fill-stone-400'} />
    <line x1={x + 2} y1={y - 3} x2={x + 10} y2={y - 3} className="stroke-stone-600 dark:stroke-stone-300" strokeWidth={1.4} />
    <text x={x + 22} y={y + 4} className="fill-stone-800 dark:fill-stone-100 text-[12px] font-bold">
      {label}
    </text>
  </g>
);

interface Props {
  params: HbSimParams;
  sim: HbSimReadout;
  lang: Lang;
}

export const HBridgeSchematic: React.FC<Props> = ({ params, sim, lang }) => {
  const phases = hbPhases(params, sim);
  const idle = sim.mode === 'broken' || sim.mode === 'nodrive' || sim.mode === 'stop';
  const [phase, setPhase] = useState(0);
  const [play, setPlay] = useState(true);
  useEffect(() => {
    if (!play || idle) return;
    const id = window.setInterval(() => setPhase((k) => (k + 1) % phases.length), 1600);
    return () => window.clearInterval(id);
  }, [play, idle, phases.length]);
  const ph = phase % phases.length;
  const cur = phases[ph];
  const shoot = sim.mode === 'broken';
  const lit = (s: HbSeg) => !idle && cur.segs.includes(s);
  const swOn = (q: HbSw) => !idle && cur.on.includes(q);
  const dOn = (q: HbSw) => !idle && cur.diodes.includes(q);
  const hot = (q: HbSw) => shoot && (q === 'Q1' || q === 'Q2');
  return (
    <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-3" dir="ltr">
      <style>{`@keyframes hbflow{to{stroke-dashoffset:-20}} .hb-live{stroke-dasharray:7 5;animation:hbflow .6s linear infinite}`}</style>
      <svg viewBox="0 0 760 300" className="w-full h-auto" role="img" aria-label={tr(lang, 'Schéma du pont en H', 'مخطط جسر H', 'H-bridge schematic')}>
        {(Object.keys(SEG) as HbSeg[]).map((s) => (
          <g key={s}>
            <path d={SEG[s]} fill="none" className={STROKE} strokeWidth={1.6} />
            {lit(s) && <path d={SEG[s]} fill="none" className={`${s === 'botR' && cur.diodes.length ? 'stroke-violet-500' : 'stroke-orange-500'} hb-live`} strokeWidth={2.8} />}
          </g>
        ))}
        {shoot && <path d="M220 40 V245" fill="none" className="stroke-rose-600 hb-live" strokeWidth={3.2} />}
        {/* source */}
        <circle cx={60} cy={150} r={22} className="fill-white stroke-stone-600 dark:fill-stone-900 dark:stroke-stone-300" strokeWidth={1.6} />
        <text x={60} y={146} textAnchor="middle" className="fill-rose-600 text-[13px] font-bold">+</text>
        <text x={60} y={164} textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 text-[11px] font-bold">{params.vbus} V</text>
        <line x1={60} y1={120} x2={60} y2={128} className={STROKE} strokeWidth={1.6} />
        <line x1={60} y1={172} x2={60} y2={180} className={STROKE} strokeWidth={1.6} />
        {/* MOSFET */}
        <Mos x={220} y={95} label="Q1" on={swOn('Q1')} diode={dOn('Q1')} hot={hot('Q1')} />
        <Mos x={220} y={200} label="Q2" on={swOn('Q2')} diode={dOn('Q2')} hot={hot('Q2')} />
        <Mos x={500} y={95} label="Q3" on={swOn('Q3')} diode={dOn('Q3')} hot={false} />
        <Mos x={500} y={200} label="Q4" on={swOn('Q4')} diode={dOn('Q4')} hot={params.fault === 'gate-open'} />
        {/* moteur */}
        <circle cx={360} cy={150} r={26} className="fill-white stroke-stone-700 dark:fill-stone-900 dark:stroke-stone-200" strokeWidth={2} />
        <text x={360} y={156} textAnchor="middle" className="fill-stone-800 dark:fill-stone-100 text-[18px] font-bold">M</text>
        <circle cx={220} cy={150} r={3.5} className="fill-stone-700 dark:fill-stone-200" />
        <circle cx={500} cy={150} r={3.5} className="fill-stone-700 dark:fill-stone-200" />
        <text x={232} y={143} className="fill-stone-600 dark:fill-stone-300 text-[12px] font-bold">A</text>
        <text x={478} y={143} className="fill-stone-600 dark:fill-stone-300 text-[12px] font-bold">B</text>
        <text x={360} y={196} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-bold">
          {`${Math.round(sim.v.rpm * (sim.dir || 1))} ${tr(lang, 'tr/min', 'دورة/د', 'rpm')} · ${sim.v.i.toFixed(2)} A`}
        </text>
        {/* shunt */}
        <rect x={600} y={237} width={40} height={16} rx={3} className="fill-white stroke-stone-600 dark:fill-stone-900 dark:stroke-stone-300" strokeWidth={1.6} />
        <text x={620} y={230} textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 text-[11px] font-bold">R_s 10 mΩ</text>
        <text x={700} y={290} textAnchor="end" className="fill-stone-500 dark:fill-stone-400 text-[10px]">
          {params.decay === 'slow' ? tr(lang, 'décroissance lente', 'تناقص بطيء', 'slow decay') : tr(lang, 'décroissance rapide', 'تناقص سريع', 'fast decay')}
        </text>
        {shoot && (
          <text x={120} y={210} textAnchor="middle" className="fill-rose-600 text-[13px] font-bold">
            {tr(lang, 'Court-circuit du bras', 'قصر الذراع', 'Leg short-circuit')}
          </text>
        )}
        {sim.mode === 'nodrive' && (
          <text x={590} y={205} className="fill-rose-600 text-[12px] font-bold">
            {tr(lang, 'grille coupée', 'بوابة مقطوعة', 'gate open')}
          </text>
        )}
      </svg>
      <div className="mt-2 flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          disabled={idle}
          onClick={() => setPlay((v) => !v)}
          className="p-1.5 rounded-md border border-stone-300 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-800 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          title={play ? tr(lang, 'Pause', 'إيقاف مؤقت', 'Pause') : tr(lang, 'Lecture', 'تشغيل', 'Play')}
        >
          {play && !idle ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        </button>
        {phases.map((_, i) => (
          <button
            key={i}
            type="button"
            disabled={idle}
            onClick={() => (setPlay(false), setPhase(i))}
            className={`px-2 py-1 rounded-md text-[11px] font-semibold border cursor-pointer disabled:opacity-40 ${
              i === ph && !idle ? 'bg-orange-500 border-orange-500 text-white' : 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200'
            }`}
          >
            {tr(lang, 'Phase', 'المرحلة', 'Phase')} {i + 1}
          </button>
        ))}
      </div>
      <p className="mt-1.5 text-xs text-stone-700 dark:text-stone-200" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        {idle ? sim.status[lang] : cur.t[lang]}
      </p>
    </div>
  );
};
