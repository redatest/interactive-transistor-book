import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Download,
  Eye,
  Gauge,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import { Lang, tr } from '../../types';

export type Pcb2DTheme = 'paper' | 'dark' | 'blueprint';

export type SchematicOrganKind =
  | 'heater'
  | 'motor'
  | 'pump'
  | 'valve'
  | 'door'
  | 'compressor'
  | 'fan'
  | 'magnetron'
  | 'arc'
  | 'pc'
  | 'battery'
  | 'reversing'
  | 'exv'
  | 'alarm'
  | 'coil'
  | 'cells'
  | 'flame';

export type SchematicSwitchKind =
  | 'relay'
  | 'triac'
  | 'inverter'
  | 'hv'
  | 'lock'
  | 'stepper'
  | 'rectifier';

export interface L10nText {
  fr: string;
  ar: string;
  en: string;
}

export interface SchematicSource {
  id: string;
  title: L10nText;
  value: string;
  sub: L10nText;
  protectionRef: string;
  protectionOk: boolean;
  protectionLabel: L10nText;
  kind: 'mains' | 'battery';
  state: 'live' | 'off' | 'fault';
  explain: L10nText;
}

export interface SchematicSensor {
  id: string;
  zoneId: string;
  label: L10nText;
  value: string;
  ref: string;
  state: 'ok' | 'active' | 'warn' | 'fault' | 'off';
  explain: L10nText;
}

export interface SchematicConverter {
  id: string;
  zoneId: string;
  title: L10nText;
  inputLabel: string;
  outputLabel: string;
  ref: string;
  state: 'live' | 'off' | 'fault';
  danger?: boolean;
  explain: L10nText;
}

export interface SchematicRule {
  text: L10nText;
  state: 'ok' | 'active' | 'warn' | 'fault' | 'off';
}

export interface SchematicBrain {
  zoneId: string;
  title: L10nText;
  ref: string;
  badge: string;
  state: 'live' | 'fault';
  rules: SchematicRule[];
  explain: L10nText;
}

export interface SchematicBranch {
  id: string;
  /** Corresponds to PcbBlockLegend block ID so clicking legend syncs with schematic */
  zoneId: string;
  /** Optional sensor zoneIds that feed this branch's decision */
  sensorIds?: string[];
  powerRail: 'ac' | 'hv-dc' | 'lv-dc' | 'battery';
  switchKind: SchematicSwitchKind;
  switchLabel: L10nText;
  switchRef: string;
  switchStateText?: L10nText;
  /** 0..1 visual power fill for dimmers/inverters */
  dutyPct?: number;
  organKind: SchematicOrganKind;
  organLabel: L10nText;
  organValue: string;
  state: 'on' | 'off' | 'fault' | 'safe';
  /** One-sentence plain-language cause -> effect explanation shown when focused */
  causalText: L10nText;
  /** Natural-language condition ("Si ...") shown in the human-logic panel */
  ifText?: L10nText;
  /** Natural-language action ("alors ...") shown in the human-logic panel */
  thenText?: L10nText;
  /** Short technical measurement hint shown in technician mode */
  techCheck?: L10nText;
  /** Optional multimeter test point reading */
  tpRef?: string;
  tpReading?: string;
  tpExpected?: string;
  /** Label drawn on the output wire when active (e.g. "230 V~", "−4 kV") */
  wireLabel?: string;
  danger?: boolean;
}

export interface Pcb2DSpec {
  boardCode: string;
  rev: string;
  voltageClass: string;
  title: L10nText;
  statusText: string;
  errorCode?: string | null;
  summary: L10nText;
  source: SchematicSource;
  converter: SchematicConverter;
  brain: SchematicBrain;
  sensors: SchematicSensor[];
  branches: SchematicBranch[];
}

interface Palette {
  bg: string;
  surface: string;
  surfaceAlt: string;
  colBg: string;
  colBorder: string;
  border: string;
  borderStrong: string;
  text: string;
  textMuted: string;
  sub: string;
  wireOff: string;
  ac: string;
  hvDc: string;
  lvDc: string;
  battery: string;
  cmd: string;
  sensor: string;
  ok: string;
  warn: string;
  fault: string;
  halo: string;
}

const PALETTES: Record<Pcb2DTheme, Palette> = {
  paper: {
    bg: '#f8fafc',
    surface: '#ffffff',
    surfaceAlt: '#f1f5f9',
    colBg: '#f1f5f9',
    colBorder: '#e2e8f0',
    border: '#cbd5e1',
    borderStrong: '#94a3b8',
    text: '#0f172a',
    textMuted: '#475569',
    sub: '#64748b',
    wireOff: '#cbd5e1',
    ac: '#ea580c',
    hvDc: '#0284c7',
    lvDc: '#059669',
    battery: '#0ea5e9',
    cmd: '#4f46e5',
    sensor: '#a21caf',
    ok: '#059669',
    warn: '#d97706',
    fault: '#dc2626',
    halo: '#f8fafc',
  },
  dark: {
    bg: '#0b1220',
    surface: '#111c30',
    surfaceAlt: '#16243d',
    colBg: '#0f192b',
    colBorder: '#1e2f4b',
    border: '#263a5a',
    borderStrong: '#3b5680',
    text: '#f1f5f9',
    textMuted: '#cbd5e1',
    sub: '#94a3b8',
    wireOff: '#334155',
    ac: '#fb923c',
    hvDc: '#38bdf8',
    lvDc: '#34d399',
    battery: '#38bdf8',
    cmd: '#818cf8',
    sensor: '#e879f9',
    ok: '#34d399',
    warn: '#fbbf24',
    fault: '#fb7185',
    halo: '#0b1220',
  },
  blueprint: {
    bg: '#07192e',
    surface: '#0b2442',
    surfaceAlt: '#103057',
    colBg: '#091f38',
    colBorder: '#1a4270',
    border: '#255a96',
    borderStrong: '#38bdf8',
    text: '#f0f9ff',
    textMuted: '#bae6fd',
    sub: '#7dd3fc',
    wireOff: '#1e4268',
    ac: '#fb923c',
    hvDc: '#38bdf8',
    lvDc: '#4ade80',
    battery: '#38bdf8',
    cmd: '#a5b4fc',
    sensor: '#f0abfc',
    ok: '#4ade80',
    warn: '#fcd34d',
    fault: '#fb7185',
    halo: '#07192e',
  },
};

function clip(txt: string, max: number): string {
  return txt.length > max ? `${txt.slice(0, max - 1)}…` : txt;
}

function renderSwitchGlyph(
  kind: SchematicSwitchKind,
  state: SchematicBranch['state'],
  pal: Palette,
  dutyPct?: number,
  danger?: boolean
) {
  const isOn = state === 'on';
  const isFault = state === 'fault';
  const stroke = isFault ? pal.fault : isOn ? (danger ? pal.fault : pal.ok) : pal.sub;
  const muted = pal.wireOff;

  switch (kind) {
    case 'relay':
      return (
        <g>
          {/* Left & right contact posts */}
          <line x1={-32} y1={2} x2={-14} y2={2} stroke={stroke} strokeWidth={2.4} />
          <line x1={14} y1={2} x2={32} y2={2} stroke={isOn ? stroke : muted} strokeWidth={2.4} />
          <circle cx={-12} cy={2} r={3.2} fill={pal.surface} stroke={stroke} strokeWidth={2} />
          <circle cx={12} cy={2} r={3.2} fill={pal.surface} stroke={isOn ? stroke : muted} strokeWidth={2} />
          {/* Moving contact blade — literally CLOSED or OPEN */}
          <line
            x1={-12}
            y1={2}
            x2={isOn ? 12 : 8}
            y2={isOn ? 2 : -11}
            stroke={stroke}
            strokeWidth={3}
            strokeLinecap="round"
          />
          {isFault && (
            <path d="M-4,-8 L4,0 M4,-8 L-4,0" stroke={pal.fault} strokeWidth={2.2} strokeLinecap="round" />
          )}
        </g>
      );
    case 'lock':
      return (
        <g>
          <line x1={-32} y1={2} x2={-14} y2={2} stroke={stroke} strokeWidth={2.4} />
          <line x1={14} y1={2} x2={32} y2={2} stroke={isOn ? stroke : muted} strokeWidth={2.4} />
          <rect x={-10} y={-5} width={20} height={14} rx={2.5} fill={isOn ? `${stroke}22` : pal.surface} stroke={stroke} strokeWidth={1.8} />
          <path
            d={isOn ? 'M-5,-5 V-10 A5,5 0 0 1 5,-10 V-5' : 'M-5,-5 V-11 A5,5 0 0 1 5,-11'}
            fill="none"
            stroke={stroke}
            strokeWidth={2}
            strokeLinecap="round"
          />
          <circle cx={0} cy={2} r={2} fill={stroke} />
        </g>
      );
    case 'triac':
      return (
        <g>
          <line x1={-32} y1={0} x2={-14} y2={0} stroke={stroke} strokeWidth={2.4} />
          <line x1={14} y1={0} x2={32} y2={0} stroke={isOn ? stroke : muted} strokeWidth={2.4} />
          <polygon points="-11,-7 2,0 -11,7" fill={isOn ? `${stroke}33` : pal.surface} stroke={stroke} strokeWidth={1.8} />
          <polygon points="11,7 -2,0 11,-7" fill={isOn ? `${stroke}33` : pal.surface} stroke={stroke} strokeWidth={1.8} />
          {typeof dutyPct === 'number' && (
            <g transform="translate(-18, 12)">
              <rect width={36} height={4} rx={2} fill={pal.surfaceAlt} stroke={pal.border} strokeWidth={0.7} />
              <rect width={Math.max(0, Math.min(36, (dutyPct / 100) * 36))} height={4} rx={2} fill={stroke} />
            </g>
          )}
        </g>
      );
    case 'inverter':
      return (
        <g>
          <line x1={-32} y1={0} x2={-16} y2={0} stroke={stroke} strokeWidth={2.4} />
          <line x1={16} y1={0} x2={32} y2={0} stroke={isOn ? stroke : muted} strokeWidth={2.4} />
          <rect x={-16} y={-11} width={32} height={22} rx={3} fill={isOn ? `${stroke}22` : pal.surface} stroke={stroke} strokeWidth={1.8} />
          <path d="M-11,2 Q-6,-7 0,0 T11,-2" fill="none" stroke={stroke} strokeWidth={2} strokeLinecap="round" />
        </g>
      );
    case 'hv':
      return (
        <g>
          <line x1={-32} y1={0} x2={-16} y2={0} stroke={stroke} strokeWidth={2.4} />
          <line x1={16} y1={0} x2={32} y2={0} stroke={isOn ? pal.fault : muted} strokeWidth={2.6} />
          <rect x={-16} y={-12} width={32} height={24} rx={3} fill={isOn ? `${pal.fault}22` : pal.surface} stroke={isOn ? pal.fault : stroke} strokeWidth={1.8} />
          <polygon points="1,-8 -5,1 0,1 -2,8 5,-1 0,-1" fill={isOn ? pal.fault : pal.sub} />
        </g>
      );
    case 'stepper':
      return (
        <g>
          <line x1={-32} y1={0} x2={-16} y2={0} stroke={stroke} strokeWidth={2.2} />
          <line x1={16} y1={0} x2={32} y2={0} stroke={isOn ? stroke : muted} strokeWidth={2.2} />
          <rect x={-16} y={-10} width={32} height={20} rx={3} fill={isOn ? `${stroke}1f` : pal.surface} stroke={stroke} strokeWidth={1.8} />
          <path d="M-9,5 L-9,-1 L-3,-1 L-3,-5 L3,-5 L3,-1 L9,-1 L9,5" fill="none" stroke={stroke} strokeWidth={1.8} />
        </g>
      );
    case 'rectifier':
      return (
        <g>
          <line x1={-32} y1={0} x2={-16} y2={0} stroke={stroke} strokeWidth={2.4} />
          <line x1={16} y1={0} x2={32} y2={0} stroke={isOn ? stroke : muted} strokeWidth={2.4} />
          <polygon points="-9,-9 9,0 -9,9" fill={isOn ? `${stroke}2c` : pal.surface} stroke={stroke} strokeWidth={1.8} />
          <line x1={9} y1={-9} x2={9} y2={9} stroke={stroke} strokeWidth={2.6} />
        </g>
      );
  }
}

function renderOrganGlyph(kind: SchematicOrganKind, state: SchematicBranch['state'], pal: Palette) {
  const on = state === 'on';
  const fault = state === 'fault';
  const col = fault ? pal.fault : on ? pal.ok : pal.sub;
  const hot = fault ? pal.fault : on ? '#ea580c' : pal.sub;

  switch (kind) {
    case 'heater':
      return (
        <g>
          <rect x={-18} y={-15} width={36} height={30} rx={5} fill={on ? 'rgba(234,88,12,0.14)' : pal.surfaceAlt} stroke={hot} strokeWidth={1.6} />
          <path d="M-11,4 C-11,-7 -5,-7 -5,4 C-5,-7 1,-7 1,4 C1,-7 7,-7 7,4 C7,-7 11,-7 11,4" fill="none" stroke={hot} strokeWidth={2.2} strokeLinecap="round" />
          {on && (
            <path d="M-6,-9 Q-4,-13 -6,-16 M2,-9 Q4,-13 2,-16" fill="none" stroke="#f59e0b" strokeWidth={1.4} opacity={0.85} />
          )}
        </g>
      );
    case 'motor':
      return (
        <g>
          <circle cx={0} cy={0} r={16} fill={on ? 'rgba(5,150,105,0.12)' : pal.surfaceAlt} stroke={col} strokeWidth={1.8} />
          <g>
            {on && !fault && (
              <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="1.4s" repeatCount="indefinite" />
            )}
            <circle cx={0} cy={0} r={9.5} fill="none" stroke={col} strokeWidth={1.8} strokeDasharray="10 5" />
            <line x1={-6} y1={0} x2={6} y2={0} stroke={col} strokeWidth={2} />
            <line x1={0} y1={-6} x2={0} y2={6} stroke={col} strokeWidth={2} />
          </g>
          <circle cx={0} cy={0} r={2.5} fill={col} />
        </g>
      );
    case 'pump':
      return (
        <g>
          <circle cx={-2} cy={0} r={13} fill={on ? 'rgba(2,132,199,0.14)' : pal.surfaceAlt} stroke={fault ? pal.fault : on ? '#0284c7' : pal.sub} strokeWidth={1.8} />
          <g>
            {on && !fault && (
              <animateTransform attributeName="transform" type="rotate" from="0 -2 0" to="360 -2 0" dur="0.9s" repeatCount="indefinite" />
            )}
            <line x1={-10} y1={0} x2={6} y2={0} stroke={fault ? pal.fault : on ? '#0284c7' : pal.sub} strokeWidth={2} />
            <line x1={-2} y1={-8} x2={-2} y2={8} stroke={fault ? pal.fault : on ? '#0284c7' : pal.sub} strokeWidth={2} />
          </g>
          <path d="M11,0 H19" stroke={on ? '#0284c7' : pal.sub} strokeWidth={2.5} />
          {on && <polygon points="17,-3.5 22,0 17,3.5" fill="#0284c7" />}
        </g>
      );
    case 'valve':
      return (
        <g>
          <rect x={-18} y={-14} width={36} height={28} rx={5} fill={on ? 'rgba(2,132,199,0.14)' : pal.surfaceAlt} stroke={fault ? pal.fault : on ? '#0284c7' : pal.sub} strokeWidth={1.6} />
          <path d="M0,-9 C-5,-2 -8,2 -8,6 A8,8 0 0 0 8,6 C8,2 5,-2 0,-9 Z" fill={on ? '#0284c7' : 'none'} stroke={fault ? pal.fault : on ? '#0284c7' : pal.sub} strokeWidth={1.8} />
        </g>
      );
    case 'door':
      return (
        <g>
          <rect x={-18} y={-14} width={36} height={28} rx={5} fill={on ? 'rgba(5,150,105,0.12)' : pal.surfaceAlt} stroke={col} strokeWidth={1.6} />
          <rect x={-8} y={-2} width={16} height={12} rx={2} fill={on ? col : 'none'} stroke={col} strokeWidth={1.8} />
          <path d={on ? 'M-5,-2 V-6 A5,5 0 0 1 5,-6 V-2' : 'M-5,-2 V-7 A5,5 0 0 1 5,-7'} fill="none" stroke={col} strokeWidth={2} strokeLinecap="round" />
        </g>
      );
    case 'compressor':
      return (
        <g>
          <rect x={-16} y={-15} width={32} height={30} rx={10} fill={on ? 'rgba(2,132,199,0.14)' : pal.surfaceAlt} stroke={fault ? pal.fault : on ? pal.hvDc : pal.sub} strokeWidth={1.8} />
          <g>
            {on && !fault && (
              <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="1.1s" repeatCount="indefinite" />
            )}
            <path d="M0,-8 A8,8 0 1 1 -7,4" fill="none" stroke={fault ? pal.fault : on ? pal.hvDc : pal.sub} strokeWidth={2.3} strokeLinecap="round" />
          </g>
          <circle cx={0} cy={0} r={2.5} fill={fault ? pal.fault : on ? pal.hvDc : pal.sub} />
        </g>
      );
    case 'fan':
      return (
        <g>
          <circle cx={0} cy={0} r={16} fill={on ? 'rgba(5,150,105,0.12)' : pal.surfaceAlt} stroke={col} strokeWidth={1.8} />
          <g>
            {on && !fault && (
              <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="0.95s" repeatCount="indefinite" />
            )}
            <path d="M0,-12 C6,-12 5,-2 0,0 C-5,-2 -6,-12 0,-12 Z" fill={col} />
            <path d="M0,-12 C6,-12 5,-2 0,0 C-5,-2 -6,-12 0,-12 Z" fill={col} transform="rotate(120)" />
            <path d="M0,-12 C6,-12 5,-2 0,0 C-5,-2 -6,-12 0,-12 Z" fill={col} transform="rotate(240)" />
          </g>
          <circle cx={0} cy={0} r={3} fill={pal.surface} stroke={col} strokeWidth={1.5} />
        </g>
      );
    case 'magnetron':
      return (
        <g>
          <rect x={-18} y={-14} width={36} height={28} rx={5} fill={on ? 'rgba(220,38,38,0.14)' : pal.surfaceAlt} stroke={fault ? pal.fault : on ? '#dc2626' : pal.sub} strokeWidth={1.8} />
          <rect x={-12} y={-6} width={10} height={12} rx={2} fill={on ? '#dc2626' : pal.sub} />
          <path d="M2,-5 Q6,0 2,5" fill="none" stroke={on ? '#ea580c' : pal.sub} strokeWidth={1.9} />
          <path d="M7,-8 Q13,0 7,8" fill="none" stroke={on ? '#f59e0b' : pal.sub} strokeWidth={1.7} opacity={on ? 1 : 0.45} />
        </g>
      );
    case 'arc':
      return (
        <g>
          <rect x={-18} y={-14} width={36} height={28} rx={5} fill={on ? 'rgba(56,189,248,0.18)' : pal.surfaceAlt} stroke={fault ? pal.fault : on ? '#0284c7' : pal.sub} strokeWidth={1.8} />
          <line x1={-12} y1={-9} x2={-2} y2={1} stroke={pal.textMuted} strokeWidth={3} strokeLinecap="round" />
          <line x1={-10} y1={9} x2={12} y2={9} stroke={pal.textMuted} strokeWidth={2.5} />
          <polygon points="0,-2 -4,5 2,4 0,9 6,1 1,2" fill={on ? '#38bdf8' : pal.sub} />
        </g>
      );
    case 'pc':
      return (
        <g>
          <rect x={-15} y={-12} width={30} height={19} rx={2.5} fill={on ? 'rgba(5,150,105,0.14)' : pal.surfaceAlt} stroke={col} strokeWidth={1.8} />
          <line x1={-8} y1={11} x2={8} y2={11} stroke={col} strokeWidth={2.2} strokeLinecap="round" />
          <line x1={0} y1={7} x2={0} y2={11} stroke={col} strokeWidth={2} />
          {on && <circle cx={0} cy={-2.5} r={3} fill={col} />}
        </g>
      );
    case 'battery':
      return (
        <g>
          <rect x={-16} y={-10} width={30} height={20} rx={3} fill={pal.surfaceAlt} stroke={col} strokeWidth={1.8} />
          <rect x={14} y={-4} width={4} height={8} rx={1} fill={col} />
          <rect x={-12} y={-6} width={on ? 18 : 8} height={12} rx={1.5} fill={col} opacity={0.85} />
        </g>
      );
    case 'reversing':
      return (
        <g>
          <rect x={-18} y={-14} width={36} height={28} rx={5} fill={on ? 'rgba(234,88,12,0.14)' : 'rgba(2,132,199,0.12)'} stroke={fault ? pal.fault : on ? '#ea580c' : '#0284c7'} strokeWidth={1.7} />
          <path d="M-10,-4 H10 M4,-8 L10,-4 L4,0" fill="none" stroke={on ? '#ea580c' : '#0284c7'} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M10,5 H-10 M-4,1 L-10,5 L-4,9" fill="none" stroke={on ? '#0284c7' : '#64748b'} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    case 'exv':
      return (
        <g>
          <rect x={-18} y={-14} width={36} height={28} rx={5} fill={on ? 'rgba(124,58,237,0.14)' : pal.surfaceAlt} stroke={fault ? pal.fault : on ? '#7c3aed' : pal.sub} strokeWidth={1.7} />
          <polygon points="-10,-6 0,0 -10,6" fill={on ? '#7c3aed' : 'none'} stroke={on ? '#7c3aed' : pal.sub} strokeWidth={1.6} />
          <polygon points="10,-6 0,0 10,6" fill={on ? '#7c3aed' : 'none'} stroke={on ? '#7c3aed' : pal.sub} strokeWidth={1.6} />
        </g>
      );
    case 'alarm':
      return (
        <g>
          <circle cx={-3} cy={0} r={12} fill={on ? 'rgba(245,158,11,0.16)' : pal.surfaceAlt} stroke={fault ? pal.fault : on ? '#d97706' : pal.sub} strokeWidth={1.8} />
          <circle cx={-3} cy={0} r={4} fill={fault ? pal.fault : on ? '#d97706' : 'none'} stroke={fault ? pal.fault : on ? '#d97706' : pal.sub} strokeWidth={1.5} />
          {on && (
            <>
              <path d="M12,-6 Q16,0 12,6" fill="none" stroke="#d97706" strokeWidth={1.8} strokeLinecap="round" />
              <path d="M16,-9 Q21,0 16,9" fill="none" stroke="#d97706" strokeWidth={1.5} strokeLinecap="round" opacity={0.75} />
            </>
          )}
        </g>
      );
    case 'coil':
      return (
        <g>
          <rect x={-18} y={-15} width={36} height={30} rx={6} fill={on ? 'rgba(234,88,12,0.14)' : pal.surfaceAlt} stroke={hot} strokeWidth={1.6} />
          <circle cx={0} cy={0} r={10.5} fill="none" stroke={on ? '#ea580c' : pal.sub} strokeWidth={1.9} />
          <circle cx={0} cy={0} r={6.5} fill="none" stroke={on ? '#f59e0b' : pal.sub} strokeWidth={1.7} />
          <circle cx={0} cy={0} r={2.8} fill={on ? '#fb923c' : pal.sub}>
            {on && !fault && <animate attributeName="r" values="2.2;3.6;2.2" dur="1.1s" repeatCount="indefinite" />}
          </circle>
          {on && !fault && (
            <path d="M-12,-10 Q0,-15 12,-10 M-12,10 Q0,15 12,10" fill="none" stroke="#f59e0b" strokeWidth={1.3} strokeDasharray="3 2" opacity={0.85}>
              <animate attributeName="stroke-dashoffset" from="10" to="0" dur="0.7s" repeatCount="indefinite" />
            </path>
          )}
        </g>
      );
    case 'cells':
      return (
        <g>
          <rect x={-18} y={-13} width={36} height={26} rx={4} fill={on ? 'rgba(14,165,233,0.12)' : pal.surfaceAlt} stroke={col} strokeWidth={1.5} />
          {[-12, -4, 4, 12].map((cx, idx) => (
            <g key={cx}>
              <rect x={cx - 2.7} y={-8} width={5.4} height={16} rx={1.2} fill={fault && idx === 2 ? pal.fault : on ? '#0ea5e9' : pal.sub} opacity={on ? 0.85 : 0.45} />
              <rect x={cx - 1.4} y={-9.8} width={2.8} height={2} rx={0.5} fill={col} />
            </g>
          ))}
        </g>
      );
    case 'flame':
      return (
        <g>
          <rect x={-18} y={-15} width={36} height={30} rx={5} fill={on ? 'rgba(14,165,233,0.16)' : pal.surfaceAlt} stroke={fault ? pal.fault : on ? '#0284c7' : pal.sub} strokeWidth={1.6} />
          <path
            d="M0,10 C-7,10 -9,4 -5,-2 C-3,-6 -1,-9 0,-11 C2,-8 4,-4 6,-1 C9,5 6,10 0,10 Z"
            fill={fault ? pal.fault : on ? '#38bdf8' : 'none'}
            stroke={fault ? pal.fault : on ? '#0284c7' : pal.sub}
            strokeWidth={1.6}
          >
            {on && !fault && <animate attributeName="opacity" values="0.82;1;0.82" dur="0.65s" repeatCount="indefinite" />}
          </path>
          {on && !fault && <path d="M0,8 C-3,8 -3.5,4 -1,0 C0,-2 1,-2 1.5,0 C3.5,4 3,8 0,8 Z" fill="#e0f2fe" />}
        </g>
      );
  }
}

interface Props {
  spec: Pcb2DSpec;
  lang: Lang;
  focusZone: string | null;
  onSelectZone: (id: string | null) => void;
  onHoverZone: (id: string | null) => void;
}

export const AppliancePcb2D: React.FC<Props> = ({
  spec,
  lang,
  focusZone,
  onSelectZone,
  onHoverZone,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [theme, setTheme] = useState<Pcb2DTheme>('paper');
  const [techMode, setTechMode] = useState<boolean>(false);
  const [fullscreen, setFullscreen] = useState<boolean>(false);
  const [tourIndex, setTourIndex] = useState<number | null>(null);
  const [tourPlaying, setTourPlaying] = useState<boolean>(false);

  const pal = PALETTES[theme];

  type TourStep = {
    kind: 'source' | 'converter' | 'sensors' | 'brain' | 'branch';
    zoneId: string;
    branchId?: string;
    title: string;
    compRef: string;
    text: string;
    ifText?: string;
    thenText?: string;
    isFault: boolean;
    isOn?: boolean;
  };

  const tourSteps = useMemo<TourStep[]>(() => {
    const steps: TourStep[] = [
      {
        kind: 'source',
        zoneId: spec.source.id,
        title: spec.source.title[lang],
        compRef: spec.source.protectionRef,
        text: spec.source.explain[lang],
        isFault: spec.source.state === 'fault',
      },
      {
        kind: 'converter',
        zoneId: spec.converter.zoneId,
        title: spec.converter.title[lang],
        compRef: `${spec.converter.ref} → ${spec.brain.ref}`,
        text: spec.converter.explain[lang],
        isFault: spec.converter.state === 'fault',
      },
    ];
    if (spec.sensors.length > 0) {
      steps.push({
        kind: 'sensors',
        zoneId: spec.sensors[0].zoneId,
        title: tr(lang, 'Capteurs & mesures', 'الحسّاسات والقياسات', 'Sensors & feedback'),
        compRef: spec.sensors.map((s) => s.ref).join(' · '),
        text: spec.sensors
          .map((s) => `${s.label[lang]} (${s.value})`)
          .join(' · '),
        isFault: spec.sensors.some((s) => s.state === 'fault'),
      });
    }
    steps.push({
      kind: 'brain',
      zoneId: spec.brain.zoneId,
      title: spec.brain.title[lang],
      compRef: spec.brain.ref,
      text: spec.brain.explain[lang],
      isFault: spec.brain.state === 'fault',
    });
    for (const br of spec.branches) {
      const sRefs = (br.sensorIds ?? [])
        .map((sid) => spec.sensors.find((s) => s.id === sid)?.ref)
        .filter((ref): ref is string => Boolean(ref));
      steps.push({
        kind: 'branch',
        zoneId: br.zoneId,
        branchId: br.id,
        title: br.organLabel[lang],
        compRef: sRefs.length > 0 ? `${sRefs.join(' + ')} → ${br.switchRef}` : br.switchRef,
        text: br.causalText[lang],
        ifText: br.ifText?.[lang],
        thenText: br.thenText?.[lang],
        isFault: br.state === 'fault',
        isOn: br.state === 'on',
      });
    }
    return steps;
  }, [spec, lang]);

  const activeTourStep = tourIndex !== null && tourIndex < tourSteps.length ? tourSteps[tourIndex] : null;

  const tourStepsRef = useRef(tourSteps);
  tourStepsRef.current = tourSteps;
  const onSelectZoneRef = useRef(onSelectZone);
  onSelectZoneRef.current = onSelectZone;

  // Reset guided tour when switching to another machine board
  useEffect(() => {
    setTourPlaying(false);
    setTourIndex(null);
  }, [spec.boardCode]);

  const goToTourStep = (nextIdx: number) => {
    const steps = tourStepsRef.current;
    if (steps.length === 0) return;
    const clamped = Math.max(0, Math.min(steps.length - 1, nextIdx));
    setTourIndex(clamped);
    onSelectZoneRef.current(steps[clamped].zoneId);
  };

  const handleToggleTour = () => {
    if (tourIndex !== null) {
      setTourPlaying(false);
      setTourIndex(null);
      onSelectZone(null);
      return;
    }
    setTourPlaying(true);
    goToTourStep(0);
  };

  const handlePlayPause = () => {
    if (tourIndex === null) {
      setTourPlaying(true);
      goToTourStep(0);
      return;
    }
    if (!tourPlaying && tourIndex >= tourSteps.length - 1) {
      setTourPlaying(true);
      goToTourStep(0);
      return;
    }
    setTourPlaying((p) => !p);
  };

  const handleManualSelectZone = (id: string | null) => {
    setTourPlaying(false);
    setTourIndex(null);
    onSelectZone(id);
  };

  // Auto-advance guided startup animation (uses refs so live sim ticks never reset the timer)
  useEffect(() => {
    if (!tourPlaying || tourIndex === null) return;
    const timer = window.setTimeout(() => {
      const steps = tourStepsRef.current;
      if (tourIndex + 1 < steps.length) {
        const nextIdx = tourIndex + 1;
        setTourIndex(nextIdx);
        onSelectZoneRef.current(steps[nextIdx].zoneId);
      } else {
        setTourPlaying(false);
      }
    }, 2800);
    return () => window.clearTimeout(timer);
  }, [tourPlaying, tourIndex]);

  // Fixed, ultra-clean 4-column LTR layout geometry (1080 × dynamic height)
  const nBranches = Math.max(1, spec.branches.length);
  const rowGap = 12;
  const rowH = nBranches <= 3 ? 112 : nBranches === 4 ? 96 : nBranches === 5 ? 82 : 70;
  const colTop = 58;
  const totalBranchH = nBranches * rowH + (nBranches - 1) * rowGap;
  const canvasH = Math.max(540, colTop + totalBranchH + 64);

  const col1 = { x: 20, w: 218 };
  const col2 = { x: 280, w: 222 };
  const col3 = { x: 556, w: 222 };
  const col4 = { x: 830, w: 230 };

  const sourceBox = { x: col1.x, y: colTop, w: col1.w, h: 120 };
  const convBox = { x: col2.x, y: colTop, w: col2.w, h: 120 };

  const sensorsTop = sourceBox.y + sourceBox.h + 22;
  const sensorsAvailH = totalBranchH - sourceBox.h - 22;
  const nSensors = Math.max(1, spec.sensors.length);
  const sensorGap = 10;
  const sensorH = Math.min(76, Math.max(54, Math.floor((sensorsAvailH - (nSensors - 1) * sensorGap) / nSensors)));

  const brainBox = {
    x: col2.x,
    y: sensorsTop,
    w: col2.w,
    h: Math.max(200, colTop + totalBranchH - sensorsTop),
  };

  // Match active focusZone (or exact tour step, avoiding zoneId collisions)
  const activeBranch = useMemo(() => {
    if (activeTourStep) {
      return activeTourStep.kind === 'branch' && activeTourStep.branchId
        ? spec.branches.find((b) => b.id === activeTourStep.branchId) ?? null
        : null;
    }
    return focusZone ? spec.branches.find((b) => b.zoneId === focusZone || b.id === focusZone) ?? null : null;
  }, [activeTourStep, spec.branches, focusZone]);

  const activeSensor = useMemo(() => {
    if (activeTourStep) return null;
    return focusZone ? spec.sensors.find((s) => s.zoneId === focusZone || s.id === focusZone) ?? null : null;
  }, [activeTourStep, spec.sensors, focusZone]);

  const isSourceFocused = activeTourStep
    ? activeTourStep.kind === 'source' || activeTourStep.kind === 'converter' || activeTourStep.kind === 'branch'
    : !focusZone ||
      focusZone === spec.source.id ||
      focusZone === 'emi' ||
      focusZone === 'mains' ||
      Boolean(activeBranch);
  const isConvFocused = activeTourStep
    ? activeTourStep.kind === 'converter' || activeTourStep.kind === 'brain' || activeTourStep.kind === 'branch'
    : !focusZone ||
      focusZone === spec.converter.zoneId ||
      focusZone === spec.converter.id ||
      Boolean(activeBranch);
  const isBrainFocused = activeTourStep
    ? activeTourStep.kind === 'sensors' || activeTourStep.kind === 'brain' || activeTourStep.kind === 'branch'
    : !focusZone ||
      focusZone === spec.brain.zoneId ||
      Boolean(activeBranch) ||
      Boolean(activeSensor);

  const isBranchSelected = (br: SchematicBranch) =>
    activeTourStep
      ? activeTourStep.kind === 'branch' && activeTourStep.branchId === br.id
      : focusZone === br.zoneId || focusZone === br.id;

  const isSensorDimmed = (s: SchematicSensor) => {
    if (activeTourStep) {
      if (activeTourStep.kind === 'sensors') return false;
      if (activeTourStep.kind === 'branch' && activeBranch) {
        return !(activeBranch.sensorIds?.includes(s.id));
      }
      return true;
    }
    return (
      focusZone !== null &&
      focusZone !== s.zoneId &&
      focusZone !== s.id &&
      !(activeBranch?.sensorIds?.includes(s.id))
    );
  };

  const hasFocus = activeTourStep !== null || focusZone !== null;

  const activeExplanation = useMemo(() => {
    if (activeTourStep && activeTourStep.kind !== 'branch') {
      return {
        title: activeTourStep.title,
        text: activeTourStep.text,
        ifText: null,
        thenText: null,
        components: {
          from: null,
          to: activeTourStep.compRef,
        },
        tip: null,
        tp: null,
        isFault: activeTourStep.isFault,
      };
    }
    if (activeBranch) {
      const sensorRefs = (activeBranch.sensorIds ?? [])
        .map((sid) => spec.sensors.find((s) => s.id === sid)?.ref)
        .filter((ref): ref is string => Boolean(ref));
      return {
        title: `${activeBranch.organLabel[lang]}`,
        text: activeBranch.causalText[lang],
        ifText: activeBranch.ifText?.[lang] ?? null,
        thenText: activeBranch.thenText?.[lang] ?? null,
        components: {
          from: sensorRefs.length > 0 ? sensorRefs.join(' + ') : null,
          to: activeBranch.switchRef,
        },
        tip: techMode && activeBranch.techCheck ? activeBranch.techCheck[lang] : null,
        tp:
          techMode && activeBranch.tpRef
            ? `${activeBranch.tpRef}: ${activeBranch.tpReading ?? ''} (${activeBranch.tpExpected ?? ''})`
            : null,
        isFault: activeBranch.state === 'fault',
      };
    }
    if (activeSensor) {
      return {
        title: activeSensor.label[lang],
        text: activeSensor.explain[lang],
        ifText: null,
        thenText: null,
        components: {
          from: null,
          to: activeSensor.ref,
        },
        tip: null,
        tp: null,
        isFault: activeSensor.state === 'fault',
      };
    }
    if (focusZone === spec.source.id || focusZone === 'emi' || focusZone === 'mains') {
      return {
        title: spec.source.title[lang],
        text: spec.source.explain[lang],
        ifText: null,
        thenText: null,
        components: {
          from: null,
          to: spec.source.protectionRef,
        },
        tip: null,
        tp: null,
        isFault: spec.source.state === 'fault',
      };
    }
    if (focusZone === spec.converter.zoneId) {
      return {
        title: spec.converter.title[lang],
        text: spec.converter.explain[lang],
        ifText: null,
        thenText: null,
        components: {
          from: spec.converter.ref,
          to: spec.brain.ref,
        },
        tip: null,
        tp: null,
        isFault: spec.converter.state === 'fault',
      };
    }
    if (focusZone === spec.brain.zoneId) {
      return {
        title: spec.brain.title[lang],
        text: spec.brain.explain[lang],
        ifText: null,
        thenText: null,
        components: {
          from: null,
          to: spec.brain.ref,
        },
        tip: null,
        tp: null,
        isFault: spec.brain.state === 'fault',
      };
    }
    return {
      title: tr(lang, 'Principe général', 'المبدأ العام', 'Overall flow'),
      text: spec.summary[lang],
      ifText: null,
      thenText: null,
      components: null,
      tip: null,
      tp: null,
      isFault: Boolean(spec.errorCode),
    };
  }, [activeTourStep, activeBranch, activeSensor, focusZone, spec, lang, techMode]);

  const railColor = (rail: SchematicBranch['powerRail']) => {
    switch (rail) {
      case 'ac':
        return pal.ac;
      case 'hv-dc':
        return pal.hvDc;
      case 'lv-dc':
        return pal.lvDc;
      case 'battery':
        return pal.battery;
    }
  };

  const stateBadge = (st: SchematicBranch['state']) => {
    switch (st) {
      case 'on':
        return { txt: tr(lang, 'ACTIF', 'يعمل', 'ON'), col: pal.ok };
      case 'safe':
        return { txt: tr(lang, 'SÉC.', 'آمن', 'SAFE'), col: pal.hvDc };
      case 'fault':
        return { txt: tr(lang, 'PANNE', 'عطل', 'FAULT'), col: pal.fault };
      default:
        return { txt: tr(lang, 'ARRÊT', 'متوقف', 'OFF'), col: pal.sub };
    }
  };

  const handleExportSvg = () => {
    const node = svgRef.current;
    if (!node) return;
    const xml = new XMLSerializer().serializeToString(node);
    const blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${spec.boardCode.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-schema.svg`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const containerCls = fullscreen
    ? 'fixed inset-3 z-50 flex flex-col border border-[var(--line)] bg-[var(--bg-surface)] shadow-2xl rounded-lg overflow-hidden'
    : 'flex flex-col border border-[var(--line)] bg-[var(--bg-surface)] rounded-lg overflow-hidden';

  const powerBusX = 520;
  const cmdBusX = 538;

  return (
    <div className={containerCls}>
      {/* Barre supérieure compacte */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-[var(--line)] bg-[var(--bg-muted)]">
        <div className="flex flex-wrap items-center gap-3 min-w-0">
          <div className="flex items-center gap-2 min-w-0">
            <Zap className="w-4 h-4 text-[#0078BF] dark:text-sky-400 shrink-0" />
            <span className="font-semibold text-sm text-[var(--ink)] truncate">
              {spec.title[lang]}
            </span>
          </div>
          <span className="text-xs text-[var(--ink-2)] hidden md:inline whitespace-nowrap">
            {spec.boardCode} · {spec.voltageClass}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {/* Mode Clair / Technicien */}
          <div className="inline-flex items-center p-0.5 rounded-md bg-[var(--bg-surface)] border border-[var(--line)]">
            <button
              type="button"
              onClick={() => setTechMode(false)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                !techMode
                  ? 'bg-[#0078BF] text-white dark:bg-sky-500 dark:text-slate-950'
                  : 'text-[var(--ink-2)] hover:text-[var(--ink)]'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              {tr(lang, 'Clair', 'مبسّط', 'Simple')}
            </button>
            <button
              type="button"
              onClick={() => setTechMode(true)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                techMode
                  ? 'bg-[#0078BF] text-white dark:bg-sky-500 dark:text-slate-950'
                  : 'text-[var(--ink-2)] hover:text-[var(--ink)]'
              }`}
            >
              <Wrench className="w-3.5 h-3.5" />
              {tr(lang, 'Technicien', 'تقني', 'Technician')}
            </button>
          </div>

          {/* Animation pas à pas du démarrage */}
          <button
            type="button"
            onClick={handleToggleTour}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
              tourIndex !== null
                ? 'border-[#0078BF] bg-[#0078BF] text-white dark:border-sky-400 dark:bg-sky-500 dark:text-slate-950'
                : 'border-[var(--line)] bg-[var(--bg-surface)] text-[var(--ink)] hover:border-[#0078BF] hover:text-[#0078BF] dark:hover:text-sky-400'
            }`}
          >
            {tourPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{tr(lang, 'Pas à pas', 'خطوة بخطوة', 'Step-by-step')}</span>
          </button>

          {/* Thème du plan */}
          <div className="inline-flex items-center p-0.5 rounded-md bg-[var(--bg-surface)] border border-[var(--line)]">
            {(
              [
                { id: 'paper', label: tr(lang, 'Clair', 'فاتح', 'Light') },
                { id: 'dark', label: tr(lang, 'Sombre', 'داكن', 'Dark') },
                { id: 'blueprint', label: tr(lang, 'Bleu', 'أزرق', 'Blue') },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTheme(t.id)}
                className={`px-2 py-1 rounded text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                  theme === t.id
                    ? 'bg-[var(--bg-muted)] text-[var(--ink)] font-semibold'
                    : 'text-[var(--ink-2)] hover:text-[var(--ink)]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleExportSvg}
            aria-label={tr(lang, 'Télécharger SVG', 'تحميل SVG', 'Download SVG')}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[var(--line)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--ink)] hover:border-[#0078BF] cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            <span>SVG</span>
          </button>

          <button
            type="button"
            onClick={() => setFullscreen((f) => !f)}
            aria-label={tr(lang, 'Plein écran', 'ملء الشاشة', 'Fullscreen')}
            className="p-1.5 rounded-md border border-[var(--line)] bg-[var(--bg-surface)] text-[var(--ink)] hover:border-[#0078BF] cursor-pointer"
          >
            {fullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Sélecteur rapide de chaîne : Suivre un trajet exact de gauche à droite */}
      <div className="flex flex-wrap items-center gap-1.5 px-4 py-2 border-b border-[var(--line)] bg-[var(--bg-surface)]">
        <span className="text-xs font-medium text-[var(--ink-2)] me-1 whitespace-nowrap">
          {tr(lang, 'Suivre une chaîne :', 'تتبّع مسار:', 'Trace a path:')}
        </span>
        <button
          type="button"
          onClick={() => handleManualSelectZone(null)}
          className={`px-2.5 py-1 rounded text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
            focusZone === null && tourIndex === null
              ? 'bg-[var(--ink)] text-[var(--bg-surface)]'
              : 'text-[var(--ink-2)] hover:text-[var(--ink)] hover:bg-[var(--bg-muted)]'
          }`}
        >
          {tr(lang, 'Vue complète', 'الكل', 'All paths')}
        </button>
        {spec.branches.map((br) => {
          const isSel = isBranchSelected(br);
          return (
            <button
              key={br.id}
              type="button"
              onClick={() => handleManualSelectZone(isSel ? null : br.zoneId)}
              className={`px-2.5 py-1 rounded text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                isSel
                  ? br.state === 'fault'
                    ? 'bg-rose-600 text-white'
                    : 'bg-[#0078BF] text-white dark:bg-sky-500 dark:text-slate-950'
                  : br.state === 'fault'
                  ? 'text-rose-600 dark:text-rose-400 hover:bg-rose-500/10'
                  : 'text-[var(--ink-2)] hover:text-[var(--ink)] hover:bg-[var(--bg-muted)]'
              }`}
            >
              {br.state === 'fault' ? '⚠ ' : br.state === 'on' ? '● ' : ''}
              {br.organLabel[lang]}
            </button>
          );
        })}
      </div>

      {/* Bandeau de contrôle « Pas à pas » du démarrage */}
      {activeTourStep && tourIndex !== null && (
        <div
          className={`flex flex-col gap-2 px-4 py-2.5 border-b border-[var(--line)] ${
            activeTourStep.isFault
              ? 'bg-rose-500/10'
              : 'bg-[#0078BF]/8 dark:bg-sky-500/10'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span
                className={`text-[11px] font-bold px-2 py-0.5 rounded whitespace-nowrap ${
                  activeTourStep.isFault
                    ? 'bg-rose-600 text-white'
                    : 'bg-[#0078BF] text-white dark:bg-sky-500 dark:text-slate-950'
                }`}
              >
                {tr(
                  lang,
                  `Étape ${tourIndex + 1} / ${tourSteps.length}`,
                  `خطوة ${tourIndex + 1} / ${tourSteps.length}`,
                  `Step ${tourIndex + 1} / ${tourSteps.length}`
                )}
              </span>
              <span className="text-xs sm:text-sm font-semibold text-[var(--ink)] truncate">
                {activeTourStep.title}
              </span>
              <span
                className="text-[11px] font-mono font-semibold text-[var(--ink-2)] hidden sm:inline truncate"
                dir="ltr"
              >
                {activeTourStep.compRef}
              </span>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setTourPlaying(false);
                  goToTourStep(tourIndex - 1);
                }}
                disabled={tourIndex === 0}
                aria-label={tr(lang, 'Étape précédente', 'الخطوة السابقة', 'Previous step')}
                className="p-1.5 rounded border border-[var(--line)] bg-[var(--bg-surface)] text-[var(--ink)] hover:border-[#0078BF] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
              >
                <SkipBack className="w-3.5 h-3.5 rtl:rotate-180" />
              </button>
              <button
                type="button"
                onClick={handlePlayPause}
                aria-label={tourPlaying ? tr(lang, 'Pause', 'إيقاف مؤقت', 'Pause') : tr(lang, 'Lire', 'تشغيل', 'Play')}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#0078BF] bg-[#0078BF] text-white dark:border-sky-400 dark:bg-sky-500 dark:text-slate-950 text-xs font-semibold cursor-pointer whitespace-nowrap"
              >
                {tourPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>{tr(lang, 'Pause', 'إيقاف', 'Pause')}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>
                      {tourIndex >= tourSteps.length - 1
                        ? tr(lang, 'Rejouer', 'إعادة', 'Replay')
                        : tr(lang, 'Lire', 'تشغيل', 'Play')}
                    </span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTourPlaying(false);
                  goToTourStep(tourIndex + 1);
                }}
                disabled={tourIndex >= tourSteps.length - 1}
                aria-label={tr(lang, 'Étape suivante', 'الخطوة التالية', 'Next step')}
                className="p-1.5 rounded border border-[var(--line)] bg-[var(--bg-surface)] text-[var(--ink)] hover:border-[#0078BF] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
              >
                <SkipForward className="w-3.5 h-3.5 rtl:rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setTourPlaying(false);
                  goToTourStep(0);
                }}
                aria-label={tr(lang, 'Recommencer', 'إعادة من البداية', 'Restart')}
                className="p-1.5 rounded border border-[var(--line)] bg-[var(--bg-surface)] text-[var(--ink)] hover:border-[#0078BF] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setTourPlaying(false);
                  setTourIndex(null);
                  onSelectZone(null);
                }}
                aria-label={tr(lang, 'Fermer le guide', 'إغلاق الدليل', 'Close walkthrough')}
                className="p-1.5 rounded border border-[var(--line)] bg-[var(--bg-surface)] text-[var(--ink-2)] hover:text-[var(--ink)] hover:border-rose-400 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Barre de progression cliquable */}
          <div className="flex items-center gap-1">
            {tourSteps.map((st, idx) => (
              <button
                key={`step-seg-${idx}`}
                type="button"
                onClick={() => {
                  setTourPlaying(false);
                  goToTourStep(idx);
                }}
                title={st.title}
                aria-label={`${idx + 1}. ${st.title}`}
                className={`h-1.5 flex-1 rounded-full transition-colors cursor-pointer ${
                  idx === tourIndex
                    ? st.isFault
                      ? 'bg-rose-600'
                      : 'bg-[#0078BF] dark:bg-sky-400'
                    : idx < tourIndex
                    ? st.isFault
                      ? 'bg-rose-400/70'
                      : 'bg-[#0078BF]/45 dark:bg-sky-400/45'
                    : 'bg-[var(--line)]'
                }`}
              />
            ))}
          </div>

          {/* Phrase simple de l'étape active */}
          {activeTourStep.ifText && activeTourStep.thenText ? (
            <p className="text-xs text-[var(--ink)] leading-snug">
              <span className="font-bold text-[#0078BF] dark:text-sky-400">
                {tr(lang, 'SI', 'إذا', 'IF')}
              </span>{' '}
              {activeTourStep.ifText}{' '}
              <span className="font-bold text-[#00875A] dark:text-emerald-400">
                {tr(lang, '→ ALORS', '← فإنّ', '→ THEN')}
              </span>{' '}
              {activeTourStep.thenText}
            </p>
          ) : (
            <p className="text-xs text-[var(--ink)] leading-snug">
              {activeTourStep.text}
            </p>
          )}
        </div>
      )}

      {/* Canevas vectoriel 4 colonnes — Lecture strictement de GAUCHE → DROITE */}
      <div
        dir="ltr"
        className={`relative overflow-auto ${fullscreen ? 'flex-1 min-h-0' : ''}`}
        style={{ backgroundColor: pal.bg }}
      >
        <svg
          ref={svgRef}
          viewBox={`0 0 1080 ${canvasH}`}
          className="w-full h-auto min-w-[760px] block select-none"
          role="img"
          aria-label={spec.title[lang]}
        >
          <defs>
            <marker id={`${uid}-arr-ac`} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0 1 L9 5 L0 9 z" fill={pal.ac} />
            </marker>
            <marker id={`${uid}-arr-hv`} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0 1 L9 5 L0 9 z" fill={pal.hvDc} />
            </marker>
            <marker id={`${uid}-arr-lv`} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0 1 L9 5 L0 9 z" fill={pal.lvDc} />
            </marker>
            <marker id={`${uid}-arr-cmd`} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M0 1 L9 5 L0 9 z" fill={pal.cmd} />
            </marker>
            <marker id={`${uid}-arr-sens`} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M0 1 L9 5 L0 9 z" fill={pal.sensor} />
            </marker>
            <marker id={`${uid}-arr-fault`} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0 1 L9 5 L0 9 z" fill={pal.fault} />
            </marker>
            <marker id={`${uid}-arr-off`} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M0 1 L9 5 L0 9 z" fill={pal.sub} />
            </marker>
          </defs>

          <rect width="1080" height={canvasH} fill={pal.bg} />

          {/* 4 colonnes structurales de fond avec en-têtes clairs */}
          {[
            { x: col1.x - 6, w: col1.w + 12, title: tr(lang, '1. Entrées & capteurs', '1. المدخلات والحسّاسات', '1. Inputs & sensors'), col: pal.ac },
            { x: col2.x - 6, w: col2.w + 12, title: tr(lang, '2. Alimentation & cerveau', '2. التغذية والمعالج', '2. Power & brain'), col: pal.cmd },
            { x: col3.x - 6, w: col3.w + 12, title: tr(lang, '3. Interrupteurs', '3. مفاتيح التحكّم', '3. Power switches'), col: pal.hvDc },
            { x: col4.x - 6, w: col4.w + 12, title: tr(lang, '4. Organes réels', '4. أجزاء الجهاز الفعلية', '4. Real machine parts'), col: pal.ok },
          ].map((c, idx) => (
            <g key={idx}>
              <rect
                x={c.x}
                y={14}
                width={c.w}
                height={canvasH - 64}
                rx={10}
                fill={pal.colBg}
                stroke={pal.colBorder}
                strokeWidth={1}
                opacity={0.72}
              />
              <text
                x={c.x + c.w / 2}
                y={37}
                textAnchor="middle"
                fontSize="12"
                fontWeight={700}
                fill={pal.text}
                fontFamily="ui-sans-serif, system-ui, -apple-system, sans-serif"
              >
                {c.title}
              </text>
              <line x1={c.x + 12} y1={46} x2={c.x + c.w - 12} y2={46} stroke={c.col} strokeWidth={2} opacity={0.55} />
            </g>
          ))}

          {/* Petites flèches directionnelles entre les en-têtes de colonnes */}
          {[246, 514, 788].map((ax) => (
            <g key={ax} transform={`translate(${ax}, 33)`} opacity={0.65}>
              <path d="M0,0 H16 M11,-4.5 L16,0 L11,4.5" fill="none" stroke={pal.textMuted} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          ))}

          {/* ── PISTES CONTINUES : SOURCE → CONVERTISSEUR → BUS PUISSANCE ── */}
          {/* Source → Convertisseur */}
          <g opacity={isSourceFocused && isConvFocused ? 1 : 0.25}>
            <line
              x1={sourceBox.x + sourceBox.w}
              y1={sourceBox.y + 60}
              x2={convBox.x - 2}
              y2={convBox.y + 60}
              stroke={spec.source.state === 'fault' ? pal.fault : spec.source.kind === 'battery' ? pal.battery : pal.ac}
              strokeWidth={3.4}
              markerEnd={`url(#${uid}-arr-${spec.source.state === 'fault' ? 'fault' : spec.source.kind === 'battery' ? 'hv' : 'ac'})`}
            />
            {spec.source.state === 'live' && (
              <line
                x1={sourceBox.x + sourceBox.w}
                y1={sourceBox.y + 60}
                x2={convBox.x - 2}
                y2={convBox.y + 60}
                stroke="#ffffff"
                strokeWidth={1.6}
                strokeDasharray="6 10"
              >
                <animate attributeName="stroke-dashoffset" from="16" to="0" dur="0.8s" repeatCount="indefinite" />
              </line>
            )}
          </g>

          {/* Rail d'alimentation vertical dans la gouttière B (Col 2 → Col 3) */}
          {spec.branches.length > 0 && (() => {
            const firstCy = colTop + rowH / 2;
            const lastCy = colTop + (nBranches - 1) * (rowH + rowGap) + rowH / 2;
            const anyPowerOn = spec.source.state === 'live' && spec.source.protectionOk;
            const busCol = spec.source.state === 'fault' ? pal.fault : spec.source.kind === 'battery' ? pal.battery : pal.ac;
            return (
              <g opacity={hasFocus && !activeBranch ? 0.25 : 0.95}>
                {/* From converter right edge to vertical bus */}
                <line x1={convBox.x + convBox.w} y1={convBox.y + 52} x2={powerBusX} y2={convBox.y + 52} stroke={anyPowerOn ? busCol : pal.wireOff} strokeWidth={3.2} />
                {/* Vertical distribution rail */}
                <line
                  x1={powerBusX}
                  y1={Math.min(convBox.y + 52, firstCy)}
                  x2={powerBusX}
                  y2={lastCy}
                  stroke={anyPowerOn ? busCol : pal.wireOff}
                  strokeWidth={3.2}
                />
                {anyPowerOn && (
                  <line
                    x1={powerBusX}
                    y1={Math.min(convBox.y + 52, firstCy)}
                    x2={powerBusX}
                    y2={lastCy}
                    stroke="#ffffff"
                    strokeWidth={1.3}
                    strokeDasharray="6 12"
                    opacity={0.85}
                  >
                    <animate attributeName="stroke-dashoffset" from="18" to="0" dur="1.1s" repeatCount="indefinite" />
                  </line>
                )}
              </g>
            );
          })()}

          {/* Bus vertical de commande (Cerveau → Interrupteurs) */}
          {spec.branches.length > 0 && (() => {
            const firstCy = colTop + rowH / 2 + 14;
            const lastCy = colTop + (nBranches - 1) * (rowH + rowGap) + rowH / 2 + 14;
            const brainOutY = brainBox.y + Math.min(90, brainBox.h / 2);
            return (
              <g opacity={hasFocus && !activeBranch ? 0.22 : 0.9}>
                <line x1={brainBox.x + brainBox.w} y1={brainOutY} x2={cmdBusX} y2={brainOutY} stroke={pal.cmd} strokeWidth={2.2} />
                <line
                  x1={cmdBusX}
                  y1={Math.min(brainOutY, firstCy)}
                  x2={cmdBusX}
                  y2={Math.max(brainOutY, lastCy)}
                  stroke={pal.cmd}
                  strokeWidth={2}
                  strokeDasharray="4 3"
                />
              </g>
            );
          })()}

          {/* ── CAPTEURS → CERVEAU (Gouttière A) ── */}
          {spec.sensors.map((s, idx) => {
            const sy = sensorsTop + idx * (sensorH + sensorGap);
            const cy = sy + sensorH / 2;
            const isDim = isSensorDimmed(s);
            const sCol = s.state === 'fault' ? pal.fault : s.state === 'warn' ? pal.warn : s.state === 'active' || s.state === 'ok' ? pal.sensor : pal.sub;
            return (
              <g key={`sw-${s.id}`} opacity={isDim ? 0.2 : 1}>
                <line
                  x1={col1.x + col1.w}
                  y1={cy}
                  x2={col2.x - 2}
                  y2={cy}
                  stroke={sCol}
                  strokeWidth={2}
                  strokeDasharray={s.state === 'off' ? '4 4' : undefined}
                  markerEnd={`url(#${uid}-arr-${s.state === 'fault' ? 'fault' : 'sens'})`}
                />
                {s.state === 'active' && (
                  <circle cx={col1.x + col1.w + 18} cy={cy} r={2.8} fill={sCol}>
                    <animate attributeName="cx" from={`${col1.x + col1.w + 4}`} to={`${col2.x - 8}`} dur="1.6s" repeatCount="indefinite" />
                  </circle>
                )}
              </g>
            );
          })}

          {/* ── LIGNES HORIZONTALES PAR BRANCHE (BUS → INTERRUPTEUR → ORGANE) ── */}
          {spec.branches.map((br, idx) => {
            const y = colTop + idx * (rowH + rowGap);
            const pY = y + rowH / 2 - 4;
            const cY = y + rowH / 2 + 14;
            const isSelected = isBranchSelected(br);
            const isDim = hasFocus && !isSelected;
            const pCol = br.state === 'fault' ? pal.fault : railColor(br.powerRail);
            const outCol = br.state === 'fault' ? pal.fault : br.state === 'on' ? (br.danger ? pal.fault : pCol) : pal.wireOff;
            const outArr = br.state === 'fault' ? 'fault' : br.state === 'on' ? (br.danger ? 'fault' : br.powerRail === 'ac' ? 'ac' : br.powerRail === 'lv-dc' ? 'lv' : 'hv') : 'off';

            return (
              <g key={`wire-${br.id}`} opacity={isDim ? 0.18 : 1}>
                {/* Alimentation : Rail → Entrée Interrupteur */}
                <circle cx={powerBusX} cy={pY} r={3.6} fill={spec.source.protectionOk ? pCol : pal.wireOff} />
                <line
                  x1={powerBusX}
                  y1={pY}
                  x2={col3.x - 2}
                  y2={pY}
                  stroke={spec.source.protectionOk ? pCol : pal.wireOff}
                  strokeWidth={isSelected ? 3.2 : 2.5}
                />

                {/* Commande : Rail MCU → Bobine / Grille Interrupteur */}
                <circle cx={cmdBusX} cy={cY} r={3} fill={br.state === 'on' ? pal.cmd : pal.wireOff} />
                <line
                  x1={cmdBusX}
                  y1={cY}
                  x2={col3.x - 2}
                  y2={cY}
                  stroke={br.state === 'on' || br.state === 'fault' ? pal.cmd : pal.wireOff}
                  strokeWidth={isSelected ? 2.4 : 1.7}
                  strokeDasharray="4 3"
                  markerEnd={`url(#${uid}-arr-cmd)`}
                />

                {/* Sortie directe : Interrupteur → Organe réel */}
                <line
                  x1={col3.x + col3.w}
                  y1={pY}
                  x2={col4.x - 3}
                  y2={pY}
                  stroke={outCol}
                  strokeWidth={br.state === 'on' || isSelected ? 3.4 : 2.2}
                  strokeDasharray={br.state === 'off' ? '5 4' : undefined}
                  markerEnd={`url(#${uid}-arr-${outArr})`}
                />
                {br.state === 'on' && (
                  <line
                    x1={col3.x + col3.w}
                    y1={pY}
                    x2={col4.x - 6}
                    y2={pY}
                    stroke="#ffffff"
                    strokeWidth={1.5}
                    strokeDasharray="5 10"
                  >
                    <animate attributeName="stroke-dashoffset" from="15" to="0" dur={br.switchKind === 'inverter' ? '0.6s' : '0.95s'} repeatCount="indefinite" />
                  </line>
                )}
                {br.state === 'fault' && (
                  <g transform={`translate(${(col3.x + col3.w + col4.x) / 2}, ${pY})`}>
                    <circle r={8} fill={pal.fault} stroke="#ffffff" strokeWidth={1.5} />
                    <path d="M-3.5,-3.5 L3.5,3.5 M3.5,-3.5 L-3.5,3.5" stroke="#ffffff" strokeWidth={1.8} strokeLinecap="round" />
                  </g>
                )}
                {br.wireLabel && br.state !== 'fault' && (
                  <text
                    x={(col3.x + col3.w + col4.x) / 2}
                    y={pY - 8}
                    textAnchor="middle"
                    fontSize="8.5"
                    fontWeight={700}
                    fill={br.state === 'on' ? outCol : pal.sub}
                    fontFamily="ui-monospace, monospace"
                  >
                    {br.wireLabel}
                  </text>
                )}
              </g>
            );
          })}

          {/* ── COL 1 (HAUT) : SOURCE D'ENTRÉE & PROTECTION ── */}
          <g
            className="cursor-pointer"
            opacity={isSourceFocused ? 1 : 0.25}
            onClick={() => handleManualSelectZone(focusZone === spec.source.id ? null : spec.source.id)}
            onMouseEnter={() => onHoverZone(spec.source.id)}
            onMouseLeave={() => onHoverZone(null)}
          >
            <rect
              x={sourceBox.x}
              y={sourceBox.y}
              width={sourceBox.w}
              height={sourceBox.h}
              rx={8}
              fill={pal.surface}
              stroke={spec.source.state === 'fault' ? pal.fault : spec.source.kind === 'battery' ? pal.battery : pal.ac}
              strokeWidth={2}
            />
            <text x={sourceBox.x + 14} y={sourceBox.y + 24} fontSize="11.5" fontWeight={700} fill={pal.text} fontFamily="ui-sans-serif, system-ui, sans-serif">
              {clip(spec.source.title[lang], 24)}
            </text>
            <text x={sourceBox.x + 14} y={sourceBox.y + 52} fontSize="18" fontWeight={800} fill={spec.source.state === 'fault' ? pal.fault : spec.source.kind === 'battery' ? pal.battery : pal.ac} fontFamily="ui-monospace, monospace">
              {spec.source.value}
            </text>
            <text x={sourceBox.x + 14} y={sourceBox.y + 71} fontSize="10.2" fill={pal.textMuted} fontFamily="ui-sans-serif, system-ui, sans-serif">
              {clip(spec.source.sub[lang], 30)}
            </text>
            <line x1={sourceBox.x + 12} y1={sourceBox.y + 84} x2={sourceBox.x + sourceBox.w - 12} y2={sourceBox.y + 84} stroke={pal.colBorder} strokeWidth={1} />
            <text
              x={sourceBox.x + 14}
              y={sourceBox.y + 104}
              fontSize="10"
              fontWeight={700}
              fill={spec.source.protectionOk ? pal.ok : pal.fault}
              fontFamily="ui-sans-serif, system-ui, sans-serif"
            >
              {spec.source.protectionOk ? '✓ ' : '✕ '}
              {clip(spec.source.protectionLabel[lang], 18)}
            </text>
            <text
              x={sourceBox.x + sourceBox.w - 12}
              y={sourceBox.y + 104}
              textAnchor="end"
              fontSize="8.8"
              fontWeight={700}
              fill={pal.sub}
              fontFamily="ui-monospace, monospace"
            >
              {clip(spec.source.protectionRef, 12)}
            </text>
          </g>

          {/* ── COL 1 (BAS) : CAPTEURS & SÉCURITÉS ── */}
          {spec.sensors.map((s, idx) => {
            const sy = sensorsTop + idx * (sensorH + sensorGap);
            const isDim = isSensorDimmed(s);
            const sCol = s.state === 'fault' ? pal.fault : s.state === 'warn' ? pal.warn : s.state === 'active' || s.state === 'ok' ? pal.sensor : pal.sub;
            return (
              <g
                key={s.id}
                className="cursor-pointer"
                opacity={isDim ? 0.22 : 1}
                onClick={() => handleManualSelectZone(focusZone === s.zoneId ? null : s.zoneId)}
                onMouseEnter={() => onHoverZone(s.zoneId)}
                onMouseLeave={() => onHoverZone(null)}
              >
                <rect
                  x={col1.x}
                  y={sy}
                  width={col1.w}
                  height={sensorH}
                  rx={7}
                  fill={pal.surface}
                  stroke={s.state === 'fault' ? pal.fault : s.state === 'warn' ? pal.warn : pal.border}
                  strokeWidth={s.state === 'fault' ? 2.2 : 1.3}
                />
                <circle cx={col1.x + 16} cy={sy + sensorH / 2} r={4.5} fill={sCol} />
                <text x={col1.x + 28} y={sy + (sensorH >= 64 ? 25 : 22)} fontSize="11" fontWeight={700} fill={pal.text} fontFamily="ui-sans-serif, system-ui, sans-serif">
                  {clip(s.label[lang], 16)}
                </text>
                <text x={col1.x + 28} y={sy + (sensorH >= 64 ? 44 : 40)} fontSize="12" fontWeight={800} fill={sCol} fontFamily="ui-monospace, monospace">
                  {s.value}
                </text>
                <text x={col1.x + col1.w - 10} y={sy + 20} textAnchor="end" fontSize="8.8" fontWeight={700} fill={pal.sub} fontFamily="ui-monospace, monospace">
                  {clip(s.ref, 12)}
                </text>
              </g>
            );
          })}

          {/* ── COL 2 (HAUT) : CONVERSION / BUS INTERNE ── */}
          <g
            className="cursor-pointer"
            opacity={isConvFocused ? 1 : 0.25}
            onClick={() => handleManualSelectZone(focusZone === spec.converter.zoneId ? null : spec.converter.zoneId)}
            onMouseEnter={() => onHoverZone(spec.converter.zoneId)}
            onMouseLeave={() => onHoverZone(null)}
          >
            <rect
              x={convBox.x}
              y={convBox.y}
              width={convBox.w}
              height={convBox.h}
              rx={8}
              fill={pal.surface}
              stroke={spec.converter.state === 'fault' ? pal.fault : spec.converter.danger ? pal.warn : pal.hvDc}
              strokeWidth={2}
            />
            <text x={convBox.x + 14} y={convBox.y + 24} fontSize="11.5" fontWeight={700} fill={pal.text} fontFamily="ui-sans-serif, system-ui, sans-serif">
              {clip(spec.converter.title[lang], 24)}
            </text>
            {/* Transformation badge visuelle Entrée → Sortie */}
            <rect x={convBox.x + 14} y={convBox.y + 38} width={convBox.w - 28} height={38} rx={6} fill={pal.surfaceAlt} stroke={pal.colBorder} strokeWidth={1} />
            <text x={convBox.x + 24} y={convBox.y + 62} fontSize="12" fontWeight={800} fill={pal.ac} fontFamily="ui-monospace, monospace">
              {spec.converter.inputLabel}
            </text>
            <text x={convBox.x + convBox.w / 2} y={convBox.y + 62} textAnchor="middle" fontSize="14" fontWeight={900} fill={pal.textMuted}>
              →
            </text>
            <text x={convBox.x + convBox.w - 24} y={convBox.y + 62} textAnchor="end" fontSize="12" fontWeight={800} fill={spec.converter.danger ? pal.fault : pal.hvDc} fontFamily="ui-monospace, monospace">
              {spec.converter.outputLabel}
            </text>
            <text x={convBox.x + 14} y={convBox.y + 101} fontSize="9.6" fontWeight={700} fill={pal.sub} fontFamily="ui-monospace, monospace">
              {clip(spec.converter.ref, 30)}
            </text>
          </g>

          {/* ── COL 2 (BAS) : CERVEAU & RÈGLES DE DÉCISION EN DIRECT ── */}
          <g
            className="cursor-pointer"
            opacity={isBrainFocused ? 1 : 0.25}
            onClick={() => handleManualSelectZone(focusZone === spec.brain.zoneId ? null : spec.brain.zoneId)}
            onMouseEnter={() => onHoverZone(spec.brain.zoneId)}
            onMouseLeave={() => onHoverZone(null)}
          >
            <rect
              x={brainBox.x}
              y={brainBox.y}
              width={brainBox.w}
              height={brainBox.h}
              rx={8}
              fill={pal.surface}
              stroke={spec.brain.state === 'fault' ? pal.fault : pal.cmd}
              strokeWidth={2}
            />
            <text x={brainBox.x + 14} y={brainBox.y + 24} fontSize="12" fontWeight={700} fill={pal.text} fontFamily="ui-sans-serif, system-ui, sans-serif">
              {clip(spec.brain.title[lang], 18)}
            </text>
            <text x={brainBox.x + brainBox.w - 14} y={brainBox.y + 24} textAnchor="end" fontSize="10.5" fontWeight={800} fill={spec.brain.state === 'fault' ? pal.fault : pal.cmd} fontFamily="ui-monospace, monospace">
              {spec.brain.badge}
            </text>
            <text x={brainBox.x + 14} y={brainBox.y + 40} fontSize="9.2" fontWeight={700} fill={pal.sub} fontFamily="ui-monospace, monospace">
              {clip(spec.brain.ref, 32)}
            </text>
            <line x1={brainBox.x + 12} y1={brainBox.y + 48} x2={brainBox.x + brainBox.w - 12} y2={brainBox.y + 48} stroke={pal.colBorder} strokeWidth={1} />

            {/* Règles Si → Alors en direct */}
            <text
              x={brainBox.x + 14}
              y={brainBox.y + 66}
              fontSize="10"
              fontWeight={700}
              fill={pal.sub}
              fontFamily="ui-sans-serif, system-ui, sans-serif"
            >
              {tr(lang, 'Décisions en direct :', 'قرارات لحظية:', 'Live decisions:')}
            </text>
            {spec.brain.rules.map((r, rIdx) => {
              const ry = brainBox.y + 88 + rIdx * Math.min(34, Math.max(24, Math.floor((brainBox.h - 102) / Math.max(1, spec.brain.rules.length))));
              const rc = r.state === 'fault' ? pal.fault : r.state === 'warn' ? pal.warn : r.state === 'active' || r.state === 'ok' ? pal.ok : pal.sub;
              const sym = r.state === 'fault' ? '✕' : r.state === 'warn' ? '!' : r.state === 'active' ? '▶' : r.state === 'ok' ? '✓' : '○';
              return (
                <g key={rIdx}>
                  <rect x={brainBox.x + 12} y={ry - 14} width={brainBox.w - 24} height={22} rx={4} fill={pal.surfaceAlt} />
                  <text x={brainBox.x + 20} y={ry + 1} fontSize="10" fontWeight={900} fill={rc} fontFamily="ui-monospace, monospace">
                    {sym}
                  </text>
                  <text x={brainBox.x + 34} y={ry + 0.5} fontSize="10" fontWeight={600} fill={r.state === 'fault' ? pal.fault : pal.text} fontFamily="ui-sans-serif, system-ui, sans-serif">
                    {clip(r.text[lang], 26)}
                  </text>
                </g>
              );
            })}
          </g>

          {/* ── COL 3 : INTERRUPTEURS DE PUISSANCE ── */}
          {spec.branches.map((br, idx) => {
            const y = colTop + idx * (rowH + rowGap);
            const isSelected = isBranchSelected(br);
            const isDim = hasFocus && !isSelected;
            const st = stateBadge(br.state);
            const borderCol = isSelected ? pal.cmd : br.state === 'fault' ? pal.fault : br.state === 'on' ? (br.danger ? pal.fault : pal.ok) : pal.border;

            return (
              <g
                key={`swb-${br.id}`}
                className="cursor-pointer"
                opacity={isDim ? 0.22 : 1}
                onClick={() => handleManualSelectZone(focusZone === br.zoneId ? null : br.zoneId)}
                onMouseEnter={() => onHoverZone(br.zoneId)}
                onMouseLeave={() => onHoverZone(null)}
              >
                <rect
                  x={col3.x}
                  y={y}
                  width={col3.w}
                  height={rowH}
                  rx={8}
                  fill={pal.surface}
                  stroke={borderCol}
                  strokeWidth={isSelected ? 2.6 : br.state === 'fault' || br.state === 'on' ? 1.9 : 1.2}
                />
                <text x={col3.x + 12} y={y + 19} fontSize="10.8" fontWeight={700} fill={pal.text} fontFamily="ui-sans-serif, system-ui, sans-serif">
                  {clip(br.switchLabel[lang], 19)}
                </text>
                <text x={col3.x + col3.w - 10} y={y + 19} textAnchor="end" fontSize="9.5" fontWeight={800} fill={st.col} fontFamily="ui-monospace, monospace">
                  {br.switchStateText?.[lang] ?? (br.state === 'on' ? tr(lang, 'FERMÉ', 'مغلق', 'CLOSED') : br.state === 'fault' ? tr(lang, 'PANNE', 'عطل', 'FAULT') : tr(lang, 'OUVERT', 'مفتوح', 'OPEN'))}
                </text>

                {/* Symbole électrique vivant */}
                <g transform={`translate(${col3.x + col3.w / 2}, ${y + rowH / 2 + 4})`}>
                  {renderSwitchGlyph(br.switchKind, br.state, pal, br.dutyPct, br.danger)}
                </g>

                <text x={col3.x + 12} y={y + rowH - 8} fontSize="8.8" fontWeight={700} fill={pal.sub} fontFamily="ui-monospace, monospace">
                  {clip(br.switchRef, 24)}
                  {techMode && br.tpRef ? ` · ${br.tpRef}` : ''}
                </text>
              </g>
            );
          })}

          {/* ── COL 4 : ORGANES RÉELS DE LA MACHINE ── */}
          {spec.branches.map((br, idx) => {
            const y = colTop + idx * (rowH + rowGap);
            const isSelected = isBranchSelected(br);
            const isDim = hasFocus && !isSelected;
            const st = stateBadge(br.state);
            const borderCol = isSelected ? pal.cmd : br.state === 'fault' ? pal.fault : br.state === 'on' ? (br.danger ? pal.fault : pal.ok) : pal.border;

            return (
              <g
                key={`org-${br.id}`}
                className="cursor-pointer"
                opacity={isDim ? 0.22 : 1}
                onClick={() => handleManualSelectZone(focusZone === br.zoneId ? null : br.zoneId)}
                onMouseEnter={() => onHoverZone(br.zoneId)}
                onMouseLeave={() => onHoverZone(null)}
              >
                <rect
                  x={col4.x}
                  y={y}
                  width={col4.w}
                  height={rowH}
                  rx={8}
                  fill={pal.surface}
                  stroke={borderCol}
                  strokeWidth={isSelected ? 2.6 : br.state === 'fault' || br.state === 'on' ? 1.9 : 1.2}
                />
                <g transform={`translate(${col4.x + 30}, ${y + rowH / 2})`}>
                  {renderOrganGlyph(br.organKind, br.state, pal)}
                </g>
                <text x={col4.x + 58} y={y + rowH / 2 - 11} fontSize="11.5" fontWeight={700} fill={pal.text} fontFamily="ui-sans-serif, system-ui, sans-serif">
                  {clip(br.organLabel[lang], 18)}
                </text>
                <text x={col4.x + 58} y={y + rowH / 2 + 6} fontSize="11.5" fontWeight={800} fill={br.state === 'fault' ? pal.fault : br.state === 'on' ? (br.danger ? pal.fault : pal.ok) : pal.textMuted} fontFamily="ui-monospace, monospace">
                  {clip(br.organValue, 18)}
                </text>
                <text x={col4.x + 58} y={y + rowH / 2 + 21} fontSize="9.2" fontWeight={700} fill={st.col} fontFamily="ui-sans-serif, system-ui, sans-serif">
                  {st.txt}
                  {br.danger && br.state === 'on' ? ' · DANGER' : ''}
                </text>
              </g>
            );
          })}

          {/* ── LÉGENDE COMPACTE EN BAS ── */}
          <g transform={`translate(20, ${canvasH - 36})`}>
            {[
              { col: pal.ac, txt: tr(lang, 'Puissance 230 V~ / source', 'قدرة 230 V / مصدر', 'Mains / power'), dash: false },
              { col: pal.hvDc, txt: tr(lang, 'Bus continu HT', 'ناقل مستمر عالٍ', 'HV DC bus'), dash: false },
              { col: pal.cmd, txt: tr(lang, 'Ordres du cerveau', 'أوامر المعالج', 'Brain commands'), dash: true },
              { col: pal.sensor, txt: tr(lang, 'Mesures capteurs', 'قراءات الحسّاسات', 'Sensor feedback'), dash: false },
              { col: pal.wireOff, txt: tr(lang, 'Circuit ouvert (bloqué)', 'دارة مفتوحة (متوقف)', 'Open / blocked'), dash: true },
            ].map((it, i) => (
              <g key={i} transform={`translate(${i * 164}, 0)`}>
                <line x1={0} y1={10} x2={22} y2={10} stroke={it.col} strokeWidth={2.8} strokeDasharray={it.dash ? '4 3' : undefined} />
                <text x={28} y={14} fontSize="9.8" fontWeight={600} fill={pal.textMuted} fontFamily="ui-sans-serif, system-ui, sans-serif">
                  {it.txt}
                </text>
              </g>
            ))}
            <text x={1040} y={14} textAnchor="end" fontSize="9.8" fontWeight={700} fill={spec.errorCode ? pal.fault : pal.sub} fontFamily="ui-monospace, monospace">
              {spec.statusText}
            </text>
          </g>
        </svg>
      </div>

      {/* Explication causale claire en français / arabe / anglais */}
      <div
        className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-4 py-3 border-t border-[var(--line)] ${
          activeExplanation.isFault ? 'bg-rose-500/8' : 'bg-[var(--bg-muted)]'
        }`}
      >
        <div className="flex items-start gap-2.5 min-w-0">
          {activeExplanation.isFault ? (
            <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
          ) : (
            <ArrowRight className="w-4 h-4 text-[#0078BF] dark:text-sky-400 shrink-0 mt-0.5 rtl:rotate-180" />
          )}
          <div className="min-w-0">
            {activeExplanation.ifText && activeExplanation.thenText ? (
              <p className="text-xs sm:text-sm text-[var(--ink)] leading-snug">
                <span className="font-bold text-[#0078BF] dark:text-sky-400">
                  {tr(lang, 'SI', 'إذا', 'IF')}
                </span>{' '}
                {activeExplanation.ifText}{' '}
                <span className="font-bold text-[#00875A] dark:text-emerald-400">
                  {tr(lang, '→ ALORS', '← فإنّ', '→ THEN')}
                </span>{' '}
                {activeExplanation.thenText}
              </p>
            ) : (
              <p className="text-xs sm:text-sm text-[var(--ink)] leading-snug">
                <strong className="font-semibold">{activeExplanation.title} :</strong>{' '}
                {activeExplanation.text}
              </p>
            )}
            {activeExplanation.components && (
              <p className="mt-1 text-[11px] text-[var(--ink-2)] flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                <span className="font-semibold">
                  {activeExplanation.components.from
                    ? tr(lang, 'Composants :', 'المكوّنات المسؤولة:', 'Components:')
                    : tr(lang, 'Composant :', 'المكوّن المسؤول:', 'Component:')}
                </span>
                <span className="font-mono font-semibold text-[var(--ink)]" dir="ltr">
                  {activeExplanation.components.from
                    ? `${activeExplanation.components.from} → ${activeExplanation.components.to}`
                    : activeExplanation.components.to}
                </span>
              </p>
            )}
            {activeExplanation.tip && (
              <p className="mt-1 text-xs text-[var(--ink-2)] flex items-center gap-1.5">
                <Gauge className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                <span>{activeExplanation.tip}</span>
              </p>
            )}
          </div>
        </div>
        {activeExplanation.tp && (
          <span className="text-xs font-mono font-semibold text-amber-700 dark:text-amber-300 whitespace-nowrap shrink-0" dir="ltr">
            {activeExplanation.tp}
          </span>
        )}
      </div>

      {/* Règles de fonctionnement en langage humain (SI → ALORS) */}
      {!fullscreen && (
        <div className="border-t border-[var(--line)] bg-[var(--bg-surface)] px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <span className="text-xs font-semibold text-[var(--ink)]">
              {tr(
                lang,
                'Comment la carte décide (en langage simple)',
                'كيف تقرّر اللوحة (بلغة مبسّطة)',
                'How the board decides (plain language)'
              )}
            </span>
            <span className="text-[11px] text-[var(--ink-2)]">
              {tr(
                lang,
                'Cliquez sur une phrase pour suivre son trajet sur le schéma',
                'انقر على أي جملة لتتبّع مسارها على المخطّط',
                'Click any rule to trace its path on the diagram'
              )}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {/* Règle d'alimentation interne (ex: Si tension = 5 V, alors le cerveau démarre) */}
            {(() => {
              const isSel = activeTourStep ? activeTourStep.kind === 'converter' : focusZone === spec.converter.zoneId;
              const convOk = spec.converter.state === 'live';
              const convFault = spec.converter.state === 'fault';
              return (
                <button
                  type="button"
                  onClick={() => handleManualSelectZone(isSel ? null : spec.converter.zoneId)}
                  onMouseEnter={() => onHoverZone(spec.converter.zoneId)}
                  onMouseLeave={() => onHoverZone(null)}
                  className={`text-start p-2.5 rounded-md border transition-colors cursor-pointer flex items-start justify-between gap-2.5 ${
                    isSel
                      ? 'border-[#0078BF] bg-[#0078BF]/10 dark:border-sky-400 dark:bg-sky-500/15'
                      : convFault
                      ? 'border-rose-400/50 bg-rose-500/5 hover:border-rose-500'
                      : 'border-[var(--line)] bg-[var(--bg-muted)]/60 hover:border-[#0078BF]/60'
                  }`}
                >
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <p className="text-xs leading-relaxed text-[var(--ink)]">
                      <span className="font-bold text-[#0078BF] dark:text-sky-400">
                        {tr(lang, 'SI', 'إذا', 'IF')}
                      </span>{' '}
                      {convOk
                        ? tr(
                            lang,
                            `« ${spec.converter.title.fr} » délivre bien ${spec.converter.outputLabel}`,
                            `«${spec.converter.title.ar}» توفّر جهد ${spec.converter.outputLabel}`,
                            `“${spec.converter.title.en}” outputs ${spec.converter.outputLabel}`
                          )
                        : convFault
                        ? tr(
                            lang,
                            `« ${spec.converter.title.fr} » est en défaut (${spec.converter.outputLabel})`,
                            `«${spec.converter.title.ar}» في حالة عطل (${spec.converter.outputLabel})`,
                            `“${spec.converter.title.en}” has a fault (${spec.converter.outputLabel})`
                          )
                        : tr(
                            lang,
                            `« ${spec.converter.title.fr} » n’est pas alimenté`,
                            `«${spec.converter.title.ar}» غير مغذّاة`,
                            `“${spec.converter.title.en}” has no power`
                          )}{' '}
                      <span className="font-bold text-[#00875A] dark:text-emerald-400">
                        {tr(lang, '→ ALORS', '← فإنّ', '→ THEN')}
                      </span>{' '}
                      {convOk
                        ? tr(
                            lang,
                            `le bloc « ${spec.brain.title.fr} » démarre et surveille les capteurs.`,
                            `«${spec.brain.title.ar}» يعمل ويراقب الحسّاسات.`,
                            `“${spec.brain.title.en}” starts up and monitors all sensors.`
                          )
                        : tr(
                            lang,
                            `les sorties de puissance sont coupées par sécurité.`,
                            `تُفصل جميع المخارج للأمان.`,
                            `all power outputs stay safely shut off.`
                          )}
                    </p>
                    <p className="text-[11px] text-[var(--ink-2)] flex flex-wrap items-center gap-x-1.5 gap-y-0.5 pt-1 border-t border-[var(--line)]/60">
                      <span className="font-medium">
                        {tr(lang, 'Composants :', 'المكوّنات المسؤولة:', 'Components:')}
                      </span>
                      <span className="font-mono font-semibold text-[var(--ink)]" dir="ltr">
                        {spec.converter.ref} → {spec.brain.ref}
                      </span>
                    </p>
                  </div>
                  <span
                    className={`shrink-0 text-[10px] font-bold px-1.5 py-0.5 rounded whitespace-nowrap ${
                      convFault
                        ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                        : convOk
                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                        : 'bg-slate-500/15 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {convFault
                      ? tr(lang, 'BLOQUÉ', 'مقطوع', 'BLOCKED')
                      : convOk
                      ? tr(lang, 'VRAI', 'متحقّق', 'TRUE')
                      : tr(lang, 'ARRÊT', 'متوقف', 'OFF')}
                  </span>
                </button>
              );
            })()}

            {/* Règles SI → ALORS de chaque organe */}
            {spec.branches.map((br) => {
              const isSel = isBranchSelected(br);
              const isOn = br.state === 'on';
              const isFault = br.state === 'fault';
              const fallbackIf = (() => {
                const linked = (br.sensorIds ?? [])
                  .map((sid) => spec.sensors.find((s) => s.id === sid))
                  .filter(Boolean)
                  .map((s) => `${s!.label[lang]} (${s!.value})`);
                if (linked.length > 0) {
                  return tr(
                    lang,
                    `${linked.join(' et ')}`,
                    `${linked.join(' و ')}`,
                    `${linked.join(' and ')}`
                  );
                }
                return br.switchLabel[lang];
              })();
              const ifPhrase = br.ifText ? br.ifText[lang] : fallbackIf;
              const thenPhrase = br.thenText ? br.thenText[lang] : br.causalText[lang];

              const linkedSensorRefs = (br.sensorIds ?? [])
                .map((sid) => spec.sensors.find((s) => s.id === sid)?.ref)
                .filter((ref): ref is string => Boolean(ref));

              return (
                <button
                  key={`rule-${br.id}`}
                  type="button"
                  onClick={() => handleManualSelectZone(isSel ? null : br.zoneId)}
                  onMouseEnter={() => onHoverZone(br.zoneId)}
                  onMouseLeave={() => onHoverZone(null)}
                  className={`text-start p-2.5 rounded-md border transition-colors cursor-pointer flex items-start justify-between gap-2.5 ${
                    isSel
                      ? isFault
                        ? 'border-rose-500 bg-rose-500/12'
                        : 'border-[#0078BF] bg-[#0078BF]/10 dark:border-sky-400 dark:bg-sky-500/15'
                      : isFault
                      ? 'border-rose-400/50 bg-rose-500/5 hover:border-rose-500'
                      : 'border-[var(--line)] bg-[var(--bg-muted)]/60 hover:border-[#0078BF]/60'
                  }`}
                >
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <p className="text-xs leading-relaxed text-[var(--ink)]">
                      <span className="font-bold text-[#0078BF] dark:text-sky-400">
                        {tr(lang, 'SI', 'إذا', 'IF')}
                      </span>{' '}
                      {ifPhrase}{' '}
                      <span
                        className={`font-bold ${
                          isFault
                            ? 'text-rose-600 dark:text-rose-400'
                            : isOn
                            ? 'text-[#00875A] dark:text-emerald-400'
                            : 'text-[var(--ink-2)]'
                        }`}
                      >
                        {tr(lang, '→ ALORS', '← فإنّ', '→ THEN')}
                      </span>{' '}
                      {thenPhrase}
                    </p>
                    <p className="text-[11px] text-[var(--ink-2)] flex flex-wrap items-center gap-x-1.5 gap-y-0.5 pt-1 border-t border-[var(--line)]/60">
                      <span className="font-medium">
                        {linkedSensorRefs.length > 0
                          ? tr(lang, 'Composants :', 'المكوّنات المسؤولة:', 'Components:')
                          : tr(lang, 'Composant :', 'المكوّن المسؤول:', 'Component:')}
                      </span>
                      <span className="font-mono font-semibold text-[var(--ink)]" dir="ltr">
                        {linkedSensorRefs.length > 0
                          ? `${linkedSensorRefs.join(' + ')} → ${br.switchRef}`
                          : br.switchRef}
                      </span>
                    </p>
                  </div>
                  <span
                    className={`shrink-0 text-[10px] font-bold px-1.5 py-0.5 rounded whitespace-nowrap ${
                      isFault
                        ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                        : isOn
                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                        : 'bg-slate-500/15 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {isFault
                      ? tr(lang, 'BLOQUÉ', 'موقوف', 'FAULT')
                      : isOn
                      ? tr(lang, 'ACTIF', 'يعمل', 'ACTIVE')
                      : tr(lang, 'ATTENTE', 'انتظار', 'IDLE')}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
