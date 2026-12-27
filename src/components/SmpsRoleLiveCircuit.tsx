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

interface SmpsRoleLiveCircuitProps {
  lang: Lang;
  initialRoleId?: SmpsRoleId;
}

const fmt = (n: number, dec = 1) => {
  if (!Number.isFinite(n)) return '—';
  return n.toFixed(dec);
};

// Dedicated live animated mini-circuit SVG for each of the 12 SMPS component roles.
const RoleMiniCircuitSvg: React.FC<{
  role: SmpsRoleDef;
  a: number;
  b: number;
  fault: boolean;
  phase: number;
  lang: Lang;
}> = ({ role, a, b, fault, phase, lang }) => {
  const dashOffset = -(phase * 48) % 240;
  const strokeMain = fault ? '#ef4444' : '#00875A';
  const strokeHot = '#d97706';

  // Helper to build polyline waveform path
  const wavePath = (pts: [number, number][]) =>
    pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');

  if (role.id === 'ntc') {
    const rCold = a;
    const temp = b;
    // NTC exponential drop: ~0.3-1.0 ohm when hot
    const rNow = fault ? 0.08 : rCold * Math.exp(-(temp - 25) / 36);
    const iPeak = Math.min(95, 325 / (rNow + 3.2));
    const curvePts: [number, number][] = Array.from({ length: 48 }, (_, i) => {
      const t = i / 47;
      const val = iPeak * Math.exp(-t * 5.2) * Math.sin(Math.min(1, t * 7) * (Math.PI / 2));
      return [28 + t * 304, 178 - Math.min(62, val * 0.62)];
    });
    return (
      <svg viewBox="0 0 360 205" className="w-full h-auto">
        <rect x="4" y="4" width="352" height="197" rx="4" fill="#0b1726" stroke={fault ? '#ef4444' : '#0078BF'} strokeWidth="1.5" />
        {/* Schematic */}
        <line x1="28" y1="62" x2="96" y2="62" stroke="#f59e0b" strokeWidth="2.5" />
        <text x="24" y="48" fill="#fbbf24" fontSize="11" fontWeight="700">230VAC</text>
        {/* Fuse */}
        <rect x="64" y="54" width="28" height="16" rx="2" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.5" />
        <line x1="64" y1="62" x2="92" y2="62" stroke="#e2e8f0" strokeWidth="1.5" />
        {/* NTC */}
        <line x1="96" y1="62" x2="128" y2="62" stroke={strokeHot} strokeWidth="2.5" />
        <circle cx="152" cy="62" r="18" fill={fault ? '#7f1d1d' : temp > 65 ? '#7c2d12' : '#1e293b'} stroke={fault ? '#f87171' : '#38bdf8'} strokeWidth="2" />
        <line x1="138" y1="74" x2="164" y2="50" stroke={fault ? '#f87171' : '#38bdf8'} strokeWidth="2" />
        <text x="152" y="66" textAnchor="middle" fill="#f8fafc" fontSize="10" fontWeight="700">{fault ? '0Ω' : 'NTC'}</text>
        <text x="152" y="96" textAnchor="middle" fill="#94a3b8" fontSize="9">{fmt(rNow, 2)} Ω @ {temp}°C</text>
        {/* Bridge & Bulk */}
        <line x1="170" y1="62" x2="212" y2="62" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="8 6" strokeDashoffset={dashOffset} />
        <rect x="212" y="44" width="42" height="36" rx="3" fill="#172554" stroke="#60a5fa" strokeWidth="1.5" />
        <text x="233" y="66" textAnchor="middle" fill="#bfdbfe" fontSize="10" fontWeight="700">BD1</text>
        <line x1="254" y1="62" x2="310" y2="62" stroke={strokeMain} strokeWidth="2.5" strokeDasharray="8 6" strokeDashoffset={dashOffset} />
        {/* Cap */}
        <line x1="292" y1="62" x2="292" y2="74" stroke="#10b981" strokeWidth="2" />
        <line x1="278" y1="74" x2="306" y2="74" stroke="#10b981" strokeWidth="3" />
        <line x1="278" y1="81" x2="306" y2="81" stroke="#10b981" strokeWidth="3" />
        <line x1="292" y1="81" x2="292" y2="96" stroke="#10b981" strokeWidth="2" />
        <text x="312" y="81" fill="#6ee7b7" fontSize="9.5" fontWeight="700">325V</text>
        <line x1="278" y1="96" x2="306" y2="96" stroke="#475569" strokeWidth="1.5" />
        {/* Live Surge Graph */}
        <rect x="20" y="108" width="320" height="78" rx="3" fill="#060f1a" stroke="#1e293b" strokeWidth="1" />
        <line x1="28" y1="142" x2="332" y2="142" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4 4" opacity="0.55" />
        <text x="330" y="122" textAnchor="end" fill={fault ? '#f87171' : '#34d399'} fontSize="10.5" fontWeight="700">
          I_pk ≈ {fmt(iPeak, 0)} A {fault ? '⚠ DANGER' : ''}
        </text>
        <text x="30" y="138" fill="#fbbf24" fontSize="8.5">limite fusible ~35A</text>
        <path d={wavePath(curvePts)} fill="none" stroke={fault ? '#ef4444' : '#34d399'} strokeWidth="2.4" />
        <text x="28" y="196" fill="#94a3b8" fontSize="9">{tr(lang, 'Courant d’appel à t = 0 ms', 'تيار الاندفاع عند t = 0 ms', 'Inrush current surge at t = 0 ms')}</text>
      </svg>
    );
  }

  if (role.id === 'x2') {
    const cUf = a;
    const freqKhz = b;
    const xc50 = 1 / (2 * Math.PI * 50 * cUf * 1e-6);
    const xcHf = 1 / (2 * Math.PI * freqKhz * 1e3 * cUf * 1e-6);
    const atten = fault ? 0 : Math.min(34, 20 * Math.log10(1 + 45 / Math.max(0.5, xcHf)));
    const rawPts: [number, number][] = Array.from({ length: 64 }, (_, i) => {
      const t = i / 63;
      const noise = Math.sin(t * Math.PI * 22 + phase * 6) * (fault ? 18 : Math.max(2, 18 - atten * 0.48));
      const base = Math.sin(t * Math.PI * 2) * 18;
      return [28 + t * 304, 148 - base - noise];
    });
    return (
      <svg viewBox="0 0 360 205" className="w-full h-auto">
        <rect x="4" y="4" width="352" height="197" rx="4" fill="#0b1726" stroke={fault ? '#ef4444' : '#0078BF'} strokeWidth="1.5" />
        {/* L and N rails */}
        <line x1="28" y1="42" x2="328" y2="42" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="10 6" strokeDashoffset={dashOffset} />
        <line x1="28" y1="88" x2="328" y2="88" stroke="#60a5fa" strokeWidth="2.5" />
        <text x="26" y="34" fill="#fbbf24" fontSize="10" fontWeight="700">L (230V~)</text>
        <text x="26" y="102" fill="#93c5fd" fontSize="10" fontWeight="700">N</text>
        {/* X2 Cap bridged across L & N */}
        <line x1="168" y1="42" x2="168" y2="58" stroke={fault ? '#ef4444' : '#fde047'} strokeWidth="2.5" />
        <rect x="148" y="58" width="40" height="14" rx="2" fill={fault ? '#7f1d1d' : '#facc15'} stroke="#0f172a" strokeWidth="1.5" opacity={fault ? 0.45 : 1} />
        <text x="168" y="68" textAnchor="middle" fill={fault ? '#fecaca' : '#0f172a'} fontSize="8.5" fontWeight="800">{fault ? 'OPEN' : 'X2'}</text>
        <line x1="168" y1="72" x2="168" y2="88" stroke={fault ? '#ef4444' : '#fde047'} strokeWidth="2.5" />
        <text x="198" y="64" fill="#fde047" fontSize="9.5" fontWeight="700">{fmt(cUf, 2)} µF</text>
        <text x="198" y="77" fill="#94a3b8" fontSize="8.5">50Hz: {fmt(xc50 / 1000, 1)}kΩ · {freqKhz}kHz: {fmt(xcHf, 1)}Ω</text>
        {/* EMI Waveform */}
        <rect x="20" y="110" width="320" height="76" rx="3" fill="#060f1a" stroke="#1e293b" strokeWidth="1" />
        <path d={wavePath(rawPts)} fill="none" stroke={fault ? '#f87171' : '#34d399'} strokeWidth="2" />
        <text x="330" y="124" textAnchor="end" fill={fault ? '#f87171' : '#34d399'} fontSize="10" fontWeight="700">
          {fault ? tr(lang, 'Parasites EMI transmis !', 'تسرب تشويش EMI!', 'EMI noise leaking!') : `−${fmt(atten, 1)} dB EMI`}
        </text>
        <text x="28" y="196" fill="#94a3b8" fontSize="9">{tr(lang, 'Filtrage du secteur 50 Hz + découpage HF', 'ترشيح الشبكة 50 هرتز وتشويش التردد العالي', '50 Hz mains vs HF switching ripple')}</text>
      </svg>
    );
  }

  if (role.id === 'bleeder') {
    const rK = a;
    const cUf = b;
    const tau = (rK * 1e3) * (cUf * 1e-6); // seconds
    const tSafe = fault ? 9999 : tau * 3.1; // down to ~15 V
    const maxSec = Math.max(40, Math.min(300, tau * 5));
    const pts: [number, number][] = Array.from({ length: 50 }, (_, i) => {
      const t = (i / 49) * maxSec;
      const v = fault ? 325 * Math.exp(-t / 1800) : 325 * Math.exp(-t / tau);
      return [28 + (i / 49) * 304, 178 - (v / 350) * 60];
    });
    const dotT = (phase % 1) * maxSec;
    const dotV = fault ? 325 : 325 * Math.exp(-dotT / tau);
    return (
      <svg viewBox="0 0 360 205" className="w-full h-auto">
        <rect x="4" y="4" width="352" height="197" rx="4" fill="#0b1726" stroke={fault ? '#ef4444' : '#0078BF'} strokeWidth="1.5" />
        {/* Bulk Cap + Bleeder R in parallel */}
        <line x1="88" y1="36" x2="262" y2="36" stroke="#f59e0b" strokeWidth="2.5" />
        <line x1="88" y1="90" x2="262" y2="90" stroke="#64748b" strokeWidth="2.5" />
        <text x="36" y="40" fill="#fbbf24" fontSize="11" fontWeight="700">+325V</text>
        <text x="36" y="94" fill="#94a3b8" fontSize="10" fontWeight="700">GND HT</text>
        {/* Cap */}
        <line x1="128" y1="36" x2="128" y2="57" stroke="#38bdf8" strokeWidth="2" />
        <line x1="112" y1="57" x2="144" y2="57" stroke="#38bdf8" strokeWidth="3.5" />
        <line x1="112" y1="66" x2="144" y2="66" stroke="#38bdf8" strokeWidth="3.5" />
        <line x1="128" y1="66" x2="128" y2="90" stroke="#38bdf8" strokeWidth="2" />
        <text x="128" y="29" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="700">{cUf} µF / 400V</text>
        {/* Resistor */}
        <line x1="226" y1="36" x2="226" y2="48" stroke={fault ? '#ef4444' : '#10b981'} strokeWidth="2" />
        <rect x="214" y="48" width="24" height="30" rx="2" fill={fault ? '#7f1d1d' : '#065f46'} stroke={fault ? '#f87171' : '#34d399'} strokeWidth="1.5" strokeDasharray={fault ? '4 2' : 'none'} />
        <line x1="226" y1="78" x2="226" y2="90" stroke={fault ? '#ef4444' : '#10b981'} strokeWidth="2" />
        <text x="274" y="61" fill={fault ? '#f87171' : '#6ee7b7'} fontSize="10" fontWeight="700">{fault ? 'OPEN!' : `${rK} kΩ`}</text>
        <text x="274" y="75" fill="#94a3b8" fontSize="8.5">P = {fault ? '0' : fmt((325 * 325) / (rK * 1000), 2)} W</text>
        {/* Decay curve */}
        <rect x="20" y="108" width="320" height="78" rx="3" fill="#060f1a" stroke="#1e293b" strokeWidth="1" />
        <line x1="28" y1="168" x2="332" y2="168" stroke="#10b981" strokeWidth="1" strokeDasharray="4 4" opacity="0.55" />
        <text x="30" y="165" fill="#34d399" fontSize="8">seuil sûr ~15V</text>
        <path d={wavePath(pts)} fill="none" stroke={fault ? '#ef4444' : '#38bdf8'} strokeWidth="2.5" />
        <circle cx={28 + (dotT / maxSec) * 304} cy={178 - (dotV / 350) * 60} r="4.5" fill={dotV > 50 ? '#ef4444' : '#10b981'} />
        <text x="330" y="122" textAnchor="end" fill={fault ? '#f87171' : '#38bdf8'} fontSize="10" fontWeight="700">
          {fault ? tr(lang, '325V piégés !', '325V محبوسة!', '325V trapped!') : `τ = ${fmt(tau, 0)}s · <15V ≈ ${fmt(tSafe, 0)}s`}
        </text>
        <text x="28" y="196" fill="#94a3b8" fontSize="9">U(t) = 325 · e^(−t / RC)  ·  0 → {fmt(maxSec, 0)} s</text>
      </svg>
    );
  }

  if (role.id === 'bulk') {
    const cEff = fault ? a * 0.3 : a;
    const pOut = b;
    const iIn = pOut / 0.85 / 260;
    const ripple = Math.min(180, (iIn / (100 * cEff * 1e-6)));
    const pts: [number, number][] = Array.from({ length: 64 }, (_, i) => {
      const t = i / 63;
      const wave = (t * 4) % 1;
      // rectified peak + exponential droop
      const v = wave < 0.14 ? 325 - ripple * (1 - wave / 0.14) : 325 - ripple * ((wave - 0.14) / 0.86);
      return [28 + t * 304, 118 + ((330 - v) / 195) * 62];
    });
    return (
      <svg viewBox="0 0 360 205" className="w-full h-auto">
        <rect x="4" y="4" width="352" height="197" rx="4" fill="#0b1726" stroke={fault ? '#ef4444' : '#0078BF'} strokeWidth="1.5" />
        {/* Rectifier -> Bulk -> SMPS */}
        <rect x="28" y="46" width="60" height="36" rx="3" fill="#1e293b" stroke="#fbbf24" strokeWidth="1.5" />
        <text x="58" y="68" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="700">BD1 ~</text>
        <line x1="88" y1="64" x2="220" y2="64" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="8 6" strokeDashoffset={dashOffset} />
        {/* Bulk Cap */}
        <rect x="148" y="38" width="38" height="52" rx="4" fill={fault ? '#7f1d1d' : '#78350f'} stroke={fault ? '#f87171' : '#f59e0b'} strokeWidth="2" />
        <text x="167" y="61" textAnchor="middle" fill="#fef3c7" fontSize="9.5" fontWeight="800">{fmt(cEff, 0)}µF</text>
        <text x="167" y="74" textAnchor="middle" fill="#fde68a" fontSize="8">400V</text>
        {/* Load */}
        <rect x="242" y="46" width="90" height="36" rx="3" fill="#064e3b" stroke="#10b981" strokeWidth="1.5" />
        <text x="287" y="63" textAnchor="middle" fill="#d1fae5" fontSize="10" fontWeight="700">Flyback</text>
        <text x="287" y="75" textAnchor="middle" fill="#6ee7b7" fontSize="8.5">{pOut} W</text>
        {/* Ripple graph */}
        <rect x="20" y="108" width="320" height="78" rx="3" fill="#060f1a" stroke="#1e293b" strokeWidth="1" />
        <path d={wavePath(pts)} fill="none" stroke={ripple > 55 || fault ? '#f87171' : '#fbbf24'} strokeWidth="2.4" />
        <text x="330" y="122" textAnchor="end" fill={ripple > 55 || fault ? '#f87171' : '#fbbf24'} fontSize="10" fontWeight="700">
          ΔV ≈ {fmt(ripple, 0)} Vpp · V_min ≈ {fmt(Math.max(110, 325 - ripple), 0)} V
        </text>
        <text x="28" y="196" fill="#94a3b8" fontSize="9">{tr(lang, 'Ondulation 100 Hz sur le rail HT 325 V DC', 'تموج 100 هرتز على خط 325V', '100 Hz ripple on 325 V DC rail')}</text>
      </svg>
    );
  }

  if (role.id === 'gate') {
    const rg = a;
    const fKhz = b;
    const iPeak = fault ? 0 : 12 / Math.max(1, rg);
    const ringAmp = fault ? 0 : Math.max(0, 3.8 * Math.exp(-rg / 18));
    const rise = fault ? 1 : Math.min(0.32, rg / 260);
    const pts: [number, number][] = Array.from({ length: 64 }, (_, i) => {
      const t = i / 63;
      let v = 0;
      if (!fault) {
        if (t < 0.25) v = 0;
        else if (t < 0.25 + rise) v = ((t - 0.25) / rise) * 12;
        else if (t < 0.72) {
          const dt = t - (0.25 + rise);
          v = 12 + ringAmp * Math.exp(-dt * 12) * Math.sin(dt * 85);
        } else {
          v = Math.max(0, 12 * Math.exp(-(t - 0.72) * 18));
        }
      }
      return [28 + t * 304, 174 - (v / 17) * 56];
    });
    return (
      <svg viewBox="0 0 360 205" className="w-full h-auto">
        <rect x="4" y="4" width="352" height="197" rx="4" fill="#0b1726" stroke={fault ? '#ef4444' : '#0078BF'} strokeWidth="1.5" />
        {/* PWM IC -> RG -> MOSFET G */}
        <rect x="26" y="42" width="66" height="40" rx="3" fill="#172554" stroke="#60a5fa" strokeWidth="1.5" />
        <text x="59" y="60" textAnchor="middle" fill="#dbeafe" fontSize="9.5" fontWeight="700">PWM IC</text>
        <text x="59" y="73" textAnchor="middle" fill="#93c5fd" fontSize="8">{fKhz} kHz</text>
        <line x1="92" y1="62" x2="128" y2="62" stroke={strokeMain} strokeWidth="2.5" strokeDasharray="6 5" strokeDashoffset={dashOffset} />
        <rect x="128" y="51" width="58" height="22" rx="2" fill={fault ? '#7f1d1d' : '#065f46'} stroke={fault ? '#f87171' : '#34d399'} strokeWidth="2" strokeDasharray={fault ? '4 2' : 'none'} />
        <text x="157" y="66" textAnchor="middle" fill="#f8fafc" fontSize="10" fontWeight="800">{fault ? 'OPEN' : `RG ${rg}Ω`}</text>
        <line x1="186" y1="62" x2="236" y2="62" stroke={fault ? '#64748b' : '#34d399'} strokeWidth="2.5" />
        {/* MOSFET */}
        <rect x="236" y="36" width="90" height="52" rx="3" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
        <text x="281" y="57" textAnchor="middle" fill="#e0f2fe" fontSize="10.5" fontWeight="700">MOSFET Q1</text>
        <text x="281" y="72" textAnchor="middle" fill="#94a3b8" fontSize="8.5">I_Gpk = {fmt(iPeak, 2)} A</text>
        {/* Vgs scope */}
        <rect x="20" y="108" width="320" height="78" rx="3" fill="#060f1a" stroke="#1e293b" strokeWidth="1" />
        <path d={wavePath(pts)} fill="none" stroke={fault ? '#ef4444' : ringAmp > 1.8 ? '#fbbf24' : '#34d399'} strokeWidth="2.3" />
        <text x="330" y="122" textAnchor="end" fill={fault ? '#f87171' : '#34d399'} fontSize="9.5" fontWeight="700">
          {fault ? 'V_GS = 0 V (bloqué)' : rg < 10 ? 'Ringing élevé !' : rg > 65 ? 'Front lent (chauffe)' : 'Amorti idéal'}
        </text>
        <text x="28" y="196" fill="#94a3b8" fontSize="9">Signal grille V_GS(t) · {rg} Ω · 12 V</text>
      </svg>
    );
  }

  if (role.id === 'pulldown') {
    const rgsK = a;
    const noiseV = b;
    const vFloat = fault ? Math.min(9.5, noiseV * 1.45 + 1.5 * Math.sin(phase * 9)) : Math.min(1.5, noiseV * (rgsK / 220));
    const triggered = vFloat > 3.5;
    const pts: [number, number][] = Array.from({ length: 56 }, (_, i) => {
      const t = i / 55;
      const n = Math.sin(t * Math.PI * 14 + phase * 6) * (fault ? noiseV * 0.45 : noiseV * 0.08);
      const val = Math.max(0, Math.min(10, vFloat + n));
      return [28 + t * 304, 178 - (val / 10) * 56];
    });
    return (
      <svg viewBox="0 0 360 205" className="w-full h-auto">
        <rect x="4" y="4" width="352" height="197" rx="4" fill="#0b1726" stroke={triggered ? '#ef4444' : '#0078BF'} strokeWidth="1.5" />
        <text x="30" y="42" fill="#94a3b8" fontSize="10" fontWeight="700">PWM OFF</text>
        <line x1="88" y1="54" x2="210" y2="54" stroke="#38bdf8" strokeWidth="2" strokeDasharray="5 4" />
        {/* RGS vertically to GND */}
        <line x1="158" y1="54" x2="158" y2="62" stroke={fault ? '#ef4444' : '#10b981'} strokeWidth="2" />
        <rect x="145" y="62" width="26" height="26" rx="2" fill={fault ? '#7f1d1d' : '#065f46'} stroke={fault ? '#f87171' : '#34d399'} strokeWidth="1.5" strokeDasharray={fault ? '3 2' : 'none'} />
        <text x="158" y="79" textAnchor="middle" fill="#f8fafc" fontSize="8" fontWeight="700">{fault ? 'OUT' : `${rgsK}k`}</text>
        <line x1="158" y1="88" x2="158" y2="96" stroke="#64748b" strokeWidth="2" />
        <line x1="144" y1="96" x2="172" y2="96" stroke="#64748b" strokeWidth="2" />
        {/* MOSFET badge */}
        <rect x="210" y="34" width="118" height="54" rx="3" fill={triggered ? '#7f1d1d' : '#1e293b'} stroke={triggered ? '#ef4444' : '#38bdf8'} strokeWidth="2" />
        <text x="269" y="56" textAnchor="middle" fill="#f8fafc" fontSize="10.5" fontWeight="700">MOSFET Q1</text>
        <text x="269" y="74" textAnchor="middle" fill={triggered ? '#fecaca' : '#6ee7b7'} fontSize="9.5" fontWeight="700">
          {triggered ? '⚡ ON PARASITE !' : 'BLOQUÉ (0 V)'}
        </text>
        {/* Vgs plot */}
        <rect x="20" y="108" width="320" height="78" rx="3" fill="#060f1a" stroke="#1e293b" strokeWidth="1" />
        <line x1="28" y1="158" x2="332" y2="158" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4 4" />
        <text x="330" y="155" textAnchor="end" fill="#fbbf24" fontSize="8.5">V_th ≈ 3,5 V</text>
        <path d={wavePath(pts)} fill="none" stroke={triggered ? '#ef4444' : '#34d399'} strokeWidth="2.3" />
        <text x="28" y="196" fill="#94a3b8" fontSize="9">Tension parasite V_GS ≈ {fmt(vFloat, 1)} V</text>
      </svg>
    );
  }

  if (role.id === 'shunt') {
    const rcs = fault ? Math.min(2.5, a * 4.2) : a;
    const iDrain = b;
    const vCs = rcs * iDrain;
    const tripped = vCs >= 1.0;
    const pLoss = rcs * iDrain * iDrain * 0.35; // duty ~35%
    const pts: [number, number][] = Array.from({ length: 64 }, (_, i) => {
      const t = (i / 63) * 2;
      const cyc = t % 1;
      const ramp = cyc < 0.72 ? (cyc / 0.72) * vCs : 0;
      const clamped = Math.min(1.0, ramp);
      return [28 + (i / 63) * 304, 178 - Math.min(62, clamped * 52)];
    });
    return (
      <svg viewBox="0 0 360 205" className="w-full h-auto">
        <rect x="4" y="4" width="352" height="197" rx="4" fill="#0b1726" stroke={tripped ? '#f59e0b' : '#0078BF'} strokeWidth="1.5" />
        {/* MOSFET -> Source -> Shunt -> GND */}
        <rect x="34" y="34" width="90" height="44" rx="3" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
        <text x="79" y="54" textAnchor="middle" fill="#e0f2fe" fontSize="10" fontWeight="700">MOSFET S</text>
        <text x="79" y="68" textAnchor="middle" fill="#7dd3fc" fontSize="8.5">I_D = {fmt(iDrain, 1)} A</text>
        <line x1="124" y1="56" x2="178" y2="56" stroke="#10b981" strokeWidth="2.5" strokeDasharray="6 5" strokeDashoffset={dashOffset} />
        <rect x="178" y="44" width="66" height="24" rx="2" fill={fault ? '#7f1d1d' : '#065f46'} stroke={fault ? '#f87171' : '#34d399'} strokeWidth="2" />
        <text x="211" y="60" textAnchor="middle" fill="#f8fafc" fontSize="9.5" fontWeight="800">{fmt(rcs, 2)} Ω</text>
        <line x1="244" y1="56" x2="292" y2="56" stroke="#64748b" strokeWidth="2.5" />
        <text x="298" y="60" fill="#94a3b8" fontSize="9.5" fontWeight="700">GND</text>
        {/* Feedback arrow to CS pin */}
        <line x1="164" y1="56" x2="164" y2="90" stroke="#fbbf24" strokeWidth="1.8" />
        <line x1="164" y1="90" x2="292" y2="90" stroke="#fbbf24" strokeWidth="1.8" />
        <text x="228" y="86" textAnchor="middle" fill="#fde047" fontSize="9" fontWeight="700">→ broche CS : {fmt(vCs, 2)} V · P ≈ {fmt(pLoss, 2)} W</text>
        {/* Scope */}
        <rect x="20" y="108" width="320" height="78" rx="3" fill="#060f1a" stroke="#1e293b" strokeWidth="1" />
        <line x1="28" y1="126" x2="332" y2="126" stroke="#ef4444" strokeWidth="1.2" strokeDasharray="4 4" />
        <text x="330" y="122" textAnchor="end" fill="#f87171" fontSize="8.5" fontWeight="700">seuil OCP = 1,00 V</text>
        <path d={wavePath(pts)} fill="none" stroke={tripped ? '#fbbf24' : '#34d399'} strokeWidth="2.3" />
        <text x="28" y="196" fill={tripped ? '#fbbf24' : '#94a3b8'} fontSize="9">
          {tripped ? 'OCP déclenchée : coupure pulse (hiccup) !' : `V_CS = ${fmt(rcs, 2)} × ${fmt(iDrain, 1)} = ${fmt(vCs, 2)} V (OK)`}
        </text>
      </svg>
    );
  }

  if (role.id === 'snubber_rcd') {
    const cNf = a;
    const lLk = b;
    const spikeV = fault ? Math.min(980, 480 + lLk * 9) : Math.min(720, 445 + (lLk * 4.2) / Math.max(0.35, Math.sqrt(cNf)));
    const safe = spikeV < 600;
    const pts: [number, number][] = Array.from({ length: 64 }, (_, i) => {
      const t = i / 63;
      let v = 10;
      if (t > 0.3 && t < 0.37) {
        const k = (t - 0.3) / 0.07;
        v = 325 + (spikeV - 325) * Math.sin(k * Math.PI);
      } else if (t >= 0.37 && t < 0.85) {
        v = 400 + (fault ? 45 : 10) * Math.exp(-(t - 0.37) * 16) * Math.sin((t - 0.37) * 75);
      } else if (t >= 0.85) v = 325;
      return [28 + t * 304, 178 - (Math.min(1000, v) / 1020) * 60];
    });
    return (
      <svg viewBox="0 0 360 205" className="w-full h-auto">
        <rect x="4" y="4" width="352" height="197" rx="4" fill="#0b1726" stroke={safe ? '#0078BF' : '#ef4444'} strokeWidth="1.5" />
        {/* Transformer primary + RCD box */}
        <line x1="60" y1="36" x2="290" y2="36" stroke="#f59e0b" strokeWidth="2.5" />
        <text x="26" y="40" fill="#fbbf24" fontSize="9.5" fontWeight="700">+325V</text>
        <rect x="112" y="44" width="128" height="44" rx="3" fill={fault ? '#450a0a' : '#172554'} stroke={fault ? '#ef4444' : '#38bdf8'} strokeWidth="1.5" strokeDasharray={fault ? '4 2' : 'none'} />
        <text x="176" y="61" textAnchor="middle" fill={fault ? '#fecaca' : '#dbeafe'} fontSize="9.5" fontWeight="700">
          {fault ? 'RCD COUPÉ !' : `R 47k · C ${fmt(cNf, 1)}nF`}
        </text>
        <text x="176" y="76" textAnchor="middle" fill="#93c5fd" fontSize="8.5">Diode UF4007</text>
        <text x="292" y="68" fill="#cbd5e1" fontSize="9" fontWeight="700">L_lk={lLk}µH</text>
        {/* Vds waveform */}
        <rect x="20" y="108" width="320" height="78" rx="3" fill="#060f1a" stroke="#1e293b" strokeWidth="1" />
        <line x1="28" y1="140" x2="332" y2="140" stroke="#ef4444" strokeWidth="1.2" strokeDasharray="4 4" />
        <text x="330" y="136" textAnchor="end" fill="#f87171" fontSize="8.5">max MOSFET = 650V</text>
        <path d={wavePath(pts)} fill="none" stroke={safe ? '#34d399' : '#ef4444'} strokeWidth="2.3" />
        <text x="30" y="122" fill={safe ? '#34d399' : '#f87171'} fontSize="10" fontWeight="700">
          V_DS pic ≈ {fmt(spikeV, 0)} V
        </text>
        <text x="28" y="196" fill="#94a3b8" fontSize="9">{safe ? 'Pic bien écrêté par le réseau RCD.' : 'Surtension dangereuse sur le Drain !'}</text>
      </svg>
    );
  }

  if (role.id === 'snubber_sec') {
    const rS = a;
    const cS = b;
    const damp = fault ? 0.6 : Math.min(18, (rS / 6) * Math.sqrt(cS / 2));
    const pts: [number, number][] = Array.from({ length: 64 }, (_, i) => {
      const t = i / 63;
      const val = t < 0.2 ? 0 : 12 + 12 * Math.exp(-(t - 0.2) * damp) * Math.sin((t - 0.2) * 88);
      return [28 + t * 304, 178 - Math.min(62, (val / 28) * 58)];
    });
    return (
      <svg viewBox="0 0 360 205" className="w-full h-auto">
        <rect x="4" y="4" width="352" height="197" rx="4" fill="#0b1726" stroke={fault ? '#ef4444' : '#0078BF'} strokeWidth="1.5" />
        <line x1="40" y1="74" x2="320" y2="74" stroke="#10b981" strokeWidth="2.5" strokeDasharray="8 6" strokeDashoffset={dashOffset} />
        {/* Schottky Diode */}
        <polygon points="154,60 154,88 184,74" fill="#0ea5e9" stroke="#e0f2fe" strokeWidth="1.5" />
        <line x1="184" y1="58" x2="184" y2="90" stroke="#e0f2fe" strokeWidth="3" />
        <text x="170" y="102" textAnchor="middle" fill="#7dd3fc" fontSize="9" fontWeight="700">Schottky</text>
        {/* Parallel RC Snubber */}
        <line x1="126" y1="74" x2="126" y2="40" stroke={fault ? '#ef4444' : '#fbbf24'} strokeWidth="2" />
        <line x1="126" y1="40" x2="218" y2="40" stroke={fault ? '#ef4444' : '#fbbf24'} strokeWidth="2" strokeDasharray={fault ? '4 3' : 'none'} />
        <line x1="218" y1="40" x2="218" y2="74" stroke={fault ? '#ef4444' : '#fbbf24'} strokeWidth="2" />
        <rect x="136" y="30" width="34" height="18" rx="2" fill="#78350f" stroke="#fbbf24" strokeWidth="1.2" />
        <text x="153" y="43" textAnchor="middle" fill="#fef3c7" fontSize="8.5" fontWeight="700">{rS}Ω</text>
        <rect x="180" y="30" width="32" height="18" rx="2" fill="#172554" stroke="#38bdf8" strokeWidth="1.2" />
        <text x="196" y="43" textAnchor="middle" fill="#e0f2fe" fontSize="8" fontWeight="700">{fmt(cS, 1)}n</text>
        {/* Ringing trace */}
        <rect x="20" y="108" width="320" height="78" rx="3" fill="#060f1a" stroke="#1e293b" strokeWidth="1" />
        <path d={wavePath(pts)} fill="none" stroke={fault ? '#f87171' : '#34d399'} strokeWidth="2.3" />
        <text x="330" y="122" textAnchor="end" fill={fault ? '#f87171' : '#34d399'} fontSize="9.5" fontWeight="700">
          {fault ? 'Ringing ~15 MHz !' : 'Ringing amorti'}
        </text>
        <text x="28" y="196" fill="#94a3b8" fontSize="9">Blocage diode Schottky (tension inverse)</text>
      </svg>
    );
  }

  if (role.id === 'low_esr') {
    const esrOhm = (fault ? Math.max(a, 650) : a) / 1000;
    const iLoad = b;
    const rippleMv = Math.round(iLoad * esrOhm * 1000 * 0.55 + iLoad * 25);
    const pts: [number, number][] = Array.from({ length: 64 }, (_, i) => {
      const t = i / 63;
      const osc = Math.sin(t * Math.PI * 16 + phase * 6) * Math.min(28, rippleMv / 28);
      return [28 + t * 304, 147 - osc];
    });
    return (
      <svg viewBox="0 0 360 205" className="w-full h-auto">
        <rect x="4" y="4" width="352" height="197" rx="4" fill="#0b1726" stroke={rippleMv > 250 ? '#ef4444' : '#0078BF'} strokeWidth="1.5" />
        {/* Output π filter */}
        <line x1="28" y1="48" x2="328" y2="48" stroke="#10b981" strokeWidth="2.5" strokeDasharray="8 6" strokeDashoffset={dashOffset} />
        <text x="26" y="38" fill="#6ee7b7" fontSize="10" fontWeight="700">+12V DC</text>
        <text x="286" y="38" fill="#94a3b8" fontSize="9.5">{fmt(iLoad, 1)} A</text>
        {/* Cap C1 + ESR */}
        <rect x="116" y="54" width="52" height="34" rx="3" fill={rippleMv > 250 ? '#7f1d1d' : '#064e3b'} stroke={rippleMv > 250 ? '#f87171' : '#34d399'} strokeWidth="1.8" />
        <text x="142" y="70" textAnchor="middle" fill="#f8fafc" fontSize="9" fontWeight="700">1000µF</text>
        <text x="142" y="82" textAnchor="middle" fill="#fde68a" fontSize="7.5">ESR {Math.round(esrOhm * 1000)}mΩ</text>
        {/* Choke L */}
        <path d="M 192 48 Q 200 32 208 48 Q 216 32 224 48 Q 232 32 240 48" fill="none" stroke="#a78bfa" strokeWidth="2.5" />
        {/* Ripple scope */}
        <rect x="20" y="108" width="320" height="78" rx="3" fill="#060f1a" stroke="#1e293b" strokeWidth="1" />
        <path d={wavePath(pts)} fill="none" stroke={rippleMv > 250 ? '#ef4444' : '#34d399'} strokeWidth="2.4" />
        <text x="330" y="122" textAnchor="end" fill={rippleMv > 250 ? '#f87171' : '#34d399'} fontSize="10" fontWeight="700">
          ΔV = {rippleMv} mVpp
        </text>
        <text x="28" y="196" fill="#94a3b8" fontSize="9">{rippleMv > 250 ? 'Ondulation excessive : remplacer par Low-ESR 105°C !' : 'Sortie propre (< 150 mVpp idéal)'}</text>
      </svg>
    );
  }

  if (role.id === 'vcc_decouple') {
    const cUf = fault ? Math.min(a, 2.2) : a;
    const iMa = b;
    const hiccup = cUf < iMa * 0.85;
    const pts: [number, number][] = Array.from({ length: 64 }, (_, i) => {
      const t = i / 63;
      let v = 15;
      if (hiccup) {
        const cyc = (t * 3.5 + phase * 0.6) % 1;
        v = cyc < 0.45 ? 9 + (cyc / 0.45) * 6 : 15 - ((cyc - 0.45) / 0.55) * 6;
      } else {
        v = 14.5 + Math.sin(t * 20) * 0.3;
      }
      return [28 + t * 304, 178 - ((v - 6) / 12) * 60];
    });
    return (
      <svg viewBox="0 0 360 205" className="w-full h-auto">
        <rect x="4" y="4" width="352" height="197" rx="4" fill="#0b1726" stroke={hiccup ? '#ef4444' : '#0078BF'} strokeWidth="1.5" />
        <rect x="48" y="40" width="90" height="46" rx="3" fill="#172554" stroke="#60a5fa" strokeWidth="1.5" />
        <text x="93" y="60" textAnchor="middle" fill="#dbeafe" fontSize="10" fontWeight="700">CI PWM</text>
        <text x="93" y="74" textAnchor="middle" fill="#93c5fd" fontSize="8.5">I_CC = {iMa} mA</text>
        <line x1="138" y1="62" x2="262" y2="62" stroke={hiccup ? '#ef4444' : '#34d399'} strokeWidth="2.5" />
        <rect x="200" y="46" width="54" height="32" rx="3" fill={hiccup ? '#7f1d1d' : '#065f46'} stroke={hiccup ? '#f87171' : '#34d399'} strokeWidth="2" />
        <text x="227" y="66" textAnchor="middle" fill="#f8fafc" fontSize="9.5" fontWeight="700">{fmt(cUf, 1)} µF</text>
        <text x="268" y="66" fill="#cbd5e1" fontSize="8.5">+100nF</text>
        {/* UVLO plot */}
        <rect x="20" y="108" width="320" height="78" rx="3" fill="#060f1a" stroke="#1e293b" strokeWidth="1" />
        <line x1="28" y1="133" x2="332" y2="133" stroke="#34d399" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="28" y1="163" x2="332" y2="163" stroke="#ef4444" strokeWidth="1" strokeDasharray="4 4" />
        <text x="330" y="130" textAnchor="end" fill="#34d399" fontSize="8">UVLO ON 15V</text>
        <text x="330" y="160" textAnchor="end" fill="#f87171" fontSize="8">UVLO OFF 9V</text>
        <path d={wavePath(pts)} fill="none" stroke={hiccup ? '#f87171' : '#34d399'} strokeWidth="2.4" />
        <text x="28" y="196" fill={hiccup ? '#f87171' : '#94a3b8'} fontSize="9">
          {hiccup ? 'Hiccup détecté (tic-tic-tic) ! Remplacer C_VCC' : 'VCC stable : maintien OK au démarrage'}
        </text>
      </svg>
    );
  }

  // feedback (TL431 + PC817)
  const rH = a;
  const rL = b;
  const vOut = fault ? 24.8 : 2.5 * (1 + rH / rL);
  const ovp = fault || vOut > 19;
  return (
    <svg viewBox="0 0 360 205" className="w-full h-auto">
      <rect x="4" y="4" width="352" height="197" rx="4" fill="#0b1726" stroke={ovp ? '#ef4444' : '#0078BF'} strokeWidth="1.5" />
      {/* Secondary Vout rail */}
      <line x1="28" y1="36" x2="328" y2="36" stroke={ovp ? '#ef4444' : '#10b981'} strokeWidth="2.5" />
      <text x="30" y="28" fill={ovp ? '#f87171' : '#6ee7b7'} fontSize="11" fontWeight="800">
        V_out = {fmt(vOut, 2)} V {fault ? '⚠ OVP!' : ''}
      </text>
      {/* Divider RH / RL */}
      <line x1="108" y1="36" x2="108" y2="54" stroke="#94a3b8" strokeWidth="2" />
      <rect x="92" y="54" width="32" height="24" rx="2" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
      <text x="108" y="70" textAnchor="middle" fill="#e0f2fe" fontSize="8.5" fontWeight="700">{fmt(rH, 0)}k</text>
      <line x1="108" y1="78" x2="108" y2="112" stroke="#94a3b8" strokeWidth="2" />
      <rect x="92" y="112" width="32" height="24" rx="2" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
      <text x="108" y="128" textAnchor="middle" fill="#e0f2fe" fontSize="8.5" fontWeight="700">{fmt(rL, 1)}k</text>
      <line x1="108" y1="136" x2="108" y2="162" stroke="#64748b" strokeWidth="2" />
      <line x1="94" y1="162" x2="122" y2="162" stroke="#64748b" strokeWidth="2" />
      {/* REF line to TL431 */}
      <line x1="108" y1="96" x2="174" y2="96" stroke="#fde047" strokeWidth="2" />
      <text x="140" y="91" textAnchor="middle" fill="#fde047" fontSize="8.5" fontWeight="700">2,50V</text>
      {/* TL431 */}
      <rect x="174" y="76" width="54" height="42" rx="3" fill="#064e3b" stroke="#34d399" strokeWidth="1.8" />
      <text x="201" y="95" textAnchor="middle" fill="#f8fafc" fontSize="9.5" fontWeight="700">TL431</text>
      <text x="201" y="109" textAnchor="middle" fill="#6ee7b7" fontSize="8">REF</text>
      {/* Optocoupler PC817 across barrier */}
      <line x1="252" y1="16" x2="252" y2="188" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="5 4" />
      <rect x="234" y="64" width="68" height="66" rx="4" fill={fault ? '#7f1d1d' : '#172554'} stroke={fault ? '#f87171' : '#60a5fa'} strokeWidth="2" />
      <text x="268" y="84" textAnchor="middle" fill="#dbeafe" fontSize="9.5" fontWeight="800">PC817</text>
      <text x="268" y="100" textAnchor="middle" fill={fault ? '#fca5a5' : '#fde047'} fontSize="8.5" fontWeight="700">
        {fault ? 'BOUCLE' : 'LED →'}
      </text>
      <text x="268" y="114" textAnchor="middle" fill={fault ? '#fca5a5' : '#93c5fd'} fontSize="8">
        {fault ? 'OUVERTE' : '4 kV iso'}
      </text>
      <line x1="228" y1="96" x2="234" y2="96" stroke="#34d399" strokeWidth="2" />
      <line x1="302" y1="96" x2="336" y2="96" stroke="#fbbf24" strokeWidth="2.5" strokeDasharray="5 4" strokeDashoffset={dashOffset} />
      <text x="28" y="188" fill="#94a3b8" fontSize="9">V_out = 2,5 × (1 + {fmt(rH, 1)} / {fmt(rL, 1)}) = {fmt(vOut, 2)} V</text>
    </svg>
  );
};

export const SmpsRoleLiveCircuit: React.FC<SmpsRoleLiveCircuitProps> = ({ lang, initialRoleId = 'gate' }) => {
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

  return (
    <div className="flex flex-col gap-6">
      {/* Interactive SMPS Annotated PCB Map */}
      <div className="riso-card riso-shadow-green p-4 md:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div>
            <div className="text-[11px] font-mono-num font-bold uppercase tracking-wider text-[#00875A] dark:text-emerald-400">
              {tr(lang, 'CARTE INTERACTIVE · FLYBACK 230 VAC → 12 VDC', 'خريطة تفاعلية · Flyback 230VAC → 12VDC', 'INTERACTIVE BOARD · FLYBACK 230 VAC → 12 VDC')}
            </div>
            <h3 className="text-lg font-extrabold text-[#0078BF] dark:text-sky-100">
              {tr(lang, 'Cliquez un composant pour ouvrir son montage vivant', 'انقر على أي عنصر لفتح دارته الحية', 'Click any component to open its live mini-circuit')}
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono-num font-bold">
            <span className="text-amber-700 dark:text-amber-300">{tr(lang, '■ Primaire HT (325 V)', '■ ابتدائي 325V', '■ Primary HV (325 V)')}</span>
            <span className="text-sky-700 dark:text-sky-300">{tr(lang, '■ Barrière 4 kV', '■ عزل 4 kV', '■ 4 kV Barrier')}</span>
            <span className="text-emerald-700 dark:text-emerald-300">{tr(lang, '■ Secondaire BT (12 V)', '■ ثانوي 12V', '■ Secondary LV (12 V)')}</span>
          </div>
        </div>

        <div className="overflow-x-auto pb-1" dir="ltr">
          <svg viewBox="0 0 740 310" className="w-full min-w-[640px] h-auto rounded-[2px]">
            {/* Board Background */}
            <rect x="0" y="0" width="740" height="310" rx="6" fill="#0d4a2d" stroke="#062c1a" strokeWidth="3" />
            {/* Silkscreen grid texture */}
            <rect x="10" y="10" width="388" height="290" rx="4" fill="#0f5c37" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.85" />
            <rect x="424" y="10" width="306" height="290" rx="4" fill="#0c4d35" stroke="#34d399" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.85" />
            {/* Isolation Slot */}
            <rect x="404" y="16" width="14" height="278" rx="4" fill="#061f14" stroke="#7dd3fc" strokeWidth="1" strokeDasharray="5 4" />
            <text x="411" y="294" textAnchor="middle" fill="#7dd3fc" fontSize="8" fontWeight="700" transform="rotate(-90 411 294)">ISOLATION 4 kV</text>

            {/* Zone labels */}
            <text x="22" y="28" fill="#fde68a" fontSize="11" fontWeight="800">PRIMAIRE HT · 325 V DC</text>
            <text x="438" y="28" fill="#6ee7b7" fontSize="11" fontWeight="800">SECONDAIRE BT · 12 V DC</text>

            {/* Animated Copper Traces */}
            <path d="M 18 110 L 96 110 L 148 92 L 210 92 L 320 92 L 382 140" fill="none" stroke="#86efac" strokeWidth="2.8" opacity="0.55" />
            <path d="M 18 190 L 72 190 L 114 190" fill="none" stroke="#fbbf24" strokeWidth="2.5" strokeDasharray="8 6" strokeDashoffset={dash} />
            <path d="M 180 175 L 250 175 L 296 175 L 330 175 L 330 250" fill="none" stroke="#34d399" strokeWidth="2.5" strokeDasharray="8 6" strokeDashoffset={dash} />
            <path d="M 432 135 L 516 106 L 606 106 L 716 106" fill="none" stroke="#34d399" strokeWidth="3" strokeDasharray="8 6" strokeDashoffset={dash} />
            <path d="M 606 106 L 606 204 L 494 204" fill="none" stroke="#7dd3fc" strokeWidth="2.2" strokeDasharray="6 5" strokeDashoffset={dash} />

            {/* AC Input + Fuse + Bridge (reference visual context) */}
            <text x="16" y="102" fill="#fef3c7" fontSize="9.5" fontWeight="700">AC</text>
            <text x="16" y="182" fill="#fef3c7" fontSize="9.5" fontWeight="700">230V</text>
            <rect x="44" y="100" width="52" height="18" rx="3" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
            <text x="70" y="112" textAnchor="middle" fill="#0f172a" fontSize="8.5" fontWeight="700">FUSE</text>

            {/* Transformer core crossing barrier */}
            <rect x="372" y="118" width="76" height="80" rx="4" fill="#facc15" stroke="#713f12" strokeWidth="2.2" />
            <rect x="380" y="128" width="60" height="60" rx="2" fill="#1e293b" stroke="#0f172a" strokeWidth="1.5" />
            <text x="410" y="156" textAnchor="middle" fill="#fef08a" fontSize="9.5" fontWeight="800">TX1</text>
            <text x="410" y="169" textAnchor="middle" fill="#cbd5e1" fontSize="8">Flyback</text>

            {/* MOSFET body */}
            <rect x="296" y="150" width="46" height="62" rx="3" fill="#1e293b" stroke="#cbd5e1" strokeWidth="2" />
            <rect x="303" y="140" width="32" height="12" rx="1" fill="#94a3b8" />
            <text x="319" y="180" textAnchor="middle" fill="#e0f2fe" fontSize="8.5" fontWeight="800">MOS</text>
            <text x="319" y="193" textAnchor="middle" fill="#7dd3fc" fontSize="7.5">G D S</text>

            {/* PWM IC on Primary */}
            <rect x="348" y="218" width="44" height="58" rx="3" fill="#0f172a" stroke="#60a5fa" strokeWidth="1.5" />
            <text x="370" y="246" textAnchor="middle" fill="#93c5fd" fontSize="7.5" fontWeight="800">PWM</text>
            <text x="370" y="257" textAnchor="middle" fill="#cbd5e1" fontSize="7">IC</text>

            {/* Schottky Diode on Secondary */}
            <polygon points="502,94 502,118 526,106" fill="#0ea5e9" stroke="#e0f2fe" strokeWidth="1.5" />
            <line x1="526" y1="92" x2="526" y2="120" stroke="#e0f2fe" strokeWidth="2.5" />

            {/* DC Output */}
            <text x="716" y="96" textAnchor="end" fill="#a7f3d0" fontSize="10" fontWeight="800">+12V</text>
            <text x="716" y="122" textAnchor="end" fill="#94a3b8" fontSize="9" fontWeight="700">GND</text>

            {/* Interactive Hotspots for ALL 12 Roles */}
            {SMPS_ROLES.map((r) => {
              const isSelected = r.id === selectedId;
              const fillColor = isSelected
                ? 'rgba(0, 120, 191, 0.92)'
                : r.side === 'primary'
                ? 'rgba(15, 23, 42, 0.80)'
                : r.side === 'isolation'
                ? 'rgba(30, 58, 138, 0.85)'
                : 'rgba(6, 78, 59, 0.86)';
              const strokeColor = isSelected
                ? '#fde047'
                : r.side === 'primary'
                ? '#fbbf24'
                : r.side === 'isolation'
                ? '#7dd3fc'
                : '#34d399';
              return (
                <g
                  key={r.id}
                  onClick={() => setSelectedId(r.id)}
                  className="cursor-pointer"
                >
                  <rect
                    x={r.hotspot.x}
                    y={r.hotspot.y}
                    width={r.hotspot.w}
                    height={r.hotspot.h}
                    rx="4"
                    fill={fillColor}
                    stroke={strokeColor}
                    strokeWidth={isSelected ? 3 : 1.5}
                  />
                  <text
                    x={r.hotspot.x + r.hotspot.w / 2}
                    y={r.hotspot.y + r.hotspot.h / 2 - 2}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize={r.hotspot.w < 50 ? 9 : 10.5}
                    fontWeight="800"
                  >
                    {r.num}·{r.ref.split(' ')[0]}
                  </text>
                  <text
                    x={r.hotspot.x + r.hotspot.w / 2}
                    y={r.hotspot.y + r.hotspot.h / 2 + 10}
                    textAnchor="middle"
                    fill={isSelected ? '#fef08a' : '#cbd5e1'}
                    fontSize="7.8"
                    fontWeight="600"
                  >
                    {r.id === 'snubber_rcd'
                      ? '47k · 1nF · UF4007'
                      : r.id === 'feedback'
                      ? 'RH/RL · TL431 · PC817'
                      : r.id === 'low_esr'
                      ? '1000µF Low-ESR'
                      : r.id === 'snubber_sec'
                      ? '10Ω · 4.7nF'
                      : r.typicalValue.split(' ')[0] + ' ' + (r.typicalValue.split(' ')[1] || '')}
                  </text>
                </g>
              );
            })}

            {/* Bottom legend strip */}
            <text x="22" y="294" fill="#d1fae5" fontSize="9.5" fontWeight="600">
              {tr(lang, 'Valeurs corrigées (électriquement exactes) : RG en Ω, Bleeder = résistance, C_VCC côté primaire.', 'قيم مصححة كهربائياً: RG بالأوم، Bleeder مقاومة، C_VCC في الابتدائي.', 'Corrected electrical values: RG in Ω, Bleeder is a resistor, C_VCC on primary side.')}
            </text>
          </svg>
        </div>

        {/* Category Filter + Role Pills */}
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
          {/* Left: Live Mini-Circuit SVG + Sliders */}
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
