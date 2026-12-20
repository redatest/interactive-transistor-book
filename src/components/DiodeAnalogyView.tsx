import React from 'react';
import { RichText } from './RichText';
import { Lang, tr } from '../types';
import { DiodeSimParams, DiodeSimReadout, isLed } from '../utils/diodePhysics';

interface Props {
  params: DiodeSimParams;
  sim: DiodeSimReadout;
  lang: Lang;
  analogyTitle: string;
  analogyText: string;
}

/** Analogie hydraulique : la diode est un clapet anti-retour à ressort. */
export const DiodeAnalogyView: React.FC<Props> = ({ params, sim, lang, analogyTitle, analogyText }) => {
  const open = Math.max(0, Math.min(1, sim.open));
  const flapDeg = -75 * open; // clapet articulé en haut, s'ouvre vers la droite
  const reverse = params.topology === 'dc' && params.sourceV < 0;
  const flow = sim.flow;
  const led = isLed(params.diode);
  const hammer = params.topology === 'flyback' && !params.switchOn && params.flyback === 'none';
  const note =
    params.topology === 'rectifier'
      ? tr(lang, 'la pompe alterne : le clapet ne s’ouvre que dans un sens', 'المضخة تتناوب: لا ينفتح الصمام إلا في اتجاه واحد', 'the pump alternates: the valve opens one way only')
      : params.topology === 'clipper'
        ? tr(lang, 'soupape vers le caniveau : s’ouvre au-delà du seuil', 'صمام نحو المصرف: ينفتح بعد العتبة', 'relief valve to the drain: opens beyond the threshold')
        : params.topology === 'flyback'
          ? hammer
            ? tr(lang, 'coup de bélier : rien n’absorbe l’élan de l’eau', 'مطرقة مائية: لا شيء يمتصّ اندفاع الماء', 'water hammer: nothing absorbs the water’s momentum')
            : tr(lang, 'by-pass : l’eau lancée tourne et ralentit', 'ممرّ جانبي: يدور الماء المندفع ويتباطأ', 'bypass: the moving water circulates and slows')
          : reverse
            ? tr(lang, 'pression à l’envers : le clapet reste plaqué', 'ضغط معكوس: يبقى الصمام مضغوطاً على مقعده', 'reverse pressure: the flap stays shut')
            : tr(lang, 'la pression vainc le ressort (V_F) puis l’eau passe', 'يغلب الضغط النابض (V_F) ثم يمرّ الماء', 'pressure overcomes the spring (V_F), then water flows');

  return (
    <div className="lab-diagram-stage rounded-xl border border-slate-800 bg-slate-950 p-4 flex flex-col gap-3">
      <svg viewBox="0 0 560 250" className="w-full" direction="ltr" role="img" aria-label={analogyTitle}>
        {/* tuyau */}
        <rect x={20} y={100} width={520} height={50} fill="#1e3a5f" />
        <rect x={20} y={96} width={520} height={4} fill="#94a3b8" />
        <rect x={20} y={150} width={520} height={4} fill="#94a3b8" />
        {/* corps du clapet */}
        <rect x={250} y={70} width={70} height={110} rx={8} fill="#0f172a" stroke="#818cf8" strokeWidth={3} />
        <rect x={262} y={100} width={6} height={50} fill="#475569" />
        {/* siège + battant */}
        <g transform={`translate(268,100) rotate(${reverse ? 0 : flapDeg})`}>
          <rect x={0} y={0} width={6} height={50} rx={2} fill={open > 0.05 ? '#a5b4fc' : '#6366f1'} />
        </g>
        {/* ressort */}
        <path
          d={`M300,82 ${Array.from({ length: 6 }, (_, i) => `L${292 + (i % 2) * 16},${88 + i * (4 + 3 * (1 - open))}`).join(' ')}`}
          fill="none"
          stroke="#fbbf24"
          strokeWidth={2}
        />
        <text x={330} y={66} fontSize="11" fill="#fbbf24" fontWeight="700">
          {tr(lang, 'ressort = seuil V_F', 'النابض = العتبة V_F', 'spring = threshold V_F')}
        </text>
        {/* écoulement */}
        {!reverse && flow > 0.02 && (
          <line
            x1={30}
            y1={125}
            x2={530}
            y2={125}
            stroke="#38bdf8"
            strokeWidth={4 + 6 * flow}
            strokeDasharray="10 12"
            className="ind-flow"
            style={{ animationDuration: `${Math.max(0.35, 2.4 - 2 * flow)}s`, opacity: 0.3 + 0.7 * flow }}
          />
        )}
        {reverse && (
          <>
            <path d="M520,125 L380,125" stroke="#f87171" strokeWidth={6} markerEnd="url(#dio-arr)" />
            <text x={450} y={180} textAnchor="middle" fontSize="12" fill="#fca5a5" fontWeight="700">
              {tr(lang, 'pression inverse', 'ضغط عكسي', 'reverse pressure')}
            </text>
          </>
        )}
        {hammer && (
          <text x={140} y={84} textAnchor="middle" fontSize="22" fill="#f43f5e" fontWeight="800" className="ind-glow">
            ⚡
          </text>
        )}
        {led && sim.glow > 0.02 && <circle cx={440} cy={125} r={26} fill="#fde047" opacity={0.15 + 0.5 * sim.glow} className="ind-glow" />}
        {led && (
          <text x={440} y={200} textAnchor="middle" fontSize="11" fill="#fde68a">
            {tr(lang, 'turbine lumineuse (LED)', 'توربين مضيء (LED)', 'light turbine (LED)')}
          </text>
        )}
        <text x={60} y={86} fontSize="11" fill="#7dd3fc">
          {tr(lang, 'pression = tension', 'الضغط = الجهد', 'pressure = voltage')}
        </text>
        <text x={60} y={180} fontSize="11" fill="#7dd3fc">
          {tr(lang, 'débit = courant', 'التدفّق = التيار', 'flow = current')}
        </text>
        <text x={285} y={225} textAnchor="middle" fontSize="12" fill="#c7d2fe" fontWeight="700">
          {note}
        </text>
        <defs>
          <marker id="dio-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#f87171" />
          </marker>
        </defs>
      </svg>
      <div className="lab-analogy-note rounded-lg bg-slate-900/80 border border-slate-800 p-3">
        <div className="text-xs font-bold text-indigo-300">{analogyTitle}</div>
        <div className="text-sm text-slate-200 mt-1 leading-relaxed">
          <RichText text={analogyText} />
        </div>
      </div>
    </div>
  );
};
