import React, { createContext, useContext, useEffect, useId, useRef, useState } from 'react';
import { Lang, tr } from '../../types';

/**
 * Moteur de rendu « carte électronique » 2,5D partagé par toutes les filières : vernis épargne
 * vert, cuivre, pastilles dorées, sérigraphie, composants en relief ; la tension de chaque piste
 * est codée en couleur et le courant animé par des impulsions.
 */

export type Pt = [number, number];

// ---------------------------------------------------------------- projection (mm → px)
// Les paramètres de vue sont modifiables (pivot / inclinaison) : PcbFrame appelle setPcbView()
// juste avant de construire et de dessiner la carte ; les liaisons `export let` sont vivantes.
export const VIEW = { w: 900, h: 470 };
export const BW = 100; // largeur carte (mm)
export const BH = 64; // profondeur carte (mm)
const S0 = 7;
const YAW0 = -16;
const ELEV0 = 35.45; // sin = 0,58 ; cos = 0,81
export let S = S0; // px par mm
export let K = 0.58; // écrasement vertical (inclinaison de la carte)
export let HZ = 0.81; // composante écran de la hauteur
export let CO = Math.cos((YAW0 * Math.PI) / 180);
export let SI = Math.sin((YAW0 * Math.PI) / 180);
let OX = 50;
let OY = 172;
/** Direction « vers l'observateur » dans le plan de la carte. */
export let DV: Pt = [SI, CO];
/** Facteur de vitesse des animations (0 = pause). */
export let ANIM_SPEED = 1;
const LIGHT: Pt = (() => {
  const l = Math.hypot(-0.75, 0.66);
  return [-0.75 / l, 0.66 / l];
})();

const extent = (co: number, si: number, k: number) => {
  const c: Pt[] = [
    [0, 0],
    [BW, 0],
    [BW, BH],
    [0, BH],
  ];
  const u = c.map(([x, y]) => x * co - y * si);
  const v = c.map(([x, y]) => k * (x * si + y * co));
  return { w: Math.max(...u) - Math.min(...u), h: Math.max(...v) - Math.min(...v) };
};
const E0 = extent(Math.cos((YAW0 * Math.PI) / 180), Math.sin((YAW0 * Math.PI) / 180), 0.58);
const C0: Pt = [OX + S0 * (50 * CO - 32 * SI), OY + S0 * 0.58 * (50 * SI + 32 * CO)];

/**
 * Oriente la vue : `yaw` = pivot autour de la verticale (0 = vue par défaut), `elev` = élévation
 * de l'œil en degrés (35° par défaut), `speed` = vitesse des animations. La carte reste centrée
 * et l'échelle se réduit si la carte tournée ne tient plus dans le cadre.
 */
export function setPcbView(yaw = 0, elev = ELEV0, speed = 1) {
  const th = ((YAW0 + yaw) * Math.PI) / 180;
  CO = Math.cos(th);
  SI = Math.sin(th);
  K = Math.sin((elev * Math.PI) / 180);
  HZ = Math.cos((elev * Math.PI) / 180);
  const e = extent(CO, SI, K);
  S = S0 * Math.min(1, E0.w / e.w, (E0.h + 0.81 * 10) / (e.h + HZ * 10));
  OX = C0[0] - S * ((BW / 2) * CO - (BH / 2) * SI);
  OY = C0[1] - S * K * ((BW / 2) * SI + (BH / 2) * CO);
  DV = [SI, CO];
  ANIM_SPEED = speed;
}
/** Vue 2D de dessus, carte centrée et agrandie au maximum dans le cadre. */
function setPcbTopView(speed = 1) {
  setPcbView(16, 90, speed);
  CO = 1;
  SI = 0;
  DV = [0, 1];
  S = Math.min(S0, (VIEW.w - 60) / BW, (VIEW.h - 40) / BH);
  OX = (VIEW.w - S * BW) / 2;
  OY = (VIEW.h - S * BH) / 2;
}
export const PCB_VIEW_DEFAULT = { yaw: 0, elev: ELEV0, speed: 1 };

export const proj = (x: number, y: number, h = 0): Pt => [OX + S * (x * CO - y * SI), OY + S * K * (x * SI + y * CO) - S * HZ * h];
export const flat = (h = 0) => `matrix(${S * CO} ${S * K * SI} ${-S * SI} ${S * K * CO} ${OX} ${OY - S * HZ * h})`;
export const pts = (a: Pt[]) => a.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
export const rotL = (x: number, y: number, rot: number, lx: number, ly: number): Pt => {
  const r = (rot * Math.PI) / 180;
  return [x + lx * Math.cos(r) - ly * Math.sin(r), y + lx * Math.sin(r) + ly * Math.cos(r)];
};

export const shade = (hex: string, f: number) => {
  const n = parseInt(hex.slice(1), 16);
  const c = (v: number) => Math.max(0, Math.min(255, Math.round(v * f)));
  return `rgb(${c((n >> 16) & 255)},${c((n >> 8) & 255)},${c(n & 255)})`;
};

export function hull(p: Pt[]): Pt[] {
  const a = [...p].sort((u, v) => u[0] - v[0] || u[1] - v[1]);
  const cross = (o: Pt, u: Pt, v: Pt) => (u[0] - o[0]) * (v[1] - o[1]) - (u[1] - o[1]) * (v[0] - o[0]);
  const lo: Pt[] = [];
  for (const q of a) {
    while (lo.length >= 2 && cross(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop();
    lo.push(q);
  }
  const up: Pt[] = [];
  for (let i = a.length - 1; i >= 0; i--) {
    const q = a[i];
    while (up.length >= 2 && cross(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop();
    up.push(q);
  }
  return lo.slice(0, -1).concat(up.slice(0, -1));
}

/** Couleur de tension : bleu (0 V) → violet → orange → rouge (U max). */
export function voltColor(v: number) {
  const stops: [number, number, number][] = [
    [59, 130, 246],
    [168, 85, 247],
    [249, 115, 22],
    [239, 68, 68],
  ];
  const t = Math.max(0, Math.min(1, v)) * (stops.length - 1);
  const i = Math.min(stops.length - 2, Math.floor(t));
  const f = t - i;
  const c = stops[i].map((a, k) => Math.round(a + (stops[i + 1][k] - a) * f));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

// ---------------------------------------------------------------- 3D primitives
export interface BoxSpec {
  x: number;
  y: number;
  w: number;
  l: number;
  h: number;
  rot?: number;
  z?: number;
  side: string;
  top: string;
  opacity?: number;
  detail?: React.ReactNode;
  glow?: { color: string; amount: number };
}

export function Box3D({ b, gid }: { b: BoxSpec; gid: string }) {
  const rot = b.rot ?? 0;
  const z = b.z ?? 0;
  const loc: Pt[] = [
    [-b.w / 2, -b.l / 2],
    [b.w / 2, -b.l / 2],
    [b.w / 2, b.l / 2],
    [-b.w / 2, b.l / 2],
  ];
  const c = loc.map(([lx, ly]) => rotL(b.x, b.y, rot, lx, ly));
  const faces: React.ReactNode[] = [];
  for (let i = 0; i < 4; i++) {
    const a = c[i];
    const d = c[(i + 1) % 4];
    const mx = (a[0] + d[0]) / 2 - b.x;
    const my = (a[1] + d[1]) / 2 - b.y;
    let nx = d[1] - a[1];
    let ny = -(d[0] - a[0]);
    if (nx * mx + ny * my < 0) {
      nx = -nx;
      ny = -ny;
    }
    const nl = Math.hypot(nx, ny) || 1;
    nx /= nl;
    ny /= nl;
    if (nx * DV[0] + ny * DV[1] <= 0.001) continue;
    const lit = nx * LIGHT[0] + ny * LIGHT[1];
    const lum = lit > 0.15 ? 0.96 : lit > -0.25 ? 0.8 : 0.66;
    faces.push(<polygon key={i} points={pts([proj(a[0], a[1], z), proj(d[0], d[1], z), proj(d[0], d[1], z + b.h), proj(a[0], a[1], z + b.h)])} fill={shade(b.side, lum)} className="pcb-ink" />);
  }
  const top = c.map(([x, y]) => proj(x, y, z + b.h));
  return (
    <g opacity={b.opacity ?? 1}>
      {faces}
      <polygon points={pts(top)} fill={b.top} className="pcb-ink" />
      {b.detail && <g transform={`${flat(z + b.h)} translate(${b.x} ${b.y}) rotate(${rot})`}>{b.detail}</g>}
      {b.glow && b.glow.amount > 0.02 && <polygon points={pts(top)} fill={b.glow.color} opacity={Math.min(0.85, b.glow.amount)} filter={`url(#${gid}-glowS)`} />}
    </g>
  );
}

export interface CylSpec {
  x: number;
  y: number;
  r: number;
  h: number;
  z?: number;
  sideFill: string;
  topFill: string;
  stripe?: string;
  detail?: React.ReactNode;
  glow?: { color: string; amount: number };
}

export function Cyl3D({ c, gid }: { c: CylSpec; gid: string }) {
  const z = c.z ?? 0;
  const N = 44;
  const bot: Pt[] = [];
  const top: Pt[] = [];
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    bot.push(proj(c.x + c.r * Math.cos(a), c.y + c.r * Math.sin(a), z));
    top.push(proj(c.x + c.r * Math.cos(a), c.y + c.r * Math.sin(a), z + c.h));
  }
  let stripe: React.ReactNode = null;
  if (c.stripe) {
    const a0 = Math.atan2(DV[1], DV[0]) - 0.95;
    const band: Pt[] = [];
    const M = 10;
    for (let i = 0; i <= M; i++) {
      const a = a0 - 0.32 + (0.64 * i) / M;
      band.push(proj(c.x + c.r * Math.cos(a), c.y + c.r * Math.sin(a), z + 0.4));
    }
    for (let i = M; i >= 0; i--) {
      const a = a0 - 0.32 + (0.64 * i) / M;
      band.push(proj(c.x + c.r * Math.cos(a), c.y + c.r * Math.sin(a), z + c.h - 0.3));
    }
    stripe = <polygon points={pts(band)} fill={c.stripe} opacity={0.92} />;
  }
  return (
    <g>
      <polygon points={pts(hull([...bot, ...top]))} fill={c.sideFill} className="pcb-ink" />
      {stripe}
      <polygon points={pts(top)} fill={c.topFill} className="pcb-ink" />
      {c.detail && <g transform={`${flat(z + c.h)} translate(${c.x} ${c.y})`}>{c.detail}</g>}
      {c.glow && c.glow.amount > 0.02 && <polygon points={pts(top)} fill={c.glow.color} opacity={Math.min(0.8, c.glow.amount)} filter={`url(#${gid}-glowS)`} />}
    </g>
  );
}

// ---------------------------------------------------------------- scene builder
export interface Net {
  paths: Pt[][];
  v: number;
  ac?: boolean;
  flow?: number;
  rev?: boolean;
  w?: number;
  bottom?: Pt[][];
}

export interface Callout {
  at: [number, number, number];
  text: string;
  color: string;
  dx: number;
  dy: number;
}

export type Part = { d: number; el: React.ReactNode };

/** Bornier d'alimentation : polarité de chaque broche et nature de la tension. */
export interface SourceMark {
  at: [number, number, number];
  pins: { at: [number, number, number]; txt: string }[];
  kind: 'dc' | 'ac' | 'mix';
  label: string;
  small?: boolean;
  below?: boolean;
}

/** Texte de sérigraphie (repère, valeur…) ; sa position finale est choisie par placeSilk(). */
export interface SilkText {
  x: number;
  y: number;
  t: string;
  size: number;
  anchor: 'start' | 'middle' | 'end';
  color: string;
  /** Repère collé à une broche (nom de broche) : jamais déplacé. */
  fixed?: boolean;
}

type Rect = [number, number, number, number]; // x0, y0, x1, y1 (mm)
const hit = (a: Rect, b: Rect) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
const textRect = (x: number, y: number, t: SilkText): Rect => {
  const w = 0.7 * t.size * [...t.t].length;
  const x0 = t.anchor === 'start' ? x : t.anchor === 'end' ? x - w : x - w / 2;
  return [x0 - 0.3, y - 0.85 * t.size, x0 + w + 0.3, y + 0.2 * t.size];
};

/** Emprises (mm) des boîtiers : rectangles englobants des Box3D / Cyl3D de chaque pièce. */
function partFootprints(parts: Part[]): Rect[] {
  const out: Rect[] = [];
  const walk = (n: React.ReactNode) => {
    if (Array.isArray(n)) return n.forEach(walk);
    if (!React.isValidElement(n)) return;
    const el = n as React.ReactElement<{ b?: BoxSpec; c?: CylSpec; children?: React.ReactNode }>;
    if (el.type === Box3D && el.props.b) {
      const b = el.props.b;
      const c = [
        [-b.w / 2, -b.l / 2],
        [b.w / 2, -b.l / 2],
        [b.w / 2, b.l / 2],
        [-b.w / 2, b.l / 2],
      ].map(([lx, ly]) => rotL(b.x, b.y, b.rot ?? 0, lx, ly));
      out.push([Math.min(...c.map((q) => q[0])), Math.min(...c.map((q) => q[1])), Math.max(...c.map((q) => q[0])), Math.max(...c.map((q) => q[1]))]);
    } else if (el.type === Cyl3D && el.props.c) {
      const c = el.props.c;
      out.push([c.x - c.r, c.y - c.r, c.x + c.r, c.y + c.r]);
    } else walk(el.props.children);
  };
  parts.forEach((p) => walk(p.el));
  return out;
}

/**
 * Place la sérigraphie sans chevauchement : un texte posé sur un boîtier ou sur un autre texte
 * est déplacé vers la place libre la plus proche (11 mm au plus). Les signes d'un caractère
 * (+, ▸…) restent où ils sont : ils marquent la pièce qu'ils touchent.
 */
export function placeSilk(texts: SilkText[], parts: Part[], fixed: Rect[]): SilkText[] {
  const obst = [...partFootprints(parts), ...fixed];
  const done: Rect[] = [];
  const res = texts.map((t) => ({ ...t }));
  const pinned = (t: SilkText) => t.fixed || [...t.t].length <= 1;
  const order = res.map((_, i) => i).sort((a, b) => (pinned(res[a]) ? 0 : 1) - (pinned(res[b]) ? 0 : 1));
  for (const i of order) {
    const t = res[i];
    const r0 = textRect(t.x, t.y, t);
    if (pinned(t)) {
      done.push(r0);
      continue;
    }
    const inside = (r: Rect) => r[0] >= 0.4 && r[1] >= 0.4 && r[2] <= BW - 0.4 && r[3] <= BH - 0.4;
    const keepIn = inside(r0);
    const free = (r: Rect) => (!keepIn || inside(r)) && !obst.some((o) => hit(o, r)) && !done.some((o) => hit(o, r));
    let best: Rect = r0;
    if (!free(r0)) {
      search: for (let rad = 0.5; rad <= 11; rad += 0.5) {
        const n = Math.max(8, Math.round(rad * 5));
        for (let k = 0; k < n; k++) {
          const a = (k / n) * Math.PI * 2 - Math.PI / 2;
          const dx = rad * Math.cos(a);
          const dy = rad * Math.sin(a);
          const r = textRect(t.x + dx, t.y + dy, t);
          if (free(r)) {
            t.x += dx;
            t.y += dy;
            best = r;
            break search;
          }
        }
      }
    }
    done.push(best);
  }
  return res;
}

export class Pcb {
  nets: Net[] = [];
  pads: React.ReactNode[] = [];
  underlay: React.ReactNode[] = [];
  silk: React.ReactNode[] = [];
  zoneTags: {
    x: number;
    y: number;
    w: number;
    h: number;
    label: string;
    sub?: string;
    color: string;
    active: boolean;
    dim: boolean;
    pos: 'top' | 'bottom';
  }[] = [];
  texts: SilkText[] = [];
  /** Zones (mm) que la sérigraphie doit éviter en plus des boîtiers (marquages projetés…). */
  keepout: Rect[] = [];
  vias: Pt[] = [];
  parts: Part[] = [];
  callouts: Callout[] = [];
  sources: SourceMark[] = [];
  glows: React.ReactNode[] = [];
  private k = 0;
  constructor(public gid: string) {}
  key() {
    return `p${this.k++}`;
  }
  addPart(x: number, y: number, el: React.ReactNode) {
    this.parts.push({ d: proj(x, y, 0)[1], el: <g key={this.key()} data-part="">{el}</g> });
  }
  net(n: Net) {
    this.nets.push(n);
  }
  co(x: number, y: number, h: number, text: string, color: string, dx: number, dy: number) {
    this.callouts.push({ at: [x, y, h], text, color, dx, dy });
  }
  padRect(x: number, y: number, w: number, l: number, rot = 0) {
    this.pads.push(<rect key={this.key()} x={-w / 2} y={-l / 2} width={w} height={l} rx={0.25} fill={`url(#${this.gid}-gold)`} stroke="#0f2d46" strokeWidth={0.14} transform={`translate(${x} ${y}) rotate(${rot})`} />);
  }
  padTht(x: number, y: number, r = 1.1) {
    this.pads.push(
      <g key={this.key()}>
        <circle cx={x} cy={y} r={r} fill={`url(#${this.gid}-gold)`} stroke="#0f2d46" strokeWidth={0.16} />
        <circle cx={x} cy={y} r={r * 0.45} fill="#0f2d46" />
      </g>
    );
  }
  text(x: number, y: number, t: string, size = 2.2, anchor: 'start' | 'middle' | 'end' = 'middle', color = '#f8fafc') {
    this.texts.push({ x, y, t, size, anchor, color });
  }
  outline(x: number, y: number, w: number, l: number, rot = 0, round = false) {
    this.silk.push(
      round ? (
        <circle key={this.key()} cx={x} cy={y} r={w / 2} fill="none" stroke="#f8fafc" strokeWidth={0.25} opacity={0.85} />
      ) : (
        <rect key={this.key()} x={-w / 2} y={-l / 2} width={w} height={l} fill="none" stroke="#f8fafc" strokeWidth={0.25} opacity={0.85} transform={`translate(${x} ${y}) rotate(${rot})`} />
      )
    );
  }
  /** Encadré sérigraphié délimitant une zone fonctionnelle (moteur, porte, vanne, HT, capteurs…). */
  zone(
    x: number,
    y: number,
    w: number,
    h: number,
    label: string,
    color = '#f8fafc',
    opts: { active?: boolean; dim?: boolean; dashed?: boolean; pos?: 'top' | 'bottom'; sub?: string } = {}
  ) {
    const active = !!opts.active;
    const dim = !!opts.dim;
    const dashed = opts.dashed ?? !active;
    const pos = opts.pos ?? 'top';
    const op = dim ? 0.34 : 1;
    const tLen = Math.min(2.4, w / 4, h / 4);
    this.underlay.push(
      <g key={this.key()} opacity={op} pointerEvents="none">
        <rect
          x={x}
          y={y}
          width={w}
          height={h}
          rx={1.0}
          fill={color}
          fillOpacity={active ? 0.25 : 0.08}
          stroke={color}
          strokeWidth={active ? 0.72 : 0.4}
          strokeDasharray={dashed ? '1.5 1.0' : undefined}
        />
        {/* Équerres CAO aux quatre coins de la zone */}
        <path
          d={`M${x},${y + tLen} L${x},${y} L${x + tLen},${y} M${x + w - tLen},${y} L${x + w},${y} L${x + w},${y + tLen} M${x},${y + h - tLen} L${x},${y + h} L${x + tLen},${y + h} M${x + w - tLen},${y + h} L${x + w},${y + h} L${x + w},${y + h - tLen}`}
          fill="none"
          stroke={color}
          strokeWidth={active ? 0.8 : 0.55}
          strokeLinecap="square"
        />
        {active && (
          <rect
            x={x - 0.5}
            y={y - 0.5}
            width={w + 1.0}
            height={h + 1.0}
            rx={1.3}
            fill="none"
            stroke={color}
            strokeWidth={0.3}
            opacity={0.8}
          />
        )}
        {/* Sous-étiquette sérigraphiée gravée directement sur le vernis */}
        {opts.sub && (
          <text
            x={x + w - 0.9}
            y={pos === 'bottom' ? y + 1.9 : y + h - 0.75}
            fontSize={1.08}
            fontWeight={700}
            textAnchor="end"
            fill={color}
            stroke="none"
            opacity={active ? 1 : 0.9}
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            {opts.sub}
          </text>
        )}
      </g>
    );
    this.zoneTags.push({ x, y, w, h, label, sub: opts.sub, color, active, dim, pos });
  }
  /** Fente d'isolement galvanique (barrière primaire 230 V~ / BT 5 V ou HT 4 kV). */
  isolationSlot(x1: number, y1: number, x2: number, y2: number, label?: string, color = '#fbbf24') {
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const horiz = Math.abs(x2 - x1) >= Math.abs(y2 - y1);
    this.underlay.push(
      <g key={this.key()} pointerEvents="none">
        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#0f172a" strokeWidth={0.95} strokeLinecap="round" opacity={0.75} />
        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={0.34} strokeDasharray="1.1 0.85" />
        {label && (
          <g transform={`translate(${mx} ${my}) rotate(${horiz ? 0 : -90})`}>
            <rect x={-label.length * 0.45 - 0.8} y={-1.05} width={label.length * 0.9 + 1.6} height={2.1} rx={0.4} fill="#0f172a" fillOpacity={0.9} stroke={color} strokeWidth={0.18} />
            <text x={0} y={0.5} fontSize={1.05} fontWeight={800} textAnchor="middle" fill={color} stroke="none" fontFamily="ui-monospace, SFMono-Regular, monospace">
              {label}
            </text>
          </g>
        )}
      </g>
    );
  }

  // ------------------------------------------------------------ parts
  /** Bornier à vis 2 points, pas 5,08 mm. rot = 90 : broche 1 en haut. */
  terminal(ref: string, x: number, y: number, rot: number, label: string, pinTxt: [string, string] = ['+', '−'], kind?: 'dc' | 'ac' | 'mix') {
    const p1 = rotL(x, y, rot, -2.54, 0);
    const p2 = rotL(x, y, rot, 2.54, 0);
    this.padTht(p1[0], p1[1], 1.3);
    this.padTht(p2[0], p2[1], 1.3);
    const screws = (
      <g>
        {[-2.54, 2.54].map((sx) => (
          <g key={sx}>
            <circle cx={sx} cy={-0.6} r={1.55} fill={`url(#${this.gid}-alu)`} stroke="#334155" strokeWidth={0.2} />
            <line x1={sx - 1.1} y1={-0.6} x2={sx + 1.1} y2={-0.6} stroke="#334155" strokeWidth={0.35} />
          </g>
        ))}
        <rect x={-4.6} y={2.1} width={9.2} height={1.2} fill="#1e3a8a" />
      </g>
    );
    this.addPart(x, y, <Box3D gid={this.gid} b={{ x, y, w: 10.2, l: 7.6, h: 9, rot, side: '#2563eb', top: '#3b82f6', detail: screws }} />);
    const lp = rotL(x, y, rot, 0, -5.4);
    this.text(lp[0] + 6.2, lp[1] + 0.8, ref, 2.2, 'start');
    const k = kind ?? (pinTxt.some((t) => t === '~' || t === 'L' || t === 'N') ? 'ac' : 'dc');
    const s1 = rotL(x, y, rot, -2.54, -0.6);
    const s2 = rotL(x, y, rot, 2.54, -0.6);
    this.markSource([x, y, 9], [[s1[0], s1[1], 9, pinTxt[0]], [s2[0], s2[1], 9, pinTxt[1]]], k, label);
    return { p1, p2 };
  }

  /** Repère une source : pastille de polarité sur chaque broche + étiquette DC / AC au-dessus. */
  markSource(at: [number, number, number], pins: [number, number, number, string][], kind: 'dc' | 'ac' | 'mix', label: string, opts: { small?: boolean; below?: boolean } = {}) {
    let l = label.trim();
    if (/^(DC|AC)$/i.test(l)) l = '';
    if (kind === 'ac') l = l.replace(/\s*~\s*/g, ' ').trim();
    if (kind === 'dc') l = l.replace(/\s*=$/, '');
    this.sources.push({ at, pins: pins.map(([px, py, ph, txt]) => ({ at: [px, py, ph], txt })), kind, label: l, ...opts });
  }

  /** Résistance CMS 2512. */
  res(ref: string, x: number, y: number, rot: number, code: string) {
    const p1 = rotL(x, y, rot, -2.9, 0);
    const p2 = rotL(x, y, rot, 2.9, 0);
    this.padRect(p1[0], p1[1], 1.8, 3.6, rot);
    this.padRect(p2[0], p2[1], 1.8, 3.6, rot);
    const e1 = rotL(x, y, rot, -2.75, 0);
    const e2 = rotL(x, y, rot, 2.75, 0);
    this.addPart(
      x,
      y,
      <>
        <Box3D gid={this.gid} b={{ x, y, w: 4.7, l: 3.2, h: 0.65, rot, side: '#111111', top: '#1c1c1e', detail: <text x={0} y={0.6} fontSize={1.6} textAnchor="middle" fill="#f4f4f5" fontFamily="ui-monospace, monospace">{code}</text> }} />
        <Box3D gid={this.gid} b={{ x: e1[0], y: e1[1], w: 0.9, l: 3.2, h: 0.7, rot, side: '#9ca3af', top: '#e5e7eb' }} />
        <Box3D gid={this.gid} b={{ x: e2[0], y: e2[1], w: 0.9, l: 3.2, h: 0.7, rot, side: '#9ca3af', top: '#e5e7eb' }} />
      </>
    );
    const lp = rotL(x, y, rot, 0, -3.4);
    this.text(lp[0], lp[1], ref);
    return { p1, p2 };
  }

  /** LED CMS 1206 ; intensité 0..1. p1 = anode. */
  led(ref: string, x: number, y: number, rot: number, intensity: number, color = '#fde047') {
    const p1 = rotL(x, y, rot, -1.7, 0);
    const p2 = rotL(x, y, rot, 1.7, 0);
    this.padRect(p1[0], p1[1], 1.4, 1.9, rot);
    this.padRect(p2[0], p2[1], 1.4, 1.9, rot);
    const lens = intensity > 0.05 ? color : '#e7e5e4';
    this.addPart(
      x,
      y,
      <>
        <Box3D gid={this.gid} b={{ x, y, w: 3.2, l: 1.7, h: 0.4, rot, side: '#f5f5f4', top: '#fafaf9' }} />
        <Box3D gid={this.gid} b={{ x, y, w: 2.4, l: 1.5, h: 0.75, z: 0.4, rot, side: shade('#fef3c7', 0.95), top: lens, glow: { color, amount: intensity } }} />
      </>
    );
    if (intensity > 0.05) {
      const [sx, sy] = proj(x, y, 1.2);
      this.glows.push(<circle key={this.key()} cx={sx} cy={sy} r={6 + 18 * intensity} fill={color} opacity={0.25 + 0.55 * intensity} filter={`url(#${this.gid}-glowS)`} />);
    }
    const lp = rotL(x, y, rot, 0, -2.6);
    this.text(lp[0], lp[1], ref);
    const cat = rotL(x, y, rot, 2.9, 0);
    this.text(cat[0], cat[1] + 0.8, '▸', 1.8);
    return { p1, p2 };
  }

  /** Diode SMA (M7) ; p1 = anode, p2 = cathode (bande). */
  diode(ref: string, x: number, y: number, rot: number, opts: { label?: string; glow?: { color: string; amount: number }; body?: string; size?: number } = {}) {
    const k = opts.size ?? 1;
    const p1 = rotL(x, y, rot, -2.4 * k, 0);
    const p2 = rotL(x, y, rot, 2.4 * k, 0);
    this.padRect(p1[0], p1[1], 1.7 * k, 1.9 * k, rot);
    this.padRect(p2[0], p2[1], 1.7 * k, 1.9 * k, rot);
    this.addPart(
      x,
      y,
      <Box3D
        gid={this.gid}
        b={{
          x,
          y,
          w: 4.3 * k,
          l: 2.7 * k,
          h: 2.1 * k,
          rot,
          side: shade(opts.body ?? '#27272a', 0.6),
          top: opts.body ?? '#27272a',
          glow: opts.glow,
          detail: (
            <g transform={`scale(${k})`}>
              <rect x={1.15} y={-1.35} width={0.65} height={2.7} fill="#a1a1aa" />
              <text x={-0.5} y={0.55} fontSize={1.3} textAnchor="middle" fill="#d4d4d8" fontFamily="ui-monospace, monospace">
                {opts.label ?? 'M7'}
              </text>
            </g>
          ),
        }}
      />
    );
    const lp = rotL(x, y, rot, 0, -2.7 * k);
    this.text(lp[0], lp[1], ref);
    return { p1, p2 };
  }

  /** Circuit intégré SOIC-8. Broches renvoyées par numéro (1..8). */
  soic8(ref: string, x: number, y: number, label: string) {
    const pins: Record<number, Pt> = {};
    const xs = [-1.905, -0.635, 0.635, 1.905];
    const leads: React.ReactNode[] = [];
    xs.forEach((px, i) => {
      pins[i + 1] = [x + px, y + 3.0];
      pins[8 - i] = [x + px, y - 3.0];
      this.padRect(x + px, y + 3.0, 0.6, 1.6);
      this.padRect(x + px, y - 3.0, 0.6, 1.6);
      leads.push(<Box3D key={`b${i}`} gid={this.gid} b={{ x: x + px, y: y + 2.4, w: 0.42, l: 1.3, h: 0.3, side: '#9ca3af', top: '#d1d5db' }} />);
      leads.push(<Box3D key={`t${i}`} gid={this.gid} b={{ x: x + px, y: y - 2.4, w: 0.42, l: 1.3, h: 0.3, side: '#9ca3af', top: '#d1d5db' }} />);
    });
    this.addPart(
      x,
      y,
      <>
        {leads}
        <Box3D
          gid={this.gid}
          b={{
            x,
            y,
            w: 4.9,
            l: 3.9,
            h: 1.5,
            side: '#111111',
            top: '#1f1f23',
            detail: (
              <g>
                <circle cx={-1.8} cy={1.2} r={0.3} fill="#52525b" />
                <text x={0} y={0.5} fontSize={1.25} textAnchor="middle" fill="#e4e4e7" fontFamily="ui-monospace, monospace">
                  {label}
                </text>
              </g>
            ),
          }}
        />
      </>
    );
    this.text(x - 4.4, y + 0.8, ref, 2.2, 'end');
    return pins;
  }

  /** Boîtier DIP-6 traversant (optocoupleur, optotriac) : broches 1–3 en bas (1 à gauche), 4–6 en haut (6 à gauche). */
  dip6(ref: string, x: number, y: number, label: string, glow?: { color: string; amount: number }) {
    const pins: Record<number, Pt> = {};
    const xs = [-2.54, 0, 2.54];
    xs.forEach((px, i) => {
      pins[i + 1] = [x + px, y + 3.81];
      pins[6 - i] = [x + px, y - 3.81];
      this.padTht(x + px, y + 3.81, 0.85);
      this.padTht(x + px, y - 3.81, 0.85);
    });
    this.addPart(
      x,
      y,
      <Box3D
        gid={this.gid}
        b={{
          x,
          y,
          w: 8.6,
          l: 6.4,
          h: 3.3,
          z: 0.5,
          side: '#18181b',
          top: '#27272a',
          glow,
          detail: (
            <g>
              <circle cx={-3.4} cy={2.2} r={0.45} fill="#52525b" />
              <text x={0} y={0.6} fontSize={1.5} textAnchor="middle" fill="#e4e4e7" fontFamily="ui-monospace, monospace">
                {label}
              </text>
            </g>
          ),
        }}
      />
    );
    this.text(x - 5.2, y + 0.8, ref, 2.2, 'end');
    return pins;
  }

  /** Boîtier DIP-4 (optocoupleur PC817) posé à cheval sur une barrière verticale :
   *  1-2 (LED) à droite, 3-4 (phototransistor : 3 = émetteur, 4 = collecteur) à gauche. */
  dip4(ref: string, x: number, y: number, label: string, glow?: { color: string; amount: number }) {
    const pins: Record<number, Pt> = {
      1: [x + 3.81, y - 1.27],
      2: [x + 3.81, y + 1.27],
      3: [x - 3.81, y + 1.27],
      4: [x - 3.81, y - 1.27],
    };
    Object.values(pins).forEach((q) => this.padTht(q[0], q[1], 0.85));
    this.addPart(
      x,
      y,
      <Box3D
        gid={this.gid}
        b={{
          x,
          y,
          w: 6.4,
          l: 4.6,
          h: 3.3,
          z: 0.5,
          side: '#18181b',
          top: '#27272a',
          glow,
          detail: (
            <g>
              <circle cx={2.2} cy={-1.4} r={0.4} fill="#52525b" />
              <text x={0} y={0.5} fontSize={1.3} textAnchor="middle" fill="#e4e4e7" fontFamily="ui-monospace, monospace">
                {label}
              </text>
            </g>
          ),
        }}
      />
    );
    this.text(x, y - 3.6, ref);
    return pins;
  }

  /** Dissipateur à ailettes en aluminium, posé derrière un TO-220 centré en (x, y). */
  heatsink(x: number, y: number, w = 16, fins = 6, heat = 0) {
    const g = heat > 0.03 ? { color: '#f97316', amount: 0.1 + 0.4 * Math.min(1, heat) } : undefined;
    const pitch = w / fins;
    this.addPart(
      x,
      y - 4,
      <>
        <Box3D gid={this.gid} b={{ x, y: y - 3.2, w, l: 2, h: 18, side: '#64748b', top: '#94a3b8', glow: g }} />
        {Array.from({ length: fins }, (_, i) => (
          <Box3D key={i} gid={this.gid} b={{ x: x - w / 2 + pitch * (i + 0.5), y: y - 7.2, w: 0.9, l: 6, h: 18, side: '#94a3b8', top: '#cbd5e1', glow: g }} />
        ))}
      </>
    );
  }

  /** Microcontrôleur QFN (décor du découplage). */
  qfn(ref: string, x: number, y: number, label: string) {
    for (let i = -2; i <= 2; i++) {
      this.padRect(x - 3.7, y + i * 1.1, 1.0, 0.45);
      this.padRect(x + 3.7, y + i * 1.1, 1.0, 0.45);
      this.padRect(x + i * 1.1, y - 3.7, 0.45, 1.0);
      this.padRect(x + i * 1.1, y + 3.7, 0.45, 1.0);
    }
    this.addPart(
      x,
      y,
      <Box3D
        gid={this.gid}
        b={{
          x,
          y,
          w: 7,
          l: 7,
          h: 0.9,
          side: '#111111',
          top: '#1f1f23',
          detail: (
            <g>
              <circle cx={-2.6} cy={-2.6} r={0.4} fill="#52525b" />
              <text x={0} y={0.5} fontSize={1.5} textAnchor="middle" fill="#e4e4e7" fontFamily="ui-monospace, monospace">
                {label}
              </text>
            </g>
          ),
        }}
      />
    );
    this.text(x, y - 5.2, ref);
    return { vdd: [x - 3.7, y - 2.2] as Pt, gnd: [x - 3.7, y + 2.2] as Pt };
  }

  /** Bouton-poussoir 6×6. */
  button(ref: string, x: number, y: number) {
    const p1: Pt = [x - 3.25, y];
    const p2: Pt = [x + 3.25, y];
    this.padTht(p1[0], p1[1], 1.0);
    this.padTht(p2[0], p2[1], 1.0);
    this.addPart(
      x,
      y,
      <>
        <Box3D gid={this.gid} b={{ x, y, w: 6, l: 6, h: 3.4, side: '#3f3f46', top: '#52525b' }} />
        <Cyl3D gid={this.gid} c={{ x, y, r: 1.75, h: 1.4, z: 3.4, sideFill: '#0a0a0a', topFill: '#27272a' }} />
      </>
    );
    this.text(x, y - 4.2, ref);
    return { p1, p2 };
  }

  /** Cavalier JP1 : fermé (shunt noir) ou ouvert. */
  jumper(ref: string, x: number, y: number, closed: boolean) {
    const p1: Pt = [x - 1.27, y];
    const p2: Pt = [x + 1.27, y];
    this.padTht(p1[0], p1[1], 0.9);
    this.padTht(p2[0], p2[1], 0.9);
    this.addPart(
      x,
      y,
      closed ? (
        <Box3D gid={this.gid} b={{ x, y, w: 5, l: 2.5, h: 6, side: '#18181b', top: '#27272a' }} />
      ) : (
        <>
          <Box3D gid={this.gid} b={{ x: p1[0], y, w: 0.6, l: 0.6, h: 6, side: '#a16207', top: '#facc15' }} />
          <Box3D gid={this.gid} b={{ x: p2[0], y, w: 0.6, l: 0.6, h: 6, side: '#a16207', top: '#facc15' }} />
        </>
      )
    );
    this.text(x, y - 2.6, ref);
    return { p1, p2 };
  }

  /**
   * Condensateur dont le boîtier suit la valeur : électrolytique radial (≥ 1 µF), film
   * (tension élevée) ou céramique MLCC. p1 = + ; rot = 90 : p1 en haut.
   */
  cap(ref: string, x: number, y: number, rot: number, cF: number, u: number, opts: { charge?: number; heat?: number; alarm?: boolean; x2?: boolean } = {}) {
    const q = Math.min(1, Math.abs(opts.charge ?? 0));
    const alarm = opts.alarm ? { color: '#ef4444', amount: 0.75 } : undefined;
    const heat = opts.heat && opts.heat > 0.02 ? { color: '#f97316', amount: 0.15 + 0.6 * opts.heat } : undefined;
    const chargeGlow = q > 0.02 ? { color: '#f472b6', amount: 0.1 + 0.25 * q } : undefined;
    const glow = alarm ?? heat ?? chargeGlow;
    const cuF = cF * 1e6;
    if (cF >= 1e-6 && !opts.x2) {
      const r = Math.min(9.5, Math.max(2.5, 2.5 + 1.4 * Math.log10(Math.max(1, cuF))) + (u > 100 ? 2 : 0));
      const h = Math.min(22, Math.max(6, 2 * r + 3));
      const pitch = r >= 6 ? 5 : r >= 4 ? 3.5 : 2.5;
      const p1 = rotL(x, y, rot, -pitch / 2, 0);
      const p2 = rotL(x, y, rot, pitch / 2, 0);
      this.padTht(p1[0], p1[1], 1.1);
      this.padTht(p2[0], p2[1], 1.1);
      const superCap = cF >= 0.5;
      const vent = (
        <g stroke="#64748b" strokeWidth={0.22}>
          <line x1={-r * 0.6} y1={0} x2={r * 0.6} y2={0} />
          <line x1={0} y1={-r * 0.6} x2={0} y2={r * 0.6} />
          <circle cx={0} cy={0} r={r * 0.92} fill="none" stroke="#cbd5e1" strokeWidth={0.3} />
        </g>
      );
      this.addPart(
        x,
        y,
        <Cyl3D
          gid={this.gid}
          c={{
            x,
            y,
            r,
            h,
            sideFill: `url(#${this.gid}-${superCap ? 'sleeveBlack' : 'sleeveBlue'})`,
            topFill: `url(#${this.gid}-alu)`,
            stripe: '#cbd5e1',
            detail: vent,
            glow,
          }}
        />
      );
      this.outline(x, y, 2 * r + 1, 0, 0, true);
      const plus = rotL(x, y, rot, -r - 1.6, 0);
      this.text(plus[0], plus[1] + 0.8, '+', 2.6, 'middle', '#fca5a5');
      this.text(x + r + 1.2, y - r + 1.5, ref, 2.2, 'start');
      return { p1, p2, h, r };
    }
    if (u > 60 || opts.x2) {
      const p1 = rotL(x, y, rot, -5, 0);
      const p2 = rotL(x, y, rot, 5, 0);
      this.padTht(p1[0], p1[1], 1.1);
      this.padTht(p2[0], p2[1], 1.1);
      const nf = cuF * 1000;
      const val = nf >= 1000 ? `${(nf / 1000).toPrecision(2)}µF` : `${nf.toPrecision(3)}nF`;
      this.addPart(
        x,
        y,
        <Box3D
          gid={this.gid}
          b={{
            x,
            y,
            w: 13,
            l: 6,
            h: 12,
            rot,
            side: '#ca8a04',
            top: '#facc15',
            glow,
            detail: (
              <g fontFamily="ui-monospace, monospace" fill="#422006" textAnchor="middle">
                <text x={0} y={-0.6} fontSize={1.6} fontWeight={700}>
                  {opts.x2 ? 'X2' : 'MKP'} {val}
                </text>
                <text x={0} y={1.6} fontSize={1.3}>
                  {opts.x2 ? '275V~' : '630V'}
                </text>
              </g>
            ),
          }}
        />
      );
      const lp = rotL(x, y, rot, 0, -4.3);
      this.text(lp[0], lp[1], ref);
      return { p1, p2, h: 12, r: 3 };
    }
    const p1 = rotL(x, y, rot, -1.6, 0);
    const p2 = rotL(x, y, rot, 1.6, 0);
    this.padRect(p1[0], p1[1], 1.3, 2.9, rot);
    this.padRect(p2[0], p2[1], 1.3, 2.9, rot);
    const e1 = rotL(x, y, rot, -1.35, 0);
    const e2 = rotL(x, y, rot, 1.35, 0);
    this.addPart(
      x,
      y,
      <>
        <Box3D gid={this.gid} b={{ x, y, w: 2.3, l: 2.5, h: 1.6, rot, side: '#9c7a55', top: '#c8a27a', glow }} />
        <Box3D gid={this.gid} b={{ x: e1[0], y: e1[1], w: 0.55, l: 2.5, h: 1.65, rot, side: '#9ca3af', top: '#e5e7eb' }} />
        <Box3D gid={this.gid} b={{ x: e2[0], y: e2[1], w: 0.55, l: 2.5, h: 1.65, rot, side: '#9ca3af', top: '#e5e7eb' }} />
      </>
    );
    const lp = rotL(x, y, rot, 0, -2.8);
    this.text(lp[0], lp[1], ref);
    return { p1, p2, h: 1.6, r: 1.6 };
  }

  /** Inductance : CMS blindée (« smd »), tore bobiné (« toroid ») ou bobine à tambour (« drum »). */
  inductor(ref: string, x: number, y: number, rot: number, kind: 'smd' | 'toroid' | 'drum', label: string, opts: { glow?: { color: string; amount: number }; size?: number } = {}) {
    const k = opts.size ?? 1;
    if (kind === 'smd') {
      const p1 = rotL(x, y, rot, -4.2 * k, 0);
      const p2 = rotL(x, y, rot, 4.2 * k, 0);
      this.padRect(p1[0], p1[1], 2.6 * k, 4.2 * k, rot);
      this.padRect(p2[0], p2[1], 2.6 * k, 4.2 * k, rot);
      this.addPart(
        x,
        y,
        <Box3D
          gid={this.gid}
          b={{
            x,
            y,
            w: 10 * k,
            l: 10 * k,
            h: 4.5 * k,
            rot,
            side: '#27272a',
            top: '#3f3f46',
            glow: opts.glow,
            detail: (
              <g fontFamily="ui-monospace, monospace" textAnchor="middle">
                <circle cx={0} cy={0} r={3.6 * k} fill="none" stroke="#52525b" strokeWidth={0.4} />
                <text x={0} y={0.6} fontSize={1.7 * k} fill="#e4e4e7" fontWeight={700}>
                  {label}
                </text>
              </g>
            ),
          }}
        />
      );
      const lp = rotL(x, y, rot, 0, -6.6 * k);
      this.text(lp[0], lp[1], ref);
      return { p1, p2, h: 4.5 * k };
    }
    if (kind === 'toroid') {
      const r = 6.5 * k;
      const p1 = rotL(x, y, rot, -r - 1.5, 2);
      const p2 = rotL(x, y, rot, r + 1.5, 2);
      this.padTht(p1[0], p1[1], 1.1);
      this.padTht(p2[0], p2[1], 1.1);
      const turns = Array.from({ length: 26 }, (_, i) => {
        const a = (i / 26) * Math.PI * 2;
        return <line key={i} x1={Math.cos(a) * r * 0.42} y1={Math.sin(a) * r * 0.42} x2={Math.cos(a) * r * 0.98} y2={Math.sin(a) * r * 0.98} stroke="#b45309" strokeWidth={0.55} />;
      });
      this.addPart(
        x,
        y,
        <Cyl3D
          gid={this.gid}
          c={{
            x,
            y,
            r,
            h: 4.5 * k,
            sideFill: `url(#${this.gid}-copper)`,
            topFill: '#d97706',
            glow: opts.glow,
            detail: (
              <g>
                {turns}
                <circle cx={0} cy={0} r={r * 0.4} fill="#0b2e16" stroke="#78350f" strokeWidth={0.4} />
              </g>
            ),
          }}
        />
      );
      this.text(x, y - r - 2, ref);
      this.text(x, y + r + 3.6, label, 1.9, 'middle', '#e2e8f0');
      return { p1, p2, h: 4.5 * k };
    }
    const r = 4.2 * k;
    const p1 = rotL(x, y, rot, -2.5 * k, 0);
    const p2 = rotL(x, y, rot, 2.5 * k, 0);
    this.padTht(p1[0], p1[1], 1.0);
    this.padTht(p2[0], p2[1], 1.0);
    this.addPart(
      x,
      y,
      <>
        <Cyl3D gid={this.gid} c={{ x, y, r: r * 1.1, h: 1.2, sideFill: '#27272a', topFill: '#3f3f46' }} />
        <Cyl3D gid={this.gid} c={{ x, y, r, h: 6 * k, z: 1.2, sideFill: `url(#${this.gid}-copper)`, topFill: '#b45309', glow: opts.glow }} />
        <Cyl3D gid={this.gid} c={{ x, y, r: r * 1.1, h: 1.2, z: 1.2 + 6 * k, sideFill: '#27272a', topFill: '#3f3f46', detail: <text x={0} y={0.5} fontSize={1.4} textAnchor="middle" fill="#e4e4e7" fontFamily="ui-monospace, monospace">{label}</text> }} />
      </>
    );
    this.text(x + r + 1.5, y - r, ref, 2.2, 'start');
    return { p1, p2, h: 8.4 * k };
  }

  /** Transformateur EE : primaire à gauche (p1, p2), secondaire à droite (s1, s2). */
  transformer(ref: string, x: number, y: number, label: string, glow?: { color: string; amount: number }) {
    const p1: Pt = [x - 9, y - 5];
    const p2: Pt = [x - 9, y + 5];
    const s1: Pt = [x + 9, y - 5];
    const s2: Pt = [x + 9, y + 5];
    [p1, p2, s1, s2].forEach((q) => this.padTht(q[0], q[1], 1.1));
    this.addPart(
      x,
      y,
      <>
        <Box3D gid={this.gid} b={{ x, y, w: 20, l: 16, h: 3, side: '#1c1917', top: '#292524' }} />
        <Box3D gid={this.gid} b={{ x: x - 4.5, y, w: 7, l: 13, h: 11, z: 3, side: '#b45309', top: '#d97706', glow }} />
        <Box3D gid={this.gid} b={{ x: x + 4.5, y, w: 7, l: 13, h: 11, z: 3, side: '#92400e', top: '#c2410c', glow }} />
        <Box3D
          gid={this.gid}
          b={{
            x,
            y,
            w: 3,
            l: 16,
            h: 14,
            z: 0,
            side: '#3f3f46',
            top: '#52525b',
            detail: (
              <text x={0} y={0.5} fontSize={1.3} textAnchor="middle" fill="#e4e4e7" fontFamily="ui-monospace, monospace" transform="rotate(90)">
                {label}
              </text>
            ),
          }}
        />
      </>
    );
    this.text(x, y - 10, ref);
    return { p1, p2, s1, s2 };
  }

  /** Relais 5 broches : bobine (c1, c2), commun, travail. */
  relay(ref: string, x: number, y: number, on: boolean) {
    const c1: Pt = [x - 7, y + 4];
    const c2: Pt = [x - 7, y - 4];
    const com: Pt = [x + 7, y];
    const no: Pt = [x + 2, y - 5];
    const nc: Pt = [x + 2, y + 5];
    [c1, c2, com, no, nc].forEach((q) => this.padTht(q[0], q[1], 1.0));
    this.addPart(
      x,
      y,
      <Box3D
        gid={this.gid}
        b={{
          x,
          y,
          w: 19,
          l: 15.5,
          h: 15,
          side: '#1d4ed8',
          top: '#2563eb',
          glow: on ? { color: '#60a5fa', amount: 0.25 } : undefined,
          detail: (
            <g fontFamily="ui-monospace, monospace" textAnchor="middle" fill="#e0f2fe">
              <text x={0} y={-2} fontSize={1.8} fontWeight={700}>
                SRD-12VDC
              </text>
              <text x={0} y={1} fontSize={1.3}>
                10A 250VAC
              </text>
              <text x={0} y={4} fontSize={1.4} fill={on ? '#fde047' : '#94a3b8'}>
                {on ? 'ON' : 'OFF'}
              </text>
            </g>
          ),
        }}
      />
    );
    this.text(x, y - 9.5, ref);
    return { c1, c2, com, no, nc };
  }

  /** Transistor TO-92 : broches 1-2-3 de gauche à droite (face plate vers l'observateur). */
  to92(ref: string, x: number, y: number, label: string, glow?: { color: string; amount: number }) {
    const pins: Pt[] = [
      [x - 2.54, y],
      [x, y],
      [x + 2.54, y],
    ];
    pins.forEach((q) => this.padTht(q[0], q[1], 0.9));
    this.addPart(
      x,
      y,
      <Box3D
        gid={this.gid}
        b={{
          x,
          y: y - 0.4,
          w: 4.8,
          l: 3.8,
          h: 5,
          z: 2,
          side: '#1c1c1e',
          top: '#27272a',
          glow,
          detail: (
            <text x={0} y={0.5} fontSize={1.1} textAnchor="middle" fill="#d4d4d8" fontFamily="ui-monospace, monospace">
              {label}
            </text>
          ),
        }}
      />
    );
    this.text(x, y - 3.6, ref);
    return pins;
  }

  /** Boîtier TO-220 debout : broches 1-2-3 (G/B, D/C, S/E), languette métallique à l'arrière. */
  to220(ref: string, x: number, y: number, label: string, heat = 0) {
    const pins: Pt[] = [
      [x - 2.54, y + 1],
      [x, y + 1],
      [x + 2.54, y + 1],
    ];
    pins.forEach((q) => this.padTht(q[0], q[1], 1.0));
    const g = heat > 0.03 ? { color: '#f97316', amount: 0.15 + 0.6 * Math.min(1, heat) } : undefined;
    this.addPart(
      x,
      y,
      <>
        <Box3D
          gid={this.gid}
          b={{ x, y: y - 1.6, w: 10, l: 1.3, h: 15.5, side: '#94a3b8', top: '#cbd5e1', glow: g }}
        />
        <Box3D
          gid={this.gid}
          b={{
            x,
            y: y - 0.2,
            w: 10,
            l: 1.6,
            h: 9,
            side: '#18181b',
            top: '#27272a',
            glow: g,
          }}
        />
        <Box3D gid={this.gid} b={{ x, y: y + 0.65, w: 10, l: 0.1, h: 9, side: '#18181b', top: '#18181b' }} />
      </>
    );
    // marquage sur la face avant (projeté sur la face verticale)
    this.keepout.push([x - 4.6, y - 0.7, x + 4.6, y + 1.1]);
    const [tx, ty] = proj(x, y + 0.7, 5);
    this.glows.push(
      <text key={this.key()} x={tx} y={ty} fontSize={8} textAnchor="middle" fill="#e4e4e7" fontFamily="ui-monospace, monospace" fontWeight={700} transform={`rotate(-9 ${tx} ${ty})`}>
        {label}
      </text>
    );
    this.text(x + 6.2, y + 1.6, ref, 2.2, 'start');
    return pins;
  }

  /** SOT-23 : broches 1 et 2 en bas, 3 en haut. */
  sot23(ref: string, x: number, y: number, label: string, glow?: { color: string; amount: number }) {
    const pins: Pt[] = [
      [x - 0.95, y + 1.6],
      [x + 0.95, y + 1.6],
      [x, y - 1.6],
    ];
    pins.forEach((q) => this.padRect(q[0], q[1], 0.9, 1.1));
    this.addPart(
      x,
      y,
      <Box3D
        gid={this.gid}
        b={{
          x,
          y,
          w: 2.9,
          l: 1.6,
          h: 1.1,
          side: '#111111',
          top: '#1f1f23',
          glow,
          detail: (
            <text x={0} y={0.4} fontSize={0.9} textAnchor="middle" fill="#e4e4e7" fontFamily="ui-monospace, monospace">
              {label}
            </text>
          ),
        }}
      />
    );
    this.text(x + 2.4, y + 0.6, ref, 1.8, 'start');
    return pins;
  }

  /** Moteur à courant continu vertical (boîtier acier) avec hélice qui tourne à `rpm`. */
  motor(ref: string, x: number, y: number, rpm: number, label: string, opts: { r?: number; blades?: boolean; heat?: number; stepDeg?: number; pins?: number } = {}) {
    const r = opts.r ?? 8;
    const np = opts.pins ?? 2;
    const pitch = np === 2 ? 6 : 3.4;
    const pins: Pt[] = Array.from({ length: np }, (_, i) => [x + (i - (np - 1) / 2) * pitch, y + r + 2.5] as Pt);
    pins.forEach((q) => this.padTht(q[0], q[1], np === 2 ? 1.1 : 0.95));
    const p1 = pins[0];
    const p2 = pins[np - 1];
    const dur = rpm > 1 && ANIM_SPEED > 0 ? Math.max(0.12, Math.min(6, 400 / rpm)) / ANIM_SPEED : 0;
    const bladeLen = opts.blades ? r * 1.5 : r * 0.55;
    const rotor = (
      <g transform={`rotate(${opts.stepDeg ?? 0})`}>
        {dur > 0 && <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur={`${dur.toFixed(2)}s`} repeatCount="indefinite" />}
        {opts.blades ? (
          [0, 120, 240].map((a) => <ellipse key={a} cx={bladeLen / 2} cy={0} rx={bladeLen / 2} ry={1.8} fill="#e2e8f0" fillOpacity={0.85} stroke="#64748b" strokeWidth={0.2} transform={`rotate(${a})`} />)
        ) : (
          <rect x={-0.4} y={-bladeLen} width={0.8} height={bladeLen} fill="#facc15" />
        )}
        <circle cx={0} cy={0} r={1.1} fill="#cbd5e1" stroke="#475569" strokeWidth={0.2} />
      </g>
    );
    const heat = opts.heat && opts.heat > 0.03 ? { color: '#f97316', amount: 0.15 + 0.6 * Math.min(1, opts.heat) } : undefined;
    this.addPart(
      x,
      y,
      <>
        <Cyl3D gid={this.gid} c={{ x, y, r, h: 15, sideFill: `url(#${this.gid}-steel)`, topFill: `url(#${this.gid}-alu)`, stripe: '#1e293b', glow: heat, detail: (
          <g>
            <circle cx={0} cy={0} r={r * 0.55} fill="#1f2937" />
            {[0, 90, 180, 270].map((a) => (
              <circle key={a} cx={Math.cos((a * Math.PI) / 180) * r * 0.75} cy={Math.sin((a * Math.PI) / 180) * r * 0.75} r={0.45} fill="#475569" />
            ))}
          </g>
        ) }} />
        <Cyl3D gid={this.gid} c={{ x, y, r: 0.6, h: 3, z: 15, sideFill: '#cbd5e1', topFill: '#e2e8f0', detail: rotor }} />
      </>
    );
    this.text(x + r + 1.5, y - r + 1, ref, 2.2, 'start');
    this.text(x + r + 1.5, y - r + 4, label, 1.8, 'start', '#e2e8f0');
    return { p1, p2, pins };
  }

  /** Potentiomètre 9 mm ; frac 0..1 = position du curseur. Broches 1, 2 (curseur), 3. */
  pot(ref: string, x: number, y: number, frac: number, label: string) {
    const pins: Pt[] = [
      [x - 2.5, y + 6],
      [x, y + 6],
      [x + 2.5, y + 6],
    ];
    pins.forEach((q) => this.padTht(q[0], q[1], 0.95));
    const a = -135 + 270 * Math.max(0, Math.min(1, frac));
    this.addPart(
      x,
      y,
      <>
        <Box3D gid={this.gid} b={{ x, y, w: 9.8, l: 9.8, h: 6, side: '#1e3a8a', top: '#1d4ed8' }} />
        <Cyl3D
          gid={this.gid}
          c={{
            x,
            y,
            r: 3.2,
            h: 5,
            z: 6,
            sideFill: '#52525b',
            topFill: '#71717a',
            detail: <line x1={0} y1={0} x2={0} y2={-2.8} stroke="#f8fafc" strokeWidth={0.6} transform={`rotate(${a})`} />,
          }}
        />
      </>
    );
    this.text(x, y - 6.2, ref);
    this.text(x + 6, y + 1, label, 1.8, 'start', '#e2e8f0');
    return pins;
  }

  /** Lampe à incandescence sur douille (luminosité 0..1). */
  lamp(ref: string, x: number, y: number, intensity: number) {
    const p1: Pt = [x - 2.5, y];
    const p2: Pt = [x + 2.5, y];
    this.padTht(p1[0], p1[1], 1.0);
    this.padTht(p2[0], p2[1], 1.0);
    this.addPart(
      x,
      y,
      <>
        <Cyl3D gid={this.gid} c={{ x, y, r: 3.5, h: 4, sideFill: `url(#${this.gid}-alu)`, topFill: '#94a3b8' }} />
        <Cyl3D gid={this.gid} c={{ x, y, r: 3.2, h: 6, z: 4, sideFill: intensity > 0.05 ? '#fde68a' : '#e7e5e4', topFill: intensity > 0.05 ? '#fef9c3' : '#f5f5f4', glow: { color: '#fde047', amount: intensity } }} />
      </>
    );
    if (intensity > 0.05) {
      const [sx, sy] = proj(x, y, 8);
      this.glows.push(<circle key={this.key()} cx={sx} cy={sy} r={10 + 26 * intensity} fill="#fde047" opacity={0.25 + 0.55 * intensity} filter={`url(#${this.gid}-glowS)`} />);
    }
    this.text(x, y - 5, ref);
    return { p1, p2 };
  }


  /** Barrette mâle verticale, pas 2,54 mm ; broches de haut en bas. */
  header(ref: string, x: number, y: number, labels: string[]) {
    const n = labels.length;
    const pins: Pt[] = labels.map((_, i) => [x, y + (i - (n - 1) / 2) * 2.54] as Pt);
    pins.forEach((q) => this.padTht(q[0], q[1], 0.85));
    this.addPart(
      x,
      y,
      <>
        <Box3D gid={this.gid} b={{ x, y, w: 2.5, l: 2.54 * n, h: 2.5, side: '#18181b', top: '#27272a' }} />
        {pins.map((q, i) => (
          <Box3D key={i} gid={this.gid} b={{ x: q[0], y: q[1], w: 0.64, l: 0.64, h: 6, side: '#a16207', top: '#facc15' }} />
        ))}
      </>
    );
    this.text(x, y - (2.54 * n) / 2 - 1.4, ref);
    labels.forEach((t, i) => this.texts.push({ x: x - 2.2, y: pins[i][1] + 0.7, t, size: 1.7, anchor: 'end', color: '#e2e8f0', fixed: true }));
    return pins;
  }


  /** Pastilles tactiles en peigne (cuivre doré nu). a = haut, b = bas. overlay : doigt / terre / main. */
  touch(ref: string, x: number, y: number, label: string, overlay?: { color: string; amount: number }, w = 10, l = 8) {
    const a: Pt = [x, y - l / 2];
    const bb: Pt = [x, y + l / 2];
    const n = 4;
    const fingers: React.ReactNode[] = [];
    for (let i = 0; i < n; i++) {
      const fx = x - w / 2 + 0.8 + (i * (w - 1.6)) / (n - 0.5);
      fingers.push(<rect key={`t${i}`} x={fx} y={y - l / 2} width={0.9} height={l - 1.4} fill={`url(#${this.gid}-gold)`} />);
      fingers.push(<rect key={`u${i}`} x={fx + (w - 1.6) / (2 * n - 1)} y={y - l / 2 + 1.4} width={0.9} height={l - 1.4} fill={`url(#${this.gid}-gold)`} />);
    }
    this.pads.push(
      <g key={this.key()}>
        <rect x={x - w / 2} y={y - l / 2 - 0.6} width={w} height={1.2} fill={`url(#${this.gid}-gold)`} />
        <rect x={x - w / 2} y={y + l / 2 - 0.6} width={w} height={1.2} fill={`url(#${this.gid}-gold)`} />
        {fingers}
        {overlay && overlay.amount > 0.02 && <ellipse cx={x} cy={y} rx={w * 0.62} ry={l * 0.62} fill={overlay.color} opacity={Math.min(0.75, overlay.amount)} />}
      </g>
    );
    this.text(x, y - l / 2 - 1.6, ref, 2);
    this.text(x, y + l / 2 + 3, label, 1.8, 'middle', '#fde68a');
    return { a, b: bb };
  }

  /** Photorésistance (LDR) ; light 0..1 éclaire la piste sensible. Broches p1 (haut) / p2 (bas). */
  ldr(ref: string, x: number, y: number, light: number) {
    const p1: Pt = [x, y - 2.5];
    const p2: Pt = [x, y + 2.5];
    this.padTht(p1[0], p1[1], 0.9);
    this.padTht(p2[0], p2[1], 0.9);
    const zig = Array.from({ length: 7 }, (_, i) => `${i ? 'L' : 'M'}${-2.4 + (i % 2) * 4.8},${-2.2 + i * 0.73}`).join(' ');
    this.addPart(
      x,
      y,
      <Cyl3D
        gid={this.gid}
        c={{
          x,
          y,
          r: 3.1,
          h: 2.2,
          z: 3,
          sideFill: '#b45309',
          topFill: '#f5f5f4',
          glow: { color: '#fde047', amount: 0.15 + 0.5 * light },
          detail: <path d={zig} fill="none" stroke="#c2410c" strokeWidth={0.55} />,
        }}
      />
    );
    this.text(x + 4.2, y + 0.6, ref, 2, 'start');
    return { p1, p2 };
  }

  /** Micro électret. p1 = +, p2 = masse. */
  mic(ref: string, x: number, y: number, active: boolean) {
    const p1: Pt = [x - 1.27, y + 4];
    const p2: Pt = [x + 1.27, y + 4];
    this.padTht(p1[0], p1[1], 0.85);
    this.padTht(p2[0], p2[1], 0.85);
    this.addPart(
      x,
      y,
      <Cyl3D
        gid={this.gid}
        c={{ x, y, r: 3, h: 5, sideFill: `url(#${this.gid}-steel)`, topFill: '#18181b', glow: active ? { color: '#a5f3fc', amount: 0.5 } : undefined, detail: <circle cx={0} cy={0} r={2.2} fill="#3f3f46" /> }}
      />
    );
    this.text(x + 4, y - 2, ref, 2, 'start');
    return { p1, p2 };
  }

  /** Haut-parleur 8 Ω ou buzzer piézo (disque noir). */
  speaker(ref: string, x: number, y: number, active: number, label = '8Ω', r = 7) {
    const p1: Pt = [x - 2.5, y + r + 2];
    const p2: Pt = [x + 2.5, y + r + 2];
    this.padTht(p1[0], p1[1], 1);
    this.padTht(p2[0], p2[1], 1);
    const rings = [0.85, 0.6, 0.35].map((k) => <circle key={k} cx={0} cy={0} r={r * k} fill="none" stroke="#3f3f46" strokeWidth={0.4} />);
    this.addPart(
      x,
      y,
      <Cyl3D
        gid={this.gid}
        c={{
          x,
          y,
          r,
          h: 4,
          sideFill: '#18181b',
          topFill: '#27272a',
          glow: active > 0.05 ? { color: '#fbbf24', amount: 0.15 + 0.5 * active } : undefined,
          detail: (
            <g>
              {rings}
              <text x={0} y={0.6} fontSize={1.7} textAnchor="middle" fill="#d4d4d8" fontFamily="ui-monospace, monospace">
                {label}
              </text>
            </g>
          ),
        }}
      />
    );
    this.text(x + r + 1, y - r + 1, ref, 2.1, 'start');
    return { p1, p2 };
  }

  /** Piste-antenne en serpentin (cuivre nu). Retourne le point de raccordement. */
  antenna(x: number, y: number, w: number, field: number) {
    const d = Array.from({ length: 7 }, (_, i) => `${i ? 'L' : 'M'}${x + (i * w) / 6},${y + (i % 2 ? -2.5 : 2.5)}`).join(' ');
    this.pads.push(
      <g key={this.key()}>
        <path d={d} fill="none" stroke={`url(#${this.gid}-gold)`} strokeWidth={1.1} strokeLinejoin="round" />
        {field > 0.03 && <ellipse cx={x + w / 2} cy={y} rx={w * 0.7} ry={6} fill="#f472b6" opacity={0.12 + 0.4 * field} />}
      </g>
    );
    this.text(x + w / 2, y - 4.5, 'ANTENNE', 1.8, 'middle', '#fde68a');
    return [x + w, y + 2.5] as Pt;
  }

  /** Résistance de puissance céramique (5 W). */
  powerRes(ref: string, x: number, y: number, label: string, heat = 0) {
    const p1: Pt = [x - 12, y];
    const p2: Pt = [x + 12, y];
    this.padTht(p1[0], p1[1], 1.1);
    this.padTht(p2[0], p2[1], 1.1);
    this.addPart(
      x,
      y,
      <Box3D
        gid={this.gid}
        b={{
          x,
          y,
          w: 20,
          l: 6.5,
          h: 6.5,
          z: 1,
          side: '#d6d3d1',
          top: '#f5f5f4',
          glow: heat > 0.03 ? { color: '#f97316', amount: 0.2 + 0.6 * heat } : undefined,
          detail: (
            <text x={0} y={0.6} fontSize={1.8} textAnchor="middle" fill="#44403c" fontFamily="ui-monospace, monospace" fontWeight={700}>
              {label}
            </text>
          ),
        }}
      />
    );
    this.text(x, y - 5, ref);
    return { p1, p2 };
  }

  /**
   * Résistance traversante axiale (pas 10,16 mm) avec ses anneaux de couleur.
   * `bands` : couleurs des anneaux, le dernier (tolérance) est écarté des autres.
   */
  axial(ref: string, x: number, y: number, rot: number, bands: string[], opts: { body?: string; heat?: number; label?: string; long?: boolean } = {}) {
    const half = opts.long ? 7.62 : 5.08;
    const p1 = rotL(x, y, rot, -half, 0);
    const p2 = rotL(x, y, rot, half, 0);
    this.padTht(p1[0], p1[1], 1.05);
    this.padTht(p2[0], p2[1], 1.05);
    const bw = opts.long ? 9 : 6.4;
    const body = opts.body ?? '#d6c4a0';
    const heat = opts.heat ?? 0;
    const step = bw / (bands.length + 2.2);
    const pos = bands.map((_, i) => (i < bands.length - 1 ? -bw / 2 + step * (i + 1) : bw / 2 - step * 0.95));
    const leadL = half - bw / 2;
    const l1 = rotL(x, y, rot, -bw / 2 - leadL / 2, 0);
    const l2 = rotL(x, y, rot, bw / 2 + leadL / 2, 0);
    this.addPart(
      x,
      y,
      <>
        <Box3D gid={this.gid} b={{ x: l1[0], y: l1[1], w: leadL, l: 0.55, h: 0.55, z: 0.9, rot, side: '#9ca3af', top: '#e5e7eb' }} />
        <Box3D gid={this.gid} b={{ x: l2[0], y: l2[1], w: leadL, l: 0.55, h: 0.55, z: 0.9, rot, side: '#9ca3af', top: '#e5e7eb' }} />
        <Box3D
          gid={this.gid}
          b={{ x, y, w: bw, l: 2.3, h: 2.3, z: 0.2, rot, side: shade(body, 0.8), top: body, glow: heat > 0.03 ? { color: '#f97316', amount: 0.2 + 0.65 * heat } : undefined }}
        />
        {pos.map((px, i) => {
          const c = rotL(x, y, rot, px, 0);
          return <Box3D key={i} gid={this.gid} b={{ x: c[0], y: c[1], w: step * 0.55, l: 2.36, h: 2.36, z: 0.17, rot, side: shade(bands[i], 0.75), top: bands[i] }} />;
        })}
      </>
    );
    const lp = rotL(x, y, rot, 0, -3);
    this.text(lp[0], lp[1], ref);
    if (opts.label) {
      const tp = rotL(x, y, rot, 0, 3.9);
      this.text(tp[0], tp[1] + 0.6, opts.label, 1.7, 'middle', '#e2e8f0');
    }
    return { p1, p2 };
  }

  /** Thermistance / sonde en perle (CTN noire, Pt1000 blanche). p1, p2 au pas 2,54 mm. */
  bead(ref: string, x: number, y: number, kind: 'ntc' | 'pt', glow = 0) {
    const p1: Pt = [x - 1.27, y + 3];
    const p2: Pt = [x + 1.27, y + 3];
    this.padTht(p1[0], p1[1], 0.85);
    this.padTht(p2[0], p2[1], 0.85);
    this.addPart(
      x,
      y,
      kind === 'ntc' ? (
        <Cyl3D gid={this.gid} c={{ x, y, r: 1.9, h: 1.8, z: 2.5, sideFill: '#1f2937', topFill: '#374151', glow: glow > 0.03 ? { color: '#f97316', amount: 0.2 + 0.6 * glow } : undefined }} />
      ) : (
        <Box3D gid={this.gid} b={{ x, y, w: 2.2, l: 1.4, h: 0.8, z: 2.4, side: '#d6d3d1', top: '#fafaf9', detail: <rect x={-0.8} y={-0.4} width={1.6} height={0.8} fill="none" stroke="#a8a29e" strokeWidth={0.12} /> }} />
      )
    );
    this.text(x + 3.2, y + 0.6, ref, 2, 'start');
    return { p1, p2 };
  }

  /** Traversée par la face cuivre du dessous (pont) : vias aux deux extrémités. */
  bottomBridge(pts0: Pt[]) {
    this.vias.push(pts0[0], pts0[pts0.length - 1]);
    return pts0;
  }

  /** Fusible en verre sur clips laiton (filament visible, rougeoyant ou claqué). */
  fuse(ref: string, x: number, y: number, rot = 0, opts: { blown?: boolean; glow?: number } = {}) {
    const p1 = rotL(x, y, rot, -5.8, 0);
    const p2 = rotL(x, y, rot, 5.8, 0);
    this.padTht(p1[0], p1[1], 1.15);
    this.padTht(p2[0], p2[1], 1.15);
    this.outline(x, y, 13.5, 4.4, rot);
    const filament = opts.blown ? (
      <g>
        <line x1={-3.6} y1={0} x2={-1.1} y2={0.6} stroke="#475569" strokeWidth={0.28} />
        <line x1={1.1} y1={-0.6} x2={3.6} y2={0} stroke="#475569" strokeWidth={0.28} />
      </g>
    ) : (
      <line x1={-3.6} y1={0} x2={3.6} y2={0} stroke={(opts.glow ?? 0) > 0.15 ? '#f97316' : '#d97706'} strokeWidth={0.32} />
    );
    const c1 = rotL(x, y, rot, -5.3, 0);
    const c2 = rotL(x, y, rot, 5.3, 0);
    this.addPart(
      x,
      y,
      <g>
        <Box3D gid={this.gid} b={{ x: c1[0], y: c1[1], w: 2.2, l: 4.1, h: 3.4, rot, side: '#d4a440', top: '#fde68a' }} />
        <Box3D gid={this.gid} b={{ x: c2[0], y: c2[1], w: 2.2, l: 4.1, h: 3.4, rot, side: '#d4a440', top: '#fde68a' }} />
        <Box3D
          gid={this.gid}
          b={{
            x,
            y,
            w: 8.6,
            l: 3.2,
            h: 2.6,
            z: 0.4,
            rot,
            side: '#bae6fd',
            top: '#e0f2fe',
            opacity: 0.72,
            detail: filament,
            glow: opts.glow && opts.glow > 0.05 ? { color: '#fb923c', amount: opts.glow * 0.55 } : undefined,
          }}
        />
      </g>
    );
    this.text(x, y - 3.6, ref, 2, 'middle');
    return { p1, p2 };
  }

  /** Varistance MOV (disque céramique bleu de protection surtension). */
  mov(ref: string, x: number, y: number, rot = 0, opts: { color?: string; label?: string } = {}) {
    const p1 = rotL(x, y, rot, -2.5, 0);
    const p2 = rotL(x, y, rot, 2.5, 0);
    this.padTht(p1[0], p1[1], 0.95);
    this.padTht(p2[0], p2[1], 0.95);
    this.outline(x, y, 7.6, 3.2, rot);
    const col = opts.color ?? '#0284c7';
    this.addPart(
      x,
      y,
      <g>
        <Box3D gid={this.gid} b={{ x: p1[0], y: p1[1], w: 0.45, l: 0.45, h: 2.1, rot, side: '#94a3b8', top: '#e2e8f0' }} />
        <Box3D gid={this.gid} b={{ x: p2[0], y: p2[1], w: 0.45, l: 0.45, h: 2.1, rot, side: '#94a3b8', top: '#e2e8f0' }} />
        <Box3D
          gid={this.gid}
          b={{
            x,
            y,
            w: 7.4,
            l: 2.4,
            h: 6.8,
            z: 1.8,
            rot,
            side: col,
            top: '#38bdf8',
            detail: opts.label ? <text x={0} y={0.5} fontSize={1.3} textAnchor="middle" fill="#ffffff" fontWeight={700}>{opts.label}</text> : undefined,
          }}
        />
      </g>
    );
    this.text(x, y - 3.2, ref, 2, 'middle');
    return { p1, p2 };
  }

  /** Pont de diodes moulé 4 broches (KBP / DB) avec marquages + − ~ ~. */
  bridge(ref: string, x: number, y: number, rot = 0, opts: { label?: string; glow?: number } = {}) {
    const offsets: [number, number][] = [
      [-4.2, 2.8],
      [-1.4, 2.8],
      [1.4, 2.8],
      [4.2, 2.8],
    ];
    const pins = offsets.map(([lx, ly]) => rotL(x, y, rot, lx, ly));
    pins.forEach((p) => this.padTht(p[0], p[1], 0.9));
    this.outline(x, y, 11.4, 4.6, rot);
    const Marks = () => (
      <g fontSize={1.9} fontWeight={800} textAnchor="middle" fontFamily="ui-monospace, monospace">
        <text x={-4.2} y={0.7} fill="#fca5a5">+</text>
        <text x={-1.4} y={0.7} fill="#cbd5e1">~</text>
        <text x={1.4} y={0.7} fill="#cbd5e1">~</text>
        <text x={4.2} y={0.7} fill="#93c5fd">−</text>
        {opts.label && <text x={0} y={-1.1} fontSize={1.2} fill="#e2e8f0">{opts.label}</text>}
      </g>
    );
    this.addPart(
      x,
      y,
      <g>
        {pins.map((p, i) => (
          <Box3D key={i} gid={this.gid} b={{ x: p[0], y: p[1], w: 0.65, l: 0.35, h: 1.8, rot, side: '#94a3b8', top: '#e2e8f0' }} />
        ))}
        <Box3D
          gid={this.gid}
          b={{
            x,
            y,
            w: 11.2,
            l: 4.2,
            h: 5.4,
            z: 1.2,
            rot,
            side: '#334155',
            top: '#475569',
            detail: <Marks />,
            glow: opts.glow && opts.glow > 0.05 ? { color: '#fb923c', amount: opts.glow * 0.4 } : undefined,
          }}
        />
      </g>
    );
    this.text(x, y - 3.6, ref, 2, 'middle');
    return { pos: pins[0], ac1: pins[1], ac2: pins[2], neg: pins[3] };
  }

  /** Afficheur 7 segments LED (0–9, A–F ou éteint). */
  seg7(ref: string, x: number, y: number, rot = 0, digit = '8', color = '#ef4444') {
    const MAP: Record<string, string> = {
      '0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc',
      '5': 'afgcd', '6': 'afgcde', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg',
      A: 'abcefg', b: 'cdefg', C: 'adef', d: 'bcdeg', E: 'adefg', F: 'aefg', '-': 'g',
    };
    const on = new Set((MAP[digit] ?? '').split(''));
    const offCol = '#334155';
    const segs: { id: string; x: number; y: number; w: number; h: number }[] = [
      { id: 'a', x: -1.8, y: -3.8, w: 3.6, h: 0.75 },
      { id: 'b', x: 1.5, y: -3.2, w: 0.75, h: 2.9 },
      { id: 'c', x: 1.5, y: 0.3, w: 0.75, h: 2.9 },
      { id: 'd', x: -1.8, y: 3.05, w: 3.6, h: 0.75 },
      { id: 'e', x: -2.25, y: 0.3, w: 0.75, h: 2.9 },
      { id: 'f', x: -2.25, y: -3.2, w: 0.75, h: 2.9 },
      { id: 'g', x: -1.8, y: -0.38, w: 3.6, h: 0.75 },
    ];
    this.outline(x, y, 9.6, 12.6, rot);
    this.addPart(
      x,
      y,
      <Box3D
        gid={this.gid}
        b={{
          x,
          y,
          w: 9.2,
          l: 12.2,
          h: 4.2,
          rot,
          side: '#cbd5e1',
          top: '#1e293b',
          detail: (
            <g>
              <rect x={-4.1} y={-5.6} width={8.2} height={11.2} rx={0.4} fill="#0f172a" />
              {segs.map((s) => (
                <rect key={s.id} x={s.x} y={s.y} width={s.w} height={s.h} rx={0.25} fill={on.has(s.id) ? color : offCol} />
              ))}
              <circle cx={3.05} cy={3.45} r={0.42} fill={offCol} />
            </g>
          ),
        }}
      />
    );
    this.text(x, y - 7.6, ref, 2, 'middle');
  }

  /** Bargraphe LED 10 segments (vert → ambre → rouge). */
  bargraph(ref: string, x: number, y: number, rot = 0, level = 0.7) {
    const lit = Math.round(clamp(level, 0, 1) * 10);
    this.outline(x, y, 17.6, 6.6, rot);
    this.addPart(
      x,
      y,
      <Box3D
        gid={this.gid}
        b={{
          x,
          y,
          w: 17.2,
          l: 6.2,
          h: 3.6,
          rot,
          side: '#cbd5e1',
          top: '#e2e8f0',
          detail: (
            <g>
              {Array.from({ length: 10 }, (_, i) => {
                const col = i < 6 ? '#22c55e' : i < 8 ? '#f59e0b' : '#ef4444';
                return <rect key={i} x={-7.4 + i * 1.52} y={-2.1} width={1.08} height={4.2} rx={0.2} fill={i < lit ? col : '#475569'} />;
              })}
            </g>
          ),
        }}
      />
    );
    this.text(x, y - 4.4, ref, 2, 'middle');
  }

  /** Interrupteur à bascule métallique (ON/OFF). */
  toggle(ref: string, x: number, y: number, rot = 0, on = false) {
    const p1 = rotL(x, y, rot, -3, 0);
    const p2 = rotL(x, y, rot, 3, 0);
    this.padTht(p1[0], p1[1], 0.9);
    this.padTht(p2[0], p2[1], 0.9);
    this.outline(x, y, 8.6, 6.2, rot);
    const tip = rotL(x, y, rot, on ? 2.4 : -2.4, 0);
    this.addPart(
      x,
      y,
      <g>
        <Box3D gid={this.gid} b={{ x, y, w: 8.2, l: 5.6, h: 3.4, rot, side: '#0284c7', top: '#38bdf8' }} />
        <Cyl3D gid={this.gid} c={{ x, y, r: 1.9, h: 1.8, z: 3.4, sideFill: '#94a3b8', topFill: '#e2e8f0' }} />
        <line x1={proj(x, y, 5)[0]} y1={proj(x, y, 5)[1]} x2={proj(tip[0], tip[1], 9.8)[0]} y2={proj(tip[0], tip[1], 9.8)[1]} stroke="#0f2d46" strokeWidth={5.2} strokeLinecap="round" />
        <line x1={proj(x, y, 5)[0]} y1={proj(x, y, 5)[1]} x2={proj(tip[0], tip[1], 9.8)[0]} y2={proj(tip[0], tip[1], 9.8)[1]} stroke="#e2e8f0" strokeWidth={3.2} strokeLinecap="round" />
      </g>
    );
    this.text(x, y - 4.4, ref, 2, 'middle');
    return { p1, p2 };
  }

  /** Connecteur USB-C CMS métallique. */
  usbc(ref: string, x: number, y: number, rot = 0) {
    this.outline(x, y, 9.6, 8.2, rot);
    this.addPart(
      x,
      y,
      <g>
        <Box3D
          gid={this.gid}
          b={{
            x,
            y,
            w: 9.2,
            l: 7.4,
            h: 3.3,
            rot,
            side: '#94a3b8',
            top: '#e2e8f0',
            detail: <rect x={-3.4} y={2.5} width={6.8} height={1.1} rx={0.4} fill="#0f172a" />,
          }}
        />
      </g>
    );
    this.text(x, y - 5.2, ref, 2, 'middle');
  }

  /** Quartz HC-49 en boîtier métallique brossé. */
  crystal(ref: string, x: number, y: number, rot = 0, label = '16MHz') {
    const p1 = rotL(x, y, rot, -2.5, 0);
    const p2 = rotL(x, y, rot, 2.5, 0);
    this.padTht(p1[0], p1[1], 0.85);
    this.padTht(p2[0], p2[1], 0.85);
    this.outline(x, y, 10.6, 4.6, rot);
    this.addPart(
      x,
      y,
      <g>
        <Box3D gid={this.gid} b={{ x, y, w: 10.4, l: 4.4, h: 0.7, rot, side: '#94a3b8', top: '#cbd5e1' }} />
        <Box3D
          gid={this.gid}
          b={{
            x,
            y,
            w: 9.2,
            l: 3.4,
            h: 3.2,
            z: 0.7,
            rot,
            side: '#94a3b8',
            top: '#f1f5f9',
            detail: <text x={0} y={0.65} fontSize={1.55} textAnchor="middle" fill="#0f2d46" fontWeight={700} fontFamily="ui-monospace, monospace">{label}</text>,
          }}
        />
      </g>
    );
    this.text(x, y - 3.6, ref, 2, 'middle');
    return { p1, p2 };
  }

  /** Potentiomètre trimmer multitours bleu avec vis de réglage laiton. */
  trimmer(ref: string, x: number, y: number, rot = 0, frac = 0.5, label?: string) {
    const p1 = rotL(x, y, rot, -2.5, 0);
    const p2 = rotL(x, y, rot, 0, 0);
    const p3 = rotL(x, y, rot, 2.5, 0);
    [p1, p2, p3].forEach((p) => this.padTht(p[0], p[1], 0.8));
    this.outline(x, y, 9.6, 5.2, rot);
    const ang = frac * 360;
    const screw = rotL(x, y, rot, 3.1, -1.0);
    this.addPart(
      x,
      y,
      <g>
        <Box3D
          gid={this.gid}
          b={{
            x,
            y,
            w: 9.2,
            l: 4.8,
            h: 6.4,
            rot,
            side: '#0284c7',
            top: '#38bdf8',
            detail: label ? <text x={-0.8} y={0.6} fontSize={1.4} textAnchor="middle" fill="#ffffff" fontWeight={700} fontFamily="ui-monospace, monospace">{label}</text> : undefined,
          }}
        />
        <Cyl3D
          gid={this.gid}
          c={{
            x: screw[0],
            y: screw[1],
            r: 1.15,
            h: 0.9,
            z: 6.4,
            sideFill: '#d4a440',
            topFill: '#fde68a',
            detail: (
              <line
                x1={-0.85 * Math.cos((ang * Math.PI) / 180)}
                y1={-0.85 * Math.sin((ang * Math.PI) / 180)}
                x2={0.85 * Math.cos((ang * Math.PI) / 180)}
                y2={0.85 * Math.sin((ang * Math.PI) / 180)}
                stroke="#0f2d46"
                strokeWidth={0.28}
              />
            ),
          }}
        />
      </g>
    );
    this.text(x, y - 3.8, ref, 2, 'middle');
    return { p1, p2, p3 };
  }

  /** Buzzer piézo cylindrique avec ouverture centrale et ondes sonores animées. */
  buzzer(ref: string, x: number, y: number, rot = 0, active = 0) {
    const p1 = rotL(x, y, rot, -3.5, 0);
    const p2 = rotL(x, y, rot, 3.5, 0);
    this.padTht(p1[0], p1[1], 0.9);
    this.padTht(p2[0], p2[1], 0.9);
    this.outline(x, y, 12.2, 12.2, rot, true);
    this.addPart(
      x,
      y,
      <g>
        <Cyl3D
          gid={this.gid}
          c={{
            x,
            y,
            r: 5.8,
            h: 5.2,
            sideFill: '#334155',
            topFill: '#475569',
            detail: (
              <g>
                <circle r={4.6} fill="none" stroke="#94a3b8" strokeWidth={0.2} />
                <circle r={1.8} fill="#0f172a" stroke="#e2e8f0" strokeWidth={0.25} />
                <text x={3.2} y={-2.6} fontSize={1.8} fill="#f8fafc" fontWeight={700} textAnchor="middle">+</text>
                {active > 0.05 && <circle r={6.6} fill="none" stroke="#38bdf8" strokeWidth={0.35} opacity={Math.min(0.9, active)} className="ind-glow" />}
              </g>
            ),
          }}
        />
      </g>
    );
    this.text(x, y - 7.4, ref, 2, 'middle');
    return { p1, p2 };
  }

}

// ---------------------------------------------------------------- layouts
export const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/** Relie une suite de points en pistes strictement orthogonales (0° / 90°), sans segment diagonal. */
export function ortho(waypoints: Pt[], first: 'hv' | 'vh' = 'hv'): Pt[] {
  if (waypoints.length < 2) return waypoints;
  const out: Pt[] = [waypoints[0]];
  for (let i = 1; i < waypoints.length; i++) {
    const prev = out[out.length - 1];
    const next = waypoints[i];
    if (Math.abs(prev[0] - next[0]) < 0.01 && Math.abs(prev[1] - next[1]) < 0.01) continue;
    if (Math.abs(prev[0] - next[0]) >= 0.01 && Math.abs(prev[1] - next[1]) >= 0.01) {
      out.push(first === 'hv' ? [next[0], prev[1]] : [prev[0], next[1]]);
    }
    out.push(next);
  }
  return out;
}

/** Lit la première valeur numérique d'une étiquette (« 5,1 mA », « 12 V~ », « 4…6 V ») en unité SI. */
export function parseSi(label: string | undefined): number {
  if (!label) return 0;
  const m = label.replace(',', '.').match(/(-?\d+(?:\.\d+)?(?:e-?\d+)?)\s*([pnµumkM]?)/);
  if (!m) return 0;
  const mult: Record<string, number> = { p: 1e-12, n: 1e-9, µ: 1e-6, u: 1e-6, m: 1e-3, k: 1e3, M: 1e6, '': 1 };
  return parseFloat(m[1]) * (mult[m[2]] ?? 1);
}

/** Code CMS à 3 chiffres d'une résistance (ex. 10 kΩ → 103). */
export function rCode(r: number) {
  if (r < 10) return `${r.toPrecision(2).replace('.', 'R')}`;
  const e = Math.floor(Math.log10(r)) - 1;
  const m = Math.round(r / 10 ** e);
  return `${m}${e}`;
}


/** Finitions de vernis épargne PCB partagées par toutes les cartes. */
export type PcbFinish = 'green' | 'black' | 'blue';
const PCB_FINISHES: Record<
  PcbFinish,
  {
    maskTop: string;
    maskMid: string;
    maskBot: string;
    fr4Side: string;
    bottomTrace: string;
    plane: string;
    traceBorder: string;
    traceCopper: string;
    swatch: string;
    label: { fr: string; ar: string; en: string };
  }
> = {
  green: {
    maskTop: '#2fa067',
    maskMid: '#258d59',
    maskBot: '#1e754a',
    fr4Side: '#b7cbb0',
    bottomTrace: '#165e3a',
    plane: '#218050',
    traceBorder: '#124a2e',
    traceCopper: '#47b87e',
    swatch: '#258d59',
    label: { fr: 'Vert', ar: 'أخضر', en: 'Green' },
  },
  black: {
    maskTop: '#2a2f36',
    maskMid: '#1e2228',
    maskBot: '#15181c',
    fr4Side: '#c9b88c',
    bottomTrace: '#363d47',
    plane: '#262b32',
    traceBorder: '#0d0f12',
    traceCopper: '#b89440',
    swatch: '#1e2228',
    label: { fr: 'Noir ENIG', ar: 'أسود ENIG', en: 'Black ENIG' },
  },
  blue: {
    maskTop: '#1d75b8',
    maskMid: '#155d96',
    maskBot: '#104978',
    fr4Side: '#c0cfdc',
    bottomTrace: '#0f4775',
    plane: '#1864a0',
    traceBorder: '#0c3558',
    traceCopper: '#4da3e3',
    swatch: '#155d96',
    label: { fr: 'Blueprint', ar: 'أزرق', en: 'Blueprint' },
  },
};

const FINISH_KEY = 'pcb-finish-v1';
const finishListeners = new Set<(f: PcbFinish) => void>();
function readFinish(): PcbFinish {
  try {
    const f = localStorage.getItem(FINISH_KEY);
    if (f === 'green' || f === 'black' || f === 'blue') return f;
  } catch {
    /* stockage indisponible */
  }
  return 'green';
}
function usePcbFinish(): [PcbFinish, (f: PcbFinish) => void] {
  const [finish, setFinishState] = useState<PcbFinish>(() => readFinish());
  useEffect(() => {
    const onChange = (next: PcbFinish) => setFinishState(next);
    finishListeners.add(onChange);
    return () => {
      finishListeners.delete(onChange);
    };
  }, []);
  const setFinish = (next: PcbFinish) => {
    try {
      localStorage.setItem(FINISH_KEY, next);
    } catch {
      /* stockage indisponible */
    }
    finishListeners.forEach((fn) => fn(next));
  };
  return [finish, setFinish];
}

/** Distance point ↔ segment en mm (pour la sonde multimètre). */
function distToSeg(px: number, py: number, a: Pt, b: Pt): number {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len2 = dx * dx + dy * dy;
  if (len2 === 0) return Math.hypot(px - a[0], py - a[1]);
  const t = clamp(((px - a[0]) * dx + (py - a[1]) * dy) / len2, 0, 1);
  return Math.hypot(px - (a[0] + t * dx), py - (a[1] + t * dy));
}

function fmtProbeVoltage(v: number, ac: boolean): string {
  const abs = Math.abs(v);
  const str = abs >= 100 ? v.toFixed(0) : abs >= 10 ? v.toFixed(1) : v.toFixed(2);
  return `${str} V${ac ? '~' : ''}`;
}

/** Exporte le SVG PCB autonome (styles CSS intégrés) en SVG ou PNG HiDPI. */
function exportPcbSvgOrPng(svgEl: SVGSVGElement | null, tag: string, format: 'svg' | 'png') {
  if (!svgEl) return;
  const clone = svgEl.cloneNode(true) as SVGSVGElement;
  const isDark = document.documentElement.classList.contains('dark');
  const styleEl = document.createElementNS('http://www.w3.org/2000/svg', 'style');
  styleEl.textContent = `
    .pcb-ink { stroke: ${isDark ? '#071525' : '#0f2d46'}; stroke-width: 0.95; stroke-linejoin: round; stroke-linecap: round; }
    .pcb-drop-shadow { fill: ${isDark ? '#020b16' : '#005892'}; opacity: ${isDark ? 0.45 : 0.14}; }
    .pcb-leader { stroke: ${isDark ? '#bae6fd' : '#0f2d46'}; stroke-width: 1.15; opacity: 0.75; }
    .pcb-callout-box { fill: ${isDark ? '#0d2238' : '#ffffff'}; fill-opacity: 0.96; }
    .pcb-callout-text { fill: ${isDark ? '#f8fafc' : '#0f2d46'}; }
    .pcb-source-pill-dc { fill: ${isDark ? '#0d2238' : '#ffffff'}; fill-opacity: 0.96; stroke: ${isDark ? '#38bdf8' : '#0078bf'}; }
    .pcb-source-text-dc { fill: ${isDark ? '#e0f2fe' : '#004e82'}; }
    .pcb-source-pill-ac { fill: ${isDark ? '#3b1c06' : '#fffbeb'}; fill-opacity: 0.96; stroke: ${isDark ? '#f59e0b' : '#d97706'}; }
    .pcb-source-text-ac { fill: ${isDark ? '#fde68a' : '#92400e'}; }
  `;
  clone.insertBefore(styleEl, clone.firstChild);
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  clone.setAttribute('width', String(VIEW.w));
  clone.setAttribute('height', String(VIEW.h));
  // Fond discret autonome pour lisibilité sur papier/diapositive
  const bg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  bg.setAttribute('x', '0');
  bg.setAttribute('y', '0');
  bg.setAttribute('width', String(VIEW.w));
  bg.setAttribute('height', String(VIEW.h));
  bg.setAttribute('fill', isDark ? '#102438' : '#edf4f7');
  clone.insertBefore(bg, styleEl.nextSibling);

  const safeName = (tag || 'pcb-board').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'pcb-board';
  const serialized = new XMLSerializer().serializeToString(clone);
  const blob = new Blob([serialized], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  if (format === 'svg') {
    const a = document.createElement('a');
    a.href = url;
    a.download = `${safeName}.svg`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return;
  }

  const img = new Image();
  img.onload = () => {
    const scale = 2;
    const canvas = document.createElement('canvas');
    canvas.width = VIEW.w * scale;
    canvas.height = VIEW.h * scale;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = isDark ? '#102438' : '#edf4f7';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      canvas.toBlob((pngBlob) => {
        if (!pngBlob) return;
        const pUrl = URL.createObjectURL(pngBlob);
        const a = document.createElement('a');
        a.href = pUrl;
        a.download = `${safeName}.png`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(pUrl), 1000);
      }, 'image/png');
    }
    URL.revokeObjectURL(url);
  };
  img.onerror = () => URL.revokeObjectURL(url);
  img.src = url;
}

// ---------------------------------------------------------------- component
const ELEV_MIN = 15;
const ELEV_MAX = 80;
const SPEEDS = [0, 0.25, 0.5, 1, 2, 4];
const wrapYaw = (y: number) => ((((y + 180) % 360) + 360) % 360) - 180;
type PcbViewPrefs = { yaw: number; elev: number; speed: number };
const PREF_KEY = 'pcb-view-v1';
/** Préférences de vue partagées par toutes les cartes (et mémorisées dans le navigateur). */
function usePcbViewPrefs() {
  const [v, setV] = useState<PcbViewPrefs>(() => {
    try {
      const o = JSON.parse(localStorage.getItem(PREF_KEY) ?? 'null');
      if (o && typeof o.yaw === 'number' && typeof o.elev === 'number' && SPEEDS.includes(o.speed)) return { yaw: wrapYaw(o.yaw), elev: clamp(o.elev, ELEV_MIN, ELEV_MAX), speed: o.speed };
    } catch {
      /* stockage indisponible */
    }
    return { ...PCB_VIEW_DEFAULT };
  });
  useEffect(() => {
    const t = setTimeout(() => {
      try {
        localStorage.setItem(PREF_KEY, JSON.stringify(v));
      } catch {
        /* stockage indisponible */
      }
    }, 250);
    return () => clearTimeout(t);
  }, [v]);
  return [v, setV] as const;
}

/** Vue 2D de dessus : même carte, mêmes composants, caméra à la verticale. */
const PcbTopContext = createContext(false);
export const PcbTopView: React.FC<{ children: React.ReactNode }> = ({ children }) => <PcbTopContext.Provider value>{children}</PcbTopContext.Provider>;

type ProbeReading = {
  sx: number;
  sy: number;
  kind: 'net' | 'callout';
  voltage?: number;
  vNorm?: number;
  ac?: boolean;
  flow?: number;
  rev?: boolean;
  label?: string;
  color: string;
};

export interface PcbFrameProps {
  lang: Lang;
  /** Remplit la carte et renvoie la légende. */
  build: (b: Pcb) => string;
  /** Texte de l'extrémité haute de l'échelle de tension (ex. « 12 V »). */
  umax: string;
  /** Marquage sérigraphié du coin de la carte. */
  tag: string;
  /** Active la sonde multimètre par défaut (utile en mode Dépannage). */
  defaultProbe?: boolean;
}

export const PcbFrame: React.FC<PcbFrameProps> = ({ lang, build, umax, tag, defaultProbe = false }) => {
  const gid = `pcb${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [showV, setShowV] = useState(true);
  const [showI, setShowI] = useState(true);
  const [view, setView] = usePcbViewPrefs();
  const [finish, setFinish] = usePcbFinish();
  const pal = PCB_FINISHES[finish];
  const top = useContext(PcbTopContext);
  const [bodies, setBodies] = useState(true);
  const [spin, setSpin] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [fullscreen, setFullscreen] = useState(false);
  const [probeOn, setProbeOn] = useState(defaultProbe);
  const [probeLock, setProbeLock] = useState<ProbeReading | null>(null);
  const [probeHover, setProbeHover] = useState<ProbeReading | null>(null);
  const drag = useRef<{ x: number; y: number; yaw: number; elev: number } | null>(null);
  const uMaxNum = Math.abs(parseSi(umax)) || 1;
  const activeProbe = probeLock ?? probeHover;
  const vbW = VIEW.w / zoom;
  const vbH = VIEW.h / zoom;
  const vbX = (VIEW.w - vbW) / 2;
  const vbY = (VIEW.h - vbH) / 2;

  // Escape libère la mesure figée ou quitte le plein écran
  useEffect(() => {
    if (!probeOn && !fullscreen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (probeLock) setProbeLock(null);
        else if (fullscreen) setFullscreen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [probeOn, probeLock, fullscreen]);

  // pivot automatique (plateau tournant), à la vitesse d'animation choisie
  useEffect(() => {
    if (top || !spin || view.speed === 0) return;
    let raf = 0;
    let last = performance.now();
    const tick = (t: number) => {
      const dt = Math.min(0.1, (t - last) / 1000);
      if (dt >= 1 / 30) {
        last = t;
        setView((v) => ({ ...v, yaw: wrapYaw(v.yaw + 24 * v.speed * dt) }));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [top, spin, view.speed, setView]);

  // vue de dessus : on annule le pivot par défaut (−16°) et l'œil est à la verticale
  if (top) setPcbTopView(view.speed);
  else setPcbView(view.yaw, view.elev, view.speed);
  const sp = view.speed;
  const animStyle = (base: number): React.CSSProperties => (sp > 0 ? { animationDuration: `${(base / sp).toFixed(2)}s` } : { animationPlayState: 'paused' });

  const b = new Pcb(gid);
  const caption = build(b);

  const sampleProbe = (clientX: number, clientY: number, el: SVGSVGElement): ProbeReading | null => {
    const r = el.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return null;
    const sx = vbX + ((clientX - r.left) / r.width) * vbW;
    const sy = vbY + ((clientY - r.top) / r.height) * vbH;
    // 1. Priorité aux points de mesure (callouts)
    let bestCo: { dist: number; item: ProbeReading } | null = null;
    for (const c of b.callouts) {
      const [ax, ay] = proj(c.at[0], c.at[1], c.at[2]);
      const d = Math.hypot(sx - ax, sy - ay);
      if (d < 22 && (!bestCo || d < bestCo.dist)) {
        bestCo = { dist: d, item: { sx: ax, sy: ay, kind: 'callout', label: c.text, color: c.color } };
      }
    }
    if (bestCo) return bestCo.item;
    // 2. Sinon projection inverse (écran → plan PCB z=0) et recherche de piste
    const u = (sx - OX) / S;
    const v = (sy - OY) / (S * K);
    const bx = u * CO + v * SI;
    const by = -u * SI + v * CO;
    let bestNet: { dist: number; item: ProbeReading } | null = null;
    for (const n of b.nets) {
      for (const poly of [...n.paths, ...(n.bottom ?? [])]) {
        for (let i = 0; i < poly.length - 1; i++) {
          const d = distToSeg(bx, by, poly[i], poly[i + 1]);
          if (d < 3.6 && (!bestNet || d < bestNet.dist)) {
            bestNet = {
              dist: d,
              item: {
                sx,
                sy,
                kind: 'net',
                voltage: n.v * uMaxNum,
                vNorm: clamp(n.v, 0, 1),
                ac: Boolean(n.ac),
                flow: clamp(n.flow ?? 0, 0, 1),
                rev: Boolean(n.rev),
                color: voltColor(n.v),
              },
            };
          }
        }
      }
    }
    return bestNet ? bestNet.item : null;
  };

  const onPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (probeOn) {
      const hit = sampleProbe(e.clientX, e.clientY, e.currentTarget);
      if (hit) setProbeLock((prev) => (prev && Math.hypot(prev.sx - hit.sx, prev.sy - hit.sy) < 10 ? null : hit));
      else setProbeLock(null);
      return;
    }
    if (top) return;
    drag.current = { x: e.clientX, y: e.clientY, yaw: view.yaw, elev: view.elev };
    (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
    setSpin(false);
  };
  const onPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (probeOn) {
      setProbeHover(sampleProbe(e.clientX, e.clientY, e.currentTarget));
      return;
    }
    const d = drag.current;
    if (!d) return;
    const r = (e.currentTarget as Element).getBoundingClientRect();
    const k = 900 / Math.max(1, r.width);
    setView((v) => ({ ...v, yaw: wrapYaw(d.yaw + (e.clientX - d.x) * k * 0.4), elev: clamp(d.elev - (e.clientY - d.y) * k * 0.25, ELEV_MIN, ELEV_MAX) }));
  };
  const onPointerUp = () => {
    drag.current = null;
  };

  const parts = [...b.parts].sort((a, c) => a.d - c.d);
  const tagRect: Rect = [3.6, BH - 5.2, 4 + 0.62 * 2.4 * tag.length, BH - 2];
  const holeRects: Rect[] = [3.5, BW - 3.5].flatMap((hx) => [3.5, BH - 3.5].map((hy): Rect => [hx - 2.7, hy - 2.7, hx + 2.7, hy + 2.7]));
  const bubbles: Rect[] = [];
  if (top) {
    const mm = (x0: number, y0: number, x1: number, y1: number): Rect => [(x0 - OX) / S, (y0 - OY) / S, (x1 - OX) / S, (y1 - OY) / S];
    for (const c of b.callouts) {
      const [ax, ay] = proj(c.at[0], c.at[1], c.at[2]);
      const tx = clamp(ax + c.dx, 8, VIEW.w - 8);
      const ty = clamp(ay + c.dy, 14, VIEW.h - 14);
      const w = 14 + c.text.length * 7.1;
      const rx = clamp(c.dx < 0 ? tx - w : tx, 4, VIEW.w - w - 4);
      bubbles.push(mm(rx, ty - 12, rx + w, ty + 12));
    }
    for (const sm of b.sources) {
      const [cx, cy] = proj(sm.at[0], sm.at[1], sm.at[2]);
      const w = 18 + (sm.label.length + 5) * 8.6;
      const y0 = sm.below ? cy + 22 : cy - 50;
      bubbles.push(mm(cx - w / 2, y0, cx + w / 2, y0 + 24));
      if (!sm.small)
        for (const pn of sm.pins) {
          const [qx, qy] = proj(pn.at[0], pn.at[1], pn.at[2]);
          bubbles.push(mm(qx - 10, qy - 10, qx + 10, qy + 10));
        }
    }
  }
  const silkText = placeSilk(b.texts, b.parts, [tagRect, ...holeRects, ...b.keepout, ...bubbles]).map((t, i) => (
    <text key={`st${i}`} x={t.x} y={t.y} fontSize={t.size} textAnchor={t.anchor} fill={t.color} fontWeight={700} fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace" opacity={0.92}>
      {t.t}
    </text>
  ));
  const boardCorners: Pt[] = [
    [0, 0],
    [BW, 0],
    [BW, BH],
    [0, BH],
  ];
  const holes: Pt[] = [
    [3.5, 3.5],
    [BW - 3.5, 3.5],
    [3.5, BH - 3.5],
    [BW - 3.5, BH - 3.5],
  ];
  const dPath = (a: Pt[]) => a.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(2)},${y.toFixed(2)}`).join(' ');

  const btnBase = 'px-2.5 py-1 border text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap';
  const btnOff = 'border-[#0078BF]/35 dark:border-sky-400/35 bg-white dark:bg-[#0d1b2c] text-[#004e82] dark:text-sky-200 hover:border-[#0078BF] dark:hover:border-sky-400';
  const btnBlue = 'border-[#0078BF] bg-[#0078BF] text-[#FAF8F2] dark:border-sky-400 dark:bg-sky-500 dark:text-slate-950';
  const btnGreen = 'border-[#00875A] bg-[#00875A] text-[#FAF8F2] dark:border-emerald-400 dark:bg-emerald-500 dark:text-slate-950';
  const btnAlert = 'border-rose-600 bg-rose-600 text-white dark:border-rose-400 dark:bg-rose-500 dark:text-slate-950';

  const onWheel = (e: React.WheelEvent<SVGSVGElement>) => {
    if (!e.ctrlKey && !e.metaKey && !fullscreen) return;
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.15 : -0.15;
    setZoom((z) => clamp(+(z + delta).toFixed(2), 0.75, 2.5));
  };

  return (
    <>
      {fullscreen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/65 backdrop-blur-xs"
          onClick={() => setFullscreen(false)}
          aria-hidden="true"
        />
      )}
      <div
        className={`pcb-stage overflow-hidden ${
          fullscreen
            ? 'fixed inset-3 sm:inset-5 z-50 flex flex-col border-[1.5px] border-[#0078BF] dark:border-sky-400 shadow-[6px_6px_0_#00875A] dark:shadow-[6px_6px_0_#34d399]'
            : 'relative border-[1.5px] border-[#0078BF]/55 dark:border-sky-400/45'
        }`}
      >
        {/* Lecture flottante de la sonde multimètre */}
        {probeOn && (
          <div
            className="absolute top-3 end-3 z-10 min-w-[200px] max-w-[260px] border-[1.5px] border-[#0078BF] dark:border-sky-400 bg-[#FAF8F2]/95 dark:bg-[#09131f]/95 backdrop-blur-sm px-3 py-2 shadow-[3px_3px_0_#00875A] dark:shadow-[3px_3px_0_#34d399] text-[11px] font-mono-num"
            dir="ltr"
          >
            <div className="flex items-center justify-between gap-2 pb-1 mb-1 border-b border-[#0078BF]/25 dark:border-sky-400/25">
            <span className="font-bold text-[#004e82] dark:text-sky-300 uppercase tracking-wider">
              {tr(lang, 'Sonde DMM', 'مسبار DMM', 'DMM Probe')}
            </span>
            <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
              {probeLock ? tr(lang, 'FIGÉ', 'مجمّد', 'HOLD') : tr(lang, 'LIVE', 'مباشر', 'LIVE')}
            </span>
          </div>
          {activeProbe ? (
            activeProbe.kind === 'callout' ? (
              <div className="flex flex-col gap-1">
                <div className="text-xs font-extrabold text-slate-900 dark:text-slate-100">{activeProbe.label}</div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400">
                  {probeLock
                    ? tr(lang, 'Clic ou Échap pour libérer', 'انقر أو Esc للتحرير', 'Click or Esc to release')
                    : tr(lang, 'Cliquer pour figer la mesure', 'انقر لتجميد القياس', 'Click to hold reading')}
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-1">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-base font-extrabold tabular-nums" style={{ color: activeProbe.color }}>
                    {fmtProbeVoltage(activeProbe.voltage ?? 0, Boolean(activeProbe.ac))}
                  </span>
                  <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300">
                    {activeProbe.ac ? 'AC ∿' : 'DC ⎓'} · {Math.round((activeProbe.vNorm ?? 0) * 100)}%
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-slate-600 dark:text-slate-300">
                  <span>I</span>
                  <div className="flex-1 h-1.5 bg-slate-200 dark:bg-slate-700 overflow-hidden">
                    <div className="h-full bg-amber-500" style={{ width: `${Math.round((activeProbe.flow ?? 0) * 100)}%` }} />
                  </div>
                  <span>{activeProbe.ac ? '∿' : (activeProbe.flow ?? 0) < 0.02 ? '0' : activeProbe.rev ? '←' : '→'}</span>
                </div>
              </div>
            )
          ) : (
            <div className="text-[10px] text-slate-500 dark:text-slate-400 leading-snug">
              {tr(lang, 'Survolez une piste ou un point de mesure.', 'مرّر فوق مسار أو نقطة قياس.', 'Hover any trace or test point.')}
            </div>
          )}
        </div>
      )}

      <svg
        ref={svgRef}
        viewBox={`${vbX.toFixed(1)} ${vbY.toFixed(1)} ${vbW.toFixed(1)} ${vbH.toFixed(1)}`}
        className={`w-full select-none ${fullscreen ? 'flex-1 min-h-0' : ''} ${probeOn ? 'cursor-crosshair' : top ? '' : 'cursor-grab active:cursor-grabbing'}`}
        style={{ touchAction: 'none' }}
        direction="ltr"
        role="img"
        aria-label={caption}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerLeave={() => probeOn && setProbeHover(null)}
        onWheel={onWheel}
        onDoubleClick={() => !top && !probeOn && setView((v) => ({ ...v, yaw: 0, elev: PCB_VIEW_DEFAULT.elev }))}
      >
        <defs>
          <linearGradient id={`${gid}-mask`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={pal.maskTop} />
            <stop offset="0.55" stopColor={pal.maskMid} />
            <stop offset="1" stopColor={pal.maskBot} />
          </linearGradient>
          <linearGradient id={`${gid}-gold`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fde68a" />
            <stop offset="0.5" stopColor="#d4a440" />
            <stop offset="1" stopColor="#a87b23" />
          </linearGradient>
          <radialGradient id={`${gid}-alu`} cx="0.35" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#f8fafc" />
            <stop offset="0.6" stopColor="#cbd5e1" />
            <stop offset="1" stopColor="#64748b" />
          </radialGradient>
          <linearGradient id={`${gid}-sleeveBlue`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#0b1633" />
            <stop offset="0.3" stopColor="#2c4a94" />
            <stop offset="0.55" stopColor="#13285e" />
            <stop offset="1" stopColor="#060c1d" />
          </linearGradient>
          <linearGradient id={`${gid}-sleeveBlack`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#050505" />
            <stop offset="0.3" stopColor="#3f3f46" />
            <stop offset="0.55" stopColor="#18181b" />
            <stop offset="1" stopColor="#020202" />
          </linearGradient>
          <linearGradient id={`${gid}-copper`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#451a03" />
            <stop offset="0.3" stopColor="#d97706" />
            <stop offset="0.55" stopColor="#92400e" />
            <stop offset="1" stopColor="#2a1002" />
          </linearGradient>
          <linearGradient id={`${gid}-steel`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#334155" />
            <stop offset="0.3" stopColor="#e2e8f0" />
            <stop offset="0.6" stopColor="#94a3b8" />
            <stop offset="1" stopColor="#1e293b" />
          </linearGradient>
          <filter id={`${gid}-glowS`} x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
          <filter id={`${gid}-glowF`} filterUnits="userSpaceOnUse" x={-10} y={-10} width={BW + 20} height={BH + 20}>
            <feGaussianBlur stdDeviation="0.5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* ombre portée nette (style manuel technique / Riso) */}
        {!top && <polygon points={pts(boardCorners.map(([x, y]) => { const q = proj(x, y, -1.6); return [q[0] + 10, q[1] + 14] as Pt; }))} className="pcb-drop-shadow" />}

        {/* tranche de la carte FR-4 (1,6 mm) */}
        <Box3D gid={gid} b={{ x: BW / 2, y: BH / 2, w: BW, l: BH, h: 1.6, z: -1.6, side: pal.fr4Side, top: pal.maskTop }} />

        {/* plan de la carte */}
        <g transform={flat(0)}>
          <polygon points={pts(boardCorners)} fill={`url(#${gid}-mask)`} stroke="#0f2d46" strokeWidth={0.28} />
          {/* zones fonctionnelles & barrières d'isolement (sous les pistes et les boîtiers) */}
          {b.underlay}
          {/* pistes du dessous (vues à travers le vernis) */}
          {b.nets.flatMap((n, i) => (n.bottom ?? []).map((a, k) => <path key={`bt${i}-${k}`} d={dPath(a)} fill="none" stroke={pal.bottomTrace} strokeWidth={1.4} strokeLinecap="round" strokeDasharray="0.1 0" />))}
          {/* plan de masse hachuré discret */}
          <rect x={2} y={56} width={BW - 4} height={6} fill={pal.plane} opacity={0.55} rx={0.6} />
          {/* cuivre sous vernis */}
          {b.nets.flatMap((n, i) =>
            n.paths.map((a, k) => (
              <g key={`n${i}-${k}`}>
                <path d={dPath(a)} fill="none" stroke={pal.traceBorder} strokeWidth={(n.w ?? 1.3) + 0.5} strokeLinecap="round" strokeLinejoin="round" />
                <path d={dPath(a)} fill="none" stroke={pal.traceCopper} strokeWidth={n.w ?? 1.3} strokeLinecap="round" strokeLinejoin="round" />
              </g>
            ))
          )}
          {/* tension : coloration des pistes */}
          {showV &&
            b.nets.flatMap((n, i) =>
              [...n.paths, ...(n.bottom ?? [])].map((a, k) => (
                <path
                  key={`v${i}-${k}`}
                  d={dPath(a)}
                  fill="none"
                  stroke={voltColor(n.v)}
                  strokeWidth={(n.w ?? 1.3) * 0.85}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity={0.85}
                  className={n.ac ? 'pcb-ac-pulse' : undefined}
                  style={n.ac ? animStyle(1.6) : undefined}
                  filter={`url(#${gid}-glowF)`}
                />
              ))
            )}
          {/* trous de fixation */}
          {holes.map(([x, y]) => (
            <g key={`h${x}${y}`}>
              <circle cx={x} cy={y} r={2.6} fill={`url(#${gid}-gold)`} stroke="#0f2d46" strokeWidth={0.22} />
              <circle cx={x} cy={y} r={1.6} fill="#0f2d46" />
            </g>
          ))}
          {b.pads}
          {b.vias.map(([x, y]) => (
            <g key={`via${x}${y}`}>
              <circle cx={x} cy={y} r={0.75} fill={`url(#${gid}-gold)`} stroke="#0f2d46" strokeWidth={0.14} />
              <circle cx={x} cy={y} r={0.3} fill="#0f2d46" />
            </g>
          ))}
          {/* courant : impulsions animées */}
          {showI &&
            b.nets.flatMap((n, i) =>
              (n.flow ?? 0) > 0.01
                ? [...n.paths, ...(n.bottom ?? [])].map((a, k) => (
                    <path
                      key={`f${i}-${k}`}
                      d={dPath(a)}
                      fill="none"
                      stroke="#fef08a"
                      strokeWidth={0.9}
                      strokeLinecap="round"
                      strokeDasharray="1.2 4.8"
                      filter={`url(#${gid}-glowF)`}
                      className={n.ac ? 'cap-flow-ac' : n.rev ? 'ind-flow-rev' : 'ind-flow'}
                      style={{ ...animStyle(n.ac ? 1.6 : Math.max(0.5, 3.2 - 2.6 * Math.min(1, n.flow ?? 0))), opacity: 0.45 + 0.55 * Math.min(1, n.flow ?? 0) }}
                    />
                  ))
                : []
            )}
          {!top && b.silk}
          {!top && silkText}
          <text x={4} y={BH - 2.6} fontSize={2.4} fill="#f8fafc" fontWeight={700} fontFamily="ui-monospace, monospace" opacity={0.9}>
            {tag}
          </text>
        </g>

        {bodies && parts.map((pp) => pp.el)}
        {bodies && b.glows}
        {/* vue de dessus : sérigraphie (contours + repères) au-dessus des boîtiers, cernée pour rester lisible */}
        {top && (
          <g transform={flat(0)} stroke="#052e16" strokeWidth={0.5} style={{ paintOrder: 'stroke' }} pointerEvents="none" data-silk="">
            {b.silk}
            {silkText}
          </g>
        )}
        {/* Étiquettes de zones posées sur la PCB elle-même (toujours lisibles au-dessus des boîtiers 3D et en vue 2D) */}
        {b.zoneTags.length > 0 && (
          <g pointerEvents="none" data-zone-tags="">
            {b.zoneTags.map((zt, idx) => {
              const ax = zt.x + zt.w / 2;
              const ay = zt.pos === 'bottom' ? zt.y + zt.h - 1.1 : zt.y + 1.1;
              const [px, py] = proj(ax, ay, 0);
              const fSize = zt.active ? 9.8 : 8.6;
              const textW = zt.label.length * (zt.active ? 6.0 : 5.3) + 14;
              const tagH = zt.active ? 17 : 15;
              const tagY = py - tagH / 2;
              return (
                <g key={`zt${idx}`} opacity={zt.dim ? 0.36 : 1}>
                  <rect
                    x={px - textW / 2}
                    y={tagY}
                    width={textW}
                    height={tagH}
                    rx={2.5}
                    fill={zt.active ? zt.color : '#0f172a'}
                    fillOpacity={zt.active ? 0.96 : 0.88}
                    stroke={zt.color}
                    strokeWidth={zt.active ? 1.8 : 1.05}
                  />
                  <rect
                    x={px - textW / 2 + 3.5}
                    y={tagY + (tagH - 5.5) / 2}
                    width={4.2}
                    height={5.5}
                    rx={0.8}
                    fill={zt.active ? '#0f172a' : zt.color}
                  />
                  <text
                    x={px + 2.8}
                    y={tagY + tagH / 2 + 3.0}
                    textAnchor="middle"
                    fontSize={fSize}
                    fontWeight={800}
                    fill={zt.active ? '#0f172a' : '#f8fafc'}
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    letterSpacing="0.03em"
                  >
                    {zt.label}
                  </text>
                </g>
              );
            })}
          </g>
        )}

        {/* bornes d'alimentation : polarité + nature de la tension */}
        {b.sources.map((sm, i) => {
          const [cx, cy] = proj(sm.at[0], sm.at[1], sm.at[2]);
          const ac = sm.kind !== 'dc';
          const sTag = `${sm.kind === 'ac' ? 'AC ∿' : sm.kind === 'mix' ? 'DC+AC' : 'DC ⎓'}${sm.label ? ` ${sm.label}` : ''}`;
          const w = 18 + sTag.length * 8.6;
          return (
            <g key={`s${i}`} pointerEvents="none">
              <rect x={cx - w / 2} y={sm.below ? cy + 22 : cy - 50} width={w} height={24} rx={3} className={ac ? 'pcb-source-pill-ac' : 'pcb-source-pill-dc'} strokeWidth={1.5} />
              <text x={cx} y={sm.below ? cy + 39 : cy - 33} textAnchor="middle" fontSize={14.5} fontWeight={700} className={ac ? 'pcb-source-text-ac' : 'pcb-source-text-dc'} fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace">
                {sTag}
              </text>
              {sm.pins.map((pn, k) => {
                const [qx, qy] = proj(pn.at[0], pn.at[1], pn.at[2]);
                const px = sm.small ? qx - 22 - (sm.pins.length - 1 - k) * 16 : qx;
                const py = sm.small ? cy - 8 + (k - (sm.pins.length - 1) / 2) * 4 : qy;
                const pos = pn.txt === '+';
                const neg = pn.txt === '−' || pn.txt === '-';
                const fill = pos ? '#dc2626' : neg ? '#0f2d46' : ac ? '#b45309' : '#334155';
                return (
                  <g key={k}>
                    {sm.small && <line x1={px} y1={py} x2={qx} y2={qy} stroke="#0f2d46" strokeWidth={1} opacity={0.8} />}
                    <circle cx={px} cy={py} r={sm.small ? 6.5 : 9.5} fill={fill} stroke="#f8fafc" strokeWidth={1.6} />
                    <text x={px} y={py + (sm.small ? 3.4 : pos || neg ? 6 : 4.6)} textAnchor="middle" fontSize={sm.small ? 9.5 : pos || neg ? 18 : 12.5} fontWeight={800} fill="#fff" fontFamily="ui-sans-serif, system-ui, sans-serif">
                      {pn.txt}
                    </text>
                  </g>
                );
              })}
            </g>
          );
        })}

        {/* étiquettes de mesure */}
        {b.callouts.map((c, i) => {
          const [ax, ay] = proj(c.at[0], c.at[1], c.at[2]);
          const tx = clamp(ax + c.dx, 8, VIEW.w - 8);
          const ty = clamp(ay + c.dy, 14, VIEW.h - 14);
          const w = 14 + c.text.length * 7.1;
          const left = c.dx < 0;
          const rx = clamp(left ? tx - w : tx, 4, VIEW.w - w - 4);
          return (
            <g key={`c${i}`}>
              <line x1={ax} y1={ay} x2={left ? rx + w : rx} y2={ty} className="pcb-leader" />
              <circle cx={ax} cy={ay} r={2.8} fill={c.color} stroke="#0f2d46" strokeWidth={1.1} />
              <rect x={rx} y={ty - 12} width={w} height={24} rx={3} className="pcb-callout-box" stroke={c.color} strokeWidth={1.6} />
              <text x={rx + w / 2} y={ty + 4.5} textAnchor="middle" fontSize={12.5} fontWeight={700} className="pcb-callout-text" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace">
                {c.text}
              </text>
            </g>
          );
        })}

        {/* pointe de touche de la sonde multimètre */}
        {probeOn && activeProbe && (
          <g pointerEvents="none">
            <circle cx={activeProbe.sx} cy={activeProbe.sy} r={10} fill="none" stroke="#ef4444" strokeWidth={2} opacity={0.9} />
            <circle cx={activeProbe.sx} cy={activeProbe.sy} r={3.5} fill="#ef4444" stroke="#ffffff" strokeWidth={1.2} />
            <line x1={activeProbe.sx + 2} y1={activeProbe.sy - 2} x2={activeProbe.sx + 26} y2={activeProbe.sy - 30} stroke="#0f2d46" strokeWidth={5} strokeLinecap="round" />
            <line x1={activeProbe.sx + 2} y1={activeProbe.sy - 2} x2={activeProbe.sx + 26} y2={activeProbe.sy - 30} stroke="#dc2626" strokeWidth={3} strokeLinecap="round" />
          </g>
        )}
      </svg>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 px-3 py-2 border-t border-[#0078BF]/35 dark:border-sky-400/35 bg-[#FAF8F2]/95 dark:bg-[#0b1827]/95 text-[11px] text-[#004e82] dark:text-sky-200">
        {top ? (
          <span className="font-bold font-mono-num uppercase tracking-wider text-[10px]">
            {tr(lang, 'Vue 2D de dessus', 'عرض علوي 2D', '2D top view')}
          </span>
        ) : (
          <>
            <label className="flex items-center gap-1.5">
              <span className="font-bold">{tr(lang, 'Pivot', 'تدوير', 'Pivot')}</span>
              <button type="button" aria-label={tr(lang, 'Pivoter à gauche', 'تدوير لليسار', 'Rotate left')} onClick={() => setView((v) => ({ ...v, yaw: wrapYaw(v.yaw - 15) }))} className={`px-1.5 py-0.5 border font-bold cursor-pointer ${btnOff}`}>⟲</button>
              <input type="range" min={-180} max={180} step={1} value={Math.round(view.yaw)} onChange={(e) => setView((v) => ({ ...v, yaw: +e.target.value }))} className="w-24 accent-[#0078BF] dark:accent-sky-400" aria-label={tr(lang, 'Angle de pivot', 'زاوية التدوير', 'Pivot angle')} />
              <button type="button" aria-label={tr(lang, 'Pivoter à droite', 'تدوير لليمين', 'Rotate right')} onClick={() => setView((v) => ({ ...v, yaw: wrapYaw(v.yaw + 15) }))} className={`px-1.5 py-0.5 border font-bold cursor-pointer ${btnOff}`}>⟳</button>
              <span className="w-9 font-mono-num tabular-nums text-end" dir="ltr">{Math.round(view.yaw)}°</span>
            </label>
            <label className="flex items-center gap-1.5">
              <span className="font-bold">{tr(lang, 'Inclinaison', 'الميل', 'Tilt')}</span>
              <input type="range" min={ELEV_MIN} max={ELEV_MAX} step={1} value={Math.round(view.elev)} onChange={(e) => setView((v) => ({ ...v, elev: +e.target.value }))} className="w-20 accent-[#0078BF] dark:accent-sky-400" aria-label={tr(lang, 'Inclinaison', 'الميل', 'Tilt')} />
              <span className="w-7 font-mono-num tabular-nums" dir="ltr">{Math.round(view.elev)}°</span>
            </label>
            <button type="button" onClick={() => setSpin((v) => !v)} className={`${btnBase} ${spin ? btnGreen : btnOff}`}>
              {tr(lang, 'Rotation auto', 'دوران تلقائي', 'Auto-rotate')}
            </button>
          </>
        )}

        <div className="flex items-center gap-1" role="group" aria-label={tr(lang, "Vitesse de l'animation", 'سرعة الحركة', 'Animation speed')}>
          <span className="font-bold me-1">{tr(lang, 'Vitesse', 'السرعة', 'Speed')}</span>
          {SPEEDS.map((v) => (
            <button key={v} type="button" onClick={() => setView((o) => ({ ...o, speed: v }))} className={`px-1.5 py-0.5 border font-mono-num font-bold cursor-pointer tabular-nums ${view.speed === v ? btnBlue : btnOff}`} dir="ltr">
              {v === 0 ? '⏸' : `×${v}`}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1" role="group" aria-label={tr(lang, 'Zoom', 'تكبير', 'Zoom')}>
          <button
            type="button"
            onClick={() => setZoom((z) => clamp(+(z - 0.25).toFixed(2), 0.75, 2.5))}
            aria-label={tr(lang, 'Zoom arrière', 'تصغير', 'Zoom out')}
            className={`px-2 py-0.5 border font-mono-num font-bold cursor-pointer ${btnOff}`}
          >
            −
          </button>
          <button
            type="button"
            onClick={() => setZoom(1)}
            title={tr(lang, 'Réinitialiser le zoom', 'إعادة ضبط التكبير', 'Reset zoom')}
            className={`px-1.5 py-0.5 border font-mono-num font-bold cursor-pointer tabular-nums ${zoom !== 1 ? btnBlue : btnOff}`}
            dir="ltr"
          >
            {Math.round(zoom * 100)}%
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => clamp(+(z + 0.25).toFixed(2), 0.75, 2.5))}
            aria-label={tr(lang, 'Zoom avant', 'تكبير', 'Zoom in')}
            className={`px-2 py-0.5 border font-mono-num font-bold cursor-pointer ${btnOff}`}
          >
            +
          </button>
        </div>

        {!top && (
          <button type="button" onClick={() => { setSpin(false); setZoom(1); setView({ ...PCB_VIEW_DEFAULT }); }} className={`${btnBase} ${btnOff}`}>
            {tr(lang, 'Vue défaut', 'العرض الافتراضي', 'Reset view')}
          </button>
        )}

        <button
          type="button"
          onClick={() => setFullscreen((f) => !f)}
          className={`${btnBase} ms-auto ${fullscreen ? btnBlue : btnOff}`}
        >
          {fullscreen ? tr(lang, 'Réduire', 'تصغير العرض', 'Exit fullscreen') : tr(lang, 'Plein écran', 'ملء الشاشة', 'Fullscreen')}
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 px-3 py-2 border-t border-[#0078BF]/25 dark:border-sky-400/25 bg-white/95 dark:bg-[#09131f]/95 text-[11px] text-[#004e82] dark:text-sky-200">
        <div className="flex flex-wrap items-center gap-1.5">
          <button type="button" onClick={() => setShowV((v) => !v)} className={`${btnBase} ${showV ? btnBlue : btnOff}`}>
            {tr(lang, 'Tension', 'الجهد', 'Voltage')}
          </button>
          <button type="button" onClick={() => setShowI((v) => !v)} className={`${btnBase} ${showI ? btnGreen : btnOff}`}>
            {tr(lang, 'Courant', 'التيار', 'Current')}
          </button>
          <button type="button" onClick={() => setBodies((v) => !v)} className={`${btnBase} ${!bodies ? btnGreen : btnOff}`}>
            {bodies ? tr(lang, 'Empreintes (RX)', 'البصمات فقط', 'Footprints (X-ray)') : tr(lang, 'Afficher boîtiers', 'إظهار الأغلفة', 'Show bodies')}
          </button>
          <button
            type="button"
            onClick={() => {
              setProbeOn((on) => {
                if (on) {
                  setProbeLock(null);
                  setProbeHover(null);
                }
                return !on;
              });
            }}
            className={`${btnBase} ${probeOn ? btnAlert : btnOff}`}
          >
            {tr(lang, 'Sonde DMM', 'مسبار DMM', 'DMM Probe')}
          </button>

          {/* Sélecteur de finition vernis épargne */}
          <div className="flex items-center gap-1 ms-1 ps-2 border-s border-[#0078BF]/30 dark:border-sky-400/30" role="group" aria-label={tr(lang, 'Finition PCB', 'لون طلاء PCB', 'PCB finish')}>
            {(['green', 'black', 'blue'] as PcbFinish[]).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFinish(f)}
                title={PCB_FINISHES[f].label[lang]}
                aria-label={PCB_FINISHES[f].label[lang]}
                className={`inline-flex items-center gap-1 px-1.5 py-1 border cursor-pointer text-[10px] font-bold transition-colors ${finish === f ? 'border-[#0078BF] dark:border-sky-400 bg-[#0078BF]/10 dark:bg-sky-400/20 text-[#004e82] dark:text-white' : 'border-[#0078BF]/25 dark:border-sky-400/25 bg-transparent text-slate-600 dark:text-slate-300 hover:border-[#0078BF]'}`}
              >
                <span className="w-2.5 h-2.5 border border-black/30 shrink-0" style={{ backgroundColor: PCB_FINISHES[f].swatch }} />
                <span className="hidden sm:inline">{PCB_FINISHES[f].label[lang]}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono-num" dir="ltr">
          <span>0 V</span>
          <span className="inline-block w-24 h-2 border border-[#0078BF]/35 dark:border-sky-400/35" style={{ background: `linear-gradient(90deg, ${voltColor(0)}, ${voltColor(0.33)}, ${voltColor(0.66)}, ${voltColor(1)})` }} />
          <span>{umax}</span>
          <div className="flex items-center gap-1 ms-2 ps-2 border-s border-[#0078BF]/30 dark:border-sky-400/30">
            <button
              type="button"
              onClick={() => exportPcbSvgOrPng(svgRef.current, tag, 'svg')}
              title={tr(lang, 'Télécharger la carte en SVG vectoriel', 'تنزيل البطاقة بصيغة SVG', 'Download board as vector SVG')}
              className={`px-2 py-0.5 border font-bold cursor-pointer ${btnOff}`}
            >
              SVG
            </button>
            <button
              type="button"
              onClick={() => exportPcbSvgOrPng(svgRef.current, tag, 'png')}
              title={tr(lang, 'Télécharger la carte en PNG haute résolution', 'تنزيل البطاقة بصيغة PNG عالية الدقة', 'Download board as high-res PNG')}
              className={`px-2 py-0.5 border font-bold cursor-pointer ${btnOff}`}
            >
              PNG
            </button>
          </div>
        </div>
      </div>
      <div className="text-center text-[11px] font-medium text-[#005892] dark:text-sky-200/90 px-3 py-1.5 border-t border-[#0078BF]/15 dark:border-sky-400/15 bg-[#FAF8F2]/90 dark:bg-[#0b1827]/90">
        {caption}
      </div>
      </div>
    </>
  );
};

export interface PcbStaticSvgProps {
  /** Remplit la carte et renvoie la légende (aria-label). */
  build: (b: Pcb) => string;
  /** Marquage sérigraphié du coin de la carte. */
  tag: string;
  /** Angle de pivot relatif à la vue cours par défaut (0° = -16°). */
  yaw?: number;
  /** Inclinaison en degrés (35.45° par défaut). */
  elev?: number;
  /** Emprise SVG personnalisée. */
  viewBox?: string;
  /** Opacité de l'ombre portée sous la carte. */
  shadowOpacity?: number;
  /** Éléments SVG additionnels projetés (ex. guides éclatés) au-dessus des pistes / sous les boîtiers. */
  renderUnderParts?: (b: Pcb) => React.ReactNode;
  className?: string;
}

/**
 * Rendu vectoriel 2,5D fidèle aux cartes des cours, sans fond sombre ni barre d'outils :
 * idéal pour une illustration figée sur fond transparent.
 */
export const PcbStaticSvg: React.FC<PcbStaticSvgProps> = ({
  build,
  tag,
  yaw = 0,
  elev = ELEV0,
  viewBox = `0 0 ${VIEW.w} ${VIEW.h}`,
  shadowOpacity = 0.16,
  renderUnderParts,
  className = 'w-full h-auto select-none block',
}) => {
  const gid = `pcbs${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const [finish] = usePcbFinish();
  const pal = PCB_FINISHES[finish];
  setPcbView(yaw, elev, 0);
  const b = new Pcb(gid);
  const caption = build(b);
  const parts = [...b.parts].sort((a, c) => a.d - c.d);
  const tagRect: Rect = [3.6, BH - 5.2, 4 + 0.62 * 2.4 * tag.length, BH - 2];
  const holeRects: Rect[] = [3.5, BW - 3.5].flatMap((hx) => [3.5, BH - 3.5].map((hy): Rect => [hx - 2.7, hy - 2.7, hx + 2.7, hy + 2.7]));
  const silkText = placeSilk(b.texts, b.parts, [tagRect, ...holeRects, ...b.keepout]).map((t, i) => (
    <text key={`st${i}`} x={t.x} y={t.y} fontSize={t.size} textAnchor={t.anchor} fill={t.color} fontWeight={700} fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace" opacity={0.92}>
      {t.t}
    </text>
  ));
  const boardCorners: Pt[] = [
    [0, 0],
    [BW, 0],
    [BW, BH],
    [0, BH],
  ];
  const holes: Pt[] = [
    [3.5, 3.5],
    [BW - 3.5, 3.5],
    [3.5, BH - 3.5],
    [BW - 3.5, BH - 3.5],
  ];
  const dPath = (a: Pt[]) => a.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(2)},${y.toFixed(2)}`).join(' ');

  return (
    <svg viewBox={viewBox} className={className} direction="ltr" role="img" aria-label={caption}>
      <defs>
        <linearGradient id={`${gid}-mask`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={pal.maskTop} />
          <stop offset="0.55" stopColor={pal.maskMid} />
          <stop offset="1" stopColor={pal.maskBot} />
        </linearGradient>
        <linearGradient id={`${gid}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fde68a" />
          <stop offset="0.5" stopColor="#d4a440" />
          <stop offset="1" stopColor="#a87b23" />
        </linearGradient>
        <radialGradient id={`${gid}-alu`} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#f8fafc" />
          <stop offset="0.6" stopColor="#cbd5e1" />
          <stop offset="1" stopColor="#64748b" />
        </radialGradient>
        <linearGradient id={`${gid}-sleeveBlue`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0b1633" />
          <stop offset="0.3" stopColor="#2c4a94" />
          <stop offset="0.55" stopColor="#13285e" />
          <stop offset="1" stopColor="#060c1d" />
        </linearGradient>
        <linearGradient id={`${gid}-sleeveBlack`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#050505" />
          <stop offset="0.3" stopColor="#3f3f46" />
          <stop offset="0.55" stopColor="#18181b" />
          <stop offset="1" stopColor="#020202" />
        </linearGradient>
        <linearGradient id={`${gid}-copper`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#451a03" />
          <stop offset="0.3" stopColor="#d97706" />
          <stop offset="0.55" stopColor="#92400e" />
          <stop offset="1" stopColor="#2a1002" />
        </linearGradient>
        <linearGradient id={`${gid}-steel`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#334155" />
          <stop offset="0.3" stopColor="#e2e8f0" />
          <stop offset="0.6" stopColor="#94a3b8" />
          <stop offset="1" stopColor="#1e293b" />
        </linearGradient>
        <filter id={`${gid}-glowS`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <filter id={`${gid}-glowF`} filterUnits="userSpaceOnUse" x={-10} y={-10} width={BW + 20} height={BH + 20}>
          <feGaussianBlur stdDeviation="0.5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {shadowOpacity > 0 && (
        <polygon points={pts(boardCorners.map(([x, y]) => { const q = proj(x, y, -1.6); return [q[0] + 10, q[1] + 14] as Pt; }))} className="pcb-drop-shadow" />
      )}

      {/* tranche de la carte FR-4 (1,6 mm) */}
      <Box3D gid={gid} b={{ x: BW / 2, y: BH / 2, w: BW, l: BH, h: 1.6, z: -1.6, side: pal.fr4Side, top: pal.maskTop }} />

      {/* plan de la carte */}
      <g transform={flat(0)}>
        <polygon points={pts(boardCorners)} fill={`url(#${gid}-mask)`} stroke="#0f2d46" strokeWidth={0.28} />
        {b.underlay}
        {b.nets.flatMap((n, i) => (n.bottom ?? []).map((a, k) => <path key={`bt${i}-${k}`} d={dPath(a)} fill="none" stroke={pal.bottomTrace} strokeWidth={1.4} strokeLinecap="round" />))}
        <rect x={2} y={56} width={BW - 4} height={6} fill={pal.plane} opacity={0.55} rx={0.6} />
        {b.nets.flatMap((n, i) =>
          n.paths.map((a, k) => (
            <g key={`n${i}-${k}`}>
              <path d={dPath(a)} fill="none" stroke={pal.traceBorder} strokeWidth={(n.w ?? 1.3) + 0.5} strokeLinecap="round" strokeLinejoin="round" />
              <path d={dPath(a)} fill="none" stroke={pal.traceCopper} strokeWidth={n.w ?? 1.3} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          ))
        )}
        {b.nets.flatMap((n, i) =>
          [...n.paths, ...(n.bottom ?? [])].map((a, k) => (
            <path
              key={`v${i}-${k}`}
              d={dPath(a)}
              fill="none"
              stroke={voltColor(n.v)}
              strokeWidth={(n.w ?? 1.3) * 0.85}
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={0.85}
              filter={`url(#${gid}-glowF)`}
            />
          ))
        )}
        {holes.map(([x, y]) => (
          <g key={`h${x}${y}`}>
            <circle cx={x} cy={y} r={2.6} fill={`url(#${gid}-gold)`} stroke="#0f2d46" strokeWidth={0.22} />
            <circle cx={x} cy={y} r={1.6} fill="#0f2d46" />
          </g>
        ))}
        {b.pads}
        {b.vias.map(([x, y]) => (
          <g key={`via${x}${y}`}>
            <circle cx={x} cy={y} r={0.75} fill={`url(#${gid}-gold)`} stroke="#0f2d46" strokeWidth={0.14} />
            <circle cx={x} cy={y} r={0.3} fill="#0f2d46" />
          </g>
        ))}
        {b.silk}
        {silkText}
        <text x={4} y={BH - 2.6} fontSize={2.4} fill="#f8fafc" fontWeight={700} fontFamily="ui-monospace, monospace" opacity={0.9}>
          {tag}
        </text>
      </g>

      {renderUnderParts?.(b)}
      {parts.map((pp) => pp.el)}
      {b.glows}

      {/* bornes d'alimentation */}
      {b.sources.map((sm, i) => {
        const [cx, cy] = proj(sm.at[0], sm.at[1], sm.at[2]);
        const ac = sm.kind !== 'dc';
        const sTag = `${sm.kind === 'ac' ? 'AC ∿' : sm.kind === 'mix' ? 'DC+AC' : 'DC ⎓'}${sm.label ? ` ${sm.label}` : ''}`;
        const w = 18 + sTag.length * 8.6;
        return (
          <g key={`s${i}`} pointerEvents="none">
            <rect x={cx - w / 2} y={sm.below ? cy + 22 : cy - 50} width={w} height={24} rx={3} className={ac ? 'pcb-source-pill-ac' : 'pcb-source-pill-dc'} strokeWidth={1.5} />
            <text x={cx} y={sm.below ? cy + 39 : cy - 33} textAnchor="middle" fontSize={14.5} fontWeight={700} className={ac ? 'pcb-source-text-ac' : 'pcb-source-text-dc'} fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace">
              {sTag}
            </text>
            {sm.pins.map((pn, k) => {
              const [qx, qy] = proj(pn.at[0], pn.at[1], pn.at[2]);
              const px = sm.small ? qx - 22 - (sm.pins.length - 1 - k) * 16 : qx;
              const py = sm.small ? cy - 8 + (k - (sm.pins.length - 1) / 2) * 4 : qy;
              const pos = pn.txt === '+';
              const neg = pn.txt === '−' || pn.txt === '-';
              const fill = pos ? '#dc2626' : neg ? '#0f2d46' : ac ? '#b45309' : '#334155';
              return (
                <g key={k}>
                  {sm.small && <line x1={px} y1={py} x2={qx} y2={qy} stroke="#0f2d46" strokeWidth={1} opacity={0.8} />}
                  <circle cx={px} cy={py} r={sm.small ? 6.5 : 9.5} fill={fill} stroke="#f8fafc" strokeWidth={1.6} />
                  <text x={px} y={py + (sm.small ? 3.4 : pos || neg ? 6 : 4.6)} textAnchor="middle" fontSize={sm.small ? 9.5 : pos || neg ? 18 : 12.5} fontWeight={800} fill="#fff" fontFamily="ui-sans-serif, system-ui, sans-serif">
                    {pn.txt}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}

      {/* étiquettes de mesure */}
      {b.callouts.map((c, i) => {
        const [ax, ay] = proj(c.at[0], c.at[1], c.at[2]);
        const tx = clamp(ax + c.dx, 8, VIEW.w - 8);
        const ty = clamp(ay + c.dy, 14, VIEW.h - 14);
        const w = 14 + c.text.length * 7.1;
        const left = c.dx < 0;
        const rx = clamp(left ? tx - w : tx, 4, VIEW.w - w - 4);
        return (
          <g key={`c${i}`}>
            <line x1={ax} y1={ay} x2={left ? rx + w : rx} y2={ty} className="pcb-leader" />
            <circle cx={ax} cy={ay} r={2.8} fill={c.color} stroke="#0f2d46" strokeWidth={1.1} />
            <rect x={rx} y={ty - 12} width={w} height={24} rx={3} className="pcb-callout-box" stroke={c.color} strokeWidth={1.6} />
            <text x={rx + w / 2} y={ty + 4.5} textAnchor="middle" fontSize={12.5} fontWeight={700} className="pcb-callout-text" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace">
              {c.text}
            </text>
          </g>
        );
      })}
    </svg>
  );
};



