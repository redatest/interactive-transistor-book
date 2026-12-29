import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { BiText, Lang, tr } from '../../types';
import { LN, LnSimParams, LnSimReadout } from '../../utils/linear5vPhysics';
import { Cap, Diode, Ic, Ref, Res, Term } from './SchParts';

// Schéma animé de l'alimentation linéaire 220 V / 5 V (viewBox 760 × 300) :
// J1 -> F1 / RV1 -> transformateur 50 Hz TR1 -> barrière d'isolation -> pont BR1 (4×1N4007)
// -> réservoir C1 + C2 (100 nF) -> régulateur linéaire U1 (LM7805 + radiateur) -> C3 + LED -> J2 (+5 V / GND).

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });
const STROKE = 'stroke-stone-500 dark:stroke-stone-400';
const INK = 'stroke-stone-700 dark:stroke-stone-200';
const TXT = 'fill-stone-800 dark:fill-stone-100';
const SUB = 'fill-stone-500 dark:fill-stone-400';

const Gnd: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <path d={`M${x - 8} ${y} H${x + 8} M${x - 5} ${y + 3.5} H${x + 5} M${x - 2.5} ${y + 7} H${x + 2.5}`} className={INK} strokeWidth={1.3} />
);

interface Props {
  params: LnSimParams;
  sim: LnSimReadout;
  lang: Lang;
}

export const Linear5vSchematic: React.FC<Props> = ({ params, sim, lang }) => {
  const [half, setHalf] = useState<'pos' | 'neg'>('pos');
  const [play, setPlay] = useState(true);

  useEffect(() => {
    if (!play) return;
    const id = window.setInterval(() => setHalf((h) => (h === 'pos' ? 'neg' : 'pos')), 1100);
    return () => window.clearInterval(id);
  }, [play]);

  const v = sim.v;
  const diodeOpen = params.fault === 'diode-open';
  const c1Dry = params.fault === 'c1-dry';
  const noHs = params.fault === 'no-heatsink';
  const heat = Math.max(0, Math.min(1, (v.tJ - 35) / 90));
  const posOn = half === 'pos';
  const negOn = half === 'neg' && !diodeOpen;
  const outAlive = !sim.v.thermalTrip;

  // Mini-courbe V_C1 et V_out en bas à droite
  const w = sim.wave;
  const tMax = 40;
  const vTop = Math.max(15, v.vBusMax + 1);
  const px = (t: number) => 430 + (300 * t) / tMax;
  const py = (val: number) => 278 - (58 * Math.max(0, Math.min(vTop, val))) / vTop;
  const step = Math.max(1, Math.floor(w.t.length / 180));
  const busPath = w.t
    .filter((_, i) => i % step === 0)
    .map((t, j) => `${j ? 'L' : 'M'}${px(t).toFixed(1)} ${py(w.vBus[j * step]).toFixed(1)}`)
    .join(' ');
  const outPath = w.t
    .filter((_, i) => i % step === 0)
    .map((t, j) => `${j ? 'L' : 'M'}${px(t).toFixed(1)} ${py(w.vOut[j * step]).toFixed(1)}`)
    .join(' ');
  const y7 = py(7);

  const fCol = '#0ea5e9';
  const negCol = '#6366f1';

  const marks = [
    {
      id: 'pos' as const,
      t: bi('Alternance +', 'النوبة +', 'Positive half'),
      d: bi(
        `Le secondaire pousse par le haut : D1 et D4 conduisent (chute 1,4 V) et rechargent C₁ vers ${v.vBusMax.toFixed(1)} V.`,
        `يدفع الثانوي من الأعلى: يوصل D1 وD4 (هبوط 1,4 V) ويشحنان C₁ نحو ${v.vBusMax.toFixed(1)} V.`,
        `Secondary pushes from the top: D1 and D4 conduct (1.4 V drop) and top up C₁ toward ${v.vBusMax.toFixed(1)} V.`
      ),
    },
    {
      id: 'neg' as const,
      t: bi('Alternance −', 'النوبة −', 'Negative half'),
      d: diodeOpen
        ? bi(
            'D2 est coupée ! L’alternance négative est bloquée : C₁ se vide seul pendant 20 ms (ronflement 50 Hz).',
            'D2 مقطوع! تُحجب النوبة السالبة فيفرغ C₁ وحده مدة 20 ms (طنين 50 Hz).',
            'D2 is open! The negative half-cycle is blocked so C₁ discharges alone for 20 ms (50 Hz hum).'
          )
        : bi(
            'Le secondaire pousse par le bas : D2 et D3 conduisent, maintenant la même polarité positive sur C₁ (100 Hz).',
            'يدفع الثانوي من الأسفل: يوصل D2 وD3 مع بقاء القطبية الموجبة على C₁ (100 Hz).',
            'Secondary pushes from the bottom: D2 and D3 conduct, keeping the exact same positive polarity on C₁ (100 Hz).'
          ),
    },
  ];
  const mk = marks.find((m) => m.id === half)!;

  return (
    <div className="rounded-xl border border-sky-200 dark:border-sky-900/60 bg-gradient-to-b from-sky-50/80 via-white to-sky-50/50 dark:from-stone-900 dark:via-stone-950 dark:to-stone-900 p-3">
      <div className="w-full overflow-x-auto" dir="ltr">
        <svg viewBox="0 0 760 300" className="w-full min-w-[640px] h-auto select-none">
          {/* Barrière d'isolation */}
          <rect x={16} y={24} width={165} height={240} rx={8} className="fill-rose-50/45 stroke-rose-300/70 dark:fill-rose-950/15 dark:stroke-rose-800/60" strokeDasharray="4 4" />
          <text x={24} y={39} className="fill-rose-600 dark:fill-rose-400 text-[8.5px] font-bold">HV · {params.vac.toFixed(0)} V~</text>
          <rect x={218} y={24} width={526} height={186} rx={8} className="fill-sky-50/45 stroke-sky-300/60 dark:fill-sky-950/10 dark:stroke-sky-800/50" strokeDasharray="4 4" />
          <text x={228} y={39} className="fill-sky-700 dark:fill-sky-300 text-[8.5px] font-bold">LV · ISOLÉ</text>

          {/* Entrée secteur J1 -> F1 -> RV1 -> TR1 */}
          <Term x={40} y={84} />
          <Term x={40} y={168} />
          <text x={40} y={71} textAnchor="middle" className={`${TXT} text-[8px] font-bold`}>L</text>
          <text x={40} y={187} textAnchor="middle" className={`${TXT} text-[8px] font-bold`}>N</text>
          <Ref x={26} y={128} t="J1" />

          {/* Fil phase + Fusible F1 */}
          <path d="M45 84 H74 M104 84 H158" fill="none" className={STROKE} strokeWidth={1.8} />
          <rect x={74} y={77} width={30} height={14} rx={3} className="fill-amber-50 stroke-amber-600 dark:fill-amber-950/40" strokeWidth={1.2} />
          <path d="M76 84 C82 79, 96 89, 102 84" fill="none" className="stroke-amber-700 dark:stroke-amber-300" strokeWidth={1.2} />
          <Ref x={89} y={71} t="F1" a="middle" />

          {/* Fil neutre */}
          <path d="M45 168 H158" fill="none" className={STROKE} strokeWidth={1.8} />

          {/* Varistance RV1 en parallèle */}
          <path d="M126 84 V112 M126 140 V168" fill="none" className={STROKE} strokeWidth={1.5} />
          <circle cx={126} cy={126} r={14} className="fill-sky-100 stroke-sky-700 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth={1.3} />
          <path d="M117 134 L135 118 H138" fill="none" className="stroke-sky-800 dark:stroke-sky-300" strokeWidth={1.3} />
          <Ref x={106} y={129} t="RV1" a="end" />

          {/* Transformateur 50 Hz TR1 */}
          <path d="M158 84 H176 V92 a9 9 0 0 1 0 18 a9 9 0 0 1 0 18 a9 9 0 0 1 0 18 a9 9 0 0 1 0 18 V168 H158" fill="none" className={INK} strokeWidth={1.8} />
          <line x1={194} y1={74} x2={194} y2={178} className={INK} strokeWidth={2.2} />
          <line x1={202} y1={74} x2={202} y2={178} className={INK} strokeWidth={2.2} />
          <path d="M238 84 H220 V96 a10 10 0 0 0 0 20 a10 10 0 0 0 0 20 a10 10 0 0 0 0 20 V168 H238" fill="none" className={INK} strokeWidth={1.8} />
          <Ref x={198} y={66} t="TR1" a="middle" />
          <text x={198} y={194} textAnchor="middle" className={`${SUB} text-[7.5px] font-mono-num`}>
            220V/{v.vSecRms.toFixed(1)}V~
          </text>

          {/* Isolation verticale */}
          <line x1={198} y1={24} x2={198} y2={264} stroke="#f43f5e" strokeWidth={1.2} strokeDasharray="5 5" opacity={0.6} />

          {/* Connexions secondaires vers pont BR1 (AC1 -> gauche, AC2 -> droite sans toucher le moins DC) */}
          <path
            d="M238 84 H260 V126 H276"
            fill="none"
            stroke={posOn ? fCol : negOn ? negCol : '#94a3b8'}
            strokeWidth={posOn || negOn ? 2.3 : 1.6}
          />
          <circle cx={276} cy={126} r={3} className="fill-sky-600 dark:fill-sky-400" />
          <text x={269} y={122} textAnchor="end" className="fill-sky-700 dark:fill-sky-300 text-[7px] font-bold">~</text>

          {/* AC2 : passe SOUS le pont (y = 176) avec pont de croisement sur la masse, remonte vers le coin droit (340, 126) */}
          <path
            d="M238 168 H252 V176 H302 a6 6 0 0 1 12 0 H356 V126 H340"
            fill="none"
            stroke={posOn ? fCol : negOn ? negCol : '#94a3b8'}
            strokeWidth={posOn || negOn ? 2.3 : 1.6}
          />
          <circle cx={340} cy={126} r={3} className="fill-sky-600 dark:fill-sky-400" />
          <text x={347} y={122} className="fill-sky-700 dark:fill-sky-300 text-[7px] font-bold">~</text>

          {/* Pont de diodes BR1 en losange (gauche AC1=276,126 | haut +=308,94 | bas -=308,158 | droite AC2=340,126) */}
          <rect x={265} y={80} width={86} height={88} rx={10} className="fill-white/60 stroke-stone-300 dark:fill-stone-900/40 dark:stroke-stone-700" strokeDasharray="3 3" />
          <Ref x={308} y={74} t="BR1 · 4×1N4007" a="middle" bad={diodeOpen} />
          {/* D1: AC1 (gauche) -> + (haut) : conduit en alternance + */}
          <Diode x1={276} y1={126} x2={308} y2={94} glow={posOn} />
          <text x={281} y={102} className="fill-stone-600 dark:fill-stone-300 text-[7px] font-bold">D1</text>
          {/* D2: AC2 (droite) -> + (haut) : conduit en alternance - */}
          <Diode x1={340} y1={126} x2={308} y2={94} glow={negOn} bad={diodeOpen} />
          {diodeOpen && <text x={331} y={104} className="fill-rose-600 text-[11px] font-bold">✕</text>}
          <text x={326} y={102} className={`${diodeOpen ? 'fill-rose-600' : 'fill-stone-600 dark:fill-stone-300'} text-[7px] font-bold`}>D2</text>
          {/* D3: - (bas) -> AC1 (gauche) : conduit en alternance - */}
          <Diode x1={308} y1={158} x2={276} y2={126} glow={negOn} />
          <text x={281} y={154} className="fill-stone-600 dark:fill-stone-300 text-[7px] font-bold">D3</text>
          {/* D4: - (bas) -> AC2 (droite) : conduit en alternance + */}
          <Diode x1={308} y1={158} x2={340} y2={126} glow={posOn} />
          <text x={326} y={154} className="fill-stone-600 dark:fill-stone-300 text-[7px] font-bold">D4</text>
          <circle cx={308} cy={94} r={3} className="fill-amber-500" />
          <text x={314} y={91} className="fill-amber-700 dark:fill-amber-300 text-[8px] font-bold">+</text>
          <circle cx={308} cy={158} r={3} className="fill-stone-600 dark:fill-stone-300" />
          <text x={314} y={164} className="fill-stone-600 dark:fill-stone-300 text-[8px] font-bold">−</text>

          {/* Rail positif non régulé V_C1 */}
          <path d="M308 94 V72 H496" fill="none" stroke="#f59e0b" strokeWidth={2.3} />
          <text x={402} y={64} textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[8.5px] font-bold font-mono-num">
            V_in = {v.vBusAvg.toFixed(1)} V (ΔV {v.dVbus.toFixed(1)} V)
          </text>

          {/* Rail masse DC (séparé de AC2 grâce au pont de croisement) */}
          <path d="M308 158 V192 H708" fill="none" className={INK} strokeWidth={1.8} />
          <Gnd x={402} y={192} />

          {/* Condensateur réservoir C1 */}
          <Cap x={402} y1={72} y2={192} polar bad={c1Dry} />
          <Ref x={415} y={118} t={c1Dry ? 'C1 SEC!' : `C1 ${Math.round(params.c1 * 1e6)}µF`} bad={c1Dry} />
          <text x={415} y={129} className={`${SUB} text-[7px]`}>25 V · ESR {v.esrEff.toFixed(2)} Ω</text>

          {/* Condensateur céramique C2 */}
          <Cap x={464} y1={72} y2={192} />
          <Ref x={474} y={126} t="C2 100n" />

          {/* Régulateur linéaire U1 LM7805 + radiateur */}
          {heat > 0.15 && (
            <rect
              x={492}
              y={52}
              width={92}
              height={68}
              rx={8}
              fill={v.thermalTrip ? '#ef4444' : '#f97316'}
              opacity={0.08 + heat * 0.25}
            />
          )}
          {!noHs && (
            <g>
              <path d="M506 58 V46 H512 V58 H520 V46 H526 V58 H534 V46 H540 V58 H548 V46 H554 V58 H562 V46 H568 V58" fill="none" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth={2} />
              <text x={538} y={42} textAnchor="middle" className={`${SUB} text-[6.8px] font-mono-num`}>
                Radiateur · {Math.round(v.rthEff)} K/W
              </text>
            </g>
          )}
          {noHs && (
            <text x={538} y={48} textAnchor="middle" className="fill-rose-600 text-[7.5px] font-bold">
              {tr(lang, 'RADIATEUR ABSENT !', 'المبدّد غائب!', 'NO HEATSINK!')}
            </text>
          )}
          <Ic x={496} y={58} w={84} h={52} refd="U1" part="LM7805" active={outAlive} bad={v.thermalTrip} />
          <text x={502} y={76} className={`${SUB} text-[6.8px]`}>IN</text>
          <text x={574} y={76} textAnchor="end" className={`${SUB} text-[6.8px]`}>OUT</text>
          <text x={538} y={104} textAnchor="middle" className={`${SUB} text-[6.8px]`}>GND</text>
          <line x1={538} y1={110} x2={538} y2={192} className={INK} strokeWidth={1.6} />
          <text x={538} y={132} textAnchor="middle" className={`${v.thermalTrip ? 'fill-rose-600' : 'fill-orange-600 dark:fill-orange-300'} text-[7.5px] font-bold font-mono-num`}>
            {Math.round(v.tJ)} °C · {v.pReg.toFixed(2)} W
          </text>

          {/* Sortie 5 V */}
          <path d="M580 72 H708" fill="none" stroke={outAlive ? '#10b981' : '#f43f5e'} strokeWidth={2.4} />
          <text x={645} y={64} textAnchor="middle" className={`${outAlive ? 'fill-emerald-700 dark:fill-emerald-300' : 'fill-rose-600'} text-[9px] font-bold font-mono-num`}>
            {v.vOutAvg.toFixed(2)} V · {params.iOut.toFixed(2)} A
          </text>

          {/* C3 sortie */}
          <Cap x={614} y1={72} y2={192} polar />
          <Ref x={626} y={126} t="C3 10µF" />

          {/* LED témoin + R1 */}
          <Res x={662} y1={72} y2={126} />
          <Ref x={672} y={102} t="R1 330Ω" />
          <Diode x1={662} y1={126} x2={662} y2={192} glow={outAlive && v.vOutAvg > 2} />
          <circle cx={662} cy={159} r={10} fill="#22c55e" opacity={outAlive && v.vOutAvg > 2 ? 0.25 : 0} />
          <path d="M671 154 L679 148 M672 161 L680 155" stroke={outAlive && v.vOutAvg > 2 ? '#16a34a' : '#94a3b8'} strokeWidth={1.1} strokeLinecap="round" />
          <Ref x={674} y={172} t="LED" />

          {/* Bornier sortie J2 */}
          <Term x={708} y={72} />
          <Term x={708} y={192} />
          <text x={720} y={75} className="fill-emerald-700 dark:fill-emerald-300 text-[8px] font-bold">+5V</text>
          <text x={720} y={195} className={`${TXT} text-[8px] font-bold`}>GND</text>
          <Ref x={718} y={134} t="J2" />

          {/* Légende phases en bas à gauche */}
          <rect x={16} y={216} width={388} height={68} rx={7} className="fill-white/85 stroke-sky-200 dark:fill-stone-900/80 dark:stroke-stone-700" />
          <text x={28} y={234} className={`${TXT} text-[9px] font-bold`}>
            {tr(lang, 'Bilan énergétique instantané', 'حصيلة الطاقة الفورية', 'Instant power budget')}
          </text>
          <text x={28} y={250} className="fill-emerald-700 dark:fill-emerald-300 text-[8.5px] font-mono-num font-semibold">
            P_out = {v.pOut.toFixed(2)} W   ·   η = {Math.round(v.eta * 100)} %
          </text>
          <text x={28} y={266} className="fill-orange-700 dark:fill-orange-300 text-[8px] font-mono-num">
            P_7805 = {v.pReg.toFixed(2)} W  ·  P_pont = {v.pBridge.toFixed(2)} W  ·  P_TR1 = {v.pTrafo.toFixed(2)} W
          </text>
          <text x={28} y={278} className={`${SUB} text-[7px] font-mono-num`}>
            I_crête diode ≈ {v.iPeakDiode.toFixed(2)} A  ·  f_redr = {v.fRect} Hz  ·  V_do = {LN.vDrop.toFixed(1)} V
          </text>

          {/* Mini-oscilloscope en bas à droite */}
          <rect x={420} y={216} width={324} height={68} rx={7} className="fill-white stroke-sky-200 dark:fill-stone-900 dark:stroke-stone-700" />
          <line x1={430} y1={y7} x2={730} y2={y7} stroke="#ef4444" strokeWidth={0.9} strokeDasharray="3 3" opacity={0.7} />
          <text x={732} y={y7 + 3} className="fill-rose-500 text-[6.5px] font-mono-num">7V</text>
          <path d={busPath} fill="none" stroke="#f59e0b" strokeWidth={1.3} strokeDasharray="3 2" />
          <path d={outPath} fill="none" stroke="#10b981" strokeWidth={1.8} />
          <text x={430} y={228} className={`${SUB} text-[7px] font-mono-num`}>
            40 ms · V_in (orange) vs V_out (vert)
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
              onClick={() => (setPlay(false), setHalf(m.id))}
              className={`px-2 py-1 rounded-md text-[11px] font-semibold border cursor-pointer ${
                half === m.id ? 'bg-sky-600 border-sky-600 text-white' : 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200'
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
