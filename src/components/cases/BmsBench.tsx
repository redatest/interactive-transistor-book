import React, { useState } from 'react';
import { PcbTopView } from '../pcb/PcbEngine';
import { AlertTriangle, Cpu, Info, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { BiText, Lang, tr } from '../../types';
import { WideToggle } from '../lesson/BenchWide';
import { BmCard, BmFault, BmOp, BmProbe, BmSimParams, BmSimReadout } from '../../utils/bmsPhysics';
import { playRelayClick } from '../../utils/sound';
import { InductorScope } from '../InductorScope';
import { BmsSchematic } from './BmsSchematic';
import { BmsPcbView } from './BmsPcbView';

type StageView = 'pcb' | 'pcb2d' | 'schematic' | 'scope';

interface Props {
  params: BmSimParams;
  setParams: React.Dispatch<React.SetStateAction<BmSimParams>>;
  sim: BmSimReadout;
  onReset: () => void;
  lang: Lang;
  muted: boolean;
  onToggleMute: () => void;
}

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });
const sig = (v: number, d = 3) => +v.toPrecision(d);

const PROBES: { id: BmProbe; title: BiText; text: BiText }[] = [
  {
    id: 'cells',
    title: bi('Cellules', 'الخلايا', 'Cells'),
    text: bi('Tension de chaque cellule pendant toute la charge ou la décharge, avec les seuils OV (4,25 V) et UV (2,80 V).', 'جهد كلّ خلية طوال الشحن أو التفريغ مع عتبتَي OV ‏(4.25 V) وUV ‏(2.80 V).', 'Each cell’s voltage over the whole charge or discharge, with the OV (4.25 V) and UV (2.80 V) thresholds.'),
  },
  {
    id: 'ocv',
    title: bi('Courbe OCV', 'منحنى OCV', 'OCV curve'),
    text: bi('Tension à vide d’une cellule NMC selon l’état de charge, et l’état final de chaque cellule (traits pointillés).', 'جهد الفراغ لخلية NMC حسب حالة الشحن، والحالة النهائية لكلّ خلية (خطوط متقطّعة).', 'Open-circuit voltage of an NMC cell versus state of charge, and each cell’s final state (dashed lines).'),
  },
  {
    id: 'balance',
    title: bi('Équilibrage', 'الموازنة', 'Balancing'),
    text: bi('Courant dans chaque résistance de 39 Ω (mA) et écart ΔV entre la cellule la plus haute et la plus basse (mV).', 'التيار في كلّ مقاومة 39 Ω ‏(mA) والفارق ΔV بين أعلى خلية وأدناها (mV).', 'Current in each 39 Ω resistor (mA) and the spread ΔV between the highest and lowest cell (mV).'),
  },
  {
    id: 'pack',
    title: bi('Pack', 'الحزمة', 'Pack'),
    text: bi('Tension aux bornes du pack et courant (positif en charge, négatif en décharge).', 'الجهد على أطراف الحزمة والتيار (موجب في الشحن وسالب في التفريغ).', 'Pack terminal voltage and current (positive when charging, negative when discharging).'),
  },
];

const toneClass: Record<BmCard['tone'], string> = {
  orange: 'text-orange-700 dark:text-orange-400',
  rose: 'text-rose-700 dark:text-rose-400',
  amber: 'text-amber-700 dark:text-amber-400',
  sky: 'text-sky-700 dark:text-sky-400',
  emerald: 'text-emerald-700 dark:text-emerald-400',
  indigo: 'text-indigo-700 dark:text-indigo-400',
  stone: 'text-stone-900 dark:text-stone-100',
};

interface SliderSpec {
  key: 'nS' | 'iChg' | 'iLoad' | 'soc0' | 'dSoc';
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

export const BmsBench: React.FC<Props> = ({ params, setParams, sim, onReset, lang, muted, onToggleMute }) => {
  const [stage, setStage] = useState<StageView>('pcb');
  const click = (on: boolean) => playRelayClick(muted, on);
  const set = <K extends keyof BmSimParams>(k: K, v: BmSimParams[K]) => setParams((p) => ({ ...p, [k]: v }));
  const probe = PROBES.find((p) => p.id === params.probe) ?? PROBES[0];

  const sliders: SliderSpec[] = [
    { key: 'nS', label: bi('Cellules en série', 'خلايا على التسلسل', 'Cells in series'), min: 3, max: 4, step: 1, fmt: (v) => `${v.toFixed(0)}S · ${(v * 3.7).toFixed(1)} V` },
    params.op === 'charge'
      ? { key: 'iChg', label: bi('Courant de charge', 'تيار الشحن', 'Charge current'), min: 0.5, max: 4, step: 0.1, fmt: (v) => `${v.toFixed(1)} A` }
      : { key: 'iLoad', label: bi('Courant de décharge', 'تيار التفريغ', 'Discharge current'), min: 1, max: 80, log: true, fmt: (v) => `${v.toFixed(v < 10 ? 1 : 0)} A` },
    { key: 'soc0', label: bi('État de charge initial', 'حالة الشحن الابتدائية', 'Initial state of charge'), min: 0.05, max: 1, step: 0.05, fmt: (v) => `${(v * 100).toFixed(0)} %` },
    { key: 'dSoc', label: bi('Avance de la cellule 1', 'تقدّم الخلية 1', 'Cell 1 lead'), min: 0, max: 0.3, step: 0.01, fmt: (v) => `+${(v * 100).toFixed(0)} %` },
  ];
  const faults: { id: BmFault; label: BiText }[] = [
    { id: 'none', label: bi('Aucune panne', 'لا عطل', 'No fault') },
    { id: 'cell-weak', label: bi('Cellule 2 vieillie', 'الخلية 2 متقادمة', 'Cell 2 aged') },
    { id: 'chg-fet-short', label: bi('MOSFET CHG en court-circuit', 'MOSFET ‏CHG في قصر', 'CHG MOSFET shorted') },
    { id: 'bal-stuck', label: bi('Équilibrage cellule 3 bloqué', 'موازنة الخلية 3 عالقة', 'Cell 3 balancing stuck on') },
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
                p.id === params.probe ? 'bg-teal-600 border-teal-600 text-white' : 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:bg-stone-50 dark:hover:bg-stone-800'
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

            <BmsPcbView params={params} sim={sim} lang={lang} />

          </PcbTopView>

        </div>

      )}

      {stage === 'pcb' && (
        <div className="space-y-3">
          <BmsPcbView params={params} sim={sim} lang={lang} />
          <InductorScope plot={sim.plot} lang={lang} height={200} />
        </div>
      )}
      {stage === 'schematic' && (
        <div className="flex flex-col gap-3">
          <BmsSchematic params={params} sim={sim} lang={lang} />
          <InductorScope plot={sim.plot} lang={lang} height={200} />
        </div>
      )}
      {stage === 'scope' && <InductorScope plot={sim.plot} lang={lang} height={320} />}

      <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-3">
          <Cpu className="w-3.5 h-3.5 text-teal-600" />
          <span>{tr(lang, 'Banc de réglage en direct', 'لوحة التحكم الحية', 'Live Parameter Controls')}</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {sliders.map((sp) => (
            <Slider key={sp.key} spec={sp} value={params[sp.key]} lang={lang} onChange={(v) => set(sp.key, v)} />
          ))}
          <label className="flex flex-col gap-1 text-xs">
            <span className="text-stone-600 dark:text-stone-400">{tr(lang, 'Panne simulée', 'عطل محاكى', 'Simulated fault')}</span>
            <select value={params.fault} onChange={(e) => (click(e.target.value === 'none'), set('fault', e.target.value as BmFault))} className={SELECT}>
              {faults.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.label[lang]}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1 text-xs">
            <span className="text-stone-600 dark:text-stone-400">{tr(lang, 'Fonctionnement', 'التشغيل', 'Operation')}</span>
            <select value={params.op} onChange={(e) => (click(true), set('op', e.target.value as BmOp))} className={SELECT}>
              <option value="charge">{tr(lang, 'Charge CC-CV', 'شحن CC-CV', 'CC-CV charge')}</option>
              <option value="discharge">{tr(lang, 'Décharge', 'تفريغ', 'Discharge')}</option>
            </select>
          </label>
          <label className="flex flex-col gap-1 text-xs">
            <span className="text-stone-600 dark:text-stone-400">{tr(lang, 'Équilibrage passif', 'الموازنة السلبية', 'Passive balancing')}</span>
            <select value={params.balance ? 'on' : 'off'} onChange={(e) => (click(e.target.value === 'on'), set('balance', e.target.value === 'on'))} className={SELECT}>
              <option value="on">{tr(lang, 'Activé', 'مفعّلة', 'On')}</option>
              <option value="off">{tr(lang, 'Désactivé', 'معطّلة', 'Off')}</option>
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
