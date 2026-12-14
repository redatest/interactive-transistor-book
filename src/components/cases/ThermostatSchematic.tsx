import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { BiText, Lang, tr } from '../../types';
import { TH, ThSimParams, ThSimReadout } from '../../utils/thermostatPhysics';
import { Cap, Ref, Term } from './SchParts';

// Schéma du thermostat (viewBox 760 × 300) : pont CTN / R1, potentiomètre de consigne et R_in vers l'entrée +, R_f de la
// sortie vers l'entrée +, tirage R_pu, R_b → BC337 → bobine du relais avec diode de roue libre ; contact du relais dans
// le circuit 230 V de la résistance chauffante. Mini-courbe de température (une heure) en bas à gauche.

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });
const STROKE = 'stroke-stone-500 dark:stroke-stone-400';
const INK = 'stroke-stone-700 dark:stroke-stone-200';
const TXT = 'fill-stone-800 dark:fill-stone-100';
const SUB = 'fill-stone-500 dark:fill-stone-400';
const BOX = 'fill-white stroke-stone-600 dark:fill-stone-900 dark:stroke-stone-300';

const Gnd: React.FC<{ x: number; y: number }> = ({ x, y }) => <path d={`M${x - 9} ${y} H${x + 9} M${x - 6} ${y + 4} H${x + 6} M${x - 3} ${y + 8} H${x + 3}`} className={INK} strokeWidth={1.4} />;

interface Props {
  params: ThSimParams;
  sim: ThSimReadout;
  lang: Lang;
}

export const ThermostatSchematic: React.FC<Props> = ({ params, sim, lang }) => {
  const [heat, setHeat] = useState(true);
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (!play) return;
    const id = window.setInterval(() => setHeat((x) => !x), 1200);
    return () => window.clearInterval(id);
  }, [play]);
  const v = sim.v;
  const open = params.fault === 'ntc-open';
  const weld = params.fault === 'contact-weld';
  const noD = params.fault === 'no-diode';
  const out = open || heat;
  const contact = out || weld;
  const vB = open ? 0 : out ? v.vOn : v.vOff;
  // mini-courbe : dernière heure
  const w = sim.wave;
  const tMax = w.t.length ? w.t[w.t.length - 1] : 60;
  const lo = Math.min(params.tAmb, ...w.temp) - 1;
  const hi = Math.max(params.tSet + 2, ...w.temp) + 1;
  const px = (t: number) => 46 + (218 * t) / tMax;
  const py = (T: number) => 286 - (64 * (T - lo)) / (hi - lo);
  const step = Math.max(1, Math.floor(w.t.length / 220));
  const path = w.t
    .filter((_, k) => k % step === 0)
    .map((t, j) => `${j ? 'L' : 'M'}${px(t).toFixed(1)} ${py(w.temp[j * step]).toFixed(1)}`)
    .join(' ');
  const marks = [
    { on: true, t: bi('Chauffe', 'تسخين', 'Heating'), d: bi(`Pont à ${v.vOn.toFixed(2)} V (enceinte froide) : sous le seuil, la sortie du LM393 reste haute (${v.vOh.toFixed(2)} V), Q1 sature et la bobine tire ${(v.iCoil * 1e3).toFixed(1)} mA.`, `القنطرة عند ${v.vOn.toFixed(2)} V (حاضنة باردة): تحت العتبة يبقى مخرج LM393 مرتفعاً (${v.vOh.toFixed(2)} V) ويتشبّع Q1 ويسحب الملف ${(v.iCoil * 1e3).toFixed(1)} mA.`, `Divider at ${v.vOn.toFixed(2)} V (cold enclosure): below the threshold, the LM393 output stays high (${v.vOh.toFixed(2)} V), Q1 saturates and the coil draws ${(v.iCoil * 1e3).toFixed(1)} mA.`) },
    { on: false, t: bi('Arrêt', 'إيقاف', 'Off'), d: bi(`Pont à ${v.vOff.toFixed(2)} V (enceinte chaude) : la sortie tombe à ${TH.vol} V, V+ descend au seuil bas, Q1 se bloque ; la diode absorbe le courant de la bobine.`, `القنطرة عند ${v.vOff.toFixed(2)} V (حاضنة ساخنة): ينخفض المخرج إلى ${TH.vol} V وينزل V+ إلى العتبة الدنيا وينقطع Q1؛ يمتصّ الدايود تيار الملف.`, `Divider at ${v.vOff.toFixed(2)} V (hot enclosure): the output drops to ${TH.vol} V, V+ falls to the low threshold, Q1 turns off; the diode absorbs the coil current.`) },
  ];
  const BTN = 'px-2 py-1 rounded-md text-[11px] font-semibold border cursor-pointer';
  const OFF = 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200';
  const mk = marks.find((m) => m.on === heat);
  return (
    <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-3" dir="ltr">
      <style>{`@keyframes thflow{to{stroke-dashoffset:-20}} .th-live{stroke-dasharray:7 5;animation:thflow .7s linear infinite}`}</style>
      <svg viewBox="0 0 760 300" className="w-full h-auto" role="img" aria-label={tr(lang, 'Schéma du thermostat', 'مخطط منظّم الحرارة', 'Thermostat schematic')}>
        {/* rail 12 V */}
        <path d="M30 30 H590" fill="none" className="stroke-rose-400" strokeWidth={1.8} />
        <text x={44} y={24} className="fill-rose-600 text-[9px] font-bold">+12 V</text>
        <Term x={30} y={30} />
        <Ref x={30} y={46} t="J1" a="middle" />
        <Cap x={150} y1={30} y2={56} polar />
        <Gnd x={150} y={56} />
        <Ref x={160} y={50} t="C1" />
        {/* pont CTN */}
        <path d="M80 30 V55 M80 105 V135 M80 175 V185 M80 120 H300 V140 H320" fill="none" className={STROKE} strokeWidth={1.6} />
        <rect x={70} y={55} width={20} height={50} rx={2} className={open ? 'fill-rose-50 stroke-rose-500' : BOX} strokeWidth={1.4} />
        <path d="M62 98 L98 62 M92 62 H98 V68" fill="none" className="stroke-amber-500" strokeWidth={1.1} />
        {open && <text x={80} y={84} textAnchor="middle" className="fill-rose-600 text-[14px] font-bold">✕</text>}
        <text x={96} y={60} className={`${TXT} text-[9px] font-bold`}><tspan className="fill-sky-700 dark:fill-sky-300">TH1</tspan> 10k</text>
        <text x={96} y={71} className={`${SUB} text-[8px]`}>B 3950</text>
        <rect x={70} y={135} width={20} height={40} rx={2} className={BOX} strokeWidth={1.4} />
        <text x={96} y={158} className={`${SUB} text-[8px]`}><tspan className="fill-sky-700 dark:fill-sky-300">R1</tspan> 10k</text>
        <Gnd x={80} y={185} />
        <circle cx={80} cy={120} r={2.5} className="fill-stone-600 dark:fill-stone-300" />
        <text x={110} y={114} className="fill-amber-600 text-[9px] font-bold">{vB.toFixed(2)} V</text>
        {/* consigne */}
        <path d="M200 30 V55 M200 145 V185 M226 100 H240 V180 H245 M285 180 H320" fill="none" className={STROKE} strokeWidth={1.6} />
        <rect x={190} y={55} width={20} height={90} rx={2} className={BOX} strokeWidth={1.4} />
        <path d="M226 100 H213 M218 96 L213 100 L218 104" fill="none" className={INK} strokeWidth={1.4} />
        <Ref x={190} y={74} t="RV1" a="end" />
        <text x={176} y={104} textAnchor="end" className="fill-sky-600 text-[9px] font-bold">{v.vRef.toFixed(2)} V</text>
        <Gnd x={200} y={185} />
        <rect x={245} y={173} width={40} height={14} rx={2} className={BOX} strokeWidth={1.4} />
        <text x={265} y={168} textAnchor="middle" className={`${SUB} text-[8px]`}><tspan className="fill-sky-700 dark:fill-sky-300">RIN</tspan> 10k</text>
        {/* comparateur et R_f */}
        <path d="M320 120 L320 200 L390 160 Z" className="fill-violet-50 stroke-violet-600 dark:fill-violet-950/40" strokeWidth={1.6} />
        <text x={325} y={144} className="fill-violet-700 dark:fill-violet-300 text-[12px] font-bold">−</text>
        <text x={325} y={184} className="fill-violet-700 dark:fill-violet-300 text-[12px] font-bold">+</text>
        <text x={340} y={158} className="fill-sky-700 dark:fill-sky-300 text-[8px] font-bold">U1</text>
        <text x={340} y={168} className="fill-violet-700 dark:fill-violet-300 text-[8px] font-bold">LM393</text>
        <path d="M300 180 V230 H330 M370 230 H400 V160" fill="none" className={STROKE} strokeWidth={1.6} />
        <circle cx={300} cy={180} r={2.5} className="fill-stone-600 dark:fill-stone-300" />
        <rect x={330} y={223} width={40} height={14} rx={2} className={BOX} strokeWidth={1.4} />
        <text x={350} y={252} textAnchor="middle" className={`${TXT} text-[9px] font-bold`}>
          <tspan className="fill-sky-700 dark:fill-sky-300">RF</tspan> {params.rf >= 1e6 ? `${(params.rf / 1e6).toFixed(1)} M` : `${Math.round(params.rf / 1e3)} k`}
        </text>
        <text x={350} y={264} textAnchor="middle" className="fill-emerald-600 text-[8px] font-bold">ΔV {((v.vOff - v.vOn) * 1e3).toFixed(0)} mV · {v.hystK.toFixed(2)} K</text>
        <text x={292} y={196} textAnchor="end" className="fill-violet-600 text-[8px] font-bold">{(out ? v.vOff : v.vOn).toFixed(2)} V</text>
        {/* sortie, R_pu, R_b */}
        <path d="M390 160 H440 M420 30 V60 M420 100 V160 M480 160 H516" fill="none" className={out ? 'stroke-orange-500' : STROKE} strokeWidth={1.6} />
        <rect x={410} y={60} width={20} height={40} rx={2} className={BOX} strokeWidth={1.4} />
        <text x={436} y={84} className={`${SUB} text-[8px]`}><tspan className="fill-sky-700 dark:fill-sky-300">RPU</tspan> 4,7k</text>
        <rect x={440} y={153} width={40} height={14} rx={2} className={BOX} strokeWidth={1.4} />
        <text x={460} y={148} textAnchor="middle" className={`${SUB} text-[8px]`}><tspan className="fill-sky-700 dark:fill-sky-300">RB</tspan> 4,7k</text>
        <text x={400} y={176} className="fill-orange-600 text-[9px] font-bold">{(out ? v.vOh : TH.vol).toFixed(2)} V</text>
        {/* Q1 */}
        {out && <circle cx={528} cy={160} r={18} fill="#f97316" opacity={0.25} />}
        <path d="M518 144 V176 M518 153 L540 138 V110 M518 167 L540 182 V196" fill="none" className={INK} strokeWidth={1.8} />
        <path d="M540 182 L531 181 L536 174 Z" className="fill-stone-700 dark:fill-stone-200" />
        <text x={546} y={164} className={`${TXT} text-[9px] font-bold`}><tspan className="fill-sky-700 dark:fill-sky-300">Q1</tspan> BC337</text>
        <Gnd x={540} y={196} />
        {/* bobine et diode */}
        <path d="M540 30 V60" fill="none" className={STROKE} strokeWidth={1.6} />
        <rect x={530} y={60} width={20} height={50} rx={2} className={out ? 'fill-orange-50 stroke-orange-500 dark:fill-orange-950/40' : BOX} strokeWidth={1.6} />
        {[0, 1, 2, 3].map((j) => (
          <path key={j} d={`M533 ${68 + j * 10} q7 5 14 0`} fill="none" className={INK} strokeWidth={1} />
        ))}
        <text x={510} y={80} textAnchor="end" className={`${SUB} text-[8px]`}><tspan className="fill-sky-700 dark:fill-sky-300">K1</tspan> 400 Ω</text>
        {out && <path d="M540 30 V60 M540 110 V138" fill="none" className="stroke-orange-500 th-live" strokeWidth={2.4} />}
        {!noD && (
          <g>
            <path d="M540 120 H590 V100 M590 80 V45 H540" fill="none" className={!out ? 'stroke-sky-500' : STROKE} strokeWidth={1.6} />
            <path d="M581 100 L599 100 L590 82 Z" className={!out ? 'fill-sky-500' : 'fill-stone-500 dark:fill-stone-400'} />
            <line x1={581} y1={80} x2={599} y2={80} className={INK} strokeWidth={2} />
            <text x={604} y={94} className={`${TXT} text-[8px] font-bold`}><tspan className="fill-sky-700 dark:fill-sky-300">D1</tspan> 1N4148</text>
          </g>
        )}
        {noD && <text x={566} y={94} className="fill-rose-600 text-[8px] font-bold">{tr(lang, 'diode absente', 'دايود غائب', 'no diode')}</text>}
        <text x={548} y={132} className={`${noD && !out ? 'fill-rose-600' : SUB} text-[8px] font-bold`}>{out ? `${TH.vceSat} V` : noD ? `↑ ${TH.vAval} V` : `${(TH.vcc + TH.vDiode).toFixed(1)} V`}</text>
        {/* contact et charge 230 V */}
        <path d="M552 85 H632" fill="none" className="stroke-stone-400" strokeWidth={1} strokeDasharray="4 3" />
        <path d="M640 120 V114 H720 V214 M720 246 V262 H640 V222 M640 182 V162" fill="none" className={contact ? 'stroke-rose-500' : STROKE} strokeWidth={1.6} />
        <circle cx={640} cy={120} r={2.5} className="fill-stone-600 dark:fill-stone-300" />
        <circle cx={640} cy={162} r={2.5} className="fill-stone-600 dark:fill-stone-300" />
        <path d={contact ? 'M640 162 L640 122' : 'M640 162 L658 128'} className={weld ? 'stroke-rose-600' : INK} strokeWidth={2.4} />
        {weld && <circle cx={640} cy={122} r={5} className="fill-rose-500" opacity={0.6} />}
        <rect x={630} y={182} width={20} height={40} rx={2} className={contact ? 'fill-orange-200 stroke-orange-600' : BOX} strokeWidth={1.4} />
        {contact && <rect x={626} y={178} width={28} height={48} rx={6} fill="#f97316" opacity={0.25} />}
        <text x={612} y={206} textAnchor="end" className={`${TXT} text-[9px] font-bold`}>{params.pHeat} W</text>
        <circle cx={720} cy={230} r={16} className={BOX} strokeWidth={1.4} />
        <path d="M710 230 q5 -8 10 0 q5 8 10 0" fill="none" className={INK} strokeWidth={1.4} />
        <text x={744} y={204} textAnchor="end" className={`${SUB} text-[8px] font-bold`}>230 V~</text>
        <Term x={690} y={114} />
        <Term x={690} y={262} />
        <Ref x={690} y={106} t="J3" a="middle" />
        {/* mini-courbe */}
        <rect x={40} y={210} width={230} height={82} rx={4} className="fill-stone-50 stroke-stone-300 dark:fill-stone-900 dark:stroke-stone-700" strokeWidth={1} />
        <line x1={46} y1={py(v.tOff)} x2={264} y2={py(v.tOff)} stroke="#f43f5e" strokeWidth={0.8} strokeDasharray="3 2" />
        <line x1={46} y1={py(v.tOn)} x2={264} y2={py(v.tOn)} stroke="#10b981" strokeWidth={0.8} strokeDasharray="3 2" />
        <path d={path} fill="none" stroke="#f97316" strokeWidth={1.4} />
        <text x={46} y={221} className={`${SUB} text-[8px]`}>T (1 h)</text>
        <text x={264} y={221} textAnchor="end" className="fill-orange-600 text-[8px] font-bold">
          {v.tMin.toFixed(1)} … {v.tMax.toFixed(1)} °C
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
          <button key={j} type="button" onClick={() => (setPlay(false), setHeat(m.on))} className={`${BTN} ${!play && heat === m.on ? 'bg-rose-600 border-rose-600 text-white' : OFF}`}>
            {m.t[lang]}
          </button>
        ))}
      </div>
      <p className="mt-1.5 text-xs text-stone-700 dark:text-stone-200" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        {params.fault === 'none' && mk && !play ? mk.d[lang] : sim.status[lang]}
      </p>
    </div>
  );
};
