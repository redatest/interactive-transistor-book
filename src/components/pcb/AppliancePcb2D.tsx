import React, { useId, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Download,
  Eye,
  Gauge,
  Info,
  Layers,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { Lang, tr } from '../../types';

export type Pcb2DTheme = 'paper' | 'blueprint' | 'kicad';

export type Pcb2DSymbolKind =
  | 'terminal'
  | 'fuse'
  | 'mov'
  | 'inductor'
  | 'bridge'
  | 'cap'
  | 'smps'
  | 'relay'
  | 'heater'
  | 'triac'
  | 'opto'
  | 'igbt'
  | 'mosfet'
  | 'transformer'
  | 'diode'
  | 'shunt'
  | 'mcu'
  | 'display'
  | 'buzzer'
  | 'sensor'
  | 'door'
  | 'fan'
  | 'led'
  | 'connector';

export interface Pcb2DPart {
  id: string;
  ref: string;
  label: string;
  kind: Pcb2DSymbolKind;
  /** Coordonnées centre en repère 0..1000 × 0..600 */
  x: number;
  y: number;
  scale?: number;
  active?: boolean;
  fault?: boolean;
  value?: string;
  accent?: string;
}

export interface Pcb2DZone {
  id: string;
  /** Numéro d'étape dans le parcours de l'énergie (1, 2, 3...) */
  step?: number;
  title: string;
  subtitle?: string;
  /** Explication ultra-simple affichée en bas de la zone / dans la barre d'aide */
  plainRole?: { fr: string; ar: string; en: string };
  /** Lien vers la pièce réelle de la machine (ex. "→ Moteur tambour") */
  connectsTo?: { fr: string; ar: string; en: string };
  color: string;
  x: number;
  y: number;
  w: number;
  h: number;
  state: 'on' | 'off' | 'live' | 'safe' | 'fault';
  parts: Pcb2DPart[];
  badge?: string;
}

export interface Pcb2DTrace {
  id: string;
  /** Polyligne orthogonale [[x,y], ...] */
  points: [number, number][];
  kind: 'ac' | 'hv-dc' | 'lv-dc' | 'pwm' | 'sensor' | 'gnd' | 'fault';
  active?: boolean;
  fault?: boolean;
  label?: string;
  labelPos?: [number, number];
  reverse?: boolean;
  width?: number;
  dots?: ('start' | 'end')[];
  /** Afficher une flèche directionnelle */
  arrow?: boolean;
}

export interface Pcb2DIsolation {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label: string;
  danger?: boolean;
}

export interface Pcb2DTestPoint {
  id: string;
  ref: string;
  x: number;
  y: number;
  reading: string;
  expected: string;
  note: { fr: string; ar: string; en: string };
  kind: 'ac' | 'hv-dc' | 'lv-dc' | 'pwm' | 'sensor' | 'fault';
}

export interface Pcb2DSpec {
  boardCode: string;
  title: { fr: string; ar: string; en: string };
  rev: string;
  voltageClass: string;
  statusText: string;
  errorCode?: string | null;
  /** Parcours guidé en 3 à 5 étapes simples affiché en bandeau au-dessus du plan */
  flowSummary?: { fr: string; ar: string; en: string }[];
  zones: Pcb2DZone[];
  traces: Pcb2DTrace[];
  isolations: Pcb2DIsolation[];
  testPoints: Pcb2DTestPoint[];
}

interface Palette {
  bg: string;
  gridMinor: string;
  gridMajor: string;
  frame: string;
  frameText: string;
  zoneBg: string;
  zoneHeaderBg: string;
  zoneFooterBg: string;
  symStroke: string;
  symFill: string;
  refText: string;
  valText: string;
  subText: string;
  titleBg: string;
  titleBorder: string;
  traceColor: Record<Pcb2DTrace['kind'], string>;
  isoBg: string;
  halo: string;
}

const PALETTES: Record<Pcb2DTheme, Palette> = {
  paper: {
    bg: '#faf8f2',
    gridMinor: '#efeae0',
    gridMajor: '#e2dac8',
    frame: '#0078bf',
    frameText: '#004e82',
    zoneBg: '#ffffff',
    zoneHeaderBg: '#f1f5f9',
    zoneFooterBg: '#f8fafc',
    symStroke: '#0f2d46',
    symFill: '#f1f5f9',
    refText: '#0f172a',
    valText: '#004e82',
    subText: '#475569',
    titleBg: '#f1ede1',
    titleBorder: '#0078bf',
    traceColor: {
      ac: '#ea580c',
      'hv-dc': '#0284c7',
      'lv-dc': '#059669',
      pwm: '#4f46e5',
      sensor: '#a21caf',
      gnd: '#64748b',
      fault: '#e11d48',
    },
    isoBg: '#faf8f2',
    halo: '#faf8f2',
  },
  blueprint: {
    bg: '#081a2f',
    gridMinor: '#102b4b',
    gridMajor: '#183f6b',
    frame: '#38bdf8',
    frameText: '#7dd3fc',
    zoneBg: '#0c233f',
    zoneHeaderBg: '#123257',
    zoneFooterBg: '#0a1d34',
    symStroke: '#e0f2fe',
    symFill: '#0b223d',
    refText: '#f8fafc',
    valText: '#bae6fd',
    subText: '#93c5fd',
    titleBg: '#061527',
    titleBorder: '#38bdf8',
    traceColor: {
      ac: '#fb923c',
      'hv-dc': '#38bdf8',
      'lv-dc': '#4ade80',
      pwm: '#a5b4fc',
      sensor: '#f0abfc',
      gnd: '#94a3b8',
      fault: '#f43f5e',
    },
    isoBg: '#081a2f',
    halo: '#081a2f',
  },
  kicad: {
    bg: '#0d2b1d',
    gridMinor: '#143c29',
    gridMajor: '#1e543b',
    frame: '#86efac',
    frameText: '#bbf7d0',
    zoneBg: '#0b2418',
    zoneHeaderBg: '#123826',
    zoneFooterBg: '#091d13',
    symStroke: '#f1f5f9',
    symFill: '#0b2217',
    refText: '#fef08a',
    valText: '#bbf7d0',
    subText: '#86efac',
    titleBg: '#091f14',
    titleBorder: '#4ade80',
    traceColor: {
      ac: '#fb923c',
      'hv-dc': '#38bdf8',
      'lv-dc': '#4ade80',
      pwm: '#c4b5fd',
      sensor: '#f5d0fe',
      gnd: '#94a3b8',
      fault: '#fb7185',
    },
    isoBg: '#0d2b1d',
    halo: '#0d2b1d',
  },
};

function renderSymbol(part: Pcb2DPart, pal: Palette, zoneColor: string, detailMode: 'simple' | 'expert') {
  const s = (part.scale ?? 1) * (detailMode === 'simple' ? 1.08 : 1);
  const stroke = part.fault ? '#e11d48' : part.active ? part.accent ?? zoneColor : pal.symStroke;
  const fill = part.fault ? 'rgba(244, 63, 94, 0.16)' : pal.symFill;
  const sw = 2;

  let glyph: React.ReactNode = null;
  switch (part.kind) {
    case 'terminal':
    case 'connector':
      glyph = (
        <g>
          <rect x={-16} y={-14} width={32} height={28} rx={3} fill={fill} stroke={stroke} strokeWidth={sw} />
          <circle cx={-6} cy={-5} r={3.6} fill="none" stroke={stroke} strokeWidth={1.6} />
          <circle cx={6} cy={-5} r={3.6} fill="none" stroke={stroke} strokeWidth={1.6} />
          <circle cx={-6} cy={6} r={3.6} fill="none" stroke={stroke} strokeWidth={1.6} />
          <circle cx={6} cy={6} r={3.6} fill="none" stroke={stroke} strokeWidth={1.6} />
        </g>
      );
      break;
    case 'fuse':
      glyph = (
        <g>
          <line x1={-22} y1={0} x2={-13} y2={0} stroke={stroke} strokeWidth={sw} />
          <rect x={-13} y={-6} width={26} height={12} rx={2} fill={fill} stroke={stroke} strokeWidth={sw} />
          <path
            d={part.fault ? 'M-10,0 L-3,-3 M3,3 L10,0' : 'M-12,0 Q-6,-5 0,0 T12,0'}
            fill="none"
            stroke={part.fault ? '#e11d48' : stroke}
            strokeWidth={1.7}
          />
          <line x1={13} y1={0} x2={22} y2={0} stroke={stroke} strokeWidth={sw} />
        </g>
      );
      break;
    case 'mov':
      glyph = (
        <g>
          <line x1={-20} y1={0} x2={-11} y2={0} stroke={stroke} strokeWidth={sw} />
          <rect x={-11} y={-7} width={22} height={14} rx={2} fill={fill} stroke={stroke} strokeWidth={sw} />
          <path d="M-11,10 L-5,10 L7,-10 L12,-10" fill="none" stroke={stroke} strokeWidth={1.6} />
          <line x1={11} y1={0} x2={20} y2={0} stroke={stroke} strokeWidth={sw} />
        </g>
      );
      break;
    case 'inductor':
      glyph = (
        <g>
          <line x1={-22} y1={2} x2={-16} y2={2} stroke={stroke} strokeWidth={sw} />
          <path d="M-16,2 A4,5 0 0 1 -8,2 A4,5 0 0 1 0,2 A4,5 0 0 1 8,2 A4,5 0 0 1 16,2" fill="none" stroke={stroke} strokeWidth={sw} />
          <line x1={16} y1={2} x2={22} y2={2} stroke={stroke} strokeWidth={sw} />
          <line x1={-15} y1={-7} x2={15} y2={-7} stroke={stroke} strokeWidth={1.5} />
          <line x1={-15} y1={-10} x2={15} y2={-10} stroke={stroke} strokeWidth={1.1} strokeDasharray="3 2" />
        </g>
      );
      break;
    case 'bridge':
      glyph = (
        <g>
          <polygon points="0,-16 17,0 0,16 -17,0" fill={fill} stroke={stroke} strokeWidth={sw} />
          <text x={0} y={-5.5} textAnchor="middle" fontSize={8} fontWeight={800} fill={stroke} fontFamily="ui-monospace, monospace">~</text>
          <text x={0} y={11.5} textAnchor="middle" fontSize={8} fontWeight={800} fill={stroke} fontFamily="ui-monospace, monospace">~</text>
          <text x={9} y={3} textAnchor="middle" fontSize={9} fontWeight={900} fill="#10b981" fontFamily="ui-monospace, monospace">+</text>
          <text x={-9} y={3} textAnchor="middle" fontSize={10} fontWeight={900} fill="#64748b" fontFamily="ui-monospace, monospace">−</text>
        </g>
      );
      break;
    case 'cap':
      glyph = (
        <g>
          <line x1={0} y1={-16} x2={0} y2={-4} stroke={stroke} strokeWidth={sw} />
          <line x1={-12} y1={-4} x2={12} y2={-4} stroke={stroke} strokeWidth={2.5} />
          <path d="M-12,6 Q0,1 12,6" fill="none" stroke={stroke} strokeWidth={2.2} />
          <line x1={0} y1={4} x2={0} y2={16} stroke={stroke} strokeWidth={sw} />
          <text x={9} y={-8} fontSize={8.5} fontWeight={900} fill={stroke} fontFamily="ui-monospace, monospace">+</text>
        </g>
      );
      break;
    case 'smps':
    case 'mcu':
      glyph = (
        <g>
          <rect x={-20} y={-14} width={40} height={28} rx={3} fill={fill} stroke={stroke} strokeWidth={sw} />
          {[-14, -7, 0, 7, 14].map((dx) => (
            <React.Fragment key={dx}>
              <line x1={dx} y1={-14} x2={dx} y2={-19} stroke={stroke} strokeWidth={1.6} />
              <line x1={dx} y1={14} x2={dx} y2={19} stroke={stroke} strokeWidth={1.6} />
            </React.Fragment>
          ))}
          <circle cx={-15} cy={-9} r={1.8} fill={stroke} />
          <text x={0} y={3.5} textAnchor="middle" fontSize={8.5} fontWeight={900} fill={stroke} fontFamily="ui-monospace, monospace">
            {part.kind === 'mcu' ? 'MCU' : 'ALIM'}
          </text>
        </g>
      );
      break;
    case 'relay':
      glyph = (
        <g>
          <rect x={-22} y={-13} width={44} height={26} rx={3} fill={fill} stroke={stroke} strokeWidth={1.6} strokeDasharray="3 2" />
          <rect x={-16} y={-6} width={12} height={12} fill="none" stroke={stroke} strokeWidth={1.6} />
          <line x1={-16} y1={6} x2={-4} y2={-6} stroke={stroke} strokeWidth={1.2} />
          <line x1={3} y1={6} x2={16} y2={6} stroke={stroke} strokeWidth={1.6} />
          <circle cx={4} cy={6} r={2} fill={stroke} />
          <circle cx={15} cy={-5} r={2.2} fill="none" stroke={stroke} strokeWidth={1.5} />
          <line
            x1={4}
            y1={6}
            x2={part.active ? 15 : 9}
            y2={part.active ? -5 : -8}
            stroke={part.active ? '#16a34a' : stroke}
            strokeWidth={2.6}
            strokeLinecap="round"
          />
        </g>
      );
      break;
    case 'heater':
      glyph = (
        <g>
          <line x1={-22} y1={0} x2={-15} y2={0} stroke={stroke} strokeWidth={sw} />
          <rect x={-15} y={-7} width={30} height={14} rx={2} fill={fill} stroke={stroke} strokeWidth={sw} />
          <path d="M-9,-7 L-9,7 M-3,-7 L-3,7 M3,-7 L3,7 M9,-7 L9,7" stroke={part.active ? '#ea580c' : stroke} strokeWidth={1.5} />
          <line x1={15} y1={0} x2={22} y2={0} stroke={stroke} strokeWidth={sw} />
        </g>
      );
      break;
    case 'triac':
      glyph = (
        <g>
          <line x1={0} y1={-17} x2={0} y2={-7} stroke={stroke} strokeWidth={sw} />
          <polygon points="-10,-7 0,-7 -5,7" fill={fill} stroke={stroke} strokeWidth={1.6} />
          <polygon points="0,7 10,7 5,-7" fill={fill} stroke={stroke} strokeWidth={1.6} />
          <line x1={-11} y1={-7} x2={11} y2={-7} stroke={stroke} strokeWidth={1.8} />
          <line x1={-11} y1={7} x2={11} y2={7} stroke={stroke} strokeWidth={1.8} />
          <line x1={0} y1={7} x2={0} y2={17} stroke={stroke} strokeWidth={sw} />
          <path d="M6,7 L12,13 L18,13" fill="none" stroke={stroke} strokeWidth={1.6} />
        </g>
      );
      break;
    case 'opto':
      glyph = (
        <g>
          <rect x={-19} y={-13} width={38} height={26} rx={3} fill={fill} stroke={stroke} strokeWidth={sw} />
          <polygon points="-12,-5 -4,0 -12,5" fill={part.active ? '#eab308' : 'none'} stroke={stroke} strokeWidth={1.5} />
          <line x1={-4} y1={-5} x2={-4} y2={5} stroke={stroke} strokeWidth={1.6} />
          <path d="M-1,-3 L4,-1 M-1,2 L4,4" stroke={part.active ? '#eab308' : stroke} strokeWidth={1.4} strokeDasharray="1.5 1.5" />
          <line x1={7} y1={-6} x2={7} y2={6} stroke={stroke} strokeWidth={1.8} />
          <path d="M7,-3 L13,-8 M7,3 L13,8" stroke={stroke} strokeWidth={1.6} />
        </g>
      );
      break;
    case 'igbt':
    case 'mosfet':
      glyph = (
        <g>
          <circle cx={0} cy={0} r={16} fill={fill} stroke={stroke} strokeWidth={1.7} />
          <line x1={-16} y1={4} x2={-7} y2={4} stroke={stroke} strokeWidth={1.7} />
          <line x1={-7} y1={-8} x2={-7} y2={8} stroke={stroke} strokeWidth={2} />
          <line x1={-3} y1={-9} x2={-3} y2={9} stroke={stroke} strokeWidth={2} />
          <path d="M-3,-5 L6,-10 L6,-15 M-3,5 L6,10 L6,15" fill="none" stroke={stroke} strokeWidth={1.8} />
          <text x={1} y={3} fontSize={6} fontWeight={900} fill={stroke} fontFamily="ui-monospace, monospace">
            {part.kind === 'igbt' ? 'IG' : 'M'}
          </text>
        </g>
      );
      break;
    case 'transformer':
      glyph = (
        <g>
          <path d="M-10,-12 A4,4 0 0 1 -10,-4 A4,4 0 0 1 -10,4 A4,4 0 0 1 -10,12" fill="none" stroke={stroke} strokeWidth={sw} />
          <line x1={-2} y1={-13} x2={-2} y2={13} stroke={stroke} strokeWidth={1.8} />
          <line x1={2} y1={-13} x2={2} y2={13} stroke={stroke} strokeWidth={1.8} />
          <path d="M10,-12 A4,4 0 0 0 10,-4 A4,4 0 0 0 10,4 A4,4 0 0 0 10,12" fill="none" stroke={stroke} strokeWidth={sw} />
          <line x1={-20} y1={-12} x2={-10} y2={-12} stroke={stroke} strokeWidth={1.6} />
          <line x1={-20} y1={12} x2={-10} y2={12} stroke={stroke} strokeWidth={1.6} />
          <line x1={10} y1={-12} x2={20} y2={-12} stroke={stroke} strokeWidth={1.6} />
          <line x1={10} y1={12} x2={20} y2={12} stroke={stroke} strokeWidth={1.6} />
        </g>
      );
      break;
    case 'diode':
      glyph = (
        <g>
          <line x1={-20} y1={0} x2={-8} y2={0} stroke={stroke} strokeWidth={sw} />
          <polygon points="-8,-8 8,0 -8,8" fill={fill} stroke={stroke} strokeWidth={sw} />
          <line x1={8} y1={-8} x2={8} y2={8} stroke={stroke} strokeWidth={2.4} />
          <line x1={8} y1={0} x2={20} y2={0} stroke={stroke} strokeWidth={sw} />
        </g>
      );
      break;
    case 'shunt':
      glyph = (
        <g>
          <line x1={-22} y1={0} x2={-14} y2={0} stroke={stroke} strokeWidth={2.4} />
          <path d="M-14,0 L-11,-7 L-6,7 L0,-7 L6,7 L11,-7 L14,0" fill="none" stroke={stroke} strokeWidth={2} />
          <line x1={14} y1={0} x2={22} y2={0} stroke={stroke} strokeWidth={2.4} />
          <path d="M-14,8 L-14,13 M14,8 L14,13" stroke={pal.valText} strokeWidth={1.2} strokeDasharray="2 2" />
        </g>
      );
      break;
    case 'display':
      glyph = (
        <g>
          <rect x={-18} y={-14} width={36} height={28} rx={3} fill="#0f172a" stroke={stroke} strokeWidth={1.8} />
          <text x={0} y={5.5} textAnchor="middle" fontSize={13.5} fontWeight={900} fill={part.fault ? '#fb7185' : part.accent ?? '#4ade80'} fontFamily="ui-monospace, monospace">
            {part.value ?? '88'}
          </text>
        </g>
      );
      break;
    case 'buzzer':
      glyph = (
        <g>
          <circle cx={0} cy={0} r={13} fill={fill} stroke={stroke} strokeWidth={sw} />
          <circle cx={0} cy={0} r={4.5} fill={part.active ? '#f59e0b' : 'none'} stroke={stroke} strokeWidth={1.5} />
          {part.active && (
            <>
              <path d="M16,-6 A10,10 0 0 1 16,6" fill="none" stroke="#f59e0b" strokeWidth={1.8} />
              <path d="M20,-9 A14,14 0 0 1 20,9" fill="none" stroke="#f59e0b" strokeWidth={1.4} opacity={0.75} />
            </>
          )}
        </g>
      );
      break;
    case 'sensor':
      glyph = (
        <g>
          <circle cx={0} cy={0} r={13} fill={fill} stroke={stroke} strokeWidth={sw} />
          <path d="M-6,4 Q0,-9 6,4" fill="none" stroke={stroke} strokeWidth={1.8} />
          <line x1={0} y1={-4} x2={5} y2={-9} stroke={stroke} strokeWidth={1.8} />
        </g>
      );
      break;
    case 'door':
      glyph = (
        <g>
          <rect x={-16} y={-12} width={32} height={24} rx={3} fill={fill} stroke={stroke} strokeWidth={sw} />
          <circle cx={-8} cy={0} r={2.3} fill={stroke} />
          <circle cx={8} cy={0} r={2.3} fill={stroke} />
          <line
            x1={-6}
            y1={0}
            x2={part.active ? 6 : 4}
            y2={part.active ? 0 : -7}
            stroke={part.fault ? '#e11d48' : part.active ? '#16a34a' : '#d97706'}
            strokeWidth={2.5}
          />
        </g>
      );
      break;
    case 'fan':
      glyph = (
        <g>
          <circle cx={0} cy={0} r={14} fill={fill} stroke={stroke} strokeWidth={sw} />
          <g>
            {part.active && !part.fault && (
              <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="1.1s" repeatCount="indefinite" />
            )}
            <path d="M0,-10 C5,-10 5,-2 0,0 C-5,-2 -5,-10 0,-10 Z" fill={stroke} opacity={0.88} />
            <path d="M0,-10 C5,-10 5,-2 0,0 C-5,-2 -5,-10 0,-10 Z" fill={stroke} opacity={0.88} transform="rotate(120)" />
            <path d="M0,-10 C5,-10 5,-2 0,0 C-5,-2 -5,-10 0,-10 Z" fill={stroke} opacity={0.88} transform="rotate(240)" />
          </g>
          <circle cx={0} cy={0} r={2.6} fill={pal.bg} stroke={stroke} strokeWidth={1.3} />
        </g>
      );
      break;
    case 'led':
      glyph = (
        <g>
          <circle cx={0} cy={0} r={8.5} fill={part.active ? part.accent ?? '#22c55e' : fill} stroke={stroke} strokeWidth={1.7} opacity={part.active ? 0.96 : 0.72} />
          {part.active && <circle cx={0} cy={0} r={14} fill={part.accent ?? '#22c55e'} opacity={0.22} />}
        </g>
      );
      break;
  }

  return (
    <g transform={`translate(${part.x}, ${part.y}) scale(${s})`}>
      {glyph}
      {detailMode === 'expert' && (
        <text
          x={0}
          y={-21}
          textAnchor="middle"
          fontSize={9}
          fontWeight={800}
          fill={part.fault ? '#e11d48' : pal.subText}
          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        >
          {part.ref}
        </text>
      )}
      <text
        x={0}
        y={25}
        textAnchor="middle"
        fontSize={detailMode === 'simple' ? 9.8 : 8.6}
        fontWeight={800}
        fill={part.fault ? '#e11d48' : pal.refText}
        fontFamily="ui-sans-serif, system-ui, -apple-system, sans-serif"
      >
        {part.label}
      </text>
      {part.value && part.kind !== 'display' && (
        <text
          x={0}
          y={36}
          textAnchor="middle"
          fontSize={8.2}
          fontWeight={700}
          fill={zoneColor}
          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        >
          {part.value}
        </text>
      )}
    </g>
  );
}

function buildPathD(pts: [number, number][]): string {
  return pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x},${y}`).join(' ');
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
  const [detailMode, setDetailMode] = useState<'simple' | 'expert'>('simple');
  const [zoom, setZoom] = useState<number>(1);
  const [fullscreen, setFullscreen] = useState<boolean>(false);
  const [showTraces, setShowTraces] = useState<boolean>(true);
  const [activeTpId, setActiveTpId] = useState<string | null>(spec.testPoints[0]?.id ?? null);

  const pal = PALETTES[theme];
  const isExpert = detailMode === 'expert';
  const focusedZoneObj = useMemo(
    () => (focusZone ? spec.zones.find((z) => z.id === focusZone) ?? null : null),
    [spec.zones, focusZone]
  );
  const activeTp = useMemo(
    () => spec.testPoints.find((tp) => tp.id === activeTpId) ?? spec.testPoints[0] ?? null,
    [spec.testPoints, activeTpId]
  );

  const handleExportSvg = () => {
    const node = svgRef.current;
    if (!node) return;
    const xml = new XMLSerializer().serializeToString(node);
    const blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${spec.boardCode.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-2d.svg`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const stateLabel = (st: Pcb2DZone['state']) => {
    switch (st) {
      case 'on':
        return tr(lang, 'ACTIF', 'نشط', 'ON');
      case 'live':
        return tr(lang, 'ALIM.', 'مغذّى', 'LIVE');
      case 'safe':
        return tr(lang, 'SÉC.', 'أمان', 'SAFE');
      case 'fault':
        return tr(lang, 'PANNE', 'عطل', 'FAULT');
      default:
        return tr(lang, 'ARRÊT', 'متوقف', 'OFF');
    }
  };

  const containerCls = fullscreen
    ? 'fixed inset-3 z-50 flex flex-col border-2 border-[#0078BF] dark:border-sky-400 bg-white dark:bg-[#071525] shadow-2xl'
    : 'flex flex-col border-2 border-[var(--line)] bg-[var(--bg-surface)]';

  const traceKinds: Pcb2DTrace['kind'][] = ['ac', 'hv-dc', 'lv-dc', 'pwm', 'sensor', 'gnd', 'fault'];

  return (
    <div className={containerCls}>
      {/* Barre d'outils 2D épurée */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-b-2 border-[var(--line)] bg-[var(--bg-muted)] text-[11px]">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 font-mono font-black uppercase tracking-wider text-[var(--ink)] me-1">
            <Layers className="w-3.5 h-3.5 text-[#0078BF] dark:text-sky-400" />
            {tr(lang, 'Schéma 2D', 'مخطّط 2D', '2D Diagram')}
          </span>

          {/* Mode Clair / Expert */}
          <div className="inline-flex border border-[var(--line)] bg-[var(--bg-surface)]">
            <button
              type="button"
              onClick={() => setDetailMode('simple')}
              className={`px-2.5 py-1 font-bold inline-flex items-center gap-1 cursor-pointer ${
                !isExpert
                  ? 'bg-[#00875A] text-white dark:bg-emerald-500 dark:text-slate-950'
                  : 'text-[var(--ink-2)] hover:text-[var(--ink)]'
              }`}
            >
              <Eye className="w-3 h-3" />
              {tr(lang, 'Clair', 'مبسّط', 'Simple')}
            </button>
            <button
              type="button"
              onClick={() => setDetailMode('expert')}
              className={`px-2.5 py-1 font-bold border-s border-[var(--line)] cursor-pointer ${
                isExpert
                  ? 'bg-[#0078BF] text-white dark:bg-sky-500 dark:text-slate-950'
                  : 'text-[var(--ink-2)] hover:text-[var(--ink)]'
              }`}
            >
              {tr(lang, 'Expert', 'خبير', 'Expert')}
            </button>
          </div>

          {/* Thèmes */}
          <div className="flex items-center gap-1 ms-1">
            {(
              [
                { id: 'paper', label: tr(lang, 'Papier', 'ورق', 'Paper'), swatch: '#faf8f2' },
                { id: 'blueprint', label: tr(lang, 'Bleu', 'أزرق', 'Blue'), swatch: '#081a2f' },
                { id: 'kicad', label: tr(lang, 'Vert', 'أخضر', 'Green'), swatch: '#0d2b1d' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTheme(t.id)}
                className={`inline-flex items-center gap-1 px-2 py-1 border font-bold cursor-pointer ${
                  theme === t.id
                    ? 'border-[#0078BF] bg-[#0078BF]/12 text-[#004e82] dark:border-sky-400 dark:bg-sky-500/20 dark:text-white'
                    : 'border-[var(--line)] bg-[var(--bg-surface)] text-[var(--ink-2)]'
                }`}
              >
                <span className="w-2.5 h-2.5 border border-black/35 shrink-0" style={{ backgroundColor: t.swatch }} />
                <span className="hidden sm:inline">{t.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowTraces((v) => !v)}
            className={`px-2 py-1 border font-mono font-bold cursor-pointer ${
              showTraces
                ? 'border-[#0078BF] bg-[#0078BF] text-white dark:bg-sky-500 dark:text-slate-950'
                : 'border-[var(--line)] bg-[var(--bg-surface)] text-[var(--ink-2)]'
            }`}
          >
            {tr(lang, 'Flux', 'التدفق', 'Flow')}
          </button>

          <div className="inline-flex items-center border border-[var(--line)] bg-[var(--bg-surface)]" dir="ltr">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.9, +(z - 0.15).toFixed(2)))}
              aria-label={tr(lang, 'Zoom arrière', 'تصغير', 'Zoom out')}
              className="px-1.5 py-1 hover:bg-[var(--bg-muted)] cursor-pointer text-[var(--ink)]"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              className="px-1.5 py-1 font-mono font-bold text-[10px] border-x border-[var(--line)] text-[var(--ink)] cursor-pointer"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(2, +(z + 0.15).toFixed(2)))}
              aria-label={tr(lang, 'Zoom avant', 'تكبير', 'Zoom in')}
              className="px-1.5 py-1 hover:bg-[var(--bg-muted)] cursor-pointer text-[var(--ink)]"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleExportSvg}
            className="inline-flex items-center gap-1 px-2 py-1 border border-[var(--line)] bg-[var(--bg-surface)] font-mono font-bold text-[var(--ink)] hover:border-[#0078BF] cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>SVG</span>
          </button>

          <button
            type="button"
            onClick={() => setFullscreen((f) => !f)}
            className="p-1 border border-[var(--line)] bg-[var(--bg-surface)] text-[var(--ink)] hover:border-[#0078BF] cursor-pointer"
          >
            {fullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Bandeau de lecture rapide : Comment lire la carte en 1 coup d'œil */}
      {spec.flowSummary && spec.flowSummary.length > 0 && (
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 px-3 py-2 border-b border-[var(--line)] bg-[var(--bg-paper)] text-[11px]">
          <span className="font-mono font-black uppercase text-[10px] tracking-wider text-[#0078BF] dark:text-sky-400 me-1">
            {tr(lang, 'Sens de lecture :', 'اتجاه القراءة:', 'How to read:')}
          </span>
          {spec.flowSummary.map((st, idx, arr) => (
            <React.Fragment key={idx}>
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 border border-[var(--line)] bg-[var(--bg-surface)] font-semibold text-[var(--ink)]">
                <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#0078BF] dark:bg-sky-500 text-white dark:text-slate-950 font-mono text-[9px] font-black shrink-0">
                  {idx + 1}
                </span>
                <span>{st[lang]}</span>
              </span>
              {idx < arr.length - 1 && (
                <ArrowRight className="w-3.5 h-3.5 text-[#00875A] dark:text-emerald-400 shrink-0 rtl:rotate-180" />
              )}
            </React.Fragment>
          ))}
        </div>
      )}

      {/* Bandeau d'explication immédiate au survol / clic */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-1.5 border-b border-[var(--line)] bg-[var(--bg-surface)] text-[11px]">
        <div className="flex items-center gap-2 min-w-0">
          <Info className="w-3.5 h-3.5 shrink-0" style={{ color: focusedZoneObj?.color ?? '#0078BF' }} />
          {focusedZoneObj ? (
            <span className="text-[var(--ink)] truncate">
              <strong>{focusedZoneObj.title} :</strong>{' '}
              {focusedZoneObj.plainRole?.[lang] ?? focusedZoneObj.subtitle ?? ''}{' '}
              {focusedZoneObj.connectsTo && (
                <span className="font-bold text-[#00875A] dark:text-emerald-400">
                  ({focusedZoneObj.connectsTo[lang]})
                </span>
              )}
            </span>
          ) : (
            <span className="text-[var(--ink-2)]">
              {tr(
                lang,
                'Survolez ou cliquez n’importe quel bloc pour voir son rôle exact et ce qu’il commande dans la machine.',
                'مرّر المؤشر أو انقر على أي كتلة لمعرفة دورها وما تتحكم به في الجهاز.',
                'Hover or click any block to see its exact role and which real part it controls.'
              )}
            </span>
          )}
        </div>
        {focusZone && (
          <button
            type="button"
            onClick={() => onSelectZone(null)}
            className="text-[10px] font-mono font-bold px-2 py-0.5 border border-[var(--line)] hover:border-[#0078BF] cursor-pointer text-[var(--ink)]"
          >
            {tr(lang, 'Tout afficher', 'إظهار الكل', 'Show all')}
          </button>
        )}
      </div>

      {/* Canevas vectoriel 2D orthogonal */}
      <div
        dir="ltr"
        className={`relative overflow-auto ${fullscreen ? 'flex-1 min-h-0' : ''}`}
        style={{ backgroundColor: pal.bg }}
      >
        <div
          className="mx-auto transition-[width] duration-150"
          style={{ width: `${Math.round(zoom * 100)}%`, minWidth: zoom > 1 ? `${Math.round(zoom * 100)}%` : undefined }}
        >
          <svg
            ref={svgRef}
            viewBox="0 0 1000 600"
            className="w-full h-auto block select-none"
            role="img"
            aria-label={spec.title[lang]}
          >
            <defs>
              <pattern id={`${uid}-gmin`} width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke={pal.gridMinor} strokeWidth="0.6" />
              </pattern>
              <pattern id={`${uid}-gmaj`} width="100" height="100" patternUnits="userSpaceOnUse">
                <rect width="100" height="100" fill={`url(#${uid}-gmin)`} />
                <path d="M 100 0 L 0 0 0 100" fill="none" stroke={pal.gridMajor} strokeWidth="1" />
              </pattern>
              <pattern id={`${uid}-hatch-warn`} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <rect width="8" height="8" fill={pal.isoBg} />
                <line x1="0" y1="0" x2="0" y2="8" stroke="#f59e0b" strokeWidth="2.4" opacity="0.55" />
              </pattern>
              <pattern id={`${uid}-hatch-danger`} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <rect width="8" height="8" fill={pal.isoBg} />
                <line x1="0" y1="0" x2="0" y2="8" stroke="#ef4444" strokeWidth="2.8" opacity="0.68" />
              </pattern>
              {traceKinds.map((k) => (
                <marker
                  key={k}
                  id={`${uid}-arr-${k}`}
                  viewBox="0 0 10 10"
                  refX="8.5"
                  refY="5"
                  markerWidth="5.5"
                  markerHeight="5.5"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 9 5 L 0 9 z" fill={pal.traceColor[k]} />
                </marker>
              ))}
            </defs>

            {/* Fond quadrillé (doux en mode Clair, complet en mode Expert) */}
            <rect width="1000" height="600" fill={pal.bg} />
            <rect x="20" y="20" width="960" height="560" fill={`url(#${uid}-gmaj)`} opacity={isExpert ? 1 : 0.55} />

            {/* Cadre technique */}
            <rect x="14" y="14" width="972" height="572" fill="none" stroke={pal.frame} strokeWidth={isExpert ? 1.8 : 1.2} opacity={isExpert ? 1 : 0.55} />
            {isExpert &&
              Array.from({ length: 8 }).map((_, i) => {
                const cx = 80 + i * 120;
                return (
                  <g key={`c-${i}`} opacity="0.78">
                    <text x={cx} y={11.5} textAnchor="middle" fontSize="8.5" fontWeight={800} fill={pal.frameText} fontFamily="ui-monospace, monospace">{i + 1}</text>
                    <text x={cx} y={596} textAnchor="middle" fontSize="8.5" fontWeight={800} fill={pal.frameText} fontFamily="ui-monospace, monospace">{i + 1}</text>
                  </g>
                );
              })}

            {/* Étiquettes de lignes (Étage Puissance / Étage Logique) */}
            <g opacity={0.9}>
              <rect x="26" y="21" width="164" height="13" rx="2" fill="#ea580c" opacity="0.14" />
              <text x="32" y="30.5" fontSize="7.8" fontWeight={900} fill={theme === 'paper' ? '#9a3412' : '#fdba74'} fontFamily="ui-monospace, monospace" letterSpacing="0.06em">
                {tr(lang, 'ÉTAGE PUISSANCE (230V~ / HT)', 'قسم القدرة (230V~)', 'POWER STAGE (230V~ / HV)')}
              </text>
              <rect x="26" y="324" width="174" height="13" rx="2" fill="#0284c7" opacity="0.14" />
              <text x="32" y="333.5" fontSize="7.8" fontWeight={900} fill={theme === 'paper' ? '#075985' : '#7dd3fc'} fontFamily="ui-monospace, monospace" letterSpacing="0.06em">
                {tr(lang, 'ÉTAGE LOGIQUE & CAPTEURS (5V)', 'قسم التحكم والحسّاسات (5V)', 'LOGIC & SENSORS STAGE (5V)')}
              </text>
            </g>

            {/* 1) COUCHE DES ZONES FONCTIONNELLES */}
            {spec.zones.map((z) => {
              const isSelected = focusZone === z.id;
              const isDim = focusZone !== null && !isSelected;
              const borderCol = z.state === 'fault' ? '#e11d48' : z.color;
              const badgeColor =
                z.state === 'fault'
                  ? '#e11d48'
                  : z.state === 'on'
                  ? '#16a34a'
                  : z.state === 'live'
                  ? '#d97706'
                  : z.state === 'safe'
                  ? '#0284c7'
                  : '#64748b';
              const badgeText = z.badge ?? stateLabel(z.state);
              const badgeW = Math.max(38, Math.min(54, badgeText.length * 5.8 + 10));
              const showStep = z.step !== undefined;
              const titleX = z.x + (showStep ? 28 : 10);
              const maxTitleChars = Math.max(8, Math.floor((z.w - badgeW - (showStep ? 40 : 20)) / 5.7));
              const displayTitle = z.title.length > maxTitleChars ? `${z.title.slice(0, maxTitleChars - 1)}…` : z.title;

              return (
                <g
                  key={z.id}
                  opacity={isDim ? 0.28 : 1}
                  className="cursor-pointer transition-opacity duration-150"
                  onClick={() => onSelectZone(focusZone === z.id ? null : z.id)}
                  onMouseEnter={() => onHoverZone(z.id)}
                  onMouseLeave={() => onHoverZone(null)}
                >
                  <rect
                    x={z.x}
                    y={z.y}
                    width={z.w}
                    height={z.h}
                    rx={6}
                    fill={pal.zoneBg}
                    stroke={borderCol}
                    strokeWidth={isSelected ? 3.2 : z.state === 'fault' ? 2.6 : 1.7}
                  />
                  {/* En-tête de zone coloré */}
                  <rect x={z.x + 1} y={z.y + 1} width={z.w - 2} height={26} rx={5} fill={pal.zoneHeaderBg} />
                  <rect x={z.x + 1} y={z.y + 18} width={z.w - 2} height={9} fill={pal.zoneHeaderBg} />
                  <line x1={z.x} y1={z.y + 27} x2={z.x + z.w} y2={z.y + 27} stroke={borderCol} strokeWidth="1.2" opacity="0.8" />

                  {/* Numéro d'étape rond */}
                  {showStep && (
                    <g transform={`translate(${z.x + 15}, ${z.y + 14})`}>
                      <circle r={8.5} fill={borderCol} />
                      <text y={3.4} textAnchor="middle" fontSize="9.5" fontWeight={900} fill="#ffffff" fontFamily="ui-monospace, monospace">
                        {z.step}
                      </text>
                    </g>
                  )}

                  <text
                    x={titleX}
                    y={z.y + 17.5}
                    fontSize="10"
                    fontWeight={900}
                    fill={pal.refText}
                    fontFamily="ui-sans-serif, system-ui, -apple-system, sans-serif"
                  >
                    {displayTitle}
                  </text>

                  {/* Pastille d'état dynamique sans collision */}
                  <g transform={`translate(${z.x + z.w - 6}, ${z.y + 14})`}>
                    <rect x={-badgeW} y={-8} width={badgeW} height={16} rx={3} fill={badgeColor} opacity={z.state === 'off' ? 0.14 : 0.18} stroke={badgeColor} strokeWidth="1" />
                    <text
                      x={-badgeW / 2}
                      y={3}
                      textAnchor="middle"
                      fontSize="7.4"
                      fontWeight={900}
                      fill={theme === 'paper' ? (z.state === 'off' ? '#475569' : badgeColor) : z.state === 'off' ? '#cbd5e1' : '#f8fafc'}
                      fontFamily="ui-monospace, monospace"
                    >
                      {badgeText}
                    </text>
                  </g>

                  {/* Bandeau inférieur « Lien vers l'organe réel » ou réf. technique */}
                  <rect x={z.x + 1} y={z.y + z.h - 21} width={z.w - 2} height={20} rx={5} fill={pal.zoneFooterBg} />
                  <rect x={z.x + 1} y={z.y + z.h - 21} width={z.w - 2} height={8} fill={pal.zoneFooterBg} />
                  <line x1={z.x} y1={z.y + z.h - 21} x2={z.x + z.w} y2={z.y + z.h - 21} stroke={borderCol} strokeWidth="0.6" opacity="0.45" />
                  <text
                    x={z.x + z.w / 2}
                    y={z.y + z.h - 8}
                    textAnchor="middle"
                    fontSize={isExpert ? '7.8' : '8.4'}
                    fontWeight={isExpert ? 700 : 800}
                    fill={isExpert ? pal.subText : theme === 'paper' ? '#0f172a' : borderCol}
                    fontFamily={isExpert ? 'ui-monospace, monospace' : 'ui-sans-serif, system-ui, sans-serif'}
                  >
                    {isExpert
                      ? z.subtitle ?? z.connectsTo?.[lang] ?? ''
                      : z.connectsTo?.[lang] ?? z.subtitle ?? ''}
                  </text>
                </g>
              );
            })}

            {/* 2) BARRIÈRES D'ISOLEMENT GALVANIQUE */}
            {spec.isolations.map((iso, i) => {
              const horiz = Math.abs(iso.y1 - iso.y2) < 4;
              const mx = (iso.x1 + iso.x2) / 2;
              const my = (iso.y1 + iso.y2) / 2;
              const col = iso.danger ? '#dc2626' : '#d97706';
              const pat = iso.danger ? `url(#${uid}-hatch-danger)` : `url(#${uid}-hatch-warn)`;
              return (
                <g key={`iso-${i}`} pointerEvents="none">
                  {horiz ? (
                    <rect x={iso.x1} y={iso.y1 - 4} width={iso.x2 - iso.x1} height={8} fill={pat} stroke={col} strokeWidth="1" strokeDasharray="5 3" />
                  ) : (
                    <rect x={iso.x1 - 4} y={iso.y1} width={8} height={iso.y2 - iso.y1} fill={pat} stroke={col} strokeWidth="1" strokeDasharray="5 3" />
                  )}
                  <rect x={mx - 74} y={my - 9} width={148} height={18} rx={3} fill={pal.bg} stroke={col} strokeWidth="1.4" />
                  <text x={mx} y={my + 3} textAnchor="middle" fontSize="8.2" fontWeight={900} fill={col} fontFamily="ui-monospace, monospace">
                    ⚡ {iso.label}
                  </text>
                </g>
              );
            })}

            {/* 3) BUS ET PISTES ORTHOGONALES AVEC FLÈCHES */}
            {showTraces &&
              spec.traces.map((trc) => {
                const d = buildPathD(trc.points);
                const k: Pcb2DTrace['kind'] = trc.fault ? 'fault' : trc.kind;
                const col = pal.traceColor[k];
                const sw = trc.width ?? (trc.kind === 'ac' || trc.kind === 'hv-dc' ? 2.8 : trc.kind === 'gnd' ? 1.8 : 2.3);
                const startPt = trc.points[0];
                const endPt = trc.points[trc.points.length - 1];
                const mid = trc.labelPos ?? trc.points[Math.floor(trc.points.length / 2)];
                const useArrow = trc.arrow !== false;
                return (
                  <g key={trc.id} pointerEvents="none" opacity={focusZone ? 0.45 : 0.96}>
                    <path d={d} fill="none" stroke={pal.halo} strokeWidth={sw + 2.6} strokeLinejoin="round" strokeLinecap="round" opacity="0.72" />
                    <path
                      d={d}
                      fill="none"
                      stroke={col}
                      strokeWidth={sw}
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      opacity={trc.active || trc.fault ? 0.95 : 0.42}
                      strokeDasharray={trc.kind === 'sensor' ? '5 4' : undefined}
                      markerEnd={useArrow && !trc.reverse ? `url(#${uid}-arr-${k})` : undefined}
                      markerStart={useArrow && trc.reverse ? `url(#${uid}-arr-${k})` : undefined}
                    />
                    {trc.active && !trc.fault && (
                      <path
                        d={d}
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth={Math.max(1.2, sw * 0.48)}
                        strokeLinejoin="round"
                        strokeLinecap="round"
                        strokeDasharray="6 14"
                        opacity={theme === 'paper' ? 0.9 : 0.95}
                      >
                        <animate
                          attributeName="stroke-dashoffset"
                          from={trc.reverse ? '0' : '40'}
                          to={trc.reverse ? '40' : '0'}
                          dur={trc.kind === 'pwm' ? '0.62s' : trc.kind === 'ac' || trc.kind === 'hv-dc' ? '0.95s' : '1.35s'}
                          repeatCount="indefinite"
                        />
                      </path>
                    )}
                    {trc.fault && (
                      <g transform={`translate(${mid[0]}, ${mid[1]})`}>
                        <circle r={7.5} fill="#e11d48" stroke="#fff" strokeWidth="1.4" />
                        <path d="M-3,-3 L3,3 M3,-3 L-3,3" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" />
                      </g>
                    )}
                    {trc.dots?.includes('start') && <circle cx={startPt[0]} cy={startPt[1]} r={3.5} fill={col} stroke={pal.bg} strokeWidth="1.1" />}
                    {trc.dots?.includes('end') && <circle cx={endPt[0]} cy={endPt[1]} r={3.5} fill={col} stroke={pal.bg} strokeWidth="1.1" />}
                    {trc.label && (
                      <g transform={`translate(${mid[0]}, ${mid[1] - 10})`}>
                        <rect x={-trc.label.length * 3.3 - 5} y={-7.5} width={trc.label.length * 6.6 + 10} height={14} rx={2.5} fill={pal.bg} stroke={col} strokeWidth="1" />
                        <text x={0} y={2.8} textAnchor="middle" fontSize="7.6" fontWeight={900} fill={col} fontFamily="ui-monospace, monospace">
                          {trc.label}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}

            {/* 4) SYMBOLES ÉLECTRONIQUES AU-DESSUS DES PISTES */}
            {spec.zones.map((z) => {
              const isSelected = focusZone === z.id;
              const isDim = focusZone !== null && !isSelected;
              return (
                <g
                  key={`parts-${z.id}`}
                  opacity={isDim ? 0.25 : 1}
                  className="pointer-events-none transition-opacity duration-150"
                >
                  {z.parts.map((pt) => (
                    <React.Fragment key={pt.id}>
                      {renderSymbol(pt, pal, z.color, detailMode)}
                    </React.Fragment>
                  ))}
                </g>
              );
            })}

            {/* 5) POINTS DE TEST MULTIMÈTRE (TP) — mode Expert */}
            {isExpert &&
              spec.testPoints.map((tp) => {
                const isSel = activeTp?.id === tp.id;
                const col = tp.kind === 'fault' ? '#e11d48' : pal.traceColor[tp.kind];
                return (
                  <g
                    key={tp.id}
                    transform={`translate(${tp.x}, ${tp.y})`}
                    className="cursor-pointer"
                    onClick={() => setActiveTpId(tp.id)}
                    onMouseEnter={() => setActiveTpId(tp.id)}
                  >
                    {isSel && <circle r={13} fill={col} opacity="0.24" />}
                    <circle r={8.5} fill={pal.bg} stroke="#f59e0b" strokeWidth={isSel ? 2.4 : 1.7} />
                    <circle r={3.5} fill={tp.kind === 'fault' ? '#e11d48' : '#f59e0b'} />
                    <rect x={-16} y={-22} width={32} height={11} rx={2} fill={isSel ? '#f59e0b' : pal.titleBg} stroke="#f59e0b" strokeWidth="0.9" />
                    <text x={0} y={-13.8} textAnchor="middle" fontSize="7.4" fontWeight={900} fill={isSel ? '#0f172a' : theme === 'paper' ? '#92400e' : '#fbbf24'} fontFamily="ui-monospace, monospace">
                      {tp.ref}
                    </text>
                  </g>
                );
              })}

            {/* Légende couleur des pistes (en bas) */}
            <g transform="translate(30, 536)">
              {(
                [
                  { k: 'ac', t: tr(lang, '230V~ Puiss.', '230V~ قدرة', '230V~ Power') },
                  { k: 'hv-dc', t: tr(lang, 'HT continue', 'تيار عالٍ DC', 'HV DC Bus') },
                  { k: 'lv-dc', t: tr(lang, 'Alim. 5V/12V', 'تغذية 5V/12V', '5V/12V Rail') },
                  { k: 'pwm', t: tr(lang, 'Ordres MCU', 'أوامر المعالج', 'MCU Control') },
                  { k: 'sensor', t: tr(lang, 'Capteurs ↩', 'حسّاسات ↩', 'Sensors ↩') },
                ] as const
              ).map((it, idx) => (
                <g key={it.k} transform={`translate(${idx * (isExpert ? 116 : 148)}, 0)`}>
                  <rect width={isExpert ? 110 : 140} height="26" rx="3" fill={pal.titleBg} stroke={pal.titleBorder} strokeWidth="0.8" />
                  <line
                    x1="8"
                    y1="13"
                    x2="32"
                    y2="13"
                    stroke={pal.traceColor[it.k]}
                    strokeWidth="2.8"
                    strokeDasharray={it.k === 'sensor' ? '4 3' : undefined}
                    markerEnd={`url(#${uid}-arr-${it.k})`}
                  />
                  <text x="39" y="16.5" fontSize="8.8" fontWeight={800} fill={pal.refText} fontFamily="ui-sans-serif, system-ui, sans-serif">
                    {it.t}
                  </text>
                </g>
              ))}
            </g>

            {/* Cartouche technique (en mode Expert, ou résumé compact en mode Clair) */}
            {isExpert ? (
              <g transform="translate(650, 520)">
                <rect width="322" height="54" fill={pal.titleBg} stroke={pal.titleBorder} strokeWidth="1.4" />
                <line x1="0" y1="22" x2="322" y2="22" stroke={pal.titleBorder} strokeWidth="0.8" />
                <line x1="210" y1="22" x2="210" y2="54" stroke={pal.titleBorder} strokeWidth="0.8" />
                <text x="8" y="14.5" fontSize="9.8" fontWeight={900} fill={pal.refText} fontFamily="ui-monospace, monospace">
                  {spec.boardCode} · {spec.rev}
                </text>
                <text x="314" y="14.5" textAnchor="end" fontSize="9" fontWeight={800} fill={spec.errorCode ? '#e11d48' : pal.frameText} fontFamily="ui-monospace, monospace">
                  {spec.errorCode ? `ERR ${spec.errorCode}` : spec.voltageClass}
                </text>
                <text x="8" y="36" fontSize="8.3" fontWeight={700} fill={pal.valText} fontFamily="ui-monospace, monospace">
                  {spec.title[lang].slice(0, 38)}
                </text>
                <text x="8" y="48" fontSize="7.8" fontWeight={800} fill={spec.errorCode ? '#e11d48' : '#059669'} fontFamily="ui-monospace, monospace">
                  {spec.statusText.slice(0, 40)}
                </text>
                <text x="218" y="35" fontSize="7.4" fontWeight={700} fill={pal.subText} fontFamily="ui-monospace, monospace">
                  2D EDA · 1:1
                </text>
                <text x="218" y="47" fontSize="7.4" fontWeight={800} fill={pal.frameText} fontFamily="ui-monospace, monospace">
                  IEC 60617
                </text>
              </g>
            ) : (
              <g transform="translate(778, 536)">
                <rect width="192" height="26" rx="3" fill={pal.titleBg} stroke={spec.errorCode ? '#e11d48' : pal.titleBorder} strokeWidth="1" />
                <text x="96" y="16.5" textAnchor="middle" fontSize="9" fontWeight={900} fill={spec.errorCode ? '#e11d48' : pal.frameText} fontFamily="ui-monospace, monospace">
                  {spec.errorCode ? `⚠ ERR ${spec.errorCode}` : spec.statusText.slice(0, 28)}
                </text>
              </g>
            )}
          </svg>
        </div>
      </div>

      {/* Barre multimètre live pour les points de test TP (affichée en mode Expert) */}
      {isExpert && activeTp && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-t-2 border-[var(--line)] bg-[var(--bg-muted)] text-[11px]">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-amber-500 text-slate-950 font-mono font-black">
              <Gauge className="w-3.5 h-3.5" />
              {activeTp.ref}
            </span>
            <span className="font-mono font-black text-[var(--ink)] bg-[var(--bg-surface)] border border-[var(--line)] px-2 py-0.5" dir="ltr">
              {activeTp.reading}
            </span>
            <span className="text-[var(--ink-2)] truncate">{activeTp.note[lang]}</span>
          </div>
          <div className="flex flex-wrap items-center gap-1">
            <span className="font-mono text-[10px] text-[var(--ink-2)] me-1" dir="ltr">
              {tr(lang, 'Attendu :', 'المتوقع:', 'Expected:')} {activeTp.expected}
            </span>
            {spec.testPoints.map((tp) => (
              <button
                key={tp.id}
                type="button"
                onClick={() => setActiveTpId(tp.id)}
                className={`px-1.5 py-0.5 border font-mono text-[10px] font-bold cursor-pointer ${
                  activeTp.id === tp.id
                    ? 'border-amber-500 bg-amber-500 text-slate-950'
                    : 'border-[var(--line)] bg-[var(--bg-surface)] text-[var(--ink)] hover:border-amber-500'
                }`}
              >
                {tp.ref}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
