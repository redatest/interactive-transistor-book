import React, { useMemo, useState } from 'react';
import { PcbTopView } from '../pcb/PcbEngine';
import { AlertTriangle, Cpu, Info, RotateCcw, ShieldAlert, Volume2, VolumeX } from 'lucide-react';
import { BiText, Lang, tr } from '../../types';
import { WideToggle } from '../lesson/BenchWide';
import { computeTopoSimulation, createDefaultTopoParams, fmtF, TOPO, TOPO_ORDER, TopoCard, TopoFault, TopoProbe, TopoSimParams, TopoSimReadout, vinMinReg } from '../../utils/topologyPhysics';
import { playRelayClick } from '../../utils/sound';
import { InductorScope } from '../InductorScope';
import { TopologySchematic } from './TopologySchematic';
import { TopologyPcbView } from './TopologyPcbView';

type StageView = 'pcb' | 'pcb2d' | 'schematic' | 'scope' | 'compare';

interface Props {
  params: TopoSimParams;
  setParams: React.Dispatch<React.SetStateAction<TopoSimParams>>;
  sim: TopoSimReadout;
  onReset: () => void;
  lang: Lang;
  muted: boolean;
  onToggleMute: () => void;
}

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });
const sig = (v: number, d = 3) => +v.toPrecision(d);

const PROBES: { id: TopoProbe; title: BiText; text: BiText }[] = [
  {
    id: 'sw',
    title: bi('Interrupteur Q1', 'المفتاح Q1', 'Switch Q1'),
    text: bi('v_DS et i_D : la contrainte en tension et en courant de Q1.', 'v_DS وi_D: إجهاد Q1 في الجهد والتيار.', 'v_DS and i_D: Q1’s voltage and current stress.'),
  },
  {
    id: 'pri',
    title: bi('Primaire', 'الابتدائي', 'Primary'),
    text: bi('Tension et courant du primaire : unipolaire ou alterné selon la topologie.', 'جهد الابتدائي وتياره: أحادي القطب أو متناوب حسب الطوبولوجيا.', 'Primary voltage and current: unipolar or alternating depending on the topology.'),
  },
  {
    id: 'sec',
    title: bi('Secondaire', 'الثانوي', 'Secondary'),
    text: bi('Tension redressée et courant de la self (ou de la diode en flyback).', 'الجهد المقوَّم وتيار الوشيعة (أو الدايود في flyback).', 'Rectified voltage and inductor current (or diode current in a flyback).'),
  },
  {
    id: 'out',
    title: bi('Sortie', 'المخرج', 'Output'),
    text: bi('Ondulation de V_OUT en couplage AC : capacité + ESR de C_o.', 'تموّج V_OUT باقتران AC: السعة + ESR لـ C_o.', 'V_OUT ripple, AC coupled: capacitance + ESR of C_o.'),
  },
];

const toneClass: Record<TopoCard['tone'], string> = {
  orange: 'text-orange-700 dark:text-orange-400',
  rose: 'text-rose-700 dark:text-rose-400',
  amber: 'text-amber-700 dark:text-amber-400',
  sky: 'text-sky-700 dark:text-sky-400',
  emerald: 'text-emerald-700 dark:text-emerald-400',
  indigo: 'text-indigo-700 dark:text-indigo-400',
  stone: 'text-stone-900 dark:text-stone-100',
};

interface SliderSpec {
  key: 'vin' | 'iout' | 'f' | 'n';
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

const CompareTable: React.FC<{ current: TopoSimParams['topo']; lang: Lang }> = ({ current, lang }) => {
  const rows = useMemo(
    () =>
      TOPO_ORDER.map((id) => {
        const s = TOPO[id];
        const sim = computeTopoSimulation(createDefaultTopoParams(id));
        return { id, s, sim };
      }),
    []
  );
  const vds: Record<string, string> = { flyback: 'V_in + n·V_o′', forward: '2·V_in', pushpull: '2·V_in', halfbridge: 'V_in', fullbridge: 'V_in' };
  const vpri: Record<string, string> = { flyback: '+V_in', forward: '+V_in / −V_in', pushpull: '±V_in', halfbridge: '±V_in/2', fullbridge: '±V_in' };
  const lines: { label: BiText; cell: (r: (typeof rows)[number]) => string }[] = [
    { label: bi('Interrupteurs', 'المفاتيح', 'Switches'), cell: (r) => String(r.s.switches) },
    { label: bi('V_DS crête', 'V_DS الأقصى', 'Peak V_DS'), cell: (r) => vds[r.id] },
    { label: bi('Tension primaire', 'جهد الابتدائي', 'Primary voltage'), cell: (r) => vpri[r.id] },
    { label: bi('Excursion du flux', 'تأرجح التدفّق', 'Flux swing'), cell: (r) => (r.s.bipolar ? tr(lang, 'bipolaire', 'ثنائي القطب', 'bipolar') : tr(lang, 'unipolaire', 'أحادي القطب', 'unipolar')) },
    { label: bi('D max', 'D الأقصى', 'D max'), cell: (r) => `${(r.s.dMax * 100).toFixed(0)} %` },
    { label: bi('Puissance typique', 'القدرة النموذجية', 'Typical power'), cell: (r) => r.s.range },
    { label: bi('Banc : entrée → sortie', 'المنصّة: دخل ← خرج', 'Bench: input → output'), cell: (r) => `${r.s.vin} V → ${r.sim.v.pout.toFixed(0)} W` },
    { label: bi('Rendement η', 'المردود η', 'Efficiency η'), cell: (r) => `${(r.sim.v.eta * 100).toFixed(1)} %` },
    { label: bi('Utilisation U', 'الاستغلال U', 'Utilisation U'), cell: (r) => `${(r.sim.v.util * 100).toFixed(1)} %` },
  ];
  const th = 'px-2 py-1.5 text-start font-semibold text-stone-500 dark:text-stone-400';
  const td = 'px-2 py-1.5';
  return (
    <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-3 overflow-x-auto">
      <table className="w-full text-[11px] font-mono-num" dir="ltr">
        <thead>
          <tr className="border-b border-stone-200 dark:border-stone-800">
            <th className={th} />
            {rows.map((r) => (
              <th key={r.id} className={`${th} ${r.id === current ? 'text-orange-700 dark:text-orange-400' : ''}`}>
                {r.s.name[lang]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {lines.map((l, i) => (
            <tr key={i} className="border-b border-stone-100 dark:border-stone-800/60">
              <td className={`${td} font-sans font-semibold text-stone-600 dark:text-stone-300`}>{l.label[lang]}</td>
              {rows.map((r) => (
                <td key={r.id} className={`${td} ${r.id === current ? 'bg-orange-50 dark:bg-orange-950/30 font-bold text-stone-900 dark:text-stone-100' : 'text-stone-700 dark:text-stone-300'}`}>
                  {l.cell(r)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-2 text-[11px] text-stone-500 dark:text-stone-400" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        {tr(
          lang,
          'U = P_out / Σ(V_DS · I_pk) : puissance transmise par « volt-ampère » d’interrupteur installé. Plus U est grand, mieux le silicium est utilisé.',
          'U = P_out / Σ(V_DS · I_pk): القدرة المنقولة لكل «فولط-أمبير» من المفاتيح المركّبة. كلما كبر U كان استغلال السيليكون أفضل.',
          'U = P_out / Σ(V_DS · I_pk): power delivered per installed switch “volt-ampere”. The larger U, the better the silicon is used.'
        )}
      </p>
    </div>
  );
};

export const TopologyBench: React.FC<Props> = ({ params, setParams, sim, onReset, lang, muted, onToggleMute }) => {
  const [stage, setStage] = useState<StageView>('pcb');
  const s = TOPO[params.topo];
  const click = (on: boolean) => playRelayClick(muted, on);
  const set = <K extends keyof TopoSimParams>(k: K, v: TopoSimParams[K]) => setParams((p) => ({ ...p, [k]: v }));
  const probe = PROBES.find((p) => p.id === params.probe) ?? PROBES[0];
  const hv = params.topo !== 'pushpull';

  const sliders: SliderSpec[] = [
    { key: 'vin', label: bi('Tension d’entrée V_in', 'جهد الدخل V_in', 'Input voltage V_in'), min: s.vinMin, max: s.vinMax, step: params.topo === 'pushpull' ? 1 : 5, fmt: (v) => `${v} V` },
    { key: 'iout', label: bi('Courant de sortie (12 V)', 'تيار المخرج (12 V)', 'Output current (12 V)'), min: s.ioutMax / 40, max: s.ioutMax, step: s.ioutMax / 40, fmt: (v) => `${sig(v, 3)} A → ${(12 * v).toFixed(0)} W` },
    { key: 'f', label: bi('Fréquence de découpage', 'تردد التقطيع', 'Switching frequency'), min: 20e3, max: 500e3, log: true, fmt: (v) => fmtF(v) },
    { key: 'n', label: bi('Rapport de spires n = N_p/N_s', 'نسبة اللفّات n = N_p/N_s', 'Turns ratio n = N_p/N_s'), min: s.nMin, max: s.nMax, step: s.nMax <= 5 ? 0.1 : 0.5, fmt: (v) => `${sig(v, 3)} · V_in,min ${vinMinReg(params.topo, v).toFixed(0)} V` },
  ];
  const faults: { id: TopoFault; label: BiText }[] = [{ id: 'none', label: bi('Aucune panne', 'لا عطل', 'No fault') }, { id: s.fault, label: s.faultLabel }];

  const tabs: { id: StageView; t: BiText }[] = [
    { id: 'pcb', t: bi('Carte PCB', 'البطاقة الإلكترونية', 'PCB board') },
    { id: 'pcb2d', t: bi('PCB 2D (dessus)', 'البطاقة 2D (من الأعلى)', 'PCB 2D (top view)') },
    { id: 'schematic', t: bi('Schéma animé', 'مخطط متحرّك', 'Animated schematic') },
    { id: 'scope', t: bi('Oscilloscope', 'راسم الإشارة', 'Oscilloscope') },
    { id: 'compare', t: bi('Comparatif', 'المقارنة', 'Comparison') },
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
        <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-2">
          {tr(lang, 'Point de mesure', 'نقطة القياس', 'Probe point')} · {s.name[lang]}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          {PROBES.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => (click(true), set('probe', p.id))}
              className={`text-start px-2.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                p.id === params.probe ? 'bg-orange-500 border-orange-500 text-white' : `${i < 2 ? 'border-rose-300 dark:border-rose-900' : 'border-sky-300 dark:border-sky-900'} text-stone-700 dark:text-stone-200 hover:bg-stone-50 dark:hover:bg-stone-800`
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

            <TopologyPcbView params={params} sim={sim} lang={lang} />

          </PcbTopView>

        </div>

      )}

      {stage === 'pcb' && (
        <div className="space-y-3">
          <TopologyPcbView params={params} sim={sim} lang={lang} />
          <InductorScope plot={sim.plot} lang={lang} height={200} />
        </div>
      )}
      {stage === 'schematic' && (
        <div className="flex flex-col gap-3">
          <TopologySchematic params={params} sim={sim} lang={lang} />
          <InductorScope plot={sim.plot} lang={lang} height={200} />
        </div>
      )}
      {stage === 'scope' && <InductorScope plot={sim.plot} lang={lang} height={320} />}
      {stage === 'compare' && <CompareTable current={params.topo} lang={lang} />}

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
            <select
              value={params.fault}
              onChange={(e) => (click(e.target.value === 'none'), set('fault', e.target.value as TopoFault))}
              className="rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 px-2 py-1.5 text-xs font-semibold text-stone-800 dark:text-stone-100 cursor-pointer"
            >
              {faults.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.label[lang]}
                </option>
              ))}
            </select>
          </label>
          <div className="flex flex-col gap-1 text-xs">
            <span className="text-stone-600 dark:text-stone-400">{tr(lang, 'Interrupteur', 'المفتاح', 'Switch')}</span>
            <span className="font-mono-num font-semibold text-stone-800 dark:text-stone-100" dir="ltr">
              {s.switches} × {s.part}
            </span>
          </div>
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
      {hv && (
        <div className="rounded-xl border border-amber-300 dark:border-amber-900 bg-amber-50 dark:bg-amber-950/30 p-3 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
          <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            {tr(
              lang,
              'Sécurité : un bus de 325 V redressé du secteur est mortel. Côté primaire, mesures uniquement avec transformateur d’isolement ou sonde différentielle, condensateurs de bus déchargés avant intervention.',
              'السلامة: خط 325 V مقوَّم من الشبكة قاتل. في جهة الابتدائي القياس فقط بمحوّل عزل أو مسبار تفاضلي، مع تفريغ مكثّفات الخط قبل أي تدخّل.',
              'Safety: a 325 V bus rectified from the mains is lethal. On the primary side, measure only with an isolation transformer or a differential probe, and discharge the bus capacitors before any work.'
            )}
          </span>
        </div>
      )}
    </div>
  );
};
