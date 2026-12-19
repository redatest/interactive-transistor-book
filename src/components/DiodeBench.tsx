import React, { useMemo, useState } from 'react';
import { AlertTriangle, Cpu, Info, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { BiText, Lang, tr } from '../types';
import { computeDiodeSimulation, DiodeCard, DiodeKind, DIODES, DiodeSimParams, DiodeSimReadout, isLed } from '../utils/diodePhysics';
import { playRelayClick } from '../utils/sound';
import { DiodeSchematic } from './DiodeSchematic';
import { DiodePcbView } from './DiodePcbView';
import { InductorScope } from './InductorScope';
import { DiodeAnalogyView } from './DiodeAnalogyView';

type StageView = 'pcb' | 'schematic' | 'scope' | 'analogy';

interface Props {
  params: DiodeSimParams;
  setParams: React.Dispatch<React.SetStateAction<DiodeSimParams>>;
  onReset: () => void;
  lang: Lang;
  muted: boolean;
  onToggleMute: () => void;
  analogyTitle: string;
  analogyText: string;
  sim?: DiodeSimReadout;
}

type NumKey = {
  [K in keyof DiodeSimParams]: DiodeSimParams[K] extends number ? K : never;
}[keyof DiodeSimParams];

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
const fHz = unitFmt('Hz');
const fH = (mH: number) => (mH >= 1000 ? `${sig(mH / 1000)} H` : `${sig(mH)} mH`);

const R = (min: number, max: number, key: NumKey = 'resistanceOhm', label: BiText = { fr: 'Résistance R', ar: 'المقاومة R', en: 'Resistance R' }): SliderSpec => ({ key, label, min, max, log: true, fmt: fOhm, accent: 'accent-amber-600' });
const AMP = (min: number, max: number, label: BiText): SliderSpec => ({ key: 'amplitudeV', label, min, max, step: 0.1, fmt: fV, accent: 'accent-sky-600' });

function slidersFor(p: DiodeSimParams): SliderSpec[] {
  switch (p.topology) {
    case 'rectifier':
      return [
        AMP(2, 40, { fr: 'Crête du secondaire V̂_s', ar: 'قمّة الثانوي V̂_s', en: 'Secondary peak V̂_s' }),
        R(10, 100000, 'loadOhm', { fr: 'Charge R_L', ar: 'الحمل R_L', en: 'Load R_L' }),
      ];
    case 'clipper':
      return [
        AMP(0.2, 30, { fr: 'Amplitude crête v̂_in', ar: 'اتساع القمّة v̂_in', en: 'Peak amplitude v̂_in' }),
        p.clipKind === 'clamp' ? R(1000, 1e6, 'resistanceOhm', { fr: 'Charge R_L', ar: 'الحمل R_L', en: 'Load R_L' }) : R(100, 100000),
        { key: 'freqHz', label: { fr: 'Fréquence f', ar: 'التردد f', en: 'Frequency f' }, min: 10, max: 10000, log: true, fmt: fHz, accent: 'accent-fuchsia-600' },
        ...(p.clipKind === 'biased' ? [{ key: 'biasV', label: { fr: 'Polarisation V_ref', ar: 'جهد الانحياز V_ref', en: 'Bias V_ref' }, min: 0, max: 12, step: 0.1, fmt: fV, accent: 'accent-indigo-600' } as SliderSpec] : []),
      ];
    case 'flyback':
      return [
        { key: 'sourceV', label: { fr: 'Alimentation V_s', ar: 'التغذية V_s', en: 'Supply V_s' }, min: 3, max: 24, step: 0.5, fmt: fV, accent: 'accent-sky-600' },
        { key: 'coilmH', label: { fr: 'Inductance L', ar: 'المحاثة L', en: 'Inductance L' }, min: 10, max: 2000, log: true, fmt: fH, accent: 'accent-violet-600' },
        R(50, 2000, 'coilOhm', { fr: 'Résistance de bobine', ar: 'مقاومة الوشيعة', en: 'Coil resistance' }),
      ];
    case 'dc':
    default:
      return [
        { key: 'sourceV', label: { fr: 'Source E (− = inverse)', ar: 'المصدر E (− = عكسي)', en: 'Source E (− = reverse)' }, min: -20, max: 20, step: 0.1, fmt: fV, accent: 'accent-sky-600' },
        R(10, 100000),
        { key: 'tempC', label: { fr: 'Température T', ar: 'الحرارة T', en: 'Temperature T' }, min: -40, max: 150, step: 1, fmt: (v) => `${v} °C`, accent: 'accent-rose-600' },
      ];
  }
}

const toneClass: Record<DiodeCard['tone'], string> = {
  indigo: 'text-indigo-700 dark:text-indigo-400',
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
        <span className="text-stone-700 dark:text-stone-300">{spec.label[lang]}</span>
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
        className={`${spec.accent ?? 'accent-indigo-600'} cursor-pointer`}
      />
    </label>
  );
};

const Toggle: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => (
  <button
    type="button"
    onClick={onClick}
    className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
      active ? 'bg-indigo-600 text-white' : 'text-stone-700 dark:text-stone-200 hover:text-stone-950 dark:hover:text-white'
    }`}
  >
    {children}
  </button>
);

const Segmented: React.FC<{ children: React.ReactNode; label?: string }> = ({ children, label }) => (
  <div className="flex flex-wrap items-center gap-1 rounded-lg border border-stone-300 dark:border-stone-700 p-0.5 bg-stone-100 dark:bg-stone-900">
    {label && <span className="px-1.5 text-[11px] text-stone-700 dark:text-stone-300">{label}</span>}
    {children}
  </div>
);

const CAPS = [0, 100, 220, 470, 1000, 2200, 4700];
const shortName = (k: DiodeKind): BiText =>
  k === 'LED-red'
    ? { fr: 'LED rouge', ar: 'LED حمراء', en: 'Red LED' }
    : k === 'LED-green'
      ? { fr: 'LED verte', ar: 'LED خضراء', en: 'Green LED' }
      : k === 'LED-blue'
        ? { fr: 'LED bleue', ar: 'LED زرقاء', en: 'Blue LED' }
        : k === 'LED-white'
          ? { fr: 'LED blanche', ar: 'LED بيضاء', en: 'White LED' }
          : { fr: k, ar: k, en: k };

export const DiodeBench: React.FC<Props> = ({ params, setParams, onReset, lang, muted, onToggleMute, analogyTitle, analogyText, sim: simProp }) => {
  const [stage, setStage] = useState<StageView>('pcb');
  const sim = useMemo(() => simProp ?? computeDiodeSimulation(params), [simProp, params]);
  const sliders = slidersFor(params);
  const set = <K extends keyof DiodeSimParams>(k: K, v: DiodeSimParams[K]) => setParams((p) => ({ ...p, [k]: v }));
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

  const diodePicker = (kinds: DiodeKind[]) => (
    <Segmented label={tr(lang, 'Diode', 'الدايود', 'Diode')}>
      {kinds.map((k) => (
        <Toggle key={k} active={params.diode === k} onClick={() => (click(true), set('diode', k))}>
          {isLed(k) ? (
            <span className="inline-flex items-center gap-1">
              <span className="w-2 h-2 rounded-full inline-block border border-stone-400" style={{ background: DIODES[k].led }} />
              {shortName(k)[lang]}
            </span>
          ) : (
            k
          )}
        </Toggle>
      ))}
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
                stage === tab.id ? 'bg-white dark:bg-stone-950 text-stone-900 dark:text-stone-100 shadow-xs' : 'text-stone-700 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white'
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
          <DiodePcbView params={params} sim={sim} lang={lang} />
          <InductorScope plot={sim.plot} lang={lang} height={200} />
        </div>
      )}
      {stage === 'schematic' && (
        <div className="flex flex-col gap-3">
          <DiodeSchematic params={params} sim={sim} lang={lang} />
          <InductorScope plot={sim.plot} lang={lang} height={200} />
        </div>
      )}
      {stage === 'scope' && <InductorScope plot={sim.plot} lang={lang} height={320} />}
      {stage === 'analogy' && <DiodeAnalogyView params={params} sim={sim} lang={lang} analogyTitle={analogyTitle} analogyText={analogyText} />}

      <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-700 dark:text-stone-300 mb-3">
          <Cpu className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
          <span>{tr(lang, 'Banc de réglage en direct', 'لوحة التحكم الحية', 'Live Parameter Controls')}</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {sliders.map((s) => (
            <Slider key={s.key} spec={s} value={params[s.key]} lang={lang} onChange={(v) => set(s.key, v)} />
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-3">
          {top === 'dc' && (
            <>
              {diodePicker(['1N4148', '1N4007', '1N5819', 'OA90', 'LED-red', 'LED-green', 'LED-blue', 'LED-white'])}
              {params.chapterId === 3 || params.chapterId === 9
                ? plotToggle({ fr: 'Courbe + droite de charge', ar: 'المنحنى + خط الحمل', en: 'Curve + load line' }, { fr: 'Comparer les familles', ar: 'مقارنة العائلات', en: 'Compare families' })
                : plotToggle({ fr: 'Échelle linéaire', ar: 'سلّم خطّي', en: 'Linear scale' }, { fr: 'Échelle log + 25 °C', ar: 'سلّم لوغاريتمي + 25 °C', en: 'Log scale + 25 °C' })}
              <button
                type="button"
                onClick={() => (click(true), set('sourceV', -params.sourceV))}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-indigo-500 text-indigo-700 dark:text-indigo-300 cursor-pointer"
              >
                {params.sourceV < 0 ? tr(lang, 'Retourner la pile : directe', 'اقلب البطارية: مباشر', 'Flip battery: forward') : tr(lang, 'Retourner la pile : inverse', 'اقلب البطارية: عكسي', 'Flip battery: reverse')}
              </button>
            </>
          )}
          {top === 'rectifier' && (
            <>
              <Segmented>
                {(
                  [
                    ['half', { fr: 'Simple alternance', ar: 'أحادي النصف', en: 'Half-wave' }],
                    ['bridge', { fr: 'Pont (4 diodes)', ar: 'جسر (4 دايودات)', en: 'Bridge (4 diodes)' }],
                    ['center', { fr: 'Point milieu', ar: 'نقطة وسطى', en: 'Centre-tap' }],
                  ] as const
                ).map(([id, lab]) => (
                  <Toggle key={id} active={params.rectMode === id} onClick={() => (click(true), set('rectMode', id))}>
                    {lab[lang]}
                  </Toggle>
                ))}
              </Segmented>
              <Segmented label="C">
                {CAPS.map((cu) => (
                  <Toggle key={cu} active={params.capUF === cu} onClick={() => (click(cu > 0), set('capUF', cu))}>
                    {cu === 0 ? tr(lang, 'aucun', 'بدون', 'none') : `${cu} µF`}
                  </Toggle>
                ))}
              </Segmented>
              <Segmented label="f">
                {[50, 60].map((f) => (
                  <Toggle key={f} active={params.freqHz === f} onClick={() => set('freqHz', f)}>
                    {f} Hz
                  </Toggle>
                ))}
              </Segmented>
              {diodePicker(['1N4007', '1N5819'])}
              {plotToggle({ fr: 'Entrée / sortie', ar: 'الدخل / الخرج', en: 'Input / output' }, { fr: 'Courant et tension d’une diode', ar: 'تيار وجهد دايود', en: 'One diode: i and v' })}
            </>
          )}
          {top === 'clipper' && (
            <>
              <Segmented>
                {(
                  [
                    ['shunt', { fr: '1 diode', ar: 'دايود واحد', en: '1 diode' }],
                    ['antiparallel', { fr: '2 tête-bêche', ar: '2 متعاكسان', en: '2 antiparallel' }],
                    ['biased', { fr: 'Polarisée V_ref', ar: 'منحاز V_ref', en: 'Biased V_ref' }],
                    ['clamp', { fr: 'Verrouillage C + D', ar: 'تثبيت C + D', en: 'Clamp C + D' }],
                  ] as const
                ).map(([id, lab]) => (
                  <Toggle key={id} active={params.clipKind === id} onClick={() => (click(true), set('clipKind', id))}>
                    {lab[lang]}
                  </Toggle>
                ))}
              </Segmented>
              {diodePicker(['1N4148', '1N5819', 'OA90'])}
              {params.clipKind !== 'clamp' && plotToggle({ fr: 'Signaux v(t)', ar: 'الإشارات v(t)', en: 'Signals v(t)' }, { fr: 'Transfert', ar: 'التحويل', en: 'Transfer' })}
            </>
          )}
          {top === 'flyback' && (
            <>
              <Segmented>
                {(
                  [
                    ['none', { fr: 'Sans protection', ar: 'بدون حماية', en: 'No protection' }],
                    ['diode', { fr: 'Diode de roue libre', ar: 'دايود العجلة الحرّة', en: 'Freewheel diode' }],
                    ['zener', { fr: 'Diode + Zener 24 V', ar: 'دايود + زينر 24 V', en: 'Diode + 24 V Zener' }],
                  ] as const
                ).map(([id, lab]) => (
                  <Toggle key={id} active={params.flyback === id} onClick={() => (click(true), set('flyback', id))}>
                    {lab[lang]}
                  </Toggle>
                ))}
              </Segmented>
              {plotToggle({ fr: 'i_L et v_CE', ar: 'i_L و v_CE', en: 'i_L and v_CE' }, { fr: 'v_CE seule', ar: 'v_CE وحدها', en: 'v_CE only' })}
              <button
                type="button"
                onClick={() => (click(!params.switchOn), set('switchOn', !params.switchOn))}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                  params.switchOn ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-stone-700 text-white border-stone-700'
                }`}
              >
                {params.switchOn ? tr(lang, 'Transistor passant (relais collé)', 'الترانزستور مارّ (المرحّل ملتصق)', 'Transistor on (relay energised)') : tr(lang, 'Transistor bloqué (instant de coupure)', 'الترانزستور محجوب (لحظة القطع)', 'Transistor off (turn-off instant)')}
              </button>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {sim.cards.map((c, i) => (
          <div key={i} className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-3">
            <div className="text-[11px] text-stone-700 dark:text-stone-300">{c.label[lang]}</div>
            <div className={`font-mono-num text-base sm:text-lg font-bold mt-0.5 ${toneClass[c.tone]}`} dir={c.valueBi ? undefined : 'ltr'}>
              {c.valueBi ? c.valueBi[lang] : c.value}
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-3 text-xs text-stone-700 dark:text-stone-200 flex items-start gap-2">
        <Info className="w-4 h-4 shrink-0 mt-0.5 text-indigo-600 dark:text-indigo-400" />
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
