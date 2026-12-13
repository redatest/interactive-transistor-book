import React from 'react';
import { Lang, tr } from '../../types';
import { fmtF, TOPO, TopoProbe, TopoSimParams, TopoSimReadout } from '../../utils/topologyPhysics';
import { Pcb, PcbFrame, Pt, clamp } from '../pcb/PcbEngine';

/** Cartes des cinq topologies : primaire à gauche, isolation à x = 62 (TR1, OK1), secondaire à droite. */

interface Props {
  params: TopoSimParams;
  sim: TopoSimReadout;
  lang: Lang;
}

const RAIL = 8;
const GND = 58;
const ISO = 62;
const ROSE = '#fda4af';
const SKY = '#7dd3fc';
const AMBER = '#fcd34d';
const ORANGE = '#fdba74';
const FOCUS = { color: '#fb923c', amount: 0.55 };
const FAULT = { color: '#ef4444', amount: 0.8 };

type Glow = { color: string; amount: number } | undefined;

function buildBoard(b: Pcb, p: TopoSimParams, sim: TopoSimReadout, lang: Lang): string {
  const v = sim.v;
  const s = TOPO[p.topo];
  const topo = p.topo;
  const dead = sim.mode === 'broken';
  const flow = dead ? 0 : clamp(0.25 + v.pout / (s.ioutMax * 12), 0.25, 1);
  const umax = Math.max(p.vin, v.vds);
  const vb = clamp(p.vin / umax, 0, 1);
  const vd = clamp((v.vds * 0.7) / umax, 0, 1);
  const lv = clamp((v.vout + 0.5) / umax, 0.02, 0.3);
  const probe: TopoProbe = p.probe;
  const focus = (pr: TopoProbe): Glow => (probe === pr ? FOCUS : undefined);
  const heatQ = dead ? 1 : clamp((v.losses.cond + v.losses.sw) / s.switches / 4, 0, 1);
  const L = (fr: string, ar: string, en: string) => tr(lang, fr, ar, en);
  const hv = topo !== 'pushpull';

  // ------------------------------------------------------------ isolation, repères
  b.outline(ISO, 32, 0.8, 60);
  b.text(ISO, 63, L('ISOLATION', 'العزل', 'ISOLATION'), 1.8, 'middle', '#fca5a5');
  b.text(3, 3, hv ? 'HV' : 'IN', 2.4, 'start', '#fda4af');
  b.text(97, 3, 'LV', 2.4, 'end', '#93c5fd');

  // ------------------------------------------------------------ entrée continue et condensateur de bus
  const j1 = b.terminal('J1', 5, 32, 90, `${p.vin} V`, ['+', '−'], 'dc');
  const cin = hv ? b.cap('C_in', 18, 31, 90, 150e-6, 450, { charge: vb }) : b.cap('C_in', 18, 31, 90, 1000e-6, 100, { charge: vb });
  b.net({ paths: [[j1.p1, [9, j1.p1[1]], [9, RAIL]], [[9, RAIL], [57, RAIL]], [cin.p1, [18, RAIL]]], v: vb, flow });
  b.net({ paths: [[j1.p2, [9, j1.p2[1]], [9, GND]], [[9, GND], [57, GND]], [cin.p2, [18, GND]]], v: 0, flow });

  // ------------------------------------------------------------ transformateur
  const trGlow: Glow = probe === 'pri' ? FOCUS : topo === 'pushpull' && sim.mode === 'saturation' ? FAULT : dead ? undefined : { color: '#f59e0b', amount: 0.1 + 0.25 * flow };
  const tr1 = b.transformer('TR1', ISO, 28, topo === 'flyback' ? 'EFD25' : topo === 'fullbridge' ? 'ETD39' : 'ETD34', trGlow);

  const mos = (ref: string, x: number, y: number, extraHeat = 0) => b.to220(ref, x, y, s.vSwMax >= 500 ? `${s.vSwMax}V` : 'IRF150', dead ? 1 : clamp(heatQ + extraHeat, 0, 1));
  const gateNet = (pts: Pt[][], bottom?: Pt[][]) => b.net({ paths: pts, v: 0.03, flow: dead ? 0 : 0.3, bottom });

  let q1Pos: Pt = [46, 44];

  if (topo === 'flyback' || topo === 'forward') {
    const ic = b.soic8('U1', 28, 50, 'UC3844');
    const q1 = mos('Q1', 46, 44);
    const rs = b.res('R_s', 52, 52, 90, 'R33');
    b.net({ paths: [[[50, RAIL], [50, 23], tr1.p1]], v: vb, flow });
    b.net({ paths: [[tr1.p2, [53, 38], [46, 38], q1[1]]], v: vd, flow });
    b.net({ paths: [[q1[2], [48.54, 48], [52, 48], rs.p1]], v: 0.01, flow });
    b.net({ paths: [[rs.p2, [52, GND]]], v: 0, flow });
    gateNet([[ic[6], [28.635, 41], [43.46, 41], q1[0]]]);
    b.net({ paths: [[ic[5], [29.905, 44], [32, 44], [32, GND]]], v: 0, flow: 0 });
    if (topo === 'flyback') {
      const rcl = b.res('R_cl', 38, 15, 90, '473');
      const ccl = b.cap('C_cl', 43, 15, 90, 4.7e-9, 1000, {});
      b.net({ paths: [[[38, RAIL], rcl.p1], [[43, RAIL], ccl.p1]], v: vb, flow: 0 });
      if (p.fault !== 'clamp-open') {
        const dcl = b.diode('D_cl', 40.5, 27, 270, { label: 'UF4007', glow: focus('sw') });
        b.net({ paths: [[rcl.p2, [38, 22], [40.5, 22], dcl.p2], [ccl.p2, [43, 22], [40.5, 22]]], v: clamp((p.vin + 2 * v.vor) / umax, 0, 1), flow: flow * 0.4 });
        b.net({ paths: [[dcl.p1, [40.5, 38], [46, 38]]], v: vd, flow: flow * 0.4 });
      } else {
        b.net({ paths: [[rcl.p2, [38, 22], [43, 22], ccl.p2]], v: vb, flow: 0 });
        b.co(40.5, 27, 2, L('D_cl absente', 'D_cl غائب', 'D_cl missing'), '#f87171', -60, -30);
      }
    } else {
      // enroulement de démagnétisation N_r : deux broches dédiées, D3 vers le + du bus
      b.padTht(56, 18.5, 1);
      b.padTht(56, 37.5, 1);
      b.text(57.6, 17.6, 'N_r', 1.6, 'start', '#fde68a');
      if (p.fault !== 'reset-open') {
        const d3 = b.diode('D3', 56, 13, 270, { label: 'UF4007' });
        b.net({ paths: [[d3.p2, [56, RAIL]]], v: vb, flow: flow * 0.3 });
        b.net({ paths: [[d3.p1, [56, 18.5]]], v: vb, flow: flow * 0.3 });
      } else {
        b.co(56, 13, 2, L('D3 / N_r coupé', 'D3 / N_r مقطوع', 'D3 / N_r open'), '#f87171', -40, -40);
      }
      b.net({ paths: [[[56, 37.5], [56, GND]]], v: 0, flow: flow * 0.3 });
    }
  } else if (topo === 'pushpull') {
    const ic = b.soic8('U1', 26, 50, 'SG3525');
    const q1 = mos('Q1', 33, 44, sim.mode === 'saturation' ? 0.5 : 0);
    const q2 = mos('Q2', 46, 44);
    b.padTht(53, 28, 1.1);
    b.net({ paths: [[[55, RAIL], [55, 28], [53, 28]]], v: vb, flow });
    b.net({ paths: [[tr1.p1, [53, 20], [33, 20], q1[1]]], v: vd, flow });
    b.net({ paths: [[tr1.p2, [53, 38], [46, 38], q2[1]]], v: vd, flow });
    b.net({ paths: [[q1[2], [35.54, GND]], [q2[2], [48.54, GND]]], v: 0, flow });
    gateNet([[ic[6], [26.635, 41], [30.46, 41], q1[0]]]);
    gateNet([[ic[2], [25.365, 55]]], [[[25.365, 55], [43.46, 55], q2[0]]]);
    q1Pos = [33, 44];
  } else if (topo === 'halfbridge') {
    const drv = b.soic8('U1', 22, 50, 'IR2104');
    const q1 = mos('Q1', 36, 20, p.fault === 'no-deadtime' ? 1 : 0);
    const q2 = mos('Q2', 36, 44, p.fault === 'no-deadtime' ? 1 : 0);
    const c1 = b.cap('C1', 48, 16, 90, 680e-9, 250, { charge: 0.5 });
    const c2 = b.cap('C2', 48, 40, 90, 680e-9, 250, { charge: 0.5 });
    b.net({ paths: [[q1[1], [36, RAIL]], [[48, RAIL], c1.p1]], v: vb, flow });
    b.net({ paths: [[q1[2], [38.54, 30]], [q2[1], [36, 30], [38.54, 30]], [[38.54, 30], [43, 30]]], v: vb / 2, flow, bottom: [[[43, 30], [43, 24.5], [53, 24.5], tr1.p1]] });
    b.net({ paths: [[c1.p2, [48, 28], c2.p1], [[48, 33], [53, 33], tr1.p2]], v: vb / 2, flow });
    b.net({ paths: [[q2[2], [38.54, GND]], [c2.p2, [48, GND]]], v: 0, flow });
    gateNet([[drv[7], [21.365, 26], [33.46, 26], q1[0]]]);
    gateNet([[drv[5], [23.905, 41], [33.46, 41], q2[0]]]);
    q1Pos = [36, 20];
    if (p.fault === 'no-deadtime') b.co(36, 32, 4, L('Court-circuit du bras', 'قصر الذراع', 'Leg short-circuit'), '#f87171', -70, -10);
  } else {
    const da = b.soic8('U1', 17, 50, 'IR2104');
    const db = b.soic8('U2', 25, 52, 'IR2104');
    const q1 = mos('Q1', 32, 20);
    const q2 = mos('Q2', 32, 44);
    const q3 = mos('Q3', 44, 20);
    const q4 = mos('Q4', 44, 44);
    b.net({ paths: [[q1[1], [32, RAIL]], [q3[1], [44, RAIL]]], v: vb, flow });
    b.net({ paths: [[q1[2], [34.54, 30]], [q2[1], [32, 30], [34.54, 30]], [[34.54, 30], [39, 30]]], v: vb / 2, flow, bottom: [[[39, 30], [39, 24.5], [53, 24.5], tr1.p1]] });
    b.net({ paths: [[q3[2], [46.54, 30]], [q4[1], [44, 30], [46.54, 30]], [[46.54, 30], [50, 30], [50, 33], tr1.p2]], v: vb / 2, flow });
    b.net({ paths: [[q2[2], [34.54, GND]], [q4[2], [46.54, GND]]], v: 0, flow });
    gateNet([[da[7], [16.365, 44], [27, 44], [27, 26], [29.46, 26], q1[0]]]);
    gateNet([[da[5], [18.905, 42], [29.46, 42], q2[0]]]);
    gateNet([[db[7], [24.365, 47]]], [[[24.365, 47], [24.365, 36], [41.46, 36], [41.46, 21]]]);
    gateNet([[db[5], [26.905, 48], [41.46, 48], q4[0]]]);
    q1Pos = [32, 20];
  }

  // ------------------------------------------------------------ secondaire : redressement, filtre, sortie
  const co = b.cap('C_o', 88, 44, 90, 1000e-6, 25, { charge: clamp(v.vout / 12, 0, 1) * 0.4 });
  const j2 = b.header('J2', 97, 30, ['+12V', 'GND']);
  const secFocus = focus('sec');
  const d1Glow: Glow = p.fault === 'diode-open' ? FAULT : secFocus;
  b.net({ paths: [[co.p1, [88, 26]], [[88, 26], [95, 26], [95, j2[0][1]], j2[0]]], v: lv, flow });
  b.net({ paths: [[co.p2, [88, GND]], [[66, GND], [99, GND], [99, j2[1][1]], j2[1]]], v: 0, flow });
  if (topo === 'flyback') {
    const d1 = b.diode('D1', 78, 23, 0, { label: 'SB560', glow: d1Glow });
    b.net({ paths: [[tr1.s1, d1.p1]], v: lv, flow });
    b.net({ paths: [[d1.p2, [82, 23], [82, 26], [88, 26]]], v: lv, flow });
    b.net({ paths: [], v: 0, flow, bottom: [[tr1.s2, [71, GND]]] });
  } else {
    const lo = b.inductor('L_o', 86, 15, 0, 'drum', `${(s.lo * 1e6).toFixed(0)}µ`, { glow: secFocus });
    if (topo === 'forward') {
      const d1 = b.diode('D1', 76, 23, 0, { label: 'SB1060', glow: d1Glow });
      const d2 = b.diode('D2', 81, 30, 270, { label: 'SB1060', glow: secFocus });
      b.net({ paths: [[tr1.s1, d1.p1]], v: lv * 2, flow });
      b.net({ paths: [[d1.p2, [81, 23]], [d2.p2, [81, 23]], [[81, 23], [81, 15], lo.p1]], v: lv, flow });
      b.net({ paths: [[d2.p1, [81, GND]]], v: 0, flow, bottom: [[tr1.s2, [71, GND]]] });
    } else {
      b.padTht(71, 28, 1.1);
      const d1 = b.diode('D1', 77, 23, 0, { label: 'SB1060', glow: d1Glow });
      const d2 = b.diode('D2', 77, 33, 0, { label: 'SB1060', glow: secFocus });
      b.net({ paths: [[tr1.s1, d1.p1], [tr1.s2, d2.p1]], v: lv * 2, flow });
      b.net({ paths: [[d1.p2, [81, 23]], [d2.p2, [81, 33], [81, 23]], [[81, 23], [81, 15], lo.p1]], v: lv, flow });
      b.net({ paths: [], v: 0, flow, bottom: [[[71, 28], [69, 28], [69, GND]]] });
      if (p.fault === 'diode-open') b.co(77, 23, 2, L('D1 coupée', 'D1 مقطوع', 'D1 open'), '#f87171', 30, -60);
    }
    b.net({ paths: [[lo.p2, [91, 15], [91, 26]]], v: lv, flow });
  }

  // ------------------------------------------------------------ boucle de régulation : TL431 + optocoupleur
  const ok1 = b.dip4('OK1', ISO, 50, 'PC817', dead ? undefined : { color: '#f59e0b', amount: 0.15 });
  const rfb = b.res('R_fb', 76, 40, 90, '102');
  const u2 = b.to92('U3', 74, 54, 'TL431');
  b.net({ paths: [[rfb.p2, [76, 46], [67, 46], [67, ok1[1][1]], ok1[1]]], v: lv, flow: dead ? 0 : 0.2, bottom: [[[91, 26], [91, 34], [76, 34], rfb.p1]] });
  b.net({ paths: [[ok1[2], [69, ok1[2][1]], [69, 50], [76.54, 50], u2[2]]], v: 0.01, flow: dead ? 0 : 0.2 });
  b.net({ paths: [[u2[1], [74, GND]]], v: 0, flow: 0 });
  b.net({ paths: [[u2[0], [71.46, 52], [70, 52]]], v: 0.01, flow: 0 });
  b.net({ paths: [[ok1[3], [56.5, ok1[3][1]], [56.5, GND]]], v: 0, flow: 0 });
  b.net({ paths: [[ok1[4], [55, ok1[4][1]], [55, 56], [44, 56]]], v: 0.02, flow: dead ? 0 : 0.2 });

  // ------------------------------------------------------------ repères
  b.co(18, 31, 14, `${L('Bus', 'الخط', 'Bus')} ${p.vin} V`, ROSE, -70, -60);
  b.co(q1Pos[0], q1Pos[1], 14, dead ? L('Q1 claqué', 'Q1 منهار', 'Q1 failed') : `V_DS ${v.vds.toFixed(0)} V · ${fmtF(p.f)}`, dead || v.vds > 0.9 * s.vSwMax ? '#f87171' : ORANGE, topo === 'pushpull' ? 40 : -40, topo === 'flyback' || topo === 'forward' ? 120 : -90);
  if (!dead) b.co(ISO, 28, 14, `I_pk ${v.ipk < 1 ? `${(v.ipk * 1e3).toFixed(0)} mA` : `${v.ipk.toFixed(2)} A`} · D ${(v.d * 100).toFixed(0)} %`, sim.mode === 'saturation' ? '#f87171' : AMBER, 10, -80);
  b.co(97, 30, 4, `V_OUT ${v.vout.toFixed(2)} V · ${v.pout.toFixed(0)} W`, sim.mode === 'dropout' || dead ? '#f87171' : SKY, -40, 110);

  switch (sim.mode) {
    case 'broken':
      return L('Interrupteur détruit, fusible ouvert', 'المفتاح متلف والمصهر مفتوح', 'Switch destroyed, fuse open');
    case 'dropout':
      return L(`Décrochage : D bloqué à ${(s.dMax * 100).toFixed(0)} %, V_OUT = ${v.vout.toFixed(2)} V`, `فقدان التنظيم: D عند ${(s.dMax * 100).toFixed(0)} %، V_OUT = ${v.vout.toFixed(2)} V`, `Dropout: D stuck at ${(s.dMax * 100).toFixed(0)} %, V_OUT = ${v.vout.toFixed(2)} V`);
    case 'saturation':
      return L('Noyau saturé en fin de conduction de Q1 : Q1 chauffe', 'تشبّع النواة في نهاية توصيل Q1: يسخن Q1', 'Core saturates at the end of Q1’s conduction: Q1 heats up');
    default:
      return L(
        `${s.name.fr} : ${fmtF(p.f)}, D = ${(v.d * 100).toFixed(0)} %, η = ${(v.eta * 100).toFixed(0)} %`,
        `${s.name.ar}: ${fmtF(p.f)}، D = ${(v.d * 100).toFixed(0)} %، η = ${(v.eta * 100).toFixed(0)} %`,
        `${s.name.en}: ${fmtF(p.f)}, D = ${(v.d * 100).toFixed(0)} %, η = ${(v.eta * 100).toFixed(0)} %`
      );
  }
}

export const TopologyPcbView: React.FC<Props> = ({ params, sim, lang }) => {
  const umax = Math.max(params.vin, sim.v.vds);
  const tag = { flyback: 'FLY', forward: 'FWD', pushpull: 'PP', halfbridge: 'HB', fullbridge: 'FB' }[params.topo];
  return <PcbFrame lang={lang} build={(b) => buildBoard(b, params, sim, lang)} umax={`${umax.toFixed(0)} V`} tag={`SMPS·LAB ${tag} rev A · 2026-12`} />;
};
