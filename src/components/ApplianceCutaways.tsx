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
  computeAcSim,
  computeDishSim,
  computeFridgeSim,
  computeMicroSim,
} from '../data/appliancesSim';
import { CadViewportFrame } from './CadStudioDefs';
import dishwasherImg from '../assets/images/cad_dishwasher_cutaway_1798033172399.jpg';
import fridgeImg from '../assets/images/cad_fridge_inverter_cutaway_1798033172449.jpg';
import microwaveImg from '../assets/images/cad_microwave_cutaway_1798033175018.jpg';
import acImg from '../assets/images/cad_ac_inverter_cutaway_1798033174146.jpg';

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
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#0284c7" stopOpacity="0.18" />
              </linearGradient>
            </defs>

            {/* Left hydraulic labyrinth + bottom siphon flow pulses when filling */}
            {sim.inletOn && (
              <>
                <path
                  d="M104,195 L104,64 C104,58 109,58 109,64 L109,212 Q109,224 121,224 L136,224"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="3.2"
                  strokeDasharray="7 5"
                  strokeLinecap="round"
                  opacity="0.86"
                >
                  <animate attributeName="stroke-dashoffset" from="24" to="0" dur="0.55s" repeatCount="indefinite" />
                </path>
              </>
            )}

            {/* Optical turbidity IR beam inside stainless sump prism */}
            {(sim.circOn || params.fault === 'turbidity') && (
              <g opacity={params.fault === 'turbidity' ? 0.9 : 0.65 + Math.sin(t * 9) * 0.25}>
                <line
                  x1="136"
                  y1="240"
                  x2="148"
                  y2="240"
                  stroke={params.fault === 'turbidity' ? '#f43f5e' : '#38bdf8'}
                  strokeWidth="1.8"
                  strokeDasharray="2 2"
                />
                <circle cx="136" cy="240" r="2.2" fill="#f43f5e" />
                <circle cx="148" cy="240" r="2.2" fill={params.fault === 'turbidity' ? '#f43f5e' : '#38bdf8'} />
              </g>
            )}

            {/* Dynamic spray arm pressurized water jets */}
            {sim.circOn &&
              [124, 206].map((ay) =>
                [-60, -38, -16, 16, 38, 60].map((off) => (
                  <path
                    key={`${ay}-${off}`}
                    d={`M${204 + off},${ay - 3} Q${204 + off + Math.sin(t * 11 + off) * 5},${ay - 18} ${204 + off * 1.08},${ay - 34}`}
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="1.9"
                    strokeDasharray="5 4"
                    strokeLinecap="round"
                    opacity="0.78"
                  />
                ))
              )}

            {/* Sump water meniscus shimmer */}
            {params.waterLevelPct > 5 && (
              <rect
                x="118"
                y={217 - (params.waterLevelPct / 100) * 18}
                width="172"
                height={(params.waterLevelPct / 100) * 18}
                rx="2"
                fill="url(#dw-water-fill)"
                opacity={waterOpacity + 0.25}
              />
            )}

            {/* Drying gentle rising steam ribbons */}
            {sim.dryOn &&
              [142, 184, 226, 266].map((sx, i) => (
                <path
                  key={sx}
                  d={`M${sx},196 Q${sx + Math.sin(t * 3 + i) * 8},140 ${sx},78`}
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth="1.8"
                  strokeDasharray="5 6"
                  strokeLinecap="round"
                  opacity="0.58"
                />
              ))}

            {/* Flow heater thermal glow */}
            {sim.heaterOn && (
              <ellipse cx="188" cy="253" rx="34" ry="15" fill="url(#dw-hot-glow)" opacity={0.75 + Math.sin(t * 5) * 0.18} />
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

            {/* Drain pump active spinning ring + exit discharge stream */}
            {sim.drainOn && !sim.pumpJammed && (
              <>
                <circle
                  cx="282"
                  cy="255"
                  r="14"
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="2"
                  strokeDasharray="10 6"
                  transform={`rotate(${(t * 320) % 360} 282 255)`}
                  opacity="0.85"
                />
                <path
                  d="M294,254 L302,254 L302,226"
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="2.4"
                  strokeDasharray="5 4"
                  strokeLinecap="round"
                  opacity="0.82"
                >
                  <animate attributeName="stroke-dashoffset" from="18" to="0" dur="0.45s" repeatCount="indefinite" />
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

            {/* Evaporator fan spinning halo */}
            {sim.fanOn && (
              <circle
                cx="240"
                cy="62"
                r="13"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="1.8"
                strokeDasharray="7 5"
                transform={`rotate(${(t * 360) % 360} 240 62)`}
                opacity="0.85"
              />
            )}

            {/* Multi-airflow chilled streamlines drifting down fridge compartment */}
            {sim.fanOn &&
              [172, 198, 224].map((ax, i) => (
                <path
                  key={ax}
                  d={`M${ax},116 Q${ax + Math.sin(t * 2 + i) * 4},148 ${ax - 3},${152 + ((t * 34 + i * 16) % 44)}`}
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth="1.9"
                  strokeDasharray="5 5"
                  strokeLinecap="round"
                  opacity="0.55"
                />
              ))}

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
              [274, 280, 286].map((hx, i) => (
                <path
                  key={hx}
                  d={`M${hx},78 Q${hx + Math.sin(t * 4 + i) * 2.5},62 ${hx},48`}
                  fill="none"
                  stroke="#f97316"
                  strokeWidth="1.4"
                  strokeDasharray="4 4"
                  opacity="0.62"
                />
              ))}

            {/* Closed R600a loop: hot orange discharge rising + cold blue capillary/suction descending */}
            {sim.freqHz > 0 && (
              <>
                <path
                  d="M242,250 Q268,246 274,218 L274,90"
                  fill="none"
                  stroke={params.fault === 'gas-leak' ? '#fb7185' : '#fb923c'}
                  strokeWidth="1.9"
                  strokeDasharray="5 7"
                  opacity="0.72"
                >
                  <animate attributeName="stroke-dashoffset" from="24" to="0" dur={sim.freqHz > 80 ? '0.45s' : '0.85s'} repeatCount="indefinite" />
                </path>
                <path
                  d="M262,155 L262,210 Q258,240 242,254"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="1.7"
                  strokeDasharray="5 7"
                  opacity={params.fault === 'gas-leak' ? 0.25 : 0.72}
                >
                  <animate attributeName="stroke-dashoffset" from="0" to="24" dur={sim.freqHz > 80 ? '0.52s' : '0.95s'} repeatCount="indefinite" />
                </path>
                <circle
                  cx="226"
                  cy="252"
                  r={18 + Math.sin(t * (6 + sim.freqHz * 0.14)) * 1.4}
                  fill="none"
                  stroke={params.fault === 'compressor-lock' ? '#f43f5e' : '#34d399'}
                  strokeWidth="1.3"
                  opacity={params.fault === 'gas-leak' ? 0.8 : 0.42}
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
      y: 28,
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
            </defs>

            {/* Dim top quartz glow subtly when grill is OFF so ON pops brightly */}
            {!sim.grillOn && (
              <rect x="82" y="65" width="126" height="17" rx="6" fill="#0f172a" opacity="0.5" />
            )}
            {sim.grillOn && (
              <ellipse cx="144" cy="74" rx="66" ry="20" fill="url(#mw-grill-glow)" opacity={0.78 + Math.sin(t * 6) * 0.16} />
            )}

            {/* 2.45 GHz standing electromagnetic waves traveling from waveguide to bowl */}
            {sim.hvOn &&
              [106, 128, 150].map((wy, idx) => (
                <path
                  key={wy}
                  d={`M210,${wy} Q182,${wy + Math.sin(t * 14 + idx * 1.4) * 10} 152,${wy} T82,${wy}`}
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  opacity="0.82"
                />
              ))}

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

            {/* Cooling fan active spinning halo */}
            {sim.fanOn && (
              <circle
                cx="304"
                cy="84"
                r="24"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="2"
                strokeDasharray="10 7"
                transform={`rotate(${(t * 380) % 360} 304 84)`}
                opacity="0.82"
              />
            )}

            {/* High-voltage stage warning pulse + live MOT→C/D→Magnetron power path when energized */}
            {sim.hvOn && (
              <>
                <rect
                  x="232"
                  y="180"
                  width="112"
                  height="62"
                  rx="4"
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="1.5"
                  strokeDasharray="6 4"
                  opacity={0.55 + Math.sin(t * 8) * 0.25}
                />
                <path
                  d="M276,204 L318,182 L318,154 L298,148"
                  fill="none"
                  stroke="#fde047"
                  strokeWidth="2.1"
                  strokeDasharray="5 5"
                  strokeLinecap="round"
                  opacity="0.9"
                >
                  <animate attributeName="stroke-dashoffset" from="20" to="0" dur="0.4s" repeatCount="indefinite" />
                </path>
              </>
            )}

            {/* Triple door interlock live LED dots right on stacked switches SW1–SW3 */}
            {[62, 81, 100].map((sy) => (
              <circle
                key={sy}
                cx="248"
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
      x: 64,
      y: 55,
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

            {/* Directed indoor airflow ribbons drifting out from lower louver */}
            {sim.indoorFanOn &&
              [0, 1, 2].map((i) => (
                <path
                  key={i}
                  d={
                    isHeat
                      ? `M${58 + i * 24},132 Q${48 + i * 22},160 ${36 + i * 20},192`
                      : `M${54 + i * 24},130 Q${32 + i * 18},148 ${16 + i * 14},170`
                  }
                  fill="none"
                  stroke={airColor}
                  strokeWidth="2.3"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                  opacity="0.76"
                >
                  <animate attributeName="stroke-dashoffset" from="24" to="0" dur="0.75s" repeatCount="indefinite" />
                </path>
              ))}

            {/* Dual counter-flowing R32 refrigerant lines (gas + liquid swap in Heat mode!) */}
            {sim.compFreqHz > 0 && (
              <>
                <path
                  d="M162,113 L172,113 Q177,113 177,120 L177,225 Q177,232 184,232 L208,232"
                  fill="none"
                  stroke={params.fault === 'low-refrigerant' ? '#fb7185' : isHeat ? '#f97316' : '#38bdf8'}
                  strokeWidth="2.4"
                  strokeDasharray="6 7"
                  strokeLinecap="round"
                  opacity="0.86"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    from={isHeat ? '26' : '0'}
                    to={isHeat ? '0' : '26'}
                    dur={sim.compFreqHz > 75 ? '0.45s' : '0.85s'}
                    repeatCount="indefinite"
                  />
                </path>
                <path
                  d="M162,119 L167,119 Q171,119 171,126 L171,231 Q171,238 179,238 L208,238"
                  fill="none"
                  stroke={params.fault === 'low-refrigerant' ? '#fda4af' : isHeat ? '#38bdf8' : '#f97316'}
                  strokeWidth="1.6"
                  strokeDasharray="5 7"
                  strokeLinecap="round"
                  opacity="0.78"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    from={isHeat ? '0' : '24'}
                    to={isHeat ? '24' : '0'}
                    dur={sim.compFreqHz > 75 ? '0.52s' : '0.92s'}
                    repeatCount="indefinite"
                  />
                </path>
              </>
            )}

            {/* Serial communication pulse riding along green S wire between indoor & outdoor PCBs */}
            {params.fault !== 'comm-error' ? (
              <path
                d="M162,107 L176,107 Q182,107 182,115 L182,216 L208,216"
                fill="none"
                stroke="#34d399"
                strokeWidth="1.4"
                strokeDasharray="3 16"
                strokeLinecap="round"
                opacity="0.9"
              >
                <animate attributeName="stroke-dashoffset" from="38" to="0" dur="1.1s" repeatCount="indefinite" />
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

            {/* Outdoor 3-blade axial fan rotating highlight ring */}
            {sim.outdoorFanOn && (
              <circle
                cx="256"
                cy="165"
                r="42"
                fill="none"
                stroke={isHeat ? '#38bdf8' : '#f97316'}
                strokeWidth="1.9"
                strokeDasharray="16 10"
                transform={`rotate(${(t * 280) % 360} 256 165)`}
                opacity="0.72"
              />
            )}
          </>
        }
      />
    </CadViewportFrame>
  );
};
