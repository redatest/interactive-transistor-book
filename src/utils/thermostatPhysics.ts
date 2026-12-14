// Cas pratique « Thermostat à CTN et relais » : couveuse 37 °C. Alimentation 12 V ; CTN 10 kΩ (B = 3950) en haut d'un
// pont avec R1 = 10 kΩ → entrée inverseuse d'un LM393 ; consigne par potentiomètre → R_in 10 kΩ → entrée non inverseuse,
// hystérésis par R_f vers la sortie. Sortie à collecteur ouvert, tirage R_pu 4,7 kΩ, R_b 4,7 kΩ → BC337 → bobine de relais
// 12 V / 400 Ω avec diode de roue libre 1N4148 ; le contact commande une résistance chauffante de 100 W.
// Enceinte modélisée par une capacité thermique et une résistance vers l'ambiante ; capteur avec retard du premier ordre.
// Unités SI (températures en °C).
import { BiText, Lang } from '../types';
import { VoltageCalcReport } from './voltageCalculations';
import { ScopePlot } from './inductorPhysics';

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });
const f1 = (x: number, d = 1) => x.toFixed(d);

export type ThProbe = 'cycle' | 'ntc' | 'hyst' | 'switch';
export type ThFault = 'none' | 'no-diode' | 'ntc-open' | 'contact-weld';
export type ThMode = 'idle' | 'regulate' | 'weak' | 'chatter' | 'runaway';

export const TH = {
  vcc: 12,
  r25: 10e3,
  beta: 3950,
  r1: 10e3,
  rin: 10e3,
  rpu: 4.7e3,
  rb: 4.7e3,
  vol: 0.1,
  vbe: 0.7,
  vceSat: 0.1,
  rCoil: 400,
  lCoil: 0.5,
  vPull: 9,
  vDrop: 1.2,
  vDiode: 0.75,
  vAval: 50,
  /** enceinte : capacité thermique (J/K) et résistance vers l'ambiante (K/W) */
  cth: 2000,
  rth: 0.5,
  /** constante de temps du capteur (s) */
  tauS: 20,
  /** bruit de mesure crête (V) */
  noise: 0.004,
  tSim: 3600,
  dt: 0.5,
  lifeOps: 100e3,
};

export interface ThSimParams {
  chapterId: number;
  exampleId: string;
  /** consigne (°C) */
  tSet: number;
  /** résistance de réaction (Ω) */
  rf: number;
  tAmb: number;
  /** puissance de la résistance chauffante (W) */
  pHeat: number;
  probe: ThProbe;
  fault: ThFault;
}

export function createDefaultThParams(o: Partial<ThSimParams> = {}): ThSimParams {
  return { chapterId: 1, exampleId: '', tSet: 37, rf: 470e3, tAmb: 20, pHeat: 100, probe: 'cycle', fault: 'none', ...o };
}

const K0 = 273.15;
/** Résistance de la CTN (Ω) à la température t (°C). */
export const ntcR = (t: number) => TH.r25 * Math.exp(TH.beta * (1 / (t + K0) - 1 / (25 + K0)));
/** Tension du pont (entrée inverseuse) ; CTN en haut, R1 en bas : monte avec la température. */
export const bridgeV = (t: number, open = false) => (open ? 0 : (TH.vcc * TH.r1) / (TH.r1 + ntcR(t)));
/** Température correspondant à une tension de pont. */
export function tempOfV(v: number) {
  const r = (TH.vcc * TH.r1) / Math.max(1e-6, v) - TH.r1;
  return 1 / (Math.log(Math.max(1e-9, r) / TH.r25) / TH.beta + 1 / (25 + K0)) - K0;
}
/** Tension haute de la sortie (nœud tiré par R_pu, chargé par R_b et la base de Q1). */
export const vOutHigh = () => TH.vbe + ((TH.vcc - TH.vbe) * TH.rb) / (TH.rpu + TH.rb);

export interface ThValues {
  vOh: number;
  vRef: number;
  vOn: number;
  vOff: number;
  tOn: number;
  tOff: number;
  hystK: number;
  slope: number;
  tMin: number;
  tMax: number;
  tMean: number;
  duty: number;
  cyclesH: number;
  pAvg: number;
  tFirst: number;
  iCoil: number;
  iB: number;
  betaF: number;
  pQ: number;
  vSpike: number;
  eAval: number;
  tRelease: number;
  lifeYears: number;
  tEq: number;
  rNtc: number;
  vNtc: number;
}

export interface ThWave {
  t: number[];
  temp: number[];
  sens: number[];
  relay: number[];
}

export interface ThCard {
  label: BiText;
  value: string;
  tone: 'orange' | 'rose' | 'amber' | 'sky' | 'emerald' | 'indigo' | 'stone';
}

export interface ThSimReadout {
  mode: ThMode;
  v: ThValues;
  cards: ThCard[];
  status: BiText;
  warning?: BiText;
  plot: ScopePlot;
  wave: ThWave;
  /** état du relais en fin de simulation */
  relayOn: boolean;
  heaterOn: boolean;
}

/** Transitoire de coupure de la bobine : t (ms), V_CE, i_bobine. */
export function offTransient(noDiode: boolean) {
  const i0 = (TH.vcc - TH.vceSat) / TH.rCoil;
  const t: number[] = [];
  const vc: number[] = [];
  const ic: number[] = [];
  const dt = 2e-6;
  let i = i0;
  let tRel = 0;
  let e = 0;
  let vMax = 0;
  const iDrop = TH.vDrop / TH.rCoil;
  for (let k = -100; k <= 4000; k++) {
    const tt = k * dt;
    let v: number;
    if (k < 0) v = TH.vceSat;
    else if (i <= 1e-7) {
      i = 0;
      v = TH.vcc;
    } else if (noDiode) {
      // avalanche de Q1 : V_CE bloquée à V_aval ; L di/dt = V_cc − R i − V_aval
      v = TH.vAval;
      const di = ((TH.vcc - TH.rCoil * i - TH.vAval) / TH.lCoil) * dt;
      e += TH.vAval * i * dt;
      i = Math.max(0, i + di);
    } else {
      v = TH.vcc + TH.vDiode;
      i = Math.max(0, i + (-(TH.rCoil * i + TH.vDiode) / TH.lCoil) * dt);
    }
    if (k >= 0 && !tRel && i < iDrop) tRel = tt;
    vMax = Math.max(vMax, v);
    if (k % 10 === 0) {
      t.push(tt * 1e3);
      vc.push(v);
      ic.push((k < 0 ? i0 : i) * 1e3);
    }
  }
  return { t, vc, ic, tRel, e, vMax };
}

export function computeThSimulation(p: ThSimParams): ThSimReadout {
  const open = p.fault === 'ntc-open';
  const weld = p.fault === 'contact-weld';
  const vOh = vOutHigh();
  const a = TH.rin / (TH.rin + p.rf);
  // consigne : V_ref réglé pour que le milieu des deux seuils corresponde à la consigne
  const vMid = bridgeV(p.tSet);
  const vRef = (vMid - a * ((vOh + TH.vol) / 2)) / (1 - a);
  const vOff = vRef * (1 - a) + a * vOh; // seuil haut (sortie haute, chauffe) → coupure
  const vOn = vRef * (1 - a) + a * TH.vol; // seuil bas (sortie basse) → enclenchement
  const tOn = tempOfV(vOn);
  const tOff = tempOfV(vOff);
  const slope = (bridgeV(p.tSet + 0.05) - bridgeV(p.tSet - 0.05)) / 0.1;

  // simulation temporelle
  let T = p.tAmb;
  let Ts = p.tAmb;
  let out = true; // sortie haute = chauffe demandée
  let relay = false;
  let seed = 12345;
  const rnd = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  const W: ThWave = { t: [], temp: [], sens: [], relay: [] };
  const n = Math.round(TH.tSim / TH.dt);
  let sw = 0;
  let onTime = 0;
  let tMin = Infinity;
  let tMax = -Infinity;
  let tSum = 0;
  let nLate = 0;
  let tFirst = 0;
  const late = n / 2;
  for (let k = 0; k <= n; k++) {
    const vt = bridgeV(Ts, open) + (rnd() * 2 - 1) * TH.noise;
    const thr: number = out ? vOff : vOn;
    const newOut: boolean = vt < thr;
    if (newOut !== out) out = newOut;
    const newRelay = out;
    if (newRelay !== relay) {
      if (k > late) sw++;
      relay = newRelay;
    }
    const heat = relay || weld;
    if (!tFirst && T >= p.tSet - 0.5 && p.tSet > p.tAmb) tFirst = k * TH.dt;
    T += ((heat ? p.pHeat : 0) - (T - p.tAmb) / TH.rth) * (TH.dt / TH.cth);
    Ts += ((T - Ts) * TH.dt) / TH.tauS;
    if (k > late) {
      tMin = Math.min(tMin, T);
      tMax = Math.max(tMax, T);
      tSum += T;
      nLate++;
      if (heat) onTime++;
    }
    if (k % 8 === 0) {
      W.t.push((k * TH.dt) / 60);
      W.temp.push(T);
      W.sens.push(Ts);
      W.relay.push(relay ? 1 : 0);
    }
  }
  const duty = onTime / Math.max(1, nLate);
  const cyclesH = (sw / 2) * (3600 / (TH.tSim / 2));
  const tEq = p.tAmb + p.pHeat * TH.rth;
  const tr = offTransient(p.fault === 'no-diode');
  const iCoil = (TH.vcc - TH.vceSat) / TH.rCoil;
  const iB = (TH.vcc - TH.vbe) / (TH.rpu + TH.rb) - (vOh - vRef) / (TH.rin + p.rf);
  const opsH = cyclesH;
  const v: ThValues = {
    vOh,
    vRef,
    vOn,
    vOff,
    tOn,
    tOff,
    hystK: tOff - tOn,
    slope,
    tMin,
    tMax,
    tMean: tSum / Math.max(1, nLate),
    duty,
    cyclesH,
    pAvg: duty * p.pHeat,
    tFirst,
    iCoil,
    iB,
    betaF: iCoil / iB,
    pQ: iCoil * TH.vceSat + iB * TH.vbe,
    vSpike: tr.vMax,
    eAval: tr.e,
    tRelease: tr.tRel * 1e3,
    lifeYears: opsH > 0.01 ? TH.lifeOps / opsH / 24 / 365 : Infinity,
    tEq,
    rNtc: ntcR(p.tSet),
    vNtc: vMid,
  };
  let mode: ThMode;
  if (weld || open || (tMax > p.tSet + 4 && duty > 0.95)) mode = 'runaway';
  else if (p.tSet <= p.tAmb + 0.5 && duty < 0.01) mode = 'idle';
  else if (tEq < tOn + 0.2 || (duty > 0.99 && tMax < tOn)) mode = 'weak';
  else if (cyclesH > 80) mode = 'chatter';
  else mode = 'regulate';
  const cards = buildCards(p, v, mode);
  const { status, warning } = buildStatus(p, v, mode);
  return { mode, v, cards, status, warning, plot: buildPlot(p, v, W, tr), wave: W, relayOn: relay, heaterOn: relay || weld };
}

const fmtT = (t: number) => `${f1(t, 1)} °C`;

function buildCards(p: ThSimParams, v: ThValues, mode: ThMode): ThCard[] {
  return [
    { label: bi('Seuils (marche / arrêt)', 'العتبتان (تشغيل / إيقاف)', 'Thresholds (on / off)'), value: `${f1(v.tOn, 2)} / ${f1(v.tOff, 2)} °C`, tone: 'sky' },
    { label: bi('Hystérésis', 'التخلّف', 'Hysteresis'), value: `${f1(v.hystK, 2)} K (${f1((v.vOff - v.vOn) * 1e3, 0)} mV)`, tone: 'indigo' },
    { label: bi('Température de l’enceinte', 'حرارة الحاضنة', 'Enclosure temperature'), value: `${f1(v.tMin, 1)} … ${f1(v.tMax, 1)} °C`, tone: mode === 'runaway' ? 'rose' : 'orange' },
    { label: bi('Cycles du relais', 'دورات المرحّل', 'Relay cycles'), value: `${f1(v.cyclesH, 0)} /h`, tone: v.cyclesH > 80 ? 'rose' : 'stone' },
    { label: bi('Taux de chauffe', 'نسبة التسخين', 'Heating duty'), value: `${f1(v.duty * 100, 0)} % · ${f1(v.pAvg, 0)} W`, tone: 'amber' },
    { label: bi('Manœuvres par an', 'المناورات في السنة', 'Operations per year'), value: `${f1((v.cyclesH * 8760) / 1e3, 0)} k`, tone: v.cyclesH * 8760 > TH.lifeOps ? 'amber' : 'emerald' },
    { label: bi('Bobine / base Q1', 'الملف / قاعدة Q1', 'Coil / Q1 base'), value: `${f1(v.iCoil * 1e3, 1)} mA / ${f1(v.iB * 1e3, 2)} mA`, tone: 'stone' },
    { label: bi('Pic à la coupure', 'ذروة عند القطع', 'Turn-off spike'), value: `${f1(v.vSpike, 1)} V`, tone: p.fault === 'no-diode' ? 'rose' : 'emerald' },
  ];
}

function buildStatus(p: ThSimParams, v: ThValues, mode: ThMode): { status: BiText; warning?: BiText } {
  const warns: BiText[] = [];
  if (p.fault === 'no-diode')
    warns.push(
      bi(
        `Diode de roue libre absente : à chaque coupure, la bobine (≈ ${TH.lCoil} H, ${f1(v.iCoil * 1e3, 0)} mA) force le collecteur de Q1 jusqu’à son claquage (${TH.vAval} V) et y dissipe ${f1(v.eAval * 1e3, 2)} mJ. Le BC337 finit par lâcher, souvent en court-circuit : le relais reste alors collé.`,
        `دايود العجلة الحرّة غائب: عند كلّ قطع يدفع الملف (≈ ${TH.lCoil} H و${f1(v.iCoil * 1e3, 0)} mA) مجمّع Q1 حتى انهياره (${TH.vAval} V) ويبدّد فيه ${f1(v.eAval * 1e3, 2)} mJ. ينهار BC337 في النهاية، غالباً في قصر: فيبقى المرحّل ملتصقاً.`,
        `Freewheel diode missing: at each turn-off, the coil (≈ ${TH.lCoil} H, ${f1(v.iCoil * 1e3, 0)} mA) drives Q1’s collector into breakdown (${TH.vAval} V) and dumps ${f1(v.eAval * 1e3, 2)} mJ there. The BC337 eventually fails, often shorted: the relay then stays on.`
      )
    );
  if (p.fault === 'ntc-open')
    warns.push(
      bi(
        `CTN coupée : l’entrée inverseuse tombe à 0 V, le comparateur croit l’enceinte glaciale et chauffe sans arrêt jusqu’à ${fmtT(v.tEq)}. Avec la CTN en bas du pont, la même coupure aurait signifié « trop chaud » : chauffage coupé (sécurité positive).`,
        `الـ CTN مقطوعة: ينخفض المدخل العاكس إلى 0 V فيظنّ المقارن أن الحاضنة متجمّدة ويسخّن دون توقّف حتى ${fmtT(v.tEq)}. لو كانت CTN أسفل القنطرة لعنى القطع نفسه «ساخن جداً»: يُقطع التسخين (أمان إيجابي).`,
        `NTC open: the inverting input drops to 0 V, the comparator thinks the enclosure is freezing and heats non-stop up to ${fmtT(v.tEq)}. With the NTC at the bottom of the divider, the same break would have meant “too hot”: heater off (fail-safe).`
      )
    );
  if (p.fault === 'contact-weld')
    warns.push(
      bi(
        `Contacts soudés : la régulation fonctionne (bobine coupée au-dessus de ${fmtT(v.tOff)}), mais le contact reste fermé. L’enceinte monte vers ${fmtT(v.tEq)}. Seul un thermostat de sécurité indépendant (bilame) peut couper.`,
        `تماسات ملحومة: يعمل التنظيم (يُقطع الملف فوق ${fmtT(v.tOff)})، لكن التماس يبقى مغلقاً. ترتفع الحاضنة نحو ${fmtT(v.tEq)}. وحده منظّم حرارة أمان مستقلّ (ثنائي المعدن) يستطيع القطع.`,
        `Welded contacts: regulation works (coil released above ${fmtT(v.tOff)}), but the contact stays closed. The enclosure heads to ${fmtT(v.tEq)}. Only an independent safety thermostat (bimetal) can cut it.`
      )
    );
  if (mode === 'chatter')
    warns.push(
      bi(
        `Battement : ${f1(v.cyclesH, 0)} commutations par heure. L’hystérésis (${f1((v.vOff - v.vOn) * 1e3, 0)} mV) est trop faible face au bruit (±${TH.noise * 1e3} mV) et au retard du capteur ; les 100 000 manœuvres garanties à charge nominale sont atteintes en ${f1(v.lifeYears * 365, 0)} jours.`,
        `ارتجاف: ${f1(v.cyclesH, 0)} تبديلاً في الساعة. التخلّف (${f1((v.vOff - v.vOn) * 1e3, 0)} mV) ضعيف جداً أمام الضجيج (±${TH.noise * 1e3} mV) وتأخّر الحسّاس؛ تُبلغ 100 000 مناورة المضمونة عند الحمل الاسمي في ${f1(v.lifeYears * 365, 0)} يوماً.`,
        `Chatter: ${f1(v.cyclesH, 0)} switchings per hour. The hysteresis (${f1((v.vOff - v.vOn) * 1e3, 0)} mV) is too small against noise (±${TH.noise * 1e3} mV) and sensor lag; the 100,000 operations guaranteed at rated load are used up in ${f1(v.lifeYears * 365, 0)} days.`
      )
    );
  const warning = warns.length ? { fr: warns.map((x) => x.fr).join(' '), ar: warns.map((x) => x.ar).join(' '), en: warns.map((x) => x.en).join(' ') } : undefined;
  if (mode === 'idle')
    return { status: bi(`Consigne ${fmtT(p.tSet)} sous l’ambiante (${fmtT(p.tAmb)}) : le chauffage ne s’enclenche jamais.`, `القيمة المرجعية ${fmtT(p.tSet)} تحت المحيط (${fmtT(p.tAmb)}): لا يشتغل التسخين أبداً.`, `Set point ${fmtT(p.tSet)} below ambient (${fmtT(p.tAmb)}): the heater never turns on.`), warning };
  if (mode === 'weak')
    return {
      status: bi(
        `Chauffage insuffisant : ${p.pHeat} W ne peuvent porter l’enceinte qu’à ${fmtT(v.tEq)} (${TH.rth} K/W), sous le seuil de ${fmtT(v.tOn)}. Le relais reste collé, la consigne n’est jamais atteinte.`,
        `تسخين غير كافٍ: لا يستطيع ${p.pHeat} W رفع الحاضنة إلا إلى ${fmtT(v.tEq)} ‏(${TH.rth} K/W)، تحت العتبة ${fmtT(v.tOn)}. يبقى المرحّل ملتصقاً ولا تُبلغ القيمة المرجعية أبداً.`,
        `Heater too weak: ${p.pHeat} W can only bring the enclosure to ${fmtT(v.tEq)} (${TH.rth} K/W), below the ${fmtT(v.tOn)} threshold. The relay stays on and the set point is never reached.`
      ),
      warning,
    };
  const status = bi(
    `Enceinte entre ${fmtT(v.tMin)} et ${fmtT(v.tMax)} (consigne ${fmtT(p.tSet)}, seuils ${f1(v.tOn, 2)} / ${f1(v.tOff, 2)} °C). Relais : ${f1(v.cyclesH, 0)} cycles/h, chauffe ${f1(v.duty * 100, 0)} % du temps.`,
    `الحاضنة بين ${fmtT(v.tMin)} و${fmtT(v.tMax)} (القيمة المرجعية ${fmtT(p.tSet)}، العتبتان ${f1(v.tOn, 2)} / ${f1(v.tOff, 2)} °C). المرحّل: ${f1(v.cyclesH, 0)} دورة/ساعة، تسخين ${f1(v.duty * 100, 0)} % من الوقت.`,
    `Enclosure between ${fmtT(v.tMin)} and ${fmtT(v.tMax)} (set point ${fmtT(p.tSet)}, thresholds ${f1(v.tOn, 2)} / ${f1(v.tOff, 2)} °C). Relay: ${f1(v.cyclesH, 0)} cycles/h, heating ${f1(v.duty * 100, 0)} % of the time.`
  );
  return { status, warning };
}

function buildPlot(p: ThSimParams, v: ThValues, w: ThWave, tr: ReturnType<typeof offTransient>): ScopePlot {
  if (p.probe === 'ntc') {
    const r: [number, number][] = [];
    const vb: [number, number][] = [];
    for (let t = 0; t <= 80; t += 1) {
      r.push([t, ntcR(t) / 1e3]);
      vb.push([t, bridgeV(t, p.fault === 'ntc-open')]);
    }
    return {
      title: bi('CTN 10 kΩ (B = 3950) : résistance et tension du pont en fonction de la température', 'CTN ‏10 kΩ (B = 3950): المقاومة وجهد القنطرة بدلالة الحرارة', '10 kΩ NTC (B = 3950): resistance and divider voltage versus temperature'),
      xLabel: bi('Température', 'الحرارة', 'Temperature'),
      xUnit: '°C',
      traces: [
        { label: 'R_CTN', color: '#0ea5e9', unit: 'kΩ', points: r },
        { label: 'V_pont', color: '#f97316', unit: 'V', points: vb },
        { label: 'V_on', color: '#10b981', unit: 'V', points: [[0, v.vOn], [80, v.vOn]], dashed: true },
        { label: 'V_off', color: '#f43f5e', unit: 'V', points: [[0, v.vOff], [80, v.vOff]], dashed: true },
      ],
    };
  }
  if (p.probe === 'hyst') {
    const lo = v.tOn - Math.max(1, 2 * v.hystK);
    const hi = v.tOff + Math.max(1, 2 * v.hystK);
    const up: [number, number][] = [[lo, v.vOh], [v.tOff, v.vOh], [v.tOff, TH.vol], [hi, TH.vol]];
    const dn: [number, number][] = [[hi, TH.vol], [v.tOn, TH.vol], [v.tOn, v.vOh], [lo, v.vOh]];
    return {
      title: bi('Comparateur à hystérésis : sortie en fonction de la température mesurée', 'مقارن بالتخلّف: المخرج بدلالة الحرارة المقاسة', 'Hysteresis comparator: output versus measured temperature'),
      xLabel: bi('Température du capteur', 'حرارة الحسّاس', 'Sensor temperature'),
      xUnit: '°C',
      traces: [
        { label: 'T ↗', color: '#f43f5e', unit: 'V', points: up },
        { label: 'T ↘', color: '#0ea5e9', unit: 'V', points: dn, dashed: true },
      ],
    };
  }
  if (p.probe === 'switch')
    return {
      title: bi('Coupure de la bobine : tension collecteur de Q1 et courant de bobine', 'قطع الملف: جهد مجمّع Q1 وتيار الملف', 'Coil turn-off: Q1 collector voltage and coil current'),
      xLabel: bi('Temps', 'الزمن', 'Time'),
      xUnit: 'ms',
      traces: [
        { label: 'V_CE', color: '#f97316', unit: 'V', points: tr.t.map((t, k) => [t, tr.vc[k]] as [number, number]) },
        { label: 'i_bobine', color: '#0ea5e9', unit: 'mA', points: tr.t.map((t, k) => [t, tr.ic[k]] as [number, number]) },
      ],
    };
  return {
    title: bi('Une heure de fonctionnement : température de l’enceinte, du capteur et état du relais', 'ساعة تشغيل: حرارة الحاضنة والحسّاس وحالة المرحّل', 'One hour of operation: enclosure and sensor temperature, relay state'),
    xLabel: bi('Temps', 'الزمن', 'Time'),
    xUnit: 'min',
    traces: [
      { label: 'T', color: '#f97316', unit: '°C', points: w.t.map((t, k) => [t, w.temp[k]] as [number, number]) },
      { label: 'T_capteur', color: '#8b5cf6', unit: '°C', points: w.t.map((t, k) => [t, w.sens[k]] as [number, number]), dashed: true },
      { label: 'relais', color: '#0ea5e9', unit: '1', points: w.t.map((t, k) => [t, w.relay[k]] as [number, number]) },
    ],
  };
}

export function buildThReport(p: ThSimParams, sim: ThSimReadout, lang: Lang): VoltageCalcReport {
  const v = sim.v;
  const L = (fr: string, ar: string, en: string) => ({ fr, ar, en })[lang];
  const a = TH.rin / (TH.rin + p.rf);
  return {
    headerTitle: L('Calculs : thermostat à CTN et relais', 'الحسابات: منظّم حرارة بـ CTN ومرحّل', 'Calculations: NTC thermostat with relay'),
    summaryEquation: `${fmtT(p.tSet)} · R_f ${f1(p.rf / 1e3, 0)} kΩ · ${p.pHeat} W · ${fmtT(p.tAmb)}`,
    steps: [
      { label: L('CTN à la consigne', 'CTN عند القيمة المرجعية', 'NTC at set point'), formula: 'R = R₂₅·exp(B(1/T − 1/298,15))', substitution: `B = ${TH.beta}, T = ${f1(p.tSet + K0, 2)} K`, result: `${f1(v.rNtc / 1e3, 2)} kΩ`, tone: 'sky' },
      { label: L('Tension du pont', 'جهد القنطرة', 'Divider voltage'), formula: 'V = 12·R1 / (R1 + R_CTN)', substitution: `12 × 10 / (10 + ${f1(v.rNtc / 1e3, 2)})`, result: `${f1(v.vNtc, 3)} V`, tone: 'sky' },
      { label: L('Sensibilité', 'الحساسية', 'Sensitivity'), formula: 'dV/dT', substitution: L('autour de la consigne', 'حول القيمة المرجعية', 'around the set point'), result: `${f1(v.slope * 1e3, 0)} mV/K`, tone: 'amber' },
      { label: L('Hystérésis en tension', 'التخلّف بالجهد', 'Voltage hysteresis'), formula: 'ΔV = (V_OH − V_OL)·R_in / (R_in + R_f)', substitution: `(${f1(v.vOh, 2)} − ${TH.vol}) × ${f1(a * 1e3, 2)}‰`, result: `${f1((v.vOff - v.vOn) * 1e3, 1)} mV`, tone: 'emerald' },
      { label: L('Hystérésis en température', 'التخلّف بالحرارة', 'Temperature hysteresis'), formula: 'ΔT ≈ ΔV / (dV/dT)', substitution: `${f1((v.vOff - v.vOn) * 1e3, 1)} mV / ${f1(v.slope * 1e3, 0)} mV/K`, result: `${f1(v.hystK, 2)} K`, tone: 'emerald' },
      { label: L('Bobine et base de Q1', 'الملف وقاعدة Q1', 'Coil and Q1 base'), formula: 'I_C = (12 − V_CE,sat)/R_bob, β_forcé = I_C/I_B', substitution: `${f1(v.iCoil * 1e3, 1)} mA / ${f1(v.iB * 1e3, 2)} mA`, result: `β = ${f1(v.betaF, 0)}`, tone: 'sky' },
      { label: L('Équilibre thermique', 'التوازن الحراري', 'Thermal equilibrium'), formula: 'T_max = T_a + P·R_th', substitution: `${p.tAmb} + ${p.pHeat} × ${TH.rth}`, result: fmtT(v.tEq), tone: v.tEq > p.tSet ? 'emerald' : 'rose' },
    ],
  };
}
