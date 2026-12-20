import React, { useMemo } from 'react';
import { Lang } from '../types';
import { ScopePlot, ScopeTrace } from '../utils/inductorPhysics';

interface Props {
  plot: ScopePlot;
  lang: Lang;
  height?: number;
}

const W = 560;
const PAD = { l: 52, r: 52, t: 14, b: 34 };

function niceStep(range: number, target = 5): number {
  const raw = range / target;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const n = raw / mag;
  return (n < 1.5 ? 1 : n < 3 ? 2 : n < 7 ? 5 : 10) * mag;
}

function linTicks(min: number, max: number): number[] {
  if (max - min <= 0) return [min];
  const step = niceStep(max - min);
  const out: number[] = [];
  for (let v = Math.ceil(min / step) * step; v <= max + step * 1e-6; v += step) out.push(Math.abs(v) < step * 1e-9 ? 0 : v);
  return out;
}

function logTicks(min: number, max: number): number[] {
  const out: number[] = [];
  for (let e = Math.ceil(Math.log10(min) - 1e-9); e <= Math.floor(Math.log10(max) + 1e-9); e++) out.push(10 ** e);
  return out;
}

function fmtTick(v: number, log: boolean): string {
  const a = Math.abs(v);
  if (a === 0) return '0';
  if (log || a >= 1e4 || a < 1e-2) {
    const units: [number, string][] = [
      [1e9, 'G'],
      [1e6, 'M'],
      [1e3, 'k'],
      [1, ''],
      [1e-3, 'm'],
      [1e-6, 'µ'],
    ];
    for (const [f, p] of units) if (a >= f * 0.999) return `${+(v / f).toPrecision(3)}${p}`;
    return v.toExponential(0);
  }
  return `${+v.toPrecision(3)}`;
}

const SCOPE_COLOR_MAP: Record<string, string> = {
  '#64748b': '#94a3b8',
  '#475569': '#cbd5e1',
  '#8b5cf6': '#a78bfa',
  '#7c3aed': '#c4b5fd',
  '#e11d48': '#fb7185',
  '#dc2626': '#f87171',
  '#0284c7': '#38bdf8',
  '#059669': '#34d399',
  '#d97706': '#fbbf24',
};
const scopeColor = (c: string) => SCOPE_COLOR_MAP[c.toLowerCase()] ?? c;

interface Axis {
  unit: string;
  min: number;
  max: number;
  traces: ScopeTrace[];
}

export const InductorScope: React.FC<Props> = ({ plot, lang, height = 260 }) => {
  const H = height;
  const iw = W - PAD.l - PAD.r;
  const ih = H - PAD.t - PAD.b;

  const { xMin, xMax, axes } = useMemo(() => {
    let xMin = Infinity;
    let xMax = -Infinity;
    const groups = new Map<string, ScopeTrace[]>();
    for (const t of plot.traces) {
      for (const [x] of t.points) {
        if (plot.xLog && x <= 0) continue;
        xMin = Math.min(xMin, x);
        xMax = Math.max(xMax, x);
      }
      const g = groups.get(t.unit) ?? [];
      g.push(t);
      groups.set(t.unit, g);
    }
    const axes: Axis[] = [...groups.entries()].slice(0, 2).map(([unit, traces]) => {
      let min = Infinity;
      let max = -Infinity;
      for (const t of traces)
        for (const [, y] of t.points) {
          if (!Number.isFinite(y) || (plot.yLog && y <= 0)) continue;
          min = Math.min(min, y);
          max = Math.max(max, y);
        }
      if (!plot.yLog) {
        if (min > 0 && min < max * 0.6) min = 0;
        if (max < 0) max = 0;
        if (max - min < 1e-12) {
          max += 1;
          min -= min === 0 ? 0 : 1;
        }
        const pad = (max - min) * 0.08;
        max += pad;
        if (min < 0) min -= pad;
      } else {
        min = 10 ** Math.floor(Math.log10(min));
        max = 10 ** Math.ceil(Math.log10(max));
      }
      return { unit, min, max, traces };
    });
    return { xMin, xMax, axes };
  }, [plot]);

  const sx = (x: number) =>
    plot.xLog
      ? PAD.l + ((Math.log10(x) - Math.log10(xMin)) / (Math.log10(xMax) - Math.log10(xMin))) * iw
      : PAD.l + ((x - xMin) / (xMax - xMin || 1)) * iw;
  const syFor = (a: Axis) => (y: number) =>
    plot.yLog
      ? PAD.t + ih - ((Math.log10(Math.max(y, a.min)) - Math.log10(a.min)) / (Math.log10(a.max) - Math.log10(a.min))) * ih
      : PAD.t + ih - ((y - a.min) / (a.max - a.min)) * ih;

  const xt = plot.xLog ? logTicks(xMin, xMax) : linTicks(xMin, xMax);
  const left = axes[0];
  const right = axes[1];
  const yt = left ? (plot.yLog ? logTicks(left.min, left.max) : linTicks(left.min, left.max)) : [];
  const ytR = right ? (plot.yLog ? logTicks(right.min, right.max) : linTicks(right.min, right.max)) : [];

  const pathFor = (t: ScopeTrace, a: Axis) => {
    const sy = syFor(a);
    return t.points
      .filter(([x, y]) => Number.isFinite(y) && (!plot.xLog || x > 0))
      .map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`)
      .join(' ');
  };

  return (
    <div className="lab-scope-stage rounded-xl border border-slate-700/80 bg-slate-950 p-3 text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <span className="text-xs font-semibold">{plot.title[lang]}</span>
        <div className="flex flex-wrap gap-3 text-[11px] font-mono-num" dir="ltr">
          {plot.traces.map((t) => {
            const c = scopeColor(t.color);
            return (
              <span key={t.label} className="flex items-center gap-1.5">
                <span className="inline-block w-4 h-0.5" style={{ background: c, borderTop: t.dashed ? `1px dashed ${c}` : undefined }} />
                {t.label}
              </span>
            );
          })}
        </div>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full mt-1" direction="ltr" role="img" aria-label={plot.title[lang]}>
        <rect x={PAD.l} y={PAD.t} width={iw} height={ih} fill="#020617" stroke="#334155" />
        {xt.map((v) => (
          <g key={`x${v}`}>
            <line x1={sx(v)} x2={sx(v)} y1={PAD.t} y2={PAD.t + ih} stroke="#293548" />
            <text x={sx(v)} y={H - PAD.b + 14} fontSize="10" textAnchor="middle" fill="#cbd5e1" className="font-mono-num">
              {fmtTick(v, !!plot.xLog)}
            </text>
          </g>
        ))}
        {left &&
          yt.map((v) => (
            <g key={`y${v}`}>
              <line x1={PAD.l} x2={PAD.l + iw} y1={syFor(left)(v)} y2={syFor(left)(v)} stroke={v === 0 ? '#64748b' : '#293548'} />
              <text x={PAD.l - 6} y={syFor(left)(v) + 3} fontSize="10" textAnchor="end" fill={scopeColor(left.traces[0].color)} className="font-mono-num">
                {fmtTick(v, !!plot.yLog)}
              </text>
            </g>
          ))}
        {right &&
          ytR.map((v) => (
            <text key={`r${v}`} x={PAD.l + iw + 6} y={syFor(right)(v) + 3} fontSize="10" textAnchor="start" fill={scopeColor(right.traces[0].color)} className="font-mono-num">
              {fmtTick(v, !!plot.yLog)}
            </text>
          ))}
        {left && (
          <text x={6} y={PAD.t - 4} fontSize="10" fill={scopeColor(left.traces[0].color)} className="font-mono-num">
            {left.unit}
          </text>
        )}
        {right && (
          <text x={W - 6} y={PAD.t - 4} fontSize="10" textAnchor="end" fill={scopeColor(right.traces[0].color)} className="font-mono-num">
            {right.unit}
          </text>
        )}
        <text x={PAD.l + iw / 2} y={H - 4} fontSize="10" textAnchor="middle" fill="#e2e8f0">
          {plot.xLabel[lang]}
          {plot.xUnit ? ` (${plot.xUnit})` : ''}
        </text>
        <defs>
          <clipPath id="ind-scope-clip">
            <rect x={PAD.l} y={PAD.t} width={iw} height={ih} />
          </clipPath>
        </defs>
        <g clipPath="url(#ind-scope-clip)">
          {axes.map((a) =>
            a.traces.map((t) => (
              <path
                key={t.label}
                d={pathFor(t, a)}
                fill="none"
                stroke={scopeColor(t.color)}
                strokeWidth={t.dashed ? 1.5 : 2.3}
                strokeDasharray={t.dashed ? '5 4' : undefined}
                strokeLinejoin="round"
              />
            ))
          )}
          {plot.markerX !== undefined && plot.markerX >= xMin && plot.markerX <= xMax && (
            <>
              <line x1={sx(plot.markerX)} x2={sx(plot.markerX)} y1={PAD.t} y2={PAD.t + ih} stroke="#f0abfc" strokeDasharray="3 3" />
              {axes[0]?.traces[0] &&
                (() => {
                  if (plot.markerY !== undefined && Number.isFinite(plot.markerY))
                    return <circle cx={sx(plot.markerX!)} cy={syFor(axes[0])(plot.markerY)} r={4.5} fill="#f0abfc" stroke="#020617" strokeWidth={1.5} />;
                  const t = axes[0].traces[0];
                  const pts = t.points;
                  let best = pts[0];
                  for (const p of pts) if (Math.abs(p[0] - plot.markerX!) < Math.abs(best[0] - plot.markerX!)) best = p;
                  return <circle cx={sx(best[0])} cy={syFor(axes[0])(best[1])} r={4.5} fill="#f0abfc" stroke="#020617" strokeWidth={1.5} />;
                })()}
            </>
          )}
        </g>
      </svg>
    </div>
  );
};
