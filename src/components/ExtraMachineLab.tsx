import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Cog,
  Cpu,
  DoorClosed,
  DoorOpen,
  Pause,
  Play,
  RotateCcw,
  Wrench,
} from 'lucide-react';
import { Lang, tr } from '../types';
import { RealMachineId } from '../data/realMachines';
import {
  AC_FAULTS,
  AC_MODES,
  AC_SUBSYSTEMS,
  AcFaultId,
  AcSimParams,
  AcSubId,
  DISH_FAULTS,
  DISH_PHASES,
  DISH_SUBSYSTEMS,
  DishFaultId,
  DishSimParams,
  DishSubId,
  FRIDGE_FAULTS,
  FRIDGE_MODES,
  FRIDGE_SUBSYSTEMS,
  FridgeFaultId,
  FridgeSimParams,
  FridgeSubId,
  MICRO_FAULTS,
  MICRO_MODES,
  MICRO_SUBSYSTEMS,
  MicroFaultId,
  MicroSimParams,
  MicroSubId,
  computeAcSim,
  computeDishSim,
  computeFridgeSim,
  computeMicroSim,
} from '../data/appliancesSim';
import { playRelayClick, playTickSound } from '../utils/sound';
import { AcCutaway, DishwasherCutaway, FridgeCutaway, MicrowaveCutaway } from './ApplianceCutaways';
import { AcPcbView, DishwasherPcbView, FridgePcbView, MicrowavePcbView } from './AppliancePcbViews';
import { AcScopes, DishwasherScopes, FridgeScopes, MicrowaveScopes } from './ApplianceScopes';
import { AppliancePrincipleCard } from './AppliancePrincipleCard';

type LabTab = 'machine' | 'pcb' | 'scopes';

interface Props {
  machineId: Exclude<RealMachineId, 'washing-machine'>;
  lang: Lang;
  muted: boolean;
}

const TabBar: React.FC<{
  tab: LabTab;
  setTab: (t: LabTab) => void;
  running: boolean;
  onToggleRun: () => void;
  doorClosed?: boolean;
  onToggleDoor?: () => void;
  onReset: () => void;
  lang: Lang;
}> = ({ tab, setTab, running, onToggleRun, doorClosed, onToggleDoor, onReset, lang }) => (
  <div className="flex flex-wrap items-center justify-between gap-3">
    <div className="flex flex-wrap items-center gap-1 border-[1.5px] border-[#0078BF]/45 dark:border-sky-400/35 bg-white dark:bg-[#0d1b2c] p-1">
      {(
        [
          { id: 'machine', icon: Cog, label: tr(lang, 'Machine animée', 'الآلة المتحركة', 'Live Machine') },
          { id: 'pcb', icon: Cpu, label: tr(lang, 'Carte PCB 3D', 'لوحة PCB ثلاثية الأبعاد', '3D PCB Board') },
          { id: 'scopes', icon: Activity, label: tr(lang, 'Signaux & Capteurs', 'الإشارات والحسّاسات', 'Signals & Sensors') },
        ] as const
      ).map((item) => {
        const Icon = item.icon;
        const active = tab === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`px-3 py-1.5 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
              active
                ? 'bg-[#0078BF] dark:bg-sky-500 text-[#FAF8F2] dark:text-slate-950'
                : 'text-[#005892] dark:text-sky-200 hover:bg-[#0078BF]/10'
            }`}
          >
            <Icon className="w-3.5 h-3.5" />
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>

    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={onToggleRun}
        className={`px-3.5 py-2 border-[1.5px] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
          running
            ? 'border-[#00875A] bg-[#00875A] text-white dark:bg-emerald-500 dark:border-emerald-400 dark:text-slate-950'
            : 'border-[#0078BF] bg-white dark:bg-[#0d1b2c] text-[#0078BF] dark:text-sky-200'
        }`}
      >
        {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        <span>{running ? tr(lang, 'Pause', 'إيقاف مؤقت', 'Pause') : tr(lang, 'Démarrer', 'تشغيل', 'Start')}</span>
      </button>
      {onToggleDoor !== undefined && doorClosed !== undefined && (
        <button
          type="button"
          onClick={onToggleDoor}
          className={`px-3 py-2 border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
            doorClosed
              ? 'border-[#0078BF]/50 dark:border-sky-400/40 bg-white dark:bg-[#0d1b2c] text-[#004e82] dark:text-sky-200'
              : 'border-amber-600 bg-amber-500/15 text-amber-800 dark:text-amber-300'
          }`}
        >
          {doorClosed ? <DoorClosed className="w-3.5 h-3.5" /> : <DoorOpen className="w-3.5 h-3.5" />}
          <span>{doorClosed ? tr(lang, 'Porte fermée', 'الباب مغلق', 'Door closed') : tr(lang, 'Porte ouverte', 'الباب مفتوح', 'Door open')}</span>
        </button>
      )}
      <button
        type="button"
        onClick={onReset}
        className="p-2 border border-[#0078BF]/45 dark:border-sky-400/35 bg-white dark:bg-[#0d1b2c] text-[#0078BF] dark:text-sky-200 cursor-pointer"
        title={tr(lang, 'Réinitialiser', 'إعادة ضبط', 'Reset')}
      >
        <RotateCcw className="w-3.5 h-3.5" />
      </button>
    </div>
  </div>
);

const SubInspector: React.FC<{
  items: { id: string; code: string; label: { fr: string; ar: string; en: string }; role: { fr: string; ar: string; en: string }; nominal: { fr: string; ar: string; en: string } }[];
  selected: string;
  onSelect: (id: string) => void;
  lang: Lang;
}> = ({ items, selected, onSelect, lang }) => {
  const cur = items.find((x) => x.id === selected) ?? items[0];
  return (
    <div className="riso-card riso-shadow-green bg-white dark:bg-[#0d1b2c] p-4 flex flex-col gap-2.5">
      <div className="flex items-center gap-2 border-b border-[#0078BF]/25 dark:border-sky-400/25 pb-2">
        <span className="px-1.5 py-0.5 bg-[#0078BF] dark:bg-sky-500 text-white dark:text-slate-950 font-mono-num text-[10px] font-bold">
          {cur.code}
        </span>
        <h2 className="text-sm font-extrabold text-[#004e82] dark:text-sky-100">{cur.label[lang]}</h2>
      </div>
      <p className="text-xs leading-relaxed text-[#004e82] dark:text-sky-100/90">{cur.role[lang]}</p>
      <div className="text-[11px] font-mono-num text-[#005892] dark:text-sky-200/80" dir="ltr">
        {tr(lang, 'Valeur nominale :', 'القيمة الطبيعية:', 'Nominal rating:')} {cur.nominal[lang]}
      </div>
      <div className="flex flex-wrap gap-1.5 pt-1">
        {items.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => onSelect(s.id)}
            className={`px-2 py-1 text-[10px] font-mono-num font-bold border cursor-pointer ${
              selected === s.id
                ? 'border-[#00875A] bg-[#00875A] text-white dark:bg-emerald-500 dark:text-slate-950'
                : 'border-[#0078BF]/30 dark:border-sky-400/30 text-[#005892] dark:text-sky-200 hover:border-[#0078BF]'
            }`}
          >
            {s.code} · {s.label[lang]}
          </button>
        ))}
      </div>
    </div>
  );
};

const FaultPanel: React.FC<{
  faults: { id: string; code: string; label: { fr: string; ar: string; en: string }; hint: { fr: string; ar: string; en: string } }[];
  activeId: string;
  onSelect: (id: string) => void;
  lang: Lang;
}> = ({ faults, activeId, onSelect, lang }) => {
  const active = faults.find((f) => f.id === activeId) ?? faults[0];
  return (
    <section className="riso-card bg-white dark:bg-[#0d1b2c] p-4 flex flex-col gap-3">
      <div className="inline-flex items-center gap-2 text-xs font-mono-num font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
        <Wrench className="w-3.5 h-3.5" />
        {tr(lang, 'Simulateur de pannes réelles', 'محاكي الأعطال الحقيقية', 'Real Fault Injector')}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {faults.map((f) => {
          const isAct = f.id === activeId;
          const isOk = f.id === 'none';
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => onSelect(f.id)}
              className={`px-3 py-2 border text-start cursor-pointer transition-colors ${
                isAct
                  ? isOk
                    ? 'border-[#00875A] bg-[#00875A] text-white dark:bg-emerald-500 dark:text-slate-950'
                    : 'border-rose-600 bg-rose-600 text-white'
                  : 'border-[#0078BF]/35 dark:border-sky-400/30 bg-[#FAF8F2] dark:bg-[#091524] text-[#004e82] dark:text-sky-100 hover:border-rose-500'
              }`}
            >
              <div className="font-mono-num text-[10px] font-bold opacity-85">{f.code}</div>
              <div className="text-xs font-bold leading-snug">{f.label[lang]}</div>
            </button>
          );
        })}
      </div>
      <div
        className={`px-3 py-2.5 border text-xs flex items-start gap-2 ${
          activeId === 'none'
            ? 'border-[#00875A]/40 bg-[#00875A]/8 text-[#004e82] dark:text-emerald-200'
            : 'border-rose-500/50 bg-rose-500/8 text-rose-900 dark:text-rose-200'
        }`}
      >
        {activeId !== 'none' && <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />}
        <span>
          <strong>{active.code} :</strong> {active.hint[lang]}
        </span>
      </div>
    </section>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Dishwasher Lab
// ─────────────────────────────────────────────────────────────────────────────
const DishwasherLab: React.FC<{ lang: Lang; muted: boolean }> = ({ lang, muted }) => {
  const [tab, setTab] = useState<LabTab>('machine');
  const [sub, setSub] = useState<DishSubId>('arms');
  const init = (): DishSimParams => ({ phase: 'wash', running: true, doorClosed: true, targetTempC: 60, waterTempC: 56, waterLevelPct: 72, soilLevelPct: 40, fault: 'none', timeSec: 0 });
  const [p, setP] = useState<DishSimParams>(init);
  const sim = useMemo(() => computeDishSim(p), [p]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setP((cur) => {
        if (!cur.running || !cur.doorClosed || cur.fault === 'door-switch') return cur;
        const meta = DISH_PHASES.find((x) => x.id === cur.phase) ?? DISH_PHASES[0];
        let water = cur.waterLevelPct;
        let temp = cur.waterTempC;
        if (cur.phase === 'fill' && cur.fault !== 'aquastop') water = Math.min(72, water + 1.8);
        if ((cur.phase === 'drain' || cur.fault === 'aquastop') && cur.fault !== 'pump-jam') water = Math.max(0, water - 2.2);
        if (cur.phase === 'heat' && water >= 30 && cur.fault !== 'heater-open') {
          const meas = cur.fault === 'ntc-drift' ? temp + 38 : temp;
          if (meas < cur.targetTempC) temp = Math.min(cur.targetTempC, temp + 0.65);
        }
        return { ...cur, waterLevelPct: water, waterTempC: temp, timeSec: cur.timeSec + 0.12 };
      });
    }, 120);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="flex flex-col gap-5">
      <TabBar
        tab={tab}
        setTab={setTab}
        running={p.running}
        onToggleRun={() => { playRelayClick(muted, !p.running); setP((x) => ({ ...x, running: !x.running })); }}
        doorClosed={p.doorClosed}
        onToggleDoor={() => { playTickSound(muted, 620, 0.04); setP((x) => ({ ...x, doorClosed: !x.doorClosed })); }}
        onReset={() => setP(init())}
        lang={lang}
      />
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
        {DISH_PHASES.map((ph) => (
          <button
            key={ph.id}
            type="button"
            onClick={() => { playRelayClick(muted, true); setP((x) => ({ ...x, phase: ph.id, waterLevelPct: ph.id === 'fill' ? 12 : ph.id === 'drain' ? 68 : ph.targetWaterPct })); }}
            className={`px-2.5 py-2 border text-start cursor-pointer ${p.phase === ph.id ? 'border-[#0078BF] bg-[#0078BF] text-white dark:bg-sky-500 dark:text-slate-950' : 'border-[#0078BF]/35 bg-white dark:bg-[#0d1b2c] text-[#004e82] dark:text-sky-200'}`}
          >
            <div className="font-mono-num text-[9px] font-bold opacity-80">0{ph.step}</div>
            <div className="text-xs font-bold">{ph.label[lang]}</div>
          </button>
        ))}
      </div>
      {tab === 'machine' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-6"><DishwasherCutaway params={p} sim={sim} lang={lang} selectedSub={sub} onSelectSub={setSub} /></div>
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { k: tr(lang, 'Température', 'الحرارة', 'Temp'), v: `${Math.round(p.waterTempC)} / ${p.targetTempC} °C` },
                { k: tr(lang, 'Turbidité', 'العكارة', 'Turbidity'), v: `${sim.turbidityV.toFixed(2)} V` },
                { k: tr(lang, 'Niveau', 'المستوى', 'Level'), v: `${Math.round(p.waterLevelPct)}%` },
                { k: tr(lang, 'Puissance', 'القدرة', 'Power'), v: `${sim.totalPowerW} W` },
              ].map((m) => (
                <div key={m.k} className="riso-card bg-white dark:bg-[#0d1b2c] p-3">
                  <div className="text-[10px] font-mono-num uppercase text-[#005892]/75 dark:text-sky-200/70">{m.k}</div>
                  <div className="text-sm font-mono-num font-extrabold text-[#0078BF] dark:text-sky-300" dir="ltr">{m.v}</div>
                </div>
              ))}
            </div>
            <SubInspector items={DISH_SUBSYSTEMS} selected={sub} onSelect={(id) => setSub(id as DishSubId)} lang={lang} />
            <div className="riso-card bg-white dark:bg-[#0d1b2c] p-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <label className="flex flex-col gap-1">
                <div className="flex justify-between font-bold"><span>{tr(lang, 'Température cible', 'الحرارة المطلوبة', 'Target temp')}</span><span className="font-mono-num">{p.targetTempC} °C</span></div>
                <input type="range" min={45} max={70} step={5} value={p.targetTempC} onChange={(e) => setP((x) => ({ ...x, targetTempC: Number(e.target.value) }))} className="accent-[#0078BF]" />
              </label>
              <label className="flex flex-col gap-1">
                <div className="flex justify-between font-bold"><span>{tr(lang, 'Salissure eau', 'عكارة الماء', 'Water soil level')}</span><span className="font-mono-num">{p.soilLevelPct}%</span></div>
                <input type="range" min={0} max={100} value={p.soilLevelPct} onChange={(e) => setP((x) => ({ ...x, soilLevelPct: Number(e.target.value) }))} className="accent-[#00875A]" />
              </label>
            </div>
          </div>
        </div>
      )}
      {tab === 'pcb' && <DishwasherPcbView params={p} sim={sim} lang={lang} />}
      {tab === 'scopes' && <DishwasherScopes params={p} sim={sim} lang={lang} />}
      <FaultPanel
        faults={DISH_FAULTS}
        activeId={p.fault}
        onSelect={(f) => {
          playTickSound(muted, f === 'none' ? 880 : 320, 0.05);
          setP((x) => ({ ...x, fault: f as DishFaultId, phase: f === 'heater-open' || f === 'ntc-drift' ? 'heat' : f === 'pump-jam' ? 'drain' : f === 'turbidity' ? 'wash' : x.phase, waterLevelPct: f === 'pump-jam' ? 68 : x.waterLevelPct, running: true }));
        }}
        lang={lang}
      />
      <AppliancePrincipleCard machineId="dishwasher" lang={lang} />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Inverter Fridge Lab
// ─────────────────────────────────────────────────────────────────────────────
const FridgeLab: React.FC<{ lang: Lang; muted: boolean }> = ({ lang, muted }) => {
  const [tab, setTab] = useState<LabTab>('machine');
  const [sub, setSub] = useState<FridgeSubId>('compressor');
  const init = (): FridgeSimParams => ({ mode: 'normal', running: true, doorClosed: true, setFridgeC: 4, fridgeTempC: 5.2, freezerTempC: -17.5, frostPct: 28, fault: 'none', timeSec: 0 });
  const [p, setP] = useState<FridgeSimParams>(init);
  const sim = useMemo(() => computeFridgeSim(p), [p]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setP((cur) => {
        if (!cur.running) return cur;
        let fr = cur.fridgeTempC;
        let fz = cur.freezerTempC;
        let frost = cur.frostPct;
        const s = computeFridgeSim(cur);
        if (s.defrostHeaterOn) {
          frost = Math.max(0, frost - 1.2);
          fz = Math.min(-10, fz + 0.08);
        } else if (s.freqHz > 0 && cur.fault !== 'gas-leak') {
          if (s.fanOn) fr = Math.max(cur.setFridgeC - 0.5, fr - 0.06);
          else fr = Math.min(14, fr + 0.08);
          fz = Math.max(-22, fz - 0.09);
          frost = Math.min(95, frost + 0.14);
        } else {
          fr = Math.min(16, fr + 0.09);
          fz = Math.min(-4, fz + 0.08);
        }
        if (!cur.doorClosed) fr = Math.min(18, fr + 0.15);
        return { ...cur, fridgeTempC: fr, freezerTempC: fz, frostPct: frost, timeSec: cur.timeSec + 0.15 };
      });
    }, 150);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="flex flex-col gap-5">
      <TabBar
        tab={tab}
        setTab={setTab}
        running={p.running}
        onToggleRun={() => { playRelayClick(muted, !p.running); setP((x) => ({ ...x, running: !x.running })); }}
        doorClosed={p.doorClosed}
        onToggleDoor={() => { playTickSound(muted, 620, 0.04); setP((x) => ({ ...x, doorClosed: !x.doorClosed })); }}
        onReset={() => setP(init())}
        lang={lang}
      />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
        {FRIDGE_MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => { playRelayClick(muted, true); setP((x) => ({ ...x, mode: m.id })); }}
            className={`px-2.5 py-2 border text-start cursor-pointer ${p.mode === m.id ? 'border-[#0078BF] bg-[#0078BF] text-white dark:bg-sky-500 dark:text-slate-950' : 'border-[#0078BF]/35 bg-white dark:bg-[#0d1b2c] text-[#004e82] dark:text-sky-200'}`}
          >
            <div className="font-mono-num text-[9px] font-bold opacity-80">0{m.step}</div>
            <div className="text-xs font-bold">{m.label[lang]}</div>
          </button>
        ))}
      </div>
      {tab === 'machine' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-6"><FridgeCutaway params={p} sim={sim} lang={lang} selectedSub={sub} onSelectSub={setSub} /></div>
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { k: tr(lang, 'Frigo', 'الثلاجة', 'Fridge'), v: `+${p.fridgeTempC.toFixed(1)} °C` },
                { k: tr(lang, 'Congélateur', 'المجمّد', 'Freezer'), v: `${p.freezerTempC.toFixed(1)} °C` },
                { k: tr(lang, 'Compresseur', 'الضاغط', 'Inverter'), v: `${sim.freqHz} Hz` },
                { k: tr(lang, 'Puissance', 'القدرة', 'Power'), v: `${sim.totalPowerW} W` },
              ].map((m) => (
                <div key={m.k} className="riso-card bg-white dark:bg-[#0d1b2c] p-3">
                  <div className="text-[10px] font-mono-num uppercase text-[#005892]/75 dark:text-sky-200/70">{m.k}</div>
                  <div className="text-sm font-mono-num font-extrabold text-[#0078BF] dark:text-sky-300" dir="ltr">{m.v}</div>
                </div>
              ))}
            </div>
            <SubInspector items={FRIDGE_SUBSYSTEMS} selected={sub} onSelect={(id) => setSub(id as FridgeSubId)} lang={lang} />
            <div className="riso-card bg-white dark:bg-[#0d1b2c] p-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <label className="flex flex-col gap-1">
                <div className="flex justify-between font-bold"><span>{tr(lang, 'Consigne frigo', 'إعداد الحرارة', 'Fridge setpoint')}</span><span className="font-mono-num">+{p.setFridgeC} °C</span></div>
                <input type="range" min={1} max={8} value={p.setFridgeC} onChange={(e) => setP((x) => ({ ...x, setFridgeC: Number(e.target.value) }))} className="accent-[#0078BF]" />
              </label>
              <div className="flex flex-col gap-1">
                <div className="flex justify-between font-bold"><span>{tr(lang, 'Givre évaporateur', 'نسبة الصقيع', 'Evaporator frost')}</span><span className="font-mono-num">{Math.round(p.frostPct)}%</span></div>
                <div className="h-2 bg-slate-200 dark:bg-slate-800 border border-[#0078BF]/30"><div className="h-full bg-sky-500" style={{ width: `${Math.round(p.frostPct)}%` }} /></div>
              </div>
            </div>
          </div>
        </div>
      )}
      {tab === 'pcb' && <FridgePcbView params={p} sim={sim} lang={lang} />}
      {tab === 'scopes' && <FridgeScopes params={p} sim={sim} lang={lang} />}
      <FaultPanel
        faults={FRIDGE_FAULTS}
        activeId={p.fault}
        onSelect={(f) => { playTickSound(muted, f === 'none' ? 880 : 320, 0.05); setP((x) => ({ ...x, fault: f as FridgeFaultId, mode: f === 'defrost-heater' ? 'defrost' : x.mode, running: true })); }}
        lang={lang}
      />
      <AppliancePrincipleCard machineId="fridge-inverter" lang={lang} />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Microwave Lab
// ─────────────────────────────────────────────────────────────────────────────
const MicrowaveLab: React.FC<{ lang: Lang; muted: boolean }> = ({ lang, muted }) => {
  const [tab, setTab] = useState<LabTab>('machine');
  const [sub, setSub] = useState<MicroSubId>('magnetron');
  const init = (): MicroSimParams => ({ mode: 'cook', running: true, doorClosed: true, powerPct: 80, foodTempC: 32, fault: 'none', timeSec: 0 });
  const [p, setP] = useState<MicroSimParams>(init);
  const sim = useMemo(() => computeMicroSim(p), [p]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setP((cur) => {
        const s = computeMicroSim(cur);
        let temp = cur.foodTempC;
        if (s.hvOn || s.grillOn) temp = Math.min(95, temp + 0.55);
        else temp = Math.max(20, temp - 0.08);
        return { ...cur, foodTempC: temp, timeSec: cur.timeSec + 0.14 };
      });
    }, 140);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="flex flex-col gap-5">
      <TabBar
        tab={tab}
        setTab={setTab}
        running={p.running}
        onToggleRun={() => { playRelayClick(muted, !p.running); setP((x) => ({ ...x, running: !x.running })); }}
        doorClosed={p.doorClosed}
        onToggleDoor={() => { playTickSound(muted, 620, 0.04); setP((x) => ({ ...x, doorClosed: !x.doorClosed })); }}
        onReset={() => setP(init())}
        lang={lang}
      />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
        {MICRO_MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => { playRelayClick(muted, true); setP((x) => ({ ...x, mode: m.id })); }}
            className={`px-2.5 py-2 border text-start cursor-pointer ${p.mode === m.id ? 'border-[#0078BF] bg-[#0078BF] text-white dark:bg-sky-500 dark:text-slate-950' : 'border-[#0078BF]/35 bg-white dark:bg-[#0d1b2c] text-[#004e82] dark:text-sky-200'}`}
          >
            <div className="font-mono-num text-[9px] font-bold opacity-80">0{m.step}</div>
            <div className="text-xs font-bold">{m.label[lang]}</div>
          </button>
        ))}
      </div>
      {tab === 'machine' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-6"><MicrowaveCutaway params={p} sim={sim} lang={lang} selectedSub={sub} onSelectSub={setSub} /></div>
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { k: tr(lang, 'HT cathode', 'الجهد العالي', 'HV cathode'), v: sim.hvOn ? '−4000 V' : '0 V' },
                { k: tr(lang, 'Plat', 'الطعام', 'Food temp'), v: `${Math.round(p.foodTempC)} °C` },
                { k: tr(lang, 'Rapport', 'النبضات', 'Duty'), v: `${sim.dutyPct}%` },
                { k: tr(lang, 'Puissance', 'القدرة', 'Power'), v: `${sim.totalPowerW} W` },
              ].map((m) => (
                <div key={m.k} className="riso-card bg-white dark:bg-[#0d1b2c] p-3">
                  <div className="text-[10px] font-mono-num uppercase text-[#005892]/75 dark:text-sky-200/70">{m.k}</div>
                  <div className="text-sm font-mono-num font-extrabold text-[#0078BF] dark:text-sky-300" dir="ltr">{m.v}</div>
                </div>
              ))}
            </div>
            <SubInspector items={MICRO_SUBSYSTEMS} selected={sub} onSelect={(id) => setSub(id as MicroSubId)} lang={lang} />
            <div className="riso-card bg-white dark:bg-[#0d1b2c] p-4 text-xs">
              <label className="flex flex-col gap-1">
                <div className="flex justify-between font-bold"><span>{tr(lang, 'Puissance cuisson (découpage)', 'شدة الطهي', 'Cook power duty')}</span><span className="font-mono-num">{p.powerPct}%</span></div>
                <input type="range" min={20} max={100} step={10} value={p.powerPct} onChange={(e) => setP((x) => ({ ...x, powerPct: Number(e.target.value) }))} className="accent-[#0078BF]" />
              </label>
            </div>
          </div>
        </div>
      )}
      {tab === 'pcb' && <MicrowavePcbView params={p} sim={sim} lang={lang} />}
      {tab === 'scopes' && <MicrowaveScopes params={p} sim={sim} lang={lang} />}
      <FaultPanel
        faults={MICRO_FAULTS}
        activeId={p.fault}
        onSelect={(f) => { playTickSound(muted, f === 'none' ? 880 : 320, 0.05); setP((x) => ({ ...x, fault: f as MicroFaultId, mode: f === 'none' ? x.mode : 'cook', running: true })); }}
        lang={lang}
      />
      <AppliancePrincipleCard machineId="microwave" lang={lang} />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Inverter AC Lab
// ─────────────────────────────────────────────────────────────────────────────
const AcLab: React.FC<{ lang: Lang; muted: boolean }> = ({ lang, muted }) => {
  const [tab, setTab] = useState<LabTab>('machine');
  const [sub, setSub] = useState<AcSubId>('compressor');
  const init = (): AcSimParams => ({ mode: 'cool', running: true, targetTempC: 22, roomTempC: 27.5, outdoorTempC: 35, fault: 'none', timeSec: 0 });
  const [p, setP] = useState<AcSimParams>(init);
  const sim = useMemo(() => computeAcSim(p), [p]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setP((cur) => {
        const s = computeAcSim(cur);
        let rt = cur.roomTempC;
        if (s.compFreqHz > 0 && cur.fault !== 'low-refrigerant') {
          if (cur.mode === 'heat' && cur.fault !== 'fourway-valve') rt = Math.min(cur.targetTempC + 0.3, rt + 0.05);
          else rt = Math.max(cur.targetTempC - 0.3, rt - 0.05);
        }
        return { ...cur, roomTempC: rt, timeSec: cur.timeSec + 0.15 };
      });
    }, 150);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="flex flex-col gap-5">
      <TabBar
        tab={tab}
        setTab={setTab}
        running={p.running}
        onToggleRun={() => { playRelayClick(muted, !p.running); setP((x) => ({ ...x, running: !x.running })); }}
        onReset={() => setP(init())}
        lang={lang}
      />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
        {AC_MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => { playRelayClick(muted, true); setP((x) => ({ ...x, mode: m.id, roomTempC: m.id === 'heat' ? 16 : 27.5, targetTempC: m.id === 'heat' ? 22 : 22 })); }}
            className={`px-2.5 py-2 border text-start cursor-pointer ${p.mode === m.id ? 'border-[#0078BF] bg-[#0078BF] text-white dark:bg-sky-500 dark:text-slate-950' : 'border-[#0078BF]/35 bg-white dark:bg-[#0d1b2c] text-[#004e82] dark:text-sky-200'}`}
          >
            <div className="font-mono-num text-[9px] font-bold opacity-80">0{m.step}</div>
            <div className="text-xs font-bold">{m.label[lang]}</div>
          </button>
        ))}
      </div>
      {tab === 'machine' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-6"><AcCutaway params={p} sim={sim} lang={lang} selectedSub={sub} onSelectSub={setSub} /></div>
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { k: tr(lang, 'Pièce', 'الغرفة', 'Room'), v: `${p.roomTempC.toFixed(1)} °C` },
                { k: tr(lang, 'Compresseur', 'الضاغط', 'Inverter'), v: `${sim.compFreqHz} Hz` },
                { k: 'EXV', v: `${sim.exvSteps} pas` },
                { k: tr(lang, 'Puissance', 'القدرة', 'Power'), v: `${sim.totalPowerW} W` },
              ].map((m) => (
                <div key={m.k} className="riso-card bg-white dark:bg-[#0d1b2c] p-3">
                  <div className="text-[10px] font-mono-num uppercase text-[#005892]/75 dark:text-sky-200/70">{m.k}</div>
                  <div className="text-sm font-mono-num font-extrabold text-[#0078BF] dark:text-sky-300" dir="ltr">{m.v}</div>
                </div>
              ))}
            </div>
            <SubInspector items={AC_SUBSYSTEMS} selected={sub} onSelect={(id) => setSub(id as AcSubId)} lang={lang} />
            <div className="riso-card bg-white dark:bg-[#0d1b2c] p-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <label className="flex flex-col gap-1">
                <div className="flex justify-between font-bold"><span>{tr(lang, 'Consigne pièce', 'الحرارة المطلوبة', 'Target temp')}</span><span className="font-mono-num">{p.targetTempC} °C</span></div>
                <input type="range" min={16} max={30} value={p.targetTempC} onChange={(e) => setP((x) => ({ ...x, targetTempC: Number(e.target.value) }))} className="accent-[#0078BF]" />
              </label>
              <label className="flex flex-col gap-1">
                <div className="flex justify-between font-bold"><span>{tr(lang, 'Temp. extérieure', 'الحرارة الخارجية', 'Outdoor temp')}</span><span className="font-mono-num">{p.outdoorTempC} °C</span></div>
                <input type="range" min={-5} max={48} value={p.outdoorTempC} onChange={(e) => setP((x) => ({ ...x, outdoorTempC: Number(e.target.value) }))} className="accent-[#00875A]" />
              </label>
            </div>
          </div>
        </div>
      )}
      {tab === 'pcb' && <AcPcbView params={p} sim={sim} lang={lang} />}
      {tab === 'scopes' && <AcScopes params={p} sim={sim} lang={lang} />}
      <FaultPanel
        faults={AC_FAULTS}
        activeId={p.fault}
        onSelect={(f) => { playTickSound(muted, f === 'none' ? 880 : 320, 0.05); setP((x) => ({ ...x, fault: f as AcFaultId, mode: f === 'fourway-valve' ? 'heat' : x.mode, running: true })); }}
        lang={lang}
      />
      <AppliancePrincipleCard machineId="ac-inverter" lang={lang} />
    </div>
  );
};

export const ExtraMachineLab: React.FC<Props> = ({ machineId, lang, muted }) => {
  if (machineId === 'dishwasher') return <DishwasherLab lang={lang} muted={muted} />;
  if (machineId === 'fridge-inverter') return <FridgeLab lang={lang} muted={muted} />;
  if (machineId === 'microwave') return <MicrowaveLab lang={lang} muted={muted} />;
  return <AcLab lang={lang} muted={muted} />;
};
