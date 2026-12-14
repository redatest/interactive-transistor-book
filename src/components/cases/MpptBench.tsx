import React, { useState } from 'react';
import { PcbTopView } from '../pcb/PcbEngine';
import { AlertTriangle, Cpu, Info, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { BiText, Lang, tr } from '../../types';
import { WideToggle } from '../lesson/BenchWide';
import { MpAlgo, MpCard, MpFault, MpProbe, MpSimParams, MpSimReadout } from '../../utils/mpptPhysics';
import { playRelayClick } from '../../utils/sound';
import { InductorScope } from '../InductorScope';
import { MpptSchematic } from './MpptSchematic';
import { MpptPcbView } from './MpptPcbView';

type StageView = 'pcb' | 'pcb2d' | 'schematic' | 'scope';

interface Props {
  params: MpSimParams;
  setParams: React.Dispatch<React.SetStateAction<MpSimParams>>;
  sim: MpSimReadout;
  onReset: () => void;
  lang: Lang;
  muted: boolean;
  onToggleMute: () => void;
}

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });
const sig = (v: number, d = 3) => +v.toPrecision(d);

const PROBES: { id: MpProbe; title: BiText; text: BiText }[] = [
  {
    id: 'pv',
    title: bi('P-V', 'P-V', 'P-V'),
    text: bi('Puissance du panneau en fonction de sa tension, avec le point de fonctionnement atteint (orange) et le maximum (vert).', 'قدرة اللوح بدلالة جهده، مع نقطة التشغيل المحقَّقة (برتقالي) والأقصى (أخضر).', 'Panel power versus its voltage, with the operating point reached (orange) and the maximum (green).'),
  },
  {
    id: 'iv',
    title: bi('I-V', 'I-V', 'I-V'),
    text: bi('Courant du panneau en fonction de sa tension : plat jusqu’au coude, puis chute vers V_oc.', 'تيار اللوح بدلالة جهده: مسطّح حتى المرفق ثم ينهار نحو V_oc.', 'Panel current versus its voltage: flat up to the knee, then dropping towards V_oc.'),
  },
  {
    id: 'track',
    title: bi('Poursuite', 'التتبّع', 'Tracking'),
    text: bi('Tension et puissance du panneau au fil des itérations de l’algorithme (une toutes les 0,1 s).', 'جهد اللوح وقدرته عبر تكرارات الخوارزمية (واحدة كل 0,1 s).', 'Panel voltage and power over the algorithm iterations (one every 0.1 s).'),
  },
  {
    id: 'buck',
    title: bi('Découpage', 'التقطيع', 'Switching'),
    text: bi('Trois périodes de découpage à 40 kHz : tension du nœud de commutation et courant dans L1.', 'ثلاثة أدوار تقطيع عند 40 kHz: جهد عقدة التبديل والتيار في L1.', 'Three 40 kHz switching periods: switch-node voltage and L1 current.'),
  },
];

const toneClass: Record<MpCard['tone'], string> = {
  orange: 'text-orange-700 dark:text-orange-400',
  rose: 'text-rose-700 dark:text-rose-400',
  amber: 'text-amber-700 dark:text-amber-400',
  sky: 'text-sky-700 dark:text-sky-400',
  emerald: 'text-emerald-700 dark:text-emerald-400',
  indigo: 'text-indigo-700 dark:text-indigo-400',
  stone: 'text-stone-900 dark:text-stone-100',
};

interface SliderSpec {
  key: 'g' | 'tc' | 'vbat' | 'step';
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

export const MpptBench: React.FC<Props> = ({ params, setParams, sim, onReset, lang, muted, onToggleMute }) => {
  const [stage, setStage] = useState<StageView>('pcb');
  const click = (on: boolean) => playRelayClick(muted, on);
  const set = <K extends keyof MpSimParams>(k: K, v: MpSimParams[K]) => setParams((p) => ({ ...p, [k]: v }));
  const probe = PROBES.find((p) => p.id === params.probe) ?? PROBES[0];

  const sliders: SliderSpec[] = [
    { key: 'g', label: bi('Éclairement', 'الإشعاع', 'Irradiance'), min: 0, max: 1000, step: 10, fmt: (v) => `${v.toFixed(0)} W/m²` },
    { key: 'tc', label: bi('Température des cellules', 'حرارة الخلايا', 'Cell temperature'), min: 0, max: 75, step: 1, fmt: (v) => `${v.toFixed(0)} °C` },
    { key: 'vbat', label: bi('Tension à vide de la batterie', 'جهد البطارية في الفراغ', 'Battery open-circuit voltage'), min: 11.8, max: 14.3, step: 0.05, fmt: (v) => `${v.toFixed(2)} V` },
    { key: 'step', label: bi('Pas de l’algorithme P&O', 'خطوة خوارزمية P&O', 'P&O step size'), min: 0.05, max: 1, log: true, fmt: (v) => `${v.toFixed(2)} V` },
  ];
  const algos: { id: MpAlgo; label: BiText }[] = [
    { id: 'po', label: bi('P&O (perturber et observer)', 'P&O (اضطراب ومراقبة)', 'P&O (perturb and observe)') },
    { id: 'scan', label: bi('Balayage + P&O', 'مسح + P&O', 'Sweep + P&O') },
    { id: 'pwm', label: bi('Régulateur PWM (sans MPPT)', 'منظّم PWM (بدون MPPT)', 'PWM regulator (no MPPT)') },
  ];
  const faults: { id: MpFault; label: BiText }[] = [
    { id: 'none', label: bi('Aucune panne', 'لا عطل', 'No fault') },
    { id: 'shade', label: bi('Ombre sur une chaîne', 'ظلّ على سلسلة', 'Shade on one string') },
    { id: 'cap-esr', label: bi('Condensateurs d’entrée desséchés', 'مكثّفات المدخل جافّة', 'Dried-out input capacitors') },
    { id: 'fet-short', label: bi('Q1 en court-circuit', 'Q1 في قصر', 'Q1 shorted') },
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
                p.id === params.probe ? 'bg-amber-600 border-amber-600 text-white' : 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:bg-stone-50 dark:hover:bg-stone-800'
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

            <MpptPcbView params={params} sim={sim} lang={lang} />

          </PcbTopView>

        </div>

      )}

      {stage === 'pcb' && (
        <div className="space-y-3">
          <MpptPcbView params={params} sim={sim} lang={lang} />
          <InductorScope plot={sim.plot} lang={lang} height={200} />
        </div>
      )}
      {stage === 'schematic' && (
        <div className="flex flex-col gap-3">
          <MpptSchematic params={params} sim={sim} lang={lang} />
          <InductorScope plot={sim.plot} lang={lang} height={200} />
        </div>
      )}
      {stage === 'scope' && <InductorScope plot={sim.plot} lang={lang} height={320} />}

      <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-3">
          <Cpu className="w-3.5 h-3.5 text-amber-600" />
          <span>{tr(lang, 'Banc de réglage en direct', 'لوحة التحكم الحية', 'Live Parameter Controls')}</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {sliders.map((sp) => (
            <Slider key={sp.key} spec={sp} value={params[sp.key]} lang={lang} onChange={(v) => set(sp.key, v)} />
          ))}
          <label className="flex flex-col gap-1 text-xs">
            <span className="text-stone-600 dark:text-stone-400">{tr(lang, 'Algorithme', 'الخوارزمية', 'Algorithm')}</span>
            <select value={params.algo} onChange={(e) => (click(true), set('algo', e.target.value as MpAlgo))} className={SELECT}>
              {algos.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.label[lang]}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1 text-xs">
            <span className="text-stone-600 dark:text-stone-400">{tr(lang, 'Panne simulée', 'عطل محاكى', 'Simulated fault')}</span>
            <select value={params.fault} onChange={(e) => (click(e.target.value === 'none'), set('fault', e.target.value as MpFault))} className={SELECT}>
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
        <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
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
