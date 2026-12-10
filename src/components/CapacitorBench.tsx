import React, { useMemo, useState } from 'react';
import { AlertTriangle, Cpu, Info, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { BiText, Lang, tr } from '../types';
import { CapCard, CapSimParams, CapSimReadout, computeCapSimulation, eng } from '../utils/capacitorPhysics';
import { playRelayClick } from '../utils/sound';
import { CapacitorSchematic } from './CapacitorSchematic';
import { CapacitorPcbView } from './CapacitorPcbView';
import { InductorScope } from './InductorScope';
import { CapacitorAnalogyView } from './CapacitorAnalogyView';

type StageView = 'pcb' | 'schematic' | 'scope' | 'analogy';

interface Props {
  params: CapSimParams;
  setParams: React.Dispatch<React.SetStateAction<CapSimParams>>;
  onReset: () => void;
  lang: Lang;
  muted: boolean;
  onToggleMute: () => void;
  analogyTitle: string;
  analogyText: string;
  sim?: CapSimReadout;
}

type NumKey = {
  [K in keyof CapSimParams]: CapSimParams[K] extends number ? K : never;
}[keyof CapSimParams];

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
const fV = (v: number) => `${sig(v)} V`;
const fA = (v: number) => eng(v, 'A');
const fOhm = (v: number) => eng(v, 'Ω');
const fHz = (v: number) => eng(v, 'Hz');
const fC = (v: number) => eng(v * 1e-6, 'F');
const b = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

const cap = (min: number, max: number, key: NumKey = 'capUF', label: BiText = b('Capacité C', 'السعة C', 'Capacitance C')): SliderSpec => ({ key, label, min, max, log: true, fmt: fC, accent: 'accent-fuchsia-600' });
const volt = (min: number, max: number, label: BiText = b('Tension U', 'الجهد U', 'Voltage U'), log = false): SliderSpec => ({ key: 'supplyV', label, min, max, step: (max - min) / 200, log, fmt: fV, accent: 'accent-sky-600' });
const res = (min: number, max: number): SliderSpec => ({ key: 'resOhm', label: b('Résistance R', 'المقاومة R', 'Resistance R'), min, max, log: true, fmt: fOhm, accent: 'accent-amber-600' });
const freq = (min: number, max: number, label: BiText = b('Fréquence f', 'التردّد f', 'Frequency f')): SliderSpec => ({ key: 'freqHz', label, min, max, log: true, fmt: fHz, accent: 'accent-emerald-600' });

function slidersFor(p: CapSimParams): SliderSpec[] {
  switch (p.topology) {
    case 'principle':
      return [
        volt(0, 400, b('Tension de charge U', 'جهد الشحن U', 'Charging voltage U')),
        { key: 'epsR', label: b('Diélectrique εr', 'العازل εr', 'Dielectric εr'), min: 1, max: 100, log: true, fmt: (v) => `${sig(v)}`, accent: 'accent-fuchsia-600' },
        { key: 'gapUm', label: b('Écartement d', 'المسافة d', 'Gap d'), min: 50, max: 5000, log: true, fmt: (v) => (v >= 1000 ? `${sig(v / 1000)} mm` : `${sig(v)} µm`), accent: 'accent-stone-600' },
        { key: 'areaCm2', label: b('Surface A', 'المساحة A', 'Area A'), min: 10, max: 1000, log: true, fmt: (v) => `${sig(v)} cm²`, accent: 'accent-amber-600' },
      ];
    case 'capacitance':
      return [
        { key: 'areaCm2', label: b('Surface A (par couche)', 'المساحة A (لكل طبقة)', 'Area A (per layer)'), min: 0.001, max: 1000, log: true, fmt: (v) => `${sig(v)} cm²`, accent: 'accent-amber-600' },
        { key: 'gapUm', label: b('Épaisseur d’isolant d', 'سمك العازل d', 'Insulator thickness d'), min: 0.01, max: 10000, log: true, fmt: (v) => (v >= 1000 ? `${sig(v / 1000)} mm` : v < 1 ? `${sig(v * 1000)} nm` : `${sig(v)} µm`), accent: 'accent-stone-600' },
        { key: 'epsR', label: b('Permittivité relative εr', 'السماحية النسبية εr', 'Relative permittivity εr'), min: 1, max: 10000, log: true, fmt: (v) => `${sig(v)}`, accent: 'accent-fuchsia-600' },
        { key: 'layers', label: b('Nombre de couches N', 'عدد الطبقات N', 'Number of layers N'), min: 1, max: 500, log: true, fmt: (v) => `${Math.round(v)}`, accent: 'accent-sky-600' },
      ];
    case 'didt':
      return [
        cap(0.1, 1000),
        volt(0.5, 20, b('Amplitude A', 'السعة A', 'Amplitude A')),
        freq(1, 10000),
        ...(p.wave === 'square' ? [{ key: 'riseUs' as NumKey, label: b('Durée des fronts t_r', 'مدّة الحواف t_r', 'Edge time t_r'), min: 0.1, max: 1000, log: true, fmt: (v: number) => eng(v * 1e-6, 's'), accent: 'accent-rose-600' }] : []),
      ];
    case 'energy':
      return [cap(0.001, 1e7), volt(0.5, 500, b('Tension de charge U', 'جهد الشحن U', 'Charging voltage U'), true), res(0.1, 1e6)];
    case 'combination':
      return [
        cap(0.1, 1000, 'c1UF', b('C₁', 'C₁', 'C₁')),
        cap(0.1, 1000, 'c2UF', b('C₂', 'C₂', 'C₂')),
        cap(0.1, 1000, 'c3UF', b('C₃', 'C₃', 'C₃')),
        volt(1, 100),
        { key: 'ratedV', label: b('Tension nominale de chaque condensateur', 'الجهد الاسمي لكل مكثّف', 'Rated voltage of each capacitor'), min: 5, max: 100, step: 1, fmt: fV, accent: 'accent-rose-600' },
      ];
    case 'dc-ac':
      return [
        volt(0.1, 50, p.sourceMode === 'dc' ? b('Tension continue U', 'الجهد المستمر U', 'DC voltage U') : b('Tension efficace U', 'الجهد الفعّال U', 'RMS voltage U')),
        ...(p.sourceMode !== 'dc' ? [freq(1, 10000)] : []),
        res(1, 1e6),
        cap(0.01, 1000),
        ...(p.sourceMode === 'mixed' ? [{ key: 'dcOffsetV' as NumKey, label: b('Composante continue', 'المركّبة المستمرّة', 'DC component'), min: 0, max: 15, step: 0.1, fmt: fV, accent: 'accent-stone-600' }] : []),
      ];
    case 'reactance':
      return [freq(1, 1e6), cap(0.001, 1000), volt(1, 400, b('Tension efficace U', 'الجهد الفعّال U', 'RMS voltage U'))];
    case 'rc':
      return [
        res(10, 1e6),
        cap(0.001, 10000),
        volt(1, 24),
        ...(p.rcMode === 'square' ? [{ key: 'squareHz' as NumKey, label: b('Fréquence du créneau', 'تردّد المربّع', 'Square-wave frequency'), min: 1, max: 100000, log: true, fmt: fHz, accent: 'accent-emerald-600' }] : []),
      ];
    case 'real':
      return [
        cap(0.001, 10000),
        { key: 'esrOhm', label: b('ESR', 'ESR', 'ESR'), min: 0.001, max: 5, log: true, fmt: fOhm, accent: 'accent-amber-600' },
        { key: 'eslNH', label: b('ESL', 'ESL', 'ESL'), min: 0.1, max: 100, log: true, fmt: (v) => `${sig(v)} nH`, accent: 'accent-violet-600' },
        freq(10, 1e8),
        { key: 'rippleA', label: b('Courant d’ondulation (eff.)', 'تيار التموّج (الفعّال)', 'Ripple current (RMS)'), min: 0, max: 5, step: 0.05, fmt: fA, accent: 'accent-rose-600' },
        { key: 'leakMOhm', label: b('Résistance de fuite R_f', 'مقاومة التسرّب R_f', 'Leakage resistance R_l'), min: 0.01, max: 1e5, log: true, fmt: (v) => eng(v * 1e6, 'Ω'), accent: 'accent-stone-600' },
      ];
    case 'application':
    default:
      if (p.app === 'smoothing')
        return [
          { key: 'transformerV', label: b('Tension du transformateur (eff.)', 'جهد المحوّل (الفعّال)', 'Transformer voltage (RMS)'), min: 5, max: 48, step: 0.5, fmt: fV, accent: 'accent-sky-600' },
          cap(10, 20000),
          { key: 'loadA', label: b('Courant de charge I', 'تيار الحمل I', 'Load current I'), min: 0.01, max: 5, log: true, fmt: fA, accent: 'accent-rose-600' },
        ];
      if (p.app === 'timer') return [res(1000, 1e7), cap(0.01, 1000), volt(3, 15, b('Alimentation', 'التغذية', 'Supply'))];
      return [res(10, 1e6), cap(0.001, 100), freq(1, 1e6, b('Fréquence du signal f', 'تردّد الإشارة f', 'Signal frequency f'))];
  }
}

const toneClass: Record<CapCard['tone'], string> = {
  fuchsia: 'text-fuchsia-700 dark:text-fuchsia-400',
  amber: 'text-amber-700 dark:text-amber-400',
  sky: 'text-sky-700 dark:text-sky-400',
  emerald: 'text-emerald-700 dark:text-emerald-400',
  rose: 'text-rose-700 dark:text-rose-400',
  stone: 'text-stone-900 dark:text-stone-100',
};

const Slider: React.FC<{ spec: SliderSpec; value: number; lang: Lang; onChange: (v: number) => void }> = ({ spec, value, lang, onChange }) => {
  const pos = spec.log ? (1000 * Math.log10(value / spec.min)) / Math.log10(spec.max / spec.min) : value;
  const handle = (raw: number) => (spec.log ? onChange(sig(spec.min * (spec.max / spec.min) ** (raw / 1000), 3)) : onChange(raw));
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
        className={`${spec.accent ?? 'accent-fuchsia-600'} cursor-pointer`}
      />
    </label>
  );
};

const Toggle: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => (
  <button
    type="button"
    onClick={onClick}
    className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
      active ? 'bg-fuchsia-600 text-white' : 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white'
    }`}
  >
    {children}
  </button>
);

const Segmented: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="flex flex-wrap items-center gap-1 rounded-lg border border-stone-300 dark:border-stone-700 p-0.5 bg-stone-100 dark:bg-stone-900">{children}</div>
);

export const CapacitorBench: React.FC<Props> = ({ params, setParams, onReset, lang, muted, onToggleMute, analogyTitle, analogyText, sim: simProp }) => {
  const [stage, setStage] = useState<StageView>('pcb');
  const sim = useMemo(() => simProp ?? computeCapSimulation(params), [simProp, params]);
  const sliders = slidersFor(params);
  const set = <K extends keyof CapSimParams>(k: K, v: CapSimParams[K]) => setParams((p) => ({ ...p, [k]: v }));
  const click = (on: boolean) => playRelayClick(muted, on);
  const top = params.topology;

  const plotToggle = (a: BiText, c: BiText) => (
    <Segmented>
      <Toggle active={params.plotMode === 'default'} onClick={() => set('plotMode', 'default')}>
        {a[lang]}
      </Toggle>
      <Toggle active={params.plotMode === 'alt'} onClick={() => set('plotMode', 'alt')}>
        {c[lang]}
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
          <button type="button" onClick={onReset} className="p-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 hover:bg-stone-50 cursor-pointer" title={tr(lang, 'Réinitialiser', 'إعادة ضبط', 'Reset')}>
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
          <CapacitorPcbView params={params} sim={sim} lang={lang} />
          <InductorScope plot={sim.plot} lang={lang} height={200} />
        </div>
      )}
      {stage === 'schematic' && (
        <div className="flex flex-col gap-3">
          <CapacitorSchematic params={params} sim={sim} lang={lang} />
          <InductorScope plot={sim.plot} lang={lang} height={200} />
        </div>
      )}
      {stage === 'scope' && <InductorScope plot={sim.plot} lang={lang} height={320} />}
      {stage === 'analogy' && <CapacitorAnalogyView params={params} sim={sim} lang={lang} analogyTitle={analogyTitle} analogyText={analogyText} />}

      <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-3">
          <Cpu className="w-3.5 h-3.5 text-fuchsia-600" />
          <span>{tr(lang, 'Banc de réglage en direct', 'لوحة التحكم الحية', 'Live Parameter Controls')}</span>
        </div>
        {sliders.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {sliders.map((s) => (
              <Slider key={s.key} spec={s} value={params[s.key]} lang={lang} onChange={(v) => set(s.key, v)} />
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2 pt-3">
          {top === 'principle' && (
            <>
              <button
                type="button"
                onClick={() => (click(!params.connected), set('connected', !params.connected))}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${params.connected ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-stone-600 text-white border-stone-600'}`}
              >
                {params.connected ? tr(lang, 'Source branchée (U imposée)', 'المنبع موصول (U مفروض)', 'Source connected (U fixed)') : tr(lang, 'Source débranchée (Q conservée)', 'المنبع مفصول (Q محفوظة)', 'Source disconnected (Q kept)')}
              </button>
              {plotToggle(b('Q(U)', 'Q(U)', 'Q(U)'), b('Énergie W(εr)', 'الطاقة W(εr)', 'Energy W(εr)'))}
            </>
          )}
          {top === 'capacitance' && plotToggle(b('C(d)', 'C(d)', 'C(d)'), b('C(εr)', 'C(εr)', 'C(εr)'))}
          {top === 'didt' && (
            <Segmented>
              {(
                [
                  ['triangle', b('Triangle', 'مثلث', 'Triangle')],
                  ['sine', b('Sinus', 'جيب', 'Sine')],
                  ['square', b('Créneau', 'مربّع', 'Square')],
                ] as const
              ).map(([w, l]) => (
                <Toggle key={w} active={params.wave === w} onClick={() => (click(true), set('wave', w))}>
                  {l[lang]}
                </Toggle>
              ))}
            </Segmented>
          )}
          {top === 'energy' && plotToggle(b('Énergies W(t)', 'الطاقات W(t)', 'Energies W(t)'), b('W(U) = ½CU²', 'W(U) = ½CU²', 'W(U) = ½CU²'))}
          {top === 'combination' && (
            <>
              <Segmented>
                {(
                  [
                    ['parallel', b('Parallèle', 'توازي', 'Parallel')],
                    ['series', b('Série', 'توالي', 'Series')],
                    ['mixed', b('Mixte', 'مختلط', 'Mixed')],
                  ] as const
                ).map(([m, l]) => (
                  <Toggle key={m} active={params.combo === m} onClick={() => (click(true), set('combo', m))}>
                    {l[lang]}
                  </Toggle>
                ))}
              </Segmented>
              {plotToggle(b('C_eq(C₂)', 'C_eq(C₂)', 'C_eq(C₂)'), b('Tensions U_k', 'الجهود U_k', 'Voltages U_k'))}
            </>
          )}
          {top === 'dc-ac' && (
            <Segmented>
              {(
                [
                  ['dc', b('Continu', 'مستمر', 'DC')],
                  ['ac', b('Alternatif', 'متناوب', 'AC')],
                  ['mixed', b('Continu + signal', 'مستمر + إشارة', 'DC + signal')],
                ] as const
              ).map(([m, l]) => (
                <Toggle key={m} active={params.sourceMode === m} onClick={() => (click(m !== 'dc'), set('sourceMode', m))}>
                  {l[lang]}
                </Toggle>
              ))}
            </Segmented>
          )}
          {top === 'reactance' && plotToggle(b('X_C(f)', 'X_C(f)', 'X_C(f)'), b('I(f)', 'I(f)', 'I(f)'))}
          {top === 'rc' && (
            <>
              <Segmented>
                {(
                  [
                    ['charge', b('Charge', 'شحن', 'Charge')],
                    ['discharge', b('Décharge', 'تفريغ', 'Discharge')],
                    ['square', b('Créneau', 'مربّع', 'Square wave')],
                  ] as const
                ).map(([m, l]) => (
                  <Toggle key={m} active={params.rcMode === m} onClick={() => (click(m === 'charge'), set('rcMode', m))}>
                    {l[lang]}
                  </Toggle>
                ))}
              </Segmented>
              {params.rcMode === 'square' && plotToggle(b('u_C', 'u_C', 'u_C'), b('u_R', 'u_R', 'u_R'))}
            </>
          )}
          {top === 'real' && plotToggle(b('|Z(f)|', '|Z(f)|', '|Z(f)|'), b('Autodécharge', 'التفريغ الذاتي', 'Self-discharge'))}
          {top === 'application' && (
            <Segmented>
              {(
                [
                  ['smoothing', b('Lissage d’alimentation', 'تنعيم التغذية', 'Power-supply smoothing')],
                  ['timer', b('Temporisation 555', 'مؤقّت 555', '555 timer')],
                  ['lowpass', b('Filtre passe-bas', 'مرشّح ممرّر منخفض', 'Low-pass filter')],
                ] as const
              ).map(([m, l]) => (
                <Toggle
                  key={m}
                  active={params.app === m}
                  onClick={() => (
                    click(true),
                    setParams((q) =>
                      m === 'smoothing'
                        ? { ...q, app: m, capUF: 2200, freqHz: 50 }
                        : m === 'timer'
                        ? { ...q, app: m, resOhm: 100000, capUF: 100, supplyV: 9 }
                        : { ...q, app: m, resOhm: 1600, capUF: 0.1, freqHz: 10000 }
                    )
                  )}
                >
                  {l[lang]}
                </Toggle>
              ))}
            </Segmented>
          )}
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
        <Info className="w-4 h-4 shrink-0 mt-0.5 text-fuchsia-600" />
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
