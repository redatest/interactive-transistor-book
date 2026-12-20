import React from 'react';
import { Lang, tr } from '../types';
import { BUCK_DCR, BUCK_ESR, IRF540N_TH, MosfetSimParams, MosfetSimReadout, bridgeStage, parallelStage } from '../utils/mosfetPhysics';

/**
 * Schéma animé + oscillogramme des étages de puissance MOSFET :
 * N-MOS côté haut (source suiveur ou bootstrap), demi-pont synchrone (temps mort),
 * pont en H tout N-MOS contre P/N.
 */

interface Props {
  params: MosfetSimParams;
  sim: MosfetSimReadout;
  lang: Lang;
}

const RAIL = '#f87171';
const GND = '#94a3b8';
const WIRE = '#94a3b8';
const ON = '#fbbf24';
const FW = '#38bdf8';
const GATE = '#a78bfa';
const HOT = '#fb7185';
const TXT = '#e2e8f0';
const DIM = '#94a3b8';

const fmtW = (w: number) => (Math.abs(w) < 1 ? `${(w * 1000).toFixed(0)} mW` : `${w.toFixed(2)} W`);

/** MOSFET à enrichissement, drain en haut, source en bas, grille à gauche (ou à droite). */
const Fet: React.FC<{ x: number; y: number; name: string; type: 'N' | 'P'; on: boolean; right?: boolean; hot?: boolean; sub?: string }> = ({ x, y, name, type, on, right, hot, sub }) => {
  const s = right ? -1 : 1;
  const col = hot ? HOT : on ? ON : '#7c8ea6';
  return (
    <g>
      <line x1={x} y1={y - 26} x2={x} y2={y - 12} stroke={on ? ON : WIRE} strokeWidth={2} />
      <line x1={x} y1={y + 12} x2={x} y2={y + 26} stroke={on ? ON : WIRE} strokeWidth={2} />
      <line x1={x - 8 * s} y1={y - 12} x2={x} y2={y - 12} stroke={col} strokeWidth={2} />
      <line x1={x - 8 * s} y1={y + 12} x2={x} y2={y + 12} stroke={col} strokeWidth={2} />
      <line x1={x - 8 * s} y1={y} x2={x} y2={y} stroke={col} strokeWidth={2} />
      {[-14, -4, 6].map((o) => (
        <line key={o} x1={x - 8 * s} y1={y + o} x2={x - 8 * s} y2={y + o + 8} stroke={col} strokeWidth={3} />
      ))}
      <line x1={x - 14 * s} y1={y - 12} x2={x - 14 * s} y2={y + 12} stroke={col} strokeWidth={2} />
      <line x1={x - 14 * s} y1={y + (type === 'N' ? 12 : -12)} x2={x - 26 * s} y2={y + (type === 'N' ? 12 : -12)} stroke={GATE} strokeWidth={2} />
      {type === 'N' ? (
        <path d={`M ${x - 1 * s} ${y} l ${-6 * s} -3.5 v 7 z`} fill={col} />
      ) : (
        <path d={`M ${x - 7 * s} ${y} l ${6 * s} -3.5 v 7 z`} fill={col} />
      )}
      <text x={x + 10 * s} y={y - 2} fill={on ? ON : TXT} fontSize={11} fontWeight={700} fontFamily="monospace" textAnchor={right ? 'end' : 'start'}>
        {name}
      </text>
      <text x={x + 10 * s} y={y + 11} fill={DIM} fontSize={9} fontFamily="monospace" textAnchor={right ? 'end' : 'start'}>
        {sub ?? (type === 'N' ? 'N-MOS' : 'P-MOS')}
      </text>
    </g>
  );
};

export const Dot: React.FC<{ x: number; y: number; c?: string }> = ({ x, y, c = WIRE }) => <circle cx={x} cy={y} r={2.6} fill={c} />;

export const Wire: React.FC<{ d: string; c?: string; w?: number; flow?: boolean; dash?: boolean }> = ({ d, c = WIRE, w = 2, flow, dash }) => (
  <path d={d} fill="none" stroke={c} strokeWidth={w} strokeDasharray={flow || dash ? '6 5' : undefined} strokeLinejoin="round">
    {flow && <animate attributeName="stroke-dashoffset" from="22" to="0" dur="0.8s" repeatCount="indefinite" />}
  </path>
);

export const Tag: React.FC<{ x: number; y: number; t: string; c?: string; anchor?: 'start' | 'middle' | 'end' }> = ({ x, y, t, c = TXT, anchor = 'start' }) => (
  <text x={x} y={y} fill={c} fontSize={10.5} fontFamily="monospace" textAnchor={anchor}>
    {t}
  </text>
);

/** Petit oscilloscope : traces en créneaux, niveaux normalisés 0..1 dans leur bande. */
export interface Seg {
  t0: number;
  t1: number;
  v: number;
  c?: string;
}
export const Scope: React.FC<{ x: number; y: number; w: number; title: string; rows: { label: string; color: string; segs: Seg[]; vmax: number; vmin?: number; unit?: string }[] }> = ({ x, y, w, title, rows }) => {
  const rh = 40;
  return (
    <g>
      <rect x={x} y={y} width={w} height={rows.length * rh + 26} rx={8} fill="#020617" stroke="#334155" />
      <text x={x + 10} y={y + 16} fill="#cbd5e1" fontSize={10.5} fontWeight={700}>
        {title}
      </text>
      {rows.map((r, k) => {
        const top = y + 24 + k * rh;
        const vmin = r.vmin ?? 0;
        const yy = (v: number) => top + rh - 8 - ((v - vmin) / (r.vmax - vmin)) * (rh - 16);
        const xx = (t: number) => x + 64 + t * (w - 74);
        let d = '';
        r.segs.forEach((sg, i) => {
          d += `${i === 0 ? 'M' : 'L'} ${xx(sg.t0).toFixed(1)} ${yy(sg.v).toFixed(1)} L ${xx(sg.t1).toFixed(1)} ${yy(sg.v).toFixed(1)} `;
        });
        return (
          <g key={r.label}>
            <line x1={x + 64} y1={yy(0)} x2={x + w - 10} y2={yy(0)} stroke="#2c3a4f" strokeDasharray="2 3" />
            <text x={x + 10} y={top + rh / 2} fill={r.color} fontSize={10} fontFamily="monospace" fontWeight={700}>
              {r.label}
            </text>
            <path d={d} fill="none" stroke={r.color} strokeWidth={1.8} />
            {r.segs
              .filter((sg) => sg.c)
              .map((sg, i) => (
                <rect key={i} x={xx(sg.t0)} y={top + 4} width={Math.max(1.5, xx(sg.t1) - xx(sg.t0))} height={rh - 10} fill={sg.c} fillOpacity={0.22} />
              ))}
          </g>
        );
      })}
    </g>
  );
};

/** Barres de pertes : libellé puis barre, sur une colonne étroite. */
export const Losses: React.FC<{ x: number; y: number; w: number; title: string; items: { label: string; w: number; c?: string }[]; max?: number }> = ({ x, y, w, title, items, max }) => {
  const m = max ?? Math.max(1e-3, ...items.map((i) => i.w));
  const bw = w - 62;
  return (
    <g>
      <text x={x} y={y} fill="#cbd5e1" fontSize={10.5} fontWeight={700}>
        {title}
      </text>
      {items.map((it, k) => {
        const yy = y + 16 + k * 26;
        const len = Math.max(1.5, (bw * it.w) / m);
        return (
          <g key={it.label}>
            <text x={x} y={yy} fill="#94a3b8" fontSize={9.5} fontFamily="monospace">
              {it.label}
            </text>
            <rect x={x} y={yy + 4} width={len} height={8} rx={2} fill={it.c ?? ON} fillOpacity={0.85} />
            <text x={x + len + 5} y={yy + 11.5} fill={TXT} fontSize={9.5} fontFamily="monospace">
              {fmtW(it.w)}
            </text>
          </g>
        );
      })}
    </g>
  );
};

/** Trois périodes de MLI : segments haut/bas avec option de temps mort. */
function pwmSegs(d: number, hi: number, lo: number, opts: { shift?: number; gapBefore?: number; gapAfter?: number; gapV?: number; gapC?: string } = {}): Seg[] {
  const out: Seg[] = [];
  const per = 1 / 3;
  for (let k = 0; k < 3; k++) {
    const a = k * per;
    const on = a + d * per;
    const gb = opts.gapBefore ?? 0;
    const ga = opts.gapAfter ?? 0;
    if (gb > 0) out.push({ t0: a, t1: a + gb * per, v: opts.gapV ?? lo, c: opts.gapC });
    out.push({ t0: a + gb * per, t1: on, v: hi });
    if (ga > 0) out.push({ t0: on, t1: on + ga * per, v: opts.gapV ?? lo, c: opts.gapC });
    out.push({ t0: on + ga * per, t1: a + per, v: lo });
  }
  return out;
}

// --------------------------------------------------------------------------- N-MOS côté haut
const BootstrapScene: React.FC<Props> = ({ params: p, sim, lang }) => {
  const st = sim.stage!;
  const boot = p.hsDrive === 'bootstrap';
  const on = sim.conducting;
  const d = Math.min(1, p.pwmDuty / 100);
  const qx = 330;
  const qy = 112;
  const vmax = p.vdd + 12;
  const rows = boot
    ? [
        { label: 'V_G', color: GATE, segs: on ? pwmSegs(d, st.vg, 0) : [{ t0: 0, t1: 1, v: sim.vgs }], vmax },
        { label: 'V_S', color: ON, segs: on ? pwmSegs(d, st.vs, 0) : [{ t0: 0, t1: 1, v: 0 }], vmax },
      ]
    : [
        { label: 'V_G', color: GATE, segs: on ? pwmSegs(d, st.vg, 0) : [{ t0: 0, t1: 1, v: 0 }], vmax },
        { label: 'V_S', color: ON, segs: on ? pwmSegs(d, st.vs, 0) : [{ t0: 0, t1: 1, v: 0 }], vmax },
      ];
  return (
    <svg viewBox="0 0 640 330" className="w-full h-auto" direction="ltr">
      <rect width={640} height={330} fill="#0b1220" rx={12} />
      <Tag x={20} y={26} t={`+U = ${p.vdd} V`} c={RAIL} />
      <Tag x={620} y={26} t={boot ? tr(lang, 'Driver bootstrap', 'مشغّل bootstrap', 'Bootstrap driver') : tr(lang, 'Grille pilotée en 0 / +U', 'بوابة تُقاد بـ 0 / +U', 'Gate driven 0 / +U')} c={TXT} anchor="end" />
      <line x1={20} y1={36} x2={420} y2={36} stroke={RAIL} strokeWidth={2.5} />
      <line x1={20} y1={300} x2={420} y2={300} stroke={GND} strokeWidth={2.5} />
      <Tag x={20} y={316} t="0 V" c={GND} />
      {/* drain sur +U, source → charge → masse */}
      <Wire d={`M ${qx} 36 V ${qy - 26}`} c={on ? ON : WIRE} flow={on} />
      <Fet x={qx} y={qy} name="Q1" type="N" on={on} sub="IRLZ44N" hot={!boot && on} />
      <Wire d={`M ${qx} ${qy + 26} V 196`} c={on ? ON : WIRE} flow={on} />
      <Dot x={qx} y={170} />
      <rect x={qx - 14} y={196} width={28} height={60} rx={3} fill="none" stroke={on ? ON : WIRE} strokeWidth={2} />
      <Tag x={qx + 22} y={230} t={`R_L = ${(p.vdd / p.loadCurrentA).toFixed(1)} Ω`} />
      <Wire d={`M ${qx} 256 V 300`} c={on ? ON : WIRE} flow={on} />
      <Tag x={qx + 22} y={166} t={`V_S = ${st.vs.toFixed(2)} V`} c={ON} />
      <Tag x={qx + 22} y={qy - 30} t={`V_DS = ${sim.vds.toFixed(2)} V`} c={TXT} />
      {boot ? (
        <g>
          {/* driver IR2117 : VB, HO, VS côté droit */}
          <rect x={120} y={84} width={110} height={110} rx={6} fill="#111827" stroke="#334155" />
          <Tag x={175} y={102} t="U1 IR2117" c={TXT} anchor="middle" />
          <Tag x={224} y={128} t="VB" c={DIM} anchor="end" />
          <Tag x={224} y={152} t="HO" c={DIM} anchor="end" />
          <Tag x={224} y={176} t="VS" c={DIM} anchor="end" />
          <Tag x={126} y={128} t="VCC" c={DIM} />
          <Tag x={126} y={152} t="IN" c={DIM} />
          <Tag x={126} y={176} t="COM" c={DIM} />
          <Wire d="M 80 36 V 124 H 120" c={RAIL} />
          <Wire d="M 80 148 H 120" c={GATE} />
          <Tag x={20} y={152} t={`MLI ${p.pwmDuty} %`} c={GATE} />
          <Wire d="M 120 172 H 100 V 300" c={GND} />
          {/* diode et condensateur de bootstrap */}
          <Wire d="M 260 36 V 60" c={RAIL} />
          <path d="M 252 60 h 16 l -8 12 z" fill={FW} />
          <line x1={252} y1={74} x2={268} y2={74} stroke={FW} strokeWidth={2} />
          <Tag x={274} y={70} t="D_boot" c={FW} />
          <Wire d="M 260 74 V 124 H 230" c={GATE} />
          <Dot x={260} y={124} />
          <Wire d="M 260 124 V 136" c={GATE} />
          <line x1={250} y1={136} x2={270} y2={136} stroke={TXT} strokeWidth={2} />
          <line x1={250} y1={142} x2={270} y2={142} stroke={TXT} strokeWidth={2} />
          <Tag x={274} y={143} t="C_boot 100 nF" c={TXT} />
          <Wire d={`M 260 142 V 170 H ${qx}`} c={ON} />
          <Wire d="M 230 172 H 260" c={ON} />
          <Wire d={`M 230 148 H 244 V 158 H 290 V ${qy + 12} H ${qx - 26}`} c={GATE} />
          <Tag x={150} y={220} t={`V_G = V_S + ${sim.vgs.toFixed(1)} V = ${st.vg.toFixed(1)} V`} c={GATE} />
          {st.droopV !== undefined && <Tag x={150} y={236} t={`ΔV_boot = ${st.droopV.toFixed(2)} V / ${tr(lang, 'période', 'دورة', 'period')}`} c={DIM} />}
        </g>
      ) : (
        <g>
          <rect x={120} y={98} width={70} height={28} rx={5} fill="#111827" stroke={GATE} />
          <path d="M 130 118 h 10 v -12 h 14 v 12 h 10 v -12 h 14" fill="none" stroke={GATE} strokeWidth={1.6} />
          <Tag x={155} y={92} t="0 / +12 V" c={GATE} anchor="middle" />
          <Wire d={`M 190 ${qy} H 212`} c={GATE} />
          <rect x={212} y={qy - 6} width={30} height={12} rx={2} fill="#0b1220" stroke={GATE} strokeWidth={2} />
          <Tag x={227} y={qy - 10} t="R_G" c={GATE} anchor="middle" />
          <Wire d={`M 242 ${qy} V ${qy + 12} H ${qx - 26}`} c={GATE} />
          <Wire d="M 155 126 V 300" c={GND} />
          <Tag x={20} y={220} t={`V_G = ${st.vg.toFixed(1)} V`} c={GATE} />
          <Tag x={20} y={236} t={`V_GS = ${sim.vgs.toFixed(2)} V`} c={HOT} />
          <Tag x={20} y={252} t={tr(lang, '→ source suiveur', '← تابع للمصدر', '→ source follower')} c={HOT} />
        </g>
      )}
      <Scope x={440} y={50} w={185} title={tr(lang, 'Grille et source', 'البوابة والمصدر', 'Gate and source')} rows={rows} />
      <Losses
        x={440}
        y={190}
        w={185}
        title={tr(lang, 'Pertes dans Q1', 'الضياع في Q1', 'Losses in Q1')}
        items={st.losses.map((l) => ({ label: l[lang], w: l.w, c: boot ? ON : HOT }))}
      />
    </svg>
  );
};

// --------------------------------------------------------------------------- demi-pont synchrone
const HalfScene: React.FC<Props> = ({ params: p, sim, lang }) => {
  const st = sim.stage!;
  const sync = p.syncRect;
  const d = Math.min(0.95, Math.max(0.05, p.pwmDuty / 100));
  const per = 1e6 / (p.pwmFreqKHz * 1e3); // µs
  // fraction de période d'un temps mort, élargie à l'écran (au moins 2 %) pour rester visible
  const gReal = (p.deadTimeNs * 1e-3) / per;
  const g = sync && p.deadTimeNs > 0 ? Math.max(0.02, gReal) : 0;
  const shoot = sim.shootThrough;
  const qx = 260;
  // LO = complément de HO, séparé de lui par le temps mort (ou chevauchant en cas de conduction croisée).
  const lo: Seg[] = [];
  for (let k = 0; k < 3; k++) {
    const a = k / 3;
    const on = a + d / 3;
    const gw = shoot ? 0.008 : g / 3;
    lo.push({ t0: a, t1: a + gw, v: shoot ? 1 : 0, c: shoot ? HOT : '#f472b6' });
    lo.push({ t0: a + gw, t1: on, v: 0 });
    if (!shoot) lo.push({ t0: on, t1: on + gw, v: 0, c: '#f472b6' });
    lo.push({ t0: shoot ? on : on + gw, t1: a + 1 / 3, v: 1 });
  }
  const rows = [
    { label: 'HO (Q1)', color: GATE, segs: pwmSegs(d, 1, 0), vmax: 1.2 },
    ...(sync ? [{ label: 'LO (Q2)', color: FW, segs: lo, vmax: 1.2 }] : []),
    {
      label: 'V_SW',
      color: ON,
      segs: sync ? pwmSegs(d, p.vdd, 0, { gapBefore: shoot ? 0 : g, gapAfter: shoot ? 0 : g, gapV: -2.5, gapC: '#f472b6' }) : pwmSegs(d, p.vdd, -2.5),
      vmax: p.vdd + 1,
      vmin: -3,
    },
  ];
  const iTxt = `I = ${p.loadCurrentA} A`;
  return (
    <svg viewBox="0 0 640 330" className="w-full h-auto" direction="ltr">
      <rect width={640} height={330} fill="#0b1220" rx={12} />
      <Tag x={20} y={26} t={`+U = ${p.vdd} V`} c={RAIL} />
      <Tag x={620} y={26} t={sync ? tr(lang, 'Demi-pont synchrone', 'نصف جسر متزامن', 'Synchronous half bridge') : tr(lang, 'Demi-pont non synchrone', 'نصف جسر غير متزامن', 'Non-synchronous half bridge')} c={TXT} anchor="end" />
      <line x1={20} y1={36} x2={420} y2={36} stroke={RAIL} strokeWidth={2.5} />
      <line x1={20} y1={300} x2={420} y2={300} stroke={GND} strokeWidth={2.5} />
      <Tag x={20} y={316} t="0 V" c={GND} />
      <rect x={60} y={110} width={100} height={90} rx={6} fill="#111827" stroke="#334155" />
      <Tag x={110} y={128} t="U1 IR2181" c={TXT} anchor="middle" />
      <Tag x={154} y={152} t="HO" c={DIM} anchor="end" />
      <Tag x={154} y={188} t="LO" c={DIM} anchor="end" />
      <Tag x={66} y={170} t={sync ? `t_m ${p.deadTimeNs} ns` : 'IN'} c={sync ? '#f472b6' : DIM} />
      <Wire d={`M ${qx} 36 V 60`} c={ON} flow />
      <Fet x={qx} y={86} name="Q1" type="N" on sub="IRLZ44N" hot={shoot} />
      <Wire d={`M 160 148 H 200 V 98 H ${qx - 26}`} c={GATE} />
      <Wire d={`M ${qx} 112 V 170`} c={ON} flow />
      <Dot x={qx} y={170} c={ON} />
      <Tag x={qx - 10} y={166} t="SW" c={ON} anchor="end" />
      {sync ? (
        <>
          <Fet x={qx} y={222} name="Q2" type="N" on sub="IRLZ44N" hot={shoot} />
          <Wire d={`M ${qx} 170 V 196`} c={FW} dash />
          <Wire d={`M 160 184 H 200 V 234 H ${qx - 26}`} c={FW} />
          <Wire d={`M ${qx} 248 V 300`} c={FW} dash />
        </>
      ) : (
        <>
          <Wire d={`M ${qx} 170 V 214`} c={FW} dash />
          <path d={`M ${qx - 9} 232 h 18 l -9 -14 z`} fill={FW} />
          <line x1={qx - 9} y1={216} x2={qx + 9} y2={216} stroke={FW} strokeWidth={2} />
          <Tag x={qx + 16} y={228} t="D2 SS54" c={FW} />
          <Wire d={`M ${qx} 232 V 300`} c={FW} dash />
        </>
      )}
      {/* inductance + charge */}
      <Wire d={`M ${qx} 170 H 300`} c={ON} />
      <path d="M 300 170 q 8 -14 16 0 q 8 -14 16 0 q 8 -14 16 0 q 8 -14 16 0" fill="none" stroke={TXT} strokeWidth={2} />
      <Tag x={332} y={150} t="L" c={TXT} anchor="middle" />
      <Wire d="M 364 170 H 392 V 200" c={ON} />
      <rect x={380} y={200} width={24} height={52} rx={3} fill="none" stroke={TXT} strokeWidth={2} />
      <Wire d="M 392 252 V 300" c={WIRE} />
      <Tag x={330} y={196} t={iTxt} c={ON} anchor="end" />
      <Tag x={20} y={260} t={`⟨u⟩ = ${sim.vout.toFixed(2)} V · η = ${sim.efficiencyPct.toFixed(1)} %`} c={ON} />
      {shoot && <Tag x={20} y={280} t={tr(lang, 'Q1 et Q2 conduisent ensemble !', 'Q1 وQ2 يوصلان معاً!', 'Q1 and Q2 conduct together!')} c={HOT} />}
      <Scope x={440} y={44} w={185} title={tr(lang, 'Commandes et nœud SW', 'الأوامر والعقدة SW', 'Gate drives and SW node')} rows={rows} />
      <Losses
        x={440}
        y={206}
        w={185}
        title={`${tr(lang, 'Pertes', 'الضياع', 'Losses')} : ${fmtW(sim.powerW)}`}
        items={st.losses.map((l) => ({ label: l[lang], w: l.w, c: /croisée|Shoot|المتقاطع/.test(l.fr + l.en + l.ar) && l.w > 0 ? HOT : l.fr.startsWith('Diode') ? FW : ON }))}
      />
    </svg>
  );
};

// --------------------------------------------------------------------------- pont en H N/N ou P/N
const BridgeScene: React.FC<Props> = ({ params: p, sim, lang }) => {
  const nn = p.bridgeTech === 'NN';
  const s = p.hbridgeState;
  const on = s === 'FWD' ? [true, false, false, true] : s === 'REV' ? [false, true, true, false] : s === 'BRAKE' ? [false, false, true, true] : [false, false, false, false];
  const drive = s === 'FWD' || s === 'REV';
  const other = bridgeStage({ ...p, bridgeTech: nn ? 'PN' : 'NN', hbridgeState: 'FWD' });
  const self = bridgeStage({ ...p, hbridgeState: 'FWD' });
  const pn = nn ? other : self;
  const nnS = nn ? self : other;
  const xl = 150;
  const xr = 330;
  const c = (k: number) => (on[k] ? (s === 'BRAKE' ? HOT : ON) : WIRE);
  const hiType = nn ? 'N' : 'P';
  return (
    <svg viewBox="0 0 640 330" className="w-full h-auto" direction="ltr">
      <rect width={640} height={330} fill="#0b1220" rx={12} />
      <Tag x={20} y={26} t={`+U = ${p.vdd} V`} c={RAIL} />
      <Tag x={620} y={26} t={nn ? tr(lang, 'Pont en H tout N-MOS', 'جسر H كلّه N-MOS', 'All-N-MOS H-bridge') : tr(lang, 'Pont en H P/N', 'جسر H من نوع P/N', 'P/N H-bridge')} c={TXT} anchor="end" />
      <line x1={xl} y1={36} x2={xr} y2={36} stroke={RAIL} strokeWidth={2.5} />
      <line x1={xl} y1={300} x2={xr} y2={300} stroke={GND} strokeWidth={2.5} />
      <Tag x={xl} y={316} t="0 V" c={GND} />
      <Wire d={`M ${xl} 36 V 64`} c={c(0)} flow={on[0] && drive} />
      <Wire d={`M ${xr} 36 V 64`} c={c(1)} flow={on[1] && drive} />
      <Fet x={xl} y={90} name="Q1" type={hiType} on={on[0]} sub={nn ? 'IRF540N' : 'IRF9540N'} />
      <Fet x={xr} y={90} name="Q2" type={hiType} on={on[1]} right sub={nn ? 'IRF540N' : 'IRF9540N'} />
      <Wire d={`M ${xl} 116 V 214`} c={on[0] || on[2] ? c(on[0] ? 0 : 2) : WIRE} flow={(on[0] || on[2]) && s !== 'COAST'} />
      <Wire d={`M ${xr} 116 V 214`} c={on[1] || on[3] ? c(on[1] ? 1 : 3) : WIRE} flow={(on[1] || on[3]) && s !== 'COAST'} />
      <Dot x={xl} y={165} />
      <Dot x={xr} y={165} />
      <Wire d={`M ${xl} 165 H 218`} c={drive || s === 'BRAKE' ? (s === 'BRAKE' ? HOT : ON) : WIRE} />
      <Wire d={`M 262 165 H ${xr}`} c={drive || s === 'BRAKE' ? (s === 'BRAKE' ? HOT : ON) : WIRE} />
      <circle cx={240} cy={165} r={22} fill="#0b1220" stroke={drive ? ON : s === 'BRAKE' ? HOT : WIRE} strokeWidth={2.5} />
      <Tag x={240} y={169} t="M" c={TXT} anchor="middle" />
      <Tag x={240} y={204} t={drive ? `U_M = ${sim.vout.toFixed(2)} V` : s === 'BRAKE' ? tr(lang, 'induit court-circuité', 'المتحرّض مقصور', 'armature shorted') : tr(lang, 'roue libre', 'دوران حرّ', 'coast')} c={drive ? ON : DIM} anchor="middle" />
      <Fet x={xl} y={240} name="Q3" type="N" on={on[2]} sub="IRF540N" />
      <Fet x={xr} y={240} name="Q4" type="N" on={on[3]} right sub="IRF540N" />
      <Wire d={`M ${xl} 266 V 300`} c={c(2)} flow={on[2] && drive} />
      <Wire d={`M ${xr} 266 V 300`} c={c(3)} flow={on[3] && drive} />
      {/* commande de grille des transistors du haut */}
      <Tag x={20} y={70} t={nn ? 'U1 IR2104' : 'NPN + 10 kΩ'} c={GATE} />
      <Wire d={`M 80 80 V ${nn ? 102 : 78} H ${xl - 26}`} c={GATE} />
      <Tag x={20} y={128} t={nn ? `V_G = ${(p.vdd + 10).toFixed(0)} V` : `V_G = 0 V`} c={GATE} />
      <Tag x={20} y={142} t={nn ? 'V_GS = +10 V' : `V_GS = −${p.vdd} V`} c={GATE} />
      <Tag x={20} y={156} t={nn ? '(bootstrap)' : tr(lang, '(|V_GS| ≤ 20 V)', '(|V_GS| ≤ 20 V)', '(|V_GS| ≤ 20 V)')} c={DIM} />
      <Losses
        x={420}
        y={56}
        w={200}
        title={tr(lang, 'Pertes, avant (2,4 A)', 'الضياع، أمامي (2.4 A)', 'Losses, forward (2.4 A)')}
        max={Math.max(pn.powerW, nnS.powerW)}
        items={[
          { label: 'P/N : P-MOS', w: pn.stage!.losses[0].w, c: nn ? DIM : HOT },
          { label: 'P/N : N-MOS', w: pn.stage!.losses[1].w, c: nn ? DIM : ON },
          { label: 'N/N : N haut', w: nnS.stage!.losses[0].w, c: nn ? ON : DIM },
          { label: 'N/N : N bas', w: nnS.stage!.losses[1].w, c: nn ? ON : DIM },
        ]}
      />
      <Tag x={420} y={196} t={`P/N : ${fmtW(pn.powerW)} · N/N : ${fmtW(nnS.powerW)}`} c={TXT} />
      <Tag x={420} y={212} t={`R_chemin : ${(pn.stage!.rPath! * 1000).toFixed(0)} / ${(nnS.stage!.rPath! * 1000).toFixed(0)} mΩ`} c={DIM} />
      <Tag x={420} y={242} t={tr(lang, 'P-MOS : commande simple,', 'P-MOS: تحكّم بسيط،', 'P-MOS: simple drive,')} c={DIM} />
      <Tag x={420} y={256} t={tr(lang, 'mais R_DS ≈ 2,7× plus grand.', 'لكن R_DS أكبر بنحو 2.7×.', 'but R_DS ≈ 2.7× higher.')} c={DIM} />
      <Tag x={420} y={280} t={tr(lang, 'N-MOS haut : driver bootstrap,', 'N-MOS علوي: مشغّل bootstrap،', 'High N-MOS: bootstrap driver,')} c={DIM} />
      <Tag x={420} y={294} t={tr(lang, 'α < 100 % obligatoire.', 'يلزم α < 100 %.', 'α < 100 % required.')} c={DIM} />
    </svg>
  );
};


/** Formes d'onde continues (polylignes) normalisées par rangée. */
const WaveBox: React.FC<{ x: number; y: number; w: number; title: string; rows: { label: string; color: string; pts: [number, number][]; fmt: (v: number) => string }[] }> = ({ x, y, w, title, rows }) => {
  const rh = 46;
  return (
    <g>
      <rect x={x} y={y} width={w} height={rows.length * rh + 26} rx={8} fill="#020617" stroke="#334155" />
      <text x={x + 10} y={y + 16} fill="#cbd5e1" fontSize={10.5} fontWeight={700}>
        {title}
      </text>
      {rows.map((r, k) => {
        const top = y + 24 + k * rh;
        const vs = r.pts.map((q) => q[1]);
        let lo = Math.min(0, ...vs);
        let hi = Math.max(0, ...vs);
        if (hi - lo < 1e-9) hi = lo + 1;
        const pad = (hi - lo) * 0.08;
        lo -= pad;
        hi += pad;
        const yy = (v: number) => top + rh - 6 - ((v - lo) / (hi - lo)) * (rh - 12);
        const xx = (t: number) => x + 58 + (t / 2) * (w - 66);
        const d = r.pts.map((q, i) => `${i ? 'L' : 'M'} ${xx(q[0]).toFixed(1)} ${yy(q[1]).toFixed(1)}`).join(' ');
        return (
          <g key={r.label}>
            <line x1={x + 58} y1={yy(0)} x2={x + w - 8} y2={yy(0)} stroke="#2c3a4f" strokeDasharray="2 3" />
            <text x={x + 8} y={top + rh / 2 - 2} fill={r.color} fontSize={10} fontFamily="monospace" fontWeight={700}>
              {r.label}
            </text>
            <text x={x + 8} y={top + rh / 2 + 10} fill={DIM} fontSize={8.5} fontFamily="monospace">
              {r.fmt(Math.max(...vs))}
            </text>
            <path d={d} fill="none" stroke={r.color} strokeWidth={1.6} />
          </g>
        );
      })}
    </g>
  );
};

// --------------------------------------------------------------------------- ch. 9 : buck synchrone
const BuckScene: React.FC<Props> = ({ params: p, sim, lang }) => {
  const st = sim.stage!;
  const b = st.buck!;
  const sync = p.syncRect;
  const qx = 200;
  const mv = (v: number) => `${(v * 1000).toFixed(Math.abs(v) < 0.1 ? 1 : 0)} mV`;
  return (
    <svg viewBox="0 0 640 330" className="w-full h-auto" direction="ltr">
      <rect width={640} height={330} fill="#0b1220" rx={12} />
      <Tag x={20} y={26} t={`V_in = ${p.vdd} V`} c={RAIL} />
      <Tag x={620} y={26} t={sync ? tr(lang, 'Buck synchrone', 'خافض متزامن', 'Synchronous buck') : tr(lang, 'Buck à diode', 'خافض بثنائي', 'Diode buck')} c={TXT} anchor="end" />
      <line x1={20} y1={36} x2={qx + 20} y2={36} stroke={RAIL} strokeWidth={2.5} />
      <line x1={20} y1={300} x2={420} y2={300} stroke={GND} strokeWidth={2.5} />
      <Tag x={20} y={316} t="0 V" c={GND} />
      <rect x={30} y={110} width={100} height={90} rx={6} fill="#111827" stroke="#334155" />
      <Tag x={80} y={128} t={sync ? 'IR2181' : 'IR2117'} c={TXT} anchor="middle" />
      <Tag x={80} y={146} t={`D = ${(b.d * 100).toFixed(1)} %`} c={GATE} anchor="middle" />
      <Tag x={80} y={162} t={`f = ${p.pwmFreqKHz} kHz`} c={DIM} anchor="middle" />
      {sync && <Tag x={80} y={178} t={`t_m = ${p.deadTimeNs} ns`} c="#f472b6" anchor="middle" />}
      <Wire d={`M ${qx} 36 V 60`} c={ON} flow />
      <Fet x={qx} y={86} name="Q1" type="N" on sub="IRLZ44N" />
      <Wire d={`M 130 140 H 150 V 98 H ${qx - 26}`} c={GATE} />
      <Wire d={`M ${qx} 112 V 170`} c={ON} flow />
      <Dot x={qx} y={170} c={ON} />
      <Tag x={qx - 10} y={166} t="SW" c={ON} anchor="end" />
      {sync ? (
        <>
          <Fet x={qx} y={222} name="Q2" type="N" on sub="IRLZ44N" />
          <Wire d={`M ${qx} 170 V 196`} c={FW} dash />
          <Wire d={`M 130 188 H 150 V 234 H ${qx - 26}`} c={FW} />
          <Wire d={`M ${qx} 248 V 300`} c={FW} dash />
        </>
      ) : (
        <>
          <Wire d={`M ${qx} 170 V 214`} c={FW} dash />
          <path d={`M ${qx - 9} 232 h 18 l -9 -14 z`} fill={FW} />
          <line x1={qx - 9} y1={216} x2={qx + 9} y2={216} stroke={FW} strokeWidth={2} />
          <Tag x={qx + 16} y={228} t="D2 SS54" c={FW} />
          <Wire d={`M ${qx} 232 V 300`} c={FW} dash />
        </>
      )}
      <Wire d={`M ${qx} 170 H 236`} c={ON} />
      <path d="M 236 170 q 8 -14 16 0 q 8 -14 16 0 q 8 -14 16 0 q 8 -14 16 0" fill="none" stroke="#c4b5fd" strokeWidth={2.2} />
      <Tag x={268} y={150} t={`L = ${p.buckLuH} µH`} c="#c4b5fd" anchor="middle" />
      <Wire d="M 300 170 H 400" c={ON} />
      <Dot x={330} y={170} c={ON} />
      <Wire d="M 330 170 V 222" c={WIRE} />
      <line x1={316} y1={222} x2={344} y2={222} stroke="#f472b6" strokeWidth={3} />
      <line x1={316} y1={230} x2={344} y2={230} stroke="#f472b6" strokeWidth={3} />
      <Wire d="M 330 230 V 300" c={WIRE} />
      <Tag x={312} y={252} t={`${p.buckCuF} µF`} c="#f472b6" anchor="end" />
      <Wire d="M 400 170 V 200" c={ON} />
      <rect x={388} y={200} width={24} height={52} rx={3} fill="none" stroke={TXT} strokeWidth={2} />
      <Wire d="M 400 252 V 300" c={WIRE} />
      <Tag x={410} y={160} t={`${sim.vout.toFixed(1)} V`} c={ON} anchor="end" />
      <Tag x={384} y={280} t={`${p.loadCurrentA} A`} c={ON} anchor="end" />
      <Tag x={20} y={236} t={`ΔI_L = ${b.dI.toFixed(2)} A`} c="#c4b5fd" />
      <Tag x={20} y={252} t={`Δv_out = ${mv(b.vRipple)}`} c="#f472b6" />
      <Tag x={20} y={268} t={`η = ${sim.efficiencyPct.toFixed(1)} %`} c={ON} />
      <Tag x={20} y={284} t={b.dcm ? tr(lang, 'conduction discontinue', 'توصيل متقطّع', 'discontinuous') : b.negI ? tr(lang, 'i_L < 0 en fin de cycle', 'i_L < 0 في آخر الدورة', 'i_L < 0 at cycle end') : tr(lang, 'conduction continue', 'توصيل مستمرّ', 'continuous')} c={b.negI ? HOT : DIM} />
      <WaveBox
        x={432}
        y={40}
        w={196}
        title={tr(lang, 'Deux périodes', 'دورتان', 'Two periods')}
        rows={[
          { label: 'v_SW', color: ON, pts: b.wave.map((q) => [q.t, q.vsw]), fmt: (v) => `${v.toFixed(1)} V` },
          { label: 'i_L', color: '#c4b5fd', pts: b.wave.map((q) => [q.t, q.il]), fmt: (v) => `${v.toFixed(2)} A` },
          { label: 'Δv_out', color: '#f472b6', pts: b.wave.map((q) => [q.t, q.dv]), fmt: (v) => `±${(v * 1000).toFixed(1)} mV` },
        ]}
      />
      <Losses x={440} y={204} w={190} title={`${tr(lang, 'Pertes', 'الضياع', 'Losses')} : ${fmtW(sim.powerW)}`} items={st.losses.slice(0, 4).map((l) => ({ label: l[lang], w: l.w, c: l.fr.startsWith('Q') ? ON : l.fr.startsWith('Bobine') ? '#c4b5fd' : FW }))} />
    </svg>
  );
};

// --------------------------------------------------------------------------- ch. 10 : MOSFET en parallèle
const ParallelScene: React.FC<Props> = ({ params: p, sim, lang }) => {
  const par = sim.stage!.par!;
  const n = par.n;
  const x0 = 70;
  const dx = 80;
  const xs = Array.from({ length: n }, (_, k) => x0 + k * dx);
  const xe = xs[n - 1];
  const hot = (t: number) => (t > IRF540N_TH.tjMax ? HOT : t > 125 ? '#fb923c' : ON);
  const sweep = [1, 2, 3, 4].map((k) => parallelStage({ ...p, nPar: k }).stage.par!);
  const pMax = Math.max(...sweep.map((q) => q.pTot));
  return (
    <svg viewBox="0 0 640 330" className="w-full h-auto" direction="ltr">
      <rect width={640} height={330} fill="#0b1220" rx={12} />
      <Tag x={20} y={26} t={tr(lang, `Charge : ${p.loadCurrentA} A`, `الحمل: ${p.loadCurrentA} A`, `Load: ${p.loadCurrentA} A`)} c={RAIL} />
      <Tag x={620} y={26} t={tr(lang, `${n} × IRF540N en parallèle`, `${n} × IRF540N على التوازي`, `${n} × IRF540N in parallel`)} c={TXT} anchor="end" />
      <line x1={x0 - 30} y1={50} x2={Math.max(xe, x0) + 10} y2={50} stroke={RAIL} strokeWidth={2.5} />
      <line x1={x0 - 30} y1={230} x2={Math.max(xe, x0) + 10} y2={230} stroke={GND} strokeWidth={2.5} />
      <Wire d={`M ${x0 - 30} 50 V 40`} c={ON} flow />
      <Tag x={x0 - 26} y={246} t="0 V" c={GND} />
      <Wire d={`M ${x0 - 50} 140 H ${xe}`} c={GATE} dash />
      <Tag x={x0 - 50} y={132} t="G" c={GATE} />
      {xs.map((x, k) => (
        <g key={k}>
          <Wire d={`M ${x} 50 V 114`} c={ON} flow />
          <Fet x={x + 0} y={140} name={`Q${k + 1}`} type="N" on sub={k === 0 && p.mismatchPct > 0 && n > 1 ? `−${p.mismatchPct} %` : 'IRF540N'} hot={par.tj[k] > 125} />
          <Wire d={`M ${x} 166 V 230`} c={ON} flow />
          <Tag x={x + 6} y={196} t={`${par.i[k].toFixed(1)} A`} c={ON} />
          <Tag x={x + 6} y={210} t={`${par.tj[k].toFixed(0)} °C`} c={hot(par.tj[k])} />
        </g>
      ))}
      <rect x={x0 - 30} y={262} width={Math.max(xe, x0) - x0 + 60} height={16} rx={3} fill="#334155" />
      {Array.from({ length: Math.round((Math.max(xe, x0) - x0 + 60) / 10) }, (_, k) => (
        <line key={k} x1={x0 - 26 + k * 10} y1={278} x2={x0 - 26 + k * 10} y2={292} stroke="#475569" strokeWidth={3} />
      ))}
      <Tag x={x0 - 30} y={308} t={tr(lang, `Dissipateur ${p.rthSa} K/W · T_s = ${par.ts.toFixed(0)} °C`, `مبدّد ${p.rthSa} K/W · T_s = ${par.ts.toFixed(0)} °C`, `Heatsink ${p.rthSa} K/W · T_s = ${par.ts.toFixed(0)} °C`)} c={DIM} />
      <Losses
        x={410}
        y={56}
        w={215}
        title={tr(lang, 'Pertes totales selon N', 'الضياع الكلّي بدلالة N', 'Total losses vs N')}
        max={pMax}
        items={sweep.map((q, k) => ({ label: `N = ${k + 1} · T_j ${Math.max(...q.tj).toFixed(0)} °C`, w: q.pTot, c: k + 1 === n ? ON : DIM }))}
      />
      {n > 1 && (
        <>
          <Tag x={410} y={196} t={tr(lang, `Q1 à froid : ${par.iCold[0].toFixed(2)} A`, `Q1 بارداً: ${par.iCold[0].toFixed(2)} A`, `Q1 cold: ${par.iCold[0].toFixed(2)} A`)} c={TXT} />
          <Tag x={410} y={212} t={tr(lang, `Q1 à chaud : ${par.i[0].toFixed(2)} A`, `Q1 ساخناً: ${par.i[0].toFixed(2)} A`, `Q1 hot: ${par.i[0].toFixed(2)} A`)} c={ON} />
          <Tag x={410} y={228} t={tr(lang, `idéal : ${(p.loadCurrentA / n).toFixed(2)} A chacun`, `المثالي: ${(p.loadCurrentA / n).toFixed(2)} A لكلّ واحد`, `ideal: ${(p.loadCurrentA / n).toFixed(2)} A each`)} c={DIM} />
        </>
      )}
      <Tag x={410} y={258} t="P = I² · R_DS(on) / N" c={DIM} />
      <Tag x={410} y={274} t={tr(lang, 'R_DS(on) ↑ avec T_j : le plus chaud', 'R_DS(on) ↑ مع T_j: الأسخن', 'R_DS(on) ↑ with T_j: the hottest')} c={DIM} />
      <Tag x={410} y={288} t={tr(lang, 'cède du courant aux autres.', 'يعطي تياراً للآخرين.', 'hands current to the others.')} c={DIM} />
    </svg>
  );
};

// --------------------------------------------------------------------------- ch. 10 : aire de sécurité
const SoaScene: React.FC<Props> = ({ params: p, sim, lang }) => {
  const so = sim.stage!.soa!;
  const th = IRF540N_TH;
  const X0 = 60;
  const X1 = 380;
  const Y0 = 290;
  const Y1 = 50;
  const lx = (v: number) => X0 + ((Math.log10(v) - 0) / 3) * (X1 - X0); // 1 V .. 1000 V
  const ly = (i: number) => Y0 - ((Math.log10(i) + 1) / 3) * (Y0 - Y1); // 0,1 A .. 100 A
  const clampY = (i: number) => Math.min(Y0, Math.max(Y1, ly(i)));
  const vMax = 1000;
  const rHot = 0.044 * 2.0; // R_DS(on) à T_j = 175 °C ≈ 2 × la valeur à 25 °C
  const hyper = (P: number) => {
    const pts: string[] = [];
    for (let k = 0; k <= 60; k++) {
      const v = 10 ** ((3 * k) / 60);
      const i = P / v;
      if (i > 100 || i < 0.1) continue;
      pts.push(`${lx(v).toFixed(1)},${ly(i).toFixed(1)}`);
    }
    return pts.join(' ');
  };
  // contour de la SOA (T_C = 25 °C) : R_DS(on), I_D max, P_D, V_DSS
  const v1 = th.idMax * rHot;
  const v2 = th.pd / th.idMax;
  const soaPts: string[] = [`${lx(1)},${clampY(1 / rHot)}`];
  soaPts.push(`${lx(Math.max(1, v1))},${ly(th.idMax)}`, `${lx(v2)},${ly(th.idMax)}`);
  for (let k = 0; k <= 30; k++) {
    const v = v2 * (th.vdss / v2) ** (k / 30);
    soaPts.push(`${lx(v).toFixed(1)},${ly(th.pd / v).toFixed(1)}`);
  }
  soaPts.push(`${lx(th.vdss)},${Y0}`);
  const opX = lx(Math.min(vMax, Math.max(1, p.linVds)));
  const opY = clampY(Math.max(0.1, p.loadCurrentA));
  const ok = so.inSoa && so.tj <= 125;
  return (
    <svg viewBox="0 0 640 330" className="w-full h-auto" direction="ltr">
      <rect width={640} height={330} fill="#0b1220" rx={12} />
      <Tag x={20} y={26} t={tr(lang, 'Aire de sécurité IRF540N (log-log)', 'منطقة الأمان IRF540N (لوغاريتمي)', 'IRF540N safe operating area (log-log)')} c={TXT} />
      <rect x={X0} y={Y1} width={X1 - X0} height={Y0 - Y1} fill="#020617" stroke="#334155" />
      {[1, 10, 100, 1000].map((v) => (
        <g key={v}>
          <line x1={lx(v)} y1={Y1} x2={lx(v)} y2={Y0} stroke="#2c3a4f" />
          <Tag x={lx(v)} y={Y0 + 14} t={`${v} V`} c={DIM} anchor="middle" />
        </g>
      ))}
      {[0.1, 1, 10, 100].map((i) => (
        <g key={i}>
          <line x1={X0} y1={ly(i)} x2={X1} y2={ly(i)} stroke="#2c3a4f" />
          <Tag x={X0 - 6} y={ly(i) + 4} t={`${i} A`} c={DIM} anchor="end" />
        </g>
      ))}
      <polygon points={`${X0},${Y0} ${soaPts.join(' ')}`} fill="#22d3ee" fillOpacity={0.08} stroke="#22d3ee" strokeWidth={1.8} />
      <polyline points={hyper(so.pMaxHere)} fill="none" stroke="#fb923c" strokeWidth={1.8} strokeDasharray="5 4" />
      <Tag x={X1 - 4} y={Y1 + 14} t={`P_D = ${th.pd} W (T_C = 25 °C)`} c="#22d3ee" anchor="end" />
      <Tag x={X1 - 4} y={Y1 + 28} t={tr(lang, `ce refroidissement : ${so.pMaxHere.toFixed(1)} W`, `هذا التبريد: ${so.pMaxHere.toFixed(1)} W`, `this cooling: ${so.pMaxHere.toFixed(1)} W`)} c="#fb923c" anchor="end" />
      <circle cx={opX} cy={opY} r={6} fill={ok ? '#34d399' : so.inSoa ? '#fbbf24' : HOT} stroke="#0b1220" strokeWidth={2} />
      <Tag x={opX + 9} y={opY - 8} t={`${p.linVds} V · ${p.loadCurrentA.toFixed(1)} A`} c={TXT} />
      {/* chaîne thermique */}
      <Tag x={410} y={60} t={tr(lang, 'Chaîne thermique', 'السلسلة الحرارية', 'Thermal chain')} c="#cbd5e1" />
      {[
        { l: 'T_j', v: `${so.tj.toFixed(0)} °C`, c: so.tj > th.tjMax ? HOT : so.tj > 125 ? '#fb923c' : ON },
        { l: 'R_θJC', v: `${th.rjc} K/W`, c: DIM },
        ...(p.heatsink ? [{ l: 'R_θCS', v: `${th.rcs} K/W`, c: DIM }, { l: 'R_θSA', v: `${p.rthSa} K/W`, c: DIM }] : [{ l: 'R_θJA', v: `${th.rja} K/W`, c: DIM }]),
        { l: 'T_a', v: '25 °C', c: SKYC },
      ].map((r, k) => (
        <g key={r.l}>
          <rect x={410} y={70 + k * 32} width={210} height={24} rx={4} fill="#111827" stroke="#1e293b" />
          <Tag x={418} y={86 + k * 32} t={r.l} c={TXT} />
          <Tag x={612} y={86 + k * 32} t={r.v} c={r.c} anchor="end" />
        </g>
      ))}
      <Tag x={410} y={250} t={`P = ${so.p.toFixed(1)} W · R_th = ${so.rth.toFixed(2)} K/W`} c={ON} />
      <Tag x={410} y={266} t={`T_j = 25 + ${so.p.toFixed(1)} × ${so.rth.toFixed(2)}`} c={DIM} />
      <Tag x={410} y={290} t={so.rsaMax125 > 0 ? tr(lang, `T_j ≤ 125 °C ⇒ R_θSA ≤ ${so.rsaMax125.toFixed(2)} K/W`, `T_j ≤ 125 °C ⇒ R_θSA ≤ ${so.rsaMax125.toFixed(2)} K/W`, `T_j ≤ 125 °C ⇒ R_θSA ≤ ${so.rsaMax125.toFixed(2)} K/W`) : tr(lang, 'Aucun dissipateur ne suffit', 'لا يكفي أيّ مبدّد', 'No heatsink is enough')} c={so.rsaMax125 > 0 ? SKYC : HOT} />
    </svg>
  );
};
const SKYC = '#7dd3fc';

export const MosfetStageView: React.FC<Props> = (props) => {
  const { params, lang } = props;
  if (!props.sim.stage) return null;
  const kind = props.sim.stage.kind;
  const scene =
    kind === 'buck' ? <BuckScene {...props} /> : kind === 'parallel' ? <ParallelScene {...props} /> : kind === 'soa' ? <SoaScene {...props} /> : params.exampleId === 'nmos-highside-bootstrap' ? <BootstrapScene {...props} /> : params.exampleId === 'sync-half-bridge' ? <HalfScene {...props} /> : <BridgeScene {...props} />;
  const caption =
    kind === 'buck'
      ? tr(lang, `Jaune : courant de charge · bleu : roue libre · violet : i_L · rose : ondulation de sortie (DCR ${BUCK_DCR * 1000} mΩ, ESR ${BUCK_ESR * 1000} mΩ)`, `أصفر: تيار الحمل · أزرق: الدوران الحرّ · بنفسجي: i_L · وردي: تموّج الخرج (DCR ${BUCK_DCR * 1000} mΩ، ESR ${BUCK_ESR * 1000} mΩ)`, `Yellow: load current · blue: freewheel · violet: i_L · pink: output ripple (DCR ${BUCK_DCR * 1000} mΩ, ESR ${BUCK_ESR * 1000} mΩ)`)
      : kind === 'parallel'
      ? tr(lang, 'Courants et T_j calculés avec R_DS(on)(T_j) et un dissipateur commun (R_θJC 1,15 + R_θCS 0,5 K/W)', 'التيارات وT_j محسوبة بـ R_DS(on)(T_j) ومبدّد مشترك (R_θJC 1.15 + R_θCS 0.5 K/W)', 'Currents and T_j computed with R_DS(on)(T_j) and a shared heatsink (R_θJC 1.15 + R_θCS 0.5 K/W)')
      : kind === 'soa'
      ? tr(lang, 'Cyan : limites en continu déduites de la fiche (R_DS(on) à chaud, I_D 33 A, P_D 130 W à T_C = 25 °C, V_DSS 100 V) · orange : limite réelle avec ce refroidissement (T_a = 25 °C)', 'سماوي: حدود التشغيل المستمرّ المستنتجة من الوثيقة (R_DS(on) ساخناً، I_D 33 A، P_D 130 W عند T_C = 25 °C، V_DSS 100 V) · برتقالي: الحدّ الفعلي مع هذا التبريد (T_a = 25 °C)', 'Cyan: DC limits derived from the datasheet (hot R_DS(on), I_D 33 A, P_D 130 W at T_C = 25 °C, V_DSS 100 V) · orange: real limit with this cooling (T_a = 25 °C)')
      : params.exampleId === 'nmos-highside-bootstrap'
      ? tr(lang, 'Jaune : courant de charge · violet : grille · bleu : bootstrap (D_boot recharge C_boot pendant le temps bas)', 'أصفر: تيار الحمل · بنفسجي: البوابة · أزرق: bootstrap (يعيد D_boot شحن C_boot خلال الزمن المنخفض)', 'Yellow: load current · violet: gate · blue: bootstrap (D_boot recharges C_boot during the low time)')
      : params.exampleId === 'sync-half-bridge'
        ? tr(lang, 'Rose : temps mort (élargi à l’écran) · bleu : roue libre par Q2 ou D2 · rouge : conduction croisée', 'وردي: الزمن الميت (مكبَّر على الشاشة) · أزرق: دوران حرّ عبر Q2 أو D2 · أحمر: توصيل متقاطع', 'Pink: dead time (widened on screen) · blue: freewheel via Q2 or D2 · red: shoot-through')
        : tr(lang, 'Jaune : diagonale passante · rouge : freinage par Q3 + Q4', 'أصفر: القطر الموصل · أحمر: الكبح عبر Q3 + Q4', 'Yellow: conducting diagonal · red: braking through Q3 + Q4');
  return (
    <div className="lab-diagram-stage rounded-xl overflow-hidden border border-stone-800 bg-[#0b1220]">
      {scene}
      <div className="px-4 py-2 text-[11px] text-stone-400 border-t border-stone-800">{caption}</div>
    </div>
  );
};
