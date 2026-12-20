import React from 'react';
import { RichText } from './RichText';
import { Lang, tr } from '../types';
import { InductorSimReadout } from '../utils/inductorPhysics';

interface Props {
  sim: InductorSimReadout;
  lang: Lang;
  analogyTitle: string;
  analogyText: string;
}

/** Hydraulic analogy: the inductor is a paddle wheel coupled to a heavy flywheel. */
export const InductorAnalogyView: React.FC<Props> = ({ sim, lang, analogyTitle, analogyText }) => {
  const speed = sim.flow;
  const spinDur = speed > 0.02 ? Math.max(0.5, 6 - 5.5 * speed) : 0;
  const push = sim.pressure;
  const backPush = push < -0.05;
  const arrowLen = 20 + Math.abs(push) * 70;

  return (
    <div className="lab-diagram-stage rounded-xl border border-slate-800 bg-slate-950 p-4 flex flex-col gap-3">
      <svg viewBox="0 0 560 250" className="w-full" direction="ltr" role="img" aria-label={analogyTitle}>
        {/* pipe loop */}
        <rect x={40} y={40} width={480} height={170} rx={24} fill="none" stroke="#1e3a5f" strokeWidth={26} />
        <rect x={40} y={40} width={480} height={170} rx={24} fill="none" stroke="#38bdf8" strokeWidth={10} strokeDasharray="10 14" className={speed > 0.02 ? 'ind-flow' : undefined} style={{ animationDuration: `${Math.max(0.4, 3 - 2.6 * speed)}s`, opacity: 0.3 + 0.7 * speed }} />
        {/* pump */}
        <circle cx={40} cy={125} r={30} fill="#0f172a" stroke="#fbbf24" strokeWidth={3} />
        <text x={40} y={130} textAnchor="middle" fontSize="12" fontWeight="700" fill="#fbbf24">
          {tr(lang, 'Pompe', 'مضخة', 'Pump')}
        </text>
        {/* flywheel on the top pipe */}
        <g transform="translate(300,40)">
          <circle r={58} fill="#1c1917" stroke="#a78bfa" strokeWidth={4} />
          <g className={spinDur ? 'ind-spin' : undefined} style={{ animationDuration: `${spinDur}s` }}>
            {Array.from({ length: 8 }, (_, i) => {
              const a = (i * Math.PI) / 4;
              return <line key={i} x1={0} y1={0} x2={52 * Math.cos(a)} y2={52 * Math.sin(a)} stroke="#c4b5fd" strokeWidth={i % 2 ? 2 : 4} />;
            })}
            <circle r={14} fill="#a78bfa" />
          </g>
          <text y={82} textAnchor="middle" fontSize="12" fontWeight="700" fill="#c4b5fd">
            {tr(lang, 'Volant d’inertie = L', 'الحذّافة = L', 'Flywheel = L')}
          </text>
        </g>
        {/* pressure arrow */}
        <g transform="translate(160,125)">
          <line x1={backPush ? arrowLen : 0} y1={0} x2={backPush ? 0 : arrowLen} y2={0} stroke={backPush ? '#f43f5e' : '#34d399'} strokeWidth={6} markerEnd={backPush ? 'url(#ind-a-back)' : 'url(#ind-a-fwd)'} />
          <text x={arrowLen / 2} y={-12} textAnchor="middle" fontSize="11" fill={backPush ? '#fda4af' : '#6ee7b7'}>
            {backPush
              ? tr(lang, 'le volant pousse (coup de bélier)', 'الحذّافة تدفع (مطرقة مائية)', 'flywheel pushes back (hammer)')
              : tr(lang, 'pression de la pompe', 'ضغط المضخة', 'pump pressure')}
          </text>
        </g>
        <defs>
          <marker id="ind-a-fwd" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#34d399" />
          </marker>
          <marker id="ind-a-back" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#f43f5e" />
          </marker>
        </defs>
        {/* flow gauge */}
        <g transform="translate(400,170)">
          <rect x={0} y={0} width={110} height={14} rx={7} fill="#1e293b" />
          <rect x={0} y={0} width={110 * speed} height={14} rx={7} fill="#fbbf24" />
          <text x={55} y={30} textAnchor="middle" fontSize="11" fill="#e2e8f0">
            {tr(lang, 'Débit = courant i', 'التدفق = التيار i', 'Flow = current i')}
          </text>
        </g>
      </svg>
      <div className="lab-analogy-note rounded-lg bg-slate-900/80 border border-slate-800 p-3">
        <div className="text-xs font-bold text-violet-300">{analogyTitle}</div>
        <div className="text-sm text-slate-200 mt-1 leading-relaxed">
          <RichText text={analogyText} />
        </div>
      </div>
    </div>
  );
};

