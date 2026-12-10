import React from 'react';
import { Lang, tr } from '../types';
import { SimParams, SimReadout } from '../utils/physics';
import { PcbFrame, clamp } from './pcb/PcbEngine';

/**
 * Vue « carte électronique » réaliste, générique, de la filière transistor bipolaire : étage
 * émetteur commun (R_B → base, LED + R_C au collecteur), éventuellement en Darlington, avec
 * barre de LED pour les montages « escalier ». Les grandeurs affichées viennent de la simulation.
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
const RED = '#f87171';

const fmt = (v: number, u: string) => (Math.abs(v) >= 1000 ? `${(v / 1000).toFixed(2)} ${u === 'mA' ? 'A' : `m${u}`}` : `${v.toFixed(v < 10 ? 2 : 1)} ${u}`);

export const BjtPcbView: React.FC<Props> = ({ params, sim, lang }) => {
  const pnp = params.transistorType === 'PNP';
  const vref = Math.max(sim.vc, sim.vce, 6);
  return (
    <PcbFrame
      lang={lang}
      umax={`≈ ${vref.toFixed(0)} V`}
      tag="BJT·LAB rev A · 2026-12"
      build={(b) => {
        const top = 14;
        const bot = 52;
        const fc = clamp(sim.icMA / 30, 0, 1);
        const fb = clamp(sim.ibUA / 300, 0, 1);
        const vn = (v: number) => clamp(v / vref, 0, 1);
        const darl = params.stages >= 2;
        const heat = clamp(((sim.powerW ?? (sim.powerMW ?? 0) / 1000) - 0.3) / 0.5, 0, 1);
        const qGlow = heat > 0.05 ? { color: '#f97316', amount: 0.2 + 0.6 * heat } : sim.conducting ? { color: '#fde047', amount: 0.12 } : undefined;
        const part = pnp ? 'BC557' : 'BC547';

        const j = b.terminal('J1', 8, 32, 90, '+V');
        // capteur / commande de base
        const rv = b.pot('RV1', 24, 38, clamp(params.pressure / 100, 0, 1), tr(lang, 'commande', 'تحكّم', 'drive'));
        const rb = b.res('R1', 38, 30, 90, '103');
        // charge au collecteur
        const nLed = sim.staircaseLeds > 0 ? 4 : 1;
        const ledX = nLed > 1 ? [60, 66, 72, 78] : [74];
        const rc = b.res('R2', 66, 22, 0, '221');
        const qx = darl ? 74 : 60;
        const q = b.to92('Q1', qx, 40, part, qGlow);
        let q2: ReturnType<typeof b.to92> | null = null;
        if (darl) q2 = b.to92('Q2', 56, 40, part);

        b.net({ paths: [[j.p1, [16, j.p1[1]], [16, top], [56, top], [56, 22], rc.p1], [[24, top], [24, 30], [21.5, 30], [21.5, rv[0][1] - 1.5], rv[0]]], v: 1, flow: fc });
        b.net({ paths: [[rv[1], [24, 36], [32, 36], [32, 25], [38, 25], rb.p1]], v: vn(Math.min(vref, sim.vbe + 2)), flow: fb, w: 0.8 });
        if (darl && q2) {
          b.net({ paths: [[rb.p2, [38, 44], [56, 44], q2[1]]], v: vn(sim.vbe), flow: fb, w: 0.8 });
          b.net({ paths: [[q2[2], [q2[2][0], 46], [qx, 46], q[1]]], v: vn(sim.vbe / 2), flow: fb, w: 0.8 });
          b.net({ paths: [[q2[0], [q2[0][0], 36], [qx - 2.54, 36], q[0]]], v: vn(sim.vc), flow: fc * 0.05 });
        } else {
          b.net({ paths: [[rb.p2, [38, 44], [qx, 44], q[1]]], v: vn(sim.vbe), flow: fb, w: 0.8 });
        }
        // LED(s) entre R2 et le collecteur
        const lit = (i: number) => (nLed > 1 ? (i < sim.staircaseLeds ? 1 : 0) : clamp(sim.brightness, 0, 1));
        const leds = ledX.map((x, i) => b.led(`D${i + 1}`, x, 30, 90, lit(i), nLed > 1 ? ['#4ade80', '#a3e635', '#facc15', '#f87171'][i] : '#f87171'));
        b.net({ paths: [[rc.p2, [80, 22], [80, 26], [ledX[0], 26]], ...ledX.map((x, i) => [[x, 26], leds[i].p1] as [number, number][])], v: vn(sim.vc + 2), flow: fc });
        b.net({ paths: [...ledX.map((x, i) => [leds[i].p2, [x, 35]] as [number, number][]), [[Math.min(ledX[0], qx - 2.54), 35], [Math.max(ledX[ledX.length - 1], qx - 2.54), 35]], [[qx - 2.54, 35], q[0]]], v: vn(sim.vc), flow: fc });
        b.net({ paths: [[q[2], [q[2][0], bot], [16, bot], [16, j.p2[1]], j.p2], [rv[2], [26.5, bot]]], v: 0, flow: fc });

        b.co(qx, 40, 7, `V_CE = ${sim.vce.toFixed(2)} V`, heat > 0.3 ? RED : PINK, 90, -60);
        b.co(qx - 2, 44, 0.2, `I_B = ${fmt(sim.ibUA, 'µA')} · V_BE = ${sim.vbe.toFixed(2)} V`, SKY, -60, 75);
        b.co(66, 22, 0.7, `I_C = ${fmt(sim.icMA, 'mA')}`, ORANGE, 40, -60);
        if (sim.betaEff > 0) b.co(qx, 40, 7, `β ≈ ${Math.round(sim.betaEff)}`, AMBER, -110, -40);
        return darl
          ? tr(lang, `Carte générique : Darlington Q2 → Q1 (${part}) commandant la LED`, `بطاقة عامة: دارلنغتون Q2 ← Q1 (${part}) يتحكّم في الـLED`, `Generic board: Darlington Q2 → Q1 (${part}) driving the LED`)
          : tr(lang, `Carte générique : ${part} en émetteur commun, RV1 → R1 commande la base`, `بطاقة عامة: ${part} بباعث مشترك، RV1 ← R1 يتحكّم في القاعدة`, `Generic board: common-emitter ${part}, RV1 → R1 drives the base`);
      }}
    />
  );
};
