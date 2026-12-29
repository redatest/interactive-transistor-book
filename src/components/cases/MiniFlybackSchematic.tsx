import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { BiText, Lang, tr } from '../../types';
import { MfSimParams, MfSimReadout } from '../../utils/miniFlybackPhysics';
import { Cap, Diode, Ic, Ref, Res, Term } from './SchParts';

// Schéma animé du mini-module Flyback PSR (viewBox 760 × 300) fidèle à la photo :
// L/N -> R1 (fusible) -> BR1 (AVANT le transformateur !) -> C1 (400 V bleu) -> T1 ferrite (ruban rouge)
// + puce U1 PSR (face dessous) + CY1 bleu (sécurité) -> D3 Schottky -> R6 précharge -> C2 (470 µF) -> + / −.

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });
const STROKE = 'stroke-stone-500 dark:stroke-stone-400';
const INK = 'stroke-stone-700 dark:stroke-stone-200';
const TXT = 'fill-stone-800 dark:fill-stone-100';
const SUB = 'fill-stone-500 dark:fill-stone-400';

const Gnd: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <path d={`M${x - 8} ${y} H${x + 8} M${x - 5} ${y + 3.5} H${x + 5} M${x - 2.5} ${y + 7} H${x + 2.5}`} className={INK} strokeWidth={1.3} />
);

interface Props {
  params: MfSimParams;
  sim: MfSimReadout;
  lang: Lang;
}

export const MiniFlybackSchematic: React.FC<Props> = ({ params, sim, lang }) => {
  const [phase, setPhase] = useState<'on' | 'off'>('on');
  const [play, setPlay] = useState(true);

  useEffect(() => {
    if (!play) return;
    const id = window.setInterval(() => setPhase((p) => (p === 'on' ? 'off' : 'on')), 1150);
    return () => window.clearInterval(id);
  }, [play]);

  const v = sim.v;
  const c1Dry = params.fault === 'c1-dry';
  const d3Open = params.fault === 'd3-open';
  const r6Open = params.fault === 'r6-open';
  const isOn = phase === 'on';
  const d3Cond = phase === 'off' && !d3Open;
  const outAlive = !d3Open;

  const marks = [
    {
      id: 'on' as const,
      t: bi('Phase ON (stockage)', 'طور ON (تخزين)', 'ON phase (charge)'),
      d: bi(
        `Le MOSFET interne de U1 ferme : le bus ${Math.round(v.vDcAvg)} V pousse un courant croissant (${v.iPk.toFixed(2)} A crête) dans le primaire de T1. D3 est bloquée : C2 alimente seul la sortie.`,
        `يغلق MOSFET الداخلي في U1: يخزّن ملف T1 الطاقة بينما يبقى D3 مغلقاً ويغذّي C2 الخرج وحده.`,
        `U1's internal MOSFET closes: the ${Math.round(v.vDcAvg)} V bus ramps current (${v.iPk.toFixed(2)} A pk) into T1's primary. D3 blocks while C2 holds up the output.`
      ),
    },
    {
      id: 'off' as const,
      t: bi('Phase OFF (transfert)', 'طور OFF (تفريغ)', 'OFF phase (flyback)'),
      d: d3Open
        ? bi(
            'D3 est coupée ! Le transfert vers le secondaire est impossible : la sortie reste à 0,00 V.',
            'D3 مقطوع! لا تنتقل الطاقة إلى الثانوي ويبقى الخرج 0,00 V.',
            'D3 is open! Energy cannot reach the secondary, leaving the output at 0.00 V.'
          )
        : bi(
            `U1 s’ouvre : la polarité de T1 s’inverse, le drain monte vers ~${Math.round(v.vDcAvg + v.vRefl)} V, D3 conduit (${v.iSecPk.toFixed(2)} A crête) et recharge C2.`,
            `ينفتح U1: تنعكس قطبية T1 ويوصل D3 لشحن C2.`,
            `U1 opens: T1's polarity flips, drain climbs to ~${Math.round(v.vDcAvg + v.vRefl)} V, and D3 conducts (${v.iSecPk.toFixed(2)} A pk) to top up C2.`
          ),
    },
  ];
  const mk = marks.find((m) => m.id === phase)!;

  return (
    <div className="rounded-xl border border-sky-200 dark:border-sky-900/60 bg-gradient-to-b from-sky-50/80 via-white to-sky-50/50 dark:from-stone-900 dark:via-stone-950 dark:to-stone-900 p-3">
      <div className="w-full overflow-x-auto" dir="ltr">
        <svg viewBox="0 0 760 300" className="w-full min-w-[640px] h-auto select-none">
          {/* Zones HV et LV */}
          <rect x={16} y={20} width={410} height={240} rx={8} className="fill-rose-50/40 stroke-rose-300/70 dark:fill-rose-950/15 dark:stroke-rose-800/60" strokeDasharray="4 4" />
          <text x={26} y={36} className="fill-rose-600 dark:fill-rose-400 text-[8.5px] font-bold">HV · ~{Math.round(v.vDcAvg)} V DC (PONT AVANT TRANSFO)</text>

          <rect x={462} y={20} width={282} height={240} rx={8} className="fill-emerald-50/40 stroke-emerald-300/70 dark:fill-emerald-950/15 dark:stroke-emerald-800/60" strokeDasharray="4 4" />
          <text x={472} y={36} className="fill-emerald-700 dark:fill-emerald-300 text-[8.5px] font-bold">LV · ISOLÉ 5 V DC</text>

          {/* Barrière d'isolation */}
          <line x1={444} y1={20} x2={444} y2={260} stroke="#f43f5e" strokeWidth={1.3} strokeDasharray="5 5" opacity={0.65} />

          {/* Entrée secteur L/N -> R1 fusible -> BR1 */}
          <Term x={38} y={82} />
          <Term x={38} y={162} />
          <text x={38} y={69} textAnchor="middle" className={`${TXT} text-[8px] font-bold`}>L</text>
          <text x={38} y={180} textAnchor="middle" className={`${TXT} text-[8px] font-bold`}>N</text>
          <Ref x={24} y={124} t="J1" />

          <Res x={82} y1={43} y2={112} horiz />
          <path d="M43 82 H112 V122 H128" fill="none" className={STROKE} strokeWidth={1.8} />
          <Ref x={78} y={71} t="R1 10Ω (fus.)" a="middle" />

          {/* Retour N -> AC2 (coin droit du pont) avec pont de croisement propre */}
          <path d="M43 162 H118 V170 H154 a6 6 0 0 1 12 0 H204 V122 H192" fill="none" className={STROKE} strokeWidth={1.8} />

          {/* Pont BR1 MB6S en losange (gauche AC1=128,122 | haut +=160,90 | bas -=160,154 | droite AC2=192,122) */}
          <rect x={118} y={78} width={84} height={86} rx={8} className="fill-white/75 stroke-stone-300 dark:fill-stone-900/50 dark:stroke-stone-700" strokeDasharray="3 3" />
          <Ref x={160} y={72} t="BR1 · MB6S" a="middle" />
          <Diode x1={128} y1={122} x2={160} y2={90} />
          <Diode x1={192} y1={122} x2={160} y2={90} />
          <Diode x1={160} y1={154} x2={128} y2={122} />
          <Diode x1={160} y1={154} x2={192} y2={122} />
          <circle cx={160} cy={90} r={3} className="fill-amber-500" />
          <circle cx={160} cy={154} r={3} className="fill-stone-600" />

          {/* Bus HV +310 V */}
          <path d="M160 90 V62 H410 V82" fill="none" stroke="#f59e0b" strokeWidth={2.4} />
          <text x={286} y={55} textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[8.5px] font-bold font-mono-num">
            V_DC ≈ {Math.round(v.vDcAvg)} V (ΔV {Math.round(v.dVdc)} V)
          </text>

          {/* Masse HV */}
          <path d="M160 154 V210 H360" fill="none" className={INK} strokeWidth={1.8} />
          <Gnd x={242} y={210} />

          {/* C1 bleu 400 V */}
          <Cap x={242} y1={62} y2={210} polar bad={c1Dry} />
          <Ref x={255} y={118} t={c1Dry ? 'C1 SEC!' : `C1 ${params.c1 >= 1e-5 ? Math.round(params.c1 * 1e6) : (params.c1 * 1e6).toFixed(1)}µF`} bad={c1Dry} />
          <text x={255} y={129} className={`${SUB} text-[7px]`}>400 V (bleu)</text>

          {/* C_aux petit vert */}
          <Cap x={300} y1={138} y2={210} polar />
          <Ref x={274} y={168} t="C_aux" />

          {/* U1 contrôleur PSR intégré (face dessous) */}
          <Ic x={318} y={142} w={74} h={46} refd="U1" part="PSR 650V" active={isOn} />
          <line x1={300} y1={138} x2={318} y2={156} className={STROKE} strokeWidth={1.3} strokeDasharray="3 2" />
          <line x1={355} y1={188} x2={355} y2={210} className={INK} strokeWidth={1.6} />
          <text x={355} y={224} textAnchor="middle" className={`${SUB} text-[6.8px]`}>face dessous</text>

          {/* Drain -> primaire T1 */}
          <path d="M392 158 H410 V142" fill="none" stroke={isOn ? '#8b5cf6' : '#f97316'} strokeWidth={isOn ? 2.6 : 2} />
          <text x={392} y={136} textAnchor="end" className="fill-violet-700 dark:fill-violet-300 text-[7px] font-bold font-mono-num">
            {isOn ? 'ON ~0V' : `OFF ~${Math.round(v.vDcAvg + v.vRefl)}V`}
          </text>

          {/* Transformateur ferrite T1 (ruban rouge) */}
          <rect x={402} y={76} width={84} height={74} rx={6} className="fill-rose-100/70 stroke-rose-600/80 dark:fill-rose-950/35 dark:stroke-rose-500/70" strokeWidth={1.4} />
          <path d="M410 82 V90 a7 7 0 0 1 0 14 a7 7 0 0 1 0 14 a7 7 0 0 1 0 14 a7 7 0 0 1 0 10" fill="none" className={INK} strokeWidth={1.8} />
          <line x1={438} y1={80} x2={438} y2={144} className={INK} strokeWidth={2.1} />
          <line x1={448} y1={80} x2={448} y2={144} className={INK} strokeWidth={2.1} />
          <path d="M478 82 V94 a8 8 0 0 0 0 16 a8 8 0 0 0 0 16 a8 8 0 0 0 0 16" fill="none" className={INK} strokeWidth={1.8} />
          <circle cx={416} cy={88} r={2.2} className="fill-stone-800 dark:fill-stone-200" />
          <circle cx={472} cy={136} r={2.2} className="fill-stone-800 dark:fill-stone-200" />
          <Ref x={444} y={69} t="T1 · EE13 (ruban rouge)" a="middle" />
          <text x={444} y={162} textAnchor="middle" className={`${SUB} text-[7px] font-mono-num`}>{(params.fSw / 1e3).toFixed(0)} kHz · n=16</text>

          {/* Condensateur de sécurité CY1 bleu entre masse HV et masse LV */}
          <path d="M355 210 H412 M476 210 H520" fill="none" className={INK} strokeWidth={1.6} />
          <Cap x={210} y1={412} y2={476} horiz />
          <Ref x={444} y={196} t="CY1 (Y1 bleu)" a="middle" />

          {/* Secondaire : T1 -> D3 Schottky -> rail 5 V */}
          <path d="M478 82 H520" fill="none" stroke={d3Cond ? '#0ea5e9' : '#94a3b8'} strokeWidth={d3Cond ? 2.5 : 1.7} />
          <Diode x1={520} y1={82} x2={582} y2={82} glow={d3Cond} bad={d3Open} />
          {d3Open && <text x={551} y={72} textAnchor="middle" className="fill-rose-600 text-[11px] font-bold">✕</text>}
          <Ref x={551} y={68} t="D3 · SS34" a="middle" bad={d3Open} />

          <path d="M582 82 H708" fill="none" stroke={outAlive ? '#10b981' : '#f43f5e'} strokeWidth={2.4} />
          <text x={645} y={72} textAnchor="middle" className={`${outAlive ? 'fill-emerald-700 dark:fill-emerald-300' : 'fill-rose-600'} text-[9px] font-bold font-mono-num`}>
            {v.vOut.toFixed(2)} V · {params.iOut.toFixed(2)} A
          </text>

          {/* Masse LV */}
          <path d="M478 142 V210 H708" fill="none" className={INK} strokeWidth={1.8} />
          <Gnd x={658} y={210} />

          {/* R6 précharge (repère exact de la photo !) */}
          <Res x={604} y1={82} y2={210} bad={r6Open} />
          {r6Open && <text x={604} y={150} textAnchor="middle" className="fill-rose-600 text-[11px] font-bold">✕</text>}
          <Ref x={582} y={144} t={r6Open ? 'R6!' : 'R6'} a="end" bad={r6Open} />
          <text x={582} y={154} textAnchor="end" className={`${SUB} text-[6.8px]`}>1,5 kΩ</text>

          {/* C2 vert/or sortie 470 µF */}
          <Cap x={658} y1={82} y2={210} polar />
          <Ref x={670} y={138} t="C2 470µF" />
          <text x={670} y={149} className={`${SUB} text-[6.8px]`}>10 V</text>

          {/* Bornier sortie + / - */}
          <Term x={708} y={82} />
          <Term x={708} y={210} />
          <text x={720} y={85} className="fill-emerald-700 dark:fill-emerald-300 text-[8.5px] font-bold">+</text>
          <text x={720} y={213} className={`${TXT} text-[8.5px] font-bold`}>−</text>
          <Ref x={718} y={148} t="J2" />

          {/* Bandeau résumé en bas */}
          <rect x={16} y={266} width={728} height={24} rx={6} className="fill-white/90 stroke-sky-200 dark:fill-stone-900 dark:stroke-stone-700" />
          <text x={380} y={282} textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 text-[8.5px] font-mono-num font-semibold">
            P_out = {v.pOut.toFixed(2)} W · Pertes = {v.pLoss.toFixed(2)} W · Rendement η = {Math.round(v.eta * 100)} % (vs ~{Math.round(v.etaLinear * 100)} % en linéaire 50 Hz) · D = {Math.round(v.duty * 100)} %
          </text>
        </svg>
      </div>

      <div className="mt-2 rounded-lg border border-sky-200/80 dark:border-stone-800 bg-white/90 dark:bg-stone-900/70 px-3 py-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPlay((x) => !x)}
            className="p-1.5 rounded-md border border-stone-300 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-800 cursor-pointer"
            title={play ? tr(lang, 'Pause', 'إيقاف مؤقت', 'Pause') : tr(lang, 'Lecture', 'تشغيل', 'Play')}
          >
            {play ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
          {marks.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => (setPlay(false), setPhase(m.id))}
              className={`px-2 py-1 rounded-md text-[11px] font-semibold border cursor-pointer ${
                phase === m.id ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200'
              }`}
            >
              {m.t[lang]}
            </button>
          ))}
        </div>
        <p className="mt-1.5 text-xs text-stone-700 dark:text-stone-200" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          {mk.d[lang]}
        </p>
      </div>
    </div>
  );
};
