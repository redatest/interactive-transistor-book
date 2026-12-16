import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { BiText, Lang, tr } from '../../types';
import { BM, BmSimParams, BmSimReadout } from '../../utils/bmsPhysics';
import { Header, Ref, Term } from './SchParts';

// Schéma du BMS 3S / 4S (viewBox 760 × 300) : cellules en série à gauche, une résistance d'équilibrage de 39 Ω
// commutée par cellule, AFE (type BQ76920) qui mesure chaque nœud et le shunt de 1 mΩ, puis MOSFET DSG et CHG
// tête-bêche sur le retour (−) vers le chargeur ou la charge. Fusible commandé (protection secondaire) sur le +.

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });
const STROKE = 'stroke-stone-500 dark:stroke-stone-400';
const INK = 'stroke-stone-700 dark:stroke-stone-200';
const TXT = 'fill-stone-800 dark:fill-stone-100';
const SUB = 'fill-stone-500 dark:fill-stone-400';
const CELL_COL = ['#f43f5e', '#0ea5e9', '#10b981', '#f59e0b'];

interface Props {
  params: BmSimParams;
  sim: BmSimReadout;
  lang: Lang;
}

const Fet: React.FC<{ x: number; y: number; name: string; on: boolean; bad?: boolean; flip?: boolean }> = ({ x, y, name, on, bad, flip }) => (
  <g>
    {on && <rect x={x - 22} y={y - 15} width={44} height={30} rx={6} fill="#14b8a6" opacity={0.22} />}
    <rect x={x - 18} y={y - 11} width={36} height={22} rx={3} className={bad ? 'fill-rose-50 stroke-rose-500 dark:fill-rose-950/40' : 'fill-white stroke-stone-600 dark:fill-stone-900 dark:stroke-stone-300'} strokeWidth={1.4} />
    <line x1={x - 8} y1={y - 6} x2={x + 8} y2={y - 6} className={INK} strokeWidth={1.6} />
    <line x1={x - 8} y1={y - 2} x2={x + 8} y2={y - 2} className={INK} strokeWidth={1.6} strokeDasharray={on ? undefined : '3 2'} />
    {/* diode interne */}
    <path d={flip ? `M${x - 4} ${y + 7} l8 -4 v8 z` : `M${x + 4} ${y + 7} l-8 -4 v8 z`} className="fill-stone-500 dark:fill-stone-400" />
    <text x={x} y={y + 26} textAnchor="middle" className={`${bad ? 'fill-rose-600 dark:fill-rose-400' : TXT} text-[9px] font-bold`}>{name}</text>
  </g>
);

export const BmsSchematic: React.FC<Props> = ({ params, sim, lang }) => {
  const W = sim.wave;
  const nW = Math.max(1, W.t.length);
  const marks: { k: number; t: BiText }[] = [
    { k: 0, t: bi('Début', 'البداية', 'Start') },
    { k: Math.round((nW - 1) / 2), t: bi('Milieu', 'المنتصف', 'Middle') },
    { k: nW - 1, t: bi('Fin', 'النهاية', 'End') },
  ];
  const [k, setK] = useState(0);
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (!play) return;
    const id = window.setInterval(() => setK((x) => (x + Math.max(1, Math.round(nW / 30))) % nW), 250);
    return () => window.clearInterval(id);
  }, [play, nW]);
  const kk = Math.min(k, nW - 1);
  const v = sim.v;
  const n = v.n;
  const chg = params.op === 'charge';
  const mode = sim.mode;
  const atEnd = kk === nW - 1;
  const instant = mode === 'ocd' || mode === 'scd';
  // états des MOSFET : coupure à la fin selon la protection déclenchée
  const fetShort = params.fault === 'chg-fet-short';
  const chgOff = atEnd && (mode === 'ov' || mode === 'fuse') && !fetShort;
  const dsgOff = (atEnd && mode === 'uv') || instant;
  const fuseOpen = atEnd && mode === 'fuse';
  const ip = instant ? 0 : (W.ip[kk] ?? 0);
  const flowing = !fuseOpen && Math.abs(ip) > 1e-3 && !(atEnd && mode !== 'timeout');
  const vCell = W.v.map((a) => a[kk] ?? 0);
  const ib = W.ib.map((a) => a[kk] ?? 0);
  const vPack = W.vp[kk] ?? 0;

  // géométrie des cellules : B− en bas (y 250), B+ en haut (y 50)
  const yTop = 50;
  const yBot = 250;
  const h = (yBot - yTop) / n;
  const yNode = (j: number) => yBot - j * h; // nœud j = B_j (B0 = B−)
  const cells = Array.from({ length: n }, (_, j) => ({ j, yc: (yNode(j) + yNode(j + 1)) / 2 }));

  // mini-tracé des tensions de cellule
  const tEnd = Math.max(1e-3, W.t[nW - 1] ?? 1);
  const px = (t: number) => 432 + (236 * t) / tEnd;
  const py = (x: number) => 196 - (104 * (x - 2.7)) / (4.4 - 2.7);
  const paths = W.v.map((a) => a.map((x, j) => `${j ? 'L' : 'M'}${px(W.t[j]).toFixed(1)} ${py(x).toFixed(1)}`).join(' '));
  const BTN = 'px-2 py-1 rounded-md text-[11px] font-semibold border cursor-pointer';
  const OFF = 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200';
  const loadLbl = chg ? tr(lang, 'Chargeur', 'الشاحن', 'Charger') : tr(lang, 'Charge', 'الحمل', 'Load');
  const tMin = W.t[kk] ?? 0;
  const live = (rev: boolean) => `bm-live${rev ? ' bm-rev' : ''}`;

  return (
    <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-3" dir="ltr">
      <style>{`@keyframes bmflow{to{stroke-dashoffset:-20}} .bm-live{stroke-dasharray:7 5;animation:bmflow .8s linear infinite} .bm-rev{animation-direction:reverse}`}</style>
      <svg viewBox="0 0 760 300" className="w-full h-auto" role="img" aria-label={tr(lang, 'Schéma du BMS', 'مخطط BMS', 'BMS schematic')}>
        {/* fils principaux */}
        <path d={`M110 ${yTop} V36 H330 M362 36 H720 V132 M720 168 V270 H546 M510 270 H446 M410 270 H360 M310 270 H110 V${yBot}`} fill="none" className={STROKE} strokeWidth={1.8} />
        {flowing && (
          <path d={`M110 ${yBot} V270 H720 V168 M720 132 V36 H110 V${yTop}`} fill="none" className={`stroke-teal-500 ${live(chg)}`} strokeWidth={2.6} />
        )}
        {/* cellules */}
        {cells.map(({ j, yc }) => (
          <g key={j}>
            <line x1={110} y1={yNode(j + 1)} x2={110} y2={yc - 6} className={STROKE} strokeWidth={1.8} />
            <line x1={110} y1={yc + 6} x2={110} y2={yNode(j)} className={STROKE} strokeWidth={1.8} />
            <line x1={92} y1={yc - 6} x2={128} y2={yc - 6} stroke={CELL_COL[j]} strokeWidth={2.6} />
            <line x1={100} y1={yc + 6} x2={120} y2={yc + 6} stroke={CELL_COL[j]} strokeWidth={4} />
            <text x={86} y={yc - 2} textAnchor="end" className={`${TXT} text-[9px] font-bold`}>{`C${j + 1}`}</text>
            <text x={86} y={yc + 10} textAnchor="end" className="text-[9px] font-bold" fill={CELL_COL[j]}>{`${vCell[j].toFixed(3)} V`}</text>
            {params.fault === 'cell-weak' && j === 1 && <text x={86} y={yc + 21} textAnchor="end" className="fill-rose-600 dark:fill-rose-400 text-[8px] font-bold">2,1 Ah</text>}
            {/* équilibrage */}
            <line x1={110} y1={yNode(j + 1)} x2={190} y2={yNode(j + 1)} className={STROKE} strokeWidth={1.2} />
            {ib[j] > 0.5 && <rect x={178} y={yc - 18} width={24} height={36} rx={4} fill="#f59e0b" opacity={0.35} />}
            <rect x={185} y={yc - 15} width={10} height={13} rx={1} className={params.fault === 'bal-stuck' && j === BM.stuckCell ? 'fill-rose-50 stroke-rose-500 dark:fill-rose-950/40' : 'fill-white stroke-stone-600 dark:fill-stone-900 dark:stroke-stone-300'} strokeWidth={1.2} />
            <rect x={184} y={yc + 2} width={12} height={12} rx={2} className={params.fault === 'bal-stuck' && j === BM.stuckCell ? 'fill-rose-50 stroke-rose-500 dark:fill-rose-950/40' : 'fill-stone-100 stroke-stone-600 dark:fill-stone-800 dark:stroke-stone-300'} strokeWidth={1.2} />
            <line x1={187} y1={yc + 5} x2={187} y2={yc + 11} className="stroke-stone-700 dark:stroke-stone-200" strokeWidth={1.2} />
            <line x1={190} y1={yc + 5} x2={190} y2={yc + 11} className="stroke-stone-700 dark:stroke-stone-200" strokeWidth={1.2} strokeDasharray={ib[j] > 0.5 ? undefined : '2 1'} />
            <line x1={190} y1={yNode(j + 1)} x2={190} y2={yc - 15} className={STROKE} strokeWidth={1.2} />
            <line x1={190} y1={yc - 2} x2={190} y2={yc + 2} className={STROKE} strokeWidth={1.2} />
            <line x1={190} y1={yc + 14} x2={190} y2={yNode(j)} className={STROKE} strokeWidth={1.2} />
            <Ref x={199} y={yc - 6} t={`R${j + 1}`} />
            <text x={214} y={yc - 6} className={`${ib[j] > 0.5 ? 'fill-amber-600 dark:fill-amber-400 font-bold' : SUB} text-[7px]`}>{ib[j] > 0.5 ? `${ib[j].toFixed(0)} mA` : '39 Ω'}</text>
            <Ref x={199} y={yc + 11} t={`Q${j + 1}`} bad={params.fault === 'bal-stuck' && j === BM.stuckCell} />
            {/* fil de mesure vers l'AFE */}
            <line x1={190} y1={yNode(j + 1)} x2={260} y2={yNode(j + 1)} className="stroke-violet-400" strokeWidth={0.8} strokeDasharray="2 2" />
          </g>
        ))}
        <line x1={110} y1={yBot} x2={190} y2={yBot} className={STROKE} strokeWidth={1.2} />
        <line x1={190} y1={yBot} x2={260} y2={yBot} className="stroke-violet-400" strokeWidth={0.8} strokeDasharray="2 2" />
        {/* AFE */}
        <rect x={260} y={64} width={64} height={176} rx={4} className="fill-violet-50 stroke-violet-500 dark:fill-violet-950/40" strokeWidth={1.4} />
        <text x={292} y={128} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[9px] font-bold">U1</text>
        <text x={292} y={140} textAnchor="middle" className="fill-violet-700 dark:fill-violet-300 text-[10px] font-bold">AFE</text>
        <text x={292} y={153} textAnchor="middle" className="fill-violet-600 dark:fill-violet-400 text-[8px]">BQ76920</text>
        <text x={292} y={170} textAnchor="middle" className="fill-violet-600 dark:fill-violet-400 text-[8px]">{`OV ${BM.ov} V`}</text>
        <text x={292} y={181} textAnchor="middle" className="fill-violet-600 dark:fill-violet-400 text-[8px]">{`UV ${BM.uv} V`}</text>
        <Header x={244} y={yTop} n={n + 1} pitch={h} />
        <Ref x={244} y={yTop - 10} t="J2" a="middle" />
        <Term x={150} y={36} />
        <Term x={150} y={270} />
        <Ref x={150} y={28} t="J1" a="middle" />
        <Ref x={150} y={290} t="J1" a="middle" />
        <Term x={720} y={80} />
        <Term x={720} y={230} />
        <Ref x={710} y={83} t="J3" a="end" />
        {/* fusible commandé */}
        <rect x={330} y={30} width={32} height={12} rx={6} className={fuseOpen ? 'fill-rose-100 stroke-rose-500 dark:fill-rose-950/50' : 'fill-white stroke-stone-600 dark:fill-stone-900 dark:stroke-stone-300'} strokeWidth={1.3} />
        {fuseOpen && <line x1={336} y1={42} x2={356} y2={30} className="stroke-rose-600 dark:stroke-rose-400" strokeWidth={1.6} />}
        <text x={346} y={24} textAnchor="middle" className={`${fuseOpen ? 'fill-rose-600 dark:fill-rose-400 font-bold' : SUB} text-[8px]`}>{fuseOpen ? 'F1 ✕' : `F1 · ${BM.fuseV} V`}</text>
        <text x={110} y={24} textAnchor="middle" className="fill-sky-600 dark:fill-sky-300 text-[10px] font-bold">{`B+ ${vPack.toFixed(2)} V`}</text>
        {/* shunt, DSG, CHG */}
        <rect x={310} y={264} width={50} height={12} rx={1} className="fill-white stroke-stone-600 dark:fill-stone-900 dark:stroke-stone-300" strokeWidth={1.3} />
        <text x={335} y={292} textAnchor="middle" className={`${SUB} text-[8px]`}>{`R9 · 1 mΩ · ${(Math.abs(ip) * BM.rShunt * 1e3).toFixed(1)} mV`}</text>
        <line x1={335} y1={264} x2={335} y2={240} className="stroke-violet-400" strokeWidth={0.8} strokeDasharray="2 2" />
        <Fet x={428} y={270} name="Q8 · DSG" on={!dsgOff} />
        <Fet x={528} y={270} name={fetShort ? 'Q9 · CHG ✕' : 'Q9 · CHG'} on={fetShort || !chgOff} bad={fetShort} flip />
        <path d="M324 214 H428 V259 M324 228 H528 V259" fill="none" className="stroke-violet-400" strokeWidth={0.9} strokeDasharray="3 2" />
        {(dsgOff || chgOff) && (
          <text x={478} y={250} textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[9px] font-bold">{dsgOff ? (instant ? mode.toUpperCase() : 'DSG OFF') : 'CHG OFF'}</text>
        )}
        {/* chargeur / charge */}
        <rect x={704} y={132} width={32} height={36} rx={3} className="fill-teal-50 stroke-teal-500 dark:fill-teal-950/40" strokeWidth={1.4} />
        <text x={720} y={154} textAnchor="middle" className="fill-teal-700 dark:fill-teal-300 text-[9px] font-bold">{chg ? 'CC-CV' : 'R'}</text>
        <text x={720} y={124} textAnchor="middle" className={`${TXT} text-[9px] font-bold`}>{loadLbl}</text>
        <text x={720} y={184} textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 text-[9px] font-bold">{`${ip.toFixed(2)} A`}</text>
        <text x={720} y={30} textAnchor="middle" className={`${SUB} text-[8px]`}>P+</text>
        <text x={720} y={288} textAnchor="middle" className={`${SUB} text-[8px]`}>P−</text>
        {/* mini-tracé */}
        <rect x={426} y={62} width={248} height={140} rx={4} className="fill-stone-50 stroke-stone-300 dark:fill-stone-900 dark:stroke-stone-700" strokeWidth={1} />
        <line x1={432} y1={py(BM.ov)} x2={668} y2={py(BM.ov)} className="stroke-rose-600 dark:stroke-rose-400" strokeWidth={0.8} strokeDasharray="4 3" />
        <line x1={432} y1={py(BM.uv)} x2={668} y2={py(BM.uv)} className="stroke-slate-500 dark:stroke-slate-400" strokeWidth={0.8} strokeDasharray="4 3" />
        {!instant && paths.map((d, j) => <path key={j} d={d} fill="none" stroke={CELL_COL[j]} strokeWidth={1.3} />)}
        {!instant && <line x1={px(tMin)} y1={66} x2={px(tMin)} y2={198} className="stroke-stone-400" strokeWidth={0.8} />}
        <text x={432} y={74} className="fill-rose-600 dark:fill-rose-400 text-[8px] font-bold">OV</text>
        <text x={432} y={py(BM.uv) - 3} className="fill-slate-500 dark:fill-slate-300 text-[8px] font-bold">UV</text>
        <text x={668} y={74} textAnchor="end" className={`${SUB} text-[8px]`}>{`${tMin.toFixed(0)} / ${tEnd.toFixed(0)} min`}</text>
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
          <button key={j} type="button" onClick={() => (setPlay(false), setK(m.k))} className={`${BTN} ${!play && kk === m.k ? 'bg-teal-600 border-teal-600 text-white' : OFF}`}>
            {m.t[lang]}
          </button>
        ))}
      </div>
      <p className="mt-1.5 text-xs text-stone-700 dark:text-stone-200" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        {sim.status[lang]}
      </p>
    </div>
  );
};
