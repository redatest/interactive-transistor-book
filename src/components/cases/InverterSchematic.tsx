import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { BiText, Lang, tr } from '../../types';
import { fmtA, InvSimParams, InvSimReadout, nearOn } from '../../utils/inverterPhysics';
import { Ic, Ref, Term } from './SchParts';

// Schéma de l'onduleur (viewBox 760 × 300) : batterie → push-pull (groupes de MOSFET A et B, pinces RCD)
// → transformateur à point milieu → redresseur → bus 360 V → pont en H 4 × IRF840 → filtre LC → charge.
// Le lecteur parcourt une période de 50 Hz ; le push-pull alterne A/B à chaque pas.

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });
const STROKE = 'stroke-stone-500 dark:stroke-stone-400';
const TXT = 'fill-stone-800 dark:fill-stone-100';
const SUB = 'fill-stone-500 dark:fill-stone-400';
const BOX = 'fill-stone-100 stroke-stone-600 dark:fill-stone-800 dark:stroke-stone-300';
const BAD = 'fill-rose-50 stroke-rose-500 dark:fill-rose-950/50';

const Fet: React.FC<{ x: number; y: number; label: string; on: boolean; hot?: boolean }> = ({ x, y, label, on, hot }) => (
  <g>
    {on && <circle cx={x} cy={y} r={17} fill={hot ? '#ef4444' : '#f97316'} opacity={0.35} />}
    <rect x={x - 12} y={y - 15} width={24} height={30} rx={3} className={hot ? BAD : BOX} strokeWidth={1.4} />
    <line x1={x - 4} y1={y - 9} x2={x - 4} y2={y + 9} className="stroke-stone-700 dark:stroke-stone-200" strokeWidth={1.6} />
    <line x1={x} y1={y - 9} x2={x} y2={y + 9} className="stroke-stone-700 dark:stroke-stone-200" strokeWidth={1.6} strokeDasharray="4 2" />
    <text x={x + 16} y={y + 3} className={`${hot ? 'fill-rose-600 dark:fill-rose-400' : TXT} text-[9px] font-bold`}>
      {label}
    </text>
  </g>
);

interface Props {
  params: InvSimParams;
  sim: InvSimReadout;
  lang: Lang;
}

export const InverterSchematic: React.FC<Props> = ({ params, sim, lang }) => {
  const w = sim.wave;
  const n = w.t.length;
  const marks = [
    { k: nearOn(w.vab, Math.round(n * 0.25), 1), t: bi('Crête positive', 'القمّة الموجبة', 'Positive peak'), d: bi('Alternance positive : Q3 (haut A) et Q6 (bas B) découpent, v_AB vaut 0 ou +360 V ; le courant traverse L1 de gauche à droite.', 'نصف الموجة الموجب: يقطّع Q3 (أعلى A) وQ6 (أسفل B)، ويساوي v_AB ‏0 أو ‎+360 V؛ يعبر التيار L1 من اليسار إلى اليمين.', 'Positive half-cycle: Q3 (high A) and Q6 (low B) chop, v_AB is 0 or +360 V; current flows through L1 from left to right.') },
    { k: Math.round(n * 0.5) % n, t: bi('Passage par zéro', 'المرور بالصفر', 'Zero crossing'), d: bi('Près du zéro, les impulsions sont très étroites : v_AB reste presque toujours à 0 et le filtre fournit la tension.', 'قرب الصفر تكون النبضات ضيّقة جداً: يبقى v_AB عند 0 تقريباً دائماً ويقدّم المرشّح الجهد.', 'Near zero, the pulses are very narrow: v_AB stays at 0 almost all the time and the filter supplies the voltage.') },
    { k: nearOn(w.vab, Math.round(n * 0.75), -1), t: bi('Crête négative', 'القمّة السالبة', 'Negative peak'), d: bi('Alternance négative : Q5 (haut B) et Q4 (bas A) prennent le relais, v_AB vaut 0 ou −360 V.', 'نصف الموجة السالب: يتسلّم Q5 (أعلى B) وQ4 (أسفل A)، ويساوي v_AB ‏0 أو −360 V.', 'Negative half-cycle: Q5 (high B) and Q4 (low A) take over, v_AB is 0 or −360 V.') },
  ];
  const [k, setK] = useState(marks[0].k);
  const [tick, setTick] = useState(0);
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (!play) return;
    const id = window.setInterval(() => {
      setK((x) => (x + Math.max(1, Math.round(n / 90))) % n);
      setTick((x) => x + 1);
    }, 70);
    return () => window.clearInterval(id);
  }, [play, n]);
  const i = Math.min(k, n - 1);
  const running = sim.mode !== 'lvc' && sim.mode !== 'overload' && sim.mode !== 'overheat';
  const vab = w.vab[i] ?? 0;
  const vo = w.vo[i] ?? 0;
  const iL = w.iL[i] ?? 0;
  const ref = w.ref[i] ?? 0;
  const loadOn = params.pload > 0.5;
  // états du pont (SPWM unipolaire) : v_AB > 0 → Q3 + Q6, v_AB < 0 → Q5 + Q4, v_AB = 0 → roue libre par le bas
  const q3 = running && vab > 1;
  const q5 = running && vab < -1;
  const q4 = running && !q3;
  const q6 = running && !q5;
  const side: 'A' | 'B' = tick % 2 === 0 ? 'A' : 'B';
  const fault = params.fault;
  const stFlash = fault === 'shoot-through' && tick % 3 === 0;
  const npar = params.npar;
  const v = sim.v;
  const hot = v.fets.reduce((a, b) => (b.tj > a.tj ? b : a), v.fets[0]);
  const ppOn = running && v.iIn > 0.5;
  const flowCls = (on: boolean, rev = false) => `${on ? 'inv-live' : ''} ${rev ? 'inv-rev' : ''}`;
  // trajets du courant primaire
  const pathA = 'M62 150 H170 V150 M170 150 H190 V70 H156 M100 80 H14 V270 H40';
  const pathB = 'M62 150 H190 V230 H156 M128 247 V270 H40';
  // mini oscillogramme (v_out sur la période)
  const vmax = Math.max(1, ...w.vo.map(Math.abs));
  const px = (j: number) => 668 + (86 * j) / n;
  const py = (y: number) => 236 - (26 * y) / vmax;
  const path = w.vo.map((y, j) => `${j ? 'L' : 'M'}${px(j).toFixed(1)} ${py(y).toFixed(1)}`).join(' ');
  const BTN = 'px-2 py-1 rounded-md text-[11px] font-semibold border cursor-pointer';
  const OFF = 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200';
  const mk = marks.find((m) => m.k === k);
  const groupLabel = (s: 'A' | 'B') => Array.from({ length: npar }, (_, j) => `Q${j + 1}${s}`).join('·');
  return (
    <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-3" dir="ltr">
      <style>{`@keyframes invflow{to{stroke-dashoffset:-20}} .inv-live{stroke-dasharray:7 5;animation:invflow .7s linear infinite} .inv-rev{animation-direction:reverse}`}</style>
      <svg viewBox="0 0 760 300" className="w-full h-auto" role="img" aria-label={tr(lang, 'Schéma de l’onduleur 12 V → 230 V', 'مخطط العاكس 12 V ← 230 V', '12 V → 230 V inverter schematic')}>
        {/* ---------- étage push-pull ---------- */}
        <path d="M62 150 H190 M190 70 H156 M100 80 H14 V270 H210 M190 230 H156 M128 247 V270 M40 172 V270" fill="none" className={STROKE} strokeWidth={1.8} />
        {ppOn && <path d={side === 'A' ? pathA : pathB} fill="none" className={`stroke-orange-500 ${flowCls(true)}`} strokeWidth={3} />}
        {/* batterie */}
        <rect x={22} y={128} width={36} height={44} rx={4} className="fill-white stroke-stone-600 dark:fill-stone-900 dark:stroke-stone-300" strokeWidth={1.6} />
        <line x1={30} y1={143} x2={50} y2={143} className="stroke-stone-700 dark:stroke-stone-200" strokeWidth={2.4} />
        <line x1={34} y1={152} x2={46} y2={152} className="stroke-stone-700 dark:stroke-stone-200" strokeWidth={1.4} />
        <text x={40} y={122} textAnchor="middle" className={`${TXT} text-[10px] font-bold`}>{params.vbat.toFixed(1)} V</text>
        <text x={40} y={186} textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 text-[9px] font-bold">{fmtA(v.iIn)}</text>
        <text x={64} y={145} className={`${SUB} text-[8px]`}>+</text>
        <Term x={80} y={150} />
        <Term x={40} y={205} />
        <Ref x={80} y={140} t="J1" a="middle" />
        {/* groupes de MOSFET */}
        <rect x={100} y={53} width={56} height={34} rx={4} className={fault === 'fet-open' ? BAD : BOX} strokeWidth={1.4} />
        {ppOn && side === 'A' && <rect x={98} y={51} width={60} height={38} rx={5} fill="#f97316" opacity={0.18} />}
        <text x={128} y={67} textAnchor="middle" className={`${TXT} text-[8px] font-bold`}>{groupLabel('A')}</text>
        <text x={128} y={79} textAnchor="middle" className={`${SUB} text-[8px]`}>{npar} × IRF3205</text>
        {fault === 'fet-open' && <text x={128} y={98} textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[8px] font-bold">{npar > 1 ? `Q${npar}A : G ✕` : 'Q1A : G ✕'}</text>}
        <rect x={100} y={213} width={56} height={34} rx={4} className={BOX} strokeWidth={1.4} />
        {ppOn && side === 'B' && <rect x={98} y={211} width={60} height={38} rx={5} fill="#f97316" opacity={0.18} />}
        <text x={128} y={227} textAnchor="middle" className={`${TXT} text-[8px] font-bold`}>{groupLabel('B')}</text>
        <text x={128} y={239} textAnchor="middle" className={`${SUB} text-[8px]`}>{npar} × IRF3205</text>
        {/* SG3525 */}
        <rect x={96} y={164} width={64} height={24} rx={3} className="fill-white stroke-violet-500 dark:fill-stone-900" strokeWidth={1.3} />
        <text x={128} y={180} textAnchor="middle" className="fill-violet-700 dark:fill-violet-300 text-[9px] font-bold"><tspan className="fill-sky-700 dark:fill-sky-300">U1</tspan> · SG3525</text>
        <path d="M110 164 V87 M110 188 V213" fill="none" className="stroke-violet-500" strokeWidth={1} strokeDasharray="3 2" />
        {/* pinces RCD */}
        {[{ y: 30, yw: 70 }, { y: 250, yw: 230 }].map((c, j) => (
          <g key={j}>
            <line x1={176} y1={c.yw} x2={176} y2={c.y + (j ? 0 : 14)} className={STROKE} strokeWidth={1.2} />
            <rect x={146} y={c.y} width={60} height={14} rx={2} className={fault === 'no-clamp' ? BAD : 'fill-white stroke-stone-500 dark:fill-stone-900 dark:stroke-stone-400'} strokeWidth={1.2} />
            <text x={176} y={c.y + 10} textAnchor="middle" className={`${fault === 'no-clamp' ? 'fill-rose-600 dark:fill-rose-400' : SUB} text-[7px] font-bold`}>{j ? 'D6 · C2 · R2' : 'D5 · C1 · R1'}</text>
            {fault === 'no-clamp' && <line x1={146} y1={c.y + 16} x2={206} y2={c.y - 2} stroke="#e11d48" strokeWidth={2} />}
          </g>
        ))}
        <text x={176} y={22} textAnchor="middle" className={`${fault === 'no-clamp' ? 'fill-rose-600 dark:fill-rose-400' : 'fill-rose-500 dark:fill-rose-400'} text-[9px] font-bold`}>V_DS {v.vdsPk.toFixed(0)} V</text>
        {/* transformateur */}
        <path d="M200 70 q-12 10 0 20 q-12 10 0 20 q-12 10 0 20 q-12 10 0 20 q-12 10 0 20 q-12 10 0 20 q-12 10 0 20 q-12 10 0 20" fill="none" className="stroke-stone-700 dark:stroke-stone-200" strokeWidth={1.8} />
        <path d="M190 70 H200 M190 150 H200 M190 230 H200" fill="none" className={STROKE} strokeWidth={1.8} />
        <line x1={212} y1={62} x2={212} y2={238} className="stroke-stone-700 dark:stroke-stone-200" strokeWidth={1.6} />
        <line x1={217} y1={62} x2={217} y2={238} className="stroke-stone-700 dark:stroke-stone-200" strokeWidth={1.6} />
        <path d="M229 70 q12 10 0 20 q12 10 0 20 q12 10 0 20 q12 10 0 20 q12 10 0 20 q12 10 0 20 q12 10 0 20 q12 10 0 20" fill="none" className="stroke-stone-700 dark:stroke-stone-200" strokeWidth={1.8} />
        <text x={240} y={284} textAnchor="middle" className={`${TXT} text-[9px] font-bold`}><tspan className="fill-sky-700 dark:fill-sky-300">TR1</tspan> 2+2 : 80</text>
        <text x={214} y={50} textAnchor="middle" className={`${SUB} text-[8px]`}>D {(v.d * 100).toFixed(1)} %</text>
        {/* redresseur + bus */}
        <path d="M229 70 H245 V135 H258 M229 230 H245 V165 H258 M312 135 H330 V60 H640 M312 165 H330 V250 H640" fill="none" className={STROKE} strokeWidth={1.6} />
        <rect x={258} y={124} width={54} height={52} rx={4} className={BOX} strokeWidth={1.4} />
        <text x={285} y={147} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[9px] font-bold">D1–D4</text>
        <text x={285} y={160} textAnchor="middle" className={`${SUB} text-[8px]`}>UF5408</text>
        <path d="M360 60 V150 M360 160 V250" fill="none" className={STROKE} strokeWidth={1.4} />
        <line x1={348} y1={150} x2={372} y2={150} className="stroke-stone-700 dark:stroke-stone-200" strokeWidth={2.2} />
        <path d="M348 162 q12 -6 24 0" fill="none" className="stroke-stone-700 dark:stroke-stone-200" strokeWidth={2.2} />
        <Ref x={378} y={132} t="C3" />
        <text x={378} y={143} className={`${SUB} text-[8px]`}>100 µF</text>
        <text x={378} y={176} className="fill-indigo-600 dark:fill-indigo-400 text-[11px] font-bold">{v.vBus.toFixed(0)} V</text>
        {/* ---------- pont en H ---------- */}
        <path d="M430 60 V100 M430 130 V180 M430 210 V250 M640 60 V100 M640 130 V180 M640 210 V250" fill="none" className={STROKE} strokeWidth={1.6} />
        <Fet x={430} y={115} label="Q3" on={q3 || stFlash} hot={stFlash} />
        <Fet x={430} y={195} label="Q4" on={q4 || stFlash} hot={stFlash} />
        <Fet x={640} y={115} label="Q5" on={q5} />
        <Fet x={640} y={195} label="Q6" on={q6} />
        <text x={430} y={50} textAnchor="middle" className={`${SUB} text-[9px] font-bold`}>A</text>
        <text x={640} y={50} textAnchor="middle" className={`${SUB} text-[9px] font-bold`}>B</text>
        <text x={535} y={50} textAnchor="middle" className={`${SUB} text-[8px]`}>4 × IRF840 · {(params.fsw / 1e3).toFixed(0)} kHz</text>
        <path d="M470 82 H446 V104 M520 82 H545 V70 H658 V104" fill="none" className="stroke-violet-400" strokeWidth={0.9} strokeDasharray="3 2" />
        <Ic x={470} y={72} w={50} h={22} refd="U2" part="EGS002" active={running} />
        {/* filtre LC + charge */}
        <path d="M430 155 H455 M515 155 H530 M530 155 V200 H562 M578 200 H625 V155 H640 M530 155 V110 H560 M600 110 H625 V155" fill="none" className={STROKE} strokeWidth={1.6} />
        {running && loadOn && <path d="M430 155 H455 M515 155 H530 V110 H560 M600 110 H625 V155 H640" fill="none" className={`${iL >= 0 ? 'stroke-orange-500' : 'stroke-sky-500'} ${flowCls(true, iL < 0)}`} strokeWidth={2 + 2 * Math.min(1, Math.abs(iL) / Math.max(0.1, ...w.iL.map(Math.abs)))} />}
        <path d="M455 155 q7.5 -12 15 0 q7.5 -12 15 0 q7.5 -12 15 0 q7.5 -12 15 0" fill="none" className="stroke-stone-700 dark:stroke-stone-200" strokeWidth={1.8} />
        <text x={485} y={175} textAnchor="middle" className={`${TXT} text-[9px]`}><tspan className="fill-sky-700 dark:fill-sky-300 font-bold">L1</tspan> 2 mH</text>
        <line x1={562} y1={190} x2={562} y2={210} className="stroke-stone-700 dark:stroke-stone-200" strokeWidth={2.2} />
        <line x1={578} y1={190} x2={578} y2={210} className="stroke-stone-700 dark:stroke-stone-200" strokeWidth={2.2} />
        <text x={570} y={225} textAnchor="middle" className={`${TXT} text-[9px]`}><tspan className="fill-sky-700 dark:fill-sky-300 font-bold">C5</tspan> 2,2 µF</text>
        <rect x={560} y={100} width={40} height={20} rx={3} className={loadOn ? 'fill-amber-50 stroke-amber-600 dark:fill-amber-950/40 dark:stroke-amber-400' : 'fill-white stroke-stone-400 dark:fill-stone-900 dark:stroke-stone-500'} strokeWidth={1.4} />
        <text x={580} y={114} textAnchor="middle" className={`${TXT} text-[9px] font-bold`}>{params.pload} W</text>
        <text x={580} y={93} textAnchor="middle" className="fill-sky-600 dark:fill-sky-300 text-[10px] font-bold">v_out {vo.toFixed(0)} V</text>
        <text x={485} y={140} textAnchor="middle" className="fill-orange-600 dark:fill-orange-400 text-[10px] font-bold">v_AB {vab.toFixed(0)} V</text>
        <text x={485} y={232} textAnchor="middle" className="fill-orange-600 dark:fill-orange-400 text-[9px]">i_L {fmtA(iL)}</text>
        <Term x={546} y={110} />
        <Term x={614} y={110} />
        <Ref x={546} y={128} t="J2" a="middle" />
        {/* mini oscillogramme */}
        <rect x={662} y={200} width={94} height={72} rx={6} className="fill-stone-950/90 stroke-stone-700" strokeWidth={1} />
        <line x1={668} y1={236} x2={754} y2={236} stroke="#94a3b8" strokeOpacity={0.5} strokeWidth={0.8} />
        <path d={path} fill="none" stroke="#38bdf8" strokeWidth={1.5} />
        <line x1={px(i)} y1={204} x2={px(i)} y2={268} stroke="#a855f7" strokeWidth={1.2} />
        <text x={668} y={210} className="fill-stone-300 text-[8px]">v_out</text>
        <text x={700} y={66} className={`${TXT} text-[9px]`}>m = {v.m.toFixed(2)}</text>
        <text x={700} y={80} className={`${SUB} text-[9px]`}>ref {ref.toFixed(2)}</text>
        <text x={700} y={100} className={`${hot.tj > 120 ? 'fill-rose-600 dark:fill-rose-400' : SUB} text-[9px]`}>T_j {hot.name} {hot.tj.toFixed(0)} °C</text>
        <text x={700} y={114} className={`${v.tjHb > 120 ? 'fill-rose-600 dark:fill-rose-400' : SUB} text-[9px]`}>T_j pont {v.tjHb.toFixed(0)} °C</text>
        {!running && (
          <text x={535} y={290} textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[11px] font-bold">
            {tr(lang, 'ONDULEUR À L’ARRÊT', 'العاكس متوقّف', 'INVERTER STOPPED')}
          </text>
        )}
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
          <button key={j} type="button" onClick={() => (setPlay(false), setK(m.k))} className={`${BTN} ${m.k === k ? 'bg-cyan-600 border-cyan-600 text-white' : OFF}`}>
            {m.t[lang]}
          </button>
        ))}
      </div>
      <p className="mt-1.5 text-xs text-stone-700 dark:text-stone-200" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        {mk && running && params.fault === 'none' ? mk.d[lang] : sim.status[lang]}
      </p>
    </div>
  );
};
