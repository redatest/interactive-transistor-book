import React from 'react';
import { Lang, tr } from '../types';
import { InductorSimParams, InductorSimReadout } from '../utils/inductorPhysics';

interface Props {
  params: InductorSimParams;
  sim: InductorSimReadout;
  lang: Lang;
}

const WIRE = '#cbd5e1';
const COIL = '#a78bfa';
const HOT = '#f43f5e';

// ---------------------------------------------------------------- primitives
const coilPathH = (x1: number, y: number, x2: number, n = 5) => {
  const r = (x2 - x1) / (2 * n);
  let d = `M${x1},${y}`;
  for (let i = 0; i < n; i++) d += ` a${r},${r} 0 0 1 ${2 * r},0`;
  return d;
};
const coilPathV = (x: number, y1: number, y2: number, n = 5, side: 1 | -1 = 1) => {
  const r = (y2 - y1) / (2 * n);
  let d = `M${x},${y1}`;
  for (let i = 0; i < n; i++) d += ` a${r},${r} 0 0 ${side === 1 ? 1 : 0} 0,${2 * r}`;
  return d;
};

const CoilH: React.FC<{ x1: number; x2: number; y: number; n?: number; hot?: boolean; label?: string; sub?: string }> = ({ x1, x2, y, n = 5, hot, label, sub }) => (
  <g>
    <path d={coilPathH(x1, y, x2, n)} fill="none" stroke={hot ? HOT : COIL} strokeWidth={3} className={hot ? 'ind-glow' : undefined} />
    {label && (
      <text x={(x1 + x2) / 2} y={y - 22} textAnchor="middle" fontSize="13" fontWeight="700" fill={COIL}>
        {label}
      </text>
    )}
    {sub && (
      <text x={(x1 + x2) / 2} y={y + 22} textAnchor="middle" fontSize="11" fill="#e2e8f0" className="font-mono-num">
        {sub}
      </text>
    )}
  </g>
);

const CoilV: React.FC<{ x: number; y1: number; y2: number; n?: number; hot?: boolean; label?: string; sub?: string; side?: 1 | -1 }> = ({ x, y1, y2, n = 5, hot, label, sub, side = 1 }) => (
  <g>
    <path d={coilPathV(x, y1, y2, n, side)} fill="none" stroke={hot ? HOT : COIL} strokeWidth={3} className={hot ? 'ind-glow' : undefined} />
    {label && (
      <text x={x + side * 26} y={(y1 + y2) / 2 - 4} textAnchor={side === 1 ? 'start' : 'end'} fontSize="13" fontWeight="700" fill={COIL}>
        {label}
      </text>
    )}
    {sub && (
      <text x={x + side * 26} y={(y1 + y2) / 2 + 12} textAnchor={side === 1 ? 'start' : 'end'} fontSize="11" fill="#e2e8f0" className="font-mono-num">
        {sub}
      </text>
    )}
  </g>
);

const ResH: React.FC<{ x1: number; x2: number; y: number; label?: string; sub?: string; hot?: boolean }> = ({ x1, x2, y, label, sub, hot }) => {
  const w = x2 - x1;
  const pts = Array.from({ length: 7 }, (_, i) => `${x1 + (w * (i + 0.5)) / 7},${y + (i % 2 ? 7 : -7)}`).join(' ');
  return (
    <g>
      <polyline points={`${x1},${y} ${pts} ${x2},${y}`} fill="none" stroke={hot ? HOT : '#fbbf24'} strokeWidth={2.5} />
      {label && (
        <text x={(x1 + x2) / 2} y={y - 14} textAnchor="middle" fontSize="12" fontWeight="700" fill="#fbbf24">
          {label}
        </text>
      )}
      {sub && (
        <text x={(x1 + x2) / 2} y={y + 22} textAnchor="middle" fontSize="11" fill="#e2e8f0" className="font-mono-num">
          {sub}
        </text>
      )}
    </g>
  );
};

const ResV: React.FC<{ x: number; y1: number; y2: number; label?: string; sub?: string; hot?: boolean }> = ({ x, y1, y2, label, sub, hot }) => {
  const h = y2 - y1;
  const pts = Array.from({ length: 7 }, (_, i) => `${x + (i % 2 ? 7 : -7)},${y1 + (h * (i + 0.5)) / 7}`).join(' ');
  return (
    <g>
      <polyline points={`${x},${y1} ${pts} ${x},${y2}`} fill="none" stroke={hot ? HOT : '#fbbf24'} strokeWidth={2.5} className={hot ? 'ind-glow' : undefined} />
      {label && (
        <text x={x + 14} y={(y1 + y2) / 2 - 4} fontSize="12" fontWeight="700" fill="#fbbf24">
          {label}
        </text>
      )}
      {sub && (
        <text x={x + 14} y={(y1 + y2) / 2 + 12} fontSize="11" fill="#e2e8f0" className="font-mono-num">
          {sub}
        </text>
      )}
    </g>
  );
};

const Battery: React.FC<{ x: number; y1: number; y2: number; label?: string }> = ({ x, y1, y2, label }) => {
  const m = (y1 + y2) / 2;
  return (
    <g>
      <line x1={x} y1={y1} x2={x} y2={m - 6} stroke={WIRE} strokeWidth={2} />
      <line x1={x} y1={m + 6} x2={x} y2={y2} stroke={WIRE} strokeWidth={2} />
      <line x1={x - 16} y1={m - 6} x2={x + 16} y2={m - 6} stroke="#e2e8f0" strokeWidth={3} />
      <line x1={x - 9} y1={m + 6} x2={x + 9} y2={m + 6} stroke="#e2e8f0" strokeWidth={5} />
      <text x={x - 22} y={m - 10} textAnchor="end" fontSize="12" fill="#f87171" fontWeight="700">
        +
      </text>
      {label && (
        <text x={x - 22} y={m + 12} textAnchor="end" fontSize="12" fill="#e2e8f0" className="font-mono-num">
          {label}
        </text>
      )}
    </g>
  );
};

const AcSource: React.FC<{ x: number; y1: number; y2: number; label?: string }> = ({ x, y1, y2, label }) => {
  const m = (y1 + y2) / 2;
  return (
    <g>
      <line x1={x} y1={y1} x2={x} y2={m - 20} stroke={WIRE} strokeWidth={2} />
      <line x1={x} y1={m + 20} x2={x} y2={y2} stroke={WIRE} strokeWidth={2} />
      <circle cx={x} cy={m} r={20} fill="#0f172a" stroke="#38bdf8" strokeWidth={2.5} />
      <path d={`M${x - 11},${m} q5.5,-11 11,0 t11,0`} fill="none" stroke="#38bdf8" strokeWidth={2} />
      {label && (
        <text x={x - 28} y={m + 4} textAnchor="end" fontSize="12" fill="#e2e8f0" className="font-mono-num">
          {label}
        </text>
      )}
    </g>
  );
};

const CapV: React.FC<{ x: number; y1: number; y2: number; label?: string; sub?: string }> = ({ x, y1, y2, label, sub }) => {
  const m = (y1 + y2) / 2;
  return (
    <g>
      <line x1={x} y1={y1} x2={x} y2={m - 5} stroke={WIRE} strokeWidth={2} />
      <line x1={x} y1={m + 5} x2={x} y2={y2} stroke={WIRE} strokeWidth={2} />
      <line x1={x - 16} y1={m - 5} x2={x + 16} y2={m - 5} stroke="#38bdf8" strokeWidth={3} />
      <line x1={x - 16} y1={m + 5} x2={x + 16} y2={m + 5} stroke="#38bdf8" strokeWidth={3} />
      {label && (
        <text x={x + 22} y={m - 2} fontSize="12" fontWeight="700" fill="#38bdf8">
          {label}
        </text>
      )}
      {sub && (
        <text x={x + 22} y={m + 13} fontSize="11" fill="#e2e8f0" className="font-mono-num">
          {sub}
        </text>
      )}
    </g>
  );
};

/** Diode pointing up (cathode at y1). */
const DiodeV: React.FC<{ x: number; y1: number; y2: number; label?: string; active?: boolean }> = ({ x, y1, y2, label, active }) => {
  const m = (y1 + y2) / 2;
  const c = active ? '#34d399' : '#64748b';
  return (
    <g>
      <line x1={x} y1={y1} x2={x} y2={m - 10} stroke={WIRE} strokeWidth={2} />
      <line x1={x} y1={m + 10} x2={x} y2={y2} stroke={WIRE} strokeWidth={2} />
      <polygon points={`${x - 11},${m + 10} ${x + 11},${m + 10} ${x},${m - 9}`} fill={c} />
      <line x1={x - 12} y1={m - 10} x2={x + 12} y2={m - 10} stroke={c} strokeWidth={3} />
      {label && (
        <text x={x - 16} y={m + 4} textAnchor="end" fontSize="11" fill={c} fontWeight="700">
          {label}
        </text>
      )}
    </g>
  );
};

const Switch: React.FC<{ x1: number; x2: number; y: number; closed: boolean; hot?: boolean; label?: string }> = ({ x1, x2, y, closed, hot, label }) => (
  <g>
    <circle cx={x1} cy={y} r={3.5} fill={WIRE} />
    <circle cx={x2} cy={y} r={3.5} fill={WIRE} />
    <line x1={x1} y1={y} x2={closed ? x2 : x2 - 6} y2={closed ? y : y - 18} stroke={hot ? HOT : '#e2e8f0'} strokeWidth={2.5} className={hot ? 'ind-glow' : undefined} />
    {hot && <text x={(x1 + x2) / 2} y={y - 22} textAnchor="middle" fontSize="16" fill={HOT}>⚡</text>}
    {label && (
      <text x={(x1 + x2) / 2} y={y + 20} textAnchor="middle" fontSize="11" fill="#94a3b8">
        {label}
      </text>
    )}
  </g>
);

const Wire: React.FC<{ d: string }> = ({ d }) => <path d={d} fill="none" stroke={WIRE} strokeWidth={2} />;

const Flow: React.FC<{ d: string; flow: number; reverse?: boolean; color?: string }> = ({ d, flow, reverse, color = '#fbbf24' }) =>
  flow > 0.01 ? (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={3}
      strokeDasharray="4 14"
      strokeLinecap="round"
      className={reverse ? 'ind-flow-rev' : 'ind-flow'}
      style={{ animationDuration: `${Math.max(0.35, 2.6 - 2.2 * flow).toFixed(2)}s`, opacity: 0.35 + 0.65 * flow }}
    />
  ) : null;

const Dot: React.FC<{ x: number; y: number }> = ({ x, y }) => <circle cx={x} cy={y} r={3.5} fill="#e2e8f0" />;

// ---------------------------------------------------------------- schematics
export const InductorSchematic: React.FC<Props> = ({ params: p, sim, lang }) => {
  const L = sim.labels;
  const flow = sim.flow;
  let body: React.ReactNode = null;
  let caption = '';

  switch (p.topology) {
    case 'solenoid': {
      const turns = Math.min(14, Math.max(4, Math.round(p.turns / 40)));
      const x1 = 170;
      const x2 = 410;
      const fieldOpacity = 0.25 + 0.75 * flow;
      body = (
        <g>
          {/* core */}
          {p.mur > 1 && <rect x={x1 - 20} y={118} width={x2 - x1 + 40} height={44} rx={6} fill="#57534e" opacity={0.85} />}
          {/* field lines */}
          {[0, 1, 2].map((k) => (
            <ellipse key={k} cx={290} cy={140} rx={150 + k * 30} ry={42 + k * 22} fill="none" stroke="#38bdf8" strokeWidth={1.4} strokeDasharray="6 5" opacity={fieldOpacity * (1 - k * 0.25)} className="ind-field" />
          ))}
          <line x1={x1 - 30} y1={140} x2={x2 + 40} y2={140} stroke="#38bdf8" strokeWidth={2} opacity={fieldOpacity} markerEnd="url(#ind-arrow)" />
          {/* helix */}
          {Array.from({ length: turns }, (_, i) => {
            const x = x1 + ((x2 - x1) * (i + 0.5)) / turns;
            return <ellipse key={i} cx={x} cy={140} rx={7} ry={30} fill="none" stroke={COIL} strokeWidth={3} />;
          })}
          <Wire d={`M${x1},170 L${x1},240 L120,240 M120,40 L${x2},40 L${x2},110`} />
          <Battery x={120} y1={40} y2={240} label={L.I} />
          <Flow d={`M120,40 L${x2},40 L${x2},110`} flow={flow} />
          <text x={290} y={96} textAnchor="middle" fontSize="13" fontWeight="700" fill={COIL}>
            {L.N} · L = {L.L}
          </text>
          <text x={x2 + 44} y={134} fontSize="13" fontWeight="700" fill="#38bdf8">
            B = {L.B}
          </text>
          {p.mur > 1 && (
            <text x={290} y={190} textAnchor="middle" fontSize="11" fill="#d6d3d1">
              {tr(lang, `Noyau µr = ${p.mur}`, `نواة µr = ${p.mur}`, `Core µr = ${p.mur}`)}
            </text>
          )}
        </g>
      );
      caption = tr(lang, 'Solénoïde : le courant crée un champ B le long de l’axe', 'الوشيعة: التيار يُنشئ حقلاً B على طول المحور', 'Solenoid: the current creates a field B along the axis');
      break;
    }
    case 'didt':
    case 'energy':
    case 'rl-transient': {
      const isEnergy = p.topology === 'energy';
      const isRl = p.topology === 'rl-transient';
      const closed = isRl ? p.rlPhase === 'rise' : p.topology === 'didt';
      body = (
        <g>
          <Battery x={80} y1={60} y2={240} label={isRl ? L.E : p.topology === 'didt' ? 'i(t)' : `${p.currentA.toFixed(1)} A`} />
          <Wire d="M80,60 L150,60 M200,60 L260,60 M360,60 L440,60 L440,100 M440,200 L440,240 L80,240" />
          <Switch x1={150} x2={200} y={60} closed={closed} hot={sim.hot === 'switch'} label={tr(lang, 'interrupteur', 'قاطع', 'switch')} />
          {isRl || isEnergy ? <ResH x1={260} x2={360} y={60} label="R" sub={L.R} /> : <Wire d="M260,60 L360,60" />}
          <CoilV x={440} y1={100} y2={200} hot={sim.hot === 'coil'} label="L" sub={L.L} />
          {isEnergy && (
            <>
              <Wire d="M440,80 L520,80 L520,110 M520,190 L520,220 L440,220" />
              <ResV x={520} y1={110} y2={190} label="R_d" sub={L.R} hot={!closed} />
              <Dot x={440} y={80} />
              <Dot x={440} y={220} />
              <Flow d="M440,200 L440,220 L520,220 L520,80 L440,80 L440,100" flow={flow} reverse />
            </>
          )}
          {isRl && !closed && (
            <>
              <Wire d="M110,60 L110,150 L110,240" />
              <text x={116} y={150} fontSize="10" fill="#94a3b8">{tr(lang, 'court-circuit', 'دارة قصيرة', 'short')}</text>
            </>
          )}
          {closed && <Flow d="M80,60 L150,60 L200,60 L360,60 L440,60 L440,240 L80,240" flow={flow} />}
          {isRl && !closed && <Flow d="M110,240 L440,240 L440,60 L110,60 Z" flow={flow} reverse />}
        </g>
      );
      caption = isEnergy
        ? tr(lang, 'Bobine chargée puis déchargée dans R_d à l’ouverture', 'وشيعة مشحونة ثم تفرَّغ في R_d عند الفتح', 'Coil charged, then released into R_d when opened')
        : isRl
        ? tr(lang, 'Circuit RL série : E, R, L', 'دارة RL على التوالي: E و R و L', 'Series RL circuit: E, R, L')
        : tr(lang, 'Source de courant en rampe dans une bobine', 'مصدر تيار متغيّر خطياً في وشيعة', 'Ramped current source into a coil');
      break;
    }
    case 'ac-reactance':
      body = (
        <g>
          <AcSource x={90} y1={60} y2={240} label={`${L.U} · ${L.f}`} />
          <Wire d="M90,60 L180,60 M280,60 L340,60 M460,60 L500,60 L500,240 L90,240" />
          <ResH x1={180} x2={280} y={60} label="R" sub={L.R} hot={sim.hot === 'load'} />
          <CoilH x1={340} x2={460} y={60} hot={sim.hot === 'coil'} label="L" sub={`${L.L} · X_L = ${L.XL}`} />
          <Flow d="M90,60 L500,60 L500,240 L90,240" flow={flow} />
        </g>
      );
      caption = tr(lang, 'Circuit R-L série en régime sinusoïdal', 'دارة R-L على التوالي في النظام الجيبي', 'Series R-L circuit in sinusoidal steady state');
      break;
    case 'combination': {
      const n = p.coilCount;
      const names = ['L₁', 'L₂', 'L₃'];
      const vals = [L.L1, L.L2, L.L3];
      if (p.combination === 'series') {
        const xs = n === 2 ? [180, 330] : [150, 270, 390];
        body = (
          <g>
            <AcSource x={70} y1={70} y2={230} label="u" />
            <Wire d={`M70,70 L${xs[0]},70 ${xs.map((x, i) => (i ? `M${xs[i - 1] + 90},70 L${x},70` : '')).join(' ')} M${xs[n - 1] + 90},70 L520,70 L520,230 L70,230`} />
            {xs.map((x, i) => (
              <CoilH key={i} x1={x} x2={x + 90} y={70} n={4} label={names[i]} sub={vals[i]} />
            ))}
            <Flow d="M70,70 L520,70 L520,230 L70,230" flow={0.5} />
            <text x={300} y={170} textAnchor="middle" fontSize="15" fontWeight="700" fill="#e9d5ff">
              L_eq = {L.Leq}
            </text>
          </g>
        );
      } else {
        const xs = n === 2 ? [250, 400] : [220, 330, 440];
        body = (
          <g>
            <AcSource x={80} y1={50} y2={250} label="u" />
            <Wire d={`M80,50 L${xs[n - 1]},50 M80,250 L${xs[n - 1]},250`} />
            {xs.map((x, i) => (
              <g key={i}>
                <Wire d={`M${x},50 L${x},90 M${x},210 L${x},250`} />
                <CoilV x={x} y1={90} y2={210} n={4} label={names[i]} sub={vals[i]} />
                <Dot x={x} y={50} />
                <Dot x={x} y={250} />
                <Flow d={`M${x},50 L${x},250`} flow={0.3 + 0.15 * (n - i)} />
              </g>
            ))}
            <text x={150} y={155} textAnchor="middle" fontSize="13" fontWeight="700" fill="#e9d5ff">
              L_eq = {L.Leq}
            </text>
          </g>
        );
      }
      caption = p.combination === 'series' ? tr(lang, 'Bobines en série (sans couplage)', 'وشائع على التوالي (دون اقتران)', 'Coils in series (no coupling)') : tr(lang, 'Bobines en parallèle (sans couplage)', 'وشائع على التوازي (دون اقتران)', 'Coils in parallel (no coupling)');
      break;
    }
    case 'transformer': {
      const coreOpacity = 0.25 + 0.75 * p.kCoupling;
      body = (
        <g>
          <AcSource x={70} y1={60} y2={240} label={L.U1} />
          <Wire d="M70,60 L230,60 L230,90 M230,210 L230,240 L70,240" />
          <rect x={262} y={70} width={8} height={160} fill="#78716c" opacity={coreOpacity} />
          <rect x={280} y={70} width={8} height={160} fill="#78716c" opacity={coreOpacity} />
          <CoilV x={230} y1={90} y2={210} n={6} side={-1} label="N₁" sub={L.N1.replace('N₁ = ', '')} />
          <CoilV x={320} y1={90} y2={210} n={6} side={1} />
          <text x={352} y={140} fontSize="13" fontWeight="700" fill={COIL}>N₂</text>
          <text x={352} y={156} fontSize="11" fill="#e2e8f0" className="font-mono-num">{L.N2.replace('N₂ = ', '')}</text>
          <circle cx={222} cy={96} r={3.5} fill="#e2e8f0" />
          <circle cx={328} cy={96} r={3.5} fill="#e2e8f0" />
          <Wire d="M320,90 L320,60 L470,60 L470,110 M470,190 L470,240 L320,240 L320,210" />
          <ResV x={470} y1={110} y2={190} label="R" sub={L.R} />
          <text x={275} y={52} textAnchor="middle" fontSize="12" fill="#d6d3d1" className="font-mono-num">{L.k}</text>
          <text x={500} y={60} fontSize="12" fontWeight="700" fill="#34d399" className="font-mono-num">U₂ = {L.U2}</text>
          <Flow d="M70,60 L230,60 L230,240 L70,240" flow={Math.min(1, flow + 0.2)} />
          <Flow d="M320,60 L470,60 L470,240 L320,240" flow={flow} color="#34d399" />
        </g>
      );
      caption = tr(lang, 'Deux enroulements couplés par un noyau commun', 'ملفّان مقترنان بنواة مشتركة', 'Two windings coupled by a common core');
      break;
    }
    case 'real-coil':
      body = (
        <g>
          <Wire d="M60,150 L160,150 L160,90 M160,210 L160,150 M160,90 L210,90 M300,90 L330,90 M450,90 L480,90 L480,150 L560,150 M160,210 L270,210 M370,210 L480,210 L480,150" />
          <ResH x1={210} x2={300} y={90} label="R_s" sub={L.R} />
          <CoilH x1={330} x2={450} y={90} hot={sim.hot === 'coil'} label="L" sub={L.L} />
          <line x1={270} y1={210} x2={315} y2={210} stroke={WIRE} strokeWidth={2} />
          <line x1={325} y1={210} x2={370} y2={210} stroke={WIRE} strokeWidth={2} />
          <line x1={315} y1={192} x2={315} y2={228} stroke="#38bdf8" strokeWidth={3} />
          <line x1={325} y1={192} x2={325} y2={228} stroke="#38bdf8" strokeWidth={3} />
          <text x={320} y={250} textAnchor="middle" fontSize="12" fontWeight="700" fill="#38bdf8">C_p = {L.C}</text>
          <Dot x={160} y={150} />
          <Dot x={480} y={150} />
          <text x={60} y={140} fontSize="11" fill="#94a3b8">A</text>
          <text x={548} y={140} fontSize="11" fill="#94a3b8">B</text>
          <rect x={140} y={50} width={360} height={220} rx={10} fill="none" stroke="#475569" strokeDasharray="5 5" />
          <text x={320} y={44} textAnchor="middle" fontSize="11" fill="#94a3b8">
            {tr(lang, 'Modèle d’une bobine réelle à', 'نموذج وشيعة حقيقية عند', 'Real-coil model at')} f = {L.f}
          </text>
          <Flow d="M60,150 L160,150 L160,90 L480,90 L480,150 L560,150" flow={0.5} />
        </g>
      );
      caption = tr(lang, 'Résistance du fil en série, capacité parasite en parallèle', 'مقاومة السلك على التوالي والسعة الطفيلية على التوازي', 'Wire resistance in series, parasitic capacitance in parallel');
      break;
    case 'buck':
      body = (
        <g>
          <Battery x={60} y1={60} y2={240} label={L.Vin} />
          <Wire d="M60,60 L130,60 M180,60 L240,60 L280,60 M400,60 L460,60 L460,110 M460,190 L460,240 L60,240 M240,60 L240,120 M240,180 L240,240 M460,60 L530,60 L530,110 M530,190 L530,240 L460,240" />
          <Switch x1={130} x2={180} y={60} closed label="MOSFET" />
          <DiodeV x={240} y1={120} y2={180} label="D" active />
          <CoilH x1={280} x2={400} y={60} hot={sim.hot === 'coil'} label="L" sub={L.L} />
          <CapV x={460} y1={110} y2={190} label="C" />
          <ResV x={530} y1={110} y2={190} label="R" />
          <Dot x={240} y={60} />
          <Dot x={460} y={60} />
          <text x={240} y={48} textAnchor="middle" fontSize="10" fill="#94a3b8">SW</text>
          <text x={500} y={50} fontSize="12" fontWeight="700" fill="#34d399" className="font-mono-num">{L.Vout}</text>
          <text x={170} y={278} textAnchor="middle" fontSize="11" fill="#94a3b8" className="font-mono-num">f = {L.f}</text>
          <Flow d="M240,60 L400,60 L460,60 L530,60 L530,240 L240,240" flow={flow} />
        </g>
      );
      caption = tr(lang, 'Convertisseur abaisseur (Buck)', 'المحوّل الخافض (Buck)', 'Step-down (Buck) converter');
      break;
    case 'lc-filter':
      body = (
        <g>
          <AcSource x={70} y1={60} y2={240} label="u_in" />
          <Wire d="M70,60 L160,60 M280,60 L460,60 L460,110 M460,190 L460,240 L70,240 M360,60 L360,110 M360,190 L360,240" />
          <CoilH x1={160} x2={280} y={60} hot={sim.hot === 'coil'} label="L" sub={L.L} />
          <CapV x={360} y1={110} y2={190} label="C" sub={L.C} />
          <ResV x={460} y1={110} y2={190} label="R" sub={L.R} />
          <Dot x={360} y={60} />
          <Dot x={360} y={240} />
          <text x={500} y={64} fontSize="12" fill="#34d399">u_out</text>
          <text x={300} y={280} textAnchor="middle" fontSize="12" fontWeight="700" fill="#e9d5ff" className="font-mono-num">f₀ = {L.f0}</text>
          <Flow d="M70,60 L460,60 L460,240 L70,240" flow={flow} />
        </g>
      );
      caption = tr(lang, 'Filtre passe-bas LC chargé par R', 'مرشح LC للترددات المنخفضة محمّل بـ R', 'LC low-pass filter loaded by R');
      break;
    case 'relay-flyback':
    default:
      body = (
        <g>
          <Wire d="M200,40 L300,40 L300,80 M300,200 L300,230" />
          {p.flybackDiode && <Wire d="M300,40 L400,40 L400,110 M400,170 L400,220 L300,220" />}
          <text x={200} y={34} fontSize="12" fill="#f87171" fontWeight="700" className="font-mono-num">+{L.Vs}</text>
          <CoilV x={300} y1={80} y2={200} n={6} side={-1} hot={sim.hot === 'coil'} label={tr(lang, 'Relais', 'مرحّل', 'Relay')} sub={`${L.L} / ${L.R}`} />
          {p.flybackDiode ? (
            <DiodeV x={400} y1={110} y2={170} label="1N4007" active />
          ) : (
            <text x={340} y={145} fontSize="12" fill="#64748b">{tr(lang, '(pas de diode)', '(دون دايود)', '(no diode)')}</text>
          )}
          {/* NPN transistor */}
          <Wire d="M300,230 L300,240 M300,280 L300,295 M200,260 L280,260" />
          <circle cx={295} cy={260} r={24} fill="#0f172a" stroke="#94a3b8" strokeWidth={1.5} />
          <line x1={282} y1={246} x2={282} y2={274} stroke="#e2e8f0" strokeWidth={3} />
          <line x1={282} y1={252} x2={300} y2={240} stroke="#e2e8f0" strokeWidth={2} />
          <line x1={282} y1={268} x2={300} y2={280} stroke="#e2e8f0" strokeWidth={2} />
          <text x={326} y={256} fontSize="11" fill="#94a3b8">BC547</text>
          <text x={326} y={272} fontSize="11" fontWeight="700" fill={sim.hot === 'switch' ? HOT : '#34d399'} className={sim.hot === 'switch' ? 'ind-glow' : undefined}>
            V_C,max = {L.V}
          </text>
          <text x={150} y={264} fontSize="11" fill="#94a3b8">{tr(lang, 'commande', 'تحكم', 'drive')}</text>
          <line x1={280} y1={295} x2={320} y2={295} stroke={WIRE} strokeWidth={2} />
          {p.flybackDiode && <Flow d="M300,200 L300,220 L400,220 L400,40 L300,40 L300,80" flow={0.7} color="#34d399" />}
        </g>
      );
      caption = tr(lang, 'Transistor qui se bloque : où va le courant de la bobine ?', 'ترانزستور ينقطع: أين يذهب تيار الوشيعة؟', 'Transistor turning off: where does the coil current go?');
      break;
  }

  return (
    <div className="lab-diagram-stage rounded-xl border border-slate-800 bg-slate-950 p-3">
      <svg viewBox="0 0 580 300" className="w-full" direction="ltr" role="img" aria-label={caption}>
        <defs>
          <marker id="ind-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#38bdf8" />
          </marker>
        </defs>
        {body}
      </svg>
      <div className="mt-1 text-[11px] text-slate-400 text-center">{caption}</div>
    </div>
  );
};
