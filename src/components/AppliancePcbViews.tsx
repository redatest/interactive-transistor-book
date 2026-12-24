import React, { useState } from 'react';
import { Lang, tr } from '../types';
import {
  AcSimParams,
  DishSimParams,
  FridgeSimParams,
  MicroSimParams,
  computeAcSim,
  computeDishSim,
  computeFridgeSim,
  computeMicroSim,
} from '../data/appliancesSim';
import { Pcb, PcbFrame, clamp } from './pcb/PcbEngine';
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

  b.net({ paths: [[jAc.p1, [14, jAc.p1[1]], [14, 11], f1.p1], [f1.p2, l1.p1]], v: 1, ac: true, flow: acFlow });
  b.net({
    paths: [
      [l1.p2, [40, 11], [40, 11.5], k1.com],
      [[40, 11], [40, 4.2], [56, 4.2], [56, 23], qCirc[1]],
      [[56, 4.2], [68.1, 4.2], [68.1, 23], qDrain[1]],
      [[68.1, 4.2], [80.2, 4.2], [80.2, 23], qAq[1]],
    ],
    v: 1,
    ac: true,
    flow: acFlow,
  });
  b.net({
    paths: [
      [jAc.p2, [14, jAc.p2[1]], [14, 25], rv1.p2],
      [[14, 25], [33, 25], cX.p2],
      [[26.6, 25], [26.6, 41.8], d1.ac2],
      [[29.4, 25], [29.4, 41.8], d1.ac1],
    ],
    v: 0.08,
    ac: true,
    flow: acFlow * 0.5,
    w: 0.85,
  });
  b.net({ paths: [[d1.pos, [23.8, 35], [41, 35], cBulk.p1], [[32, 35], [32, 48], smps[8]]], v: 1, flow: 0.14 });
  b.net({ paths: [[d1.neg, [32.2, 46], [41, 46], cBulk.p2]], v: 0, flow: 0.12 });
  b.net({ paths: [[smps[5], [39, 53], lBuck.p1], [lBuck.p2, [49, 53], [56, 53], mcu[8]]], v: 0.35, flow: 0.18, w: 0.8 });
  b.net({ paths: [[k1.no, [59, 6.5], [65, 6.5], rh.p1], [rh.p2, ldHeat.p1]], v: sim.heaterOn ? 1 : 0.04, ac: sim.heaterOn, flow: sim.heaterOn ? 0.95 : 0, w: 1.15 });
  b.net({ paths: [[mcu[7], [58, 42], [44, 42], [44, 35], ldCirc.p1], [ldCirc.p2, op1[2]], [op1[4], [52.2, 28.2], qCirc[0]]], v: sim.circOn ? 0.6 : 0.04, ac: sim.circOn, flow: sim.circOn ? 0.32 : 0, w: 0.72 });
  b.net({ paths: [[mcu[8], [56, 44], [43, 44], [43, 15.5], k1.c1]], v: sim.heaterOn ? 0.45 : 0.02, flow: sim.heaterOn ? 0.25 : 0, w: 0.7 });
  b.net({ paths: [[mcu[6], [68.1, 44], ldDrain.p2], [ldDrain.p1, qDrain[0]]], v: sim.drainOn ? 0.58 : 0.02, ac: sim.drainOn, flow: sim.drainOn ? 0.3 : 0, w: 0.68 });
  b.net({ paths: [[mcu[5], [80.2, 44], ldAq.p2], [ldAq.p1, qAq[0]]], v: sim.inletOn ? 0.58 : 0.02, ac: sim.inletOn, flow: sim.inletOn ? 0.25 : 0, w: 0.68 });
  b.net({ paths: [[mcu[4], [92.5, 44], ldDoor.p2], [ldDoor.p1, jDoor[0]]], v: doorOk ? 0.6 : 0.02, flow: doorOk ? 0.14 : 0, w: 0.68 });
  b.net({ paths: [[jSens[0], [18, 56], [56, 56], mcu[1]], [jSens[1], [16.5, 58], [57.5, 58], mcu[2]], [jSens[2], [15, 60], [59, 60], mcu[3]]], v: sim.leak ? 1 : 0.35, flow: 0.08, w: 0.7 });
  b.net({ paths: [[jSens[3], [11.5, 61.5], [64, 61.5]]], v: 0, flow: 0.04, w: 0.7 });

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

  b.net({ paths: [[jAc.p1, [14, jAc.p1[1]], [14, 11], f1.p1], [f1.p2, [33.1, 11], d1.ac1]], v: 1, ac: true, flow: fFlow });
  b.net({ paths: [[jAc.p2, [14, jAc.p2[1]], [14, 28], rv.p2], [[35.9, 21.8], [35.9, 28], [14, 28]]], v: 0.08, ac: true, flow: fFlow * 0.6, w: 0.85 });
  b.net({ paths: [[d1.pos, [40, 10], [51, 10], c1.p1], [[51, 10], [74, 10], ipm[8]]], v: 1, flow: fFlow });
  b.net({ paths: [[d1.neg, [38.7, 29], [51, 29], c2.p2], [[51, 29], [74, 29], ipm[1]]], v: 0, flow: fFlow * 0.7 });
  b.net({ paths: [[ipm[7], [89, 14.9], jUvw[0]], [ipm[6], [89, 17.5], jUvw[1]], [ipm[5], [89, 20.1], jUvw[2]]], v: 0.72, ac: true, flow: fFlow, w: 0.95 });
  b.net({ paths: [[mcu[8], [58, 44], [65, 44], op1[2]], [op1[4], [69, 18.7], ipm[2]]], v: sim.freqHz > 0 ? 0.65 : 0.08, ac: true, flow: fFlow * 0.5, w: 0.7 });
  b.net({ paths: [[mcu[7], [41, 51], kDef.c1]], v: sim.defrostHeaterOn ? 0.5 : 0.02, flow: sim.defrostHeaterOn ? 0.25 : 0, w: 0.72 });
  b.net({ paths: [[mcu[6], [55.5, 44], ldFan.p2], [ldFan.p1, jFan[1]]], v: sim.fanOn ? 0.6 : 0.04, flow: sim.fanOn ? 0.25 : 0, w: 0.7 });
  b.net({ paths: [[mcu[5], [83, 45], ldDoor.p2], [ldDoor.p1, jDoor[1]]], v: !p.doorClosed ? 0.8 : 0.15, flow: !p.doorClosed ? 0.25 : 0.06, w: 0.7 });
  b.net({ paths: [[jNtc[0], [18, 55.5], [51, 55.5], mcu[1]]], v: p.fault === 'ntc-fridge' ? 0 : 0.45, flow: 0.08, w: 0.7 });
  b.net({ paths: [[jNtc[1], [16.5, 57.5], [52.5, 57.5], mcu[2]]], v: 0.35, flow: 0.06, w: 0.65 });
  b.net({ paths: [[jNtc[2], [15, 59.5], [54, 59.5], mcu[3]]], v: sim.defrostHeaterOn ? 0.65 : 0.25, flow: 0.06, w: 0.65 });
  b.net({ paths: [[jNtc[3], [11.5, 61], [59, 61]]], v: 0, flow: 0.04, w: 0.65 });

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

  b.net({ paths: [[jAc.p1, [14, jAc.p1[1]], [14, 11.5], f1.p1], [f1.p2, [34, 11.5], [34, 24], jDoor[0]]], v: 1, ac: true, flow });
  b.net({ paths: [[jDoor[0], [27.5, 29.5], ldSafe.p1], [ldSafe.p2, [36, 32], [36, 12.5], kMag.com], [[36, 31.5], kGrl.com]], v: doorOk ? 1 : 0.04, ac: doorOk, flow: doorOk ? flow : 0 });
  b.net({ paths: [[kMag.no, [58, 7.5], [62.5, 14], txMot.p1]], v: sim.hvOn ? 1 : 0.04, ac: sim.hvOn, flow: sim.hvOn ? 0.95 : 0, w: 1.25 });
  b.net({ paths: [[txMot.s1, cHv.p1], [cHv.p2, dHv.p1]], v: sim.hvOn ? 1 : 0, ac: sim.hvOn, flow: sim.hvOn ? 0.95 : 0, w: 1.2 });
  b.net({ paths: [[mcu[8], [20, 47], [41.2, 47], [41.2, 16.5], kMag.c1]], v: sim.hvOn ? 0.5 : 0.02, flow: sim.hvOn ? 0.25 : 0, w: 0.72 });
  b.net({ paths: [[mcu[7], [20, 44], [41.2, 44], [41.2, 35.5], kGrl.c1]], v: sim.grillOn ? 0.5 : 0.02, flow: sim.grillOn ? 0.25 : 0, w: 0.72 });
  b.net({ paths: [[mcu[6], [62, 56], [66.5, 53], qFan[0]], [qFan[2], ldFan.p1]], v: sim.fanOn ? 0.55 : 0.02, flow: sim.fanOn ? 0.25 : 0, w: 0.68 });
  b.net({ paths: [[mcu[5], [62, 58], [82.5, 53], qTbl[0]], [qTbl[2], ldTbl.p1]], v: sim.turntableOn ? 0.55 : 0.02, flow: sim.turntableOn ? 0.2 : 0, w: 0.68 });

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

  const ldExv = b.led('LD_E', 55, 39, 0, sim.exvSteps > 0 ? 0.9 : 0, '#a78bfa');
  const jExv = b.header('J_EX', 66.5, 38.8, ['A', 'B', 'C']);

  const ldFan = b.led('LD_F', 81, 39, 0, p.fault === 'outdoor-fan' ? 1 : sim.outdoorFanOn ? 0.95 : 0, p.fault === 'outdoor-fan' ? '#ef4444' : '#22c55e');
  const jFan = b.header('J_FN', 93, 38.8, ['+', 'FN']);

  const mcu = b.soic8('U2', 58, 52.5, 'MCU');
  b.crystal('Y1', 58, 58.5, 0, '20MHz');
  b.seg7('DS1', 80, 53, 0, sim.errorCode ? 'P' : sim.meta.step, sim.errorCode ? '#ef4444' : '#22c55e');
  b.buzzer('BZ1', 91, 53, 0, sim.errorCode ? 0.9 : 0);

  b.net({ paths: [[jAc.p1, [14, jAc.p1[1]], [14, 11], f1.p1], [f1.p2, lPfc.p1], [lPfc.p2, [33, 19], [24.6, 19], d1.ac1]], v: 1, ac: true, flow: fFlow });
  b.net({ paths: [[d1.pos, [40, 12], [46.8, 12], c1.p1], [c1.p1, [55.2, 12], c2.p1], [[55.2, 12], [74, 12], ipm[8]]], v: 1, flow: fFlow });
  b.net({ paths: [[d1.neg, [46.8, 26], c1.p2], [c1.p2, [55.2, 26], c2.p2], [[55.2, 26], [74, 26], ipm[1]]], v: 0, flow: fFlow * 0.7 });
  b.net({ paths: [[ipm[7], [89, 14.9], jUvw[0]], [ipm[6], [89, 17.5], jUvw[1]], [ipm[5], [89, 20.1], jUvw[2]]], v: 0.72, ac: true, flow: fFlow, w: 0.95 });
  b.net({ paths: [[mcu[8], [62, 45], [65, 45], op1[2]], [op1[4], [69, 18.7], ipm[2]]], v: sim.compFreqHz > 0 ? 0.65 : 0.08, ac: true, flow: fFlow * 0.5, w: 0.7 });
  b.net({ paths: [[mcu[7], [46, 51.5], k4v.c1]], v: sim.fourWayOn ? 0.5 : 0.02, flow: sim.fourWayOn ? 0.25 : 0, w: 0.7 });
  b.net({ paths: [[mcu[6], [55, 45], ldExv.p2], [ldExv.p1, jExv[1]]], v: sim.exvSteps > 0 ? 0.55 : 0.02, ac: sim.exvSteps > 0, flow: sim.exvSteps > 0 ? 0.2 : 0, w: 0.7 });
  b.net({ paths: [[mcu[5], [81, 45], ldFan.p2], [ldFan.p1, jFan[1]]], v: sim.outdoorFanOn ? 0.6 : 0.02, flow: sim.outdoorFanOn ? 0.24 : 0, w: 0.7 });
  b.net({ paths: [[jComm[0], [16.5, 46.5], opS[3]], [opS[1], [21, 59], [54, 59], mcu[1]]], v: p.fault === 'comm-error' ? 0 : 0.55, ac: true, flow: p.fault === 'comm-error' ? 0 : 0.22, w: 0.7 });
  b.net({ paths: [[jComm[1], [19, 57.5], [55.5, 57.5], mcu[2]]], v: p.fault === 'sensor-room' ? 0 : 0.4, flow: 0.06, w: 0.65 });
  b.net({ paths: [[jComm[2], [9.8, 60.5], [60, 60.5]]], v: 0, flow: 0.04, w: 0.65 });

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

export const DishwasherPcbView: React.FC<{ params: DishSimParams; sim: ReturnType<typeof computeDishSim>; lang: Lang }> = ({ params, sim, lang }) => {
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
      <PcbFrame lang={lang} build={(b) => buildDishPcb(b, params, sim, lang, focus)} umax="325 V" tag="DISH·MAIN rev B · 230 V~" />
      <PcbBlockLegend lang={lang} blocks={blocks} activeId={selected} onSelect={setSelected} onHover={setHovered} />
    </div>
  );
};

export const FridgePcbView: React.FC<{ params: FridgeSimParams; sim: ReturnType<typeof computeFridgeSim>; lang: Lang }> = ({ params, sim, lang }) => {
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
      <PcbFrame lang={lang} build={(b) => buildFridgePcb(b, params, sim, lang, focus)} umax="325 V" tag="FRIDGE·IPM rev D · R600a" />
      <PcbBlockLegend lang={lang} blocks={blocks} activeId={selected} onSelect={setSelected} onHover={setHovered} />
    </div>
  );
};

export const MicrowavePcbView: React.FC<{ params: MicroSimParams; sim: ReturnType<typeof computeMicroSim>; lang: Lang }> = ({ params, sim, lang }) => {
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
      id: 'relays', ref: 'K1 (MOT) · K2 (GRL)', color: '#f59e0b', icon: 'power',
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
      <PcbFrame lang={lang} build={(b) => buildMicroPcb(b, params, sim, lang, focus)} umax="4000 V" tag="MICRO·HV rev C · 2.45 GHz" />
      <PcbBlockLegend lang={lang} blocks={blocks} activeId={selected} onSelect={setSelected} onHover={setHovered} />
    </div>
  );
};

export const AcPcbView: React.FC<{ params: AcSimParams; sim: ReturnType<typeof computeAcSim>; lang: Lang }> = ({ params, sim, lang }) => {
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
      id: 'v4v', ref: 'K1', color: '#f59e0b', icon: 'power',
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
      <PcbFrame lang={lang} build={(b) => buildAcPcb(b, params, sim, lang, focus)} umax="380 V" tag="AC·INV rev E · R32" />
      <PcbBlockLegend lang={lang} blocks={blocks} activeId={selected} onSelect={setSelected} onHover={setHovered} />
    </div>
  );
};
