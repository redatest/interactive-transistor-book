import React from 'react';
import { Lang, tr } from '../types';
import { fmtA, fmtOhm, fmtV, fmtW, ResistorSimParams, ResistorSimReadout, TECHS } from '../utils/resistorPhysics';

interface Props {
  params: ResistorSimParams;
  sim: ResistorSimReadout;
  lang: Lang;
}

const WIRE = '#cbd5e1';
const AMB = '#fbbf24';
const ROSE = '#fb7185';
const SKY = '#7dd3fc';

const Wire: React.FC<{ d: string }> = ({ d }) => <path d={d} fill="none" stroke={WIRE} strokeWidth={2} />;
const Dot: React.FC<{ x: number; y: number }> = ({ x, y }) => <circle cx={x} cy={y} r={3.5} fill="#e2e8f0" />;
const Txt: React.FC<{ x: number; y: number; children: React.ReactNode; color?: string; anchor?: 'start' | 'middle' | 'end'; size?: number; bold?: boolean }> = ({ x, y, children, color = '#e2e8f0', anchor = 'start', size = 11, bold }) => (
  <text x={x} y={y} textAnchor={anchor} fontSize={size} fill={color} fontWeight={bold ? 700 : 400} className="font-mono-num">
    {children}
  </text>
);

const Flow: React.FC<{ d: string; flow: number }> = ({ d, flow }) =>
  flow > 0.01 ? (
    <path
      d={d}
      fill="none"
      stroke={AMB}
      strokeWidth={3}
      strokeDasharray="4 14"
      strokeLinecap="round"
      className="ind-flow"
      style={{ animationDuration: `${Math.max(0.35, 2.6 - 2.2 * Math.min(1, flow)).toFixed(2)}s`, opacity: 0.35 + 0.65 * Math.min(1, flow) }}
    />
  ) : null;

/** Couleur d'une résistance selon son échauffement (0..1). */
const heatColor = (h: number) => (h < 0.05 ? ROSE : h < 0.5 ? '#fb923c' : '#ef4444');

/** Résistance normalisée (rectangle CEI) horizontale. */
const ResH: React.FC<{ x1: number; x2: number; y: number; label?: string; sub?: string; heat?: number; variable?: 'pot' | 'ntc' | 'ldr' | 'pt' }> = ({ x1, x2, y, label, sub, heat = 0, variable }) => {
  const m = (x1 + x2) / 2;
  const c = heatColor(heat);
  return (
    <g>
      <line x1={x1} y1={y} x2={m - 28} y2={y} stroke={WIRE} strokeWidth={2} />
      <line x1={m + 28} y1={y} x2={x2} y2={y} stroke={WIRE} strokeWidth={2} />
      {heat > 0.05 && <rect x={m - 34} y={y - 16} width={68} height={32} rx={6} fill="#f97316" opacity={0.12 + 0.35 * heat} className="ind-glow" />}
      <rect x={m - 28} y={y - 9} width={56} height={18} fill="#0f172a" stroke={c} strokeWidth={2.5} />
      {variable && <Variable x={m} y={y} kind={variable} />}
      {label && <Txt x={m} y={y - 16} anchor="middle" color={c} size={12} bold>{label}</Txt>}
      {sub && <Txt x={m} y={y + 26} anchor="middle">{sub}</Txt>}
    </g>
  );
};

/** Résistance normalisée verticale. */
const ResV: React.FC<{ x: number; y1: number; y2: number; label?: string; sub?: string; heat?: number; variable?: 'pot' | 'ntc' | 'ldr' | 'pt'; labelLeft?: boolean }> = ({ x, y1, y2, label, sub, heat = 0, variable, labelLeft }) => {
  const m = (y1 + y2) / 2;
  const c = heatColor(heat);
  const tx = labelLeft ? x - 18 : x + 18;
  const an = labelLeft ? 'end' : 'start';
  return (
    <g>
      <line x1={x} y1={y1} x2={x} y2={m - 28} stroke={WIRE} strokeWidth={2} />
      <line x1={x} y1={m + 28} x2={x} y2={y2} stroke={WIRE} strokeWidth={2} />
      {heat > 0.05 && <rect x={x - 16} y={m - 34} width={32} height={68} rx={6} fill="#f97316" opacity={0.12 + 0.35 * heat} className="ind-glow" />}
      <rect x={x - 9} y={m - 28} width={18} height={56} fill="#0f172a" stroke={c} strokeWidth={2.5} />
      {variable && <Variable x={x} y={m} kind={variable} vertical />}
      {label && <Txt x={tx} y={m - 4} anchor={an} color={c} size={12} bold>{label}</Txt>}
      {sub && <Txt x={tx} y={m + 12} anchor={an}>{sub}</Txt>}
    </g>
  );
};

/** Marques des résistances variables : flèche oblique (réglable), « −t° » (CTN), « +t° » (Pt), flèches de lumière (LDR). */
const Variable: React.FC<{ x: number; y: number; kind: 'pot' | 'ntc' | 'ldr' | 'pt'; vertical?: boolean }> = ({ x, y, kind, vertical }) => {
  if (kind === 'ldr') {
    const ox = vertical ? -34 : -10;
    const oy = vertical ? -10 : -34;
    return (
      <g stroke="#fde047" strokeWidth={1.8}>
        <line x1={x + ox - 8} y1={y + oy - 8} x2={x + ox + 4} y2={y + oy + 4} />
        <line x1={x + ox + 2} y1={y + oy - 12} x2={x + ox + 14} y2={y + oy} />
        <path d={`M${x + ox + 4},${y + oy + 4} l-6,-1 l4,-4 z M${x + ox + 14},${y + oy} l-6,-1 l4,-4 z`} fill="#fde047" />
      </g>
    );
  }
  return (
    <g>
      <line x1={x - 22} y1={y + 16} x2={x + 20} y2={y - 16} stroke="#e2e8f0" strokeWidth={1.6} />
      {kind === 'pot' && <path d={`M${x + 20},${y - 16} l-9,1 l5,6 z`} fill="#e2e8f0" />}
      {kind !== 'pot' && <line x1={x - 22} y1={y + 16} x2={x - 32} y2={y + 16} stroke="#e2e8f0" strokeWidth={1.6} />}
      {kind !== 'pot' && (
        <Txt x={x + 24} y={y - 18} color="#e2e8f0" size={10}>
          {kind === 'ntc' ? '−t°' : '+t°'}
        </Txt>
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
      <Txt x={x - 22} y={m - 10} anchor="end" color="#f87171" size={13} bold>+</Txt>
      {label && <Txt x={x - 22} y={m + 14} anchor="end">{label}</Txt>}
    </g>
  );
};

const OutPins: React.FC<{ x: number; yTop: number; yBot: number; label: string }> = ({ x, yTop, yBot, label }) => (
  <g>
    <circle cx={x} cy={yTop} r={4} fill="none" stroke="#e2e8f0" strokeWidth={2} />
    <circle cx={x} cy={yBot} r={4} fill="none" stroke="#e2e8f0" strokeWidth={2} />
    <Txt x={x + 10} y={yTop + 4} color={SKY} size={12} bold>{label}</Txt>
  </g>
);

export const ResistorSchematic: React.FC<Props> = ({ params: p, sim, lang }) => {
  const v = sim.v;
  const flow = sim.flow;
  const E = p.sourceV;
  const [h1, h2, h3] = sim.heat;
  let body: React.ReactNode;
  let caption: string;

  if (p.topology === 'ohm' || p.topology === 'power' || p.topology === 'tempco') {
    const sub = p.topology === 'power' ? `${fmtW(v.P)} / ${p.ratingW} W` : p.topology === 'tempco' ? `${TECHS[p.tech].name[lang]} · ${p.tempC} °C` : `G = ${+(v.G * 1000).toPrecision(3)} mS`;
    body = (
      <g>
        <Battery x={80} y1={60} y2={240} label={fmtV(E)} />
        <Wire d="M80,60 L380,60 L380,90" />
        <ResV x={380} y1={90} y2={210} label={`R = ${fmtOhm(p.topology === 'tempco' ? v.rT : p.r1)}`} sub={sub} heat={h1} />
        <Wire d="M380,210 L380,240 L80,240" />
        <Flow d="M80,60 L380,60 L380,240 L80,240" flow={flow} />
        <Txt x={230} y={48} anchor="middle" color={AMB} size={12} bold>I = {fmtA(v.I)}</Txt>
        {p.topology === 'power' && (
          <Txt x={230} y={150} anchor="middle" color={v.tHot > 155 ? '#ef4444' : '#fdba74'} size={13} bold>
            T ≈ {v.tHot.toFixed(0)} °C
          </Txt>
        )}
      </g>
    );
    caption =
      p.topology === 'power'
        ? tr(lang, `P = U²/R = ${fmtW(v.P)} · admissible ${fmtW(v.pAdm)} à ${p.ambientC} °C`, `P = U²/R = ${fmtW(v.P)} · المسموح ${fmtW(v.pAdm)} عند ${p.ambientC} °C`, `P = U²/R = ${fmtW(v.P)} · allowed ${fmtW(v.pAdm)} at ${p.ambientC} °C`)
        : p.topology === 'tempco'
          ? tr(lang, `R(T) = R₂₅ (1 + α ΔT) = ${fmtOhm(v.rT)}`, `R(T) = R₂₅ (1 + α ΔT) = ${fmtOhm(v.rT)}`, `R(T) = R₂₅ (1 + α ΔT) = ${fmtOhm(v.rT)}`)
          : tr(lang, `Loi d’Ohm : I = U / R = ${fmtA(v.I)}`, `قانون أوم: I = U / R = ${fmtA(v.I)}`, `Ohm’s law: I = U / R = ${fmtA(v.I)}`);
  } else if (p.topology === 'series') {
    const three = p.nRes === 3;
    body = (
      <g>
        <Battery x={60} y1={60} y2={240} label={fmtV(E)} />
        <Wire d="M60,60 L110,60" />
        <ResH x1={110} x2={250} y={60} label={`R1 ${fmtOhm(p.r1)}`} sub={`U1 = ${fmtV(v.u1)}`} heat={h1} />
        <ResH x1={250} x2={390} y={60} label={`R2 ${fmtOhm(p.r2)}`} sub={`U2 = ${fmtV(v.u2)}`} heat={h2} />
        <Wire d="M390,60 L470,60 L470,90" />
        {three ? <ResV x={470} y1={90} y2={210} label={`R3 ${fmtOhm(p.r3)}`} sub={`U3 = ${fmtV(v.u3)}`} heat={h3} /> : <Wire d="M470,90 L470,210" />}
        <Wire d="M470,210 L470,240 L60,240" />
        <Flow d="M60,60 L470,60 L470,240 L60,240" flow={flow} />
        <Txt x={265} y={170} anchor="middle" color={ROSE} size={13} bold>R_eq = {fmtOhm(v.req)}</Txt>
        <Txt x={265} y={190} anchor="middle" color={AMB}>I = {fmtA(v.I)}</Txt>
      </g>
    );
    caption = tr(lang, 'Série : un seul chemin, le même courant traverse chaque résistance', 'التوالي: مسار واحد، والتيار نفسه يمرّ في كل مقاومة', 'Series: a single path, the same current flows through every resistor');
  } else if (p.topology === 'parallel') {
    const xs = p.nRes === 3 ? [220, 340, 460] : [260, 420];
    const rs = [p.r1, p.r2, p.r3];
    const is = [v.i1, v.i2, v.i3];
    const hs = [h1, h2, h3];
    const xe = xs[xs.length - 1];
    body = (
      <g>
        <Battery x={60} y1={60} y2={240} label={fmtV(E)} />
        <Wire d={`M60,60 L${xe},60`} />
        <Wire d={`M60,240 L${xe},240`} />
        {xs.map((x, k) => (
          <g key={k}>
            <Wire d={`M${x},60 L${x},90`} />
            <ResV x={x} y1={90} y2={210} label={`R${k + 1}`} sub={fmtOhm(rs[k])} heat={hs[k]} />
            <Wire d={`M${x},210 L${x},240`} />
            {k < xs.length - 1 && <Dot x={x} y={60} />}
            {k < xs.length - 1 && <Dot x={x} y={240} />}
            <Flow d={`M${x},60 L${x},240`} flow={(is[k] / Math.max(1e-12, v.I)) * flow} />
            <Txt x={x + 18} y={232} color={AMB}>I{k + 1} = {fmtA(is[k])}</Txt>
          </g>
        ))}
        <Flow d={`M60,60 L${xs[0]},60`} flow={flow} />
        <Flow d={`M${xs[0]},240 L60,240`} flow={flow} />
        <Txt x={140} y={48} anchor="middle" color={AMB} size={12} bold>I = {fmtA(v.I)}</Txt>
        <Txt x={140} y={150} anchor="middle" color={ROSE} size={13} bold>R_eq = {fmtOhm(v.req)}</Txt>
      </g>
    );
    caption = tr(lang, 'Parallèle : même tension sur chaque branche, les courants s’additionnent', 'التوازي: الجهد نفسه على كل فرع، والتيارات تُجمع', 'Parallel: same voltage on every branch, the currents add up');
  } else if (p.topology === 'tolerance' || p.topology === 'sensor') {
    const isS = p.topology === 'sensor';
    const kind = p.sensor === 'ldr' ? 'ldr' : p.sensor === 'ntc' ? 'ntc' : 'pt';
    const sName = p.sensor === 'ntc' ? 'CTN' : p.sensor === 'pt1000' ? 'Pt1000' : 'LDR';
    const topLab = isS ? (p.sensorTop ? sName : 'R_fixe') : `R1 ±${p.tolPct} %`;
    const botLab = isS ? (p.sensorTop ? 'R_fixe' : sName) : `R2 ±${p.tolPct} %`;
    const topVal = isS ? (p.sensorTop ? v.rsn : p.r2) : p.r1;
    const botVal = isS ? (p.sensorTop ? p.r2 : v.rsn) : p.r2;
    body = (
      <g>
        <Battery x={80} y1={50} y2={250} label={fmtV(E)} />
        <Wire d="M80,50 L320,50 L320,60" />
        <ResV x={320} y1={60} y2={140} label={topLab} sub={fmtOhm(topVal)} variable={isS && p.sensorTop ? kind : undefined} labelLeft />
        <Wire d="M320,140 L320,160" />
        <ResV x={320} y1={160} y2={240} label={botLab} sub={fmtOhm(botVal)} variable={isS && !p.sensorTop ? kind : undefined} labelLeft />
        <Wire d="M320,240 L320,250 L80,250" />
        <Wire d="M320,150 L470,150" />
        <Wire d="M470,250 L320,250" />
        <Dot x={320} y={150} />
        <OutPins x={470} yTop={150} yBot={250} label="V_out" />
        <Flow d="M80,50 L320,50 L320,250 L80,250" flow={flow} />
        <Txt x={400} y={140} anchor="middle" color={SKY} size={13} bold>
          {isS ? fmtV(v.vo) : `${fmtV(v.lo)} … ${fmtV(v.hi)}`}
        </Txt>
        {isS && (
          <Txt x={400} y={190} anchor="middle" color="#fdba74">
            {p.sensor === 'ldr' ? `${+p.lux.toPrecision(3)} lx` : `${p.tempC} °C`}
          </Txt>
        )}
      </g>
    );
    caption = isS
      ? tr(lang, 'Pont diviseur : la résistance du capteur fixe V_out', 'مقسّم الجهد: مقاومة المستشعر تحدّد V_out', 'Divider: the sensor resistance sets V_out')
      : tr(lang, `Pont diviseur : V_out nominal ${fmtV(v.nom)}, garanti à ±${p.tolPct} % près sur chaque résistance`, `مقسّم الجهد: V_out الاسمي ${fmtV(v.nom)}، مضمون بتفاوت ±${p.tolPct} % لكل مقاومة`, `Divider: nominal V_out ${fmtV(v.nom)}, each resistor guaranteed within ±${p.tolPct} %`);
  } else {
    // potentiomètre
    const yT = 70;
    const yB = 230;
    const yw = yB - p.wiper * (yB - yT);
    const rheo = p.potMode === 'rheostat';
    body = (
      <g>
        <Battery x={60} y1={50} y2={250} label={fmtV(E)} />
        {rheo ? (
          <>
            <Wire d="M60,50 L110,50" />
            <ResH x1={110} x2={240} y={50} label={`R_s ${fmtOhm(p.r1)}`} />
            <Wire d="M240,50 L320,50 L320,70" />
          </>
        ) : (
          <Wire d="M60,50 L320,50 L320,70" />
        )}
        <rect x={311} y={yT} width={18} height={yB - yT} fill="#0f172a" stroke={ROSE} strokeWidth={2.5} />
        <Txt x={300} y={(yT + yB) / 2} anchor="end" color={ROSE} size={12} bold>R_P {fmtOhm(p.potOhm)}</Txt>
        <path d={`M370,${yw} L333,${yw}`} stroke="#e2e8f0" strokeWidth={2} />
        <path d={`M333,${yw} l9,-5 l0,10 z`} fill="#e2e8f0" />
        <Txt x={376} y={yw - 6} color="#e2e8f0">x = {p.wiper.toFixed(2)}</Txt>
        <Wire d={`M320,${yB} L320,250 L60,250`} />
        {rheo ? (
          <>
            <Wire d={`M370,${yw} L400,${yw} L400,250 L320,250`} />
            <Dot x={320} y={250} />
            <Flow d={`M60,50 L320,50 L320,${yw} L400,${yw} L400,250 L60,250`} flow={flow} />
            <Txt x={200} y={150} anchor="middle" color={AMB} size={13} bold>I = {fmtA(v.I)}</Txt>
          </>
        ) : (
          <>
            <Wire d={`M370,${yw} L470,${yw}`} />
            <Wire d="M320,250 L520,250" />
            {p.loadOn && (
              <>
                <Wire d={`M430,${yw} L430,${Math.min(yw + 20, 160)}`} />
                <ResV x={430} y1={Math.min(yw + 20, 160)} y2={240} label="R_L" sub={fmtOhm(p.loadOhm)} />
                <Wire d="M430,240 L430,250" />
                <Dot x={430} y={yw} />
                <Dot x={430} y={250} />
              </>
            )}
            <Wire d={`M470,${yw} L520,${yw}`} />
            <OutPins x={520} yTop={yw} yBot={250} label="V_out" />
            <Flow d="M60,50 L320,50 L320,250 L60,250" flow={flow} />
            <Txt x={480} y={yw - 12} anchor="middle" color={SKY} size={13} bold>{fmtV(v.vo)}</Txt>
          </>
        )}
      </g>
    );
    caption = rheo
      ? tr(lang, 'Rhéostat : seule la portion x·R_P est en circuit', 'ريوستات: الجزء x·R_P وحده في الدارة', 'Rheostat: only the x·R_P portion is in circuit')
      : tr(lang, 'Diviseur réglable : le curseur prélève une fraction de E', 'مقسّم قابل للضبط: يأخذ المزلق جزءاً من E', 'Adjustable divider: the wiper picks off a fraction of E');
  }

  return (
    <div className="lab-diagram-stage rounded-xl border border-slate-800 bg-slate-950 p-3">
      <svg viewBox="0 0 580 290" className="w-full" direction="ltr" role="img" aria-label={caption}>
        {body}
      </svg>
      <div className="mt-1 text-[11px] text-slate-400 text-center">{caption}</div>
    </div>
  );
};
