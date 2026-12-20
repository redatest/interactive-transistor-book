import React from 'react';
import { Lang, tr } from '../types';
import { ZENER_PARTS, ZenerSimParams, ZenerSimReadout } from '../utils/zenerPhysics';

interface Props {
  params: ZenerSimParams;
  sim: ZenerSimReadout;
  lang: Lang;
}

const WIRE = '#cbd5e1';
const ZEN = '#2dd4bf';
const OFF = '#94a3b8';
const FWD = '#34d399';
const HOT = '#f43f5e';

// ---------------------------------------------------------------- primitives
const Wire: React.FC<{ d: string; dashed?: boolean }> = ({ d, dashed }) => <path d={d} fill="none" stroke={WIRE} strokeWidth={2} strokeDasharray={dashed ? '5 5' : undefined} opacity={dashed ? 0.5 : 1} />;

const Dot: React.FC<{ x: number; y: number }> = ({ x, y }) => <circle cx={x} cy={y} r={3.5} fill="#e2e8f0" />;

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
      style={{ animationDuration: `${Math.max(0.35, 2.6 - 2.2 * Math.min(1, flow)).toFixed(2)}s`, opacity: 0.35 + 0.65 * Math.min(1, flow) }}
    />
  ) : null;

const Txt: React.FC<{ x: number; y: number; children: React.ReactNode; color?: string; anchor?: 'start' | 'middle' | 'end'; size?: number; bold?: boolean }> = ({ x, y, children, color = '#e2e8f0', anchor = 'start', size = 11, bold }) => (
  <text x={x} y={y} textAnchor={anchor} fontSize={size} fill={color} fontWeight={bold ? 700 : 400} className="font-mono-num">
    {children}
  </text>
);

const ResH: React.FC<{ x1: number; x2: number; y: number; label?: string; sub?: string; hot?: boolean }> = ({ x1, x2, y, label, sub, hot }) => {
  const w = x2 - x1;
  const pts = Array.from({ length: 7 }, (_, i) => `${x1 + (w * (i + 0.5)) / 7},${y + (i % 2 ? 7 : -7)}`).join(' ');
  return (
    <g>
      <polyline points={`${x1},${y} ${pts} ${x2},${y}`} fill="none" stroke={hot ? HOT : '#fbbf24'} strokeWidth={2.5} className={hot ? 'ind-glow' : undefined} />
      {label && <Txt x={(x1 + x2) / 2} y={y - 14} anchor="middle" color="#fbbf24" size={12} bold>{label}</Txt>}
      {sub && <Txt x={(x1 + x2) / 2} y={y + 22} anchor="middle">{sub}</Txt>}
    </g>
  );
};

const ResV: React.FC<{ x: number; y1: number; y2: number; label?: string; sub?: string; dim?: boolean; hot?: boolean }> = ({ x, y1, y2, label, sub, dim, hot }) => {
  const h = y2 - y1;
  const pts = Array.from({ length: 7 }, (_, i) => `${x + (i % 2 ? 7 : -7)},${y1 + (h * (i + 0.5)) / 7}`).join(' ');
  return (
    <g opacity={dim ? 0.35 : 1}>
      <polyline points={`${x},${y1} ${pts} ${x},${y2}`} fill="none" stroke={hot ? HOT : '#fbbf24'} strokeWidth={2.5} className={hot ? 'ind-glow' : undefined} />
      {label && <Txt x={x + 14} y={(y1 + y2) / 2 - 4} color="#fbbf24" size={12} bold>{label}</Txt>}
      {sub && <Txt x={x + 14} y={(y1 + y2) / 2 + 12}>{sub}</Txt>}
    </g>
  );
};

/** Battery between y1 (top) and y2; `flip` puts the + terminal at the bottom. */
const Battery: React.FC<{ x: number; y1: number; y2: number; label?: string; flip?: boolean }> = ({ x, y1, y2, label, flip }) => {
  const m = (y1 + y2) / 2;
  const longY = flip ? m + 6 : m - 6;
  const shortY = flip ? m - 6 : m + 6;
  return (
    <g>
      <line x1={x} y1={y1} x2={x} y2={m - 6} stroke={WIRE} strokeWidth={2} />
      <line x1={x} y1={m + 6} x2={x} y2={y2} stroke={WIRE} strokeWidth={2} />
      <line x1={x - 16} y1={longY} x2={x + 16} y2={longY} stroke="#e2e8f0" strokeWidth={3} />
      <line x1={x - 9} y1={shortY} x2={x + 9} y2={shortY} stroke="#e2e8f0" strokeWidth={5} />
      <Txt x={x - 22} y={flip ? m + 18 : m - 10} anchor="end" color="#f87171" size={13} bold>+</Txt>
      {label && <Txt x={x - 22} y={flip ? m - 6 : m + 14} anchor="end">{label}</Txt>}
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
      {label && <Txt x={x - 28} y={m + 4} anchor="end">{label}</Txt>}
    </g>
  );
};

const CurrentSource: React.FC<{ x: number; y1: number; y2: number; label?: string }> = ({ x, y1, y2, label }) => {
  const m = (y1 + y2) / 2;
  return (
    <g>
      <line x1={x} y1={y1} x2={x} y2={m - 20} stroke={WIRE} strokeWidth={2} />
      <line x1={x} y1={m + 20} x2={x} y2={y2} stroke={WIRE} strokeWidth={2} />
      <circle cx={x} cy={m} r={20} fill="#0f172a" stroke="#fbbf24" strokeWidth={2.5} />
      <line x1={x} y1={m + 11} x2={x} y2={m - 9} stroke="#fbbf24" strokeWidth={2.5} markerEnd="url(#zen-arrow)" />
      {label && <Txt x={x - 28} y={m + 4} anchor="end">{label}</Txt>}
    </g>
  );
};

/** Zener diode, vertical. Default: cathode at the top (y1). `flip`: cathode at the bottom. */
const ZenerV: React.FC<{ x: number; y1: number; y2: number; color: string; label?: string; sub?: string; flip?: boolean; glow?: boolean; side?: 1 | -1 }> = ({ x, y1, y2, color, label, sub, flip, glow, side = 1 }) => {
  const m = (y1 + y2) / 2;
  const barY = flip ? m + 10 : m - 10;
  const baseY = flip ? m - 10 : m + 10;
  const tipY = flip ? m + 9 : m - 9;
  return (
    <g className={glow ? 'ind-glow' : undefined}>
      <line x1={x} y1={y1} x2={x} y2={m - 10} stroke={WIRE} strokeWidth={2} />
      <line x1={x} y1={m + 10} x2={x} y2={y2} stroke={WIRE} strokeWidth={2} />
      <polygon points={`${x - 11},${baseY} ${x + 11},${baseY} ${x},${tipY}`} fill={color} />
      <path d={`M${x - 17},${barY + 5} L${x - 12},${barY} L${x + 12},${barY} L${x + 17},${barY - 5}`} fill="none" stroke={color} strokeWidth={3} />
      {label && <Txt x={x + side * 22} y={m - 2} anchor={side === 1 ? 'start' : 'end'} color={color} size={12} bold>{label}</Txt>}
      {sub && <Txt x={x + side * 22} y={m + 13} anchor={side === 1 ? 'start' : 'end'}>{sub}</Txt>}
    </g>
  );
};

/** Ordinary diode pointing down (anode at y1, cathode at y2). */
const DiodeDown: React.FC<{ x: number; y1: number; y2: number; label?: string; color?: string }> = ({ x, y1, y2, label, color = FWD }) => {
  const m = (y1 + y2) / 2;
  return (
    <g>
      <line x1={x} y1={y1} x2={x} y2={m - 10} stroke={WIRE} strokeWidth={2} />
      <line x1={x} y1={m + 10} x2={x} y2={y2} stroke={WIRE} strokeWidth={2} />
      <polygon points={`${x - 11},${m - 10} ${x + 11},${m - 10} ${x},${m + 9}`} fill={color} />
      <line x1={x - 12} y1={m + 10} x2={x + 12} y2={m + 10} stroke={color} strokeWidth={3} />
      {label && <Txt x={x + 22} y={m + 4} color={color} size={12} bold>{label}</Txt>}
    </g>
  );
};

// ---------------------------------------------------------------- schematics
export const ZenerSchematic: React.FC<Props> = ({ params: p, sim, lang }) => {
  const L = sim.labels;
  const flow = sim.flow;
  const zColor = sim.hot === 'zener' ? HOT : sim.region === 'forward' ? FWD : sim.region === 'breakdown' ? ZEN : sim.region === 'knee' ? '#99f6e4' : OFF;
  const zGlow = sim.hot === 'zener';
  let body: React.ReactNode = null;
  let caption = '';

  switch (p.topology) {
    case 'principle': {
      const forward = p.sourceV > 0;
      body = (
        <g>
          <Battery x={90} y1={60} y2={240} flip={forward} label={`${Math.abs(p.sourceV).toFixed(1)} V`} />
          <Wire d="M90,60 L200,60 M300,60 L420,60 L420,110 M420,190 L420,240 L90,240" />
          <ResH x1={200} x2={300} y={60} label="R" sub={L.R} />
          <ZenerV x={420} y1={110} y2={190} color={zColor} glow={zGlow} label={`V_Z = ${L.Vz}`} sub={`V_AK = ${L.V}`} />
          <Txt x={420} y={274} anchor="middle" color="#94a3b8">I = {L.I}</Txt>
          <Flow d="M90,60 L420,60 L420,240 L90,240" flow={flow} reverse={forward} />
          <Txt x={440} y={104} color="#94a3b8" size={10}>{tr(lang, 'cathode', 'المهبط', 'cathode')}</Txt>
          <Txt x={440} y={204} color="#94a3b8" size={10}>{tr(lang, 'anode', 'المصعد', 'anode')}</Txt>
        </g>
      );
      caption = forward
        ? tr(lang, 'Anode au + : la Zener conduit en direct (≈ 0,7 V)', 'المصعد إلى +: يمرّر زينر مباشرة (≈ 0.7 V)', 'Anode to +: the Zener conducts forward (≈ 0.7 V)')
        : tr(lang, 'Cathode au + : la Zener est polarisée en inverse', 'المهبط إلى +: زينر منحاز عكسياً', 'Cathode to +: the Zener is reverse biased');
      break;
    }
    case 'breakdown':
    case 'params': {
      const isParams = p.topology === 'params';
      const part = ZENER_PARTS[Math.round(p.partIndex)] ?? ZENER_PARTS[0];
      body = (
        <g>
          <CurrentSource x={120} y1={60} y2={240} label={isParams ? L.Iz : L.I} />
          <Wire d="M120,60 L380,60 L380,110 M380,190 L380,240 L120,240" />
          <ZenerV x={380} y1={110} y2={190} color={zColor} glow={zGlow} label={isParams ? part.ref : `V_Z = ${L.Vz}`} sub={isParams ? `V_Z = ${L.Vz} · r_z = ${L.rz}` : `TC = ${L.tc}`} />
          <Flow d="M120,60 L380,60 L380,240 L120,240" flow={Math.max(0.3, flow)} />
          {!isParams && (
            <g transform="translate(500,90)">
              <rect x={-7} y={0} width={14} height={90} rx={7} fill="#1e293b" stroke="#94a3b8" />
              <rect x={-4} y={90 - Math.max(6, Math.min(86, ((p.tempC + 40) / 190) * 86))} width={8} height={Math.max(6, Math.min(86, ((p.tempC + 40) / 190) * 86))} rx={4} fill={p.tempC > 60 ? HOT : p.tempC < 0 ? '#38bdf8' : '#fbbf24'} />
              <circle cx={0} cy={98} r={11} fill={p.tempC > 60 ? HOT : p.tempC < 0 ? '#38bdf8' : '#fbbf24'} />
              <Txt x={0} y={130} anchor="middle" bold>{L.T}</Txt>
            </g>
          )}
        </g>
      );
      caption = isParams
        ? tr(lang, 'Banc de mesure : courant d’essai imposé, tension relevée', 'منصّة القياس: تيار اختبار مفروض وجهد مقيس', 'Test bench: imposed test current, measured voltage')
        : tr(lang, 'Zener polarisée à courant constant, jonction à la température T', 'زينر منحاز بتيار ثابت، والوصلة عند الحرارة T', 'Zener biased at constant current, junction at temperature T');
      break;
    }
    case 'regulator':
    case 'power':
    case 'design': {
      const loadOn = p.topology === 'design' ? true : p.loadOn;
      const zFlow = flow * sim.spill;
      const lFlow = loadOn ? flow * (1 - sim.spill) : 0;
      body = (
        <g>
          <Battery x={70} y1={60} y2={240} label={L.Vin} />
          <Wire d="M70,60 L150,60 M250,60 L460,60 M330,60 L330,110 M330,190 L330,240 M460,60 L460,110 M460,190 L460,240 M70,240 L460,240" />
          <ResH x1={150} x2={250} y={60} label="R" sub={L.R} hot={sim.hot === 'resistor'} />
          <Dot x={330} y={60} />
          <Dot x={330} y={240} />
          <ZenerV x={330} y1={110} y2={190} color={zColor} glow={zGlow} side={-1} label="Z" sub={L.Vz} />
          <ResV x={460} y1={110} y2={190} label="R_L" sub={L.RL} dim={!loadOn} />
          {!loadOn && <Txt x={460} y={154} anchor="middle" color={HOT} size={18} bold>✕</Txt>}
          <Flow d="M70,60 L330,60" flow={flow} />
          <Flow d="M330,60 L330,240" flow={zFlow} color={ZEN} />
          <Flow d="M330,60 L460,60 L460,240" flow={lFlow} color="#34d399" />
          <Txt x={345} y={48} color={ZEN} size={13} bold>V_out = {L.Vout}</Txt>
          <Txt x={340} y={226} color={ZEN}>I_Z = {L.Iz}</Txt>
          {L.Il && <Txt x={474} y={226} color="#34d399">I_L = {L.Il}</Txt>}
          {L.Ir && <Txt x={200} y={100} anchor="middle" color="#fbbf24">I_R = {L.Ir}</Txt>}
          {p.topology === 'power' && L.T && <Txt x={260} y={160} anchor="end" color={zGlow ? HOT : '#fbbf24'} bold>T_j = {L.T}</Txt>}
        </g>
      );
      caption =
        p.topology === 'design'
          ? tr(lang, 'Régulateur shunt : choisir R pour toute la plage de V_in et de charge', 'المنظّم التفرّعي: اختيار R لكامل مجال V_in والحمل', 'Shunt regulator: choose R for the whole V_in and load range')
          : tr(lang, 'Régulateur shunt : R limite, la Zener absorbe l’excédent', 'المنظّم التفرّعي: R تحدّ وزينر يمتصّ الفائض', 'Shunt regulator: R limits, the Zener absorbs the excess');
      break;
    }
    case 'association': {
      const common = (
        <>
          <Battery x={80} y1={60} y2={240} label={L.Vs} />
          <ResH x1={160} x2={260} y={60} label="R" sub={L.R} />
        </>
      );
      if (p.assoc === 'parallel') {
        const share = sim.spill;
        body = (
          <g>
            {common}
            <Wire d="M80,60 L160,60 M260,60 L470,60 M340,60 L340,120 M340,180 L340,240 M470,60 L470,120 M470,180 L470,240 M80,240 L470,240" />
            <Dot x={340} y={60} />
            <Dot x={340} y={240} />
            <ZenerV x={340} y1={120} y2={180} color={share > 0.7 ? HOT : ZEN} glow={share > 0.7} side={-1} label="Z₁" sub={L.Vz1} />
            <ZenerV x={470} y1={120} y2={180} color={ZEN} label="Z₂" sub={L.Vz2} />
            <Flow d="M80,60 L340,60" flow={flow} />
            <Flow d="M340,60 L340,240" flow={flow * share * 1.4} color={ZEN} />
            <Flow d="M340,60 L470,60 L470,240" flow={flow * (1 - share) * 1.4} color={ZEN} />
            <Txt x={330} y={226} anchor="end" color={ZEN}>I₁ = {L.I1}</Txt>
            <Txt x={484} y={226} color={ZEN}>I₂ = {L.I2}</Txt>
            <Txt x={400} y={48} anchor="middle" color={ZEN} size={13} bold>V = {L.V}</Txt>
          </g>
        );
        caption = tr(lang, 'Deux Zener en parallèle : la plus basse impose la tension', 'زينر على التوازي: الأدنى يفرض الجهد', 'Two Zeners in parallel: the lower one sets the voltage');
      } else {
        const zd = p.assoc === 'zener-diode';
        body = (
          <g>
            {common}
            <Wire d="M80,60 L160,60 M260,60 L400,60 L400,80 M400,140 L400,160 M400,220 L400,240 L80,240" />
            <ZenerV x={400} y1={80} y2={140} color={zColor} label={zd ? 'Z' : 'Z₁'} sub={L.Vz1} />
            {zd ? <DiodeDown x={400} y1={160} y2={220} label="1N4148" /> : <ZenerV x={400} y1={160} y2={220} color={zColor} label="Z₂" sub={L.Vz2} />}
            <Flow d="M80,60 L400,60 L400,240 L80,240" flow={flow} />
            <Txt x={470} y={60} color={ZEN} size={13} bold>{zd ? 'V_ref' : 'V'} = {L.V}</Txt>
            <Txt x={300} y={152} anchor="end" color="#fbbf24">I = {L.I}</Txt>
            {zd && <Txt x={470} y={80} color="#94a3b8">T = {L.T}</Txt>}
          </g>
        );
        caption = zd
          ? tr(lang, 'Zener + diode en direct : deux dérives opposées', 'زينر + دايود مباشر: انجرافان متعاكسان', 'Zener + forward diode: two opposite drifts')
          : tr(lang, 'Deux Zener en série : les tensions s’ajoutent', 'ثنائيا زينر على التوالي: تُجمع الجهود', 'Two Zeners in series: the voltages add up');
      }
      break;
    }
    case 'clipper': {
      const dbl = p.clipMode === 'double';
      body = (
        <g>
          <AcSource x={80} y1={60} y2={240} label={`${L.A} · ${L.f}`} />
          <Wire d={`M80,60 L160,60 M260,60 L470,60 M340,60 L340,${dbl ? 80 : 110} M340,${dbl ? 220 : 190} L340,240 ${dbl ? 'M340,140 L340,160' : ''} M80,240 L470,240`} />
          <Wire d="M470,60 L470,110 M470,190 L470,240" dashed={!p.loadOn} />
          <ResH x1={160} x2={260} y={60} label="R" sub={L.R} />
          <Dot x={340} y={60} />
          <Dot x={340} y={240} />
          {dbl ? (
            <>
              <ZenerV x={340} y1={80} y2={140} color={zColor} glow={zGlow} side={-1} label="Z₁" sub={L.Vz} />
              <ZenerV x={340} y1={160} y2={220} color={zColor} glow={zGlow} side={-1} flip label="Z₂" sub={L.Vz} />
            </>
          ) : (
            <ZenerV x={340} y1={110} y2={190} color={zColor} glow={zGlow} side={-1} label="Z" sub={L.Vz} />
          )}
          <ResV x={470} y1={110} y2={190} label="R_L" sub={L.RL} dim={!p.loadOn} />
          <Flow d="M80,60 L340,60 L340,240" flow={flow} color={ZEN} />
          <Txt x={360} y={40} color={ZEN} size={12} bold>V_out ∈ [{L.Vmin} ; {L.Vmax}]</Txt>
        </g>
      );
      caption = dbl
        ? tr(lang, 'Écrêteur symétrique : deux Zener tête-bêche', 'قاصّ متناظر: ثنائيا زينر متعاكسان', 'Symmetric clipper: two back-to-back Zeners')
        : tr(lang, 'Protection : la Zener écrête au-dessus de V_Z et sous −0,7 V', 'حماية: يقصّ زينر فوق V_Z وتحت −0.7 V', 'Protection: the Zener clips above V_Z and below −0.7 V');
      break;
    }
    case 'ballast':
    default: {
      const hotQ = sim.hot === 'transistor';
      body = (
        <g>
          <Battery x={60} y1={40} y2={260} label={L.Vin} />
          <Wire d="M60,40 L340,40 L340,128 M200,40 L200,60 M200,130 L200,170 M200,230 L200,260 M200,150 L312,150 M340,172 L340,200 L470,200 L470,210 M470,250 L470,260 L60,260" />
          <ResV x={200} y1={60} y2={130} label="R" sub={L.R} />
          <Dot x={200} y={40} />
          <Dot x={200} y={150} />
          <Dot x={200} y={260} />
          <ZenerV x={200} y1={170} y2={230} color={zColor} glow={zGlow} side={-1} label="Z" sub={L.Vz} />
          <circle cx={326} cy={150} r={24} fill="#0f172a" stroke={hotQ ? HOT : '#94a3b8'} strokeWidth={1.5} className={hotQ ? 'ind-glow' : undefined} />
          <line x1={312} y1={136} x2={312} y2={164} stroke="#e2e8f0" strokeWidth={3} />
          <line x1={312} y1={142} x2={340} y2={128} stroke="#e2e8f0" strokeWidth={2} />
          <line x1={312} y1={158} x2={340} y2={172} stroke="#e2e8f0" strokeWidth={2} markerEnd="url(#zen-arrow-w)" />
          <Txt x={356} y={140} color="#94a3b8">NPN · {L.beta}</Txt>
          <ResV x={470} y1={210} y2={250} label="R_L" sub={L.RL} />
          <Flow d="M60,40 L340,40 L340,200 L470,200 L470,260 L60,260" flow={flow} color="#34d399" />
          <Flow d="M200,40 L200,260" flow={0.25} />
          <Txt x={360} y={192} color={ZEN} size={13} bold>V_out = {L.Vout}</Txt>
          <Txt x={360} y={222} color="#34d399">I_L = {L.Il}</Txt>
          <Txt x={120} y={226} anchor="end" color={ZEN}>I_Z = {L.Iz}</Txt>
        </g>
      );
      caption = tr(lang, 'La Zener fixe la base, le transistor fournit le courant de charge', 'يثبّت زينر القاعدة ويوفّر الترانزستور تيار الحمل', 'The Zener sets the base, the transistor supplies the load current');
      break;
    }
  }

  return (
    <div className="lab-diagram-stage rounded-xl border border-slate-800 bg-slate-950 p-3">
      <svg viewBox="0 0 580 290" className="w-full" direction="ltr" role="img" aria-label={caption}>
        <defs>
          <marker id="zen-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#fbbf24" />
          </marker>
          <marker id="zen-arrow-w" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#e2e8f0" />
          </marker>
        </defs>
        {body}
      </svg>
      <div className="mt-1 text-[11px] text-slate-400 text-center">{caption}</div>
    </div>
  );
};
