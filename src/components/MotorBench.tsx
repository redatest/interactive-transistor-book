import React, { useMemo, useState } from 'react';
import { AlertTriangle, Cpu, Info, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { BiText, Lang, tr } from '../types';
import { CMD_INFO, computeMotorSimulation, KIND_INFO, MotorCard, MotorKind, MotorSimParams, MotorSimReadout, MotorStage, STAGE_INFO, stageCmd } from '../utils/motorPhysics';
import { playRelayClick } from '../utils/sound';
import { MotorSchematic } from './MotorSchematic';
import { MotorPcbView } from './MotorPcbView';
import { InductorScope } from './InductorScope';
import { MotorAnalogyView } from './MotorAnalogyView';

type StageView = 'pcb' | 'schematic' | 'scope' | 'analogy';

interface Props {
  params: MotorSimParams;
  setParams: React.Dispatch<React.SetStateAction<MotorSimParams>>;
  onReset: () => void;
  lang: Lang;
  muted: boolean;
  onToggleMute: () => void;
  analogyTitle: string;
  analogyText: string;
  sim?: MotorSimReadout;
}

type NumKey = {
  [K in keyof MotorSimParams]: MotorSimParams[K] extends number ? K : never;
}[keyof MotorSimParams];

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
const fV = (v: number) => `${+v.toFixed(2)} V`;
const fA = (v: number) => `${+v.toFixed(2)} A`;
const fOhm = (v: number) => `${sig(v)} Ω`;
const fNm = (v: number) => (Math.abs(v) < 1 ? `${sig(v * 1000)} mN·m` : `${sig(v)} N·m`);
const fPct = (v: number) => `${Math.round(v * 100)} %`;
const fHz = (v: number) => (v >= 1000 ? `${sig(v / 1000)} kHz` : `${sig(v)} Hz`);
const b = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

const load = (max: number, label: BiText = b('Couple de charge T_L', 'عزم الحمل T_L', 'Load torque T_L')): SliderSpec => ({ key: 'loadNm', label, min: 0, max, step: max / 200, fmt: fNm, accent: 'accent-orange-600' });
const supply = (min: number, max: number): SliderSpec => ({ key: 'supplyV', label: b('Tension U', 'الجهد U', 'Voltage U'), min, max, step: 0.1, fmt: fV, accent: 'accent-sky-600' });

function slidersFor(p: MotorSimParams): SliderSpec[] {
  switch (p.topology) {
    case 'principle':
      return [
        { key: 'angleDeg', label: b('Angle du rotor θ', 'زاوية الدوّار θ', 'Rotor angle θ'), min: 0, max: 360, step: 1, fmt: (v) => `${v}°`, accent: 'accent-orange-600' },
        { key: 'fieldT', label: b('Champ B', 'الحقل B', 'Field B'), min: 0.05, max: 1.5, step: 0.05, fmt: (v) => `${v} T`, accent: 'accent-rose-600' },
        { key: 'coilCurrentA', label: b('Courant I', 'التيار I', 'Current I'), min: 0, max: 5, step: 0.1, fmt: fA, accent: 'accent-sky-600' },
        { key: 'turns', label: b('Nombre de spires N', 'عدد اللفّات N', 'Turns N'), min: 1, max: 200, step: 1, fmt: (v) => `${v}`, accent: 'accent-amber-600' },
        { key: 'lengthCm', label: b('Longueur active L', 'الطول الفعّال L', 'Active length L'), min: 1, max: 10, step: 0.5, fmt: (v) => `${v} cm`, accent: 'accent-stone-600' },
        { key: 'radiusCm', label: b('Rayon r', 'نصف القطر r', 'Radius r'), min: 0.5, max: 5, step: 0.1, fmt: (v) => `${v} cm`, accent: 'accent-stone-600' },
      ];
    case 'classification':
      return [];
    case 'dc':
      return [
        supply(0, 24),
        load(0.35),
        { key: 'armatureOhm', label: b('Résistance d’induit R', 'مقاومة المتحرّض R', 'Armature resistance R'), min: 0.2, max: 5, log: true, fmt: fOhm, accent: 'accent-amber-600' },
        { key: 'kVs', label: b('Constante k', 'الثابت k', 'Constant k'), min: 0.005, max: 0.08, step: 0.001, fmt: (v) => `${v} V·s/rad`, accent: 'accent-stone-600' },
        { key: 'inertia', label: b('Inertie J', 'العطالة J', 'Inertia J'), min: 5e-6, max: 2e-4, log: true, fmt: (v) => `${sig(v * 1e7)} g·cm²`, accent: 'accent-fuchsia-600' },
      ];
    case 'efficiency':
      return [
        load(0.25, b('Couple utile T', 'العزم النافع T', 'Output torque T')),
        supply(3, 24),
        { key: 'frictionNm', label: b('Couple de pertes T₀', 'عزم الضياع T₀', 'Loss torque T₀'), min: 0.001, max: 0.03, step: 0.001, fmt: fNm, accent: 'accent-amber-600' },
        { key: 'armatureOhm', label: b('Résistance R', 'المقاومة R', 'Resistance R'), min: 0.2, max: 5, log: true, fmt: fOhm, accent: 'accent-rose-600' },
      ];
    case 'induction':
      return [
        load(40),
        { key: 'r2', label: b('Résistance rotorique R₂′', 'مقاومة الدوّار R₂′', 'Rotor resistance R₂′'), min: 0.5, max: 20, log: true, fmt: fOhm, accent: 'accent-amber-600' },
        { key: 'phaseV', label: b('Tension simple V', 'الجهد البسيط V', 'Phase voltage V'), min: 100, max: 260, step: 5, fmt: (v) => `${v} V`, accent: 'accent-sky-600' },
        { key: 'polePairs', label: b('Paires de pôles p', 'أزواج الأقطاب p', 'Pole pairs p'), min: 1, max: 4, step: 1, fmt: (v) => `${v}`, accent: 'accent-stone-600' },
      ];
    case 'synchronous':
      return [
        load(45),
        { key: 'excitationV', label: b('F.é.m. E (excitation)', 'ق.د.ك E (التهييج)', 'EMF E (excitation)'), min: 50, max: 400, step: 5, fmt: (v) => `${v} V`, accent: 'accent-violet-600' },
        { key: 'freqHz', label: b('Fréquence f', 'التردد f', 'Frequency f'), min: 10, max: 60, step: 1, fmt: (v) => `${v} Hz`, accent: 'accent-sky-600' },
        { key: 'polePairs', label: b('Paires de pôles p', 'أزواج الأقطاب p', 'Pole pairs p'), min: 1, max: 4, step: 1, fmt: (v) => `${v}`, accent: 'accent-stone-600' },
        { key: 'xs', label: b('Réactance synchrone X_s', 'المفاعلة التزامنية X_s', 'Synchronous reactance X_s'), min: 5, max: 60, step: 1, fmt: fOhm, accent: 'accent-amber-600' },
      ];
    case 'stepper':
      return [
        { key: 'stepRateHz', label: b('Fréquence des impulsions f', 'تردّد النبضات f', 'Pulse rate f'), min: 10, max: 20000, log: true, fmt: fHz, accent: 'accent-emerald-600' },
        load(0.5),
        { key: 'stepDriveV', label: b('Tension du driver', 'جهد المشغّل', 'Driver voltage'), min: 5, max: 48, step: 1, fmt: (v) => `${v} V`, accent: 'accent-sky-600' },
        { key: 'stepCoilMH', label: b('Inductance de phase L', 'محاثة الطور L', 'Phase inductance L'), min: 0.5, max: 10, step: 0.1, fmt: (v) => `${v} mH`, accent: 'accent-amber-600' },
      ];
    case 'bldc':
      return [
        { key: 'throttle', label: b('Commande (gaz)', 'الأمر (الخانق)', 'Throttle'), min: 0, max: 1, step: 0.01, fmt: fPct, accent: 'accent-pink-600' },
        supply(3.7, 25.2),
        { key: 'kv', label: b('K_v', 'K_v', 'K_v'), min: 300, max: 3000, log: true, fmt: (v) => `${Math.round(v)} min⁻¹/V`, accent: 'accent-amber-600' },
        { key: 'angleDeg', label: b('Angle électrique θ', 'الزاوية الكهربائية θ', 'Electrical angle θ'), min: 0, max: 359, step: 1, fmt: (v) => `${v}°`, accent: 'accent-orange-600' },
      ];
    case 'drive':
      return p.driveMode === 'vf'
        ? [
            { key: 'freqHz', label: b('Fréquence du variateur f', 'تردّد المغيّر f', 'Drive frequency f'), min: 5, max: 70, step: 1, fmt: (v) => `${v} Hz`, accent: 'accent-sky-600' },
            load(30),
          ]
        : [
            { key: 'duty', label: b('Rapport cyclique α', 'النسبة الدورية α', 'Duty cycle α'), min: 0, max: 1, step: 0.01, fmt: fPct, accent: 'accent-orange-600' },
            { key: 'pwmHz', label: b('Fréquence de découpage', 'تردّد التقطيع', 'Switching frequency'), min: 100, max: 50000, log: true, fmt: fHz, accent: 'accent-sky-600' },
            { key: 'inductanceMH', label: b('Inductance d’induit L', 'محاثة المتحرّض L', 'Armature inductance L'), min: 0.1, max: 10, log: true, fmt: (v) => `${v} mH`, accent: 'accent-amber-600' },
            load(0.2),
          ];
    case 'stage':
      return [
        { key: 'duty', label: b('Rapport cyclique α', 'النسبة الدورية α', 'Duty cycle α'), min: 0, max: 1, step: 0.01, fmt: fPct, accent: 'accent-orange-600' },
        load(0.2),
        { key: 'rdsOnMohm', label: b('R_DS(on) d’un MOSFET', 'R_DS(on) لترانزستور MOSFET', 'MOSFET R_DS(on)'), min: 2, max: 500, log: true, fmt: (v) => `${sig(v)} mΩ`, accent: 'accent-sky-600' },
        ...(p.stage === 'half' || p.stage === 'full'
          ? [{ key: 'deadTimeNs' as const, label: b('Temps mort', 'الزمن الميت', 'Dead time'), min: 0, max: 1000, step: 10, fmt: (v: number) => `${v} ns`, accent: 'accent-rose-600' }]
          : []),
        { key: 'pwmHz', label: b('Fréquence de découpage', 'تردّد التقطيع', 'Switching frequency'), min: 1000, max: 100000, log: true, fmt: fHz, accent: 'accent-amber-600' },
        supply(6, 24),
      ];
    case 'application':
    default:
      return p.app === 'hoist'
        ? [
            { key: 'massKg', label: b('Masse m', 'الكتلة m', 'Mass m'), min: 10, max: 1000, log: true, fmt: (v) => `${Math.round(v)} kg`, accent: 'accent-orange-600' },
            { key: 'liftMs', label: b('Vitesse de levage v', 'سرعة الرفع v', 'Lifting speed v'), min: 0.05, max: 2, step: 0.05, fmt: (v) => `${v} m/s`, accent: 'accent-sky-600' },
            { key: 'drumCm', label: b('Rayon du tambour r', 'نصف قطر الأسطوانة r', 'Drum radius r'), min: 2, max: 30, step: 1, fmt: (v) => `${v} cm`, accent: 'accent-stone-600' },
            { key: 'gear', label: b('Rapport de réduction i', 'نسبة التخفيض i', 'Gear ratio i'), min: 1, max: 100, log: true, fmt: (v) => `${sig(v)}:1`, accent: 'accent-amber-600' },
            { key: 'gearEff', label: b('Rendement du réducteur', 'مردود المخفّض', 'Gearbox efficiency'), min: 0.5, max: 0.98, step: 0.01, fmt: fPct, accent: 'accent-emerald-600' },
          ]
        : [{ key: 'freqHz', label: b('Fréquence du variateur f', 'تردّد المغيّر f', 'Drive frequency f'), min: 10, max: 50, step: 1, fmt: (v) => `${v} Hz`, accent: 'accent-sky-600' }];
  }
}

const toneClass: Record<MotorCard['tone'], string> = {
  orange: 'text-orange-700 dark:text-orange-400',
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
        className={`${spec.accent ?? 'accent-orange-600'} cursor-pointer`}
      />
    </label>
  );
};

const Toggle: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => (
  <button
    type="button"
    onClick={onClick}
    className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
      active ? 'bg-orange-600 text-white' : 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white'
    }`}
  >
    {children}
  </button>
);

const Segmented: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="flex flex-wrap items-center gap-1 rounded-lg border border-stone-300 dark:border-stone-700 p-0.5 bg-stone-100 dark:bg-stone-900">{children}</div>
);

export const MotorBench: React.FC<Props> = ({ params, setParams, onReset, lang, muted, onToggleMute, analogyTitle, analogyText, sim: simProp }) => {
  const [stage, setStage] = useState<StageView>('pcb');
  const sim = useMemo(() => simProp ?? computeMotorSimulation(params), [simProp, params]);
  const sliders = slidersFor(params);
  const set = <K extends keyof MotorSimParams>(k: K, v: MotorSimParams[K]) => setParams((p) => ({ ...p, [k]: v }));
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
          <MotorPcbView params={params} sim={sim} lang={lang} />
          <InductorScope plot={sim.plot} lang={lang} height={200} />
        </div>
      )}
      {stage === 'schematic' && (
        <div className="flex flex-col gap-3">
          <MotorSchematic params={params} sim={sim} lang={lang} />
          <InductorScope plot={sim.plot} lang={lang} height={200} />
        </div>
      )}
      {stage === 'scope' && <InductorScope plot={sim.plot} lang={lang} height={320} />}
      {stage === 'analogy' && <MotorAnalogyView params={params} sim={sim} lang={lang} analogyTitle={analogyTitle} analogyText={analogyText} />}

      <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-3">
          <Cpu className="w-3.5 h-3.5 text-orange-600" />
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
                onClick={() => (click(!params.commutator), set('commutator', !params.commutator))}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${params.commutator ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-rose-600 text-white border-rose-600'}`}
              >
                {params.commutator ? tr(lang, 'Collecteur : oui', 'المبدّل: نعم', 'Commutator: on') : tr(lang, 'Collecteur : non', 'المبدّل: لا', 'Commutator: off')}
              </button>
              <Segmented>
                {[1, 2, 3].map((n) => (
                  <Toggle key={n} active={Math.round(params.coils) === n} onClick={() => (click(true), set('coils', n))}>
                    {tr(lang, `${n} bobine${n > 1 ? 's' : ''}`, `${n} وشيعة`, `${n} coil${n > 1 ? 's' : ''}`)}
                  </Toggle>
                ))}
              </Segmented>
            </>
          )}
          {top === 'classification' && (
            <Segmented>
              {(Object.keys(KIND_INFO) as MotorKind[]).map((k) => (
                <Toggle key={k} active={params.kind === k} onClick={() => (click(true), set('kind', k))}>
                  {KIND_INFO[k].name[lang]}
                </Toggle>
              ))}
            </Segmented>
          )}
          {top === 'dc' && plotToggle(b('Caractéristique n(T)', 'المميّزة n(T)', 'n(T) curve'), b('Démarrage', 'الإقلاع', 'Start-up'))}
          {top === 'efficiency' && plotToggle(b('η et P_u', 'η و P_u', 'η and P_out'), b('n et I', 'n و I', 'n and I'))}
          {top === 'induction' && plotToggle(b('Couple T(n)', 'العزم T(n)', 'Torque T(n)'), b('Courant et cos φ', 'التيار و cos φ', 'Current and cos φ'))}
          {top === 'synchronous' && plotToggle(b('Couple T(δ)', 'العزم T(δ)', 'Torque T(δ)'), b('Courbe en V', 'منحنى V', 'V-curve'))}
          {top === 'stepper' && (
            <>
              <Segmented>
                {[1, 2, 4, 8, 16].map((m) => (
                  <Toggle key={m} active={params.microsteps === m} onClick={() => (click(true), set('microsteps', m))}>
                    {m === 1 ? tr(lang, 'Pas entier', 'خطوة كاملة', 'Full step') : `1/${m}`}
                  </Toggle>
                ))}
              </Segmented>
              {plotToggle(b('Couple / vitesse', 'العزم / السرعة', 'Torque / speed'), b('Position', 'الموضع', 'Position'))}
            </>
          )}
          {top === 'bldc' && plotToggle(b('n et I (gaz)', 'n و I (الخانق)', 'n and I (throttle)'), b('F.c.é.m. et commutation', 'ق.ض.ك.ع والتبديل', 'Back-EMF and commutation'))}
          {top === 'drive' && (
            <>
              <Segmented>
                <Toggle active={params.driveMode === 'pwm'} onClick={() => (click(false), set('driveMode', 'pwm'))}>
                  {tr(lang, 'Hacheur MLI (MCC)', 'مقطّع PWM (تيار مستمر)', 'PWM chopper (DC)')}
                </Toggle>
                <Toggle active={params.driveMode === 'vf'} onClick={() => (click(true), setParams((q) => ({ ...q, driveMode: 'vf', loadNm: q.loadNm < 1 ? 10 : q.loadNm, freqHz: q.freqHz })))}>
                  {tr(lang, 'Variateur U/f (asynchrone)', 'مغيّر U/f (لاتزامني)', 'V/f drive (induction)')}
                </Toggle>
              </Segmented>
              {params.driveMode === 'pwm'
                ? plotToggle(b('u(t) et i(t)', 'u(t) و i(t)', 'u(t) and i(t)'), b('n(α)', 'n(α)', 'n(α)'))
                : plotToggle(b('Réseau T(n)', 'شبكة T(n)', 'T(n) family'), b('T_max(f) et n(f)', 'T_max(f) و n(f)', 'T_max(f) and n(f)'))}
            </>
          )}
          {top === 'stage' && (
            <>
              <Segmented>
                {(Object.keys(STAGE_INFO) as MotorStage[]).map((st) => (
                  <Toggle
                    key={st}
                    active={params.stage === st}
                    onClick={() => (click(true), setParams((q) => ({ ...q, stage: st, bridgeCmd: STAGE_INFO[st].cmds.includes(q.bridgeCmd) ? q.bridgeCmd : 'fwd' })))}
                  >
                    {STAGE_INFO[st].name[lang]}
                  </Toggle>
                ))}
              </Segmented>
              <Segmented>
                {STAGE_INFO[params.stage].cmds.map((c) => (
                  <Toggle key={c} active={stageCmd(params) === c} onClick={() => (click(c !== 'coast'), set('bridgeCmd', c))}>
                    {CMD_INFO[c][lang]}
                  </Toggle>
                ))}
              </Segmented>
              {(stageCmd(params) === 'fwd' || stageCmd(params) === 'rev') && plotToggle(b('u(t) et i(t)', 'u(t) و i(t)', 'u(t) and i(t)'), b('Pertes selon α', 'الضياع بدلالة α', 'Losses vs α'))}
            </>
          )}
          {top === 'application' && (
            <Segmented>
              <Toggle active={params.app === 'fan'} onClick={() => (click(false), set('app', 'fan'))}>
                {tr(lang, 'Ventilateur + variateur', 'مروحة + مغيّر', 'Fan + drive')}
              </Toggle>
              <Toggle active={params.app === 'hoist'} onClick={() => (click(true), set('app', 'hoist'))}>
                {tr(lang, 'Treuil de levage', 'رافعة', 'Hoist')}
              </Toggle>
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
