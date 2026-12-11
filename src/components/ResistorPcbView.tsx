import React from 'react';
import { Lang, tr } from '../types';
import { colorBands, fmtA, fmtOhm, fmtV, fmtW, ResistorSimParams, ResistorSimReadout, TECHS } from '../utils/resistorPhysics';
import { Pcb, PcbFrame, Pt, clamp, rCode } from './pcb/PcbEngine';

/** Vue « carte électronique » de la filière Résistances. */

interface Props {
  params: ResistorSimParams;
  sim: ResistorSimReadout;
  lang: Lang;
}

const PINK = '#fda4af';
const AMBER = '#fcd34d';
const SKY = '#7dd3fc';
const ORANGE = '#fdba74';
const TOP = 14;
const BOT = 52;

/** Anneaux d'une résistance ±5 % (ou de la tolérance demandée). */
const bandsOf = (r: number, tol = 5) => colorBands(r, tol).bands.map((b) => b.color);
const BEIGE = '#d6c4a0';
const BLUE = '#5b8bd9';

function buildBoard(b: Pcb, p: ResistorSimParams, sim: ResistorSimReadout, lang: Lang): string {
  const v = sim.v;
  const flow = clamp(sim.flow, 0, 1);
  const E = p.sourceV;
  const [h1, h2, h3] = sim.heat;
  const supply = () => b.terminal('J1', 8, 33, 90, `${+E.toFixed(2)} V`);
  const rails = (j: { p1: Pt; p2: Pt }) => ({ plus: [j.p1, [16, j.p1[1]], [16, TOP]] as Pt[], minus: [j.p2, [16, j.p2[1]], [16, BOT]] as Pt[] });

  // ----------------------------------------------------- loi d'Ohm, puissance, température
  if (p.topology === 'ohm' || p.topology === 'power' || p.topology === 'tempco') {
    const j = supply();
    const r = rails(j);
    const x = 60;
    let pins: { p1: Pt; p2: Pt };
    let label = '';
    if (p.topology === 'power' && p.ratingW >= 2) {
      // résistance de puissance (boîtier céramique), posée verticalement : on la tourne via ses broches
      const pr = b.powerRes('R1', x, 33, `${p.ratingW}W ${rCode(p.r1)}`, h1);
      pins = { p1: pr.p1, p2: pr.p2 };
      b.net({ paths: [[...r.plus, [pr.p1[0], TOP], pr.p1]], v: 1, flow });
      b.net({ paths: [[...r.minus, [pr.p2[0], BOT], pr.p2]], v: 0, flow });
    } else if (p.topology === 'tempco' && p.tech === 'thick') {
      pins = b.res('R1', x, 33, 90, rCode(p.r1));
      b.net({ paths: [[...r.plus, [x, TOP], pins.p1]], v: 1, flow });
      b.net({ paths: [[pins.p2, [x, BOT]], r.minus.concat([[x, BOT]])], v: 0, flow });
    } else if (p.topology === 'tempco' && p.tech === 'copper') {
      const l = b.inductor('L1', x, 33, 90, 'drum', fmtOhm(p.r1), { glow: h1 > 0.05 ? { color: '#f97316', amount: 0.2 + 0.6 * h1 } : undefined });
      pins = { p1: l.p1, p2: l.p2 };
      b.net({ paths: [[...r.plus, [x, TOP], pins.p1]], v: 1, flow });
      b.net({ paths: [[pins.p2, [x, BOT]], r.minus.concat([[x, BOT]])], v: 0, flow });
    } else if (p.topology === 'tempco' && p.tech === 'shunt') {
      const pr = b.powerRes('R1', x, 33, rCode(p.r1), h1);
      pins = { p1: pr.p1, p2: pr.p2 };
      b.net({ paths: [[...r.plus, [pr.p1[0], TOP], pr.p1]], v: 1, flow });
      b.net({ paths: [[...r.minus, [pr.p2[0], BOT], pr.p2]], v: 0, flow });
    } else {
      const metal = p.topology === 'tempco' ? p.tech === 'metal' : false;
      pins = b.axial('R1', x, 33, 90, bandsOf(p.r1, metal ? 1 : 5), { body: metal ? BLUE : p.topology === 'tempco' ? TECHS[p.tech].body : BEIGE, heat: h1, long: p.topology === 'power' && p.ratingW >= 1 });
      b.net({ paths: [[...r.plus, [x, TOP], pins.p1]], v: 1, flow });
      b.net({ paths: [[pins.p2, [x, BOT]], r.minus.concat([[x, BOT]])], v: 0, flow });
    }
    b.co(16, TOP, 0.2, `E = ${fmtV(E)}`, AMBER, -20, -55);
    if (p.topology === 'ohm') {
      b.co(x, 33, 2.4, `R = ${fmtOhm(p.r1)} · I = ${fmtA(v.I)}`, PINK, 90, -60);
      b.co(x, 36, 1, `P = ${fmtW(v.P)}`, ORANGE, 90, 50);
      label = tr(lang, `R1 seule sur la pile : I = E / R = ${fmtA(v.I)}`, `R1 وحدها على البطارية: I = E / R = ${fmtA(v.I)}`, `R1 alone on the battery: I = E / R = ${fmtA(v.I)}`);
    } else if (p.topology === 'power') {
      b.co(x, 33, 3, `P = ${fmtW(v.P)} / ${p.ratingW} W`, PINK, 90, -60);
      b.co(x, 36, 1, `T ≈ ${v.tHot.toFixed(0)} °C · Ta = ${p.ambientC} °C`, v.tHot > 155 ? '#f87171' : ORANGE, 90, 50);
      label = tr(lang, `R1 dissipe ${fmtW(v.P)} : point chaud ≈ ${v.tHot.toFixed(0)} °C`, `تبدّد R1 قدرة ${fmtW(v.P)}: النقطة الساخنة ≈ ${v.tHot.toFixed(0)} °C`, `R1 dissipates ${fmtW(v.P)}: hot spot ≈ ${v.tHot.toFixed(0)} °C`);
    } else {
      b.co(x, 33, 3, `${TECHS[p.tech].name[lang]} · ${TECHS[p.tech].alphaPpm > 0 ? '+' : ''}${TECHS[p.tech].alphaPpm} ppm/K`, PINK, 90, -60);
      b.co(x, 36, 1, `T = ${p.tempC} °C → R = ${fmtOhm(v.rT)}`, ORANGE, 90, 50);
      label = tr(lang, `R1 à ${p.tempC} °C : ${fmtOhm(v.rT)} (${v.d >= 0 ? '+' : ''}${(v.d * 100).toFixed(2)} %)`, `R1 عند ${p.tempC} °C: ${fmtOhm(v.rT)} (${v.d >= 0 ? '+' : ''}${(v.d * 100).toFixed(2)} %)`, `R1 at ${p.tempC} °C: ${fmtOhm(v.rT)} (${v.d >= 0 ? '+' : ''}${(v.d * 100).toFixed(2)} %)`);
    }
    return label;
  }

  // ------------------------------------------------------------------- série
  if (p.topology === 'series') {
    const j = supply();
    const r = rails(j);
    const n = p.nRes;
    const u1 = v.u1 / Math.max(1e-9, E);
    const u2 = v.u2 / Math.max(1e-9, E);
    const r1 = b.axial('R1', 34, TOP, 0, bandsOf(p.r1), { heat: h1 });
    const r2 = b.axial('R2', 60, TOP, 0, bandsOf(p.r2), { heat: h2 });
    b.net({ paths: [[...r.plus, r1.p1]], v: 1, flow });
    b.net({ paths: [[r1.p2, r2.p1]], v: 1 - u1, flow });
    if (n === 3) {
      const r3 = b.axial('R3', 84, 33, 90, bandsOf(p.r3), { heat: h3 });
      b.net({ paths: [[r2.p2, [84, TOP], r3.p1]], v: 1 - u1 - u2, flow });
      b.net({ paths: [[r3.p2, [84, BOT]], [...r.minus, [84, BOT]]], v: 0, flow });
      b.co(84, 33, 2.4, `U3 = ${fmtV(v.u3)}`, SKY, 50, 60);
    } else {
      b.net({ paths: [[r2.p2, [84, TOP], [84, BOT]], [...r.minus, [84, BOT]]], v: 0, flow });
    }
    b.co(34, TOP, 2.4, `U1 = ${fmtV(v.u1)}`, SKY, -40, -55);
    b.co(60, TOP, 2.4, `U2 = ${fmtV(v.u2)}`, SKY, 30, -60);
    b.co(50, BOT, 0.2, `R_eq = ${fmtOhm(v.req)} · I = ${fmtA(v.I)}`, PINK, 0, 60);
    return tr(lang, `${n} résistances en série : même courant ${fmtA(v.I)} partout`, `${n} مقاومات على التوالي: التيار نفسه ${fmtA(v.I)} في كل مكان`, `${n} resistors in series: the same ${fmtA(v.I)} everywhere`);
  }

  // ----------------------------------------------------------------- parallèle
  if (p.topology === 'parallel') {
    const j = supply();
    const r = rails(j);
    const xs = p.nRes === 3 ? [40, 60, 80] : [45, 70];
    const rs = [p.r1, p.r2, p.r3];
    const hs = [h1, h2, h3];
    const is = [v.i1, v.i2, v.i3];
    const parts = xs.map((x, k) => b.axial(`R${k + 1}`, x, 33, 90, bandsOf(rs[k]), { heat: hs[k] }));
    const xEnd = xs[xs.length - 1];
    b.net({ paths: [[...r.plus, [xEnd, TOP]], ...parts.map((q, k) => [[xs[k], TOP], q.p1] as Pt[])], v: 1, flow });
    b.net({ paths: [[...r.minus, [xEnd, BOT]], ...parts.map((q, k) => [q.p2, [xs[k], BOT]] as Pt[])], v: 0, flow });
    parts.forEach((_, k) => b.co(xs[k], 33, 2.4, `I${k + 1} = ${fmtA(is[k])}`, SKY, 10 + 15 * k, k % 2 ? 70 : -70));
    b.co(16, TOP, 0.2, `I = ${fmtA(v.I)} · R_eq = ${fmtOhm(v.req)}`, PINK, -10, -60);
    return tr(lang, `${p.nRes} branches en parallèle sous ${fmtV(E)} : I = I1 + I2${p.nRes === 3 ? ' + I3' : ''}`, `${p.nRes} فروع على التوازي تحت ${fmtV(E)}: I = I1 + I2${p.nRes === 3 ? ' + I3' : ''}`, `${p.nRes} parallel branches at ${fmtV(E)}: I = I1 + I2${p.nRes === 3 ? ' + I3' : ''}`);
  }

  // ---------------------------------------------------- diviseurs (tolérance, capteurs)
  if (p.topology === 'tolerance' || p.topology === 'sensor') {
    const j = supply();
    const r = rails(j);
    const x = 50;
    const vo = (p.topology === 'tolerance' ? v.nom : v.vo) / Math.max(1e-9, E);
    const out = b.header('J2', 92, 33, ['OUT', 'GND']);
    let top: { p1: Pt; p2: Pt };
    let bot: { p1: Pt; p2: Pt };
    if (p.topology === 'tolerance') {
      const metal = p.tolPct <= 1;
      top = b.axial('R1', x, 24, 90, bandsOf(p.r1, p.tolPct), { body: metal ? BLUE : BEIGE });
      bot = b.axial('R2', x, 43, 90, bandsOf(p.r2, p.tolPct), { body: metal ? BLUE : BEIGE });
      b.co(x, 24, 2.4, `R1 = ${fmtOhm(p.r1)} ±${p.tolPct} %`, PINK, -80, -40);
      b.co(x, 43, 2.4, `R2 = ${fmtOhm(p.r2)} ±${p.tolPct} %`, PINK, -80, 50);
      b.co(92, out[0][1], 6, `V_out = ${fmtV(v.lo)} … ${fmtV(v.hi)}`, ORANGE, -60, -70);
    } else {
      const sensorEl = (ref: string, y: number) => {
        if (p.sensor === 'ldr') return b.ldr(ref, x, y, clamp(Math.log10(Math.max(p.lux, 0.1)) / 4 + 0.25, 0, 1));
        const bd = b.bead(ref, x, y - 3, p.sensor === 'ntc' ? 'ntc' : 'pt', h1);
        return bd;
      };
      const fixed = (ref: string, y: number) => b.axial(ref, x, y, 90, bandsOf(p.r2, 1), { body: BLUE });
      if (p.sensorTop) {
        top = sensorEl(p.sensor === 'ldr' ? 'LDR1' : 'TH1', 24);
        bot = fixed('R1', 43);
      } else {
        top = fixed('R1', 24);
        bot = sensorEl(p.sensor === 'ldr' ? 'LDR1' : 'TH1', 43);
      }
      const name = p.sensor === 'ntc' ? 'CTN' : p.sensor === 'pt1000' ? 'Pt1000' : 'LDR';
      b.co(x, p.sensorTop ? 24 : 43, 2.4, `${name} = ${fmtOhm(v.rsn)}`, PINK, -80, p.sensorTop ? -40 : 50);
      b.co(92, out[0][1], 6, `V_out = ${fmtV(v.vo)}`, ORANGE, -60, -70);
      b.co(x, p.sensorTop ? 43 : 24, 2.4, `R_fixe = ${fmtOhm(p.r2)}`, SKY, 70, p.sensorTop ? 50 : -40);
    }
    b.net({ paths: [[...r.plus, [x, TOP], top.p1]], v: 1, flow });
    b.net({ paths: [[top.p2, [top.p2[0], 33.5], [x, 33.5], bot.p1], [[x, 33.5], [86, 33.5], [86, out[0][1]], out[0]]], v: vo, flow });
    b.net({ paths: [[bot.p2, [bot.p2[0], BOT]], [...r.minus, [86, BOT], [86, out[1][1]], out[1]]], v: 0, flow });
    return p.topology === 'tolerance'
      ? tr(lang, `Pont R1/R2 ±${p.tolPct} % : la sortie n’est garantie qu’entre ${fmtV(v.lo)} et ${fmtV(v.hi)}`, `المقسّم R1/R2 ±${p.tolPct} %: الخرج مضمون فقط بين ${fmtV(v.lo)} و${fmtV(v.hi)}`, `R1/R2 divider ±${p.tolPct} %: the output is only guaranteed between ${fmtV(v.lo)} and ${fmtV(v.hi)}`)
      : tr(lang, `Capteur résistif en pont diviseur : V_out = ${fmtV(v.vo)}`, `مستشعر مقاوم في مقسّم جهد: V_out = ${fmtV(v.vo)}`, `Resistive sensor in a divider: V_out = ${fmtV(v.vo)}`);
  }

  // ------------------------------------------------------------ potentiomètre
  const j = supply();
  const r = rails(j);
  const pins = b.pot('RV1', 52, 26, p.wiper, fmtOhm(p.potOhm));
  const [pa, pw, pb] = pins;
  if (p.potMode === 'rheostat') {
    const rs = b.axial('R1', 32, TOP, 0, bandsOf(p.r1));
    b.net({ paths: [[...r.plus, rs.p1]], v: 1, flow });
    const va = clamp(1 - (v.I * p.r1) / Math.max(1e-9, E), 0, 1);
    b.net({ paths: [[rs.p2, [pa[0], TOP], pa]], v: va, flow });
    b.net({ paths: [[pw, [pw[0], 40], [pb[0], 40], pb], [pb, [pb[0], BOT]], [...r.minus, [pb[0], BOT]]], v: 0, flow });
    b.co(32, TOP, 2.4, `R_s = ${fmtOhm(p.r1)}`, SKY, -30, -55);
    b.co(52, 26, 11, `x = ${p.wiper.toFixed(2)} → ${fmtOhm(v.rv)}`, PINK, 60, -60);
    b.co(52, BOT, 0.2, `I = ${fmtA(v.I)}`, ORANGE, 40, 60);
    return tr(lang, `RV1 en rhéostat (curseur relié à une extrémité) : I = ${fmtA(v.I)}`, `RV1 في وضع الريوستات (المزلق موصول بطرف): I = ${fmtA(v.I)}`, `RV1 as a rheostat (wiper tied to one end): I = ${fmtA(v.I)}`);
  }
  const out = b.header('J2', 92, 33, ['OUT', 'GND']);
  const vo = v.vo / Math.max(1e-9, E);
  b.net({ paths: [[...r.plus, [pa[0], TOP], pa]], v: 1, flow });
  const outPath: Pt[][] = [[pw, [pw[0], 40], [86, 40], [86, out[0][1]], out[0]]];
  const gnd: Pt[][] = [[pb, [pb[0], 36], [60, 36], [60, BOT]], [...r.minus, [86, BOT], [86, out[1][1]], out[1]]];
  if (p.loadOn) {
    const rl = b.axial('R_L', 74, 46, 90, bandsOf(p.loadOhm));
    outPath.push([[74, 40], rl.p1]);
    gnd.push([rl.p2, [74, BOT]]);
    b.co(74, 46, 2.4, `R_L = ${fmtOhm(p.loadOhm)}`, SKY, 60, 40);
  }
  b.net({ paths: outPath, v: vo, flow });
  b.net({ paths: gnd, v: 0, flow });
  b.co(52, 26, 11, `x = ${p.wiper.toFixed(2)}`, PINK, -70, -60);
  b.co(92, out[0][1], 6, `V_out = ${fmtV(v.vo)}${p.loadOn ? ` (${fmtV(v.vNo)} ${tr(lang, 'à vide', 'بلا حمل', 'unloaded')})` : ''}`, ORANGE, -70, -75);
  return p.loadOn
    ? tr(lang, `RV1 en diviseur, chargé par R_L : V_out = ${fmtV(v.vo)}`, `RV1 مقسّماً ومحمّلاً بـ R_L: V_out = ${fmtV(v.vo)}`, `RV1 as a divider, loaded by R_L: V_out = ${fmtV(v.vo)}`)
    : tr(lang, `RV1 en diviseur à vide : V_out = x · E = ${fmtV(v.vo)}`, `RV1 مقسّماً بلا حمل: V_out = x · E = ${fmtV(v.vo)}`, `RV1 as an unloaded divider: V_out = x · E = ${fmtV(v.vo)}`);
}

export const ResistorPcbView: React.FC<Props> = ({ params, sim, lang }) => (
  <PcbFrame lang={lang} build={(b) => buildBoard(b, params, sim, lang)} umax={`${+params.sourceV.toFixed(2)} V`} tag="RES·LAB rev A · 2026-12" />
);
