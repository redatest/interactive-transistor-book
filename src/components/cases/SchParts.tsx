import React from 'react';

// Symboles communs des schémas animés (viewBox 760 × 300) : ils portent les mêmes repères que la carte PCB
// (J1, C_X2, L1, U2…) afin que l'élève retrouve chaque composant d'une vue à l'autre.

const INK = 'stroke-stone-700 dark:stroke-stone-200';
const WIRE = 'stroke-stone-500 dark:stroke-stone-400';
const BOX = 'fill-white stroke-stone-600 dark:fill-stone-900 dark:stroke-stone-300';
const BAD = 'fill-rose-50 stroke-rose-500 dark:fill-rose-950/40';

type Anchor = 'start' | 'middle' | 'end';

/** Repère de composant, identique à la sérigraphie de la carte. */
export const Ref: React.FC<{ x: number; y: number; t: string; a?: Anchor; bad?: boolean }> = ({ x, y, t, a = 'start', bad }) => (
  <text x={x} y={y} textAnchor={a} className={`${bad ? 'fill-rose-600 dark:fill-rose-400' : 'fill-sky-700 dark:fill-sky-300'} text-[8px] font-bold`} style={{ fontFamily: 'ui-monospace, monospace' }}>
    {t}
  </text>
);

/** Borne d'un bornier à vis posée sur un fil (carré + vis). */
export const Term: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g>
    <rect x={x - 5} y={y - 5} width={10} height={10} rx={1.5} className="fill-sky-100 stroke-sky-600 dark:fill-sky-950/60 dark:stroke-sky-400" strokeWidth={1.1} />
    <circle cx={x} cy={y} r={2.2} className="fill-stone-300 stroke-stone-600 dark:fill-stone-600 dark:stroke-stone-300" strokeWidth={0.7} />
  </g>
);

/** Connecteur à broches (header) vertical : renvoie rien, les broches sont à x, y + i·pitch. */
export const Header: React.FC<{ x: number; y: number; n: number; pitch?: number; labels?: string[]; side?: 'left' | 'right' }> = ({ x, y, n, pitch = 12, labels, side = 'right' }) => (
  <g>
    <rect x={x - 5} y={y - 6} width={10} height={(n - 1) * pitch + 12} rx={1.5} className="fill-stone-800 stroke-stone-600 dark:fill-stone-700 dark:stroke-stone-400" strokeWidth={0.8} />
    {Array.from({ length: n }, (_, i) => (
      <g key={i}>
        <rect x={x - 2} y={y + i * pitch - 2} width={4} height={4} className="fill-amber-300" />
        {labels?.[i] && (
          <text x={side === 'right' ? x + 8 : x - 8} y={y + i * pitch + 3} textAnchor={side === 'right' ? 'start' : 'end'} className="fill-stone-500 dark:fill-stone-400 text-[7px]">
            {labels[i]}
          </text>
        )}
      </g>
    ))}
  </g>
);

/** Condensateur : vertical (fils en haut/bas) ou horizontal. Fils de y1 à y2 (ou x1 à x2). */
export const Cap: React.FC<{ x: number; y1: number; y2: number; horiz?: boolean; bad?: boolean; polar?: boolean }> = ({ x, y1, y2, horiz, bad, polar }) => {
  const m = (y1 + y2) / 2;
  const plate = bad ? 'stroke-rose-500' : INK;
  if (horiz)
    return (
      <g>
        <path d={`M${y1} ${x} H${m - 3} M${m + 3} ${x} H${y2}`} fill="none" className={WIRE} strokeWidth={1.6} />
        <line x1={m - 3} y1={x - 9} x2={m - 3} y2={x + 9} className={plate} strokeWidth={2.2} />
        <line x1={m + 3} y1={x - 9} x2={m + 3} y2={x + 9} className={plate} strokeWidth={2.2} />
        {polar && <text x={m - 8} y={x - 5} className="fill-stone-500 dark:fill-stone-300 text-[8px]">+</text>}
      </g>
    );
  return (
    <g>
      <path d={`M${x} ${y1} V${m - 3} M${x} ${m + 3} V${y2}`} fill="none" className={WIRE} strokeWidth={1.6} />
      <line x1={x - 9} y1={m - 3} x2={x + 9} y2={m - 3} className={plate} strokeWidth={2.2} />
      <line x1={x - 9} y1={m + 3} x2={x + 9} y2={m + 3} className={plate} strokeWidth={2.2} />
      {polar && <text x={x + 5} y={m - 6} className="fill-stone-500 dark:fill-stone-300 text-[8px]">+</text>}
    </g>
  );
};

/** Résistance (boîte) : verticale de y1 à y2, ou horizontale de x1 à x2 (horiz). */
export const Res: React.FC<{ x: number; y1: number; y2: number; horiz?: boolean; bad?: boolean }> = ({ x, y1, y2, horiz, bad }) => {
  const m = (y1 + y2) / 2;
  if (horiz)
    return (
      <g>
        <path d={`M${y1} ${x} H${m - 9} M${m + 9} ${x} H${y2}`} fill="none" className={WIRE} strokeWidth={1.6} />
        <rect x={m - 9} y={x - 4} width={18} height={8} rx={1} className={bad ? BAD : BOX} strokeWidth={1.2} />
      </g>
    );
  return (
    <g>
      <path d={`M${x} ${y1} V${m - 9} M${x} ${m + 9} V${y2}`} fill="none" className={WIRE} strokeWidth={1.6} />
      <rect x={x - 4} y={m - 9} width={8} height={18} rx={1} className={bad ? BAD : BOX} strokeWidth={1.2} />
    </g>
  );
};

/** Self (bobine à 4 bosses), horizontale de x1 à x2 à la hauteur y. */
export const Choke: React.FC<{ x1: number; x2: number; y: number; glow?: boolean }> = ({ x1, x2, y, glow }) => {
  const w = (x2 - x1 - 8) / 4;
  const d = `M${x1} ${y} h4 ` + Array.from({ length: 4 }, () => `a${w / 2} ${w / 2} 0 0 1 ${w} 0`).join(' ') + ' h4';
  return (
    <g>
      {glow && <path d={d} fill="none" stroke="#f97316" strokeWidth={5} opacity={0.25} />}
      <path d={d} fill="none" className={INK} strokeWidth={1.6} />
      <line x1={x1 + 4} y1={y - w / 2 - 3} x2={x2 - 4} y2={y - w / 2 - 3} className={INK} strokeWidth={0.9} />
    </g>
  );
};

/** Diode, anode en (x1, y1), cathode en (x2, y2) (segment horizontal ou vertical). */
export const Diode: React.FC<{ x1: number; y1: number; x2: number; y2: number; glow?: boolean; bad?: boolean }> = ({ x1, y1, x2, y2, glow, bad }) => {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const ang = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} className={WIRE} strokeWidth={1.6} />
      <g transform={`translate(${mx} ${my}) rotate(${ang})`}>
        {glow && <circle r={9} fill="#f97316" opacity={0.25} />}
        <path d="M-5 -6 L5 0 L-5 6 Z" className={bad ? 'fill-rose-500' : 'fill-stone-600 dark:fill-stone-300'} />
        <line x1={5} y1={-6} x2={5} y2={6} className={bad ? 'stroke-rose-500' : INK} strokeWidth={1.6} />
      </g>
    </g>
  );
};

/** Circuit intégré (boîte) avec repère et référence. */
export const Ic: React.FC<{ x: number; y: number; w: number; h: number; refd: string; part?: string; active?: boolean; bad?: boolean }> = ({ x, y, w, h, refd, part, active, bad }) => (
  <g>
    {active && <rect x={x - 3} y={y - 3} width={w + 6} height={h + 6} rx={5} fill="#a78bfa" opacity={0.25} />}
    <rect x={x} y={y} width={w} height={h} rx={3} className={bad ? BAD : 'fill-violet-50 stroke-violet-500 dark:fill-violet-950/40'} strokeWidth={1.2} />
    <text x={x + w / 2} y={y + h / 2 - (part ? 1 : -3)} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[8px] font-bold" style={{ fontFamily: 'ui-monospace, monospace' }}>
      {refd}
    </text>
    {part && (
      <text x={x + w / 2} y={y + h / 2 + 9} textAnchor="middle" className="fill-violet-600 dark:fill-violet-400 text-[7px]">
        {part}
      </text>
    )}
  </g>
);
