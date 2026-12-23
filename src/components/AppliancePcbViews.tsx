import React from 'react';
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

const AMBER = '#fcd34d';
const SKY = '#7dd3fc';
const ORANGE = '#fdba74';
const GREEN = '#86efac';
const PINK = '#f0abfc';
const RED = '#f87171';

// ── 1) Lave-vaisselle PCB ────────────────────────────────────────────────────
function buildDishPcb(b: Pcb, p: DishSimParams, sim: ReturnType<typeof computeDishSim>, lang: Lang): string {
  const jAc = b.terminal('J1', 8, 22, 90, '230V~', ['L', 'N'], 'ac');
  const f1 = b.fuse('F1', 21, 16, 0, { glow: clamp(sim.mainsCurrentA / 10, 0, 0.35) });
  const l1 = b.inductor('L1', 35, 16, 0, 'toroid', 'EMI', { size: 0.7 });
  const d1 = b.bridge('BR1', 24, 42, 0, { label: 'MB6S' });
  const cBulk = b.cap('C1', 36, 44, 90, 10e-6, 400, { charge: 0.9 });
  const smps = b.soic8('U1', 46, 39, 'LNK304');
  const mcu = b.soic8('U2', 63, 44, 'MCU');
  b.crystal('Y1', 63, 54, 0, '16MHz');
  b.seg7('DS1', 83, 48, 0, sim.errorCode ? 'E' : sim.meta.step, sim.errorCode ? '#ef4444' : '#22c55e');
  b.buzzer('BZ1', 93, 48, 0, sim.errorCode ? 0.9 : 0);

  const k1 = b.relay('K1', 55, 18, sim.heaterOn);
  const rh = b.powerRes('R_H', 82, 13, '1950W', sim.heaterOn ? 0.92 : p.fault === 'heater-open' ? 0.25 : 0);
  const qCirc = b.to220('Q1', 74, 29, 'BTA12', sim.circOn ? 0.45 : 0);
  const qDrain = b.to220('Q2', 89, 27, 'Z0107', sim.pumpJammed ? 0.95 : sim.drainOn ? 0.35 : 0);
  const jSens = b.header('J2', 11, 46, ['NTC', 'TB', 'AQ', 'GND']);

  const acFlow = p.running ? clamp(sim.mainsCurrentA / 8, 0.08, 1) : 0.03;
  b.net({ paths: [[jAc.p1, [14, jAc.p1[1]], [14, 16], f1.p1], [f1.p2, l1.p1]], v: 1, ac: true, flow: acFlow });
  b.net({ paths: [[l1.p2, [44, 16], [44, 22], k1.com], [[44, 16], [44, 10], [74, 10], [74, 23], qCirc[1]], [[74, 10], [89, 10], [89, 21], qDrain[1]]], v: 1, ac: true, flow: acFlow });
  b.net({ paths: [[jAc.p2, [14, jAc.p2[1]], [14, 32], [22.6, 32], [22.6, 44.8], d1.ac1]], v: 0.08, ac: true, flow: acFlow * 0.5, w: 0.9 });
  b.net({ paths: [[d1.pos, [19.8, 38], [36, 38], cBulk.p1], [[36, 38], [44, 38], smps[8]]], v: 1, flow: 0.14 });
  b.net({ paths: [[d1.neg, [28.2, 50], [36, 50], cBulk.p2]], v: 0, flow: 0.12 });
  b.net({ paths: [[k1.no, [67, 13], rh.p1]], v: sim.heaterOn ? 1 : 0.04, ac: sim.heaterOn, flow: sim.heaterOn ? 0.95 : 0 });
  b.net({ paths: [[mcu[7], [62.36, 22], [48, 22], k1.c1]], v: sim.heaterOn ? 0.45 : 0.02, flow: sim.heaterOn ? 0.25 : 0, w: 0.75 });
  b.net({ paths: [[mcu[8], [71.46, 34], qCirc[0]]], v: sim.circOn ? 0.55 : 0.02, ac: sim.circOn, flow: sim.circOn ? 0.3 : 0, w: 0.7 });
  b.net({ paths: [[mcu[6], [86.46, 33], qDrain[0]]], v: sim.drainOn ? 0.55 : 0.02, ac: sim.drainOn, flow: sim.drainOn ? 0.3 : 0, w: 0.7 });
  b.net({ paths: [[jSens[0], [18, 57], [59, 57], mcu[1]], [jSens[1], [16, 59], [60.5, 59], mcu[2]], [jSens[2], [14, 61], [62.3, 61], mcu[3]]], v: sim.leak ? 1 : 0.35, flow: 0.08, w: 0.75 });

  b.co(8, 22, 2, `230 V~ · ${sim.totalPowerW} W`, ORANGE, -30, -85);
  b.co(55, 18, 6, p.fault === 'heater-open' ? tr(lang, 'K1 · R_H coupée', 'K1 · مقطوع', 'K1 · open') : sim.heaterOn ? 'K1 ON · 1950 W' : 'K1 OFF', p.fault === 'heater-open' ? RED : sim.heaterOn ? AMBER : SKY, 0, -85);
  b.co(74, 29, 9, sim.circOn ? 'Q1 ON · 95 W' : 'Q1 OFF', sim.circOn ? GREEN : SKY, 25, -105);
  b.co(11, 46, 2, `NTC ${sim.ntcKOhm.toFixed(1)} kΩ · TB ${sim.turbidityV.toFixed(1)} V`, p.fault === 'ntc-drift' || p.fault === 'turbidity' ? RED : PINK, -10, 95);

  return sim.errorCode
    ? tr(lang, `Carte lave-vaisselle — Défaut ${sim.errorCode} signalé par DS1 et BZ1`, `لوحة الجلّاية — عطل ${sim.errorCode}`, `Dishwasher PCB — Fault ${sim.errorCode} flagged on DS1 & BZ1`)
    : tr(lang, 'Carte lave-vaisselle : SMPS LNK304, relais chauffage K1, triacs cyclage/vidange et capteurs NTC/Turbidité/Aquastop', 'لوحة الجلّاية: مزوّد LNK304، مرحّل السخّان، ترياك المضخات وحسّاسات العكارة وAquastop', 'Dishwasher PCB: LNK304 SMPS, K1 heater relay, wash/drain triacs and NTC/Turbidity/Aquastop inputs');
}

// ── 2) Réfrigérateur Inverter PCB ────────────────────────────────────────────
function buildFridgePcb(b: Pcb, p: FridgeSimParams, sim: ReturnType<typeof computeFridgeSim>, lang: Lang): string {
  const jAc = b.terminal('J1', 8, 24, 90, '230V~', ['L', 'N'], 'ac');
  const f1 = b.fuse('F1', 21, 18, 0);
  const rv = b.mov('RV1', 22, 30, 90, { label: '275V' });
  const d1 = b.bridge('BR1', 35, 22, 0, { label: 'GBU6' });
  const c1 = b.cap('C1', 47, 19, 90, 470e-6, 400, { charge: 0.92 });
  const c2 = b.cap('C2', 47, 34, 90, 470e-6, 400, { charge: 0.92 });
  b.heatsink(72, 22, 20, 6, sim.ipmHeat);
  const ipm = b.soic8('IPM1', 72, 22, 'IGBT×6');
  const jUvw = b.header('J_M', 91, 22, ['U', 'V', 'W']);
  const kDef = b.relay('K1', 32, 46, sim.defrostHeaterOn);
  const mcu = b.soic8('U2', 58, 46, 'MCU');
  b.crystal('Y1', 58, 56, 0, '20MHz');
  b.seg7('DS1', 82, 48, 0, sim.errorCode ? 'F' : sim.meta.step, sim.errorCode ? '#ef4444' : '#38bdf8');
  b.buzzer('BZ1', 93, 48, 0, sim.errorCode ? 0.9 : 0);
  const jNtc = b.header('J2', 11, 46, ['NF', 'NC', 'DF', 'GND']);

  const fFlow = sim.freqHz > 0 ? clamp(sim.freqHz / 110, 0.15, 1) : 0.04;
  b.net({ paths: [[jAc.p1, [14, jAc.p1[1]], [14, 18], f1.p1], [f1.p2, [33.6, 18], d1.ac1]], v: 1, ac: true, flow: fFlow });
  b.net({ paths: [[jAc.p2, [14, jAc.p2[1]], [14, 34], rv.p2], [[36.4, 24.8], [36.4, 34], [14, 34]]], v: 0.08, ac: true, flow: fFlow * 0.6, w: 0.9 });
  b.net({ paths: [[d1.pos, [47, 14], c1.p1], [[47, 14], [70, 14], ipm[8]]], v: 1, flow: fFlow });
  b.net({ paths: [[d1.neg, [39.2, 40], [47, 40], c2.p2], [[47, 40], [70, 40], ipm[1]]], v: 0, flow: fFlow * 0.7 });
  b.net({ paths: [[ipm[7], [88, 19], jUvw[0]], [ipm[6], [88, 22], jUvw[1]], [ipm[5], [88, 25], jUvw[2]]], v: 0.7, ac: true, flow: fFlow, w: 1 });
  b.net({ paths: [[mcu[8], [58, 30], [70, 30], ipm[2]], [mcu[7], [46, 46], kDef.c1]], v: sim.freqHz > 0 ? 0.6 : 0.1, ac: true, flow: fFlow * 0.5, w: 0.75 });
  b.net({ paths: [[jNtc[0], [18, 56], [54, 56], mcu[1]]], v: p.fault === 'ntc-fridge' ? 0 : 0.45, flow: 0.08, w: 0.75 });

  b.co(47, 19, 6, 'U_bus ≈ 325 V DC', SKY, -20, -90);
  b.co(72, 22, 11, p.fault === 'ipm-fault' ? 'IPM HS !' : `IPM · ${sim.freqHz} Hz SPWM`, p.fault === 'ipm-fault' || p.fault === 'compressor-lock' ? RED : sim.freqHz > 0 ? AMBER : SKY, 10, -105);
  b.co(32, 46, 6, sim.defrostHeaterOn ? 'K1 DEFROST ON' : 'K1 OFF', sim.defrostHeaterOn ? ORANGE : SKY, -40, 80);

  return sim.errorCode
    ? tr(lang, `Carte Inverter frigo — Défaut ${sim.errorCode} actif`, `لوحة الثلاجة الإنفرتر — عطل ${sim.errorCode}`, `Fridge Inverter PCB — Fault ${sim.errorCode} active`)
    : tr(lang, 'Carte Inverter frigo : redresseur 325 V DC, module IPM 6 IGBT triphasé (U/V/W) et relais dégivrage K1', 'لوحة الثلاجة: تقويم 325 V ووحدة IPM ثلاثية الأطوار ومرحّل إذابة الجليد', 'Fridge Inverter PCB: 325 V DC bus, 3-phase IPM (U/V/W) and defrost relay K1');
}

// ── 3) Micro-ondes PCB + étage HT ────────────────────────────────────────────
function buildMicroPcb(b: Pcb, p: MicroSimParams, sim: ReturnType<typeof computeMicroSim>, lang: Lang): string {
  const jAc = b.terminal('J1', 8, 22, 90, '230V~', ['L', 'N'], 'ac');
  const f1 = b.fuse('F1', 21, 16, 0, { blown: p.fault === 'hv-diode-short' });
  const kMag = b.relay('K1', 42, 18, sim.hvOn);
  const kGrl = b.relay('K2', 42, 36, sim.grillOn);
  const txMot = b.transformer('T1', 72, 22, 'MOT 2.1kV', sim.hvOn ? { color: '#fb923c', amount: 0.45 } : undefined);
  const cHv = b.cap('C_HV', 90, 20, 90, 1e-6, 400, { x2: true, charge: sim.hvOn ? 1 : 0, heat: p.fault === 'hv-fuse' ? 0.6 : 0 });
  const dHv = b.diode('D_HV', 90, 35, 90, { label: '12kV', glow: p.fault === 'hv-diode-short' ? { color: '#ef4444', amount: 0.9 } : undefined });
  const mcu = b.soic8('U2', 26, 46, 'MCU');
  b.seg7('DS1', 56, 50, 0, sim.errorCode ? 'E' : sim.meta.step, sim.errorCode ? '#ef4444' : '#f59e0b');
  b.buzzer('BZ1', 70, 50, 0, sim.errorCode ? 0.9 : 0);
  const qFan = b.to220('Q1', 84, 50, 'FAN', sim.fanOn ? 0.25 : 0);

  const flow = sim.hvOn || sim.grillOn ? 0.85 : 0.04;
  b.net({ paths: [[jAc.p1, [14, jAc.p1[1]], [14, 16], f1.p1], [f1.p2, [34, 16], kMag.com], [[34, 16], [34, 36], kGrl.com]], v: 1, ac: true, flow });
  b.net({ paths: [[kMag.no, [60, 13], txMot.p1]], v: sim.hvOn ? 1 : 0.05, ac: sim.hvOn, flow: sim.hvOn ? 0.95 : 0, w: 1.25 });
  b.net({ paths: [[txMot.s1, cHv.p1], [cHv.p2, dHv.p1]], v: sim.hvOn ? 1 : 0, ac: sim.hvOn, flow: sim.hvOn ? 0.9 : 0, w: 1.2 });
  b.net({ paths: [[mcu[8], [32, 22], kMag.c1], [mcu[7], [32, 38], kGrl.c1], [mcu[6], [81.46, 55], qFan[0]]], v: 0.45, flow: 0.2, w: 0.75 });

  b.co(8, 22, 2, `230 V~ · ${sim.totalPowerW} W`, ORANGE, -25, -85);
  b.co(72, 22, 10, sim.hvOn ? 'MOT 2100 V~ ON' : 'MOT OFF', p.fault === 'hv-diode-short' || p.fault === 'hv-fuse' ? RED : sim.hvOn ? AMBER : SKY, 0, -105);
  b.co(90, 20, 6, sim.hvOn ? '−4000 Vpk !' : '0 V', sim.hvOn ? RED : SKY, 10, 80);

  return sim.errorCode
    ? tr(lang, `Carte micro-ondes — Sécurité ${sim.errorCode} : haute tension neutralisée`, `لوحة الميكروويف — حماية ${sim.errorCode}`, `Microwave PCB — Safety ${sim.errorCode}: HV isolated`)
    : tr(lang, 'Carte micro-ondes : relais K1 (MOT 2100 V~), doubleur HT (C_HV + D_HV → −4 kV), relais gril K2 et ventilateur Q1', 'لوحة الميكروويف: مرحّل K1 ومضاعف الجهد العالي ومرحّل الشواية', 'Microwave PCB: K1 MOT relay, HV doubler (C_HV + D_HV → −4 kV), K2 grill relay and fan Q1');
}

// ── 4) Climatiseur Inverter PCB (groupe extérieur) ───────────────────────────
function buildAcPcb(b: Pcb, p: AcSimParams, sim: ReturnType<typeof computeAcSim>, lang: Lang): string {
  const jAc = b.terminal('J1', 8, 22, 90, '230V~', ['L', 'N'], 'ac');
  const f1 = b.fuse('F1', 21, 16, 0);
  const lPfc = b.inductor('L_PFC', 35, 16, 0, 'toroid', 'PFC', { size: 0.78 });
  const d1 = b.bridge('BR1', 24, 34, 0, { label: 'GBU8' });
  const c1 = b.cap('C1', 42, 34, 90, 560e-6, 400, { charge: 0.94 });
  const c2 = b.cap('C2', 52, 34, 90, 560e-6, 400, { charge: 0.94 });
  b.heatsink(74, 22, 20, 6, sim.ipmHeat);
  const ipm = b.soic8('IPM1', 74, 22, 'IGBT×6');
  const jUvw = b.header('J_C', 92, 22, ['U', 'V', 'W']);
  const k4v = b.relay('K1', 30, 50, sim.fourWayOn);
  const mcu = b.soic8('U2', 58, 50, 'MCU');
  b.seg7('DS1', 82, 50, 0, sim.errorCode ? 'P' : sim.meta.step, sim.errorCode ? '#ef4444' : '#22c55e');
  b.buzzer('BZ1', 93, 50, 0, sim.errorCode ? 0.9 : 0);
  const jComm = b.header('J_S', 11, 48, ['S', 'EXV', 'NTC', 'GND']);

  const fFlow = sim.compFreqHz > 0 ? clamp(sim.compFreqHz / 110, 0.15, 1) : 0.04;
  b.net({ paths: [[jAc.p1, [14, jAc.p1[1]], [14, 16], f1.p1], [f1.p2, lPfc.p1], [lPfc.p2, [35, 24], [22.6, 24], d1.ac1]], v: 1, ac: true, flow: fFlow });
  b.net({ paths: [[d1.pos, [42, 26], c1.p1], [c1.p1, [52, 26], c2.p1], [[52, 26], [70, 26], ipm[8]]], v: 1, flow: fFlow });
  b.net({ paths: [[d1.neg, [42, 42], c1.p2], [c1.p2, [52, 42], c2.p2]], v: 0, flow: fFlow * 0.7 });
  b.net({ paths: [[ipm[7], [89, 19], jUvw[0]], [ipm[6], [89, 22], jUvw[1]], [ipm[5], [89, 25], jUvw[2]]], v: 0.72, ac: true, flow: fFlow, w: 1 });
  b.net({ paths: [[mcu[8], [72, 34], ipm[2]], [mcu[7], [46, 50], k4v.c1]], v: sim.compFreqHz > 0 ? 0.65 : 0.08, ac: true, flow: fFlow * 0.5, w: 0.75 });
  b.net({ paths: [[jComm[0], [18, 58], [54, 58], mcu[1]]], v: p.fault === 'comm-error' ? 0 : 0.5, ac: true, flow: p.fault === 'comm-error' ? 0 : 0.2, w: 0.75 });

  b.co(47, 34, 6, 'PFC ≈ 370 V DC', SKY, -40, -100);
  b.co(74, 22, 11, p.fault === 'ipm-overcurrent' ? 'IPM P0 !' : `IPM · ${sim.compFreqHz} Hz`, sim.errorCode ? RED : sim.compFreqHz > 0 ? AMBER : SKY, 10, -105);
  b.co(30, 50, 6, sim.fourWayOn ? 'V4V ON (HEAT)' : 'V4V OFF (COOL)', sim.fourWayOn ? ORANGE : SKY, -30, 75);

  return sim.errorCode
    ? tr(lang, `Carte Inverter clim — Défaut ${sim.errorCode} signalé`, `لوحة المكيّف الإنفرتر — عطل ${sim.errorCode}`, `AC Inverter PCB — Fault ${sim.errorCode} active`)
    : tr(lang, 'Carte groupe extérieur : inductance PFC, bus 370 V DC, module IPM triphasé (U/V/W) et relais vanne 4 voies', 'لوحة الوحدة الخارجية: ملف PFC وناقل 370 V ووحدة IPM ومرحّل الصمّام الرباعي', 'Outdoor Inverter PCB: PFC choke, 370 V DC bus, 3-phase IPM (U/V/W) and 4-way valve relay');
}

export const DishwasherPcbView: React.FC<{ params: DishSimParams; sim: ReturnType<typeof computeDishSim>; lang: Lang }> = ({ params, sim, lang }) => (
  <PcbFrame lang={lang} build={(b) => buildDishPcb(b, params, sim, lang)} umax="325 V" tag="DISH·MAIN rev A · 230 V~" />
);

export const FridgePcbView: React.FC<{ params: FridgeSimParams; sim: ReturnType<typeof computeFridgeSim>; lang: Lang }> = ({ params, sim, lang }) => (
  <PcbFrame lang={lang} build={(b) => buildFridgePcb(b, params, sim, lang)} umax="325 V" tag="FRIDGE·IPM rev C · R600a" />
);

export const MicrowavePcbView: React.FC<{ params: MicroSimParams; sim: ReturnType<typeof computeMicroSim>; lang: Lang }> = ({ params, sim, lang }) => (
  <PcbFrame lang={lang} build={(b) => buildMicroPcb(b, params, sim, lang)} umax="4000 V" tag="MICRO·HV rev B · 2.45 GHz" />
);

export const AcPcbView: React.FC<{ params: AcSimParams; sim: ReturnType<typeof computeAcSim>; lang: Lang }> = ({ params, sim, lang }) => (
  <PcbFrame lang={lang} build={(b) => buildAcPcb(b, params, sim, lang)} umax="380 V" tag="AC·INV rev D · R32" />
);
