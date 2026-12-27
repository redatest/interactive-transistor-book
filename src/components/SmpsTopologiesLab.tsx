import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Gauge,
  Pause,
  Play,
  ShieldCheck,
  SkipForward,
  Wrench,
} from 'lucide-react';
import { Lang, tr } from '../types';
import { SMPS_TOPOLOGIES, SmpsTopologyDef, SmpsTopologyId } from '../data/smpsGuideData';

interface SmpsTopologiesLabProps {
  lang: Lang;
}

const fmt = (n: number, d = 1) => (Number.isFinite(n) ? n.toFixed(d) : '—');

const TopologySchematicSvg: React.FC<{
  id: SmpsTopologyId;
  isTon: boolean;
  phase: number;
  vin: number;
  vout: number;
  iPeak: number;
}> = ({ id, isTon, phase, vin, vout, iPeak }) => {
  const dash = -(phase * 46) % 200;
  const activeColor = isTon ? '#fbbf24' : '#34d399';
  const dim = '#475569';

  if (id === 'buck') {
    return (
      <svg viewBox="0 0 460 220" className="w-full h-auto">
        <rect x="4" y="4" width="452" height="212" rx="5" fill="#0b1726" stroke={isTon ? '#fbbf24' : '#34d399'} strokeWidth="1.5" />
        {/* Badge */}
        <rect x="16" y="14" width="118" height="22" rx="3" fill={isTon ? '#78350f' : '#064e3b'} stroke={activeColor} strokeWidth="1.2" />
        <text x="75" y="29" textAnchor="middle" fill="#f8fafc" fontSize="10" fontWeight="800">
          {isTon ? 'TON · CHARGE L' : 'TOFF · ROUE LIBRE'}
        </text>
        <text x="442" y="29" textAnchor="end" fill="#94a3b8" fontSize="9.5" fontWeight="700">
          V_in {vin}V → V_out {fmt(vout, 1)}V
        </text>

        {/* Bottom GND rail */}
        <line x1="48" y1="178" x2="412" y2="178" stroke="#64748b" strokeWidth="2.5" />

        {/* Input Source */}
        <line x1="48" y1="78" x2="48" y2="108" stroke={isTon ? '#fbbf24' : dim} strokeWidth="2.5" />
        <circle cx="48" cy="128" r="20" fill="#1e293b" stroke={isTon ? '#fbbf24' : '#64748b'} strokeWidth="2" />
        <text x="48" y="125" textAnchor="middle" fill="#fde68a" fontSize="9" fontWeight="800">V_in</text>
        <text x="48" y="137" textAnchor="middle" fill="#f8fafc" fontSize="8.5">{vin}V</text>
        <line x1="48" y1="148" x2="48" y2="178" stroke={isTon ? '#fbbf24' : dim} strokeWidth="2.5" />

        {/* Top Switch Q1 */}
        <line x1="48" y1="78" x2="104" y2="78" stroke={isTon ? '#fbbf24' : dim} strokeWidth="2.8" strokeDasharray={isTon ? '8 6' : 'none'} strokeDashoffset={dash} />
        <rect x="104" y="62" width="54" height="32" rx="3" fill={isTon ? '#b45309' : '#1e293b'} stroke={isTon ? '#fde047' : '#94a3b8'} strokeWidth="2" />
        <text x="131" y="77" textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="800">Q1</text>
        <text x="131" y="88" textAnchor="middle" fill={isTon ? '#fef08a' : '#94a3b8'} fontSize="7.5">{isTon ? 'ON' : 'OFF'}</text>

        {/* SW node to Inductor */}
        <line x1="158" y1="78" x2="210" y2="78" stroke={activeColor} strokeWidth="2.8" strokeDasharray="8 6" strokeDashoffset={dash} />
        <circle cx="186" cy="78" r="4" fill="#38bdf8" />
        <text x="186" y="66" textAnchor="middle" fill="#7dd3fc" fontSize="8.5" fontWeight="700">SW</text>

        {/* Catch Diode (vertical cathode at SW, anode at GND) */}
        <line x1="186" y1="78" x2="186" y2="112" stroke={isTon ? dim : '#34d399'} strokeWidth="2.6" strokeDasharray={isTon ? 'none' : '7 5'} strokeDashoffset={dash} />
        <polygon points="173,138 199,138 186,112" fill={isTon ? '#1e293b' : '#059669'} stroke={isTon ? '#64748b' : '#6ee7b7'} strokeWidth="1.8" />
        <line x1="172" y1="112" x2="200" y2="112" stroke={isTon ? '#64748b' : '#6ee7b7'} strokeWidth="3" />
        <line x1="186" y1="138" x2="186" y2="178" stroke={isTon ? dim : '#34d399'} strokeWidth="2.6" strokeDasharray={isTon ? 'none' : '7 5'} strokeDashoffset={dash} />
        <text x="160" y="132" textAnchor="end" fill={isTon ? '#64748b' : '#6ee7b7'} fontSize="8.5" fontWeight="700">D1</text>

        {/* Inductor L */}
        <path
          d="M 210 78 Q 220 56 230 78 Q 240 56 250 78 Q 260 56 270 78 Q 280 56 290 78"
          fill="none"
          stroke={isTon ? '#facc15' : '#34d399'}
          strokeWidth="3.5"
        />
        <text x="250" y="54" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="700">L · I_pk {fmt(iPeak, 2)}A</text>
        <line x1="290" y1="78" x2="412" y2="78" stroke={activeColor} strokeWidth="2.8" strokeDasharray="8 6" strokeDashoffset={dash} />

        {/* Output Capacitor C */}
        <line x1="342" y1="78" x2="342" y2="118" stroke="#38bdf8" strokeWidth="2" />
        <line x1="326" y1="118" x2="358" y2="118" stroke="#38bdf8" strokeWidth="3.5" />
        <line x1="326" y1="127" x2="358" y2="127" stroke="#38bdf8" strokeWidth="3.5" />
        <line x1="342" y1="127" x2="342" y2="178" stroke="#38bdf8" strokeWidth="2" />
        <text x="364" y="126" fill="#7dd3fc" fontSize="9" fontWeight="700">C</text>

        {/* Load */}
        <rect x="396" y="108" width="32" height="44" rx="2" fill="#064e3b" stroke="#34d399" strokeWidth="1.8" />
        <line x1="412" y1="78" x2="412" y2="108" stroke={activeColor} strokeWidth="2.4" />
        <line x1="412" y1="152" x2="412" y2="178" stroke={activeColor} strokeWidth="2.4" />
        <text x="412" y="133" textAnchor="middle" fill="#d1fae5" fontSize="8.5" fontWeight="700">R_L</text>
        <text x="412" y="68" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontWeight="800">{fmt(vout, 1)}V</text>

        <text x="230" y="200" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">
          {isTon ? 'Boucle active : V_in → Q1 → L → Charge → GND' : 'Boucle active : L → Charge → GND → D1 → L'}
        </text>
      </svg>
    );
  }

  if (id === 'boost') {
    return (
      <svg viewBox="0 0 460 220" className="w-full h-auto">
        <rect x="4" y="4" width="452" height="212" rx="5" fill="#0b1726" stroke={isTon ? '#fbbf24' : '#34d399'} strokeWidth="1.5" />
        <rect x="16" y="14" width="128" height="22" rx="3" fill={isTon ? '#78350f' : '#064e3b'} stroke={activeColor} strokeWidth="1.2" />
        <text x="80" y="29" textAnchor="middle" fill="#f8fafc" fontSize="10" fontWeight="800">
          {isTon ? 'TON · CHARGE BOBINE' : 'TOFF · ÉLÉVATION'}
        </text>
        <text x="442" y="29" textAnchor="end" fill="#94a3b8" fontSize="9.5" fontWeight="700">
          V_in {vin}V → V_out {fmt(vout, 1)}V
        </text>

        {/* GND rail */}
        <line x1="48" y1="178" x2="412" y2="178" stroke="#64748b" strokeWidth="2.5" />

        {/* V_in */}
        <line x1="48" y1="78" x2="48" y2="108" stroke={activeColor} strokeWidth="2.5" />
        <circle cx="48" cy="128" r="20" fill="#1e293b" stroke={activeColor} strokeWidth="2" />
        <text x="48" y="125" textAnchor="middle" fill="#fde68a" fontSize="9" fontWeight="800">V_in</text>
        <text x="48" y="137" textAnchor="middle" fill="#f8fafc" fontSize="8.5">{vin}V</text>
        <line x1="48" y1="148" x2="48" y2="178" stroke={activeColor} strokeWidth="2.5" />

        {/* Inductor L */}
        <line x1="48" y1="78" x2="96" y2="78" stroke={activeColor} strokeWidth="2.8" strokeDasharray="8 6" strokeDashoffset={dash} />
        <path
          d="M 96 78 Q 106 56 116 78 Q 126 56 136 78 Q 146 56 156 78 Q 166 56 176 78"
          fill="none"
          stroke={activeColor}
          strokeWidth="3.5"
        />
        <text x="136" y="54" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="700">L · I_pk {fmt(iPeak, 2)}A</text>
        <line x1="176" y1="78" x2="216" y2="78" stroke={activeColor} strokeWidth="2.8" strokeDasharray="8 6" strokeDashoffset={dash} />

        {/* Switch Q1 to GND */}
        <circle cx="216" cy="78" r="4" fill="#38bdf8" />
        <line x1="216" y1="78" x2="216" y2="108" stroke={isTon ? '#fbbf24' : dim} strokeWidth="2.6" strokeDasharray={isTon ? '7 5' : 'none'} strokeDashoffset={dash} />
        <rect x="190" y="108" width="52" height="36" rx="3" fill={isTon ? '#b45309' : '#1e293b'} stroke={isTon ? '#fde047' : '#94a3b8'} strokeWidth="2" />
        <text x="216" y="124" textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="800">Q1</text>
        <text x="216" y="137" textAnchor="middle" fill={isTon ? '#fef08a' : '#94a3b8'} fontSize="7.5">{isTon ? 'ON' : 'OFF'}</text>
        <line x1="216" y1="144" x2="216" y2="178" stroke={isTon ? '#fbbf24' : dim} strokeWidth="2.6" />

        {/* Series Boost Diode */}
        <line x1="216" y1="78" x2="262" y2="78" stroke={isTon ? dim : '#34d399'} strokeWidth="2.8" strokeDasharray={isTon ? 'none' : '8 6'} strokeDashoffset={dash} />
        <polygon points="262,64 262,92 292,78" fill={isTon ? '#1e293b' : '#059669'} stroke={isTon ? '#64748b' : '#6ee7b7'} strokeWidth="1.8" />
        <line x1="292" y1="62" x2="292" y2="94" stroke={isTon ? '#64748b' : '#6ee7b7'} strokeWidth="3" />
        <text x="276" y="54" textAnchor="middle" fill={isTon ? '#64748b' : '#6ee7b7'} fontSize="8.5" fontWeight="700">D1</text>
        <line x1="292" y1="78" x2="412" y2="78" stroke={isTon ? '#38bdf8' : '#34d399'} strokeWidth="2.8" strokeDasharray={isTon ? 'none' : '8 6'} strokeDashoffset={dash} />

        {/* Output Cap */}
        <line x1="342" y1="78" x2="342" y2="118" stroke="#38bdf8" strokeWidth="2" />
        <line x1="326" y1="118" x2="358" y2="118" stroke="#38bdf8" strokeWidth="3.5" />
        <line x1="326" y1="127" x2="358" y2="127" stroke="#38bdf8" strokeWidth="3.5" />
        <line x1="342" y1="127" x2="342" y2="178" stroke="#38bdf8" strokeWidth="2" />

        {/* Load */}
        <rect x="396" y="108" width="32" height="44" rx="2" fill="#064e3b" stroke="#34d399" strokeWidth="1.8" />
        <line x1="412" y1="78" x2="412" y2="108" stroke="#34d399" strokeWidth="2.4" />
        <line x1="412" y1="152" x2="412" y2="178" stroke="#34d399" strokeWidth="2.4" />
        <text x="412" y="133" textAnchor="middle" fill="#d1fae5" fontSize="8.5" fontWeight="700">R_L</text>
        <text x="412" y="68" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontWeight="800">{fmt(vout, 1)}V</text>

        <text x="230" y="200" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">
          {isTon ? 'Boucle 1 : V_in → L → Q1 → GND  |  C alimente R_L seul' : 'Boucle active : V_in + V_L → D1 → (C // R_L) → GND'}
        </text>
      </svg>
    );
  }

  if (id === 'buck-boost') {
    return (
      <svg viewBox="0 0 460 220" className="w-full h-auto">
        <rect x="4" y="4" width="452" height="212" rx="5" fill="#0b1726" stroke={isTon ? '#fbbf24' : '#34d399'} strokeWidth="1.5" />
        <rect x="16" y="14" width="136" height="22" rx="3" fill={isTon ? '#78350f' : '#064e3b'} stroke={activeColor} strokeWidth="1.2" />
        <text x="84" y="29" textAnchor="middle" fill="#f8fafc" fontSize="10" fontWeight="800">
          {isTon ? 'TON · CHARGE L' : 'TOFF · SORTIE NÉGATIVE'}
        </text>
        <text x="442" y="29" textAnchor="end" fill="#f472b6" fontSize="9.5" fontWeight="800">
          +{vin}V → −{fmt(vout, 1)}V
        </text>

        {/* GND rail */}
        <line x1="48" y1="178" x2="412" y2="178" stroke="#64748b" strokeWidth="2.5" />

        {/* Input */}
        <line x1="48" y1="78" x2="48" y2="108" stroke={isTon ? '#fbbf24' : dim} strokeWidth="2.5" />
        <circle cx="48" cy="128" r="20" fill="#1e293b" stroke={isTon ? '#fbbf24' : '#64748b'} strokeWidth="2" />
        <text x="48" y="125" textAnchor="middle" fill="#fde68a" fontSize="9" fontWeight="800">V_in</text>
        <text x="48" y="137" textAnchor="middle" fill="#f8fafc" fontSize="8.5">{vin}V</text>
        <line x1="48" y1="148" x2="48" y2="178" stroke={isTon ? '#fbbf24' : dim} strokeWidth="2.5" />

        {/* Q1 */}
        <line x1="48" y1="78" x2="108" y2="78" stroke={isTon ? '#fbbf24' : dim} strokeWidth="2.8" strokeDasharray={isTon ? '8 6' : 'none'} strokeDashoffset={dash} />
        <rect x="108" y="62" width="54" height="32" rx="3" fill={isTon ? '#b45309' : '#1e293b'} stroke={isTon ? '#fde047' : '#94a3b8'} strokeWidth="2" />
        <text x="135" y="77" textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="800">Q1</text>
        <text x="135" y="88" textAnchor="middle" fill={isTon ? '#fef08a' : '#94a3b8'} fontSize="7.5">{isTon ? 'ON' : 'OFF'}</text>
        <line x1="162" y1="78" x2="210" y2="78" stroke={activeColor} strokeWidth="2.8" />

        {/* Vertical Inductor L to GND */}
        <circle cx="210" cy="78" r="4" fill="#38bdf8" />
        <path
          d="M 210 78 Q 230 92 210 104 Q 230 116 210 128 Q 230 140 210 152 L 210 178"
          fill="none"
          stroke={activeColor}
          strokeWidth="3.5"
        />
        <text x="234" y="128" fill="#e2e8f0" fontSize="9.5" fontWeight="700">L</text>

        {/* Reversed Diode pointing LEFT (anode at output negative rail, cathode at SW node) */}
        <line x1="210" y1="78" x2="262" y2="78" stroke={isTon ? dim : '#34d399'} strokeWidth="2.8" strokeDasharray={isTon ? 'none' : '8 6'} strokeDashoffset={dash} />
        <polygon points="292,64 292,92 262,78" fill={isTon ? '#1e293b' : '#059669'} stroke={isTon ? '#64748b' : '#6ee7b7'} strokeWidth="1.8" />
        <line x1="262" y1="62" x2="262" y2="94" stroke={isTon ? '#64748b' : '#6ee7b7'} strokeWidth="3" />
        <text x="277" y="54" textAnchor="middle" fill={isTon ? '#64748b' : '#6ee7b7'} fontSize="8.5" fontWeight="700">D1</text>
        <line x1="292" y1="78" x2="412" y2="78" stroke={isTon ? '#38bdf8' : '#34d399'} strokeWidth="2.8" strokeDasharray={isTon ? 'none' : '8 6'} strokeDashoffset={dash} />

        {/* Output Cap (+ at GND!) */}
        <line x1="342" y1="78" x2="342" y2="118" stroke="#38bdf8" strokeWidth="2" />
        <line x1="326" y1="118" x2="358" y2="118" stroke="#38bdf8" strokeWidth="3.5" />
        <line x1="326" y1="127" x2="358" y2="127" stroke="#38bdf8" strokeWidth="3.5" />
        <line x1="342" y1="127" x2="342" y2="178" stroke="#38bdf8" strokeWidth="2" />
        <text x="364" y="122" fill="#f472b6" fontSize="8.5" fontWeight="700">−</text>
        <text x="364" y="138" fill="#6ee7b7" fontSize="8.5" fontWeight="700">+ GND</text>

        {/* Load */}
        <rect x="396" y="108" width="32" height="44" rx="2" fill="#4c1d95" stroke="#c084fc" strokeWidth="1.8" />
        <line x1="412" y1="78" x2="412" y2="108" stroke="#34d399" strokeWidth="2.4" />
        <line x1="412" y1="152" x2="412" y2="178" stroke="#34d399" strokeWidth="2.4" />
        <text x="412" y="133" textAnchor="middle" fill="#ede9fe" fontSize="8.5" fontWeight="700">R_L</text>
        <text x="412" y="68" textAnchor="middle" fill="#f472b6" fontSize="9.5" fontWeight="800">−{fmt(vout, 1)}V</text>

        <text x="230" y="200" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">
          {isTon ? 'TON : V_in → Q1 → L → GND (énergie stockée)' : 'TOFF : L inverse la tension → rail négatif −V_out'}
        </text>
      </svg>
    );
  }

  // Flyback (isolated with opposing dots, RCD snubber, optocoupler!)
  return (
    <svg viewBox="0 0 460 220" className="w-full h-auto">
      <rect x="4" y="4" width="452" height="212" rx="5" fill="#0b1726" stroke={isTon ? '#fbbf24' : '#34d399'} strokeWidth="1.5" />
      <rect x="16" y="14" width="136" height="22" rx="3" fill={isTon ? '#78350f' : '#064e3b'} stroke={activeColor} strokeWidth="1.2" />
      <text x="84" y="29" textAnchor="middle" fill="#f8fafc" fontSize="9.5" fontWeight="800">
        {isTon ? 'TON · STOCKE PRIMA.' : 'TOFF · TRANSFERT SEC.'}
      </text>
      <text x="442" y="29" textAnchor="end" fill="#94a3b8" fontSize="9" fontWeight="700">
        HT {vin}V | 4kV | BT {fmt(vout, 1)}V
      </text>

      {/* Isolation Barrier */}
      <line x1="230" y1="40" x2="230" y2="196" stroke="#7dd3fc" strokeWidth="2" strokeDasharray="5 4" />
      <text x="230" y="208" textAnchor="middle" fill="#7dd3fc" fontSize="8" fontWeight="700">ISOLEMENT 4 kV</text>

      {/* Primary Side */}
      <text x="34" y="64" fill="#fbbf24" fontSize="9.5" fontWeight="800">+{vin}V</text>
      <line x1="48" y1="70" x2="188" y2="70" stroke={isTon ? '#fbbf24' : dim} strokeWidth="2.4" strokeDasharray={isTon ? '7 5' : 'none'} strokeDashoffset={dash} />

      {/* RCD Snubber hint */}
      <rect x="92" y="48" width="68" height="16" rx="2" fill="#172554" stroke="#60a5fa" strokeWidth="1" />
      <text x="126" y="59" textAnchor="middle" fill="#bfdbfe" fontSize="7.5" fontWeight="700">Snubber RCD</text>

      {/* Primary winding + top polarity dot */}
      <circle cx="176" cy="78" r="3" fill="#fde047" />
      <path d="M 188 70 Q 204 82 188 94 Q 204 106 188 118 Q 204 130 188 142" fill="none" stroke={isTon ? '#fbbf24' : '#64748b'} strokeWidth="3" />
      {/* Core bars */}
      <line x1="216" y1="68" x2="216" y2="146" stroke="#94a3b8" strokeWidth="2.5" />
      <line x1="244" y1="68" x2="244" y2="146" stroke="#94a3b8" strokeWidth="2.5" />

      {/* Primary MOSFET + R_CS */}
      <line x1="188" y1="142" x2="128" y2="142" stroke={isTon ? '#fbbf24' : dim} strokeWidth="2.4" />
      <rect x="78" y="128" width="50" height="28" rx="3" fill={isTon ? '#b45309' : '#1e293b'} stroke={isTon ? '#fde047' : '#94a3b8'} strokeWidth="2" />
      <text x="103" y="145" textAnchor="middle" fill="#fff" fontSize="8.5" fontWeight="800">Q1 {isTon ? 'ON' : 'OFF'}</text>
      <line x1="103" y1="156" x2="103" y2="178" stroke={isTon ? '#fbbf24' : dim} strokeWidth="2.4" />
      <rect x="86" y="160" width="34" height="14" rx="2" fill="#065f46" stroke="#34d399" strokeWidth="1" />
      <text x="103" y="170" textAnchor="middle" fill="#d1fae5" fontSize="7" fontWeight="700">R_CS</text>
      <line x1="48" y1="178" x2="188" y2="178" stroke="#64748b" strokeWidth="2.2" />

      {/* Secondary winding + OPPOSING bottom polarity dot */}
      <circle cx="284" cy="134" r="3" fill="#34d399" />
      <path d="M 272 70 Q 256 82 272 94 Q 256 106 272 118 Q 256 130 272 142" fill="none" stroke={isTon ? '#64748b' : '#34d399'} strokeWidth="3" />
      <line x1="272" y1="70" x2="310" y2="70" stroke={isTon ? dim : '#34d399'} strokeWidth="2.4" strokeDasharray={isTon ? 'none' : '7 5'} strokeDashoffset={dash} />

      {/* Schottky Diode */}
      <polygon points="310,58 310,82 336,70" fill={isTon ? '#1e293b' : '#059669'} stroke={isTon ? '#64748b' : '#6ee7b7'} strokeWidth="1.8" />
      <line x1="336" y1="56" x2="336" y2="84" stroke={isTon ? '#64748b' : '#6ee7b7'} strokeWidth="3" />
      <line x1="336" y1="70" x2="416" y2="70" stroke={isTon ? '#38bdf8' : '#34d399'} strokeWidth="2.4" strokeDasharray={isTon ? 'none' : '7 5'} strokeDashoffset={dash} />
      <line x1="272" y1="142" x2="416" y2="142" stroke="#64748b" strokeWidth="2.2" />

      {/* Low-ESR Cap */}
      <line x1="368" y1="70" x2="368" y2="100" stroke="#38bdf8" strokeWidth="2" />
      <line x1="354" y1="100" x2="382" y2="100" stroke="#38bdf8" strokeWidth="3.5" />
      <line x1="354" y1="108" x2="382" y2="108" stroke="#38bdf8" strokeWidth="3.5" />
      <line x1="368" y1="108" x2="368" y2="142" stroke="#38bdf8" strokeWidth="2" />

      {/* Load */}
      <rect x="402" y="88" width="28" height="36" rx="2" fill="#064e3b" stroke="#34d399" strokeWidth="1.5" />
      <text x="416" y="109" textAnchor="middle" fill="#d1fae5" fontSize="8" fontWeight="700">R_L</text>
      <text x="416" y="60" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontWeight="800">{fmt(vout, 1)}V</text>

      {/* Optocoupler feedback arrow */}
      <rect x="196" y="158" width="68" height="26" rx="3" fill="#172554" stroke="#60a5fa" strokeWidth="1.5" />
      <text x="230" y="170" textAnchor="middle" fill="#dbeafe" fontSize="7.5" fontWeight="800">PC817</text>
      <text x="230" y="180" textAnchor="middle" fill="#fde047" fontSize="7">← TL431</text>
      <line x1="392" y1="142" x2="392" y2="171" stroke="#fde047" strokeWidth="1.3" strokeDasharray="3 3" />
      <line x1="392" y1="171" x2="264" y2="171" stroke="#fde047" strokeWidth="1.3" strokeDasharray="3 3" />
      <line x1="196" y1="171" x2="132" y2="171" stroke="#fde047" strokeWidth="1.3" strokeDasharray="3 3" />
    </svg>
  );
};

export const SmpsTopologiesLab: React.FC<SmpsTopologiesLabProps> = ({ lang }) => {
  const [topoId, setTopoId] = useState<SmpsTopologyId>('buck');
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
  }, [topo.id, topo.defaults]);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setPhase((p) => (p + 0.03) % 100), 45);
    return () => window.clearInterval(id);
  }, [playing]);

  const d = Math.max(0.1, Math.min(0.85, dutyPct / 100));
  const cyclePos = phase % 1;
  const isTon = cyclePos < d;

  // Live CCM calculations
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
    } else if (topo.id === 'boost') {
      vout = vin / (1 - d);
      ilAvg = iout / (1 - d);
      dIL = (vin * d * tS) / lH;
      vdsMax = vout;
    } else if (topo.id === 'buck-boost') {
      vout = (vin * d) / (1 - d);
      ilAvg = iout / (1 - d);
      dIL = (vin * d * tS) / lH;
      vdsMax = vin + vout;
    } else {
      // flyback
      vout = vin * turnsRatio * (d / (1 - d));
      ilAvg = (iout * turnsRatio) / (1 - d);
      dIL = (vin * d * tS) / lH;
      // Add ~15% leakage spike assumption clamped by RCD snubber
      vdsMax = vin + vout / Math.max(0.02, turnsRatio) + 60;
    }

    const iPeak = ilAvg + dIL / 2;
    const pOut = vout * iout;
    const eff = topo.id === 'flyback' ? Math.max(76, 89 - iout * 1.4) : Math.max(82, 95 - iout * 1.2);
    return { vout, ilAvg, dIL, iPeak, vdsMax, pOut, eff };
  }, [topo.id, topo.defaults.inductanceUh, topo.defaults.freqKhz, vin, d, iout, turnsRatio]);

  // Dual scope waveform points (V_sw/V_DS and I_L over 2 cycles)
  const { vPts, iPts } = useMemo(() => {
    const vArr: [number, number][] = [];
    const iArr: [number, number][] = [];
    const steps = 80;
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * 2; // 2 cycles
      const c = t % 1;
      const x = 22 + (i / steps) * 396;
      const vHi = c < d ? 0 : 1; // V_DS low when Q1 ON, high when OFF
      const iFrac = c < d ? c / d : 1 - (c - d) / (1 - d);
      vArr.push([x, vHi ? 24 : 58]);
      iArr.push([x, 120 - (0.25 + iFrac * 0.65) * 44]);
    }
    return { vPts: vArr, iPts: iArr };
  }, [d]);

  const toPath = (pts: [number, number][]) =>
    pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');

  const cursorX = 22 + cyclePos * 198;

  return (
    <div className="flex flex-col gap-5">
      {/* Topology Selector Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {SMPS_TOPOLOGIES.map((t) => {
          const active = t.id === topoId;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTopoId(t.id)}
              className={`riso-card text-start p-3.5 cursor-pointer transition-all ${
                active
                  ? 'riso-shadow-green border-[#00875A] dark:border-emerald-400 bg-emerald-50/70 dark:bg-emerald-950/30'
                  : 'hover:border-[#0078BF]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10.5px] font-mono-num font-bold uppercase text-[#00875A] dark:text-emerald-400">
                  {t.isolated ? tr(lang, 'Isolée 4 kV', 'معزولة 4 kV', 'Isolated 4 kV') : tr(lang, 'Non isolée', 'غير معزولة', 'Non-isolated')}
                </span>
              </div>
              <div className="text-sm font-extrabold text-[#0078BF] dark:text-sky-100 mt-1">{t.title[lang]}</div>
              <div className="text-[11px] font-mono-num text-slate-600 dark:text-slate-300 mt-1" dir="ltr">{t.formula}</div>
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
              className={`px-3 py-1.5 text-xs font-bold border cursor-pointer flex items-center gap-1 ${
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
              className={`px-3 py-1.5 text-xs font-bold border cursor-pointer flex items-center gap-1 ${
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

        <div className="mt-5 grid grid-cols-1 xl:grid-cols-[1.2fr_0.8fr] gap-5">
          {/* Left: Live Schematic + Dual Oscilloscope */}
          <div className="flex flex-col gap-4">
            <div dir="ltr">
              <TopologySchematicSvg
                id={topo.id}
                isTon={isTon}
                phase={phase}
                vin={vin}
                vout={calc.vout}
                iPeak={calc.iPeak}
              />
            </div>

            {/* Dual Scope */}
            <div className="border border-[#0078BF]/30 dark:border-sky-400/30 bg-[#060f1a] p-2.5 rounded-[3px]" dir="ltr">
              <div className="flex items-center justify-between text-[10px] font-mono-num mb-1 px-1">
                <span className="text-amber-300 font-bold">CH1 · V_DS(Q1) max {fmt(calc.vdsMax, 0)} V</span>
                <span className="text-emerald-300 font-bold">CH2 · I_L (ΔI={fmt(calc.dIL, 2)} A · I_pk={fmt(calc.iPeak, 2)} A)</span>
              </div>
              <svg viewBox="0 0 440 132" className="w-full h-auto">
                <rect x="20" y="10" width="400" height="58" fill="#0b1726" stroke="#1e293b" />
                <rect x="20" y="72" width="400" height="52" fill="#0b1726" stroke="#1e293b" />
                <path d={toPath(vPts)} fill="none" stroke="#fbbf24" strokeWidth="2.2" />
                <path d={toPath(iPts)} fill="none" stroke="#34d399" strokeWidth="2.2" />
                <line x1={cursorX} y1="10" x2={cursorX} y2="124" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 3" />
                <text x="24" y="21" fill="#fde68a" fontSize="8">V_DS</text>
                <text x="24" y="83" fill="#6ee7b7" fontSize="8">I_L</text>
              </svg>
            </div>
          </div>

          {/* Right: Sliders + Telemetry + Phase Explanation */}
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              <div className="p-2.5 border border-[#00875A]/40 bg-emerald-50/50 dark:bg-emerald-950/25">
                <div className="text-[10px] font-mono-num font-bold text-[#00875A] dark:text-emerald-400">V_out</div>
                <div className="text-lg font-mono-num font-extrabold text-[#005892] dark:text-sky-100" dir="ltr">
                  {topo.id === 'buck-boost' ? '−' : ''}{fmt(calc.vout, 1)} V
                </div>
              </div>
              <div className="p-2.5 border border-[#0078BF]/35 bg-white dark:bg-[#091524]">
                <div className="text-[10px] font-mono-num font-bold text-[#0078BF] dark:text-sky-400">I_L moy</div>
                <div className="text-lg font-mono-num font-extrabold text-[#005892] dark:text-sky-100" dir="ltr">
                  {fmt(calc.ilAvg, 2)} A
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

            {/* Sliders */}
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

              {topo.id === 'flyback' && (
                <label className="flex flex-col gap-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-[#005892] dark:text-sky-200">{tr(lang, 'Rapport de spires N_s / N_p', 'نسبة اللفات N_s / N_p', 'Turns ratio N_s / N_p')}</span>
                    <span className="font-mono-num text-sky-600 dark:text-sky-400" dir="ltr">{fmt(turnsRatio, 2)}</span>
                  </div>
                  <input type="range" min={0.03} max={0.20} step={0.01} value={turnsRatio} onChange={(e) => setTurnsRatio(Number(e.target.value))} className="accent-sky-500 cursor-pointer" />
                </label>
              )}
            </div>

            {/* Active phase description */}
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

        {/* Bench Troubleshooting Strip per Topology */}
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
