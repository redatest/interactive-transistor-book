import { BiText, Lang } from '../types';
import { ScopePlot } from './inductorPhysics';
import { VoltageCalcReport } from './voltageCalculations';

export type MfProbe = 'bus' | 'drain' | 'sec' | 'eff';
export type MfFault = 'none' | 'c1-dry' | 'd3-open' | 'r6-open';
export type MfMode = 'dcm' | 'limit' | 'overvolt' | 'fault';

export interface MfSimParams {
  vac: number;   // Tension secteur efficace (V~), 110..250
  fSw: number;   // Fréquence de découpage (Hz), 35e3..85e3
  c1: number;    // Condensateur HV 400 V (F), 4.7e-6..22e-6
  iOut: number;  // Courant de charge 5 V (A), 0.05..1.2
  fault: MfFault;
  probe: MfProbe;
  chapterId: number;
  exampleId?: string;
}

export const MF = {
  fMains: 50,
  nTurns: 16,          // Rapport primaire/secondaire N_p / N_s
  lPri: 1.6e-3,        // Inductance primaire EE13/EE16 (H)
  vOutNom: 5.0,        // Tension cible 5 V
  vfD3: 0.45,          // Diode Schottky D3 (V)
  c2Out: 470e-6,       // Condensateur sortie vert/or (F)
  esrOut: 0.12,        // ESR de sortie (Ω)
  r6Nom: 1500,         // Résistance de précharge R6 (Ω)
  rDsOn: 4.5,          // R_DS(on) MOSFET interne haute tension (Ω)
  vSpike: 58,          // Pic de surtension inductance de fuite (V)
  vMaxIc: 650,         // Tenue maximale du MOSFET intégré (V)
  c1Dry: 1.0e-6,       // Capacité réduite si C1 sec (F)
};

export interface MfCard {
  label: BiText;
  value: string;
  tone: 'orange' | 'rose' | 'amber' | 'sky' | 'emerald' | 'indigo' | 'stone';
}

export interface MfValues {
  vDcPk: number;
  vDcMin: number;
  vDcAvg: number;
  dVdc: number;
  vRefl: number;
  vOut: number;
  dVout: number;
  iPk: number;
  iSecPk: number;
  duty: number;
  dDemag: number;
  vDsPk: number;
  pOut: number;
  pIn: number;
  pLoss: number;
  pD3: number;
  pR6: number;
  eta: number;
  etaLinear: number;
  c1Eff: number;
  limited: boolean;
}

export interface MfSimReadout {
  mode: MfMode;
  v: MfValues;
  plot: ScopePlot;
  cards: MfCard[];
  status: BiText;
  warning: BiText | null;
}

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });
const f1 = (v: number, d = 1) => v.toFixed(d).replace('.', ',');

export function createDefaultMfParams(o: Partial<MfSimParams> = {}): MfSimParams {
  return {
    vac: 220,
    fSw: 65e3,
    c1: 10e-6,
    iOut: 0.6,
    fault: 'none',
    probe: 'drain',
    chapterId: 1,
    ...o,
  };
}

function solvePoint(vac: number, fSw: number, c1: number, iOut: number, fault: MfFault): MfValues {
  const c1Eff = fault === 'c1-dry' ? MF.c1Dry : c1;
  const d3Open = fault === 'd3-open';
  const r6Open = fault === 'r6-open';

  const vDcPk = Math.max(20, vac * Math.SQRT2 - 1.4); // Pont MB6S/MB10S (2 diodes)
  const pR6Nom = r6Open ? 0 : (MF.vOutNom * MF.vOutNom) / MF.r6Nom;

  // À vide avec R6 coupée, la régulation PSR laisse grimper la tension de sortie vers ~6,8 V
  let vTarget = MF.vOutNom;
  if (r6Open && iOut < 0.15) {
    vTarget = MF.vOutNom + 1.8 * (1 - iOut / 0.15);
  }
  const vRefl = MF.nTurns * (vTarget + MF.vfD3);

  // Estimation itérative de P_in, ondulation bus HV, I_pk et rendement
  let pIn = Math.max(0.4, (vTarget * iOut + pR6Nom) / 0.76);
  let dVdc = 20;
  let vDcMin = vDcPk - 20;
  let vDcAvg = vDcPk - 10;
  let iPk = 0.2;
  let duty = 0.2;
  let dDemag = 0.3;
  let limited = false;
  let vOut = d3Open ? 0 : vTarget;

  for (let it = 0; it < 4; it++) {
    const iBusAvg = pIn / Math.max(80, vDcAvg);
    dVdc = Math.min(vDcPk * 0.72, iBusAvg / (2 * MF.fMains * c1Eff));
    vDcMin = Math.max(40, vDcPk - dVdc);
    vDcAvg = vDcPk - dVdc / 2;

    if (d3Open) {
      // Le contrôleur tente de relancer mais la sortie reste à 0 V
      iPk = 0.12;
      duty = (MF.lPri * iPk * fSw) / Math.max(50, vDcAvg);
      dDemag = 0.18;
      vOut = 0;
      pIn = 0.35;
      break;
    }

    iPk = Math.sqrt((2 * Math.max(0.05, pIn)) / (MF.lPri * fSw));
    duty = (MF.lPri * iPk * fSw) / Math.max(50, vDcAvg);
    dDemag = (MF.lPri * iPk * fSw) / Math.max(20, vRefl);

    // Limite DCM : si D + D_demag dépasse 0,92, la tension de sortie s'effondre
    if (duty + dDemag > 0.92) {
      limited = true;
      const scale = 0.92 / (duty + dDemag);
      iPk *= scale;
      duty *= scale;
      dDemag *= scale;
      const pTransfer = 0.5 * MF.lPri * iPk * iPk * fSw;
      vOut = Math.max(0.8, Math.min(vTarget, (pTransfer * 0.8) / Math.max(0.05, iOut)));
    } else {
      limited = false;
      vOut = vTarget;
    }

    const pOutNow = vOut * iOut;
    const pD3Now = MF.vfD3 * iOut;
    const pR6Now = r6Open ? 0 : (vOut * vOut) / MF.r6Nom;
    const iPriRms = iPk * Math.sqrt(duty / 3);
    const pCond = iPriRms * iPriRms * MF.rDsOn;
    const pSw = 0.5 * vDcAvg * iPk * 12e-9 * fSw + 0.08;
    const pSnub = 0.04 * pOutNow + 0.08;
    pIn = pOutNow + pD3Now + pR6Now + pCond + pSw + pSnub;
  }

  const pOut = d3Open ? 0 : vOut * iOut;
  const pD3 = d3Open ? 0 : MF.vfD3 * iOut;
  const pR6 = d3Open || r6Open ? 0 : (vOut * vOut) / MF.r6Nom;
  const pLoss = Math.max(0, pIn - pOut);
  const eta = pIn > 0 ? Math.max(0, Math.min(1, pOut / pIn)) : 0;
  const etaLinear = Math.max(0.1, Math.min(0.45, vOut / 14.5)); // Référence LM7805 sur 220 V / 9 V
  const vDsPk = vDcPk + vRefl + MF.vSpike;
  const iSecPk = d3Open ? 0 : iPk * MF.nTurns;
  const dVout = d3Open
    ? 0
    : Math.min(1.5, (iOut * duty) / (fSw * MF.c2Out) + (iSecPk * 0.12) * MF.esrOut + (fault === 'c1-dry' ? 0.25 : 0));

  return {
    vDcPk,
    vDcMin,
    vDcAvg,
    dVdc,
    vRefl,
    vOut,
    dVout,
    iPk,
    iSecPk,
    duty,
    dDemag,
    vDsPk,
    pOut,
    pIn,
    pLoss,
    pD3,
    pR6,
    eta,
    etaLinear,
    c1Eff,
    limited,
  };
}

function buildPlot(p: MfSimParams, v: MfValues): ScopePlot {
  if (p.probe === 'bus') {
    const tMs: [number, number][] = [];
    const acPts: [number, number][] = [];
    const dcPts: [number, number][] = [];
    const omega = 2 * Math.PI * MF.fMains;
    for (let k = 0; k <= 200; k++) {
      const ms = (k * 40) / 200;
      const t = ms * 1e-3;
      const vAc = p.vac * Math.SQRT2 * Math.sin(omega * t);
      // Enveloppe simple réaliste de recharge/décharge 100 Hz sur C1 400 V
      const phase = ((t * 100) % 1 + 1) % 1;
      const vAbs = Math.max(0, Math.abs(vAc) - 1.4);
      const vDischarge = v.vDcPk - v.dVdc * phase;
      const vBus = Math.max(vAbs, vDischarge);
      tMs.push([ms, vBus]);
      acPts.push([ms, vAc]);
      dcPts.push([ms, vBus]);
    }
    return {
      title: bi(
        `Entrée 220 V~ redressée AVANT le transfo : bus ${Math.round(v.vDcAvg)} V DC (ΔV = ${Math.round(v.dVdc)} V)`,
        `تقويم 220 V~ قبل المحوّل: خط ${Math.round(v.vDcAvg)} V مستمر`,
        `Mains rectified BEFORE the transformer: ${Math.round(v.vDcAvg)} V DC bus (ΔV = ${Math.round(v.dVdc)} V)`
      ),
      xLabel: bi('Temps', 'الزمن', 'Time'),
      xUnit: 'ms',
      traces: [
        { label: 'V_C1 (400 V)', color: '#0284c7', unit: 'V', points: dcPts },
        { label: 'v_secteur', color: '#f59e0b', unit: 'V', points: acPts, dashed: true },
      ],
    };
  }

  if (p.probe === 'sec') {
    const tUs = (1e6 / p.fSw); // période en µs
    const iPts: [number, number][] = [];
    const vPts: [number, number][] = [];
    const n = 220;
    for (let k = 0; k <= n; k++) {
      const u = (k * 2 * tUs) / n;
      const ph = (u % tUs) / tUs;
      let iD3 = 0;
      if (p.fault !== 'd3-open' && ph >= v.duty && ph < v.duty + v.dDemag) {
        const frac = (ph - v.duty) / Math.max(0.01, v.dDemag);
        iD3 = v.iSecPk * (1 - frac);
      }
      const rip = 0.5 * v.dVout * Math.sin(2 * Math.PI * (ph - 0.15));
      iPts.push([+u.toFixed(2), +iD3.toFixed(2)]);
      vPts.push([+u.toFixed(2), +Math.max(0, v.vOut + rip).toFixed(3)]);
    }
    return {
      title: bi(
        `Sortie secondaire (D3 & C2) à ${(p.fSw / 1e3).toFixed(0)} kHz`,
        `الخرج الثانوي (D3 وC2) عند ${(p.fSw / 1e3).toFixed(0)} kHz`,
        `Secondary output (D3 & C2) at ${(p.fSw / 1e3).toFixed(0)} kHz`
      ),
      xLabel: bi('Temps', 'الزمن', 'Time'),
      xUnit: 'µs',
      traces: [
        { label: 'i_D3', color: '#0284c7', unit: 'A', points: iPts },
        { label: 'V_out (5 V)', color: '#10b981', unit: 'V', points: vPts },
      ],
    };
  }

  if (p.probe === 'eff') {
    const fly: [number, number][] = [];
    const lin: [number, number][] = [];
    for (let i = 0.05; i <= 1.201; i += 0.05) {
      const s = solvePoint(p.vac, p.fSw, p.c1, i, p.fault);
      fly.push([+i.toFixed(2), +(s.eta * 100).toFixed(1)]);
      lin.push([+i.toFixed(2), +(s.etaLinear * 100).toFixed(1)]);
    }
    return {
      title: bi(
        'Rendement : mini-Flyback SMPS vs alimentation linéaire 50 Hz (LM7805)',
        'المردود: Flyback المصغّر مقابل التغذية الخطية 50 Hz',
        'Efficiency: mini-Flyback SMPS vs 50 Hz linear (LM7805)'
      ),
      xLabel: bi('Courant de sortie', 'تيار الخرج', 'Output current'),
      xUnit: 'A',
      traces: [
        { label: 'η Flyback', color: '#10b981', unit: '%', points: fly },
        { label: 'η Linéaire 7805', color: '#f97316', unit: '%', points: lin, dashed: true },
      ],
    };
  }

  // 'drain' : V_DS du MOSFET interne sur 2 périodes de découpage
  const tUs = 1e6 / p.fSw;
  const dsPts: [number, number][] = [];
  const limPts: [number, number][] = [];
  const n = 260;
  for (let k = 0; k <= n; k++) {
    const u = (k * 2 * tUs) / n;
    const ph = (u % tUs) / tUs;
    let vds = v.vDcAvg;
    if (ph < v.duty) {
      vds = 2; // MOSFET passant
    } else if (ph < v.duty + 0.04) {
      const sp = (ph - v.duty) / 0.04;
      vds = v.vDcAvg + v.vRefl + MF.vSpike * Math.sin(Math.PI * sp);
    } else if (ph < v.duty + v.dDemag) {
      vds = v.vDcAvg + v.vRefl; // Plateau réfléchi (transfert vers D3)
    } else {
      const ring = (ph - v.duty - v.dDemag) / Math.max(0.05, 1 - v.duty - v.dDemag);
      vds = v.vDcAvg + v.vRefl * Math.exp(-3.2 * ring) * Math.cos(14 * ring);
    }
    dsPts.push([+u.toFixed(2), +Math.max(0, vds).toFixed(1)]);
    limPts.push([+u.toFixed(2), MF.vMaxIc]);
  }
  return {
    title: bi(
      `Drain U1 (V_DS) à ${(p.fSw / 1e3).toFixed(0)} kHz : pic ${Math.round(v.vDsPk)} V / 650 V`,
      `مصبّ U1 عند ${(p.fSw / 1e3).toFixed(0)} kHz: ذروة ${Math.round(v.vDsPk)} V`,
      `U1 drain (V_DS) at ${(p.fSw / 1e3).toFixed(0)} kHz: ${Math.round(v.vDsPk)} V peak / 650 V`
    ),
    xLabel: bi('Temps', 'الزمن', 'Time'),
    xUnit: 'µs',
    traces: [
      { label: 'V_DS', color: '#8b5cf6', unit: 'V', points: dsPts },
      { label: 'Limite 650 V', color: '#ef4444', unit: 'V', points: limPts, dashed: true },
    ],
  };
}

export function computeMfSimulation(p: MfSimParams): MfSimReadout {
  const v = solvePoint(p.vac, p.fSw, p.c1, p.iOut, p.fault);
  const mode: MfMode = p.fault !== 'none' ? 'fault' : v.vOut > 5.5 ? 'overvolt' : v.limited ? 'limit' : 'dcm';
  const plot = buildPlot(p, v);

  const cards: MfCard[] = [
    { label: bi('Bus 400 V (C1)', 'خط 400 V (C1)', '400 V bus (C1)'), value: `${Math.round(v.vDcAvg)} V`, tone: 'amber' },
    { label: bi('Ondulation HV', 'تموّج HV', 'HV ripple'), value: `${Math.round(v.dVdc)} V`, tone: v.dVdc > 90 ? 'rose' : 'sky' },
    { label: bi('Pic V_DS (U1)', 'ذروة V_DS', 'Peak V_DS'), value: `${Math.round(v.vDsPk)} V`, tone: v.vDsPk > 580 ? 'rose' : 'indigo' },
    { label: bi('Rapport cyclique D', 'نسبة الدور D', 'Duty cycle D'), value: `${Math.round(v.duty * 100)} %`, tone: 'sky' },
    { label: bi('Sortie 5 V (C2)', 'الخرج 5 V', '5 V output'), value: `${f1(v.vOut, 2)} V`, tone: p.fault === 'd3-open' || v.limited || v.vOut > 5.5 ? 'rose' : 'emerald' },
    { label: bi('Ondulation HF', 'التموّج HF', 'HF ripple'), value: `${Math.round(v.dVout * 1e3)} mV`, tone: v.dVout > 0.2 ? 'orange' : 'emerald' },
    { label: bi('Pertes totales', 'الضياعات', 'Total losses'), value: `${f1(v.pLoss, 2)} W`, tone: v.pLoss > 2 ? 'orange' : 'amber' },
    { label: bi('Rendement η', 'المردود η', 'Efficiency η'), value: `${Math.round(v.eta * 100)} %`, tone: v.eta < 0.55 ? 'orange' : 'emerald' },
  ];

  let status: BiText;
  if (p.fault === 'd3-open') {
    status = bi(
      'Diode D3 coupée : aucune énergie ne traverse vers C2 (0,00 V en sortie). La puce PSR tourne à vide en mode redémarrage.',
      'الدايود D3 مقطوع: لا تصل الطاقة إلى C2 (0,00 V في الخرج).',
      'D3 open: no energy reaches C2 (0.00 V out). The PSR IC cycles in restart mode.'
    );
  } else if (p.fault === 'r6-open' && p.iOut < 0.15) {
    status = bi(
      `Résistance R6 coupée à faible charge : la tension de sortie grimpe à ${f1(v.vOut, 2)} V (au-dessus de 5 V) !`,
      `المقاومة R6 مقطوعة عند حمل خفيف: يرتفع الخرج إلى ${f1(v.vOut, 2)} V!`,
      `R6 open at light load: output voltage floats up to ${v.vOut.toFixed(2)} V (above 5 V)!`
    );
  } else if (v.limited) {
    status = bi(
      `Limite de puissance atteinte : D + D_démag atteint 92 %, la sortie s’affaisse à ${f1(v.vOut, 2)} V pour protéger le transformateur ferrite.`,
      `تم بلوغ حد القدرة: يهبط الخرج إلى ${f1(v.vOut, 2)} V لحماية المحوّل.`,
      `Power limit reached: D + D_demag hits 92%, sagging output to ${v.vOut.toFixed(2)} V to protect the ferrite transformer.`
    );
  } else {
    status = bi(
      `Fonctionnement DCM sain à ${(p.fSw / 1e3).toFixed(0)} kHz : bus ${Math.round(v.vDcAvg)} V DC → sortie ${f1(v.vOut, 2)} V / ${f1(p.iOut, 2)} A, rendement ${Math.round(v.eta * 100)} % (contre ~${Math.round(v.etaLinear * 100)} % en linéaire !).`,
      `تشغيل DCM سليم عند ${(p.fSw / 1e3).toFixed(0)} kHz: مردود ${Math.round(v.eta * 100)} % مقارنة بنحو ${Math.round(v.etaLinear * 100)} % للتغذية الخطية.`,
      `Healthy DCM operation at ${(p.fSw / 1e3).toFixed(0)} kHz: ${Math.round(v.vDcAvg)} V DC bus → ${v.vOut.toFixed(2)} V / ${p.iOut.toFixed(2)} A, ${Math.round(v.eta * 100)}% eff. (vs ~${Math.round(v.etaLinear * 100)}% linear!).`
    );
  }

  let warning: BiText | null = null;
  if (p.fault === 'c1-dry') {
    warning = bi(
      'Panne active : condensateur bleu 400 V (C1) sec (1 µF). Le bus haute tension plonge profondément toutes les 10 ms, créant un fort ronflement 100 Hz sur le 5 V.',
      'عطل نشط: المكثّف الأزرق 400 V (C1) جاف (1 µF). يهبط خط الجهد العالي كل 10 ms.',
      'Active fault: blue 400 V capacitor C1 is dried out (1 µF). The HV bus dips deeply every 10 ms, adding 100 Hz hum.'
    );
  } else if (p.fault === 'd3-open') {
    warning = bi(
      'Panne active : diode Schottky D3 coupée sur le secondaire. Aucune puissance délivrée à la sortie.',
      'عطل نشط: دايود شوتكي D3 مقطوع في الثانوي. لا قدرة في الخرج.',
      'Active fault: secondary Schottky diode D3 is open. Zero power delivered.'
    );
  } else if (p.fault === 'r6-open') {
    warning = bi(
      'Panne active : résistance de précharge R6 coupée. À faible charge, l’absence de saignée laisse monter la tension au-dessus de 5 V.',
      'عطل نشط: مقاومة الحمل الأدنى R6 مقطوعة. قد يتجاوز الخرج 5 V عند الحمل الخفيف.',
      'Active fault: preload resistor R6 is open. At light load, output can float above 5 V.'
    );
  }

  return { mode, v, plot, cards, status, warning };
}

export function buildMfReport(p: MfSimParams, sim: MfSimReadout, lang: Lang): VoltageCalcReport {
  const v = sim.v;
  const L = (fr: string, ar: string, en: string) => ({ fr, ar, en })[lang];
  return {
    headerTitle: L(
      'Calculs : mini-module Flyback PSR 220 V / 5 V',
      'الحسابات: وحدة Flyback PSR المصغّرة 220 V / 5 V',
      'Calculations: mini PSR Flyback 220 V / 5 V module'
    ),
    summaryEquation: `${p.vac.toFixed(0)} V~ → ${Math.round(v.vDcAvg)} V DC → ${(p.fSw / 1e3).toFixed(0)} kHz → ${f1(v.vOut, 2)} V / ${f1(p.iOut, 2)} A`,
    steps: [
      {
        label: L('Redressement AVANT transfo', 'التقويم قبل المحوّل', 'Rectification BEFORE transformer'),
        formula: 'V_DC,crête = V_ac·√2 − 1,4 V',
        substitution: `${p.vac.toFixed(0)} × 1,414 − 1,4`,
        result: `${Math.round(v.vDcPk)} V DC`,
        tone: 'amber',
      },
      {
        label: L('Ondulation bus 400 V', 'تموّج خط 400 V', '400 V bus ripple'),
        formula: 'ΔV_DC ≈ I_bus / (100 · C1)',
        substitution: `C1 = ${f1(v.c1Eff * 1e6, 1)} µF`,
        result: `${Math.round(v.dVdc)} V`,
        tone: v.dVdc > 90 ? 'rose' : 'sky',
      },
      {
        label: L('Tension réfléchie', 'الجهد المنعكس', 'Reflected voltage'),
        formula: 'V_r = (N_p/N_s)·(V_out + V_F)',
        substitution: `${MF.nTurns} × (${f1(v.vOut, 2)} + ${f1(MF.vfD3, 2)})`,
        result: `${f1(v.vRefl, 1)} V`,
        tone: 'sky',
      },
      {
        label: L('Courant crête primaire', 'تيار الذروة الابتدائي', 'Primary peak current'),
        formula: 'I_pk = √(2·P_in / (L_p·f_sw))',
        substitution: `L_p = 1,6 mH, f = ${(p.fSw / 1e3).toFixed(0)} kHz`,
        result: `${f1(v.iPk, 2)} A`,
        tone: 'sky',
      },
      {
        label: L('Pic drain MOSFET U1', 'ذروة مصبّ U1', 'U1 MOSFET drain peak'),
        formula: 'V_DS,pk = V_DC + V_r + V_spike',
        substitution: `${Math.round(v.vDcPk)} + ${Math.round(v.vRefl)} + ${MF.vSpike}`,
        result: `${Math.round(v.vDsPk)} V`,
        tone: v.vDsPk > 580 ? 'rose' : 'emerald',
      },
      {
        label: L('Rendement Flyback vs linéaire', 'مردود Flyback مقابل الخطي', 'Flyback vs linear efficiency'),
        formula: 'η = P_out / P_in',
        substitution: `${f1(v.pOut, 2)} W / ${f1(v.pIn, 2)} W`,
        result: `${Math.round(v.eta * 100)} % (vs ${Math.round(v.etaLinear * 100)} %)`,
        tone: 'emerald',
      },
    ],
  };
}
