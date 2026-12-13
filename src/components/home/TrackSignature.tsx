import React from 'react';
import { HomeTrackId } from './homeData';

// The characteristic curve of each track, drawn in a 120 × 28 box (y grows downwards).
const pts = (f: (x: number) => number, n = 60) =>
  Array.from({ length: n + 1 }, (_, k) => {
    const x = (k / n) * 120;
    return `${k ? 'L' : 'M'}${x.toFixed(1)},${f(x).toFixed(1)}`;
  }).join(' ');

const SIG: Record<HomeTrackId, string> = {
  // I–V of a resistor: a straight line through the origin
  resistor: 'M4,25 L116,3',
  // Divider chain: each node sits a step lower
  kirchhoff: 'M0,4 H28 V10 H58 V16 H88 V22 H120',
  // RC charge: u = E (1 − e^(−t/τ))
  capacitor: pts((x) => 25 - 22 * (1 - Math.exp(-x / 22))),
  // RL current: rises with τ = L/R, then decays when switched off
  inductor: pts((x) => (x < 60 ? 25 - 22 * (1 - Math.exp(-x / 14)) : 25 - 22 * (1 - Math.exp(-60 / 14)) * Math.exp(-(x - 60) / 14))),
  // Diode I–V: nothing until ~0.6 V, then exponential
  diode: pts((x) => Math.max(3, 25 - 0.06 * Math.exp((x - 20) / 13))),
  // Zener: reverse breakdown on the left, forward knee on the right
  zener: 'M14,3 L22,14 L94,14 L104,4',
  // Motor PWM: fixed period, 60 % duty
  motor: 'M0,24 H6 V4 H20 V24 H30 V4 H44 V24 H54 V4 H68 V24 H78 V4 H92 V24 H102 V4 H116 V24 H120',
  // BJT output curves: saturation knee then flat I_C = β·I_B
  bjt: 'M4,25 Q10,6 20,6 H116 M4,25 Q10,13 20,13 H116 M4,25 Q10,19 20,19 H116',
  // MOSFET switching: sharp edges, short dead time
  mosfet: 'M0,24 H10 L12,4 H50 L52,24 H70 L72,4 H110 L112,24 H120',
  // TRIAC phase control: sine chopped until the firing angle α ≈ 70°
  thyristor: pts((x) => {
    const ph = (x / 120) * 4 * Math.PI;
    const inHalf = ph % Math.PI;
    return inHalf < (70 / 180) * Math.PI ? 14 : 14 - 11 * Math.sin(ph);
  }, 120),
};

export const TrackSignature: React.FC<{ id: HomeTrackId; color: string; className?: string }> = ({ id, color, className }) => (
  <svg viewBox="0 0 120 28" className={className} aria-hidden="true" direction="ltr">
    <line x1="0" y1="14" x2="120" y2="14" stroke="currentColor" strokeOpacity=".15" strokeDasharray="2 3" />
    <path d={SIG[id]} fill="none" stroke={color} strokeOpacity=".35" strokeWidth="1.6" strokeLinejoin="round" />
    <path d={SIG[id]} fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" pathLength={100} className="hk-sig-sweep" />
  </svg>
);
