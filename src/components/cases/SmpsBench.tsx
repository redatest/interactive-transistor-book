import React, { useEffect, useMemo, useState } from 'react';
import { PcbTopView } from '../pcb/PcbEngine';
import { AlertTriangle, Cpu, Info, RotateCcw, ShieldAlert, Volume2, VolumeX } from 'lucide-react';
import { BiText, Lang, tr } from '../../types';
import { WideToggle } from '../lesson/BenchWide';
import { SMPS_COMPS, SMPS_STEPS, SmpsCompId, probeStep } from '../../data/smpsCircuit';
import { computeSmpsSimulation, SmpsCard, SmpsFault, SmpsSimParams, SmpsSimReadout, vOutSet } from '../../utils/smpsPhysics';
import { playRelayClick } from '../../utils/sound';
import { InductorScope } from '../InductorScope';
import { SmpsSchematic } from './SmpsSchematic';
import { SmpsPcbView } from './SmpsPcbView';

type StageView = 'pcb' | 'pcb2d' | 'schematic' | 'scope' | 'parts';

interface Props {
  params: SmpsSimParams;
  setParams: React.Dispatch<React.SetStateAction<SmpsSimParams>>;
  onReset: () => void;
  lang: Lang;
  muted: boolean;
  onToggleMute: () => void;
  sim?: SmpsSimReadout;
}

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });
const sig = (v: number, d = 3) => +v.toPrecision(d);

type NumKey = 'vac' | 'i2' | 'i1' | 'r8' | 'c2';
interface SliderSpec {
  key: NumKey;
  label: BiText;
  min: number;
  max: number;
  step?: number;
  log?: boolean;
  fmt: (v: number) => string;
  accent: string;
}

const SLIDERS: SliderSpec[] = [
  { key: 'vac', label: bi('Secteur (eff.)', 'الشبكة (فعّال)', 'Mains (RMS)'), min: 85, max: 265, step: 5, fmt: (v) => `${v} V~`, accent: 'accent-rose-600' },
  { key: 'i2', label: bi('Charge OUT_2', 'حمل OUT_2', 'OUT_2 load'), min: 0.02, max: 2.2, step: 0.02, fmt: (v) => `${v.toFixed(2)} A`, accent: 'accent-sky-600' },
  { key: 'i1', label: bi('Charge OUT_1', 'حمل OUT_1', 'OUT_1 load'), min: 0, max: 0.4, step: 0.01, fmt: (v) => `${v.toFixed(2)} A`, accent: 'accent-indigo-500' },
  { key: 'r8', label: bi('Ajustable R8', 'المقاومة R8', 'Trimmer R8'), min: 2.2e3, max: 22e3, log: true, fmt: (v) => `${(v / 1e3).toFixed(2)} kΩ → ${vOutSet(v).toFixed(2)} V`, accent: 'accent-violet-600' },
  { key: 'c2', label: bi('Réservoir C2', 'الخزّان C2', 'Reservoir C2'), min: 4.7e-6, max: 100e-6, log: true, fmt: (v) => `${(v * 1e6).toPrecision(2)} µF`, accent: 'accent-amber-500' },
];

const FAULTS: { id: SmpsFault; label: BiText }[] = [
  { id: 'none', label: bi('Aucune panne', 'لا عطل', 'No fault') },
  { id: 'r3-open', label: bi('R3 ouverte (démarrage)', 'R3 مفتوحة (الإقلاع)', 'R3 open (start-up)') },
  { id: 'c2-dry', label: bi('C2 asséché', 'C2 جافّ', 'C2 dried out') },
  { id: 'snubber-open', label: bi('Snubber absent (D5)', 'Snubber غائب (D5)', 'Snubber missing (D5)') },
  { id: 'd8-short', label: bi('D8 en court-circuit', 'D8 في قصر', 'D8 shorted') },
  { id: 'c7-esr', label: bi('C7 fatigué (ESR)', 'C7 متعب (ESR)', 'C7 worn (ESR)') },
  { id: 'opto-open', label: bi('Optocoupleur coupé', 'المقرنة الضوئية مقطوعة', 'Optocoupler open') },
  { id: 'c5-open', label: bi('C5 absent (boucle)', 'C5 غائب (الحلقة)', 'C5 missing (loop)') },
];

const toneClass: Record<SmpsCard['tone'], string> = {
  orange: 'text-orange-700 dark:text-orange-400',
  rose: 'text-rose-700 dark:text-rose-400',
  amber: 'text-amber-700 dark:text-amber-400',
  sky: 'text-sky-700 dark:text-sky-400',
  emerald: 'text-emerald-700 dark:text-emerald-400',
  indigo: 'text-indigo-700 dark:text-indigo-400',
  stone: 'text-stone-900 dark:text-stone-100',
};

const SIDE: Record<'hv' | 'lv' | 'iso', { label: BiText; cls: string }> = {
  hv: { label: bi('Primaire · HV', 'الابتدائي · HV', 'Primary · HV'), cls: 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300' },
  lv: { label: bi('Secondaire · LV', 'الثانوي · LV', 'Secondary · LV'), cls: 'bg-sky-100 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300' },
  iso: { label: bi('Barrière d’isolation', 'حاجز العزل', 'Isolation barrier'), cls: 'bg-violet-100 text-violet-800 dark:bg-violet-950/60 dark:text-violet-300' },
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
        className={`${spec.accent} cursor-pointer`}
      />
    </label>
  );
};

const CompCard: React.FC<{ id: SmpsCompId; lang: Lang }> = ({ id, lang }) => {
  const c = SMPS_COMPS[id];
  const side = SIDE[c.side];
  return (
    <div className="rounded-xl border border-orange-200 dark:border-orange-900/60 bg-orange-50/60 dark:bg-orange-950/20 p-4 text-sm">
      <div className="flex flex-wrap items-center gap-2 mb-2">
        <span className="font-bold text-stone-900 dark:text-stone-100">{c.name[lang]}</span>
        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide ${side.cls}`}>{side.label[lang]}</span>
      </div>
      <p className="text-stone-700 dark:text-stone-200 leading-relaxed">{c.role[lang]}</p>
      <p className="mt-2 text-stone-600 dark:text-stone-300 leading-relaxed">
        <span className="font-semibold text-orange-700 dark:text-orange-400">{tr(lang, 'Analogie : ', 'تشبيه: ', 'Analogy: ')}</span>
        {c.ana[lang]}
      </p>
      <p className="mt-2 text-xs text-stone-500 dark:text-stone-400 leading-relaxed">{c.det[lang]}</p>
    </div>
  );
};

export const SmpsBench: React.FC<Props> = ({ params, setParams, onReset, lang, muted, onToggleMute, sim: simProp }) => {
  const [stage, setStage] = useState<StageView>('pcb');
  const sim = useMemo(() => simProp ?? computeSmpsSimulation(params), [simProp, params]);
  const stepIdx = probeStep(params.probe);
  const step = SMPS_STEPS[stepIdx];
  const [selected, setSelected] = useState<SmpsCompId>(step.comps[0]);
  useEffect(() => setSelected(SMPS_STEPS[probeStep(params.probe)].comps[0]), [params.probe]);
  const set = <K extends keyof SmpsSimParams>(k: K, val: SmpsSimParams[K]) => setParams((p) => ({ ...p, [k]: val }));
  const click = (on: boolean) => playRelayClick(muted, on);

  const tabs = [
    { id: 'pcb', fr: 'Carte PCB', ar: 'البطاقة الإلكترونية', en: 'PCB Board' },
    { id: 'pcb2d', fr: 'PCB 2D (dessus)', ar: 'البطاقة 2D (من الأعلى)', en: 'PCB 2D (Top View)' },
    { id: 'schematic', fr: 'Schéma animé', ar: 'مخطط متحرّك', en: 'Animated schematic' },
    { id: 'scope', fr: 'Oscilloscope', ar: 'راسم الإشارة', en: 'Oscilloscope' },
    { id: 'parts', fr: 'Composants', ar: 'المكوّنات', en: 'Components' },
  ] as const;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-stone-200/75 dark:bg-stone-800/80">
          {tabs.map((tab) => (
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
          <WideToggle lang={lang} />
        </div>
      </div>

      {/* Parcours en 8 points de mesure */}
      <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-3">
        <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-2">
          {tr(lang, 'Point de mesure · étape', 'نقطة القياس · المرحلة', 'Probe point · step')} {stepIdx + 1}/8
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          {SMPS_STEPS.map((s, i) => {
            const active = i === stepIdx;
            const tone = s.side === 'hv' ? 'border-rose-300 dark:border-rose-900' : s.side === 'lv' ? 'border-sky-300 dark:border-sky-900' : 'border-violet-300 dark:border-violet-900';
            return (
              <button
                key={s.probe}
                type="button"
                onClick={() => (click(true), set('probe', s.probe))}
                className={`text-start px-2.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                  active ? 'bg-orange-500 border-orange-500 text-white' : `${tone} text-stone-700 dark:text-stone-200 hover:bg-stone-50 dark:hover:bg-stone-800`
                }`}
              >
                <span className="font-mono-num opacity-70 me-1">{i + 1}.</span>
                {s.title[lang]}
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-xs text-stone-600 dark:text-stone-300 leading-relaxed">{step.text[lang]}</p>
      </div>

      {stage === 'pcb2d' && (

        <div className="flex flex-col gap-3">

          <PcbTopView>

            <SmpsPcbView params={params} sim={sim} lang={lang} lit={step.comps} />

          </PcbTopView>

        </div>

      )}

      {stage === 'pcb' && (
        <div className="flex flex-col gap-3">
          <SmpsPcbView params={params} sim={sim} lang={lang} lit={step.comps} />
          <InductorScope plot={sim.plot} lang={lang} height={200} />
        </div>
      )}
      {stage === 'schematic' && (
        <div className="flex flex-col gap-3">
          <SmpsSchematic lang={lang} probe={params.probe} lit={step.comps} selected={selected} onSelect={setSelected} sim={sim} />
          <p className="text-[11px] text-stone-500 dark:text-stone-400">{tr(lang, 'Cliquez sur un composant pour afficher sa fiche.', 'انقر على مكوّن لعرض بطاقته.', 'Click a component to show its card.')}</p>
          <CompCard id={selected} lang={lang} />
        </div>
      )}
      {stage === 'scope' && <InductorScope plot={sim.plot} lang={lang} height={320} />}
      {stage === 'parts' && (
        <div className="flex flex-col gap-3">
          {(['hv', 'iso', 'lv'] as const).map((side) => (
            <div key={side}>
              <div className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide mb-1.5 ${SIDE[side].cls}`}>{SIDE[side].label[lang]}</div>
              <div className="flex flex-wrap gap-1.5">
                {(Object.keys(SMPS_COMPS) as SmpsCompId[])
                  .filter((id) => SMPS_COMPS[id].side === side)
                  .map((id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setSelected(id)}
                      className={`px-2.5 py-1 rounded-md text-xs font-mono-num font-semibold border cursor-pointer ${
                        selected === id
                          ? 'bg-orange-500 border-orange-500 text-white'
                          : step.comps.includes(id)
                            ? 'border-orange-300 text-orange-700 dark:text-orange-300 dark:border-orange-800'
                            : 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200'
                      }`}
                    >
                      {id === 'BR' ? 'D1–D4' : id === 'ACIN' ? 'AC_IN' : id === 'OUT1' ? 'OUT_1' : id === 'OUT2' ? 'OUT_2' : id}
                    </button>
                  ))}
              </div>
            </div>
          ))}
          <CompCard id={selected} lang={lang} />
        </div>
      )}

      <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-3">
          <Cpu className="w-3.5 h-3.5 text-orange-600" />
          <span>{tr(lang, 'Banc de réglage en direct', 'لوحة التحكم الحية', 'Live Parameter Controls')}</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {SLIDERS.map((s) => (
            <Slider key={s.key} spec={s} value={params[s.key]} lang={lang} onChange={(v) => set(s.key, v)} />
          ))}
          <label className="flex flex-col gap-1 text-xs">
            <span className="text-stone-600 dark:text-stone-400">{tr(lang, 'Panne simulée', 'عطل محاكى', 'Simulated fault')}</span>
            <select
              value={params.fault}
              onChange={(e) => (click(e.target.value === 'none'), set('fault', e.target.value as SmpsFault))}
              className="rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 px-2 py-1.5 text-xs font-semibold text-stone-800 dark:text-stone-100 cursor-pointer"
            >
              {FAULTS.map((f) => (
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
      <div className="rounded-xl border border-amber-300 dark:border-amber-900 bg-amber-50 dark:bg-amber-950/30 p-3 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
        <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
        <span>
          {tr(
            lang,
            'Sécurité : tout le côté primaire est relié au secteur. Jamais de mesure sous tension sans transformateur d’isolement, et C2 se décharge avant toute intervention.',
            'السلامة: كامل جهة الابتدائي موصول بالشبكة. لا قياس تحت الجهد دون محوّل عزل، ويُفرَّغ C2 قبل أي تدخّل.',
            'Safety: the whole primary side is tied to the mains. Never measure live without an isolation transformer, and discharge C2 before any work.'
          )}
        </span>
      </div>
    </div>
  );
};
