import React, { useMemo, useState } from 'react';
import { Lang, tr } from '../../types';
import { colorBands, E12 } from '../../utils/resistorPhysics';

// E12 values from 100 Ω to 10 kΩ: the student only meets real, buyable values.
const R_VALUES = [100, 1000].flatMap((d) => E12.map((m) => Math.round(m * d))).concat(10000);

const fmtOhm = (r: number) =>
  r >= 1000 ? `${(r / 1000).toLocaleString('fr-FR', { maximumFractionDigits: 1 })} kΩ` : `${r} Ω`;
const fmtI = (i: number) =>
  i >= 0.1 ? `${(i * 1000).toFixed(0)} mA` : i >= 0.01 ? `${(i * 1000).toFixed(1)} mA` : `${(i * 1000).toFixed(2)} mA`;
const fmtP = (p: number) => (p >= 1 ? `${p.toFixed(2)} W` : `${(p * 1000).toFixed(p >= 0.1 ? 0 : 1)} mW`);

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

  const { voltPath, currPath } = useMemo(() => {
    const vAmp = Math.max(2, (u / 12) * 20);
    const iNorm = Math.min(1, i / 0.08);
    const iAmp = Math.max(2, iNorm * 22);
    const vPts: string[] = [];
    const iPts: string[] = [];
    for (let x = 0; x <= 104; x += 4) {
      const phase = (x / 104) * Math.PI * 3.5;
      const yV = 34 - Math.sin(phase) * vAmp;
      const yI = 34 - Math.sin(phase - 0.35) * iAmp;
      vPts.push(`${x === 0 ? 'M' : 'L'}${(6 + x).toFixed(1)},${yV.toFixed(1)}`);
      iPts.push(`${x === 0 ? 'M' : 'L'}${(6 + x).toFixed(1)},${yI.toFixed(1)}`);
    }
    return { voltPath: vPts.join(' '), currPath: iPts.join(' ') };
  }, [u, i]);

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

  return (
    <div className="hw-pcb-board p-4 sm:p-5" dir="ltr">
      <span className="hw-pcb-screw top-2.5 left-2.5" aria-hidden="true" />
      <span className="hw-pcb-screw top-2.5 right-2.5" aria-hidden="true" />
      <span className="hw-pcb-screw bottom-2.5 left-2.5" aria-hidden="true" />
      <span className="hw-pcb-screw bottom-2.5 right-2.5" aria-hidden="true" />

      {/* Header + Live LED Bargraph */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 text-[10px] font-mono-num uppercase tracking-[.15em]">
        <span className={`text-cyan-300 font-semibold ${lang === 'ar' ? 'normal-case tracking-normal font-sans text-xs' : ''}`}>
          LIVE-BENCH · {tr(lang, 'Loi d’Ohm', 'قانون أوم', 'Ohm’s Law')}
        </span>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-0.5" title="I VU-meter" aria-hidden="true">
            {Array.from({ length: 10 }).map((_, idx) => {
              const lit = idx < vuLit;
              const segColor =
                idx >= 8
                  ? lit
                    ? 'bg-rose-500 shadow-[0_0_8px_#f43f5e]'
                    : 'bg-rose-950/60'
                  : idx >= 5
                  ? lit
                    ? 'bg-amber-400 shadow-[0_0_8px_#fbbf24]'
                    : 'bg-amber-950/50'
                  : lit
                  ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]'
                  : 'bg-emerald-950/50';
              return <span key={idx} className={`w-1.5 h-3 rounded-[2px] transition-all ${segColor}`} />;
            })}
          </div>
          <span className={`flex items-center gap-1 font-bold ${over ? 'text-rose-400' : 'text-emerald-300'}`}>
            <span className="hw-live-dot" />
            {over ? 'HOT!' : 'ON'}
          </span>
        </div>
      </div>

      {/* Main PCB Stage */}
      <div className="mt-3 grid grid-cols-1 sm:grid-cols-[1.18fr_.82fr] gap-4 items-center">
        <div className="relative rounded-xl border border-cyan-400/25 bg-[#040d16]/90 p-2.5 shadow-inner">
          <svg
            viewBox="0 0 280 172"
            className="w-full h-auto"
            role="img"
            aria-label={tr(lang, 'Circuit : pile et résistance avec oscilloscope', 'دارة: بطارية ومقاومة مع راسم إشارة', 'Circuit: battery, resistor and oscilloscope')}
          >
            <defs>
              <linearGradient id="resBodyVivid" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={`rgb(${242 + 13 * heat},${218 - 115 * heat},${165 - 125 * heat})`} />
                <stop offset="55%" stopColor={`rgb(${215 + 38 * heat},${182 - 120 * heat},${132 - 110 * heat})`} />
                <stop offset="100%" stopColor={`rgb(${168 + 52 * heat},${135 - 95 * heat},${96 - 80 * heat})`} />
              </linearGradient>
              <filter id="vividGlow" x="-35%" y="-35%" width="170%" height="170%">
                <feGaussianBlur stdDeviation="2.8" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <path id="ohmLoopPath" d="M 44 24 H 236 A 10 10 0 0 1 246 34 V 136 A 10 10 0 0 1 236 146 H 44 A 10 10 0 0 1 34 136 V 34 A 10 10 0 0 1 44 24 Z" />
            </defs>

            <use href="#ohmLoopPath" fill="none" stroke="rgba(56, 189, 248, 0.2)" strokeWidth="4.5" />

            {i > 0 && (
              <use
                href="#ohmLoopPath"
                fill="none"
                stroke={over ? '#fb7185' : '#fbbf24'}
                strokeWidth="3"
                filter="url(#vividGlow)"
                className="flow-active"
                style={{ ['--flow-speed' as string]: `${speed}s` } as React.CSSProperties}
              />
            )}

            {i > 0 &&
              [0, 0.25, 0.5, 0.75].map((offset, idx) => (
                <circle key={idx} r="3.4" fill={over ? '#fda4af' : '#67e8f9'} filter="url(#vividGlow)">
                  <animateMotion
                    dur={`${particleDur}s`}
                    begin={`${-offset * particleDur}s`}
                    repeatCount="indefinite"
                  >
                    <mpath href="#ohmLoopPath" />
                  </animateMotion>
                </circle>
              ))}

            {[
              [34, 24],
              [246, 24],
              [34, 146],
              [246, 146],
            ].map(([cx, cy], idx) => (
              <g key={idx}>
                <circle cx={cx} cy={cy} r="5" fill="#071320" stroke="#fbbf24" strokeWidth="1.8" />
                <circle cx={cx} cy={cy} r="1.8" fill="#22d3ee" />
              </g>
            ))}

            <rect x="18" y="62" width="32" height="46" rx="5" fill="#081625" stroke="#38bdf8" strokeWidth="1.8" />
            <line x1="25" y1="77" x2="43" y2="77" stroke="#38bdf8" strokeWidth="3.2" />
            <line x1="29" y1="88" x2="39" y2="88" stroke="#22d3ee" strokeWidth="2.4" />
            <text x="11" y="74" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fontWeight="700" fill="#38bdf8">
              +
            </text>
            <text x="56" y="88" textAnchor="start" fontSize="10" fontFamily="monospace" fontWeight="700" fill="#7dd3fc">
              {u.toFixed(1)}V
            </text>

            {over && (
              <ellipse cx="140" cy="24" rx="48" ry="16" fill="rgba(244, 63, 94, 0.34)" filter="url(#vividGlow)" />
            )}

            <rect
              x="100"
              y="12"
              width="80"
              height="24"
              rx="9"
              fill="url(#resBodyVivid)"
              stroke={over ? '#fb7185' : '#fde047'}
              strokeWidth={over ? '2' : '1.4'}
            />
            {bands.map((b, k) => (
              <rect key={k} x={k < bands.length - 1 ? 112 + k * 11 : 165} y="12" width="5.5" height="24" fill={b.color} />
            ))}
            <text x="140" y="48" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fontWeight="700" fill={over ? '#fda4af' : '#fde68a'}>
              R1 = {fmtOhm(r)}
            </text>

            <circle cx="246" cy="85" r="14" fill="#081625" stroke="#22d3ee" strokeWidth="2" />
            <text x="246" y="89" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="monospace" fill="#67e8f9">
              A
            </text>

            <g transform="translate(82, 56)">
              <rect x="0" y="0" width="116" height="68" rx="8" fill="#030b13" stroke="rgba(34, 211, 238, 0.48)" strokeWidth="1.4" />
              <line x1="0" y1="34" x2="116" y2="34" stroke="rgba(34, 211, 238, 0.22)" strokeDasharray="2 2" />
              <line x1="58" y1="0" x2="58" y2="68" stroke="rgba(34, 211, 238, 0.22)" strokeDasharray="2 2" />
              <path d={voltPath} fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" filter="url(#vividGlow)" />
              <path d={currPath} fill="none" stroke={over ? '#fb7185' : '#34d399'} strokeWidth="2" strokeLinecap="round" filter="url(#vividGlow)" />
              <text x="6" y="10" fontSize="7" fontFamily="monospace" fontWeight="700" fill="#7dd3fc">
                CH1 U
              </text>
              <text x="110" y="10" textAnchor="end" fontSize="7" fontFamily="monospace" fontWeight="700" fill={over ? '#fda4af' : '#6ee7b7'}>
                CH2 I
              </text>
            </g>

            <text x="140" y="161" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="600" fill={over ? '#fda4af' : '#7dd3fc'}>
              {over
                ? tr(lang, '⚠ Surchauffe > 0,25 W !', '⚠ حرارة زائدة > 0.25 W!', '⚠ Overheat > 0.25 W!')
                : `U = R · I   |   P = ${(p * 1000).toFixed(0)} mW`}
            </text>
          </svg>
        </div>

        <div className="flex flex-col gap-2.5">
          <div className="grid grid-cols-2 gap-2">
            <div className="hw-oled-cell px-2.5 py-2">
              <div className="text-[10px] font-mono-num text-sky-300/80">U</div>
              <div className="font-mono-num text-sm sm:text-base font-bold text-sky-300">{u.toFixed(1)} V</div>
            </div>
            <div className="hw-oled-cell px-2.5 py-2">
              <div className="text-[10px] font-mono-num text-amber-300/80">R (E12)</div>
              <div className="font-mono-num text-sm sm:text-base font-bold text-amber-300">{fmtOhm(r)}</div>
            </div>
            <div className="hw-oled-cell px-2.5 py-2">
              <div className="text-[10px] font-mono-num text-cyan-300/80">I = U / R</div>
              <div className="font-mono-num text-sm sm:text-base font-bold text-cyan-300">{fmtI(i)}</div>
            </div>
            <div className="hw-oled-cell px-2.5 py-2">
              <div className="text-[10px] font-mono-num text-emerald-300/80">P = U · I</div>
              <div className={`font-mono-num text-sm sm:text-base font-bold ${over ? 'text-rose-400' : 'text-emerald-300'}`}>
                {fmtP(p)}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-cyan-400/20 bg-black/35 p-2.5 flex flex-col gap-2 text-[11px] text-slate-200">
            <label className="flex flex-col gap-1">
              <span className="flex justify-between">
                <span>{tr(lang, 'Tension', 'الجهد', 'Voltage')}</span>
                <b className="font-mono-num text-sky-300">{u.toFixed(1)} V</b>
              </span>
              <input
                type="range"
                min={0}
                max={12}
                step={0.5}
                value={u}
                onChange={(e) => setU(Number(e.target.value))}
                className="accent-cyan-400 cursor-pointer"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="flex justify-between">
                <span>{tr(lang, 'Résistance', 'المقاومة', 'Resistance')}</span>
                <b className="font-mono-num text-amber-300">{fmtOhm(r)}</b>
              </span>
              <input
                type="range"
                min={0}
                max={R_VALUES.length - 1}
                step={1}
                value={ri}
                onChange={(e) => setRi(Number(e.target.value))}
                className="accent-amber-400 cursor-pointer"
              />
            </label>
          </div>

          <div className="grid grid-cols-2 gap-1.5" aria-label={tr(lang, 'Préréglages rapides', 'إعدادات سريعة', 'Quick presets')}>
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
                  className={`rounded-lg border px-2 py-1 text-[10px] font-mono-num transition-all cursor-pointer ${
                    active
                      ? 'border-cyan-400 bg-cyan-400/20 text-cyan-200 font-bold shadow-[0_0_12px_rgba(34,211,238,0.28)]'
                      : 'border-white/15 bg-white/5 text-slate-300 hover:border-amber-400/60 hover:text-white'
                  }`}
                >
                  {pr.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer note & CTA */}
      <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-t border-cyan-400/15 pt-3">
        <p className={`text-[11px] leading-snug ${over ? 'text-rose-300 font-medium' : 'text-cyan-100/80'}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          {over
            ? tr(
                lang,
                'Au-delà de 0,25 W, une résistance ¼ W surchauffe : passez à ½ W ou 1 W.',
                'فوق 0.25 W تسخن مقاومة ¼ W أكثر من اللازم: انتقل إلى ½ W أو 1 W.',
                'Above 0.25 W a ¼ W resistor overheats: step up to ½ W or 1 W.'
              )
            : tr(
                lang,
                'Doublez U : I double. Doublez R : I est divisé par deux.',
                'ضاعف U: يتضاعف I. ضاعف R: ينقسم I على اثنين.',
                'Double U: I doubles. Double R: I halves.'
              )}
        </p>
        <button
          type="button"
          onClick={onOpen}
          className="shrink-0 rounded-lg border border-cyan-400/50 bg-cyan-400/15 px-3 py-1.5 text-xs font-bold text-cyan-200 hover:bg-cyan-400/25 cursor-pointer transition-colors"
        >
          {tr(lang, 'Ouvrir Ch. 1 →', 'افتح الفصل 1 ←', 'Open Ch. 1 →')}
        </button>
      </div>
    </div>
  );
};
