import React from 'react';
import { Lang, tr } from '../types';
import { FET_SPECS, MosfetSimParams, MosfetSimReadout } from '../utils/mosfetPhysics';
import { Pcb, PcbFrame, Pt, clamp } from './pcb/PcbEngine';

/**
 * Vue « carte électronique » réaliste de la filière MOSFET : interrupteur côté bas (ou côté
 * haut en P-MOS), inverseur CMOS (ch. 4), convertisseur boost (ch. 7), pont en H ou charge
 * électronique (ch. 8). Les grandeurs proviennent de la simulation.
 */

interface Props {
  params: MosfetSimParams;
  sim: MosfetSimReadout;
  lang: Lang;
}

const PINK = '#f0abfc';
const AMBER = '#fcd34d';
const SKY = '#7dd3fc';
const ORANGE = '#fdba74';
const RED = '#f87171';

const fA = (a: number) => (Math.abs(a) < 1 ? `${(a * 1000).toFixed(0)} mA` : `${a.toFixed(2)} A`);
const fR = (r: number) => (r >= 1e6 ? '∞' : r >= 1000 ? `${(r / 1000).toFixed(1)} kΩ` : r >= 1 ? `${r.toFixed(2)} Ω` : `${(r * 1000).toFixed(0)} mΩ`);

function buildBoard(b: Pcb, p: MosfetSimParams, sim: MosfetSimReadout, lang: Lang): string {
  const top = 14;
  const bot = 52;
  const spec = p.fetPolarity === 'PMOS' && p.chapterId === 3 ? FET_SPECS.irf9540 : FET_SPECS[p.fetModel];
  const part = spec.name.split(' ')[0];
  const heat = clamp((sim.tempC - 40) / 90, 0, 1);
  const fd = clamp(Math.abs(sim.idA) / 5, 0, 1);
  const vdd = Math.max(1, p.vdd);
  const vn = (v: number, ref = vdd) => clamp(v / ref, 0, 1);
  const tC = `${sim.tempC.toFixed(0)} °C`;
  const fet = (ref: string, x: number, y: number, h = heat) => (spec === FET_SPECS['2n7000'] ? b.to92(ref, x, y, part, h > 0.05 ? { color: '#f97316', amount: 0.2 + 0.6 * h } : undefined) : b.to220(ref, x, y, part, h));

  // ---------------------------------------------- ch. 4 : inverseur CMOS
  if (p.chapterId === 4) {
    const j = b.terminal('J1', 8, 32, 90, '5 V');
    const inp = b.pot('RV1', 26, 34, p.cmosVin / 5, 'V_in');
    const hot = sim.shootThrough ? { color: '#ef4444', amount: 0.8 } : undefined;
    const qp = b.sot23('Q1', 52, 24, 'P', hot);
    const qn = b.sot23('Q2', 52, 40, 'N', hot);
    const led = b.led('D1', 76, 32, 90, vn(sim.vout, 5));
    const r = b.res('R1', 76, 44, 90, '331');
    const fs = sim.shootThrough ? 1 : 0.1;
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], [52, top], qp[2]], [[23.5, top], [23.5, inp[0][1] - 1], inp[0]]], v: 1, flow: fs });
    b.net({ paths: [[inp[1], [26, 46], [36, 46], [36, 32], [44, 32], [44, 26], [qp[0][0], 26], qp[0]], [[44, 32], [44, 37], [qn[0][0], 37], qn[0]]], v: vn(p.cmosVin, 5), flow: 0, w: 0.8 });
    b.net({ paths: [[qp[1], [qp[1][0], 30], [60, 30], [60, 34], [qn[2][0], 34], qn[2]], [[60, 30], [76, 30], [76, 29.5]]], v: vn(sim.vout, 5), flow: Math.max(fs, vn(sim.vout, 5) * 0.4) });
    b.net({ paths: [[led.p2, r.p1]], v: 0.2, flow: vn(sim.vout, 5) * 0.4, w: 0.9 });
    b.net({ paths: [[qn[1], [qn[1][0], bot], [16, bot], [16, j.p2[1]], j.p2], [[inp[2][0], bot], inp[2]], [r.p2, [76, bot]]], v: 0, flow: fs });
    b.co(52, 24, 1.1, `Q1 P-MOS`, SKY, 40, -80);
    b.co(52, 40, 1.1, `Q2 N-MOS`, SKY, 50, 70);
    b.co(26, 34, 11, `V_in = ${p.cmosVin.toFixed(2)} V`, ORANGE, -20, -80);
    b.co(76, 32, 1.2, `V_out = ${sim.vout.toFixed(2)} V`, PINK, 60, -60);
    if (sim.shootThrough) b.co(52, 32, 1, `${tr(lang, 'conduction croisée', 'توصيل متقاطع', 'shoot-through')} : ${fA(sim.idA)}`, RED, -60, 110);
    return tr(lang, 'Inverseur CMOS : Q1 (P) en haut, Q2 (N) en bas, grilles reliées à V_in', 'عاكس CMOS: Q1 (P) أعلى وQ2 (N) أسفل، البوابتان موصولتان بـ V_in', 'CMOS inverter: Q1 (P) on top, Q2 (N) below, gates tied to V_in');
  }

  // ---------------------------------------------- ch. 7 : boost
  if (p.chapterId === 7) {
    const vout = Math.max(sim.vout, p.boostVin);
    const ref = Math.max(vout, p.boostVin);
    const j = b.terminal('J1', 8, 32, 90, `${p.boostVin.toFixed(1)} V`);
    const l = b.inductor('L1', 34, top + 2, 0, 'smd', '22µ');
    const q = fet('Q1', 50, 34);
    const d = b.diode('D1', 62, top + 2, 0, { label: 'SS34' });
    const c = b.cap('C1', 76, 34, 90, 220e-6, 35, { charge: vn(vout, ref) });
    const r = b.res('R1', 88, 34, 90, '470');
    const u = b.soic8('U1', 28, 42, 'PWM');
    const sw = clamp(p.boostDuty / 100, 0, 1);
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top + 2], l.p1]], v: vn(p.boostVin, ref), flow: fd });
    b.net({ paths: [[l.p2, d.p1], [[46, top + 2], [50, top + 2], q[1]]], v: vn(vout, ref) * (1 - sw) + 0.05, ac: true, flow: fd });
    b.net({ paths: [[d.p2, [76, top + 2], c.p1], [[76, top + 2], [88, top + 2], r.p1]], v: vn(vout, ref), flow: fd * 0.6 });
    b.net({ paths: [[u[8], [u[8][0], 36], [40, 36], [40, 40], [q[0][0], 40], q[0]]], v: 0.3, ac: true, flow: 0.2, w: 0.7 });
    b.net({ paths: [[q[2], [q[2][0], bot], [16, bot], [16, j.p2[1]], j.p2], [[76, bot], c.p2], [[88, bot], r.p2], [[u[4][0], bot], u[4]]], v: 0, flow: fd });
    b.co(50, 34, 15, `D = ${p.boostDuty} %`, AMBER, -40, -110);
    b.co(88, top + 2, 0.2, `V_out = ${sim.vout.toFixed(1)} V`, PINK, -20, -60);
    b.co(34, top + 2, 4.5, `I_L = ${fA(sim.idA)}`, ORANGE, -40, -55);
    b.co(88, 38, 0.7, `η = ${sim.efficiencyPct.toFixed(0)} %`, SKY, 20, 85);
    return tr(lang, 'Convertisseur boost : Q1 charge L1, D1 restitue l’énergie vers C1 et R1', 'محوّل رافع: Q1 يشحن L1 وD1 يعيد الطاقة إلى C1 وR1', 'Boost converter: Q1 charges L1, D1 delivers the energy to C1 and R1');
  }

  // ---------------------------------------------- ch. 8 : pont en H / charge électronique
  if (p.chapterId === 8 && p.exampleId !== 'electronic-dc-load' && p.exampleId !== 'linear-electronic-load') {
    const j = b.terminal('J1', 8, 32, 90, `${p.vdd} V`);
    const st = p.hbridgeState;
    // Q1 haut-gauche, Q2 haut-droite, Q3 bas-gauche, Q4 bas-droite
    const onSet = st === 'FWD' ? [true, false, false, true] : st === 'REV' ? [false, true, true, false] : st === 'BRAKE' ? [false, false, true, true] : [false, false, false, false];
    const pos: Pt[] = [
      [34, 22],
      [80, 22],
      [34, 44],
      [80, 44],
    ];
    const qs = pos.map(([x, y], i) => fet(`Q${i + 1}`, x, y, onSet[i] ? heat + 0.15 : 0));
    const m = b.motor('M1', 57, 22, st === 'FWD' || st === 'REV' ? 2400 : 0, 'DC', { r: 7 });
    const fl = st === 'FWD' || st === 'REV' ? fd : 0;
    const vA = st === 'FWD' ? 1 : 0;
    const vB = st === 'REV' ? 1 : 0;
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], [80, top], qs[1][1]], [[34, top], qs[0][1]]], v: 1, flow: fl });
    b.net({ paths: [[qs[0][2], [36.54, 33], [qs[2][1][0], 33], qs[2][1]], [[36.54, 33], [44, 33], [44, 38], [m.p1[0], 38], m.p1]], v: vA, flow: fl, rev: st === 'REV' });
    b.net({ paths: [[qs[1][2], [82.54, 33], [qs[3][1][0], 33], qs[3][1]], [[82.54, 33], [70, 33], [70, 38], [m.p2[0], 38], m.p2]], v: vB, flow: fl, rev: st === 'FWD' });
    b.net({ paths: [[qs[2][2], [qs[2][2][0], bot], [16, bot], [16, j.p2[1]], j.p2], [[qs[3][2][0], bot], qs[3][2]]], v: 0, flow: fl });
    b.co(57, 22, 18, `${tr(lang, 'état', 'الحالة', 'state')} : ${st}`, AMBER, 60, -40);
    b.co(57, 38, 0.2, `V_moteur = ${sim.vout.toFixed(1)} V · I = ${fA(sim.idA)}`, PINK, -60, 90);
    if (sim.shootThrough) b.co(34, 33, 1, tr(lang, 'court-circuit de branche !', 'قصر في الفرع!', 'leg shoot-through!'), RED, -40, -100);
    return tr(lang, 'Pont en H : Q1-Q4 ou Q2-Q3 conduisent selon le sens, M1 au centre', 'جسر H: يوصل Q1-Q4 أو Q2-Q3 حسب الاتجاه، وM1 في الوسط', 'H-bridge: Q1-Q4 or Q2-Q3 conduct depending on direction, M1 in the middle');
  }

  // ---------------------------------------------- interrupteur (ch. 1-3, 5, 6, charge électronique)
  const pmos = p.fetPolarity === 'PMOS' || spec.polarity === 'PMOS';
  const j = b.terminal('J1', 8, 32, 90, `${p.vdd} V`);
  const motorLoad = p.chapterId === 6;
  const linear = p.chapterId === 8;
  const lampI = clamp(sim.conducting ? Math.abs(sim.idA) / Math.max(0.2, p.loadCurrentA || 1) : 0, 0, 1);
  const gIn = b.header('J2', 25, 40, ['IN', 'GND']);
  const gy = gIn[0][1];
  const rg = b.res('R_G', 34, gy, 0, p.rgOhms >= 1000 ? `${(p.rgOhms / 1000).toFixed(1)}k` : `${p.rgOhms}`);
  const pdOn = p.chapterId !== 1 || p.pullDown1M;
  const qx = 56;
  const q = fet('Q1', qx, 40);
  const gate: Pt = q[0];
  b.net({ paths: [[gIn[0], rg.p1], [rg.p2, [gate[0], gy], gate]], v: vn(sim.vgs, Math.max(vdd, sim.vgs)), flow: clamp(sim.igPeakMA / 50, 0, 1) * 0.6, w: 0.8 });
  if (pdOn) {
    const rpd = b.res('R_PD', 42, 46, 90, '105');
    b.net({ paths: [[[42, gy], rpd.p1]], v: vn(sim.vgs, Math.max(vdd, sim.vgs)), w: 0.8 });
    b.net({ paths: [[rpd.p2, [42, bot]]], v: 0, w: 0.8 });
  }
  if (!pmos) {
    const load = motorLoad ? b.motor('M1', 74, 22, sim.conducting ? 1800 : 0, 'DC', { r: 7 }) : linear ? b.res('R_S', 74, 26, 90, 'R10') : b.lamp('LA1', 74, 24, lampI);
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], [load.p1[0], top], load.p1]], v: 1, flow: fd });
    b.net({ paths: [[load.p2, [load.p2[0], 33], [qx, 33], q[1]]], v: vn(sim.vds), flow: fd, ac: sim.spikeV > vdd * 1.5 });
    if (motorLoad && p.flybackInstalled) {
      const d = b.diode('D1', 88, 24, -90, { label: 'SS54' });
      b.net({ paths: [[[load.p2[0], 33], [88, 33], d.p1], [d.p2, [88, top], [load.p1[0], top]]], v: 0.8, w: 1, flow: sim.bodyDiodeActive ? fd : 0 });
    }
    b.net({ paths: [[q[2], [q[2][0], bot], [16, bot], [16, j.p2[1]], j.p2], [gIn[1], [27, gIn[1][1]], [27, bot]]], v: 0, flow: fd });
  } else {
    const load = b.lamp('LA1', 80, 40, lampI);
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], [q[2][0], top], q[2]]], v: 1, flow: fd });
    b.net({ paths: [[q[1], [q[1][0], 47], [load.p1[0], 47], load.p1]], v: vn(vdd - Math.abs(sim.vds)), flow: fd });
    b.net({ paths: [[load.p2, [load.p2[0], bot], [16, bot], [16, j.p2[1]], j.p2], [gIn[1], [27, gIn[1][1]], [27, bot]]], v: 0, flow: fd });
  }
  b.co(qx, 40, 15, `${part} · ${tC}`, heat > 0.4 ? RED : AMBER, 40, -110);
  b.co(gate[0], gy, 0.2, `V_GS = ${sim.vgs.toFixed(2)} V · V_th = ${sim.vth.toFixed(1)} V`, SKY, -150, 80);
  b.co(qx, 33, 0.2, `I_D = ${fA(sim.idA)} · R_DS = ${fR(sim.rdsOhms)}`, ORANGE, 130, -10);
  b.co(qx + 2.5, bot, 0.2, `V_DS = ${sim.vds.toFixed(2)} V · P = ${sim.powerW.toFixed(2)} W`, PINK, 90, 40);
  if (sim.spikeV > vdd * 1.5) b.co(qx, 33, 2, `${tr(lang, 'pic', 'ذروة', 'spike')} ${sim.spikeV.toFixed(0)} V`, RED, -110, -70);
  const region = { cutoff: tr(lang, 'bloqué', 'مسدود', 'cut-off'), ohmic: tr(lang, 'ohmique (canal ouvert)', 'أومي (قناة مفتوحة)', 'ohmic (channel open)'), saturation: tr(lang, 'saturation (canal pincé)', 'إشباع (قناة مختنقة)', 'saturation (pinched)'), breakdown: tr(lang, 'claquage', 'انهيار', 'breakdown') }[sim.region];
  return pmos
    ? tr(lang, `Interrupteur côté haut P-MOS ${part} · ${region}`, `مفتاح جانب علوي P-MOS ${part} · ${region}`, `High-side P-MOS switch ${part} · ${region}`)
    : tr(lang, `Interrupteur côté bas ${part} : J2 → R_G → grille · ${region}`, `مفتاح جانب سفلي ${part}: J2 ← R_G ← البوابة · ${region}`, `Low-side switch ${part}: J2 → R_G → gate · ${region}`);
}

export const MosfetPcbView: React.FC<Props> = ({ params, sim, lang }) => (
  <PcbFrame
    lang={lang}
    build={(b) => buildBoard(b, params, sim, lang)}
    umax={params.chapterId === 7 ? `${Math.max(sim.vout, params.boostVin).toFixed(1)} V` : params.chapterId === 4 ? '5 V' : `${params.vdd} V`}
    tag="MOSFET·LAB rev A · 2026-12"
  />
);
