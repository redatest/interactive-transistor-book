import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { BiText, Lang, tr } from '../../types';
import { IN, InSimParams, InSimReadout } from '../../utils/inductionPhysics';
import { Cap, Choke, Ic, Ref, Term } from './SchParts';

// Schéma de la plaque à induction quasi-résonante (viewBox 760 × 300) : secteur, fusible, pont, petit C_bus,
// bobine plate ∥ C_r entre le bus + et le collecteur de l'IGBT (diode antiparallèle), commande + CTN du radiateur,
// casserole au-dessus de la bobine. À droite, un cycle de découpage à la crête du secteur : V_CE et i_L.

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });
const STROKE = 'stroke-stone-500 dark:stroke-stone-400';
const TXT = 'fill-stone-800 dark:fill-stone-100';
const SUB = 'fill-stone-500 dark:fill-stone-400';
const BOX = 'fill-white stroke-stone-600 dark:fill-stone-900 dark:stroke-stone-300';
const BAD = 'fill-rose-50 stroke-rose-500 dark:fill-rose-950/40';

interface Props {
  params: InSimParams;
  sim: InSimReadout;
  lang: Lang;
}

const PAN_LBL: Record<InSimParams['pan'], BiText> = {
  iron: bi('Fonte', 'حديد زهر', 'Cast iron'),
  steel: bi('Inox', 'فولاذ مقاوم', 'Stainless'),
  alu: bi('Aluminium', 'ألومنيوم', 'Aluminium'),
  none: bi('Aucune casserole', 'لا قِدر', 'No pan'),
};

export const InductionSchematic: React.FC<Props> = ({ params, sim, lang }) => {
  const W = sim.wave;
  const nW = Math.max(1, W.tc.length);
  const [k, setK] = useState(0);
  const [play, setPlay] = useState(true);
  useEffect(() => {
    if (!play) return;
    const id = window.setInterval(() => setK((x) => (x + Math.max(1, Math.round(nW / 60))) % nW), 90);
    return () => window.clearInterval(id);
  }, [play, nW]);
  const kk = Math.min(k, nW - 1);
  const v = sim.v;
  const mode = sim.mode;
  const active = sim.running && W.tc.length > 1;
  const iL = active ? (W.ic[kk] ?? 0) : 0;
  const vce = active ? (W.vc[kk] ?? 0) : mode === 'fuse' ? 0 : v.vPk;
  // phase du cycle
  const on = active && vce < 5 && iL >= 0;
  const diode = active && vce < 5 && iL < 0;
  const ring = active && vce >= 5;
  const fuseOpen = mode === 'fuse';
  const igbtBad = params.fault === 'igbt-short';
  const capBad = params.fault === 'cap-weak';
  const ntcBad = params.fault === 'ntc-open';
  const heating = active && params.pan !== 'none';

  // mini-tracé : un cycle (V_CE violet, i_L orange)
  const tEnd = Math.max(1e-3, W.tc[nW - 1] ?? 1);
  const px = (t: number) => 488 + (236 * t) / tEnd;
  const vy = (x: number) => 186 - (130 * x) / 1250;
  const iy = (x: number) => 121 - (60 * x) / 60;
  const vPath = active ? W.vc.map((x, j) => `${j ? 'L' : 'M'}${px(W.tc[j]).toFixed(1)} ${vy(x).toFixed(1)}`).join(' ') : '';
  const iPath = active ? W.ic.map((x, j) => `${j ? 'L' : 'M'}${px(W.tc[j]).toFixed(1)} ${iy(x).toFixed(1)}`).join(' ') : '';

  const phase: BiText = !active
    ? mode === 'fuse'
      ? bi('Fusible fondu : plus rien ne fonctionne.', 'المصهر منصهر: لا شيء يعمل.', 'Fuse blown: nothing works.')
      : mode === 'sensor'
        ? bi('Erreur capteur : la commande ne démarre pas.', 'خطأ حسّاس: لا يبدأ التحكّم.', 'Sensor error: the control does not start.')
        : bi('Impulsions test seulement : pas de casserole utilisable.', 'نبضات اختبار فقط: لا قِدر صالح.', 'Test pulses only: no usable pan.')
    : on
      ? bi('T_on : l’IGBT conduit, le courant monte dans la bobine.', 'T_on: يوصّل IGBT ويصعد التيار في الوشيعة.', 'T_on: the IGBT conducts, current rises in the coil.')
      : diode
        ? bi('Fin d’arche : la diode conduit, V_CE = 0 → l’IGBT se referme sans perte (ZVS).', 'نهاية القوس: يوصّل الدايود وV_CE = 0 ← يُغلق IGBT دون ضياع (ZVS).', 'End of arch: the diode conducts, V_CE = 0 → the IGBT turns on losslessly (ZVS).')
        : bi('Arche : l’énergie de la bobine passe dans C_r, V_CE monte puis redescend.', 'القوس: تنتقل طاقة الوشيعة إلى C_r ويصعد V_CE ثم ينزل.', 'Arch: the coil’s energy moves into C_r, V_CE rises then falls.');

  const BTN = 'px-2 py-1 rounded-md text-[11px] font-semibold border cursor-pointer';
  const OFF = 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200';
  // repères : début T_on, sommet de l'arche, fin
  const kTop = active ? W.vc.reduce((b, x, j) => (x > (W.vc[b] ?? 0) ? j : b), 0) : 0;
  const kEnd = Math.max(0, nW - 2);
  const marks: { k: number; t: BiText }[] = [
    { k: 1, t: bi('T_on', 'T_on', 'T_on') },
    { k: kTop, t: bi('Sommet V_CE', 'ذروة V_CE', 'V_CE peak') },
    { k: kEnd, t: bi('Fin de cycle', 'نهاية الدورة', 'Cycle end') },
  ];
  const hot = (x: number) => (x > 0.5 ? '#f97316' : undefined);

  return (
    <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-3" dir="ltr">
      <style>{`@keyframes inflow{to{stroke-dashoffset:-20}} .in-live{stroke-dasharray:7 5;animation:inflow .7s linear infinite} .in-rev{animation-direction:reverse}`}</style>
      <svg viewBox="0 0 760 300" className="w-full h-auto" role="img" aria-label={tr(lang, 'Schéma de la plaque à induction', 'مخطط موقد الحثّ', 'Induction hob schematic')}>
        {/* fils : secteur → fusible → pont → bus */}
        <path d="M22 134 V60 H44 M68 60 H78 M102 60 H104 M22 166 V240 H104 M148 60 H260 V84 M148 240 H330 M196 60 V132 M196 168 V240" fill="none" className={STROKE} strokeWidth={1.8} />
        {/* bobine ∥ C_r : bus + (260,60) → nœud collecteur (260,196) */}
        <path d="M232 84 H288 M232 84 V104 M288 84 V112 M232 172 V184 H288 V160 M260 184 V196" fill="none" className={STROKE} strokeWidth={1.8} />
        <path d="M330 240 V230 M330 196 V204 M260 196 H330" fill="none" className={STROKE} strokeWidth={1.8} />
        {/* animation du courant */}
        {active && on && <path d="M148 60 H260 V84 H232 V184 H260 V196 H330 V240 H148" fill="none" className="stroke-orange-500 in-live" strokeWidth={2.6} />}
        {active && diode && <path d="M148 60 H260 V84 H232 V184 H260 V196 H330 V240 H148" fill="none" className="stroke-emerald-500 in-live in-rev" strokeWidth={2.6} />}
        {active && ring && <path d="M232 104 V84 H288 V112 M288 160 V184 H232 V172" fill="none" className={`stroke-violet-500 in-live${iL < 0 ? ' in-rev' : ''}`} strokeWidth={2.6} />}

        {/* secteur → J1 */}
        <circle cx={22} cy={150} r={16} className={BOX} strokeWidth={1.4} />
        <path d="M13 150 q4.5 -9 9 0 t9 0" fill="none" className="stroke-sky-500" strokeWidth={1.6} />
        <text x={22} y={182} textAnchor="middle" className={`${TXT} text-[9px] font-bold`}>{`${params.vMains} V`}</text>
        <Term x={34} y={60} />
        <Term x={34} y={240} />
        <Ref x={34} y={50} t="J1" a="middle" />
        <text x={34} y={256} textAnchor="middle" className={`${SUB} text-[7px]`}>L · N</text>
        {/* fusible F1 */}
        <rect x={44} y={54} width={24} height={12} rx={6} className={fuseOpen ? 'fill-rose-100 stroke-rose-500 dark:fill-rose-950/50' : BOX} strokeWidth={1.3} />
        {fuseOpen && <line x1={48} y1={66} x2={64} y2={54} className="stroke-rose-600 dark:stroke-rose-400" strokeWidth={1.6} />}
        <Ref x={56} y={48} t={fuseOpen ? 'F1 ✕' : 'F1'} a="middle" bad={fuseOpen} />
        <text x={56} y={78} textAnchor="middle" className={`${SUB} text-[7px]`}>{`${IN.fuse} A`}</text>
        {/* filtre CEM : C_X2 + L1 */}
        <Cap x={74} y1={60} y2={240} />
        <Ref x={62} y={140} t="C_X2" a="end" />
        <text x={62} y={150} textAnchor="end" className={`${SUB} text-[7px]`}>1 µF</text>
        <Choke x1={78} x2={102} y={60} glow={active} />
        <Ref x={90} y={46} t="L1" a="middle" />
        {/* transformateur de courant T1 sur le neutre */}
        <circle cx={90} cy={240} r={7} fill="none" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth={2} />
        <Ref x={90} y={262} t="T1" a="middle" />
        <path d="M90 247 V286 H398 V252" fill="none" className="stroke-violet-400" strokeWidth={0.9} strokeDasharray="3 2" />
        {/* pont */}
        <rect x={104} y={40} width={44} height={220} rx={4} className={BOX} strokeWidth={1.4} />
        {[80, 120, 180, 220].map((y) => (
          <path key={y} d={`M114 ${y + 6} l8 -12 l8 12 z M112 ${y - 6} h20`} className="fill-stone-500 dark:fill-stone-400 stroke-stone-500 dark:stroke-stone-400" strokeWidth={1} />
        ))}
        {['D1', 'D2', 'D3', 'D4'].map((d, j) => (
          <Ref key={d} x={134} y={[80, 120, 180, 220][j] + 3} t={d} />
        ))}
        <text x={126} y={274} textAnchor="middle" className={`${SUB} text-[8px]`}>{tr(lang, 'Pont', 'قنطرة', 'Bridge')}</text>
        {/* C_bus */}
        <line x1={182} y1={132} x2={210} y2={132} className="stroke-stone-700 dark:stroke-stone-200" strokeWidth={2.4} />
        <line x1={182} y1={168} x2={210} y2={168} className="stroke-stone-700 dark:stroke-stone-200" strokeWidth={2.4} />
        <line x1={196} y1={132} x2={196} y2={168} stroke="transparent" />
        <Ref x={176} y={146} t="C_bus" a="end" />
        <text x={176} y={156} textAnchor="end" className={`${SUB} text-[8px]`}>5 µF</text>
        <text x={204} y={52} textAnchor="middle" className="fill-sky-600 dark:fill-sky-300 text-[9px] font-bold">{`V_bus ≤ ${v.vPk.toFixed(0)} V`}</text>

        {/* casserole */}
        {params.pan !== 'none' && (
          <g>
            <rect x={206} y={6} width={108} height={8} rx={2} fill={heating ? '#fb923c' : '#a8a29e'} opacity={heating ? 0.85 : 0.6} />
            {heating && <rect x={206} y={2} width={108} height={14} rx={4} fill="#f97316" opacity={0.18} />}
          </g>
        )}
        <text x={326} y={14} className={`${heating ? 'fill-orange-600 dark:fill-orange-400 font-bold' : SUB} text-[8px]`}>{PAN_LBL[params.pan][lang]}</text>
        <line x1={204} y1={22} x2={316} y2={22} className="stroke-sky-300 dark:stroke-sky-500" strokeWidth={2} />
        <text x={326} y={26} className={`${SUB} text-[7px]`}>{tr(lang, 'vitrocéramique', 'زجاج خزفي', 'glass-ceramic')}</text>
        {/* bobine plate (spirale) */}
        <rect x={222} y={104} width={20} height={68} rx={3} className={BOX} strokeWidth={1.3} />
        {[0, 1, 2, 3, 4, 5].map((j) => (
          <path key={j} d={`M224 ${110 + j * 10} q8 -6 16 0`} fill="none" className="stroke-orange-500" strokeWidth={1.6} stroke={hot(Math.abs(iL))} />
        ))}
        <Term x={232} y={94} />
        <Term x={232} y={178} />
        <Ref x={222} y={182} t="J2" a="end" />
        <text x={214} y={142} textAnchor="end" className={`${TXT} text-[9px] font-bold`}>L</text>
        <text x={214} y={154} textAnchor="end" className={`${SUB} text-[8px]`}>{`${(v.l * 1e6).toFixed(0)} µH`}</text>
        {/* C_r */}
        <line x1={274} y1={112} x2={302} y2={112} className={capBad ? 'stroke-rose-500' : 'stroke-stone-700 dark:stroke-stone-200'} strokeWidth={2.4} />
        <line x1={274} y1={160} x2={302} y2={160} className={capBad ? 'stroke-rose-500' : 'stroke-stone-700 dark:stroke-stone-200'} strokeWidth={2.4} />
        <line x1={288} y1={112} x2={288} y2={160} stroke="transparent" />
        <Ref x={308} y={132} t="C_r" bad={capBad} />
        <text x={308} y={144} className={`${capBad ? 'fill-rose-600 dark:fill-rose-400 font-bold' : SUB} text-[8px]`}>{`${(v.cr * 1e9).toFixed(0)} nF`}</text>
        {/* IGBT + diode */}
        <rect x={312} y={204} width={36} height={26} rx={3} className={igbtBad ? BAD : BOX} strokeWidth={1.4} />
        {on && <rect x={308} y={200} width={44} height={34} rx={6} fill="#f97316" opacity={0.22} />}
        {diode && <rect x={308} y={200} width={44} height={34} rx={6} fill="#10b981" opacity={0.25} />}
        <path d="M322 210 v14 M326 208 v18 M326 212 l12 -6 M326 222 l12 6" fill="none" className="stroke-stone-700 dark:stroke-stone-200" strokeWidth={1.4} />
        <path d="M340 222 l4 -6 l4 6 z" className="fill-stone-500 dark:fill-stone-400" />
        <Ref x={316} y={244} t={igbtBad ? 'Q1 ✕' : 'Q1'} bad={igbtBad} />
        <text x={336} y={244} className={`${SUB} text-[7px]`}>IGBT 1200 V</text>
        <text x={256} y={214} textAnchor="end" className="fill-violet-600 dark:fill-violet-400 text-[9px] font-bold">{`V_CE ${vce.toFixed(0)} V`}</text>
        <text x={248} y={100} className="fill-orange-600 dark:fill-orange-400 text-[9px] font-bold">{`${iL.toFixed(1)} A`}</text>
        {/* commande + CTN */}
        <path d="M348 217 H356 M380 217 H392" fill="none" className="stroke-violet-400" strokeWidth={0.9} strokeDasharray="3 2" />
        <Ic x={356} y={207} w={24} h={20} refd="U2" active={on} />
        <text x={368} y={202} textAnchor="middle" className={`${SUB} text-[7px]`}>DRV</text>
        <path d="M330 196 H340 V172 H424 V180" fill="none" className="stroke-violet-400" strokeWidth={0.9} strokeDasharray="3 2" />
        <rect x={392} y={180} width={64} height={72} rx={4} className="fill-violet-50 stroke-violet-500 dark:fill-violet-950/40" strokeWidth={1.4} />
        <text x={424} y={200} textAnchor="middle" className="text-[9px] font-bold"><tspan className="fill-sky-700 dark:fill-sky-300">U1</tspan><tspan className="fill-violet-700 dark:fill-violet-300"> · MCU</tspan></text>
        <text x={424} y={212} textAnchor="middle" className="fill-violet-600 dark:fill-violet-400 text-[8px]">{active ? `T_on ${(v.ton * 1e6).toFixed(1)} µs` : '—'}</text>
        <text x={424} y={224} textAnchor="middle" className="fill-violet-600 dark:fill-violet-400 text-[8px]">{active ? `${(v.fSw / 1e3).toFixed(1)} kHz` : ''}</text>
        <text x={424} y={240} textAnchor="middle" className="fill-violet-600 dark:fill-violet-400 text-[8px]">{`N = ${v.nRing.toFixed(1)}`}</text>
        <rect x={404} y={262} width={40} height={14} rx={3} className={ntcBad ? BAD : BOX} strokeWidth={1.2} />
        <line x1={424} y1={252} x2={424} y2={262} className="stroke-violet-400" strokeWidth={0.9} />
        <text x={424} y={272} textAnchor="middle" className={`${ntcBad ? 'fill-rose-600 dark:fill-rose-400 font-bold' : SUB} text-[8px]`}>{ntcBad ? 'RT1 ∞' : `RT1 ${v.tSink.toFixed(0)}°C`}</text>

        {/* mini-tracé */}
        <rect x={480} y={40} width={252} height={160} rx={4} className="fill-stone-50 stroke-stone-300 dark:fill-stone-900 dark:stroke-stone-700" strokeWidth={1} />
        <line x1={488} y1={vy(IN.vceLim)} x2={724} y2={vy(IN.vceLim)} className="stroke-rose-600 dark:stroke-rose-400" strokeWidth={0.8} strokeDasharray="4 3" />
        <line x1={488} y1={iy(0)} x2={724} y2={iy(0)} className="stroke-stone-300 dark:stroke-stone-500" strokeWidth={0.7} />
        {active && <path d={vPath} fill="none" className="stroke-violet-600 dark:stroke-violet-400" strokeWidth={1.5} />}
        {active && <path d={iPath} fill="none" className="stroke-orange-500 dark:stroke-orange-400" strokeWidth={1.5} />}
        {active && <line x1={px(W.tc[kk] ?? 0)} y1={44} x2={px(W.tc[kk] ?? 0)} y2={196} className="stroke-stone-400" strokeWidth={0.8} />}
        <text x={488} y={vy(IN.vceLim) - 3} className="fill-rose-600 dark:fill-rose-400 text-[8px] font-bold">{`${IN.vceLim} V`}</text>
        <text x={724} y={52} textAnchor="end" className="fill-violet-600 dark:fill-violet-400 text-[8px] font-bold">V_CE</text>
        <text x={724} y={64} textAnchor="end" className="fill-orange-600 dark:fill-orange-400 text-[8px] font-bold">i_L</text>
        <text x={724} y={194} textAnchor="end" className={`${SUB} text-[8px]`}>{active ? `${(W.tc[kk] ?? 0).toFixed(1)} / ${tEnd.toFixed(1)} µs` : tr(lang, 'à l’arrêt', 'متوقّف', 'stopped')}</text>
        <text x={606} y={216} textAnchor="middle" className={`${TXT} text-[9px] font-bold`}>
          {active ? `${v.pPan.toFixed(0)} W · η ${(v.eta * 100).toFixed(1)} %` : '0 W'}
        </text>
        {mode === 'burst' && (
          <text x={606} y={230} textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 text-[8px] font-bold">
            {tr(lang, `intermittent ${(v.burstDuty * 100).toFixed(0)} %`, `متقطّع ${(v.burstDuty * 100).toFixed(0)} %`, `burst ${(v.burstDuty * 100).toFixed(0)} %`)}
          </text>
        )}
        {mode === 'vlimit' && (
          <text x={606} y={230} textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[8px] font-bold">
            {tr(lang, 'limité par V_CE', 'محدود بـ V_CE', 'limited by V_CE')}
          </text>
        )}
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
        {active &&
          marks.map((m, j) => (
            <button key={j} type="button" onClick={() => (setPlay(false), setK(m.k))} className={`${BTN} ${!play && kk === m.k ? 'bg-orange-600 border-orange-600 text-white' : OFF}`}>
              {m.t[lang]}
            </button>
          ))}
      </div>
      <p className="mt-1.5 text-xs text-stone-700 dark:text-stone-200" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        {phase[lang]}
      </p>
    </div>
  );
};
