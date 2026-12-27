import React, { useState } from 'react';
import { Lang, tr } from '../types';
import { WashFaultId, WashSimParams, WashSimState } from '../data/realMachines';
import { Pcb, PcbFrame, PcbTopView, clamp, ortho } from './pcb/PcbEngine';
import { AppliancePcb2D } from './pcb/AppliancePcb2D';
import { buildWashPcb2DSpec } from '../data/appliancePcb2DSpecs';
import { PcbBlockDef, PcbBlockLegend } from './PcbBlockLegend';

interface Props {
  params: WashSimParams;
  sim: WashSimState;
  lang: Lang;
  mode?: '3d' | 'top' | '2d';
}

const PINK = '#f0abfc';
const AMBER = '#fcd34d';
const SKY = '#7dd3fc';
const ORANGE = '#fdba74';
const GREEN = '#86efac';
const RED = '#f87171';
const INDIGO = '#a5b4fc';

function buildBoard(b: Pcb, p: WashSimParams, sim: WashSimState, lang: Lang, focusZone: string | null): string {
  const fault: WashFaultId = p.fault;
  const doorLocked = p.doorClosed && fault !== 'door-lock';
  const valveOn = p.running && doorLocked && p.phase === 'fill' && p.waterLevelPct < 92;
  const live = p.running && doorLocked;
  const acFlow = live ? clamp(sim.mainsCurrentA / 8, 0.08, 1) : 0.03;

  const zOpt = (id: string, sub?: string, pos: 'top' | 'bottom' = 'top') => ({
    active: focusZone === id,
    dim: focusZone !== null && focusZone !== id,
    sub,
    pos,
  });

  // ── Zones sérigraphiées fonctionnelles (moteur, porte, vanne, chauffage…) ─
  b.zone(2, 2.5, 37.5, 26.5, '230V~ / EMI', '#fb923c', zOpt('emi', 'L/N · F1 · MOV'));
  b.zone(41, 2.5, 56.5, 17, 'CHAUFF. · 2 kW', '#f59e0b', zOpt('heater', 'J_H → R_H 26 Ω'));
  b.zone(41, 21, 20.5, 18.2, 'MOTEUR', '#eab308', zOpt('motor', 'J_M → TAMBOUR', 'bottom'));
  b.zone(62.5, 21, 11.2, 18.2, 'POMPE', '#22c55e', zOpt('pump', 'J_P', 'bottom'));
  b.zone(74.6, 21, 11.2, 18.2, 'PORTE', '#f87171', zOpt('door', 'J_DR PTC', 'bottom'));
  b.zone(86.7, 21, 11.2, 18.2, 'VANNE', '#38bdf8', zOpt('valve', 'J_EV', 'bottom'));
  b.zone(2, 31, 16.5, 30.5, 'CAPTEURS', '#f0abfc', zOpt('sensors', 'J2', 'bottom'));
  b.zone(20, 31, 28.5, 30.5, 'SMPS 12V/5V', '#38bdf8', zOpt('smps', '325V → BT', 'bottom'));
  b.zone(50, 42, 47.8, 19.5, 'MCU / IHM', '#818cf8', zOpt('mcu', '5V · 16 MHz', 'bottom'));

  // Barrière d'isolement galvanique 230 V~ / BT 5 V
  b.isolationSlot(50, 40.6, 97.5, 40.6, 'ISO 230V~ / 5V', '#fbbf24');

  // ── 1) Entrée secteur 230 V~ + protection EMI ─────────────────────────────
  const jAc = b.terminal('J1', 8, 16.5, 90, '230V~', ['L', 'N'], 'ac');
  const f1 = b.fuse('F1', 21, 11, 0, { blown: false, glow: fault === 'triac-short' ? 0.85 : clamp(sim.mainsCurrentA / 10, 0, 0.35) });
  const rv1 = b.mov('RV1', 21, 22, 90, { label: '275V', color: '#0284c7' });
  const l1 = b.inductor('L1', 33, 11, 0, 'toroid', 'EMI', { size: 0.7 });
  const cX = b.cap('C1', 33, 22, 90, 220e-9, 275, { x2: true, charge: 0.7 });

  // ── 2) Alimentation basse tension SMPS (LNK304 / 325 V → 12 V / 5 V) ──────
  const d1 = b.bridge('BR1', 28, 39, 0, { label: 'MB6S', glow: live ? 0.15 : 0 });
  const cBulk = b.cap('C2', 41, 41, 90, 10e-6, 400, { charge: 0.9 });
  const uSmps = b.soic8('U1', 32, 52, 'LNK304');
  const lBuck = b.inductor('L2', 43, 53, 90, 'drum', '1mH', { size: 0.75 });

  // ── 3) Cœur logique (MCU + quartz + afficheur + buzzer) ───────────────────
  const mcu = b.soic8('U2', 61, 50.5, 'MCU');
  b.crystal('Y1', 61, 57.5, 0, '16MHz');
  const dispChar = sim.errorCode ? 'E' : sim.phaseMeta.step;
  b.seg7('DS1', 80.5, 51, 0, dispChar, sim.errorCode ? '#ef4444' : '#22c55e');
  b.buzzer('BZ1', 91.5, 51, 0, sim.errorCode ? 0.9 : 0);

  // ── 4) Actionneurs de puissance 230 V~ (Chauffage, Moteur, Pompe, Porte, Vanne)
  const k1 = b.relay('K1', 52, 11.5, sim.heaterOn);
  const rHeater = b.powerRes('R_H', 77, 10.5, '2000W', sim.heaterOn ? 0.92 : fault === 'heater-open' ? 0.25 : 0);
  const ldHeat = b.led('LD0', 92, 11, 0, sim.heaterOn ? 0.95 : fault === 'heater-open' ? 0.35 : 0, fault === 'heater-open' ? '#ef4444' : '#fbbf24');

  const uOpto = b.dip4('OP1', 46.2, 29.5, 'MOC3021', sim.actualRpm > 0 ? { color: '#fbbf24', amount: 0.45 } : undefined);
  b.heatsink(56, 28, 9.5, 4, sim.triacHeat);
  const qMot = b.to220('Q1', 56, 29, 'BTA16', sim.triacHeat);
  const ldMot = b.led('LD1', 46.5, 35, 0, sim.actualRpm > 0 ? 0.95 : 0, '#eab308');

  const qPump = b.to220('Q2', 68.1, 29, 'Z0107', sim.pumpHeat);
  const ldPump = b.led('LD2', 68.1, 35, 0, sim.pumpJammed ? 1 : sim.drainPumpOn ? 0.9 : 0, sim.pumpJammed ? '#ef4444' : '#22c55e');

  const qDoor = b.to220('Q3', 80.2, 29, 'PTC', fault === 'door-lock' ? 0.9 : doorLocked ? 0.3 : 0);
  const ldDoor = b.led('LD3', 80.2, 35, 0, fault === 'door-lock' ? 1 : doorLocked ? 0.85 : 0, fault === 'door-lock' ? '#ef4444' : '#f97316');

  const qValve = b.to220('Q4', 92.3, 29, 'EV1', valveOn ? 0.3 : 0);
  const ldValve = b.led('LD4', 92.3, 35, 0, valveOn ? 0.95 : 0, '#38bdf8');

  // ── 5) Connecteur capteurs & retours ──────────────────────────────────────
  const jSens = b.header('J2', 11.5, 46, ['NTC', 'PR', 'TA', 'GND']);

  // ── Routage principal 230 V~ (Phase L & Neutre N, strictement orthogonal) ──
  const lBusY = 4.2;
  const nBusY = 27.0;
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
      ortho([[40.2, l1.p2[1]], [40.2, lBusY], [qMot[1][0], lBusY], qMot[1]]),
      ortho([[qMot[1][0], lBusY], [qPump[1][0], lBusY], qPump[1]]),
      ortho([[qPump[1][0], lBusY], [qDoor[1][0], lBusY], qDoor[1]]),
      ortho([[qDoor[1][0], lBusY], [qValve[1][0], lBusY], qValve[1]]),
      ortho([l1.p2, [l1.p2[0], cX.p1[1]], cX.p1]),
    ],
    v: 1,
    ac: true,
    flow: acFlow,
  });
  // Neutre N + descentes symétriques vers BR1
  b.net({
    paths: [
      ortho([jAc.p2, [13.2, jAc.p2[1]], [13.2, nBusY], [cX.p2[0], nBusY], cX.p2]),
      ortho([[rv1.p2[0], nBusY], rv1.p2]),
      ortho([[d1.ac1[0], l1.p2[1]], d1.ac1]),
      ortho([[d1.ac2[0], nBusY], d1.ac2]),
    ],
    v: 0.08,
    ac: true,
    flow: acFlow * 0.6,
    w: 0.9,
  });

  // Bus DC 325 V → SMPS LNK304 → 5/12 V
  b.net({
    paths: [
      ortho([d1.pos, [d1.pos[0], 45.2], [37.0, 45.2], [37.0, cBulk.p1[1]], cBulk.p1]),
      ortho([[uSmps[8][0], 45.2], uSmps[8]]),
    ],
    v: 1,
    flow: 0.14,
  });
  b.net({
    paths: [ortho([d1.neg, [d1.neg[0], cBulk.p2[1]], cBulk.p2])],
    v: 0,
    flow: 0.12,
  });
  b.net({
    paths: [
      ortho([uSmps[5], [uSmps[5][0], 48.0], [lBuck.p1[0], 48.0], lBuck.p1]),
      ortho([lBuck.p2, [lBuck.p2[0], 56.2], [55.2, 56.2], [55.2, mcu[8][1]], mcu[8]], 'vh'),
    ],
    v: 0.35,
    flow: 0.18,
    w: 0.85,
  });

  // Relais K1 → Résistance chauffante 2000 W + témoin LD0
  b.net({
    paths: [
      ortho([k1.no, [k1.no[0], 6.0], [rHeater.p1[0], 6.0], rHeater.p1], 'vh'),
      ortho([rHeater.p2, [rHeater.p2[0], ldHeat.p1[1]], ldHeat.p1]),
    ],
    bottom: [
      b.bottomBridge(ortho([ldHeat.p2, [ldHeat.p2[0], 27.0], [cX.p2[0], 27.0]], 'vh')),
    ],
    v: sim.heaterOn ? 1 : 0.04,
    ac: sim.heaterOn,
    flow: sim.heaterOn ? 0.95 : 0,
    w: 1.2,
  });

  // Commandes MCU → Opto / Triacs / Relais (faisceau parallèle 100 % droit)
  // Retours MT1 (Q1–Q4) vers le Neutre N et bobine K1 / opto OP1 vers GND (face dessous)
  b.net({
    paths: [],
    bottom: [
      b.bottomBridge(ortho([qMot[2], [qMot[2][0], 33.4], [qValve[2][0], 33.4], qValve[2]], 'vh')),
      b.bottomBridge(ortho([qPump[2], [qPump[2][0], 33.4]])),
      b.bottomBridge(ortho([qDoor[2], [qDoor[2][0], 33.4]])),
      b.bottomBridge(ortho([[qMot[2][0], 33.4], [cX.p2[0], 33.4], cX.p2])),
    ],
    v: 0.08,
    ac: true,
    flow: acFlow * 0.45,
    w: 0.72,
  });
  b.net({
    paths: [
      ortho([mcu[7], [mcu[7][0], 43.2], [ldMot.p1[0], 43.2], ldMot.p1], 'vh'),
      ortho([ldMot.p2, [uOpto[2][0], ldMot.p2[1]], uOpto[2]]),
      ortho([uOpto[4], [uOpto[4][0], 26.2], [qMot[0][0], 26.2], qMot[0]], 'vh'),
    ],
    bottom: [
      b.bottomBridge(ortho([uOpto[1], [uOpto[1][0], 37.6], [cBulk.p2[0], 37.6], cBulk.p2], 'vh')),
      b.bottomBridge(ortho([uOpto[3], [uOpto[3][0], 26.2], [qMot[1][0], 26.2], qMot[1]], 'vh')),
    ],
    v: sim.actualRpm > 0 ? 0.65 : 0.05,
    ac: sim.actualRpm > 0,
    flow: sim.actualRpm > 0 ? 0.35 : 0,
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
      ortho([mcu[6], [mcu[6][0], 43.2], [ldPump.p2[0], 43.2], ldPump.p2], 'vh'),
      ortho([ldPump.p1, [ldPump.p1[0], 32.2], [qPump[0][0], 32.2], qPump[0]], 'vh'),
    ],
    v: sim.drainPumpOn ? 0.58 : 0.02,
    ac: sim.drainPumpOn,
    flow: sim.drainPumpOn ? 0.3 : 0,
    w: 0.68,
  });
  b.net({
    paths: [
      ortho([mcu[5], [mcu[5][0], 44.6], [ldDoor.p2[0], 44.6], ldDoor.p2], 'vh'),
      ortho([ldDoor.p1, [ldDoor.p1[0], 32.2], [qDoor[0][0], 32.2], qDoor[0]], 'vh'),
    ],
    v: doorLocked ? 0.58 : 0.02,
    ac: doorLocked,
    flow: doorLocked ? 0.22 : 0,
    w: 0.68,
  });
  b.net({
    paths: [
      ortho([mcu[4], [mcu[4][0], 54.8], [68.2, 54.8], [68.2, 59.0], [96.8, 59.0], [96.8, ldValve.p2[1]], ldValve.p2], 'vh'),
      ortho([ldValve.p1, [ldValve.p1[0], 32.2], [qValve[0][0], 32.2], qValve[0]], 'vh'),
    ],
    v: valveOn ? 0.58 : 0.02,
    ac: valveOn,
    flow: valveOn ? 0.28 : 0,
    w: 0.68,
  });

  // Capteurs J2 → MCU (bus horizontaux strictement parallèles)
  b.net({
    paths: [ortho([jSens[0], [18.0, jSens[0][1]], [18.0, 56.0], [mcu[1][0], 56.0], mcu[1]])],
    v: clamp(sim.ntcMeasuredTempC / 100, 0.1, 0.9),
    flow: 0.08,
    w: 0.7,
  });
  b.net({
    paths: [ortho([jSens[1], [16.5, jSens[1][1]], [16.5, 58.0], [mcu[2][0], 58.0], mcu[2]])],
    v: clamp(p.waterLevelPct / 100, 0.08, 0.9),
    ac: true,
    flow: 0.06,
    w: 0.7,
  });
  b.net({
    paths: [ortho([jSens[2], [15.0, jSens[2][1]], [15.0, 60.0], [mcu[3][0], 60.0], mcu[3]])],
    v: fault === 'tacho-open' ? 0 : clamp(sim.actualRpm / 1400, 0.04, 0.95),
    ac: fault !== 'tacho-open' && sim.actualRpm > 0,
    flow: fault !== 'tacho-open' && sim.actualRpm > 0 ? 0.18 : 0,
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

  // ── Callouts techniques en direct ─────────────────────────────────────────
  b.co(8, 16.5, 2, `230 V~ · ${sim.mainsCurrentA.toFixed(2)} A · ${sim.totalPowerW} W`, ORANGE, -28, -78);
  b.co(
    52,
    11.5,
    6,
    fault === 'heater-open'
      ? tr(lang, 'K1 · R_H coupée !', 'K1 · السخّان مقطوع!', 'K1 · Heater open!')
      : sim.heaterOn
      ? 'K1 ON · 2000 W'
      : 'K1 OFF',
    fault === 'heater-open' ? RED : sim.heaterOn ? AMBER : SKY,
    -5,
    -76
  );
  b.co(
    56,
    29,
    10,
    fault === 'triac-short'
      ? 'BTA16 HS ! α = 0°'
      : `Q1 · α=${Math.round(sim.triacAngleDeg)}° · ${Math.round(sim.actualRpm)} rpm`,
    fault === 'triac-short' ? RED : sim.actualRpm > 0 ? AMBER : SKY,
    5,
    -118
  );
  b.co(
    80.2,
    29,
    6,
    fault === 'door-lock'
      ? tr(lang, 'PTC PORTE HS !', 'قفل الباب عاطل!', 'DOOR LOCK FAULT!')
      : doorLocked
      ? tr(lang, 'Q3 · Porte verrouillée', 'Q3 · الباب مقفل', 'Q3 · Door locked')
      : tr(lang, 'Q3 · Porte ouverte', 'Q3 · الباب مفتوح', 'Q3 · Door open'),
    fault === 'door-lock' ? RED : doorLocked ? ORANGE : SKY,
    40,
    -84
  );
  b.co(
    11.5,
    46,
    2,
    `NTC ${sim.ntcKOhm.toFixed(1)} kΩ · PR ${(sim.pressostatHz / 1000).toFixed(1)} kHz · TA ${sim.tachoHz.toFixed(0)} Hz`,
    fault === 'ntc-drift' || fault === 'tacho-open' ? RED : PINK,
    -15,
    92
  );
  b.co(61, 50.5, 4, `MCU · ${sim.errorCode ? `ERR ${sim.errorCode}` : sim.phaseMeta.step}`, sim.errorCode ? RED : INDIGO, -2, 85);

  if (sim.errorCode) {
    return tr(
      lang,
      `Carte lave-linge — Défaut ${sim.errorCode} : buzzer BZ1 et afficheur DS1 actifs`,
      `لوحة الغسّالة — عطل ${sim.errorCode}: الجرس والشاشة في حالة تنبيه`,
      `Washing machine PCB — Fault ${sim.errorCode}: BZ1 & DS1 alert active`
    );
  }
  return tr(
    lang,
    `Carte lave-linge annotée : chaque zone pilote un organe (chauffage K1, moteur Q1+OP1, pompe Q2, porte Q3, vanne Q4, capteurs J2)`,
    `لوحة الغسّالة الموضّحة: كل منطقة تقود جزءاً (سخّان K1، محرّك Q1، مضخّة Q2، باب Q3، صمّام Q4، حسّاسات J2)`,
    `Annotated washer PCB: dedicated zone for every part (K1 heater, Q1+OP1 motor, Q2 pump, Q3 door lock, Q4 valve, J2 sensors)`
  );
}

export const WashingMachinePcbView: React.FC<Props> = ({ params, sim, lang, mode = '3d' }) => {
  const [selectedZone, setSelectedZone] = useState<string | null>(null);
  const [hoveredZone, setHoveredZone] = useState<string | null>(null);
  const focusZone = hoveredZone ?? selectedZone;

  const fault = params.fault;
  const doorLocked = params.doorClosed && fault !== 'door-lock';
  const valveOn = params.running && doorLocked && params.phase === 'fill' && params.waterLevelPct < 92;

  const blocks: PcbBlockDef[] = [
    {
      id: 'emi',
      ref: 'J1 · F1 · RV1 · L1',
      color: '#fb923c',
      icon: 'safety',
      title: { fr: 'Entrée secteur & filtre EMI', ar: 'مدخل 230 V ومرشّح EMI', en: 'Mains input & EMI filter' },
      part: { fr: 'Prise murale 230 V~ / Terre', ar: 'مأخذ الكهرباء 230 V', en: '230 V~ wall mains supply' },
      signal: `230 V~ · ${sim.mainsCurrentA.toFixed(2)} A`,
      state: fault === 'triac-short' ? 'fault' : 'live',
      role: {
        fr: 'Protège toute la carte contre les courts-circuits (fusible F1), les pics réseau (varistance RV1 275 V) et filtre les parasites moteur (bobine L1 + condensateur X2 C1).',
        ar: 'تحمي اللوحة من قصر الدارة (المصهر F1) وارتفاعات الجهد (RV1) وتصفّي تشويش المحرّك (L1 + C1).',
        en: 'Protects the board from shorts (F1 fuse), grid surges (RV1 MOV 275 V), and filters motor EMI noise (L1 + X2 C1).',
      },
      checkTip: {
        fr: 'Hors tension : vérifier la continuité de F1 (< 1 Ω) et l’absence de trace brûlée sur RV1.',
        ar: 'دون كهرباء: افحص استمرارية F1 (< 1 Ω) وسلامة RV1.',
        en: 'Power off: check F1 continuity (< 1 Ω) and inspect RV1 for scorch marks.',
      },
    },
    {
      id: 'smps',
      ref: 'BR1 · C2 · U1 · L2',
      color: '#38bdf8',
      icon: 'power',
      title: { fr: 'Alimentation BT (SMPS)', ar: 'مزوّد الجهد المنخفض SMPS', en: 'Low-voltage SMPS' },
      part: { fr: 'Bus 5 V / 12 V carte & relais', ar: 'تغذية 5 V / 12 V للوحة', en: '5 V / 12 V logic & relay rail' },
      signal: '325 V DC → 12 V / 5 V',
      state: 'live',
      role: {
        fr: 'Redresse le 230 V~ en 325 V DC (BR1 + C2), puis le circuit LNK304 (U1) découpe et abaisse la tension via L2 pour alimenter le microcontrôleur et les bobines relais.',
        ar: 'تقوّم 230 V إلى 325 V DC ثم تخفّضها عبر LNK304 وL2 لتغذية المعالج وملفات المرحّلات.',
        en: 'Rectifies 230 V~ to 325 V DC (BR1 + C2), then LNK304 (U1) + L2 steps it down to power the MCU and relay coils.',
      },
      checkTip: {
        fr: 'Mesurer 325 V DC aux bornes de C2 (attention HT) et 5 V / 12 V stables en sortie de L2.',
        ar: 'قِس 325 V DC على C2 (حذر!) و5 V / 12 V مستقرة عند خرج L2.',
        en: 'Check 325 V DC across C2 (caution!) and stable 5 V / 12 V at L2 output.',
      },
    },
    {
      id: 'heater',
      ref: 'K1 · R_H · LD0',
      color: '#f59e0b',
      icon: 'power',
      title: { fr: 'Étage chauffage', ar: 'مرحلة التسخين', en: 'Heater relay stage' },
      part: { fr: 'Résistance thermo-plongeante 2000 W', ar: 'سخّان الماء 2000 W', en: '2000 W immersion heater' },
      signal: sim.heaterOn ? '230 V~ ON · 2000 W' : '230 V~ OFF · 0 W',
      state: fault === 'heater-open' ? 'fault' : sim.heaterOn ? 'on' : 'off',
      role: {
        fr: 'Le relais électromécanique K1 commute la forte intensité (~8,7 A) vers la résistance de cuve lorsque la NTC indique une eau trop froide.',
        ar: 'يصل المرحّل K1 التيار الكبير (~8.7 A) إلى السخّان عندما يشير حسّاس NTC لبرودة الماء.',
        en: 'Electromechanical relay K1 switches high current (~8.7 A) to the tub heater when NTC reads below setpoint.',
      },
      checkTip: {
        fr: 'Débranchée : mesurer ~26 Ω entre les cosses de la résistance ; soudures K1 à inspecter (échauffement).',
        ar: 'مفصولة: يجب قياس نحو 26 Ω على السخّان وفحص لحامات K1.',
        en: 'Unplugged: heater reads ~26 Ω; inspect K1 solder joints for overheating cracks.',
      },
    },
    {
      id: 'motor',
      ref: 'OP1 · Q1 · LD1',
      color: '#eab308',
      icon: 'power',
      title: { fr: 'Variateur moteur tambour', ar: 'مغيّر سرعة محرّك الحوض', en: 'Drum motor triac drive' },
      part: { fr: 'Moteur universel + balais (tambour)', ar: 'المحرّك العام للحوض', en: 'Universal drum motor' },
      signal: `α = ${Math.round(sim.triacAngleDeg)}° · ${Math.round(sim.actualRpm)} rpm`,
      state: fault === 'triac-short' ? 'fault' : sim.actualRpm > 0 ? 'on' : 'off',
      role: {
        fr: 'L’optotriac MOC3021 (OP1) isole le MCU et amorce le triac BTA16 (Q1) par angle de phase α pour réguler lavage (50 rpm) et essorage (1200 rpm).',
        ar: 'يعزل OP1 المعالج ويقدح ترياك BTA16 بزاوية الطور α للتحكم في سرعتي الغسل والعصر.',
        en: 'MOC3021 optotriac (OP1) isolates the MCU and fires BTA16 triac (Q1) via phase-angle α from wash to spin speeds.',
      },
      checkTip: {
        fr: 'Si le moteur s’emballe dès la mise sous tension : tester Q1 entre MT1 et MT2 (court-circuit = HS).',
        ar: 'إذا انطلق المحرّك فوراً بأقصى سرعة: افحص Q1 بين MT1 وMT2 (قصر = تالف).',
        en: 'If motor surges to full speed immediately: test Q1 MT1–MT2 for a short circuit.',
      },
    },
    {
      id: 'pump',
      ref: 'Q2 · LD2',
      color: '#22c55e',
      icon: 'power',
      title: { fr: 'Commande pompe vidange', ar: 'قيادة مضخّة التصريف', en: 'Drain pump triac' },
      part: { fr: 'Pompe de vidange synchrone 30 W', ar: 'مضخّة تصريف الماء 30 W', en: '30 W drain pump' },
      signal: sim.pumpJammed ? '48 W · BLOQUÉE' : sim.drainPumpOn ? '230 V~ ON · 30 W' : 'OFF',
      state: sim.pumpJammed ? 'fault' : sim.drainPumpOn ? 'on' : 'off',
      role: {
        fr: 'Petit triac Z0107 (Q2) alimentant la pompe de vidange magnétique pendant la vidange et l’essorage.',
        ar: 'ترياك صغير Z0107 يغذّي مضخّة التصريف المغناطيسية أثناء التفريغ والعصر.',
        en: 'Small Z0107 triac (Q2) powers the synchronous drain pump during drain and spin cycles.',
      },
      checkTip: {
        fr: 'Bobine pompe typique : 150–250 Ω. Vérifier aussi la présence d’un objet bloquant l’hélice.',
        ar: 'مقاومة ملف المضخّة عادة 150–250 Ω؛ تأكد من عدم وجود جسم يعيق المروحة.',
        en: 'Typical pump coil reads 150–250 Ω. Check impeller for trapped debris.',
      },
    },
    {
      id: 'door',
      ref: 'Q3 · LD3',
      color: '#f87171',
      icon: 'safety',
      title: { fr: 'Verrouillage hublot (PTC)', ar: 'قفل باب الغسّالة (PTC)', en: 'Door lock PTC triac' },
      part: { fr: 'Sécurité de porte / verrou PTC', ar: 'مغلاق الباب الحراري PTC', en: 'Thermal PTC door latch' },
      signal: fault === 'door-lock' ? 'DÉFAUT VERROU' : doorLocked ? '230 V~ VERROUILLÉ' : 'OUVERT',
      state: fault === 'door-lock' ? 'fault' : doorLocked ? 'on' : 'safe',
      role: {
        fr: 'Le triac Q3 alimente la pastille PTC du verrou. En chauffant, le bilame verrouille mécaniquement la porte et ferme le contact de sécurité autorisant le cycle.',
        ar: 'يغذّي الترياك Q3 عنصر PTC داخل القفل لإغلاق الباب ميكانيكياً وإرسال إشارة الأمان لبدء الدورة.',
        en: 'Triac Q3 energizes the PTC pill; its bimetal latch locks the door and closes the safety interlock.',
      },
      checkTip: {
        fr: 'Pas de départ cycle = mesurer 230 V~ en entrée du verrou puis la fermeture du retour vers le MCU.',
        ar: 'إذا لم تبدأ الدورة: تحقّق من وصول 230 V إلى القفل وإغلاق تماس العودة.',
        en: 'No cycle start: check 230 V~ to the latch and verify the feedback contact closes.',
      },
    },
    {
      id: 'valve',
      ref: 'Q4 · LD4',
      color: '#38bdf8',
      icon: 'power',
      title: { fr: 'Commande électrovanne', ar: 'قيادة صمّام الماء', en: 'Inlet valve triac' },
      part: { fr: 'Électrovanne d’arrivée d’eau (EV1)', ar: 'صمّام دخول الماء الكهربائي', en: 'Water inlet solenoid valve' },
      signal: valveOn ? '230 V~ ON · 8 W' : 'OFF',
      state: valveOn ? 'on' : 'off',
      role: {
        fr: 'Le triac Q4 ouvre l’électrovanne d’eau froide tant que le pressostat (J2/PR) n’a pas atteint la fréquence correspondant au niveau cible.',
        ar: 'يفتح الترياك Q4 صمّام الماء حتى يصل حسّاس المستوى (PR) إلى التردّد المطلوب.',
        en: 'Triac Q4 opens the inlet solenoid until the pressure switch (J2/PR) hits the target level frequency.',
      },
      checkTip: {
        fr: 'Bobine EV1 typique : 3,5–4,2 kΩ. Filtre d’entrée à nettoyer si remplissage trop lent.',
        ar: 'مقاومة ملف الصمّام 3.5–4.2 kΩ؛ نظّف المصفاة إذا كان الامتلاء بطيئاً.',
        en: 'Typical EV1 coil is 3.5–4.2 kΩ. Clean inlet mesh if filling is slow.',
      },
    },
    {
      id: 'sensors',
      ref: 'J2 (NTC/PR/TA)',
      color: '#f0abfc',
      icon: 'logic',
      title: { fr: 'Entrées capteurs & retours', ar: 'مداخل الحسّاسات والإرجاع', en: 'Sensors & feedback bus' },
      part: { fr: 'Sonde NTC, pressostat, tachymètre', ar: 'حسّاس الحرارة، المستوى، السرعة', en: 'NTC probe, pressostat, tacho' },
      signal: `${sim.ntcKOhm.toFixed(1)} kΩ · ${(sim.pressostatHz / 1000).toFixed(1)} kHz · ${sim.tachoHz.toFixed(0)} Hz`,
      state: fault === 'ntc-drift' || fault === 'tacho-open' ? 'fault' : 'live',
      role: {
        fr: 'Rassemble les 3 signaux vitaux lus par le MCU : température d’eau (NTC), niveau d’eau fréquentiel (pressostat) et vitesse réelle tambour (tachy).',
        ar: 'تجمع الإشارات الثلاث الأساسية: الحرارة (NTC)، مستوى الماء (تردّد)، وسرعة الحوض (تاكو).',
        en: 'Collects the 3 key feedback signals: water temp (NTC), water level frequency (PR), and actual drum RPM (TA).',
      },
      checkTip: {
        fr: 'Tachymètre en bout d’arbre moteur : ~60–180 Ω et quelques volts AC en tournant le tambour à la main.',
        ar: 'حسّاس التاكو: 60–180 Ω وبضعة فولتات متردّدة عند تدوير الحوض باليد.',
        en: 'Motor tacho coil: ~60–180 Ω and a few AC volts when spinning the drum by hand.',
      },
    },
    {
      id: 'mcu',
      ref: 'U2 · Y1 · DS1 · BZ1',
      color: '#818cf8',
      icon: 'logic',
      title: { fr: 'Cœur logique & IHM', ar: 'المعالج والواجهة', en: 'MCU logic & HMI' },
      part: { fr: 'Microcontrôleur, afficheur, buzzer', ar: 'المتحكّم الدقيق، الشاشة، الجرس', en: 'Microcontroller, display, buzzer' },
      signal: sim.errorCode ? `ERR ${sim.errorCode}` : `5 V · 16 MHz · ${sim.phaseMeta.step}`,
      state: sim.errorCode ? 'fault' : 'live',
      role: {
        fr: 'Exécute le programme de lavage, vérifie la sécurité porte, ajuste α du moteur selon la tachy et déclenche les codes erreur sur DS1 + BZ1.',
        ar: 'ينفّذ برنامج الغسيل ويراقب أمان الباب ويضبط سرعة المحرّك ويُظهر رموز الأعطال.',
        en: 'Runs the wash cycle FSM, checks door interlock, regulates motor speed via tacho, and displays error codes.',
      },
      checkTip: {
        fr: 'Vérifier l’alimentation 5 V propre sur U2 et l’oscillation du quartz Y1 (16 MHz) avant de déclarer le MCU HS.',
        ar: 'تأكد من وجود 5 V مستقرة على U2 وعمل الكوارتز Y1 قبل الحكم بتلف المعالج.',
        en: 'Verify clean 5 V on U2 and 16 MHz oscillation on Y1 before condemning the MCU.',
      },
    },
  ];

  return (
    <div className="space-y-3">
      {mode === '2d' ? (
        <AppliancePcb2D
          spec={buildWashPcb2DSpec(params, sim)}
          lang={lang}
          focusZone={focusZone}
          onSelectZone={setSelectedZone}
          onHoverZone={setHoveredZone}
        />
      ) : mode === 'top' ? (
        <PcbTopView>
          <PcbFrame
            lang={lang}
            build={(b) => buildBoard(b, params, sim, lang, focusZone)}
            umax="325 V"
            tag="WASH·MAIN rev C · 230 V~"
          />
        </PcbTopView>
      ) : (
        <PcbFrame
          lang={lang}
          build={(b) => buildBoard(b, params, sim, lang, focusZone)}
          umax="325 V"
          tag="WASH·MAIN rev C · 230 V~"
        />
      )}
      <PcbBlockLegend
        lang={lang}
        blocks={blocks}
        activeId={selectedZone}
        onSelect={setSelectedZone}
        onHover={setHoveredZone}
      />
    </div>
  );
};
