import React from 'react';
import { RichText } from './RichText';
import { Lang, tr } from '../types';
import { CapSimParams, CapSimReadout } from '../utils/capacitorPhysics';

interface Props {
  params: CapSimParams;
  sim: CapSimReadout;
  lang: Lang;
  analogyTitle: string;
  analogyText: string;
}

/** Hydraulic analogy: pump = source, narrowing = resistor, elastic membrane in a chamber = capacitor. */
export const CapacitorAnalogyView: React.FC<Props> = ({ sim, lang, analogyTitle, analogyText }) => {
  const cx = 380;
  const cy = 135;
  const bulge = 8 + 42 * Math.min(1, Math.abs(sim.charge));
  const dir = sim.charge >= 0 ? 1 : -1;
  const pipe = 'M90,60 L380,60 L380,85 M380,185 L380,215 L90,215 L90,60';
  return (
    <div className="lab-diagram-stage rounded-xl border border-slate-800 bg-slate-950 p-4 flex flex-col gap-3">
      <svg viewBox="0 0 560 270" className="w-full" direction="ltr" role="img" aria-label={analogyTitle}>
        {/* pipes */}
        <path d={pipe} fill="none" stroke="#1e3a5f" strokeWidth={18} strokeLinejoin="round" />
        <path
          d={pipe}
          fill="none"
          stroke="#38bdf8"
          strokeWidth={5}
          strokeDasharray="8 10"
          className={sim.flow > 0.02 ? (sim.ac ? 'cap-flow-ac' : 'ind-flow') : undefined}
          style={{ animationDuration: `${Math.max(0.5, 2.4 - 2 * sim.flow)}s`, opacity: 0.3 + 0.7 * sim.flow }}
        />
        {/* pump */}
        <circle cx={90} cy={137} r={30} fill="#0f172a" stroke="#38bdf8" strokeWidth={3} />
        <path d="M78,150 L90,120 L102,150" fill="none" stroke="#38bdf8" strokeWidth={3} />
        <text x={90} y={192} textAnchor="middle" fontSize="11" fill="#e2e8f0">
          {tr(lang, 'pompe = source', 'المضخّة = المنبع', 'pump = source')}
        </text>
        {/* narrowing (resistor) */}
        <rect x={210} y={50} width={60} height={20} fill="#fbbf24" opacity={0.5} />
        <text x={240} y={40} textAnchor="middle" fontSize="11" fill="#fbbf24">
          {tr(lang, 'rétrécissement = R', 'تضيّق = R', 'narrowing = R')}
        </text>
        {/* chamber with membrane */}
        <rect x={cx - 70} y={cy - 50} width={140} height={100} rx={16} fill="#0b1220" stroke="#475569" strokeWidth={3} />
        <g className={sim.ac ? 'cap-swap' : undefined}>
          <rect x={cx - 66} y={cy - 46} width={132} height={46 + dir * bulge * 0.6} fill="#0ea5e9" opacity={0.35} />
        </g>
        <path d={`M${cx - 68},${cy} Q${cx},${cy + dir * bulge} ${cx + 68},${cy}`} fill="none" stroke="#e879f9" strokeWidth={4} />
        <text x={cx + 82} y={cy - 4} fontSize="11" fill="#e879f9" fontWeight="700">
          {tr(lang, 'membrane = isolant', 'الغشاء = العازل', 'membrane = insulator')}
        </text>
        <text x={cx + 82} y={cy + 12} fontSize="11" fill="#e2e8f0">
          {tr(lang, 'déformation = charge Q', 'التشوّه = الشحنة Q', 'stretch = charge Q')}
        </text>
        <text x={cx + 82} y={cy + 28} fontSize="11" fill="#e2e8f0">
          {tr(lang, 'pression = tension U', 'الضغط = الجهد U', 'pressure = voltage U')}
        </text>
        <text x={280} y={250} textAnchor="middle" fontSize="11" fill="#94a3b8">
          {sim.ac
            ? tr(lang, 'la membrane va et vient : l’eau oscille dans tout le circuit', 'يذهب الغشاء ويجيء: يتذبذب الماء في كل الدارة', 'the membrane flexes back and forth: water oscillates in the whole loop')
            : tr(lang, 'membrane tendue : la pression la retient, le débit s’arrête', 'الغشاء مشدود: يحبسه الضغط ويتوقّف التدفّق', 'membrane stretched: pressure holds it, flow stops')}
        </text>
      </svg>
      <div className="lab-analogy-note rounded-lg bg-slate-900/80 border border-slate-800 p-3">
        <div className="text-xs font-bold text-fuchsia-300">{analogyTitle}</div>
        <div className="text-sm text-slate-200 mt-1 leading-relaxed">
          <RichText text={analogyText} />
        </div>
      </div>
    </div>
  );
};
