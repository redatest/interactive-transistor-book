import React from 'react';
import { Lang, tr } from '../types';
import { fmtA, fmtOhm, fmtV, fmtW, OPTOS, SCR, ThyristorSimParams, ThyristorSimReadout, TRIAC_PARTS } from '../utils/thyristorPhysics';
import { Pcb, PcbFrame, Pt, clamp, rCode } from './pcb/PcbEngine';

/** Vue « carte électronique » de la filière Thyristors. */

interface Props {
  params: ThyristorSimParams;
  sim: ThyristorSimReadout;
  lang: Lang;
}

const CYAN = '#67e8f9';
const AMBER = '#fcd34d';
const SKY = '#7dd3fc';
const ORANGE = '#fdba74';
const PINK = '#f9a8d4';
const TOP = 14;
const BOT = 52;
const BEIGE = '#d6c4a0';
const GLASS = '#fb923c';

const bands = (r: number) => {
  // anneaux approximatifs ±5 % (décor)
  const COLORS = ['#111827', '#7c2d12', '#dc2626', '#f97316', '#facc15', '#16a34a', '#2563eb', '#7c3aed', '#6b7280', '#f8fafc'];
  const e = Math.floor(Math.log10(Math.max(1, r)));
  const m = r / 10 ** (e - 1);
  const d1 = Math.min(9, Math.floor(m / 10));
  const d2 = Math.min(9, Math.round(m) % 10);
  return [COLORS[d1], COLORS[d2], COLORS[clamp(e - 1, 0, 9)], '#c9a227'];
};

const deg = (d: number) => `${d.toFixed(0)}°`;

function buildBoard(b: Pcb, p: ThyristorSimParams, sim: ThyristorSimReadout, lang: Lang): string {
  const v = sim.v;
  const flow = clamp(sim.flow, 0, 1);
  const on = clamp(sim.on, 0, 1);
  const load = clamp(sim.load, 0, 1);
  const heat = clamp(sim.heat, 0, 1);
  const top = p.topology;

  // ------------------------------------------------------------ montages en continu : SCR (ch. 1) et quadrants (ch. 5)
  if (top === 'scr-dc' || top === 'quadrant') {
    const scr = top === 'scr-dc';
    const j = b.terminal('J1', 6, 33, 90, `${+p.supplyV.toFixed(1)} V`, scr || p.mt2Pos ? ['+', '−'] : ['−', '+']);
    const lamp = b.lamp('LP1', 40, 24, load);
    const q = b.to220('Q1', 62, 36, scr ? SCR.name : 'BT136', heat * 0.6);
    // q[0] = K / MT1, q[1] = A / MT2, q[2] = G
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, TOP], [lamp.p1[0], TOP], lamp.p1], [[16, TOP], [84.75, TOP], [84.75, 30]]], v: 1, flow });
    b.net({ paths: [[lamp.p2, [q[1][0], lamp.p2[1]], q[1]]], v: on ? 0.1 : 1, flow });
    b.net({ paths: [[j.p2, [16, j.p2[1]], [16, BOT], [q[0][0], BOT], q[0]]], v: 0, flow });
    const rg = b.axial('RG', 80, 44, 0, bands(1000), { body: BEIGE });
    b.net({ paths: [[q[2], [q[2][0], 44], rg.p1]], v: 0.06, flow: p.ig > 0 ? 0.2 : 0 });
    if (scr) {
      const sw = b.button('SW1', 88, 30);
      b.net({ paths: [[rg.p2, [91.25, 44], sw.p2]], v: 0.5, flow: 0 });
      b.co(88, 30, 4, tr(lang, `Impulsion : I_G = ${(p.ig * 1e3).toFixed(1)} mA`, `نبضة: I_G = ${(p.ig * 1e3).toFixed(1)} mA`, `Pulse: I_G = ${(p.ig * 1e3).toFixed(1)} mA`), CYAN, 20, 75);
    } else {
      const h = b.header('J2', 94, 40, ['G', 'MT1']);
      b.net({ paths: [[rg.p2, [90, 44], [90, h[0][1]], h[0]]], v: p.gatePos ? 0.6 : 0, flow: 0.2 });
      b.net({ paths: [[h[1], [96.5, h[1][1]], [96.5, BOT], [q[0][0], BOT]]], v: 0, flow: 0 });
      b.co(94, 40, 6, `Q${v.q} · I_G = ${p.gatePos ? '+' : '−'}${(p.ig * 1e3).toFixed(1)} mA`, CYAN, 20, 75);
    }
    b.co(40, 24, 8, `I = ${fmtA(v.ia)}`, AMBER, -40, -60);
    b.co(62, 36, 12, on ? tr(lang, 'Amorcé', 'مقدوح', 'On') : tr(lang, 'Bloqué', 'محجوب', 'Off'), on ? CYAN : '#94a3b8', 10, -85);
    return scr
      ? tr(lang, `SCR ${on ? 'accroché' : 'bloqué'} : I_A = ${fmtA(v.ia)}`, `SCR ${on ? 'متعلّق' : 'محجوب'}: I_A = ${fmtA(v.ia)}`, `SCR ${on ? 'latched' : 'off'}: I_A = ${fmtA(v.ia)}`)
      : tr(lang, `TRIAC en quadrant Q${v.q} : ${v.fires ? 'amorcé' : 'non amorcé'}`, `TRIAC في الربع Q${v.q}: ${v.fires ? 'مقدوح' : 'غير مقدوح'}`, `TRIAC in quadrant Q${v.q}: ${v.fires ? 'fired' : 'not fired'}`);
  }

  // ------------------------------------------------------------ traceur de caractéristique (ch. 2)
  if (top === 'iv') {
    const j = b.terminal('J1', 6, 33, 90, tr(lang, 'Traceur ±V', 'راسم ±V', 'Tracer ±V'), ['A', 'B'], 'ac');
    const rl = b.powerRes('R1', 40, 22, '10k 5W', 0.1);
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, TOP], [rl.p1[0], TOP], rl.p1]], v: 1, ac: true, flow: 0.3 });
    let a: Pt;
    let k: Pt;
    if (p.device === 'scr' || p.device === 'triac') {
      const q = b.to220('Q1', 66, 36, p.device === 'scr' ? SCR.name : 'BT136', 0);
      a = q[1];
      k = q[0];
      const h = b.header('J2', 92, 42, ['I_G', 'K']);
      b.net({ paths: [[q[2], [q[2][0], h[0][1]], h[0]]], v: 0.05, flow: p.ig > 0 ? 0.2 : 0 });
      b.net({ paths: [[h[1], [88, h[1][1]], [88, BOT]]], v: 0, flow: 0 });
      b.co(92, 42, 6, `I_G = ${(p.ig * 1e3).toFixed(2)} mA`, CYAN, 20, 75);
    } else {
      const d = b.diode('D1', 66, 36, 90, { label: p.device === 'diac' ? 'DB3' : 'K1200', body: p.device === 'diac' ? GLASS : '#27272a', size: 1.4 });
      a = d.p1;
      k = d.p2;
    }
    b.net({ paths: [[rl.p2, [a[0], rl.p2[1]], a]], v: 0.8, ac: true, flow: 0.3 });
    b.net({ paths: [[j.p2, [16, j.p2[1]], [16, BOT], [k[0], BOT], k], [[k[0], BOT], [88, BOT]]], v: 0, ac: true, flow: 0.3 });
    b.co(66, 36, 10, `V_BO ≈ ${fmtV(v.vbo)}`, CYAN, 40, -70);
    return tr(lang, `Traceur de courbe : ${p.device.toUpperCase()}, retournement ≈ ${fmtV(v.vbo)}`, `راسم المنحنى: ${p.device.toUpperCase()}، الانقلاب ≈ ${fmtV(v.vbo)}`, `Curve tracer: ${p.device.toUpperCase()}, breakover ≈ ${fmtV(v.vbo)}`);
  }

  // ------------------------------------------------------------ oscillateur à relaxation (ch. 4)
  if (top === 'relax') {
    const sidac = p.relaxDev === 'sidac';
    const j = b.terminal('J1', 6, 33, 90, `${p.supplyV.toFixed(0)} V`);
    const r = b.axial('R1', 32, TOP + 8, 0, bands(p.rTrig), { body: BEIGE });
    const c = b.cap('C1', 46, 38, 90, p.cTrig, sidac ? 250 : 100, { charge: 0.6 });
    const pulse = v.osc ? 0.6 : 0;
    const d = b.diode('D1', 62, 28, 0, { label: sidac ? 'K1200' : 'DB3', body: sidac ? '#27272a' : GLASS, size: 1.4, glow: pulse ? { color: '#22d3ee', amount: pulse } : undefined });
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, r.p1[1]], r.p1]], v: 1, flow });
    b.net({ paths: [[r.p2, [46, r.p2[1]], c.p1], [[46, 28], d.p1]], v: 0.5, flow });
    if (sidac) {
      const t = b.transformer('T1', 80, 34, tr(lang, 'Allumage', 'إشعال', 'Ignition'), pulse ? { color: '#22d3ee', amount: 0.4 } : undefined);
      b.net({ paths: [[d.p2, [t.p1[0], 28], t.p1]], v: 0.1, flow: v.osc ? 0.6 : 0 });
      b.net({ paths: [[t.p2, [t.p2[0], BOT]]], v: 0, flow: v.osc ? 0.6 : 0 });
    } else {
      const ro = b.axial('R2', 76, 38, 90, bands(47), { body: BEIGE, label: '47 Ω' });
      b.net({ paths: [[d.p2, [76, 28], ro.p1]], v: 0.1, flow: v.osc ? 0.6 : 0 });
      b.net({ paths: [[ro.p2, [76, BOT]]], v: 0, flow: 0 });
      const h = b.header('J2', 92, 30, ['OUT']);
      b.net({ paths: [[[76, 28], [88, 28], [88, h[0][1]], h[0]]], v: 0.1, flow: 0 });
    }
    b.net({ paths: [[j.p2, [16, j.p2[1]], [16, BOT], [90, BOT]], [c.p2, [46, BOT]]], v: 0, flow });
    b.co(32, TOP + 8, 3, `R = ${fmtOhm(p.rTrig)}`, AMBER, -30, -55);
    b.co(46, 38, 8, `v_C → ${v.vbo} V`, PINK, -60, 40);
    b.co(62, 28, 4, v.osc ? `f = ${v.f < 1 ? v.f.toFixed(2) : v.f.toFixed(0)} Hz` : tr(lang, 'Pas d’oscillation', 'لا تذبذب', 'No oscillation'), CYAN, 40, -70);
    return v.osc
      ? tr(lang, `${sidac ? 'SIDAC' : 'DIAC'} : une impulsion de ${v.W >= 1e-3 ? (v.W * 1e3).toFixed(1) + ' mJ' : (v.W * 1e6).toFixed(1) + ' µJ'} toutes les ${(v.T * 1e3).toFixed(1)} ms`, `${sidac ? 'SIDAC' : 'DIAC'}: نبضة ${v.W >= 1e-3 ? (v.W * 1e3).toFixed(1) + ' mJ' : (v.W * 1e6).toFixed(1) + ' µJ'} كل ${(v.T * 1e3).toFixed(1)} ms`, `${sidac ? 'SIDAC' : 'DIAC'}: a ${v.W >= 1e-3 ? (v.W * 1e3).toFixed(1) + ' mJ' : (v.W * 1e6).toFixed(1) + ' µJ'} pulse every ${(v.T * 1e3).toFixed(1)} ms`)
      : tr(lang, `E ≤ V_BO : le condensateur n’atteint jamais le seuil`, `E ≤ V_BO: لا يبلغ المكثّف العتبة أبداً`, `E ≤ V_BO: the capacitor never reaches the threshold`);
  }

  // ------------------------------------------------------------ redresseurs commandés (ch. 11)
  if (top === 'rectifier') {
    const k = p.rectKind;
    const live = on > 0.05 && Math.abs(v.iAvg) > 0.01 ? flow : 0;
    const j = b.terminal('J1', 6, 33, 90, `${p.mainsV.toFixed(0)} V~`, ['L', 'N'], 'ac');
    const XA = 28;
    const XB = 46;
    const t1 = b.to220('Q1', XA, 24, 'BT151', heat);
    const t2 = k !== 'half' ? b.to220('Q2', XB, 24, 'BT151', heat) : null;
    const t3 = k === 'full' ? b.to220('Q3', XA, 42, 'BT151', heat) : null;
    const t4 = k === 'full' ? b.to220('Q4', XB, 42, 'BT151', heat) : null;
    const d1 = k === 'mixed' ? b.diode('D1', XA - 2.54, 42, 90, { label: '6A10', size: 1.4 }) : null;
    const d2 = k === 'mixed' ? b.diode('D2', XB - 2.54, 42, 90, { label: '6A10', size: 1.4 }) : null;
    // q[0] = K, q[1] = A, q[2] = G
    const kA: Pt | null = t3 ? t3[0] : d1 ? d1.p1 : null;
    const kB: Pt | null = t4 ? t4[0] : d2 ? d2.p1 : null;
    const aBot: Pt[] = [t3 ? t3[1] : d1 ? d1.p2 : null, t4 ? t4[1] : d2 ? d2.p2 : null].filter((q): q is Pt => q !== null);
    // nœuds alternatifs A et B
    b.net({ paths: [[j.p1, [20, j.p1[1]], [20, 33], [XA - 2.54, 33]], [t1[1], [XA, 33], [XA - 2.54, 33], ...(kA ? [kA] : [])]], v: 0.7, ac: true, flow: live });
    if (t2) {
      b.net({ paths: [[j.p2, [16, j.p2[1]], [16, 37]], [t2[1], [XB, 33], [XB - 2.54, 33], ...(kB ? [kB] : [])]], bottom: [b.bottomBridge([[16, 37], [XB - 2.54, 37]])], v: 0.3, ac: true, flow: live });
    }
    // rail + (cathodes du haut) → L → R → E → rail −
    const tor = b.inductor('L1', 66, 20, 0, 'toroid', `${p.loadL} H`, { glow: live ? { color: '#a78bfa', amount: 0.25 } : undefined });
    const rl = b.powerRes('RL', 82, 30, fmtOhm(p.loadOhm), load);
    const plus: Pt[][] = [[t1[0], [t1[0][0], TOP], [58, TOP], tor.p1]];
    if (t2) plus.push([t2[0], [t2[0][0], TOP]]);
    b.net({ paths: plus, v: 1, flow: live });
    b.net({ paths: [[tor.p2, [74, 26], [70, 26], rl.p1]], v: 0.9, flow: live });
    const minus: Pt[][] = aBot.map((q) => [q, [q[0], BOT]]);
    const motor = v.E !== 0;
    if (motor) {
      const m = b.motor('M1', 84, 41, Math.min(3000, 60 * Math.abs(v.iAvg) + 200), `E = ${fmtV(v.E)}`, { r: 5 });
      b.net({ paths: [[rl.p2, [97, 30], [97, m.p2[1]], m.p2]], v: 0.6, flow: live });
      minus.push([m.p1, [m.p1[0], BOT], [k === 'half' ? 16 : XA - 2.54, BOT]]);
    } else {
      minus.push([rl.p2, [97, 30], [97, BOT], [k === 'half' ? 16 : XA - 2.54, BOT]]);
    }
    if (k === 'half') minus.push([j.p2, [16, j.p2[1]], [16, BOT]]);
    b.net({ paths: minus, v: 0, flow: live });
    if (k === 'half' && p.freewheel) {
      const dr = b.diode('D3', 54, 33, 90, { label: '6A10', size: 1.4, glow: v.cont ? { color: '#22d3ee', amount: 0.3 } : undefined });
      b.net({ paths: [[dr.p1, [54, TOP]], [dr.p2, [54, BOT]]], v: 0.5, flow: live * 0.5 });
    }
    // commande de gâchette (couche inférieure) vers le module d'allumage
    const names = k === 'full' ? ['G2', 'G1', 'G4', 'G3'] : k === 'mixed' ? ['G2', 'G1'] : ['G1'];
    const h = b.header('J2', 62, 44, names);
    const pin = (n: string) => h[names.indexOf(n)];
    const gl: Pt[][] = [[t1[2], [t1[2][0], 28], [57, 28], [57, pin('G1')[1]], pin('G1')]];
    if (t2) gl.push([t2[2], [t2[2][0], 27], [58.5, 27], [58.5, pin('G2')[1]], pin('G2')]);
    if (t4) gl.push([t4[2], [t4[2][0], pin('G4')[1]], pin('G4')]);
    if (t3) gl.push([t3[2], [t3[2][0], 49.5], [55, 49.5], [55, pin('G3')[1]], pin('G3')]);
    b.net({ paths: [], bottom: gl.map((q) => b.bottomBridge(q)), v: 0.05, flow: live ? 0.2 : 0 });
    b.co(82, 30, 7, `V_d = ${fmtV(v.vd)}`, v.vd < 0 ? '#fda4af' : AMBER, 30, -70);
    b.co(XA, 24, 12, `α = ${p.alphaDeg}°`, CYAN, -60, -75);
    if (motor) b.co(84, 41, 10, `I_d = ${fmtA(v.iAvg)}`, SKY, 40, 50);
    return v.inverter
      ? tr(lang, `Onduleur assisté : ${fmtW(-v.pGrid)} renvoyés au réseau (V_d = ${fmtV(v.vd)})`, `مموّج مُساعَد: ${fmtW(-v.pGrid)} تعود إلى الشبكة (V_d = ${fmtV(v.vd)})`, `Line-commutated inverter: ${fmtW(-v.pGrid)} returned to the grid (V_d = ${fmtV(v.vd)})`)
      : tr(
          lang,
          `${k === 'full' ? 'Pont complet' : k === 'mixed' ? 'Pont mixte' : 'Simple alternance'} à α = ${p.alphaDeg}° : V_d = ${fmtV(v.vd)}, I_d = ${fmtA(v.iAvg)}`,
          `${k === 'full' ? 'جسر كامل' : k === 'mixed' ? 'جسر مختلط' : 'أحادي النوبة'} عند α = ${p.alphaDeg}°: V_d = ${fmtV(v.vd)}، I_d = ${fmtA(v.iAvg)}`,
          `${k === 'full' ? 'Full bridge' : k === 'mixed' ? 'Half-controlled bridge' : 'Half-wave'} at α = ${p.alphaDeg}°: V_d = ${fmtV(v.vd)}, I_d = ${fmtA(v.iAvg)}`
        );
  }

  // ------------------------------------------------------------ montages secteur
  const j = b.terminal('J1', 6, 33, 90, `${p.mainsV.toFixed(0)} V~`, ['L', 'N']);
  const scrAc = top === 'scr-ac';
  const partName = scrAc ? 'BT151' : top === 'thermal' ? (p.part === 'bta16' ? 'BTA16' : 'BT136') : top === 'phase' || top === 'burst' ? 'BTA16' : 'BT136';
  if (top === 'thermal' && p.heatsink) b.heatsink(62, 36, 18, 7, heat);
  const q = b.to220('Q1', 62, 36, partName, heat);
  const mt1 = q[0];
  const mt2 = q[1];
  const g = q[2];

  // charge
  let lOut: Pt;
  const liveRail: Pt[] = [j.p1, [16, j.p1[1]], [16, TOP]];
  if (top === 'dimmer' || (top === 'thermal' && p.loadOhm > 300)) {
    const lp = b.lamp('LP1', 40, 24, load);
    b.net({ paths: [[...liveRail, [lp.p1[0], TOP], lp.p1]], v: 1, ac: true, flow });
    lOut = lp.p2;
  } else if (top === 'inductive') {
    const m = b.motor('M1', 38, 20, 300 + 2400 * load, `${p.loadOhm} Ω · ${p.loadL} H`, { r: 6, blades: true });
    b.net({ paths: [[...liveRail, [m.p1[0], TOP], m.p1]], v: 1, ac: true, flow });
    lOut = m.p2;
  } else {
    const pr = b.powerRes('RL', 40, 22, `${fmtW((p.mainsV * p.mainsV) / p.loadOhm)}`, load);
    b.net({ paths: [[...liveRail, [pr.p1[0], TOP], pr.p1]], v: 1, ac: true, flow });
    lOut = pr.p2;
  }
  b.net({ paths: [[lOut, [mt2[0], lOut[1]], mt2]], v: on > 0.5 ? 0.2 : 0.9, ac: true, flow });
  b.net({ paths: [[j.p2, [16, j.p2[1]], [16, BOT], [mt1[0], BOT], mt1], [[mt1[0], BOT], [97, BOT]]], v: 0, ac: true, flow });

  // commande de gâchette
  let caption = '';
  if (top === 'dimmer') {
    const pot = b.pot('RV1', 78, 20, clamp(Math.log10(p.rTrig / 4.7e3) / 2, 0, 1), fmtOhm(p.rTrig));
    const c = b.cap('C1', 86, 40, 90, p.cTrig, 250, { x2: true });
    const d = b.diode('D1', 72, 44, 0, { label: 'DB3', body: GLASS, size: 1.2, glow: v.lit ? { color: '#22d3ee', amount: 0.3 } : undefined });
    b.net({ paths: [[pot[0], [pot[0][0], TOP]]], v: 1, ac: true, flow: 0.1 });
    b.net({ paths: [[pot[1], [78, 34], [86, 34], c.p1], [[78, 34], [78, 44], d.p2]], v: 0.3, ac: true, flow: 0.1 });
    b.net({ paths: [[c.p2, [86, BOT]]], v: 0, ac: true, flow: 0 });
    b.net({ paths: [[g, [g[0], 44], d.p1]], v: 0.05, ac: true, flow: v.lit ? 0.3 : 0 });
    b.co(78, 20, 8, `R = ${fmtOhm(p.rTrig)}`, AMBER, 40, -60);
    b.co(62, 36, 12, v.lit ? `α = ${deg(v.alpha)}` : tr(lang, 'Jamais amorcé', 'لا يُقدح أبداً', 'Never fires'), CYAN, -70, -80);
    caption = v.lit
      ? tr(lang, `Variateur : α = ${deg(v.alpha)}, lampe à ${fmtW(v.P)}`, `مُخفِّت: α = ${deg(v.alpha)}، المصباح عند ${fmtW(v.P)}`, `Dimmer: α = ${deg(v.alpha)}, lamp at ${fmtW(v.P)}`)
      : tr(lang, 'Variateur : V̂_C < 32 V, la lampe reste éteinte', 'مُخفِّت: V̂_C < 32 V، يبقى المصباح مطفأً', 'Dimmer: V̂_C < 32 V, the lamp stays off');
  } else if (top === 'burst') {
    const opto = OPTOS[p.opto];
    const ledOk = v.ledOk > 0;
    const u = b.dip6('U1', 80, 40, opto.name, ledOk && v.nOn > 0 ? { color: '#a855f7', amount: 0.3 } : undefined);
    const r2 = b.res('R2', 70, 30, 0, '361');
    b.net({ paths: [[u[6], [u[6][0], 30], r2.p2], [r2.p1, [mt2[0], 30]]], v: 0.8, ac: true, flow: 0.1 });
    b.net({ paths: [[u[4], [u[4][0], 33], [g[0], 33], g]], v: 0.05, ac: true, flow: ledOk ? 0.2 : 0 });
    const r1 = b.res('R1', 86, 47, 0, rCode(p.rLed));
    const h = b.header('J2', 94, 42, ['µC', 'GND']);
    b.net({ paths: [[u[1], [u[1][0], 47], r1.p1], [r1.p2, [91, 47], [91, h[0][1]], h[0]]], v: 0.4, flow: ledOk ? 0.4 : 0 });
    b.net({ paths: [[u[2], [u[2][0], 50], [96, 50], [96, h[1][1]], h[1]]], v: 0, flow: 0 });
    b.co(86, 47, 2, `I_F = ${(v.iF * 1e3).toFixed(1)} mA`, ledOk ? CYAN : '#f87171', 40, 60);
    b.co(40, 22, 7, `${p.nOn}/${p.nTot} → ${fmtW(ledOk ? v.P : 0)}`, ORANGE, -40, -60);
    caption = ledOk
      ? tr(lang, `Train d’ondes ${p.nOn}/${p.nTot} via ${opto.name} : ${fmtW(v.P)} en moyenne`, `قطار موجات ${p.nOn}/${p.nTot} عبر ${opto.name}: ${fmtW(v.P)} في المتوسط`, `Burst ${p.nOn}/${p.nTot} via ${opto.name}: ${fmtW(v.P)} on average`)
      : tr(lang, `LED de ${opto.name} sous-alimentée : le TRIAC ne s’amorce pas`, `LED في ${opto.name} ضعيفة التغذية: لا يُقدح TRIAC`, `${opto.name} LED under-driven: the TRIAC does not fire`);
  } else {
    // pilotage par un circuit de commande (en-tête « gâchette »)
    const rg = b.axial('RG', 80, 44, 0, bands(scrAc ? 1000 : 330), { body: BEIGE });
    const h = b.header('J2', 94, 38, ['G', scrAc ? 'K' : 'MT1']);
    b.net({ paths: [[g, [g[0], 44], rg.p1]], v: 0.05, ac: true, flow: on > 0 ? 0.2 : 0 });
    b.net({ paths: [[rg.p2, [90, 44], [90, h[0][1]], h[0]]], v: 0.05, ac: true, flow: on > 0 ? 0.2 : 0 });
    b.net({ paths: [[h[1], [97, h[1][1]], [97, BOT]]], v: 0, ac: true, flow: 0 });
    if (top === 'inductive' && p.snubber) {
      const rs = b.axial('RS', 50, 36, 90, bands(p.rSnub), { body: BEIGE });
      const cs = b.cap('CS', 50, 46, 90, p.cSnub, 275, { x2: true });
      b.net({ paths: [[[mt2[0], 28], [50, 28], rs.p1]], v: 0.8, ac: true, flow: 0.05 });
      b.net({ paths: [[rs.p2, cs.p1]], v: 0.4, ac: true, flow: 0.05 });
      b.net({ paths: [[cs.p2, [50, BOT]]], v: 0, ac: true, flow: 0.05 });
      b.co(50, 40, 6, `${fmtOhm(p.rSnub)} + ${(p.cSnub * 1e9).toFixed(0)} nF`, SKY, -60, 60);
    }
    if (top === 'scr-ac') {
      b.co(40, 22, 7, `P = ${fmtW(v.P)}`, ORANGE, -40, -60);
      caption = tr(lang, `SCR amorcé à α = ${p.alphaDeg}° : ${fmtW(v.P)} sur une alternance`, `SCR مقدوح عند α = ${p.alphaDeg}°: ${fmtW(v.P)} على نصف موجة`, `SCR fired at α = ${p.alphaDeg}°: ${fmtW(v.P)} on one half-cycle`);
    } else if (top === 'phase') {
      b.co(40, 22, 7, `P = ${fmtW(v.P)} · I = ${fmtA(v.iRms)}`, ORANGE, -40, -60);
      caption = tr(lang, `Gradateur à α = ${p.alphaDeg}° : ${fmtW(v.P)}, FP = ${v.pf.toFixed(2)}`, `مُخفِّت عند α = ${p.alphaDeg}°: ${fmtW(v.P)}، FP = ${v.pf.toFixed(2)}`, `Phase control at α = ${p.alphaDeg}°: ${fmtW(v.P)}, PF = ${v.pf.toFixed(2)}`);
    } else if (top === 'inductive') {
      b.co(62, 36, 12, `dV/dt = ${(v.dv / 1e6).toFixed(1)} V/µs`, v.ok ? CYAN : '#f87171', 50, -80);
      caption = v.ok
        ? tr(lang, `Moteur : commutation sûre, dV/dt = ${(v.dv / 1e6).toFixed(1)} V/µs`, `محرّك: تبديل آمن، dV/dt = ${(v.dv / 1e6).toFixed(1)} V/µs`, `Motor: safe commutation, dV/dt = ${(v.dv / 1e6).toFixed(1)} V/µs`)
        : tr(lang, `Moteur : dV/dt = ${(v.dv / 1e6).toFixed(1)} V/µs, risque de réamorçage`, `محرّك: dV/dt = ${(v.dv / 1e6).toFixed(1)} V/µs، خطر إعادة القدح`, `Motor: dV/dt = ${(v.dv / 1e6).toFixed(1)} V/µs, risk of re-firing`);
    } else {
      const d = TRIAC_PARTS[p.part];
      b.co(62, 36, 14, `T_j ≈ ${v.tj.toFixed(0)} °C`, v.hot ? '#f87171' : CYAN, 50, -80);
      b.co(40, 22, 7, `I = ${fmtA(v.iRms)}`, ORANGE, -40, -60);
      caption = tr(lang, `${d.name} : ${fmtW(v.pT)} de pertes, T_j ≈ ${v.tj.toFixed(0)} °C`, `${d.name}: ضياعات ${fmtW(v.pT)}، T_j ≈ ${v.tj.toFixed(0)} °C`, `${d.name}: ${fmtW(v.pT)} losses, T_j ≈ ${v.tj.toFixed(0)} °C`);
    }
  }
  return caption;
}

export const ThyristorPcbView: React.FC<Props> = ({ params, sim, lang }) => (
  <PcbFrame
    lang={lang}
    build={(b) => buildBoard(b, params, sim, lang)}
    umax={params.topology === 'scr-dc' || params.topology === 'quadrant' || params.topology === 'relax' ? `${params.supplyV.toFixed(0)} V` : `${(params.mainsV * Math.SQRT2).toFixed(0)} V`}
    tag="THY·LAB rev A · 2026-12"
  />
);
