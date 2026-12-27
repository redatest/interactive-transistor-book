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
  ElectrolyticCap,
  FlybackTransformer,
  GlassFuse,
  MosfetTo220,
  NtcThermistor,
  OptocouplerDip4,
  PwmIcDip8,
  RealSmpsDefs,
  SmdResistor,
  To92Package,
  X2SafetyCap,
} from './smps/RealSmpsParts';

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

// Dedicated semi-realistic live animated mini-circuit SVG for each of the 12 SMPS roles.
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
        <line x1="20" y1="64" x2="314" y2="64" stroke="#f59e0b" strokeWidth="2.6" strokeDasharray="8 6" strokeDashoffset={dashOffset} />
        <text x="18" y="44" fill="#fde68a" fontSize="10.5" fontWeight="800">230 V~</text>
        <GlassFuse x={74} y={64} w={46} h={15} prefix="m-ntc" />
        <text x="74" y="92" textAnchor="middle" fill="#cbd5e1" fontSize="8.5" fontWeight="700">Fusible</text>
        <NtcThermistor x={156} y={64} r={19} label={fault ? '0Ω' : 'NTC'} hot={b > 65} fault={fault} prefix="m-ntc" />
        <text x="156" y="102" textAnchor="middle" fill={fault ? '#fca5a5' : '#fde047'} fontSize="8.5" fontWeight="700">
          {fmt(rNow, 2)} Ω · {b}°C
        </text>
        {/* Bridge mini diamond */}
        <polygon points="236,42 258,64 236,86 214,64" fill="#172554" stroke="#60a5fa" strokeWidth="1.8" />
        <text x="236" y="67" textAnchor="middle" fill="#dbeafe" fontSize="7.5" fontWeight="800">PONT</text>
        <ElectrolyticCap x={320} y={66} w={38} h={58} variant="bulk" label="100µF" sub="400V" prefix="m-ntc" />
        <line x1="312" y1="98" x2="328" y2="98" stroke="#64748b" strokeWidth="2" />
        {/* Surge scope */}
        <rect x="20" y="124" width="340" height="84" rx="4" fill="#060f1a" stroke="#1e293b" />
        <line x1="28" y1="162" x2="352" y2="162" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4 4" opacity="0.6" />
        <text x="350" y="139" textAnchor="end" fill={fault ? '#f87171' : '#34d399'} fontSize="10.5" fontWeight="800">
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
        <line x1="28" y1="38" x2="352" y2="38" stroke="#f59e0b" strokeWidth="2.8" strokeDasharray="10 6" strokeDashoffset={dashOffset} />
        <line x1="28" y1="98" x2="352" y2="98" stroke="#60a5fa" strokeWidth="2.8" />
        <text x="26" y="30" fill="#fbbf24" fontSize="9.5" fontWeight="800">Phase L (230 V~)</text>
        <text x="26" y="112" fill="#93c5fd" fontSize="9.5" fontWeight="800">Neutre N</text>
        <line x1="176" y1="38" x2="176" y2="54" stroke="#cbd5e1" strokeWidth="2.4" />
        <line x1="176" y1="84" x2="176" y2="98" stroke="#cbd5e1" strokeWidth="2.4" />
        <X2SafetyCap x={176} y={68} w={62} h={30} label={`X2 ${fmt(a, 2)}µF`} fault={fault} prefix="m-x2" />
        <text x="222" y="64" fill="#fde047" fontSize="9.2" fontWeight="800">50 Hz → {fmt(xc50 / 1000, 1)} kΩ</text>
        <text x="222" y="79" fill="#6ee7b7" fontSize="8.8" fontWeight="700">{b} kHz → {fmt(xcHf, 1)} Ω</text>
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
        <text x="16" y="32" fill="#fbbf24" fontSize="10" fontWeight="800">+325V</text>
        <text x="16" y="110" fill="#cbd5e1" fontSize="9.5" fontWeight="700">GND</text>
        <ElectrolyticCap x={122} y={66} w={46} h={64} variant="bulk" label={`${b}µF`} sub="400V" prefix="m-bld" />
        <AxialResistor x={236} y={67} w={52} h={16} vertical prefix="m-bld" fault={fault} />
        <text x="272" y="60" fill={fault ? '#fca5a5' : '#fde047'} fontSize="9.5" fontWeight="800">
          {fault ? 'COUPÉE !' : `R ${a} kΩ`}
        </text>
        <text x="272" y="75" fill="#94a3b8" fontSize="8.2">½ W (résistance !)</text>
        <text x="272" y="88" fill="#6ee7b7" fontSize="8">P = {fault ? '0' : fmt((325 * 325) / (a * 1000), 2)} W</text>
        <rect x="20" y="124" width="340" height="84" rx="4" fill="#060f1a" stroke="#1e293b" />
        <line x1="28" y1="189" x2="352" y2="189" stroke="#10b981" strokeWidth="1" strokeDasharray="4 4" opacity="0.6" />
        <text x="30" y="185" fill="#34d399" fontSize="8">zone sûre &lt; 15 V</text>
        <path d={wavePath(pts)} fill="none" stroke={fault ? '#ef4444' : '#38bdf8'} strokeWidth="2.6" />
        <circle cx={28 + (dotT / maxSec) * 324} cy={198 - (dotV / 350) * 62} r="5" fill={dotV > 50 ? '#ef4444' : '#10b981'} stroke="#fff" strokeWidth="1" />
        <text x="350" y="139" textAnchor="end" fill={fault ? '#f87171' : '#38bdf8'} fontSize="9.8" fontWeight="800">
          {fault ? tr(lang, '⚠ 325 V piégés !', '⚠ 325V محبوسة!', '⚠ 325 V trapped!') : `τ = ${fmt(tau, 0)}s · sûr ≈ ${fmt(tSafe, 0)}s`}
        </text>
        <text x="28" y="218" fill="#94a3b8" fontSize="8.8">Décharge après débranchement : 0 → {fmt(maxSec, 0)} s</text>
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
        <polygon points="56,42 80,66 56,90 32,66" fill="#172554" stroke="#60a5fa" strokeWidth="1.8" />
        <text x="56" y="69" textAnchor="middle" fill="#dbeafe" fontSize="7.5" fontWeight="800">BD1</text>
        <line x1="80" y1="66" x2="246" y2="66" stroke="#f59e0b" strokeWidth="2.8" strokeDasharray="8 6" strokeDashoffset={dashOffset} />
        <ElectrolyticCap x={158} y={66} w={50} h={72} variant="bulk" label={`${fmt(cEff, 0)}µF`} sub="400V" bulged={fault} prefix="m-blk" />
        <FlybackTransformer x={294} y={66} w={56} h={68} prefix="m-blk" />
        <text x="348" y="68" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontWeight="800">{b} W</text>
        <rect x="20" y="124" width="340" height="84" rx="4" fill="#060f1a" stroke="#1e293b" />
        <path d={wavePath(pts)} fill="none" stroke={ripple > 55 || fault ? '#f87171' : '#fbbf24'} strokeWidth="2.5" />
        <text x="350" y="139" textAnchor="end" fill={ripple > 55 || fault ? '#f87171' : '#fbbf24'} fontSize="9.8" fontWeight="800">
          ΔV ≈ {fmt(ripple, 0)} Vpp · min ≈ {fmt(Math.max(110, 325 - ripple), 0)} V
        </text>
        <text x="28" y="218" fill="#94a3b8" fontSize="8.8">{fault ? 'Condensateur gonflé / sec : ondulation énorme !' : 'Ondulation 100 Hz sur le rail continu 325 V'}</text>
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
        <PwmIcDip8 x={64} y={66} prefix="m-rg" />
        <line x1="90" y1="66" x2="262" y2="66" stroke={strokeMain} strokeWidth="2.8" strokeDasharray="7 5" strokeDashoffset={dashOffset} />
        <AxialResistor x={170} y={66} w={50} h={16} bands={['#ef4444', '#ef4444', '#0f172a', '#d4af37']} prefix="m-rg" fault={fault} />
        <text x="170" y="46" textAnchor="middle" fill={fault ? '#fca5a5' : '#fde047'} fontSize="9.5" fontWeight="800">
          {fault ? 'RG COUPÉE !' : `Résistance Gate : ${a} Ω`}
        </text>
        <text x="170" y="92" textAnchor="middle" fill="#cbd5e1" fontSize="8">I_G(pk) = {fmt(iPeak, 2)} A · {b} kHz</text>
        <MosfetTo220 x={294} y={66} scale={0.95} hot={!fault && a > 65} prefix="m-rg" />
        <rect x="20" y="124" width="340" height="84" rx="4" fill="#060f1a" stroke="#1e293b" />
        <path d={wavePath(pts)} fill="none" stroke={fault ? '#ef4444' : ringAmp > 1.8 ? '#fbbf24' : '#34d399'} strokeWidth="2.4" />
        <text x="350" y="139" textAnchor="end" fill={fault ? '#f87171' : '#34d399'} fontSize="9.5" fontWeight="800">
          {fault ? 'V_GS = 0 V (mort)' : a < 10 ? 'Rebonds / EMI !' : a > 65 ? 'Front lent (chauffe)' : 'Amorti idéal'}
        </text>
        <text x="28" y="218" fill="#94a3b8" fontSize="8.8">Signal de grille V_GS(t) — mesuré en OHMS (jamais en nF !)</text>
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
        <text x="24" y="54" fill="#94a3b8" fontSize="10" fontWeight="800">PWM ÉTEINT</text>
        <line x1="94" y1="62" x2="254" y2="62" stroke="#38bdf8" strokeWidth="2.2" strokeDasharray="5 4" />
        <line x1="168" y1="62" x2="168" y2="104" stroke={fault ? '#ef4444' : '#cbd5e1'} strokeWidth="2.2" />
        <SmdResistor x={168} y={82} w={30} h={14} code={fault ? '' : '103'} fault={fault} />
        <line x1="152" y1="104" x2="184" y2="104" stroke="#94a3b8" strokeWidth="2.4" />
        <text x="192" y="86" fill={fault ? '#fca5a5' : '#fde047'} fontSize="8.8" fontWeight="800">
          {fault ? 'ABSENTE !' : `${a} kΩ (G↔S)`}
        </text>
        <MosfetTo220 x={294} y={64} scale={0.95} hot={triggered} label={triggered ? 'ON!' : 'OFF'} prefix="m-rgs" />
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
        <MosfetTo220 x={78} y={62} scale={0.92} prefix="m-rcs" />
        <line x1="92" y1="78" x2="150" y2="78" stroke="#34d399" strokeWidth="2.8" strokeDasharray="6 5" strokeDashoffset={dashOffset} />
        <AxialResistor x={208} y={78} w={62} h={20} green bands={['#f97316', '#f97316', '#94a3b8', '#d4af37']} prefix="m-rcs" fault={fault} />
        <text x="208" y="54" textAnchor="middle" fill={fault ? '#fca5a5' : '#6ee7b7'} fontSize="9.5" fontWeight="800">
          Shunt {fmt(rcs, 2)} Ω · 2 W
        </text>
        <line x1="252" y1="78" x2="322" y2="78" stroke="#94a3b8" strokeWidth="2.6" />
        <text x="330" y="82" fill="#cbd5e1" fontSize="9.5" fontWeight="800">GND</text>
        <text x="208" y="108" textAnchor="middle" fill="#fde047" fontSize="8.8" fontWeight="700">
          → vers PWM (CS) : {fmt(vCs, 2)} V · I_D = {fmt(b, 1)} A
        </text>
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
      return [28 + t * 324, 198 - (Math.min(1000, v) / 1020) * 62];
    });
    return (
      <svg viewBox="0 0 380 226" className="w-full h-auto">
        <RealSmpsDefs prefix="m-rcd" />
        <rect x="4" y="4" width="372" height="218" rx="6" fill="#0b1d15" stroke={safe ? '#0078BF' : '#ef4444'} strokeWidth="1.6" />
        {/* Primary top rail + 3 visible real parts: R + C + D */}
        <line x1="36" y1="26" x2="294" y2="26" stroke="#f59e0b" strokeWidth="2.4" />
        <text x="16" y="30" fill="#fbbf24" fontSize="8.8" fontWeight="800">+325V</text>
        {/* Resistor 47k 2W */}
        <AxialResistor x={102} y={48} w={48} h={16} bands={['#eab308', '#a855f7', '#f97316', '#d4af37']} prefix="m-rcd" fault={fault} />
        <text x="102" y="38" textAnchor="middle" fill="#fde68a" fontSize="7.6" fontWeight="800">R 47 kΩ (2W)</text>
        {/* Blue 1kV ceramic disc */}
        <CeramicDisc x={182} y={50} r={16} color="blue" label={`${fmt(a, 1)}n`} prefix="m-rcd" fault={fault} />
        <text x="182" y="30" textAnchor="middle" fill="#7dd3fc" fontSize="7.6" fontWeight="800">Condo 1 kV</text>
        {/* Fast Diode UF4007 */}
        <AxialDiode x={144} y={90} w={46} h={14} label="UF4007" prefix="m-rcd" fault={fault} />
        <text x="144" y="112" textAnchor="middle" fill="#e2e8f0" fontSize="7.8" fontWeight="800">Diode rapide (bague −)</text>
        {/* Wire triangle */}
        <line x1="70" y1="48" x2="70" y2="90" stroke={fault ? '#ef4444' : '#cbd5e1'} strokeWidth="2" />
        <line x1="70" y1="90" x2="112" y2="90" stroke={fault ? '#ef4444' : '#cbd5e1'} strokeWidth="2" />
        <line x1="176" y1="90" x2="216" y2="90" stroke={fault ? '#ef4444' : '#cbd5e1'} strokeWidth="2" />
        <line x1="216" y1="48" x2="216" y2="90" stroke={fault ? '#ef4444' : '#cbd5e1'} strokeWidth="2" />
        <line x1="216" y1="90" x2="270" y2="90" stroke="#fbbf24" strokeWidth="2.2" strokeDasharray="6 4" strokeDashoffset={dashOffset} />
        {/* Yellow transformer */}
        <FlybackTransformer x={310} y={66} w={62} h={76} prefix="m-rcd" />
        <text x="310" y="114" textAnchor="middle" fill="#cbd5e1" fontSize="7.6">fuite {b} µH</text>
        {/* Vds waveform */}
        <rect x="20" y="124" width="340" height="84" rx="4" fill="#060f1a" stroke="#1e293b" />
        <line x1="28" y1="158" x2="352" y2="158" stroke="#ef4444" strokeWidth="1.2" strokeDasharray="4 4" />
        <text x="350" y="154" textAnchor="end" fill="#f87171" fontSize="8.2">limite MOSFET = 650 V</text>
        <path d={wavePath(pts)} fill="none" stroke={safe ? '#34d399' : '#ef4444'} strokeWidth="2.4" />
        <text x="30" y="139" fill={safe ? '#34d399' : '#f87171'} fontSize="10" fontWeight="800">
          Pic V_DS ≈ {fmt(spikeV, 0)} V
        </text>
        <text x="28" y="218" fill="#94a3b8" fontSize="8.8">{safe ? 'Les 3 éléments absorbent le pic de surtension !' : '⚠ Snubber coupé : le MOSFET va claquer !'}</text>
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
        <line x1="36" y1="86" x2="344" y2="86" stroke="#34d399" strokeWidth="2.8" strokeDasharray="8 6" strokeDashoffset={dashOffset} />
        {/* Real Schottky diode */}
        <AxialDiode x={190} y={86} w={62} h={18} label="SCHOTTKY" prefix="m-ssec" />
        {/* Parallel RC snubber above it */}
        <path d="M 118 86 L 118 42 L 262 42 L 262 86" fill="none" stroke={fault ? '#ef4444' : '#fde047'} strokeWidth="2.2" strokeDasharray={fault ? '5 3' : 'none'} />
        <AxialResistor x={156} y={42} w={42} h={14} bands={['#78350f', '#0f172a', '#0f172a', '#d4af37']} prefix="m-ssec" fault={fault} />
        <CeramicDisc x={226} y={42} r={14} color="tan" label={`${fmt(b, 1)}n`} prefix="m-ssec" fault={fault} />
        <text x="156" y="25" textAnchor="middle" fill="#fde68a" fontSize="8" fontWeight="800">R {a} Ω</text>
        <text x="226" y="22" textAnchor="middle" fill="#fcd34d" fontSize="8" fontWeight="800">Condo</text>
        <rect x="20" y="124" width="340" height="84" rx="4" fill="#060f1a" stroke="#1e293b" />
        <path d={wavePath(pts)} fill="none" stroke={fault ? '#f87171' : '#34d399'} strokeWidth="2.4" />
        <text x="350" y="139" textAnchor="end" fill={fault ? '#f87171' : '#34d399'} fontSize="9.6" fontWeight="800">
          {fault ? 'Ringing ~15 MHz !' : 'Rebond amorti'}
        </text>
        <text x="28" y="218" fill="#94a3b8" fontSize="8.8">Résistance + condo en parallèle de la diode Schottky</text>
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
        <line x1="28" y1="48" x2="352" y2="48" stroke="#34d399" strokeWidth="2.8" strokeDasharray="8 6" strokeDashoffset={dashOffset} />
        <text x="24" y="38" fill="#6ee7b7" fontSize="10" fontWeight="800">+12 V DC</text>
        <text x="348" y="38" textAnchor="end" fill="#cbd5e1" fontSize="9" fontWeight="700">Charge {fmt(b, 1)} A</text>
        <ElectrolyticCap x={118} y={76} w={42} h={58} variant="lowesr" label="1000" sub="Low-ESR" bulged={rippleMv > 250} prefix="m-esr" />
        {/* Ferrite choke coil */}
        <path d="M 164 48 Q 176 28 188 48 Q 200 28 212 48 Q 224 28 236 48" fill="none" stroke="#a78bfa" strokeWidth="4" />
        <text x="200" y="68" textAnchor="middle" fill="#ddd6fe" fontSize="8" fontWeight="700">Self π</text>
        <ElectrolyticCap x={274} y={76} w={36} h={50} variant="lowesr" label="470µF" sub="16V" bulged={rippleMv > 320} prefix="m-esr" />
        <text x="118" y="117" textAnchor="middle" fill={rippleMv > 250 ? '#fca5a5' : '#fde047'} fontSize="8.2" fontWeight="800">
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
        <PwmIcDip8 x={90} y={66} prefix="m-vcc" />
        <text x="90" y="106" textAnchor="middle" fill="#93c5fd" fontSize="8.2" fontWeight="700">I_CC = {b} mA</text>
        <line x1="116" y1="62" x2="294" y2="62" stroke={hiccup ? '#ef4444' : '#34d399'} strokeWidth="2.6" />
        <ElectrolyticCap x={218} y={68} w={36} h={52} variant="vcc" label={`${fmt(cUf, 0)}µF`} sub="25V" bulged={hiccup} prefix="m-vcc" />
        <CeramicDisc x={294} y={68} r={14} color="tan" label="100n" prefix="m-vcc" />
        <text x="294" y="102" textAnchor="middle" fill="#fde68a" fontSize="7.8" fontWeight="700">céramique</text>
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

  // Feedback: RH/RL + TL431 + PC817
  const vOut = fault ? 24.8 : 2.5 * (1 + a / b);
  const ovp = fault || vOut > 19;
  return (
    <svg viewBox="0 0 380 226" className="w-full h-auto">
      <RealSmpsDefs prefix="m-fb" />
      <rect x="4" y="4" width="372" height="218" rx="6" fill="#0b1d15" stroke={ovp ? '#ef4444' : '#0078BF'} strokeWidth="1.6" />
      <line x1="24" y1="32" x2="356" y2="32" stroke={ovp ? '#ef4444' : '#34d399'} strokeWidth="2.8" />
      <text x="24" y="23" fill={ovp ? '#fca5a5' : '#6ee7b7'} fontSize="11" fontWeight="800">
        V_out = {fmt(vOut, 2)} V {fault ? '⚠ SURTENSION !' : ''}
      </text>
      {/* Isolation slot */}
      <rect x="272" y="40" width="8" height="148" rx="2" fill="#041910" stroke="#7dd3fc" strokeWidth="1" strokeDasharray="4 3" />
      <text x="276" y="198" textAnchor="middle" fill="#7dd3fc" fontSize="7.2" fontWeight="700">ISO 4kV</text>
      {/* Divider resistors */}
      <AxialResistor x={78} y={66} w={36} h={13} vertical bands={['#38bdf8', '#0f172a', '#ef4444', '#78350f']} prefix="m-fb" />
      <text x="100" y="69" fill="#e0f2fe" fontSize="8.2" fontWeight="700">R_H {fmt(a, 0)}k</text>
      <AxialResistor x={78} y={136} w={36} h={13} vertical bands={['#22c55e', '#0f172a', '#f97316', '#78350f']} prefix="m-fb" />
      <text x="100" y="139" fill="#e0f2fe" fontSize="8.2" fontWeight="700">R_L {fmt(b, 1)}k</text>
      <line x1="78" y1="100" x2="178" y2="100" stroke="#fde047" strokeWidth="2.2" />
      <text x="128" y="94" textAnchor="middle" fill="#fde047" fontSize="8.5" fontWeight="800">2,50 V</text>
      {/* Real TL431 */}
      <To92Package x={194} y={98} label="TL431" prefix="m-fb" />
      <text x="194" y="130" textAnchor="middle" fill="#6ee7b7" fontSize="8" fontWeight="700">référence</text>
      {/* Real white PC817 crossing slot */}
      <line x1="208" y1="98" x2="256" y2="98" stroke="#34d399" strokeWidth="2.2" />
      <OptocouplerDip4 x={276} y={98} fault={fault} prefix="m-fb" />
      <line x1="300" y1="98" x2="356" y2="98" stroke="#fbbf24" strokeWidth="2.6" strokeDasharray="6 4" strokeDashoffset={dashOffset} />
      <text x="330" y="88" textAnchor="middle" fill="#fde68a" fontSize="7.8" fontWeight="700">vers PWM</text>
      <text x="24" y="216" fill="#94a3b8" fontSize="8.8">V_out = 2,5 × (1 + R_H / R_L) = {fmt(vOut, 2)} V</text>
    </svg>
  );
};

export const SmpsRoleLiveCircuit: React.FC<SmpsRoleLiveCircuitProps> = ({ lang, initialRoleId = 'snubber_rcd' }) => {
  const [selectedId, setSelectedId] = useState<SmpsRoleId>(initialRoleId);
  const [categoryFilter, setCategoryFilter] = useState<'all' | SmpsRoleCategory>('all');
  const [fault, setFault] = useState(false);
  const [phase, setPhase] = useState(0);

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

  const dash = -(phase * 40) % 200;
  const selGlow = (id: SmpsRoleId) => (selectedId === id ? 'url(#board-glow-sel)' : undefined);

  return (
    <div className="flex flex-col gap-6">
      {/* Semi-Realistic Illustrated SMPS PCB Poster */}
      <div className="riso-card riso-shadow-green p-4 md:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div>
            <div className="text-[11px] font-mono-num font-bold uppercase tracking-wider text-[#00875A] dark:text-emerald-400">
              {tr(lang, 'PLANCHE SEMI-RÉALISTE · ALIMENTATION FLYBACK 230 VAC → 12 VDC', 'لوحة شبه واقعية · مزود Flyback 230VAC → 12VDC', 'SEMI-REALISTIC BOARD · FLYBACK 230 VAC → 12 VDC')}
            </div>
            <h3 className="text-lg font-extrabold text-[#0078BF] dark:text-sky-100">
              {tr(lang, 'Cliquez sur un composant ou son étiquette pour ouvrir son montage vivant', 'انقر على أي عنصر أو تسميته لفتح دارته الحية', 'Click any realistic part or callout to open its live mini-circuit')}
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono-num font-bold">
            <span className="text-amber-700 dark:text-amber-300">{tr(lang, '■ Primaire HT (325 V)', '■ ابتدائي 325V', '■ Primary HV (325 V)')}</span>
            <span className="text-sky-700 dark:text-sky-300">{tr(lang, '■ Fente d’isolement 4 kV', '■ عزل 4 kV', '■ 4 kV Barrier')}</span>
            <span className="text-emerald-700 dark:text-emerald-300">{tr(lang, '■ Secondaire BT (12 V)', '■ ثانوي 12V', '■ Secondary LV (12 V)')}</span>
          </div>
        </div>

        <div className="overflow-x-auto pb-1" dir="ltr">
          <svg viewBox="0 0 880 416" className="w-full min-w-[740px] h-auto rounded-[4px]">
            <RealSmpsDefs prefix="board" />

            {/* Soft parchment-slate backdrop for callouts */}
            <rect x="0" y="0" width="880" height="416" rx="6" fill="#0f252e" />

            {/* Actual green PCB slab */}
            <rect x="34" y="70" width="812" height="278" rx="8" fill="url(#board-pcb)" stroke="#052e16" strokeWidth="3.5" />
            {/* 4 Corner Mounting Holes */}
            {[[52, 88], [828, 88], [52, 330], [828, 330]].map(([hx, hy]) => (
              <g key={`${hx}-${hy}`}>
                <circle cx={hx} cy={hy} r="10" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
                <circle cx={hx} cy={hy} r="5.5" fill="#0f252e" stroke="#64748b" strokeWidth="1" />
              </g>
            ))}

            {/* Zone dashed silkscreen outlines */}
            <rect x="44" y="78" width="434" height="262" rx="4" fill="none" stroke="#fbbf24" strokeWidth="1.3" strokeDasharray="6 4" opacity="0.7" />
            <rect x="504" y="78" width="332" height="262" rx="4" fill="none" stroke="#6ee7b7" strokeWidth="1.3" strokeDasharray="6 4" opacity="0.7" />

            {/* Milled Isolation Slot */}
            <rect x="484" y="84" width="14" height="250" rx="4" fill="#061910" stroke="#7dd3fc" strokeWidth="1.2" strokeDasharray="5 3" />
            <text x="491" y="328" textAnchor="middle" fill="#7dd3fc" fontSize="8" fontWeight="800" transform="rotate(-90 491 328)">
              ISOLEMENT 4 kV
            </text>

            {/* Zone labels printed on silkscreen */}
            <text x="72" y="96" fill="#fde68a" fontSize="10" fontWeight="800">PRIMAIRE HT · 325 V DC</text>
            <text x="518" y="96" fill="#6ee7b7" fontSize="10" fontWeight="800">SECONDAIRE BT · 12 V DC</text>

            {/* Realistic PCB Copper Traces (glowing animated flow) */}
            <path d="M 38 148 L 116 148 L 154 148 L 182 148 L 246 148 L 448 148" fill="none" stroke="#86efac" strokeWidth="3.2" opacity="0.4" />
            <path d="M 38 228 L 88 228 L 138 228 L 160 198" fill="none" stroke="#fbbf24" strokeWidth="3" strokeDasharray="8 6" strokeDashoffset={dash} />
            <path d="M 192 174 L 222 174 L 222 252 L 320 252" fill="none" stroke="#34d399" strokeWidth="2.8" strokeDasharray="8 6" strokeDashoffset={dash} />
            <path d="M 526 190 L 580 154 L 680 154 L 832 154" fill="none" stroke="#34d399" strokeWidth="3.4" strokeDasharray="8 6" strokeDashoffset={dash} />
            <path d="M 730 154 L 730 246 L 520 246" fill="none" stroke="#7dd3fc" strokeWidth="2.2" strokeDasharray="6 5" strokeDashoffset={dash} />

            {/* AC Input terminals */}
            <text x="20" y="144" fill="#fde68a" fontSize="9.5" fontWeight="800" textAnchor="middle">AC</text>
            <text x="20" y="156" fill="#fbbf24" fontSize="8" fontWeight="700" textAnchor="middle">L</text>
            <text x="20" y="232" fill="#93c5fd" fontSize="8.5" fontWeight="800" textAnchor="middle">N</text>

            {/* Glass Fuse (context) */}
            <GlassFuse x={94} y={148} w={50} h={15} prefix="board" />
            <text x="94" y="135" textAnchor="middle" fill="#cbd5e1" fontSize="7.5" fontWeight="700">FUSIBLE</text>

            {/* Bridge Rectifier Diamond (context) */}
            <g transform="translate(152, 186)" filter="url(#board-shadow)">
              <polygon points="0,-24 24,0 0,24 -24,0" fill="#1e293b" stroke="#64748b" strokeWidth="1.4" />
              <text x="0" y="3" textAnchor="middle" fill="#e2e8f0" fontSize="7.2" fontWeight="800">PONT</text>
            </g>

            {/* === 1. NTC THERMISTOR === */}
            <g onClick={() => setSelectedId('ntc')} className="cursor-pointer" filter={selGlow('ntc')}>
              <NtcThermistor x={92} y={228} r={18} label="NTC" prefix="board" />
            </g>

            {/* === 2. X2 EMI SAFETY CAP === */}
            <g onClick={() => setSelectedId('x2')} className="cursor-pointer" filter={selGlow('x2')}>
              <X2SafetyCap x={176} y={122} w={50} h={24} label="X2 0.47µF" prefix="board" />
            </g>

            {/* === 4. BULK 400V ELECTROLYTIC CAN === */}
            <g onClick={() => setSelectedId('bulk')} className="cursor-pointer" filter={selGlow('bulk')}>
              <ElectrolyticCap x={218} y={248} w={50} h={76} variant="bulk" label="100µF" sub="400V" prefix="board" />
            </g>

            {/* === 3. BLEEDER DISCHARGE RESISTOR (real striped resistor!) === */}
            <g onClick={() => setSelectedId('bleeder')} className="cursor-pointer" filter={selGlow('bleeder')}>
              <AxialResistor x={264} y={256} w={46} h={14} vertical bands={['#f97316', '#f97316', '#eab308', '#d4af37']} prefix="board" />
            </g>

            {/* === 8. PRIMARY SNUBBER (3 REAL PHYSICAL PARTS: R 2W + Blue 1kV C + UF4007 Diode!) === */}
            <g onClick={() => setSelectedId('snubber_rcd')} className="cursor-pointer" filter={selGlow('snubber_rcd')}>
              <rect x="292" y="106" width="144" height="58" rx="4" fill="rgba(255,255,255,0.06)" stroke={selectedId === 'snubber_rcd' ? '#fde047' : '#93c5fd'} strokeWidth={selectedId === 'snubber_rcd' ? 2 : 1} strokeDasharray="3 2" />
              <line x1="302" y1="124" x2="424" y2="124" stroke="#cbd5e1" strokeWidth="1.6" />
              <line x1="302" y1="124" x2="302" y2="148" stroke="#cbd5e1" strokeWidth="1.6" />
              <line x1="424" y1="124" x2="424" y2="148" stroke="#cbd5e1" strokeWidth="1.6" />
              {/* 2W Resistor */}
              <AxialResistor x={338} y={124} w={40} h={13} bands={['#eab308', '#a855f7', '#f97316', '#d4af37']} prefix="board" />
              {/* Blue 1kV Ceramic Disc */}
              <CeramicDisc x={402} y={124} r={12.5} color="blue" label="1nF" prefix="board" />
              {/* Fast UF4007 Diode */}
              <AxialDiode x={364} y={148} w={42} h={12} label="UF4007" prefix="board" />
            </g>

            {/* === MOSFET TO-220 (center primary) === */}
            <MosfetTo220 x={346} y={222} scale={1.08} label="MOSFET" prefix="board" />

            {/* === 5. GATE RESISTOR (right at pin G!) === */}
            <g onClick={() => setSelectedId('gate')} className="cursor-pointer" filter={selGlow('gate')}>
              <AxialResistor x={306} y={266} w={30} h={11} bands={['#ef4444', '#ef4444', '#0f172a', '#d4af37']} prefix="board" />
            </g>

            {/* === 6. PULL-DOWN G-S RESISTOR (SMD 103 between G and S) === */}
            <g onClick={() => setSelectedId('pulldown')} className="cursor-pointer" filter={selGlow('pulldown')}>
              <SmdResistor x={338} y={292} w={28} h={12} code="103" />
            </g>

            {/* === 7. SHUNT / CURRENT SENSE RESISTOR (green 2W power resistor at pin S!) === */}
            <g onClick={() => setSelectedId('shunt')} className="cursor-pointer" filter={selGlow('shunt')}>
              <AxialResistor x={378} y={292} w={44} h={15} green bands={['#f97316', '#f97316', '#94a3b8', '#d4af37']} prefix="board" />
            </g>

            {/* === PWM CONTROLLER IC (primary side) === */}
            <PwmIcDip8 x={442} y={292} prefix="board" />

            {/* === 11. VCC DECOUPLING CAPS (primary side, right next to PWM IC!) === */}
            <g onClick={() => setSelectedId('vcc_decouple')} className="cursor-pointer" filter={selGlow('vcc_decouple')}>
              <ElectrolyticCap x={430} y={222} w={28} h={42} variant="vcc" label="22µ" sub="25V" prefix="board" />
              <CeramicDisc x={462} y={230} r={10} color="tan" label="100n" prefix="board" />
            </g>

            {/* === YELLOW FLYBACK TRANSFORMER (straddling isolation slot!) === */}
            <FlybackTransformer x={491} y={176} w={70} h={88} prefix="board" />

            {/* === 9. SECONDARY SCHOTTKY DIODE + RC SNUBBER === */}
            <g filter="url(#board-shadow)">
              <AxialDiode x={592} y={154} w={48} h={15} label="SCHOT." prefix="board" />
            </g>
            <g onClick={() => setSelectedId('snubber_sec')} className="cursor-pointer" filter={selGlow('snubber_sec')}>
              <path d="M 556 154 L 556 126 L 628 126 L 628 154" fill="none" stroke={selectedId === 'snubber_sec' ? '#fde047' : '#cbd5e1'} strokeWidth="1.6" />
              <AxialResistor x={578} y={126} w={28} h={10} bands={['#78350f', '#0f172a', '#0f172a', '#d4af37']} prefix="board" />
              <CeramicDisc x={614} y={126} r={10} color="tan" label="4.7n" prefix="board" />
            </g>

            {/* === 10. LOW-ESR OUTPUT FILTER CAPS + PI CHOKE === */}
            <g onClick={() => setSelectedId('low_esr')} className="cursor-pointer" filter={selGlow('low_esr')}>
              <ElectrolyticCap x={686} y={174} w={36} h={58} variant="lowesr" label="1000" sub="Low-ESR" prefix="board" />
              <path d="M 712 154 Q 722 136 732 154 Q 742 136 752 154" fill="none" stroke="#a78bfa" strokeWidth="3.5" />
              <ElectrolyticCap x={776} y={176} w={32} h={52} variant="lowesr" label="470µ" sub="16V" prefix="board" />
            </g>

            {/* DC output pads */}
            <text x="838" y="148" fill="#6ee7b7" fontSize="10" fontWeight="900" textAnchor="end">+12V</text>
            <text x="838" y="169" fill="#94a3b8" fontSize="8.5" fontWeight="700" textAnchor="end">GND</text>

            {/* === 12. FEEDBACK: PRECISION DIVIDERS + TL431 + PC817 OPTOCOUPLER === */}
            <g onClick={() => setSelectedId('feedback')} className="cursor-pointer" filter={selGlow('feedback')}>
              {/* White PC817 spanning the isolation barrier! */}
              <OptocouplerDip4 x={491} y={266} prefix="board" />
              {/* TL431 TO-92 on secondary */}
              <To92Package x={582} y={268} label="TL431" prefix="board" />
              {/* Precision 1% resistors RH / RL */}
              <AxialResistor x={652} y={258} w={32} h={11} bands={['#38bdf8', '#0f172a', '#ef4444', '#78350f']} prefix="board" />
              <AxialResistor x={652} y={282} w={32} h={11} bands={['#22c55e', '#0f172a', '#f97316', '#78350f']} prefix="board" />
            </g>

            {/* === CLEAR HUMAN-READABLE CALLOUTS (TOP ROW) === */}
            <PcbCallout x={16} y={12} w={162} h={42} px={176} py={110} num={2} title="Condo X2 (anti-parasite)" sub="Boîtier jaune · 0,47 µF 275VAC" selected={selectedId === 'x2'} side="primary" onClick={() => setSelectedId('x2')} />
            <PcbCallout x={210} y={12} w={218} h={42} px={354} py={106} num={8} title="Snubber primaire (R + C + D)" sub="Résistance 2W + Condo 1kV + UF4007" selected={selectedId === 'snubber_rcd'} side="primary" onClick={() => setSelectedId('snubber_rcd')} />
            <PcbCallout x={456} y={12} w={194} h={42} px={592} py={116} num={9} title="Snubber Schottky (R + C)" sub="10 Ω + condo 4,7 nF / 50–100 V" selected={selectedId === 'snubber_sec'} side="secondary" onClick={() => setSelectedId('snubber_sec')} />
            <PcbCallout x={670} y={12} w={194} h={42} px={732} py={148} num={10} title="Filtre sortie Low-ESR" sub="1000 µF + self + 470 µF (105°C)" selected={selectedId === 'low_esr'} side="secondary" onClick={() => setSelectedId('low_esr')} />

            {/* === CLEAR HUMAN-READABLE CALLOUTS (BOTTOM ROW) === */}
            <PcbCallout x={12} y={360} w={118} h={42} px={92} py={248} num={1} title="NTC d’appel" sub="Disque noir · 5 Ω" selected={selectedId === 'ntc'} side="primary" onClick={() => setSelectedId('ntc')} />
            <PcbCallout x={136} y={360} w={122} h={42} px={218} py={288} num={4} title="Bulk HT 400 V" sub="100 µF · ~325 V !" selected={selectedId === 'bulk'} side="primary" onClick={() => setSelectedId('bulk')} />
            <PcbCallout x={264} y={360} w={116} h={42} px={264} py={280} num={3} title="Bleeder (R !)" sub="330 kΩ ½W (déch.)" selected={selectedId === 'bleeder'} side="primary" onClick={() => setSelectedId('bleeder')} />
            <PcbCallout x={386} y={360} w={110} h={42} px={306} py={274} num={5} title="Gate (R_G)" sub="10–47 Ω (en Ω !)" selected={selectedId === 'gate'} side="primary" onClick={() => setSelectedId('gate')} />
            <PcbCallout x={502} y={360} w={106} h={42} px={338} py={300} num={6} title="Pull-Down" sub="10 kΩ (G ↔ S)" selected={selectedId === 'pulldown'} side="primary" onClick={() => setSelectedId('pulldown')} />
            <PcbCallout x={614} y={360} w={120} h={42} px={380} py={300} num={7} title="Shunt courant" sub="0,1–0,68 Ω · 2 W" selected={selectedId === 'shunt'} side="primary" onClick={() => setSelectedId('shunt')} />
            <PcbCallout x={740} y={360} w={128} h={42} px={582} py={288} num={12} title="Feedback régul." sub="RH/RL · TL431 · PC817" selected={selectedId === 'feedback'} side="isolation" onClick={() => setSelectedId('feedback')} />

            {/* Mid-right callout directly next to primary PWM VCC cap (clear separation) */}
            <PcbCallout x={718} y={246} w={120} h={44} px={462} py={240} num={11} title="Condo VCC CI" sub="22µF+100n (prim.)" selected={selectedId === 'vcc_decouple'} side="primary" onClick={() => setSelectedId('vcc_decouple')} />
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
                {cat === 'all' ? tr(lang, 'Tous (12)', 'الكل (12)', 'All (12)') : SMPS_CATEGORY_LABELS[cat][lang]}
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
            <div dir="ltr">
              <RoleMiniCircuitSvg role={role} a={sliderA} b={sliderB} fault={fault} phase={phase} lang={lang} />
            </div>

            {fault && (
              <div className="p-3 border border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200 text-xs md:text-sm flex items-start gap-2">
                <Zap className="w-4 h-4 shrink-0 mt-0.5 text-rose-600 dark:text-rose-400" />
                <span><strong>{role.faultLabel[lang]} :</strong> {role.faultEffect[lang]}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 border border-[#0078BF]/25 dark:border-sky-400/25 bg-white/80 dark:bg-[#091524]">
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
            <div className="p-3.5 border border-[#0078BF]/30 dark:border-sky-400/30 bg-white dark:bg-[#091524]">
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
