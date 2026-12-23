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
import { CadBadge, CadReticle, CadStudioDefs, CadViewportFrame } from './CadStudioDefs';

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

// ─────────────────────────────────────────────────────────────────────────────
// 1) Lave-vaisselle (Studio CAD)
// ─────────────────────────────────────────────────────────────────────────────
export const DishwasherCutaway: React.FC<{
  params: DishSimParams;
  sim: ReturnType<typeof computeDishSim>;
  lang: Lang;
  selectedSub: DishSubId;
  onSelectSub: (id: DishSubId) => void;
}> = ({ params, sim, lang, selectedSub, onSelectSub }) => {
  const t = useAnimPhase(1);
  const p = 'dw';
  const armFactor = sim.circOn ? Math.max(0.28, Math.abs(Math.sin(t * 7.2))) : 1;
  const pumpDeg = sim.drainOn && !sim.pumpJammed ? (t * 420) % 360 : 0;
  const waterY = 328 - (Math.max(0, Math.min(100, params.waterLevelPct)) / 100) * 58;

  return (
    <CadViewportFrame
      title={tr(lang, 'Coupe studio CAO — lave-vaisselle', 'مقطع هندسي — جلّاية الصحون', 'Studio CAD cutaway — dishwasher')}
      badgeText={sim.errorCode ?? `${Math.round(params.waterTempC)} °C`}
      badgeTone={sim.errorCode ? 'fault' : sim.heaterOn ? 'live' : 'ok'}
      footer={
        sim.errorCode ? (
          <div className="px-3 py-2 rounded border border-rose-400/60 bg-rose-500/10 text-xs font-medium text-rose-800 dark:text-rose-200 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{sim.errorCode} — {tr(lang, 'Anomalie détectée sur le lave-vaisselle', 'تم رصد عطل في الجلّاية', 'Fault detected on dishwasher')}</span>
          </div>
        ) : undefined
      }
    >
      <div dir="ltr" className="text-slate-400 dark:text-slate-600">
        <svg viewBox="0 0 436 436" className="w-full max-w-[470px] mx-auto block select-none">
          <CadStudioDefs idPrefix={p} />
          <rect x="0" y="0" width="436" height="436" fill={`url(#${p}-grid-lg)`} opacity="0.65" />
          <ellipse cx="218" cy="416" rx="176" ry="10" fill={`url(#${p}-floor)`} />

          {/* Leveling feet */}
          <rect x="66" y="399" width="22" height="10" rx="2" fill="#334155" />
          <rect x="348" y="399" width="22" height="10" rx="2" fill="#334155" />

          {/* 2.5D side bevel */}
          <polygon points="384,26 398,38 398,392 384,402" fill={`url(#${p}-cab-side)`} stroke="#94a3b8" strokeWidth="0.9" />

          {/* Outer cabinet */}
          <g filter={`url(#${p}-sh-deep)`}>
            <rect x="42" y="20" width="342" height="382" rx="7" fill={`url(#${p}-cab)`} stroke="#94a3b8" strokeWidth="1.2" />
          </g>

          {/* Top OLED fascia + PCB accent */}
          <g className="cursor-pointer" onClick={() => onSelectSub('pcb')}>
            <rect x="42" y="20" width="342" height="58" rx="7" fill={`url(#${p}-oled)`} stroke="#475569" strokeWidth="1.1" />
            <rect x="58" y="32" width="14" height="34" rx="1.5" fill={`url(#${p}-pcb-green)`} stroke="#22c55e" strokeWidth="0.5" />
            <circle cx="65" cy="41" r="2" fill={params.running ? '#34d399' : '#64748b'} />
            <circle cx="65" cy="50" r="2" fill={sim.heaterOn ? '#fb923c' : '#475569'} />
            <circle cx="65" cy="59" r="2" fill={sim.errorCode ? '#f43f5e' : '#38bdf8'} />
            <text x="128" y="55" fontSize="19" fontFamily="ui-monospace, monospace" fontWeight="700" fill={sim.errorCode ? '#fb7185' : '#6ee7b7'}>
              {sim.errorCode ?? `${Math.round(params.waterTempC)}°C`}
            </text>
            <text x="364" y="47" textAnchor="end" fontSize="9" fontFamily="ui-monospace, monospace" fill="#7dd3fc" fontWeight="700">
              {sim.meta.label.en.toUpperCase()}
            </text>
            <text x="364" y="59" textAnchor="end" fontSize="7" fontFamily="ui-monospace, monospace" fill="#94a3b8">
              230V~ · LNK304
            </text>
            <rect x="42" y="20" width="342" height="24" rx="7" fill={`url(#${p}-glass)`} pointerEvents="none" />
            <CadReticle x={48} y={25} w={330} h={48} active={selectedSub === 'pcb'} />
          </g>

          {/* Door microswitch SW1 */}
          <g className="cursor-pointer" onClick={() => onSelectSub('door')}>
            <rect x="346" y="92" width="28" height="32" rx="3" fill={`url(#${p}-graphite)`} stroke="#94a3b8" strokeWidth="0.9" filter={`url(#${p}-sh-part)`} />
            <circle cx="360" cy="103" r="4" fill={params.doorClosed && params.fault !== 'door-switch' ? '#10b981' : '#ef4444'} />
            <text x="360" y="118" textAnchor="middle" fontSize="6.5" fontFamily="ui-monospace, monospace" fontWeight="700" fill="#e2e8f0">SW1</text>
            <CadReticle x={342} y={88} w={36} h={40} active={selectedSub === 'door'} />
          </g>

          {/* Brushed stainless inner wash tub */}
          <rect x="64" y="90" width="272" height="240" rx="5" fill={`url(#${p}-steel)`} stroke="#64748b" strokeWidth="1.3" />
          <rect x="70" y="96" width="260" height="228" rx="3" fill="#dbe3ec" stroke="#94a3b8" strokeWidth="0.8" />
          {/* Sound insulation side mat */}
          <rect x="54" y="90" width="8" height="240" rx="1" fill="#475569" opacity="0.55" />

          {/* Upper & lower stainless wire dish racks + porcelain plates */}
          {[142, 224].map((ry, idx) => (
            <g key={ry}>
              {/* Rack rails */}
              <line x1="76" y1={ry} x2="324" y2={ry} stroke="#475569" strokeWidth="2.4" />
              <line x1="76" y1={ry + 4} x2="324" y2={ry + 4} stroke="#94a3b8" strokeWidth="1" />
              {[104, 134, 164, 194, 224, 254, 284].map((dx) => (
                <g key={dx}>
                  <ellipse cx={dx} cy={ry - (idx === 0 ? 17 : 21)} rx="6.5" ry={idx === 0 ? 15 : 19} fill="#f8fafc" stroke="#94a3b8" strokeWidth="0.8" />
                  <ellipse cx={dx + 1.5} cy={ry - (idx === 0 ? 17 : 21)} rx="3.2" ry={idx === 0 ? 11 : 14} fill="none" stroke="#cbd5e1" strokeWidth="0.7" />
                </g>
              ))}
            </g>
          ))}

          {/* Rotating airfoil spray arms + directional water fan jets */}
          <g className="cursor-pointer" onClick={() => onSelectSub('arms')}>
            {[166, 248].map((ay) => (
              <g key={ay}>
                <line x1={200 - 82 * armFactor} y1={ay} x2={200 + 82 * armFactor} y2={ay} stroke={`url(#${p}-graphite)`} strokeWidth="6" strokeLinecap="round" />
                <line x1={200 - 78 * armFactor} y1={ay - 1} x2={200 + 78 * armFactor} y2={ay - 1} stroke="#cbd5e1" strokeWidth="1.3" strokeLinecap="round" opacity="0.65" />
                <circle cx="200" cy={ay} r="6.5" fill={`url(#${p}-steel)`} stroke="#475569" strokeWidth="0.9" />
                {sim.circOn &&
                  [-62, -32, 0, 32, 62].map((off) => (
                    <line
                      key={off}
                      x1={200 + off * armFactor}
                      y1={ay - 4}
                      x2={200 + off * armFactor + Math.sin(t * 9 + off) * 4}
                      y2={ay - 38}
                      stroke="#38bdf8"
                      strokeWidth="2.1"
                      strokeDasharray="6 4"
                      strokeLinecap="round"
                      opacity="0.82"
                    />
                  ))}
              </g>
            ))}
            <CadReticle x={92} y={148} w={216} h={118} active={selectedSub === 'arms'} />
          </g>

          {/* Soft dry steam shimmer */}
          {sim.dryOn &&
            [115, 165, 225, 275].map((sx) => (
              <path
                key={sx}
                d={`M${sx},282 Q${sx + Math.sin(t * 3 + sx) * 7},215 ${sx},150`}
                fill="none"
                stroke="#f59e0b"
                strokeWidth="2"
                strokeDasharray="5 5"
                opacity="0.58"
              />
            ))}

          {/* Inlet water stream */}
          {sim.inletOn && (
            <path d={`M72,115 Q120,122 132,${waterY}`} fill="none" stroke="#38bdf8" strokeWidth="3.6" strokeDasharray="7 5" opacity="0.85">
              <animate attributeName="stroke-dashoffset" from="24" to="0" dur="0.4s" repeatCount="indefinite" />
            </path>
          )}

          {/* Sump water */}
          {params.waterLevelPct > 1 && (
            <rect
              x="71"
              y={waterY}
              width="258"
              height={323 - waterY}
              fill={params.soilLevelPct > 60 ? `url(#${p}-water-dirty)` : `url(#${p}-water)`}
            />
          )}

          {/* Recessed base sump machinery bay */}
          <rect x="58" y="334" width="320" height="60" rx="4" fill="#cbd5e1" fillOpacity="0.65" stroke="#94a3b8" strokeWidth="0.9" />

          {/* Circulation pump PC1 */}
          <g className="cursor-pointer" onClick={() => onSelectSub('circ')} filter={`url(#${p}-sh-part)`}>
            <rect x="68" y="346" width="56" height="36" rx="4" fill={sim.circOn ? '#0c4a6e' : `url(#${p}-graphite)`} stroke={sim.circOn ? '#38bdf8' : '#64748b'} strokeWidth="1.2" />
            {[352, 358, 364, 370, 376].map((fy) => (
              <line key={fy} x1="72" y1={fy} x2="88" y2={fy} stroke="#cbd5e1" strokeWidth="0.8" opacity="0.45" />
            ))}
            <text x="104" y="367" textAnchor="middle" fontSize="7" fontFamily="ui-monospace, monospace" fontWeight="700" fill="#e2e8f0">
              {sim.circOn ? 'ON' : 'PC1'}
            </text>
            <CadBadge x={96} y={392} label="CIRC · 95W" tone={sim.circOn ? 'info' : 'neutral'} />
            <CadReticle x={64} y={341} w={64} h={45} active={selectedSub === 'circ'} />
          </g>

          {/* Tubular flow heater EH1 */}
          <g className="cursor-pointer" onClick={() => onSelectSub('heater')} filter={`url(#${p}-sh-part)`}>
            {sim.heaterOn && <ellipse cx="198" cy="356" rx="54" ry="14" fill={`url(#${p}-heater-glow)`} />}
            <rect
              x="136"
              y="349"
              width="124"
              height="13"
              rx="6.5"
              fill={params.fault === 'heater-open' ? '#64748b' : sim.heaterOn ? `url(#${p}-copper-hot)` : `url(#${p}-copper)`}
              stroke="#475569"
              strokeWidth="0.9"
            />
            <CadBadge
              x={198}
              y={374}
              label={params.fault === 'heater-open' ? 'EH1 OPEN' : sim.heaterOn ? 'EH1 · 1950W' : 'EH1 · NTC'}
              tone={params.fault === 'heater-open' ? 'fault' : sim.heaterOn ? 'warn' : 'neutral'}
            />
            <CadReticle x={131} y={343} w={134} h={24} active={selectedSub === 'heater'} />
          </g>

          {/* Optical turbidity sensor TB1 */}
          <g className="cursor-pointer" onClick={() => onSelectSub('turbidity')}>
            <circle cx="198" cy="386" r="9.5" fill={params.fault === 'turbidity' ? '#7f1d1d' : '#1e293b'} stroke={params.fault === 'turbidity' ? '#f43f5e' : '#38bdf8'} strokeWidth="1.2" />
            <text x="198" y="388.5" textAnchor="middle" fontSize="6" fontFamily="ui-monospace, monospace" fontWeight="700" fill="#bae6fd">TB1</text>
            <CadReticle x={185} y={373} w={26} h={26} active={selectedSub === 'turbidity'} />
          </g>

          {/* Aquastop float switch AQ1 */}
          <g className="cursor-pointer" onClick={() => onSelectSub('aquastop')} filter={`url(#${p}-sh-part)`}>
            <rect x="272" y="366" width="44" height="22" rx="3" fill={sim.leak ? '#7f1d1d' : `url(#${p}-graphite)`} stroke={sim.leak ? '#f43f5e' : '#38bdf8'} strokeWidth="1.1" />
            <text x="294" y="380" textAnchor="middle" fontSize="6.8" fontFamily="ui-monospace, monospace" fontWeight="700" fill="#f8fafc">
              {sim.leak ? 'FUITE!' : 'AQ1'}
            </text>
            <CadReticle x={268} y={362} w={52} h={30} active={selectedSub === 'aquastop'} />
          </g>

          {/* Drain pump volute impeller */}
          <g className="cursor-pointer" onClick={() => onSelectSub('drain')} filter={`url(#${p}-sh-part)`}>
            <circle cx="348" cy="364" r="19" fill={sim.pumpJammed ? '#7f1d1d' : `url(#${p}-graphite)`} stroke={sim.pumpJammed ? '#f43f5e' : sim.drainOn ? '#10b981' : '#94a3b8'} strokeWidth="1.5" />
            <g transform={`translate(348,364) rotate(${pumpDeg.toFixed(1)})`}>
              {[0, 90, 180, 270].map((a) => (
                <path key={a} d="M-2,-12 Q2,-6 2,0 Q-2,6 -2,12" fill="none" stroke={sim.pumpJammed ? '#fca5a5' : '#7dd3fc'} strokeWidth="2.8" strokeLinecap="round" transform={`rotate(${a})`} />
              ))}
              <circle r="3.5" fill="#e2e8f0" />
            </g>
            <CadReticle x={325} y={341} w={46} h={46} active={selectedSub === 'drain'} />
          </g>
        </svg>
      </div>
    </CadViewportFrame>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// 2) Réfrigérateur Inverter R600a (Studio CAD)
// ─────────────────────────────────────────────────────────────────────────────
export const FridgeCutaway: React.FC<{
  params: FridgeSimParams;
  sim: ReturnType<typeof computeFridgeSim>;
  lang: Lang;
  selectedSub: FridgeSubId;
  onSelectSub: (id: FridgeSubId) => void;
}> = ({ params, sim, lang, selectedSub, onSelectSub }) => {
  const t = useAnimPhase(1);
  const p = 'fr';
  const fanDeg = sim.fanOn ? (t * 440) % 360 : 0;
  const compDeg = sim.freqHz > 0 ? (t * (80 + sim.freqHz * 4.2)) % 360 : 0;

  return (
    <CadViewportFrame
      title={tr(lang, 'Coupe studio CAO — réfrigérateur Inverter R600a', 'مقطع هندسي — ثلاجة إنفرتر R600a', 'Studio CAD cutaway — Inverter fridge (R600a)')}
      badgeText={sim.errorCode ?? `${sim.freqHz} Hz`}
      badgeTone={sim.errorCode ? 'fault' : sim.freqHz > 0 ? 'ok' : 'live'}
      footer={
        sim.errorCode ? (
          <div className="px-3 py-2 rounded border border-rose-400/60 bg-rose-500/10 text-xs font-medium text-rose-800 dark:text-rose-200 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{sim.errorCode} — {tr(lang, 'Anomalie système frigorifique / Inverter', 'عطل في نظام التبريد أو الإنفرتر', 'Refrigeration / Inverter fault')}</span>
          </div>
        ) : undefined
      }
    >
      <div dir="ltr" className="text-slate-400 dark:text-slate-600">
        <svg viewBox="0 0 436 446" className="w-full max-w-[470px] mx-auto block select-none">
          <CadStudioDefs idPrefix={p} />
          <rect x="0" y="0" width="436" height="446" fill={`url(#${p}-grid-lg)`} opacity="0.65" />
          <ellipse cx="212" cy="426" rx="164" ry="10" fill={`url(#${p}-floor)`} />

          {/* Insulated cabinet with polyurethane cutaway rim */}
          <g filter={`url(#${p}-sh-deep)`}>
            <rect x="64" y="22" width="242" height="332" rx="7" fill={`url(#${p}-cab)`} stroke="#94a3b8" strokeWidth="1.2" />
          </g>
          {/* Foam insulation layer hint */}
          <rect x="70" y="28" width="230" height="320" rx="5" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="0.8" />

          {/* Freezer compartment (top) */}
          <rect x="78" y="34" width="214" height="108" rx="4" fill={`url(#${p}-freezer-cav)`} stroke="#94a3b8" strokeWidth="1" />
          <text x="90" y="57" fontSize="14" fontFamily="ui-monospace, monospace" fontWeight="700" fill="#1e3a5f">
            {params.freezerTempC.toFixed(1)} °C
          </text>
          <text x="90" y="69" fontSize="6.5" fontFamily="ui-monospace, monospace" fontWeight="700" fill="#475569">
            FREEZER · NO-FROST
          </text>

          {/* Insulated divider wall */}
          <rect x="76" y="142" width="218" height="10" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="0.7" />

          {/* Fridge compartment (bottom) */}
          <rect x="78" y="152" width="214" height="190" rx="4" fill={params.doorClosed ? `url(#${p}-fridge-cav)` : '#fef9c3'} stroke="#94a3b8" strokeWidth="1" />
          <text x="90" y="176" fontSize="15" fontFamily="ui-monospace, monospace" fontWeight="700" fill="#0f3f60">
            +{params.fridgeTempC.toFixed(1)} °C
          </text>
          {/* Glass shelves */}
          {[212, 266, 314].map((sy) => (
            <g key={sy}>
              <rect x="82" y={sy} width="206" height="4" rx="1" fill="#e0f2fe" stroke="#94a3b8" strokeWidth="0.5" opacity="0.9" />
            </g>
          ))}

          {/* Cold airflow vectors */}
          {sim.fanOn &&
            [122, 174, 224].map((ax, i) => (
              <line
                key={ax}
                x1={ax}
                y1={142}
                x2={ax}
                y2={208 + ((t * 50 + i * 25) % 85)}
                stroke="#0284c7"
                strokeWidth="2.4"
                strokeDasharray="6 6"
                strokeLinecap="round"
                opacity="0.58"
              />
            ))}

          {/* Finned aluminum evaporator + ducted 12 V fan */}
          <g className="cursor-pointer" onClick={() => onSelectSub('evap')} filter={`url(#${p}-sh-part)`}>
            <rect x="200" y="44" width="80" height="82" rx="4" fill={params.frostPct > 55 ? '#e0f2fe' : `url(#${p}-graphite)`} stroke="#64748b" strokeWidth="1.2" />
            {[54, 66, 78, 90, 102, 114].map((fy) => (
              <line key={fy} x1="206" y1={fy} x2="274" y2={fy} stroke="#cbd5e1" strokeWidth="1.6" opacity="0.7" />
            ))}
            <circle cx="240" cy="84" r="17.5" fill="#0f172a" stroke="#94a3b8" strokeWidth="1.2" />
            <g transform={`translate(240,84) rotate(${fanDeg.toFixed(1)})`}>
              {[0, 120, 240].map((a) => (
                <ellipse key={a} cx="0" cy="-7" rx="3.4" ry="7.5" fill={params.fault === 'fan-jam' ? '#ef4444' : '#7dd3fc'} transform={`rotate(${a})`} />
              ))}
              <circle r="3" fill="#e2e8f0" />
            </g>
            <CadReticle x={195} y={39} w={90} h={92} active={selectedSub === 'evap'} />
          </g>

          {/* Defrost quartz heater */}
          <g className="cursor-pointer" onClick={() => onSelectSub('defrost')}>
            {sim.defrostHeaterOn && <ellipse cx="240" cy="128" rx="36" ry="8" fill={`url(#${p}-heater-glow)`} />}
            <rect x="208" y="125" width="64" height="7" rx="3.5" fill={sim.defrostHeaterOn ? `url(#${p}-copper-hot)` : '#64748b'} stroke="#475569" strokeWidth="0.7" />
            <CadReticle x={202} y={120} w={76} h={17} active={selectedSub === 'defrost'} />
          </g>

          {/* Interior LED + door reed switch */}
          <g className="cursor-pointer" onClick={() => onSelectSub('door')}>
            <rect x="156" y="156" width="62" height="10" rx="5" fill={!params.doorClosed ? '#fef08a' : '#334155'} stroke="#94a3b8" strokeWidth="0.9" />
            <text x="187" y="163.5" textAnchor="middle" fontSize="6" fontFamily="ui-monospace, monospace" fontWeight="700" fill={!params.doorClosed ? '#713f12' : '#e2e8f0'}>
              LED · SW
            </text>
            <CadReticle x={152} y={152} w={70} h={18} active={selectedSub === 'door'} />
          </g>

          {/* NTC probe */}
          <g className="cursor-pointer" onClick={() => onSelectSub('ntc')}>
            <rect x="86" y="220" width="42" height="20" rx="2.5" fill={params.fault === 'ntc-fridge' ? '#7f1d1d' : `url(#${p}-graphite)`} stroke={params.fault === 'ntc-fridge' ? '#f43f5e' : '#10b981'} strokeWidth="1" />
            <text x="107" y="233" textAnchor="middle" fontSize="7" fontFamily="ui-monospace, monospace" fontWeight="700" fill="#a7f3d0">NTC</text>
            <CadReticle x={82} y={216} w={50} h={28} active={selectedSub === 'ntc'} />
          </g>

          {/* Rear copper condenser coil grid */}
          <g className="cursor-pointer" onClick={() => onSelectSub('condenser')} filter={`url(#${p}-sh-part)`}>
            <rect x="320" y="54" width="54" height="232" rx="4" fill={`url(#${p}-graphite)`} stroke="#64748b" strokeWidth="1.1" />
            {[74, 106, 138, 170, 202, 234, 266].map((cy, idx) => (
              <g key={cy}>
                <line
                  x1="326"
                  y1={cy}
                  x2="368"
                  y2={cy}
                  stroke={sim.freqHz > 0 && params.fault !== 'gas-leak' ? `url(#${p}-copper-hot)` : `url(#${p}-copper)`}
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />
                {idx < 6 && (
                  <path
                    d={idx % 2 === 0 ? `M368,${cy} A16,16 0 0 1 368,${cy + 32}` : `M326,${cy} A16,16 0 0 0 326,${cy + 32}`}
                    fill="none"
                    stroke={sim.freqHz > 0 && params.fault !== 'gas-leak' ? '#f97316' : '#c26e3c'}
                    strokeWidth="3"
                  />
                )}
              </g>
            ))}
            <CadBadge x={347} y={44} label={`${sim.condenserTempC} °C`} tone={sim.freqHz > 0 && params.fault !== 'gas-leak' ? 'warn' : 'neutral'} />
            <CadReticle x={315} y={49} w={64} h={242} active={selectedSub === 'condenser'} />
          </g>

          {/* Capillary expansion tube */}
          <g className="cursor-pointer" onClick={() => onSelectSub('capillary')}>
            <path d="M320,256 Q304,244 298,170 L280,92" fill="none" stroke="#94a3b8" strokeWidth="4.5" />
            <path d="M320,256 Q304,244 298,170 L280,92" fill="none" stroke="#a78bfa" strokeWidth="2.2" strokeDasharray="4 3" />
            <CadReticle x={290} y={136} w={30} h={60} active={selectedSub === 'capillary'} />
          </g>

          {/* Recessed compressor machine bay */}
          <rect x="64" y="356" width="310" height="60" rx="5" fill="#cbd5e1" fillOpacity="0.6" stroke="#94a3b8" strokeWidth="0.9" />

          {/* KiCad-style Inverter IPM PCB */}
          <g className="cursor-pointer" onClick={() => onSelectSub('ipm')} filter={`url(#${p}-sh-part)`}>
            <rect x="78" y="366" width="122" height="42" rx="3" fill={params.fault === 'ipm-fault' ? '#7f1d1d' : `url(#${p}-pcb-green)`} stroke="#34d399" strokeWidth="1" />
            <rect x="86" y="374" width="26" height="26" rx="2" fill={`url(#${p}-graphite)`} stroke="#cbd5e1" strokeWidth="0.7" />
            <text x="158" y="384" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fontWeight="700" fill="#ecfdf5">
              IPM · 325V DC
            </text>
            <text x="158" y="397" textAnchor="middle" fontSize="7" fontFamily="ui-monospace, monospace" fill="#a7f3d0">
              {sim.freqHz} Hz SPWM
            </text>
            <CadReticle x={73} y={361} w={132} h={52} active={selectedSub === 'ipm'} />
          </g>

          {/* 3-phase U/V/W harness */}
          <line x1="200" y1="382" x2="270" y2="382" stroke="#d97706" strokeWidth="1.5" />
          <line x1="200" y1="387" x2="270" y2="387" stroke="#0284c7" strokeWidth="1.5" />
          <line x1="200" y1="392" x2="270" y2="392" stroke="#475569" strokeWidth="1.5" />

          {/* Hermetic cast-iron BLDC compressor dome */}
          <g className="cursor-pointer" onClick={() => onSelectSub('compressor')} filter={`url(#${p}-sh-part)`}>
            <circle cx="304" cy="386" r="29" fill={params.fault === 'compressor-lock' ? '#7f1d1d' : `url(#${p}-graphite)`} stroke={sim.freqHz > 0 ? '#10b981' : '#94a3b8'} strokeWidth="1.6" />
            <circle cx="304" cy="386" r="22" fill="none" stroke="#64748b" strokeWidth="0.8" strokeDasharray="3 3" />
            <g transform={`translate(304,386) rotate(${compDeg.toFixed(1)})`}>
              <line x1="-15" y1="0" x2="15" y2="0" stroke="#e2e8f0" strokeWidth="2.6" />
              <line x1="0" y1="-15" x2="0" y2="15" stroke="#38bdf8" strokeWidth="2.6" />
              <circle r="4.5" fill="#94a3b8" stroke="#1e293b" strokeWidth="0.8" />
            </g>
            <CadReticle x={269} y={352} w={70} h={68} active={selectedSub === 'compressor'} />
          </g>
        </svg>
      </div>
    </CadViewportFrame>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// 3) Micro-ondes + étage HT 4 kV (Studio CAD)
// ─────────────────────────────────────────────────────────────────────────────
export const MicrowaveCutaway: React.FC<{
  params: MicroSimParams;
  sim: ReturnType<typeof computeMicroSim>;
  lang: Lang;
  selectedSub: MicroSubId;
  onSelectSub: (id: MicroSubId) => void;
}> = ({ params, sim, lang, selectedSub, onSelectSub }) => {
  const t = useAnimPhase(1);
  const p = 'mw';
  const fanDeg = sim.fanOn ? (t * 460) % 360 : 0;
  const plateShift = sim.turntableOn ? Math.sin(t * 2.2) * 16 : 0;

  return (
    <CadViewportFrame
      title={tr(lang, 'Coupe studio CAO — micro-ondes & étage HT', 'مقطع هندسي — الميكروويف والجهد العالي', 'Studio CAD cutaway — microwave & 4 kV stage')}
      badgeText={sim.errorCode ?? (sim.hvOn ? '2.45 GHz ON' : `${Math.round(params.foodTempC)} °C`)}
      badgeTone={sim.errorCode ? 'fault' : sim.hvOn ? 'live' : 'ok'}
      footer={
        sim.errorCode ? (
          <div className="px-3 py-2 rounded border border-rose-400/60 bg-rose-500/10 text-xs font-medium text-rose-800 dark:text-rose-200 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{sim.errorCode} — {tr(lang, 'Sécurité ou panne sur l’étage HT / micro-ondes', 'عطل أو حماية في دائرة الميكروويف', 'Microwave / HV safety fault')}</span>
          </div>
        ) : undefined
      }
    >
      <div dir="ltr" className="text-slate-400 dark:text-slate-600">
        <svg viewBox="0 0 444 338" className="w-full max-w-[510px] mx-auto block select-none">
          <CadStudioDefs idPrefix={p} />
          <rect x="0" y="0" width="444" height="338" fill={`url(#${p}-grid-lg)`} opacity="0.65" />
          <ellipse cx="222" cy="316" rx="194" ry="10" fill={`url(#${p}-floor)`} />

          {/* Rubber feet */}
          <rect x="44" y="300" width="22" height="9" rx="2" fill="#334155" />
          <rect x="378" y="300" width="22" height="9" rx="2" fill="#334155" />

          {/* 2.5D side bevel */}
          <polygon points="416,32 428,42 428,292 416,302" fill={`url(#${p}-cab-side)`} stroke="#94a3b8" strokeWidth="0.9" />

          {/* Outer brushed metallic chassis */}
          <g filter={`url(#${p}-sh-deep)`}>
            <rect x="20" y="26" width="396" height="276" rx="7" fill={`url(#${p}-cab)`} stroke="#94a3b8" strokeWidth="1.2" />
          </g>

          {/* Dark enameled cooking cavity */}
          <rect x="34" y="44" width="234" height="240" rx="4" fill={sim.grillOn ? '#3b1808' : `url(#${p}-cavity-dark)`} stroke="#64748b" strokeWidth="1.4" />
          <rect x="34" y="44" width="234" height="240" rx="4" fill={`url(#${p}-glass)`} opacity="0.35" pointerEvents="none" />

          {/* Quartz grill tube */}
          <g className="cursor-pointer" onClick={() => onSelectSub('grill')}>
            {sim.grillOn && <ellipse cx="151" cy="64" rx="88" ry="16" fill={`url(#${p}-heater-glow)`} />}
            <rect
              x="62"
              y="56"
              width="178"
              height="12"
              rx="6"
              fill={sim.grillOn ? `url(#${p}-copper-hot)` : '#475569'}
              stroke={sim.grillOn ? '#fde047' : '#334155'}
              strokeWidth="1"
            />
            <CadBadge x={151} y={81} label={sim.grillOn ? 'GRIL 1050W ON' : 'GRIL QUARTZ'} tone={sim.grillOn ? 'warn' : 'neutral'} />
            <CadReticle x={56} y={50} w={190} h={24} active={selectedSub === 'grill'} />
          </g>

          {/* Soft 2.45 GHz standing waves */}
          {sim.hvOn &&
            [114, 152, 190].map((wy, idx) => (
              <path
                key={wy}
                d={`M256,${wy} Q214,${wy + Math.sin(t * 14 + idx) * 14} 174,${wy} T86,${wy}`}
                fill="none"
                stroke="#f59e0b"
                strokeWidth="2.2"
                strokeLinecap="round"
                opacity="0.72"
              />
            ))}

          {/* Waveguide port & mica cover */}
          <g className="cursor-pointer" onClick={() => onSelectSub('waveguide')}>
            <rect x="256" y="102" width="14" height="90" fill={`url(#${p}-steel)`} stroke="#475569" strokeWidth="1" />
            <CadReticle x={252} y={98} w={22} h={98} active={selectedSub === 'waveguide'} />
          </g>

          {/* Turntable glass dish & ceramic bowl */}
          <g className="cursor-pointer" onClick={() => onSelectSub('turntable')}>
            <ellipse cx="151" cy="252" rx="84" ry="11" fill="#475569" stroke="#94a3b8" strokeWidth="1.2" />
            <ellipse cx="151" cy="250" rx="76" ry="8" fill="#cbd5e1" opacity="0.28" />
            <g transform={`translate(${151 + plateShift}, 230)`}>
              <path d="M-28,16 Q-26,-16 0,-18 Q26,-16 28,16 Z" fill={params.foodTempC > 55 ? '#c2410c' : '#d97706'} stroke="#fef3c7" strokeWidth="0.9" />
              <ellipse cx="0" cy="-2" rx="22" ry="5" fill="#f59e0b" opacity="0.55" />
            </g>
            <CadBadge
              x={151}
              y={273}
              label={`${Math.round(params.foodTempC)} °C${params.fault === 'turntable-jam' ? ' · BLOQUÉ' : ''}`}
              tone={params.fault === 'turntable-jam' ? 'fault' : 'info'}
            />
            <CadReticle x={62} y={204} w={178} h={74} active={selectedSub === 'turntable'} />
          </g>

          {/* Electronics / HV bay divider */}
          <rect x="274" y="40" width="128" height="248" rx="4" fill="#cbd5e1" fillOpacity="0.55" stroke="#94a3b8" strokeWidth="0.9" />

          {/* Triple door safety microswitches */}
          <g className="cursor-pointer" onClick={() => onSelectSub('door')}>
            <rect x="278" y="46" width="22" height="58" rx="2" fill={params.doorClosed && params.fault !== 'door-switch' ? '#065f46' : '#7f1d1d'} stroke={params.doorClosed && params.fault !== 'door-switch' ? '#10b981' : '#f43f5e'} strokeWidth="1" />
            <text x="289" y="76" textAnchor="middle" fontSize="6.5" fontFamily="ui-monospace, monospace" fontWeight="700" fill="#f8fafc" transform="rotate(-90 289 76)">
              SW ×3
            </text>
            <CadReticle x={275} y={43} w={28} h={64} active={selectedSub === 'door'} />
          </g>

          {/* Cooling fan */}
          <g className="cursor-pointer" onClick={() => onSelectSub('fan')} filter={`url(#${p}-sh-part)`}>
            <circle cx="354" cy="68" r="21" fill={`url(#${p}-graphite)`} stroke={sim.fanOn ? '#38bdf8' : '#64748b'} strokeWidth="1.4" />
            <g transform={`translate(354,68) rotate(${fanDeg.toFixed(1)})`}>
              {[0, 90, 180, 270].map((a) => (
                <ellipse key={a} cx="0" cy="-9" rx="3.4" ry="8" fill="#7dd3fc" transform={`rotate(${a})`} />
              ))}
              <circle r="3.5" fill="#e2e8f0" />
            </g>
            <CadReticle x={330} y={44} w={48} h={48} active={selectedSub === 'fan'} />
          </g>

          {/* Finned Magnetron assembly */}
          <g className="cursor-pointer" onClick={() => onSelectSub('magnetron')} filter={`url(#${p}-sh-part)`}>
            <rect x="306" y="102" width="90" height="54" rx="4" fill={params.fault === 'magnetron-open' ? '#7f1d1d' : `url(#${p}-steel-h)`} stroke={sim.hvOn ? '#f59e0b' : '#475569'} strokeWidth="1.3" />
            {[110, 118, 126, 134, 142, 150].map((fy) => (
              <line key={fy} x1="312" y1={fy} x2="390" y2={fy} stroke="#64748b" strokeWidth="1" opacity="0.65" />
            ))}
            <rect x="320" y="113" width="62" height="32" rx="2" fill="#0f172a" fillOpacity="0.82" />
            <text x="351" y="128" textAnchor="middle" fontSize="7.5" fontFamily="ui-monospace, monospace" fontWeight="700" fill="#fde68a">
              MAGNETRON
            </text>
            <text x="351" y="139" textAnchor="middle" fontSize="6.5" fontFamily="ui-monospace, monospace" fill="#cbd5e1">
              2.45 GHz
            </text>
            <CadReticle x={301} y={97} w={100} h={64} active={selectedSub === 'magnetron'} />
          </g>

          {/* Laminated MOT 2.1 kV Transformer */}
          <g className="cursor-pointer" onClick={() => onSelectSub('mot')} filter={`url(#${p}-sh-part)`}>
            <rect x="306" y="170" width="90" height="56" rx="4" fill={sim.motHeat > 0.9 ? '#7f1d1d' : `url(#${p}-graphite)`} stroke={sim.hvOn ? '#ef4444' : '#64748b'} strokeWidth="1.4" />
            {/* Dual copper bobbin windows */}
            <rect x="314" y="178" width="20" height="40" rx="2" fill={`url(#${p}-copper)`} stroke="#7c2d12" strokeWidth="0.7" />
            <rect x="368" y="178" width="20" height="40" rx="2" fill={`url(#${p}-copper)`} stroke="#7c2d12" strokeWidth="0.7" />
            <text x="351" y="196" textAnchor="middle" fontSize="7.2" fontFamily="ui-monospace, monospace" fontWeight="700" fill="#fed7aa">
              MOT
            </text>
            <text x="351" y="207" textAnchor="middle" fontSize="6" fontFamily="ui-monospace, monospace" fill="#e2e8f0">
              2.1 kV~
            </text>
            <CadReticle x={301} y={165} w={100} h={66} active={selectedSub === 'mot'} />
          </g>

          {/* HV Capacitor & 12 kV Diode doubler */}
          <g className="cursor-pointer" onClick={() => onSelectSub('hvcap')} filter={`url(#${p}-sh-part)`}>
            <rect x="306" y="238" width="90" height="42" rx="4" fill={params.fault === 'hv-diode-short' || params.fault === 'hv-fuse' ? '#7f1d1d' : `url(#${p}-steel-h)`} stroke="#d97706" strokeWidth="1.3" />
            <rect x="316" y="246" width="70" height="26" rx="2" fill="#0f172a" fillOpacity="0.86" />
            <text x="351" y="257" textAnchor="middle" fontSize="7" fontFamily="ui-monospace, monospace" fontWeight="700" fill="#fde68a">
              C_HV + D_HV
            </text>
            <text x="351" y="268" textAnchor="middle" fontSize="6.5" fontFamily="ui-monospace, monospace" fill={sim.hvOn ? '#fca5a5' : '#94a3b8'}>
              {sim.hvOn ? '−4000 Vpk' : '0 V'}
            </text>
            <CadReticle x={301} y={233} w={100} h={52} active={selectedSub === 'hvcap'} />
          </g>
        </svg>
      </div>
    </CadViewportFrame>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// 4) Climatiseur Inverter Split (Studio CAD)
// ─────────────────────────────────────────────────────────────────────────────
export const AcCutaway: React.FC<{
  params: AcSimParams;
  sim: ReturnType<typeof computeAcSim>;
  lang: Lang;
  selectedSub: AcSubId;
  onSelectSub: (id: AcSubId) => void;
}> = ({ params, sim, lang, selectedSub, onSelectSub }) => {
  const t = useAnimPhase(1);
  const p = 'ac';
  const fanDeg = sim.outdoorFanOn ? (t * 420) % 360 : 0;
  const compDeg = sim.compFreqHz > 0 ? (t * (90 + sim.compFreqHz * 4)) % 360 : 0;
  const isHeat = params.mode === 'heat' && params.fault !== 'fourway-valve';
  const airColor = isHeat ? '#f97316' : '#0ea5e9';

  return (
    <CadViewportFrame
      title={tr(lang, 'Système studio CAO — split Inverter (UI ↔ UE)', 'نظام سبليت إنفرتر — رسم هندسي', 'Studio CAD — Split Inverter (IDU ↔ ODU)')}
      badgeText={sim.errorCode ?? `${sim.compFreqHz} Hz · ${isHeat ? 'HEAT' : 'COOL'}`}
      badgeTone={sim.errorCode ? 'fault' : sim.compFreqHz > 0 ? 'ok' : 'live'}
      footer={
        sim.errorCode ? (
          <div className="px-3 py-2 rounded border border-rose-400/60 bg-rose-500/10 text-xs font-medium text-rose-800 dark:text-rose-200 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{sim.errorCode} — {tr(lang, 'Anomalie sur le système split Inverter', 'عطل في نظام التكييف الإنفرتر', 'Split Inverter AC fault')}</span>
          </div>
        ) : undefined
      }
    >
      <div dir="ltr" className="text-slate-400 dark:text-slate-600">
        <svg viewBox="0 0 472 332" className="w-full max-w-[530px] mx-auto block select-none">
          <CadStudioDefs idPrefix={p} />
          <rect x="0" y="0" width="472" height="332" fill={`url(#${p}-grid-lg)`} opacity="0.65" />
          <ellipse cx="358" cy="296" rx="96" ry="9" fill={`url(#${p}-floor)`} />

          {/* Indoor wall-mounted unit */}
          <g className="cursor-pointer" onClick={() => onSelectSub('indoor')} filter={`url(#${p}-sh-deep)`}>
            <rect x="18" y="34" width="170" height="104" rx="10" fill={`url(#${p}-cab)`} stroke="#94a3b8" strokeWidth="1.2" />
            {/* Top intake louver lines */}
            <line x1="34" y1="42" x2="172" y2="42" stroke="#94a3b8" strokeWidth="0.9" opacity="0.65" />
            <line x1="34" y1="47" x2="172" y2="47" stroke="#94a3b8" strokeWidth="0.9" opacity="0.45" />
            <text x="103" y="61" textAnchor="middle" fontSize="7.5" fontFamily="ui-monospace, monospace" fontWeight="700" fill="#475569">
              {tr(lang, 'UNITÉ INTÉRIEURE', 'الوحدة الداخلية', 'INDOOR UNIT')}
            </text>
            <rect x="34" y="69" width="138" height="30" rx="4" fill={`url(#${p}-oled)`} stroke="#475569" strokeWidth="1" />
            <text x="103" y="88" textAnchor="middle" fontSize="13" fontFamily="ui-monospace, monospace" fontWeight="700" fill={sim.errorCode ? '#fb7185' : isHeat ? '#fdba74' : '#7dd3fc'}>
              {sim.errorCode ?? `${params.roomTempC.toFixed(1)} → ${params.targetTempC}°`}
            </text>
            <CadReticle x={13} y={29} w={180} h={114} active={selectedSub === 'indoor'} />
          </g>

          {/* Motorized louver & directed airflow */}
          <g className="cursor-pointer" onClick={() => onSelectSub('louver')}>
            <rect x="36" y="114" width="134" height="10" rx="3" fill={`url(#${p}-graphite)`} stroke="#94a3b8" strokeWidth="0.7" transform={`rotate(${isHeat ? 18 : -6} 103 119)`} />
            {sim.indoorFanOn &&
              [56, 89, 122, 155].map((lx, i) => (
                <path
                  key={lx}
                  d={`M${lx},136 L${lx + (isHeat ? 5 : 22)},${182 + ((t * 55 + i * 16) % 52)}`}
                  stroke={params.mode === 'fan' ? '#94a3b8' : airColor}
                  strokeWidth="2.6"
                  strokeDasharray="6 5"
                  strokeLinecap="round"
                  opacity="0.7"
                />
              ))}
          </g>

          {/* Room NTC probe */}
          <g className="cursor-pointer" onClick={() => onSelectSub('ntc')} filter={`url(#${p}-sh-part)`}>
            <rect x="24" y="218" width="66" height="24" rx="3" fill={params.fault === 'sensor-room' ? '#7f1d1d' : `url(#${p}-graphite)`} stroke="#10b981" strokeWidth="1" />
            <text x="57" y="233" textAnchor="middle" fontSize="7.2" fontFamily="ui-monospace, monospace" fontWeight="700" fill="#a7f3d0">
              NTC {sim.indoorCoilC.toFixed(0)}°C
            </text>
            <CadReticle x={20} y={214} w={74} h={32} active={selectedSub === 'ntc'} />
          </g>

          {/* Insulated copper R32 lines + comm wire S */}
          <path d="M188,82 L238,82 L238,154 L268,154" fill="none" stroke={isHeat ? '#ea580c' : '#0284c7'} strokeWidth="6" strokeLinecap="round" />
          <path d="M188,82 L238,82 L238,154 L268,154" fill="none" stroke={isHeat ? '#fed7aa' : '#bae6fd'} strokeWidth="2.2" strokeDasharray={sim.compFreqHz > 0 ? '8 6' : undefined} />
          <path d="M188,104 L224,104 L224,228 L268,228" fill="none" stroke={params.fault === 'comm-error' ? '#ef4444' : '#10b981'} strokeWidth="2.4" strokeDasharray="4 4" />
          <CadBadge x={212} y={70} label="R32" tone={isHeat ? 'warn' : 'info'} />
          <CadBadge x={212} y={120} label="S" tone={params.fault === 'comm-error' ? 'fault' : 'active'} />

          {/* Outdoor condenser unit */}
          <polygon points="452,58 464,68 464,274 452,284" fill={`url(#${p}-cab-side)`} stroke="#94a3b8" strokeWidth="0.9" />
          <g filter={`url(#${p}-sh-deep)`}>
            <rect x="266" y="52" width="186" height="232" rx="7" fill={`url(#${p}-cab)`} stroke="#94a3b8" strokeWidth="1.2" />
          </g>
          {/* Rubber mounting pads */}
          <rect x="284" y="284" width="24" height="8" rx="2" fill="#334155" />
          <rect x="410" y="284" width="24" height="8" rx="2" fill="#334155" />
          <text x="359" y="72" textAnchor="middle" fontSize="7.6" fontFamily="ui-monospace, monospace" fontWeight="700" fill="#475569">
            {tr(lang, 'GROUPE EXTÉRIEUR', 'الوحدة الخارجية', 'OUTDOOR UNIT')} · {params.outdoorTempC}°C
          </text>

          {/* Outdoor condenser axial fan */}
          <g className="cursor-pointer" onClick={() => onSelectSub('outdoor')} filter={`url(#${p}-sh-part)`}>
            <circle cx="326" cy="148" r="46" fill={`url(#${p}-graphite)`} stroke={params.fault === 'outdoor-fan' ? '#f43f5e' : '#64748b'} strokeWidth="2" />
            <circle cx="326" cy="148" r="38" fill="none" stroke="#475569" strokeWidth="0.8" />
            <g transform={`translate(326,148) rotate(${fanDeg.toFixed(1)})`}>
              {[0, 120, 240].map((a) => (
                <ellipse key={a} cx="0" cy="-21" rx="9" ry="19" fill={params.fault === 'outdoor-fan' ? '#ef4444' : '#7dd3fc'} opacity="0.85" transform={`rotate(${a})`} />
              ))}
              <circle r="7" fill={`url(#${p}-steel)`} stroke="#334155" strokeWidth="0.8" />
            </g>
            {/* Subtle safety wire guard rings */}
            <circle cx="326" cy="148" r="24" fill="none" stroke="#cbd5e1" strokeWidth="0.6" opacity="0.4" pointerEvents="none" />
            <CadReticle x={275} y={97} w={102} h={102} active={selectedSub === 'outdoor'} />
          </g>

          {/* Vertical KiCad IPM + PFC PCB */}
          <g className="cursor-pointer" onClick={() => onSelectSub('ipm')} filter={`url(#${p}-sh-part)`}>
            <rect x="384" y="88" width="56" height="58" rx="3" fill={params.fault === 'ipm-overcurrent' ? '#7f1d1d' : `url(#${p}-pcb-green)`} stroke="#34d399" strokeWidth="1" />
            <rect x="394" y="96" width="36" height="18" rx="1.5" fill={`url(#${p}-steel)`} stroke="#475569" strokeWidth="0.6" />
            <text x="412" y="127" textAnchor="middle" fontSize="7.5" fontFamily="ui-monospace, monospace" fontWeight="700" fill="#ecfdf5">IPM</text>
            <text x="412" y="138" textAnchor="middle" fontSize="6.5" fontFamily="ui-monospace, monospace" fill="#a7f3d0">PFC 370V</text>
            <CadReticle x={379} y={83} w={66} h={68} active={selectedSub === 'ipm'} />
          </g>

          {/* Brass 4-way reversing valve */}
          <g className="cursor-pointer" onClick={() => onSelectSub('fourway')} filter={`url(#${p}-sh-part)`}>
            <rect x="384" y="158" width="56" height="32" rx="4" fill={params.fault === 'fourway-valve' ? '#7f1d1d' : sim.fourWayOn ? `url(#${p}-copper-hot)` : `url(#${p}-copper)`} stroke="#7c2d12" strokeWidth="1" />
            <text x="412" y="177" textAnchor="middle" fontSize="7.2" fontFamily="ui-monospace, monospace" fontWeight="700" fill="#ffffff">V4V</text>
            <CadReticle x={379} y={153} w={66} h={42} active={selectedSub === 'fourway'} />
          </g>

          {/* EXV stepper expansion valve */}
          <g className="cursor-pointer" onClick={() => onSelectSub('exv')} filter={`url(#${p}-sh-part)`}>
            <rect x="278" y="218" width="64" height="38" rx="4" fill={`url(#${p}-graphite)`} stroke="#a78bfa" strokeWidth="1.2" />
            <circle cx="292" cy="237" r="6" fill={`url(#${p}-copper)`} stroke="#7c2d12" strokeWidth="0.6" />
            <text x="319" y="233" textAnchor="middle" fontSize="7.2" fontFamily="ui-monospace, monospace" fontWeight="700" fill="#ddd6fe">EXV</text>
            <text x="319" y="245" textAnchor="middle" fontSize="6.5" fontFamily="ui-monospace, monospace" fill="#cbd5e1">{sim.exvSteps} pas</text>
            <CadReticle x={273} y={213} w={74} h={48} active={selectedSub === 'exv'} />
          </g>

          {/* Hermetic BLDC rotary compressor */}
          <g className="cursor-pointer" onClick={() => onSelectSub('compressor')} filter={`url(#${p}-sh-part)`}>
            <circle cx="406" cy="238" r="30" fill={params.fault === 'ipm-overcurrent' ? '#7f1d1d' : `url(#${p}-graphite)`} stroke={sim.compFreqHz > 0 ? '#10b981' : '#94a3b8'} strokeWidth="1.6" />
            <circle cx="406" cy="238" r="22" fill="none" stroke="#64748b" strokeWidth="0.8" strokeDasharray="3 3" />
            <g transform={`translate(406,238) rotate(${compDeg.toFixed(1)})`}>
              <line x1="-15" y1="0" x2="15" y2="0" stroke="#e2e8f0" strokeWidth="2.6" />
              <line x1="0" y1="-15" x2="0" y2="15" stroke="#38bdf8" strokeWidth="2.6" />
              <circle r="4.5" fill="#94a3b8" />
            </g>
            <CadReticle x={371} y={203} w={70} h={70} active={selectedSub === 'compressor'} />
          </g>
        </svg>
      </div>
    </CadViewportFrame>
  );
};
