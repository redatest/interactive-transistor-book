import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { BiText, Lang, tr } from '../../types';
import { TopoId, TopoSimParams, TopoSimReadout } from '../../utils/topologyPhysics';

// Schémas simplifiés des cinq topologies, avec le chemin du courant surligné phase par phase.
const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

type Ph = number[] | 'all';
interface Wire {
  d: string;
  ph: Ph;
  out?: boolean;
}
type Part =
  | { k: 'sw'; x: number; y: number; label: string; ph: Ph }
  | { k: 'diode'; x: number; y: number; dir: 'r' | 'u'; label: string; ph: Ph }
  | { k: 'cap'; x: number; y: number; label: string }
  | { k: 'res'; x: number; y: number; label: string }
  | { k: 'coil'; x: number; y1: number; y2: number; face: 'l' | 'r'; label?: string; ph: Ph }
  | { k: 'hcoil'; x1: number; x2: number; y: number; label: string; ph: Ph }
  | { k: 'src'; x: number; y: number; label: string }
  | { k: 'dot'; x: number; y: number }
  | { k: 'node'; x: number; y: number }
  | { k: 'hop'; x: number; y: number }
  | { k: 'text'; x: number; y: number; t: string; cls?: string };

interface Layout {
  wires: Wire[];
  parts: Part[];
  phases: BiText[];
}

const lit = (ph: Ph, cur: number) => ph === 'all' || ph.includes(cur);

// ---------------------------------------------------------------- secondaires
function secFly(): Pick<Layout, 'wires' | 'parts'> {
  return {
    wires: [
      { d: 'M445 90 H492', ph: [1] },
      { d: 'M518 90 H640', ph: [1] },
      { d: 'M445 210 V250 H640', ph: [1] },
      { d: 'M640 90 H710 V250 H640', ph: 'all', out: true },
      { d: 'M640 90 V250', ph: [] },
    ],
    parts: [
      { k: 'coil', x: 445, y1: 90, y2: 210, face: 'l', label: 'N_s', ph: [1] },
      { k: 'dot', x: 456, y: 204 },
      { k: 'diode', x: 505, y: 90, dir: 'r', label: 'D1', ph: [1] },
      { k: 'cap', x: 640, y: 170, label: 'C_o' },
      { k: 'res', x: 710, y: 170, label: 'J2 → R_L' },
      { k: 'node', x: 640, y: 90 },
      { k: 'node', x: 640, y: 250 },
    ],
  };
}

function secFwd(): Pick<Layout, 'wires' | 'parts'> {
  return {
    wires: [
      { d: 'M445 90 H477', ph: [0] },
      { d: 'M503 90 H540', ph: [0] },
      { d: 'M540 90 H556', ph: 'all' },
      { d: 'M604 90 H640', ph: 'all' },
      { d: 'M445 210 V250 H540', ph: [0] },
      { d: 'M540 250 H640', ph: 'all' },
      { d: 'M540 250 V183', ph: [1] },
      { d: 'M540 157 V90', ph: [1] },
      { d: 'M640 90 H710 V250 H640', ph: 'all', out: true },
      { d: 'M640 90 V250', ph: [] },
    ],
    parts: [
      { k: 'coil', x: 445, y1: 90, y2: 210, face: 'l', label: 'N_s', ph: [0] },
      { k: 'dot', x: 456, y: 96 },
      { k: 'diode', x: 490, y: 90, dir: 'r', label: 'D1', ph: [0] },
      { k: 'diode', x: 540, y: 170, dir: 'u', label: 'D2', ph: [1] },
      { k: 'hcoil', x1: 556, x2: 604, y: 90, label: 'L_o', ph: 'all' },
      { k: 'cap', x: 640, y: 170, label: 'C_o' },
      { k: 'res', x: 710, y: 170, label: 'J2 → R_L' },
      { k: 'node', x: 540, y: 90 },
      { k: 'node', x: 540, y: 250 },
      { k: 'node', x: 640, y: 90 },
      { k: 'node', x: 640, y: 250 },
    ],
  };
}

/** Secondaire à point milieu (push-pull, demi-pont, pont complet). Phases : 0 = A, 1/3 = roue libre, 2 = B. */
function secCt(): Pick<Layout, 'wires' | 'parts'> {
  return {
    wires: [
      { d: 'M445 80 H477', ph: [0, 1, 3] },
      { d: 'M503 80 H540', ph: [0, 1, 3] },
      { d: 'M445 220 H477', ph: [1, 2, 3] },
      { d: 'M503 220 H540 V80', ph: [1, 2, 3] },
      { d: 'M540 80 H556', ph: 'all' },
      { d: 'M604 80 H640', ph: 'all' },
      { d: 'M445 150 H465 V212 a8 8 0 0 1 0 16 V250 H640', ph: 'all' },
      { d: 'M640 80 H710 V250 H640', ph: 'all', out: true },
      { d: 'M640 80 V250', ph: [] },
    ],
    parts: [
      { k: 'coil', x: 445, y1: 80, y2: 146, face: 'l', ph: [0, 1, 3] },
      { k: 'coil', x: 445, y1: 154, y2: 220, face: 'l', label: 'N_s', ph: [1, 2, 3] },
      { k: 'dot', x: 456, y: 86 },
      { k: 'dot', x: 456, y: 160 },
      { k: 'diode', x: 490, y: 80, dir: 'r', label: 'D1', ph: [0, 1, 3] },
      { k: 'diode', x: 490, y: 220, dir: 'r', label: 'D2', ph: [1, 2, 3] },
      { k: 'hcoil', x1: 556, x2: 604, y: 80, label: 'L_o', ph: 'all' },
      { k: 'cap', x: 640, y: 170, label: 'C_o' },
      { k: 'res', x: 710, y: 170, label: 'J2 → R_L' },
      { k: 'node', x: 540, y: 80 },
      { k: 'node', x: 445, y: 150 },
      { k: 'node', x: 640, y: 80 },
      { k: 'node', x: 640, y: 250 },
    ],
  };
}

const SYM_PHASES = [
  bi('Q_A conduit : +V au primaire, D1 alimente L_o', 'Q_A يوصل: ‎+V على الابتدائي ويغذّي D1 الوشيعة L_o', 'Q_A on: +V on the primary, D1 feeds L_o'),
  bi('Temps mort : roue libre par D1 et D2', 'زمن ميت: عجلة حرّة عبر D1 وD2', 'Dead time: freewheel through D1 and D2'),
  bi('Q_B conduit : −V au primaire, D2 alimente L_o', 'Q_B يوصل: ‎−V على الابتدائي ويغذّي D2 الوشيعة L_o', 'Q_B on: −V on the primary, D2 feeds L_o'),
  bi('Temps mort : roue libre par D1 et D2', 'زمن ميت: عجلة حرّة عبر D1 وD2', 'Dead time: freewheel through D1 and D2'),
];

/** Libellés des phases, partagés avec la vue PCB. */
export const topoPhases = (topo: TopoId): BiText[] => layout(topo, '').phases;

function layout(topo: TopoId, vin: string): Layout {
  if (topo === 'flyback' || topo === 'forward') {
    const fly = topo === 'flyback';
    const sec = fly ? secFly() : secFwd();
    const wires: Wire[] = [
      { d: 'M60 132 V40 H375 V90', ph: fly ? [0] : [0] },
      { d: 'M375 210 V226', ph: [0] },
      { d: 'M375 264 V280 H60 V168', ph: [0] },
    ];
    const parts: Part[] = [
      { k: 'src', x: 60, y: 150, label: `J1 · ${vin}` },
      { k: 'coil', x: 375, y1: 90, y2: 210, face: 'r', label: 'TR1 N_p', ph: [0] },
      { k: 'dot', x: 364, y: 96 },
      { k: 'sw', x: 375, y: 245, label: 'Q1', ph: [0] },
    ];
    if (fly) {
      wires.push({ d: 'M375 218 H300 V193', ph: [1] }, { d: 'M300 167 V140 H270 V40', ph: [1] }, { d: 'M300 140 H330 V40', ph: [1] }, { d: 'M300 40 H375 V90', ph: [1] });
      parts.push(
        { k: 'diode', x: 300, y: 180, dir: 'u', label: 'D_cl', ph: [1] },
        { k: 'cap', x: 270, y: 90, label: 'C_cl' },
        { k: 'res', x: 330, y: 90, label: 'R_cl' },
        { k: 'node', x: 375, y: 218 },
        { k: 'node', x: 300, y: 140 }
      );
    } else {
      wires.push({ d: 'M318 280 V210', ph: [1] }, { d: 'M318 90 V73', ph: [1] }, { d: 'M318 47 V40', ph: [1] });
      parts.push(
        { k: 'coil', x: 318, y1: 90, y2: 210, face: 'r', label: 'N_r', ph: [1] },
        { k: 'dot', x: 307, y: 204 },
        { k: 'diode', x: 318, y: 60, dir: 'u', label: 'D3', ph: [1] },
        { k: 'node', x: 318, y: 40 },
        { k: 'node', x: 318, y: 280 }
      );
    }
    return {
      wires: [...wires, ...sec.wires],
      parts: [...parts, ...sec.parts],
      phases: fly
        ? [
            bi('Q1 fermé : le courant monte dans L_m, D1 bloquée, C_o alimente seul la charge', 'Q1 مغلق: يصعد التيار في L_m وD1 محجوب وC_o يغذّي الحمل وحده', 'Q1 closed: current rises in L_m, D1 blocked, C_o alone feeds the load'),
            bi('Q1 ouvert : l’énergie passe au secondaire par D1 ; le clamp absorbe la fuite', 'Q1 مفتوح: تنتقل الطاقة إلى الثانوي عبر D1؛ ويمتصّ المثبّت التسرّب', 'Q1 open: energy goes to the secondary through D1; the clamp absorbs the leakage'),
          ]
        : [
            bi('Q1 fermé : transfert direct par D1 vers L_o', 'Q1 مغلق: نقل مباشر عبر D1 نحو L_o', 'Q1 closed: direct transfer through D1 into L_o'),
            bi('Q1 ouvert : démagnétisation par N_r et D3 ; roue libre de L_o par D2', 'Q1 مفتوح: إزالة المغنطة عبر N_r وD3؛ وعجلة حرّة لـ L_o عبر D2', 'Q1 open: reset through N_r and D3; L_o freewheels through D2'),
          ],
    };
  }
  const sec = secCt();
  if (topo === 'pushpull') {
    const wires: Wire[] = [
      { d: 'M60 172 V150 H375', ph: [0, 2] },
      { d: 'M375 80 H220 V142 a8 8 0 0 0 0 16 V226', ph: [0] },
      { d: 'M220 264 V280', ph: [0] },
      { d: 'M375 220 H300 V226', ph: [2] },
      { d: 'M300 264 V280', ph: [2] },
      { d: 'M300 280 H220', ph: [2] },
      { d: 'M220 280 H60 V208', ph: [0, 2] },
    ];
    return {
      wires: [...wires, ...sec.wires],
      parts: [
        { k: 'src', x: 60, y: 190, label: `J1 · ${vin}` },
        { k: 'coil', x: 375, y1: 80, y2: 146, face: 'r', ph: [0] },
        { k: 'coil', x: 375, y1: 154, y2: 220, face: 'r', label: 'TR1 N_p', ph: [2] },
        { k: 'dot', x: 364, y: 86 },
        { k: 'dot', x: 364, y: 160 },
        { k: 'node', x: 375, y: 150 },
        { k: 'sw', x: 220, y: 245, label: 'Q1', ph: [0] },
        { k: 'sw', x: 300, y: 245, label: 'Q2', ph: [2] },
        { k: 'node', x: 300, y: 280 },
        ...sec.parts,
      ],
      phases: SYM_PHASES.map((p, i) => (i === 0 ? bi(p.fr.replace('Q_A', 'Q1'), p.ar.replace('Q_A', 'Q1'), p.en.replace('Q_A', 'Q1')) : i === 2 ? bi(p.fr.replace('Q_B', 'Q2'), p.ar.replace('Q_B', 'Q2'), p.en.replace('Q_B', 'Q2')) : p)),
    };
  }
  if (topo === 'halfbridge') {
    const wires: Wire[] = [
      { d: 'M40 142 V40 H170', ph: [0, 2] },
      { d: 'M170 40 V76', ph: [0] },
      { d: 'M170 40 H280 V60', ph: [2] },
      { d: 'M170 114 V160', ph: [0] },
      { d: 'M170 160 V206', ph: [2] },
      { d: 'M170 244 V280', ph: [2] },
      { d: 'M170 160 H220 V120 H272 a8 8 0 0 1 16 0 H375', ph: [0, 2] },
      { d: 'M280 80 V160', ph: [2] },
      { d: 'M280 160 V215', ph: [0] },
      { d: 'M280 235 V280', ph: [0] },
      { d: 'M280 160 H330 V210 H375', ph: [0, 2] },
      { d: 'M40 178 V280 H170', ph: [0, 2] },
      { d: 'M170 280 H280', ph: [0, 2] },
    ];
    return {
      wires: [...wires, ...sec.wires],
      parts: [
        { k: 'src', x: 40, y: 160, label: `J1 · ${vin}` },
        { k: 'sw', x: 170, y: 95, label: 'Q1', ph: [0] },
        { k: 'sw', x: 170, y: 225, label: 'Q2', ph: [2] },
        { k: 'cap', x: 280, y: 70, label: 'C1' },
        { k: 'cap', x: 280, y: 225, label: 'C2' },
        { k: 'node', x: 170, y: 160 },
        { k: 'node', x: 280, y: 160 },
        { k: 'node', x: 170, y: 40 },
        { k: 'node', x: 170, y: 280 },
        { k: 'text', x: 180, y: 175, t: 'A' },
        { k: 'text', x: 290, y: 175, t: 'V_in/2' },
        { k: 'coil', x: 375, y1: 120, y2: 210, face: 'r', label: 'TR1 N_p', ph: [0, 2] },
        { k: 'dot', x: 364, y: 126 },
        ...sec.parts,
      ],
      phases: SYM_PHASES.map((p, i) => (i === 0 ? bi(p.fr.replace('Q_A', 'Q1').replace('+V', '+V_in/2'), p.ar.replace('Q_A', 'Q1').replace('+V', '+V_in/2'), p.en.replace('Q_A', 'Q1').replace('+V', '+V_in/2')) : i === 2 ? bi(p.fr.replace('Q_B', 'Q2').replace('−V', '−V_in/2'), p.ar.replace('Q_B', 'Q2').replace('−V', '−V_in/2'), p.en.replace('Q_B', 'Q2').replace('−V', '−V_in/2')) : p)),
    };
  }
  // Pont complet : bras A (Q1 haut, Q2 bas), bras B (Q3 haut, Q4 bas)
  const wires: Wire[] = [
    { d: 'M40 142 V40 H150', ph: [0, 2] },
    { d: 'M150 40 V76', ph: [0] },
    { d: 'M150 40 H270 V76', ph: [2] },
    { d: 'M150 114 V160', ph: [0] },
    { d: 'M150 160 V206', ph: [2] },
    { d: 'M150 244 V280', ph: [2] },
    { d: 'M270 114 V160', ph: [2] },
    { d: 'M270 160 V206', ph: [0] },
    { d: 'M270 244 V280', ph: [0] },
    { d: 'M150 160 H200 V120 H262 a8 8 0 0 1 16 0 H375', ph: [0, 2] },
    { d: 'M270 160 H320 V210 H375', ph: [0, 2] },
    { d: 'M40 178 V280 H150', ph: [0, 2] },
    { d: 'M150 280 H270', ph: [0] },
  ];
  return {
    wires: [...wires, ...sec.wires],
    parts: [
      { k: 'src', x: 40, y: 160, label: `J1 · ${vin}` },
      { k: 'sw', x: 150, y: 95, label: 'Q1', ph: [0] },
      { k: 'sw', x: 150, y: 225, label: 'Q2', ph: [2] },
      { k: 'sw', x: 270, y: 95, label: 'Q3', ph: [2] },
      { k: 'sw', x: 270, y: 225, label: 'Q4', ph: [0] },
      { k: 'node', x: 150, y: 160 },
      { k: 'node', x: 270, y: 160 },
      { k: 'node', x: 150, y: 40 },
      { k: 'node', x: 150, y: 280 },
      { k: 'text', x: 160, y: 175, t: 'A' },
      { k: 'text', x: 280, y: 175, t: 'B' },
      { k: 'coil', x: 375, y1: 120, y2: 210, face: 'r', label: 'TR1 N_p', ph: [0, 2] },
      { k: 'dot', x: 364, y: 126 },
      ...sec.parts,
    ],
    phases: SYM_PHASES.map((p, i) =>
      i === 0
        ? bi(p.fr.replace('Q_A conduit', 'Q1 + Q4 conduisent').replace('+V', '+V_in'), p.ar.replace('Q_A يوصل', 'Q1 + Q4 يوصلان').replace('+V', '+V_in'), p.en.replace('Q_A on', 'Q1 + Q4 on').replace('+V', '+V_in'))
        : i === 2
          ? bi(p.fr.replace('Q_B conduit', 'Q3 + Q2 conduisent').replace('−V', '−V_in'), p.ar.replace('Q_B يوصل', 'Q3 + Q2 يوصلان').replace('−V', '−V_in'), p.en.replace('Q_B on', 'Q3 + Q2 on').replace('−V', '−V_in'))
          : p
    ),
  };
}

// ---------------------------------------------------------------- symboles
const STROKE = 'stroke-stone-500 dark:stroke-stone-400';

function coilPath(x: number, y1: number, y2: number, face: 'l' | 'r'): string {
  const n = 4;
  const h = (y2 - y1) / n;
  const s = face === 'r' ? 1 : 0;
  let d = `M${x} ${y1}`;
  for (let i = 0; i < n; i++) d += ` a${h / 2} ${h / 2} 0 0 ${s} 0 ${h}`;
  return d;
}

function hcoilPath(x1: number, x2: number, y: number): string {
  const n = 4;
  const w = (x2 - x1) / n;
  let d = `M${x1} ${y}`;
  for (let i = 0; i < n; i++) d += ` a${w / 2} ${w / 2} 0 0 1 ${w} 0`;
  return d;
}

const Sym: React.FC<{ p: Part; on: boolean }> = ({ p, on }) => {
  const c = on ? 'stroke-orange-500' : STROKE;
  switch (p.k) {
    case 'sw':
      return (
        <g>
          <rect x={p.x - 13} y={p.y - 19} width={26} height={38} rx={5} className={on ? 'fill-emerald-500/20 stroke-emerald-500' : 'fill-white dark:fill-stone-900 stroke-stone-500 dark:stroke-stone-400'} strokeWidth={1.6} />
          <line x1={p.x - 22} y1={p.y} x2={p.x - 13} y2={p.y} className={STROKE} strokeWidth={1.6} />
          <line x1={p.x - 5} y1={p.y - 10} x2={p.x - 5} y2={p.y + 10} className={on ? 'stroke-emerald-600 dark:stroke-emerald-400' : STROKE} strokeWidth={2} />
          <line x1={p.x - 5} y1={p.y - 8} x2={p.x + 6} y2={p.y - 8} className={on ? 'stroke-emerald-600 dark:stroke-emerald-400' : STROKE} strokeWidth={1.4} />
          <line x1={p.x - 5} y1={p.y + 8} x2={p.x + 6} y2={p.y + 8} className={on ? 'stroke-emerald-600 dark:stroke-emerald-400' : STROKE} strokeWidth={1.4} />
          <line x1={p.x + 6} y1={p.y - 8} x2={p.x + 6} y2={p.y + 8} className={on ? 'stroke-emerald-600 dark:stroke-emerald-400' : STROKE} strokeWidth={on ? 1.4 : 0} />
          <text x={p.x + 17} y={p.y + 4} className="fill-stone-700 dark:fill-stone-200 text-[11px] font-bold">
            {p.label}
          </text>
        </g>
      );
    case 'diode': {
      const tri = p.dir === 'r' ? `M${p.x - 8} ${p.y - 8} L${p.x + 6} ${p.y} L${p.x - 8} ${p.y + 8} Z` : `M${p.x - 8} ${p.y + 8} L${p.x} ${p.y - 6} L${p.x + 8} ${p.y + 8} Z`;
      const bar = p.dir === 'r' ? [p.x + 7, p.y - 8, p.x + 7, p.y + 8] : [p.x - 8, p.y - 7, p.x + 8, p.y - 7];
      const lead = p.dir === 'r' ? `M${p.x - 13} ${p.y} H${p.x + 13}` : `M${p.x} ${p.y + 13} V${p.y - 13}`;
      return (
        <g>
          <path d={lead} className={c} strokeWidth={1.6} fill="none" />
          <path d={tri} className={on ? 'fill-orange-500 stroke-orange-500' : 'fill-stone-300 dark:fill-stone-600 stroke-stone-500 dark:stroke-stone-400'} strokeWidth={1.2} />
          <line x1={bar[0]} y1={bar[1]} x2={bar[2]} y2={bar[3]} className={c} strokeWidth={2.2} />
          <text x={p.dir === 'r' ? p.x - 6 : p.x + 12} y={p.dir === 'r' ? p.y - 13 : p.y + 4} className="fill-stone-700 dark:fill-stone-200 text-[10px] font-bold">
            {p.label}
          </text>
        </g>
      );
    }
    case 'cap':
      return (
        <g>
          <rect x={p.x - 12} y={p.y - 7} width={24} height={14} className="fill-white dark:fill-stone-900" />
          <line x1={p.x - 11} y1={p.y - 4} x2={p.x + 11} y2={p.y - 4} className={STROKE} strokeWidth={2.2} />
          <line x1={p.x - 11} y1={p.y + 4} x2={p.x + 11} y2={p.y + 4} className={STROKE} strokeWidth={2.2} />
          <text x={p.x + 14} y={p.y + 4} className="fill-stone-600 dark:fill-stone-300 text-[10px] font-semibold">
            {p.label}
          </text>
        </g>
      );
    case 'res':
      return (
        <g>
          <rect x={p.x - 6} y={p.y - 16} width={12} height={32} rx={2} className="fill-white dark:fill-stone-900 stroke-stone-500 dark:stroke-stone-400" strokeWidth={1.6} />
          {p.label.split(' → ').map((l, i, a) => (
            <text key={l} x={p.x + 10} y={p.y + 4 + (i - (a.length - 1) / 2) * 12} className="fill-stone-600 dark:fill-stone-300 text-[10px] font-semibold">
              {l}
            </text>
          ))}
        </g>
      );
    case 'coil':
      return (
        <g>
          <path d={coilPath(p.x, p.y1, p.y2, p.face)} fill="none" className={c} strokeWidth={1.8} />
          {p.label && (
            <text x={p.face === 'r' ? p.x - 10 : p.x + 18} y={(p.y1 + p.y2) / 2 + 4} textAnchor={p.face === 'r' ? 'end' : 'start'} className="fill-stone-600 dark:fill-stone-300 text-[10px] font-semibold">
              {p.label}
            </text>
          )}
        </g>
      );
    case 'hcoil':
      return (
        <g>
          <path d={hcoilPath(p.x1, p.x2, p.y)} fill="none" className={c} strokeWidth={1.8} />
          <text x={(p.x1 + p.x2) / 2 - 8} y={p.y - 12} className="fill-stone-600 dark:fill-stone-300 text-[10px] font-semibold">
            {p.label}
          </text>
        </g>
      );
    case 'src':
      return (
        <g>
          <circle cx={p.x} cy={p.y} r={18} className="fill-white dark:fill-stone-900 stroke-rose-500" strokeWidth={1.8} />
          <text x={p.x} y={p.y - 4} textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[11px] font-bold">
            +
          </text>
          <text x={p.x} y={p.y + 11} textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[11px] font-bold">
            −
          </text>
          <text x={p.x + 22} y={p.y + 4} className="fill-rose-700 dark:fill-rose-300 text-[10px] font-bold">
            {p.label}
          </text>
        </g>
      );
    case 'dot':
      return <circle cx={p.x} cy={p.y} r={3} className="fill-stone-700 dark:fill-stone-200" />;
    case 'node':
      return <circle cx={p.x} cy={p.y} r={2.6} className="fill-stone-600 dark:fill-stone-300" />;
    case 'hop':
      return null;
    case 'text':
      return (
        <text x={p.x} y={p.y} className={p.cls ?? 'fill-stone-500 dark:fill-stone-400 text-[10px] font-semibold'}>
          {p.t}
        </text>
      );
  }
};

interface Props {
  params: TopoSimParams;
  sim: TopoSimReadout;
  lang: Lang;
}

export const TopologySchematic: React.FC<Props> = ({ params, sim, lang }) => {
  const L = layout(params.topo, `${params.vin} V`);
  const [phase, setPhase] = useState(0);
  const [play, setPlay] = useState(true);
  const dead = sim.mode === 'broken';
  const ph = phase % L.phases.length;
  useEffect(() => {
    if (!play || dead) return;
    const id = window.setInterval(() => setPhase((p) => (p + 1) % L.phases.length), 1600);
    return () => window.clearInterval(id);
  }, [play, dead, L.phases.length]);

  return (
    <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-3" dir="ltr">
      <style>{`@keyframes topoflow{to{stroke-dashoffset:-20}} .topo-live{stroke-dasharray:7 5;animation:topoflow .6s linear infinite}`}</style>
      <svg viewBox="0 0 760 300" className="w-full h-auto" role="img" aria-label={tr(lang, 'Schéma de la topologie', 'مخطط الطوبولوجيا', 'Topology schematic')}>
        {/* zone primaire / secondaire */}
        <rect x={4} y={18} width={400} height={276} rx={10} className="fill-rose-50/60 dark:fill-rose-950/20" />
        <rect x={416} y={18} width={340} height={276} rx={10} className="fill-sky-50/60 dark:fill-sky-950/20" />
        <line x1={410} y1={14} x2={410} y2={296} className="stroke-violet-400" strokeWidth={1.2} strokeDasharray="5 4" />
        <text x={12} y={32} className="fill-rose-700 dark:fill-rose-300 text-[10px] font-bold uppercase tracking-wide">
          {tr(lang, 'Primaire', 'الابتدائي', 'Primary')}
        </text>
        <text x={424} y={32} className="fill-sky-700 dark:fill-sky-300 text-[10px] font-bold uppercase tracking-wide">
          {tr(lang, 'Secondaire', 'الثانوي', 'Secondary')}
        </text>
        {/* noyau */}
        <line x1={404} y1={72} x2={404} y2={228} className="stroke-stone-600 dark:stroke-stone-300" strokeWidth={2} />
        <line x1={416} y1={72} x2={416} y2={228} className="stroke-stone-600 dark:stroke-stone-300" strokeWidth={2} />
        <text x={410} y={64} textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 text-[10px] font-semibold">
          n = {params.n}
        </text>
        {L.wires.map((w, i) => {
          const on = !dead && lit(w.ph, ph);
          return (
            <g key={i}>
              <path d={w.d} fill="none" className={STROKE} strokeWidth={1.6} />
              {on && <path d={w.d} fill="none" className={`${w.out ? 'stroke-sky-500' : 'stroke-orange-500'} topo-live`} strokeWidth={2.6} />}
            </g>
          );
        })}
        {L.parts.map((p, i) => (
          <Sym key={i} p={p} on={!dead && 'ph' in p && lit(p.ph, ph)} />
        ))}
        <text x={724} y={70} textAnchor="end" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-bold">
          {`V_OUT = ${sim.v.vout.toFixed(2)} V`}
        </text>
        {dead && (
          <text x={200} y={160} textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[16px] font-bold">
            {tr(lang, 'Interrupteur détruit', 'المفتاح متلف', 'Switch destroyed')}
          </text>
        )}
      </svg>
      <div className="mt-2 flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => setPlay((v) => !v)}
          className="p-1.5 rounded-md border border-stone-300 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-800 cursor-pointer"
          title={play ? tr(lang, 'Pause', 'إيقاف مؤقت', 'Pause') : tr(lang, 'Lecture', 'تشغيل', 'Play')}
        >
          {play ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        </button>
        {L.phases.map((p, i) => (
          <button
            key={i}
            type="button"
            onClick={() => (setPlay(false), setPhase(i))}
            className={`px-2 py-1 rounded-md text-[11px] font-semibold border cursor-pointer ${
              i === ph ? 'bg-orange-500 border-orange-500 text-white' : 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200'
            }`}
          >
            {tr(lang, 'Phase', 'المرحلة', 'Phase')} {i + 1}
          </button>
        ))}
      </div>
      <p className="mt-1.5 text-xs text-stone-700 dark:text-stone-200" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        {L.phases[ph][lang]}
      </p>
    </div>
  );
};
