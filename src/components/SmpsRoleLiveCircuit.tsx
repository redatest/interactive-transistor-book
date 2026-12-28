import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Gauge,
  Info,
  ShieldAlert,
  Wrench,
  Zap,
} from 'lucide-react';
import { Lang, tr } from '../types';
import {
  SMPS_CATEGORY_LABELS,
  SMPS_ROLES,
  SmpsRoleCategory,
  SmpsRoleDef,
  SmpsRoleId,
} from '../data/smpsGuideData';
import {
  AxialDiode,
  AxialResistor,
  CeramicDisc,
  CommonModeChoke,
  ElectrolyticCap,
  FlybackTransformer,
  GlassFuse,
  MosfetTo220,
  MovVaristor,
  NtcThermistor,
  OptocouplerDip4,
  PowerInductor,
  PwmIcDip8,
  RealSmpsDefs,
  SmdResistor,
  To92Package,
  X2SafetyCap,
} from './smps/RealSmpsParts';
import {
  computeSmpsReading,
  MeterMode,
  SMPS_TEST_NODES,
  SmpsMultimeterPanel,
  TestNodeId,
} from './smps/SmpsMultimeterBar';

interface SmpsRoleLiveCircuitProps {
  lang: Lang;
  initialRoleId?: SmpsRoleId;
}

const fmt = (n: number, dec = 1) => {
  if (!Number.isFinite(n)) return '—';
  return n.toFixed(dec);
};

// Reusable semi-realistic callout badge inside the annotated PCB poster.
const PcbCallout: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  px: number;
  py: number;
  num: number;
  title: string;
  sub: string;
  selected: boolean;
  side: 'primary' | 'isolation' | 'secondary';
  onClick: () => void;
}> = ({ x, y, w, h, px, py, num, title, sub, selected, side, onClick }) => {
  const cx = Math.max(x + 8, Math.min(x + w - 8, px));
  const cy = py < y ? y : py > y + h ? y + h : y + h / 2;
  const accent =
    side === 'primary' ? '#d97706' : side === 'isolation' ? '#0284c7' : '#059669';
  return (
    <g onClick={onClick} className="cursor-pointer">
      {/* Pointer line + tip dot */}
      <line
        x1={cx}
        y1={cy}
        x2={px}
        y2={py}
        stroke={selected ? '#fde047' : '#e2e8f0'}
        strokeWidth={selected ? 2.4 : 1.5}
      />
      <circle
        cx={px}
        cy={py}
        r={selected ? 4.2 : 3}
        fill={selected ? '#fde047' : '#f8fafc'}
        stroke="#0f172a"
        strokeWidth="1"
      />
      {/* Callout card */}
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="4"
        fill={selected ? '#0078BF' : '#f8f5ec'}
        stroke={selected ? '#fde047' : accent}
        strokeWidth={selected ? 2.4 : 1.4}
      />
      {/* Number chip */}
      <rect
        x={x + 5}
        y={y + 5}
        width={18}
        height={h - 10}
        rx="2.5"
        fill={selected ? '#fde047' : accent}
      />
      <text
        x={x + 14}
        y={y + h / 2 + 3.5}
        textAnchor="middle"
        fill={selected ? '#0f172a' : '#ffffff'}
        fontSize="9.5"
        fontWeight="900"
      >
        {num}
      </text>
      <text
        x={x + 29}
        y={y + h / 2 - 2}
        fill={selected ? '#ffffff' : '#0f172a'}
        fontSize="9.5"
        fontWeight="800"
      >
        {title}
      </text>
      <text
        x={x + 29}
        y={y + h / 2 + 9.5}
        fill={selected ? '#fef08a' : '#334155'}
        fontSize="7.8"
        fontWeight="700"
      >
        {sub}
      </text>
    </g>
  );
};

/** Tiny gold-rimmed PCB solder junction dot. */
const SolderPad: React.FC<{ x: number; y: number; color?: string; r?: number }> = ({
  x,
  y,
  color = '#fbbf24',
  r = 2.8,
}) => <circle cx={x} cy={y} r={r} fill={color} stroke="#0f172a" strokeWidth="0.9" />;

/** Realistic compact rectangular bridge rectifier IC (BD1). */
const BridgeRectifierMini: React.FC<{ x: number; y: number; prefix: string }> = ({ x, y, prefix }) => (
  <g transform={`translate(${x}, ${y})`} filter={`url(#${prefix}-shadow)`} className="smps-dark-part">
    <rect x="-17" y="-22" width="34" height="44" rx="2.5" fill={`url(#${prefix}-epoxy)`} stroke="#64748b" strokeWidth="1.2" />
    <text x="0" y="2.5" textAnchor="middle" fill="#e2e8f0" fontSize="7" fontWeight="900">BD1</text>
    <text x="-11" y="-10" fill="#fbbf24" fontSize="7.4" fontWeight="900">~</text>
    <text x="-11" y="15" fill="#93c5fd" fontSize="7.4" fontWeight="900">~</text>
    <text x="9" y="-10" fill="#fbbf24" fontSize="7.6" fontWeight="900">+</text>
    <text x="9" y="15" fill="#cbd5e1" fontSize="8.5" fontWeight="900">−</text>
  </g>
);

/** Compact semi-realistic N-ch MOSFET block for 380x226 mini-circuits (D top, S bottom, G left + body diode). */
const MiniMosfetBlock: React.FC<{
  x: number;
  y: number;
  on?: boolean;
  hot?: boolean;
  fault?: boolean;
  label?: string;
  prefix: string;
}> = ({ x, y, on = false, hot = false, fault = false, label = 'Q1', prefix }) => {
  const strokeCol = fault ? '#ef4444' : hot ? '#f97316' : on ? '#fbbf24' : '#64748b';
  const chCol = fault ? '#fca5a5' : hot ? '#fdba74' : on ? '#fde047' : '#94a3b8';
  return (
    <g
      transform={`translate(${x}, ${y})`}
      filter={fault || hot ? `url(#${prefix}-glow-red)` : `url(#${prefix}-shadow)`}
    >
      {/* Metal heatsink tab (Drain) */}
      <rect x="-14" y="-23" width="28" height="7" rx="1.2" fill={`url(#${prefix}-metal)`} stroke="#475569" strokeWidth="0.7" />
      <circle cx="0" cy="-19.5" r="1.7" fill="#0b1d15" />
      {/* Body (44x34 -> G at -22,0 | D at 0,-17 | S at 0,+17) */}
      <g className="smps-dark-part">
        <rect
          x="-22"
          y="-17"
          width="44"
          height="34"
          rx="2.5"
          fill={fault ? '#450a0a' : '#0f1c2e'}
          stroke={strokeCol}
          strokeWidth={on || hot || fault ? 1.6 : 1.1}
        />
        {/* Gate */}
        <line x1="-22" y1="0" x2="-12" y2="0" stroke={chCol} strokeWidth="1.6" />
        <line x1="-12" y1="-8.5" x2="-12" y2="8.5" stroke={chCol} strokeWidth="1.8" />
        {/* Channel bars */}
        <line x1="-8" y1="-9.5" x2="-8" y2="-4.8" stroke={chCol} strokeWidth="1.7" />
        <line x1="-8" y1="-2.2" x2="-8" y2="2.2" stroke={chCol} strokeWidth="1.7" />
        <line x1="-8" y1="4.8" x2="-8" y2="9.5" stroke={chCol} strokeWidth="1.7" />
        {/* Drain */}
        <line x1="0" y1="-17" x2="0" y2="-7" stroke={chCol} strokeWidth="1.6" />
        <line x1="0" y1="-7" x2="-8" y2="-7" stroke={chCol} strokeWidth="1.5" />
        {/* Source + substrate arrow */}
        <line x1="0" y1="17" x2="0" y2="7" stroke={chCol} strokeWidth="1.6" />
        <line x1="0" y1="7" x2="-8" y2="7" stroke={chCol} strokeWidth="1.5" />
        <line x1="0" y1="7" x2="0" y2="0" stroke={chCol} strokeWidth="1.2" />
        <line x1="0" y1="0" x2="-6" y2="0" stroke={chCol} strokeWidth="1.2" />
        <polygon points="-7.8,0 -4,-2 -4,2" fill={chCol} />
        {/* Internal body diode */}
        <line x1="0" y1="-12" x2="11.5" y2="-12" stroke="#94a3b8" strokeWidth="1" />
        <line x1="0" y1="12" x2="11.5" y2="12" stroke="#94a3b8" strokeWidth="1" />
        <line x1="11.5" y1="-12" x2="11.5" y2="12" stroke="#94a3b8" strokeWidth="1" />
        <polygon points="8,3.2 15,3.2 11.5,-2.8" fill={fault ? '#ef4444' : '#38bdf8'} stroke="#0f172a" strokeWidth="0.5" />
        <line x1="7.8" y1="-3" x2="15.2" y2="-3" stroke="#e2e8f0" strokeWidth="1.2" />
      </g>
      {/* Pin labels */}
      <text x="-25" y="-3.5" textAnchor="end" fill="#fde047" fontSize="6" fontWeight="900">G</text>
      <text x="4.5" y="-19" fill="#f8fafc" fontSize="5.8" fontWeight="900">D</text>
      <text x="4.5" y="23.5" fill="#6ee7b7" fontSize="5.8" fontWeight="900">S</text>
      <text x="26" y="3" fill={fault ? '#fca5a5' : on ? '#fde047' : '#cbd5e1'} fontSize="6.6" fontWeight="900">{label}</text>
    </g>
  );
};

// Dedicated semi-realistic live animated mini-circuit SVG for each of the 15 SMPS roles.
const RoleMiniCircuitSvg: React.FC<{
  role: SmpsRoleDef;
  a: number;
  b: number;
  fault: boolean;
  phase: number;
  lang: Lang;
}> = ({ role, a, b, fault, phase, lang }) => {
  const dashOffset = -(phase * 48) % 240;
  const strokeMain = fault ? '#ef4444' : '#34d399';
  const wavePath = (pts: [number, number][]) =>
    pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');

  if (role.id === 'ntc') {
    const rNow = fault ? 0.08 : a * Math.exp(-(b - 25) / 36);
    const iPeak = Math.min(95, 325 / (rNow + 3.2));
    const curvePts: [number, number][] = Array.from({ length: 48 }, (_, i) => {
      const t = i / 47;
      const val = iPeak * Math.exp(-t * 5.2) * Math.sin(Math.min(1, t * 7) * (Math.PI / 2));
      return [28 + t * 324, 198 - Math.min(62, val * 0.62)];
    });
    return (
      <svg viewBox="0 0 380 226" className="w-full h-auto">
        <RealSmpsDefs prefix="m-ntc" />
        <rect x="4" y="4" width="372" height="218" rx="6" fill="#0b1d15" stroke={fault ? '#ef4444' : '#0078BF'} strokeWidth="1.6" />
        {/* AC L (Fuse -> NTC -> BD1 ~) */}
        <line x1="28" y1="48" x2="210" y2="48" stroke={fault ? '#ef4444' : '#f59e0b'} strokeWidth="2.6" strokeDasharray="8 6" strokeDashoffset={dashOffset} />
        {/* AC N (straight -> BD1 ~) */}
        <line x1="28" y1="84" x2="210" y2="84" stroke="#60a5fa" strokeWidth="2.4" />
        <SolderPad x={28} y={48} color="#fbbf24" />
        <SolderPad x={28} y={84} color="#60a5fa" />
        <text x="20" y="39" fill="#fde68a" fontSize="8.5" fontWeight="900">AC L</text>
        <text x="20" y="98" fill="#93c5fd" fontSize="8.2" fontWeight="800">AC N</text>

        <GlassFuse x={74} y={48} w={42} h={13} prefix="m-ntc" />
        <text x="74" y="34" textAnchor="middle" fill="#cbd5e1" fontSize="7.4" fontWeight="700">Fusible</text>
        <NtcThermistor x={148} y={48} r={16} inline="horizontal" label={fault ? '0Ω' : 'NTC'} hot={b > 65} fault={fault} prefix="m-ntc" />
        <text x="148" y="76" textAnchor="middle" fill={fault ? '#fca5a5' : '#fde047'} fontSize="7.4" fontWeight="800">
          {fmt(rNow, 2)} Ω · {b}°C
        </text>

        {/* BD1 Bridge IC -> +325V top rail & GND HT bottom rail -> Bulk 400V */}
        <BridgeRectifierMini x={227} y={66} prefix="m-ntc" />
        <polyline points="244,54 274,54 274,30 320,30" fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="6 5" strokeDashoffset={dashOffset} />
        <polyline points="244,78 274,78 274,106 320,106" fill="none" stroke="#64748b" strokeWidth="2.4" />
        <line x1="320" y1="30" x2="320" y2="106" stroke="#94a3b8" strokeWidth="2.2" />
        <SolderPad x={320} y={30} color="#fbbf24" />
        <SolderPad x={320} y={106} color="#94a3b8" />
        <text x="276" y="23" fill="#fde68a" fontSize="7.4" fontWeight="800">+325 V</text>
        <text x="274" y="116" textAnchor="middle" fill="#94a3b8" fontSize="6.6" fontWeight="700">GND HT</text>
        <ElectrolyticCap x={320} y={68} w={36} h={46} variant="bulk" inline="vertical" label="100µF" sub="400V" prefix="m-ntc" />

        {/* Surge scope */}
        <rect x="20" y="124" width="340" height="84" rx="4" fill="#060f1a" stroke="#1e293b" />
        <line x1="28" y1="162" x2="352" y2="162" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4 4" opacity="0.6" />
        <text x="350" y="139" textAnchor="end" fill={fault ? '#f87171' : '#34d399'} fontSize="10.2" fontWeight="800">
          I_pic ≈ {fmt(iPeak, 0)} A {fault ? '⚠ DANGER' : ''}
        </text>
        <text x="30" y="158" fill="#fbbf24" fontSize="8">limite fusible ~35 A</text>
        <path d={wavePath(curvePts)} fill="none" stroke={fault ? '#ef4444' : '#34d399'} strokeWidth="2.5" />
        <text x="28" y="218" fill="#94a3b8" fontSize="8.8">{tr(lang, 'Courant d’appel à la mise sous tension (t = 0 ms)', 'تيار الاندفاع عند لحظة التشغيل', 'Inrush surge current at plug-in (t = 0 ms)')}</text>
      </svg>
    );
  }

  if (role.id === 'x2') {
    const xc50 = 1 / (2 * Math.PI * 50 * a * 1e-6);
    const xcHf = 1 / (2 * Math.PI * b * 1e3 * a * 1e-6);
    const atten = fault ? 0 : Math.min(34, 20 * Math.log10(1 + 45 / Math.max(0.5, xcHf)));
    const rawPts: [number, number][] = Array.from({ length: 64 }, (_, i) => {
      const t = i / 63;
      const noise = Math.sin(t * Math.PI * 22 + phase * 6) * (fault ? 19 : Math.max(2, 18 - atten * 0.48));
      return [28 + t * 324, 166 - Math.sin(t * Math.PI * 2) * 18 - noise];
    });
    return (
      <svg viewBox="0 0 380 226" className="w-full h-auto">
        <RealSmpsDefs prefix="m-x2" />
        <rect x="4" y="4" width="372" height="218" rx="6" fill="#0b1d15" stroke={fault ? '#ef4444' : '#0078BF'} strokeWidth="1.6" />
        <line x1="28" y1="42" x2="314" y2="42" stroke="#f59e0b" strokeWidth="2.6" strokeDasharray="10 6" strokeDashoffset={dashOffset} />
        <line x1="28" y1="98" x2="314" y2="98" stroke="#60a5fa" strokeWidth="2.6" />
        <SolderPad x={28} y={42} color="#fbbf24" />
        <SolderPad x={28} y={98} color="#60a5fa" />
        <text x="20" y="32" fill="#fbbf24" fontSize="8.6" fontWeight="900">Phase L (230 V~)</text>
        <text x="20" y="112" fill="#93c5fd" fontSize="8.4" fontWeight="800">Neutre N</text>

        <GlassFuse x={78} y={42} w={40} h={12} prefix="m-x2" />
        <text x="78" y="30" textAnchor="middle" fill="#cbd5e1" fontSize="7" fontWeight="700">Fusible</text>

        {/* X2 shunt path cleanly bridged L <-> N */}
        <line x1="164" y1="42" x2="164" y2="98" stroke={fault ? '#ef4444' : '#facc15'} strokeWidth="2.2" strokeDasharray={!fault ? '4 4' : 'none'} strokeDashoffset={dashOffset} />
        <SolderPad x={164} y={42} color="#fbbf24" />
        <SolderPad x={164} y={98} color="#60a5fa" />
        <X2SafetyCap x={164} y={70} w={54} h={26} inline="vertical" label={`X2 ${fmt(a, 2)}µF`} fault={fault} prefix="m-x2" />
        <text x="204" y="64" fill="#fde047" fontSize="8.4" fontWeight="800">50 Hz → {fmt(xc50 / 1000, 1)} kΩ</text>
        <text x="204" y="78" fill="#6ee7b7" fontSize="8.1" fontWeight="700">{b} kHz → {fmt(xcHf, 1)} Ω</text>

        {/* Downstream Bridge BD1 */}
        <polyline points="314,42 314,58 320,58" fill="none" stroke="#f59e0b" strokeWidth="2.2" />
        <polyline points="314,98 314,82 320,82" fill="none" stroke="#60a5fa" strokeWidth="2.2" />
        <BridgeRectifierMini x={337} y={70} prefix="m-x2" />

        <rect x="20" y="124" width="340" height="84" rx="4" fill="#060f1a" stroke="#1e293b" />
        <path d={wavePath(rawPts)} fill="none" stroke={fault ? '#f87171' : '#34d399'} strokeWidth="2.2" />
        <text x="350" y="139" textAnchor="end" fill={fault ? '#f87171' : '#34d399'} fontSize="10" fontWeight="800">
          {fault ? tr(lang, 'Bruit HF non filtré !', 'تسرب تشويش!', 'Noise leaking!') : `Atténuation −${fmt(atten, 1)} dB`}
        </text>
        <text x="28" y="218" fill="#94a3b8" fontSize="8.8">{tr(lang, 'Bloque le 50 Hz mais dévie les parasites HF du découpage', 'يحجب 50Hz ويصرّف تشويش التردد العالي', 'Blocks 50 Hz while shunting HF switching noise')}</text>
      </svg>
    );
  }

  if (role.id === 'bleeder') {
    const tau = a * 1e3 * b * 1e-6;
    const tSafe = tau * 3.1;
    const maxSec = Math.max(40, Math.min(300, tau * 5));
    const pts: [number, number][] = Array.from({ length: 50 }, (_, i) => {
      const t = (i / 49) * maxSec;
      const v = fault ? 325 * Math.exp(-t / 1800) : 325 * Math.exp(-t / tau);
      return [28 + (i / 49) * 324, 198 - (v / 350) * 62];
    });
    const dotT = (phase % 1) * maxSec;
    const dotV = fault ? 325 : 325 * Math.exp(-dotT / tau);
    return (
      <svg viewBox="0 0 380 226" className="w-full h-auto">
        <RealSmpsDefs prefix="m-bld" />
        <rect x="4" y="4" width="372" height="218" rx="6" fill="#0b1d15" stroke={fault ? '#ef4444' : '#0078BF'} strokeWidth="1.6" />
        <line x1="58" y1="28" x2="294" y2="28" stroke="#f59e0b" strokeWidth="2.6" />
        <line x1="58" y1="106" x2="294" y2="106" stroke="#94a3b8" strokeWidth="2.6" />
        {/* Bulk cap & Bleeder resistor cleanly in parallel between +325V and GND HT */}
        <line x1="122" y1="28" x2="122" y2="106" stroke="#94a3b8" strokeWidth="2.2" />
        {/* Bleeder discharge loop */}
        <line x1="234" y1="28" x2="234" y2="106" stroke={fault ? '#ef4444' : '#fbbf24'} strokeWidth="2.2" strokeDasharray={fault ? 'none' : '5 4'} strokeDashoffset={dashOffset} />
        <SolderPad x={122} y={28} color="#fbbf24" />
        <SolderPad x={122} y={106} color="#94a3b8" />
        <SolderPad x={234} y={28} color="#fbbf24" />
        <SolderPad x={234} y={106} color="#94a3b8" />
        <text x="16" y="32" fill="#fbbf24" fontSize="9.6" fontWeight="900">+325V</text>
        <text x="16" y="110" fill="#cbd5e1" fontSize="8.8" fontWeight="800">GND HT</text>
        <ElectrolyticCap x={122} y={67} w={44} h={50} variant="bulk" inline="vertical" label={`${b}µF`} sub="400V" prefix="m-bld" />
        <AxialResistor x={234} y={67} w={46} h={15} vertical prefix="m-bld" fault={fault} />
        <text x="256" y="58" fill={fault ? '#fca5a5' : '#fde047'} fontSize="9.2" fontWeight="800">
          {fault ? 'COUPÉE !' : `R ${a} kΩ`}
        </text>
        <text x="256" y="72" fill="#94a3b8" fontSize="7.8">½ W (résistance)</text>
        <text x="256" y="85" fill="#6ee7b7" fontSize="7.8">P = {fault ? '0' : fmt((325 * 325) / (a * 1000), 2)} W</text>
        <rect x="20" y="124" width="340" height="84" rx="4" fill="#060f1a" stroke="#1e293b" />
        <line x1="28" y1="189" x2="352" y2="189" stroke="#10b981" strokeWidth="1" strokeDasharray="4 4" opacity="0.6" />
        <text x="30" y="185" fill="#34d399" fontSize="8">zone sûre &lt; 15 V</text>
        <path d={wavePath(pts)} fill="none" stroke={fault ? '#ef4444' : '#38bdf8'} strokeWidth="2.6" />
        <circle cx={28 + (dotT / maxSec) * 324} cy={198 - (dotV / 350) * 62} r="5" fill={dotV > 50 ? '#ef4444' : '#10b981'} stroke="#fff" strokeWidth="1" />
        <text x="350" y="139" textAnchor="end" fill={fault ? '#f87171' : '#38bdf8'} fontSize="9.8" fontWeight="800">
          {fault ? tr(lang, '⚠ 325 V piégés !', '⚠ 325V محبوسة!', '⚠ 325 V trapped!') : `τ = ${fmt(tau, 0)}s · sûr ≈ ${fmt(tSafe, 0)}s`}
        </text>
        <text x="28" y="218" fill="#94a3b8" fontSize="8.8">{tr(lang, 'Décharge après débranchement : 0 →', 'التفريغ بعد الفصل: 0 ←', 'Discharge after unplugging: 0 →')} {fmt(maxSec, 0)} s</text>
      </svg>
    );
  }

  if (role.id === 'bulk') {
    const cEff = fault ? a * 0.3 : a;
    const ripple = Math.min(180, (b / 0.85 / 260) / (100 * cEff * 1e-6));
    const pts: [number, number][] = Array.from({ length: 64 }, (_, i) => {
      const t = i / 63;
      const w = (t * 4) % 1;
      const v = w < 0.14 ? 325 - ripple * (1 - w / 0.14) : 325 - ripple * ((w - 0.14) / 0.86);
      return [28 + t * 324, 134 + ((330 - v) / 195) * 64];
    });
    return (
      <svg viewBox="0 0 380 226" className="w-full h-auto">
        <RealSmpsDefs prefix="m-blk" />
        <rect x="4" y="4" width="372" height="218" rx="6" fill="#0b1d15" stroke={fault ? '#ef4444' : '#0078BF'} strokeWidth="1.6" />
        {/* AC input stubs */}
        <line x1="18" y1="54" x2="43" y2="54" stroke="#f59e0b" strokeWidth="2.2" />
        <line x1="18" y1="78" x2="43" y2="78" stroke="#60a5fa" strokeWidth="2.2" />
        <text x="16" y="48" fill="#fde68a" fontSize="6.8" fontWeight="800">L</text>
        <text x="16" y="90" fill="#93c5fd" fontSize="6.8" fontWeight="800">N</text>
        <BridgeRectifierMini x={60} y={66} prefix="m-blk" />
        {/* +325V top rail & GND HT bottom rail */}
        <path d="M 77 54 L 100 54 L 100 28 L 260 28 L 260 44 L 268 44" fill="none" stroke="#f59e0b" strokeWidth="2.6" strokeDasharray="8 6" strokeDashoffset={dashOffset} />
        <path d="M 77 78 L 100 78 L 100 108 L 260 108 L 260 90 L 268 90" fill="none" stroke="#64748b" strokeWidth="2.4" />
        <line x1="162" y1="28" x2="162" y2="108" stroke="#94a3b8" strokeWidth="2.2" />
        <SolderPad x={162} y={28} color="#fbbf24" />
        <SolderPad x={162} y={108} color="#94a3b8" />
        <text x="108" y="21" fill="#fde68a" fontSize="7.8" fontWeight="800">+325 V DC</text>
        <text x="108" y="118" fill="#94a3b8" fontSize="7.2" fontWeight="700">GND HT</text>
        <ElectrolyticCap x={162} y={68} w={46} h={50} variant="bulk" inline="vertical" label={`${fmt(cEff, 0)}µF`} sub="400V" bulged={fault} prefix="m-blk" />
        <FlybackTransformer x={296} y={66} w={54} h={68} prefix="m-blk" />
        <text x="352" y="68" textAnchor="middle" fill="#6ee7b7" fontSize="9.2" fontWeight="800">{b} W</text>
        <rect x="20" y="124" width="340" height="84" rx="4" fill="#060f1a" stroke="#1e293b" />
        <path d={wavePath(pts)} fill="none" stroke={ripple > 55 || fault ? '#f87171' : '#fbbf24'} strokeWidth="2.5" />
        <text x="350" y="139" textAnchor="end" fill={ripple > 55 || fault ? '#f87171' : '#fbbf24'} fontSize="9.8" fontWeight="800">
          ΔV ≈ {fmt(ripple, 0)} Vpp · min ≈ {fmt(Math.max(110, 325 - ripple), 0)} V
        </text>
        <text x="28" y="218" fill="#94a3b8" fontSize="8.8">{fault ? tr(lang, 'Condensateur gonflé / sec : ondulation énorme !', 'مكثف منتفخ / جاف: تموّج كبير جداً!', 'Bulged / dry cap: huge ripple!') : tr(lang, 'Ondulation 100 Hz sur le rail continu 325 V', 'تموّج 100Hz على خط 325V المستمر', '100 Hz ripple on the 325 V DC bulk rail')}</text>
      </svg>
    );
  }

  if (role.id === 'gate') {
    const iPeak = fault ? 0 : 12 / Math.max(1, a);
    const ringAmp = fault ? 0 : Math.max(0, 3.8 * Math.exp(-a / 18));
    const rise = fault ? 1 : Math.min(0.32, a / 260);
    const pts: [number, number][] = Array.from({ length: 64 }, (_, i) => {
      const t = i / 63;
      let v = 0;
      if (!fault) {
        if (t < 0.25) v = 0;
        else if (t < 0.25 + rise) v = ((t - 0.25) / rise) * 12;
        else if (t < 0.72) {
          const dt = t - (0.25 + rise);
          v = 12 + ringAmp * Math.exp(-dt * 12) * Math.sin(dt * 85);
        } else v = Math.max(0, 12 * Math.exp(-(t - 0.72) * 18));
      }
      return [28 + t * 324, 198 - (v / 17) * 58];
    });
    return (
      <svg viewBox="0 0 380 226" className="w-full h-auto">
        <RealSmpsDefs prefix="m-rg" />
        <rect x="4" y="4" width="372" height="218" rx="6" fill="#0b1d15" stroke={fault ? '#ef4444' : '#0078BF'} strokeWidth="1.6" />
        {/* GND rail shared between UC3842 and Q1 Source */}
        <line x1="66" y1="108" x2="310" y2="108" stroke="#64748b" strokeWidth="2.4" />
        <line x1="66" y1="88" x2="66" y2="108" stroke="#64748b" strokeWidth="1.8" />
        <line x1="296" y1="85" x2="296" y2="108" stroke="#64748b" strokeWidth="2.2" />
        <SolderPad x={66} y={108} color="#94a3b8" r={2.3} />
        <SolderPad x={296} y={108} color="#94a3b8" r={2.4} />
        <text x="320" y="111" fill="#94a3b8" fontSize="7.2" fontWeight="800">GND HT</text>
        {/* TX1 Drain feed stub */}
        <line x1="296" y1="26" x2="296" y2="51" stroke="#f59e0b" strokeWidth="2.4" />
        <text x="296" y="20" textAnchor="middle" fill="#fde68a" fontSize="7.2" fontWeight="800">TX1 / +325V</text>
        {/* PWM IC -> R_G -> Q1 Gate */}
        <PwmIcDip8 x={66} y={66} prefix="m-rg" />
        <line x1="92" y1="68" x2="274" y2="68" stroke={strokeMain} strokeWidth="2.4" strokeDasharray={fault ? 'none' : '6 4'} strokeDashoffset={dashOffset} />
        <AxialResistor x={178} y={68} w={46} h={14} bands={['#ef4444', '#ef4444', '#0f172a', '#d4af37']} prefix="m-rg" fault={fault} />
        <text x="178" y="49" textAnchor="middle" fill={fault ? '#fca5a5' : '#fde047'} fontSize="8.8" fontWeight="800">
          {fault ? 'RG COUPÉE !' : `R_G : ${a} Ω`}
        </text>
        <text x="178" y="92" textAnchor="middle" fill="#cbd5e1" fontSize="7.8">I_G(pk) = {fmt(iPeak, 2)} A · {b} kHz</text>
        <MiniMosfetBlock x={296} y={68} on={!fault} hot={!fault && a > 65} fault={fault} label="Q1" prefix="m-rg" />
        <rect x="20" y="124" width="340" height="84" rx="4" fill="#060f1a" stroke="#1e293b" />
        <path d={wavePath(pts)} fill="none" stroke={fault ? '#ef4444' : ringAmp > 1.8 ? '#fbbf24' : '#34d399'} strokeWidth="2.4" />
        <text x="350" y="139" textAnchor="end" fill={fault ? '#f87171' : '#34d399'} fontSize="9.5" fontWeight="800">
          {fault ? 'V_GS = 0 V (mort)' : a < 10 ? 'Rebonds / EMI !' : a > 65 ? 'Front lent (chauffe)' : 'Amorti idéal'}
        </text>
        <text x="28" y="218" fill="#94a3b8" fontSize="8.8">{tr(lang, 'Signal de grille V_GS(t) — mesuré en OHMS (jamais en nF !)', 'إشارة البوابة V_GS(t) — تقاس بالأوم', 'Gate drive V_GS(t) — always measured in OHMS')}</text>
      </svg>
    );
  }

  if (role.id === 'pulldown') {
    const vFloat = fault ? Math.min(9.5, b * 1.45 + 1.5 * Math.sin(phase * 9)) : Math.min(1.5, b * (a / 220));
    const triggered = vFloat > 3.5;
    const pts: [number, number][] = Array.from({ length: 56 }, (_, i) => {
      const t = i / 55;
      const val = Math.max(0, Math.min(10, vFloat + Math.sin(t * Math.PI * 14 + phase * 6) * (fault ? b * 0.45 : b * 0.08)));
      return [28 + t * 324, 198 - (val / 10) * 56];
    });
    return (
      <svg viewBox="0 0 380 226" className="w-full h-auto">
        <RealSmpsDefs prefix="m-rgs" />
        <rect x="4" y="4" width="372" height="218" rx="6" fill="#0b1d15" stroke={triggered ? '#ef4444' : '#0078BF'} strokeWidth="1.6" />
        {/* PWM Hi-Z badge + Gate wire */}
        <g className="smps-dark-part">
          <rect x="20" y="54" width="76" height="28" rx="3" fill="#0f172a" stroke="#64748b" strokeWidth="1.3" />
          <text x="58" y="66" textAnchor="middle" fill="#cbd5e1" fontSize="7.4" fontWeight="900">PWM ÉTEINT</text>
          <text x="58" y="76" textAnchor="middle" fill="#7dd3fc" fontSize="6.4" fontWeight="700">Hi-Z (flottant)</text>
        </g>
        <line x1="96" y1="68" x2="274" y2="68" stroke={triggered ? '#ef4444' : '#38bdf8'} strokeWidth="2.2" strokeDasharray="5 4" strokeDashoffset={dashOffset} />
        {/* Drain stub & GND HT Source rail */}
        <line x1="296" y1="26" x2="296" y2="51" stroke="#f59e0b" strokeWidth="2.2" />
        <text x="296" y="20" textAnchor="middle" fill="#fde68a" fontSize="7.2" fontWeight="800">TX1 / +325V</text>
        <line x1="126" y1="108" x2="320" y2="108" stroke="#94a3b8" strokeWidth="2.4" />
        <line x1="296" y1="85" x2="296" y2="108" stroke="#94a3b8" strokeWidth="2.2" />
        <text x="326" y="111" fill="#94a3b8" fontSize="7.2" fontWeight="800">GND HT</text>
        {/* RGS SMD 103 cleanly bridged Gate (172,68) <-> Source/GND (172,108) */}
        <line x1="172" y1="68" x2="172" y2="108" stroke={fault ? '#ef4444' : '#cbd5e1'} strokeWidth="2.2" />
        <SolderPad x={172} y={68} color="#38bdf8" />
        <SolderPad x={172} y={108} color="#94a3b8" />
        <SolderPad x={296} y={108} color="#94a3b8" r={2.4} />
        <SmdResistor x={172} y={88} w={24} h={11} vertical code={fault ? '' : '103'} fault={fault} />
        <text x="186" y="91" fill={fault ? '#fca5a5' : '#fde047'} fontSize="8.4" fontWeight="800">
          {fault ? 'ABSENTE !' : `${a} kΩ (G↔S)`}
        </text>
        <MiniMosfetBlock x={296} y={68} hot={triggered} fault={triggered} label={triggered ? 'ON!' : 'OFF'} prefix="m-rgs" />
        <rect x="20" y="124" width="340" height="84" rx="4" fill="#060f1a" stroke="#1e293b" />
        <line x1="28" y1="178" x2="352" y2="178" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4 4" />
        <text x="350" y="174" textAnchor="end" fill="#fbbf24" fontSize="8.2">seuil allumage ≈ 3,5 V</text>
        <path d={wavePath(pts)} fill="none" stroke={triggered ? '#ef4444' : '#34d399'} strokeWidth="2.4" />
        <text x="28" y="218" fill={triggered ? '#fca5a5' : '#94a3b8'} fontSize="8.8">
          {triggered ? `⚡ Grille flottante (${fmt(vFloat, 1)} V) : amorçage accidentel !` : `Grille maintenue à 0 V (${fmt(vFloat, 1)} V)`}
        </text>
      </svg>
    );
  }

  if (role.id === 'shunt') {
    const rcs = fault ? Math.min(2.5, a * 4.2) : a;
    const vCs = rcs * b;
    const tripped = vCs >= 1.0;
    const pts: [number, number][] = Array.from({ length: 64 }, (_, i) => {
      const cyc = ((i / 63) * 2) % 1;
      const clamped = Math.min(1.0, cyc < 0.72 ? (cyc / 0.72) * vCs : 0);
      return [28 + (i / 63) * 324, 198 - Math.min(62, clamped * 52)];
    });
    return (
      <svg viewBox="0 0 380 226" className="w-full h-auto">
        <RealSmpsDefs prefix="m-rcs" />
        <rect x="4" y="4" width="372" height="218" rx="6" fill="#0b1d15" stroke={tripped ? '#f59e0b' : '#0078BF'} strokeWidth="1.6" />
        {/* Vertical Power Path: TX1 -> Q1(D) -> Q1(S) -> R_CS -> GND HT */}
        <line x1="168" y1="22" x2="168" y2="38" stroke="#f59e0b" strokeWidth="2.4" />
        <text x="168" y="16" textAnchor="middle" fill="#fde68a" fontSize="7.2" fontWeight="800">TX1 / +325V</text>
        <line x1="168" y1="72" x2="168" y2="112" stroke={tripped ? '#fbbf24' : '#34d399'} strokeWidth="2.4" strokeDasharray="5 4" strokeDashoffset={dashOffset} />
        <line x1="60" y1="112" x2="314" y2="112" stroke="#94a3b8" strokeWidth="2.4" />
        <text x="322" y="115" fill="#cbd5e1" fontSize="7.8" fontWeight="800">GND HT</text>
        {/* Q1 */}
        <MiniMosfetBlock x={168} y={55} on={!tripped} hot={tripped} label="Q1" prefix="m-rcs" />
        {/* R_CS green power shunt inline between Source & GND HT */}
        <AxialResistor x={168} y={98} w={25} h={9.5} vertical green bands={['#f97316', '#f97316', '#94a3b8', '#d4af37']} prefix="m-rcs" fault={fault} />
        <SolderPad x={168} y={112} color="#94a3b8" />
        {/* PWM IC on the right connected directly to CS sense tap + Gate drive */}
        <PwmIcDip8 x={300} y={66} prefix="m-rcs" />
        {/* CS sense dashed yellow trace from top of R_CS to PWM IC CS pin */}
        <polyline points="168,84 260,84 260,72 276,72" fill="none" stroke="#fde047" strokeWidth="1.9" strokeDasharray="4 3" />
        <SolderPad x={168} y={84} color="#fde047" />
        <line x1="300" y1="88" x2="300" y2="112" stroke="#64748b" strokeWidth="1.8" />
        <SolderPad x={300} y={112} color="#94a3b8" r={2.3} />
        {/* Clear live labels */}
        <text x="128" y="96" textAnchor="end" fill={fault ? '#fca5a5' : '#6ee7b7'} fontSize="8.6" fontWeight="800">
          {fmt(rcs, 2)} Ω · 2W
        </text>
        <text x="128" y="106" textAnchor="end" fill="#cbd5e1" fontSize="6.8">I_D = {fmt(b, 1)} A</text>
        <text x="234" y="77" textAnchor="middle" fill="#fde047" fontSize="8" fontWeight="900">CS: {fmt(vCs, 2)} V</text>

        {/* Gate drive stub */}
        <line x1="146" y1="55" x2="96" y2="55" stroke="#34d399" strokeWidth="1.8" strokeDasharray="4 3" />
        <text x="90" y="58" textAnchor="end" fill="#6ee7b7" fontSize="7" fontWeight="800">PWM</text>

        <rect x="20" y="124" width="340" height="84" rx="4" fill="#060f1a" stroke="#1e293b" />
        <line x1="28" y1="145" x2="352" y2="145" stroke="#ef4444" strokeWidth="1.2" strokeDasharray="4 4" />
        <text x="350" y="141" textAnchor="end" fill="#f87171" fontSize="8.4" fontWeight="800">seuil sécurité = 1,00 V</text>
        <path d={wavePath(pts)} fill="none" stroke={tripped ? '#fbbf24' : '#34d399'} strokeWidth="2.4" />
        <text x="28" y="218" fill={tripped ? '#fbbf24' : '#94a3b8'} fontSize="8.8">
          {tripped ? 'Coupure surintensité déclenchée (mode hiccup) !' : `V_CS = ${fmt(rcs, 2)} × ${fmt(b, 1)} = ${fmt(vCs, 2)} V (normal)`}
        </text>
      </svg>
    );
  }

  if (role.id === 'snubber_rcd') {
    const spikeV = fault ? Math.min(980, 480 + b * 9) : Math.min(720, 445 + (b * 4.2) / Math.max(0.35, Math.sqrt(a)));
    const safe = spikeV < 600;
    const pts: [number, number][] = Array.from({ length: 64 }, (_, i) => {
      const t = i / 63;
      let v = 10;
      if (t > 0.3 && t < 0.37) v = 325 + (spikeV - 325) * Math.sin(((t - 0.3) / 0.07) * Math.PI);
      else if (t >= 0.37 && t < 0.85) v = 400 + (fault ? 45 : 10) * Math.exp(-(t - 0.37) * 16) * Math.sin((t - 0.37) * 75);
      else if (t >= 0.85) v = 325;
      return [28 + t * 324, 210 - (Math.min(1000, v) / 1020) * 56];
    });
    return (
      <svg viewBox="0 0 380 242" className="w-full h-auto">
        <RealSmpsDefs prefix="m-rcd" />
        <rect x="4" y="4" width="372" height="234" rx="6" fill="#0b1d15" stroke={safe ? '#0078BF' : '#ef4444'} strokeWidth="1.6" />
        {/* Primary top +325V rail */}
        <line x1="20" y1="22" x2="294" y2="22" stroke="#f59e0b" strokeWidth="2.6" />
        <line x1="294" y1="22" x2="294" y2="38" stroke="#f59e0b" strokeWidth="2.4" />
        <text x="20" y="15" fill="#fbbf24" fontSize="8.4" fontWeight="900">+325 V DC</text>

        {/* RCD parallel clamp box: R (2W) // C (1kV) from +325V to SNUB node (y=58) */}
        <line x1="88" y1="22" x2="88" y2="58" stroke={fault ? '#ef4444' : '#cbd5e1'} strokeWidth="2" />
        <line x1="150" y1="22" x2="150" y2="58" stroke={fault ? '#ef4444' : '#cbd5e1'} strokeWidth="2" />
        <line x1="88" y1="58" x2="150" y2="58" stroke={fault ? '#ef4444' : '#93c5fd'} strokeWidth="2" />
        <SolderPad x={88} y={22} color="#fbbf24" />
        <SolderPad x={150} y={22} color="#fbbf24" />
        <SolderPad x={88} y={58} color="#93c5fd" />
        <SolderPad x={150} y={58} color="#93c5fd" />
        <AxialResistor x={88} y={40} w={22} h={10} vertical bands={['#eab308', '#a855f7', '#f97316', '#d4af37']} prefix="m-rcd" fault={fault} />
        <text x="54" y="39" textAnchor="middle" fill="#fde68a" fontSize="7.4" fontWeight="800">R 47 kΩ</text>
        <text x="54" y="48" textAnchor="middle" fill="#94a3b8" fontSize="6.6">(2 W)</text>
        <CeramicDisc x={150} y={40} r={10.5} color="blue" inline="vertical" label={`${fmt(a, 1)}n`} prefix="m-rcd" fault={fault} />
        <text x="166" y="42" fill="#7dd3fc" fontSize="7.2" fontWeight="800">1 kV</text>

        {/* Fast Diode UF4007 (cathode LEFT/UP at SNUB node, anode RIGHT/DOWN at SW/Drain!) */}
        <polyline points="150,58 150,76 232,76" fill="none" stroke={fault ? '#ef4444' : '#fbbf24'} strokeWidth="2.3" strokeDasharray="6 4" strokeDashoffset={dashOffset} />
        <AxialDiode x={191} y={76} w={36} h={11.5} bandSide="left" label="UF4007" prefix="m-rcd" fault={fault} />
        <text x="142" y="79" textAnchor="end" fill="#e2e8f0" fontSize="6.8" fontWeight="800">bague K ←</text>

        {/* SW / Drain node tying TX1 bottom, UF4007 anode, and Q1 Drain! */}
        <line x1="232" y1="76" x2="294" y2="76" stroke="#fb923c" strokeWidth="2.4" />
        <SolderPad x={232} y={76} color="#fb923c" />
        <text x="236" y="68" fill="#fed7aa" fontSize="6.8" fontWeight="800">SW / Drain</text>

        {/* Semi-realistic Q1 protected by the snubber + GND HT return */}
        <line x1="232" y1="76" x2="232" y2="85" stroke="#fb923c" strokeWidth="2.2" />
        <MiniMosfetBlock x={232} y={102} hot={!safe} fault={fault} label="Q1" prefix="m-rcd" />
        <line x1="232" y1="119" x2="232" y2="128" stroke="#64748b" strokeWidth="2" />
        <line x1="224" y1="128" x2="240" y2="128" stroke="#94a3b8" strokeWidth="2" />
        <line x1="227" y1="131" x2="237" y2="131" stroke="#64748b" strokeWidth="1.4" />
        <text x="202" y="131" textAnchor="end" fill="#94a3b8" fontSize="6.4" fontWeight="700">GND HT</text>

        {/* Yellow Flyback Transformer */}
        <FlybackTransformer x={324} y={62} w={54} h={70} subLabel="FLYBACK" prefix="m-rcd" />
        <text x="324" y="112" textAnchor="middle" fill="#cbd5e1" fontSize="7.4" fontWeight="700">fuite {b} µH</text>

        {/* Vds waveform */}
        <rect x="20" y="138" width="340" height="80" rx="4" fill="#060f1a" stroke="#1e293b" />
        <line x1="28" y1="173" x2="352" y2="173" stroke="#ef4444" strokeWidth="1.2" strokeDasharray="4 4" />
        <text x="350" y="169" textAnchor="end" fill="#f87171" fontSize="8.2">limite MOSFET = 650 V</text>
        <path d={wavePath(pts)} fill="none" stroke={safe ? '#34d399' : '#ef4444'} strokeWidth="2.4" />
        <text x="30" y="153" fill={safe ? '#34d399' : '#f87171'} fontSize="10" fontWeight="800">
          Pic V_DS ≈ {fmt(spikeV, 0)} V
        </text>
        <text x="28" y="230" fill="#94a3b8" fontSize="8.8">{safe ? tr(lang, 'R + C + UF4007 dévient le pic de fuite loin du drain de Q1 !', 'دارة RCD تحمي مصرف Q1 من ذروات الجهد!', 'R + C + UF4007 clamp leakage spikes away from Q1 drain!') : tr(lang, '⚠ Snubber coupé : le drain de Q1 dépasse 650 V !', '⚠ عطل Snubber: جهد القِطع يتجاوز 650V!', '⚠ Open snubber: Q1 drain exceeds 650 V!')}</text>
      </svg>
    );
  }

  if (role.id === 'snubber_sec') {
    const damp = fault ? 0.6 : Math.min(18, (a / 6) * Math.sqrt(b / 2));
    const pts: [number, number][] = Array.from({ length: 64 }, (_, i) => {
      const t = i / 63;
      const val = t < 0.2 ? 0 : 12 + 12 * Math.exp(-(t - 0.2) * damp) * Math.sin((t - 0.2) * 88);
      return [28 + t * 324, 198 - Math.min(62, (val / 28) * 58)];
    });
    return (
      <svg viewBox="0 0 380 226" className="w-full h-auto">
        <RealSmpsDefs prefix="m-ssec" />
        <rect x="4" y="4" width="372" height="218" rx="6" fill="#0b1d15" stroke={fault ? '#ef4444' : '#0078BF'} strokeWidth="1.6" />
        {/* Transformer secondary edge on left */}
        <FlybackTransformer x={28} y={84} w={48} h={66} subLabel="TX1" prefix="m-ssec" />
        {/* Top +12V rectifier rail & bottom GND BT rail */}
        <line x1="58" y1="74" x2="352" y2="74" stroke="#34d399" strokeWidth="2.8" strokeDasharray="8 6" strokeDashoffset={dashOffset} />
        <line x1="58" y1="114" x2="352" y2="114" stroke="#64748b" strokeWidth="2.4" />
        <text x="354" y="66" textAnchor="end" fill="#6ee7b7" fontSize="8" fontWeight="900">+12 V</text>
        <text x="354" y="110" textAnchor="end" fill="#94a3b8" fontSize="6.8" fontWeight="700">GND BT</text>

        {/* Real Schottky diode (cathode band right -> +12V) */}
        <AxialDiode x={182} y={74} w={56} h={16} label="SCHOTTKY" prefix="m-ssec" />

        {/* Parallel RC snubber above Schottky with exact solder pads */}
        <path d="M 116 74 L 116 36 L 248 36 L 248 74" fill="none" stroke={fault ? '#ef4444' : '#fde047'} strokeWidth="2.2" strokeDasharray={fault ? '5 3' : 'none'} />
        <SolderPad x={116} y={74} color="#fde047" />
        <SolderPad x={248} y={74} color="#fde047" />
        <AxialResistor x={152} y={36} w={38} h={12.5} bands={['#78350f', '#0f172a', '#0f172a', '#d4af37']} prefix="m-ssec" fault={fault} />
        <CeramicDisc x={216} y={36} r={11.5} color="tan" inline="horizontal" label={`${fmt(b, 1)}n`} prefix="m-ssec" fault={fault} />
        <text x="152" y="21" textAnchor="middle" fill="#fde68a" fontSize="7.8" fontWeight="800">R {a} Ω</text>
        <text x="216" y="19" textAnchor="middle" fill="#fcd34d" fontSize="7.8" fontWeight="800">Condo</text>

        {/* Output Low-ESR Cap anchoring +12V & GND BT */}
        <line x1="306" y1="74" x2="306" y2="114" stroke="#94a3b8" strokeWidth="2" />
        <SolderPad x={306} y={74} color="#34d399" />
        <SolderPad x={306} y={114} color="#94a3b8" />
        <ElectrolyticCap x={306} y={94} w={26} h={24} variant="lowesr" inline="vertical" label="1000µ" sub="16V" prefix="m-ssec" />

        <rect x="20" y="124" width="340" height="84" rx="4" fill="#060f1a" stroke="#1e293b" />
        <path d={wavePath(pts)} fill="none" stroke={fault ? '#f87171' : '#34d399'} strokeWidth="2.4" />
        <text x="350" y="139" textAnchor="end" fill={fault ? '#f87171' : '#34d399'} fontSize="9.6" fontWeight="800">
          {fault ? 'Ringing ~15 MHz !' : 'Rebond amorti'}
        </text>
        <text x="28" y="218" fill="#94a3b8" fontSize="8.8">{tr(lang, 'Résistance + condo en parallèle de la diode Schottky secondaire', 'مقاومة ومكثف على التوازي مع دايود شوتكي بالثانوي', 'Resistor + cap across the secondary Schottky diode')}</text>
      </svg>
    );
  }

  if (role.id === 'low_esr') {
    const esrOhm = (fault ? Math.max(a, 650) : a) / 1000;
    const rippleMv = Math.round(b * esrOhm * 1000 * 0.55 + b * 25);
    const pts: [number, number][] = Array.from({ length: 64 }, (_, i) => {
      const t = i / 63;
      return [28 + t * 324, 166 - Math.sin(t * Math.PI * 16 + phase * 6) * Math.min(28, rippleMv / 28)];
    });
    return (
      <svg viewBox="0 0 380 226" className="w-full h-auto">
        <RealSmpsDefs prefix="m-esr" />
        <rect x="4" y="4" width="372" height="218" rx="6" fill="#0b1d15" stroke={rippleMv > 250 ? '#ef4444' : '#0078BF'} strokeWidth="1.6" />
        {/* Rails */}
        <line x1="22" y1="44" x2="344" y2="44" stroke="#34d399" strokeWidth="2.8" strokeDasharray="8 6" strokeDashoffset={dashOffset} />
        <line x1="22" y1="106" x2="344" y2="106" stroke="#64748b" strokeWidth="2.4" />
        <text x="22" y="34" fill="#6ee7b7" fontSize="8.8" fontWeight="900">+12 V DC</text>
        <text x="22" y="102" fill="#94a3b8" fontSize="7.4" fontWeight="700">GND BT</text>

        {/* Schottky feed diode */}
        <AxialDiode x={58} y={44} w={30} h={11} label="D" prefix="m-esr" />

        {/* Low-ESR C1 */}
        <line x1="122" y1="44" x2="122" y2="106" stroke="#94a3b8" strokeWidth="2.2" />
        <SolderPad x={122} y={44} color="#34d399" />
        <SolderPad x={122} y={106} color="#94a3b8" />
        <ElectrolyticCap x={122} y={75} w={38} h={40} variant="lowesr" inline="vertical" label="1000" sub="Low-ESR" bulged={rippleMv > 250} prefix="m-esr" />

        {/* Semi-realistic copper-wound Pi filter inductor */}
        <PowerInductor x={200} y={44} w={46} h={19} label="Self L_π" activeColor={rippleMv > 250 ? '#ef4444' : '#34d399'} prefix="m-esr" />

        {/* Low-ESR C2 */}
        <line x1="278" y1="44" x2="278" y2="106" stroke="#94a3b8" strokeWidth="2.2" />
        <SolderPad x={278} y={44} color="#34d399" />
        <SolderPad x={278} y={106} color="#94a3b8" />
        <ElectrolyticCap x={278} y={75} w={34} h={38} variant="lowesr" inline="vertical" label="470µF" sub="16V" bulged={rippleMv > 320} prefix="m-esr" />

        {/* Load resistor */}
        <line x1="344" y1="44" x2="344" y2="106" stroke="#34d399" strokeWidth="2.2" />
        <SolderPad x={344} y={44} color="#34d399" />
        <SolderPad x={344} y={106} color="#94a3b8" />
        <AxialResistor x={344} y={75} w={34} h={11} vertical bands={['#10b981', '#0f172a', '#d97706', '#d4af37']} prefix="m-esr" />
        <text x="344" y="34" textAnchor="middle" fill="#cbd5e1" fontSize="8" fontWeight="800">{fmt(b, 1)} A</text>

        <text x="122" y="119" textAnchor="middle" fill={rippleMv > 250 ? '#fca5a5' : '#fde047'} fontSize="7.4" fontWeight="800">
          ESR = {Math.round(esrOhm * 1000)} mΩ
        </text>
        <rect x="20" y="124" width="340" height="84" rx="4" fill="#060f1a" stroke="#1e293b" />
        <path d={wavePath(pts)} fill="none" stroke={rippleMv > 250 ? '#ef4444' : '#34d399'} strokeWidth="2.5" />
        <text x="350" y="139" textAnchor="end" fill={rippleMv > 250 ? '#f87171' : '#34d399'} fontSize="10" fontWeight="800">
          Ondulation = {rippleMv} mVpp
        </text>
        <text x="28" y="218" fill="#94a3b8" fontSize="8.8">{rippleMv > 250 ? '⚠ Condo gonflé / ESR élevé : remplacer en 105 °C Low-ESR !' : 'Sortie lissée propre (< 150 mVpp)'}</text>
      </svg>
    );
  }

  if (role.id === 'vcc_decouple') {
    const cUf = fault ? Math.min(a, 2.2) : a;
    const hiccup = cUf < b * 0.85;
    const pts: [number, number][] = Array.from({ length: 64 }, (_, i) => {
      const t = i / 63;
      let v = 14.5 + Math.sin(t * 20) * 0.25;
      if (hiccup) {
        const cyc = (t * 3.5 + phase * 0.6) % 1;
        v = cyc < 0.45 ? 9 + (cyc / 0.45) * 6 : 15 - ((cyc - 0.45) / 0.55) * 6;
      }
      return [28 + t * 324, 198 - ((v - 6) / 12) * 62];
    });
    return (
      <svg viewBox="0 0 380 226" className="w-full h-auto">
        <RealSmpsDefs prefix="m-vcc" />
        <rect x="4" y="4" width="372" height="218" rx="6" fill="#0b1d15" stroke={hiccup ? '#ef4444' : '#0078BF'} strokeWidth="1.6" />
        {/* AUX winding -> D_aux -> +VCC (15 V) rail -> C_VCC -> 100n -> PWM IC */}
        <line x1="22" y1="48" x2="294" y2="48" stroke={hiccup ? '#ef4444' : '#34d399'} strokeWidth="2.6" strokeDasharray="6 4" strokeDashoffset={dashOffset} />
        <line x1="22" y1="108" x2="310" y2="108" stroke="#64748b" strokeWidth="2.2" />
        <text x="20" y="38" fill="#6ee7b7" fontSize="8" fontWeight="900">AUX</text>
        <AxialDiode x={66} y={48} w={28} h={10} label="D_aux" prefix="m-vcc" />
        <text x="150" y="38" textAnchor="middle" fill="#6ee7b7" fontSize="8" fontWeight="800">+VCC (15 V)</text>
        <text x="320" y="111" fill="#94a3b8" fontSize="7.4" fontWeight="800">GND HT</text>
        {/* Decoupling caps */}
        <line x1="150" y1="48" x2="150" y2="108" stroke={hiccup ? '#ef4444' : '#94a3b8'} strokeWidth="2" />
        <line x1="222" y1="48" x2="222" y2="108" stroke="#94a3b8" strokeWidth="2" />
        <SolderPad x={150} y={48} color={hiccup ? '#ef4444' : '#34d399'} />
        <SolderPad x={150} y={108} color="#94a3b8" />
        <SolderPad x={222} y={48} color={hiccup ? '#ef4444' : '#34d399'} />
        <SolderPad x={222} y={108} color="#94a3b8" />
        <ElectrolyticCap x={150} y={78} w={34} h={38} variant="vcc" inline="vertical" label={`${fmt(cUf, 0)}µF`} sub="25V" bulged={hiccup} prefix="m-vcc" />
        <CeramicDisc x={222} y={78} r={12} color="tan" inline="vertical" label="100n" prefix="m-vcc" />
        <text x="238" y="81" fill="#fde68a" fontSize="6.8" fontWeight="700">céram.</text>
        {/* PWM IC VCC & GND pins */}
        <line x1="294" y1="48" x2="294" y2="54" stroke={hiccup ? '#ef4444' : '#34d399'} strokeWidth="2.2" />
        <line x1="294" y1="90" x2="294" y2="108" stroke="#64748b" strokeWidth="2" />
        <PwmIcDip8 x={294} y={72} prefix="m-vcc" />
        <text x="342" y="74" textAnchor="middle" fill="#93c5fd" fontSize="7.4" fontWeight="700">I_CC {b}mA</text>
        <rect x="20" y="124" width="340" height="84" rx="4" fill="#060f1a" stroke="#1e293b" />
        <line x1="28" y1="150" x2="352" y2="150" stroke="#34d399" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="28" y1="181" x2="352" y2="181" stroke="#ef4444" strokeWidth="1" strokeDasharray="4 4" />
        <text x="350" y="146" textAnchor="end" fill="#34d399" fontSize="8">ON 15 V</text>
        <text x="350" y="177" textAnchor="end" fill="#f87171" fontSize="8">OFF 9 V</text>
        <path d={wavePath(pts)} fill="none" stroke={hiccup ? '#f87171' : '#34d399'} strokeWidth="2.5" />
        <text x="28" y="218" fill={hiccup ? '#fca5a5' : '#94a3b8'} fontSize="8.8">
          {hiccup ? '⚠ Hiccup (tic-tic-tic) ! Remplacer ce petit condensateur' : 'VCC stable : démarrage normal'}
        </text>
      </svg>
    );
  }

  if (role.id === 'mov') {
    const surge = fault ? 900 : a;
    const clamped = fault || surge >= b;
    const clampV = fault ? 12 : clamped ? b : surge;
    const pts: [number, number][] = Array.from({ length: 64 }, (_, i) => {
      const t = i / 63;
      const base = Math.sin(t * Math.PI * 2) * 325;
      const spike = t > 0.22 && t < 0.28 ? Math.sin(((t - 0.22) / 0.06) * Math.PI) * (surge - 325) : 0;
      const vRaw = base + spike;
      const vOut = clamped ? Math.max(-b, Math.min(b, vRaw)) : vRaw;
      return [28 + t * 324, 166 - (vOut / 920) * 34];
    });
    return (
      <svg viewBox="0 0 380 226" className="w-full h-auto">
        <RealSmpsDefs prefix="m-mov" />
        <rect x="4" y="4" width="372" height="218" rx="6" fill="#0b1d15" stroke={fault ? '#ef4444' : clamped ? '#f59e0b' : '#0078BF'} strokeWidth="1.6" />
        <line x1="28" y1="42" x2="314" y2="42" stroke={fault ? '#ef4444' : '#fbbf24'} strokeWidth="2.6" strokeDasharray="8 6" strokeDashoffset={dashOffset} />
        <line x1="28" y1="98" x2="314" y2="98" stroke="#60a5fa" strokeWidth="2.6" />
        <SolderPad x={28} y={42} color="#fbbf24" />
        <SolderPad x={28} y={98} color="#60a5fa" />
        <text x="20" y="32" fill="#fde68a" fontSize="8.8" fontWeight="900">230 V~ (crête {surge} V)</text>
        <text x="20" y="112" fill="#93c5fd" fontSize="8.2" fontWeight="800">Neutre N</text>
        {/* Fuse BEFORE MOV so shorted MOV blows fuse! */}
        <GlassFuse x={82} y={42} w={44} h={13} prefix="m-mov" />
        <text x="82" y="64" textAnchor="middle" fill={fault ? '#fca5a5' : '#cbd5e1'} fontSize="7.4" fontWeight="800">
          {fault ? 'FUSIBLE COUPÉ !' : 'Fusible'}
        </text>
        <line x1="176" y1="42" x2="176" y2="98" stroke={clamped ? '#f59e0b' : '#cbd5e1'} strokeWidth="2.4" strokeDasharray={clamped && !fault ? '5 3' : 'none'} strokeDashoffset={dashOffset} />
        <SolderPad x={176} y={42} color="#fbbf24" />
        <SolderPad x={176} y={98} color="#60a5fa" />
        <MovVaristor x={176} y={70} r={18} inline="vertical" label="MOV" fault={fault} prefix="m-mov" />
        <text x="208" y="65" fill="#93c5fd" fontSize="8.2" fontWeight="800">Seuil : {b} V</text>
        <text x="208" y="79" fill={fault ? '#fca5a5' : clamped ? '#fde047' : '#6ee7b7'} fontSize="8" fontWeight="700">
          {fault ? 'SHORT 0,4 Ω' : clamped ? `Écrêté ${clampV} V !` : 'Inerte (OL)'}
        </text>
        {/* Protected Bridge BD1 downstream */}
        <polyline points="314,42 314,58 320,58" fill="none" stroke="#f59e0b" strokeWidth="2.2" />
        <polyline points="314,98 314,82 320,82" fill="none" stroke="#60a5fa" strokeWidth="2.2" />
        <BridgeRectifierMini x={337} y={70} prefix="m-mov" />
        <rect x="20" y="124" width="340" height="84" rx="4" fill="#060f1a" stroke="#1e293b" />
        <line x1="28" y1={166 - (b / 920) * 34} x2="352" y2={166 - (b / 920) * 34} stroke="#38bdf8" strokeWidth="1" strokeDasharray="4 4" />
        <path d={wavePath(pts)} fill="none" stroke={fault ? '#ef4444' : clamped ? '#fbbf24' : '#34d399'} strokeWidth="2.4" />
        <text x="350" y="139" textAnchor="end" fill={fault ? '#f87171' : clamped ? '#fbbf24' : '#34d399'} fontSize="9.4" fontWeight="800">
          {fault ? 'Court-circuit L-N !' : clamped ? `Pic serré à ${b} V` : 'Tension normale'}
        </text>
        <text x="28" y="218" fill="#94a3b8" fontSize="8.8">La varistance sacrifie le fusible pour sauver le pont &amp; le Bulk 400 V</text>
      </svg>
    );
  }

  if (role.id === 'emi_y') {
    const zCm = (2 * Math.PI * b * 1e3 * a * 1e-3) / 1000;
    const atten = fault ? 0 : Math.min(38, 20 * Math.log10(1 + zCm * 1.4));
    const pts: [number, number][] = Array.from({ length: 64 }, (_, i) => {
      const t = i / 63;
      const noise = Math.sin(t * Math.PI * 26 + phase * 6) * (fault ? 24 : Math.max(2, 22 - atten * 0.52));
      return [28 + t * 324, 166 - noise];
    });
    return (
      <svg viewBox="0 0 380 226" className="w-full h-auto">
        <RealSmpsDefs prefix="m-emi" />
        <rect x="4" y="4" width="372" height="218" rx="6" fill="#0b1d15" stroke={fault ? '#ef4444' : '#0078BF'} strokeWidth="1.6" />
        {/* Input L & N wired cleanly into toroidal Common-Mode Choke LF1 -> X2 -> BD1! */}
        <polyline points="24,42 94,42 94,48" fill="none" stroke="#f59e0b" strokeWidth="2.6" strokeDasharray="8 5" strokeDashoffset={dashOffset} />
        <polyline points="24,88 94,88 94,82" fill="none" stroke="#60a5fa" strokeWidth="2.6" />
        <SolderPad x={24} y={42} color="#fbbf24" />
        <SolderPad x={24} y={88} color="#60a5fa" />
        <text x="18" y="34" fill="#fde68a" fontSize="8.2" fontWeight="900">L (230V~)</text>
        <text x="18" y="102" fill="#93c5fd" fontSize="8.2" fontWeight="800">N</text>

        {/* Output from LF1 right windings -> BD1 bridge */}
        <polyline points="122,48 122,42 184,42 184,54" fill="none" stroke="#f59e0b" strokeWidth="2.4" strokeDasharray="6 5" strokeDashoffset={dashOffset} />
        <polyline points="122,82 122,88 184,88 184,76" fill="none" stroke="#60a5fa" strokeWidth="2.4" />
        {/* Tiny X2 cap directly after choke */}
        <line x1="158" y1="42" x2="158" y2="88" stroke="#facc15" strokeWidth="1.8" />
        <rect x="150" y="57" width="16" height="16" rx="2" fill="#facc15" stroke="#854d0e" strokeWidth="0.9" />
        <text x="158" y="67.5" textAnchor="middle" fill="#0f172a" fontSize="6" fontWeight="900">X2</text>
        <SolderPad x={158} y={42} color="#fbbf24" r={2.3} />
        <SolderPad x={158} y={88} color="#60a5fa" r={2.3} />

        <CommonModeChoke x={108} y={65} r={22} prefix="m-emi" />
        <text x="108" y="106" textAnchor="middle" fill="#6ee7b7" fontSize="7.6" fontWeight="800">
          LF1 · {a} mH ({fmt(zCm, 1)} kΩ)
        </text>
        <BridgeRectifierMini x={201} y={65} prefix="m-emi" />

        {/* Milled 4 kV Barrier + Y1 Safety Capacitor straddling GND HT <-> GND BT */}
        <rect x="292" y="18" width="10" height="96" rx="2" fill="#041910" stroke="#7dd3fc" strokeWidth="1" strokeDasharray="4 3" />
        <text x="297" y="15" textAnchor="middle" fill="#7dd3fc" fontSize="6.4" fontWeight="900">4 kV</text>
        <polyline points="218,76 234,76 234,98 256,98" fill="none" stroke="#64748b" strokeWidth="2" />
        <line x1="256" y1="65" x2="344" y2="65" stroke="#38bdf8" strokeWidth="2.4" strokeDasharray={fault ? '4 4' : 'none'} />
        <line x1="256" y1="65" x2="256" y2="98" stroke="#64748b" strokeWidth="2" />
        <SolderPad x={256} y={65} color="#38bdf8" />
        <SolderPad x={344} y={65} color="#6ee7b7" />
        <CeramicDisc x={297} y={65} r={14} color="blue" inline="horizontal" label="Y1" fault={fault} prefix="m-emi" />
        <text x="254" y="54" textAnchor="end" fill="#fde68a" fontSize="7" fontWeight="800">GND HT</text>
        <text x="346" y="54" fill="#6ee7b7" fontSize="7" fontWeight="800">GND BT</text>
        <text x="297" y="106" textAnchor="middle" fill="#7dd3fc" fontSize="7.4" fontWeight="800">2,2 nF / 400VAC</text>

        <rect x="20" y="124" width="340" height="84" rx="4" fill="#060f1a" stroke="#1e293b" />
        <path d={wavePath(pts)} fill="none" stroke={fault ? '#f87171' : '#34d399'} strokeWidth="2.2" />
        <text x="350" y="139" textAnchor="end" fill={fault ? '#f87171' : '#34d399'} fontSize="9.6" fontWeight="800">
          {fault ? 'Parasites HF non filtrés !' : `Atténuation −${fmt(atten, 1)} dB (${b} kHz)`}
        </text>
        <text x="28" y="218" fill="#94a3b8" fontSize="8.8">{tr(lang, 'Self mode commun LF1 + condensateur de sécurité Y1 (fail-open)', 'ملف النمط المشترك LF1 + مكثف الأمان Y1 عبر حاجز العزل', 'Common-mode choke LF1 + Y1 safety cap across 4 kV barrier')}</text>
      </svg>
    );
  }

  if (role.id === 'startup') {
    const iStartMa = fault ? 0 : 325 / a;
    const tBootMs = fault ? 999 : ((b * 1e-6 * 15) / (Math.max(0.05, iStartMa) * 1e-3)) * 1000;
    const pts: [number, number][] = Array.from({ length: 64 }, (_, i) => {
      const t = i / 63;
      const v = fault ? 0.1 : Math.min(15.2, ((t * 800) / Math.max(40, tBootMs)) * 15);
      return [28 + t * 324, 198 - (v / 17) * 58];
    });
    return (
      <svg viewBox="0 0 380 226" className="w-full h-auto">
        <RealSmpsDefs prefix="m-str" />
        <rect x="4" y="4" width="372" height="218" rx="6" fill="#0b1d15" stroke={fault ? '#ef4444' : '#0078BF'} strokeWidth="1.6" />
        <line x1="20" y1="26" x2="356" y2="26" stroke="#f59e0b" strokeWidth="2.8" />
        <line x1="150" y1="112" x2="346" y2="112" stroke="#64748b" strokeWidth="2.4" />
        <text x="22" y="19" fill="#fde68a" fontSize="8.8" fontWeight="900">+325 V DC (Bulk HT)</text>
        <text x="352" y="115" textAnchor="end" fill="#94a3b8" fontSize="7" fontWeight="800">GND HT</text>
        {/* +325V -> R_start -> VCC node -> C_VCC -> GND HT -> UC3842 */}
        <line x1="154" y1="26" x2="154" y2="66" stroke={fault ? '#ef4444' : '#fbbf24'} strokeWidth="2.2" />
        <SolderPad x={154} y={26} color="#fbbf24" />
        <AxialResistor x={154} y={46} w={36} h={12.5} vertical bands={['#eab308', '#a855f7', '#eab308', '#d4af37']} prefix="m-str" fault={fault} />
        <text x="122" y="45" textAnchor="end" fill={fault ? '#fca5a5' : '#fde047'} fontSize="8.2" fontWeight="800">
          {fault ? 'COUPÉE !' : `R_start ${a} kΩ`}
        </text>
        <text x="122" y="57" textAnchor="end" fill="#cbd5e1" fontSize="7.4">I = {fmt(iStartMa, 2)} mA</text>
        <line x1="154" y1="66" x2="294" y2="66" stroke={fault ? '#ef4444' : '#38bdf8'} strokeWidth="2.4" strokeDasharray={fault ? '4 4' : '6 4'} strokeDashoffset={dashOffset} />
        <SolderPad x={218} y={66} color="#38bdf8" />
        <line x1="218" y1="66" x2="218" y2="112" stroke="#64748b" strokeWidth="2" />
        <SolderPad x={218} y={112} color="#94a3b8" />
        <ElectrolyticCap x={218} y={89} w={26} h={28} variant="vcc" inline="vertical" label={`${b}µ`} sub="25V" prefix="m-str" />
        {/* UC3842 VCC & GND grounded cleanly */}
        <line x1="294" y1="66" x2="294" y2="74" stroke="#38bdf8" strokeWidth="2" />
        <line x1="294" y1="90" x2="294" y2="112" stroke="#64748b" strokeWidth="2" />
        <SolderPad x={294} y={112} color="#94a3b8" r={2.3} />
        <PwmIcDip8 x={294} y={72} prefix="m-str" />
        <rect x="20" y="124" width="340" height="84" rx="4" fill="#060f1a" stroke="#1e293b" />
        <line x1="28" y1="146" x2="352" y2="146" stroke="#34d399" strokeWidth="1" strokeDasharray="4 4" />
        <text x="350" y="142" textAnchor="end" fill="#34d399" fontSize="8">Seuil réveil PWM (15 V)</text>
        <path d={wavePath(pts)} fill="none" stroke={fault ? '#ef4444' : '#38bdf8'} strokeWidth="2.5" />
        <text x="30" y="139" fill={fault ? '#f87171' : '#38bdf8'} fontSize="9.6" fontWeight="800">
          {fault ? 'VCC bloqué à 0 V (alim muette)' : `Démarrage en ≈ ${fmt(tBootMs, 0)} ms`}
        </text>
        <text x="28" y="218" fill="#94a3b8" fontSize="8.8">Charge initiale de C_VCC avant le relais de l’enroulement auxiliaire</text>
      </svg>
    );
  }

  // Feedback: RH/RL + TL431 + PC817 + R_LED
  const vOut = fault ? 24.8 : 2.5 * (1 + a / b);
  const ovp = fault || vOut > 19;
  return (
    <svg viewBox="0 0 380 226" className="w-full h-auto">
      <RealSmpsDefs prefix="m-fb" />
      <rect x="4" y="4" width="372" height="218" rx="6" fill="#0b1d15" stroke={ovp ? '#ef4444' : '#0078BF'} strokeWidth="1.6" />
      <line x1="24" y1="30" x2="256" y2="30" stroke={ovp ? '#ef4444' : '#34d399'} strokeWidth="2.8" />
      <line x1="24" y1="176" x2="256" y2="176" stroke="#64748b" strokeWidth="2.4" />
      <text x="24" y="21" fill={ovp ? '#fca5a5' : '#6ee7b7'} fontSize="10.5" fontWeight="900">
        V_out = {fmt(vOut, 2)} V {fault ? '⚠ SURTENSION !' : ''}
      </text>
      <text x="26" y="190" fill="#94a3b8" fontSize="7.6" fontWeight="800">GND BT (0 V)</text>
      {/* Isolation slot */}
      <rect x="272" y="34" width="8" height="150" rx="2" fill="#041910" stroke="#7dd3fc" strokeWidth="1" strokeDasharray="4 3" />
      <text x="276" y="197" textAnchor="middle" fill="#7dd3fc" fontSize="7" fontWeight="800">ISO 4kV</text>
      {/* Divider vertical rail (+12V -> RH -> REF -> RL -> GND BT) */}
      <line x1="78" y1="30" x2="78" y2="176" stroke="#38bdf8" strokeWidth="2.2" />
      <SolderPad x={78} y={30} color="#34d399" />
      <SolderPad x={78} y={100} color="#fde047" />
      <SolderPad x={78} y={176} color="#94a3b8" />
      <AxialResistor x={78} y={64} w={34} h={12} vertical bands={['#38bdf8', '#0f172a', '#ef4444', '#78350f']} prefix="m-fb" />
      <text x="98" y="67" fill="#e0f2fe" fontSize="8" fontWeight="700">R_H {fmt(a, 0)}k</text>
      <AxialResistor x={78} y={138} w={34} h={12} vertical bands={['#22c55e', '#0f172a', '#f97316', '#78350f']} prefix="m-fb" />
      <text x="98" y="141" fill="#e0f2fe" fontSize="8" fontWeight="700">R_L {fmt(b, 1)}k</text>
      {/* 2.50 V REF tap -> TL431 left pin (R at 186,118) */}
      <polyline points="78,100 166,100 166,118 186,118" fill="none" stroke="#fde047" strokeWidth="2.1" />
      <text x="122" y="93" textAnchor="middle" fill="#fde047" fontSize="8.2" fontWeight="800">2,50 V REF</text>
      <text x="181" y="114" textAnchor="end" fill="#fde047" fontSize="6" fontWeight="900">R</text>
      {/* TL431 Anode center pin (A at 194,118) -> GND BT */}
      <line x1="194" y1="118" x2="194" y2="176" stroke="#64748b" strokeWidth="2" />
      <text x="190" y="131" textAnchor="end" fill="#cbd5e1" fontSize="6" fontWeight="900">A</text>
      <SolderPad x={194} y={176} color="#94a3b8" />
      {/* +12V -> R_LED (1k) -> PC817 LED anode */}
      <path d="M 226 30 L 226 88 L 252 88" fill="none" stroke="#34d399" strokeWidth="2" />
      <SolderPad x={226} y={30} color="#34d399" />
      <AxialResistor x={226} y={58} w={24} h={8.5} vertical bands={['#78350f', '#0f172a', '#ef4444', '#d4af37']} prefix="m-fb" />
      <text x="216" y="61" textAnchor="end" fill="#6ee7b7" fontSize="6.6" fontWeight="700">R_LED</text>
      {/* TL431 Cathode right pin (K at 202,118) -> PC817 LED cathode */}
      <polyline points="202,118 236,118 236,108 252,108" fill="none" stroke="#7dd3fc" strokeWidth="2" />
      <text x="206" y="114" fill="#7dd3fc" fontSize="6" fontWeight="900">K</text>
      <To92Package x={194} y={98} label="TL431" prefix="m-fb" />
      <text x="180" y="138" textAnchor="end" fill="#6ee7b7" fontSize="7.4" fontWeight="700">référence</text>
      {/* Real white PC817 crossing slot -> primary UC3842 FB & GND HT */}
      <OptocouplerDip4 x={276} y={98} fault={fault} prefix="m-fb" />
      <line x1="300" y1="88" x2="356" y2="88" stroke="#fbbf24" strokeWidth="2.4" strokeDasharray="6 4" strokeDashoffset={dashOffset} />
      <polyline points="300,108 326,108 326,176 356,176" fill="none" stroke="#64748b" strokeWidth="2" />
      <text x="330" y="79" textAnchor="middle" fill="#fde68a" fontSize="7.6" fontWeight="800">→ PWM FB</text>
      <text x="342" y="190" textAnchor="middle" fill="#94a3b8" fontSize="7.2" fontWeight="800">GND HT</text>
      <text x="24" y="216" fill="#94a3b8" fontSize="8.8">V_out = 2,5 × (1 + R_H / R_L) = {fmt(vOut, 2)} V</text>
    </svg>
  );
};

export const SmpsRoleLiveCircuit: React.FC<SmpsRoleLiveCircuitProps> = ({ lang, initialRoleId = 'snubber_rcd' }) => {
  const [selectedId, setSelectedId] = useState<SmpsRoleId>(initialRoleId);
  const [categoryFilter, setCategoryFilter] = useState<'all' | SmpsRoleCategory>('all');
  const [fault, setFault] = useState(false);
  const [phase, setPhase] = useState(0);

  // Interactive Multimeter Mode state
  const [meterOpen, setMeterOpen] = useState(false);
  const [meterMode, setMeterMode] = useState<MeterMode>('vdc');
  const [powerOn, setPowerOn] = useState(true);
  const [activeProbe, setActiveProbe] = useState<'com' | 'red'>('red');
  const [comNodeId, setComNodeId] = useState<TestNodeId>('gnd_sec');
  const [redNodeId, setRedNodeId] = useState<TestNodeId>('v12');

  const role = useMemo(
    () => SMPS_ROLES.find((r) => r.id === selectedId) ?? SMPS_ROLES[0],
    [selectedId]
  );

  const [sliderA, setSliderA] = useState(role.sliderA.defaultVal);
  const [sliderB, setSliderB] = useState(role.sliderB.defaultVal);

  useEffect(() => {
    setSliderA(role.sliderA.defaultVal);
    setSliderB(role.sliderB.defaultVal);
    setFault(false);
  }, [role.id, role.sliderA.defaultVal, role.sliderB.defaultVal]);

  useEffect(() => {
    const id = window.setInterval(() => setPhase((p) => p + 0.08), 55);
    return () => window.clearInterval(id);
  }, []);

  const filteredRoles = useMemo(
    () => (categoryFilter === 'all' ? SMPS_ROLES : SMPS_ROLES.filter((r) => r.category === categoryFilter)),
    [categoryFilter]
  );

  const comNode = SMPS_TEST_NODES.find((n) => n.id === comNodeId) ?? SMPS_TEST_NODES[8];
  const redNode = SMPS_TEST_NODES.find((n) => n.id === redNodeId) ?? SMPS_TEST_NODES[9];
  const meterReading = computeSmpsReading({
    lang,
    mode: meterMode,
    powerOn,
    comNode,
    redNode,
    faultRole: fault ? role.id : null,
    phase,
  });

  const handlePadClick = (id: TestNodeId) => {
    if (activeProbe === 'com') {
      setComNodeId(id);
      setActiveProbe('red');
    } else {
      setRedNodeId(id);
    }
  };

  const dash = -(phase * 40) % 200;
  const selGlow = (id: SmpsRoleId) => (selectedId === id ? 'url(#board-glow-sel)' : undefined);

  return (
    <div className="flex flex-col gap-6">
      {/* Semi-Realistic Illustrated SMPS PCB Poster */}
      <div className="riso-card riso-shadow-green p-4 md:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div>
            <div className="text-[11px] font-mono-num font-bold uppercase tracking-wider text-[#00875A] dark:text-emerald-400">
              {tr(lang, 'PLANCHE SEMI-RÉALISTE · FLYBACK 230 VAC → 12 VDC (15 RÔLES)', 'لوحة شبه واقعية · Flyback 230VAC → 12VDC (15 دوراً)', 'SEMI-REALISTIC BOARD · FLYBACK 230 VAC → 12 VDC (15 ROLES)')}
            </div>
            <h3 className="text-lg font-extrabold text-[#0078BF] dark:text-sky-100">
              {meterOpen
                ? tr(lang, 'Cliquez sur les pastilles dorées pour poser vos pointes de touche', 'انقر على النقاط الذهبية لوضع أطراف القياس', 'Click the gold test pads to place Black COM & Red V/Ω probes')
                : tr(lang, 'Cliquez sur un composant ou son étiquette pour ouvrir son montage vivant', 'انقر على أي عنصر أو تسميته لفتح دارته الحية', 'Click any realistic part or callout to open its live mini-circuit')}
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setMeterOpen((o) => !o)}
              className={`px-3 py-1.5 text-xs font-extrabold border flex items-center gap-1.5 cursor-pointer transition-colors ${
                meterOpen
                  ? 'bg-[#00875A] text-white border-[#006B47]'
                  : 'bg-white dark:bg-[#091524] text-[#00875A] dark:text-emerald-300 border-[#00875A]/60 hover:bg-emerald-50 dark:hover:bg-emerald-950/30'
              }`}
            >
              <Gauge className="w-4 h-4" />
              <span>{meterOpen ? tr(lang, 'Quitter le multimètre', 'إغلاق الملتيميتر', 'Exit multimeter') : tr(lang, 'Mode Multimètre', 'وضع الملتيميتر', 'Multimeter Mode')}</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono-num font-bold mb-2">
          <span className="text-amber-700 dark:text-amber-300">{tr(lang, '■ Primaire HT (325 V)', '■ ابتدائي 325V', '■ Primary HV (325 V)')}</span>
          <span className="text-sky-700 dark:text-sky-300">{tr(lang, '■ Fente d’isolement 4 kV', '■ عزل 4 kV', '■ 4 kV Barrier')}</span>
          <span className="text-emerald-700 dark:text-emerald-300">{tr(lang, '■ Secondaire BT (12 V)', '■ ثانوي 12V', '■ Secondary LV (12 V)')}</span>
        </div>

        {meterOpen && (
          <SmpsMultimeterPanel
            lang={lang}
            mode={meterMode}
            setMode={setMeterMode}
            powerOn={powerOn}
            setPowerOn={setPowerOn}
            activeProbe={activeProbe}
            setActiveProbe={setActiveProbe}
            comNode={comNode}
            redNode={redNode}
            reading={meterReading}
            faultActive={fault}
            faultLabel={role.faultLabel[lang]}
          />
        )}

        <div className="overflow-x-auto pb-1 mt-2" dir="ltr">
          <svg viewBox="0 0 920 444" className="w-full min-w-[780px] h-auto rounded-[4px]">
            <RealSmpsDefs prefix="board" />

            {/* Dark slate backdrop */}
            <rect x="0" y="0" width="920" height="444" rx="6" fill="#0f252e" />

            {/* Green SMPS fiberglass PCB slab */}
            <rect x="34" y="72" width="852" height="302" rx="8" fill="url(#board-pcb)" stroke="#052e16" strokeWidth="3.5" />

            {/* 4 Corner Mounting Holes */}
            {[[52, 90], [868, 90], [52, 356], [868, 356]].map(([hx, hy]) => (
              <g key={`${hx}-${hy}`}>
                <circle cx={hx} cy={hy} r="10" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
                <circle cx={hx} cy={hy} r="5.5" fill="#0f252e" stroke="#64748b" strokeWidth="1" />
              </g>
            ))}

            {/* Zone silkscreen borders */}
            <rect x="44" y="80" width="458" height="284" rx="4" fill="none" stroke="#fbbf24" strokeWidth="1.3" strokeDasharray="6 4" opacity="0.72" />
            <rect x="530" y="80" width="346" height="284" rx="4" fill="none" stroke="#6ee7b7" strokeWidth="1.3" strokeDasharray="6 4" opacity="0.72" />

            {/* Milled 4 kV Isolation Slot */}
            <rect x="508" y="86" width="16" height="272" rx="4" fill="#061910" stroke="#7dd3fc" strokeWidth="1.3" strokeDasharray="5 3" />
            <text x="516" y="346" textAnchor="middle" fill="#7dd3fc" fontSize="8" fontWeight="800" transform="rotate(-90 516 346)">
              ISOLEMENT 4 kV
            </text>

            {/* Zone silkscreen titles */}
            <text x="72" y="98" fill="#fde68a" fontSize="10" fontWeight="800">PRIMAIRE HT · 325 V DC</text>
            <text x="540" y="98" fill="#6ee7b7" fontSize="10" fontWeight="800">SECONDAIRE BT · 12 V DC</text>

            {/* ============================================================== */}
            {/*  1) EXACT COLOR-CODED COPPER ROUTING (DRAWN UNDER COMPONENTS)  */}
            {/* ============================================================== */}

            {/* --- AC INPUT (L & N) with MOV + Common-Mode Choke + X2 --- */}
            {/* AC L: terminal -> Fuse -> MOV tap -> X2 top -> CM choke -> BD1 AC1 */}
            <path d="M 36 154 L 146 154 L 146 184 L 154 184" fill="none" stroke="#fbbf24" strokeWidth="3.2" strokeDasharray="9 5" strokeDashoffset={dash} />
            {/* AC N: terminal -> NTC -> MOV tap -> X2 bottom -> CM choke -> BD1 AC2 */}
            <path d="M 36 244 L 146 244 L 146 218 L 154 218" fill="none" stroke="#60a5fa" strokeWidth="3.2" />
            {/* MOV1 bridge across L and N */}
            <line x1="68" y1="154" x2="68" y2="244" stroke="#60a5fa" strokeWidth="2.1" />
            <circle cx="68" cy="154" r="3" fill="#fbbf24" stroke="#0f172a" strokeWidth="0.8" />
            <circle cx="68" cy="244" r="3" fill="#60a5fa" stroke="#0f172a" strokeWidth="0.8" />
            {/* X2 vertical bridge cleanly across L_fused and N_ntc */}
            <line x1="118" y1="154" x2="118" y2="244" stroke="#facc15" strokeWidth="2.2" />
            <circle cx="118" cy="154" r="3.2" fill="#fbbf24" stroke="#0f172a" strokeWidth="0.9" />
            <circle cx="118" cy="244" r="3.2" fill="#60a5fa" stroke="#0f172a" strokeWidth="0.9" />
            {/* Y1 safety cap trace bridging GND HT (492,342) <-> 4kV slot <-> GND SEC (558,342) */}
            <line x1="492" y1="322" x2="558" y2="322" stroke="#7dd3fc" strokeWidth="2" />
            <circle cx="492" cy="322" r="2.6" fill="#7dd3fc" />
            <circle cx="558" cy="322" r="2.6" fill="#7dd3fc" />

            {/* --- PRIMARY +325 V DC RAIL (Amber) --- */}
            {/* BD1(+) -> up to +325V rail -> Bulk(+) -> Bleeder top -> Snubber R/C top -> TX1 pin 1 (156) */}
            <path d="M 192 184 L 204 184 L 204 114 L 468 114 L 468 156 L 478 156" fill="none" stroke="#f59e0b" strokeWidth="3.6" />
            <path d="M 204 114 L 468 114 L 468 156" fill="none" stroke="#fef08a" strokeWidth="1.6" strokeDasharray="7 8" strokeDashoffset={dash} opacity="0.85" />
            {/* Bulk(+) tap aligned strictly to center axis (x=226) */}
            <line x1="226" y1="114" x2="226" y2="342" stroke="#f59e0b" strokeWidth="2.8" />
            {/* Bleeder top tap */}
            <line x1="270" y1="114" x2="270" y2="200" stroke="#f59e0b" strokeWidth="2.4" />
            {/* Snubber R & C top taps */}
            <line x1="342" y1="114" x2="342" y2="164" stroke="#f59e0b" strokeWidth="2.2" />
            <line x1="392" y1="114" x2="392" y2="164" stroke="#f59e0b" strokeWidth="2.2" />
            {/* Solder junction dots on +325V rail */}
            {[[226, 114], [270, 114], [342, 114], [392, 114]].map(([jx, jy]) => (
              <circle key={`p325-${jx}`} cx={jx} cy={jy} r="3.4" fill="#fbbf24" stroke="#0f172a" strokeWidth="0.9" />
            ))}
            <text x="292" y="108" fill="#fde68a" fontSize="8" fontWeight="900">+325 V DC</text>

            {/* --- SNUBBER CLAMP NODE & SW (DRAIN) NODE --- */}
            {/* SNUB common bar joining R bottom (342,164) & C bottom (392,164) -> UF4007 cathode top */}
            <line x1="342" y1="164" x2="414" y2="164" stroke="#93c5fd" strokeWidth="2.3" />
            <line x1="414" y1="164" x2="414" y2="198" stroke="#93c5fd" strokeWidth="2.3" />
            <circle cx="342" cy="164" r="3" fill="#93c5fd" stroke="#0f172a" strokeWidth="0.8" />
            <circle cx="392" cy="164" r="3" fill="#93c5fd" stroke="#0f172a" strokeWidth="0.8" />

            {/* SW (MOSFET Drain tab -> UF4007 anode -> TX1 primary pin 3 at y=188!) */}
            <path d="M 332 200 L 456 200 L 456 188 L 478 188" fill="none" stroke="#fb923c" strokeWidth="3.2" strokeDasharray="8 6" strokeDashoffset={dash} />
            <circle cx="414" cy="200" r="3.4" fill="#fb923c" stroke="#0f172a" strokeWidth="0.8" />
            <text x="364" y="194" fill="#fed7aa" fontSize="7.4" fontWeight="800">SW / Drain</text>

            {/* --- PRIMARY GND HT (−325 V RETURN, Slate) --- */}
            <path d="M 192 218 L 204 218 L 204 342 L 492 342" fill="none" stroke="#94a3b8" strokeWidth="3.4" />
            {/* Bulk(−) drop aligned strictly to center axis (x=226) */}
            <line x1="226" y1="262" x2="226" y2="342" stroke="#94a3b8" strokeWidth="2.8" />
            {/* Bleeder bottom drop */}
            <line x1="270" y1="260" x2="270" y2="342" stroke="#94a3b8" strokeWidth="2.3" />
            {/* Shunt R_CS bottom drop */}
            <line x1="345" y1="330" x2="345" y2="342" stroke="#94a3b8" strokeWidth="2.8" />
            {/* PWM IC GND pin (418, 309) drop */}
            <line x1="418" y1="309" x2="418" y2="342" stroke="#94a3b8" strokeWidth="2.2" />
            {/* PC817 primary Emitter (492, 298) drop to GND HT */}
            <line x1="492" y1="298" x2="492" y2="342" stroke="#94a3b8" strokeWidth="2.2" />
            {[[226, 342], [270, 342], [345, 342], [418, 342], [492, 342]].map(([jx, jy]) => (
              <circle key={`ght-${jx}`} cx={jx} cy={jy} r="3.2" fill="#cbd5e1" stroke="#0f172a" strokeWidth="0.9" />
            ))}
            <text x="292" y="354" fill="#cbd5e1" fontSize="7.6" fontWeight="800">GND PRIMAIRE (−325 V)</text>

            {/* --- GATE DRIVE (PWM OUT -> RG -> Q1 Gate) & PULL-DOWN (G <-> S) --- */}
            {/* PWM IC OUT pin (418, 279) -> RG -> Q1 Gate pin (319, 264) */}
            <path d="M 418 279 L 319 279 L 319 264" fill="none" stroke="#34d399" strokeWidth="2.2" strokeDasharray="5 4" strokeDashoffset={dash} />
            {/* Pull-down RGS clearly bridged G(319) <-> S(345) at y=287 */}
            <line x1="319" y1="279" x2="319" y2="287" stroke="#6ee7b7" strokeWidth="1.9" />
            <line x1="345" y1="264" x2="345" y2="306" stroke="#cbd5e1" strokeWidth="2.2" />
            <circle cx="319" cy="279" r="2.6" fill="#34d399" />
            <circle cx="345" cy="287" r="2.4" fill="#cbd5e1" />
            {/* Current Sense tap (y=298, well below R_GS at y=287!) -> PWM IC CS pin (418, 289) */}
            <path d="M 345 298 L 404 298 L 404 289 L 418 289" fill="none" stroke="#fde047" strokeWidth="2" />
            <circle cx="345" cy="298" r="2.8" fill="#fde047" />

            {/* --- PRIMARY VCC RAIL (Cyan) from TX1 AUX pin 4 (478, 204) -> C_VCC -> PWM VCC (470, 279) --- */}
            {/* Startup R tap from +325V (446,114) down through R_START to VCC node (446,220) */}
            <line x1="446" y1="114" x2="446" y2="220" stroke="#fbbf24" strokeWidth="2" />
            <circle cx="446" cy="114" r="3" fill="#fbbf24" stroke="#0f172a" strokeWidth="0.8" />
            <circle cx="446" cy="220" r="2.8" fill="#38bdf8" stroke="#0f172a" strokeWidth="0.8" />
            <path d="M 478 204 L 478 220 L 434 220 L 434 241" fill="none" stroke="#38bdf8" strokeWidth="2.2" />
            <line x1="464" y1="220" x2="464" y2="241" stroke="#38bdf8" strokeWidth="2" />
            <line x1="434" y1="241" x2="434" y2="262" stroke="#94a3b8" strokeWidth="2" />
            <line x1="464" y1="241" x2="464" y2="262" stroke="#94a3b8" strokeWidth="2" />
            <line x1="470" y1="220" x2="470" y2="279" stroke="#38bdf8" strokeWidth="2.2" />
            <circle cx="434" cy="220" r="2.5" fill="#38bdf8" />
            <circle cx="464" cy="220" r="2.5" fill="#38bdf8" />
            <circle cx="470" cy="220" r="2.6" fill="#38bdf8" />
            {/* Local clean GND return bar under C_VCC (22µF + 100nF) with chassis ground icon */}
            <line x1="414" y1="262" x2="464" y2="262" stroke="#94a3b8" strokeWidth="1.9" />
            <circle cx="434" cy="262" r="2.2" fill="#cbd5e1" />
            <circle cx="464" cy="262" r="2.2" fill="#cbd5e1" />
            <line x1="408" y1="262" x2="420" y2="262" stroke="#cbd5e1" strokeWidth="1.8" />
            <line x1="410" y1="265" x2="418" y2="265" stroke="#cbd5e1" strokeWidth="1.5" />
            <line x1="412.5" y1="268" x2="415.5" y2="268" stroke="#cbd5e1" strokeWidth="1.2" />
            {/* Feedback from PC817 primary Collector (492, 278) -> PWM IC FB pin (470, 299) */}
            <path d="M 492 278 L 484 278 L 484 299 L 470 299" fill="none" stroke="#a78bfa" strokeWidth="2.2" />

            {/* --- SECONDARY +12 V DC RAIL (Emerald) --- */}
            {/* TX1 sec top (550, 160) -> Schottky -> Low-ESR C1 -> Pi choke -> Low-ESR C2 -> +12V */}
            <path d="M 550 160 L 876 160" fill="none" stroke="#10b981" strokeWidth="3.6" />
            <path d="M 550 160 L 876 160" fill="none" stroke="#a7f3d0" strokeWidth="1.6" strokeDasharray="7 8" strokeDashoffset={dash} />
            {/* Schottky RC snubber parallel arc above diode */}
            <path d="M 566 160 L 566 130 L 642 130 L 642 160" fill="none" stroke="#fde047" strokeWidth="2" />
            <circle cx="566" cy="160" r="3" fill="#fde047" stroke="#0f172a" strokeWidth="0.8" />
            <circle cx="642" cy="160" r="3" fill="#fde047" stroke="#0f172a" strokeWidth="0.8" />
            {/* Low-ESR C1(+) and C2(+) taps */}
            <line x1="696" y1="160" x2="696" y2="181" stroke="#10b981" strokeWidth="2.8" />
            <line x1="788" y1="160" x2="788" y2="185" stroke="#10b981" strokeWidth="2.8" />
            <circle cx="696" cy="160" r="3.4" fill="#34d399" stroke="#0f172a" strokeWidth="0.9" />
            <circle cx="788" cy="160" r="3.4" fill="#34d399" stroke="#0f172a" strokeWidth="0.9" />
            <text x="836" y="149" fill="#6ee7b7" fontSize="8.8" fontWeight="900">+12 V DC</text>

            {/* --- SECONDARY GND RAIL (Slate) --- */}
            {/* TX1 sec bottom (550, 200) -> down -> GND SEC rail across entire secondary */}
            <path d="M 550 200 L 558 200 L 558 342 L 876 342" fill="none" stroke="#64748b" strokeWidth="3.4" />
            {/* Low-ESR C1(−) and C2(−) return drops */}
            <line x1="696" y1="242" x2="696" y2="342" stroke="#64748b" strokeWidth="2.6" />
            <line x1="788" y1="242" x2="788" y2="342" stroke="#64748b" strokeWidth="2.6" />
            {/* TL431 Anode center pin (628) drop */}
            <line x1="628" y1="298" x2="628" y2="342" stroke="#64748b" strokeWidth="2" />
            {/* RH / RL divider from +12V (832,160) -> RH -> REF -> RL -> GND SEC (832,342) */}
            <line x1="832" y1="160" x2="832" y2="342" stroke="#38bdf8" strokeWidth="2.2" />
            <circle cx="832" cy="160" r="3.2" fill="#34d399" stroke="#0f172a" strokeWidth="0.8" />
            <circle cx="832" cy="342" r="3.2" fill="#94a3b8" stroke="#0f172a" strokeWidth="0.8" />
            {/* REF node (832, 260) -> TL431 REF right pin (636, 298) */}
            <path d="M 832 260 L 636 260 L 636 298" fill="none" stroke="#fde047" strokeWidth="2.1" />
            <circle cx="832" cy="260" r="3.2" fill="#fde047" stroke="#0f172a" strokeWidth="0.8" />
            <text x="742" y="255" fill="#fde047" fontSize="6.8" fontWeight="800" textAnchor="middle">2,50 V REF</text>
            {/* +12V tap to PC817 LED anode (540, 278) */}
            <path d="M 590 160 L 590 278 L 540 278" fill="none" stroke="#34d399" strokeWidth="2" />
            <circle cx="590" cy="160" r="3" fill="#34d399" stroke="#0f172a" strokeWidth="0.8" />
            {/* TL431 cathode left pin (620, 298) -> PC817 LED cathode (540, 298) */}
            <line x1="620" y1="298" x2="540" y2="298" stroke="#7dd3fc" strokeWidth="2" />
            {[[628, 342], [696, 342], [788, 342]].map(([jx, jy]) => (
              <circle key={`gsec-${jx}`} cx={jx} cy={jy} r="3.2" fill="#cbd5e1" stroke="#0f172a" strokeWidth="0.9" />
            ))}
            <text x="836" y="356" fill="#94a3b8" fontSize="7.6" fontWeight="800">GND SEC (0 V)</text>

            {/* ============================================================== */}
            {/*  2) SEMI-REALISTIC PHYSICAL COMPONENTS (SOLDERED ON TRACES)     */}
            {/* ============================================================== */}

            {/* AC Input labels */}
            <text x="19" y="150" fill="#fde68a" fontSize="9.5" fontWeight="800" textAnchor="middle">AC</text>
            <text x="19" y="162" fill="#fbbf24" fontSize="8" fontWeight="800" textAnchor="middle">L</text>
            <text x="19" y="248" fill="#93c5fd" fontSize="8.5" fontWeight="800" textAnchor="middle">N</text>

            {/* Glass Fuse */}
            <GlassFuse x={86} y={154} w={48} h={14} prefix="board" />
            <text x="86" y="140" textAnchor="middle" fill="#cbd5e1" fontSize="7.4" fontWeight="700">FUSIBLE</text>

            {/* 13. MOV Varistor (surge protection L-N after fuse) */}
            <g onClick={() => setSelectedId('mov')} className="cursor-pointer" filter={selGlow('mov')}>
              <MovVaristor x={68} y={199} r={12.5} inline="vertical" label="MOV" fault={fault && selectedId === 'mov'} prefix="board" />
            </g>

            {/* 1. NTC Thermistor (on Neutral AC line) */}
            <g onClick={() => setSelectedId('ntc')} className="cursor-pointer" filter={selGlow('ntc')}>
              <NtcThermistor x={88} y={244} r={15.5} inline="horizontal" label="NTC" prefix="board" />
            </g>

            {/* 2. X2 EMI Safety Cap (wired squarely between L & N!) */}
            <g onClick={() => setSelectedId('x2')} className="cursor-pointer" filter={selGlow('x2')}>
              <X2SafetyCap x={118} y={199} w={36} h={22} inline="vertical" label="X2" prefix="board" />
            </g>

            {/* 14. Common-mode toroidal EMI choke (on AC L/N entering BD1) + Y1 safety cap across 4 kV slot */}
            <g onClick={() => setSelectedId('emi_y')} className="cursor-pointer" filter={selGlow('emi_y')}>
              <CommonModeChoke x={144} y={199} r={12} prefix="board" />
              <CeramicDisc x={516} y={322} r={9.5} color="blue" inline="horizontal" label="Y1" fault={fault && selectedId === 'emi_y'} prefix="board" />
            </g>

            {/* Bridge Rectifier BD1 (clean rectangular IC with + / − / ~ / ~) */}
            <g transform="translate(173, 201)" filter="url(#board-shadow)">
              <rect x="-19" y="-28" width="38" height="56" rx="3" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
              <text x="0" y="3" textAnchor="middle" fill="#e2e8f0" fontSize="7.5" fontWeight="900">BD1</text>
              <text x="-13" y="-14" fill="#fbbf24" fontSize="8" fontWeight="900">~</text>
              <text x="-13" y="20" fill="#93c5fd" fontSize="8" fontWeight="900">~</text>
              <text x="10" y="-14" fill="#fbbf24" fontSize="8.5" fontWeight="900">+</text>
              <text x="10" y="20" fill="#cbd5e1" fontSize="9.5" fontWeight="900">−</text>
            </g>

            {/* 4. Bulk HT 400V Electrolytic Can */}
            <g onClick={() => setSelectedId('bulk')} className="cursor-pointer" filter={selGlow('bulk')}>
              <ElectrolyticCap x={226} y={226} w={48} h={72} variant="bulk" inline="vertical" label="100µF" sub="400V" prefix="board" />
            </g>

            {/* 3. Bleeder Discharge Resistor (striped axial resistor in parallel with Bulk!) */}
            <g onClick={() => setSelectedId('bleeder')} className="cursor-pointer" filter={selGlow('bleeder')}>
              <AxialResistor x={270} y={230} w={44} h={13} vertical bands={['#f97316', '#f97316', '#eab308', '#d4af37']} prefix="board" />
            </g>

            {/* 8. Primary Snubber: R (2W) // C (blue 1kV) + Fast Diode UF4007 */}
            <g onClick={() => setSelectedId('snubber_rcd')} className="cursor-pointer" filter={selGlow('snubber_rcd')}>
              <rect x="320" y="122" width="112" height="90" rx="5" fill="rgba(255,255,255,0.05)" stroke={selectedId === 'snubber_rcd' ? '#fde047' : '#93c5fd'} strokeWidth={selectedId === 'snubber_rcd' ? 2 : 1} strokeDasharray="3 2" />
              <AxialResistor x={342} y={140} w={30} h={11} vertical bands={['#eab308', '#a855f7', '#f97316', '#d4af37']} prefix="board" />
              <CeramicDisc x={392} y={140} r={11.5} color="blue" inline="vertical" label="1nF" prefix="board" />
              <AxialDiode x={414} y={182} w={28} h={11} vertical bandSide="left" label="UF" prefix="board" />
            </g>

            {/* 15. HV Startup Resistor (charges C_VCC from +325V rail) */}
            <g onClick={() => setSelectedId('startup')} className="cursor-pointer" filter={selGlow('startup')}>
              <AxialResistor x={446} y={148} w={34} h={10.5} vertical bands={['#eab308', '#a855f7', '#eab308', '#d4af37']} fault={fault && selectedId === 'startup'} prefix="board" />
            </g>

            {/* MOSFET TO-220 (Drain tab routes to SW right without crossing G/S!) */}
            <MosfetTo220 x={332} y={232} scale={1.0} label="MOSFET" prefix="board" />

            {/* 5. Gate Resistor RG (in series between PWM OUT & Q1 Gate!) */}
            <g onClick={() => setSelectedId('gate')} className="cursor-pointer" filter={selGlow('gate')}>
              <AxialResistor x={384} y={279} w={26} h={9.5} bands={['#ef4444', '#ef4444', '#0f172a', '#d4af37']} prefix="board" />
            </g>

            {/* 6. Pull-Down Resistor RGS (SMD 103 bridged directly G <-> S) */}
            <g onClick={() => setSelectedId('pulldown')} className="cursor-pointer" filter={selGlow('pulldown')}>
              <SmdResistor x={332} y={287} w={22} h={9} code="103" />
            </g>

            {/* 7. Shunt / Current Sense Resistor RCS (green 2W power resistor S -> GND HT) */}
            <g onClick={() => setSelectedId('shunt')} className="cursor-pointer" filter={selGlow('shunt')}>
              <AxialResistor x={345} y={318} w={24} h={11} vertical green bands={['#f97316', '#f97316', '#94a3b8', '#d4af37']} prefix="board" />
            </g>

            {/* PWM Controller IC (primary side) */}
            <PwmIcDip8 x={444} y={294} prefix="board" />

            {/* 11. VCC Decoupling Caps (primary side, right next to PWM IC!) */}
            <g onClick={() => setSelectedId('vcc_decouple')} className="cursor-pointer" filter={selGlow('vcc_decouple')}>
              <ElectrolyticCap x={434} y={241} w={24} h={24} variant="vcc" inline="vertical" label="22µ" sub="25V" prefix="board" />
              <CeramicDisc x={464} y={241} r={9} color="tan" inline="vertical" label="100n" prefix="board" />
            </g>

            {/* Yellow Flyback Transformer straddling isolation barrier (pins aligned at 160 / 200) */}
            <FlybackTransformer x={516} y={180} w={68} h={86} prefix="board" />

            {/* Schottky Diode (Secondary) + 9. RC Snubber in parallel above it */}
            <g filter="url(#board-shadow)">
              <AxialDiode x={604} y={160} w={48} h={15} label="SCHOT." prefix="board" />
            </g>
            <g onClick={() => setSelectedId('snubber_sec')} className="cursor-pointer" filter={selGlow('snubber_sec')}>
              <AxialResistor x={588} y={130} w={28} h={10} bands={['#78350f', '#0f172a', '#0f172a', '#d4af37']} prefix="board" />
              <CeramicDisc x={624} y={130} r={10} color="tan" inline="horizontal" label="4.7n" prefix="board" />
            </g>

            {/* 10. Low-ESR Output Filter Caps + Pi Choke (masked so coil sits cleanly in series) */}
            <g onClick={() => setSelectedId('low_esr')} className="cursor-pointer" filter={selGlow('low_esr')}>
              <ElectrolyticCap x={696} y={210} w={36} h={58} variant="lowesr" inline="vertical" label="1000" sub="Low-ESR" prefix="board" />
              <line x1="720" y1="160" x2="760" y2="160" stroke="#115534" strokeWidth="6" />
              <path d="M 720 160 Q 730 140 740 160 Q 750 140 760 160" fill="none" stroke="#a78bfa" strokeWidth="3.8" />
              <ElectrolyticCap x={788} y={212} w={32} h={54} variant="lowesr" inline="vertical" label="470µ" sub="16V" prefix="board" />
            </g>

            {/* DC Output Pads */}
            <circle cx="876" cy="160" r="4.5" fill="#6ee7b7" stroke="#0f172a" strokeWidth="1.2" />
            <circle cx="876" cy="342" r="4.5" fill="#cbd5e1" stroke="#0f172a" strokeWidth="1.2" />
            <text x="892" y="164" fill="#6ee7b7" fontSize="10" fontWeight="900">+12V</text>
            <text x="892" y="346" fill="#94a3b8" fontSize="9.5" fontWeight="800">GND</text>

            {/* 12. Feedback: White PC817 spanning 4 kV slot + TL431 + Precision Divider RH/RL */}
            <g onClick={() => setSelectedId('feedback')} className="cursor-pointer" filter={selGlow('feedback')}>
              <OptocouplerDip4 x={516} y={288} prefix="board" />
              <To92Package x={628} y={282} label="TL431" prefix="board" />
              <AxialResistor x={832} y={218} w={32} h={11} vertical bands={['#38bdf8', '#0f172a', '#ef4444', '#78350f']} prefix="board" />
              <text x="852" y="220" fill="#bae6fd" fontSize="7.4" fontWeight="800">R_H</text>
              <AxialResistor x={832} y={302} w={32} h={11} vertical bands={['#22c55e', '#0f172a', '#f97316', '#78350f']} prefix="board" />
              <text x="852" y="304" fill="#bae6fd" fontSize="7.4" fontWeight="800">R_L</text>
            </g>

            {/* Interactive Gold Test Pads (visible in Multimeter Mode) */}
            {meterOpen &&
              SMPS_TEST_NODES.map((n) => {
                const isCom = comNodeId === n.id;
                const isRed = redNodeId === n.id;
                return (
                  <g
                    key={n.id}
                    onClick={() => handlePadClick(n.id)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={n.x}
                      cy={n.y}
                      r={isCom || isRed ? 9.5 : 6.8}
                      fill={isRed ? '#ef4444' : isCom ? '#0f172a' : '#fde047'}
                      stroke={isRed || isCom ? '#ffffff' : '#0f172a'}
                      strokeWidth={isRed || isCom ? 2.4 : 1.5}
                    />
                    <text
                      x={n.x}
                      y={n.y + (isCom || isRed ? -12 : -9)}
                      textAnchor="middle"
                      fill={isRed ? '#fecaca' : isCom ? '#e2e8f0' : '#fef08a'}
                      fontSize="7.2"
                      fontWeight="900"
                    >
                      {isRed ? `R:${n.label}` : isCom ? `C:${n.label}` : n.label}
                    </text>
                  </g>
                );
              })}

            {/* ============================================================== */}
            {/*  3) CLEAR HUMAN-READABLE CALLOUTS (ALL 15 ROLES!)              */}
            {/* ============================================================== */}
            {/* TOP ROW (7 cards across 920px, zero cross-barrier arrows!) */}
            <PcbCallout x={10} y={12} w={100} h={42} px={68} py={186} num={13} title="MOV1" sub="Surtension" selected={selectedId === 'mov'} side="primary" onClick={() => setSelectedId('mov')} />
            <PcbCallout x={115} y={12} w={96} h={42} px={118} py={186} num={2} title="X2 EMI" sub="0,47 µF" selected={selectedId === 'x2'} side="primary" onClick={() => setSelectedId('x2')} />
            <PcbCallout x={216} y={12} w={144} h={42} px={342} py={122} num={8} title="Snubber (R+C+D)" sub="R 2W+1kV+UF4007" selected={selectedId === 'snubber_rcd'} side="primary" onClick={() => setSelectedId('snubber_rcd')} />
            <PcbCallout x={365} y={12} w={106} h={42} px={446} py={132} num={15} title="Startup R" sub="470kΩ → VCC" selected={selectedId === 'startup'} side="primary" onClick={() => setSelectedId('startup')} />
            <PcbCallout x={476} y={12} w={104} h={42} px={434} py={218} num={11} title="Condo VCC" sub="22µF+100n" selected={selectedId === 'vcc_decouple'} side="primary" onClick={() => setSelectedId('vcc_decouple')} />
            <PcbCallout x={585} y={12} w={152} h={42} px={604} py={122} num={9} title="Snubber Schottky" sub="10 Ω + 4,7 nF" selected={selectedId === 'snubber_sec'} side="secondary" onClick={() => setSelectedId('snubber_sec')} />
            <PcbCallout x={742} y={12} w={168} h={42} px={740} py={152} num={10} title="Filtre Low-ESR" sub="1000µ + self + 470µ" selected={selectedId === 'low_esr'} side="secondary" onClick={() => setSelectedId('low_esr')} />

            {/* BOTTOM ROW (8 cards across 920px) */}
            <PcbCallout x={10} y={388} w={92} h={42} px={88} py={260} num={1} title="NTC" sub="Appel 5 Ω" selected={selectedId === 'ntc'} side="primary" onClick={() => setSelectedId('ntc')} />
            <PcbCallout x={107} y={388} w={98} h={42} px={144} py={212} num={14} title="EMI / Y1" sub="Tore + Y1" selected={selectedId === 'emi_y'} side="isolation" onClick={() => setSelectedId('emi_y')} />
            <PcbCallout x={210} y={388} w={102} h={42} px={226} py={264} num={4} title="Bulk HT" sub="100µ 400V" selected={selectedId === 'bulk'} side="primary" onClick={() => setSelectedId('bulk')} />
            <PcbCallout x={317} y={388} w={98} h={42} px={270} py={258} num={3} title="Bleeder" sub="330kΩ ½W" selected={selectedId === 'bleeder'} side="primary" onClick={() => setSelectedId('bleeder')} />
            <PcbCallout x={420} y={388} w={98} h={42} px={332} py={292} num={6} title="Pull-Down" sub="10kΩ G↔S" selected={selectedId === 'pulldown'} side="primary" onClick={() => setSelectedId('pulldown')} />
            <PcbCallout x={523} y={388} w={106} h={42} px={345} py={328} num={7} title="Shunt R_CS" sub="0,33 Ω · 2W" selected={selectedId === 'shunt'} side="primary" onClick={() => setSelectedId('shunt')} />
            <PcbCallout x={634} y={388} w={100} h={42} px={384} py={284} num={5} title="Gate R_G" sub="22 Ω (en Ω)" selected={selectedId === 'gate'} side="primary" onClick={() => setSelectedId('gate')} />
            <PcbCallout x={739} y={388} w={171} h={42} px={628} py={300} num={12} title="Feedback régul." sub="RH/RL · TL431 · PC817" selected={selectedId === 'feedback'} side="isolation" onClick={() => setSelectedId('feedback')} />
          </svg>
        </div>

        {/* Category Filter + 12 Role Selector Cards */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#0078BF]/25 dark:border-sky-400/25 pt-4">
          {(['all', 'input', 'switch', 'snubber', 'regulation'] as const).map((cat) => {
            const active = categoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 text-xs font-bold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0078BF] text-white border-[#0078BF] dark:bg-sky-500 dark:text-slate-950'
                    : 'bg-white dark:bg-[#091524] text-[#005892] dark:text-sky-200 border-[#0078BF]/35 dark:border-sky-400/35 hover:border-[#0078BF]'
                }`}
              >
                {cat === 'all' ? tr(lang, `Tous (${SMPS_ROLES.length})`, `الكل (${SMPS_ROLES.length})`, `All (${SMPS_ROLES.length})`) : SMPS_CATEGORY_LABELS[cat][lang]}
              </button>
            );
          })}
        </div>

        <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
          {filteredRoles.map((r) => {
            const active = r.id === selectedId;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => setSelectedId(r.id)}
                className={`text-start p-2.5 border transition-colors cursor-pointer ${
                  active
                    ? 'border-[#00875A] bg-[#00875A]/10 dark:bg-emerald-500/15 dark:border-emerald-400'
                    : 'border-[#0078BF]/25 dark:border-sky-400/25 bg-white/80 dark:bg-[#091524] hover:border-[#0078BF]'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[10.5px] font-mono-num font-extrabold text-[#00875A] dark:text-emerald-400">
                    {String(r.num).padStart(2, '0')} · {r.ref}
                  </span>
                  <span className={`text-[9.5px] font-mono-num uppercase ${r.side === 'primary' ? 'text-amber-600 dark:text-amber-400' : r.side === 'isolation' ? 'text-sky-600 dark:text-sky-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
                    {r.side === 'primary' ? 'HT' : r.side === 'isolation' ? 'ISO' : 'BT'}
                  </span>
                </div>
                <div className="text-xs font-bold text-[#005892] dark:text-sky-100 mt-0.5 line-clamp-1">
                  {r.title[lang]}
                </div>
                <div className="text-[10.5px] font-mono-num text-slate-600 dark:text-slate-400 mt-0.5 truncate" dir="ltr">
                  {r.typicalValue}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Role Live Mini-Circuit Bench */}
      <div className="riso-card riso-shadow-blue p-4 md:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#0078BF]/25 dark:border-sky-400/25 pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-num font-bold">
              <span className="text-[#00875A] dark:text-emerald-400">{String(role.num).padStart(2, '0')} · {role.ref}</span>
              <span className="text-slate-400">·</span>
              <span className="text-[#0078BF] dark:text-sky-300">{SMPS_CATEGORY_LABELS[role.category][lang]}</span>
              <span className="text-slate-400">·</span>
              <span dir="ltr" className="text-amber-700 dark:text-amber-300">{role.typicalValue}</span>
            </div>
            <h3 className="text-xl md:text-2xl font-extrabold text-[#0078BF] dark:text-sky-100 mt-1">
              {role.title[lang]}
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-300 mt-1 max-w-3xl">
              {role.shortRole[lang]}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setFault((f) => !f)}
            className={`px-4 py-2 text-xs font-extrabold border flex items-center gap-2 cursor-pointer transition-colors shrink-0 ${
              fault
                ? 'bg-rose-600 text-white border-rose-700'
                : 'bg-white dark:bg-[#091524] text-rose-700 dark:text-rose-300 border-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40'
            }`}
          >
            <AlertTriangle className="w-4 h-4" />
            <span>
              {fault
                ? tr(lang, 'Rétablir le composant sain', 'إعادة العنصر السليم', 'Restore healthy part')
                : tr(lang, `Simuler le défaut : ${role.faultLabel.fr}`, `محاكاة العطل: ${role.faultLabel.ar}`, `Simulate fault: ${role.faultLabel.en}`)}
            </span>
          </button>
        </div>

        {role.imageCorrectionNote && (
          <div className="mt-4 p-3 border border-sky-400/60 bg-sky-50/90 dark:bg-sky-950/35 flex items-start gap-2.5 text-xs md:text-sm text-sky-900 dark:text-sky-200">
            <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#0078BF] dark:text-sky-400" />
            <span>{role.imageCorrectionNote[lang]}</span>
          </div>
        )}

        <div className="mt-5 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-5 items-start">
          {/* Left: Semi-Realistic Live Mini-Circuit + Sliders */}
          <div className="flex flex-col gap-4">
            <div dir="ltr" className="smps-sky-stage smps-sky-svg border border-[#0078BF]/40 p-1">
              <RoleMiniCircuitSvg role={role} a={sliderA} b={sliderB} fault={fault} phase={phase} lang={lang} />
            </div>

            {fault && (
              <div className="p-3 border border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200 text-xs md:text-sm flex items-start gap-2">
                <Zap className="w-4 h-4 shrink-0 mt-0.5 text-rose-600 dark:text-rose-400" />
                <span><strong>{role.faultLabel[lang]} :</strong> {role.faultEffect[lang]}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 border border-[#0078BF]/25 dark:border-sky-400/25 smps-sky-card dark:bg-[#091524]">
              <label className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-[#005892] dark:text-sky-200">{role.sliderA.label[lang]}</span>
                  <span className="font-mono-num text-[#00875A] dark:text-emerald-400" dir="ltr">
                    {sliderA} {role.sliderA.unit}
                  </span>
                </div>
                <input
                  type="range"
                  min={role.sliderA.min}
                  max={role.sliderA.max}
                  step={role.sliderA.step}
                  value={sliderA}
                  onChange={(e) => setSliderA(Number(e.target.value))}
                  className="accent-[#0078BF] w-full cursor-pointer"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-[#005892] dark:text-sky-200">{role.sliderB.label[lang]}</span>
                  <span className="font-mono-num text-[#00875A] dark:text-emerald-400" dir="ltr">
                    {sliderB} {role.sliderB.unit}
                  </span>
                </div>
                <input
                  type="range"
                  min={role.sliderB.min}
                  max={role.sliderB.max}
                  step={role.sliderB.step}
                  value={sliderB}
                  onChange={(e) => setSliderB(Number(e.target.value))}
                  className="accent-[#00875A] w-full cursor-pointer"
                />
              </label>
            </div>
          </div>

          {/* Right: Practical Bench Cheat Sheet */}
          <div className="flex flex-col gap-3">
            <div className="p-3.5 border border-[#0078BF]/30 dark:border-sky-400/30 smps-sky-card dark:bg-[#091524]">
              <div className="flex items-center justify-between gap-2 text-xs font-mono-num font-bold text-[#0078BF] dark:text-sky-300 mb-1.5">
                <span>{tr(lang, 'FORMULE CLÉ', 'القانون الأساسي', 'KEY FORMULA')}</span>
                <span dir="ltr" className="text-[#00875A] dark:text-emerald-400">{role.formula}</span>
              </div>
              <p className="text-xs md:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {role.liveExplanation[lang]}
              </p>
            </div>

            <div className="p-3.5 border border-[#00875A]/35 dark:border-emerald-400/30 bg-emerald-50/50 dark:bg-emerald-950/20 flex items-start gap-2.5">
              <Gauge className="w-4 h-4 text-[#00875A] dark:text-emerald-400 shrink-0 mt-0.5" />
              <div className="text-xs md:text-sm">
                <div className="font-extrabold text-[#00875A] dark:text-emerald-300">
                  {tr(lang, 'Comment tester au multimètre / ESR', 'طريقة الفحص بالملتيميتر / ESR', 'Multimeter / ESR Bench Test')}
                </div>
                <div className="text-slate-700 dark:text-slate-200 mt-0.5">{role.testTip[lang]}</div>
              </div>
            </div>

            <div className="p-3.5 border border-amber-400/60 bg-amber-50/60 dark:bg-amber-950/25 flex items-start gap-2.5">
              <Wrench className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              <div className="text-xs md:text-sm">
                <div className="font-extrabold text-amber-800 dark:text-amber-300">
                  {tr(lang, 'Symptôme classique en panne', 'العَرَض الكلاسيكي عند التلف', 'Classic Failure Symptom')}
                </div>
                <div className="text-slate-700 dark:text-slate-200 mt-0.5">{role.classicSymptom[lang]}</div>
              </div>
            </div>

            <div className="p-3.5 border border-rose-400/60 bg-rose-50/60 dark:bg-rose-950/25 flex items-start gap-2.5">
              <ShieldAlert className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
              <div className="text-xs md:text-sm">
                <div className="font-extrabold text-rose-800 dark:text-rose-300">
                  {tr(lang, 'Sécurité atelier', 'سلامة الورشة', 'Bench Safety')}
                </div>
                <div className="text-slate-700 dark:text-slate-200 mt-0.5">{role.safetyTip[lang]}</div>
              </div>
            </div>

            <div className="p-2.5 border border-[#0078BF]/20 dark:border-sky-400/20 bg-white/60 dark:bg-[#091524]/70 flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#0078BF] dark:text-sky-400 shrink-0" />
              <span><strong>{tr(lang, 'Repère visuel :', 'الشكل المادي:', 'Package:')}</strong> {role.packageInfo[lang]}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
