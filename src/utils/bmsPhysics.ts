// Cas pratique « BMS Li-ion 3S / 4S » : 3 ou 4 cellules 18650 NMC de 3 Ah en série, surveillées par un circuit de
// mesure et protection (AFE type BQ76920) : seuils de surtension / sous-tension par cellule, surintensité et court-circuit
// sur un shunt de 1 mΩ, deux MOSFET N dos à dos côté masse (CHG et DSG, 2 mΩ chacun), équilibrage passif par
// résistances de 39 Ω. Le pack est chargé par un chargeur CC-CV (4,2 V par cellule) ou déchargé à courant constant ;
// l'état de charge de chaque cellule est intégré pas à pas jusqu'à la fin de charge ou au déclenchement d'une
// protection. Unités SI (capacités en Ah, temps en s).
import { BiText, Lang } from '../types';
import { VoltageCalcReport } from './voltageCalculations';
import { ScopePlot } from './inductorPhysics';

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });
const f1 = (x: number, d = 1) => x.toFixed(d);
const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));

export type BmProbe = 'cells' | 'ocv' | 'balance' | 'pack';
export type BmOp = 'charge' | 'discharge';
export type BmFault = 'none' | 'cell-weak' | 'chg-fet-short' | 'bal-stuck';
export type BmMode = 'full' | 'ov' | 'uv' | 'ocd' | 'scd' | 'fuse' | 'timeout';

export const BM = {
  cap: 3.0,
  capSpread: [0, -0.01, 0.01, -0.005],
  rCell: 0.04,
  rSpread: [0, 0.05, -0.05, 0.03],
  ov: 4.25,
  ovRec: 4.1,
  uv: 2.8,
  uvRec: 3.0,
  ocd: 15,
  scd: 60,
  /** protection secondaire (fusible thermique commandé) */
  fuseV: 4.35,
  vChg: 4.2,
  rds: 0.002,
  rShunt: 0.001,
  rBal: 39,
  balStart: 3.9,
  balDelta: 0.015,
  /** fin de charge : C/20 */
  iTerm: 0.15,
  tMax: 5 * 3600,
  dt: 5,
  weakCap: 0.7,
  weakR: 2,
  stuckCell: 2,
};

/** Tension à vide d'une cellule NMC selon l'état de charge (0…1, extrapolée au-delà). */
const OCV_S = [0, 0.05, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1];
const OCV_V = [2.75, 3.3, 3.45, 3.55, 3.62, 3.68, 3.74, 3.82, 3.91, 3.99, 4.08, 4.2];
export function ocv(s: number) {
  if (s <= 0) return 2.75 + 6 * s;
  if (s >= 1) return 4.2 + 1.5 * (s - 1);
  for (let k = 1; k < OCV_S.length; k++) {
    if (s <= OCV_S[k]) {
      const a = (s - OCV_S[k - 1]) / (OCV_S[k] - OCV_S[k - 1]);
      return OCV_V[k - 1] + a * (OCV_V[k] - OCV_V[k - 1]);
    }
  }
  return 4.2;
}

export interface BmSimParams {
  chapterId: number;
  exampleId: string;
  nS: number;
  op: BmOp;
  /** courant de charge du chargeur CC-CV (A) */
  iChg: number;
  /** courant de décharge (A) */
  iLoad: number;
  /** état de charge initial (0…1) */
  soc0: number;
  /** avance de charge de la cellule 1 sur les autres (0…0,3) */
  dSoc: number;
  balance: boolean;
  probe: BmProbe;
  fault: BmFault;
}

export function createDefaultBmParams(o: Partial<BmSimParams> = {}): BmSimParams {
  return { chapterId: 1, exampleId: '', nS: 3, op: 'charge', iChg: 1.5, iLoad: 5, soc0: 0.2, dSoc: 0.08, balance: true, probe: 'cells', fault: 'none', ...o };
}

export interface BmValues {
  n: number;
  caps: number[];
  rs: number[];
  s0: number[];
  s1: number[];
  vEnd: number[];
  vPackEnd: number;
  vPackNom: number;
  vPackMax: number;
  vPackMin: number;
  tEnd: number;
  ah: number;
  wh: number;
  /** capacité utile rapportée à la capacité nominale */
  use: number;
  spread0: number;
  spread1: number;
  iBalMax: number;
  ahBal: number;
  pFet: number;
  pBal: number;
  tripCell: number;
  vTrip: number;
  /** temps de charge (ou de décharge) jusqu'à l'arrêt (s) */
  iPack0: number;
  /** heures pour vider la cellule à fuite de balance (panne) */
  hStuck: number;
  balHours: number;
}

export interface BmWave {
  /** min */
  t: number[];
  v: number[][];
  ib: number[][];
  vp: number[];
  ip: number[];
}

export interface BmCard {
  label: BiText;
  value: string;
  tone: 'orange' | 'rose' | 'amber' | 'sky' | 'emerald' | 'indigo' | 'stone';
}

export interface BmSimReadout {
  mode: BmMode;
  v: BmValues;
  cards: BmCard[];
  status: BiText;
  warning?: BiText;
  plot: ScopePlot;
  wave: BmWave;
}

export function computeBmSimulation(p: BmSimParams): BmSimReadout {
  const n = p.nS >= 4 ? 4 : 3;
  const caps = Array.from({ length: n }, (_, k) => BM.cap * (1 + BM.capSpread[k]) * (p.fault === 'cell-weak' && k === 1 ? BM.weakCap : 1));
  const rs = Array.from({ length: n }, (_, k) => BM.rCell * (1 + BM.rSpread[k]) * (p.fault === 'cell-weak' && k === 1 ? BM.weakR : 1));
  const s0 = Array.from({ length: n }, (_, k) => clamp(p.soc0 + (k === 0 ? p.dSoc : 0), 0, 1));
  const s = [...s0];
  const rp = 2 * BM.rds + BM.rShunt;
  const chg = p.op === 'charge';
  const W: BmWave = { t: [], v: s.map(() => []), ib: s.map(() => []), vp: [], ip: [] };
  let mode: BmMode = 'timeout';
  let t = 0;
  let ah = 0;
  let wh = 0;
  let ahBal = 0;
  let iBalMax = 0;
  let tripCell = -1;
  let vTrip = 0;
  let pFetMax = 0;
  let vk = s.map((x) => ocv(x));
  let ibal = s.map(() => 0);
  let iPack0 = 0;
  const vChg = n * BM.vChg;
  // surintensités : déclenchement immédiat (quelques centaines de µs à ms)
  if (!chg && p.iLoad >= BM.scd) mode = 'scd';
  else if (!chg && p.iLoad >= BM.ocd) mode = 'ocd';
  const sample = (iPack: number) => {
    W.t.push(t / 60);
    vk.forEach((x, k) => W.v[k].push(x));
    ibal.forEach((x, k) => W.ib[k].push(x * 1e3));
    W.vp.push(vk.reduce((a, b) => a + b, 0) + iPack * rp);
    W.ip.push(iPack);
  };
  if (mode === 'timeout') {
    let k0 = 0;
    for (; t <= BM.tMax; t += BM.dt, k0++) {
      // équilibrage décidé sur les tensions du pas précédent
      const vmin = Math.min(...vk);
      ibal = vk.map((x, k) => {
        const stuck = p.fault === 'bal-stuck' && k === BM.stuckCell;
        const on = stuck || (p.balance && chg && x > BM.balStart && x - vmin > BM.balDelta);
        return on ? x / BM.rBal : 0;
      });
      // courant du pack
      let iPack: number;
      if (chg) {
        const so = s.reduce((a, x) => a + ocv(x), 0);
        const sr = rs.reduce((a, b) => a + b, 0);
        const sbr = ibal.reduce((a, x, k) => a + x * rs[k], 0);
        const iCv = (vChg - so + sbr) / (sr + rp);
        iPack = Math.min(p.iChg, Math.max(0, iCv));
        if (k0 === 0) iPack0 = iPack;
        if (iPack < BM.iTerm && iCv < p.iChg) {
          mode = 'full';
          sample(iPack);
          break;
        }
      } else iPack = -p.iLoad;
      const ik = ibal.map((b) => iPack - b);
      vk = s.map((x, k) => ocv(x) + ik[k] * rs[k]);
      if (k0 % 12 === 0) sample(iPack);
      iBalMax = Math.max(iBalMax, ...ibal);
      // protections par cellule
      const hi = vk.indexOf(Math.max(...vk));
      const lo = vk.indexOf(Math.min(...vk));
      if (chg && vk[hi] > BM.ov) {
        if (p.fault !== 'chg-fet-short') {
          mode = 'ov';
          tripCell = hi;
          vTrip = vk[hi];
          sample(iPack);
          break;
        }
        if (vk[hi] > BM.fuseV) {
          mode = 'fuse';
          tripCell = hi;
          vTrip = vk[hi];
          sample(iPack);
          break;
        }
      }
      if (vk[lo] < BM.uv) {
        mode = 'uv';
        tripCell = lo;
        vTrip = vk[lo];
        sample(iPack);
        break;
      }
      // intégration
      s.forEach((x, k) => (s[k] = x + (ik[k] * BM.dt) / 3600 / caps[k]));
      const vpk = vk.reduce((a, b) => a + b, 0) + iPack * rp;
      ah += (Math.abs(iPack) * BM.dt) / 3600;
      wh += (vpk * Math.abs(iPack) * BM.dt) / 3600;
      ahBal += (ibal.reduce((a, b) => a + b, 0) * BM.dt) / 3600;
      pFetMax = Math.max(pFetMax, iPack * iPack * 2 * BM.rds);
    }
  } else {
    sample(0);
  }
  if (mode === 'timeout' && t > BM.tMax) t = BM.tMax;
  const vEnd = [...vk];
  const spread = (a: number[]) => Math.max(...a) - Math.min(...a);
  const nom = BM.cap;
  const v: BmValues = {
    n,
    caps,
    rs,
    s0,
    s1: [...s],
    vEnd,
    vPackEnd: vEnd.reduce((a, b) => a + b, 0),
    vPackNom: n * 3.7,
    vPackMax: n * BM.vChg,
    vPackMin: n * BM.uv,
    tEnd: t,
    ah,
    wh,
    use: ah / nom,
    spread0: spread(s0.map(ocv)),
    spread1: spread(s.map(ocv)),
    iBalMax,
    ahBal,
    pFet: chg ? pFetMax : p.iLoad * p.iLoad * 2 * BM.rds,
    pBal: (BM.vChg * BM.vChg) / BM.rBal,
    tripCell,
    vTrip,
    iPack0,
    hStuck: (caps[Math.min(BM.stuckCell, n - 1)] * p.soc0) / (3.7 / BM.rBal),
    balHours: (p.dSoc * BM.cap) / (4.1 / BM.rBal),
  };
  const cards = buildCards(p, v, mode);
  const { status, warning } = buildStatus(p, v, mode);
  return { mode, v, cards, status, warning, plot: buildPlot(p, v, W, mode), wave: W };
}

const fmtT = (s: number) => (s >= 3600 ? `${Math.floor(s / 3600)} h ${String(Math.round((s % 3600) / 60)).padStart(2, '0')}` : `${Math.round(s / 60)} min`);
export const fmtMv = (v: number) => `${(v * 1e3).toFixed(0)} mV`;

function buildCards(p: BmSimParams, v: BmValues, mode: BmMode): BmCard[] {
  const chg = p.op === 'charge';
  const trip = mode === 'ov' || mode === 'uv' || mode === 'ocd' || mode === 'scd' || mode === 'fuse';
  return [
    { label: bi('Pack', 'الحزمة', 'Pack'), value: `${v.n}S · ${f1(v.vPackMin, 1)}–${f1(v.vPackMax, 1)} V`, tone: 'sky' },
    { label: bi('Fin de l’essai', 'نهاية التجربة', 'End of test'), value: mode === 'full' ? 'CC-CV ✓' : mode === 'timeout' ? '—' : mode.toUpperCase(), tone: trip ? 'rose' : 'emerald' },
    { label: bi('Durée', 'المدّة', 'Duration'), value: fmtT(v.tEnd), tone: 'stone' },
    { label: bi(chg ? 'Charge stockée' : 'Charge fournie', chg ? 'الشحنة المخزّنة' : 'الشحنة المقدَّمة', chg ? 'Charge stored' : 'Charge delivered'), value: `${f1(v.ah, 2)} Ah · ${f1(v.wh, 1)} Wh`, tone: 'amber' },
    { label: bi('Cellules (min / max)', 'الخلايا (الدنيا / القصوى)', 'Cells (min / max)'), value: `${f1(Math.min(...v.vEnd), 3)} / ${f1(Math.max(...v.vEnd), 3)} V`, tone: Math.max(...v.vEnd) > BM.ov || Math.min(...v.vEnd) < BM.uv ? 'rose' : 'indigo' },
    { label: bi('Écart entre cellules', 'الفارق بين الخلايا', 'Cell spread'), value: `${fmtMv(v.spread0)} → ${fmtMv(v.spread1)}`, tone: v.spread1 > 0.05 ? 'amber' : 'emerald' },
    { label: bi('Équilibrage', 'الموازنة', 'Balancing'), value: v.ahBal > 1e-4 ? `${f1(v.iBalMax * 1e3, 0)} mA · ${f1(v.ahBal * 1e3, 0)} mAh` : p.balance ? '0 mA' : 'OFF', tone: 'orange' },
    { label: bi('MOSFET CHG + DSG', 'MOSFET ‏CHG + DSG', 'CHG + DSG MOSFETs'), value: `${(2 * BM.rds * 1e3).toFixed(0)} mΩ · ${v.pFet < 1 ? `${(v.pFet * 1e3).toFixed(0)} mW` : `${f1(v.pFet, 2)} W`}`, tone: 'stone' },
  ];
}

function buildStatus(p: BmSimParams, v: BmValues, mode: BmMode): { status: BiText; warning?: BiText } {
  const c = v.tripCell + 1;
  const warns: BiText[] = [];
  if (p.fault === 'cell-weak')
    warns.push(
      bi(
        `Cellule 2 vieillie : ${f1(v.caps[1], 2)} Ah au lieu de ${f1(BM.cap, 1)} Ah, résistance interne ${f1(v.rs[1] * 1e3, 0)} mΩ. C’est elle qui atteint la première les seuils, en charge comme en décharge : tout le pack est limité par elle.`,
        `الخلية 2 متقادمة: ‏${f1(v.caps[1], 2)} Ah بدل ${f1(BM.cap, 1)} Ah ومقاومة داخلية ${f1(v.rs[1] * 1e3, 0)} mΩ. هي التي تبلغ العتبات أوّلاً في الشحن والتفريغ: الحزمة كلّها محدودة بها.`,
        `Cell 2 is aged: ${f1(v.caps[1], 2)} Ah instead of ${f1(BM.cap, 1)} Ah, internal resistance ${f1(v.rs[1] * 1e3, 0)} mΩ. It reaches the thresholds first, in charge and discharge: the whole pack is limited by it.`
      )
    );
  if (p.fault === 'chg-fet-short')
    warns.push(
      bi(
        'MOSFET de charge en court-circuit (D-S ≈ 0 Ω) : l’AFE détecte la surtension mais ne peut plus couper la charge. Seule la protection secondaire (fusible à 4,35 V) évite l’emballement de la cellule.',
        'MOSFET الشحن في قصر (D-S ≈ 0 Ω): يكشف AFE فرط الجهد لكنه لم يعد قادراً على قطع الشحن. وحدها الحماية الثانوية (مصهر عند 4.35 V) تمنع انفلات الخلية.',
        'Charge MOSFET shorted (D-S ≈ 0 Ω): the AFE detects overvoltage but can no longer stop the charge. Only the secondary protection (4.35 V fuse) prevents cell runaway.'
      )
    );
  if (p.fault === 'chg-fet-short' && mode !== 'fuse' && Math.max(...v.vEnd) > BM.ov)
    warns.push(
      bi(
        `La cellule ${v.vEnd.indexOf(Math.max(...v.vEnd)) + 1} a fini à ${f1(Math.max(...v.vEnd), 3)} V : surtension détectée mais jamais coupée. Chaque cycle de ce type use la cellule et rapproche le seuil du fusible.`,
        `انتهت الخلية ${v.vEnd.indexOf(Math.max(...v.vEnd)) + 1} عند ${f1(Math.max(...v.vEnd), 3)} V: فرط جهد مكتشف لم يُقطع أبداً. كلّ دورة من هذا النوع تُتلف الخلية وتقرّبها من عتبة المصهر.`,
        `Cell ${v.vEnd.indexOf(Math.max(...v.vEnd)) + 1} ended at ${f1(Math.max(...v.vEnd), 3)} V: overvoltage detected but never cut off. Each such cycle wears the cell and brings it closer to the fuse threshold.`
      )
    );
  if (p.fault === 'bal-stuck')
    warns.push(
      bi(
        `MOSFET d’équilibrage de la cellule ${BM.stuckCell + 1} bloqué passant : ${f1((3.7 / BM.rBal) * 1e3, 0)} mA en permanence dans sa résistance de ${BM.rBal} Ω. Au repos, la cellule ${BM.stuckCell + 1} se vide en ≈ ${f1(v.hStuck, 0)} h et finit sous ${BM.uv} V.`,
        `MOSFET موازنة الخلية ${BM.stuckCell + 1} عالق في التوصيل: ‏${f1((3.7 / BM.rBal) * 1e3, 0)} mA باستمرار في مقاومتها ${BM.rBal} Ω. في الراحة تفرغ الخلية ${BM.stuckCell + 1} في نحو ${f1(v.hStuck, 0)} h وتنتهي تحت ${BM.uv} V.`,
        `Cell ${BM.stuckCell + 1} balancing MOSFET stuck on: ${f1((3.7 / BM.rBal) * 1e3, 0)} mA permanently through its ${BM.rBal} Ω resistor. At rest, cell ${BM.stuckCell + 1} empties in ≈ ${f1(v.hStuck, 0)} h and ends below ${BM.uv} V.`
      )
    );
  const warning = warns.length ? { fr: warns.map((x) => x.fr).join(' '), ar: warns.map((x) => x.ar).join(' '), en: warns.map((x) => x.en).join(' ') } : undefined;
  const st: Record<BmMode, BiText> = {
    full: bi(
      `Charge terminée en ${fmtT(v.tEnd)} : le courant est tombé à C/20 (${BM.iTerm} A) sous ${f1(v.vPackMax, 1)} V. Cellules de ${f1(Math.min(...v.vEnd), 3)} à ${f1(Math.max(...v.vEnd), 3)} V, ${f1(v.ah, 2)} Ah stockés.`,
      `اكتمل الشحن في ${fmtT(v.tEnd)}: انخفض التيار إلى C/20 ‏(${BM.iTerm} A) تحت ${f1(v.vPackMax, 1)} V. الخلايا من ${f1(Math.min(...v.vEnd), 3)} إلى ${f1(Math.max(...v.vEnd), 3)} V، ‏${f1(v.ah, 2)} Ah مخزّنة.`,
      `Charge complete in ${fmtT(v.tEnd)}: current fell to C/20 (${BM.iTerm} A) at ${f1(v.vPackMax, 1)} V. Cells from ${f1(Math.min(...v.vEnd), 3)} to ${f1(Math.max(...v.vEnd), 3)} V, ${f1(v.ah, 2)} Ah stored.`
    ),
    ov: bi(
      `Surtension : la cellule ${c} atteint ${f1(v.vTrip, 3)} V > ${BM.ov} V après ${fmtT(v.tEnd)}. L’AFE ouvre le MOSFET CHG alors que la cellule la plus basse n’est qu’à ${f1(Math.min(...v.vEnd), 3)} V : ${f1(v.ah, 2)} Ah stockés seulement.`,
      `فرط الجهد: تبلغ الخلية ${c} ‏${f1(v.vTrip, 3)} V > ${BM.ov} V بعد ${fmtT(v.tEnd)}. يفتح AFE ترانزستور CHG والخلية الأدنى عند ${f1(Math.min(...v.vEnd), 3)} V فقط: ‏${f1(v.ah, 2)} Ah مخزّنة فقط.`,
      `Overvoltage: cell ${c} reaches ${f1(v.vTrip, 3)} V > ${BM.ov} V after ${fmtT(v.tEnd)}. The AFE opens the CHG MOSFET while the lowest cell is only at ${f1(Math.min(...v.vEnd), 3)} V: only ${f1(v.ah, 2)} Ah stored.`
    ),
    uv: bi(
      `Sous-tension : la cellule ${c} tombe à ${f1(v.vTrip, 3)} V < ${BM.uv} V sous ${p.op === 'charge' ? '' : `${f1(p.iLoad, 1)} A `}après ${fmtT(v.tEnd)}. L’AFE ouvre le MOSFET DSG : ${f1(v.ah, 2)} Ah fournis (${f1(v.use * 100, 0)} % de la capacité nominale), ${f1(v.wh, 1)} Wh.`,
      `انخفاض الجهد: تنزل الخلية ${c} إلى ${f1(v.vTrip, 3)} V < ${BM.uv} V ${p.op === 'charge' ? '' : `تحت ${f1(p.iLoad, 1)} A `}بعد ${fmtT(v.tEnd)}. يفتح AFE ترانزستور DSG: ‏${f1(v.ah, 2)} Ah مقدَّمة (${f1(v.use * 100, 0)} % من السعة الاسمية)، ‏${f1(v.wh, 1)} Wh.`,
      `Undervoltage: cell ${c} drops to ${f1(v.vTrip, 3)} V < ${BM.uv} V ${p.op === 'charge' ? '' : `at ${f1(p.iLoad, 1)} A `}after ${fmtT(v.tEnd)}. The AFE opens the DSG MOSFET: ${f1(v.ah, 2)} Ah delivered (${f1(v.use * 100, 0)} % of rated capacity), ${f1(v.wh, 1)} Wh.`
    ),
    ocd: bi(
      `Surintensité de décharge : ${f1(p.iLoad, 1)} A ≥ ${BM.ocd} A (${f1(p.iLoad * BM.rShunt * 1e3, 0)} mV sur le shunt de 1 mΩ). Le MOSFET DSG s’ouvre après quelques centaines de ms.`,
      `فرط تيار التفريغ: ‏${f1(p.iLoad, 1)} A ≥ ${BM.ocd} A ‏(${f1(p.iLoad * BM.rShunt * 1e3, 0)} mV على مقاومة القياس 1 mΩ). ينفتح ترانزستور DSG بعد بضع مئات من ms.`,
      `Discharge overcurrent: ${f1(p.iLoad, 1)} A ≥ ${BM.ocd} A (${f1(p.iLoad * BM.rShunt * 1e3, 0)} mV across the 1 mΩ shunt). The DSG MOSFET opens after a few hundred ms.`
    ),
    scd: bi(
      `Court-circuit : ${f1(p.iLoad, 0)} A ≥ ${BM.scd} A. Le MOSFET DSG s’ouvre en ≈ 200 µs, avant que les cellules ou les pistes ne souffrent.`,
      `قصر: ‏${f1(p.iLoad, 0)} A ≥ ${BM.scd} A. ينفتح ترانزستور DSG في نحو 200 µs قبل أن تتضرّر الخلايا أو المسارات.`,
      `Short circuit: ${f1(p.iLoad, 0)} A ≥ ${BM.scd} A. The DSG MOSFET opens in ≈ 200 µs, before the cells or traces suffer.`
    ),
    fuse: bi(
      `Protection secondaire : la cellule ${c} a dépassé ${BM.fuseV} V (${f1(v.vTrip, 3)} V) car le MOSFET CHG ne coupait plus. Le fusible commandé a sauté : le pack est hors service, mais la cellule n’est pas partie en emballement thermique.`,
      `الحماية الثانوية: تجاوزت الخلية ${c} ‏${BM.fuseV} V ‏(${f1(v.vTrip, 3)} V) لأن ترانزستور CHG لم يعد يقطع. انصهر المصهر المتحكَّم فيه: الحزمة معطّلة، لكن الخلية لم تنفلت حرارياً.`,
      `Secondary protection: cell ${c} exceeded ${BM.fuseV} V (${f1(v.vTrip, 3)} V) because the CHG MOSFET no longer opened. The controlled fuse has blown: the pack is out of service, but the cell did not go into thermal runaway.`
    ),
    timeout: bi(
      `Fin de l’essai après ${fmtT(v.tEnd)} sans déclenchement : ${f1(v.ah, 2)} Ah, cellules de ${f1(Math.min(...v.vEnd), 3)} à ${f1(Math.max(...v.vEnd), 3)} V.`,
      `نهاية التجربة بعد ${fmtT(v.tEnd)} دون تفعيل حماية: ‏${f1(v.ah, 2)} Ah، الخلايا من ${f1(Math.min(...v.vEnd), 3)} إلى ${f1(Math.max(...v.vEnd), 3)} V.`,
      `Test ended after ${fmtT(v.tEnd)} without a trip: ${f1(v.ah, 2)} Ah, cells from ${f1(Math.min(...v.vEnd), 3)} to ${f1(Math.max(...v.vEnd), 3)} V.`
    ),
  };
  return { status: st[mode], warning };
}

const CELL_COL = ['#f43f5e', '#0ea5e9', '#10b981', '#f59e0b'];

function buildPlot(p: BmSimParams, v: BmValues, W: BmWave, mode: BmMode): ScopePlot {
  const time = bi('Temps', 'الزمن', 'Time');
  const tEnd = Math.max(1, W.t[W.t.length - 1] ?? 1);
  const pts = (ys: number[]) => W.t.map((t, k) => [t, ys[k]] as [number, number]);
  if (p.probe === 'ocv') {
    const curve: [number, number][] = [];
    for (let k = 0; k <= 100; k++) curve.push([k, ocv(k / 100)]);
    return {
      title: bi('Tension à vide d’une cellule NMC selon l’état de charge, et position finale de chaque cellule', 'جهد الفراغ لخلية NMC بدلالة حالة الشحن، والموضع النهائي لكلّ خلية', 'Open-circuit voltage of an NMC cell versus state of charge, and final position of each cell'),
      xLabel: bi('État de charge', 'حالة الشحن', 'State of charge'),
      xUnit: '%',
      traces: [
        { label: 'OCV', color: '#8b5cf6', unit: 'V', points: curve },
        ...v.s1.map((x, k) => ({ label: `C${k + 1}`, color: CELL_COL[k], unit: 'V', points: [[clamp(x * 100, 0, 110), 3.0], [clamp(x * 100, 0, 110), ocv(x)]] as [number, number][], dashed: true })),
      ],
    };
  }
  if (p.probe === 'balance') {
    const spread: [number, number][] = W.t.map((t, k) => [t, (Math.max(...W.v.map((c) => c[k])) - Math.min(...W.v.map((c) => c[k]))) * 1e3]);
    return {
      title: bi('Équilibrage : courant de décharge de chaque cellule (mA) et écart de tension', 'الموازنة: تيار تفريغ كلّ خلية (mA) والفارق في الجهد', 'Balancing: bleed current of each cell (mA) and voltage spread'),
      xLabel: time,
      xUnit: 'min',
      traces: [...W.ib.map((a, k) => ({ label: `I_bal${k + 1}`, color: CELL_COL[k], unit: 'mA', points: pts(a) })), { label: 'ΔV', color: '#8b5cf6', unit: 'mV', points: spread, dashed: true }],
    };
  }
  if (p.probe === 'pack') {
    return {
      title: bi('Pack : tension aux bornes et courant (positif en charge)', 'الحزمة: الجهد على الأطراف والتيار (موجب في الشحن)', 'Pack: terminal voltage and current (positive when charging)'),
      xLabel: time,
      xUnit: 'min',
      traces: [
        { label: 'V_pack', color: '#0ea5e9', unit: 'V', points: mode === 'ocd' || mode === 'scd' ? [[0, v.vPackEnd], [1, v.vPackEnd]] : pts(W.vp) },
        { label: 'I_pack', color: '#f59e0b', unit: 'A', points: mode === 'ocd' || mode === 'scd' ? [[0, 0], [1, 0]] : pts(W.ip) },
      ],
    };
  }
  return {
    title: bi(`Tension de chaque cellule (${v.n}S) et seuils de protection`, `جهد كلّ خلية (${v.n}S) وعتبات الحماية`, `Voltage of each cell (${v.n}S) and protection thresholds`),
    xLabel: time,
    xUnit: 'min',
    traces: [
      ...W.v.map((a, k) => ({ label: `C${k + 1}`, color: CELL_COL[k], unit: 'V', points: pts(a) })),
      { label: 'OV', color: '#e11d48', unit: 'V', points: [[0, BM.ov], [tEnd, BM.ov]], dashed: true },
      { label: 'UV', color: '#64748b', unit: 'V', points: [[0, BM.uv], [tEnd, BM.uv]], dashed: true },
    ],
  };
}

export function buildBmReport(p: BmSimParams, sim: BmSimReadout, lang: Lang): VoltageCalcReport {
  const v = sim.v;
  const L = (fr: string, ar: string, en: string) => ({ fr, ar, en })[lang];
  return {
    headerTitle: L('Calculs : BMS Li-ion', 'الحسابات: BMS ليثيوم أيون', 'Calculations: Li-ion BMS'),
    summaryEquation: `${v.n}S · ${p.op === 'charge' ? `${L('charge', 'شحن', 'charge')} ${f1(p.iChg, 1)} A` : `${L('décharge', 'تفريغ', 'discharge')} ${f1(p.iLoad, 1)} A`} · SoC₀ ${(p.soc0 * 100).toFixed(0)} % · ΔSoC ${(p.dSoc * 100).toFixed(0)} %`,
    steps: [
      { label: L('Tensions du pack', 'جهود الحزمة', 'Pack voltages'), formula: 'V = n·V_cellule', substitution: `${v.n} × (2,8 / 3,7 / 4,2 V)`, result: `${f1(v.vPackMin, 1)} / ${f1(v.vPackNom, 1)} / ${f1(v.vPackMax, 1)} V`, tone: 'sky' },
      { label: L('Énergie nominale', 'الطاقة الاسمية', 'Rated energy'), formula: 'E = n·3,7 V·C', substitution: `${v.n} × 3,7 × ${BM.cap}`, result: `${f1(v.n * 3.7 * BM.cap, 1)} Wh`, tone: 'amber' },
      { label: L('Seuil de court-circuit', 'عتبة القصر', 'Short-circuit threshold'), formula: 'V_shunt = I·R_shunt', substitution: `${BM.scd} A × 1 mΩ`, result: `${(BM.scd * BM.rShunt * 1e3).toFixed(0)} mV`, tone: 'rose' },
      { label: L('Courant d’équilibrage', 'تيار الموازنة', 'Balancing current'), formula: 'I_bal = V_cell / R_bal', substitution: `4,1 V / ${BM.rBal} Ω`, result: `${((4.1 / BM.rBal) * 1e3).toFixed(0)} mA · ${f1((4.1 * 4.1) / BM.rBal, 2)} W`, tone: 'amber' },
      { label: L('Temps pour rattraper ΔSoC', 'زمن تدارك ΔSoC', 'Time to recover ΔSoC'), formula: 't = ΔSoC·C / I_bal', substitution: `${(p.dSoc * 100).toFixed(0)} % × ${BM.cap} Ah / ${((4.1 / BM.rBal) * 1e3).toFixed(0)} mA`, result: `${f1(v.balHours, 1)} h`, tone: 'emerald' },
      { label: L('Pertes des MOSFET', 'ضياعات MOSFET', 'MOSFET losses'), formula: 'P = I²·2R_DS(on)', substitution: `${f1(p.op === 'charge' ? v.iPack0 : p.iLoad, 1)}² × 4 mΩ`, result: v.pFet < 1 ? `${(v.pFet * 1e3).toFixed(0)} mW` : `${f1(v.pFet, 2)} W`, tone: 'sky' },
    ],
  };
}
