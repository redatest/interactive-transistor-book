import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Cog,
  Cpu,
  DoorClosed,
  DoorOpen,
  Layers,
  LayoutGrid,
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
  BMS_FAULTS,
  BMS_MODES,
  BMS_SUBSYSTEMS,
  BmsFaultId,
  BmsSimParams,
  BmsSubId,
  BOILER_FAULTS,
  BOILER_MODES,
  BOILER_SUBSYSTEMS,
  BoilerFaultId,
  BoilerSimParams,
  BoilerSubId,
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
  IND_FAULTS,
  IND_MODES,
  IND_SUBSYSTEMS,
  IndFaultId,
  IndSimParams,
  IndSubId,
  MICRO_FAULTS,
  MICRO_MODES,
  MICRO_SUBSYSTEMS,
  MicroFaultId,
  MicroSimParams,
  MicroSubId,
  UPS_FAULTS,
  UPS_MODES,
  UPS_SUBSYSTEMS,
  UpsFaultId,
  UpsSimParams,
  UpsSubId,
  WELD_FAULTS,
  WELD_MODES,
  WELD_SUBSYSTEMS,
  WeldFaultId,
  WeldSimParams,
  WeldSubId,
  computeAcSim,
  computeBmsSim,
  computeBoilerSim,
  computeDishSim,
  computeFridgeSim,
  computeIndSim,
  computeMicroSim,
  computeUpsSim,
  computeWeldSim,
} from '../data/appliancesSim';
import { playRelayClick, playTickSound } from '../utils/sound';
import { AcCutaway, BmsCutaway, BoilerCutaway, DishwasherCutaway, FridgeCutaway, InductionCutaway, MicrowaveCutaway, UpsCutaway, WeldingCutaway } from './ApplianceCutaways';
import { AcPcbView, BmsPcbView, BoilerPcbView, DishwasherPcbView, FridgePcbView, InductionPcbView, MicrowavePcbView, UpsPcbView, WeldingPcbView } from './AppliancePcbViews';
import { AcScopes, BmsScopes, BoilerScopes, DishwasherScopes, FridgeScopes, InductionScopes, MicrowaveScopes, UpsScopes, WeldingScopes } from './ApplianceScopes';
import { AppliancePrincipleCard } from './AppliancePrincipleCard';

type LabTab = 'machine' | 'pcb' | 'pcbTop' | 'pcb2d' | 'scopes';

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
          { id: 'pcbTop', icon: LayoutGrid, label: tr(lang, 'Vue de haut', 'عرض من الأعلى', 'Top View') },
          { id: 'pcb2d', icon: Layers, label: tr(lang, 'Plan PCB 2D', 'مخطّط PCB ثنائي الأبعاد', '2D PCB Plan') },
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
  liveValue?: string;
  isFault?: boolean;
}> = ({ items, selected, onSelect, lang, liveValue, isFault }) => {
  const cur = items.find((x) => x.id === selected) ?? items[0];
  return (
    <div className="riso-card riso-shadow-green bg-white dark:bg-[#0d1b2c] p-4 flex flex-col gap-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0078BF]/25 dark:border-sky-400/25 pb-2">
        <div className="flex items-center gap-2">
          <span className="px-1.5 py-0.5 bg-[#0078BF] dark:bg-sky-500 text-white dark:text-slate-950 font-mono-num text-[10px] font-bold">
            {cur.code}
          </span>
          <h2 className="text-sm font-extrabold text-[#004e82] dark:text-sky-100">{cur.label[lang]}</h2>
        </div>
        {liveValue && (
          <span
            className={`text-[11px] font-mono-num font-bold ${
              isFault ? 'text-rose-600 dark:text-rose-400' : 'text-[#00875A] dark:text-emerald-400'
            }`}
            dir="ltr"
          >
            {liveValue}
          </span>
        )}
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
            <SubInspector
              items={DISH_SUBSYSTEMS}
              selected={sub}
              onSelect={(id) => setSub(id as DishSubId)}
              lang={lang}
              isFault={
                (sub === 'aquastop' && sim.leak) ||
                (sub === 'heater' && (p.fault === 'heater-open' || p.fault === 'ntc-drift')) ||
                (sub === 'drain' && sim.pumpJammed) ||
                (sub === 'turbidity' && p.fault === 'turbidity') ||
                (sub === 'door' && p.fault === 'door-switch')
              }
              liveValue={(() => {
                switch (sub) {
                  case 'arms': return sim.circOn ? `${sim.armRpm} rpm` : '0 rpm';
                  case 'aquastop': return sim.leak ? 'E15 · FUITE' : sim.inletOn ? '230 V~ ON' : 'OFF';
                  case 'circ': return sim.circOn ? '95 W · ON' : 'OFF';
                  case 'heater': return p.fault === 'heater-open' ? 'E09 · ∞ Ω' : sim.heaterOn ? `1950 W · ${Math.round(p.waterTempC)}°C` : `NTC ${sim.ntcKOhm.toFixed(1)} kΩ`;
                  case 'drain': return sim.pumpJammed ? 'E24 · 48 W' : sim.drainOn ? '30 W · ON' : 'OFF';
                  case 'turbidity': return `${sim.turbidityV.toFixed(2)} V`;
                  case 'door': return p.fault === 'door-switch' ? 'E06 · HS' : p.doorClosed ? 'OK' : 'OUVERTE';
                  case 'pcb': return `${sim.totalPowerW} W · ${sim.mainsCurrentA.toFixed(2)} A`;
                }
              })()}
            />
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
      {tab === 'pcb' && <DishwasherPcbView params={p} sim={sim} lang={lang} mode="3d" />}
      {tab === 'pcbTop' && <DishwasherPcbView params={p} sim={sim} lang={lang} mode="top" />}
      {tab === 'pcb2d' && <DishwasherPcbView params={p} sim={sim} lang={lang} mode="2d" />}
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
            <SubInspector
              items={FRIDGE_SUBSYSTEMS}
              selected={sub}
              onSelect={(id) => setSub(id as FridgeSubId)}
              lang={lang}
              isFault={
                (sub === 'ipm' && p.fault === 'ipm-fault') ||
                (sub === 'compressor' && p.fault === 'compressor-lock') ||
                (sub === 'defrost' && p.fault === 'defrost-heater') ||
                (sub === 'ntc' && p.fault === 'ntc-fridge') ||
                (sub === 'evap' && p.fault === 'fan-jam') ||
                ((sub === 'condenser' || sub === 'capillary') && p.fault === 'gas-leak')
              }
              liveValue={(() => {
                switch (sub) {
                  case 'compressor': return p.fault === 'compressor-lock' ? 'F02 · LOCK' : `${sim.freqHz} Hz · ${sim.compPowerW} W`;
                  case 'ipm': return p.fault === 'ipm-fault' ? 'F01 · IPM' : `325 V DC · ${sim.freqHz} Hz`;
                  case 'evap': return p.fault === 'fan-jam' ? 'F05 · FAN' : `${p.freezerTempC.toFixed(1)} °C · ${sim.fanOn ? 'FAN ON' : 'OFF'}`;
                  case 'condenser': return `${sim.condenserTempC} °C`;
                  case 'capillary': return p.fault === 'gas-leak' ? 'F06 · GAZ' : sim.freqHz > 0 ? 'R600a ACTIF' : 'ARRÊT';
                  case 'defrost': return p.fault === 'defrost-heater' ? 'F03 · OPEN' : sim.defrostHeaterOn ? '210 W · ON' : 'OFF';
                  case 'ntc': return p.fault === 'ntc-fridge' ? 'F04 · OPEN' : `+${p.fridgeTempC.toFixed(1)} °C`;
                  case 'door': return p.doorClosed ? 'FERMÉE' : 'OUVERTE · LED';
                }
              })()}
            />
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
      {tab === 'pcb' && <FridgePcbView params={p} sim={sim} lang={lang} mode="3d" />}
      {tab === 'pcbTop' && <FridgePcbView params={p} sim={sim} lang={lang} mode="top" />}
      {tab === 'pcb2d' && <FridgePcbView params={p} sim={sim} lang={lang} mode="2d" />}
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
            <SubInspector
              items={MICRO_SUBSYSTEMS}
              selected={sub}
              onSelect={(id) => setSub(id as MicroSubId)}
              lang={lang}
              isFault={
                (sub === 'magnetron' && (p.fault === 'magnetron-open' || p.fault === 'thermal-klixon')) ||
                (sub === 'hvcap' && (p.fault === 'hv-fuse' || p.fault === 'hv-diode-short')) ||
                (sub === 'mot' && (p.fault === 'hv-diode-short' || p.fault === 'thermal-klixon')) ||
                (sub === 'door' && p.fault === 'door-switch') ||
                (sub === 'turntable' && p.fault === 'turntable-jam')
              }
              liveValue={(() => {
                switch (sub) {
                  case 'magnetron': return p.fault === 'magnetron-open' ? 'E03 · OPEN' : sim.hvOn ? '2.45 GHz · −4 kV' : 'OFF';
                  case 'mot': return p.fault === 'hv-diode-short' ? 'E02 · SURCH.' : sim.hvOn ? '2100 V~ ON' : 'OFF';
                  case 'hvcap': return p.fault === 'hv-fuse' ? 'E01 · FUSE' : p.fault === 'hv-diode-short' ? 'E02 · SHORT' : sim.hvOn ? '−4000 Vpk' : '1 µF / 12 kV';
                  case 'waveguide': return sim.hvOn ? 'EM ON' : 'MICA';
                  case 'turntable': return p.fault === 'turntable-jam' ? 'E06 · JAM' : sim.turntableOn ? `ON · ${Math.round(p.foodTempC)}°C` : 'OFF';
                  case 'grill': return sim.grillOn ? '1050 W · ON' : 'OFF';
                  case 'fan': return sim.fanOn ? '230 V~ ON' : 'OFF';
                  case 'door': return p.fault === 'door-switch' ? 'E04 · HS' : p.doorClosed ? '3/3 SYNC' : 'OUVERTE';
                }
              })()}
            />
            <div className="riso-card bg-white dark:bg-[#0d1b2c] p-4 text-xs">
              <label className="flex flex-col gap-1">
                <div className="flex justify-between font-bold"><span>{tr(lang, 'Puissance cuisson (découpage)', 'شدة الطهي', 'Cook power duty')}</span><span className="font-mono-num">{p.powerPct}%</span></div>
                <input type="range" min={20} max={100} step={10} value={p.powerPct} onChange={(e) => setP((x) => ({ ...x, powerPct: Number(e.target.value) }))} className="accent-[#0078BF]" />
              </label>
            </div>
          </div>
        </div>
      )}
      {tab === 'pcb' && <MicrowavePcbView params={p} sim={sim} lang={lang} mode="3d" />}
      {tab === 'pcbTop' && <MicrowavePcbView params={p} sim={sim} lang={lang} mode="top" />}
      {tab === 'pcb2d' && <MicrowavePcbView params={p} sim={sim} lang={lang} mode="2d" />}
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
            <SubInspector
              items={AC_SUBSYSTEMS}
              selected={sub}
              onSelect={(id) => setSub(id as AcSubId)}
              lang={lang}
              isFault={
                (sub === 'ipm' && (p.fault === 'ipm-overcurrent' || p.fault === 'comm-error')) ||
                (sub === 'ntc' && (p.fault === 'sensor-room' || p.fault === 'comm-error')) ||
                (sub === 'outdoor' && p.fault === 'outdoor-fan') ||
                (sub === 'fourway' && p.fault === 'fourway-valve') ||
                (sub === 'exv' && p.fault === 'low-refrigerant') ||
                (sub === 'compressor' && p.fault === 'ipm-overcurrent')
              }
              liveValue={(() => {
                switch (sub) {
                  case 'indoor': return sim.indoorFanOn ? `${Math.round(sim.indoorCoilC)} °C batt.` : 'OFF';
                  case 'outdoor': return p.fault === 'outdoor-fan' ? 'E3 · JAM' : sim.outdoorFanOn ? '55 W · ON' : 'OFF';
                  case 'compressor': return `${sim.compFreqHz} Hz · ${sim.compPowerW} W`;
                  case 'fourway': return p.fault === 'fourway-valve' ? 'E4 · BLOQUÉ' : sim.fourWayOn ? '230 V~ CHAUD' : '0 V FROID';
                  case 'exv': return p.fault === 'low-refrigerant' ? 'E5 · 495 pas' : `${sim.exvSteps} / 500 pas`;
                  case 'ipm': return p.fault === 'ipm-overcurrent' ? 'P0 · OVERCUR.' : `370 V DC · ${sim.compFreqHz} Hz`;
                  case 'ntc': return p.fault === 'sensor-room' ? 'E2 · OPEN' : p.fault === 'comm-error' ? 'E1 · COMM' : `${p.roomTempC.toFixed(1)} °C`;
                  case 'louver': return p.mode === 'heat' && p.fault !== 'fourway-valve' ? 'VERS BAS' : 'HORIZONTAL';
                }
              })()}
            />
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
      {tab === 'pcb' && <AcPcbView params={p} sim={sim} lang={lang} mode="3d" />}
      {tab === 'pcbTop' && <AcPcbView params={p} sim={sim} lang={lang} mode="top" />}
      {tab === 'pcb2d' && <AcPcbView params={p} sim={sim} lang={lang} mode="2d" />}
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

// ─────────────────────────────────────────────────────────────────────────────
// Inverter Welding Machine Lab (M-06)
// ─────────────────────────────────────────────────────────────────────────────
const WeldingLab: React.FC<{ lang: Lang; muted: boolean }> = ({ lang, muted }) => {
  const [tab, setTab] = useState<LabTab>('machine');
  const [sub, setSub] = useState<WeldSubId>('igbt');
  const init = (): WeldSimParams => ({
    mode: 'mma',
    running: true,
    setCurrentA: 95,
    electrodeMm: 2.5,
    arcStriking: true,
    heatsinkTempC: 42,
    fault: 'none',
    timeSec: 0,
  });
  const [p, setP] = useState<WeldSimParams>(init);
  const sim = useMemo(() => computeWeldSim(p), [p]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setP((cur) => {
        const s = computeWeldSim(cur);
        let temp = cur.heatsinkTempC;
        if (s.arcActive) {
          const rise = cur.fault === 'fan-jam' ? 1.15 : cur.setCurrentA > 125 ? 0.35 : 0.14;
          temp = Math.min(92, temp + rise);
        } else if (s.fanOn) {
          temp = Math.max(26, temp - 0.35);
        } else {
          temp = Math.max(26, temp - 0.06);
        }
        return { ...cur, heatsinkTempC: temp, timeSec: cur.timeSec + 0.14 };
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
        onReset={() => setP(init())}
        lang={lang}
      />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
        {WELD_MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => { playRelayClick(muted, true); setP((x) => ({ ...x, mode: m.id, arcStriking: m.id !== 'idle' })); }}
            className={`px-2.5 py-2 border text-start cursor-pointer ${p.mode === m.id ? 'border-[#0078BF] bg-[#0078BF] text-white dark:bg-sky-500 dark:text-slate-950' : 'border-[#0078BF]/35 bg-white dark:bg-[#0d1b2c] text-[#004e82] dark:text-sky-200'}`}
          >
            <div className="font-mono-num text-[9px] font-bold opacity-80">0{m.step}</div>
            <div className="text-xs font-bold">{m.label[lang]}</div>
          </button>
        ))}
      </div>
      {tab === 'machine' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-6"><WeldingCutaway params={p} sim={sim} lang={lang} selectedSub={sub} onSelectSub={setSub} /></div>
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { k: tr(lang, 'Courant arc', 'تيار القوس', 'Arc current'), v: `${sim.actualCurrentA} A` },
                { k: tr(lang, 'Tension', 'الجهد', 'Voltage'), v: `${sim.arcVoltageV} V` },
                { k: tr(lang, 'Radiateur', 'المبدّد', 'Heatsink'), v: `${Math.round(p.heatsinkTempC)} °C` },
                { k: tr(lang, 'Bus DC', 'ناقل DC', 'DC bus'), v: `${sim.busVoltageV} V` },
              ].map((m) => (
                <div key={m.k} className="riso-card bg-white dark:bg-[#0d1b2c] p-3">
                  <div className="text-[10px] font-mono-num uppercase text-[#005892]/75 dark:text-sky-200/70">{m.k}</div>
                  <div className="text-sm font-mono-num font-extrabold text-[#0078BF] dark:text-sky-300" dir="ltr">{m.v}</div>
                </div>
              ))}
            </div>
            <SubInspector
              items={WELD_SUBSYSTEMS}
              selected={sub}
              onSelect={(id) => setSub(id as WeldSubId)}
              lang={lang}
              isFault={
                (sub === 'igbt' && (p.fault === 'igbt-short' || sim.thermalTripped)) ||
                (sub === 'rectifier' && p.fault === 'rectifier-open') ||
                (sub === 'diodes' && p.fault === 'sec-diode-short') ||
                (sub === 'fan' && (p.fault === 'fan-jam' || sim.thermalTripped)) ||
                (sub === 'output' && sim.isStuck)
              }
              liveValue={(() => {
                switch (sub) {
                  case 'mains': return sim.busOk ? `230 V~ · ${sim.mainsCurrentA} A` : 'OFF';
                  case 'rectifier': return `${sim.busVoltageV} V DC`;
                  case 'igbt': return p.fault === 'igbt-short' ? 'E01 · SHORT' : `40 kHz · ${sim.pwmDutyPct}%`;
                  case 'xfmr': return `${sim.arcVoltageV} V`;
                  case 'diodes': return p.fault === 'sec-diode-short' ? 'E04 · SHORT' : `${sim.actualCurrentA} A DC`;
                  case 'shunt': return `${sim.actualCurrentA} A`;
                  case 'fan': return p.fault === 'fan-jam' ? 'E05 · JAM' : `${Math.round(p.heatsinkTempC)} °C`;
                  case 'output': return sim.isStuck ? 'E06 · STICK' : `${sim.arcVoltageV} V · ${sim.actualCurrentA} A`;
                }
              })()}
            />
            <div className="riso-card bg-white dark:bg-[#0d1b2c] p-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <label className="flex flex-col gap-1">
                <div className="flex justify-between font-bold"><span>{tr(lang, 'Consigne courant', 'ضبط التيار', 'Set current')}</span><span className="font-mono-num">{p.setCurrentA} A</span></div>
                <input type="range" min={20} max={160} step={5} value={p.setCurrentA} onChange={(e) => setP((x) => ({ ...x, setCurrentA: Number(e.target.value) }))} className="accent-[#0078BF]" />
              </label>
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold">{tr(lang, 'Simulation d’arc', 'محاكاة القوس', 'Arc strike')}</span>
                <button
                  type="button"
                  onClick={() => { playTickSound(muted, p.arcStriking ? 420 : 880, 0.05); setP((x) => ({ ...x, arcStriking: !x.arcStriking, mode: x.mode === 'idle' ? 'mma' : x.mode })); }}
                  className={`px-3 py-1.5 border text-xs font-bold cursor-pointer ${p.arcStriking && p.mode !== 'idle' ? 'border-amber-500 bg-amber-500 text-slate-950' : 'border-[#0078BF]/40 text-[#004e82] dark:text-sky-200'}`}
                >
                  {p.arcStriking && p.mode !== 'idle' ? tr(lang, 'Arc actif', 'القوس مشتعل', 'Arc ON') : tr(lang, 'Amorcer', 'إشعال القوس', 'Strike arc')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {tab === 'pcb' && <WeldingPcbView params={p} sim={sim} lang={lang} mode="3d" />}
      {tab === 'pcbTop' && <WeldingPcbView params={p} sim={sim} lang={lang} mode="top" />}
      {tab === 'pcb2d' && <WeldingPcbView params={p} sim={sim} lang={lang} mode="2d" />}
      {tab === 'scopes' && <WeldingScopes params={p} sim={sim} lang={lang} />}
      <FaultPanel
        faults={WELD_FAULTS}
        activeId={p.fault}
        onSelect={(f) => { playTickSound(muted, f === 'none' ? 880 : 320, 0.05); setP((x) => ({ ...x, fault: f as WeldFaultId, heatsinkTempC: f === 'thermal-trip' ? 88 : f === 'none' ? 42 : x.heatsinkTempC, running: true })); }}
        lang={lang}
      />
      <AppliancePrincipleCard machineId="welding-inverter" lang={lang} />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// PC UPS Lab (M-07)
// ─────────────────────────────────────────────────────────────────────────────
const UpsLab: React.FC<{ lang: Lang; muted: boolean }> = ({ lang, muted }) => {
  const [tab, setTab] = useState<LabTab>('machine');
  const [sub, setSub] = useState<UpsSubId>('battery');
  const init = (): UpsSimParams => ({
    mode: 'normal',
    running: true,
    mainsVoltIn: 230,
    loadWatts: 240,
    batteryPct: 86,
    fault: 'none',
    timeSec: 0,
  });
  const [p, setP] = useState<UpsSimParams>(init);
  const sim = useMemo(() => computeUpsSim(p), [p]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setP((cur) => {
        const s = computeUpsSim(cur);
        let pct = cur.batteryPct;
        if (s.onBattery && s.outputAlive) pct = Math.max(2, pct - (cur.loadWatts / 600) * 0.35);
        else if (s.chargerOn) pct = Math.min(100, pct + 0.25);
        return { ...cur, batteryPct: pct, timeSec: cur.timeSec + 0.16 };
      });
    }, 160);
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
        {UPS_MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => { playRelayClick(muted, true); setP((x) => ({ ...x, mode: m.id, mainsVoltIn: m.defaultVin })); }}
            className={`px-2.5 py-2 border text-start cursor-pointer ${p.mode === m.id ? 'border-[#0078BF] bg-[#0078BF] text-white dark:bg-sky-500 dark:text-slate-950' : 'border-[#0078BF]/35 bg-white dark:bg-[#0d1b2c] text-[#004e82] dark:text-sky-200'}`}
          >
            <div className="font-mono-num text-[9px] font-bold opacity-80">0{m.step}</div>
            <div className="text-xs font-bold">{m.label[lang]}</div>
          </button>
        ))}
      </div>
      {tab === 'machine' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-6"><UpsCutaway params={p} sim={sim} lang={lang} selectedSub={sub} onSelectSub={setSub} /></div>
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { k: tr(lang, 'Sortie PC', 'خرج الحاسوب', 'Output'), v: `${sim.vOut} V~` },
                { k: tr(lang, 'Batterie', 'البطارية', 'Battery'), v: `${sim.batteryVoltV} V` },
                { k: tr(lang, 'Charge PC', 'الحمل', 'PC Load'), v: `${sim.loadPct}%` },
                { k: tr(lang, 'Autonomie', 'المدة', 'Runtime'), v: `${sim.runtimeMin} min` },
              ].map((m) => (
                <div key={m.k} className="riso-card bg-white dark:bg-[#0d1b2c] p-3">
                  <div className="text-[10px] font-mono-num uppercase text-[#005892]/75 dark:text-sky-200/70">{m.k}</div>
                  <div className="text-sm font-mono-num font-extrabold text-[#0078BF] dark:text-sky-300" dir="ltr">{m.v}</div>
                </div>
              ))}
            </div>
            <SubInspector
              items={UPS_SUBSYSTEMS}
              selected={sub}
              onSelect={(id) => setSub(id as UpsSubId)}
              lang={lang}
              isFault={
                (sub === 'battery' && p.fault === 'battery-dead') ||
                (sub === 'inverter' && p.fault === 'mosfet-short') ||
                (sub === 'output' && sim.isOverload) ||
                (sub === 'transfer' && p.fault === 'relay-weld') ||
                (sub === 'charger' && p.fault === 'charger-fail') ||
                (sub === 'mains' && p.fault === 'mains-surge')
              }
              liveValue={(() => {
                switch (sub) {
                  case 'mains': return sim.mainsPresent ? `${p.mainsVoltIn} V~` : 'COUPURE';
                  case 'avr': return sim.onBattery ? 'STEP-UP' : sim.avrBoost ? 'BOOST +18%' : sim.avrTrim ? 'TRIM −13%' : 'BYPASS';
                  case 'battery': return p.fault === 'battery-dead' ? 'B01 · 8.9 V' : `${sim.batteryVoltV} V · ${Math.round(p.batteryPct)}%`;
                  case 'charger': return p.fault === 'charger-fail' ? 'U05 · FAIL' : sim.chargerOn ? `${sim.batteryCurrentA} A` : 'FLOAT';
                  case 'inverter': return p.fault === 'mosfet-short' ? 'U02 · SHORT' : sim.onBattery ? '50 Hz ON' : 'VEILLE';
                  case 'transfer': return `${sim.transferMs} ms`;
                  case 'mcu': return `${p.loadWatts} W (${sim.loadPct}%)`;
                  case 'output': return sim.outputAlive ? `${sim.vOut} V~` : '0 V';
                }
              })()}
            />
            <div className="riso-card bg-white dark:bg-[#0d1b2c] p-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <label className="flex flex-col gap-1">
                <div className="flex justify-between font-bold"><span>{tr(lang, 'Tension secteur', 'جهد الشبكة', 'Line voltage')}</span><span className="font-mono-num">{p.mainsVoltIn} V~</span></div>
                <input
                  type="range"
                  min={165}
                  max={270}
                  step={5}
                  value={p.mode === 'battery' ? 165 : p.mainsVoltIn}
                  disabled={p.mode === 'battery'}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    const nextMode = v < 205 ? 'avr-boost' : v > 246 ? 'avr-trim' : 'normal';
                    setP((x) => ({ ...x, mainsVoltIn: v, mode: nextMode }));
                  }}
                  className="accent-[#0078BF]"
                />
              </label>
              <label className="flex flex-col gap-1">
                <div className="flex justify-between font-bold"><span>{tr(lang, 'Charge PC', 'استهلاك الحاسوب', 'PC load')}</span><span className="font-mono-num">{p.loadWatts} W</span></div>
                <input type="range" min={60} max={680} step={20} value={p.loadWatts} onChange={(e) => setP((x) => ({ ...x, loadWatts: Number(e.target.value) }))} className="accent-[#00875A]" />
              </label>
            </div>
          </div>
        </div>
      )}
      {tab === 'pcb' && <UpsPcbView params={p} sim={sim} lang={lang} mode="3d" />}
      {tab === 'pcbTop' && <UpsPcbView params={p} sim={sim} lang={lang} mode="top" />}
      {tab === 'pcb2d' && <UpsPcbView params={p} sim={sim} lang={lang} mode="2d" />}
      {tab === 'scopes' && <UpsScopes params={p} sim={sim} lang={lang} />}
      <FaultPanel
        faults={UPS_FAULTS}
        activeId={p.fault}
        onSelect={(f) => { playTickSound(muted, f === 'none' ? 880 : 320, 0.05); setP((x) => ({ ...x, fault: f as UpsFaultId, mode: f === 'battery-dead' || f === 'mosfet-short' ? 'battery' : x.mode, loadWatts: f === 'overload' ? 660 : x.loadWatts > 600 && f === 'none' ? 240 : x.loadWatts, running: true })); }}
        lang={lang}
      />
      <AppliancePrincipleCard machineId="pc-ups" lang={lang} />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Induction Cooktop Lab (M-08)
// ─────────────────────────────────────────────────────────────────────────────
const InductionLab: React.FC<{ lang: Lang; muted: boolean }> = ({ lang, muted }) => {
  const [tab, setTab] = useState<LabTab>('machine');
  const [sub, setSub] = useState<IndSubId>('coil');
  const init = (): IndSimParams => ({
    mode: 'medium',
    running: true,
    powerPct: 60,
    panPresent: true,
    glassTempC: 84,
    fault: 'none',
    timeSec: 0,
  });
  const [p, setP] = useState<IndSimParams>(init);
  const sim = useMemo(() => computeIndSim(p), [p]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setP((cur) => {
        const s = computeIndSim(cur);
        const target = s.heating ? 60 + (cur.powerPct / 100) * 145 : 28;
        const glassTempC = cur.glassTempC + (target - cur.glassTempC) * 0.04;
        return { ...cur, glassTempC, timeSec: cur.timeSec + 0.16 };
      });
    }, 160);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="flex flex-col gap-5">
      <TabBar tab={tab} setTab={setTab} running={p.running} onToggleRun={() => { playRelayClick(muted, !p.running); setP((x) => ({ ...x, running: !x.running })); }} onReset={() => setP(init())} lang={lang} />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
        {IND_MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => { playRelayClick(muted, true); setP((x) => ({ ...x, mode: m.id, powerPct: m.defaultLvl, panPresent: m.id !== 'no-pan', fault: m.id !== 'no-pan' && x.fault === 'no-pan' ? 'none' : x.fault })); }}
            className={`px-2.5 py-2 border text-start cursor-pointer ${p.mode === m.id ? 'border-[#0078BF] bg-[#0078BF] text-white dark:bg-sky-500 dark:text-slate-950' : 'border-[#0078BF]/35 bg-white dark:bg-[#0d1b2c] text-[#004e82] dark:text-sky-200'}`}
          >
            <div className="font-mono-num text-[9px] font-bold opacity-80">0{m.step}</div>
            <div className="text-xs font-bold">{m.label[lang]}</div>
          </button>
        ))}
      </div>
      {tab === 'machine' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-6"><InductionCutaway params={p} sim={sim} lang={lang} selectedSub={sub} onSelectSub={setSub} /></div>
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { k: tr(lang, 'Puissance', 'القدرة', 'Power'), v: `${sim.rawPowerW} W` },
                { k: tr(lang, 'Fréquence', 'التردد', 'Freq'), v: sim.heating ? `${sim.freqKhz} kHz` : 'OFF' },
                { k: tr(lang, 'Courant', 'التيار', 'Current'), v: `${sim.mainsCurrentA.toFixed(1)} A` },
                { k: tr(lang, 'Vitre NTC', 'حرارة الزجاج', 'Glass NTC'), v: `${Math.round(p.glassTempC)} °C` },
              ].map((m) => (
                <div key={m.k} className="riso-card bg-white dark:bg-[#0d1b2c] p-3">
                  <div className="text-[10px] font-mono-num uppercase text-[#005892]/75 dark:text-sky-200/70">{m.k}</div>
                  <div className="text-sm font-mono-num font-extrabold text-[#0078BF] dark:text-sky-300" dir="ltr">{m.v}</div>
                </div>
              ))}
            </div>
            <SubInspector
              items={IND_SUBSYSTEMS}
              selected={sub}
              onSelect={(id) => setSub(id as IndSubId)}
              lang={lang}
              isFault={
                (sub === 'igbt' && p.fault === 'igbt-short') ||
                (sub === 'ntc' && p.fault === 'ntc-glass') ||
                (sub === 'fan' && p.fault === 'fan-jam') ||
                (sub === 'rectifier' && p.fault === 'mkp-open')
              }
              liveValue={sim.errorCode ? `ERR ${sim.errorCode}` : `${sim.rawPowerW} W · ${sim.freqKhz} kHz`}
            />
            <div className="riso-card bg-white dark:bg-[#0d1b2c] p-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <label className="flex flex-col gap-1">
                <div className="flex justify-between font-bold"><span>{tr(lang, 'Puissance demandée', 'القدرة المطلوبة', 'Power level')}</span><span className="font-mono-num">{p.powerPct}%</span></div>
                <input type="range" min={10} max={100} step={5} value={p.powerPct} onChange={(e) => setP((x) => ({ ...x, powerPct: Number(e.target.value) }))} className="accent-[#0078BF]" />
              </label>
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold">{tr(lang, 'Casserole acier', 'إناء حديدي', 'Steel pan')}</span>
                <button
                  type="button"
                  onClick={() => { playTickSound(muted, p.panPresent ? 420 : 880, 0.05); setP((x) => { const nextPan = !x.panPresent; return { ...x, panPresent: nextPan, mode: nextPan ? 'medium' : 'no-pan', fault: nextPan && x.fault === 'no-pan' ? 'none' : x.fault }; }); }}
                  className={`px-3 py-1.5 border text-xs font-bold cursor-pointer ${p.panPresent ? 'border-[#00875A] bg-[#00875A] text-white' : 'border-[#0078BF]/40 text-[#004e82] dark:text-sky-200'}`}
                >
                  {p.panPresent ? tr(lang, 'Posée', 'موضوع', 'Present') : tr(lang, 'Retirée', 'غير موجود', 'Removed')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {tab === 'pcb' && <InductionPcbView params={p} sim={sim} lang={lang} mode="3d" />}
      {tab === 'pcbTop' && <InductionPcbView params={p} sim={sim} lang={lang} mode="top" />}
      {tab === 'pcb2d' && <InductionPcbView params={p} sim={sim} lang={lang} mode="2d" />}
      {tab === 'scopes' && <InductionScopes params={p} sim={sim} lang={lang} />}
      <FaultPanel
        faults={IND_FAULTS}
        activeId={p.fault}
        onSelect={(f) => { playTickSound(muted, f === 'none' ? 880 : 320, 0.05); setP((x) => ({ ...x, fault: f as IndFaultId, running: true })); }}
        lang={lang}
      />
      <AppliancePrincipleCard machineId="induction-cooktop" lang={lang} />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// 4S Li-Ion Charger & BMS Lab (M-09)
// ─────────────────────────────────────────────────────────────────────────────
const BmsLab: React.FC<{ lang: Lang; muted: boolean }> = ({ lang, muted }) => {
  const [tab, setTab] = useState<LabTab>('machine');
  const [sub, setSub] = useState<BmsSubId>('cells');
  const init = (): BmsSimParams => ({
    mode: 'cc',
    running: true,
    socPct: 58,
    cellTempC: 29,
    fault: 'none',
    timeSec: 0,
  });
  const [p, setP] = useState<BmsSimParams>(init);
  const sim = useMemo(() => computeBmsSim(p), [p]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setP((cur) => {
        const s = computeBmsSim(cur);
        let soc = cur.socPct;
        if (s.currentA > 0) soc = Math.min(99, soc + 0.12);
        else if (s.currentA < 0) soc = Math.max(8, soc - 0.18);
        return { ...cur, socPct: soc, timeSec: cur.timeSec + 0.16 };
      });
    }, 160);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="flex flex-col gap-5">
      <TabBar tab={tab} setTab={setTab} running={p.running} onToggleRun={() => { playRelayClick(muted, !p.running); setP((x) => ({ ...x, running: !x.running })); }} onReset={() => setP(init())} lang={lang} />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
        {BMS_MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => { playRelayClick(muted, true); setP((x) => ({ ...x, mode: m.id, socPct: m.defaultSoc })); }}
            className={`px-2.5 py-2 border text-start cursor-pointer ${p.mode === m.id ? 'border-[#0078BF] bg-[#0078BF] text-white dark:bg-sky-500 dark:text-slate-950' : 'border-[#0078BF]/35 bg-white dark:bg-[#0d1b2c] text-[#004e82] dark:text-sky-200'}`}
          >
            <div className="font-mono-num text-[9px] font-bold opacity-80">0{m.step}</div>
            <div className="text-xs font-bold">{m.label[lang]}</div>
          </button>
        ))}
      </div>
      {tab === 'machine' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-6"><BmsCutaway params={p} sim={sim} lang={lang} selectedSub={sub} onSelectSub={setSub} /></div>
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { k: tr(lang, 'Tension pack', 'جهد الحزمة', 'Pack V'), v: `${sim.packV} V` },
                { k: tr(lang, 'Courant', 'التيار', 'Current'), v: `${sim.currentA > 0 ? '+' : ''}${sim.currentA} A` },
                { k: tr(lang, 'Écart ΔV', 'فرق الخلايا', 'Delta V'), v: `${sim.deltaMv} mV` },
                { k: tr(lang, 'Température', 'الحرارة', 'Temp'), v: `${Math.round(p.cellTempC)} °C` },
              ].map((m) => (
                <div key={m.k} className="riso-card bg-white dark:bg-[#0d1b2c] p-3">
                  <div className="text-[10px] font-mono-num uppercase text-[#005892]/75 dark:text-sky-200/70">{m.k}</div>
                  <div className="text-sm font-mono-num font-extrabold text-[#0078BF] dark:text-sky-300" dir="ltr">{m.v}</div>
                </div>
              ))}
            </div>
            <SubInspector
              items={BMS_SUBSYSTEMS}
              selected={sub}
              onSelect={(id) => setSub(id as BmsSubId)}
              lang={lang}
              isFault={Boolean(sim.errorCode && sim.errorCode !== 'BAL')}
              liveValue={sim.errorCode ? `PROT ${sim.errorCode}` : `${sim.packV} V · Δ${sim.deltaMv} mV`}
            />
            <div className="riso-card bg-white dark:bg-[#0d1b2c] p-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <label className="flex flex-col gap-1">
                <div className="flex justify-between font-bold"><span>{tr(lang, 'État de charge (SoC)', 'نسبة الشحن', 'State of charge')}</span><span className="font-mono-num">{Math.round(p.socPct)}%</span></div>
                <input type="range" min={5} max={100} step={1} value={Math.round(p.socPct)} onChange={(e) => setP((x) => ({ ...x, socPct: Number(e.target.value) }))} className="accent-[#0078BF]" />
              </label>
              <label className="flex flex-col gap-1">
                <div className="flex justify-between font-bold"><span>{tr(lang, 'Température pack', 'حرارة الخلايا', 'Cell temp')}</span><span className="font-mono-num">{Math.round(p.cellTempC)} °C</span></div>
                <input type="range" min={15} max={68} step={1} value={Math.round(p.cellTempC)} onChange={(e) => setP((x) => ({ ...x, cellTempC: Number(e.target.value) }))} className="accent-[#00875A]" />
              </label>
            </div>
          </div>
        </div>
      )}
      {tab === 'pcb' && <BmsPcbView params={p} sim={sim} lang={lang} mode="3d" />}
      {tab === 'pcbTop' && <BmsPcbView params={p} sim={sim} lang={lang} mode="top" />}
      {tab === 'pcb2d' && <BmsPcbView params={p} sim={sim} lang={lang} mode="2d" />}
      {tab === 'scopes' && <BmsScopes params={p} sim={sim} lang={lang} />}
      <FaultPanel
        faults={BMS_FAULTS}
        activeId={p.fault}
        onSelect={(f) => { playTickSound(muted, f === 'none' ? 880 : 320, 0.05); setP((x) => ({ ...x, fault: f as BmsFaultId, cellTempC: f === 'overtemp' ? 60 : f === 'none' ? 29 : x.cellTempC, running: true })); }}
        lang={lang}
      />
      <AppliancePrincipleCard machineId="liion-bms" lang={lang} />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Wall-Hung Gas Boiler Lab (M-10)
// ─────────────────────────────────────────────────────────────────────────────
const BoilerLab: React.FC<{ lang: Lang; muted: boolean }> = ({ lang, muted }) => {
  const [tab, setTab] = useState<LabTab>('machine');
  const [sub, setSub] = useState<BoilerSubId>('burner');
  const init = (): BoilerSimParams => ({
    mode: 'heating',
    running: true,
    targetTempC: 65,
    flowTempC: 54,
    pressureBar: 1.4,
    fault: 'none',
    timeSec: 0,
  });
  const [p, setP] = useState<BoilerSimParams>(init);
  const sim = useMemo(() => computeBoilerSim(p), [p]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setP((cur) => {
        const s = computeBoilerSim(cur);
        const target = s.burnerOn ? cur.targetTempC : 28;
        const flowTempC = cur.fault === 'overheat' ? 98 : cur.flowTempC + (target - cur.flowTempC) * 0.04;
        return { ...cur, flowTempC, timeSec: cur.timeSec + 0.16 };
      });
    }, 160);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="flex flex-col gap-5">
      <TabBar tab={tab} setTab={setTab} running={p.running} onToggleRun={() => { playRelayClick(muted, !p.running); setP((x) => ({ ...x, running: !x.running })); }} onReset={() => setP(init())} lang={lang} />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
        {BOILER_MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => { playRelayClick(muted, true); setP((x) => ({ ...x, mode: m.id, targetTempC: m.targetC })); }}
            className={`px-2.5 py-2 border text-start cursor-pointer ${p.mode === m.id ? 'border-[#0078BF] bg-[#0078BF] text-white dark:bg-sky-500 dark:text-slate-950' : 'border-[#0078BF]/35 bg-white dark:bg-[#0d1b2c] text-[#004e82] dark:text-sky-200'}`}
          >
            <div className="font-mono-num text-[9px] font-bold opacity-80">0{m.step}</div>
            <div className="text-xs font-bold">{m.label[lang]}</div>
          </button>
        ))}
      </div>
      {tab === 'machine' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-6"><BoilerCutaway params={p} sim={sim} lang={lang} selectedSub={sub} onSelectSub={setSub} /></div>
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { k: tr(lang, 'Puissance', 'القدرة', 'Power'), v: `${sim.powerKw} kW` },
                { k: tr(lang, 'Départ eau', 'حرارة الماء', 'Flow T'), v: `${Math.round(p.flowTempC)} °C` },
                { k: tr(lang, 'Pression', 'الضغط', 'Pressure'), v: `${p.pressureBar.toFixed(1)} bar` },
                { k: tr(lang, 'Ionisation', 'التأيّن', 'Flame µA'), v: `${sim.flameIonUa} µA` },
              ].map((m) => (
                <div key={m.k} className="riso-card bg-white dark:bg-[#0d1b2c] p-3">
                  <div className="text-[10px] font-mono-num uppercase text-[#005892]/75 dark:text-sky-200/70">{m.k}</div>
                  <div className="text-sm font-mono-num font-extrabold text-[#0078BF] dark:text-sky-300" dir="ltr">{m.v}</div>
                </div>
              ))}
            </div>
            <SubInspector
              items={BOILER_SUBSYSTEMS}
              selected={sub}
              onSelect={(id) => setSub(id as BoilerSubId)}
              lang={lang}
              isFault={Boolean(sim.errorCode)}
              liveValue={sim.errorCode ? `ERR ${sim.errorCode}` : `${sim.powerKw} kW · ${sim.flameIonUa} µA`}
            />
            <div className="riso-card bg-white dark:bg-[#0d1b2c] p-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <label className="flex flex-col gap-1">
                <div className="flex justify-between font-bold"><span>{tr(lang, 'Consigne départ', 'الحرارة المطلوبة', 'Target flow °C')}</span><span className="font-mono-num">{p.targetTempC} °C</span></div>
                <input type="range" min={35} max={80} step={5} value={p.targetTempC} onChange={(e) => setP((x) => ({ ...x, targetTempC: Number(e.target.value) }))} className="accent-[#0078BF]" />
              </label>
              <label className="flex flex-col gap-1">
                <div className="flex justify-between font-bold"><span>{tr(lang, 'Pression d’eau', 'ضغط الماء', 'Water pressure')}</span><span className="font-mono-num">{p.pressureBar.toFixed(1)} bar</span></div>
                <input type="range" min={0.3} max={2.8} step={0.1} value={p.pressureBar} onChange={(e) => setP((x) => ({ ...x, pressureBar: Number(e.target.value) }))} className="accent-[#00875A]" />
              </label>
            </div>
          </div>
        </div>
      )}
      {tab === 'pcb' && <BoilerPcbView params={p} sim={sim} lang={lang} mode="3d" />}
      {tab === 'pcbTop' && <BoilerPcbView params={p} sim={sim} lang={lang} mode="top" />}
      {tab === 'pcb2d' && <BoilerPcbView params={p} sim={sim} lang={lang} mode="2d" />}
      {tab === 'scopes' && <BoilerScopes params={p} sim={sim} lang={lang} />}
      <FaultPanel
        faults={BOILER_FAULTS}
        activeId={p.fault}
        onSelect={(f) => { playTickSound(muted, f === 'none' ? 880 : 320, 0.05); setP((x) => ({ ...x, fault: f as BoilerFaultId, pressureBar: f === 'low-pressure' ? 0.5 : f === 'none' ? 1.4 : x.pressureBar, running: true })); }}
        lang={lang}
      />
      <AppliancePrincipleCard machineId="gas-boiler" lang={lang} />
    </div>
  );
};

export const ExtraMachineLab: React.FC<Props> = ({ machineId, lang, muted }) => {
  if (machineId === 'dishwasher') return <DishwasherLab lang={lang} muted={muted} />;
  if (machineId === 'fridge-inverter') return <FridgeLab lang={lang} muted={muted} />;
  if (machineId === 'microwave') return <MicrowaveLab lang={lang} muted={muted} />;
  if (machineId === 'welding-inverter') return <WeldingLab lang={lang} muted={muted} />;
  if (machineId === 'pc-ups') return <UpsLab lang={lang} muted={muted} />;
  if (machineId === 'induction-cooktop') return <InductionLab lang={lang} muted={muted} />;
  if (machineId === 'liion-bms') return <BmsLab lang={lang} muted={muted} />;
  if (machineId === 'gas-boiler') return <BoilerLab lang={lang} muted={muted} />;
  return <AcLab lang={lang} muted={muted} />;
};

