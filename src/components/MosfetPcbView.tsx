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

  const fW = (w: number) => (Math.abs(w) < 1 ? `${(w * 1000).toFixed(0)} mW` : `${w.toFixed(2)} W`);
  const gateNet = (from: Pt, to: Pt, yy: number, bridge?: [number, number]) => {
    if (!bridge) {
      b.net({ paths: [[from, [from[0], yy], [to[0], yy], to]], v: 0.5, ac: true, flow: 0.25, w: 0.7 });
      return;
    }
    const [x1, x2] = bridge;
    b.net({ paths: [[from, [from[0], yy], [x1, yy]], [[x2, yy], [to[0], yy], to]], bottom: [b.bottomBridge([[x1, yy], [x2, yy]])], v: 0.5, ac: true, flow: 0.25, w: 0.7 });
  };

  // ---------------------------------------------- ch. 3 : N-MOS côté haut, source suiveur ou bootstrap
  if (p.exampleId === 'nmos-highside-bootstrap' && sim.stage) {
    const boot = p.hsDrive === 'bootstrap';
    const on = sim.conducting;
    const j = b.terminal('J1', 8, 32, 90, `${p.vdd} V`);
    const q = b.to220('Q1', 44, 30, 'IRLZ44N', heat);
    const load = b.lamp('LA1', 80, 44, on ? clamp(sim.vout / vdd, 0, 1) : 0);
    const vS = vn(sim.stage.vs);
    // +U → drain (par la gauche, sous le boîtier)
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], [boot ? 57 : 36, top]], [[36, top], [36, 35], [44, 35], q[1]]], v: 1, flow: fd });
    // source → charge → masse
    b.net({ paths: [[q[2], [46.54, 38], [load.p1[0], 38], load.p1], ...(boot ? [[[66, 38], [66, 16], [61.905, 16], [61.905, 21]] as Pt[], [[54, 38], [54, 23.6]] as Pt[]] : [])], v: vS, ac: p.pwmDuty < 100, flow: fd });
    b.net({ paths: [[load.p2, [load.p2[0], bot], [16, bot], [16, j.p2[1]], j.p2]], v: 0, flow: fd });
    if (boot) {
      const u = b.soic8('U1', 60, 24, 'IR2117');
      const c = b.cap('C1', 54, 22, 90, 100e-9, 50, { charge: 0.8 });
      const dB = b.diode('D2', 57, 16.5, -90, { label: 'UF4007', size: 0.8 });
      // HO → grille, pont sous le rail +U
      b.net({ paths: [[q[0], [41.46, 16]], [[41.46, 11.5], [60.635, 11.5], u[6]]], bottom: [b.bottomBridge([[41.46, 16], [41.46, 11.5]])], v: vn(sim.stage.vg, vdd + 12), ac: true, flow: 0.25, w: 0.7 });
      // VB ← C_boot ← D_boot
      b.net({ paths: [[c.p1, [54, 19.6], [59.365, 19.6], u[7]], [dB.p1, [57, 19.6]]], v: vn(sim.stage.vg, vdd + 12), ac: true, flow: 0.15, w: 0.7 });
      b.net({ paths: [[[57, top], dB.p2]], v: 1, w: 0.7 });
      b.net({ paths: [[u[3], [60.635, bot]]], v: 0, w: 0.7 });
      b.co(60, 24, 1.2, `V_G = ${sim.stage.vg.toFixed(1)} V · V_GS = ${sim.vgs.toFixed(1)} V`, AMBER, 110, -45);
      if (sim.stage.droopV !== undefined) b.co(54, 22, 2, `ΔV_boot = ${sim.stage.droopV.toFixed(2)} V`, SKY, 20, -100);
    } else {
      const hdr = b.header('J2', 26, 24, ['IN', 'GND']);
      const rg = b.res('R1', 41.46, 22, 90, '101');
      b.net({ paths: [[hdr[0], [30, hdr[0][1]], [30, 18], [34, 18]], [[38, 18], [41.46, 18], rg.p1], [rg.p2, q[0]]], bottom: [b.bottomBridge([[34, 18], [38, 18]])], v: 1, ac: true, flow: 0.2, w: 0.7 });
      b.net({ paths: [[hdr[1], [28, hdr[1][1]], [28, bot]]], v: 0, w: 0.7 });
      b.co(41.46, 22, 1, `V_G = ${p.vdd} V · V_GS = ${sim.vgs.toFixed(2)} V`, RED, -30, -95);
    }
    b.co(44, 30, 15, `IRLZ44N · ${tC} · ${fW(sim.powerW)}`, heat > 0.4 ? RED : AMBER, -70, -60);
    b.co(66, 38, 0.2, `V_S = ${sim.stage.vs.toFixed(2)} V · I = ${fA(sim.idA)}`, PINK, 40, 70);
    return boot
      ? tr(lang, 'N-MOS côté haut : U1 (IR2117) et C1/D2 portent la grille de Q1 au-dessus de +U', 'N-MOS في الجهة العليا: يرفع U1 (IR2117) وC1/D2 بوابة Q1 فوق +U', 'High-side N-MOS: U1 (IR2117) with C1/D2 lifts Q1’s gate above +U')
      : tr(lang, 'N-MOS côté haut, grille pilotée en 0/12 V par J2 et R1 : Q1 travaille en source suiveur', 'N-MOS في الجهة العليا، بوابة تُقاد بـ 0/12 V عبر J2 وR1: يعمل Q1 تابعاً للمصدر', 'High-side N-MOS, gate driven 0/12 V through J2 and R1: Q1 works as a source follower');
  }

  // ---------------------------------------------- ch. 4 : demi-pont synchrone
  if (p.exampleId === 'sync-half-bridge' && sim.stage) {
    const sync = p.syncRect;
    const j = b.terminal('J1', 8, 32, 90, `${p.vdd} V`);
    const hq = sim.shootThrough ? 0.9 : clamp(sim.powerW / 2, 0, 0.6);
    const q1 = b.to220('Q1', 26, 42, 'IRLZ44N', hq);
    const u = b.soic8('U1', 30, 26, 'IR2181');
    const l = b.inductor('L1', 58, 38, 0, 'drum', '47µ');
    const r = b.res('R_L', 76, 44, 90, `${(sim.vout / Math.max(0.1, p.loadCurrentA)).toFixed(1)}`.replace('.', 'R'));
    const swV = clamp(p.pwmDuty / 100, 0.05, 1);
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], [20, top], [20, 47], [26, 47], q1[1]]], v: 1, flow: fd });
    gateNet(u[1], q1[0], 33);
    const sw: Pt[][] = [[q1[2], [28.54, 38], [l.p1[0], 38], l.p1]];
    if (sync) {
      const q2 = b.to220('Q2', 38, 42, 'IRLZ44N', hq * 0.8);
      b.net({ paths: [[u[4], [31.905, 33], [35.46, 33], [35.46, 36]], [[35.46, 40.5], q2[0]]], bottom: [b.bottomBridge([[35.46, 36], [35.46, 40.5]])], v: 0.5, ac: true, flow: 0.25, w: 0.7 });
      b.net({ paths: [...sw, [q2[1], [38, 38]]], v: swV, ac: true, flow: fd });
      b.net({ paths: [[q2[2], [40.54, bot]]], v: 0, flow: fd });
    } else {
      const d = b.diode('D2', 38, 44, 90, { label: 'SS54' });
      b.net({ paths: [...sw, [d.p1, [38, 38]]], v: swV, ac: true, flow: fd });
      b.net({ paths: [[d.p2, [38, bot]]], v: 0, flow: fd });
    }
    b.net({ paths: [[l.p2, [76, 38], r.p1]], v: vn(sim.vout), flow: fd });
    b.net({ paths: [[r.p2, [76, bot], [16, bot], [16, j.p2[1]], j.p2]], v: 0, flow: fd });
    b.co(30, 26, 1.2, sync ? `t_m = ${p.deadTimeNs} ns · f = ${p.pwmFreqKHz} kHz` : `f = ${p.pwmFreqKHz} kHz`, AMBER, 30, -95);
    b.co(26, 42, 15, `α = ${p.pwmDuty} % · ${tC}`, sim.shootThrough ? RED : AMBER, -40, 100);
    b.co(76, 40, 0.2, `⟨u⟩ = ${sim.vout.toFixed(2)} V · I = ${fA(p.loadCurrentA)}`, PINK, 40, -70);
    b.co(40, bot, 0.2, `P = ${fW(sim.powerW)} · η = ${sim.efficiencyPct.toFixed(1)} %`, sim.shootThrough ? RED : SKY, 90, 50);
    if (sim.shootThrough) b.co(32, 38, 0.5, tr(lang, 'conduction croisée !', 'توصيل متقاطع!', 'shoot-through!'), RED, -60, 110);
    return sync
      ? tr(lang, 'Demi-pont synchrone : U1 (IR2181) commande Q1 et Q2 en complémentaire, séparés par le temps mort', 'نصف جسر متزامن: يقود U1 (IR2181) Q1 وQ2 بالتكامل، مفصولين بالزمن الميت', 'Synchronous half bridge: U1 (IR2181) drives Q1 and Q2 complementarily, separated by the dead time')
      : tr(lang, 'Demi-pont non synchrone : Q1 découpe, la Schottky D2 assure la roue libre', 'نصف جسر غير متزامن: يقطّع Q1 ويتولّى شوتكي D2 الدوران الحرّ', 'Non-synchronous half bridge: Q1 switches, Schottky D2 freewheels');
  }

  // ---------------------------------------------- ch. 9 : buck synchrone
  if (p.chapterId === 9 && sim.stage?.buck) {
    const bk = sim.stage.buck;
    const sync = p.syncRect;
    const j = b.terminal('J1', 8, 32, 90, `${p.vdd} V`);
    const q1 = b.to220('Q1', 26, 42, 'IRLZ44N', clamp(sim.powerW / 3, 0, 0.6));
    const u = b.soic8('U1', 30, 26, sync ? 'IR2181' : 'IR2117');
    const l = b.inductor('L1', 56, 38, 0, 'drum', `${p.buckLuH}µ`, { glow: { color: '#a78bfa', amount: clamp(bk.dI / 4, 0.05, 0.4) } });
    const c = b.cap('C1', 68, 44, 90, p.buckCuF * 1e-6, 25, { charge: 0.7 });
    const r = b.powerRes('RL', 84, 26, `${(sim.vout / Math.max(0.1, p.loadCurrentA)).toFixed(2)} Ω`, clamp(sim.vout * p.loadCurrentA / 30, 0, 0.8));
    const swV = clamp(bk.d, 0.05, 1);
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], [20, top], [20, 47], [26, 47], q1[1]]], v: 1, flow: fd });
    gateNet(u[1], q1[0], 33);
    const sw: Pt[][] = [[q1[2], [28.54, 38], [l.p1[0], 38], l.p1]];
    if (sync) {
      const q2 = b.to220('Q2', 38, 42, 'IRLZ44N', clamp(sim.powerW / 4, 0, 0.5));
      b.net({ paths: [[u[4], [31.905, 33], [35.46, 33], [35.46, 36]], [[35.46, 40.5], q2[0]]], bottom: [b.bottomBridge([[35.46, 36], [35.46, 40.5]])], v: 0.5, ac: true, flow: 0.25, w: 0.7 });
      b.net({ paths: [...sw, [q2[1], [38, 38]]], v: swV, ac: true, flow: fd });
      b.net({ paths: [[q2[2], [40.54, bot]]], v: 0, flow: fd });
    } else {
      const d = b.diode('D2', 38, 44, 90, { label: 'SS54' });
      b.net({ paths: [...sw, [d.p1, [38, 38]]], v: swV, ac: true, flow: fd });
      b.net({ paths: [[d.p2, [38, bot]]], v: 0, flow: fd });
    }
    b.net({ paths: [[l.p2, [68, 38], c.p1], [[68, 38], [72, 38], [72, 26], r.p1]], v: vn(sim.vout), flow: fd });
    b.net({ paths: [[r.p2, [97, 26], [97, bot], [16, bot], [16, j.p2[1]], j.p2], [c.p2, [68, bot]]], v: 0, flow: fd });
    b.co(30, 26, 1.2, `D = ${(bk.d * 100).toFixed(1)} % · f = ${p.pwmFreqKHz} kHz`, AMBER, 30, -95);
    b.co(56, 38, 5, `ΔI_L = ${bk.dI.toFixed(2)} A`, '#c4b5fd', -10, -110);
    b.co(68, 44, 6, `Δv = ${(bk.vRipple * 1000).toFixed(1)} mV`, PINK, 60, 80);
    b.co(84, 26, 4, `${sim.vout.toFixed(1)} V · ${fA(p.loadCurrentA)}`, PINK, 20, -70);
    b.co(40, bot, 0.2, `P = ${fW(sim.powerW)} · η = ${sim.efficiencyPct.toFixed(1)} %`, SKY, 60, 50);
    return sync
      ? tr(lang, 'Buck synchrone : Q1/Q2 découpent, L1 lisse le courant, C1 lisse la tension', 'خافض متزامن: يقطّع Q1/Q2، ويملّس L1 التيار وC1 الجهد', 'Synchronous buck: Q1/Q2 switch, L1 smooths the current, C1 the voltage')
      : tr(lang, 'Buck à diode : Q1 découpe, la Schottky D2 assure la roue libre', 'خافض بثنائي: يقطّع Q1 ويتولّى شوتكي D2 الدوران الحرّ', 'Diode buck: Q1 switches, Schottky D2 freewheels');
  }

  // ---------------------------------------------- ch. 10 : MOSFET en parallèle
  if (p.chapterId === 10 && sim.stage?.par) {
    const par = sim.stage.par;
    const n = par.n;
    const j = b.terminal('J1', 8, 32, 90, tr(lang, 'Charge', 'الحمل', 'Load'));
    const x0 = 34;
    const dx = 15;
    const xs = Array.from({ length: n }, (_, k) => x0 + k * dx);
    const cx = (xs[0] + xs[n - 1]) / 2;
    const tHot = Math.max(...par.tj);
    b.heatsink(cx, 36, Math.max(16, (n - 1) * dx + 14), 4 + 2 * n, clamp((tHot - 40) / 100, 0, 1));
    const qs = xs.map((x, k) => b.to220(`Q${k + 1}`, x, 36, 'IRF540N', clamp((par.tj[k] - 40) / 100, 0, 1)));
    const h = b.header('J2', 92, 44, ['G', 'S']);
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], [xs[n - 1], top]], ...qs.map((q) => [q[1], [q[1][0], top]] as Pt[])], v: 0.3, flow: fd });
    b.net({ paths: [[h[1], [88, h[1][1]], [88, bot], [16, bot], [16, j.p2[1]], j.p2], ...qs.map((q) => [q[2], [q[2][0], bot]] as Pt[])], v: 0, flow: fd });
    b.net({ paths: [], bottom: [b.bottomBridge([qs[0][0], [qs[0][0][0], 44], h[0]]), ...qs.slice(1).map((q) => b.bottomBridge([q[0], [q[0][0], 44]]))], v: 0.5, flow: 0.1, w: 0.7 });
    qs.forEach((q, k) => b.co(xs[k], 36, 12, `${par.i[k].toFixed(1)} A · ${par.tj[k].toFixed(0)} °C`, par.tj[k] > 125 ? RED : AMBER, -20 + 30 * k, -110 + (k % 2) * 30));
    b.co(16, bot, 0.2, `${fA(p.loadCurrentA)} · P = ${fW(par.pTot)}`, SKY, 40, 60);
    return tr(lang, `${n} IRF540N en parallèle sur un dissipateur commun de ${p.rthSa} K/W`, `${n} IRF540N على التوازي فوق مبدّد مشترك ${p.rthSa} K/W`, `${n} IRF540N in parallel on a shared ${p.rthSa} K/W heatsink`);
  }

  // ---------------------------------------------- ch. 10 : régime linéaire et SOA
  if (p.chapterId === 10 && sim.stage?.soa) {
    const so = sim.stage.soa;
    const j = b.terminal('J1', 8, 32, 90, `${p.linVds} V`);
    const hq = clamp((so.tj - 40) / 120, 0, 1);
    if (p.heatsink) b.heatsink(50, 34, 20, 8, hq);
    const q = b.to220('Q1', 50, 34, 'IRF540N', hq);
    const rs = b.res('R1', 64, 44, 90, 'R10');
    const h = b.header('J2', 88, 40, ['V_G', 'GND']);
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], [50, top], q[1]]], v: 1, flow: fd });
    b.net({ paths: [[q[2], [52.54, 38], [64, 38], rs.p1]], v: 0.05, flow: fd });
    b.net({ paths: [[rs.p2, [64, bot]], [h[1], [84, h[1][1]], [84, bot], [16, bot], [16, j.p2[1]], j.p2]], v: 0, flow: fd });
    b.net({ paths: [], bottom: [b.bottomBridge([q[0], [47.46, 46], [80, 46], [80, h[0][1]], h[0]])], v: 0.3, flow: 0.05, w: 0.7 });
    b.co(50, 34, 16, `P = ${fW(so.p)} · T_j = ${so.tj.toFixed(0)} °C`, so.tj > 175 ? RED : so.tj > 125 ? ORANGE : AMBER, -40, -60);
    b.co(16, top, 0.2, `I_D = ${fA(p.loadCurrentA)}`, SKY, 40, -60);
    return p.heatsink
      ? tr(lang, `IRF540N en régime linéaire sur dissipateur ${p.rthSa} K/W`, `IRF540N في النظام الخطي على مبدّد ${p.rthSa} K/W`, `IRF540N in linear mode on a ${p.rthSa} K/W heatsink`)
      : tr(lang, 'IRF540N en régime linéaire, boîtier nu (62 K/W)', 'IRF540N في النظام الخطي، علبة عارية (62 K/W)', 'IRF540N in linear mode, bare package (62 K/W)');
  }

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
    b.net({ paths: [[qn[1], [qn[1][0], bot], [16, bot], [16, j.p2[1]], j.p2], [inp[2], [inp[2][0], bot]], [r.p2, [76, bot]]], v: 0, flow: fs });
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
    b.net({ paths: [[q[2], [q[2][0], bot], [16, bot], [16, j.p2[1]], j.p2], [c.p2, [76, bot]], [r.p2, [88, bot]], [u[4], [u[4][0], bot]]], v: 0, flow: fd });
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
    const nnEx = p.exampleId === 'nmos-hbridge-driver';
    const hiPart = nnEx ? (p.bridgeTech === 'NN' ? 'IRF540N' : 'IRF9540N') : undefined;
    const qs = pos.map(([x, y], i) => (nnEx ? b.to220(`Q${i + 1}`, x, y, i < 2 ? hiPart! : 'IRF540N', onSet[i] ? heat + 0.15 : 0) : fet(`Q${i + 1}`, x, y, onSet[i] ? heat + 0.15 : 0)));
    if (nnEx && p.bridgeTech === 'NN') {
      const u1 = b.soic8('U1', 24, 34, 'IR2104');
      const u2 = b.soic8('U2', 92, 34, 'IR2104');
      gateNet(u1[5], qs[0][0], 27);
      gateNet(u1[4], qs[2][0], 41);
      b.net({ paths: [[u2[8], [90.095, 27], [84, 27]], [[78.8, 27], [77.46, 27], qs[1][0]]], bottom: [b.bottomBridge([[84, 27], [78.8, 27]])], v: 0.5, ac: true, flow: 0.25, w: 0.7 });
      b.net({ paths: [[u2[1], [90.095, 41], [84, 41]], [[78.8, 41], [77.46, 41], qs[3][0]]], bottom: [b.bottomBridge([[84, 41], [78.8, 41]])], v: 0.5, ac: true, flow: 0.25, w: 0.7 });
      b.co(24, 34, 1.2, `V_G(Q1, Q2) = ${(p.vdd + 10).toFixed(0)} V`, AMBER, -20, 110);
    } else if (nnEx) {
      b.co(34, 22, 15, `V_G = 0 V → V_GS = −${p.vdd} V`, AMBER, -40, -60);
    }
    if (nnEx && sim.stage) b.co(57, bot, 0.2, `P = ${fW(sim.powerW)} · R = ${(sim.stage.rPath! * 1000).toFixed(0)} mΩ`, SKY, 100, 50);
    const m = b.motor('M1', 57, 22, st === 'FWD' || st === 'REV' ? 2400 : 0, 'DC', { r: 7 });
    const fl = st === 'FWD' || st === 'REV' ? fd : 0;
    const vA = st === 'FWD' ? 1 : 0;
    const vB = st === 'REV' ? 1 : 0;
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], [80, top], qs[1][1]], [[34, top], qs[0][1]]], v: 1, flow: fl });
    b.net({ paths: [[qs[0][2], [36.54, 33], [qs[2][1][0], 33], qs[2][1]], [[36.54, 33], [44, 33], [44, 38], [m.p1[0], 38], m.p1]], v: vA, flow: fl, rev: st === 'REV' });
    b.net({ paths: [[qs[1][2], [82.54, 33], [qs[3][1][0], 33], qs[3][1]], [[82.54, 33], [70, 33], [70, 38], [m.p2[0], 38], m.p2]], v: vB, flow: fl, rev: st === 'FWD' });
    b.net({ paths: [[qs[2][2], [qs[2][2][0], bot], [16, bot], [16, j.p2[1]], j.p2], [qs[3][2], [qs[3][2][0], bot]]], v: 0, flow: fl });
    b.co(57, 22, 18, `${tr(lang, 'état', 'الحالة', 'state')} : ${st}`, AMBER, 60, -40);
    b.co(57, 38, 0.2, `V_moteur = ${sim.vout.toFixed(1)} V · I = ${fA(sim.idA)}`, PINK, -60, 90);
    if (sim.shootThrough) b.co(34, 33, 1, tr(lang, 'court-circuit de branche !', 'قصر في الفرع!', 'leg shoot-through!'), RED, -40, -100);
    return tr(lang, 'Pont en H : Q1-Q4 ou Q2-Q3 conduisent selon le sens, M1 au centre', 'جسر H: يوصل Q1-Q4 أو Q2-Q3 حسب الاتجاه، وM1 في الوسط', 'H-bridge: Q1-Q4 or Q2-Q3 conduct depending on direction, M1 in the middle');
  }

  // ---------------------------------------------- catalogue : interrupteur crépusculaire LDR
  if (p.exampleId === 'mos-night-switch') {
    const light = clamp(p.luxLevel / 100, 0, 1);
    const ldrKOhm = 1 + Math.pow(light, 1.8) * 180;
    const on = sim.conducting;
    const j = b.terminal('J1', 8, 32, 90, '5 V');
    const rPull = b.res('R1', 28, 22, 90, '104');
    const ldr = b.ldr('LDR1', 28, 42, light);
    const rg = b.res('R2', 41, 32, 0, '102');
    const q = b.to220('Q1', 56, 38, 'IRLZ44N', 0);
    const rLed = b.res('R3', 72, 21, 90, '150');
    b.bargraph('LED1', 86, 34, 90, on ? 1 : 0);
    const lamp = b.lamp('LA1', 72, 34, on ? 0.95 : 0);
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], [72, top], rLed.p1], [[28, top], rPull.p1]], v: 1, flow: on ? 0.45 : 0.05 });
    b.net({ paths: [[rPull.p2, [28, 32], ldr.p1], [[28, 32], rg.p1]], v: vn(sim.vgs, 5), flow: 0.08, w: 0.85 });
    b.net({ paths: [[rg.p2, [q[0][0], 32], q[0]]], v: vn(sim.vgs, 5), flow: 0.05, w: 0.85 });
    b.net({ paths: [[rLed.p2, lamp.p1]], v: on ? 0.9 : 1, flow: on ? 0.5 : 0 });
    b.net({ paths: [[lamp.p2, [72, 44], [q[1][0], 44], q[1]]], v: vn(sim.vds, 5), flow: on ? 0.5 : 0 });
    b.net({ paths: [[ldr.p2, [28, bot]], [q[2], [q[2][0], bot], [16, bot], [16, j.p2[1]], j.p2]], v: 0, flow: on ? 0.5 : 0.05 });
    b.co(28, 42, 3.2, `LDR ≈ ${Math.round(ldrKOhm)} kΩ · ${p.luxLevel}%`, AMBER, -50, -90);
    b.co(41, 32, 0.8, `V_GS = ${sim.vgs.toFixed(1)} V`, SKY, -20, -100);
    b.co(56, 38, 15, `IRLZ44N · ${on ? 'ON' : 'OFF'}`, on ? '#86efac' : ORANGE, 20, -105);
    b.co(72, 34, 4, on ? `I_D = ${fA(sim.idA)}` : '0 µA', PINK, 60, 75);
    return on
      ? tr(lang, 'Interrupteur crépusculaire LDR : nuit détectée, LDR haute impédance → V_GS = 4,2 V, Q1 allume la rampe LED', 'مفتاح ليلي LDR: تم رصد الظلام، مقاومة LDR مرتفعة ← V_GS = 4.2 V، يشغّل Q1 الإضاءة', 'LDR night switch: darkness detected, high LDR resistance → V_GS = 4.2 V, Q1 drives the LED strip')
      : tr(lang, 'Interrupteur crépusculaire LDR : jour détecté, V_GS = 1,1 V < V_th → Q1 bloqué (consommation nulle)', 'مفتاح ليلي LDR: تم رصد النهار، V_GS = 1.1 V < V_th ← Q1 مسدود (استهلاك معدوم)', 'LDR night switch: daylight detected, V_GS = 1.1 V < V_th → Q1 cut off (zero drain)');
  }

  // ---------------------------------------------- catalogue : banc de test MOSFET au multimètre
  if (p.exampleId === 'mos-multimeter-tester') {
    const shorted = p.testerType === 'shorted_gate';
    const isPmos = p.testerType === 'pmos_gds';
    const part = shorted ? 'MOSFET HS' : isPmos ? 'IRF9540N' : 'IRLZ44N';
    const j = b.terminal('J1', 8, 32, 90, '3 V');
    const probes = b.header('J2', 24, 32, ['G', 'D', 'S']);
    const tGate = b.touch('TP1', 38, 22, tr(lang, 'CAPA G-S', 'بوابة G', 'GATE TAP'), p.testerGateCharged ? { color: '#38bdf8', amount: 0.7 } : undefined, 8, 6);
    const q = b.to220('Q1', 56, 36, part, shorted ? 0.95 : 0);
    const rLed = b.res('R1', 76, 22, 90, '101');
    const dInd = b.led('D1', 76, 34, 90, sim.meterDeflection > 0.7 ? 0.95 : sim.meterDeflection > 0.4 ? 0.55 : 0, shorted ? '#ef4444' : sim.bodyDiodeActive ? '#f59e0b' : '#22c55e');
    b.bargraph('DMM', 80, 48, 0, sim.meterDeflection);
    const bIdx = clamp(p.blackPin - 1, 0, 2);
    const rIdx = clamp(p.redPin - 1, 0, 2);
    const pinLbl = (pin: number) => (pin === 1 ? 'G' : pin === 2 ? 'D' : 'S');
    const activeV = sim.meterDeflection > 0.7 ? 0.9 : 0.15;
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], [76, top], rLed.p1]], v: 1, flow: sim.meterDeflection > 0.7 ? 0.4 : 0.03 });
    b.net({ paths: [[probes[0], [32, probes[0][1]], [32, 22], tGate.a], [tGate.b, [53.46, 22], q[0]]], v: p.testerGateCharged ? 1 : 0.05, flow: p.testerGateCharged ? 0.15 : 0, w: 0.85 });
    b.net({ paths: [[probes[1], [48, probes[1][1]], [48, 43], [56, 43], q[1]]], v: activeV, flow: sim.conducting ? 0.35 : 0, w: 0.85 });
    b.net({ paths: [[probes[2], [30, probes[2][1]], [30, 48], [58.54, 48], q[2]]], v: 0, flow: sim.bodyDiodeActive || sim.conducting ? 0.35 : 0, w: 0.85 });
    b.net({ paths: [[rLed.p2, dInd.p1]], v: activeV, flow: sim.meterDeflection > 0.7 ? 0.4 : 0 });
    b.net({ paths: [[dInd.p2, [76, 41], [62, 41], [62, 36], [56, 36], q[1]]], v: vn(sim.vds, 3), flow: sim.meterDeflection > 0.7 ? 0.4 : 0 });
    b.net({ paths: [[q[2], [q[2][0], bot], [16, bot], [16, j.p2[1]], j.p2]], v: 0, flow: sim.meterDeflection > 0.7 ? 0.4 : 0 });
    b.co(24, 32, 1.5, `${tr(lang, 'Noir(+)', 'أسود(+)', 'Black(+)')}=${pinLbl(p.blackPin)} · ${tr(lang, 'Rouge(−)', 'أحمر(−)', 'Red(−)')}=${pinLbl(p.redPin)}`, SKY, -30, -105);
    b.co(38, 22, 2, p.testerGateCharged ? tr(lang, 'Grille chargée', 'البوابة مشحونة', 'Gate charged') : tr(lang, 'Grille déchargée', 'البوابة مفرغة', 'Gate discharged'), AMBER, 0, -90);
    b.co(56, 36, 15, `${part} · R = ${fR(sim.rdsOhms)}`, shorted ? RED : sim.bodyDiodeActive ? ORANGE : '#86efac', 40, -105);
    b.co(probes[bIdx][0], probes[bIdx][1], 0.5, `+`, '#e2e8f0', -35, 30);
    b.co(probes[rIdx][0], probes[rIdx][1], 0.5, `−`, RED, -35, 60);
    if (shorted) return tr(lang, 'Testeur MOSFET : court-circuit franc (G-D-S percé) — la LED rouge et le bargraphe s’emballent immédiatement', 'مختبر الموسفيت: قصر كامل (تلف G-D-S) — يضيء المصباح الأحمر والعمود فوراً', 'MOSFET tester: shorted device (blown G-D-S) — red LED and bargraph slam full scale');
    if (sim.bodyDiodeActive) return tr(lang, 'Testeur MOSFET : diode de corps passante entre S et D', 'مختبر الموسفيت: ثنائي الجسم موصل بين S وD', 'MOSFET tester: body diode conducting between S and D');
    return sim.conducting
      ? tr(lang, 'Testeur MOSFET : capacité de grille chargée, le canal D-S reste conducteur même après retrait de la pointe', 'مختبر الموسفيت: سعة البوابة مشحونة، تبقى قناة D-S موصلة حتى بعد رفع المجس', 'MOSFET tester: gate capacitance charged, D-S channel stays latched on')
      : tr(lang, 'Testeur MOSFET : circuit ouvert (V_GS = 0 V) — touchez la grille pour verrouiller le canal', 'مختبر الموسفيت: دارة مفتوحة (V_GS = 0 V) — المس البوابة لتوصيل القناة', 'MOSFET tester: open circuit (V_GS = 0 V) — tap the gate to latch the channel on');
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
  const regionTxt = sim.overheated ? `${region} · ${tr(lang, 'surchauffe', 'سخونة زائدة', 'overheating')} (${tC})` : region;
  return pmos
    ? tr(lang, `Interrupteur côté haut P-MOS ${part} · ${regionTxt}`, `مفتاح جانب علوي P-MOS ${part} · ${regionTxt}`, `High-side P-MOS switch ${part} · ${regionTxt}`)
    : tr(lang, `Interrupteur côté bas ${part} : J2 → R_G → grille · ${regionTxt}`, `مفتاح جانب سفلي ${part}: J2 ← R_G ← البوابة · ${regionTxt}`, `Low-side switch ${part}: J2 → R_G → gate · ${regionTxt}`);
}

export const MosfetPcbView: React.FC<Props> = ({ params, sim, lang }) => (
  <PcbFrame
    lang={lang}
    build={(b) => buildBoard(b, params, sim, lang)}
    umax={params.exampleId === 'mos-night-switch' ? '5 V' : params.exampleId === 'mos-multimeter-tester' ? '3 V' : params.chapterId === 10 && params.exampleId === 'parallel-share' ? `${(sim.vds).toFixed(2)} V` : params.chapterId === 10 ? `${params.linVds} V` : params.chapterId === 7 ? `${Math.max(sim.vout, params.boostVin).toFixed(1)} V` : params.chapterId === 4 ? '5 V' : `${params.vdd} V`}
    tag="MOSFET·LAB rev A · 2026-12"
  />
);
