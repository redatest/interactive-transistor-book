import React, { useId, useState } from 'react';
import { Lang, tr } from '../types';
import { CapSimParams, CapSimReadout, combineCaps } from '../utils/capacitorPhysics';

/**
 * Vue « carte électronique » réaliste : rendu 2,5D d'un circuit imprimé (vernis épargne vert,
 * cuivre, pastilles dorées, sérigraphie, composants CMS et traversants en relief) sur lequel
 * on superpose la tension de chaque piste (code couleur) et le courant (impulsions animées).
 */

interface Props {
  params: CapSimParams;
  sim: CapSimReadout;
  lang: Lang;
}

type Pt = [number, number];

// ---------------------------------------------------------------- projection (mm → px)
const S = 7; // px par mm
const K = 0.58; // écrasement vertical (inclinaison de la carte)
const HZ = 0.81; // composante écran de la hauteur
const TH = (-16 * Math.PI) / 180;
const CO = Math.cos(TH);
const SI = Math.sin(TH);
const OX = 50;
const OY = 172;
const VIEW = { w: 900, h: 470 };
const BW = 100; // largeur carte (mm)
const BH = 64; // profondeur carte (mm)
/** Direction « vers l'observateur » dans le plan de la carte. */
const DV: Pt = [SI, CO];
const LIGHT: Pt = (() => {
  const l = Math.hypot(-0.75, 0.66);
  return [-0.75 / l, 0.66 / l];
})();

const proj = (x: number, y: number, h = 0): Pt => [OX + S * (x * CO - y * SI), OY + S * K * (x * SI + y * CO) - S * HZ * h];
const flat = (h = 0) => `matrix(${S * CO} ${S * K * SI} ${-S * SI} ${S * K * CO} ${OX} ${OY - S * HZ * h})`;
const pts = (a: Pt[]) => a.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const rotL = (x: number, y: number, rot: number, lx: number, ly: number): Pt => {
  const r = (rot * Math.PI) / 180;
  return [x + lx * Math.cos(r) - ly * Math.sin(r), y + lx * Math.sin(r) + ly * Math.cos(r)];
};

const shade = (hex: string, f: number) => {
  const n = parseInt(hex.slice(1), 16);
  const c = (v: number) => Math.max(0, Math.min(255, Math.round(v * f)));
  return `rgb(${c((n >> 16) & 255)},${c((n >> 8) & 255)},${c(n & 255)})`;
};

function hull(p: Pt[]): Pt[] {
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
function voltColor(v: number) {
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
interface BoxSpec {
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

function Box3D({ b, gid }: { b: BoxSpec; gid: string }) {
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
    const lum = 0.5 + 0.38 * Math.max(0, nx * LIGHT[0] + ny * LIGHT[1]);
    faces.push(<polygon key={i} points={pts([proj(a[0], a[1], z), proj(d[0], d[1], z), proj(d[0], d[1], z + b.h), proj(a[0], a[1], z + b.h)])} fill={shade(b.side, lum)} stroke="rgba(0,0,0,0.25)" strokeWidth={0.5} />);
  }
  const top = c.map(([x, y]) => proj(x, y, z + b.h));
  return (
    <g opacity={b.opacity ?? 1}>
      {faces}
      <polygon points={pts(top)} fill={b.top} stroke="rgba(255,255,255,0.10)" strokeWidth={0.6} />
      {b.detail && <g transform={`${flat(z + b.h)} translate(${b.x} ${b.y}) rotate(${rot})`}>{b.detail}</g>}
      {b.glow && b.glow.amount > 0.02 && <polygon points={pts(top)} fill={b.glow.color} opacity={Math.min(0.85, b.glow.amount)} filter={`url(#${gid}-glowS)`} />}
    </g>
  );
}

interface CylSpec {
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

function Cyl3D({ c, gid }: { c: CylSpec; gid: string }) {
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
    stripe = <polygon points={pts(band)} fill={c.stripe} opacity={0.85} />;
  }
  return (
    <g>
      <polygon points={pts(hull([...bot, ...top]))} fill={c.sideFill} stroke="rgba(0,0,0,0.35)" strokeWidth={0.6} />
      {stripe}
      <polygon points={pts(top)} fill={c.topFill} stroke="rgba(255,255,255,0.25)" strokeWidth={0.6} />
      {c.detail && <g transform={`${flat(z + c.h)} translate(${c.x} ${c.y})`}>{c.detail}</g>}
      {c.glow && c.glow.amount > 0.02 && <polygon points={pts(top)} fill={c.glow.color} opacity={Math.min(0.8, c.glow.amount)} filter={`url(#${gid}-glowS)`} />}
    </g>
  );
}

// ---------------------------------------------------------------- scene builder
interface Net {
  paths: Pt[][];
  v: number;
  ac?: boolean;
  flow?: number;
  rev?: boolean;
  w?: number;
  bottom?: Pt[][];
}

interface Callout {
  at: [number, number, number];
  text: string;
  color: string;
  dx: number;
  dy: number;
}

type Part = { d: number; el: React.ReactNode };

class Pcb {
  nets: Net[] = [];
  pads: React.ReactNode[] = [];
  silk: React.ReactNode[] = [];
  vias: Pt[] = [];
  parts: Part[] = [];
  callouts: Callout[] = [];
  glows: React.ReactNode[] = [];
  private k = 0;
  constructor(public gid: string) {}
  key() {
    return `p${this.k++}`;
  }
  addPart(x: number, y: number, el: React.ReactNode) {
    this.parts.push({ d: proj(x, y, 0)[1], el: <g key={this.key()}>{el}</g> });
  }
  net(n: Net) {
    this.nets.push(n);
  }
  co(x: number, y: number, h: number, text: string, color: string, dx: number, dy: number) {
    this.callouts.push({ at: [x, y, h], text, color, dx, dy });
  }
  padRect(x: number, y: number, w: number, l: number, rot = 0) {
    this.pads.push(<rect key={this.key()} x={-w / 2} y={-l / 2} width={w} height={l} rx={0.25} fill={`url(#${this.gid}-gold)`} transform={`translate(${x} ${y}) rotate(${rot})`} />);
  }
  padTht(x: number, y: number, r = 1.1) {
    this.pads.push(
      <g key={this.key()}>
        <circle cx={x} cy={y} r={r} fill={`url(#${this.gid}-gold)`} />
        <circle cx={x} cy={y} r={r * 0.45} fill="#0b0f0c" />
      </g>
    );
  }
  text(x: number, y: number, t: string, size = 2.2, anchor: 'start' | 'middle' | 'end' = 'middle', color = '#f8fafc') {
    this.silk.push(
      <text key={this.key()} x={x} y={y} fontSize={size} textAnchor={anchor} fill={color} fontWeight={700} fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace" opacity={0.92}>
        {t}
      </text>
    );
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

  // ------------------------------------------------------------ parts
  /** Bornier à vis 2 points, pas 5,08 mm. rot = 90 : broche 1 en haut. */
  terminal(ref: string, x: number, y: number, rot: number, label: string, pinTxt: [string, string] = ['+', '−']) {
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
    this.text(p1[0] + 4.2, p1[1] + 0.8, pinTxt[0], 2.4, 'middle');
    this.text(p2[0] + 4.2, p2[1] + 0.8, pinTxt[1], 2.4, 'middle');
    this.text(x + 6.2, y + 9.5, label, 1.9, 'start', '#e2e8f0');
    return { p1, p2 };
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
  diode(ref: string, x: number, y: number, rot: number) {
    const p1 = rotL(x, y, rot, -2.4, 0);
    const p2 = rotL(x, y, rot, 2.4, 0);
    this.padRect(p1[0], p1[1], 1.7, 1.9, rot);
    this.padRect(p2[0], p2[1], 1.7, 1.9, rot);
    this.addPart(
      x,
      y,
      <Box3D
        gid={this.gid}
        b={{
          x,
          y,
          w: 4.3,
          l: 2.7,
          h: 2.1,
          rot,
          side: '#111111',
          top: '#27272a',
          detail: (
            <g>
              <rect x={1.15} y={-1.35} width={0.65} height={2.7} fill="#a1a1aa" />
              <text x={-0.5} y={0.55} fontSize={1.3} textAnchor="middle" fill="#d4d4d8" fontFamily="ui-monospace, monospace">
                M7
              </text>
            </g>
          ),
        }}
      />
    );
    const lp = rotL(x, y, rot, 0, -2.7);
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
    if (cF >= 1e-6) {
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
}

// ---------------------------------------------------------------- layouts
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

function buildBoard(b: Pcb, p: CapSimParams, sim: CapSimReadout, lang: Lang): string {
  const q = clamp(Math.abs(sim.charge), 0, 1);
  const flow = clamp(sim.flow, 0, 1);
  const L = sim.labels;
  const pink = '#f0abfc';
  const amber = '#fcd34d';
  const sky = '#7dd3fc';
  const J1 = () => b.terminal('J1', 8, 32, 90, L.src ?? L.U ?? '');

  // ---------- armatures (chapitres 1-2)
  if (p.topology === 'principle' || p.topology === 'capacitance') {
    const connected = p.topology === 'capacitance' || p.connected;
    const j = J1();
    const jp = b.jumper('JP1', 26, 18, connected);
    const gv = clamp(2 + 1.6 * Math.log10(Math.max(1e-3, p.gapUm)), 1.6, 9);
    const lp = clamp(10 + 3 * Math.sqrt(p.areaCm2), 14, 44);
    const xa = 60 - gv / 2 - 0.6;
    const xb = 60 + gv / 2 + 0.6;
    b.padRect(xa, 32, 2.4, lp + 1);
    b.padRect(xb, 32, 2.4, lp + 1);
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, 18], jp.p1]], v: 1, flow: connected ? flow : 0 });
    b.net({ paths: [[jp.p2, [36, 18], [36, 32], [xa, 32]]], v: connected ? 1 : q, flow: connected ? flow : 0 });
    b.net({ paths: [[[xb, 32], [86, 32], [86, 52], [16, 52], [16, j.p2[1]], j.p2]], v: 0, flow: connected ? flow : 0 });
    const plateTop = '#f1f5f9';
    b.addPart(xa, 32, <Box3D gid={b.gid} b={{ x: xa, y: 32, w: 1.2, l: lp, h: 14, side: '#94a3b8', top: plateTop, glow: { color: '#ef4444', amount: 0.15 + 0.5 * q } }} />);
    b.addPart(xb, 32, <Box3D gid={b.gid} b={{ x: xb, y: 32, w: 1.2, l: lp, h: 14, side: '#94a3b8', top: plateTop, glow: { color: '#3b82f6', amount: 0.15 + 0.5 * q } }} />);
    if (p.epsR > 1.01) {
      b.addPart(60, 32.2, <Box3D gid={b.gid} b={{ x: 60, y: 32, w: Math.max(0.6, gv - 0.2), l: lp * 0.94, h: 12.5, side: '#0ea5e9', top: '#7dd3fc', opacity: 0.55 }} />);
    }
    const n = Math.round(2 + 6 * q);
    for (let i = 0; i < n; i++) {
      const yy = 32 - lp / 2 + ((i + 0.5) * lp) / n;
      const [ax, ay] = proj(xa, yy, 14);
      const [bx, by] = proj(xb, yy, 14);
      b.glows.push(
        <text key={b.key()} x={ax - 4} y={ay - 3} fontSize={11} fontWeight={800} fill="#fca5a5" textAnchor="middle">
          +
        </text>,
        <text key={b.key()} x={bx + 4} y={by - 3} fontSize={11} fontWeight={800} fill="#93c5fd" textAnchor="middle">
          −
        </text>
      );
    }
    b.text(60, 32 + lp / 2 + 4, `A · d · εr`, 2, 'middle');
    if (p.topology === 'principle') {
      b.co(xa, 32 - lp / 2, 14, `C = ${L.C}`, pink, 120, -40);
      b.co(xa, 32, 14, `Q = ${L.Q}`, '#fca5a5', 150, -10);
      b.co(xb, 32 + lp / 4, 14, `U = ${L.U}`, amber, 140, 30);
      b.co(60, 32 + lp / 2, 6, `E = ${L.E}`, sky, 120, 60);
      if (!connected) b.co(26, 18, 6, tr(lang, 'JP1 ouvert : charge isolée', 'JP1 مفتوح: شحنة معزولة', 'JP1 open: isolated charge'), amber, -30, -60);
    } else {
      b.co(xa, 32 - lp / 2, 14, `C = ${L.C}`, pink, 120, -40);
      b.co(xa, 32, 14, `A = ${L.A}`, sky, 150, -8);
      b.co(xb, 32 + lp / 4, 14, `d = ${L.d}`, amber, 140, 28);
      b.co(60, 32 + lp / 2, 6, `${L.er} · ${L.N}`, '#a5f3fc', 120, 60);
    }
    return tr(lang, 'Banc de démonstration : deux armatures sur la carte, cavalier JP1 vers la source', 'منصّة عرض: لبوسان على البطاقة والجسر JP1 نحو المنبع', 'Demo board: two plates on the PCB, jumper JP1 to the source');
  }

  // ---------- associations (chapitre 5)
  if (p.topology === 'combination') {
    const r = combineCaps(p.c1UF * 1e-6, p.c2UF * 1e-6, p.c3UF * 1e-6, p.combo, p.supplyV);
    const al = r.us.map((u) => u > p.ratedV + 1e-9);
    const j = J1();
    const cs = [p.c1UF, p.c2UF, p.c3UF].map((c) => c * 1e-6);
    const lab = ['C1', 'C2', 'C3'];
    const U = Math.max(1e-9, p.supplyV);
    if (p.combo === 'series') {
      const c1 = b.cap('C1', 30, 14, 0, cs[0], p.ratedV, { charge: q, alarm: al[0] });
      const c2 = b.cap('C2', 52, 14, 0, cs[1], p.ratedV, { charge: q, alarm: al[1] });
      const c3 = b.cap('C3', 74, 14, 0, cs[2], p.ratedV, { charge: q, alarm: al[2] });
      b.net({ paths: [[j.p1, [16, j.p1[1]], [16, 14], c1.p1]], v: 1, flow });
      b.net({ paths: [[c1.p2, c2.p1]], v: (U - r.us[0]) / U, flow });
      b.net({ paths: [[c2.p2, c3.p1]], v: r.us[2] / U, flow });
      b.net({ paths: [[c3.p2, [88, 14], [88, 52], [16, 52], [16, j.p2[1]], j.p2]], v: 0, flow });
      [30, 52, 74].forEach((x, i) => b.co(x, 14, 10, `${lab[i]} · ${L[`C${i + 1}`]} · ${L[`U${i + 1}`]}${al[i] ? ' ⚠' : ''}`, al[i] ? '#f87171' : pink, i === 0 ? -40 : 40 + i * 10, -70 - i * 34));
    } else {
      const xs = p.combo === 'parallel' ? [40, 60, 80] : [34, 60, 80];
      const top = 14;
      const caps = xs.map((x, i) =>
        p.combo === 'mixed' && i === 0 ? b.cap('C1', x, top, 0, cs[0], p.ratedV, { charge: q, alarm: al[0] }) : b.cap(lab[i], x, 34, 90, cs[i], p.ratedV, { charge: q, alarm: al[i] })
      );
      if (p.combo === 'parallel') {
        b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], [80, top]], ...xs.map((x, i) => [[x, top], caps[i].p1] as Pt[])], v: 1, flow });
        b.net({ paths: [[j.p2, [16, j.p2[1]], [16, 52], [80, 52]], ...xs.map((x, i) => [[x, 52], caps[i].p2] as Pt[])], v: 0, flow });
      } else {
        b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], caps[0].p1]], v: 1, flow });
        b.net({ paths: [[caps[0].p2, [80, top]], [[60, top], caps[1].p1], [[80, top], caps[2].p1]], v: r.us[1] / U, flow });
        b.net({ paths: [[j.p2, [16, j.p2[1]], [16, 52], [80, 52]], [[60, 52], caps[1].p2], [[80, 52], caps[2].p2]], v: 0, flow });
      }
      xs.forEach((x, i) => b.co(x, i === 0 && p.combo === 'mixed' ? top : 34, 10, `${lab[i]} · ${L[`C${i + 1}`]} · ${L[`U${i + 1}`]}${al[i] ? ' ⚠' : ''}`, al[i] ? '#f87171' : pink, 60 + i * 20, -120 + i * 40));
    }
    b.co(16, 52, 0, `C_eq = ${L.Ceq}`, sky, -20, 60);
    return tr(lang, `Banc d’associations · tension nominale ${p.ratedV} V par condensateur`, `منصّة التركيب · الجهد الاسمي ${p.ratedV} V لكل مكثّف`, `Combination board · ${p.ratedV} V rating per capacitor`);
  }

  // ---------- condensateur réel (chapitre 9)
  if (p.topology === 'real') {
    const j = b.terminal('J1', 8, 32, 90, `${p.rippleA} A~`, ['~', '~']);
    const cF = p.capUF * 1e-6;
    const P = p.rippleA * p.rippleA * p.esrOhm;
    const c = b.cap('C1', 50, 32, 90, cF, 25, { heat: clamp(P / 2, 0, 1) });
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, 14], [50, 14], c.p1]], v: 0.7, ac: true, flow });
    b.net({ paths: [[c.p2, [50, 52], [16, 52], [16, j.p2[1]], j.p2]], v: 0, ac: true, flow });
    if (cF < 1e-6) {
      const u = b.qfn('U1', 76, 32, 'MCU');
      b.net({ paths: [[[50, 14], [66, 14], [66, u.vdd[1]], u.vdd]], v: 0.7, ac: true, flow: flow * 0.6 });
      b.net({ paths: [[[50, 52], [66, 52], [66, u.gnd[1]], u.gnd]], v: 0, ac: true, flow: flow * 0.6 });
    }
    b.co(50, 32, c.h, `C = ${L.C}`, pink, 130, -95);
    b.co(50, 14, 0.2, `ESR = ${L.ESR}`, '#fdba74', 40, -70);
    b.co(50, 52, 0.2, `ESL = ${L.ESL}`, '#c4b5fd', 120, 40);
    b.co(16, 52, 0.2, `R_f = ${L.Rf}`, '#94a3b8', -10, 50);
    b.co(50, 32, c.h, `f₀ = ${L.f0} · P = ${(P >= 1 ? P.toFixed(2) + ' W' : (P * 1000).toPrecision(3) + ' mW')}`, P > 1 ? '#f87171' : amber, -230, -40);
    return tr(lang, 'Condensateur sous courant d’ondulation : l’ESR le fait chauffer (lueur orange)', 'مكثّف تحت تيار تموّج: تسخّنه ESR (توهّج برتقالي)', 'Capacitor under ripple current: ESR heats it (orange glow)');
  }

  // ---------- alimentation lissée (chapitre 10)
  if (p.topology === 'application' && p.app === 'smoothing') {
    const j = b.terminal('J1', 8, 32, 90, `${p.transformerV} V~`, ['~', '~']);
    const d1 = b.diode('D1', 30, 14, 0);
    const d3 = b.diode('D3', 30, 22, 180);
    const d2 = b.diode('D2', 30, 40, 0);
    const d4 = b.diode('D4', 30, 48, 180);
    const c = b.cap('C1', 62, 32, 90, p.capUF * 1e-6, p.transformerV * 1.5, { charge: 0.9 });
    const jo = b.terminal('J2', 92, 32, 90, `${p.loadA} A`);
    const led = b.led('D5', 78, 24, 90, 0.85, '#4ade80');
    const rl = b.res('R1', 78, 42, 90, '222');
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, 18], [24, 18]], [d1.p1, [24, 14], [24, 22], d3.p2]], v: 0.55, ac: true, flow });
    b.net({ paths: [[j.p2, [16, j.p2[1]], [16, 44], [24, 44]], [d2.p1, [24, 40], [24, 48], d4.p2]], v: 0.55, ac: true, flow });
    b.vias.push([34, 40], [41, 40]);
    b.net({
      paths: [[d1.p2, [41, 14], [62, 14], c.p1], [[62, 14], [92, 14], [92, jo.p1[1] - 2], jo.p1], [d2.p2, [34, 40]], [[41, 40], [41, 14]], [[78, 14], led.p1]],
      bottom: [[[34, 40], [41, 40]]],
      v: 1,
      flow,
    });
    b.net({ paths: [[led.p2, rl.p1]], v: 0.25 });
    b.net({ paths: [[d3.p1, [36, 22], [36, 48], d4.p1], [[36, 48], [36, 52], [62, 52], c.p2], [[62, 52], [92, 52], [92, jo.p2[1] + 2], jo.p2], [rl.p2, [78, 52]]], v: 0, flow });
    b.co(30, 14, 2, tr(lang, 'Pont D1–D4', 'الجسر D1–D4', 'Bridge D1–D4'), '#86efac', -10, -70);
    b.co(62, 32, c.h, `C1 = ${L.C}`, pink, 120, -80);
    b.co(92, 14, 0, `⟨u⟩ = ${L.U}`, '#fca5a5', 30, -40);
    b.co(92, 52, 0, `I = ${L.I}`, amber, 20, 40);
    return tr(lang, 'Alimentation : pont de diodes SMA, condensateur réservoir, voyant D5', 'تغذية: جسر دايودات SMA ومكثّف خزّان ومؤشّر D5', 'Power supply: SMA diode bridge, reservoir capacitor, D5 indicator');
  }

  // ---------- liaison (chapitre 6, signal mixte)
  if (p.topology === 'dc-ac' && p.sourceMode === 'mixed') {
    const j = J1();
    const c = b.cap('C1', 38, 14, 0, p.capUF * 1e-6, 50);
    const r = b.res('R1', 60, 33, 90, rCode(p.resOhm));
    const jo = b.terminal('J2', 92, 32, 90, tr(lang, 'sortie', 'خرج', 'out'));
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, 14], c.p1]], v: 1, ac: true, flow });
    b.net({ paths: [[c.p2, [60, 14], r.p1], [[60, 14], [86, 14], [86, jo.p1[1]], jo.p1]], v: 0.22, ac: true, flow });
    b.net({ paths: [[r.p2, [60, 52], [16, 52], [16, j.p2[1]], j.p2], [jo.p2, [86, jo.p2[1]], [86, 52], [60, 52]]], v: 0, ac: true, flow });
    b.co(8, 32, 9, `${L.src}`, '#fca5a5', -20, -90);
    b.co(38, 14, 6, `C1 = ${L.C}`, pink, 30, -80);
    b.co(60, 33, 1, `R1 = ${L.R}`, amber, 110, -40);
    b.co(92, 32, 9, tr(lang, 'sortie : 0 V continu', 'الخرج: 0 V مستمر', 'output: 0 V DC'), sky, 10, -90);
    return tr(lang, 'Liaison entre étages : le continu est bloqué par C1', 'ربط بين طابقين: يحجب C1 المستمر', 'Interstage coupling: C1 blocks DC');
  }

  // ---------- boucles source → (R) → C (chapitres 3, 4, 6, 7, 8, 10)
  const isTimer = p.topology === 'application' && p.app === 'timer';
  const isLow = p.topology === 'application' && p.app === 'lowpass';
  const hasR = p.topology === 'energy' || p.topology === 'dc-ac' || p.topology === 'rc' || isTimer || isLow;
  const lamp = p.topology === 'dc-ac';
  const out = p.topology === 'rc' ? 'u_C' : isLow ? 'u_s' : '';
  const ac = sim.ac || isLow;
  const discharge = p.topology === 'rc' && p.rcMode === 'discharge';
  const srcV = discharge ? 0 : 1;
  const cF = p.capUF * 1e-6;
  const u = p.supplyV;
  let vMid = q;
  if (isLow) {
    const fc = 1 / (2 * Math.PI * p.resOhm * cF);
    vMid = 1 / Math.sqrt(1 + (p.freqHz / fc) ** 2);
  }
  if (!hasR) vMid = 1;
  const j = J1();
  const c = b.cap('C1', 74, 32, 90, cF, u, { charge: q, x2: p.topology === 'reactance' && u > 100 });
  const rail = 14;
  const gnd = 52;
  if (hasR) {
    const r = b.res('R1', 34, rail, 0, rCode(p.resOhm));
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, rail], r.p1]], v: srcV, ac, flow, rev: discharge });
    if (lamp) {
      const d = b.led('D1', 52, rail, 0, flow, '#fde047');
      b.net({ paths: [[r.p2, d.p1]], v: Math.max(vMid, 0.55 * srcV), ac, flow, rev: discharge });
      b.net({ paths: [[d.p2, [74, rail], c.p1]], v: vMid, ac, flow, rev: discharge });
    } else {
      b.net({ paths: [[r.p2, [74, rail], c.p1]], v: vMid, ac, flow, rev: discharge });
    }
    b.co(34, rail, 0.7, `R1 = ${L.R}`, amber, -10, -70);
  } else {
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, rail], [74, rail], c.p1]], v: 1, ac, flow });
  }
  b.net({ paths: [[c.p2, [74, gnd], [16, gnd], [16, j.p2[1]], j.p2]], v: 0, ac, flow, rev: discharge });
  if (out) {
    const jo = b.terminal('J2', 93, 32, 90, out);
    b.net({ paths: [[[74, rail], [87, rail], [87, jo.p1[1]], jo.p1]], v: vMid, ac });
    b.net({ paths: [[[74, gnd], [87, gnd], [87, jo.p2[1]], jo.p2]], v: 0, ac });
    b.co(93, 32 + 3, 9, `J2 : ${out}`, sky, 30, 75);
  }
  if (isTimer) {
    const ic = b.soic8('U1', 59, 40, 'NE555');
    const sw = b.button('SW1', 46, 32);
    const r2 = b.res('R2', 44, 47, 0, '471');
    const d2 = b.led('D2', 30, 47, 180, 0.9, '#f87171');
    b.net({ paths: [[[16, 22], [56, 22], [ic[8][0], 24], ic[8]]], v: 1 });
    b.net({ paths: [[[ic[6][0], rail], ic[6]], [ic[7], [ic[7][0], 35.6], [ic[6][0], 35.6]]], v: vMid, flow: 0 });
    b.net({ paths: [[ic[2], [ic[2][0], 44.2], [52, 44.2], [52, 32], sw.p2]], v: 0.9 });
    b.net({ paths: [[sw.p1, [40, 32], [40, 40], [22, 40], [22, gnd]], [ic[1], [ic[1][0], gnd]], [d2.p2, [24, 47], [24, gnd]]], v: 0 });
    b.net({ paths: [[ic[3], [ic[3][0], 49.5], [50, 49.5], [50, 47], r2.p2]], v: 1, flow: 0.4 });
    b.net({ paths: [[r2.p1, d2.p1]], v: 0.3, flow: 0.4 });
    b.co(59, 40, 1.5, `T = 1,1·RC = ${L.T}`, '#fca5a5', 90, 40);
  }
  b.co(8, 32, 9, discharge ? tr(lang, 'J1 : 0 V (décharge)', 'J1: 0 V (تفريغ)', 'J1: 0 V (discharge)') : `J1 : ${L.src ?? L.U}`, '#fca5a5', -20, -90);
  b.co(74, 32, c.h, `C1 = ${L.C}`, pink, 110, -70);
  const extra = L.I ? `I = ${L.I}` : L.tau ? `τ = ${L.tau}` : L.W ? `W = ${L.W}` : L.fc ? `f_c = ${L.fc}` : '';
  if (extra) b.co(74, gnd, 0, extra, amber, 40, 45);
  if (L.X) b.co(74, rail, 0, `X_C = ${L.X}`, sky, 60, -40);
  switch (p.topology) {
    case 'didt':
      return tr(lang, 'Générateur J1 branché directement sur C1', 'المولّد J1 موصول مباشرة بـ C1', 'Generator J1 wired straight to C1');
    case 'energy':
      return tr(lang, 'Charge de C1 à travers R1', 'شحن C1 عبر R1', 'Charging C1 through R1');
    case 'dc-ac':
      return tr(lang, 'Voyant D1 en série avec C1 : il ne brille que si le courant circule', 'المؤشّر D1 على التوالي مع C1: لا يضيء إلا بمرور التيار', 'Indicator D1 in series with C1: it only glows while current flows');
    case 'reactance':
      return tr(lang, 'Condensateur seul sur la source alternative', 'مكثّف وحده على المنبع المتناوب', 'Capacitor alone on the AC source');
    case 'rc':
      return tr(lang, 'Carte RC : u_C disponible sur J2', 'بطاقة RC: الجهد u_C متاح على J2', 'RC board: u_C available on J2');
    default:
      return isTimer ? tr(lang, 'Minuterie NE555 : SW1 déclenche, D2 reste allumée pendant T', 'مؤقّت NE555: SW1 يطلق و D2 يبقى مضاءً خلال T', 'NE555 timer: SW1 triggers, D2 stays lit for T') : tr(lang, 'Filtre passe-bas R1-C1, sortie sur J2', 'مرشّح ممرّر منخفض R1-C1 والخرج على J2', 'R1-C1 low-pass filter, output on J2');
  }
}

/** Code CMS à 3 chiffres d'une résistance (ex. 10 kΩ → 103). */
function rCode(r: number) {
  if (r < 10) return `${r.toPrecision(2).replace('.', 'R')}`;
  const e = Math.floor(Math.log10(r)) - 1;
  const m = Math.round(r / 10 ** e);
  return `${m}${e}`;
}

// ---------------------------------------------------------------- component
export const CapacitorPcbView: React.FC<Props> = ({ params, sim, lang }) => {
  const gid = `pcb${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const [showV, setShowV] = useState(true);
  const [showI, setShowI] = useState(true);
  const b = new Pcb(gid);
  const caption = buildBoard(b, params, sim, lang);
  const parts = [...b.parts].sort((a, c) => a.d - c.d);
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
  const umax = sim.labels.src ?? sim.labels.U ?? '';

  return (
    <div className="rounded-xl border border-slate-800 overflow-hidden" style={{ background: 'radial-gradient(ellipse at 50% 35%, #1e293b 0%, #0b1120 55%, #020617 100%)' }}>
      <svg viewBox={`0 0 ${VIEW.w} ${VIEW.h}`} className="w-full" direction="ltr" role="img" aria-label={caption}>
        <defs>
          <linearGradient id={`${gid}-mask`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#1f7a3a" />
            <stop offset="0.55" stopColor="#17602d" />
            <stop offset="1" stopColor="#114a23" />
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

        {/* ombre portée */}
        <ellipse cx={proj(BW / 2, BH / 2)[0] + 10} cy={proj(BW / 2, BH / 2)[1] + 40} rx={400} ry={95} fill="#000" opacity={0.45} filter={`url(#${gid}-glowS)`} />

        {/* tranche de la carte (1,6 mm) */}
        <Box3D gid={gid} b={{ x: BW / 2, y: BH / 2, w: BW, l: BH, h: 1.6, z: -1.6, side: '#2f5d3a', top: '#17602d' }} />

        {/* plan de la carte */}
        <g transform={flat(0)}>
          <polygon points={pts(boardCorners)} fill={`url(#${gid}-mask)`} />
          {/* pistes du dessous (vues à travers le vernis) */}
          {b.nets.flatMap((n, i) => (n.bottom ?? []).map((a, k) => <path key={`bt${i}-${k}`} d={dPath(a)} fill="none" stroke="#0f3f1d" strokeWidth={1.4} strokeLinecap="round" strokeDasharray="0.1 0" />))}
          {/* plan de masse hachuré discret */}
          <rect x={2} y={56} width={BW - 4} height={6} fill="#1a6c33" opacity={0.6} rx={1} />
          {/* cuivre sous vernis */}
          {b.nets.flatMap((n, i) =>
            n.paths.map((a, k) => (
              <g key={`n${i}-${k}`}>
                <path d={dPath(a)} fill="none" stroke="#0e3d1b" strokeWidth={(n.w ?? 1.3) + 0.5} strokeLinecap="round" strokeLinejoin="round" />
                <path d={dPath(a)} fill="none" stroke="#3c9a52" strokeWidth={n.w ?? 1.3} strokeLinecap="round" strokeLinejoin="round" />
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
                  filter={`url(#${gid}-glowF)`}
                />
              ))
            )}
          {/* trous de fixation */}
          {holes.map(([x, y]) => (
            <g key={`h${x}${y}`}>
              <circle cx={x} cy={y} r={2.6} fill={`url(#${gid}-gold)`} />
              <circle cx={x} cy={y} r={1.6} fill="#020617" />
            </g>
          ))}
          {b.pads}
          {b.vias.map(([x, y]) => (
            <g key={`via${x}${y}`}>
              <circle cx={x} cy={y} r={0.75} fill={`url(#${gid}-gold)`} />
              <circle cx={x} cy={y} r={0.3} fill="#020617" />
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
                      style={{ animationDuration: `${Math.max(0.5, 3.2 - 2.6 * Math.min(1, n.flow ?? 0)).toFixed(2)}s`, opacity: 0.45 + 0.55 * Math.min(1, n.flow ?? 0) }}
                    />
                  ))
                : []
            )}
          {b.silk}
          <text x={4} y={BH - 2.6} fontSize={2.4} fill="#f8fafc" fontWeight={700} fontFamily="ui-monospace, monospace" opacity={0.9}>
            CAP·LAB rev A · 2026-12
          </text>
        </g>

        {parts.map((pp) => pp.el)}
        {b.glows}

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
              <line x1={ax} y1={ay} x2={left ? rx + w : rx} y2={ty} stroke="#e2e8f0" strokeWidth={1} opacity={0.7} />
              <circle cx={ax} cy={ay} r={2.6} fill={c.color} stroke="#0f172a" strokeWidth={1} />
              <rect x={rx} y={ty - 12} width={w} height={24} rx={12} fill="#0b1220" fillOpacity={0.88} stroke={c.color} strokeWidth={1.2} />
              <text x={rx + w / 2} y={ty + 4.5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#f8fafc" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace">
                {c.text}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="flex flex-wrap items-center justify-between gap-3 px-3 py-2 border-t border-slate-800 text-[11px] text-slate-300">
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setShowV((v) => !v)} className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer ${showV ? 'bg-fuchsia-700 text-white' : 'bg-slate-800 text-slate-300'}`}>
            {tr(lang, 'Tension', 'الجهد', 'Voltage')}
          </button>
          <button type="button" onClick={() => setShowI((v) => !v)} className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer ${showI ? 'bg-amber-600 text-white' : 'bg-slate-800 text-slate-300'}`}>
            {tr(lang, 'Courant', 'التيار', 'Current')}
          </button>
        </div>
        <div className="flex items-center gap-2" dir="ltr">
          <span>0 V</span>
          <span className="inline-block w-28 h-2 rounded-full" style={{ background: `linear-gradient(90deg, ${voltColor(0)}, ${voltColor(0.33)}, ${voltColor(0.66)}, ${voltColor(1)})` }} />
          <span>{umax}</span>
          <span className="inline-flex items-center gap-1 ms-3">
            <span className="inline-block w-2 h-2 rounded-full bg-yellow-200 shadow-[0_0_6px_#fef08a]" />
            {tr(lang, 'courant (sens conventionnel)', 'التيار (الاتجاه الاصطلاحي)', 'current (conventional direction)')}
          </span>
        </div>
      </div>
      <div className="text-center text-[11px] text-slate-400 pb-2">{caption}</div>
    </div>
  );
};
