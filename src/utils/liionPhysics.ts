// Cas pratique « Chargeur Li-ion USB » : chargeur linéaire CC/CV (type TP4056) + protection de cellule (DW01A + FS8205A).
// Modèle quasi statique : à chaque état de charge, le courant est le plus petit de quatre plafonds :
//   consigne CC = 1200 V / R_PROG (précharge à 1/10 sous 2,9 V) · régulation CV à 4,20 V sur la broche BAT
//   chute disponible : (V_USB − OCV) / (R_câble + R_DS(on) ballast + R_batt)
//   régulation thermique : P_U1 = I·(V_IN − V_BAT) ≤ (120 °C − T_a) / R_th(j-a)
// La charge s'arrête quand le courant CV passe sous C/10 (consigne / 10).
// Unités SI, temps en secondes (tracés en minutes).
import { BiText, Lang } from '../types';
import { VoltageCalcReport } from './voltageCalculations';
import { ScopePlot, ScopeTrace } from './inductorPhysics';

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

export type LiProbe = 'curve' | 'pass' | 'input' | 'cell';
export type LiFault = 'none' | 'cable' | 'path-r' | 'cv-high';
export type LiMode = 'pre' | 'cc' | 'cv' | 'done' | 'cold' | 'hot' | 'ovp';
export type LiLimit = 'set' | 'thermal' | 'dropout';
export type LiEnd = 'done' | 'ovp' | 'timeout' | 'none';

export const LI = {
  rCable: 0.15, // câble USB + connecteur (aller-retour)
  rCableBad: 1.0, // câble fin ou usé
  rPass: 0.35, // MOSFET P ballast interne + détection de courant
  vReg: 4.2,
  vRegBad: 4.35,
  vPre: 2.9,
  kProg: 1200, // I_CC = 1200 V / R_PROG
  term: 0.1, // fin de charge à I_CC / 10
  rth: 60, // R_th(j-a) du boîtier SOP-8 à semelle, sur cuivre (°C/W)
  tReg: 120, // seuil de régulation thermique
  rCell: 0.08, // résistance interne de la cellule à 25 °C
  rFet: 0.025, // R_DS(on) d'un MOSFET du FS8205A (deux en série)
  rFetBad: 0.25, // MOSFET de protection dégradé / soudure fissurée
  ovp: 4.3, // seuil de surcharge du DW01A
  tCold: 0,
  tHot: 45,
};

/** Tension à vide d'une cellule Li-ion NMC en fonction de l'état de charge (au-delà de 1 : surcharge). */
const OCV_TABLE: [number, number][] = [
  [0, 2.7],
  [0.02, 3.0],
  [0.05, 3.3],
  [0.1, 3.45],
  [0.2, 3.57],
  [0.3, 3.64],
  [0.4, 3.69],
  [0.5, 3.74],
  [0.6, 3.8],
  [0.7, 3.87],
  [0.8, 3.95],
  [0.9, 4.05],
  [1, 4.2],
  [1.05, 4.35],
];

export function ocvOf(soc: number): number {
  const s = Math.max(0, Math.min(1.05, soc));
  for (let k = 1; k < OCV_TABLE.length; k++) {
    const [s1, v1] = OCV_TABLE[k];
    if (s <= s1) {
      const [s0, v0] = OCV_TABLE[k - 1];
      return v0 + ((v1 - v0) * (s - s0)) / (s1 - s0);
    }
  }
  return OCV_TABLE[OCV_TABLE.length - 1][1];
}

export interface LiSimParams {
  chapterId: number;
  exampleId: string;
  vusb: number;
  /** Résistance de programmation (Ω) */
  rprog: number;
  /** Capacité de la cellule (mAh) */
  cap: number;
  /** État de charge au moment observé, 0 … 1 */
  soc: number;
  /** Température ambiante (°C) */
  tamb: number;
  probe: LiProbe;
  fault: LiFault;
}

export function createDefaultLiParams(o: Partial<LiSimParams> = {}): LiSimParams {
  return { chapterId: 1, exampleId: '', vusb: 5, rprog: 1200, cap: 2000, soc: 0.3, tamb: 25, probe: 'curve', fault: 'none', ...o };
}

export const iccOf = (p: LiSimParams) => LI.kProg / p.rprog;
export const rCellOf = (tamb: number) => LI.rCell * (1 + 0.03 * Math.max(0, 25 - tamb));
const rFetOf = (p: LiSimParams) => (p.fault === 'path-r' ? LI.rFetBad : LI.rFet);
const rCableOf = (p: LiSimParams) => (p.fault === 'cable' ? LI.rCableBad : LI.rCable);
const vRegOf = (p: LiSimParams) => (p.fault === 'cv-high' ? LI.vRegBad : LI.vReg);

export interface LiState {
  mode: LiMode;
  limit: LiLimit;
  i: number;
  ocv: number;
  /** tension à la broche BAT du chargeur */
  vbat: number;
  /** tension aux bornes de la cellule (après les MOSFET de protection) */
  vcell: number;
  /** tension à la broche VCC du chargeur (après le câble) */
  vin: number;
  pPass: number;
  pFet: number;
  tj: number;
}

/** État instantané du chargeur pour un état de charge donné. */
export function liState(p: LiSimParams, soc: number): LiState {
  const ocv = ocvOf(soc);
  const rc = rCableOf(p);
  const rcell = rCellOf(p.tamb);
  const rfet = 2 * rFetOf(p);
  const rb = rcell + rfet;
  const idle = (mode: LiMode): LiState => ({ mode, limit: 'set', i: 0, ocv, vbat: ocv, vcell: ocv, vin: p.vusb, pPass: 0, pFet: 0, tj: p.tamb });
  if (p.tamb < LI.tCold) return idle('cold');
  if (p.tamb > LI.tHot) return idle('hot');
  const icc = iccOf(p);
  let mode: LiMode;
  let target: number;
  if (ocv < LI.vPre) {
    mode = 'pre';
    target = icc * LI.term;
  } else {
    const icv = Math.max(0, (vRegOf(p) - ocv) / rb);
    if (icv < icc) {
      mode = 'cv';
      target = icv;
    } else {
      mode = 'cc';
      target = icc;
    }
  }
  if (mode === 'cv' && target < icc * LI.term) return idle('done');
  const iDrop = Math.max(0, (p.vusb - ocv) / (rc + LI.rPass + rb));
  const A = p.vusb - ocv;
  const rx = rc + rb;
  const pMax = Math.max(0, (LI.tReg - p.tamb) / LI.rth);
  const disc = A * A - 4 * rx * pMax;
  const iTh = disc > 0 ? (A - Math.sqrt(disc)) / (2 * rx) : Infinity;
  let i = target;
  let limit: LiLimit = 'set';
  if (iTh < i) {
    i = iTh;
    limit = 'thermal';
  }
  if (iDrop < i) {
    i = iDrop;
    limit = 'dropout';
  }
  const vin = p.vusb - i * rc;
  const vbat = ocv + i * rb;
  const vcell = ocv + i * rcell;
  if (vcell > LI.ovp) return { ...idle('ovp'), ocv };
  const pPass = i * (vin - vbat);
  return { mode, limit, i, ocv, vbat, vcell, vin, pPass, pFet: i * i * rfet, tj: p.tamb + pPass * LI.rth };
}

export interface LiRun {
  t: number[];
  soc: number[];
  i: number[];
  vbat: number[];
  vcell: number[];
  ocv: number[];
  vin: number[];
  pPass: number[];
  tj: number[];
  /** durée jusqu'à la fin (s) */
  duration: number;
  end: LiEnd;
  socEnd: number;
  eBat: number;
  eUsb: number;
  tjMax: number;
  thermalTime: number;
  ccTime: number;
}

/** Charge complète à partir de l'état observé, intégrée pas à pas. */
export function liRun(p: LiSimParams): LiRun {
  const r: LiRun = { t: [], soc: [], i: [], vbat: [], vcell: [], ocv: [], vin: [], pPass: [], tj: [], duration: 0, end: 'none', socEnd: p.soc, eBat: 0, eUsb: 0, tjMax: p.tamb, thermalTime: 0, ccTime: 0 };
  const qMax = (p.cap / 1000) * 3600; // coulombs
  const dt = 5;
  const tMax = 24 * 3600;
  let soc = p.soc;
  let t = 0;
  let k = 0;
  const push = (s: LiState) => {
    r.t.push(t / 60);
    r.soc.push(soc);
    r.i.push(s.i);
    r.vbat.push(s.vbat);
    r.vcell.push(s.vcell);
    r.ocv.push(s.ocv);
    r.vin.push(s.vin);
    r.pPass.push(s.pPass);
    r.tj.push(s.tj);
  };
  let s = liState(p, soc);
  if (s.mode === 'cold' || s.mode === 'hot' || s.mode === 'done' || s.mode === 'ovp') {
    r.end = s.mode === 'done' ? 'done' : s.mode === 'ovp' ? 'ovp' : 'none';
    push(s);
    t = 60 * 60;
    push(s);
    return r;
  }
  for (;;) {
    s = liState(p, soc);
    if (s.mode === 'done' || s.mode === 'ovp') {
      r.end = s.mode;
      break;
    }
    if (t >= tMax) {
      r.end = 'timeout';
      break;
    }
    if (k % 12 === 0) push(s);
    r.tjMax = Math.max(r.tjMax, s.tj);
    if (s.limit === 'thermal') r.thermalTime += dt;
    if (s.mode === 'cc') r.ccTime += dt;
    r.eBat += s.vcell * s.i * dt;
    r.eUsb += p.vusb * s.i * dt;
    soc += (s.i * dt) / qMax;
    t += dt;
    k++;
  }
  r.duration = t;
  r.socEnd = soc;
  // décimation : au plus ~300 points tracés
  const step = Math.ceil(r.t.length / 300);
  if (step > 1)
    for (const key of ['t', 'soc', 'i', 'vbat', 'vcell', 'ocv', 'vin', 'pPass', 'tj'] as const) r[key] = r[key].filter((_, n) => n % step === 0);
  // l'état final, puis un palier de repos pour voir la fin de charge
  const fin = liState(p, soc);
  const rest: LiState = { ...fin, i: 0, vbat: fin.ocv, vcell: fin.ocv, vin: p.vusb, pPass: 0, tj: p.tamb };
  push({ ...rest, ocv: fin.ocv });
  const tail = Math.max(10 * 60, 0.12 * t);
  t += tail;
  push(rest);
  return r;
}

export interface LiCard {
  label: BiText;
  value: string;
  valueBi?: BiText;
  tone: 'orange' | 'rose' | 'amber' | 'sky' | 'emerald' | 'indigo' | 'stone';
}

export interface LiSimReadout {
  st: LiState;
  run: LiRun;
  icc: number;
  cards: LiCard[];
  status: BiText;
  warning?: BiText;
  plot: ScopePlot;
}

const f1 = (x: number, d = 1) => x.toFixed(d).replace('.', ',');
const pct = (x: number) => `${f1(x * 100, 0)} %`;
export const fmtI = (a: number) => (Math.abs(a) < 1 ? `${(a * 1e3).toFixed(0)} mA` : `${a.toPrecision(3)} A`);
const fmtP = (w: number) => (w < 1 ? `${(w * 1e3).toFixed(0)} mW` : `${w.toFixed(2)} W`);
export const fmtDur = (s: number) => {
  const m = Math.round(s / 60);
  return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`;
};
export const fmtR = (r: number) => (r >= 1000 ? `${+(r / 1000).toPrecision(3)} kΩ` : `${r.toFixed(0)} Ω`);

export const MODE_TXT: Record<LiMode, BiText> = {
  pre: bi('Précharge', 'شحن تمهيدي', 'Pre-charge'),
  cc: bi('Courant constant', 'تيار ثابت', 'Constant current'),
  cv: bi('Tension constante', 'جهد ثابت', 'Constant voltage'),
  done: bi('Charge terminée', 'اكتمل الشحن', 'Charge complete'),
  cold: bi('Suspendu : trop froid', 'معلّق: بارد جداً', 'Suspended: too cold'),
  hot: bi('Suspendu : trop chaud', 'معلّق: ساخن جداً', 'Suspended: too hot'),
  ovp: bi('Coupé par le DW01A', 'قطع بواسطة DW01A', 'Cut off by the DW01A'),
};

function buildPlot(p: LiSimParams, run: LiRun): ScopePlot {
  const time = bi('Temps', 'الزمن', 'Time');
  const x = run.t;
  const tr = (label: string, color: string, unit: string, ys: number[], dashed?: boolean): ScopeTrace => ({
    label,
    color,
    unit,
    points: x.map((xx, i) => [xx, ys[i]] as [number, number]),
    dashed,
  });
  if (p.probe === 'pass')
    return {
      title: bi('Chargeur U1 : puissance dissipée et température de jonction', 'الشاحن U1: القدرة المبدّدة ودرجة حرارة الوصلة', 'Charger U1: dissipated power and junction temperature'),
      xLabel: time,
      xUnit: 'min',
      traces: [tr('P_U1', '#e11d48', 'W', run.pPass), tr('T_j', '#f97316', '°C', run.tj), tr('120 °C', '#f97316', '°C', x.map(() => LI.tReg), true)],
    };
  if (p.probe === 'input')
    return {
      title: bi('Entrée : V_USB au connecteur, V_IN à la broche VCC, V_BAT', 'المدخل: V_USB عند الموصل وV_IN عند الطرف VCC وV_BAT', 'Input: V_USB at the connector, V_IN at the VCC pin, V_BAT'),
      xLabel: time,
      xUnit: 'min',
      traces: [tr('V_USB', '#78716c', 'V', x.map(() => p.vusb), true), tr('V_IN', '#e11d48', 'V', run.vin), tr('V_BAT', '#0ea5e9', 'V', run.vbat)],
    };
  if (p.probe === 'cell')
    return {
      title: bi('Cellule : tension à vide, tension aux bornes et seuil du DW01A', 'الخلية: الجهد في الفراغ والجهد على الطرفين وعتبة DW01A', 'Cell: open-circuit voltage, terminal voltage and DW01A threshold'),
      xLabel: time,
      xUnit: 'min',
      traces: [tr('OCV', '#10b981', 'V', run.ocv), tr('V_cell', '#0ea5e9', 'V', run.vcell), tr('4,30 V', '#e11d48', 'V', x.map(() => LI.ovp), true)],
    };
  return {
    title: bi('Courbe de charge CC/CV : tension et courant', 'منحنى الشحن CC/CV: الجهد والتيار', 'CC/CV charge curve: voltage and current'),
    xLabel: time,
    xUnit: 'min',
    traces: [tr('V_BAT', '#0ea5e9', 'V', run.vbat), tr('I_BAT', '#f97316', 'A', run.i)],
  };
}

function buildCards(p: LiSimParams, s: LiState, run: LiRun, icc: number): LiCard[] {
  const charging = s.i > 0;
  const crate = (s.i * 1000) / p.cap;
  return [
    { label: bi('Étape', 'المرحلة', 'Stage'), value: '', valueBi: MODE_TXT[s.mode], tone: s.mode === 'ovp' || s.mode === 'cold' || s.mode === 'hot' ? 'rose' : s.mode === 'done' ? 'emerald' : 'orange' },
    { label: bi('Courant de charge I_BAT', 'تيار الشحن I_BAT', 'Charge current I_BAT'), value: fmtI(s.i), tone: s.limit === 'set' ? 'amber' : 'rose' },
    { label: bi('Tension broche BAT', 'جهد الطرف BAT', 'BAT pin voltage'), value: `${f1(s.vbat, 2)} V`, tone: 'sky' },
    { label: bi('Consigne R_PROG', 'قيمة R_PROG', 'R_PROG setpoint'), value: `${fmtR(p.rprog)} → ${fmtI(icc)}`, tone: 'stone' },
    { label: bi('Dissipation U1', 'تبديد U1', 'U1 dissipation'), value: fmtP(s.pPass), tone: s.limit === 'thermal' ? 'rose' : 'amber' },
    { label: bi(`T_j U1 (régulation ${LI.tReg} °C)`, `T_j لـ U1 (تنظيم ${LI.tReg} °C)`, `U1 T_j (regulation ${LI.tReg} °C)`), value: `${f1(s.tj, 0)} °C`, tone: s.tj >= LI.tReg - 0.5 ? 'rose' : s.tj > 90 ? 'amber' : 'stone' },
    { label: bi('Durée jusqu’à la fin', 'المدّة حتى النهاية', 'Time to finish'), value: run.end === 'none' ? '—' : run.duration === 0 ? '0 min' : fmtDur(run.duration), tone: run.end === 'ovp' || run.end === 'timeout' ? 'rose' : 'indigo' },
    { label: bi('Rendement V_cell / V_USB', 'المردود V_cell / V_USB', 'Efficiency V_cell / V_USB'), value: charging ? `${pct(s.vcell / p.vusb)} · ${f1(crate, 2)} C` : '—', tone: 'emerald' },
  ];
}

function buildStatus(p: LiSimParams, s: LiState, run: LiRun, icc: number): { status: BiText; warning?: BiText } {
  const warn: BiText[] = [];
  const cat = (xs: BiText[]) => (xs.length ? { fr: xs.map((x) => x.fr).join(' '), ar: xs.map((x) => x.ar).join(' '), en: xs.map((x) => x.en).join(' ') } : undefined);
  if (s.mode === 'cold' || s.mode === 'hot')
    return {
      status: bi(
        `Charge suspendue : ${p.tamb} °C hors de la fenêtre ${LI.tCold}–${LI.tHot} °C de la thermistance.`,
        `الشحن معلّق: ${p.tamb} °C خارج نافذة المقاومة الحرارية ${LI.tCold}–${LI.tHot} °C.`,
        `Charge suspended: ${p.tamb} °C is outside the thermistor’s ${LI.tCold}–${LI.tHot} °C window.`
      ),
      warning:
        s.mode === 'cold'
          ? bi(
              'Sous 0 °C, les ions lithium s’insèrent mal dans le graphite : ils se déposent en lithium métallique (« plating »). Ce dépôt est irréversible et peut percer le séparateur. La broche TEMP du chargeur coupe la charge.',
              'تحت 0 °C تدخل أيونات الليثيوم الغرافيت بصعوبة فتترسّب ليثيوماً معدنياً (plating). هذا الترسّب لا رجعة فيه وقد يثقب الفاصل. يقطع الطرف TEMP الشحن.',
              'Below 0 °C lithium ions intercalate poorly into the graphite and deposit as metallic lithium (“plating”). The deposit is irreversible and can pierce the separator. The charger’s TEMP pin stops the charge.'
            )
          : bi(
              'Au-dessus de 45 °C, charger accélère la décomposition de l’électrolyte et le vieillissement. La broche TEMP coupe la charge jusqu’au refroidissement.',
              'فوق 45 °C يسرّع الشحن تحلّل الإلكتروليت والتقادم. يقطع الطرف TEMP الشحن حتى يبرد.',
              'Above 45 °C charging speeds up electrolyte breakdown and ageing. The TEMP pin stops the charge until it cools down.'
            ),
    };
  if (s.mode === 'ovp')
    return {
      status: bi('Le DW01A a ouvert le MOSFET de charge : la cellule dépasse 4,30 V.', 'فتح DW01A ترانزستور الشحن: تجاوزت الخلية 4.30 V.', 'The DW01A has opened the charge MOSFET: the cell is above 4.30 V.'),
    };
  if (s.mode === 'done')
    return {
      status: bi(
        `Charge terminée : le courant CV est passé sous C/10 (${fmtI(icc * LI.term)}). La LED verte STDBY s’allume.`,
        `اكتمل الشحن: نزل تيار CV تحت C/10 (${fmtI(icc * LI.term)}). يضيء المصباح الأخضر STDBY.`,
        `Charge complete: the CV current fell below C/10 (${fmtI(icc * LI.term)}). The green STDBY LED lights.`
      ),
    };
  if (run.end === 'ovp')
    warn.push(
      bi(
        `La régulation CV vise 4,35 V au lieu de 4,20 V : la cellule continue de se charger au-delà de 100 %. Le DW01A coupe à 4,30 V après ${fmtDur(run.duration)}. La protection a sauvé la cellule, mais elle n’est qu’un dernier rempart.`,
        `يستهدف تنظيم CV ‏4.35 V بدل 4.20 V: تواصل الخلية الشحن بعد 100 %. يقطع DW01A عند 4.30 V بعد ${fmtDur(run.duration)}. أنقذت الحماية الخلية لكنها آخر خط دفاع فقط.`,
        `The CV loop targets 4.35 V instead of 4.20 V: the cell keeps charging past 100 %. The DW01A cuts off at 4.30 V after ${fmtDur(run.duration)}. The protection saved the cell, but it is only a last line of defence.`
      )
    );
  if (s.limit === 'thermal')
    warn.push(
      bi(
        `Régulation thermique : U1 dissiperait trop, le courant est réduit à ${fmtI(s.i)} au lieu de ${fmtI(icc)} pour tenir T_j = ${LI.tReg} °C.`,
        `تنظيم حراري: كان U1 سيبدّد أكثر من اللازم، فخُفّض التيار إلى ${fmtI(s.i)} بدل ${fmtI(icc)} لتبقى T_j = ${LI.tReg} °C.`,
        `Thermal regulation: U1 would dissipate too much, so the current is cut to ${fmtI(s.i)} instead of ${fmtI(icc)} to hold T_j = ${LI.tReg} °C.`
      )
    );
  if (s.limit === 'dropout')
    warn.push(
      bi(
        `Chute de tension : il ne reste que ${f1(s.vin, 2)} V sur VCC. Le MOSFET ballast est complètement ouvert et ne peut plus fournir la consigne.`,
        `هبوط الجهد: لم يبقَ سوى ${f1(s.vin, 2)} V على VCC. ترانزستور التمرير مفتوح كلياً ولا يستطيع بلوغ القيمة المضبوطة.`,
        `Dropout: only ${f1(s.vin, 2)} V is left on VCC. The pass MOSFET is fully on and cannot deliver the setpoint any more.`
      )
    );
  if (p.fault === 'path-r')
    warn.push(
      bi(
        `Résistance série anormale entre U1 et la cellule : la broche BAT atteint 4,20 V alors que la cellule n’est qu’à ${f1(s.vcell, 2)} V. Le chargeur passe trop tôt en CV et s’arrête à ${pct(Math.min(1, run.socEnd))} de charge. Les MOSFET de protection dissipent ${fmtP(s.pFet)}.`,
        `مقاومة تسلسلية غير طبيعية بين U1 والخلية: يبلغ الطرف BAT ‏4.20 V والخلية عند ${f1(s.vcell, 2)} V فقط. يدخل الشاحن طور CV مبكراً ويتوقّف عند ${pct(Math.min(1, run.socEnd))} من الشحن. تبدّد ترانزستورات الحماية ${fmtP(s.pFet)}.`,
        `Abnormal series resistance between U1 and the cell: the BAT pin reaches 4.20 V while the cell is only at ${f1(s.vcell, 2)} V. The charger enters CV too early and stops at ${pct(Math.min(1, run.socEnd))} charge. The protection MOSFETs dissipate ${fmtP(s.pFet)}.`
      )
    );
  if ((icc * 1000) / p.cap > 1.01)
    warn.push(
      bi(
        `${fmtI(icc)} dans une cellule de ${p.cap} mAh, c’est ${f1((icc * 1000) / p.cap, 1)} C : au-delà de 1 C, la plupart des cellules vieillissent vite.`,
        `${fmtI(icc)} في خلية ${p.cap} mAh يعني ${f1((icc * 1000) / p.cap, 1)} C: فوق 1 C تتقادم معظم الخلايا بسرعة.`,
        `${fmtI(icc)} into a ${p.cap} mAh cell is ${f1((icc * 1000) / p.cap, 1)} C: above 1 C most cells age quickly.`
      )
    );
  return {
    status: bi(
      `${MODE_TXT[s.mode].fr} : I_BAT = ${fmtI(s.i)}, V_BAT = ${f1(s.vbat, 2)} V, U1 dissipe ${fmtP(s.pPass)} (T_j ${f1(s.tj, 0)} °C).`,
      `${MODE_TXT[s.mode].ar}: I_BAT = ${fmtI(s.i)}، V_BAT = ${f1(s.vbat, 2)} V، يبدّد U1 ‏${fmtP(s.pPass)} (T_j ${f1(s.tj, 0)} °C).`,
      `${MODE_TXT[s.mode].en}: I_BAT = ${fmtI(s.i)}, V_BAT = ${f1(s.vbat, 2)} V, U1 dissipates ${fmtP(s.pPass)} (T_j ${f1(s.tj, 0)} °C).`
    ),
    warning: cat(warn),
  };
}

export function computeLiSimulation(p: LiSimParams): LiSimReadout {
  const st = liState(p, p.soc);
  const run = liRun(p);
  const icc = iccOf(p);
  const { status, warning } = buildStatus(p, st, run, icc);
  return { st, run, icc, cards: buildCards(p, st, run, icc), status, warning, plot: buildPlot(p, run) };
}

export function buildLiReport(p: LiSimParams, sim: LiSimReadout, lang: Lang): VoltageCalcReport {
  const s = sim.st;
  const L = (fr: string, ar: string, en: string) => ({ fr, ar, en })[lang];
  const rb = rCellOf(p.tamb) + 2 * rFetOf(p);
  const steps: VoltageCalcReport['steps'] = [
    {
      label: L('Courant programmé', 'التيار المبرمَج', 'Programmed current'),
      formula: 'I_CC = 1200 V / R_PROG',
      substitution: `1200 / ${p.rprog} Ω`,
      result: fmtI(sim.icc),
      tone: 'amber',
    },
    {
      label: L('Tension à vide de la cellule', 'جهد الخلية في الفراغ', 'Cell open-circuit voltage'),
      formula: 'OCV = f(état de charge)',
      substitution: `SOC = ${pct(p.soc)}`,
      result: `${f1(s.ocv, 3)} V`,
      tone: 'sky',
    },
  ];
  if (s.i > 0) {
    steps.push(
      {
        label: L('Tension sur la broche BAT', 'الجهد على الطرف BAT', 'Voltage on the BAT pin'),
        formula: 'V_BAT = OCV + I·(R_cell + 2·R_DS(8205A))',
        substitution: `${f1(s.ocv, 3)} + ${f1(s.i, 3)} × ${f1(rb, 3)}`,
        result: `${f1(s.vbat, 3)} V`,
        tone: s.mode === 'cv' ? 'emerald' : 'sky',
      },
      {
        label: L('Tension après le câble', 'الجهد بعد الكابل', 'Voltage after the cable'),
        formula: 'V_IN = V_USB − I·R_câble',
        substitution: `${p.vusb} − ${f1(s.i, 3)} × ${rCableOf(p)}`,
        result: `${f1(s.vin, 3)} V`,
        tone: s.limit === 'dropout' ? 'rose' : 'sky',
      },
      {
        label: L('Puissance perdue dans le ballast', 'القدرة الضائعة في ترانزستور التمرير', 'Power lost in the pass element'),
        formula: 'P_U1 = (V_IN − V_BAT)·I',
        substitution: `(${f1(s.vin, 3)} − ${f1(s.vbat, 3)}) × ${f1(s.i, 3)}`,
        result: fmtP(s.pPass),
        tone: 'amber',
      },
      {
        label: L('Température de jonction', 'درجة حرارة الوصلة', 'Junction temperature'),
        formula: 'T_j = T_a + P_U1·R_th(j-a)',
        substitution: `${p.tamb} + ${f1(s.pPass, 3)} × ${LI.rth}`,
        result: `${f1(s.tj, 0)} °C`,
        tone: s.limit === 'thermal' ? 'rose' : 'sky',
      },
      {
        label: L('Rendement instantané', 'المردود اللحظي', 'Instantaneous efficiency'),
        formula: 'η = V_cell / V_USB',
        substitution: `${f1(s.vcell, 3)} / ${p.vusb}`,
        result: pct(s.vcell / p.vusb),
        tone: 'emerald',
      }
    );
  }
  if (sim.run.duration > 0)
    steps.push({
      label: L('Durée de la charge', 'مدّة الشحن', 'Charge duration'),
      formula: L('∫ I·dt = ΔSOC · Q (intégration pas à pas)', '∫ I·dt = ΔSOC · Q (تكامل خطوة بخطوة)', '∫ I·dt = ΔSOC · Q (step-by-step integration)'),
      substitution: `${pct(p.soc)} → ${pct(Math.min(1.05, sim.run.socEnd))} · ${p.cap} mAh`,
      result: fmtDur(sim.run.duration),
      tone: 'emerald',
    });
  return {
    headerTitle: L('Calculs : chargeur Li-ion linéaire', 'الحسابات: شاحن Li-ion خطي', 'Calculations: linear Li-ion charger'),
    summaryEquation: `V_USB = ${p.vusb} V · R_PROG = ${fmtR(p.rprog)} · ${p.cap} mAh · SOC ${pct(p.soc)} · ${p.tamb} °C`,
    steps,
  };
}
