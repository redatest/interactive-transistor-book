import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Cog,
  Cpu,
  DoorClosed,
  DoorOpen,
  Droplets,
  Layers,
  LayoutGrid,
  Pause,
  Play,
  RotateCcw,
  Thermometer,
  Wrench,
} from 'lucide-react';
import { Lang, tr } from '../types';
import {
  REAL_MACHINES,
  RealMachineId,
  WASH_FAULTS,
  WASH_PHASES,
  WASH_SUBSYSTEMS,
  WashFaultId,
  WashPhase,
  WashSimParams,
  WashSubsystemId,
  computeWashSimulation,
} from '../data/realMachines';
import { playRelayClick, playTickSound } from '../utils/sound';
import { WashingMachineCutaway } from './WashingMachineCutaway';
import { WashingMachinePcbView } from './WashingMachinePcbView';
import { WashingMachineScopes } from './WashingMachineScopes';
import { AppliancePrincipleCard } from './AppliancePrincipleCard';
import { ExtraMachineLab } from './ExtraMachineLab';

interface Props {
  lang: Lang;
  muted: boolean;
  initialMachineId?: RealMachineId;
  onSelectMachine?: (id: RealMachineId) => void;
}

type LabTab = 'machine' | 'pcb' | 'pcbTop' | 'pcb2d' | 'scopes';

function makeInitialParams(): WashSimParams {
  return {
    phase: 'wash',
    running: true,
    doorClosed: true,
    targetTempC: 40,
    waterTempC: 38,
    waterLevelPct: 68,
    spinRpmSet: 1200,
    loadKg: 5,
    fault: 'none',
    phaseTimeSec: 0,
  };
}

export const RealMachinesView: React.FC<Props> = ({ lang, muted, initialMachineId, onSelectMachine }) => {
  const [activeMachineId, setActiveMachineId] = useState<RealMachineId>(() =>
    initialMachineId && REAL_MACHINES.some((m) => m.id === initialMachineId) ? initialMachineId : 'washing-machine'
  );
  const [tab, setTab] = useState<LabTab>('machine');
  const [params, setParams] = useState<WashSimParams>(makeInitialParams);
  const [selectedSub, setSelectedSub] = useState<WashSubsystemId>('drum');
  const [autoCycle, setAutoCycle] = useState<boolean>(true);

  useEffect(() => {
    if (initialMachineId && REAL_MACHINES.some((m) => m.id === initialMachineId)) {
      setActiveMachineId(initialMachineId);
    }
  }, [initialMachineId]);

  const handlePickMachine = (id: RealMachineId) => {
    playTickSound(muted, 720, 0.03);
    setActiveMachineId(id);
    onSelectMachine?.(id);
  };

  const sim = useMemo(() => computeWashSimulation(params), [params]);

  // Living cycle simulation timer (washing machine)
  useEffect(() => {
    if (activeMachineId !== 'washing-machine') return;
    const dt = 0.1;
    const id = window.setInterval(() => {
      setParams((p) => {
        const doorFault = p.fault === 'door-lock';
        const active = p.running && p.doorClosed && !doorFault;
        const meta = WASH_PHASES.find((x) => x.id === p.phase) ?? WASH_PHASES[0];

        let waterLevelPct = p.waterLevelPct;
        let waterTempC = p.waterTempC;
        let phase = p.phase;
        let phaseTimeSec = active || p.fault === 'triac-short' ? p.phaseTimeSec + dt : p.phaseTimeSec;

        if (active) {
          if (meta.usesInlet && waterLevelPct < meta.targetWaterPct && p.fault !== 'inlet-valve') {
            waterLevelPct = Math.min(meta.targetWaterPct, waterLevelPct + 12 * dt);
          } else if (meta.usesDrain && waterLevelPct > 0 && p.fault !== 'pump-jam') {
            waterLevelPct = Math.max(0, waterLevelPct - 16 * dt);
          }

          const ntcRead = p.fault === 'ntc-drift' ? waterTempC + 48 : waterTempC;
          if (p.phase === 'heat' && waterLevelPct >= 35 && ntcRead < p.targetTempC && p.fault !== 'heater-open') {
            waterTempC = Math.min(p.targetTempC, waterTempC + 4.8 * dt);
          } else if (p.phase === 'rinse' && waterTempC > 22) {
            waterTempC = Math.max(22, waterTempC - 2.4 * dt);
          } else if (waterTempC > 22 && p.phase !== 'heat') {
            waterTempC = Math.max(22, waterTempC - 0.18 * dt);
          }

          if (autoCycle && p.fault === 'none' && phaseTimeSec >= meta.durationSec) {
            const idx = WASH_PHASES.findIndex((x) => x.id === p.phase);
            const nextIdx = (idx + 1) % WASH_PHASES.length;
            phase = WASH_PHASES[nextIdx].id;
            phaseTimeSec = 0;
            if (phase === 'fill') {
              waterLevelPct = 8;
              waterTempC = 20;
            }
          }
        }

        return { ...p, waterLevelPct, waterTempC, phase, phaseTimeSec };
      });
    }, 100);
    return () => window.clearInterval(id);
  }, [autoCycle, activeMachineId]);

  const selectPhase = (nextPhase: WashPhase) => {
    playRelayClick(muted, true);
    setParams((p) => {
      const nextMeta = WASH_PHASES.find((x) => x.id === nextPhase) ?? WASH_PHASES[0];
      let waterLevelPct = p.waterLevelPct;
      if (nextPhase === 'fill') waterLevelPct = 14;
      else if (nextPhase === 'drain') waterLevelPct = Math.max(p.waterLevelPct, 62);
      else if (nextPhase === 'spin') waterLevelPct = p.fault === 'pump-jam' ? Math.max(p.waterLevelPct, 55) : Math.min(p.waterLevelPct, 4);
      else if (nextMeta.targetWaterPct > 0 && waterLevelPct < 45 && p.fault !== 'inlet-valve') {
        waterLevelPct = nextMeta.targetWaterPct;
      }
      return { ...p, phase: nextPhase, phaseTimeSec: 0, waterLevelPct };
    });
  };

  const selectFault = (nextFault: WashFaultId) => {
    playTickSound(muted, nextFault === 'none' ? 880 : 320, 0.05);
    setParams((p) => {
      if (nextFault === 'inlet-valve') return { ...p, fault: nextFault, phase: 'fill', waterLevelPct: 12, phaseTimeSec: 0, running: true };
      if (nextFault === 'pump-jam') return { ...p, fault: nextFault, phase: 'drain', waterLevelPct: 68, phaseTimeSec: 0, running: true };
      if (nextFault === 'heater-open' || nextFault === 'ntc-drift') {
        return { ...p, fault: nextFault, phase: 'heat', waterLevelPct: 68, waterTempC: 24, targetTempC: Math.max(60, p.targetTempC), phaseTimeSec: 0, running: true };
      }
      if (nextFault === 'tacho-open') return { ...p, fault: nextFault, phase: 'wash', waterLevelPct: 68, phaseTimeSec: 0, running: true };
      if (nextFault === 'triac-short') return { ...p, fault: nextFault, doorClosed: true, phaseTimeSec: 0, running: true };
      if (nextFault === 'door-lock') return { ...p, fault: nextFault, doorClosed: true, running: true };
      return { ...p, fault: nextFault };
    });
  };

  const subMeta = WASH_SUBSYSTEMS.find((s) => s.id === selectedSub) ?? WASH_SUBSYSTEMS[0];
  const activeFaultMeta = WASH_FAULTS.find((f) => f.id === params.fault) ?? WASH_FAULTS[0];

  const liveSubValue = (id: WashSubsystemId): string => {
    switch (id) {
      case 'drum': return `${Math.round(sim.actualRpm)} tr/min · ${sim.motorDir.toUpperCase()}`;
      case 'pcb': return `${sim.totalPowerW} W · ${sim.mainsCurrentA.toFixed(2)} A`;
      case 'valve': return sim.inletValveOn ? tr(lang, 'Ouverte (230 V~)', 'مفتوح (230 V~)', 'Open (230 V~)') : tr(lang, 'Fermée (0 V)', 'مغلق (0 V)', 'Closed (0 V)');
      case 'pressostat': return `${(sim.pressostatHz / 1000).toFixed(2)} kHz · ${Math.round(params.waterLevelPct)}%`;
      case 'door': return sim.doorLocked ? tr(lang, 'Verrouillée', 'مقفل', 'Locked') : tr(lang, 'Déverrouillée', 'غير مقفل', 'Unlocked');
      case 'heater': return `${sim.heaterOn ? '2000 W ON' : 'OFF'} · NTC ${sim.ntcKOhm.toFixed(1)} kΩ (${Math.round(sim.ntcMeasuredTempC)} °C)`;
      case 'pump': return sim.pumpJammed ? tr(lang, 'Bloquée ! (48 W)', 'مسدودة! (48 W)', 'Jammed! (48 W)') : sim.drainPumpOn ? 'ON · 30 W' : 'OFF';
      case 'motor': return `α = ${Math.round(sim.triacAngleDeg)}° · ${sim.tachoHz.toFixed(1)} Hz`;
    }
  };

  const machine = REAL_MACHINES.find((m) => m.id === activeMachineId) ?? REAL_MACHINES[0];

  return (
    <div className="flex flex-col gap-5 max-w-[1360px] mx-auto">
      {/* Header */}
      <section className="flex flex-wrap items-end justify-between gap-4 border-b-[1.5px] border-[#0078BF] dark:border-sky-400/60 pb-4">
        <div className="flex flex-col gap-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-mono-num font-bold uppercase tracking-wider text-[#00875A] dark:text-emerald-400">
            <Cog className="w-3.5 h-3.5" />
            {tr(lang, 'Machines réelles', 'الآلات الحقيقية', 'Real Machines')} · {REAL_MACHINES.length}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0078BF] dark:text-sky-100">
            {machine.title[lang]}
          </h1>
          <p className="text-sm text-[#005892] dark:text-sky-100/85 max-w-2xl">
            {machine.subtitle[lang]}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs font-mono-num">
          <span className="px-2.5 py-1 border border-[#0078BF]/50 dark:border-sky-400/40 bg-white dark:bg-[#0d1b2c] font-bold text-[#004e82] dark:text-sky-200" dir="ltr">
            {machine.powerSpec}
          </span>
          {activeMachineId === 'washing-machine' && (
            <span
              className={`px-2.5 py-1 border font-bold ${
                sim.errorCode
                  ? 'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300'
                  : 'border-[#00875A] bg-[#00875A]/12 text-[#00875A] dark:text-emerald-300'
              }`}
              dir="ltr"
            >
              {sim.errorCode ? `ERR ${sim.errorCode}` : `${sim.totalPowerW} W · ${sim.mainsCurrentA.toFixed(2)} A`}
            </span>
          )}
        </div>
      </section>

      {/* All 10 Real Machines Selector Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
        {REAL_MACHINES.map((m) => {
          const active = m.id === activeMachineId;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => handlePickMachine(m.id)}
              className={`p-3 border text-start cursor-pointer transition-colors flex flex-col gap-1 ${
                active
                  ? 'border-[1.5px] border-[#0078BF] dark:border-sky-400 bg-[#0078BF] dark:bg-sky-500 text-[#FAF8F2] dark:text-slate-950'
                  : 'border-[#0078BF]/35 dark:border-sky-400/30 bg-white dark:bg-[#0d1b2c] text-[#004e82] dark:text-sky-100 hover:border-[#0078BF]'
              }`}
            >
              <div className="flex items-center justify-between font-mono-num text-[10px] font-bold">
                <span className={active ? 'opacity-90' : 'text-[#00875A] dark:text-emerald-400'}>{m.code}</span>
                <span className="opacity-80">{m.available ? tr(lang, 'Actif', 'نشط', 'Live') : ''}</span>
              </div>
              <div className="text-xs sm:text-sm font-extrabold leading-snug">{m.title[lang]}</div>
              <div className={`text-[10px] font-mono-num truncate ${active ? 'opacity-85' : 'text-[#005892]/75 dark:text-sky-200/70'}`}>
                {m.tags.slice(0, 3).join(' · ')}
              </div>
            </button>
          );
        })}
      </div>

      {/* Render selected machine */}
      {activeMachineId !== 'washing-machine' ? (
        <ExtraMachineLab key={activeMachineId} machineId={activeMachineId} lang={lang} muted={muted} />
      ) : (
        <>
          {/* Stage Switcher + Play/Pause/Door quick bar */}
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
                onClick={() => {
                  playRelayClick(muted, !params.running);
                  setParams((p) => ({ ...p, running: !p.running }));
                }}
                className={`px-3.5 py-2 border-[1.5px] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                  params.running
                    ? 'border-[#00875A] bg-[#00875A] text-white dark:bg-emerald-500 dark:border-emerald-400 dark:text-slate-950'
                    : 'border-[#0078BF] bg-white dark:bg-[#0d1b2c] text-[#0078BF] dark:text-sky-200 hover:bg-[#0078BF]/10'
                }`}
              >
                {params.running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{params.running ? tr(lang, 'Pause', 'إيقاف مؤقت', 'Pause') : tr(lang, 'Démarrer', 'تشغيل', 'Start')}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  playTickSound(muted, 620, 0.04);
                  setParams((p) => ({ ...p, doorClosed: !p.doorClosed }));
                }}
                className={`px-3 py-2 border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                  params.doorClosed
                    ? 'border-[#0078BF]/50 dark:border-sky-400/40 bg-white dark:bg-[#0d1b2c] text-[#004e82] dark:text-sky-200'
                    : 'border-amber-600 bg-amber-500/15 text-amber-800 dark:text-amber-300'
                }`}
              >
                {params.doorClosed ? <DoorClosed className="w-3.5 h-3.5" /> : <DoorOpen className="w-3.5 h-3.5" />}
                <span>{params.doorClosed ? tr(lang, 'Hublot fermé', 'الباب مغلق', 'Door closed') : tr(lang, 'Hublot ouvert', 'الباب مفتوح', 'Door open')}</span>
              </button>

              <button
                type="button"
                onClick={() => setAutoCycle((a) => !a)}
                className={`px-3 py-2 border text-xs font-mono-num font-bold cursor-pointer ${
                  autoCycle
                    ? 'border-[#00875A] bg-[#00875A]/12 text-[#00875A] dark:text-emerald-300'
                    : 'border-[#0078BF]/40 dark:border-sky-400/35 text-[#005892] dark:text-sky-200'
                }`}
              >
                AUTO: {autoCycle ? 'ON' : 'OFF'}
              </button>

              <button
                type="button"
                onClick={() => {
                  playTickSound(muted, 740, 0.03);
                  setParams(makeInitialParams());
                }}
                className="p-2 border border-[#0078BF]/45 dark:border-sky-400/35 bg-white dark:bg-[#0d1b2c] text-[#0078BF] dark:text-sky-200 hover:bg-[#0078BF]/10 cursor-pointer"
                title={tr(lang, 'Réinitialiser', 'إعادة ضبط', 'Reset')}
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Phase timeline bar */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
            {WASH_PHASES.map((ph) => {
              const active = params.phase === ph.id;
              return (
                <button
                  key={ph.id}
                  type="button"
                  onClick={() => selectPhase(ph.id)}
                  className={`px-2.5 py-2 border text-start cursor-pointer transition-colors ${
                    active
                      ? 'border-[#0078BF] bg-[#0078BF] text-[#FAF8F2] dark:bg-sky-500 dark:border-sky-400 dark:text-slate-950'
                      : 'border-[#0078BF]/35 dark:border-sky-400/30 bg-white dark:bg-[#0d1b2c] text-[#004e82] dark:text-sky-200 hover:border-[#0078BF]'
                  }`}
                >
                  <div className="font-mono-num text-[9px] font-bold opacity-80">0{ph.step}</div>
                  <div className="text-xs font-bold truncate">{ph.label[lang]}</div>
                </button>
              );
            })}
          </div>

          {/* Main Interactive Stage */}
          {tab === 'machine' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-6">
                <WashingMachineCutaway
                  params={params}
                  sim={sim}
                  lang={lang}
                  selectedSub={selectedSub}
                  onSelectSub={setSelectedSub}
                />
              </div>

              <div className="lg:col-span-6 flex flex-col gap-4">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {[
                    { label: tr(lang, 'Vitesse', 'السرعة', 'Speed'), val: `${Math.round(sim.actualRpm)} rpm`, color: 'text-[#0078BF] dark:text-sky-300' },
                    { label: tr(lang, 'Température', 'الحرارة', 'Temp'), val: `${Math.round(params.waterTempC)} / ${params.targetTempC} °C`, color: 'text-rose-600 dark:text-rose-400' },
                    { label: tr(lang, 'Niveau d’eau', 'مستوى الماء', 'Water'), val: `${Math.round(params.waterLevelPct)}%`, color: 'text-sky-600 dark:text-sky-400' },
                    { label: tr(lang, 'Puissance', 'القدرة', 'Power'), val: `${sim.totalPowerW} W`, color: 'text-[#00875A] dark:text-emerald-400' },
                  ].map((kpi) => (
                    <div key={kpi.label} className="riso-card bg-white dark:bg-[#0d1b2c] p-3">
                      <div className="text-[10px] font-mono-num uppercase text-[#005892]/80 dark:text-sky-200/70">{kpi.label}</div>
                      <div className={`text-sm font-mono-num font-extrabold mt-0.5 ${kpi.color}`} dir="ltr">
                        {kpi.val}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="riso-card riso-shadow-green bg-white dark:bg-[#0d1b2c] p-4 flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-2 border-b border-[#0078BF]/25 dark:border-sky-400/25 pb-2">
                    <div className="flex items-center gap-2">
                      <span className="px-1.5 py-0.5 bg-[#0078BF] dark:bg-sky-500 text-white dark:text-slate-950 font-mono-num text-[10px] font-bold">
                        {subMeta.code}
                      </span>
                      <h2 className="text-sm font-extrabold text-[#004e82] dark:text-sky-100">{subMeta.label[lang]}</h2>
                    </div>
                    <span className="text-[11px] font-mono-num font-bold text-[#00875A] dark:text-emerald-400" dir="ltr">
                      {liveSubValue(subMeta.id)}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#004e82] dark:text-sky-100/90">{subMeta.role[lang]}</p>
                  <div className="text-[11px] font-mono-num text-[#005892] dark:text-sky-200/80" dir="ltr">
                    {tr(lang, 'Référence normale :', 'القيمة الطبيعية:', 'Nominal rating:')} {subMeta.nominal[lang]}
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {WASH_SUBSYSTEMS.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSelectedSub(s.id)}
                        className={`px-2 py-1 text-[10px] font-mono-num font-bold border cursor-pointer ${
                          selectedSub === s.id
                            ? 'border-[#00875A] bg-[#00875A] text-white dark:bg-emerald-500 dark:text-slate-950'
                            : 'border-[#0078BF]/30 dark:border-sky-400/30 text-[#005892] dark:text-sky-200 hover:border-[#0078BF]'
                        }`}
                      >
                        {s.code} · {s.label[lang]}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="riso-card bg-white dark:bg-[#0d1b2c] p-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <label className="flex flex-col gap-1.5">
                    <div className="flex justify-between font-bold text-[#004e82] dark:text-sky-100">
                      <span className="inline-flex items-center gap-1"><Thermometer className="w-3.5 h-3.5 text-rose-500" /> {tr(lang, 'Temp.', 'الحرارة', 'Temp.')}</span>
                      <span className="font-mono-num" dir="ltr">{params.targetTempC} °C</span>
                    </div>
                    <input type="range" min={20} max={90} step={10} value={params.targetTempC} onChange={(e) => setParams((p) => ({ ...p, targetTempC: Number(e.target.value) }))} className="w-full accent-[#0078BF] cursor-pointer" />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <div className="flex justify-between font-bold text-[#004e82] dark:text-sky-100">
                      <span className="inline-flex items-center gap-1"><Cog className="w-3.5 h-3.5 text-[#00875A]" /> {tr(lang, 'Essorage', 'العصر', 'Spin')}</span>
                      <span className="font-mono-num" dir="ltr">{params.spinRpmSet} rpm</span>
                    </div>
                    <input type="range" min={400} max={1400} step={200} value={params.spinRpmSet} onChange={(e) => setParams((p) => ({ ...p, spinRpmSet: Number(e.target.value) }))} className="w-full accent-[#00875A] cursor-pointer" />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <div className="flex justify-between font-bold text-[#004e82] dark:text-sky-100">
                      <span className="inline-flex items-center gap-1"><Droplets className="w-3.5 h-3.5 text-sky-500" /> {tr(lang, 'Charge', 'الحمولة', 'Load')}</span>
                      <span className="font-mono-num" dir="ltr">{params.loadKg} kg</span>
                    </div>
                    <input type="range" min={2} max={9} step={1} value={params.loadKg} onChange={(e) => setParams((p) => ({ ...p, loadKg: Number(e.target.value) }))} className="w-full accent-[#0078BF] cursor-pointer" />
                  </label>
                </div>
              </div>
            </div>
          )}

          {tab === 'pcb' && <WashingMachinePcbView params={params} sim={sim} lang={lang} mode="3d" />}
          {tab === 'pcbTop' && <WashingMachinePcbView params={params} sim={sim} lang={lang} mode="top" />}
          {tab === 'pcb2d' && <WashingMachinePcbView params={params} sim={sim} lang={lang} mode="2d" />}
          {tab === 'scopes' && <WashingMachineScopes params={params} sim={sim} lang={lang} />}

          {/* Interactive Fault Injector */}
          <section className="riso-card bg-white dark:bg-[#0d1b2c] p-4 flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 text-xs font-mono-num font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                <Wrench className="w-3.5 h-3.5" />
                {tr(lang, 'Simulateur de pannes réelles', 'محاكي الأعطال الحقيقية', 'Real Fault Injector')}
              </div>
              <span className="text-[11px] font-mono-num text-[#005892] dark:text-sky-200/80">
                {tr(lang, 'Déclenchez une panne et observez la machine, le PCB et les signaux réagir', 'فعّل عطلاً وراقب تفاعل الآلة واللوحة والإشارات', 'Trigger a fault to watch the machine, PCB and scopes react')}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {WASH_FAULTS.map((f) => {
                const active = params.fault === f.id;
                const isOk = f.id === 'none';
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => selectFault(f.id)}
                    className={`px-3 py-2 border text-start cursor-pointer transition-colors ${
                      active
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
                params.fault === 'none'
                  ? 'border-[#00875A]/40 bg-[#00875A]/8 text-[#004e82] dark:text-emerald-200'
                  : 'border-rose-500/50 bg-rose-500/8 text-rose-900 dark:text-rose-200'
              }`}
            >
              {params.fault !== 'none' && <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />}
              <span>
                <strong>{activeFaultMeta.code} :</strong> {activeFaultMeta.hint[lang]}
              </span>
            </div>
          </section>

          {/* Operating Principle Block */}
          <AppliancePrincipleCard machineId="washing-machine" lang={lang} />
        </>
      )}
    </div>
  );
};
