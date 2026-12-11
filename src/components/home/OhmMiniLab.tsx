import React, { useState } from 'react';
import { Lang, tr } from '../../types';
import { colorBands, E12 } from '../../utils/resistorPhysics';

// E12 values from 100 Ω to 10 kΩ: the student only meets real, buyable values.
const R_VALUES = [100, 1000].flatMap((d) => E12.map((m) => Math.round(m * d))).concat(10000);

const fmtOhm = (r: number) => (r >= 1000 ? `${(r / 1000).toLocaleString('fr-FR', { maximumFractionDigits: 1 })} kΩ` : `${r} Ω`);
const fmtI = (i: number) => (i >= 0.1 ? `${(i * 1000).toFixed(0)} mA` : i >= 0.01 ? `${(i * 1000).toFixed(1)} mA` : `${(i * 1000).toFixed(2)} mA`);
const fmtP = (p: number) => (p >= 1 ? `${p.toFixed(2)} W` : `${(p * 1000).toFixed(p >= 0.1 ? 0 : 1)} mW`);

export const OhmMiniLab: React.FC<{ lang: Lang; onOpen: () => void }> = ({ lang, onOpen }) => {
  const [u, setU] = useState(9);
  const [ri, setRi] = useState(R_VALUES.indexOf(1000));
  const r = R_VALUES[ri];
  const i = u / r;
  const p = u * i;
  const over = p > 0.25;
  const bands = colorBands(r, 5).bands;
  const speed = i > 0 ? Math.min(3, Math.max(0.25, 0.9 * Math.sqrt(0.009 / i))) : 0;
  const heat = Math.min(1, p / 0.5);

  return (
    <div className="hw-hero-instrument" dir="ltr">
      <div className="flex items-center justify-between text-[10px] font-mono-num uppercase tracking-[.18em] text-cyan-100/70">
        <span className={lang === 'ar' ? 'normal-case tracking-normal font-sans text-xs' : ''}>{tr(lang, 'Essayez · loi d’Ohm', 'جرّب · قانون أوم', 'Try it · Ohm’s law')}</span>
        <span className="flex items-center gap-1.5">
          <span className="hw-live-dot" /> LIVE
        </span>
      </div>

      <svg viewBox="0 0 320 130" className="mt-3 w-full" role="img" aria-label={tr(lang, 'Circuit : pile et résistance', 'دارة: بطارية ومقاومة', 'Circuit: battery and resistor')}>
        <rect x="40" y="25" width="240" height="85" rx="6" fill="none" stroke="rgba(148,197,215,.25)" strokeWidth="3" />
        {i > 0 && (
          <rect
            x="40"
            y="25"
            width="240"
            height="85"
            rx="6"
            fill="none"
            stroke="#fbbf24"
            strokeWidth="3"
            className="flow-active"
            style={{ ['--flow-speed' as string]: `${speed}s` } as React.CSSProperties}
          />
        )}
        {/* Battery */}
        <rect x="26" y="50" width="28" height="36" rx="3" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
        <line x1="32" y1="62" x2="48" y2="62" stroke="#38bdf8" strokeWidth="3" />
        <line x1="36" y1="72" x2="44" y2="72" stroke="#38bdf8" strokeWidth="3" />
        <text x="12" y="72" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#bae6fd">U</text>
        {/* Resistor with its real colour code */}
        <rect x="124" y="14" width="72" height="22" rx="8" fill={`rgb(${214 + 41 * heat},${195 - 120 * heat},${160 - 120 * heat})`} stroke={over ? '#f87171' : '#fda4af'} strokeWidth="1.5" />
        {bands.map((b, k) => (
          <rect key={k} x={k < bands.length - 1 ? 134 + k * 10 : 182} y="14" width="5" height="22" fill={b.color} />
        ))}
        <text x="160" y="52" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#fda4af">R = {fmtOhm(r)}</text>
        {/* Ammeter */}
        <circle cx="280" cy="67" r="15" fill="#0f172a" stroke="#22d3ee" strokeWidth="1.5" />
        <text x="280" y="71" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="monospace" fill="#67e8f9">A</text>
      </svg>

      <div className="grid grid-cols-2 gap-3 mt-2 text-[11px] text-slate-300">
        <label className="flex flex-col gap-1">
          <span>
            U = <b className="font-mono-num text-white">{u.toFixed(1)} V</b>
          </span>
          <input type="range" min={0} max={12} step={0.5} value={u} onChange={(e) => setU(Number(e.target.value))} className="accent-sky-400" />
        </label>
        <label className="flex flex-col gap-1">
          <span>
            R = <b className="font-mono-num text-white">{fmtOhm(r)}</b> <span className="text-slate-400">(E12)</span>
          </span>
          <input type="range" min={0} max={R_VALUES.length - 1} step={1} value={ri} onChange={(e) => setRi(Number(e.target.value))} className="accent-rose-400" />
        </label>
      </div>

      <div className="grid grid-cols-2 gap-2 mt-3 border-t border-white/10 pt-3">
        <div>
          <div className="text-[10px] text-slate-400">I = U / R</div>
          <div className="font-mono-num text-lg text-cyan-300">{fmtI(i)}</div>
        </div>
        <div>
          <div className="text-[10px] text-slate-400">P = U · I</div>
          <div className={`font-mono-num text-lg ${over ? 'text-red-300' : 'text-emerald-300'}`}>{fmtP(p)}</div>
        </div>
      </div>
      <p className={`mt-2 text-[11px] leading-snug ${over ? 'text-red-200' : 'text-slate-400'}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        {over
          ? tr(lang, 'Au-delà de 0,25 W, une résistance ¼ W surchauffe : il faut un boîtier plus gros.', 'فوق 0.25 W تسخن مقاومة ¼ W أكثر من اللازم: يلزم غلاف أكبر.', 'Above 0.25 W a ¼ W resistor overheats: a bigger package is needed.')
          : tr(lang, 'Doublez U : I double. Doublez R : I est divisé par deux.', 'ضاعف U: يتضاعف I. ضاعف R: ينقسم I على اثنين.', 'Double U: I doubles. Double R: I halves.')}
      </p>
      <button
        type="button"
        onClick={onOpen}
        className="mt-3 w-full rounded-lg border border-cyan-300/30 bg-cyan-300/10 px-3 py-2 text-xs font-semibold text-cyan-100 hover:bg-cyan-300/20 cursor-pointer transition-colors"
      >
        {tr(lang, 'Approfondir au chapitre 1 de la filière Résistances', 'تعمّق في الفصل 1 من مسار المقاومات', 'Go deeper in chapter 1 of the Resistor track')}
      </button>
    </div>
  );
};
