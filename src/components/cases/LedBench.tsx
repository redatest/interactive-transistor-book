import React, { useState } from 'react';
import { PcbTopView } from '../pcb/PcbEngine';
import { AlertTriangle, Cpu, Info, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { BiText, Lang, tr } from '../../types';
import { WideToggle } from '../lesson/BenchWide';
import { LdCard, LdDimMode, LdFault, LdProbe, LdSimParams, LdSimReadout } from '../../utils/ledPhysics';
import { playRelayClick } from '../../utils/sound';
import { InductorScope } from '../InductorScope';
import { LedSchematic } from './LedSchematic';
import { LedPcbView } from './LedPcbView';

type StageView = 'pcb' | 'pcb2d' | 'schematic' | 'scope';

interface Props {
  params: LdSimParams;
  setParams: React.Dispatch<React.SetStateAction<LdSimParams>>;
  sim: LdSimReadout;
  onReset: () => void;
  lang: Lang;
  muted: boolean;
  onToggleMute: () => void;
}

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });
const sig = (v: number, d = 3) => +v.toPrecision(d);

const PROBES: { id: LdProbe; title: BiText; text: BiText }[] = [
  {
    id: 'il',
    title: bi('Découpage', 'التقطيع', 'Switching'),
    text: bi('Trois périodes : courant de l’inductance entre les seuils I_lo (vert) et I_hi (rouge), et tension du nœud SW.', 'ثلاثة أدوار: تيار الوشيعة بين العتبتين I_lo (أخضر) وI_hi (أحمر)، وجهد العقدة SW.', 'Three periods: inductor current between thresholds I_lo (green) and I_hi (red), and the SW node voltage.'),
  },
  {
    id: 'dim',
    title: bi('Gradation', 'الإعتام', 'Dimming'),
    text: bi('Deux périodes du signal DIM (500 Hz) et le courant des LED qui en résulte.', 'دوران من إشارة DIM ‏(500 Hz) وتيار الصمامات الناتج.', 'Two periods of the DIM signal (500 Hz) and the resulting LED current.'),
  },
  {
    id: 'iv',
    title: bi('I-V', 'I-V', 'I-V'),
    text: bi('Caractéristique de la chaîne de trois LED à 25 °C et à 85 °C, avec le point de fonctionnement.', 'خاصية سلسلة الصمامات الثلاثة عند 25 °C و85 °C مع نقطة التشغيل.', 'Characteristic of the three-LED string at 25 °C and 85 °C, with the operating point.'),
  },
  {
    id: 'temp',
    title: bi('Thermique', 'الحرارة', 'Thermal'),
    text: bi('Dix minutes après l’allumage : température de jonction et flux relatif (100 % = 320 lm par LED à 25 °C et 1 A).', 'عشر دقائق بعد التشغيل: حرارة الوصلة والتدفّق النسبي (100 % = 320 lm لكل صمام عند 25 °C و1 A).', 'Ten minutes after switch-on: junction temperature and relative flux (100 % = 320 lm per LED at 25 °C and 1 A).'),
  },
];

const toneClass: Record<LdCard['tone'], string> = {
  orange: 'text-orange-700 dark:text-orange-400',
  rose: 'text-rose-700 dark:text-rose-400',
  amber: 'text-amber-700 dark:text-amber-400',
  sky: 'text-sky-700 dark:text-sky-400',
  emerald: 'text-emerald-700 dark:text-emerald-400',
  indigo: 'text-indigo-700 dark:text-indigo-400',
  stone: 'text-stone-900 dark:text-stone-100',
};

interface SliderSpec {
  key: 'vin' | 'dim' | 'l' | 'rth';
  label: BiText;
  min: number;
  max: number;
  step?: number;
  log?: boolean;
  fmt: (v: number) => string;
}

const Slider: React.FC<{ spec: SliderSpec; value: number; lang: Lang; onChange: (v: number) => void }> = ({ spec, value, lang, onChange }) => {
  const pos = spec.log ? (1000 * Math.log10(value / spec.min)) / Math.log10(spec.max / spec.min) : value;
  const handle = (raw: number) => onChange(spec.log ? sig(spec.min * (spec.max / spec.min) ** (raw / 1000), 2) : raw);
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
        className="cursor-pointer"
      />
    </label>
  );
};

const SELECT = 'rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 px-2 py-1.5 text-xs font-semibold text-stone-800 dark:text-stone-100 cursor-pointer';

export const LedBench: React.FC<Props> = ({ params, setParams, sim, onReset, lang, muted, onToggleMute }) => {
  const [stage, setStage] = useState<StageView>('pcb');
  const click = (on: boolean) => playRelayClick(muted, on);
  const set = <K extends keyof LdSimParams>(k: K, v: LdSimParams[K]) => setParams((p) => ({ ...p, [k]: v }));
  const probe = PROBES.find((p) => p.id === params.probe) ?? PROBES[0];

  const sliders: SliderSpec[] = [
    { key: 'vin', label: bi('Tension d’alimentation', 'جهد التغذية', 'Supply voltage'), min: 5, max: 30, step: 0.5, fmt: (v) => `${v.toFixed(1)} V` },
    { key: 'dim', label: bi('Gradation', 'الإعتام', 'Dimming'), min: 0, max: 1, step: 0.01, fmt: (v) => `${(v * 100).toFixed(0)} %` },
    { key: 'l', label: bi('Inductance L1', 'الوشيعة L1', 'Inductor L1'), min: 22e-6, max: 220e-6, log: true, fmt: (v) => `${(v * 1e6).toFixed(0)} µH` },
    { key: 'rth', label: bi('Radiateur (R_th vers l’air)', 'المبدّد (R_th نحو الهواء)', 'Heatsink (R_th to air)'), min: 2, max: 20, log: true, fmt: (v) => `${v.toFixed(1)} K/W` },
  ];
  const algos: { id: LdDimMode; label: BiText }[] = [
    { id: 'pwm', label: bi('PWM 500 Hz', 'PWM ‏500 Hz', 'PWM 500 Hz') },
    { id: 'analog', label: bi('Analogique (seuils réduits)', 'تناظري (عتبات مخفّضة)', 'Analog (reduced thresholds)') },
  ];
  const faults: { id: LdFault; label: BiText }[] = [
    { id: 'none', label: bi('Aucune panne', 'لا عطل', 'No fault') },
    { id: 'led-short', label: bi('LED 2 en court-circuit', 'الصمام 2 في قصر', 'LED 2 shorted') },
    { id: 'rs-low', label: bi('R_S de 0,068 Ω au lieu de 0,1 Ω', 'R_S ‏0,068 Ω بدل 0,1 Ω', 'R_S of 0.068 Ω instead of 0.1 Ω') },
    { id: 'l-sat', label: bi('Inductance saturée (I_sat 0,9 A)', 'وشيعة مشبَعة (I_sat ‏0,9 A)', 'Saturated inductor (I_sat 0.9 A)') },
  ];
  const tabs: { id: StageView; t: BiText }[] = [
    { id: 'pcb', t: bi('Carte PCB', 'البطاقة الإلكترونية', 'PCB board') },
    { id: 'pcb2d', t: bi('PCB 2D (dessus)', 'البطاقة 2D (من الأعلى)', 'PCB 2D (top view)') },
    { id: 'schematic', t: bi('Schéma animé', 'مخطط متحرّك', 'Animated schematic') },
    { id: 'scope', t: bi('Oscilloscope', 'راسم الإشارة', 'Oscilloscope') },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-lg bg-stone-100 dark:bg-stone-800 p-1 gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStage(tab.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                stage === tab.id ? 'bg-white dark:bg-stone-950 text-stone-900 dark:text-stone-100 shadow-xs' : 'text-stone-600 dark:text-stone-400 hover:text-stone-900'
              }`}
            >
              {tab.t[lang]}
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
          <WideToggle lang={lang} />
        </div>
      </div>

      <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-3">
        <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-2">{tr(lang, 'Point de mesure', 'نقطة القياس', 'Probe point')}</div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          {PROBES.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => (click(true), set('probe', p.id))}
              className={`text-start px-2.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                p.id === params.probe ? 'bg-fuchsia-600 border-fuchsia-600 text-white' : 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:bg-stone-50 dark:hover:bg-stone-800'
              }`}
            >
              <span className="font-mono-num opacity-70 me-1">{i + 1}.</span>
              {p.title[lang]}
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs text-stone-600 dark:text-stone-300 leading-relaxed">{probe.text[lang]}</p>
      </div>

      {stage === 'pcb2d' && (

        <div className="space-y-3">

          <PcbTopView>

            <LedPcbView params={params} sim={sim} lang={lang} />

          </PcbTopView>

        </div>

      )}

      {stage === 'pcb' && (
        <div className="space-y-3">
          <LedPcbView params={params} sim={sim} lang={lang} />
          <InductorScope plot={sim.plot} lang={lang} height={200} />
        </div>
      )}
      {stage === 'schematic' && (
        <div className="flex flex-col gap-3">
          <LedSchematic params={params} sim={sim} lang={lang} />
          <InductorScope plot={sim.plot} lang={lang} height={200} />
        </div>
      )}
      {stage === 'scope' && <InductorScope plot={sim.plot} lang={lang} height={320} />}

      <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-3">
          <Cpu className="w-3.5 h-3.5 text-fuchsia-600" />
          <span>{tr(lang, 'Banc de réglage en direct', 'لوحة التحكم الحية', 'Live Parameter Controls')}</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {sliders.map((sp) => (
            <Slider key={sp.key} spec={sp} value={params[sp.key]} lang={lang} onChange={(v) => set(sp.key, v)} />
          ))}
          <label className="flex flex-col gap-1 text-xs">
            <span className="text-stone-600 dark:text-stone-400">{tr(lang, 'Mode de gradation', 'نمط الإعتام', 'Dimming mode')}</span>
            <select value={params.dimMode} onChange={(e) => (click(true), set('dimMode', e.target.value as LdDimMode))} className={SELECT}>
              {algos.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.label[lang]}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1 text-xs">
            <span className="text-stone-600 dark:text-stone-400">{tr(lang, 'Panne simulée', 'عطل محاكى', 'Simulated fault')}</span>
            <select value={params.fault} onChange={(e) => (click(e.target.value === 'none'), set('fault', e.target.value as LdFault))} className={SELECT}>
              {faults.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.label[lang]}
                </option>
              ))}
            </select>
          </label>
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
