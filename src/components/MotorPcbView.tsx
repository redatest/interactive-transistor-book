import React from 'react';
import { Lang, tr } from '../types';
import { MotorSimParams, MotorSimReadout, stageCmd } from '../utils/motorPhysics';
import { Pcb, PcbFrame, Pt, clamp, parseSi } from './pcb/PcbEngine';

/** Vue « carte électronique » réaliste de la filière moteurs électriques. */

interface Props {
  params: MotorSimParams;
  sim: MotorSimReadout;
  lang: Lang;
}

const PINK = '#f0abfc';
const AMBER = '#fcd34d';
const SKY = '#7dd3fc';
const ORANGE = '#fdba74';
const RED = '#f87171';

const fmtRpm = (n: number) => `${Math.round(Math.abs(n))} min⁻¹`;

/** Phases depuis une colonne de broches (haut → bas) vers les broches du moteur (gauche → droite), sans croisement. */
function phases(b: Pcb, from: Pt[], to: Pt[], flow: number, xo: number, yy: number, opts: { ac?: boolean; v?: number[] } = {}) {
  const n = from.length;
  from.forEach((a, i) => {
    const x = xo + (n - 1 - i) * 2.4;
    const y = yy + i * 2.6;
    const z = to[i];
    b.net({ paths: [[a, [x, a[1]], [x, y], [z[0], y], z]], v: opts.v?.[i] ?? 0.7, ac: opts.ac ?? true, flow, w: 1 });
  });
}

/** Sorties alignées horizontalement (gauche → droite) vers les broches du moteur, sans croisement. */
function fanout(b: Pcb, from: Pt[], to: Pt[], flow: number, yy: number, v: number[]) {
  const n = from.length;
  from.forEach((a, i) => {
    const y = yy + (n - 1 - i) * 2.6;
    const z = to[n - 1 - i];
    b.net({ paths: [[a, [a[0], y], [z[0], y], z]], v: v[i], ac: true, flow, w: 1 });
  });
}

function buildBoard(b: Pcb, p: MotorSimParams, sim: MotorSimReadout, lang: Lang): string {
  const flow = clamp(sim.flow, 0, 1);
  const L = sim.labels;
  const rpm = sim.stalled ? 0 : Math.abs(sim.speedRpm);
  const top = 14;
  const bot = 52;
  const heat = sim.stalled ? 0.9 : clamp(sim.load - 0.6, 0, 1);
  const kind = p.topology === 'classification' || p.topology === 'principle' ? p.kind : undefined;
  const topo = p.topology;

  // ------------------------------------------------ machines alternatives triphasées
  const threePhase =
    topo === 'induction' || topo === 'synchronous' || (topo === 'drive' && p.driveMode === 'vf') || (topo === 'application' && p.app === 'fan') || kind === 'induction' || kind === 'synchronous';
  if (threePhase) {
    const vfd = topo === 'drive' || topo === 'application';
    let src: Pt[];
    if (vfd) {
      const j = b.terminal('J1', 8, 32, 90, '230 V~', ['L', 'N']);
      const u = b.qfn('U1', 30, 32, 'VFD');
      b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], [26.3, top], [26.3, 29.8]]], v: 1, ac: true, flow });
      b.net({ paths: [[j.p2, [16, j.p2[1]], [16, bot], [26.3, bot], [26.3, 34.2]]], v: 0, ac: true, flow });
      src = [
        [33.7, 29.8],
        [33.7, 32],
        [33.7, 34.2],
      ];
      void u;
    } else {
      src = b.header('J1', 14, 32, ['U', 'V', 'W']);
      b.markSource([14, 32, 6], src.map(([px, py], i) => [px, py, 6, 'UVW'[i]] as [number, number, number, string]), 'ac', tr(lang, 'triphasé', 'ثلاثي الطور', 'three-phase'), { small: true, below: true });
    }
    const m = b.motor('M1', 66, 26, rpm, kind ? kind.toUpperCase() : topo === 'synchronous' ? 'SYNC' : '3~ ASYNC', { r: 11, pins: 3, heat, blades: topo === 'application' });
    phases(b, src, m.pins, flow, vfd ? 38 : 20, 41.5);
    if (topo === 'synchronous' || kind === 'synchronous') {
      const ex = b.terminal('J2', 90, 50, 0, L.E ?? 'DC', ['+', '−']);
      b.net({ paths: [[ex.p1, [ex.p1[0], 44], [80, 44], [80, 30], [77, 30]]], v: 0.4, flow: 0.3, w: 0.9 });
      b.co(66, 26, 15, `n_s = ${L.ns ?? ''} · ${L.delta ?? ''}`, PINK, 110, -40);
      b.co(14, 32, 2, `V = ${L.V ?? ''} · f = ${L.f ?? ''}`, ORANGE, -10, -60);
      b.co(90, 50, 9, `E = ${L.E ?? ''}`, AMBER, -40, 40);
    } else if (kind) {
      b.co(66, 26, 15, L.kind ?? kind, PINK, 110, -40);
    } else {
      b.co(66, 26, 15, `n = ${L.n ?? fmtRpm(rpm)}${L.ns ? ` · n_s = ${L.ns}` : ''}`, PINK, 110, -40);
      if (L.s) b.co(66, 26, 9, `g = ${L.s}${L.I ? ` · I = ${L.I}` : ''}`, AMBER, 130, 20);
      b.co(vfd ? 30 : 14, 32, 2, `${L.V ? `V = ${L.V} · ` : ''}f = ${L.f ?? ''}${L.p ? ` · ${L.p}` : ''}`, ORANGE, -10, -60);
      if (L.P) b.co(66, 40, 0.2, `P = ${L.P}`, SKY, 90, 70);
    }
    return vfd
      ? tr(lang, 'Variateur de fréquence U1 : trois phases U-V-W vers le moteur M1', 'مغيّر التردد U1: ثلاث أطوار U-V-W نحو المحرّك M1', 'Frequency drive U1: three phases U-V-W to motor M1')
      : tr(lang, 'Moteur triphasé M1 alimenté par les phases U, V, W (champ tournant)', 'محرّك ثلاثي الطور M1 تغذّيه الأطوار U وV وW (حقل دوّار)', 'Three-phase motor M1 fed by phases U, V, W (rotating field)');
  }

  // ------------------------------------------------ moteur pas à pas
  if (topo === 'stepper' || kind === 'stepper') {
    const h = b.header('J1', 10, 26, ['STEP', 'DIR', 'EN', 'GND']);
    const j = b.terminal('J2', 92, 46, 90, '12 V');
    const u = b.soic8('U1', 36, 24, 'A4988');
    const m = b.motor('M1', 70, 24, rpm, 'NEMA17', { r: 11, pins: 4, stepDeg: sim.rotorDeg });
    b.net({ paths: [[h[0], [22, h[0][1]], [22, 19], [u[8][0], 19], u[8]]], v: 0.4, ac: true, flow: 0.4, w: 0.7 });
    b.net({ paths: [[h[1], [20, h[1][1]], [20, 17], [u[7][0], 17], u[7]]], v: 0.4, flow: 0, w: 0.7 });
    b.net({ paths: [[j.p1, [90, j.p1[1]], [90, 9], [u[6][0], 9], u[6]]], v: 1, flow });
    b.net({ paths: [[u[5], [u[5][0], 19.5], [39.5, 19.5], [39.5, 11], [88, 11], [88, j.p2[1]], j.p2]], v: 0, flow });
    fanout(b, [u[1], u[2], u[3], u[4]], m.pins, flow, 40.5, [0.9, 0.1, 0.9, 0.1]);
    if (kind) b.co(70, 24, 15, L.kind ?? kind, PINK, 90, -40);
    else {
      b.co(70, 24, 15, `α = ${L.alpha ?? ''} · ${L.micro ?? ''}`, PINK, 90, -40);
      b.co(10, 22, 6, `f = ${L.f ?? ''}`, ORANGE, -10, -60);
      b.co(70, 35, 0.2, `n = ${L.n ?? fmtRpm(rpm)}`, SKY, 90, 70);
    }
    return tr(lang, 'Driver U1 (A4988) : chaque impulsion STEP fait avancer M1 d’un pas', 'المشغّل U1 (A4988): كل نبضة STEP تُقدّم M1 خطوة', 'Driver U1 (A4988): each STEP pulse advances M1 one step');
  }

  // ------------------------------------------------ BLDC + ESC
  if (topo === 'bldc' || kind === 'bldc') {
    const j = b.terminal('J1', 8, 32, 90, L.U ?? '3S LiPo');
    const u = b.qfn('U1', 30, 32, 'ESC');
    const m = b.motor('M1', 68, 26, rpm, `${p.kv} KV`, { r: 10, pins: 3, blades: true, heat });
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], [26.3, top], [26.3, 29.8]]], v: 1, flow });
    b.net({ paths: [[[26.3, 34.2], [26.3, bot], [16, bot], [16, j.p2[1]], j.p2]], v: 0, flow });
    phases(b, [[33.7, 29.8], [33.7, 32], [33.7, 34.2]], m.pins, flow, 38, 41.5);
    b.co(68, 26, 15, `n = ${L.n ?? fmtRpm(rpm)} · ${L.kv ?? ''}`, PINK, 110, -40);
    b.co(30, 32, 1, `${L.sector ?? ''}`, AMBER, 20, 110);
    b.co(16, top, 0.2, `U = ${L.U ?? ''} · I = ${L.I ?? ''}`, ORANGE, -10, -60);
    return tr(lang, 'Contrôleur ESC U1 : commutation électronique des 3 phases du moteur sans balais', 'المتحكّم ESC U1: تبديل إلكتروني للأطوار الثلاثة للمحرك بدون فرش', 'ESC controller U1: electronic commutation of the brushless motor’s 3 phases');
  }

  // ------------------------------------------------ étages de puissance (côté bas / haut, demi-pont, pont en H)
  if (topo === 'stage') {
    const st = p.stage;
    const cmd = stageCmd(p);
    const run = cmd === 'fwd' || cmd === 'rev';
    const hq = clamp(flow * 0.4, 0, 1);
    const sw = clamp(p.duty, 0.05, 0.95);
    const j = b.terminal('J1', 8, 32, 90, L.U ?? `${p.supplyV} V`);
    const m = b.motor('M1', 56, 24, rpm, 'DC 775', { r: 8, heat });
    /** Grille : piste du haut, pont par la face du dessous pour franchir le nœud de commutation (y = 38). */
    const gate = (from: Pt, to: Pt, yy: number, bridge: boolean) => {
      const x = to[0];
      if (!bridge) {
        b.net({ paths: [[from, [from[0], yy], [x, yy], to]], v: 0.4, ac: true, flow: 0.25, w: 0.7 });
        return;
      }
      b.net({ paths: [[from, [from[0], yy], [x, yy], [x, 36]], [[x, 40.5], to]], bottom: [b.bottomBridge([[x, 36], [x, 40.5]])], v: 0.4, ac: true, flow: 0.25, w: 0.7 });
    };
    const gnd: Pt[][] = [[[st === 'full' ? 68.54 : 63, bot], [16, bot], [16, j.p2[1]], j.p2]];
    if (st === 'low') {
      const q = b.to220('Q1', 70, 42, 'IRLZ44N', hq);
      const d = b.diode('D1', 50, 42, -90, { label: 'SS54' });
      const u = b.soic8('U1', 84, 26, 'TC4427');
      b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], [44, top], [44, m.p1[1]], m.p1], [d.p1, [50, 46], [44, 46], [44, top]]], v: 1, flow });
      b.net({ paths: [[m.p2, [m.p2[0], 38], [70, 38], q[1]], [[m.p2[0], 38], [50, 38], d.p2]], v: 1 - sw, ac: true, flow });
      gate(u[1], q[0], 35, true);
      b.net({ paths: [[q[2], [q[2][0], bot], [16, bot]], ...gnd], v: 0, flow });
      b.co(70, 42, 15, `${L.alpha ?? ''} · f = ${L.f ?? ''}`, AMBER, 70, -20);
      b.co(50, 42, 2, tr(lang, 'D1 : roue libre', 'D1: دوران حرّ', 'D1: freewheel'), SKY, -60, 70);
    } else {
      // jambe gauche : Q1 (haut) + Q2 (bas) ou D1 pour le côté haut
      const q1 = b.to220('Q1', 26, 42, 'IRFZ44N', hq);
      const u1 = b.soic8('U1', 30, 26, st === 'high' ? 'IR2117' : 'IR2181');
      b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], [st === 'full' ? 86 : 20, top]], [[20, top], [20, 47], [26, 47], q1[1]]], v: 1, flow });
      gate(u1[1], q1[0], 33, false);
      const swA: Pt[][] = [[q1[2], [28.54, 38], [53, 38], m.p1]];
      if (st === 'high') {
        const d = b.diode('D1', 38, 44, 90, { label: 'SS54' });
        b.net({ paths: [...swA, [d.p1, [38, 38]]], v: sw, ac: true, flow });
        b.net({ paths: [[d.p2, [38, bot]], [m.p2, [63, m.p2[1]], [63, bot]], ...gnd], v: 0, flow });
      } else {
        const q2 = b.to220(st === 'full' ? 'Q3' : 'Q2', 38, 42, 'IRFZ44N', hq * 0.6);
        gate(u1[4], q2[0], 33, true);
        b.net({ paths: [...swA, [q2[1], [38, 38]]], v: cmd === 'brake' ? 0 : sw, ac: run, flow });
        if (st === 'half') {
          b.net({ paths: [[q2[2], [40.54, bot]], [m.p2, [63, m.p2[1]], [63, bot]], ...gnd], v: 0, flow });
        } else {
          // jambe droite : Q4 (bas) + Q2 (haut)
          const q4 = b.to220('Q4', 66, 42, 'IRFZ44N', hq * 0.6);
          const q3 = b.to220('Q2', 78, 42, 'IRFZ44N', hq * 0.6);
          const u2 = b.soic8('U2', 74, 26, 'IR2181');
          b.net({ paths: [[[86, top], [86, 47], [78, 47], q3[1]]], v: 1, flow });
          gate(u2[1], q4[0], 33, true);
          gate(u2[3], q3[0], 34, true);
          b.net({ paths: [[q3[2], [80.54, 38], [59, 38], m.p2], [q4[1], [66, 38]]], v: cmd === 'rev' ? 1 - sw : 0, ac: run, flow });
          b.net({ paths: [[q2[2], [40.54, bot]], [q4[2], [68.54, bot]], ...gnd], v: 0, flow });
        }
      }
      b.co(26, 42, 15, `${L.alpha ?? ''} · f = ${L.f ?? ''}`, AMBER, 20, 100);
      if (L.gate) b.co(30, 26, 1.5, L.gate, ORANGE, 30, -95);
    }
    b.co(56, 34.5, 0.2, `ū = ${L.u ?? ''} · ${L.cmd ?? ''}`, PINK, -120, 60);
    b.co(56, 24, 15, run ? `n = ${L.n ?? ''} · I = ${L.I ?? ''}` : `${tr(lang, 'arrêt', 'توقّف', 'stop')} : ${L.stop ?? ''}`, SKY, 110, -40);
    b.co(56, bot, 0.2, `P = ${L.P ?? ''}`, flow > 0.6 ? RED : SKY, 120, 50);
    const cap: Record<typeof st, [string, string, string]> = {
      low: ['Côté bas : Q1 entre M1 et la masse, D1 roue libre vers +U, driver U1', 'الجهة السفلى: Q1 بين M1 والأرضي، D1 دوران حرّ نحو +U، مشغّل U1', 'Low side: Q1 between M1 and ground, D1 freewheels to +U, driver U1'],
      high: ['Côté haut : Q1 entre +U et M1, D1 roue libre vers la masse, driver bootstrap U1', 'الجهة العليا: Q1 بين +U وM1، D1 دوران حرّ نحو الأرضي، مشغّل bootstrap U1', 'High side: Q1 between +U and M1, D1 freewheels to ground, bootstrap driver U1'],
      half: ['Demi-pont : Q1 (haut) et Q2 (bas) commandés en complémentaire par U1, temps mort inclus', 'نصف جسر: Q1 (علوي) وQ2 (سفلي) بتحكّم متكامل من U1 مع زمن ميت', 'Half bridge: Q1 (high) and Q2 (low) driven complementarily by U1, with dead time'],
      full: ['Pont en H : deux demi-ponts (Q1/Q3 et Q2/Q4) pilotés par U1 et U2', 'جسر H: نصفا جسر (Q1/Q3 وQ2/Q4) يقودهما U1 وU2', 'H-bridge: two half bridges (Q1/Q3 and Q2/Q4) driven by U1 and U2'],
    };
    return tr(lang, ...cap[st]);
  }

  // ------------------------------------------------ moteur à courant continu
  const pwm = topo === 'drive';
  const j = b.terminal('J1', 8, 32, 90, L.U ?? `${p.supplyV} V`);
  const m = b.motor('M1', 56, 24, rpm, topo === 'principle' ? 'DC' : topo === 'application' ? `${L.gear ?? ''}` : 'DC 775', { r: 9, heat });
  b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], [44, top], [44, m.p1[1]], m.p1]], v: 1, flow });
  if (pwm) {
    const q = b.to220('Q1', 74, 42, 'IRLZ44N', clamp(flow * 0.4, 0, 1));
    const d = b.diode('D1', 40, 40, -90, { label: 'SS54' });
    const u = b.soic8('U1', 30, 22, 'NE555');
    const rg = b.res('R1', 84, 30, 90, '100');
    b.net({ paths: [[m.p2, [m.p2[0], 37], [q[1][0], 37], q[1]], [[m.p2[0], 37], [40, 37], d.p2]], v: clamp(1 - p.duty, 0.05, 1), ac: true, flow });
    b.net({ paths: [[d.p1, [40, 46], [44, 46], [44, top]]], v: 1, flow: flow * (1 - p.duty) * 0.8, w: 1 });
    b.net({ paths: [[u[3], [31.27, 30], [88, 30], [88, 27.1], [84, 27.1], rg.p1]], v: 0.4, ac: true, flow: 0.25, w: 0.7 });
    b.net({ paths: [[rg.p2, [84, 36], [80, 36], [80, 45], [71.46, 45], q[0]]], v: 0.4, ac: true, flow: 0.25, w: 0.7 });
    b.net({ paths: [[q[2], [q[2][0], bot], [16, bot], [16, j.p2[1]], j.p2]], v: 0, flow });
    b.co(74, 42, 15, `α = ${L.alpha ?? ''} · f = ${L.f ?? ''}`, AMBER, 70, -20);
    b.co(56, 37, 0.2, `ū = ${L.u ?? ''}`, PINK, -170, 40);
    b.co(56, 24, 15, `n = ${L.n ?? ''} · I = ${L.I ?? ''}`, SKY, 110, -40);
    return tr(lang, 'Hacheur MLI : U1 génère la MLI, Q1 commute M1, D1 roue libre', 'مقطّع PWM: U1 يولّد الإشارة وQ1 يبدّل M1 وD1 حرّ', 'PWM chopper: U1 generates PWM, Q1 switches M1, D1 freewheels');
  }
  b.net({ paths: [[m.p2, [m.p2[0] + 4, m.p2[1]], [m.p2[0] + 4, bot], [16, bot], [16, j.p2[1]], j.p2]], v: 0, flow });
  const Pj = parseSi(L.Pj);
  if (topo === 'principle') {
    b.co(56, 24, 15, `B = ${p.fieldT} T · ${L.N ?? ''}`, PINK, 110, -40);
    b.co(16, top, 0.2, L.I ?? '', ORANGE, -10, -60);
    b.co(56, 24, 9, `F = ${L.F ?? ''}`, AMBER, 130, 20);
  } else if (topo === 'application') {
    b.co(56, 24, 15, `m = ${L.m ?? ''} · v = ${L.v ?? ''}`, PINK, 110, -40);
    b.co(56, 24, 9, `P = ${L.P ?? ''} · n = ${L.n ?? ''}`, AMBER, 130, 20);
  } else if (kind) {
    b.co(56, 24, 15, L.kind ?? kind, PINK, 110, -40);
  } else {
    b.co(56, 24, 15, `n = ${L.n ?? fmtRpm(rpm)} · T = ${L.T ?? ''}`, PINK, 110, -40);
    b.co(56, 24, 9, `E = ${L.E ?? ''} · R = ${L.R ?? ''}`, AMBER, 130, 20);
    b.co(16, top, 0.2, `I = ${L.I ?? ''}`, sim.stalled ? RED : ORANGE, -10, -60);
    if (L.Pin) b.co(56, bot, 0.2, `P_in ${L.Pin} · P_u ${L.Pout} · P_J ${L.Pj} · P_f ${L.Pf}`, Pj > parseSi(L.Pout) ? RED : SKY, -120, 50);
  }
  return sim.stalled
    ? tr(lang, 'Rotor bloqué : courant de démarrage maximal, le moteur chauffe', 'الدوّار متوقّف: تيار إقلاع أقصى والمحرّك يسخن', 'Stalled rotor: maximum current, the motor heats up')
    : tr(lang, 'Moteur à courant continu M1 alimenté par J1 ; l’hélice tourne à la vitesse simulée', 'محرّك تيار مستمر M1 يغذّيه J1؛ تدور المروحة بالسرعة المحاكاة', 'DC motor M1 fed by J1; the shaft spins at the simulated speed');
}

export const MotorPcbView: React.FC<Props> = ({ params, sim, lang }) => (
  <PcbFrame lang={lang} build={(b) => buildBoard(b, params, sim, lang)} umax={sim.labels.U ?? sim.labels.V ?? `${params.supplyV} V`} tag="MOTOR·LAB rev A · 2026-12" />
);
