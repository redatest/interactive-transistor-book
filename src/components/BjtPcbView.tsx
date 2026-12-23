import React from 'react';
import { Lang, tr } from '../types';
import { SimParams, SimReadout, fingerResistance } from '../utils/physics';
import { ampParamsFromSim, computeAmplifier } from '../utils/amplifier';
import { Pcb, PcbFrame, Pt, clamp, rCode } from './pcb/PcbEngine';

/**
 * Vue « carte électronique » réaliste de la filière transistor bipolaire : une carte par
 * exemple du cours, avec les composants et valeurs de la nomenclature du livre. Les tensions
 * (couleur des pistes) et courants (impulsions) viennent de la simulation de l'exemple.
 */

interface Props {
  params: SimParams;
  sim: SimReadout;
  lang: Lang;
}

const PINK = '#f0abfc';
const AMBER = '#fcd34d';
const SKY = '#7dd3fc';
const ORANGE = '#fdba74';
const GREEN = '#86efac';
const RED = '#f87171';

const TOP = 12;
const BOT = 54;

const fI = (mA: number) => (mA >= 1000 ? `${(mA / 1000).toFixed(2)} A` : mA >= 1 ? `${mA.toFixed(mA < 10 ? 1 : 0)} mA` : `${(mA * 1000).toFixed(0)} µA`);
const fUA = (uA: number) => (uA >= 1000 ? `${(uA / 1000).toFixed(2)} mA` : uA >= 1 ? `${uA.toFixed(uA < 10 ? 2 : 0)} µA` : `${(uA * 1000).toFixed(0)} nA`);
const fR = (r: number) => (r >= 1e6 ? `${(r / 1e6).toFixed(2)} MΩ` : r >= 1000 ? `${(r / 1000).toFixed(0)} kΩ` : `${r.toFixed(0)} Ω`);

/** Supply voltage of each chapter example, as given in the book's parts list. */
export function bjtSupplyV(p: SimParams): number {
  switch (p.exampleId) {
    case 'plant':
    case 'logic-probe':
    case 'motor-pwm':
      return 3;
    case 'charge-pump':
    case 'bike-flasher':
    case 'joule-thief':
      return p.cellVoltage || 1.5;
    case 'cap-base':
    case 'darlington-stages':
    case 'second-simplest':
    case 'eight-million':
    case 'mains-hum':
    case 'touch-latch':
    case 'dark-schmitt':
    case 'clap-sound':
    case 'flipflop-2led':
    case 'chaser-3led':
      return 6;
    case 'courtesy-light':
    case 'night-light':
    case 'motor-relay':
    case 'bjt-lowside':
    case 'bjt-highside':
    case 'push-pull':
    case 'bjt-hbridge':
      return 12;
    case 'solar-charger':
      return 18;
    case 'series-regulator':
    case 'current-limit':
      return p.regVin ?? 12;
    case 'bjt-parallel':
      return 12;
    case 'bjt-soa':
      return p.btVce ?? 40;
    case 'constant-current':
      return p.supplyV;
    case 'half-rail-challenge':
    case 'ce-gain':
      return 5;
    default:
      return 9;
  }
}

type Q = { c: Pt; b: Pt; e: Pt };

function buildBoard(b: Pcb, p: SimParams, sim: SimReadout, lang: Lang): string {
  const V = bjtSupplyV(p);
  const vn = (v: number) => clamp(v / V, 0, 1);
  const fc = clamp(sim.icMA / 25, 0, 1);
  const fb = clamp(sim.ibUA / 200, 0.05, 1) * (sim.ibUA > 0.01 ? 1 : 0);
  const on = sim.conducting;
  const glowQ = (x: boolean) => (x ? { color: '#fde047', amount: 0.15 } : undefined);
  /** TO-92 : brochage C-B-E (BC547/557/337/338) ; flip = composant retourné (E-B-C). */
  const q92 = (ref: string, x: number, y: number, label: string, active = on, flip = false): Q => {
    const p3 = b.to92(ref, x, y, label, glowQ(active));
    return flip ? { e: p3[0], b: p3[1], c: p3[2] } : { c: p3[0], b: p3[1], e: p3[2] };
  };
  const J1 = (label = `${V} V`, pins: [string, string] = ['+', '−']) => b.terminal('J1', 8, 32, 90, label, pins);
  const plus = (j: { p1: Pt }, xEnd: number, extra: Pt[][] = [], flow = fc, v = 1) => b.net({ paths: [[j.p1, [16, j.p1[1]], [16, TOP], [xEnd, TOP]], ...extra], v, flow });
  const gnd = (j: { p2: Pt }, xEnd: number, extra: Pt[][] = [], flow = fc, v = 0) => b.net({ paths: [[[xEnd, BOT], [16, BOT], [16, j.p2[1]], j.p2], ...extra], v, flow, rev: v > 0 });
  const ledRes = (refR: string, refD: string, x: number, yR: number, yD: number, code: string, lit: number, color = '#ef4444') => {
    const r = b.res(refR, x, yR, 90, code);
    const d = b.led(refD, x, yD, 90, lit, color);
    b.net({ paths: [[r.p2, d.p1]], v: vn(V - 0.5 * (1 - lit)), flow: lit > 0.02 ? fc : 0, w: 1.1 });
    return { top: r.p1, bot: d.p2 };
  };
  const callIb = (x: number, y: number, dx = -60, dy = 70) => b.co(x, y, 0.2, `I_B = ${fUA(sim.ibUA)}`, SKY, dx, dy);
  const callIc = (x: number, y: number, dx = 60, dy = -60) => b.co(x, y, 0.2, `I_C = ${fI(sim.icMA)}`, ORANGE, dx, dy);
  const ex = p.exampleId;

  // =============================================================== CHAPITRE 1
  if (ex === 'simplest' || ex === 'tester') {
    const rev = ex === 'tester' && p.batteryReversed;
    const pnp = ex === 'tester' && p.transistorType === 'PNP';
    const j = J1('9 V', rev ? ['−', '+'] : ['+', '−']);
    const t = b.touch('T1', 30, 26, tr(lang, 'DOIGT', 'إصبع', 'FINGER'), { color: '#fda4af', amount: p.pressure / 140 });
    const q = q92('Q1', 50, 40, ex === 'tester' ? (pnp ? 'BC557' : 'BC547') : 'BC547');
    const lr = ledRes('R1', 'D1', 64, 19, 28, ex === 'tester' ? '102' : '221', sim.brightness);
    const vTop = rev ? 0 : 1;
    plus(j, 64, [[[30, TOP], t.a], [[64, TOP], lr.top]], fc, vTop);
    b.net({ paths: [[t.b, [30, 46], [50, 46], q.b]], v: rev ? 0 : vn(sim.vbe), flow: fb, w: 1 });
    b.net({ paths: [[lr.bot, [64, 34], [q.c[0], 34], q.c]], v: rev ? 0 : vn(sim.vc), flow: fc });
    gnd(j, q.e[0], [[q.e, [q.e[0], BOT]]], fc, rev ? 1 : 0);
    b.co(30, 26, 0.2, `${tr(lang, 'R_peau', 'R_الجلد', 'R_skin')} ≈ ${fR(fingerResistance(p.pressure))}`, PINK, -70, -60);
    callIb(40, 46);
    callIc(64, 34, 80, 10);
    b.co(50, 40, 7, `V_CE = ${sim.vce.toFixed(2)} V · β = 200`, AMBER, 40, -95);
    if (ex === 'tester')
      return on
        ? tr(lang, `Testeur : ${pnp ? 'PNP' : 'NPN'} et polarité de la pile concordent → la LED s’allume`, `المختبر: نوع ${pnp ? 'PNP' : 'NPN'} وقطبية البطارية متوافقان ← يضيء الـLED`, `Tester: ${pnp ? 'PNP' : 'NPN'} and battery polarity match → LED on`)
        : tr(lang, `Testeur : ${pnp ? 'PNP' : 'NPN'} avec cette polarité → aucun courant`, `المختبر: ${pnp ? 'PNP' : 'NPN'} مع هذه القطبية ← لا تيار`, `Tester: ${pnp ? 'PNP' : 'NPN'} with this polarity → no current`);
    return tr(lang, 'Le doigt sur T1 relie la base au +9 V : I_B de quelques µA, I_C = 200 × I_B dans R1 (220 Ω) et la LED', 'الإصبع على T1 يصل القاعدة بـ +9 V: تيار I_B بضع µA وI_C = 200 × I_B عبر R1 والـLED', 'The finger on T1 links the base to +9 V: a few µA of I_B, I_C = 200 × I_B through R1 (220 Ω) and the LED');
  }

  if (ex === 'plant') {
    const j = J1('3 V');
    const r = b.res('R1', 30, 18, 90, '224');
    const t = b.touch('S1', 30, 30, tr(lang, 'SONDES (terre)', 'مجسات (تربة)', 'PROBES (soil)'), { color: '#78350f', amount: 0.2 + 0.5 * (p.pressure / 100) });
    const q = q92('Q1', 50, 40, 'BC547');
    const d = b.led('D1', q.c[0], 26, 90, sim.brightness);
    plus(j, q.c[0], [[[30, TOP], r.p1], [[q.c[0], TOP], d.p1]]);
    b.net({ paths: [[r.p2, t.a]], v: vn(2.5), flow: fb, w: 1 });
    b.net({ paths: [[t.b, [30, 46], [50, 46], q.b]], v: vn(sim.vbe), flow: fb, w: 1 });
    b.net({ paths: [[d.p2, q.c]], v: vn(sim.vc), flow: fc });
    gnd(j, q.e[0], [[q.e, [q.e[0], BOT]]]);
    b.co(30, 30, 0.2, `${tr(lang, 'humidité', 'الرطوبة', 'moisture')} ${p.pressure} %`, '#d6a36a', -60, -75);
    b.co(30, 18, 0.7, 'R1 = 220 kΩ', PINK, 80, -60);
    callIb(40, 46);
    callIc(q.c[0], 32, 80, 0);
    return tr(lang, 'Plante : la terre humide entre les sondes S1 ferme le circuit de base (220 kΩ), la LED rouge limite seule I_C ≈ 2 mA', 'النبتة: التربة الرطبة بين المجسات S1 تغلق دارة القاعدة (220 kΩ)', 'Plant: wet soil between probes S1 closes the base circuit (220 kΩ); the red LED alone limits I_C ≈ 2 mA');
  }

  if (ex === 'staircase') {
    const j = J1('9 V');
    const t = b.touch('T1', 24, 22, tr(lang, 'PLAQUES', 'صفائح', 'PLATES'), { color: '#fda4af', amount: p.pressure / 140 });
    const rpd = b.res('R2', 28, 51, 90, '104');
    const xs = [40, 54, 68, 82];
    const rl = b.res('R1', 34, TOP, 0, '101');
    const qs = xs.map((x, i) => q92(`Q${i + 1}`, x, 42, 'BC547', sim.staircaseLeds > i));
    const ds = xs.map((x, i) => b.led(`D${i + 1}`, x - 2.54, 24, 90, sim.staircaseLeds > i ? 1 : 0, ['#4ade80', '#a3e635', '#facc15', '#ef4444'][i]));
    plus(j, rl.p1[0], [[[24, TOP], t.a]]);
    b.net({ paths: [[rl.p2, [xs[3] - 2.54, TOP]], ...ds.map((d) => [[d.p1[0], TOP], d.p1] as Pt[])], v: vn(V - 0.1 * sim.staircaseLeds), flow: fc });
    ds.forEach((d, i) => b.net({ paths: [[d.p2, qs[i].c]], v: sim.staircaseLeds > i ? vn(0.2) : vn(V - 2), flow: sim.staircaseLeds > i ? 0.5 : 0 }));
    const vBase = 9 * (100000 / (100000 + fingerResistance(p.pressure)));
    b.net({ paths: [[t.b, [24, 48], [40, 48], qs[0].b]], v: vn(Math.min(vBase, 2.4)), flow: fb, w: 1 });
    for (let i = 0; i < 3; i++) {
      const dd = b.diode(`D${i + 5}`, (xs[i] + xs[i + 1]) / 2, 48, 0, { label: '4148' });
      b.net({ paths: [[[xs[i], 48], dd.p1]], v: vn(Math.min(vBase, 2.4 - i * 0.6)), flow: sim.staircaseLeds > i + 1 ? fb : 0, w: 0.9 });
      b.net({ paths: [[dd.p2, [xs[i + 1], 48], qs[i + 1].b]], v: vn(Math.max(0, Math.min(vBase, 2.4) - (i + 1) * 0.6)), flow: sim.staircaseLeds > i + 1 ? fb : 0, w: 0.9 });
    }
    gnd(j, xs[3] + 2.54, [[[28, 48], rpd.p1], [rpd.p2, [28, BOT]]]);
    // émetteurs vers la masse par la face du dessous (passent sous la chaîne de diodes)
    qs.forEach((q) => b.net({ paths: [[[q.e[0], 52], [q.e[0], BOT]]], bottom: [b.bottomBridge([q.e, [q.e[0], 52]])], v: 0, flow: 0.4 }));
    b.co(24, 22, 0.2, `V_base ≈ ${vBase.toFixed(2)} V`, PINK, -40, -60);
    b.co(61, 48, 1, tr(lang, 'chaîne 1N4148 : +0,6 V par marche', 'سلسلة 1N4148: +0.6 V لكل درجة', '1N4148 chain: +0.6 V per step'), AMBER, 40, 75);
    b.co(xs[3] - 2.54, 24, 1.2, `${sim.staircaseLeds} / 4 LED`, GREEN, 60, -40);
    return tr(lang, 'Escalier : la chaîne de diodes D5-D7 décale chaque base de 0,6 V, les LED s’allument une à une', 'الدرج: سلسلة الثنائيات D5-D7 تزيح كل قاعدة 0.6 V فتضيء المصابيح واحدًا تلو الآخر', 'Staircase: diodes D5-D7 shift each base by 0.6 V, LEDs light one after another');
  }

  // =============================================================== CHAPITRE 2
  if (ex === 'logic-probe') {
    const j = J1('3 V');
    const hi = p.logicInput === 'HIGH';
    const lo = p.logicInput === 'LOW';
    const q1 = q92('Q1', 40, 40, 'BC557', lo, true); // PNP : E à droite
    const q2 = q92('Q2', 70, 40, 'BC547', hi);
    const dg = b.led('D1', q1.e[0], 20, 90, lo ? 1 : 0, '#22c55e');
    const r1 = b.res('R1', q1.e[0], 31, 90, '101');
    const r3 = b.res('R3', 48, 46, 0, '103');
    const r4 = b.res('R4', 62, 46, 0, '103');
    const dr = b.led('D2', 80, 43, 90, hi ? 1 : 0, '#ef4444');
    const r2 = b.res('R2', 80, 50, 90, '101');
    const fl = hi || lo ? 0.6 : 0;
    plus(j, q2.c[0], [[[dg.p1[0], TOP], dg.p1], [[q2.c[0], TOP], q2.c]], fl);
    b.net({ paths: [[dg.p2, r1.p1]], v: lo ? vn(0.9) : vn(1.5), flow: lo ? fl : 0, w: 1.1 });
    b.net({ paths: [[r1.p2, q1.e]], v: vn(lo ? 0.8 : 1.4), flow: lo ? fl : 0, w: 1.1 });
    b.net({ paths: [[q1.b, [40, 46], r3.p1]], v: vn(lo ? 0.2 : 1.4), flow: lo ? 0.2 : 0, w: 0.9 });
    const tipV = hi ? 3 : lo ? 0 : 1.5;
    b.padTht(55, 50, 1.6);
    b.text(55, 54.5 - 1, tr(lang, 'POINTE', 'الرأس', 'TIP'), 1.9, 'middle', '#fde68a');
    b.net({ paths: [[r3.p2, [55, 46], [55, 50]], [[55, 46], r4.p1]], v: vn(tipV), flow: fl * 0.3, w: 1 });
    b.net({ paths: [[r4.p2, [70, 46], q2.b]], v: vn(hi ? 2.4 : 1.5), flow: hi ? 0.2 : 0, w: 0.9 });
    b.net({ paths: [[q2.e, [80, 40], dr.p1]], v: vn(hi ? 2.2 : 1.5), flow: hi ? fl : 0, w: 1.1 });
    b.net({ paths: [[dr.p2, r2.p1]], v: vn(0.5), flow: hi ? fl : 0, w: 1.1 });
    gnd(j, 80, [[r2.p2, [80, BOT]]], fl);
    b.net({ paths: [[[q1.c[0], 52], [q1.c[0], BOT]]], bottom: [b.bottomBridge([q1.c, [q1.c[0], 52]])], v: 0, flow: lo ? fl : 0 });
    b.co(55, 50, 0.2, `${tr(lang, 'entrée', 'الدخل', 'input')} : ${p.logicInput}`, AMBER, -30, -150);
    b.co(q1.e[0], 20, 1.2, tr(lang, 'BAS → LED verte', 'LOW ← أخضر', 'LOW → green LED'), GREEN, -110, -40);
    b.co(80, 43, 1.2, tr(lang, 'HAUT → LED rouge', 'HIGH ← أحمر', 'HIGH → red LED'), RED, 50, -60);
    return tr(lang, 'Sonde logique : LED verte + BC557 + BC547 + LED rouge en série = 5 V > 3 V, rien ne s’allume pointe en l’air', 'مسبار منطقي: أخضر + BC557 + BC547 + أحمر على التسلسل = 5 V > 3 V', 'Logic probe: green LED + BC557 + BC547 + red LED in series = 5 V > 3 V, nothing lights with the tip floating');
  }

  // =============================================================== CHAPITRE 3
  if (ex === 'cap-base') {
    const j = J1('6 V');
    const sw = b.button('SW1', 28, 20);
    const c = b.cap('C1', 42, 22, 0, p.capValueUF * 1e-6, 16, { charge: p.capTriggered ? p.capCharge : 0 });
    const r2 = b.res('R2', 44.5 + (c.r > 3.5 ? 1 : 0), 50, 90, '104');
    const q1 = q92('Q1', 54, 40, 'BC547');
    const q2 = q92('Q2', 68, 40, 'BC547');
    const lr = ledRes('R1', 'D1', 80, 19, 28, '221', sim.brightness);
    plus(j, 80, [[[sw.p1[0], TOP], sw.p1], [[80, TOP], lr.top]]);
    b.net({ paths: [[sw.p2, [36, 20], [36, 22], c.p1]], v: p.capTriggered ? 1 : 0, flow: p.capTriggered ? fb : 0, w: 1 });
    b.net({ paths: [[c.p2, [c.p2[0], 46], [54, 46], q1.b], [[c.p2[0], 46], [r2.p1[0], 46], r2.p1]], v: vn(p.capTriggered ? 1.2 * (1 - p.capCharge) : 0), flow: fb, w: 1 });
    b.net({ paths: [[q1.e, [q1.e[0], 44], [68, 44], q2.b]], v: vn(0.6), flow: fb, w: 1 });
    b.net({ paths: [[q1.c, [q1.c[0], 34], [80, 34], lr.bot], [[q2.c[0], 34], q2.c]], v: vn(sim.vc), flow: fc });
    gnd(j, q2.e[0], [[q2.e, [q2.e[0], BOT]], [r2.p2, [r2.p2[0], BOT]]]);
    b.co(42, 22, c.h, `C1 = ${p.capValueUF} µF · ${Math.round((p.capTriggered ? p.capCharge : 0) * 100)} %`, PINK, -20, -80);
    b.co(28, 20, 4.8, tr(lang, 'Toucher', 'لمس', 'Touch'), AMBER, -60, -50);
    callIc(80, 34, 60, 30);
    return tr(lang, 'Le courant de charge de C1 traverse la base de Q1 (paire Q1-Q2) : la LED s’éteint quand C1 est chargé, τ = R·C', 'تيار شحن C1 يعبر قاعدة Q1 (الزوج Q1-Q2): ينطفئ الـLED عند امتلاء C1', 'C1 charging current flows into Q1’s base (pair Q1-Q2): the LED goes out once C1 is charged, τ = R·C');
  }

  if (ex === 'courtesy-light') {
    const j = J1('12 V');
    const door = p.doorOpen || (p.capTriggered && p.capCharge < 0.02);
    const c = b.cap('C1', 34, 20, 90, 47e-6, 16, { charge: p.capTriggered ? 1 - p.capCharge : 0 });
    const r2 = b.res('R2', 42, 20, 90, '104');
    const sw = b.button('SW1', 26, 44);
    const r1 = b.res('R1', 48, 34, 0, '104');
    const q1 = q92('Q1', 58, 26, 'BC557', on, true); // E-B-C
    const r3 = b.res('R3', 66, 26, 0, '103');
    const q2p = b.to220('Q2', 76, 44, 'BD679', on ? 0.25 : 0);
    const q2 = { b: q2p[0], c: q2p[1], e: q2p[2] };
    const lamp = b.lamp('LA1', 90, 22, sim.brightness);
    const xNode = clamp(p.capTriggered ? 1 - p.capCharge : 1, 0, 1);
    plus(j, lamp.p1[0], [[[34, TOP], c.p1], [[42, TOP], r2.p1], [[q1.e[0], TOP], q1.e], [[lamp.p1[0], TOP], lamp.p1]]);
    b.net({ paths: [[c.p2, [34, 30], [34, 44], sw.p2], [r2.p2, [42, 30], [34, 30]], [[34, 34], r1.p1]], v: vn(V * (1 - xNode)), flow: 0.15, w: 1 });
    b.net({ paths: [[r1.p2, [58, 34], q1.b]], v: vn(V - 0.7), flow: fb, w: 0.9 });
    b.net({ paths: [[q1.c, r3.p1]], v: vn(on ? 11 : 0), flow: fb, w: 0.9 });
    b.net({ paths: [[r3.p2, [q2.b[0], 26], q2.b]], v: vn(on ? 1.3 : 0), flow: fb, w: 0.9 });
    b.net({ paths: [[lamp.p2, [lamp.p2[0], 36], [q2.c[0], 36], q2.c]], v: vn(on ? 1 : V), flow: fc });
    gnd(j, q2.e[0], [[q2.e, [q2.e[0], BOT]], [sw.p1, [sw.p1[0], BOT]]]);
    b.co(26, 44, 4.8, door ? tr(lang, 'portière ouverte', 'الباب مفتوح', 'door open') : tr(lang, 'portière fermée', 'الباب مغلق', 'door closed'), AMBER, -50, 60);
    b.co(34, 20, c.h, 'C1 = 47 µF', PINK, -40, -60);
    b.co(90, 22, 10, `${tr(lang, 'plafonnier', 'المصباح', 'dome lamp')} ${Math.round(sim.brightness * 100)} %`, ORANGE, -40, -50);
    return tr(lang, 'Plafonnier : C1 (47 µF) se recharge par R2 (100 kΩ) et maintient BC557 → BD679 → lampe 12 V allumés quelques secondes', 'مصباح السقف: C1 يُشحن عبر R2 ويبقي BC557 ← BD679 ← المصباح مضاءً لثوانٍ', 'Courtesy light: C1 (47 µF) recharges through R2 (100 kΩ) and keeps BC557 → BD679 → 12 V lamp on for a few seconds');
  }

  // =============================================================== CHAPITRE 4
  if (ex === 'darlington-stages' || ex === 'second-simplest' || ex === 'eight-million' || ex === 'mains-hum') {
    const n = ex === 'darlington-stages' ? p.stages : ex === 'second-simplest' ? 2 : 3;
    const j = J1('6 V');
    const ac = ex === 'mains-hum';
    let inP: Pt;
    if (ex === 'eight-million' || ex === 'mains-hum') {
      const field = clamp(1 - (p.proximityCm - 1) / (ex === 'eight-million' ? 14 : 11), 0, 1);
      inP = b.antenna(20, 46, 9, field);
      b.co(24.5, 46, 0.2, `${tr(lang, 'distance', 'المسافة', 'distance')} ${p.proximityCm} cm`, PINK, -30, -80);
    } else {
      const t = b.touch('T1', 24, 24, tr(lang, 'DOIGT', 'إصبع', 'FINGER'), { color: '#fda4af', amount: p.pressure / 140 });
      plus(j, 24, [[[24, TOP], t.a]]);
      inP = t.b;
      b.co(24, 24, 0.2, `${tr(lang, 'R_peau', 'R_الجلد', 'R_skin')} ≈ ${fR(fingerResistance(p.pressure))}`, PINK, -40, -55);
    }
    const r1 = b.res('R1', 34, 46, 0, '104');
    const xs = [46, 60, 74];
    const qs = xs.slice(0, n).map((x, i) => q92(`Q${i + 1}`, x, 40, 'BC547', on));
    for (let i = n; i < 3; i++) {
      [-2.54, 0, 2.54].forEach((dx) => b.padTht(xs[i] + dx, 40, 0.9));
      b.outline(xs[i], 39.6, 5.4, 4.4);
      b.text(xs[i], 35.6, `Q${i + 1} ${tr(lang, 'vide', 'فارغ', 'empty')}`, 1.7, 'middle', '#94a3b8');
    }
    const lr = ledRes('R3', 'D1', 86, 18, 26, '221', sim.brightness);
    b.net({ paths: [[inP, [inP[0], 46], r1.p1]], v: vn(0.6 * n + 0.3), flow: fb, ac, w: 1 });
    b.net({ paths: [[r1.p2, [46, 46], qs[0].b]], v: vn(0.6 * n), flow: fb, ac, w: 1 });
    if (ex !== 'second-simplest') {
      const r2 = b.res('R2', 40, 50.5, 90, '105');
      b.net({ paths: [[[40, 46], r2.p1]], v: vn(0.6 * n), w: 0.9 });
      b.net({ paths: [[r2.p2, [40, BOT]]], v: 0, w: 0.9 });
    }
    for (let i = 0; i < n - 1; i++) b.net({ paths: [[qs[i].e, [qs[i].e[0], 46], [xs[i + 1], 46], qs[i + 1].b]], v: vn(0.6 * (n - 1 - i)), flow: clamp(fb * 200 ** (i + 1), 0, 1), ac, w: 1 });
    const busX = qs.map((q) => q.c[0]);
    b.net({ paths: [[[busX[0], 32], [86, 32], lr.bot], ...qs.map((q) => [[q.c[0], 32], q.c] as Pt[])], v: vn(sim.vc), flow: fc, ac });
    let busTop = 86;
    if (ac) {
      const pz = b.speaker('BZ1', 70, 22, on ? 0.8 : 0, 'PIEZO', 5);
      b.net({ paths: [[pz.p1, [pz.p1[0], 32]]], v: vn(sim.vc), flow: fc * 0.4, ac, w: 1 });
      b.net({ paths: [[pz.p2, [pz.p2[0], TOP]]], v: 1, flow: fc * 0.4, ac, w: 1 });
      busTop = 86;
    }
    plus(j, busTop, [[[86, TOP], lr.top]]);
    const last = qs[n - 1];
    gnd(j, last.e[0], [[last.e, [last.e[0], BOT]]]);
    b.co(xs[0], 40, 7, `β_total = 200^${n} = ${(200 ** n).toLocaleString('fr-FR')}`, AMBER, -30, -120);
    b.co(xs[0], 46, 0.2, `${tr(lang, 'seuil', 'العتبة', 'threshold')} ${(0.6 * n).toFixed(1)} V · I_B = ${fUA(sim.ibUA)}`, SKY, 60, 85);
    callIc(86, 32, 40, 40);
    return ac
      ? tr(lang, 'Détecteur secteur : l’antenne capte le 50 Hz, les 3 BC547 en cascade font vibrer le piézo et la LED', 'كاشف الشبكة: الهوائي يلتقط 50 Hz، وثلاثة BC547 تشغّل الطنان والـLED', 'Mains detector: the antenna picks up 50 Hz, three cascaded BC547 drive the piezo and LED')
      : tr(lang, `Darlington à ${n} étage${n > 1 ? 's' : ''} : chaque émetteur alimente la base suivante, collecteurs communs vers la LED`, `دارلنغتون من ${n} مراحل: كل باعث يغذّي القاعدة التالية`, `${n}-stage Darlington: each emitter feeds the next base, collectors tied to the LED`);
  }

  // =============================================================== CHAPITRE 5
  if (ex === 'touch-latch') {
    const j = J1('6 V');
    const lat = p.latchedOn;
    const tOn = b.touch('ON', 24, 20, 'ON', { color: '#fda4af', amount: 0 }, 8, 6);
    const tOff = b.touch('OFF', 40, 19, 'OFF', { color: '#fda4af', amount: 0 }, 8, 6);
    const r4 = b.res('R4', 40, 28, 90, '474');
    const q4 = q92('Q4', 36, 36, 'BC547', false);
    const q1 = q92('Q1', 48, 44, 'BC547', lat);
    const q2 = q92('Q2', 60, 44, 'BC547', lat);
    const r2 = b.res('R2', 68, 30, 90, '472');
    const q3 = q92('Q3', 68, 22, 'BC557', lat, true); // E-B-C
    const r3 = b.res('R3', 52, 28, 0, '475');
    const lamp = b.lamp('LA1', 84, 30, lat ? 1 : 0);
    const r5 = b.res('R5', 30, 51, 90, '103');
    plus(j, q3.e[0], [[[24, TOP], tOn.a], [[40, TOP], tOff.a], [[q3.e[0], TOP], q3.e]], lat ? fc : 0);
    b.net({ paths: [[tOn.b, [24, 26], [30, 26], [30, 48], [48, 48], q1.b], [q4.c, [30, 36]], [[30, 48], r5.p1]], v: vn(lat ? 1.3 : 0), flow: lat ? 0.2 : 0, w: 1 });
    b.net({ paths: [[tOff.b, r4.p1]], v: 0.3, w: 0.9 });
    b.net({ paths: [[r4.p2, [40, 32], [36, 32], q4.b]], v: 0, w: 0.9 });
    b.net({ paths: [[q1.e, [q1.e[0], 47], [60, 47], q2.b]], v: vn(lat ? 0.6 : 0), flow: lat ? 0.3 : 0, w: 1 });
    b.net({ paths: [[q1.c, [q1.c[0], 38], [q2.c[0], 38], q2.c], [[q2.c[0], 38], [68, 38], r2.p2]], v: vn(lat ? 0.3 : V), flow: lat ? 0.4 : 0, w: 1 });
    b.net({ paths: [[r2.p1, q3.b]], v: vn(lat ? 5.3 : V), flow: lat ? 0.4 : 0, w: 0.9 });
    b.net({ paths: [[q3.c, [76, 22], [76, 30], lamp.p1], [[76, 22], [76, 17], [56, 17], [56, 28], r3.p2]], v: vn(lat ? V - 0.2 : 0), flow: lat ? fc : 0 });
    b.net({ paths: [[r3.p1, [30, 28]]], v: vn(lat ? 1.3 : 0), flow: lat ? 0.1 : 0, w: 0.8 });
    gnd(j, lamp.p2[0], [[q2.e, [q2.e[0], BOT]], [lamp.p2, [lamp.p2[0], BOT]], [r5.p2, [30, BOT]]], lat ? fc : 0);
    b.net({ paths: [[[q4.e[0], 52], [q4.e[0], BOT]]], bottom: [b.bottomBridge([q4.e, [q4.e[0], 52]])], v: 0 });
    b.co(52, 28, 0.7, tr(lang, 'R3 4M7 : verrouillage', 'R3 4M7: الإمساك', 'R3 4M7: latch'), PINK, -10, -95);
    b.co(84, 30, 10, lat ? tr(lang, 'verrouillé ON', 'مقفل ON', 'latched ON') : 'OFF', lat ? AMBER : SKY, -40, -40);
    return tr(lang, 'Interrupteur tactile : ON → Darlington Q1-Q2 → BC557 Q3 → lampe ; R3 (4,7 MΩ) verrouille, OFF fait conduire Q4', 'مفتاح لمس: ON ← دارلنغتون ← Q3 ← المصباح؛ R3 تمسك، OFF يشغّل Q4', 'Touch switch: ON → Darlington Q1-Q2 → BC557 Q3 → lamp; R3 (4.7 MΩ) latches, OFF turns Q4 on');
  }

  if (ex === 'night-light') {
    const j = J1('12 V');
    const dark = p.luxLevel <= 40;
    const ldr = b.ldr('LDR1', 26, 22, p.luxLevel / 100);
    const rv = b.pot('RV1', 26, 42, 0.5, '1M');
    const q1 = q92('Q1', 40, 26, 'BC557', dark, true);
    const r1 = b.res('R1', 48, 36, 90, '103');
    const q2 = q92('Q2', 52, 44, 'BC547', dark);
    const k = b.relay('K1', 76, 26, dark);
    const d = b.diode('D1', 58, 22, -90, { label: '4148' });
    const xV = dark ? V - 0.7 : V - 0.2;
    plus(j, k.c2[0], [[[26, TOP], ldr.p1], [[q1.e[0], TOP], q1.e], [[58, TOP], d.p2], [[k.c2[0], TOP], k.c2]]);
    b.net({ paths: [[ldr.p2, [26, 30], [rv[0][0], 30], rv[0]], [[26, 30], [40, 30], q1.b]], v: vn(xV), flow: 0.2, w: 1 });
    b.net({ paths: [[q1.c, [q1.c[0], 33], [48, 33]]], v: vn(dark ? 1.2 : 0), flow: dark ? 0.3 : 0, w: 0.9 });
    b.net({ paths: [[r1.p2, [48, 47], [52, 47], q2.b]], v: vn(dark ? 0.7 : 0), flow: dark ? 0.3 : 0, w: 0.9 });
    b.net({ paths: [[q2.c, [q2.c[0], 37], [58, 37], [58, d.p1[1]], d.p1], [[58, 37], [64, 37], [64, k.c1[1]], k.c1]], v: vn(dark ? 0.3 : V), flow: dark ? fc : 0 });
    gnd(j, q2.e[0], [[q2.e, [q2.e[0], BOT]], [rv[1], [26, 51], [rv[2][0], 51], rv[2]], [[26, 51], [26, BOT]]]);
    const j2 = b.header('J2', 90, 46, [tr(lang, 'COM', 'COM', 'COM'), 'NO']);
    b.net({ paths: [[k.com, [87, k.com[1]], [87, j2[0][1]], j2[0]]], v: 0.5, flow: dark ? 0.5 : 0, w: 1 });
    b.net({ paths: [[k.no, [k.no[0], 16], [93, 16], [93, j2[1][1]], j2[1]]], v: 0.5, flow: dark ? 0.5 : 0, w: 1 });
    b.co(90, 46, 3, tr(lang, 'vers la lampe', 'إلى المصباح', 'to lamp'), ORANGE, 20, 60);
    b.co(26, 22, 5, `${tr(lang, 'lumière', 'الضوء', 'light')} ${p.luxLevel} %`, AMBER, -50, -50);
    b.co(76, 26, 15, dark ? tr(lang, 'relais collé', 'المرحّل مغلق', 'relay ON') : tr(lang, 'relais au repos', 'المرحّل في الراحة', 'relay off'), dark ? GREEN : SKY, -20, -150);
    b.co(58, 22, 2, 'D1 1N4148', PINK, -20, -100);
    return tr(lang, 'Veilleuse : LDR + RV1 (1 MΩ) polarisent le BC557, qui sature le BC547 et colle le relais 12 V (D1 de roue libre)', 'مصباح ليلي: LDR + RV1 يستقطبان BC557 الذي يشبع BC547 ويغلق المرحّل', 'Night light: LDR + RV1 (1 MΩ) bias the BC557, which saturates the BC547 and pulls in the 12 V relay (D1 flyback)');
  }

  if (ex === 'dark-schmitt') {
    const j = J1('6 V');
    const dark = p.schmittState;
    const ldr = b.ldr('LDR1', 24, 22, p.luxLevel / 100);
    const r1 = b.res('R1', 24, 44, 90, '223');
    const q1 = q92('Q1', 34, 36, 'BC547', !dark);
    const q2 = q92('Q2', 48, 42, 'BC547', !dark);
    const q3 = q92('Q3', 62, 42, 'BC547', dark);
    const r2 = b.res('R2', 45.46, 26, 90, '472');
    const d = b.led('D1', 59.46, 24, 90, dark ? 1 : 0);
    const re = b.res('R3', 57, 51, 90, '331');
    const xV = (V * (p.luxLevel / 100)) / 1.2;
    plus(j, 59.46, [[[24, TOP], ldr.p1], [[q1.c[0], TOP], q1.c], [[45.46, TOP], r2.p1], [[59.46, TOP], d.p1]]);
    b.net({ paths: [[ldr.p2, r1.p1], [[24, 40], [34, 40], q1.b]], v: vn(xV), flow: 0.2, w: 1 });
    b.net({ paths: [[q1.e, [q1.e[0], 46], [48, 46], q2.b]], v: vn(Math.max(0, xV - 0.6)), flow: dark ? 0 : 0.3, w: 1 });
    b.net({ paths: [[r2.p2, [45.46, 34], [56, 34], [56, 45], [62, 45], q3.b], [[45.46, 34], q2.c]], v: vn(dark ? 4 : 1), flow: dark ? 0.3 : 0.2, w: 1 });
    b.net({ paths: [[d.p2, q3.c]], v: vn(dark ? 1.4 : V - 1.8), flow: dark ? fc : 0 });
    b.net({ paths: [[q2.e, [q2.e[0], 48], [q3.e[0], 48], q3.e], [[57, 48], re.p1]], v: vn(1.2), flow: fc, w: 1.1 });
    gnd(j, 57, [[r1.p2, [24, BOT]], [re.p2, [57, BOT]]]);
    b.co(24, 22, 5, `${tr(lang, 'lumière', 'الضوء', 'light')} ${p.luxLevel} %`, AMBER, -50, -50);
    b.co(57, 48, 0.2, tr(lang, 'R3 330 Ω commune → hystérésis 30 % / 55 %', 'R3 مشتركة ← تخلّف 30 % / 55 %', 'shared R3 330 Ω → hysteresis 30 % / 55 %'), PINK, 30, 75);
    b.co(59.46, 24, 1.2, dark ? 'LED ON' : 'LED OFF', dark ? GREEN : SKY, 60, -40);
    return tr(lang, 'Trigger de Schmitt : Q1 suiveur sur le pont LDR/22 kΩ, Q2-Q3 partagent R3 (330 Ω) d’émetteur, LED sur Q3', 'قادح شميت: Q1 تابع لمقسّم LDR/22 kΩ، وQ2-Q3 يتقاسمان R3', 'Schmitt trigger: Q1 follows the LDR/22 kΩ divider, Q2-Q3 share emitter resistor R3 (330 Ω), LED on Q3');
  }

  if (ex === 'clap-sound') {
    const j = J1('6 V');
    const clap = p.clapActive;
    const m = b.mic('MK1', 24, 22, clap);
    const rm = b.res('R1', 32, 18, 90, '103');
    const c1 = b.cap('C1', 36, 32, 0, 100e-9, 50);
    const rb = b.res('R2', 44, 22, 90, '105');
    const q1 = q92('Q1', 48, 40, 'BC547', clap);
    const rc = b.res('R3', 56, 22, 90, '103');
    const d1 = b.diode('D1', 62, 32, 0, { label: '4148' });
    const c2 = b.cap('C2', 72, 44, 90, 10e-6, 16, { charge: clap ? 1 : 0.1 });
    const q2 = q92('Q2', 80, 42, 'BC547', clap);
    const lr = ledRes('R4', 'D2', 77.46, 18, 26, '221', sim.brightness);
    plus(j, 77.46, [[[32, TOP], rm.p1], [[44, TOP], rb.p1], [[56, TOP], rc.p1], [[77.46, TOP], lr.top]]);
    b.net({ paths: [[m.p1, [22.73, 28], [32, 28], rm.p2]], v: vn(3), ac: true, flow: clap ? 0.4 : 0.05, w: 0.9 });
    b.net({ paths: [[[32, 28], [32, 32], c1.p1]], v: vn(3), ac: true, flow: clap ? 0.4 : 0.05, w: 0.9 });
    b.net({ paths: [[c1.p2, [44, 32], rb.p2], [[44, 32], [44, 46], [48, 46], q1.b]], v: vn(0.6), ac: true, flow: clap ? 0.3 : 0, w: 0.9 });
    b.net({ paths: [[rc.p2, [56, 32], d1.p1], [[56, 32], [56, 36], [q1.c[0], 36], q1.c]], v: vn(clap ? 4 : 3), ac: true, flow: clap ? 0.4 : 0, w: 1 });
    b.net({ paths: [[d1.p2, [72, 32], c2.p1], [[72, 36], [80, 36], [80, 37]]], v: vn(clap ? 1.2 : 0.2), flow: clap ? 0.5 : 0, w: 1 });
    b.net({ paths: [[[80, 37], q2.b]], v: vn(clap ? 0.7 : 0.1), flow: clap ? 0.3 : 0, w: 1 });
    b.net({ paths: [[lr.bot, q2.c]], v: vn(sim.vc), flow: fc });
    gnd(j, q2.e[0], [[m.p2, [m.p2[0], BOT]], [q1.e, [q1.e[0], BOT]], [c2.p2, [72, BOT]], [q2.e, [q2.e[0], BOT]]]);
    b.co(24, 22, 5, clap ? tr(lang, 'clap !', 'تصفيق!', 'clap!') : tr(lang, 'silence', 'صمت', 'silence'), clap ? AMBER : SKY, -40, -60);
    b.co(62, 32, 2, tr(lang, 'D1 redresse → C2 10 µF', 'D1 يقوّم ← C2', 'D1 rectifies → C2 10 µF'), PINK, -10, 100);
    return tr(lang, 'Clap switch : micro → 100 nF → Q1 amplifie, D1 charge C2 (10 µF) qui garde Q2 et la LED allumés', 'مفتاح التصفيق: الميكروفون ← 100 nF ← Q1، وD1 يشحن C2 الذي يبقي Q2 مضاءً', 'Clap switch: mic → 100 nF → Q1 amplifies, D1 charges C2 (10 µF) which keeps Q2 and the LED on');
  }

  if (ex === 'motor-relay') {
    const j = J1('12 V');
    const motor = p.loadKind === 'motor';
    const hdr = b.header('J2', 24, 40, ['IN', 'GND']);
    const r1 = b.res('R1', 36, 38.73, 0, '103');
    const q = q92('Q1', 54, 38.73, 'BC338');
    const d = b.diode('D1', 66, 24, -90, { label: '4148' });
    b.net({ paths: [[hdr[0], r1.p1]], v: vn(p.vinSwitch), flow: fb, w: 0.9 });
    b.net({ paths: [[r1.p2, [44, 38.73], [44, 44], [54, 44], q.b]], v: vn(Math.min(p.vinSwitch, 0.7)), flow: fb, w: 0.9 });
    if (motor) {
      const m = b.motor('M1', 80, 22, on ? 2200 * sim.brightness : 0, '12 V', { r: 7 });
      plus(j, m.p1[0], [[[66, TOP], d.p2], [[m.p1[0], TOP], m.p1]]);
      b.net({ paths: [[m.p2, [m.p2[0], 34], [q.c[0], 34], q.c], [[66, 34], d.p1]], v: vn(sim.vc), flow: fc });
    } else {
      const k = b.relay('K1', 80, 30, on);
      plus(j, k.c2[0], [[[66, TOP], d.p2], [[k.c2[0], TOP], k.c2]]);
      b.net({ paths: [[k.c1, [k.c1[0], 36], [q.c[0], 36], q.c], [[66, 36], d.p1]], v: vn(sim.vc), flow: fc });
    }
    gnd(j, q.e[0], [[q.e, [q.e[0], BOT]], [hdr[1], [27, hdr[1][1]], [27, BOT]]]);
    b.co(24, 38.73, 3, `V_in = ${p.vinSwitch.toFixed(1)} V`, SKY, -40, -80);
    b.co(66, 24, 2, tr(lang, 'D1 roue libre', 'D1 صمام حرّ', 'D1 flyback'), PINK, -60, -80);
    callIc(54, 34, 70, 80);
    return motor
      ? tr(lang, 'BC338 (800 mA) commande le moteur 12 V ; D1 absorbe la surtension à la coupure', 'BC338 يتحكم في المحرك 12 V؛ D1 يمتص فرط الجهد', 'BC338 (800 mA) drives the 12 V motor; D1 absorbs the turn-off spike')
      : tr(lang, 'BC338 (800 mA) commande le relais 12 V ; D1 absorbe la surtension à la coupure', 'BC338 يتحكم في المرحّل 12 V؛ D1 يمتص فرط الجهد', 'BC338 (800 mA) drives the 12 V relay; D1 absorbs the turn-off spike');
  }

  if (ex === 'motor-pwm') {
    const j = J1('3 V');
    const duty = p.pwmDuty / 100;
    const rv = b.pot('RV1', 26, 40, duty, '22k');
    const q1 = q92('Q1', 42, 24, 'BC557', true, true);
    const r1 = b.res('R1', 52, 30, 0, '470');
    const q2 = q92('Q2', 62, 40, 'BC338', true);
    const c = b.cap('C1', 46, 44, 0, 100e-6, 16, { charge: duty });
    const m = b.motor('M1', 80, 22, 3000 * duty, '3 V', { r: 7 });
    plus(j, m.p1[0], [[[q1.e[0], TOP], q1.e], [[m.p1[0], TOP], m.p1], [[rv[0][0], TOP], rv[0]]]);
    b.net({ paths: [[rv[1], [26, 50], [36, 50], [36, 30], [42, 30], q1.b]], v: vn(2.4), ac: true, flow: 0.2, w: 0.9 });
    b.net({ paths: [[q1.c, [q1.c[0], 30], r1.p1]], v: vn(1.5), ac: true, flow: 0.3, w: 0.9 });
    b.net({ paths: [[r1.p2, [62, 30], [62, 36], [58, 36], [58, 46], [62, 46], q2.b]], v: vn(0.7), ac: true, flow: 0.3, w: 0.9 });
    b.net({ paths: [[m.p2, [m.p2[0], 34], [q2.c[0], 34], q2.c]], v: vn(V * (1 - duty)), ac: true, flow: clamp(sim.icMA / 280, 0, 1) });
    b.net({ paths: [[c.p2, [c.p2[0], 48], [70, 48], [70, 34]]], v: vn(V * (1 - duty)), ac: true, flow: 0.2, w: 0.9 });
    b.net({ paths: [[c.p1, [c.p1[0], 50], [36, 50]]], v: vn(2.4), ac: true, w: 0.9 });
    gnd(j, q2.e[0], [[q2.e, [q2.e[0], BOT]], [rv[2], [rv[2][0], BOT]]]);
    b.co(26, 40, 11, `${tr(lang, 'rapport cyclique', 'نسبة الدورة', 'duty')} ${p.pwmDuty} %`, AMBER, -30, -110);
    b.co(80, 22, 18, `I_moy = ${fI(sim.icMA)}`, ORANGE, -60, -30);
    return tr(lang, 'Variateur MLI : la paire BC557 + BC338 et C1 (100 µF) envoient des impulsions de 3 V au moteur, RV1 règle leur durée', 'مغيّر PWM: الزوج BC557 + BC338 وC1 يرسلون نبضات 3 V للمحرك', 'PWM speed control: the BC557 + BC338 pair and C1 (100 µF) send 3 V pulses to the motor, RV1 sets their width');
  }

  // =============================================================== CHAPITRE 6
  if (ex === 'flipflop-2led') {
    const j = J1('6 V');
    const a = p.oscPhase % 2 === 0;
    const q1 = q92('Q1', 30, 44, 'BC547', a);
    const q2 = q92('Q2', 76, 44, 'BC547', !a, true); // monté retourné (E-B-C) pour éviter un croisement
    const l1 = ledRes('R1', 'D1', q1.c[0], 18, 27, '331', a ? 1 : 0);
    const l2 = ledRes('R2', 'D2', q2.c[0], 18, 27, '331', a ? 0 : 1);
    const rb1 = b.res('R3', 40, 22, 90, rCode(p.oscSpeedR * 1000));
    const rb2 = b.res('R4', 64, 22, 90, rCode(p.oscSpeedR * 1000));
    const c1 = b.cap('C1', 52, 31, 0, 100e-6, 16, { charge: a ? 0.3 : 0.9 });
    const c2 = b.cap('C2', 52, 47, 0, 100e-6, 16, { charge: a ? 0.9 : 0.3 });
    plus(j, q2.c[0], [[[q1.c[0], TOP], l1.top], [[40, TOP], rb1.p1], [[64, TOP], rb2.p1], [[q2.c[0], TOP], l2.top]]);
    // C1 : collecteur Q1 → base Q2 ; C2 : collecteur Q2 → base Q1
    b.net({ paths: [[l1.bot, q1.c], [[q1.c[0], 33], [36, 33], [36, 31], c1.p1]], v: vn(a ? 0.2 : V - 1.8), flow: a ? fc : 0, ac: true });
    b.net({ paths: [[c1.p2, [68, 31], [68, 40], [76, 40], q2.b], [rb2.p2, [64, 31]]], v: vn(a ? 0 : 0.6), flow: 0.2, ac: true, w: 1 });
    b.net({ paths: [[l2.bot, q2.c], [[q2.c[0], 33], [84, 33], [84, 51], [62, 51], [62, 47], c2.p2]], v: vn(a ? V - 1.8 : 0.2), flow: a ? 0 : fc, ac: true });
    b.net({ paths: [[c2.p1, [40, 47], [40, 48], [30, 48], q1.b], [rb1.p2, [40, 47]]], v: vn(a ? 0.6 : 0), flow: 0.2, ac: true, w: 1 });
    gnd(j, 84, [], fc);
    [q1, q2].forEach((q) => b.net({ paths: [[[q.e[0], 52], [q.e[0], BOT]]], bottom: [b.bottomBridge([q.e, [q.e[0], 52]])], v: 0, flow: 0.4 }));
    b.co(64, 22, 0.7, `R3 = R4 = ${p.oscSpeedR} kΩ · f ≈ ${(sim.freqHz ?? 0).toFixed(2)} Hz`, AMBER, 20, -110);
    b.co(52, 47, 12, 'C1, C2 = 100 µF', PINK, -40, 100);
    return tr(lang, 'Multivibrateur astable : C1 et C2 croisent collecteurs et bases, LED1 et LED2 alternent', 'هزّاز لا مستقر: C1 وC2 يربطان المجمعات بالقواعد تقاطعيًا', 'Astable multivibrator: C1 and C2 cross-couple collectors and bases, LED1 and LED2 alternate');
  }

  if (ex === 'chaser-3led') {
    const j = J1('6 V');
    const raw = p.oscPhase % 3;
    const hole = p.chaserReverse ? (3 - raw) % 3 : raw;
    const xs = [26, 51, 76];
    // BC547 montés retournés (E-B-C) : la base est accessible par la gauche sans croiser le collecteur
    const qs = xs.map((x, i) => q92(`Q${i + 1}`, x, 44, 'BC547', i !== hole, true));
    const ls = xs.map((x, i) => ledRes(`R${i + 1}`, `D${i + 1}`, x + 2.54, 18, 27, '102', i === hole ? 0 : 1));
    const rbs = xs.map((x, i) => b.res(`R${i + 4}`, x - 4, 22, 90, '393'));
    const cs = xs.map((x, i) => b.cap(`C${i + 1}`, x + 12, 38, 0, 22e-6, 16, { charge: i === hole ? 0.2 : 0.8 }));
    plus(j, xs[2] + 2.54, [...ls.map((l) => [[l.top[0], TOP], l.top] as Pt[]), ...rbs.map((r) => [[r.p1[0], TOP], r.p1] as Pt[])]);
    xs.forEach((x, i) => {
      const lit = i !== hole;
      // collecteur Qi → C_i (+)
      b.net({ paths: [[ls[i].bot, qs[i].c], [qs[i].c, [qs[i].c[0], 49], [cs[i].p1[0], 49], cs[i].p1]], v: vn(lit ? 0.2 : V - 1.8), flow: lit ? fc : 0, ac: true });
      // nœud de base de Qi : R_B et C_(i-1)
      const node: Pt[][] = [[rbs[i].p2, [x - 4, 40], [x, 40], qs[i].b]];
      if (i > 0) node.push([cs[i - 1].p2, [x - 7, 38], [x - 7, 40], [x - 4, 40]]);
      else node.push([[18, 40], [x - 4, 40]]);
      b.net({ paths: node, v: vn(i === hole ? 0 : 0.6), flow: 0.2, ac: true, w: 1 });
    });
    // fermeture de l'anneau : C3 → base de Q1 par la face du dessous
    const c3x = cs[2].p2[0] + 1.5;
    b.net({ paths: [[cs[2].p2, [c3x, 38]]], bottom: [b.bottomBridge([[c3x, 38], [c3x, 57], [18, 57], [18, 40]])], v: vn(hole === 0 ? 0 : 0.6), flow: 0.2, ac: true, w: 1 });
    gnd(j, qs[2].e[0], [], fc);
    qs.forEach((q) => b.net({ paths: [[[q.e[0], 52], [q.e[0], BOT]]], bottom: [b.bottomBridge([q.e, [q.e[0], 52]])], v: 0, flow: 0.4 }));
    b.co(51, 44, 6, tr(lang, 'boucle impaire Q1→Q2→Q3→Q1', 'حلقة فردية Q1→Q2→Q3→Q1', 'odd ring Q1→Q2→Q3→Q1'), AMBER, -40, 95);
    b.co(xs[hole] + 2.54, 27, 1.2, tr(lang, '« trou »', '« الثقب »', '“hole”'), SKY, -30, -90);
    b.co(cs[1].p1[0] + 1.75, 38, 12, 'C = 22 µF · R_B = 39 kΩ', PINK, 60, -110);
    return tr(lang, 'Chenillard : 3 étages BC547 + 22 µF + 39 kΩ en anneau, la LED éteinte tourne', 'متتابع: 3 مراحل BC547 + 22 µF + 39 kΩ في حلقة، يدور الثقب', 'Chaser: 3 BC547 + 22 µF + 39 kΩ stages in a ring, the dark LED travels round');
  }

  if (ex === 'siren-tick') {
    const j = J1('9 V');
    const pulse = p.oscPhase % 3 === 0;
    const rv = b.pot('RV1', 28, 28, clamp(p.oscSpeedR / 47, 0, 1), '200k');
    const q1 = q92('Q1', 44, 42, 'BC547', pulse);
    const q2 = q92('Q2', 58, 24, 'BC557', pulse, true);
    const sp = b.speaker('LS1', 76, 30, pulse ? 1 : 0);
    const c = b.cap('C1', 54, 46, 0, p.sirenMode === 'siren' ? 100e-9 : 2.2e-6, 16, { charge: pulse ? 0.1 : 0.7 });
    plus(j, q2.e[0], [[[rv[0][0], TOP], rv[0]], [[q2.e[0], TOP], q2.e]], pulse ? fc : 0);
    b.net({ paths: [[rv[1], [28, 37], [38, 37], [38, 46], [44, 46], q1.b], [[38, 46], [38, 50], c.p1]], v: vn(pulse ? 0.7 : 0.4), flow: 0.2, ac: true, w: 0.9 });
    b.net({ paths: [[q1.c, [q1.c[0], 32], [52, 32], [52, 28], [58, 28], q2.b]], v: vn(pulse ? 8.2 : V), flow: pulse ? 0.3 : 0, ac: true, w: 1 });
    b.net({ paths: [[q2.c, [q2.c[0], 20], [72, 20], [72, 42], sp.p1], [[72, 42], [66, 42], [66, 46], c.p2]], v: vn(pulse ? V - 0.3 : 0), flow: pulse ? fc : 0, ac: true });
    gnd(j, sp.p2[0], [[q1.e, [q1.e[0], BOT]], [sp.p2, [sp.p2[0], BOT]]], pulse ? fc : 0);
    b.co(28, 28, 11, `${p.oscSpeedR} kΩ · ${p.sirenMode === 'siren' ? tr(lang, '100 nF : sirène', '100 nF: صفارة', '100 nF: siren') : tr(lang, '2,2 µF : tic-tac', '2.2 µF: تكتكة', '2.2 µF: tick-tock')}`, AMBER, -30, -100);
    b.co(76, 30, 4, `f ≈ ${(sim.freqHz ?? 0).toFixed(1)} Hz`, PINK, 50, -40);
    return tr(lang, 'Tic-tac / sirène : BC547 + BC557 conduisent ensemble par impulsions dans le haut-parleur 8 Ω', 'تكتكة / صفارة: BC547 + BC557 يوصلان معًا بنبضات في السماعة 8 Ω', 'Tick / siren: BC547 + BC557 conduct together in pulses into the 8 Ω speaker');
  }

  // =============================================================== CHAPITRE 7
  if (ex === 'charge-pump') {
    const j = J1(`${p.cellVoltage.toFixed(2)} V`);
    const B = p.pumpPhase === 'B';
    const q1 = q92('Q1', 32, 44, 'BC547', B);
    const q2 = q92('Q2', 48, 44, 'BC547', !B);
    const ca = b.cap('C2', 40, 33, 0, 10e-9, 16);
    const cb = b.cap('C3', 40, 49, 0, 10e-9, 16);
    const q3 = q92('Q3', 62, 44, 'BC547', B);
    const cp = b.cap('C1', 72, 30, 0, 1e-6, 16, { charge: B ? 0.3 : 1 });
    const r = b.res('R1', 72, 18, 0, '101');
    const d = b.led('D1', 84, 36, 90, sim.brightness);
    plus(j, 88, [[[r.p1[0], TOP], [r.p1[0], 18], r.p1], [[88, TOP], [88, 22], [84, 22], [84, d.p1[1]], d.p1]], fc);
    b.net({ paths: [[q1.c, [q1.c[0], 33], ca.p1]], v: vn(B ? 0.1 : 1.3), ac: true, flow: 0.2, w: 0.9 });
    b.net({ paths: [[ca.p2, [48, 33], [48, 38], [52, 38], [52, 48], [48, 48], q2.b]], v: vn(0.6), ac: true, flow: 0.2, w: 0.9 });
    b.net({ paths: [[q2.c, [q2.c[0], 36], [56, 36], [56, 48], [62, 48], q3.b], [[q2.c[0], 40], [36, 40], [36, 49], cb.p1]], v: vn(B ? 1.3 : 0.1), ac: true, flow: 0.2, w: 0.9 });
    b.net({ paths: [[cb.p2, [44, 49], [44, 52], [32, 52], [32, 47], q1.b]], v: vn(0.6), ac: true, flow: 0.2, w: 0.9 });
    b.net({ paths: [[r.p2, [80, 18], [80, 30], cp.p2], [[q3.c[0], 30], cp.p1], [[q3.c[0], 30], q3.c]], v: vn(B ? 0 : 1.3), ac: true, flow: fc });
    b.net({ paths: [[d.p2, [84, 44], [76, 44], [76, 30]]], v: B ? 0 : 0.05, ac: true, flow: B ? fc : 0 });
    gnd(j, q3.e[0], [[q2.e, [q2.e[0], BOT]], [q3.e, [q3.e[0], BOT]]], fc);
    b.net({ paths: [[[q1.e[0], 50], [q1.e[0], BOT]]], bottom: [b.bottomBridge([q1.e, [q1.e[0], 50]])], v: 0 });
    b.co(72, 30, 2, `${tr(lang, 'phase', 'المرحلة', 'phase')} ${p.pumpPhase} · C1 = 1 µF`, PINK, -40, -90);
    b.co(84, 36, 1.2, `V_LED ≈ ${B ? (p.cellVoltage + 1).toFixed(1) : p.cellVoltage.toFixed(1)} V`, B ? GREEN : SKY, 40, 40);
    return B
      ? tr(lang, 'Phase B : Q3 tire la borne + de C1 à 0 V, sa borne − descend à −1,3 V, la LED voit ≈ 2,5 V', 'المرحلة B: Q3 يسحب طرف C1 إلى 0 V فيرى الـLED نحو 2.5 V', 'Phase B: Q3 pulls C1’s + side to 0 V, its − side drops to −1.3 V, the LED sees ≈ 2.5 V')
      : tr(lang, 'Phase A : C1 (1 µF) se charge sous 1,5 V à travers R1 (100 Ω)', 'المرحلة A: C1 يُشحن تحت 1.5 V عبر R1', 'Phase A: C1 (1 µF) charges to 1.5 V through R1 (100 Ω)');
  }

  if (ex === 'bike-flasher' || ex === 'joule-thief') {
    const bike = ex === 'bike-flasher';
    const j = J1(`${p.cellVoltage.toFixed(2)} V`);
    const lit = sim.brightness;
    const l = b.inductor('L1', 44, 26, 0, bike ? 'drum' : 'toroid', bike ? '30+30t' : 'F29 60+40t', { glow: lit > 0.3 ? { color: '#a5f3fc', amount: 0.3 } : undefined });
    const rb = b.res('R1', 30, 40, 90, bike ? '104' : '272');
    const c = b.cap('C1', 40, 46, 0, bike ? 10e-6 : 10e-9, 16, { charge: lit });
    const q = q92('Q1', 62, 44, bike ? 'BC547' : 'BC337', lit > 0.1);
    const dCount = bike ? 2 : 1;
    const ds = Array.from({ length: dCount }, (_, i) => b.led(`D${i + 1}`, 78, 24 + i * 9, 90, lit, '#f8fafc'));
    plus(j, l.p1[0], [[[l.p1[0], TOP], l.p1], [[30, TOP], rb.p1], [[78, TOP], ds[0].p1]], fc);
    b.net({ paths: [[l.p2, [l.p2[0], 36], [q.c[0], 36], q.c], [[70, 36], [70, 44], [78, 44], [78, ds[dCount - 1].p2[1]], ds[dCount - 1].p2]], v: vn(Math.max(sim.vc, 0.2)), ac: true, flow: fc });
    if (dCount > 1) b.net({ paths: [[ds[0].p2, ds[1].p1]], v: vn(3.3), ac: true, flow: lit > 0.1 ? fc : 0 });
    b.net({ paths: [[rb.p2, [30, 46], c.p1]], v: vn(0.7), ac: true, flow: 0.2, w: 0.9 });
    b.net({ paths: [[c.p2, [50, 46], [50, 49], [62, 49], q.b]], v: vn(0.6), ac: true, flow: 0.2, w: 0.9 });
    gnd(j, q.e[0], [[q.e, [q.e[0], BOT]]], fc);
    b.co(44, 26, 8, bike ? tr(lang, 'bobine à air 30 + 30 spires', 'ملف هوائي 30 + 30 لفة', 'air coil 30 + 30 turns') : tr(lang, 'ferrite F29 60 + 40 spires', 'فريت F29 60 + 40 لفة', 'F29 ferrite 60 + 40 turns'), PINK, -30, -80);
    b.co(78, 24, 1.2, `${tr(lang, 'pic', 'ذروة', 'peak')} ≈ ${sim.vc.toFixed(1)} V`, AMBER, 40, -50);
    return bike
      ? tr(lang, 'Feu de vélo : la bobine à air (réaction) et C1 (10 µF) produisent des éclairs > 6,5 V dans 2 LED blanches en série', 'ضوء الدراجة: الملف الهوائي وC1 ينتجان ومضات > 6.5 V في مصباحين أبيضين', 'Bike flasher: the air coil (feedback) and C1 (10 µF) make > 6.5 V flashes in 2 white LEDs in series')
      : tr(lang, 'Torche 1,5 V : le BC337 oscille avec la ferrite F29 et envoie des impulsions > 3,4 V dans la LED blanche', 'مصباح 1.5 V: BC337 يتذبذب مع الفريت F29 ويرسل نبضات > 3.4 V', 'Torch 1.5 V: the BC337 oscillates with the F29 ferrite and pulses > 3.4 V into the white LED');
  }

  // =============================================================== CHAPITRE 8
  if (ex === 'solar-charger') {
    const div = p.solarDiverted;
    const bat = b.terminal('J1', 8, 32, 90, `${p.battVoltage.toFixed(1)} V`, ['+', '−']);
    const pv = b.terminal('J2', 92, 40, 90, 'PV 18 V', ['+', '−']);
    const rv = b.pot('RV1', 28, 40, 0.6, '1k');
    const q = q92('Q1', 44, 44, 'BC547', div);
    const k = b.relay('K1', 64, 24, div);
    const d = b.diode('D1', 50, 22, -90, { label: '4148' });
    const rd = b.powerRes('R1', 64, 47, '100R 5W', div && p.dummyLoadEnabled ? 0.8 : 0);
    const vb = clamp(p.battVoltage / 18, 0, 1);
    // + batterie : bobine du relais, D1, RV1 et contact repos NC (par la face du dessous)
    b.net({ paths: [[bat.p1, [16, bat.p1[1]], [16, TOP], [k.c2[0], TOP], k.c2], [[34, TOP], [34, 46], rv[2]], [[50, TOP], d.p2], [[52, TOP], [52, 14]]], bottom: [b.bottomBridge([k.nc, [k.nc[0], 34], [52, 34], [52, 14]])], v: vb, flow: div ? 0.3 : 0.7 });
    b.net({ paths: [[rv[1], [28, 50], [44, 50], q.b]], v: vb * 0.05, flow: div ? 0.2 : 0, w: 0.9 });
    b.net({ paths: [[q.c, [q.c[0], 36], [k.c1[0], 36], k.c1], [[50, 36], d.p1]], v: div ? 0.01 : vb, flow: div ? 0.5 : 0 });
    b.net({ paths: [[pv.p1, [86, pv.p1[1]], [86, k.com[1]], k.com]], v: 1, flow: 0.7 });
    // contact travail NO → résistance de délestage (face du dessous)
    b.net({ paths: [[[80, 47], rd.p2]], bottom: [b.bottomBridge([k.no, [80, k.no[1]], [80, 47]])], v: div ? 1 : 0, flow: div ? 0.7 : 0 });
    b.net({ paths: [[pv.p2, [90, pv.p2[1]], [90, BOT], [16, BOT], [16, bat.p2[1]], bat.p2], [q.e, [q.e[0], BOT]], [rv[0], [rv[0][0], BOT]], [rd.p1, [rd.p1[0], BOT]]], v: 0, flow: 0.6 });
    b.co(28, 40, 11, tr(lang, 'seuils 13,7 V / 12,5 V', 'عتبات 13.7 / 12.5 V', 'thresholds 13.7 V / 12.5 V'), AMBER, -20, -110);
    b.co(64, 47, 7.5, div ? 'P = 3,24 W' : tr(lang, 'délestage inactif', 'التفريغ غير نشط', 'dump idle'), div ? RED : SKY, 60, 60);
    b.co(64, 24, 15, div ? tr(lang, 'panneau → délestage', 'اللوح ← التفريغ', 'panel → dump') : tr(lang, 'panneau → batterie', 'اللوح ← البطارية', 'panel → battery'), div ? ORANGE : GREEN, -20, -140);
    return tr(lang, 'Régulateur solaire : RV1 mesure la batterie, à 13,7 V le BC547 colle K1 et dévie le panneau vers R1 (100 Ω / 5 W)', 'منظم شمسي: RV1 يقيس البطارية، عند 13.7 V يغلق BC547 المرحّل K1', 'Solar regulator: RV1 senses the battery; at 13.7 V the BC547 pulls in K1 and diverts the panel to R1 (100 Ω / 5 W)');
  }

  if (ex === 'constant-current') {
    const j = J1(`${p.supplyV.toFixed(1)} V`);
    const n = p.ledSeriesCount ?? 2;
    const r10 = b.res('R1', 30, 24, 90, '103');
    const qpp = b.to220('Q1', 60, 40, 'BD679', clamp(sim.vce * sim.icMA / 1500, 0, 1));
    const qp = { b: qpp[0], c: qpp[1], e: qpp[2] };
    const qs = q92('Q2', 42, 44, 'BC547', true);
    const rs = b.res('R_S', 70, 48, 90, rCode(p.rSense));
    const ds = Array.from({ length: n }, (_, i) => b.led(`D${i + 1}`, 80, 18 + i * 7, 90, clamp(sim.icMA / 25, 0.2, 1), '#f8fafc'));
    plus(j, 80, [[[30, TOP], r10.p1], [[80, TOP], ds[0].p1]]);
    for (let i = 0; i < n - 1; i++) b.net({ paths: [[ds[i].p2, ds[i + 1].p1]], v: vn(p.supplyV - 3.2 * (i + 1)), flow: fc });
    b.net({ paths: [[ds[n - 1].p2, [80, 34], [60, 34], qp.c]], v: vn(sim.vce + 0.62), flow: fc });
    b.net({ paths: [[r10.p2, [30, 30], [qp.b[0], 30], qp.b], [[qs.c[0], 30], qs.c]], v: vn(1.3), flow: 0.2, w: 0.9 });
    b.net({ paths: [[qp.e, [qp.e[0], 44], [70, 44], rs.p1], [[66, 44], [66, 48], [50, 48], [42, 48], qs.b]], v: vn(0.62), flow: fc });
    gnd(j, rs.p2[0], [[rs.p2, [70, BOT]], [qs.e, [qs.e[0], BOT]]]);
    b.co(70, 48, 0.7, `R_sense = ${p.rSense} Ω → I ≈ 0,6 V / R = ${fI((0.62 / p.rSense) * 1000)}`, PINK, -60, 60);
    b.co(60, 40, 15, `V_CE = ${sim.vce.toFixed(2)} V`, AMBER, -60, -80);
    b.co(80, 18, 1.2, `I_LED = ${fI(sim.icMA)}`, ORANGE, 30, -40);
    return tr(lang, 'Source de courant : le BC547 surveille 0,6 V sur R_sense et freine le BD679 — I_LED indépendant de la tension d’alimentation', 'مصدر تيار: BC547 يراقب 0.6 V على R_sense ويكبح BD679', 'Constant current: the BC547 watches 0.6 V across R_sense and throttles the BD679 — I_LED independent of the supply');
  }

  // =============================================================== CHAPITRE 9
  if (ex === 'half-rail-challenge') {
    const j = J1('5 V');
    const rb = 100000 * Math.pow(100, p.rbSlider / 100);
    const rv = b.pot('RB', 40, 22, p.rbSlider / 100, fR(rb));
    const rl = b.res('R_L', 56, 22, 90, '223');
    const q = q92('Q1', 56, 42, 'BC547');
    const ok = Math.abs(sim.vc - 2.5) <= 0.1;
    plus(j, 56, [[[rv[0][0], TOP], rv[0]], [[56, TOP], rl.p1]]);
    b.net({ paths: [[rv[1], [40, 31], [46, 31], [46, 46], [56, 46], q.b]], v: vn(0.6), flow: fb, w: 0.9, ac: p.acSignalOn });
    b.net({ paths: [[rl.p2, [56, 34], [53.46, 34], q.c], [[56, 34], [80, 34]]], v: vn(sim.vc), flow: fc, ac: p.acSignalOn });
    const out = b.header('J2', 84, 40, ['OUT', 'GND']);
    b.net({ paths: [[[80, 34], [84, 34], out[0]]], v: vn(sim.vc), ac: p.acSignalOn, w: 0.9 });
    if (p.acSignalOn) {
      const cin = b.cap('C1', 30, 46, 0, 10e-6, 16);
      b.net({ paths: [[cin.p2, [46, 46]]], v: vn(0.6), ac: true, w: 0.9 });
      b.co(30, 46, 4, `${tr(lang, 'signal', 'إشارة', 'signal')} ±${(p.acAmplitude ?? 1).toFixed(1)} V`, SKY, -30, 70);
    }
    gnd(j, 86, [[q.e, [q.e[0], BOT]], [out[1], [86, out[1][1]], [86, BOT]]]);
    b.co(56, 34, 0.2, `V_C = ${sim.vc.toFixed(2)} V ${ok ? '★★★' : ''}`, ok ? GREEN : AMBER, 70, -70);
    b.co(40, 22, 11, `R_B = ${fR(rb)}`, PINK, -40, -60);
    callIc(56, 30, 40, 110);
    return tr(lang, 'Défi : réglez R_B pour placer V_C à 2,50 V (moitié de 5 V) avec R_L = 22 kΩ', 'التحدي: اضبط R_B لجعل V_C = 2.50 V مع R_L = 22 kΩ', 'Challenge: set R_B for V_C = 2.50 V (half of 5 V) with R_L = 22 kΩ');
  }

  // =============================================================== CHAPITRE 10
  if (ex === 'ce-gain' || ex === 'emitter-degeneration' || ex === 'book-preamp') {
    const ap = ampParamsFromSim(p);
    const amp = computeAmplifier(ap);
    const Vc = ap.vcc;
    const vv = (v: number) => clamp(v / Vc, 0, 1);
    const fq = clamp(amp.icA / 1e-3, 0.1, 1);
    const j = J1(`${Vc} V`);
    const inp = b.header('J2', 22, 46, ['IN', 'GND']);
    const cin = b.cap('C1', 32, 44.73, 0, 10e-6, 16);
    const rbv = amp.icA > 0 ? (Vc - 0.65) / (amp.icA / 200) : 2.2e6;
    const rb = b.res('R_B', 40, 24, 90, rCode(rbv));
    const rc = b.res('R_C', 54, 22, 90, rCode(ap.rcOhm));
    const q1 = q92('Q1', 54, 40, 'BC547', true);
    plus(j, ap.mode === 'preamp' ? 67.46 : 54, [[[40, TOP], rb.p1], [[54, TOP], rc.p1]], fq);
    b.net({ paths: [[inp[0], [inp[0][0] + 3, inp[0][1]], [inp[0][0] + 3, 44.73], cin.p1]], v: 0.05, ac: true, w: 0.9, flow: 0.1 });
    b.net({ paths: [[cin.p2, [40, 44.73], [40, 46], [54, 46], q1.b], [rb.p2, [40, 44.73]]], v: vv(0.65 + (ap.reOhm * amp.icA)), ac: true, flow: 0.15, w: 0.9 });
    const outX = 82;
    const out = b.header('J3', 88, 40, ['OUT', 'GND']);
    b.net({ paths: [[rc.p2, [54, 32], [q1.c[0], 32], q1.c], [[54, 32], [outX, 32], [outX, out[0][1]], out[0]]], v: vv(amp.vc0), ac: true, flow: fq });
    if (ap.reOhm > 0) {
      const re = b.res('R_E', 56.54, 48, 90, rCode(ap.reOhm));
      b.net({ paths: [[q1.e, re.p1]], v: vv(ap.reOhm * amp.icA), ac: true, flow: fq });
      gnd(j, outX + 4, [[re.p2, [56.54, BOT]], [inp[1], [25, inp[1][1]], [25, BOT]], [out[1], [outX + 4, out[1][1]], [outX + 4, BOT]]], fq);
    } else gnd(j, outX + 4, [[q1.e, [q1.e[0], BOT]], [inp[1], [25, inp[1][1]], [25, BOT]], [out[1], [outX + 4, out[1][1]], [outX + 4, BOT]]], fq);
    if (ap.mode === 'preamp') {
      const q2 = q92('Q2', 70, 22, 'BC557', true, true);
      const rf = b.res('R_F', 70, 44, 90, rCode(ap.rfOhm));
      b.net({ paths: [[[q1.c[0], 32], [66, 32], [66, 26], [70, 26], q2.b]], v: vv(amp.vc0), ac: true, flow: 0.2, w: 0.9 });
      b.net({ paths: [[q2.c, [q2.c[0], 30], [76, 30], [76, 36], [70, 36], rf.p1]], v: vv(Vc / 2), ac: true, flow: 0.3, w: 1 });
      b.net({ paths: [[rf.p2, [70, 50], [60, 50], [60, 46.5], [56.54, 46.5]]], v: vv(ap.reOhm * amp.icA), ac: true, flow: 0.2, w: 0.9 });
      b.net({ paths: [[[q2.e[0], TOP], q2.e]], v: 1, flow: 0.3 }); // émetteur du BC557 au +9 V
      b.co(70, 44, 0.7, `A_v = 1 + R_F/R_E ≈ ${Math.abs(amp.avMeasured).toFixed(0)}`, PINK, 70, -150);
    } else {
      b.co(54, 22, 0.7, `A_v = ${amp.avMeasured.toFixed(0)} (${amp.gainDb.toFixed(0)} dB)`, PINK, 90, -50);
    }
    b.co(22, 46, 3, `v_in = ${(ap.vinPeakV * 1000).toFixed(0)} mV`, SKY, -10, 80);
    b.co(outX, 32, 0.2, `V_C = ${amp.vc0.toFixed(2)} V · ±${amp.voutPeakV.toFixed(2)} V${amp.clipped ? ' ⚠' : ''}`, amp.clipped ? RED : AMBER, -40, -110);
    b.co(54, 40, 7, `I_C = ${(amp.icA * 1e6).toFixed(0)} µA · r_e = ${amp.reIntOhm.toFixed(0)} Ω`, ORANGE, 40, 110);
    return ap.mode === 'preamp'
      ? tr(lang, 'Pré-ampli du livre : BC547 + BC557, R_F ramène la sortie sur R_E (contre-réaction)', 'المضخّم الأولي: BC547 + BC557 وR_F تعيد الخرج إلى R_E', 'Book preamp: BC547 + BC557, R_F feeds the output back to R_E')
      : ap.mode === 'degen'
        ? tr(lang, 'Émetteur commun 9 V avec R_E : A_v ≈ −R_C / (R_E + r_e)', 'باعث مشترك 9 V مع R_E', 'Common emitter 9 V with R_E: A_v ≈ −R_C / (R_E + r_e)')
        : tr(lang, 'Émetteur commun 5 V (schéma E) : A_v = −R_C / r_e', 'باعث مشترك 5 V: A_v = −R_C / r_e', 'Common emitter 5 V (circuit E): A_v = −R_C / r_e');
  }

  // =============================================================== CHAPITRE 11 — étages de puissance
  if (p.chapterId === 11 && sim.bjtStage) {
    const st = sim.bjtStage;
    const heatOf = (tj: number) => clamp((tj - 40) / 120, 0, 1);
    const fcS = st.iLoad > 0.001 ? clamp(st.iLoad / 2, 0.15, 1) : 0;
    const fbS = st.ibMA > 0.05 ? clamp(st.ibMA / 60, 0.1, 1) : 0;
    const fA = (a: number) => `${a.toFixed(2)} A`;
    const fW = (w: number) => (w < 1 ? `${(w * 1000).toFixed(0)} mW` : `${w.toFixed(2)} W`);
    const tjCo = (x: number, y: number, dx: number, dy: number, tj = st.tj) => b.co(x, y, 12, `T_j ≈ ${tj.toFixed(0)} °C`, tj > 150 ? RED : tj > 100 ? ORANGE : GREEN, dx, dy);

    if (ex === 'bjt-lowside') {
      const j = J1('12 V');
      const jin = b.header('J2', 22, 40, ['µC', 'GND']);
      const rb = b.res('R_B', 36, jin[0][1], 0, rCode(Math.max(10, st.rb ?? 1000)));
      const q = b.to220('Q1', 56, 42, st.part, heatOf(st.tj));
      const la = b.lamp('LA1', 76, 24, clamp(st.pLoad / 12, 0, 1));
      plus(j, la.p1[0], [[[la.p1[0], TOP], la.p1]], fcS);
      b.net({ paths: [[jin[0], rb.p1]], v: 5 / 12, flow: fbS, w: 0.8 });
      b.net({ paths: [[rb.p2, [q[0][0], rb.p2[1]], q[0]]], v: vn(st.vbe), flow: fbS, w: 0.8 });
      b.net({ paths: [[la.p2, [la.p2[0], 33], [q[1][0], 33], q[1]]], v: vn(st.vce), flow: fcS });
      gnd(j, q[2][0], [[q[2], [q[2][0], BOT]], [jin[1], [25, jin[1][1]], [25, BOT]]], fcS);
      b.co(56, 42, 12, `V_CE = ${st.vce.toFixed(2)} V${st.saturated ? '' : ' ⚠'}`, st.saturated ? AMBER : RED, 100, 50);
      b.co(36, jin[0][1], 0.7, `R_B = ${fR(st.rb ?? 0)} · I_B = ${st.ibMA.toFixed(st.ibMA < 10 ? 1 : 0)} mA`, SKY, -30, 90);
      b.co(76, 24, 3, `U = ${st.vLoad.toFixed(2)} V · I = ${fA(st.iLoad)}`, ORANGE, 50, -40);
      tjCo(56, 42, -90, -100);
      return st.saturated
        ? tr(lang, `Côté bas : ${st.part} saturé, la lampe LA1 reçoit ${st.vLoad.toFixed(2)} V`, `الجهة السفلية: ${st.part} مشبع، والمصباح LA1 يتلقّى ${st.vLoad.toFixed(2)} V`, `Low side: ${st.part} saturated, lamp LA1 gets ${st.vLoad.toFixed(2)} V`)
        : tr(lang, `Côté bas : ${st.part} pas assez commandé, ${fW(st.pQ)} perdus dans Q1`, `الجهة السفلية: ${st.part} غير مقاد بما يكفي، ${fW(st.pQ)} تضيع في Q1`, `Low side: ${st.part} under-driven, ${fW(st.pQ)} lost in Q1`);
    }

    if (ex === 'bjt-highside') {
      const fol = (p.hsMode ?? 'follower') === 'follower';
      const j = J1('12 V');
      const q = b.to220('Q1', 56, 24, st.part, heatOf(st.tj));
      const la = b.lamp('LA1', 76, 40, clamp(st.pLoad / 12, 0, 1));
      if (fol) {
        const jin = b.header('J2', 22, 32, ['µC', 'GND']);
        plus(j, q[1][0], [[[q[1][0], TOP], q[1]]], fcS);
        b.net({ paths: [[jin[0], [40, jin[0][1]], [40, 28], [q[0][0], 28], q[0]]], v: 5 / 12, flow: fbS, w: 0.8 });
        b.net({ paths: [[q[2], [q[2][0], 31], [la.p1[0], 31], la.p1]], v: vn(st.vLoad), flow: fcS });
        gnd(j, la.p2[0], [[la.p2, [la.p2[0], BOT]], [jin[1], [25, jin[1][1]], [25, BOT]]], fcS);
        b.co(56, 24, 12, `V_CE = ${st.vce.toFixed(2)} V ⚠`, RED, 70, -70);
        b.co(40, 28, 0.2, `V_B = 5 V → V_E ≈ ${st.vLoad.toFixed(2)} V`, SKY, -40, 110);
      } else {
        const rbe = b.res('R_BE', 44, 19, 90, '102');
        const rb = b.res('R_B', 44, 34, 90, rCode(st.rb ?? 167));
        const q2 = q92('Q2', 46.54, 46, 'BC547', true);
        const r1 = b.res('R1', 32, 48, 0, '472');
        const jin = b.header('J2', 22, 48, ['µC', 'GND']);
        plus(j, q[2][0], [[[q[2][0], TOP], q[2]], [[rbe.p1[0], TOP], rbe.p1]], fcS);
        b.net({ paths: [[rbe.p2, [44, 28], [q[0][0], 28], q[0]], [[44, 28], rb.p1]], v: vn(12 - st.vbe), flow: fbS, w: 0.8 });
        b.net({ paths: [[rb.p2, q2.c]], v: vn(0.1), flow: fbS, w: 0.8 });
        b.net({ paths: [[jin[0], [27, jin[0][1]], [27, 48], r1.p1], [r1.p2, [q2.b[0], 48], q2.b]], v: 5 / 12, flow: 0.15, w: 0.7 });
        b.net({ paths: [[q[1], [q[1][0], 31], [la.p1[0], 31], la.p1]], v: vn(st.vLoad), flow: fcS });
        gnd(j, la.p2[0], [[la.p2, [la.p2[0], BOT]], [q2.e, [q2.e[0], BOT]], [jin[1], [25, jin[1][1]], [25, BOT]]], fcS);
        b.co(56, 24, 12, `V_EC = ${st.vce.toFixed(2)} V`, AMBER, 70, -70);
        b.co(44, 34, 0.7, `R_B = ${fR(st.rb ?? 0)} · I_B = ${st.ibMA.toFixed(0)} mA`, SKY, -60, 40);
      }
      b.co(76, 40, 3, `U = ${st.vLoad.toFixed(2)} V · I = ${fA(st.iLoad)}`, fol ? RED : ORANGE, 40, 70);
      tjCo(56, 24, -110, -60);
      return fol
        ? tr(lang, 'Côté haut, piège : TIP31C en émetteur suiveur, la charge ne voit que V_B − V_BE', 'الجهة العلوية، فخ: TIP31C كباعث تابع، والحمل لا يرى إلا V_B − V_BE', 'High side trap: TIP31C as emitter follower, the load only sees V_B − V_BE')
        : tr(lang, 'Côté haut : TIP32C saturé, sa base tirée à la masse par le BC547 via R_B', 'الجهة العلوية: TIP32C مشبع وقاعدته مسحوبة إلى الأرضي بـ BC547 عبر R_B', 'High side: saturated TIP32C, base pulled to ground by the BC547 through R_B');
    }

    if (ex === 'push-pull') {
      const ab = p.ppBias === 'AB';
      const vout = st.voutPk ?? 0;
      const act = vout > 0.02;
      const fa = act ? clamp(st.iLoad / 1.5, 0.15, 1) : 0;
      const jp = b.header('J1', 8, 32, ['+12', '0', '−12']);
      const jin = b.header('J2', 24, 33, ['IN', 'GND']);
      const q1 = b.to220('Q1', 50, 22, 'TIP41C', heatOf(st.tj));
      const q2 = b.to220('Q2', 50, 44, 'TIP42C', heatOf(st.tj));
      const re1 = b.res('R_E1', 63, 27, 90, 'R47');
      const re2 = b.res('R_E2', 63, 39, 90, 'R47');
      const sp = b.speaker('LS1', 80, 26, act ? clamp(vout / 10, 0.1, 1) : 0, '8Ω', 7);
      b.net({ paths: [[jp[0], [14, jp[0][1]], [14, TOP], [q1[1][0], TOP], q1[1]]], v: 1, flow: fa });
      b.net({ paths: [[q2[1], [q2[1][0], BOT], [14, BOT], [14, jp[2][1]], jp[2]]], v: 0, flow: fa });
      b.net({ paths: [[q1[2], [q1[2][0], re1.p1[1]], re1.p1]], v: 0.5 + vout / 24, flow: fa, ac: true });
      b.net({ paths: [[q2[2], [q2[2][0], re2.p2[1]], re2.p2]], v: 0.5 - vout / 24, flow: fa, ac: true });
      b.net({ paths: [[re1.p2, re2.p1], [[63, 33], [sp.p1[0], 33], sp.p1]], v: 0.5, flow: fa, ac: true });
      b.net({
        paths: [[jp[1], [20, jp[1][1]]], [jin[1], [20, jin[1][1]], [20, jp[1][1]]], [[88, 40], [88, sp.p2[1]], sp.p2]],
        bottom: [b.bottomBridge([[20, 32], [20, 50], [88, 50], [88, 40]])],
        v: 0.5,
        flow: fa * 0.5,
      });
      if (ab) {
        const d1 = b.diode('D1', 40, 27, -90, { label: '4148' });
        const d2 = b.diode('D2', 40, 39, -90, { label: '4148' });
        const r1 = b.res('R1', 34, 18, 90, '222');
        const r2 = b.res('R2', 34, 48, 90, '222');
        b.net({ paths: [[[34, TOP], r1.p1]], v: 1, w: 0.8 });
        b.net({ paths: [[r2.p2, [34, BOT]]], v: 0, w: 0.8 });
        b.net({ paths: [[jin[0], [36, jin[0][1]], [36, 33], [40, 33]], [d1.p1, d2.p2]], v: 0.5, ac: true, flow: 0.2, w: 0.8 });
        b.net({ paths: [[r1.p2, [34, d1.p2[1]], d1.p2], [d1.p2, [q1[0][0], d1.p2[1]], q1[0]]], v: 0.53, ac: true, flow: 0.2, w: 0.8 });
        b.net({ paths: [[r2.p1, [34, d2.p1[1]], d2.p1], [d2.p1, [q2[0][0], d2.p1[1]], q2[0]]], v: 0.47, ac: true, flow: 0.2, w: 0.8 });
        b.co(40, 33, 1, `I_repos = ${(st.iqMA ?? 0).toFixed(1)} mA`, GREEN, -70, -110);
      } else {
        b.net({ paths: [[jin[0], [40, jin[0][1]], [40, 24.6], [q1[0][0], 24.6], q1[0]], [[40, jin[0][1]], [40, 41.4], [q2[0][0], 41.4], q2[0]]], v: 0.5, ac: true, flow: 0.2, w: 0.8 });
        b.co(40, 33, 0.2, tr(lang, 'bases reliées : zone morte ±0,6 V', 'قاعدتان موصولتان: منطقة ميتة ±0.6 V', 'bases tied: ±0.6 V dead zone'), RED, -70, -110);
      }
      b.co(24, 33, 3, `V_in ±${(p.ppVinPk ?? 2).toFixed(1)} V`, SKY, -20, 90);
      b.co(80, 26, 8, `±${vout.toFixed(2)} V · THD ${(st.thdPct ?? 0).toFixed((st.thdPct ?? 0) < 1 ? 2 : 1)} %`, (st.thdPct ?? 0) > 3 ? RED : PINK, 30, -50);
      tjCo(50, 44, 80, 80);
      return tr(lang, `Push-pull ±12 V : TIP41C pousse, TIP42C tire, classe ${ab ? 'AB (2 × 1N4148)' : 'B'} vers le haut-parleur 8 Ω`, `دفع وسحب ±12 V: TIP41C يدفع وTIP42C يسحب، الصنف ${ab ? 'AB (1N4148 × 2)' : 'B'} نحو مكبّر 8 Ω`, `±12 V push-pull: TIP41C pushes, TIP42C pulls, class ${ab ? 'AB (2 × 1N4148)' : 'B'} into the 8 Ω speaker`);
    }

    // pont en H
    const j = J1('12 V');
    const tech = p.hbTech ?? 'discrete';
    const on = st.onSet ?? [false, false, false, false];
    const drive = on[0] || on[1];
    const fwd = on[0];
    const hiP = tech === 'discrete' ? 'TIP42C' : tech === 'darlington' ? 'TIP125' : 'L298';
    const loP = tech === 'discrete' ? 'TIP41C' : tech === 'darlington' ? 'TIP120' : 'L298';
    const hHi = heatOf(25 + (st.losses[0]?.w ?? 0) * 62.5);
    const hLo = heatOf(25 + (st.losses[1]?.w ?? 0) * 62.5);
    const pos: Pt[] = [
      [34, 22],
      [80, 22],
      [34, 44],
      [80, 44],
    ];
    const qs = pos.map(([x, y], i) => b.to220(`Q${i + 1}`, x, y, i < 2 ? hiP : loP, on[i] && drive ? (i < 2 ? hHi : hLo) + 0.1 : 0));
    if (tech === 'l298') {
      b.outline(57, 34, 62, 34);
      b.text(57, 50.5, tr(lang, 'structure interne du L298', 'البنية الداخلية لـ L298', 'L298 internal structure'), 2);
    }
    const m = b.motor('M1', 57, 22, drive ? 2400 : 0, 'DC', { r: 7 });
    const fl = drive ? fcS : 0;
    // haut : émetteur PNP au +12 V ; collecteurs vers les nœuds A et B
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, TOP], [qs[1][2][0], TOP], qs[1][2]], [[qs[0][2][0], TOP], qs[0][2]]], v: 1, flow: fl });
    b.net({ paths: [[qs[0][1], [qs[0][1][0], 33], qs[2][1]], [[qs[0][1][0], 33], [m.p1[0], 33], m.p1]], v: fwd ? vn(12 - (st.dropHi ?? 0)) : vn(st.dropLo ?? 0), flow: fl, rev: !fwd });
    b.net({ paths: [[qs[1][1], [qs[1][1][0], 33], qs[3][1]], [[qs[1][1][0], 33], [m.p2[0], 33], m.p2]], v: fwd ? vn(st.dropLo ?? 0) : vn(12 - (st.dropHi ?? 0)), flow: fl, rev: fwd });
    gnd(j, qs[3][2][0], [[qs[2][2], [qs[2][2][0], BOT]], [qs[3][2], [qs[3][2][0], BOT]]], fl);
    b.co(57, 33, 0.2, drive ? `U_M = ${st.vLoad.toFixed(2)} V · I = ${fA(st.iLoad)}` : (p.hbDir === 'brake' ? tr(lang, 'freinage Q3+Q4', 'فرملة Q3+Q4', 'brake Q3+Q4') : tr(lang, 'roue libre', 'دوران حر', 'coast')), PINK, -50, 110);
    if (drive) {
      b.co(fwd ? 34 : 80, 22, 12, `−${(st.dropHi ?? 0).toFixed(2)} V`, RED, fwd ? -70 : 70, -70);
      b.co(fwd ? 80 : 34, 44, 12, `−${(st.dropLo ?? 0).toFixed(2)} V`, RED, fwd ? 80 : -80, 40);
    }
    b.co(57, 22, 16, `${tr(lang, 'pertes', 'الضياع', 'losses')} ${fW(st.pQ)}`, AMBER, 80, -80);
    return tr(lang, `Pont en H ${hiP}/${loP} : ${drive ? (fwd ? 'Q1 + Q4' : 'Q2 + Q3') : p.hbDir === 'brake' ? 'Q3 + Q4' : tr(lang, 'tout bloqué', 'الكل مقطوع', 'all off')}`, `جسر H ${hiP}/${loP}: ${drive ? (fwd ? 'Q1 + Q4' : 'Q2 + Q3') : p.hbDir === 'brake' ? 'Q3 + Q4' : 'الكل مقطوع'}`, `H-bridge ${hiP}/${loP}: ${drive ? (fwd ? 'Q1 + Q4' : 'Q2 + Q3') : p.hbDir === 'brake' ? 'Q3 + Q4' : 'all off'}`);
  }

  // =============================================================== CHAPITRES 12-13 — régulateur, parallèle, SOA
  if ((p.chapterId === 12 || p.chapterId === 13) && sim.bjtStage) {
    const st = sim.bjtStage;
    const heatOf = (tj: number) => clamp((tj - 40) / 120, 0, 1);
    const fW = (w: number) => (w < 1 ? `${(w * 1000).toFixed(0)} mW` : `${w.toFixed(2)} W`);
    const fl = st.iLoad > 0.001 ? clamp(st.iLoad / 2, 0.15, 1) : 0;
    const tjC = (tj: number) => (tj > 150 ? RED : tj > 100 ? ORANGE : GREEN);

    if (st.reg) {
      const r = st.reg;
      const lim = r.mode !== 'none';
      const j = J1(`${r.vin.toFixed(1)} V`);
      const r1 = b.res('R1', 30, 20, 90, '221');
      const dz = b.diode('D1', 30, 40, -90, { label: r.zener.split(' ')[1], body: '#fb923c', size: 1.5 });
      b.heatsink(52, 24, 18, 7, heatOf(st.tj));
      const q = b.to220('Q1', 52, 24, st.part, heatOf(st.tj));
      const vo = vn(r.vout);
      plus(j, q[1][0], [[[q[1][0], TOP], q[1]], [[30, TOP], r1.p1]], fl);
      b.net({ paths: [[r1.p2, [30, 30], dz.p2], [[30, 30], [q[0][0], 30], q[0]]], v: vn(r.vb), flow: 0.25, w: 0.8 });
      const rl = b.powerRes('R_L', 80, 46, r.rl === 0 ? '0 Ω' : `${r.rl.toFixed(1)} Ω`, clamp(r.vout * r.i / 10, 0, 1));
      if (lim) {
        const rs = b.res('R_S', 64, 34, 0, r.rs === 1 ? '1R0' : 'R47');
        const q2 = q92('Q2', 64, 42, 'BC547', r.limited);
        b.net({ paths: [[q[2], [q[2][0], 34], rs.p1]], v: vn(r.vout + r.i * r.rs), flow: fl });
        b.net({ paths: [[rs.p2, [70, 34], [70, 46], rl.p1], [q2.e, [q2.e[0], 46], [70, 46]]], v: vo, flow: fl });
        b.net({ paths: [[q2.c, [q2.c[0], 37], [40, 37], [40, 30]]], v: vn(r.vb), flow: r.limited ? 0.3 : 0, w: 0.7 });
        if (r.mode === 'foldback') {
          const r4 = b.res('R4', 58, 46, 90, '331');
          const r5 = b.res('R5', 58, 52, 90, '222');
          b.net({ paths: [[[q[2][0], 34], [56, 34], [56, r4.p1[1]], r4.p1]], v: vn(r.vout + r.i * r.rs), flow: 0.05, w: 0.6 });
          b.net({ paths: [[r4.p2, [q2.b[0], r4.p2[1]], q2.b], [r4.p2, r5.p1]], v: vn(r.vout * 0.9), flow: 0.05, w: 0.6 });
          b.net({ paths: [[r5.p2, [58, BOT]]], v: 0, w: 0.6 });
        } else {
          b.net({ paths: [[q2.b, [q2.b[0], 38.5], [60.5, 38.5], [60.5, 34]]], v: vn(r.vout + r.i * r.rs), flow: 0.05, w: 0.6 });
        }
        b.co(64, 42, 4, r.limited ? tr(lang, `Q2 limite : I = ${r.i.toFixed(2)} A`, `Q2 يحدّ: I = ${r.i.toFixed(2)} A`, `Q2 limiting: I = ${r.i.toFixed(2)} A`) : tr(lang, `I_lim ≈ ${r.ilim.toFixed(2)} A`, `I_lim ≈ ${r.ilim.toFixed(2)} A`, `I_lim ≈ ${r.ilim.toFixed(2)} A`), r.limited ? RED : SKY, 40, 90);
      } else {
        b.net({ paths: [[q[2], [q[2][0], 34], [70, 34], [70, 46], rl.p1]], v: vo, flow: fl });
      }
      gnd(j, rl.p2[0], [[dz.p1, [30, BOT]], [rl.p2, [rl.p2[0], BOT]]], fl);
      b.co(30, 40, 3, `V_Z = ${r.vb.toFixed(2)} V · I_Z = ${(r.iz * 1000).toFixed(1)} mA`, r.iz < 0.003 ? RED : SKY, -40, 100);
      b.co(52, 24, 12, `P_Q1 = ${fW(r.pQ)} · T_j ≈ ${st.tj.toFixed(0)} °C`, tjC(st.tj), -30, -110);
      b.co(80, 46, 4, `V_out = ${r.vout.toFixed(2)} V · I = ${r.i.toFixed(2)} A`, AMBER, 20, -120);
      return lim
        ? tr(lang, `Régulateur série ${st.part} avec limitation ${r.mode === 'foldback' ? 'à repliement' : 'constante'} (Q2 + R_S)`, `منظّم تسلسلي ${st.part} مع تحديد ${r.mode === 'foldback' ? 'بالانطواء' : 'ثابت'} (Q2 + R_S)`, `${st.part} series regulator with ${r.mode === 'foldback' ? 'foldback' : 'constant'} current limit (Q2 + R_S)`)
        : tr(lang, `Régulateur série : Zener ${r.zener} + ballast ${st.part} sur dissipateur`, `منظّم تسلسلي: زينر ${r.zener} + موازن ${st.part} على مبدّد`, `Series regulator: ${r.zener} Zener + ${st.part} pass transistor on heatsink`);
    }

    if (st.par) {
      const q = st.par;
      const j = J1('12 V');
      b.heatsink(50, 24, 34, 10, heatOf(Math.max(...q.tj)));
      const xs = [41, 59];
      const qs = xs.map((x, k) => b.to220(`Q${k + 1}`, x, 24, 'TIP41C', heatOf(q.tj[k])));
      const jb = b.header('J2', 88, 34, ['B', 'GND']);
      qs.forEach((qq, k) => {
        const fk = clamp(q.i[k] / 2, 0.1, 1);
        b.net({ paths: [[qq[1], [qq[1][0], TOP]]], v: 1, flow: fk });
        if (q.re > 0) {
          const re = b.res(`R_E${k + 1}`, qq[2][0], 40, 90, q.re === 0.1 ? 'R10' : q.re === 0.22 ? 'R22' : 'R47');
          b.net({ paths: [[qq[2], re.p1]], v: vn(q.i[k] * q.re + 0.5), flow: fk });
          b.net({ paths: [[re.p2, [re.p2[0], BOT]]], v: 0, flow: fk });
        } else {
          b.net({ paths: [[qq[2], [qq[2][0], BOT]]], v: 0, flow: fk });
        }
        b.co(xs[k], 24, 12, `${q.i[k].toFixed(2)} A · ${q.tj[k].toFixed(0)} °C`, tjC(q.tj[k]), k === 0 ? -60 : 60, -100);
      });
      plus(j, xs[1], [], fl);
      b.net({ paths: [], bottom: [b.bottomBridge([qs[0][0], [qs[0][0][0], 32], [qs[1][0][0], 32], qs[1][0]]), b.bottomBridge([[qs[1][0][0], 32], [80, 32], [80, jb[0][1]], jb[0]])], v: 0.06, flow: 0.1, w: 0.7 });
      gnd(j, 84, [[jb[1], [84, jb[1][1]], [84, BOT]]], fl);
      b.co(50, 24, 16, `P = ${fW(q.pTot)} · T_s = ${q.ts.toFixed(0)} °C`, AMBER, 0, 110);
      return q.re > 0
        ? tr(lang, `2 × TIP41C en parallèle, ballast R_E = ${q.re} Ω, dissipateur commun`, `2 × TIP41C على التوازي، موازنة R_E = ${q.re} Ω، مبدّد مشترك`, `2 × TIP41C in parallel, R_E = ${q.re} Ω ballast, shared heatsink`)
        : tr(lang, '2 × TIP41C en parallèle sans ballast : émetteurs directement à la masse', '2 × TIP41C على التوازي دون موازنة: الباعثان مباشرة إلى الأرضي', '2 × TIP41C in parallel without ballast: emitters straight to ground');
    }

    if (st.soa) {
      const o = st.soa;
      const hs = p.btHeatsink !== false;
      const j = J1(`${o.vce} V`);
      const hq = heatOf(o.tj);
      if (hs) b.heatsink(50, 24, 20, 8, hq);
      const q = b.to220('Q1', 50, 24, 'TIP41C', hq);
      const rs = b.res('R1', 64, 40, 90, 'R10');
      const jb = b.header('J2', 88, 34, ['I_B', 'GND']);
      plus(j, q[1][0], [[[q[1][0], TOP], q[1]]], fl);
      b.net({ paths: [[q[2], [q[2][0], 30], [64, 30], rs.p1]], v: 0.03, flow: fl });
      b.net({ paths: [[rs.p2, [64, BOT]]], v: 0, flow: fl });
      b.net({ paths: [], bottom: [b.bottomBridge([q[0], [q[0][0], 36], [80, 36], [80, jb[0][1]], jb[0]])], v: 0.02, flow: 0.05, w: 0.7 });
      gnd(j, 84, [[jb[1], [84, jb[1][1]], [84, BOT]]], fl);
      b.co(50, 24, 14, `P = ${fW(o.p)} · T_j ≈ ${o.tj.toFixed(0)} °C`, tjC(o.tj), -40, -110);
      b.co(64, 40, 2, `I_C = ${o.ic.toFixed(2)} A`, SKY, 40, 70);
      return hs
        ? tr(lang, `TIP41C en régime linéaire sur dissipateur ${p.btRsa ?? 1} K/W`, `TIP41C في النظام الخطي على مبدّد ${p.btRsa ?? 1} K/W`, `TIP41C in linear mode on a ${p.btRsa ?? 1} K/W heatsink`)
        : tr(lang, 'TIP41C en régime linéaire, boîtier nu (62,5 K/W)', 'TIP41C في النظام الخطي، علبة عارية (62.5 K/W)', 'TIP41C in linear mode, bare package (62.5 K/W)');
    }
  }

  // =============================================================== repli (montages du catalogue)
  const j = J1('+V');
  const r1 = b.res('R1', 38, 30, 90, '103');
  const q = q92('Q1', 60, 40, 'BC547');
  const lr = ledRes('R2', 'D1', 72, 19, 28, '221', sim.brightness);
  plus(j, 72, [[[38, TOP], r1.p1], [[72, TOP], lr.top]]);
  b.net({ paths: [[r1.p2, [38, 46], [60, 46], q.b]], v: vn(sim.vbe), flow: fb, w: 0.9 });
  b.net({ paths: [[lr.bot, [72, 34], [q.c[0], 34], q.c]], v: vn(sim.vc), flow: fc });
  gnd(j, q.e[0], [[q.e, [q.e[0], BOT]]]);
  callIb(50, 46);
  callIc(72, 34);
  return tr(lang, 'Étage émetteur commun générique', 'مرحلة باعث مشترك عامة', 'Generic common-emitter stage');
}

export const BjtPcbView: React.FC<Props> = ({ params, sim, lang }) => (
  <PcbFrame lang={lang} umax={`${+bjtSupplyV(params).toFixed(2)} V`} tag="BJT·LAB rev B · 2026-12" build={(b) => buildBoard(b, params, sim, lang)} />
);
