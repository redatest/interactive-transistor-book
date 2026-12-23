import React, { useEffect, useRef, useState } from 'react';
import { AlertTriangle, Lock, LockOpen } from 'lucide-react';
import { Lang, tr } from '../types';
import { WashFaultId, WashSimParams, WashSimState, WashSubsystemId } from '../data/realMachines';

interface Props {
  params: WashSimParams;
  sim: WashSimState;
  lang: Lang;
  selectedSub: WashSubsystemId;
  onSelectSub: (id: WashSubsystemId) => void;
}

const LAUNDRY_ITEMS = [
  { baseAngle: 0, color: '#0078BF', w: 22, h: 14 },
  { baseAngle: 52, color: '#00875A', w: 19, h: 13 },
  { baseAngle: 108, color: '#e11d48', w: 24, h: 12 },
  { baseAngle: 162, color: '#f59e0b', w: 18, h: 14 },
  { baseAngle: 215, color: '#0284c7', w: 21, h: 12 },
  { baseAngle: 274, color: '#faf8f2', w: 20, h: 13 },
  { baseAngle: 320, color: '#6366f1', w: 17, h: 11 },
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
      // Visually scaled angular speed so both 45 rpm wash and 1400 rpm spin look alive and readable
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

  const cx = 210;
  const cy = 225;
  const tubR = 112;
  const drumR = 94;

  // Water level mapped inside the tub (bottom = cy + drumR, top = cy - drumR)
  const clampedWater = Math.max(0, Math.min(100, params.waterLevelPct));
  const waterY = cy + drumR - (clampedWater / 100) * (drumR * 1.48);
  const waveAmp = sim.actualRpm > 0 ? 5.5 : 2.2;
  const wavePath = (() => {
    const x0 = cx - tubR;
    const x1 = cx + tubR;
    const pts: string[] = [];
    for (let i = 0; i <= 16; i += 1) {
      const x = x0 + (i / 16) * (x1 - x0);
      const y = waterY + Math.sin(wavePhase + i * 0.65) * waveAmp;
      pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return `${pts.join(' ')} L${x1},${cy + tubR + 10} L${x0},${cy + tubR + 10} Z`;
  })();

  // Vibration offset at high RPM or triac-short runaway
  const vibAmp = params.fault === 'triac-short' ? 3.2 : sim.actualRpm > 900 ? 1.4 : 0;
  const vibX = vibAmp ? Math.sin(wavePhase * 11) * vibAmp : 0;
  const vibY = vibAmp ? Math.cos(wavePhase * 13) * vibAmp * 0.7 : 0;

  // Laundry centrifugal pinning factor: 0 = tumbling low in wash, 1 = pinned to drum wall in spin
  const spinPin = Math.max(0, Math.min(1, (sim.actualRpm - 180) / 550));
  const visibleCount = Math.max(2, Math.min(LAUNDRY_ITEMS.length, Math.round((params.loadKg / 9) * LAUNDRY_ITEMS.length)));

  const fault: WashFaultId = params.fault;
  const hotRing = (id: WashSubsystemId) =>
    selectedSub === id
      ? 'stroke-[#00875A] dark:stroke-emerald-400 stroke-[3]'
      : 'stroke-transparent hover:stroke-[#0078BF]/60 stroke-[2]';

  const motorPulseDeg = (drumDeg * 2.1) % 360;
  const displayMain = sim.errorCode
    ? sim.errorCode
    : `${Math.round(params.waterTempC)}°`;

  return (
    <div className="relative riso-card riso-shadow-blue bg-[#FAF8F2] dark:bg-[#0d1b2c] p-3 sm:p-5 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-[11px] font-mono-num">
        <span className="font-bold text-[#0078BF] dark:text-sky-300 uppercase tracking-wider">
          {tr(lang, 'Coupe interactive — cliquez sur un organe', 'مقطع تفاعلي — اضغط على أي مكوّن', 'Interactive cutaway — click any part')}
        </span>
        <span
          className={`inline-flex items-center gap-1.5 font-bold px-2 py-0.5 border ${
            sim.errorCode
              ? 'border-rose-500 bg-rose-500/10 text-rose-700 dark:text-rose-300'
              : sim.doorLocked
              ? 'border-[#00875A] bg-[#00875A]/10 text-[#00875A] dark:text-emerald-300'
              : 'border-[#0078BF]/40 text-[#005892] dark:text-sky-200'
          }`}
        >
          {sim.doorLocked ? <Lock className="w-3 h-3" /> : <LockOpen className="w-3 h-3" />}
          {sim.errorCode
            ? sim.errorCode
            : sim.doorLocked
            ? tr(lang, 'PORTE VERROUILLÉE', 'الباب مقفل', 'DOOR LOCKED')
            : tr(lang, 'PORTE DÉVERROUILLÉE', 'الباب مفتوح', 'DOOR UNLOCKED')}
        </span>
      </div>

      <div dir="ltr">
      <svg
        viewBox="0 0 420 430"
        className="w-full max-w-[460px] mx-auto block select-none"
        role="img"
        aria-label={tr(lang, 'Coupe animée de machine à laver', 'مقطع متحرك لغسالة ملابس', 'Animated washing machine cutaway')}
      >
        <defs>
          <clipPath id="wm-tub-clip">
            <circle cx={cx} cy={cy} r={drumR - 2} />
          </clipPath>
          <radialGradient id="wm-heater-glow" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#fb923c" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#ef4444" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="wm-water-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={params.waterTempC >= 55 ? '#38bdf8' : '#0ea5e9'} stopOpacity="0.62" />
            <stop offset="100%" stopColor="#0369a1" stopOpacity="0.82" />
          </linearGradient>
        </defs>

        {/* Cabinet */}
        <g transform={`translate(${vibX.toFixed(2)}, ${vibY.toFixed(2)})`}>
          <rect
            x="38"
            y="18"
            width="344"
            height="392"
            rx="10"
            className="fill-white dark:fill-[#11243a] stroke-[#0078BF] dark:stroke-sky-400"
            strokeWidth="2.5"
          />
          {/* Top control fascia */}
          <rect
            x="38"
            y="18"
            width="344"
            height="68"
            rx="8"
            className="fill-[#f1efe7] dark:fill-[#0b1827] stroke-[#0078BF]/50 dark:stroke-sky-400/40"
            strokeWidth="1.5"
          />

          {/* Soap drawer (top left) */}
          <g className="cursor-pointer" onClick={() => onSelectSub('valve')}>
            <rect
              x="54"
              y="32"
              width="76"
              height="38"
              rx="3"
              className="fill-white dark:fill-[#152c47] stroke-[#0078BF]/60 dark:stroke-sky-400/60"
              strokeWidth="1.5"
            />
            <rect x="64" y="47" width="56" height="8" rx="4" className="fill-[#0078BF]/15 dark:fill-sky-400/20" />
            <text x="92" y="43" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" className="fill-[#005892] dark:fill-sky-200">
              EV1 · {tr(lang, 'BAC', 'درج', 'TRAY')}
            </text>
            <rect x="50" y="28" width="84" height="46" rx="4" fill="transparent" className={hotRing('valve')} />
          </g>

          {/* Animated water jet from soap drawer into tub */}
          {sim.waterJetOn && (
            <g>
              <path
                d={`M122,70 Q138,108 ${cx - 58},${Math.min(waterY, cy + 10)}`}
                fill="none"
                stroke="#38bdf8"
                strokeWidth="5"
                strokeDasharray="10 6"
                strokeLinecap="round"
                opacity="0.85"
              >
                <animate attributeName="stroke-dashoffset" from="32" to="0" dur="0.45s" repeatCount="indefinite" />
              </path>
            </g>
          )}

          {/* Control PCB + 7-seg fascia display */}
          <g className="cursor-pointer" onClick={() => onSelectSub('pcb')}>
            <rect
              x="150"
              y="30"
              width="120"
              height="42"
              rx="3"
              className="fill-[#0f172a] stroke-[#0078BF]"
              strokeWidth="1.5"
            />
            <text
              x="196"
              y="56"
              textAnchor="middle"
              fontSize="20"
              fontFamily="ui-monospace, monospace"
              fontWeight="800"
              fill={sim.errorCode ? '#fb7185' : '#34d399'}
            >
              {displayMain}
            </text>
            <text x="242" y="45" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#7dd3fc" fontWeight="700">
              {Math.round(sim.actualRpm)}
            </text>
            <text x="242" y="55" textAnchor="middle" fontSize="6.5" fontFamily="ui-monospace, monospace" fill="#94a3b8">
              RPM
            </text>
            <circle cx="163" cy="51" r="4" fill={params.running ? '#22c55e' : '#64748b'} />
            <rect x="146" y="26" width="128" height="50" rx="4" fill="transparent" className={hotRing('pcb')} />
          </g>

          {/* Program selector dial */}
          <g transform="translate(324, 51)">
            <circle r="19" className="fill-white dark:fill-[#152c47] stroke-[#0078BF] dark:stroke-sky-400" strokeWidth="2" />
            <circle r="12" className="fill-[#0078BF]/10 dark:fill-sky-400/15" />
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="-14"
              stroke="#00875A"
              strokeWidth="3"
              strokeLinecap="round"
              transform={`rotate(${(Number(sim.phaseMeta.step) - 1) * 45 - 90})`}
            />
          </g>

          {/* Pressostat (top left behind tub) */}
          <g className="cursor-pointer" onClick={() => onSelectSub('pressostat')}>
            <path
              d="M78,105 L78,242 L106,272"
              fill="none"
              className="stroke-slate-400 dark:stroke-slate-500"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx="78" cy="108" r="16" className="fill-[#e0f2fe] dark:fill-[#1e3a5f] stroke-[#0078BF]" strokeWidth="2" />
            <text x="78" y="111" textAnchor="middle" fontSize="8" fontWeight="800" fontFamily="monospace" className="fill-[#004e82] dark:fill-sky-200">
              PR1
            </text>
            <circle cx="78" cy="108" r="20" fill="transparent" className={hotRing('pressostat')} />
          </g>

          {/* Outer plastic tub */}
          <circle cx={cx} cy={cy} r={tubR} className="fill-slate-200/80 dark:fill-[#192f4a] stroke-slate-500 dark:stroke-sky-300/60" strokeWidth="6" />

          {/* Suspension springs / dampers */}
          <line x1="126" y1="88" x2="144" y2="142" stroke="#64748b" strokeWidth="4" strokeDasharray="3 3" />
          <line x1="294" y1="88" x2="276" y2="142" stroke="#64748b" strokeWidth="4" strokeDasharray="3 3" />
          <line x1="138" y1="312" x2="114" y2="394" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
          <line x1="282" y1="312" x2="306" y2="394" stroke="#475569" strokeWidth="6" strokeLinecap="round" />

          {/* Inner rotating drum + water + laundry */}
          <g clipPath="url(#wm-tub-clip)">
            <circle cx={cx} cy={cy} r={drumR} className="fill-[#0f2238] dark:fill-[#07111d]" />

            {/* Drum perforated back & paddles rotating */}
            <g transform={`translate(${cx}, ${cy}) rotate(${drumDeg.toFixed(1)})`}>
              <circle r={drumR - 4} fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 6" opacity="0.55" />
              {[0, 120, 240].map((a) => (
                <g key={a} transform={`rotate(${a})`}>
                  <path d={`M-7,${-drumR + 4} L7,${-drumR + 4} L4,${-drumR + 22} L-4,${-drumR + 22} Z`} fill="#cbd5e1" opacity="0.85" />
                </g>
              ))}
              {Array.from({ length: 12 }, (_, i) => {
                const rad = (i / 12) * Math.PI * 2;
                return (
                  <circle
                    key={i}
                    cx={Math.cos(rad) * 58}
                    cy={Math.sin(rad) * 58}
                    r="3.2"
                    fill="#64748b"
                    opacity="0.4"
                  />
                );
              })}
            </g>

            {/* Tumbling laundry items */}
            <g>
              {LAUNDRY_ITEMS.slice(0, visibleCount).map((item, idx) => {
                const spinRad = ((item.baseAngle + drumDeg) * Math.PI) / 180;
                // Centrifugal position (pinned to rim)
                const px = cx + Math.cos(spinRad) * (drumR - 18);
                const py = cy + Math.sin(spinRad) * (drumR - 18);
                // Tumble position (gravity pulls clothes down into bottom crescent)
                const tumbleAngle = Math.sin(((drumDeg + idx * 55) * Math.PI) / 180) * 0.95 + Math.PI / 2;
                const tumbleR = 46 + (idx % 3) * 14;
                const tx = cx + Math.cos(tumbleAngle) * tumbleR;
                const ty = cy + Math.sin(tumbleAngle) * tumbleR + (params.phase === 'wash' && sim.actualRpm > 0 ? Math.sin(wavePhase * 2 + idx) * 9 : 0);

                const x = tx * (1 - spinPin) + px * spinPin;
                const y = ty * (1 - spinPin) + py * spinPin;
                const rot = ((drumDeg * (0.4 + 0.6 * spinPin)) + idx * 40) % 360;
                return (
                  <rect
                    key={idx}
                    x={-item.w / 2}
                    y={-item.h / 2}
                    width={item.w}
                    height={item.h}
                    rx="5"
                    fill={item.color}
                    stroke="#0f172a"
                    strokeWidth="1"
                    opacity="0.92"
                    transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${rot.toFixed(1)})`}
                  />
                );
              })}
            </g>

            {/* Dynamic animated water */}
            {clampedWater > 0.5 && <path d={wavePath} fill="url(#wm-water-grad)" />}

            {/* Soap bubbles / foam */}
            {sim.foamLevel > 0.08 &&
              Array.from({ length: 14 }, (_, i) => {
                const bx = cx - 72 + ((i * 19) % 144);
                const by = waterY + 3 + Math.sin(wavePhase * 1.4 + i) * 6;
                return (
                  <circle
                    key={i}
                    cx={bx}
                    cy={by}
                    r={2.5 + (i % 4) * 1.5}
                    fill="#ffffff"
                    opacity={0.45 + sim.foamLevel * 0.4}
                  />
                );
              })}
          </g>

          {/* Drum rim clickable hotspot */}
          <circle
            cx={cx}
            cy={cy}
            r={drumR}
            fill="transparent"
            className={`cursor-pointer ${selectedSub === 'drum' ? 'stroke-[#00875A] stroke-[3.5]' : 'stroke-slate-300/70 stroke-[3]'}`}
            onClick={() => onSelectSub('drum')}
          />

          {/* Door lock PTC (right side of door bezel) */}
          <g className="cursor-pointer" onClick={() => onSelectSub('door')}>
            <rect
              x="312"
              y="206"
              width="36"
              height="38"
              rx="3"
              className="fill-white dark:fill-[#152c47] stroke-[#0078BF]"
              strokeWidth="1.8"
            />
            <circle
              cx="330"
              cy="220"
              r="5.5"
              fill={fault === 'door-lock' ? '#ef4444' : sim.doorLocked ? '#22c55e' : '#94a3b8'}
            />
            <text x="330" y="236" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fontWeight="800" className="fill-[#004e82] dark:fill-sky-200">
              PTC
            </text>
            <rect x="308" y="202" width="44" height="46" rx="4" fill="transparent" className={hotRing('door')} />
          </g>

          {/* Immersion heater 2000 W + NTC (bottom of tub) */}
          <g className="cursor-pointer" onClick={() => onSelectSub('heater')}>
            {sim.heaterOn && <ellipse cx={cx} cy={cy + tubR - 14} rx="52" ry="16" fill="url(#wm-heater-glow)" />}
            <rect
              x={cx - 44}
              y={cy + tubR - 20}
              width="88"
              height="10"
              rx="5"
              fill={fault === 'heater-open' ? '#64748b' : sim.heaterOn ? '#ef4444' : '#94a3b8'}
              stroke={fault === 'heater-open' ? '#f43f5e' : '#334155'}
              strokeWidth="1.5"
              strokeDasharray={fault === 'heater-open' ? '5 3' : undefined}
            />
            <text x={cx} y={cy + tubR - 12} textAnchor="middle" fontSize="7" fontFamily="monospace" fontWeight="800" fill="#ffffff">
              {fault === 'heater-open' ? 'EH1 OPEN' : sim.heaterOn ? '2000 W ON' : 'EH1 · NTC'}
            </text>
            <rect x={cx - 48} y={cy + tubR - 24} width="96" height="18" rx="6" fill="transparent" className={hotRing('heater')} />
          </g>

          {/* Drive belt & pulley connecting motor to drum */}
          <line x1={cx - 20} y1={cy + 20} x2="148" y2="365" stroke="#334155" strokeWidth="3.5" opacity="0.55" />
          <line x1={cx + 20} y1={cy + 20} x2="176" y2="365" stroke="#334155" strokeWidth="3.5" opacity="0.55" />

          {/* Universal Motor + Tacho (bottom left) */}
          <g className="cursor-pointer" onClick={() => onSelectSub('motor')}>
            <rect
              x="124"
              y="345"
              width="78"
              height="44"
              rx="6"
              fill={fault === 'triac-short' ? '#7f1d1d' : '#1e293b'}
              stroke={fault === 'tacho-open' || fault === 'triac-short' ? '#ef4444' : '#0078BF'}
              strokeWidth="2"
            />
            <g transform={`translate(163, 367) rotate(${motorPulseDeg.toFixed(1)})`}>
              <circle r="13" fill="#334155" stroke="#7dd3fc" strokeWidth="1.5" />
              <line x1="-10" y1="0" x2="10" y2="0" stroke="#fde047" strokeWidth="2.5" />
              <line x1="0" y1="-10" x2="0" y2="10" stroke="#fde047" strokeWidth="2.5" />
            </g>
            <text x="163" y="399" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="800" className="fill-[#004e82] dark:fill-sky-200">
              {fault === 'tacho-open' ? 'TACHO HS' : `MOT · ${Math.round(sim.tachoHz)} Hz`}
            </text>
            <rect x="120" y="341" width="86" height="52" rx="8" fill="transparent" className={hotRing('motor')} />
          </g>

          {/* Drain hose & spinning pump impeller (bottom right) */}
          <g className="cursor-pointer" onClick={() => onSelectSub('pump')}>
            <path d={`M${cx + 55},${cy + tubR - 18} L286,367 L356,367`} fill="none" stroke={sim.drainPumpOn && !sim.pumpJammed ? '#0ea5e9' : '#64748b'} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            <circle
              cx="306"
              cy="367"
              r="22"
              fill={sim.pumpJammed ? '#7f1d1d' : '#0f172a'}
              stroke={sim.pumpJammed ? '#ef4444' : sim.drainPumpOn ? '#22c55e' : '#0078BF'}
              strokeWidth="2.2"
            />
            <g transform={`translate(306, 367) rotate(${pumpDeg.toFixed(1)})`}>
              {[0, 90, 180, 270].map((a) => (
                <rect key={a} x="-2.5" y="-14" width="5" height="28" rx="2" fill={sim.pumpJammed ? '#f87171' : '#38bdf8'} transform={`rotate(${a})`} />
              ))}
              <circle r="4.5" fill="#e2e8f0" />
            </g>
            <text x="306" y="399" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="800" className="fill-[#004e82] dark:fill-sky-200">
              {sim.pumpJammed ? 'P1 BLOQUÉE' : sim.drainPumpOn ? 'P1 ON · 30W' : 'P1 VIDANGE'}
            </text>
            <circle cx="306" cy="367" r="26" fill="transparent" className={hotRing('pump')} />
          </g>
        </g>
      </svg>
      </div>

      {sim.errorCode && (
        <div className="mt-2 px-3 py-2 border border-rose-500/60 bg-rose-50 dark:bg-rose-950/50 text-xs font-semibold text-rose-800 dark:text-rose-200 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
          <span>{sim.statusLabel[lang]}</span>
        </div>
      )}
    </div>
  );
};
