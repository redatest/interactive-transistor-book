import React from 'react';
import { Lang, tr } from '../types';
import { CapSimParams, CapSimReadout, plateState } from '../utils/capacitorPhysics';

interface Props {
  params: CapSimParams;
  sim: CapSimReadout;
  lang: Lang;
}

const WIRE = '#cbd5e1';
const PINK = '#e879f9';
const PLUS = '#f87171';
const MINUS = '#60a5fa';

// ---------------------------------------------------------------- primitives
const Wire: React.FC<{ d: string }> = ({ d }) => <path d={d} fill="none" stroke={WIRE} strokeWidth={2} />;

const Flow: React.FC<{ d: string; flow: number; ac?: boolean; color?: string }> = ({ d, flow, ac, color = '#fbbf24' }) =>
  flow > 0.01 ? (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={3}
      strokeDasharray="4 14"
      strokeLinecap="round"
      className={ac ? 'cap-flow-ac' : 'ind-flow'}
      style={{ animationDuration: `${Math.max(0.35, 2.6 - 2.2 * Math.min(1, flow)).toFixed(2)}s`, opacity: 0.35 + 0.65 * Math.min(1, flow) }}
    />
  ) : null;

const Txt: React.FC<{ x: number; y: number; children: React.ReactNode; color?: string; anchor?: 'start' | 'middle' | 'end'; size?: number; bold?: boolean }> = ({ x, y, children, color = '#e2e8f0', anchor = 'start', size = 11, bold }) => (
  <text x={x} y={y} textAnchor={anchor} fontSize={size} fill={color} fontWeight={bold ? 700 : 400} className="font-mono-num">
    {children}
  </text>
);

const Battery: React.FC<{ x: number; y1: number; y2: number; label?: string }> = ({ x, y1, y2, label }) => {
  const m = (y1 + y2) / 2;
  return (
    <g>
      <line x1={x} y1={y1} x2={x} y2={m - 6} stroke={WIRE} strokeWidth={2} />
      <line x1={x} y1={m + 6} x2={x} y2={y2} stroke={WIRE} strokeWidth={2} />
      <line x1={x - 16} y1={m - 6} x2={x + 16} y2={m - 6} stroke="#e2e8f0" strokeWidth={3} />
      <line x1={x - 9} y1={m + 6} x2={x + 9} y2={m + 6} stroke="#e2e8f0" strokeWidth={5} />
      <Txt x={x - 22} y={m - 10} anchor="end" color={PLUS} size={13} bold>
        +
      </Txt>
      {label && (
        <Txt x={x + 22} y={m + 4}>
          {label}
        </Txt>
      )}
    </g>
  );
};

/** Generator symbol (circle) with a small waveform glyph. */
const Generator: React.FC<{ x: number; y1: number; y2: number; wave: 'sine' | 'triangle' | 'square'; label?: string }> = ({ x, y1, y2, wave, label }) => {
  const m = (y1 + y2) / 2;
  const glyph = wave === 'sine' ? `M${x - 12},${m} q6,-14 12,0 t12,0` : wave === 'triangle' ? `M${x - 12},${m + 6} l6,-12 l6,12 l6,-12 l6,12` : `M${x - 12},${m + 6} v-12 h8 v12 h8 v-12 h8`;
  return (
    <g>
      <line x1={x} y1={y1} x2={x} y2={m - 20} stroke={WIRE} strokeWidth={2} />
      <line x1={x} y1={m + 20} x2={x} y2={y2} stroke={WIRE} strokeWidth={2} />
      <circle cx={x} cy={m} r={20} fill="#0f172a" stroke="#38bdf8" strokeWidth={2} />
      <path d={glyph} fill="none" stroke="#38bdf8" strokeWidth={1.8} />
      {label && (
        <Txt x={x + 28} y={m + 4}>
          {label}
        </Txt>
      )}
    </g>
  );
};

const ResH: React.FC<{ x1: number; x2: number; y: number; label?: string; sub?: string }> = ({ x1, x2, y, label, sub }) => {
  const w = x2 - x1;
  const pts = Array.from({ length: 7 }, (_, i) => `${x1 + (w * (i + 0.5)) / 7},${y + (i % 2 ? 7 : -7)}`).join(' ');
  return (
    <g>
      <polyline points={`${x1},${y} ${pts} ${x2},${y}`} fill="none" stroke="#fbbf24" strokeWidth={2.5} />
      {label && (
        <Txt x={(x1 + x2) / 2} y={y - 14} anchor="middle" color="#fbbf24" size={12} bold>
          {label}
        </Txt>
      )}
      {sub && (
        <Txt x={(x1 + x2) / 2} y={y + 24} anchor="middle">
          {sub}
        </Txt>
      )}
    </g>
  );
};

const ResV: React.FC<{ x: number; y1: number; y2: number; label?: string; sub?: string }> = ({ x, y1, y2, label, sub }) => {
  const h = y2 - y1;
  const pts = Array.from({ length: 7 }, (_, i) => `${x + (i % 2 ? 7 : -7)},${y1 + (h * (i + 0.5)) / 7}`).join(' ');
  return (
    <g>
      <polyline points={`${x},${y1} ${pts} ${x},${y2}`} fill="none" stroke="#fbbf24" strokeWidth={2.5} />
      {label && (
        <Txt x={x + 14} y={(y1 + y2) / 2 - 2} color="#fbbf24" size={12} bold>
          {label}
        </Txt>
      )}
      {sub && (
        <Txt x={x + 14} y={(y1 + y2) / 2 + 14}>
          {sub}
        </Txt>
      )}
    </g>
  );
};

/** Vertical capacitor (plates horizontal) centred on (x, y); `charge` in −1..1 draws ± signs. */
const CapV: React.FC<{ x: number; y: number; charge: number; ac?: boolean; label?: string; sub?: string; color?: string; w?: number }> = ({ x, y, charge, ac, label, sub, color = PINK, w = 44 }) => {
  const n = Math.round(Math.min(1, Math.abs(charge)) * 5);
  const top = charge >= 0 ? PLUS : MINUS;
  const bot = charge >= 0 ? MINUS : PLUS;
  return (
    <g>
      <line x1={x - w / 2} y1={y - 7} x2={x + w / 2} y2={y - 7} stroke={color} strokeWidth={4} />
      <line x1={x - w / 2} y1={y + 7} x2={x + w / 2} y2={y + 7} stroke={color} strokeWidth={4} />
      <g className={ac ? 'cap-swap' : undefined}>
        {Array.from({ length: n }, (_, i) => {
          const px = x - w / 2 + ((i + 0.5) * w) / n;
          return (
            <g key={i}>
              <text x={px} y={y - 12} textAnchor="middle" fontSize={11} fontWeight={700} fill={top}>
                {charge >= 0 ? '+' : '−'}
              </text>
              <text x={px} y={y + 22} textAnchor="middle" fontSize={11} fontWeight={700} fill={bot}>
                {charge >= 0 ? '−' : '+'}
              </text>
            </g>
          );
        })}
      </g>
      {label && (
        <Txt x={x + w / 2 + 10} y={y - 2} color={color} size={12} bold>
          {label}
        </Txt>
      )}
      {sub && (
        <Txt x={x + w / 2 + 10} y={y + 14}>
          {sub}
        </Txt>
      )}
    </g>
  );
};

/** Horizontal capacitor (plates vertical) centred on (x, y). */
const CapH: React.FC<{ x: number; y: number; label?: string; sub?: string; color?: string }> = ({ x, y, label, sub, color = PINK }) => (
  <g>
    <line x1={x - 7} y1={y - 20} x2={x - 7} y2={y + 20} stroke={color} strokeWidth={4} />
    <line x1={x + 7} y1={y - 20} x2={x + 7} y2={y + 20} stroke={color} strokeWidth={4} />
    {label && (
      <Txt x={x} y={y - 28} anchor="middle" color={color} size={12} bold>
        {label}
      </Txt>
    )}
    {sub && (
      <Txt x={x} y={y + 36} anchor="middle">
        {sub}
      </Txt>
    )}
  </g>
);

const Lamp: React.FC<{ x: number; y: number; level: number }> = ({ x, y, level }) => (
  <g>
    <circle cx={x} cy={y} r={16} fill="#fde047" opacity={0.08 + 0.8 * Math.min(1, level)} />
    <circle cx={x} cy={y} r={16} fill="none" stroke="#e2e8f0" strokeWidth={2} />
    <path d={`M${x - 11},${y - 11} L${x + 11},${y + 11} M${x + 11},${y - 11} L${x - 11},${y + 11}`} stroke="#e2e8f0" strokeWidth={1.5} />
  </g>
);

const Box: React.FC<{ x: number; y: number; w: number; h: number; title: string; sub?: string; color?: string }> = ({ x, y, w, h, title, sub, color = PINK }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={8} fill="#0f172a" stroke={color} strokeWidth={2} />
    <Txt x={x + w / 2} y={y + h / 2 - (sub ? 4 : -4)} anchor="middle" color={color} size={12} bold>
      {title}
    </Txt>
    {sub && (
      <Txt x={x + w / 2} y={y + h / 2 + 13} anchor="middle" size={10}>
        {sub}
      </Txt>
    )}
  </g>
);

// ---------------------------------------------------------------- scenes
const PlateScene: React.FC<Props> = ({ params, sim, lang }) => {
  const s = plateState(params);
  const ref = Math.max(1e-15, plateState({ ...params, epsR: 1, connected: true }).q);
  const n = Math.max(0, Math.min(12, Math.round((s.q / ref) * 3)));
  const xL = 200;
  const xR = 420;
  const yT = 80;
  const yB = 220;
  const fieldLines = Math.max(1, Math.min(9, Math.round(2 + 2 * Math.log10(1 + s.e / 2e4))));
  const showDiel = params.epsR > 1.05;
  const isCapTopo = params.topology === 'capacitance';
  return (
    <g>
      {showDiel && <rect x={xL} y={yT + 6} width={xR - xL} height={yB - yT - 12} fill={PINK} opacity={0.12 + 0.18 * Math.min(1, Math.log10(params.epsR) / 2)} />}
      {showDiel && (
        <Txt x={xR - 6} y={yB - 14} anchor="end" color={PINK} size={11}>
          {`εr = ${+params.epsR.toPrecision(3)}`}
        </Txt>
      )}
      {/* field lines */}
      {Array.from({ length: fieldLines }, (_, i) => {
        const x = xL + ((i + 0.5) * (xR - xL)) / fieldLines;
        return (
          <g key={i} opacity={params.topology === 'principle' && s.q > 0 ? 0.7 : 0.25}>
            <line x1={x} y1={yT + 10} x2={x} y2={yB - 14} stroke="#facc15" strokeWidth={1.2} strokeDasharray="4 4" />
            <polygon points={`${x - 4},${yB - 16} ${x + 4},${yB - 16} ${x},${yB - 8}`} fill="#facc15" />
          </g>
        );
      })}
      <rect x={xL} y={yT - 6} width={xR - xL} height={8} fill="#94a3b8" />
      <rect x={xL} y={yB - 2} width={xR - xL} height={8} fill="#94a3b8" />
      {Array.from({ length: n }, (_, i) => {
        const x = xL + ((i + 0.5) * (xR - xL)) / n;
        return (
          <g key={i}>
            <text x={x} y={yT - 12} textAnchor="middle" fontSize={13} fontWeight={700} fill={PLUS}>
              +
            </text>
            <text x={x} y={yB + 22} textAnchor="middle" fontSize={13} fontWeight={700} fill={MINUS}>
              −
            </text>
          </g>
        );
      })}
      {/* circuit */}
      {params.connected || isCapTopo ? (
        <>
          <Wire d={`M60,${yT - 2} L${xL},${yT - 2}`} />
          <Wire d={`M60,${yB + 2} L${xL},${yB + 2}`} />
          <Battery x={60} y1={yT - 2} y2={yB + 2} label={isCapTopo ? '1 V' : `${params.supplyV} V`} />
          {!isCapTopo && <Flow d={`M60,${yT - 2} L${xL},${yT - 2}`} flow={sim.flow} />}
        </>
      ) : (
        <>
          <Wire d={`M60,${yT - 2} L120,${yT - 2} M150,${yT - 14} L${xL},${yT - 2}`} />
          <Wire d={`M60,${yB + 2} L${xL},${yB + 2}`} />
          <line x1={120} y1={yT - 2} x2={148} y2={yT - 22} stroke="#e2e8f0" strokeWidth={2.5} />
          <Battery x={60} y1={yT - 2} y2={yB + 2} label={`${params.supplyV} V`} />
          <Txt x={135} y={yT - 28} anchor="middle" color="#94a3b8" size={10}>
            {tr(lang, 'ouvert', 'مفتوح', 'open')}
          </Txt>
        </>
      )}
      {/* readouts */}
      <Txt x={xR + 18} y={yT + 8} color={PINK} size={13} bold>
        {`C = ${sim.labels.C}`}
      </Txt>
      {isCapTopo ? (
        <>
          <Txt x={xR + 18} y={yT + 30}>{`A = ${sim.labels.A}`}</Txt>
          <Txt x={xR + 18} y={yT + 48}>{`d = ${sim.labels.d}`}</Txt>
          <Txt x={xR + 18} y={yT + 66}>{sim.labels.er}</Txt>
          <Txt x={xR + 18} y={yT + 84}>{sim.labels.N}</Txt>
          {params.layers > 1.5 && (
            <g>
              {Array.from({ length: 5 }, (_, i) => (
                <rect key={i} x={xR + 22 + i * 3} y={yB - 40 + i * 6} width={60} height={3} fill={i % 2 ? '#94a3b8' : '#cbd5e1'} />
              ))}
              <Txt x={xR + 100} y={yB - 22} color="#94a3b8" size={10}>
                {`× ${Math.round(params.layers)}`}
              </Txt>
            </g>
          )}
        </>
      ) : (
        <>
          <Txt x={xR + 18} y={yT + 30}>{`Q = ${sim.labels.Q}`}</Txt>
          <Txt x={xR + 18} y={yT + 48}>{`U = ${sim.labels.U}`}</Txt>
          <Txt x={xR + 18} y={yT + 66} color="#facc15">{`E = ${sim.labels.E}`}</Txt>
        </>
      )}
      <Txt x={(xL + xR) / 2} y={yB + 48} anchor="middle" color="#94a3b8" size={10}>
        {tr(lang, 'isolant : aucun électron ne le traverse', 'العازل: لا يعبره أيّ إلكترون', 'insulator: no electron crosses it')}
      </Txt>
    </g>
  );
};

/** Source → (R or lamp) → C loop, used by most chapters. */
const LoopScene: React.FC<Props & { source: 'dc' | 'sine' | 'triangle' | 'square'; lamp?: boolean; noR?: boolean; extra?: React.ReactNode; outLabel?: string }> = ({ sim, source, lamp, noR, extra, outLabel }) => {
  const top = 60;
  const bot = 240;
  const xs = 70;
  const xc = 380;
  const loop = `M${xs},${top} L${xc},${top} L${xc},${(top + bot) / 2 - 10} M${xc},${(top + bot) / 2 + 10} L${xc},${bot} L${xs},${bot}`;
  return (
    <g>
      {source === 'dc' ? <Battery x={xs} y1={top} y2={bot} label={sim.labels.src} /> : <Generator x={xs} y1={top} y2={bot} wave={source} label={sim.labels.src} />}
      {noR ? (
        <Wire d={`M${xs},${top} L${xc},${top}`} />
      ) : lamp ? (
        <>
          <Wire d={`M${xs},${top} L${200},${top} M${232},${top} L${xc},${top}`} />
          <Lamp x={216} y={top} level={sim.flow} />
          <Txt x={216} y={top + 34} anchor="middle">
            {sim.labels.R}
          </Txt>
        </>
      ) : (
        <>
          <Wire d={`M${xs},${top} L${170},${top} M${260},${top} L${xc},${top}`} />
          <ResH x1={170} x2={260} y={top} label="R" sub={sim.labels.R} />
        </>
      )}
      <Wire d={`M${xc},${top} L${xc},${(top + bot) / 2 - 7}`} />
      <Wire d={`M${xc},${(top + bot) / 2 + 7} L${xc},${bot} L${xs},${bot}`} />
      <Flow d={loop} flow={sim.flow} ac={sim.ac} />
      <CapV x={xc} y={(top + bot) / 2} charge={sim.charge} ac={sim.ac} label="C" sub={sim.labels.C} />
      {outLabel && (
        <g>
          <Wire d={`M${xc},${top} L${470},${top} M${xc},${bot} L${470},${bot}`} />
          <circle cx={470} cy={top} r={4} fill="#e2e8f0" />
          <circle cx={470} cy={bot} r={4} fill="#e2e8f0" />
          <Txt x={482} y={(top + bot) / 2 + 4} color={PINK} size={12} bold>
            {outLabel}
          </Txt>
        </g>
      )}
      {sim.labels.I && (
        <Txt x={(xs + xc) / 2} y={top - 16} anchor="middle" color="#fbbf24">
          {`i = ${sim.labels.I}`}
        </Txt>
      )}
      {extra}
    </g>
  );
};

/** DC offset + signal through a coupling capacitor into R. */
const CouplingScene: React.FC<Props> = ({ sim, lang }) => {
  const top = 70;
  const bot = 230;
  return (
    <g>
      <Battery x={70} y1={150} y2={bot} />
      <Generator x={70} y1={top} y2={150} wave="sine" />
      <Txt x={104} y={100} color="#94a3b8" size={10}>
        {sim.labels.src}
      </Txt>
      <Wire d={`M70,${top} L${243},${top} M${257},${top} L380,${top}`} />
      <CapH x={250} y={top} label="C" sub={sim.labels.C} />
      <Wire d={`M380,${top} L380,${110} M380,${190} L380,${bot} L70,${bot}`} />
      <ResV x={380} y1={110} y2={190} label="R" sub={sim.labels.R} />
      <Flow d={`M260,${top} L380,${top} L380,${bot} L70,${bot}`} flow={sim.flow} ac />
      <Wire d={`M380,${top} L480,${top} M380,${bot} L480,${bot}`} />
      <circle cx={480} cy={top} r={4} fill="#e2e8f0" />
      <circle cx={480} cy={bot} r={4} fill="#e2e8f0" />
      <Txt x={488} y={154} color={PINK} size={12} bold>
        u_s
      </Txt>
      <Txt x={300} y={262} anchor="middle" color="#94a3b8" size={10}>
        {tr(lang, 'la composante continue reste bloquée par C', 'تبقى المركّبة المستمرّة محجوبة بـ C', 'the DC component stays blocked by C')}
      </Txt>
    </g>
  );
};

const CombScene: React.FC<Props> = ({ params, sim }) => {
  const top = 60;
  const bot = 240;
  const caps = [
    { l: 'C₁', v: sim.labels.C1, u: sim.labels.U1 },
    { l: 'C₂', v: sim.labels.C2, u: sim.labels.U2 },
    { l: 'C₃', v: sim.labels.C3, u: sim.labels.U3 },
  ];
  const over = (u: string) => parseFloat(u) > params.ratedV && !u.includes('m');
  return (
    <g>
      <Battery x={60} y1={top} y2={bot} label={sim.labels.U} />
      {params.combo === 'series' && (
        <>
          <Wire d={`M60,${top} L${143},${top} M${157},${top} L${263},${top} M${277},${top} L${383},${top} M${397},${top} L470,${top} L470,${bot} L60,${bot}`} />
          {caps.map((c, i) => (
            <CapH key={i} x={150 + i * 120} y={top} label={c.l} sub={`${c.v} · ${c.u}`} color={over(c.u) ? '#f43f5e' : PINK} />
          ))}
        </>
      )}
      {params.combo === 'parallel' && (
        <>
          <Wire d={`M60,${top} L460,${top} M60,${bot} L460,${bot}`} />
          {caps.map((c, i) => {
            const x = 180 + i * 140;
            return (
              <g key={i}>
                <Wire d={`M${x},${top} L${x},${143} M${x},${157} L${x},${bot}`} />
                <CapV x={x} y={150} charge={0.4 + 0.2 * i} label={c.l} sub={c.v} w={36} />
              </g>
            );
          })}
        </>
      )}
      {params.combo === 'mixed' && (
        <>
          <Wire d={`M60,${top} L${173},${top} M${187},${top} L460,${top} M60,${bot} L460,${bot}`} />
          <CapH x={180} y={top} label={caps[0].l} sub={`${caps[0].v} · ${caps[0].u}`} color={over(caps[0].u) ? '#f43f5e' : PINK} />
          {[1, 2].map((i) => {
            const x = 300 + (i - 1) * 130;
            return (
              <g key={i}>
                <Wire d={`M${x},${top} L${x},${143} M${x},${157} L${x},${bot}`} />
                <CapV x={x} y={150} charge={0.5} label={caps[i].l} sub={`${caps[i].v} · ${caps[i].u}`} w={36} />
              </g>
            );
          })}
        </>
      )}
      <Flow d={`M60,${top} L200,${top}`} flow={0.3} />
      <Txt x={280} y={282} anchor="middle" color={PINK} size={13} bold>
        {`C_eq = ${sim.labels.Ceq}`}
      </Txt>
    </g>
  );
};

const RealScene: React.FC<Props> = ({ sim, lang }) => {
  const y = 120;
  return (
    <g>
      <rect x={40} y={36} width={480} height={170} rx={14} fill="none" stroke="#64748b" strokeDasharray="6 6" />
      <Txt x={52} y={28} color="#94a3b8" size={10}>
        {tr(lang, 'modèle équivalent d’un condensateur réel', 'النموذج المكافئ لمكثّف حقيقي', 'equivalent model of a real capacitor')}
      </Txt>
      <circle cx={20} cy={y} r={4} fill="#e2e8f0" />
      <Wire d={`M20,${y} L80,${y} M150,${y} L190,${y}`} />
      <ResH x1={80} x2={150} y={y} label="ESR" sub={sim.labels.ESR} />
      {/* ESL coil */}
      <path d={`M190,${y} ${Array.from({ length: 4 }, () => 'a9,9 0 0 1 18,0').join(' ')}`} fill="none" stroke="#a78bfa" strokeWidth={2.5} />
      <Txt x={226} y={y - 16} anchor="middle" color="#a78bfa" size={12} bold>
        ESL
      </Txt>
      <Txt x={226} y={y + 26} anchor="middle">
        {sim.labels.ESL}
      </Txt>
      <Wire d={`M262,${y} L320,${y} M320,${y - 40} L320,${y + 40} M320,${y - 40} L420,${y - 40} M320,${y + 40} L420,${y + 40} M420,${y - 40} L420,${y + 40} M420,${y} L540,${y}`} />
      {/* C on upper branch (horizontal symbol), leakage R on lower branch */}
      <rect x={352} y={y - 52} width={36} height={24} fill="#0f172a" />
      <line x1={363} y1={y - 56} x2={363} y2={y - 24} stroke={PINK} strokeWidth={4} />
      <line x1={377} y1={y - 56} x2={377} y2={y - 24} stroke={PINK} strokeWidth={4} />
      <Txt x={370} y={y - 62} anchor="middle" color={PINK} size={12} bold>
        {`C = ${sim.labels.C}`}
      </Txt>
      <rect x={340} y={y + 30} width={60} height={20} fill="#0f172a" />
      <ResH x1={340} x2={400} y={y + 40} />
      <Txt x={370} y={y + 68} anchor="middle" color="#94a3b8">
        {`R_f = ${sim.labels.Rf}`}
      </Txt>
      <circle cx={540} cy={y} r={4} fill="#e2e8f0" />
      <Flow d={`M20,${y} L190,${y}`} flow={sim.flow} ac />
      <Txt x={280} y={240} anchor="middle" color={PINK} size={13} bold>
        {`f₀ = ${sim.labels.f0}`}
      </Txt>
      <Txt x={280} y={262} anchor="middle" color="#94a3b8" size={10}>
        {tr(lang, 'ESR : pertes et échauffement · ESL : connexions · R_f : fuite à travers l’isolant', 'ESR: الضياع والتسخين · ESL: الوصلات · R_f: التسرّب عبر العازل', 'ESR: losses and heating · ESL: leads · R_l: leakage through the insulator')}
      </Txt>
    </g>
  );
};

const BridgeDiode: React.FC<{ ax: number; ay: number; kx: number; ky: number }> = ({ ax, ay, kx, ky }) => {
  const len = Math.hypot(kx - ax, ky - ay);
  const ux = (kx - ax) / len;
  const uy = (ky - ay) / len;
  const nx = -uy;
  const ny = ux;
  const mx = (ax + kx) / 2;
  const my = (ay + ky) / 2;
  const s = 7;
  return (
    <g>
      <polygon
        points={`${mx - s * ux + s * nx},${my - s * uy + s * ny} ${mx - s * ux - s * nx},${my - s * uy - s * ny} ${mx + s * ux},${my + s * uy}`}
        fill="#34d399"
      />
      <line x1={mx + s * ux + 8 * nx} y1={my + s * uy + 8 * ny} x2={mx + s * ux - 8 * nx} y2={my + s * uy - 8 * ny} stroke="#34d399" strokeWidth={2} />
    </g>
  );
};

const SmoothingScene: React.FC<Props> = ({ sim, lang }) => {
  const top = 70;
  const bot = 230;
  const bx = 200;
  const by = 150;
  const cx = 340;
  const lx = 470;
  const rail = top - 30;
  const gnd = bot + 20;
  // Nœuds du pont : alternatif à gauche (L) et à droite (R), + en haut (T), − en bas (B)
  const L = [bx - 60, by];
  const R = [bx + 60, by];
  const T = [bx, by - 60];
  const B = [bx, by + 60];
  return (
    <g>
      <Generator x={50} y1={top} y2={bot} wave="sine" />
      <Txt x={20} y={top - 14} color="#94a3b8" size={10}>
        {sim.labels.src}
      </Txt>
      <polygon points={`${T[0]},${T[1]} ${R[0]},${R[1]} ${B[0]},${B[1]} ${L[0]},${L[1]}`} fill="none" stroke="#64748b" strokeWidth={2} />
      <BridgeDiode ax={L[0]} ay={L[1]} kx={T[0]} ky={T[1]} />
      <BridgeDiode ax={R[0]} ay={R[1]} kx={T[0]} ky={T[1]} />
      <BridgeDiode ax={B[0]} ay={B[1]} kx={L[0]} ky={L[1]} />
      <BridgeDiode ax={B[0]} ay={B[1]} kx={R[0]} ky={R[1]} />
      {/* alternatif : haut du générateur → L ; bas du générateur → R (pont par-dessus le fil −) */}
      <Wire d={`M50,${top} L${L[0]},${top} L${L[0]},${L[1]} M50,${bot} L${bx - 8},${bot} A8,8 0 0 1 ${bx + 8},${bot} L${R[0] + 30},${bot} L${R[0] + 30},${R[1]} L${R[0]},${R[1]}`} />
      {/* continu : T → rail +, B → masse */}
      <Wire d={`M${T[0]},${T[1]} L${T[0]},${rail} L${cx},${rail} L${cx},${by - 7} M${B[0]},${B[1]} L${B[0]},${gnd} L${cx},${gnd} L${cx},${by + 7}`} />
      <Txt x={T[0] + 8} y={T[1] - 6} color="#fca5a5" size={11} bold>
        +
      </Txt>
      <Txt x={B[0] + 8} y={B[1] + 14} color="#93c5fd" size={11} bold>
        −
      </Txt>
      <CapV x={cx} y={by} charge={sim.charge} label="C" sub={sim.labels.C} />
      <Wire d={`M${cx},${rail} L${lx},${rail} L${lx},${by - 30} M${lx},${by + 30} L${lx},${gnd} L${cx},${gnd}`} />
      <Box x={lx - 30} y={by - 30} w={60} h={60} title={tr(lang, 'Charge', 'الحمل', 'Load')} sub={sim.labels.I} />
      <Flow d={`M${T[0]},${rail} L${cx},${rail} L${lx},${rail} L${lx},${by - 30}`} flow={sim.flow} />
      <Txt x={(cx + lx) / 2} y={rail - 10} anchor="middle" color={PINK} size={12} bold>
        {`⟨u⟩ = ${sim.labels.U}`}
      </Txt>
    </g>
  );
};

// ---------------------------------------------------------------- main
export const CapacitorSchematic: React.FC<Props> = (props) => {
  const { params, sim, lang } = props;
  let scene: React.ReactNode;
  let caption = '';
  switch (params.topology) {
    case 'principle':
      scene = <PlateScene {...props} />;
      caption = tr(lang, 'Deux armatures conductrices séparées par un isolant : Q = C·U', 'لبوسان ناقلان يفصلهما عازل: Q = C·U', 'Two conducting plates separated by an insulator: Q = C·U');
      break;
    case 'capacitance':
      scene = <PlateScene {...props} />;
      caption = tr(lang, 'C = N·ε0·εr·A / d', 'C = N·ε0·εr·A / d', 'C = N·ε0·εr·A / d');
      break;
    case 'didt':
      scene = <LoopScene {...props} source={params.wave} noR />;
      caption = tr(lang, 'Générateur idéal branché directement sur C : i = C·du/dt', 'مولّد مثالي موصول مباشرة بـ C: i = C·du/dt', 'Ideal generator connected straight to C: i = C·du/dt');
      break;
    case 'energy':
      scene = <LoopScene {...props} source="dc" />;
      caption = tr(lang, 'Charge à travers une résistance', 'الشحن عبر مقاومة', 'Charging through a resistor');
      break;
    case 'combination':
      scene = <CombScene {...props} />;
      caption =
        params.combo === 'parallel'
          ? tr(lang, 'En parallèle : même tension, les capacités s’ajoutent', 'على التوازي: نفس الجهد وتُجمع السعات', 'In parallel: same voltage, capacitances add')
          : params.combo === 'series'
          ? tr(lang, 'En série : même charge, les tensions s’ajoutent', 'على التوالي: نفس الشحنة وتُجمع الجهود', 'In series: same charge, voltages add')
          : tr(lang, 'Montage mixte : C₁ en série avec C₂ ∥ C₃', 'تركيب مختلط: C₁ على التوالي مع C₂ ∥ C₃', 'Mixed: C₁ in series with C₂ ∥ C₃');
      break;
    case 'dc-ac':
      scene = params.sourceMode === 'mixed' ? <CouplingScene {...props} /> : <LoopScene {...props} source={params.sourceMode === 'dc' ? 'dc' : 'sine'} lamp />;
      caption =
        params.sourceMode === 'dc'
          ? tr(lang, 'Continu : la lampe s’allume un instant puis s’éteint', 'مستمر: يضيء المصباح لحظة ثم ينطفئ', 'DC: the lamp flashes then goes out')
          : params.sourceMode === 'ac'
          ? tr(lang, 'Alternatif : la lampe reste allumée', 'متناوب: يبقى المصباح مضاءً', 'AC: the lamp stays lit')
          : tr(lang, 'Condensateur de liaison entre deux étages', 'مكثّف الربط بين طابقين', 'Coupling capacitor between two stages');
      break;
    case 'reactance':
      scene = <LoopScene {...props} source="sine" noR />;
      caption = tr(lang, 'Condensateur seul sur une source sinusoïdale : I = U / X_C', 'مكثّف وحده على منبع جيبي: I = U / X_C', 'Capacitor alone on a sine source: I = U / X_C');
      break;
    case 'rc':
      scene = <LoopScene {...props} source={params.rcMode === 'square' ? 'square' : 'dc'} outLabel="u_C" />;
      caption = tr(lang, 'Circuit RC série', 'دارة RC تسلسلية', 'Series RC circuit');
      break;
    case 'real':
      scene = <RealScene {...props} />;
      caption = tr(lang, 'Condensateur réel : ESR + ESL + (C ∥ R_fuite)', 'مكثّف حقيقي: ESR + ESL + (C ∥ R_تسرّب)', 'Real capacitor: ESR + ESL + (C ∥ R_leak)');
      break;
    case 'application':
    default:
      if (params.app === 'smoothing') {
        scene = <SmoothingScene {...props} />;
        caption = tr(lang, 'Pont de diodes + condensateur réservoir', 'جسر دايودات + مكثّف خزّان', 'Diode bridge + reservoir capacitor');
      } else if (params.app === 'timer') {
        scene = <LoopScene {...props} source="dc" extra={<Box x={440} y={110} w={80} h={80} title="555" sub={`T = ${sim.labels.T}`} />} />;
        caption = tr(lang, 'Temporisation : le 555 compare u_C à 2/3 de l’alimentation', 'التأجيل: يقارن 555 الجهد u_C بثلثي التغذية', 'Delay: the 555 compares u_C with 2/3 of the supply');
      } else {
        scene = <LoopScene {...props} source="sine" outLabel="u_s" />;
        caption = tr(lang, `Filtre passe-bas RC · f_c = ${sim.labels.fc}`, `مرشّح RC ممرّر منخفض · f_c = ${sim.labels.fc}`, `RC low-pass filter · f_c = ${sim.labels.fc}`);
      }
  }
  return (
    <div className="lab-diagram-stage rounded-xl border border-slate-800 bg-slate-950 p-3">
      <svg viewBox="0 0 560 300" className="w-full" direction="ltr" role="img" aria-label={caption}>
        {scene}
      </svg>
      <div className="text-center text-[11px] text-slate-400 mt-1">{caption}</div>
    </div>
  );
};
