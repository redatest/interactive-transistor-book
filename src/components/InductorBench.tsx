import React, { useMemo, useState } from 'react';
import { AlertTriangle, Cpu, Info, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { BiText, Lang, tr } from '../types';
import {
  computeInductorSimulation,
  InductorCard,
  InductorSimParams,
  InductorSimReadout,
} from '../utils/inductorPhysics';
import { playRelayClick } from '../utils/sound';
import { InductorSchematic } from './InductorSchematic';
import { InductorPcbView } from './InductorPcbView';
import { InductorScope } from './InductorScope';
import { InductorAnalogyView } from './InductorAnalogyView';

type StageView = 'pcb' | 'schematic' | 'scope' | 'analogy';

interface Props {
  params: InductorSimParams;
  setParams: React.Dispatch<React.SetStateAction<InductorSimParams>>;
  onReset: () => void;
  lang: Lang;
  muted: boolean;
  onToggleMute: () => void;
  analogyTitle: string;
  analogyText: string;
  /** Optional precomputed simulation (avoids computing twice). */
  sim?: InductorSimReadout;
}

type NumKey = {
  [K in keyof InductorSimParams]: InductorSimParams[K] extends number ? K : never;
}[keyof InductorSimParams];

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
const unitFmt = (unit: string, scale = 1, prefixes = true) => (v: number) => {
  const x = v * scale;
  if (!prefixes) return `${sig(x)} ${unit}`;
  const a = Math.abs(x);
  if (a >= 1e6) return `${sig(x / 1e6)} M${unit}`;
  if (a >= 1e3) return `${sig(x / 1e3)} k${unit}`;
  if (a >= 1 || a === 0) return `${sig(x)} ${unit}`;
  if (a >= 1e-3) return `${sig(x * 1e3)} m${unit}`;
  if (a >= 1e-6) return `${sig(x * 1e6)} µ${unit}`;
  return `${sig(x * 1e9)} n${unit}`;
};
const fH_mH = unitFmt('H', 1e-3);
const fH_uH = unitFmt('H', 1e-6);
const fA = unitFmt('A');
const fV = unitFmt('V');
const fOhm = unitFmt('Ω');
const fHz = unitFmt('Hz');
const fMs = unitFmt('s', 1e-3);

const S = {
  lMH: (min: number, max: number, label: BiText = { fr: 'Inductance L', ar: 'المحاثة L', en: 'Inductance L' }): SliderSpec => ({ key: 'inductanceMH', label, min, max, log: true, fmt: fH_mH, accent: 'accent-violet-600' }),
  lUH: (min: number, max: number): SliderSpec => ({ key: 'inductanceUH', label: { fr: 'Inductance L', ar: 'المحاثة L', en: 'Inductance L' }, min, max, log: true, fmt: fH_uH, accent: 'accent-violet-600' }),
  i: (min: number, max: number, label: BiText = { fr: 'Courant I', ar: 'التيار I', en: 'Current I' }): SliderSpec => ({ key: 'currentA', label, min, max, step: 0.01, fmt: fA, accent: 'accent-amber-500' }),
  v: (min: number, max: number, label: BiText): SliderSpec => ({ key: 'voltageV', label, min, max, step: 0.5, fmt: fV, accent: 'accent-sky-600' }),
  r: (min: number, max: number, label: BiText = { fr: 'Résistance R', ar: 'المقاومة R', en: 'Resistance R' }): SliderSpec => ({ key: 'resistanceOhm', label, min, max, log: true, fmt: fOhm, accent: 'accent-amber-600' }),
  f: (min: number, max: number, label: BiText = { fr: 'Fréquence f', ar: 'التردد f', en: 'Frequency f' }): SliderSpec => ({ key: 'freqHz', label, min, max, log: true, fmt: fHz, accent: 'accent-fuchsia-600' }),
};

function slidersFor(p: InductorSimParams): SliderSpec[] {
  switch (p.topology) {
    case 'solenoid':
      return [
        { key: 'turns', label: { fr: 'Spires N', ar: 'عدد اللفّات N', en: 'Turns N' }, min: 5, max: 1000, step: 5, fmt: (v) => `${v}`, accent: 'accent-violet-600' },
        { key: 'lengthMM', label: { fr: 'Longueur l', ar: 'الطول l', en: 'Length l' }, min: 5, max: 200, step: 1, fmt: (v) => `${v} mm` },
        { key: 'diameterMM', label: { fr: 'Diamètre d', ar: 'القطر d', en: 'Diameter d' }, min: 2, max: 60, step: 1, fmt: (v) => `${v} mm` },
        { key: 'mur', label: { fr: 'Perméabilité µr (noyau)', ar: 'النفاذية µr (النواة)', en: 'Permeability µr (core)' }, min: 1, max: 500, log: true, fmt: (v) => `${sig(v)}`, accent: 'accent-stone-600' },
        S.i(0, 5),
      ];
    case 'didt':
      return [
        S.lMH(0.1, 100),
        S.i(0.1, 3, { fr: 'Courant crête I', ar: 'التيار الأقصى I', en: 'Peak current I' }),
        { key: 'riseMs', label: { fr: 'Temps de montée', ar: 'زمن الصعود', en: 'Rise time' }, min: 0.01, max: 10, log: true, fmt: fMs, accent: 'accent-emerald-600' },
        { key: 'fallMs', label: { fr: 'Temps de descente', ar: 'زمن النزول', en: 'Fall time' }, min: 0.005, max: 10, log: true, fmt: fMs, accent: 'accent-rose-600' },
      ];
    case 'energy':
      return [S.lMH(1, 500), S.i(0.1, 5), S.r(1, 5000, { fr: 'Résistance de décharge R_d', ar: 'مقاومة التفريغ R_d', en: 'Discharge resistor R_d' })];
    case 'ac-reactance':
      return [S.lMH(0.1, 1000), S.f(10, 1e6), S.v(1, 24, { fr: 'Tension U (eff.)', ar: 'الجهد U (فعّال)', en: 'Voltage U (rms)' }), S.r(1, 1000)];
    case 'combination': {
      const list: SliderSpec[] = [
        { key: 'inductanceMH', label: { fr: 'L₁', ar: 'L₁', en: 'L₁' }, min: 0.5, max: 50, step: 0.5, fmt: (v) => `${v} mH`, accent: 'accent-violet-600' },
        { key: 'l2MH', label: { fr: 'L₂', ar: 'L₂', en: 'L₂' }, min: 0.5, max: 50, step: 0.5, fmt: (v) => `${v} mH`, accent: 'accent-sky-600' },
      ];
      if (p.coilCount === 3) list.push({ key: 'l3MH', label: { fr: 'L₃', ar: 'L₃', en: 'L₃' }, min: 0.5, max: 50, step: 0.5, fmt: (v) => `${v} mH`, accent: 'accent-emerald-600' });
      return list;
    }
    case 'transformer':
      return [
        { key: 'turns', label: { fr: 'Spires primaire N₁', ar: 'لفّات الابتدائي N₁', en: 'Primary turns N₁' }, min: 10, max: 2000, step: 10, fmt: (v) => `${v}`, accent: 'accent-violet-600' },
        { key: 'n2', label: { fr: 'Spires secondaire N₂', ar: 'لفّات الثانوي N₂', en: 'Secondary turns N₂' }, min: 10, max: 2000, step: 5, fmt: (v) => `${v}`, accent: 'accent-emerald-600' },
        { key: 'kCoupling', label: { fr: 'Couplage k', ar: 'الاقتران k', en: 'Coupling k' }, min: 0.05, max: 1, step: 0.01, fmt: (v) => v.toFixed(2), accent: 'accent-stone-600' },
        S.lMH(0.01, 10000, { fr: 'Inductance primaire L₁', ar: 'محاثة الابتدائي L₁', en: 'Primary inductance L₁' }),
        S.v(1, 250, { fr: 'Tension primaire U₁', ar: 'الجهد الابتدائي U₁', en: 'Primary voltage U₁' }),
        S.f(10, 200000),
        S.r(1, 1000, { fr: 'Charge R', ar: 'الحمل R', en: 'Load R' }),
      ];
    case 'rl-transient':
      return [
        S.v(1, 24, { fr: 'Source E', ar: 'المصدر E', en: 'Source E' }),
        S.r(10, 1000),
        S.lMH(1, 1000),
        { key: 'timeRatioTau', label: { fr: 'Instant t / τ', ar: 'اللحظة t / τ', en: 'Instant t / τ' }, min: 0, max: 5, step: 0.1, fmt: (v) => `${v.toFixed(1)} τ`, accent: 'accent-fuchsia-600' },
      ];
    case 'real-coil':
      return [
        S.lUH(1, 1000),
        S.r(0.01, 5, { fr: 'Résistance du fil R_s', ar: 'مقاومة السلك R_s', en: 'Wire resistance R_s' }),
        { key: 'cpPF', label: { fr: 'Capacité parasite C_p', ar: 'السعة الطفيلية C_p', en: 'Parasitic capacitance C_p' }, min: 0.5, max: 50, log: true, fmt: (v) => `${sig(v)} pF`, accent: 'accent-sky-600' },
        S.f(1e3, 1e9),
        S.i(0, p.isatA * 2, { fr: 'Courant continu I', ar: 'التيار المستمر I', en: 'DC current I' }),
        { key: 'isatA', label: { fr: 'Courant de saturation I_sat', ar: 'تيار التشبّع I_sat', en: 'Saturation current I_sat' }, min: 0.5, max: 10, step: 0.1, fmt: fA, accent: 'accent-rose-600' },
      ];
    case 'buck':
      return [
        S.v(6, 36, { fr: 'Entrée V_in', ar: 'الدخل V_in', en: 'Input V_in' }),
        { key: 'voutV', label: { fr: 'Sortie V_out', ar: 'الخرج V_out', en: 'Output V_out' }, min: 1, max: Math.max(1.5, p.voltageV - 0.5), step: 0.1, fmt: fV, accent: 'accent-emerald-600' },
        S.f(20000, 2e6, { fr: 'Fréquence de découpage', ar: 'تردد التقطيع', en: 'Switching frequency' }),
        S.lUH(1, 220),
        S.i(0.05, 5, { fr: 'Courant de sortie I_out', ar: 'تيار الخرج I_out', en: 'Output current I_out' }),
      ];
    case 'lc-filter':
      return [
        S.lMH(0.01, 10),
        { key: 'capacitanceUF', label: { fr: 'Condensateur C', ar: 'المكثف C', en: 'Capacitor C' }, min: 0.1, max: 1000, log: true, fmt: (v) => `${sig(v)} µF`, accent: 'accent-sky-600' },
        S.r(1, 1000, { fr: 'Charge R', ar: 'الحمل R', en: 'Load R' }),
        S.f(10, 1e6, { fr: 'Fréquence observée f', ar: 'التردد المرصود f', en: 'Observed frequency f' }),
      ];
    case 'relay-flyback':
    default:
      return [
        S.v(5, 24, { fr: 'Alimentation V_s', ar: 'التغذية V_s', en: 'Supply V_s' }),
        S.r(50, 1000, { fr: 'Résistance bobine', ar: 'مقاومة الوشيعة', en: 'Coil resistance' }),
        S.lMH(10, 1000, { fr: 'Inductance bobine', ar: 'محاثة الوشيعة', en: 'Coil inductance' }),
      ];
  }
}

const toneClass: Record<InductorCard['tone'], string> = {
  violet: 'text-violet-700 dark:text-violet-400',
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
    const v = spec.min * (spec.max / spec.min) ** (raw / 1000);
    onChange(sig(v, 3));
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
        className={`${spec.accent ?? 'accent-violet-600'} cursor-pointer`}
      />
    </label>
  );
};

const Toggle: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => (
  <button
    type="button"
    onClick={onClick}
    className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
      active ? 'bg-violet-600 text-white' : 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white'
    }`}
  >
    {children}
  </button>
);

const Segmented: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="flex flex-wrap items-center gap-1 rounded-lg border border-stone-300 dark:border-stone-700 p-0.5 bg-stone-100 dark:bg-stone-900">{children}</div>
);

export const InductorBench: React.FC<Props> = ({ params, setParams, onReset, lang, muted, onToggleMute, analogyTitle, analogyText, sim: simProp }) => {
  const [stage, setStage] = useState<StageView>('pcb');
  const sim = useMemo(() => simProp ?? computeInductorSimulation(params), [simProp, params]);
  const sliders = slidersFor(params);
  const set = <K extends keyof InductorSimParams>(k: K, v: InductorSimParams[K]) => setParams((p) => ({ ...p, [k]: v }));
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
              { id: 'scope', fr: 'Oscilloscope', ar: 'راسم الإشارة', en: 'Oscilloscope' },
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
          <InductorPcbView params={params} sim={sim} lang={lang} />
          <InductorScope plot={sim.plot} lang={lang} height={200} />
        </div>
      )}
      {stage === 'schematic' && (
        <div className="flex flex-col gap-3">
          <InductorSchematic params={params} sim={sim} lang={lang} />
          <InductorScope plot={sim.plot} lang={lang} height={200} />
        </div>
      )}
      {stage === 'scope' && <InductorScope plot={sim.plot} lang={lang} height={320} />}
      {stage === 'analogy' && <InductorAnalogyView sim={sim} lang={lang} analogyTitle={analogyTitle} analogyText={analogyText} />}

      <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-3">
          <Cpu className="w-3.5 h-3.5 text-violet-600" />
          <span>{tr(lang, 'Banc de réglage en direct', 'لوحة التحكم الحية', 'Live Parameter Controls')}</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {sliders.map((s) => (
            <Slider key={s.key} spec={s} value={params[s.key]} lang={lang} onChange={(v) => set(s.key, v)} />
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-3">
          {top === 'solenoid' &&
            plotToggle({ fr: 'Graphe NΦ(I)', ar: 'منحنى NΦ(I)', en: 'NΦ(I) plot' }, { fr: 'Graphe L(N)', ar: 'منحنى L(N)', en: 'L(N) plot' })}
          {top === 'energy' &&
            plotToggle({ fr: 'Décharge i(t)', ar: 'التفريغ i(t)', en: 'Release i(t)' }, { fr: 'Énergie W(I)', ar: 'الطاقة W(I)', en: 'Energy W(I)' })}
          {top === 'ac-reactance' &&
            plotToggle({ fr: 'u(t) et i(t)', ar: 'u(t) و i(t)', en: 'u(t) and i(t)' }, { fr: 'X_L(f)', ar: 'X_L(f)', en: 'X_L(f)' })}
          {top === 'real-coil' &&
            plotToggle({ fr: '|Z|(f)', ar: '|Z|(f)', en: '|Z|(f)' }, { fr: 'Saturation L(I)', ar: 'التشبّع L(I)', en: 'Saturation L(I)' })}
          {top === 'combination' && (
            <>
              <Segmented>
                <Toggle active={params.combination === 'series'} onClick={() => (click(false), set('combination', 'series'))}>
                  {tr(lang, 'Série', 'توالي', 'Series')}
                </Toggle>
                <Toggle active={params.combination === 'parallel'} onClick={() => (click(true), set('combination', 'parallel'))}>
                  {tr(lang, 'Parallèle', 'توازي', 'Parallel')}
                </Toggle>
              </Segmented>
              <Segmented>
                <Toggle active={params.coilCount === 2} onClick={() => set('coilCount', 2)}>
                  {tr(lang, '2 bobines', 'وشيعتان', '2 coils')}
                </Toggle>
                <Toggle active={params.coilCount === 3} onClick={() => set('coilCount', 3)}>
                  {tr(lang, '3 bobines', '3 وشائع', '3 coils')}
                </Toggle>
              </Segmented>
            </>
          )}
          {top === 'rl-transient' && (
            <>
              <Segmented>
                <Toggle active={params.rlPhase === 'rise'} onClick={() => (click(true), set('rlPhase', 'rise'))}>
                  {tr(lang, 'Fermeture (montée)', 'الغلق (صعود)', 'Switch on (rise)')}
                </Toggle>
                <Toggle active={params.rlPhase === 'decay'} onClick={() => (click(false), set('rlPhase', 'decay'))}>
                  {tr(lang, 'Ouverture (extinction)', 'الفتح (انطفاء)', 'Switch off (decay)')}
                </Toggle>
              </Segmented>
              <div className="flex items-center gap-1 text-[11px] font-mono-num">
                {[0, 1, 2, 3, 5].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => set('timeRatioTau', t)}
                    className="px-2 py-1 rounded border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
                  >
                    {t}τ
                  </button>
                ))}
              </div>
            </>
          )}
          {top === 'relay-flyback' && (
            <button
              type="button"
              onClick={() => (click(!params.flybackDiode), set('flybackDiode', !params.flybackDiode))}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                params.flybackDiode ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-rose-600 text-white border-rose-600'
              }`}
            >
              {params.flybackDiode
                ? tr(lang, 'Diode de roue libre : présente', 'دايود الحماية: موجود', 'Flyback diode: fitted')
                : tr(lang, 'Diode de roue libre : retirée !', 'دايود الحماية: منزوع!', 'Flyback diode: removed!')}
            </button>
          )}
          {top === 'didt' && (
            <button
              type="button"
              onClick={() => (click(true), set('fallMs', params.fallMs > 0.05 ? 0.01 : 2))}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-rose-500 text-rose-700 dark:text-rose-300 cursor-pointer"
            >
              {params.fallMs > 0.05
                ? tr(lang, 'Couper brutalement (10 µs)', 'قطع مفاجئ (10 µs)', 'Cut abruptly (10 µs)')
                : tr(lang, 'Descente douce (2 ms)', 'نزول هادئ (2 ms)', 'Gentle fall (2 ms)')}
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {sim.cards.map((c, i) => (
          <div key={i} className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-3">
            <div className="text-[11px] text-stone-500 dark:text-stone-400">{c.label[lang]}</div>
            <div className={`font-mono-num text-base sm:text-lg font-bold mt-0.5 ${toneClass[c.tone]}`} dir="ltr">
              {c.value}
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-3 text-xs text-stone-700 dark:text-stone-200 flex items-start gap-2">
        <Info className="w-4 h-4 shrink-0 mt-0.5 text-violet-600" />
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
