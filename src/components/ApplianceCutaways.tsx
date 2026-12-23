import React, { useEffect, useRef, useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { Lang, tr } from '../types';
import {
  AcSimParams,
  AcSubId,
  DishSimParams,
  DishSubId,
  FridgeSimParams,
  FridgeSubId,
  MicroSimParams,
  MicroSubId,
  computeAcSim,
  computeDishSim,
  computeFridgeSim,
  computeMicroSim,
} from '../data/appliancesSim';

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

const hotStroke = (active: boolean) =>
  active ? 'stroke-[#00875A] dark:stroke-emerald-400 stroke-[3]' : 'stroke-transparent hover:stroke-[#0078BF]/60 stroke-[2]';

// ─────────────────────────────────────────────────────────────────────────────
// 1) Lave-vaisselle
// ─────────────────────────────────────────────────────────────────────────────
export const DishwasherCutaway: React.FC<{
  params: DishSimParams;
  sim: ReturnType<typeof computeDishSim>;
  lang: Lang;
  selectedSub: DishSubId;
  onSelectSub: (id: DishSubId) => void;
}> = ({ params, sim, lang, selectedSub, onSelectSub }) => {
  const t = useAnimPhase(1);
  const armAngle = sim.circOn ? Math.sin(t * 7.5) : 0;
  const pumpDeg = sim.drainOn && !sim.pumpJammed ? (t * 420) % 360 : 0;
  const waterY = 335 - (Math.max(0, Math.min(100, params.waterLevelPct)) / 100) * 62;

  return (
    <div className="riso-card riso-shadow-blue bg-[#FAF8F2] dark:bg-[#0d1b2c] p-3 sm:p-5 overflow-hidden">
      <div className="flex items-center justify-between gap-2 mb-2 text-[11px] font-mono-num">
        <span className="font-bold text-[#0078BF] dark:text-sky-300 uppercase">
          {tr(lang, 'Coupe lave-vaisselle interactive', 'مقطع جلّاية صحون تفاعلي', 'Interactive dishwasher cutaway')}
        </span>
        <span className={`font-bold px-2 py-0.5 border ${sim.errorCode ? 'border-rose-500 bg-rose-500/10 text-rose-600 dark:text-rose-300' : 'border-[#00875A] text-[#00875A] dark:text-emerald-300'}`}>
          {sim.errorCode ?? `${Math.round(params.waterTempC)} °C`}
        </span>
      </div>
      <div dir="ltr">
        <svg viewBox="0 0 420 420" className="w-full max-w-[460px] mx-auto block select-none">
          {/* Cabinet */}
          <rect x="40" y="20" width="340" height="380" rx="8" className="fill-white dark:fill-[#11243a] stroke-[#0078BF] dark:stroke-sky-400" strokeWidth="2.5" />
          {/* Top fascia PCB */}
          <g className="cursor-pointer" onClick={() => onSelectSub('pcb')}>
            <rect x="40" y="20" width="340" height="58" rx="6" className="fill-[#0f172a] stroke-[#0078BF]" strokeWidth="1.5" />
            <text x="115" y="55" fontSize="18" fontFamily="monospace" fontWeight="800" fill={sim.errorCode ? '#fb7185' : '#34d399'}>
              {sim.errorCode ?? `${Math.round(params.waterTempC)}°C`}
            </text>
            <text x="270" y="54" fontSize="10" fontFamily="monospace" fill="#7dd3fc" fontWeight="700">
              {sim.meta.label.en.toUpperCase()}
            </text>
            <rect x="42" y="22" width="336" height="54" fill="transparent" className={hotStroke(selectedSub === 'pcb')} />
          </g>

          {/* Door microswitch */}
          <g className="cursor-pointer" onClick={() => onSelectSub('door')}>
            <rect x="342" y="88" width="28" height="24" rx="2" fill={params.doorClosed && params.fault !== 'door-switch' ? '#22c55e' : '#ef4444'} />
            <text x="356" y="103" textAnchor="middle" fontSize="7" fontFamily="monospace" fontWeight="800" fill="#fff">SW1</text>
            <rect x="338" y="84" width="36" height="32" fill="transparent" className={hotStroke(selectedSub === 'door')} />
          </g>

          {/* Inner stainless tub */}
          <rect x="64" y="92" width="272" height="248" rx="6" className="fill-[#e2e8f0] dark:fill-[#0c1d30] stroke-slate-500" strokeWidth="2" />

          {/* Dishes racks */}
          {[140, 224].map((ry, idx) => (
            <g key={ry}>
              <line x1="80" y1={ry} x2="320" y2={ry} stroke="#64748b" strokeWidth="3" />
              {[105, 135, 165, 195, 225, 255, 285].map((dx) => (
                <ellipse key={dx} cx={dx} cy={ry - (idx === 0 ? 18 : 22)} rx="6" ry={idx === 0 ? 16 : 20} className="fill-white/85 dark:fill-slate-200/75 stroke-slate-400" strokeWidth="1" />
              ))}
            </g>
          ))}

          {/* Rotating spray arms + animated water jets */}
          <g className="cursor-pointer" onClick={() => onSelectSub('arms')}>
            {[164, 248].map((ay) => (
              <g key={ay}>
                <line x1={200 - 82 * Math.max(0.35, Math.abs(armAngle))} y1={ay} x2={200 + 82 * Math.max(0.35, Math.abs(armAngle))} y2={ay} stroke="#0078BF" strokeWidth="6" strokeLinecap="round" />
                <circle cx="200" cy={ay} r="6" fill="#00875A" />
                {sim.circOn &&
                  [-62, -32, 0, 32, 62].map((off) => (
                    <line
                      key={off}
                      x1={200 + off * Math.max(0.35, Math.abs(armAngle))}
                      y1={ay - 4}
                      x2={200 + off * Math.max(0.35, Math.abs(armAngle)) + Math.sin(t * 9 + off) * 5}
                      y2={ay - 38}
                      stroke="#38bdf8"
                      strokeWidth="2.5"
                      strokeDasharray="6 4"
                      strokeLinecap="round"
                    />
                  ))}
              </g>
            ))}
            <rect x="92" y="150" width="216" height="114" fill="transparent" className={hotStroke(selectedSub === 'arms')} />
          </g>

          {/* Dry steam glow */}
          {sim.dryOn &&
            [115, 165, 225, 275].map((sx) => (
              <path
                key={sx}
                d={`M${sx},280 Q${sx + Math.sin(t * 3 + sx) * 8},215 ${sx},150`}
                fill="none"
                stroke="#f59e0b"
                strokeWidth="2.5"
                strokeDasharray="5 5"
                opacity="0.7"
              />
            ))}

          {/* Sump water */}
          {params.waterLevelPct > 1 && (
            <rect x="66" y={waterY} width="268" height={338 - waterY} fill={params.soilLevelPct > 60 ? '#78716c' : '#0ea5e9'} opacity="0.62" />
          )}

          {/* Flow heater */}
          <g className="cursor-pointer" onClick={() => onSelectSub('heater')}>
            <rect x="130" y="346" width="128" height="16" rx="6" fill={params.fault === 'heater-open' ? '#64748b' : sim.heaterOn ? '#ef4444' : '#475569'} stroke="#0f172a" strokeWidth="1.5" />
            <text x="194" y="357" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="800" fill="#fff">
              {params.fault === 'heater-open' ? 'EH1 OPEN' : sim.heaterOn ? 'HEATER 2 kW' : 'EH1 · NTC'}
            </text>
            <rect x="126" y="342" width="136" height="24" rx="7" fill="transparent" className={hotStroke(selectedSub === 'heater')} />
          </g>

          {/* Circulation pump */}
          <g className="cursor-pointer" onClick={() => onSelectSub('circ')}>
            <rect x="68" y="344" width="52" height="34" rx="5" fill={sim.circOn ? '#0284c7' : '#334155'} stroke="#0078BF" strokeWidth="1.8" />
            <text x="94" y="365" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="800" fill="#fff">
              {sim.circOn ? 'CIRC ON' : 'PC1'}
            </text>
            <rect x="64" y="340" width="60" height="42" rx="6" fill="transparent" className={hotStroke(selectedSub === 'circ')} />
          </g>

          {/* Optical turbidity sensor */}
          <g className="cursor-pointer" onClick={() => onSelectSub('turbidity')}>
            <circle cx="194" cy="382" r="11" fill={params.fault === 'turbidity' ? '#ef4444' : '#0f172a'} stroke="#38bdf8" strokeWidth="2" />
            <text x="194" y="385" textAnchor="middle" fontSize="7" fontFamily="monospace" fontWeight="800" fill="#7dd3fc">TB1</text>
            <circle cx="194" cy="382" r="15" fill="transparent" className={hotStroke(selectedSub === 'turbidity')} />
          </g>

          {/* Aquastop float switch */}
          <g className="cursor-pointer" onClick={() => onSelectSub('aquastop')}>
            <rect x="272" y="370" width="44" height="22" rx="3" fill={sim.leak ? '#ef4444' : '#1e293b'} stroke={sim.leak ? '#fecaca' : '#0ea5e9'} strokeWidth="1.5" />
            <text x="294" y="384" textAnchor="middle" fontSize="7" fontFamily="monospace" fontWeight="800" fill="#fff">
              {sim.leak ? 'FUITE!' : 'AQ1'}
            </text>
            <rect x="268" y="366" width="52" height="30" fill="transparent" className={hotStroke(selectedSub === 'aquastop')} />
          </g>

          {/* Drain pump */}
          <g className="cursor-pointer" onClick={() => onSelectSub('drain')}>
            <circle cx="342" cy="364" r="19" fill={sim.pumpJammed ? '#7f1d1d' : '#0f172a'} stroke={sim.drainOn ? '#22c55e' : '#0078BF'} strokeWidth="2" />
            <g transform={`translate(342,364) rotate(${pumpDeg.toFixed(1)})`}>
              {[0, 90, 180, 270].map((a) => (
                <rect key={a} x="-2" y="-12" width="4" height="24" rx="1.5" fill={sim.pumpJammed ? '#f87171' : '#38bdf8'} transform={`rotate(${a})`} />
              ))}
            </g>
            <circle cx="342" cy="364" r="23" fill="transparent" className={hotStroke(selectedSub === 'drain')} />
          </g>

          {/* Inlet water jet */}
          {sim.inletOn && (
            <path d={`M66,115 Q120,120 130,${waterY}`} fill="none" stroke="#38bdf8" strokeWidth="4" strokeDasharray="8 5">
              <animate attributeName="stroke-dashoffset" from="26" to="0" dur="0.4s" repeatCount="indefinite" />
            </path>
          )}
        </svg>
      </div>
      {sim.errorCode && (
        <div className="mt-2 px-3 py-2 border border-rose-500/60 bg-rose-50 dark:bg-rose-950/50 text-xs font-semibold text-rose-800 dark:text-rose-200 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>{sim.errorCode} — {tr(lang, 'Anomalie détectée sur le lave-vaisselle', 'تم رصد عطل في الجلّاية', 'Fault detected on dishwasher')}</span>
        </div>
      )}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// 2) Réfrigérateur Inverter
// ─────────────────────────────────────────────────────────────────────────────
export const FridgeCutaway: React.FC<{
  params: FridgeSimParams;
  sim: ReturnType<typeof computeFridgeSim>;
  lang: Lang;
  selectedSub: FridgeSubId;
  onSelectSub: (id: FridgeSubId) => void;
}> = ({ params, sim, lang, selectedSub, onSelectSub }) => {
  const t = useAnimPhase(1);
  const fanDeg = sim.fanOn ? (t * 440) % 360 : 0;
  const compDeg = sim.freqHz > 0 ? (t * (80 + sim.freqHz * 4.2)) % 360 : 0;

  return (
    <div className="riso-card riso-shadow-blue bg-[#FAF8F2] dark:bg-[#0d1b2c] p-3 sm:p-5 overflow-hidden">
      <div className="flex items-center justify-between gap-2 mb-2 text-[11px] font-mono-num">
        <span className="font-bold text-[#0078BF] dark:text-sky-300 uppercase">
          {tr(lang, 'Coupe réfrigérateur Inverter R600a', 'مقطع ثلاجة إنفرتر R600a', 'Inverter fridge cutaway (R600a)')}
        </span>
        <span className={`font-bold px-2 py-0.5 border ${sim.errorCode ? 'border-rose-500 text-rose-600 dark:text-rose-300' : 'border-[#00875A] text-[#00875A] dark:text-emerald-300'}`} dir="ltr">
          {sim.errorCode ?? `${sim.freqHz} Hz`}
        </span>
      </div>
      <div dir="ltr">
        <svg viewBox="0 0 420 430" className="w-full max-w-[460px] mx-auto block select-none">
          {/* Cabinet body */}
          <rect x="65" y="22" width="235" height="335" rx="8" className="fill-white dark:fill-[#11243a] stroke-[#0078BF] dark:stroke-sky-400" strokeWidth="2.5" />
          {/* Freezer top */}
          <rect x="78" y="34" width="209" height="106" rx="4" className="fill-sky-100 dark:fill-[#0c2742] stroke-sky-500" strokeWidth="1.5" />
          <text x="92" y="56" fontSize="14" fontFamily="monospace" fontWeight="800" className="fill-sky-800 dark:fill-sky-200">
            {params.freezerTempC.toFixed(1)} °C
          </text>
          {/* Fridge bottom */}
          <rect x="78" y="152" width="209" height="192" rx="4" fill={params.doorClosed ? '#e0f2fe' : '#fef9c3'} className="dark:fill-[#0f253d] stroke-sky-400" strokeWidth="1.5" />
          <text x="92" y="176" fontSize="16" fontFamily="monospace" fontWeight="800" className="fill-[#004e82] dark:fill-sky-100">
            +{params.fridgeTempC.toFixed(1)} °C
          </text>

          {/* Cold airflow arrows */}
          {sim.fanOn &&
            [115, 165, 215].map((ax, i) => (
              <path
                key={ax}
                d={`M${ax},135 L${ax},${205 + ((t * 50 + i * 25) % 85)}`}
                stroke="#0284c7"
                strokeWidth="3"
                strokeDasharray="6 6"
                strokeLinecap="round"
                opacity="0.7"
              />
            ))}

          {/* Evaporator + fan */}
          <g className="cursor-pointer" onClick={() => onSelectSub('evap')}>
            <rect x="200" y="46" width="76" height="82" rx="4" fill={params.frostPct > 55 ? '#e0f2fe' : '#334155'} stroke="#0ea5e9" strokeWidth="1.8" />
            {[58, 74, 90, 106].map((fy) => (
              <line key={fy} x1="208" y1={fy} x2="268" y2={fy} stroke="#38bdf8" strokeWidth="3" />
            ))}
            <circle cx="238" cy="86" r="17" fill="#0f172a" stroke="#7dd3fc" strokeWidth="1.6" />
            <g transform={`translate(238,86) rotate(${fanDeg.toFixed(1)})`}>
              {[0, 120, 240].map((a) => (
                <rect key={a} x="-2.5" y="-12" width="5" height="24" rx="2" fill={params.fault === 'fan-jam' ? '#ef4444' : '#38bdf8'} transform={`rotate(${a})`} />
              ))}
            </g>
            <rect x="196" y="42" width="84" height="90" fill="transparent" className={hotStroke(selectedSub === 'evap')} />
          </g>

          {/* Defrost heater */}
          <g className="cursor-pointer" onClick={() => onSelectSub('defrost')}>
            <rect x="206" y="122" width="64" height="10" rx="4" fill={sim.defrostHeaterOn ? '#ef4444' : '#64748b'} />
            <rect x="202" y="118" width="72" height="18" fill="transparent" className={hotStroke(selectedSub === 'defrost')} />
          </g>

          {/* Door switch + LED */}
          <g className="cursor-pointer" onClick={() => onSelectSub('door')}>
            <circle cx="182" cy="172" r="10" fill={!params.doorClosed ? '#fde047' : '#334155'} stroke="#f59e0b" strokeWidth="1.5" />
            <text x="182" y="175" textAnchor="middle" fontSize="6.5" fontFamily="monospace" fontWeight="800" fill={!params.doorClosed ? '#0f172a' : '#e2e8f0'}>LED</text>
            <circle cx="182" cy="172" r="14" fill="transparent" className={hotStroke(selectedSub === 'door')} />
          </g>

          {/* NTC probes */}
          <g className="cursor-pointer" onClick={() => onSelectSub('ntc')}>
            <rect x="86" y="216" width="38" height="20" rx="3" fill={params.fault === 'ntc-fridge' ? '#ef4444' : '#0f172a'} stroke="#34d399" strokeWidth="1.5" />
            <text x="105" y="229" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fontWeight="800" fill="#86efac">NTC</text>
            <rect x="82" y="212" width="46" height="28" fill="transparent" className={hotStroke(selectedSub === 'ntc')} />
          </g>

          {/* Rear condenser coil */}
          <g className="cursor-pointer" onClick={() => onSelectSub('condenser')}>
            <rect x="312" y="54" width="52" height="228" rx="4" fill="#1e293b" stroke={sim.freqHz > 0 && params.fault !== 'gas-leak' ? '#f97316' : '#64748b'} strokeWidth="2" />
            {[74, 106, 138, 170, 202, 234, 266].map((cy) => (
              <line key={cy} x1="318" y1={cy} x2="358" y2={cy} stroke={sim.freqHz > 0 && params.fault !== 'gas-leak' ? '#fb923c' : '#64748b'} strokeWidth="4" strokeLinecap="round" />
            ))}
            <text x="338" y="45" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="800" className="fill-[#004e82] dark:fill-sky-200">
              {sim.condenserTempC} °C
            </text>
            <rect x="308" y="50" width="60" height="236" fill="transparent" className={hotStroke(selectedSub === 'condenser')} />
          </g>

          {/* Capillary tube */}
          <g className="cursor-pointer" onClick={() => onSelectSub('capillary')}>
            <path d="M312,250 Q296,240 288,160 L276,90" fill="none" stroke="#a78bfa" strokeWidth="4" strokeDasharray="5 3" />
            <rect x="282" y="135" width="32" height="50" fill="transparent" className={hotStroke(selectedSub === 'capillary')} />
          </g>

          {/* Inverter IPM board */}
          <g className="cursor-pointer" onClick={() => onSelectSub('ipm')}>
            <rect x="82" y="366" width="110" height="44" rx="4" fill={params.fault === 'ipm-fault' ? '#7f1d1d' : '#0f172a'} stroke="#00875A" strokeWidth="2" />
            <text x="137" y="387" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fontWeight="800" fill="#86efac">
              IPM · 325V DC
            </text>
            <text x="137" y="400" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#7dd3fc">
              {sim.freqHz} Hz SPWM
            </text>
            <rect x="78" y="362" width="118" height="52" fill="transparent" className={hotStroke(selectedSub === 'ipm')} />
          </g>

          {/* BLDC Compressor */}
          <g className="cursor-pointer" onClick={() => onSelectSub('compressor')}>
            <circle cx="290" cy="382" r="32" fill={params.fault === 'compressor-lock' ? '#7f1d1d' : '#1e293b'} stroke={sim.freqHz > 0 ? '#22c55e' : '#0078BF'} strokeWidth="2.5" />
            <g transform={`translate(290,382) rotate(${compDeg.toFixed(1)})`}>
              <line x1="-18" y1="0" x2="18" y2="0" stroke="#fde047" strokeWidth="3.5" />
              <line x1="0" y1="-18" x2="0" y2="18" stroke="#38bdf8" strokeWidth="3.5" />
              <circle r="6" fill="#e2e8f0" />
            </g>
            <circle cx="290" cy="382" r="36" fill="transparent" className={hotStroke(selectedSub === 'compressor')} />
          </g>
          {/* 3-phase wires IPM → COMP */}
          <line x1="192" y1="382" x2="258" y2="382" stroke={sim.freqHz > 0 ? '#fbbf24' : '#64748b'} strokeWidth="3" strokeDasharray={sim.freqHz > 0 ? '6 4' : undefined} />
        </svg>
      </div>
      {sim.errorCode && (
        <div className="mt-2 px-3 py-2 border border-rose-500/60 bg-rose-50 dark:bg-rose-950/50 text-xs font-semibold text-rose-800 dark:text-rose-200 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>{sim.errorCode} — {tr(lang, 'Anomalie système frigorifique / Inverter', 'عطل في نظام التبريد أو الإنفرتر', 'Refrigeration / Inverter fault')}</span>
        </div>
      )}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// 3) Micro-ondes
// ─────────────────────────────────────────────────────────────────────────────
export const MicrowaveCutaway: React.FC<{
  params: MicroSimParams;
  sim: ReturnType<typeof computeMicroSim>;
  lang: Lang;
  selectedSub: MicroSubId;
  onSelectSub: (id: MicroSubId) => void;
}> = ({ params, sim, lang, selectedSub, onSelectSub }) => {
  const t = useAnimPhase(1);
  const fanDeg = sim.fanOn ? (t * 460) % 360 : 0;
  const plateShift = sim.turntableOn ? Math.sin(t * 2.2) * 18 : 0;

  return (
    <div className="riso-card riso-shadow-blue bg-[#FAF8F2] dark:bg-[#0d1b2c] p-3 sm:p-5 overflow-hidden">
      <div className="flex items-center justify-between gap-2 mb-2 text-[11px] font-mono-num">
        <span className="font-bold text-[#0078BF] dark:text-sky-300 uppercase">
          {tr(lang, 'Coupe micro-ondes & étage HT 4 kV', 'مقطع الميكروويف والجهد العالي 4 kV', 'Microwave & 4 kV HV stage')}
        </span>
        <span className={`font-bold px-2 py-0.5 border ${sim.errorCode ? 'border-rose-500 text-rose-600 dark:text-rose-300' : sim.hvOn ? 'border-amber-500 text-amber-700 dark:text-amber-300' : 'border-[#00875A] text-[#00875A] dark:text-emerald-300'}`} dir="ltr">
          {sim.errorCode ?? (sim.hvOn ? '2.45 GHz ON' : `${Math.round(params.foodTempC)} °C`)}
        </span>
      </div>
      <div dir="ltr">
        <svg viewBox="0 0 430 330" className="w-full max-w-[500px] mx-auto block select-none">
          {/* Outer housing */}
          <rect x="18" y="28" width="394" height="270" rx="8" className="fill-white dark:fill-[#11243a] stroke-[#0078BF] dark:stroke-sky-400" strokeWidth="2.5" />

          {/* Cooking cavity */}
          <rect x="34" y="48" width="234" height="230" rx="4" fill={sim.grillOn ? '#451a03' : '#0f172a'} stroke="#64748b" strokeWidth="2" />

          {/* Quartz grill heater top */}
          <g className="cursor-pointer" onClick={() => onSelectSub('grill')}>
            <rect x="64" y="58" width="174" height="14" rx="5" fill={sim.grillOn ? '#fb923c' : '#475569'} stroke={sim.grillOn ? '#fde047' : '#334155'} strokeWidth="1.5" />
            <text x="151" y="68" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fontWeight="800" fill="#fff">
              {sim.grillOn ? 'GRIL QUARTZ ON' : 'GRL 1050 W'}
            </text>
            <rect x="60" y="54" width="182" height="22" fill="transparent" className={hotStroke(selectedSub === 'grill')} />
          </g>

          {/* Animated 2.45 GHz standing waves */}
          {sim.hvOn &&
            [105, 145, 185].map((wy, idx) => (
              <path
                key={wy}
                d={`M258,${wy} Q215,${wy + Math.sin(t * 14 + idx) * 18} 175,${wy} T85,${wy}`}
                fill="none"
                stroke="#f59e0b"
                strokeWidth="2.6"
                opacity="0.85"
              />
            ))}

          {/* Waveguide port */}
          <g className="cursor-pointer" onClick={() => onSelectSub('waveguide')}>
            <rect x="256" y="102" width="16" height="86" fill="#94a3b8" stroke="#0f172a" strokeWidth="1.2" />
            <rect x="252" y="98" width="24" height="94" fill="transparent" className={hotStroke(selectedSub === 'waveguide')} />
          </g>

          {/* Turntable & food */}
          <g className="cursor-pointer" onClick={() => onSelectSub('turntable')}>
            <ellipse cx="151" cy="248" rx="82" ry="12" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
            <rect x={122 + plateShift} y="208" width="58" height="36" rx="8" fill={params.foodTempC > 55 ? '#ea580c' : '#d97706'} stroke="#fef3c7" strokeWidth="1.5" />
            <text x="151" y="271" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill="#7dd3fc">
              {Math.round(params.foodTempC)} °C {params.fault === 'turntable-jam' ? '· BLOQUÉ' : ''}
            </text>
            <rect x="64" y="200" width="174" height="76" fill="transparent" className={hotStroke(selectedSub === 'turntable')} />
          </g>

          {/* Door safety microswitches */}
          <g className="cursor-pointer" onClick={() => onSelectSub('door')}>
            <rect x="274" y="48" width="22" height="58" rx="2" fill={params.doorClosed && params.fault !== 'door-switch' ? '#16a34a' : '#dc2626'} />
            <text x="285" y="80" textAnchor="middle" fontSize="7" fontFamily="monospace" fontWeight="800" fill="#fff" transform="rotate(-90 285 80)">SW×3</text>
            <rect x="270" y="44" width="30" height="66" fill="transparent" className={hotStroke(selectedSub === 'door')} />
          </g>

          {/* Magnetron */}
          <g className="cursor-pointer" onClick={() => onSelectSub('magnetron')}>
            <rect x="298" y="96" width="96" height="56" rx="4" fill={params.fault === 'magnetron-open' ? '#7f1d1d' : '#334155'} stroke={sim.hvOn ? '#fbbf24' : '#0078BF'} strokeWidth="2" />
            <text x="346" y="122" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="800" fill="#fde047">MAGNETRON</text>
            <text x="346" y="135" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#cbd5e1">2.45 GHz</text>
            <rect x="294" y="92" width="104" height="64" fill="transparent" className={hotStroke(selectedSub === 'magnetron')} />
          </g>

          {/* Cooling fan */}
          <g className="cursor-pointer" onClick={() => onSelectSub('fan')}>
            <circle cx="346" cy="64" r="21" fill="#0f172a" stroke={sim.fanOn ? '#38bdf8' : '#64748b'} strokeWidth="1.8" />
            <g transform={`translate(346,64) rotate(${fanDeg.toFixed(1)})`}>
              {[0, 90, 180, 270].map((a) => (
                <rect key={a} x="-2.5" y="-14" width="5" height="28" rx="2" fill="#38bdf8" transform={`rotate(${a})`} />
              ))}
            </g>
            <circle cx="346" cy="64" r="25" fill="transparent" className={hotStroke(selectedSub === 'fan')} />
          </g>

          {/* High Voltage MOT Transformer */}
          <g className="cursor-pointer" onClick={() => onSelectSub('mot')}>
            <rect x="298" y="168" width="96" height="56" rx="4" fill={sim.motHeat > 0.9 ? '#7f1d1d' : '#1e293b'} stroke={sim.hvOn ? '#ef4444' : '#0078BF'} strokeWidth="2" />
            <text x="346" y="193" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="800" fill="#fdba74">MOT 2100V</text>
            <text x="346" y="207" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#e2e8f0">230V→2.1kV</text>
            <rect x="294" y="164" width="104" height="64" fill="transparent" className={hotStroke(selectedSub === 'mot')} />
          </g>

          {/* HV Capacitor & Diode doubler */}
          <g className="cursor-pointer" onClick={() => onSelectSub('hvcap')}>
            <rect x="298" y="236" width="96" height="42" rx="4" fill={params.fault === 'hv-diode-short' || params.fault === 'hv-fuse' ? '#7f1d1d' : '#0f172a'} stroke="#f59e0b" strokeWidth="1.8" />
            <text x="346" y="255" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="800" fill="#fcd34d">C + D HT</text>
            <text x="346" y="268" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#fca5a5">{sim.hvOn ? '−4000 Vpk' : '0 V'}</text>
            <rect x="294" y="232" width="104" height="50" fill="transparent" className={hotStroke(selectedSub === 'hvcap')} />
          </g>
        </svg>
      </div>
      {sim.errorCode && (
        <div className="mt-2 px-3 py-2 border border-rose-500/60 bg-rose-50 dark:bg-rose-950/50 text-xs font-semibold text-rose-800 dark:text-rose-200 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>{sim.errorCode} — {tr(lang, 'Sécurité ou panne sur l’étage HT / micro-ondes', 'عطل أو حماية في دائرة الميكروويف', 'Microwave / HV safety fault')}</span>
        </div>
      )}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// 4) Climatiseur Inverter (Split)
// ─────────────────────────────────────────────────────────────────────────────
export const AcCutaway: React.FC<{
  params: AcSimParams;
  sim: ReturnType<typeof computeAcSim>;
  lang: Lang;
  selectedSub: AcSubId;
  onSelectSub: (id: AcSubId) => void;
}> = ({ params, sim, lang, selectedSub, onSelectSub }) => {
  const t = useAnimPhase(1);
  const fanDeg = sim.outdoorFanOn ? (t * 420) % 360 : 0;
  const compDeg = sim.compFreqHz > 0 ? (t * (90 + sim.compFreqHz * 4)) % 360 : 0;
  const isHeat = params.mode === 'heat' && params.fault !== 'fourway-valve';
  const airColor = isHeat ? '#fb923c' : '#38bdf8';

  return (
    <div className="riso-card riso-shadow-blue bg-[#FAF8F2] dark:bg-[#0d1b2c] p-3 sm:p-5 overflow-hidden">
      <div className="flex items-center justify-between gap-2 mb-2 text-[11px] font-mono-num">
        <span className="font-bold text-[#0078BF] dark:text-sky-300 uppercase">
          {tr(lang, 'Système split Inverter (UI ↔ UE)', 'نظام سبليت إنفرتر (داخلي ↔ خارجي)', 'Split Inverter system (IDU ↔ ODU)')}
        </span>
        <span className={`font-bold px-2 py-0.5 border ${sim.errorCode ? 'border-rose-500 text-rose-600 dark:text-rose-300' : 'border-[#00875A] text-[#00875A] dark:text-emerald-300'}`} dir="ltr">
          {sim.errorCode ?? `${sim.compFreqHz} Hz · ${isHeat ? 'HEAT' : 'COOL'}`}
        </span>
      </div>
      <div dir="ltr">
        <svg viewBox="0 0 460 320" className="w-full max-w-[520px] mx-auto block select-none">
          {/* Indoor unit (left) */}
          <g className="cursor-pointer" onClick={() => onSelectSub('indoor')}>
            <rect x="20" y="34" width="166" height="104" rx="10" className="fill-white dark:fill-[#11243a] stroke-[#0078BF] dark:stroke-sky-400" strokeWidth="2.4" />
            <text x="103" y="58" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fontWeight="800" className="fill-[#004e82] dark:fill-sky-200">
              {tr(lang, 'UNITÉ INTÉRIEURE', 'الوحدة الداخلية', 'INDOOR UNIT')}
            </text>
            <rect x="34" y="68" width="138" height="28" rx="4" fill="#0f172a" stroke={sim.compFreqHz > 0 ? airColor : '#475569'} strokeWidth="1.5" />
            <text x="103" y="86" textAnchor="middle" fontSize="13" fontFamily="monospace" fontWeight="800" fill={sim.errorCode ? '#fb7185' : airColor}>
              {sim.errorCode ?? `${params.roomTempC.toFixed(1)} → ${params.targetTempC}°`}
            </text>
            <rect x="16" y="30" width="174" height="112" rx="12" fill="transparent" className={hotStroke(selectedSub === 'indoor')} />
          </g>

          {/* Motorized louver & airflow */}
          <g className="cursor-pointer" onClick={() => onSelectSub('louver')}>
            <rect x="38" y="114" width="130" height="12" rx="3" fill="#0078BF" transform={`rotate(${isHeat ? 18 : -6} 103 120)`} />
            {sim.indoorFanOn &&
              [55, 88, 121, 154].map((lx, i) => (
                <path
                  key={lx}
                  d={`M${lx},136 L${lx + (isHeat ? 6 : 22)},${178 + ((t * 55 + i * 16) % 55)}`}
                  stroke={params.mode === 'fan' ? '#94a3b8' : airColor}
                  strokeWidth="3.2"
                  strokeDasharray="6 5"
                  strokeLinecap="round"
                />
              ))}
          </g>

          {/* NTC room sensor */}
          <g className="cursor-pointer" onClick={() => onSelectSub('ntc')}>
            <rect x="26" y="214" width="60" height="24" rx="3" fill={params.fault === 'sensor-room' ? '#ef4444' : '#0f172a'} stroke="#34d399" strokeWidth="1.5" />
            <text x="56" y="229" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="800" fill="#86efac">
              NTC {sim.indoorCoilC.toFixed(0)}°
            </text>
            <rect x="22" y="210" width="68" height="32" fill="transparent" className={hotStroke(selectedSub === 'ntc')} />
          </g>

          {/* Insulated R32 pipes & comm wire S */}
          <path d="M186,86 L236,86 L236,158 L266,158" fill="none" stroke={isHeat ? '#fb923c' : '#38bdf8'} strokeWidth="6" strokeDasharray={sim.compFreqHz > 0 ? '9 5' : undefined} />
          <path d="M186,104 L222,104 L222,226 L266,226" fill="none" stroke={params.fault === 'comm-error' ? '#ef4444' : '#22c55e'} strokeWidth="3" strokeDasharray="4 4" />
          <text x="206" y="79" fontSize="7.5" fontFamily="monospace" fontWeight="800" className="fill-[#005892] dark:fill-sky-300">R32</text>
          <text x="206" y="117" fontSize="7.5" fontFamily="monospace" fontWeight="800" fill={params.fault === 'comm-error' ? '#ef4444' : '#16a34a'}>S</text>

          {/* Outdoor unit housing */}
          <rect x="262" y="54" width="182" height="222" rx="8" className="fill-white dark:fill-[#11243a] stroke-[#0078BF] dark:stroke-sky-400" strokeWidth="2.4" />
          <text x="353" y="74" textAnchor="middle" fontSize="9" fontFamily="monospace" fontWeight="800" className="fill-[#004e82] dark:fill-sky-200">
            {tr(lang, 'GROUPE EXTÉRIEUR', 'الوحدة الخارجية', 'OUTDOOR UNIT')} · {params.outdoorTempC}°C
          </text>

          {/* Outdoor axial fan */}
          <g className="cursor-pointer" onClick={() => onSelectSub('outdoor')}>
            <circle cx="322" cy="148" r="46" fill="#0f172a" stroke={params.fault === 'outdoor-fan' ? '#ef4444' : '#0078BF'} strokeWidth="2.2" />
            <g transform={`translate(322,148) rotate(${fanDeg.toFixed(1)})`}>
              {[0, 120, 240].map((a) => (
                <ellipse key={a} cx="0" cy="-22" rx="10" ry="20" fill={params.fault === 'outdoor-fan' ? '#ef4444' : '#38bdf8'} opacity="0.88" transform={`rotate(${a})`} />
              ))}
              <circle r="7" fill="#e2e8f0" />
            </g>
            <circle cx="322" cy="148" r="50" fill="transparent" className={hotStroke(selectedSub === 'outdoor')} />
          </g>

          {/* Inverter IPM PCB */}
          <g className="cursor-pointer" onClick={() => onSelectSub('ipm')}>
            <rect x="378" y="88" width="54" height="58" rx="3" fill={params.fault === 'ipm-overcurrent' ? '#7f1d1d' : '#0f172a'} stroke="#00875A" strokeWidth="1.8" />
            <text x="405" y="114" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="800" fill="#86efac">IPM</text>
            <text x="405" y="128" textAnchor="middle" fontSize="7" fontFamily="monospace" fill="#7dd3fc">PFC</text>
            <rect x="374" y="84" width="62" height="66" fill="transparent" className={hotStroke(selectedSub === 'ipm')} />
          </g>

          {/* 4-way reversing valve */}
          <g className="cursor-pointer" onClick={() => onSelectSub('fourway')}>
            <rect x="378" y="158" width="54" height="32" rx="4" fill={params.fault === 'fourway-valve' ? '#7f1d1d' : sim.fourWayOn ? '#ea580c' : '#334155'} stroke="#fbbf24" strokeWidth="1.5" />
            <text x="405" y="177" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fontWeight="800" fill="#fff">V4V</text>
            <rect x="374" y="154" width="62" height="40" fill="transparent" className={hotStroke(selectedSub === 'fourway')} />
          </g>

          {/* EXV stepper valve */}
          <g className="cursor-pointer" onClick={() => onSelectSub('exv')}>
            <rect x="274" y="218" width="60" height="34" rx="4" fill="#1e293b" stroke="#a78bfa" strokeWidth="1.8" />
            <text x="304" y="233" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fontWeight="800" fill="#ddd6fe">EXV</text>
            <text x="304" y="245" textAnchor="middle" fontSize="6.5" fontFamily="monospace" fill="#94a3b8">{sim.exvSteps} pas</text>
            <rect x="270" y="214" width="68" height="42" fill="transparent" className={hotStroke(selectedSub === 'exv')} />
          </g>

          {/* BLDC Compressor */}
          <g className="cursor-pointer" onClick={() => onSelectSub('compressor')}>
            <circle cx="395" cy="235" r="30" fill={params.fault === 'ipm-overcurrent' ? '#7f1d1d' : '#1e293b'} stroke={sim.compFreqHz > 0 ? '#22c55e' : '#0078BF'} strokeWidth="2.4" />
            <g transform={`translate(395,235) rotate(${compDeg.toFixed(1)})`}>
              <line x1="-16" y1="0" x2="16" y2="0" stroke="#fde047" strokeWidth="3" />
              <line x1="0" y1="-16" x2="0" y2="16" stroke="#38bdf8" strokeWidth="3" />
            </g>
            <circle cx="395" cy="235" r="34" fill="transparent" className={hotStroke(selectedSub === 'compressor')} />
          </g>
        </svg>
      </div>
      {sim.errorCode && (
        <div className="mt-2 px-3 py-2 border border-rose-500/60 bg-rose-50 dark:bg-rose-950/50 text-xs font-semibold text-rose-800 dark:text-rose-200 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>{sim.errorCode} — {tr(lang, 'Anomalie sur le système split Inverter', 'عطل في نظام التكييف الإنفرتر', 'Split Inverter AC fault')}</span>
        </div>
      )}
    </div>
  );
};
