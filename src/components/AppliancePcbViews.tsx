import React, { useState } from 'react';
import { Lang, tr } from '../types';
import {
  AcSimParams,
  BmsSimParams,
  BoilerSimParams,
  DishSimParams,
  FridgeSimParams,
  IndSimParams,
  MicroSimParams,
  UpsSimParams,
  WeldSimParams,
  computeAcSim,
  computeBmsSim,
  computeBoilerSim,
  computeDishSim,
  computeFridgeSim,
  computeIndSim,
  computeMicroSim,
  computeUpsSim,
  computeWeldSim,
} from '../data/appliancesSim';
import { Pcb, PcbFrame, PcbTopView, clamp, ortho } from './pcb/PcbEngine';
import { AppliancePcb2D } from './pcb/AppliancePcb2D';
import {
  buildAcPcb2DSpec,
  buildBmsPcb2DSpec,
  buildBoilerPcb2DSpec,
  buildDishPcb2DSpec,
  buildFridgePcb2DSpec,
  buildIndPcb2DSpec,
  buildMicroPcb2DSpec,
  buildUpsPcb2DSpec,
  buildWeldPcb2DSpec,
} from '../data/appliancePcb2DSpecs';
import { PcbBlockDef, PcbBlockLegend } from './PcbBlockLegend';

const AMBER = '#fcd34d';
const SKY = '#7dd3fc';
const ORANGE = '#fdba74';
const GREEN = '#86efac';
const PINK = '#f0abfc';
const RED = '#f87171';
const INDIGO = '#a5b4fc';

const zOpt = (focus: string | null, id: string, sub?: string, pos: 'top' | 'bottom' = 'top') => ({
  active: focus === id,
  dim: focus !== null && focus !== id,
  sub,
  pos,
});

// ─────────────────────────────────────────────────────────────────────────────
// 1) Lave-vaisselle PCB (M-02)
// ─────────────────────────────────────────────────────────────────────────────
function buildDishPcb(b: Pcb, p: DishSimParams, sim: ReturnType<typeof computeDishSim>, lang: Lang, focus: string | null): string {
  const doorOk = p.doorClosed && p.fault !== 'door-switch';
  const acFlow = p.running && doorOk ? clamp(sim.mainsCurrentA / 8, 0.08, 1) : 0.03;

  b.zone(2, 2.5, 37.5, 26.5, '230V~ / EMI', '#fb923c', zOpt(focus, 'emi', 'L/N · F1 · MOV'));
  b.zone(41, 2.5, 56.5, 17, 'TUNNEL CHAUFF.', '#f59e0b', zOpt(focus, 'heater', 'J_H → 1950 W'));
  b.zone(41, 21, 20.5, 18.2, 'CYCLAGE', '#22c55e', zOpt(focus, 'circ', 'J_C → BRAS', 'bottom'));
  b.zone(62.5, 21, 11.2, 18.2, 'VIDANGE', '#eab308', zOpt(focus, 'drain', 'J_P', 'bottom'));
  b.zone(74.6, 21, 11.2, 18.2, 'AQUASTOP', '#38bdf8', zOpt(focus, 'aquastop', 'J_AQ', 'bottom'));
  b.zone(86.7, 21, 11.2, 18.2, 'PORTE', '#f87171', zOpt(focus, 'door', 'SW1', 'bottom'));
  b.zone(2, 31, 16.5, 30.5, 'CAPTEURS', '#f0abfc', zOpt(focus, 'sensors', 'J2', 'bottom'));
  b.zone(20, 31, 28.5, 30.5, 'SMPS 12V/5V', '#38bdf8', zOpt(focus, 'smps', '325V → BT', 'bottom'));
  b.zone(50, 42, 47.8, 19.5, 'MCU / IHM', '#818cf8', zOpt(focus, 'mcu', '5V · 16 MHz', 'bottom'));
  b.isolationSlot(50, 40.6, 97.5, 40.6, 'ISO 230V~ / 5V', '#fbbf24');

  const jAc = b.terminal('J1', 8, 16.5, 90, '230V~', ['L', 'N'], 'ac');
  const f1 = b.fuse('F1', 21, 11, 0, { glow: clamp(sim.mainsCurrentA / 10, 0, 0.35) });
  const rv1 = b.mov('RV1', 21, 22, 90, { label: '275V', color: '#0284c7' });
  const l1 = b.inductor('L1', 33, 11, 0, 'toroid', 'EMI', { size: 0.7 });
  const cX = b.cap('C1', 33, 22, 90, 220e-9, 275, { x2: true, charge: 0.7 });

  const d1 = b.bridge('BR1', 28, 39, 0, { label: 'MB6S' });
  const cBulk = b.cap('C2', 41, 41, 90, 10e-6, 400, { charge: 0.9 });
  const smps = b.soic8('U1', 32, 52, 'LNK304');
  const lBuck = b.inductor('L2', 43, 53, 90, 'drum', '1mH', { size: 0.75 });

  const mcu = b.soic8('U2', 61, 50.5, 'MCU');
  b.crystal('Y1', 61, 57.5, 0, '16MHz');
  b.seg7('DS1', 80.5, 51, 0, sim.errorCode ? 'E' : sim.meta.step, sim.errorCode ? '#ef4444' : '#22c55e');
  b.buzzer('BZ1', 91.5, 51, 0, sim.errorCode ? 0.9 : 0);

  const k1 = b.relay('K1', 52, 11.5, sim.heaterOn);
  const rh = b.powerRes('R_H', 77, 10.5, '1950W', sim.heaterOn ? 0.92 : p.fault === 'heater-open' ? 0.25 : 0);
  const ldHeat = b.led('LD0', 92, 11, 0, sim.heaterOn ? 0.95 : p.fault === 'heater-open' ? 0.3 : 0, p.fault === 'heater-open' ? '#ef4444' : '#fbbf24');

  const op1 = b.dip4('OP1', 46.2, 29.5, 'MOC3021', sim.circOn ? { color: '#4ade80', amount: 0.45 } : undefined);
  b.heatsink(56, 28, 9.5, 4, sim.circOn ? 0.4 : 0);
  const qCirc = b.to220('Q1', 56, 29, 'BTA12', sim.circOn ? 0.45 : 0);
  const ldCirc = b.led('LD1', 46.5, 35, 0, sim.circOn ? 0.95 : 0, '#22c55e');

  const qDrain = b.to220('Q2', 68.1, 29, 'Z0107', sim.pumpJammed ? 0.95 : sim.drainOn ? 0.35 : 0);
  const ldDrain = b.led('LD2', 68.1, 35, 0, sim.pumpJammed ? 1 : sim.drainOn ? 0.9 : 0, sim.pumpJammed ? '#ef4444' : '#eab308');

  const qAq = b.to220('Q3', 80.2, 29, 'AQ1', sim.leak ? 0.9 : sim.inletOn ? 0.35 : 0);
  const ldAq = b.led('LD3', 80.2, 35, 0, sim.leak ? 1 : sim.inletOn ? 0.95 : 0, sim.leak ? '#ef4444' : '#38bdf8');

  const jDoor = b.header('J_DR', 92.8, 29, ['SW', 'CM']);
  const ldDoor = b.led('LD4', 92.5, 35.5, 0, p.fault === 'door-switch' ? 1 : doorOk ? 0.9 : 0, p.fault === 'door-switch' ? '#ef4444' : '#f97316');

  const jSens = b.header('J2', 11.5, 46, ['NTC', 'TB', 'FL', 'GND']);

  b.net({
    paths: [
      ortho([jAc.p1, [13.2, jAc.p1[1]], [13.2, f1.p1[1]], f1.p1]),
      ortho([f1.p2, [f1.p2[0], l1.p1[1]], l1.p1]),
      ortho([f1.p2, [f1.p2[0], 16.0], [rv1.p1[0], 16.0], rv1.p1]),
    ],
    v: 1,
    ac: true,
    flow: acFlow,
  });
  b.net({
    paths: [
      ortho([l1.p2, [40.2, l1.p2[1]], [40.2, k1.com[1]], k1.com]),
      ortho([[40.2, l1.p2[1]], [40.2, 4.2], [qCirc[1][0], 4.2], qCirc[1]]),
      ortho([[qCirc[1][0], 4.2], [qDrain[1][0], 4.2], qDrain[1]]),
      ortho([[qDrain[1][0], 4.2], [qAq[1][0], 4.2], qAq[1]]),
      ortho([l1.p2, [l1.p2[0], cX.p1[1]], cX.p1]),
    ],
    v: 1,
    ac: true,
    flow: acFlow,
  });
  b.net({
    paths: [
      ortho([jAc.p2, [13.2, jAc.p2[1]], [13.2, 27.0], [cX.p2[0], 27.0], cX.p2]),
      ortho([[rv1.p2[0], 27.0], rv1.p2]),
      ortho([[d1.ac1[0], l1.p2[1]], d1.ac1]),
      ortho([[d1.ac2[0], 27.0], d1.ac2]),
    ],
    v: 0.08,
    ac: true,
    flow: acFlow * 0.5,
    w: 0.85,
  });
  b.net({
    paths: [
      ortho([d1.pos, [d1.pos[0], 45.2], [37.0, 45.2], [37.0, cBulk.p1[1]], cBulk.p1]),
      ortho([[smps[8][0], 45.2], smps[8]]),
    ],
    v: 1,
    flow: 0.14,
  });
  b.net({ paths: [ortho([d1.neg, [d1.neg[0], cBulk.p2[1]], cBulk.p2])], v: 0, flow: 0.12 });
  b.net({
    paths: [
      ortho([smps[5], [smps[5][0], 48.0], [lBuck.p1[0], 48.0], lBuck.p1]),
      ortho([lBuck.p2, [lBuck.p2[0], 56.2], [55.2, 56.2], [55.2, mcu[8][1]], mcu[8]], 'vh'),
    ],
    v: 0.35,
    flow: 0.18,
    w: 0.8,
  });
  b.net({
    paths: [
      ortho([k1.no, [k1.no[0], 6.0], [rh.p1[0], 6.0], rh.p1], 'vh'),
      ortho([rh.p2, [rh.p2[0], ldHeat.p1[1]], ldHeat.p1]),
    ],
    bottom: [
      b.bottomBridge(ortho([ldHeat.p2, [ldHeat.p2[0], 27.0], [cX.p2[0], 27.0]], 'vh')),
    ],
    v: sim.heaterOn ? 1 : 0.04,
    ac: sim.heaterOn,
    flow: sim.heaterOn ? 0.95 : 0,
    w: 1.15,
  });
  b.net({
    paths: [],
    bottom: [
      b.bottomBridge(ortho([qCirc[2], [qCirc[2][0], 33.4], [qAq[2][0], 33.4], qAq[2]], 'vh')),
      b.bottomBridge(ortho([qDrain[2], [qDrain[2][0], 33.4]])),
      b.bottomBridge(ortho([[qCirc[2][0], 33.4], [cX.p2[0], 33.4], cX.p2])),
    ],
    v: 0.08,
    ac: true,
    flow: acFlow * 0.45,
    w: 0.72,
  });
  b.net({
    paths: [
      ortho([mcu[7], [mcu[7][0], 43.2], [ldCirc.p1[0], 43.2], ldCirc.p1], 'vh'),
      ortho([ldCirc.p2, [op1[2][0], ldCirc.p2[1]], op1[2]]),
      ortho([op1[4], [op1[4][0], 26.2], [qCirc[0][0], 26.2], qCirc[0]], 'vh'),
    ],
    bottom: [
      b.bottomBridge(ortho([op1[1], [op1[1][0], 37.6], [cBulk.p2[0], 37.6], cBulk.p2], 'vh')),
      b.bottomBridge(ortho([op1[3], [op1[3][0], 26.2], [qCirc[1][0], 26.2], qCirc[1]], 'vh')),
    ],
    v: sim.circOn ? 0.6 : 0.04,
    ac: sim.circOn,
    flow: sim.circOn ? 0.32 : 0,
    w: 0.72,
  });
  b.net({
    paths: [ortho([mcu[8], [mcu[8][0], 44.6], [42.6, 44.6], [42.6, k1.c1[1]], k1.c1], 'vh')],
    bottom: [
      b.bottomBridge(ortho([k1.c2, [k1.c2[0], 41.0], [cBulk.p2[0], 41.0], cBulk.p2], 'vh')),
    ],
    v: sim.heaterOn ? 0.45 : 0.02,
    flow: sim.heaterOn ? 0.25 : 0,
    w: 0.7,
  });
  b.net({
    paths: [
      ortho([mcu[6], [mcu[6][0], 43.2], [ldDrain.p2[0], 43.2], ldDrain.p2], 'vh'),
      ortho([ldDrain.p1, [ldDrain.p1[0], 32.2], [qDrain[0][0], 32.2], qDrain[0]], 'vh'),
    ],
    v: sim.drainOn ? 0.58 : 0.02,
    ac: sim.drainOn,
    flow: sim.drainOn ? 0.3 : 0,
    w: 0.68,
  });
  b.net({
    paths: [
      ortho([mcu[5], [mcu[5][0], 44.6], [ldAq.p2[0], 44.6], ldAq.p2], 'vh'),
      ortho([ldAq.p1, [ldAq.p1[0], 32.2], [qAq[0][0], 32.2], qAq[0]], 'vh'),
    ],
    v: sim.inletOn ? 0.58 : 0.02,
    ac: sim.inletOn,
    flow: sim.inletOn ? 0.25 : 0,
    w: 0.68,
  });
  b.net({
    paths: [
      ortho([mcu[4], [mcu[4][0], 54.8], [68.2, 54.8], [68.2, 59.0], [96.8, 59.0], [96.8, ldDoor.p2[1]], ldDoor.p2], 'vh'),
      ortho([ldDoor.p1, [ldDoor.p1[0], jDoor[0][1]], jDoor[0]], 'vh'),
    ],
    bottom: [
      b.bottomBridge(ortho([jDoor[1], [95.0, jDoor[1][1]], [95.0, 59.8], [66.0, 59.8], [66.0, jSens[3][1]], jSens[3]])),
    ],
    v: doorOk ? 0.6 : 0.02,
    flow: doorOk ? 0.14 : 0,
    w: 0.68,
  });
  b.net({
    paths: [
      ortho([jSens[0], [18.0, jSens[0][1]], [18.0, 56.0], [mcu[1][0], 56.0], mcu[1]]),
      ortho([jSens[1], [16.5, jSens[1][1]], [16.5, 58.0], [mcu[2][0], 58.0], mcu[2]]),
      ortho([jSens[2], [15.0, jSens[2][1]], [15.0, 60.0], [mcu[3][0], 60.0], mcu[3]]),
    ],
    v: sim.leak ? 1 : 0.35,
    flow: 0.08,
    w: 0.7,
  });
  b.net({
    paths: [],
    bottom: [
      b.bottomBridge(ortho([jSens[3], [jSens[3][0], 61.2], [46.6, 61.2], [46.6, cBulk.p2[1]], cBulk.p2], 'vh')),
    ],
    v: 0,
    flow: 0.04,
    w: 0.7,
  });

  b.co(8, 16.5, 2, `230 V~ · ${sim.totalPowerW} W`, ORANGE, -28, -76);
  b.co(52, 11.5, 6, p.fault === 'heater-open' ? tr(lang, 'K1 · R_H coupée', 'K1 · مقطوع', 'K1 · open') : sim.heaterOn ? 'K1 ON · 1950 W' : 'K1 OFF', p.fault === 'heater-open' ? RED : sim.heaterOn ? AMBER : SKY, -2, -76);
  b.co(56, 29, 9, sim.circOn ? 'Q1 CYCLAGE ON · 95 W' : 'Q1 OFF', sim.circOn ? GREEN : SKY, 10, -110);
  b.co(92.8, 29, 4, doorOk ? tr(lang, 'SW1 fermée', 'الباب مغلق', 'Door closed') : tr(lang, 'SW1 ouverte !', 'الباب مفتوح!', 'Door open!'), p.fault === 'door-switch' ? RED : doorOk ? ORANGE : SKY, 50, -78);
  b.co(11.5, 46, 2, `NTC ${sim.ntcKOhm.toFixed(1)} kΩ · TB ${sim.turbidityV.toFixed(1)} V`, p.fault === 'ntc-drift' || p.fault === 'turbidity' || sim.leak ? RED : PINK, -12, 92);

  return sim.errorCode
    ? tr(lang, `Carte lave-vaisselle — Défaut ${sim.errorCode} signalé par DS1 et BZ1`, `لوحة الجلّاية — عطل ${sim.errorCode}`, `Dishwasher PCB — Fault ${sim.errorCode} flagged on DS1 & BZ1`)
    : tr(lang, 'Carte lave-vaisselle annotée : chauffage K1, cyclage Q1+OP1, vidange Q2, Aquastop Q3, porte SW1 et capteurs J2', 'لوحة الجلّاية الموضّحة: سخّان K1، تدوير Q1، تصريف Q2، Aquastop Q3، باب SW1 وحسّاسات J2', 'Annotated dishwasher PCB: K1 heater, Q1+OP1 wash pump, Q2 drain, Q3 Aquastop, SW1 door & J2 sensors');
}

// ─────────────────────────────────────────────────────────────────────────────
// 2) Réfrigérateur Inverter PCB (M-03)
// ─────────────────────────────────────────────────────────────────────────────
function buildFridgePcb(b: Pcb, p: FridgeSimParams, sim: ReturnType<typeof computeFridgeSim>, lang: Lang, focus: string | null): string {
  const fFlow = sim.freqHz > 0 ? clamp(sim.freqHz / 110, 0.15, 1) : 0.04;

  b.zone(2, 2.5, 39.5, 29.5, '230V~ / EMI', '#fb923c', zOpt(focus, 'emi', 'F1 · MOV · BR1'));
  b.zone(43, 2.5, 16, 29.5, 'BUS 325V', '#38bdf8', zOpt(focus, 'bus', 'C1+C2 DC'));
  b.zone(60.5, 2.5, 37.3, 29.5, 'IPM BLDC 3~', '#eab308', zOpt(focus, 'ipm', 'U/V/W → COMP'));
  b.zone(2, 33.8, 16.5, 27.7, 'SONDES NTC', '#f0abfc', zOpt(focus, 'sensors', 'J2', 'bottom'));
  b.zone(20, 33.8, 21.5, 27.7, 'DÉGIVRAGE', '#f59e0b', zOpt(focus, 'defrost', 'K1 → 210 W', 'bottom'));
  b.zone(43, 33.8, 26.5, 10, 'VENT. EVAP', '#22c55e', zOpt(focus, 'fan', '12 V DC'));
  b.zone(71, 33.8, 26.8, 10, 'PORTE & LED', '#f87171', zOpt(focus, 'door', 'SW / LED'));
  b.zone(43, 45.2, 54.8, 16.3, 'MCU / IHM', '#818cf8', zOpt(focus, 'mcu', '5V · 20 MHz', 'bottom'));
  b.isolationSlot(2, 32.8, 97.5, 32.8, 'ISO 325V DC / 12V', '#fbbf24');

  const jAc = b.terminal('J1', 8, 17, 90, '230V~', ['L', 'N'], 'ac');
  const f1 = b.fuse('F1', 21, 11, 0);
  const rv = b.mov('RV1', 21, 24, 90, { label: '275V' });
  const d1 = b.bridge('BR1', 34.5, 19, 0, { label: 'GBU6' });

  const c1 = b.cap('C1', 51, 13, 90, 470e-6, 400, { charge: 0.92 });
  const c2 = b.cap('C2', 51, 25, 90, 470e-6, 400, { charge: 0.92 });

  const op1 = b.dip4('OP1', 65, 20, 'PC817', sim.freqHz > 0 ? { color: '#fbbf24', amount: 0.4 } : undefined);
  b.heatsink(77.5, 17.5, 16, 5, sim.ipmHeat);
  const ipm = b.soic8('IPM1', 77.5, 17.5, 'IGBT×6');
  const jUvw = b.header('J_M', 92.8, 17.5, ['U', 'V', 'W']);

  const jNtc = b.header('J2', 11.5, 47.5, ['NF', 'NC', 'DF', 'GND']);
  const kDef = b.relay('K1', 30.8, 47.5, sim.defrostHeaterOn);

  const ldFan = b.led('LD_F', 55.5, 39, 0, p.fault === 'fan-jam' ? 1 : sim.fanOn ? 0.95 : 0, p.fault === 'fan-jam' ? '#ef4444' : '#22c55e');
  const jFan = b.header('J_FN', 65, 38.8, ['+', 'FN']);

  const ldDoor = b.led('LD_D', 83, 39, 0, !p.doorClosed ? 1 : 0.25, !p.doorClosed ? '#fde047' : '#38bdf8');
  const jDoor = b.header('J_DR', 93, 38.8, ['DR', 'LD']);

  const mcu = b.soic8('U2', 55, 52.5, 'MCU');
  b.crystal('Y1', 55, 58.5, 0, '20MHz');
  b.seg7('DS1', 79, 53, 0, sim.errorCode ? 'F' : sim.meta.step, sim.errorCode ? '#ef4444' : '#38bdf8');
  b.buzzer('BZ1', 91, 53, 0, sim.errorCode ? 0.9 : 0);

  b.net({
    paths: [
      ortho([jAc.p1, [13.2, jAc.p1[1]], [13.2, f1.p1[1]], f1.p1]),
      ortho([f1.p2, [d1.ac1[0], f1.p2[1]], d1.ac1]),
      ortho([f1.p2, [f1.p2[0], 17.5], [rv.p1[0], 17.5], rv.p1]),
    ],
    v: 1,
    ac: true,
    flow: fFlow,
  });
  b.net({
    paths: [
      ortho([jAc.p2, [13.2, jAc.p2[1]], [13.2, 28.0], [d1.ac2[0], 28.0], d1.ac2]),
      ortho([[rv.p2[0], 28.0], rv.p2]),
    ],
    v: 0.08,
    ac: true,
    flow: fFlow * 0.6,
    w: 0.85,
  });
  b.net({
    paths: [
      ortho([d1.pos, [d1.pos[0], 26.5], [40.0, 26.5], [40.0, 7.2], [ipm[8][0], 7.2], ipm[8]], 'vh'),
      ortho([[51.0, 7.2], c1.p1]),
      ortho([[51.0, 7.2], [51.0, c2.p1[1]], c2.p1]),
    ],
    v: 1,
    flow: fFlow,
  });
  b.net({
    paths: [
      ortho([d1.neg, [d1.neg[0], 29.8], [ipm[1][0], 29.8], ipm[1]], 'vh'),
      ortho([[c2.p2[0], 29.8], c2.p2]),
      ortho([c1.p2, [54.6, c1.p2[1]], [54.6, 29.8]]),
    ],
    v: 0,
    flow: fFlow * 0.7,
  });
  b.net({
    paths: [
      ortho([ipm[7], [89.0, ipm[7][1]], [89.0, jUvw[0][1]], jUvw[0]]),
      ortho([ipm[6], [89.0, ipm[6][1]], [89.0, jUvw[1][1]], jUvw[1]]),
      ortho([ipm[5], [89.0, ipm[5][1]], [89.0, jUvw[2][1]], jUvw[2]]),
    ],
    v: 0.72,
    ac: true,
    flow: fFlow,
    w: 0.95,
  });
  b.net({
    paths: [
      ortho([mcu[8], [mcu[8][0], 46.2], [op1[2][0], 46.2], op1[2]], 'vh'),
      ortho([op1[4], [op1[4][0], ipm[2][1]], ipm[2]]),
    ],
    bottom: [
      b.bottomBridge(ortho([op1[1], [op1[1][0], 29.8], [d1.neg[0], 29.8]], 'vh')),
      b.bottomBridge(ortho([op1[3], [op1[3][0], 10.5], [ipm[8][0], 10.5]], 'vh')),
    ],
    v: sim.freqHz > 0 ? 0.65 : 0.08,
    ac: true,
    flow: fFlow * 0.5,
    w: 0.7,
  });
  // Bobine K1 (basse tension) séparée des contacts 230 V~
  b.net({
    paths: [ortho([mcu[7], [mcu[7][0], kDef.c1[1]], kDef.c1], 'vh')],
    bottom: [
      b.bottomBridge(ortho([kDef.c2, [kDef.c2[0], 60.8], [jNtc[3][0], 60.8], jNtc[3]], 'vh')),
    ],
    v: sim.defrostHeaterOn ? 0.5 : 0.02,
    flow: sim.defrostHeaterOn ? 0.25 : 0,
    w: 0.72,
  });
  // Contacts 230 V~ relais dégivrage K1 (départ L → charge dégivrage)
  b.net({
    paths: [],
    bottom: [
      b.bottomBridge(ortho([kDef.com, [kDef.com[0], 11.0], [f1.p2[0], 11.0]], 'vh')),
    ],
    v: sim.defrostHeaterOn ? 1 : 0.04,
    ac: true,
    flow: sim.defrostHeaterOn ? 0.45 : 0,
    w: 0.85,
  });
  b.net({
    paths: [],
    bottom: [
      b.bottomBridge(ortho([kDef.no, [36.0, kDef.no[1]], [36.0, 28.0], [d1.ac2[0], 28.0]])),
    ],
    v: sim.defrostHeaterOn ? 0.8 : 0.02,
    ac: sim.defrostHeaterOn,
    flow: sim.defrostHeaterOn ? 0.45 : 0,
    w: 0.85,
  });
  b.net({
    paths: [
      ortho([mcu[6], [mcu[6][0], 43.2], [ldFan.p2[0], 43.2], ldFan.p2], 'vh'),
      ortho([ldFan.p1, [ldFan.p1[0], 35.8], [jFan[1][0], 35.8], jFan[1]], 'vh'),
    ],
    bottom: [
      b.bottomBridge(ortho([jFan[0], [67.8, jFan[0][1]], [67.8, 60.8], [kDef.c2[0], 60.8]])),
    ],
    v: sim.fanOn ? 0.6 : 0.04,
    flow: sim.fanOn ? 0.25 : 0,
    w: 0.7,
  });
  b.net({
    paths: [
      ortho([mcu[5], [mcu[5][0], 43.2], [ldDoor.p2[0], 43.2], ldDoor.p2], 'vh'),
      ortho([ldDoor.p1, [ldDoor.p1[0], 35.8], [jDoor[1][0], 35.8], jDoor[1]], 'vh'),
    ],
    bottom: [
      b.bottomBridge(ortho([jDoor[0], [95.6, jDoor[0][1]], [95.6, 60.8], [67.8, 60.8]])),
    ],
    v: !p.doorClosed ? 0.8 : 0.15,
    flow: !p.doorClosed ? 0.25 : 0.06,
    w: 0.7,
  });
  b.net({ paths: [ortho([jNtc[0], [18.0, jNtc[0][1]], [18.0, 56.2], [mcu[1][0], 56.2], mcu[1]])], v: p.fault === 'ntc-fridge' ? 0 : 0.45, flow: 0.08, w: 0.7 });
  b.net({ paths: [ortho([jNtc[1], [16.5, jNtc[1][1]], [16.5, 58.0], [mcu[2][0], 58.0], mcu[2]])], v: 0.35, flow: 0.06, w: 0.65 });
  b.net({ paths: [ortho([jNtc[2], [15.0, jNtc[2][1]], [15.0, 59.8], [mcu[3][0], 59.8], mcu[3]])], v: sim.defrostHeaterOn ? 0.65 : 0.25, flow: 0.06, w: 0.65 });

  b.co(51, 13, 6, 'U_bus ≈ 325 V DC', SKY, -25, -88);
  b.co(77.5, 17.5, 11, p.fault === 'ipm-fault' ? 'IPM HS !' : `IPM · ${sim.freqHz} Hz SPWM`, p.fault === 'ipm-fault' || p.fault === 'compressor-lock' ? RED : sim.freqHz > 0 ? AMBER : SKY, 10, -108);
  b.co(30.8, 47.5, 6, sim.defrostHeaterOn ? 'K1 DEFROST ON · 210 W' : 'K1 OFF', p.fault === 'defrost-heater' ? RED : sim.defrostHeaterOn ? ORANGE : SKY, -32, 82);
  b.co(65, 38.8, 3, p.fault === 'fan-jam' ? tr(lang, 'VENT. BLOQUÉ !', 'المروحة متوقفة!', 'FAN JAMMED!') : sim.fanOn ? 'FAN 12 V ON' : 'FAN OFF', p.fault === 'fan-jam' ? RED : sim.fanOn ? GREEN : SKY, 5, 86);

  return sim.errorCode
    ? tr(lang, `Carte Inverter frigo — Défaut ${sim.errorCode} actif`, `لوحة الثلاجة الإنفرتر — عطل ${sim.errorCode}`, `Fridge Inverter PCB — Fault ${sim.errorCode} active`)
    : tr(lang, 'Carte Inverter frigo annotée : bus 325 V, module IPM U/V/W, dégivrage K1, ventilateur 12 V, porte/LED et sondes NTC', 'لوحة الثلاجة الموضّحة: ناقل 325 V، وحدة IPM، إذابة الجليد K1، مروحة 12 V، باب/LED وحسّاسات NTC', 'Annotated fridge Inverter PCB: 325 V bus, IPM U/V/W, K1 defrost, 12 V fan, door/LED & NTC probes');
}

// ─────────────────────────────────────────────────────────────────────────────
// 3) Micro-ondes PCB + étage HT (M-04)
// ─────────────────────────────────────────────────────────────────────────────
function buildMicroPcb(b: Pcb, p: MicroSimParams, sim: ReturnType<typeof computeMicroSim>, lang: Lang, focus: string | null): string {
  const doorOk = p.doorClosed && p.fault !== 'door-switch';
  const flow = sim.hvOn || sim.grillOn ? 0.85 : 0.04;

  b.zone(2, 2.5, 34, 19.5, '230V~ / FUSIBLE', '#fb923c', zOpt(focus, 'emi', 'L/N · F1'));
  b.zone(2, 24, 34, 16.5, 'PORTE ×3 (SÉC.)', '#f87171', zOpt(focus, 'door', 'SW1/SW2/SW3', 'bottom'));
  b.zone(38, 2.5, 20.5, 38, 'RELAIS K1 / K2', '#f59e0b', zOpt(focus, 'relays', 'MOT & GRIL', 'bottom'));
  b.zone(60.5, 2.5, 37.5, 38, 'ZONE HT · 4000 V!', '#ef4444', zOpt(focus, 'hv', 'T1 + C_HV + D_HV', 'bottom'));
  b.zone(2, 42.5, 55.5, 19, 'MCU / IHM', '#818cf8', zOpt(focus, 'mcu', '5V · DS1 · BZ1', 'bottom'));
  b.zone(60.5, 42.5, 37.5, 19, 'VENTIL. & PLATEAU', '#22c55e', zOpt(focus, 'aux', 'Q1 FAN · Q2 TBL', 'bottom'));
  b.isolationSlot(59.4, 2.5, 59.4, 41, 'DANGER HT', '#ef4444');
  b.isolationSlot(2, 41.4, 98, 41.4, 'ISO 230V~ / 5V', '#fbbf24');

  const jAc = b.terminal('J1', 8, 12.5, 90, '230V~', ['L', 'N'], 'ac');
  const f1 = b.fuse('F1', 23.5, 11.5, 0, { blown: p.fault === 'hv-diode-short' });

  const jDoor = b.header('J_DR', 14.5, 32, ['SW1', 'SW2', 'SW3']);
  const ldSafe = b.led('LD_S', 27.5, 32, 0, p.fault === 'door-switch' ? 1 : doorOk ? 0.9 : 0, p.fault === 'door-switch' ? '#ef4444' : doorOk ? '#22c55e' : '#f59e0b');

  const kMag = b.relay('K1', 48.2, 12.5, sim.hvOn);
  const kGrl = b.relay('K2', 48.2, 31.5, sim.grillOn);
  const ldGrill = b.led('LD_G', 55.2, 22.8, 0, sim.grillOn ? 0.95 : 0, '#fb923c');

  const txMot = b.transformer('T1', 71.5, 19, 'MOT 2.1kV', sim.hvOn ? { color: '#fb923c', amount: 0.45 } : undefined);
  const cHv = b.cap('C_HV', 90, 14, 90, 1e-6, 400, { x2: true, charge: sim.hvOn ? 1 : 0, heat: p.fault === 'hv-fuse' ? 0.65 : 0 });
  const dHv = b.diode('D_HV', 90, 29, 90, { label: '12kV', glow: p.fault === 'hv-diode-short' ? { color: '#ef4444', amount: 0.9 } : undefined });

  const mcu = b.soic8('U2', 12, 50.5, 'MCU');
  b.crystal('Y1', 12, 57.5, 0, '16MHz');
  b.seg7('DS1', 31, 52, 0, sim.errorCode ? 'E' : sim.meta.step, sim.errorCode ? '#ef4444' : '#f59e0b');
  b.buzzer('BZ1', 45, 52, 0, sim.errorCode ? 0.9 : 0);

  const qFan = b.to220('Q1', 69, 52, 'FAN', sim.fanOn ? 0.25 : 0);
  const ldFan = b.led('LD1', 75.8, 52, 0, sim.fanOn ? 0.95 : 0, '#22c55e');
  const qTbl = b.to220('Q2', 85, 52, 'TBL', p.fault === 'turntable-jam' ? 0.9 : sim.turntableOn ? 0.22 : 0);
  const ldTbl = b.led('LD2', 91.8, 52, 0, p.fault === 'turntable-jam' ? 1 : sim.turntableOn ? 0.9 : 0, p.fault === 'turntable-jam' ? '#ef4444' : '#38bdf8');

  b.net({
    paths: [
      ortho([jAc.p1, [13.2, jAc.p1[1]], [13.2, f1.p1[1]], f1.p1]),
      ortho([f1.p2, [34.0, f1.p2[1]], [34.0, jDoor[0][1]], jDoor[0]]),
    ],
    v: 1,
    ac: true,
    flow,
  });
  b.net({
    paths: [],
    bottom: [
      b.bottomBridge(ortho([jAc.p2, [11.2, jAc.p2[1]], [11.2, 24.0], [txMot.p2[0], 24.0], txMot.p2])),
      b.bottomBridge(ortho([qFan[1], [qFan[1][0], 44.2], [qTbl[1][0], 44.2], qTbl[1]], 'vh')),
      b.bottomBridge(ortho([[qFan[1][0], 44.2], [11.2, 44.2], [11.2, 24.0]])),
    ],
    v: 0.08,
    ac: true,
    flow: flow * 0.5,
    w: 0.82,
  });
  b.net({
    paths: [
      ortho([jDoor[0], [22.0, jDoor[0][1]], [22.0, ldSafe.p1[1]], ldSafe.p1]),
      ortho([ldSafe.p2, [36.0, ldSafe.p2[1]], [36.0, kMag.com[1]], kMag.com]),
      ortho([[36.0, kGrl.com[1]], kGrl.com]),
    ],
    bottom: [
      b.bottomBridge(ortho([jDoor[0], [16.5, jDoor[0][1]], [16.5, jDoor[2][1]], jDoor[2]])),
      b.bottomBridge(ortho([jDoor[1], [16.5, jDoor[1][1]]])),
    ],
    v: doorOk ? 1 : 0.04,
    ac: doorOk,
    flow: doorOk ? flow : 0,
  });
  b.net({
    paths: [
      ortho([kMag.no, [kMag.no[0], 5.8], [58.0, 5.8], [58.0, txMot.p1[1]], txMot.p1], 'vh'),
    ],
    v: sim.hvOn ? 1 : 0.04,
    ac: sim.hvOn,
    flow: sim.hvOn ? 0.95 : 0,
    w: 1.25,
  });
  b.net({
    paths: [
      ortho([kGrl.no, [kGrl.no[0], ldGrill.p1[1]], ldGrill.p1], 'vh'),
    ],
    bottom: [
      b.bottomBridge(ortho([ldGrill.p2, [ldGrill.p2[0], 24.0], [txMot.p2[0], 24.0]], 'vh')),
    ],
    v: sim.grillOn ? 1 : 0.04,
    ac: sim.grillOn,
    flow: sim.grillOn ? 0.85 : 0,
    w: 1.05,
  });
  b.net({
    paths: [
      ortho([txMot.s1, [85.2, txMot.s1[1]], [85.2, cHv.p1[1]], cHv.p1]),
      ortho([cHv.p2, [cHv.p2[0], dHv.p1[1]], dHv.p1]),
    ],
    bottom: [
      b.bottomBridge(ortho([txMot.s2, [85.2, txMot.s2[1]], [85.2, dHv.p2[1]], dHv.p2])),
    ],
    v: sim.hvOn ? 1 : 0,
    ac: sim.hvOn,
    flow: sim.hvOn ? 0.95 : 0,
    w: 1.2,
  });
  b.net({
    paths: [ortho([mcu[8], [mcu[8][0], 45.6], [39.6, 45.6], [39.6, kMag.c1[1]], kMag.c1], 'vh')],
    bottom: [b.bottomBridge(ortho([kMag.c2, [38.2, kMag.c2[1]], [38.2, 58.6], [mcu[1][0], 58.6], mcu[1]]))],
    v: sim.hvOn ? 0.5 : 0.02,
    flow: sim.hvOn ? 0.25 : 0,
    w: 0.72,
  });
  b.net({
    paths: [ortho([mcu[7], [mcu[7][0], 44.0], [39.6, 44.0], [39.6, kGrl.c1[1]], kGrl.c1], 'vh')],
    bottom: [b.bottomBridge(ortho([kGrl.c2, [38.2, kGrl.c2[1]], [38.2, 49.0]]))],
    v: sim.grillOn ? 0.5 : 0.02,
    flow: sim.grillOn ? 0.25 : 0,
    w: 0.72,
  });
  b.net({
    paths: [
      ortho([mcu[6], [mcu[6][0], 44.0], [63.2, 44.0], [63.2, 56.4], [qFan[0][0], 56.4], qFan[0]], 'vh'),
      ortho([qFan[2], [qFan[2][0], ldFan.p1[1]], ldFan.p1]),
    ],
    bottom: [b.bottomBridge(ortho([ldFan.p2, [ldFan.p2[0], 59.5], [mcu[1][0], 59.5], mcu[1]], 'vh'))],
    v: sim.fanOn ? 0.55 : 0.02,
    flow: sim.fanOn ? 0.25 : 0,
    w: 0.68,
  });
  b.net({
    paths: [
      ortho([mcu[5], [mcu[5][0], 42.8], [61.8, 42.8], [61.8, 58.2], [qTbl[0][0], 58.2], qTbl[0]], 'vh'),
      ortho([qTbl[2], [qTbl[2][0], ldTbl.p1[1]], ldTbl.p1]),
    ],
    bottom: [b.bottomBridge(ortho([ldTbl.p2, [ldTbl.p2[0], 59.5], [ldFan.p2[0], 59.5]], 'vh'))],
    v: sim.turntableOn ? 0.55 : 0.02,
    flow: sim.turntableOn ? 0.2 : 0,
    w: 0.68,
  });

  b.co(8, 12.5, 2, `230 V~ · ${sim.totalPowerW} W`, ORANGE, -25, -75);
  b.co(14.5, 32, 3, doorOk ? tr(lang, 'SW1–3 fermés (OK)', 'الأبواب مغلقة', 'SW1–3 OK') : tr(lang, 'PORTE / SW HS !', 'خطر/الباب مفتوح!', 'DOOR INTERLOCK!'), p.fault === 'door-switch' ? RED : doorOk ? GREEN : AMBER, -30, 82);
  b.co(71.5, 19, 10, sim.hvOn ? 'MOT 2100 V~ ON' : 'MOT OFF', p.fault === 'hv-diode-short' || p.fault === 'hv-fuse' ? RED : sim.hvOn ? AMBER : SKY, 0, -108);
  b.co(90, 14, 6, sim.hvOn ? '−4000 Vpk !' : '0 V', sim.hvOn ? RED : SKY, 16, 78);

  return sim.errorCode
    ? tr(lang, `Carte micro-ondes — Sécurité ${sim.errorCode} : haute tension neutralisée`, `لوحة الميكروويف — حماية ${sim.errorCode}`, `Microwave PCB — Safety ${sim.errorCode}: HV isolated`)
    : tr(lang, 'Carte micro-ondes annotée : triple sécurité porte SW1–3, relais MOT/Gril, doubleur HT 4 kV, ventilateur Q1 et plateau Q2', 'لوحة الميكروويف الموضّحة: أمان الباب ×3، مرحّلا المحوّل والشواية، مضاعف 4 kV، المروحة والطبق', 'Annotated microwave PCB: triple door interlock, MOT/Grill relays, 4 kV doubler, cooling fan Q1 & turntable Q2');
}

// ─────────────────────────────────────────────────────────────────────────────
// 4) Climatiseur Inverter PCB (M-05, groupe extérieur)
// ─────────────────────────────────────────────────────────────────────────────
function buildAcPcb(b: Pcb, p: AcSimParams, sim: ReturnType<typeof computeAcSim>, lang: Lang, focus: string | null): string {
  const fFlow = sim.compFreqHz > 0 ? clamp(sim.compFreqHz / 110, 0.15, 1) : 0.04;

  b.zone(2, 2.5, 39.5, 29.5, '230V~ / PFC', '#fb923c', zOpt(focus, 'emi', 'F1 · L_PFC · BR1'));
  b.zone(43, 2.5, 16, 29.5, 'BUS 370V', '#38bdf8', zOpt(focus, 'bus', 'C1+C2 DC'));
  b.zone(60.5, 2.5, 37.3, 29.5, 'IPM BLDC 3~', '#eab308', zOpt(focus, 'ipm', 'U/V/W → COMP'));
  b.zone(2, 33.8, 21, 27.7, 'COMM. S / NTC', '#f0abfc', zOpt(focus, 'comm', 'OP_S · J_S', 'bottom'));
  b.zone(24.5, 33.8, 21, 27.7, 'VANNE 4 VOIES', '#f59e0b', zOpt(focus, 'v4v', 'K1 → V4V 230V', 'bottom'));
  b.zone(47, 33.8, 24, 10, 'DÉTENDEUR EXV', '#a78bfa', zOpt(focus, 'exv', '12V PAS'));
  b.zone(72.5, 33.8, 25.3, 10, 'VENTIL. EXT.', '#22c55e', zOpt(focus, 'fan', 'BLDC / 230V'));
  b.zone(47, 45.2, 50.8, 16.3, 'MCU / IHM', '#818cf8', zOpt(focus, 'mcu', '5V · 20 MHz', 'bottom'));
  b.isolationSlot(2, 32.8, 97.5, 32.8, 'ISO 370V DC / 5V', '#fbbf24');

  const jAc = b.terminal('J1', 8, 17, 90, '230V~', ['L', 'N'], 'ac');
  const f1 = b.fuse('F1', 21, 11, 0);
  const lPfc = b.inductor('L_PFC', 33, 11, 0, 'toroid', 'PFC', { size: 0.74 });
  const d1 = b.bridge('BR1', 26, 24, 0, { label: 'GBU8' });

  const c1 = b.cap('C1', 46.8, 19, 90, 560e-6, 400, { charge: 0.94 });
  const c2 = b.cap('C2', 55.2, 19, 90, 560e-6, 400, { charge: 0.94 });

  const op1 = b.dip4('OP1', 65, 20, 'PC817', sim.compFreqHz > 0 ? { color: '#fbbf24', amount: 0.4 } : undefined);
  b.heatsink(77.5, 17.5, 16, 5, sim.ipmHeat);
  const ipm = b.soic8('IPM1', 77.5, 17.5, 'IGBT×6');
  const jUvw = b.header('J_C', 92.8, 17.5, ['U', 'V', 'W']);

  const jComm = b.header('J_S', 9.8, 49, ['S', 'NT', 'GD']);
  const opS = b.dip4('OP_S', 16.5, 42, 'PC817', p.fault === 'comm-error' ? { color: '#ef4444', amount: 0.85 } : { color: '#c084fc', amount: 0.4 });

  const k4v = b.relay('K1', 35, 47.5, sim.fourWayOn);
  const ld4v = b.led('LD_4', 39.2, 56.8, 0, sim.fourWayOn ? 0.95 : 0, '#f59e0b');

  const ldExv = b.led('LD_E', 55, 39, 0, sim.exvSteps > 0 ? 0.9 : 0, '#a78bfa');
  const jExv = b.header('J_EX', 66.5, 38.8, ['A', 'B', 'C']);

  const ldFan = b.led('LD_F', 81, 39, 0, p.fault === 'outdoor-fan' ? 1 : sim.outdoorFanOn ? 0.95 : 0, p.fault === 'outdoor-fan' ? '#ef4444' : '#22c55e');
  const jFan = b.header('J_FN', 93, 38.8, ['+', 'FN']);

  const mcu = b.soic8('U2', 58, 52.5, 'MCU');
  b.crystal('Y1', 58, 58.5, 0, '20MHz');
  b.seg7('DS1', 80, 53, 0, sim.errorCode ? 'P' : sim.meta.step, sim.errorCode ? '#ef4444' : '#22c55e');
  b.buzzer('BZ1', 91, 53, 0, sim.errorCode ? 0.9 : 0);

  b.net({
    paths: [
      ortho([jAc.p1, [13.2, jAc.p1[1]], [13.2, f1.p1[1]], f1.p1]),
      ortho([f1.p2, [f1.p2[0], lPfc.p1[1]], lPfc.p1]),
      ortho([lPfc.p2, [lPfc.p2[0], 19.6], [d1.ac1[0], 19.6], d1.ac1], 'vh'),
    ],
    v: 1,
    ac: true,
    flow: fFlow,
  });
  b.net({
    paths: [],
    bottom: [
      b.bottomBridge(ortho([jAc.p2, [13.2, jAc.p2[1]], [13.2, 29.8], [d1.ac2[0], 29.8], d1.ac2])),
    ],
    v: 0.08,
    ac: true,
    flow: fFlow * 0.6,
    w: 0.85,
  });
  b.net({
    paths: [
      ortho([d1.pos, [d1.pos[0], 29.5], [42.0, 29.5], [42.0, 10.5], [ipm[8][0], 10.5], ipm[8]], 'vh'),
      ortho([[c1.p1[0], 10.5], c1.p1]),
      ortho([[c2.p1[0], 10.5], c2.p1]),
    ],
    v: 1,
    flow: fFlow,
  });
  b.net({
    paths: [
      ortho([d1.neg, [d1.neg[0], 28.0], [ipm[1][0], 28.0], ipm[1]], 'vh'),
      ortho([[c1.p2[0], 28.0], c1.p2]),
      ortho([[c2.p2[0], 28.0], c2.p2]),
    ],
    v: 0,
    flow: fFlow * 0.7,
  });
  b.net({
    paths: [
      ortho([ipm[7], [89.0, ipm[7][1]], [89.0, jUvw[0][1]], jUvw[0]]),
      ortho([ipm[6], [89.0, ipm[6][1]], [89.0, jUvw[1][1]], jUvw[1]]),
      ortho([ipm[5], [89.0, ipm[5][1]], [89.0, jUvw[2][1]], jUvw[2]]),
    ],
    v: 0.72,
    ac: true,
    flow: fFlow,
    w: 0.95,
  });
  b.net({
    paths: [
      ortho([mcu[8], [mcu[8][0], 45.6], [op1[2][0], 45.6], op1[2]], 'vh'),
      ortho([op1[4], [op1[4][0], ipm[2][1]], ipm[2]]),
    ],
    bottom: [
      b.bottomBridge(ortho([op1[1], [op1[1][0], 28.0], [d1.neg[0], 28.0]], 'vh')),
      b.bottomBridge(ortho([op1[3], [op1[3][0], 10.5], [ipm[8][0], 10.5]], 'vh')),
    ],
    v: sim.compFreqHz > 0 ? 0.65 : 0.08,
    ac: true,
    flow: fFlow * 0.5,
    w: 0.7,
  });
  // Bobine relais K1 (basse tension) séparée des contacts 230 V~
  b.net({
    paths: [ortho([mcu[7], [mcu[7][0], 47.0], [45.0, 47.0], [45.0, k4v.c1[1]], k4v.c1], 'vh')],
    bottom: [
      b.bottomBridge(ortho([k4v.c2, [k4v.c2[0], 60.5], [jComm[2][0], 60.5], jComm[2]], 'vh')),
    ],
    v: sim.fourWayOn ? 0.5 : 0.02,
    flow: sim.fourWayOn ? 0.25 : 0,
    w: 0.7,
  });
  // Contacts 230 V~ vanne 4 voies K1 + témoin LD_4
  b.net({
    paths: [],
    bottom: [
      b.bottomBridge(ortho([k4v.com, [43.5, k4v.com[1]], [43.5, 19.6], [d1.ac1[0], 19.6]])),
    ],
    v: sim.fourWayOn ? 1 : 0.04,
    ac: true,
    flow: sim.fourWayOn ? 0.4 : 0,
    w: 0.85,
  });
  b.net({
    paths: [ortho([k4v.no, [43.8, k4v.no[1]], [43.8, ld4v.p1[1]], ld4v.p1])],
    bottom: [
      b.bottomBridge(ortho([ld4v.p2, [42.0, ld4v.p2[1]], [42.0, 29.8], [d1.ac2[0], 29.8]])),
    ],
    v: sim.fourWayOn ? 0.85 : 0.02,
    ac: sim.fourWayOn,
    flow: sim.fourWayOn ? 0.4 : 0,
    w: 0.8,
  });
  b.net({
    paths: [
      ortho([mcu[6], [mcu[6][0], 43.2], [ldExv.p2[0], 43.2], ldExv.p2], 'vh'),
      ortho([ldExv.p1, [ldExv.p1[0], 35.8], [jExv[1][0], 35.8], jExv[1]], 'vh'),
    ],
    bottom: [
      b.bottomBridge(ortho([jExv[0], [69.0, jExv[0][1]], [69.0, 60.5], [k4v.c2[0], 60.5]])),
      b.bottomBridge(ortho([jExv[2], [69.0, jExv[2][1]]])),
    ],
    v: sim.exvSteps > 0 ? 0.55 : 0.02,
    ac: sim.exvSteps > 0,
    flow: sim.exvSteps > 0 ? 0.2 : 0,
    w: 0.7,
  });
  b.net({
    paths: [
      ortho([mcu[5], [mcu[5][0], 43.2], [ldFan.p2[0], 43.2], ldFan.p2], 'vh'),
      ortho([ldFan.p1, [ldFan.p1[0], 35.8], [jFan[1][0], 35.8], jFan[1]], 'vh'),
    ],
    bottom: [
      b.bottomBridge(ortho([jFan[0], [95.4, jFan[0][1]], [95.4, 44.0], [69.0, 44.0]])),
    ],
    v: sim.outdoorFanOn ? 0.6 : 0.02,
    flow: sim.outdoorFanOn ? 0.24 : 0,
    w: 0.7,
  });
  b.net({
    paths: [
      ortho([jComm[0], [opS[3][0], jComm[0][1]], opS[3]]),
      ortho([opS[1], [opS[1][0], 59.0], [mcu[1][0], 59.0], mcu[1]]),
    ],
    bottom: [
      b.bottomBridge(ortho([opS[2], [opS[2][0], 60.5], [jComm[2][0], 60.5]], 'vh')),
      b.bottomBridge(ortho([opS[4], [opS[4][0], 38.0], [20.5, 38.0], [20.5, 29.8]])),
    ],
    v: p.fault === 'comm-error' ? 0 : 0.55,
    ac: true,
    flow: p.fault === 'comm-error' ? 0 : 0.22,
    w: 0.7,
  });
  b.net({ paths: [ortho([jComm[1], [19.0, jComm[1][1]], [19.0, 57.5], [mcu[2][0], 57.5], mcu[2]])], v: p.fault === 'sensor-room' ? 0 : 0.4, flow: 0.06, w: 0.65 });

  b.co(51, 19, 6, 'PFC ≈ 370 V DC', SKY, -28, -92);
  b.co(77.5, 17.5, 11, p.fault === 'ipm-overcurrent' ? 'IPM P0 !' : `IPM · ${sim.compFreqHz} Hz`, sim.errorCode ? RED : sim.compFreqHz > 0 ? AMBER : SKY, 10, -108);
  b.co(35, 47.5, 6, sim.fourWayOn ? 'V4V ON (HEAT)' : 'V4V OFF (COOL)', p.fault === 'fourway-valve' ? RED : sim.fourWayOn ? ORANGE : SKY, -20, 82);
  b.co(16.5, 42, 3, p.fault === 'comm-error' ? 'COMM E1 HS !' : 'OP_S · S OK', p.fault === 'comm-error' ? RED : PINK, -38, 76);
  b.co(66.5, 38.8, 3, p.fault === 'low-refrigerant' ? 'EXV MAX (E5)' : `EXV · ${sim.exvSteps} pas`, p.fault === 'low-refrigerant' ? RED : INDIGO, 12, 84);

  return sim.errorCode
    ? tr(lang, `Carte Inverter clim — Défaut ${sim.errorCode} signalé`, `لوحة المكيّف الإنفرتر — عطل ${sim.errorCode}`, `AC Inverter PCB — Fault ${sim.errorCode} active`)
    : tr(lang, 'Carte groupe extérieur annotée : PFC 370 V, IPM U/V/W, lien comm. optocouplé S, vanne 4 voies K1, EXV et ventilateur', 'لوحة الوحدة الخارجية الموضّحة: PFC 370 V، وحدة IPM، وصلة S المعزولة، الصمّام الرباعي K1، صمّام EXV والمروحة', 'Annotated AC outdoor PCB: 370 V PFC, IPM U/V/W, opto comm S link, K1 4-way valve, EXV stepper & fan');
}

// ─────────────────────────────────────────────────────────────────────────────
// Composants React exportés avec légende interactive des zones PCB
// ─────────────────────────────────────────────────────────────────────────────

export const DishwasherPcbView: React.FC<{ params: DishSimParams; sim: ReturnType<typeof computeDishSim>; lang: Lang; mode?: '3d' | 'top' | '2d' }> = ({ params, sim, lang, mode = '3d' }) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const focus = hovered ?? selected;
  const doorOk = params.doorClosed && params.fault !== 'door-switch';

  const blocks: PcbBlockDef[] = [
    {
      id: 'emi', ref: 'J1 · F1 · RV1 · L1', color: '#fb923c', icon: 'safety',
      title: { fr: 'Entrée secteur & EMI', ar: 'مدخل 230 V وEMI', en: 'Mains input & EMI' },
      part: { fr: 'Alimentation 230 V~ réseau', ar: 'تغذية الكهرباء 230 V', en: '230 V~ mains supply' },
      signal: `230 V~ · ${sim.mainsCurrentA.toFixed(2)} A`, state: 'live',
      role: { fr: 'Protège la carte par fusible F1 et varistance RV1 et filtre les parasites des pompes.', ar: 'تحمي اللوحة بالمصهر وRV1 وتصفّي تشويش المضخّات.', en: 'Fuses, clamps surges, and filters pump EMI noise.' },
      checkTip: { fr: 'Vérifier F1 (< 1 Ω) et l’absence de trace brûlée sur la varistance RV1.', ar: 'افحص استمرارية F1 وسلامة RV1.', en: 'Check F1 continuity (< 1 Ω) and inspect RV1.' },
    },
    {
      id: 'smps', ref: 'BR1 · C2 · U1 · L2', color: '#38bdf8', icon: 'power',
      title: { fr: 'Alimentation BT SMPS', ar: 'مزوّد SMPS', en: 'Low-voltage SMPS' },
      part: { fr: 'Rails 12 V / 5 V carte & capteurs', ar: 'تغذية 12 V / 5 V للوحة', en: '12 V / 5 V logic rails' },
      signal: '325 V DC → 12 V / 5 V', state: 'live',
      role: { fr: 'Abaisse le 325 V DC redressé via LNK304 (U1) pour alimenter le MCU, le capteur turbidité et K1.', ar: 'تخفّض 325 V عبر LNK304 لتغذية المعالج والحسّاسات.', en: 'Steps rectified 325 V down via LNK304 for MCU, sensors, and relay.' },
      checkTip: { fr: 'Mesurer 5 V stable sur U2 ; en cas d’écran éteint, contrôler U1 et résistance fusible d’entrée.', ar: 'قِس 5 V على المعالج؛ عند انطفاء الشاشة افحص U1.', en: 'Verify steady 5 V at U2; if dead, check U1 and input fusible resistor.' },
    },
    {
      id: 'heater', ref: 'K1 · R_H · LD0', color: '#f59e0b', icon: 'power',
      title: { fr: 'Relais tunnel chauffant', ar: 'مرحّل السخّان الفوري', en: 'Flow heater relay' },
      part: { fr: 'Tunnel chauffant 1950 W', ar: 'سخّان التدفق 1950 W', en: '1950 W flow heater' },
      signal: sim.heaterOn ? '230 V~ ON · 1950 W' : 'OFF', state: params.fault === 'heater-open' ? 'fault' : sim.heaterOn ? 'on' : 'off',
      role: { fr: 'Commute l’élément chauffant de circulation d’eau en phase chauffage et réchauffage séchage.', ar: 'يصل السخّان الفوري في مرحلتي التسخين والتجفيف.', en: 'Switches the inline water heater during heat and dry phases.' },
      checkTip: { fr: 'Résistance nominale ~26 Ω hors tension ; inspecter les soudures du relais K1.', ar: 'المقاومة ~26 Ω دون كهرباء مع فحص لحامات K1.', en: 'Expect ~26 Ω unpowered; inspect K1 solder joints.' },
    },
    {
      id: 'circ', ref: 'OP1 · Q1 · LD1', color: '#22c55e', icon: 'power',
      title: { fr: 'Pompe de cyclage', ar: 'مضخّة التدوير والرشّ', en: 'Circulation pump' },
      part: { fr: 'Moteur de lavage & bras rotatifs', ar: 'مضخّة الضغط وأذرع الرشّ', en: 'Wash pump & spray arms' },
      signal: sim.circOn ? '230 V~ ON · 95 W' : 'OFF', state: sim.circOn ? 'on' : 'off',
      role: { fr: 'Triac BTA12 (Q1) isolé par OP1 qui envoie l’eau sous pression dans les bras gicleurs.', ar: 'ترياك BTA12 معزول بـ OP1 يضخّ الماء نحو الأذرع.', en: 'OP1-isolated BTA12 triac drives pressurized water through spray arms.' },
      checkTip: { fr: 'Contrôler la présence de 230 V~ aux bornes de la pompe et l’absence de débris dans la turbine.', ar: 'تأكد من وصول 230 V وعدم انسداد العنفة.', en: 'Confirm 230 V~ at pump connector and clear impeller debris.' },
    },
    {
      id: 'drain', ref: 'Q2 · LD2', color: '#eab308', icon: 'power',
      title: { fr: 'Pompe de vidange', ar: 'مضخّة التصريف', en: 'Drain pump' },
      part: { fr: 'Pompe évacuation eau usée 30 W', ar: 'مضخّة إخراج الماء 30 W', en: '30 W drain pump' },
      signal: sim.pumpJammed ? '48 W · BLOQUÉE' : sim.drainOn ? '230 V~ ON · 30 W' : 'OFF', state: sim.pumpJammed ? 'fault' : sim.drainOn ? 'on' : 'off',
      role: { fr: 'Évacue l’eau sale avant rinçage et tourne en continu si l’Aquastop détecte une fuite.', ar: 'تصرّف الماء وتعمل فوراً عند تفعيل Aquastop.', en: 'Drains greywater and runs continuously on Aquastop leak alarm.' },
      checkTip: { fr: 'Bobine ~160 Ω ; nettoyer le clapet anti-retour si erreur E24.', ar: 'مقاومة الملف ~160 Ω؛ نظّف صمّام عدم الرجوع.', en: 'Coil ~160 Ω; clean check valve on E24 jam error.' },
    },
    {
      id: 'aquastop', ref: 'Q3 · LD3', color: '#38bdf8', icon: 'safety',
      title: { fr: 'Électrovanne Aquastop', ar: 'صمّام الأمان Aquastop', en: 'Aquastop inlet valve' },
      part: { fr: 'Arrivée d’eau sécurisée (AQ1)', ar: 'صمّام دخول الماء الآمن', en: 'Safety water inlet solenoid' },
      signal: sim.leak ? 'COUPÉE (FUITE E15)' : sim.inletOn ? '230 V~ ON · 9 W' : 'OFF', state: sim.leak ? 'fault' : sim.inletOn ? 'on' : 'off',
      role: { fr: 'Ouvre l’arrivée d’eau durant le remplissage ; se referme instantanément si le flotteur détecte une fuite.', ar: 'يفتح الماء أثناء التعبئة ويغلقه فوراً عند التسرّب.', en: 'Opens inlet during fill; shuts instantly if base float trips.' },
      checkTip: { fr: 'Bobine typique ~3,6 kΩ. En E15, éponger le bac inférieur et localiser la fuite.', ar: 'الملف ~3.6 kΩ. في E15 جفّف القاعدة وابحث عن التسرّب.', en: 'Typical coil ~3.6 kΩ. On E15, dry the base pan and locate the leak.' },
    },
    {
      id: 'door', ref: 'J_DR · SW1 · LD4', color: '#f87171', icon: 'safety',
      title: { fr: 'Contact sécurité porte', ar: 'مفتاح أمان الباب', en: 'Door interlock switch' },
      part: { fr: 'Micro-interrupteur de porte', ar: 'مفتاح الباب الميكانيكي', en: 'Door latch microswitch' },
      signal: doorOk ? 'FERMÉE (OK)' : 'OUVERTE !', state: params.fault === 'door-switch' ? 'fault' : doorOk ? 'on' : 'safe',
      role: { fr: 'Coupe instantanément pompes et chauffage dès l’ouverture du battant.', ar: 'يفصل المضخّات والسخّان فوراً عند فتح الباب.', en: 'Immediately interrupts pump and heater power when opened.' },
      checkTip: { fr: 'Tester la continuité du contact sec porte fermée (0 Ω).', ar: 'قِس استمرارية التماس والباب مغلق (0 Ω).', en: 'Test closed-door switch continuity (0 Ω).' },
    },
    {
      id: 'sensors', ref: 'J2 (NTC/TB/FL)', color: '#f0abfc', icon: 'logic',
      title: { fr: 'Capteurs & flotteur', ar: 'الحسّاسات والعوّامة', en: 'Sensors & float bus' },
      part: { fr: 'NTC, turbidité IR, flotteur fuite', ar: 'NTC، حسّاس العكارة، العوّامة', en: 'NTC, optical turbidity, float' },
      signal: `NTC ${sim.ntcKOhm.toFixed(1)} kΩ · TB ${sim.turbidityV.toFixed(1)} V`, state: params.fault === 'ntc-drift' || params.fault === 'turbidity' || sim.leak ? 'fault' : 'live',
      role: { fr: 'Mesure la température d’eau, sa clarté optique et l’absence d’eau dans le bac de rétention.', ar: 'تقيس الحرارة ونقاء الماء وسلامة القاعدة من التسرّب.', en: 'Reports water temp, optical soil level, and dry base tray status.' },
      checkTip: { fr: 'Eau claire ≈ 4,2 V sur TB ; eau sale ≈ 0,6 V.', ar: 'الماء النقي ≈ 4.2 V على TB؛ العكر ≈ 0.6 V.', en: 'Clear water ≈ 4.2 V on TB; dirty ≈ 0.6 V.' },
    },
    {
      id: 'mcu', ref: 'U2 · Y1 · DS1 · BZ1', color: '#818cf8', icon: 'logic',
      title: { fr: 'MCU & affichage', ar: 'المعالج والشاشة', en: 'MCU & HMI' },
      part: { fr: 'Cerveau logique, afficheur, buzzer', ar: 'المتحكّم الدقيق، الشاشة، الجرس', en: 'Controller, display, buzzer' },
      signal: sim.errorCode ? `ERR ${sim.errorCode}` : `5 V · ${sim.meta.step}`, state: sim.errorCode ? 'fault' : 'live',
      role: { fr: 'Orchestre les 5 phases du cycle et affiche les codes défaut (E04–E24).', ar: 'ينسّق مراحل الدورة الخمس ويعرض رموز الأعطال.', en: 'Sequences all 5 wash phases and displays diagnostic error codes.' },
      checkTip: { fr: 'Vérifier le 5 V régulé et l’horloge 16 MHz sur Y1.', ar: 'تأكد من استقرار 5 V وإشارة 16 MHz.', en: 'Confirm regulated 5 V and 16 MHz clock on Y1.' },
    },
  ];

  return (
    <div className="space-y-3">
      {mode === '2d' ? (
        <AppliancePcb2D spec={buildDishPcb2DSpec(params, sim)} lang={lang} focusZone={focus} onSelectZone={setSelected} onHoverZone={setHovered} />
      ) : mode === 'top' ? (
        <PcbTopView>
          <PcbFrame lang={lang} build={(b) => buildDishPcb(b, params, sim, lang, focus)} umax="325 V" tag="DISH·MAIN rev B · 230 V~" />
        </PcbTopView>
      ) : (
        <PcbFrame lang={lang} build={(b) => buildDishPcb(b, params, sim, lang, focus)} umax="325 V" tag="DISH·MAIN rev B · 230 V~" />
      )}
      <PcbBlockLegend lang={lang} blocks={blocks} activeId={selected} onSelect={setSelected} onHover={setHovered} />
    </div>
  );
};

export const FridgePcbView: React.FC<{ params: FridgeSimParams; sim: ReturnType<typeof computeFridgeSim>; lang: Lang; mode?: '3d' | 'top' | '2d' }> = ({ params, sim, lang, mode = '3d' }) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const focus = hovered ?? selected;

  const blocks: PcbBlockDef[] = [
    {
      id: 'emi', ref: 'J1 · F1 · RV1 · BR1', color: '#fb923c', icon: 'safety',
      title: { fr: 'Entrée secteur & redressement', ar: 'مدخل 230 V والتقويم', en: 'Mains & rectifier' },
      part: { fr: 'Secteur 230 V~ → pont GBU6', ar: 'تغذية 230 V~ وجسر التقويم', en: '230 V~ mains & GBU6 bridge' },
      signal: `230 V~ · ${sim.mainsCurrentA.toFixed(2)} A`, state: 'live',
      role: { fr: 'Protège la carte Inverter et transforme le 230 V~ alternatif en tension redressée.', ar: 'تحمي اللوحة وتحوّل التيار المتردّد إلى مستمر.', en: 'Protects the inverter board and rectifies AC mains.' },
      checkTip: { fr: 'Tester F1 (< 1 Ω) et les 4 diodes du pont BR1 en mode test-diode hors tension.', ar: 'افحص F1 ودايودات الجسر BR1 دون كهرباء.', en: 'Check F1 and all 4 BR1 bridge diodes unpowered.' },
    },
    {
      id: 'bus', ref: 'C1 · C2 (470 µF)', color: '#38bdf8', icon: 'power',
      title: { fr: 'Bus continu 325 V DC', ar: 'ناقل 325 V DC', en: '325 V DC link bus' },
      part: { fr: 'Condensateurs réservoir Inverter', ar: 'مكثّفات تنعيم الإنفرتر', en: 'Inverter bulk capacitors' },
      signal: '≈ 325 V DC', state: 'live',
      role: { fr: 'Stocke et lisse l’énergie haute tension qui alimente l’onduleur triphasé du compresseur.', ar: 'تخزّن وتنعّم الجهد العالي الذي يغذّي العاكس الثلاثي.', en: 'Smooths and stores DC energy feeding the 3-phase IGBT bridge.' },
      checkTip: { fr: 'Attention : attendre la décharge des condensateurs avant toute mesure à l’ohmmètre !', ar: 'حذر: انتظر تفريغ المكثّفات قبل القياس!', en: 'Caution: wait for bulk caps to discharge before probing resistance!' },
    },
    {
      id: 'ipm', ref: 'OP1 · IPM1 · J_M', color: '#eab308', icon: 'power',
      title: { fr: 'Onduleur IPM 3~ (compresseur)', ar: 'وحدة IPM ثلاثية الأطوار', en: '3-phase IPM inverter' },
      part: { fr: 'Compresseur BLDC R600a (U/V/W)', ar: 'ضاغط BLDC ثلاثي الأطوار', en: 'BLDC compressor (U/V/W)' },
      signal: `${sim.freqHz} Hz SPWM`, state: params.fault === 'ipm-fault' || params.fault === 'compressor-lock' ? 'fault' : sim.freqHz > 0 ? 'on' : 'off',
      role: { fr: 'Les 6 IGBT génèrent 3 phases sinusoïdales déphasées de 120° pour faire varier la vitesse de 30 à 120 Hz.', ar: 'تولّد 3 أطوار متغيّرة التردّد (30–120 Hz) للتحكم السلس في الضاغط.', en: '6 IGBTs synthesize 120°-shifted 3-phase SPWM from 30 to 120 Hz.' },
      checkTip: { fr: 'Mesurer la symétrie des 3 enroulements compresseur (U–V, V–W, W–U ≈ 15 Ω égaux).', ar: 'قِس تماثل ملفات الضاغط الثلاثة (يجب تساويها ~15 Ω).', en: 'Check equal resistance across U–V, V–W, W–U (~15 Ω balanced).' },
    },
    {
      id: 'defrost', ref: 'K1', color: '#f59e0b', icon: 'power',
      title: { fr: 'Relais dégivrage No-Frost', ar: 'مرحّل إذابة الجليد', en: 'Defrost heater relay' },
      part: { fr: 'Résistance dégivrage 210 W', ar: 'سخّان إذابة الجليد 210 W', en: '210 W defrost heater' },
      signal: sim.defrostHeaterOn ? '230 V~ ON · 210 W' : 'OFF', state: params.fault === 'defrost-heater' ? 'fault' : sim.defrostHeaterOn ? 'on' : 'off',
      role: { fr: 'Coupe le compresseur et alimente cycliquement la résistance d’évaporateur pour fondre le givre.', ar: 'يوقف الضاغط ويغذّي السخّان دورياً لإذابة الصقيع.', en: 'Pauses compressor and powers evaporator heater to melt frost.' },
      checkTip: { fr: 'Résistance dégivrage typique ~240 Ω en série avec son thermofusible.', ar: 'المقاومة ~240 Ω على التوالي مع المنصهر الحراري.', en: 'Defrost element reads ~240 Ω in series with its thermal fuse.' },
    },
    {
      id: 'fan', ref: 'J_FN · LD_F', color: '#22c55e', icon: 'power',
      title: { fr: 'Ventilateur évaporateur', ar: 'مروحة المبخّر 12 V', en: 'Evaporator fan' },
      part: { fr: 'Turbine interne 12 V DC', ar: 'مروحة توزيع الهواء البارد', en: '12 V DC internal blower' },
      signal: params.fault === 'fan-jam' ? 'BLOQUÉE !' : sim.fanOn ? '12 V DC ON' : 'OFF', state: params.fault === 'fan-jam' ? 'fault' : sim.fanOn ? 'on' : 'off',
      role: { fr: 'Brasse l’air glacé entre congélateur et réfrigérateur ; s’arrête à l’ouverture de la porte.', ar: 'توزّع الهواء البارد بين المجمّد والثلاجة وتتوقف عند فتح الباب.', en: 'Distributes chilled air; pauses when the door opens.' },
      checkTip: { fr: 'En F05, vérifier 12 V sur J_FN et l’absence de glace bloquant l’hélice.', ar: 'في F05 افحص 12 V وعدم وجود جليد يعيق المروحة.', en: 'On F05, verify 12 V at J_FN and clear any frost around blades.' },
    },
    {
      id: 'door', ref: 'J_DR · LD_D', color: '#f87171', icon: 'safety',
      title: { fr: 'Contact porte & LED', ar: 'مفتاح الباب وإضاءة LED', en: 'Door switch & LED' },
      part: { fr: 'Capteur magnétique & éclairage', ar: 'حسّاس مغناطيسي ومصباح LED', en: 'Reed switch & interior LED' },
      signal: params.doorClosed ? 'PORTE FERMÉE' : 'PORTE OUVERTE · LED', state: params.doorClosed ? 'safe' : 'on',
      role: { fr: 'Détecte l’ouverture porte, allume l’éclairage LED et coupe instantanément le ventilateur.', ar: 'يستشعر فتح الباب فيضيء LED ويوقف المروحة فوراً.', en: 'Detects door opening, lights LEDs, and halts the evaporator fan.' },
      checkTip: { fr: 'Tester l’aimant de porte et le signal logique 0 V / 5 V sur J_DR.', ar: 'افحص مغناطيس الباب وإشارة 0 V / 5 V على J_DR.', en: 'Test the door magnet and 0 V / 5 V logic toggle at J_DR.' },
    },
    {
      id: 'sensors', ref: 'J2 (NF/NC/DF)', color: '#f0abfc', icon: 'logic',
      title: { fr: 'Sondes CTN températures', ar: 'حسّاسات الحرارة CTN', en: 'NTC temperature probes' },
      part: { fr: 'Sondes Frigo, Congél., Dégivrage', ar: 'حسّاسات الثلاجة والمجمّد والإذابة', en: 'Fridge, freezer & defrost NTC' },
      signal: `NF ${params.fridgeTempC}°C · NC ${params.freezerTempC}°C`, state: params.fault === 'ntc-fridge' ? 'fault' : 'live',
      role: { fr: 'Informe le MCU des températures internes pour ajuster en continu la vitesse Inverter.', ar: 'تنقل الحرارة الحقيقية لضبط سرعة الضاغط باستمرار.', en: 'Feeds real compartment temps to modulate inverter speed.' },
      checkTip: { fr: 'Comparer la résistance CTN mesurée au tableau constructeur à 25 °C / 0 °C / −18 °C.', ar: 'قارن مقاومة CTN مع الجدول عند 25 و0 و−18 °C.', en: 'Compare NTC ohm reading to spec curve at 25 / 0 / −18 °C.' },
    },
    {
      id: 'mcu', ref: 'U2 · Y1 · DS1 · BZ1', color: '#818cf8', icon: 'logic',
      title: { fr: 'MCU Inverter & IHM', ar: 'المعالج والواجهة', en: 'Inverter MCU & HMI' },
      part: { fr: 'Régulation PID, codes F01–F06', ar: 'تحكّم PID ورموز الأعطال', en: 'PID loop & F01–F06 codes' },
      signal: sim.errorCode ? `ERR ${sim.errorCode}` : `5 V · ${sim.freqHz} Hz`, state: sim.errorCode ? 'fault' : 'live',
      role: { fr: 'Calcule la fréquence optimale du compresseur et supervise surintensité IPM et dégivrage.', ar: 'يحسب التردّد الأمثل ويراقب حماية IPM وإذابة الجليد.', en: 'Computes target Hz, supervises IPM overcurrent, and times defrost.' },
      checkTip: { fr: 'Contrôler la liaison optocouplée OP1 entre le MCU et le module IPM.', ar: 'تحقّق من وصلة العزل الضوئي OP1 بين المعالج وIPM.', en: 'Check OP1 optocoupler link between MCU and IPM.' },
    },
  ];

  return (
    <div className="space-y-3">
      {mode === '2d' ? (
        <AppliancePcb2D spec={buildFridgePcb2DSpec(params, sim)} lang={lang} focusZone={focus} onSelectZone={setSelected} onHoverZone={setHovered} />
      ) : mode === 'top' ? (
        <PcbTopView>
          <PcbFrame lang={lang} build={(b) => buildFridgePcb(b, params, sim, lang, focus)} umax="325 V" tag="FRIDGE·IPM rev D · R600a" />
        </PcbTopView>
      ) : (
        <PcbFrame lang={lang} build={(b) => buildFridgePcb(b, params, sim, lang, focus)} umax="325 V" tag="FRIDGE·IPM rev D · R600a" />
      )}
      <PcbBlockLegend lang={lang} blocks={blocks} activeId={selected} onSelect={setSelected} onHover={setHovered} />
    </div>
  );
};

export const MicrowavePcbView: React.FC<{ params: MicroSimParams; sim: ReturnType<typeof computeMicroSim>; lang: Lang; mode?: '3d' | 'top' | '2d' }> = ({ params, sim, lang, mode = '3d' }) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const focus = hovered ?? selected;
  const doorOk = params.doorClosed && params.fault !== 'door-switch';

  const blocks: PcbBlockDef[] = [
    {
      id: 'emi', ref: 'J1 · F1', color: '#fb923c', icon: 'safety',
      title: { fr: 'Entrée 230 V~ & fusible', ar: 'مدخل 230 V والمصهر', en: '230 V~ mains & fuse' },
      part: { fr: 'Prise secteur + fusible 10 A', ar: 'التغذية ومنصهر 10 A', en: 'Mains supply & 10 A fuse' },
      signal: `230 V~ · ${sim.totalPowerW} W`, state: params.fault === 'hv-diode-short' ? 'fault' : 'live',
      role: { fr: 'Coupe immédiatement l’alimentation en cas de diode HT en court-circuit ou de déclenchement monitor.', ar: 'يفصل التغذية فوراً عند قصر دايود الجهد العالي.', en: 'Trips immediately on shorted HV diode or monitor switch fault.' },
      checkTip: { fr: 'Si F1 saute instantanément : vérifier la diode HT et les 3 micro-interrupteurs porte.', ar: 'إذا احترق F1 فوراً: افحص دايود HT ومفاتيح الباب.', en: 'Instant F1 blow: inspect HV diode and all 3 door interlocks.' },
    },
    {
      id: 'door', ref: 'J_DR · SW1–3 · LD_S', color: '#f87171', icon: 'safety',
      title: { fr: 'Triple sécurité porte', ar: 'أمان الباب الثلاثي', en: 'Triple door interlock' },
      part: { fr: 'Micro-interrupteurs SW1/SW2/SW3', ar: 'مفاتيح الباب الثلاثة', en: 'Primary, secondary & monitor SW' },
      signal: doorOk ? 'SYNCHRO OK' : 'OUVERTE / BLOQUÉE', state: params.fault === 'door-switch' ? 'fault' : doorOk ? 'on' : 'safe',
      role: { fr: 'Empêche physiquement et logiquement l’alimentation du transformateur HT si la porte est entrouverte.', ar: 'يمنع كهربائياً تشغيل الجهد العالي عند فتح الباب.', en: 'Hardware + logic interlock guarantees zero microwave emission open.' },
      checkTip: { fr: 'Tester les 3 micro-interrupteurs (NO/NC) : aucun contact ne doit rester collé.', ar: 'اختبر المفاتيح الثلاثة وتأكد من عدم التصاق أي تماس.', en: 'Test all 3 NO/NC microswitches; none may weld closed.' },
    },
    {
      id: 'relays', ref: 'K1 (MOT) · K2 (GRL) · LD_G', color: '#f59e0b', icon: 'power',
      title: { fr: 'Relais cuisson & gril', ar: 'مرحّلات المحوّل والشواية', en: 'MOT & grill relays' },
      part: { fr: 'Primaire MOT & tube gril quartz', ar: 'ابتدائي MOT وشواية الكوارتز', en: 'MOT primary & quartz grill' },
      signal: sim.hvOn ? 'K1 ON (HT)' : sim.grillOn ? 'K2 ON (1050 W)' : 'OFF', state: sim.hvOn || sim.grillOn ? 'on' : 'off',
      role: { fr: 'K1 pulse le primaire du transformateur HT (rapport cyclique cuisson/décongélation) ; K2 alimente le gril quartz.', ar: 'K1 يتحكم في تشغيل المحوّل؛ K2 يغذّي شواية الكوارتز.', en: 'K1 duty-cycles the MOT primary; K2 powers the quartz grill.' },
      checkTip: { fr: 'Inspecter les contacts et soudures de K1/K2 qui subissent de forts courants d’appel.', ar: 'افحص لحامات وتماسات K1/K2 المعرّضة لتيارات كبيرة.', en: 'Inspect K1/K2 solder joints exposed to high inrush currents.' },
    },
    {
      id: 'hv', ref: 'T1 · C_HV · D_HV', color: '#ef4444', icon: 'safety',
      title: { fr: 'Étage haute tension 4 kV', ar: 'مرحلة الجهد العالي 4 kV', en: '4 kV HV doubler stage' },
      part: { fr: 'Transformateur MOT & magnétron', ar: 'محوّل MOT والماغنترون', en: 'MOT transformer & magnetron' },
      signal: sim.hvOn ? '−4000 Vpk · DANGER' : '0 V (DÉCHARGER !)', state: params.fault === 'hv-fuse' || params.fault === 'hv-diode-short' || params.fault === 'magnetron-open' ? 'fault' : sim.hvOn ? 'on' : 'safe',
      role: { fr: 'T1 élève 230 V~ à 2100 V~ ; C_HV + D_HV forment un doubleur demi-onde portant la cathode à −4000 V.', ar: 'يرفع T1 الجهد إلى 2100 V ثم يضاعفه المكثّف والدايود إلى −4000 V.', en: 'T1 boosts 230 V~ to 2100 V~; C_HV + D_HV double it to −4000 V.' },
      checkTip: { fr: 'DANGER MORTEL : toujours débrancher et décharger C_HV (résistance isolée) avant tout test !', ar: 'خطر قاتل: فرّغ المكثّف دائماً قبل أي فحص!', en: 'LETHAL VOLTAGE: always unplug and discharge C_HV before touching!' },
    },
    {
      id: 'aux', ref: 'Q1 (FAN) · Q2 (TBL)', color: '#22c55e', icon: 'power',
      title: { fr: 'Ventilateur & plateau', ar: 'المروحة والطبق الدوّار', en: 'Cooling fan & turntable' },
      part: { fr: 'Ventilateur magnétron + moteur plateau', ar: 'مروحة التبريد ومحرّك الطبق', en: 'Magnetron fan & turntable motor' },
      signal: `FAN ${sim.fanOn ? 'ON' : 'OFF'} · TBL ${sim.turntableOn ? 'ON' : 'OFF'}`, state: params.fault === 'turntable-jam' ? 'fault' : sim.fanOn || sim.turntableOn ? 'on' : 'off',
      role: { fr: 'Q1 refroidit impérativement le magnétron ; Q2 entraîne le plateau pour homogénéiser la cuisson.', ar: 'Q1 يبرّد الماغنترون؛ Q2 يدوّر الطبق لتوزيع الحرارة.', en: 'Q1 cools the magnetron continuously; Q2 turns the food tray.' },
      checkTip: { fr: 'En E06, vérifier l’entraînement plastique sous le plateau et le moteur synchrone 230 V~.', ar: 'في E06 افحص المسنن البلاستيكي ومحرّك الطبق.', en: 'On E06, check tray coupler and 230 V~ synchronous motor.' },
    },
    {
      id: 'mcu', ref: 'U2 · Y1 · DS1 · BZ1', color: '#818cf8', icon: 'logic',
      title: { fr: 'Logique & sécurité', ar: 'المعالج والأمان', en: 'MCU & UI' },
      part: { fr: 'Minuterie, clavier, afficheur', ar: 'المؤقّت، اللوحة، الشاشة', en: 'Timer, keypad, display' },
      signal: sim.errorCode ? `ERR ${sim.errorCode}` : `5 V · ${sim.dutyPct}%`, state: sim.errorCode ? 'fault' : 'live',
      role: { fr: 'Gère la minuterie, la modulation de puissance et neutralise la HT au moindre défaut Klixon/porte.', ar: 'يدير المؤقّت وتعديل القدرة ويقطع HT عند أي خلل.', en: 'Manages timing, duty power, and cuts HV on door/klixon fault.' },
      checkTip: { fr: 'Vérifier l’état du Klixon thermique (~0 Ω à froid) avant d’incriminer la carte.', ar: 'افحص ثرموستات الحماية Klixon (0 Ω بارداً) أولاً.', en: 'Verify thermal klixon continuity (~0 Ω cold) before condemning PCB.' },
    },
  ];

  return (
    <div className="space-y-3">
      {mode === '2d' ? (
        <AppliancePcb2D spec={buildMicroPcb2DSpec(params, sim)} lang={lang} focusZone={focus} onSelectZone={setSelected} onHoverZone={setHovered} />
      ) : mode === 'top' ? (
        <PcbTopView>
          <PcbFrame lang={lang} build={(b) => buildMicroPcb(b, params, sim, lang, focus)} umax="4000 V" tag="MICRO·HV rev C · 2.45 GHz" />
        </PcbTopView>
      ) : (
        <PcbFrame lang={lang} build={(b) => buildMicroPcb(b, params, sim, lang, focus)} umax="4000 V" tag="MICRO·HV rev C · 2.45 GHz" />
      )}
      <PcbBlockLegend lang={lang} blocks={blocks} activeId={selected} onSelect={setSelected} onHover={setHovered} />
    </div>
  );
};

export const AcPcbView: React.FC<{ params: AcSimParams; sim: ReturnType<typeof computeAcSim>; lang: Lang; mode?: '3d' | 'top' | '2d' }> = ({ params, sim, lang, mode = '3d' }) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const focus = hovered ?? selected;

  const blocks: PcbBlockDef[] = [
    {
      id: 'emi', ref: 'J1 · F1 · L_PFC · BR1', color: '#fb923c', icon: 'safety',
      title: { fr: 'Entrée secteur & PFC actif', ar: 'المدخل ودائرة PFC', en: 'Mains & active PFC' },
      part: { fr: 'Bobine PFC & redresseur GBU8', ar: 'ملف PFC وجسر التقويم', en: 'PFC choke & GBU8 bridge' },
      signal: `230 V~ · ${sim.mainsCurrentA.toFixed(2)} A`, state: 'live',
      role: { fr: 'Corrige le facteur de puissance pour réduire les harmoniques secteur et stabiliser le bus HT.', ar: 'تحسّن معامل القدرة وتثبّت ناقل الجهد العالي.', en: 'Corrects power factor to minimize harmonics and hold DC bus steady.' },
      checkTip: { fr: 'Contrôler F1 et l’isolement du pont GBU8 par rapport au radiateur.', ar: 'افحص F1 وعزل الجسر GBU8 عن المبدّد الحراري.', en: 'Test F1 and verify GBU8 bridge isolation against the heatsink.' },
    },
    {
      id: 'bus', ref: 'C1 · C2 (560 µF)', color: '#38bdf8', icon: 'power',
      title: { fr: 'Bus continu 370 V DC', ar: 'ناقل 370 V DC', en: '370 V DC link bus' },
      part: { fr: 'Condensateurs PFC haute capacité', ar: 'مكثّفات PFC عالية السعة', en: 'High-voltage bulk bank' },
      signal: '≈ 370 V DC', state: 'live',
      role: { fr: 'Fournit l’énergie continue filtrée à l’onduleur triphasé pour absorber les fortes pointes du compresseur.', ar: 'يمدّ العاكس الثلاثي بجهد مستمر مستقر لقمم الضاغط.', en: 'Supplies filtered HV DC to handle compressor peak current pulses.' },
      checkTip: { fr: 'Décharger obligatoirement C1/C2 avant démontage ; mesurer ~370 V DC en marche.', ar: 'فرّغ C1/C2 قبل الفك؛ يُتوقع ~370 V أثناء العمل.', en: 'Always discharge C1/C2 before servicing; expect ~370 V DC running.' },
    },
    {
      id: 'ipm', ref: 'OP1 · IPM1 · J_C', color: '#eab308', icon: 'power',
      title: { fr: 'IPM compresseur BLDC', ar: 'وحدة IPM للضاغط', en: 'BLDC compressor IPM' },
      part: { fr: 'Compresseur Inverter R32 (U/V/W)', ar: 'ضاغط إنفرتر R32 ثلاثي الأطوار', en: 'R32 inverter compressor' },
      signal: `${sim.compFreqHz} Hz SPWM`, state: params.fault === 'ipm-overcurrent' ? 'fault' : sim.compFreqHz > 0 ? 'on' : 'off',
      role: { fr: 'Convertit 370 V DC en triphasé variable 20–115 Hz selon l’écart entre consigne et température pièce.', ar: 'تحوّل 370 V إلى ثلاثي الأطوار 20–115 Hz حسب الحرارة.', en: 'Converts 370 V DC into 20–115 Hz 3-phase matched to room ΔT.' },
      checkTip: { fr: 'En P0, tester la symétrie des enroulements U/V/W et vérifier la pâte thermique du dissipateur.', ar: 'في P0 افحص تماثل U/V/W ومعجون التبريد على المبدّد.', en: 'On P0, verify balanced U/V/W coils and heatsink thermal paste.' },
    },
    {
      id: 'comm', ref: 'J_S · OP_S (PC817)', color: '#f0abfc', icon: 'logic',
      title: { fr: 'Liaison série split ↔ ext.', ar: 'وصلة التواصل S المعزولة', en: 'Opto comm link (wire S)' },
      part: { fr: 'Câble signal S & sondes CTN ext.', ar: 'سلك الإشارة S وحسّاسات NTC', en: 'Serial wire S & outdoor NTC' },
      signal: params.fault === 'comm-error' ? 'PERTE COMM. E1' : 'BOUCLE S ACTIVE', state: params.fault === 'comm-error' || params.fault === 'sensor-room' ? 'fault' : 'live',
      role: { fr: 'L’optocoupleur OP_S transmet de façon isolée la consigne et les codes panne entre unité intérieure et extérieure.', ar: 'ينقل OP_S الأوامر والأعطال بعزل كامل بين الوحدتين.', en: 'OP_S optocoupler exchanges isolated packets between indoor & outdoor PCBs.' },
      checkTip: { fr: 'Entre N et S au multimètre DC : la tension doit osciller vivement entre ~5 V et ~24 V.', ar: 'بين N وS يجب أن تتذبذب القراءة بين 5 و24 V تقريباً.', en: 'DC meter between N and S should pulse dynamically (~5 V to ~24 V).' },
    },
    {
      id: 'v4v', ref: 'K1 · LD_4', color: '#f59e0b', icon: 'power',
      title: { fr: 'Relais vanne 4 voies', ar: 'مرحّل الصمّام الرباعي', en: '4-way valve relay' },
      part: { fr: 'Vanne d’inversion chaud/froid', ar: 'صمّام عكس الدورة بارد/ساخن', en: 'Reversing valve solenoid' },
      signal: sim.fourWayOn ? '230 V~ ON (CHAUD)' : 'OFF (FROID)', state: params.fault === 'fourway-valve' ? 'fault' : sim.fourWayOn ? 'on' : 'off',
      role: { fr: 'Alimente la bobine 230 V~ de la vanne 4 voies en mode chauffage ou dégivrage extérieur.', ar: 'يغذّي ملف الصمّام الرباعي بـ 230 V في وضع التدفئة.', en: 'Energizes the 230 V~ reversing coil for heat-pump & defrost modes.' },
      checkTip: { fr: 'Vérifier 230 V~ aux bornes de la bobine lorsque le mode Chaud est sélectionné.', ar: 'تأكد من وصول 230 V للملف عند اختيار وضع التدفئة.', en: 'Confirm 230 V~ across coil terminals when Heat mode is active.' },
    },
    {
      id: 'exv', ref: 'J_EX · LD_E', color: '#a78bfa', icon: 'power',
      title: { fr: 'Détendeur électronique EXV', ar: 'صمّام التمدّد الإلكتروني EXV', en: 'Electronic expansion valve' },
      part: { fr: 'Moteur pas-à-pas 0–500 pas', ar: 'محرّك خطوي 0–500 خطوة', en: 'Stepper needle valve' },
      signal: `${sim.exvSteps} / 500 pas`, state: params.fault === 'low-refrigerant' ? 'fault' : sim.exvSteps > 0 ? 'on' : 'off',
      role: { fr: 'Dose finement le débit de R32 selon la surchauffe et s’ouvre au maximum en cas de manque de gaz.', ar: 'ينظّم تدفّق غاز R32 ويفتح لأقصى حد عند نقص الغاز.', en: 'Meters R32 refrigerant flow; pins open on low-charge superheat.' },
      checkTip: { fr: 'Mesurer les enroulements de la bobine pas-à-pas (~46 Ω par phase).', ar: 'قِس ملفات المحرّك الخطوي (~46 Ω لكل طور).', en: 'Check stepper coil windings (~46 Ω per phase).' },
    },
    {
      id: 'fan', ref: 'J_FN · LD_F', color: '#22c55e', icon: 'power',
      title: { fr: 'Ventilateur condenseur ext.', ar: 'مروحة الوحدة الخارجية', en: 'Outdoor axial fan' },
      part: { fr: 'Hélice axiale condenseur', ar: 'مروحة تبريد المكثّف الخارجي', en: 'Condenser axial blower' },
      signal: params.fault === 'outdoor-fan' ? 'BLOQUÉE E3 !' : sim.outdoorFanOn ? 'ON' : 'OFF', state: params.fault === 'outdoor-fan' ? 'fault' : sim.outdoorFanOn ? 'on' : 'off',
      role: { fr: 'Évacue la chaleur hors du groupe extérieur pour éviter la montée de haute pression.', ar: 'تطرد الحرارة خارج الوحدة لمنع ارتفاع الضغط.', en: 'Rejects heat outdoors to prevent high-pressure compressor trips.' },
      checkTip: { fr: 'En E3, vérifier la libre rotation de l’hélice, le condensateur ou la commande BLDC.', ar: 'في E3 تأكد من حرية دوران المروحة وقيادتها.', en: 'On E3, check free blade spin, fan cap, or BLDC PWM drive.' },
    },
    {
      id: 'mcu', ref: 'U2 · Y1 · DS1 · BZ1', color: '#818cf8', icon: 'logic',
      title: { fr: 'MCU groupe extérieur', ar: 'معالج الوحدة الخارجية', en: 'Outdoor MCU & UI' },
      part: { fr: 'Logique Inverter, codes P0/E1–E5', ar: 'المتحكّم الدقيق ورموز الأعطال', en: 'Inverter brain & fault LEDs' },
      signal: sim.errorCode ? `ERR ${sim.errorCode}` : `5 V · ${sim.compFreqHz} Hz`, state: sim.errorCode ? 'fault' : 'live',
      role: { fr: 'Synchronise la modulation IPM, la vanne EXV, la vanne 4 voies et les protections thermiques.', ar: 'ينسّق عمل IPM وEXV والصمّام الرباعي والحمايات.', en: 'Coordinates IPM frequency, EXV steps, 4-way valve, and safety limits.' },
      checkTip: { fr: 'Observer les clignotements LED / code afficheur DS1 avant de couper le disjoncteur.', ar: 'اقرأ رمز العطل أو ومضات LED قبل فصل القاطع.', en: 'Record fault code / LED blinks before cycling breaker power.' },
    },
  ];

  return (
    <div className="space-y-3">
      {mode === '2d' ? (
        <AppliancePcb2D spec={buildAcPcb2DSpec(params, sim)} lang={lang} focusZone={focus} onSelectZone={setSelected} onHoverZone={setHovered} />
      ) : mode === 'top' ? (
        <PcbTopView>
          <PcbFrame lang={lang} build={(b) => buildAcPcb(b, params, sim, lang, focus)} umax="380 V" tag="AC·INV rev E · R32" />
        </PcbTopView>
      ) : (
        <PcbFrame lang={lang} build={(b) => buildAcPcb(b, params, sim, lang, focus)} umax="380 V" tag="AC·INV rev E · R32" />
      )}
      <PcbBlockLegend lang={lang} blocks={blocks} activeId={selected} onSelect={setSelected} onHover={setHovered} />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// 5) Poste de soudure Inverter MMA PCB (M-06)
// ─────────────────────────────────────────────────────────────────────────────
function buildWeldingPcb(b: Pcb, p: WeldSimParams, sim: ReturnType<typeof computeWeldSim>, lang: Lang, focus: string | null): string {
  const busFlow = sim.busOk ? clamp(sim.mainsCurrentA / 16, 0.08, 1) : 0.02;
  const secFlow = sim.arcActive ? clamp(sim.actualCurrentA / 160, 0.25, 1) : sim.isStuck ? 0.14 : 0.02;

  b.zone(2, 2.5, 31, 29.5, '230V~ / SOFT-START', '#fb923c', zOpt(focus, 'mains', 'NTC · K1 · EMI'));
  b.zone(34.5, 2.5, 22, 29.5, 'BUS 325V DC', '#38bdf8', zOpt(focus, 'bus', 'BR1 · C1–C4'));
  b.zone(58, 2.5, 22, 29.5, 'PONT IGBT 40kHz', '#eab308', zOpt(focus, 'igbt', 'Q1–Q4 TO-247'));
  b.zone(81.5, 2.5, 16.3, 29.5, 'TRANSFO HF', '#f59e0b', zOpt(focus, 'xfmr', 'T1 5:1'));
  b.zone(2, 34, 34, 27.5, 'PWM / PID / IHM', '#818cf8', zOpt(focus, 'pwm', 'SG3525 · 40 kHz', 'bottom'));
  b.zone(37.5, 34, 22, 27.5, 'VENT. / KLIXON', '#22c55e', zOpt(focus, 'fan', '24 V · 85 °C', 'bottom'));
  b.zone(61, 34, 17, 27.5, 'SHUNT / ANTI-ST.', '#f0abfc', zOpt(focus, 'shunt', 'SH1 · 75 mV', 'bottom'));
  b.zone(79.5, 34, 18.3, 27.5, 'REDR. 160 A', '#f87171', zOpt(focus, 'diodes', 'D1–D4 · L_OUT', 'bottom'));
  b.isolationSlot(2, 33, 97.5, 33, 'ISO 325V / 24V·160A', '#fbbf24');

  const jAc = b.terminal('J1', 7, 17, 90, '230V~', ['L', 'N'], 'ac');
  const f1 = b.fuse('F1', 16, 11, 0, { glow: clamp(sim.mainsCurrentA / 20, 0, 0.4) });
  const kSoft = b.relay('K1', 26, 12, sim.busOk);
  const rv = b.mov('RV1', 16, 24, 90, { label: 'NTC' });
  const br = b.bridge('BR1', 39, 17, 0, { label: 'GBPC' });
  const c1 = b.cap('C1', 50, 12, 90, 470e-6, 400, { charge: sim.busOk ? 0.92 : 0.05 });
  const c2 = b.cap('C2', 50, 24, 90, 470e-6, 400, { charge: sim.busOk ? 0.92 : 0.05 });

  b.heatsink(69, 16.5, 16, 5.5, sim.igbtHeat);
  const q1 = b.to220('Q1', 64, 17, 'IGBT', p.fault === 'igbt-short' ? 1 : sim.arcActive ? 0.65 : 0.1);
  const q2 = b.to220('Q2', 74, 17, 'IGBT', p.fault === 'igbt-short' ? 1 : sim.arcActive ? 0.65 : 0.1);
  const t1 = b.inductor('T1', 89.5, 17, 90, 'toroid', 'HF T1', { size: 0.95 });

  const uPwm = b.soic8('U1', 15, 48, 'SG3525');
  b.seg7('DS1', 29, 48, 0, sim.errorCode ? 'E' : String(Math.round(p.setCurrentA / 20)), sim.errorCode ? '#ef4444' : '#f59e0b');
  const op1 = b.dip4('OP1', 42, 42, 'DRV', sim.arcActive ? { color: '#facc15', amount: 0.55 } : undefined);
  const jFan = b.header('J_FN', 51, 48, ['+', '−', 'KLX']);
  const ldFan = b.led('LD_F', 42, 54, 0, p.fault === 'fan-jam' ? 1 : sim.fanOn ? 0.9 : 0, p.fault === 'fan-jam' ? '#ef4444' : '#22c55e');

  const rShunt = b.powerRes('SH1', 69, 48, '75mV', sim.arcActive ? 0.72 : sim.isStuck ? 0.35 : 0);
  const dOut = b.bridge('D1–4', 88, 44, 0, { label: 'MUR' });
  const lOut = b.inductor('L_OUT', 88, 55, 0, 'drum', '160A', { size: 0.85 });

  b.net({
    paths: [
      ortho([jAc.p1, [10.0, jAc.p1[1]], [10.0, f1.p1[1]], f1.p1]),
      ortho([f1.p2, [kSoft.com[0], f1.p2[1]], kSoft.com]),
      ortho([kSoft.no, [kSoft.no[0], 5.6], [br.ac1[0], 5.6], br.ac1], 'vh'),
    ],
    v: sim.busOk ? 1 : 0.05,
    ac: true,
    flow: busFlow,
  });
  // Commande bobine relais soft-start K1 (basse tension depuis U1 SG3525)
  b.net({
    paths: [],
    bottom: [
      b.bottomBridge(ortho([kSoft.c1, [19.0, kSoft.c1[1]], [19.0, 38.4], [uPwm[6][0], 38.4], uPwm[6]])),
      b.bottomBridge(ortho([kSoft.c2, [17.4, kSoft.c2[1]], [17.4, 57.6], [uPwm[2][0], 57.6], uPwm[2]])),
    ],
    v: sim.busOk ? 0.5 : 0.05,
    flow: sim.busOk ? 0.2 : 0,
    w: 0.7,
  });
  b.net({
    paths: [
      ortho([jAc.p2, [10.0, jAc.p2[1]], [10.0, 27.6], [rv.p2[0], 27.6], rv.p2]),
      ortho([rv.p1, [35.0, rv.p1[1]], [35.0, 23.0], [br.ac2[0], 23.0], br.ac2]),
    ],
    v: 0.08,
    ac: true,
    flow: busFlow * 0.5,
    w: 0.8,
  });
  b.net({
    paths: [
      ortho([br.pos, [br.pos[0], 23.6], [45.0, 23.6], [45.0, 8.2], [q2[1][0], 8.2], q2[1]], 'vh'),
      ortho([[c1.p1[0], 8.2], c1.p1]),
      ortho([[q1[1][0], 8.2], q1[1]]),
    ],
    bottom: [
      b.bottomBridge(ortho([c1.p2, [53.2, c1.p2[1]], [53.2, c2.p1[1]], c2.p1])),
    ],
    v: sim.busOk ? 1 : 0.02,
    flow: busFlow,
  });
  b.net({
    paths: [
      ortho([br.neg, [br.neg[0], 27.4], [q1[2][0], 27.4], q1[2]], 'vh'),
      ortho([[c2.p2[0], 27.4], c2.p2]),
    ],
    v: 0,
    flow: busFlow * 0.7,
  });
  b.net({
    paths: [ortho([q2[2], [q2[2][0], 21.8], [t1.p1[0], 21.8], t1.p1], 'vh')],
    v: sim.arcActive ? 0.9 : 0.15,
    ac: true,
    flow: secFlow,
    w: 1.1,
  });
  b.net({
    paths: [ortho([t1.p2, [t1.p2[0], 30.8], [94.8, 30.8], [94.8, 49.0], [dOut.ac1[0], 49.0], dOut.ac1], 'vh')],
    bottom: [
      b.bottomBridge(ortho([dOut.ac2, [dOut.ac2[0], 49.0], [dOut.ac1[0], 49.0]], 'vh')),
    ],
    v: sim.arcActive ? 0.8 : 0.1,
    ac: true,
    flow: secFlow,
    w: 1.05,
  });
  b.net({
    paths: [
      ortho([dOut.pos, [dOut.pos[0], 50.8], [lOut.p1[0], 50.8], lOut.p1], 'vh'),
      ortho([lOut.p2, [lOut.p2[0], 59.0], [rShunt.p2[0], 59.0], rShunt.p2], 'vh'),
    ],
    bottom: [
      b.bottomBridge(ortho([dOut.neg, [dOut.neg[0], 60.4], [rShunt.p1[0], 60.4], rShunt.p1], 'vh')),
    ],
    v: sim.arcActive ? 0.88 : 0.08,
    flow: secFlow,
    w: 1.15,
  });
  b.net({
    paths: [
      ortho([uPwm[6], [uPwm[6][0], 38.4], [op1[2][0], 38.4], op1[2]], 'vh'),
      ortho([op1[4], [op1[4][0], 36.2], [58.8, 36.2], [58.8, 22.0], [q1[0][0], 22.0], q1[0]], 'vh'),
    ],
    bottom: [
      b.bottomBridge(ortho([op1[1], [op1[1][0], 57.6], [uPwm[2][0], 57.6]], 'vh')),
      b.bottomBridge(ortho([op1[3], [op1[3][0], 22.0], [q2[0][0], 22.0], q2[0]], 'vh')),
    ],
    v: sim.arcActive ? 0.75 : 0.12,
    flow: secFlow * 0.6,
    w: 0.75,
  });
  b.net({
    paths: [ortho([rShunt.p1, [rShunt.p1[0], 57.6], [uPwm[2][0], 57.6], uPwm[2]], 'vh')],
    v: sim.arcActive ? 0.55 : 0.04,
    flow: secFlow * 0.4,
    w: 0.7,
  });
  b.net({
    paths: [ortho([jFan[0], [47.2, jFan[0][1]], [47.2, ldFan.p1[1]], ldFan.p1])],
    bottom: [
      b.bottomBridge(ortho([ldFan.p2, [ldFan.p2[0], 57.6], [rShunt.p1[0], 57.6]], 'vh')),
      b.bottomBridge(ortho([jFan[1], [54.6, jFan[1][1]], [54.6, 57.6]])),
      b.bottomBridge(ortho([jFan[2], [56.2, jFan[2][1]], [56.2, 41.0], [uPwm[3][0], 41.0], uPwm[3]])),
    ],
    v: sim.fanOn ? 0.65 : 0.02,
    flow: sim.fanOn ? 0.25 : 0,
    w: 0.7,
  });

  b.co(7, 17, 2, `230 V~ · ${sim.mainsCurrentA} A`, ORANGE, -10, -76);
  b.co(50, 12, 5, `${sim.busVoltageV} V DC`, sim.busOk ? SKY : RED, -18, -76);
  b.co(69, 17, 6, p.fault === 'igbt-short' ? 'E01 · SHORT' : `PWM ${sim.pwmDutyPct}%`, p.fault === 'igbt-short' || sim.thermalTripped ? RED : AMBER, -4, -84);
  b.co(69, 48, 3, `SH1 ${sim.actualCurrentA} A`, sim.isStuck ? RED : PINK, 4, 82);
  b.co(88, 55, 4, sim.arcActive ? `ARC ${sim.arcVoltageV} V` : `OCV ${sim.arcVoltageV} V`, sim.arcActive ? GREEN : SKY, 20, 82);

  return sim.errorCode
    ? tr(lang, `Carte poste de soudure — Défaut / sécurité ${sim.errorCode} actif`, `لوحة جهاز اللحام — عطل ${sim.errorCode}`, `Inverter welder PCB — Fault / protection ${sim.errorCode} active`)
    : tr(lang, 'Carte poste de soudure annotée : soft-start K1, bus 325 V, pont IGBT 40 kHz, transfo HF, diodes rapides 160 A et shunt PID', 'لوحة جهاز اللحام الموضّحة: بدء ناعم K1، ناقل 325 V، عاكس IGBT، محوّل HF، دايودات 160 A وشانت PID', 'Annotated welder PCB: K1 soft-start, 325 V bus, 40 kHz IGBT bridge, HF transformer, 160 A diodes & PID shunt');
}

export const WeldingPcbView: React.FC<{ params: WeldSimParams; sim: ReturnType<typeof computeWeldSim>; lang: Lang; mode?: '3d' | 'top' | '2d' }> = ({ params, sim, lang, mode = '3d' }) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const focus = hovered ?? selected;

  const blocks: PcbBlockDef[] = [
    {
      id: 'mains', ref: 'J1 · F1 · NTC · K1', color: '#fb923c', icon: 'safety',
      title: { fr: 'Entrée 230 V~ & soft-start', ar: 'مدخل 230 V والبدء الناعم', en: '230 V~ input & soft-start' },
      part: { fr: 'Charge progressive bus DC', ar: 'شحن تدريجي للمكثّفات', en: 'Inrush limiter & bypass' },
      signal: sim.busOk ? `230 V~ · ${sim.mainsCurrentA} A` : 'OFF', state: params.fault === 'rectifier-open' ? 'fault' : sim.busOk ? 'live' : 'off',
      role: { fr: 'La NTC limite l’appel de courant à l’allumage puis le relais K1 la court-circuite.', ar: 'تحدّ NTC من تيار البدء ثم يغلقها المرحّل K1.', en: 'NTC limits startup inrush before K1 shorts it out.' },
      checkTip: { fr: 'Si le poste reste éteint ou sans 325 V, mesurer la NTC (~47 Ω) et la bobine 24 V de K1.', ar: 'عند غياب 325 V افحص NTC ومرحّل K1.', en: 'If DC bus stays 0 V, test NTC (~47 Ω) and K1 relay coil.' },
    },
    {
      id: 'bus', ref: 'BR1 · C1–C4', color: '#38bdf8', icon: 'power',
      title: { fr: 'Redresseur & bus 325 V DC', ar: 'التقويم وناقل 325 V', en: 'Rectifier & 325 V bus' },
      part: { fr: '4 condensateurs 470 µF / 400 V', ar: '4 مكثّفات 470 µF / 400 V', en: 'Bulk capacitor bank' },
      signal: `${sim.busVoltageV} V DC`, state: params.fault === 'rectifier-open' ? 'fault' : sim.busOk ? 'on' : 'off',
      role: { fr: 'Fournit l’énergie continue lissée au pont IGBT.', ar: 'يزوّد عاكس IGBT بجهد مستمر مستقر.', en: 'Supplies stiff filtered DC energy to the IGBT bridge.' },
      checkTip: { fr: 'Attention : attendre la décharge complète avant tout test ohmmètre !', ar: 'حذر: انتظر تفريغ المكثّفات قبل الفحص!', en: 'Caution: ensure bulk caps are discharged before probing!' },
    },
    {
      id: 'igbt', ref: 'Q1–Q4 (TO-247)', color: '#eab308', icon: 'power',
      title: { fr: 'Pont IGBT 40 kHz', ar: 'عاكس IGBT 40 kHz', en: '40 kHz IGBT bridge' },
      part: { fr: 'Découpage haute fréquence', ar: 'تقطيع عالي التردد', en: 'High-frequency chopper' },
      signal: params.fault === 'igbt-short' ? 'E01 · SHORT' : `Duty ${sim.pwmDutyPct}%`, state: params.fault === 'igbt-short' || sim.thermalTripped ? 'fault' : sim.arcActive ? 'on' : 'live',
      role: { fr: 'Découpe le 325 V DC en impulsions à 40 kHz pour alimenter le transformateur HF.', ar: 'يقطّع 325 V إلى نبضات 40 kHz للمحوّل.', en: 'Chops 325 V DC at 40 kHz into the HF transformer.' },
      checkTip: { fr: 'Tester en mode diode entre Collecteur et Émetteur (court-circuit = E01).', ar: 'افحص الترانزستورات بين C وE بوضع الدايود.', en: 'Diode-test Collector-Emitter for shorts on all 4 IGBTs.' },
    },
    {
      id: 'xfmr', ref: 'T1 (Ferrite)', color: '#f59e0b', icon: 'power',
      title: { fr: 'Transformateur ferrite HF', ar: 'محوّل فيرايت HF', en: 'HF ferrite transformer' },
      part: { fr: 'Abaisseur 325 V → 65 V OCV', ar: 'خافض إلى 65 V لا حمل', en: 'Step-down 5:1 transformer' },
      signal: `${sim.arcVoltageV} V`, state: sim.arcActive ? 'on' : 'live',
      role: { fr: 'Permet de sortir 160 A dans un format compact grâce à la haute fréquence.', ar: 'يوفر تيار 160 A بحجم مدمج بفضل التردد العالي.', en: 'Delivers 160 A from a compact core via 40 kHz switching.' },
      checkTip: { fr: 'Inspecter les soudures du primaire/secondaire et le vernis isolant jaune.', ar: 'افحص لحامات الملف الابتدائي والثانوي.', en: 'Inspect primary/secondary joints and yellow tape insulation.' },
    },
    {
      id: 'diodes', ref: 'D1–D4 · L_OUT', color: '#f87171', icon: 'power',
      title: { fr: 'Diodes rapides & self 160 A', ar: 'الدايودات السريعة والملف', en: 'Fast diodes & output choke' },
      part: { fr: 'Sortie Dinse (+) / (−)', ar: 'مخارج Dinse للحام', en: 'DC arc output stage' },
      signal: params.fault === 'sec-diode-short' ? 'E04 · SHORT' : `${sim.actualCurrentA} A`, state: params.fault === 'sec-diode-short' ? 'fault' : sim.arcActive ? 'on' : 'off',
      role: { fr: 'Redresse et lisse le fort courant continu vers la baguette.', ar: 'تقوّم وتنعّم التيار المستمر نحو سلك اللحام.', en: 'Rectifies and smooths heavy DC arc current.' },
      checkTip: { fr: 'Si tension à vide = 0 V, tester les diodes secondaires (court-circuit = E04).', ar: 'عند انعدام جهد اللا حمل افحص دايودات الخرج.', en: 'On zero OCV, check secondary diodes for C-A shorts.' },
    },
    {
      id: 'shunt', ref: 'SH1 (75 mV)', color: '#f0abfc', icon: 'logic',
      title: { fr: 'Shunt & protection Anti-Stick', ar: 'الشانت وحماية الالتصاق', en: 'Shunt & Anti-Stick' },
      part: { fr: 'Boucle courant CC', ar: 'حلقة تنظيم التيار', en: 'Current feedback loop' },
      signal: `${sim.actualCurrentA} A`, state: sim.isStuck ? 'fault' : 'live',
      role: { fr: 'Mesure en permanence l’intensité d’arc et bride le courant à 12 A si la baguette colle.', ar: 'يقيس التيار ويخفضه لـ 12 A عند التصاق السلك.', en: 'Measures live amps and cuts to 12 A when electrode sticks.' },
      checkTip: { fr: 'Vérifier les pistes fines Kelvin allant vers U1.', ar: 'تأكد من سلامة مسارات القياس الدقيقة نحو U1.', en: 'Inspect fine Kelvin sense traces returning to U1.' },
    },
    {
      id: 'pwm', ref: 'U1 (SG3525) · DS1', color: '#818cf8', icon: 'logic',
      title: { fr: 'Contrôleur PWM & affichage', ar: 'متحكّم PWM والشاشة', en: 'PWM controller & display' },
      part: { fr: 'Consigne 20–160 A', ar: 'ضبط التيار 20–160 A', en: '20–160 A regulation' },
      signal: sim.errorCode ? `ERR ${sim.errorCode}` : '40 kHz', state: sim.errorCode ? 'fault' : 'live',
      role: { fr: 'Ajuste la largeur d’impulsion IGBT selon le potentiomètre et le shunt.', ar: 'يضبط عرض نبضات IGBT حسب المقبض والشانت.', en: 'Modulates IGBT pulse width from knob setting & shunt.' },
      checkTip: { fr: 'Contrôler le signal carré 40 kHz sur les sorties A/B de U1.', ar: 'افحص موجة 40 kHz على مخارج U1.', en: 'Scope 40 kHz complementary outputs at U1 pins.' },
    },
    {
      id: 'fan', ref: 'J_FN · KLIXON', color: '#22c55e', icon: 'safety',
      title: { fr: 'Ventilation & sonde Klixon', ar: 'التبريد وحسّاس الحرارة', en: 'Fan & thermal Klixon' },
      part: { fr: 'Radiateur aluminium IGBT', ar: 'مبدّد حرارة IGBT', en: 'IGBT heatsink cooling' },
      signal: `${Math.round(params.heatsinkTempC)} °C`, state: params.fault === 'fan-jam' || sim.thermalTripped ? 'fault' : sim.fanOn ? 'on' : 'off',
      role: { fr: 'Maintient les IGBT sous 85 °C en usage continu.', ar: 'تحافظ على حرارة IGBT دون 85 °C.', en: 'Keeps IGBT junction temperature safely under 85 °C.' },
      checkTip: { fr: 'En code OC, laisser refroidir et dépoussiérer les ailettes.', ar: 'عند رمز OC اتركه يبرد ونظّف المبدّد.', en: 'On OC trip, allow cool-down and blow dust from fins.' },
    },
  ];

  return (
    <div className="space-y-3">
      {mode === '2d' ? (
        <AppliancePcb2D spec={buildWeldPcb2DSpec(params, sim)} lang={lang} focusZone={focus} onSelectZone={setSelected} onHoverZone={setHovered} />
      ) : mode === 'top' ? (
        <PcbTopView>
          <PcbFrame lang={lang} build={(b) => buildWeldingPcb(b, params, sim, lang, focus)} umax="325 V" tag="WELD·160A rev C · IGBT" />
        </PcbTopView>
      ) : (
        <PcbFrame lang={lang} build={(b) => buildWeldingPcb(b, params, sim, lang, focus)} umax="325 V" tag="WELD·160A rev C · IGBT" />
      )}
      <PcbBlockLegend lang={lang} blocks={blocks} activeId={selected} onSelect={setSelected} onHover={setHovered} />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// 6) Onduleur pour PC (UPS 1000 VA) PCB (M-07)
// ─────────────────────────────────────────────────────────────────────────────
function buildUpsPcb(b: Pcb, p: UpsSimParams, sim: ReturnType<typeof computeUpsSim>, lang: Lang, focus: string | null): string {
  const lineFlow = sim.mainsPresent && p.running ? 0.65 : 0.03;
  const invFlow = sim.onBattery ? clamp(p.loadWatts / 550, 0.25, 1) : 0.02;

  b.zone(2, 2.5, 29, 29.5, 'ENTRÉE / MOV / EMI', '#fb923c', zOpt(focus, 'mains', 'IEC · F1 · MOV'));
  b.zone(32.5, 2.5, 31, 29.5, 'RELAIS AVR 4 ms', '#eab308', zOpt(focus, 'avr', 'BOOST / TRIM / TR.'));
  b.zone(65, 2.5, 32.8, 29.5, 'SORTIE PC / ÉCRAN', '#22c55e', zOpt(focus, 'output', '230V~ · 600 W'));
  b.zone(2, 34, 29, 27.5, 'CHARGEUR 13.8V', '#38bdf8', zOpt(focus, 'charger', 'CC/CV · 1.2 A', 'bottom'));
  b.zone(32.5, 34, 29, 27.5, 'MCU / BUZZER / USB', '#818cf8', zOpt(focus, 'mcu', '5V · 50 Hz SYNC', 'bottom'));
  b.zone(63, 34, 34.8, 27.5, 'PUSH-PULL MOSFET', '#f87171', zOpt(focus, 'inverter', '12V → TRANSFO EI', 'bottom'));
  b.isolationSlot(2, 33, 97.5, 33, 'ISO 230V~ / 12V BAT', '#fbbf24');

  const jIn = b.terminal('J_IN', 7, 17, 90, 'IEC IN', ['L', 'N'], 'ac');
  const f1 = b.fuse('F1', 16, 11, 0);
  const rv = b.mov('RV1', 16, 24, 90, { label: '275V', color: p.fault === 'mains-surge' ? '#ef4444' : '#0284c7' });
  const lEmi = b.inductor('L1', 25, 11, 0, 'toroid', 'EMI', { size: 0.72 });

  const kBoost = b.relay('K_B', 40, 12, sim.avrBoost);
  const kTrim = b.relay('K_T', 40, 24, sim.avrTrim);
  const kTr = b.relay('K_SW', 55, 17, sim.onBattery);

  const jOut = b.terminal('J_OUT', 90, 17, 270, 'OUT', ['L', 'N'], 'ac');
  const ldOut = b.led('LD_O', 77, 12, 0, sim.outputAlive ? 0.95 : 0, sim.onBattery ? '#fbbf24' : '#22c55e');

  const cChg = b.cap('C_CH', 10, 48, 90, 470e-6, 25, { charge: sim.chargerOn ? 0.9 : 0.4 });
  const uChg = b.soic8('U_CH', 21, 48, 'LM317');
  const uMcu = b.soic8('U1', 42, 46, 'MCU');
  b.crystal('Y1', 42, 55, 0, '16MHz');
  b.buzzer('BZ1', 54, 48, 0, sim.errorCode || sim.onBattery ? 0.85 : 0);

  const fDc = b.fuse('F_DC', 70, 40, 0, { glow: sim.onBattery ? 0.35 : 0 });
  b.heatsink(81, 49, 17, 5, sim.onBattery ? 0.65 : p.fault === 'mosfet-short' ? 0.98 : 0.1);
  const m1 = b.to220('Q1', 76, 49, 'IRF3205', p.fault === 'mosfet-short' ? 1 : sim.onBattery ? 0.65 : 0);
  const m2 = b.to220('Q2', 88, 49, 'IRF3205', p.fault === 'mosfet-short' ? 1 : sim.onBattery ? 0.65 : 0);

  b.net({
    paths: [
      ortho([jIn.p1, [10.0, jIn.p1[1]], [10.0, f1.p1[1]], f1.p1]),
      ortho([f1.p2, [f1.p2[0], lEmi.p1[1]], lEmi.p1]),
      ortho([f1.p2, [f1.p2[0], 17.8], [rv.p1[0], 17.8], rv.p1]),
      ortho([lEmi.p2, [kBoost.com[0], lEmi.p2[1]], kBoost.com]),
      ortho([lEmi.p2, [33.5, lEmi.p2[1]], [33.5, kTrim.com[1]], kTrim.com]),
    ],
    v: sim.mainsPresent ? 1 : 0.03,
    ac: true,
    flow: lineFlow,
  });
  b.net({
    paths: [
      ortho([jIn.p2, [10.0, jIn.p2[1]], [10.0, 27.6], [rv.p2[0], 27.6], rv.p2]),
    ],
    bottom: [
      b.bottomBridge(ortho([rv.p2, [93.6, 27.6], [93.6, jOut.p2[1]], jOut.p2])),
    ],
    v: 0.08,
    ac: true,
    flow: lineFlow * 0.5,
    w: 0.8,
  });
  b.net({
    paths: [
      ortho([kBoost.no, [kBoost.no[0], 5.6], [49.0, 5.6], [49.0, kTr.com[1]], kTr.com], 'vh'),
      ortho([kTrim.no, [kTrim.no[0], 30.2], [51.0, 30.2], [51.0, kTr.nc[1]], kTr.nc], 'vh'),
    ],
    v: sim.mainsPresent ? 1 : 0.03,
    ac: true,
    flow: lineFlow,
  });
  // Commandes bobines relais AVR (K_B / K_T) en basse tension depuis U1
  b.net({
    paths: [],
    bottom: [
      b.bottomBridge(ortho([kBoost.c1, [31.5, kBoost.c1[1]], [31.5, 42.0], [uMcu[7][0], 42.0], uMcu[7]])),
      b.bottomBridge(ortho([kBoost.c2, [30.2, kBoost.c2[1]], [30.2, 58.5], [cChg.p2[0], 58.5]])),
      b.bottomBridge(ortho([kTrim.c1, [31.5, kTrim.c1[1]], [31.5, 42.0]])),
      b.bottomBridge(ortho([kTrim.c2, [30.2, kTrim.c2[1]]])),
    ],
    v: sim.avrBoost || sim.avrTrim ? 0.55 : 0.04,
    flow: sim.avrBoost || sim.avrTrim ? 0.25 : 0,
    w: 0.72,
  });
  b.net({
    paths: [
      ortho([kTr.no, [kTr.no[0], 19.6], [jOut.p1[0], 19.6], jOut.p1], 'vh'),
      ortho([[ldOut.p1[0], 19.6], ldOut.p1]),
    ],
    bottom: [
      b.bottomBridge(ortho([ldOut.p2, [ldOut.p2[0], 27.6], [93.6, 27.6]], 'vh')),
    ],
    v: sim.outputAlive ? 1 : 0.02,
    ac: true,
    flow: sim.outputAlive ? clamp(p.loadWatts / 600, 0.2, 1) : 0,
    w: 1.1,
  });
  b.net({
    paths: [
      ortho([uChg[5], [uChg[5][0], 42.2], [cChg.p1[0], 42.2], cChg.p1], 'vh'),
      ortho([cChg.p2, [cChg.p2[0], 58.5], [61.5, 58.5], [61.5, fDc.p1[1]], fDc.p1], 'vh'),
    ],
    v: sim.chargerOn ? 0.72 : 0.15,
    flow: sim.chargerOn ? 0.3 : 0.05,
    w: 0.9,
  });
  b.net({
    paths: [
      ortho([fDc.p2, [m1[1][0], fDc.p2[1]], m1[1]]),
      ortho([[m1[1][0], fDc.p2[1]], [m2[1][0], fDc.p2[1]], m2[1]]),
    ],
    bottom: [
      b.bottomBridge(ortho([m1[2], [m1[2][0], 59.8], [cChg.p2[0], 59.8], cChg.p2], 'vh')),
      b.bottomBridge(ortho([m2[2], [m2[2][0], 59.8], [m1[2][0], 59.8]], 'vh')),
    ],
    v: sim.onBattery ? 0.95 : 0.2,
    flow: invFlow,
    w: 1.15,
  });
  b.net({
    paths: [
      ortho([m1[0], [m1[0][0], 57.6], [uMcu[5][0], 57.6], uMcu[5]], 'vh'),
      ortho([m2[0], [m2[0][0], 57.6], [m1[0][0], 57.6]], 'vh'),
    ],
    v: sim.onBattery ? 0.8 : 0.05,
    flow: invFlow * 0.6,
    w: 0.75,
  });
  b.net({
    paths: [ortho([uMcu[8], [uMcu[8][0], 35.0], [48.0, 35.0], [48.0, kTr.c1[1]], kTr.c1], 'vh')],
    bottom: [
      b.bottomBridge(ortho([kTr.c2, [46.5, kTr.c2[1]], [46.5, 58.5], [cChg.p2[0], 58.5]])),
    ],
    v: sim.onBattery ? 0.85 : 0.05,
    flow: sim.onBattery ? 0.45 : 0.05,
    w: 0.72,
  });

  b.co(7, 17, 2, `${p.mainsVoltIn} V~`, p.fault === 'mains-surge' ? RED : sim.mainsPresent ? GREEN : ORANGE, -12, -76);
  b.co(55, 17, 6, sim.onBattery ? 'BAT 4 ms' : sim.avrBoost ? 'BOOST' : sim.avrTrim ? 'TRIM' : 'DIRECT', p.fault === 'relay-weld' ? RED : AMBER, -4, -78);
  b.co(21, 48, 3, `${sim.batteryVoltV} V`, p.fault === 'charger-fail' || p.fault === 'battery-dead' ? RED : SKY, -12, 82);
  b.co(81, 49, 6, p.fault === 'mosfet-short' ? 'U02 · SHORT' : sim.onBattery ? '50 Hz ON' : 'VEILLE', p.fault === 'mosfet-short' ? RED : sim.onBattery ? AMBER : SKY, 10, 82);
  b.co(90, 17, 2, sim.outputAlive ? `${sim.vOut} V~` : '0 V', sim.isOverload ? RED : GREEN, 28, -76);

  return sim.errorCode
    ? tr(lang, `Carte onduleur PC — Défaut ${sim.errorCode} signalé par buzzer BZ1`, `لوحة UPS — عطل ${sim.errorCode}`, `PC UPS PCB — Fault ${sim.errorCode} flagged on buzzer`)
    : tr(lang, 'Carte UPS annotée : MOV entrée, relais AVR Boost/Trim, transfert 4 ms, chargeur 13,8 V et push-pull MOSFET', 'لوحة UPS الموضّحة: حماية MOV، مرحّلات AVR، تحويل 4 ms، شاحن 13.8 V وعاكس MOSFET', 'Annotated UPS PCB: MOV input, AVR Boost/Trim relays, 4 ms transfer, 13.8 V charger & MOSFET push-pull');
}

export const UpsPcbView: React.FC<{ params: UpsSimParams; sim: ReturnType<typeof computeUpsSim>; lang: Lang; mode?: '3d' | 'top' | '2d' }> = ({ params, sim, lang, mode = '3d' }) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const focus = hovered ?? selected;

  const blocks: PcbBlockDef[] = [
    {
      id: 'mains', ref: 'J_IN · F1 · RV1', color: '#fb923c', icon: 'safety',
      title: { fr: 'Entrée IEC & MOV parafoudre', ar: 'مدخل IEC وحماية MOV', en: 'IEC input & MOV clamp' },
      part: { fr: 'Protection surtension 275 V', ar: 'حماية ارتفاع الجهد', en: '275 V surge protection' },
      signal: sim.mainsPresent ? `${params.mainsVoltIn} V~` : '0 V', state: params.fault === 'mains-surge' ? 'fault' : sim.mainsPresent ? 'live' : 'off',
      role: { fr: 'Écrête les pics réseau grâce à la varistance RV1 et filtre les parasites.', ar: 'تمتص ارتفاعات الجهد المفاجئة وتصفّي التشويش.', en: 'Clamps mains transients with MOV RV1 and filters EMI.' },
      checkTip: { fr: 'Inspecter RV1 (souvent fendue après foudre) et tester le disjoncteur F1.', ar: 'افحص RV1 وقاطع الحماية F1 بعد الصواعق.', en: 'Inspect RV1 for cracks after surges and check F1.' },
    },
    {
      id: 'avr', ref: 'K_B · K_T · K_SW', color: '#eab308', icon: 'power',
      title: { fr: 'Relais AVR & transfert 4 ms', ar: 'مرحّلات AVR والتحويل', en: 'AVR & 4 ms relays' },
      part: { fr: 'Sélection Boost / Trim / Batterie', ar: 'اختيار الرفع / الخفض / البطارية', en: 'Boost / Trim / Battery switch' },
      signal: sim.onBattery ? 'BAT (4 ms)' : sim.avrBoost ? 'BOOST +18%' : sim.avrTrim ? 'TRIM −13%' : 'DIRECT', state: params.fault === 'relay-weld' ? 'fault' : 'live',
      role: { fr: 'Commute les enroulements du transformateur EI pour maintenir ~230 V~.', ar: 'تبدّل أطراف المحوّل للحفاظ على جهد مستقر ~230 V.', en: 'Switches EI transformer taps to keep output near 230 V~.' },
      checkTip: { fr: 'En cas de coupure lors d’un transfert, contrôler les contacts charbonnés.', ar: 'عند انطفاء الحاسوب أثناء التحويل افحص تماسات المرحّلات.', en: 'Check for welded/pitted relay contacts if PC resets on transfer.' },
    },
    {
      id: 'charger', ref: 'U_CH · C_CH', color: '#38bdf8', icon: 'power',
      title: { fr: 'Chargeur CC/CV 13,8 V', ar: 'شاحن البطارية 13.8 V', en: '13.8 V CC/CV charger' },
      part: { fr: 'Entretien batterie AGM 9 Ah', ar: 'شحن عائم لبطارية 9 Ah', en: 'SLA float maintainer' },
      signal: `${sim.batteryVoltV} V`, state: params.fault === 'charger-fail' || params.fault === 'battery-dead' ? 'fault' : sim.chargerOn ? 'on' : 'off',
      role: { fr: 'Recharge automatiquement la batterie quand le secteur est présent.', ar: 'يشحن البطارية تلقائياً عند وجود الكهرباء.', en: 'Recharges and floats the battery while on mains.' },
      checkTip: { fr: 'Mesurer 13,5–13,9 V DC aux cosses batterie sur secteur (sans charge).', ar: 'قِس 13.5–13.9 V على أقطاب البطارية أثناء وجود الشبكة.', en: 'Measure 13.5–13.9 V DC across battery terminals on mains.' },
    },
    {
      id: 'inverter', ref: 'F_DC · Q1 · Q2', color: '#f87171', icon: 'power',
      title: { fr: 'Onduleur Push-Pull MOSFET', ar: 'عاكس MOSFET', en: 'MOSFET push-pull inverter' },
      part: { fr: 'Conversion 12 V → 230 V~ 50 Hz', ar: 'تحويل 12 V إلى 230 V', en: '12 V → 230 V~ 50 Hz' },
      signal: params.fault === 'mosfet-short' ? 'U02 · SHORT' : sim.onBattery ? '50 Hz ON' : 'VEILLE', state: params.fault === 'mosfet-short' ? 'fault' : sim.onBattery ? 'on' : 'off',
      role: { fr: 'Génère une sinusoïde modifiée 50 Hz dans le transformateur élévateur.', ar: 'يولّد موجة جيبية معدّلة 50 Hz عبر المحوّل الرافع.', en: 'Drives 50 Hz modified sine pulses into the EI transformer.' },
      checkTip: { fr: 'En panne U02, tester F_DC (40 A) et chaque MOSFET Drain–Source.', ar: 'في عطل U02 افحص منصهر 40 A وكل ترانزستور MOSFET.', en: 'On U02, inspect 40 A DC fuse and Drain–Source shorts.' },
    },
    {
      id: 'output', ref: 'J_OUT · LD_O', color: '#22c55e', icon: 'power',
      title: { fr: 'Sorties PC protégées', ar: 'مخارج الحاسوب المحمية', en: 'Protected PC outlets' },
      part: { fr: '6 prises IEC (max 600 W)', ar: '6 مخارج (أقصى 600 W)', en: '6 IEC outlets (600 W max)' },
      signal: sim.outputAlive ? `${sim.vOut} V~ · ${params.loadWatts} W` : '0 V', state: sim.isOverload ? 'fault' : sim.outputAlive ? 'on' : 'off',
      role: { fr: 'Alimente le PC sans interruption pendant les coupures ou baisses.', ar: 'تغذّي الحاسوب دون انقطاع أثناء تقلبات الشبكة.', en: 'Feeds PC, monitor, and router cleanly through outages.' },
      checkTip: { fr: 'Ne jamais dépasser 600 W (ne pas brancher imprimante laser).', ar: 'لا تتجاوز 600 W (تجنّب توصيل طابعة ليزر).', en: 'Keep load under 600 W; avoid laser printers on battery.' },
    },
    {
      id: 'mcu', ref: 'U1 · Y1 · BZ1', color: '#818cf8', icon: 'logic',
      title: { fr: 'MCU, synchro & buzzer', ar: 'المتحكّم والجرس وUSB', en: 'MCU, buzzer & USB' },
      part: { fr: 'Surveillance 50 Hz & alarmes', ar: 'مراقبة التردد والإنذارات', en: 'Phase lock & alarms' },
      signal: sim.errorCode ? `ERR ${sim.errorCode}` : `${sim.loadPct}% LOAD`, state: sim.errorCode ? 'fault' : 'live',
      role: { fr: 'Synchronise la phase de l’onduleur avec le secteur avant chaque transfert.', ar: 'يزامن الطور مع الشبكة ويطلق الإنذار عند الخطر.', en: 'Phase-locks inverter to mains and triggers fault alarms.' },
      checkTip: { fr: 'Vérifier le 5 V régulé et la fréquence d’horloge 16 MHz sur Y1.', ar: 'تأكّد من استقرار 5 V وتردد 16 MHz.', en: 'Verify steady 5 V rail and 16 MHz crystal clock.' },
    },
  ];

  return (
    <div className="space-y-3">
      {mode === '2d' ? (
        <AppliancePcb2D spec={buildUpsPcb2DSpec(params, sim)} lang={lang} focusZone={focus} onSelectZone={setSelected} onHoverZone={setHovered} />
      ) : mode === 'top' ? (
        <PcbTopView>
          <PcbFrame lang={lang} build={(b) => buildUpsPcb(b, params, sim, lang, focus)} umax="275 V" tag="UPS·1000VA rev D · AVR" />
        </PcbTopView>
      ) : (
        <PcbFrame lang={lang} build={(b) => buildUpsPcb(b, params, sim, lang, focus)} umax="275 V" tag="UPS·1000VA rev D · AVR" />
      )}
      <PcbBlockLegend lang={lang} blocks={blocks} activeId={selected} onSelect={setSelected} onHover={setHovered} />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// 7) Plaque à induction PCB (M-08)
// ─────────────────────────────────────────────────────────────────────────────
function buildIndPcb(b: Pcb, p: IndSimParams, sim: ReturnType<typeof computeIndSim>, lang: Lang, focus: string | null): string {
  const flow = sim.heating ? clamp(sim.mainsCurrentA / 10, 0.2, 1) : 0.04;
  b.zone(2, 2.5, 30, 29, '230V~ / F1 12A', '#fb923c', zOpt(focus, 'mains', 'L/N · RV1 · EMI'));
  b.zone(33.5, 2.5, 31, 29, 'PONT & MKP', '#38bdf8', zOpt(focus, 'rectifier', 'BR1 · 310V'));
  b.zone(66, 2.5, 31.8, 29, 'BOBINE L1 / PAN', '#f59e0b', zOpt(focus, 'pan', '20–35 kHz'));
  b.zone(2, 33.5, 33, 28, 'IGBT Q1 (ZVS)', '#f87171', zOpt(focus, 'igbt', 'TO-247 · 1200V', 'bottom'));
  b.zone(36.5, 33.5, 26, 28, 'VENTILATEUR 18V', '#22c55e', zOpt(focus, 'fan', 'J_FN · Q_FAN', 'bottom'));
  b.zone(64, 33.5, 33.8, 28, 'MCU / NTC', '#818cf8', zOpt(focus, 'mcu', 'PWM 25 kHz', 'bottom'));
  b.isolationSlot(62.8, 33.5, 62.8, 61.5, 'ISO', '#fbbf24');

  const jIn = b.terminal('J1', 7, 17, 90, '230V~', ['L', 'N'], 'ac');
  const f1 = b.fuse('F1', 17, 11, 0, { glow: p.fault === 'igbt-short' ? 0.95 : 0.15 });
  const rv = b.mov('RV1', 17, 23, 90, { label: '275V', color: '#0284c7' });
  const lEmi = b.inductor('L_EMI', 26, 11, 0, 'toroid', 'EMI', { size: 0.7 });
  const br = b.bridge('BR1', 42, 16, 0, { label: 'GBJ2510' });
  const cMk = b.cap('C_MKP', 56, 16, 90, 5e-6, 400, { x2: true, charge: p.fault === 'mkp-open' ? 0.1 : 0.88 });
  const jCoil = b.terminal('L1', 82, 16, 270, 'COIL', ['A', 'B'], 'ac');
  b.heatsink(18, 47, 18, 5, sim.heating ? 0.72 : p.fault === 'igbt-short' ? 1 : 0.12);
  const q1 = b.to220('Q1', 18, 47, 'IGBT 1200V', p.fault === 'igbt-short' ? 1 : sim.heating ? 0.75 : 0);
  const jFan = b.header('J_FN', 49, 47, ['18V', 'GND']);
  const uMcu = b.soic8('U1', 78, 45, 'MCU');
  b.crystal('Y1', 78, 54, 0, '16MHz');
  const jNtc = b.header('J_NTC', 92, 47, ['T', 'G']);

  // 1) Entrée secteur Phase L : J1 → F1 → L_EMI → BR1 (~1) + RV1
  b.net({
    paths: [
      ortho([jIn.p1, [10.0, jIn.p1[1]], [10.0, f1.p1[1]], f1.p1]),
      ortho([f1.p2, [f1.p2[0], lEmi.p1[1]], lEmi.p1]),
      ortho([f1.p2, [f1.p2[0], 17.8], [rv.p1[0], 17.8], rv.p1]),
      ortho([lEmi.p2, [br.ac1[0], lEmi.p2[1]], br.ac1], 'hv'),
    ],
    v: 1,
    ac: true,
    flow,
  });
  // 2) Neutre N : J1 → RV1 → BR1 (~2) via face cuivre inférieure (zéro croisement)
  b.net({
    paths: [
      ortho([jIn.p2, [10.0, jIn.p2[1]], [10.0, 27.6], [rv.p2[0], 27.6], rv.p2]),
    ],
    bottom: [
      b.bottomBridge(ortho([rv.p2, [43.4, 27.6], br.ac2])),
    ],
    v: 0.1,
    ac: true,
    flow: flow * 0.5,
    w: 0.85,
  });
  // 3) Bus 310 V pulsé : BR1+ → condensateur MKP (p1) → bobine L1 (A)
  b.net({
    paths: [
      ortho([br.pos, [br.pos[0], 25.0], [50.0, 25.0], [50.0, cMk.p1[1]], cMk.p1], 'vh'),
      ortho([cMk.p1, [72.0, cMk.p1[1]], [72.0, jCoil.p1[1]], jCoil.p1]),
    ],
    v: 0.95,
    flow,
    w: 1.15,
  });
  // 4) Nœud résonant LC : L1 (B) → C_MKP (p2) → Collecteur IGBT Q1.C
  b.net({
    paths: [
      ortho([jCoil.p2, [72.0, jCoil.p2[1]], [72.0, cMk.p2[1]], cMk.p2]),
    ],
    bottom: [
      b.bottomBridge(ortho([cMk.p2, [56.0, 30.2], [18.0, 30.2], [18.0, q1[1][1]], q1[1]], 'vh')),
    ],
    v: 0.95,
    ac: true,
    flow,
    w: 1.15,
  });
  // 5) Retour puissance : Émetteur IGBT Q1.E → BR1−
  b.net({
    paths: [
      ortho([q1[2], [q1[2][0], 54.0], [31.5, 54.0], [31.5, 29.8], [br.neg[0], 29.8], br.neg], 'vh'),
    ],
    v: 0.08,
    flow: flow * 0.8,
    w: 1.1,
  });
  b.net({
    paths: [ortho([uMcu[5], [uMcu[5][0], 37.0], [28.0, 37.0], [28.0, 56.2], [q1[0][0], 56.2], q1[0]], 'vh')],
    v: sim.heating ? 0.8 : 0.05,
    flow: sim.heating ? 0.4 : 0.05,
    w: 0.7,
  });
  b.net({
    paths: [
      ortho([uMcu[1], [uMcu[1][0], 51.0], [56.0, 51.0], [56.0, jFan[0][1]], jFan[0]], 'vh'),
      ortho([uMcu[8], [uMcu[8][0], 39.2], [92.0, 39.2], [92.0, jNtc[0][1]], jNtc[0]], 'vh'),
    ],
    bottom: [
      b.bottomBridge(ortho([jFan[1], [56.0, jFan[1][1]], [56.0, 59.0], [92.0, 59.0], [92.0, jNtc[1][1]], jNtc[1]])),
    ],
    v: 0.45,
    flow: 0.25,
    w: 0.65,
  });

  b.co(17, 11, 2, p.fault === 'igbt-short' ? 'F1 HS' : '230V~', p.fault === 'igbt-short' ? RED : GREEN, -12, -76);
  b.co(18, 47, 6, sim.heating ? `${sim.freqKhz} kHz` : 'IGBT', p.fault === 'igbt-short' ? RED : ORANGE, -16, 82);
  b.co(82, 16, 2, sim.heating ? `${sim.rawPowerW} W` : 'OFF', sim.hasPan ? AMBER : ORANGE, 22, -76);
  return tr(lang, 'Carte puissance induction : pont GBJ2510, condensateur MKP, IGBT quasi-résonant et sonde NTC vitre', 'لوحة موقد الحث: جسر التقويم، مكثّف MKP وIGBT', 'Induction power PCB: GBJ2510 bridge, MKP film cap, resonant IGBT & glass NTC');
}

export const InductionPcbView: React.FC<{ params: IndSimParams; sim: ReturnType<typeof computeIndSim>; lang: Lang; mode?: '3d' | 'top' | '2d' }> = ({ params, sim, lang, mode = '3d' }) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const focus = hovered ?? selected;

  const blocks: PcbBlockDef[] = [
    { id: 'mains', ref: 'F1 · RV1', color: '#fb923c', icon: 'safety', title: { fr: 'Entrée 230 V~ & fusible', ar: 'دخل 230 V والمصهر', en: 'Mains & fuse' }, part: { fr: 'Protection 12 A', ar: 'حماية 12 A', en: '12 A protection' }, signal: `${sim.mainsCurrentA.toFixed(1)} A`, state: params.fault === 'igbt-short' ? 'fault' : 'live', role: { fr: 'Isole instantanément la plaque si l’IGBT claque.', ar: 'تفصل التيار فوراً عند قصر IGBT.', en: 'Protects mains if IGBT shorts.' }, checkTip: { fr: 'Ne jamais remplacer le fusible sans tester Q1 et BR1.', ar: 'افحص Q1 وBR1 قبل تبديل المصهر.', en: 'Test Q1 and BR1 before replacing F1.' } },
    { id: 'rectifier', ref: 'BR1 · C_MKP', color: '#38bdf8', icon: 'power', title: { fr: 'Pont & filtre MKP', ar: 'التقويم ومكثّف MKP', en: 'Bridge & MKP cap' }, part: { fr: 'Bus continu pulsé 310 V', ar: 'جهد ~310 V', en: 'Pulsed 310 V bus' }, signal: params.fault === 'mkp-open' ? 'E3 · MKP' : '310 V', state: params.fault === 'mkp-open' ? 'fault' : 'live', role: { fr: 'Redresse le secteur pour la résonance LC.', ar: 'يقوّم الجهد لدارة الرنين.', en: 'Feeds pulsed DC to the LC tank.' }, checkTip: { fr: 'Mesurer la capacité des condensateurs verts 0,33 µF.', ar: 'قِس سعة مكثّف الرنين الأخضر.', en: 'Measure the green 0.33 µF resonant film cap.' } },
    { id: 'igbt', ref: 'Q1 (1200 V)', color: '#f87171', icon: 'power', title: { fr: 'IGBT quasi-résonant', ar: 'ترانزستور IGBT', en: 'Resonant IGBT' }, part: { fr: 'Commutation 20–35 kHz', ar: 'تقطيع 20–35 kHz', en: '20–35 kHz ZVS switch' }, signal: sim.heating ? `${sim.freqKhz} kHz` : 'OFF', state: params.fault === 'igbt-short' ? 'fault' : sim.heating ? 'on' : 'off', role: { fr: 'Découpe le courant dans la bobine spirale.', ar: 'يقطّع التيار داخل الملف الحلزوني.', en: 'Switches coil current cleanly.' }, checkTip: { fr: 'Contrôler court-circuit Collecteur–Émetteur.', ar: 'افحص قصر المجمع والباعث.', en: 'Test C-E continuity out of circuit.' } },
    { id: 'pan', ref: 'L1 ↔ ACIER', color: '#f59e0b', icon: 'power', title: { fr: 'Bobine & casserole', ar: 'الملف والإناء', en: 'Coil & pan load' }, part: { fr: 'Couplage magnétique', ar: 'اقتران مغناطيسي', en: 'Magnetic coupling' }, signal: sim.heating ? `${sim.rawPowerW} W` : sim.hasPan ? 'PRÊTE' : 'E0', state: !sim.hasPan ? 'off' : sim.heating ? 'on' : 'off', role: { fr: 'Transfère l’énergie directement dans le métal.', ar: 'ينقل الحرارة مباشرة لقاع الإناء.', en: 'Transfers power directly into the steel base.' }, checkTip: { fr: 'Vérifier avec un aimant la compatibilité du fond.', ar: 'اختبر الإناء بمغناطيس.', en: 'Verify pan base with a magnet.' } },
    { id: 'fan', ref: 'J_FN · 18 V', color: '#22c55e', icon: 'safety', title: { fr: 'Ventilateur IGBT', ar: 'مروحة التبريد', en: 'Cooling fan' }, part: { fr: '18 V DC / 0,22 A', ar: '18 V DC', en: '18 V DC fan' }, signal: params.fault === 'fan-jam' ? 'E6' : sim.fanOn ? 'ON' : 'OFF', state: params.fault === 'fan-jam' ? 'fault' : sim.fanOn ? 'on' : 'off', role: { fr: 'Évacue la chaleur du radiateur IGBT.', ar: 'تبرّد مبدّد حرارة IGBT.', en: 'Cools IGBT heatsink fins.' }, checkTip: { fr: 'Nettoyer les grilles d’aspiration sous la plaque.', ar: 'نظّف فتحات الهواء السفلية.', en: 'Clean intake vents beneath the glass.' } },
    { id: 'mcu', ref: 'U1 · NTC', color: '#818cf8', icon: 'logic', title: { fr: 'MCU & sonde vitre', ar: 'المعالج وحسّاس الزجاج', en: 'MCU & glass NTC' }, part: { fr: 'Régulation & détection', ar: 'تنظيم وكشف الأواني', en: 'Control & sensing' }, signal: sim.errorCode ?? `${Math.round(params.glassTempC)} °C`, state: sim.errorCode ? 'fault' : 'live', role: { fr: 'Pilote la fréquence et bloque la chauffe à sec.', ar: 'يتحكّم بالتردد ويحمي من الجفاف.', en: 'Sets frequency and prevents dry boil.' }, checkTip: { fr: 'NTC 100 kΩ @ 25 °C sous la vitre.', ar: 'NTC 100 kΩ عند 25°C.', en: 'Expect ~100 kΩ at 25 °C on the NTC.' } },
  ];

  return (
    <div className="space-y-3">
      {mode === '2d' ? (
        <AppliancePcb2D spec={buildIndPcb2DSpec(params, sim)} lang={lang} focusZone={focus} onSelectZone={setSelected} onHoverZone={setHovered} />
      ) : mode === 'top' ? (
        <PcbTopView>
          <PcbFrame lang={lang} build={(b) => buildIndPcb(b, params, sim, lang, focus)} umax="310 V" tag="IND·2100W rev B · IGBT" />
        </PcbTopView>
      ) : (
        <PcbFrame lang={lang} build={(b) => buildIndPcb(b, params, sim, lang, focus)} umax="310 V" tag="IND·2100W rev B · IGBT" />
      )}
      <PcbBlockLegend lang={lang} blocks={blocks} activeId={selected} onSelect={setSelected} onHover={setHovered} />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// 8) Chargeur & BMS Li-Ion 4S PCB (M-09)
// ─────────────────────────────────────────────────────────────────────────────
function buildBmsPcb(b: Pcb, p: BmsSimParams, sim: ReturnType<typeof computeBmsSim>, lang: Lang, focus: string | null): string {
  const flow = sim.currentA !== 0 ? clamp(Math.abs(sim.currentA) / 6.5, 0.2, 1) : 0.04;
  const isDischarge = sim.currentA < 0;
  const chgPathFlow = sim.chgMosfetOn && sim.currentA > 0 ? flow : sim.chgMosfetOn ? 0.06 : 0;
  const dsgPathFlow = sim.dsgMosfetOn && sim.currentA < 0 ? flow : sim.dsgMosfetOn ? 0.06 : 0;
  const mosBridgeFlow = (sim.chgMosfetOn && sim.dsgMosfetOn) && sim.currentA !== 0 ? flow : sim.chgMosfetOn || sim.dsgMosfetOn ? 0.06 : 0;
  const balFlow = sim.balancing ? 0.65 : 0.04;

  b.zone(2, 2.5, 29, 29, 'CHARGEUR 16.8V', '#38bdf8', zOpt(focus, 'charger', 'CC/CV · 4A'));
  b.zone(32.5, 2.5, 32, 29, 'BUS & SHUNT SH1', '#eab308', zOpt(focus, 'bus', '5 mΩ · 30A'));
  b.zone(66, 2.5, 31.8, 29, 'SORTIE P+/P−', '#22c55e', zOpt(focus, 'output', '14.8V nom'));
  b.zone(2, 33.5, 32, 28, 'MOSFET CHG/DSG', '#f87171', zOpt(focus, 'mosfets', 'Q1/Q2 · 8mΩ', 'bottom'));
  b.zone(35.5, 33.5, 29, 28, 'ÉQUILIBRAGE 47Ω', '#f59e0b', zOpt(focus, 'balance', 'B1–B4 BLEED', 'bottom'));
  b.zone(66, 33.5, 31.8, 28, 'CELLULES & NTC', '#f0abfc', zOpt(focus, 'cells', '4× 18650', 'bottom'));

  const jIn = b.terminal('J_IN', 8, 17, 90, '16.8V', ['+', '−'], 'dc');
  const dChg = b.bridge('BR1', 21, 16, 0, { label: 'CC/CV' });
  const sh = b.powerRes('SH1', 48, 16, '5mΩ', sim.scpTrip ? 1 : sim.currentA !== 0 ? 0.35 : 0);
  const jOut = b.terminal('P_OUT', 86, 17, 270, 'P+/P−', ['+', '−'], 'dc');
  b.heatsink(18, 47, 17, 5, sim.scpTrip ? 1 : sim.chgMosfetOn || sim.dsgMosfetOn ? 0.35 : 0.05);
  const q1 = b.to220('Q1', 12, 47, 'CHG', sim.ovpTrip ? 0.95 : sim.chgMosfetOn ? 0.4 : 0);
  const q2 = b.to220('Q2', 24, 47, 'DSG', sim.uvpTrip || sim.scpTrip ? 0.95 : sim.dsgMosfetOn ? 0.4 : 0);
  const uBms = b.soic8('U1', 50, 46, 'BMS4S');
  const rb1 = b.res('RB1', 43, 56, 0, '470');
  const rb2 = b.res('RB2', 57, 56, 0, '470');
  const jTap = b.header('B_TAP', 82, 47, ['B1', 'B2', 'B3', 'B4']);

  // 1) Entrée chargeur J_IN (+ / −) → pont/étage d'entrée BR1
  b.net({
    paths: [
      ortho([jIn.p1, [13.0, jIn.p1[1]], [13.0, 22.8], [dChg.ac1[0], 22.8], dChg.ac1]),
    ],
    v: 0.78,
    flow: chgPathFlow,
    w: 1.05,
  });
  b.net({
    paths: [
      ortho([jIn.p2, [11.4, jIn.p2[1]], [11.4, 24.8], [dChg.ac2[0], 24.8], dChg.ac2]),
    ],
    v: 0.14,
    flow: chgPathFlow,
    rev: true,
    w: 1.0,
  });

  // 2) Rail positif principal +16,8 V : BR1+ → SH1 (5 mΩ) → sortie P+ (jOut.p1)
  b.net({
    paths: [
      ortho([dChg.pos, [dChg.pos[0], 21.0], [14.4, 21.0], [14.4, 10.6], [33.2, 10.6], [33.2, sh.p1[1]], sh.p1], 'vh'),
      ortho([sh.p2, [73.6, sh.p2[1]], [73.6, jOut.p1[1]], jOut.p1]),
    ],
    v: 0.85,
    flow: sim.currentA !== 0 ? flow : 0.04,
    rev: isDischarge,
    w: 1.25,
  });

  // 3) Retour puissance bas-côté : BR1− → Q1.S (CHG) — pont dessous vers Q1.D ≡ Q2.D — Q2.S (DSG) → P−
  b.net({
    paths: [
      ortho([dChg.neg, [dChg.neg[0], 27.6], [5.8, 27.6], [5.8, 52.0]], 'vh'),
    ],
    bottom: [
      b.bottomBridge(ortho([[5.8, 52.0], [q1[2][0], 52.0], q1[2]])),
    ],
    v: 0.16,
    flow: chgPathFlow,
    rev: !isDischarge,
    w: 1.05,
  });
  b.net({
    paths: [],
    bottom: [
      b.bottomBridge(ortho([q1[1], [q1[1][0], 54.0], [q2[1][0], 54.0], q2[1]], 'vh')),
    ],
    v: 0.24,
    flow: mosBridgeFlow,
    rev: !isDischarge,
    w: 1.15,
  });
  b.net({
    paths: [
      ortho([q2[2], [q2[2][0], 51.4], [30.6, 51.4], [30.6, 29.8], [92.0, 29.8], [92.0, jOut.p2[1]], jOut.p2], 'vh'),
    ],
    v: 0.18,
    flow: dsgPathFlow || mosBridgeFlow,
    rev: !isDischarge,
    w: 1.05,
  });

  // 4) Commande des grilles Q1.G (CHG) et Q2.G (DSG) par U1 (BMS4S)
  b.net({
    paths: [
      ortho([uBms[2], [uBms[2][0], 59.0], [q1[0][0], 59.0], q1[0]], 'vh'),
    ],
    v: sim.chgMosfetOn ? 0.56 : 0.08,
    flow: sim.chgMosfetOn ? 0.45 : 0,
    w: 0.72,
  });
  b.net({
    paths: [
      ortho([uBms[1], [uBms[1][0], 51.8], [33.6, 51.8], [33.6, 56.6], [q2[0][0], 56.6], q2[0]], 'vh'),
    ],
    v: sim.dsgMosfetOn ? 0.56 : 0.08,
    flow: sim.dsgMosfetOn ? 0.45 : 0,
    w: 0.72,
  });

  // 5) Mesures cellules B1–B4 (4 prises parallèles) : B_TAP → U1 (broches 5 à 8)
  b.net({
    paths: [
      ortho([uBms[8], [uBms[8][0], 37.8], [73.6, 37.8], [73.6, jTap[0][1]], jTap[0]], 'vh'),
      ortho([uBms[7], [uBms[7][0], 39.2], [71.8, 39.2], [71.8, jTap[1][1]], jTap[1]], 'vh'),
      ortho([uBms[6], [uBms[6][0], 40.6], [70.0, 40.6], [70.0, jTap[2][1]], jTap[2]], 'vh'),
      ortho([uBms[5], [uBms[5][0], 42.0], [68.2, 42.0], [68.2, jTap[3][1]], jTap[3]], 'vh'),
    ],
    v: 0.58,
    flow: 0.3,
    rev: true,
    w: 0.62,
  });

  // 6) Équilibrage actif 47 Ω : U1 (broches 3 et 4) → RB1 / RB2 → B1 / B4
  b.net({
    paths: [
      ortho([uBms[3], [uBms[3][0], 53.0], [rb1.p2[0], 53.0], rb1.p2], 'vh'),
      ortho([rb1.p1, [37.2, rb1.p1[1]], [37.2, 36.2], [75.4, 36.2], [75.4, jTap[0][1]], jTap[0]]),
      ortho([uBms[4], [uBms[4][0], 53.0], [rb2.p1[0], 53.0], rb2.p1], 'vh'),
      ortho([rb2.p2, [62.8, rb2.p2[1]], [62.8, 52.6], [82.0, 52.6], jTap[3]]),
    ],
    v: sim.balancing ? 0.72 : 0.42,
    flow: balFlow,
    w: 0.65,
  });

  b.co(48, 16, 2, sim.scpTrip ? 'SCP !' : `${sim.currentA} A`, sim.scpTrip ? RED : SKY, -12, -76);
  b.co(18, 47, 6, `CHG:${sim.chgMosfetOn ? 'ON' : 'OFF'} · DSG:${sim.dsgMosfetOn ? 'ON' : 'OFF'}`, sim.errorCode ? RED : GREEN, -14, 82);
  b.co(82, 47, 3, `${sim.packV} V`, sim.ovpTrip || sim.uvpTrip ? RED : GREEN, 16, 82);
  return tr(lang, 'Carte BMS 4S annotée : chargeur J_IN/BR1, shunt SH1 (5 mΩ), CI U1 (BMS4S), MOSFET dos-à-dos Q1/Q2 et résistances CMS RB1/RB2 (47 Ω)', 'لوحة BMS 4S الموضّحة: شاحن J_IN/BR1، شانت SH1 (5 mΩ)، شريحة U1 (BMS4S)، ترانزستورات Q1/Q2 ومقاومات الموازنة RB1/RB2 (47 Ω)', 'Annotated 4S BMS PCB: J_IN/BR1 charger, SH1 (5 mΩ) shunt, U1 (BMS4S) controller, back-to-back Q1/Q2 MOSFETs & SMD RB1/RB2 (47 Ω)');
}

export const BmsPcbView: React.FC<{ params: BmsSimParams; sim: ReturnType<typeof computeBmsSim>; lang: Lang; mode?: '3d' | 'top' | '2d' }> = ({ params, sim, lang, mode = '3d' }) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const focus = hovered ?? selected;

  const blocks: PcbBlockDef[] = [
    { id: 'charger', ref: 'J_IN · BR1', color: '#38bdf8', icon: 'power', title: { fr: 'Chargeur CC/CV 16,8 V', ar: 'شاحن CC/CV', en: '16.8 V charger' }, part: { fr: '4 A max · précision 50 mV', ar: '4 A كحد أقصى', en: '4 A CC/CV' }, signal: `${sim.currentA > 0 ? '+' : ''}${sim.currentA} A`, state: sim.ovpTrip ? 'fault' : sim.chgMosfetOn ? 'on' : 'off', role: { fr: 'Entre par J_IN et BR1 pour charger les 4 cellules en série.', ar: 'يدخل عبر J_IN وBR1 لشحن الخلايا الأربع بأمان.', en: 'Feeds via J_IN and BR1 to safely charge the 4S pack.' }, checkTip: { fr: 'Vérifier 16,80 V à vide aux bornes de J_IN.', ar: 'قِس 16.80 V دون حمل على J_IN.', en: 'Confirm 16.80 V no-load across J_IN.' } },
    { id: 'bus', ref: 'SH1 (5 mΩ)', color: '#eab308', icon: 'safety', title: { fr: 'Barrette cuivre & shunt', ar: 'الناقل والشانت', en: 'Busbar & shunt' }, part: { fr: 'Mesure courant & SCP', ar: 'قياس التيار والقصر', en: 'Current & SCP sense' }, signal: sim.scpTrip ? 'SCP' : `${Math.abs(sim.currentA).toFixed(1)} A`, state: sim.scpTrip ? 'fault' : 'live', role: { fr: 'Relie BR1+ à P+ et signale tout court-circuit en < 300 µs.', ar: 'يربط BR1+ بـ P+ ويفصل فوراً عند القصر.', en: 'Bridges BR1+ to P+ and trips SCP in < 300 µs.' }, checkTip: { fr: 'Contrôler les soudures fortes du shunt SH1.', ar: 'افحص لحام مقاومة الشانت SH1.', en: 'Inspect heavy SH1 shunt solder joints.' } },
    { id: 'mosfets', ref: 'U1 · Q1 / Q2', color: '#f87171', icon: 'power', title: { fr: 'Superviseur U1 & MOSFET', ar: 'شريحة U1 وترانزستورات Q1/Q2', en: 'U1 driver & MOSFETs' }, part: { fr: 'BMS4S (SOIC-8) · < 8 mΩ', ar: 'BMS4S · < 8 mΩ', en: 'BMS4S (SOIC-8) · < 8 mΩ' }, signal: sim.errorCode ?? 'ON', state: sim.ovpTrip || sim.uvpTrip || sim.scpTrip ? 'fault' : 'on', role: { fr: 'U1 pilote séparément les grilles de Q1 (CHG) et Q2 (DSG) à drain commun.', ar: 'تقود شريحة U1 بوابتي Q1 (CHG) وQ2 (DSG) بشكل مستقل.', en: 'U1 independently drives Q1 (CHG) and Q2 (DSG) gates with a shared drain bus.' }, checkTip: { fr: 'Mesurer la commande grille envoyée par U1 (broches 1 et 2).', ar: 'قِس جهد البوابة الخارج من U1 (الطرفين 1 و2).', en: 'Check gate drive from U1 (pins 1 & 2).' } },
    { id: 'balance', ref: 'U1 · RB1/RB2 (47 Ω)', color: '#f59e0b', icon: 'logic', title: { fr: 'Équilibrage CMS 47 Ω', ar: 'موازنة الخلايا (47 Ω)', en: '47 Ω SMD balance bank' }, part: { fr: 'Piloté par U1 (~85 mA)', ar: 'بقيادة U1 (~85 mA)', en: 'U1-controlled (~85 mA)' }, signal: sim.balancing ? `Δ${sim.deltaMv} mV` : 'OK', state: params.fault === 'imbalance' ? 'fault' : sim.balancing ? 'on' : 'off', role: { fr: 'U1 (broches 3 et 4) active RB1/RB2 pour égaliser les cellules au-dessus de 4,18 V.', ar: 'تفعّل U1 المقاومتين RB1/RB2 لموازنة الخلايا فوق 4.18 V.', en: 'U1 (pins 3 & 4) switches RB1/RB2 to bleed cells above 4.18 V.' }, checkTip: { fr: 'Contrôler RB1 et RB2 (marquage 470 = 47 Ω) hors tension.', ar: 'افحص RB1 وRB2 (الوسم 470 = 47 Ω) دون تغذية.', en: 'Check RB1 and RB2 (code 470 = 47 Ω) unpowered.' } },
    { id: 'cells', ref: 'B_TAP · B1–B4', color: '#f0abfc', icon: 'logic', title: { fr: '4 cellules 18650 & NTC', ar: 'خلايا 18650 وNTC', en: '4S cells & NTC' }, part: { fr: 'Lues par U1 (broches 5–8)', ar: 'مقروءة عبر U1 (الأطراف 5–8)', en: 'Sensed by U1 (pins 5–8)' }, signal: `${sim.packV} V`, state: sim.ovpTrip || sim.uvpTrip || sim.otpTrip ? 'fault' : 'live', role: { fr: 'Les prises B1–B4 remontent vers U1 qui garde chaque cellule entre 2,75 et 4,25 V.', ar: 'تصل أطراف B1–B4 إلى U1 لمراقبة كل خلية بين 2.75 و4.25 V.', en: 'B1–B4 taps feed U1 to guard every cell between 2.75 and 4.25 V.' }, checkTip: { fr: 'Ne jamais charger sous 0 °C ou au-dessus de 55 °C.', ar: 'لا تشحن في الحرارة الشديدة.', en: 'Never charge outside 0–55 °C.' } },
    { id: 'output', ref: 'P_OUT · P+/P−', color: '#22c55e', icon: 'power', title: { fr: 'Sortie protégée P+/P−', ar: 'مخرج P+/P−', en: 'Protected output' }, part: { fr: '12 AWG silicone', ar: 'كابل سيليكون', en: '12 AWG silicone' }, signal: sim.dsgMosfetOn ? `${sim.packV} V` : '0 V', state: sim.scpTrip ? 'fault' : sim.dsgMosfetOn ? 'on' : 'off', role: { fr: 'P+ passe par SH1 et P− est autorisé par Q2 (DSG) sur ordre de U1.', ar: 'يمرّ P+ عبر SH1 وتفتح U1 مخرج P− عبر Q2 (DSG).', en: 'P+ runs through SH1 while U1 enables P− through Q2 (DSG).' }, checkTip: { fr: 'En UVP/SCP, débrancher la charge pour réarmer U1.', ar: 'افصل الحمل لإعادة ضبط U1.', en: 'Remove load to reset latched U1 SCP.' } },
  ];

  return (
    <div className="space-y-3">
      {mode === '2d' ? (
        <AppliancePcb2D spec={buildBmsPcb2DSpec(params, sim)} lang={lang} focusZone={focus} onSelectZone={setSelected} onHoverZone={setHovered} />
      ) : mode === 'top' ? (
        <PcbTopView>
          <PcbFrame lang={lang} build={(b) => buildBmsPcb(b, params, sim, lang, focus)} umax="16.8 V" tag="BMS·4S30A rev A · Li-Ion" />
        </PcbTopView>
      ) : (
        <PcbFrame lang={lang} build={(b) => buildBmsPcb(b, params, sim, lang, focus)} umax="16.8 V" tag="BMS·4S30A rev A · Li-Ion" />
      )}
      <PcbBlockLegend lang={lang} blocks={blocks} activeId={selected} onSelect={setSelected} onHover={setHovered} />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// 9) Chaudière murale à gaz PCB (M-10)
// ─────────────────────────────────────────────────────────────────────────────
function buildBoilerPcb(b: Pcb, p: BoilerSimParams, sim: ReturnType<typeof computeBoilerSim>, lang: Lang, focus: string | null): string {
  const flow = p.running ? 0.65 : 0.04;
  b.zone(2, 2.5, 29, 29, '230V~ / F1 / TRANSFO', '#fb923c', zOpt(focus, 'pcb', '230V → 24V'));
  b.zone(32.5, 2.5, 31, 29, 'EXTRACTEUR FUMÉES', '#38bdf8', zOpt(focus, 'fan', 'TR_FAN · AIR'));
  b.zone(65, 2.5, 32.8, 29, 'CIRCULATEUR CHAUF.', '#22c55e', zOpt(focus, 'pump', 'K_PMP · 230V'));
  b.zone(2, 33.5, 31, 28, 'DOUBLE VANNE GAZ', '#f87171', zOpt(focus, 'burner', 'GV1 · 24V DC', 'bottom'));
  b.zone(34.5, 33.5, 30, 28, 'ALLUMEUR / IONIS.', '#f59e0b', zOpt(focus, 'ionization', 'HV + µA SENSE', 'bottom'));
  b.zone(66, 33.5, 31.8, 28, 'CAPTEURS EAU/°C', '#f0abfc', zOpt(focus, 'vessel', 'BAR · KLIXON', 'bottom'));
  b.isolationSlot(2, 32.5, 97.5, 32.5, 'ISO 230V~ / 24V', '#fbbf24');

  const jIn = b.terminal('J1', 8, 17, 90, '230V~', ['L', 'N'], 'ac');
  const f1 = b.fuse('F1', 20, 11, 0);
  const trFan = b.to220('TR_FAN', 46, 16, 'BTA08', !sim.airOk ? 0.95 : sim.fanOn ? 0.45 : 0);
  const ldFan = b.led('LD_F', 57.5, 16, 0, !sim.airOk ? 1 : sim.fanOn ? 0.95 : 0, !sim.airOk ? '#ef4444' : '#38bdf8');
  const kPmp = b.relay('K_PMP', 78, 16, sim.pumpOn);
  const ldPmp = b.led('LD_P', 91.5, 16, 0, sim.pumpFault ? 1 : sim.pumpOn ? 0.95 : 0, sim.pumpFault ? '#ef4444' : '#22c55e');
  const kGas = b.relay('GV1', 16, 47, sim.gasValveOpen);
  const ldGas = b.led('LD_G', 28.5, 47, 0, sim.gasValveOpen ? 0.95 : 0, '#f59e0b');
  const uMcu = b.soic8('U1', 48, 46, 'SAFETY');
  b.crystal('Y1', 48, 55, 0, '8MHz');
  b.buzzer('BZ1', 60, 46, 0, sim.errorCode ? 0.9 : 0);
  const jSens = b.header('J_S', 82, 47, ['BAR', 'NTC', 'KLX', 'ION']);

  // Phase 230 V~ : J1 → F1 → TR_FAN (MT2), K_PMP (COM) et GV1 (COM)
  b.net({
    paths: [
      ortho([jIn.p1, [11.2, jIn.p1[1]], [11.2, f1.p1[1]], f1.p1]),
      ortho([f1.p2, [38.0, f1.p2[1]], [38.0, 6.2], [trFan[1][0], 6.2], trFan[1]]),
      ortho([[38.0, 6.2], [68.0, 6.2], [68.0, kPmp.com[1]], kPmp.com]),
      ortho([f1.p2, [30.0, f1.p2[1]], [30.0, 38.0], [23.0, 38.0], kGas.com]),
    ],
    v: 1,
    ac: true,
    flow,
  });
  // Sorties actionneurs → témoins → Neutre N (pas de court-circuit L–N)
  b.net({
    paths: [
      ortho([trFan[2], [trFan[2][0], 22.0], [ldFan.p1[0], 22.0], ldFan.p1], 'vh'),
      ortho([kPmp.no, [kPmp.no[0], 9.0], [ldPmp.p1[0], 9.0], ldPmp.p1], 'vh'),
      ortho([kGas.no, [28.5, kGas.no[1]], ldGas.p1]),
    ],
    bottom: [
      b.bottomBridge(ortho([jIn.p2, [11.2, jIn.p2[1]], [11.2, 27.6], [ldFan.p2[0], 27.6], ldFan.p2])),
      b.bottomBridge(ortho([[ldFan.p2[0], 27.6], [ldPmp.p2[0], 27.6], ldPmp.p2])),
      b.bottomBridge(ortho([ldGas.p2, [32.0, ldGas.p2[1]], [32.0, 27.6]])),
    ],
    v: sim.fanOn || sim.pumpOn || sim.gasValveOpen ? 0.85 : 0.08,
    ac: true,
    flow: flow * 0.65,
    w: 0.9,
  });
  // Signaux de sécurité et commandes basse tension U1 (SAFETY)
  b.net({
    paths: [
      ortho([uMcu[1], [uMcu[1][0], 51.0], [kGas.c1[0], 51.0], kGas.c1], 'vh'),
      ortho([uMcu[8], [uMcu[8][0], 39.2], [jSens[0][0], 39.2], jSens[0]], 'vh'),
    ],
    bottom: [
      b.bottomBridge(ortho([uMcu[2], [uMcu[2][0], 59.0], [trFan[0][0], 59.0], trFan[0]], 'vh')),
      b.bottomBridge(ortho([uMcu[3], [uMcu[3][0], 56.5], [69.0, 56.5], [69.0, kPmp.c1[1]], kPmp.c1], 'vh')),
      b.bottomBridge(ortho([kPmp.c2, [66.5, kPmp.c2[1]], [66.5, 60.2], [kGas.c2[0], 60.2], kGas.c2])),
      b.bottomBridge(ortho([uMcu[7], [uMcu[7][0], 41.0], [74.0, 41.0], [74.0, jSens[1][1]], jSens[1]], 'vh')),
      b.bottomBridge(ortho([uMcu[6], [uMcu[6][0], 42.4], [72.2, 42.4], [72.2, jSens[2][1]], jSens[2]], 'vh')),
      b.bottomBridge(ortho([uMcu[5], [uMcu[5][0], 43.8], [70.4, 43.8], [70.4, jSens[3][1]], jSens[3]], 'vh')),
    ],
    v: sim.burnerOn ? 0.9 : 0.15,
    flow: sim.burnerOn ? 0.65 : 0.08,
    w: 0.85,
  });

  b.co(46, 16, 2, !sim.airOk ? 'F32' : sim.fanOn ? 'FAN ON' : 'OFF', !sim.airOk ? RED : SKY, -12, -76);
  b.co(78, 16, 2, sim.pumpFault ? 'F24' : sim.pumpOn ? 'PMP ON' : 'OFF', sim.pumpFault ? RED : GREEN, 16, -76);
  b.co(16, 47, 3, sim.burnerOn ? 'GAS 24V' : 'FERMÉ', p.fault === 'no-flame' ? RED : sim.burnerOn ? AMBER : SKY, -14, 82);
  return tr(lang, 'Carte chaudière murale annotée : chaîne de sécurité 24 V, triac extracteur, relais circulateur et ionisation µA', 'لوحة المرجل الجداري الموضّحة: سلسلة الأمان 24 V ومروحة السحب والمضخّة والتأيّن', 'Annotated gas boiler PCB: 24 V safety chain, flue fan triac, pump relay & µA flame sense');
}

export const BoilerPcbView: React.FC<{ params: BoilerSimParams; sim: ReturnType<typeof computeBoilerSim>; lang: Lang; mode?: '3d' | 'top' | '2d' }> = ({ params, sim, lang, mode = '3d' }) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const focus = hovered ?? selected;

  const blocks: PcbBlockDef[] = [
    { id: 'pcb', ref: 'F1 · 230/24 V', color: '#fb923c', icon: 'safety', title: { fr: 'Alimentation & fusible', ar: 'التغذية والمصهر', en: 'Power & fuse' }, part: { fr: '230 V~ + chaîne 24 V', ar: '230 V و24 V', en: '230 V~ & 24 V rail' }, signal: sim.errorCode ?? 'OK', state: sim.overheat ? 'fault' : 'live', role: { fr: 'Alimente la pompe, le ventilateur et les vannes gaz.', ar: 'تغذّي المضخّة والسحب وصمّام الغاز.', en: 'Feeds pump, flue fan, and gas valve.' }, checkTip: { fr: 'Contrôler le fusible verre 2 A en cas d’écran éteint.', ar: 'افحص منصهر 2 A عند انطفاء الشاشة.', en: 'Check 2 A glass fuse if display is dead.' } },
    { id: 'fan', ref: 'TR_FAN · LD_F', color: '#38bdf8', icon: 'power', title: { fr: 'Extracteur fumées', ar: 'مروحة سحب الدخان', en: 'Flue extractor' }, part: { fr: 'Triac 230 V~', ar: 'ترياك 230 V', en: '230 V~ triac' }, signal: !sim.airOk ? 'F32' : sim.fanOn ? 'ON' : 'OFF', state: !sim.airOk ? 'fault' : sim.fanOn ? 'on' : 'off', role: { fr: 'Crée la dépression avant toute ouverture de gaz.', ar: 'تخلق السحب اللازم قبل فتح الغاز.', en: 'Proves flue draft before gas opens.' }, checkTip: { fr: 'Vérifier le tube silicone du pressostat d’air.', ar: 'افحص خرطوم حسّاس ضغط الهواء.', en: 'Check air pressure switch tubing for condensate.' } },
    { id: 'burner', ref: 'GV1 · LD_G (24 V)', color: '#f87171', icon: 'power', title: { fr: 'Vanne gaz & brûleur', ar: 'صمّام الغاز والشعلة', en: 'Gas valve & burner' }, part: { fr: 'Double sécurité < 1 s', ar: 'أمان مزدوج < 1 ث', en: 'Dual solenoid < 1 s' }, signal: sim.burnerOn ? `${sim.powerKw} kW` : 'FERMÉ', state: params.fault === 'no-flame' || sim.overheat ? 'fault' : sim.burnerOn ? 'on' : 'off', role: { fr: 'Dose le gaz uniquement quand toutes les sécurités passent.', ar: 'تضبط الغاز فقط بعد نجاح كل الفحوص.', en: 'Opens gas only when all limits prove safe.' }, checkTip: { fr: 'Vérifier le robinet gaz et la tension bobine 24 V.', ar: 'تأكد من فتح الغاز وجهد 24 V.', en: 'Confirm gas supply and 24 V coil drive.' } },
    { id: 'ionization', ref: 'ION (µA)', color: '#f59e0b', icon: 'logic', title: { fr: 'Sonde d’ionisation', ar: 'قطب التأيّن', en: 'Flame rod' }, part: { fr: 'Courant flamme 2–15 µA', ar: '2–15 µA', en: '2–15 µA signal' }, signal: `${sim.flameIonUa} µA`, state: params.fault === 'no-flame' ? 'fault' : sim.burnerOn ? 'on' : 'off', role: { fr: 'Confirme la présence réelle de la flamme bleue.', ar: 'يؤكّد وجود اللهب الأزرق فعلياً.', en: 'Proves live blue flame presence.' }, checkTip: { fr: 'En F28, nettoyer l’électrode et vérifier la phase/neutre.', ar: 'في F28 نظّف قطب التأيّن.', en: 'On F28, clean flame rod and check earth/polarity.' } },
    { id: 'pump', ref: 'K_PMP · LD_P', color: '#22c55e', icon: 'power', title: { fr: 'Circulateur chauffage', ar: 'مضخّة التدوير', en: 'Circulation pump' }, part: { fr: 'Relais 230 V~ / 55 W', ar: 'مرحّل 230 V', en: '230 V~ relay' }, signal: sim.pumpFault ? 'F24' : sim.pumpOn ? 'ON' : 'OFF', state: sim.pumpFault ? 'fault' : sim.pumpOn ? 'on' : 'off', role: { fr: 'Fait circuler l’eau chaude vers les radiateurs.', ar: 'تدفع الماء الساخن للرادياتورات.', en: 'Circulates hot water to radiators.' }, checkTip: { fr: 'En F24, dégommer l’axe avec un tournevis plat.', ar: 'في F24 حرّك محور المضخّة برفق.', en: 'On F24, unseize pump rotor shaft carefully.' } },
    { id: 'vessel', ref: 'BAR · KLIXON', color: '#f0abfc', icon: 'safety', title: { fr: 'Pression & surchauffe', ar: 'الضغط والحرارة', en: 'Pressure & high-limit' }, part: { fr: '1,2–1,5 bar · < 95 °C', ar: '1.2–1.5 بار', en: '1.2–1.5 bar' }, signal: `${params.pressureBar.toFixed(1)} bar`, state: !sim.pressureOk || sim.overheat ? 'fault' : 'live', role: { fr: 'Bloque l’allumage en manque d’eau ou surchauffe.', ar: 'تمنع الإشعال عند نقص الماء أو السخونة.', en: 'Locks out on low water or overheat.' }, checkTip: { fr: 'Remplir lentement jusqu’à 1,3 bar à froid.', ar: 'املأ الدورة حتى 1.3 بار بارداً.', en: 'Top up cold loop pressure to ~1.3 bar.' } },
  ];

  return (
    <div className="space-y-3">
      {mode === '2d' ? (
        <AppliancePcb2D spec={buildBoilerPcb2DSpec(params, sim)} lang={lang} focusZone={focus} onSelectZone={setSelected} onHoverZone={setHovered} />
      ) : mode === 'top' ? (
        <PcbTopView>
          <PcbFrame lang={lang} build={(b) => buildBoilerPcb(b, params, sim, lang, focus)} umax="230 V" tag="BOILER·24KW rev C · SAFETY" />
        </PcbTopView>
      ) : (
        <PcbFrame lang={lang} build={(b) => buildBoilerPcb(b, params, sim, lang, focus)} umax="230 V" tag="BOILER·24KW rev C · SAFETY" />
      )}
      <PcbBlockLegend lang={lang} blocks={blocks} activeId={selected} onSelect={setSelected} onHover={setHovered} />
    </div>
  );
};


