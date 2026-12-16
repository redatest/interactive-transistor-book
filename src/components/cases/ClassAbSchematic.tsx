import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { BiText, Lang, tr } from '../../types';
import { AB, AbSimParams, AbSimReadout, fmtA } from '../../utils/classAbPhysics';
import { Cap, Ref, Term } from './SchParts';

// Schéma de l'amplificateur (viewBox 760 × 300) : entrée → paire différentielle → VAS → multiplicateur de V_BE
// → push-pull Q1/Q2 → haut-parleur, avec la contre-réaction R_f/R_g. Le lecteur parcourt une période du signal.

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });
const STROKE = 'stroke-stone-500 dark:stroke-stone-400';
const TXT = 'fill-stone-800 dark:fill-stone-100';
const BOX = 'fill-stone-100 stroke-stone-600 dark:fill-stone-800 dark:stroke-stone-300';

/** Transistor bipolaire : base à gauche ; NPN collecteur en haut, PNP émetteur en haut. */
const Bjt: React.FC<{ x: number; y: number; pnp?: boolean; glow: number; bad?: boolean }> = ({ x, y, pnp, glow, bad }) => {
  const g = Math.min(1, glow);
  const col = bad ? '#e11d48' : '#f97316';
  return (
    <g>
      {g > 0.02 && <circle cx={x} cy={y} r={22} fill={col} opacity={0.12 + 0.25 * g} />}
      <circle cx={x} cy={y} r={17} className={bad ? 'fill-rose-50 stroke-rose-500 dark:fill-rose-950/50' : 'fill-white stroke-stone-600 dark:fill-stone-900 dark:stroke-stone-300'} strokeWidth={1.5} />
      <line x1={x - 18} y1={y} x2={x - 6} y2={y} className={STROKE} strokeWidth={1.6} />
      <line x1={x - 6} y1={y - 9} x2={x - 6} y2={y + 9} className="stroke-stone-800 dark:stroke-stone-100" strokeWidth={2.4} />
      <line x1={x - 6} y1={y - 5} x2={x + 8} y2={y - 14} className={STROKE} strokeWidth={1.6} />
      <line x1={x - 6} y1={y + 5} x2={x + 8} y2={y + 14} className={STROKE} strokeWidth={1.6} />
      {pnp ? (
        <polygon points={`${x - 5},${y - 5} ${x + 2},${y - 12} ${x + 3},${y - 6}`} className="fill-stone-700 dark:fill-stone-200" />
      ) : (
        <polygon points={`${x + 8},${y + 14} ${x + 1},${y + 12} ${x + 4},${y + 7}`} className="fill-stone-700 dark:fill-stone-200" />
      )}
      {bad && <line x1={x + 8} y1={y - 14} x2={x + 8} y2={y + 14} stroke="#e11d48" strokeWidth={2.4} />}
      <line x1={x + 8} y1={y - 14} x2={x + 8} y2={y - 18} className={STROKE} strokeWidth={1.6} />
      <line x1={x + 8} y1={y + 14} x2={x + 8} y2={y + 18} className={STROKE} strokeWidth={1.6} />
    </g>
  );
};

const ResV: React.FC<{ x: number; y: number; h: number; label: string; right?: boolean }> = ({ x, y, h, label, right = true }) => (
  <g>
    <rect x={x - 6} y={y} width={12} height={h} rx={2} className="fill-white stroke-stone-500 dark:fill-stone-900 dark:stroke-stone-400" strokeWidth={1.4} />
    <text x={right ? x + 10 : x - 10} y={y + h / 2 + 3} textAnchor={right ? 'start' : 'end'} className={`${TXT} text-[9px]`}>
      {label}
    </text>
  </g>
);

const Gnd: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <path d={`M${x - 8} ${y} H${x + 8} M${x - 5} ${y + 3} H${x + 5} M${x - 2} ${y + 6} H${x + 2}`} className={STROKE} strokeWidth={1.4} />
);

interface Props {
  params: AbSimParams;
  sim: AbSimReadout;
  lang: Lang;
}

export const ClassAbSchematic: React.FC<Props> = ({ params, sim, lang }) => {
  const w = sim.wave;
  const n = Math.floor(w.t.length / 2);
  const marks = [
    { k: Math.round(n / 4), t: bi('Crête positive', 'القمّة الموجبة', 'Positive peak'), d: bi('Q1 pousse le courant du rail + vers le haut-parleur ; Q2 est presque bloqué.', 'يدفع Q1 التيار من الخط + نحو مكبّر الصوت؛ وQ2 شبه مقطوع.', 'Q1 pushes current from the + rail into the speaker; Q2 is nearly off.') },
    { k: 0, t: bi('Passage par zéro', 'المرور بالصفر', 'Zero crossing'), d: bi('Les deux transistors conduisent leur courant de repos : le relais se fait sans trou.', 'يوصل الترانزستوران تيار السكون: يتمّ التناوب دون ثغرة.', 'Both transistors carry their quiescent current: the hand-over has no gap.') },
    { k: Math.round((3 * n) / 4), t: bi('Crête négative', 'القمّة السالبة', 'Negative peak'), d: bi('Q2 tire le courant du haut-parleur vers le rail − ; Q1 est presque bloqué.', 'يسحب Q2 التيار من مكبّر الصوت نحو الخط −؛ وQ1 شبه مقطوع.', 'Q2 pulls current from the speaker towards the − rail; Q1 is nearly off.') },
  ];
  const [k, setK] = useState(marks[0].k);
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (!play) return;
    const id = window.setInterval(() => setK((x) => (x + Math.max(1, Math.round(n / 60))) % n), 70);
    return () => window.clearInterval(id);
  }, [play, n]);
  const i = Math.min(k, w.t.length - 1);
  const ic1 = w.ic1[i] ?? 0;
  const ic2 = w.ic2[i] ?? 0;
  const vo = w.vo[i] ?? 0;
  const ipk = Math.max(0.05, ...w.ic1, ...w.ic2);
  const runaway = sim.mode === 'runaway';
  const bad = params.fault;
  const onHs = bad !== 'thermal';
  const wd = (x: number) => 1.5 + 4 * Math.min(1, x / ipk);
  // mini-oscillogramme v_out (une période)
  const vmax = Math.max(1, ...w.vo.slice(0, n).map(Math.abs), params.vcc * 0.2);
  const px = (j: number) => 530 + (210 * j) / n;
  const py = (v: number) => 62 - (40 * v) / vmax;
  const trace = w.vo
    .slice(0, n)
    .map((v, j) => `${j ? 'L' : 'M'}${px(j).toFixed(1)} ${py(v).toFixed(1)}`)
    .join(' ');
  const BTN = 'px-2 py-1 rounded-md text-[11px] font-semibold border cursor-pointer';
  const OFF = 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200';
  const cur = marks.find((m) => m.k === k);
  return (
    <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-3" dir="ltr">
      <style>{`@keyframes abflow{to{stroke-dashoffset:-20}} .ab-live{stroke-dasharray:7 5;animation:abflow .7s linear infinite}`}</style>
      <svg viewBox="0 0 760 300" className="w-full h-auto" role="img" aria-label={tr(lang, 'Schéma de l’amplificateur classe AB', 'مخطط مضخّم الصنف AB', 'Class AB amplifier schematic')}>
        {/* radiateur commun */}
        <rect x={onHs ? 330 : 418} y={44} width={onHs ? 168 : 80} height={212} rx={10} className="fill-stone-400/10 stroke-stone-400 dark:stroke-stone-500" strokeDasharray="5 4" strokeWidth={1.2} />
        <text x={onHs ? 336 : 412} y={252} textAnchor={onHs ? 'start' : 'end'} className="fill-stone-500 dark:fill-stone-400 text-[9px]">
          {tr(lang, 'Radiateur', 'المشتّت', 'Heatsink')} {runaway ? '↑↑' : `${sim.v.th.toFixed(0)} °C`}
        </text>

        {/* fils */}
        <path
          d="M63 150 H100 M190 150 H225 M300 175 H315 V222 H360 M360 222 H432 M360 80 H432 M360 80 V100 M360 200 V222 M360 80 V40 M458 62 V30 M458 238 V266 M458 98 V108 M458 128 V172 M458 192 V202 M458 150 H632 M640 168 V200 M600 150 V200 M600 240 V278 H145 V190 M145 250 H125 M95 250 H85 V256 M45 168 V196"
          fill="none"
          className={STROKE}
          strokeWidth={1.6}
        />
        {/* courants animés */}
        {!['dc'].includes(sim.mode) && ic1 > 0.04 * ipk && <path d="M458 30 V150 H632" fill="none" className="stroke-orange-500 ab-live" strokeWidth={wd(ic1)} />}
        {!['dc'].includes(sim.mode) && ic2 > 0.04 * ipk && <path d="M632 150 H458 V266" fill="none" className="stroke-sky-500 ab-live" strokeWidth={wd(ic2)} />}
        {sim.mode === 'dc' && <path d="M458 30 V150 H632" fill="none" className="stroke-rose-500 ab-live" strokeWidth={5} />}

        {/* source d'entrée */}
        <circle cx={45} cy={150} r={18} className="fill-white stroke-stone-600 dark:fill-stone-900 dark:stroke-stone-300" strokeWidth={1.6} />
        <path d="M35 150 q5 -9 10 0 t10 0" fill="none" className="stroke-violet-600 dark:stroke-violet-400" strokeWidth={1.6} />
        <text x={45} y={124} textAnchor="middle" className={`${TXT} text-[10px] font-bold`}>v_in</text>
        <text x={45} y={182} dx={14} className="fill-violet-700 dark:fill-violet-300 text-[9px] font-bold">{(params.vin * 1000).toFixed(0)} mV</text>
        <Gnd x={45} y={196} />

        <Term x={80} y={150} />
        <Ref x={80} y={140} t="J4" a="middle" />
        {/* paire différentielle et VAS */}
        <rect x={100} y={112} width={90} height={78} rx={8} className={BOX} strokeWidth={1.5} />
        <text x={145} y={134} textAnchor="middle" className={`${TXT} text-[11px] font-bold`}>Q3 / Q4</text>
        <text x={145} y={147} textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 text-[9px]">{tr(lang, 'paire diff.', 'زوج تفاضلي', 'diff. pair')}</text>
        <text x={145} y={160} textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 text-[9px]">BC546</text>
        <Ref x={145} y={177} t="R_T 2,2 kΩ" a="middle" />
        <rect x={225} y={112} width={75} height={78} rx={8} className={BOX} strokeWidth={1.5} />
        <text x={262} y={140} textAnchor="middle" className={`${TXT} text-[11px] font-bold`}>Q6 VAS</text>
        <text x={262} y={154} textAnchor="middle" className="text-[9px] font-bold fill-sky-700 dark:fill-sky-300" style={{ fontFamily: 'ui-monospace, monospace' }}>C_dom</text>
        <text x={262} y={164} textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 text-[8px]">100 pF</text>
        <text x={262} y={180} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[9px] font-bold">T = {sim.v.loop.toFixed(1)}</text>

        {/* source de courant + multiplicateur de V_BE */}
        <circle cx={360} cy={30} r={10} className="fill-white stroke-stone-600 dark:fill-stone-900 dark:stroke-stone-300" strokeWidth={1.4} />
        <path d="M360 36 V24 M356 28 L360 24 L364 28" fill="none" className={STROKE} strokeWidth={1.3} />
        <text x={374} y={33} className={`${TXT} text-[9px]`}>I_CCS</text>
        <rect
          x={345}
          y={100}
          width={30}
          height={100}
          rx={5}
          className={bad === 'bias-short' || bad === 'thermal' ? 'fill-rose-50 stroke-rose-500 dark:fill-rose-950/50' : 'fill-violet-50 stroke-violet-500 dark:fill-violet-950/40'}
          strokeWidth={1.5}
        />
        <text x={360} y={145} textAnchor="middle" className={`${TXT} text-[10px] font-bold`}>Q5</text>
        <text x={360} y={158} textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 text-[8px]">BD139</text>
        <Ref x={360} y={178} t="VR1" a="middle" bad={bad === 'bias-short'} />
        {bad === 'bias-short' && <line x1={352} y1={104} x2={368} y2={196} stroke="#e11d48" strokeWidth={2.4} />}
        <text x={381} y={146} className={`${bad === 'bias-short' ? 'fill-rose-600 dark:fill-rose-400' : 'fill-violet-700 dark:fill-violet-300'} text-[10px] font-bold`}>
          {sim.v.vbias.toFixed(2)} V
        </text>
        <text x={381} y={158} className="fill-stone-500 dark:fill-stone-400 text-[8px]">V_bias</text>
        {bad === 'thermal' && (
          <text x={326} y={212} textAnchor="end" className="fill-rose-600 dark:fill-rose-400 text-[9px] font-bold">
            {tr(lang, 'hors radiateur', 'خارج المشتّت', 'off heatsink')}
          </text>
        )}

        {/* étage de sortie */}
        <Bjt x={450} y={80} glow={runaway ? 1 : ic1 / ipk} bad={bad === 'q-short'} />
        <Bjt x={450} y={220} pnp glow={runaway ? 1 : ic2 / ipk} />
        <text x={430} y={84} textAnchor="end" className={`${TXT} text-[10px] font-bold`}>Q1</text>
        <text x={424} y={240} textAnchor="end" className={`${TXT} text-[10px] font-bold`}>Q2</text>
        <text x={466} y={26} className="fill-rose-600 dark:fill-rose-400 text-[10px] font-bold">+{params.vcc} V</text>
        <text x={466} y={274} className="fill-sky-700 dark:fill-sky-300 text-[10px] font-bold">−{params.vcc} V</text>
        <ResV x={458} y={108} h={20} label="R_E1 0,22 Ω" />
        <ResV x={458} y={172} h={20} label="R_E2 0,22 Ω" />
        <text x={478} y={86} className="fill-orange-600 dark:fill-orange-400 text-[10px] font-bold">{sim.mode === 'dc' ? fmtA(params.vcc / (params.rl + AB.re)) : fmtA(ic1)}</text>
        <text x={478} y={226} className="fill-sky-700 dark:fill-sky-300 text-[10px] font-bold">{sim.mode === 'dc' ? '0 mA' : fmtA(ic2)}</text>
        <circle cx={458} cy={150} r={3} className="fill-stone-700 dark:fill-stone-200" />
        <text x={520} y={142} textAnchor="middle" className={`${sim.mode === 'dc' ? 'fill-rose-600 dark:fill-rose-400' : 'fill-orange-600 dark:fill-orange-400'} text-[11px] font-bold`}>
          {(sim.mode === 'dc' ? w.vo[0] : vo).toFixed(2)} V
        </text>

        {/* rails : borniers J1 / J2 et condensateurs C1 / C2 */}
        <path d="M458 38 H410 M458 262 H444 M404 262 H392 V268" fill="none" className={STROKE} strokeWidth={1.6} />
        <Cap x={410} y1={38} y2={62} polar />
        <Gnd x={410} y={62} />
        <Cap x={262} y1={444} y2={404} horiz />
        <Gnd x={392} y={268} />
        <Ref x={398} y={54} t="C1" a="end" />
        <Ref x={424} y={252} t="C2" a="middle" />
        <Term x={458} y={44} />
        <Term x={458} y={258} />
        <Ref x={446} y={47} t="J1" a="end" />
        <Ref x={446} y={261} t="J2" a="end" />
        <Term x={620} y={150} />
        <Ref x={620} y={140} t="J3" a="middle" />
        {/* haut-parleur */}
        <rect x={632} y={132} width={16} height={36} rx={2} className="fill-white stroke-stone-600 dark:fill-stone-900 dark:stroke-stone-300" strokeWidth={1.5} />
        <path d="M648 136 L668 118 V182 L648 164" fill="none" className={sim.mode === 'dc' ? 'stroke-rose-500' : 'stroke-stone-600 dark:stroke-stone-300'} strokeWidth={1.5} />
        <text x={676} y={154} className={`${TXT} text-[10px] font-bold`}>{params.rl} Ω</text>
        <Gnd x={640} y={200} />

        {/* contre-réaction */}
        <ResV x={600} y={200} h={40} label="R_f 22 kΩ" right={false} />
        <rect x={95} y={244} width={30} height={12} rx={2} className="fill-white stroke-stone-500 dark:fill-stone-900 dark:stroke-stone-400" strokeWidth={1.4} />
        <text x={110} y={240} textAnchor="middle" className={`${TXT} text-[9px]`}>R_g 1 kΩ</text>
        <Gnd x={85} y={256} />
        <text x={372} y={292} textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 text-[9px]">
          {tr(lang, 'contre-réaction : G = 1 + 22k/1k = 23', 'تغذية عكسية: G = 1 + 22k/1k = 23', 'feedback: G = 1 + 22k/1k = 23')}
        </text>

        {/* mini oscillogramme */}
        <rect x={524} y={14} width={222} height={96} rx={6} className="fill-stone-950/90 stroke-stone-700" strokeWidth={1} />
        <line x1={530} y1={62} x2={740} y2={62} stroke="#94a3b8" strokeOpacity={0.5} strokeWidth={0.8} />
        <path d={trace} fill="none" stroke="#f97316" strokeWidth={1.6} />
        <line x1={px(i % n)} y1={20} x2={px(i % n)} y2={104} stroke="#a855f7" strokeWidth={1.2} />
        <circle cx={px(i % n)} cy={py(w.vo[i % n] ?? 0)} r={3.5} fill="#a855f7" />
        <text x={532} y={26} className="fill-stone-300 text-[9px]">v_out</text>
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
        {marks.map((m) => (
          <button key={m.k} type="button" onClick={() => (setPlay(false), setK(m.k))} className={`${BTN} ${m.k === k ? 'bg-violet-600 border-violet-600 text-white' : OFF}`}>
            {m.t[lang]}
          </button>
        ))}
      </div>
      <p className="mt-1.5 text-xs text-stone-700 dark:text-stone-200" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        {cur && params.fault === 'none' && sim.mode !== 'xover' && sim.mode !== 'idle' ? cur.d[lang] : sim.status[lang]}
      </p>
    </div>
  );
};
