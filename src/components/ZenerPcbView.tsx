import React from 'react';
import { Lang, tr } from '../types';
import { ZenerSimParams, ZenerSimReadout } from '../utils/zenerPhysics';
import { Pcb, PcbFrame, clamp, parseSi, rCode } from './pcb/PcbEngine';

/** Vue « carte électronique » réaliste de la filière diodes Zener. */

interface Props {
  params: ZenerSimParams;
  sim: ZenerSimReadout;
  lang: Lang;
}

const PINK = '#f0abfc';
const AMBER = '#fcd34d';
const SKY = '#7dd3fc';
const ORANGE = '#fdba74';
const RED = '#f87171';
const GLASS = '#c2410c';

function buildBoard(b: Pcb, p: ZenerSimParams, sim: ZenerSimReadout, lang: Lang): string {
  const flow = clamp(sim.flow, 0, 1);
  const L = sim.labels;
  const top = 14;
  const bot = 52;
  const vmax = Math.max(1e-6, Math.abs(p.sourceV), p.vinMaxV && p.topology === 'design' ? p.vinMaxV : 0, p.topology === 'clipper' ? p.amplitudeV : 0);
  const vn = (v: number) => clamp(Math.abs(v) / vmax, 0, 1);
  const hotZ = sim.hot === 'zener' ? { color: '#ef4444', amount: 0.7 } : sim.region === 'breakdown' ? { color: '#fb923c', amount: 0.12 + 0.3 * sim.spill } : undefined;
  const zLabel = (v: number) => `${v.toFixed(1)}V`;

  /** Diode Zener verticale, cathode en haut (p2), anode en bas (p1). */
  const zener = (ref: string, x: number, y: number, vz: number, glow = hotZ) => b.diode(ref, x, y, -90, { label: zLabel(vz), body: GLASS, glow, size: 1.5 });

  if (p.topology === 'clipper') {
    const j = b.terminal('J1', 8, 32, 90, `±${p.amplitudeV} V~`, ['~', '~']);
    const r = b.res('R1', 32, top, 0, rCode(p.resistanceOhm));
    const d1 = zener('D1', 56, p.clipMode === 'double' ? 26 : 33, p.vz);
    const rl = b.res('R2', 72, 33, 90, rCode(p.loadOhm || 1e5));
    const j2 = b.terminal('J2', 90, 33, 90, tr(lang, 'sortie', 'مخرج', 'out'), ['~', '~']);
    const vout = clamp(Math.max(parseSi(L.Vmax), Math.abs(parseSi(L.Vmin))) / vmax, 0, 1);
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], r.p1]], v: 1, ac: true, flow });
    b.net({ paths: [[r.p2, [84, top], [84, j2.p1[1]], j2.p1], [[56, top], d1.p2], [[72, top], rl.p1]], v: vout, ac: true, flow });
    if (p.clipMode === 'double') {
      const d2 = b.diode('D2', 56, 40, 90, { label: zLabel(p.vz2), body: GLASS, glow: hotZ, size: 1.5 });
      b.net({ paths: [[d1.p1, d2.p1]], v: vout / 2, ac: true, flow: flow * sim.spill });
      b.net({ paths: [[d2.p2, [56, bot]]], v: 0, ac: true, flow: flow * sim.spill });
    } else {
      b.net({ paths: [[d1.p1, [56, bot]]], v: 0, ac: true, flow: flow * sim.spill });
    }
    b.net({ paths: [[j.p2, [16, j.p2[1]], [16, bot], [84, bot], [84, j2.p2[1]], j2.p2], [[72, bot], rl.p2]], v: 0, ac: true, flow });
    b.co(32, top, 0.7, `R = ${L.R}`, SKY, -30, -50);
    b.co(56, 26, 2, `V_Z = ${L.Vz}`, PINK, -120, -40);
    b.co(84, top, 0.2, `V_max = ${L.Vmax} · V_min = ${L.Vmin}`, AMBER, -200, -60);
    b.co(16, bot, 0.2, `A = ${L.A} · f = ${L.f}`, ORANGE, -10, 50);
    return p.clipMode === 'double'
      ? tr(lang, 'Écrêteur double : D1 et D2 tête-bêche limitent les deux alternances', 'مقصّ مزدوج: D1 وD2 متعاكسان يحدّان النصفين', 'Double clipper: back-to-back D1 and D2 limit both half-waves')
      : tr(lang, 'Écrêteur : D1 limite l’alternance positive à V_Z', 'مقصّ: D1 يحدّ النصف الموجب عند V_Z', 'Clipper: D1 limits the positive half-wave to V_Z');
  }

  if (p.topology === 'ballast') {
    const vin = p.sourceV;
    const vout = parseSi(L.Vout);
    const j = b.terminal('J1', 8, 32, 90, L.Vin ?? '');
    const r = b.res('R1', 30, 30, 90, rCode(p.resistanceOhm));
    const d = zener('D1', 30, 44, p.vz);
    const q = b.to220('Q1', 52, 26, 'TIP31C', sim.hot === 'transistor' ? 0.9 : 0.25 * flow);
    const rl = b.res('R2', 76, 36, 90, rCode(p.loadOhm));
    const j2 = b.terminal('J2', 92, 36, 90, L.Vout ?? '');
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], [52, top], q[1]], [[30, top], r.p1]], v: 1, flow });
    b.net({ paths: [[r.p2, d.p2], [[30, 36.5], [49.46, 36.5], q[0]]], v: vn(p.vz), flow: flow * 0.3, w: 1 });
    b.net({ paths: [[q[2], [54.54, top + 8], [76, top + 8], rl.p1], [[76, top + 8], [86, top + 8], [86, j2.p1[1]], j2.p1]], v: vn(vout), flow });
    b.net({ paths: [[j.p2, [16, j.p2[1]], [16, bot], [86, bot], [86, j2.p2[1]], j2.p2], [[30, bot], d.p1], [[76, bot], rl.p2]], v: 0, flow });
    b.co(30, 44, 2, `V_Z = ${L.Vz} · I_Z = ${L.Iz}`, PINK, -60, 75);
    b.co(52, 25, 15, `Q1 ${L.beta}`, ORANGE, -40, -70);
    b.co(86, top + 8, 0.2, `V_out = ${L.Vout}`, SKY, -30, -90);
    b.co(76, 40, 0.7, `I_L = ${L.Il}`, AMBER, 30, 80);
    void vin;
    return tr(lang, 'Régulateur à transistor ballast : la Zener fixe la base, Q1 fournit le courant', 'منظّم بترانزستور تمرير: الزينر تثبّت القاعدة وQ1 يوفّر التيار', 'Ballast-transistor regulator: the Zener sets the base, Q1 supplies the current');
  }

  const j = b.terminal('J1', 8, 32, 90, L.E ?? L.Vin ?? L.Vs ?? `${p.sourceV} V`);
  const r = b.res('R1', 32, top, 0, rCode(p.resistanceOhm));
  const vNode = vn(parseSi(L.Vout ?? L.V ?? L.Vz));
  b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], r.p1]], v: 1, flow });

  if (p.topology === 'association') {
    if (p.assoc === 'parallel') {
      const d1 = zener('D1', 52, 33, p.vz);
      const d2 = zener('D2', 68, 33, p.vz2);
      const i1 = parseSi(L.I1);
      const i2 = parseSi(L.I2);
      const tot = Math.max(1e-9, i1 + i2);
      b.net({ paths: [[r.p2, [68, top], d2.p2], [[52, top], d1.p2]], v: vNode, flow });
      b.net({ paths: [[d1.p1, [52, bot]]], v: 0, flow: flow * (i1 / tot) });
      b.net({ paths: [[d2.p1, [68, bot]]], v: 0, flow: flow * (i2 / tot) });
      b.co(52, 33, 2, `I₁ = ${L.I1}`, PINK, -120, 30);
      b.co(68, 33, 2, `I₂ = ${L.I2}`, PINK, 60, 40);
    } else {
      const d1 = zener('D1', 60, 26, p.vz);
      const d2 = p.assoc === 'zener-diode' ? b.diode('D2', 60, 40, 90, { label: '4148', size: 1.5 }) : zener('D2', 60, 40, p.vz2);
      const v = parseSi(L.V);
      b.net({ paths: [[r.p2, [60, top], d1.p2]], v: vNode, flow });
      const fwd = p.assoc === 'zener-diode'; // D2 en sens direct : anode en haut
      b.net({ paths: [[d1.p1, fwd ? d2.p1 : d2.p2]], v: vn(v - p.vz), flow });
      b.net({ paths: [[fwd ? d2.p2 : d2.p1, [60, bot]]], v: 0, flow });
      b.co(60, 26, 2, `V_Z1 = ${L.Vz1}`, PINK, 70, -50);
      b.co(60, 40, 2, p.assoc === 'zener-diode' ? `V_F ≈ 0,7 V · T = ${L.T}` : `V_Z2 = ${L.Vz2}`, PINK, 80, 40);
    }
    b.net({ paths: [[j.p2, [16, j.p2[1]], [16, bot], [80, bot]]], v: 0, flow });
    b.co(32, top, 0.7, `R = ${L.R}`, SKY, -30, -50);
    b.co(60, top, 0.2, `V = ${L.V}${L.I ? ` · I = ${L.I}` : ''}`, AMBER, 60, -60);
    return tr(lang, 'Association de diodes Zener sur la même carte', 'تركيب ثنائيات زينر على نفس البطاقة', 'Zener diodes combined on one board');
  }

  const regulated = p.topology === 'regulator' || p.topology === 'design' || p.topology === 'power';
  const d = zener('D1', 52, 33, p.vz);
  const zFlow = regulated ? flow * clamp(sim.spill, 0, 1) : flow;
  b.net({ paths: [[r.p2, [52, top], d.p2]], v: vNode, flow });
  b.net({ paths: [[d.p1, [52, bot]]], v: 0, flow: zFlow });
  if (regulated) {
    const loadOn = p.topology === 'design' || p.loadOn;
    const rl = b.res('R2', 70, 33, 90, rCode(Math.max(1, p.loadOhm)));
    const j2 = b.terminal('J2', 90, 33, 90, L.Vout ?? '');
    b.jumper('JP1', 70, 22, loadOn);
    const lf = loadOn ? flow * clamp(1 - sim.spill, 0, 1) : 0;
    b.net({ paths: [[[52, top], [84, top], [84, j2.p1[1]], j2.p1], [[70, top], [70, 18], [68.73, 18], [68.73, 22]]], v: vNode, flow });
    b.net({ paths: [[[71.27, 22], [71.27, 26], [70, 26], rl.p1]], v: loadOn ? vNode : 0, flow: lf, w: 1 });
    b.net({ paths: [[rl.p2, [70, bot]]], v: 0, flow: lf });
    b.net({ paths: [[j.p2, [16, j.p2[1]], [16, bot], [84, bot], [84, j2.p2[1]], j2.p2]], v: 0, flow });
    b.co(32, top, 0.7, `R = ${L.R}${L.Ir ? ` · I_R = ${L.Ir}` : ''}`, SKY, -40, -55);
    b.co(52, 36, 2, `I_Z = ${L.Iz}`, sim.hot === 'zener' ? RED : PINK, -40, 75);
    b.co(70, 33, 0.7, `R_L = ${L.RL}${L.Il ? ` · I_L = ${L.Il}` : ''}`, ORANGE, 40, 85);
    b.co(84, top, 0.2, `V_out = ${L.Vout}${L.T ? ` · T_j = ${L.T}` : ''}`, AMBER, -60, -70);
    return tr(lang, 'Régulateur shunt : R1 en série, D1 absorbe l’excès, charge R2 via JP1', 'منظّم تفرّعي: R1 على التسلسل وD1 تمتص الزائد والحمل R2 عبر JP1', 'Shunt regulator: series R1, D1 sinks the excess, load R2 via JP1');
  }
  b.net({ paths: [[j.p2, [16, j.p2[1]], [16, bot], [60, bot]]], v: 0, flow });
  if (L.R) b.co(32, top, 0.7, `R = ${L.R}`, SKY, -30, -50);
  b.co(52, 33, 2, `V_Z = ${L.Vz}${L.ref ? ` · ${L.ref}` : ''}`, PINK, 90, -60);
  if (L.V) b.co(52, top, 0.2, `V = ${L.V}`, AMBER, 70, -40);
  if (L.I || L.Iz) b.co(52, 40, 2, `I = ${L.I ?? L.Iz}`, sim.hot === 'zener' ? RED : ORANGE, 90, 50);
  if (L.T) b.co(52, bot, 0.2, `T = ${L.T}${L.tc ? ` · ${L.tc}` : ''}`, ORANGE, -40, 45);
  if (L.rz) b.co(52, bot, 0.2, `r_z = ${L.rz}`, ORANGE, -40, 45);
  const region =
    sim.region === 'breakdown'
      ? tr(lang, 'claquage inverse (régulation)', 'انهيار عكسي (تنظيم)', 'reverse breakdown (regulation)')
      : sim.region === 'forward'
        ? tr(lang, 'polarisation directe', 'انحياز أمامي', 'forward bias')
        : sim.region === 'knee'
          ? tr(lang, 'coude', 'الركبة', 'knee')
          : tr(lang, 'bloquée', 'محجوبة', 'off');
  return tr(lang, `Diode Zener D1 polarisée par R1 · région : ${region}`, `ثنائي زينر D1 مستقطب بـ R1 · المنطقة: ${region}`, `Zener diode D1 biased through R1 · region: ${region}`);
}

export const ZenerPcbView: React.FC<Props> = ({ params, sim, lang }) => (
  <PcbFrame
    lang={lang}
    build={(b) => buildBoard(b, params, sim, lang)}
    umax={params.topology === 'clipper' ? `${params.amplitudeV} V` : `${Math.abs(params.topology === 'design' ? params.vinMaxV : params.sourceV)} V`}
    tag="ZENER·LAB rev A · 2026-12"
  />
);
