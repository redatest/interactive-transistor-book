import React from 'react';
import { Lang, tr } from '../types';
import { WashFaultId, WashSimParams, WashSimState } from '../data/realMachines';
import { Pcb, PcbFrame, clamp } from './pcb/PcbEngine';

interface Props {
  params: WashSimParams;
  sim: WashSimState;
  lang: Lang;
}

const PINK = '#f0abfc';
const AMBER = '#fcd34d';
const SKY = '#7dd3fc';
const ORANGE = '#fdba74';
const GREEN = '#86efac';
const RED = '#f87171';

function buildBoard(b: Pcb, p: WashSimParams, sim: WashSimState, lang: Lang): string {
  const fault: WashFaultId = p.fault;
  const live = p.running && p.doorClosed && fault !== 'door-lock';
  const acFlow = live ? clamp(sim.mainsCurrentA / 8, 0.08, 1) : 0.03;

  // ── 1) Entrée secteur 230 V~ + protection EMI ─────────────────────────────
  const jAc = b.terminal('J1', 8, 22, 90, '230V~', ['L', 'N'], 'ac');
  const f1 = b.fuse('F1', 21, 16, 0, { blown: false, glow: fault === 'triac-short' ? 0.85 : clamp(sim.mainsCurrentA / 10, 0, 0.35) });
  const rv1 = b.mov('RV1', 22, 27, 90, { label: '275V', color: '#0284c7' });
  const l1 = b.inductor('L1', 35, 16, 0, 'toroid', 'EMI', { size: 0.72 });
  const cX = b.cap('C1', 36, 27, 90, 220e-9, 275, { x2: true, charge: 0.7 });

  // ── 2) Alimentation basse tension SMPS (LNK304 / 325 V → 12 V / 5 V) ──────
  const d1 = b.bridge('BR1', 24, 42, 0, { label: 'MB6S', glow: live ? 0.15 : 0 });
  const cBulk = b.cap('C2', 36, 44, 90, 10e-6, 400, { charge: 0.9 });
  const uSmps = b.soic8('U1', 46, 39, 'LNK304');
  const tx = b.transformer('T1', 48, 52, 'SMPS');
  void tx;

  // ── 3) Cœur logique (MCU + quartz + afficheur + buzzer) ───────────────────
  const mcu = b.soic8('U2', 63, 44, 'MCU');
  b.crystal('Y1', 63, 54, 0, '16MHz');
  const dispChar = sim.errorCode ? 'E' : sim.phaseMeta.step;
  b.seg7('DS1', 83, 48, 0, dispChar, sim.errorCode ? '#ef4444' : '#22c55e');
  b.buzzer('BZ1', 93, 48, 0, sim.errorCode ? 0.9 : 0);

  // ── 4) Actionneurs de puissance 230 V~ (Relais chauffage + Triacs) ────────
  const k1 = b.relay('K1', 55, 18, sim.heaterOn);
  const rHeater = b.powerRes('R_H', 82, 13, '2000W', sim.heaterOn ? 0.92 : fault === 'heater-open' ? 0.25 : 0);

  b.heatsink(74, 29, 13, 5, sim.triacHeat);
  const qMot = b.to220('Q1', 74, 29, 'BTA16', sim.triacHeat);
  const qPump = b.to220('Q2', 89, 27, 'Z0107', sim.pumpHeat);
  const uOpto = b.dip4('OP1', 63, 30, 'MOC3021', sim.actualRpm > 0 ? { color: '#fbbf24', amount: 0.45 } : undefined);

  // ── 5) Connecteur capteurs & retours ──────────────────────────────────────
  const jSens = b.header('J2', 11, 46, ['NTC', 'PR', 'TA', 'GND']);

  // ── Routage principal 230 V~ (Phase L & Neutre N) ─────────────────────────
  b.net({ paths: [[jAc.p1, [14, jAc.p1[1]], [14, 16], f1.p1], [f1.p2, l1.p1]], v: 1, ac: true, flow: acFlow });
  b.net({ paths: [[l1.p2, [44, 16], [44, 22], k1.com], [[44, 16], [44, 10], [74, 10], [74, 23], qMot[1]], [[74, 10], [89, 10], [89, 21], qPump[1]]], v: 1, ac: true, flow: acFlow });
  // Neutre
  b.net({
    paths: [
      [jAc.p2, [14, jAc.p2[1]], [14, 30], rv1.p2],
      [[14, 30], [36, 30], cX.p2],
      [[25.4, 30], [25.4, 44.8], d1.ac2],
      [[22.6, 16], [22.6, 24.5], rv1.p1],
      [[36, 16], [36, 24.5], cX.p1],
      [[36, 22], [22.6, 22], [22.6, 44.8], d1.ac1],
    ],
    v: 0.08,
    ac: true,
    flow: acFlow * 0.6,
    w: 0.9,
  });

  // Bus DC 325 V → SMPS LNK304
  b.net({ paths: [[d1.pos, [19.8, 38], [36, 38], cBulk.p1], [[36, 38], [44, 38], uSmps[8]]], v: 1, flow: 0.14 });
  b.net({ paths: [[d1.neg, [28.2, 50], [36, 50], cBulk.p2]], v: 0, flow: 0.12 });

  // Relais K1 → Résistance chauffante 2000 W
  b.net({
    paths: [[k1.no, [67, 13], rHeater.p1]],
    v: sim.heaterOn ? 1 : 0.04,
    ac: sim.heaterOn,
    flow: sim.heaterOn ? 0.95 : 0,
    w: 1.25,
  });
  b.net({
    paths: [[rHeater.p2, [95, 13], [95, 20]]],
    v: sim.heaterOn ? 0.08 : 0,
    ac: sim.heaterOn,
    flow: sim.heaterOn ? 0.95 : 0,
    w: 1.0,
  });

  // MCU → Optotriac → Triac moteur Q1 (BTA16)
  b.net({
    paths: [[mcu[8], [61.1, 36], uOpto[2]], [uOpto[4], [69, 28.7], [71.46, 28.7], qMot[0]]],
    v: sim.actualRpm > 0 ? 0.6 : 0.05,
    ac: sim.actualRpm > 0,
    flow: sim.actualRpm > 0 ? 0.35 : 0,
    w: 0.75,
  });
  // MCU → Commande bobine relais K1
  b.net({
    paths: [[mcu[7], [62.36, 22], [48, 22], k1.c1]],
    v: sim.heaterOn ? 0.4 : 0.02,
    flow: sim.heaterOn ? 0.25 : 0,
    w: 0.75,
  });
  // MCU → Triac pompe Q2
  b.net({
    paths: [[mcu[6], [85, 41], [85, 31], [86.46, 31], qPump[0]]],
    v: sim.drainPumpOn ? 0.55 : 0.02,
    ac: sim.drainPumpOn,
    flow: sim.drainPumpOn ? 0.3 : 0,
    w: 0.7,
  });

  // Capteurs J2 → MCU
  b.net({
    paths: [[jSens[0], [18, jSens[0][1]], [18, 57], [59, 57], [59, 47], mcu[1]]],
    v: clamp(sim.ntcMeasuredTempC / 100, 0.1, 0.9),
    flow: 0.08,
    w: 0.75,
  });
  b.net({
    paths: [[jSens[1], [16, jSens[1][1]], [16, 59], [60.5, 59], [60.5, 47], mcu[2]]],
    v: clamp(p.waterLevelPct / 100, 0.08, 0.9),
    ac: true,
    flow: 0.06,
    w: 0.75,
  });
  b.net({
    paths: [[jSens[2], [14, jSens[2][1]], [14, 61], [62.3, 61], [62.3, 47], mcu[3]]],
    v: fault === 'tacho-open' ? 0 : clamp(sim.actualRpm / 1400, 0.04, 0.95),
    ac: fault !== 'tacho-open' && sim.actualRpm > 0,
    flow: fault !== 'tacho-open' && sim.actualRpm > 0 ? 0.18 : 0,
    w: 0.75,
  });
  b.net({
    paths: [[jSens[3], [11, 62], [64.9, 62], [64.9, 47], mcu[4]]],
    v: 0,
    flow: 0.04,
    w: 0.75,
  });

  // ── Callouts techniques en direct ─────────────────────────────────────────
  b.co(8, 22, 2, `230 V~ · ${sim.mainsCurrentA.toFixed(2)} A · ${sim.totalPowerW} W`, ORANGE, -30, -85);
  b.co(36, 44, 6, `U_bus ≈ 325 V DC`, SKY, -75, 70);
  b.co(
    55,
    18,
    6,
    fault === 'heater-open'
      ? tr(lang, 'K1 · R_H coupée !', 'K1 · السخّان مقطوع!', 'K1 · Heater open!')
      : sim.heaterOn
      ? tr(lang, 'K1 ON · 2000 W (~26 Ω)', 'K1 ON · 2000 W (~26 Ω)', 'K1 ON · 2000 W (~26 Ω)')
      : tr(lang, 'K1 OFF · 0 W', 'K1 OFF · 0 W', 'K1 OFF · 0 W'),
    fault === 'heater-open' ? RED : sim.heaterOn ? AMBER : SKY,
    0,
    -85
  );
  b.co(
    74,
    29,
    10,
    fault === 'triac-short'
      ? `BTA16 HS ! α = 0°`
      : `Q1 BTA16 · α = ${Math.round(sim.triacAngleDeg)}° · ${Math.round(sim.actualRpm)} rpm`,
    fault === 'triac-short' ? RED : sim.actualRpm > 0 ? AMBER : SKY,
    30,
    -115
  );
  b.co(
    89,
    27,
    6,
    sim.pumpJammed ? tr(lang, 'Q2 bloqué · 48 W !', 'Q2 محجوز · 48 W!', 'Q2 jammed · 48 W!') : sim.drainPumpOn ? 'Q2 ON · 30 W' : 'Q2 OFF',
    sim.pumpJammed ? RED : sim.drainPumpOn ? GREEN : SKY,
    60,
    -65
  );
  b.co(
    11,
    46,
    2,
    `NTC ${sim.ntcKOhm.toFixed(1)} kΩ · PR ${(sim.pressostatHz / 1000).toFixed(1)} kHz · TA ${sim.tachoHz.toFixed(0)} Hz`,
    fault === 'ntc-drift' || fault === 'tacho-open' ? RED : PINK,
    -20,
    95
  );

  if (sim.errorCode) {
    return tr(
      lang,
      `Carte principale lave-linge — Code ${sim.errorCode} actif : buzzer BZ1 et afficheur DS1 signalent la panne`,
      `اللوحة الرئيسية للغسّالة — الخطأ ${sim.errorCode} نشط: يصدر الجرس BZ1 والشاشة DS1 تنبيهاً`,
      `Washing machine mainboard — Fault ${sim.errorCode} active: buzzer BZ1 and display DS1 alert the user`
    );
  }
  return tr(
    lang,
    `Carte principale lave-linge : phase ${sim.phaseMeta.label.fr} · SMPS LNK304 · relais chauffage K1 · triac moteur BTA16`,
    `اللوحة الرئيسية للغسّالة: مرحلة ${sim.phaseMeta.label.ar} · مزوّد LNK304 · مرحّل السخّان K1 · ترياك المحرّك BTA16`,
    `Washing machine mainboard: ${sim.phaseMeta.label.en} phase · LNK304 SMPS · K1 heater relay · BTA16 motor triac`
  );
}

export const WashingMachinePcbView: React.FC<Props> = ({ params, sim, lang }) => (
  <PcbFrame
    lang={lang}
    build={(b) => buildBoard(b, params, sim, lang)}
    umax="325 V"
    tag="WASH·MAIN rev B · 230 V~"
  />
);
