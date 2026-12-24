import React, { useId, useMemo, useRef, useState } from 'react';
import { Download, Gauge, Layers, Maximize2, Minimize2, ZoomIn, ZoomOut } from 'lucide-react';
import { Lang, tr } from '../../types';

export type Pcb2DTheme = 'blueprint' | 'paper' | 'kicad';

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
  /** Taille approximative (optionnel) */
  scale?: number;
  active?: boolean;
  fault?: boolean;
  /** Valeur courte sous le symbole */
  value?: string;
  accent?: string;
}

export interface Pcb2DZone {
  id: string;
  title: string;
  subtitle?: string;
  color: string;
  x: number;
  y: number;
  w: number;
  h: number;
  state: 'on' | 'off' | 'live' | 'safe' | 'fault';
  parts: Pcb2DPart[];
  /** Badge court en haut à droite de la zone */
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
  /** Direction inversée du flux animé */
  reverse?: boolean;
  width?: number;
  /** Afficher un point de jonction aux extrémités */
  dots?: ('start' | 'end')[];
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
  symStroke: string;
  symFill: string;
  refText: string;
  valText: string;
  titleBg: string;
  titleBorder: string;
  traceColor: Record<Pcb2DTrace['kind'], string>;
  isoBg: string;
}

const PALETTES: Record<Pcb2DTheme, Palette> = {
  blueprint: {
    bg: '#081a2f',
    gridMinor: '#102b4b',
    gridMajor: '#183f6b',
    frame: '#38bdf8',
    frameText: '#7dd3fc',
    zoneBg: 'rgba(12, 34, 62, 0.72)',
    zoneHeaderBg: 'rgba(14, 46, 82, 0.92)',
    symStroke: '#e0f2fe',
    symFill: '#0b223d',
    refText: '#f8fafc',
    valText: '#93c5fd',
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
  },
  paper: {
    bg: '#faf8f2',
    gridMinor: '#ebe6d8',
    gridMajor: '#d9d1be',
    frame: '#0078bf',
    frameText: '#004e82',
    zoneBg: 'rgba(255, 255, 255, 0.9)',
    zoneHeaderBg: 'rgba(241, 245, 249, 0.96)',
    symStroke: '#0f2d46',
    symFill: '#f8fafc',
    refText: '#0f172a',
    valText: '#005892',
    titleBg: '#f1ede1',
    titleBorder: '#0078bf',
    traceColor: {
      ac: '#ea580c',
      'hv-dc': '#0284c7',
      'lv-dc': '#059669',
      pwm: '#4f46e5',
      sensor: '#c026d3',
      gnd: '#64748b',
      fault: '#e11d48',
    },
    isoBg: '#faf8f2',
  },
  kicad: {
    bg: '#0d2b1d',
    gridMinor: '#143c29',
    gridMajor: '#1e543b',
    frame: '#86efac',
    frameText: '#bbf7d0',
    zoneBg: 'rgba(10, 38, 25, 0.78)',
    zoneHeaderBg: 'rgba(16, 56, 37, 0.94)',
    symStroke: '#f1f5f9',
    symFill: '#0b2217',
    refText: '#fef08a',
    valText: '#bbf7d0',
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
  },
};

function renderSymbol(part: Pcb2DPart, pal: Palette, zoneColor: string) {
  const s = part.scale ?? 1;
  const stroke = part.fault ? '#f43f5e' : part.active ? part.accent ?? zoneColor : pal.symStroke;
  const fill = part.fault ? 'rgba(244, 63, 94, 0.2)' : pal.symFill;
  const sw = 1.9;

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
          <path d={part.fault ? 'M-10,0 L-3,-3 M3,3 L10,0' : 'M-12,0 Q-6,-5 0,0 T12,0'} fill="none" stroke={part.fault ? '#f43f5e' : stroke} strokeWidth={1.6} />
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
          <path d="M-10,-2 L-6,-6 M-10,-6 L-6,-2" stroke={stroke} strokeWidth={1.2} />
          <text x={0} y={-6} textAnchor="middle" fontSize={7.5} fontWeight={800} fill={stroke} fontFamily="ui-monospace, monospace">~</text>
          <text x={0} y={11} textAnchor="middle" fontSize={7.5} fontWeight={800} fill={stroke} fontFamily="ui-monospace, monospace">~</text>
          <text x={9} y={3} textAnchor="middle" fontSize={8.5} fontWeight={900} fill="#4ade80" fontFamily="ui-monospace, monospace">+</text>
          <text x={-9} y={3} textAnchor="middle" fontSize={9.5} fontWeight={900} fill="#94a3b8" fontFamily="ui-monospace, monospace">−</text>
        </g>
      );
      break;
    case 'cap':
      glyph = (
        <g>
          <line x1={0} y1={-16} x2={0} y2={-4} stroke={stroke} strokeWidth={sw} />
          <line x1={-12} y1={-4} x2={12} y2={-4} stroke={stroke} strokeWidth={2.4} />
          <path d="M-12,6 Q0,1 12,6" fill="none" stroke={stroke} strokeWidth={2.2} />
          <line x1={0} y1={4} x2={0} y2={16} stroke={stroke} strokeWidth={sw} />
          <text x={9} y={-8} fontSize={8} fontWeight={900} fill={stroke} fontFamily="ui-monospace, monospace">+</text>
        </g>
      );
      break;
    case 'smps':
    case 'mcu':
      glyph = (
        <g>
          <rect x={-20} y={-14} width={40} height={28} rx={2.5} fill={fill} stroke={stroke} strokeWidth={sw} />
          {[-14, -7, 0, 7, 14].map((dx) => (
            <React.Fragment key={dx}>
              <line x1={dx} y1={-14} x2={dx} y2={-19} stroke={stroke} strokeWidth={1.5} />
              <line x1={dx} y1={14} x2={dx} y2={19} stroke={stroke} strokeWidth={1.5} />
            </React.Fragment>
          ))}
          <circle cx={-15} cy={-9} r={1.8} fill={stroke} />
          <text x={0} y={3} textAnchor="middle" fontSize={7.5} fontWeight={800} fill={stroke} fontFamily="ui-monospace, monospace">
            {part.kind === 'mcu' ? 'MCU' : 'IC'}
          </text>
        </g>
      );
      break;
    case 'relay':
      glyph = (
        <g>
          <rect x={-22} y={-13} width={44} height={26} rx={2.5} fill={fill} stroke={stroke} strokeWidth={1.5} strokeDasharray="3 2" />
          <rect x={-16} y={-6} width={12} height={12} fill="none" stroke={stroke} strokeWidth={1.6} />
          <line x1={-16} y1={6} x2={-4} y2={-6} stroke={stroke} strokeWidth={1.2} />
          <line x1={3} y1={6} x2={16} y2={6} stroke={stroke} strokeWidth={1.6} />
          <circle cx={4} cy={6} r={2} fill={stroke} />
          <circle cx={15} cy={-5} r={2} fill="none" stroke={stroke} strokeWidth={1.5} />
          <line x1={4} y1={6} x2={part.active ? 15 : 10} y2={part.active ? -5 : -7} stroke={part.active ? '#4ade80' : stroke} strokeWidth={2.2} strokeLinecap="round" />
        </g>
      );
      break;
    case 'heater':
      glyph = (
        <g>
          <line x1={-22} y1={0} x2={-15} y2={0} stroke={stroke} strokeWidth={sw} />
          <rect x={-15} y={-7} width={30} height={14} rx={1.5} fill={fill} stroke={stroke} strokeWidth={sw} />
          <path d="M-9,-7 L-9,7 M-3,-7 L-3,7 M3,-7 L3,7 M9,-7 L9,7" stroke={part.active ? '#fb923c' : stroke} strokeWidth={1.3} opacity={0.8} />
          <line x1={15} y1={0} x2={22} y2={0} stroke={stroke} strokeWidth={sw} />
        </g>
      );
      break;
    case 'triac':
      glyph = (
        <g>
          <line x1={0} y1={-17} x2={0} y2={-7} stroke={stroke} strokeWidth={sw} />
          <polygon points="-10,-7 0,-7 -5,7" fill={fill} stroke={stroke} strokeWidth={1.5} />
          <polygon points="0,7 10,7 5,-7" fill={fill} stroke={stroke} strokeWidth={1.5} />
          <line x1={-11} y1={-7} x2={11} y2={-7} stroke={stroke} strokeWidth={1.8} />
          <line x1={-11} y1={7} x2={11} y2={7} stroke={stroke} strokeWidth={1.8} />
          <line x1={0} y1={7} x2={0} y2={17} stroke={stroke} strokeWidth={sw} />
          <path d="M6,7 L12,13 L18,13" fill="none" stroke={stroke} strokeWidth={1.5} />
        </g>
      );
      break;
    case 'opto':
      glyph = (
        <g>
          <rect x={-19} y={-13} width={38} height={26} rx={3} fill={fill} stroke={stroke} strokeWidth={sw} />
          <polygon points="-12,-5 -4,0 -12,5" fill={part.active ? '#fde047' : 'none'} stroke={stroke} strokeWidth={1.4} />
          <line x1={-4} y1={-5} x2={-4} y2={5} stroke={stroke} strokeWidth={1.6} />
          <path d="M-1,-3 L4,-1 M-1,2 L4,4" stroke={part.active ? '#fde047' : stroke} strokeWidth={1.3} strokeDasharray="1.5 1.5" />
          <line x1={7} y1={-6} x2={7} y2={6} stroke={stroke} strokeWidth={1.8} />
          <path d="M7,-3 L13,-8 M7,3 L13,8" stroke={stroke} strokeWidth={1.5} />
        </g>
      );
      break;
    case 'igbt':
    case 'mosfet':
      glyph = (
        <g>
          <circle cx={0} cy={0} r={16} fill={fill} stroke={stroke} strokeWidth={1.5} />
          <line x1={-16} y1={4} x2={-7} y2={4} stroke={stroke} strokeWidth={1.6} />
          <line x1={-7} y1={-8} x2={-7} y2={8} stroke={stroke} strokeWidth={1.9} />
          <line x1={-3} y1={-9} x2={-3} y2={9} stroke={stroke} strokeWidth={2} />
          <path d="M-3,-5 L6,-10 L6,-15 M-3,5 L6,10 L6,15" fill="none" stroke={stroke} strokeWidth={1.7} />
          <text x={1} y={3} fontSize={5.5} fontWeight={800} fill={stroke} fontFamily="ui-monospace, monospace">
            {part.kind === 'igbt' ? 'IG' : 'M'}
          </text>
        </g>
      );
      break;
    case 'transformer':
      glyph = (
        <g>
          <path d="M-10,-12 A4,4 0 0 1 -10,-4 A4,4 0 0 1 -10,4 A4,4 0 0 1 -10,12" fill="none" stroke={stroke} strokeWidth={sw} />
          <line x1={-2} y1={-13} x2={-2} y2={13} stroke={stroke} strokeWidth={1.6} />
          <line x1={2} y1={-13} x2={2} y2={13} stroke={stroke} strokeWidth={1.6} />
          <path d="M10,-12 A4,4 0 0 0 10,-4 A4,4 0 0 0 10,4 A4,4 0 0 0 10,12" fill="none" stroke={stroke} strokeWidth={sw} />
          <line x1={-20} y1={-12} x2={-10} y2={-12} stroke={stroke} strokeWidth={1.5} />
          <line x1={-20} y1={12} x2={-10} y2={12} stroke={stroke} strokeWidth={1.5} />
          <line x1={10} y1={-12} x2={20} y2={-12} stroke={stroke} strokeWidth={1.5} />
          <line x1={10} y1={12} x2={20} y2={12} stroke={stroke} strokeWidth={1.5} />
        </g>
      );
      break;
    case 'diode':
      glyph = (
        <g>
          <line x1={-20} y1={0} x2={-8} y2={0} stroke={stroke} strokeWidth={sw} />
          <polygon points="-8,-8 8,0 -8,8" fill={fill} stroke={stroke} strokeWidth={sw} />
          <line x1={8} y1={-8} x2={8} y2={8} stroke={stroke} strokeWidth={2.2} />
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
          <path d="M-14,8 L-14,13 M14,8 L14,13" stroke={pal.valText} strokeWidth={1.1} strokeDasharray="2 2" />
        </g>
      );
      break;
    case 'display':
      glyph = (
        <g>
          <rect x={-16} y={-14} width={32} height={28} rx={2.5} fill="#090d16" stroke={stroke} strokeWidth={1.8} />
          <text x={0} y={6} textAnchor="middle" fontSize={14} fontWeight={900} fill={part.fault ? '#f43f5e' : part.accent ?? '#4ade80'} fontFamily="ui-monospace, monospace">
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
              <path d="M16,-6 A10,10 0 0 1 16,6" fill="none" stroke="#f59e0b" strokeWidth={1.6} />
              <path d="M20,-9 A14,14 0 0 1 20,9" fill="none" stroke="#f59e0b" strokeWidth={1.3} opacity={0.7} />
            </>
          )}
        </g>
      );
      break;
    case 'sensor':
      glyph = (
        <g>
          <circle cx={0} cy={0} r={13} fill={fill} stroke={stroke} strokeWidth={sw} />
          <path d="M-6,4 Q0,-9 6,4" fill="none" stroke={stroke} strokeWidth={1.7} />
          <line x1={0} y1={-4} x2={5} y2={-9} stroke={stroke} strokeWidth={1.7} />
        </g>
      );
      break;
    case 'door':
      glyph = (
        <g>
          <rect x={-16} y={-12} width={32} height={24} rx={3} fill={fill} stroke={stroke} strokeWidth={sw} />
          <circle cx={-8} cy={0} r={2.2} fill={stroke} />
          <circle cx={8} cy={0} r={2.2} fill={stroke} />
          <line x1={-6} y1={0} x2={part.active ? 6 : 4} y2={part.active ? 0 : -7} stroke={part.fault ? '#f43f5e' : part.active ? '#4ade80' : '#f59e0b'} strokeWidth={2.2} />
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
            <path d="M0,-10 C5,-10 5,-2 0,0 C-5,-2 -5,-10 0,-10 Z" fill={stroke} opacity={0.85} />
            <path d="M0,-10 C5,-10 5,-2 0,0 C-5,-2 -5,-10 0,-10 Z" fill={stroke} opacity={0.85} transform="rotate(120)" />
            <path d="M0,-10 C5,-10 5,-2 0,0 C-5,-2 -5,-10 0,-10 Z" fill={stroke} opacity={0.85} transform="rotate(240)" />
          </g>
          <circle cx={0} cy={0} r={2.6} fill={pal.bg} stroke={stroke} strokeWidth={1.2} />
        </g>
      );
      break;
    case 'led':
      glyph = (
        <g>
          <circle cx={0} cy={0} r={8} fill={part.active ? part.accent ?? '#4ade80' : fill} stroke={stroke} strokeWidth={1.6} opacity={part.active ? 0.95 : 0.7} />
          {part.active && <circle cx={0} cy={0} r={13} fill={part.accent ?? '#4ade80'} opacity={0.22} />}
        </g>
      );
      break;
  }

  return (
    <g transform={`translate(${part.x}, ${part.y}) scale(${s})`}>
      {glyph}
      <text
        x={0}
        y={-21}
        textAnchor="middle"
        fontSize={9.5}
        fontWeight={800}
        fill={part.fault ? '#fb7185' : pal.refText}
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
      >
        {part.ref}
      </text>
      <text
        x={0}
        y={25}
        textAnchor="middle"
        fontSize={8.5}
        fontWeight={700}
        fill={part.fault ? '#fda4af' : pal.valText}
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
      >
        {part.label}
      </text>
      {part.value && part.kind !== 'display' && (
        <text
          x={0}
          y={35}
          textAnchor="middle"
          fontSize={7.8}
          fontWeight={600}
          fill={zoneColor}
          opacity={0.95}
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
  const [theme, setTheme] = useState<Pcb2DTheme>('blueprint');
  const [zoom, setZoom] = useState<number>(1);
  const [fullscreen, setFullscreen] = useState<boolean>(false);
  const [showTraces, setShowTraces] = useState<boolean>(true);
  const [showTestPoints, setShowTestPoints] = useState<boolean>(true);
  const [activeTpId, setActiveTpId] = useState<string | null>(spec.testPoints[0]?.id ?? null);

  const pal = PALETTES[theme];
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
        return tr(lang, 'SOUS TENS.', 'مغذّى', 'LIVE');
      case 'safe':
        return tr(lang, 'SÉC.', 'أمان', 'SAFE');
      case 'fault':
        return tr(lang, 'PANNE', 'عطل', 'FAULT');
      default:
        return tr(lang, 'REPOS', 'متوقف', 'OFF');
    }
  };

  const containerCls = fullscreen
    ? 'fixed inset-3 z-50 flex flex-col border-2 border-[#0078BF] dark:border-sky-400 bg-white dark:bg-[#071525] shadow-2xl'
    : 'flex flex-col border-2 border-[var(--line)] bg-[var(--bg-surface)]';

  return (
    <div className={containerCls}>
      {/* Barre d'outils 2D */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-b-2 border-[var(--line)] bg-[var(--bg-muted)] text-[11px]">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 font-mono font-black uppercase tracking-wider text-[var(--ink)] me-1">
            <Layers className="w-3.5 h-3.5 text-[#0078BF] dark:text-sky-400" />
            {tr(lang, 'Plan 2D PCB', 'مخطّط 2D', '2D PCB Blueprint')}
          </span>
          {(
            [
              { id: 'blueprint', label: tr(lang, 'Blueprint', 'أزرق هندسي', 'Blueprint'), swatch: '#081a2f' },
              { id: 'paper', label: tr(lang, 'Papier', 'ورق تقني', 'Paper'), swatch: '#faf8f2' },
              { id: 'kicad', label: tr(lang, 'KiCad vert', 'أخضر KiCad', 'KiCad'), swatch: '#0d2b1d' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTheme(t.id)}
              className={`inline-flex items-center gap-1 px-2 py-1 border font-bold cursor-pointer transition-colors ${
                theme === t.id
                  ? 'border-[#0078BF] bg-[#0078BF] text-white dark:border-sky-400 dark:bg-sky-500 dark:text-slate-950'
                  : 'border-[var(--line)] bg-[var(--bg-surface)] text-[var(--ink)] hover:border-[#0078BF]'
              }`}
            >
              <span className="w-2.5 h-2.5 border border-black/40 shrink-0" style={{ backgroundColor: t.swatch }} />
              <span>{t.label}</span>
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowTraces((v) => !v)}
            className={`px-2 py-1 border font-mono font-bold cursor-pointer ${
              showTraces
                ? 'border-[#00875A] bg-[#00875A] text-white dark:bg-emerald-500 dark:text-slate-950'
                : 'border-[var(--line)] bg-[var(--bg-surface)] text-[var(--ink-2)]'
            }`}
          >
            {tr(lang, 'Pistes', 'المسارات', 'Traces')}
          </button>
          <button
            type="button"
            onClick={() => setShowTestPoints((v) => !v)}
            className={`px-2 py-1 border font-mono font-bold cursor-pointer ${
              showTestPoints
                ? 'border-amber-500 bg-amber-500 text-slate-950'
                : 'border-[var(--line)] bg-[var(--bg-surface)] text-[var(--ink-2)]'
            }`}
          >
            {tr(lang, 'Points TP', 'نقاط القياس', 'TP Pads')}
          </button>

          <div className="inline-flex items-center border border-[var(--line)] bg-[var(--bg-surface)]" dir="ltr">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.85, +(z - 0.15).toFixed(2)))}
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
            title={tr(lang, 'Télécharger le plan 2D en SVG', 'تنزيل المخطّط بصيغة SVG', 'Download 2D SVG')}
          >
            <Download className="w-3.5 h-3.5" />
            <span>SVG</span>
          </button>

          <button
            type="button"
            onClick={() => setFullscreen((f) => !f)}
            className="p-1 border border-[var(--line)] bg-[var(--bg-surface)] text-[var(--ink)] hover:border-[#0078BF] cursor-pointer"
            title={fullscreen ? tr(lang, 'Réduire', 'تصغير', 'Exit fullscreen') : tr(lang, 'Plein écran', 'ملء الشاشة', 'Fullscreen')}
          >
            {fullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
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
                <path d="M 100 0 L 0 0 0 100" fill="none" stroke={pal.gridMajor} strokeWidth="1.05" />
              </pattern>
              <pattern id={`${uid}-hatch-warn`} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <rect width="8" height="8" fill={pal.isoBg} />
                <line x1="0" y1="0" x2="0" y2="8" stroke="#f59e0b" strokeWidth="2.4" opacity="0.6" />
              </pattern>
              <pattern id={`${uid}-hatch-danger`} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <rect width="8" height="8" fill={pal.isoBg} />
                <line x1="0" y1="0" x2="0" y2="8" stroke="#ef4444" strokeWidth="2.8" opacity="0.72" />
              </pattern>
            </defs>

            {/* Fond quadrillé EDA */}
            <rect width="1000" height="600" fill={pal.bg} />
            <rect x="20" y="20" width="960" height="560" fill={`url(#${uid}-gmaj)`} />

            {/* Cadre & repères alphanumériques (1–8 / A–F) */}
            <rect x="14" y="14" width="972" height="572" fill="none" stroke={pal.frame} strokeWidth="1.8" />
            <rect x="20" y="20" width="960" height="560" fill="none" stroke={pal.frame} strokeWidth="0.8" opacity="0.75" />
            {Array.from({ length: 8 }).map((_, i) => {
              const cx = 80 + i * 120;
              return (
                <g key={`c-${i}`} opacity="0.78">
                  <text x={cx} y={11.5} textAnchor="middle" fontSize="8.5" fontWeight={800} fill={pal.frameText} fontFamily="ui-monospace, monospace">{i + 1}</text>
                  <text x={cx} y={596} textAnchor="middle" fontSize="8.5" fontWeight={800} fill={pal.frameText} fontFamily="ui-monospace, monospace">{i + 1}</text>
                </g>
              );
            })}
            {['A', 'B', 'C', 'D', 'E'].map((ltr, i) => {
              const ry = 76 + i * 112;
              return (
                <g key={`r-${ltr}`} opacity="0.78">
                  <text x={9} y={ry + 3} textAnchor="middle" fontSize="8.5" fontWeight={800} fill={pal.frameText} fontFamily="ui-monospace, monospace">{ltr}</text>
                  <text x={991} y={ry + 3} textAnchor="middle" fontSize="8.5" fontWeight={800} fill={pal.frameText} fontFamily="ui-monospace, monospace">{ltr}</text>
                </g>
              );
            })}

            {/* Zones fonctionnelles */}
            {spec.zones.map((z) => {
              const isSelected = focusZone === z.id;
              const isDim = focusZone !== null && !isSelected;
              const borderCol = z.state === 'fault' ? '#f43f5e' : z.color;
              const badgeColor =
                z.state === 'fault'
                  ? '#ef4444'
                  : z.state === 'on'
                  ? '#22c55e'
                  : z.state === 'live'
                  ? '#f59e0b'
                  : z.state === 'safe'
                  ? '#38bdf8'
                  : '#64748b';

              return (
                <g
                  key={z.id}
                  opacity={isDim ? 0.34 : 1}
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
                    rx={4}
                    fill={pal.zoneBg}
                    stroke={borderCol}
                    strokeWidth={isSelected ? 3 : z.state === 'fault' ? 2.4 : 1.5}
                    strokeDasharray={z.state === 'off' ? '6 3' : undefined}
                  />
                  {/* En-tête de zone */}
                  <rect
                    x={z.x + 1}
                    y={z.y + 1}
                    width={z.w - 2}
                    height={22}
                    rx={3}
                    fill={pal.zoneHeaderBg}
                  />
                  <line x1={z.x} y1={z.y + 23} x2={z.x + z.w} y2={z.y + 23} stroke={borderCol} strokeWidth="0.9" opacity="0.7" />
                  <rect x={z.x + 6} y={z.y + 6.5} width={8} height={9} fill={borderCol} rx={1} />
                  <text
                    x={z.x + 19}
                    y={z.y + 14.5}
                    fontSize="9.8"
                    fontWeight={900}
                    fill={pal.refText}
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    letterSpacing="0.04em"
                  >
                    {z.title}
                  </text>
                  {z.subtitle && (
                    <text
                      x={z.x + 8}
                      y={z.y + z.h - 6}
                      fontSize="8"
                      fontWeight={700}
                      fill={pal.valText}
                      opacity="0.88"
                      fontFamily="ui-monospace, monospace"
                    >
                      {z.subtitle}
                    </text>
                  )}
                  {/* Pastille d'état en haut à droite */}
                  <g transform={`translate(${z.x + z.w - 8}, ${z.y + 12})`}>
                    <rect x={-48} y={-7.5} width={48} height={15} rx={2} fill={badgeColor} opacity={z.state === 'off' ? 0.25 : 0.22} stroke={badgeColor} strokeWidth="0.9" />
                    <text x={-24} y={3} textAnchor="middle" fontSize="7.4" fontWeight={900} fill={theme === 'paper' && z.state !== 'fault' ? '#0f172a' : badgeColor} fontFamily="ui-monospace, monospace">
                      {z.badge ?? stateLabel(z.state)}
                    </text>
                  </g>

                  {/* Symboles électroniques de la zone */}
                  {z.parts.map((pt) => (
                    <React.Fragment key={pt.id}>
                      {renderSymbol(pt, pal, z.color)}
                    </React.Fragment>
                  ))}
                </g>
              );
            })}

            {/* Barrières d'isolement galvanique */}
            {spec.isolations.map((iso, i) => {
              const horiz = Math.abs(iso.y1 - iso.y2) < 4;
              const mx = (iso.x1 + iso.x2) / 2;
              const my = (iso.y1 + iso.y2) / 2;
              const col = iso.danger ? '#ef4444' : '#f59e0b';
              const pat = iso.danger ? `url(#${uid}-hatch-danger)` : `url(#${uid}-hatch-warn)`;
              return (
                <g key={`iso-${i}`} pointerEvents="none">
                  {horiz ? (
                    <rect x={iso.x1} y={iso.y1 - 4.5} width={iso.x2 - iso.x1} height={9} fill={pat} stroke={col} strokeWidth="1" strokeDasharray="5 3" />
                  ) : (
                    <rect x={iso.x1 - 4.5} y={iso.y1} width={9} height={iso.y2 - iso.y1} fill={pat} stroke={col} strokeWidth="1" strokeDasharray="5 3" />
                  )}
                  <rect x={mx - 58} y={my - 8} width={116} height={16} rx={2.5} fill={pal.bg} stroke={col} strokeWidth="1.2" />
                  <text x={mx} y={my + 3} textAnchor="middle" fontSize="8" fontWeight={900} fill={col} fontFamily="ui-monospace, monospace">
                    ⚡ {iso.label}
                  </text>
                </g>
              );
            })}

            {/* Bus et pistes orthogonales animées */}
            {showTraces &&
              spec.traces.map((trc) => {
                const d = buildPathD(trc.points);
                const col = trc.fault ? '#f43f5e' : pal.traceColor[trc.kind];
                const sw = trc.width ?? (trc.kind === 'ac' || trc.kind === 'hv-dc' ? 2.6 : trc.kind === 'gnd' ? 1.8 : 2.1);
                const startPt = trc.points[0];
                const endPt = trc.points[trc.points.length - 1];
                const mid = trc.labelPos ?? trc.points[Math.floor(trc.points.length / 2)];
                return (
                  <g key={trc.id} pointerEvents="none" opacity={focusZone ? 0.55 : 0.96}>
                    <path d={d} fill="none" stroke={pal.bg} strokeWidth={sw + 2.4} strokeLinejoin="round" strokeLinecap="round" opacity="0.65" />
                    <path d={d} fill="none" stroke={col} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round" opacity={trc.active || trc.fault ? 0.9 : 0.38} strokeDasharray={trc.kind === 'sensor' ? '4 4' : undefined} />
                    {trc.active && !trc.fault && (
                      <path
                        d={d}
                        fill="none"
                        stroke={theme === 'paper' ? '#ffffff' : '#f8fafc'}
                        strokeWidth={Math.max(1.2, sw * 0.52)}
                        strokeLinejoin="round"
                        strokeLinecap="round"
                        strokeDasharray="6 14"
                        opacity="0.92"
                      >
                        <animate
                          attributeName="stroke-dashoffset"
                          from={trc.reverse ? '0' : '40'}
                          to={trc.reverse ? '40' : '0'}
                          dur={trc.kind === 'pwm' ? '0.6s' : trc.kind === 'ac' || trc.kind === 'hv-dc' ? '0.95s' : '1.4s'}
                          repeatCount="indefinite"
                        />
                      </path>
                    )}
                    {trc.fault && (
                      <g transform={`translate(${mid[0]}, ${mid[1]})`}>
                        <circle r={7} fill="#f43f5e" stroke="#fff" strokeWidth="1.2" />
                        <path d="M-3,-3 L3,3 M3,-3 L-3,3" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
                      </g>
                    )}
                    {trc.dots?.includes('start') && <circle cx={startPt[0]} cy={startPt[1]} r={3.2} fill={col} stroke={pal.bg} strokeWidth="1" />}
                    {trc.dots?.includes('end') && <circle cx={endPt[0]} cy={endPt[1]} r={3.2} fill={col} stroke={pal.bg} strokeWidth="1" />}
                    {trc.label && (
                      <g transform={`translate(${mid[0]}, ${mid[1] - 11})`}>
                        <rect x={-trc.label.length * 3.1 - 4} y={-7} width={trc.label.length * 6.2 + 8} height={13} rx={2} fill={pal.bg} stroke={col} strokeWidth="0.9" opacity="0.95" />
                        <text x={0} y={2.5} textAnchor="middle" fontSize="7.4" fontWeight={800} fill={col} fontFamily="ui-monospace, monospace">
                          {trc.label}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}

            {/* Points de test multimètre (TP) interactifs */}
            {showTestPoints &&
              spec.testPoints.map((tp) => {
                const isSel = activeTp?.id === tp.id;
                const col = tp.kind === 'fault' ? '#f43f5e' : pal.traceColor[tp.kind];
                return (
                  <g
                    key={tp.id}
                    transform={`translate(${tp.x}, ${tp.y})`}
                    className="cursor-pointer"
                    onClick={() => setActiveTpId(tp.id)}
                    onMouseEnter={() => setActiveTpId(tp.id)}
                  >
                    {isSel && <circle r={12.5} fill={col} opacity="0.28" />}
                    <circle r={8.5} fill={pal.bg} stroke="#f59e0b" strokeWidth={isSel ? 2.4 : 1.7} />
                    <circle r={3.4} fill={tp.kind === 'fault' ? '#f43f5e' : '#fbbf24'} />
                    <rect x={-16} y={-22} width={32} height={11} rx={2} fill={isSel ? '#f59e0b' : pal.titleBg} stroke="#f59e0b" strokeWidth="0.8" />
                    <text x={0} y={-13.8} textAnchor="middle" fontSize="7.2" fontWeight={900} fill={isSel ? '#0f172a' : '#fbbf24'} fontFamily="ui-monospace, monospace">
                      {tp.ref}
                    </text>
                  </g>
                );
              })}

            {/* Cartouche technique normalisé (en bas à droite) */}
            <g transform="translate(650, 520)">
              <rect width="322" height="54" fill={pal.titleBg} stroke={pal.titleBorder} strokeWidth="1.4" />
              <line x1="0" y1="22" x2="322" y2="22" stroke={pal.titleBorder} strokeWidth="0.8" />
              <line x1="210" y1="22" x2="210" y2="54" stroke={pal.titleBorder} strokeWidth="0.8" />
              <text x="8" y="14.5" fontSize="9.8" fontWeight={900} fill={pal.refText} fontFamily="ui-monospace, monospace">
                {spec.boardCode} · {spec.rev}
              </text>
              <text x="314" y="14.5" textAnchor="end" fontSize="9" fontWeight={800} fill={spec.errorCode ? '#f43f5e' : pal.frameText} fontFamily="ui-monospace, monospace">
                {spec.errorCode ? `ERR ${spec.errorCode}` : spec.voltageClass}
              </text>
              <text x="8" y="36" fontSize="8.3" fontWeight={700} fill={pal.valText} fontFamily="ui-monospace, monospace">
                {spec.title[lang].slice(0, 40)}
              </text>
              <text x="8" y="48" fontSize="7.8" fontWeight={700} fill={spec.errorCode ? '#fb7185' : '#4ade80'} fontFamily="ui-monospace, monospace">
                {spec.statusText.slice(0, 42)}
              </text>
              <text x="218" y="35" fontSize="7.4" fontWeight={700} fill={pal.valText} fontFamily="ui-monospace, monospace">
                SCALE: 1:1 · 2D EDA
              </text>
              <text x="218" y="47" fontSize="7.4" fontWeight={800} fill={pal.frameText} fontFamily="ui-monospace, monospace">
                ISO / IEC 60617
              </text>
            </g>

            {/* Légende couleur des pistes (en bas à gauche) */}
            <g transform="translate(28, 536)">
              {(
                [
                  { k: 'ac', t: '230V~ AC' },
                  { k: 'hv-dc', t: 'HV DC' },
                  { k: 'lv-dc', t: '5V/12V' },
                  { k: 'pwm', t: 'PWM/CMD' },
                  { k: 'sensor', t: 'CAPTEURS' },
                  { k: 'gnd', t: 'GND' },
                ] as const
              ).map((it, idx) => (
                <g key={it.k} transform={`translate(${idx * 98}, 0)`}>
                  <rect width="92" height="22" rx="2" fill={pal.titleBg} stroke={pal.titleBorder} strokeWidth="0.6" opacity="0.92" />
                  <line x1="7" y1="11" x2="25" y2="11" stroke={pal.traceColor[it.k]} strokeWidth="2.5" strokeDasharray={it.k === 'sensor' ? '3 3' : undefined} />
                  <text x="30" y="14" fontSize="7.8" fontWeight={800} fill={pal.refText} fontFamily="ui-monospace, monospace">
                    {it.t}
                  </text>
                </g>
              ))}
            </g>
          </svg>
        </div>
      </div>

      {/* Barre multimètre live pour les points de test TP */}
      {activeTp && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-t-2 border-[var(--line)] bg-[var(--bg-muted)] text-[11px]">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-amber-500 text-slate-950 font-mono font-black">
              <Gauge className="w-3.5 h-3.5" />
              {activeTp.ref}
            </span>
            <span className="font-mono font-black text-[var(--ink)] bg-[var(--bg-surface)] border border-[var(--line)] px-2 py-0.5" dir="ltr">
              {activeTp.reading}
            </span>
            <span className="text-[var(--ink-2)] truncate">
              {activeTp.note[lang]}
            </span>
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
