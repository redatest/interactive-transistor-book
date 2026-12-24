import React, { useEffect, useRef, useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { Lang, tr } from '../types';
import { WASH_SUBSYSTEMS, WashFaultId, WashSimParams, WashSimState, WashSubsystemId } from '../data/realMachines';
import { CadBadge, CadReticle, CadStudioDefs, CadViewportFrame } from './CadStudioDefs';

interface Props {
  params: WashSimParams;
  sim: WashSimState;
  lang: Lang;
  selectedSub: WashSubsystemId;
  onSelectSub: (id: WashSubsystemId) => void;
}

const LAUNDRY_ITEMS = [
  { baseAngle: 0, fill: '#476b8c', shade: '#334e68', scale: 1.0 },
  { baseAngle: 52, fill: '#cbd5e1', shade: '#94a3b8', scale: 0.92 },
  { baseAngle: 108, fill: '#8c5358', shade: '#68393e', scale: 1.05 },
  { baseAngle: 162, fill: '#5d7a6c', shade: '#3f594c', scale: 0.88 },
  { baseAngle: 215, fill: '#8b9eb2', shade: '#64778c', scale: 0.96 },
  { baseAngle: 274, fill: '#e2e8f0', shade: '#b5c1cf', scale: 0.9 },
  { baseAngle: 320, fill: '#6d6875', shade: '#4e4a56', scale: 0.84 },
];

export const WashingMachineCutaway: React.FC<Props> = ({
  params,
  sim,
  lang,
  selectedSub,
  onSelectSub,
}) => {
  const [drumDeg, setDrumDeg] = useState(0);
  const [pumpDeg, setPumpDeg] = useState(0);
  const [wavePhase, setWavePhase] = useState(0);
  const lastRef = useRef<number | null>(null);
  const rpmRef = useRef(sim.actualRpm);
  const dirRef = useRef(sim.motorDir);
  const pumpRef = useRef(sim.drainPumpOn && !sim.pumpJammed);

  rpmRef.current = sim.actualRpm;
  dirRef.current = sim.motorDir;
  pumpRef.current = sim.drainPumpOn && !sim.pumpJammed;

  useEffect(() => {
    let raf = 0;
    const tick = (now: number) => {
      const prev = lastRef.current ?? now;
      const dt = Math.min(0.05, (now - prev) / 1000);
      lastRef.current = now;

      const rpm = rpmRef.current;
      const dir = dirRef.current === 'ccw' ? -1 : dirRef.current === 'cw' ? 1 : 0;
      const visualDegPerSec = dir === 0 ? 0 : Math.min(760, 42 + (rpm / 1400) * 720) * dir;
      if (visualDegPerSec !== 0) {
        setDrumDeg((d) => (d + visualDegPerSec * dt) % 360000);
      }
      if (pumpRef.current) {
        setPumpDeg((d) => (d + 460 * dt) % 360000);
      }
      setWavePhase((w) => (w + dt * 3.1) % (Math.PI * 2));
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const p = 'wm';
  const cx = 212;
  const cy = 224;
  const tubR = 110;
  const drumR = 92;

  const clampedWater = Math.max(0, Math.min(100, params.waterLevelPct));
  const waterY = cy + drumR - (clampedWater / 100) * (drumR * 1.48);
  const waveAmp = sim.actualRpm > 0 ? 4.8 : 1.8;
  const wavePath = (() => {
    const x0 = cx - tubR;
    const x1 = cx + tubR;
    const pts: string[] = [];
    for (let i = 0; i <= 20; i += 1) {
      const x = x0 + (i / 20) * (x1 - x0);
      const y = waterY + Math.sin(wavePhase + i * 0.58) * waveAmp;
      pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return `${pts.join(' ')} L${x1},${cy + tubR + 10} L${x0},${cy + tubR + 10} Z`;
  })();
  const waveLine = (() => {
    const x0 = cx - drumR;
    const x1 = cx + drumR;
    const pts: string[] = [];
    for (let i = 0; i <= 20; i += 1) {
      const x = x0 + (i / 20) * (x1 - x0);
      const y = waterY + Math.sin(wavePhase + i * 0.58) * waveAmp;
      pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  })();

  const vibAmp = params.fault === 'triac-short' ? 2.8 : sim.actualRpm > 900 ? 1.15 : 0;
  const vibX = vibAmp ? Math.sin(wavePhase * 11) * vibAmp : 0;
  const vibY = vibAmp ? Math.cos(wavePhase * 13) * vibAmp * 0.65 : 0;

  const spinPin = Math.max(0, Math.min(1, (sim.actualRpm - 180) / 550));
  const visibleCount = Math.max(2, Math.min(LAUNDRY_ITEMS.length, Math.round((params.loadKg / 9) * LAUNDRY_ITEMS.length)));

  const fault: WashFaultId = params.fault;
  const motorPulseDeg = (drumDeg * 2.1) % 360;
  const displayMain = sim.errorCode ? sim.errorCode : `${Math.round(params.waterTempC)}°C`;

  // Coiled spring helper path
  const springPath = (x1: number, y1: number, x2: number, y2: number, coils = 6) => {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    let d = `M${x1},${y1}`;
    for (let i = 1; i <= coils; i += 1) {
      const t1 = (i - 0.5) / coils;
      const t2 = i / coils;
      const side = i % 2 === 0 ? 4.2 : -4.2;
      d += ` L${(x1 + dx * t1 + nx * side).toFixed(1)},${(y1 + dy * t1 + ny * side).toFixed(1)}`;
      d += ` L${(x1 + dx * t2).toFixed(1)},${(y1 + dy * t2).toFixed(1)}`;
    }
    return d;
  };

  const badgeTone = sim.errorCode ? 'fault' : sim.doorLocked ? 'ok' : 'live';
  const badgeText = sim.errorCode
    ? sim.errorCode
    : sim.doorLocked
    ? tr(lang, 'Porte verrouillée', 'الباب مقفل', 'Door locked')
    : tr(lang, 'Porte déverrouillée', 'الباب مفتوح', 'Door unlocked');

  const activeSubMeta = WASH_SUBSYSTEMS.find((s) => s.id === selectedSub) ?? WASH_SUBSYSTEMS[0];
  const activeSubLive: Record<WashSubsystemId, string> = {
    drum: `${Math.round(sim.actualRpm)} rpm · ${sim.motorDir.toUpperCase()}`,
    pcb: `${sim.totalPowerW} W · ${sim.mainsCurrentA.toFixed(2)} A`,
    valve: sim.inletValveOn ? 'ON · 230 V~' : fault === 'inlet-valve' ? 'E01 · BLOQUÉE' : 'OFF',
    pressostat: `${(sim.pressostatHz / 1000).toFixed(2)} kHz · ${Math.round(params.waterLevelPct)}%`,
    door: fault === 'door-lock' ? 'E05 · PTC HS' : sim.doorLocked ? 'VERROUILLÉ' : 'OUVERT',
    heater: fault === 'heater-open' ? 'E03 · ∞ Ω' : sim.heaterOn ? `2000 W · ${Math.round(params.waterTempC)}°C` : `NTC ${sim.ntcKOhm.toFixed(1)} kΩ`,
    pump: sim.pumpJammed ? 'E02 · BLOQUÉE' : sim.drainPumpOn ? '30 W · ON' : 'OFF',
    motor: fault === 'triac-short' ? 'E07 · α=0°' : fault === 'tacho-open' ? 'E06 · 0 Hz' : `α=${Math.round(sim.triacAngleDeg)}° · ${sim.tachoHz.toFixed(0)} Hz`,
  };
  const activeSubFault =
    (selectedSub === 'valve' && fault === 'inlet-valve') ||
    (selectedSub === 'pump' && fault === 'pump-jam') ||
    (selectedSub === 'heater' && (fault === 'heater-open' || fault === 'ntc-drift')) ||
    (selectedSub === 'door' && fault === 'door-lock') ||
    (selectedSub === 'motor' && (fault === 'tacho-open' || fault === 'triac-short'));

  return (
    <CadViewportFrame
      title={tr(lang, 'Coupe studio CAO — cliquez sur un sous-ensemble', 'مقطع هندسي — انقر على أي جزء', 'Studio CAD cutaway — click any assembly')}
      badgeText={badgeText}
      badgeTone={badgeTone}
      footer={
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded border border-slate-300/80 dark:border-slate-700/80 bg-white/75 dark:bg-slate-900/70 text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  activeSubFault
                    ? 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.9)]'
                    : sim.errorCode
                    ? 'bg-amber-400'
                    : params.running
                    ? 'bg-emerald-400'
                    : 'bg-slate-400'
                }`}
              />
              <span dir="ltr" className="font-mono font-bold text-slate-900 dark:text-slate-100 shrink-0">
                {activeSubMeta.code}
              </span>
              <span className="text-slate-700 dark:text-slate-300 font-medium truncate">
                {activeSubMeta.label[lang]}
              </span>
            </div>
            <div dir="ltr" className="flex items-center gap-3 text-[11px] font-mono tabular-nums shrink-0">
              <span className={`font-semibold ${activeSubFault ? 'text-rose-600 dark:text-rose-400' : 'text-sky-700 dark:text-sky-300'}`}>
                {activeSubLive[selectedSub]}
              </span>
              <span className="hidden sm:inline text-slate-500 dark:text-slate-400">
                {activeSubMeta.nominal[lang]}
              </span>
            </div>
          </div>
          {sim.errorCode && (
            <div className="px-3 py-2 rounded border border-rose-400/60 bg-rose-500/10 text-xs font-medium text-rose-800 dark:text-rose-200 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
              <span>{sim.statusLabel[lang]}</span>
            </div>
          )}
        </div>
      }
    >
      <div dir="ltr" className="text-slate-400 dark:text-slate-600">
        <svg
          viewBox="0 0 436 446"
          className="w-full max-w-[470px] mx-auto block select-none"
          role="img"
          aria-label={tr(lang, 'Coupe studio CAO de machine à laver', 'مقطع هندسي لغسالة ملابس', 'Studio CAD washing machine cutaway')}
        >
          <CadStudioDefs idPrefix={p} />

          {/* Subtle studio drafting grid */}
          <rect x="0" y="0" width="436" height="446" fill={`url(#${p}-grid-lg)`} opacity="0.65" />

          {/* Floor ambient contact shadow */}
          <ellipse cx="218" cy="426" rx="176" ry="11" fill={`url(#${p}-floor)`} />

          <g transform={`translate(${vibX.toFixed(2)}, ${vibY.toFixed(2)})`}>
            {/* Leveling rubber feet */}
            <rect x="64" y="408" width="22" height="10" rx="2" fill="#334155" />
            <rect x="350" y="408" width="22" height="10" rx="2" fill="#334155" />
            <rect x="68" y="416" width="14" height="5" rx="2" fill="#0f172a" />
            <rect x="354" y="416" width="14" height="5" rx="2" fill="#0f172a" />

            {/* Subtle 2.5D side bevel panel */}
            <polygon points="384,26 398,38 398,402 384,412" fill={`url(#${p}-cab-side)`} stroke="#94a3b8" strokeWidth="0.9" />

            {/* Main brushed sheet-metal cabinet */}
            <g filter={`url(#${p}-sh-deep)`}>
              <rect x="42" y="20" width="342" height="390" rx="8" fill={`url(#${p}-cab)`} stroke="#94a3b8" strokeWidth="1.2" />
            </g>
            {/* Inner recessed structural cavity */}
            <rect x="52" y="88" width="322" height="312" rx="4" fill="#cbd5e1" fillOpacity="0.45" stroke="#94a3b8" strokeWidth="0.8" />
            {/* Sound-deadening vertical cabinet ribs */}
            <line x1="60" y1="92" x2="60" y2="396" stroke="#94a3b8" strokeWidth="0.6" opacity="0.5" />
            <line x1="366" y1="92" x2="366" y2="396" stroke="#94a3b8" strokeWidth="0.6" opacity="0.5" />

            {/* Top sculpted fascia */}
            <rect x="42" y="20" width="342" height="62" rx="8" fill={`url(#${p}-fascia)`} stroke="#94a3b8" strokeWidth="1" />
            <line x1="43" y1="82" x2="383" y2="82" stroke="#64748b" strokeWidth="1.2" opacity="0.55" />
            {/* Specular chamfer highlight */}
            <line x1="50" y1="21.5" x2="376" y2="21.5" stroke="#ffffff" strokeWidth="1.4" opacity="0.9" />

            {/* Molded detergent drawer + solenoid EV1 */}
            <g className="cursor-pointer" onClick={() => onSelectSub('valve')}>
              <rect x="56" y="30" width="84" height="42" rx="3" fill="#f8fafc" stroke={fault === 'inlet-valve' ? '#f43f5e' : sim.inletValveOn ? '#0284c7' : '#94a3b8'} strokeWidth={fault === 'inlet-valve' || sim.inletValveOn ? '1.5' : '1'} filter={`url(#${p}-sh-part)`} />
              <rect x="64" y="47" width="68" height="12" rx="2" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.7" />
              <line x1="70" y1="53" x2="126" y2="53" stroke={sim.inletValveOn ? '#38bdf8' : '#cbd5e1'} strokeWidth="1.8" strokeLinecap="round" />
              <circle cx="131" cy="39" r="3" fill={fault === 'inlet-valve' ? '#ef4444' : sim.inletValveOn ? '#0ea5e9' : '#94a3b8'} />
              <text x="95" y="41" textAnchor="middle" fontSize="6.6" fontFamily="ui-monospace, monospace" fontWeight="700" fill={fault === 'inlet-valve' ? '#be123c' : '#334155'}>
                {fault === 'inlet-valve' ? 'EV1 · E01' : sim.inletValveOn ? 'EV1 · ON' : `EV1 · ${tr(lang, 'BAC', 'درج', 'TRAY')}`}
              </text>
              {fault === 'inlet-valve' && (
                <rect x="54" y="28" width="88" height="46" rx="4" fill="none" stroke="#f43f5e" strokeWidth="1.6" strokeDasharray="4 3" opacity="0.85" />
              )}
              <CadReticle x={52} y={26} w={92} h={50} active={selectedSub === 'valve'} />
            </g>

            {/* Animated inlet water jet + surface splash droplets */}
            {sim.waterJetOn && (
              <g pointerEvents="none">
                <path
                  d={`M124,74 Q138,112 ${cx - 58},${Math.min(waterY, cy + 8)}`}
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="4.2"
                  strokeDasharray="8 5"
                  strokeLinecap="round"
                  opacity="0.82"
                >
                  <animate attributeName="stroke-dashoffset" from="26" to="0" dur="0.45s" repeatCount="indefinite" />
                </path>
                {[-8, 0, 8].map((dx, i) => (
                  <circle
                    key={dx}
                    cx={cx - 58 + dx + Math.sin(wavePhase * 4 + i) * 3}
                    cy={Math.min(waterY, cy + 8) - 4 - Math.abs(Math.sin(wavePhase * 5 + i)) * 6}
                    r={2.1}
                    fill="#bae6fd"
                    opacity="0.85"
                  />
                ))}
              </g>
            )}

            {/* Embedded OLED control fascia + KiCad PCB accent */}
            <g className="cursor-pointer" onClick={() => onSelectSub('pcb')}>
              <rect x="154" y="29" width="128" height="44" rx="4" fill={`url(#${p}-oled)`} stroke="#475569" strokeWidth="1.2" filter={`url(#${p}-sh-part)`} />
              {/* Subtle inner glass bezel */}
              <rect x="157" y="32" width="122" height="38" rx="2.5" fill="none" stroke="#334155" strokeWidth="0.7" />
              {/* Tiny green PCB strip visible in corner cutout */}
              <rect x="160" y="36" width="10" height="30" rx="1" fill={`url(#${p}-pcb-green)`} stroke="#22c55e" strokeWidth="0.4" opacity="0.9" />
              <circle cx="165" cy="43" r="1.8" fill={params.running ? '#34d399' : '#64748b'} />
              <circle cx="165" cy="51" r="1.8" fill={sim.heaterOn ? '#fb923c' : '#475569'} />
              <circle cx="165" cy="59" r="1.8" fill={sim.errorCode ? '#f43f5e' : '#38bdf8'} />
              <text
                x="208"
                y="57"
                textAnchor="middle"
                fontSize="18"
                fontFamily="ui-monospace, monospace"
                fontWeight="700"
                fill={sim.errorCode ? '#fb7185' : '#6ee7b7'}
              >
                {displayMain}
              </text>
              <text x="256" y="47" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#7dd3fc" fontWeight="700">
                {Math.round(sim.actualRpm)}
              </text>
              <text x="256" y="56" textAnchor="middle" fontSize="6" fontFamily="ui-monospace, monospace" fill="#94a3b8">
                RPM
              </text>
              <rect x="154" y="29" width="128" height="20" rx="4" fill={`url(#${p}-glass)`} pointerEvents="none" />
              <CadReticle x={150} y={25} w={136} h={52} active={selectedSub === 'pcb'} />
            </g>

            {/* Machined brushed-aluminum program dial */}
            <g transform="translate(332, 51)" filter={`url(#${p}-sh-part)`}>
              <circle r="21" fill={`url(#${p}-steel)`} stroke="#64748b" strokeWidth="0.9" />
              <circle r="15.5" fill={`url(#${p}-graphite)`} stroke="#94a3b8" strokeWidth="0.6" />
              <circle r="12.5" fill="none" stroke="#cbd5e1" strokeWidth="0.4" strokeDasharray="1.5 2.5" opacity="0.65" />
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="-12"
                stroke="#38bdf8"
                strokeWidth="2.4"
                strokeLinecap="round"
                transform={`rotate(${(Number(sim.phaseMeta.step) - 1) * 45 - 90})`}
              />
              <circle r="2.2" fill="#e2e8f0" />
            </g>

            {/* Suspension springs (coiled steel) & hydraulic dampers */}
            <g pointerEvents="none">
              <path d={springPath(122, 86, 146, 144, 7)} fill="none" stroke="#64748b" strokeWidth="2.3" strokeLinejoin="round" />
              <path d={springPath(302, 86, 278, 144, 7)} fill="none" stroke="#64748b" strokeWidth="2.3" strokeLinejoin="round" />
              {/* Left damper */}
              <line x1="142" y1="308" x2="112" y2="394" stroke="#475569" strokeWidth="8.5" strokeLinecap="round" />
              <line x1="142" y1="308" x2="124" y2="358" stroke="#cbd5e1" strokeWidth="3.5" strokeLinecap="round" />
              <circle cx="142" cy="308" r="3.5" fill="#1e293b" />
              {/* Right damper */}
              <line x1="282" y1="308" x2="312" y2="394" stroke="#475569" strokeWidth="8.5" strokeLinecap="round" />
              <line x1="282" y1="308" x2="300" y2="358" stroke="#cbd5e1" strokeWidth="3.5" strokeLinecap="round" />
              <circle cx="282" cy="308" r="3.5" fill="#1e293b" />
            </g>

            {/* Counterweight concrete collar (subtle CAD realism behind top/bottom of tub) */}
            <path d={`M${cx - 64},${cy - 102} A116,116 0 0 1 ${cx + 64},${cy - 102}`} fill="none" stroke="#94a3b8" strokeWidth="10" strokeLinecap="round" opacity="0.5" />

            {/* Air-trap hose & cylindrical analog pressostat */}
            <g className="cursor-pointer" onClick={() => onSelectSub('pressostat')}>
              <path
                d="M78,118 L78,242 L106,272"
                fill="none"
                stroke="#94a3b8"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M78,118 L78,242 L106,272"
                fill="none"
                stroke="#e2e8f0"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeDasharray="3 4"
              />
              <circle cx="78" cy="112" r="16" fill={`url(#${p}-steel)`} stroke="#475569" strokeWidth="1.1" filter={`url(#${p}-sh-part)`} />
              <circle cx="78" cy="112" r="11" fill="#f8fafc" stroke="#94a3b8" strokeWidth="0.8" />
              <circle cx="78" cy="112" r="3.4" fill="#0284c7" />
              {/* Subtle air column pressure rise inside clear hose */}
              {clampedWater > 10 && (
                <path
                  d={`M78,${242 - (clampedWater / 100) * 100} L78,242 L106,272`}
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  opacity="0.75"
                />
              )}
              <CadBadge x={78} y={140} label={`${(sim.pressostatHz / 1000).toFixed(1)}kHz`} tone={selectedSub === 'pressostat' ? 'info' : 'neutral'} />
              <CadReticle x={56} y={90} w={44} h={56} active={selectedSub === 'pressostat'} />
            </g>

            {/* Outer polypropylene/stainless tub with flange bolt circle */}
            <g filter={`url(#${p}-sh-soft)`}>
              <circle cx={cx} cy={cy} r={tubR} fill={`url(#${p}-tub-bevel)`} stroke="#475569" strokeWidth="1.5" />
            </g>
            {/* Flange bolts around outer tub rim */}
            {Array.from({ length: 12 }, (_, i) => {
              const a = (i / 12) * Math.PI * 2;
              return (
                <circle
                  key={i}
                  cx={cx + Math.cos(a) * (tubR - 5.5)}
                  cy={cy + Math.sin(a) * (tubR - 5.5)}
                  r="2.1"
                  fill="#475569"
                  stroke="#e2e8f0"
                  strokeWidth="0.5"
                />
              );
            })}
            {/* Dark rubber door bellow gasket */}
            <circle cx={cx} cy={cy} r={drumR + 6} fill="#334155" stroke="#1e293b" strokeWidth="1.2" />

            {/* Inner rotating perforated stainless drum */}
            <g clipPath={`url(#${p}-wm-clip)`}>
              <defs>
                <clipPath id={`${p}-wm-clip`}>
                  <circle cx={cx} cy={cy} r={drumR - 1} />
                </clipPath>
              </defs>
              <circle cx={cx} cy={cy} r={drumR} fill={`url(#${p}-drum-cav)`} />

              <g transform={`translate(${cx}, ${cy}) rotate(${drumDeg.toFixed(1)})`}>
                {/* Perforated back drum wall */}
                <circle r={drumR - 4} fill={`url(#${p}-perf)`} opacity="0.85" />
                <circle r="48" fill="none" stroke="#64748b" strokeWidth="1" opacity="0.55" />
                {/* 3 machined stainless lifter baffles */}
                {[0, 120, 240].map((a) => (
                  <g key={a} transform={`rotate(${a})`}>
                    <path
                      d={`M-9,${-drumR + 2} L9,${-drumR + 2} L5,${-drumR + 22} L-5,${-drumR + 22} Z`}
                      fill={`url(#${p}-steel-h)`}
                      stroke="#475569"
                      strokeWidth="0.7"
                    />
                  </g>
                ))}
                {/* Center spider hub */}
                <circle r="14" fill={`url(#${p}-steel)`} stroke="#475569" strokeWidth="0.9" />
                <circle r="5" fill="#1e293b" />
              </g>

              {/* Soft muted folded fabric shapes (realistic cloth motion) */}
              <g>
                {LAUNDRY_ITEMS.slice(0, visibleCount).map((item, idx) => {
                  const spinRad = ((item.baseAngle + drumDeg) * Math.PI) / 180;
                  const px = cx + Math.cos(spinRad) * (drumR - 20);
                  const py = cy + Math.sin(spinRad) * (drumR - 20);
                  const tumbleAngle = Math.sin(((drumDeg + idx * 55) * Math.PI) / 180) * 0.92 + Math.PI / 2;
                  const tumbleR = 45 + (idx % 3) * 14;
                  const tx = cx + Math.cos(tumbleAngle) * tumbleR;
                  const ty = cy + Math.sin(tumbleAngle) * tumbleR + (params.phase === 'wash' && sim.actualRpm > 0 ? Math.sin(wavePhase * 2 + idx) * 7 : 0);

                  const x = tx * (1 - spinPin) + px * spinPin;
                  const y = ty * (1 - spinPin) + py * spinPin;
                  const rot = (drumDeg * (0.4 + 0.6 * spinPin) + idx * 42) % 360;
                  return (
                    <g key={idx} transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${item.scale})`}>
                      <path
                        d="M-12,-4 Q-6,-10 3,-7 Q12,-6 12,1 Q11,8 2,7 Q-8,9 -12,2 Z"
                        fill={item.fill}
                        stroke={item.shade}
                        strokeWidth="0.8"
                        opacity="0.92"
                      />
                      <path d="M-7,1 Q0,-2 6,2" fill="none" stroke="#ffffff" strokeWidth="0.6" opacity="0.28" />
                    </g>
                  );
                })}
              </g>

              {/* Translucent studio water + meniscus highlight */}
              {clampedWater > 0.5 && (
                <g>
                  <path d={wavePath} fill={`url(#${p}-water)`} />
                  <path d={waveLine} fill="none" stroke="#e0f2fe" strokeWidth="1.2" opacity="0.65" />
                </g>
              )}

              {/* Subtle detergent foam micro-bubbles */}
              {sim.foamLevel > 0.08 &&
                Array.from({ length: 16 }, (_, i) => {
                  const bx = cx - 70 + ((i * 17) % 140);
                  const by = waterY + 2 + Math.sin(wavePhase * 1.4 + i) * 4.5;
                  return (
                    <circle
                      key={i}
                      cx={bx}
                      cy={by}
                      r={1.6 + (i % 3) * 1.1}
                      fill="#f8fafc"
                      opacity={0.38 + sim.foamLevel * 0.42}
                    />
                  );
                })}

              {/* Soft curved glass door reflection */}
              <path
                d={`M${cx - 64},${cy - 54} A76,76 0 0 1 ${cx + 28},${cy - 82} Q${cx - 22},${cy - 40} ${cx - 64},${cy - 54} Z`}
                fill="#ffffff"
                opacity="0.14"
                pointerEvents="none"
              />
            </g>

            {/* Chrome-bezel drum door ring clickable hotspot */}
            <circle
              cx={cx}
              cy={cy}
              r={drumR}
              fill="none"
              stroke={`url(#${p}-steel)`}
              strokeWidth="4.2"
              className="cursor-pointer"
              onClick={() => onSelectSub('drum')}
            />
            <CadReticle x={cx - drumR - 4} y={cy - drumR - 4} w={(drumR + 4) * 2} h={(drumR + 4) * 2} active={selectedSub === 'drum'} />

            {/* PTC door latch module (right of bezel) */}
            <g className="cursor-pointer" onClick={() => onSelectSub('door')}>
              <rect x="322" y="203" width="38" height="42" rx="3" fill={`url(#${p}-graphite)`} stroke="#94a3b8" strokeWidth="1" filter={`url(#${p}-sh-part)`} />
              <rect x="328" y="211" width="12" height="26" rx="2" fill="#e2e8f0" stroke="#64748b" strokeWidth="0.6" />
              <circle
                cx="350"
                cy="218"
                r="4"
                fill={fault === 'door-lock' ? '#ef4444' : sim.doorLocked ? '#10b981' : '#64748b'}
              />
              <CadBadge
                x={341}
                y={257}
                label="PTC"
                tone={fault === 'door-lock' ? 'fault' : sim.doorLocked ? 'active' : 'neutral'}
              />
              <CadReticle x={316} y={197} w={50} h={54} active={selectedSub === 'door'} />
            </g>

            {/* U-shaped tubular immersion heater 2000 W + NTC boss */}
            <g className="cursor-pointer" onClick={() => onSelectSub('heater')}>
              {sim.heaterOn && (
                <>
                  <ellipse cx={cx} cy={cy + tubR - 14} rx="52" ry="15" fill={`url(#${p}-heater-glow)`} />
                  {[-28, 0, 28].map((ox, i) => (
                    <path
                      key={ox}
                      d={`M${cx + ox},${cy + tubR - 22} Q${cx + ox + Math.sin(wavePhase * 1.8 + i) * 4},${cy + tubR - 36} ${cx + ox},${cy + tubR - 50}`}
                      fill="none"
                      stroke="#fb923c"
                      strokeWidth="1.8"
                      strokeDasharray="4 4"
                      strokeLinecap="round"
                      opacity="0.68"
                    />
                  ))}
                </>
              )}
              <rect
                x={cx - 46}
                y={cy + tubR - 19}
                width="92"
                height="9.5"
                rx="4.75"
                fill={fault === 'heater-open' ? '#64748b' : sim.heaterOn ? `url(#${p}-copper-hot)` : `url(#${p}-copper)`}
                stroke={fault === 'heater-open' ? '#f43f5e' : '#475569'}
                strokeWidth="0.9"
                strokeDasharray={fault === 'heater-open' ? '4 2.5' : undefined}
              />
              <circle
                cx={cx + 32}
                cy={cy + tubR - 14}
                r="3.6"
                fill={fault === 'ntc-drift' ? '#ef4444' : '#e2e8f0'}
                stroke={fault === 'ntc-drift' ? '#fecaca' : '#334155'}
                strokeWidth="0.9"
              />
              <CadBadge
                x={cx}
                y={cy + tubR + 4}
                label={
                  fault === 'heater-open'
                    ? 'EH1 OPEN'
                    : fault === 'ntc-drift'
                    ? 'NTC DÉRIVE'
                    : sim.heaterOn
                    ? 'EH1 · 2 kW'
                    : `EH1 · ${Math.round(params.waterTempC)}°C`
                }
                tone={fault === 'heater-open' || fault === 'ntc-drift' ? 'fault' : sim.heaterOn ? 'warn' : 'neutral'}
              />
              <CadReticle x={cx - 52} y={cy + tubR - 25} w={104} h={22} active={selectedSub === 'heater'} />
            </g>

            {/* Drive pulley V-belt connecting drum shaft to motor */}
            <line x1={cx - 22} y1={cy + 20} x2="148" y2="365" stroke="#334155" strokeWidth="3.2" opacity="0.65" />
            <line x1={cx + 22} y1={cy + 20} x2="177" y2="365" stroke="#334155" strokeWidth="3.2" opacity="0.65" />
            {sim.actualRpm > 0 && (
              <>
                <line
                  x1={cx - 22}
                  y1={cy + 20}
                  x2="148"
                  y2="365"
                  stroke="#38bdf8"
                  strokeWidth="1.5"
                  strokeDasharray="6 8"
                  opacity="0.7"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    from={sim.motorDir === 'ccw' ? '0' : '28'}
                    to={sim.motorDir === 'ccw' ? '28' : '0'}
                    dur={sim.actualRpm > 500 ? '0.28s' : '0.85s'}
                    repeatCount="indefinite"
                  />
                </line>
                <line
                  x1={cx + 22}
                  y1={cy + 20}
                  x2="177"
                  y2="365"
                  stroke="#38bdf8"
                  strokeWidth="1.5"
                  strokeDasharray="6 8"
                  opacity="0.7"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    from={sim.motorDir === 'ccw' ? '28' : '0'}
                    to={sim.motorDir === 'ccw' ? '0' : '28'}
                    dur={sim.actualRpm > 500 ? '0.28s' : '0.85s'}
                    repeatCount="indefinite"
                  />
                </line>
              </>
            )}

            {/* Cast-aluminum universal motor housing + copper stator windings */}
            <g className="cursor-pointer" onClick={() => onSelectSub('motor')} filter={`url(#${p}-sh-part)`}>
              <rect
                x="118"
                y="343"
                width="88"
                height="44"
                rx="5"
                fill={fault === 'triac-short' ? '#7f1d1d' : `url(#${p}-steel-h)`}
                stroke={fault === 'tacho-open' || fault === 'triac-short' ? '#f43f5e' : '#475569'}
                strokeWidth="1.2"
              />
              {/* Cooling fins */}
              {[349, 355, 361, 367, 373, 379].map((fy) => (
                <line key={fy} x1="122" y1={fy} x2="140" y2={fy} stroke="#475569" strokeWidth="1" opacity="0.65" />
              ))}
              {/* Visible copper stator window */}
              <rect x="184" y="352" width="16" height="26" rx="2" fill={`url(#${p}-copper)`} stroke="#7c2d12" strokeWidth="0.6" />
              {/* Spinning rotor pulley */}
              <g transform={`translate(162, 365) rotate(${motorPulseDeg.toFixed(1)})`}>
                <circle r="13.5" fill={`url(#${p}-graphite)`} stroke="#cbd5e1" strokeWidth="1" />
                <line x1="-10" y1="0" x2="10" y2="0" stroke="#e2e8f0" strokeWidth="2.2" />
                <line x1="0" y1="-10" x2="0" y2="10" stroke="#e2e8f0" strokeWidth="2.2" />
                <circle r="3.6" fill="#94a3b8" />
              </g>
              <CadBadge
                x={162}
                y={399}
                label={fault === 'tacho-open' ? 'TACHO HS' : `MOT · ${Math.round(sim.tachoHz)} Hz`}
                tone={fault === 'tacho-open' || fault === 'triac-short' ? 'fault' : sim.actualRpm > 0 ? 'info' : 'neutral'}
              />
              <CadReticle x={113} y={338} w={98} h={54} active={selectedSub === 'motor'} />
            </g>

            {/* Drain hose & molded volute pump impeller */}
            <g className="cursor-pointer" onClick={() => onSelectSub('pump')}>
              <path
                d={`M${cx + 55},${cy + tubR - 18} L288,365 L368,365`}
                fill="none"
                stroke={sim.drainPumpOn && !sim.pumpJammed ? '#0284c7' : '#64748b'}
                strokeWidth="7.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {sim.drainPumpOn && !sim.pumpJammed && (
                <path
                  d={`M${cx + 55},${cy + tubR - 18} L288,365 L368,365`}
                  fill="none"
                  stroke="#bae6fd"
                  strokeWidth="2.8"
                  strokeDasharray="7 7"
                  strokeLinecap="round"
                >
                  <animate attributeName="stroke-dashoffset" from="28" to="0" dur="0.48s" repeatCount="indefinite" />
                </path>
              )}
              {sim.pumpJammed && (
                <g pointerEvents="none">
                  <line x1="274" y1="358" x2="286" y2="370" stroke="#f43f5e" strokeWidth="2.8" strokeLinecap="round" />
                  <line x1="286" y1="358" x2="274" y2="370" stroke="#f43f5e" strokeWidth="2.8" strokeLinecap="round" />
                </g>
              )}
              <circle
                cx="314"
                cy="365"
                r="22"
                fill={sim.pumpJammed ? '#7f1d1d' : `url(#${p}-graphite)`}
                stroke={sim.pumpJammed ? '#f43f5e' : sim.drainPumpOn ? '#10b981' : '#94a3b8'}
                strokeWidth="1.6"
                filter={`url(#${p}-sh-part)`}
              />
              <g transform={`translate(314, 365) rotate(${pumpDeg.toFixed(1)})`}>
                {[0, 90, 180, 270].map((a) => (
                  <path key={a} d="M-2.2,-14 Q2,-8 2.2,0 Q-2,8 -2.2,14" fill="none" stroke={sim.pumpJammed ? '#fca5a5' : '#7dd3fc'} strokeWidth="3.2" strokeLinecap="round" transform={`rotate(${a})`} />
                ))}
                <circle r="4" fill="#e2e8f0" stroke="#334155" strokeWidth="0.8" />
              </g>
              <CadBadge
                x={314}
                y={399}
                label={sim.pumpJammed ? 'P1 BLOQUÉE' : sim.drainPumpOn ? 'P1 ON · 30W' : 'P1 VIDANGE'}
                tone={sim.pumpJammed ? 'fault' : sim.drainPumpOn ? 'active' : 'neutral'}
              />
              <CadReticle x={286} y={338} w={56} h={54} active={selectedSub === 'pump'} />
            </g>
          </g>
        </svg>
      </div>
    </CadViewportFrame>
  );
};
