import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { BiText, Lang, tr } from '../../types';
import { fmtA, fmtW, MP, MpSimParams, MpSimReadout } from '../../utils/mpptPhysics';
import { Ref, Term } from './SchParts';

// Schéma du chargeur MPPT (viewBox 760 × 300) : quatre chaînes de cellules avec diodes de dérivation →
// condensateur d'entrée → Q1 / Q2 (abaisseur synchrone) → L1 → condensateur de sortie → shunt → batterie.
// Le microcontrôleur mesure V et I du panneau et règle D. Mini-courbe P-V avec le point de fonctionnement.

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });
const STROKE = 'stroke-stone-500 dark:stroke-stone-400';
const TXT = 'fill-stone-800 dark:fill-stone-100';
const SUB = 'fill-stone-500 dark:fill-stone-400';
const BOX = 'fill-stone-100 stroke-stone-600 dark:fill-stone-800 dark:stroke-stone-300';
const BAD = 'fill-rose-50 stroke-rose-500 dark:fill-rose-950/50';

const Fet: React.FC<{ x: number; y: number; label: string; on: boolean; bad?: boolean }> = ({ x, y, label, on, bad }) => (
  <g>
    {on && <circle cx={x} cy={y} r={17} fill="#f97316" opacity={0.35} />}
    <rect x={x - 12} y={y - 15} width={24} height={30} rx={3} className={bad ? BAD : BOX} strokeWidth={1.4} />
    <line x1={x - 4} y1={y - 9} x2={x - 4} y2={y + 9} className="stroke-stone-700 dark:stroke-stone-200" strokeWidth={1.6} />
    <line x1={x} y1={y - 9} x2={x} y2={y + 9} className="stroke-stone-700 dark:stroke-stone-200" strokeWidth={1.6} strokeDasharray="4 2" />
    <text x={x + 16} y={y + 3} className={`${bad ? 'fill-rose-600' : TXT} text-[9px] font-bold`}>
      {label}
    </text>
  </g>
);

interface Props {
  params: MpSimParams;
  sim: MpSimReadout;
  lang: Lang;
}

export const MpptSchematic: React.FC<Props> = ({ params, sim, lang }) => {
  const [hi, setHi] = useState(true);
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (!play) return;
    const id = window.setInterval(() => setHi((x) => !x), 600);
    return () => window.clearInterval(id);
  }, [play]);
  const v = sim.v;
  const sw = sim.mode === 'mppt' || sim.mode === 'limit';
  const direct = sim.mode === 'direct' || sim.mode === 'overcharge';
  const live = sw || direct;
  const q1 = direct || (sw && hi);
  const q2 = sw && !hi;
  const fault = params.fault;
  const shade = fault === 'shade';
  // dans l'ombrage, la diode de la chaîne ombrée conduit quand le point est sur la bosse de gauche
  const bypassOn = shade && live && v.ipv > 1.6;
  const live2 = (on: boolean) => (on ? 'mp-live' : '');
  // mini-courbe P-V
  const cv = sim.wave.curve;
  const pmax = Math.max(1, ...cv.map((q) => q.p));
  const vmax = Math.max(1, v.voc);
  const px = (x: number) => 600 + (140 * x) / vmax;
  const py = (y: number) => 86 - (62 * y) / pmax;
  const path = cv.map((q, j) => `${j ? 'L' : 'M'}${px(q.v).toFixed(1)} ${py(q.p).toFixed(1)}`).join(' ');
  const marks = [
    { on: true, t: bi('Q1 conduit', 'يوصل Q1', 'Q1 on'), d: bi('Q1 relie le panneau à L1 : le courant de la batterie monte. Le condensateur d’entrée fournit l’impulsion de courant.', 'يصل Q1 اللوح بـ L1: يصعد تيار البطارية. يقدّم مكثّف المدخل نبضة التيار.', 'Q1 connects the panel to L1: battery current rises. The input capacitor supplies the current pulse.') },
    { on: false, t: bi('Q2 conduit', 'يوصل Q2', 'Q2 on'), d: bi('Q1 s’ouvre, Q2 se ferme : L1 continue de pousser le courant dans la batterie par la masse. Pendant ce temps, le panneau recharge le condensateur d’entrée.', 'ينفتح Q1 ويُغلق Q2: تواصل L1 دفع التيار في البطارية عبر الأرضي. في هذه الأثناء يعيد اللوح شحن مكثّف المدخل.', 'Q1 opens, Q2 closes: L1 keeps pushing current into the battery through ground. Meanwhile the panel recharges the input capacitor.') },
  ];
  const BTN = 'px-2 py-1 rounded-md text-[11px] font-semibold border cursor-pointer';
  const OFF = 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200';
  const mk = marks.find((m) => m.on === hi);
  const cellY = [70, 110, 150, 190];
  return (
    <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-3" dir="ltr">
      <style>{`@keyframes mpflow{to{stroke-dashoffset:-20}} .mp-live{stroke-dasharray:7 5;animation:mpflow .7s linear infinite}`}</style>
      <svg viewBox="0 0 760 300" className="w-full h-auto" role="img" aria-label={tr(lang, 'Schéma du chargeur MPPT', 'مخطط شاحن MPPT', 'MPPT charger schematic')}>
        {/* rails */}
        <path d="M60 50 H260 M60 240 H560 M130 50 V140 M130 152 V240 M260 50 V82 M260 112 V180 M260 210 V240 M260 146 H300 M340 146 H420 V160 M420 190 V240 M420 146 H500 M510 146 H560 V160 M560 200 V240" fill="none" className={STROKE} strokeWidth={1.8} />
        {/* chemin du courant */}
        {live && <path d="M310 146 H500 H560 V160" fill="none" className={`stroke-orange-500 ${live2(true)}`} strokeWidth={2.5} />}
        {q1 && <path d="M60 50 H260 V146 H300" fill="none" className={`stroke-amber-500 ${live2(true)}`} strokeWidth={2.5} />}
        {q2 && <path d="M260 240 V146 H300" fill="none" className={`stroke-sky-500 ${live2(true)}`} strokeWidth={2.5} />}
        {/* panneau : quatre chaînes */}
        <path d="M60 50 V240" fill="none" className={STROKE} strokeWidth={1.8} />
        {cellY.map((y, j) => {
          const shaded = shade && j === 3;
          const byp = shaded && bypassOn;
          return (
            <g key={j}>
              <rect x={44} y={y - 16} width={32} height={34} rx={3} className={shaded ? 'fill-stone-300 stroke-stone-500 dark:fill-stone-700' : 'fill-sky-100 stroke-sky-600 dark:fill-sky-950'} strokeWidth={1.3} />
              {[0, 1, 2].map((r) => (
                <line key={r} x1={48} y1={y - 8 + r * 8} x2={72} y2={y - 8 + r * 8} className="stroke-sky-400" strokeWidth={0.8} />
              ))}
              <text x={60} y={y + 4} textAnchor="middle" className={`${TXT} text-[7px] font-bold`}>{shaded ? '25 %' : '18 c.'}</text>
              {/* diode de dérivation */}
              <path d={`M76 ${y - 16} H90 V${y + 18} H76`} fill="none" className={byp ? 'stroke-rose-500' : STROKE} strokeWidth={byp ? 2.2 : 1.1} />
              <path d={`M85 ${y + 4} L95 ${y + 4} L90 ${y - 4} Z`} className={byp ? 'fill-rose-500' : 'fill-stone-500 dark:fill-stone-400'} />
              <line x1={85} y1={y - 5} x2={95} y2={y - 5} className={byp ? 'stroke-rose-500' : STROKE} strokeWidth={1.4} />
            </g>
          );
        })}
        <text x={60} y={30} textAnchor="middle" className={`${TXT} text-[9px] font-bold`}>2 × 100 W</text>
        <text x={60} y={41} textAnchor="middle" className="fill-amber-600 text-[9px] font-bold">{live ? `${v.vpv.toFixed(1)} V · ${fmtA(v.ipv)}` : `${v.voc.toFixed(1)} V`}</text>
        <Term x={104} y={50} />
        <Term x={104} y={240} />
        <Ref x={104} y={40} t="J1" a="middle" />
        <Term x={536} y={146} />
        <Term x={536} y={240} />
        <Ref x={536} y={258} t="J2" a="middle" />
        {/* condensateur d'entrée */}
        <line x1={118} y1={140} x2={142} y2={140} className={fault === 'cap-esr' ? 'stroke-rose-500' : 'stroke-stone-700 dark:stroke-stone-200'} strokeWidth={2.4} />
        <path d="M118 155 Q130 148 142 155" fill="none" className={fault === 'cap-esr' ? 'stroke-rose-500' : 'stroke-stone-700 dark:stroke-stone-200'} strokeWidth={2.4} />
        <Ref x={146} y={140} t="C1–C3" bad={fault === 'cap-esr'} />
        <text x={146} y={151} className={`${SUB} text-[8px]`}>3 × 470 µF</text>
        <text x={146} y={162} className={`${fault === 'cap-esr' ? 'fill-rose-600 font-bold' : SUB} text-[8px]`}>ESR {v.esr.toFixed(2)} Ω</text>
        {/* demi-pont */}
        <Fet x={260} y={97} label="Q1" on={q1} bad={fault === 'fet-short'} />
        {fault === 'fet-short' && <text x={276} y={114} className="fill-rose-600 text-[8px] font-bold">D-S ✕</text>}
        <Fet x={260} y={195} label="Q2" on={q2} />
        <circle cx={260} cy={146} r={3} className="fill-stone-600 dark:fill-stone-300" />
        <rect x={190} y={128} width={44} height={36} rx={3} className="fill-white stroke-violet-500 dark:fill-stone-900" strokeWidth={1.2} />
        <text x={212} y={144} textAnchor="middle" className="fill-violet-700 dark:fill-violet-300 text-[8px] font-bold"><tspan className="fill-sky-700 dark:fill-sky-300">U1</tspan> IR2104</text>
        <text x={212} y={156} textAnchor="middle" className="fill-violet-700 dark:fill-violet-300 text-[8px]">D {(v.d * 100).toFixed(0)} %</text>
        <path d="M234 136 H248 M234 156 H244 V195 H248" fill="none" className="stroke-violet-500" strokeWidth={1} strokeDasharray="3 2" />
        {/* inductance */}
        <path d="M300 146 q5 -12 10 0 q5 -12 10 0 q5 -12 10 0 q5 -12 10 0" fill="none" className="stroke-stone-700 dark:stroke-stone-200" strokeWidth={2} />
        <text x={320} y={128} textAnchor="middle" className={`${TXT} text-[9px] font-bold`}><tspan className="fill-sky-700 dark:fill-sky-300">L1</tspan> 47 µH</text>
        <text x={320} y={168} textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[8px] font-bold">{sw ? `${fmtA(v.iBat)} ± ${(v.dI / 2).toFixed(1)}` : fmtA(v.iBat)}</text>
        {/* condensateur de sortie */}
        <line x1={408} y1={162} x2={432} y2={162} className="stroke-stone-700 dark:stroke-stone-200" strokeWidth={2.4} />
        <path d="M408 177 Q420 170 432 177" fill="none" className="stroke-stone-700 dark:stroke-stone-200" strokeWidth={2.4} />
        <path d="M420 177 V190" fill="none" className={STROKE} strokeWidth={1.8} />
        <Ref x={436} y={164} t="C4" />
        <text x={436} y={175} className={`${SUB} text-[8px]`}>1000 µF</text>
        {/* shunt */}
        <rect x={490} y={140} width={22} height={12} rx={2} className="fill-white stroke-stone-600 dark:fill-stone-900" strokeWidth={1.3} />
        <Ref x={501} y={134} t="RS" a="middle" />
        {/* batterie */}
        <rect x={540} y={160} width={40} height={40} rx={4} className="fill-white stroke-stone-600 dark:fill-stone-900 dark:stroke-stone-300" strokeWidth={1.6} />
        <line x1={548} y1={174} x2={572} y2={174} className="stroke-stone-700 dark:stroke-stone-200" strokeWidth={2.4} />
        <line x1={553} y1={184} x2={567} y2={184} className="stroke-stone-700 dark:stroke-stone-200" strokeWidth={1.4} />
        <text x={588} y={176} className={`${v.vTerm > MP.vAbs ? 'fill-rose-600' : TXT} text-[10px] font-bold`}>{v.vTerm.toFixed(2)} V</text>
        <text x={588} y={189} className="fill-sky-600 text-[9px] font-bold">{fmtA(v.iBat)}</text>
        {/* MCU */}
        <rect x={300} y={256} width={150} height={26} rx={3} className="fill-white stroke-violet-500 dark:fill-stone-900" strokeWidth={1.3} />
        <text x={375} y={273} textAnchor="middle" className="fill-violet-700 dark:fill-violet-300 text-[9px] font-bold">
          <tspan className="fill-sky-700 dark:fill-sky-300">U2</tspan> · MCU · {params.algo === 'pwm' ? 'PWM' : params.algo === 'scan' ? tr(lang, 'balayage + P&O', 'مسح + P&O', 'sweep + P&O') : 'P&O'}
        </text>
        <path d="M300 269 H170 V240 M450 269 H501 V152 M212 256 V164" fill="none" className="stroke-violet-500" strokeWidth={1} strokeDasharray="3 2" />
        {/* mini-courbe P-V */}
        <rect x={590} y={16} width={160} height={84} rx={4} className="fill-stone-50 stroke-stone-300 dark:fill-stone-900 dark:stroke-stone-700" strokeWidth={1} />
        <path d={path} fill="none" stroke="#f59e0b" strokeWidth={1.6} />
        <line x1={px(v.vmp)} y1={py(v.pmp)} x2={px(v.vmp)} y2={86} stroke="#22c55e" strokeWidth={1} strokeDasharray="2 2" />
        {live && <circle cx={px(v.vpv)} cy={py(v.ppv)} r={4} fill="#f97316" stroke="white" strokeWidth={1} />}
        <text x={596} y={28} className={`${SUB} text-[8px]`}>P-V</text>
        <text x={596} y={40} className="fill-emerald-600 text-[8px] font-bold">MPP {fmtW(v.pmp)}</text>
        <text x={744} y={96} textAnchor="end" className="fill-orange-600 text-[8px] font-bold">{live ? fmtW(v.ppv) : '—'}</text>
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
          <button key={j} type="button" onClick={() => (setPlay(false), setHi(m.on))} className={`${BTN} ${!play && hi === m.on ? 'bg-amber-600 border-amber-600 text-white' : OFF}`}>
            {m.t[lang]}
          </button>
        ))}
      </div>
      <p className="mt-1.5 text-xs text-stone-700 dark:text-stone-200" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        {sw && mk && !play ? mk.d[lang] : sim.status[lang]}
      </p>
    </div>
  );
};
