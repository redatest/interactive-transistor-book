import React, { useState } from 'react';
import { PcbTopView } from '../pcb/PcbEngine';
import { AlertTriangle, Cpu, Info, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { BiText, Lang, tr } from '../../types';
import { WideToggle } from '../lesson/BenchWide';
import { LfCard, LfFault, LfProbe, LfSimParams, LfSimReadout } from '../../utils/lfInverterPhysics';
import { playRelayClick } from '../../utils/sound';
import { InductorScope } from '../InductorScope';
import { LfInverterSchematic } from './LfInverterSchematic';
import { LfInverterPcbView } from './LfInverterPcbView';

type StageView = 'pcb' | 'pcb2d' | 'schematic' | 'scope';

interface Props {
  params: LfSimParams;
  setParams: React.Dispatch<React.SetStateAction<LfSimParams>>;
  sim: LfSimReadout;
  onReset: () => void;
  lang: Lang;
  muted: boolean;
  onToggleMute: () => void;
}

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });
const sig = (v: number, d = 3) => +v.toPrecision(d);

const PROBES: { id: LfProbe; title: BiText; text: BiText }[] = [
  {
    id: 'out',
    title: bi('Sortie', 'المخرج', 'Output'),
    text: bi('Une période de 20 ms : tension de sortie 230 V (bleu) et courant primaire du transformateur (rouge).', 'دورة 20 ms: جهد المخرج 230 V (أزرق) والتيار الابتدائي للمحوّل (أحمر).', 'One 20 ms period: 230 V output voltage (blue) and transformer primary current (red).'),
  },
  {
    id: 'spwm',
    title: bi('SPWM', 'SPWM', 'SPWM'),
    text: bi('Tension du pont v_AB au vrai f_sw (impulsions de largeur sinusoïdale) et tension primaire après filtrage.', 'جهد الجسر v_AB عند f_sw الحقيقي (نبضات بعرض جيبي) والجهد الابتدائي بعد الترشيح.', 'Bridge voltage v_AB at the real f_sw (sine-width pulses) and primary voltage after filtering.'),
  },
  {
    id: 'share',
    title: bi('Partage', 'التقاسم', 'Sharing'),
    text: bi('Courant de chacun des MOSFET en parallèle de l’interrupteur S1 pendant une alternance.', 'تيار كلّ MOSFET على التوازي في المفتاح S1 خلال نصف موجة.', 'Current of each paralleled MOSFET in switch S1 over one half-cycle.'),
  },
  {
    id: 'bat',
    title: bi('Batterie', 'البطارية', 'Battery'),
    text: bi('Courant batterie (ondulation à 100 Hz) et tension du bus sur une période.', 'تيار البطارية (تموّج عند 100 Hz) وجهد الخط على دورة.', 'Battery current (100 Hz ripple) and bus voltage over one period.'),
  },
];

const toneClass: Record<LfCard['tone'], string> = {
  orange: 'text-orange-700 dark:text-orange-400',
  rose: 'text-rose-700 dark:text-rose-400',
  amber: 'text-amber-700 dark:text-amber-400',
  sky: 'text-sky-700 dark:text-sky-400',
  emerald: 'text-emerald-700 dark:text-emerald-400',
  indigo: 'text-indigo-700 dark:text-indigo-400',
  stone: 'text-stone-900 dark:text-stone-100',
};

interface SliderSpec {
  key: 'vBat' | 'pLoad' | 'pf' | 'nPar' | 'fSw';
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

export const LfInverterBench: React.FC<Props> = ({ params, setParams, sim, onReset, lang, muted, onToggleMute }) => {
  const [stage, setStage] = useState<StageView>('pcb');
  const click = (on: boolean) => playRelayClick(muted, on);
  const set = <K extends keyof LfSimParams>(k: K, v: LfSimParams[K]) => setParams((p) => ({ ...p, [k]: v }));
  const probe = PROBES.find((p) => p.id === params.probe) ?? PROBES[0];

  const sliders: SliderSpec[] = [
    { key: 'vBat', label: bi('Tension batterie (à vide)', 'جهد البطارية (في الفراغ)', 'Battery voltage (open circuit)'), min: 20, max: 30, step: 0.1, fmt: (v) => `${v.toFixed(1)} V` },
    { key: 'pLoad', label: bi('Puissance de la charge', 'قدرة الحمل', 'Load power'), min: 0, max: 900, step: 10, fmt: (v) => `${v.toFixed(0)} W` },
    { key: 'pf', label: bi('Facteur de puissance cos φ', 'معامل القدرة cos φ', 'Power factor cos φ'), min: 0.5, max: 1, step: 0.05, fmt: (v) => v.toFixed(2) },
    { key: 'nPar', label: bi('MOSFET en parallèle par interrupteur', 'MOSFET على التوازي لكلّ مفتاح', 'Paralleled MOSFETs per switch'), min: 1, max: 4, step: 1, fmt: (v) => `${v.toFixed(0)} × IRF3205` },
    { key: 'fSw', label: bi('Fréquence de découpage', 'تردد التقطيع', 'Switching frequency'), min: 5e3, max: 25e3, step: 1e3, fmt: (v) => `${(v / 1e3).toFixed(0)} kHz` },
  ];
  const faults: { id: LfFault; label: BiText }[] = [
    { id: 'none', label: bi('Aucune panne', 'لا عطل', 'No fault') },
    { id: 'gate-open', label: bi('Résistance de grille de Q1 coupée', 'مقاومة بوابة Q1 مقطوعة', 'Q1 gate resistor open') },
    { id: 'dc-bias', label: bi('Commande dissymétrique (composante continue)', 'قيادة غير متناظرة (مركّبة مستمرّة)', 'Asymmetric drive (DC offset)') },
    { id: 'cap-dry', label: bi('Condensateurs de bus asséchés', 'مكثّفات الخط جافّة', 'Dried-out bus capacitors') },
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
                p.id === params.probe ? 'bg-orange-600 border-orange-600 text-white' : 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:bg-stone-50 dark:hover:bg-stone-800'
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

            <LfInverterPcbView params={params} sim={sim} lang={lang} />

          </PcbTopView>

        </div>

      )}

      {stage === 'pcb' && (
        <div className="space-y-3">
          <LfInverterPcbView params={params} sim={sim} lang={lang} />
          <InductorScope plot={sim.plot} lang={lang} height={200} />
        </div>
      )}
      {stage === 'schematic' && (
        <div className="flex flex-col gap-3">
          <LfInverterSchematic params={params} sim={sim} lang={lang} />
          <InductorScope plot={sim.plot} lang={lang} height={200} />
        </div>
      )}
      {stage === 'scope' && <InductorScope plot={sim.plot} lang={lang} height={320} />}

      <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-3">
          <Cpu className="w-3.5 h-3.5 text-orange-600" />
          <span>{tr(lang, 'Banc de réglage en direct', 'لوحة التحكم الحية', 'Live Parameter Controls')}</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {sliders.map((sp) => (
            <Slider key={sp.key} spec={sp} value={params[sp.key]} lang={lang} onChange={(v) => set(sp.key, v)} />
          ))}
          <label className="flex flex-col gap-1 text-xs">
            <span className="text-stone-600 dark:text-stone-400">{tr(lang, 'Panne simulée', 'عطل محاكى', 'Simulated fault')}</span>
            <select value={params.fault} onChange={(e) => (click(e.target.value === 'none'), set('fault', e.target.value as LfFault))} className={SELECT}>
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
        <Info className="w-4 h-4 shrink-0 mt-0.5 text-orange-600" />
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
