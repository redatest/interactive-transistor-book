import React, { useMemo, useState } from 'react';
import { AlertTriangle, Cpu, Info, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { BiText, Lang, tr } from '../types';
import { computeZenerSimulation, ZENER_PARTS, ZenerCard, ZenerSimParams, ZenerSimReadout } from '../utils/zenerPhysics';
import { playRelayClick } from '../utils/sound';
import { ZenerSchematic } from './ZenerSchematic';
import { ZenerPcbView } from './ZenerPcbView';
import { InductorScope } from './InductorScope';
import { ZenerAnalogyView } from './ZenerAnalogyView';

type StageView = 'pcb' | 'schematic' | 'scope' | 'analogy';

interface Props {
  params: ZenerSimParams;
  setParams: React.Dispatch<React.SetStateAction<ZenerSimParams>>;
  onReset: () => void;
  lang: Lang;
  muted: boolean;
  onToggleMute: () => void;
  analogyTitle: string;
  analogyText: string;
  /** Optional precomputed simulation (avoids computing twice). */
  sim?: ZenerSimReadout;
}

type NumKey = {
  [K in keyof ZenerSimParams]: ZenerSimParams[K] extends number ? K : never;
}[keyof ZenerSimParams];

interface SliderSpec {
  key: NumKey;
  label: BiText;
  min: number;
  max: number;
  step?: number;
  log?: boolean;
  fmt: (v: number) => string;
  accent?: string;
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
const fMA = (v: number) => (v < 1 ? `${sig(v * 1000)} µA` : `${sig(v)} mA`);

const S = {
  vz: (key: NumKey = 'vz', label: BiText = { fr: 'Tension Zener V_Z', ar: 'جهد زينر V_Z', en: 'Zener voltage V_Z' }): SliderSpec => ({ key, label, min: 2.4, max: 24, step: 0.1, fmt: fV, accent: 'accent-teal-600' }),
  vin: (min: number, max: number, label: BiText = { fr: 'Entrée V_in', ar: 'الدخل V_in', en: 'Input V_in' }): SliderSpec => ({ key: 'sourceV', label, min, max, step: 0.5, fmt: fV, accent: 'accent-sky-600' }),
  r: (min: number, max: number, label: BiText = { fr: 'Résistance R', ar: 'المقاومة R', en: 'Resistance R' }): SliderSpec => ({ key: 'resistanceOhm', label, min, max, log: true, fmt: fOhm, accent: 'accent-amber-600' }),
  rl: (min: number, max: number): SliderSpec => ({ key: 'loadOhm', label: { fr: 'Charge R_L', ar: 'الحمل R_L', en: 'Load R_L' }, min, max, log: true, fmt: fOhm, accent: 'accent-emerald-600' }),
  t: (min: number, max: number, label: BiText = { fr: 'Température T', ar: 'الحرارة T', en: 'Temperature T' }): SliderSpec => ({ key: 'tempC', label, min, max, step: 1, fmt: (v) => `${v} °C`, accent: 'accent-rose-600' }),
  rz: (): SliderSpec => ({ key: 'rz', label: { fr: 'Résistance dynamique r_z', ar: 'المقاومة الديناميكية r_z', en: 'Dynamic resistance r_z' }, min: 0.5, max: 50, log: true, fmt: fOhm, accent: 'accent-stone-600' }),
};

function slidersFor(p: ZenerSimParams): SliderSpec[] {
  switch (p.topology) {
    case 'principle':
      return [
        { key: 'sourceV', label: { fr: 'Source E (− = inverse)', ar: 'المصدر E (− = عكسي)', en: 'Source E (− = reverse)' }, min: -20, max: 20, step: 0.5, fmt: fV, accent: 'accent-sky-600' },
        S.r(47, 10000),
        S.vz(),
        S.rz(),
      ];
    case 'breakdown':
      return [S.vz(), S.t(-40, 150, { fr: 'Température de jonction T', ar: 'حرارة الوصلة T', en: 'Junction temperature T' })];
    case 'regulator':
      return [S.vin(0, 30), S.r(22, 4700), S.rl(47, 100000), S.vz(), S.rz()];
    case 'design':
      return [
        { key: 'vinMinV', label: { fr: 'V_in minimale', ar: 'V_in الدنيا', en: 'Minimum V_in' }, min: 3, max: 30, step: 0.5, fmt: fV, accent: 'accent-sky-600' },
        { key: 'vinMaxV', label: { fr: 'V_in maximale', ar: 'V_in القصوى', en: 'Maximum V_in' }, min: 3, max: 40, step: 0.5, fmt: fV, accent: 'accent-rose-600' },
        { key: 'ilMinMA', label: { fr: 'I_L minimal', ar: 'I_L الأدنى', en: 'Minimum I_L' }, min: 0, max: 100, step: 1, fmt: fMA, accent: 'accent-emerald-600' },
        { key: 'ilMaxMA', label: { fr: 'I_L maximal', ar: 'I_L الأقصى', en: 'Maximum I_L' }, min: 0, max: 200, step: 1, fmt: fMA, accent: 'accent-emerald-600' },
        S.vz(),
        { key: 'pmaxW', label: { fr: 'P_Z max', ar: 'P_Z القصوى', en: 'P_Z max' }, min: 0.25, max: 5, step: 0.25, fmt: (v) => `${v} W`, accent: 'accent-rose-600' },
        { key: 'izkMA', label: { fr: 'I_Z minimal (≥ I_ZK)', ar: 'I_Z الأدنى (≥ I_ZK)', en: 'Minimum I_Z (≥ I_ZK)' }, min: 0.25, max: 20, step: 0.25, fmt: fMA, accent: 'accent-amber-500' },
        S.r(10, 4700, { fr: 'R choisie', ar: 'R المختارة', en: 'Chosen R' }),
      ];
    case 'power':
      return [
        S.vin(0, 30),
        S.r(22, 2200),
        S.rl(22, 100000),
        S.t(0, 150, { fr: 'Ambiance T_a', ar: 'المحيط T_a', en: 'Ambient T_a' }),
        { key: 'pmaxW', label: { fr: 'P_Z max (boîtier)', ar: 'P_Z القصوى (العلبة)', en: 'P_Z max (package)' }, min: 0.25, max: 5, step: 0.25, fmt: (v) => `${v} W`, accent: 'accent-rose-600' },
        { key: 'rthKW', label: { fr: 'R_θJA', ar: 'R_θJA', en: 'R_θJA' }, min: 20, max: 400, step: 5, fmt: (v) => `${v} K/W`, accent: 'accent-stone-600' },
      ];
    case 'params': {
      const part = ZENER_PARTS[Math.round(p.partIndex)] ?? ZENER_PARTS[0];
      return [{ key: 'testCurrentMA', label: { fr: 'Courant d’essai I_Z', ar: 'تيار الاختبار I_Z', en: 'Test current I_Z' }, min: 0.05, max: part.izmMA * 1.3, log: true, fmt: fMA, accent: 'accent-teal-600' }];
    }
    case 'association':
      if (p.assoc === 'zener-diode') return [S.vin(0, 30, { fr: 'Source V_s', ar: 'المصدر V_s', en: 'Source V_s' }), S.r(100, 10000), S.vz(), S.t(-20, 100)];
      return [
        S.vin(0, 40, { fr: 'Source V_s', ar: 'المصدر V_s', en: 'Source V_s' }),
        S.r(10, 4700),
        S.vz('vz', { fr: 'V_Z1', ar: 'V_Z1', en: 'V_Z1' }),
        S.vz('vz2', { fr: 'V_Z2', ar: 'V_Z2', en: 'V_Z2' }),
      ];
    case 'clipper':
      return [
        { key: 'amplitudeV', label: { fr: 'Amplitude crête V̂_in', ar: 'اتساع القمّة V̂_in', en: 'Peak amplitude V̂_in' }, min: 0.5, max: 30, step: 0.5, fmt: fV, accent: 'accent-sky-600' },
        S.r(100, 22000),
        S.vz(),
        { key: 'freqHz', label: { fr: 'Fréquence f', ar: 'التردد f', en: 'Frequency f' }, min: 10, max: 10000, log: true, fmt: (v) => `${sig(v)} Hz`, accent: 'accent-fuchsia-600' },
        S.rl(1000, 1000000),
      ];
    case 'ballast':
    default:
      return [
        S.vin(5, 30),
        S.r(100, 4700),
        S.vz(),
        S.rl(10, 10000),
        { key: 'beta', label: { fr: 'Gain β du transistor', ar: 'ربح الترانزستور β', en: 'Transistor gain β' }, min: 20, max: 300, step: 5, fmt: (v) => `${v}`, accent: 'accent-stone-600' },
      ];
  }
}

const toneClass: Record<ZenerCard['tone'], string> = {
  teal: 'text-teal-700 dark:text-teal-400',
  amber: 'text-amber-700 dark:text-amber-400',
  sky: 'text-sky-700 dark:text-sky-400',
  emerald: 'text-emerald-700 dark:text-emerald-400',
  rose: 'text-rose-700 dark:text-rose-400',
  stone: 'text-stone-900 dark:text-stone-100',
};

const Slider: React.FC<{ spec: SliderSpec; value: number; lang: Lang; onChange: (v: number) => void }> = ({ spec, value, lang, onChange }) => {
  const pos = spec.log ? (1000 * Math.log10(value / spec.min)) / Math.log10(spec.max / spec.min) : value;
  const handle = (raw: number) => {
    if (!spec.log) return onChange(raw);
    onChange(sig(spec.min * (spec.max / spec.min) ** (raw / 1000), 3));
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
        className={`${spec.accent ?? 'accent-teal-600'} cursor-pointer`}
      />
    </label>
  );
};

const Toggle: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => (
  <button
    type="button"
    onClick={onClick}
    className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
      active ? 'bg-teal-600 text-white' : 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white'
    }`}
  >
    {children}
  </button>
);

const Segmented: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="flex flex-wrap items-center gap-1 rounded-lg border border-stone-300 dark:border-stone-700 p-0.5 bg-stone-100 dark:bg-stone-900">{children}</div>
);

export const ZenerBench: React.FC<Props> = ({ params, setParams, onReset, lang, muted, onToggleMute, analogyTitle, analogyText, sim: simProp }) => {
  const [stage, setStage] = useState<StageView>('pcb');
  const sim = useMemo(() => simProp ?? computeZenerSimulation(params), [simProp, params]);
  const sliders = slidersFor(params);
  const set = <K extends keyof ZenerSimParams>(k: K, v: ZenerSimParams[K]) => setParams((p) => ({ ...p, [k]: v }));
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

  const loadButton = (
    <button
      type="button"
      onClick={() => (click(!params.loadOn), set('loadOn', !params.loadOn))}
      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
        params.loadOn ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-rose-600 text-white border-rose-600'
      }`}
    >
      {params.loadOn ? tr(lang, 'Charge branchée', 'الحمل موصول', 'Load connected') : tr(lang, 'Charge débranchée', 'الحمل مفصول', 'Load disconnected')}
    </button>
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
          <ZenerPcbView params={params} sim={sim} lang={lang} />
          <InductorScope plot={sim.plot} lang={lang} height={200} />
        </div>
      )}
      {stage === 'schematic' && (
        <div className="flex flex-col gap-3">
          <ZenerSchematic params={params} sim={sim} lang={lang} />
          <InductorScope plot={sim.plot} lang={lang} height={200} />
        </div>
      )}
      {stage === 'scope' && <InductorScope plot={sim.plot} lang={lang} height={320} />}
      {stage === 'analogy' && <ZenerAnalogyView sim={sim} lang={lang} analogyTitle={analogyTitle} analogyText={analogyText} />}

      <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-3">
          <Cpu className="w-3.5 h-3.5 text-teal-600" />
          <span>{tr(lang, 'Banc de réglage en direct', 'لوحة التحكم الحية', 'Live Parameter Controls')}</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {sliders.map((s) => (
            <Slider key={s.key} spec={s} value={params[s.key]} lang={lang} onChange={(v) => set(s.key, v)} />
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-3">
          {top === 'principle' && (
            <>
              {plotToggle({ fr: 'Courbe complète', ar: 'المنحنى الكامل', en: 'Full curve' }, { fr: 'Zoom coude (log)', ar: 'تكبير المنعطف (log)', en: 'Knee zoom (log)' })}
              <button
                type="button"
                onClick={() => (click(true), set('sourceV', -params.sourceV))}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-teal-500 text-teal-700 dark:text-teal-300 cursor-pointer"
              >
                {params.sourceV < 0 ? tr(lang, 'Retourner : directe', 'اقلب: مباشر', 'Flip: forward') : tr(lang, 'Retourner : inverse', 'اقلب: عكسي', 'Flip: reverse')}
              </button>
            </>
          )}
          {top === 'breakdown' && plotToggle({ fr: 'Zone de claquage', ar: 'منطقة الانهيار', en: 'Breakdown region' }, { fr: 'Carte TC(V_Z)', ar: 'خريطة TC(V_Z)', en: 'TC(V_Z) map' })}
          {top === 'regulator' && (
            <>
              {plotToggle({ fr: 'V_out(V_in)', ar: 'V_out(V_in)', en: 'V_out(V_in)' }, { fr: 'V_out(I_L)', ar: 'V_out(I_L)', en: 'V_out(I_L)' })}
              {loadButton}
            </>
          )}
          {top === 'design' && plotToggle({ fr: 'I_Z(V_in)', ar: 'I_Z(V_in)', en: 'I_Z(V_in)' }, { fr: 'Fenêtre I_Z(R)', ar: 'النافذة I_Z(R)', en: 'Window I_Z(R)' })}
          {top === 'power' && (
            <>
              {plotToggle({ fr: 'P(V_in)', ar: 'P(V_in)', en: 'P(V_in)' }, { fr: 'Déclassement', ar: 'تخفيض القدرة', en: 'Derating' })}
              {loadButton}
            </>
          )}
          {top === 'params' && (
            <>
              <Segmented>
                {ZENER_PARTS.map((part, i) => (
                  <Toggle key={part.ref} active={Math.round(params.partIndex) === i} onClick={() => setParams((p) => ({ ...p, partIndex: i, testCurrentMA: part.iztMA }))}>
                    {part.ref}
                  </Toggle>
                ))}
              </Segmented>
              {plotToggle({ fr: 'I_Z(V_R)', ar: 'I_Z(V_R)', en: 'I_Z(V_R)' }, { fr: 'r_z(I_Z)', ar: 'r_z(I_Z)', en: 'r_z(I_Z)' })}
            </>
          )}
          {top === 'association' && (
            <Segmented>
              {(
                [
                  ['series', { fr: 'Série', ar: 'توالٍ', en: 'Series' }],
                  ['parallel', { fr: 'Parallèle', ar: 'توازٍ', en: 'Parallel' }],
                  ['zener-diode', { fr: 'Zener + diode', ar: 'زينر + دايود', en: 'Zener + diode' }],
                ] as const
              ).map(([id, lab]) => (
                <Toggle key={id} active={params.assoc === id} onClick={() => (click(true), set('assoc', id))}>
                  {lab[lang]}
                </Toggle>
              ))}
            </Segmented>
          )}
          {top === 'clipper' && (
            <>
              <Segmented>
                <Toggle active={params.clipMode === 'single'} onClick={() => (click(false), set('clipMode', 'single'))}>
                  {tr(lang, '1 Zener', 'زينر واحد', '1 Zener')}
                </Toggle>
                <Toggle active={params.clipMode === 'double'} onClick={() => (click(true), set('clipMode', 'double'))}>
                  {tr(lang, '2 Zener tête-bêche', 'زينران متعاكسان', '2 back-to-back')}
                </Toggle>
              </Segmented>
              {plotToggle({ fr: 'Signaux v(t)', ar: 'الإشارات v(t)', en: 'Signals v(t)' }, { fr: 'Transfert', ar: 'التحويل', en: 'Transfer' })}
              {loadButton}
            </>
          )}
          {top === 'ballast' && plotToggle({ fr: 'V_out(I_L)', ar: 'V_out(I_L)', en: 'V_out(I_L)' }, { fr: 'V_out(V_in)', ar: 'V_out(V_in)', en: 'V_out(V_in)' })}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {sim.cards.map((c, i) => (
          <div key={i} className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-3">
            <div className="text-[11px] text-stone-500 dark:text-stone-400">{c.label[lang]}</div>
            <div className={`font-mono-num text-base sm:text-lg font-bold mt-0.5 ${toneClass[c.tone]}`} dir={c.valueBi ? undefined : 'ltr'}>
              {c.valueBi ? c.valueBi[lang] : c.value}
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-3 text-xs text-stone-700 dark:text-stone-200 flex items-start gap-2">
        <Info className="w-4 h-4 shrink-0 mt-0.5 text-teal-600" />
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
