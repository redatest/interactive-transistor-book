import React from 'react';
import { Lang, tr } from '../types';
import { DIODES, DiodeSimParams, DiodeSimReadout, fmtA, fmtOhm, fmtV, isLed } from '../utils/diodePhysics';
import { Pcb, PcbFrame, Pt, clamp, rCode } from './pcb/PcbEngine';

/** Vue « carte électronique » de la filière Diodes. */

interface Props {
  params: DiodeSimParams;
  sim: DiodeSimReadout;
  lang: Lang;
}

const PINK = '#f0abfc';
const AMBER = '#fcd34d';
const SKY = '#7dd3fc';
const ORANGE = '#fdba74';
const RED = '#f87171';
const TOP = 14;
const BOT = 52;

const diodeLabel = (k: DiodeSimParams['diode']) => (k === '1N4148' ? '4148' : k === '1N4007' ? '4007' : k === '1N5819' ? '5819' : k === 'OA90' ? 'OA90' : 'LED');
const diodeBody = (k: DiodeSimParams['diode']) => (k === '1N4148' ? '#c2410c' : k === 'OA90' ? '#78716c' : undefined);

function buildBoard(b: Pcb, p: DiodeSimParams, sim: DiodeSimReadout, lang: Lang): string {
  const v = sim.v;
  const flow = clamp(sim.flow, 0, 1);
  const heatGlow = sim.heat > 0.05 ? { color: '#ef4444', amount: 0.2 + 0.6 * sim.heat } : undefined;
  const dOpts = (extra: { glow?: { color: string; amount: number } } = {}) => ({ label: diodeLabel(p.diode), body: diodeBody(p.diode), size: 1.4, glow: extra.glow ?? heatGlow });

  // ----------------------------------------------------------------- continu
  if (p.topology === 'dc') {
    const E = p.sourceV;
    const rev = E < 0;
    const j = b.terminal('J1', 8, 32, 90, `${Math.abs(E)} V`, rev ? ['−', '+'] : ['+', '−']);
    const r = b.res('R1', 34, TOP, 0, rCode(p.resistanceOhm));
    const led = isLed(p.diode);
    const vd = v.vd;
    const d = led ? b.led('D1', 56, 33, 90, sim.glow, DIODES[p.diode].led) : b.diode('D1', 56, 33, 90, dOpts());
    const vMax = Math.max(1e-6, Math.abs(E));
    const vTop = rev ? 0 : 1;
    const vBot = rev ? 1 : 0;
    // nœud anode : E − R·I (direct) ; en inverse la pile impose 0 V au-dessus, |E| sous la cathode
    const vA = rev ? clamp((Math.abs(E) - Math.abs(vd)) / vMax, 0, 1) : clamp(vd / vMax, 0, 1);
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, TOP], r.p1]], v: vTop, flow, rev });
    b.net({ paths: [[r.p2, [56, TOP], d.p1]], v: rev ? 0 : vA, flow, rev });
    b.net({ paths: [[d.p2, [56, BOT]], [j.p2, [16, j.p2[1]], [16, BOT], [56, BOT]]], v: vBot, flow, rev });
    b.co(34, TOP, 0.7, `R = ${fmtOhm(p.resistanceOhm)} · U_R = ${fmtV(Math.abs(v.i) * p.resistanceOhm)}`, SKY, -30, -55);
    b.co(56, 33, 1.5, `V_D = ${fmtV(vd)} · I = ${fmtA(Math.abs(v.i))}`, sim.conducting ? PINK : ORANGE, 90, -60);
    if (p.tempC !== 25) b.co(56, 36, 1, `T = ${p.tempC} °C`, ORANGE, 90, 50);
    b.co(16, BOT, 0.2, rev ? tr(lang, 'pile retournée', 'بطارية مقلوبة', 'battery reversed') : `E = ${fmtV(E)}`, AMBER, -10, 50);
    if (rev) return tr(lang, 'Pile retournée : D1 polarisée en inverse bloque le courant', 'بطارية مقلوبة: D1 منحاز عكسياً يحجب التيار', 'Battery reversed: reverse-biased D1 blocks the current');
    return led
      ? tr(lang, 'LED D1 alimentée à travers sa résistance de limitation R1', 'LED D1 مغذّاة عبر مقاومة التحديد R1', 'LED D1 fed through its limiting resistor R1')
      : tr(lang, 'Diode D1 en direct : R1 fixe le courant, D1 garde ≈ V_F', 'الدايود D1 مباشر: R1 تحدّد التيار وD1 يحتفظ بـ ≈ V_F', 'D1 forward biased: R1 sets the current, D1 keeps ≈ V_F');
  }

  // -------------------------------------------------------------- redresseur
  if (p.topology === 'rectifier') {
    const A = p.amplitudeV;
    const vo = clamp(v.vpk / Math.max(1e-6, A), 0, 1);
    const j = b.terminal('J1', 6, 32, 90, '230 V~', ['~', '~']);
    const t = b.transformer('T1', 24, 32, p.rectMode === 'center' ? `2×${A.toFixed(0)}V` : `${A.toFixed(0)}V`, { color: '#f59e0b', amount: 0.08 + 0.25 * flow });
    b.net({ paths: [[j.p1, t.p1]], v: 1, ac: true, flow: flow * 0.5 });
    b.net({ paths: [[j.p2, t.p2]], v: 0, ac: true, flow: flow * 0.5 });
    const cF = p.capUF * 1e-6;
    const xc = 67;
    const xl = 80;
    const plus: Pt[][] = [[[xc, TOP], [88, TOP], [88, 29.46]]];
    const j2 = b.terminal('J2', 94, 32, 90, `${v.vdc.toFixed(1)} V`, ['+', '−']);
    const rl = b.res('R1', xl, 33, 90, rCode(p.loadOhm));
    plus.push([[xl, TOP], rl.p1]);
    const minus: Pt[][] = [[[xc, BOT], [88, BOT], [88, 34.54], j2.p2], [rl.p2, [xl, BOT]]];
    if (cF > 0) {
      const c = b.cap('C1', xc, 33, 90, cF, Math.max(16, Math.ceil(A * 1.5)), { charge: vo });
      plus.push([[xc, TOP], c.p1]);
      minus.push([c.p2, [xc, BOT]]);
    }
    plus[0].push(j2.p1);
    const glow = sim.heat > 0.1 ? { color: '#ef4444', amount: 0.2 + 0.5 * sim.heat } : undefined;
    const dk = (ref: string, x: number, y: number, rot: number) => b.diode(ref, x, y, rot, { label: diodeLabel(p.diode), body: diodeBody(p.diode), size: 1.4, glow });

    if (p.rectMode === 'half') {
      const d = dk('D1', 44, TOP, 0);
      b.net({ paths: [[t.s1, [36, t.s1[1]], [36, TOP], d.p1]], v: 1, ac: true, flow });
      b.net({ paths: [[d.p2, [xc, TOP]], ...plus], v: vo, flow });
      b.net({ paths: [[t.s2, [36, t.s2[1]], [36, BOT], [xc, BOT]], ...minus], v: 0, flow });
      b.co(44, TOP, 1.5, `D1 · PIV = ${fmtV(v.piv)}`, PINK, -40, -55);
    } else if (p.rectMode === 'bridge') {
      const d1 = dk('D1', 44, 21, -90); // anode bas (A), cathode haut (+)
      const d3 = dk('D3', 44, 37, -90); // cathode haut (A), anode bas (−)
      const d2 = dk('D2', 54, 21, -90);
      const d4 = dk('D4', 54, 37, -90);
      b.net({ paths: [[t.s1, [44, t.s1[1]]], [d1.p1, d3.p2]], v: 1, ac: true, flow: flow * 0.5 });
      b.net({ paths: [[t.s2, [38, t.s2[1]], [38, 44]], [[49, 44], [49, 29], [54, 29]], [d2.p1, d4.p2]], bottom: [b.bottomBridge([[38, 44], [49, 44]])], v: 0, ac: true, flow: flow * 0.5 });
      b.net({ paths: [[d1.p2, [44, TOP], [xc, TOP]], [d2.p2, [54, TOP]], ...plus], v: vo, flow });
      b.net({ paths: [[d3.p1, [44, BOT], [xc, BOT]], [d4.p1, [54, BOT]], ...minus], v: 0, flow });
      b.co(49, 21, 1.5, tr(lang, 'pont D1–D4', 'جسر D1–D4', 'bridge D1–D4'), PINK, -60, -70);
    } else {
      const d1 = dk('D1', 44, 27, 0);
      const d2 = dk('D2', 44, 37, 0);
      b.padTht(33, 32, 1);
      b.text(30.5, 32.7, 'CT', 1.7, 'end', '#e2e8f0');
      b.net({ paths: [[t.s1, d1.p1]], v: 1, ac: true, flow: flow * 0.5 });
      b.net({ paths: [[t.s2, d2.p1]], v: 1, ac: true, flow: flow * 0.5 });
      b.net({ paths: [[d1.p2, [50, 27], [50, TOP], [xc, TOP]], [d2.p2, [50, 37], [50, 27]], ...plus], v: vo, flow });
      b.net({ paths: [[[38, BOT], [xc, BOT]], ...minus], bottom: [b.bottomBridge([[33, 32], [38, 32], [38, BOT]])], v: 0, flow });
      b.co(44, 32, 1.5, `PIV = ${fmtV(v.piv)}`, PINK, -40, -90);
    }
    if (cF > 0) b.co(xc, 33, 8, `C = ${p.capUF} µF · ΔV = ${fmtV(v.ripple)}`, AMBER, -30, 90);
    b.co(xl, 33, 0.7, `R_L = ${fmtOhm(p.loadOhm)} · I = ${fmtA(v.iload)}`, SKY, 40, 80);
    b.co(88, TOP, 0.2, `V_moy = ${fmtV(v.vdc)} · V̂ = ${fmtV(v.vpk)}`, ORANGE, -60, -60);
    b.co(t.s1[0], t.s1[1], 2, `V̂_s = ${fmtV(A)} · ${p.freqHz} Hz`, AMBER, -110, -60);
    const mode =
      p.rectMode === 'half'
        ? tr(lang, 'simple alternance (1 diode)', 'أحادي النصف (دايود واحد)', 'half-wave (1 diode)')
        : p.rectMode === 'bridge'
          ? tr(lang, 'pont de Graetz (4 diodes)', 'جسر غريتز (4 دايودات)', 'Graetz bridge (4 diodes)')
          : tr(lang, 'point milieu (2 diodes)', 'نقطة وسطى (دايودان)', 'centre-tap (2 diodes)');
    return tr(lang, `Redresseur ${mode}${cF > 0 ? ` + C1 ${p.capUF} µF` : ''} → charge R1`, `مقوّم ${mode}${cF > 0 ? ` + C1 ${p.capUF} µF` : ''} ← الحمل R1`, `Rectifier: ${mode}${cF > 0 ? ` + C1 ${p.capUF} µF` : ''} → load R1`);
  }

  // ---------------------------------------------------------------- écrêteur
  if (p.topology === 'clipper') {
    const A = p.amplitudeV;
    const vo = clamp(Math.max(Math.abs(v.vmax), Math.abs(v.vmin)) / Math.max(1e-6, A), 0, 1);
    const hin = b.header('J1', 10, 33, ['IN', 'GND']);
    const hout = b.header('J2', 94, 33, ['OUT', 'GND']);
    const clamp_ = p.clipKind === 'clamp';
    const s = clamp_ ? b.cap('C1', 32, TOP, 0, 1e-6, 50, { charge: 0.6 }) : b.res('R1', 32, TOP, 0, rCode(p.resistanceOhm));
    const dflow = sim.conducting ? Math.max(0.25, flow) : 0;
    b.net({ paths: [[hin[0], [18, hin[0][1]], [18, TOP], s.p1]], v: 1, ac: true, flow });
    const outNet: Pt[][] = [[s.p2, [86, TOP], [86, hout[0][1]], hout[0]]];
    const gnd: Pt[][] = [[hin[1], [18, hin[1][1]], [18, BOT], [86, BOT], [86, hout[1][1]], hout[1]]];
    const d1 = b.diode('D1', 52, 30, 90, dOpts({ glow: sim.conducting ? { color: '#fbbf24', amount: 0.15 } : undefined }));
    outNet.push([[52, TOP], d1.p1]);
    if (p.clipKind === 'biased') {
      const jr = b.terminal('J3', 52, 45, 0, `V_ref ${p.biasV.toFixed(1)}V`);
      b.net({ paths: [[d1.p2, [52, 38], [jr.p1[0], 38], jr.p1]], v: clamp(p.biasV / Math.max(1e-6, A), 0, 1), flow: dflow });
      gnd.push([jr.p2, [jr.p2[0], BOT]]);
    } else {
      b.net({ paths: [[d1.p2, [52, BOT]]], v: 0, ac: true, flow: dflow });
    }
    if (p.clipKind === 'antiparallel') {
      const d2 = b.diode('D2', 64, 30, -90, dOpts({ glow: sim.conducting ? { color: '#fbbf24', amount: 0.15 } : undefined }));
      outNet.push([[64, TOP], d2.p2]);
      gnd.push([d2.p1, [64, BOT]]);
    }
    if (clamp_) {
      const rl = b.res('R2', 74, 33, 90, rCode(p.resistanceOhm));
      outNet.push([[74, TOP], rl.p1]);
      gnd.push([rl.p2, [74, BOT]]);
    }
    b.net({ paths: outNet, v: vo, ac: true, flow });
    b.net({ paths: gnd, v: 0, ac: true, flow });
    b.co(18, TOP, 0.2, `v̂_in = ${fmtV(A)} · ${p.freqHz} Hz`, AMBER, -10, -60);
    b.co(86, TOP, 0.2, `v_out : ${fmtV(v.vmin)} … ${fmtV(v.vmax)}`, ORANGE, -60, -70);
    b.co(52, 30, 1.5, clamp_ ? tr(lang, 'D1 recharge C1 au sommet', 'D1 يعيد شحن C1 عند القمّة', 'D1 recharges C1 at the peak') : `V_F ≈ ${fmtV(v.vf)}`, PINK, -60, 90);
    if (!clamp_) b.co(32, TOP, 0.7, `R = ${fmtOhm(p.resistanceOhm)}`, SKY, 20, -55);
    switch (p.clipKind) {
      case 'shunt':
        return tr(lang, 'Écrêteur : D1 dérive l’alternance positive au-delà de V_F', 'قاصّ: D1 يحوّل النصف الموجب بعد V_F', 'Clipper: D1 shunts the positive half-wave beyond V_F');
      case 'antiparallel':
        return tr(lang, 'Limiteur : D1 et D2 tête-bêche bornent la sortie à ±V_F', 'محدّد: D1 وD2 متعاكسان يحصران الخرج عند ±V_F', 'Limiter: antiparallel D1 and D2 bound the output to ±V_F');
      case 'biased':
        return tr(lang, 'Écrêteur polarisé : D1 conduit au-delà de V_ref + V_F', 'قاصّ منحاز: D1 يمرّر بعد V_ref + V_F', 'Biased clipper: D1 conducts beyond V_ref + V_F');
      default:
        return tr(lang, 'Verrouillage : C1 en série, D1 vers la masse décale le signal', 'تثبيت المستوى: C1 على التوالي وD1 نحو الأرضي يزيح الإشارة', 'Clamp: series C1, D1 to ground shifts the signal');
    }
  }

  // -------------------------------------------------------------- roue libre
  const V = p.sourceV;
  const on = p.switchOn;
  const vPk = Math.max(V, v.vPeak);
  const vn = (x: number) => clamp(x / vPk, 0, 1);
  const j = b.terminal('J1', 8, 32, 90, `${V} V`);
  const hdr = b.header('J2', 24, 40, ['IN', 'GND']);
  const r1 = b.res('R1', 36, 38.73, 0, '102');
  const q3 = b.to92('Q1', 54, 38.73, 'BC337', on ? { color: '#fde047', amount: 0.15 } : p.flyback === 'none' ? { color: '#ef4444', amount: 0.7 } : undefined);
  const q = { c: q3[0], b: q3[1], e: q3[2] };
  const k = b.relay('K1', 82, 28, on);
  const fb = !on && p.flyback !== 'none' ? 0.6 : 0;
  const vc = on ? 0.02 : vn(v.vPeak);
  b.net({ paths: [[hdr[0], r1.p1]], v: on ? vn(5) : 0, flow: on ? 0.3 : 0, w: 0.9 });
  b.net({ paths: [[r1.p2, [44, 38.73], [44, 44], [54, 44], q.b]], v: on ? vn(0.75) : 0, flow: on ? 0.3 : 0, w: 0.9 });
  const plus: Pt[][] = [[j.p1, [16, j.p1[1]], [16, TOP], [k.c2[0], TOP], k.c2]];
  const coll: Pt[][] = [[k.c1, [k.c1[0], 34], [52, 34], [q.c[0], 34], q.c]];
  if (p.flyback === 'diode') {
    const d = b.diode('D1', 66, 24, -90, { label: '4148', body: '#c2410c', glow: fb ? { color: '#fbbf24', amount: 0.25 } : undefined });
    plus.push([[66, TOP], d.p2]);
    coll.push([[66, 34], d.p1]);
  } else if (p.flyback === 'zener') {
    const dz = b.diode('DZ1', 66, 20, 90, { label: '24V', body: '#c2410c', glow: fb ? { color: '#fbbf24', amount: 0.25 } : undefined });
    const d = b.diode('D1', 66, 29, -90, { label: '4148', body: '#c2410c', glow: fb ? { color: '#fbbf24', amount: 0.25 } : undefined });
    plus.push([[66, TOP], dz.p1]);
    b.net({ paths: [[dz.p2, d.p2]], v: on ? 1 : vn(V + 12), flow: fb, rev: true });
    coll.push([[66, 34], d.p1]);
  }
  b.net({ paths: plus, v: vn(V), flow: on ? flow : fb, rev: !on });
  b.net({ paths: coll, v: vc, flow: on ? flow : fb });
  b.net({ paths: [[j.p2, [16, j.p2[1]], [16, BOT], [q.e[0], BOT]], [q.e, [q.e[0], BOT]], [hdr[1], [27, hdr[1][1]], [27, BOT]]], v: 0, flow: on ? flow : 0 });
  b.co(24, 38.73, 3, on ? tr(lang, 'IN = 5 V : Q1 passant', 'IN = 5 V: Q1 مارّ', 'IN = 5 V: Q1 on') : tr(lang, 'IN = 0 V : Q1 bloqué', 'IN = 0 V: Q1 محجوب', 'IN = 0 V: Q1 off'), SKY, -40, -80);
  b.co(82, 28, 8, `L = ${p.coilmH >= 1000 ? `${(p.coilmH / 1000).toFixed(2)} H` : `${p.coilmH} mH`} · I₀ = ${fmtA(v.i0)}`, AMBER, 30, -80);
  b.co(54, 34, 0.2, on ? 'v_CE ≈ 0,1 V' : `v_CE max = ${fmtV(v.vPeak)}`, p.flyback === 'none' ? RED : ORANGE, 70, 80);
  if (p.flyback !== 'none') b.co(66, 24, 2, p.flyback === 'zener' ? tr(lang, 'D1 + Zener 24 V', 'D1 + زينر 24 V', 'D1 + 24 V Zener') : tr(lang, 'D1 roue libre', 'D1 عجلة حرّة', 'D1 freewheel'), PINK, -70, -70);
  if (p.flyback === 'none')
    return tr(lang, 'Sans diode : à la coupure, la bobine fait claquer Q1 (≈ 60 V)', 'بدون دايود: عند القطع تجعل الوشيعة Q1 ينهار (≈ 60 V)', 'No diode: at turn-off the coil drives Q1 into breakdown (≈ 60 V)');
  return p.flyback === 'zener'
    ? tr(lang, 'D1 + DZ1 limitent v_CE à V_s + 24,7 V : relâchement rapide', 'D1 + DZ1 يحدّان v_CE عند V_s + 24.7 V: تحرّر سريع', 'D1 + DZ1 clamp v_CE to V_s + 24.7 V: fast release')
    : tr(lang, 'D1 offre un chemin au courant de la bobine : Q1 ne voit que V_s + 0,7 V', 'D1 يوفّر مساراً لتيار الوشيعة: لا يرى Q1 إلا V_s + 0.7 V', 'D1 gives the coil current a path: Q1 only sees V_s + 0.7 V');
}

export const DiodePcbView: React.FC<Props> = ({ params, sim, lang }) => (
  <PcbFrame
    lang={lang}
    build={(b) => buildBoard(b, params, sim, lang)}
    umax={
      params.topology === 'rectifier' || params.topology === 'clipper'
        ? `${params.amplitudeV} V`
        : params.topology === 'flyback'
          ? `${Math.max(params.sourceV, sim.v.vPeak ?? 0).toFixed(0)} V`
          : `${Math.abs(params.sourceV)} V`
    }
    tag="DIODE·LAB rev A · 2026-12"
  />
);
