import React from 'react';
import { Lang, tr } from '../types';
import { DIODES, DiodeSimParams, DiodeSimReadout, fmtA, fmtOhm, fmtV, isLed } from '../utils/diodePhysics';

interface Props {
  params: DiodeSimParams;
  sim: DiodeSimReadout;
  lang: Lang;
}

const WIRE = '#cbd5e1';
const ON = '#818cf8';
const OFF = '#64748b';
const HOT = '#f43f5e';
const AMB = '#fbbf24';

const Wire: React.FC<{ d: string }> = ({ d }) => <path d={d} fill="none" stroke={WIRE} strokeWidth={2} />;
const Dot: React.FC<{ x: number; y: number }> = ({ x, y }) => <circle cx={x} cy={y} r={3.5} fill="#e2e8f0" />;

const Flow: React.FC<{ d: string; flow: number; reverse?: boolean; color?: string }> = ({ d, flow, reverse, color = AMB }) =>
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

/** Diode entre a (anode) et k (cathode) ; corps de 24 px au milieu. */
const Diode: React.FC<{ a: [number, number]; k: [number, number]; color?: string; led?: string; glow?: number; zener?: boolean }> = ({ a, k, color = ON, led, glow = 0, zener }) => {
  const [x1, y1] = a;
  const [x2, y2] = k;
  const L = Math.hypot(x2 - x1, y2 - y1);
  const ang = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  const h = L / 2;
  return (
    <g transform={`translate(${x1},${y1}) rotate(${ang})`}>
      <line x1={0} y1={0} x2={h - 11} y2={0} stroke={WIRE} strokeWidth={2} />
      <line x1={h + 10} y1={0} x2={L} y2={0} stroke={WIRE} strokeWidth={2} />
      {led && glow > 0.02 && <circle cx={h} cy={0} r={20} fill={led} opacity={0.15 + 0.45 * glow} className="ind-glow" />}
      <polygon points={`${h - 10},-11 ${h - 10},11 ${h + 9},0`} fill={led ?? color} stroke={led ? '#e2e8f0' : 'none'} strokeWidth={led ? 1 : 0} />
      {zener ? (
        <path d={`M${h + 15},-16 L${h + 10},-11 L${h + 10},11 L${h + 5},16`} fill="none" stroke={color} strokeWidth={3} />
      ) : (
        <line x1={h + 10} y1={-12} x2={h + 10} y2={12} stroke={led ?? color} strokeWidth={3} />
      )}
      {led && (
        <g stroke={led} strokeWidth={1.8} opacity={0.4 + 0.6 * glow}>
          <line x1={h - 2} y1={-16} x2={h + 6} y2={-26} />
          <line x1={h + 6} y1={-14} x2={h + 14} y2={-24} />
        </g>
      )}
    </g>
  );
};

const ResH: React.FC<{ x1: number; x2: number; y: number; label?: string }> = ({ x1, x2, y, label }) => {
  const w = x2 - x1;
  const pts = Array.from({ length: 7 }, (_, i) => `${x1 + (w * (i + 0.5)) / 7},${y + (i % 2 ? 7 : -7)}`).join(' ');
  return (
    <g>
      <polyline points={`${x1},${y} ${pts} ${x2},${y}`} fill="none" stroke={AMB} strokeWidth={2.5} />
      {label && <Txt x={(x1 + x2) / 2} y={y - 14} anchor="middle" color={AMB} size={12} bold>{label}</Txt>}
    </g>
  );
};

const ResV: React.FC<{ x: number; y1: number; y2: number; label?: string; sub?: string }> = ({ x, y1, y2, label, sub }) => {
  const h = y2 - y1;
  const pts = Array.from({ length: 7 }, (_, i) => `${x + (i % 2 ? 7 : -7)},${y1 + (h * (i + 0.5)) / 7}`).join(' ');
  return (
    <g>
      <polyline points={`${x},${y1} ${pts} ${x},${y2}`} fill="none" stroke={AMB} strokeWidth={2.5} />
      {label && <Txt x={x + 14} y={(y1 + y2) / 2 - 4} color={AMB} size={12} bold>{label}</Txt>}
      {sub && <Txt x={x + 14} y={(y1 + y2) / 2 + 12}>{sub}</Txt>}
    </g>
  );
};

const CapV: React.FC<{ x: number; y1: number; y2: number; label?: string; polar?: boolean }> = ({ x, y1, y2, label, polar = true }) => {
  const m = (y1 + y2) / 2;
  return (
    <g>
      <line x1={x} y1={y1} x2={x} y2={m - 5} stroke={WIRE} strokeWidth={2} />
      <line x1={x} y1={m + 5} x2={x} y2={y2} stroke={WIRE} strokeWidth={2} />
      <line x1={x - 16} y1={m - 5} x2={x + 16} y2={m - 5} stroke="#f472b6" strokeWidth={3} />
      {polar ? <path d={`M${x - 16},${m + 9} Q${x},${m + 2} ${x + 16},${m + 9}`} fill="none" stroke="#f472b6" strokeWidth={3} /> : <line x1={x - 16} y1={m + 5} x2={x + 16} y2={m + 5} stroke="#f472b6" strokeWidth={3} />}
      {polar && <Txt x={x - 20} y={m - 9} anchor="end" color="#f87171" bold>+</Txt>}
      {label && <Txt x={x + 22} y={m + 4} color="#f472b6" size={12} bold>{label}</Txt>}
    </g>
  );
};

const CapH: React.FC<{ x1: number; x2: number; y: number; label?: string }> = ({ x1, x2, y, label }) => {
  const m = (x1 + x2) / 2;
  return (
    <g>
      <line x1={x1} y1={y} x2={m - 5} y2={y} stroke={WIRE} strokeWidth={2} />
      <line x1={m + 5} y1={y} x2={x2} y2={y} stroke={WIRE} strokeWidth={2} />
      <line x1={m - 5} y1={y - 16} x2={m - 5} y2={y + 16} stroke="#f472b6" strokeWidth={3} />
      <line x1={m + 5} y1={y - 16} x2={m + 5} y2={y + 16} stroke="#f472b6" strokeWidth={3} />
      {label && <Txt x={m} y={y - 22} anchor="middle" color="#f472b6" size={12} bold>{label}</Txt>}
    </g>
  );
};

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

const Coil: React.FC<{ x: number; y1: number; y2: number; label?: string; hot?: boolean }> = ({ x, y1, y2, label, hot }) => {
  const n = 4;
  const h = (y2 - y1) / n;
  const d = Array.from({ length: n }, (_, i) => `M${x},${y1 + i * h} a${h / 2},${h / 2} 0 0 1 0,${h}`).join(' ');
  return (
    <g>
      <path d={d} fill="none" stroke={hot ? HOT : '#a78bfa'} strokeWidth={2.5} />
      {label && <Txt x={x + 22} y={(y1 + y2) / 2 + 4} color="#a78bfa" size={12} bold>{label}</Txt>}
    </g>
  );
};

export const DiodeSchematic: React.FC<Props> = ({ params: p, sim, lang }) => {
  const v = sim.v;
  const flow = sim.flow;
  const dColor = sim.conducting ? ON : OFF;
  let body: React.ReactNode;
  let caption: string;

  if (p.topology === 'dc') {
    const rev = p.sourceV < 0;
    const led = isLed(p.diode) ? DIODES[p.diode].led : undefined;
    body = (
      <g>
        <Battery x={80} y1={60} y2={240} label={`${Math.abs(p.sourceV)} V`} flip={rev} />
        <Wire d="M80,60 L150,60" />
        <ResH x1={150} x2={260} y={60} label={`R = ${fmtOhm(p.resistanceOhm)}`} />
        <Wire d="M260,60 L380,60 L380,100" />
        <Diode a={[380, 100]} k={[380, 200]} color={dColor} led={led} glow={sim.glow} />
        <Wire d="M380,200 L380,240 L80,240" />
        <Flow d="M80,60 L380,60 L380,240 L80,240" flow={flow} reverse={rev} />
        <Txt x={410} y={140} color={dColor} size={13} bold>V_D = {fmtV(v.vd)}</Txt>
        <Txt x={410} y={160}>I = {fmtA(Math.abs(v.i))}</Txt>
        <Txt x={410} y={180}>{p.diode} · {p.tempC} °C</Txt>
        <Txt x={205} y={92} anchor="middle">U_R = {fmtV(Math.abs(v.i) * p.resistanceOhm)}</Txt>
        <Txt x={392} y={96} color="#94a3b8" size={10}>A</Txt>
        <Txt x={392} y={212} color="#94a3b8" size={10}>K</Txt>
      </g>
    );
    caption = rev
      ? tr(lang, 'Polarisation inverse : la diode bloque, toute la tension est à ses bornes', 'انحياز عكسي: يحجب الدايود ويكون كل الجهد بين طرفيه', 'Reverse bias: the diode blocks and holds the whole voltage')
      : tr(lang, 'Polarisation directe : I = (E − V_F) / R', 'انحياز مباشر: I = (E − V_F) / R', 'Forward bias: I = (E − V_F) / R');
  } else if (p.topology === 'rectifier') {
    const cap = p.capUF > 0;
    const xC = 400;
    const xL = 490;
    const outRails = (yTop: number, yBot: number, x0: number) => (
      <>
        <Wire d={`M${x0},${yTop} L${xL},${yTop} L${xL},${yTop + 50}`} />
        <ResV x={xL} y1={yTop + 50} y2={yBot - 50} label="R_L" sub={fmtOhm(p.loadOhm)} />
        <Wire d={`M${xL},${yBot - 50} L${xL},${yBot} L${x0},${yBot}`} />
        {cap && (
          <>
            <Wire d={`M${xC},${yTop} L${xC},${(yTop + yBot) / 2 - 25}`} />
            <CapV x={xC} y1={(yTop + yBot) / 2 - 25} y2={(yTop + yBot) / 2 + 25} label={`${p.capUF} µF`} />
            <Wire d={`M${xC},${(yTop + yBot) / 2 + 25} L${xC},${yBot}`} />
            <Dot x={xC} y={yTop} />
            <Dot x={xC} y={yBot} />
          </>
        )}
        <Txt x={xL - 10} y={yTop - 10} anchor="end" color={ON} size={13} bold>V_moy = {fmtV(v.vdc)}</Txt>
      </>
    );
    if (p.rectMode === 'half') {
      body = (
        <g>
          <AcSource x={60} y1={60} y2={240} label={`V̂ ${p.amplitudeV} V`} />
          <Wire d="M60,60 L150,60" />
          <Diode a={[150, 60]} k={[250, 60]} color={dColor} />
          <Wire d="M250,60 L300,60" />
          <Wire d="M60,240 L300,240" />
          {outRails(60, 240, 300)}
          <Flow d={`M60,60 L${xL},60 L${xL},240 L60,240`} flow={flow} />
          <Txt x={200} y={36} anchor="middle" color={ON}>D1 · PIV {fmtV(v.piv)}</Txt>
        </g>
      );
    } else if (p.rectMode === 'bridge') {
      const L: [number, number] = [150, 150];
      const R: [number, number] = [270, 150];
      const T: [number, number] = [210, 90];
      const B: [number, number] = [210, 210];
      body = (
        <g>
          <AcSource x={60} y1={60} y2={240} label={`V̂ ${p.amplitudeV} V`} />
          <Wire d="M60,60 L120,60 L120,150 L150,150" />
          <Wire d="M60,240 L100,240 L100,275 L300,275 L300,150 L270,150" />
          <Diode a={L} k={T} color={dColor} />
          <Diode a={R} k={T} color={dColor} />
          <Diode a={B} k={L} color={dColor} />
          <Diode a={B} k={R} color={dColor} />
          <Wire d="M210,90 L210,60 L330,60" />
          <Wire d="M210,210 L210,240 L330,240" />
          {[L, R, T, B].map(([x, y], i) => (
            <Dot key={i} x={x} y={y} />
          ))}
          {outRails(60, 240, 330)}
          <Flow d={`M210,60 L${xL},60 L${xL},240 L210,240`} flow={flow} />
          <Flow d="M60,60 L120,60 L120,150 L150,150 L210,90" flow={flow * 0.6} />
          <Flow d="M210,210 L270,150 L300,150 L300,275 L100,275 L100,240 L60,240" flow={flow * 0.6} />
          <Txt x={210} y={160} anchor="middle" color="#94a3b8" size={10}>D1–D4</Txt>
        </g>
      );
    } else {
      body = (
        <g>
          <AcSource x={60} y1={60} y2={150} label={`V̂ ${p.amplitudeV} V`} />
          <AcSource x={60} y1={150} y2={240} label={`V̂ ${p.amplitudeV} V`} />
          <Wire d="M60,60 L130,60" />
          <Diode a={[130, 60]} k={[220, 60]} color={dColor} />
          <Wire d="M220,60 L260,60 L260,150" />
          <Wire d="M60,240 L130,240" />
          <Diode a={[130, 240]} k={[220, 240]} color={dColor} />
          <Wire d="M220,240 L260,240 L260,150 L330,150 L330,90" />
          <Wire d="M60,150 L30,150 L30,275 L330,275" />
          <Dot x={260} y={150} />
          <Dot x={60} y={150} />
          {outRails(90, 275, 330)}
          <Flow d={`M330,90 L${xL},90 L${xL},275 L30,275`} flow={flow} />
          <Txt x={175} y={36} anchor="middle" color={ON}>D1 · PIV {fmtV(v.piv)}</Txt>
          <Txt x={22} y={145} anchor="end" color="#94a3b8" size={10}>CT</Txt>
        </g>
      );
    }
    caption = tr(lang, `Redresseur · V̂ = ${fmtV(v.vpk)} · ondulation ${fmtV(v.ripple)}`, `مقوّم · V̂ = ${fmtV(v.vpk)} · تموّج ${fmtV(v.ripple)}`, `Rectifier · V̂ = ${fmtV(v.vpk)} · ripple ${fmtV(v.ripple)}`);
  } else if (p.topology === 'clipper') {
    const clampK = p.clipKind === 'clamp';
    body = (
      <g>
        <AcSource x={60} y1={60} y2={240} label={`v̂ ${p.amplitudeV} V`} />
        <Wire d="M60,60 L140,60" />
        {clampK ? <CapH x1={140} x2={240} y={60} label="C" /> : <ResH x1={140} x2={240} y={60} label={`R = ${fmtOhm(p.resistanceOhm)}`} />}
        <Wire d="M240,60 L500,60" />
        <Wire d="M300,60 L300,100" />
        <Diode a={[300, 100]} k={[300, 180]} color={dColor} />
        {p.clipKind === 'biased' ? (
          <>
            <Battery x={300} y1={180} y2={240} label={`V_ref ${p.biasV.toFixed(1)} V`} />
          </>
        ) : (
          <Wire d="M300,180 L300,240" />
        )}
        {p.clipKind === 'antiparallel' && (
          <>
            <Wire d="M370,60 L370,100" />
            <Diode a={[370, 180]} k={[370, 100]} color={dColor} />
            <Wire d="M370,180 L370,240" />
            <Dot x={370} y={60} />
          </>
        )}
        {clampK && (
          <>
            <Wire d="M430,60 L430,100" />
            <ResV x={430} y1={100} y2={200} label="R_L" sub={fmtOhm(p.resistanceOhm)} />
            <Wire d="M430,200 L430,240" />
            <Dot x={430} y={60} />
          </>
        )}
        <Wire d="M60,240 L500,240" />
        <Dot x={300} y={60} />
        <circle cx={500} cy={60} r={4} fill="none" stroke="#e2e8f0" strokeWidth={2} />
        <circle cx={500} cy={240} r={4} fill="none" stroke="#e2e8f0" strokeWidth={2} />
        <Txt x={510} y={64} color={ON} size={12} bold>v_out</Txt>
        <Txt x={500} y={150} anchor="end" color={ON}>{fmtV(v.vmin)} … {fmtV(v.vmax)}</Txt>
        <Flow d="M60,60 L300,60 L300,240 L60,240" flow={sim.conducting ? flow : 0} />
      </g>
    );
    caption = clampK
      ? tr(lang, 'Verrouillage : C se charge à V̂ − V_F et décale le signal', 'تثبيت المستوى: يُشحن C إلى V̂ − V_F ويزيح الإشارة', 'Clamp: C charges to V̂ − V_F and shifts the signal')
      : tr(lang, 'Écrêteur : les diodes dérivent l’excédent dans R', 'قاصّ: تحوّل الدايودات الفائض إلى R', 'Clipper: the diodes divert the excess into R');
  } else {
    const on = p.switchOn;
    const fb = !on && p.flyback !== 'none';
    body = (
      <g>
        <Battery x={60} y1={50} y2={260} label={`${p.sourceV} V`} />
        <Wire d="M60,50 L300,50 L300,70" />
        <Coil x={300} y1={70} y2={150} label={`L = ${p.coilmH >= 1000 ? `${p.coilmH / 1000} H` : `${p.coilmH} mH`}`} hot={!on && p.flyback === 'none'} />
        <Wire d="M300,150 L300,195" />
        {/* NPN */}
        <circle cx={300} cy={215} r={22} fill="none" stroke={on ? '#fde047' : p.flyback === 'none' ? HOT : OFF} strokeWidth={2} />
        <line x1={292} y1={202} x2={292} y2={228} stroke="#e2e8f0" strokeWidth={3} />
        <Wire d="M300,195 L292,207" />
        <Wire d="M292,223 L300,235 L300,260" />
        <Wire d="M200,215 L292,215" />
        <Txt x={196} y={219} anchor="end" color={on ? '#fde047' : OFF}>{on ? 'IN = 5 V' : 'IN = 0'}</Txt>
        <Txt x={330} y={220}>BC337</Txt>
        <Wire d="M60,260 L300,260" />
        <Dot x={300} y={170} />
        <Dot x={300} y={50} />
        {p.flyback !== 'none' && (
          <>
            <Wire d="M300,170 L400,170" />
            <Wire d="M300,50 L400,50" />
            {p.flyback === 'diode' ? (
              <Diode a={[400, 170]} k={[400, 50]} color={fb ? ON : OFF} />
            ) : (
              <>
                <Diode a={[400, 170]} k={[400, 110]} color={fb ? ON : OFF} />
                <Diode a={[400, 50]} k={[400, 110]} color={fb ? ON : OFF} zener />
              </>
            )}
            <Txt x={420} y={114} color={fb ? ON : OFF} size={12} bold>{p.flyback === 'zener' ? 'D1 + Z 24 V' : 'D1'}</Txt>
          </>
        )}
        {on && <Flow d="M60,50 L300,50 L300,260 L60,260" flow={flow} />}
        {fb && <Flow d="M300,70 L300,170 L400,170 L400,50 L300,50 L300,70" flow={0.6} />}
        <Txt x={330} y={185} color={p.flyback === 'none' && !on ? HOT : ON} size={12} bold>
          v_CE {on ? '≈ 0,1 V' : `max = ${fmtV(v.vPeak)}`}
        </Txt>
      </g>
    );
    caption = on
      ? tr(lang, 'Transistor passant : le courant s’établit dans la bobine', 'الترانزستور مارّ: يستقرّ التيار في الوشيعة', 'Transistor on: current builds up in the coil')
      : p.flyback === 'none'
        ? tr(lang, 'Coupure sans diode : la bobine force la tension jusqu’au claquage', 'قطع بدون دايود: تدفع الوشيعة الجهد حتى الانهيار', 'Turn-off without a diode: the coil forces the voltage to breakdown')
        : tr(lang, 'Coupure : le courant de la bobine tourne dans la diode', 'القطع: يدور تيار الوشيعة في الدايود', 'Turn-off: the coil current circulates through the diode');
  }

  return (
    <div className="lab-diagram-stage rounded-xl border border-slate-800 bg-slate-950 p-3">
      <svg viewBox="0 0 580 290" className="w-full" direction="ltr" role="img" aria-label={caption}>
        {body}
      </svg>
      <div className="mt-1 text-[11px] text-slate-300 text-center">{caption}</div>
    </div>
  );
};
