import React from 'react';
import { Lang, tr } from '../types';
import { CapSimParams, CapSimReadout, combineCaps } from '../utils/capacitorPhysics';
import { Box3D, Pcb, PcbFrame, Pt, clamp, proj, rCode } from './pcb/PcbEngine';

/** Vue « carte électronique » réaliste de la filière condensateurs. */

interface Props {
  params: CapSimParams;
  sim: CapSimReadout;
  lang: Lang;
}

function buildBoard(b: Pcb, p: CapSimParams, sim: CapSimReadout, lang: Lang): string {
  const q = clamp(Math.abs(sim.charge), 0, 1);
  const flow = clamp(sim.flow, 0, 1);
  const L = sim.labels;
  const pink = '#f0abfc';
  const amber = '#fcd34d';
  const sky = '#7dd3fc';
  const J1 = () => {
    const lbl = L.src ?? L.U ?? '';
    const mix = /\+.*~/.test(lbl);
    const ac = !mix && (/~/.test(lbl) || (/Hz/.test(lbl) && !/^0\//.test(lbl)));
    return b.terminal('J1', 8, 32, 90, lbl, ac ? ['~', '~'] : ['+', '−'], mix ? 'mix' : ac ? 'ac' : 'dc');
  };

  // ---------- armatures (chapitres 1-2)
  if (p.topology === 'principle' || p.topology === 'capacitance') {
    const connected = p.topology === 'capacitance' || p.connected;
    const j = J1();
    const jp = b.jumper('JP1', 26, 18, connected);
    const gv = clamp(2 + 1.6 * Math.log10(Math.max(1e-3, p.gapUm)), 1.6, 9);
    const lp = clamp(10 + 3 * Math.sqrt(p.areaCm2), 14, 44);
    const xa = 60 - gv / 2 - 0.6;
    const xb = 60 + gv / 2 + 0.6;
    b.padRect(xa, 32, 2.4, lp + 1);
    b.padRect(xb, 32, 2.4, lp + 1);
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, 18], jp.p1]], v: 1, flow: connected ? flow : 0 });
    b.net({ paths: [[jp.p2, [36, 18], [36, 32], [xa, 32]]], v: connected ? 1 : q, flow: connected ? flow : 0 });
    b.net({ paths: [[[xb, 32], [86, 32], [86, 52], [16, 52], [16, j.p2[1]], j.p2]], v: 0, flow: connected ? flow : 0 });
    const plateTop = '#f1f5f9';
    b.addPart(xa, 32, <Box3D gid={b.gid} b={{ x: xa, y: 32, w: 1.2, l: lp, h: 14, side: '#94a3b8', top: plateTop, glow: { color: '#ef4444', amount: 0.15 + 0.5 * q } }} />);
    b.addPart(xb, 32, <Box3D gid={b.gid} b={{ x: xb, y: 32, w: 1.2, l: lp, h: 14, side: '#94a3b8', top: plateTop, glow: { color: '#3b82f6', amount: 0.15 + 0.5 * q } }} />);
    if (p.epsR > 1.01) {
      b.addPart(60, 32.2, <Box3D gid={b.gid} b={{ x: 60, y: 32, w: Math.max(0.6, gv - 0.2), l: lp * 0.94, h: 12.5, side: '#0ea5e9', top: '#7dd3fc', opacity: 0.55 }} />);
    }
    const n = Math.round(2 + 6 * q);
    for (let i = 0; i < n; i++) {
      const yy = 32 - lp / 2 + ((i + 0.5) * lp) / n;
      const [ax, ay] = proj(xa, yy, 14);
      const [bx, by] = proj(xb, yy, 14);
      b.glows.push(
        <text key={b.key()} x={ax - 4} y={ay - 3} fontSize={11} fontWeight={800} fill="#fca5a5" textAnchor="middle">
          +
        </text>,
        <text key={b.key()} x={bx + 4} y={by - 3} fontSize={11} fontWeight={800} fill="#93c5fd" textAnchor="middle">
          −
        </text>
      );
    }
    b.text(60, 32 + lp / 2 + 4, `A · d · εr`, 2, 'middle');
    if (p.topology === 'principle') {
      b.co(xa, 32 - lp / 2, 14, `C = ${L.C}`, pink, 120, -40);
      b.co(xa, 32, 14, `Q = ${L.Q}`, '#fca5a5', 150, -10);
      b.co(xb, 32 + lp / 4, 14, `U = ${L.U}`, amber, 140, 30);
      b.co(60, 32 + lp / 2, 6, `E = ${L.E}`, sky, 120, 60);
      if (!connected) b.co(26, 18, 6, tr(lang, 'JP1 ouvert : charge isolée', 'JP1 مفتوح: شحنة معزولة', 'JP1 open: isolated charge'), amber, -30, -60);
    } else {
      b.co(xa, 32 - lp / 2, 14, `C = ${L.C}`, pink, 120, -40);
      b.co(xa, 32, 14, `A = ${L.A}`, sky, 150, -8);
      b.co(xb, 32 + lp / 4, 14, `d = ${L.d}`, amber, 140, 28);
      b.co(60, 32 + lp / 2, 6, `${L.er} · ${L.N}`, '#a5f3fc', 120, 60);
    }
    return tr(lang, 'Banc de démonstration : deux armatures sur la carte, cavalier JP1 vers la source', 'منصّة عرض: لبوسان على البطاقة والجسر JP1 نحو المنبع', 'Demo board: two plates on the PCB, jumper JP1 to the source');
  }

  // ---------- associations (chapitre 5)
  if (p.topology === 'combination') {
    const r = combineCaps(p.c1UF * 1e-6, p.c2UF * 1e-6, p.c3UF * 1e-6, p.combo, p.supplyV);
    const al = r.us.map((u) => u > p.ratedV + 1e-9);
    const j = J1();
    const cs = [p.c1UF, p.c2UF, p.c3UF].map((c) => c * 1e-6);
    const lab = ['C1', 'C2', 'C3'];
    const U = Math.max(1e-9, p.supplyV);
    if (p.combo === 'series') {
      const c1 = b.cap('C1', 30, 14, 0, cs[0], p.ratedV, { charge: q, alarm: al[0] });
      const c2 = b.cap('C2', 52, 14, 0, cs[1], p.ratedV, { charge: q, alarm: al[1] });
      const c3 = b.cap('C3', 74, 14, 0, cs[2], p.ratedV, { charge: q, alarm: al[2] });
      b.net({ paths: [[j.p1, [16, j.p1[1]], [16, 14], c1.p1]], v: 1, flow });
      b.net({ paths: [[c1.p2, c2.p1]], v: (U - r.us[0]) / U, flow });
      b.net({ paths: [[c2.p2, c3.p1]], v: r.us[2] / U, flow });
      b.net({ paths: [[c3.p2, [88, 14], [88, 52], [16, 52], [16, j.p2[1]], j.p2]], v: 0, flow });
      [30, 52, 74].forEach((x, i) => b.co(x, 14, 10, `${lab[i]} · ${L[`C${i + 1}`]} · ${L[`U${i + 1}`]}${al[i] ? ' ⚠' : ''}`, al[i] ? '#f87171' : pink, i === 0 ? -40 : 40 + i * 10, -70 - i * 34));
    } else {
      const xs = p.combo === 'parallel' ? [40, 60, 80] : [34, 60, 80];
      const top = 14;
      const caps = xs.map((x, i) =>
        p.combo === 'mixed' && i === 0 ? b.cap('C1', x, top, 0, cs[0], p.ratedV, { charge: q, alarm: al[0] }) : b.cap(lab[i], x, 34, 90, cs[i], p.ratedV, { charge: q, alarm: al[i] })
      );
      if (p.combo === 'parallel') {
        b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], [80, top]], ...xs.map((x, i) => [[x, top], caps[i].p1] as Pt[])], v: 1, flow });
        b.net({ paths: [[[80, 52], [16, 52], [16, j.p2[1]], j.p2], ...xs.map((x, i) => [caps[i].p2, [x, 52]] as Pt[])], v: 0, flow });
      } else {
        b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], caps[0].p1]], v: 1, flow });
        b.net({ paths: [[caps[0].p2, [80, top]], [[60, top], caps[1].p1], [[80, top], caps[2].p1]], v: r.us[1] / U, flow });
        b.net({ paths: [[[80, 52], [16, 52], [16, j.p2[1]], j.p2], [caps[1].p2, [60, 52]], [caps[2].p2, [80, 52]]], v: 0, flow });
      }
      xs.forEach((x, i) => b.co(x, i === 0 && p.combo === 'mixed' ? top : 34, 10, `${lab[i]} · ${L[`C${i + 1}`]} · ${L[`U${i + 1}`]}${al[i] ? ' ⚠' : ''}`, al[i] ? '#f87171' : pink, 60 + i * 20, -120 + i * 40));
    }
    b.co(16, 52, 0, `C_eq = ${L.Ceq}`, sky, -20, 60);
    return tr(lang, `Banc d’associations · tension nominale ${p.ratedV} V par condensateur`, `منصّة التركيب · الجهد الاسمي ${p.ratedV} V لكل مكثّف`, `Combination board · ${p.ratedV} V rating per capacitor`);
  }

  // ---------- condensateur réel (chapitre 9)
  if (p.topology === 'real') {
    const j = b.terminal('J1', 8, 32, 90, `${p.rippleA} A~`, ['~', '~']);
    const cF = p.capUF * 1e-6;
    const P = p.rippleA * p.rippleA * p.esrOhm;
    const c = b.cap('C1', 50, 32, 90, cF, 25, { heat: clamp(P / 2, 0, 1) });
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, 14], [50, 14], c.p1]], v: 0.7, ac: true, flow });
    b.net({ paths: [[c.p2, [50, 52], [16, 52], [16, j.p2[1]], j.p2]], v: 0, ac: true, flow });
    if (cF < 1e-6) {
      const u = b.qfn('U1', 76, 32, 'MCU');
      b.net({ paths: [[[50, 14], [66, 14], [66, u.vdd[1]], u.vdd]], v: 0.7, ac: true, flow: flow * 0.6 });
      b.net({ paths: [[[50, 52], [66, 52], [66, u.gnd[1]], u.gnd]], v: 0, ac: true, flow: flow * 0.6 });
    }
    b.co(50, 32, c.h, `C = ${L.C}`, pink, 130, -95);
    b.co(50, 14, 0.2, `ESR = ${L.ESR}`, '#fdba74', 40, -70);
    b.co(50, 52, 0.2, `ESL = ${L.ESL}`, '#c4b5fd', 120, 40);
    b.co(16, 52, 0.2, `R_f = ${L.Rf}`, '#94a3b8', -10, 50);
    b.co(50, 32, c.h, `f₀ = ${L.f0} · P = ${(P >= 1 ? P.toFixed(2) + ' W' : (P * 1000).toPrecision(3) + ' mW')}`, P > 1 ? '#f87171' : amber, -230, -40);
    return tr(lang, 'Condensateur sous courant d’ondulation : l’ESR le fait chauffer (lueur orange)', 'مكثّف تحت تيار تموّج: تسخّنه ESR (توهّج برتقالي)', 'Capacitor under ripple current: ESR heats it (orange glow)');
  }

  // ---------- alimentation lissée (chapitre 10)
  if (p.topology === 'application' && p.app === 'smoothing') {
    const j = b.terminal('J1', 8, 32, 90, `${p.transformerV} V~`, ['~', '~']);
    const d1 = b.diode('D1', 30, 14, 0);
    const d3 = b.diode('D3', 30, 22, 180);
    const d2 = b.diode('D2', 30, 40, 0);
    const d4 = b.diode('D4', 30, 48, 180);
    const c = b.cap('C1', 62, 32, 90, p.capUF * 1e-6, p.transformerV * 1.5, { charge: 0.9 });
    const jo = b.terminal('J2', 92, 32, 90, `${p.loadA} A`);
    const led = b.led('D5', 78, 24, 90, 0.85, '#4ade80');
    const rl = b.res('R1', 78, 42, 90, '222');
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, 18], [24, 18]], [d1.p1, [24, 14], [24, 22], d3.p2]], v: 0.55, ac: true, flow });
    b.net({ paths: [[j.p2, [16, j.p2[1]], [16, 44], [24, 44]], [d2.p1, [24, 40], [24, 48], d4.p2]], v: 0.55, ac: true, flow });
    b.vias.push([34, 40], [41, 40]);
    b.net({
      paths: [[d1.p2, [41, 14], [62, 14], c.p1], [[62, 14], [92, 14], [92, jo.p1[1] - 2], jo.p1], [d2.p2, [34, 40]], [[41, 40], [41, 14]], [[78, 14], led.p1]],
      bottom: [[[34, 40], [41, 40]]],
      v: 1,
      flow,
    });
    b.net({ paths: [[led.p2, rl.p1]], v: 0.25 });
    b.net({ paths: [[d3.p1, [36, 22], [36, 48], d4.p1], [c.p2, [62, 52], [36, 52], [36, 48]], [jo.p2, [92, jo.p2[1] + 2], [92, 52], [62, 52]], [rl.p2, [78, 52]]], v: 0, flow });
    b.co(30, 14, 2, tr(lang, 'Pont D1–D4', 'الجسر D1–D4', 'Bridge D1–D4'), '#86efac', -10, -70);
    b.co(62, 32, c.h, `C1 = ${L.C}`, pink, 120, -80);
    b.co(92, 14, 0, `⟨u⟩ = ${L.U}`, '#fca5a5', 30, -40);
    b.co(92, 52, 0, `I = ${L.I}`, amber, 20, 40);
    return tr(lang, 'Alimentation : pont de diodes SMA, condensateur réservoir, voyant D5', 'تغذية: جسر دايودات SMA ومكثّف خزّان ومؤشّر D5', 'Power supply: SMA diode bridge, reservoir capacitor, D5 indicator');
  }

  // ---------- liaison (chapitre 6, signal mixte)
  if (p.topology === 'dc-ac' && p.sourceMode === 'mixed') {
    const j = J1();
    const c = b.cap('C1', 38, 14, 0, p.capUF * 1e-6, 50);
    const r = b.res('R1', 60, 33, 90, rCode(p.resOhm));
    const jo = b.terminal('J2', 92, 32, 90, tr(lang, 'sortie', 'خرج', 'out'));
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, 14], c.p1]], v: 1, ac: true, flow });
    b.net({ paths: [[c.p2, [60, 14], r.p1], [[60, 14], [86, 14], [86, jo.p1[1]], jo.p1]], v: 0.22, ac: true, flow });
    b.net({ paths: [[r.p2, [60, 52], [16, 52], [16, j.p2[1]], j.p2], [jo.p2, [86, jo.p2[1]], [86, 52], [60, 52]]], v: 0, ac: true, flow });
    b.co(8, 32, 9, `${L.src}`, '#fca5a5', -20, -90);
    b.co(38, 14, 6, `C1 = ${L.C}`, pink, 30, -80);
    b.co(60, 33, 1, `R1 = ${L.R}`, amber, 110, -40);
    b.co(92, 32, 9, tr(lang, 'sortie : 0 V continu', 'الخرج: 0 V مستمر', 'output: 0 V DC'), sky, 10, -90);
    return tr(lang, 'Liaison entre étages : le continu est bloqué par C1', 'ربط بين طابقين: يحجب C1 المستمر', 'Interstage coupling: C1 blocks DC');
  }

  // ---------- boucles source → (R) → C (chapitres 3, 4, 6, 7, 8, 10)
  const isTimer = p.topology === 'application' && p.app === 'timer';
  const isLow = p.topology === 'application' && p.app === 'lowpass';
  const hasR = p.topology === 'energy' || p.topology === 'dc-ac' || p.topology === 'rc' || isTimer || isLow;
  const lamp = p.topology === 'dc-ac';
  const out = p.topology === 'rc' ? 'u_C' : isLow ? 'u_s' : '';
  const ac = sim.ac || isLow;
  const discharge = p.topology === 'rc' && p.rcMode === 'discharge';
  const srcV = discharge ? 0 : 1;
  const cF = p.capUF * 1e-6;
  const u = p.supplyV;
  let vMid = q;
  if (isLow) {
    const fc = 1 / (2 * Math.PI * p.resOhm * cF);
    vMid = 1 / Math.sqrt(1 + (p.freqHz / fc) ** 2);
  }
  if (!hasR) vMid = 1;
  const j = J1();
  const c = b.cap('C1', 74, 32, 90, cF, u, { charge: q, x2: p.topology === 'reactance' && u > 100 });
  const rail = 14;
  const gnd = 52;
  if (hasR) {
    const r = b.res('R1', 34, rail, 0, rCode(p.resOhm));
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, rail], r.p1]], v: srcV, ac, flow, rev: discharge });
    if (lamp) {
      const d = b.led('D1', 52, rail, 0, flow, '#fde047');
      b.net({ paths: [[r.p2, d.p1]], v: Math.max(vMid, 0.55 * srcV), ac, flow, rev: discharge });
      b.net({ paths: [[d.p2, [74, rail], c.p1]], v: vMid, ac, flow, rev: discharge });
    } else {
      b.net({ paths: [[r.p2, [74, rail], c.p1]], v: vMid, ac, flow, rev: discharge });
    }
    b.co(34, rail, 0.7, `R1 = ${L.R}`, amber, -10, -70);
  } else {
    b.net({ paths: [[j.p1, [16, j.p1[1]], [16, rail], [74, rail], c.p1]], v: 1, ac, flow });
  }
  b.net({ paths: [[c.p2, [74, gnd], [16, gnd], [16, j.p2[1]], j.p2]], v: 0, ac, flow, rev: discharge });
  if (out) {
    const jo = b.terminal('J2', 93, 32, 90, out);
    b.net({ paths: [[[74, rail], [87, rail], [87, jo.p1[1]], jo.p1]], v: vMid, ac });
    b.net({ paths: [[[74, gnd], [87, gnd], [87, jo.p2[1]], jo.p2]], v: 0, ac });
    b.co(93, 32 + 3, 9, `J2 : ${out}`, sky, 30, 75);
  }
  if (isTimer) {
    const ic = b.soic8('U1', 59, 40, 'NE555');
    const sw = b.button('SW1', 46, 32);
    const r2 = b.res('R2', 44, 47, 0, '471');
    const d2 = b.led('D2', 30, 47, 180, 0.9, '#f87171');
    b.net({ paths: [[[16, 22], [56, 22], [ic[8][0], 24], ic[8]]], v: 1 });
    b.net({ paths: [[[ic[6][0], rail], ic[6]], [ic[7], [ic[7][0], 35.6], [ic[6][0], 35.6]]], v: vMid, flow: 0 });
    b.net({ paths: [[ic[2], [ic[2][0], 44.2], [52, 44.2], [52, 32], sw.p2]], v: 0.9 });
    b.net({ paths: [[sw.p1, [40, 32], [40, 40], [22, 40], [22, gnd]], [ic[1], [ic[1][0], gnd]], [d2.p2, [24, 47], [24, gnd]]], v: 0 });
    b.net({ paths: [[ic[3], [ic[3][0], 49.5], [50, 49.5], [50, 47], r2.p2]], v: 1, flow: 0.4 });
    b.net({ paths: [[r2.p1, d2.p1]], v: 0.3, flow: 0.4 });
    b.co(59, 40, 1.5, `T = 1,1·RC = ${L.T}`, '#fca5a5', 90, 40);
  }
  b.co(8, 32, 9, discharge ? tr(lang, 'J1 : 0 V (décharge)', 'J1: 0 V (تفريغ)', 'J1: 0 V (discharge)') : `J1 : ${L.src ?? L.U}`, '#fca5a5', -20, -90);
  b.co(74, 32, c.h, `C1 = ${L.C}`, pink, 110, -70);
  const extra = L.I ? `I = ${L.I}` : L.tau ? `τ = ${L.tau}` : L.W ? `W = ${L.W}` : L.fc ? `f_c = ${L.fc}` : '';
  if (extra) b.co(74, gnd, 0, extra, amber, 40, 45);
  if (L.X) b.co(74, rail, 0, `X_C = ${L.X}`, sky, 60, -40);
  switch (p.topology) {
    case 'didt':
      return tr(lang, 'Générateur J1 branché directement sur C1', 'المولّد J1 موصول مباشرة بـ C1', 'Generator J1 wired straight to C1');
    case 'energy':
      return tr(lang, 'Charge de C1 à travers R1', 'شحن C1 عبر R1', 'Charging C1 through R1');
    case 'dc-ac':
      return tr(lang, 'Voyant D1 en série avec C1 : il ne brille que si le courant circule', 'المؤشّر D1 على التوالي مع C1: لا يضيء إلا بمرور التيار', 'Indicator D1 in series with C1: it only glows while current flows');
    case 'reactance':
      return tr(lang, 'Condensateur seul sur la source alternative', 'مكثّف وحده على المنبع المتناوب', 'Capacitor alone on the AC source');
    case 'rc':
      return tr(lang, 'Carte RC : u_C disponible sur J2', 'بطاقة RC: الجهد u_C متاح على J2', 'RC board: u_C available on J2');
    default:
      return isTimer ? tr(lang, 'Minuterie NE555 : SW1 déclenche, D2 reste allumée pendant T', 'مؤقّت NE555: SW1 يطلق و D2 يبقى مضاءً خلال T', 'NE555 timer: SW1 triggers, D2 stays lit for T') : tr(lang, 'Filtre passe-bas R1-C1, sortie sur J2', 'مرشّح ممرّر منخفض R1-C1 والخرج على J2', 'R1-C1 low-pass filter, output on J2');
  }
}


export const CapacitorPcbView: React.FC<Props> = ({ params, sim, lang }) => (
  <PcbFrame lang={lang} build={(b) => buildBoard(b, params, sim, lang)} umax={sim.labels.src ?? sim.labels.U ?? `${+(params.supplyV || 12).toFixed(2)} V`} tag="CAP·LAB rev A · 2026-12" />
);
