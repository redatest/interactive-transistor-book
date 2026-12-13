import React, { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, Cpu, Info, RotateCcw, Volume2, VolumeX, Zap } from 'lucide-react';
import { BiText, Lang, tr } from '../types';
import {
  computeThyristorSimulation,
  IvDevice,
  OPTOS,
  OptoPart,
  scrCanLatch,
  ThyCard,
  ThyristorSimParams,
  ThyristorSimReadout,
  TRIAC_PARTS,
  TriacPart,
} from '../utils/thyristorPhysics';
import { playRelayClick } from '../utils/sound';
import { ThyristorSchematic } from './ThyristorSchematic';
import { ThyristorPcbView } from './ThyristorPcbView';
import { InductorScope } from './InductorScope';
import { ThyristorAnalogyView } from './ThyristorAnalogyView';

type StageView = 'pcb' | 'schematic' | 'scope' | 'analogy';

interface Props {
  params: ThyristorSimParams;
  setParams: React.Dispatch<React.SetStateAction<ThyristorSimParams>>;
  onReset: () => void;
  lang: Lang;
  muted: boolean;
  onToggleMute: () => void;
  analogyTitle: string;
  analogyText: string;
  sim?: ThyristorSimReadout;
}

type NumKey = {
  [K in keyof ThyristorSimParams]: ThyristorSimParams[K] extends number ? K : never;
}[keyof ThyristorSimParams];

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
  if (a > 0 && a < 1e-6) return `${sig(v * 1e9)} n${unit}`;
  if (a > 0 && a < 1e-3) return `${sig(v * 1e6)} µ${unit}`;
  if (a > 0 && a < 1) return `${sig(v * 1e3)} m${unit}`;
  return `${sig(v)} ${unit}`;
};
const fV = (v: number) => `${+v.toFixed(1)} V`;
const fOhm = unitFmt('Ω');
const fF = unitFmt('F');
const fH = unitFmt('H');
const fmA = (v: number) => `${+(v * 1000).toFixed(1)} mA`;
const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

const S = {
  supply: (min: number, max: number): SliderSpec => ({ key: 'supplyV', label: bi('Alimentation E', 'التغذية E', 'Supply E'), min, max, step: 0.5, fmt: fV, accent: 'accent-sky-600' }),
  load: (min: number, max: number, label = bi('Charge R', 'الحمل R', 'Load R')): SliderSpec => ({ key: 'loadOhm', label, min, max, log: true, fmt: fOhm, accent: 'accent-amber-500' }),
  ig: (max: number): SliderSpec => ({ key: 'ig', label: bi('Gâchette I_G', 'البوابة I_G', 'Gate I_G'), min: 0, max, step: max / 200, fmt: fmA, accent: 'accent-cyan-600' }),
  alpha: (): SliderSpec => ({ key: 'alphaDeg', label: bi('Angle α', 'الزاوية α', 'Angle α'), min: 0, max: 180, step: 1, fmt: (v) => `${v}°`, accent: 'accent-cyan-600' }),
  mains: (): SliderSpec => ({ key: 'mainsV', label: bi('Secteur (eff.)', 'الشبكة (فعّال)', 'Mains (RMS)'), min: 100, max: 250, step: 5, fmt: fV, accent: 'accent-sky-600' }),
};

function slidersFor(p: ThyristorSimParams): SliderSpec[] {
  switch (p.topology) {
    case 'scr-dc':
      return [S.supply(1, 30), S.load(5, 5000), S.ig(10e-3)];
    case 'iv':
      return p.device === 'scr' || p.device === 'triac' ? [S.ig(p.device === 'scr' ? 2.5e-3 : 6e-3)] : [];
    case 'scr-ac':
      return [S.alpha(), S.load(10, 2000), S.mains()];
    case 'relax':
      return [
        S.supply(p.relaxDev === 'sidac' ? 100 : 20, p.relaxDev === 'sidac' ? 300 : 100),
        { key: 'rTrig', label: bi('Résistance R', 'المقاومة R', 'Resistor R'), min: 1e3, max: 1e6, log: true, fmt: fOhm, accent: 'accent-amber-500' },
        { key: 'cTrig', label: bi('Condensateur C', 'المكثّف C', 'Capacitor C'), min: 10e-9, max: 10e-6, log: true, fmt: fF, accent: 'accent-indigo-500' },
      ];
    case 'quadrant':
      return [S.ig(50e-3), S.supply(5, 24), S.load(10, 500)];
    case 'dimmer':
      return [
        { key: 'rTrig', label: bi('Potentiomètre R', 'المقاومة المتغيّرة R', 'Pot R'), min: 4.7e3, max: 470e3, log: true, fmt: fOhm, accent: 'accent-amber-500' },
        { key: 'cTrig', label: bi('Condensateur C', 'المكثّف C', 'Capacitor C'), min: 22e-9, max: 470e-9, log: true, fmt: fF, accent: 'accent-indigo-500' },
        S.load(50, 3000, bi('Lampe R', 'المصباح R', 'Lamp R')),
      ];
    case 'phase':
      return [S.alpha(), S.load(10, 1000), S.mains()];
    case 'inductive':
      return [
        S.alpha(),
        S.load(5, 200),
        { key: 'loadL', label: bi('Inductance L', 'الحثّ L', 'Inductance L'), min: 0.005, max: 1, log: true, fmt: fH, accent: 'accent-indigo-500' },
        ...(p.snubber
          ? [
              { key: 'rSnub', label: bi('Snubber R_s', 'Snubber R_s', 'Snubber R_s'), min: 10, max: 1000, log: true, fmt: fOhm, accent: 'accent-amber-500' } as SliderSpec,
              { key: 'cSnub', label: bi('Snubber C_s', 'Snubber C_s', 'Snubber C_s'), min: 10e-9, max: 470e-9, log: true, fmt: fF, accent: 'accent-indigo-500' } as SliderSpec,
            ]
          : []),
      ];
    case 'burst':
      return [
        { key: 'nOn', label: bi('Périodes passantes', 'الأدوار الموصلة', 'On cycles'), min: 0, max: p.nTot, step: 1, fmt: (v) => `${v} / ${p.nTot}`, accent: 'accent-cyan-600' },
        { key: 'nTot', label: bi('Fenêtre N', 'النافذة N', 'Window N'), min: 2, max: 50, step: 1, fmt: (v) => `${v}`, accent: 'accent-stone-500' },
        S.load(10, 500),
        { key: 'mcuV', label: bi('Sortie µC', 'مخرج المتحكّم', 'MCU output'), min: 1.8, max: 5, step: 0.1, fmt: fV, accent: 'accent-sky-600' },
        { key: 'rLed', label: bi('R LED', 'R LED', 'LED R'), min: 68, max: 2200, log: true, fmt: fOhm, accent: 'accent-amber-500' },
      ];
    case 'thermal':
      return [
        S.load(10, 3000),
        { key: 'ambientC', label: bi('Ambiante T_a', 'الحرارة المحيطة T_a', 'Ambient T_a'), min: 0, max: 70, step: 1, fmt: (v) => `${v} °C`, accent: 'accent-orange-600' },
        ...(p.heatsink
          ? [{ key: 'rthSa', label: bi('Dissipateur R_th(s-a)', 'المبدّد R_th(s-a)', 'Heatsink R_th(s-a)'), min: 0.5, max: 20, step: 0.1, fmt: (v: number) => `${v} K/W`, accent: 'accent-orange-600' } as SliderSpec]
          : []),
      ];
    case 'rectifier':
      return [
        S.alpha(),
        S.load(2, 200),
        { key: 'loadL', label: bi('Inductance L', 'الحثّ L', 'Inductance L'), min: 0.01, max: 1, log: true, fmt: fH, accent: 'accent-indigo-500' },
        S.mains(),
        {
          key: 'emfV',
          label: bi('F.é.m. E (moteur)', 'القوة المحرّكة E (محرّك)', 'Back-EMF E (motor)'),
          min: p.rectKind === 'full' ? -300 : 0,
          max: 250,
          step: 5,
          fmt: fV,
          accent: 'accent-emerald-600',
        },
      ];
    default:
      return [];
  }
}

const toneClass: Record<ThyCard['tone'], string> = {
  cyan: 'text-cyan-700 dark:text-cyan-400',
  rose: 'text-rose-700 dark:text-rose-400',
  amber: 'text-amber-700 dark:text-amber-400',
  sky: 'text-sky-700 dark:text-sky-400',
  emerald: 'text-emerald-700 dark:text-emerald-400',
  indigo: 'text-indigo-700 dark:text-indigo-400',
  stone: 'text-stone-900 dark:text-stone-100',
};

const Slider: React.FC<{ spec: SliderSpec; value: number; lang: Lang; onChange: (v: number) => void }> = ({ spec, value, lang, onChange }) => {
  const pos = spec.log ? (1000 * Math.log10(value / spec.min)) / Math.log10(spec.max / spec.min) : value;
  const handle = (raw: number) => onChange(spec.log ? sig(spec.min * (spec.max / spec.min) ** (raw / 1000), 3) : raw);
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
        className={`${spec.accent ?? 'accent-cyan-600'} cursor-pointer`}
      />
    </label>
  );
};

const Toggle: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => (
  <button
    type="button"
    onClick={onClick}
    className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
      active ? 'bg-cyan-600 text-white' : 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white'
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

const PLOT_LABELS: Record<ThyristorSimParams['topology'], [BiText, BiText] | null> = {
  'scr-dc': [bi('I_A selon R', 'I_A بدلالة R', 'I_A vs R'), bi('I_A selon E', 'I_A بدلالة E', 'I_A vs E')],
  iv: [bi('Caractéristique I(V)', 'المميّزة I(V)', 'I(V) curve'), bi('V_BO selon I_G', 'V_BO بدلالة I_G', 'V_BO vs I_G')],
  'scr-ac': [bi('Formes d’onde', 'أشكال الموجة', 'Waveforms'), bi('P selon α', 'P بدلالة α', 'P vs α')],
  relax: [bi('v_C(t)', 'v_C(t)', 'v_C(t)'), bi('f selon R', 'f بدلالة R', 'f vs R')],
  quadrant: [bi('I_GT typique', 'I_GT نموذجي', 'Typical I_GT'), bi('I_GT max garanti', 'I_GT الأقصى المضمون', 'Guaranteed max I_GT')],
  dimmer: [bi('Formes d’onde', 'أشكال الموجة', 'Waveforms'), bi('α selon R', 'α بدلالة R', 'α vs R')],
  phase: [bi('Formes d’onde', 'أشكال الموجة', 'Waveforms'), bi('P et FP selon α', 'P و FP بدلالة α', 'P and PF vs α')],
  inductive: [bi('Formes d’onde', 'أشكال الموجة', 'Waveforms'), bi('Commutation (µs)', 'التبديل (µs)', 'Commutation (µs)')],
  burst: [bi('Train d’ondes', 'قطار الموجات', 'Burst'), bi('P selon N_on', 'P بدلالة N_on', 'P vs N_on')],
  rectifier: [bi('Formes d’onde', 'أشكال الموجة', 'Waveforms'), bi('V_d selon α', 'V_d بدلالة α', 'V_d vs α')],
  thermal: [bi('T_j selon dissipateur', 'T_j بدلالة المبدّد', 'T_j vs heatsink'), bi('Pertes selon I', 'الضياعات بدلالة I', 'Losses vs I')],
};

const IV_DEVICES: { id: IvDevice; label: string }[] = [
  { id: 'scr', label: 'SCR' },
  { id: 'triac', label: 'TRIAC' },
  { id: 'diac', label: 'DIAC' },
  { id: 'sidac', label: 'SIDAC' },
];

export const ThyristorBench: React.FC<Props> = ({ params, setParams, onReset, lang, muted, onToggleMute, analogyTitle, analogyText, sim: simProp }) => {
  const [stage, setStage] = useState<StageView>('pcb');
  const sim = useMemo(() => simProp ?? computeThyristorSimulation(params), [simProp, params]);
  const sliders = slidersFor(params);
  const set = <K extends keyof ThyristorSimParams>(k: K, v: ThyristorSimParams[K]) => setParams((p) => ({ ...p, [k]: v }));
  const click = (on: boolean) => playRelayClick(muted, on);
  const top = params.topology;

  // Un SCR accroché se bloque dès que I_A passe sous I_H : on mémorise ce blocage.
  useEffect(() => {
    if (top === 'scr-dc' && params.latched && sim.v.on === 0) setParams((p) => ({ ...p, latched: false }));
  }, [top, params.latched, sim.v.on, setParams]);

  // Garder N_on ≤ N.
  useEffect(() => {
    if (top === 'burst' && params.nOn > params.nTot) setParams((p) => ({ ...p, nOn: p.nTot }));
  }, [top, params.nOn, params.nTot, setParams]);

  const labels = PLOT_LABELS[top];
  const plotToggle = labels && !(top === 'iv' && (params.device === 'diac' || params.device === 'sidac')) && (
    <Segmented label={tr(lang, 'Graphe', 'المنحنى', 'Plot')}>
      <Toggle active={params.plotMode === 'default'} onClick={() => set('plotMode', 'default')}>
        {labels[0][lang]}
      </Toggle>
      <Toggle active={params.plotMode === 'alt'} onClick={() => set('plotMode', 'alt')}>
        {labels[1][lang]}
      </Toggle>
    </Segmented>
  );

  const btn = 'px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer';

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
          <ThyristorPcbView params={params} sim={sim} lang={lang} />
          <InductorScope plot={sim.plot} lang={lang} height={200} />
        </div>
      )}
      {stage === 'schematic' && (
        <div className="flex flex-col gap-3">
          <ThyristorSchematic params={params} sim={sim} lang={lang} />
          <InductorScope plot={sim.plot} lang={lang} height={200} />
        </div>
      )}
      {stage === 'scope' && <InductorScope plot={sim.plot} lang={lang} height={320} />}
      {stage === 'analogy' && <ThyristorAnalogyView params={params} sim={sim} lang={lang} analogyTitle={analogyTitle} analogyText={analogyText} />}

      <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-3">
          <Cpu className="w-3.5 h-3.5 text-cyan-600" />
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
          {top === 'scr-dc' && (
            <>
              <button
                type="button"
                onClick={() => {
                  const ok = scrCanLatch(params);
                  click(ok);
                  set('latched', ok);
                }}
                className={`${btn} bg-cyan-600 text-white border-cyan-600 flex items-center gap-1.5`}
              >
                <Zap className="w-3.5 h-3.5" />
                {tr(lang, 'Impulsion de gâchette', 'نبضة البوابة', 'Gate pulse')}
              </button>
              <button type="button" onClick={() => (click(false), set('latched', false))} className={`${btn} border-cyan-500 text-cyan-700 dark:text-cyan-300`}>
                {tr(lang, 'Réarmer (couper E)', 'إعادة التسليح (قطع E)', 'Reset (cut E)')}
              </button>
            </>
          )}
          {top === 'iv' && (
            <Segmented label={tr(lang, 'Composant', 'المكوّن', 'Device')}>
              {IV_DEVICES.map((d) => (
                <Toggle key={d.id} active={params.device === d.id} onClick={() => (click(true), setParams((p) => ({ ...p, device: d.id, plotMode: 'default' })))}>
                  {d.label}
                </Toggle>
              ))}
            </Segmented>
          )}
          {top === 'relax' && (
            <Segmented label={tr(lang, 'Déclencheur', 'القادح', 'Trigger')}>
              {(['diac', 'sidac'] as const).map((d) => (
                <Toggle
                  key={d}
                  active={params.relaxDev === d}
                  onClick={() => {
                    click(true);
                    setParams((p) => ({ ...p, relaxDev: d, supplyV: d === 'sidac' ? Math.max(p.supplyV, 200) : Math.min(p.supplyV, 60) }));
                  }}
                >
                  {d === 'diac' ? 'DIAC DB3' : 'SIDAC K1200'}
                </Toggle>
              ))}
            </Segmented>
          )}
          {top === 'quadrant' && (
            <>
              <Segmented label="MT2">
                <Toggle active={params.mt2Pos} onClick={() => (click(true), set('mt2Pos', true))}>
                  +
                </Toggle>
                <Toggle active={!params.mt2Pos} onClick={() => (click(true), set('mt2Pos', false))}>
                  −
                </Toggle>
              </Segmented>
              <Segmented label={tr(lang, 'Gâchette', 'البوابة', 'Gate')}>
                <Toggle active={params.gatePos} onClick={() => (click(true), set('gatePos', true))}>
                  +
                </Toggle>
                <Toggle active={!params.gatePos} onClick={() => (click(true), set('gatePos', false))}>
                  −
                </Toggle>
              </Segmented>
            </>
          )}
          {top === 'inductive' && (
            <button
              type="button"
              onClick={() => (click(!params.snubber), set('snubber', !params.snubber))}
              className={`${btn} ${params.snubber ? 'bg-cyan-600 text-white border-cyan-600' : 'border-cyan-500 text-cyan-700 dark:text-cyan-300'}`}
            >
              {params.snubber ? tr(lang, 'Snubber RC monté', 'snubber RC مركَّب', 'RC snubber fitted') : tr(lang, 'Monter le snubber RC', 'ركّب snubber RC', 'Fit the RC snubber')}
            </button>
          )}
          {top === 'burst' && (
            <Segmented label={tr(lang, 'Optotriac', 'المقرنة الضوئية', 'Optotriac')}>
              {(Object.keys(OPTOS) as OptoPart[]).map((o) => (
                <Toggle key={o} active={params.opto === o} onClick={() => (click(true), set('opto', o))}>
                  {OPTOS[o].name}
                </Toggle>
              ))}
            </Segmented>
          )}
          {top === 'thermal' && (
            <>
              <Segmented label="TRIAC">
                {(Object.keys(TRIAC_PARTS) as TriacPart[]).map((k) => (
                  <Toggle key={k} active={params.part === k} onClick={() => (click(true), set('part', k))}>
                    {TRIAC_PARTS[k].name}
                  </Toggle>
                ))}
              </Segmented>
              <button
                type="button"
                onClick={() => (click(!params.heatsink), set('heatsink', !params.heatsink))}
                className={`${btn} ${params.heatsink ? 'bg-cyan-600 text-white border-cyan-600' : 'border-cyan-500 text-cyan-700 dark:text-cyan-300'}`}
              >
                {params.heatsink ? tr(lang, 'Dissipateur monté', 'المبدّد مركَّب', 'Heatsink fitted') : tr(lang, 'Monter un dissipateur', 'ركّب مبدّداً', 'Fit a heatsink')}
              </button>
            </>
          )}
          {top === 'rectifier' && (
            <>
              <Segmented label={tr(lang, 'Montage', 'التركيب', 'Circuit')}>
                {(
                  [
                    { id: 'half', fr: 'Simple alternance', ar: 'أحادي النوبة', en: 'Half-wave' },
                    { id: 'mixed', fr: 'Pont mixte', ar: 'جسر مختلط', en: 'Half-controlled' },
                    { id: 'full', fr: 'Pont complet', ar: 'جسر كامل', en: 'Full bridge' },
                  ] as const
                ).map((k) => (
                  <Toggle key={k.id} active={params.rectKind === k.id} onClick={() => (click(true), setParams((p) => ({ ...p, rectKind: k.id, emfV: k.id === 'full' ? p.emfV : Math.max(0, p.emfV) })))}>
                    {k[lang]}
                  </Toggle>
                ))}
              </Segmented>
              {params.rectKind === 'half' && (
                <button
                  type="button"
                  onClick={() => (click(!params.freewheel), set('freewheel', !params.freewheel))}
                  className={`${btn} ${params.freewheel ? 'bg-cyan-600 text-white border-cyan-600' : 'border-cyan-500 text-cyan-700 dark:text-cyan-300'}`}
                >
                  {params.freewheel ? tr(lang, 'Diode de roue libre montée', 'صمام العجلة الحرّة مركَّب', 'Freewheeling diode fitted') : tr(lang, 'Monter la diode de roue libre', 'ركّب صمام العجلة الحرّة', 'Fit the freewheeling diode')}
                </button>
              )}
            </>
          )}
          {plotToggle}
        </div>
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
        <Info className="w-4 h-4 shrink-0 mt-0.5 text-cyan-600" />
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
