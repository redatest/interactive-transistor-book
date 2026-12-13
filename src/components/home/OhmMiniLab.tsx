import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Lang, tr } from '../../types';
import { colorBands, E12 } from '../../utils/resistorPhysics';

// E12 values from 100 Ω to 10 kΩ: the student only meets real, buyable values.
const R_VALUES = [100, 1000].flatMap((d) => E12.map((m) => Math.round(m * d))).concat(10000);
const PRESETS: [number, number][] = [
  [3.3, 330],
  [5, 470],
  [9, 1000],
  [12, 150],
];
const N_HIST = 64;

const sig3 = (x: number) => (x >= 100 ? x.toFixed(0) : x >= 10 ? x.toFixed(1) : x.toFixed(2));
const fmtOhm = (r: number) => (r >= 1000 ? `${+(r / 1000).toFixed(1)} kΩ` : `${r} Ω`);
const fmtI = (i: number) => (i >= 1 ? `${sig3(i)} A` : `${sig3(i * 1000)} mA`);
const fmtP = (p: number) => (p >= 1 ? `${sig3(p)} W` : `${sig3(p * 1000)} mW`);
/** 1-2-5 full-scale range just above v. */
const range125 = (v: number) => {
  const d = 10 ** Math.floor(Math.log10(Math.max(v, 1e-6)));
  return [1, 2, 5, 10].map((m) => m * d).find((s) => s >= v * 1.05) ?? 10 * d;
};

export const OhmMiniLab: React.FC<{ lang: Lang; onOpen: () => void }> = ({ lang, onOpen }) => {
  const [u, setU] = useState(9);
  const [ri, setRi] = useState(R_VALUES.indexOf(1000));
  const r = R_VALUES[ri];
  const i = u / r;
  const p = u * i;
  const over = p > 0.25;

  // Roll-mode scope: the last N_HIST samples of U and I (DC, so the traces are flat until you move a slider).
  const [hist, setHist] = useState(() => Array.from({ length: N_HIST }, () => ({ u: 9, i: 0.009 })));
  useEffect(() => {
    const id = window.setInterval(() => setHist((h) => [...h.slice(1), { u, i: u / r }]), 90);
    return () => window.clearInterval(id);
  }, [u, r]);
  const iFs = range125(Math.max(...hist.map((s) => s.i), 0.001));
  const trace = (f: (s: { u: number; i: number }) => number) =>
    hist.map((s, k) => `${k ? 'L' : 'M'}${(18 + (k / (N_HIST - 1)) * 264).toFixed(1)},${(189 - Math.min(1, f(s)) * 36).toFixed(1)}`).join(' ');

  const bands = colorBands(r, 5).bands;
  const speed = i > 0 ? Math.min(3, Math.max(0.25, 0.9 * Math.sqrt(0.009 / i))) : 0;
  const heat = Math.min(1, p / 0.5);
  // LED bargraph: 8 segments = 0.25 W (¼ W rating), red beyond.
  const lit = Math.min(10, Math.round((p / 0.25) * 8));
  const ledColor = (k: number) => (k < 5 ? '#4ade80' : k < 8 ? '#facc15' : '#f87171');

  const tiles = [
    { k: 'U', v: `${u.toFixed(1)} V`, c: '#fbbf24' },
    { k: 'R (E12)', v: fmtOhm(r), c: '#fb7185' },
    { k: 'I = U/R', v: fmtI(i), c: '#22d3ee' },
    { k: 'P = U·I', v: fmtP(p), c: over ? '#f87171' : '#4ade80' },
  ];

  return (
    <div className="hk-bench" dir="ltr">
      {['top-2 left-2', 'top-2 right-2', 'bottom-2 left-2', 'bottom-2 right-2'].map((pos) => (
        <span key={pos} className={`hk-screw ${pos}`} aria-hidden="true" />
      ))}
      <div className="flex items-center justify-between gap-3 text-[10px] font-mono-num uppercase tracking-[.18em] text-cyan-100/80">
        <span className={lang === 'ar' ? 'normal-case tracking-normal font-sans text-xs' : ''}>{tr(lang, 'Live-bench · loi d’Ohm', 'منصّة حيّة · قانون أوم', 'Live bench · Ohm’s law')}</span>
        <span className="flex items-center gap-3">
          <span className="flex items-end gap-[3px]" title={tr(lang, 'Puissance / 0,25 W', 'القدرة / 0.25 W', 'Power / 0.25 W')}>
            {Array.from({ length: 10 }, (_, k) => (
              <span key={k} className="w-[5px] rounded-[1px]" style={{ height: 6 + k * 0.8, background: k < lit ? ledColor(k) : 'rgba(148,163,184,.22)', boxShadow: k < lit ? `0 0 6px ${ledColor(k)}` : 'none' }} />
            ))}
          </span>
          <span className="flex items-center gap-1.5">
            <span className={u > 0 ? 'hw-live-dot' : 'inline-block h-[7px] w-[7px] rounded-full bg-slate-500'} /> {u > 0 ? 'ON' : 'OFF'}
          </span>
        </span>
      </div>

      <div className="mt-3 grid grid-cols-1 sm:grid-cols-[1fr_150px] gap-3">
        <div className="rounded-xl border border-white/10 bg-slate-950/40 p-2">
          <svg viewBox="0 0 300 200" className="w-full" role="img" aria-label={tr(lang, 'Circuit : pile, résistance et ampèremètre, avec oscilloscope', 'دارة: بطارية ومقاومة وأمبيرمتر مع راسم إشارة', 'Circuit: battery, resistor and ammeter, with oscilloscope')}>
            <rect x="40" y="22" width="220" height="92" rx="6" fill="none" stroke="rgba(148,197,215,.22)" strokeWidth="3" />
            {i > 0 && (
              <rect x="40" y="22" width="220" height="92" rx="6" fill="none" stroke="#facc15" strokeWidth="3" className="flow-active" style={{ ['--flow-speed' as string]: `${speed}s` } as React.CSSProperties} />
            )}
            {/* Battery */}
            <rect x="26" y="48" width="28" height="40" rx="3" fill="#0f172a" stroke="#fbbf24" strokeWidth="1.5" />
            <line x1="32" y1="61" x2="48" y2="61" stroke="#fbbf24" strokeWidth="3" />
            <line x1="36" y1="72" x2="44" y2="72" stroke="#fbbf24" strokeWidth="3" />
            <text x="60" y="82" textAnchor="start" fontSize="10" fontFamily="monospace" fontWeight="700" fill="#fde68a">{u.toFixed(1)} V</text>
            {/* Resistor with its real colour code */}
            <rect x="114" y="11" width="72" height="22" rx="8" fill={`rgb(${214 + 41 * heat},${195 - 120 * heat},${160 - 120 * heat})`} stroke={over ? '#f87171' : '#fda4af'} strokeWidth="1.5" />
            {bands.map((b, k) => (
              <rect key={k} x={k < bands.length - 1 ? 124 + k * 10 : 172} y="11" width="5" height="22" fill={b.color} />
            ))}
            <text x="150" y="48" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#fda4af">R1 = {fmtOhm(r)}</text>
            {/* Ammeter */}
            <circle cx="260" cy="68" r="15" fill="#0f172a" stroke="#22d3ee" strokeWidth="1.5" />
            <text x="260" y="72" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="monospace" fill="#67e8f9">A</text>
            <text x="165" y="100" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#94a3b8">
              U = R · I | P = {fmtP(p)}
            </text>
            {/* Mini oscilloscope, roll mode */}
            <rect x="12" y="130" width="276" height="64" rx="5" fill="#04121c" stroke="rgba(34,211,238,.3)" />
            {[1, 2, 3].map((k) => (
              <line key={k} x1={12 + k * 69} y1="131" x2={12 + k * 69} y2="193" stroke="rgba(34,211,238,.1)" />
            ))}
            <line x1="13" y1="164" x2="287" y2="164" stroke="rgba(34,211,238,.12)" />
            <path d={trace((s) => s.u / 12)} fill="none" stroke="#facc15" strokeWidth="1.8" />
            <path d={trace((s) => s.i / iFs)} fill="none" stroke="#22d3ee" strokeWidth="1.8" />
            <text x="18" y="141" fontSize="8" fontFamily="monospace" fill="#facc15">CH1 U · 12 V</text>
            <text x="282" y="141" textAnchor="end" fontSize="8" fontFamily="monospace" fill="#22d3ee">
              CH2 I · {fmtI(iFs)}
            </text>
          </svg>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-1 gap-2">
          {tiles.map((t) => (
            <div key={t.k} className="rounded-lg border border-white/10 bg-white/[.04] px-3 py-1.5" style={{ borderInlineStartColor: t.c, borderInlineStartWidth: 3 }}>
              <div className="text-[10px] font-mono-num text-slate-400">{t.k}</div>
              <div className="font-mono-num text-lg font-bold leading-tight" style={{ color: t.c }}>
                {t.v}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-3 text-[11px] text-slate-300">
        <label className="flex flex-col gap-1">
          <span className="flex justify-between">
            {tr(lang, 'Tension', 'الجهد', 'Voltage')} <b className="font-mono-num text-amber-300">{u.toFixed(1)} V</b>
          </span>
          <input type="range" min={0} max={12} step={0.1} value={u} onChange={(e) => setU(Number(e.target.value))} className="accent-amber-400" />
        </label>
        <label className="flex flex-col gap-1">
          <span className="flex justify-between">
            {tr(lang, 'Résistance', 'المقاومة', 'Resistance')} <b className="font-mono-num text-rose-300">{fmtOhm(r)}</b>
          </span>
          <input type="range" min={0} max={R_VALUES.length - 1} step={1} value={ri} onChange={(e) => setRi(Number(e.target.value))} className="accent-rose-400" />
        </label>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {PRESETS.map(([pu, pr]) => {
          const on = Math.abs(u - pu) < 0.05 && r === pr;
          return (
            <button
              key={pr}
              type="button"
              onClick={() => {
                setU(pu);
                setRi(R_VALUES.indexOf(pr));
              }}
              className={`rounded-full border px-2.5 py-1 font-mono-num text-[11px] cursor-pointer transition-colors ${on ? 'border-amber-300 bg-amber-300 text-slate-950 font-bold' : 'border-white/15 text-slate-300 hover:border-amber-300/60 hover:text-white'}`}
            >
              {pu} V · {fmtOhm(pr)}
            </button>
          );
        })}
      </div>
      <div className="mt-3 flex items-center justify-between gap-3 border-t border-white/10 pt-3">
        <p className={`text-[11px] leading-snug ${over ? 'text-red-200' : 'text-slate-400'}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          {over
            ? tr(lang, `${fmtP(p)} > 0,25 W : une résistance ¼ W surchauffe, il faut un boîtier plus gros.`, `${fmtP(p)} > 0.25 W: تسخن مقاومة ¼ W، يلزم غلاف أكبر.`, `${fmtP(p)} > 0.25 W: a ¼ W resistor overheats, a bigger package is needed.`)
            : tr(lang, 'Doublez U : I double. Doublez R : I est divisé par deux.', 'ضاعف U: يتضاعف I. ضاعف R: ينقسم I على اثنين.', 'Double U: I doubles. Double R: I halves.')}
        </p>
        <button
          type="button"
          onClick={onOpen}
          className="shrink-0 inline-flex items-center gap-1.5 rounded-lg bg-cyan-300/15 border border-cyan-300/30 px-3 py-1.5 text-xs font-semibold text-cyan-100 hover:bg-cyan-300/25 cursor-pointer transition-colors"
        >
          {tr(lang, 'Ouvrir Ch. 1', 'افتح ف. 1', 'Open Ch. 1')}
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
