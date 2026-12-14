import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { BiText, Lang, tr } from '../../types';
import { BL, BlSimParams, BlSimReadout, fmtA, idxAt, STEPS } from '../../utils/bldcPhysics';
import { Ic, Ref, Term } from './SchParts';

// Schéma du variateur BLDC (viewBox 760 × 300) : batterie → condensateur de bus → trois demi-ponts
// (Q1…Q6) → moteur en étoile ; capteurs Hall → MCU ; shunt dans le retour de masse.
// Le lecteur parcourt une période électrique : à chaque pas, un transistor haut et un transistor bas conduisent.

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });
const STROKE = 'stroke-stone-500 dark:stroke-stone-400';
const TXT = 'fill-stone-800 dark:fill-stone-100';
const SUB = 'fill-stone-500 dark:fill-stone-400';
const BOX = 'fill-stone-100 stroke-stone-600 dark:fill-stone-800 dark:stroke-stone-300';
const BAD = 'fill-rose-50 stroke-rose-500 dark:fill-rose-950/50';
const PH_COL = ['#ef4444', '#22c55e', '#3b82f6'];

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

const XS = [200, 290, 380];
const YO = [128, 150, 172];
const HI = 92;
const LO = 208;

/** Ligne horizontale qui saute (petit arc) les colonnes de demi-pont situées à droite de son départ. */
function hopLine(x0: number, y: number, x1: number, hops: number[]) {
  let d = `M${x0} ${y}`;
  for (const h of hops) if (h > x0 + 6 && h < x1 - 6) d += ` H${h - 5} a5 5 0 0 1 10 0`;
  return `${d} H${x1}`;
}

interface Props {
  params: BlSimParams;
  sim: BlSimReadout;
  lang: Lang;
}

export const BldcSchematic: React.FC<Props> = ({ params, sim, lang }) => {
  const w = sim.wave;
  const n = w.th.length;
  const marks = [
    { k: idxAt(w.th, 60), t: bi('Pas 0 : A+ B−', 'الخطوة 0: A+ B−', 'Step 0: A+ B−'), d: bi('Q1 (haut A) découpe, Q4 (bas B) reste fermé : le courant entre par A et sort par B. C flotte.', 'يقطّع Q1 (أعلى A) ويبقى Q4 (أسفل B) مغلقاً: يدخل التيار من A ويخرج من B. يعوم C.', 'Q1 (high A) chops, Q4 (low B) stays on: current enters through A and leaves through B. C floats.') },
    { k: idxAt(w.th, 120), t: bi('Pas 1 : A+ C−', 'الخطوة 1: A+ C−', 'Step 1: A+ C−'), d: bi('Au front Hall de 90°, Q4 s’ouvre et Q6 (bas C) se ferme. Le courant de B s’éteint dans la diode de Q3 pendant que celui de C s’établit.', 'عند حافة Hall في 90° ينفتح Q4 ويُغلق Q6 (أسفل C). ينطفئ تيار B في دايود Q3 بينما يستقرّ تيار C.', 'At the 90° Hall edge, Q4 opens and Q6 (low C) closes. B’s current dies out in Q3’s diode while C’s current builds up.') },
    { k: idxAt(w.th, 180), t: bi('Pas 2 : B+ C−', 'الخطوة 2: B+ C−', 'Step 2: B+ C−'), d: bi('Q3 (haut B) prend le découpage : le champ a tourné de 120° depuis le pas 0.', 'يتسلّم Q3 (أعلى B) التقطيع: دار الحقل 120° منذ الخطوة 0.', 'Q3 (high B) takes over the chopping: the field has turned 120° since step 0.') },
  ];
  const [k, setK] = useState(marks[0].k);
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (!play) return;
    const id = window.setInterval(() => setK((x) => (x + Math.max(1, Math.round(n / 120))) % n), 60);
    return () => window.clearInterval(id);
  }, [play, n]);
  const i = Math.min(k, n - 1);
  const v = sim.v;
  const running = sim.mode === 'run' || sim.mode === 'limit';
  const stalled = sim.mode === 'stall';
  const live = running || stalled;
  const s = live ? (stalled ? 0 : w.step[i] ?? -1) : -1;
  const hi = s >= 0 ? STEPS[s][0] : -1;
  const lo = s >= 0 ? STEPS[s][1] : -1;
  const iph = [w.ia[i] ?? 0, w.ib[i] ?? 0, w.ic[i] ?? 0];
  const eph = [w.ea[i] ?? 0, w.eb[i] ?? 0, w.ec[i] ?? 0];
  const hall = [w.ha[i] ?? 0, w.hb[i] ?? 0, w.hc[i] ?? 0];
  const ipk = Math.max(0.5, ...w.ia.map(Math.abs));
  const fault = params.fault;
  const th = w.th[i] ?? 0;
  const rotor = running ? th : 60;
  const mk = marks.find((m) => m.k === k);
  const BTN = 'px-2 py-1 rounded-md text-[11px] font-semibold border cursor-pointer';
  const OFF = 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200';
  const live2 = (on: boolean, rev = false) => `${on ? 'bl-live' : ''} ${rev ? 'bl-rev' : ''}`;
  const MX = 600;
  const MY = 150;
  // coins du moteur : bornes à gauche, point étoile au centre
  const term = (ph: number): [number, number] => [MX - 40, YO[ph]];
  return (
    <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-3" dir="ltr">
      <style>{`@keyframes blflow{to{stroke-dashoffset:-20}} .bl-live{stroke-dasharray:7 5;animation:blflow .7s linear infinite} .bl-rev{animation-direction:reverse}`}</style>
      <svg viewBox="0 0 760 300" className="w-full h-auto" role="img" aria-label={tr(lang, 'Schéma du variateur BLDC', 'مخطط متحكّم BLDC', 'BLDC drive schematic')}>
        {/* rails */}
        <path d={`M40 128 V40 H${XS[2]} M40 172 V260 H${XS[2] + 0}`} fill="none" className={STROKE} strokeWidth={1.8} />
        {XS.map((x) => (
          <path key={x} d={`M${x} 40 V${HI - 15} M${x} ${HI + 15} V${LO - 15} M${x} ${LO + 15} V260`} fill="none" className={STROKE} strokeWidth={1.8} />
        ))}
        {/* batterie */}
        <rect x={22} y={128} width={36} height={44} rx={4} className="fill-white stroke-stone-600 dark:fill-stone-900 dark:stroke-stone-300" strokeWidth={1.6} />
        <line x1={30} y1={143} x2={50} y2={143} className="stroke-stone-700 dark:stroke-stone-200" strokeWidth={2.4} />
        <line x1={34} y1={152} x2={46} y2={152} className="stroke-stone-700 dark:stroke-stone-200" strokeWidth={1.4} />
        <text x={66} y={146} className={`${TXT} text-[10px] font-bold`}>{params.vbat} V</text>
        <text x={66} y={158} className="fill-amber-600 text-[9px] font-bold">{fmtA(v.iBat)}</text>
        <Term x={40} y={100} />
        <Term x={40} y={200} />
        <Ref x={48} y={103} t="J1" />
        {/* condensateur de bus */}
        <path d="M110 40 V140 M110 152 V260" fill="none" className={STROKE} strokeWidth={1.8} />
        <line x1={98} y1={140} x2={122} y2={140} className={fault === 'cap-esr' ? 'stroke-rose-500' : 'stroke-stone-700 dark:stroke-stone-200'} strokeWidth={2.4} />
        <path d="M98 155 Q110 148 122 155" fill="none" className={fault === 'cap-esr' ? 'stroke-rose-500' : 'stroke-stone-700 dark:stroke-stone-200'} strokeWidth={2.4} />
        <text x={126} y={140} className={`${TXT} text-[9px] font-bold`}>C1</text>
        <text x={126} y={151} className={`${SUB} text-[8px]`}>470 µF</text>
        <text x={126} y={162} className={`${fault === 'cap-esr' ? 'fill-rose-600 font-bold' : SUB} text-[8px]`}>ESR {v.esr >= 0.1 ? v.esr.toFixed(1) : (v.esr * 1e3).toFixed(0) + 'm'} Ω</text>
        {/* shunt */}
        <rect x={140} y={254} width={30} height={12} rx={2} className="fill-white stroke-stone-600 dark:fill-stone-900" strokeWidth={1.3} />
        <text x={155} y={263} textAnchor="middle" className={`${SUB} text-[8px] font-bold`}>RS</text>
        <text x={155} y={280} textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[8px] font-bold">
          {fault === 'fet-short' ? `> ${BL.iTrip} A ✕` : fmtA(v.iPh)}
        </text>
        {/* demi-ponts */}
        {XS.map((x, ph) => {
          const hOn = live && ph === hi;
          const lOn = live && ph === lo;
          const out = hopLine(x, YO[ph], term(ph)[0], XS);
          const ii = iph[ph];
          const on = live && Math.abs(ii) > 0.05;
          return (
            <g key={ph}>
              <path d={out} fill="none" className={STROKE} strokeWidth={1.8} />
              {on && <path d={out} fill="none" stroke={PH_COL[ph]} strokeWidth={1.5 + 2.5 * Math.min(1, Math.abs(ii) / ipk)} className={live2(true, ii < 0)} />}
              {hOn && <path d={`M${x} 40 V${YO[ph]}`} fill="none" className={`stroke-orange-500 ${live2(true)}`} strokeWidth={3} />}
              {lOn && <path d={`M${x} ${YO[ph]} V260`} fill="none" className={`stroke-orange-500 ${live2(true)}`} strokeWidth={3} />}
              <circle cx={x} cy={YO[ph]} r={3} className="fill-stone-600 dark:fill-stone-300" />
              <Fet x={x} y={HI} label={`Q${2 * ph + 1}`} on={hOn} />
              <Fet x={x} y={LO} label={`Q${2 * ph + 2}`} on={lOn} bad={fault === 'fet-short' && ph === 0} />
              {fault === 'fet-short' && ph === 0 && <text x={x + 16} y={LO + 15} className="fill-rose-600 text-[8px] font-bold">D-S ✕</text>}
              <text x={x - 30} y={YO[ph] - 4} className="text-[9px] font-bold" fill={PH_COL[ph]}>{'ABC'[ph]}</text>
            </g>
          );
        })}
        {XS.map((x, ph) => (
          <g key={`drv${ph}`}>
            <path d={`M${x - 32} 232 V${LO} H${x - 12} M${x - 32} ${LO} V${HI} H${x - 12}`} fill="none" className="stroke-violet-400" strokeWidth={0.9} strokeDasharray="3 2" />
            <Ic x={x - 46} y={232} w={28} h={16} refd={`U${ph + 1}`} active={live && (ph === hi || ph === lo)} />
          </g>
        ))}
        <path d={`M218 281 H210 V256 H${XS[2] - 32} M${XS[0] - 32} 248 V256 M${XS[1] - 32} 248 V256 M${XS[2] - 32} 248 V256`} fill="none" className="stroke-violet-500" strokeWidth={1} strokeDasharray="3 2" />
        <text x={XS[1]} y={30} textAnchor="middle" className={`${SUB} text-[9px]`}>3 × IR2101 · 6 × IRF1405</text>
        {/* moteur en étoile */}
        <circle cx={MX} cy={MY} r={62} className="fill-stone-50 stroke-stone-500 dark:fill-stone-900 dark:stroke-stone-400" strokeWidth={1.6} />
        {[0, 1, 2].map((ph) => {
          const [tx, ty] = term(ph);
          const sx = MX + 8;
          const d = `M${tx} ${ty} H${tx + 12} l4 -5 l5 10 l5 -10 l5 10 l5 -10 l3 5 L${sx} ${MY}`;
          return (
            <g key={ph}>
              <path d={d} fill="none" stroke={PH_COL[ph]} strokeWidth={1.8} />
              <text x={tx + 26} y={ty - 8} textAnchor="middle" className="text-[8px] font-bold" fill={PH_COL[ph]}>
                {live ? `${eph[ph] >= 0 ? '+' : ''}${eph[ph].toFixed(1)} V` : ''}
              </text>
            </g>
          );
        })}
        <circle cx={MX + 8} cy={MY} r={3} className="fill-stone-600 dark:fill-stone-300" />
        {/* rotor (aimant N/S), angle électrique / p pour l'angle mécanique : on montre l'angle électrique */}
        <g transform={`translate(${MX + 30} ${MY}) rotate(${-rotor})`}>
          <rect x={-18} y={-5} width={18} height={10} fill="#ef4444" />
          <rect x={0} y={-5} width={18} height={10} fill="#3b82f6" />
          <text x={-9} y={3} textAnchor="middle" className="fill-white text-[7px] font-bold">S</text>
          <text x={9} y={3} textAnchor="middle" className="fill-white text-[7px] font-bold">N</text>
        </g>
        <text x={MX} y={MY + 78} textAnchor="middle" className={`${TXT} text-[10px] font-bold`}>
          {running ? `${v.rpm.toFixed(0)} ${tr(lang, 'tr/min', 'دورة/د', 'rpm')} · ${v.torque.toFixed(2)} N·m` : stalled ? tr(lang, 'Bloqué', 'مُعطَّل', 'Stalled') : '0'}
        </text>
        {/* capteurs Hall → MCU */}
        {[0, 1, 2].map((j) => {
          const bad = fault === 'hall-fail' && j === 1;
          const x = 668 + j * 26;
          const on = live && hall[j] > 0.5;
          return (
            <g key={j}>
              <rect x={x - 10} y={214} width={20} height={16} rx={3} className={bad ? BAD : on ? 'fill-violet-200 stroke-violet-500 dark:fill-violet-900' : BOX} strokeWidth={1.2} />
              <text x={x} y={225} textAnchor="middle" className={`${bad ? 'fill-rose-600' : TXT} text-[8px] font-bold`}>{on ? '1' : '0'}</text>
              <text x={x} y={242} textAnchor="middle" className={`${SUB} text-[7px]`}>H_{'ABC'[j]}</text>
            </g>
          );
        })}
        <rect x={656} y={252} width={76} height={9} rx={1.5} className="fill-stone-800 stroke-stone-600" strokeWidth={0.8} />
        {[668, 694, 720].map((x) => (
          <rect key={x} x={x - 2} y={254.5} width={4} height={4} className="fill-amber-300" />
        ))}
        <Ref x={738} y={260} t="J3" />
        <Ref x={MX - 58} y={MY - 54} t="M1" a="end" />
        <path d="M668 246 V286 H300 M694 246 V282 H300 M720 246 V278 H300" fill="none" className="stroke-violet-500" strokeWidth={1} strokeDasharray="3 2" />
        <rect x={218} y={270} width={86} height={22} rx={3} className="fill-white stroke-violet-500 dark:fill-stone-900" strokeWidth={1.3} />
        <text x={261} y={285} textAnchor="middle" className="fill-violet-700 dark:fill-violet-300 text-[9px] font-bold">
          U4 · MCU · {s >= 0 ? `${tr(lang, 'pas', 'خطوة', 'step')} ${s}` : '✕'}
        </text>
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
          <button key={j} type="button" onClick={() => (setPlay(false), setK(m.k))} className={`${BTN} ${!play && k === m.k ? 'bg-teal-600 border-teal-600 text-white' : OFF}`}>
            {m.t[lang]}
          </button>
        ))}
        <span className="ms-auto font-mono-num text-[11px] text-stone-500" dir="ltr">
          θ {th.toFixed(0)}°
        </span>
      </div>
      <p className="mt-1.5 text-xs text-stone-700 dark:text-stone-200" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        {!live ? sim.status[lang] : s < 0 ? tr(lang, 'Code Hall invalide (000) : le MCU coupe les pilotes pendant ce secteur.', 'رمز Hall غير صالح (000): يقطع المتحكّم المشغّلات خلال هذا القطاع.', 'Invalid Hall code (000): the MCU switches the drivers off during this sector.') : mk && !play ? mk.d[lang] : sim.status[lang]}
      </p>
    </div>
  );
};
