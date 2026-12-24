import { WashSimParams, WashSimState } from './realMachines';
import {
  AcSimParams,
  DishSimParams,
  FridgeSimParams,
  MicroSimParams,
  UpsSimParams,
  WeldSimParams,
  computeAcSim,
  computeDishSim,
  computeFridgeSim,
  computeMicroSim,
  computeUpsSim,
  computeWeldSim,
} from './appliancesSim';
import { Pcb2DSpec } from '../components/pcb/AppliancePcb2D';

// ─────────────────────────────────────────────────────────────────────────────
// M-01 : Lave-linge (WASH·MAIN)
// ─────────────────────────────────────────────────────────────────────────────
export function buildWashPcb2DSpec(p: WashSimParams, sim: WashSimState): Pcb2DSpec {
  const doorLocked = p.doorClosed && p.fault !== 'door-lock';
  const valveOn = p.running && doorLocked && p.phase === 'fill' && p.waterLevelPct < 92;
  const live = p.running && doorLocked;

  return {
    boardCode: 'WASH·MAIN-2D',
    rev: 'rev C',
    voltageClass: '230 V~ / 325 V DC',
    title: {
      fr: 'Plan PCB 2D — Lave-linge à tambour',
      ar: 'مخطّط 2D — لوحة الغسّالة',
      en: '2D PCB Blueprint — Washing Machine',
    },
    statusText: sim.errorCode
      ? `FAULT ${sim.errorCode} · ${sim.totalPowerW} W`
      : `PHASE ${sim.phaseMeta.step} · ${Math.round(sim.actualRpm)} RPM · ${sim.totalPowerW} W`,
    errorCode: sim.errorCode,
    isolations: [
      { x1: 28, y1: 318, x2: 972, y2: 318, label: 'ISO GALVANIQUE 230V~ / 5V' },
    ],
    zones: [
      {
        id: 'emi',
        title: '230V~ / FILTRE EMI',
        subtitle: 'J1 · F1 · RV1 · L1 · C1',
        color: '#fb923c',
        x: 34,
        y: 36,
        w: 256,
        h: 264,
        state: p.fault === 'triac-short' ? 'fault' : 'live',
        parts: [
          { id: 'j1', ref: 'J1', label: '230V~ L/N', kind: 'terminal', x: 84, y: 112, active: true },
          { id: 'f1', ref: 'F1', label: '10A T', kind: 'fuse', x: 186, y: 112, active: live, fault: false, value: `${sim.mainsCurrentA.toFixed(1)} A` },
          { id: 'rv1', ref: 'RV1', label: 'MOV 275V', kind: 'mov', x: 114, y: 222, active: true },
          { id: 'l1', ref: 'L1', label: 'Filtre EMI', kind: 'inductor', x: 224, y: 222, active: live },
        ],
      },
      {
        id: 'heater',
        title: 'CHAUFFAGE 2000 W',
        subtitle: 'K1 · R_H (26 Ω) · LD0',
        color: '#f59e0b',
        x: 310,
        y: 36,
        w: 310,
        h: 118,
        state: p.fault === 'heater-open' ? 'fault' : sim.heaterOn ? 'on' : 'off',
        badge: sim.heaterOn ? 'ON' : undefined,
        parts: [
          { id: 'k1', ref: 'K1', label: 'Relais 16A', kind: 'relay', x: 376, y: 98, active: sim.heaterOn, fault: p.fault === 'heater-open' },
          { id: 'rh', ref: 'R_H', label: '2000 W', kind: 'heater', x: 492, y: 98, active: sim.heaterOn, fault: p.fault === 'heater-open', value: `${Math.round(p.waterTempC)}°C` },
          { id: 'ld0', ref: 'LD0', label: 'Témoin', kind: 'led', x: 582, y: 98, active: sim.heaterOn || p.fault === 'heater-open', fault: p.fault === 'heater-open', accent: '#f59e0b' },
        ],
      },
      {
        id: 'motor',
        title: 'VARIATEUR MOTEUR',
        subtitle: 'OP1 · Q1 BTA16 · LD1',
        color: '#eab308',
        x: 310,
        y: 168,
        w: 270,
        h: 132,
        state: p.fault === 'triac-short' ? 'fault' : sim.actualRpm > 0 ? 'on' : 'off',
        badge: p.fault === 'triac-short' ? 'SHORT' : `${Math.round(sim.triacAngleDeg)}°`,
        parts: [
          { id: 'op1', ref: 'OP1', label: 'MOC3021', kind: 'opto', x: 374, y: 234, active: sim.actualRpm > 0 },
          { id: 'q1', ref: 'Q1', label: 'BTA16', kind: 'triac', x: 472, y: 234, active: sim.actualRpm > 0, fault: p.fault === 'triac-short', value: `${Math.round(sim.actualRpm)} rpm` },
          { id: 'ld1', ref: 'LD1', label: 'RUN', kind: 'led', x: 544, y: 234, active: sim.actualRpm > 0, accent: '#eab308' },
        ],
      },
      {
        id: 'pump',
        title: 'POMPE VIDANGE',
        subtitle: 'Q2 Z0107 · 30 W',
        color: '#22c55e',
        x: 640,
        y: 36,
        w: 158,
        h: 122,
        state: sim.pumpJammed ? 'fault' : sim.drainPumpOn ? 'on' : 'off',
        parts: [
          { id: 'q2', ref: 'Q2', label: 'Z0107', kind: 'triac', x: 690, y: 100, active: sim.drainPumpOn, fault: sim.pumpJammed },
          { id: 'ld2', ref: 'LD2', label: 'VID.', kind: 'led', x: 760, y: 100, active: sim.drainPumpOn || sim.pumpJammed, fault: sim.pumpJammed, accent: '#22c55e' },
        ],
      },
      {
        id: 'valve',
        title: 'ÉLECTROVANNE',
        subtitle: 'Q4 · EV1 (8 W)',
        color: '#38bdf8',
        x: 814,
        y: 36,
        w: 154,
        h: 122,
        state: valveOn ? 'on' : 'off',
        parts: [
          { id: 'q4', ref: 'Q4', label: 'Triac EV1', kind: 'triac', x: 862, y: 100, active: valveOn },
          { id: 'ld4', ref: 'LD4', label: 'EAU', kind: 'led', x: 932, y: 100, active: valveOn, accent: '#38bdf8' },
        ],
      },
      {
        id: 'door',
        title: 'SÉCURITÉ HUBLOT (PTC)',
        subtitle: 'Q3 · Bilame verrouillage',
        color: '#f87171',
        x: 600,
        y: 168,
        w: 368,
        h: 132,
        state: p.fault === 'door-lock' ? 'fault' : doorLocked ? 'on' : 'safe',
        badge: doorLocked ? 'LOCK' : 'OPEN',
        parts: [
          { id: 'q3', ref: 'Q3', label: 'Triac PTC', kind: 'triac', x: 678, y: 234, active: doorLocked, fault: p.fault === 'door-lock' },
          { id: 'ptc', ref: 'LOCK', label: 'Hublot', kind: 'door', x: 800, y: 234, active: doorLocked, fault: p.fault === 'door-lock' },
          { id: 'ld3', ref: 'LD3', label: 'SÉC.', kind: 'led', x: 904, y: 234, active: doorLocked || p.fault === 'door-lock', fault: p.fault === 'door-lock', accent: '#f97316' },
        ],
      },
      {
        id: 'sensors',
        title: 'BUS CAPTEURS',
        subtitle: 'J2 (NTC · PR · TA)',
        color: '#f0abfc',
        x: 34,
        y: 336,
        w: 228,
        h: 170,
        state: p.fault === 'ntc-drift' || p.fault === 'tacho-open' ? 'fault' : 'live',
        parts: [
          { id: 'j2', ref: 'J2', label: 'Connecteur', kind: 'connector', x: 92, y: 420, active: true },
          { id: 'ntc', ref: 'NTC', label: `${sim.ntcKOhm.toFixed(1)} kΩ`, kind: 'sensor', x: 196, y: 392, active: true, fault: p.fault === 'ntc-drift', value: `${Math.round(sim.ntcMeasuredTempC)}°C` },
          { id: 'ta', ref: 'TA', label: `${sim.tachoHz.toFixed(0)} Hz`, kind: 'sensor', x: 196, y: 462, active: sim.actualRpm > 0, fault: p.fault === 'tacho-open' },
        ],
      },
      {
        id: 'smps',
        title: 'ALIMENTATION SMPS',
        subtitle: 'BR1 · C2 · U1 LNK304 · L2',
        color: '#38bdf8',
        x: 280,
        y: 336,
        w: 294,
        h: 170,
        state: 'live',
        parts: [
          { id: 'br1', ref: 'BR1', label: 'MB6S', kind: 'bridge', x: 332, y: 420, active: true },
          { id: 'c2', ref: 'C2', label: '10µF/400V', kind: 'cap', x: 406, y: 420, active: true, value: '325 V' },
          { id: 'u1', ref: 'U1', label: 'LNK304', kind: 'smps', x: 478, y: 420, active: true, value: '12V/5V' },
          { id: 'l2', ref: 'L2', label: '1 mH', kind: 'inductor', x: 538, y: 420, active: true },
        ],
      },
      {
        id: 'mcu',
        title: 'MCU / IHM / ALARMES',
        subtitle: 'U2 · Y1 16 MHz · DS1 · BZ1',
        color: '#818cf8',
        x: 592,
        y: 336,
        w: 376,
        h: 170,
        state: sim.errorCode ? 'fault' : 'live',
        parts: [
          { id: 'u2', ref: 'U2', label: 'MCU 5V', kind: 'mcu', x: 676, y: 420, active: true, fault: Boolean(sim.errorCode) },
          { id: 'ds1', ref: 'DS1', label: 'Afficheur', kind: 'display', x: 794, y: 420, active: true, fault: Boolean(sim.errorCode), value: sim.errorCode ? 'E!' : `P${sim.phaseMeta.step}`, accent: '#22c55e' },
          { id: 'bz1', ref: 'BZ1', label: 'Buzzer', kind: 'buzzer', x: 904, y: 420, active: Boolean(sim.errorCode), fault: Boolean(sim.errorCode) },
        ],
      },
    ],
    traces: [
      { id: 't-ac-h', points: [[246, 112], [354, 112]], kind: 'ac', active: live, dots: ['start'] },
      { id: 't-ac-m', points: [[290, 112], [298, 112], [298, 234], [354, 234]], kind: 'ac', active: live, dots: ['start'] },
      { id: 't-ac-pv', points: [[298, 112], [298, 30], [690, 30], [690, 36]], kind: 'ac', active: sim.drainPumpOn },
      { id: 't-ac-v', points: [[690, 30], [862, 30], [862, 36]], kind: 'ac', active: valveOn },
      { id: 't-ac-smps', points: [[224, 248], [224, 308], [332, 308], [332, 404]], kind: 'ac', active: true, label: '230V~', labelPos: [272, 308] },
      { id: 't-hv', points: [[349, 420], [394, 420]], kind: 'hv-dc', active: true },
      { id: 't-5v', points: [[560, 420], [656, 420]], kind: 'lv-dc', active: true, label: '5V DC', labelPos: [586, 412] },
      { id: 't-cmd-m', points: [[656, 398], [620, 398], [620, 308], [472, 308], [472, 252]], kind: 'pwm', active: sim.actualRpm > 0, fault: p.fault === 'triac-short' },
      { id: 't-cmd-h', points: [[676, 398], [676, 326], [302, 326], [302, 132], [354, 132]], kind: 'pwm', active: sim.heaterOn, fault: p.fault === 'heater-open' },
      { id: 't-sens', points: [[212, 444], [268, 444], [268, 514], [676, 514], [676, 439]], kind: 'sensor', active: true, fault: p.fault === 'ntc-drift' || p.fault === 'tacho-open', label: 'NTC/PR/TA', labelPos: [446, 514] },
      { id: 't-door', points: [[800, 252], [800, 336]], kind: 'pwm', active: doorLocked, fault: p.fault === 'door-lock' },
    ],
    testPoints: [
      { id: 'tp1', ref: 'TP1', x: 136, y: 112, reading: `230 V~ · ${sim.mainsCurrentA.toFixed(2)} A`, expected: '220–240 V~', kind: 'ac', note: { fr: 'Entrée secteur après fusible F1', ar: 'دخل الشبكة بعد المصهر F1', en: 'Mains supply after fuse F1' } },
      { id: 'tp2', ref: 'TP2', x: 406, y: 378, reading: '325 V DC', expected: '315–335 V DC', kind: 'hv-dc', note: { fr: 'Bus HT continu redressé sur C2', ar: 'ناقل الجهد العالي على المكثّف C2', en: 'Rectified HV DC bus on C2' } },
      { id: 'tp3', ref: 'TP3', x: 583, y: 420, reading: '5.02 V DC', expected: '4.9–5.1 V DC', kind: 'lv-dc', note: { fr: 'Alimentation logique stable du MCU', ar: 'تغذية المعالج 5 V مستقرة', en: 'Regulated 5 V MCU rail' } },
      { id: 'tp4', ref: 'TP4', x: 472, y: 192, reading: p.fault === 'triac-short' ? 'SHORT 0°' : `α = ${Math.round(sim.triacAngleDeg)}°`, expected: '40°–145°', kind: p.fault === 'triac-short' ? 'fault' : 'pwm', note: { fr: 'Commande phase du triac moteur Q1', ar: 'زاوية قدح ترياك المحرّك Q1', en: 'Triac Q1 phase firing angle' } },
      { id: 'tp5', ref: 'TP5', x: 242, y: 392, reading: `${sim.ntcKOhm.toFixed(1)} kΩ`, expected: '4–12 kΩ (selon °C)', kind: p.fault === 'ntc-drift' ? 'fault' : 'sensor', note: { fr: 'Retour sonde NTC température d’eau', ar: 'قراءة حسّاس الحرارة NTC', en: 'NTC water temperature probe' } },
    ],
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// M-02 : Lave-vaisselle (DISH·MAIN)
// ─────────────────────────────────────────────────────────────────────────────
export function buildDishPcb2DSpec(p: DishSimParams, sim: ReturnType<typeof computeDishSim>): Pcb2DSpec {
  const doorOk = p.doorClosed && p.fault !== 'door-switch';
  return {
    boardCode: 'DISH·MAIN-2D',
    rev: 'rev B',
    voltageClass: '230 V~ / 325 V DC',
    title: {
      fr: 'Plan PCB 2D — Lave-vaisselle',
      ar: 'مخطّط 2D — لوحة الجلّاية',
      en: '2D PCB Blueprint — Dishwasher',
    },
    statusText: sim.errorCode ? `FAULT ${sim.errorCode} · ${sim.totalPowerW} W` : `PHASE ${sim.meta.step} · ${Math.round(p.waterTempC)}°C · ${sim.totalPowerW} W`,
    errorCode: sim.errorCode,
    isolations: [{ x1: 28, y1: 318, x2: 972, y2: 318, label: 'ISO GALVANIQUE 230V~ / 5V' }],
    zones: [
      {
        id: 'emi', title: '230V~ / EMI', subtitle: 'J1 · F1 · RV1 · L1', color: '#fb923c', x: 34, y: 36, w: 256, h: 264, state: 'live',
        parts: [
          { id: 'j1', ref: 'J1', label: '230V~ L/N', kind: 'terminal', x: 84, y: 112, active: true },
          { id: 'f1', ref: 'F1', label: '10A T', kind: 'fuse', x: 186, y: 112, active: p.running, value: `${sim.mainsCurrentA.toFixed(1)} A` },
          { id: 'rv1', ref: 'RV1', label: 'MOV 275V', kind: 'mov', x: 114, y: 222, active: true },
          { id: 'l1', ref: 'L1', label: 'Filtre EMI', kind: 'inductor', x: 224, y: 222, active: p.running },
        ],
      },
      {
        id: 'heater', title: 'TUNNEL CHAUFFANT', subtitle: 'K1 · R_H 1950 W · LD0', color: '#f59e0b', x: 310, y: 36, w: 310, h: 118, state: p.fault === 'heater-open' ? 'fault' : sim.heaterOn ? 'on' : 'off',
        parts: [
          { id: 'k1', ref: 'K1', label: 'Relais 16A', kind: 'relay', x: 378, y: 98, active: sim.heaterOn, fault: p.fault === 'heater-open' },
          { id: 'rh', ref: 'R_H', label: '1950 W', kind: 'heater', x: 492, y: 98, active: sim.heaterOn, fault: p.fault === 'heater-open', value: `${Math.round(p.waterTempC)}°C` },
          { id: 'ld0', ref: 'LD0', label: 'CHAUFF.', kind: 'led', x: 580, y: 98, active: sim.heaterOn, accent: '#f59e0b' },
        ],
      },
      {
        id: 'circ', title: 'POMPE DE CYCLAGE', subtitle: 'OP1 · Q1 BTA12 · 95 W', color: '#22c55e', x: 310, y: 168, w: 266, h: 132, state: sim.circOn ? 'on' : 'off',
        parts: [
          { id: 'op1', ref: 'OP1', label: 'MOC3021', kind: 'opto', x: 372, y: 234, active: sim.circOn },
          { id: 'q1', ref: 'Q1', label: 'BTA12', kind: 'triac', x: 470, y: 234, active: sim.circOn, value: `${sim.armRpm} rpm` },
          { id: 'ld1', ref: 'LD1', label: 'BRAS', kind: 'led', x: 540, y: 234, active: sim.circOn, accent: '#22c55e' },
        ],
      },
      {
        id: 'drain', title: 'VIDANGE', subtitle: 'Q2 Z0107 · 30 W', color: '#eab308', x: 640, y: 36, w: 158, h: 122, state: sim.pumpJammed ? 'fault' : sim.drainOn ? 'on' : 'off',
        parts: [
          { id: 'q2', ref: 'Q2', label: 'Z0107', kind: 'triac', x: 690, y: 100, active: sim.drainOn, fault: sim.pumpJammed },
          { id: 'ld2', ref: 'LD2', label: 'POMPE', kind: 'led', x: 760, y: 100, active: sim.drainOn || sim.pumpJammed, fault: sim.pumpJammed, accent: '#eab308' },
        ],
      },
      {
        id: 'aquastop', title: 'AQUASTOP', subtitle: 'Q3 · Vanne fuite', color: '#38bdf8', x: 814, y: 36, w: 154, h: 122, state: sim.leak ? 'fault' : sim.inletOn ? 'on' : 'off',
        parts: [
          { id: 'q3', ref: 'Q3', label: 'AQ1', kind: 'triac', x: 862, y: 100, active: sim.inletOn, fault: sim.leak },
          { id: 'ld3', ref: 'LD3', label: 'FUITE', kind: 'led', x: 932, y: 100, active: sim.inletOn || sim.leak, fault: sim.leak, accent: '#38bdf8' },
        ],
      },
      {
        id: 'door', title: 'MICRO-CONTACT PORTE', subtitle: 'J_DR · SW1 · LD4', color: '#f87171', x: 596, y: 168, w: 372, h: 132, state: p.fault === 'door-switch' ? 'fault' : doorOk ? 'on' : 'safe',
        parts: [
          { id: 'jdr', ref: 'J_DR', label: 'Connecteur', kind: 'connector', x: 670, y: 234, active: doorOk },
          { id: 'sw1', ref: 'SW1', label: 'Porte', kind: 'door', x: 794, y: 234, active: doorOk, fault: p.fault === 'door-switch' },
          { id: 'ld4', ref: 'LD4', label: 'SÉC.', kind: 'led', x: 904, y: 234, active: doorOk, fault: p.fault === 'door-switch', accent: '#f97316' },
        ],
      },
      {
        id: 'sensors', title: 'CAPTEURS & FLOTTEUR', subtitle: 'J2 (NTC · TB · FL)', color: '#f0abfc', x: 34, y: 336, w: 230, h: 170, state: p.fault === 'ntc-drift' || p.fault === 'turbidity' || sim.leak ? 'fault' : 'live',
        parts: [
          { id: 'j2', ref: 'J2', label: 'Bus', kind: 'connector', x: 88, y: 420, active: true },
          { id: 'tb', ref: 'TB', label: `${sim.turbidityV.toFixed(1)} V`, kind: 'sensor', x: 196, y: 392, active: true, fault: p.fault === 'turbidity' },
          { id: 'fl', ref: 'FL', label: sim.leak ? 'FUITE!' : 'SEC', kind: 'sensor', x: 196, y: 462, active: true, fault: sim.leak },
        ],
      },
      {
        id: 'smps', title: 'ALIMENTATION SMPS', subtitle: 'BR1 · C2 · U1 LNK304', color: '#38bdf8', x: 280, y: 336, w: 294, h: 170, state: 'live',
        parts: [
          { id: 'br1', ref: 'BR1', label: 'MB6S', kind: 'bridge', x: 332, y: 420, active: true },
          { id: 'c2', ref: 'C2', label: '10µF/400V', kind: 'cap', x: 406, y: 420, active: true, value: '325 V' },
          { id: 'u1', ref: 'U1', label: 'LNK304', kind: 'smps', x: 478, y: 420, active: true },
          { id: 'l2', ref: 'L2', label: '1 mH', kind: 'inductor', x: 538, y: 420, active: true },
        ],
      },
      {
        id: 'mcu', title: 'MCU & IHM', subtitle: 'U2 · Y1 16 MHz · DS1 · BZ1', color: '#818cf8', x: 592, y: 336, w: 376, h: 170, state: sim.errorCode ? 'fault' : 'live',
        parts: [
          { id: 'u2', ref: 'U2', label: 'MCU 5V', kind: 'mcu', x: 676, y: 420, active: true, fault: Boolean(sim.errorCode) },
          { id: 'ds1', ref: 'DS1', label: 'Code', kind: 'display', x: 794, y: 420, active: true, fault: Boolean(sim.errorCode), value: sim.errorCode ? 'E!' : `P${sim.meta.step}`, accent: '#22c55e' },
          { id: 'bz1', ref: 'BZ1', label: 'Buzzer', kind: 'buzzer', x: 904, y: 420, active: Boolean(sim.errorCode), fault: Boolean(sim.errorCode) },
        ],
      },
    ],
    traces: [
      { id: 'd-ac1', points: [[246, 112], [356, 112]], kind: 'ac', active: doorOk && p.running },
      { id: 'd-ac2', points: [[290, 112], [298, 112], [298, 234], [352, 234]], kind: 'ac', active: sim.circOn },
      { id: 'd-ac3', points: [[224, 248], [224, 308], [332, 308], [332, 404]], kind: 'ac', active: true },
      { id: 'd-hv', points: [[349, 420], [394, 420]], kind: 'hv-dc', active: true },
      { id: 'd-5v', points: [[560, 420], [656, 420]], kind: 'lv-dc', active: true, label: '5V DC', labelPos: [586, 412] },
      { id: 'd-sens', points: [[212, 444], [268, 444], [268, 514], [676, 514], [676, 439]], kind: 'sensor', active: true, fault: p.fault === 'turbidity' || p.fault === 'ntc-drift' || sim.leak, label: 'NTC/TB/FL', labelPos: [446, 514] },
      { id: 'd-cmd', points: [[676, 398], [676, 326], [470, 326], [470, 252]], kind: 'pwm', active: sim.circOn },
    ],
    testPoints: [
      { id: 'tp1', ref: 'TP1', x: 136, y: 112, reading: `230 V~ · ${sim.mainsCurrentA.toFixed(2)} A`, expected: '220–240 V~', kind: 'ac', note: { fr: 'Arrivée secteur protégée par F1', ar: 'دخل 230 V المحمي بـ F1', en: 'Fused mains input rail' } },
      { id: 'tp2', ref: 'TP2', x: 406, y: 378, reading: '325 V DC', expected: '315–335 V DC', kind: 'hv-dc', note: { fr: 'Bus continu redressé SMPS', ar: 'ناقل 325 V DC لمزوّد SMPS', en: 'SMPS rectified HV DC bus' } },
      { id: 'tp3', ref: 'TP3', x: 242, y: 392, reading: `${sim.turbidityV.toFixed(2)} V`, expected: '0.6–4.5 V', kind: p.fault === 'turbidity' ? 'fault' : 'sensor', note: { fr: 'Capteur optique de turbidité TB', ar: 'حسّاس عكارة الماء TB', en: 'Optical turbidity voltage TB' } },
      { id: 'tp4', ref: 'TP4', x: 583, y: 420, reading: '5.00 V DC', expected: '4.9–5.1 V DC', kind: 'lv-dc', note: { fr: 'Rail logique MCU 5 V', ar: 'جهد المعالج 5 V', en: 'MCU 5 V logic rail' } },
    ],
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// M-03 : Réfrigérateur Inverter (FRIDGE·IPM)
// ─────────────────────────────────────────────────────────────────────────────
export function buildFridgePcb2DSpec(p: FridgeSimParams, sim: ReturnType<typeof computeFridgeSim>): Pcb2DSpec {
  return {
    boardCode: 'FRIDGE·IPM-2D',
    rev: 'rev D',
    voltageClass: '230 V~ / 325 V DC',
    title: {
      fr: 'Plan PCB 2D — Réfrigérateur Inverter R600a',
      ar: 'مخطّط 2D — لوحة الثلاجة الإنفرتر',
      en: '2D PCB Blueprint — Inverter Fridge',
    },
    statusText: sim.errorCode ? `FAULT ${sim.errorCode}` : `${sim.freqHz} Hz SPWM · ${sim.totalPowerW} W`,
    errorCode: sim.errorCode,
    isolations: [{ x1: 28, y1: 318, x2: 972, y2: 318, label: 'ISO 325V DC / 12V·5V' }],
    zones: [
      {
        id: 'emi', title: '230V~ / REDRESSEMENT', subtitle: 'J1 · F1 · RV1 · BR1', color: '#fb923c', x: 34, y: 36, w: 300, h: 264, state: 'live',
        parts: [
          { id: 'j1', ref: 'J1', label: '230V~', kind: 'terminal', x: 84, y: 120, active: true },
          { id: 'f1', ref: 'F1', label: '6.3A T', kind: 'fuse', x: 184, y: 120, active: true },
          { id: 'rv1', ref: 'RV1', label: 'MOV 275V', kind: 'mov', x: 124, y: 226, active: true },
          { id: 'br1', ref: 'BR1', label: 'GBU6', kind: 'bridge', x: 256, y: 226, active: true },
        ],
      },
      {
        id: 'bus', title: 'BUS 325 V DC', subtitle: 'C1 + C2 · 470 µF / 400 V', color: '#38bdf8', x: 356, y: 36, w: 196, h: 264, state: 'live',
        parts: [
          { id: 'c1', ref: 'C1', label: '470µF', kind: 'cap', x: 416, y: 168, active: true, value: '325 V' },
          { id: 'c2', ref: 'C2', label: '470µF', kind: 'cap', x: 492, y: 168, active: true, value: '400 V' },
        ],
      },
      {
        id: 'ipm', title: 'ONDULEUR IPM BLDC 3~', subtitle: 'OP1 · IGBT×6 → U / V / W', color: '#eab308', x: 574, y: 36, w: 394, h: 264, state: p.fault === 'ipm-fault' || p.fault === 'compressor-lock' ? 'fault' : sim.freqHz > 0 ? 'on' : 'off', badge: `${sim.freqHz} Hz`,
        parts: [
          { id: 'op1', ref: 'OP1', label: 'PC817', kind: 'opto', x: 634, y: 168, active: sim.freqHz > 0 },
          { id: 'igbt', ref: 'IPM1', label: '6× IGBT', kind: 'igbt', x: 758, y: 168, active: sim.freqHz > 0, fault: p.fault === 'ipm-fault' || p.fault === 'compressor-lock', value: `${sim.compPowerW} W` },
          { id: 'jm', ref: 'J_M', label: 'U / V / W', kind: 'connector', x: 898, y: 168, active: sim.freqHz > 0 },
        ],
      },
      {
        id: 'sensors', title: 'SONDES NTC', subtitle: 'J2 (NF / NC / DF)', color: '#f0abfc', x: 34, y: 336, w: 210, h: 170, state: p.fault === 'ntc-fridge' ? 'fault' : 'live',
        parts: [
          { id: 'nf', ref: 'NF', label: `+${p.fridgeTempC.toFixed(1)}°C`, kind: 'sensor', x: 96, y: 420, active: true, fault: p.fault === 'ntc-fridge' },
          { id: 'nc', ref: 'NC', label: `${p.freezerTempC.toFixed(1)}°C`, kind: 'sensor', x: 184, y: 420, active: true },
        ],
      },
      {
        id: 'defrost', title: 'DÉGIVRAGE', subtitle: 'K1 → 210 W', color: '#f59e0b', x: 260, y: 336, w: 174, h: 170, state: p.fault === 'defrost-heater' ? 'fault' : sim.defrostHeaterOn ? 'on' : 'off',
        parts: [
          { id: 'k1', ref: 'K1', label: 'Relais', kind: 'relay', x: 348, y: 420, active: sim.defrostHeaterOn, fault: p.fault === 'defrost-heater', value: sim.defrostHeaterOn ? '210 W' : 'OFF' },
        ],
      },
      {
        id: 'fan', title: 'VENTIL. EVAP.', subtitle: 'J_FN · 12 V DC', color: '#22c55e', x: 450, y: 336, w: 132, h: 170, state: p.fault === 'fan-jam' ? 'fault' : sim.fanOn ? 'on' : 'off',
        parts: [
          { id: 'fn', ref: 'FAN', label: '12 V DC', kind: 'fan', x: 516, y: 420, active: sim.fanOn, fault: p.fault === 'fan-jam' },
        ],
      },
      {
        id: 'door', title: 'PORTE & LED', subtitle: 'J_DR', color: '#f87171', x: 598, y: 336, w: 120, h: 170, state: p.doorClosed ? 'safe' : 'on',
        parts: [
          { id: 'dr', ref: 'SW', label: 'LED', kind: 'door', x: 658, y: 420, active: !p.doorClosed },
        ],
      },
      {
        id: 'mcu', title: 'MCU INVERTER', subtitle: 'U2 · DS1 · BZ1', color: '#818cf8', x: 734, y: 336, w: 234, h: 170, state: sim.errorCode ? 'fault' : 'live',
        parts: [
          { id: 'u2', ref: 'U2', label: 'MCU PID', kind: 'mcu', x: 794, y: 420, active: true, fault: Boolean(sim.errorCode) },
          { id: 'ds1', ref: 'DS1', label: 'Code', kind: 'display', x: 882, y: 420, active: true, fault: Boolean(sim.errorCode), value: sim.errorCode ? 'F!' : `${sim.meta.step}`, accent: '#38bdf8' },
        ],
      },
    ],
    traces: [
      { id: 'f-ac', points: [[273, 226], [344, 226], [344, 168], [402, 168]], kind: 'hv-dc', active: true, label: '325V DC', labelPos: [344, 152] },
      { id: 'f-bus', points: [[506, 168], [615, 168]], kind: 'hv-dc', active: sim.freqHz > 0 },
      { id: 'f-uvw', points: [[774, 168], [882, 168]], kind: 'ac', active: sim.freqHz > 0, fault: p.fault === 'compressor-lock', label: 'U/V/W', labelPos: [828, 152] },
      { id: 'f-cmd', points: [[794, 400], [794, 308], [634, 308], [634, 186]], kind: 'pwm', active: sim.freqHz > 0, fault: p.fault === 'ipm-fault' },
      { id: 'f-sens', points: [[96, 444], [96, 514], [794, 514], [794, 439]], kind: 'sensor', active: true, fault: p.fault === 'ntc-fridge', label: 'NTC NF/NC/DF', labelPos: [440, 514] },
    ],
    testPoints: [
      { id: 'tp1', ref: 'TP1', x: 454, y: 112, reading: '325 V DC', expected: '310–340 V DC', kind: 'hv-dc', note: { fr: 'Bus continu sur banc C1/C2', ar: 'ناقل 325 V DC على المكثّفين', en: '325 V DC link capacitors' } },
      { id: 'tp2', ref: 'TP2', x: 830, y: 168, reading: `${sim.freqHz} Hz SPWM`, expected: '30–120 Hz', kind: p.fault === 'ipm-fault' ? 'fault' : 'ac', note: { fr: 'Sortie triphasée compresseur U/V/W', ar: 'خرج ثلاثي الأطوار للضاغط', en: '3-phase compressor drive' } },
      { id: 'tp3', ref: 'TP3', x: 516, y: 374, reading: sim.fanOn ? '12.0 V DC' : '0 V', expected: '12 V DC', kind: p.fault === 'fan-jam' ? 'fault' : 'lv-dc', note: { fr: 'Alimentation ventilateur évaporateur', ar: 'تغذية مروحة المبخّر 12 V', en: 'Evaporator blower 12 V rail' } },
    ],
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// M-04 : Micro-ondes (MICRO·HV)
// ─────────────────────────────────────────────────────────────────────────────
export function buildMicroPcb2DSpec(p: MicroSimParams, sim: ReturnType<typeof computeMicroSim>): Pcb2DSpec {
  const doorOk = p.doorClosed && p.fault !== 'door-switch';
  return {
    boardCode: 'MICRO·HV-2D',
    rev: 'rev C',
    voltageClass: 'DANGER −4000 Vpk',
    title: {
      fr: 'Plan PCB 2D — Micro-ondes & Étage HT',
      ar: 'مخطّط 2D — الميكروويف والجهد العالي',
      en: '2D PCB Blueprint — Microwave & HV Stage',
    },
    statusText: sim.errorCode ? `SAFETY ${sim.errorCode}` : sim.hvOn ? 'HT −4000 Vpk ACTIVE' : `MODE ${sim.meta.step} · ${sim.dutyPct}%`,
    errorCode: sim.errorCode,
    isolations: [
      { x1: 604, y1: 30, x2: 604, y2: 312, label: 'DANGER 4 kV', danger: true },
      { x1: 28, y1: 318, x2: 972, y2: 318, label: 'ISO 230V~ / 5V' },
    ],
    zones: [
      {
        id: 'emi', title: '230V~ & FUSIBLE', subtitle: 'J1 · F1 (10 A)', color: '#fb923c', x: 34, y: 36, w: 286, h: 122, state: p.fault === 'hv-diode-short' ? 'fault' : 'live',
        parts: [
          { id: 'j1', ref: 'J1', label: '230V~', kind: 'terminal', x: 100, y: 102, active: true },
          { id: 'f1', ref: 'F1', label: '10A CER.', kind: 'fuse', x: 230, y: 102, active: p.running, fault: p.fault === 'hv-diode-short' },
        ],
      },
      {
        id: 'door', title: 'TRIPLE SÉCURITÉ PORTE', subtitle: 'SW1 · SW2 · SW3 (Monitor)', color: '#f87171', x: 34, y: 174, w: 286, h: 126, state: p.fault === 'door-switch' ? 'fault' : doorOk ? 'on' : 'safe', badge: doorOk ? '3/3 OK' : 'OPEN',
        parts: [
          { id: 'sw', ref: 'SW1–3', label: 'Interlock', kind: 'door', x: 124, y: 240, active: doorOk, fault: p.fault === 'door-switch' },
          { id: 'lds', ref: 'LD_S', label: 'SAFE', kind: 'led', x: 246, y: 240, active: doorOk || p.fault === 'door-switch', fault: p.fault === 'door-switch', accent: '#22c55e' },
        ],
      },
      {
        id: 'relays', title: 'RELAIS MOT / GRIL', subtitle: 'K1 (Cuisson) · K2 (Quartz)', color: '#f59e0b', x: 338, y: 36, w: 252, h: 264, state: sim.hvOn || sim.grillOn ? 'on' : 'off',
        parts: [
          { id: 'k1', ref: 'K1', label: 'Primaire MOT', kind: 'relay', x: 464, y: 118, active: sim.hvOn },
          { id: 'k2', ref: 'K2', label: 'Gril 1050 W', kind: 'relay', x: 464, y: 234, active: sim.grillOn },
        ],
      },
      {
        id: 'hv', title: 'ZONE HT · 4000 V!', subtitle: 'T1 MOT · C_HV · D_HV', color: '#ef4444', x: 622, y: 36, w: 346, h: 264, state: p.fault === 'hv-fuse' || p.fault === 'hv-diode-short' || p.fault === 'magnetron-open' ? 'fault' : sim.hvOn ? 'on' : 'safe', badge: sim.hvOn ? '−4 kV!' : '0 V',
        parts: [
          { id: 't1', ref: 'T1', label: 'MOT 2.1 kV', kind: 'transformer', x: 702, y: 168, active: sim.hvOn, fault: p.fault === 'hv-fuse' },
          { id: 'chv', ref: 'C_HV', label: '1µF / 2.1kV', kind: 'cap', x: 822, y: 118, active: sim.hvOn, fault: p.fault === 'hv-fuse', value: '−4 kV' },
          { id: 'dhv', ref: 'D_HV', label: '12 kV', kind: 'diode', x: 822, y: 230, active: sim.hvOn, fault: p.fault === 'hv-diode-short' },
          { id: 'mag', ref: 'MAG', label: '2.45 GHz', kind: 'heater', x: 916, y: 168, active: sim.hvOn, fault: p.fault === 'magnetron-open' },
        ],
      },
      {
        id: 'mcu', title: 'MCU / MINUTERIE / IHM', subtitle: 'U2 · DS1 · BZ1 · Clavier', color: '#818cf8', x: 34, y: 336, w: 556, h: 170, state: sim.errorCode ? 'fault' : 'live',
        parts: [
          { id: 'u2', ref: 'U2', label: 'MCU 5V', kind: 'mcu', x: 140, y: 420, active: true, fault: Boolean(sim.errorCode) },
          { id: 'ds1', ref: 'DS1', label: 'Minuterie', kind: 'display', x: 312, y: 420, active: true, fault: Boolean(sim.errorCode), value: sim.errorCode ? 'E!' : `${sim.dutyPct}%`, accent: '#f59e0b' },
          { id: 'bz1', ref: 'BZ1', label: 'Buzzer', kind: 'buzzer', x: 472, y: 420, active: Boolean(sim.errorCode), fault: Boolean(sim.errorCode) },
        ],
      },
      {
        id: 'aux', title: 'VENTILATEUR & PLATEAU', subtitle: 'Q1 FAN · Q2 TBL', color: '#22c55e', x: 622, y: 336, w: 346, h: 170, state: p.fault === 'turntable-jam' ? 'fault' : sim.fanOn || sim.turntableOn ? 'on' : 'off',
        parts: [
          { id: 'fan', ref: 'Q1', label: 'Ventil. mag.', kind: 'fan', x: 726, y: 420, active: sim.fanOn },
          { id: 'tbl', ref: 'Q2', label: 'Plateau', kind: 'triac', x: 874, y: 420, active: sim.turntableOn, fault: p.fault === 'turntable-jam' },
        ],
      },
    ],
    traces: [
      { id: 'm-1', points: [[252, 102], [290, 102], [290, 200], [124, 200], [124, 226]], kind: 'ac', active: p.running },
      { id: 'm-2', points: [[260, 240], [326, 240], [326, 118], [442, 118]], kind: 'ac', active: doorOk && sim.hvOn, fault: p.fault === 'door-switch' },
      { id: 'm-3', points: [[486, 118], [604, 118], [682, 156]], kind: 'ac', active: sim.hvOn, label: '230V~', labelPos: [560, 108] },
      { id: 'm-4', points: [[722, 156], [776, 156], [776, 118], [806, 118]], kind: 'hv-dc', active: sim.hvOn, fault: p.fault === 'hv-fuse', label: '2.1 kV~', labelPos: [766, 112] },
      { id: 'm-5', points: [[838, 118], [916, 118], [916, 154]], kind: 'hv-dc', active: sim.hvOn, fault: p.fault === 'hv-diode-short', label: '−4 kV', labelPos: [890, 112] },
      { id: 'm-6', points: [[140, 400], [140, 328], [464, 328], [464, 250]], kind: 'pwm', active: sim.hvOn || sim.grillOn },
      { id: 'm-7', points: [[590, 420], [708, 420]], kind: 'lv-dc', active: sim.fanOn || sim.turntableOn },
    ],
    testPoints: [
      { id: 'tp1', ref: 'TP1', x: 164, y: 102, reading: `230 V~ · ${sim.totalPowerW} W`, expected: '220–240 V~', kind: p.fault === 'hv-diode-short' ? 'fault' : 'ac', note: { fr: 'Entrée 230 V~ avant relais porte', ar: 'دخل 230 V قبل مفاتيح الباب', en: 'Line input before interlocks' } },
      { id: 'tp2', ref: 'TP2', x: 882, y: 118, reading: sim.hvOn ? '−4000 Vpk' : '0 V', expected: '−4 kV (DANGER)', kind: sim.hvOn ? 'fault' : 'hv-dc', note: { fr: 'DANGER MORTEL — cathode magnétron', ar: 'خطر قاتل — كاثود الماغنترون', en: 'LETHAL — magnetron cathode voltage' } },
      { id: 'tp3', ref: 'TP3', x: 224, y: 420, reading: '5.0 V DC', expected: '4.9–5.1 V DC', kind: 'lv-dc', note: { fr: 'Alimentation logique U2 / clavier', ar: 'تغذية المعالج 5 V', en: 'MCU & keypad 5 V supply' } },
    ],
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// M-05 : Climatiseur Inverter (AC·INV)
// ─────────────────────────────────────────────────────────────────────────────
export function buildAcPcb2DSpec(p: AcSimParams, sim: ReturnType<typeof computeAcSim>): Pcb2DSpec {
  return {
    boardCode: 'AC·INV-2D',
    rev: 'rev E',
    voltageClass: '230 V~ / 370 V PFC',
    title: {
      fr: 'Plan PCB 2D — Climatiseur Inverter R32 (UE)',
      ar: 'مخطّط 2D — مكيّف إنفرتر R32',
      en: '2D PCB Blueprint — Inverter AC Outdoor PCB',
    },
    statusText: sim.errorCode ? `FAULT ${sim.errorCode}` : `${sim.compFreqHz} Hz · EXV ${sim.exvSteps} pas · ${sim.totalPowerW} W`,
    errorCode: sim.errorCode,
    isolations: [{ x1: 28, y1: 318, x2: 972, y2: 318, label: 'ISO 370V PFC / 5V·COMM' }],
    zones: [
      {
        id: 'emi', title: '230V~ / PFC ACTIF', subtitle: 'J1 · F1 · L_PFC · BR1', color: '#fb923c', x: 34, y: 36, w: 300, h: 264, state: 'live',
        parts: [
          { id: 'j1', ref: 'J1', label: '230V~', kind: 'terminal', x: 84, y: 120, active: true },
          { id: 'f1', ref: 'F1', label: '16A T', kind: 'fuse', x: 192, y: 120, active: true },
          { id: 'lpfc', ref: 'L_PFC', label: 'Choke PFC', kind: 'inductor', x: 124, y: 226, active: sim.compFreqHz > 0 },
          { id: 'br1', ref: 'BR1', label: 'GBU8', kind: 'bridge', x: 256, y: 226, active: true },
        ],
      },
      {
        id: 'bus', title: 'BUS PFC 370 V', subtitle: 'C1 + C2 · 560 µF / 400 V', color: '#38bdf8', x: 356, y: 36, w: 196, h: 264, state: 'live',
        parts: [
          { id: 'c1', ref: 'C1', label: '560µF', kind: 'cap', x: 416, y: 168, active: true, value: '370 V' },
          { id: 'c2', ref: 'C2', label: '560µF', kind: 'cap', x: 492, y: 168, active: true, value: '400 V' },
        ],
      },
      {
        id: 'ipm', title: 'IPM BLDC 3~ (R32)', subtitle: 'OP1 · IPM1 → U / V / W', color: '#eab308', x: 574, y: 36, w: 394, h: 264, state: p.fault === 'ipm-overcurrent' ? 'fault' : sim.compFreqHz > 0 ? 'on' : 'off', badge: `${sim.compFreqHz} Hz`,
        parts: [
          { id: 'op1', ref: 'OP1', label: 'PC817', kind: 'opto', x: 634, y: 168, active: sim.compFreqHz > 0 },
          { id: 'ipm1', ref: 'IPM1', label: 'IGBT×6', kind: 'igbt', x: 758, y: 168, active: sim.compFreqHz > 0, fault: p.fault === 'ipm-overcurrent', value: `${sim.compPowerW} W` },
          { id: 'jc', ref: 'J_C', label: 'U / V / W', kind: 'connector', x: 898, y: 168, active: sim.compFreqHz > 0 },
        ],
      },
      {
        id: 'comm', title: 'LIEN SÉRIE S & NTC', subtitle: 'J_S · OP_S (PC817)', color: '#f0abfc', x: 34, y: 336, w: 224, h: 170, state: p.fault === 'comm-error' || p.fault === 'sensor-room' ? 'fault' : 'live',
        parts: [
          { id: 'js', ref: 'J_S', label: 'Split ↔ UE', kind: 'connector', x: 96, y: 420, active: p.fault !== 'comm-error', fault: p.fault === 'comm-error' },
          { id: 'ops', ref: 'OP_S', label: 'PC817', kind: 'opto', x: 196, y: 420, active: p.fault !== 'comm-error', fault: p.fault === 'comm-error' },
        ],
      },
      {
        id: 'v4v', title: 'VANNE 4 VOIES', subtitle: 'K1 · 230V~ CHAUD', color: '#f59e0b', x: 274, y: 336, w: 168, h: 170, state: p.fault === 'fourway-valve' ? 'fault' : sim.fourWayOn ? 'on' : 'off',
        parts: [
          { id: 'k1', ref: 'K1', label: 'V4V', kind: 'relay', x: 358, y: 420, active: sim.fourWayOn, fault: p.fault === 'fourway-valve', value: sim.fourWayOn ? 'CHAUD' : 'FROID' },
        ],
      },
      {
        id: 'exv', title: 'DÉTENDEUR EXV', subtitle: 'J_EX · 0–500 pas', color: '#a78bfa', x: 458, y: 336, w: 138, h: 170, state: p.fault === 'low-refrigerant' ? 'fault' : sim.exvSteps > 0 ? 'on' : 'off',
        parts: [
          { id: 'ex', ref: 'EXV', label: `${sim.exvSteps} pas`, kind: 'connector', x: 526, y: 420, active: sim.exvSteps > 0, fault: p.fault === 'low-refrigerant' },
        ],
      },
      {
        id: 'fan', title: 'VENTIL. EXT.', subtitle: 'J_FN · Condenseur', color: '#22c55e', x: 612, y: 336, w: 122, h: 170, state: p.fault === 'outdoor-fan' ? 'fault' : sim.outdoorFanOn ? 'on' : 'off',
        parts: [
          { id: 'fn', ref: 'FAN', label: 'Axial', kind: 'fan', x: 672, y: 420, active: sim.outdoorFanOn, fault: p.fault === 'outdoor-fan' },
        ],
      },
      {
        id: 'mcu', title: 'MCU EXTÉRIEUR', subtitle: 'U2 · DS1 · BZ1', color: '#818cf8', x: 750, y: 336, w: 218, h: 170, state: sim.errorCode ? 'fault' : 'live',
        parts: [
          { id: 'u2', ref: 'U2', label: 'MCU 5V', kind: 'mcu', x: 806, y: 420, active: true, fault: Boolean(sim.errorCode) },
          { id: 'ds1', ref: 'DS1', label: 'Code', kind: 'display', x: 898, y: 420, active: true, fault: Boolean(sim.errorCode), value: sim.errorCode ? 'P!' : `${sim.meta.step}`, accent: '#22c55e' },
        ],
      },
    ],
    traces: [
      { id: 'a-pfc', points: [[273, 226], [344, 226], [344, 168], [402, 168]], kind: 'hv-dc', active: true, label: '370V PFC', labelPos: [344, 152] },
      { id: 'a-bus', points: [[506, 168], [615, 168]], kind: 'hv-dc', active: sim.compFreqHz > 0 },
      { id: 'a-uvw', points: [[774, 168], [882, 168]], kind: 'ac', active: sim.compFreqHz > 0, fault: p.fault === 'ipm-overcurrent', label: 'U/V/W', labelPos: [828, 152] },
      { id: 'a-s', points: [[215, 444], [268, 444], [268, 514], [806, 514], [806, 439]], kind: 'sensor', active: p.fault !== 'comm-error', fault: p.fault === 'comm-error', label: 'BUS S (5–24 V)', labelPos: [510, 514] },
      { id: 'a-pwm', points: [[806, 400], [806, 308], [634, 308], [634, 186]], kind: 'pwm', active: sim.compFreqHz > 0, fault: p.fault === 'ipm-overcurrent' },
    ],
    testPoints: [
      { id: 'tp1', ref: 'TP1', x: 454, y: 112, reading: '370 V DC', expected: '360–385 V DC', kind: 'hv-dc', note: { fr: 'Bus continu PFC actif', ar: 'ناقل 370 V بعد دائرة PFC', en: 'Active PFC DC bus voltage' } },
      { id: 'tp2', ref: 'TP2', x: 146, y: 420, reading: p.fault === 'comm-error' ? '0 V (E1)' : '5↔24 V~', expected: 'Pulse 5–24 V', kind: p.fault === 'comm-error' ? 'fault' : 'sensor', note: { fr: 'Trame série S entre split et UE', ar: 'إشارة التواصل S بين الوحدتين', en: 'Serial wire S indoor↔outdoor pulse' } },
      { id: 'tp3', ref: 'TP3', x: 830, y: 168, reading: `${sim.compFreqHz} Hz`, expected: '20–115 Hz', kind: p.fault === 'ipm-overcurrent' ? 'fault' : 'ac', note: { fr: 'Sortie triphasée compresseur', ar: 'تردّد خرج الضاغط الثلاثي', en: '3-phase BLDC compressor frequency' } },
    ],
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// M-06 : Poste de soudure Inverter MMA (WELD·160A)
// ─────────────────────────────────────────────────────────────────────────────
export function buildWeldPcb2DSpec(p: WeldSimParams, sim: ReturnType<typeof computeWeldSim>): Pcb2DSpec {
  return {
    boardCode: 'WELD·160A-2D',
    rev: 'rev C',
    voltageClass: '325 V DC / 160 A',
    title: {
      fr: 'Plan PCB 2D — Poste de soudure Inverter IGBT',
      ar: 'مخطّط 2D — جهاز اللحام الإنفرتر',
      en: '2D PCB Blueprint — Inverter Welder',
    },
    statusText: sim.errorCode ? `TRIP ${sim.errorCode}` : `${sim.actualCurrentA} A · ${sim.arcVoltageV} V · 40 kHz`,
    errorCode: sim.errorCode,
    isolations: [{ x1: 28, y1: 318, x2: 972, y2: 318, label: 'ISO 325V / 160A · 24V' }],
    zones: [
      {
        id: 'mains', title: '230V~ / SOFT-START', subtitle: 'J1 · F1 · NTC · K1', color: '#fb923c', x: 34, y: 36, w: 244, h: 264, state: p.fault === 'rectifier-open' ? 'fault' : sim.busOk ? 'live' : 'off',
        parts: [
          { id: 'j1', ref: 'J1', label: '230V~', kind: 'terminal', x: 86, y: 120, active: sim.busOk },
          { id: 'f1', ref: 'F1', label: '20A', kind: 'fuse', x: 196, y: 120, active: sim.busOk, value: `${sim.mainsCurrentA} A` },
          { id: 'k1', ref: 'K1', label: 'Soft-start', kind: 'relay', x: 156, y: 226, active: sim.busOk },
        ],
      },
      {
        id: 'bus', title: 'BUS 325 V DC', subtitle: 'BR1 · C1–C4 (470 µF)', color: '#38bdf8', x: 294, y: 36, w: 210, h: 264, state: p.fault === 'rectifier-open' ? 'fault' : sim.busOk ? 'on' : 'off',
        parts: [
          { id: 'br1', ref: 'BR1', label: 'GBPC', kind: 'bridge', x: 348, y: 168, active: sim.busOk, fault: p.fault === 'rectifier-open' },
          { id: 'c1', ref: 'C1–4', label: '4×470µF', kind: 'cap', x: 446, y: 168, active: sim.busOk, value: `${sim.busVoltageV} V` },
        ],
      },
      {
        id: 'igbt', title: 'PONT IGBT 40 kHz', subtitle: 'Q1–Q4 (TO-247)', color: '#eab308', x: 520, y: 36, w: 240, h: 264, state: p.fault === 'igbt-short' || sim.thermalTripped ? 'fault' : sim.arcActive ? 'on' : 'live', badge: `${sim.pwmDutyPct}%`,
        parts: [
          { id: 'q1', ref: 'Q1/Q3', label: 'IGBT H', kind: 'igbt', x: 582, y: 168, active: sim.arcActive, fault: p.fault === 'igbt-short' },
          { id: 'q2', ref: 'Q2/Q4', label: 'IGBT L', kind: 'igbt', x: 696, y: 168, active: sim.arcActive, fault: p.fault === 'igbt-short' },
        ],
      },
      {
        id: 'xfmr', title: 'TRANSFO HF', subtitle: 'T1 Ferrite 5:1', color: '#f59e0b', x: 776, y: 36, w: 192, h: 264, state: sim.arcActive ? 'on' : 'live',
        parts: [
          { id: 't1', ref: 'T1', label: 'HF 40 kHz', kind: 'transformer', x: 872, y: 168, active: sim.arcActive, value: `${sim.arcVoltageV} V` },
        ],
      },
      {
        id: 'pwm', title: 'CONTRÔLEUR PWM', subtitle: 'U1 SG3525 · DS1', color: '#818cf8', x: 34, y: 336, w: 296, h: 170, state: sim.errorCode ? 'fault' : 'live',
        parts: [
          { id: 'u1', ref: 'U1', label: 'SG3525', kind: 'mcu', x: 120, y: 420, active: true, fault: Boolean(sim.errorCode), value: '40 kHz' },
          { id: 'ds1', ref: 'DS1', label: 'Consigne', kind: 'display', x: 244, y: 420, active: true, fault: Boolean(sim.errorCode), value: `${p.setCurrentA}A`, accent: '#f59e0b' },
        ],
      },
      {
        id: 'fan', title: 'VENTIL. / KLIXON', subtitle: '24 V DC · 85 °C', color: '#22c55e', x: 346, y: 336, w: 196, h: 170, state: p.fault === 'fan-jam' || sim.thermalTripped ? 'fault' : sim.fanOn ? 'on' : 'off',
        parts: [
          { id: 'fn', ref: 'FAN', label: `${Math.round(p.heatsinkTempC)}°C`, kind: 'fan', x: 444, y: 420, active: sim.fanOn, fault: p.fault === 'fan-jam' || sim.thermalTripped },
        ],
      },
      {
        id: 'shunt', title: 'SHUNT ANTI-STICK', subtitle: 'SH1 · 75 mV', color: '#f0abfc', x: 558, y: 336, w: 176, h: 170, state: sim.isStuck ? 'fault' : 'live',
        parts: [
          { id: 'sh1', ref: 'SH1', label: 'Shunt', kind: 'shunt', x: 646, y: 420, active: sim.arcActive, fault: sim.isStuck, value: `${sim.actualCurrentA} A` },
        ],
      },
      {
        id: 'diodes', title: 'REDR. 160 A', subtitle: 'D1–D4 · L_OUT', color: '#f87171', x: 750, y: 336, w: 218, h: 170, state: p.fault === 'sec-diode-short' ? 'fault' : sim.arcActive ? 'on' : 'off',
        parts: [
          { id: 'd1', ref: 'D1–4', label: 'MUR', kind: 'diode', x: 816, y: 420, active: sim.arcActive, fault: p.fault === 'sec-diode-short' },
          { id: 'lout', ref: 'L_OUT', label: '160 A', kind: 'inductor', x: 912, y: 420, active: sim.arcActive },
        ],
      },
    ],
    traces: [
      { id: 'w-ac', points: [[218, 120], [331, 168]], kind: 'ac', active: sim.busOk },
      { id: 'w-dc', points: [[460, 168], [566, 168]], kind: 'hv-dc', active: sim.busOk, label: `${sim.busVoltageV}V`, labelPos: [512, 152] },
      { id: 'w-hf', points: [[712, 168], [852, 168]], kind: 'ac', active: sim.arcActive, fault: p.fault === 'igbt-short', label: '40 kHz', labelPos: [768, 152] },
      { id: 'w-sec', points: [[892, 180], [930, 180], [930, 396], [836, 420]], kind: 'hv-dc', active: sim.arcActive, fault: p.fault === 'sec-diode-short' },
      { id: 'w-pwm', points: [[120, 400], [120, 326], [640, 326], [640, 184]], kind: 'pwm', active: sim.arcActive, label: 'PWM', labelPos: [380, 326] },
      { id: 'w-sh', points: [[646, 444], [646, 514], [120, 514], [120, 439]], kind: 'sensor', active: sim.arcActive, fault: sim.isStuck, label: 'RETOUR SHUNT', labelPos: [380, 514] },
    ],
    testPoints: [
      { id: 'tp1', ref: 'TP1', x: 446, y: 112, reading: `${sim.busVoltageV} V DC`, expected: '310–340 V DC', kind: p.fault === 'rectifier-open' ? 'fault' : 'hv-dc', note: { fr: 'Bus continu après soft-start K1', ar: 'ناقل 325 V بعد البدء الناعم', en: 'Main HV DC bus after K1' } },
      { id: 'tp2', ref: 'TP2', x: 640, y: 112, reading: `40 kHz · ${sim.pwmDutyPct}%`, expected: '38–42 kHz PWM', kind: p.fault === 'igbt-short' ? 'fault' : 'pwm', note: { fr: 'Signal grille driver pont IGBT', ar: 'نبضات قيادة بوابة IGBT', en: 'IGBT gate drive waveform' } },
      { id: 'tp3', ref: 'TP3', x: 646, y: 374, reading: `${((sim.actualCurrentA / 160) * 75).toFixed(1)} mV`, expected: '0–75 mV DC', kind: sim.isStuck ? 'fault' : 'sensor', note: { fr: 'Mesure shunt Kelvin proportionnelle aux ampères', ar: 'جهد الشانت المتناسب مع التيار', en: 'Kelvin shunt feedback voltage' } },
    ],
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// M-07 : Onduleur PC / UPS 1000 VA (UPS·1000VA)
// ─────────────────────────────────────────────────────────────────────────────
export function buildUpsPcb2DSpec(p: UpsSimParams, sim: ReturnType<typeof computeUpsSim>): Pcb2DSpec {
  return {
    boardCode: 'UPS·1000VA-2D',
    rev: 'rev D',
    voltageClass: '230 V~ / 12 V BAT',
    title: {
      fr: 'Plan PCB 2D — Onduleur pour PC (AVR + Push-Pull)',
      ar: 'مخطّط 2D — لوحة UPS للحاسوب',
      en: '2D PCB Blueprint — PC Line-Interactive UPS',
    },
    statusText: sim.errorCode ? `ALARM ${sim.errorCode}` : `${sim.vOut} V~ · ${sim.batteryVoltV} V · ${p.loadWatts} W`,
    errorCode: sim.errorCode,
    isolations: [{ x1: 28, y1: 318, x2: 972, y2: 318, label: 'ISO 230V~ / 12V BATTERIE' }],
    zones: [
      {
        id: 'mains', title: 'ENTRÉE IEC / MOV', subtitle: 'J_IN · F1 · RV1 · L1', color: '#fb923c', x: 34, y: 36, w: 286, h: 264, state: p.fault === 'mains-surge' ? 'fault' : sim.mainsPresent ? 'live' : 'off',
        parts: [
          { id: 'jin', ref: 'J_IN', label: `${p.mainsVoltIn} V~`, kind: 'terminal', x: 86, y: 120, active: sim.mainsPresent },
          { id: 'f1', ref: 'F1', label: '10A', kind: 'fuse', x: 196, y: 120, active: sim.mainsPresent },
          { id: 'rv1', ref: 'RV1', label: 'MOV 275V', kind: 'mov', x: 124, y: 226, active: true, fault: p.fault === 'mains-surge' },
          { id: 'l1', ref: 'L1', label: 'EMI', kind: 'inductor', x: 248, y: 226, active: sim.mainsPresent },
        ],
      },
      {
        id: 'avr', title: 'RELAIS AVR & TRANSFERT', subtitle: 'K_B · K_T · K_SW (4 ms)', color: '#eab308', x: 338, y: 36, w: 320, h: 264, state: p.fault === 'relay-weld' ? 'fault' : 'live', badge: sim.onBattery ? 'BAT 4ms' : sim.avrBoost ? 'BOOST' : sim.avrTrim ? 'TRIM' : 'DIRECT',
        parts: [
          { id: 'kb', ref: 'K_B', label: 'Boost +18%', kind: 'relay', x: 422, y: 118, active: sim.avrBoost },
          { id: 'kt', ref: 'K_T', label: 'Trim −13%', kind: 'relay', x: 422, y: 226, active: sim.avrTrim },
          { id: 'ksw', ref: 'K_SW', label: 'Transfert', kind: 'relay', x: 576, y: 168, active: sim.onBattery, fault: p.fault === 'relay-weld' },
        ],
      },
      {
        id: 'output', title: 'SORTIE PC PROTÉGÉE', subtitle: 'J_OUT · 600 W max', color: '#22c55e', x: 676, y: 36, w: 292, h: 264, state: sim.isOverload ? 'fault' : sim.outputAlive ? 'on' : 'off', badge: `${sim.vOut} V~`,
        parts: [
          { id: 'ldo', ref: 'LD_O', label: 'OUT', kind: 'led', x: 752, y: 168, active: sim.outputAlive, fault: sim.isOverload, accent: sim.onBattery ? '#fbbf24' : '#22c55e' },
          { id: 'jout', ref: 'J_OUT', label: `${p.loadWatts} W`, kind: 'terminal', x: 874, y: 168, active: sim.outputAlive, fault: sim.isOverload },
        ],
      },
      {
        id: 'charger', title: 'CHARGEUR CC/CV', subtitle: 'U_CH · C_CH (13.8 V)', color: '#38bdf8', x: 34, y: 336, w: 286, h: 170, state: p.fault === 'charger-fail' || p.fault === 'battery-dead' ? 'fault' : sim.chargerOn ? 'on' : 'off',
        parts: [
          { id: 'uch', ref: 'U_CH', label: 'LM317', kind: 'smps', x: 118, y: 420, active: sim.chargerOn, fault: p.fault === 'charger-fail', value: `${sim.batteryVoltV} V` },
          { id: 'cch', ref: 'BAT', label: `${Math.round(p.batteryPct)}%`, kind: 'cap', x: 242, y: 420, active: true, fault: p.fault === 'battery-dead' },
        ],
      },
      {
        id: 'mcu', title: 'MCU / SYNCHRO / BUZZER', subtitle: 'U1 · Y1 · BZ1', color: '#818cf8', x: 338, y: 336, w: 290, h: 170, state: sim.errorCode ? 'fault' : 'live',
        parts: [
          { id: 'u1', ref: 'U1', label: 'MCU 50Hz', kind: 'mcu', x: 426, y: 420, active: true, fault: Boolean(sim.errorCode) },
          { id: 'bz1', ref: 'BZ1', label: 'Alarme', kind: 'buzzer', x: 548, y: 420, active: Boolean(sim.errorCode || sim.onBattery), fault: Boolean(sim.errorCode) },
        ],
      },
      {
        id: 'inverter', title: 'PUSH-PULL MOSFET', subtitle: 'F_DC 40A · Q1/Q2 IRF3205', color: '#f87171', x: 646, y: 336, w: 322, h: 170, state: p.fault === 'mosfet-short' ? 'fault' : sim.onBattery ? 'on' : 'off',
        parts: [
          { id: 'fdc', ref: 'F_DC', label: '40A', kind: 'fuse', x: 716, y: 420, active: sim.onBattery, fault: p.fault === 'mosfet-short' },
          { id: 'q1', ref: 'Q1', label: 'IRF3205', kind: 'mosfet', x: 822, y: 420, active: sim.onBattery, fault: p.fault === 'mosfet-short' },
          { id: 'q2', ref: 'Q2', label: 'IRF3205', kind: 'mosfet', x: 914, y: 420, active: sim.onBattery, fault: p.fault === 'mosfet-short' },
        ],
      },
    ],
    traces: [
      { id: 'u-ac1', points: [[218, 120], [400, 118]], kind: 'ac', active: sim.mainsPresent },
      { id: 'u-ac2', points: [[444, 118], [554, 168]], kind: 'ac', active: sim.mainsPresent },
      { id: 'u-out', points: [[598, 168], [738, 168]], kind: 'ac', active: sim.outputAlive, fault: sim.isOverload, label: `${sim.vOut}V~`, labelPos: [666, 152] },
      { id: 'u-bat', points: [[256, 420], [296, 420], [296, 514], [716, 514], [716, 436]], kind: 'hv-dc', active: sim.onBattery || sim.chargerOn, fault: p.fault === 'battery-dead', label: `${sim.batteryVoltV}V DC`, labelPos: [506, 514] },
      { id: 'u-sw', points: [[426, 400], [426, 326], [576, 326], [576, 186]], kind: 'pwm', active: sim.onBattery },
    ],
    testPoints: [
      { id: 'tp1', ref: 'TP1', x: 140, y: 120, reading: sim.mainsPresent ? `${p.mainsVoltIn} V~` : '0 V', expected: '205–245 V~', kind: p.fault === 'mains-surge' ? 'fault' : 'ac', note: { fr: 'Tension réseau d’entrée IEC', ar: 'جهد دخل الشبكة IEC', en: 'IEC mains input voltage' } },
      { id: 'tp2', ref: 'TP2', x: 242, y: 374, reading: `${sim.batteryVoltV} V DC`, expected: '12.2–13.8 V DC', kind: p.fault === 'battery-dead' || p.fault === 'charger-fail' ? 'fault' : 'hv-dc', note: { fr: 'Tension batterie AGM 12 V / 9 Ah', ar: 'جهد البطارية 12 V / 9 Ah', en: '12 V / 9 Ah AGM battery voltage' } },
      { id: 'tp3', ref: 'TP3', x: 806, y: 168, reading: `${sim.vOut} V~`, expected: '220–240 V~', kind: sim.isOverload ? 'fault' : 'ac', note: { fr: 'Sortie ondulée protégée vers PC', ar: 'خرج 230 V المحمي للحاسوب', en: 'Protected AC outlet to PC' } },
    ],
  };
}
