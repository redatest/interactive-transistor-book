import { WashSimParams, WashSimState } from './realMachines';
import {
  AcSimParams,
  DishSimParams,
  FridgeSimParams,
  MicroSimParams,
  UpsSimParams,
  WeldSimParams,
  computeAcSim,
  computeDishSim,
  computeFridgeSim,
  computeMicroSim,
  computeUpsSim,
  computeWeldSim,
} from './appliancesSim';
import { Pcb2DSpec } from '../components/pcb/AppliancePcb2D';

// ─────────────────────────────────────────────────────────────────────────────
// M-01 : Lave-linge (WASH·MAIN)
// ─────────────────────────────────────────────────────────────────────────────
export function buildWashPcb2DSpec(p: WashSimParams, sim: WashSimState): Pcb2DSpec {
  const doorLocked = p.doorClosed && p.fault !== 'door-lock';
  const valveOn = p.running && doorLocked && p.phase === 'fill' && p.waterLevelPct < 92;
  const live = p.running && doorLocked;

  return {
    boardCode: 'WASH·MAIN-2D',
    rev: 'rev C',
    voltageClass: '230 V~ / 325 V DC',
    title: {
      fr: 'Plan PCB 2D — Lave-linge à tambour',
      ar: 'مخطّط 2D — لوحة الغسّالة',
      en: '2D PCB Blueprint — Washing Machine',
    },
    statusText: sim.errorCode
      ? `FAULT ${sim.errorCode} · ${sim.totalPowerW} W`
      : `P${sim.phaseMeta.step} · ${Math.round(sim.actualRpm)} RPM · ${sim.totalPowerW} W`,
    errorCode: sim.errorCode,
    flowSummary: [
      { fr: 'Entrée 230 V~ protégée', ar: 'دخل 230 V~ محمي', en: 'Protected 230 V~ in' },
      { fr: 'Conversion 5 V (Alim.)', ar: 'تحويل إلى 5 V', en: '5 V power supply' },
      { fr: 'Cerveau (lit les capteurs)', ar: 'المعالج (يقرأ الحسّاسات)', en: 'MCU reads sensors' },
      { fr: 'Commande chauffage, moteur…', ar: 'يقود السخّان والمحرّك…', en: 'Drives heater, motor…' },
    ],
    isolations: [
      { x1: 28, y1: 318, x2: 972, y2: 318, label: 'ISO GALVANIQUE 230V~ / 5V' },
    ],
    zones: [
      {
        id: 'emi',
        step: 1,
        title: 'Entrée 230 V~',
        subtitle: 'J1 · F1 · RV1 · L1 · C1',
        plainRole: { fr: 'Protège toute la carte contre les courts-circuits et les surtensions.', ar: 'تحمي اللوحة من قصر الدارة وارتفاعات الجهد.', en: 'Protects the whole board from shorts and surges.' },
        connectsTo: { fr: '← Prise murale 230 V~', ar: '← مأخذ الكهرباء 230 V', en: '← Wall mains 230 V~' },
        color: '#ea580c',
        x: 34, y: 40, w: 256, h: 256,
        state: p.fault === 'triac-short' ? 'fault' : 'live',
        parts: [
          { id: 'j1', ref: 'J1', label: 'Prise 230V', kind: 'terminal', x: 92, y: 118, active: true },
          { id: 'f1', ref: 'F1', label: 'Fusible 10A', kind: 'fuse', x: 204, y: 118, active: live, value: `${sim.mainsCurrentA.toFixed(1)} A` },
          { id: 'rv1', ref: 'RV1', label: 'Parasurt.', kind: 'mov', x: 112, y: 218, active: true },
          { id: 'l1', ref: 'L1', label: 'Filtre EMI', kind: 'inductor', x: 222, y: 218, active: live },
        ],
      },
      {
        id: 'heater',
        step: 5,
        title: 'Chauffage',
        subtitle: 'K1 · R_H 26 Ω · LD0',
        plainRole: { fr: 'Le relais envoie le 230 V~ vers la résistance pour chauffer l’eau.', ar: 'يصل المرحّل 230 V إلى السخّان لتسخين الماء.', en: 'Relay switches 230 V~ to heat the wash water.' },
        connectsTo: { fr: '→ Résistance cuve 2000 W', ar: '→ سخّان الماء 2000 W', en: '→ 2000 W tub heater' },
        color: '#d97706',
        x: 312, y: 40, w: 306, h: 118,
        state: p.fault === 'heater-open' ? 'fault' : sim.heaterOn ? 'on' : 'off',
        badge: sim.heaterOn ? 'ON' : undefined,
        parts: [
          { id: 'k1', ref: 'K1', label: 'Relais', kind: 'relay', x: 378, y: 100, active: sim.heaterOn, fault: p.fault === 'heater-open' },
          { id: 'rh', ref: 'R_H', label: 'Résistance', kind: 'heater', x: 492, y: 100, active: sim.heaterOn, fault: p.fault === 'heater-open', value: `${Math.round(p.waterTempC)}°C` },
          { id: 'ld0', ref: 'LD0', label: 'LED', kind: 'led', x: 580, y: 100, active: sim.heaterOn || p.fault === 'heater-open', fault: p.fault === 'heater-open', accent: '#f59e0b' },
        ],
      },
      {
        id: 'motor',
        step: 6,
        title: 'Moteur tambour',
        subtitle: 'OP1 · Q1 BTA16 · LD1',
        plainRole: { fr: 'Fait varier la vitesse du tambour entre lavage (50 rpm) et essorage (1200 rpm).', ar: 'يتحكم في سرعة الحوض بين الغسل والعصر.', en: 'Controls drum speed from wash to high-speed spin.' },
        connectsTo: { fr: '→ Moteur universel tambour', ar: '→ محرّك الحوض', en: '→ Drum universal motor' },
        color: '#ca8a04',
        x: 312, y: 170, w: 274, h: 126,
        state: p.fault === 'triac-short' ? 'fault' : sim.actualRpm > 0 ? 'on' : 'off',
        badge: p.fault === 'triac-short' ? 'SHORT' : `${Math.round(sim.triacAngleDeg)}°`,
        parts: [
          { id: 'op1', ref: 'OP1', label: 'Isolateur', kind: 'opto', x: 374, y: 232, active: sim.actualRpm > 0 },
          { id: 'q1', ref: 'Q1', label: 'Variateur', kind: 'triac', x: 472, y: 232, active: sim.actualRpm > 0, fault: p.fault === 'triac-short', value: `${Math.round(sim.actualRpm)} rpm` },
          { id: 'ld1', ref: 'LD1', label: 'LED', kind: 'led', x: 548, y: 232, active: sim.actualRpm > 0, accent: '#eab308' },
        ],
      },
      {
        id: 'pump',
        step: 7,
        title: 'Pompe vidange',
        subtitle: 'Q2 Z0107 · 30 W',
        plainRole: { fr: 'Allume la pompe d’évacuation d’eau sale avant l’essorage.', ar: 'يشغّل مضخّة تصريف الماء قبل العصر.', en: 'Turns on the drain pump to empty greywater.' },
        connectsTo: { fr: '→ Pompe 30 W', ar: '→ مضخّة 30 W', en: '→ 30 W pump' },
        color: '#16a34a',
        x: 636, y: 40, w: 158, h: 118,
        state: sim.pumpJammed ? 'fault' : sim.drainPumpOn ? 'on' : 'off',
        parts: [
          { id: 'q2', ref: 'Q2', label: 'Triac', kind: 'triac', x: 688, y: 100, active: sim.drainPumpOn, fault: sim.pumpJammed },
          { id: 'ld2', ref: 'LD2', label: 'LED', kind: 'led', x: 758, y: 100, active: sim.drainPumpOn || sim.pumpJammed, fault: sim.pumpJammed, accent: '#22c55e' },
        ],
      },
      {
        id: 'valve',
        step: 8,
        title: 'Arrivée d’eau',
        subtitle: 'Q4 · EV1 8 W',
        plainRole: { fr: 'Ouvre l’électrovanne d’eau froide pendant le remplissage.', ar: 'يفتح صمّام دخول الماء البارد.', en: 'Opens the cold water inlet solenoid.' },
        connectsTo: { fr: '→ Électrovanne', ar: '→ صمّام الماء', en: '→ Inlet valve' },
        color: '#0284c7',
        x: 810, y: 40, w: 158, h: 118,
        state: valveOn ? 'on' : 'off',
        parts: [
          { id: 'q4', ref: 'Q4', label: 'Triac', kind: 'triac', x: 862, y: 100, active: valveOn },
          { id: 'ld4', ref: 'LD4', label: 'LED', kind: 'led', x: 932, y: 100, active: valveOn, accent: '#38bdf8' },
        ],
      },
      {
        id: 'door',
        step: 9,
        title: 'Sécurité porte',
        subtitle: 'Q3 · Verrou PTC',
        plainRole: { fr: 'Verrouille le hublot et empêche tout démarrage porte ouverte.', ar: 'يقفل الباب ويمنع التشغيل وهو مفتوح.', en: 'Locks the door and blocks start when open.' },
        connectsTo: { fr: '→ Verrou hublot PTC', ar: '→ قفل الباب الحراري', en: '→ PTC door latch' },
        color: '#dc2626',
        x: 604, y: 170, w: 364, h: 126,
        state: p.fault === 'door-lock' ? 'fault' : doorLocked ? 'on' : 'safe',
        badge: doorLocked ? 'LOCK' : 'OPEN',
        parts: [
          { id: 'q3', ref: 'Q3', label: 'Triac', kind: 'triac', x: 680, y: 232, active: doorLocked, fault: p.fault === 'door-lock' },
          { id: 'ptc', ref: 'LOCK', label: 'Verrou', kind: 'door', x: 798, y: 232, active: doorLocked, fault: p.fault === 'door-lock' },
          { id: 'ld3', ref: 'LD3', label: 'SÉC.', kind: 'led', x: 904, y: 232, active: doorLocked || p.fault === 'door-lock', fault: p.fault === 'door-lock', accent: '#f97316' },
        ],
      },
      {
        id: 'sensors',
        step: 3,
        title: 'Capteurs (Retours)',
        subtitle: 'J2 (NTC · PR · TA)',
        plainRole: { fr: 'Envoient la température de l’eau, le niveau et la vitesse réelle au cerveau.', ar: 'ترسل الحرارة ومستوى الماء والسرعة إلى المعالج.', en: 'Report water temp, level, and real drum speed to MCU.' },
        connectsTo: { fr: '← Sonde °C, Niveau, Vitesse', ar: '← حرارة، مستوى، سرعة', en: '← Temp, Level, Speed' },
        color: '#c026d3',
        x: 34, y: 342, w: 228, h: 164,
        state: p.fault === 'ntc-drift' || p.fault === 'tacho-open' ? 'fault' : 'live',
        parts: [
          { id: 'j2', ref: 'J2', label: 'Prise', kind: 'connector', x: 90, y: 424, active: true },
          { id: 'ntc', ref: 'NTC', label: `${sim.ntcKOhm.toFixed(1)} kΩ`, kind: 'sensor', x: 196, y: 398, active: true, fault: p.fault === 'ntc-drift', value: `${Math.round(sim.ntcMeasuredTempC)}°C` },
          { id: 'ta', ref: 'TA', label: `${sim.tachoHz.toFixed(0)} Hz`, kind: 'sensor', x: 196, y: 458, active: sim.actualRpm > 0, fault: p.fault === 'tacho-open' },
        ],
      },
      {
        id: 'smps',
        step: 2,
        title: 'Alim. 5 V / 12 V',
        subtitle: 'BR1 · C2 · U1 LNK304',
        plainRole: { fr: 'Transforme le 230 V~ mural en petite tension sûre (5 V) pour le cerveau.', ar: 'تحوّل 230 V إلى جهد منخفض آمن (5 V) للمعالج.', en: 'Steps 230 V~ down into safe 5 V / 12 V power for logic.' },
        connectsTo: { fr: '230 V~ → 5 V / 12 V DC', ar: '230 V~ → 5 V / 12 V DC', en: '230 V~ → 5 V / 12 V DC' },
        color: '#0284c7',
        x: 282, y: 342, w: 292, h: 164,
        state: 'live',
        parts: [
          { id: 'br1', ref: 'BR1', label: 'Redress.', kind: 'bridge', x: 334, y: 424, active: true },
          { id: 'c2', ref: 'C2', label: 'Condo.', kind: 'cap', x: 406, y: 424, active: true, value: '325 V' },
          { id: 'u1', ref: 'U1', label: 'LNK304', kind: 'smps', x: 478, y: 424, active: true, value: '→ 5V' },
          { id: 'l2', ref: 'L2', label: 'Bobine', kind: 'inductor', x: 540, y: 424, active: true },
        ],
      },
      {
        id: 'mcu',
        step: 4,
        title: 'Cerveau (MCU)',
        subtitle: 'U2 · Y1 16 MHz · DS1 · BZ1',
        plainRole: { fr: 'Exécute le programme, lit les capteurs et déclenche chaque actionneur.', ar: 'ينفّذ البرنامج ويقرأ الحسّاسات ويطلق الأوامر.', en: 'Runs the wash cycle, reads sensors, triggers every output.' },
        connectsTo: { fr: 'Écran + Buzzer + Ordres', ar: 'الشاشة + الجرس + الأوامر', en: 'Display + Buzzer + Outputs' },
        color: '#4f46e5',
        x: 594, y: 342, w: 374, h: 164,
        state: sim.errorCode ? 'fault' : 'live',
        parts: [
          { id: 'u2', ref: 'U2', label: 'MCU 5V', kind: 'mcu', x: 676, y: 424, active: true, fault: Boolean(sim.errorCode) },
          { id: 'ds1', ref: 'DS1', label: 'Écran', kind: 'display', x: 794, y: 424, active: true, fault: Boolean(sim.errorCode), value: sim.errorCode ? 'E!' : `P${sim.phaseMeta.step}`, accent: '#22c55e' },
          { id: 'bz1', ref: 'BZ1', label: 'Buzzer', kind: 'buzzer', x: 904, y: 424, active: Boolean(sim.errorCode), fault: Boolean(sim.errorCode) },
        ],
      },
    ],
    traces: [
      { id: 't-ac-h', points: [[290, 99], [312, 99]], kind: 'ac', active: live },
      { id: 't-ac-m', points: [[290, 232], [312, 232]], kind: 'ac', active: live },
      { id: 't-ac-p', points: [[220, 40], [220, 28], [715, 28], [715, 40]], kind: 'ac', active: sim.drainPumpOn },
      { id: 't-ac-v', points: [[715, 28], [889, 28], [889, 40]], kind: 'ac', active: valveOn },
      { id: 't-ac-smps', points: [[222, 296], [222, 308], [334, 308], [334, 342]], kind: 'ac', active: true, label: '230V~', labelPos: [274, 308] },
      { id: 't-5v', points: [[574, 424], [594, 424]], kind: 'lv-dc', active: true },
      { id: 't-cmd-m', points: [[676, 342], [676, 306], [472, 306], [472, 296]], kind: 'pwm', active: sim.actualRpm > 0, fault: p.fault === 'triac-short' },
      { id: 't-cmd-d', points: [[798, 342], [798, 296]], kind: 'pwm', active: doorLocked, fault: p.fault === 'door-lock' },
      { id: 't-sens', points: [[196, 506], [196, 520], [676, 520], [676, 506]], kind: 'sensor', active: true, fault: p.fault === 'ntc-drift' || p.fault === 'tacho-open', label: 'Infos capteurs', labelPos: [436, 520] },
    ],
    testPoints: [
      { id: 'tp1', ref: 'TP1', x: 146, y: 118, reading: `230 V~ · ${sim.mainsCurrentA.toFixed(2)} A`, expected: '220–240 V~', kind: 'ac', note: { fr: 'Entrée secteur après fusible F1', ar: 'دخل الشبكة بعد المصهر F1', en: 'Mains supply after fuse F1' } },
      { id: 'tp2', ref: 'TP2', x: 406, y: 382, reading: '325 V DC', expected: '315–335 V DC', kind: 'hv-dc', note: { fr: 'Bus continu redressé sur C2', ar: 'ناقل الجهد العالي على المكثّف C2', en: 'Rectified HV DC bus on C2' } },
      { id: 'tp3', ref: 'TP3', x: 584, y: 424, reading: '5.02 V DC', expected: '4.9–5.1 V DC', kind: 'lv-dc', note: { fr: 'Alimentation logique stable du MCU', ar: 'تغذية المعالج 5 V مستقرة', en: 'Regulated 5 V MCU rail' } },
      { id: 'tp4', ref: 'TP4', x: 472, y: 196, reading: p.fault === 'triac-short' ? 'SHORT 0°' : `α = ${Math.round(sim.triacAngleDeg)}°`, expected: '40°–145°', kind: p.fault === 'triac-short' ? 'fault' : 'pwm', note: { fr: 'Commande phase du triac moteur Q1', ar: 'زاوية قدح ترياك المحرّك Q1', en: 'Triac Q1 phase firing angle' } },
      { id: 'tp5', ref: 'TP5', x: 236, y: 398, reading: `${sim.ntcKOhm.toFixed(1)} kΩ`, expected: '4–12 kΩ', kind: p.fault === 'ntc-drift' ? 'fault' : 'sensor', note: { fr: 'Retour sonde NTC température d’eau', ar: 'قراءة حسّاس الحرارة NTC', en: 'NTC water temperature probe' } },
    ],
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// M-02 : Lave-vaisselle (DISH·MAIN)
// ─────────────────────────────────────────────────────────────────────────────
export function buildDishPcb2DSpec(p: DishSimParams, sim: ReturnType<typeof computeDishSim>): Pcb2DSpec {
  const doorOk = p.doorClosed && p.fault !== 'door-switch';
  return {
    boardCode: 'DISH·MAIN-2D',
    rev: 'rev B',
    voltageClass: '230 V~ / 325 V DC',
    title: { fr: 'Plan PCB 2D — Lave-vaisselle', ar: 'مخطّط 2D — لوحة الجلّاية', en: '2D PCB Blueprint — Dishwasher' },
    statusText: sim.errorCode ? `FAULT ${sim.errorCode} · ${sim.totalPowerW} W` : `P${sim.meta.step} · ${Math.round(p.waterTempC)}°C · ${sim.totalPowerW} W`,
    errorCode: sim.errorCode,
    flowSummary: [
      { fr: 'Entrée 230 V~ protégée', ar: 'دخل 230 V~ محمي', en: 'Protected 230 V~ in' },
      { fr: 'Alim. 5 V / 12 V', ar: 'تغذية 5 V / 12 V', en: '5 V / 12 V supply' },
      { fr: 'MCU (lit eau + fuite)', ar: 'المعالج (يراقب الماء)', en: 'MCU reads soil/leak' },
      { fr: 'Chauffage, bras, Aquastop', ar: 'السخّان، الرشّ، الأمان', en: 'Heater, arms, Aquastop' },
    ],
    isolations: [{ x1: 28, y1: 318, x2: 972, y2: 318, label: 'ISO GALVANIQUE 230V~ / 5V' }],
    zones: [
      {
        id: 'emi', step: 1, title: 'Entrée 230 V~', subtitle: 'J1 · F1 · RV1 · L1',
        plainRole: { fr: 'Protège la carte par fusible et filtre les parasites des pompes.', ar: 'تحمي اللوحة وتصفّي تشويش المضخّات.', en: 'Fuses mains input and filters pump noise.' },
        connectsTo: { fr: '← Prise murale 230 V~', ar: '← الكهرباء 230 V', en: '← Wall mains 230 V~' },
        color: '#ea580c', x: 34, y: 40, w: 256, h: 256, state: 'live',
        parts: [
          { id: 'j1', ref: 'J1', label: 'Prise 230V', kind: 'terminal', x: 92, y: 118, active: true },
          { id: 'f1', ref: 'F1', label: 'Fusible 10A', kind: 'fuse', x: 204, y: 118, active: p.running, value: `${sim.mainsCurrentA.toFixed(1)} A` },
          { id: 'rv1', ref: 'RV1', label: 'Parasurt.', kind: 'mov', x: 112, y: 218, active: true },
          { id: 'l1', ref: 'L1', label: 'Filtre EMI', kind: 'inductor', x: 222, y: 218, active: p.running },
        ],
      },
      {
        id: 'heater', step: 5, title: 'Tunnel chauffant', subtitle: 'K1 · R_H 1950 W',
        plainRole: { fr: 'Chauffe l’eau qui circule vers les bras gicleurs.', ar: 'يسخّن الماء المتدفّق نحو أذرع الرشّ.', en: 'Heats circulating wash water inline.' },
        connectsTo: { fr: '→ Résistance 1950 W', ar: '→ سخّان التدفق 1950 W', en: '→ 1950 W flow heater' },
        color: '#d97706', x: 312, y: 40, w: 306, h: 118, state: p.fault === 'heater-open' ? 'fault' : sim.heaterOn ? 'on' : 'off',
        parts: [
          { id: 'k1', ref: 'K1', label: 'Relais', kind: 'relay', x: 378, y: 100, active: sim.heaterOn, fault: p.fault === 'heater-open' },
          { id: 'rh', ref: 'R_H', label: 'Tunnel', kind: 'heater', x: 492, y: 100, active: sim.heaterOn, fault: p.fault === 'heater-open', value: `${Math.round(p.waterTempC)}°C` },
          { id: 'ld0', ref: 'LD0', label: 'LED', kind: 'led', x: 580, y: 100, active: sim.heaterOn, accent: '#f59e0b' },
        ],
      },
      {
        id: 'circ', step: 6, title: 'Pompe cyclage', subtitle: 'OP1 · Q1 BTA12 · 95 W',
        plainRole: { fr: 'Envoie l’eau chaude sous pression dans les bras rotatifs.', ar: 'تضخّ الماء الساخن نحو الأذرع الدوّارة.', en: 'Pressurizes hot water through spray arms.' },
        connectsTo: { fr: '→ Bras gicleurs', ar: '→ أذرع الرشّ', en: '→ Spray arms' },
        color: '#16a34a', x: 312, y: 170, w: 274, h: 126, state: sim.circOn ? 'on' : 'off',
        parts: [
          { id: 'op1', ref: 'OP1', label: 'Isolateur', kind: 'opto', x: 374, y: 232, active: sim.circOn },
          { id: 'q1', ref: 'Q1', label: 'Triac', kind: 'triac', x: 472, y: 232, active: sim.circOn, value: `${sim.armRpm} rpm` },
          { id: 'ld1', ref: 'LD1', label: 'LED', kind: 'led', x: 548, y: 232, active: sim.circOn, accent: '#22c55e' },
        ],
      },
      {
        id: 'drain', step: 7, title: 'Vidange', subtitle: 'Q2 Z0107 · 30 W',
        plainRole: { fr: 'Évacue l’eau sale et s’active en urgence si fuite détectée.', ar: 'تصرّف الماء وتعمل فوراً عند التسرّب.', en: 'Drains greywater or pumps out leaks.' },
        connectsTo: { fr: '→ Pompe vidange', ar: '→ مضخّة التصريف', en: '→ Drain pump' },
        color: '#ca8a04', x: 636, y: 40, w: 158, h: 118, state: sim.pumpJammed ? 'fault' : sim.drainOn ? 'on' : 'off',
        parts: [
          { id: 'q2', ref: 'Q2', label: 'Triac', kind: 'triac', x: 688, y: 100, active: sim.drainOn, fault: sim.pumpJammed },
          { id: 'ld2', ref: 'LD2', label: 'LED', kind: 'led', x: 758, y: 100, active: sim.drainOn || sim.pumpJammed, fault: sim.pumpJammed, accent: '#eab308' },
        ],
      },
      {
        id: 'aquastop', step: 8, title: 'Aquastop', subtitle: 'Q3 · Vanne fuite',
        plainRole: { fr: 'Coupe l’arrivée d’eau instantanément en cas de fuite.', ar: 'يغلق الماء فوراً عند اكتشاف تسرّب.', en: 'Cuts inlet water instantly on leak detection.' },
        connectsTo: { fr: '→ Vanne Aquastop', ar: '→ صمّام Aquastop', en: '→ Aquastop valve' },
        color: '#0284c7', x: 810, y: 40, w: 158, h: 118, state: sim.leak ? 'fault' : sim.inletOn ? 'on' : 'off',
        parts: [
          { id: 'q3', ref: 'Q3', label: 'Triac', kind: 'triac', x: 862, y: 100, active: sim.inletOn, fault: sim.leak },
          { id: 'ld3', ref: 'LD3', label: 'LED', kind: 'led', x: 932, y: 100, active: sim.inletOn || sim.leak, fault: sim.leak, accent: '#38bdf8' },
        ],
      },
      {
        id: 'door', step: 9, title: 'Contact porte', subtitle: 'J_DR · SW1 · LD4',
        plainRole: { fr: 'Interrompt instantanément pompes et chauffage à l’ouverture.', ar: 'يفصل المضخّات والسخّان عند فتح الباب.', en: 'Stops pump & heater whenever door opens.' },
        connectsTo: { fr: '← Micro-switch porte', ar: '← مفتاح الباب', en: '← Door switch' },
        color: '#dc2626', x: 604, y: 170, w: 364, h: 126, state: p.fault === 'door-switch' ? 'fault' : doorOk ? 'on' : 'safe',
        parts: [
          { id: 'jdr', ref: 'J_DR', label: 'Prise', kind: 'connector', x: 676, y: 232, active: doorOk },
          { id: 'sw1', ref: 'SW1', label: 'Porte', kind: 'door', x: 794, y: 232, active: doorOk, fault: p.fault === 'door-switch' },
          { id: 'ld4', ref: 'LD4', label: 'SÉC.', kind: 'led', x: 904, y: 232, active: doorOk, fault: p.fault === 'door-switch', accent: '#f97316' },
        ],
      },
      {
        id: 'sensors', step: 3, title: 'Capteurs & fuite', subtitle: 'J2 (NTC · TB · FL)',
        plainRole: { fr: 'Mesure la salissure de l’eau, la température et le bac anti-fuite.', ar: 'تقيس نقاء الماء والحرارة والتسرّب.', en: 'Monitors water clarity, temperature & base leak.' },
        connectsTo: { fr: '← Turbidité, Flotteur', ar: '← عكارة، عوّامة', en: '← Turbidity, Float' },
        color: '#c026d3', x: 34, y: 342, w: 228, h: 164, state: p.fault === 'ntc-drift' || p.fault === 'turbidity' || sim.leak ? 'fault' : 'live',
        parts: [
          { id: 'j2', ref: 'J2', label: 'Prise', kind: 'connector', x: 88, y: 424, active: true },
          { id: 'tb', ref: 'TB', label: `Salissure`, kind: 'sensor', x: 196, y: 398, active: true, fault: p.fault === 'turbidity', value: `${sim.turbidityV.toFixed(1)}V` },
          { id: 'fl', ref: 'FL', label: sim.leak ? 'FUITE!' : 'Sec OK', kind: 'sensor', x: 196, y: 458, active: true, fault: sim.leak },
        ],
      },
      {
        id: 'smps', step: 2, title: 'Alim. 5 V / 12 V', subtitle: 'BR1 · C2 · U1 LNK304',
        plainRole: { fr: 'Crée le 5 V et 12 V stables à partir du 230 V~.', ar: 'توفّر 5 V و12 V مستقرة من الشبكة.', en: 'Generates stable 5 V & 12 V logic rails.' },
        connectsTo: { fr: '230 V~ → 5 V / 12 V DC', ar: '230 V~ → 5 V / 12 V DC', en: '230 V~ → 5 V / 12 V DC' },
        color: '#0284c7', x: 282, y: 342, w: 292, h: 164, state: 'live',
        parts: [
          { id: 'br1', ref: 'BR1', label: 'Redress.', kind: 'bridge', x: 334, y: 424, active: true },
          { id: 'c2', ref: 'C2', label: 'Condo.', kind: 'cap', x: 406, y: 424, active: true, value: '325 V' },
          { id: 'u1', ref: 'U1', label: 'LNK304', kind: 'smps', x: 478, y: 424, active: true, value: '→ 5V' },
          { id: 'l2', ref: 'L2', label: 'Bobine', kind: 'inductor', x: 540, y: 424, active: true },
        ],
      },
      {
        id: 'mcu', step: 4, title: 'Cerveau (MCU)', subtitle: 'U2 · Y1 · DS1 · BZ1',
        plainRole: { fr: 'Enchaîne les 5 phases de lavage et affiche les codes erreur.', ar: 'يدير مراحل الغسيل الخمس ويعرض الأعطال.', en: 'Sequences all 5 wash phases & error codes.' },
        connectsTo: { fr: 'Écran + Buzzer + Ordres', ar: 'الشاشة + الجرس', en: 'Display + Buzzer' },
        color: '#4f46e5', x: 594, y: 342, w: 374, h: 164, state: sim.errorCode ? 'fault' : 'live',
        parts: [
          { id: 'u2', ref: 'U2', label: 'MCU 5V', kind: 'mcu', x: 676, y: 424, active: true, fault: Boolean(sim.errorCode) },
          { id: 'ds1', ref: 'DS1', label: 'Écran', kind: 'display', x: 794, y: 424, active: true, fault: Boolean(sim.errorCode), value: sim.errorCode ? 'E!' : `P${sim.meta.step}`, accent: '#22c55e' },
          { id: 'bz1', ref: 'BZ1', label: 'Buzzer', kind: 'buzzer', x: 904, y: 424, active: Boolean(sim.errorCode), fault: Boolean(sim.errorCode) },
        ],
      },
    ],
    traces: [
      { id: 'd-ac1', points: [[290, 99], [312, 99]], kind: 'ac', active: doorOk && p.running },
      { id: 'd-ac2', points: [[290, 232], [312, 232]], kind: 'ac', active: sim.circOn },
      { id: 'd-ac3', points: [[222, 296], [222, 308], [334, 308], [334, 342]], kind: 'ac', active: true, label: '230V~', labelPos: [274, 308] },
      { id: 'd-5v', points: [[574, 424], [594, 424]], kind: 'lv-dc', active: true },
      { id: 'd-cmd', points: [[676, 342], [676, 306], [472, 306], [472, 296]], kind: 'pwm', active: sim.circOn },
      { id: 'd-sens', points: [[196, 506], [196, 520], [676, 520], [676, 506]], kind: 'sensor', active: true, fault: p.fault === 'turbidity' || p.fault === 'ntc-drift' || sim.leak, label: 'NTC / Turbidité / Fuite', labelPos: [436, 520] },
    ],
    testPoints: [
      { id: 'tp1', ref: 'TP1', x: 146, y: 118, reading: `230 V~ · ${sim.mainsCurrentA.toFixed(2)} A`, expected: '220–240 V~', kind: 'ac', note: { fr: 'Arrivée secteur protégée par F1', ar: 'دخل 230 V المحمي بـ F1', en: 'Fused mains input rail' } },
      { id: 'tp2', ref: 'TP2', x: 406, y: 382, reading: '325 V DC', expected: '315–335 V DC', kind: 'hv-dc', note: { fr: 'Bus continu redressé SMPS', ar: 'ناقل 325 V DC لمزوّد SMPS', en: 'SMPS rectified HV DC bus' } },
      { id: 'tp3', ref: 'TP3', x: 236, y: 398, reading: `${sim.turbidityV.toFixed(2)} V`, expected: '0.6–4.5 V', kind: p.fault === 'turbidity' ? 'fault' : 'sensor', note: { fr: 'Capteur optique de turbidité TB', ar: 'حسّاس عكارة الماء TB', en: 'Optical turbidity voltage TB' } },
      { id: 'tp4', ref: 'TP4', x: 584, y: 424, reading: '5.00 V DC', expected: '4.9–5.1 V DC', kind: 'lv-dc', note: { fr: 'Rail logique MCU 5 V', ar: 'جهد المعالج 5 V', en: 'MCU 5 V logic rail' } },
    ],
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// M-03 : Réfrigérateur Inverter (FRIDGE·IPM)
// ─────────────────────────────────────────────────────────────────────────────
export function buildFridgePcb2DSpec(p: FridgeSimParams, sim: ReturnType<typeof computeFridgeSim>): Pcb2DSpec {
  return {
    boardCode: 'FRIDGE·IPM-2D',
    rev: 'rev D',
    voltageClass: '230 V~ / 325 V DC',
    title: { fr: 'Plan PCB 2D — Réfrigérateur Inverter R600a', ar: 'مخطّط 2D — لوحة الثلاجة الإنفرتر', en: '2D PCB Blueprint — Inverter Fridge' },
    statusText: sim.errorCode ? `FAULT ${sim.errorCode}` : `${sim.freqHz} Hz SPWM · ${sim.totalPowerW} W`,
    errorCode: sim.errorCode,
    flowSummary: [
      { fr: '230 V~ → Redressement', ar: '230 V~ ← تقويم', en: '230 V~ → Rectify' },
      { fr: 'Stockage 325 V continu', ar: 'تخزين 325 V DC', en: '325 V DC storage' },
      { fr: 'MCU ajuste la fréquence', ar: 'المعالج يضبط التردّد', en: 'MCU sets speed Hz' },
      { fr: 'IPM pilote le compresseur', ar: 'IPM يشغّل الضاغط', en: 'IPM drives compressor' },
    ],
    isolations: [{ x1: 28, y1: 318, x2: 972, y2: 318, label: 'ISO 325V DC / 12V·5V' }],
    zones: [
      {
        id: 'emi', step: 1, title: 'Entrée & redresseur', subtitle: 'J1 · F1 · RV1 · BR1',
        plainRole: { fr: 'Transforme le courant alternatif 230 V~ en courant continu.', ar: 'تحوّل الكهرباء المتردّدة إلى مستمرة.', en: 'Protects and rectifies 230 V~ AC to DC.' },
        connectsTo: { fr: '← Prise 230 V~', ar: '← مأخذ 230 V', en: '← Mains 230 V~' },
        color: '#ea580c', x: 34, y: 40, w: 300, h: 256, state: 'live',
        parts: [
          { id: 'j1', ref: 'J1', label: 'Prise 230V', kind: 'terminal', x: 88, y: 120, active: true },
          { id: 'f1', ref: 'F1', label: 'Fusible', kind: 'fuse', x: 204, y: 120, active: true },
          { id: 'rv1', ref: 'RV1', label: 'Parasurt.', kind: 'mov', x: 118, y: 222, active: true },
          { id: 'br1', ref: 'BR1', label: 'Pont diodes', kind: 'bridge', x: 258, y: 222, active: true },
        ],
      },
      {
        id: 'bus', step: 2, title: 'Bus 325 V DC', subtitle: 'C1 + C2 · 470 µF / 400 V',
        plainRole: { fr: 'Réservoir d’énergie continue qui lisse la tension pour l’onduleur.', ar: 'خزّان طاقة مستمرة ينعّم الجهد للعاكس.', en: 'Smooths & stores HV DC for the 3-phase inverter.' },
        connectsTo: { fr: '325 V DC (attention !)', ar: '325 V DC (حذر!)', en: '325 V DC (caution!)' },
        color: '#0284c7', x: 358, y: 40, w: 192, h: 256, state: 'live',
        parts: [
          { id: 'c1', ref: 'C1', label: 'Condo. 1', kind: 'cap', x: 416, y: 168, active: true, value: '325 V' },
          { id: 'c2', ref: 'C2', label: 'Condo. 2', kind: 'cap', x: 494, y: 168, active: true, value: '400 V' },
        ],
      },
      {
        id: 'ipm', step: 4, title: 'Onduleur IPM 3~', subtitle: 'OP1 · IGBT×6 → U/V/W',
        plainRole: { fr: 'Fabrique 3 phases à vitesse variable (30–120 Hz) pour un froid silencieux.', ar: 'يولّد 3 أطوار متغيّرة السرعة لتشغيل الضاغط بهدوء.', en: 'Creates variable 3-phase power (30–120 Hz) for quiet cooling.' },
        connectsTo: { fr: '→ Compresseur BLDC R600a', ar: '→ ضاغط BLDC', en: '→ BLDC compressor' },
        color: '#ca8a04', x: 574, y: 40, w: 394, h: 256, state: p.fault === 'ipm-fault' || p.fault === 'compressor-lock' ? 'fault' : sim.freqHz > 0 ? 'on' : 'off', badge: `${sim.freqHz} Hz`,
        parts: [
          { id: 'op1', ref: 'OP1', label: 'Isolateur', kind: 'opto', x: 634, y: 168, active: sim.freqHz > 0 },
          { id: 'igbt', ref: 'IPM1', label: '6× IGBT', kind: 'igbt', x: 758, y: 168, active: sim.freqHz > 0, fault: p.fault === 'ipm-fault' || p.fault === 'compressor-lock', value: `${sim.compPowerW} W` },
          { id: 'jm', ref: 'J_M', label: 'U / V / W', kind: 'connector', x: 898, y: 168, active: sim.freqHz > 0 },
        ],
      },
      {
        id: 'sensors', step: 3, title: 'Sondes °C', subtitle: 'J2 (NF / NC / DF)',
        plainRole: { fr: 'Indiquent la vraie température du frigo et du congélateur.', ar: 'تقيس الحرارة الفعلية للثلاجة والمجمّد.', en: 'Measure actual fridge & freezer temperatures.' },
        connectsTo: { fr: '← Frigo & Congélateur', ar: '← الثلاجة والمجمّد', en: '← Fridge & Freezer' },
        color: '#c026d3', x: 34, y: 342, w: 206, h: 164, state: p.fault === 'ntc-fridge' ? 'fault' : 'live',
        parts: [
          { id: 'nf', ref: 'NF', label: 'Frigo', kind: 'sensor', x: 90, y: 424, active: true, fault: p.fault === 'ntc-fridge', value: `+${p.fridgeTempC.toFixed(1)}°C` },
          { id: 'nc', ref: 'NC', label: 'Congél.', kind: 'sensor', x: 180, y: 424, active: true, value: `${p.freezerTempC.toFixed(1)}°C` },
        ],
      },
      {
        id: 'defrost', step: 5, title: 'Dégivrage', subtitle: 'K1 → 210 W',
        plainRole: { fr: 'Allume brièvement une résistance pour faire fondre le givre.', ar: 'يشغّل السخّان دورياً لإذابة الصقيع.', en: 'Periodically melts frost off the evaporator.' },
        connectsTo: { fr: '→ Résistance 210 W', ar: '→ سخّان الإذابة', en: '→ 210 W heater' },
        color: '#d97706', x: 256, y: 342, w: 170, h: 164, state: p.fault === 'defrost-heater' ? 'fault' : sim.defrostHeaterOn ? 'on' : 'off',
        parts: [
          { id: 'k1', ref: 'K1', label: 'Relais', kind: 'relay', x: 340, y: 424, active: sim.defrostHeaterOn, fault: p.fault === 'defrost-heater', value: sim.defrostHeaterOn ? '210 W' : 'OFF' },
        ],
      },
      {
        id: 'fan', step: 6, title: 'Ventil. froid', subtitle: 'J_FN · 12 V DC',
        plainRole: { fr: 'Souffle l’air glacé entre le congélateur et le frigo.', ar: 'توزّع الهواء البارد بين المجمّد والثلاجة.', en: 'Circulates chilled air to both compartments.' },
        connectsTo: { fr: '→ Turbine 12 V', ar: '→ مروحة المبخّر', en: '→ 12 V blower' },
        color: '#16a34a', x: 442, y: 342, w: 136, h: 164, state: p.fault === 'fan-jam' ? 'fault' : sim.fanOn ? 'on' : 'off',
        parts: [
          { id: 'fn', ref: 'FAN', label: '12 V DC', kind: 'fan', x: 510, y: 424, active: sim.fanOn, fault: p.fault === 'fan-jam' },
        ],
      },
      {
        id: 'door', step: 7, title: 'Porte & LED', subtitle: 'J_DR',
        plainRole: { fr: 'Allume la LED et coupe le ventilateur à l’ouverture.', ar: 'يضيء LED ويوقف المروحة عند الفتح.', en: 'Lights interior LED & pauses fan when open.' },
        connectsTo: { fr: '← Aimant porte', ar: '← مغناطيس الباب', en: '← Door reed' },
        color: '#dc2626', x: 594, y: 342, w: 124, h: 164, state: p.doorClosed ? 'safe' : 'on',
        parts: [
          { id: 'dr', ref: 'SW', label: 'LED', kind: 'door', x: 656, y: 424, active: !p.doorClosed },
        ],
      },
      {
        id: 'mcu', step: 4, title: 'Cerveau (MCU)', subtitle: 'U2 · DS1 · BZ1',
        plainRole: { fr: 'Ajuste en continu la vitesse du compresseur selon les sondes.', ar: 'يعدّل سرعة الضاغط حسب قراءة الحسّاسات.', en: 'Continuously modulates compressor speed.' },
        connectsTo: { fr: 'Afficheur F01–F06', ar: 'الشاشة F01–F06', en: 'Display F01–F06' },
        color: '#4f46e5', x: 734, y: 342, w: 234, h: 164, state: sim.errorCode ? 'fault' : 'live',
        parts: [
          { id: 'u2', ref: 'U2', label: 'MCU', kind: 'mcu', x: 794, y: 424, active: true, fault: Boolean(sim.errorCode) },
          { id: 'ds1', ref: 'DS1', label: 'Code', kind: 'display', x: 890, y: 424, active: true, fault: Boolean(sim.errorCode), value: sim.errorCode ? 'F!' : `${sim.meta.step}`, accent: '#38bdf8' },
        ],
      },
    ],
    traces: [
      { id: 'f-bus1', points: [[334, 168], [358, 168]], kind: 'hv-dc', active: true },
      { id: 'f-bus2', points: [[550, 168], [574, 168]], kind: 'hv-dc', active: sim.freqHz > 0 },
      { id: 'f-pwm', points: [[794, 342], [794, 306], [634, 306], [634, 296]], kind: 'pwm', active: sim.freqHz > 0, fault: p.fault === 'ipm-fault', label: 'Ordre Hz', labelPos: [714, 306] },
      { id: 'f-sens', points: [[136, 506], [136, 520], [794, 520], [794, 506]], kind: 'sensor', active: true, fault: p.fault === 'ntc-fridge', label: 'Températures °C', labelPos: [460, 520] },
    ],
    testPoints: [
      { id: 'tp1', ref: 'TP1', x: 454, y: 112, reading: '325 V DC', expected: '310–340 V DC', kind: 'hv-dc', note: { fr: 'Bus continu sur banc C1/C2', ar: 'ناقل 325 V DC على المكثّفين', en: '325 V DC link capacitors' } },
      { id: 'tp2', ref: 'TP2', x: 830, y: 168, reading: `${sim.freqHz} Hz SPWM`, expected: '30–120 Hz', kind: p.fault === 'ipm-fault' ? 'fault' : 'ac', note: { fr: 'Sortie triphasée compresseur U/V/W', ar: 'خرج ثلاثي الأطوار للضاغط', en: '3-phase compressor drive' } },
      { id: 'tp3', ref: 'TP3', x: 510, y: 382, reading: sim.fanOn ? '12.0 V DC' : '0 V', expected: '12 V DC', kind: p.fault === 'fan-jam' ? 'fault' : 'lv-dc', note: { fr: 'Alimentation ventilateur évaporateur', ar: 'تغذية مروحة المبخّر 12 V', en: 'Evaporator blower 12 V rail' } },
    ],
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// M-04 : Micro-ondes (MICRO·HV)
// ─────────────────────────────────────────────────────────────────────────────
export function buildMicroPcb2DSpec(p: MicroSimParams, sim: ReturnType<typeof computeMicroSim>): Pcb2DSpec {
  const doorOk = p.doorClosed && p.fault !== 'door-switch';
  return {
    boardCode: 'MICRO·HV-2D',
    rev: 'rev C',
    voltageClass: 'DANGER −4000 Vpk',
    title: { fr: 'Plan PCB 2D — Micro-ondes & Étage HT', ar: 'مخطّط 2D — الميكروويف والجهد العالي', en: '2D PCB Blueprint — Microwave & HV Stage' },
    statusText: sim.errorCode ? `SAFETY ${sim.errorCode}` : sim.hvOn ? 'HT −4000 Vpk ACTIVE' : `MODE ${sim.meta.step} · ${sim.dutyPct}%`,
    errorCode: sim.errorCode,
    flowSummary: [
      { fr: '230 V~ + 3 sécurités porte', ar: '230 V~ + 3 مفاتيح أمان', en: '230 V~ + 3 door locks' },
      { fr: 'Relais cuisson / gril', ar: 'مرحّلات الطهي والشواية', en: 'Cook / grill relays' },
      { fr: 'Doubleur −4000 V (DANGER)', ar: 'مضاعف −4000 V (خطر!)', en: '−4000 V doubler (HAZARD)' },
      { fr: 'Magnétron → ondes 2,45 GHz', ar: 'الماغنترون ← موجات 2.45 GHz', en: 'Magnetron → 2.45 GHz' },
    ],
    isolations: [
      { x1: 604, y1: 30, x2: 604, y2: 312, label: 'DANGER 4 kV', danger: true },
      { x1: 28, y1: 318, x2: 972, y2: 318, label: 'ISO 230V~ / 5V' },
    ],
    zones: [
      {
        id: 'emi', step: 1, title: 'Entrée & fusible', subtitle: 'J1 · F1 10 A',
        plainRole: { fr: 'Coupe tout immédiatement en cas de court-circuit sur l’étage HT.', ar: 'يفصل التغذية فوراً عند قصر الجهد العالي.', en: 'Trips immediately if HV stage shorts out.' },
        connectsTo: { fr: '← Prise 230 V~', ar: '← مأخذ 230 V', en: '← Mains 230 V~' },
        color: '#ea580c', x: 34, y: 40, w: 284, h: 118, state: p.fault === 'hv-diode-short' ? 'fault' : 'live',
        parts: [
          { id: 'j1', ref: 'J1', label: 'Prise 230V', kind: 'terminal', x: 100, y: 100, active: true },
          { id: 'f1', ref: 'F1', label: 'Fusible 10A', kind: 'fuse', x: 230, y: 100, active: p.running, fault: p.fault === 'hv-diode-short' },
        ],
      },
      {
        id: 'door', step: 2, title: '3 sécurités porte', subtitle: 'SW1 · SW2 · SW3',
        plainRole: { fr: 'Empêche physiquement toute émission de micro-ondes porte ouverte.', ar: 'يمنع كهربائياً تشغيل الماغنترون والباب مفتوح.', en: 'Physically blocks microwave power if door opens.' },
        connectsTo: { fr: '← Loquets de porte', ar: '← أقفال الباب', en: '← Door latches' },
        color: '#dc2626', x: 34, y: 170, w: 284, h: 126, state: p.fault === 'door-switch' ? 'fault' : doorOk ? 'on' : 'safe', badge: doorOk ? '3/3 OK' : 'OPEN',
        parts: [
          { id: 'sw', ref: 'SW1–3', label: 'Interlock', kind: 'door', x: 124, y: 232, active: doorOk, fault: p.fault === 'door-switch' },
          { id: 'lds', ref: 'LD_S', label: 'SÉC.', kind: 'led', x: 246, y: 232, active: doorOk || p.fault === 'door-switch', fault: p.fault === 'door-switch', accent: '#22c55e' },
        ],
      },
      {
        id: 'relays', step: 3, title: 'Relais MOT & Gril', subtitle: 'K1 (Cuisson) · K2 (Quartz)',
        plainRole: { fr: 'K1 découpe la puissance micro-ondes ; K2 allume le gril quartz.', ar: 'K1 يشغّل المحوّل؛ K2 يشغّل شواية الكوارتز.', en: 'K1 pulses MOT transformer; K2 powers quartz grill.' },
        connectsTo: { fr: '→ Transfo HT & Gril', ar: '→ المحوّل والشواية', en: '→ MOT & Grill' },
        color: '#d97706', x: 338, y: 40, w: 248, h: 256, state: sim.hvOn || sim.grillOn ? 'on' : 'off',
        parts: [
          { id: 'k1', ref: 'K1', label: 'Cuisson', kind: 'relay', x: 462, y: 118, active: sim.hvOn },
          { id: 'k2', ref: 'K2', label: 'Gril 1kW', kind: 'relay', x: 462, y: 228, active: sim.grillOn },
        ],
      },
      {
        id: 'hv', step: 4, title: 'Haute tension 4 kV !', subtitle: 'T1 MOT · C_HV · D_HV',
        plainRole: { fr: 'Transforme 230 V~ en −4000 V pour exciter le magnétron (DANGER MORTEL).', ar: 'يرفع 230 V إلى −4000 V لتغذية الماغنترون (خطر قاتل!).', en: 'Multiplies 230 V~ to −4000 V for magnetron (LETHAL).' },
        connectsTo: { fr: '→ Magnétron 2,45 GHz', ar: '→ الماغنترون', en: '→ Magnetron 2.45 GHz' },
        color: '#dc2626', x: 622, y: 40, w: 346, h: 256, state: p.fault === 'hv-fuse' || p.fault === 'hv-diode-short' || p.fault === 'magnetron-open' ? 'fault' : sim.hvOn ? 'on' : 'safe', badge: sim.hvOn ? '−4 kV!' : '0 V',
        parts: [
          { id: 't1', ref: 'T1', label: 'Transfo', kind: 'transformer', x: 700, y: 168, active: sim.hvOn, fault: p.fault === 'hv-fuse' },
          { id: 'chv', ref: 'C_HV', label: 'Condo HT', kind: 'cap', x: 822, y: 118, active: sim.hvOn, fault: p.fault === 'hv-fuse', value: '−4 kV' },
          { id: 'dhv', ref: 'D_HV', label: 'Diode HT', kind: 'diode', x: 822, y: 228, active: sim.hvOn, fault: p.fault === 'hv-diode-short' },
          { id: 'mag', ref: 'MAG', label: 'Magnétron', kind: 'heater', x: 916, y: 168, active: sim.hvOn, fault: p.fault === 'magnetron-open' },
        ],
      },
      {
        id: 'mcu', step: 5, title: 'Cerveau & minuterie', subtitle: 'U2 · DS1 · BZ1',
        plainRole: { fr: 'Gère le temps, la puissance (%) et coupe la HT au moindre défaut.', ar: 'يدير الوقت والقدرة ويقطع الجهد العالي عند الخلل.', en: 'Controls timer, power %, and emergency HV shutoff.' },
        connectsTo: { fr: 'Clavier + Écran', ar: 'الأزرار + الشاشة', en: 'Keypad + Display' },
        color: '#4f46e5', x: 34, y: 342, w: 552, h: 164, state: sim.errorCode ? 'fault' : 'live',
        parts: [
          { id: 'u2', ref: 'U2', label: 'MCU 5V', kind: 'mcu', x: 140, y: 424, active: true, fault: Boolean(sim.errorCode) },
          { id: 'ds1', ref: 'DS1', label: 'Puissance', kind: 'display', x: 310, y: 424, active: true, fault: Boolean(sim.errorCode), value: sim.errorCode ? 'E!' : `${sim.dutyPct}%`, accent: '#f59e0b' },
          { id: 'bz1', ref: 'BZ1', label: 'Buzzer', kind: 'buzzer', x: 472, y: 424, active: Boolean(sim.errorCode), fault: Boolean(sim.errorCode) },
        ],
      },
      {
        id: 'aux', step: 6, title: 'Ventil. & plateau', subtitle: 'Q1 FAN · Q2 TBL',
        plainRole: { fr: 'Refroidit le magnétron et fait tourner le plat en continu.', ar: 'يبرّد الماغنترون ويدوّر الطبق لتوزيع الحرارة.', en: 'Cools the magnetron and turns the food tray.' },
        connectsTo: { fr: '→ Ventilateur + Moteur plat', ar: '→ المروحة + الطبق', en: '→ Fan + Tray motor' },
        color: '#16a34a', x: 622, y: 342, w: 346, h: 164, state: p.fault === 'turntable-jam' ? 'fault' : sim.fanOn || sim.turntableOn ? 'on' : 'off',
        parts: [
          { id: 'fan', ref: 'Q1', label: 'Ventil.', kind: 'fan', x: 726, y: 424, active: sim.fanOn },
          { id: 'tbl', ref: 'Q2', label: 'Plateau', kind: 'triac', x: 874, y: 424, active: sim.turntableOn, fault: p.fault === 'turntable-jam' },
        ],
      },
    ],
    traces: [
      { id: 'm-1', points: [[176, 158], [176, 170]], kind: 'ac', active: p.running },
      { id: 'm-2', points: [[318, 228], [338, 228]], kind: 'ac', active: doorOk && (sim.hvOn || sim.grillOn), fault: p.fault === 'door-switch' },
      { id: 'm-3', points: [[586, 118], [622, 118]], kind: 'ac', active: sim.hvOn, label: '230V~', labelPos: [604, 118] },
      { id: 'm-4', points: [[140, 342], [140, 306], [462, 306], [462, 296]], kind: 'pwm', active: sim.hvOn || sim.grillOn },
      { id: 'm-5', points: [[586, 424], [622, 424]], kind: 'lv-dc', active: sim.fanOn || sim.turntableOn },
    ],
    testPoints: [
      { id: 'tp1', ref: 'TP1', x: 164, y: 100, reading: `230 V~ · ${sim.totalPowerW} W`, expected: '220–240 V~', kind: p.fault === 'hv-diode-short' ? 'fault' : 'ac', note: { fr: 'Entrée 230 V~ avant relais porte', ar: 'دخل 230 V قبل مفاتيح الباب', en: 'Line input before interlocks' } },
      { id: 'tp2', ref: 'TP2', x: 882, y: 118, reading: sim.hvOn ? '−4000 Vpk' : '0 V', expected: '−4 kV (DANGER)', kind: sim.hvOn ? 'fault' : 'hv-dc', note: { fr: 'DANGER MORTEL — cathode magnétron', ar: 'خطر قاتل — كاثود الماغنترون', en: 'LETHAL — magnetron cathode voltage' } },
      { id: 'tp3', ref: 'TP3', x: 224, y: 424, reading: '5.0 V DC', expected: '4.9–5.1 V DC', kind: 'lv-dc', note: { fr: 'Alimentation logique U2 / clavier', ar: 'تغذية المعالج 5 V', en: 'MCU & keypad 5 V supply' } },
    ],
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// M-05 : Climatiseur Inverter (AC·INV)
// ─────────────────────────────────────────────────────────────────────────────
export function buildAcPcb2DSpec(p: AcSimParams, sim: ReturnType<typeof computeAcSim>): Pcb2DSpec {
  return {
    boardCode: 'AC·INV-2D',
    rev: 'rev E',
    voltageClass: '230 V~ / 370 V PFC',
    title: { fr: 'Plan PCB 2D — Climatiseur Inverter R32', ar: 'مخطّط 2D — مكيّف إنفرتر R32', en: '2D PCB Blueprint — Inverter AC Outdoor PCB' },
    statusText: sim.errorCode ? `FAULT ${sim.errorCode}` : `${sim.compFreqHz} Hz · EXV ${sim.exvSteps} pas · ${sim.totalPowerW} W`,
    errorCode: sim.errorCode,
    flowSummary: [
      { fr: '230 V~ + PFC actif', ar: '230 V~ + تصحيح PFC', en: '230 V~ + Active PFC' },
      { fr: 'Bus 370 V continu', ar: 'ناقل 370 V DC', en: '370 V DC bus' },
      { fr: 'Lien S avec split intérieur', ar: 'اتصال S بالوحدة الداخلية', en: 'Serial S link to indoor' },
      { fr: 'IPM + vanne EXV + 4 voies', ar: 'IPM + صمّام EXV + 4 طرق', en: 'IPM + EXV + 4-way valve' },
    ],
    isolations: [{ x1: 28, y1: 318, x2: 972, y2: 318, label: 'ISO 370V PFC / 5V·COMM' }],
    zones: [
      {
        id: 'emi', step: 1, title: 'Entrée & PFC actif', subtitle: 'J1 · F1 · L_PFC · BR1',
        plainRole: { fr: 'Stabilise la tension d’entrée et limite les parasites sur le réseau.', ar: 'يثبّت الجهد ويقلّل التشويش على الشبكة.', en: 'Stabilizes mains input and corrects power factor.' },
        connectsTo: { fr: '← Disjoncteur 230 V~', ar: '← قاطع 230 V', en: '← 230 V~ breaker' },
        color: '#ea580c', x: 34, y: 40, w: 300, h: 256, state: 'live',
        parts: [
          { id: 'j1', ref: 'J1', label: 'Prise 230V', kind: 'terminal', x: 88, y: 120, active: true },
          { id: 'f1', ref: 'F1', label: 'Fusible 16A', kind: 'fuse', x: 204, y: 120, active: true },
          { id: 'lpfc', ref: 'L_PFC', label: 'Self PFC', kind: 'inductor', x: 118, y: 222, active: sim.compFreqHz > 0 },
          { id: 'br1', ref: 'BR1', label: 'Pont diodes', kind: 'bridge', x: 258, y: 222, active: true },
        ],
      },
      {
        id: 'bus', step: 2, title: 'Bus 370 V DC', subtitle: 'C1 + C2 · 560 µF',
        plainRole: { fr: 'Fournit l’énergie haute tension continue pour piloter le compresseur.', ar: 'يزوّد وحدة الضاغط بطاقة مستمرة ثابتة.', en: 'Buffers high-voltage DC for compressor peaks.' },
        connectsTo: { fr: '370 V DC (décharger !)', ar: '370 V DC (فرّغ المكثّف!)', en: '370 V DC (discharge!)' },
        color: '#0284c7', x: 358, y: 40, w: 192, h: 256, state: 'live',
        parts: [
          { id: 'c1', ref: 'C1', label: 'Condo. 1', kind: 'cap', x: 416, y: 168, active: true, value: '370 V' },
          { id: 'c2', ref: 'C2', label: 'Condo. 2', kind: 'cap', x: 494, y: 168, active: true, value: '400 V' },
        ],
      },
      {
        id: 'ipm', step: 4, title: 'IPM Compresseur', subtitle: 'OP1 · IPM1 → U/V/W',
        plainRole: { fr: 'Adapte en continu la vitesse du compresseur R32 (20 à 115 Hz).', ar: 'يعدّل سرعة ضاغط R32 بسلاسة (20–115 Hz).', en: 'Varies R32 compressor speed smoothly (20–115 Hz).' },
        connectsTo: { fr: '→ Compresseur R32 (3~)', ar: '→ ضاغط R32 ثلاثي', en: '→ R32 3~ compressor' },
        color: '#ca8a04', x: 574, y: 40, w: 394, h: 256, state: p.fault === 'ipm-overcurrent' ? 'fault' : sim.compFreqHz > 0 ? 'on' : 'off', badge: `${sim.compFreqHz} Hz`,
        parts: [
          { id: 'op1', ref: 'OP1', label: 'Isolateur', kind: 'opto', x: 634, y: 168, active: sim.compFreqHz > 0 },
          { id: 'ipm1', ref: 'IPM1', label: '6× IGBT', kind: 'igbt', x: 758, y: 168, active: sim.compFreqHz > 0, fault: p.fault === 'ipm-overcurrent', value: `${sim.compPowerW} W` },
          { id: 'jc', ref: 'J_C', label: 'U / V / W', kind: 'connector', x: 898, y: 168, active: sim.compFreqHz > 0 },
        ],
      },
      {
        id: 'comm', step: 3, title: 'Lien série S', subtitle: 'J_S · OP_S (PC817)',
        plainRole: { fr: 'Reçoit la consigne de la télécommande envoyée par l’unité intérieure.', ar: 'يستقبل أوامر الوحدة الداخلية بعزل كهربائي.', en: 'Isolated data cable linking indoor & outdoor PCBs.' },
        connectsTo: { fr: '← Unité intérieure', ar: '← الوحدة الداخلية', en: '← Indoor unit' },
        color: '#c026d3', x: 34, y: 342, w: 222, h: 164, state: p.fault === 'comm-error' || p.fault === 'sensor-room' ? 'fault' : 'live',
        parts: [
          { id: 'js', ref: 'J_S', label: 'Fil S', kind: 'connector', x: 94, y: 424, active: p.fault !== 'comm-error', fault: p.fault === 'comm-error' },
          { id: 'ops', ref: 'OP_S', label: 'Isolateur', kind: 'opto', x: 196, y: 424, active: p.fault !== 'comm-error', fault: p.fault === 'comm-error' },
        ],
      },
      {
        id: 'v4v', step: 5, title: 'Vanne 4 voies', subtitle: 'K1 · 230 V~',
        plainRole: { fr: 'Inverse le circuit frigorifique pour passer du Froid au Chaud.', ar: 'يعكس اتجاه الغاز بين التبريد والتدفئة.', en: 'Reverses refrigerant flow between Cool & Heat.' },
        connectsTo: { fr: '→ Vanne d’inversion', ar: '→ الصمّام الرباعي', en: '→ Reversing valve' },
        color: '#d97706', x: 272, y: 342, w: 164, h: 164, state: p.fault === 'fourway-valve' ? 'fault' : sim.fourWayOn ? 'on' : 'off',
        parts: [
          { id: 'k1', ref: 'K1', label: 'V4V', kind: 'relay', x: 354, y: 424, active: sim.fourWayOn, fault: p.fault === 'fourway-valve', value: sim.fourWayOn ? 'CHAUD' : 'FROID' },
        ],
      },
      {
        id: 'exv', step: 6, title: 'Détendeur EXV', subtitle: 'J_EX · 0–500 pas',
        plainRole: { fr: 'Dose finement le débit de gaz R32 grâce à une aiguille motorisée.', ar: 'ينظّم تدفق غاز R32 بخطوات دقيقة.', en: 'Precision stepper needle valve metering R32 flow.' },
        connectsTo: { fr: '→ Vanne EXV', ar: '→ صمّام EXV', en: '→ EXV valve' },
        color: '#7c3aed', x: 452, y: 342, w: 142, h: 164, state: p.fault === 'low-refrigerant' ? 'fault' : sim.exvSteps > 0 ? 'on' : 'off',
        parts: [
          { id: 'ex', ref: 'EXV', label: 'Moteur pas', kind: 'connector', x: 522, y: 424, active: sim.exvSteps > 0, fault: p.fault === 'low-refrigerant', value: `${sim.exvSteps} pas` },
        ],
      },
      {
        id: 'fan', step: 7, title: 'Ventil. ext.', subtitle: 'J_FN · Axial',
        plainRole: { fr: 'Évacue la chaleur hors du groupe extérieur pour éviter la surpression.', ar: 'يطرد الحرارة خارج الوحدة الخارجية.', en: 'Rejects condenser heat outdoors.' },
        connectsTo: { fr: '→ Hélice extérieure', ar: '→ المروحة الخارجية', en: '→ Outdoor propeller' },
        color: '#16a34a', x: 610, y: 342, w: 124, h: 164, state: p.fault === 'outdoor-fan' ? 'fault' : sim.outdoorFanOn ? 'on' : 'off',
        parts: [
          { id: 'fn', ref: 'FAN', label: 'Axial', kind: 'fan', x: 672, y: 424, active: sim.outdoorFanOn, fault: p.fault === 'outdoor-fan' },
        ],
      },
      {
        id: 'mcu', step: 4, title: 'Cerveau UE', subtitle: 'U2 · DS1 · BZ1',
        plainRole: { fr: 'Synchronise compresseur, vanne 4 voies, EXV et codes défaut.', ar: 'ينسّق الضاغط وEXV والصمّام الرباعي والأخطاء.', en: 'Coordinates compressor, EXV, reversing valve & faults.' },
        connectsTo: { fr: 'Afficheur P0 / E1–E5', ar: 'الشاشة P0 / E1–E5', en: 'Display P0 / E1–E5' },
        color: '#4f46e5', x: 750, y: 342, w: 218, h: 164, state: sim.errorCode ? 'fault' : 'live',
        parts: [
          { id: 'u2', ref: 'U2', label: 'MCU', kind: 'mcu', x: 806, y: 424, active: true, fault: Boolean(sim.errorCode) },
          { id: 'ds1', ref: 'DS1', label: 'Code', kind: 'display', x: 898, y: 424, active: true, fault: Boolean(sim.errorCode), value: sim.errorCode ? 'P!' : `${sim.meta.step}`, accent: '#22c55e' },
        ],
      },
    ],
    traces: [
      { id: 'a-pfc1', points: [[334, 168], [358, 168]], kind: 'hv-dc', active: true },
      { id: 'a-pfc2', points: [[550, 168], [574, 168]], kind: 'hv-dc', active: sim.compFreqHz > 0 },
      { id: 'a-pwm', points: [[806, 342], [806, 306], [634, 306], [634, 296]], kind: 'pwm', active: sim.compFreqHz > 0, fault: p.fault === 'ipm-overcurrent', label: 'Ordre Hz', labelPos: [720, 306] },
      { id: 'a-s', points: [[144, 506], [144, 520], [806, 520], [806, 506]], kind: 'sensor', active: p.fault !== 'comm-error', fault: p.fault === 'comm-error', label: 'Communication S (5–24 V)', labelPos: [476, 520] },
    ],
    testPoints: [
      { id: 'tp1', ref: 'TP1', x: 454, y: 112, reading: '370 V DC', expected: '360–385 V DC', kind: 'hv-dc', note: { fr: 'Bus continu PFC actif', ar: 'ناقل 370 V بعد دائرة PFC', en: 'Active PFC DC bus voltage' } },
      { id: 'tp2', ref: 'TP2', x: 146, y: 424, reading: p.fault === 'comm-error' ? '0 V (E1)' : '5↔24 V~', expected: 'Pulse 5–24 V', kind: p.fault === 'comm-error' ? 'fault' : 'sensor', note: { fr: 'Trame série S entre split et UE', ar: 'إشارة التواصل S بين الوحدتين', en: 'Serial wire S indoor↔outdoor pulse' } },
      { id: 'tp3', ref: 'TP3', x: 830, y: 168, reading: `${sim.compFreqHz} Hz`, expected: '20–115 Hz', kind: p.fault === 'ipm-overcurrent' ? 'fault' : 'ac', note: { fr: 'Sortie triphasée compresseur', ar: 'تردّد خرج الضاغط الثلاثي', en: '3-phase BLDC compressor frequency' } },
    ],
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// M-06 : Poste de soudure Inverter MMA (WELD·160A)
// ─────────────────────────────────────────────────────────────────────────────
export function buildWeldPcb2DSpec(p: WeldSimParams, sim: ReturnType<typeof computeWeldSim>): Pcb2DSpec {
  return {
    boardCode: 'WELD·160A-2D',
    rev: 'rev C',
    voltageClass: '325 V DC / 160 A',
    title: { fr: 'Plan PCB 2D — Poste de soudure Inverter IGBT', ar: 'مخطّط 2D — جهاز اللحام الإنفرتر', en: '2D PCB Blueprint — Inverter Welder' },
    statusText: sim.errorCode ? `TRIP ${sim.errorCode}` : `${sim.actualCurrentA} A · ${sim.arcVoltageV} V · 40 kHz`,
    errorCode: sim.errorCode,
    flowSummary: [
      { fr: '230 V~ + démarrage doux', ar: '230 V~ + بدء ناعم', en: '230 V~ soft-start' },
      { fr: 'Bus 325 V DC → IGBT 40 kHz', ar: '325 V DC ← تقطيع 40 kHz', en: '325 V DC → 40 kHz IGBT' },
      { fr: 'Transfo abaisseur compact', ar: 'محوّل خافض مدمج', en: 'Compact step-down xfmr' },
      { fr: 'Diodes 160 A → Arc électrique', ar: 'دايودات 160 A ← قوس اللحام', en: '160 A diodes → Welding arc' },
    ],
    isolations: [{ x1: 28, y1: 318, x2: 972, y2: 318, label: 'ISO 325V / 160A · 24V' }],
    zones: [
      {
        id: 'mains', step: 1, title: 'Entrée & soft-start', subtitle: 'J1 · F1 · NTC · K1',
        plainRole: { fr: 'Limite le gros appel de courant quand on allume le poste.', ar: 'يحدّ من تيار البدء العالي عند تشغيل الجهاز.', en: 'Prevents high inrush current when switched ON.' },
        connectsTo: { fr: '← Prise 230 V~', ar: '← مأخذ 230 V', en: '← 230 V~ plug' },
        color: '#ea580c', x: 34, y: 40, w: 244, h: 256, state: p.fault === 'rectifier-open' ? 'fault' : sim.busOk ? 'live' : 'off',
        parts: [
          { id: 'j1', ref: 'J1', label: 'Prise 230V', kind: 'terminal', x: 88, y: 120, active: sim.busOk },
          { id: 'f1', ref: 'F1', label: 'Fusible 20A', kind: 'fuse', x: 200, y: 120, active: sim.busOk, value: `${sim.mainsCurrentA} A` },
          { id: 'k1', ref: 'K1', label: 'Soft-start', kind: 'relay', x: 156, y: 222, active: sim.busOk },
        ],
      },
      {
        id: 'bus', step: 2, title: 'Bus 325 V DC', subtitle: 'BR1 · C1–C4 470 µF',
        plainRole: { fr: 'Redresse et stocke la forte réserve d’énergie continue.', ar: 'يقوّم ويخزّن طاقة مستمرة كبيرة للعاكس.', en: 'Rectifies & buffers heavy DC bus energy.' },
        connectsTo: { fr: '4× condensateurs 400 V', ar: '4 مكثّفات 400 V', en: '4× 400 V bulk caps' },
        color: '#0284c7', x: 294, y: 40, w: 210, h: 256, state: p.fault === 'rectifier-open' ? 'fault' : sim.busOk ? 'on' : 'off',
        parts: [
          { id: 'br1', ref: 'BR1', label: 'Pont diodes', kind: 'bridge', x: 348, y: 168, active: sim.busOk, fault: p.fault === 'rectifier-open' },
          { id: 'c1', ref: 'C1–4', label: 'Condos', kind: 'cap', x: 446, y: 168, active: sim.busOk, value: `${sim.busVoltageV} V` },
        ],
      },
      {
        id: 'igbt', step: 3, title: 'Hacheur IGBT', subtitle: 'Q1–Q4 · 40 kHz',
        plainRole: { fr: 'Découpe très vite le 325 V pour alimenter un petit transformateur léger.', ar: 'يقطّع 325 V بتردّد عالٍ لتصغير حجم المحوّل.', en: 'Chops 325 V at 40 kHz to shrink transformer size.' },
        connectsTo: { fr: 'Sur radiateur alu', ar: 'على مبدّد الألمنيوم', en: 'On aluminum heatsink' },
        color: '#ca8a04', x: 520, y: 40, w: 240, h: 256, state: p.fault === 'igbt-short' || sim.thermalTripped ? 'fault' : sim.arcActive ? 'on' : 'live', badge: `${sim.pwmDutyPct}%`,
        parts: [
          { id: 'q1', ref: 'Q1/Q3', label: 'IGBT Haut', kind: 'igbt', x: 582, y: 168, active: sim.arcActive, fault: p.fault === 'igbt-short' },
          { id: 'q2', ref: 'Q2/Q4', label: 'IGBT Bas', kind: 'igbt', x: 696, y: 168, active: sim.arcActive, fault: p.fault === 'igbt-short' },
        ],
      },
      {
        id: 'xfmr', step: 4, title: 'Transfo HF', subtitle: 'T1 Ferrite 5:1',
        plainRole: { fr: 'Abaisse la tension et multiplie fortement le courant (jusqu’à 160 A).', ar: 'يخفض الجهد ويرفع التيار بشدة حتى 160 A.', en: 'Steps voltage down & boosts current up to 160 A.' },
        connectsTo: { fr: '325 V → ~25 V arc', ar: '325 V ← ~25 V قوس', en: '325 V → ~25 V arc' },
        color: '#d97706', x: 776, y: 40, w: 192, h: 256, state: sim.arcActive ? 'on' : 'live',
        parts: [
          { id: 't1', ref: 'T1', label: 'Ferrite HF', kind: 'transformer', x: 872, y: 168, active: sim.arcActive, value: `${sim.arcVoltageV} V` },
        ],
      },
      {
        id: 'pwm', step: 6, title: 'Contrôleur PWM', subtitle: 'U1 SG3525 · DS1',
        plainRole: { fr: 'Règle la durée des impulsions IGBT selon le bouton Ampères choisi.', ar: 'يضبط عرض نبضات IGBT حسب التيار المطلوب.', en: 'Regulates IGBT pulse width to match amp knob.' },
        connectsTo: { fr: '← Bouton 20–160 A', ar: '← مقبض 20–160 A', en: '← 20–160 A knob' },
        color: '#4f46e5', x: 34, y: 342, w: 296, h: 164, state: sim.errorCode ? 'fault' : 'live',
        parts: [
          { id: 'u1', ref: 'U1', label: 'SG3525', kind: 'mcu', x: 120, y: 424, active: true, fault: Boolean(sim.errorCode), value: '40 kHz' },
          { id: 'ds1', ref: 'DS1', label: 'Consigne', kind: 'display', x: 244, y: 424, active: true, fault: Boolean(sim.errorCode), value: `${p.setCurrentA}A`, accent: '#f59e0b' },
        ],
      },
      {
        id: 'fan', step: 8, title: 'Ventil. & Klixon', subtitle: '24 V DC · 85 °C',
        plainRole: { fr: 'Refroidit les IGBT ; coupe tout (OC) si la température dépasse 85 °C.', ar: 'يبرّد الترانزستورات ويفصل عند 85 °C.', en: 'Cools IGBTs; trips OC protection above 85 °C.' },
        connectsTo: { fr: '→ Ventilateur arrière', ar: '→ المروحة الخلفية', en: '→ Rear fan' },
        color: '#16a34a', x: 346, y: 342, w: 196, h: 164, state: p.fault === 'fan-jam' || sim.thermalTripped ? 'fault' : sim.fanOn ? 'on' : 'off',
        parts: [
          { id: 'fn', ref: 'FAN', label: 'Tunnel air', kind: 'fan', x: 444, y: 424, active: sim.fanOn, fault: p.fault === 'fan-jam' || sim.thermalTripped, value: `${Math.round(p.heatsinkTempC)}°C` },
        ],
      },
      {
        id: 'shunt', step: 7, title: 'Shunt mesure', subtitle: 'SH1 · Anti-Stick',
        plainRole: { fr: 'Mesure les vrais ampères et coupe la puissance si la baguette colle.', ar: 'يقيس التيار الحقيقي ويمنع الالتصاق.', en: 'Senses live amps & limits current if rod sticks.' },
        connectsTo: { fr: '↩ Retour courant', ar: '↩ إرجاع التيار', en: '↩ Amp feedback' },
        color: '#c026d3', x: 558, y: 342, w: 176, h: 164, state: sim.isStuck ? 'fault' : 'live',
        parts: [
          { id: 'sh1', ref: 'SH1', label: 'Shunt', kind: 'shunt', x: 646, y: 424, active: sim.arcActive, fault: sim.isStuck, value: `${sim.actualCurrentA} A` },
        ],
      },
      {
        id: 'diodes', step: 5, title: 'Redress. 160 A', subtitle: 'D1–D4 · L_OUT',
        plainRole: { fr: 'Transforme la sortie HF en courant continu stable pour l’arc de soudure.', ar: 'يقوّم الخرج إلى تيار مستمر ناعم لقوس اللحام.', en: 'Rectifies HF output into smooth DC welding arc.' },
        connectsTo: { fr: '→ Bornes (+) / (−) Dinse', ar: '→ مخارج اللحام (+)/(−)', en: '→ Dinse (+)/(−) leads' },
        color: '#dc2626', x: 750, y: 342, w: 218, h: 164, state: p.fault === 'sec-diode-short' ? 'fault' : sim.arcActive ? 'on' : 'off',
        parts: [
          { id: 'd1', ref: 'D1–4', label: 'Diodes', kind: 'diode', x: 816, y: 424, active: sim.arcActive, fault: p.fault === 'sec-diode-short' },
          { id: 'lout', ref: 'L_OUT', label: 'Self', kind: 'inductor', x: 912, y: 424, active: sim.arcActive, value: '160 A' },
        ],
      },
    ],
    traces: [
      { id: 'w-ac', points: [[278, 168], [294, 168]], kind: 'ac', active: sim.busOk },
      { id: 'w-dc', points: [[504, 168], [520, 168]], kind: 'hv-dc', active: sim.busOk },
      { id: 'w-hf', points: [[760, 168], [776, 168]], kind: 'ac', active: sim.arcActive, fault: p.fault === 'igbt-short' },
      { id: 'w-sec', points: [[872, 296], [872, 342]], kind: 'hv-dc', active: sim.arcActive, fault: p.fault === 'sec-diode-short', label: 'Fort courant', labelPos: [872, 326] },
      { id: 'w-pwm', points: [[120, 342], [120, 306], [640, 306], [640, 296]], kind: 'pwm', active: sim.arcActive, label: '40 kHz PWM', labelPos: [380, 306] },
      { id: 'w-sh', points: [[646, 506], [646, 520], [120, 520], [120, 506]], kind: 'sensor', active: sim.arcActive, fault: sim.isStuck, label: 'Mesure ampères ↩', labelPos: [380, 520] },
    ],
    testPoints: [
      { id: 'tp1', ref: 'TP1', x: 446, y: 112, reading: `${sim.busVoltageV} V DC`, expected: '310–340 V DC', kind: p.fault === 'rectifier-open' ? 'fault' : 'hv-dc', note: { fr: 'Bus continu après soft-start K1', ar: 'ناقل 325 V بعد البدء الناعم', en: 'Main HV DC bus after K1' } },
      { id: 'tp2', ref: 'TP2', x: 640, y: 112, reading: `40 kHz · ${sim.pwmDutyPct}%`, expected: '38–42 kHz PWM', kind: p.fault === 'igbt-short' ? 'fault' : 'pwm', note: { fr: 'Signal grille driver pont IGBT', ar: 'نبضات قيادة بوابة IGBT', en: 'IGBT gate drive waveform' } },
      { id: 'tp3', ref: 'TP3', x: 646, y: 382, reading: `${((sim.actualCurrentA / 160) * 75).toFixed(1)} mV`, expected: '0–75 mV DC', kind: sim.isStuck ? 'fault' : 'sensor', note: { fr: 'Mesure shunt Kelvin proportionnelle aux ampères', ar: 'جهد الشانت المتناسب مع التيار', en: 'Kelvin shunt feedback voltage' } },
    ],
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// M-07 : Onduleur PC / UPS 1000 VA (UPS·1000VA)
// ─────────────────────────────────────────────────────────────────────────────
export function buildUpsPcb2DSpec(p: UpsSimParams, sim: ReturnType<typeof computeUpsSim>): Pcb2DSpec {
  return {
    boardCode: 'UPS·1000VA-2D',
    rev: 'rev D',
    voltageClass: '230 V~ / 12 V BAT',
    title: { fr: 'Plan PCB 2D — Onduleur pour PC (AVR + Batterie)', ar: 'مخطّط 2D — لوحة UPS للحاسوب', en: '2D PCB Blueprint — PC Line-Interactive UPS' },
    statusText: sim.errorCode ? `ALARM ${sim.errorCode}` : `${sim.vOut} V~ · ${sim.batteryVoltV} V · ${p.loadWatts} W`,
    errorCode: sim.errorCode,
    flowSummary: [
      { fr: 'Prise 230 V~ + parafoudre', ar: 'دخل 230 V~ محمي', en: 'Protected 230 V~ in' },
      { fr: 'AVR stabilise / relais 4 ms', ar: 'تثبيت AVR وتحويل 4 ms', en: 'AVR & 4 ms transfer' },
      { fr: 'Si coupure : batterie 12 V', ar: 'عند الانقطاع: بطارية 12 V', en: 'Outage: 12 V battery' },
      { fr: 'PC alimenté sans coupure', ar: 'الحاسوب يعمل دون انقطاع', en: 'Uninterrupted PC output' },
    ],
    isolations: [{ x1: 28, y1: 318, x2: 972, y2: 318, label: 'ISO 230V~ / 12V BATTERIE' }],
    zones: [
      {
        id: 'mains', step: 1, title: 'Entrée & parafoudre', subtitle: 'J_IN · F1 · RV1 · L1',
        plainRole: { fr: 'Écrête les pics de surtension (foudre) avant qu’ils n’atteignent le PC.', ar: 'تحمي الحاسوب من ارتفاعات الجهد المفاجئة.', en: 'Clamps lightning surges before reaching PC.' },
        connectsTo: { fr: '← Prise murale', ar: '← مأخذ الحائط', en: '← Wall outlet' },
        color: '#ea580c', x: 34, y: 40, w: 286, h: 256, state: p.fault === 'mains-surge' ? 'fault' : sim.mainsPresent ? 'live' : 'off',
        parts: [
          { id: 'jin', ref: 'J_IN', label: 'Entrée', kind: 'terminal', x: 90, y: 120, active: sim.mainsPresent, value: `${p.mainsVoltIn} V` },
          { id: 'f1', ref: 'F1', label: 'Fusible 10A', kind: 'fuse', x: 204, y: 120, active: sim.mainsPresent },
          { id: 'rv1', ref: 'RV1', label: 'Parafoudre', kind: 'mov', x: 124, y: 222, active: true, fault: p.fault === 'mains-surge' },
          { id: 'l1', ref: 'L1', label: 'Filtre EMI', kind: 'inductor', x: 248, y: 222, active: sim.mainsPresent },
        ],
      },
      {
        id: 'avr', step: 2, title: 'Régulateur AVR', subtitle: 'K_B · K_T · K_SW 4 ms',
        plainRole: { fr: 'Corrige les baisses/hausses de tension et bascule sur batterie en 4 ms.', ar: 'يصحّح تقلبات الشبكة ويحوّل للبطارية في 4 ms.', en: 'Boosts/trims voltage & transfers to battery in 4 ms.' },
        connectsTo: { fr: 'Relais Boost/Trim/Bat.', ar: 'مرحّلات التثبيت والتحويل', en: 'Boost/Trim/Bat relays' },
        color: '#ca8a04', x: 338, y: 40, w: 320, h: 256, state: p.fault === 'relay-weld' ? 'fault' : 'live', badge: sim.onBattery ? 'BAT 4ms' : sim.avrBoost ? 'BOOST' : sim.avrTrim ? 'TRIM' : 'DIRECT',
        parts: [
          { id: 'kb', ref: 'K_B', label: 'Boost +18%', kind: 'relay', x: 422, y: 118, active: sim.avrBoost },
          { id: 'kt', ref: 'K_T', label: 'Trim −13%', kind: 'relay', x: 422, y: 222, active: sim.avrTrim },
          { id: 'ksw', ref: 'K_SW', label: 'Transfert', kind: 'relay', x: 576, y: 168, active: sim.onBattery, fault: p.fault === 'relay-weld' },
        ],
      },
      {
        id: 'output', step: 6, title: 'Sortie PC protégée', subtitle: 'J_OUT · 600 W max',
        plainRole: { fr: 'Alimente votre PC, écran et box sans aucune coupure.', ar: 'تغذّي الحاسوب والشاشة والراوتر دون انقطاع.', en: 'Feeds PC, monitor & router cleanly.' },
        connectsTo: { fr: '→ PC / Écran / Box', ar: '→ الحاسوب والشاشة', en: '→ PC / Monitor' },
        color: '#16a34a', x: 676, y: 40, w: 292, h: 256, state: sim.isOverload ? 'fault' : sim.outputAlive ? 'on' : 'off', badge: `${sim.vOut} V~`,
        parts: [
          { id: 'ldo', ref: 'LD_O', label: 'État', kind: 'led', x: 752, y: 168, active: sim.outputAlive, fault: sim.isOverload, accent: sim.onBattery ? '#fbbf24' : '#22c55e' },
          { id: 'jout', ref: 'J_OUT', label: 'Prises PC', kind: 'terminal', x: 874, y: 168, active: sim.outputAlive, fault: sim.isOverload, value: `${p.loadWatts} W` },
        ],
      },
      {
        id: 'charger', step: 3, title: 'Chargeur & Batterie', subtitle: 'U_CH · AGM 12 V / 9 Ah',
        plainRole: { fr: 'Maintient la batterie 12 V chargée à bloc tant que le secteur est présent.', ar: 'يشحن البطارية تلقائياً عند وجود الكهرباء.', en: 'Keeps the 12 V SLA battery topped up on mains.' },
        connectsTo: { fr: '→ Batterie 12 V AGM', ar: '→ بطارية 12 V AGM', en: '→ 12 V AGM battery' },
        color: '#0284c7', x: 34, y: 342, w: 286, h: 164, state: p.fault === 'charger-fail' || p.fault === 'battery-dead' ? 'fault' : sim.chargerOn ? 'on' : 'off',
        parts: [
          { id: 'uch', ref: 'U_CH', label: 'Chargeur', kind: 'smps', x: 118, y: 424, active: sim.chargerOn, fault: p.fault === 'charger-fail', value: `${sim.batteryVoltV} V` },
          { id: 'cch', ref: 'BAT', label: 'Batterie', kind: 'cap', x: 242, y: 424, active: true, fault: p.fault === 'battery-dead', value: `${Math.round(p.batteryPct)}%` },
        ],
      },
      {
        id: 'mcu', step: 4, title: 'Cerveau & alarme', subtitle: 'U1 · Y1 · BZ1',
        plainRole: { fr: 'Surveille la phase 50 Hz, détecte la coupure et déclenche le bip.', ar: 'يراقب التردّد ويكشف الانقطاع ويطلق الإنذار.', en: 'Watches 50 Hz sync, detects outages & sounds buzzer.' },
        connectsTo: { fr: 'Buzzer + USB + Synchro', ar: 'الجرس + USB', en: 'Buzzer + USB' },
        color: '#4f46e5', x: 338, y: 342, w: 290, h: 164, state: sim.errorCode ? 'fault' : 'live',
        parts: [
          { id: 'u1', ref: 'U1', label: 'MCU', kind: 'mcu', x: 426, y: 424, active: true, fault: Boolean(sim.errorCode) },
          { id: 'bz1', ref: 'BZ1', label: 'Alarme', kind: 'buzzer', x: 548, y: 424, active: Boolean(sim.errorCode || sim.onBattery), fault: Boolean(sim.errorCode) },
        ],
      },
      {
        id: 'inverter', step: 5, title: 'Onduleur 12 V→230 V', subtitle: 'F_DC 40 A · Q1/Q2 MOSFET',
        plainRole: { fr: 'En cas de coupure, convertit le 12 V batterie en 230 V~ 50 Hz.', ar: 'عند انقطاع الكهرباء يحوّل 12 V إلى 230 V~ 50 Hz.', en: 'During outage, converts 12 V DC into 230 V~ 50 Hz.' },
        connectsTo: { fr: '→ Transfo élévateur EI', ar: '→ المحوّل الرافع EI', en: '→ EI step-up xfmr' },
        color: '#dc2626', x: 646, y: 342, w: 322, h: 164, state: p.fault === 'mosfet-short' ? 'fault' : sim.onBattery ? 'on' : 'off',
        parts: [
          { id: 'fdc', ref: 'F_DC', label: 'Fusible 40A', kind: 'fuse', x: 716, y: 424, active: sim.onBattery, fault: p.fault === 'mosfet-short' },
          { id: 'q1', ref: 'Q1', label: 'MOSFET', kind: 'mosfet', x: 822, y: 424, active: sim.onBattery, fault: p.fault === 'mosfet-short' },
          { id: 'q2', ref: 'Q2', label: 'MOSFET', kind: 'mosfet', x: 914, y: 424, active: sim.onBattery, fault: p.fault === 'mosfet-short' },
        ],
      },
    ],
    traces: [
      { id: 'u-ac1', points: [[320, 168], [338, 168]], kind: 'ac', active: sim.mainsPresent },
      { id: 'u-out', points: [[658, 168], [676, 168]], kind: 'ac', active: sim.outputAlive, fault: sim.isOverload },
      { id: 'u-bat', points: [[242, 506], [242, 520], [716, 520], [716, 506]], kind: 'hv-dc', active: sim.onBattery || sim.chargerOn, fault: p.fault === 'battery-dead', label: `${sim.batteryVoltV} V batterie`, labelPos: [478, 520] },
      { id: 'u-sw', points: [[426, 342], [426, 306], [576, 306], [576, 296]], kind: 'pwm', active: sim.onBattery, label: 'Bascule 4 ms', labelPos: [500, 306] },
      { id: 'u-inv', points: [[822, 342], [822, 296]], kind: 'ac', active: sim.onBattery, fault: p.fault === 'mosfet-short', label: '230V~ secours', labelPos: [822, 326] },
    ],
    testPoints: [
      { id: 'tp1', ref: 'TP1', x: 146, y: 120, reading: sim.mainsPresent ? `${p.mainsVoltIn} V~` : '0 V', expected: '205–245 V~', kind: p.fault === 'mains-surge' ? 'fault' : 'ac', note: { fr: 'Tension réseau d’entrée IEC', ar: 'جهد دخل الشبكة IEC', en: 'IEC mains input voltage' } },
      { id: 'tp2', ref: 'TP2', x: 242, y: 382, reading: `${sim.batteryVoltV} V DC`, expected: '12.2–13.8 V DC', kind: p.fault === 'battery-dead' || p.fault === 'charger-fail' ? 'fault' : 'hv-dc', note: { fr: 'Tension batterie AGM 12 V / 9 Ah', ar: 'جهد البطارية 12 V / 9 Ah', en: '12 V / 9 Ah AGM battery voltage' } },
      { id: 'tp3', ref: 'TP3', x: 806, y: 168, reading: `${sim.vOut} V~`, expected: '220–240 V~', kind: sim.isOverload ? 'fault' : 'ac', note: { fr: 'Sortie ondulée protégée vers PC', ar: 'خرج 230 V المحمي للحاسوب', en: 'Protected AC outlet to PC' } },
    ],
  };
}
