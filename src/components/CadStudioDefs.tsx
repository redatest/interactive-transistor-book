import React from 'react';

/**
 * Shared SVG material definitions, studio soft-lighting shadows,
 * CAD drafting grid, and corner-bracket selection reticle for
 * all 5 semi-realistic studio CAD / KiCad appliance cutaways.
 */
export const CadStudioDefs: React.FC<{ idPrefix: string }> = ({ idPrefix: p }) => (
  <defs>
    {/* Soft studio ambient shadows */}
    <filter id={`${p}-sh-soft`} x="-15%" y="-15%" width="135%" height="140%">
      <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor="#0f172a" floodOpacity="0.18" />
    </filter>
    <filter id={`${p}-sh-deep`} x="-20%" y="-20%" width="145%" height="150%">
      <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#0f172a" floodOpacity="0.26" />
    </filter>
    <filter id={`${p}-sh-part`} x="-20%" y="-20%" width="145%" height="145%">
      <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor="#0f172a" floodOpacity="0.28" />
    </filter>
    <filter id={`${p}-glow-warm`} x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="4" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    {/* Cabinet enameled sheet metal (soft studio 3D shading) */}
    <linearGradient id={`${p}-cab`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#f8fafc" />
      <stop offset="52%" stopColor="#e6ebf1" />
      <stop offset="100%" stopColor="#cfd7e2" />
    </linearGradient>
    <linearGradient id={`${p}-cab-side`} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#dbe2ea" />
      <stop offset="100%" stopColor="#b8c4d3" />
    </linearGradient>
    <linearGradient id={`${p}-fascia`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#f1f5f9" />
      <stop offset="85%" stopColor="#dde4ec" />
      <stop offset="100%" stopColor="#c8d2de" />
    </linearGradient>

    {/* Brushed stainless steel & machined tub */}
    <linearGradient id={`${p}-steel`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#cbd5e1" />
      <stop offset="35%" stopColor="#f1f5f9" />
      <stop offset="68%" stopColor="#94a3b8" />
      <stop offset="100%" stopColor="#64748b" />
    </linearGradient>
    <linearGradient id={`${p}-steel-h`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#e2e8f0" />
      <stop offset="40%" stopColor="#cbd5e1" />
      <stop offset="100%" stopColor="#64748b" />
    </linearGradient>
    <radialGradient id={`${p}-drum-cav`} cx="45%" cy="38%" r="65%">
      <stop offset="0%" stopColor="#475569" />
      <stop offset="52%" stopColor="#1e293b" />
      <stop offset="100%" stopColor="#0f172a" />
    </radialGradient>
    <radialGradient id={`${p}-tub-bevel`} cx="35%" cy="28%" r="72%">
      <stop offset="0%" stopColor="#e2e8f0" />
      <stop offset="48%" stopColor="#94a3b8" />
      <stop offset="100%" stopColor="#475569" />
    </radialGradient>

    {/* Anodized dark graphite / machined motor housing */}
    <linearGradient id={`${p}-graphite`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#475569" />
      <stop offset="45%" stopColor="#334155" />
      <stop offset="100%" stopColor="#1e293b" />
    </linearGradient>
    <linearGradient id={`${p}-oled`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#0b1220" />
      <stop offset="100%" stopColor="#162235" />
    </linearGradient>

    {/* Satin PCB KiCad solder mask green */}
    <linearGradient id={`${p}-pcb-green`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#1b6b4c" />
      <stop offset="100%" stopColor="#0f4c35" />
    </linearGradient>

    {/* Copper / bronze / heater element */}
    <linearGradient id={`${p}-copper`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#e8a87c" />
      <stop offset="45%" stopColor="#c26e3c" />
      <stop offset="100%" stopColor="#7c3a1d" />
    </linearGradient>
    <linearGradient id={`${p}-copper-hot`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#fde047" />
      <stop offset="40%" stopColor="#f97316" />
      <stop offset="100%" stopColor="#b91c1c" />
    </linearGradient>

    {/* Soft cooling / water / ice tones */}
    <linearGradient id={`${p}-water`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.62" />
      <stop offset="55%" stopColor="#0ea5e9" stopOpacity="0.72" />
      <stop offset="100%" stopColor="#0369a1" stopOpacity="0.86" />
    </linearGradient>
    <linearGradient id={`${p}-water-dirty`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#a8a29e" stopOpacity="0.65" />
      <stop offset="100%" stopColor="#57534e" stopOpacity="0.84" />
    </linearGradient>
    <linearGradient id={`${p}-freezer-cav`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#dbeafe" />
      <stop offset="100%" stopColor="#bfdbfe" />
    </linearGradient>
    <linearGradient id={`${p}-fridge-cav`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#f0f9ff" />
      <stop offset="100%" stopColor="#e0f2fe" />
    </linearGradient>
    <linearGradient id={`${p}-cavity-dark`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#2a3342" />
      <stop offset="100%" stopColor="#121821" />
    </linearGradient>
    <linearGradient id={`${p}-glass`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#ffffff" stopOpacity="0.34" />
      <stop offset="40%" stopColor="#ffffff" stopOpacity="0.06" />
      <stop offset="100%" stopColor="#ffffff" stopOpacity="0.16" />
    </linearGradient>
    <radialGradient id={`${p}-heater-glow`} cx="50%" cy="50%" r="55%">
      <stop offset="0%" stopColor="#fb923c" stopOpacity="0.92" />
      <stop offset="50%" stopColor="#ef4444" stopOpacity="0.42" />
      <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
    </radialGradient>

    {/* Subtle studio drafting grid pattern */}
    <pattern id={`${p}-grid`} width="20" height="20" patternUnits="userSpaceOnUse">
      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.4" opacity="0.22" />
    </pattern>
    <pattern id={`${p}-grid-lg`} width="100" height="100" patternUnits="userSpaceOnUse">
      <rect width="100" height="100" fill={`url(#${p}-grid)`} />
      <path d="M 100 0 L 0 0 0 100" fill="none" stroke="currentColor" strokeWidth="0.7" opacity="0.3" />
    </pattern>

    {/* Drum micro-perforation pattern */}
    <pattern id={`${p}-perf`} width="12" height="12" patternUnits="userSpaceOnUse">
      <circle cx="3" cy="3" r="1.2" fill="#0f172a" opacity="0.42" />
      <circle cx="9" cy="9" r="1.2" fill="#0f172a" opacity="0.42" />
    </pattern>

    {/* Floor ambient contact shadow */}
    <radialGradient id={`${p}-floor`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#0f172a" stopOpacity="0.26" />
      <stop offset="70%" stopColor="#0f172a" stopOpacity="0.08" />
      <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
    </radialGradient>
  </defs>
);

/**
 * CAD / KiCad style corner-bracket selection reticle.
 * Renders cleanly around any active subsystem without garish outlines.
 */
export const CadReticle: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  active: boolean;
  color?: string;
  len?: number;
}> = ({ x, y, w, h, active, color = '#0284c7', len = 9 }) => {
  if (!active) return null;
  const x2 = x + w;
  const y2 = y + h;
  const l = Math.min(len, w / 3, h / 3);
  return (
    <g pointerEvents="none">
      <rect x={x} y={y} width={w} height={h} fill={color} fillOpacity="0.06" stroke={color} strokeWidth="0.6" strokeDasharray="3 3" opacity="0.75" />
      <path
        d={`M${x},${y + l} L${x},${y} L${x + l},${y} M${x2 - l},${y} L${x2},${y} L${x2},${y + l} M${x},${y2 - l} L${x},${y2} L${x + l},${y2} M${x2 - l},${y2} L${x2},${y2} L${x2},${y2 - l}`}
        fill="none"
        stroke={color}
        strokeWidth="2.1"
        strokeLinecap="square"
      />
    </g>
  );
};

/** Precision CAD callout badge with subtle leader pin */
export const CadBadge: React.FC<{
  x: number;
  y: number;
  label: string;
  tone?: 'neutral' | 'active' | 'warn' | 'fault' | 'info';
  align?: 'start' | 'middle' | 'end';
}> = ({ x, y, label, tone = 'neutral', align = 'middle' }) => {
  const palette = {
    neutral: { bg: '#0f172a', stroke: '#475569', text: '#cbd5e1' },
    active: { bg: '#064e3b', stroke: '#10b981', text: '#d1fae5' },
    warn: { bg: '#78350f', stroke: '#f59e0b', text: '#fef3c7' },
    fault: { bg: '#7f1d1d', stroke: '#f43f5e', text: '#ffe4e6' },
    info: { bg: '#0c4a6e', stroke: '#38bdf8', text: '#e0f2fe' },
  }[tone];
  const w = Math.max(36, label.length * 5.1 + 10);
  const rx = align === 'start' ? x : align === 'end' ? x - w : x - w / 2;
  return (
    <g pointerEvents="none">
      <rect x={rx} y={y - 8} width={w} height={13} rx="2" fill={palette.bg} fillOpacity="0.92" stroke={palette.stroke} strokeWidth="0.8" />
      <text
        x={rx + w / 2}
        y={y + 1.2}
        textAnchor="middle"
        fontSize="7"
        fontWeight="700"
        fontFamily="ui-monospace, SFMono-Regular, monospace"
        fill={palette.text}
      >
        {label}
      </text>
    </g>
  );
};

/** Shared studio CAD canvas frame wrapper (soft neutral drafting surface in Light & Dark modes) */
export const CadViewportFrame: React.FC<{
  title: string;
  badgeText: string;
  badgeTone: 'ok' | 'fault' | 'live';
  children: React.ReactNode;
  footer?: React.ReactNode;
}> = ({ title, badgeText, badgeTone, children, footer }) => (
  <div className="relative border border-slate-300/90 dark:border-slate-700/90 bg-gradient-to-b from-[#f3f6f9] via-[#eaeff5] to-[#e1e7ef] dark:from-[#161f2e] dark:via-[#111927] dark:to-[#0c1320] rounded-lg overflow-hidden shadow-sm">
    {/* Quiet studio CAD top bar */}
    <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-slate-300/70 dark:border-slate-700/70 bg-white/70 dark:bg-slate-900/60 backdrop-blur-sm">
      <span className="text-[11px] font-semibold tracking-wide text-slate-700 dark:text-slate-200">
        {title}
      </span>
      <span
        dir="ltr"
        className={`text-[11px] font-mono tabular-nums font-semibold tracking-tight ${
          badgeTone === 'fault'
            ? 'text-rose-700 dark:text-rose-300'
            : badgeTone === 'live'
            ? 'text-amber-700 dark:text-amber-300'
            : 'text-emerald-700 dark:text-emerald-300'
        }`}
      >
        {badgeTone === 'fault' ? '▲ ' : badgeTone === 'live' ? '◆ ' : '● '}
        {badgeText}
      </span>
    </div>
    <div className="p-3 sm:p-5">{children}</div>
    {footer && <div className="px-4 pb-3.5">{footer}</div>}
  </div>
);
