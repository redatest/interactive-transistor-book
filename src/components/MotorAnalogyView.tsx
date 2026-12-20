import React from 'react';
import { RichText } from './RichText';
import { Lang, tr } from '../types';
import { MotorSimParams, MotorSimReadout } from '../utils/motorPhysics';

interface Props {
  params: MotorSimParams;
  sim: MotorSimReadout;
  lang: Lang;
  analogyTitle: string;
  analogyText: string;
}

/** Water-wheel analogy: head = voltage, flow = current, wheel = rotor, brake = load torque, spill = losses. */
export const MotorAnalogyView: React.FC<Props> = ({ sim, lang, analogyTitle, analogyText }) => {
  const cx = 330;
  const cy = 150;
  const r = 70;
  const dur = Math.abs(sim.speedRpm) < 1 ? null : Math.max(0.6, Math.min(12, 9000 / Math.abs(sim.speedRpm)));
  const loss = Number.isFinite(sim.efficiency) ? 1 - sim.efficiency : 0.25;
  return (
    <div className="lab-diagram-stage rounded-xl border border-slate-800 bg-slate-950 p-4 flex flex-col gap-3">
      <svg viewBox="0 0 560 270" className="w-full" direction="ltr" role="img" aria-label={analogyTitle}>
        {/* reservoir (voltage) */}
        <rect x={20} y={40} width={110} height={90} fill="none" stroke="#94a3b8" strokeWidth={3} />
        <rect x={22} y={52} width={106} height={76} fill="#0ea5e9" opacity={0.5} />
        <text x={75} y={32} textAnchor="middle" fontSize="11" fill="#e2e8f0">
          {tr(lang, 'hauteur = tension', 'الارتفاع = الجهد', 'head = voltage')}
        </text>
        {/* flume */}
        <path d={`M130,110 L${cx - 40},${cy - r + 6}`} stroke="#1e3a5f" strokeWidth={16} />
        <path d={`M130,110 L${cx - 40},${cy - r + 6}`} stroke="#38bdf8" strokeWidth={5} strokeDasharray="8 10" className={sim.flow > 0.02 ? 'ind-flow' : undefined} style={{ animationDuration: `${Math.max(0.4, 2.4 - 2 * sim.flow)}s`, opacity: 0.3 + 0.7 * sim.flow }} />
        <text x={190} y={92} textAnchor="middle" fontSize="11" fill="#38bdf8">
          {tr(lang, 'débit = courant', 'التدفّق = التيار', 'flow = current')}
        </text>
        {/* wheel */}
        <circle cx={cx} cy={cy} r={r + 6} fill="#111827" stroke="#475569" strokeWidth={2} />
        <g
          className={dur ? 'ind-spin' : undefined}
          style={dur ? { transformBox: 'view-box', transformOrigin: `${cx}px ${cy}px`, animationDuration: `${dur.toFixed(2)}s`, animationDirection: 'reverse' } : undefined}
        >
          {Array.from({ length: 10 }, (_, i) => (
            <g key={i} transform={`rotate(${i * 36} ${cx} ${cy})`}>
              <line x1={cx} y1={cy} x2={cx} y2={cy - r} stroke="#94a3b8" strokeWidth={2} />
              <rect x={cx - 3} y={cy - r - 2} width={18} height={14} fill="#fb923c" />
            </g>
          ))}
          <circle cx={cx} cy={cy} r={10} fill="#e2e8f0" />
        </g>
        <text x={cx} y={cy + r + 26} textAnchor="middle" fontSize="11" fill="#fb923c" fontWeight="700">
          {tr(lang, 'roue = rotor', 'العجلة = الدوّار', 'wheel = rotor')} · {Math.round(sim.speedRpm)} min⁻¹
        </text>
        {/* brake (load) */}
        <rect x={cx + r + 14} y={cy - 14} width={18 + 40 * sim.load} height={28} rx={4} fill="#f43f5e" opacity={0.4 + 0.6 * sim.load} />
        <text x={cx + r + 20} y={cy + 32} fontSize="11" fill="#f43f5e">
          {tr(lang, 'frein = charge', 'المكبح = الحمل', 'brake = load')}
        </text>
        {/* spill (losses) */}
        <path d={`M${cx - 20},${cy + r + 2} q-10,26 -30,40`} stroke="#64748b" strokeWidth={2 + 8 * loss} fill="none" strokeDasharray="5 6" className="ind-flow" style={{ animationDuration: '1.6s' }} />
        <text x={150} y={250} fontSize="11" fill="#94a3b8">
          {tr(lang, 'eau perdue = pertes', 'الماء الضائع = الضياع', 'spilled water = losses')}
          {Number.isFinite(sim.efficiency) ? ` (${Math.round(loss * 100)} %)` : ''}
        </text>
        {sim.stalled && (
          <text x={cx} y={30} textAnchor="middle" fontSize="12" fill="#f43f5e" fontWeight="700">
            {tr(lang, 'roue bloquée', 'العجلة متوقّفة', 'wheel blocked')}
          </text>
        )}
      </svg>
      <div className="lab-analogy-note rounded-lg bg-slate-900/80 border border-slate-800 p-3">
        <div className="text-xs font-bold text-orange-300">{analogyTitle}</div>
        <div className="text-sm text-slate-200 mt-1 leading-relaxed">
          <RichText text={analogyText} />
        </div>
      </div>
    </div>
  );
};
