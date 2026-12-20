import React from 'react';
import { Lang, tr } from '../types';
import { fmtA, fmtOhm, fmtV, fmtW, OPTOS, ThyristorSimParams, ThyristorSimReadout } from '../utils/thyristorPhysics';

interface Props {
  params: ThyristorSimParams;
  sim: ThyristorSimReadout;
  lang: Lang;
}

const WIRE = '#cbd5e1';
const AMB = '#fbbf24';
const CYAN = '#22d3ee';
const SKY = '#7dd3fc';
const ORANGE = '#fb923c';
const DIM = '#94a3b8';

const Wire: React.FC<{ d: string; color?: string }> = ({ d, color = WIRE }) => <path d={d} fill="none" stroke={color} strokeWidth={2} />;
const Dot: React.FC<{ x: number; y: number }> = ({ x, y }) => <circle cx={x} cy={y} r={3.5} fill="#e2e8f0" />;
const Txt: React.FC<{ x: number; y: number; children: React.ReactNode; color?: string; anchor?: 'start' | 'middle' | 'end'; size?: number; bold?: boolean }> = ({
  x,
  y,
  children,
  color = '#e2e8f0',
  anchor = 'start',
  size = 11,
  bold,
}) => (
  <text x={x} y={y} textAnchor={anchor} fontSize={size} fill={color} fontWeight={bold ? 700 : 400} className="font-mono-num">
    {children}
  </text>
);

const Flow: React.FC<{ d: string; flow: number; ac?: boolean }> = ({ d, flow, ac }) =>
  flow > 0.01 ? (
    <path
      d={d}
      fill="none"
      stroke={AMB}
      strokeWidth={3}
      strokeDasharray="4 14"
      strokeLinecap="round"
      className={ac ? 'cap-flow-ac' : 'ind-flow'}
      style={{ animationDuration: `${ac ? 1.6 : Math.max(0.35, 2.6 - 2.2 * Math.min(1, flow)).toFixed(2)}s`, opacity: 0.35 + 0.65 * Math.min(1, flow) }}
    />
  ) : null;

/** Diode verticale (anode en haut) : triangle + barre. */
const Tri: React.FC<{ x: number; y: number; up?: boolean; color: string; fill: string }> = ({ x, y, up, color, fill }) =>
  up ? (
    <g>
      <polygon points={`${x - 13},${y + 11} ${x + 13},${y + 11} ${x},${y - 11}`} fill={fill} stroke={color} strokeWidth={2} />
      <line x1={x - 13} y1={y - 11} x2={x + 13} y2={y - 11} stroke={color} strokeWidth={2.5} />
    </g>
  ) : (
    <g>
      <polygon points={`${x - 13},${y - 11} ${x + 13},${y - 11} ${x},${y + 11}`} fill={fill} stroke={color} strokeWidth={2} />
      <line x1={x - 13} y1={y + 11} x2={x + 13} y2={y + 11} stroke={color} strokeWidth={2.5} />
    </g>
  );

/** Symbole vertical d'un thyristor : bornes haute (A / MT2) en y1, basse (K / MT1) en y2. Gâchette vers la droite. */
const ThySym: React.FC<{ kind: 'scr' | 'triac' | 'diac' | 'sidac'; x: number; y1: number; y2: number; on: number; label?: string; gate?: boolean }> = ({ kind, x, y1, y2, on, label, gate = true }) => {
  const m = (y1 + y2) / 2;
  const color = on > 0.05 ? CYAN : '#94a3b8';
  const fill = on > 0.05 ? 'rgba(34,211,238,0.25)' : '#0f172a';
  const two = kind !== 'scr';
  return (
    <g>
      <line x1={x} y1={y1} x2={x} y2={m - 24} stroke={WIRE} strokeWidth={2} />
      <line x1={x} y1={m + 24} x2={x} y2={y2} stroke={WIRE} strokeWidth={2} />
      {on > 0.05 && <rect x={x - 24} y={m - 30} width={48} height={60} rx={8} fill={CYAN} opacity={0.08 + 0.25 * on} className="ind-glow" />}
      {two ? (
        <>
          <line x1={x - 22} y1={m - 24} x2={x + 22} y2={m - 24} stroke={color} strokeWidth={2.5} />
          <line x1={x - 22} y1={m + 24} x2={x + 22} y2={m + 24} stroke={color} strokeWidth={2.5} />
          <polygon points={`${x - 20},${m - 24} ${x},${m - 24} ${x - 10},${m + 24}`} fill={fill} stroke={color} strokeWidth={2} transform={`translate(0 0)`} />
          <polygon points={`${x},${m + 24} ${x + 20},${m + 24} ${x + 10},${m - 24}`} fill={fill} stroke={color} strokeWidth={2} />
        </>
      ) : (
        <>
          <Tri x={x} y={m} color={color} fill={fill} />
        </>
      )}
      {kind === 'sidac' && <line x1={x - 22} y1={m} x2={x + 22} y2={m} stroke={color} strokeWidth={1.5} strokeDasharray="3 3" />}
      {gate && (kind === 'scr' || kind === 'triac') && (
        <path d={kind === 'scr' ? `M${x + 6},${m + 11} L${x + 30},${m + 26}` : `M${x + 10},${m + 24} L${x + 30},${m + 38}`} stroke={color} strokeWidth={2} fill="none" />
      )}
      {label && (
        <Txt x={x - 30} y={m + 4} anchor="end" color={color} size={12} bold>
          {label}
        </Txt>
      )}
    </g>
  );
};

/** Charge : lampe (cercle avec croix), résistance chauffante, moteur (cercle M). */
const Load: React.FC<{ x: number; y1: number; y2: number; kind: 'lamp' | 'res' | 'motor'; level: number; label?: string; sub?: string }> = ({ x, y1, y2, kind, level, label, sub }) => {
  const m = (y1 + y2) / 2;
  const glow = level > 0.03;
  return (
    <g>
      <line x1={x} y1={y1} x2={x} y2={m - 20} stroke={WIRE} strokeWidth={2} />
      <line x1={x} y1={m + 20} x2={x} y2={y2} stroke={WIRE} strokeWidth={2} />
      {glow && <circle cx={x} cy={m} r={24 + 14 * level} fill={kind === 'motor' ? SKY : '#fde047'} opacity={0.1 + 0.35 * level} className="ind-glow" />}
      {kind === 'res' ? (
        <rect x={x - 9} y={m - 20} width={18} height={40} fill="#0f172a" stroke={glow ? ORANGE : '#94a3b8'} strokeWidth={2.5} />
      ) : (
        <circle cx={x} cy={m} r={20} fill="#0f172a" stroke={glow ? (kind === 'motor' ? SKY : '#fde047') : '#94a3b8'} strokeWidth={2.5} />
      )}
      {kind === 'lamp' && (
        <g stroke={glow ? '#fde047' : '#94a3b8'} strokeWidth={2}>
          <line x1={x - 14} y1={m - 14} x2={x + 14} y2={m + 14} />
          <line x1={x + 14} y1={m - 14} x2={x - 14} y2={m + 14} />
        </g>
      )}
      {kind === 'motor' && (
        <Txt x={x} y={m + 5} anchor="middle" size={14} bold color={glow ? SKY : '#94a3b8'}>
          M
        </Txt>
      )}
      {label && (
        <Txt x={x + 28} y={m - 2} color={AMB} size={12} bold>
          {label}
        </Txt>
      )}
      {sub && <Txt x={x + 28} y={m + 14}>{sub}</Txt>}
    </g>
  );
};

const ResH: React.FC<{ x1: number; x2: number; y: number; label?: string; sub?: string }> = ({ x1, x2, y, label, sub }) => {
  const m = (x1 + x2) / 2;
  return (
    <g>
      <line x1={x1} y1={y} x2={m - 22} y2={y} stroke={WIRE} strokeWidth={2} />
      <line x1={m + 22} y1={y} x2={x2} y2={y} stroke={WIRE} strokeWidth={2} />
      <rect x={m - 22} y={y - 8} width={44} height={16} fill="#0f172a" stroke={ORANGE} strokeWidth={2} />
      {label && (
        <Txt x={m} y={y - 14} anchor="middle" color={ORANGE} bold>
          {label}
        </Txt>
      )}
      {sub && (
        <Txt x={m} y={y + 24} anchor="middle">
          {sub}
        </Txt>
      )}
    </g>
  );
};

const CapV: React.FC<{ x: number; y1: number; y2: number; label?: string; sub?: string; charge?: number }> = ({ x, y1, y2, label, sub, charge = 0 }) => {
  const m = (y1 + y2) / 2;
  return (
    <g>
      <line x1={x} y1={y1} x2={x} y2={m - 5} stroke={WIRE} strokeWidth={2} />
      <line x1={x} y1={m + 5} x2={x} y2={y2} stroke={WIRE} strokeWidth={2} />
      <line x1={x - 16} y1={m - 5} x2={x + 16} y2={m - 5} stroke="#f472b6" strokeWidth={3} />
      <line x1={x - 16} y1={m + 5} x2={x + 16} y2={m + 5} stroke="#f472b6" strokeWidth={3} />
      {charge > 0.02 && <rect x={x - 16} y={m - 4} width={32} height={8} fill="#f472b6" opacity={0.15 + 0.4 * charge} />}
      {label && (
        <Txt x={x + 22} y={m - 2} color="#f472b6" bold>
          {label}
        </Txt>
      )}
      {sub && <Txt x={x + 22} y={m + 13}>{sub}</Txt>}
    </g>
  );
};

/** Source : pile (continu) ou sinusoïde (secteur), bornes en y1 (haut) et y2 (bas). */
const Source: React.FC<{ x: number; y1: number; y2: number; ac: boolean; label: string }> = ({ x, y1, y2, ac, label }) => {
  const m = (y1 + y2) / 2;
  return (
    <g>
      <line x1={x} y1={y1} x2={x} y2={m - 22} stroke={WIRE} strokeWidth={2} />
      <line x1={x} y1={m + 22} x2={x} y2={y2} stroke={WIRE} strokeWidth={2} />
      {ac ? (
        <>
          <circle cx={x} cy={m} r={22} fill="#0f172a" stroke={AMB} strokeWidth={2.5} />
          <path d={`M${x - 12},${m} q6,-14 12,0 t12,0`} fill="none" stroke={AMB} strokeWidth={2} />
        </>
      ) : (
        <>
          <line x1={x - 18} y1={m - 6} x2={x + 18} y2={m - 6} stroke={AMB} strokeWidth={3} />
          <line x1={x - 9} y1={m + 6} x2={x + 9} y2={m + 6} stroke={AMB} strokeWidth={3} />
        </>
      )}
      <Txt x={x - 30} y={m + 4} anchor="end" color={AMB} bold>
        {label}
      </Txt>
    </g>
  );
};

/** Thyristor ou diode vertical, anode en bas (y2), cathode en haut (y1) : sens des ponts redresseurs. */
const UpDev: React.FC<{ x: number; y1: number; y2: number; on: number; label: string; scr: boolean }> = ({ x, y1, y2, on, label, scr }) => {
  const m = (y1 + y2) / 2;
  const color = on > 0.05 ? CYAN : '#94a3b8';
  const fill = on > 0.05 ? 'rgba(34,211,238,0.25)' : '#0f172a';
  return (
    <g>
      <line x1={x} y1={y1} x2={x} y2={m - 11} stroke={WIRE} strokeWidth={2} />
      <line x1={x} y1={m + 11} x2={x} y2={y2} stroke={WIRE} strokeWidth={2} />
      {on > 0.05 && <rect x={x - 20} y={m - 22} width={40} height={44} rx={8} fill={CYAN} opacity={0.08 + 0.25 * on} className="ind-glow" />}
      <Tri x={x} y={m} up color={scr ? color : '#a3a3a3'} fill={scr ? fill : '#0f172a'} />
      {scr && <path d={`M${x + 6},${m - 9} L${x + 24},${m - 22}`} stroke={color} strokeWidth={2} fill="none" />}
      <Txt x={x - 18} y={m + 4} anchor="end" color={scr ? color : '#a3a3a3'} size={12} bold>
        {label}
      </Txt>
    </g>
  );
};

export const ThyristorSchematic: React.FC<Props> = ({ params: p, sim, lang }) => {
  const v = sim.v;
  const flow = Math.min(1, sim.flow);
  const on = Math.min(1, sim.on);
  const top = p.topology;
  let caption = '';
  let body: React.ReactNode;

  // Disposition commune : source à gauche (x = 70), charge en haut au centre, thyristor à droite (x = 330).
  const ac = !(top === 'scr-dc' || top === 'quadrant' || top === 'relax' || top === 'iv');
  const srcLabel = ac ? `${p.mainsV.toFixed(0)} V~` : top === 'iv' ? '±V' : fmtV(p.supplyV);

  if (top === 'rectifier') {
    const k = p.rectKind;
    const xa = 220;
    const xb = 340;
    const xl = 490;
    const ty = 40;
    const by = 260;
    const live = on > 0.05 && Math.abs(v.iAvg) > 0.01;
    const cond = live ? on : 0;
    const coil = Array.from({ length: 4 }, (_, i) => `a8,8 0 0 1 0,16`).join(' ');
    body = (
      <g>
        {/* rail + et rail − */}
        <Wire d={`M${xa},${ty} L${xl},${ty}`} />
        <Wire d={`M${k === 'half' ? xb : xa},${by} L${xl},${by}`} />
        {/* bras A */}
        <UpDev x={xa} y1={ty} y2={150} on={cond} label="T1" scr />
        {k !== 'half' && <UpDev x={xa} y1={150} y2={by} on={k === 'full' ? cond : cond * 0.5} label={k === 'full' ? 'T3' : 'D1'} scr={k === 'full'} />}
        {/* bras B */}
        {k !== 'half' && <UpDev x={xb} y1={ty} y2={150} on={cond} label="T2" scr />}
        {k !== 'half' ? <UpDev x={xb} y1={150} y2={by} on={k === 'full' ? cond : cond * 0.5} label={k === 'full' ? 'T4' : 'D2'} scr={k === 'full'} /> : <Wire d={`M${xb},150 L${xb},${by}`} />}
        <Dot x={xa} y={150} />
        <Dot x={xb} y={150} />
        {/* source alternative entre les deux bras */}
        <Wire d={`M${xa},150 L${280 - 20},150`} />
        <Wire d={`M${280 + 20},150 L${xb},150`} />
        <circle cx={280} cy={150} r={20} fill="#0f172a" stroke={AMB} strokeWidth={2.5} />
        <path d="M269,150 q5.5,-12 11,0 t11,0" fill="none" stroke={AMB} strokeWidth={2} />
        <Txt x={280} y={192} anchor="middle" color={AMB} bold>
          {p.mainsV.toFixed(0)} V~
        </Txt>
        {/* roue libre */}
        {k === 'half' && p.freewheel && (
          <>
            <UpDev x={410} y1={ty} y2={by} on={v.cont ? 0.5 : 0} label="D_RL" scr={false} />
            <Dot x={410} y={ty} />
            <Dot x={410} y={by} />
          </>
        )}
        {/* charge R-L-E */}
        <Wire d={`M${xl},${ty} L${xl},60`} />
        <path d={`M${xl},60 ${coil}`} fill="none" stroke="#c4b5fd" strokeWidth={2.5} />
        <Wire d={`M${xl},124 L${xl},134`} />
        <rect x={xl - 9} y={134} width={18} height={40} fill="#0f172a" stroke={ORANGE} strokeWidth={2.5} />
        <Wire d={`M${xl},174 L${xl},196`} />
        <circle cx={xl} cy={216} r={20} fill="#0f172a" stroke={v.E !== 0 ? '#86efac' : '#64748b'} strokeWidth={2.5} />
        <Txt x={xl} y={221} anchor="middle" size={14} bold color={v.E !== 0 ? '#86efac' : '#94a3b8'}>
          E
        </Txt>
        <Wire d={`M${xl},236 L${xl},${by}`} />
        <Txt x={xl + 20} y={96} color="#c4b5fd" bold>
          L = {p.loadL} H
        </Txt>
        <Txt x={xl + 20} y={158} color={ORANGE} bold>
          R = {fmtOhm(p.loadOhm)}
        </Txt>
        <Txt x={xl + 26} y={220} color="#86efac" bold>
          {fmtV(v.E)}
        </Txt>
        <Txt x={(xb + xl) / 2 + (k === 'half' && p.freewheel ? 30 : 0)} y={28} anchor="middle" color={AMB} bold>
          + V_d = {fmtV(v.vd)}
        </Txt>
        <Txt x={(xb + xl) / 2 + (k === 'half' && p.freewheel ? 30 : 0)} y={by + 22} anchor="middle" color={CYAN} bold>
          I_d = {fmtA(v.iAvg)}
        </Txt>
        <Flow d={`M${xa},${ty} L${xl},${ty} L${xl},${by} L${k === 'half' ? xb : xa},${by}`} flow={live ? flow : 0} />
        <Txt x={60} y={60} color={CYAN} size={12} bold>
          α = {p.alphaDeg}°
        </Txt>
        <Txt x={60} y={78} color={DIM}>
          {k === 'full' ? 'T1+T4 / T2+T3' : k === 'mixed' ? 'T1 / T2' : 'T1'}
        </Txt>
      </g>
    );
    caption =
      k === 'half'
        ? p.freewheel
          ? tr(lang, 'Simple alternance R-L-E avec diode de roue libre', 'أحادي النوبة R-L-E مع صمام العجلة الحرّة', 'Half-wave R-L-E with freewheeling diode')
          : tr(lang, 'Simple alternance R-L-E sans roue libre', 'أحادي النوبة R-L-E دون عجلة حرّة', 'Half-wave R-L-E without freewheeling')
        : k === 'mixed'
        ? tr(lang, 'Pont mixte : 2 thyristors + 2 diodes (roue libre naturelle)', 'جسر مختلط: ثايرستوران + صمامان (عجلة حرّة طبيعية)', 'Half-controlled bridge: 2 thyristors + 2 diodes (natural freewheeling)')
        : v.inverter
        ? tr(lang, 'Pont complet en onduleur assisté : V_d < 0, I_d > 0', 'جسر كامل كمموّج مُساعَد: V_d < 0 و I_d > 0', 'Full bridge as line-commutated inverter: V_d < 0, I_d > 0')
        : tr(lang, 'Pont complet à 4 thyristors (T1+T4 puis T2+T3)', 'جسر كامل بأربعة ثايرستورات (T1+T4 ثم T2+T3)', 'Four-thyristor full bridge (T1+T4 then T2+T3)');
  } else if (top === 'relax') {
    const sidac = p.relaxDev === 'sidac';
    body = (
      <g>
        <Source x={70} y1={50} y2={250} ac={false} label={fmtV(p.supplyV)} />
        <Wire d="M70,50 L130,50" />
        <ResH x1={130} x2={230} y={50} label="R" sub={fmtOhm(p.rTrig)} />
        <Wire d="M230,50 L300,50" />
        <CapV x={260} y1={50} y2={250} label="C" sub={`${(p.cTrig * 1e9).toFixed(0)} nF`} charge={0.6} />
        <Dot x={260} y={50} />
        <ThySym kind={sidac ? 'sidac' : 'diac'} x={380} y1={50} y2={190} on={v.osc ? 0.6 : 0} label={sidac ? 'K1200' : 'DB3'} gate={false} />
        <Wire d="M300,50 L380,50" />
        <Wire d="M380,190 L380,200" />
        <Load x={380} y1={190} y2={250} kind="res" level={v.osc ? 0.4 : 0} label={sidac ? tr(lang, 'Primaire', 'الابتدائي', 'Primary') : '47 Ω'} />
        <Wire d="M70,250 L380,250" />
        <Txt x={260} y={280} anchor="middle" color={CYAN} size={12} bold>
          {v.osc ? `T = ${(v.T * 1e3).toFixed(2)} ms · f = ${v.f.toFixed(v.f < 10 ? 2 : 0)} Hz` : tr(lang, 'E ≤ V_BO : pas d’oscillation', 'E ≤ V_BO: لا تذبذب', 'E ≤ V_BO: no oscillation')}
        </Txt>
        <Flow d="M70,50 L260,50 L260,250 L70,250" flow={v.osc ? 0.4 : 0.1} />
      </g>
    );
    caption = tr(lang, `C se charge par R jusqu’à ${v.vbo} V, puis le ${sidac ? 'SIDAC' : 'DIAC'} le vide dans la charge`, `يُشحن C عبر R حتى ${v.vbo} V ثم يفرغه ${sidac ? 'SIDAC' : 'DIAC'} في الحمل`, `C charges through R up to ${v.vbo} V, then the ${sidac ? 'SIDAC' : 'DIAC'} dumps it into the load`);
  } else if (top === 'iv') {
    const kind = p.device;
    body = (
      <g>
        <Source x={70} y1={50} y2={250} ac label="±V" />
        <Wire d="M70,50 L130,50" />
        <ResH x1={130} x2={250} y={50} label="R" sub="10 kΩ" />
        <Wire d="M250,50 L330,50" />
        <ThySym kind={kind} x={330} y1={50} y2={250} on={0.4} label={kind.toUpperCase()} gate={kind === 'scr' || kind === 'triac'} />
        {(kind === 'scr' || kind === 'triac') && (
          <>
            <Wire d={kind === 'scr' ? 'M360,176 L440,176' : 'M360,188 L440,188'} />
            <Txt x={446} y={kind === 'scr' ? 180 : 192} color={CYAN} bold>
              I_G = {(p.ig * 1e3).toFixed(2)} mA
            </Txt>
          </>
        )}
        <Wire d="M70,250 L330,250" />
        <Txt x={420} y={110} color={CYAN} size={12} bold>
          V_BO ≈ {fmtV(v.vbo)}
        </Txt>
        <Flow d="M70,50 L330,50 L330,250 L70,250" flow={0.3} ac />
      </g>
    );
    caption = tr(lang, 'Traceur : la tension balaie ± et l’on relève I(V) du composant', 'راسم: يمسح الجهد ± ونسجّل I(V) للمكوّن', 'Tracer: the voltage sweeps ± and the device I(V) is recorded');
  } else {
    const kind: 'scr' | 'triac' = top === 'scr-dc' || top === 'scr-ac' ? 'scr' : 'triac';
    const loadKind = top === 'inductive' ? 'motor' : top === 'dimmer' || top === 'scr-dc' || top === 'quadrant' || (top === 'thermal' && p.loadOhm > 300) ? 'lamp' : 'res';
    const loadLabel = top === 'inductive' ? `${fmtOhm(p.loadOhm)} · ${p.loadL} H` : fmtOhm(p.loadOhm);
    const loadSub = top === 'burst' ? fmtW(v.ledOk > 0 ? v.P : 0) : top === 'thermal' ? fmtW(v.pLoad) : v.P !== undefined ? fmtW(v.P) : v.pl !== undefined ? fmtW(v.pl) : undefined;
    const devLabel = kind === 'scr' ? 'BT151' : top === 'thermal' ? (p.part === 'bta16' ? 'BTA16' : 'BT136') : 'BT136';
    const gy = kind === 'scr' ? 176 : 188;

    let gate: React.ReactNode = null;
    if (top === 'scr-dc') {
      gate = (
        <g>
          <Wire d={`M360,${gy} L400,${gy}`} />
          <ResH x1={400} x2={480} y={gy} label="R_G" />
          <Wire d={`M480,${gy} L520,${gy} L520,110`} />
          <circle cx={520} cy={100} r={4} fill="none" stroke={CYAN} strokeWidth={2} />
          <circle cx={520} cy={70} r={4} fill="none" stroke={CYAN} strokeWidth={2} />
          <line x1={512} y1={96} x2={512} y2={74} stroke={CYAN} strokeWidth={2} />
          <Wire d="M520,66 L520,50 L330,50" />
          <Txt x={530} y={90} color={CYAN} bold>
            SW
          </Txt>
          <Txt x={440} y={gy + 26} anchor="middle" color={CYAN}>
            I_G = {(p.ig * 1e3).toFixed(1)} mA
          </Txt>
        </g>
      );
    } else if (top === 'dimmer') {
      gate = (
        <g>
          <Wire d="M330,50 L420,50" />
          <ResH x1={420} x2={500} y={50} label="R" sub={fmtOhm(p.rTrig)} />
          <Wire d="M500,50 L520,50 L520,130" />
          <CapV x={520} y1={130} y2={250} label="C" sub={`${(p.cTrig * 1e9).toFixed(0)} nF`} charge={0.5} />
          <Dot x={520} y={130} />
          <Wire d="M520,130 L470,130" />
          <ThySym kind="diac" x={430} y1={130} y2={190} on={v.lit ? 0.5 : 0} gate={false} />
          <Wire d="M470,130 L430,130" />
          <Wire d={`M430,190 L430,${gy} L360,${gy}`} />
          <Txt x={445} y={170} color={CYAN} bold>
            DB3
          </Txt>
          <Wire d="M520,250 L330,250" />
        </g>
      );
    } else if (top === 'burst') {
      const opto = OPTOS[p.opto];
      const ok = v.ledOk > 0;
      gate = (
        <g>
          <rect x={410} y={110} width={110} height={100} rx={6} fill="none" stroke={DIM} strokeDasharray="5 4" />
          <Txt x={465} y={104} anchor="middle" color={ok ? CYAN : '#f87171'} bold>
            {opto.name}
          </Txt>
          <Tri x={440} y={160} color={ok ? '#c084fc' : '#94a3b8'} fill={ok ? 'rgba(192,132,252,0.35)' : '#0f172a'} />
          <path d="M455,150 l14,-6 M455,165 l14,-6" stroke={ok ? '#c084fc' : DIM} strokeWidth={2} />
          <Wire d="M440,149 L440,125 L560,125" />
          <Wire d="M440,171 L440,195 L560,195" />
          <Txt x={565} y={129} color={SKY}>
            µC {fmtV(p.mcuV)}
          </Txt>
          <Txt x={565} y={199} color={SKY}>
            GND
          </Txt>
          <Txt x={500} y={145} color={ok ? CYAN : '#f87171'} bold>
            {(v.iF * 1e3).toFixed(1)} mA
          </Txt>
          <Wire d={`M490,${gy} L360,${gy}`} />
          <Txt x={500} y={gy + 4} color={DIM}>
            → G
          </Txt>
        </g>
      );
    } else if (top === 'quadrant') {
      gate = (
        <g>
          <Wire d={`M360,${gy} L440,${gy}`} />
          <Txt x={446} y={gy + 4} color={CYAN} bold>
            G {p.gatePos ? '+' : '−'} {(p.ig * 1e3).toFixed(1)} mA
          </Txt>
          <Txt x={446} y={gy + 22} color={v.fires ? CYAN : '#f87171'} bold>
            Q{v.q} · {v.fires ? tr(lang, 'amorcé', 'مقدوح', 'fired') : tr(lang, 'non amorcé', 'غير مقدوح', 'not fired')}
          </Txt>
        </g>
      );
    } else {
      gate = (
        <g>
          <Wire d={`M360,${gy} L440,${gy}`} />
          <Txt x={446} y={gy + 4} color={CYAN} bold>
            {top === 'thermal' ? tr(lang, 'Commande pleine onde', 'تحكّم بموجة كاملة', 'Full-wave drive') : `${tr(lang, 'Impulsion à α', 'نبضة عند α', 'Pulse at α')} = ${p.alphaDeg}°`}
          </Txt>
        </g>
      );
    }

    const snub = top === 'inductive' && p.snubber;

    body = (
      <g>
        <Source x={70} y1={50} y2={250} ac={ac} label={srcLabel} />
        <Wire d="M70,50 L200,50" />
        <Load x={200} y1={50} y2={150} kind={loadKind} level={Math.min(1, sim.load)} label={loadLabel} sub={loadSub} />
        <Wire d="M200,150 L200,160 L300,160 L300,50 L330,50" color={WIRE} />
        <Dot x={330} y={50} />
        <ThySym kind={kind} x={330} y1={50} y2={250} on={on} label={devLabel} />
        {gate}
        <Wire d="M70,250 L330,250" />
        <Flow d="M70,50 L200,50 L200,160 L300,160 L300,50 L330,50 L330,250 L70,250" flow={on > 0.05 ? flow : 0} ac={ac} />
      </g>
    );

    if (top === 'scr-dc') caption = tr(lang, `SCR ${on ? 'accroché' : 'bloqué'} : I_A = ${fmtA(v.ia)}`, `SCR ${on ? 'متعلّق' : 'محجوب'}: I_A = ${fmtA(v.ia)}`, `SCR ${on ? 'latched' : 'off'}: I_A = ${fmtA(v.ia)}`);
    else if (top === 'quadrant') caption = tr(lang, `Quadrant Q${v.q} : MT2 ${p.mt2Pos ? '+' : '−'}, G ${p.gatePos ? '+' : '−'}`, `الربع Q${v.q}: MT2 ${p.mt2Pos ? '+' : '−'} و G ${p.gatePos ? '+' : '−'}`, `Quadrant Q${v.q}: MT2 ${p.mt2Pos ? '+' : '−'}, G ${p.gatePos ? '+' : '−'}`);
    else if (top === 'dimmer') caption = tr(lang, 'R et C retardent la tension ; le DIAC amorce le TRIAC à α', 'تؤخّر R و C الجهد؛ ويقدح DIAC الـ TRIAC عند α', 'R and C delay the voltage; the DIAC fires the TRIAC at α');
    else if (top === 'burst') caption = tr(lang, 'Le microcontrôleur allume la LED de l’optotriac, isolée du secteur', 'يُشعل المتحكّم LED المقرنة الضوئية المعزولة عن الشبكة', 'The microcontroller lights the optotriac LED, isolated from the mains');
    else if (top === 'inductive') caption = p.snubber ? tr(lang, 'Snubber R_s–C_s en parallèle sur le TRIAC', 'snubber R_s–C_s على التوازي مع TRIAC', 'R_s–C_s snubber across the TRIAC') : tr(lang, 'Charge inductive sans snubber', 'حمل حثّي دون snubber', 'Inductive load without snubber');
    else if (top === 'thermal') caption = tr(lang, `T_j ≈ ${v.tj.toFixed(0)} °C pour ${fmtW(v.pT)} de pertes`, `T_j ≈ ${v.tj.toFixed(0)} °C لضياعات ${fmtW(v.pT)}`, `T_j ≈ ${v.tj.toFixed(0)} °C for ${fmtW(v.pT)} of losses`);
    else caption = tr(lang, `Amorçage à α = ${p.alphaDeg}° sur ${kind === 'scr' ? 'l’alternance positive' : 'chaque alternance'}`, `قدح عند α = ${p.alphaDeg}° على ${kind === 'scr' ? 'النصف الموجب' : 'كل نصف موجة'}`, `Firing at α = ${p.alphaDeg}° on ${kind === 'scr' ? 'the positive half-cycle' : 'every half-cycle'}`);

    if (snub) {
      body = (
        <g>
          {body}
          <Wire d="M300,90 L260,90 L260,130" />
          <rect x={251} y={130} width={18} height={44} fill="#0f172a" stroke={ORANGE} strokeWidth={2} />
          <Wire d="M260,174 L260,190" />
          <line x1={244} y1={190} x2={276} y2={190} stroke="#f472b6" strokeWidth={3} />
          <line x1={244} y1={200} x2={276} y2={200} stroke="#f472b6" strokeWidth={3} />
          <Wire d="M260,200 L260,250" />
          <Dot x={300} y={90} />
          <Dot x={260} y={250} />
          <Txt x={240} y={156} anchor="end" color={ORANGE} bold>
            R_s
          </Txt>
          <Txt x={240} y={200} anchor="end" color="#f472b6" bold>
            C_s
          </Txt>
        </g>
      );
    }
  }

  return (
    <div className="lab-diagram-stage rounded-xl border border-slate-800 bg-slate-950 p-3">
      <svg viewBox="0 0 640 290" className="w-full" direction="ltr" role="img" aria-label={caption}>
        {body}
      </svg>
      <div className="mt-1 text-[11px] text-slate-400 text-center">{caption}</div>
    </div>
  );
};
