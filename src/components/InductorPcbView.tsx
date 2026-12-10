import React from 'react';
import { Lang, tr } from '../types';
import { InductorSimParams, InductorSimReadout } from '../utils/inductorPhysics';
import { Pcb, PcbFrame, Pt, clamp, parseSi, proj, rCode } from './pcb/PcbEngine';

/** Vue « carte électronique » réaliste de la filière inductances. */

interface Props {
  params: InductorSimParams;
  sim: InductorSimReadout;
  lang: Lang;
}

const PINK = '#f0abfc';
const AMBER = '#fcd34d';
const SKY = '#7dd3fc';
const ORANGE = '#fdba74';
const RED = '#f87171';

function spark(b: Pcb, x: number, y: number, h: number, amount: number) {
  if (amount < 0.05) return;
  const [sx, sy] = proj(x, y, h);
  b.glows.push(
    <g key={b.key()}>
      <circle cx={sx} cy={sy} r={10 + 22 * amount} fill="#a5f3fc" opacity={0.35 + 0.5 * amount} filter={`url(#${b.gid}-glowS)`} />
      <path d={`M${sx - 8},${sy - 10} L${sx + 1},${sy - 2} L${sx - 4},${sy + 1} L${sx + 7},${sy + 10}`} fill="none" stroke="#f0f9ff" strokeWidth={2} />
    </g>
  );
}

function buildBoard(b: Pcb, p: InductorSimParams, sim: InductorSimReadout, lang: Lang): string {
  const flow = clamp(sim.flow, 0, 1);
  const L = sim.labels;
  const coilGlow = sim.hot === 'coil' ? { color: '#f97316', amount: 0.35 } : undefined;
  const top = 14;
  const bot = 52;

  switch (p.topology) {
    case 'solenoid': {
      const j = b.terminal('J1', 8, 32, 90, L.I ?? '');
      const k = clamp(0.8 + p.turns / 400, 0.8, 1.5);
      const c = b.inductor('L1', 56, 32, 0, 'drum', L.L ?? '', { size: k, glow: { color: '#fb923c', amount: 0.1 + 0.35 * flow } });
      b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], [c.p1[0], top], c.p1]], v: 1, flow });
      b.net({ paths: [[c.p2, [c.p2[0], bot], [16, bot], [16, j.p2[1]], j.p2]], v: 0, flow });
      b.co(56, 32, c.h, `L = ${L.L}`, PINK, 140, -90);
      b.co(56, 32, c.h * 0.5, L.N ?? '', AMBER, 170, -30);
      b.co(56, 32, c.h, `B = ${L.B}`, SKY, -150, -60);
      b.co(16, top, 0.2, `I = ${L.I}`, ORANGE, -20, -55);
      return tr(lang, 'Bobine à tambour alimentée par J1 : le courant crée le champ B', 'وشيعة أسطوانية يغذّيها J1: التيار يولّد الحقل B', 'Drum coil fed by J1: the current builds the field B');
    }
    case 'didt':
    case 'energy': {
      const j = b.terminal('J1', 8, 32, 90, `${p.voltageV} V`);
      const sw = b.button('SW1', 34, top);
      const c = b.inductor('L1', 62, 32, 90, 'smd', L.L ?? '', { size: 1.2, glow: coilGlow });
      const r = b.res('R1', 84, 32, 90, rCode(p.resistanceOhm));
      const spike = sim.hot === 'switch' || sim.pressure < -0.3;
      const vMid = clamp(0.5 + 0.5 * sim.pressure, 0, 1);
      b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], sw.p1]], v: 1, flow });
      b.net({ paths: [[sw.p2, [62, top], c.p1]], v: spike ? 1 : 1, flow });
      b.net({ paths: [[c.p2, [62, 44], [84, 44], r.p2]], v: vMid * 0.4, flow });
      b.net({ paths: [[r.p1, [84, top], [62, top]]], v: 1, flow: p.topology === 'energy' ? flow * 0.6 : 0 });
      b.net({ paths: [[[62, 44], [62, bot], [16, bot], [16, j.p2[1]], j.p2]], v: 0, flow });
      spark(b, 34, top, 4, spike ? clamp(-sim.pressure, 0.3, 1) : 0);
      b.co(62, 32, 5.4, `L = ${L.L}`, PINK, 120, -80);
      b.co(34, top, 4, `I = ${L.I}`, ORANGE, -60, -55);
      if (L.U) b.co(62, 36, 5.4, `u_L = ${L.U}`, spike ? RED : AMBER, 140, 40);
      if (L.W) b.co(62, 36, 5.4, `W = ½LI² = ${L.W}`, AMBER, 140, 40);
      if (L.R) b.co(84, 32, 0.7, `R = ${L.R}`, SKY, 40, 70);
      return p.topology === 'didt'
        ? tr(lang, 'SW1 commande le courant ; une variation rapide de i fait naître u = L·di/dt', 'SW1 يتحكم في التيار؛ تغيّر سريع لـ i يولّد u = L·di/dt', 'SW1 drives the current; a fast change of i creates u = L·di/dt')
        : tr(lang, 'Énergie stockée dans L1 puis rendue à R1 à l’ouverture de SW1', 'طاقة مخزّنة في L1 ثم تُعاد إلى R1 عند فتح SW1', 'Energy stored in L1, returned to R1 when SW1 opens');
    }
    case 'ac-reactance':
    case 'real-coil': {
      const j = b.terminal('J1', 8, 32, 90, L.U ?? L.f ?? '', ['~', '~']);
      const real = p.topology === 'real-coil';
      const c = b.inductor('L1', 50, top + 4, 0, real ? 'toroid' : 'smd', L.L ?? '', { glow: coilGlow });
      const r = b.res(real ? 'R_DC' : 'R1', 80, 32, 90, rCode(Math.max(0.1, parseSi(L.R) || p.resistanceOhm)));
      b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top + 4], c.p1]], v: 0.9, ac: true, flow });
      b.net({ paths: [[c.p2, [80, top + 4], r.p1]], v: 0.45, ac: true, flow });
      b.net({ paths: [[r.p2, [80, bot], [16, bot], [16, j.p2[1]], j.p2]], v: 0, ac: true, flow });
      if (real) {
        const cp = b.cap('C_p', 50, 36, 0, p.cpPF * 1e-12, 50);
        b.net({ paths: [[[c.p1[0] - 2, top + 4], [c.p1[0] - 2, 36], cp.p1], [cp.p2, [c.p2[0] + 2, 36], [c.p2[0] + 2, top + 4]]], v: 0.6, ac: true, flow: flow * 0.3, w: 0.8 });
        b.co(50, 36, 1.6, `C_p = ${L.C}`, SKY, 60, 80);
        b.co(50, top + 4, 4.5, `L = ${L.L}`, PINK, -90, -80);
        b.co(80, 32, 0.7, `R = ${L.R}`, ORANGE, 40, 70);
        b.co(16, bot, 0.2, `f = ${L.f}`, AMBER, -10, 50);
        return tr(lang, 'Bobine réelle sur tore : résistance du fil, capacité parasite et saturation du noyau', 'وشيعة حقيقية على حلقة: مقاومة السلك وسعة طفيلية وتشبّع النواة', 'Real toroidal coil: wire resistance, stray capacitance and core saturation');
      }
      b.co(50, top + 4, 4.5, `X_L = ${L.XL}`, PINK, 90, -70);
      b.co(50, top + 4, 4.5, `L = ${L.L}`, PINK, -110, -60);
      b.co(80, 32, 0.7, `R = ${L.R}`, ORANGE, 40, 70);
      b.co(16, bot, 0.2, `f = ${L.f}`, AMBER, -10, 50);
      return tr(lang, 'Générateur alternatif → L1 → R1 : la réactance X_L = 2πfL limite le courant', 'مولّد متناوب ← L1 ← R1: الممانعة X_L = 2πfL تحدّ من التيار', 'AC source → L1 → R1: reactance X_L = 2πfL limits the current');
    }
    case 'combination': {
      const j = b.terminal('J1', 8, 32, 90, `${p.voltageV} V`);
      const n = p.coilCount;
      const ls = [p.inductanceMH, p.l2MH, p.l3MH].slice(0, n);
      const lab = ['L1', 'L2', 'L3'];
      if (p.combination === 'series') {
        const xs = n === 2 ? [38, 66] : [32, 54, 76];
        const cs = xs.map((x, i) => b.inductor(lab[i], x, top + 2, 0, 'smd', `${ls[i]} mH`));
        const tot = ls.reduce((a, c) => a + c, 0) || 1;
        let acc = 0;
        b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top + 2], cs[0].p1]], v: 1, flow });
        for (let i = 0; i < n - 1; i++) {
          acc += ls[i];
          b.net({ paths: [[cs[i].p2, cs[i + 1].p1]], v: 1 - acc / tot, flow });
        }
        b.net({ paths: [[cs[n - 1].p2, [88, top + 2], [88, bot], [16, bot], [16, j.p2[1]], j.p2]], v: 0, flow });
        xs.forEach((x, i) => b.co(x, top + 2, 4.5, `${lab[i]} = ${L[`L${i + 1}`]}`, PINK, 20 + i * 30, 90 + i * 30));
      } else {
        const xs = n === 2 ? [50, 74] : [40, 60, 80];
        const cs = xs.map((x, i) => b.inductor(lab[i], x, 33, 90, 'smd', `${ls[i]} mH`));
        b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], [xs[n - 1], top]], ...xs.map((x, i) => [[x, top], cs[i].p1] as Pt[])], v: 1, flow });
        b.net({ paths: [[j.p2, [16, j.p2[1]], [16, bot], [xs[n - 1], bot]], ...xs.map((x, i) => [[x, bot], cs[i].p2] as Pt[])], v: 0, flow });
        xs.forEach((x, i) => b.co(x, 33, 4.5, `${lab[i]} = ${L[`L${i + 1}`]}`, PINK, 50 + i * 15, -120 + i * 45));
      }
      b.co(16, bot, 0.2, `L_eq = ${L.Leq}`, SKY, -20, 55);
      return p.combination === 'series'
        ? tr(lang, 'Bobines en série : les inductances s’additionnent', 'وشائع على التسلسل: تُجمع المحاثات', 'Coils in series: inductances add up')
        : tr(lang, 'Bobines en parallèle : les inverses s’additionnent', 'وشائع على التوازي: تُجمع المقلوبات', 'Coils in parallel: reciprocals add up');
    }
    case 'transformer': {
      const j = b.terminal('J1', 8, 32, 90, L.U1 ?? '', ['~', '~']);
      const t = b.transformer('T1', 46, 32, `${p.turns}:${p.n2}`, coilGlow);
      const r = b.res('R1', 72, 32, 90, rCode(p.resistanceOhm));
      const j2 = b.terminal('J2', 90, 32, 90, L.U2 ?? '', ['~', '~']);
      const ratio = clamp(p.n2 / Math.max(1, p.turns), 0, 1);
      b.net({ paths: [[j.p1, [16, j.p1[1]], [16, 20], [t.p1[0], 20], t.p1]], v: 0.9, ac: true, flow: flow * 0.8 });
      b.net({ paths: [[t.p2, [t.p2[0], 44], [16, 44], [16, j.p2[1]], j.p2]], v: 0, ac: true, flow: flow * 0.8 });
      b.net({ paths: [[t.s1, [t.s1[0], 20], [72, 20], r.p1], [[72, 20], [82, 20], [82, j2.p1[1]], j2.p1]], v: 0.9 * ratio, ac: true, flow });
      b.net({ paths: [[t.s2, [t.s2[0], 44], [72, 44], r.p2], [[72, 44], [82, 44], [82, j2.p2[1]], j2.p2]], v: 0, ac: true, flow });
      b.co(46, 32, 14, `${L.N1} · ${L.N2}`, PINK, -40, -110);
      b.co(16, 20, 0.2, `U₁ = ${L.U1}`, ORANGE, -10, -45);
      b.co(82, 20, 0.2, `U₂ = ${L.U2}`, AMBER, -60, -70);
      b.co(46, 40, 3, L.k ?? '', SKY, -20, 90);
      b.co(72, 32, 0.7, `R = ${L.R}`, SKY, 70, 80);
      return tr(lang, 'Transformateur T1 : primaire à gauche, secondaire chargé par R1 à droite', 'محوّل T1: الابتدائي يسارًا والثانوي مع الحمل R1 يمينًا', 'Transformer T1: primary on the left, secondary loaded by R1 on the right');
    }
    case 'rl-transient': {
      const j = b.terminal('J1', 8, 32, 90, L.E ?? '');
      const jp = b.jumper('SW1', 26, top, p.rlPhase === 'rise');
      const r = b.res('R1', 48, top, 0, rCode(p.resistanceOhm));
      const c = b.inductor('L1', 76, 32, 90, 'smd', L.L ?? '', { size: 1.2 });
      const uL = clamp(sim.pressure, -1, 1);
      b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], jp.p1]], v: 1, flow: p.rlPhase === 'rise' ? flow : 0 });
      b.net({ paths: [[jp.p2, r.p1]], v: p.rlPhase === 'rise' ? 1 : clamp(uL, 0, 1), flow });
      b.net({ paths: [[r.p2, [76, top], c.p1]], v: clamp(Math.abs(uL), 0, 1), ac: uL < 0, flow });
      b.net({ paths: [[c.p2, [76, bot], [16, bot], [16, j.p2[1]], j.p2]], v: 0, flow });
      if (p.rlPhase === 'decay') {
        const d = b.diode('D1', 62, 32, -90, { label: '1N4148' });
        b.net({ paths: [[[76, bot], [62, bot], d.p1], [d.p2, [62, top]]], v: 0.1, flow, rev: false, w: 1 });
      }
      b.co(76, 32, 5.4, `L = ${L.L}`, PINK, 90, -90);
      b.co(48, top, 0.7, `R = ${L.R}`, SKY, -30, -50);
      b.co(76, 40, 5.4, `i = ${L.I}`, ORANGE, 60, 70);
      b.co(16, bot, 0.2, `τ = L/R · E = ${L.E}`, AMBER, -10, 50);
      return p.rlPhase === 'rise'
        ? tr(lang, 'Établissement du courant : i monte vers E/R avec τ = L/R', 'تأسيس التيار: يرتفع i نحو E/R بثابت τ = L/R', 'Current rise: i climbs towards E/R with τ = L/R')
        : tr(lang, 'Rupture : SW1 ouvert, le courant décroît dans D1 (roue libre)', 'القطع: SW1 مفتوح والتيار يتناقص عبر D1', 'Break: SW1 open, current decays through D1 (freewheel)');
    }
    case 'buck': {
      const vin = parseSi(L.Vin) || p.voltageV;
      const vout = parseSi(L.Vout) || p.voutV;
      const j = b.terminal('J1', 8, 32, 90, L.Vin ?? '');
      const q = b.sot23('Q1', 32, 22, 'A09T');
      const d = b.diode('D1', 40, 40, -90, { label: 'SS34' });
      const c = b.inductor('L1', 60, 24, 0, 'smd', `${p.inductanceUH}µ`, { glow: coilGlow });
      const co = b.cap('C1', 76, 36, 90, p.capacitanceUF * 1e-6, 25, { charge: clamp(vout / Math.max(1, vin), 0, 1) });
      const rl = b.res('R1', 88, 36, 90, rCode(p.resistanceOhm));
      const u = b.soic8('U1', 24, 46, 'PWM');
      b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], [32, top], q[2]]], v: 1, flow });
      b.net({ paths: [[q[1], [q[1][0], 30], [40, 30], [40, 24], c.p1], [[40, 30], d.p2]], v: clamp(sim.pressure, 0.1, 1), ac: true, flow });
      b.net({ paths: [[q[0], [q[0][0], 27], [24, 27], [24, 36], [u[8][0], 36], u[8]]], v: 0.5, ac: true, flow: 0.2, w: 0.6 });
      b.net({ paths: [[c.p2, [76, 24], co.p1], [[76, 24], [88, 24], rl.p1]], v: clamp(vout / Math.max(1e-6, vin), 0, 1), flow });
      b.net({ paths: [[j.p2, [16, j.p2[1]], [16, bot], [88, bot], [88, rl.p2[1]], rl.p2], [[76, bot], co.p2], [[40, bot], d.p1], [[u[4][0], bot], u[4]]], v: 0, flow });
      b.co(32, 22, 1.1, `f = ${L.f}`, AMBER, -60, -95);
      b.co(60, 24, 4.5, `L = ${L.L}`, PINK, 20, -110);
      b.co(88, 24, 0.2, `V_out = ${L.Vout}`, SKY, 20, -60);
      b.co(88, 40, 0.7, `I = ${L.I}`, ORANGE, -10, 90);
      return tr(lang, 'Convertisseur abaisseur (buck) : Q1 hache, D1 roue libre, L1 + C1 lissent', 'محوّل خافض (buck): Q1 يقطّع وD1 حرّ وL1 + C1 يمهّدان', 'Buck converter: Q1 chops, D1 freewheels, L1 + C1 smooth');
    }
    case 'lc-filter': {
      const j = b.terminal('J1', 8, 32, 90, `${p.voltageV} V~`, ['~', '~']);
      const c = b.inductor('L1', 40, top + 2, 0, 'smd', L.L ?? '');
      const cc = b.cap('C1', 62, 33, 90, p.capacitanceUF * 1e-6, 50);
      const r = b.res('R1', 78, 33, 90, rCode(p.resistanceOhm));
      const j2 = b.terminal('J2', 92, 33, 90, tr(lang, 'sortie', 'مخرج', 'out'), ['~', '~']);
      b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top + 2], c.p1]], v: 0.9, ac: true, flow: 0.6 });
      b.net({ paths: [[c.p2, [84, top + 2], [84, j2.p1[1]], j2.p1], [[62, top + 2], cc.p1], [[78, top + 2], r.p1]], v: 0.9 * flow, ac: true, flow });
      b.net({ paths: [[j.p2, [16, j.p2[1]], [16, bot], [84, bot], [84, j2.p2[1]], j2.p2], [[62, bot], cc.p2], [[78, bot], r.p2]], v: 0, ac: true, flow });
      b.co(40, top + 2, 4.5, `L = ${L.L}`, PINK, -60, -50);
      b.co(62, 33, 8, `C = ${L.C}`, SKY, -40, -110);
      b.co(78, 33, 0.7, `R = ${L.R}`, ORANGE, 90, 60);
      b.co(84, bot, 0.2, `f₀ = ${L.f0}`, AMBER, -70, 50);
      return tr(lang, 'Filtre LC passe-bas : L1 en série, C1 vers la masse, charge R1', 'مرشّح LC تمرير منخفض: L1 على التسلسل وC1 نحو الأرضي والحمل R1', 'LC low-pass filter: L1 in series, C1 to ground, load R1');
    }
    case 'relay-flyback': {
      const on = flow > 0.05;
      const spike = sim.hot === 'switch';
      const j = b.terminal('J1', 8, 32, 90, L.Vs ?? '');
      const k = b.relay('K1', 50, 30, on);
      const q = b.to92('Q1', 45.54, 46, 'BC337');
      const rb = b.res('R1', 30, 48, 0, '102');
      b.padTht(22, 48, 1);
      b.text(22, 45.2, 'IN', 2);
      b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], [43, top], k.c2]], v: 1, flow });
      b.net({ paths: [[k.c1, q[0]]], v: spike ? 1 : on ? 0.04 : 1, ac: spike, flow });
      b.net({ paths: [[q[2], [q[2][0], bot], [16, bot], [16, j.p2[1]], j.p2]], v: 0, flow });
      b.net({ paths: [[[22, 48], rb.p1]], v: 0.4, flow: on ? 0.2 : 0, w: 0.8 });
      b.net({ paths: [[rb.p2, [45.54, 48], q[1]]], v: 0.07, flow: on ? 0.2 : 0, w: 0.8 });
      if (p.flybackDiode) {
        const d = b.diode('D1', 34, 30, -90, { label: '4007' });
        b.net({ paths: [[[43, 40], [34, 40], d.p1], [d.p2, [34, top]]], v: 0.6, w: 1, flow: sim.pressure < 0 ? flow * 0.6 : 0 });
      }
      const lamp = b.lamp('LA1', 76, 30, on ? 0.9 : 0);
      const j2 = b.terminal('J2', 92, 40, 90, '12 V');
      b.net({ paths: [[k.com, lamp.p1]], v: on ? 1 : 0, flow });
      b.net({ paths: [[lamp.p2, [84, 30], [84, j2.p2[1]], j2.p2]], v: 0, flow });
      b.net({ paths: [[k.no, [k.no[0], 17], [92, 17], j2.p1]], v: 1, flow });
      spark(b, 43, 46, 7, spike ? 0.9 : 0);
      b.co(50, 30, 15, `L = ${L.L} · R = ${L.R}`, PINK, 20, -150);
      b.co(43, 46, 7, `V_CE pic = ${L.V}`, spike ? RED : AMBER, -90, 60);
      b.co(16, top, 0.2, `V_s = ${L.Vs}`, ORANGE, -10, -50);
      return p.flybackDiode
        ? tr(lang, 'Relais K1 commandé par Q1 ; D1 absorbe la surtension à la coupure', 'المرحّل K1 يقوده Q1؛ D1 يمتص فرط الجهد عند القطع', 'Relay K1 driven by Q1; D1 absorbs the turn-off spike')
        : tr(lang, 'Sans diode de roue libre : la coupure de K1 produit une surtension sur Q1 !', 'دون صمام حرّ: قطع K1 يولّد فرط جهد على Q1!', 'No flyback diode: switching K1 off spikes Q1!');
    }
  }
  return '';
}

export const InductorPcbView: React.FC<Props> = ({ params, sim, lang }) => (
  <PcbFrame
    lang={lang}
    build={(b) => buildBoard(b, params, sim, lang)}
    umax={sim.labels.Vin ?? sim.labels.Vs ?? sim.labels.E ?? sim.labels.U1 ?? sim.labels.U ?? `${params.voltageV} V`}
    tag="IND·LAB rev A · 2026-12"
  />
);
