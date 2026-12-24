import React, { useEffect, useRef, useState } from 'react';
import { AlertTriangle, Cpu } from 'lucide-react';
import { Lang, tr } from '../types';
import {
  AC_SUBSYSTEMS,
  AcSimParams,
  AcSubId,
  DISH_SUBSYSTEMS,
  DishSimParams,
  DishSubId,
  FRIDGE_SUBSYSTEMS,
  FridgeSimParams,
  FridgeSubId,
  MICRO_SUBSYSTEMS,
  MicroSimParams,
  MicroSubId,
  UPS_SUBSYSTEMS,
  UpsSimParams,
  UpsSubId,
  WELD_SUBSYSTEMS,
  WeldSimParams,
  WeldSubId,
  computeAcSim,
  computeDishSim,
  computeFridgeSim,
  computeMicroSim,
  computeUpsSim,
  computeWeldSim,
} from '../data/appliancesSim';
import { CadViewportFrame } from './CadStudioDefs';
import dishwasherImg from '../assets/images/cad_dishwasher_cutaway_1798033172399.jpg';
import fridgeImg from '../assets/images/cad_fridge_inverter_cutaway_1798033172449.jpg';
import microwaveImg from '../assets/images/cad_microwave_cutaway_1798033175018.jpg';
import acImg from '../assets/images/cad_ac_inverter_cutaway_1798033174146.jpg';
import weldingImg from '../assets/images/cad_welding_inverter_cutaway_1798112720646.jpg';
import upsImg from '../assets/images/cad_pc_ups_cutaway_1798112719949.jpg';

function useAnimPhase(speed = 1) {
  const [t, setT] = useState(0);
  const lastRef = useRef<number | null>(null);
  useEffect(() => {
    let raf = 0;
    const step = (now: number) => {
      const prev = lastRef.current ?? now;
      const dt = Math.min(0.05, (now - prev) / 1000);
      lastRef.current = now;
      setT((v) => (v + dt * speed) % 10000);
      raf = window.requestAnimationFrame(step);
    };
    raf = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(raf);
  }, [speed]);
  return t;
}

type PinTone = 'idle' | 'active' | 'info' | 'warn' | 'fault';

interface HotspotPin<T extends string> {
  id: T;
  x: number; // % of 4:3 stage width
  y: number; // % of 4:3 stage height
  code: string;
  liveText?: string;
  tone: PinTone;
  ariaLabel: string;
}

interface ExtraHitZone<T extends string> {
  id: T;
  x: number; // %
  y: number; // %
  w: number; // %
  h: number; // %
  ariaLabel: string;
}

function pinDotClass(tone: PinTone): string {
  switch (tone) {
    case 'active':
      return 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]';
    case 'info':
      return 'bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.9)]';
    case 'warn':
      return 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.95)]';
    case 'fault':
      return 'bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.95)]';
    default:
      return 'bg-slate-400';
  }
}

function pinChipClass(tone: PinTone, selected: boolean): string {
  if (selected) {
    if (tone === 'fault') {
      return 'bg-rose-950/92 text-rose-50 border-rose-300 ring-2 ring-rose-400/75 shadow-lg scale-105';
    }
    return 'bg-slate-950/92 text-sky-100 border-sky-300 ring-2 ring-sky-400/70 shadow-lg scale-105';
  }
  if (tone === 'fault') {
    return 'bg-rose-900/90 text-rose-100 border-rose-300/90 shadow-md hover:scale-105';
  }
  if (tone === 'warn') {
    return 'bg-amber-950/82 text-amber-100 border-amber-300/80 shadow-sm hover:scale-105';
  }
  if (tone === 'active') {
    return 'bg-emerald-950/82 text-emerald-100 border-emerald-300/80 shadow-sm hover:scale-105';
  }
  if (tone === 'info') {
    return 'bg-sky-950/82 text-sky-100 border-sky-300/80 shadow-sm hover:scale-105';
  }
  return 'bg-slate-900/72 text-slate-100 border-white/55 shadow-sm hover:bg-slate-900/90 hover:border-sky-300/90 hover:scale-105';
}

function InteractiveCadStage<T extends string>({
  imageSrc,
  alt,
  fallbackTitle,
  pins,
  extraZones,
  selectedId,
  onSelect,
  overlay,
  hudTag,
}: {
  imageSrc: string;
  alt: string;
  fallbackTitle: string;
  pins: HotspotPin<T>[];
  extraZones?: ExtraHitZone<T>[];
  selectedId: T;
  onSelect: (id: T) => void;
  overlay?: React.ReactNode;
  hudTag?: React.ReactNode;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      dir="ltr"
      className="relative w-full aspect-[4/3] max-w-[660px] mx-auto rounded-md overflow-hidden border border-slate-300/80 dark:border-slate-600/60 bg-[#e5ebf2] dark:bg-[#d6dee7] shadow-inner select-none"
    >
      {!imgError ? (
        <img
          src={imageSrc}
          alt={alt}
          referrerPolicy="no-referrer"
          draggable={false}
          onError={() => setImgError(true)}
          className="absolute inset-0 w-full h-full object-cover dark:brightness-[0.94] dark:contrast-[1.03]"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-slate-600 bg-slate-200">
          <Cpu className="w-8 h-8 opacity-60" />
          <span className="text-xs font-medium">{fallbackTitle}</span>
        </div>
      )}

      {/* Subtle live physics overlay aligned in 4:3 coordinate space (0..400 x 0..300) */}
      {overlay && (
        <svg
          viewBox="0 0 400 300"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          {overlay}
        </svg>
      )}

      {/* Secondary invisible click regions (e.g., whole labyrinth tank or lower spray arm) */}
      {extraZones?.map((z, idx) => (
        <button
          key={`${z.id}-${idx}`}
          type="button"
          onClick={() => onSelect(z.id)}
          aria-label={z.ariaLabel}
          className="absolute cursor-pointer bg-transparent hover:bg-sky-400/10 rounded transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          style={{
            left: `${z.x}%`,
            top: `${z.y}%`,
            width: `${z.w}%`,
            height: `${z.h}%`,
          }}
        />
      ))}

      {/* Quiet studio corner HUD tag (live telemetry only, zero clutter) */}
      {hudTag && (
        <div className="absolute top-2.5 left-2.5 pointer-events-none z-10">
          {hudTag}
        </div>
      )}

      {/* Interactive clickable CAD hotspot pins */}
      {pins.map((pin) => {
        const selected = pin.id === selectedId;
        const isFault = pin.tone === 'fault';
        return (
          <button
            key={pin.id}
            type="button"
            onClick={() => onSelect(pin.id)}
            aria-label={pin.ariaLabel}
            aria-pressed={selected}
            className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1 px-1.5 py-0.5 rounded border backdrop-blur-md transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
              selected ? 'z-30' : isFault ? 'z-20' : 'z-10'
            } ${pinChipClass(pin.tone, selected)}`}
            style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
          >
            {isFault && (
              <span
                className="absolute -inset-1 rounded border border-rose-400/80 animate-ping pointer-events-none"
                style={{ animationDuration: '1.8s' }}
              />
            )}
            {selected && !isFault && (
              <span className="absolute -inset-1 rounded border border-sky-400/70 pointer-events-none" />
            )}
            <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${pinDotClass(pin.tone)}`} />
            <span className="text-[10px] font-mono font-bold tracking-tight leading-none">
              {pin.code}
            </span>
            {pin.liveText && (selected || isFault) && (
              <span className="text-[9.5px] font-mono tabular-nums opacity-90 leading-none border-l border-white/25 pl-1 whitespace-nowrap">
                {pin.liveText}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

const CadSelectionBar: React.FC<{
  code: string;
  label: string;
  liveText: string;
  nominal: string;
  tone: PinTone;
  errorCode: string | null;
  errorMsg: string;
}> = ({ code, label, liveText, nominal, tone, errorCode, errorMsg }) => (
  <div className="space-y-2">
    <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded border border-slate-300/80 dark:border-slate-700/80 bg-white/75 dark:bg-slate-900/70 text-xs">
      <div className="flex items-center gap-2 min-w-0">
        <span className={`w-2 h-2 rounded-full shrink-0 ${pinDotClass(tone)}`} />
        <span dir="ltr" className="font-mono font-bold text-slate-900 dark:text-slate-100 shrink-0">
          {code}
        </span>
        <span className="text-slate-700 dark:text-slate-300 font-medium truncate">
          {label}
        </span>
      </div>
      <div dir="ltr" className="flex items-center gap-3 text-[11px] font-mono tabular-nums shrink-0">
        <span className="font-semibold text-sky-700 dark:text-sky-300">{liveText}</span>
        <span className="hidden sm:inline text-slate-500 dark:text-slate-400">{nominal}</span>
      </div>
    </div>
    {errorCode && (
      <div className="px-3 py-2 rounded border border-rose-400/60 bg-rose-500/10 text-xs font-medium text-rose-800 dark:text-rose-200 flex items-center gap-2">
        <AlertTriangle className="w-4 h-4 shrink-0" />
        <span>
          <strong dir="ltr" className="font-mono mr-1">{errorCode}</strong>— {errorMsg}
        </span>
      </div>
    )}
  </div>
);

// ─────────────────────────────────────────────────────────────────────────────
// 1) Lave-vaisselle — Coupe studio CAO photo-réaliste interactive
// ─────────────────────────────────────────────────────────────────────────────
export const DishwasherCutaway: React.FC<{
  params: DishSimParams;
  sim: ReturnType<typeof computeDishSim>;
  lang: Lang;
  selectedSub: DishSubId;
  onSelectSub: (id: DishSubId) => void;
}> = ({ params, sim, lang, selectedSub, onSelectSub }) => {
  const t = useAnimPhase(1);
  const doorOk = params.doorClosed && params.fault !== 'door-switch';
  const waterOpacity = Math.max(0.14, Math.min(0.42, params.waterLevelPct / 210));
  const activeSub = DISH_SUBSYSTEMS.find((s) => s.id === selectedSub) ?? DISH_SUBSYSTEMS[0];

  const pins: HotspotPin<DishSubId>[] = [
    {
      id: 'pcb',
      x: 65,
      y: 7,
      code: 'PCB',
      liveText: `${sim.totalPowerW} W`,
      tone: params.running ? 'active' : 'idle',
      ariaLabel: tr(lang, 'Carte de commande', 'لوحة التحكّم', 'Main control PCB'),
    },
    {
      id: 'door',
      x: 75,
      y: 16,
      code: 'SW1',
      liveText: doorOk ? 'OK' : 'OUVERT',
      tone: params.fault === 'door-switch' ? 'fault' : doorOk ? 'active' : 'warn',
      ariaLabel: tr(lang, 'Contact de porte', 'مفتاح الباب', 'Door interlock'),
    },
    {
      id: 'arms',
      x: 51,
      y: 41.5,
      code: 'BR1',
      liveText: sim.circOn ? `${sim.armRpm} rpm` : 'OFF',
      tone: sim.circOn ? 'info' : 'idle',
      ariaLabel: tr(lang, 'Bras de lavage rotatifs', 'أذرع الرشّ الدوّارة', 'Rotating spray arms'),
    },
    {
      id: 'aquastop',
      x: 67.5,
      y: 76.5,
      code: 'AQ1',
      liveText: sim.leak ? 'FUITE!' : sim.inletOn ? 'FILL' : 'OK',
      tone: sim.leak ? 'fault' : sim.inletOn ? 'info' : 'idle',
      ariaLabel: tr(lang, 'Aquastop & flotteur', 'صمّام Aquastop والعوّامة', 'Aquastop & float'),
    },
    {
      id: 'turbidity',
      x: 35.5,
      y: 80.5,
      code: 'TB1',
      liveText: `${sim.turbidityV.toFixed(1)} V`,
      tone: params.fault === 'turbidity' ? 'fault' : sim.circOn ? 'info' : 'idle',
      ariaLabel: tr(lang, 'Capteur optique turbidité', 'حسّاس عكارة الماء', 'Optical turbidity sensor'),
    },
    {
      id: 'heater',
      x: 47.5,
      y: 85.5,
      code: 'EH1',
      liveText: params.fault === 'heater-open' ? 'OPEN' : sim.heaterOn ? '1950 W' : `${Math.round(params.waterTempC)}°C`,
      tone: params.fault === 'heater-open' ? 'fault' : sim.heaterOn ? 'warn' : params.fault === 'ntc-drift' ? 'warn' : 'idle',
      ariaLabel: tr(lang, 'Tunnel chauffant + NTC', 'السخّان الفوري + NTC', 'Flow heater + NTC'),
    },
    {
      id: 'circ',
      x: 60,
      y: 85.5,
      code: 'PC1',
      liveText: sim.circOn ? '95 W' : 'OFF',
      tone: sim.circOn ? 'info' : 'idle',
      ariaLabel: tr(lang, 'Pompe de cyclage', 'مضخّة التدوير', 'Circulation pump'),
    },
    {
      id: 'drain',
      x: 70.5,
      y: 85.5,
      code: 'PV1',
      liveText: sim.pumpJammed ? 'BLOQUÉ' : sim.drainOn ? 'ON' : 'OFF',
      tone: sim.pumpJammed ? 'fault' : sim.drainOn ? 'active' : 'idle',
      ariaLabel: tr(lang, 'Pompe de vidange', 'مضخّة التصريف', 'Drain pump'),
    },
  ];

  const liveReadoutMap: Record<DishSubId, { text: string; tone: PinTone }> = {
    pcb: { text: `${sim.totalPowerW} W · ${sim.mainsCurrentA.toFixed(2)} A`, tone: params.running ? 'active' : 'idle' },
    door: { text: doorOk ? tr(lang, 'Porte fermée', 'الباب مغلق', 'Closed') : 'E06 / OPEN', tone: params.fault === 'door-switch' ? 'fault' : doorOk ? 'active' : 'warn' },
    arms: { text: sim.circOn ? `${sim.armRpm} rpm` : '0 rpm', tone: sim.circOn ? 'info' : 'idle' },
    aquastop: { text: sim.leak ? 'E15 · FUITE' : sim.inletOn ? 'Remplissage' : 'Veille', tone: sim.leak ? 'fault' : sim.inletOn ? 'info' : 'idle' },
    turbidity: { text: `${sim.turbidityV.toFixed(2)} V`, tone: params.fault === 'turbidity' ? 'fault' : 'info' },
    heater: { text: params.fault === 'heater-open' ? 'E09 · ∞ Ω' : sim.heaterOn ? '1950 W · ON' : `${Math.round(params.waterTempC)} °C`, tone: params.fault === 'heater-open' ? 'fault' : sim.heaterOn ? 'warn' : 'idle' },
    circ: { text: sim.circOn ? '95 W · ON' : 'OFF', tone: sim.circOn ? 'info' : 'idle' },
    drain: { text: sim.pumpJammed ? 'E24 · JAM' : sim.drainOn ? '30 W · ON' : 'OFF', tone: sim.pumpJammed ? 'fault' : sim.drainOn ? 'active' : 'idle' },
  };

  return (
    <CadViewportFrame
      title={tr(lang, 'Coupe studio CAO — lave-vaisselle', 'مقطع هندسي — جلّاية الصحون', 'Studio CAD cutaway — dishwasher')}
      badgeText={sim.errorCode ?? `${Math.round(params.waterTempC)} °C`}
      badgeTone={sim.errorCode ? 'fault' : sim.heaterOn ? 'live' : 'ok'}
      footer={
        <CadSelectionBar
          code={activeSub.code}
          label={activeSub.label[lang]}
          liveText={liveReadoutMap[selectedSub].text}
          nominal={activeSub.nominal[lang]}
          tone={liveReadoutMap[selectedSub].tone}
          errorCode={sim.errorCode}
          errorMsg={tr(lang, 'Anomalie détectée sur le lave-vaisselle', 'تم رصد عطل في الجلّاية', 'Fault detected on dishwasher')}
        />
      }
    >
      <InteractiveCadStage
        imageSrc={dishwasherImg}
        alt={tr(lang, 'Coupe studio CAO d’un lave-vaisselle', 'مقطع هندسي لجلّاية الصحون', 'Studio CAD cutaway of a dishwasher')}
        fallbackTitle={tr(lang, 'Coupe lave-vaisselle', 'مقطع جلّاية الصحون', 'Dishwasher cutaway')}
        pins={pins}
        extraZones={[
          { id: 'aquastop', x: 22, y: 14, w: 7, h: 58, ariaLabel: 'Hydraulic labyrinth' },
          { id: 'arms', x: 34, y: 66, w: 34, h: 6, ariaLabel: 'Lower spray arm' },
        ]}
        selectedId={selectedSub}
        onSelect={onSelectSub}
        hudTag={
          <div className="px-2 py-1 rounded bg-slate-950/78 backdrop-blur-md border border-white/20 text-[10px] font-mono tabular-nums text-emerald-300 flex items-center gap-2">
            <span>{Math.round(params.waterTempC)} °C</span>
            <span className="text-sky-300">{Math.round(params.waterLevelPct)}%</span>
            <span className="text-slate-300">{sim.meta.label[lang]}</span>
          </div>
        }
        overlay={
          <>
            <defs>
              <radialGradient id="dw-hot-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fb923c" stopOpacity="0.82" />
                <stop offset="55%" stopColor="#ef4444" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="dw-water-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.48" />
                <stop offset="100%" stopColor="#0284c7" stopOpacity="0.12" />
              </linearGradient>
              <linearGradient id="dw-spray-cone" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.52" />
                <stop offset="100%" stopColor="#bae6fd" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Left hydraulic labyrinth S-bend tank + bottom elbow siphon into sump filter */}
            {sim.inletOn && (
              <>
                <path
                  d="M104,50 L104,78 C95,86 113,94 104,104 C95,114 113,124 104,134 C95,144 113,154 104,164 C95,174 112,182 104,194 L104,234 Q104,246 116,246 L137,246"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="3.2"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.9"
                >
                  <animate attributeName="stroke-dashoffset" from="24" to="0" dur="0.55s" repeatCount="indefinite" />
                </path>
                {/* Live droplet entry into conical stainless filter */}
                <circle cx="137" cy="246" r="3" fill="#bae6fd" opacity={0.6 + Math.sin(t * 14) * 0.35} />
              </>
            )}

            {/* Internal recirculation loop: sump -> copper flow heater tubes -> circ pump -> central rear riser */}
            {sim.circOn && (
              <>
                {/* Rear vertical riser pipe behind both baskets */}
                <path
                  d="M206,220 L206,125"
                  fill="none"
                  stroke={sim.heaterOn ? '#fb923c' : '#38bdf8'}
                  strokeWidth="3.6"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                  opacity="0.82"
                >
                  <animate attributeName="stroke-dashoffset" from="24" to="0" dur="0.45s" repeatCount="indefinite" />
                </path>
                {/* Horizontal flow inside both rotating spray arms */}
                <path
                  d="M206,124.5 L146,124.5 M206,124.5 L266,124.5 M206,207.5 L154,207.5 M206,207.5 L258,207.5"
                  fill="none"
                  stroke={sim.heaterOn ? '#fdba74' : '#7dd3fc'}
                  strokeWidth="2.4"
                  strokeDasharray="5 5"
                  strokeLinecap="round"
                  opacity="0.88"
                >
                  <animate attributeName="stroke-dashoffset" from="20" to="0" dur="0.38s" repeatCount="indefinite" />
                </path>
                {/* Pressurized copper flow-heater U-tube circulation */}
                <path
                  d="M206,226 L206,256 Q206,262 199,262 L166,262 Q160,262 160,256 L160,226"
                  fill="none"
                  stroke={sim.heaterOn ? '#fb923c' : '#38bdf8'}
                  strokeWidth="2.8"
                  strokeDasharray="5 5"
                  strokeLinecap="round"
                  opacity="0.86"
                >
                  <animate attributeName="stroke-dashoffset" from="20" to="0" dur="0.42s" repeatCount="indefinite" />
                </path>
                {/* Flow into circulation pump motor intake */}
                <path
                  d="M206,256 L220,256"
                  fill="none"
                  stroke={sim.heaterOn ? '#fb923c' : '#38bdf8'}
                  strokeWidth="2.6"
                  strokeDasharray="4 4"
                  opacity="0.88"
                >
                  <animate attributeName="stroke-dashoffset" from="16" to="0" dur="0.36s" repeatCount="indefinite" />
                </path>
              </>
            )}

            {/* Dynamic spray arm pressurized fan-cone water jets */}
            {sim.circOn &&
              [
                { y: 123, xs: [154, 174, 190, 222, 240, 258], h: 36 },
                { y: 205, xs: [160, 178, 194, 218, 236, 252], h: 42 },
              ].map((arm) =>
                arm.xs.map((jx, idx) => (
                  <g key={`${arm.y}-${jx}`}>
                    <polygon
                      points={`${jx - 2},${arm.y} ${jx + 2},${arm.y} ${jx + 7},${arm.y - arm.h} ${jx - 7},${arm.y - arm.h}`}
                      fill="url(#dw-spray-cone)"
                      opacity={0.45 + Math.sin(t * 10 + idx) * 0.16}
                    />
                    <path
                      d={`M${jx},${arm.y} L${jx + Math.sin(t * 9 + idx) * 2.5},${arm.y - arm.h}`}
                      fill="none"
                      stroke="#bae6fd"
                      strokeWidth="1.5"
                      strokeDasharray="4 5"
                      strokeLinecap="round"
                      opacity="0.85"
                    >
                      <animate attributeName="stroke-dashoffset" from="18" to="0" dur="0.34s" repeatCount="indefinite" />
                    </path>
                  </g>
                ))
              )}

            {/* Optical turbidity IR beam right across conical stainless filter base */}
            {(sim.circOn || params.fault === 'turbidity') && (
              <g opacity={params.fault === 'turbidity' ? 0.95 : 0.72 + Math.sin(t * 9) * 0.22}>
                <line
                  x1="139"
                  y1="250"
                  x2="152"
                  y2="250"
                  stroke={params.fault === 'turbidity' ? '#f43f5e' : '#38bdf8'}
                  strokeWidth="1.8"
                  strokeDasharray="2 2"
                />
                <circle cx="139" cy="250" r="2.1" fill="#f43f5e" />
                <circle cx="152" cy="250" r="2.1" fill={params.fault === 'turbidity' ? '#f43f5e' : '#38bdf8'} />
              </g>
            )}

            {/* Sump water meniscus shimmer */}
            {params.waterLevelPct > 5 && (
              <rect
                x="118"
                y={216 - (params.waterLevelPct / 100) * 14}
                width="172"
                height={(params.waterLevelPct / 100) * 14}
                rx="2"
                fill="url(#dw-water-fill)"
                opacity={waterOpacity + 0.2}
              />
            )}

            {/* Drying gentle rising steam ribbons */}
            {sim.dryOn &&
              [144, 184, 224, 264].map((sx, i) => (
                <path
                  key={sx}
                  d={`M${sx},196 Q${sx + Math.sin(t * 3 + i) * 7},140 ${sx},78`}
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth="1.8"
                  strokeDasharray="5 6"
                  strokeLinecap="round"
                  opacity="0.6"
                />
              ))}

            {/* Flow heater thermal glow centered on copper bundle */}
            {sim.heaterOn && (
              <ellipse cx="185" cy="257" rx="34" ry="13" fill="url(#dw-hot-glow)" opacity={0.72 + Math.sin(t * 5) * 0.18} />
            )}

            {/* Aquastop leak warning puddle on base pan */}
            {sim.leak && (
              <ellipse
                cx="268"
                cy="240"
                rx="28"
                ry="5"
                fill="#0ea5e9"
                opacity={0.55 + Math.sin(t * 6) * 0.2}
              />
            )}

            {/* Drain pump active spinning ring + vertical discharge standpipe stream */}
            {sim.drainOn && !sim.pumpJammed && (
              <>
                <circle
                  cx="282"
                  cy="257"
                  r="12.5"
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="2"
                  strokeDasharray="9 5"
                  transform={`rotate(${(t * 320) % 360} 282 257)`}
                  opacity="0.88"
                />
                <path
                  d="M293,254 L293,229 Q293,225 288,225 L276,225"
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="2.4"
                  strokeDasharray="5 4"
                  strokeLinecap="round"
                  opacity="0.88"
                >
                  <animate attributeName="stroke-dashoffset" from="18" to="0" dur="0.42s" repeatCount="indefinite" />
                </path>
              </>
            )}
          </>
        }
      />
    </CadViewportFrame>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// 2) Réfrigérateur Inverter R600a — Coupe studio CAO photo-réaliste interactive
// ─────────────────────────────────────────────────────────────────────────────
export const FridgeCutaway: React.FC<{
  params: FridgeSimParams;
  sim: ReturnType<typeof computeFridgeSim>;
  lang: Lang;
  selectedSub: FridgeSubId;
  onSelectSub: (id: FridgeSubId) => void;
}> = ({ params, sim, lang, selectedSub, onSelectSub }) => {
  const t = useAnimPhase(1);
  const activeSub = FRIDGE_SUBSYSTEMS.find((s) => s.id === selectedSub) ?? FRIDGE_SUBSYSTEMS[0];

  const pins: HotspotPin<FridgeSubId>[] = [
    {
      id: 'evap',
      x: 49,
      y: 20,
      code: 'EVAP',
      liveText: sim.fanOn ? 'FAN ON' : `${params.freezerTempC.toFixed(0)}°C`,
      tone: params.fault === 'fan-jam' ? 'fault' : sim.fanOn ? 'info' : 'idle',
      ariaLabel: tr(lang, 'Évaporateur & ventilateur', 'المبخّر والمروحة', 'Evaporator & fan'),
    },
    {
      id: 'defrost',
      x: 51.5,
      y: 29,
      code: 'DEF',
      liveText: params.fault === 'defrost-heater' ? 'OPEN' : sim.defrostHeaterOn ? '210 W' : 'OFF',
      tone: params.fault === 'defrost-heater' ? 'fault' : sim.defrostHeaterOn ? 'warn' : 'idle',
      ariaLabel: tr(lang, 'Résistance de dégivrage', 'سخّان إذابة الجليد', 'Defrost heater'),
    },
    {
      id: 'door',
      x: 50,
      y: 36,
      code: 'LED',
      liveText: params.doorClosed ? 'FERMÉ' : 'OUVERT',
      tone: !params.doorClosed ? 'warn' : 'active',
      ariaLabel: tr(lang, 'Contact porte & LED', 'مفتاح الباب وإضاءة LED', 'Door switch & LED'),
    },
    {
      id: 'ntc',
      x: 42,
      y: 50,
      code: 'NTC',
      liveText: params.fault === 'ntc-fridge' ? 'OPEN' : `+${params.fridgeTempC.toFixed(1)}°C`,
      tone: params.fault === 'ntc-fridge' ? 'fault' : 'info',
      ariaLabel: tr(lang, 'Sondes CTN (frigo / congél.)', 'حسّاسات الحرارة CTN', 'NTC temperature probes'),
    },
    {
      id: 'condenser',
      x: 69,
      y: 41,
      code: 'COND',
      liveText: `${sim.condenserTempC}°C`,
      tone: params.fault === 'gas-leak' ? 'fault' : sim.freqHz > 0 ? 'warn' : 'idle',
      ariaLabel: tr(lang, 'Condenseur arrière', 'المكثّف الخلفي', 'Rear condenser coil'),
    },
    {
      id: 'capillary',
      x: 65.5,
      y: 54,
      code: 'CAP',
      liveText: sim.freqHz > 0 ? 'R600a' : 'STOP',
      tone: params.fault === 'gas-leak' ? 'fault' : sim.freqHz > 0 ? 'info' : 'idle',
      ariaLabel: tr(lang, 'Tube capillaire (détente)', 'الأنبوب الشعري (التمدد)', 'Capillary expansion tube'),
    },
    {
      id: 'ipm',
      x: 43,
      y: 84,
      code: 'IPM',
      liveText: params.fault === 'ipm-fault' ? 'F01' : `${sim.freqHz} Hz`,
      tone: params.fault === 'ipm-fault' ? 'fault' : sim.freqHz > 0 ? 'active' : 'idle',
      ariaLabel: tr(lang, 'Carte Inverter IPM (6 IGBT)', 'وحدة القدرة IPM (6 IGBT)', 'IPM inverter board'),
    },
    {
      id: 'compressor',
      x: 56.5,
      y: 84.5,
      code: 'COMP',
      liveText: params.fault === 'compressor-lock' ? 'LOCK' : `${sim.compPowerW} W`,
      tone: params.fault === 'compressor-lock' ? 'fault' : sim.freqHz > 0 ? 'active' : 'idle',
      ariaLabel: tr(lang, 'Compresseur BLDC Inverter', 'ضاغط BLDC إنفرتر', 'BLDC inverter compressor'),
    },
  ];

  const liveReadoutMap: Record<FridgeSubId, { text: string; tone: PinTone }> = {
    evap: { text: params.fault === 'fan-jam' ? 'F05 · FAN' : `${params.freezerTempC.toFixed(1)} °C`, tone: params.fault === 'fan-jam' ? 'fault' : sim.fanOn ? 'info' : 'idle' },
    defrost: { text: params.fault === 'defrost-heater' ? 'F03 · OPEN' : sim.defrostHeaterOn ? '210 W · ON' : 'OFF', tone: params.fault === 'defrost-heater' ? 'fault' : sim.defrostHeaterOn ? 'warn' : 'idle' },
    door: { text: params.doorClosed ? tr(lang, 'Porte fermée', 'الباب مغلق', 'Closed') : tr(lang, 'Porte ouverte', 'الباب مفتوح', 'Open'), tone: !params.doorClosed ? 'warn' : 'active' },
    ntc: { text: params.fault === 'ntc-fridge' ? 'F04 · OPEN' : `+${params.fridgeTempC.toFixed(1)} °C`, tone: params.fault === 'ntc-fridge' ? 'fault' : 'info' },
    condenser: { text: `${sim.condenserTempC} °C`, tone: params.fault === 'gas-leak' ? 'fault' : sim.freqHz > 0 ? 'warn' : 'idle' },
    capillary: { text: params.fault === 'gas-leak' ? 'F06 · GAZ' : sim.freqHz > 0 ? 'Détente R600a' : 'Égalisation', tone: params.fault === 'gas-leak' ? 'fault' : sim.freqHz > 0 ? 'info' : 'idle' },
    ipm: { text: params.fault === 'ipm-fault' ? 'F01 · IPM' : `${sim.freqHz} Hz · 325 V`, tone: params.fault === 'ipm-fault' ? 'fault' : sim.freqHz > 0 ? 'active' : 'idle' },
    compressor: { text: params.fault === 'compressor-lock' ? 'F02 · LOCK' : `${sim.compPowerW} W · ${sim.freqHz} Hz`, tone: params.fault === 'compressor-lock' ? 'fault' : sim.freqHz > 0 ? 'active' : 'idle' },
  };

  return (
    <CadViewportFrame
      title={tr(lang, 'Coupe studio CAO — réfrigérateur Inverter R600a', 'مقطع هندسي — ثلاجة إنفرتر R600a', 'Studio CAD cutaway — Inverter fridge (R600a)')}
      badgeText={sim.errorCode ?? `${sim.freqHz} Hz`}
      badgeTone={sim.errorCode ? 'fault' : sim.freqHz > 0 ? 'ok' : 'live'}
      footer={
        <CadSelectionBar
          code={activeSub.code}
          label={activeSub.label[lang]}
          liveText={liveReadoutMap[selectedSub].text}
          nominal={activeSub.nominal[lang]}
          tone={liveReadoutMap[selectedSub].tone}
          errorCode={sim.errorCode}
          errorMsg={tr(lang, 'Anomalie système frigorifique / Inverter', 'عطل في نظام التبريد أو الإنفرتر', 'Refrigeration / Inverter fault')}
        />
      }
    >
      <InteractiveCadStage
        imageSrc={fridgeImg}
        alt={tr(lang, 'Coupe studio CAO d’un réfrigérateur Inverter R600a', 'مقطع هندسي لثلاجة إنفرتر R600a', 'Studio CAD cutaway of an Inverter R600a refrigerator')}
        fallbackTitle={tr(lang, 'Coupe réfrigérateur Inverter', 'مقطع ثلاجة إنفرتر', 'Inverter fridge cutaway')}
        pins={pins}
        selectedId={selectedSub}
        onSelect={onSelectSub}
        hudTag={
          <div className="px-2 py-1 rounded bg-slate-950/78 backdrop-blur-md border border-white/20 text-[10px] font-mono tabular-nums text-sky-200 flex items-center gap-2">
            <span>{params.freezerTempC.toFixed(1)} °C</span>
            <span className="text-emerald-300">+{params.fridgeTempC.toFixed(1)} °C</span>
            <span className="text-amber-300">{sim.freqHz} Hz</span>
            <span className={params.frostPct > 55 ? 'text-cyan-200 font-bold' : 'text-slate-300'}>
              {Math.round(params.frostPct)}% ❄
            </span>
          </div>
        }
        overlay={
          <>
            <defs>
              <radialGradient id="fr-def-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fb923c" stopOpacity="0.88" />
                <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="fr-led-glow" cx="50%" cy="0%" r="100%">
                <stop offset="0%" stopColor="#fef9c3" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#fef9c3" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Frost tint proportional to frostPct */}
            {params.frostPct > 30 && (
              <rect
                x="162"
                y="40"
                width="68"
                height="40"
                rx="3"
                fill="#bae6fd"
                opacity={Math.min(0.45, (params.frostPct - 25) / 140)}
              />
            )}

            {/* Evaporator fan spinning halo centered inside duct shroud */}
            {sim.fanOn && (
              <circle
                cx="241"
                cy="61"
                r="12"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="1.9"
                strokeDasharray="7 5"
                transform={`rotate(${(t * 360) % 360} 241 61)`}
                opacity="0.88"
              />
            )}

            {/* Authentic Multi-Airflow chilled path: across evaporator -> down right diffuser column -> left out louver vents */}
            {sim.fanOn && (
              <>
                {/* Cold air blown left-to-right across finned freezer evaporator */}
                {[55, 65, 75].map((ey, i) => (
                  <path
                    key={ey}
                    d={`M166,${ey} L228,${ey}`}
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="1.5"
                    strokeDasharray="5 6"
                    strokeLinecap="round"
                    opacity="0.62"
                  >
                    <animate attributeName="stroke-dashoffset" from="22" to="0" dur={`${0.62 + i * 0.08}s`} repeatCount="indefinite" />
                  </path>
                ))}
                {/* Downward cold flow inside actual right vertical multi-airflow diffuser column */}
                <path
                  d="M240,114 L240,180"
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth="2.6"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                  opacity="0.82"
                >
                  <animate attributeName="stroke-dashoffset" from="24" to="0" dur="0.58s" repeatCount="indefinite" />
                </path>
                {/* Chilled air jets blowing LEFT out of the vertical diffuser vents across fridge & crisper */}
                {[124, 142, 162, 178].map((vy, i) => (
                  <path
                    key={vy}
                    d={`M237,${vy} Q${204},${vy + (i === 3 ? 6 : -3)} ${166},${vy + (i === 3 ? 12 : 2)}`}
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="1.7"
                    strokeDasharray="6 7"
                    strokeLinecap="round"
                    opacity="0.68"
                  >
                    <animate attributeName="stroke-dashoffset" from="26" to="0" dur={`${0.75 + i * 0.07}s`} repeatCount="indefinite" />
                  </path>
                ))}
              </>
            )}

            {/* Overhead LED warm wash when door is opened */}
            {!params.doorClosed && (
              <ellipse cx="200" cy="128" rx="46" ry="38" fill="url(#fr-led-glow)" />
            )}

            {/* Defrost heater amber glow */}
            {sim.defrostHeaterOn && (
              <ellipse cx="205" cy="87" rx="34" ry="8" fill="url(#fr-def-glow)" opacity={0.8 + Math.sin(t * 5) * 0.15} />
            )}

            {/* Condenser rising warm convection wisps when rejecting heat */}
            {sim.freqHz > 0 && params.fault !== 'gas-leak' &&
              [268, 273, 278].map((hx, i) => (
                <path
                  key={hx}
                  d={`M${hx},78 Q${hx + Math.sin(t * 4 + i) * 2.5},58 ${hx},36`}
                  fill="none"
                  stroke="#f97316"
                  strokeWidth="1.4"
                  strokeDasharray="4 4"
                  opacity="0.68"
                />
              ))}

            {/* Complete closed R600a thermodynamic loop traced pixel-for-pixel on copper tubes */}
            {sim.freqHz > 0 && (
              <>
                {/* 1. Hot gas discharge: compressor -> rear exterior condenser serpentine */}
                <path
                  d="M242,254 Q260,250 268,236 L274,214 L274,56 Q271,48 268,56"
                  fill="none"
                  stroke={params.fault === 'gas-leak' ? '#fb7185' : '#f97316'}
                  strokeWidth="2.1"
                  strokeDasharray="5 6"
                  strokeLinecap="round"
                  opacity="0.86"
                >
                  <animate attributeName="stroke-dashoffset" from="22" to="0" dur={sim.freqHz > 80 ? '0.42s' : '0.82s'} repeatCount="indefinite" />
                </path>
                {/* 2. Liquid line down through filter-drier (262,165) into capillary spiral (257,204) */}
                <path
                  d="M268,62 L268,94 Q268,100 262,108 L262,190 C250,192 268,198 256,202 C250,205 268,210 256,214"
                  fill="none"
                  stroke={params.fault === 'gas-leak' ? '#fda4af' : '#fbbf24'}
                  strokeWidth="1.8"
                  strokeDasharray="4 6"
                  strokeLinecap="round"
                  opacity="0.82"
                >
                  <animate attributeName="stroke-dashoffset" from="20" to="0" dur={sim.freqHz > 80 ? '0.48s' : '0.92s'} repeatCount="indefinite" />
                </path>
                {/* 3. Cold expanded R600a mist rising into freezer mullion entry (241,100) */}
                <path
                  d="M256,214 L256,192 Q256,100 241,100 L166,84"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="1.8"
                  strokeDasharray="5 6"
                  strokeLinecap="round"
                  opacity={params.fault === 'gas-leak' ? 0.25 : 0.84}
                >
                  <animate attributeName="stroke-dashoffset" from="22" to="0" dur={sim.freqHz > 80 ? '0.48s' : '0.92s'} repeatCount="indefinite" />
                </path>
                {/* Subtle pulsing BLDC compressor dome ring */}
                <circle
                  cx="226"
                  cy="253"
                  r={18 + Math.sin(t * (6 + sim.freqHz * 0.14)) * 1.4}
                  fill="none"
                  stroke={params.fault === 'compressor-lock' ? '#f43f5e' : '#34d399'}
                  strokeWidth="1.3"
                  opacity={params.fault === 'gas-leak' ? 0.82 : 0.45}
                />
              </>
            )}
          </>
        }
      />
    </CadViewportFrame>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// 3) Micro-ondes & étage HT 4 kV — Coupe studio CAO photo-réaliste interactive
// ─────────────────────────────────────────────────────────────────────────────
export const MicrowaveCutaway: React.FC<{
  params: MicroSimParams;
  sim: ReturnType<typeof computeMicroSim>;
  lang: Lang;
  selectedSub: MicroSubId;
  onSelectSub: (id: MicroSubId) => void;
}> = ({ params, sim, lang, selectedSub, onSelectSub }) => {
  const t = useAnimPhase(1);
  const doorOk = params.doorClosed && params.fault !== 'door-switch';
  const activeSub = MICRO_SUBSYSTEMS.find((s) => s.id === selectedSub) ?? MICRO_SUBSYSTEMS[0];

  const pins: HotspotPin<MicroSubId>[] = [
    {
      id: 'grill',
      x: 35,
      y: 18,
      code: 'GRL',
      liveText: sim.grillOn ? '1050 W' : 'OFF',
      tone: sim.grillOn ? 'warn' : 'idle',
      ariaLabel: tr(lang, 'Résistance gril quartz', 'شواية الكوارتز', 'Quartz grill element'),
    },
    {
      id: 'turntable',
      x: 35,
      y: 66,
      code: 'M1',
      liveText: params.fault === 'turntable-jam' ? 'JAM' : `${Math.round(params.foodTempC)}°C`,
      tone: params.fault === 'turntable-jam' ? 'fault' : sim.turntableOn ? 'info' : 'idle',
      ariaLabel: tr(lang, 'Plateau tournant', 'الطبق الدوّار', 'Turntable drive'),
    },
    {
      id: 'waveguide',
      x: 54.5,
      y: 46,
      code: 'WG1',
      liveText: sim.hvOn ? '2.45 GHz' : 'MICA',
      tone: sim.hvOn ? 'warn' : 'idle',
      ariaLabel: tr(lang, 'Guide d’ondes & mica', 'دليل الموجات والميكا', 'Waveguide & mica cover'),
    },
    {
      id: 'door',
      x: 62,
      y: 27,
      code: 'SW3',
      liveText: doorOk ? 'SYNC' : 'OPEN',
      tone: params.fault === 'door-switch' ? 'fault' : doorOk ? 'active' : 'warn',
      ariaLabel: tr(lang, 'Micro-interrupteurs (×3)', 'مفاتيح أمان الباب (×3)', 'Door microswitches (×3)'),
    },
    {
      id: 'fan',
      x: 76,
      y: 15.5,
      code: 'FAN',
      liveText: sim.fanOn ? 'ON' : 'OFF',
      tone: sim.fanOn ? 'info' : 'idle',
      ariaLabel: tr(lang, 'Ventilateur refroidissement', 'مروحة التبريد', 'Cooling fan'),
    },
    {
      id: 'magnetron',
      x: 69,
      y: 49,
      code: 'MAG',
      liveText: params.fault === 'magnetron-open' ? 'E03' : sim.hvOn ? '−4 kV' : 'OFF',
      tone: params.fault === 'magnetron-open' || params.fault === 'thermal-klixon' ? 'fault' : sim.hvOn ? 'warn' : 'idle',
      ariaLabel: tr(lang, 'Magnétron 2,45 GHz', 'الماغنترون 2.45 GHz', '2.45 GHz magnetron'),
    },
    {
      id: 'mot',
      x: 66,
      y: 72,
      code: 'T1',
      liveText: sim.hvOn ? '2.1 kV~' : params.fault === 'hv-diode-short' ? 'SURCH!' : 'OFF',
      tone: params.fault === 'hv-diode-short' || params.fault === 'thermal-klixon' ? 'fault' : sim.hvOn ? 'warn' : 'idle',
      ariaLabel: tr(lang, 'Transformateur HT (MOT)', 'محوّل الجهد العالي MOT', 'HV transformer (MOT)'),
    },
    {
      id: 'hvcap',
      x: 80.5,
      y: 60,
      code: 'C/D',
      liveText: params.fault === 'hv-fuse' ? 'FUSE!' : params.fault === 'hv-diode-short' ? 'SHORT!' : sim.hvOn ? '−4 kVpk' : '1 µF',
      tone: params.fault === 'hv-fuse' || params.fault === 'hv-diode-short' ? 'fault' : sim.hvOn ? 'warn' : 'idle',
      ariaLabel: tr(lang, 'Condensateur & diode HT', 'مكثّف ودايود الجهد العالي', 'HV capacitor & diode'),
    },
  ];

  const liveReadoutMap: Record<MicroSubId, { text: string; tone: PinTone }> = {
    grill: { text: sim.grillOn ? '1050 W · ON' : 'OFF', tone: sim.grillOn ? 'warn' : 'idle' },
    turntable: { text: params.fault === 'turntable-jam' ? 'E06 · JAM' : `${Math.round(params.foodTempC)} °C`, tone: params.fault === 'turntable-jam' ? 'fault' : sim.turntableOn ? 'info' : 'idle' },
    waveguide: { text: sim.hvOn ? '2.45 GHz ON' : 'Veille', tone: sim.hvOn ? 'warn' : 'idle' },
    door: { text: doorOk ? tr(lang, '3 contacts OK', '3 مفاتيح متزامنة', '3 switches OK') : 'E04 / OPEN', tone: params.fault === 'door-switch' ? 'fault' : doorOk ? 'active' : 'warn' },
    fan: { text: sim.fanOn ? '230 V~ ON' : 'OFF', tone: sim.fanOn ? 'info' : 'idle' },
    magnetron: { text: params.fault === 'magnetron-open' ? 'E03 · OPEN' : sim.hvOn ? '2.45 GHz · −4 kV' : 'OFF', tone: params.fault === 'magnetron-open' || params.fault === 'thermal-klixon' ? 'fault' : sim.hvOn ? 'warn' : 'idle' },
    mot: { text: params.fault === 'hv-diode-short' ? 'E02 · SURCH.' : sim.hvOn ? '230 → 2100 V~' : 'OFF', tone: params.fault === 'hv-diode-short' || params.fault === 'thermal-klixon' ? 'fault' : sim.hvOn ? 'warn' : 'idle' },
    hvcap: { text: params.fault === 'hv-fuse' ? 'E01 · FUSE' : params.fault === 'hv-diode-short' ? 'E02 · SHORT' : sim.hvOn ? '−4000 Vpk' : '1 µF / 12 kV', tone: params.fault === 'hv-fuse' || params.fault === 'hv-diode-short' ? 'fault' : sim.hvOn ? 'warn' : 'idle' },
  };

  return (
    <CadViewportFrame
      title={tr(lang, 'Coupe studio CAO — micro-ondes & étage HT', 'مقطع هندسي — الميكروويف والجهد العالي', 'Studio CAD cutaway — microwave & 4 kV stage')}
      badgeText={sim.errorCode ?? (sim.hvOn ? '2.45 GHz ON' : `${Math.round(params.foodTempC)} °C`)}
      badgeTone={sim.errorCode ? 'fault' : sim.hvOn ? 'live' : 'ok'}
      footer={
        <CadSelectionBar
          code={activeSub.code}
          label={activeSub.label[lang]}
          liveText={liveReadoutMap[selectedSub].text}
          nominal={activeSub.nominal[lang]}
          tone={liveReadoutMap[selectedSub].tone}
          errorCode={sim.errorCode}
          errorMsg={tr(lang, 'Sécurité ou panne sur l’étage HT / micro-ondes', 'عطل أو حماية في دائرة الميكروويف', 'Microwave / HV safety fault')}
        />
      }
    >
      <InteractiveCadStage
        imageSrc={microwaveImg}
        alt={tr(lang, 'Coupe studio CAO d’un micro-ondes et étage haute tension 4 kV', 'مقطع هندسي لفرن ميكروويف ودارة الجهد العالي', 'Studio CAD cutaway of a microwave oven and 4 kV high-voltage stage')}
        fallbackTitle={tr(lang, 'Coupe micro-ondes & HT', 'مقطع الميكروويف', 'Microwave & HV cutaway')}
        pins={pins}
        selectedId={selectedSub}
        onSelect={onSelectSub}
        hudTag={
          <div className="px-2 py-1 rounded bg-slate-950/78 backdrop-blur-md border border-white/20 text-[10px] font-mono tabular-nums flex items-center gap-2">
            <span className={sim.hvOn ? 'text-amber-300 font-bold' : 'text-slate-300'}>
              {sim.hvOn ? '⚠ −4000 Vpk' : '0 V HT'}
            </span>
            <span className="text-sky-300">{Math.round(params.foodTempC)} °C</span>
          </div>
        }
        overlay={
          <>
            <defs>
              <radialGradient id="mw-grill-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fde047" stopOpacity="0.65" />
                <stop offset="50%" stopColor="#f97316" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="mw-fan-cavity" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#0f172a" />
                <stop offset="78%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#020617" />
              </radialGradient>
              <linearGradient id="mw-blade-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#e2e8f0" />
                <stop offset="52%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#475569" />
              </linearGradient>
              <radialGradient id="mw-hub-grad" cx="35%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#f1f5f9" />
                <stop offset="70%" stopColor="#cbd5e1" />
                <stop offset="100%" stopColor="#64748b" />
              </radialGradient>
              <clipPath id="mw-fan-clip">
                <circle cx="304.5" cy="84.5" r="25.2" />
              </clipPath>
            </defs>

            {/* Dim top quartz glow subtly when grill is OFF; radiate downward IR heat when ON */}
            {!sim.grillOn && (
              <rect x="82" y="65" width="126" height="17" rx="6" fill="#0f172a" opacity="0.5" />
            )}
            {sim.grillOn && (
              <>
                <ellipse cx="144" cy="74" rx="66" ry="20" fill="url(#mw-grill-glow)" opacity={0.78 + Math.sin(t * 6) * 0.16} />
                {[104, 128, 152, 176].map((rx, i) => (
                  <path
                    key={rx}
                    d={`M${rx},86 Q${rx + Math.sin(t * 5 + i) * 3},124 ${rx},166`}
                    fill="none"
                    stroke="#fb923c"
                    strokeWidth="1.6"
                    strokeDasharray="5 6"
                    strokeLinecap="round"
                    opacity="0.62"
                  >
                    <animate attributeName="stroke-dashoffset" from="22" to="0" dur="0.72s" repeatCount="indefinite" />
                  </path>
                ))}
              </>
            )}

            {/* 2.45 GHz expanding electromagnetic standing waves originating directly from mica waveguide (214,138) */}
            {sim.hvOn &&
              [
                'M214,138 Q182,114 146,120 T82,112',
                'M214,138 Q184,138 148,144 T80,142',
                'M214,138 Q182,162 146,166 T82,168',
              ].map((d, idx) => (
                <path
                  key={idx}
                  d={d}
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth="2.1"
                  strokeDasharray="7 5"
                  strokeLinecap="round"
                  opacity="0.86"
                >
                  <animate attributeName="stroke-dashoffset" from="24" to="0" dur={`${0.48 + idx * 0.05}s`} repeatCount="indefinite" />
                </path>
              ))}

            {/* RF emission pulse traveling from magnetron stem through body into waveguide mica */}
            {sim.hvOn && (
              <path
                d="M312,147 L220,147"
                fill="none"
                stroke="#fde047"
                strokeWidth="2.2"
                strokeDasharray="5 5"
                strokeLinecap="round"
                opacity="0.85"
              >
                <animate attributeName="stroke-dashoffset" from="20" to="0" dur="0.34s" repeatCount="indefinite" />
              </path>
            )}

            {/* Gentle rising food steam when hot */}
            {params.foodTempC > 46 &&
              [128, 140, 152].map((sx, i) => (
                <path
                  key={sx}
                  d={`M${sx},174 Q${sx + Math.sin(t * 3.5 + i) * 4},154 ${sx},132`}
                  fill="none"
                  stroke="#f8fafc"
                  strokeWidth="1.4"
                  strokeDasharray="4 4"
                  opacity="0.52"
                />
              ))}

            {/* Turntable rotation indicator ring */}
            {sim.turntableOn && (
              <ellipse
                cx="140"
                cy="214"
                rx="48"
                ry="5"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="1.4"
                strokeDasharray="8 6"
                opacity="0.7"
              >
                <animate attributeName="stroke-dashoffset" from="0" to="28" dur="1.4s" repeatCount="indefinite" />
              </ellipse>
            )}

            {/* Real rotating 11-blade cooling turbine inside the exact microwave fan shroud */}
            <g clipPath="url(#mw-fan-clip)">
              <circle cx="304.5" cy="84.5" r="25.5" fill="url(#mw-fan-cavity)" />
              <g transform={`rotate(${sim.fanOn ? (t * 620) % 360 : 0} 304.5 84.5)`}>
                {Array.from({ length: 11 }).map((_, idx) => (
                  <path
                    key={idx}
                    d="M304.5,76 Q313.5,69 318.5,59.5 Q311,60.5 304.5,68 Q299,70 301.5,76 Z"
                    fill="url(#mw-blade-grad)"
                    stroke="#334155"
                    strokeWidth="0.35"
                    transform={`rotate(${(idx * 360) / 11} 304.5 84.5)`}
                  />
                ))}
              </g>
              {sim.fanOn && (
                <circle
                  cx="304.5"
                  cy="84.5"
                  r="21"
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="6"
                  strokeDasharray="12 10"
                  transform={`rotate(${(t * 980) % 360} 304.5 84.5)`}
                  opacity="0.16"
                />
              )}
              <circle cx="304.5" cy="84.5" r="9.2" fill="url(#mw-hub-grad)" stroke="#475569" strokeWidth="0.6" />
              <circle cx="304.5" cy="84.5" r="7" fill="none" stroke="#94a3b8" strokeWidth="0.5" opacity="0.65" />
            </g>

            {/* Cooling fan airflow streaks cooling magnetron fins below */}
            {sim.fanOn && (
              <>
                <circle
                  cx="304.5"
                  cy="84.5"
                  r="25.6"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="1.4"
                  strokeDasharray="9 7"
                  transform={`rotate(${(t * 440) % 360} 304.5 84.5)`}
                  opacity="0.72"
                />
                {[284, 304, 324].map((fx, i) => (
                  <path
                    key={fx}
                    d={`M${fx},112 L${fx - 12},134`}
                    fill="none"
                    stroke="#7dd3fc"
                    strokeWidth="1.5"
                    strokeDasharray="4 5"
                    strokeLinecap="round"
                    opacity="0.68"
                  >
                    <animate attributeName="stroke-dashoffset" from="18" to="0" dur={`${0.46 + i * 0.06}s`} repeatCount="indefinite" />
                  </path>
                ))}
              </>
            )}

            {/* Exact HV doubler electrical path: MOT T1 -> Fuse -> HV Cap -> HV Diode -> Magnetron stem */}
            {sim.hvOn && (
              <>
                <rect
                  x="232"
                  y="186"
                  width="112"
                  height="56"
                  rx="4"
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="1.3"
                  strokeDasharray="6 4"
                  opacity={0.48 + Math.sin(t * 8) * 0.2}
                />
                <path
                  d="M276,194 L307,194 L307,232 L328,232 L328,194 L328,169 L316,147"
                  fill="none"
                  stroke="#fde047"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.92"
                >
                  <animate attributeName="stroke-dashoffset" from="20" to="0" dur="0.44s" repeatCount="indefinite" />
                </path>
              </>
            )}

            {/* Triple door interlock live LED dots placed directly on the 3 red plunger actuators */}
            {[61, 80, 100].map((sy) => (
              <circle
                key={sy}
                cx="236"
                cy={sy}
                r="2.4"
                fill={params.fault === 'door-switch' ? '#ef4444' : doorOk ? '#22c55e' : '#f59e0b'}
                opacity="0.95"
              />
            ))}

            {/* Warm bowl thermal sheen when food is heated above 50 °C */}
            {params.foodTempC > 50 && (
              <ellipse
                cx="140"
                cy="185"
                rx="32"
                ry="8"
                fill="#fb923c"
                opacity={Math.min(0.45, (params.foodTempC - 48) / 100)}
              />
            )}
          </>
        }
      />
    </CadViewportFrame>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// 4) Climatiseur Inverter R32 — Coupe studio CAO photo-réaliste interactive
// ─────────────────────────────────────────────────────────────────────────────
export const AcCutaway: React.FC<{
  params: AcSimParams;
  sim: ReturnType<typeof computeAcSim>;
  lang: Lang;
  selectedSub: AcSubId;
  onSelectSub: (id: AcSubId) => void;
}> = ({ params, sim, lang, selectedSub, onSelectSub }) => {
  const t = useAnimPhase(1);
  const isHeat = params.mode === 'heat' && params.fault !== 'fourway-valve';
  const airColor = isHeat ? '#f97316' : params.mode === 'dry' ? '#14b8a6' : '#0284c7';
  const activeSub = AC_SUBSYSTEMS.find((s) => s.id === selectedSub) ?? AC_SUBSYSTEMS[0];

  const pins: HotspotPin<AcSubId>[] = [
    {
      id: 'indoor',
      x: 24.5,
      y: 23,
      code: 'UI',
      liveText: sim.indoorFanOn ? `${Math.round(sim.indoorCoilC)}°C` : 'OFF',
      tone: sim.indoorFanOn ? (isHeat ? 'warn' : 'info') : 'idle',
      ariaLabel: tr(lang, 'Unité intérieure (turbine)', 'الوحدة الداخلية (المروحة)', 'Indoor unit (blower)'),
    },
    {
      id: 'ntc',
      x: 36.5,
      y: 26,
      code: 'NTC',
      liveText: params.fault === 'sensor-room' ? 'E2' : `${params.roomTempC.toFixed(1)}°C`,
      tone: params.fault === 'sensor-room' || params.fault === 'comm-error' ? 'fault' : 'active',
      ariaLabel: tr(lang, 'Sondes CTN (pièce / tube)', 'حسّاسات الحرارة CTN', 'NTC room & coil probes'),
    },
    {
      id: 'louver',
      x: 18,
      y: 41,
      code: 'SWG',
      liveText: isHeat ? 'BAS' : 'HAUT',
      tone: sim.indoorFanOn ? (isHeat ? 'warn' : 'info') : 'idle',
      ariaLabel: tr(lang, 'Volet motorisé (Swing)', 'ريشة توجيه الهواء', 'Motorized louver'),
    },
    {
      id: 'outdoor',
      x: 63.5,
      y: 35.5,
      code: 'UE',
      liveText: params.fault === 'outdoor-fan' ? 'E3' : sim.outdoorFanOn ? 'ON' : 'OFF',
      tone: params.fault === 'outdoor-fan' ? 'fault' : sim.outdoorFanOn ? 'info' : 'idle',
      ariaLabel: tr(lang, 'Unité extérieure (hélice)', 'الوحدة الخارجية (المكثّف)', 'Outdoor unit (condenser)'),
    },
    {
      id: 'ipm',
      x: 86,
      y: 28,
      code: 'IPM',
      liveText: params.fault === 'ipm-overcurrent' ? 'P0' : `${sim.compFreqHz} Hz`,
      tone: params.fault === 'ipm-overcurrent' || params.fault === 'comm-error' ? 'fault' : sim.compFreqHz > 0 ? 'active' : 'idle',
      ariaLabel: tr(lang, 'Carte Inverter + PFC', 'لوحة الإنفرتر + PFC', 'Inverter + PFC PCB'),
    },
    {
      id: 'fourway',
      x: 86,
      y: 47,
      code: 'V4V',
      liveText: isHeat ? 'CHAUD' : 'FROID',
      tone: params.fault === 'fourway-valve' ? 'fault' : isHeat ? 'warn' : 'info',
      ariaLabel: tr(lang, 'Vanne d’inversion 4 voies', 'الصمّام الرباعي العاكس', '4-way reversing valve'),
    },
    {
      id: 'exv',
      x: 75.5,
      y: 72,
      code: 'EXV',
      liveText: `${sim.exvSteps} pas`,
      tone: params.fault === 'low-refrigerant' ? 'fault' : sim.compFreqHz > 0 ? 'info' : 'idle',
      ariaLabel: tr(lang, 'Détendeur électronique', 'صمّام التمدّد الإلكتروني', 'Electronic expansion valve'),
    },
    {
      id: 'compressor',
      x: 87,
      y: 73,
      code: 'COMP',
      liveText: `${sim.compPowerW} W`,
      tone: params.fault === 'ipm-overcurrent' ? 'fault' : sim.compFreqHz > 0 ? 'active' : 'idle',
      ariaLabel: tr(lang, 'Compresseur BLDC Inverter', 'ضاغط BLDC إنفرتر', 'BLDC inverter compressor'),
    },
  ];

  const liveReadoutMap: Record<AcSubId, { text: string; tone: PinTone }> = {
    indoor: { text: sim.indoorFanOn ? `${Math.round(sim.indoorCoilC)} °C batterie` : 'OFF', tone: sim.indoorFanOn ? (isHeat ? 'warn' : 'info') : 'idle' },
    ntc: { text: params.fault === 'sensor-room' ? 'E2 · OPEN' : params.fault === 'comm-error' ? 'E1 · COMM' : `${params.roomTempC.toFixed(1)} °C`, tone: params.fault === 'sensor-room' || params.fault === 'comm-error' ? 'fault' : 'active' },
    louver: { text: isHeat ? tr(lang, 'Flux vers sol', 'نحو الأسفل', 'Downward') : tr(lang, 'Flux horizontal', 'أفقي بارد', 'Horizontal'), tone: sim.indoorFanOn ? (isHeat ? 'warn' : 'info') : 'idle' },
    outdoor: { text: params.fault === 'outdoor-fan' ? 'E3 · JAM' : sim.outdoorFanOn ? '55 W · ON' : 'OFF', tone: params.fault === 'outdoor-fan' ? 'fault' : sim.outdoorFanOn ? 'info' : 'idle' },
    ipm: { text: params.fault === 'ipm-overcurrent' ? 'P0 · OVERCUR.' : `${sim.compFreqHz} Hz · PFC`, tone: params.fault === 'ipm-overcurrent' || params.fault === 'comm-error' ? 'fault' : sim.compFreqHz > 0 ? 'active' : 'idle' },
    fourway: { text: params.fault === 'fourway-valve' ? 'E4 · BLOQUÉ' : isHeat ? 'CHAUD (230 V ON)' : 'FROID (0 V)', tone: params.fault === 'fourway-valve' ? 'fault' : isHeat ? 'warn' : 'info' },
    exv: { text: params.fault === 'low-refrigerant' ? 'E5 · 495 pas' : `${sim.exvSteps} pas`, tone: params.fault === 'low-refrigerant' ? 'fault' : sim.compFreqHz > 0 ? 'info' : 'idle' },
    compressor: { text: `${sim.compFreqHz} Hz · ${sim.compPowerW} W`, tone: params.fault === 'ipm-overcurrent' ? 'fault' : sim.compFreqHz > 0 ? 'active' : 'idle' },
  };

  return (
    <CadViewportFrame
      title={tr(lang, 'Coupe studio CAO — climatiseur Inverter R32', 'مقطع هندسي — مكيّف إنفرتر R32', 'Studio CAD cutaway — Inverter split AC (R32)')}
      badgeText={sim.errorCode ?? `${sim.compFreqHz} Hz`}
      badgeTone={sim.errorCode ? 'fault' : isHeat ? 'live' : 'ok'}
      footer={
        <CadSelectionBar
          code={activeSub.code}
          label={activeSub.label[lang]}
          liveText={liveReadoutMap[selectedSub].text}
          nominal={activeSub.nominal[lang]}
          tone={liveReadoutMap[selectedSub].tone}
          errorCode={sim.errorCode}
          errorMsg={tr(lang, 'Anomalie détectée sur le split Inverter', 'عطل في نظام المكيّف الإنفرتر', 'Inverter AC fault detected')}
        />
      }
    >
      <InteractiveCadStage
        imageSrc={acImg}
        alt={tr(lang, 'Coupe studio CAO d’un climatiseur split Inverter R32', 'مقطع هندسي لمكيّف هواء إنفرتر R32', 'Studio CAD cutaway of an Inverter R32 split air conditioner')}
        fallbackTitle={tr(lang, 'Coupe climatiseur Inverter', 'مقطع مكيّف إنفرتر', 'Inverter AC cutaway')}
        pins={pins}
        selectedId={selectedSub}
        onSelect={onSelectSub}
        hudTag={
          <div className="px-2 py-1 rounded bg-slate-950/78 backdrop-blur-md border border-white/20 text-[10px] font-mono tabular-nums flex items-center gap-2">
            <span className={isHeat ? 'text-amber-300 font-bold' : 'text-sky-300 font-bold'}>
              {sim.meta.label[lang]}
            </span>
            <span className="text-emerald-300">{sim.compFreqHz} Hz</span>
            <span className="text-slate-300">{sim.exvSteps} pas</span>
          </div>
        }
        overlay={
          <>
            <defs>
              <pattern id="ac-cond-fins" width="4" height="2.4" patternUnits="userSpaceOnUse">
                <rect width="4" height="2.4" fill="#1e293b" />
                <line x1="0" y1="0.8" x2="4" y2="0.8" stroke="#475569" strokeWidth="0.6" />
                <line x1="1.8" y1="0" x2="1.8" y2="2.4" stroke="#0f172a" strokeWidth="0.45" opacity="0.65" />
              </pattern>
              <linearGradient id="ac-blade-metal" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#e2e8f0" />
                <stop offset="42%" stopColor="#cbd5e1" />
                <stop offset="76%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#64748b" />
              </linearGradient>
              <radialGradient id="ac-hub-metal" cx="35%" cy="32%" r="68%">
                <stop offset="0%" stopColor="#f1f5f9" />
                <stop offset="65%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#475569" />
              </radialGradient>
              <radialGradient id="ac-shroud-shade" cx="50%" cy="50%" r="50%">
                <stop offset="72%" stopColor="#020617" stopOpacity="0" />
                <stop offset="100%" stopColor="#020617" stopOpacity="0.45" />
              </radialGradient>
              <clipPath id="ac-fan-clip">
                <ellipse cx="253.5" cy="165.5" rx="45.2" ry="47.2" />
              </clipPath>
            </defs>

            {/* Soft thermal sheen inside indoor unit V-coil (cool blue / heat amber) */}
            {sim.compFreqHz > 0 && (
              <ellipse
                cx="102"
                cy="70"
                rx="36"
                ry="24"
                fill={isHeat ? '#f97316' : '#38bdf8'}
                opacity={0.14 + Math.sin(t * 4) * 0.05}
              />
            )}

            {/* Room return air gently pulled into top of indoor unit */}
            {sim.indoorFanOn &&
              [84, 102, 120].map((ix, i) => (
                <path
                  key={ix}
                  d={`M${ix},22 Q${ix + 2},32 ${ix},42`}
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth="1.4"
                  strokeDasharray="3 4"
                  strokeLinecap="round"
                  opacity="0.6"
                >
                  <animate attributeName="stroke-dashoffset" from="14" to="0" dur={`${0.75 + i * 0.08}s`} repeatCount="indefinite" />
                </path>
              ))}

            {/* Directed conditioned airflow ribbons exiting the actual lower louver slot */}
            {sim.indoorFanOn &&
              [0, 1, 2, 3].map((i) => (
                <path
                  key={i}
                  d={
                    isHeat
                      ? `M${50 + i * 18},128 Q${44 + i * 16},158 ${30 + i * 15},194`
                      : `M${50 + i * 18},128 Q${30 + i * 14},146 ${12 + i * 13},166`
                  }
                  fill="none"
                  stroke={airColor}
                  strokeWidth="2.1"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                  opacity="0.78"
                >
                  <animate attributeName="stroke-dashoffset" from="24" to="0" dur="0.72s" repeatCount="indefinite" />
                </path>
              ))}

            {/* Dual counter-flowing R32 conduit lines traced pixel-for-pixel along the real copper tube & jacket */}
            {sim.compFreqHz > 0 && (
              <>
                {/* Main copper gas line inside conduit + continuing through ODU brass EXV -> 4-way valve -> compressor */}
                <path
                  d="M162,114 L172,114 Q176,114 176,122 L176,222 Q176,232 186,232 L206,232"
                  fill="none"
                  stroke={params.fault === 'low-refrigerant' ? '#fb7185' : isHeat ? '#f97316' : '#38bdf8'}
                  strokeWidth="2.4"
                  strokeDasharray="6 7"
                  strokeLinecap="round"
                  opacity="0.88"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    from={isHeat ? '26' : '0'}
                    to={isHeat ? '0' : '26'}
                    dur={sim.compFreqHz > 75 ? '0.45s' : '0.85s'}
                    repeatCount="indefinite"
                  />
                </path>
                {/* Thin insulated liquid line running parallel right inside conduit */}
                <path
                  d="M162,119 L167,119 Q170,119 170,126 L170,228 Q170,237 179,237 L206,237"
                  fill="none"
                  stroke={params.fault === 'low-refrigerant' ? '#fda4af' : isHeat ? '#38bdf8' : '#f97316'}
                  strokeWidth="1.6"
                  strokeDasharray="5 7"
                  strokeLinecap="round"
                  opacity="0.8"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    from={isHeat ? '0' : '24'}
                    to={isHeat ? '24' : '0'}
                    dur={sim.compFreqHz > 75 ? '0.52s' : '0.92s'}
                    repeatCount="indefinite"
                  />
                </path>
                {/* Outdoor unit internal copper loop: EXV -> V4V brass valve -> compressor & accumulator */}
                <path
                  d="M306,232 L320,232 L323,182 L323,142 L344,142"
                  fill="none"
                  stroke={params.fault === 'low-refrigerant' ? '#fb7185' : isHeat ? '#f97316' : '#38bdf8'}
                  strokeWidth="2"
                  strokeDasharray="5 6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.85"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    from={isHeat ? '22' : '0'}
                    to={isHeat ? '0' : '22'}
                    dur={sim.compFreqHz > 75 ? '0.46s' : '0.88s'}
                    repeatCount="indefinite"
                  />
                </path>
                <path
                  d="M342,192 Q352,182 363,196 L363,238 L350,240"
                  fill="none"
                  stroke={isHeat ? '#38bdf8' : '#fb923c'}
                  strokeWidth="1.7"
                  strokeDasharray="4 6"
                  strokeLinecap="round"
                  opacity="0.82"
                >
                  <animate attributeName="stroke-dashoffset" from="20" to="0" dur={sim.compFreqHz > 75 ? '0.48s' : '0.9s'} repeatCount="indefinite" />
                </path>
              </>
            )}

            {/* Serial communication pulse riding pixel-for-pixel along the real thin green S wire */}
            {params.fault !== 'comm-error' ? (
              <path
                d="M162,110 L176,110 Q183,110 183,120 L183,205 Q183,212 190,212 L206,212"
                fill="none"
                stroke="#34d399"
                strokeWidth="1.8"
                strokeDasharray="4 14"
                strokeLinecap="round"
                opacity="0.95"
              >
                <animate attributeName="stroke-dashoffset" from="36" to="0" dur="1.05s" repeatCount="indefinite" />
              </path>
            ) : (
              <g>
                <line x1="176" y1="158" x2="192" y2="174" stroke="#f43f5e" strokeWidth="3" strokeLinecap="round" />
                <line x1="192" y1="158" x2="176" y2="174" stroke="#f43f5e" strokeWidth="3" strokeLinecap="round" />
              </g>
            )}

            {/* Radial EXV opening progress arc (0–500 steps) around brass expansion valve */}
            {sim.compFreqHz > 0 && (() => {
              const frac = Math.min(1, Math.max(0.05, sim.exvSteps / 500));
              const circ = 2 * Math.PI * 15;
              return (
                <circle
                  cx="302"
                  cy="216"
                  r="15"
                  fill="none"
                  stroke={params.fault === 'low-refrigerant' ? '#f43f5e' : '#a78bfa'}
                  strokeWidth="2.4"
                  strokeDasharray={`${(circ * frac).toFixed(1)} ${circ.toFixed(1)}`}
                  strokeLinecap="round"
                  transform="rotate(-90 302 216)"
                  opacity="0.9"
                />
              );
            })()}

            {/* Real rotating 3-blade brushed-aluminum axial propeller inside the exact outdoor shroud */}
            <g clipPath="url(#ac-fan-clip)">
              {/* Condenser louvered dark coil mesh backing */}
              <ellipse cx="253.5" cy="165.5" rx="45.5" ry="47.5" fill="url(#ac-cond-fins)" />
              <ellipse cx="253.5" cy="165.5" rx="45.5" ry="47.5" fill="url(#ac-shroud-shade)" />

              {/* Rotating 3 broad swept aluminum blades */}
              <g
                transform={`translate(253.5 165.5) scale(0.96 1) rotate(${
                  sim.outdoorFanOn
                    ? (t * (190 + sim.compFreqHz * 2.8)) % 360
                    : 0
                })`}
              >
                {[0, 120, 240].map((a) => (
                  <g key={a} transform={`rotate(${a})`}>
                    <path
                      d="M-4,-10 C-8,-22 -2,-38 14,-40 C28,-38 33,-22 24,-10 C18,-2 11,4 6,6 L-4,2 Z"
                      fill="url(#ac-blade-metal)"
                      stroke="#475569"
                      strokeWidth="0.6"
                      opacity={sim.outdoorFanOn ? 0.94 : 1}
                    />
                    <path
                      d="M-2,-11 C0,-24 8,-34 19,-36"
                      fill="none"
                      stroke="#f8fafc"
                      strokeWidth="0.9"
                      opacity="0.55"
                    />
                  </g>
                ))}
              </g>

              {/* Soft motion-blur shimmer arcs while propeller spins */}
              {sim.outdoorFanOn && (
                <g
                  transform={`translate(253.5 165.5) scale(0.96 1) rotate(${
                    (t * (290 + sim.compFreqHz * 3.8)) % 360
                  })`}
                >
                  {[0, 120, 240].map((a) => (
                    <path
                      key={a}
                      d="M0,-33 A33,33 0 0 1 28,-16"
                      fill="none"
                      stroke="#e2e8f0"
                      strokeWidth="12"
                      strokeLinecap="round"
                      transform={`rotate(${a})`}
                      opacity="0.16"
                    />
                  ))}
                </g>
              )}

              {/* Metallic center rotor hub */}
              <ellipse cx="253.5" cy="165.5" rx="11.2" ry="11.7" fill="url(#ac-hub-metal)" stroke="#334155" strokeWidth="0.7" />
              <ellipse cx="253.5" cy="165.5" rx="8.2" ry="8.6" fill="none" stroke="#e2e8f0" strokeWidth="0.55" opacity="0.55" />
            </g>

            {/* Subtle thermal rim ring showing airflow direction (cool vs heat) */}
            {sim.outdoorFanOn && (
              <ellipse
                cx="253.5"
                cy="165.5"
                rx="46"
                ry="48"
                fill="none"
                stroke={isHeat ? '#38bdf8' : '#f97316'}
                strokeWidth="1.5"
                strokeDasharray="16 14"
                opacity="0.6"
              >
                <animate attributeName="stroke-dashoffset" from="60" to="0" dur={sim.compFreqHz > 75 ? '0.65s' : '1.1s'} repeatCount="indefinite" />
              </ellipse>
            )}

            {/* Subtle rotation arc on indoor cross-flow blower wheel */}
            {sim.indoorFanOn && (
              <ellipse
                cx="124"
                cy="80"
                rx="13.5"
                ry="14.5"
                fill="none"
                stroke={isHeat ? '#fb923c' : '#38bdf8'}
                strokeWidth="1.6"
                strokeDasharray="7 6"
                opacity="0.75"
              >
                <animate attributeName="stroke-dashoffset" from="26" to="0" dur="0.55s" repeatCount="indefinite" />
              </ellipse>
            )}
          </>
        }
      />
    </CadViewportFrame>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// 5) Poste de soudure Inverter MMA (IGBT 160 A) — Coupe studio CAO interactive
// ─────────────────────────────────────────────────────────────────────────────
export const WeldingCutaway: React.FC<{
  params: WeldSimParams;
  sim: ReturnType<typeof computeWeldSim>;
  lang: Lang;
  selectedSub: WeldSubId;
  onSelectSub: (id: WeldSubId) => void;
}> = ({ params, sim, lang, selectedSub, onSelectSub }) => {
  const t = useAnimPhase(1);
  const activeSub = WELD_SUBSYSTEMS.find((s) => s.id === selectedSub) ?? WELD_SUBSYSTEMS[0];

  const pins: HotspotPin<WeldSubId>[] = [
    {
      id: 'mains',
      x: 80,
      y: 25,
      code: 'J1',
      liveText: sim.busOk ? '230 V~' : 'OFF',
      tone: params.fault === 'rectifier-open' || params.fault === 'igbt-short' ? 'fault' : sim.busOk ? 'active' : 'idle',
      ariaLabel: tr(lang, 'Entrée 230 V~ & soft-start', 'مدخل 230 V وبدء ناعم', '230 V~ input & soft-start'),
    },
    {
      id: 'igbt',
      x: 47.5,
      y: 36,
      code: 'IGBT',
      liveText: params.fault === 'igbt-short' ? 'SHORT!' : sim.arcActive ? `${sim.pwmDutyPct}%` : '40 kHz',
      tone: params.fault === 'igbt-short' || sim.thermalTripped ? 'fault' : sim.arcActive ? 'warn' : sim.busOk ? 'info' : 'idle',
      ariaLabel: tr(lang, 'Pont IGBT 40 kHz', 'عاكس IGBT 40 kHz', '40 kHz IGBT bridge'),
    },
    {
      id: 'xfmr',
      x: 66,
      y: 37.5,
      code: 'T1',
      liveText: sim.arcActive ? `${sim.arcVoltageV} V` : sim.busOk ? '65 V' : '0 V',
      tone: sim.arcActive ? 'warn' : sim.busOk ? 'info' : 'idle',
      ariaLabel: tr(lang, 'Transformateur ferrite HF', 'محوّل فيرايت عالي التردد', 'HF ferrite transformer'),
    },
    {
      id: 'rectifier',
      x: 67.5,
      y: 60.5,
      code: 'BR1',
      liveText: `${sim.busVoltageV} V DC`,
      tone: params.fault === 'rectifier-open' ? 'fault' : sim.busOk ? 'active' : 'idle',
      ariaLabel: tr(lang, 'Pont & bus continu 325 V', 'التقويم وناقل 325 V', 'Bridge & 325 V DC bus'),
    },
    {
      id: 'shunt',
      x: 57,
      y: 73,
      code: 'SH1',
      liveText: `${sim.actualCurrentA} A`,
      tone: sim.isStuck ? 'warn' : sim.arcActive ? 'active' : 'idle',
      ariaLabel: tr(lang, 'Shunt de mesure courant', 'شانت قياس التيار', 'Current sense shunt'),
    },
    {
      id: 'diodes',
      x: 36,
      y: 67,
      code: 'D1–L',
      liveText: params.fault === 'sec-diode-short' ? 'SHORT!' : `${sim.actualCurrentA} A`,
      tone: params.fault === 'sec-diode-short' ? 'fault' : sim.arcActive ? 'warn' : 'idle',
      ariaLabel: tr(lang, 'Diodes rapides & self de sortie', 'الدايودات السريعة وملف الخرج', 'Fast diodes & output choke'),
    },
    {
      id: 'fan',
      x: 81,
      y: 56,
      code: 'FAN',
      liveText: params.fault === 'fan-jam' ? 'JAM!' : `${Math.round(params.heatsinkTempC)}°C`,
      tone: params.fault === 'fan-jam' || sim.thermalTripped ? 'fault' : sim.fanOn ? 'info' : 'idle',
      ariaLabel: tr(lang, 'Ventilateur & Klixon', 'مروحة التبريد وحسّاس الحرارة', 'Cooling fan & Klixon'),
    },
    {
      id: 'output',
      x: 16,
      y: 79,
      code: 'ARC',
      liveText: sim.isStuck ? 'STICK' : sim.arcActive ? `${sim.actualCurrentA} A` : `${sim.arcVoltageV} V`,
      tone: sim.isStuck ? 'warn' : sim.arcActive ? 'warn' : params.fault === 'sec-diode-short' ? 'fault' : 'idle',
      ariaLabel: tr(lang, 'Bornes Dinse (+ / −) & arc', 'مخارج Dinse والقوس', 'Dinse sockets & arc'),
    },
  ];

  const liveReadoutMap: Record<WeldSubId, { text: string; tone: PinTone }> = {
    mains: { text: sim.busOk ? `230 V~ · ${sim.mainsCurrentA} A` : 'OFF', tone: params.fault === 'rectifier-open' || params.fault === 'igbt-short' ? 'fault' : sim.busOk ? 'active' : 'idle' },
    rectifier: { text: `${sim.busVoltageV} V DC`, tone: params.fault === 'rectifier-open' ? 'fault' : sim.busOk ? 'active' : 'idle' },
    igbt: { text: params.fault === 'igbt-short' ? 'E01 · SHORT' : `40 kHz · ${sim.pwmDutyPct}%`, tone: params.fault === 'igbt-short' || sim.thermalTripped ? 'fault' : sim.arcActive ? 'warn' : 'info' },
    xfmr: { text: `${sim.arcVoltageV} V ${sim.arcActive ? 'ARC' : 'OCV'}`, tone: sim.arcActive ? 'warn' : 'info' },
    diodes: { text: params.fault === 'sec-diode-short' ? 'E04 · SHORT' : `${sim.actualCurrentA} A DC`, tone: params.fault === 'sec-diode-short' ? 'fault' : sim.arcActive ? 'warn' : 'idle' },
    shunt: { text: `${sim.actualCurrentA} A (${((sim.actualCurrentA / 160) * 75).toFixed(0)} mV)`, tone: sim.isStuck ? 'warn' : sim.arcActive ? 'active' : 'idle' },
    fan: { text: params.fault === 'fan-jam' ? 'E05 · JAM' : `${Math.round(params.heatsinkTempC)} °C · ${sim.fanOn ? 'ON' : 'OFF'}`, tone: params.fault === 'fan-jam' || sim.thermalTripped ? 'fault' : sim.fanOn ? 'info' : 'idle' },
    output: { text: sim.isStuck ? 'Anti-Stick · 12 A' : `${sim.actualCurrentA} A · ${sim.arcVoltageV} V`, tone: sim.isStuck ? 'warn' : sim.arcActive ? 'warn' : 'idle' },
  };

  return (
    <CadViewportFrame
      title={tr(lang, 'Coupe studio CAO — poste de soudure Inverter', 'مقطع هندسي — جهاز لحام إنفرتر MMA', 'Studio CAD cutaway — Inverter welder')}
      badgeText={sim.errorCode ?? (sim.arcActive ? `${sim.actualCurrentA} A ARC` : `${sim.arcVoltageV} V OCV`)}
      badgeTone={sim.errorCode ? 'fault' : sim.arcActive ? 'live' : 'ok'}
      footer={
        <CadSelectionBar
          code={activeSub.code}
          label={activeSub.label[lang]}
          liveText={liveReadoutMap[selectedSub].text}
          nominal={activeSub.nominal[lang]}
          tone={liveReadoutMap[selectedSub].tone}
          errorCode={sim.errorCode}
          errorMsg={tr(lang, 'Sécurité ou panne sur l’onduleur de soudage', 'حماية أو عطل في جهاز اللحام', 'Inverter welder safety or fault active')}
        />
      }
    >
      <InteractiveCadStage
        imageSrc={weldingImg}
        alt={tr(lang, 'Coupe studio CAO d’un poste de soudure Inverter 160 A', 'مقطع هندسي لجهاز لحام إنفرتر 160 A', 'Studio CAD cutaway of a 160 A Inverter welder')}
        fallbackTitle={tr(lang, 'Coupe poste de soudure', 'مقطع جهاز اللحام', 'Inverter welder cutaway')}
        pins={pins}
        selectedId={selectedSub}
        onSelect={onSelectSub}
        hudTag={
          <div className="px-2 py-1 rounded bg-slate-950/78 backdrop-blur-md border border-white/20 text-[10px] font-mono tabular-nums flex items-center gap-2">
            <span className={sim.arcActive ? 'text-amber-300 font-bold' : 'text-sky-300'}>
              {sim.actualCurrentA} A
            </span>
            <span className="text-slate-200">{sim.arcVoltageV} V</span>
            <span className={params.heatsinkTempC >= 70 ? 'text-rose-300 font-bold' : 'text-emerald-300'}>
              {Math.round(params.heatsinkTempC)} °C
            </span>
          </div>
        }
        overlay={
          <>
            <defs>
              <radialGradient id="wd-arc-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
                <stop offset="30%" stopColor="#7dd3fc" stopOpacity="0.9" />
                <stop offset="65%" stopColor="#38bdf8" stopOpacity="0.38" />
                <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="wd-heat-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fb923c" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Front panel live LED indicator & digital readout glow */}
            <rect
              x="59"
              y="56"
              width="27"
              height="18"
              rx="1.5"
              fill={sim.errorCode ? '#ef4444' : sim.arcActive ? '#f59e0b' : sim.busOk ? '#22c55e' : '#334155'}
              opacity={sim.busOk || sim.errorCode ? 0.35 + Math.sin(t * 6) * 0.08 : 0.12}
            />
            <circle
              cx="92"
              cy="61"
              r="2.2"
              fill={sim.thermalTripped || sim.errorCode ? '#f43f5e' : sim.busOk ? '#34d399' : '#64748b'}
            />

            {/* 1. Mains AC feed from top-right terminal block down to blue DC bulk caps */}
            {sim.busOk && (
              <>
                <path
                  d="M320,76 L300,76 Q296,76 296,86 L296,158"
                  fill="none"
                  stroke="#fb923c"
                  strokeWidth="2.2"
                  strokeDasharray="5 5"
                  strokeLinecap="round"
                  opacity="0.88"
                >
                  <animate attributeName="stroke-dashoffset" from="20" to="0" dur="0.58s" repeatCount="indefinite" />
                </path>

                {/* 2. 325 V DC bus up from 4 blue bulk capacitors to 4 TO-247 IGBTs */}
                <path
                  d="M270,156 L270,140 L216,140 L216,112 L160,112"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2.2"
                  strokeDasharray="5 6"
                  strokeLinecap="round"
                  opacity="0.85"
                >
                  <animate attributeName="stroke-dashoffset" from="22" to="0" dur={sim.arcActive ? '0.32s' : '0.78s'} repeatCount="indefinite" />
                </path>

                {/* 3. High-frequency 40 kHz pulse into yellow-taped ferrite transformer T1 */}
                <path
                  d="M220,108 L264,108"
                  fill="none"
                  stroke="#facc15"
                  strokeWidth={sim.arcActive ? '3.4' : '2'}
                  strokeDasharray="4 4"
                  strokeLinecap="round"
                  opacity={sim.arcActive ? 0.96 : 0.6}
                >
                  <animate attributeName="stroke-dashoffset" from="16" to="0" dur={sim.arcActive ? '0.2s' : '0.55s'} repeatCount="indefinite" />
                </path>
              </>
            )}

            {/* 4. High-current DC output through copper busbars & twin copper chokes to Dinse sockets */}
            {sim.arcActive && (
              <>
                <path
                  d="M164,136 L133,136 L133,184 L117,196 L117,222 L54,234"
                  fill="none"
                  stroke="#fb923c"
                  strokeWidth="2.8"
                  strokeDasharray="6 5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.92"
                >
                  <animate attributeName="stroke-dashoffset" from="22" to="0" dur="0.28s" repeatCount="indefinite" />
                </path>
                <path
                  d="M164,166 L146,166 L146,222 L76,238"
                  fill="none"
                  stroke="#fde047"
                  strokeWidth="2.5"
                  strokeDasharray="5 5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.9"
                >
                  <animate attributeName="stroke-dashoffset" from="20" to="0" dur="0.28s" repeatCount="indefinite" />
                </path>

                {/* Live electric plasma arc between Dinse terminals */}
                <g>
                  <ellipse cx="59" cy="240" rx="22" ry="18" fill="url(#wd-arc-glow)" opacity={0.78 + Math.sin(t * 28) * 0.2} />
                  <path
                    d={`M46,234 L${54 + Math.sin(t * 42) * 3},${240 + Math.cos(t * 36) * 3} L${62 + Math.cos(t * 48) * 2},${233 + Math.sin(t * 31) * 3} L72,237`}
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  {[0, 1, 2, 3].map((i) => {
                    const ang = t * 8 + i * 1.6;
                    const dist = 10 + ((t * 40 + i * 9) % 18);
                    return (
                      <circle
                        key={i}
                        cx={59 + Math.cos(ang) * dist}
                        cy={239 + Math.sin(ang) * dist * 0.7}
                        r="1.3"
                        fill="#fef08a"
                        opacity={Math.max(0, 1 - dist / 28)}
                      />
                    );
                  })}
                </g>
              </>
            )}

            {/* Anti-Stick amber clamp glow when electrode is stuck */}
            {sim.isStuck && (
              <ellipse cx="59" cy="238" rx="18" ry="12" fill="url(#wd-heat-glow)" opacity={0.55 + Math.sin(t * 7) * 0.25} />
            )}

            {/* Heatsink thermal glow under heavy welding or thermal overload */}
            {(sim.igbtHeat > 0.5 || sim.thermalTripped) && (
              <rect
                x="140"
                y="56"
                width="148"
                height="48"
                rx="4"
                fill="url(#wd-heat-glow)"
                opacity={sim.thermalTripped ? 0.72 + Math.sin(t * 6) * 0.2 : (sim.igbtHeat - 0.45) * 0.9}
              />
            )}

            {/* Rear cooling fan spinning halo + horizontal tunnel airflow across heatsink fins */}
            {sim.fanOn && (
              <>
                <circle
                  cx="320"
                  cy="166"
                  r="33"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2"
                  strokeDasharray="11 8"
                  transform={`rotate(${(t * 380) % 360} 320 166)`}
                  opacity="0.82"
                />
                {[66, 78, 90].map((fy, i) => (
                  <path
                    key={fy}
                    d={`M302,${fy} L138,${fy}`}
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="1.5"
                    strokeDasharray="6 9"
                    strokeLinecap="round"
                    opacity="0.58"
                  >
                    <animate attributeName="stroke-dashoffset" from="0" to="30" dur={`${0.62 + i * 0.08}s`} repeatCount="indefinite" />
                  </path>
                ))}
              </>
            )}
          </>
        }
      />
    </CadViewportFrame>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// 6) Onduleur pour PC (UPS 1000 VA) — Coupe studio CAO photo-réaliste interactive
// ─────────────────────────────────────────────────────────────────────────────
export const UpsCutaway: React.FC<{
  params: UpsSimParams;
  sim: ReturnType<typeof computeUpsSim>;
  lang: Lang;
  selectedSub: UpsSubId;
  onSelectSub: (id: UpsSubId) => void;
}> = ({ params, sim, lang, selectedSub, onSelectSub }) => {
  const t = useAnimPhase(1);
  const activeSub = UPS_SUBSYSTEMS.find((s) => s.id === selectedSub) ?? UPS_SUBSYSTEMS[0];

  const pins: HotspotPin<UpsSubId>[] = [
    {
      id: 'mains',
      x: 86,
      y: 23,
      code: 'IN',
      liveText: sim.mainsPresent ? `${params.mainsVoltIn} V~` : 'COUPÉ',
      tone: params.fault === 'mains-surge' ? 'fault' : sim.mainsPresent ? 'active' : 'warn',
      ariaLabel: tr(lang, 'Entrée IEC, disjoncteur & MOV', 'مدخل IEC وحماية MOV', 'IEC input & MOV surge'),
    },
    {
      id: 'inverter',
      x: 56,
      y: 23,
      code: 'INV',
      liveText: params.fault === 'mosfet-short' ? 'SHORT!' : sim.onBattery ? '50 Hz ON' : 'VEILLE',
      tone: params.fault === 'mosfet-short' ? 'fault' : sim.onBattery ? 'warn' : 'idle',
      ariaLabel: tr(lang, 'Onduleur Push-Pull MOSFET', 'عاكس MOSFET', 'MOSFET push-pull inverter'),
    },
    {
      id: 'charger',
      x: 35,
      y: 34,
      code: 'CHG',
      liveText: params.fault === 'charger-fail' ? 'FAIL' : sim.chargerOn ? `${sim.batteryVoltV} V` : 'FLOAT',
      tone: params.fault === 'charger-fail' ? 'fault' : sim.chargerOn ? 'info' : 'idle',
      ariaLabel: tr(lang, 'Chargeur CC/CV intégré', 'شاحن البطارية', 'CC/CV battery charger'),
    },
    {
      id: 'mcu',
      x: 47,
      y: 42,
      code: 'MCU',
      liveText: sim.errorCode ?? `${sim.loadPct}%`,
      tone: sim.errorCode ? 'fault' : sim.outputAlive ? 'active' : 'idle',
      ariaLabel: tr(lang, 'Contrôleur, LED & USB HID', 'المتحكّم والمؤشرات وUSB', 'MCU, LEDs & USB HID'),
    },
    {
      id: 'transfer',
      x: 74,
      y: 41,
      code: 'RLY',
      liveText: sim.onBattery ? `${sim.transferMs} ms` : sim.avrBoost ? 'BOOST' : sim.avrTrim ? 'TRIM' : 'DIRECT',
      tone: params.fault === 'relay-weld' ? 'fault' : sim.avrBoost || sim.avrTrim ? 'warn' : sim.onBattery ? 'warn' : 'active',
      ariaLabel: tr(lang, 'Relais AVR & transfert 4 ms', 'مرحّلات AVR والتحويل', 'AVR & 4 ms transfer relays'),
    },
    {
      id: 'battery',
      x: 42,
      y: 74,
      code: 'BAT',
      liveText: `${Math.round(params.batteryPct)}%`,
      tone: params.fault === 'battery-dead' ? 'fault' : sim.onBattery ? 'warn' : sim.chargerOn ? 'info' : 'active',
      ariaLabel: tr(lang, 'Batterie AGM 12 V 9 Ah', 'بطارية 12 V 9 Ah AGM', '12 V 9 Ah AGM battery'),
    },
    {
      id: 'avr',
      x: 70.5,
      y: 75,
      code: 'AVR',
      liveText: sim.onBattery ? 'STEP-UP' : sim.avrBoost ? '+18%' : sim.avrTrim ? '−13%' : 'BYPASS',
      tone: sim.avrBoost || sim.avrTrim || sim.onBattery ? 'warn' : 'info',
      ariaLabel: tr(lang, 'Transformateur AVR / élévateur', 'محوّل AVR والرفع', 'AVR / step-up transformer'),
    },
    {
      id: 'output',
      x: 86,
      y: 67,
      code: 'OUT',
      liveText: sim.outputAlive ? `${sim.vOut} V~` : '0 V',
      tone: sim.isOverload ? 'fault' : sim.outputAlive ? 'active' : 'idle',
      ariaLabel: tr(lang, 'Prises protégées PC / écran', 'مخارج الحماية للحاسوب', 'Protected AC outlets'),
    },
  ];

  const liveReadoutMap: Record<UpsSubId, { text: string; tone: PinTone }> = {
    mains: { text: params.fault === 'mains-surge' ? 'U06 · SURGE' : sim.mainsPresent ? `${params.mainsVoltIn} V~` : '0 V (COUPURE)', tone: params.fault === 'mains-surge' ? 'fault' : sim.mainsPresent ? 'active' : 'warn' },
    avr: { text: sim.onBattery ? 'Élévateur 12→230 V' : sim.avrBoost ? 'AVR Boost (+18%)' : sim.avrTrim ? 'AVR Trim (−13%)' : 'Secteur direct', tone: sim.avrBoost || sim.avrTrim || sim.onBattery ? 'warn' : 'info' },
    battery: { text: params.fault === 'battery-dead' ? 'B01 · 8.9 V' : `${sim.batteryVoltV} V · ${Math.round(params.batteryPct)}%`, tone: params.fault === 'battery-dead' ? 'fault' : sim.onBattery ? 'warn' : 'active' },
    charger: { text: params.fault === 'charger-fail' ? 'U05 · FAIL' : sim.chargerOn ? `Charge ${sim.batteryCurrentA} A` : 'Float 13.8 V', tone: params.fault === 'charger-fail' ? 'fault' : sim.chargerOn ? 'info' : 'idle' },
    inverter: { text: params.fault === 'mosfet-short' ? 'U02 · SHORT' : sim.onBattery ? '50 Hz mod-sine' : 'Veille', tone: params.fault === 'mosfet-short' ? 'fault' : sim.onBattery ? 'warn' : 'idle' },
    transfer: { text: params.fault === 'relay-weld' ? 'U04 · 28 ms' : sim.onBattery ? 'Bascule 4 ms' : 'Relais ligne', tone: params.fault === 'relay-weld' ? 'fault' : sim.onBattery ? 'warn' : 'active' },
    mcu: { text: `${params.loadWatts} W (${sim.loadPct}%) · ${sim.runtimeMin} min`, tone: sim.errorCode ? 'fault' : 'active' },
    output: { text: sim.outputAlive ? `${sim.vOut} V~ · ${params.loadWatts} W` : '0 V (COUPÉ)', tone: sim.isOverload ? 'fault' : sim.outputAlive ? 'active' : 'idle' },
  };

  return (
    <CadViewportFrame
      title={tr(lang, 'Coupe studio CAO — onduleur PC (UPS 1000 VA)', 'مقطع هندسي — جهاز UPS للحاسوب', 'Studio CAD cutaway — PC UPS (1000 VA)')}
      badgeText={sim.errorCode ?? (sim.onBattery ? `BAT ${sim.runtimeMin} min` : `${sim.vOut} V~`)}
      badgeTone={sim.errorCode ? 'fault' : sim.onBattery ? 'live' : 'ok'}
      footer={
        <CadSelectionBar
          code={activeSub.code}
          label={activeSub.label[lang]}
          liveText={liveReadoutMap[selectedSub].text}
          nominal={activeSub.nominal[lang]}
          tone={liveReadoutMap[selectedSub].tone}
          errorCode={sim.errorCode}
          errorMsg={tr(lang, 'Protection ou anomalie détectée sur l’onduleur UPS', 'حماية أو عطل في جهاز UPS', 'UPS protection or fault active')}
        />
      }
    >
      <InteractiveCadStage
        imageSrc={upsImg}
        alt={tr(lang, 'Coupe studio CAO d’un onduleur PC Line-Interactive 1000 VA', 'مقطع هندسي لجهاز UPS للحاسوب', 'Studio CAD cutaway of a 1000 VA Line-Interactive PC UPS')}
        fallbackTitle={tr(lang, 'Coupe onduleur PC', 'مقطع جهاز UPS', 'PC UPS cutaway')}
        pins={pins}
        extraZones={[{ id: 'mcu', x: 10, y: 18, w: 9, h: 30, ariaLabel: 'Front LED status bezel' }]}
        selectedId={selectedSub}
        onSelect={onSelectSub}
        hudTag={
          <div className="px-2 py-1 rounded bg-slate-950/78 backdrop-blur-md border border-white/20 text-[10px] font-mono tabular-nums flex items-center gap-2">
            <span className={sim.onBattery ? 'text-amber-300 font-bold' : 'text-emerald-300'}>
              {sim.onBattery ? 'BAT' : sim.avrBoost ? 'BOOST' : sim.avrTrim ? 'TRIM' : 'LINE'}
            </span>
            <span className="text-sky-200">{sim.vOut} V~</span>
            <span className="text-slate-300">{sim.batteryVoltV} V</span>
            <span className="text-slate-200">{sim.runtimeMin} min</span>
          </div>
        }
        overlay={
          <>
            <defs>
              <radialGradient id="ups-surge-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#f43f5e" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Front bezel status LEDs */}
            <circle cx="51" cy="126" r="2.2" fill={sim.mainsPresent ? '#34d399' : '#334155'} />
            <circle cx="57.5" cy="126" r="2.2" fill={sim.onBattery || sim.avrBoost || sim.avrTrim ? '#fbbf24' : '#334155'} opacity={sim.onBattery ? 0.6 + Math.sin(t * 7) * 0.4 : 1} />
            <circle cx="64" cy="126" r="2.2" fill={sim.errorCode ? '#f43f5e' : '#334155'} opacity={sim.errorCode ? 0.5 + Math.sin(t * 10) * 0.5 : 1} />

            {/* Subtle AGM battery state-of-charge bar tucked along lower battery face */}
            <g>
              <rect x="119" y="239" width="102" height="6" rx="2" fill="#0f172a" stroke="#475569" strokeWidth="0.8" />
              <rect
                x="120.5"
                y="240.5"
                width={Math.max(4, Math.round((params.batteryPct / 100) * 99))}
                height="3"
                rx="1"
                fill={params.fault === 'battery-dead' || params.batteryPct < 25 ? '#f43f5e' : sim.onBattery ? '#fbbf24' : '#34d399'}
              />
            </g>

            {/* Surge MOV clamp flash on IEC mains inlet */}
            {params.fault === 'mains-surge' && (
              <circle cx="344" cy="70" r="18" fill="url(#ups-surge-glow)" opacity={0.6 + Math.sin(t * 18) * 0.35} />
            )}

            {/* LINE / AVR path: IEC input -> relays -> EI AVR transformer -> protected IEC outlets */}
            {sim.mainsPresent && params.running && (
              <>
                <path
                  d="M344,72 L344,123 L254,123"
                  fill="none"
                  stroke={sim.avrBoost || sim.avrTrim ? '#fbbf24' : '#34d399'}
                  strokeWidth="2.4"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                  opacity="0.88"
                >
                  <animate attributeName="stroke-dashoffset" from="24" to="0" dur="0.58s" repeatCount="indefinite" />
                </path>

                {/* AVR tap loop through laminated EI transformer */}
                {(sim.avrBoost || sim.avrTrim) && (
                  <path
                    d="M282,126 L282,190 L318,225 L282,250 L282,126"
                    fill="none"
                    stroke={sim.avrBoost ? '#38bdf8' : '#fb923c'}
                    strokeWidth="2.2"
                    strokeDasharray="5 5"
                    strokeLinecap="round"
                    opacity="0.86"
                  >
                    <animate attributeName="stroke-dashoffset" from="20" to="0" dur="0.48s" repeatCount="indefinite" />
                  </path>
                )}

                {/* Protected AC down to 6 IEC output outlets */}
                {sim.outputAlive && (
                  <path
                    d="M302,125 L344,125 L344,218"
                    fill="none"
                    stroke="#34d399"
                    strokeWidth="2.3"
                    strokeDasharray="6 6"
                    strokeLinecap="round"
                    opacity="0.88"
                  >
                    <animate attributeName="stroke-dashoffset" from="24" to="0" dur="0.58s" repeatCount="indefinite" />
                  </path>
                )}

                {/* Trickle charger flow into battery red lead */}
                {sim.chargerOn && (
                  <path
                    d="M233,140 Q206,136 188,150 Q156,168 125,172"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="2.2"
                    strokeDasharray="4 6"
                    strokeLinecap="round"
                    opacity="0.88"
                  >
                    <animate attributeName="stroke-dashoffset" from="20" to="0" dur="0.9s" repeatCount="indefinite" />
                  </path>
                )}
              </>
            )}

            {/* BATTERY BACKUP path: 12 V surge UP red lead -> dual MOSFET heatsinks -> EI step-up -> IEC outlets */}
            {sim.onBattery && (
              <>
                <path
                  d="M125,172 Q156,168 188,150 Q206,136 233,140 L233,76 L176,76 L268,76"
                  fill="none"
                  stroke={sim.outputAlive ? '#fbbf24' : '#f43f5e'}
                  strokeWidth="2.8"
                  strokeDasharray="6 5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.92"
                >
                  <animate attributeName="stroke-dashoffset" from="22" to="0" dur="0.34s" repeatCount="indefinite" />
                </path>

                {sim.outputAlive && (
                  <>
                    <path
                      d="M276,84 L282,190 L318,225 L344,210"
                      fill="none"
                      stroke="#fb923c"
                      strokeWidth="2.6"
                      strokeDasharray="6 5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      opacity="0.9"
                    >
                      <animate attributeName="stroke-dashoffset" from="22" to="0" dur="0.4s" repeatCount="indefinite" />
                    </path>
                  </>
                )}
              </>
            )}

            {/* Transfer relay ring highlight */}
            {(sim.onBattery || params.fault === 'relay-weld') && (
              <rect
                x="286"
                y="108"
                width="32"
                height="28"
                rx="3"
                fill="none"
                stroke={params.fault === 'relay-weld' ? '#f43f5e' : '#fbbf24'}
                strokeWidth="2"
                opacity={0.65 + Math.sin(t * 8) * 0.3}
              />
            )}
          </>
        }
      />
    </CadViewportFrame>
  );
};

