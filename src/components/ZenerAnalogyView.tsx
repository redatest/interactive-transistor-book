import React from 'react';
import { RichText } from './RichText';
import { Lang, tr } from '../types';
import { ZenerSimReadout } from '../utils/zenerPhysics';

interface Props {
  sim: ZenerSimReadout;
  lang: Lang;
  analogyTitle: string;
  analogyText: string;
}

/** Hydraulic analogy: the Zener is the overflow weir of a tank fed through a narrow pipe (R). */
export const ZenerAnalogyView: React.FC<Props> = ({ sim, lang, analogyTitle, analogyText }) => {
  const tankTop = 50;
  const tankBottom = 220;
  const weirY = 100; // weir height = V_Z
  const fullH = tankBottom - weirY;
  const level = Math.max(0, Math.min(1.15, sim.level));
  const waterY = tankBottom - fullH * level;
  const spilling = sim.region === 'breakdown' && sim.spill > 0.02;
  const forward = sim.region === 'forward';
  const inflow = sim.flow;

  return (
    <div className="lab-diagram-stage rounded-xl border border-slate-800 bg-slate-950 p-4 flex flex-col gap-3">
      <svg viewBox="0 0 560 250" className="w-full" direction="ltr" role="img" aria-label={analogyTitle}>
        {/* supply pipe with a narrow section (R) */}
        <rect x={20} y={62} width={90} height={18} fill="#1e3a5f" />
        <rect x={110} y={66} width={70} height={10} fill="#1e3a5f" />
        <rect x={180} y={62} width={40} height={18} fill="#1e3a5f" />
        <line x1={20} y1={71} x2={220} y2={71} stroke="#38bdf8" strokeWidth={5} strokeDasharray="8 10" className={inflow > 0.02 ? 'ind-flow' : undefined} style={{ animationDuration: `${Math.max(0.4, 2.5 - 2 * inflow)}s`, opacity: 0.3 + 0.7 * inflow }} />
        <text x={145} y={56} textAnchor="middle" fontSize="11" fill="#fbbf24" fontWeight="700">
          {tr(lang, 'tuyau étroit = R', 'أنبوب ضيّق = R', 'narrow pipe = R')}
        </text>
        {/* tank */}
        <path d={`M220,${tankTop} L220,${tankBottom} L400,${tankBottom} L400,${weirY}`} fill="none" stroke="#94a3b8" strokeWidth={4} />
        <rect x={222} y={waterY} width={176} height={tankBottom - waterY} fill="#0ea5e9" opacity={0.55} />
        {/* weir */}
        <line x1={400} y1={weirY} x2={430} y2={weirY} stroke="#2dd4bf" strokeWidth={5} />
        <text x={440} y={weirY + 4} fontSize="12" fontWeight="700" fill="#2dd4bf">
          {tr(lang, 'déversoir = V_Z', 'فتحة الفائض = V_Z', 'weir = V_Z')}
        </text>
        {spilling && (
          <path
            d={`M430,${weirY + 2} q18,10 20,${tankBottom - weirY}`}
            fill="none"
            stroke="#2dd4bf"
            strokeWidth={3 + 7 * sim.spill}
            strokeDasharray="6 8"
            className="ind-flow"
            style={{ animationDuration: `${Math.max(0.4, 1.8 - 1.4 * sim.spill)}s` }}
          />
        )}
        {spilling && (
          <text x={470} y={200} fontSize="11" fill="#99f6e4">
            {tr(lang, 'débordement = I_Z', 'الفيض = I_Z', 'overflow = I_Z')}
          </text>
        )}
        {/* outlet to the load */}
        <rect x={300} y={tankBottom} width={14} height={20} fill="#1e3a5f" />
        <text x={307} y={tankBottom + 28} textAnchor="middle" fontSize="11" fill="#34d399">
          {tr(lang, 'vers la charge', 'نحو الحمل', 'to the load')}
        </text>
        {/* level gauge */}
        <line x1={236} y1={waterY} x2={384} y2={waterY} stroke="#e2e8f0" strokeWidth={1} strokeDasharray="3 3" />
        <text x={310} y={waterY - 6} textAnchor="middle" fontSize="11" fill="#e2e8f0">
          {tr(lang, 'niveau = tension', 'المستوى = الجهد', 'level = voltage')}
        </text>
        {forward && (
          <text x={310} y={140} textAnchor="middle" fontSize="12" fill="#34d399" fontWeight="700">
            {tr(lang, 'sens direct : déversoir bas (0,7 V)', 'الاتجاه المباشر: فتحة منخفضة (0.7 V)', 'forward: low weir (0.7 V)')}
          </text>
        )}
      </svg>
      <div className="lab-analogy-note rounded-lg bg-slate-900/80 border border-slate-800 p-3">
        <div className="text-xs font-bold text-teal-300">{analogyTitle}</div>
        <div className="text-sm text-slate-200 mt-1 leading-relaxed">
          <RichText text={analogyText} />
        </div>
      </div>
    </div>
  );
};
