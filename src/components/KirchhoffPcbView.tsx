import React from 'react';
import { Lang, tr } from '../types';
import { KirchhoffSimParams, KirchhoffSimReadout } from '../utils/kirchhoffPhysics';
import { Pcb, PcbFrame, Pt, clamp, rCode } from './pcb/PcbEngine';

/** Vue « carte électronique » réaliste de la filière lois de Kirchhoff. */

interface Props {
  params: KirchhoffSimParams;
  sim: KirchhoffSimReadout;
  lang: Lang;
}

const PINK = '#f0abfc';
const AMBER = '#fcd34d';
const SKY = '#7dd3fc';
const ORANGE = '#fdba74';
const RED = '#f87171';

const mA = (i: number) => (Math.abs(i) >= 1000 ? `${(i / 1000).toFixed(2)} A` : `${i.toFixed(Math.abs(i) < 10 ? 2 : 1)} mA`);
const V = (v: number) => `${v.toFixed(2)} V`;

function buildBoard(b: Pcb, p: KirchhoffSimParams, s: KirchhoffSimReadout, lang: Lang, vref: number): string {
  const top = 14;
  const bot = 52;
  const vn = (v: number) => clamp(v / vref, 0, 1);
  const fl = (i: number) => clamp(Math.abs(i) / 40, 0, 1);
  const ft = fl(s.iTotalMA);
  const t = p.topology;
  const faultNote = () => {
    if (s.faultActive === 'open') b.co(50, bot, 0.2, tr(lang, 'défaut : branche ouverte', 'عطل: فرع مفتوح', 'fault: open branch'), RED, 40, 45);
    if (s.faultActive === 'short') b.co(50, bot, 0.2, tr(lang, 'défaut : court-circuit', 'عطل: قصر', 'fault: short circuit'), RED, 40, 45);
  };
  const J1 = (label = `E₁ = ${p.e1} V`) => b.terminal('J1', 8, 32, 90, label);
  const gnd = (j: { p2: Pt }, xEnd: number, extra: Pt[][] = [], flow = ft) => b.net({ paths: [[j.p2, [16, j.p2[1]], [16, bot], [xEnd, bot]], ...extra], v: 0, flow });

  // ------------------------------------------------ deux sources (dual, Millman, superposition)
  if (t === 'dual-sources' || t === 'two-mesh-millman' || t === 'superposition-2mesh') {
    const j = J1();
    const r1 = b.res('R1', 34, top, 0, rCode(p.r1));
    const r2 = b.res('R2', 66, top, 0, rCode(p.r2));
    const j2 = b.terminal('J2', 92, 32, 90, `E₂ = ${p.e2} V`);
    const e1On = t !== 'superposition-2mesh' || p.superpositionMode !== 'e2-only';
    const e2On = t !== 'superposition-2mesh' || p.superpositionMode !== 'e1-only';
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], r1.p1]], v: e1On ? vn(p.e1) : 0, flow: fl(s.i1MA), rev: s.i1MA < 0 });
    b.net({ paths: [[r1.p2, r2.p1]], v: vn(s.vA), flow: fl(s.iTotalMA) });
    b.net({ paths: [[r2.p2, [84, top], [84, j2.p1[1]], j2.p1]], v: e2On ? vn(Math.abs(s.vB || p.e2)) : 0, flow: fl(s.i2MA), rev: t === 'dual-sources' ? false : s.i2MA > 0 });
    const ex: Pt[][] = [[[84, bot], [84, j2.p2[1]], j2.p2]];
    if (t !== 'dual-sources') {
      const r3 = b.res('R3', 50, 33, 90, rCode(p.r3));
      b.net({ paths: [[[50, top], r3.p1]], v: vn(s.vA), flow: fl(s.i3MA) });
      ex.push([r3.p2, [50, bot]]);
      b.co(50, 33, 0.7, `R₃ · I₃ = ${mA(s.i3MA)}`, PINK, 30, 80);
    }
    gnd(j, 84, ex);
    b.co(50, top, 0.2, `V_A = ${V(s.vA)}`, AMBER, -10, -55);
    b.co(34, top, 0.7, `I₁ = ${mA(s.i1MA)}`, ORANGE, -60, -40);
    b.co(66, top, 0.7, `I₂ = ${mA(s.i2MA)}`, SKY, 50, -40);
    if (t === 'superposition-2mesh') b.co(16, bot, 0.2, `${tr(lang, 'mode', 'الوضع', 'mode')} : ${p.superpositionMode ?? 'both'}`, PINK, -10, 45);
    faultNote();
    return t === 'dual-sources'
      ? tr(lang, 'Deux sources dans la même maille : E₁ → R₁ → R₂ → E₂', 'منبعان في نفس العروة: E₁ ← R₁ ← R₂ ← E₂', 'Two sources in one loop: E₁ → R₁ → R₂ → E₂')
      : tr(lang, 'Deux mailles : E₁-R₁ et E₂-R₂ alimentent le nœud A, R₃ vers la masse', 'عروتان: E₁-R₁ وE₂-R₂ تغذّيان العقدة A، وR₃ نحو الأرضي', 'Two meshes: E₁-R₁ and E₂-R₂ feed node A, R₃ to ground');
  }

  // ------------------------------------------------ pont de Wheatstone
  if (t === 'wheatstone-bridge') {
    const j = J1();
    const r1 = b.res('R1', 38, 24, 90, rCode(p.r1));
    const r2 = b.res('R2', 38, 42, 90, rCode(p.r2));
    const r3 = b.res('R3', 74, 24, 90, rCode(p.r3));
    const rx = b.res('R_X', 74, 42, 90, rCode(p.rLoad));
    const g = b.led('D1', 56, 33, 0, clamp(Math.abs(s.iBridgeMA) / 5, 0, 1), s.balancedBridge ? '#4ade80' : '#f87171');
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], [74, top], r3.p1], [[38, top], r1.p1]], v: vn(p.e1), flow: ft });
    b.net({ paths: [[r1.p2, r2.p1], [[38, 33], g.p1]], v: vn(s.vA), flow: fl(s.i1MA) });
    b.net({ paths: [[r3.p2, rx.p1], [[74, 33], g.p2]], v: vn(s.vB), flow: fl(s.i2MA) });
    gnd(j, 74, [[r2.p2, [38, bot]], [rx.p2, [74, bot]]]);
    b.co(38, 33, 0.2, `V_A = ${V(s.vA)}`, AMBER, -110, -40);
    b.co(74, 33, 0.2, `V_B = ${V(s.vB)}`, SKY, 70, -40);
    b.co(56, 33, 1.2, `I_G = ${mA(s.iBridgeMA)}${s.balancedBridge ? ' ✓' : ''}`, s.balancedBridge ? '#4ade80' : RED, 10, 95);
    faultNote();
    return tr(lang, 'Pont de Wheatstone : la LED D1 entre A et B s’éteint à l’équilibre', 'جسر ويتستون: الـLED D1 بين A وB تنطفئ عند التوازن', 'Wheatstone bridge: LED D1 between A and B goes dark at balance');
  }

  // ------------------------------------------------ parallèle
  if (t === 'parallel-2' || t === 'parallel-3' || t === 'led-parallel-trap') {
    const j = J1();
    if (t === 'led-parallel-trap') {
      const sep = p.separateLedResistors;
      const r1 = b.res('R1', sep ? 46 : 32, sep ? 22 : top, sep ? 90 : 0, rCode(p.r1));
      const d1 = b.led('D1', 46, 38, 90, s.led1Lit ? clamp(s.i1MA / 15, 0.3, 1) : 0, '#ef4444');
      const d2 = b.led('D2', 70, 38, 90, s.led2Lit ? clamp(s.i2MA / 15, 0.3, 1) : 0, '#3b82f6');
      if (sep) {
        const r2 = b.res('R2', 70, 22, 90, rCode(p.r2));
        b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], [70, top], r2.p1], [[46, top], r1.p1]], v: vn(p.e1), flow: ft });
        b.net({ paths: [[r1.p2, d1.p1]], v: vn(p.vfLed1), flow: fl(s.i1MA) });
        b.net({ paths: [[r2.p2, d2.p1]], v: vn(p.vfLed2), flow: fl(s.i2MA) });
      } else {
        b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], r1.p1]], v: vn(p.e1), flow: ft });
        b.net({ paths: [[r1.p2, [70, top], d2.p1], [[46, top], d1.p1]], v: vn(s.vA), flow: ft });
      }
      gnd(j, 70, [[d1.p2, [46, bot]], [d2.p2, [70, bot]]]);
      b.co(46, 38, 1.2, `I_D1 = ${mA(s.i1MA)}`, ORANGE, -100, 70);
      b.co(70, 38, 1.2, `I_D2 = ${mA(s.i2MA)}`, SKY, 70, 60);
      b.co(16, top, 0.2, `I = ${mA(s.iTotalMA)}`, AMBER, -10, -50);
      return sep
        ? tr(lang, 'Chaque LED a sa propre résistance : les deux s’allument', 'لكل LED مقاومتها: تضيء الاثنتان', 'Each LED has its own resistor: both light up')
        : tr(lang, 'Piège : une seule R₁ pour deux LED en parallèle, la plus faible V_F prend tout', 'فخّ: R₁ واحدة لـ LED متوازيين، ذات V_F الأصغر تأخذ كل التيار', 'Trap: one R₁ for two parallel LEDs, the lowest V_F hogs the current');
    }
    const n = t === 'parallel-3' ? 3 : 2;
    const xs = n === 3 ? [40, 60, 80] : [50, 74];
    const rs = [p.r1, p.r2, p.r3];
    const is = [s.i1MA, s.i2MA, s.i3MA];
    const res = xs.map((x, i) => b.res(`R${i + 1}`, x, 33, 90, rCode(rs[i])));
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], [xs[n - 1], top]], ...xs.map((x, i) => [[x, top], res[i].p1] as Pt[])], v: vn(s.vA || p.e1), flow: ft });
    xs.forEach((x, i) => b.net({ paths: [[res[i].p2, [x, bot]]], v: 0, flow: fl(is[i]) }));
    gnd(j, xs[n - 1]);
    xs.forEach((x, i) => b.co(x, 33, 0.7, `I${'₁₂₃'[i]} = ${mA(is[i])}`, [ORANGE, SKY, PINK][i], 40 + i * 10, -110 + i * 40));
    b.co(16, top, 0.2, `I = ${mA(s.iTotalMA)}`, AMBER, -10, -50);
    faultNote();
    return tr(lang, 'Branches en parallèle : même tension, les courants s’additionnent au nœud', 'فروع على التوازي: نفس الجهد، والتيارات تُجمع عند العقدة', 'Parallel branches: same voltage, currents add at the node');
  }

  // ------------------------------------------------ série / mixte / diviseur / résistance interne / RC
  if (t === 'internal-resistance') {
    const j = J1(`E = ${p.e1} V`);
    const ri = b.res('R_i', 26, top, 0, rCode(Math.max(0.1, p.rInternal)));
    b.outline(16, 24, 28, 30, 0);
    b.text(4, 41, tr(lang, 'pile réelle', 'بطارية حقيقية', 'real cell'), 1.9, 'start', '#e2e8f0');
    const jp = b.jumper('JP1', 48, top, p.loadConnected);
    const rl = b.res('R_L', 72, 33, 90, rCode(p.rLoad));
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], ri.p1]], v: vn(p.e1), flow: ft });
    b.net({ paths: [[ri.p2, jp.p1]], v: vn(s.vA), flow: ft });
    b.net({ paths: [[jp.p2, [72, top], rl.p1]], v: p.loadConnected ? vn(s.vA) : 0, flow: ft });
    gnd(j, 72, [[rl.p2, [72, bot]]]);
    b.co(26, top, 0.7, `U_ri = ${V(s.uInternal)}`, ORANGE, -40, -50);
    b.co(72, 33, 0.7, `U_L = ${V(s.uLoad)} · I = ${mA(s.iTotalMA)}`, PINK, 40, 80);
    b.co(48, top, 6, `η = ${s.efficiencyPct.toFixed(0)} %`, AMBER, 60, -60);
    faultNote();
    return tr(lang, 'Résistance interne : une partie de E chute dans R_i dès qu’un courant circule', 'المقاومة الداخلية: جزء من E يهبط في R_i بمجرد مرور التيار', 'Internal resistance: part of E drops across R_i as soon as current flows');
  }

  if (t === 'rc-transient') {
    const charge = p.rcPhase !== 'discharge';
    const j = J1();
    const jp = b.jumper('SW1', 26, top, charge);
    const r = b.res('R1', 48, top, 0, rCode(p.r1));
    const c = b.cap('C1', 72, 33, 90, (p.capacitanceUF ?? 100) * 1e-6, 25, { charge: vn(s.vA) });
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], jp.p1]], v: vn(p.e1), flow: charge ? ft : 0 });
    b.net({ paths: [[jp.p2, r.p1]], v: charge ? vn(p.e1) : 0, flow: ft });
    b.net({ paths: [[r.p2, [72, top], c.p1]], v: vn(s.vA), flow: ft, rev: !charge });
    if (!charge) {
      const sw2 = b.jumper('SW2', 40, 34, true);
      b.net({ paths: [[[40, top], [40, 30], [38.73, 30], sw2.p1]], v: 0.02, flow: ft, rev: true, w: 1 });
      gnd(j, 72, [[c.p2, [72, bot]], [sw2.p2, [41.27, bot]]]);
    } else gnd(j, 72, [[c.p2, [72, bot]]]);
    b.co(72, 33, 10, `u_C = ${V(s.u2)}`, PINK, 50, -80);
    b.co(48, top, 0.7, `u_R = ${V(s.u1)} · i = ${mA(s.iTotalMA)}`, ORANGE, -80, -50);
    b.co(16, bot, 0.2, `t/τ = ${(p.timeRatioTau ?? 0).toFixed(1)}`, AMBER, -10, 45);
    return charge
      ? tr(lang, 'Charge RC : u_C monte, i décroît (loi des mailles à chaque instant)', 'شحن RC: يرتفع u_C ويتناقص i', 'RC charge: u_C rises, i decays (KVL at every instant)')
      : tr(lang, 'Décharge RC : C1 restitue son énergie', 'تفريغ RC: يعيد C1 طاقته', 'RC discharge: C1 gives back its energy');
  }

  if (t === 'loaded-divider' || t === 'thevenin-equiv' || t === 'norton-equiv' || t === 'mixed-series-parallel') {
    const j = J1();
    const r1 = b.res('R1', 36, top, 0, rCode(p.r1));
    const r2 = b.res('R2', 52, 33, 90, rCode(p.r2));
    const mixed = t === 'mixed-series-parallel';
    const load = mixed || p.loadConnected;
    const rl = b.res(mixed ? 'R3' : 'R_L', 76, 33, 90, rCode(mixed ? p.r3 : p.rLoad));
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], r1.p1]], v: vn(p.e1), flow: ft });
    if (mixed) {
      b.net({ paths: [[r1.p2, [76, top], rl.p1], [[52, top], r2.p1]], v: vn(s.vA), flow: ft });
    } else {
      const jp = b.jumper('JP1', 66, top, load);
      b.net({ paths: [[r1.p2, jp.p1], [[52, top], r2.p1]], v: vn(s.vA), flow: ft });
      b.net({ paths: [[jp.p2, [76, top], rl.p1]], v: load ? vn(s.vA) : 0, flow: fl(s.iLoadMA) });
    }
    gnd(j, 76, [[r2.p2, [52, bot]], [rl.p2, [76, bot]]]);
    b.co(52, top, 0.2, `V_A = ${V(s.vA)}`, AMBER, -20, -55);
    b.co(52, 33, 0.7, `I₂ = ${mA(s.i2MA)}`, SKY, -120, 70);
    b.co(76, 33, 0.7, mixed ? `I₃ = ${mA(s.i3MA)}` : `I_L = ${mA(s.iLoadMA)}`, PINK, 50, 70);
    b.co(36, top, 0.7, `I₁ = ${mA(s.i1MA)}`, ORANGE, -60, -40);
    if (t === 'thevenin-equiv') b.co(76, top, 0.2, `E_th = ${V(s.eTh)} · R_th = ${s.rTh.toFixed(0)} Ω`, '#a5f3fc', -40, -80);
    if (t === 'norton-equiv') b.co(76, top, 0.2, `I_N = ${mA(s.iNortonMA)} · R_N = ${s.rTh.toFixed(0)} Ω`, '#a5f3fc', -40, -80);
    faultNote();
    return mixed
      ? tr(lang, 'Montage mixte : R₁ en série avec R₂ ∥ R₃', 'تركيب مختلط: R₁ على التسلسل مع R₂ ∥ R₃', 'Mixed circuit: R₁ in series with R₂ ∥ R₃')
      : tr(lang, 'Pont diviseur R₁/R₂ ; JP1 branche la charge R_L', 'مقسّم الجهد R₁/R₂؛ JP1 يوصل الحمل R_L', 'R₁/R₂ divider; JP1 connects the load R_L');
  }

  // série (2 ou 3 R, LED en série)
  const j = J1();
  const led = t === 'led-series-kvl';
  const n = t === 'series-3r' ? 3 : 2;
  const r1 = b.res('R1', 30, top, 0, rCode(p.r1));
  let last: Pt;
  if (led) {
    const d1 = b.led('D1', 56, top, 0, s.led1Lit ? clamp(s.iTotalMA / 15, 0.3, 1) : 0, '#ef4444');
    const d2 = b.led('D2', 80, 33, 90, s.led2Lit ? clamp(s.iTotalMA / 15, 0.3, 1) : 0, '#3b82f6');
    b.net({ paths: [[r1.p2, d1.p1]], v: vn(p.e1 - s.u1), flow: ft });
    b.net({ paths: [[d1.p2, [80, top], d2.p1]], v: vn(p.vfLed2), flow: ft });
    last = d2.p2;
    b.co(56, top, 1.2, `V_F1 = ${p.vfLed1} V`, ORANGE, -20, -55);
    b.co(80, 33, 1.2, `V_F2 = ${p.vfLed2} V`, SKY, 40, 70);
  } else {
    const r2 = b.res('R2', n === 3 ? 56 : 66, top, 0, rCode(p.r2));
    b.net({ paths: [[r1.p2, r2.p1]], v: vn(p.e1 - s.u1), flow: ft });
    b.co(30, top, 0.7, `U₁ = ${V(s.u1)}`, ORANGE, -40, -55);
    b.co(n === 3 ? 56 : 66, top, 0.7, `U₂ = ${V(s.u2)}`, SKY, 0, -60);
    if (n === 3) {
      const r3 = b.res('R3', 80, 33, 90, rCode(p.r3));
      b.net({ paths: [[r2.p2, [80, top], r3.p1]], v: vn(p.e1 - s.u1 - s.u2), flow: ft });
      last = r3.p2;
      b.co(80, 33, 0.7, `U₃ = ${V(s.u3)}`, PINK, 40, 70);
    } else {
      b.net({ paths: [[r2.p2, [80, top], [80, 40]]], v: 0, flow: ft });
      last = [80, 40];
    }
  }
  b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], r1.p1]], v: vn(p.e1), flow: ft });
  gnd(j, 80, [[last, [80, bot]]]);
  b.co(16, bot, 0.2, `I = ${mA(s.iTotalMA)} · Σ U = E`, AMBER, -10, 45);
  faultNote();
  return led
    ? tr(lang, 'LED en série : E = U_R + V_F1 + V_F2 (loi des mailles)', 'LED على التسلسل: E = U_R + V_F1 + V_F2', 'Series LEDs: E = U_R + V_F1 + V_F2 (KVL)')
    : tr(lang, `${n} résistances en série : un seul courant, les tensions s’additionnent`, `${n} مقاومات على التسلسل: تيار واحد والجهود تُجمع`, `${n} series resistors: one current, voltages add up`);
}

export const KirchhoffPcbView: React.FC<Props> = ({ params, sim, lang }) => {
  const vref = Math.max(1, params.e1, params.topology.includes('mesh') || params.topology.includes('dual') || params.topology.includes('superposition') ? params.e2 : 0);
  return <PcbFrame lang={lang} build={(b) => buildBoard(b, params, sim, lang, vref)} umax={`${vref} V`} tag="KIRCHHOFF·LAB rev A · 2026-12" />;
};
