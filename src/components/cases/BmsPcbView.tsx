import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { Lang, tr } from '../../types';
import { BM, BmSimParams, BmSimReadout } from '../../utils/bmsPhysics';
import { Pcb, PcbFrame, Pt, clamp } from '../pcb/PcbEngine';

/**
 * Carte BMS 3S / 4S : bornier cellules (B+ / B−) et connecteur d'équilibrage à gauche, une résistance de 39 Ω et un
 * petit MOSFET d'équilibrage par cellule, l'AFE au centre, puis sur le retour (−) le shunt de 1 mΩ et les deux MOSFET
 * SO-8 montés drain contre drain (DSG puis CHG) jusqu'au bornier de sortie P+ / P−. Fusible commandé sur le B+.
 */

interface Props {
  params: BmSimParams;
  sim: BmSimReadout;
  lang: Lang;
}

const SKY = '#7dd3fc';
const AMBER = '#fcd34d';
const TEAL = '#5eead4';
const VIOLET = '#c4b5fd';
const RED = '#f87171';

function buildBoard(b: Pcb, p: BmSimParams, sim: BmSimReadout, k: number, lang: Lang): string {
  const L = (fr: string, ar: string, en: string) => tr(lang, fr, ar, en);
  const v = sim.v;
  const W = sim.wave;
  const n = v.n;
  const nW = W.t.length;
  const atEnd = k >= nW - 1;
  const mode = sim.mode;
  const instant = mode === 'ocd' || mode === 'scd';
  const fetShort = p.fault === 'chg-fet-short';
  const fuseOpen = atEnd && mode === 'fuse';
  const ip = instant ? 0 : (W.ip[k] ?? 0);
  const ipMax = Math.max(0.5, ...W.ip.map(Math.abs));
  const live = !fuseOpen && Math.abs(ip) > 1e-3 && !(atEnd && mode !== 'timeout');
  const fl = live ? clamp(0.2 + Math.abs(ip) / ipMax, 0, 1) : 0;
  const rev = p.op === 'discharge';
  const vPack = W.vp[k] ?? v.vPackEnd;
  const vn = clamp(vPack / 17, 0, 1) * 0.45;
  const ib = W.ib.map((a) => a[k] ?? 0);
  const vc = W.v.map((a) => a[k] ?? 0);

  // ------------------------------------------------------------ entrée cellules
  const j1 = b.terminal('J1', 5, 54, 90, `${vPack.toFixed(2)} V`, ['B+', 'B−'], 'dc');
  const labels = Array.from({ length: n + 1 }, (_, j) => `B${j}`).reverse();
  const hdr = b.header('J2', 9, 24, labels);
  // nœud B_j → broche hdr[n - j]
  const pinOf = (j: number) => hdr[n - j];

  // ------------------------------------------------------------ équilibrage
  const rowY = (j: number) => 12 + j * (36 / Math.max(1, n - 1));
  for (let j = 0; j < n; j++) {
    const y = rowY(j);
    const r = b.res(`R${j + 1}`, 24, y, 0, '390');
    const q = b.sot23(`Q${j + 1}`, 34, y, 'BAL', ib[j] > 0.5 ? { color: '#f59e0b', amount: 0.6 } : undefined);
    const vj = (vc.slice(0, j + 1).reduce((a, x) => a + x, 0) / 17) * 0.45;
    const top = pinOf(j + 1);
    const bot = pinOf(j);
    b.net({ paths: [[top, [14, top[1]], [14, y], r.p1]], v: vj, flow: ib[j] > 0.5 ? 0.35 : 0 });
    b.net({ paths: [[r.p2, [q[2][0], y - 3], q[2]]], v: vj, flow: ib[j] > 0.5 ? 0.35 : 0 });
    b.net({ paths: [], v: vj * 0.6, flow: ib[j] > 0.5 ? 0.35 : 0, bottom: [b.bottomBridge([q[1], [q[1][0] + 2, q[1][1] + 1.5], [17, q[1][1] + 1.5], [17, bot[1]], bot])] });
    // grille du MOSFET d'équilibrage ← AFE
    b.net({ paths: [[q[0], [q[0][0], y + 3], [42, y + 3], [42, 26]]], v: 0.15, flow: ib[j] > 0.5 ? 0.2 : 0 });
  }

  // ------------------------------------------------------------ AFE
  b.qfn('U1', 50, 26, 'BQ76920');
  b.net({ paths: [[[42, 26], [46.3, 26]]], v: 0.15, flow: 0.1 });

  // ------------------------------------------------------------ chemin de puissance
  const f1 = b.fuse('F1', 68, 5, 0, { blown: fuseOpen, glow: fl * 0.25 });
  const socLvl = clamp((vPack - 3 * n) / (1.2 * n), 0, 1);
  b.bargraph('SOC', 84, 14, 0, socLvl);
  b.net({ paths: [[j1.p1, [12, j1.p1[1]], [12, 5], f1.p1], [pinOf(n), [12, pinOf(n)[1]]]], v: vn, flow: fl, rev });
  const shunt = b.res('R9', 50, 57, 0, 'R001');
  const dsg = b.soic8('Q8', 68, 52, 'DSG');
  const chg = b.soic8('Q9', 82, 52, fetShort ? 'CHG ✕' : 'CHG');
  b.net({ paths: [[j1.p2, [11, j1.p2[1]], [11, 57], shunt.p1], [pinOf(0), [11, pinOf(0)[1]]]], v: 0, flow: fl, rev: !rev });
  b.net({ paths: [[shunt.p2, [dsg[1][0], 57], dsg[1]], [dsg[1], dsg[3]]], v: 0, flow: fl, rev: !rev });
  b.net({ paths: [[dsg[8], [dsg[8][0], 46], [chg[8][0], 46], chg[8]], [dsg[5], dsg[8]], [chg[5], chg[8]]], v: 0.02, flow: fl, rev: !rev });
  const j3 = b.terminal('J3', 95, 30, 90, `P ${ip.toFixed(1)} A`, ['P+', 'P−'], 'dc');
  b.net({ paths: [[f1.p2, [91, 5], [91, j3.p1[1]], j3.p1]], v: fuseOpen ? 0 : vn, flow: fl, rev });
  b.net({ paths: [[chg[1], chg[3]], [chg[3], [chg[3][0], 58], [89, 58], [89, j3.p2[1]], j3.p2]], v: 0.03, flow: fl, rev: !rev });
  // grilles DSG / CHG et mesure du shunt (dessous)
  b.net({ paths: [], v: 0.15, flow: 0.1, bottom: [b.bottomBridge([dsg[4], [dsg[4][0] + 1.5, 62], [60, 62], [60, 30], [53.7, 30]]), b.bottomBridge([chg[4], [chg[4][0] + 1.5, 62], [76, 62], [76, 28], [53.7, 28]])] });
  b.net({ paths: [], v: 0.01, flow: 0, bottom: [b.bottomBridge([[shunt.p1[0] + 1, 55.3], [48.9, 29.7]]), b.bottomBridge([[shunt.p2[0] - 1, 55.3], [51.1, 29.7]])] });

  // ------------------------------------------------------------ repères
  const iBalTot = ib.reduce((a, x) => a + x, 0);
  b.co(9, 24, 6, vc.map((x) => x.toFixed(3)).join(' · ') + ' V', SKY, -10, -80);
  b.co(24, rowY(0), 4, iBalTot > 0.5 ? `I_bal ${ib.map((x) => x.toFixed(0)).join('/')} mA` : `R_bal ${BM.rBal} Ω · OFF`, p.fault === 'bal-stuck' ? RED : AMBER, 10, -60);
  b.co(50, 26, 4, `OV ${BM.ov} · UV ${BM.uv} V`, VIOLET, 20, -60);
  b.co(50, 57, 3, `${(Math.abs(ip) * BM.rShunt * 1e3).toFixed(1)} mV${instant ? ` · ${mode.toUpperCase()}` : ''}`, instant ? RED : TEAL, -10, 70);
  b.co(82, 52, 5, fetShort ? L('CHG en court-circuit', 'CHG في قصر', 'CHG shorted') : `${(v.pFet * 1e3).toFixed(0)} mW`, fetShort ? RED : TEAL, 20, 70);
  if (fuseOpen) b.co(68, 5, 3, L('Fusible ouvert', 'المصهر مفتوح', 'Fuse open'), RED, 10, -60);

  if (instant) return sim.status[lang];
  const tMin = W.t[k] ?? 0;
  return L(
    `t = ${tMin.toFixed(0)} min · pack ${vPack.toFixed(2)} V · ${ip.toFixed(2)} A`,
    `t = ${tMin.toFixed(0)} min · الحزمة ${vPack.toFixed(2)} V · ${ip.toFixed(2)} A`,
    `t = ${tMin.toFixed(0)} min · pack ${vPack.toFixed(2)} V · ${ip.toFixed(2)} A`
  );
}

const BTN = 'px-2 py-1 rounded-md text-[11px] font-semibold border cursor-pointer';
const OFF = 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200';

export const BmsPcbView: React.FC<Props> = ({ params, sim, lang }) => {
  const nW = Math.max(1, sim.wave.t.length);
  const marks = [
    { k: 0, t: { fr: 'Début', ar: 'البداية', en: 'Start' } },
    { k: Math.round((nW - 1) * 0.9), t: { fr: 'Fin de charge', ar: 'آخر المرحلة', en: 'Near end' } },
    { k: nW - 1, t: { fr: 'Arrêt', ar: 'التوقّف', en: 'Stop' } },
  ];
  const [k, setK] = useState(0);
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (!play) return;
    const id = window.setInterval(() => setK((x) => (x + Math.max(1, Math.round(nW / 30))) % nW), 300);
    return () => window.clearInterval(id);
  }, [play, nW]);
  const kk = Math.min(k, nW - 1);
  return (
    <div className="flex flex-col gap-2">
      <PcbFrame
        lang={lang}
        build={(b) => buildBoard(b, params, sim, kk, lang)}
        umax={`${(params.nS >= 4 ? 16.8 : 12.6).toFixed(1)} V`}
        tag={`BMS ${params.nS >= 4 ? 4 : 3}S Li-ion rev A · 2026-12`}
      />
      <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 px-3 py-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPlay((x) => !x)}
            className="p-1.5 rounded-md border border-stone-300 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-800 cursor-pointer"
            title={play ? tr(lang, 'Pause', 'إيقاف مؤقت', 'Pause') : tr(lang, 'Lecture', 'تشغيل', 'Play')}
          >
            {play ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
          {marks.map((mk, j) => (
            <button key={j} type="button" onClick={() => (setPlay(false), setK(mk.k))} className={`${BTN} ${!play && kk === mk.k ? 'bg-teal-600 border-teal-600 text-white' : OFF}`}>
              {mk.t[lang]}
            </button>
          ))}
        </div>
        <p className="mt-1.5 text-xs text-stone-700 dark:text-stone-200" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          {sim.status[lang]}
        </p>
      </div>
    </div>
  );
};
