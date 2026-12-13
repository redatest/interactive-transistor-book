// Cas pratique « Variateur de moteur DC » : pont en H à 4 MOSFET, commande PWM, moteur à balais.
// Modèle moyenné en régime établi + formes d'onde reconstruites sur deux périodes de découpage.
//   Commande c ∈ [−1, 1] : V_m = c·V_bus (signe = sens de rotation).
//   Décroissance lente (signe-amplitude) : D = |c|, roue libre par les MOSFET bas.
//   Décroissance rapide (antiphase) : D = (1 + c)/2, le pont applique +V_bus puis −V_bus.
//   Moteur : V_m = R_t·I + k·ω  ·  k·I = T_L + T_f + B·ω  (R_t = R_a + 2·R_DS(on) + R_shunt)
//   Ondulation : lente ΔI = V·D(1 − D)/(L·f) · rapide ΔI = 2·V·D(1 − D)/(L·f)
// Unités SI.
import { BiText, Lang } from '../types';
import { VoltageCalcReport } from './voltageCalculations';
import { ScopePlot, ScopeTrace } from './inductorPhysics';

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

export type HbProbe = 'motor' | 'sw' | 'shunt' | 'gate';
export type HbDecay = 'slow' | 'fast';
export type HbFault = 'none' | 'no-deadtime' | 'limit-off' | 'gate-open';
export type HbMode = 'stop' | 'run' | 'limit' | 'overheat' | 'nodrive' | 'broken';

export const HB = {
  rA: 1.2, // résistance d'induit (Ω)
  lA: 1.5e-3, // inductance d'induit (H)
  k: 0.055, // constante de couple / f.c.é.m. (N·m/A = V·s/rad)
  tf: 0.01, // couple de frottement sec (N·m)
  b: 1e-5, // frottement visqueux (N·m·s/rad)
  rds: 0.018, // R_DS(on) d'un MOSFET 55 V (type IRFZ44N)
  rsh: 0.01, // shunt de mesure de courant
  tsw: 50e-9, // durée d'une transition
  td: 0.5e-6, // temps mort
  vf: 0.8, // diode de corps
  iLim: 8, // seuil de limitation cycle par cycle
  rth: 62, // résistance thermique jonction–air d'un TO-220 sans radiateur (°C/W)
  tAmb: 25,
  tjMax: 175,
};
export const R_T = HB.rA + 2 * HB.rds + HB.rsh;

export interface HbSimParams {
  chapterId: number;
  exampleId: string;
  vbus: number;
  /** Commande signée, −1 … 1 */
  cmd: number;
  f: number;
  /** Couple de charge (N·m) */
  load: number;
  decay: HbDecay;
  probe: HbProbe;
  fault: HbFault;
}

export function createDefaultHbParams(o: Partial<HbSimParams> = {}): HbSimParams {
  return { chapterId: 1, exampleId: '', vbus: 24, cmd: 0.6, f: 20e3, load: 0.1, decay: 'slow', probe: 'motor', fault: 'none', ...o };
}

export interface HbValues {
  vm: number;
  d: number;
  aEff: number;
  i: number;
  dil: number;
  iMin: number;
  iMax: number;
  irms: number;
  w: number;
  rpm: number;
  torque: number;
  emf: number;
  pin: number;
  pmech: number;
  eta: number;
  losses: { cond: number; sw: number; dead: number; shunt: number; copper: number; friction: number };
  pMos: number;
  tj: number;
  regen: boolean;
}

export interface HbCard {
  label: BiText;
  value: string;
  tone: 'orange' | 'rose' | 'amber' | 'sky' | 'emerald' | 'indigo' | 'stone';
}

export interface HbSimReadout {
  mode: HbMode;
  v: HbValues;
  /** +1 avant (Q1 + Q4), −1 arrière (Q3 + Q2), 0 arrêt */
  dir: number;
  cards: HbCard[];
  status: BiText;
  warning?: BiText;
  plot: ScopePlot;
}

const f1 = (x: number, d = 1) => x.toFixed(d).replace('.', ',');
const pct = (x: number) => `${f1(x * 100, 0)} %`;
const fmtI = (a: number) => (Math.abs(a) < 1 ? `${(a * 1e3).toFixed(0)} mA` : `${a.toPrecision(3)} A`);
const fmtP = (w: number) => (w < 10 ? `${w.toFixed(2)} W` : `${w.toPrecision(3)} W`);
export const fmtHz = (f: number) => (f >= 1e3 ? `${+(f / 1e3).toPrecision(3)} kHz` : `${f.toFixed(0)} Hz`);

/** Ondulation crête à crête du courant d'induit pour une commande |c| donnée. */
export function rippleOf(decay: HbDecay, vbus: number, c: number, f: number): number {
  if (decay === 'slow') {
    const d = Math.abs(c);
    return (vbus * d * (1 - d)) / (HB.lA * f);
  }
  const d = (1 + c) / 2;
  return (2 * vbus * d * (1 - d)) / (HB.lA * f);
}

function solve(p: HbSimParams): { v: HbValues; mode: HbMode; dir: number } {
  const a = Math.min(1, Math.abs(p.cmd));
  const dir = a < 0.005 ? 0 : Math.sign(p.cmd);
  const zero: HbValues = {
    vm: 0, d: p.decay === 'slow' ? a : (1 + p.cmd) / 2, aEff: 0, i: 0, dil: 0, iMin: 0, iMax: 0, irms: 0, w: 0, rpm: 0, torque: 0, emf: 0,
    pin: 0, pmech: 0, eta: 0, losses: { cond: 0, sw: 0, dead: 0, shunt: 0, copper: 0, friction: 0 }, pMos: 0, tj: HB.tAmb, regen: false,
  };
  if (p.fault === 'no-deadtime') return { v: { ...zero, tj: 999 }, mode: 'broken', dir };
  if (dir === 0) return { v: zero, mode: 'stop', dir };
  if (p.fault === 'gate-open' && dir > 0) return { v: zero, mode: 'nodrive', dir };

  const V = p.vbus;
  const k = HB.k;
  let vm = a * V;
  let mode: HbMode = 'run';
  // vitesse en régime établi (charge passive : le couple s'oppose au mouvement)
  let w = (vm - (R_T * (p.load + HB.tf)) / k) / (k + (R_T * HB.b) / k);
  let i: number;
  if (w <= 0) {
    // rotor bloqué : rien ne s'oppose au courant que R_t
    w = 0;
    i = vm / R_T;
  } else i = (p.load + HB.tf + HB.b * w) / k;
  if (i > HB.iLim && p.fault !== 'limit-off') {
    // limitation cycle par cycle : le courant plafonne, le couple k·I_lim ne suffit plus → rotor bloqué
    i = HB.iLim;
    w = 0; // le couple k·I_lim est inférieur à T_L + T_f : le rotor reste bloqué
    vm = R_T * i + k * w;
    mode = 'limit';
  }
  const aEff = Math.min(1, vm / V);
  const cEff = dir * aEff;
  const d = p.decay === 'slow' ? aEff : (1 + cEff) / 2;
  const dil = rippleOf(p.decay, V, cEff, p.f);
  const irms = Math.sqrt(i * i + (dil * dil) / 12);
  // pertes : deux MOSFET conduisent en permanence (diagonale ou roue libre synchrone)
  const cond = 2 * HB.rds * irms * irms;
  const legs = p.decay === 'slow' ? 1 : 2;
  const sw = legs * V * i * HB.tsw * p.f;
  const dead = legs * HB.vf * i * 2 * HB.td * p.f;
  const shuntI2 = p.decay === 'slow' ? aEff * irms * irms : irms * irms;
  const shunt = HB.rsh * shuntI2;
  const copper = HB.rA * irms * irms;
  const friction = (HB.tf + HB.b * w) * w;
  const pmech = p.load * w;
  const pin = pmech + friction + copper + cond + sw + dead + shunt;
  const pMos = (cond + sw + dead) / 2; // les deux MOSFET les plus chargés (diagonale active)
  const tj = HB.tAmb + pMos * HB.rth;
  if (tj > HB.tjMax) mode = 'overheat';
  const v: HbValues = {
    vm,
    d,
    aEff,
    i,
    dil,
    iMin: i - dil / 2,
    iMax: i + dil / 2,
    irms,
    w,
    rpm: (w * 60) / (2 * Math.PI),
    torque: k * i,
    emf: k * w,
    pin,
    pmech,
    eta: pin > 0 ? pmech / pin : 0,
    losses: { cond, sw, dead, shunt, copper, friction },
    pMos,
    tj,
    regen: i - dil / 2 < 0,
  };
  return { v, mode, dir };
}

interface Wave {
  t: number[];
  vab: number[];
  im: number[];
  vds: number[];
  idq: number[];
  vsh: number[];
}

/** Formes d'onde sur deux périodes : v_AB, i_M, v_DS(Q1), i_D(Q1), tension du shunt. */
function waves(p: HbSimParams, v: HbValues, dir: number): Wave {
  const V = p.vbus;
  const T = 1 / p.f;
  const N = 400;
  const slow = p.decay === 'slow';
  // intervalle 1 (diagonale active) puis intervalle 2 (roue libre)
  const t1 = (slow ? v.aEff : v.d) * T;
  const t2 = T - t1;
  const vOn = slow ? dir * V : V;
  const vOff = slow ? 0 : -V;
  const vAvg = (vOn * t1 + vOff * t2) / T;
  const m1 = (vOn - vAvg) / HB.lA;
  const m2 = (vOff - vAvg) / HB.lA;
  const iAvg = dir * v.i;
  // i0 tel que la moyenne sur la période vaille iAvg
  const i0 = iAvg - (m1 * t1 * t1 / 2 + m1 * t1 * t2 + (m2 * t2 * t2) / 2) / T;
  const w: Wave = { t: [], vab: [], im: [], vds: [], idq: [], vsh: [] };
  for (let n = 0; n <= N; n++) {
    const t = (2 * T * n) / N;
    const tau = t % T;
    const on = tau < t1;
    const i = on ? i0 + m1 * tau : i0 + m1 * t1 + m2 * (tau - t1);
    const vab = on ? vOn : vOff;
    // Q1 (haut gauche) conduit pendant la diagonale avant ; en roue libre lente avant, c'est Q2 qui conduit
    const q1On = slow ? dir > 0 && on : on;
    w.t.push(t * 1e6);
    w.vab.push(vab - Math.sign(i) * 2 * HB.rds * Math.abs(i));
    w.im.push(i);
    w.vds.push(q1On ? HB.rds * i : V);
    w.idq.push(q1On ? i : 0);
    // shunt dans le retour commun : vu seulement pendant la diagonale (lente) ou avec signe inversé (rapide)
    w.vsh.push((slow ? (on ? dir * i : 0) : on ? i : -i) * HB.rsh * 1e3);
  }
  return w;
}

function buildPlot(p: HbSimParams, v: HbValues, mode: HbMode, dir: number): ScopePlot {
  const time = bi('Temps', 'الزمن', 'Time');
  const tr = (label: string, color: string, unit: string, ys: number[], x: number[], dashed?: boolean): ScopeTrace => ({
    label,
    color,
    unit,
    points: x.map((xx, i) => [xx, ys[i]] as [number, number]),
    dashed,
  });
  if (p.probe === 'gate') {
    // zoom sur une commutation de la branche gauche : Q1 s'ouvre, Q2 se ferme après le temps mort
    const td = p.fault === 'no-deadtime' ? -0.2e-6 : HB.td; // sans temps mort, retard d'ouverture de Q1 ≈ 200 ns
    const xs: number[] = [];
    const g1: number[] = [];
    const g2: number[] = [];
    const va: number[] = [];
    for (let n = 0; n <= 300; n++) {
      const t = (3e-6 * n) / 300;
      const off1 = 1e-6;
      const on2 = off1 + td;
      xs.push(t * 1e6);
      g1.push(t < off1 ? 12 : 0);
      g2.push(t >= on2 ? 12 : 0);
      const vA = t < off1 ? p.vbus : t < on2 ? -HB.vf : 0;
      va.push(mode === 'broken' && t >= on2 && t < off1 ? p.vbus / 2 : vA);
    }
    return {
      title:
        p.fault === 'no-deadtime'
          ? bi('Grilles de Q1 et Q2 : chevauchement, conduction croisée', 'بوابتا Q1 وQ2: تداخل وتوصيل متقاطع', 'Q1 and Q2 gates: overlap, shoot-through')
          : bi('Grilles de Q1 et Q2 : le temps mort de 0,5 µs', 'بوابتا Q1 وQ2: الزمن الميت 0.5 µs', 'Q1 and Q2 gates: the 0.5 µs dead time'),
      xLabel: time,
      xUnit: 'µs',
      traces: [tr('v_GS Q1', '#f97316', 'V', g1, xs), tr('v_GS Q2', '#0ea5e9', 'V', g2, xs, true), tr('v_A', '#a855f7', 'V', va, xs)],
    };
  }
  if (mode === 'broken' || mode === 'nodrive' || mode === 'stop') {
    const T = 2e6 / p.f;
    return {
      title:
        mode === 'broken'
          ? bi('Pont détruit : plus rien ne commute', 'الجسر متلف: لا شيء يقطّع', 'Bridge destroyed: nothing switches any more')
          : mode === 'nodrive'
            ? bi('Diagonale avant inopérante : aucun courant', 'القطر الأمامي معطّل: لا تيار', 'Forward diagonal dead: no current')
            : bi('Commande nulle : moteur à l’arrêt', 'أمر معدوم: المحرّك متوقّف', 'Zero command: motor stopped'),
      xLabel: time,
      xUnit: 'µs',
      traces: [{ label: 'i_M', color: '#78716c', unit: 'A', points: [[0, 0], [T, 0]] }],
    };
  }
  const w = waves(p, v, dir);
  const x = w.t;
  if (p.probe === 'motor')
    return {
      title: bi('Bornes du moteur : v_AB et courant d’induit', 'أطراف المحرّك: v_AB وتيار المتحرّض', 'Motor terminals: v_AB and armature current'),
      xLabel: time,
      xUnit: 'µs',
      traces: [tr('v_AB', '#f97316', 'V', w.vab, x), tr('i_M', '#0ea5e9', 'A', w.im, x)],
    };
  if (p.probe === 'sw')
    return {
      title: bi('MOSFET haut Q1 : v_DS et i_D', 'MOSFET العلوي Q1: v_DS وi_D', 'High-side MOSFET Q1: v_DS and i_D'),
      xLabel: time,
      xUnit: 'µs',
      traces: [tr('v_DS', '#e11d48', 'V', w.vds, x), tr('i_D', '#10b981', 'A', w.idq, x)],
    };
  return {
    title: bi(`Shunt 10 mΩ : seuil de limitation ${HB.iLim * HB.rsh * 1e3} mV`, `المقاومة 10 mΩ: عتبة التحديد ${HB.iLim * HB.rsh * 1e3} mV`, `10 mΩ shunt: ${HB.iLim * HB.rsh * 1e3} mV limit threshold`),
    xLabel: time,
    xUnit: 'µs',
    traces: [tr('v_shunt', '#6366f1', 'mV', w.vsh, x), tr('seuil', '#e11d48', 'mV', x.map(() => HB.iLim * HB.rsh * 1e3), x, true)],
  };
}

function buildCards(p: HbSimParams, v: HbValues, mode: HbMode): HbCard[] {
  const dead = mode === 'broken' || mode === 'nodrive';
  return [
    { label: bi('Rapport cyclique D', 'نسبة الدورة D', 'Duty cycle D'), value: dead ? '—' : pct(v.d), tone: 'emerald' },
    { label: bi('Tension moyenne moteur', 'متوسّط جهد المحرّك', 'Average motor voltage'), value: `${f1(v.vm * Math.sign(p.cmd || 1), 1)} V`, tone: 'orange' },
    { label: bi('Vitesse', 'السرعة', 'Speed'), value: `${f1(v.rpm * Math.sign(p.cmd || 1), 0)} tr/min`, tone: mode === 'limit' ? 'rose' : 'sky' },
    { label: bi('Courant moyen I_M', 'متوسّط التيار I_M', 'Average current I_M'), value: fmtI(v.i), tone: mode === 'limit' || mode === 'overheat' ? 'rose' : 'amber' },
    { label: bi('Ondulation ΔI (crête à crête)', 'التموّج ΔI (قمّة لقمّة)', 'Ripple ΔI (peak to peak)'), value: dead ? '—' : fmtI(v.dil), tone: v.regen ? 'rose' : 'indigo' },
    { label: bi('Couple moteur', 'عزم المحرّك', 'Motor torque'), value: `${f1(v.torque, 3)} N·m`, tone: 'stone' },
    { label: bi('Rendement global', 'المردود الإجمالي', 'Overall efficiency'), value: dead || v.pin === 0 ? '—' : pct(v.eta), tone: 'emerald' },
    { label: bi(`T_j MOSFET (max ${HB.tjMax} °C)`, `T_j لـ MOSFET (الأقصى ${HB.tjMax} °C)`, `MOSFET T_j (max ${HB.tjMax} °C)`), value: mode === 'broken' ? '—' : `${f1(v.tj, 0)} °C`, tone: v.tj > HB.tjMax ? 'rose' : v.tj > 100 ? 'amber' : 'stone' },
  ];
}

function buildStatus(p: HbSimParams, v: HbValues, mode: HbMode, dir: number): { status: BiText; warning?: BiText } {
  const sens = dir > 0 ? bi('avant', 'أمامي', 'forward') : bi('arrière', 'خلفي', 'reverse');
  if (mode === 'broken')
    return {
      status: bi('Conduction croisée : Q1 et Q2 ont court-circuité le bus.', 'توصيل متقاطع: قصّر Q1 وQ2 الخط.', 'Shoot-through: Q1 and Q2 shorted the bus.'),
      warning: bi(
        'Sans temps mort, Q2 se ferme avant que Q1 ait fini de s’ouvrir : le bus de 24 V voit 2 × 18 mΩ, soit plus de 600 A pendant quelques centaines de nanosecondes à chaque commutation. Les MOSFET et le fusible lâchent.',
        'دون زمن ميت ينغلق Q2 قبل أن ينتهي Q1 من الانفتاح: يرى خط 24 V قيمة 2 × 18 mΩ، أي أكثر من 600 A لبضع مئات من النانوثانية عند كل تبديل. تنهار MOSFET والمصهر.',
        'With no dead time, Q2 closes before Q1 has finished opening: the 24 V bus sees 2 × 18 mΩ, over 600 A for a few hundred nanoseconds at each transition. The MOSFETs and the fuse fail.'
      ),
    };
  if (mode === 'nodrive')
    return {
      status: bi('Marche avant impossible : Q4 ne se ferme jamais.', 'السير الأمامي مستحيل: لا ينغلق Q4 أبداً.', 'Forward drive impossible: Q4 never turns on.'),
      warning: bi(
        'La grille de Q4 est en l’air (piste coupée ou résistance de grille ouverte) : la résistance de rappel la tient à 0 V. La diagonale Q1 + Q4 ne se ferme pas, alors que la marche arrière (Q3 + Q2) fonctionne. Mesure : v_GS(Q4) reste à 0 V alors que la sortie LO du pilote commute.',
        'بوابة Q4 معلّقة (مسار مقطوع أو مقاومة بوابة مفتوحة): تثبّتها مقاومة السحب عند 0 V. لا ينغلق القطر Q1 + Q4 بينما يعمل السير الخلفي (Q3 + Q2). القياس: يبقى v_GS(Q4) عند 0 V بينما يبدّل مخرج LO للمشغّل.',
        'Q4’s gate is floating (broken trace or open gate resistor): the pull-down holds it at 0 V. The Q1 + Q4 diagonal never closes, while reverse (Q3 + Q2) works. Measurement: v_GS(Q4) stays at 0 V while the driver’s LO output switches.'
      ),
    };
  if (mode === 'stop') return { status: bi('Commande nulle : les deux MOSFET bas sont fermés, le moteur est freiné.', 'أمر معدوم: MOSFET السفليان مغلقان والمحرّك مكبوح.', 'Zero command: both low-side MOSFETs are on, the motor is braked.') };
  if (mode === 'overheat')
    return {
      status: bi(`Rotor bloqué sans limitation : ${fmtI(v.i)} dans l’induit.`, `دوّار محجوز دون تحديد: ${fmtI(v.i)} في المتحرّض.`, `Locked rotor with no limit: ${fmtI(v.i)} in the armature.`),
      warning: bi(
        `Chaque MOSFET de la diagonale dissipe ${fmtP(v.pMos)} : T_j atteindrait ${f1(v.tj, 0)} °C sans radiateur. Les MOSFET grillent, puis l’isolant du bobinage. La limitation à ${HB.iLim} A sur le shunt sert exactement à ça.`,
        `يبدّد كل MOSFET في القطر ${fmtP(v.pMos)}: تبلغ T_j نحو ${f1(v.tj, 0)} °C دون مشتّت. تحترق MOSFET ثم عازل الملف. التحديد عند ${HB.iLim} A على المقاومة وُضع لهذا بالضبط.`,
        `Each MOSFET of the diagonal dissipates ${fmtP(v.pMos)}: T_j would reach ${f1(v.tj, 0)} °C without a heatsink. The MOSFETs burn, then the winding insulation. The ${HB.iLim} A limit on the shunt exists precisely for this.`
      ),
    };
  if (mode === 'limit')
    return {
      status: bi(
        `Limitation active : I_M plafonné à ${HB.iLim} A, couple maximal ${f1(HB.k * HB.iLim, 2)} N·m. ${v.w === 0 ? 'Le moteur cale.' : ''}`,
        `التحديد مفعّل: I_M محدود عند ${HB.iLim} A وأقصى عزم ${f1(HB.k * HB.iLim, 2)} N·m. ${v.w === 0 ? 'يتوقّف المحرّك.' : ''}`,
        `Current limit active: I_M capped at ${HB.iLim} A, maximum torque ${f1(HB.k * HB.iLim, 2)} N·m. ${v.w === 0 ? 'The motor stalls.' : ''}`
      ),
      warning: bi(
        `Le comparateur coupe la diagonale dès que le shunt dépasse ${HB.iLim * HB.rsh * 1e3} mV : le rapport cyclique effectif tombe à ${pct(v.aEff)}. Le montage survit, mais la charge est trop lourde.`,
        `يقطع المقارن القطر حين تتجاوز المقاومة ${HB.iLim * HB.rsh * 1e3} mV: تنخفض نسبة الدورة الفعلية إلى ${pct(v.aEff)}. ينجو التركيب لكن الحمل ثقيل جداً.`,
        `The comparator cuts the diagonal as soon as the shunt exceeds ${HB.iLim * HB.rsh * 1e3} mV: the effective duty falls to ${pct(v.aEff)}. The circuit survives, but the load is too heavy.`
      ),
    };
  const warn: BiText[] = [];
  if (p.f < 16e3)
    warn.push(
      bi(
        `À ${fmtHz(p.f)}, le découpage est audible : le bobinage siffle.`,
        `عند ${fmtHz(p.f)} يصبح التقطيع مسموعاً: يصفر الملف.`,
        `At ${fmtHz(p.f)} the switching is audible: the winding whines.`
      )
    );
  if (v.regen)
    warn.push(
      bi(
        `Le courant devient négatif en fin de période (I_min = ${fmtI(v.iMin)}) : le moteur renvoie brièvement de l’énergie vers le bus.`,
        `يصبح التيار سالباً في نهاية الدور (I_min = ${fmtI(v.iMin)}): يعيد المحرّك طاقة إلى الخط لفترة وجيزة.`,
        `The current goes negative at the end of the period (I_min = ${fmtI(v.iMin)}): the motor briefly returns energy to the bus.`
      )
    );
  if (v.tj > 100)
    warn.push(bi(`T_j = ${f1(v.tj, 0)} °C : prévoir un radiateur.`, `T_j = ${f1(v.tj, 0)} °C: يلزم مشتّت حراري.`, `T_j = ${f1(v.tj, 0)} °C: a heatsink is needed.`));
  return {
    status: bi(
      `Marche ${sens.fr} : D = ${pct(v.d)} à ${fmtHz(p.f)}, ${f1(v.rpm, 0)} tr/min sous ${f1(v.torque, 3)} N·m, I_M = ${fmtI(v.i)}.`,
      `سير ${sens.ar}: D = ${pct(v.d)} عند ${fmtHz(p.f)}، ${f1(v.rpm, 0)} دورة/دقيقة تحت ${f1(v.torque, 3)} N·m و I_M = ${fmtI(v.i)}.`,
      `${sens.en === 'forward' ? 'Forward' : 'Reverse'} drive: D = ${pct(v.d)} at ${fmtHz(p.f)}, ${f1(v.rpm, 0)} rpm at ${f1(v.torque, 3)} N·m, I_M = ${fmtI(v.i)}.`
    ),
    warning: warn.length ? { fr: warn.map((x) => x.fr).join(' '), ar: warn.map((x) => x.ar).join(' '), en: warn.map((x) => x.en).join(' ') } : undefined,
  };
}

export function computeHbSimulation(p: HbSimParams): HbSimReadout {
  const { v, mode, dir } = solve(p);
  const { status, warning } = buildStatus(p, v, mode, dir);
  return { mode, v, dir, cards: buildCards(p, v, mode), status, warning, plot: buildPlot(p, v, mode, dir) };
}

export function buildHbReport(p: HbSimParams, sim: HbSimReadout, lang: Lang): VoltageCalcReport {
  const v = sim.v;
  const L = (fr: string, ar: string, en: string) => ({ fr, ar, en })[lang];
  const steps: VoltageCalcReport['steps'] = [];
  const a = Math.abs(p.cmd);
  steps.push({
    label: L('Tension moyenne appliquée', 'الجهد المتوسّط المطبَّق', 'Average applied voltage'),
    formula: p.decay === 'slow' ? 'V_m = D·V_bus (D = |c|)' : 'V_m = (2D − 1)·V_bus (D = (1 + c)/2)',
    substitution: p.decay === 'slow' ? `${f1(a, 2)} × ${p.vbus} V` : `(2 × ${f1((1 + p.cmd) / 2, 3)} − 1) × ${p.vbus} V`,
    result: `${f1(a * p.vbus, 2)} V`,
    tone: 'amber',
  });
  if (sim.mode === 'broken' || sim.mode === 'nodrive' || sim.mode === 'stop') {
    return {
      headerTitle: L('Calculs : variateur en pont en H', 'الحسابات: مغيّر السرعة بجسر H', 'Calculations: H-bridge drive'),
      summaryEquation: `V_bus = ${p.vbus} V · c = ${pct(p.cmd)} · f = ${fmtHz(p.f)}`,
      steps,
    };
  }
  steps.push(
    {
      label: L('Courant d’induit (équilibre des couples)', 'تيار المتحرّض (توازن العزوم)', 'Armature current (torque balance)'),
      formula: sim.mode === 'limit' ? 'I = I_lim (limitation)' : v.w === 0 ? 'I = V_m / R_t (rotor bloqué)' : 'I = (T_L + T_f + B·ω) / k',
      substitution: sim.mode === 'limit' ? `${HB.iLim} A` : v.w === 0 ? `${f1(v.vm, 2)} / ${f1(R_T, 3)}` : `(${f1(p.load, 3)} + ${HB.tf} + ${f1(HB.b * v.w, 4)}) / ${HB.k}`,
      result: fmtI(v.i),
      tone: sim.mode === 'run' ? 'amber' : 'rose',
    },
    {
      label: L('Vitesse', 'السرعة', 'Speed'),
      formula: 'ω = (V_m − R_t·I) / k  ;  n = 60·ω / 2π',
      substitution: `(${f1(v.vm, 2)} − ${f1(R_T, 3)} × ${f1(v.i, 2)}) / ${HB.k}`,
      result: `${f1(v.w, 1)} rad/s = ${f1(v.rpm, 0)} tr/min`,
      tone: 'sky',
    },
    {
      label: L('Ondulation du courant', 'تموّج التيار', 'Current ripple'),
      formula: p.decay === 'slow' ? 'ΔI = V_bus·D(1 − D) / (L_a·f)' : 'ΔI = 2·V_bus·D(1 − D) / (L_a·f)',
      substitution: `${p.decay === 'slow' ? '' : '2 × '}${p.vbus} × ${f1(v.d, 3)} × ${f1(1 - v.d, 3)} / (${HB.lA * 1e3} mH × ${fmtHz(p.f)})`,
      result: fmtI(v.dil),
      tone: v.regen ? 'rose' : 'sky',
    },
    {
      label: L('Pertes dans le pont', 'الضياعات في الجسر', 'Bridge losses'),
      formula: 'P = 2·R_DS·I_rms² + V·I·t_sw·f + V_F·I·2t_d·f',
      substitution: `${fmtP(v.losses.cond)} + ${fmtP(v.losses.sw)} + ${fmtP(v.losses.dead)}`,
      result: fmtP(v.losses.cond + v.losses.sw + v.losses.dead),
      tone: 'amber',
    },
    {
      label: L('Température de jonction', 'درجة حرارة الوصلة', 'Junction temperature'),
      formula: 'T_j = T_a + P_MOSFET·R_th(j-a)',
      substitution: `${HB.tAmb} + ${fmtP(v.pMos)} × ${HB.rth} °C/W`,
      result: `${f1(v.tj, 0)} °C`,
      tone: v.tj > HB.tjMax ? 'rose' : 'sky',
    },
    {
      label: L('Rendement global', 'المردود الإجمالي', 'Overall efficiency'),
      formula: 'η = P_méca / P_in = T_L·ω / P_in',
      substitution: `${fmtP(v.pmech)} / ${fmtP(v.pin)}`,
      result: pct(v.eta),
      tone: 'emerald',
    }
  );
  return {
    headerTitle: L('Calculs : variateur en pont en H', 'الحسابات: مغيّر السرعة بجسر H', 'Calculations: H-bridge drive'),
    summaryEquation: `V_bus = ${p.vbus} V · c = ${pct(p.cmd)} · f = ${fmtHz(p.f)} · T_L = ${f1(p.load, 2)} N·m`,
    steps,
  };
}
