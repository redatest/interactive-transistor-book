import React, { useEffect, useState } from 'react';
import { Lang, tr } from '../../types';
import { colorBands, E12 } from '../../utils/resistorPhysics';

// E12 values from 100 Ω to 10 kΩ: the student only meets real, buyable values.
const R_VALUES = [100, 1000].flatMap((d) => E12.map((m) => Math.round(m * d))).concat(10000);

const fmtOhm = (r: number) =>
  r >= 1000 ? `${(r / 1000).toLocaleString('fr-FR', { maximumFractionDigits: 1 })} kΩ` : `${r} Ω`;
const fmtI = (i: number) =>
  i >= 0.1 ? `${(i * 1000).toFixed(0)} mA` : i >= 0.01 ? `${(i * 1000).toFixed(1)} mA` : `${(i * 1000).toFixed(2)} mA`;
const fmtP = (p: number) => (p >= 1 ? `${p.toFixed(2)} W` : `${(p * 1000).toFixed(p >= 0.1 ? 0 : 1)} mW`);

const N_HIST = 64;
/** 1-2-5 full-scale range just above v. */
const range125 = (v: number) => {
  const d = 10 ** Math.floor(Math.log10(Math.max(v, 1e-6)));
  return [1, 2, 5, 10].map((m) => m * d).find((sc) => sc >= v * 1.05) ?? 10 * d;
};

const PRESETS = [
  { u: 3.3, r: 330, label: '3,3V · 330Ω' },
  { u: 5, r: 470, label: '5V · 470Ω' },
  { u: 9, r: 1000, label: '9V · 1kΩ' },
  { u: 12, r: 150, label: '12V · 150Ω' },
];

export const OhmMiniLab: React.FC<{ lang: Lang; onOpen: () => void }> = ({ lang, onOpen }) => {
  const [u, setU] = useState(9);
  const [ri, setRi] = useState(R_VALUES.indexOf(1000));
  const r = R_VALUES[ri];
  const i = u / r;
  const p = u * i;
  const over = p > 0.25;
  const bands = colorBands(r, 5).bands;
  const speed = i > 0 ? Math.min(2.6, Math.max(0.22, 0.8 * Math.sqrt(0.009 / i))) : 0;
  const particleDur = i > 0 ? Math.min(6, Math.max(0.85, 2.2 * Math.sqrt(0.009 / i))) : 0;
  const heat = Math.min(1, p / 0.5);
  const vuLit = i <= 0 ? 0 : Math.min(10, Math.max(1, Math.round((i / 0.08) * 10)));

  // Roll-mode scope: last N_HIST samples of U and I. DC circuit, so both traces stay flat
  // and only step when a slider or preset changes a value.
  const [hist, setHist] = useState(() => Array.from({ length: N_HIST }, () => ({ u: 9, i: 0.009 })));
  useEffect(() => {
    const id = window.setInterval(() => setHist((h) => [...h.slice(1), { u, i: u / r }]), 90);
    return () => window.clearInterval(id);
  }, [u, r]);
  const iFs = range125(Math.max(...hist.map((sm) => sm.i), 0.001));
  const trace = (f: (sm: { u: number; i: number }) => number) =>
    hist.map((sm, k) => `${k ? 'L' : 'M'}${(4 + (k / (N_HIST - 1)) * 108).toFixed(1)},${(63 - Math.min(1, f(sm)) * 48).toFixed(1)}`).join(' ');
  const voltPath = trace((sm) => sm.u / 12);
  const currPath = trace((sm) => sm.i / iFs);

  const nearestIdx = (targetR: number) => {
    let best = 0;
    let diff = Infinity;
    R_VALUES.forEach((val, idx) => {
      const d = Math.abs(val - targetR);
      if (d < diff) {
        diff = d;
        best = idx;
      }
    });
    return best;
  };

  const tag = (x: number, y: number, w: number, text: string, border: string) => (
    <g transform={`translate(${x},${y})`}>
      <rect width={w} height="15" rx="7.5" fill="#0f172a" stroke={border} strokeWidth="1.3" />
      <text x={w / 2} y="10.6" textAnchor="middle" fontSize="8.6" fontFamily="monospace" fontWeight="700" fill="#f8fafc">
        {text}
      </text>
    </g>
  );
  const hot = over ? '#fb7185' : '#fef08a';

  return (
    <div className="pcb-stage relative w-full max-w-[480px] mx-auto lg:me-0 rounded-2xl border border-white/25 p-3 shadow-xl" dir="ltr">
      {/* Header + LED bargraph */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-[10px] font-mono-num uppercase tracking-[.15em]">
        <span className={`text-white font-bold ${lang === 'ar' ? 'normal-case tracking-normal font-sans text-xs' : ''}`}>
          LIVE-BENCH · {tr(lang, 'Loi d’Ohm', 'قانون أوم', 'Ohm’s Law')}
        </span>
        <div className="flex items-center gap-2 rounded-full bg-slate-900/80 px-2.5 py-1">
          <div className="flex items-center gap-0.5" title="I VU-meter" aria-hidden="true">
            {Array.from({ length: 10 }).map((_, idx) => {
              const lit = idx < vuLit;
              const segColor =
                idx >= 8
                  ? lit
                    ? 'bg-rose-500 shadow-[0_0_8px_#f43f5e]'
                    : 'bg-rose-950/70'
                  : idx >= 5
                  ? lit
                    ? 'bg-amber-400 shadow-[0_0_8px_#fbbf24]'
                    : 'bg-amber-950/60'
                  : lit
                  ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]'
                  : 'bg-emerald-950/60';
              return <span key={idx} className={`w-1.5 h-3 rounded-[2px] transition-all ${segColor}`} />;
            })}
          </div>
          <span className={`flex items-center gap-1 font-bold ${over ? 'text-rose-400' : 'text-emerald-300'}`}>
            <span className="hw-live-dot" />
            {over ? 'HOT!' : 'ON'}
          </span>
        </div>
      </div>

      {/* PCB board */}
      <svg
        viewBox="0 0 320 200"
        className="mt-2 w-full h-auto drop-shadow-[0_14px_18px_rgba(2,12,24,.45)]"
        role="img"
        aria-label={tr(lang, 'Carte PCB : pile, résistance, ampèremètre et oscilloscope', 'لوحة PCB: بطارية ومقاومة وأمبيرمتر وراسم إشارة', 'PCB: battery, resistor, ammeter and oscilloscope')}
      >
        <defs>
          <linearGradient id="ohmBoard" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2f7a3a" />
            <stop offset="100%" stopColor="#235f2d" />
          </linearGradient>
          <linearGradient id="resBodyVivid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={`rgb(${242 + 13 * heat},${218 - 115 * heat},${165 - 125 * heat})`} />
            <stop offset="100%" stopColor={`rgb(${190 + 50 * heat},${150 - 100 * heat},${105 - 85 * heat})`} />
          </linearGradient>
          <filter id="vividGlow" x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <path id="ohmHigh" d="M 45 82 V 42 H 150" />
          <path id="ohmLow" d="M 200 42 H 282 V 162 H 45 V 120" />
          <path id="ohmLoopPath" d="M 45 82 V 42 H 282 V 162 H 45 Z" />
        </defs>

        <rect x="8" y="8" width="304" height="184" rx="10" fill="url(#ohmBoard)" stroke="#1b4a23" strokeWidth="2" />
        {[
          [24, 24],
          [296, 24],
          [24, 176],
          [296, 176],
        ].map(([cx, cy], idx) => (
          <g key={idx}>
            <circle cx={cx} cy={cy} r="7.5" fill="#d4a017" />
            <circle cx={cx} cy={cy} r="4.2" fill="#0b1220" />
          </g>
        ))}

        {/* Copper traces: + side red, return blue */}
        <use href="#ohmHigh" fill="none" stroke="#ef4444" strokeWidth="6" strokeLinejoin="round" />
        <use href="#ohmLow" fill="none" stroke="#3b82f6" strokeWidth="6" strokeLinejoin="round" />
        {i > 0 && (
          <use
            href="#ohmLoopPath"
            fill="none"
            stroke={hot}
            strokeWidth="2.2"
            strokeOpacity=".9"
            className="flow-active"
            style={{ ['--flow-speed' as string]: `${speed}s` } as React.CSSProperties}
          />
        )}
        {i > 0 &&
          [0, 0.25, 0.5, 0.75].map((offset, idx) => (
            <circle key={idx} r="2.8" fill={hot} filter="url(#vividGlow)">
              <animateMotion dur={`${particleDur}s`} begin={`${-offset * particleDur}s`} repeatCount="indefinite">
                <mpath href="#ohmLoopPath" />
              </animateMotion>
            </circle>
          ))}

        {/* J1 battery terminal block */}
        <rect x="28" y="82" width="34" height="38" rx="3" fill="#1d4ed8" stroke="#1e3a8a" strokeWidth="1.5" />
        <rect x="31" y="85" width="12" height="32" rx="2" fill="#2563eb" />
        <circle cx="52" cy="92" r="6" fill="#dc2626" stroke="#fff" strokeWidth="1.3" />
        <text x="52" y="95.5" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">+</text>
        <circle cx="52" cy="110" r="6" fill="#0f172a" stroke="#fff" strokeWidth="1.3" />
        <text x="52" y="113.5" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">−</text>
        <text x="68" y="136" fontSize="8" fontFamily="monospace" fontWeight="700" fill="#e2e8f0">J1</text>

        {/* R1 */}
        {over && <ellipse cx="175" cy="42" rx="34" ry="13" fill="rgba(244,63,94,.4)" filter="url(#vividGlow)" />}
        <line x1="146" y1="42" x2="204" y2="42" stroke="#cbd5e1" strokeWidth="2" />
        <rect x="153" y="33" width="44" height="18" rx="7" fill="url(#resBodyVivid)" stroke={over ? '#fb7185' : '#7c5a2c'} strokeWidth="1.2" />
        {bands.map((b, k) => (
          <rect key={k} x={k < bands.length - 1 ? 160 + k * 7 : 188} y="33" width="3.6" height="18" fill={b.color} />
        ))}
        <text x="175" y="62" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill="#e2e8f0">R1</text>

        {/* Ammeter */}
        <circle cx="282" cy="102" r="13" fill="#0f172a" stroke="#22d3ee" strokeWidth="2" />
        <text x="282" y="106" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="monospace" fill="#67e8f9">A</text>

        {/* Scope module */}
        <g transform="translate(118, 74)">
          <rect x="-4" y="-4" width="124" height="76" rx="6" fill="#14361b" stroke="#0f2a15" />
          <rect x="0" y="0" width="116" height="68" rx="5" fill="#030b13" stroke="rgba(34,211,238,.45)" strokeWidth="1.2" />
          <line x1="0" y1="34" x2="116" y2="34" stroke="rgba(34,211,238,.2)" strokeDasharray="2 2" />
          <line x1="58" y1="0" x2="58" y2="68" stroke="rgba(34,211,238,.2)" strokeDasharray="2 2" />
          <path d={voltPath} fill="none" stroke="#38bdf8" strokeWidth="1.8" strokeLinecap="round" />
          <path d={currPath} fill="none" stroke={over ? '#fb7185' : '#34d399'} strokeWidth="1.8" strokeLinecap="round" />
          <text x="4" y="9" fontSize="6" fontFamily="monospace" fontWeight="700" fill="#7dd3fc">CH1 U · 12 V</text>
          <text x="112" y="9" textAnchor="end" fontSize="6" fontFamily="monospace" fontWeight="700" fill={over ? '#fda4af' : '#6ee7b7'}>
            CH2 I · {fmtI(iFs)}
          </text>
        </g>

        {/* Measurement tags, PCB-view style */}
        {tag(68, 88, 56, `E = ${u.toFixed(1)} V`, '#facc15')}
        {tag(196, 14, 84, `I = ${fmtI(i)}`, '#22d3ee')}
        {tag(100, 13, 70, `R = ${fmtOhm(r)}`, '#f9a8d4')}
        {tag(206, 54, 66, `P = ${fmtP(p)}`, over ? '#fb7185' : '#facc15')}

        <text x="40" y="184" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill="#e2e8f0" opacity=".85">
          OHM·LAB rev A
        </text>
      </svg>

      {/* Readouts */}
      <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
        {[
          ['U', `${u.toFixed(1)} V`, 'text-sky-700', 'border-sky-400'],
          ['R (E12)', fmtOhm(r), 'text-amber-700', 'border-amber-400'],
          ['I = U / R', fmtI(i), 'text-cyan-700', 'border-cyan-400'],
          ['P = U · I', fmtP(p), over ? 'text-rose-600' : 'text-emerald-700', over ? 'border-rose-400' : 'border-emerald-400'],
        ].map(([k, v, txt, bd]) => (
          <div key={k} className={`rounded-lg border-s-4 ${bd} bg-white/95 dark:bg-slate-900/85 px-2.5 py-1.5 shadow-sm`}>
            <div className="text-[10px] font-mono-num text-slate-500 dark:text-slate-400">{k}</div>
            <div className={`font-mono-num text-sm sm:text-base font-bold ${txt} dark:brightness-150`}>{v}</div>
          </div>
        ))}
      </div>

      {/* Controls, PCB-view style */}
      <div className="mt-3 border-t border-white/20 pt-3 flex flex-col gap-2.5 text-[12px] text-white">
        <div className="grid grid-cols-1 gap-y-2">
          <label className="flex items-center gap-2">
            <span className="w-20 shrink-0 font-semibold">{tr(lang, 'Tension', 'الجهد', 'Voltage')}</span>
            <input type="range" min={0} max={12} step={0.5} value={u} onChange={(e) => setU(Number(e.target.value))} className="flex-1 cursor-pointer" />
            <b className="w-14 shrink-0 whitespace-nowrap text-end font-mono-num">{u.toFixed(1)} V</b>
          </label>
          <label className="flex items-center gap-2">
            <span className="w-20 shrink-0 font-semibold">{tr(lang, 'Résistance', 'المقاومة', 'Resistance')}</span>
            <input type="range" min={0} max={R_VALUES.length - 1} step={1} value={ri} onChange={(e) => setRi(Number(e.target.value))} className="flex-1 cursor-pointer" />
            <b className="w-14 shrink-0 whitespace-nowrap text-end font-mono-num">{fmtOhm(r)}</b>
          </label>
        </div>
        <div className="flex flex-wrap items-center gap-1.5" aria-label={tr(lang, 'Préréglages rapides', 'إعدادات سريعة', 'Quick presets')}>
          {PRESETS.map((pr) => {
            const active = Math.abs(u - pr.u) < 0.05 && Math.abs(r - pr.r) <= 20;
            return (
              <button
                key={pr.label}
                type="button"
                onClick={() => {
                  setU(pr.u);
                  setRi(nearestIdx(pr.r));
                }}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-mono-num font-semibold cursor-pointer transition-colors ${
                  active ? 'bg-sky-500 text-white shadow' : 'bg-slate-800 text-slate-100 hover:bg-slate-700'
                }`}
              >
                {pr.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={onOpen}
            className="ms-auto rounded-lg bg-slate-800 px-3 py-1 text-[11px] font-bold text-white hover:bg-slate-700 cursor-pointer transition-colors"
          >
            {tr(lang, 'Ouvrir Ch. 1 →', 'افتح الفصل 1 ←', 'Open Ch. 1 →')}
          </button>
        </div>
        <p className={`text-center text-[11px] leading-snug ${over ? 'text-rose-200 font-medium' : 'text-white/75'}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          {over
            ? tr(
                lang,
                'Au-delà de 0,25 W, une résistance ¼ W surchauffe : passez à ½ W ou 1 W.',
                'فوق 0.25 W تسخن مقاومة ¼ W أكثر من اللازم: انتقل إلى ½ W أو 1 W.',
                'Above 0.25 W a ¼ W resistor overheats: step up to ½ W or 1 W.'
              )
            : tr(lang, 'Doublez U : I double. Doublez R : I est divisé par deux.', 'ضاعف U: يتضاعف I. ضاعف R: ينقسم I على اثنين.', 'Double U: I doubles. Double R: I halves.')}
        </p>
      </div>
    </div>
  );
};
