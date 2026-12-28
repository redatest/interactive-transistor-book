import React from 'react';

/**
 * Shared SVG <defs> providing semi-realistic gradients, metallic sheens,
 * ceramic highlights, PCB bevel shadows, and heat/fault glow filters.
 * Mount once inside each <svg> using RealSmpsDefs.
 */
export const RealSmpsDefs: React.FC<{ prefix?: string }> = ({ prefix = 'smps' }) => (
  <defs>
    {/* Rich fiberglass SMPS PCB gradient */}
    <linearGradient id={`${prefix}-pcb`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#176942" />
      <stop offset="50%" stopColor="#115534" />
      <stop offset="100%" stopColor="#0a3b23" />
    </linearGradient>

    {/* Cylindrical brushed aluminum / metal sheen */}
    <linearGradient id={`${prefix}-metal`} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#64748b" />
      <stop offset="32%" stopColor="#e2e8f0" />
      <stop offset="55%" stopColor="#94a3b8" />
      <stop offset="85%" stopColor="#cbd5e1" />
      <stop offset="100%" stopColor="#475569" />
    </linearGradient>

    {/* Brown/bronze bulk electrolytic 400V can */}
    <linearGradient id={`${prefix}-bulk-can`} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#29150d" />
      <stop offset="28%" stopColor="#6b3e2e" />
      <stop offset="48%" stopColor="#85513d" />
      <stop offset="76%" stopColor="#4a271a" />
      <stop offset="100%" stopColor="#1f0e08" />
    </linearGradient>

    {/* Dark emerald / slate Low-ESR electrolytic can */}
    <linearGradient id={`${prefix}-lowesr-can`} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#06221c" />
      <stop offset="28%" stopColor="#0f766e" />
      <stop offset="50%" stopColor="#14b8a6" />
      <stop offset="78%" stopColor="#0d4f49" />
      <stop offset="100%" stopColor="#041915" />
    </linearGradient>

    {/* Blue VCC electrolytic can */}
    <linearGradient id={`${prefix}-vcc-can`} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#0b1f44" />
      <stop offset="30%" stopColor="#2563eb" />
      <stop offset="52%" stopColor="#60a5fa" />
      <stop offset="80%" stopColor="#1e40af" />
      <stop offset="100%" stopColor="#091833" />
    </linearGradient>

    {/* Glossy blue 1kV ceramic disc capacitor */}
    <radialGradient id={`${prefix}-cer-blue`} cx="35%" cy="32%" r="70%">
      <stop offset="0%" stopColor="#7dd3fc" />
      <stop offset="45%" stopColor="#0284c7" />
      <stop offset="100%" stopColor="#0c4a6e" />
    </radialGradient>

    {/* Glossy amber/tan ceramic disc capacitor */}
    <radialGradient id={`${prefix}-cer-tan`} cx="35%" cy="32%" r="70%">
      <stop offset="0%" stopColor="#fde68a" />
      <stop offset="50%" stopColor="#d97706" />
      <stop offset="100%" stopColor="#78350f" />
    </radialGradient>

    {/* Glossy black NTC thermistor disc */}
    <radialGradient id={`${prefix}-ntc-disc`} cx="35%" cy="30%" r="70%">
      <stop offset="0%" stopColor="#64748b" />
      <stop offset="38%" stopColor="#1e293b" />
      <stop offset="100%" stopColor="#020617" />
    </radialGradient>

    {/* Yellow safety X2 box cap */}
    <linearGradient id={`${prefix}-x2-box`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#fef08a" />
      <stop offset="40%" stopColor="#facc15" />
      <stop offset="100%" stopColor="#ca8a04" />
    </linearGradient>

    {/* Classic beige axial resistor body */}
    <linearGradient id={`${prefix}-res-beige`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#f5e6c8" />
      <stop offset="40%" stopColor="#d8bc8b" />
      <stop offset="100%" stopColor="#9c7a48" />
    </linearGradient>

    {/* Green power shunt resistor body */}
    <linearGradient id={`${prefix}-res-green`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#86efac" />
      <stop offset="35%" stopColor="#16a34a" />
      <stop offset="100%" stopColor="#14532d" />
    </linearGradient>

    {/* Black epoxy diode / IC package */}
    <linearGradient id={`${prefix}-epoxy`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#475569" />
      <stop offset="25%" stopColor="#1e293b" />
      <stop offset="100%" stopColor="#090f1a" />
    </linearGradient>

    {/* Yellow Mylar transformer tape */}
    <linearGradient id={`${prefix}-xfmr-tape`} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#ca8a04" />
      <stop offset="30%" stopColor="#fef08a" />
      <stop offset="65%" stopColor="#eab308" />
      <stop offset="100%" stopColor="#a16207" />
    </linearGradient>

    {/* Cream/white PC817 optocoupler */}
    <linearGradient id={`${prefix}-opto`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#f8fafc" />
      <stop offset="55%" stopColor="#e2e8f0" />
      <stop offset="100%" stopColor="#94a3b8" />
    </linearGradient>

    {/* Glass fuse tube */}
    <linearGradient id={`${prefix}-glass`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.88" />
      <stop offset="45%" stopColor="#f8fafc" stopOpacity="0.38" />
      <stop offset="100%" stopColor="#93c5fd" stopOpacity="0.65" />
    </linearGradient>

    {/* Glossy sapphire MOV varistor disc */}
    <radialGradient id={`${prefix}-mov-disc`} cx="35%" cy="32%" r="70%">
      <stop offset="0%" stopColor="#93c5fd" />
      <stop offset="45%" stopColor="#2563eb" />
      <stop offset="100%" stopColor="#1e3a8a" />
    </radialGradient>

    {/* Warm copper winding sheen */}
    <linearGradient id={`${prefix}-copper`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#fed7aa" />
      <stop offset="42%" stopColor="#ea580c" />
      <stop offset="100%" stopColor="#7c2d12" />
    </linearGradient>

    {/* Soft drop shadow for lifted 3D PCB components */}
    <filter id={`${prefix}-shadow`} x="-25%" y="-25%" width="150%" height="150%">
      <feDropShadow dx="1.8" dy="2.6" stdDeviation="1.8" floodColor="#020c07" floodOpacity="0.58" />
    </filter>

    {/* Glow for selected component or fault warning */}
    <filter id={`${prefix}-glow-sel`} x="-35%" y="-35%" width="170%" height="170%">
      <feDropShadow dx="0" dy="0" stdDeviation="3.8" floodColor="#fde047" floodOpacity="0.95" />
    </filter>
    <filter id={`${prefix}-glow-red`} x="-35%" y="-35%" width="170%" height="170%">
      <feDropShadow dx="0" dy="0" stdDeviation="3.8" floodColor="#ef4444" floodOpacity="0.95" />
    </filter>
  </defs>
);

/** Realistic axial resistor with 4 color bands and metal leads. */
export const AxialResistor: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  vertical?: boolean;
  green?: boolean;
  bands?: [string, string, string, string];
  prefix?: string;
  fault?: boolean;
}> = ({
  x,
  y,
  w = 40,
  h = 14,
  vertical = false,
  green = false,
  bands = ['#f97316', '#f97316', '#eab308', '#d4af37'],
  prefix = 'smps',
  fault = false,
}) => {
  const rx = Math.min(w, h) * 0.42;
  return (
    <g transform={`translate(${x}, ${y}) ${vertical ? 'rotate(90)' : ''}`} filter={`url(#${prefix}-shadow)`}>
      {/* Silver leads */}
      <line x1={-w * 0.72} y1={0} x2={w * 0.72} y2={0} stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
      {/* Body */}
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={rx}
        fill={fault ? '#450a0a' : `url(#${prefix}-${green ? 'res-green' : 'res-beige'})`}
        stroke={fault ? '#ef4444' : '#334155'}
        strokeWidth="0.9"
      />
      {/* Color bands */}
      {!fault && (
        <>
          <rect x={-w * 0.30} y={-h / 2 + 0.6} width={w * 0.09} height={h - 1.2} fill={bands[0]} opacity="0.95" />
          <rect x={-w * 0.13} y={-h / 2 + 0.6} width={w * 0.09} height={h - 1.2} fill={bands[1]} opacity="0.95" />
          <rect x={w * 0.04} y={-h / 2 + 0.6} width={w * 0.09} height={h - 1.2} fill={bands[2]} opacity="0.95" />
          <rect x={w * 0.24} y={-h / 2 + 0.6} width={w * 0.07} height={h - 1.2} fill={bands[3]} opacity="0.95" />
        </>
      )}
      {/* Specular top highlight */}
      <line
        x1={-w * 0.38}
        y1={-h * 0.24}
        x2={w * 0.38}
        y2={-h * 0.24}
        stroke="#ffffff"
        strokeWidth="1.2"
        opacity="0.38"
        strokeLinecap="round"
      />
      {/* Burn crack if fault */}
      {fault && (
        <path
          d={`M ${-w * 0.1} ${-h * 0.45} L ${w * 0.04} 0 L ${-w * 0.06} ${h * 0.45}`}
          fill="none"
          stroke="#fca5a5"
          strokeWidth="1.8"
        />
      )}
    </g>
  );
};

/** Realistic SMD chip resistor with metallic end caps and code marking. */
export const SmdResistor: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  vertical?: boolean;
  code?: string;
  fault?: boolean;
}> = ({ x, y, w = 24, h = 11, vertical = false, code = '220', fault = false }) => {
  if (vertical) {
    const bw = h + 2;
    const bh = w;
    return (
      <g transform={`translate(${x}, ${y})`} className="smps-dark-part">
        <rect x={-bw / 2} y={-bh / 2} width={bw} height={bh} rx="1.5" fill={fault ? '#7f1d1d' : '#0f172a'} stroke={fault ? '#ef4444' : '#475569'} strokeWidth="0.8" />
        <rect x={-bw / 2} y={-bh / 2} width={bw} height={bh * 0.2} rx="1" fill="#e2e8f0" />
        <rect x={-bw / 2} y={bh / 2 - bh * 0.2} width={bw} height={bh * 0.2} rx="1" fill="#e2e8f0" />
        <text x="0" y="2.4" textAnchor="middle" fill={fault ? '#fecaca' : '#f8fafc'} fontSize={Math.max(5.8, bw * 0.48)} fontWeight="700" fontFamily="monospace">
          {fault ? '✕' : code}
        </text>
      </g>
    );
  }
  return (
    <g transform={`translate(${x}, ${y})`} className="smps-dark-part">
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="1.5" fill={fault ? '#7f1d1d' : '#0f172a'} stroke={fault ? '#ef4444' : '#475569'} strokeWidth="0.8" />
      <rect x={-w / 2} y={-h / 2} width={w * 0.2} height={h} rx="1" fill="#e2e8f0" />
      <rect x={w / 2 - w * 0.2} y={-h / 2} width={w * 0.2} height={h} rx="1" fill="#e2e8f0" />
      <text x="0" y="3" textAnchor="middle" fill={fault ? '#fecaca' : '#f8fafc'} fontSize={Math.max(6, h * 0.65)} fontWeight="700" fontFamily="monospace">
        {fault ? '✕' : code}
      </text>
    </g>
  );
};

/** Realistic electrolytic cylindrical capacitor with polarity stripe and aluminum top cross-vent. */
export const ElectrolyticCap: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  variant?: 'bulk' | 'lowesr' | 'vcc';
  inline?: 'radial' | 'vertical';
  label?: string;
  sub?: string;
  bulged?: boolean;
  prefix?: string;
}> = ({ x, y, w = 44, h = 72, variant = 'bulk', inline = 'radial', label, sub, bulged = false, prefix = 'smps' }) => {
  const grad = `${prefix}-${variant}-can`;
  const rx = w / 2;
  const ry = Math.min(10, w * 0.24);
  return (
    <g transform={`translate(${x}, ${y})`} filter={`url(#${prefix}-shadow)`}>
      {/* Legs: radial PCB (default) or vertical inline (+ top / − bottom) */}
      {inline === 'vertical' ? (
        <>
          <line x1="0" y1={-h / 2 - 9} x2="0" y2={h / 2 + 9} stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
          <text x={w * 0.16} y={-h / 2 - 4} fill="#fde68a" fontSize="6.4" fontWeight="900">+</text>
          <text x={w * 0.16} y={h / 2 + 7.5} fill="#cbd5e1" fontSize="7" fontWeight="900">−</text>
        </>
      ) : (
        <>
          <line x1={-w * 0.22} y1={h / 2 - 2} x2={-w * 0.22} y2={h / 2 + 10} stroke="#cbd5e1" strokeWidth="2.4" />
          <line x1={w * 0.22} y1={h / 2 - 2} x2={w * 0.22} y2={h / 2 + 10} stroke="#cbd5e1" strokeWidth="2.4" />
        </>
      )}
      {/* Body */}
      <g className="smps-dark-part">
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="3" fill={`url(#${grad})`} stroke={bulged ? '#ef4444' : '#0f172a'} strokeWidth={bulged ? '1.8' : '0.9'} />
        {/* Negative polarity stripe */}
        <rect x={-w / 2 + 3} y={-h / 2 + 4} width={w * 0.2} height={h - 6} fill="#e2e8f0" opacity="0.8" />
        <text x={-w / 2 + 3 + w * 0.1} y={-h * 0.12} textAnchor="middle" fill="#0f172a" fontSize={Math.max(7, w * 0.2)} fontWeight="900">−</text>
        <text x={-w / 2 + 3 + w * 0.1} y={h * 0.24} textAnchor="middle" fill="#0f172a" fontSize={Math.max(7, w * 0.2)} fontWeight="900">−</text>
        {/* Top metallic cap with cross vent (bulged if fault!) */}
        <ellipse
          cx="0"
          cy={bulged ? -h / 2 - 3 : -h / 2}
          rx={rx - 1}
          ry={bulged ? ry + 3 : ry}
          fill={`url(#${prefix}-metal)`}
          stroke={bulged ? '#ef4444' : '#475569'}
          strokeWidth="1"
        />
        {/* K / X vent score */}
        <line x1={-rx * 0.5} y1={bulged ? -h / 2 - 3 : -h / 2} x2={rx * 0.5} y2={bulged ? -h / 2 - 3 : -h / 2} stroke="#475569" strokeWidth="0.9" />
        <line x1="0" y1={(bulged ? -h / 2 - 3 : -h / 2) - ry * 0.65} x2="0" y2={(bulged ? -h / 2 - 3 : -h / 2) + ry * 0.65} stroke="#475569" strokeWidth="0.9" />
        {/* Side print */}
        {label && (
          <text x={w * 0.11} y={sub ? 1 : 4} textAnchor="middle" fill="#f8fafc" fontSize={Math.max(7, w * 0.21)} fontWeight="800">
            {label}
          </text>
        )}
        {sub && (
          <text x={w * 0.11} y={12} textAnchor="middle" fill="#fde68a" fontSize={Math.max(6, w * 0.16)} fontWeight="700">
            {sub}
          </text>
        )}
      </g>
    </g>
  );
};

/** Realistic ceramic disc capacitor (blue 1kV snubber or tan 50V). */
export const CeramicDisc: React.FC<{
  x: number;
  y: number;
  r?: number;
  color?: 'blue' | 'tan';
  inline?: 'radial' | 'vertical' | 'horizontal';
  label?: string;
  prefix?: string;
  fault?: boolean;
}> = ({ x, y, r = 13, color = 'blue', inline = 'radial', label, prefix = 'smps', fault = false }) => (
  <g transform={`translate(${x}, ${y})`} filter={`url(#${prefix}-shadow)`}>
    {inline === 'vertical' ? (
      <line x1="0" y1={-r - 8} x2="0" y2={r + 8} stroke="#cbd5e1" strokeWidth="2.2" strokeLinecap="round" />
    ) : inline === 'horizontal' ? (
      <line x1={-r - 8} y1="0" x2={r + 8} y2="0" stroke="#cbd5e1" strokeWidth="2.2" strokeLinecap="round" />
    ) : (
      <>
        <line x1={-r * 0.45} y1={r * 0.7} x2={-r * 0.45} y2={r + 8} stroke="#cbd5e1" strokeWidth="2" />
        <line x1={r * 0.45} y1={r * 0.7} x2={r * 0.45} y2={r + 8} stroke="#cbd5e1" strokeWidth="2" />
      </>
    )}
    <g className="smps-dark-part">
      <circle
        cx="0"
        cy="0"
        r={r}
        fill={fault ? '#7f1d1d' : `url(#${prefix}-cer-${color})`}
        stroke={fault ? '#ef4444' : '#0f172a'}
        strokeWidth="0.9"
      />
      <ellipse cx={-r * 0.28} cy={-r * 0.3} rx={r * 0.3} ry={r * 0.16} fill="#ffffff" opacity="0.45" transform="rotate(-25)" />
      {label && (
        <text x="0" y="3" textAnchor="middle" fill="#ffffff" fontSize={Math.max(6.2, r * 0.52)} fontWeight="800">
          {label}
        </text>
      )}
      {fault && <line x1={-r * 0.6} y1={-r * 0.6} x2={r * 0.6} y2={r * 0.6} stroke="#fca5a5" strokeWidth="2" />}
    </g>
  </g>
);

/** Realistic axial fast diode (UF4007) or Schottky with silver cathode band. */
export const AxialDiode: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  vertical?: boolean;
  label?: string;
  bandSide?: 'left' | 'right';
  prefix?: string;
  fault?: boolean;
}> = ({ x, y, w = 34, h = 13, vertical = false, label, bandSide = 'right', prefix = 'smps', fault = false }) => (
  <g transform={`translate(${x}, ${y}) ${vertical ? 'rotate(90)' : ''}`} filter={`url(#${prefix}-shadow)`}>
    <line x1={-w * 0.76} y1="0" x2={w * 0.76} y2="0" stroke="#cbd5e1" strokeWidth="2.3" strokeLinecap="round" />
    <g className="smps-dark-part">
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx="2.5"
        fill={fault ? '#450a0a' : `url(#${prefix}-epoxy)`}
        stroke={fault ? '#ef4444' : '#0f172a'}
        strokeWidth="0.9"
      />
      {/* Silver cathode band */}
      <rect
        x={bandSide === 'right' ? w * 0.22 : -w * 0.36}
        y={-h / 2 + 0.5}
        width={w * 0.14}
        height={h - 1}
        fill="#e2e8f0"
      />
      <line x1={-w * 0.38} y1={-h * 0.28} x2={w * 0.16} y2={-h * 0.28} stroke="#ffffff" strokeWidth="0.9" opacity="0.28" />
      {label && (
        <text x={bandSide === 'right' ? -w * 0.1 : w * 0.1} y="3" textAnchor="middle" fill="#cbd5e1" fontSize="6.5" fontWeight="700">
          {label}
        </text>
      )}
    </g>
  </g>
);

/** Realistic black disc NTC thermistor with curved leads. */
export const NtcThermistor: React.FC<{
  x: number;
  y: number;
  r?: number;
  inline?: 'radial' | 'horizontal';
  label?: string;
  hot?: boolean;
  fault?: boolean;
  prefix?: string;
}> = ({ x, y, r = 16, inline = 'radial', label = 'NTC', hot = false, fault = false, prefix = 'smps' }) => (
  <g transform={`translate(${x}, ${y})`} filter={hot ? `url(#${prefix}-glow-red)` : `url(#${prefix}-shadow)`}>
    {inline === 'horizontal' ? (
      <line x1={-r - 8} y1="0" x2={r + 8} y2="0" stroke="#cbd5e1" strokeWidth="2.3" strokeLinecap="round" />
    ) : (
      <>
        <path d={`M ${-r * 0.45} ${r * 0.65} L ${-r * 0.45} ${r + 9}`} stroke="#cbd5e1" strokeWidth="2.3" />
        <path d={`M ${r * 0.45} ${r * 0.65} L ${r * 0.45} ${r + 9}`} stroke="#cbd5e1" strokeWidth="2.3" />
      </>
    )}
    <g className="smps-dark-part">
      <circle cx="0" cy="0" r={r} fill={fault ? '#7f1d1d' : `url(#${prefix}-ntc-disc)`} stroke={hot || fault ? '#f97316' : '#475569'} strokeWidth="1.4" />
      <ellipse cx={-r * 0.25} cy={-r * 0.28} rx={r * 0.35} ry={r * 0.18} fill="#94a3b8" opacity="0.28" transform="rotate(-22)" />
      <text x="0" y="3.5" textAnchor="middle" fill="#f8fafc" fontSize={Math.max(7, r * 0.48)} fontWeight="800">
        {label}
      </text>
      {fault && <line x1={-r * 0.5} y1={-r * 0.7} x2={r * 0.4} y2={r * 0.65} stroke="#fca5a5" strokeWidth="2" />}
    </g>
  </g>
);

/** Realistic yellow box MKP X2 safety capacitor. */
export const X2SafetyCap: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  inline?: 'radial' | 'vertical';
  label?: string;
  fault?: boolean;
  prefix?: string;
}> = ({ x, y, w = 44, h = 24, inline = 'radial', label = 'X2 0.47µF', fault = false, prefix = 'smps' }) => (
  <g transform={`translate(${x}, ${y})`} filter={`url(#${prefix}-shadow)`}>
    {inline === 'vertical' ? (
      <line x1="0" y1={-h / 2 - 10} x2="0" y2={h / 2 + 9} stroke="#cbd5e1" strokeWidth="2.2" strokeLinecap="round" />
    ) : (
      <>
        <line x1={-w * 0.3} y1={h / 2} x2={-w * 0.3} y2={h / 2 + 8} stroke="#cbd5e1" strokeWidth="2.1" />
        <line x1={w * 0.3} y1={h / 2} x2={w * 0.3} y2={h / 2 + 8} stroke="#cbd5e1" strokeWidth="2.1" />
      </>
    )}
    <g className="smps-dark-part">
      {/* 3D top face */}
      <polygon points={`${-w / 2},${-h / 2} ${-w / 2 + 5},${-h / 2 - 5} ${w / 2 + 5},${-h / 2 - 5} ${w / 2},${-h / 2}`} fill="#fef9c3" stroke="#854d0e" strokeWidth="0.7" />
      {/* Side face */}
      <polygon points={`${w / 2},${-h / 2} ${w / 2 + 5},${-h / 2 - 5} ${w / 2 + 5},${h / 2 - 5} ${w / 2},${h / 2}`} fill="#a16207" stroke="#713f12" strokeWidth="0.7" />
      {/* Front face */}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="1.5" fill={fault ? '#7f1d1d' : `url(#${prefix}-x2-box)`} stroke={fault ? '#ef4444' : '#854d0e'} strokeWidth="1" opacity={fault ? 0.65 : 1} />
      <text x="0" y="2" textAnchor="middle" fill={fault ? '#fecaca' : '#1e293b'} fontSize={Math.max(6.8, w * 0.16)} fontWeight="900">
        {fault ? 'X2 OPEN' : label}
      </text>
      <text x="0" y={h * 0.36} textAnchor="middle" fill={fault ? '#fca5a5' : '#713f12'} fontSize="6" fontWeight="700">275VAC</text>
    </g>
  </g>
);

/** Realistic TO-220 MOSFET with brushed aluminum tab, mounting hole, and G/D/S pins. */
export const MosfetTo220: React.FC<{
  x: number;
  y: number;
  scale?: number;
  hot?: boolean;
  label?: string;
  prefix?: string;
}> = ({ x, y, scale = 1, hot = false, label = 'MOSFET', prefix = 'smps' }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} filter={hot ? `url(#${prefix}-glow-red)` : `url(#${prefix}-shadow)`}>
    {/* Brushed aluminum heatsink tab */}
    <rect x="-20" y="-34" width="40" height="19" rx="2" fill={`url(#${prefix}-metal)`} stroke="#475569" strokeWidth="1" />
    {/* Mounting hole */}
    <circle cx="0" cy="-25" r="5" fill="#0d4a2d" stroke="#334155" strokeWidth="1.2" />
    {/* Black molded epoxy body */}
    <g className="smps-dark-part">
      <rect x="-20" y="-16" width="40" height="32" rx="1.5" fill={`url(#${prefix}-epoxy)`} stroke="#0f172a" strokeWidth="1" />
      <text x="0" y="-2" textAnchor="middle" fill="#e2e8f0" fontSize="8" fontWeight="800">{label}</text>
      <text x="0" y="9" textAnchor="middle" fill="#7dd3fc" fontSize="6.5" fontWeight="700">650V 8A</text>
    </g>
    {/* 3 metal leads: G, D, S */}
    <rect x="-15" y="16" width="4.5" height="16" fill="#cbd5e1" stroke="#475569" strokeWidth="0.6" />
    <rect x="-2.25" y="16" width="4.5" height="16" fill="#cbd5e1" stroke="#475569" strokeWidth="0.6" />
    <rect x="10.5" y="16" width="4.5" height="16" fill="#cbd5e1" stroke="#475569" strokeWidth="0.6" />
    {/* Pin labels */}
    <text x="-13" y="40" textAnchor="middle" fill="#fde047" fontSize="7" fontWeight="800">G</text>
    <text x="0" y="40" textAnchor="middle" fill="#f8fafc" fontSize="7" fontWeight="800">D</text>
    <text x="13" y="40" textAnchor="middle" fill="#6ee7b7" fontSize="7" fontWeight="800">S</text>
  </g>
);

/** Realistic glass cartridge fuse with shiny silver end caps and filament. */
export const GlassFuse: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  prefix?: string;
}> = ({ x, y, w = 54, h = 16, prefix = 'smps' }) => (
  <g transform={`translate(${x}, ${y})`} filter={`url(#${prefix}-shadow)`}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="2" fill={`url(#${prefix}-glass)`} stroke="#94a3b8" strokeWidth="0.9" />
    <line x1={-w * 0.3} y1="0" x2={w * 0.3} y2="0" stroke="#e2e8f0" strokeWidth="1.3" />
    <rect x={-w / 2} y={-h / 2 - 0.5} width="11" height={h + 1} rx="1.5" fill={`url(#${prefix}-metal)`} stroke="#475569" strokeWidth="0.8" />
    <rect x={w / 2 - 11} y={-h / 2 - 0.5} width="11" height={h + 1} rx="1.5" fill={`url(#${prefix}-metal)`} stroke="#475569" strokeWidth="0.8" />
    <line x1={-w * 0.25} y1={-h * 0.32} x2={w * 0.25} y2={-h * 0.32} stroke="#fff" strokeWidth="1" opacity="0.6" />
  </g>
);

/** Realistic yellow-taped ferrite Flyback transformer. */
export const FlybackTransformer: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  subLabel?: string;
  prefix?: string;
}> = ({ x, y, w = 66, h = 84, subLabel = 'FLYBACK', prefix = 'smps' }) => (
  <g transform={`translate(${x}, ${y})`} filter={`url(#${prefix}-shadow)`}>
    {/* Pins left (primary) & right (secondary) */}
    {[-24, -8, 8, 24].map((py) => (
      <rect key={`lp-${py}`} x={-w / 2 - 6} y={py - 2} width="8" height="4" fill="#cbd5e1" stroke="#475569" strokeWidth="0.5" />
    ))}
    {[-20, 0, 20].map((py) => (
      <rect key={`rp-${py}`} x={w / 2 - 2} y={py - 2} width="8" height="4" fill="#cbd5e1" stroke="#475569" strokeWidth="0.5" />
    ))}
    {/* Dark ferrite E-core frame */}
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="4" fill="#1e293b" stroke="#0f172a" strokeWidth="1.5" />
    {/* Visible copper edge peeking out */}
    <rect x={-w / 2 + 6} y={-h / 2 + 12} width={w - 12} height={h - 24} rx="2" fill="#92400e" />
    {/* Bright yellow Mylar insulation tape wrap */}
    <rect x={-w / 2 + 9} y={-h / 2 + 8} width={w - 18} height={h - 16} rx="2" fill={`url(#${prefix}-xfmr-tape)`} stroke="#854d0e" strokeWidth="0.9" />
    {/* Gloss stripe */}
    <line x1={-w * 0.1} y1={-h / 2 + 11} x2={-w * 0.1} y2={h / 2 - 11} stroke="#fef9c3" strokeWidth="3" opacity="0.55" />
    <text x="0" y="-4" textAnchor="middle" fill="#422006" fontSize="9.5" fontWeight="900">TX1</text>
    <text x="0" y="9" textAnchor="middle" fill="#713f12" fontSize={subLabel.length > 6 ? 6.2 : 7.5} fontWeight="800">{subLabel}</text>
    <text x="0" y="20" textAnchor="middle" fill="#713f12" fontSize="6.5" fontWeight="700">4 kV ISO</text>
  </g>
);

/** Realistic white/cream 4-pin PC817 optocoupler spanning the isolation barrier. */
export const OptocouplerDip4: React.FC<{
  x: number;
  y: number;
  fault?: boolean;
  prefix?: string;
}> = ({ x, y, fault = false, prefix = 'smps' }) => (
  <g transform={`translate(${x}, ${y})`} filter={`url(#${prefix}-shadow)`}>
    {/* Metallic pins */}
    <rect x="-24" y="-12" width="10" height="4.5" fill="#cbd5e1" stroke="#475569" strokeWidth="0.6" />
    <rect x="-24" y="7.5" width="10" height="4.5" fill="#cbd5e1" stroke="#475569" strokeWidth="0.6" />
    <rect x="14" y="-12" width="10" height="4.5" fill="#cbd5e1" stroke="#475569" strokeWidth="0.6" />
    <rect x="14" y="7.5" width="10" height="4.5" fill="#cbd5e1" stroke="#475569" strokeWidth="0.6" />
    {/* White epoxy body */}
    <g className="smps-dark-part">
      <rect x="-17" y="-17" width="34" height="34" rx="2" fill={fault ? '#7f1d1d' : `url(#${prefix}-opto)`} stroke={fault ? '#ef4444' : '#475569'} strokeWidth="1" />
      {/* Pin 1 dot */}
      <circle cx="11" cy="-11" r="2.2" fill="#334155" />
      <text x="0" y="-1" textAnchor="middle" fill={fault ? '#fecaca' : '#0f172a'} fontSize="8" fontWeight="900">PC817</text>
      <text x="0" y="9" textAnchor="middle" fill={fault ? '#fca5a5' : '#475569'} fontSize="6" fontWeight="700">OPTO</text>
    </g>
  </g>
);

/** Realistic 8-pin DIP PWM controller IC. */
export const PwmIcDip8: React.FC<{
  x: number;
  y: number;
  prefix?: string;
}> = ({ x, y, prefix = 'smps' }) => (
  <g transform={`translate(${x}, ${y})`} filter={`url(#${prefix}-shadow)`}>
    {[-15, -5, 5, 15].map((py) => (
      <React.Fragment key={py}>
        <rect x="-26" y={py - 2} width="8" height="4" fill="#cbd5e1" stroke="#475569" strokeWidth="0.5" />
        <rect x="18" y={py - 2} width="8" height="4" fill="#cbd5e1" stroke="#475569" strokeWidth="0.5" />
      </React.Fragment>
    ))}
    <g className="smps-dark-part">
      <rect x="-20" y="-23" width="40" height="46" rx="2" fill={`url(#${prefix}-epoxy)`} stroke="#0f172a" strokeWidth="1" />
      <circle cx="-13" cy="-16" r="2.2" fill="#64748b" />
      <text x="0" y="-2" textAnchor="middle" fill="#e2e8f0" fontSize="8" fontWeight="900">PWM</text>
      <text x="0" y="9" textAnchor="middle" fill="#93c5fd" fontSize="6.5" fontWeight="700">UC3842</text>
    </g>
  </g>
);

/** Realistic TO-92 3-pin TL431 voltage reference. */
export const To92Package: React.FC<{
  x: number;
  y: number;
  label?: string;
  prefix?: string;
}> = ({ x, y, label = 'TL431', prefix = 'smps' }) => (
  <g transform={`translate(${x}, ${y})`} filter={`url(#${prefix}-shadow)`}>
    <line x1="-8" y1="8" x2="-8" y2="20" stroke="#cbd5e1" strokeWidth="2" />
    <line x1="0" y1="8" x2="0" y2="20" stroke="#cbd5e1" strokeWidth="2" />
    <line x1="8" y1="8" x2="8" y2="20" stroke="#cbd5e1" strokeWidth="2" />
    <g className="smps-dark-part">
      <path d="M -14 8 L -14 -4 A 14 10 0 0 1 14 -4 L 14 8 Z" fill={`url(#${prefix}-epoxy)`} stroke="#0f172a" strokeWidth="1" />
      <text x="0" y="3" textAnchor="middle" fill="#6ee7b7" fontSize="6.6" fontWeight="800">{label}</text>
    </g>
  </g>
);

/** Realistic glossy blue MOV varistor disc (surge protection). */
export const MovVaristor: React.FC<{
  x: number;
  y: number;
  r?: number;
  inline?: 'radial' | 'vertical';
  label?: string;
  fault?: boolean;
  prefix?: string;
}> = ({ x, y, r = 14, inline = 'radial', label = 'MOV', fault = false, prefix = 'smps' }) => (
  <g transform={`translate(${x}, ${y})`} filter={fault ? `url(#${prefix}-glow-red)` : `url(#${prefix}-shadow)`}>
    {inline === 'vertical' ? (
      <line x1="0" y1={-r - 8} x2="0" y2={r + 8} stroke="#cbd5e1" strokeWidth="2.2" strokeLinecap="round" />
    ) : (
      <>
        <line x1={-r * 0.4} y1={-r - 6} x2={-r * 0.4} y2={-r * 0.7} stroke="#cbd5e1" strokeWidth="2.1" />
        <line x1={r * 0.4} y1={r * 0.7} x2={r * 0.4} y2={r + 6} stroke="#cbd5e1" strokeWidth="2.1" />
      </>
    )}
    <g className="smps-dark-part">
      <circle cx="0" cy="0" r={r} fill={fault ? '#7f1d1d' : `url(#${prefix}-mov-disc)`} stroke={fault ? '#ef4444' : '#0f172a'} strokeWidth="1.2" />
      <ellipse cx={-r * 0.28} cy={-r * 0.3} rx={r * 0.32} ry={r * 0.16} fill="#ffffff" opacity="0.4" transform="rotate(-25)" />
      <text x="0" y="3" textAnchor="middle" fill="#f8fafc" fontSize={Math.max(6.2, r * 0.48)} fontWeight="900">
        {fault ? 'SHORT' : label}
      </text>
      {fault && (
        <path d={`M ${-r * 0.6} ${-r * 0.5} L ${r * 0.1} 0 L ${-r * 0.2} ${r * 0.4} L ${r * 0.55} ${r * 0.65}`} fill="none" stroke="#fde047" strokeWidth="1.8" />
      )}
    </g>
  </g>
);

/** Realistic toroidal common-mode EMI choke with dual copper windings. */
export const CommonModeChoke: React.FC<{
  x: number;
  y: number;
  r?: number;
  prefix?: string;
}> = ({ x, y, r = 16, prefix = 'smps' }) => (
  <g transform={`translate(${x}, ${y})`} filter={`url(#${prefix}-shadow)`} className="smps-dark-part">
    {/* Ferrite toroid ring */}
    <circle cx="0" cy="0" r={r} fill="#065f46" stroke="#064e3b" strokeWidth="1.6" />
    <circle cx="0" cy="0" r={r * 0.48} fill="#0f252e" stroke="#064e3b" strokeWidth="1" />
    {/* Top copper winding (Line L) */}
    {[-0.5, -0.18, 0.18, 0.5].map((f, i) => (
      <line
        key={`t-${i}`}
        x1={f * r * 1.15}
        y1={-r * 0.98}
        x2={f * r * 0.72}
        y2={-r * 0.42}
        stroke="#fb923c"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    ))}
    {/* Bottom copper winding (Neutral N) */}
    {[-0.5, -0.18, 0.18, 0.5].map((f, i) => (
      <line
        key={`b-${i}`}
        x1={f * r * 1.15}
        y1={r * 0.98}
        x2={f * r * 0.72}
        y2={r * 0.42}
        stroke="#fbbf24"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    ))}
    <text x="0" y="2.8" textAnchor="middle" fill="#a7f3d0" fontSize="6" fontWeight="900">EMI</text>
  </g>
);

/** Realistic horizontal or vertical copper-wound power inductor (Buck/Boost/Forward/PFC). */
export const PowerInductor: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  vertical?: boolean;
  label?: string;
  activeColor?: string;
  prefix?: string;
}> = ({ x, y, w = 64, h = 24, vertical = false, label = 'L', activeColor, prefix = 'smps' }) => (
  <g transform={`translate(${x}, ${y}) ${vertical ? 'rotate(90)' : ''}`} filter={`url(#${prefix}-shadow)`}>
    {/* Silver end leads */}
    <line x1={-w * 0.66} y1={0} x2={w * 0.66} y2={0} stroke="#cbd5e1" strokeWidth="2.6" strokeLinecap="round" />
    {/* Dark ferrite core end cheeks */}
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="4" fill="#1e293b" stroke={activeColor || '#475569'} strokeWidth={activeColor ? '1.6' : '1'} />
    {/* Wound copper turns */}
    {[-0.3, -0.15, 0, 0.15, 0.3].map((f, idx) => (
      <rect
        key={idx}
        x={f * w - w * 0.055}
        y={-h / 2 + 1.5}
        width={w * 0.11}
        height={h - 3}
        rx="2"
        fill={activeColor ? activeColor : `url(#${prefix}-copper)`}
        stroke="#431407"
        strokeWidth="0.6"
        opacity={activeColor ? 0.92 : 1}
      />
    ))}
    {/* Specular sheen */}
    <line x1={-w * 0.34} y1={-h * 0.25} x2={w * 0.34} y2={-h * 0.25} stroke="#fff" strokeWidth="1.2" opacity="0.35" strokeLinecap="round" />
    {label && !vertical && (
      <text x="0" y={h / 2 + 11} textAnchor="middle" fill="#e2e8f0" fontSize="8" fontWeight="800">{label}</text>
    )}
  </g>
);

