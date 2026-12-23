export type TriText = { fr: string; ar: string; en: string };

export type RealMachineId = 'washing-machine';

export interface RealMachineMeta {
  id: RealMachineId;
  code: string;
  title: TriText;
  subtitle: TriText;
  powerSpec: string;
  tags: string[];
  available: boolean;
}

export const REAL_MACHINES: RealMachineMeta[] = [
  {
    id: 'washing-machine',
    code: 'M-01',
    title: {
      fr: 'Machine à laver (hublot)',
      ar: 'غسّالة ملابس (تحميل أمامي)',
      en: 'Front-Load Washing Machine',
    },
    subtitle: {
      fr: 'Tambour animé, cycle automatique, triac moteur, relais chauffage, NTC, pressostat, carte PCB 3D et pannes réelles.',
      ar: 'أسطوانة متحركة، دورة آلية، ترياك المحرّك، مرحّل التسخين، حسّاس NTC، ضغط الماء، لوحة PCB ثلاثية الأبعاد وأعطال حقيقية.',
      en: 'Live tumbling drum, automatic cycle, motor triac, heater relay, NTC, pressure switch, 3D PCB and real faults.',
    },
    powerSpec: '230 V~ · 50 Hz · 2,2 kW',
    tags: ['Triac', 'SMPS', 'NTC', 'Tachy', 'Pressostat'],
    available: true,
  },
];

export const UPCOMING_MACHINES: { code: string; title: TriText; tags: string[] }[] = [
  {
    code: 'M-02',
    title: { fr: 'Lave-vaisselle', ar: 'جلّاية صحون', en: 'Dishwasher' },
    tags: ['Aquastop', 'Chauffage', 'Pompe'],
  },
  {
    code: 'M-03',
    title: { fr: 'Réfrigérateur Inverter', ar: 'ثلاجة إنفرتر', en: 'Inverter Fridge' },
    tags: ['IGBT', 'Compresseur', 'Dégivrage'],
  },
  {
    code: 'M-04',
    title: { fr: 'Micro-ondes', ar: 'ميكروويف', en: 'Microwave Oven' },
    tags: ['Magnétron', 'HT', 'Relais'],
  },
];

export type WashPhase = 'fill' | 'heat' | 'wash' | 'rinse' | 'drain' | 'spin';

export interface WashPhaseMeta {
  id: WashPhase;
  step: string;
  label: TriText;
  targetWaterPct: number;
  durationSec: number;
  usesHeater: boolean;
  usesInlet: boolean;
  usesDrain: boolean;
  usesFoam: boolean;
}

export const WASH_PHASES: WashPhaseMeta[] = [
  {
    id: 'fill',
    step: '1',
    label: { fr: 'Remplissage', ar: 'التعبئة', en: 'Fill' },
    targetWaterPct: 68,
    durationSec: 7,
    usesHeater: false,
    usesInlet: true,
    usesDrain: false,
    usesFoam: true,
  },
  {
    id: 'heat',
    step: '2',
    label: { fr: 'Chauffage', ar: 'التسخين', en: 'Heat' },
    targetWaterPct: 68,
    durationSec: 9,
    usesHeater: true,
    usesInlet: false,
    usesDrain: false,
    usesFoam: true,
  },
  {
    id: 'wash',
    step: '3',
    label: { fr: 'Lavage', ar: 'الغسل', en: 'Wash' },
    targetWaterPct: 68,
    durationSec: 12,
    usesHeater: false,
    usesInlet: false,
    usesDrain: false,
    usesFoam: true,
  },
  {
    id: 'rinse',
    step: '4',
    label: { fr: 'Rinçage', ar: 'الشطف', en: 'Rinse' },
    targetWaterPct: 74,
    durationSec: 9,
    usesHeater: false,
    usesInlet: true,
    usesDrain: false,
    usesFoam: false,
  },
  {
    id: 'drain',
    step: '5',
    label: { fr: 'Vidange', ar: 'التصريف', en: 'Drain' },
    targetWaterPct: 0,
    durationSec: 6,
    usesHeater: false,
    usesInlet: false,
    usesDrain: true,
    usesFoam: false,
  },
  {
    id: 'spin',
    step: '6',
    label: { fr: 'Essorage', ar: 'العصر', en: 'Spin' },
    targetWaterPct: 0,
    durationSec: 10,
    usesHeater: false,
    usesInlet: false,
    usesDrain: true,
    usesFoam: false,
  },
];

export type WashFaultId =
  | 'none'
  | 'heater-open'
  | 'pump-jam'
  | 'ntc-drift'
  | 'tacho-open'
  | 'door-lock'
  | 'inlet-valve'
  | 'triac-short';

export interface WashFaultMeta {
  id: WashFaultId;
  code: string;
  label: TriText;
  hint: TriText;
}

export const WASH_FAULTS: WashFaultMeta[] = [
  {
    id: 'none',
    code: 'OK',
    label: { fr: 'Fonctionnement normal', ar: 'تشغيل طبيعي', en: 'Normal operation' },
    hint: {
      fr: 'Tous les actionneurs et capteurs répondent conformément à la consigne.',
      ar: 'جميع المشغّلات والحسّاسات تستجيب وفق الإعداد المطلوب.',
      en: 'All actuators and sensors respond according to setpoint.',
    },
  },
  {
    id: 'inlet-valve',
    code: 'E01',
    label: { fr: 'Électrovanne coincée', ar: 'صمّام دخول الماء عالق', en: 'Inlet valve stuck' },
    hint: {
      fr: 'Vérifiez la bobine de l’électrovanne (~3,5 kΩ), le tamis d’arrivée d’eau et la commande triac.',
      ar: 'افحص ملف صمّام الدخول (~3.5 kΩ)، ومصفاة الماء، ودارة الترياك.',
      en: 'Check the solenoid coil (~3.5 kΩ), inlet mesh filter, and its triac driver.',
    },
  },
  {
    id: 'pump-jam',
    code: 'E02',
    label: { fr: 'Pompe de vidange bloquée', ar: 'مضخّة التصريف مسدودة', en: 'Drain pump jammed' },
    hint: {
      fr: 'Inspectez le filtre à peluches et la turbine ; mesurez ~160 Ω sur la pompe et 230 V~ aux bornes.',
      ar: 'افحص الفلتر والعنفة؛ قِس ~160 Ω على المضخّة وتأكّد من وجود 230 V~ على طرفيها.',
      en: 'Inspect the lint filter and impeller; measure ~160 Ω across the pump and 230 V~ at its leads.',
    },
  },
  {
    id: 'heater-open',
    code: 'E03',
    label: { fr: 'Résistance chauffante coupée', ar: 'سخّان الماء مقطوع', en: 'Heater element open' },
    hint: {
      fr: 'Une résistance 2000 W saine mesure ~26 Ω (hors tension). Vérifiez aussi le relais K1 sur la carte.',
      ar: 'المقاومة السليمة 2000 W تقيس ~26 Ω (دون كهرباء). افحص أيضاً المرحّل K1 على البطاقة.',
      en: 'A healthy 2000 W element reads ~26 Ω (powered off). Also check relay K1 on the PCB.',
    },
  },
  {
    id: 'ntc-drift',
    code: 'E04',
    label: { fr: 'Sonde NTC dérivée (faux chaud)', ar: 'انحراف حسّاس الحرارة NTC', en: 'NTC sensor drifted' },
    hint: {
      fr: 'La sonde lit une température bien trop élevée : le chauffage se coupe trop tôt. Comparez à 10 kΩ @ 25 °C.',
      ar: 'يقرأ الحسّاس حرارة مرتفعة زائفة فيتوقف التسخين مبكراً. قارن بقيمة 10 kΩ عند 25 °C.',
      en: 'The sensor reads far too hot so heating stops early. Compare against 10 kΩ @ 25 °C.',
    },
  },
  {
    id: 'door-lock',
    code: 'E05',
    label: { fr: 'Verrou de porte PTC HS', ar: 'قفل الباب الحراري PTC تالف', en: 'PTC door lock failed' },
    hint: {
      fr: 'Sans retour « porte verrouillée », la carte interdit l’arrivée d’eau, le chauffage et l’essorage.',
      ar: 'بدون إشارة إغلاق الباب تمنع البطاقة دخول الماء والتسخين والعصر.',
      en: 'Without the door-locked feedback contact, the board blocks fill, heat, and spin.',
    },
  },
  {
    id: 'tacho-open',
    code: 'E06',
    label: { fr: 'Tachymètre moteur coupé', ar: 'ملف حساس السرعة مقطوع', en: 'Motor tachometer open' },
    hint: {
      fr: 'Sans impulsion tachy, le MCU perd la boucle de vitesse : emballement bref puis mise en sécurité.',
      ar: 'بدون نبضات التاكو يفقد المعالج حلقة السرعة فيتسارع المحرّك لحظياً ثم يدخل وضع الحماية.',
      en: 'With no tacho pulses the MCU loses speed feedback: brief runaway surge then safety lockout.',
    },
  },
  {
    id: 'triac-short',
    code: 'E07',
    label: { fr: 'Triac moteur en court-circuit', ar: 'ترياك المحرّك في قصر كهربائي', en: 'Motor triac shorted' },
    hint: {
      fr: 'Le moteur reçoit la pleine onde 230 V~ (α = 0°) en permanence : rotation brutale incontrôlable.',
      ar: 'يستقبل المحرّك كامل موجة 230 V~ باستمرار (α = 0°) مما يسبب دوراناً مفاجئاً خارج السيطرة.',
      en: 'Motor receives full 230 V~ mains (α = 0°) continuously: violent uncontrolled spin.',
    },
  },
];

export type WashSubsystemId =
  | 'drum'
  | 'pcb'
  | 'valve'
  | 'pressostat'
  | 'door'
  | 'heater'
  | 'pump'
  | 'motor';

export interface WashSubsystemMeta {
  id: WashSubsystemId;
  code: string;
  label: TriText;
  role: TriText;
  nominal: TriText;
}

export const WASH_SUBSYSTEMS: WashSubsystemMeta[] = [
  {
    id: 'drum',
    code: 'M1',
    label: { fr: 'Tambour & linge', ar: 'الأسطوانة والغسيل', en: 'Drum & load' },
    role: {
      fr: 'Brasse le linge en alternance horaire/anti-horaire durant le lavage, puis le plaque par force centrifuge à l’essorage.',
      ar: 'يقلّب الغسيل بالتناوب يميناً ويساراً أثناء الغسل ثم يدفعه بقوة الطرد المركزي أثناء العصر.',
      en: 'Tumbles laundry CW/CCW during wash, then pins it centrifugally against the wall during spin.',
    },
    nominal: { fr: '45 tr/min (lavage) · 400–1400 tr/min (essorage)', ar: '45 د/د (غسل) · 400–1400 د/د (عصر)', en: '45 rpm (wash) · 400–1400 rpm (spin)' },
  },
  {
    id: 'pcb',
    code: 'PCB',
    label: { fr: 'Carte de puissance', ar: 'لوحة القدرة والتحكّم', en: 'Main control PCB' },
    role: {
      fr: 'Convertit 230 V~ en 5 V/12 V (SMPS LNK304), lit les capteurs et pilote les actionneurs via triacs et relais.',
      ar: 'تحوّل 230 V~ إلى 5 V/12 V وتقرأ الحسّاسات وتقود المشغّلات عبر الترياك والمرحّل.',
      en: 'Converts 230 V~ to 5 V/12 V (LNK304 SMPS), reads sensors, and drives actuators with triacs and relay.',
    },
    nominal: { fr: 'Bus DC 325 V · Logique 5 V / 12 V', ar: 'ناقل مستمر 325 V · منطق 5 V / 12 V', en: '325 V DC bus · 5 V / 12 V logic' },
  },
  {
    id: 'valve',
    code: 'EV1',
    label: { fr: 'Électrovanne d’arrivée', ar: 'صمّام دخول الماء', en: 'Inlet solenoid valve' },
    role: {
      fr: 'Ouvre l’eau propre vers le bac à lessive dès qu’elle est alimentée en 230 V~ par son triac dédié.',
      ar: 'يفتح الماء النظيف نحو درج المسحوق فور تغذيته بـ 230 V~ عبر الترياك المخصّص.',
      en: 'Opens fresh water into the detergent drawer whenever driven with 230 V~ by its triac.',
    },
    nominal: { fr: '230 V~ · R ≈ 3,5 kΩ', ar: '230 V~ · R ≈ 3.5 kΩ', en: '230 V~ · R ≈ 3.5 kΩ' },
  },
  {
    id: 'pressostat',
    code: 'PR1',
    label: { fr: 'Pressostat électronique', ar: 'حسّاس مستوى الماء', en: 'Electronic pressure switch' },
    role: {
      fr: 'Mesure la pression d’air comprimé par l’eau dans la chambre de compression et envoie une fréquence au MCU.',
      ar: 'يقيس ضغط الهواء المحصور بالماء ويرسل تردداً متناسباً مع المستوى إلى المعالج.',
      en: 'Measures trapped air pressure from the tub water and sends a proportional frequency to the MCU.',
    },
    nominal: { fr: '26,5 kHz (vide) → 21,8 kHz (plein)', ar: '26.5 kHz (فارغ) ← 21.8 kHz (ممتلئ)', en: '26.5 kHz (empty) → 21.8 kHz (full)' },
  },
  {
    id: 'door',
    code: 'SW1',
    label: { fr: 'Verrou de porte PTC', ar: 'قفل الباب الحراري PTC', en: 'PTC door interlock' },
    role: {
      fr: 'Une pastille PTC chauffe un bilame qui verrouille le hublot et ferme le contact de sécurité secteur.',
      ar: 'تسخّن قطعة PTC شريحة ثنائية المعدن فتقفل الباب وتغلق تماس الأمان الرئيسي.',
      en: 'A PTC wafer heats a bimetal strip that locks the door and closes the mains safety contact.',
    },
    nominal: { fr: 'Verrouillage ~2 s · R ≈ 800 Ω', ar: 'إقفال ~2 ثا · R ≈ 800 Ω', en: 'Locks in ~2 s · R ≈ 800 Ω' },
  },
  {
    id: 'heater',
    code: 'EH1',
    label: { fr: 'Résistance 2000 W + NTC', ar: 'السخّان 2000 W + NTC', en: '2000 W heater + NTC' },
    role: {
      fr: 'Chauffe le bain lessiviel sous contrôle de la thermistance NTC. Pilotée par le relais de puissance K1.',
      ar: 'يسخّن الماء بإشراف مقاومة NTC الحرارية ويُقاد عبر المرحّل K1.',
      en: 'Heats the wash water under NTC thermistor feedback. Switched by power relay K1.',
    },
    nominal: { fr: '2000 W · ~26 Ω · NTC 10 kΩ @ 25 °C', ar: '2000 W · ~26 Ω · NTC 10 kΩ @ 25 °C', en: '2000 W · ~26 Ω · NTC 10 kΩ @ 25 °C' },
  },
  {
    id: 'pump',
    code: 'P1',
    label: { fr: 'Pompe de vidange', ar: 'مضخّة التصريف', en: 'Drain pump' },
    role: {
      fr: 'Pompe synchrone 30 W évacuant l’eau sale avant le rinçage et pendant tout l’essorage.',
      ar: 'مضخّة متزامنة 30 W تفرّغ الماء قبل الشطف وخلال كامل مرحلة العصر.',
      en: '30 W synchronous pump discharging greywater before rinse and throughout spin.',
    },
    nominal: { fr: '230 V~ · 30 W · ~160 Ω', ar: '230 V~ · 30 W · ~160 Ω', en: '230 V~ · 30 W · ~160 Ω' },
  },
  {
    id: 'motor',
    code: 'MOT',
    label: { fr: 'Moteur universel + tachy', ar: 'المحرّك العام + تاكو', en: 'Universal motor + tacho' },
    role: {
      fr: 'Vitesse réglée par angle d’amorçage du triac Q1. La bobine tachy renvoie la vitesse réelle au microcontrôleur.',
      ar: 'تُضبط سرعته بزاوية قدح الترياك Q1 بينما يرسل ملف التاكو السرعة الفعلية للمعالج.',
      en: 'Speed controlled by triac Q1 firing angle. The tachometer coil feeds real RPM back to the MCU.',
    },
    nominal: { fr: 'Tachy ≈ 70–180 Ω · 8 impulsions/tr', ar: 'تاكو ≈ 70–180 Ω · 8 نبضات/دورة', en: 'Tacho ≈ 70–180 Ω · 8 pulses/rev' },
  },
];

export interface WashSimParams {
  phase: WashPhase;
  running: boolean;
  doorClosed: boolean;
  targetTempC: number;
  waterTempC: number;
  waterLevelPct: number;
  spinRpmSet: number;
  loadKg: number;
  fault: WashFaultId;
  /** Elapsed time inside current phase (seconds) for alternating tumble & demo surges */
  phaseTimeSec: number;
}

export interface WashSimState {
  phaseMeta: WashPhaseMeta;
  doorLocked: boolean;
  inletValveOn: boolean;
  heaterOn: boolean;
  drainPumpOn: boolean;
  pumpJammed: boolean;
  waterJetOn: boolean;
  foamLevel: number;
  actualRpm: number;
  motorDir: 'cw' | 'ccw' | 'stop';
  triacAngleDeg: number;
  heaterPowerW: number;
  motorPowerW: number;
  totalPowerW: number;
  mainsCurrentA: number;
  ntcTrueTempC: number;
  ntcMeasuredTempC: number;
  ntcKOhm: number;
  ntcTrueKOhm: number;
  pressostatHz: number;
  tachoHz: number;
  triacHeat: number;
  pumpHeat: number;
  errorCode: string | null;
  statusLabel: TriText;
}

/** NTC 10 kΩ @ 25 °C (β = 3950 K) */
export function ntcResistanceKOhm(tempC: number): number {
  const tk = Math.max(250, tempC + 273.15);
  return 10 * Math.exp(3950 * (1 / tk - 1 / 298.15));
}

export function pressostatFrequencyHz(waterPct: number): number {
  const clamped = Math.max(0, Math.min(100, waterPct));
  return 26500 - (clamped / 100) * 4700;
}

export function computeWashSimulation(p: WashSimParams): WashSimState {
  const phaseMeta = WASH_PHASES.find((x) => x.id === p.phase) ?? WASH_PHASES[0];
  const ntcTrueTempC = p.waterTempC;
  const ntcMeasuredTempC = p.fault === 'ntc-drift' ? Math.min(105, p.waterTempC + 48) : p.waterTempC;
  const ntcTrueKOhm = ntcResistanceKOhm(ntcTrueTempC);
  const ntcKOhm = ntcResistanceKOhm(ntcMeasuredTempC);
  const pressostatHz = pressostatFrequencyHz(p.waterLevelPct);

  const doorFault = p.fault === 'door-lock';
  const doorLocked = p.doorClosed && !doorFault && (p.running || p.phase === 'spin' || p.phase === 'heat');
  const canOperate = p.running && p.doorClosed && !doorFault;

  // Error detection by real-world symptoms
  let errorCode: string | null = null;
  if (p.fault === 'door-lock' && p.running) errorCode = 'E05';
  else if (p.fault === 'triac-short' && p.doorClosed) errorCode = 'E07';
  else if (p.fault === 'inlet-valve' && p.running && phaseMeta.usesInlet && p.waterLevelPct < 45) errorCode = 'E01';
  else if (p.fault === 'pump-jam' && p.running && phaseMeta.usesDrain && p.waterLevelPct > 8) errorCode = 'E02';
  else if (p.fault === 'heater-open' && p.running && p.phase === 'heat') errorCode = 'E03';
  else if (p.fault === 'ntc-drift' && (p.phase === 'heat' || p.phase === 'wash')) errorCode = 'E04';
  else if (p.fault === 'tacho-open' && p.running && (p.phase === 'wash' || p.phase === 'rinse' || p.phase === 'spin')) errorCode = 'E06';

  const inletValveOn = canOperate && phaseMeta.usesInlet && p.waterLevelPct < phaseMeta.targetWaterPct - 1 && p.fault !== 'inlet-valve';
  const waterJetOn = inletValveOn;

  const needHeat = canOperate && p.phase === 'heat' && p.waterLevelPct >= 35 && ntcMeasuredTempC < p.targetTempC - 0.5;
  const heaterOn = needHeat && p.fault !== 'heater-open';
  const heaterPowerW = heaterOn ? 2000 : 0;

  const drainPumpOn = canOperate && phaseMeta.usesDrain && (p.waterLevelPct > 1 || p.phase === 'spin');
  const pumpJammed = drainPumpOn && p.fault === 'pump-jam';

  // Motor & Triac firing angle control
  let actualRpm = 0;
  let motorDir: 'cw' | 'ccw' | 'stop' = 'stop';
  let triacAngleDeg = 180;

  if (p.fault === 'triac-short' && p.doorClosed) {
    // Triac shorted: full mains wave permanently drives motor dangerously fast
    actualRpm = Math.min(1550, 1280 + 180 * Math.sin(p.phaseTimeSec * 4));
    motorDir = 'cw';
    triacAngleDeg = 0;
  } else if (canOperate) {
    const cycleMod = p.phaseTimeSec % 6;
    const altDir: 'cw' | 'ccw' | 'stop' = cycleMod < 2.2 ? 'cw' : cycleMod < 3.0 ? 'stop' : cycleMod < 5.2 ? 'ccw' : 'stop';

    if (p.phase === 'fill' || p.phase === 'heat') {
      motorDir = p.waterLevelPct > 25 ? altDir : 'stop';
      actualRpm = motorDir === 'stop' ? 0 : 38;
      triacAngleDeg = motorDir === 'stop' ? 180 : 126;
    } else if (p.phase === 'wash' || p.phase === 'rinse') {
      if (p.fault === 'tacho-open') {
        // Brief uncontrolled surge then safety stop
        const surge = p.phaseTimeSec % 5;
        actualRpm = surge < 1.2 ? 620 : 0;
        motorDir = surge < 1.2 ? 'cw' : 'stop';
        triacAngleDeg = surge < 1.2 ? 68 : 180;
      } else {
        motorDir = altDir;
        actualRpm = motorDir === 'stop' ? 0 : p.phase === 'wash' ? 48 : 54;
        triacAngleDeg = motorDir === 'stop' ? 180 : 118;
      }
    } else if (p.phase === 'drain') {
      motorDir = 'stop';
      actualRpm = 0;
      triacAngleDeg = 180;
    } else if (p.phase === 'spin') {
      if (p.fault === 'tacho-open') {
        const surge = p.phaseTimeSec % 5;
        actualRpm = surge < 1.2 ? 780 : 0;
        motorDir = surge < 1.2 ? 'cw' : 'stop';
        triacAngleDeg = surge < 1.2 ? 55 : 180;
      } else if (p.fault === 'pump-jam' && p.waterLevelPct > 15) {
        // Safety prevents high-speed spin with water trapped
        actualRpm = 90;
        motorDir = 'cw';
        triacAngleDeg = 112;
      } else {
        const ramp = Math.min(1, p.phaseTimeSec / 3.2);
        actualRpm = Math.round(p.spinRpmSet * (0.15 + 0.85 * ramp));
        motorDir = 'cw';
        triacAngleDeg = Math.round(125 - (actualRpm / 1400) * 95);
      }
    }
  }

  const tachoHz = p.fault === 'tacho-open' ? 0 : (actualRpm / 60) * 8;
  const loadFactor = 0.7 + (p.loadKg / 9) * 0.6;
  const motorPowerW = actualRpm > 0 ? Math.round((70 + (actualRpm / 1400) * 420) * loadFactor) : 0;
  const pumpPowerW = drainPumpOn ? (pumpJammed ? 48 : 30) : 0;
  const baseLogicW = 8 + (inletValveOn ? 9 : 0) + (doorLocked ? 4 : 0);
  const totalPowerW = Math.round(heaterPowerW + motorPowerW + pumpPowerW + baseLogicW);
  const mainsCurrentA = +(totalPowerW / 230).toFixed(2);

  const triacHeat = p.fault === 'triac-short' ? 0.96 : Math.min(0.85, motorPowerW / 550);
  const pumpHeat = pumpJammed ? 0.92 : drainPumpOn ? 0.3 : 0;
  const foamLevel = phaseMeta.usesFoam && p.waterLevelPct > 10 ? Math.min(1, (p.waterLevelPct / 70) * (actualRpm > 0 ? 1 : 0.45)) : p.waterLevelPct > 15 ? 0.15 : 0;

  let statusLabel: TriText;
  if (!p.doorClosed) {
    statusLabel = { fr: 'Hublot ouvert — cycle suspendu', ar: 'الباب مفتوح — الدورة متوقفة', en: 'Door open — cycle paused' };
  } else if (errorCode) {
    const fMeta = WASH_FAULTS.find((f) => f.id === p.fault);
    statusLabel = {
      fr: `Anomalie ${errorCode} : ${fMeta?.label.fr ?? ''}`,
      ar: `خطأ ${errorCode}: ${fMeta?.label.ar ?? ''}`,
      en: `Fault ${errorCode}: ${fMeta?.label.en ?? ''}`,
    };
  } else if (!p.running) {
    statusLabel = { fr: 'En veille — appuyez sur Démarrer', ar: 'في وضع الاستعداد — اضغط تشغيل', en: 'Standby — press Start' };
  } else {
    statusLabel = {
      fr: `${phaseMeta.label.fr} en cours · ${Math.round(actualRpm)} tr/min · ${Math.round(p.waterTempC)} °C`,
      ar: `${phaseMeta.label.ar} جارية · ${Math.round(actualRpm)} د/د · ${Math.round(p.waterTempC)} °C`,
      en: `${phaseMeta.label.en} running · ${Math.round(actualRpm)} rpm · ${Math.round(p.waterTempC)} °C`,
    };
  }

  return {
    phaseMeta,
    doorLocked,
    inletValveOn,
    heaterOn,
    drainPumpOn,
    pumpJammed,
    waterJetOn,
    foamLevel,
    actualRpm,
    motorDir,
    triacAngleDeg,
    heaterPowerW,
    motorPowerW,
    totalPowerW,
    mainsCurrentA,
    ntcTrueTempC,
    ntcMeasuredTempC,
    ntcKOhm,
    ntcTrueKOhm,
    pressostatHz,
    tachoHz,
    triacHeat,
    pumpHeat,
    errorCode,
    statusLabel,
  };
}
