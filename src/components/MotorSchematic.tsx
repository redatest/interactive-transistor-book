import React from 'react';
import { Lang, tr } from '../types';
import { BLDC_SECTORS, bldcSector, CMD_INFO, KIND_INFO, MotorKind, MotorSimParams, MotorSimReadout, STAGE_INFO, stageCmd } from '../utils/motorPhysics';

interface Props {
  params: MotorSimParams;
  sim: MotorSimReadout;
  lang: Lang;
}

const WIRE = '#cbd5e1';
const ORANGE = '#fb923c';
const PH = ['#fb923c', '#38bdf8', '#a78bfa'];
const N_COL = '#f87171';
const S_COL = '#60a5fa';
const CX = 430;
const CY = 150;
const RS = 92;

// ---------------------------------------------------------------- primitives
const Wire: React.FC<{ d: string }> = ({ d }) => <path d={d} fill="none" stroke={WIRE} strokeWidth={2} />;

const Flow: React.FC<{ d: string; flow: number; color?: string }> = ({ d, flow, color = '#fbbf24' }) =>
  flow > 0.01 ? (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={3}
      strokeDasharray="4 14"
      strokeLinecap="round"
      className="ind-flow"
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
      <Txt x={x - 22} y={m - 10} anchor="end" color="#f87171" size={13} bold>
        +
      </Txt>
      {label && (
        <Txt x={x + 22} y={m + 4} anchor="start">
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
        <Txt x={(x1 + x2) / 2} y={y + 22} anchor="middle">
          {sub}
        </Txt>
      )}
    </g>
  );
};

const Box: React.FC<{ x: number; y: number; w: number; h: number; title: string; sub?: string; color?: string }> = ({ x, y, w, h, title, sub, color = ORANGE }) => (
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

/** Visual period of the spinning rotor (s); null = still. */
const spinDur = (rpm: number) => (Math.abs(rpm) < 1 ? null : Math.max(0.5, Math.min(12, 9000 / Math.abs(rpm))));

const Spin: React.FC<{ rpm: number; cx?: number; cy?: number; children: React.ReactNode }> = ({ rpm, cx = CX, cy = CY, children }) => {
  const dur = spinDur(rpm);
  return (
    <g
      className={dur ? 'ind-spin' : undefined}
      style={dur ? { transformBox: 'view-box', transformOrigin: `${cx}px ${cy}px`, animationDuration: `${dur.toFixed(2)}s`, animationDirection: rpm < 0 ? 'reverse' : 'normal' } : undefined}
    >
      {children}
    </g>
  );
};

// ---------------------------------------------------------------- stators
const StatorRing: React.FC = () => <circle cx={CX} cy={CY} r={RS} fill="#111827" stroke="#475569" strokeWidth={6} />;

const PmStator: React.FC = () => (
  <g>
    <StatorRing />
    <path d={`M${CX - RS + 4},${CY - 50} A${RS - 4},${RS - 4} 0 0 0 ${CX - RS + 4},${CY + 50} L${CX - 62},${CY + 40} A62,62 0 0 1 ${CX - 62},${CY - 40} Z`} fill={N_COL} opacity={0.85} />
    <path d={`M${CX + RS - 4},${CY - 50} A${RS - 4},${RS - 4} 0 0 1 ${CX + RS - 4},${CY + 50} L${CX + 62},${CY + 40} A62,62 0 0 0 ${CX + 62},${CY - 40} Z`} fill={S_COL} opacity={0.85} />
    <Txt x={CX - 76} y={CY + 5} anchor="middle" color="#0f172a" size={14} bold>
      N
    </Txt>
    <Txt x={CX + 76} y={CY + 5} anchor="middle" color="#0f172a" size={14} bold>
      S
    </Txt>
  </g>
);

const ThreePhaseStator: React.FC<{ active?: [number, number] }> = ({ active }) => {
  const slots = ['A', "C'", 'B', "A'", 'C', "B'"];
  return (
    <g>
      <StatorRing />
      {slots.map((s, i) => {
        const a = (i * 60 - 90) * (Math.PI / 180);
        const ph = 'ACB'.indexOf(s[0]);
        const phase = [0, 2, 1][i % 3];
        const on = active ? active.includes(phase) : true;
        const x = CX + (RS - 14) * Math.cos(a);
        const y = CY + (RS - 14) * Math.sin(a);
        return (
          <g key={s}>
            <circle cx={x} cy={y} r={10} fill={PH[ph]} opacity={on ? 0.95 : 0.25} />
            <Txt x={x} y={y + 4} anchor="middle" color="#0f172a" size={10} bold>
              {s}
            </Txt>
          </g>
        );
      })}
    </g>
  );
};

// ---------------------------------------------------------------- rotors
const DcRotor: React.FC = () => (
  <g>
    <circle cx={CX} cy={CY} r={54} fill="#1f2937" stroke="#94a3b8" strokeWidth={2} />
    {[0, 60, 120].map((a) => (
      <rect key={a} x={CX - 46} y={CY - 5} width={92} height={10} rx={3} fill="#b45309" transform={`rotate(${a} ${CX} ${CY})`} />
    ))}
    <circle cx={CX} cy={CY} r={14} fill="#a16207" stroke="#fde68a" strokeWidth={1.5} />
    {[0, 60, 120, 180, 240, 300].map((a) => (
      <line key={a} x1={CX} y1={CY} x2={CX + 14 * Math.cos((a * Math.PI) / 180)} y2={CY + 14 * Math.sin((a * Math.PI) / 180)} stroke="#0f172a" strokeWidth={1.5} />
    ))}
  </g>
);

const CageRotor: React.FC = () => (
  <g>
    <circle cx={CX} cy={CY} r={56} fill="#1f2937" stroke="#94a3b8" strokeWidth={2} />
    {Array.from({ length: 16 }, (_, i) => {
      const a = (i * 360) / 16;
      return <rect key={i} x={CX + 44} y={CY - 4} width={9} height={8} rx={2} fill="#d97706" transform={`rotate(${a} ${CX} ${CY})`} />;
    })}
    <circle cx={CX} cy={CY} r={8} fill="#475569" />
    <line x1={CX} y1={CY} x2={CX} y2={CY - 40} stroke="#e2e8f0" strokeWidth={2} />
  </g>
);

const MagnetRotor: React.FC<{ r?: number }> = ({ r = 50 }) => (
  <g>
    <path d={`M${CX},${CY - r} A${r},${r} 0 0 1 ${CX},${CY + r} Z`} fill={N_COL} />
    <path d={`M${CX},${CY - r} A${r},${r} 0 0 0 ${CX},${CY + r} Z`} fill={S_COL} />
    <Txt x={CX + r / 2} y={CY + 5} anchor="middle" color="#0f172a" size={14} bold>
      N
    </Txt>
    <Txt x={CX - r / 2} y={CY + 5} anchor="middle" color="#0f172a" size={14} bold>
      S
    </Txt>
  </g>
);

const FanRotor: React.FC = () => (
  <g>
    <circle cx={CX} cy={CY} r={62} fill="#0b1220" />
    {[0, 120, 240].map((a) => (
      <path key={a} d={`M${CX},${CY} q30,-55 8,-60 q-24,-2 -8,60 z`} fill="#38bdf8" opacity={0.85} transform={`rotate(${a} ${CX} ${CY})`} />
    ))}
    <circle cx={CX} cy={CY} r={10} fill="#e2e8f0" />
  </g>
);

const StepRotor: React.FC = () => (
  <g>
    <circle cx={CX} cy={CY} r={48} fill="#1f2937" stroke="#94a3b8" strokeWidth={2} />
    {Array.from({ length: 25 }, (_, i) => (
      <rect key={i} x={CX - 3} y={CY - 52} width={6} height={8} fill="#94a3b8" transform={`rotate(${i * 14.4} ${CX} ${CY})`} />
    ))}
    <polygon points={`${CX},${CY - 40} ${CX - 8},${CY - 18} ${CX + 8},${CY - 18}`} fill="#34d399" />
    <circle cx={CX} cy={CY} r={7} fill="#475569" />
  </g>
);

const StepStator: React.FC<{ phase: number }> = ({ phase }) => {
  const poles = ['A', 'B', "A'", "B'"];
  return (
    <g>
      <StatorRing />
      {poles.map((pl, i) => {
        const on = i % 2 === phase % 2;
        return (
          <g key={pl} transform={`rotate(${i * 90} ${CX} ${CY})`}>
            <rect x={CX - 14} y={CY - RS + 4} width={28} height={30} rx={3} fill={on ? '#34d399' : '#334155'} />
            <Txt x={CX} y={CY - RS + 24} anchor="middle" color="#0f172a" size={11} bold>
              {pl}
            </Txt>
          </g>
        );
      })}
    </g>
  );
};

const MotorTag: React.FC<{ title: string; sub?: string }> = ({ title, sub }) => (
  <g>
    <Txt x={CX} y={CY + RS + 22} anchor="middle" color={ORANGE} size={12} bold>
      {title}
    </Txt>
    {sub && (
      <Txt x={CX} y={CY + RS + 38} anchor="middle" size={11}>
        {sub}
      </Txt>
    )}
  </g>
);

// ---------------------------------------------------------------- scenes
const DcScene: React.FC<Props & { pwm?: boolean }> = ({ params, sim, lang, pwm }) => {
  const top = 50;
  const bot = 250;
  const loop = `M40,${top} L${CX - RS - 10},${top} L${CX - RS - 10},${CY - 20} M${CX - RS - 10},${CY + 20} L${CX - RS - 10},${bot} L40,${bot}`;
  return (
    <g>
      <Battery x={40} y1={top} y2={bot} label={sim.labels.U} />
      <Wire d={`M40,${top} L${pwm ? 110 : 90},${top}`} />
      {pwm ? (
        <g>
          <Box x={110} y={top - 22} w={80} h={44} title={tr(lang, 'Transistor', 'ترانزستور', 'Switch')} sub={sim.labels.alpha} />
          <path d={`M122,${top + 34} h8 v-10 h${16 * params.duty} v10 h${16 * (1 - params.duty)} v-10 h${16 * params.duty} v10 h${16 * (1 - params.duty)}`} fill="none" stroke="#fbbf24" strokeWidth={1.5} />
          <Wire d={`M190,${top} L${CX - RS - 10},${top}`} />
          {/* freewheel diode */}
          <Wire d={`M290,${top} L290,${CY - 12}`} />
          <polygon points={`282,${CY + 6} 298,${CY + 6} 290,${CY - 8}`} fill="#34d399" />
          <line x1={281} y1={CY - 9} x2={299} y2={CY - 9} stroke="#34d399" strokeWidth={2.5} />
          <Wire d={`M290,${CY + 6} L290,${bot}`} />
          <Txt x={276} y={CY + 2} anchor="end" color="#34d399" size={10}>
            D
          </Txt>
        </g>
      ) : (
        <>
          <ResH x1={90} x2={180} y={top} label="R" sub={sim.labels.R} />
          <Wire d={`M180,${top} L${CX - RS - 10},${top}`} />
        </>
      )}
      <Wire d={`M${CX - RS - 10},${top} L${CX - RS - 10},${CY - 20} L${CX - 60},${CY - 20}`} />
      <Wire d={`M${CX - RS - 10},${CY + 20} L${CX - RS - 10},${bot} L40,${bot}`} />
      <Wire d={`M${CX - RS - 10},${CY + 20} L${CX - 60},${CY + 20}`} />
      <Flow d={loop} flow={sim.flow} />
      <PmStator />
      <Spin rpm={sim.speedRpm}>
        <DcRotor />
      </Spin>
      <Txt x={CX - RS - 16} y={CY + 4} anchor="end" color="#fbbf24" size={11} bold>
        E
      </Txt>
      <MotorTag title={`${sim.labels.n}`} sub={`I = ${sim.labels.I} · E = ${sim.labels.E}`} />
    </g>
  );
};

const AcScene: React.FC<Props & { rotor: 'cage' | 'magnet' | 'fan'; drive?: string }> = ({ params, sim, lang, rotor, drive }) => {
  const ys = [CY - 40, CY, CY + 40];
  const ns = (60 * params.freqHz) / params.polePairs;
  return (
    <g>
      {drive ? (
        <Box x={20} y={CY - 60} w={120} h={120} title={tr(lang, 'Variateur', 'المغيّر', 'Drive')} sub={drive} color="#38bdf8" />
      ) : (
        <Box x={20} y={CY - 60} w={120} h={120} title="3 ~" sub={`${params.phaseV} V · ${params.freqHz} Hz`} color="#38bdf8" />
      )}
      {ys.map((y, i) => (
        <g key={i}>
          <Wire d={`M140,${y} L${CX - RS},${y}`} />
          <Flow d={`M140,${y} L${CX - RS},${y}`} flow={sim.flow} color={PH[i]} />
          <Txt x={150} y={y - 6} color={PH[i]} size={10} bold>
            L{i + 1}
          </Txt>
        </g>
      ))}
      <ThreePhaseStator />
      {/* rotating field arrow (synchronous speed) */}
      <Spin rpm={sim.stalled && rotor === 'magnet' ? 0 : ns}>
        <line x1={CX} y1={CY} x2={CX + RS - 30} y2={CY} stroke="#fde047" strokeWidth={3} strokeDasharray="6 4" />
        <polygon points={`${CX + RS - 24},${CY} ${CX + RS - 36},${CY - 7} ${CX + RS - 36},${CY + 7}`} fill="#fde047" />
        {rotor === 'magnet' && (
          <g transform={`rotate(${-(sim.deltaDeg ?? 0)} ${CX} ${CY})`}>
            <MagnetRotor r={46} />
          </g>
        )}
      </Spin>
      {rotor !== 'magnet' && <Spin rpm={sim.speedRpm}>{rotor === 'fan' ? <FanRotor /> : <CageRotor />}</Spin>}
      <MotorTag
        title={`n = ${sim.labels.n}`}
        sub={rotor === 'magnet' ? `n_s = ${sim.labels.ns} · ${sim.labels.delta}` : `n_s = ${sim.labels.ns ?? ''}`}
      />
    </g>
  );
};

const StepperScene: React.FC<Props> = ({ params, sim, lang }) => {
  const phase = Math.floor((sim.rotorDeg || 0) / 90) % 2;
  return (
    <g>
      <Box x={20} y={CY - 60} w={130} h={120} title={tr(lang, 'Driver', 'المشغّل', 'Driver')} sub={`μ = ${sim.labels.micro}`} color="#34d399" />
      <path d={`M30,${CY + 40} h10 v-12 h8 v12 h10 v-12 h8 v12 h10 v-12 h8 v12 h10`} fill="none" stroke="#fbbf24" strokeWidth={1.5} />
      <Txt x={85} y={CY + 56} anchor="middle" size={10}>
        STEP {sim.labels.f}
      </Txt>
      {['A', 'B'].map((ph, i) => (
        <g key={ph}>
          <Wire d={`M150,${CY - 30 + i * 60} L${CX - RS},${CY - 30 + i * 60}`} />
          <Flow d={`M150,${CY - 30 + i * 60} L${CX - RS},${CY - 30 + i * 60}`} flow={sim.stalled ? 0.2 : 0.7} color="#34d399" />
          <Txt x={160} y={CY - 36 + i * 60} color="#34d399" size={10} bold>
            {ph}
          </Txt>
        </g>
      ))}
      <StepStator phase={phase} />
      <Spin rpm={sim.speedRpm}>
        <StepRotor />
      </Spin>
      <MotorTag title={`α = ${sim.labels.alpha}`} sub={`n = ${sim.labels.n}${sim.stalled ? ' ✗' : ''}`} />
      {params.loadNm > 0 && (
        <Txt x={CX + RS + 4} y={CY - RS + 8} anchor="end" color={sim.stalled ? '#f43f5e' : '#94a3b8'} size={10}>
          T_L = {Math.round(params.loadNm * 1000)} mN·m
        </Txt>
      )}
    </g>
  );
};

const BldcScene: React.FC<Props> = ({ params, sim, lang }) => {
  const sector = bldcSector(params.angleDeg);
  const name = BLDC_SECTORS[sector];
  const hi = 'ABC'.indexOf(name[0]);
  const lo = 'ABC'.indexOf(name[3]);
  return (
    <g>
      <Battery x={30} y1={60} y2={240} label={`${params.supplyV} V`} />
      <Wire d="M30,60 L70,60 M30,240 L70,240" />
      <rect x={70} y={44} width={170} height={212} rx={10} fill="#0f172a" stroke="#f472b6" strokeWidth={2} />
      <Txt x={155} y={64} anchor="middle" color="#f472b6" size={12} bold>
        ESC
      </Txt>
      {[0, 1, 2].map((leg) => {
        const x = 100 + leg * 55;
        return (
          <g key={leg}>
            <line x1={x} y1={80} x2={x} y2={232} stroke={WIRE} strokeWidth={1.5} />
            <rect x={x - 11} y={92} width={22} height={34} rx={3} fill={leg === hi ? PH[leg] : '#334155'} />
            <rect x={x - 11} y={176} width={22} height={34} rx={3} fill={leg === lo ? PH[leg] : '#334155'} />
            <Txt x={x} y={114} anchor="middle" color="#0f172a" size={10} bold>
              {'ABC'[leg]}+
            </Txt>
            <Txt x={x} y={198} anchor="middle" color="#0f172a" size={10} bold>
              {'ABC'[leg]}−
            </Txt>
            <Wire d={`M${x},151 L${x + 20},151`} />
          </g>
        );
      })}
      {[0, 1, 2].map((ph) => {
        const y = CY - 40 + ph * 40;
        return (
          <g key={ph}>
            <Wire d={`M240,${y} L${CX - RS},${y}`} />
            <Flow d={`M240,${y} L${CX - RS},${y}`} flow={ph === hi || ph === lo ? sim.flow + 0.2 : 0} color={PH[ph]} />
          </g>
        );
      })}
      <ThreePhaseStator active={[hi, lo]} />
      <Spin rpm={sim.speedRpm}>
        <MagnetRotor r={46} />
      </Spin>
      <MotorTag title={`n = ${sim.labels.n}`} sub={`${tr(lang, 'phases', 'الأطوار', 'phases')} ${name} · I = ${sim.labels.I}`} />
    </g>
  );
};

const HoistScene: React.FC<Props> = ({ params, sim, lang }) => {
  const mx = 110;
  const my = 120;
  return (
    <g>
      <circle cx={mx} cy={my} r={48} fill="#111827" stroke="#475569" strokeWidth={5} />
      <Spin rpm={sim.speedRpm} cx={mx} cy={my}>
        <g transform={`translate(${mx - CX} ${my - CY}) scale(1)`}>
          <circle cx={CX} cy={CY} r={36} fill="#1f2937" stroke="#94a3b8" strokeWidth={2} />
          <line x1={CX - 30} y1={CY} x2={CX + 30} y2={CY} stroke={ORANGE} strokeWidth={4} />
          <line x1={CX} y1={CY - 30} x2={CX} y2={CY + 30} stroke={ORANGE} strokeWidth={4} />
        </g>
      </Spin>
      <Txt x={mx} y={my + 70} anchor="middle" color={ORANGE} size={11} bold>
        M · {sim.labels.n}
      </Txt>
      <line x1={mx + 48} y1={my} x2={230} y2={my} stroke="#94a3b8" strokeWidth={6} />
      <Box x={230} y={my - 34} w={90} h={68} title={tr(lang, 'Réducteur', 'المخفّض', 'Gearbox')} sub={sim.labels.gear} color="#fbbf24" />
      <line x1={320} y1={my} x2={380} y2={my} stroke="#94a3b8" strokeWidth={8} />
      <circle cx={420} cy={my} r={40} fill="#334155" stroke="#94a3b8" strokeWidth={3} />
      <Spin rpm={sim.speedRpm / Math.max(1, params.gear)} cx={420} cy={my}>
        <line x1={380} y1={my} x2={460} y2={my} stroke="#e2e8f0" strokeWidth={2} />
        <line x1={420} y1={my - 40} x2={420} y2={my + 40} stroke="#e2e8f0" strokeWidth={2} />
      </Spin>
      <line x1={460} y1={my} x2={460} y2={230} stroke="#e2e8f0" strokeWidth={2} strokeDasharray="5 3" className="ind-flow-rev" style={{ animationDuration: '1.4s' }} />
      <rect x={430} y={230} width={60} height={46} rx={4} fill="#78350f" stroke={ORANGE} strokeWidth={2} />
      <Txt x={460} y={258} anchor="middle" color="#fde68a" size={12} bold>
        {sim.labels.m}
      </Txt>
      <Txt x={500} y={190} color="#94a3b8" size={11}>
        ↑ {sim.labels.v}
      </Txt>
      <Txt x={30} y={250} size={11}>
        P = {sim.labels.P}
      </Txt>
    </g>
  );
};

// ---------------------------------------------------------------- étages de puissance (ch. 11)
type SwState = 'on' | 'pwm' | 'pwmN' | 'off';
const SW_COL: Record<SwState, string> = { on: '#34d399', pwm: '#fbbf24', pwmN: '#38bdf8', off: '#94a3b8' };

/** MOSFET N stylisé (vertical) : drain en haut (y1), source en bas (y2). */
const Fet: React.FC<{ x: number; y1: number; y2: number; name: string; state: SwState; lang: Lang; left?: boolean }> = ({ x, y1, y2, name, state, lang, left }) => {
  const m = (y1 + y2) / 2;
  const c = SW_COL[state];
  const tag = state === 'on' ? tr(lang, 'fermé', 'مغلق', 'on') : state === 'off' ? tr(lang, 'ouvert', 'مفتوح', 'off') : state === 'pwm' ? 'MLI' : 'MLI̅';
  const gx = left ? x + 22 : x - 22;
  return (
    <g>
      <line x1={x} y1={y1} x2={x} y2={m - 16} stroke={WIRE} strokeWidth={2} />
      <line x1={x} y1={m + 16} x2={x} y2={y2} stroke={WIRE} strokeWidth={2} />
      <line x1={x} y1={m - 16} x2={x} y2={m + 16} stroke={c} strokeWidth={state === 'off' ? 2 : 4} strokeDasharray={state === 'off' ? '4 4' : undefined} />
      <line x1={gx} y1={m - 14} x2={gx} y2={m + 14} stroke={c} strokeWidth={2.5} />
      <line x1={gx} y1={m} x2={left ? gx + 14 : gx - 14} y2={m} stroke={c} strokeWidth={2} />
      <rect x={left ? x + 30 : x - 76} y={m - 21} width={46} height={42} rx={6} fill="#0f172a" stroke={c} strokeWidth={1.5} />
      <Txt x={left ? x + 53 : x - 53} y={m - 5} anchor="middle" color={c} size={12} bold>
        {name}
      </Txt>
      <Txt x={left ? x + 53 : x - 53} y={m + 12} anchor="middle" color={c} size={10}>
        {tag}
      </Txt>
    </g>
  );
};

/** Diode verticale : anode en bas, cathode en haut. */
const DiodeV: React.FC<{ x: number; y1: number; y2: number }> = ({ x, y1, y2 }) => {
  const m = (y1 + y2) / 2;
  return (
    <g>
      <line x1={x} y1={y1} x2={x} y2={m - 9} stroke={WIRE} strokeWidth={2} />
      <line x1={x} y1={m + 7} x2={x} y2={y2} stroke={WIRE} strokeWidth={2} />
      <polygon points={`${x - 9},${m + 7} ${x + 9},${m + 7} ${x},${m - 8}`} fill="#34d399" />
      <line x1={x - 10} y1={m - 9} x2={x + 10} y2={m - 9} stroke="#34d399" strokeWidth={2.5} />
      <Txt x={x + 14} y={m + 4} color="#34d399" size={11} bold>
        D1
      </Txt>
    </g>
  );
};

const MotorSym: React.FC<{ cx: number; cy: number; rpm: number; label: string }> = ({ cx, cy, rpm, label }) => (
  <g>
    <circle cx={cx} cy={cy} r={24} fill="#1f2937" stroke={ORANGE} strokeWidth={2.5} />
    <Spin rpm={rpm} cx={cx} cy={cy}>
      <line x1={cx - 16} y1={cy} x2={cx + 16} y2={cy} stroke={ORANGE} strokeWidth={3} />
      <line x1={cx} y1={cy - 16} x2={cx} y2={cy + 16} stroke={ORANGE} strokeWidth={3} />
    </Spin>
    <Txt x={cx} y={cy + 5} anchor="middle" color="#fde68a" size={14} bold>
      M
    </Txt>
    <Txt x={cx + 30} y={cy + 4} color={ORANGE} size={11} bold>
      {label}
    </Txt>
  </g>
);

const StageScene: React.FC<Props> = ({ params, sim, lang }) => {
  const top = 40;
  const bot = 262;
  const cmd = stageCmd(params);
  const run = cmd === 'fwd' || cmd === 'rev';
  const fl = Math.max(0.25, sim.flow);
  const ON = '#fbbf24';
  const FW = '#38bdf8';
  const BR = '#fb923c';
  const rails = (
    <g>
      <line x1={40} y1={top} x2={520} y2={top} stroke="#f87171" strokeWidth={2.5} />
      <line x1={40} y1={bot} x2={520} y2={bot} stroke="#94a3b8" strokeWidth={2.5} />
      <Txt x={44} y={top - 8} color="#f87171" size={12} bold>
        +U = {sim.labels.U}
      </Txt>
      <Txt x={44} y={bot + 16} color="#94a3b8" size={11}>
        0 V
      </Txt>
    </g>
  );
  const legend = (
    <g>
      {run && (
        <>
          <line x1={360} y1={bot + 22} x2={378} y2={bot + 22} stroke={ON} strokeWidth={3} />
          <Txt x={382} y={bot + 26} size={10}>
            αT
          </Txt>
          <line x1={410} y1={bot + 22} x2={428} y2={bot + 22} stroke={FW} strokeWidth={3} />
          <Txt x={432} y={bot + 26} size={10}>
            {tr(lang, 'roue libre', 'عجلة حرّة', 'freewheel')}
          </Txt>
        </>
      )}
      {cmd === 'brake' && (
        <>
          <line x1={410} y1={bot + 22} x2={428} y2={bot + 22} stroke={BR} strokeWidth={3} />
          <Txt x={432} y={bot + 26} size={10}>
            {tr(lang, 'freinage', 'كبح', 'braking')}
          </Txt>
        </>
      )}
    </g>
  );
  const st = params.stage;
  let body: React.ReactNode;
  if (st === 'low' || st === 'high') {
    const x = 260;
    const dx = 380;
    const node = st === 'low' ? 185 : 115;
    const mY = st === 'low' ? 112 : 188;
    const qS: SwState = run ? 'pwm' : 'off';
    body = (
      <g>
        {st === 'low' ? (
          <>
            <Wire d={`M${x},${top} L${x},${mY - 24}`} />
            <Wire d={`M${x},${mY + 24} L${x},${node}`} />
            <Fet x={x} y1={node} y2={bot} name="Q1" state={qS} lang={lang} />
            <Wire d={`M${x},${node} L${dx},${node}`} />
            <Wire d={`M${x},${top} L${dx},${top}`} />
            <DiodeV x={dx} y1={top} y2={node} />
            {run && <Flow d={`M${x},${top} L${x},${node} L${x},${bot}`} flow={fl} color={ON} />}
            {run && <Flow d={`M${x},${top + 4} L${x},${node} L${dx},${node} L${dx},${top + 4} L${x},${top + 4}`} flow={fl * (1 - params.duty)} color={FW} />}
          </>
        ) : (
          <>
            <Fet x={x} y1={top} y2={node} name="Q1" state={qS} lang={lang} />
            <Wire d={`M${x},${node} L${x},${mY - 24}`} />
            <Wire d={`M${x},${mY + 24} L${x},${bot}`} />
            <Wire d={`M${x},${node} L${dx},${node}`} />
            <Wire d={`M${x},${bot} L${dx},${bot}`} />
            <DiodeV x={dx} y1={node} y2={bot} />
            {run && <Flow d={`M${x},${top} L${x},${node} L${x},${bot}`} flow={fl} color={ON} />}
            {run && <Flow d={`M${dx},${bot - 4} L${dx},${node} L${x},${node} L${x},${bot - 4} L${dx},${bot - 4}`} flow={fl * (1 - params.duty)} color={FW} />}
          </>
        )}
        <MotorSym cx={x} cy={mY} rpm={sim.speedRpm} label={sim.labels.n} />
        <Txt x={dx + 30} y={st === 'low' ? 80 : 230} color="#94a3b8" size={11}>
          {st === 'low' ? tr(lang, 'source à 0 V', 'المنبع عند 0 V', 'source at 0 V') : tr(lang, 'source → U', 'المنبع ← U', 'source → U')}
        </Txt>
        <Txt x={dx + 30} y={st === 'low' ? 96 : 246} color={st === 'low' ? '#34d399' : '#fbbf24'} size={11} bold>
          {sim.labels.gate}
        </Txt>
      </g>
    );
  } else if (st === 'half') {
    const x = 200;
    const node = 150;
    const mx = 380;
    const q1: SwState = run ? 'pwm' : 'off';
    const q2: SwState = run ? 'pwmN' : cmd === 'brake' ? 'on' : 'off';
    body = (
      <g>
        <Fet x={x} y1={top} y2={node} name="Q1" state={q1} lang={lang} />
        <Fet x={x} y1={node} y2={bot} name="Q2" state={q2} lang={lang} />
        <Wire d={`M${x},${node} L${mx},${node} L${mx},${node + 26}`} />
        <Wire d={`M${mx},${node + 74} L${mx},${bot}`} />
        <MotorSym cx={mx} cy={node + 50} rpm={sim.speedRpm} label={sim.labels.n} />
        {run && <Flow d={`M${x},${top} L${x},${node} L${mx},${node} L${mx},${bot}`} flow={fl} color={ON} />}
        {run && <Flow d={`M${x + 4},${bot} L${x + 4},${node + 4} L${mx - 4},${node + 4} L${mx - 4},${bot - 4} L${x + 4},${bot - 4}`} flow={fl * (1 - params.duty)} color={FW} />}
        {cmd === 'brake' && <Flow d={`M${mx},${bot - 4} L${mx},${node} L${x},${node} L${x},${bot - 4} L${mx},${bot - 4}`} flow={0.8} color={BR} />}
        <Txt x={x + 20} y={node - 8} color="#94a3b8" size={10}>
          {tr(lang, `temps mort ${params.deadTimeNs} ns`, `زمن ميت ${params.deadTimeNs} ns`, `dead time ${params.deadTimeNs} ns`)}
        </Txt>
      </g>
    );
  } else {
    const xl = 150;
    const xr = 410;
    const node = 150;
    const fwd = cmd === 'fwd';
    const rev = cmd === 'rev';
    const brake = cmd === 'brake';
    const s1: SwState = fwd ? 'pwm' : 'off';
    const s2: SwState = rev ? 'pwm' : 'off';
    const s3: SwState = fwd ? 'pwmN' : rev || brake ? 'on' : 'off';
    const s4: SwState = rev ? 'pwmN' : fwd || brake ? 'on' : 'off';
    body = (
      <g>
        <Fet x={xl} y1={top} y2={node} name="Q1" state={s1} lang={lang} />
        <Fet x={xl} y1={node} y2={bot} name="Q3" state={s3} lang={lang} />
        <Fet x={xr} y1={top} y2={node} name="Q2" state={s2} lang={lang} left />
        <Fet x={xr} y1={node} y2={bot} name="Q4" state={s4} lang={lang} left />
        <Wire d={`M${xl},${node} L256,${node}`} />
        <Wire d={`M304,${node} L${xr},${node}`} />
        <MotorSym cx={280} cy={node} rpm={sim.speedRpm} label="" />
        <Txt x={280} y={node + 44} anchor="middle" color={ORANGE} size={11} bold>
          {sim.labels.n}
        </Txt>
        {fwd && <Flow d={`M${xl},${top} L${xl},${node} L${xr},${node} L${xr},${bot}`} flow={fl} color={ON} />}
        {fwd && <Flow d={`M${xl + 4},${bot - 4} L${xl + 4},${node + 4} L${xr - 4},${node + 4} L${xr - 4},${bot - 4} L${xl + 4},${bot - 4}`} flow={fl * (1 - params.duty)} color={FW} />}
        {rev && <Flow d={`M${xr},${top} L${xr},${node} L${xl},${node} L${xl},${bot}`} flow={fl} color={ON} />}
        {rev && <Flow d={`M${xr - 4},${bot - 4} L${xr - 4},${node + 4} L${xl + 4},${node + 4} L${xl + 4},${bot - 4} L${xr - 4},${bot - 4}`} flow={fl * (1 - params.duty)} color={FW} />}
        {brake && <Flow d={`M${xr},${bot - 4} L${xr},${node} L${xl},${node} L${xl},${bot - 4} L${xr},${bot - 4}`} flow={0.8} color={BR} />}
      </g>
    );
  }
  return (
    <g>
      {rails}
      {body}
      {legend}
      <Txt x={516} y={top - 8} anchor="end" color="#e2e8f0" size={12} bold>
        {STAGE_INFO[st].name[lang]} · {CMD_INFO[cmd][lang]}
      </Txt>
    </g>
  );
};

const PrincipleScene: React.FC<Props> = ({ params, sim, lang }) => {
  const cx = 280;
  const cy = 150;
  const r = 70;
  const coils = Math.max(1, Math.round(params.coils));
  const th = (params.angleDeg * Math.PI) / 180;
  // pick the fed coil (largest |sin|)
  let fed = 0;
  let best = -1;
  for (let k = 0; k < coils; k++) {
    const v = Math.abs(Math.sin(th + (k * Math.PI) / coils));
    if (v > best) {
      best = v;
      fed = k;
    }
  }
  const coilAt = (k: number) => {
    const a = th + (k * Math.PI) / coils + Math.PI / 2; // conductor direction (coil plane ⟂ normal)
    return { x1: cx + r * Math.cos(a), y1: cy - r * Math.sin(a), x2: cx - r * Math.cos(a), y2: cy + r * Math.sin(a) };
  };
  const c = coilAt(fed);
  const sinv = Math.sin(th + (fed * Math.PI) / coils);
  // with a commutator the conductor on the "upper-normal" side always carries the same current direction
  const dir = params.commutator ? (sinv >= 0 ? 1 : -1) : 1;
  const fLen = 26 + 18 * Math.min(1, params.coilCurrentA / 5);
  return (
    <g>
      <rect x={40} y={50} width={70} height={200} rx={8} fill={N_COL} opacity={0.85} />
      <rect x={450} y={50} width={70} height={200} rx={8} fill={S_COL} opacity={0.85} />
      <Txt x={75} y={155} anchor="middle" color="#0f172a" size={22} bold>
        N
      </Txt>
      <Txt x={485} y={155} anchor="middle" color="#0f172a" size={22} bold>
        S
      </Txt>
      {[80, 120, 180, 220].map((y) => (
        <g key={y}>
          <line x1={112} y1={y} x2={446} y2={y} stroke="#94a3b8" strokeWidth={1.2} strokeDasharray="6 6" className="ind-flow" style={{ animationDuration: '3s' }} />
          <polygon points={`446,${y} 438,${y - 4} 438,${y + 4}`} fill="#94a3b8" />
        </g>
      ))}
      <Txt x={280} y={44} anchor="middle" color="#cbd5e1" size={11}>
        B = {params.fieldT} T →
      </Txt>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#475569" strokeWidth={1.2} strokeDasharray="3 5" />
      {Array.from({ length: coils }, (_, k) => {
        if (k === fed) return null;
        const o = coilAt(k);
        return <line key={k} x1={o.x1} y1={o.y1} x2={o.x2} y2={o.y2} stroke="#64748b" strokeWidth={3} />;
      })}
      <line x1={c.x1} y1={c.y1} x2={c.x2} y2={c.y2} stroke={ORANGE} strokeWidth={4} />
      {/* conductors: ⊙ (out) and ⊗ (in) */}
      {[
        { x: c.x1, y: c.y1, out: dir > 0 },
        { x: c.x2, y: c.y2, out: dir < 0 },
      ].map((cd, i) => (
        <g key={i}>
          <circle cx={cd.x} cy={cd.y} r={11} fill="#0f172a" stroke="#fde68a" strokeWidth={2} />
          {cd.out ? <circle cx={cd.x} cy={cd.y} r={3} fill="#fde68a" /> : <path d={`M${cd.x - 6},${cd.y - 6} L${cd.x + 6},${cd.y + 6} M${cd.x + 6},${cd.y - 6} L${cd.x - 6},${cd.y + 6}`} stroke="#fde68a" strokeWidth={2} />}
          {params.coilCurrentA > 0 && (
            <g>
              {/* F = I·L × B : out-of-page current in a left→right field is pushed up (screen) */}
              <line x1={cd.x} y1={cd.y} x2={cd.x} y2={cd.y + (cd.out ? -fLen : fLen)} stroke="#34d399" strokeWidth={3} />
              <polygon
                points={cd.out ? `${cd.x},${cd.y - fLen - 8} ${cd.x - 6},${cd.y - fLen} ${cd.x + 6},${cd.y - fLen}` : `${cd.x},${cd.y + fLen + 8} ${cd.x - 6},${cd.y + fLen} ${cd.x + 6},${cd.y + fLen}`}
                fill="#34d399"
              />
            </g>
          )}
        </g>
      ))}
      <Txt x={cx} y={cy + r + 36} anchor="middle" color={ORANGE} size={12} bold>
        F = {sim.labels.F} · T = {sim.cards[2].value}
      </Txt>
      <Txt x={cx} y={cy + r + 52} anchor="middle" size={10}>
        θ = {params.angleDeg}° · {params.commutator ? tr(lang, 'collecteur', 'مع مبدّل', 'commutator') : tr(lang, 'sans collecteur', 'بدون مبدّل', 'no commutator')}
      </Txt>
    </g>
  );
};

const ClassificationScene: React.FC<Props> = ({ params, lang }) => {
  const groups: { title: string; x: number; kinds: MotorKind[] }[] = [
    { title: tr(lang, 'Courant continu', 'تيار مستمر', 'DC supply'), x: 110, kinds: ['dc', 'bldc'] },
    { title: tr(lang, 'Courant alternatif', 'تيار متناوب', 'AC supply'), x: 290, kinds: ['induction', 'synchronous'] },
    { title: tr(lang, 'Moteurs spéciaux', 'محرّكات خاصة', 'Special motors'), x: 460, kinds: ['stepper'] },
  ];
  return (
    <g>
      <Box x={190} y={14} w={180} h={36} title={tr(lang, 'Moteurs électriques', 'المحرّكات الكهربائية', 'Electric motors')} />
      {groups.map((g) => (
        <g key={g.title}>
          <Wire d={`M280,50 L280,66 L${g.x},66 L${g.x},86`} />
          <Box x={g.x - 80} y={86} w={160} h={34} title={g.title} color="#94a3b8" />
          {g.kinds.map((k, i) => {
            const x = g.kinds.length === 1 ? g.x : g.x + (i === 0 ? -45 : 45);
            const sel = params.kind === k;
            return (
              <g key={k}>
                <Wire d={`M${g.x},120 L${g.x},140 L${x},140 L${x},160`} />
                <rect x={x - 42} y={160} width={84} height={58} rx={8} fill={sel ? KIND_INFO[k].color : '#0f172a'} stroke={KIND_INFO[k].color} strokeWidth={2} />
                {KIND_INFO[k].name[lang].split(' (').map((line, j) => (
                  <Txt key={j} x={x} y={184 + j * 15} anchor="middle" color={sel ? '#0f172a' : KIND_INFO[k].color} size={10} bold>
                    {j ? `(${line}` : line}
                  </Txt>
                ))}
              </g>
            );
          })}
        </g>
      ))}
      <Txt x={280} y={248} anchor="middle" color="#94a3b8" size={10}>
        {tr(lang, '* Le BLDC est une machine synchrone à aimants, alimentée en continu via un onduleur.', '* محرّك BLDC آلة تزامنية بمغانط تُغذّى بالتيار المستمر عبر عاكس.', '* A BLDC is a permanent-magnet synchronous machine fed from DC through an inverter.')}
      </Txt>
      <Txt x={280} y={266} anchor="middle" color="#94a3b8" size={10}>
        {KIND_INFO[params.kind].use[lang]}
      </Txt>
    </g>
  );
};

// ---------------------------------------------------------------- main
export const MotorSchematic: React.FC<Props> = (props) => {
  const { params, sim, lang } = props;
  let scene: React.ReactNode;
  let caption = '';
  switch (params.topology) {
    case 'principle':
      scene = <PrincipleScene {...props} />;
      caption = tr(lang, 'Force de Laplace F = I·L·B sur les deux côtés de la bobine', 'قوة لابلاس F = I·L·B على ضلعي الوشيعة', 'Laplace force F = I·L·B on both sides of the coil');
      break;
    case 'classification':
      scene = <ClassificationScene {...props} />;
      caption = tr(lang, 'Grandes familles de moteurs électriques', 'العائلات الكبرى للمحرّكات الكهربائية', 'Main families of electric motors');
      break;
    case 'dc':
    case 'efficiency':
      scene = <DcScene {...props} />;
      caption = tr(lang, 'MCC à aimants : U = E + R·I', 'محرّك تيار مستمر بمغانط: U = E + R·I', 'PM DC motor: U = E + R·I');
      break;
    case 'induction':
      scene = <AcScene {...props} rotor="cage" />;
      caption = tr(lang, 'Champ tournant (jaune) à n_s, rotor à cage un peu plus lent', 'حقل دوّار (أصفر) بسرعة n_s ودوّار قفصي أبطأ قليلاً', 'Rotating field (yellow) at n_s, cage rotor slightly slower');
      break;
    case 'synchronous':
      scene = <AcScene {...props} rotor="magnet" />;
      caption = tr(lang, 'Le rotor aimanté suit le champ tournant avec un retard δ', 'يتبع الدوّار الممغنط الحقلَ الدوّار بتأخّر δ', 'The magnet rotor follows the rotating field with a lag δ');
      break;
    case 'stepper':
      scene = <StepperScene {...props} />;
      caption = tr(lang, 'Moteur pas à pas hybride 2 phases (200 pas/tour)', 'محرّك خطوي هجين بطورين (200 خطوة/دورة)', 'Two-phase hybrid stepper (200 steps/rev)');
      break;
    case 'bldc':
      scene = <BldcScene {...props} />;
      caption = tr(lang, 'Onduleur 6 interrupteurs : deux phases alimentées à la fois', 'عاكس بـ 6 مفاتيح: طوران مغذّيان في كل لحظة', 'Six-switch inverter: two phases energised at a time');
      break;
    case 'drive':
      scene = params.driveMode === 'vf' ? <AcScene {...props} rotor="cage" drive={`U/f · ${params.freqHz} Hz`} /> : <DcScene {...props} pwm />;
      caption = params.driveMode === 'vf' ? tr(lang, 'Variateur de fréquence : V et f réglés ensemble', 'مغيّر التردّد: يُضبط V و f معاً', 'Frequency drive: V and f adjusted together') : tr(lang, 'Hacheur série avec diode de roue libre', 'مقطّع تسلسلي مع دايود عجلة حرّة', 'Series chopper with freewheel diode');
      break;
    case 'stage':
      scene = <StageScene {...props} />;
      caption = tr(
        lang,
        'Chemin du courant : jaune pendant αT, bleu en roue libre, orange au freinage',
        'مسار التيار: أصفر خلال αT، أزرق في العجلة الحرّة، برتقالي عند الكبح',
        'Current path: yellow during αT, blue while freewheeling, orange when braking'
      );
      break;
    case 'application':
    default:
      scene = params.app === 'hoist' ? <HoistScene {...props} /> : <AcScene {...props} rotor="fan" drive={`U/f · ${params.freqHz} Hz`} />;
      caption = params.app === 'hoist' ? tr(lang, 'Moteur → réducteur → tambour → charge', 'محرّك ← مخفّض ← أسطوانة ← حمل', 'Motor → gearbox → drum → load') : tr(lang, 'Ventilateur entraîné par un moteur asynchrone et un variateur', 'مروحة يديرها محرّك لاتزامني ومغيّر', 'Fan driven by an induction motor and a drive');
  }
  return (
    <div className="lab-diagram-stage rounded-xl border border-slate-800 bg-slate-950 p-3">
      <svg viewBox="0 0 560 300" className="w-full" direction="ltr" role="img" aria-label={caption}>
        {scene}
      </svg>
      <div className="text-center text-[11px] text-slate-400 mt-1">
        {caption}
        {sim.stalled && <span className="ms-2 text-rose-400 font-semibold">· {tr(lang, 'arrêt / calage', 'توقّف', 'stopped / stalled')}</span>}
      </div>
    </div>
  );
};
