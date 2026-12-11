import React, { useMemo, useState } from 'react';
import { AlertTriangle, Cpu, Info, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { BiText, Lang, tr } from '../types';
import {
  colorBands,
  computeResistorSimulation,
  nearestE,
  RATINGS,
  ResistorCard,
  ResistorSimParams,
  ResistorSimReadout,
  seriesForTol,
  SensorKind,
  TECH_KINDS,
  TECHS,
  TOLERANCES,
} from '../utils/resistorPhysics';
import { playRelayClick } from '../utils/sound';
import { ResistorSchematic } from './ResistorSchematic';
import { ResistorPcbView } from './ResistorPcbView';
import { InductorScope } from './InductorScope';
import { ResistorAnalogyView } from './ResistorAnalogyView';

type StageView = 'pcb' | 'schematic' | 'scope' | 'analogy';

interface Props {
  params: ResistorSimParams;
  setParams: React.Dispatch<React.SetStateAction<ResistorSimParams>>;
  onReset: () => void;
  lang: Lang;
  muted: boolean;
  onToggleMute: () => void;
  analogyTitle: string;
  analogyText: string;
  sim?: ResistorSimReadout;
}

type NumKey = {
  [K in keyof ResistorSimParams]: ResistorSimParams[K] extends number ? K : never;
}[keyof ResistorSimParams];

interface SliderSpec {
  key: NumKey;
  label: BiText;
  min: number;
  max: number;
  step?: number;
  log?: boolean;
  fmt: (v: number) => string;
  accent?: string;
  snap?: (v: number) => number;
}

const sig = (v: number, d = 3) => +v.toPrecision(d);
const unitFmt = (unit: string) => (v: number) => {
  const a = Math.abs(v);
  if (a >= 1e6) return `${sig(v / 1e6)} M${unit}`;
  if (a >= 1e3) return `${sig(v / 1e3)} k${unit}`;
  return `${sig(v)} ${unit}`;
};
const fV = (v: number) => `${+v.toFixed(2)} V`;
const fOhm = unitFmt('Ω');

const E = (min = 0, max = 24, label: BiText = { fr: 'Source E', ar: 'المصدر E', en: 'Source E' }): SliderSpec => ({ key: 'sourceV', label, min, max, step: 0.1, fmt: fV, accent: 'accent-sky-600' });
const R = (key: NumKey, label: string, min = 10, max = 1e6, snap?: (v: number) => number): SliderSpec => ({
  key,
  label: { fr: label, ar: label, en: label },
  min,
  max,
  log: true,
  fmt: fOhm,
  accent: 'accent-rose-600',
  snap,
});

function slidersFor(p: ResistorSimParams): SliderSpec[] {
  switch (p.topology) {
    case 'series':
    case 'parallel':
      return [E(0, 24), R('r1', 'R1', 10, 1e5), R('r2', 'R2', 10, 1e5), ...(p.nRes === 3 ? [R('r3', 'R3', 10, 1e5)] : [])];
    case 'power':
      return [E(0, 30), R('r1', 'R', 1, 1e4), { key: 'ambientC', label: { fr: 'Ambiante Ta', ar: 'حرارة المحيط Ta', en: 'Ambient Ta' }, min: -40, max: 150, step: 1, fmt: (v) => `${v} °C`, accent: 'accent-orange-600' }];
    case 'tolerance': {
      const s = seriesForTol(p.tolPct);
      const snap = (v: number) => nearestE(v, s);
      return [E(1, 24), R('r1', `R1 (${s})`, 10, 1e6, snap), R('r2', `R2 (${s})`, 10, 1e6, snap)];
    }
    case 'tempco':
      return [E(0, 24), R('r1', 'R₂₅', 1, 1e6), { key: 'tempC', label: { fr: 'Température T', ar: 'الحرارة T', en: 'Temperature T' }, min: -40, max: 150, step: 1, fmt: (v) => `${v} °C`, accent: 'accent-orange-600' }];
    case 'pot':
      return [
        E(0, 24),
        { key: 'wiper', label: { fr: 'Curseur x', ar: 'المزلق x', en: 'Wiper x' }, min: 0, max: 1, step: 0.01, fmt: (v) => v.toFixed(2), accent: 'accent-fuchsia-600' },
        R('potOhm', 'R_P', 100, 1e6),
        p.potMode === 'rheostat' ? R('r1', 'R_s', 10, 1e4) : R('loadOhm', 'R_L', 100, 1e6),
      ];
    case 'sensor':
      return [
        E(1, 12),
        R('r2', 'R_fixe', 100, 1e6),
        p.sensor === 'ldr'
          ? { key: 'lux', label: { fr: 'Éclairement', ar: 'الإضاءة', en: 'Illuminance' }, min: 0.1, max: 10000, log: true, fmt: (v) => `${sig(v)} lx`, accent: 'accent-yellow-500' }
          : { key: 'tempC', label: { fr: 'Température T', ar: 'الحرارة T', en: 'Temperature T' }, min: p.sensor === 'pt1000' ? 0 : -20, max: p.sensor === 'pt1000' ? 200 : 120, step: 1, fmt: (v) => `${v} °C`, accent: 'accent-orange-600' },
      ];
    case 'ohm':
    default:
      return [E(0, 24), R('r1', 'R', 10, 1e6)];
  }
}

const toneClass: Record<ResistorCard['tone'], string> = {
  rose: 'text-rose-700 dark:text-rose-400',
  amber: 'text-amber-700 dark:text-amber-400',
  sky: 'text-sky-700 dark:text-sky-400',
  emerald: 'text-emerald-700 dark:text-emerald-400',
  indigo: 'text-indigo-700 dark:text-indigo-400',
  stone: 'text-stone-900 dark:text-stone-100',
};

const Slider: React.FC<{ spec: SliderSpec; value: number; lang: Lang; onChange: (v: number) => void }> = ({ spec, value, lang, onChange }) => {
  const pos = spec.log ? (1000 * Math.log10(value / spec.min)) / Math.log10(spec.max / spec.min) : value;
  const handle = (raw: number) => {
    let v = spec.log ? sig(spec.min * (spec.max / spec.min) ** (raw / 1000), 3) : raw;
    if (spec.snap) v = spec.snap(v);
    onChange(v);
  };
  return (
    <label className="flex flex-col gap-1 text-xs">
      <div className="flex justify-between gap-2 font-mono-num">
        <span className="text-stone-600 dark:text-stone-400">{spec.label[lang]}</span>
        <span className="font-bold text-stone-900 dark:text-stone-100" dir="ltr">
          {spec.fmt(value)}
        </span>
      </div>
      <input
        type="range"
        min={spec.log ? 0 : spec.min}
        max={spec.log ? 1000 : spec.max}
        step={spec.log ? 1 : spec.step ?? 1}
        value={Math.max(spec.log ? 0 : spec.min, Math.min(spec.log ? 1000 : spec.max, pos))}
        onChange={(e) => handle(Number(e.target.value))}
        className={`${spec.accent ?? 'accent-rose-600'} cursor-pointer`}
      />
    </label>
  );
};

const Toggle: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => (
  <button
    type="button"
    onClick={onClick}
    className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
      active ? 'bg-rose-600 text-white' : 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white'
    }`}
  >
    {children}
  </button>
);

const Segmented: React.FC<{ children: React.ReactNode; label?: string }> = ({ children, label }) => (
  <div className="flex flex-wrap items-center gap-1 rounded-lg border border-stone-300 dark:border-stone-700 p-0.5 bg-stone-100 dark:bg-stone-900">
    {label && <span className="px-1.5 text-[11px] text-stone-500 dark:text-stone-400">{label}</span>}
    {children}
  </div>
);

/** Dessin d'une résistance traversante avec ses anneaux. */
export const BandStrip: React.FC<{ r: number; tol: number; lang: Lang; body?: string }> = ({ r, tol, lang, body }) => {
  const { bands, value } = colorBands(r, tol);
  const w = 200;
  const bw = 120;
  const x0 = (w - bw) / 2;
  const step = bw / (bands.length + 2.2);
  return (
    <div className="flex items-center gap-3">
      <svg viewBox={`0 0 ${w} 40`} className="w-48 shrink-0" direction="ltr" aria-hidden="true">
        <line x1={0} y1={20} x2={w} y2={20} stroke="#9ca3af" strokeWidth={3} />
        <rect x={x0} y={6} width={bw} height={28} rx={12} fill={body ?? (tol <= 1 ? '#5b8bd9' : '#d6c4a0')} stroke="#78716c" />
        {bands.map((b, i) => {
          const px = i < bands.length - 1 ? x0 + step * (i + 1) : x0 + bw - step * 0.95;
          return <rect key={i} x={px - step * 0.28} y={6} width={step * 0.56} height={28} fill={b.color} stroke="rgba(0,0,0,0.25)" strokeWidth={0.5} />;
        })}
      </svg>
      <div className="text-xs text-stone-700 dark:text-stone-200">
        <div className="font-mono-num font-bold" dir="ltr">
          {fOhm(value)} ±{tol} %
        </div>
        <div className="text-stone-500 dark:text-stone-400">{bands.map((b) => b.name[lang]).join(' · ')}</div>
      </div>
    </div>
  );
};

const SENSORS: { id: SensorKind; label: BiText }[] = [
  { id: 'ntc', label: { fr: 'CTN 10 kΩ', ar: 'CTN 10 kΩ', en: 'NTC 10 kΩ' } },
  { id: 'pt1000', label: { fr: 'Pt1000', ar: 'Pt1000', en: 'Pt1000' } },
  { id: 'ldr', label: { fr: 'LDR', ar: 'LDR', en: 'LDR' } },
];

export const ResistorBench: React.FC<Props> = ({ params, setParams, onReset, lang, muted, onToggleMute, analogyTitle, analogyText, sim: simProp }) => {
  const [stage, setStage] = useState<StageView>('pcb');
  const sim = useMemo(() => simProp ?? computeResistorSimulation(params), [simProp, params]);
  const sliders = slidersFor(params);
  const set = <K extends keyof ResistorSimParams>(k: K, v: ResistorSimParams[K]) => setParams((p) => ({ ...p, [k]: v }));
  const click = (on: boolean) => playRelayClick(muted, on);
  const top = params.topology;

  const plotToggle = (a: BiText, b: BiText) => (
    <Segmented>
      <Toggle active={params.plotMode === 'default'} onClick={() => set('plotMode', 'default')}>
        {a[lang]}
      </Toggle>
      <Toggle active={params.plotMode === 'alt'} onClick={() => set('plotMode', 'alt')}>
        {b[lang]}
      </Toggle>
    </Segmented>
  );

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1 p-1 rounded-lg bg-stone-200/75 dark:bg-stone-800/80">
          {(
            [
              { id: 'pcb', fr: 'Carte PCB', ar: 'البطاقة الإلكترونية', en: 'PCB Board' },
              { id: 'schematic', fr: 'Schéma animé', ar: 'المخطط المتحرّك', en: 'Live Schematic' },
              { id: 'scope', fr: 'Graphe', ar: 'المنحنى', en: 'Plot' },
              { id: 'analogy', fr: 'Analogie', ar: 'التشبيه', en: 'Analogy' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStage(tab.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                stage === tab.id ? 'bg-white dark:bg-stone-950 text-stone-900 dark:text-stone-100 shadow-xs' : 'text-stone-600 dark:text-stone-400 hover:text-stone-900'
              }`}
            >
              {tab[lang]}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onReset}
            className="p-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 hover:bg-stone-50 cursor-pointer"
            title={tr(lang, 'Réinitialiser', 'إعادة ضبط', 'Reset')}
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onToggleMute}
            className="p-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 hover:bg-stone-50 cursor-pointer"
            title={muted ? tr(lang, 'Activer le son', 'تشغيل الصوت', 'Unmute') : tr(lang, 'Couper le son', 'كتم الصوت', 'Mute')}
          >
            {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {stage === 'pcb' && (
        <div className="flex flex-col gap-3">
          <ResistorPcbView params={params} sim={sim} lang={lang} />
          <InductorScope plot={sim.plot} lang={lang} height={200} />
        </div>
      )}
      {stage === 'schematic' && (
        <div className="flex flex-col gap-3">
          <ResistorSchematic params={params} sim={sim} lang={lang} />
          <InductorScope plot={sim.plot} lang={lang} height={200} />
        </div>
      )}
      {stage === 'scope' && <InductorScope plot={sim.plot} lang={lang} height={320} />}
      {stage === 'analogy' && <ResistorAnalogyView params={params} sim={sim} lang={lang} analogyTitle={analogyTitle} analogyText={analogyText} />}

      <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-3">
          <Cpu className="w-3.5 h-3.5 text-rose-600" />
          <span>{tr(lang, 'Banc de réglage en direct', 'لوحة التحكم الحية', 'Live Parameter Controls')}</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {sliders.map((s) => (
            <Slider key={s.key} spec={s} value={params[s.key]} lang={lang} onChange={(v) => set(s.key, v)} />
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-3">
          {top === 'ohm' && plotToggle({ fr: 'Droite U(I)', ar: 'الخط U(I)', en: 'U(I) line' }, { fr: 'I(R) à E fixe', ar: 'I(R) بجهد ثابت', en: 'I(R) at fixed E' })}
          {(top === 'series' || top === 'parallel') && (
            <>
              <Segmented label={tr(lang, 'Résistances', 'المقاومات', 'Resistors')}>
                {([2, 3] as const).map((n) => (
                  <Toggle key={n} active={params.nRes === n} onClick={() => (click(n === 3), set('nRes', n))}>
                    {n}
                  </Toggle>
                ))}
              </Segmented>
              {top === 'series'
                ? plotToggle({ fr: 'Escalier de potentiel', ar: 'درج الكمون', en: 'Potential staircase' }, { fr: 'I selon la dernière R', ar: 'I بدلالة آخر R', en: 'I vs last R' })
                : plotToggle({ fr: 'R_eq selon la dernière R', ar: 'R_eq بدلالة آخر R', en: 'R_eq vs last R' }, { fr: 'Courants de branche', ar: 'تيارات الفروع', en: 'Branch currents' })}
            </>
          )}
          {top === 'power' && (
            <>
              <Segmented label={tr(lang, 'P nominale', 'P الاسمية', 'Rating')}>
                {RATINGS.map((w) => (
                  <Toggle key={w} active={params.ratingW === w} onClick={() => (click(true), set('ratingW', w))}>
                    {w === 0.125 ? '⅛' : w === 0.25 ? '¼' : w === 0.5 ? '½' : w} W
                  </Toggle>
                ))}
              </Segmented>
              {plotToggle({ fr: 'Courbe de déclassement', ar: 'منحنى التخفيض', en: 'Derating curve' }, { fr: 'Point chaud T(P)', ar: 'النقطة الساخنة T(P)', en: 'Hot spot T(P)' })}
            </>
          )}
          {top === 'tolerance' && (
            <>
              <Segmented label={tr(lang, 'Tolérance', 'التفاوت', 'Tolerance')}>
                {TOLERANCES.map((t) => (
                  <Toggle
                    key={t}
                    active={params.tolPct === t}
                    onClick={() => {
                      click(true);
                      const s = seriesForTol(t);
                      setParams((p) => ({ ...p, tolPct: t, r1: nearestE(p.r1, s), r2: nearestE(p.r2, s) }));
                    }}
                  >
                    ±{t} %
                  </Toggle>
                ))}
              </Segmented>
              {plotToggle({ fr: 'V_out au pire cas', ar: 'V_out في أسوأ حالة', en: 'Worst-case V_out' }, { fr: 'Séries E12 / E24', ar: 'السلسلتان E12 / E24', en: 'E12 / E24 series' })}
            </>
          )}
          {top === 'tempco' && (
            <>
              <Segmented label={tr(lang, 'Technologie', 'التقنية', 'Technology')}>
                {TECH_KINDS.map((k) => (
                  <Toggle key={k} active={params.tech === k} onClick={() => (click(true), set('tech', k))}>
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full inline-block" style={{ background: TECHS[k].color }} />
                      {TECHS[k].name[lang]}
                    </span>
                  </Toggle>
                ))}
              </Segmented>
              {plotToggle({ fr: 'Résistances de précision', ar: 'مقاومات الدقة', en: 'Precision resistors' }, { fr: 'Avec le cuivre', ar: 'مع النحاس', en: 'With copper' })}
            </>
          )}
          {top === 'pot' && (
            <>
              <Segmented>
                <Toggle active={params.potMode === 'divider'} onClick={() => (click(true), set('potMode', 'divider'))}>
                  {tr(lang, 'Diviseur (3 bornes)', 'مقسّم (3 أطراف)', 'Divider (3 pins)')}
                </Toggle>
                <Toggle active={params.potMode === 'rheostat'} onClick={() => (click(true), set('potMode', 'rheostat'))}>
                  {tr(lang, 'Rhéostat (2 bornes)', 'ريوستات (طرفان)', 'Rheostat (2 pins)')}
                </Toggle>
              </Segmented>
              {params.potMode === 'divider' && (
                <button
                  type="button"
                  onClick={() => (click(!params.loadOn), set('loadOn', !params.loadOn))}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${params.loadOn ? 'bg-rose-600 text-white border-rose-600' : 'border-rose-500 text-rose-700 dark:text-rose-300'}`}
                >
                  {params.loadOn ? tr(lang, 'Charge R_L branchée', 'الحمل R_L موصول', 'Load R_L connected') : tr(lang, 'Brancher la charge R_L', 'صِل الحمل R_L', 'Connect load R_L')}
                </button>
              )}
            </>
          )}
          {top === 'sensor' && (
            <>
              <Segmented label={tr(lang, 'Capteur', 'المستشعر', 'Sensor')}>
                {SENSORS.map((s) => (
                  <Toggle
                    key={s.id}
                    active={params.sensor === s.id}
                    onClick={() => {
                      click(true);
                      setParams((p) => ({ ...p, sensor: s.id, r2: s.id === 'pt1000' ? 1000 : 10000, tempC: s.id === 'pt1000' ? Math.max(0, p.tempC) : Math.min(120, p.tempC) }));
                    }}
                  >
                    {s.label[lang]}
                  </Toggle>
                ))}
              </Segmented>
              <button
                type="button"
                onClick={() => (click(true), set('sensorTop', !params.sensorTop))}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-rose-500 text-rose-700 dark:text-rose-300 cursor-pointer"
              >
                {params.sensorTop ? tr(lang, 'Capteur en haut du pont', 'المستشعر أعلى المقسّم', 'Sensor at the top') : tr(lang, 'Capteur en bas du pont', 'المستشعر أسفل المقسّم', 'Sensor at the bottom')}
              </button>
              {plotToggle({ fr: 'R du capteur', ar: 'R المستشعر', en: 'Sensor R' }, { fr: 'V_out', ar: 'V_out', en: 'V_out' })}
            </>
          )}
        </div>
        {top === 'tolerance' && (
          <div className="mt-3 grid grid-cols-1 gap-2 rounded-lg bg-stone-50 dark:bg-stone-950/60 border border-stone-200 dark:border-stone-800 p-3">
            <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">R1</div>
            <BandStrip r={params.r1} tol={params.tolPct} lang={lang} />
            <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">R2</div>
            <BandStrip r={params.r2} tol={params.tolPct} lang={lang} />
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {sim.cards.map((c, i) => (
          <div key={i} className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-3">
            <div className="text-[11px] text-stone-500 dark:text-stone-400">{c.label[lang]}</div>
            <div className={`font-mono-num ${c.valueBi ? 'text-xs' : 'text-base sm:text-lg'} font-bold mt-0.5 ${toneClass[c.tone]}`} dir={c.valueBi ? undefined : 'ltr'}>
              {c.valueBi ? c.valueBi[lang] : c.value}
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-3 text-xs text-stone-700 dark:text-stone-200 flex items-start gap-2">
        <Info className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
        <span>{sim.status[lang]}</span>
      </div>
      {sim.warning && (
        <div className="rounded-xl border border-rose-300 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/30 p-3 text-xs text-rose-800 dark:text-rose-200 flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{sim.warning[lang]}</span>
        </div>
      )}
    </div>
  );
};
