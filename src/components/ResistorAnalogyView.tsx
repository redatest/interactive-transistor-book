import React from 'react';
import { RichText } from './RichText';
import { Lang, tr } from '../types';
import { ResistorSimParams, ResistorSimReadout } from '../utils/resistorPhysics';

interface Props {
  params: ResistorSimParams;
  sim: ResistorSimReadout;
  lang: Lang;
  analogyTitle: string;
  analogyText: string;
}

/** Ouverture d'un rétrécissement (px) selon R : 10 Ω très large, 1 MΩ presque fermé. */
const gapOf = (r: number) => Math.max(4, 38 - 6.2 * Math.log10(Math.max(10, r) / 10));

/** Un rétrécissement dans un tuyau horizontal centré en (x, y). */
const Narrow: React.FC<{ x: number; y: number; r: number; label: string; heat?: number; w?: number }> = ({ x, y, r, label, heat = 0, w = 60 }) => {
  const g = gapOf(r);
  const wall = (25 - g / 2) | 0;
  return (
    <g>
      {heat > 0.05 && <rect x={x - w / 2 - 6} y={y - 34} width={w + 12} height={68} rx={10} fill="#f97316" opacity={0.15 + 0.45 * heat} className="ind-glow" />}
      <path d={`M${x - w / 2},${y - 25} L${x - w / 4},${y - 25 + wall} L${x + w / 4},${y - 25 + wall} L${x + w / 2},${y - 25} Z`} fill="#fb7185" />
      <path d={`M${x - w / 2},${y + 25} L${x - w / 4},${y + 25 - wall} L${x + w / 4},${y + 25 - wall} L${x + w / 2},${y + 25} Z`} fill="#fb7185" />
      <text x={x} y={y - 32} textAnchor="middle" fontSize="11" fill="#fda4af" fontWeight="700">
        {label}
      </text>
    </g>
  );
};

const Pipe: React.FC<{ x1: number; x2: number; y: number }> = ({ x1, x2, y }) => (
  <g>
    <rect x={x1} y={y - 25} width={x2 - x1} height={50} fill="#1e3a5f" />
    <rect x={x1} y={y - 29} width={x2 - x1} height={4} fill="#94a3b8" />
    <rect x={x1} y={y + 25} width={x2 - x1} height={4} fill="#94a3b8" />
  </g>
);

const Stream: React.FC<{ x1: number; x2: number; y: number; flow: number }> = ({ x1, x2, y, flow }) =>
  flow > 0.02 ? (
    <line x1={x1} y1={y} x2={x2} y2={y} stroke="#38bdf8" strokeWidth={3 + 6 * flow} strokeDasharray="10 12" className="ind-flow" style={{ animationDuration: `${Math.max(0.35, 2.4 - 2 * flow)}s`, opacity: 0.3 + 0.7 * flow }} />
  ) : null;

export const ResistorAnalogyView: React.FC<Props> = ({ params: p, sim, lang, analogyTitle, analogyText }) => {
  const flow = Math.max(0, Math.min(1, sim.flow));
  const v = sim.v;
  const [h1, h2, h3] = sim.heat;
  const tankH = Math.max(10, Math.min(120, 10 + 110 * Math.min(1, Math.abs(p.sourceV) / 24)));
  let scene: React.ReactNode;
  let note: string;

  if (p.topology === 'parallel') {
    const rs = p.nRes === 3 ? [p.r1, p.r2, p.r3] : [p.r1, p.r2];
    const ys = rs.length === 3 ? [70, 130, 190] : [90, 170];
    const is = [v.i1, v.i2, v.i3];
    scene = (
      <g>
        <rect x={80} y={50} width={14} height={170} fill="#94a3b8" />
        <rect x={470} y={50} width={14} height={170} fill="#94a3b8" />
        {rs.map((r, k) => (
          <g key={k}>
            <Pipe x1={94} x2={470} y={ys[k]} />
            <Narrow x={282} y={ys[k]} r={r} label={`R${k + 1}`} heat={sim.heat[k]} />
            <Stream x1={100} x2={465} y={ys[k]} flow={Math.min(1, (is[k] / Math.max(1e-12, v.I)) * flow * rs.length * 0.7)} />
          </g>
        ))}
      </g>
    );
    note = tr(lang, 'plusieurs conduites côte à côte : le débit total s’additionne', 'عدّة أنابيب جنباً إلى جنب: يُجمع التدفّق الكلي', 'several pipes side by side: total flow adds up');
  } else {
    const items: { r: number; label: string; heat: number }[] =
      p.topology === 'series'
        ? [
            { r: p.r1, label: 'R1', heat: h1 },
            { r: p.r2, label: 'R2', heat: h2 },
            ...(p.nRes === 3 ? [{ r: p.r3, label: 'R3', heat: h3 }] : []),
          ]
        : p.topology === 'tolerance'
          ? [
              { r: p.r1, label: 'R1', heat: 0 },
              { r: p.r2, label: 'R2', heat: 0 },
            ]
          : p.topology === 'sensor'
            ? [
                { r: p.sensorTop ? v.rsn : p.r2, label: p.sensorTop ? 'capteur' : 'R', heat: 0 },
                { r: p.sensorTop ? p.r2 : v.rsn, label: p.sensorTop ? 'R' : 'capteur', heat: 0 },
              ]
            : p.topology === 'pot'
              ? p.potMode === 'rheostat'
                ? [
                    { r: p.r1, label: 'R_s', heat: h1 },
                    { r: Math.max(10, p.wiper * p.potOhm), label: 'x·R_P', heat: h2 },
                  ]
                : [
                    { r: Math.max(10, (1 - p.wiper) * p.potOhm), label: '(1−x)·R_P', heat: 0 },
                    { r: Math.max(10, p.wiper * p.potOhm), label: 'x·R_P', heat: 0 },
                  ]
              : [{ r: p.topology === 'tempco' ? v.rT : p.r1, label: 'R', heat: h1 }];
    const n = items.length;
    const xs = items.map((_, k) => 130 + ((k + 0.5) * 360) / n);
    const tap = p.topology === 'tolerance' || p.topology === 'sensor' || (p.topology === 'pot' && p.potMode === 'divider');
    const vMid = p.topology === 'tolerance' ? v.nom : v.vo;
    scene = (
      <g>
        <Pipe x1={100} x2={520} y={130} />
        {items.map((it, k) => (
          <Narrow key={k} x={xs[k]} y={130} r={it.r} label={it.label} heat={it.heat} w={Math.min(80, 300 / n)} />
        ))}
        <Stream x1={105} x2={515} y={130} flow={flow} />
        {tap && (
          <g>
            <rect x={(xs[0] + xs[1]) / 2 - 4} y={60} width={8} height={45} fill="#94a3b8" />
            <circle cx={(xs[0] + xs[1]) / 2} cy={52} r={16} fill="#0f172a" stroke="#7dd3fc" strokeWidth={2} />
            <line
              x1={(xs[0] + xs[1]) / 2}
              y1={52}
              x2={(xs[0] + xs[1]) / 2 + 11 * Math.cos(Math.PI * (1 - Math.min(1, Math.max(0, vMid / Math.max(1e-9, p.sourceV)))))}
              y2={52 - 11 * Math.sin(Math.PI * (1 - Math.min(1, Math.max(0, vMid / Math.max(1e-9, p.sourceV)))))}
              stroke="#7dd3fc"
              strokeWidth={2}
            />
            <text x={(xs[0] + xs[1]) / 2 + 24} y={56} fontSize="11" fill="#7dd3fc" fontWeight="700">
              V_out
            </text>
          </g>
        )}
      </g>
    );
    note =
      p.topology === 'series'
        ? tr(lang, 'rétrécissements à la file : chacun coûte une part de la pression', 'تضيّقات متتالية: كلٌّ منها يأخذ جزءاً من الضغط', 'narrowings in a row: each one costs part of the pressure')
        : p.topology === 'power'
          ? tr(lang, 'le frottement dans le rétrécissement devient chaleur', 'يتحوّل الاحتكاك في التضيّق إلى حرارة', 'friction in the narrowing becomes heat')
          : tap
            ? tr(lang, 'le manomètre du milieu lit la pression partagée', 'يقرأ المانومتر في الوسط الضغط المقسوم', 'the gauge in the middle reads the shared pressure')
            : tr(lang, 'pression = tension, débit = courant, rétrécissement = résistance', 'الضغط = الجهد، التدفّق = التيار، التضيّق = المقاومة', 'pressure = voltage, flow = current, narrowing = resistance');
  }

  return (
    <div className="lab-diagram-stage rounded-xl border border-slate-800 bg-slate-950 p-4 flex flex-col gap-3">
      <svg viewBox="0 0 560 250" className="w-full" direction="ltr" role="img" aria-label={analogyTitle}>
        {/* réservoir : hauteur d'eau = tension */}
        <rect x={20} y={20} width={60} height={200} fill="none" stroke="#94a3b8" strokeWidth={2} />
        <rect x={22} y={218 - tankH} width={56} height={tankH} fill="#1d4ed8" opacity={0.75} />
        <text x={50} y={238} textAnchor="middle" fontSize="11" fill="#7dd3fc">
          {tr(lang, 'pression = E', 'الضغط = E', 'pressure = E')}
        </text>
        {scene}
        <text x={300} y={240} textAnchor="middle" fontSize="12" fill="#fecdd3" fontWeight="700">
          {note}
        </text>
      </svg>
      <div className="lab-analogy-note rounded-lg bg-slate-900/80 border border-slate-800 p-3">
        <div className="text-xs font-bold text-rose-300">{analogyTitle}</div>
        <div className="text-sm text-slate-200 mt-1 leading-relaxed">
          <RichText text={analogyText} />
        </div>
      </div>
    </div>
  );
};
