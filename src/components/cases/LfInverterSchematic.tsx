import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { BiText, Lang, tr } from '../../types';
import { fmtW, LF, LfSimParams, LfSimReadout } from '../../utils/lfInverterPhysics';
import { Ref, Res, Term } from './SchParts';

// Schéma de l'onduleur 600 W (viewBox 760 × 300) : batterie 24 V → fusible → condensateurs de bus → pont en H
// (S1/S2 bras A, S3/S4 bras B, chacun n × IRF3205) → primaire du transformateur 14 V : 230 V → C de sortie → charge.
// Trois états : alternance + (S1 découpe, S4 fermé), roue libre (S2 + S4), alternance − (S3 découpe, S2 fermé).

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });
const STROKE = 'stroke-stone-500 dark:stroke-stone-400';
const INK = 'stroke-stone-700 dark:stroke-stone-200';
const TXT = 'fill-stone-800 dark:fill-stone-100';
const SUB = 'fill-stone-500 dark:fill-stone-400';

interface Props {
  params: LfSimParams;
  sim: LfSimReadout;
  lang: Lang;
}

type Phase = 'pos' | 'fw' | 'neg';

const Sw: React.FC<{ x: number; y: number; name: string; n: number; on: boolean; bad?: boolean }> = ({ x, y, name, n, on, bad }) => (
  <g>
    {on && <rect x={x - 22} y={y - 17} width={44} height={34} rx={6} fill="#f97316" opacity={0.25} />}
    <rect x={x - 18} y={y - 13} width={36} height={26} rx={3} className={bad ? 'fill-rose-50 stroke-rose-500 dark:fill-rose-950/40' : 'fill-white stroke-stone-600 dark:fill-stone-900 dark:stroke-stone-300'} strokeWidth={1.4} />
    <line x1={x - 6} y1={y - 8} x2={x - 6} y2={y + 8} className={INK} strokeWidth={1.6} />
    <line x1={x - 2} y1={y - 8} x2={x - 2} y2={y + 8} className={INK} strokeWidth={1.6} strokeDasharray={on ? undefined : '3 2'} />
    <path d={`M${x + 4} ${y - 6} l4 6 l-4 6`} fill="none" className={INK} strokeWidth={1.2} />
    <text x={x + 24} y={y - 3} className={`${bad ? 'fill-rose-600' : TXT} text-[9px] font-bold`}>{name}</text>
    <text x={x + 24} y={y + 8} className={`${bad ? 'fill-rose-600' : SUB} text-[8px]`}>{bad ? `${n}× · ${'Q' + name.slice(1)}1 ✕` : `${n}× IRF3205`}</text>
    <text x={x + 24} y={y + 18} className="fill-sky-700 dark:fill-sky-300 text-[7px] font-bold" style={{ fontFamily: 'ui-monospace, monospace' }}>{n > 1 ? `Q${name.slice(1)}1…Q${name.slice(1)}${n}` : `Q${name.slice(1)}1`}</text>
  </g>
);

export const LfInverterSchematic: React.FC<Props> = ({ params, sim, lang }) => {
  const [ph, setPh] = useState<Phase>('pos');
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (!play) return;
    const seq: Phase[] = ['pos', 'fw', 'pos', 'fw', 'neg', 'fw'];
    let k = 0;
    const id = window.setInterval(() => {
      k = (k + 1) % seq.length;
      setPh(seq[k]);
    }, 650);
    return () => window.clearInterval(id);
  }, [play]);
  const v = sim.v;
  const run = sim.running;
  const s1 = run && ph === 'pos';
  const s2 = run && (ph === 'fw' || ph === 'neg');
  const s3 = run && ph === 'neg';
  const s4 = run && (ph === 'pos' || ph === 'fw');
  const capBad = params.fault === 'cap-dry';
  const coreBad = params.fault === 'dc-bias';
  // mini-oscillogramme
  const W = sim.wave;
  const iMax = Math.max(1, ...W.iP.map(Math.abs));
  const px = (t: number) => 506 + (228 * t) / 20;
  const pyV = (x: number) => 254 - (30 * x) / 380;
  const pyI = (x: number) => 254 - (30 * x) / iMax;
  const pV = W.t.map((t, k) => `${k ? 'L' : 'M'}${px(t).toFixed(1)} ${pyV(W.vOut[k]).toFixed(1)}`).join(' ');
  const pI = W.t.map((t, k) => `${k ? 'L' : 'M'}${px(t).toFixed(1)} ${pyI(W.iP[k]).toFixed(1)}`).join(' ');
  const marks: { id: Phase; t: BiText; d: BiText }[] = [
    {
      id: 'pos',
      t: bi('Alternance + (S1·S4)', 'نصف موجة + (S1·S4)', 'Half-cycle + (S1·S4)'),
      d: bi(
        `S1 découpe à ${(params.fSw / 1e3).toFixed(0)} kHz, S4 reste fermé : la batterie pousse le courant de A vers B dans le primaire. Rapport cyclique jusqu’à m = ${v.m.toFixed(2)} à la crête.`,
        `يقطّع S1 عند ${(params.fSw / 1e3).toFixed(0)} kHz ويبقى S4 مغلقاً: تدفع البطارية التيار من A إلى B في الابتدائي. نسبة الدور حتى m = ${v.m.toFixed(2)} عند الذروة.`,
        `S1 switches at ${(params.fSw / 1e3).toFixed(0)} kHz, S4 stays on: the battery drives current from A to B through the primary. Duty up to m = ${v.m.toFixed(2)} at the peak.`
      ),
    },
    {
      id: 'fw',
      t: bi('Roue libre (S2·S4)', 'عجلة حرّة (S2·S4)', 'Freewheel (S2·S4)'),
      d: bi(
        'Entre deux impulsions, S1 s’ouvre et S2 se ferme (redressement synchrone) : le courant du primaire tourne en boucle par S2 et S4, la tension du pont vaut 0.',
        'بين نبضتين ينفتح S1 وينغلق S2 (تقويم تزامني): يدور تيار الابتدائي في حلقة عبر S2 وS4، وجهد الجسر يساوي 0.',
        'Between pulses, S1 opens and S2 closes (synchronous rectification): the primary current circulates through S2 and S4, the bridge voltage is 0.'
      ),
    },
    {
      id: 'neg',
      t: bi('Alternance − (S3·S2)', 'نصف موجة − (S3·S2)', 'Half-cycle − (S3·S2)'),
      d: bi(
        'Le bras B prend le relais : S3 découpe, S2 reste fermé ; le courant traverse le primaire de B vers A. Les deux alternances doivent être parfaitement symétriques.',
        'يتسلّم الذراع B: يقطّع S3 ويبقى S2 مغلقاً؛ يعبر التيار الابتدائي من B إلى A. يجب أن يكون نصفا الموجة متناظرين تماماً.',
        'Leg B takes over: S3 switches, S2 stays on; current flows through the primary from B to A. Both half-cycles must be perfectly symmetrical.'
      ),
    },
  ];
  const mk = marks.find((m) => m.id === ph)!;
  const BTN = 'px-2 py-1 rounded-md text-[11px] font-semibold border cursor-pointer';
  const OFF = 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200';
  const HOP = 'H334 a6 6 0 0 1 12 0';
  const HOPR = 'H346 a6 6 0 0 0 -12 0';
  return (
    <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-3" dir="ltr">
      <style>{`@keyframes lfflow{to{stroke-dashoffset:-20}} .lf-live{stroke-dasharray:7 5;animation:lfflow .7s linear infinite}`}</style>
      <svg viewBox="0 0 760 300" className="w-full h-auto" role="img" aria-label={tr(lang, 'Schéma de l’onduleur 600 W', 'مخطط العاكس 600 W', '600 W inverter schematic')}>
        {/* fils */}
        <path
          d={`M60 40 H95 M125 40 H340 V72 M230 40 V72 M230 98 V202 M340 98 V202 M230 228 V260 M340 228 V260 M60 260 H180 M220 260 H340 M60 40 V128 M60 172 V260 M170 40 V138 M170 156 V260 M340 150 H400 V110 H440 M230 150 H275 V190 ${HOP} H440 M474 110 H640 V138 M474 190 H640 V172 M570 110 V138 M570 156 V190`}
          fill="none"
          className={STROKE}
          strokeWidth={1.8}
        />
        {/* chemins du courant */}
        {s1 && <path d={`M60 40 H230 V150 H275 V190 ${HOP} H440 V110 H400 V150 H340 V260 H60`} fill="none" className="stroke-orange-500 lf-live" strokeWidth={2.6} />}
        {run && ph === 'fw' && <path d={`M230 260 V150 H275 V190 ${HOP} H440 V110 H400 V150 H340 V260 H230`} fill="none" className="stroke-sky-500 lf-live" strokeWidth={2.6} />}
        {s3 && <path d={`M60 40 H340 V150 H400 V110 H440 V190 ${HOPR} H275 V150 H230 V260 H60`} fill="none" className="stroke-violet-500 lf-live" strokeWidth={2.6} />}
        {run && <path d="M474 110 H640 V138 M640 172 V190 H474" fill="none" className="stroke-orange-400 lf-live" strokeWidth={2} opacity={0.7} />}
        {/* batterie */}
        <line x1={44} y1={130} x2={76} y2={130} className={INK} strokeWidth={2.4} />
        <line x1={52} y1={138} x2={68} y2={138} className={INK} strokeWidth={2.4} />
        <line x1={44} y1={156} x2={76} y2={156} className={INK} strokeWidth={2.4} />
        <line x1={52} y1={164} x2={68} y2={164} className={INK} strokeWidth={2.4} />
        <path d="M60 138 V156 M60 164 V172" className={STROKE} strokeWidth={1.8} strokeDasharray="2 2" />
        <text x={84} y={136} className={`${TXT} text-[9px] font-bold`}>2 × 12 V</text>
        <text x={84} y={148} className="fill-sky-600 text-[10px] font-bold">{params.vBat.toFixed(1)} V</text>
        <text x={84} y={160} className="fill-amber-600 text-[9px] font-bold">{run ? `${v.iBatAvg.toFixed(1)} A` : '0 A'}</text>
        <Term x={60} y={80} />
        <Term x={60} y={220} />
        <Ref x={48} y={83} t="J1" a="end" />
        <Res x={260} y1={180} y2={220} horiz />
        <Ref x={200} y={252} t="R1" a="middle" />
        <text x={200} y={276} textAnchor="middle" className={`${SUB} text-[7px]`}>2 mΩ</text>
        <Term x={424} y={110} />
        <Term x={424} y={190} />
        <Ref x={424} y={206} t="J2" a="middle" />
        <text x={560} y={124} textAnchor="middle" className={`${SUB} text-[7px]`}>{tr(lang, 'hors carte (T1, C, charge)', 'خارج البطاقة (T1، C، الحمل)', 'off-board (T1, C, load)')}</text>
        {/* fusible */}
        <rect x={95} y={34} width={30} height={12} rx={6} className="fill-white stroke-stone-600 dark:fill-stone-900 dark:stroke-stone-300" strokeWidth={1.3} />
        <text x={110} y={28} textAnchor="middle" className={`${SUB} text-[8px]`}>{tr(lang, 'F1 60 A (câble)', 'F1 60 A (الكابل)', 'F1 60 A (cable)')}</text>
        {/* condensateurs de bus */}
        <line x1={158} y1={138} x2={182} y2={138} className={capBad ? 'stroke-rose-500' : INK} strokeWidth={2.4} />
        <path d="M158 156 Q170 149 182 156" fill="none" className={capBad ? 'stroke-rose-500' : INK} strokeWidth={2.4} />
        <Ref x={186} y={120} t="C1–C4" bad={capBad} />
        <text x={186} y={131} className={`${capBad ? 'fill-rose-600' : SUB} text-[8px]`}>4 × 2200 µF</text>
        <text x={186} y={170} className={`${capBad ? 'fill-rose-600 font-bold' : SUB} text-[8px]`}>ESR {((capBad ? LF.esrBad : LF.esr) * 1e3).toFixed(0)} mΩ</text>
        {/* pont en H */}
        <Sw x={230} y={85} name="S1" n={params.nPar} on={s1} bad={params.fault === 'gate-open'} />
        <Sw x={230} y={215} name="S2" n={params.nPar} on={s2} />
        <Sw x={340} y={85} name="S3" n={params.nPar} on={s3} />
        <Sw x={340} y={215} name="S4" n={params.nPar} on={s4} />
        <circle cx={230} cy={150} r={3} className="fill-stone-600 dark:fill-stone-300" />
        <circle cx={340} cy={150} r={3} className="fill-stone-600 dark:fill-stone-300" />
        <text x={222} y={146} textAnchor="end" className={`${TXT} text-[10px] font-bold`}>A</text>
        <text x={348} y={146} className={`${TXT} text-[10px] font-bold`}>B</text>
        <text x={280} y={20} textAnchor="middle" className="fill-violet-700 dark:fill-violet-300 text-[9px] font-bold"><tspan className="fill-sky-700 dark:fill-sky-300">U3</tspan> EG8010 → <tspan className="fill-sky-700 dark:fill-sky-300">U1 U2</tspan> IR2110</text>
        <text x={280} y={31} textAnchor="middle" className="fill-violet-600 dark:fill-violet-400 text-[8px]">{`SPWM ${(params.fSw / 1e3).toFixed(0)} kHz · m ${v.m.toFixed(2)}`}</text>
        {/* transformateur */}
        <path d="M440 110 q14 10 0 20 q14 10 0 20 q14 10 0 20 q14 10 0 20" fill="none" className={coreBad ? 'stroke-rose-500' : INK} strokeWidth={2} />
        <path d="M474 110 q-14 10 0 20 q-14 10 0 20 q-14 10 0 20 q-14 10 0 20" fill="none" className={coreBad ? 'stroke-rose-500' : INK} strokeWidth={2} />
        <line x1={455} y1={106} x2={455} y2={194} className={coreBad ? 'stroke-rose-500' : INK} strokeWidth={1.6} />
        <line x1={459} y1={106} x2={459} y2={194} className={coreBad ? 'stroke-rose-500' : INK} strokeWidth={1.6} />
        <text x={457} y={96} textAnchor="middle" className={`${coreBad ? 'fill-rose-600' : TXT} text-[9px] font-bold`}>T1 14 V : 230 V</text>
        <text x={520} y={207} textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[9px] font-bold">
          {`${v.iPrms.toFixed(1)} A eff · ${v.iPpk.toFixed(0)} A crête`}
        </text>
        {coreBad && <text x={457} y={84} textAnchor="middle" className="fill-rose-600 text-[8px] font-bold">{`I_DC ${v.idc.toFixed(1)} A · SAT`}</text>}
        {/* C de sortie et charge */}
        <line x1={558} y1={138} x2={582} y2={138} className={INK} strokeWidth={2.4} />
        <line x1={558} y1={156} x2={582} y2={156} className={INK} strokeWidth={2.4} />
        <text x={586} y={152} className={`${SUB} text-[8px]`}>4,7 µF</text>
        <rect x={630} y={138} width={20} height={34} rx={2} className="fill-orange-50 stroke-orange-500 dark:fill-orange-950/40" strokeWidth={1.4} />
        <text x={656} y={152} className={`${TXT} text-[9px] font-bold`}>{params.pLoad.toFixed(0)} W</text>
        <text x={656} y={164} className={`${SUB} text-[8px]`}>{`cos φ ${params.pf.toFixed(2)}`}</text>
        <text x={640} y={102} textAnchor="middle" className="fill-sky-600 text-[10px] font-bold">{run ? `${v.vOut.toFixed(0)} V~` : '0 V'}</text>
        <text x={640} y={204} textAnchor="middle" className={`${SUB} text-[8px]`}>{run ? `${fmtW(v.pOut)} · η ${(v.eta * 100).toFixed(1)} %` : sim.mode.toUpperCase()}</text>
        {/* mini-oscillogramme */}
        <rect x={500} y={220} width={240} height={70} rx={4} className="fill-stone-50 stroke-stone-300 dark:fill-stone-900 dark:stroke-stone-700" strokeWidth={1} />
        <line x1={506} y1={254} x2={734} y2={254} className="stroke-stone-300 dark:stroke-stone-700" strokeWidth={0.6} />
        {run && <path d={pV} fill="none" stroke="#0ea5e9" strokeWidth={1.3} />}
        {run && <path d={pI} fill="none" stroke="#f43f5e" strokeWidth={1.3} />}
        <text x={506} y={230} className="fill-sky-600 text-[8px] font-bold">v_out</text>
        <text x={734} y={230} textAnchor="end" className="fill-rose-600 text-[8px] font-bold">i_prim</text>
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
        {marks.map((m) => (
          <button key={m.id} type="button" onClick={() => (setPlay(false), setPh(m.id))} className={`${BTN} ${!play && ph === m.id ? 'bg-orange-600 border-orange-600 text-white' : OFF}`}>
            {m.t[lang]}
          </button>
        ))}
      </div>
      <p className="mt-1.5 text-xs text-stone-700 dark:text-stone-200" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        {run && !play ? mk.d[lang] : sim.status[lang]}
      </p>
    </div>
  );
};
