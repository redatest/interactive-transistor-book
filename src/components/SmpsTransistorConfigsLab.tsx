import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Cpu,
  Pause,
  Play,
  ShieldAlert,
  ShieldCheck,
  SkipForward,
  Wrench,
} from 'lucide-react';
import { Lang, tr } from '../types';
import {
  TRANSISTOR_CONFIGS,
  TransistorCategory,
  TransistorConfigDef,
  TransistorConfigId,
} from '../data/smpsTransistorData';
import {
  AxialDiode,
  AxialResistor,
  CeramicDisc,
  RealSmpsDefs,
} from './smps/RealSmpsParts';

interface SmpsTransistorConfigsLabProps {
  lang: Lang;
  initialConfigId?: TransistorConfigId;
}

const fmt = (n: number, d = 1) => (Number.isFinite(n) ? n.toFixed(d) : '—');

/** Gold-rimmed PCB solder junction dot. */
const SolderPad: React.FC<{ x: number; y: number; color?: string; r?: number }> = ({
  x,
  y,
  color = '#fbbf24',
  r = 3.2,
}) => <circle cx={x} cy={y} r={r} fill={color} stroke="#0f172a" strokeWidth="1" />;

/** Semi-realistic N-ch or P-ch MOSFET block (D top/S bottom for N-ch; S top/D bottom for P-ch; G left). */
const MosfetBlock: React.FC<{
  x: number;
  y: number;
  channel: 'n' | 'p';
  on: boolean;
  hot?: boolean;
  fault?: boolean;
  label?: string;
  subLabel?: string;
  prefix: string;
}> = ({ x, y, channel, on, hot = false, fault = false, label = 'Q1', subLabel, prefix }) => {
  const isN = channel === 'n';
  const strokeCol = fault ? '#ef4444' : hot ? '#f97316' : on ? '#fbbf24' : '#64748b';
  const chCol = fault ? '#fca5a5' : hot ? '#fdba74' : on ? '#fde047' : '#94a3b8';
  return (
    <g
      transform={`translate(${x}, ${y})`}
      filter={fault || hot ? `url(#${prefix}-glow-red)` : `url(#${prefix}-shadow)`}
    >
      {/* Brushed aluminum heatsink tab */}
      <rect x="-17" y="-27" width="34" height="8" rx="1.5" fill={`url(#${prefix}-metal)`} stroke="#475569" strokeWidth="0.8" />
      <circle cx="0" cy="-23.2" r="2" fill="#0b1d15" />
      {/* Body 52x42 -> G(-26,0) | Top(0,-21) | Bottom(0,+21) */}
      <g className="smps-dark-part">
        <rect
          x="-26"
          y="-21"
          width="52"
          height="42"
          rx="3"
          fill={fault ? '#450a0a' : '#0f1c2e'}
          stroke={strokeCol}
          strokeWidth={on || hot || fault ? 1.8 : 1.2}
        />
        {on && !fault && (
          <rect x="-24" y="-19" width="48" height="38" rx="2" fill={hot ? '#f97316' : '#fbbf24'} opacity="0.1" />
        )}
        {/* Gate */}
        <line x1="-26" y1="0" x2="-14" y2="0" stroke={chCol} strokeWidth="1.8" />
        <line x1="-14" y1="-10" x2="-14" y2="10" stroke={chCol} strokeWidth="2" />
        {/* Channel segments */}
        <line x1="-9.5" y1="-11" x2="-9.5" y2="-5.5" stroke={chCol} strokeWidth="2" />
        <line x1="-9.5" y1="-2.8" x2="-9.5" y2="2.8" stroke={chCol} strokeWidth="2" />
        <line x1="-9.5" y1="5.5" x2="-9.5" y2="11" stroke={chCol} strokeWidth="2" />
        {/* Top & bottom leads */}
        <line x1="0" y1="-21" x2="0" y2="-8.2" stroke={chCol} strokeWidth="1.9" />
        <line x1="0" y1="-8.2" x2="-9.5" y2="-8.2" stroke={chCol} strokeWidth="1.7" />
        <line x1="0" y1="21" x2="0" y2="8.2" stroke={chCol} strokeWidth="1.9" />
        <line x1="0" y1="8.2" x2="-9.5" y2="8.2" stroke={chCol} strokeWidth="1.7" />
        {/* Substrate tie + arrow: inward for N-ch, outward for P-ch */}
        {isN ? (
          <>
            <line x1="0" y1="8.2" x2="0" y2="0" stroke={chCol} strokeWidth="1.4" />
            <line x1="0" y1="0" x2="-7" y2="0" stroke={chCol} strokeWidth="1.4" />
            <polygon points="-9,0 -4.8,-2.4 -4.8,2.4" fill={chCol} />
          </>
        ) : (
          <>
            <line x1="0" y1="-8.2" x2="0" y2="0" stroke={chCol} strokeWidth="1.4" />
            <line x1="0" y1="0" x2="-7.5" y2="0" stroke={chCol} strokeWidth="1.4" />
            <polygon points="-1,0 -5.2,-2.4 -5.2,2.4" fill={chCol} />
          </>
        )}
        {/* Anti-parallel body diode (S->D for N-ch pointing UP; D->S for P-ch pointing UP because S is top) */}
        <line x1="0" y1="-15" x2="14" y2="-15" stroke="#94a3b8" strokeWidth="1.2" />
        <line x1="0" y1="15" x2="14" y2="15" stroke="#94a3b8" strokeWidth="1.2" />
        <line x1="14" y1="-15" x2="14" y2="15" stroke="#94a3b8" strokeWidth="1.2" />
        <polygon points="9.8,4 18.2,4 14,-3.2" fill={fault ? '#ef4444' : '#38bdf8'} stroke="#0f172a" strokeWidth="0.6" />
        <line x1="9.6" y1="-3.5" x2="18.4" y2="-3.5" stroke="#e2e8f0" strokeWidth="1.4" />
        {/* Short flash */}
        {fault && (
          <line x1="-18" y1="-14" x2="18" y2="14" stroke="#fde047" strokeWidth="2.2" strokeDasharray="3 2" />
        )}
      </g>
      {/* Pin labels */}
      <text x="-31" y="-4" textAnchor="end" fill="#fde047" fontSize="6.6" fontWeight="900">G</text>
      <text x="5.5" y="-23.5" fill={isN ? '#f8fafc' : '#6ee7b7'} fontSize="6.5" fontWeight="900">
        {isN ? 'D' : 'S'}
      </text>
      <text x="5.5" y="29" fill={isN ? '#6ee7b7' : '#f8fafc'} fontSize="6.5" fontWeight="900">
        {isN ? 'S' : 'D'}
      </text>
      <text x="31" y="-1" fill={fault ? '#fca5a5' : on ? '#fde047' : '#cbd5e1'} fontSize="8" fontWeight="900">
        {label}
      </text>
      <text x="31" y="9" fill="#93c5fd" fontSize="6.4" fontWeight="700">
        {subLabel ?? (isN ? 'N-MOS' : 'P-MOS')}
      </text>
    </g>
  );
};

/** Semi-realistic BJT block (NPN: C top / E bottom; PNP: E top / C bottom; B left). */
const BjtBlock: React.FC<{
  x: number;
  y: number;
  type: 'npn' | 'pnp';
  on: boolean;
  hot?: boolean;
  fault?: boolean;
  label?: string;
  prefix: string;
}> = ({ x, y, type, on, hot = false, fault = false, label = 'Q1', prefix }) => {
  const isNpn = type === 'npn';
  const strokeCol = fault ? '#ef4444' : hot ? '#f97316' : on ? '#34d399' : '#64748b';
  const fg = fault ? '#fca5a5' : hot ? '#fdba74' : on ? '#6ee7b7' : '#cbd5e1';
  return (
    <g
      transform={`translate(${x}, ${y})`}
      filter={fault || hot ? `url(#${prefix}-glow-red)` : `url(#${prefix}-shadow)`}
    >
      {/* Circular dark epoxy transistor package */}
      <g className="smps-dark-part">
        <circle
          cx="0"
          cy="0"
          r="21"
          fill={fault ? '#450a0a' : '#0f1c2e'}
          stroke={strokeCol}
          strokeWidth={on || hot || fault ? 1.9 : 1.2}
        />
        {/* Base lead + bar */}
        <line x1="-21" y1="0" x2="-7" y2="0" stroke={fg} strokeWidth="2" />
        <line x1="-7" y1="-10.5" x2="-7" y2="10.5" stroke={fg} strokeWidth="2.4" />
        {/* Top leg (C for NPN, E for PNP) */}
        <line x1="-7" y1="-5" x2="6" y2="-13" stroke={fg} strokeWidth="1.9" />
        <line x1="6" y1="-13" x2="6" y2="-21" stroke={fg} strokeWidth="1.9" />
        {/* Bottom leg (E for NPN, C for PNP) */}
        <line x1="-7" y1="5" x2="6" y2="13" stroke={fg} strokeWidth="1.9" />
        <line x1="6" y1="13" x2="6" y2="21" stroke={fg} strokeWidth="1.9" />
        {/* Arrow: NPN points OUT on bottom emitter; PNP points IN on top emitter */}
        {isNpn ? (
          <polygon points="5.5,12.7 -0.8,12 1.8,7.4" fill={fg} />
        ) : (
          <polygon points="-5.8,-5.5 0.6,-5.8 -2,-10.2" fill={fg} />
        )}
        {fault && (
          <line x1="-13" y1="-12" x2="13" y2="12" stroke="#fde047" strokeWidth="2.2" strokeDasharray="3 2" />
        )}
      </g>
      {/* Pin letters */}
      <text x="-25" y="-4" textAnchor="end" fill="#fde047" fontSize="6.6" fontWeight="900">B</text>
      <text x="11" y="-17" fill={isNpn ? '#f8fafc' : '#6ee7b7'} fontSize="6.4" fontWeight="900">
        {isNpn ? 'C' : 'E'}
      </text>
      <text x="11" y="22" fill={isNpn ? '#6ee7b7' : '#f8fafc'} fontSize="6.4" fontWeight="900">
        {isNpn ? 'E' : 'C'}
      </text>
      <text x="27" y="-1" fill={fault ? '#fca5a5' : on ? '#6ee7b7' : '#e2e8f0'} fontSize="7.6" fontWeight="900">
        {label}
      </text>
      <text x="27" y="8.5" fill="#93c5fd" fontSize="6" fontWeight="700">
        {isNpn ? 'NPN' : 'PNP'}
      </text>
    </g>
  );
};

/** Compact ground bar symbol. */
const GndSymbol: React.FC<{ x: number; y: number; label?: string }> = ({ x, y, label }) => (
  <g transform={`translate(${x}, ${y})`}>
    <line x1="-11" y1="0" x2="11" y2="0" stroke="#94a3b8" strokeWidth="2.2" />
    <line x1="-7" y1="4.5" x2="7" y2="4.5" stroke="#94a3b8" strokeWidth="1.8" />
    <line x1="-3.5" y1="9" x2="3.5" y2="9" stroke="#64748b" strokeWidth="1.4" />
    {label && (
      <text x="0" y="19" textAnchor="middle" fill="#94a3b8" fontSize="6.8" fontWeight="800">
        {label}
      </text>
    )}
  </g>
);

/** Realistic vertical Load box (lamp / relay / resistor) with active illumination. */
const LoadBox: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  on: boolean;
  label: string;
  sub?: string;
  danger?: boolean;
}> = ({ x, y, w = 54, h = 38, on, label, sub, danger = false }) => (
  <g transform={`translate(${x}, ${y})`} className="smps-dark-part">
    <rect
      x={-w / 2}
      y={-h / 2}
      width={w}
      height={h}
      rx="4"
      fill={danger ? '#7f1d1d' : on ? '#065f46' : '#0f172a'}
      stroke={danger ? '#ef4444' : on ? '#34d399' : '#64748b'}
      strokeWidth={on || danger ? 1.8 : 1.2}
    />
    {on && !danger && (
      <rect x={-w / 2 + 2} y={-h / 2 + 2} width={w - 4} height={h - 4} rx="2.5" fill="#34d399" opacity="0.16" />
    )}
    <text x="0" y={sub ? -2 : 3} textAnchor="middle" fill={on ? '#ecfdf5' : '#cbd5e1'} fontSize="8" fontWeight="900">
      {label}
    </text>
    {sub && (
      <text x="0" y="10" textAnchor="middle" fill={on ? '#a7f3d0' : '#94a3b8'} fontSize="6.6" fontWeight="700">
        {sub}
      </text>
    )}
  </g>
);

/** Small live readout badge placed right on the schematic. */
const NodeBadge: React.FC<{
  x: number;
  y: number;
  text: string;
  color?: string;
  bg?: string;
  anchor?: 'start' | 'middle' | 'end';
}> = ({ x, y, text, color = '#fde047', bg = '#060f1a', anchor = 'middle' }) => {
  const estW = Math.max(46, text.length * 5.2 + 12);
  const rx = anchor === 'start' ? 0 : anchor === 'end' ? -estW : -estW / 2;
  return (
    <g transform={`translate(${x}, ${y})`} className="smps-dark-part">
      <rect x={rx} y="-9" width={estW} height="16" rx="2.5" fill={bg} stroke={color} strokeWidth="0.9" opacity="0.95" />
      <text x={anchor === 'start' ? 6 : anchor === 'end' ? -6 : 0} y="2.2" textAnchor={anchor} fill={color} fontSize="7.2" fontWeight="800">
        {text}
      </text>
    </g>
  );
};

interface SchematicProps {
  cfg: TransistorConfigDef;
  lang: Lang;
  isOn: boolean;
  phase: number;
  stepIdx: number;
  vcc: number;
  paramVal: number;
  fault: boolean;
}

const TransistorSchematicSvg: React.FC<SchematicProps> = ({
  cfg,
  lang,
  isOn,
  phase,
  stepIdx,
  vcc,
  paramVal,
  fault,
}) => {
  const dash = -(phase * 48) % 240;
  const pfx = `tx-${cfg.id}`;

  const wrap = (content: React.ReactNode, statusLeft: string, statusRight: string, danger = false) => (
    <svg viewBox="0 0 600 318" className="w-full h-auto block">
      <RealSmpsDefs prefix={pfx} />
      <rect
        x="4"
        y="4"
        width="592"
        height="310"
        rx="6"
        fill="#0b1d15"
        stroke={danger ? '#ef4444' : '#0078BF'}
        strokeWidth="1.8"
      />
      {/* Top status strip */}
      <g className="smps-dark-part">
        <rect x="14" y="12" width="212" height="22" rx="3" fill={danger ? '#7f1d1d' : '#061523'} stroke={danger ? '#ef4444' : '#0ea5e9'} strokeWidth="1" />
        <text x="24" y="26.5" fill={danger ? '#fecaca' : '#7dd3fc'} fontSize="8.2" fontWeight="900">
          {statusLeft}
        </text>
        <rect x="358" y="12" width="228" height="22" rx="3" fill="#061523" stroke={danger ? '#ef4444' : isOn ? '#34d399' : '#475569'} strokeWidth="1" />
        <text x="576" y="26.5" textAnchor="end" fill={danger ? '#fca5a5' : isOn ? '#6ee7b7' : '#cbd5e1'} fontSize="8.2" fontWeight="900">
          {statusRight}
        </text>
      </g>
      {content}
    </svg>
  );

  // 01. LOW-SIDE N-MOSFET
  if (cfg.id === 'low_side_nmos') {
    const conducting = fault || isOn;
    const vG = isOn ? 10 : 0;
    const vD = conducting ? 0.1 : vcc;
    const iLoad = conducting ? vcc / 12 : 0;
    return wrap(
      <>
        {/* +VCC Rail */}
        <line x1="250" y1="54" x2="430" y2="54" stroke="#f59e0b" strokeWidth="3" />
        <text x="242" y="57" textAnchor="end" fill="#fde68a" fontSize="9.5" fontWeight="900">+{vcc} V</text>
        {/* Main vertical power path: +VCC -> Load -> Q1(D->S) -> GND */}
        <line x1="340" y1="54" x2="340" y2="159" stroke={conducting ? '#34d399' : '#fbbf24'} strokeWidth="2.8" strokeDasharray={conducting ? '8 6' : 'none'} strokeDashoffset={dash} />
        <line x1="340" y1="201" x2="340" y2="256" stroke={conducting ? '#34d399' : '#64748b'} strokeWidth="2.8" strokeDasharray={conducting ? '8 6' : 'none'} strokeDashoffset={dash} />
        <GndSymbol x={340} y={256} label="GND (0 V)" />
        {/* Freewheeling diode parallel across inductive load */}
        <path d="M 340 70 L 404 70 L 404 134 L 340 134" fill="none" stroke="#93c5fd" strokeWidth="2" />
        <SolderPad x={340} y={70} color="#fbbf24" />
        <SolderPad x={340} y={134} color={conducting ? '#34d399' : '#93c5fd'} />
        <AxialDiode x={404} y={102} w={30} h={11} vertical bandSide="left" label="D" prefix={pfx} />
        <text x="422" y="100" fill="#93c5fd" fontSize="6.8" fontWeight="800">{tr(lang, 'Roue libre', 'تفريغ', 'Flyback')}</text>
        <text x="422" y="110" fill="#94a3b8" fontSize="6.2">1N4007 / UF</text>
        <LoadBox x={340} y={102} w={68} h={42} on={conducting} label={tr(lang, 'CHARGE', 'الحمل', 'LOAD')} sub={conducting ? `${fmt(iLoad, 2)} A` : 'OFF'} danger={fault} />
        <MosfetBlock x={340} y={180} channel="n" on={isOn} fault={fault} label="Q1" subLabel="IRLZ44 / 650V" prefix={pfx} />

        {/* Gate Drive: Driver -> R_G -> Gate; R_GS pull-down to GND */}
        <g className="smps-dark-part">
          <rect x="44" y="162" width="92" height="36" rx="4" fill="#0f172a" stroke={isOn ? '#34d399' : '#64748b'} strokeWidth="1.5" />
          <text x="90" y="177" textAnchor="middle" fill="#e2e8f0" fontSize="8" fontWeight="900">PWM / MCU</text>
          <text x="90" y="190" textAnchor="middle" fill={isOn ? '#6ee7b7' : '#94a3b8'} fontSize="7.4" fontWeight="800">
            {vG} V {isOn ? '(ON)' : '(OFF)'}
          </text>
        </g>
        <line x1="136" y1="180" x2="314" y2="180" stroke={isOn ? '#fde047' : '#64748b'} strokeWidth="2.4" strokeDasharray={isOn ? '6 4' : 'none'} strokeDashoffset={dash} />
        <AxialResistor x={198} y={180} w={36} h={12} bands={['#ef4444', '#ef4444', '#0f172a', '#d4af37']} prefix={pfx} />
        <text x="198" y="164" textAnchor="middle" fill="#fde68a" fontSize="7.2" fontWeight="800">R_G 22 Ω</text>
        {/* Pull-down R_GS */}
        <line x1="258" y1="180" x2="258" y2="256" stroke="#94a3b8" strokeWidth="2" />
        <SolderPad x={258} y={180} color={isOn ? '#fde047' : '#94a3b8'} />
        <AxialResistor x={258} y={218} w={34} h={11} vertical bands={['#78350f', '#0f172a', '#f97316', '#d4af37']} prefix={pfx} />
        <text x="242" y="220" textAnchor="end" fill="#cbd5e1" fontSize="6.8" fontWeight="700">R_GS 10k</text>
        <GndSymbol x={258} y={256} />

        {/* Live voltage badges */}
        <NodeBadge x={286} y={144} text={`V_D = ${fmt(vD, 1)} V`} color={conducting ? '#34d399' : '#fbbf24'} anchor="end" />
        <NodeBadge x={286} y={196} text={`V_GS = ${vG} V`} color={isOn ? '#fde047' : '#94a3b8'} anchor="end" />
        <NodeBadge x={410} y={222} text="V_S = 0 V" color="#6ee7b7" anchor="start" />
        {/* Danger reminder when OFF */}
        {!conducting && (
          <NodeBadge
            x={436}
            y={152}
            text={`⚠ ${tr(lang, `Charge à +${vcc} V`, `الحمل +${vcc}V`, `Live at +${vcc} V`)}`}
            color="#fbbf24"
            anchor="start"
          />
        )}
        {/* Bottom summary bar */}
        <text x="20" y="299" fill="#94a3b8" fontSize="8.2">
          {fault
            ? tr(lang, '⚠ Q1 en court-circuit D–S : la charge reste alimentée en continu !', '⚠ قصر في Q1: الحمل يعمل باستمرار دون توقف!', '⚠ Q1 shorted D–S: load stays permanently energized!')
            : tr(lang, 'Pilotage simple : la Source est toujours à 0 V (V_GS = V_G).', 'قيادة سهلة: المصدر متصل بالأرضي دائماً (V_GS = V_G).', 'Simple drive: Source is always at 0 V (V_GS = V_G).')}
        </text>
      </>,
      `LOW-SIDE · N-MOS`,
      fault ? 'SHORT D–S !' : conducting ? `ON · V_D ≈ 0,1 V · ${fmt(iLoad, 2)} A` : `OFF · V_D = +${vcc} V`,
      fault
    );
  }

  // 02. HIGH-SIDE P-MOSFET
  if (cfg.id === 'high_side_pmos') {
    const conducting = !fault && isOn;
    const vG = conducting ? 0.2 : vcc;
    const vGs = vG - vcc;
    const overVgs = vcc > 18 && conducting;
    return wrap(
      <>
        {/* +VCC Rail */}
        <line x1="210" y1="54" x2="430" y2="54" stroke="#f59e0b" strokeWidth="3" />
        <text x="202" y="57" textAnchor="end" fill="#fde68a" fontSize="9.5" fontWeight="900">+{vcc} V</text>
        {/* Main high-side path: +VCC -> Q1(P-MOS S->D) -> Load -> GND */}
        <line x1="340" y1="54" x2="340" y2="97" stroke={conducting ? '#34d399' : '#fbbf24'} strokeWidth="2.8" strokeDasharray={conducting ? '8 6' : 'none'} strokeDashoffset={dash} />
        <line x1="340" y1="139" x2="340" y2="256" stroke={conducting ? '#34d399' : '#64748b'} strokeWidth="2.8" strokeDasharray={conducting ? '8 6' : 'none'} strokeDashoffset={dash} />
        <MosfetBlock x={340} y={118} channel="p" on={conducting} hot={overVgs} label="Q1" subLabel="P-MOSFET" prefix={pfx} />
        <LoadBox x={340} y={214} w={68} h={42} on={conducting} label={tr(lang, 'CHARGE', 'الحمل', 'LOAD')} sub={conducting ? `+${vcc} V` : '0 V (SÛR)'} />
        <GndSymbol x={340} y={256} label="GND (0 V)" />

        {/* R_pullup between +VCC (S) and Gate */}
        <line x1="252" y1="54" x2="252" y2="118" stroke="#fbbf24" strokeWidth="2.1" />
        <SolderPad x={252} y={54} color="#fbbf24" />
        <SolderPad x={252} y={118} color={conducting ? '#34d399' : '#fbbf24'} />
        <AxialResistor x={252} y={84} w={30} h={10.5} vertical bands={['#78350f', '#0f172a', '#f97316', '#d4af37']} prefix={pfx} />
        <text x="236" y="86" textAnchor="end" fill="#fde68a" fontSize="6.8" fontWeight="800">R_pull 10k</text>
        <line x1="252" y1="118" x2="314" y2="118" stroke={conducting ? '#34d399' : '#fbbf24'} strokeWidth="2.2" />

        {/* NPN level-shifter Q_drv pulling Gate LOW */}
        <line x1="252" y1="118" x2="252" y2="162" stroke={conducting ? '#34d399' : '#64748b'} strokeWidth="2" />
        <line x1="204" y1="162" x2="252" y2="162" stroke={conducting ? '#34d399' : '#64748b'} strokeWidth="2" />
        <BjtBlock x={198} y={204} type="npn" on={conducting} fault={fault} label="Q_drv" prefix={pfx} />
        <line x1="204" y1="162" x2="204" y2="183" stroke={conducting ? '#34d399' : '#64748b'} strokeWidth="2" />
        <line x1="204" y1="225" x2="204" y2="256" stroke="#64748b" strokeWidth="2" />
        <GndSymbol x={204} y={256} />

        {/* MCU command into Q_drv base */}
        <g className="smps-dark-part">
          <rect x="34" y="187" width="72" height="34" rx="4" fill="#0f172a" stroke={isOn ? '#34d399' : '#64748b'} strokeWidth="1.4" />
          <text x="70" y="201" textAnchor="middle" fill="#e2e8f0" fontSize="7.4" fontWeight="900">MCU 3,3 V</text>
          <text x="70" y="213" textAnchor="middle" fill={isOn ? '#6ee7b7' : '#94a3b8'} fontSize="7" fontWeight="800">
            {isOn ? 'HIGH (ON)' : 'LOW (OFF)'}
          </text>
        </g>
        <line x1="106" y1="204" x2="177" y2="204" stroke={isOn ? '#fde047' : '#64748b'} strokeWidth="2" />
        <AxialResistor x={140} y={204} w={28} h={10} bands={['#78350f', '#0f172a', '#ef4444', '#d4af37']} prefix={pfx} />
        <text x="140" y="191" textAnchor="middle" fill="#cbd5e1" fontSize="6.5" fontWeight="700">1 kΩ</text>

        <NodeBadge x={436} y={102} text={`V_GS = ${fmt(vGs, 1)} V`} color={overVgs ? '#ef4444' : conducting ? '#34d399' : '#94a3b8'} anchor="start" />
        <NodeBadge x={436} y={128} text={`V_G = ${fmt(vG, 1)} V`} color="#fde047" anchor="start" />
        <NodeBadge x={436} y={214} text={conducting ? `V_load = +${vcc} V` : 'V_load = 0 V ✓'} color={conducting ? '#6ee7b7' : '#7dd3fc'} anchor="start" />

        {overVgs && (
          <text x="436" y="72" fill="#f87171" fontSize="7.2" fontWeight="900">
            ⚠ |V_GS| &gt; 20 V ! {tr(lang, 'Ajouter Zener 12 V', 'أضف زينر 12V', 'Add 12 V Zener')}
          </text>
        )}
        <text x="20" y="299" fill="#94a3b8" fontSize="8.2">
          {fault
            ? tr(lang, '⚠ Q_drv coupé : R_pull maintient V_G = +VCC, le P-MOS reste coincé OFF.', '⚠ انقطاع Q_drv: يبقى P-MOS مطفأً دائماً.', '⚠ Open Q_drv: R_pull keeps P-MOS locked OFF.')
            : tr(lang, 'Charge reliée à la masse : 0 V garanti quand Q1 est OFF (plus sûr).', 'الحمل متصل بالأرضي: 0V مضمونة عند الإطفاء (أكثر أماناً).', 'Grounded load: guaranteed 0 V when OFF (safer).')}
        </text>
      </>,
      'HIGH-SIDE · P-MOS',
      fault ? 'Q_drv OUVERT (OFF)' : conducting ? `ON · V_GS = ${fmt(vGs, 1)} V` : 'OFF · V_load = 0 V',
      fault || overVgs
    );
  }

  // 03. HIGH-SIDE N-MOSFET + BOOTSTRAP
  if (cfg.id === 'high_side_nmos') {
    const bootCollapsed = fault;
    const conducting = isOn && !bootCollapsed;
    const vBoot = bootCollapsed ? Math.max(2.2, 4.5 - Math.sin(phase * 3) * 0.6) : 11.4;
    const vS = conducting ? vcc : bootCollapsed && isOn ? vcc * 0.58 : 0;
    const vG = isOn ? vS + vBoot : 0;
    return wrap(
      <>
        {/* +VCC Bus */}
        <line x1="250" y1="54" x2="430" y2="54" stroke="#f59e0b" strokeWidth="3" />
        <text x="242" y="57" textAnchor="end" fill="#fde68a" fontSize="9.5" fontWeight="900">+{vcc} V</text>
        {/* Main high-side N-MOS -> SW -> Load -> GND */}
        <line x1="340" y1="54" x2="340" y2="101" stroke={conducting || (fault && isOn) ? '#fbbf24' : '#64748b'} strokeWidth="2.8" strokeDasharray={isOn ? '8 6' : 'none'} strokeDashoffset={dash} />
        <line x1="340" y1="143" x2="340" y2="256" stroke={conducting ? '#34d399' : '#64748b'} strokeWidth="2.8" strokeDasharray={conducting ? '8 6' : 'none'} strokeDashoffset={dash} />
        <SolderPad x={340} y={168} color="#38bdf8" />
        <text x="352" y="171" fill="#7dd3fc" fontSize="8" fontWeight="900">SW</text>
        <MosfetBlock x={340} y={122} channel="n" on={conducting} hot={fault && isOn} label="Q1" subLabel="N-MOS HIGH" prefix={pfx} />
        <LoadBox x={340} y={214} w={68} h={40} on={conducting} label={tr(lang, 'CHARGE', 'الحمل', 'LOAD')} sub={conducting ? `${fmt(vS, 0)} V` : fault && isOn ? `${fmt(vS, 0)} V (CHUTE)` : '0 V'} danger={fault && isOn} />
        <GndSymbol x={340} y={256} label="GND (0 V)" />

        {/* +12 V Auxiliary -> D_boot -> VB node -> C_boot -> SW */}
        <text x="36" y="76" fill="#38bdf8" fontSize="8.4" fontWeight="900">+12 V DRV</text>
        <line x1="36" y1="84" x2="218" y2="84" stroke="#38bdf8" strokeWidth="2.4" />
        <AxialDiode x={118} y={84} w={30} h={11} label="D_boot" prefix={pfx} />
        <SolderPad x={218} y={84} color={bootCollapsed ? '#ef4444' : '#38bdf8'} />
        <text x="218" y="73" textAnchor="middle" fill={bootCollapsed ? '#fca5a5' : '#7dd3fc'} fontSize="7.4" fontWeight="900">
          VB ≈ {fmt(vS + vBoot, 1)} V
        </text>
        {/* C_boot cleanly vertically between VB (84) and SW (168) */}
        <line x1="218" y1="84" x2="218" y2="168" stroke={bootCollapsed ? '#ef4444' : '#38bdf8'} strokeWidth="2.2" strokeDasharray={bootCollapsed ? '4 4' : 'none'} />
        <CeramicDisc x={218} y={122} r={12.5} color="blue" inline="vertical" label="Cb" fault={bootCollapsed} prefix={pfx} />
        <text x="236" y="119" fill={bootCollapsed ? '#fca5a5' : '#7dd3fc'} fontSize="6.8" fontWeight="800">
          {bootCollapsed ? 'C_boot SEC!' : `${fmt(vBoot, 1)} V`}
        </text>
        <line x1="218" y1="168" x2="340" y2="168" stroke="#38bdf8" strokeWidth="2.2" />

        {/* Floating Driver Box */}
        <g className="smps-dark-part">
          <rect x="78" y="110" width="96" height="44" rx="4" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="126" y="127" textAnchor="middle" fill="#e2e8f0" fontSize="8" fontWeight="900">HB DRIVER</text>
          <text x="126" y="140" textAnchor="middle" fill="#7dd3fc" fontSize="6.6" fontWeight="700">
            {fault ? '100% DC (pas de recharge)' : 'Flottant sur SW'}
          </text>
        </g>
        <polyline points="174,122 314,122" fill="none" stroke={bootCollapsed ? '#ef4444' : isOn ? '#fde047' : '#64748b'} strokeWidth="2.2" />
        <line x1="174" y1="142" x2="208" y2="142" stroke="#38bdf8" strokeWidth="1.6" />
        <line x1="208" y1="142" x2="208" y2="168" stroke="#38bdf8" strokeWidth="1.6" />

        <NodeBadge x={436} y={102} text={`V_G = ${fmt(vG, 1)} V`} color={isOn ? '#fde047' : '#94a3b8'} anchor="start" />
        <NodeBadge x={436} y={128} text={`V_S = ${fmt(vS, 1)} V`} color="#7dd3fc" anchor="start" />
        <NodeBadge x={436} y={154} text={`V_GS = ${fmt(vG - vS, 1)} V`} color={bootCollapsed ? '#ef4444' : conducting ? '#34d399' : '#94a3b8'} anchor="start" />

        <text x="20" y="299" fill="#94a3b8" fontSize="8.2">
          {fault
            ? tr(lang, '⚠ C_boot ne se recharge plus : V_GS chute → Q1 passe en zone linéaire et grille !', '⚠ تلف C_boot: ينهار V_GS فيسخن Q1 بشدة ويحترق!', '⚠ C_boot not recharging: V_GS collapses → Q1 burns in linear mode!')
            : tr(lang, 'C_boot se recharge via D_boot quand SW=0 V, puis soulève V_G au-dessus de +VCC.', 'يشحن C_boot عند SW=0V ثم يرفع V_G فوق +VCC بمقدار 12V.', 'C_boot charges through D_boot at SW=0 V, then lifts V_G above +VCC.')}
        </text>
      </>,
      'HIGH-SIDE · N-MOS BOOTSTRAP',
      fault ? 'V_boot EFFONDRÉ !' : conducting ? `ON · V_G = ${fmt(vG, 1)} V (> V_CC)` : 'RECHARGE C_boot (SW = 0 V)',
      fault
    );
  }

  // 04. PUSH-PULL / TOTEM-POLE DRIVER
  if (cfg.id === 'push_pull') {
    const q1On = isOn;
    const q2On = !isOn && !fault;
    const vGate = isOn ? 11.3 : fault ? 6.2 : 0.7;
    const pts: [number, number][] = Array.from({ length: 60 }, (_, i) => {
      const t = i / 59;
      const cyc = (t * 2 + phase * 0.4) % 1;
      let v = 0;
      if (cyc < 0.45) v = 11.3 * Math.min(1, (cyc / 0.04));
      else if (fault) v = 11.3 * Math.exp(-(cyc - 0.45) * 2.2);
      else v = 11.3 * Math.exp(-(cyc - 0.45) * 26);
      return [414 + t * 158, 250 - (v / 13) * 44];
    });
    return wrap(
      <>
        <line x1="160" y1="54" x2="290" y2="54" stroke="#f59e0b" strokeWidth="2.8" />
        <text x="152" y="57" textAnchor="end" fill="#fde68a" fontSize="9" fontWeight="900">+12 V</text>
        {/* Totem-pole stack: Q1 NPN (top) / Q2 PNP (bottom) */}
        <line x1="226" y1="54" x2="226" y2="87" stroke={q1On ? '#fbbf24' : '#64748b'} strokeWidth="2.4" />
        <line x1="226" y1="129" x2="226" y2="177" stroke={q1On ? '#34d399' : q2On ? '#38bdf8' : '#64748b'} strokeWidth="2.4" />
        <line x1="226" y1="219" x2="226" y2="256" stroke={q2On ? '#38bdf8' : '#64748b'} strokeWidth="2.4" />
        <GndSymbol x={226} y={256} label="GND" />
        {/* Q1 NPN (Collector top, Emitter bottom) */}
        <BjtBlock x={220} y={108} type="npn" on={q1On} label="Q1" prefix={pfx} />
        {/* Q2 PNP (Emitter top, Collector bottom) */}
        <BjtBlock x={220} y={198} type="pnp" on={q2On} fault={fault} label="Q2" prefix={pfx} />

        {/* Common input IN -> both bases */}
        <g className="smps-dark-part">
          <rect x="34" y="136" width="76" height="36" rx="4" fill="#0f172a" stroke={isOn ? '#34d399' : '#64748b'} strokeWidth="1.5" />
          <text x="72" y="151" textAnchor="middle" fill="#e2e8f0" fontSize="8" fontWeight="900">PWM IN</text>
          <text x="72" y="164" textAnchor="middle" fill={isOn ? '#6ee7b7' : '#94a3b8'} fontSize="7.4" fontWeight="800">
            {isOn ? 'HIGH (12 V)' : 'LOW (0 V)'}
          </text>
        </g>
        <line x1="110" y1="154" x2="162" y2="154" stroke="#fde047" strokeWidth="2.2" />
        <SolderPad x={162} y={154} color="#fde047" />
        <polyline points="162,154 162,108 199,108" fill="none" stroke={q1On ? '#fde047' : '#64748b'} strokeWidth="2" />
        <polyline points="162,154 162,198 199,198" fill="none" stroke={q2On ? '#38bdf8' : '#64748b'} strokeWidth="2" />

        {/* Output node -> R_G -> Power MOSFET Gate */}
        <SolderPad x={226} y={154} color={q1On ? '#34d399' : '#38bdf8'} />
        <line x1="226" y1="154" x2="452" y2="154" stroke={q1On ? '#34d399' : q2On ? '#38bdf8' : '#64748b'} strokeWidth="2.5" strokeDasharray={q1On || q2On ? '6 4' : 'none'} strokeDashoffset={q1On ? dash : -dash} />
        <AxialResistor x={338} y={154} w={36} h={12} bands={['#78350f', '#0f172a', '#0f172a', '#d4af37']} prefix={pfx} />
        <text x="338" y="138" textAnchor="middle" fill="#fde68a" fontSize="7.2" fontWeight="800">R_G 10 Ω</text>
        <text x="338" y="176" textAnchor="middle" fill={q1On ? '#6ee7b7' : '#7dd3fc'} fontSize="7.2" fontWeight="800">
          {q1On ? 'I_charge →' : q2On ? '← I_décharge' : 'Bloqué !'}
        </text>
        <MosfetBlock x={478} y={154} channel="n" on={isOn} hot={fault && !isOn} label="Q_pwr" subLabel="C_iss" prefix={pfx} />
        <line x1="478" y1="175" x2="478" y2="184" stroke="#64748b" strokeWidth="2" />
        <GndSymbol x={478} y={184} />

        {/* Mini V_GS scope showing fast vs slow turn-off */}
        <rect x="404" y="204" width="178" height="62" rx="4" fill="#060f1a" stroke="#1e293b" />
        <text x="412" y="217" fill={fault ? '#f87171' : '#34d399'} fontSize="7" fontWeight="800">
          {fault ? 'Descente lente (Q2 mort) !' : 'V_GS net (< 40 ns)'}
        </text>
        <path d={pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')} fill="none" stroke={fault ? '#ef4444' : '#34d399'} strokeWidth="2.2" />

        <NodeBadge x={312} y={96} text={q1On ? 'Q1 SOURCE (+2 A)' : 'Q1 OFF'} color={q1On ? '#fbbf24' : '#94a3b8'} />
        <NodeBadge x={312} y={226} text={fault ? 'Q2 COUPÉ !' : q2On ? 'Q2 SINK (−2 A)' : 'Q2 OFF'} color={fault ? '#ef4444' : q2On ? '#38bdf8' : '#94a3b8'} />

        <text x="20" y="299" fill="#94a3b8" fontSize="8.2">
          {fault
            ? tr(lang, '⚠ Q2 PNP coupé : la grille reste chargée → MOSFET lent à s’éteindre et surchauffe !', '⚠ انقطاع Q2: تبقى البوابة مشحونة فينطفئ الترانزستور ببطء ويسخن!', '⚠ Open Q2 PNP: gate drains slowly → severe switching heat!')
            : tr(lang, 'V_G(Q_pwr) ≈ ' + fmt(vGate, 1) + ' V — charge/décharge rapide sans charger le microcontrôleur.', 'شحن وتفريغ سريع للبوابة دون إجهاد المتحكم.', 'Fast gate charge/discharge without overloading the PWM/MCU pin.')}
        </text>
      </>,
      'PUSH-PULL · TOTEM-POLE',
      fault ? 'PNP Q2 COUPÉ !' : q1On ? 'CHARGE (Q1 NPN ON)' : 'DÉCHARGE (Q2 PNP ON)',
      fault
    );
  }

  // 05. HALF-BRIDGE WITH DEAD-TIME / SHOOT-THROUGH FAULT
  if (cfg.id === 'half_bridge') {
    const q1On = fault || stepIdx === 0;
    const q2On = fault || stepIdx === 2;
    const isDead = !fault && (stepIdx === 1 || stepIdx === 3);
    const vSw = fault ? vcc / 2 : q1On ? vcc : q2On ? 0 : vcc / 2;
    const scopeW = 180;
    const drawPulse = (yBase: number, highRange: [number, number][]) => {
      const d: string[] = [];
      for (let i = 0; i <= 50; i++) {
        const u = i / 50;
        const hi = highRange.some(([a, b]) => u >= a && u <= b);
        d.push(`${i === 0 ? 'M' : 'L'} ${(396 + u * scopeW).toFixed(1)} ${(hi ? yBase - 14 : yBase).toFixed(1)}`);
      }
      return d.join(' ');
    };
    return wrap(
      <>
        {/* +VBUS */}
        <line x1="210" y1="54" x2="400" y2="54" stroke={fault ? '#ef4444' : '#f59e0b'} strokeWidth="3.2" />
        <text x="202" y="57" textAnchor="end" fill="#fde68a" fontSize="9.5" fontWeight="900">+{vcc} V BUS</text>
        {/* Q1 + SW + Q2 */}
        <line x1="300" y1="54" x2="300" y2="87" stroke={fault ? '#ef4444' : q1On ? '#fbbf24' : '#64748b'} strokeWidth="2.8" strokeDasharray={q1On ? '8 5' : 'none'} strokeDashoffset={dash} />
        <line x1="300" y1="129" x2="300" y2="177" stroke={fault ? '#ef4444' : q1On ? '#fbbf24' : q2On ? '#34d399' : '#64748b'} strokeWidth="2.8" strokeDasharray={q1On || q2On ? '8 5' : 'none'} strokeDashoffset={dash} />
        <line x1="300" y1="219" x2="300" y2="256" stroke={fault ? '#ef4444' : q2On ? '#34d399' : '#64748b'} strokeWidth="2.8" strokeDasharray={q2On ? '8 5' : 'none'} strokeDashoffset={dash} />
        <GndSymbol x={300} y={256} label="GND" />
        {/* Shoot-through glowing arc */}
        {fault && (
          <line x1="300" y1="54" x2="300" y2="256" stroke="#fde047" strokeWidth="6" strokeDasharray="10 6" strokeDashoffset={dash} opacity="0.55" />
        )}
        <MosfetBlock x={300} y={108} channel="n" on={q1On} fault={fault} label="Q1" subLabel="HIGH" prefix={pfx} />
        <MosfetBlock x={300} y={198} channel="n" on={q2On} fault={fault} label="Q2" subLabel="LOW" prefix={pfx} />

        {/* SW midpoint -> Load */}
        <SolderPad x={300} y={154} color={fault ? '#ef4444' : '#38bdf8'} />
        <line x1="300" y1="154" x2="462" y2="154" stroke={fault ? '#ef4444' : '#38bdf8'} strokeWidth="2.6" />
        <NodeBadge x={402} y={139} text={`SW = ${fmt(vSw, 0)} V`} color={fault ? '#ef4444' : '#7dd3fc'} />
        <LoadBox x={496} y={154} w={68} h={34} on={!isDead && !fault} label={tr(lang, 'TRANSFO / L', 'محوّل / L', 'XFMR / L')} danger={fault} />

        {/* HB Driver */}
        <g className="smps-dark-part">
          <rect x="42" y="114" width="110" height="84" rx="4" fill="#0f172a" stroke={fault ? '#ef4444' : '#38bdf8'} strokeWidth="1.6" />
          <text x="97" y="138" textAnchor="middle" fill="#e2e8f0" fontSize="8.5" fontWeight="900">HB DRIVER</text>
          <text x="97" y="154" textAnchor="middle" fill={fault ? '#fca5a5' : isDead ? '#7dd3fc' : '#6ee7b7'} fontSize="7.4" fontWeight="800">
            {fault ? 'DEAD-TIME = 0 !' : isDead ? 'DEAD-TIME ✓' : q1On ? 'HO = ON' : 'LO = ON'}
          </text>
          <text x="97" y="170" textAnchor="middle" fill="#94a3b8" fontSize="6.5">IR2110 / UCC21520</text>
        </g>
        <polyline points="152,128 214,128 214,108 274,108" fill="none" stroke={q1On ? '#fbbf24' : '#64748b'} strokeWidth="2.2" />
        <polyline points="152,180 214,180 214,198 274,198" fill="none" stroke={q2On ? '#34d399' : '#64748b'} strokeWidth="2.2" />
        <text x="180" y="122" fill="#fde047" fontSize="6.8" fontWeight="900">HO</text>
        <text x="180" y="194" fill="#6ee7b7" fontSize="6.8" fontWeight="900">LO</text>

        {/* Dead-time timing scope */}
        <rect x="388" y="192" width="196" height="82" rx="4" fill="#060f1a" stroke={fault ? '#ef4444' : '#1e293b'} />
        <text x="396" y="206" fill={fault ? '#f87171' : '#cbd5e1'} fontSize="7" fontWeight="800">
          {fault ? '⚠ CHEVAUCHEMENT (SHORT) !' : 'Chronogramme HO / LO + Dead-Time'}
        </text>
        <text x="396" y="222" fill="#fbbf24" fontSize="6.4" fontWeight="800">HO</text>
        <path d={drawPulse(234, fault ? [[0, 0.56]] : [[0.04, 0.42]])} fill="none" stroke="#fbbf24" strokeWidth="2" />
        <text x="396" y="250" fill="#34d399" fontSize="6.4" fontWeight="800">LO</text>
        <path d={drawPulse(262, fault ? [[0.42, 1]] : [[0.54, 0.92]])} fill="none" stroke="#34d399" strokeWidth="2" />
        {!fault && (
          <rect x={396 + 0.42 * scopeW} y="212" width={0.12 * scopeW} height="56" fill="#38bdf8" opacity="0.18" />
        )}

        <text x="20" y="299" fill="#94a3b8" fontSize="8.2">
          {fault
            ? tr(lang, '⚠ SHOOT-THROUGH : Q1 et Q2 conduisent ensemble → court-circuit direct +VBUS → GND !', '⚠ قصر مباشر (Shoot-Through): توصيل Q1 و Q2 معاً يدمر الدارة!', '⚠ SHOOT-THROUGH: Q1 & Q2 ON together shorts +VBUS straight to GND!')
            : isDead
            ? tr(lang, 'Temps mort actif : Q1 et Q2 sont OFF ensemble (~200–500 ns) pour éviter tout court-circuit.', 'الزمن الميت فعّال: كلا الترانزستورين مطفأان لتفادي القصر.', 'Dead-time active: both switches OFF briefly to prevent shoot-through.')
            : tr(lang, 'Alternance Q1 ON (SW = +VBUS) / Q2 ON (SW = 0 V) séparée par un Dead-Time.', 'تبادل بين Q1 و Q2 مع فاصل زمني ميت إلزامي.', 'Alternating Q1 ON (SW=+VBUS) / Q2 ON (SW=0 V) with dead-time gap.')}
        </text>
      </>,
      'HALF-BRIDGE · DEAD-TIME',
      fault ? 'SHOOT-THROUGH !' : isDead ? 'DEAD-TIME (OFF/OFF)' : q1On ? 'Q1 ON · SW = +VBUS' : 'Q2 ON · SW = 0 V',
      fault
    );
  }

  // 06. EMITTER FOLLOWER (COMMON COLLECTOR)
  if (cfg.id === 'emitter_follower') {
    const vB = Math.min(vcc, paramVal);
    const vE = fault ? 0 : Math.max(0, vB - 0.7);
    const iLoad = vE / 20;
    const pDiss = (vcc - vE) * iLoad;
    const hot = pDiss > 1.4;
    return wrap(
      <>
        <line x1="250" y1="54" x2="430" y2="54" stroke="#f59e0b" strokeWidth="3" />
        <text x="242" y="57" textAnchor="end" fill="#fde68a" fontSize="9.5" fontWeight="900">+{vcc} V</text>
        {/* Collector directly to +VCC; Emitter -> Load -> GND */}
        <line x1="340" y1="54" x2="340" y2="117" stroke="#f59e0b" strokeWidth="2.6" />
        <line x1="340" y1="159" x2="340" y2="256" stroke={vE > 0.2 ? '#34d399' : '#64748b'} strokeWidth="2.6" strokeDasharray={vE > 0.2 ? '8 6' : 'none'} strokeDashoffset={dash} />
        <BjtBlock x={334} y={138} type="npn" on={vE > 0.2} hot={hot} fault={fault} label="Q1" prefix={pfx} />
        <LoadBox x={340} y={214} w={72} h={42} on={vE > 0.2} label="R_L 20 Ω" sub={`${fmt(iLoad, 2)} A`} danger={fault} />
        <GndSymbol x={340} y={256} label="GND (0 V)" />

        {/* Input Base voltage source */}
        <g className="smps-dark-part">
          <rect x="44" y="120" width="102" height="36" rx="4" fill="#0f172a" stroke="#fde047" strokeWidth="1.5" />
          <text x="95" y="135" textAnchor="middle" fill="#fde68a" fontSize="7.8" fontWeight="900">V_B (Référence)</text>
          <text x="95" y="148" textAnchor="middle" fill="#ffffff" fontSize="8.6" fontWeight="900">
            {fmt(vB, 1)} V
          </text>
        </g>
        <line x1="146" y1="138" x2="313" y2="138" stroke="#fde047" strokeWidth="2.2" />
        <AxialResistor x={224} y={138} w={34} h={11} bands={['#78350f', '#0f172a', '#ef4444', '#d4af37']} prefix={pfx} />
        <text x="224" y="123" textAnchor="middle" fill="#cbd5e1" fontSize="6.8" fontWeight="700">R_B 1k</text>

        {/* Equation & Live Power loss */}
        <NodeBadge x={436} y={114} text={`V_E = ${fmt(vE, 1)} V`} color={fault ? '#ef4444' : '#34d399'} anchor="start" />
        <NodeBadge x={436} y={142} text={`V_BE ≈ 0,7 V`} color="#fde047" anchor="start" />
        <NodeBadge x={436} y={170} text={`P_Q1 = ${fmt(pDiss, 2)} W`} color={hot ? '#f97316' : '#7dd3fc'} anchor="start" />
        {hot && !fault && (
          <text x="436" y="198" fill="#fb923c" fontSize="7.2" fontWeight="900">
            ⚠ {tr(lang, 'Chauffe ! Radiateur requis', 'سخونة! يلزم مشتت حراري', 'Hot! Heatsink needed')}
          </text>
        )}

        <text x="20" y="299" fill="#94a3b8" fontSize="8.2">
          {fault
            ? tr(lang, '⚠ Jonction B–E coupée : V_B présent mais la sortie V_E reste à 0 V.', '⚠ انقطاع وصلة B–E: يبقى الخرج V_E عند 0V رغم وجود V_B.', '⚠ Open B–E junction: V_B is present yet V_E collapses to 0 V.')
            : tr(lang, 'Suiveur : V_E = V_B − 0,7 V (gain de tension ≈ 1, fort gain de courant β).', 'تابع جهد: V_E = V_B − 0.7V مع تكبير عالٍ للتيار.', 'Follower: V_E = V_B − 0.7 V (voltage gain ≈ 1, high current gain β).')}
        </text>
      </>,
      'COLLECTEUR COMMUN · SUIVEUR',
      fault ? 'B–E COUPÉ (0 V)' : `V_E = ${fmt(vE, 1)} V · P = ${fmt(pDiss, 2)} W`,
      fault || hot
    );
  }

  // 07. COMMON EMITTER BJT SWITCH
  if (cfg.id === 'common_emitter') {
    const rB = fault ? Math.max(paramVal, 18) : paramVal; // kΩ
    const iB = isOn ? (5 - 0.7) / rB : 0; // mA
    const beta = 60;
    const iSat = (vcc - 0.2) / 100; // A (100Ω load) -> mA *1000
    const iSatMa = iSat * 1000;
    const iC = Math.min(iSatMa, iB * beta);
    const vCe = isOn ? Math.max(0.2, vcc - (iC / 1000) * 100) : vcc;
    const linear = isOn && vCe > 1.2;
    const pDiss = (vCe * iC) / 1000;
    return wrap(
      <>
        <line x1="250" y1="54" x2="430" y2="54" stroke="#f59e0b" strokeWidth="3" />
        <text x="242" y="57" textAnchor="end" fill="#fde68a" fontSize="9.5" fontWeight="900">+{vcc} V</text>
        <line x1="340" y1="54" x2="340" y2="159" stroke={iC > 5 ? '#34d399' : '#fbbf24'} strokeWidth="2.8" strokeDasharray={iC > 5 ? '8 6' : 'none'} strokeDashoffset={dash} />
        <line x1="340" y1="201" x2="340" y2="256" stroke={iC > 5 ? '#34d399' : '#64748b'} strokeWidth="2.8" />
        <LoadBox x={340} y={102} w={72} h={42} on={isOn && !linear} label="R_C 100 Ω" sub={`${fmt(iC, 0)} mA`} danger={linear} />
        <BjtBlock x={334} y={180} type="npn" on={isOn} hot={linear} label="Q1" prefix={pfx} />
        <GndSymbol x={340} y={256} label="GND (0 V)" />

        {/* Base drive with R_B + R_BE pull-down */}
        <g className="smps-dark-part">
          <rect x="40" y="162" width="90" height="36" rx="4" fill="#0f172a" stroke={isOn ? '#34d399' : '#64748b'} strokeWidth="1.5" />
          <text x="85" y="177" textAnchor="middle" fill="#e2e8f0" fontSize="7.8" fontWeight="900">MCU 5 V</text>
          <text x="85" y="190" textAnchor="middle" fill={isOn ? '#6ee7b7' : '#94a3b8'} fontSize="7.2" fontWeight="800">
            {isOn ? 'HIGH (5 V)' : 'LOW (0 V)'}
          </text>
        </g>
        <line x1="130" y1="180" x2="313" y2="180" stroke={isOn ? '#fde047' : '#64748b'} strokeWidth="2.2" />
        <AxialResistor x={198} y={180} w={36} h={12} bands={['#78350f', '#0f172a', '#ef4444', '#d4af37']} prefix={pfx} />
        <text x="198" y="163" textAnchor="middle" fill={fault ? '#fca5a5' : '#fde68a'} fontSize="7.4" fontWeight="800">
          R_B {fmt(rB, 1)} kΩ
        </text>
        <line x1="258" y1="180" x2="258" y2="256" stroke="#94a3b8" strokeWidth="1.8" />
        <SolderPad x={258} y={180} color="#94a3b8" />
        <AxialResistor x={258} y={218} w={32} h={10.5} vertical bands={['#78350f', '#0f172a', '#f97316', '#d4af37']} prefix={pfx} />
        <text x="242" y="220" textAnchor="end" fill="#cbd5e1" fontSize="6.6" fontWeight="700">R_BE 10k</text>
        <GndSymbol x={258} y={256} />

        <NodeBadge x={436} y={142} text={`V_CE = ${fmt(vCe, 2)} V`} color={linear ? '#f97316' : isOn ? '#34d399' : '#fbbf24'} anchor="start" />
        <NodeBadge x={436} y={170} text={`I_B = ${fmt(iB, 2)} mA`} color="#fde047" anchor="start" />
        <NodeBadge x={436} y={198} text={`P = ${fmt(pDiss, 2)} W`} color={linear ? '#ef4444' : '#7dd3fc'} anchor="start" />

        <text x="20" y="299" fill="#94a3b8" fontSize="8.2">
          {!isOn
            ? tr(lang, 'Bloqué (OFF) : I_B = 0, le collecteur remonte à +VCC.', 'مغلق (OFF): تيار القاعدة معدوم والمجمّع عند +VCC.', 'Cut-off (OFF): I_B = 0, Collector floats up to +VCC.')
            : linear
            ? tr(lang, '⚠ Non saturé (V_CE élevé) : diminuez R_B sinon le transistor brûle !', '⚠ غير مشبع: خفّض قيمة R_B وإلا احترق الترانزستور!', '⚠ Unsaturated (high V_CE): lower R_B or the BJT overheats!')
            : tr(lang, 'Saturé OK (V_CE ≈ 0,2 V) : pertes minimales, commutation propre.', 'مشبع سليم (V_CE ≈ 0.2V): فواقد دنيا وتبديل ممتاز.', 'Well saturated (V_CE ≈ 0.2 V): minimal heat and clean switching.')}
        </text>
      </>,
      'ÉMETTEUR COMMUN · BJT',
      !isOn ? 'BLOQUÉ (OFF)' : linear ? `LINÉAIRE ! V_CE = ${fmt(vCe, 1)} V` : 'SATURÉ (V_CE ≈ 0,2 V)',
      linear
    );
  }

  // 08. OPEN-COLLECTOR / OPEN-DRAIN
  const vPu = paramVal; // 3.3, 5, 12
  const pulledLow = isOn;
  const vOut = fault ? 0.0 : pulledLow ? 0.15 : vPu;
  return wrap(
    <>
      <line x1="250" y1="54" x2="430" y2="54" stroke="#38bdf8" strokeWidth="3" />
      <text x="242" y="57" textAnchor="end" fill="#7dd3fc" fontSize="9.2" fontWeight="900">
        V_PU = {fmt(vPu, 1)} V
      </text>
      {/* External Pull-Up resistor strictly between V_PU (54) and BUS (136) */}
      <line x1="340" y1="54" x2="340" y2="159" stroke={fault ? '#ef4444' : pulledLow ? '#34d399' : '#38bdf8'} strokeWidth="2.5" strokeDasharray={!fault && pulledLow ? '7 5' : 'none'} strokeDashoffset={dash} />
      <AxialResistor x={340} y={96} w={36} h={12} vertical bands={['#78350f', '#0f172a', '#f97316', '#d4af37']} fault={fault} prefix={pfx} />
      <text x="360" y="94" fill={fault ? '#fca5a5' : '#fde68a'} fontSize="7.4" fontWeight="800">
        {fault ? 'R_PU COUPÉE !' : 'R_PU 4,7 kΩ'}
      </text>
      <text x="360" y="106" fill="#94a3b8" fontSize="6.4">{tr(lang, '(Externe)', '(خارجية)', '(External)')}</text>

      {/* Output bus node */}
      <SolderPad x={340} y={136} color={fault ? '#ef4444' : pulledLow ? '#34d399' : '#38bdf8'} />
      <line x1="340" y1="136" x2="492" y2="136" stroke={fault ? '#ef4444' : pulledLow ? '#34d399' : '#38bdf8'} strokeWidth="2.8" />
      <NodeBadge x={496} y={136} text={fault ? 'FLOTTANT (~0 V)' : `OUT = ${fmt(vOut, 1)} V`} color={fault ? '#ef4444' : pulledLow ? '#34d399' : '#7dd3fc'} anchor="start" />

      {/* Wired-AND dashed second output illustration */}
      <line x1="422" y1="136" x2="422" y2="196" stroke="#64748b" strokeWidth="1.6" strokeDasharray="4 4" />
      <SolderPad x={422} y={136} color="#94a3b8" r={2.4} />
      <g className="smps-dark-part">
        <rect x="394" y="196" width="56" height="24" rx="3" fill="#0f172a" stroke="#475569" strokeWidth="1" />
        <text x="422" y="211" textAnchor="middle" fill="#94a3b8" fontSize="6.4" fontWeight="800">
          {tr(lang, 'Autre sortie', 'مخرج آخر', 'Other IC')}
        </text>
      </g>
      <text x="422" y="232" textAnchor="middle" fill="#64748b" fontSize="6">(Wired-AND)</text>

      <BjtBlock x={334} y={180} type="npn" on={pulledLow} label="Q1" prefix={pfx} />
      <line x1="340" y1="201" x2="340" y2="256" stroke={pulledLow ? '#34d399' : '#64748b'} strokeWidth="2.6" />
      <GndSymbol x={340} y={256} label="GND (0 V)" />

      {/* Input */}
      <g className="smps-dark-part">
        <rect x="44" y="162" width="90" height="36" rx="4" fill="#0f172a" stroke={isOn ? '#34d399' : '#64748b'} strokeWidth="1.5" />
        <text x="89" y="177" textAnchor="middle" fill="#e2e8f0" fontSize="7.8" fontWeight="900">LOGIQUE 3,3 V</text>
        <text x="89" y="190" textAnchor="middle" fill={isOn ? '#6ee7b7' : '#94a3b8'} fontSize="7.2" fontWeight="800">
          {isOn ? 'HIGH → TIRE 0 V' : 'LOW → LIBÈRE'}
        </text>
      </g>
      <line x1="134" y1="180" x2="313" y2="180" stroke={isOn ? '#fde047' : '#64748b'} strokeWidth="2.2" />
      <AxialResistor x={218} y={180} w={34} h={11} bands={['#78350f', '#0f172a', '#ef4444', '#d4af37']} prefix={pfx} />
      <text x="218" y="164" textAnchor="middle" fill="#cbd5e1" fontSize="6.8" fontWeight="700">R_B 10k</text>

      <text x="20" y="299" fill="#94a3b8" fontSize="8.2">
        {fault
          ? tr(lang, '⚠ R_PU coupée : la sortie reste bloquée à 0 V même quand Q1 est OFF (fausse alarme PGOOD/FAULT).', '⚠ انقطاع Pull-Up: يبقى الخرج عند 0V رغم سلامة الترانزستور!', '⚠ Open Pull-Up: output stuck near 0 V even when Q1 is OFF!')
          : tr(lang, 'Q1 tire à GND ; R_PU externe adapte le niveau vers ' + fmt(vPu, 1) + ' V (I²C, PGOOD, LM393).', 'Q1 يسحب نحو GND ومقاومة Pull-Up تحدد جهد المستوى العالي.', 'Q1 pulls LOW; external R_PU sets the HIGH rail (' + fmt(vPu, 1) + ' V).')}
      </text>
    </>,
    'COLLECTEUR / DRAIN OUVERT',
    fault ? 'R_PU COUPÉE (STUCK 0 V)' : pulledLow ? 'OUT = 0,15 V (LOW)' : `OUT = ${fmt(vPu, 1)} V (HIGH)`,
    fault
  );
};

export const SmpsTransistorConfigsLab: React.FC<SmpsTransistorConfigsLabProps> = ({
  lang,
  initialConfigId = 'low_side_nmos',
}) => {
  const [selectedId, setSelectedId] = useState<TransistorConfigId>(initialConfigId);
  const [cat, setCat] = useState<'all' | TransistorCategory>('all');
  const [playing, setPlaying] = useState(true);
  const [phase, setPhase] = useState(0);
  const [manualOn, setManualOn] = useState(true);
  const [stepIdx, setStepIdx] = useState(0);
  const [fault, setFault] = useState(false);
  const [vcc, setVcc] = useState(12);
  const [paramVal, setParamVal] = useState(5);

  const cfg = useMemo(
    () => TRANSISTOR_CONFIGS.find((c) => c.id === selectedId) ?? TRANSISTOR_CONFIGS[0],
    [selectedId]
  );

  // Reset contextual slider sensibly when switching configurations
  const selectCfg = (id: TransistorConfigId) => {
    setSelectedId(id);
    setFault(false);
    setManualOn(true);
    setStepIdx(0);
    if (id === 'emitter_follower') {
      setVcc(12);
      setParamVal(5.7);
    } else if (id === 'common_emitter') {
      setVcc(12);
      setParamVal(1.0);
    } else if (id === 'open_collector') {
      setVcc(12);
      setParamVal(5.0);
    } else if (id === 'half_bridge') {
      setVcc(325);
    } else {
      setVcc(12);
    }
  };

  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => {
      setPhase((p) => (p + 0.05) % 100);
    }, 60);
    return () => window.clearInterval(t);
  }, [playing]);

  // Half-bridge cycles cleanly through Q1 -> DEAD -> Q2 -> DEAD
  useEffect(() => {
    if (!playing || cfg.id !== 'half_bridge') return;
    const t = window.setInterval(() => {
      setStepIdx((s) => (s + 1) % 4);
    }, 1150);
    return () => window.clearInterval(t);
  }, [playing, cfg.id]);

  // Push-pull auto toggles smoothly when playing
  const liveIsOn = cfg.id === 'push_pull' && playing ? Math.floor(phase * 1.1) % 2 === 0 : manualOn;

  const filtered = useMemo(
    () => (cat === 'all' ? TRANSISTOR_CONFIGS : TRANSISTOR_CONFIGS.filter((c) => c.category === cat)),
    [cat]
  );

  return (
    <div className="flex flex-col gap-6">
      {/* Main Interactive Card */}
      <div className="riso-card riso-shadow-blue p-4 md:p-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono-num font-bold uppercase tracking-wider text-[#00875A] dark:text-emerald-400">
              <Cpu className="w-4 h-4" />
              <span>{tr(lang, 'MONTAGES FONDAMENTAUX DES TRANSISTORS', 'الأوضاع الأساسية لتركيب الترانزستور', 'FUNDAMENTAL TRANSISTOR CONFIGURATIONS')}</span>
            </div>
            <h3 className="text-xl md:text-2xl font-extrabold text-[#0078BF] dark:text-sky-100 mt-0.5">
              {tr(lang, 'Low-Side, High-Side, Bootstrap, Push-Pull, Demi-pont & BJT', 'الجانب المنخفض، المرتفع، Bootstrap، Push-Pull، نصف الجسر و BJT', 'Low-Side, High-Side, Bootstrap, Push-Pull, Half-Bridge & BJT')}
            </h3>
          </div>

          {/* Category filter */}
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'all' as const, label: tr(lang, 'Tous (8)', 'الكل (8)', 'All (8)') },
                { id: 'switch' as const, label: tr(lang, 'Commutation', 'تبديل', 'Switching') },
                { id: 'bridge' as const, label: tr(lang, 'Ponts & Drivers', 'جسور وقيادة', 'Bridges & Drivers') },
                { id: 'linear' as const, label: tr(lang, 'Linéaire & Logique', 'خطّي ومنطقي', 'Linear & Logic') },
              ]
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setCat(f.id)}
                className={`px-2.5 py-1 text-[11px] font-bold border cursor-pointer transition-colors ${
                  cat === f.id
                    ? 'bg-[#00875A] text-white border-[#00875A]'
                    : 'bg-white dark:bg-[#091524] text-slate-700 dark:text-slate-200 border-[#0078BF]/30 hover:border-[#0078BF]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Selector strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 mb-5">
          {filtered.map((item) => {
            const active = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectCfg(item.id)}
                className={`text-start p-2.5 border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0078BF] text-white border-[#0078BF] dark:bg-sky-500 dark:text-slate-950'
                    : 'bg-white dark:bg-[#091524] text-slate-800 dark:text-slate-100 border-[#0078BF]/25 dark:border-sky-400/25 hover:border-[#0078BF]'
                }`}
              >
                <div className={`text-[10px] font-mono-num font-bold ${active ? 'text-amber-200 dark:text-slate-800' : 'text-[#00875A] dark:text-emerald-400'}`}>
                  {item.num}
                </div>
                <div className="text-[11px] font-extrabold leading-tight mt-0.5" dir="ltr">
                  {item.shortTag}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Live Lab Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-[1.35fr_0.65fr] gap-5 items-start">
          {/* Live SVG Bench */}
          <div className="flex flex-col gap-3">
            <div dir="ltr" className="smps-sky-stage smps-sky-svg border-2 border-[#0078BF]/40 p-1">
              <TransistorSchematicSvg
                cfg={cfg}
                lang={lang}
                isOn={liveIsOn}
                phase={phase}
                stepIdx={stepIdx}
                vcc={vcc}
                paramVal={paramVal}
                fault={fault}
              />
            </div>

            {/* Interactive Controls Bar */}
            <div className="flex flex-wrap items-center gap-2.5 p-3 border border-[#0078BF]/25 smps-sky-card dark:bg-[#091524]">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="px-3 py-1.5 text-xs font-extrabold border border-[#0078BF] bg-[#0078BF] text-white cursor-pointer flex items-center gap-1.5"
              >
                {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {playing ? tr(lang, 'Pause', 'إيقاف', 'Pause') : tr(lang, 'Animer', 'تشغيل', 'Play')}
              </button>

              {cfg.id === 'half_bridge' ? (
                <button
                  type="button"
                  onClick={() => {
                    setPlaying(false);
                    setStepIdx((s) => (s + 1) % 4);
                  }}
                  className="px-3 py-1.5 text-xs font-bold border border-[#0078BF]/40 bg-white dark:bg-slate-900 text-[#005892] dark:text-sky-200 cursor-pointer flex items-center gap-1.5"
                >
                  <SkipForward className="w-3.5 h-3.5" />
                  {tr(lang, 'Étape suivante', 'الخطوة التالية', 'Next step')}
                </button>
              ) : (
                cfg.id !== 'emitter_follower' && (
                  <button
                    type="button"
                    onClick={() => {
                      if (cfg.id === 'push_pull') setPlaying(false);
                      setManualOn((o) => !o);
                    }}
                    className={`px-3 py-1.5 text-xs font-extrabold border cursor-pointer transition-colors ${
                      liveIsOn
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-400'
                    }`}
                  >
                    {tr(lang, 'Commande :', 'الأمر:', 'Input:')} {liveIsOn ? 'ON' : 'OFF'}
                  </button>
                )
              )}

              {/* Contextual VCC / parameter sliders */}
              {cfg.id !== 'push_pull' && cfg.id !== 'open_collector' && (
                <label className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-200 ms-1">
                  <span className="font-mono-num" dir="ltr">
                    {cfg.id === 'half_bridge' ? 'VBUS' : 'VCC'}: {vcc} V
                  </span>
                  <input
                    type="range"
                    min={cfg.id === 'half_bridge' ? 48 : 5}
                    max={cfg.id === 'half_bridge' ? 400 : 28}
                    step={cfg.id === 'half_bridge' ? 10 : 1}
                    value={vcc}
                    onChange={(e) => setVcc(Number(e.target.value))}
                    className="w-24 accent-[#0078BF]"
                  />
                </label>
              )}

              {cfg.id === 'emitter_follower' && (
                <label className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-200">
                  <span className="font-mono-num" dir="ltr">V_B: {fmt(paramVal, 1)} V</span>
                  <input
                    type="range"
                    min={0}
                    max={12}
                    step={0.1}
                    value={paramVal}
                    onChange={(e) => setParamVal(Number(e.target.value))}
                    className="w-24 accent-[#00875A]"
                  />
                </label>
              )}

              {cfg.id === 'common_emitter' && (
                <label className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-200">
                  <span className="font-mono-num" dir="ltr">R_B: {fmt(paramVal, 1)} kΩ</span>
                  <input
                    type="range"
                    min={0.5}
                    max={25}
                    step={0.5}
                    value={paramVal}
                    onChange={(e) => setParamVal(Number(e.target.value))}
                    className="w-24 accent-[#00875A]"
                  />
                </label>
              )}

              {cfg.id === 'open_collector' && (
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200">
                  <span className="font-mono-num" dir="ltr">V_PU:</span>
                  {[3.3, 5, 12].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setParamVal(val)}
                      className={`px-2 py-0.5 border font-mono-num cursor-pointer ${
                        paramVal === val
                          ? 'bg-sky-600 text-white border-sky-600'
                          : 'bg-white dark:bg-slate-900 border-slate-400 text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {fmt(val, 1)} V
                    </button>
                  ))}
                </div>
              )}

              {/* Fault Injection Button */}
              <button
                type="button"
                onClick={() => setFault((f) => !f)}
                className={`ms-auto px-3 py-1.5 text-xs font-extrabold border cursor-pointer flex items-center gap-1.5 transition-colors ${
                  fault
                    ? 'bg-rose-600 text-white border-rose-600'
                    : 'bg-white dark:bg-slate-900 text-rose-700 dark:text-rose-300 border-rose-500/60 hover:bg-rose-50 dark:hover:bg-rose-950/35'
                }`}
              >
                {fault ? <ShieldAlert className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
                <span>{fault ? tr(lang, 'Réparer', 'إصلاح', 'Clear fault') : cfg.faultLabel[lang]}</span>
              </button>
            </div>
          </div>

          {/* Explanation & Bench Diagnostic Panel */}
          <div className="border border-[#00875A]/45 smps-sky-card dark:bg-[#091524] p-4 md:p-5 flex flex-col gap-3.5">
            <div>
              <div className="text-[11px] font-mono-num font-bold text-[#00875A] dark:text-emerald-400 uppercase" dir="ltr">
                {cfg.num} · {cfg.shortTag}
              </div>
              <h4 className="text-lg font-extrabold text-[#0078BF] dark:text-sky-100 mt-0.5">
                {cfg.name[lang]}
              </h4>
              <p className="text-xs md:text-sm text-slate-700 dark:text-slate-300 mt-1.5 leading-relaxed">
                {cfg.summary[lang]}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2 text-xs">
              <div className="p-2.5 border border-[#0078BF]/20 bg-sky-50/50 dark:bg-sky-950/25">
                <div className="font-bold text-[#005892] dark:text-sky-300">
                  {tr(lang, 'Composant & commande', 'العنصر وقيادته', 'Device & drive')}
                </div>
                <div className="text-slate-800 dark:text-slate-200 mt-0.5">{cfg.deviceType[lang]}</div>
                <div className="font-mono-num text-[11px] text-[#00875A] dark:text-emerald-400 mt-0.5" dir="ltr">
                  {cfg.driveRule[lang]}
                </div>
              </div>

              <div className="p-2.5 border border-emerald-500/25 bg-emerald-50/40 dark:bg-emerald-950/20">
                <div className="font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{tr(lang, 'Point fort', 'الميزة الأساسية', 'Advantage')}</span>
                </div>
                <div className="text-slate-700 dark:text-slate-200 mt-0.5 leading-relaxed">{cfg.advantage[lang]}</div>
              </div>

              <div className="p-2.5 border border-amber-500/40 bg-amber-50/60 dark:bg-amber-950/25">
                <div className="font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>{tr(lang, 'Piège classique d’atelier', 'فخ شائع في الورشة', 'Classic bench pitfall')}</span>
                </div>
                <div className="text-amber-950 dark:text-amber-100 mt-0.5 leading-relaxed">{cfg.benchPitfall[lang]}</div>
              </div>

              {fault && (
                <div className="p-2.5 border-2 border-rose-600 bg-rose-50 dark:bg-rose-950/35">
                  <div className="font-extrabold text-rose-700 dark:text-rose-300">
                    {tr(lang, 'Symptôme de la panne simulée', 'عَرَض العطل المحاكى', 'Simulated fault symptom')}
                  </div>
                  <div className="text-rose-950 dark:text-rose-100 mt-0.5 leading-relaxed">{cfg.faultSymptom[lang]}</div>
                </div>
              )}

              <div className="p-2.5 border border-[#0078BF]/25 bg-slate-50 dark:bg-slate-900/60">
                <div className="font-bold text-[#0078BF] dark:text-sky-300 flex items-center gap-1.5">
                  <Wrench className="w-3.5 h-3.5" />
                  <span>{tr(lang, 'Test rapide au multimètre', 'فحص سريع بالملتيميتر', 'Quick multimeter check')}</span>
                </div>
                <div className="text-slate-700 dark:text-slate-200 mt-0.5 leading-relaxed">{cfg.testTip[lang]}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Comparison Matrix Cheat-Sheet */}
      <div className="riso-card riso-shadow-green p-4 md:p-6">
        <div className="text-xs font-mono-num font-bold uppercase tracking-wider text-[#00875A] dark:text-emerald-400">
          {tr(lang, 'AIDE-MÉMOIRE COMPARATIF', 'جدول مقارنة سريع', 'QUICK COMPARISON TABLE')}
        </div>
        <h3 className="text-xl font-extrabold text-[#0078BF] dark:text-sky-100 mt-1 mb-4">
          {tr(lang, 'Quel montage de transistor choisir (ou reconnaître sur carte) ?', 'أي تركيب تختار أو تتعرّف عليه في اللوحة؟', 'Choosing & spotting the right transistor stage on a PCB')}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-xs border-collapse">
            <thead>
              <tr className="bg-[#0078BF]/10 dark:bg-sky-950/60 text-[#005892] dark:text-sky-200 text-start">
                <th className="p-2.5 border border-[#0078BF]/25 text-start font-mono-num">#</th>
                <th className="p-2.5 border border-[#0078BF]/25 text-start">{tr(lang, 'Montage', 'التركيب', 'Configuration')}</th>
                <th className="p-2.5 border border-[#0078BF]/25 text-start">{tr(lang, 'Logique / Polarité', 'المنطق / القطبية', 'Polarity')}</th>
                <th className="p-2.5 border border-[#0078BF]/25 text-start">{tr(lang, 'Règle de commande', 'قاعدة القيادة', 'Drive rule')}</th>
                <th className="p-2.5 border border-[#0078BF]/25 text-start">{tr(lang, 'Où le trouve-t-on ?', 'أين نجده؟', 'Where used?')}</th>
              </tr>
            </thead>
            <tbody>
              {TRANSISTOR_CONFIGS.map((row) => (
                <tr
                  key={row.id}
                  onClick={() => selectCfg(row.id)}
                  className={`cursor-pointer transition-colors ${
                    row.id === selectedId
                      ? 'bg-[#0078BF]/12 dark:bg-sky-900/35'
                      : 'bg-white dark:bg-[#091524] hover:bg-[#0078BF]/5 dark:hover:bg-sky-900/20'
                  }`}
                >
                  <td className="p-2.5 border border-[#0078BF]/20 font-mono-num font-extrabold text-[#00875A] dark:text-emerald-400">
                    {row.num}
                  </td>
                  <td className="p-2.5 border border-[#0078BF]/20 font-bold text-slate-900 dark:text-slate-100">
                    {row.name[lang]}
                  </td>
                  <td className="p-2.5 border border-[#0078BF]/20 text-slate-700 dark:text-slate-300">
                    {row.logicPolarity[lang]}
                  </td>
                  <td className="p-2.5 border border-[#0078BF]/20 font-mono-num text-[#005892] dark:text-sky-200" dir="ltr">
                    {row.driveRule[lang]}
                  </td>
                  <td className="p-2.5 border border-[#0078BF]/20 text-slate-700 dark:text-slate-300">
                    {row.typicalUse[lang]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
