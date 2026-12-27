import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Gauge,
  Pause,
  Play,
  ShieldAlert,
  ShieldCheck,
  SkipForward,
  Wrench,
} from 'lucide-react';
import { Lang, tr } from '../types';
import { SMPS_TOPOLOGIES, SmpsTopologyDef, SmpsTopologyId } from '../data/smpsGuideData';
import {
  AxialDiode,
  AxialResistor,
  CeramicDisc,
  ElectrolyticCap,
  FlybackTransformer,
  MosfetTo220,
  OptocouplerDip4,
  PowerInductor,
  RealSmpsDefs,
} from './smps/RealSmpsParts';

interface SmpsTopologiesLabProps {
  lang: Lang;
}

type TopoFault = 'none' | 'mosfet_short' | 'diode_short';

const fmt = (n: number, d = 1) => (Number.isFinite(n) ? n.toFixed(d) : '—');

const ShortBadge: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x}, ${y})`}>
    <rect x="-22" y="-8" width="44" height="16" rx="3" fill="#dc2626" stroke="#fde047" strokeWidth="1.2" />
    <text x="0" y="3" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="900">SHORT!</text>
  </g>
);

const TopologySchematicSvg: React.FC<{
  id: SmpsTopologyId;
  isTon: boolean;
  phase: number;
  vin: number;
  vout: number;
  iPeak: number;
  fault: TopoFault;
}> = ({ id, isTon, phase, vin, vout, iPeak, fault }) => {
  const dash = -(phase * 46) % 200;
  const qShort = fault === 'mosfet_short';
  const dShort = fault === 'diode_short';
  const activeColor = fault !== 'none' ? '#ef4444' : isTon ? '#fbbf24' : '#34d399';
  const dim = '#475569';
  const pfx = `topo-${id}`;

  const HeaderBar = (leftLabel: string, rightLabel: string) => (
    <>
      <rect
        x="14"
        y="12"
        width="162"
        height="22"
        rx="3"
        fill={fault !== 'none' ? '#7f1d1d' : isTon ? '#78350f' : '#064e3b'}
        stroke={activeColor}
        strokeWidth="1.3"
      />
      <text x="95" y="26.5" textAnchor="middle" fill="#f8fafc" fontSize="9.2" fontWeight="800">
        {fault !== 'none' ? 'PANNE ACTIVE !' : leftLabel}
      </text>
      <text x="446" y="26.5" textAnchor="end" fill="#cbd5e1" fontSize="9.2" fontWeight="700">
        {rightLabel}
      </text>
    </>
  );

  const VinBlock = (labelTop: string, val: string) => (
    <g transform="translate(46, 128)" filter={`url(#${pfx}-shadow)`}>
      <circle cx="0" cy="0" r="20" fill="#1e293b" stroke={fault !== 'none' ? '#ef4444' : '#fbbf24'} strokeWidth="2" />
      <text x="0" y="-3" textAnchor="middle" fill="#fde68a" fontSize="8.2" fontWeight="800">{labelTop}</text>
      <text x="0" y="9" textAnchor="middle" fill="#f8fafc" fontSize="8.4" fontWeight="700">{val}</text>
    </g>
  );

  if (id === 'buck') {
    return (
      <svg viewBox="0 0 460 226" className="w-full h-auto">
        <RealSmpsDefs prefix={pfx} />
        <rect x="4" y="4" width="452" height="218" rx="6" fill="#0b1d15" stroke={activeColor} strokeWidth="1.6" />
        {HeaderBar(isTon ? 'TON · CHARGE L' : 'TOFF · ROUE LIBRE', `V_in ${vin}V → V_out ${fmt(vout, 1)}V`)}

        {/* GND rail */}
        <line x1="46" y1="184" x2="416" y2="184" stroke="#64748b" strokeWidth="2.8" />
        {/* Input */}
        <line x1="46" y1="78" x2="46" y2="108" stroke={isTon || qShort ? activeColor : dim} strokeWidth="2.6" />
        <line x1="46" y1="148" x2="46" y2="184" stroke="#64748b" strokeWidth="2.6" />
        {VinBlock('V_in', `${vin}V`)}

        {/* Top rail from V_in through Q1 -> SW -> L -> C -> Load */}
        <line x1="46" y1="78" x2="104" y2="78" stroke={isTon || qShort ? activeColor : dim} strokeWidth="2.8" strokeDasharray={isTon || qShort ? '8 5' : 'none'} strokeDashoffset={dash} />
        <line x1="158" y1="78" x2="210" y2="78" stroke={activeColor} strokeWidth="2.8" strokeDasharray="8 5" strokeDashoffset={dash} />
        <line x1="292" y1="78" x2="416" y2="78" stroke={activeColor} strokeWidth="2.8" strokeDasharray="8 5" strokeDashoffset={dash} />
        <circle cx="186" cy="78" r="3.6" fill="#38bdf8" stroke="#0f172a" strokeWidth="0.9" />
        <circle cx="348" cy="78" r="3.2" fill="#34d399" />
        <circle cx="348" cy="184" r="3.2" fill="#94a3b8" />
        <circle cx="186" cy="184" r="3.2" fill="#94a3b8" />

        {/* Catch diode vertical path */}
        <line x1="186" y1="78" x2="186" y2="184" stroke={!isTon || dShort ? activeColor : dim} strokeWidth="2.4" strokeDasharray={!isTon || dShort ? '7 5' : 'none'} strokeDashoffset={dash} />
        <AxialDiode x={186} y={132} w={36} h={13} vertical bandSide="left" label="D1" fault={dShort} prefix={pfx} />
        {dShort && <ShortBadge x={186} y={160} />}

        {/* Output cap + Load */}
        <line x1="348" y1="78" x2="348" y2="184" stroke="#64748b" strokeWidth="2" />
        <ElectrolyticCap x={348} y={132} w={34} h={52} variant="lowesr" label="Low-ESR" sub="C_out" prefix={pfx} />
        <line x1="416" y1="78" x2="416" y2="184" stroke={activeColor} strokeWidth="2.2" />
        <AxialResistor x={416} y={132} w={40} h={14} vertical bands={['#10b981', '#0f172a', '#d97706', '#d4af37']} prefix={pfx} />
        <text x="416" y="66" textAnchor="middle" fill={qShort ? '#fca5a5' : '#6ee7b7'} fontSize="9.5" fontWeight="900">{fmt(vout, 1)}V</text>

        {/* Semi-realistic Q1 & Copper Inductor */}
        <MosfetTo220 x={131} y={76} scale={0.78} hot={qShort || isTon} label={qShort ? 'SHORT' : isTon ? 'ON' : 'OFF'} prefix={pfx} />
        {qShort && <ShortBadge x={131} y={114} />}
        <PowerInductor x={252} y={78} w={62} h={24} label={`L · ${fmt(iPeak, 1)}A`} activeColor={fault !== 'none' ? '#ef4444' : isTon ? '#fbbf24' : '#34d399'} prefix={pfx} />

        <text x="230" y="208" textAnchor="middle" fill={fault !== 'none' ? '#fca5a5' : '#cbd5e1'} fontSize="9.2" fontWeight="700">
          {qShort
            ? `DANGER : V_in (${vin} V) traverse Q1 directement vers la sortie !`
            : dShort
            ? 'D1 en court-circuit : entrée court-circuitée à la masse dès Q1 ON !'
            : isTon
            ? 'Boucle active : V_in → Q1 → L → C_out / Charge → GND'
            : 'Boucle roue libre : L → Charge → GND → D1 → L'}
        </text>
      </svg>
    );
  }

  if (id === 'boost' || id === 'pfc') {
    const isPfc = id === 'pfc';
    return (
      <svg viewBox="0 0 460 226" className="w-full h-auto">
        <RealSmpsDefs prefix={pfx} />
        <rect x="4" y="4" width="452" height="218" rx="6" fill="#0b1d15" stroke={activeColor} strokeWidth="1.6" />
        {HeaderBar(
          isPfc ? (isTon ? 'PFC · CHARGE L_PFC' : 'PFC · ÉLÉVATION 390V') : isTon ? 'TON · CHARGE BOBINE' : 'TOFF · ÉLÉVATION',
          isPfc ? `230VAC → ${fmt(vout, 0)}V DC` : `V_in ${vin}V → V_out ${fmt(vout, 1)}V`
        )}

        <line x1="46" y1="184" x2="416" y2="184" stroke="#64748b" strokeWidth="2.8" />
        <line x1="46" y1="78" x2="46" y2="108" stroke={activeColor} strokeWidth="2.6" />
        <line x1="46" y1="148" x2="46" y2="184" stroke="#64748b" strokeWidth="2.6" />
        {VinBlock(isPfc ? 'Pont ~' : 'V_in', isPfc ? `${vin}Vp` : `${vin}V`)}

        {/* Top rail: V_in -> L -> SW node -> Boost Diode -> C_out -> Load */}
        <line x1="46" y1="78" x2="216" y2="78" stroke={activeColor} strokeWidth="2.8" strokeDasharray="8 5" strokeDashoffset={dash} />
        <line x1="216" y1="78" x2="416" y2="78" stroke={!isTon || dShort ? activeColor : '#38bdf8'} strokeWidth="2.6" strokeDasharray={!isTon || dShort ? '8 5' : 'none'} strokeDashoffset={dash} />
        <line x1="216" y1="78" x2="216" y2="184" stroke={isTon || qShort ? activeColor : dim} strokeWidth="2.4" strokeDasharray={isTon || qShort ? '7 5' : 'none'} strokeDashoffset={dash} />
        <circle cx="216" cy="78" r="3.6" fill="#38bdf8" stroke="#0f172a" strokeWidth="0.9" />
        <circle cx="216" cy="184" r="3.2" fill="#94a3b8" />
        <circle cx="348" cy="78" r="3.2" fill="#34d399" />
        <circle cx="348" cy="184" r="3.2" fill="#94a3b8" />

        <PowerInductor x={132} y={78} w={68} h={24} label={isPfc ? 'L_PFC' : `L · ${fmt(iPeak, 1)}A`} activeColor={fault !== 'none' ? '#ef4444' : isTon ? '#fbbf24' : '#34d399'} prefix={pfx} />
        <MosfetTo220 x={216} y={132} scale={0.78} hot={qShort || isTon} label={qShort ? 'SHORT' : isTon ? 'ON' : 'OFF'} prefix={pfx} />
        {qShort && <ShortBadge x={216} y={168} />}

        <AxialDiode x={282} y={78} w={42} h={14} label={isPfc ? 'SiC' : 'D1'} fault={dShort} prefix={pfx} />
        {dShort && <ShortBadge x={282} y={56} />}

        <line x1="348" y1="78" x2="348" y2="184" stroke="#64748b" strokeWidth="2" />
        <ElectrolyticCap x={348} y={132} w={36} h={56} variant={isPfc ? 'bulk' : 'lowesr'} label={isPfc ? '450V' : 'C_out'} sub={isPfc ? 'Bulk' : 'Low-ESR'} prefix={pfx} />
        <line x1="416" y1="78" x2="416" y2="184" stroke={activeColor} strokeWidth="2.2" />
        <AxialResistor x={416} y={132} w={40} h={14} vertical bands={['#10b981', '#0f172a', '#d97706', '#d4af37']} prefix={pfx} />
        <text x="416" y="66" textAnchor="middle" fill={fault !== 'none' ? '#fca5a5' : '#6ee7b7'} fontSize="9.5" fontWeight="900">{fmt(vout, isPfc ? 0 : 1)}V</text>

        <text x="230" y="208" textAnchor="middle" fill={fault !== 'none' ? '#fca5a5' : '#cbd5e1'} fontSize="9.1" fontWeight="700">
          {qShort
            ? 'V_in court-circuité à la masse via la bobine L → fusible sauté !'
            : dShort
            ? 'Le condensateur de sortie se décharge violemment dans Q1 !'
            : isPfc
            ? isTon
              ? 'Q1 ON : courant sinusoïdal redressé charge L_PFC'
              : 'Q1 OFF : élévation douce du rail Bulk à ~390 V DC (cos φ ≈ 0,99)'
            : isTon
            ? 'TON : V_in → L → Q1 → GND (C_out alimente la charge seul)'
            : 'TOFF : V_in + V_L traversent D1 pour élever V_out'}
        </text>
      </svg>
    );
  }

  if (id === 'buck-boost') {
    return (
      <svg viewBox="0 0 460 226" className="w-full h-auto">
        <RealSmpsDefs prefix={pfx} />
        <rect x="4" y="4" width="452" height="218" rx="6" fill="#0b1d15" stroke={activeColor} strokeWidth="1.6" />
        {HeaderBar(isTon ? 'TON · CHARGE L' : 'TOFF · SORTIE NÉGATIVE', `+${vin}V → −${fmt(vout, 1)}V`)}

        <line x1="46" y1="184" x2="416" y2="184" stroke="#64748b" strokeWidth="2.8" />
        <line x1="46" y1="78" x2="46" y2="108" stroke={isTon || qShort ? activeColor : dim} strokeWidth="2.6" />
        <line x1="46" y1="148" x2="46" y2="184" stroke="#64748b" strokeWidth="2.6" />
        {VinBlock('V_in', `+${vin}V`)}

        <line x1="46" y1="78" x2="210" y2="78" stroke={isTon || qShort ? activeColor : dim} strokeWidth="2.8" strokeDasharray={isTon || qShort ? '8 5' : 'none'} strokeDashoffset={dash} />
        <line x1="210" y1="78" x2="210" y2="184" stroke={activeColor} strokeWidth="2.4" strokeDasharray="7 5" strokeDashoffset={dash} />
        <line x1="210" y1="78" x2="416" y2="78" stroke={!isTon || dShort ? activeColor : '#38bdf8'} strokeWidth="2.6" strokeDasharray={!isTon || dShort ? '8 5' : 'none'} strokeDashoffset={dash} />
        <circle cx="210" cy="78" r="3.6" fill="#38bdf8" />
        <circle cx="210" cy="184" r="3.2" fill="#94a3b8" />

        <MosfetTo220 x={128} y={76} scale={0.78} hot={qShort || isTon} label={qShort ? 'SHORT' : isTon ? 'ON' : 'OFF'} prefix={pfx} />
        {qShort && <ShortBadge x={128} y={114} />}
        <PowerInductor x={210} y={132} w={56} h={22} vertical activeColor={fault !== 'none' ? '#ef4444' : activeColor} prefix={pfx} />
        <text x="234" y="135" fill="#e2e8f0" fontSize="8.8" fontWeight="800">L</text>

        <AxialDiode x={282} y={78} w={42} h={14} bandSide="left" label="D1" fault={dShort} prefix={pfx} />
        {dShort && <ShortBadge x={282} y={56} />}

        <line x1="348" y1="78" x2="348" y2="184" stroke="#64748b" strokeWidth="2" />
        <ElectrolyticCap x={348} y={132} w={34} h={52} variant="vcc" label="C_out" sub="+ GND" prefix={pfx} />
        <line x1="416" y1="78" x2="416" y2="184" stroke={activeColor} strokeWidth="2.2" />
        <AxialResistor x={416} y={132} w={40} h={14} vertical bands={['#a855f7', '#0f172a', '#d97706', '#d4af37']} prefix={pfx} />
        <text x="416" y="66" textAnchor="middle" fill="#f472b6" fontSize="9.5" fontWeight="900">−{fmt(vout, 1)}V</text>

        <text x="230" y="208" textAnchor="middle" fill={fault !== 'none' ? '#fca5a5' : '#cbd5e1'} fontSize="9.1" fontWeight="700">
          {qShort
            ? 'Q1 en court-circuit : entrée connectée directement à la bobine vers GND !'
            : dShort
            ? 'D1 en court-circuit : rail négatif ramené vers l’entrée (condensateur détruit) !'
            : isTon
            ? 'TON : V_in → Q1 → L → GND (énergie stockée dans L)'
            : 'TOFF : L inverse la tension → le rail de sortie passe à −V_out'}
        </text>
      </svg>
    );
  }

  if (id === 'forward') {
    return (
      <svg viewBox="0 0 460 226" className="w-full h-auto">
        <RealSmpsDefs prefix={pfx} />
        <rect x="4" y="4" width="452" height="218" rx="6" fill="#0b1d15" stroke={activeColor} strokeWidth="1.6" />
        {HeaderBar(isTon ? 'TON · TRANSFERT DIRECT' : 'TOFF · ROUE LIBRE D2', `HT ${vin}V | 4kV | ${fmt(vout, 1)}V`)}

        {/* 4 kV barrier */}
        <rect x="210" y="40" width="10" height="156" rx="2" fill="#041910" stroke="#7dd3fc" strokeWidth="1" strokeDasharray="4 3" />

        {/* Primary side */}
        <line x1="34" y1="68" x2="180" y2="68" stroke="#f59e0b" strokeWidth="2.6" />
        <text x="22" y="64" fill="#fde68a" fontSize="8.8" fontWeight="800">+{vin}V</text>
        <line x1="34" y1="184" x2="180" y2="184" stroke="#64748b" strokeWidth="2.6" />
        <line x1="180" y1="138" x2="112" y2="138" stroke={isTon || qShort ? activeColor : dim} strokeWidth="2.4" />
        <line x1="112" y1="138" x2="112" y2="184" stroke={isTon || qShort ? activeColor : dim} strokeWidth="2.4" />
        {/* Primary reset diode hint */}
        <AxialResistor x={72} y={102} w={30} h={10} vertical bands={['#38bdf8', '#0f172a', '#ef4444', '#d4af37']} prefix={pfx} />
        <text x="54" y="104" textAnchor="end" fill="#7dd3fc" fontSize="6.6" fontWeight="700">Reset</text>
        <MosfetTo220 x={112} y={142} scale={0.72} hot={qShort || isTon} label={qShort ? 'SHORT' : isTon ? 'ON' : 'OFF'} prefix={pfx} />
        {qShort && <ShortBadge x={112} y={172} />}

        {/* Matching-dot Transformer */}
        <FlybackTransformer x={215} y={104} w={64} h={78} prefix={pfx} />
        <circle cx="176" cy="76" r="3" fill="#fde047" />
        <circle cx="254" cy="76" r="3" fill="#fde047" />

        {/* Secondary: D1 series -> SW -> D2 freewheel to GND -> L -> C -> Load */}
        <line x1="254" y1="68" x2="424" y2="68" stroke={activeColor} strokeWidth="2.6" strokeDasharray="8 5" strokeDashoffset={dash} />
        <line x1="254" y1="142" x2="424" y2="142" stroke="#64748b" strokeWidth="2.6" />
        <line x1="322" y1="68" x2="322" y2="142" stroke={!isTon || dShort ? activeColor : dim} strokeWidth="2.2" />
        <AxialDiode x={286} y={68} w={36} h={12} label="D1" fault={dShort} prefix={pfx} />
        <AxialDiode x={322} y={106} w={32} h={11} vertical bandSide="left" label="D2" fault={dShort} prefix={pfx} />
        {dShort && <ShortBadge x={304} y={48} />}
        <PowerInductor x={364} y={68} w={46} h={20} label="L" activeColor={fault !== 'none' ? '#ef4444' : '#34d399'} prefix={pfx} />
        <ElectrolyticCap x={392} y={106} w={26} h={42} variant="lowesr" label="C" prefix={pfx} />
        <line x1="424" y1="68" x2="424" y2="142" stroke={activeColor} strokeWidth="2.2" />
        <AxialResistor x={424} y={106} w={34} h={12} vertical bands={['#10b981', '#0f172a', '#d97706', '#d4af37']} prefix={pfx} />
        <text x="424" y="56" textAnchor="middle" fill="#6ee7b7" fontSize="9.2" fontWeight="900">{fmt(vout, 1)}V</text>

        <text x="230" y="208" textAnchor="middle" fill={fault !== 'none' ? '#fca5a5' : '#cbd5e1'} fontSize="9" fontWeight="700">
          {qShort
            ? 'Saturation noyau instantanée → fusible, Q1 et CI PWM détruits !'
            : dShort
            ? 'Court-circuit D1/D2 : surintensité primaire immédiate !'
            : isTon
            ? 'Points identiques : D1 transfère directement pendant TON vers la self L'
            : 'D2 assure la roue libre dans L ; le circuit Reset vide le noyau'}
        </text>
      </svg>
    );
  }

  if (id === 'half-bridge') {
    return (
      <svg viewBox="0 0 460 226" className="w-full h-auto">
        <RealSmpsDefs prefix={pfx} />
        <rect x="4" y="4" width="452" height="218" rx="6" fill="#0b1d15" stroke={activeColor} strokeWidth="1.6" />
        {HeaderBar(isTon ? 'Q1 HAUT ON · DEMI-OND +' : 'Q2 BAS ON · DEMI-OND −', `${vin}V → ${fmt(vout, 1)}V (ZVS)`)}

        <rect x="256" y="40" width="10" height="156" rx="2" fill="#041910" stroke="#7dd3fc" strokeWidth="1" strokeDasharray="4 3" />

        {/* Dual Half-Bridge Bus */}
        <line x1="36" y1="54" x2="100" y2="54" stroke="#f59e0b" strokeWidth="2.8" />
        <line x1="36" y1="184" x2="100" y2="184" stroke="#64748b" strokeWidth="2.8" />
        <text x="24" y="57" fill="#fde68a" fontSize="8" fontWeight="800">+{vin}V</text>
        <text x="24" y="187" fill="#94a3b8" fontSize="7.8" fontWeight="700">GND</text>
        <line x1="100" y1="54" x2="100" y2="184" stroke={qShort ? '#ef4444' : activeColor} strokeWidth="2.6" />

        <MosfetTo220 x={100} y={82} scale={0.68} hot={qShort || isTon} label={qShort ? 'SHORT' : 'Q1'} prefix={pfx} />
        <MosfetTo220 x={100} y={152} scale={0.68} hot={qShort || !isTon} label={qShort ? 'SHORT' : 'Q2'} prefix={pfx} />
        {qShort && <ShortBadge x={100} y={118} />}

        {/* Resonant Tank Cr + Lr */}
        <line x1="100" y1="118" x2="226" y2="118" stroke={activeColor} strokeWidth="2.6" strokeDasharray="7 5" strokeDashoffset={dash} />
        <circle cx="100" cy="118" r="3.4" fill="#38bdf8" />
        <CeramicDisc x={148} y={118} r={11} color="blue" label="Cr" prefix={pfx} />
        <PowerInductor x={192} y={118} w={42} h={18} label="Lr" activeColor={fault !== 'none' ? '#ef4444' : '#38bdf8'} prefix={pfx} />

        {/* Transformer + Dual Rectifier */}
        <FlybackTransformer x={261} y={114} w={62} h={78} prefix={pfx} />
        <line x1="298" y1="84" x2="416" y2="84" stroke={isTon || dShort ? activeColor : dim} strokeWidth="2.4" />
        <line x1="298" y1="142" x2="416" y2="142" stroke={!isTon || dShort ? activeColor : dim} strokeWidth="2.4" />
        <AxialDiode x={334} y={84} w={34} h={11} label="D1" fault={dShort} prefix={pfx} />
        <AxialDiode x={334} y={142} w={34} h={11} label="D2" fault={dShort} prefix={pfx} />
        {dShort && <ShortBadge x={334} y={113} />}
        <ElectrolyticCap x={386} y={114} w={28} h={46} variant="lowesr" label="C" prefix={pfx} />
        <line x1="416" y1="84" x2="416" y2="142" stroke={activeColor} strokeWidth="2.2" />
        <text x="416" y="72" textAnchor="middle" fill="#6ee7b7" fontSize="9.2" fontWeight="900">{fmt(vout, 1)}V</text>

        <text x="230" y="208" textAnchor="middle" fill={fault !== 'none' ? '#fca5a5' : '#cbd5e1'} fontSize="9" fontWeight="700">
          {qShort
            ? 'SHOOT-THROUGH Q1+Q2 sur 390 V → remplacer la paire Q1/Q2 + RG/RGS !'
            : dShort
            ? 'Déséquilibre secondaire : protection surintensité LLC déclenchée !'
            : 'Réservoir résonant Lr-Cr : commutation douce ZVS (rendement > 93 %)'}
        </text>
      </svg>
    );
  }

  // Flyback (semi-realistic)
  return (
    <svg viewBox="0 0 460 226" className="w-full h-auto">
      <RealSmpsDefs prefix={pfx} />
      <rect x="4" y="4" width="452" height="218" rx="6" fill="#0b1d15" stroke={activeColor} strokeWidth="1.6" />
      {HeaderBar(isTon ? 'TON · STOCKE PRIMA.' : 'TOFF · TRANSFERT SEC.', `HT ${vin}V | 4kV | BT ${fmt(vout, 1)}V`)}

      {/* 4 kV Barrier */}
      <rect x="224" y="40" width="12" height="156" rx="2" fill="#041910" stroke="#7dd3fc" strokeWidth="1" strokeDasharray="4 3" />

      {/* Primary */}
      <line x1="36" y1="74" x2="196" y2="74" stroke="#f59e0b" strokeWidth="2.8" strokeDasharray={isTon || qShort ? '8 5' : 'none'} strokeDashoffset={dash} />
      <text x="24" y="68" fill="#fde68a" fontSize="8.8" fontWeight="800">+{vin}V</text>
      <line x1="36" y1="184" x2="196" y2="184" stroke="#64748b" strokeWidth="2.6" />
      {/* RCD snubber */}
      <AxialResistor x={96} y={54} w={30} h={9} bands={['#eab308', '#a855f7', '#f97316', '#d4af37']} prefix={pfx} />
      <CeramicDisc x={132} y={54} r={8.5} color="blue" label="1n" prefix={pfx} />
      <AxialDiode x={164} y={54} w={26} h={9} bandSide="left" label="UF" prefix={pfx} />
      <line x1="196" y1="138" x2="108" y2="138" stroke={isTon || qShort ? activeColor : dim} strokeWidth="2.4" />
      <line x1="108" y1="138" x2="108" y2="184" stroke={isTon || qShort ? activeColor : dim} strokeWidth="2.4" />
      <MosfetTo220 x={108} y={136} scale={0.74} hot={qShort || isTon} label={qShort ? 'SHORT' : isTon ? 'ON' : 'OFF'} prefix={pfx} />
      {qShort && <ShortBadge x={108} y={168} />}
      <AxialResistor x={144} y={168} w={28} h={10} green bands={['#f97316', '#f97316', '#94a3b8', '#d4af37']} prefix={pfx} />

      {/* Flyback Yellow Transformer (opposing polarity dots) */}
      <FlybackTransformer x={230} y={108} w={66} h={82} prefix={pfx} />
      <circle cx="190" cy="78" r="3" fill="#fde047" />
      <circle cx="270" cy="134" r="3" fill="#34d399" />

      {/* Secondary */}
      <line x1="270" y1="74" x2="418" y2="74" stroke={!isTon || dShort ? activeColor : '#38bdf8'} strokeWidth="2.6" strokeDasharray={!isTon || dShort ? '8 5' : 'none'} strokeDashoffset={dash} />
      <line x1="270" y1="142" x2="418" y2="142" stroke="#64748b" strokeWidth="2.4" />
      <AxialDiode x={312} y={74} w={38} h={13} label="SCHOT." fault={dShort} prefix={pfx} />
      {dShort && <ShortBadge x={312} y={52} />}
      <ElectrolyticCap x={368} y={108} w={30} h={48} variant="lowesr" label="Low-ESR" prefix={pfx} />
      <line x1="418" y1="74" x2="418" y2="142" stroke={activeColor} strokeWidth="2.2" />
      <AxialResistor x={418} y={108} w={34} h={12} vertical bands={['#10b981', '#0f172a', '#d97706', '#d4af37']} prefix={pfx} />
      <text x="418" y="62" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontWeight="900">{fmt(vout, 1)}V</text>

      {/* White PC817 spanning 4 kV slot */}
      <line x1="196" y1="172" x2="368" y2="172" stroke="#fde047" strokeWidth="1.4" strokeDasharray="3 3" />
      <OptocouplerDip4 x={230} y={172} prefix={pfx} />

      <text x="230" y="208" textAnchor="middle" fill={fault !== 'none' ? '#fca5a5' : '#cbd5e1'} fontSize="9" fontWeight="700">
        {qShort
          ? 'Fusible sauté + souvent RG, R_CS et CI PWM détruits en cascade !'
          : dShort
          ? 'Court-circuit secondaire : le primaire passe en hiccup (tic-tic) !'
          : isTon
          ? 'Points inversés : primaire stocke l’énergie, Schottky bloquée'
          : 'Polarité inversée : Schottky conduit vers C_out, RCD écrête la fuite'}
      </text>
    </svg>
  );
};

export const SmpsTopologiesLab: React.FC<SmpsTopologiesLabProps> = ({ lang }) => {
  const [topoId, setTopoId] = useState<SmpsTopologyId>('buck');
  const [fault, setFault] = useState<TopoFault>('none');
  const topo: SmpsTopologyDef = useMemo(
    () => SMPS_TOPOLOGIES.find((t) => t.id === topoId) ?? SMPS_TOPOLOGIES[0],
    [topoId]
  );

  const [vin, setVin] = useState(topo.defaults.vin);
  const [dutyPct, setDutyPct] = useState(Math.round(topo.defaults.duty * 100));
  const [iout, setIout] = useState(topo.defaults.iout);
  const [turnsRatio, setTurnsRatio] = useState(topo.defaults.turnsRatio);
  const [playing, setPlaying] = useState(true);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    setVin(topo.defaults.vin);
    setDutyPct(Math.round(topo.defaults.duty * 100));
    setIout(topo.defaults.iout);
    setTurnsRatio(topo.defaults.turnsRatio);
    setFault('none');
  }, [topo.id, topo.defaults]);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setPhase((p) => (p + 0.03) % 100), 45);
    return () => window.clearInterval(id);
  }, [playing]);

  const d = Math.max(0.1, Math.min(0.85, dutyPct / 100));
  const cyclePos = phase % 1;
  const isTon = cyclePos < d;

  const calc = useMemo(() => {
    const lH = topo.defaults.inductanceUh * 1e-6;
    const fHz = topo.defaults.freqKhz * 1000;
    const tS = 1 / fHz;
    let vout = 0;
    let ilAvg = 0;
    let dIL = 0;
    let vdsMax = 0;

    if (topo.id === 'buck') {
      vout = d * vin;
      ilAvg = iout;
      dIL = ((vin - vout) * d * tS) / lH;
      vdsMax = vin;
    } else if (topo.id === 'boost' || topo.id === 'pfc') {
      vout = topo.id === 'pfc' ? Math.max(vin, Math.min(410, vin / Math.max(0.55, 1 - d))) : vin / (1 - d);
      ilAvg = iout / Math.max(0.15, 1 - d);
      dIL = (vin * d * tS) / lH;
      vdsMax = vout;
    } else if (topo.id === 'buck-boost') {
      vout = (vin * d) / (1 - d);
      ilAvg = iout / (1 - d);
      dIL = (vin * d * tS) / lH;
      vdsMax = vin + vout;
    } else if (topo.id === 'forward') {
      vout = vin * turnsRatio * d;
      ilAvg = iout;
      dIL = ((Math.max(1, vin * turnsRatio) - vout) * d * tS) / lH;
      vdsMax = vin * 2;
    } else if (topo.id === 'half-bridge') {
      vout = (vin / 2) * turnsRatio * (0.92 + 0.16 * d);
      ilAvg = iout;
      dIL = iout * 0.25;
      vdsMax = vin;
    } else {
      vout = vin * turnsRatio * (d / (1 - d));
      ilAvg = (iout * turnsRatio) / (1 - d);
      dIL = (vin * d * tS) / lH;
      vdsMax = vin + vout / Math.max(0.02, turnsRatio) + 60;
    }

    // Apply realistic fault distortion
    if (fault === 'mosfet_short') {
      if (topo.id === 'buck') vout = vin;
      else vout = 0;
      ilAvg = Math.max(ilAvg * 4, 15);
    } else if (fault === 'diode_short') {
      vout = 0;
      ilAvg = Math.max(ilAvg * 3.5, 12);
    }

    const iPeak = ilAvg + dIL / 2;
    const pOut = vout * iout;
    const eff =
      fault !== 'none'
        ? 0
        : topo.id === 'half-bridge'
        ? 94
        : topo.id === 'pfc'
        ? 96
        : topo.id === 'flyback'
        ? Math.max(76, 89 - iout * 1.4)
        : Math.max(82, 95 - iout * 1.2);
    return { vout, ilAvg, dIL, iPeak, vdsMax, pOut, eff };
  }, [topo.id, topo.defaults.inductanceUh, topo.defaults.freqKhz, vin, d, iout, turnsRatio, fault]);

  const { vPts, iPts } = useMemo(() => {
    const vArr: [number, number][] = [];
    const iArr: [number, number][] = [];
    const steps = 80;
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * 2;
      const c = t % 1;
      const x = 22 + (i / steps) * 396;
      if (fault !== 'none') {
        vArr.push([x, fault === 'mosfet_short' ? 58 : 24 + (i % 4 < 2 ? 4 : 0)]);
        iArr.push([x, 82 + Math.sin(t * 25) * 4]);
      } else {
        const vHi = c < d ? 0 : 1;
        const iFrac = c < d ? c / d : 1 - (c - d) / (1 - d);
        vArr.push([x, vHi ? 24 : 58]);
        iArr.push([x, 120 - (0.25 + iFrac * 0.65) * 44]);
      }
    }
    return { vPts: vArr, iPts: iArr };
  }, [d, fault]);

  const toPath = (pts: [number, number][]) =>
    pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');

  const cursorX = 22 + cyclePos * 198;
  const hasTurnsRatio = topo.id === 'flyback' || topo.id === 'forward' || topo.id === 'half-bridge';

  return (
    <div className="flex flex-col gap-5">
      {/* Topology Selector Bar (7 topologies) */}
      <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-7 gap-2.5">
        {SMPS_TOPOLOGIES.map((t) => {
          const active = t.id === topoId;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTopoId(t.id)}
              className={`riso-card text-start p-3 cursor-pointer transition-all ${
                active
                  ? 'riso-shadow-green border-[#00875A] dark:border-emerald-400 bg-emerald-50/70 dark:bg-emerald-950/30'
                  : 'hover:border-[#0078BF]'
              }`}
            >
              <div className="text-[9.5px] font-mono-num font-bold uppercase text-[#00875A] dark:text-emerald-400">
                {t.isolated ? tr(lang, 'Isolée 4 kV', 'معزولة', 'Isolated') : tr(lang, 'Non isolée', 'غير معزولة', 'Non-isol.')}
              </div>
              <div className="text-xs font-extrabold text-[#0078BF] dark:text-sky-100 mt-0.5 leading-tight">{t.title[lang]}</div>
              <div className="text-[10px] font-mono-num text-slate-600 dark:text-slate-300 mt-1 truncate" dir="ltr">{t.formula}</div>
            </button>
          );
        })}
      </div>

      {/* Main Live Workbench */}
      <div className="riso-card riso-shadow-blue p-4 md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0078BF]/25 dark:border-sky-400/25 pb-4">
          <div>
            <h3 className="text-xl font-extrabold text-[#0078BF] dark:text-sky-100">{topo.title[lang]}</h3>
            <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300 mt-0.5">
              {topo.subtitle[lang]} · <span className="font-mono-num font-bold text-[#00875A] dark:text-emerald-400" dir="ltr">{topo.formula}</span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {/* Fault Mode Controls */}
            {([
              { id: 'none' as const, label: tr(lang, 'Sain', 'سليم', 'Healthy') },
              { id: 'mosfet_short' as const, label: tr(lang, 'Q1 court-circuit', 'قِصر Q1', 'Q1 Short') },
              { id: 'diode_short' as const, label: tr(lang, 'Diode court-circuit', 'قِصر الدايود', 'Diode Short') },
            ]).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFault(f.id)}
                className={`px-2.5 py-1.5 text-xs font-extrabold border cursor-pointer transition-colors ${
                  fault === f.id
                    ? f.id === 'none'
                      ? 'bg-[#00875A] text-white border-[#006B47]'
                      : 'bg-rose-600 text-white border-rose-700'
                    : 'bg-white dark:bg-[#091524] text-slate-700 dark:text-slate-200 border-[#0078BF]/30'
                }`}
              >
                {f.label}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="px-3 py-1.5 text-xs font-bold border border-[#0078BF] bg-[#0078BF] text-white flex items-center gap-1.5 cursor-pointer"
            >
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{playing ? tr(lang, 'Pause', 'إيقاف', 'Pause') : tr(lang, 'Animer', 'تشغيل', 'Play')}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setPhase(d * 0.45);
              }}
              className={`px-2.5 py-1.5 text-xs font-bold border cursor-pointer flex items-center gap-1 ${
                !playing && isTon
                  ? 'border-amber-500 bg-amber-500 text-slate-950'
                  : 'border-amber-400 text-amber-700 dark:text-amber-300 bg-white dark:bg-[#091524]'
              }`}
            >
              <SkipForward className="w-3 h-3" />
              <span>TON</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setPhase(d + (1 - d) * 0.5);
              }}
              className={`px-2.5 py-1.5 text-xs font-bold border cursor-pointer flex items-center gap-1 ${
                !playing && !isTon
                  ? 'border-emerald-500 bg-emerald-600 text-white'
                  : 'border-emerald-400 text-emerald-700 dark:text-emerald-300 bg-white dark:bg-[#091524]'
              }`}
            >
              <SkipForward className="w-3 h-3" />
              <span>TOFF</span>
            </button>
          </div>
        </div>

        {fault !== 'none' && (
          <div className="mt-4 p-3 border-2 border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-100 text-xs md:text-sm flex items-start gap-2.5">
            <ShieldAlert className="w-5 h-5 shrink-0 text-rose-600 dark:text-rose-400 mt-0.5" />
            <span>
              <strong>{fault === 'mosfet_short' ? tr(lang, 'MOSFET Q1 en court-circuit :', 'قِصر Q1:', 'Shorted MOSFET Q1:') : tr(lang, 'Diode en court-circuit :', 'قِصر الدايود:', 'Shorted Diode:')}</strong>{' '}
              {fault === 'mosfet_short' ? topo.mosfetShortEffect[lang] : topo.diodeShortEffect[lang]}
            </span>
          </div>
        )}

        <div className="mt-5 grid grid-cols-1 xl:grid-cols-[1.22fr_0.78fr] gap-5">
          {/* Left: Semi-Realistic Live Schematic + Dual Oscilloscope */}
          <div className="flex flex-col gap-4">
            <div dir="ltr">
              <TopologySchematicSvg
                id={topo.id}
                isTon={isTon}
                phase={phase}
                vin={vin}
                vout={calc.vout}
                iPeak={calc.iPeak}
                fault={fault}
              />
            </div>

            <div className="border border-[#0078BF]/30 dark:border-sky-400/30 bg-[#060f1a] p-2.5 rounded-[3px]" dir="ltr">
              <div className="flex items-center justify-between text-[10px] font-mono-num mb-1 px-1">
                <span className="text-amber-300 font-bold">
                  CH1 · V_DS(Q1) {fault === 'mosfet_short' ? '= 0 V (SHORT)' : `max ${fmt(calc.vdsMax, 0)} V`}
                </span>
                <span className={fault !== 'none' ? 'text-rose-400 font-bold' : 'text-emerald-300 font-bold'}>
                  CH2 · I_L {fault !== 'none' ? 'SURINTENSITÉ !' : `(ΔI=${fmt(calc.dIL, 2)} A · I_pk=${fmt(calc.iPeak, 2)} A)`}
                </span>
              </div>
              <svg viewBox="0 0 440 132" className="w-full h-auto">
                <rect x="20" y="10" width="400" height="58" fill="#0b1726" stroke="#1e293b" />
                <rect x="20" y="72" width="400" height="52" fill="#0b1726" stroke="#1e293b" />
                <path d={toPath(vPts)} fill="none" stroke={fault === 'mosfet_short' ? '#ef4444' : '#fbbf24'} strokeWidth="2.2" />
                <path d={toPath(iPts)} fill="none" stroke={fault !== 'none' ? '#ef4444' : '#34d399'} strokeWidth="2.2" />
                <line x1={cursorX} y1="10" x2={cursorX} y2="124" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 3" />
                <text x="24" y="21" fill="#fde68a" fontSize="8">V_DS</text>
                <text x="24" y="83" fill={fault !== 'none' ? '#fca5a5' : '#6ee7b7'} fontSize="8">I_L</text>
              </svg>
            </div>
          </div>

          {/* Right: Sliders + Telemetry + Phase Explanation */}
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              <div className={`p-2.5 border ${fault !== 'none' ? 'border-rose-500 bg-rose-50/70 dark:bg-rose-950/30' : 'border-[#00875A]/40 bg-emerald-50/50 dark:bg-emerald-950/25'}`}>
                <div className="text-[10px] font-mono-num font-bold text-[#00875A] dark:text-emerald-400">V_out</div>
                <div className="text-lg font-mono-num font-extrabold text-[#005892] dark:text-sky-100" dir="ltr">
                  {topo.id === 'buck-boost' && fault === 'none' ? '−' : ''}{fmt(calc.vout, 1)} V
                </div>
              </div>
              <div className="p-2.5 border border-[#0078BF]/35 bg-white dark:bg-[#091524]">
                <div className="text-[10px] font-mono-num font-bold text-[#0078BF] dark:text-sky-400">I_L moy</div>
                <div className={`text-lg font-mono-num font-extrabold ${fault !== 'none' ? 'text-rose-600 dark:text-rose-400' : 'text-[#005892] dark:text-sky-100'}`} dir="ltr">
                  {fault !== 'none' ? `>${fmt(calc.ilAvg, 0)}` : fmt(calc.ilAvg, 2)} A
                </div>
              </div>
              <div className="p-2.5 border border-amber-400/50 bg-amber-50/50 dark:bg-amber-950/25">
                <div className="text-[10px] font-mono-num font-bold text-amber-700 dark:text-amber-300">V_DS max</div>
                <div className="text-lg font-mono-num font-extrabold text-amber-800 dark:text-amber-200" dir="ltr">
                  {fmt(calc.vdsMax, 0)} V
                </div>
              </div>
              <div className="p-2.5 border border-[#0078BF]/30 bg-white dark:bg-[#091524]">
                <div className="text-[10px] font-mono-num font-bold text-slate-500">I_pk</div>
                <div className="text-base font-mono-num font-bold text-slate-800 dark:text-slate-100" dir="ltr">
                  {fmt(calc.iPeak, 2)} A
                </div>
              </div>
              <div className="p-2.5 border border-[#0078BF]/30 bg-white dark:bg-[#091524]">
                <div className="text-[10px] font-mono-num font-bold text-slate-500">P_out</div>
                <div className="text-base font-mono-num font-bold text-slate-800 dark:text-slate-100" dir="ltr">
                  {fmt(calc.pOut, 1)} W
                </div>
              </div>
              <div className="p-2.5 border border-[#0078BF]/30 bg-white dark:bg-[#091524]">
                <div className="text-[10px] font-mono-num font-bold text-slate-500">η est.</div>
                <div className="text-base font-mono-num font-bold text-[#00875A] dark:text-emerald-400" dir="ltr">
                  {fmt(calc.eff, 0)} %
                </div>
              </div>
            </div>

            <div className="p-3.5 border border-[#0078BF]/25 dark:border-sky-400/25 bg-white/80 dark:bg-[#091524] flex flex-col gap-3">
              <label className="flex flex-col gap-1">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-[#005892] dark:text-sky-200">{tr(lang, 'Tension d’entrée V_in', 'جهد الدخل V_in', 'Input voltage V_in')}</span>
                  <span className="font-mono-num text-[#00875A] dark:text-emerald-400" dir="ltr">{vin} V</span>
                </div>
                <input type="range" min={topo.vinRange[0]} max={topo.vinRange[1]} step={1} value={vin} onChange={(e) => setVin(Number(e.target.value))} className="accent-[#0078BF] cursor-pointer" />
              </label>

              <label className="flex flex-col gap-1">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-[#005892] dark:text-sky-200">{tr(lang, 'Rapport cyclique D', 'نسبة التشغيل D', 'Duty cycle D')}</span>
                  <span className="font-mono-num text-amber-600 dark:text-amber-400" dir="ltr">{dutyPct} %</span>
                </div>
                <input type="range" min={10} max={85} step={1} value={dutyPct} onChange={(e) => setDutyPct(Number(e.target.value))} className="accent-amber-500 cursor-pointer" />
              </label>

              <label className="flex flex-col gap-1">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-[#005892] dark:text-sky-200">{tr(lang, 'Courant de charge I_out', 'تيار الحمل I_out', 'Load current I_out')}</span>
                  <span className="font-mono-num text-[#00875A] dark:text-emerald-400" dir="ltr">{fmt(iout, 1)} A</span>
                </div>
                <input type="range" min={0.2} max={5.0} step={0.1} value={iout} onChange={(e) => setIout(Number(e.target.value))} className="accent-[#00875A] cursor-pointer" />
              </label>

              {hasTurnsRatio && (
                <label className="flex flex-col gap-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-[#005892] dark:text-sky-200">{tr(lang, 'Rapport de spires N_s / N_p', 'نسبة اللفات N_s / N_p', 'Turns ratio N_s / N_p')}</span>
                    <span className="font-mono-num text-sky-600 dark:text-sky-400" dir="ltr">{fmt(turnsRatio, 2)}</span>
                  </div>
                  <input type="range" min={0.03} max={0.25} step={0.01} value={turnsRatio} onChange={(e) => setTurnsRatio(Number(e.target.value))} className="accent-sky-500 cursor-pointer" />
                </label>
              )}
            </div>

            <div className={`p-3 border text-xs md:text-sm ${isTon ? 'border-amber-400 bg-amber-50/70 dark:bg-amber-950/30' : 'border-emerald-400 bg-emerald-50/70 dark:bg-emerald-950/30'}`}>
              <div className="font-extrabold mb-1 text-slate-900 dark:text-slate-100">
                {isTon ? 'TON (Q1 ON)' : 'TOFF (Q1 OFF)'}
              </div>
              <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                {isTon ? topo.tonSummary[lang] : topo.toffSummary[lang]}
              </p>
            </div>
          </div>
        </div>

        {/* Bench Troubleshooting Strip */}
        <div className="mt-5 pt-4 border-t border-[#0078BF]/25 dark:border-sky-400/25 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3 text-xs">
          <div className="p-3 border border-[#0078BF]/25 bg-white/75 dark:bg-[#091524]">
            <div className="font-extrabold text-[#0078BF] dark:text-sky-300 flex items-center gap-1.5 mb-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{tr(lang, 'Applications réelles', 'تطبيقات عملية', 'Real-world uses')}</span>
            </div>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{topo.realApps[lang]}</p>
          </div>
          <div className="p-3 border border-rose-400/50 bg-rose-50/50 dark:bg-rose-950/20">
            <div className="font-extrabold text-rose-700 dark:text-rose-300 flex items-center gap-1.5 mb-1">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>{tr(lang, 'Si Q1 en court-circuit', 'عند قِصر Q1', 'If MOSFET shorts')}</span>
            </div>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{topo.mosfetShortEffect[lang]}</p>
          </div>
          <div className="p-3 border border-amber-400/50 bg-amber-50/50 dark:bg-amber-950/20">
            <div className="font-extrabold text-amber-800 dark:text-amber-300 flex items-center gap-1.5 mb-1">
              <Wrench className="w-3.5 h-3.5" />
              <span>{tr(lang, 'Si diode en court-circuit', 'عند قِصر الدايود', 'If diode shorts')}</span>
            </div>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{topo.diodeShortEffect[lang]}</p>
          </div>
          <div className="p-3 border border-[#00875A]/45 bg-emerald-50/50 dark:bg-emerald-950/20">
            <div className="font-extrabold text-[#00875A] dark:text-emerald-300 flex items-center gap-1.5 mb-1">
              <Gauge className="w-3.5 h-3.5" />
              <span>{tr(lang, '1ère mesure à faire', 'أول قياس عملي', 'First check')}</span>
            </div>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{topo.firstCheck[lang]}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
