import React from 'react';
import { Lang, tr } from '../types';
import {
  AcSimParams,
  BmsSimParams,
  BoilerSimParams,
  DishSimParams,
  FridgeSimParams,
  IndSimParams,
  MicroSimParams,
  UpsSimParams,
  WeldSimParams,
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

function sinePath(freqCycles: number, amp: number, phaseDeg: number, mid = 44, w = 280): string {
  const pts: string[] = [];
  for (let i = 0; i <= 140; i += 1) {
    const t = i / 140;
    const x = 10 + t * w;
    const y = mid - Math.sin(t * freqCycles * Math.PI * 2 + (phaseDeg * Math.PI) / 180) * amp;
    pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

const ThreePhaseScope: React.FC<{ freqHz: number; label: string; faulted?: boolean }> = ({ freqHz, label, faulted }) => {
  const cycles = freqHz <= 0 ? 0 : Math.max(1.2, (freqHz / 120) * 5.2);
  const amp = freqHz <= 0 ? 0 : 28;
  return (
    <div className="riso-card bg-white dark:bg-[#0d1b2c] p-4 flex flex-col gap-2">
      <div className="flex items-center justify-between text-xs font-mono-num">
        <span className="font-bold text-[#0078BF] dark:text-sky-300">{label}</span>
        <span className={`font-bold ${faulted ? 'text-rose-600 dark:text-rose-400' : 'text-[#00875A] dark:text-emerald-400'}`} dir="ltr">
          {freqHz} Hz · U/V/W (120°)
        </span>
      </div>
      <div dir="ltr">
        <svg viewBox="0 0 300 88" className="w-full bg-slate-950 border border-[#0078BF]/40">
          <line x1="10" y1="44" x2="290" y2="44" stroke="#334155" strokeDasharray="3 3" />
          <path d={sinePath(cycles, amp, 0)} fill="none" stroke={faulted ? '#f87171' : '#38bdf8'} strokeWidth="2" />
          <path d={sinePath(cycles, amp, 120)} fill="none" stroke={faulted ? '#fb923c' : '#fde047'} strokeWidth="2" opacity="0.85" />
          <path d={sinePath(cycles, amp, 240)} fill="none" stroke={faulted ? '#f43f5e' : '#34d399'} strokeWidth="2" opacity="0.85" />
        </svg>
      </div>
    </div>
  );
};

export const DishwasherScopes: React.FC<{ params: DishSimParams; sim: ReturnType<typeof computeDishSim>; lang: Lang }> = ({ params, sim, lang }) => {
  const turbX = 18 + (params.soilLevelPct / 100) * 260;
  const turbY = 14 + ((4.2 - sim.turbidityV) / 3.6) * 62;
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="riso-card bg-white dark:bg-[#0d1b2c] p-4 flex flex-col gap-2">
        <div className="flex justify-between text-xs font-mono-num">
          <span className="font-bold text-[#0078BF] dark:text-sky-300">{tr(lang, 'Capteur optique de turbidité', 'حسّاس العكارة الضوئي', 'Optical turbidity sensor')}</span>
          <span className="font-bold text-[#00875A] dark:text-emerald-400" dir="ltr">{sim.turbidityV.toFixed(2)} V</span>
        </div>
        <div dir="ltr">
          <svg viewBox="0 0 300 88" className="w-full bg-slate-950 border border-[#0078BF]/40">
            <line x1="18" y1="14" x2="278" y2="76" stroke="#38bdf8" strokeWidth="2.2" />
            <circle cx={turbX} cy={turbY} r="5" fill={params.fault === 'turbidity' ? '#ef4444' : '#fde047'} />
            <text x="18" y="85" fontSize="8" fill="#94a3b8" fontFamily="monospace">Claire 4.2V</text>
            <text x="230" y="85" fontSize="8" fill="#94a3b8" fontFamily="monospace">Sale 0.6V</text>
          </svg>
        </div>
      </div>
      <div className="riso-card bg-white dark:bg-[#0d1b2c] p-4 flex flex-col gap-2">
        <div className="flex justify-between text-xs font-mono-num">
          <span className="font-bold text-[#0078BF] dark:text-sky-300">{tr(lang, 'Puissance instantanée (230 V~)', 'القدرة اللحظية', 'Instantaneous power')}</span>
          <span className="font-bold text-[#00875A] dark:text-emerald-400" dir="ltr">{sim.totalPowerW} W · {sim.mainsCurrentA.toFixed(2)} A</span>
        </div>
        <div dir="ltr">
          <svg viewBox="0 0 300 88" className="w-full bg-slate-950 border border-[#0078BF]/40">
            <path d={sinePath(2.5, Math.min(34, 4 + (sim.mainsCurrentA / 9) * 30), 0)} fill="none" stroke={sim.heaterOn ? '#fb923c' : '#86efac'} strokeWidth="2.4" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export const FridgeScopes: React.FC<{ params: FridgeSimParams; sim: ReturnType<typeof computeFridgeSim>; lang: Lang }> = ({ params, sim, lang }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    <ThreePhaseScope
      freqHz={sim.freqHz}
      label={tr(lang, 'Onduleur BLDC triphasé (IPM)', 'موجات العاكس ثلاثي الأطوار', '3-phase BLDC SPWM output')}
      faulted={params.fault === 'ipm-fault' || params.fault === 'compressor-lock'}
    />
    <div className="riso-card bg-white dark:bg-[#0d1b2c] p-4 flex flex-col gap-2">
      <div className="flex justify-between text-xs font-mono-num">
        <span className="font-bold text-[#0078BF] dark:text-sky-300">{tr(lang, 'Équilibre thermique', 'التوازن الحراري', 'Thermal balance')}</span>
        <span className="font-bold text-[#00875A] dark:text-emerald-400" dir="ltr">
          {params.freezerTempC.toFixed(1)}° / +{params.fridgeTempC.toFixed(1)}° / +{sim.condenserTempC}°
        </span>
      </div>
      <div dir="ltr">
        <svg viewBox="0 0 300 88" className="w-full bg-slate-950 border border-[#0078BF]/40">
          <rect x="28" y={50 - Math.max(-25, params.freezerTempC)} width="52" height="30" fill="#38bdf8" />
          <rect x="124" y={56 - params.fridgeTempC * 2} width="52" height="24" fill="#34d399" />
          <rect x="220" y={80 - sim.condenserTempC} width="52" height={sim.condenserTempC} fill="#fb923c" />
          <text x="54" y="84" textAnchor="middle" fontSize="8" fill="#cbd5e1" fontFamily="monospace">FREEZER</text>
          <text x="150" y="84" textAnchor="middle" fontSize="8" fill="#cbd5e1" fontFamily="monospace">FRIDGE</text>
          <text x="246" y="84" textAnchor="middle" fontSize="8" fill="#cbd5e1" fontFamily="monospace">COND</text>
        </svg>
      </div>
    </div>
  </div>
);

export const MicrowaveScopes: React.FC<{ params: MicroSimParams; sim: ReturnType<typeof computeMicroSim>; lang: Lang }> = ({ params, sim, lang }) => {
  const hvPath = (() => {
    const pts: string[] = [];
    for (let i = 0; i <= 140; i += 1) {
      const t = i / 140;
      const x = 10 + t * 280;
      const v = sim.hvOn ? -1 + Math.sin(t * 4 * Math.PI * 2) : 0;
      const y = 26 - v * 22;
      pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  })();

  const dutyEndX = 20 + (sim.dutyPct / 100) * 260;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="riso-card bg-white dark:bg-[#0d1b2c] p-4 flex flex-col gap-2">
        <div className="flex justify-between text-xs font-mono-num">
          <span className="font-bold text-[#0078BF] dark:text-sky-300">{tr(lang, 'Cathode doubleur HT (−4 kV)', 'مضاعف الجهد العالي (−4 kV)', 'HV doubler cathode (−4 kV)')}</span>
          <span className="font-bold text-rose-500" dir="ltr">{sim.hvOn ? '−4000 Vpk' : '0 V'}</span>
        </div>
        <div dir="ltr">
          <svg viewBox="0 0 300 88" className="w-full bg-slate-950 border border-[#0078BF]/40">
            <line x1="10" y1="26" x2="290" y2="26" stroke="#475569" strokeDasharray="3 3" />
            <path d={hvPath} fill="none" stroke={sim.hvOn ? '#fb923c' : '#64748b'} strokeWidth="2.4" />
            <text x="14" y="14" fontSize="8" fill="#94a3b8" fontFamily="monospace">0 V</text>
            <text x="14" y="80" fontSize="8" fill="#f87171" fontFamily="monospace">−4000 V</text>
          </svg>
        </div>
      </div>
      <div className="riso-card bg-white dark:bg-[#0d1b2c] p-4 flex flex-col gap-2">
        <div className="flex justify-between text-xs font-mono-num">
          <span className="font-bold text-[#0078BF] dark:text-sky-300">{tr(lang, 'Découpage puissance (rapport cyclique)', 'تعديل القدرة بالنبضات', 'Power duty-cycle envelope')}</span>
          <span className="font-bold text-[#00875A] dark:text-emerald-400" dir="ltr">{sim.dutyPct}% · {params.mode.toUpperCase()}</span>
        </div>
        <div dir="ltr">
          <svg viewBox="0 0 300 88" className="w-full bg-slate-950 border border-[#0078BF]/40">
            <path d={`M20,70 L20,${sim.dutyPct > 0 ? 22 : 70} L${dutyEndX},${sim.dutyPct > 0 ? 22 : 70} L${dutyEndX},70 L280,70`} fill="none" stroke="#fde047" strokeWidth="2.8" />
            <text x="20" y="84" fontSize="8" fill="#94a3b8" fontFamily="monospace">0 s</text>
            <text x="260" y="84" fontSize="8" fill="#94a3b8" fontFamily="monospace">4 s</text>
          </svg>
        </div>
      </div>
    </div>
  );
};

export const AcScopes: React.FC<{ params: AcSimParams; sim: ReturnType<typeof computeAcSim>; lang: Lang }> = ({ params, sim, lang }) => {
  const exvH = Math.round((sim.exvSteps / 500) * 60);
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <ThreePhaseScope
        freqHz={sim.compFreqHz}
        label={tr(lang, 'Compresseur BLDC Inverter (R32)', 'ضاغط المكيّف BLDC إنفرتر', 'AC BLDC Inverter output')}
        faulted={params.fault === 'ipm-overcurrent' || params.fault === 'outdoor-fan'}
      />
      <div className="riso-card bg-white dark:bg-[#0d1b2c] p-4 flex flex-col gap-2">
        <div className="flex justify-between text-xs font-mono-num">
          <span className="font-bold text-[#0078BF] dark:text-sky-300">{tr(lang, 'Ouverture EXV & ΔT pièce', 'فتحة صمّام EXV وفرق الحرارة', 'EXV steps & room ΔT')}</span>
          <span className="font-bold text-[#00875A] dark:text-emerald-400" dir="ltr">{sim.exvSteps} pas · ΔT {sim.deltaT.toFixed(1)}°C</span>
        </div>
        <div dir="ltr">
          <svg viewBox="0 0 300 88" className="w-full bg-slate-950 border border-[#0078BF]/40">
            <rect x="44" y={74 - exvH} width="64" height={exvH} fill="#a78bfa" />
            <rect x="172" y={74 - Math.min(60, Math.abs(sim.compFreqHz) * 0.5)} width="64" height={Math.min(60, Math.abs(sim.compFreqHz) * 0.5)} fill={sim.fourWayOn ? '#fb923c' : '#38bdf8'} />
            <text x="76" y="85" textAnchor="middle" fontSize="8" fill="#cbd5e1" fontFamily="monospace">EXV</text>
            <text x="204" y="85" textAnchor="middle" fontSize="8" fill="#cbd5e1" fontFamily="monospace">COMP Hz</text>
          </svg>
        </div>
      </div>
    </div>
  );
};

export const WeldingScopes: React.FC<{ params: WeldSimParams; sim: ReturnType<typeof computeWeldSim>; lang: Lang }> = ({ params, sim, lang }) => {
  // 40 kHz PWM square wave scaled by live pwmDutyPct
  const pwmPath = (() => {
    const pts: string[] = [];
    const cycles = 5;
    const w = 280 / cycles;
    const hi = sim.pwmDutyPct > 0 ? Math.max(4, (sim.pwmDutyPct / 100) * w) : 0;
    for (let i = 0; i < cycles; i += 1) {
      const x0 = 10 + i * w;
      if (hi <= 0) {
        pts.push(`${i === 0 ? 'M' : 'L'}${x0.toFixed(1)},68 L${(x0 + w).toFixed(1)},68`);
      } else {
        pts.push(`${i === 0 ? 'M' : 'L'}${x0.toFixed(1)},68 L${x0.toFixed(1)},20 L${(x0 + hi).toFixed(1)},20 L${(x0 + hi).toFixed(1)},68 L${(x0 + w).toFixed(1)},68`);
      }
    }
    return pts.join(' ');
  })();

  const dotX = 24 + (sim.actualCurrentA / 170) * 246;
  const dotY = 74 - (sim.arcVoltageV / 70) * 58;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="riso-card bg-white dark:bg-[#0d1b2c] p-4 flex flex-col gap-2">
        <div className="flex justify-between text-xs font-mono-num">
          <span className="font-bold text-[#0078BF] dark:text-sky-300">{tr(lang, 'Signal PWM grille IGBT (40 kHz)', 'إشارة PWM لبوابة IGBT', 'IGBT gate PWM (40 kHz)')}</span>
          <span className={`font-bold ${sim.thermalTripped || params.fault === 'igbt-short' ? 'text-rose-500' : 'text-[#00875A] dark:text-emerald-400'}`} dir="ltr">
            {sim.pwmDutyPct}% · 40 kHz
          </span>
        </div>
        <div dir="ltr">
          <svg viewBox="0 0 300 88" className="w-full bg-slate-950 border border-[#0078BF]/40">
            <line x1="10" y1="68" x2="290" y2="68" stroke="#334155" strokeDasharray="3 3" />
            <path d={pwmPath} fill="none" stroke={sim.arcActive ? '#facc15' : '#38bdf8'} strokeWidth="2.3" />
            <text x="14" y="13" fontSize="8" fill="#94a3b8" fontFamily="monospace">+15 V</text>
            <text x="14" y="81" fontSize="8" fill="#94a3b8" fontFamily="monospace">0 V</text>
          </svg>
        </div>
      </div>

      <div className="riso-card bg-white dark:bg-[#0d1b2c] p-4 flex flex-col gap-2">
        <div className="flex justify-between text-xs font-mono-num">
          <span className="font-bold text-[#0078BF] dark:text-sky-300">{tr(lang, 'Caractéristique arc V / I (CC)', 'منحنى القوس الكهربائي V / I', 'Arc V/I characteristic (CC)')}</span>
          <span className="font-bold text-amber-500" dir="ltr">
            {sim.arcVoltageV} V · {sim.actualCurrentA} A
          </span>
        </div>
        <div dir="ltr">
          <svg viewBox="0 0 300 88" className="w-full bg-slate-950 border border-[#0078BF]/40">
            <line x1="24" y1="14" x2="24" y2="74" stroke="#475569" strokeWidth="1" />
            <line x1="24" y1="74" x2="282" y2="74" stroke="#475569" strokeWidth="1" />
            <path d="M24,20 L210,20 Q232,20 232,74" fill="none" stroke="#38bdf8" strokeWidth="1.6" strokeDasharray="4 4" opacity="0.5" />
            <circle cx={dotX} cy={dotY} r="5.5" fill={sim.isStuck ? '#f43f5e' : sim.arcActive ? '#fbbf24' : '#34d399'} />
            <text x="28" y="21" fontSize="7.5" fill="#94a3b8" fontFamily="monospace">OCV 65V</text>
            <text x="234" y="83" fontSize="7.5" fill="#94a3b8" fontFamily="monospace">160 A</text>
          </svg>
        </div>
      </div>
    </div>
  );
};

export const UpsScopes: React.FC<{ params: UpsSimParams; sim: ReturnType<typeof computeUpsSim>; lang: Lang }> = ({ params, sim, lang }) => {
  const outPath = (() => {
    if (!sim.outputAlive) return 'M10,44 L290,44';
    if (sim.waveform === 'sine') {
      const amp = Math.min(34, (sim.vOut / 250) * 32);
      return sinePath(3, amp, 0, 44, 280);
    }
    // Modified (stepped) sine wave typical of Line-Interactive PC UPS
    const pts: string[] = [];
    const cycles = 3;
    const w = 280 / cycles;
    for (let i = 0; i < cycles; i += 1) {
      const x = 10 + i * w;
      pts.push(
        `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},44 L${(x + w * 0.1).toFixed(1)},44 L${(x + w * 0.1).toFixed(1)},16 L${(x + w * 0.4).toFixed(1)},16 L${(x + w * 0.4).toFixed(1)},44 L${(x + w * 0.6).toFixed(1)},44 L${(x + w * 0.6).toFixed(1)},72 L${(x + w * 0.9).toFixed(1)},72 L${(x + w * 0.9).toFixed(1)},44 L${(x + w).toFixed(1)},44`
      );
    }
    return pts.join(' ');
  })();

  const batH = Math.max(4, Math.min(58, ((sim.batteryVoltV - 8) / 7) * 58));

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="riso-card bg-white dark:bg-[#0d1b2c] p-4 flex flex-col gap-2">
        <div className="flex justify-between text-xs font-mono-num">
          <span className="font-bold text-[#0078BF] dark:text-sky-300">
            {tr(lang, 'Forme d’onde de sortie PC', 'شكل موجة الخرج للحاسوب', 'UPS output waveform')}
          </span>
          <span className={`font-bold ${sim.onBattery ? 'text-amber-500' : 'text-[#00875A] dark:text-emerald-400'}`} dir="ltr">
            {sim.waveform === 'mod-sine' ? 'MOD-SINE 50 Hz' : sim.waveform === 'sine' ? 'SINE 50 Hz' : 'OFF'} · {sim.vOut} V~
          </span>
        </div>
        <div dir="ltr">
          <svg viewBox="0 0 300 88" className="w-full bg-slate-950 border border-[#0078BF]/40">
            <line x1="10" y1="44" x2="290" y2="44" stroke="#334155" strokeDasharray="3 3" />
            <path d={outPath} fill="none" stroke={sim.onBattery ? '#fbbf24' : sim.outputAlive ? '#34d399' : '#f43f5e'} strokeWidth="2.4" />
            <text x="14" y="13" fontSize="8" fill="#94a3b8" fontFamily="monospace">+325 Vpk</text>
            <text x="14" y="83" fontSize="8" fill="#94a3b8" fontFamily="monospace">−325 Vpk · {sim.transferMs} ms</text>
          </svg>
        </div>
      </div>

      <div className="riso-card bg-white dark:bg-[#0d1b2c] p-4 flex flex-col gap-2">
        <div className="flex justify-between text-xs font-mono-num">
          <span className="font-bold text-[#0078BF] dark:text-sky-300">{tr(lang, 'Tension batterie AGM & charge PC', 'جهد البطارية ونسبة الحمل', 'AGM battery & load')}</span>
          <span className="font-bold text-[#00875A] dark:text-emerald-400" dir="ltr">
            {sim.batteryVoltV} V · {sim.loadPct}% ({sim.runtimeMin} min)
          </span>
        </div>
        <div dir="ltr">
          <svg viewBox="0 0 300 88" className="w-full bg-slate-950 border border-[#0078BF]/40">
            <rect x="44" y={74 - batH} width="64" height={batH} fill={params.fault === 'battery-dead' ? '#f43f5e' : sim.onBattery ? '#fbbf24' : '#38bdf8'} />
            <rect x="172" y={74 - Math.min(58, (sim.loadPct / 120) * 58)} width="64" height={Math.min(58, (sim.loadPct / 120) * 58)} fill={sim.isOverload ? '#f43f5e' : '#34d399'} />
            <text x="76" y="85" textAnchor="middle" fontSize="8" fill="#cbd5e1" fontFamily="monospace">BAT {sim.batteryVoltV}V</text>
            <text x="204" y="85" textAnchor="middle" fontSize="8" fill="#cbd5e1" fontFamily="monospace">LOAD {sim.loadPct}%</text>
          </svg>
        </div>
      </div>
    </div>
  );
};

export const InductionScopes: React.FC<{ params: IndSimParams; sim: ReturnType<typeof computeIndSim>; lang: Lang }> = ({ params, sim, lang }) => {
  const cycles = sim.heating ? Math.max(2, (sim.freqKhz / 20) * 3.8) : 0;
  const amp = sim.heating ? Math.min(32, 10 + (params.powerPct / 100) * 22) : 0;
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="riso-card bg-white dark:bg-[#0d1b2c] p-4 flex flex-col gap-2">
        <div className="flex justify-between text-xs font-mono-num">
          <span className="font-bold text-[#0078BF] dark:text-sky-300">{tr(lang, 'Résonance LC / tension IGBT', 'موجة الرنين LC / جهد IGBT', 'LC resonance / IGBT Vce')}</span>
          <span className="font-bold text-amber-500" dir="ltr">{sim.heating ? `${sim.freqKhz} kHz · ${sim.igbtPeakV} Vpk` : 'OFF'}</span>
        </div>
        <div dir="ltr">
          <svg viewBox="0 0 300 88" className="w-full bg-slate-950 border border-[#0078BF]/40">
            <line x1="10" y1="68" x2="290" y2="68" stroke="#334155" strokeDasharray="3 3" />
            <path d={sinePath(cycles, amp, 0, 44, 280)} fill="none" stroke={params.fault === 'mkp-open' ? '#f43f5e' : '#fb923c'} strokeWidth="2.3" />
          </svg>
        </div>
      </div>
      <div className="riso-card bg-white dark:bg-[#0d1b2c] p-4 flex flex-col gap-2">
        <div className="flex justify-between text-xs font-mono-num">
          <span className="font-bold text-[#0078BF] dark:text-sky-300">{tr(lang, 'Puissance & sonde vitre NTC', 'القدرة وحرارة الزجاج', 'Power & glass NTC')}</span>
          <span className="font-bold text-[#00875A] dark:text-emerald-400" dir="ltr">{sim.rawPowerW} W · {Math.round(params.glassTempC)} °C</span>
        </div>
        <div dir="ltr">
          <svg viewBox="0 0 300 88" className="w-full bg-slate-950 border border-[#0078BF]/40">
            <rect x="44" y={74 - Math.min(58, (sim.rawPowerW / 2100) * 58)} width="68" height={Math.min(58, (sim.rawPowerW / 2100) * 58)} fill="#fb923c" />
            <rect x="174" y={74 - Math.min(58, (params.glassTempC / 240) * 58)} width="68" height={Math.min(58, (params.glassTempC / 240) * 58)} fill={params.fault === 'ntc-glass' ? '#f43f5e' : '#38bdf8'} />
            <text x="78" y="85" textAnchor="middle" fontSize="8" fill="#cbd5e1" fontFamily="monospace">{sim.rawPowerW} W</text>
            <text x="208" y="85" textAnchor="middle" fontSize="8" fill="#cbd5e1" fontFamily="monospace">{Math.round(params.glassTempC)} °C</text>
          </svg>
        </div>
      </div>
    </div>
  );
};

export const BmsScopes: React.FC<{ params: BmsSimParams; sim: ReturnType<typeof computeBmsSim>; lang: Lang }> = ({ params, sim, lang }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    <div className="riso-card bg-white dark:bg-[#0d1b2c] p-4 flex flex-col gap-2">
      <div className="flex justify-between text-xs font-mono-num">
        <span className="font-bold text-[#0078BF] dark:text-sky-300">{tr(lang, 'Tension individuelle B1–B4', 'جهد كل خلية B1–B4', 'Per-cell voltage B1–B4')}</span>
        <span className="font-bold text-[#00875A] dark:text-emerald-400" dir="ltr">Δ{sim.deltaMv} mV</span>
      </div>
      <div dir="ltr">
        <svg viewBox="0 0 300 88" className="w-full bg-slate-950 border border-[#0078BF]/40">
          <line x1="12" y1="18" x2="288" y2="18" stroke="#f43f5e" strokeDasharray="3 3" opacity="0.6" />
          <line x1="12" y1="62" x2="288" y2="62" stroke="#fbbf24" strokeDasharray="3 3" opacity="0.5" />
          {sim.cells.map((v, i) => {
            const h = Math.max(8, Math.min(60, ((v - 2.4) / 2.0) * 58));
            const bad = v >= 4.25 || v <= 2.75;
            return (
              <g key={i}>
                <rect x={28 + i * 66} y={74 - h} width="44" height={h} fill={bad ? '#f43f5e' : sim.balancing && i === 2 ? '#fbbf24' : '#38bdf8'} />
                <text x={50 + i * 66} y="85" textAnchor="middle" fontSize="8" fill="#cbd5e1" fontFamily="monospace">B{i + 1} {v}V</text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
    <div className="riso-card bg-white dark:bg-[#0d1b2c] p-4 flex flex-col gap-2">
      <div className="flex justify-between text-xs font-mono-num">
        <span className="font-bold text-[#0078BF] dark:text-sky-300">{tr(lang, 'Courant pack & température NTC', 'تيار الحزمة وحرارة NTC', 'Pack current & NTC temp')}</span>
        <span className="font-bold text-sky-400" dir="ltr">{sim.currentA} A · {Math.round(params.cellTempC)} °C</span>
      </div>
      <div dir="ltr">
        <svg viewBox="0 0 300 88" className="w-full bg-slate-950 border border-[#0078BF]/40">
          <rect x="44" y={74 - Math.min(58, (Math.abs(sim.currentA) / 8) * 58)} width="68" height={Math.min(58, (Math.abs(sim.currentA) / 8) * 58)} fill={sim.currentA < 0 ? '#fbbf24' : '#34d399'} />
          <rect x="174" y={74 - Math.min(58, (params.cellTempC / 70) * 58)} width="68" height={Math.min(58, (params.cellTempC / 70) * 58)} fill={sim.otpTrip ? '#f43f5e' : '#38bdf8'} />
          <text x="78" y="85" textAnchor="middle" fontSize="8" fill="#cbd5e1" fontFamily="monospace">{sim.currentA} A</text>
          <text x="208" y="85" textAnchor="middle" fontSize="8" fill="#cbd5e1" fontFamily="monospace">{Math.round(params.cellTempC)} °C</text>
        </svg>
      </div>
    </div>
  </div>
);

export const BoilerScopes: React.FC<{ params: BoilerSimParams; sim: ReturnType<typeof computeBoilerSim>; lang: Lang }> = ({ params, sim, lang }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    <div className="riso-card bg-white dark:bg-[#0d1b2c] p-4 flex flex-col gap-2">
      <div className="flex justify-between text-xs font-mono-num">
        <span className="font-bold text-[#0078BF] dark:text-sky-300">{tr(lang, 'Courant d’ionisation flamme (µA)', 'تيار تأيّن اللهب (µA)', 'Flame ionization (µA)')}</span>
        <span className={`font-bold ${params.fault === 'no-flame' ? 'text-rose-500' : 'text-sky-400'}`} dir="ltr">{sim.flameIonUa} µA</span>
      </div>
      <div dir="ltr">
        <svg viewBox="0 0 300 88" className="w-full bg-slate-950 border border-[#0078BF]/40">
          <line x1="10" y1="64" x2="290" y2="64" stroke="#334155" strokeDasharray="3 3" />
          <path
            d={sim.burnerOn ? sinePath(5, 5, 0, 64 - Math.min(46, sim.flameIonUa * 4.5), 280) : 'M10,72 L290,72'}
            fill="none"
            stroke={sim.burnerOn ? '#38bdf8' : '#f43f5e'}
            strokeWidth="2.4"
          />
          <text x="14" y="14" fontSize="8" fill="#94a3b8" fontFamily="monospace">Seuil min 2 µA</text>
        </svg>
      </div>
    </div>
    <div className="riso-card bg-white dark:bg-[#0d1b2c] p-4 flex flex-col gap-2">
      <div className="flex justify-between text-xs font-mono-num">
        <span className="font-bold text-[#0078BF] dark:text-sky-300">{tr(lang, 'Température départ & pression eau', 'حرارة الماء والضغط', 'Flow temp & loop pressure')}</span>
        <span className="font-bold text-[#00875A] dark:text-emerald-400" dir="ltr">{Math.round(params.flowTempC)} °C · {params.pressureBar.toFixed(1)} bar</span>
      </div>
      <div dir="ltr">
        <svg viewBox="0 0 300 88" className="w-full bg-slate-950 border border-[#0078BF]/40">
          <rect x="44" y={74 - Math.min(58, (params.flowTempC / 100) * 58)} width="68" height={Math.min(58, (params.flowTempC / 100) * 58)} fill={sim.overheat ? '#f43f5e' : '#fb923c'} />
          <rect x="174" y={74 - Math.min(58, (params.pressureBar / 3.0) * 58)} width="68" height={Math.min(58, (params.pressureBar / 3.0) * 58)} fill={!sim.pressureOk ? '#f43f5e' : '#34d399'} />
          <text x="78" y="85" textAnchor="middle" fontSize="8" fill="#cbd5e1" fontFamily="monospace">{Math.round(params.flowTempC)} °C</text>
          <text x="208" y="85" textAnchor="middle" fontSize="8" fill="#cbd5e1" fontFamily="monospace">{params.pressureBar.toFixed(1)} bar</text>
        </svg>
      </div>
    </div>
  </div>
);


