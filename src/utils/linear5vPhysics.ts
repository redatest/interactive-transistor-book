import { BiText, Lang } from '../types';
import { ScopePlot } from './inductorPhysics';
import { VoltageCalcReport } from './voltageCalculations';

export type LnProbe = 'ac' | 'rect' | 'reg' | 'thermal';
export type LnFault = 'none' | 'diode-open' | 'c1-dry' | 'no-heatsink';
export type LnMode = 'ok' | 'dropout' | 'thermal' | 'fault';

export interface LnSimParams {
  vac: number;      // Tension secteur efficace (V~), 190..250
  c1: number;       // Condensateur réservoir (F), 100e-6..4700e-6
  iOut: number;     // Courant de charge (A), 0.05..1.2
  rth: number;      // Résistance thermique jonction-ambiant R_th,JA (K/W), 10..65
  fault: LnFault;
  probe: LnProbe;
  chapterId: number;
  exampleId?: string;
}

export const LN = {
  fMains: 50,
  nTurns: 220 / 10.1, // 220 V~ -> ~10,1 V~ à vide (~9 V~ en charge)
  rSec: 0.75,         // Résistance équivalente secondaire (Ω)
  pCore: 0.35,        // Pertes fer à vide (W)
  vf: 0.7,            // Chute directe d'une diode 1N4007 (V)
  esrNom: 0.15,       // ESR d'un condensateur sain (Ω)
  esrDry: 4.5,        // ESR d'un condensateur sec (Ω)
  cDry: 20e-6,        // Capacité d'un condensateur sec (F)
  vReg: 5.0,          // Tension nominale LM7805 (V)
  vDrop: 2.0,         // Tension de déchet dropout LM7805 (V)
  iQ: 0.005,          // Courant de repos LM7805 (A)
  tAmb: 25,           // Température ambiante (°C)
  tJmax: 125,         // Limite thermique jonction (°C)
  rthBare: 65,        // TO-220 nu sans radiateur (K/W)
  iLed: 0.009,        // LED témoin + 330 Ω (~9 mA)
};

export interface LnCard {
  label: BiText;
  value: string;
  tone: 'orange' | 'rose' | 'amber' | 'sky' | 'emerald' | 'indigo' | 'stone';
}

export interface LnWave {
  t: number[];       // ms (0..40)
  vPriScaled: number[]; // v_pri / 20 (V) pour superposer au secondaire
  vSec: number[];    // V
  vRect: number[];   // V (redressé nu)
  vBus: number[];    // V (aux bornes de C1)
  vOut: number[];    // V (sortie LM7805)
}

export interface LnValues {
  vSecRms: number;
  vSecPk: number;
  fRect: number;
  cEff: number;
  esrEff: number;
  rthEff: number;
  vBusMin: number;
  vBusMax: number;
  vBusAvg: number;
  dVbus: number;
  dVapprox: number;
  vOutAvg: number;
  dVout: number;
  iSecRms: number;
  iPeakDiode: number;
  pOut: number;
  pReg: number;
  pBridge: number;
  pTrafo: number;
  pIn: number;
  eta: number;
  tJraw: number;
  tJ: number;
  headroom: number; // vBusMin - (5 + 2)
  dropout: boolean;
  thermalTrip: boolean;
}

export interface LnSimReadout {
  mode: LnMode;
  v: LnValues;
  wave: LnWave;
  plot: ScopePlot;
  cards: LnCard[];
  status: BiText;
  warning: BiText | null;
}

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });
const f1 = (v: number, d = 1) => v.toFixed(d).replace('.', ',');

export function createDefaultLnParams(o: Partial<LnSimParams> = {}): LnSimParams {
  return {
    vac: 220,
    c1: 2200e-6,
    iOut: 0.5,
    rth: 18,
    fault: 'none',
    probe: 'rect',
    chapterId: 1,
    ...o,
  };
}

/** Simulation numérique implicite stable sur 5 cycles secteur (100 ms), retourne les 2 derniers (40 ms). */
function simulateWave(p: LnSimParams) {
  const cEff = p.fault === 'c1-dry' ? LN.cDry : p.c1;
  const esrEff = p.fault === 'c1-dry' ? LN.esrDry : LN.esrNom;
  const rthEff = p.fault === 'no-heatsink' ? LN.rthBare : p.rth;
  const halfWave = p.fault === 'diode-open';
  const fRect = halfWave ? LN.fMains : 2 * LN.fMains;

  const vSecRms = p.vac / LN.nTurns;
  const vSecPk = vSecRms * Math.SQRT2;
  const iLoad = p.iOut + LN.iQ + LN.iLed;
  const omega = 2 * Math.PI * LN.fMains;

  const dt = 2e-5; // 20 µs
  const totalT = 0.1; // 5 cycles de 20 ms
  const saveFrom = 0.06; // 2 derniers cycles (40 ms)
  const steps = Math.round(totalT / dt);
  const saveEvery = 5; // 1 point tous les 0,1 ms -> 400 points
  const rTot = LN.rSec + esrEff;
  const g = 1 / rTot;
  const vd2 = 2 * LN.vf;

  let vC = Math.max(0, vSecPk - vd2 - 1);
  let vBusMin = Infinity;
  let vBusMax = -Infinity;
  let vBusSum = 0;
  let vOutSum = 0;
  let vOutMin = Infinity;
  let vOutMax = -Infinity;
  let iSecSqSum = 0;
  let iPeakDiode = 0;
  let iLoadSum = 0;
  let nStat = 0;

  const tArr: number[] = [];
  const vPriArr: number[] = [];
  const vSecArr: number[] = [];
  const vRectArr: number[] = [];
  const vBusArr: number[] = [];
  const vOutArr: number[] = [];

  for (let k = 0; k <= steps; k++) {
    const t = k * dt;
    const vPri = p.vac * Math.SQRT2 * Math.sin(omega * t);
    const vSec = vSecPk * Math.sin(omega * t);
    const vAbs = halfWave ? Math.max(0, vSec) : Math.abs(vSec);
    const vRect = Math.max(0, vAbs - vd2);

    // Condition exacte de conduction des diodes du pont avec ESR en série avec C1
    const cond = vRect - vC + iLoad * esrEff;
    let iD = 0;
    let vBus = vC;
    if (cond > 0) {
      const a = dt / cEff;
      const vCnext = (vC + a * (g * vRect - iLoad)) / (1 + a * g);
      iD = Math.max(0, (vRect - vCnext + iLoad * esrEff) * g);
      vBus = vCnext + (iD - iLoad) * esrEff;
      vC = Math.max(0, vCnext);
    } else {
      vC = Math.max(0, vC - (dt / cEff) * iLoad);
      vBus = Math.max(0, vC - iLoad * esrEff);
    }
    vBus = Math.max(0, vBus);

    // Tension sortie brute (avant éventuelle coupure thermique)
    const vOutRaw = Math.max(0, Math.min(LN.vReg, vBus - LN.vDrop));

    if (t >= saveFrom) {
      nStat++;
      vBusMin = Math.min(vBusMin, vBus);
      vBusMax = Math.max(vBusMax, vBus);
      vBusSum += vBus;
      vOutSum += vOutRaw;
      vOutMin = Math.min(vOutMin, vOutRaw);
      vOutMax = Math.max(vOutMax, vOutRaw);
      iSecSqSum += iD * iD;
      iPeakDiode = Math.max(iPeakDiode, iD);
      iLoadSum += iD;

      if (k % saveEvery === 0) {
        tArr.push((t - saveFrom) * 1e3);
        vPriArr.push(vPri / 20);
        vSecArr.push(vSec);
        vRectArr.push(vRect);
        vBusArr.push(vBus);
        vOutArr.push(vOutRaw);
      }
    }
  }

  const vBusAvg = vBusSum / Math.max(1, nStat);
  const vOutRawAvg = vOutSum / Math.max(1, nStat);
  const iSecRms = Math.sqrt(iSecSqSum / Math.max(1, nStat));
  const iDcAvg = iLoadSum / Math.max(1, nStat);

  const pReg = Math.max(0, (vBusAvg - vOutRawAvg) * p.iOut + vBusAvg * (LN.iQ + LN.iLed));
  const tJraw = LN.tAmb + pReg * rthEff;
  const thermalTrip = tJraw > LN.tJmax;

  // En coupure thermique, le LM7805 hache sa sortie (mode sécurité cyclique)
  const vOutFinal = thermalTrip
    ? vOutArr.map((v, idx) => ((idx % 120) < 42 ? v : 0))
    : vOutArr;
  const vOutAvg = thermalTrip ? vOutRawAvg * 0.35 : vOutRawAvg;
  const dVout = thermalTrip ? vOutMax : Math.max(0, vOutMax - vOutMin);
  const tJ = thermalTrip ? Math.min(LN.tJmax + 8, tJraw) : tJraw;

  const pOut = vOutAvg * p.iOut;
  const pRegEff = thermalTrip ? Math.max(0, (LN.tJmax - LN.tAmb) / rthEff) : pReg;
  const pBridge = vd2 * iDcAvg;
  const pTrafo = iSecRms * iSecRms * LN.rSec + LN.pCore * (p.vac / 220) ** 2;
  const pIn = Math.max(0.01, pOut + pRegEff + pBridge + pTrafo);
  const eta = Math.max(0, Math.min(1, pOut / pIn));
  const dVbus = Math.max(0, vBusMax - vBusMin);
  const dVapprox = iLoad / (fRect * cEff);
  const headroom = vBusMin - (LN.vReg + LN.vDrop);
  const dropout = vBusMin < LN.vReg + LN.vDrop;

  return {
    v: {
      vSecRms,
      vSecPk,
      fRect,
      cEff,
      esrEff,
      rthEff,
      vBusMin,
      vBusMax,
      vBusAvg,
      dVbus,
      dVapprox,
      vOutAvg,
      dVout,
      iSecRms,
      iPeakDiode,
      pOut,
      pReg: pRegEff,
      pBridge,
      pTrafo,
      pIn,
      eta,
      tJraw,
      tJ,
      headroom,
      dropout,
      thermalTrip,
    } satisfies LnValues,
    wave: {
      t: tArr,
      vPriScaled: vPriArr,
      vSec: vSecArr,
      vRect: vRectArr,
      vBus: vBusArr,
      vOut: vOutFinal,
    } satisfies LnWave,
  };
}

/** Courbe thermique T_j(I) et puissance dissipée P_7805(I) pour la sonde 'thermal'. */
function buildThermalSweep(p: LnSimParams, v: LnValues) {
  const iPts: [number, number][] = [];
  const tPts: [number, number][] = [];
  const pPts: [number, number][] = [];
  const cEff = p.fault === 'c1-dry' ? LN.cDry : p.c1;
  const halfWave = p.fault === 'diode-open';
  const fRect = halfWave ? LN.fMains : 2 * LN.fMains;

  for (let i = 0.05; i <= 1.201; i += 0.05) {
    const iLoad = i + LN.iQ + LN.iLed;
    const dV = Math.min(8, iLoad / (fRect * cEff));
    const vBusEst = Math.max(LN.vReg, v.vSecPk - 2 * LN.vf - iLoad * LN.rSec - dV / 2);
    const pD = Math.max(0, (vBusEst - LN.vReg) * i + vBusEst * (LN.iQ + LN.iLed));
    const tJ = Math.min(200, LN.tAmb + pD * v.rthEff);
    iPts.push([+i.toFixed(2), +(tJ).toFixed(1)]);
    pPts.push([+i.toFixed(2), +pD.toFixed(2)]);
    tPts.push([+i.toFixed(2), LN.tJmax]);
  }
  return { iPts, tPts, pPts };
}

function buildPlot(p: LnSimParams, v: LnValues, w: LnWave): ScopePlot {
  const pair = (ys: number[]) => w.t.map((t, k) => [t, ys[k]] as [number, number]);
  if (p.probe === 'ac') {
    return {
      title: bi(
        'Transformateur 50 Hz : primaire (÷20) et secondaire',
        'محوّل 50 Hz: الابتدائي (÷20) والثانوي',
        '50 Hz transformer: primary (÷20) and secondary'
      ),
      xLabel: bi('Temps', 'الزمن', 'Time'),
      xUnit: 'ms',
      traces: [
        { label: 'v_sec', color: '#0284c7', unit: 'V', points: pair(w.vSec) },
        { label: 'v_pri / 20', color: '#f59e0b', unit: 'V', points: pair(w.vPriScaled), dashed: true },
      ],
    };
  }
  if (p.probe === 'rect') {
    return {
      title: bi(
        `Redressement ${v.fRect} Hz et filtrage C₁ : ondulation ${f1(v.dVbus, 2)} V`,
        `تقويم ${v.fRect} Hz وترشيح C₁: التموّج ${f1(v.dVbus, 2)} V`,
        `${v.fRect} Hz rectification & C₁ filtering: ripple ${v.dVbus.toFixed(2)} V`
      ),
      xLabel: bi('Temps', 'الزمن', 'Time'),
      xUnit: 'ms',
      traces: [
        { label: 'V_C1', color: '#0ea5e9', unit: 'V', points: pair(w.vBus) },
        { label: 'V_redr', color: '#94a3b8', unit: 'V', points: pair(w.vRect), dashed: true },
        { label: '7 V (seuil)', color: '#ef4444', unit: 'V', points: [[0, 7], [40, 7]], dashed: true },
      ],
    };
  }
  if (p.probe === 'thermal') {
    const sw = buildThermalSweep(p, v);
    return {
      title: bi(
        `Échauffement du LM7805 selon le courant (R_th = ${Math.round(v.rthEff)} K/W)`,
        `تسخين LM7805 حسب التيار (R_th = ${Math.round(v.rthEff)} K/W)`,
        `LM7805 heating versus load current (R_th = ${Math.round(v.rthEff)} K/W)`
      ),
      xLabel: bi('Courant de charge', 'تيار الحمل', 'Load current'),
      xUnit: 'A',
      traces: [
        { label: 'T_j', color: '#f97316', unit: '°C', points: sw.iPts },
        { label: 'P_7805', color: '#0ea5e9', unit: 'W', points: sw.pPts },
        { label: '125 °C max', color: '#ef4444', unit: '°C', points: sw.tPts, dashed: true },
      ],
    };
  }
  return {
    title: bi(
      'Régulateur LM7805 : entrée filtrée vs sortie régulée 5 V',
      'منظّم LM7805: الدخل المرشّح مقابل الخرج المنظّم 5 V',
      'LM7805 regulator: filtered input vs regulated 5 V output'
    ),
    xLabel: bi('Temps', 'الزمن', 'Time'),
    xUnit: 'ms',
    traces: [
      { label: 'V_in (C₁)', color: '#f59e0b', unit: 'V', points: pair(w.vBus), dashed: true },
      { label: 'V_out (5 V)', color: '#10b981', unit: 'V', points: pair(w.vOut) },
      { label: '7 V (seuil)', color: '#ef4444', unit: 'V', points: [[0, 7], [40, 7]], dashed: true },
    ],
  };
}

export function computeLnSimulation(p: LnSimParams): LnSimReadout {
  const { v, wave } = simulateWave(p);
  const mode: LnMode = v.thermalTrip ? 'thermal' : p.fault !== 'none' ? 'fault' : v.dropout ? 'dropout' : 'ok';
  const plot = buildPlot(p, v, wave);

  const cards: LnCard[] = [
    { label: bi('Secondaire (eff.)', 'الثانوي (فعّال)', 'Secondary (RMS)'), value: `${f1(v.vSecRms, 2)} V~`, tone: 'sky' },
    { label: bi('Tension C₁ moy.', 'متوسط جهد C₁', 'Avg C₁ voltage'), value: `${f1(v.vBusAvg, 2)} V`, tone: 'amber' },
    { label: bi('Ondulation ΔV', 'التموّج ΔV', 'Ripple ΔV'), value: `${f1(v.dVbus, 2)} V`, tone: v.dVbus > 2.5 ? 'rose' : 'indigo' },
    { label: bi('Sortie 5 V moy.', 'متوسط الخرج 5 V', 'Avg 5 V output'), value: `${f1(v.vOutAvg, 2)} V`, tone: v.thermalTrip || v.dropout ? 'rose' : 'emerald' },
    { label: bi('Marge dropout', 'هامش الهبوط', 'Dropout margin'), value: `${v.headroom >= 0 ? '+' : ''}${f1(v.headroom, 2)} V`, tone: v.headroom < 0 ? 'rose' : v.headroom < 1 ? 'amber' : 'emerald' },
    { label: bi('Pertes LM7805', 'ضياعات LM7805', 'LM7805 loss'), value: `${f1(v.pReg, 2)} W`, tone: v.pReg > 4.5 ? 'orange' : 'amber' },
    { label: bi('Jonction T_j', 'حرارة الوصلة T_j', 'Junction T_j'), value: `${Math.round(v.tJ)} °C`, tone: v.thermalTrip ? 'rose' : v.tJ > 100 ? 'orange' : 'sky' },
    { label: bi('Rendement η', 'المردود η', 'Efficiency η'), value: `${Math.round(v.eta * 100)} %`, tone: v.eta < 0.3 ? 'orange' : 'emerald' },
  ];

  let status: BiText;
  if (v.thermalTrip) {
    status = bi(
      `Protection thermique active : T_j atteint ${Math.round(v.tJraw)} °C (> 125 °C) pour ${f1(p.iOut, 2)} A. Le LM7805 hache sa sortie 5 V pour se sauver.`,
      `الحماية الحرارية نشطة: تصل T_j إلى ${Math.round(v.tJraw)} °C (> 125 °C) عند ${f1(p.iOut, 2)} A. يقطّع LM7805 الخرج 5 V لحماية نفسه.`,
      `Thermal shutdown active: T_j reaches ${Math.round(v.tJraw)} °C (> 125 °C) at ${p.iOut.toFixed(2)} A. The LM7805 chops its 5 V output to protect itself.`
    );
  } else if (v.dropout) {
    status = bi(
      `Décrochage du LM7805 : le creux sur C₁ descend à ${f1(v.vBusMin, 2)} V (< 7,0 V). Une ondulation de ${f1(v.dVout, 2)} V traverse la sortie 5 V.`,
      `خروج LM7805 من التنظيم: يهبط قاع C₁ إلى ${f1(v.vBusMin, 2)} V (< 7,0 V). يعبر تموّج ${f1(v.dVout, 2)} V إلى خرج 5 V.`,
      `LM7805 in dropout: the trough on C₁ dips to ${v.vBusMin.toFixed(2)} V (< 7.0 V). A ${v.dVout.toFixed(2)} V ripple leaks onto the 5 V output.`
    );
  } else {
    status = bi(
      `Régulation normale : sortie stable à 5,00 V (marge +${f1(v.headroom, 2)} V). Le LM7805 dissipe ${f1(v.pReg, 2)} W (${Math.round(v.tJ)} °C) pour un rendement global de ${Math.round(v.eta * 100)} %.`,
      `تنظيم سليم: خرج مستقر عند 5,00 V (هامش +${f1(v.headroom, 2)} V). يبدّد LM7805 قدرة ${f1(v.pReg, 2)} W (${Math.round(v.tJ)} °C) بمردود إجمالي ${Math.round(v.eta * 100)} %.`,
      `Normal regulation: steady 5.00 V output (+${v.headroom.toFixed(2)} V margin). LM7805 dissipates ${v.pReg.toFixed(2)} W (${Math.round(v.tJ)} °C) at ${Math.round(v.eta * 100)}% overall efficiency.`
    );
  }

  let warning: BiText | null = null;
  if (p.fault === 'diode-open') {
    warning = bi(
      'Panne active : une diode du pont est coupée. Le redressement passe en simple alternance 50 Hz, l’ondulation ΔV double et C₁ doit tenir deux fois plus longtemps entre deux recharges.',
      'عطل نشط: أحد دايودات القنطرة مقطوع. يصبح التقويم نصف موجي 50 Hz ويتضاعف التموّج ΔV ويجب أن يصمد C₁ ضعف المدة بين كل شحنتين.',
      'Active fault: one bridge diode is open. Rectification drops to 50 Hz half-wave, ripple ΔV doubles, and C₁ must hold up twice as long between recharge pulses.'
    );
  } else if (p.fault === 'c1-dry') {
    warning = bi(
      'Panne active : condensateur C₁ sec (20 µF / ESR 4,5 Ω). L’énergie stockée est insuffisante : la tension s’effondre à 100 Hz et le 5 V présente un fort ronflement.',
      'عطل نشط: المكثّف C₁ جاف (20 µF / ESR 4,5 Ω). الطاقة المخزّنة غير كافية: ينهار الجهد عند 100 Hz ويظهر طنين قوي على 5 V.',
      'Active fault: dried-out C₁ capacitor (20 µF / 4.5 Ω ESR). Stored energy is far too low: voltage collapses at 100 Hz and heavy hum rides on the 5 V rail.'
    );
  } else if (p.fault === 'no-heatsink') {
    warning = bi(
      'Panne active : radiateur absent (R_th = 65 K/W). Même un courant modeste suffit à porter le LM7805 à 125 °C et à déclencher sa mise en sécurité thermique.',
      'عطل نشط: المبدّد الحراري غائب (R_th = 65 K/W). يكفي تيار متوسط لرفع حرارة LM7805 إلى 125 °C وتفعيل الحماية الحرارية.',
      'Active fault: missing heatsink (R_th = 65 K/W). Even a modest load drives the LM7805 past 125 °C into thermal shutdown.'
    );
  } else if (v.tJ > 105) {
    warning = bi(
      'Attention thermique : la jonction approche 125 °C. Utilisez un radiateur plus grand (R_th plus faible) ou réduisez la tension d’entrée / le courant.',
      'تنبيه حراري: تقترب الوصلة من 125 °C. استخدم مبدّداً أكبر (R_th أقل) أو اخفض جهد الدخل أو التيار.',
      'Thermal warning: junction approaches 125 °C. Fit a larger heatsink (lower R_th) or reduce input voltage / load current.'
    );
  }

  return { mode, v, wave, plot, cards, status, warning };
}

export function buildLnReport(p: LnSimParams, sim: LnSimReadout, lang: Lang): VoltageCalcReport {
  const v = sim.v;
  const L = (fr: string, ar: string, en: string) => ({ fr, ar, en })[lang];
  return {
    headerTitle: L(
      'Calculs : alimentation linéaire 220 V / 5 V',
      'الحسابات: تغذية خطية 220 V / 5 V',
      'Calculations: 220 V / 5 V linear power supply'
    ),
    summaryEquation: `${p.vac.toFixed(0)} V~ → ${f1(v.vSecRms, 1)} V~ → C₁ ${Math.round(v.cEff * 1e6)} µF → 5,00 V / ${f1(p.iOut, 2)} A`,
    steps: [
      {
        label: L('Secondaire à vide', 'الثانوي عند اللاحمل', 'No-load secondary'),
        formula: 'V_s = V_p / n,  V_s,crête = V_s·√2',
        substitution: `${p.vac.toFixed(0)} / ${f1(LN.nTurns, 1)} = ${f1(v.vSecRms, 2)} V~`,
        result: `${f1(v.vSecPk, 2)} V crête`,
        tone: 'sky',
      },
      {
        label: L('Crête après le pont', 'الذروة بعد القنطرة', 'Peak after bridge'),
        formula: 'V_max ≈ V_s,crête − 2·V_F',
        substitution: `${f1(v.vSecPk, 2)} − 2 × ${f1(LN.vf, 1)}`,
        result: `${f1(v.vBusMax, 2)} V`,
        tone: 'amber',
      },
      {
        label: L('Ondulation estimée', 'التموّج التقديري', 'Estimated ripple'),
        formula: 'ΔV ≈ I / (f_redr · C₁)',
        substitution: `${f1(p.iOut + LN.iQ + LN.iLed, 2)} / (${v.fRect} × ${Math.round(v.cEff * 1e6)} µF)`,
        result: `${f1(v.dVbus, 2)} V`,
        tone: v.dVbus > 2.5 ? 'rose' : 'sky',
      },
      {
        label: L('Marge du LM7805', 'هامش LM7805', 'LM7805 headroom'),
        formula: 'V_min − (V_out + V_do)',
        substitution: `${f1(v.vBusMin, 2)} − (5,00 + 2,00)`,
        result: `${v.headroom >= 0 ? '+' : ''}${f1(v.headroom, 2)} V`,
        tone: v.headroom < 0 ? 'rose' : 'emerald',
      },
      {
        label: L('Puissance dissipée', 'القدرة المبدّدة', 'Dissipated power'),
        formula: 'P_7805 = (V_in,moy − 5)·I_out + V_in,moy·I_q',
        substitution: `(${f1(v.vBusAvg, 2)} − 5) × ${f1(p.iOut, 2)}`,
        result: `${f1(v.pReg, 2)} W`,
        tone: v.pReg > 4.5 ? 'amber' : 'sky',
      },
      {
        label: L('Température de jonction', 'حرارة الوصلة', 'Junction temperature'),
        formula: 'T_j = T_a + P_7805 · R_th,JA',
        substitution: `${LN.tAmb} + ${f1(v.pReg, 2)} × ${Math.round(v.rthEff)}`,
        result: `${Math.round(v.tJ)} °C`,
        tone: v.thermalTrip ? 'rose' : v.tJ > 100 ? 'amber' : 'emerald',
      },
      {
        label: L('Rendement global', 'المردود الإجمالي', 'Overall efficiency'),
        formula: 'η = P_out / P_in',
        substitution: `${f1(v.pOut, 2)} W / ${f1(v.pIn, 2)} W`,
        result: `${Math.round(v.eta * 100)} %`,
        tone: 'emerald',
      },
    ],
  };
}
