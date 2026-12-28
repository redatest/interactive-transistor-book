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
  <g transform={`translate(${x}, ${y})`} className="smps-dark-part">
    <rect x="-22" y="-8" width="44" height="16" rx="3" fill="#dc2626" stroke="#fde047" strokeWidth="1.2" />
    <text x="0" y="3" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="900">SHORT!</text>
  </g>
);

/** Dedicated semi-realistic N-ch MOSFET block (D top, S bottom, G left + internal body diode). */
const PowerMosfetUnit: React.FC<{
  x: number;
  y: number;
  tag?: string;
  rating?: string;
  on: boolean;
  shorted: boolean;
  activeColor: string;
  prefix: string;
}> = ({ x, y, tag = 'Q1', rating = '650V · 8A', on, shorted, activeColor, prefix }) => {
  const strokeCol = shorted ? '#ef4444' : on ? activeColor : '#64748b';
  const chCol = shorted ? '#fca5a5' : on ? activeColor : '#94a3b8';
  return (
    <g
      transform={`translate(${x}, ${y})`}
      filter={shorted ? `url(#${prefix}-glow-red)` : `url(#${prefix}-shadow)`}
    >
      {/* Brushed metal heatsink tab peek behind top (Drain) */}
      <rect x="-17" y="-27" width="34" height="8" rx="1.5" fill={`url(#${prefix}-metal)`} stroke="#475569" strokeWidth="0.8" />
      <circle cx="0" cy="-23.5" r="2" fill="#0b1d15" />

      {/* Epoxy package body */}
      <g className="smps-dark-part">
        <rect
          x="-26"
          y="-21"
          width="52"
          height="42"
          rx="3"
          fill={shorted ? '#450a0a' : '#0f1c2e'}
          stroke={strokeCol}
          strokeWidth={on || shorted ? 1.8 : 1.1}
        />

        {/* Active state subtle corner glow */}
        {on && !shorted && (
          <rect x="-24" y="-19" width="48" height="38" rx="2" fill={activeColor} opacity="0.1" />
        )}

        {/* Gate (left) */}
        <line x1="-26" y1="0" x2="-14" y2="0" stroke={shorted ? '#fca5a5' : on ? activeColor : '#94a3b8'} strokeWidth="1.8" />
        <line x1="-14" y1="-10" x2="-14" y2="10" stroke={chCol} strokeWidth="2" />

        {/* Enhancement-mode channel segments */}
        <line x1="-9.5" y1="-11" x2="-9.5" y2="-5.5" stroke={chCol} strokeWidth="2" />
        <line x1="-9.5" y1="-2.8" x2="-9.5" y2="2.8" stroke={chCol} strokeWidth="2" />
        <line x1="-9.5" y1="5.5" x2="-9.5" y2="11" stroke={chCol} strokeWidth="2" />

        {/* Drain (top -> channel top) */}
        <line x1="0" y1="-21" x2="0" y2="-8.2" stroke={chCol} strokeWidth="1.9" />
        <line x1="0" y1="-8.2" x2="-9.5" y2="-8.2" stroke={chCol} strokeWidth="1.7" />

        {/* Source (bottom -> channel bottom + substrate tie) */}
        <line x1="0" y1="21" x2="0" y2="8.2" stroke={chCol} strokeWidth="1.9" />
        <line x1="0" y1="8.2" x2="-9.5" y2="8.2" stroke={chCol} strokeWidth="1.7" />
        <line x1="0" y1="8.2" x2="0" y2="0" stroke={chCol} strokeWidth="1.4" />
        <line x1="0" y1="0" x2="-7" y2="0" stroke={chCol} strokeWidth="1.4" />
        <polygon points="-9,0 -4.8,-2.4 -4.8,2.4" fill={chCol} />

        {/* Internal anti-parallel body diode (S -> D) */}
        <line x1="0" y1="-15" x2="14" y2="-15" stroke="#94a3b8" strokeWidth="1.2" />
        <line x1="0" y1="15" x2="14" y2="15" stroke="#94a3b8" strokeWidth="1.2" />
        <line x1="14" y1="-15" x2="14" y2="15" stroke="#94a3b8" strokeWidth="1.2" />
        <polygon points="9.8,4 18.2,4 14,-3.2" fill={shorted ? '#ef4444' : '#38bdf8'} stroke="#0f172a" strokeWidth="0.6" />
        <line x1="9.6" y1="-3.5" x2="18.4" y2="-3.5" stroke="#e2e8f0" strokeWidth="1.4" />

        {/* Short-circuit X flash */}
        {shorted && (
          <line x1="-18" y1="-14" x2="18" y2="14" stroke="#fde047" strokeWidth="2.2" strokeDasharray="3 2" />
        )}
      </g>

      {/* Pin labels */}
      <text x="-31.5" y="-4" textAnchor="end" fill="#fde047" fontSize="6.6" fontWeight="900">G</text>
      <text x="5.5" y="-23.5" fill="#f8fafc" fontSize="6.5" fontWeight="900">D</text>
      <text x="5.5" y="28.5" fill="#6ee7b7" fontSize="6.5" fontWeight="900">S</text>

      {/* External crisp tag + ON/OFF pill on right of package */}
      <g className="smps-dark-part">
        <rect
          x="30"
          y="-11"
          width="38"
          height="20"
          rx="2.5"
          fill={shorted ? '#7f1d1d' : on ? (tag === 'Q2' ? '#064e3b' : '#78350f') : '#0f172a'}
          stroke={strokeCol}
          strokeWidth="1"
        />
        <text x="49" y="-2" textAnchor="middle" fill="#f8fafc" fontSize="7" fontWeight="900">{tag}</text>
        <text x="49" y="6.2" textAnchor="middle" fill={shorted ? '#fde047' : on ? activeColor : '#94a3b8'} fontSize="6.4" fontWeight="800">
          {shorted ? 'SHORT!' : on ? 'ON' : 'OFF'}
        </text>
      </g>
      <text x="49" y="17" textAnchor="middle" fill="#7dd3fc" fontSize="5.2" fontWeight="700">{rating}</text>
    </g>
  );
};

const TopologySchematicSvg: React.FC<{
  id: SmpsTopologyId;
  lang: Lang;
  isTon: boolean;
  phase: number;
  vin: number;
  vout: number;
  iPeak: number;
  fault: TopoFault;
}> = ({ id, lang, isTon, phase, vin, vout, iPeak, fault }) => {
  const dash = -(phase * 46) % 200;
  const qShort = fault === 'mosfet_short';
  const dShort = fault === 'diode_short';
  const activeColor = fault !== 'none' ? '#ef4444' : isTon ? '#fbbf24' : '#34d399';
  const dim = '#475569';
  const pfx = `topo-${id}`;

  const HeaderBar = (leftLabel: string, rightLabel: string) => (
    <>
      <g className="smps-dark-part">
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
      </g>
      <text x="446" y="26.5" textAnchor="end" fill="#cbd5e1" fontSize="9.2" fontWeight="700">
        {rightLabel}
      </text>
    </>
  );

  const VinBlock = (labelTop: string, val: string) => (
    <g transform="translate(46, 128)" filter={`url(#${pfx}-shadow)`} className="smps-dark-part">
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
    const q1On = isTon && !qShort;
    const q1Color = '#fbbf24';
    return (
      <svg viewBox="0 0 460 264" className="w-full h-auto">
        <RealSmpsDefs prefix={pfx} />
        <rect x="4" y="4" width="452" height="256" rx="6" fill="#0b1d15" stroke={activeColor} strokeWidth="1.6" />
        {HeaderBar(
          isPfc
            ? isTon
              ? tr(lang, 'PFC · Q1 ON (CHARGE L)', 'PFC · Q1 مغلق', 'PFC · Q1 ON (CHARGE L)')
              : tr(lang, 'PFC · ÉLÉVATION 390V', 'PFC · رفع 390V', 'PFC · BOOST TO 390V')
            : isTon
            ? tr(lang, 'TON · Q1 ON (CHARGE L)', 'TON · شحن الملف', 'TON · Q1 ON (CHARGE L)')
            : tr(lang, 'TOFF · ÉLÉVATION D1', 'TOFF · رفع الجهد', 'TOFF · BOOST VIA D1'),
          isPfc ? `230VAC → ${fmt(vout, 0)}V DC` : `V_in ${vin}V → V_out ${fmt(vout, 1)}V`
        )}

        {/* GND rail */}
        <line x1="36" y1="224" x2="424" y2="224" stroke="#64748b" strokeWidth="2.8" />
        <text x="36" y="236" textAnchor="middle" fill="#94a3b8" fontSize="6.6" fontWeight="800">GND</text>

        {/* Input Source */}
        <line x1="36" y1="70" x2="36" y2="112" stroke={activeColor} strokeWidth="2.6" />
        <line x1="36" y1="152" x2="36" y2="224" stroke="#64748b" strokeWidth="2.6" />
        <g transform="translate(36, 132)" filter={`url(#${pfx}-shadow)`} className="smps-dark-part">
          <circle cx="0" cy="0" r="20" fill="#1e293b" stroke={fault !== 'none' ? '#ef4444' : '#fbbf24'} strokeWidth="2" />
          <text x="0" y="-3" textAnchor="middle" fill="#fde68a" fontSize="7.6" fontWeight="800">{isPfc ? 'Pont ~' : 'V_in'}</text>
          <text x="0" y="9" textAnchor="middle" fill="#f8fafc" fontSize="7.8" fontWeight="700">{isPfc ? `${vin}Vp` : `${vin}V`}</text>
        </g>

        {/* Top Power Rail: V_in -> L -> SW node -> Boost Diode -> C_out -> Load */}
        <line x1="36" y1="70" x2="218" y2="70" stroke={activeColor} strokeWidth="2.8" strokeDasharray="8 5" strokeDashoffset={dash} />
        <line x1="218" y1="70" x2="424" y2="70" stroke={!isTon || dShort ? activeColor : '#38bdf8'} strokeWidth="2.6" strokeDasharray={!isTon || dShort ? '8 5' : 'none'} strokeDashoffset={dash} />
        <PowerInductor x={126} y={70} w={66} h={22} label={isPfc ? 'L_PFC' : `L · ${fmt(iPeak, 1)}A`} activeColor={fault !== 'none' ? '#ef4444' : isTon ? '#fbbf24' : '#34d399'} prefix={pfx} />

        {/* SW Node to Q1 Drain */}
        <line x1="218" y1="70" x2="218" y2="109" stroke={qShort ? '#ef4444' : q1On ? q1Color : '#64748b'} strokeWidth="2.8" strokeDasharray={q1On || qShort ? '6 4' : 'none'} strokeDashoffset={dash} />
        <circle cx="218" cy="70" r="4" fill="#38bdf8" stroke="#0b1d15" strokeWidth="1" />
        <text x="218" y="59" textAnchor="middle" fill="#7dd3fc" fontSize="6.8" fontWeight="900">SW</text>

        {/* Q1 Source -> Current-Sense Shunt R_CS -> GND */}
        <line x1="218" y1="151" x2="218" y2="224" stroke={qShort ? '#ef4444' : q1On ? q1Color : '#64748b'} strokeWidth="2.6" strokeDasharray={q1On || qShort ? '6 4' : 'none'} strokeDashoffset={dash} />
        <AxialResistor x={218} y={196} w={22} h={8.5} vertical green bands={['#f97316', '#f97316', '#94a3b8', '#d4af37']} prefix={pfx} />
        <text x="228" y="198" fill="#6ee7b7" fontSize="6" fontWeight="800">R_CS</text>
        <circle cx="218" cy="224" r="2.8" fill="#94a3b8" />

        {/* PWM / PFC Controller IC + RG + RGS + CS feedback */}
        <g className="smps-dark-part">
          <rect x="74" y="114" width="42" height="74" rx="2.5" fill={`url(#${pfx}-epoxy)`} stroke={qShort ? '#ef4444' : '#38bdf8'} strokeWidth="1.2" />
          <circle cx="80" cy="120" r="1.8" fill="#64748b" />
          <text x="95" y="142" textAnchor="middle" fill="#e2e8f0" fontSize="6.8" fontWeight="900">{isPfc ? 'PFC IC' : 'PWM IC'}</text>
          <text x="95" y="152" textAnchor="middle" fill="#93c5fd" fontSize="5.4" fontWeight="700">{isPfc ? 'CRM' : 'Boost'}</text>
          <text x="113" y="132" textAnchor="end" fill={q1On ? q1Color : '#94a3b8'} fontSize="5.4" fontWeight="900">DRV</text>
          <text x="113" y="178" textAnchor="end" fill="#6ee7b7" fontSize="5.4" fontWeight="900">CS</text>
        </g>
        <line x1="95" y1="188" x2="95" y2="224" stroke="#64748b" strokeWidth="1.5" />
        <circle cx="95" cy="224" r="2.2" fill="#94a3b8" />

        {/* DRV -> RG -> Q1 Gate */}
        <line
          x1="116"
          y1="130"
          x2="192"
          y2="130"
          stroke={qShort ? '#ef4444' : q1On ? q1Color : '#475569'}
          strokeWidth={q1On || qShort ? 2.1 : 1.5}
          strokeDasharray={q1On ? '5 3' : 'none'}
          strokeDashoffset={dash}
        />
        <AxialResistor x={144} y={130} w={22} h={7.5} bands={['#ef4444', '#ef4444', '#0f172a', '#d4af37']} prefix={pfx} />
        <text x="144" y="122" textAnchor="middle" fill="#fde68a" fontSize="5.8" fontWeight="800">RG</text>

        {/* RGS Gate-to-Source pull-down (zero crossing with CS!) */}
        <polyline points="168,130 168,164 218,164" fill="none" stroke="#94a3b8" strokeWidth="1.3" />
        <AxialResistor x={168} y={147} w={17} h={6.5} vertical bands={['#78350f', '#0f172a', '#f97316', '#d4af37']} prefix={pfx} />
        <text x="162" y="149" textAnchor="end" fill="#cbd5e1" fontSize="5.4" fontWeight="800">RGS</text>
        <circle cx="168" cy="130" r="2" fill="#e2e8f0" />
        <circle cx="218" cy="164" r="2.1" fill="#e2e8f0" />

        {/* CS current-sense feedback line from top of R_CS shunt back to controller */}
        <line x1="218" y1="176" x2="116" y2="176" stroke="#34d399" strokeWidth="1.3" strokeDasharray="3 3" />
        <circle cx="218" cy="176" r="2.2" fill="#34d399" />

        {/* Semi-realistic N-ch MOSFET Q1 with internal body diode */}
        <PowerMosfetUnit
          x={218}
          y={130}
          tag="Q1"
          rating={isPfc ? '600V · PFC' : 'Low RDS'}
          on={q1On}
          shorted={qShort}
          activeColor={q1Color}
          prefix={pfx}
        />
        {qShort && <ShortBadge x={218} y={91} />}

        {/* Boost Diode + Output Filter Cap + Load */}
        <AxialDiode x={294} y={70} w={40} h={13} label={isPfc ? 'SiC' : 'D1'} fault={dShort} prefix={pfx} />
        {dShort && <ShortBadge x={294} y={48} />}
        <line x1="364" y1="70" x2="364" y2="224" stroke="#64748b" strokeWidth="2" />
        <ElectrolyticCap x={364} y={147} w={34} h={58} variant={isPfc ? 'bulk' : 'lowesr'} label={isPfc ? '450V' : 'C_out'} sub={isPfc ? 'Bulk' : 'Low-ESR'} prefix={pfx} />
        <circle cx="364" cy="70" r="3" fill="#34d399" />
        <circle cx="364" cy="224" r="3" fill="#94a3b8" />
        <line x1="424" y1="70" x2="424" y2="224" stroke={activeColor} strokeWidth="2.2" />
        <AxialResistor x={424} y={147} w={40} h={14} vertical bands={['#10b981', '#0f172a', '#d97706', '#d4af37']} prefix={pfx} />
        <text x="424" y="58" textAnchor="middle" fill={fault !== 'none' ? '#fca5a5' : '#6ee7b7'} fontSize="9.5" fontWeight="900">{fmt(vout, isPfc ? 0 : 1)}V</text>

        {/* Bottom Caption */}
        <text x="230" y="249" textAnchor="middle" fill={fault !== 'none' ? '#fca5a5' : '#cbd5e1'} fontSize="8.8" fontWeight="700">
          {qShort
            ? tr(
                lang,
                'V_in court-circuité à GND via L et R_CS → contrôler Q1, RG, RGS, R_CS et fusible !',
                'قِصر V_in نحو الأرضي عبر L و R_CS ← افحص Q1 و RG و RGS و R_CS!',
                'V_in shorted to GND through L & R_CS → check Q1, RG, RGS, R_CS & fuse!'
              )
            : dShort
            ? tr(
                lang,
                'Diode D1/SiC en court-circuit : C_out se décharge violemment dans Q1 !',
                'قِصر D1/SiC: مكثف الخرج يتفرغ بعنف داخل Q1!',
                'Shorted boost diode: C_out dumps violently into Q1!'
              )
            : isPfc
            ? isTon
              ? tr(lang, 'Q1 ON : le courant redressé charge L_PFC à travers R_CS (mesure crête).', 'Q1 مغلق: التيار المقوّم يشحن L_PFC عبر مقاومة R_CS.', 'Q1 ON: rectified mains current charges L_PFC through R_CS.')
              : tr(lang, 'Q1 OFF : élévation du rail Bulk à ~390 V DC via la diode rapide/SiC.', 'Q1 مفتوح: رفع المكثف الرئيسي إلى ~390V عبر الدايود السريع.', 'Q1 OFF: boosts the Bulk rail to ~390 V DC via ultrafast/SiC diode.')
            : isTon
            ? tr(lang, 'TON : V_in → L → Q1 → R_CS → GND (C_out alimente la charge seul)', 'TON: V_in ← L ← Q1 ← R_CS ← GND (المكثف يغذي الحمل وحده)', 'TON: V_in → L → Q1 → R_CS → GND (C_out powers load alone)')
            : tr(lang, 'TOFF : V_in + V_L traversent D1 pour élever V_out', 'TOFF: V_in + V_L تعبران D1 لرفع جهد الخرج V_out', 'TOFF: V_in + V_L forward-bias D1 to boost V_out')}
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
    const q1On = isTon && !qShort;
    const q1Color = '#fbbf24';
    return (
      <svg viewBox="0 0 460 264" className="w-full h-auto">
        <RealSmpsDefs prefix={pfx} />
        <rect x="4" y="4" width="452" height="256" rx="6" fill="#0b1d15" stroke={activeColor} strokeWidth="1.6" />
        {HeaderBar(
          qShort
            ? tr(lang, 'SATURATION / SHORT !', 'قِصر / إشباع!', 'SATURATION / SHORT!')
            : isTon
            ? tr(lang, 'TON · TRANSFERT DIRECT', 'TON · نقل مباشر', 'TON · DIRECT TRANSFER')
            : tr(lang, 'TOFF · ROUE LIBRE D2', 'TOFF · مرور حر D2', 'TOFF · FREEWHEEL D2'),
          `HT ${vin}V | 4kV | ${fmt(vout, 1)}V`
        )}

        {/* 4 kV Barrier */}
        <rect x="269" y="40" width="10" height="190" rx="2" fill="#041910" stroke="#7dd3fc" strokeWidth="1" strokeDasharray="4 3" />
        <text x="274" y="49" textAnchor="middle" fill="#7dd3fc" fontSize="6" fontWeight="800">4kV</text>

        {/* Primary HV Bus & GND HT */}
        <line x1="28" y1="54" x2="243" y2="54" stroke="#f59e0b" strokeWidth="2.8" />
        <line x1="28" y1="224" x2="243" y2="224" stroke="#64748b" strokeWidth="2.8" />
        <text x="28" y="47" textAnchor="middle" fill="#fde68a" fontSize="7.4" fontWeight="900">+{vin}V</text>
        <text x="28" y="236" textAnchor="middle" fill="#94a3b8" fontSize="6.6" fontWeight="800">GND HT</text>

        {/* Input Bulk Cap 400 V */}
        <line x1="28" y1="54" x2="28" y2="112" stroke="#f59e0b" strokeWidth="2" />
        <line x1="28" y1="168" x2="28" y2="224" stroke="#64748b" strokeWidth="2" />
        <ElectrolyticCap x={28} y={139} w={22} h={58} variant="bulk" label="400V" sub="C_in" prefix={pfx} />
        <circle cx="28" cy="54" r="2.8" fill="#fde047" />
        <circle cx="28" cy="224" r="2.8" fill="#94a3b8" />

        {/* TX1 Primary Connections: Top -> +Vbus, Bottom -> Q1 Drain */}
        <line x1="243" y1="54" x2="243" y2="80" stroke="#f59e0b" strokeWidth="2.4" />
        <polyline
          points="243,112 162,112 162,121"
          fill="none"
          stroke={qShort ? '#ef4444' : q1On ? q1Color : '#64748b'}
          strokeWidth="2.6"
          strokeDasharray={q1On || qShort ? '6 4' : 'none'}
          strokeDashoffset={dash}
        />
        <circle cx="243" cy="54" r="2.6" fill="#fde047" />

        {/* Core Reset / Demagnetization Diode Branch (D_rst back to +Vbus) */}
        <line x1="162" y1="112" x2="162" y2="54" stroke={!isTon ? '#38bdf8' : '#475569'} strokeWidth="1.6" strokeDasharray={!isTon ? '4 3' : 'none'} strokeDashoffset={dash} />
        <AxialDiode x={162} y={83} w={24} h={9} vertical bandSide="left" prefix={pfx} />
        <text x="148" y="85" textAnchor="end" fill="#7dd3fc" fontSize="6" fontWeight="800">D_rst</text>
        <text x="148" y="93" textAnchor="end" fill="#94a3b8" fontSize="5.2" fontWeight="700">Reset</text>
        <circle cx="162" cy="54" r="2.4" fill="#38bdf8" />
        <circle cx="162" cy="112" r="2.8" fill="#38bdf8" />

        {/* Q1 Source -> Current-Sense Shunt R_CS -> GND HT */}
        <line x1="162" y1="163" x2="162" y2="224" stroke={qShort ? '#ef4444' : q1On ? q1Color : '#64748b'} strokeWidth="2.6" strokeDasharray={q1On || qShort ? '6 4' : 'none'} strokeDashoffset={dash} />
        <AxialResistor x={162} y={198} w={22} h={8.5} vertical green bands={['#f97316', '#f97316', '#94a3b8', '#d4af37']} prefix={pfx} />
        <text x="172" y="200" fill="#6ee7b7" fontSize="6" fontWeight="800">R_CS</text>
        <circle cx="162" cy="224" r="2.8" fill="#94a3b8" />

        {/* PWM Controller IC + RG + RGS + CS */}
        <g className="smps-dark-part">
          <rect x="54" y="116" width="39" height="74" rx="2.5" fill={`url(#${pfx}-epoxy)`} stroke={qShort ? '#ef4444' : '#38bdf8'} strokeWidth="1.2" />
          <circle cx="60" cy="122" r="1.7" fill="#64748b" />
          <text x="73" y="144" textAnchor="middle" fill="#e2e8f0" fontSize="6.6" fontWeight="900">PWM IC</text>
          <text x="73" y="153" textAnchor="middle" fill="#93c5fd" fontSize="5.2" fontWeight="700">Forward</text>
          <text x="90" y="144" textAnchor="end" fill={q1On ? q1Color : '#94a3b8'} fontSize="5.3" fontWeight="900">DRV</text>
          <text x="90" y="182" textAnchor="end" fill="#6ee7b7" fontSize="5.3" fontWeight="900">CS</text>
        </g>
        <line x1="73" y1="190" x2="73" y2="224" stroke="#64748b" strokeWidth="1.5" />
        <circle cx="73" cy="224" r="2.2" fill="#94a3b8" />

        {/* DRV -> RG -> Q1 Gate */}
        <line
          x1="93"
          y1="142"
          x2="136"
          y2="142"
          stroke={qShort ? '#ef4444' : q1On ? q1Color : '#475569'}
          strokeWidth={q1On || qShort ? 2.1 : 1.5}
          strokeDasharray={q1On ? '5 3' : 'none'}
          strokeDashoffset={dash}
        />
        <AxialResistor x={112} y={142} w={20} h={7} bands={['#ef4444', '#ef4444', '#0f172a', '#d4af37']} prefix={pfx} />
        <text x="112" y="135" textAnchor="middle" fill="#fde68a" fontSize="5.8" fontWeight="800">RG</text>

        {/* RGS Gate-to-Source pull-down */}
        <polyline points="128,142 128,171 162,171" fill="none" stroke="#94a3b8" strokeWidth="1.3" />
        <AxialResistor x={128} y={157} w={16} h={6} vertical bands={['#78350f', '#0f172a', '#f97316', '#d4af37']} prefix={pfx} />
        <text x="122" y="159" textAnchor="end" fill="#cbd5e1" fontSize="5.2" fontWeight="800">RGS</text>
        <circle cx="128" cy="142" r="2" fill="#e2e8f0" />
        <circle cx="162" cy="171" r="2.1" fill="#e2e8f0" />

        {/* CS current-sense feedback line */}
        <line x1="162" y1="180" x2="93" y2="180" stroke="#34d399" strokeWidth="1.3" strokeDasharray="3 3" />
        <circle cx="162" cy="180" r="2.2" fill="#34d399" />

        {/* Semi-realistic N-ch MOSFET Q1 with internal body diode */}
        <PowerMosfetUnit x={162} y={142} tag="Q1" rating="650V · 12A" on={q1On} shorted={qShort} activeColor={q1Color} prefix={pfx} />
        {qShort && <ShortBadge x={198} y={110} />}

        {/* Matching-dot Forward Transformer */}
        <FlybackTransformer x={274} y={104} w={50} h={76} subLabel="FORWARD" prefix={pfx} />
        <circle cx="238" cy="76" r="3" fill="#fde047" />
        <circle cx="309" cy="76" r="3" fill="#fde047" />

        {/* Secondary: D1 series -> SW -> D2 freewheel to GND BT -> L -> C -> Load */}
        <line x1="305" y1="84" x2="444" y2="84" stroke={activeColor} strokeWidth="2.5" strokeDasharray="7 5" strokeDashoffset={dash} />
        <line x1="305" y1="124" x2="305" y2="174" stroke="#64748b" strokeWidth="2.2" />
        <line x1="305" y1="174" x2="444" y2="174" stroke="#64748b" strokeWidth="2.4" />
        <line x1="364" y1="84" x2="364" y2="174" stroke={!isTon || dShort ? activeColor : dim} strokeWidth="2.2" />
        <AxialDiode x={334} y={84} w={28} h={10.5} label="D1" fault={dShort} prefix={pfx} />
        <AxialDiode x={364} y={129} w={28} h={10.5} vertical bandSide="left" label="D2" fault={dShort} prefix={pfx} />
        {dShort && <ShortBadge x={346} y={62} />}
        <PowerInductor x={396} y={84} w={34} h={17} label="L" activeColor={fault !== 'none' ? '#ef4444' : '#34d399'} prefix={pfx} />
        <line x1="425" y1="84" x2="425" y2="174" stroke="#64748b" strokeWidth="1.8" />
        <ElectrolyticCap x={425} y={129} w={20} h={42} variant="lowesr" label="C" prefix={pfx} />
        <line x1="444" y1="84" x2="444" y2="174" stroke={activeColor} strokeWidth="2" />
        <AxialResistor x={444} y={129} w={30} h={10} vertical bands={['#10b981', '#0f172a', '#d97706', '#d4af37']} prefix={pfx} />
        <text x="434" y="72" textAnchor="middle" fill={dShort ? '#fca5a5' : '#6ee7b7'} fontSize="9" fontWeight="900">+{fmt(vout, 1)}V</text>
        <text x="424" y="187" textAnchor="middle" fill="#94a3b8" fontSize="6.4" fontWeight="800">GND BT</text>

        {/* Bottom Caption */}
        <text x="230" y="249" textAnchor="middle" fill={fault !== 'none' ? '#fca5a5' : '#cbd5e1'} fontSize="8.8" fontWeight="700">
          {qShort
            ? tr(
                lang,
                'Saturation noyau instantanée ! Contrôler Q1, RG, RGS, R_CS, D_rst et fusible.',
                'إشباع فوري للنواة! افحص Q1 و RG و RGS و R_CS و D_rst والفيوز.',
                'Instant core saturation! Check Q1, RG, RGS, R_CS, D_rst & fuse.'
              )
            : dShort
            ? tr(
                lang,
                'Court-circuit D1/D2 au secondaire : surintensité primaire immédiate !',
                'قِصر D1/D2 بالثانوي: زيادة فورية في تيار الابتدائي!',
                'Secondary D1/D2 short: immediate primary overcurrent!'
              )
            : isTon
            ? tr(
                lang,
                'Points identiques : Q1 conduit via R_CS, D1 transfère directement vers la self L.',
                'نفس القطبية: Q1 يوصل عبر R_CS و D1 ينقل الطاقة مباشرة إلى الملف L.',
                'Same dot polarity: Q1 conducts via R_CS, D1 transfers straight to inductor L.'
              )
            : tr(
                lang,
                'D2 assure la roue libre dans L ; la diode D_rst vide la magnétisation du noyau.',
                'D2 يؤمن المرور الحر عبر L ودايود D_rst يفرّغ تمغنط النواة.',
                'D2 freewheels L while D_rst demagnetizes the transformer core.'
              )}
        </text>
      </svg>
    );
  }

  if (id === 'half-bridge') {
    const q1Color = '#fbbf24';
    const q2Color = '#34d399';
    const q1On = isTon && !qShort;
    const q2On = !isTon && !qShort;
    const swColor = qShort ? '#ef4444' : isTon ? q1Color : q2Color;
    const headerTitle = qShort
      ? tr(lang, 'SHOOT-THROUGH !', 'قِصر مباشر!', 'SHOOT-THROUGH!')
      : dShort
      ? tr(lang, 'PANNE DIODE SEC.', 'عطل دايود الثانوي', 'SEC. DIODE FAULT')
      : isTon
      ? tr(lang, 'Q1 HAUT ON · HO ↑', 'Q1 العلوي ON', 'Q1 HIGH-SIDE ON')
      : tr(lang, 'Q2 BAS ON · LO ↑', 'Q2 السفلي ON', 'Q2 LOW-SIDE ON');

    return (
      <svg viewBox="0 0 460 264" className="w-full h-auto">
        <RealSmpsDefs prefix={pfx} />
        <rect x="4" y="4" width="452" height="256" rx="6" fill="#0b1d15" stroke={activeColor} strokeWidth="1.6" />
        {HeaderBar(headerTitle, `+${vin}V → ${fmt(vout, 1)}V (ZVS)`)}

        {/* 4 kV Isolation Slot behind TX1 */}
        <rect x="307" y="40" width="10" height="190" rx="2" fill="#041910" stroke="#7dd3fc" strokeWidth="1" strokeDasharray="4 3" />
        <text x="312" y="49" textAnchor="middle" fill="#7dd3fc" fontSize="6" fontWeight="800">4kV</text>

        {/* Primary HV Bus (+V_bus) and Primary GND */}
        <line x1="30" y1="48" x2="184" y2="48" stroke={qShort ? '#ef4444' : '#f59e0b'} strokeWidth="2.8" strokeDasharray={qShort ? '6 4' : 'none'} strokeDashoffset={dash} />
        <line x1="30" y1="224" x2="281" y2="224" stroke={qShort ? '#ef4444' : '#64748b'} strokeWidth="2.8" />
        <text x="30" y="43" textAnchor="middle" fill="#fde68a" fontSize="7.4" fontWeight="900">+{vin}V</text>
        <text x="30" y="236" textAnchor="middle" fill="#94a3b8" fontSize="6.8" fontWeight="800">GND HT</text>

        {/* Input Bulk Capacitor 450 V anchoring the half-bridge bus */}
        <line x1="30" y1="48" x2="30" y2="108" stroke="#f59e0b" strokeWidth="2" />
        <line x1="30" y1="168" x2="30" y2="224" stroke="#64748b" strokeWidth="2" />
        <ElectrolyticCap x={30} y={136} w={24} h={58} variant="bulk" label="450V" sub="C_in" prefix={pfx} />
        <circle cx="30" cy="48" r="2.8" fill="#fde047" />
        <circle cx="30" cy="224" r="2.8" fill="#94a3b8" />

        {/* Bootstrap Supply (D_boot + C_boot) above HB Driver */}
        <text x="53" y="65" textAnchor="middle" fill="#7dd3fc" fontSize="6" fontWeight="800">12V</text>
        <line x1="56" y1="68" x2="88" y2="68" stroke="#38bdf8" strokeWidth="1.5" />
        <AxialDiode x={70} y={68} w={18} h={7} bandSide="right" prefix={pfx} />
        <text x="70" y="59" textAnchor="middle" fill="#7dd3fc" fontSize="5.4" fontWeight="700">D_boot</text>
        {/* VB & C_boot straight down into driver top (zero crossings) */}
        <line x1="88" y1="68" x2="88" y2="104" stroke="#38bdf8" strokeWidth="1.5" />
        <line x1="88" y1="88" x2="72" y2="88" stroke="#38bdf8" strokeWidth="1.2" />
        <line x1="72" y1="88" x2="72" y2="104" stroke="#38bdf8" strokeWidth="1.2" />
        <rect x="65" y="91" width="14" height="7" rx="1" fill="#eab308" stroke="#422006" strokeWidth="0.7" />
        <text x="61" y="96.5" textAnchor="end" fill="#fef08a" fontSize="5.3" fontWeight="800">C_b</text>
        <circle cx="88" cy="68" r="2" fill="#38bdf8" />

        {/* Half-Bridge Driver IC (HO / VS / LO) */}
        <g className="smps-dark-part">
          <rect x="57" y="104" width="43" height="74" rx="2.5" fill={`url(#${pfx}-epoxy)`} stroke={qShort ? '#ef4444' : '#38bdf8'} strokeWidth="1.2" />
          <circle cx="63" cy="110" r="1.8" fill="#64748b" />
          <text x="76" y="128" textAnchor="middle" fill="#e2e8f0" fontSize="7.2" fontWeight="900">HB DRV</text>
          <text x="76" y="138" textAnchor="middle" fill="#93c5fd" fontSize="5.8" fontWeight="700">t_d ZVS</text>
          <text x="76" y="150" textAnchor="middle" fill="#94a3b8" fontSize="5.2" fontWeight="700">50% PWM</text>
          <text x="97" y="116" textAnchor="end" fill={q1On ? q1Color : '#94a3b8'} fontSize="5.6" fontWeight="900">HO</text>
          <text x="97" y="138" textAnchor="end" fill="#7dd3fc" fontSize="5.5" fontWeight="800">VS</text>
          <text x="97" y="168" textAnchor="end" fill={q2On ? q2Color : '#94a3b8'} fontSize="5.6" fontWeight="900">LO</text>
        </g>
        {/* Driver GND return */}
        <line x1="78" y1="178" x2="78" y2="224" stroke="#64748b" strokeWidth="1.5" />
        <circle cx="78" cy="224" r="2.2" fill="#94a3b8" />

        {/* Floating VS sense reference line connecting HB DRV directly to SW midpoint */}
        <line x1="100" y1="136" x2="184" y2="136" stroke="#38bdf8" strokeWidth="1.3" strokeDasharray="3 3" opacity="0.85" />

        {/* HO Gate Drive Path -> RG1 -> Q1 Gate + RGS1 Pull-Down -> Q1 Source (SW) */}
        <polyline
          points="100,114 108,114 108,86 158,86"
          fill="none"
          stroke={qShort ? '#ef4444' : q1On ? q1Color : '#475569'}
          strokeWidth={q1On || qShort ? 2.1 : 1.5}
          strokeDasharray={q1On ? '5 3' : 'none'}
          strokeDashoffset={dash}
        />
        <AxialResistor x={125} y={86} w={20} h={7} bands={['#ef4444', '#ef4444', '#0f172a', '#d4af37']} prefix={pfx} />
        <text x="125" y="79" textAnchor="middle" fill="#fde68a" fontSize="5.8" fontWeight="800">RG1</text>
        {/* RGS1 pull-down tied to Q1 Source node */}
        <polyline points="145,86 145,123 184,123" fill="none" stroke="#94a3b8" strokeWidth="1.3" />
        <AxialResistor x={145} y={105} w={17} h={6.5} vertical bands={['#78350f', '#0f172a', '#f97316', '#d4af37']} prefix={pfx} />
        <text x="139" y="107" textAnchor="end" fill="#cbd5e1" fontSize="5.4" fontWeight="800">RGS1</text>
        <circle cx="145" cy="86" r="2" fill="#e2e8f0" />
        <circle cx="184" cy="123" r="2.2" fill="#e2e8f0" />

        {/* LO Gate Drive Path -> RG2 -> Q2 Gate + RGS2 Pull-Down -> GND HT */}
        <polyline
          points="100,166 108,166 108,186 158,186"
          fill="none"
          stroke={qShort ? '#ef4444' : q2On ? q2Color : '#475569'}
          strokeWidth={q2On || qShort ? 2.1 : 1.5}
          strokeDasharray={q2On ? '5 3' : 'none'}
          strokeDashoffset={dash}
        />
        <AxialResistor x={125} y={186} w={20} h={7} bands={['#ef4444', '#ef4444', '#0f172a', '#d4af37']} prefix={pfx} />
        <text x="125" y="179" textAnchor="middle" fill="#6ee7b7" fontSize="5.8" fontWeight="800">RG2</text>
        {/* RGS2 pull-down tied to GND HT */}
        <line x1="145" y1="186" x2="145" y2="224" stroke="#94a3b8" strokeWidth="1.3" />
        <AxialResistor x={145} y={205} w={17} h={6.5} vertical bands={['#78350f', '#0f172a', '#f97316', '#d4af37']} prefix={pfx} />
        <text x="139" y="207" textAnchor="end" fill="#cbd5e1" fontSize="5.4" fontWeight="800">RGS2</text>
        <circle cx="145" cy="186" r="2" fill="#e2e8f0" />
        <circle cx="145" cy="224" r="2.2" fill="#94a3b8" />

        {/* Half-Bridge Power Leg Wires: +Vbus -> Q1(D), Q1(S) -> SW -> Q2(D), Q2(S) -> GND */}
        <line x1="184" y1="48" x2="184" y2="65" stroke={qShort ? '#ef4444' : q1On ? q1Color : '#64748b'} strokeWidth="2.8" strokeDasharray={q1On || qShort ? '6 4' : 'none'} strokeDashoffset={dash} />
        <line x1="184" y1="107" x2="184" y2="136" stroke={qShort ? '#ef4444' : q1On ? q1Color : '#64748b'} strokeWidth="2.8" strokeDasharray={q1On || qShort ? '6 4' : 'none'} strokeDashoffset={dash} />
        <line x1="184" y1="136" x2="184" y2="165" stroke={qShort ? '#ef4444' : q2On ? q2Color : '#64748b'} strokeWidth="2.8" strokeDasharray={q2On || qShort ? '6 4' : 'none'} strokeDashoffset={dash} />
        <line x1="184" y1="207" x2="184" y2="224" stroke={qShort ? '#ef4444' : q2On ? q2Color : '#64748b'} strokeWidth="2.8" strokeDasharray={q2On || qShort ? '6 4' : 'none'} strokeDashoffset={dash} />
        <circle cx="184" cy="48" r="3" fill="#fde047" />
        <circle cx="184" cy="224" r="3" fill="#94a3b8" />

        {/* Two semi-realistic N-ch MOSFETs with internal body diodes */}
        <PowerMosfetUnit x={184} y={86} tag="Q1" rating="650V · ZVS" on={q1On} shorted={qShort} activeColor={q1Color} prefix={pfx} />
        <PowerMosfetUnit x={184} y={186} tag="Q2" rating="650V · ZVS" on={q2On} shorted={qShort} activeColor={q2Color} prefix={pfx} />

        {/* SW Midpoint Node (0 <-> +Vbus square wave) */}
        <line x1="184" y1="136" x2="281" y2="136" stroke={swColor} strokeWidth="2.6" strokeDasharray="6 4" strokeDashoffset={isTon ? dash : -dash} />
        <circle cx="184" cy="136" r="4.2" fill={qShort ? '#ef4444' : '#38bdf8'} stroke="#0b1d15" strokeWidth="1" />
        <text x="174" y="131" textAnchor="end" fill="#7dd3fc" fontSize="6.8" fontWeight="900">SW</text>
        <text x="198" y="150" textAnchor="middle" fill="#94a3b8" fontSize="5.4" fontWeight="700">V_bus/2</text>

        {/* Resonant Tank (Cr + Lr) always visible on the board */}
        <CeramicDisc x={225} y={136} r={9.5} color="blue" label="Cr" prefix={pfx} />
        <PowerInductor x={259} y={136} w={28} h={16} label="Lr" activeColor={dShort ? '#ef4444' : qShort ? '#64748b' : '#38bdf8'} prefix={pfx} />

        {/* Shoot-through SHORT badge directly across the burning Q1-Q2 leg */}
        {qShort && <ShortBadge x={184} y={136} />}

        {/* Primary bottom return to GND HT (complete loop!) */}
        <line x1="281" y1="168" x2="281" y2="224" stroke={swColor} strokeWidth="2.2" strokeDasharray={qShort ? 'none' : '6 4'} strokeDashoffset={isTon ? dash : -dash} />
        <circle cx="281" cy="224" r="2.6" fill="#94a3b8" />

        {/* LLC Isolation Transformer */}
        <FlybackTransformer x={312} y={144} w={50} h={74} subLabel="LLC" prefix={pfx} />

        {/* Secondary Center-Tap Dual Rectifier (D1 / D2) + GND BT bridge hop */}
        <polyline points="343,124 349,124 349,108 438,108" fill="none" stroke={isTon || dShort ? activeColor : dim} strokeWidth="2.2" />
        <polyline points="343,164 349,164 349,174 398,174 398,108" fill="none" stroke={!isTon || dShort ? activeColor : dim} strokeWidth="2.2" />
        <AxialDiode x={373} y={108} w={26} h={10} label="D1" fault={dShort} prefix={pfx} />
        <AxialDiode x={373} y={174} w={26} h={10} label="D2" fault={dShort} prefix={pfx} />
        {dShort && <ShortBadge x={373} y={142} />}
        {/* Center tap GND BT with crisp jumper arc over common-cathode bus */}
        <path d="M 343 144 L 392 144 A 6 6 0 0 1 404 144 L 404 200 L 438 200" fill="none" stroke="#64748b" strokeWidth="2" />
        <circle cx="398" cy="108" r="2.4" fill="#34d399" />

        {/* Output Filter Cap & Load */}
        <line x1="418" y1="108" x2="418" y2="200" stroke="#64748b" strokeWidth="1.8" />
        <ElectrolyticCap x={418} y={154} w={21} h={46} variant="lowesr" label="C" prefix={pfx} />
        <line x1="439" y1="108" x2="439" y2="200" stroke={activeColor} strokeWidth="2" />
        <AxialResistor x={439} y={154} w={34} h={11} vertical bands={['#10b981', '#0f172a', '#d97706', '#d4af37']} prefix={pfx} />
        <text x="430" y="96" textAnchor="middle" fill={dShort ? '#fca5a5' : '#6ee7b7'} fontSize="9" fontWeight="900">+{fmt(vout, 1)}V</text>
        <text x="424" y="213" textAnchor="middle" fill="#94a3b8" fontSize="6.4" fontWeight="800">GND BT</text>

        {/* Bottom Caption */}
        <text x="230" y="249" textAnchor="middle" fill={fault !== 'none' ? '#fca5a5' : '#cbd5e1'} fontSize="8.8" fontWeight="700">
          {qShort
            ? tr(
                lang,
                'SHOOT-THROUGH Q1+Q2 sur 390 V ! Remplacer la paire + RG1/RG2 + RGS1/RGS2 + HB DRV.',
                'قِصر مباشر Q1+Q2 على 390V! استبدل الزوجين + RG/RGS ومتحكم HB DRV.',
                'SHOOT-THROUGH Q1+Q2 across 390 V! Replace matched pair + RG/RGS + HB driver.'
              )
            : dShort
            ? tr(
                lang,
                'Court-circuit D1/D2 au secondaire : surintensité LLC et arrêt en protection.',
                'قِصر D1/D2 بالثانوي: حماية التيار الزائد LLC تتوقف.',
                'Secondary D1/D2 short: LLC overcurrent protection trips.'
              )
            : isTon
            ? tr(
                lang,
                'HO↑ (Q1 ON, Q2 OFF) : +V_bus → Q1 → SW → Cr → Lr → TX1 → GND HT (D1 conduit)',
                'HO↑ (Q1 مغلق، Q2 مفتوح): التيار يمر عبر Q1 ← SW ← Cr/Lr ← TX1 (D1 يوصل)',
                'HO↑ (Q1 ON, Q2 OFF): +V_bus → Q1 → SW → Cr → Lr → TX1 → GND HT (D1 conducts)'
              )
            : tr(
                lang,
                'LO↑ (Q2 ON, Q1 OFF) : TX1 → Lr → Cr → SW → Q2 → GND HT (D2 conduit, ZVS)',
                'LO↑ (Q2 مغلق، Q1 مفتوح): نصف الموجة العكسي عبر Q2 نحو الأرضي (D2 يوصل، ZVS)',
                'LO↑ (Q2 ON, Q1 OFF): TX1 → Lr → Cr → SW → Q2 → GND HT (D2 conducts, ZVS)'
              )}
        </text>
      </svg>
    );
  }

  // Flyback (semi-realistic)
  const q1On = isTon && !qShort;
  const q1Color = '#fbbf24';
  return (
    <svg viewBox="0 0 460 264" className="w-full h-auto">
      <RealSmpsDefs prefix={pfx} />
      <rect x="4" y="4" width="452" height="256" rx="6" fill="#0b1d15" stroke={activeColor} strokeWidth="1.6" />
      {HeaderBar(
        qShort
          ? tr(lang, 'MOSFET Q1 SHORT !', 'قِصر MOSFET Q1!', 'MOSFET Q1 SHORT!')
          : isTon
          ? tr(lang, 'TON · STOCKE PRIMAIRE', 'TON · تخزين بالابتدائي', 'TON · PRIMARY CHARGE')
          : tr(lang, 'TOFF · TRANSFERT SEC.', 'TOFF · تفريغ بالثانوي', 'TOFF · SEC. TRANSFER'),
        `HT ${vin}V | 4kV | BT ${fmt(vout, 1)}V`
      )}

      {/* 4 kV Barrier */}
      <rect x="269" y="40" width="10" height="190" rx="2" fill="#041910" stroke="#7dd3fc" strokeWidth="1" strokeDasharray="4 3" />
      <text x="274" y="49" textAnchor="middle" fill="#7dd3fc" fontSize="6" fontWeight="800">4kV</text>

      {/* Primary HV Bus & GND HT */}
      <line x1="28" y1="54" x2="243" y2="54" stroke="#f59e0b" strokeWidth="2.8" />
      <line x1="28" y1="224" x2="243" y2="224" stroke="#64748b" strokeWidth="2.8" />
      <text x="28" y="47" textAnchor="middle" fill="#fde68a" fontSize="7.4" fontWeight="900">+{vin}V</text>
      <text x="28" y="236" textAnchor="middle" fill="#94a3b8" fontSize="6.6" fontWeight="800">GND HT</text>

      {/* Input Bulk Cap 400 V */}
      <line x1="28" y1="54" x2="28" y2="112" stroke="#f59e0b" strokeWidth="2" />
      <line x1="28" y1="168" x2="28" y2="224" stroke="#64748b" strokeWidth="2" />
      <ElectrolyticCap x={28} y={139} w={22} h={58} variant="bulk" label="400V" sub="C_in" prefix={pfx} />
      <circle cx="28" cy="54" r="2.8" fill="#fde047" />
      <circle cx="28" cy="224" r="2.8" fill="#94a3b8" />

      {/* TX1 Primary Connections: Top -> +Vbus, Bottom -> Q1 Drain */}
      <line x1="243" y1="54" x2="243" y2="80" stroke="#f59e0b" strokeWidth="2.4" strokeDasharray={isTon || qShort ? '6 4' : 'none'} strokeDashoffset={dash} />
      <polyline
        points="243,112 162,112 162,121"
        fill="none"
        stroke={qShort ? '#ef4444' : q1On ? q1Color : '#64748b'}
        strokeWidth="2.6"
        strokeDasharray={q1On || qShort ? '6 4' : 'none'}
        strokeDashoffset={dash}
      />
      <circle cx="243" cy="54" r="2.6" fill="#fde047" />

      {/* RCD Snubber Clamp (R + C || across primary, UF4007 anode at Drain) */}
      <line x1="176" y1="54" x2="176" y2="80" stroke="#38bdf8" strokeWidth="1.3" />
      <line x1="208" y1="54" x2="208" y2="80" stroke="#38bdf8" strokeWidth="1.3" />
      <line x1="176" y1="80" x2="208" y2="80" stroke="#38bdf8" strokeWidth="1.3" />
      <AxialResistor x={176} y={67} w={18} h={6.5} vertical bands={['#eab308', '#a855f7', '#f97316', '#d4af37']} prefix={pfx} />
      <CeramicDisc x={208} y={67} r={6.5} color="blue" label="1n" prefix={pfx} />
      <line x1="192" y1="80" x2="192" y2="112" stroke={!isTon ? '#38bdf8' : '#475569'} strokeWidth="1.6" strokeDasharray={!isTon ? '4 3' : 'none'} strokeDashoffset={dash} />
      <AxialDiode x={192} y={95} w={20} h={8} vertical bandSide="left" prefix={pfx} />
      <text x="163" y="70" textAnchor="end" fill="#7dd3fc" fontSize="6" fontWeight="900">RCD</text>
      <circle cx="192" cy="112" r="2.4" fill="#38bdf8" />

      {/* Q1 Source -> Current-Sense Shunt R_CS -> GND HT */}
      <line x1="162" y1="163" x2="162" y2="224" stroke={qShort ? '#ef4444' : q1On ? q1Color : '#64748b'} strokeWidth="2.6" strokeDasharray={q1On || qShort ? '6 4' : 'none'} strokeDashoffset={dash} />
      <AxialResistor x={162} y={193} w={20} h={8} vertical green bands={['#f97316', '#f97316', '#94a3b8', '#d4af37']} prefix={pfx} />
      <text x="172" y="195" fill="#6ee7b7" fontSize="6" fontWeight="800">R_CS</text>
      <circle cx="162" cy="224" r="2.8" fill="#94a3b8" />

      {/* PWM Controller IC (UC3842) + RG + RGS + CS */}
      <g className="smps-dark-part">
        <rect x="54" y="116" width="39" height="74" rx="2.5" fill={`url(#${pfx}-epoxy)`} stroke={qShort ? '#ef4444' : '#38bdf8'} strokeWidth="1.2" />
        <circle cx="60" cy="122" r="1.7" fill="#64748b" />
        <text x="73" y="140" textAnchor="middle" fill="#e2e8f0" fontSize="6.6" fontWeight="900">UC3842</text>
        <text x="73" y="149" textAnchor="middle" fill="#93c5fd" fontSize="5.2" fontWeight="700">PWM</text>
        <text x="90" y="144" textAnchor="end" fill={q1On ? q1Color : '#94a3b8'} fontSize="5.3" fontWeight="900">DRV</text>
        <text x="90" y="180" textAnchor="end" fill="#6ee7b7" fontSize="5.3" fontWeight="900">CS</text>
      </g>
      <line x1="73" y1="190" x2="73" y2="224" stroke="#64748b" strokeWidth="1.5" />
      <circle cx="73" cy="224" r="2.2" fill="#94a3b8" />

      {/* DRV -> RG -> Q1 Gate */}
      <line
        x1="93"
        y1="142"
        x2="136"
        y2="142"
        stroke={qShort ? '#ef4444' : q1On ? q1Color : '#475569'}
        strokeWidth={q1On || qShort ? 2.1 : 1.5}
        strokeDasharray={q1On ? '5 3' : 'none'}
        strokeDashoffset={dash}
      />
      <AxialResistor x={112} y={142} w={20} h={7} bands={['#ef4444', '#ef4444', '#0f172a', '#d4af37']} prefix={pfx} />
      <text x="112" y="135" textAnchor="middle" fill="#fde68a" fontSize="5.8" fontWeight="800">RG</text>

      {/* RGS Gate-to-Source pull-down */}
      <polyline points="128,142 128,170 162,170" fill="none" stroke="#94a3b8" strokeWidth="1.3" />
      <AxialResistor x={128} y={156} w={16} h={6} vertical bands={['#78350f', '#0f172a', '#f97316', '#d4af37']} prefix={pfx} />
      <text x="122" y="158" textAnchor="end" fill="#cbd5e1" fontSize="5.2" fontWeight="800">RGS</text>
      <circle cx="128" cy="142" r="2" fill="#e2e8f0" />
      <circle cx="162" cy="170" r="2.1" fill="#e2e8f0" />

      {/* CS current-sense feedback line */}
      <line x1="162" y1="178" x2="93" y2="178" stroke="#34d399" strokeWidth="1.3" strokeDasharray="3 3" />
      <circle cx="162" cy="178" r="2.2" fill="#34d399" />

      {/* Semi-realistic N-ch MOSFET Q1 with internal body diode */}
      <PowerMosfetUnit x={162} y={142} tag="Q1" rating="650V · 8A" on={q1On} shorted={qShort} activeColor={q1Color} prefix={pfx} />
      {qShort && <ShortBadge x={198} y={110} />}

      {/* Flyback Yellow Transformer (opposing polarity dots) */}
      <FlybackTransformer x={274} y={104} w={50} h={76} subLabel="FLYBACK" prefix={pfx} />
      <circle cx="238" cy="76" r="3" fill="#fde047" />
      <circle cx="309" cy="134" r="3" fill="#34d399" />

      {/* Secondary */}
      <line x1="305" y1="84" x2="434" y2="84" stroke={!isTon || dShort ? activeColor : '#38bdf8'} strokeWidth="2.6" strokeDasharray={!isTon || dShort ? '8 5' : 'none'} strokeDashoffset={dash} />
      <line x1="305" y1="124" x2="305" y2="156" stroke="#64748b" strokeWidth="2.2" />
      <line x1="305" y1="156" x2="434" y2="156" stroke="#64748b" strokeWidth="2.4" />
      <AxialDiode x={342} y={84} w={34} h={12} label="SCHOT." fault={dShort} prefix={pfx} />
      {dShort && <ShortBadge x={342} y={62} />}
      <line x1="394" y1="84" x2="394" y2="156" stroke="#64748b" strokeWidth="1.8" />
      <ElectrolyticCap x={394} y={120} w={26} h={46} variant="lowesr" label="Low-ESR" prefix={pfx} />
      <line x1="434" y1="84" x2="434" y2="156" stroke={activeColor} strokeWidth="2.2" />
      <AxialResistor x={434} y={120} w={34} h={11} vertical bands={['#10b981', '#0f172a', '#d97706', '#d4af37']} prefix={pfx} />
      <text x="424" y="72" textAnchor="middle" fill={dShort ? '#fca5a5' : '#6ee7b7'} fontSize="9.2" fontWeight="900">+{fmt(vout, 1)}V</text>
      <text x="414" y="169" textAnchor="middle" fill="#94a3b8" fontSize="6.4" fontWeight="800">GND BT</text>

      {/* White PC817 Optocoupler spanning 4 kV slot (FB path with bridge hop over R_CS) */}
      <path d="M 394 156 L 394 198 L 298 198" fill="none" stroke="#fde047" strokeWidth="1.4" strokeDasharray="3 3" />
      <path d="M 250 198 L 210 198 L 210 212 L 168 212 A 6 6 0 0 0 156 212 L 106 212 L 106 168 L 93 168" fill="none" stroke="#fde047" strokeWidth="1.3" strokeDasharray="3 3" />
      <text x="89" y="164" textAnchor="end" fill="#fde047" fontSize="5.2" fontWeight="800">FB</text>
      <OptocouplerDip4 x={274} y={198} prefix={pfx} />

      <text x="230" y="249" textAnchor="middle" fill={fault !== 'none' ? '#fca5a5' : '#cbd5e1'} fontSize="8.8" fontWeight="700">
        {qShort
          ? tr(
              lang,
              'Fusible sauté + souvent RG, RGS, R_CS et UC3842 détruits en cascade !',
              'احتراق الفيوز وغالباً تلف RG و RGS و R_CS ومتحكم UC3842!',
              'Blown fuse + often RG, RGS, R_CS & UC3842 damaged in cascade!'
            )
          : dShort
          ? tr(
              lang,
              'Court-circuit Schottky secondaire : le primaire passe en hiccup (tic-tic) !',
              'قِصر شوتكي بالثانوي: الابتدائي يدخل وضع hiccup (تكتكة)!',
              'Shorted secondary Schottky: primary enters hiccup pulsing!'
            )
          : isTon
          ? tr(
              lang,
              'Points inversés : Q1 charge TX1 via R_CS, Schottky bloquée (énergie stockée)',
              'قطبية معكوسة: Q1 يشحن المحوّل عبر R_CS والدايود مقفل (تخزين الطاقة)',
              'Opposing dots: Q1 charges TX1 via R_CS, Schottky reverse-biased'
            )
          : tr(
              lang,
              'Polarité inversée : Schottky conduit vers C_out, RCD écrête les pics de fuite',
              'تفريغ الطاقة نحو الخرج عبر شوتكي ودارة RCD تقصّ ذروة التسرب',
              'Schottky conducts to C_out while RCD clamps leakage spikes'
            )}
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
  const isTon = topo.id === 'half-bridge' ? cyclePos < 0.5 : cyclePos < d;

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

  const { vPts, vPts2, iPts } = useMemo(() => {
    const vArr: [number, number][] = [];
    const vArr2: [number, number][] = [];
    const iArr: [number, number][] = [];
    const steps = 88;
    const isHb = topo.id === 'half-bridge';
    const dt = 0.055; // dead-time gap on half-bridge
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * 2;
      const c = t % 1;
      const x = 22 + (i / steps) * 396;
      if (fault !== 'none') {
        vArr.push([x, fault === 'mosfet_short' ? (isHb ? 26 : 58) : 24 + (i % 4 < 2 ? 4 : 0)]);
        vArr2.push([x, fault === 'mosfet_short' ? 28 : 58]);
        iArr.push([x, 82 + Math.sin(t * 25) * 4]);
      } else if (isHb) {
        const hoOn = c < 0.5 - dt;
        const loOn = c >= 0.5 && c < 1.0 - dt;
        vArr.push([x, hoOn ? 22 : 42]);
        vArr2.push([x, loOn ? 44 : 62]);
        iArr.push([x, 98 - Math.sin(c * Math.PI * 2) * 20]);
      } else {
        const vHi = c < d ? 0 : 1;
        const iFrac = c < d ? c / d : 1 - (c - d) / (1 - d);
        vArr.push([x, vHi ? 24 : 58]);
        vArr2.push([x, 58]);
        iArr.push([x, 120 - (0.25 + iFrac * 0.65) * 44]);
      }
    }
    return { vPts: vArr, vPts2: vArr2, iPts: iArr };
  }, [d, fault, topo.id]);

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
              {
                id: 'mosfet_short' as const,
                label:
                  topo.id === 'half-bridge'
                    ? tr(lang, 'Q1+Q2 shoot-through', 'قِصر Q1+Q2', 'Q1+Q2 Short')
                    : tr(lang, 'Q1 court-circuit', 'قِصر Q1', 'Q1 Short'),
              },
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
                setPhase(topo.id === 'half-bridge' ? 0.22 : d * 0.45);
              }}
              className={`px-2.5 py-1.5 text-xs font-bold border cursor-pointer flex items-center gap-1 ${
                !playing && isTon
                  ? 'border-amber-500 bg-amber-500 text-slate-950'
                  : 'border-amber-400 text-amber-700 dark:text-amber-300 bg-white dark:bg-[#091524]'
              }`}
            >
              <SkipForward className="w-3 h-3" />
              <span>{topo.id === 'half-bridge' ? 'Q1 ON' : 'TON'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setPhase(topo.id === 'half-bridge' ? 0.72 : d + (1 - d) * 0.5);
              }}
              className={`px-2.5 py-1.5 text-xs font-bold border cursor-pointer flex items-center gap-1 ${
                !playing && !isTon
                  ? 'border-emerald-500 bg-emerald-600 text-white'
                  : 'border-emerald-400 text-emerald-700 dark:text-emerald-300 bg-white dark:bg-[#091524]'
              }`}
            >
              <SkipForward className="w-3 h-3" />
              <span>{topo.id === 'half-bridge' ? 'Q2 ON' : 'TOFF'}</span>
            </button>
          </div>
        </div>

        {fault !== 'none' && (
          <div className="mt-4 p-3 border-2 border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-100 text-xs md:text-sm flex items-start gap-2.5">
            <ShieldAlert className="w-5 h-5 shrink-0 text-rose-600 dark:text-rose-400 mt-0.5" />
            <span>
              <strong>
                {fault === 'mosfet_short'
                  ? topo.id === 'half-bridge'
                    ? tr(lang, 'Shoot-through Q1 + Q2 :', 'قِصر مباشر Q1 + Q2:', 'Q1 + Q2 Shoot-through:')
                    : tr(lang, 'MOSFET Q1 en court-circuit :', 'قِصر Q1:', 'Shorted MOSFET Q1:')
                  : tr(lang, 'Diode en court-circuit :', 'قِصر الدايود:', 'Shorted Diode:')}
              </strong>{' '}
              {fault === 'mosfet_short' ? topo.mosfetShortEffect[lang] : topo.diodeShortEffect[lang]}
            </span>
          </div>
        )}

        <div className="mt-5 grid grid-cols-1 xl:grid-cols-[1.22fr_0.78fr] gap-5">
          {/* Left: Semi-Realistic Live Schematic + Dual Oscilloscope */}
          <div className="flex flex-col gap-4">
            <div dir="ltr" className="smps-sky-stage smps-sky-svg border border-[#0078BF]/40 p-1">
              <TopologySchematicSvg
                id={topo.id}
                lang={lang}
                isTon={isTon}
                phase={phase}
                vin={vin}
                vout={calc.vout}
                iPeak={calc.iPeak}
                fault={fault}
              />
            </div>

            <div className="border border-[#0078BF]/40 dark:border-sky-400/30 bg-[#f2f9fe] dark:bg-[#060f1a] smps-sky-svg p-2.5 rounded-[3px]" dir="ltr">
              <div className="flex items-center justify-between text-[10px] font-mono-num mb-1 px-1">
                <span className="text-amber-800 dark:text-amber-300 font-bold">
                  {topo.id === 'half-bridge'
                    ? fault === 'mosfet_short'
                      ? 'CH1 · HO+LO COLLISION (SHOOT-THROUGH !)'
                      : 'CH1 · HO (Q1) + LO (Q2) · dead-time t_d'
                    : `CH1 · V_DS(Q1) ${fault === 'mosfet_short' ? '= 0 V (SHORT)' : `max ${fmt(calc.vdsMax, 0)} V`}`}
                </span>
                <span className={fault !== 'none' ? 'text-rose-700 dark:text-rose-400 font-bold' : 'text-emerald-800 dark:text-emerald-300 font-bold'}>
                  {topo.id === 'half-bridge'
                    ? `CH2 · I_Lr sinusoïdal ${fault !== 'none' ? 'SURINTENSITÉ !' : `(I_pk=${fmt(calc.iPeak, 2)} A)`}`
                    : `CH2 · I_L ${fault !== 'none' ? 'SURINTENSITÉ !' : `(ΔI=${fmt(calc.dIL, 2)} A · I_pk=${fmt(calc.iPeak, 2)} A)`}`}
                </span>
              </div>
              <svg viewBox="0 0 440 132" className="w-full h-auto">
                <rect x="20" y="10" width="400" height="58" fill="#0b1726" stroke="#1e293b" />
                <rect x="20" y="72" width="400" height="52" fill="#0b1726" stroke="#1e293b" />
                <path d={toPath(vPts)} fill="none" stroke={fault === 'mosfet_short' ? '#ef4444' : '#fbbf24'} strokeWidth="2.1" />
                {topo.id === 'half-bridge' && (
                  <path d={toPath(vPts2)} fill="none" stroke={fault === 'mosfet_short' ? '#fca5a5' : '#34d399'} strokeWidth="2.0" />
                )}
                <path d={toPath(iPts)} fill="none" stroke={fault !== 'none' ? '#ef4444' : '#34d399'} strokeWidth="2.2" />
                <line x1={cursorX} y1="10" x2={cursorX} y2="124" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 3" />
                <text x="24" y="21" fill="#fde68a" fontSize="7.8">{topo.id === 'half-bridge' ? 'HO(Q1)' : 'V_DS'}</text>
                {topo.id === 'half-bridge' && (
                  <text x="24" y="59" fill="#6ee7b7" fontSize="7.8">LO(Q2)</text>
                )}
                <text x="24" y="83" fill={fault !== 'none' ? '#fca5a5' : '#6ee7b7'} fontSize="7.8">{topo.id === 'half-bridge' ? 'I_Lr' : 'I_L'}</text>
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
              <div className="p-2.5 border border-[#0078BF]/35 smps-sky-card dark:bg-[#091524]">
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
              <div className="p-2.5 border border-[#0078BF]/30 smps-sky-card dark:bg-[#091524]">
                <div className="text-[10px] font-mono-num font-bold text-slate-500">I_pk</div>
                <div className="text-base font-mono-num font-bold text-slate-800 dark:text-slate-100" dir="ltr">
                  {fmt(calc.iPeak, 2)} A
                </div>
              </div>
              <div className="p-2.5 border border-[#0078BF]/30 smps-sky-card dark:bg-[#091524]">
                <div className="text-[10px] font-mono-num font-bold text-slate-500">P_out</div>
                <div className="text-base font-mono-num font-bold text-slate-800 dark:text-slate-100" dir="ltr">
                  {fmt(calc.pOut, 1)} W
                </div>
              </div>
              <div className="p-2.5 border border-[#0078BF]/30 smps-sky-card dark:bg-[#091524]">
                <div className="text-[10px] font-mono-num font-bold text-slate-500">η est.</div>
                <div className="text-base font-mono-num font-bold text-[#00875A] dark:text-emerald-400" dir="ltr">
                  {fmt(calc.eff, 0)} %
                </div>
              </div>
            </div>

            <div className="p-3.5 border border-[#0078BF]/25 dark:border-sky-400/25 smps-sky-card dark:bg-[#091524] flex flex-col gap-3">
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
                {topo.id === 'half-bridge'
                  ? isTon
                    ? tr(lang, 'Q1 HAUT ON (HO ↑ / LO ↓)', 'Q1 العلوي ON', 'Q1 HIGH-SIDE ON (HO ↑ / LO ↓)')
                    : tr(lang, 'Q2 BAS ON (LO ↑ / HO ↓)', 'Q2 السفلي ON', 'Q2 LOW-SIDE ON (LO ↑ / HO ↓)')
                  : isTon
                  ? 'TON (Q1 ON)'
                  : 'TOFF (Q1 OFF)'}
              </div>
              <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                {isTon ? topo.tonSummary[lang] : topo.toffSummary[lang]}
              </p>
            </div>
          </div>
        </div>

        {/* Bench Troubleshooting Strip */}
        <div className="mt-5 pt-4 border-t border-[#0078BF]/25 dark:border-sky-400/25 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3 text-xs">
          <div className="p-3 border border-[#0078BF]/25 smps-sky-card dark:bg-[#091524]">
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
