import { WashSimParams, WashSimState } from './realMachines';
import {
  AcSimParams,
  BmsSimParams,
  BoilerSimParams,
  DishSimParams,
  FridgeSimParams,
  IndSimParams,
  MicroSimParams,
  UpsSimParams,
  WeldSimParams,
  computeAcSim,
  computeBmsSim,
  computeBoilerSim,
  computeDishSim,
  computeFridgeSim,
  computeIndSim,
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
    boardCode: 'WASH·MAIN',
    rev: 'rev C',
    voltageClass: '230 V~ / 5 V',
    title: {
      fr: 'Schéma fonctionnel — Lave-linge',
      ar: 'مخطّط وظيفي — الغسّالة',
      en: 'Functional Flow — Washing Machine',
    },
    statusText: sim.errorCode
      ? `ERR ${sim.errorCode} · ${sim.totalPowerW} W`
      : `P${sim.phaseMeta.step} · ${Math.round(sim.actualRpm)} RPM · ${sim.totalPowerW} W`,
    errorCode: sim.errorCode,
    summary: {
      fr: 'Le 230 V~ alimente toute la carte. Le cerveau lit la porte, la sonde °C, le niveau et la vitesse, puis ferme les bons interrupteurs pour activer chaque organe.',
      ar: 'يغذّي 230 V اللوحة كلها. يقرأ المعالج الباب والحرارة والمستوى والسرعة ثم يغلق المفاتيح المناسبة لتشغيل كل جزء.',
      en: '230 V~ feeds the board. The MCU reads door, temp, level, and speed, then closes the right switches to power each part.',
    },
    source: {
      id: 'emi',
      title: { fr: 'Prise murale 230 V~', ar: 'مأخذ الكهرباء 230 V', en: 'Wall mains 230 V~' },
      value: `${sim.mainsCurrentA.toFixed(1)} A`,
      sub: { fr: `${sim.totalPowerW} W consommés`, ar: `استهلاك ${sim.totalPowerW} W`, en: `${sim.totalPowerW} W total draw` },
      protectionRef: 'F1 · RV1',
      protectionOk: p.fault !== 'triac-short',
      protectionLabel:
        p.fault === 'triac-short'
          ? { fr: 'Surcharge moteur !', ar: 'حمل زائد بالمحرّك!', en: 'Motor overload!' }
          : { fr: 'Fusible 10 A OK', ar: 'المصهر 10 A سليم', en: '10 A fuse OK' },
      kind: 'mains',
      state: p.fault === 'triac-short' ? 'fault' : 'live',
      explain: {
        fr: 'Le courant arrive de la prise murale, passe par le fusible et la protection contre la foudre, puis est distribué vers tous les interrupteurs.',
        ar: 'يصل التيار من المأخذ عبر المصهر وحماية ارتفاع الجهد ثم يُوزَّع على جميع المفاتيح.',
        en: 'Mains power enters through the fuse and surge protector, then distributes to every power switch.',
      },
    },
    converter: {
      id: 'smps',
      zoneId: 'smps',
      title: { fr: 'Alimentation interne', ar: 'مزوّد الطاقة الداخلي', en: 'Internal power supply' },
      inputLabel: '230 V~',
      outputLabel: '5 V / 12 V',
      ref: 'BR1 · C2 (325 V) · LNK304',
      state: 'live',
      explain: {
        fr: 'Abaisse le 230 V~ en basse tension sûre pour nourrir le cerveau.',
        ar: 'تخفض 230 V إلى جهد آمن لتغذية المعالج.',
        en: 'Steps 230 V~ down to safe DC to run the MCU.',
      },
    },
    sensors: [
      {
        id: 's-door',
        zoneId: 'door',
        label: { fr: 'Contact hublot', ar: 'حسّاس الباب', en: 'Door interlock' },
        value: p.fault === 'door-lock' ? 'DÉFAUT' : doorLocked ? 'VERROUILLÉ' : 'OUVERT',
        ref: 'PTC',
        state: p.fault === 'door-lock' ? 'fault' : doorLocked ? 'ok' : 'warn',
        explain: {
          fr: 'Si la porte est ouverte ou le verrou cassé, le cerveau interdit tout démarrage (eau, chauffe, essorage).',
          ar: 'إذا كان الباب مفتوحاً أو القفل تالفاً يمنع المعالج أي تشغيل.',
          en: 'When open or faulty, the MCU blocks water, heating, and spin.',
        },
      },
      {
        id: 's-ntc',
        zoneId: 'sensors',
        label: { fr: 'Température eau', ar: 'حرارة الماء', en: 'Water temp' },
        value: `${Math.round(sim.ntcMeasuredTempC)} °C`,
        ref: 'NTC',
        state: p.fault === 'ntc-drift' ? 'fault' : 'active',
        explain: {
          fr: `La sonde NTC mesure ${Math.round(sim.ntcMeasuredTempC)} °C (${sim.ntcKOhm.toFixed(1)} kΩ) pour dire au cerveau s'il faut encore chauffer.`,
          ar: `يقيس حسّاس NTC حرارة ${Math.round(sim.ntcMeasuredTempC)}°C ليخبر المعالج بضرورة التسخين.`,
          en: `NTC probe reads ${Math.round(sim.ntcMeasuredTempC)} °C (${sim.ntcKOhm.toFixed(1)} kΩ) to decide heating.`,
        },
      },
      {
        id: 's-lvl',
        zoneId: 'sensors',
        label: { fr: 'Niveau d’eau', ar: 'مستوى الماء', en: 'Water level' },
        value: `${Math.round(p.waterLevelPct)} %`,
        ref: 'PR',
        state: p.waterLevelPct > 20 ? 'active' : 'ok',
        explain: {
          fr: 'Le pressostat mesure la hauteur d’eau : il ferme l’électrovanne quand le tambour est plein et interdit de chauffer à sec.',
          ar: 'يقيس حسّاس المستوى ارتفاع الماء لإغلاق الصمّام ومنع التسخين الجاف.',
          en: 'Pressostat shuts the inlet valve once full and stops dry heating.',
        },
      },
      {
        id: 's-rpm',
        zoneId: 'sensors',
        label: { fr: 'Vitesse tambour', ar: 'سرعة الحوض', en: 'Drum speed' },
        value: p.fault === 'tacho-open' ? '0 Hz (!)' : `${Math.round(sim.actualRpm)} rpm`,
        ref: 'TA',
        state: p.fault === 'tacho-open' ? 'fault' : sim.actualRpm > 0 ? 'active' : 'off',
        explain: {
          fr: 'Le tachymètre vérifie la vitesse réelle du moteur pour éviter tout emballement dangereux.',
          ar: 'يتحقّق التاكو من سرعة المحرّك الحقيقية لمنع التسارع الخطير.',
          en: 'Tachometer reports live drum RPM to prevent runaway spin.',
        },
      },
    ],
    brain: {
      zoneId: 'mcu',
      title: { fr: 'Cerveau (MCU)', ar: 'المعالج (MCU)', en: 'Brain (MCU)' },
      ref: 'U2 · Y1 16 MHz · DS1',
      badge: sim.errorCode ? `ERR ${sim.errorCode}` : `Phase ${sim.phaseMeta.step}`,
      state: sim.errorCode ? 'fault' : 'live',
      rules: [
        {
          text: doorLocked
            ? { fr: 'Porte OK → cycle permis', ar: 'الباب مغلق ← مسموح', en: 'Door OK → run allowed' }
            : { fr: 'Porte KO → blocage', ar: 'الباب غير جاهز ← إيقاف', en: 'Door fault → stopped' },
          state: p.fault === 'door-lock' ? 'fault' : doorLocked ? 'ok' : 'warn',
        },
        {
          text: sim.heaterOn
            ? { fr: 'Eau froide → chauffer', ar: 'الماء بارد ← تسخين', en: 'Water cool → heat ON' }
            : { fr: 'Chauffage au repos', ar: 'التسخين متوقف', en: 'Heater idle' },
          state: p.fault === 'heater-open' ? 'fault' : sim.heaterOn ? 'active' : 'off',
        },
        {
          text: sim.actualRpm > 0
            ? { fr: `Tambour → ${Math.round(sim.actualRpm)} rpm`, ar: `الحوض ← ${Math.round(sim.actualRpm)} rpm`, en: `Drum → ${Math.round(sim.actualRpm)} rpm` }
            : { fr: 'Moteur à l’arrêt', ar: 'المحرّك متوقف', en: 'Motor stopped' },
          state: p.fault === 'triac-short' ? 'fault' : sim.actualRpm > 0 ? 'active' : 'off',
        },
        {
          text: sim.drainPumpOn
            ? { fr: 'Vidange active', ar: 'تصريف الماء جارٍ', en: 'Draining tub now' }
            : valveOn
            ? { fr: 'Remplissage actif', ar: 'ملء الماء جارٍ', en: 'Filling tub now' }
            : { fr: 'Surveillance capteurs', ar: 'مراقبة الحسّاسات', en: 'Watching sensors' },
          state: sim.pumpJammed ? 'fault' : sim.drainPumpOn || valveOn ? 'active' : 'ok',
        },
      ],
      explain: {
        fr: 'Le microcontrôleur reçoit les mesures des capteurs, applique les règles de sécurité, et envoie les ordres 5 V aux interrupteurs.',
        ar: 'يجمع المعالج إشارات الحسّاسات ويطبّق شروط الأمان ويرسل أوامر التشغيل إلى المفاتيح.',
        en: 'The MCU reads every sensor, enforces safety interlocks, and drives each switch coil/gate.',
      },
    },
    branches: [
      {
        id: 'b-heater',
        zoneId: 'heater',
        sensorIds: ['s-ntc', 's-lvl', 's-door'],
        powerRail: 'ac',
        switchKind: 'relay',
        switchLabel: { fr: 'Relais chauffage', ar: 'مرحّل السخّان', en: 'Heater relay' },
        switchRef: 'K1',
        organKind: 'heater',
        organLabel: { fr: 'Résistance cuve', ar: 'سخّان الماء', en: 'Tub heater' },
        organValue: p.fault === 'heater-open' ? 'COUPÉE' : sim.heaterOn ? '2000 W' : `${Math.round(p.waterTempC)} °C`,
        state: p.fault === 'heater-open' ? 'fault' : sim.heaterOn ? 'on' : 'off',
        wireLabel: sim.heaterOn ? '230 V~' : undefined,
        causalText:
          p.fault === 'heater-open'
            ? { fr: 'Le cerveau demande de chauffer, mais la résistance est coupée : le courant ne peut plus circuler.', ar: 'المعالج يطلب التسخين لكن السخّان مقطوع.', en: 'MCU calls for heat, but the heater coil is open.' }
            : sim.heaterOn
            ? { fr: 'Niveau d’eau suffisant et eau encore froide → le cerveau ferme K1 → le 230 V~ chauffe la résistance à 2000 W.', ar: 'الماء موجود وبارد ← يُغلق K1 ← 230 V يسخّن المقاومة.', en: 'Water level OK and cool → K1 closes → 230 V~ drives 2000 W heater.' }
            : { fr: 'Pas de demande de chauffe : le relais K1 reste physiquement ouvert et bloque le 230 V~.', ar: 'لا طلب للتسخين: المرحّل K1 مفتوح ويقطع 230 V.', en: 'No heat needed: relay K1 stays open and blocks 230 V~.' },
        ifText:
          p.fault === 'heater-open'
            ? { fr: 'le cerveau demande de chauffer mais la résistance est coupée', ar: 'طلب المعالج التسخين لكن السخّان مقطوع', en: 'the MCU asks for heat but the heater is open' }
            : sim.heaterOn
            ? { fr: `la porte est verrouillée, le niveau d’eau = ${Math.round(p.waterLevelPct)} % et l’eau = ${Math.round(sim.ntcMeasuredTempC)} °C`, ar: `الباب مقفل ومستوى الماء ${Math.round(p.waterLevelPct)}% والحرارة ${Math.round(sim.ntcMeasuredTempC)}°C`, en: `door is locked, water level = ${Math.round(p.waterLevelPct)}%, and water = ${Math.round(sim.ntcMeasuredTempC)} °C` }
            : { fr: `la température voulue est atteinte (${Math.round(sim.ntcMeasuredTempC)} °C) ou pas de chauffe demandée`, ar: `تم بلوغ الحرارة (${Math.round(sim.ntcMeasuredTempC)}°C) أو لا طلب للتسخين`, en: `target temp is reached (${Math.round(sim.ntcMeasuredTempC)} °C) or no heat requested` },
        thenText:
          p.fault === 'heater-open'
            ? { fr: 'aucun courant ne passe malgré K1 fermé (chauffe impossible).', ar: 'لا يمر تيار رغم إغلاق K1 (لا تسخين).', en: 'no current flows even though K1 closes.' }
            : sim.heaterOn
            ? { fr: 'le relais K1 se ferme et la résistance chauffe à 2000 W.', ar: 'يُغلق المرحّل K1 ويعمل السخّان بقدرة 2000 W.', en: 'relay K1 closes and powers the 2000 W heater.' }
            : { fr: 'le relais K1 reste ouvert et le 230 V~ ne passe pas.', ar: 'يبقى المرحّل K1 مفتوحاً ويُقطع 230 V.', en: 'relay K1 stays open, blocking 230 V~.' },
        techCheck: { fr: 'Débranchée : mesurer ~26 Ω sur la résistance et contrôler les soudures de K1.', ar: 'مفصولة: مقاومة السخّان ~26 Ω.', en: 'Unplugged: measure ~26 Ω across heater lugs.' },
        tpRef: 'TP_H',
        tpReading: sim.heaterOn ? '230 V~' : '0 V',
        tpExpected: '26 Ω hors tension',
      },
      {
        id: 'b-motor',
        zoneId: 'motor',
        sensorIds: ['s-rpm', 's-door'],
        powerRail: 'ac',
        switchKind: 'triac',
        switchLabel: { fr: 'Variateur triac', ar: 'منظّم ترياك', en: 'Triac dimmer' },
        switchRef: 'OP1 · Q1 BTA16',
        dutyPct: Math.min(100, Math.round((sim.actualRpm / 1200) * 100)),
        organKind: 'motor',
        organLabel: { fr: 'Moteur tambour', ar: 'محرّك الحوض', en: 'Drum motor' },
        organValue: p.fault === 'triac-short' ? 'EMBALLEMENT' : `${Math.round(sim.actualRpm)} rpm`,
        state: p.fault === 'triac-short' ? 'fault' : sim.actualRpm > 0 ? 'on' : 'off',
        wireLabel: sim.actualRpm > 0 ? `${Math.round(sim.triacAngleDeg)}°` : undefined,
        causalText:
          p.fault === 'triac-short'
            ? { fr: 'Le triac Q1 est bloqué en court-circuit : le 230 V~ passe en continu et le tambour s’emballe !', ar: 'ترياك Q1 تالف بقصر: يمرّ التيار دون تحكّم وينطلق المحرّك!', en: 'Q1 triac shorted: full mains feeds the motor uncontrollably!' }
            : sim.actualRpm > 0
            ? { fr: `Le cerveau ajuste la puissance via le triac (angle ${Math.round(sim.triacAngleDeg)}°) et contrôle la vitesse avec le tachymètre.`, ar: `يضبط المعالج زاوية قدح الترياك (${Math.round(sim.triacAngleDeg)}°) ويراقب السرعة.`, en: `MCU varies triac angle (${Math.round(sim.triacAngleDeg)}°) and regulates RPM via tacho.` }
            : { fr: 'Aucun ordre sur la gâchette du triac : le moteur reste immobile.', ar: 'لا نبضة قدح للترياك: المحرّك متوقف.', en: 'No gate firing pulse: drum motor stays stopped.' },
        ifText:
          p.fault === 'triac-short'
            ? { fr: 'le triac Q1 est en court-circuit', ar: 'الترياك Q1 في حالة قصر', en: 'triac Q1 is shorted' }
            : sim.actualRpm > 0
            ? { fr: `la porte est verrouillée et la cible moteur demande ${Math.round(sim.actualRpm)} rpm`, ar: `الباب مقفل والسرعة المطلوبة ${Math.round(sim.actualRpm)} د/د`, en: `door is locked and target speed is ${Math.round(sim.actualRpm)} rpm` }
            : { fr: 'le cycle est en pause ou la porte est ouverte', ar: 'الدورة متوقفة أو الباب مفتوح', en: 'cycle is paused or door is open' },
        thenText:
          p.fault === 'triac-short'
            ? { fr: 'le tambour reçoit 230 V~ en direct et s’emballe !', ar: 'يصل 230 V مباشرةً فيتسارع الحوض!', en: 'full mains surges into the motor uncontrolled!' }
            : sim.actualRpm > 0
            ? { fr: `le variateur Q1 dose le courant (angle ${Math.round(sim.triacAngleDeg)}°) pour stabiliser la vitesse.`, ar: `ينظّم Q1 التيار (${Math.round(sim.triacAngleDeg)}°) لتثبيت السرعة.`, en: `Q1 varies firing angle (${Math.round(sim.triacAngleDeg)}°) to hold speed.` }
            : { fr: 'le moteur reste à l’arrêt (0 rpm).', ar: 'يبقى المحرّك متوقفاً.', en: 'the drum motor remains stopped.' },
        techCheck: { fr: 'Tester Q1 entre MT1 et MT2 (ne doit pas être en court-circuit). Tachy : 60–180 Ω.', ar: 'افحص Q1 بين MT1 وMT2. التاكو 60–180 Ω.', en: 'Check Q1 MT1–MT2 for shorts; tacho coil 60–180 Ω.' },
        tpRef: 'TP_M',
        tpReading: `α = ${Math.round(sim.triacAngleDeg)}°`,
        tpExpected: '40°–145°',
      },
      {
        id: 'b-pump',
        zoneId: 'pump',
        sensorIds: ['s-lvl'],
        powerRail: 'ac',
        switchKind: 'triac',
        switchLabel: { fr: 'Interrupteur pompe', ar: 'مفتاح المضخّة', en: 'Pump triac' },
        switchRef: 'Q2 Z0107',
        organKind: 'pump',
        organLabel: { fr: 'Pompe vidange', ar: 'مضخّة التصريف', en: 'Drain pump' },
        organValue: sim.pumpJammed ? 'BLOQUÉE !' : sim.drainPumpOn ? '30 W' : 'ARRÊT',
        state: sim.pumpJammed ? 'fault' : sim.drainPumpOn ? 'on' : 'off',
        wireLabel: sim.drainPumpOn ? '230 V~' : undefined,
        causalText: sim.pumpJammed
          ? { fr: 'La pompe est alimentée mais son hélice est bloquée : surconsommation et défaut vidange.', ar: 'المضخّة مغذّاة لكن مروحتها عالقة.', en: 'Pump is powered but impeller is jammed.' }
          : sim.drainPumpOn
          ? { fr: 'Le cerveau active Q2 pour évacuer l’eau sale de la cuve avant le rinçage ou l’essorage.', ar: 'يشغّل المعالج Q2 لتصريف الماء قبل الشطف أو العصر.', en: 'MCU fires Q2 to pump greywater out of the tub.' }
          : { fr: 'Pas de vidange demandée : Q2 reste bloqué.', ar: 'لا حاجة للتصريف الآن.', en: 'No drain step active: Q2 remains off.' },
        ifText: sim.pumpJammed
          ? { fr: 'Q2 alimente la pompe mais la roue reste bloquée', ar: 'المضخّة مغذّاة لكنها عالقة', en: 'Q2 powers the pump but rotor is stuck' }
          : sim.drainPumpOn
          ? { fr: `le cycle est en vidange et le niveau d’eau = ${Math.round(p.waterLevelPct)} %`, ar: `الدورة في التصريف ومستوى الماء ${Math.round(p.waterLevelPct)}%`, en: `drain step is active and water level = ${Math.round(p.waterLevelPct)}%` }
          : { fr: 'aucune vidange n’est demandée', ar: 'لا طلب للتصريف حالياً', en: 'no drain phase is active' },
        thenText: sim.pumpJammed
          ? { fr: 'la pompe surchauffe et la carte déclenche un défaut vidange.', ar: 'ترتفع حرارة المضخّة ويظهر عطل التصريف.', en: 'pump overheats and MCU raises a drain fault.' }
          : sim.drainPumpOn
          ? { fr: 'l’eau usée est évacuée hors de la cuve.', ar: 'يُفرَّغ الماء المستعمل من الحوض.', en: 'wastewater is pumped out of the tub.' }
          : { fr: 'la pompe reste coupée.', ar: 'تبقى المضخّة مطفأة.', en: 'the drain pump stays off.' },
        techCheck: { fr: 'Bobine pompe : 150–250 Ω. Nettoyer le filtre avant de remplacer.', ar: 'ملف المضخّة 150–250 Ω.', en: 'Pump coil 150–250 Ω; clear debris filter.' },
      },
      {
        id: 'b-valve',
        zoneId: 'valve',
        sensorIds: ['s-lvl', 's-door'],
        powerRail: 'ac',
        switchKind: 'triac',
        switchLabel: { fr: 'Interrupteur eau', ar: 'مفتاح الصمّام', en: 'Valve triac' },
        switchRef: 'Q4 · EV1',
        organKind: 'valve',
        organLabel: { fr: 'Électrovanne eau', ar: 'صمّام الماء', en: 'Water inlet' },
        organValue: valveOn ? 'OUVERTE (8 W)' : 'FERMÉE',
        state: valveOn ? 'on' : 'off',
        wireLabel: valveOn ? '230 V~' : undefined,
        causalText: valveOn
          ? { fr: 'Niveau d’eau insuffisant et porte verrouillée → Q4 ouvre l’électrovanne d’eau froide.', ar: 'المستوى منخفض والباب مقفل ← يفتح Q4 الصمّام.', en: 'Level low & door locked → Q4 opens cold inlet valve.' }
          : { fr: 'Niveau atteint ou cycle hors remplissage → Q4 coupe l’arrivée d’eau.', ar: 'تم بلوغ المستوى ← يغلق Q4 الماء.', en: 'Target level reached → Q4 closes inlet valve.' },
        ifText: valveOn
          ? { fr: `la porte est verrouillée et le niveau d’eau = ${Math.round(p.waterLevelPct)} % (< 92 %)`, ar: `الباب مقفل ومستوى الماء ${Math.round(p.waterLevelPct)}% (< 92%)`, en: `door is locked and water level = ${Math.round(p.waterLevelPct)}% (< 92%)` }
          : { fr: `le niveau d’eau est plein (${Math.round(p.waterLevelPct)} %) ou hors remplissage`, ar: `الماء مكتمل (${Math.round(p.waterLevelPct)}%) أو خارج مرحلة الملء`, en: `tank is full (${Math.round(p.waterLevelPct)}%) or not filling` },
        thenText: valveOn
          ? { fr: 'l’électrovanne s’ouvre pour laisser entrer l’eau froide.', ar: 'يفتح صمّام الماء لإدخال الماء البارد.', en: 'the inlet valve opens to fill cold water.' }
          : { fr: 'l’électrovanne reste fermée pour éviter tout débordement.', ar: 'يبقى الصمّام مغلقاً لمنع الفيضان.', en: 'the inlet valve stays closed to prevent overflow.' },
        techCheck: { fr: 'Bobine EV1 typique : 3,5–4,2 kΩ.', ar: 'ملف EV1: 3.5–4.2 kΩ.', en: 'EV1 solenoid coil: 3.5–4.2 kΩ.' },
      },
      {
        id: 'b-door',
        zoneId: 'door',
        sensorIds: ['s-door'],
        powerRail: 'ac',
        switchKind: 'lock',
        switchLabel: { fr: 'Sécurité porte', ar: 'مفتاح القفل', en: 'Door latch' },
        switchRef: 'Q3 · PTC',
        organKind: 'door',
        organLabel: { fr: 'Verrou hublot', ar: 'قفل الباب', en: 'Door lock' },
        organValue: p.fault === 'door-lock' ? 'DÉFAUT' : doorLocked ? 'VERROUILLÉ' : 'OUVERT',
        state: p.fault === 'door-lock' ? 'fault' : doorLocked ? 'on' : 'off',
        causalText:
          p.fault === 'door-lock'
            ? { fr: 'Le verrou PTC ne renvoie plus le contact fermé : la machine reste bloquée par sécurité.', ar: 'القفل لا يعيد إشارة الإغلاق: الجهاز يتوقف أماناً.', en: 'Door latch feedback missing: safety stops the cycle.' }
            : doorLocked
            ? { fr: 'La porte est fermée et verrouillée : le signal de sécurité autorise le moteur et le chauffage.', ar: 'الباب مغلق ومقفل: إشارة الأمان تسمح بالتشغيل.', en: 'Door locked: interlock enables motor and heater.' }
            : { fr: 'Hublot ouvert : impossible de lancer un cycle.', ar: 'الباب مفتوح: لا يمكن بدء الغسيل.', en: 'Door open: cycle cannot start.' },
        ifText:
          p.fault === 'door-lock'
            ? { fr: 'le contact de verrouillage PTC ne répond plus', ar: 'حسّاس قفل الباب لا يستجيب', en: 'the PTC door latch feedback fails' }
            : doorLocked
            ? { fr: 'le hublot est bien fermé', ar: 'الباب مغلق بإحكام', en: 'the door is properly shut' }
            : { fr: 'le hublot est ouvert', ar: 'الباب مفتوح', en: 'the door is open' },
        thenText:
          p.fault === 'door-lock'
            ? { fr: 'le cerveau bloque tout démarrage par sécurité.', ar: 'يمنع المعالج التشغيل للأمان.', en: 'MCU locks out every cycle for safety.' }
            : doorLocked
            ? { fr: 'le verrou s’enclenche et autorise l’eau, le moteur et la chauffe.', ar: 'يقفل الباب ويسمح بالماء والمحرّك والتسخين.', en: 'the lock latches and enables water, spin, and heat.' }
            : { fr: 'le cycle reste bloqué jusqu’à fermeture de la porte.', ar: 'تتوقف الدورة حتى إغلاق الباب.', en: 'cycle stays paused until the door closes.' },
      },
    ],
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// M-02 : Lave-vaisselle (DISH·MAIN)
// ─────────────────────────────────────────────────────────────────────────────
export function buildDishPcb2DSpec(p: DishSimParams, sim: ReturnType<typeof computeDishSim>): Pcb2DSpec {
  const doorOk = p.doorClosed && p.fault !== 'door-switch';
  return {
    boardCode: 'DISH·MAIN',
    rev: 'rev B',
    voltageClass: '230 V~ / 5 V',
    title: { fr: 'Schéma fonctionnel — Lave-vaisselle', ar: 'مخطّط وظيفي — الجلّاية', en: 'Functional Flow — Dishwasher' },
    statusText: sim.errorCode ? `ERR ${sim.errorCode}` : `P${sim.meta.step} · ${Math.round(p.waterTempC)}°C · ${sim.totalPowerW} W`,
    errorCode: sim.errorCode,
    summary: {
      fr: 'La carte surveille la porte, la salissure et le bac anti-fuite. En cas de fuite, elle coupe immédiatement l’Aquastop et lance la vidange d’urgence.',
      ar: 'تراقب اللوحة الباب والعكارة والتسرّب. عند أي تسرّب تقطع صمّام Aquastop وتشغّل التصريف فوراً.',
      en: 'Watches door, soil, and base leak. On leak, Aquastop cuts off immediately and drain pump runs.',
    },
    source: {
      id: 'emi',
      title: { fr: 'Prise murale 230 V~', ar: 'مأخذ الكهرباء 230 V', en: 'Wall mains 230 V~' },
      value: `${sim.mainsCurrentA.toFixed(1)} A`,
      sub: { fr: `${sim.totalPowerW} W actifs`, ar: `القدرة ${sim.totalPowerW} W`, en: `${sim.totalPowerW} W draw` },
      protectionRef: 'F1 · RV1',
      protectionOk: true,
      protectionLabel: { fr: 'Fusible 10 A OK', ar: 'المصهر سليم', en: '10 A fuse OK' },
      kind: 'mains',
      state: 'live',
      explain: { fr: 'Alimente le tunnel chauffant, les pompes et le bloc 5 V interne.', ar: 'تغذّي السخّان والمضخّات ووحدة 5 V.', en: 'Feeds inline heater, pumps, and 5 V supply.' },
    },
    converter: {
      id: 'smps',
      zoneId: 'smps',
      title: { fr: 'Alimentation interne', ar: 'مزوّد 5 V / 12 V', en: 'Internal supply' },
      inputLabel: '230 V~',
      outputLabel: '5 V / 12 V',
      ref: 'BR1 · LNK304',
      state: 'live',
      explain: { fr: 'Alimente le cerveau et les bobines relais en basse tension.', ar: 'تغذّي المعالج وملفات المرحّلات.', en: 'Powers MCU and relay coils safely.' },
    },
    sensors: [
      {
        id: 's-door',
        zoneId: 'door',
        label: { fr: 'Porte fermée ?', ar: 'هل الباب مغلق؟', en: 'Door closed?' },
        value: p.fault === 'door-switch' ? 'DÉFAUT' : doorOk ? 'OUI' : 'OUVERTE',
        ref: 'SW1',
        state: p.fault === 'door-switch' ? 'fault' : doorOk ? 'ok' : 'warn',
        explain: { fr: 'Ouvrir la porte coupe instantanément les jets d’eau et la chauffe.', ar: 'فتح الباب يوقف الرشّ والتسخين فوراً.', en: 'Opening door stops spray arms and heater immediately.' },
      },
      {
        id: 's-turb',
        zoneId: 'sensors',
        label: { fr: 'Salissure eau', ar: 'عكارة الماء', en: 'Water soil' },
        value: `${sim.turbidityV.toFixed(1)} V`,
        ref: 'TB',
        state: p.fault === 'turbidity' ? 'fault' : 'active',
        explain: { fr: 'Un capteur optique adapte la durée et la température selon la saleté.', ar: 'حسّاس ضوئي يكيّف زمن الغسيل مع درجة الاتساخ.', en: 'Optical probe adapts wash length to dirtiness.' },
      },
      {
        id: 's-leak',
        zoneId: 'sensors',
        label: { fr: 'Bac anti-fuite', ar: 'حسّاس التسرّب', en: 'Leak float' },
        value: sim.leak ? 'FUITE !' : 'SEC OK',
        ref: 'FL',
        state: sim.leak ? 'fault' : 'ok',
        explain: { fr: 'Dès la présence d’eau dans le socle, la carte coupe l’arrivée et vidange.', ar: 'عند وجود ماء في القاعدة يُقطع الدخل وتعمل المضخّة.', en: 'Any water in base tray trips Aquastop and forces drain.' },
      },
    ],
    brain: {
      zoneId: 'mcu',
      title: { fr: 'Cerveau (MCU)', ar: 'المعالج (MCU)', en: 'Brain (MCU)' },
      ref: 'U2 · DS1 · BZ1',
      badge: sim.errorCode ? `ERR ${sim.errorCode}` : `Phase ${sim.meta.step}`,
      state: sim.errorCode ? 'fault' : 'live',
      rules: [
        { text: sim.leak ? { fr: 'FUITE → Aquastop OFF', ar: 'تسرّب ← إغلاق الماء', en: 'LEAK → cut water' } : { fr: 'Aucune fuite', ar: 'لا يوجد تسرّب', en: 'Dry base OK' }, state: sim.leak ? 'fault' : 'ok' },
        { text: sim.heaterOn ? { fr: 'Chauffe tunnel ON', ar: 'تسخين جارٍ', en: 'Heating water' } : { fr: 'Chauffe OFF', ar: 'تسخين متوقف', en: 'Heater off' }, state: p.fault === 'heater-open' ? 'fault' : sim.heaterOn ? 'active' : 'off' },
        { text: sim.circOn ? { fr: 'Bras gicleurs actifs', ar: 'أذرع الرشّ تدور', en: 'Spray arms ON' } : { fr: 'Cyclage arrêté', ar: 'الرشّ متوقف', en: 'Spray off' }, state: sim.circOn ? 'active' : 'off' },
      ],
      explain: { fr: 'Pilote les 5 étapes (prélavage, lavage, chauffe, rinçage, séchage).', ar: 'يدير المراحل الخمس من الشطف إلى التجفيف.', en: 'Runs all 5 wash and dry phases automatically.' },
    },
    branches: [
      {
        id: 'd-heat',
        zoneId: 'heater',
        sensorIds: ['s-door'],
        powerRail: 'ac',
        switchKind: 'relay',
        switchLabel: { fr: 'Relais tunnel', ar: 'مرحّل السخّان', en: 'Heater relay' },
        switchRef: 'K1',
        organKind: 'heater',
        organLabel: { fr: 'Tunnel chauffant', ar: 'سخّان التدفق', en: 'Flow heater' },
        organValue: p.fault === 'heater-open' ? 'COUPÉ' : sim.heaterOn ? '1950 W' : `${Math.round(p.waterTempC)} °C`,
        state: p.fault === 'heater-open' ? 'fault' : sim.heaterOn ? 'on' : 'off',
        wireLabel: sim.heaterOn ? '230 V~' : undefined,
        causalText: sim.heaterOn
          ? { fr: 'Porte fermée et eau circulant → K1 se ferme et chauffe l’eau en ligne à 1950 W.', ar: 'الباب مغلق والماء يدور ← يُغلق K1 للتسخين.', en: 'Door closed and water moving → K1 closes for 1950 W heat.' }
          : { fr: 'Relais K1 ouvert : le tunnel chauffant n’est pas alimenté.', ar: 'المرحّل K1 مفتوح.', en: 'K1 relay open: flow heater unpowered.' },
        ifText: sim.heaterOn
          ? { fr: `la porte est fermée et la pompe fait circuler l’eau (${Math.round(p.waterTempC)} °C)`, ar: `الباب مغلق والماء يدور (${Math.round(p.waterTempC)}°C)`, en: `door is closed and wash water flows (${Math.round(p.waterTempC)} °C)` }
          : { fr: 'la porte est ouverte ou la phase ne chauffe pas', ar: 'الباب مفتوح أو المرحلة بلا تسخين', en: 'door is open or phase does not heat' },
        thenText: sim.heaterOn
          ? { fr: 'le relais K1 se ferme et chauffe l’eau à 1950 W.', ar: 'يُغلق المرحّل K1 لتسخين الماء بقدرة 1950 W.', en: 'relay K1 closes for 1950 W heating.' }
          : { fr: 'le tunnel chauffant reste coupé.', ar: 'يبقى السخّان مقطوعاً.', en: 'the flow heater stays unpowered.' },
        tpRef: 'TP_H',
        tpReading: sim.heaterOn ? '230 V~' : '0 V',
        tpExpected: '~27 Ω',
      },
      {
        id: 'd-circ',
        zoneId: 'circ',
        sensorIds: ['s-door', 's-turb'],
        powerRail: 'ac',
        switchKind: 'triac',
        switchLabel: { fr: 'Triac cyclage', ar: 'ترياك التدوير', en: 'Wash pump triac' },
        switchRef: 'OP1 · Q1',
        organKind: 'pump',
        organLabel: { fr: 'Pompe & bras', ar: 'مضخّة الرشّ', en: 'Spray pump' },
        organValue: sim.circOn ? `${sim.armRpm} rpm` : 'ARRÊT',
        state: sim.circOn ? 'on' : 'off',
        wireLabel: sim.circOn ? '95 W' : undefined,
        causalText: sim.circOn
          ? { fr: 'Q1 envoie le 230 V~ à la pompe de cyclage qui fait tourner les bras sous pression.', ar: 'يغذّي Q1 مضخّة التدوير لدفع الماء في الأذرع.', en: 'Q1 powers the wash pump to spin the spray arms.' }
          : { fr: 'Pompe de cyclage à l’arrêt (triac Q1 ouvert).', ar: 'مضخّة الرشّ متوقفة.', en: 'Wash pump off.' },
        ifText: sim.circOn
          ? { fr: `la porte est fermée et le capteur optique lit ${sim.turbidityV.toFixed(1)} V`, ar: `الباب مغلق وحسّاس العكارة يقرأ ${sim.turbidityV.toFixed(1)} V`, en: `door is closed and turbidity reads ${sim.turbidityV.toFixed(1)} V` }
          : { fr: 'la porte est ouverte ou le cycle est hors lavage', ar: 'الباب مفتوح أو خارج الغسيل', en: 'door is open or not washing' },
        thenText: sim.circOn
          ? { fr: `la pompe pousse l’eau sous pression (${sim.armRpm} rpm).`, ar: `تدفع المضخّة الماء في الأذرع (${sim.armRpm} د/د).`, en: `wash pump spins spray arms (${sim.armRpm} rpm).` }
          : { fr: 'les bras gicleurs s’arrêtent aussitôt.', ar: 'تتوقف أذرع الرشّ فوراً.', en: 'spray arms stop immediately.' },
      },
      {
        id: 'd-drain',
        zoneId: 'drain',
        sensorIds: ['s-leak'],
        powerRail: 'ac',
        switchKind: 'triac',
        switchLabel: { fr: 'Triac vidange', ar: 'ترياك التصريف', en: 'Drain triac' },
        switchRef: 'Q2',
        organKind: 'pump',
        organLabel: { fr: 'Pompe vidange', ar: 'مضخّة التصريف', en: 'Drain pump' },
        organValue: sim.pumpJammed ? 'BLOQUÉE' : sim.drainOn ? '30 W' : 'ARRÊT',
        state: sim.pumpJammed ? 'fault' : sim.drainOn ? 'on' : 'off',
        causalText: sim.leak
          ? { fr: 'Alerte fuite ! Le cerveau force immédiatement la pompe de vidange pour éviter l’inondation.', ar: 'إنذار تسرّب! تعمل المضخّة فوراً لتفريغ الماء.', en: 'Leak alarm forces continuous draining for safety.' }
          : { fr: 'Évacue l’eau sale entre les phases de lavage.', ar: 'تصرّف الماء المتسخ بين المراحل.', en: 'Removes dirty water between wash stages.' },
        ifText: sim.leak
          ? { fr: 'le flotteur anti-fuite détecte de l’eau dans le socle', ar: 'حسّاس التسرّب يرصد ماءً بالقاعدة', en: 'the base float detects leaked water' }
          : sim.drainOn
          ? { fr: 'la cuve doit être vidée avant rinçage ou fin de cycle', ar: 'يجب تفريغ الماء بين المراحل', en: 'dirty water needs draining' }
          : { fr: 'aucune fuite et pas de vidange active', ar: 'لا تسرّب ولا تصريف مطلوب', en: 'base is dry and no drain active' },
        thenText: sim.leak
          ? { fr: 'la pompe de vidange démarre de force en continu.', ar: 'تعمل مضخّة التصريف فوراً وبشكل متواصل.', en: 'drain pump runs continuously for safety.' }
          : sim.drainOn
          ? { fr: 'l’eau sale est expulsée vers l’évacuation.', ar: 'يُطرد الماء المتسخ للخارج.', en: 'greywater is pumped out.' }
          : { fr: 'la pompe de vidange reste au repos.', ar: 'تبقى المضخّة ساكنة.', en: 'drain pump stays idle.' },
      },
      {
        id: 'd-aq',
        zoneId: 'aquastop',
        sensorIds: ['s-leak'],
        powerRail: 'ac',
        switchKind: 'lock',
        switchLabel: { fr: 'Sécurité Aquastop', ar: 'صمّام Aquastop', en: 'Aquastop switch' },
        switchRef: 'Q3',
        organKind: 'valve',
        organLabel: { fr: 'Arrivée d’eau', ar: 'دخول الماء', en: 'Inlet valve' },
        organValue: sim.leak ? 'COUPÉE (FUITE)' : sim.inletOn ? 'OUVERTE' : 'FERMÉE',
        state: sim.leak ? 'fault' : sim.inletOn ? 'on' : 'off',
        causalText: sim.leak
          ? { fr: 'Fuite détectée dans le bac inférieur : Q3 coupe aussitôt l’électrovanne Aquastop.', ar: 'تسرّب في القاعدة: يُغلق صمّام Aquastop فوراً.', en: 'Base leak trips Aquastop shutoff valve immediately.' }
          : { fr: 'S’ouvre uniquement lors du remplissage propre.', ar: 'يفتح فقط عند الملء الطبيعي.', en: 'Opens only during fill phase.' },
        ifText: sim.leak
          ? { fr: 'le capteur anti-fuite signale de l’eau en bas', ar: 'حسّاس التسرّب يطلق إنذاراً', en: 'the leak sensor trips' }
          : sim.inletOn
          ? { fr: 'le bac est sec et le programme demande de l’eau', ar: 'القاعدة جافة والبرنامج يطلب ماءً', en: 'base is dry and cycle asks for water' }
          : { fr: 'le niveau d’eau est suffisant', ar: 'مستوى الماء كافٍ', en: 'water level is already sufficient' },
        thenText: sim.leak
          ? { fr: 'la vanne Aquastop se ferme net pour éviter l’inondation.', ar: 'يُغلق صمّام Aquastop فوراً لمنع الغرق.', en: 'Aquastop shuts off water instantly.' }
          : sim.inletOn
          ? { fr: 'la vanne Aquastop s’ouvre et remplit la cuve.', ar: 'يفتح الصمّام لملء الحوض.', en: 'Aquastop opens to fill the tub.' }
          : { fr: 'l’arrivée d’eau reste fermée.', ar: 'يبقى دخول الماء مغلقاً.', en: 'water inlet stays closed.' },
      },
    ],
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// M-03 : Réfrigérateur Inverter (FRIDGE·IPM)
// ─────────────────────────────────────────────────────────────────────────────
export function buildFridgePcb2DSpec(p: FridgeSimParams, sim: ReturnType<typeof computeFridgeSim>): Pcb2DSpec {
  return {
    boardCode: 'FRIDGE·IPM',
    rev: 'rev D',
    voltageClass: '325 V DC / 3~',
    title: { fr: 'Schéma fonctionnel — Réfrigérateur Inverter', ar: 'مخطّط وظيفي — الثلاجة الإنفرتر', en: 'Functional Flow — Inverter Fridge' },
    statusText: sim.errorCode ? `ERR ${sim.errorCode}` : `${sim.freqHz} Hz · ${sim.totalPowerW} W`,
    errorCode: sim.errorCode,
    summary: {
      fr: 'Le 230 V~ est transformé en 325 V continu, puis découpé en 3 phases variables (Hz) pour ajuster exactement la vitesse du compresseur au besoin de froid.',
      ar: 'يُحوَّل 230 V إلى 325 V مستمر ثم إلى 3 أطوار متغيّرة التردّد لضبط سرعة الضاغط بهدوء.',
      en: '230 V~ becomes 325 V DC, then variable 3-phase power smoothly adjusts compressor cooling speed.',
    },
    source: {
      id: 'emi',
      title: { fr: 'Prise murale 230 V~', ar: 'مأخذ الكهرباء 230 V', en: 'Wall mains 230 V~' },
      value: '230 V~',
      sub: { fr: `${sim.totalPowerW} W mesurés`, ar: `${sim.totalPowerW} W`, en: `${sim.totalPowerW} W draw` },
      protectionRef: 'F1 · RV1',
      protectionOk: true,
      protectionLabel: { fr: 'Protection entrée OK', ar: 'الحماية سليمة', en: 'Input protection OK' },
      kind: 'mains',
      state: 'live',
      explain: { fr: 'Fournit l’énergie redressée ensuite vers le bus continu 325 V.', ar: 'تغذّي دائرة التقويم وناقل 325 V DC.', en: 'Feeds rectifier bridge and 325 V DC link.' },
    },
    converter: {
      id: 'bus',
      zoneId: 'bus',
      title: { fr: 'Bus continu HT', ar: 'ناقل الجهد العالي', en: 'HV DC link' },
      inputLabel: '230 V~',
      outputLabel: '325 V DC',
      ref: 'BR1 · C1+C2 470 µF',
      state: 'live',
      danger: true,
      explain: { fr: 'Réserve d’énergie lissée qui alimente le module IPM.', ar: 'خزّان طاقة مستمرة يغذّي وحدة IPM.', en: 'Smooths HV DC feeding the IPM inverter.' },
    },
    sensors: [
      {
        id: 's-fridge',
        zoneId: 'sensors',
        label: { fr: 'Sonde Frigo', ar: 'حرارة الثلاجة', en: 'Fridge probe' },
        value: p.fault === 'ntc-fridge' ? 'DÉFAUT' : `+${p.fridgeTempC.toFixed(1)} °C`,
        ref: 'NF',
        state: p.fault === 'ntc-fridge' ? 'fault' : 'active',
        explain: { fr: 'Si la température monte, le cerveau accélère le compresseur (Hz).', ar: 'إذا ارتفعت الحرارة يرفع المعالج سرعة الضاغط.', en: 'Warmer temp tells MCU to raise compressor Hz.' },
      },
      {
        id: 's-freez',
        zoneId: 'sensors',
        label: { fr: 'Sonde Congél.', ar: 'حرارة المجمّد', en: 'Freezer probe' },
        value: `${p.freezerTempC.toFixed(1)} °C`,
        ref: 'NC',
        state: 'active',
        explain: { fr: 'Vérifie que l’évaporateur reste bien négatif et pilote le ventilateur.', ar: 'تضمن برودة المجمّد وتشغّل المروحة.', en: 'Tracks evaporator chill and fan demand.' },
      },
      {
        id: 's-door',
        zoneId: 'door',
        label: { fr: 'Porte frigo', ar: 'باب الثلاجة', en: 'Fridge door' },
        value: p.doorClosed ? 'FERMÉE' : 'OUVERTE',
        ref: 'SW',
        state: p.doorClosed ? 'ok' : 'warn',
        explain: { fr: 'À l’ouverture, la lumière LED s’allume et le ventilateur se met en pause.', ar: 'عند الفتح يضيء المصباح وتتوقف المروحة.', en: 'Opening lights LED and pauses blower fan.' },
      },
    ],
    brain: {
      zoneId: 'mcu',
      title: { fr: 'Cerveau (MCU)', ar: 'المعالج (MCU)', en: 'Brain (MCU)' },
      ref: 'U2 · DS1 · BZ1',
      badge: sim.errorCode ? `ERR ${sim.errorCode}` : `${sim.freqHz} Hz`,
      state: sim.errorCode ? 'fault' : 'live',
      rules: [
        { text: sim.freqHz > 0 ? { fr: `Froid → ${sim.freqHz} Hz`, ar: `تبريد ← ${sim.freqHz} Hz`, en: `Cooling → ${sim.freqHz} Hz` } : { fr: 'Consigne atteinte', ar: 'تم بلوغ الدرجة', en: 'Setpoint reached' }, state: p.fault === 'ipm-fault' ? 'fault' : sim.freqHz > 0 ? 'active' : 'ok' },
        { text: sim.defrostHeaterOn ? { fr: 'Dégivrage actif', ar: 'إذابة الصقيع', en: 'Defrosting coil' } : { fr: 'Évaporateur clair', ar: 'لا حاجة للإذابة', en: 'Defrost idle' }, state: sim.defrostHeaterOn ? 'active' : 'off' },
        { text: sim.fanOn ? { fr: 'Air froid brassé', ar: 'توزيع الهواء يعمل', en: 'Blower ON' } : { fr: 'Ventil. en pause', ar: 'المروحة متوقفة', en: 'Blower paused' }, state: p.fault === 'fan-jam' ? 'fault' : sim.fanOn ? 'active' : 'off' },
      ],
      explain: { fr: 'Module la fréquence du compresseur pour refroidir avec le moins d’électricité possible.', ar: 'يضبط تردّد الضاغط لتبريد فعّال واقتصادي.', en: 'Modulates compressor frequency for quiet, efficient cooling.' },
    },
    branches: [
      {
        id: 'f-ipm',
        zoneId: 'ipm',
        sensorIds: ['s-fridge', 's-freez'],
        powerRail: 'hv-dc',
        switchKind: 'inverter',
        switchLabel: { fr: 'Onduleur IPM 3~', ar: 'عاكس IPM ثلاثي', en: 'IPM 3-phase' },
        switchRef: 'OP1 · IPM1',
        dutyPct: Math.min(100, Math.round((sim.freqHz / 120) * 100)),
        organKind: 'compressor',
        organLabel: { fr: 'Compresseur BLDC', ar: 'الضاغط R600a', en: 'BLDC compressor' },
        organValue: p.fault === 'ipm-fault' || p.fault === 'compressor-lock' ? 'BLOQUÉ' : `${sim.freqHz} Hz · ${sim.compPowerW} W`,
        state: p.fault === 'ipm-fault' || p.fault === 'compressor-lock' ? 'fault' : sim.freqHz > 0 ? 'on' : 'off',
        wireLabel: sim.freqHz > 0 ? 'U/V/W' : undefined,
        causalText:
          p.fault === 'ipm-fault'
            ? { fr: 'Défaut sur le module 6× IGBT : le cerveau coupe immédiatement le compresseur.', ar: 'عطل في وحدة IGBT: يوقف المعالج الضاغط فوراً.', en: 'IPM fault trips compressor drive immediately.' }
            : { fr: `Le module IPM découpe le 325 V DC en 3 phases à ${sim.freqHz} Hz pour entraîner le compresseur R600a.`, ar: `يحوّل IPM جهد 325 V إلى ثلاثي الأطوار ${sim.freqHz} Hz للضاغط.`, en: `IPM converts 325 V DC to ${sim.freqHz} Hz 3-phase power.` },
        ifText:
          p.fault === 'ipm-fault'
            ? { fr: 'le module IPM signale une surintensité / défaut IGBT', ar: 'وحدة IPM ترصد عطلاً أو زيادة تيار', en: 'the IPM module reports a fault' }
            : sim.freqHz > 0
            ? { fr: `la sonde frigo lit +${p.fridgeTempC.toFixed(1)} °C (besoin de froid)`, ar: `حرارة الثلاجة +${p.fridgeTempC.toFixed(1)}°C (حاجة للتبريد)`, en: `fridge probe reads +${p.fridgeTempC.toFixed(1)} °C (needs cooling)` }
            : { fr: 'la température cible est atteinte', ar: 'تم الوصول للحرارة المطلوبة', en: 'target temperature is satisfied' },
        thenText:
          p.fault === 'ipm-fault'
            ? { fr: 'le cerveau coupe le compresseur immédiatement.', ar: 'يوقف المعالج الضاغط فوراً.', en: 'MCU shuts down the compressor immediately.' }
            : sim.freqHz > 0
            ? { fr: `le compresseur tourne à ${sim.freqHz} Hz sur 3 phases.`, ar: `يعمل الضاغط بتردد ${sim.freqHz} Hz.`, en: `compressor runs smoothly at ${sim.freqHz} Hz.` }
            : { fr: 'le compresseur s’arrête pour économiser l’énergie.', ar: 'يتوقف الضاغط لتوفير الكهرباء.', en: 'compressor rests to save energy.' },
        tpRef: 'TP_BUS',
        tpReading: '325 V DC',
        tpExpected: '310–340 V DC',
      },
      {
        id: 'f-def',
        zoneId: 'defrost',
        sensorIds: ['s-freez'],
        powerRail: 'ac',
        switchKind: 'relay',
        switchLabel: { fr: 'Relais dégivrage', ar: 'مرحّل الإذابة', en: 'Defrost relay' },
        switchRef: 'K1',
        organKind: 'heater',
        organLabel: { fr: 'Résistance givre', ar: 'سخّان الإذابة', en: 'Defrost heater' },
        organValue: p.fault === 'defrost-heater' ? 'COUPÉE' : sim.defrostHeaterOn ? '210 W' : 'ARRÊT',
        state: p.fault === 'defrost-heater' ? 'fault' : sim.defrostHeaterOn ? 'on' : 'off',
        causalText: { fr: 'S’active périodiquement pour faire fondre le givre accumulé sur l’évaporateur.', ar: 'يعمل دورياً لإذابة الصقيع عن المبخّر.', en: 'Melts accumulated frost off the evaporator fins.' },
        ifText: sim.defrostHeaterOn
          ? { fr: `la sonde congélateur détecte trop de givre (${p.freezerTempC.toFixed(1)} °C)`, ar: `تراكم صقيع على المبخّر (${p.freezerTempC.toFixed(1)}°C)`, en: `evaporator frost cycle is active (${p.freezerTempC.toFixed(1)} °C)` }
          : { fr: 'l’évaporateur n’est pas pris en glace', ar: 'لا يوجد صقيع متراكم', en: 'evaporator is clear of frost' },
        thenText: sim.defrostHeaterOn
          ? { fr: 'le relais K1 active la résistance 210 W pour dégivrer.', ar: 'يشغّل K1 سخّان الإذابة 210 W.', en: 'K1 powers the 210 W defrost heater.' }
          : { fr: 'la résistance de dégivrage reste éteinte.', ar: 'يبقى سخّان الإذابة مطفأً.', en: 'defrost heater stays off.' },
      },
      {
        id: 'f-fan',
        zoneId: 'fan',
        sensorIds: ['s-door', 's-freez'],
        powerRail: 'lv-dc',
        switchKind: 'triac',
        switchLabel: { fr: 'Sortie 12 V DC', ar: 'مخرج 12 V', en: '12 V fan driver' },
        switchRef: 'J_FN',
        organKind: 'fan',
        organLabel: { fr: 'Ventilateur froid', ar: 'مروحة التبريد', en: 'Cold blower' },
        organValue: p.fault === 'fan-jam' ? 'BLOQUÉ' : sim.fanOn ? '12 V ON' : 'PAUSE',
        state: p.fault === 'fan-jam' ? 'fault' : sim.fanOn ? 'on' : 'off',
        causalText: { fr: 'Envoie l’air glacé du congélateur vers le compartiment frigo. S’arrête porte ouverte.', ar: 'توزّع الهواء البارد وتتوقف عند فتح الباب.', en: 'Distributes cold air; pauses whenever door opens.' },
        ifText: !p.doorClosed
          ? { fr: 'la porte du frigo est ouverte', ar: 'باب الثلاجة مفتوح', en: 'the fridge door is open' }
          : sim.fanOn
          ? { fr: 'la porte est fermée et l’évaporateur est froid', ar: 'الباب مغلق والمبخّر بارد', en: 'door is closed and evaporator is cold' }
          : { fr: 'la ventilation n’est pas requise (dégivrage ou veille)', ar: 'لا حاجة لتوزيع الهواء الآن', en: 'airflow is paused (defrost or idle)' },
        thenText: !p.doorClosed
          ? { fr: 'le ventilateur se coupe pour ne pas perdre le froid.', ar: 'تتوقف المروحة لحفظ البرودة.', en: 'fan pauses so cold air stays inside.' }
          : sim.fanOn
          ? { fr: 'le ventilateur 12 V brasse l’air glacé dans le frigo.', ar: 'تدفع المروحة 12 V الهواء البارد.', en: '12 V blower circulates chilled air.' }
          : { fr: 'la turbine reste arrêtée.', ar: 'تبقى المروحة متوقفة.', en: 'fan stays stopped.' },
      },
    ],
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// M-04 : Micro-ondes (MICRO·HV)
// ─────────────────────────────────────────────────────────────────────────────
export function buildMicroPcb2DSpec(p: MicroSimParams, sim: ReturnType<typeof computeMicroSim>): Pcb2DSpec {
  const doorOk = p.doorClosed && p.fault !== 'door-switch';
  return {
    boardCode: 'MICRO·HV',
    rev: 'rev C',
    voltageClass: 'DANGER −4000 V',
    title: { fr: 'Schéma fonctionnel — Micro-ondes', ar: 'مخطّط وظيفي — الميكروويف', en: 'Functional Flow — Microwave Oven' },
    statusText: sim.errorCode ? `ERR ${sim.errorCode}` : sim.hvOn ? 'HT −4000 V ACTIVE' : `MOD ${sim.meta.step} · ${sim.dutyPct}%`,
    errorCode: sim.errorCode,
    summary: {
      fr: 'La triple sécurité porte doit être fermée pour que le relais alimente le transformateur 4000 V du magnétron. Tant que la porte est ouverte, zéro onde n’est émise.',
      ar: 'يجب إغلاق مفاتيح الباب الثلاثة ليصل التيار إلى محوّل 4000 V للماغنترون. عند الفتح تتوقف الموجات فوراً.',
      en: 'All 3 door interlocks must close before the relay energizes the 4000 V magnetron stage.',
    },
    source: {
      id: 'emi',
      title: { fr: 'Prise murale 230 V~', ar: 'مأخذ الكهرباء 230 V', en: 'Wall mains 230 V~' },
      value: '230 V~',
      sub: { fr: `${sim.totalPowerW} W tirés`, ar: `${sim.totalPowerW} W`, en: `${sim.totalPowerW} W draw` },
      protectionRef: 'F1 10 A',
      protectionOk: p.fault !== 'hv-diode-short',
      protectionLabel: p.fault === 'hv-diode-short' ? { fr: 'Fusible sauté (HT) !', ar: 'المصهر محترق!', en: 'HV short — fuse blown!' } : { fr: 'Fusible 10 A OK', ar: 'المصهر سليم', en: '10 A fuse OK' },
      kind: 'mains',
      state: p.fault === 'hv-diode-short' ? 'fault' : 'live',
      explain: { fr: 'En cas de court-circuit sur la diode HT, le fusible 10 A saute pour protéger toute la maison.', ar: 'عند قصر دايود الجهد العالي يفصل المصهر فوراً.', en: 'HV diode short immediately blows the 10 A fuse.' },
    },
    converter: {
      id: 'door',
      zoneId: 'door',
      title: { fr: '3 sécurités de porte', ar: '3 مفاتيح أمان الباب', en: 'Triple door safety' },
      inputLabel: '230 V~',
      outputLabel: doorOk ? 'AUTORISÉ' : 'COUPÉ',
      ref: 'SW1 · SW2 · SW3',
      state: p.fault === 'door-switch' ? 'fault' : doorOk ? 'live' : 'off',
      explain: { fr: 'Coupe physiquement la puissance dès que la porte s’ouvre.', ar: 'تفصل الكهرباء فيزيائياً عند فتح الباب.', en: 'Hard-cuts power the instant the door opens.' },
    },
    sensors: [
      {
        id: 's-door',
        zoneId: 'door',
        label: { fr: 'Loquets de porte', ar: 'أقفال الباب', en: 'Door switches' },
        value: p.fault === 'door-switch' ? 'DÉFAUT' : doorOk ? '3 / 3 OK' : 'OUVERTE',
        ref: 'SW1–3',
        state: p.fault === 'door-switch' ? 'fault' : doorOk ? 'ok' : 'warn',
        explain: { fr: 'Trois micro-interrupteurs redondants empêchent toute fuite d’ondes.', ar: 'ثلاثة مفاتيح متتالية تمنع أي تسرّب موجات.', en: 'Three redundant switches guarantee zero leakage.' },
      },
      {
        id: 's-klix',
        zoneId: 'hv',
        label: { fr: 'État étage HT', ar: 'حالة الجهد العالي', en: 'HV health' },
        value: p.fault === 'hv-fuse' || p.fault === 'hv-diode-short' ? 'DÉFAUT HT' : 'NORMAL',
        ref: 'F_HV',
        state: p.fault === 'hv-fuse' || p.fault === 'hv-diode-short' ? 'fault' : 'ok',
        explain: { fr: 'Le condo HT reste chargé même débranché : danger mortel !', ar: 'المكثّف يبقى مشحوناً حتى بعد الفصل: خطر قاتل!', en: 'HV cap holds lethal charge even unplugged!' },
      },
    ],
    brain: {
      zoneId: 'mcu',
      title: { fr: 'Minuterie & cerveau', ar: 'المؤقّت والمعالج', en: 'Timer & MCU' },
      ref: 'U2 · DS1 · BZ1',
      badge: sim.errorCode ? `ERR ${sim.errorCode}` : `${sim.dutyPct}%`,
      state: sim.errorCode ? 'fault' : 'live',
      rules: [
        { text: doorOk ? { fr: '3/3 porte OK → permis', ar: 'الأبواب 3/3 سليمة', en: '3/3 door OK' } : { fr: 'Porte ouverte → stop', ar: 'الباب مفتوح ← إيقاف', en: 'Door open → stop' }, state: p.fault === 'door-switch' ? 'fault' : doorOk ? 'ok' : 'warn' },
        { text: sim.hvOn ? { fr: 'Ondes actives (−4 kV)', ar: 'الماغنترون يعمل', en: 'HV magnetron ON' } : { fr: 'Magnétron repos', ar: 'الماغنترون متوقف', en: 'Magnetron idle' }, state: sim.hvOn ? 'active' : 'off' },
        { text: sim.grillOn ? { fr: 'Gril quartz ON', ar: 'الشواية تعمل', en: 'Grill active' } : { fr: 'Gril OFF', ar: 'الشواية متوقفة', en: 'Grill off' }, state: sim.grillOn ? 'active' : 'off' },
      ],
      explain: { fr: 'Régule la puissance par impulsions (ON/OFF du relais cuisson).', ar: 'يضبط القدرة بنبضات تشغيل وإيقاف للمرحّل.', en: 'Adjusts cooking % by pulsing the MOT relay ON/OFF.' },
    },
    branches: [
      {
        id: 'm-hv',
        zoneId: 'hv',
        sensorIds: ['s-door', 's-klix'],
        powerRail: 'hv-dc',
        switchKind: 'hv',
        switchLabel: { fr: 'Doubleur 4 kV', ar: 'مضاعف 4 kV', en: '4 kV doubler' },
        switchRef: 'K1 · T1 · C_HV · D_HV',
        organKind: 'magnetron',
        organLabel: { fr: 'Magnétron 2,45 GHz', ar: 'الماغنترون', en: 'Magnetron' },
        organValue: p.fault === 'magnetron-open' ? 'COUPÉ' : sim.hvOn ? '−4000 Vpk' : '0 V',
        state: p.fault === 'hv-fuse' || p.fault === 'hv-diode-short' || p.fault === 'magnetron-open' ? 'fault' : sim.hvOn ? 'on' : 'off',
        wireLabel: sim.hvOn ? '−4 kV!' : undefined,
        danger: true,
        causalText: sim.hvOn
          ? { fr: 'DANGER : K1 alimente le transfo T1 qui génère −4000 V pour émettre les micro-ondes.', ar: 'خطر: K1 يغذّي المحوّل لإنتاج −4000 V وتشغيل الماغنترون.', en: 'HAZARD: K1 feeds MOT to create −4000 V for microwave output.' }
          : { fr: 'Aucune haute tension tant que le relais K1 est ouvert ou la porte ouverte.', ar: 'لا يوجد جهد عالٍ عندما يكون K1 أو الباب مفتوحاً.', en: 'Zero HV while K1 or door switch is open.' },
        ifText: sim.hvOn
          ? { fr: 'les 3 contacts de porte sont fermés (3/3 OK) et le minuteur demande la chauffe', ar: 'مفاتيح الباب الثلاثة مغلقة والمؤقّت يطلب التسخين', en: 'all 3 door switches are closed and timer calls for heat' }
          : { fr: 'la porte est ouverte ou le cycle est en pause', ar: 'الباب مفتوح أو الجهاز في استراحة', en: 'door is open or duty cycle is off' },
        thenText: sim.hvOn
          ? { fr: 'le relais K1 alimente le transfo HT (−4000 V) et le magnétron émet.', ar: 'يغذّي K1 محوّل الجهد العالي (−4000 V) ويشعّ الماغنترون.', en: 'K1 drives the −4000 V MOT so the magnetron radiates.' }
          : { fr: 'le magnétron reste totalement éteint (0 V).', ar: 'يبقى الماغنترون مفصولاً تماماً (0 V).', en: 'magnetron stays completely unpowered (0 V).' },
        techCheck: { fr: 'NE JAMAIS mesurer sous tension ! Décharger C_HV avant toute intervention.', ar: 'لا تقِس تحت الجهد أبداً! فرّغ المكثّف أولاً.', en: 'NEVER probe live! Discharge C_HV before servicing.' },
      },
      {
        id: 'm-grl',
        zoneId: 'relays',
        sensorIds: ['s-door'],
        powerRail: 'ac',
        switchKind: 'relay',
        switchLabel: { fr: 'Relais gril', ar: 'مرحّل الشواية', en: 'Grill relay' },
        switchRef: 'K2',
        organKind: 'heater',
        organLabel: { fr: 'Gril quartz', ar: 'شواية كوارتز', en: 'Quartz grill' },
        organValue: sim.grillOn ? '1000 W' : 'ARRÊT',
        state: sim.grillOn ? 'on' : 'off',
        wireLabel: sim.grillOn ? '230 V~' : undefined,
        causalText: { fr: 'En mode Gril ou Combiné, K2 alimente le tube quartz en 230 V~.', ar: 'في وضع الشواية يغذّي K2 أنبوب الكوارتز.', en: 'K2 powers the 1000 W quartz browning element.' },
        ifText: sim.grillOn
          ? { fr: 'la porte est fermée et le mode Gril / Combiné est actif', ar: 'الباب مغلق ووضع الشواية مفعّل', en: 'door is closed and Grill/Combi mode is on' }
          : { fr: 'le mode Gril n’est pas sélectionné', ar: 'وضع الشواية غير مختار', en: 'Grill mode is not active' },
        thenText: sim.grillOn
          ? { fr: 'le relais K2 alimente le tube quartz (1000 W).', ar: 'يشغّل K2 شواية الكوارتز 1000 W.', en: 'K2 powers the 1000 W quartz heater.' }
          : { fr: 'la résistance gril reste froide.', ar: 'تبقى الشواية مطفأة.', en: 'grill heater stays off.' },
      },
      {
        id: 'm-fan',
        zoneId: 'aux',
        sensorIds: ['s-door'],
        powerRail: 'ac',
        switchKind: 'triac',
        switchLabel: { fr: 'Relais auxiliaire', ar: 'مفتاح المروحة', en: 'Fan & tray' },
        switchRef: 'Q1 · Q2',
        organKind: 'fan',
        organLabel: { fr: 'Ventil. & plateau', ar: 'المروحة والطبق', en: 'Cooling fan' },
        organValue: p.fault === 'turntable-jam' ? 'PLAT BLOQUÉ' : sim.fanOn ? 'ACTIF' : 'ARRÊT',
        state: p.fault === 'turntable-jam' ? 'fault' : sim.fanOn ? 'on' : 'off',
        causalText: { fr: 'Refroidit le magnétron et fait tourner le plateau pour répartir la chaleur.', ar: 'يبرّد الماغنترون ويدوّر الطبق لتوزيع الحرارة.', en: 'Cools magnetron fins and spins the glass tray.' },
        ifText: sim.fanOn
          ? { fr: 'la porte est fermée et la cuisson tourne', ar: 'الباب مغلق والطهي جارٍ', en: 'door is closed and cooking is running' }
          : { fr: 'le micro-ondes est arrêté ou porte ouverte', ar: 'الميكروويف متوقف أو الباب مفتوح', en: 'oven is idle or door is open' },
        thenText: sim.fanOn
          ? { fr: 'le ventilateur refroidit le magnétron et le plateau tourne.', ar: 'المروحة تبرّد الماغنترون والطبق يدور.', en: 'cooling fan runs and turntable rotates.' }
          : { fr: 'le ventilateur et le plateau s’arrêtent.', ar: 'تتوقف المروحة والطبق.', en: 'fan and turntable stop.' },
      },
    ],
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// M-05 : Climatiseur Inverter (AC·INV)
// ─────────────────────────────────────────────────────────────────────────────
export function buildAcPcb2DSpec(p: AcSimParams, sim: ReturnType<typeof computeAcSim>): Pcb2DSpec {
  return {
    boardCode: 'AC·INV',
    rev: 'rev E',
    voltageClass: '370 V PFC / 3~',
    title: { fr: 'Schéma fonctionnel — Climatiseur Inverter', ar: 'مخطّط وظيفي — المكيّف الإنفرتر', en: 'Functional Flow — Inverter AC' },
    statusText: sim.errorCode ? `ERR ${sim.errorCode}` : `${sim.compFreqHz} Hz · EXV ${sim.exvSteps} · ${sim.totalPowerW} W`,
    errorCode: sim.errorCode,
    summary: {
      fr: 'L’unité intérieure envoie la consigne par le fil série S. Le groupe extérieur stabilise le 370 V DC puis ajuste le compresseur, le détendeur EXV et la vanne 4 voies.',
      ar: 'ترسل الوحدة الداخلية الأمر عبر السلك S. يثبّت الخارجي 370 V ويضبط الضاغط والصمّام الرباعي وEXV.',
      en: 'Indoor unit sends commands on wire S. Outdoor PCB regulates 370 V DC, compressor Hz, EXV, and 4-way valve.',
    },
    source: {
      id: 'emi',
      title: { fr: 'Disjoncteur 230 V~', ar: 'قاطع الكهرباء 230 V', en: '230 V~ breaker' },
      value: '230 V~',
      sub: { fr: `${sim.totalPowerW} W tirés`, ar: `${sim.totalPowerW} W`, en: `${sim.totalPowerW} W draw` },
      protectionRef: 'F1 16 A · L_PFC',
      protectionOk: true,
      protectionLabel: { fr: 'Fusible 16 A OK', ar: 'المصهر 16 A سليم', en: '16 A fuse OK' },
      kind: 'mains',
      state: 'live',
      explain: { fr: 'Alimentation dédiée du groupe extérieur, filtrée par la self PFC.', ar: 'تغذية مخصّصة للوحدة الخارجية مع مرشّح PFC.', en: 'Dedicated outdoor breaker feeding active PFC stage.' },
    },
    converter: {
      id: 'bus',
      zoneId: 'bus',
      title: { fr: 'Bus 370 V PFC', ar: 'ناقل 370 V PFC', en: 'Active PFC bus' },
      inputLabel: '230 V~',
      outputLabel: '370 V DC',
      ref: 'BR1 · L_PFC · C1+C2',
      state: 'live',
      danger: true,
      explain: { fr: 'Élève et lisse la tension pour le compresseur haute puissance.', ar: 'يرفع وينعّم الجهد لتغذية الضاغط.', en: 'Boosts and smooths DC bus for high load.' },
    },
    sensors: [
      {
        id: 's-comm',
        zoneId: 'comm',
        label: { fr: 'Lien unité int. (S)', ar: 'اتصال الداخلي (S)', en: 'Indoor link (S)' },
        value: p.fault === 'comm-error' ? 'COUPÉ (E1)' : '5↔24 V OK',
        ref: 'J_S · OP_S',
        state: p.fault === 'comm-error' ? 'fault' : 'active',
        explain: { fr: 'Si le câble S est coupé, le split affiche E1 et le groupe extérieur s’arrête.', ar: 'إذا انقطع السلك S يظهر خطأ E1 وتتوقف الوحدة.', en: 'Broken S link triggers E1 and shuts outdoor PCB.' },
      },
      {
        id: 's-gas',
        zoneId: 'exv',
        label: { fr: 'Charge gaz R32', ar: 'غاز R32', en: 'R32 charge' },
        value: p.fault === 'low-refrigerant' ? 'BAS (!)' : 'OK',
        ref: 'TP',
        state: p.fault === 'low-refrigerant' ? 'fault' : 'ok',
        explain: { fr: 'Un manque de gaz provoque une surchauffe de refoulement et ferme la protection.', ar: 'نقص الغاز يرفع حرارة الطرد ويفعل الحماية.', en: 'Low refrigerant overheats discharge pipe.' },
      },
    ],
    brain: {
      zoneId: 'mcu',
      title: { fr: 'Cerveau extérieur', ar: 'معالج الخارجية', en: 'Outdoor MCU' },
      ref: 'U2 · DS1',
      badge: sim.errorCode ? `ERR ${sim.errorCode}` : `${sim.compFreqHz} Hz`,
      state: sim.errorCode ? 'fault' : 'live',
      rules: [
        { text: p.fault === 'comm-error' ? { fr: 'Fil S perdu → E1', ar: 'فقد اتصال S ← E1', en: 'S lost → E1' } : { fr: 'Lien S OK', ar: 'اتصال S سليم', en: 'S link OK' }, state: p.fault === 'comm-error' ? 'fault' : 'ok' },
        { text: sim.fourWayOn ? { fr: 'Mode CHAUD (V4V ON)', ar: 'وضع تدفئة', en: 'HEAT mode (V4V)' } : { fr: 'Mode FROID', ar: 'وضع تبريد', en: 'COOL mode' }, state: 'active' },
        { text: { fr: `EXV : ${sim.exvSteps} pas`, ar: `EXV: ${sim.exvSteps} خطوة`, en: `EXV: ${sim.exvSteps} steps` }, state: p.fault === 'low-refrigerant' ? 'warn' : 'ok' },
      ],
      explain: { fr: 'Synchronise le compresseur, la vanne 4 voies, le détendeur EXV et le ventilateur.', ar: 'ينسّق الضاغط والصمّام الرباعي وEXV والمروحة.', en: 'Coordinates compressor, 4-way valve, EXV, and fan.' },
    },
    branches: [
      {
        id: 'a-ipm',
        zoneId: 'ipm',
        sensorIds: ['s-comm', 's-gas'],
        powerRail: 'hv-dc',
        switchKind: 'inverter',
        switchLabel: { fr: 'Module IPM 3~', ar: 'وحدة IPM ثلاثية', en: 'IPM 3-phase' },
        switchRef: 'OP1 · IPM1',
        dutyPct: Math.min(100, Math.round((sim.compFreqHz / 115) * 100)),
        organKind: 'compressor',
        organLabel: { fr: 'Compresseur R32', ar: 'ضاغط R32', en: 'R32 compressor' },
        organValue: p.fault === 'ipm-overcurrent' ? 'SURINTENSITÉ' : `${sim.compFreqHz} Hz · ${sim.compPowerW} W`,
        state: p.fault === 'ipm-overcurrent' ? 'fault' : sim.compFreqHz > 0 ? 'on' : 'off',
        wireLabel: sim.compFreqHz > 0 ? 'U/V/W' : undefined,
        causalText: { fr: `Le module IPM alimente les 3 bobinages du compresseur à ${sim.compFreqHz} Hz selon la demande.`, ar: `تغذّي IPM ملفات الضاغط الثلاثة بتردّد ${sim.compFreqHz} Hz.`, en: `IPM drives the 3-phase compressor at ${sim.compFreqHz} Hz.` },
        ifText: p.fault === 'comm-error'
          ? { fr: 'le câble série S est coupé (erreur E1)', ar: 'انقطع السلك S (خطأ E1)', en: 'the S link wire is broken (E1)' }
          : sim.compFreqHz > 0
          ? { fr: `le split intérieur envoie une demande et le bus = 370 V DC`, ar: `الوحدة الداخلية تطلب التبريد وناقل 370 V جاهز`, en: `indoor unit calls for load and 370 V DC bus is ready` }
          : { fr: 'la pièce est déjà à bonne température', ar: 'حرارة الغرفة مطابقة للضبط', en: 'room temp matches setpoint' },
        thenText: p.fault === 'comm-error'
          ? { fr: 'le compresseur s’arrête immédiatement par sécurité.', ar: 'يتوقف الضاغط فوراً للأمان.', en: 'compressor shuts down for safety.' }
          : sim.compFreqHz > 0
          ? { fr: `l’IPM varie la vitesse du compresseur à ${sim.compFreqHz} Hz.`, ar: `تشغّل IPM الضاغط بتردد ${sim.compFreqHz} Hz.`, en: `IPM drives the compressor at ${sim.compFreqHz} Hz.` }
          : { fr: 'le compresseur reste en veille (0 Hz).', ar: 'يبقى الضاغط متوقفاً.', en: 'compressor rests at 0 Hz.' },
      },
      {
        id: 'a-v4v',
        zoneId: 'v4v',
        sensorIds: ['s-comm'],
        powerRail: 'ac',
        switchKind: 'relay',
        switchLabel: { fr: 'Relais vanne 4V', ar: 'مرحّل الرباعي', en: '4-way relay' },
        switchRef: 'K1',
        organKind: 'reversing',
        organLabel: { fr: 'Vanne 4 voies', ar: 'الصمّام الرباعي', en: 'Reversing valve' },
        organValue: sim.fourWayOn ? 'CHAUD' : 'FROID',
        state: p.fault === 'fourway-valve' ? 'fault' : sim.fourWayOn ? 'on' : 'off',
        causalText: { fr: 'En mode Chauffage, K1 active la bobine qui inverse le sens du gaz R32.', ar: 'في التدفئة يعكس الصمّام الرباعي اتجاه الغاز.', en: 'In Heat mode, K1 shifts refrigerant direction.' },
        ifText: sim.fourWayOn
          ? { fr: 'le mode Chauffage est choisi sur la télécommande', ar: 'تم اختيار وضع التدفئة', en: 'Heat mode is selected' }
          : { fr: 'le mode Froid est actif', ar: 'وضع التبريد مفعّل', en: 'Cool mode is active' },
        thenText: sim.fourWayOn
          ? { fr: 'K1 alimente la vanne 4 voies pour inverser le cycle du gaz R32.', ar: 'يُعكس اتجاه غاز R32 نحو الوحدة الداخلية.', en: 'K1 energizes the reversing valve for indoor heat.' }
          : { fr: 'la vanne reste au repos (le gaz refroidit la pièce).', ar: 'يبقى الصمّام في وضع التبريد.', en: 'valve stays de-energized for cooling.' },
      },
      {
        id: 'a-exv',
        zoneId: 'exv',
        sensorIds: ['s-gas'],
        powerRail: 'lv-dc',
        switchKind: 'stepper',
        switchLabel: { fr: 'Pilote pas-à-pas', ar: 'سائق خطوي', en: 'Stepper driver' },
        switchRef: 'J_EX',
        organKind: 'exv',
        organLabel: { fr: 'Détendeur EXV', ar: 'صمّام EXV', en: 'EXV valve' },
        organValue: `${sim.exvSteps} pas`,
        state: p.fault === 'low-refrigerant' ? 'fault' : sim.exvSteps > 0 ? 'on' : 'off',
        causalText: { fr: 'Ouvre ou ferme finement l’aiguille motorisée pour optimiser la détente du gaz.', ar: 'يضبط تدفق غاز R32 بخطوات دقيقة.', en: 'Precision needle meters R32 refrigerant flow.' },
        ifText: p.fault === 'low-refrigerant'
          ? { fr: 'la charge de gaz R32 est trop basse', ar: 'شحنة غاز R32 منخفضة', en: 'R32 refrigerant pressure is low' }
          : { fr: `la demande thermique varie (gaz OK)`, ar: `تغيّر طلب التبريد/التدفئة`, en: `cooling/heating demand shifts` },
        thenText: p.fault === 'low-refrigerant'
          ? { fr: 'le détendeur EXV s’ouvre au maximum pour limiter la surchauffe.', ar: 'يفتح EXV لأقصى حد لحماية الضاغط.', en: 'EXV opens wide to curb discharge overheat.' }
          : { fr: `le moteur pas-à-pas règle l’aiguille à ${sim.exvSteps} pas.`, ar: `يضبط المحرّك الخطوي الصمّام على ${sim.exvSteps} خطوة.`, en: `stepper meters the needle to ${sim.exvSteps} steps.` },
      },
      {
        id: 'a-fan',
        zoneId: 'fan',
        powerRail: 'ac',
        switchKind: 'triac',
        switchLabel: { fr: 'Variateur hélice', ar: 'مغيّر سرعة المروحة', en: 'Fan speed drive' },
        switchRef: 'J_FN',
        organKind: 'fan',
        organLabel: { fr: 'Ventil. extérieur', ar: 'المروحة الخارجية', en: 'Outdoor fan' },
        organValue: p.fault === 'outdoor-fan' ? 'BLOQUÉ' : sim.outdoorFanOn ? 'ACTIF' : 'ARRÊT',
        state: p.fault === 'outdoor-fan' ? 'fault' : sim.outdoorFanOn ? 'on' : 'off',
        causalText: { fr: 'Évacue la chaleur du condenseur pour garder une pression normale.', ar: 'يطرد حرارة المكثّف للحفاظ على ضغط آمن.', en: 'Rejects condenser heat outdoors to prevent high pressure.' },
        ifText: sim.outdoorFanOn
          ? { fr: 'le compresseur extérieur tourne', ar: 'الضاغط الخارجي يعمل', en: 'the outdoor compressor is running' }
          : { fr: 'le climatiseur est à l’arrêt', ar: 'المكيّف متوقف', en: 'the AC unit is idle' },
        thenText: sim.outdoorFanOn
          ? { fr: 'l’hélice extérieure souffle pour évacuer la chaleur.', ar: 'تدور المروحة الخارجية لطرد الحرارة.', en: 'outdoor fan spins to reject heat.' }
          : { fr: 'l’hélice extérieure reste immobile.', ar: 'تبقى المروحة الخارجية متوقفة.', en: 'outdoor fan stays stopped.' },
      },
    ],
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// M-06 : Poste de soudure Inverter MMA (WELD·160A)
// ─────────────────────────────────────────────────────────────────────────────
export function buildWeldPcb2DSpec(p: WeldSimParams, sim: ReturnType<typeof computeWeldSim>): Pcb2DSpec {
  return {
    boardCode: 'WELD·160A',
    rev: 'rev C',
    voltageClass: '325 V → 160 A DC',
    title: { fr: 'Schéma fonctionnel — Poste de soudure IGBT', ar: 'مخطّط وظيفي — جهاز اللحام الإنفرتر', en: 'Functional Flow — Inverter Welder' },
    statusText: sim.errorCode ? `TRIP ${sim.errorCode}` : `${sim.actualCurrentA} A · ${sim.arcVoltageV} V`,
    errorCode: sim.errorCode,
    summary: {
      fr: 'Le 230 V~ devient 325 V DC, est découpé à 40 kHz par les IGBT puis abaissé par un petit transfo ferrite pour produire jusqu’à 160 A continus à l’arc.',
      ar: 'يُحوَّل 230 V إلى 325 V DC ثم يُقطّع بتردّد 40 kHz ويُخفض بمحوّل صغير ليولّد حتى 160 A.',
      en: '230 V~ becomes 325 V DC, is chopped at 40 kHz by IGBTs, and steps down into up to 160 A DC welding current.',
    },
    source: {
      id: 'mains',
      title: { fr: 'Prise 230 V~ / Soft-Start', ar: 'دخل 230 V / بدء ناعم', en: '230 V~ soft-start' },
      value: `${sim.mainsCurrentA} A`,
      sub: { fr: 'Limite le courant d’appel', ar: 'يحدّ تيار البدء', en: 'Limits power-on surge' },
      protectionRef: 'F1 20 A · K1',
      protectionOk: p.fault !== 'rectifier-open',
      protectionLabel: p.fault === 'rectifier-open' ? { fr: 'Pont redresseur HS !', ar: 'جسر التقويم تالف!', en: 'Rectifier open!' } : { fr: 'Entrée 20 A OK', ar: 'الدخل سليم', en: '20 A input OK' },
      kind: 'mains',
      state: p.fault === 'rectifier-open' ? 'fault' : sim.busOk ? 'live' : 'off',
      explain: { fr: 'Le relais K1 court-circuite la résistance NTC après charge des gros condensateurs.', ar: 'يصل K1 الدارة بعد شحن المكثّفات الكبيرة.', en: 'K1 bypasses the inrush NTC once bulk caps charge.' },
    },
    converter: {
      id: 'bus',
      zoneId: 'bus',
      title: { fr: 'Bus continu 325 V', ar: 'ناقل 325 V DC', en: '325 V DC bus' },
      inputLabel: '230 V~',
      outputLabel: `${sim.busVoltageV} V`,
      ref: 'BR1 · C1–C4 470 µF',
      state: p.fault === 'rectifier-open' ? 'fault' : sim.busOk ? 'live' : 'off',
      danger: true,
      explain: { fr: 'Quatre condensateurs stockent l’énergie pour les coups d’arc.', ar: 'أربعة مكثّفات تخزّن الطاقة لضربات القوس.', en: 'Four bulk capacitors buffer arc current peaks.' },
    },
    sensors: [
      {
        id: 's-shunt',
        zoneId: 'shunt',
        label: { fr: 'Mesure ampères', ar: 'قياس الأمبير', en: 'Current shunt' },
        value: sim.isStuck ? 'COLLAGE !' : `${sim.actualCurrentA} A`,
        ref: 'SH1 75 mV',
        state: sim.isStuck ? 'fault' : sim.arcActive ? 'active' : 'ok',
        explain: { fr: 'Si la baguette colle, le shunt détecte la surintensité et réduit la puissance (Anti-Stick).', ar: 'إذا التصق القطب يخفض المعالج التيار فوراً.', en: 'Detects stuck rod and triggers Anti-Stick protection.' },
      },
      {
        id: 's-temp',
        zoneId: 'fan',
        label: { fr: 'Température radiateur', ar: 'حرارة المبدّد', en: 'Heatsink temp' },
        value: `${Math.round(p.heatsinkTempC)} °C`,
        ref: 'KLIXON 85°C',
        state: sim.thermalTripped ? 'fault' : p.heatsinkTempC > 65 ? 'warn' : 'ok',
        explain: { fr: 'Au-dessus de 85 °C, la sécurité coupe l’arc (voyant jaune OC) jusqu’au refroidissement.', ar: 'فوق 85°C يتوقف القوس حتى يبرد الجهاز.', en: 'Above 85 °C, trips OC thermal cutout.' },
      },
    ],
    brain: {
      zoneId: 'pwm',
      title: { fr: 'Contrôleur PWM', ar: 'متحكّم PWM', en: 'PWM controller' },
      ref: 'U1 SG3525 · 40 kHz',
      badge: sim.errorCode ? `TRIP ${sim.errorCode}` : `${p.setCurrentA} A`,
      state: sim.errorCode ? 'fault' : 'live',
      rules: [
        { text: { fr: `Consigne : ${p.setCurrentA} A`, ar: `الضبط: ${p.setCurrentA} A`, en: `Setpoint: ${p.setCurrentA} A` }, state: 'ok' },
        { text: sim.arcActive ? { fr: `Impulsions ${sim.pwmDutyPct}%`, ar: `نبضات ${sim.pwmDutyPct}%`, en: `Duty ${sim.pwmDutyPct}%` } : { fr: 'Veille à vide', ar: 'وضع استعداد', en: 'Open-circuit idle' }, state: sim.arcActive ? 'active' : 'off' },
        { text: sim.thermalTripped ? { fr: 'Surchauffe → OC !', ar: 'سخونة زائدة ← OC', en: 'Overtemp → OC!' } : { fr: 'Thermique OK', ar: 'الحرارة طبيعية', en: 'Thermal OK' }, state: sim.thermalTripped ? 'fault' : 'ok' },
      ],
      explain: { fr: 'Ajuste en temps réel la largeur des impulsions IGBT selon le bouton Ampères et le shunt.', ar: 'يضبط عرض نبضات IGBT حسب التيار المطلوب.', en: 'Modulates 40 kHz IGBT pulse width to hold chosen amps.' },
    },
    branches: [
      {
        id: 'w-igbt',
        zoneId: 'igbt',
        sensorIds: ['s-shunt', 's-temp'],
        powerRail: 'hv-dc',
        switchKind: 'inverter',
        switchLabel: { fr: 'Hacheur IGBT', ar: 'مقطّع IGBT', en: 'IGBT chopper' },
        switchRef: 'Q1–Q4 (40 kHz)',
        dutyPct: sim.pwmDutyPct,
        organKind: 'arc',
        organLabel: { fr: 'Transfo HF → Arc', ar: 'محوّل ← قوس', en: 'HF xfmr → Arc' },
        organValue: p.fault === 'igbt-short' ? 'COURT-CIRC.' : sim.arcActive ? `${sim.actualCurrentA} A · ${sim.arcVoltageV} V` : 'VEILLE',
        state: p.fault === 'igbt-short' || sim.thermalTripped ? 'fault' : sim.arcActive ? 'on' : 'off',
        wireLabel: sim.arcActive ? '40 kHz' : undefined,
        causalText: { fr: 'Le découpage rapide (40 kHz) permet d’utiliser un petit transformateur très léger capable de sortir 160 A.', ar: 'التقطيع السريع يسمح بمحوّل خفيف يولّد 160 A.', en: '40 kHz switching shrinks the transformer while delivering 160 A.' },
        ifText: sim.thermalTripped
          ? { fr: `la température radiateur atteint ${Math.round(p.heatsinkTempC)} °C (≥ 85 °C)`, ar: `حرارة المبدّد وصلت ${Math.round(p.heatsinkTempC)}°C`, en: `heatsink reaches ${Math.round(p.heatsinkTempC)} °C (≥ 85 °C)` }
          : sim.arcActive
          ? { fr: `l’électrode touche la pièce et la consigne = ${p.setCurrentA} A`, ar: `القوس مشتعل والتيار المضبوط ${p.setCurrentA} A`, en: `arc is active with setpoint ${p.setCurrentA} A` }
          : { fr: 'aucun arc n’est amorcé', ar: 'لا يوجد قوس لحام', en: 'no arc is struck' },
        thenText: sim.thermalTripped
          ? { fr: 'la protection coupe immédiatement le PWM (voyant OC).', ar: 'تقطع الحماية النبضات فوراً (رمز OC).', en: 'PWM cuts off immediately (OC lamp).' }
          : sim.arcActive
          ? { fr: `les IGBT hachent à 40 kHz (rapport ${sim.pwmDutyPct} %) vers le transfo HF.`, ar: `تقطّع IGBT بتردد 40 kHz نحو المحوّل.`, en: `IGBTs chop 40 kHz (${sim.pwmDutyPct}% duty) into HF xfmr.` }
          : { fr: 'le poste attend à vide (~65 V OCV).', ar: 'الجهاز في وضع استعداد (~65 V).', en: 'welder waits at open-circuit voltage (~65 V).' },
      },
      {
        id: 'w-dio',
        zoneId: 'diodes',
        sensorIds: ['s-shunt'],
        powerRail: 'hv-dc',
        switchKind: 'rectifier',
        switchLabel: { fr: 'Redresseur rapide', ar: 'دايودات سريعة', en: 'Fast diodes' },
        switchRef: 'D1–D4 · L_OUT',
        organKind: 'arc',
        organLabel: { fr: 'Bornes Dinse +/−', ar: 'مخارج اللحام', en: 'Dinse (+)/(−)' },
        organValue: p.fault === 'sec-diode-short' ? 'DIODE HS' : sim.arcActive ? `${sim.actualCurrentA} A DC` : '0 A',
        state: p.fault === 'sec-diode-short' ? 'fault' : sim.arcActive ? 'on' : 'off',
        causalText: { fr: 'Convertit le courant haute fréquence en courant continu doux et stable pour l’électrode.', ar: 'يحوّل الخرج إلى تيار مستمر مستقر للحام.', en: 'Rectifies HF output into smooth DC welding current.' },
        ifText: sim.arcActive
          ? { fr: 'le transfo HF délivre de la puissance secondaire', ar: 'المحوّل يرسل طاقة للثانوي', en: 'HF transformer delivers secondary energy' }
          : { fr: 'le découpage IGBT est en veille', ar: 'التقطيع في وضع استعداد', en: 'IGBT chopper is idle' },
        thenText: sim.arcActive
          ? { fr: `les diodes redressent un courant continu stable de ${sim.actualCurrentA} A.`, ar: `تُقوِّم الدايودات تياراً مستمراً ${sim.actualCurrentA} A.`, en: `diodes rectify smooth ${sim.actualCurrentA} A DC.` }
          : { fr: 'aucun courant ne circule sur la pince porte-électrode.', ar: 'لا تيار على مخارج اللحام.', en: 'zero current flows to Dinse output lugs.' },
      },
      {
        id: 'w-fan',
        zoneId: 'fan',
        sensorIds: ['s-temp'],
        powerRail: 'lv-dc',
        switchKind: 'relay',
        switchLabel: { fr: 'Alimentation 24 V', ar: 'تغذية 24 V', en: '24 V rail' },
        switchRef: 'J_FN',
        organKind: 'fan',
        organLabel: { fr: 'Ventilateur tunnel', ar: 'مروحة التبريد', en: 'Tunnel fan' },
        organValue: p.fault === 'fan-jam' ? 'BLOQUÉ' : sim.fanOn ? `${Math.round(p.heatsinkTempC)} °C` : 'ARRÊT',
        state: p.fault === 'fan-jam' || sim.thermalTripped ? 'fault' : sim.fanOn ? 'on' : 'off',
        causalText: { fr: 'Refroidit en continu les radiateurs des IGBT et des diodes de sortie.', ar: 'يبرّد مبدّدات IGBT والدايودات باستمرار.', en: 'Continuously cools the IGBT and output diode heatsinks.' },
        ifText: p.fault === 'fan-jam'
          ? { fr: 'le ventilateur est bloqué mécaniquement', ar: 'المروحة عالقة ميكانيكياً', en: 'the cooling fan is jammed' }
          : sim.fanOn
          ? { fr: `le poste est allumé (radiateur à ${Math.round(p.heatsinkTempC)} °C)`, ar: `الجهاز يعمل (${Math.round(p.heatsinkTempC)}°C)`, en: `welder is powered (${Math.round(p.heatsinkTempC)} °C)` }
          : { fr: 'le poste est éteint', ar: 'الجهاز مطفأ', en: 'welder is off' },
        thenText: p.fault === 'fan-jam'
          ? { fr: 'les ailettes chauffent vite jusqu’à la coupure thermique OC.', ar: 'ترتفع الحرارة بسرعة حتى فصل OC.', en: 'heatsink overheats into OC lockout.' }
          : sim.fanOn
          ? { fr: 'le tunnel d’air refroidit en continu les IGBT.', ar: 'يمرّ الهواء لتبريد IGBT باستمرار.', en: 'airflow continuously cools the IGBTs.' }
          : { fr: 'la ventilation est arrêtée.', ar: 'المروحة متوقفة.', en: 'fan stays stopped.' },
      },
    ],
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// M-07 : Onduleur PC / UPS 1000 VA (UPS·1000VA)
// ─────────────────────────────────────────────────────────────────────────────
export function buildUpsPcb2DSpec(p: UpsSimParams, sim: ReturnType<typeof computeUpsSim>): Pcb2DSpec {
  return {
    boardCode: 'UPS·1000VA',
    rev: 'rev D',
    voltageClass: '230 V~ / 12 V BAT',
    title: { fr: 'Schéma fonctionnel — Onduleur pour PC (UPS)', ar: 'مخطّط وظيفي — UPS للحاسوب', en: 'Functional Flow — PC UPS' },
    statusText: sim.errorCode ? `ALARM ${sim.errorCode}` : `${sim.vOut} V~ · ${sim.batteryVoltV} V`,
    errorCode: sim.errorCode,
    summary: {
      fr: 'Quand le réseau est présent, l’AVR corrige la tension et charge la batterie. En cas de coupure, le relais bascule en 4 ms sur l’onduleur 12 V → 230 V~ sans éteindre le PC.',
      ar: 'عند وجود الكهرباء يثبّت AVR الجهد ويشحن البطارية. عند الانقطاع يحوّل في 4 ms للبطارية دون إطفاء الحاسوب.',
      en: 'On mains, AVR stabilizes voltage and charges the battery. On outage, it transfers to battery inverter in 4 ms.',
    },
    source: {
      id: 'mains',
      title: { fr: 'Prise murale / Parafoudre', ar: 'الشبكة وحماية الصواعق', en: 'Mains / surge' },
      value: sim.mainsPresent ? `${p.mainsVoltIn} V~` : 'COUPÉE',
      sub: sim.mainsPresent ? { fr: 'Réseau disponible', ar: 'الكهرباء متوفرة', en: 'Utility present' } : { fr: 'Mode secours actif', ar: 'يعمل بالبطارية', en: 'Running on battery' },
      protectionRef: 'F1 · RV1',
      protectionOk: p.fault !== 'mains-surge',
      protectionLabel: p.fault === 'mains-surge' ? { fr: 'Surtension écrêtée !', ar: 'ارتفاع جهد!', en: 'Surge clamped!' } : { fr: 'Parafoudre OK', ar: 'الحماية سليمة', en: 'Surge MOV OK' },
      kind: sim.mainsPresent ? 'mains' : 'battery',
      state: p.fault === 'mains-surge' ? 'fault' : sim.mainsPresent ? 'live' : 'off',
      explain: { fr: 'Bloque les pics de tension (foudre) avant qu’ils n’atteignent l’ordinateur.', ar: 'تمتصّ ارتفاعات الجهد قبل وصولها للحاسوب.', en: 'Clamps harmful voltage spikes before reaching your PC.' },
    },
    converter: {
      id: 'avr',
      zoneId: 'avr',
      title: { fr: 'Stabilisateur AVR', ar: 'مثبّت الجهد AVR', en: 'AVR regulator' },
      inputLabel: sim.mainsPresent ? `${p.mainsVoltIn} V` : '12 V DC',
      outputLabel: `${sim.vOut} V~`,
      ref: 'K_B · K_T · K_SW (4 ms)',
      state: p.fault === 'relay-weld' ? 'fault' : 'live',
      explain: { fr: 'Relève (+18 %) ou abaisse (−13 %) la tension, ou bascule en 4 ms.', ar: 'يرفع أو يخفض الجهد أو يحوّل في 4 ms.', en: 'Boosts/trims voltage or switches over in 4 ms.' },
    },
    sensors: [
      {
        id: 's-bat',
        zoneId: 'charger',
        label: { fr: 'Batterie AGM 12 V', ar: 'بطارية 12 V', en: '12 V AGM battery' },
        value: `${sim.batteryVoltV} V · ${Math.round(p.batteryPct)}%`,
        ref: 'BAT',
        state: p.fault === 'battery-dead' ? 'fault' : p.batteryPct < 25 ? 'warn' : 'ok',
        explain: { fr: 'Fournit l’énergie autonome dès que la prise murale disparaît.', ar: 'توفّر الطاقة الفورية عند انقطاع الكهرباء.', en: 'Supplies instant backup power during blackouts.' },
      },
      {
        id: 's-load',
        zoneId: 'output',
        label: { fr: 'Charge PC branchée', ar: 'حمل الحاسوب', en: 'PC load draw' },
        value: `${p.loadWatts} W`,
        ref: 'CT',
        state: sim.isOverload ? 'fault' : 'active',
        explain: { fr: 'Si la puissance dépasse 600 W, l’alarme surcharge retentit.', ar: 'إذا تجاوز الحمل 600 W ينطلق الإنذار.', en: 'Exceeding 600 W triggers overload protection.' },
      },
    ],
    brain: {
      zoneId: 'mcu',
      title: { fr: 'Cerveau & alarme', ar: 'المعالج والإنذار', en: 'UPS brain' },
      ref: 'U1 · Y1 · BZ1',
      badge: sim.onBattery ? 'BAT 4ms' : sim.avrBoost ? 'BOOST' : sim.avrTrim ? 'TRIM' : 'NORMAL',
      state: sim.errorCode ? 'fault' : 'live',
      rules: [
        { text: sim.mainsPresent ? { fr: 'Secteur OK → charge', ar: 'الشبكة سليمة ← شحن', en: 'Mains OK → charge' } : { fr: 'Coupure → onduleur !', ar: 'انقطاع ← عاكس!', en: 'Outage → inverter!' }, state: sim.onBattery ? 'warn' : 'ok' },
        { text: sim.isOverload ? { fr: 'Surcharge > 600 W !', ar: 'حمل زائد!', en: 'Overload!' } : { fr: `Sortie ${sim.vOut} V~ stable`, ar: `خرج ${sim.vOut} V مستقر`, en: `Output ${sim.vOut} V~ OK` }, state: sim.isOverload ? 'fault' : 'ok' },
      ],
      explain: { fr: 'Surveille la phase 50 Hz en continu pour que la bascule de 4 ms passe inaperçue pour le PC.', ar: 'يراقب الطور 50 Hz لتحويل سلس في 4 ms.', en: 'Monitors 50 Hz phase so the 4 ms transfer keeps the PC running.' },
    },
    branches: [
      {
        id: 'u-chg',
        zoneId: 'charger',
        sensorIds: ['s-bat'],
        powerRail: 'lv-dc',
        switchKind: 'rectifier',
        switchLabel: { fr: 'Chargeur intelligent', ar: 'شاحن ذكي', en: 'Smart charger' },
        switchRef: 'U_CH',
        organKind: 'battery',
        organLabel: { fr: 'Batterie 12 V / 9 Ah', ar: 'البطارية 12 V', en: '12 V battery' },
        organValue: p.fault === 'battery-dead' ? 'HS !' : `${Math.round(p.batteryPct)} %`,
        state: p.fault === 'charger-fail' || p.fault === 'battery-dead' ? 'fault' : sim.chargerOn ? 'on' : 'off',
        causalText: sim.chargerOn
          ? { fr: 'Tant que le secteur est là, le chargeur maintient la batterie à bloc.', ar: 'عند وجود الكهرباء يحافظ الشاحن على امتلاء البطارية.', en: 'Keeps the 12 V SLA battery topped off while on mains.' }
          : { fr: 'Chargeur arrêté (coupure réseau ou panne chargeur).', ar: 'الشاحن متوقف حالياً.', en: 'Charger paused during outage or fault.' },
        ifText: sim.chargerOn
          ? { fr: `la prise murale est présente (${p.mainsVoltIn} V~) et la batterie est à ${Math.round(p.batteryPct)} %`, ar: `الكهرباء متوفرة (${p.mainsVoltIn} V) والبطارية ${Math.round(p.batteryPct)}%`, en: `mains is present (${p.mainsVoltIn} V~) and battery is ${Math.round(p.batteryPct)}%` }
          : { fr: 'le secteur est coupé ou le chargeur est en panne', ar: 'انقطعت الكهرباء أو تعطل الشاحن', en: 'mains is lost or charger failed' },
        thenText: sim.chargerOn
          ? { fr: 'le chargeur maintient la batterie AGM à 13,8 V.', ar: 'يحافظ الشاحن على البطارية عند 13.8 V.', en: 'charger floats the AGM battery at 13.8 V.' }
          : { fr: 'la charge s’arrête (la batterie prend le relais si besoin).', ar: 'يتوقف الشحن وتدعم البطارية الحمل.', en: 'charging stops so battery can back up the PC.' },
      },
      {
        id: 'u-inv',
        zoneId: 'inverter',
        sensorIds: ['s-bat'],
        powerRail: 'battery',
        switchKind: 'inverter',
        switchLabel: { fr: 'Onduleur 12→230 V', ar: 'عاكس 12→230 V', en: '12→230 V inverter' },
        switchRef: 'F_DC · Q1/Q2',
        organKind: 'pc',
        organLabel: { fr: 'Alimentation secours', ar: 'تغذية طوارئ', en: 'Backup feed' },
        organValue: p.fault === 'mosfet-short' ? 'MOSFET HS' : sim.onBattery ? `${sim.vOut} V~ ON` : 'VEILLE',
        state: p.fault === 'mosfet-short' ? 'fault' : sim.onBattery ? 'on' : 'off',
        wireLabel: sim.onBattery ? '230 V~' : undefined,
        causalText: sim.onBattery
          ? { fr: 'Secteur coupé ! Les MOSFET découpent le 12 V batterie à travers le transfo pour recréer 230 V~.', ar: 'انقطعت الكهرباء! تحوّل الترانزستورات 12 V إلى 230 V~.', en: 'Blackout! MOSFETs invert 12 V battery DC back into 230 V~.' }
          : { fr: 'Onduleur en veille prête à prendre le relais en 4 ms.', ar: 'العاكس في وضع استعداد دائم.', en: 'Inverter stands by ready to take over in 4 ms.' },
        ifText: sim.onBattery
          ? { fr: 'le secteur disparaît subitement', ar: 'انقطعت كهرباء الشبكة فجأة', en: 'utility mains disappears' }
          : { fr: 'le secteur 230 V~ est stable', ar: 'كهرباء الشبكة مستقرة', en: 'mains power is healthy' },
        thenText: sim.onBattery
          ? { fr: 'en 4 ms, les MOSFET convertissent le 12 V batterie en 230 V~.', ar: 'خلال 4 ms يحوّل العاكس 12 V إلى 230 V~.', en: 'in 4 ms, MOSFETs invert 12 V battery to 230 V~.' }
          : { fr: 'l’onduleur reste en veille silencieuse.', ar: 'يبقى العاكس في وضع استعداد.', en: 'inverter waits in standby.' },
      },
      {
        id: 'u-out',
        zoneId: 'output',
        sensorIds: ['s-load'],
        powerRail: 'ac',
        switchKind: 'relay',
        switchLabel: { fr: 'Relais sortie 4 ms', ar: 'مرحّل الخرج', en: 'Output relay' },
        switchRef: 'K_SW · LD_O',
        organKind: 'pc',
        organLabel: { fr: 'PC / Écran / Box', ar: 'الحاسوب والشاشة', en: 'PC / Monitor' },
        organValue: sim.isOverload ? 'SURCHARGE' : sim.outputAlive ? `${sim.vOut} V~ · ${p.loadWatts} W` : 'COUPÉE',
        state: sim.isOverload ? 'fault' : sim.outputAlive ? 'on' : 'off',
        wireLabel: sim.outputAlive ? `${sim.vOut} V~` : undefined,
        causalText: { fr: 'Alimente votre ordinateur sans interruption ni redémarrage.', ar: 'يغذّي حاسوبك باستمرار دون إعادة تشغيل.', en: 'Keeps PC, display, and router running without rebooting.' },
        ifText: sim.isOverload
          ? { fr: `la charge branchée (${p.loadWatts} W) dépasse 600 W`, ar: `الحمل الموصول (${p.loadWatts} W) يتجاوز 600 W`, en: `connected load (${p.loadWatts} W) exceeds 600 W` }
          : sim.outputAlive
          ? { fr: `la charge (${p.loadWatts} W) reste sous la limite de 600 W`, ar: `الحمل (${p.loadWatts} W) أقل من 600 W`, en: `load (${p.loadWatts} W) stays under 600 W` }
          : { fr: 'l’onduleur est éteint ou la batterie est vide', ar: 'الجهاز مطفأ أو البطارية فارغة', en: 'UPS is off or battery is depleted' },
        thenText: sim.isOverload
          ? { fr: 'l’alarme surcharge retentit pour protéger l’appareil.', ar: 'ينطلق إنذار الحمل الزائد لحماية الجهاز.', en: 'overload alarm trips to protect the unit.' }
          : sim.outputAlive
          ? { fr: `les prises PC reçoivent ${sim.vOut} V~ stables.`, ar: `تصل ${sim.vOut} V~ مستقرة إلى الحاسوب.`, en: `PC outlets receive steady ${sim.vOut} V~.` }
          : { fr: 'les prises PC passent à 0 V.', ar: 'تفصل مخارج الحاسوب (0 V).', en: 'PC outlets drop to 0 V.' },
      },
    ],
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// M-08 : Plaque à induction (IND·2100W)
// ─────────────────────────────────────────────────────────────────────────────
export function buildIndPcb2DSpec(p: IndSimParams, sim: ReturnType<typeof computeIndSim>): Pcb2DSpec {
  return {
    boardCode: 'IND·2100W',
    rev: 'rev B',
    voltageClass: '230 V~ / 310 V DC',
    title: { fr: 'Schéma fonctionnel — Plaque à induction', ar: 'مخطّط وظيفي — موقد الحثّ المغناطيسي', en: 'Functional Flow — Induction Cooktop' },
    statusText: sim.errorCode ? `ERR ${sim.errorCode}` : `${sim.rawPowerW} W · ${sim.freqKhz} kHz`,
    errorCode: sim.errorCode,
    summary: {
      fr: 'Le 230 V~ est redressé en 310 V puis découpé à 20–35 kHz par l’IGBT dans la bobine spirale. Le champ magnétique chauffe directement le fond de la casserole acier.',
      ar: 'يُقوَّم جهد 230 V إلى 310 V ثم يقطّعه IGBT بتردد 20–35 kHz داخل الملف الحلزوني لتسخين قاع الإناء مباشرة.',
      en: '230 V~ rectifies to 310 V and switches at 20–35 kHz through the copper coil, heating the steel pan directly.',
    },
    source: {
      id: 'mains',
      title: { fr: 'Entrée 230 V~ / Fusible', ar: 'مدخل 230 V والمصهر', en: '230 V~ mains & fuse' },
      value: `${sim.mainsCurrentA.toFixed(1)} A`,
      sub: { fr: `${sim.rawPowerW} W appelés`, ar: `القدرة ${sim.rawPowerW} W`, en: `${sim.rawPowerW} W draw` },
      protectionRef: 'F1 (12 A) · RV1',
      protectionOk: p.fault !== 'igbt-short',
      protectionLabel: p.fault === 'igbt-short' ? { fr: 'Fusible F1 sauté !', ar: 'المصهر F1 محترق!', en: 'F1 fuse blown!' } : { fr: 'Fusible 12 A OK', ar: 'المصهر 12 A سليم', en: '12 A fuse OK' },
      kind: 'mains',
      state: p.fault === 'igbt-short' ? 'fault' : 'live',
      explain: { fr: 'Protège le réseau si l’IGBT se met en court-circuit et filtre les parasites HF.', ar: 'يحمي الشبكة عند قصر IGBT ويصفّي التشويش عالي التردد.', en: 'Protects mains if IGBT shorts and suppresses HF noise.' },
    },
    converter: {
      id: 'rectifier',
      zoneId: 'rectifier',
      title: { fr: 'Pont & filtre MKP', ar: 'جسر التقويم وMKP', en: 'Bridge & MKP filter' },
      inputLabel: '230 V~',
      outputLabel: '310 V pulsé',
      ref: 'BR1 · C1 (5 µF)',
      state: p.fault === 'mkp-open' || p.fault === 'igbt-short' ? 'fault' : 'live',
      danger: true,
      explain: { fr: 'Produit un bus continu pulsé ~310 V adapté à la résonance quasi-sinusoïdale.', ar: 'يولّد جهداً مستمراً ~310 V مناسبًا لدارة الرنين.', en: 'Generates pulsed ~310 V DC feeding the resonant tank.' },
    },
    sensors: [
      {
        id: 's-pan',
        zoneId: 'pan',
        label: { fr: 'Détection casserole', ar: 'كشف الإناء الحديدي', en: 'Pan sense' },
        value: sim.hasPan ? 'ACIER OK' : 'ABSENTE',
        ref: 'CT / FREQ',
        state: !sim.hasPan ? 'warn' : 'ok',
        explain: { fr: 'Sans récipient ferromagnétique, le MCU coupe la chauffe et émet des impulsions de recherche.', ar: 'دون إناء حديدي يوقف المعالج التسخين ويرسل نبضات بحث.', en: 'Without a ferrous pan, heating locks out and sends ping pulses.' },
      },
      {
        id: 's-ntc',
        zoneId: 'ntc',
        label: { fr: 'Sonde vitre NTC', ar: 'حسّاس حرارة الزجاج', en: 'Center glass NTC' },
        value: `${Math.round(p.glassTempC)} °C`,
        ref: 'NTC 100k',
        state: p.fault === 'ntc-glass' ? 'fault' : p.glassTempC > 160 ? 'warn' : 'active',
        explain: { fr: 'Mesure la chaleur du fond de casserole pour couper avant ébullition à sec.', ar: 'يقيس حرارة قاع الإناء لمنع الاحتراق الجاف.', en: 'Tracks pan base temperature to prevent dry-boil damage.' },
      },
    ],
    brain: {
      zoneId: 'mcu',
      title: { fr: 'Cerveau & résonance', ar: 'المتحكّم والرنين', en: 'MCU & ZVS control' },
      ref: 'U1 · PWM 20–35 kHz',
      badge: sim.heating ? `${sim.freqKhz} kHz` : 'VEILLE',
      state: sim.errorCode ? 'fault' : 'live',
      rules: [
        { text: sim.hasPan ? { fr: 'Casserole OK → autorisé', ar: 'الإناء موجود ← مسموح', en: 'Pan OK → enabled' } : { fr: 'Sans casserole → E0', ar: 'لا إناء ← E0', en: 'No pan → E0' }, state: sim.hasPan ? 'ok' : 'warn' },
        { text: p.fault === 'ntc-glass' ? { fr: 'Surchauffe vitre → E2', ar: 'سخونة زائدة ← E2', en: 'Overtemp → E2' } : { fr: `Vitre ${Math.round(p.glassTempC)} °C OK`, ar: `حرارة ${Math.round(p.glassTempC)}°C سليمة`, en: `Glass ${Math.round(p.glassTempC)} °C OK` }, state: p.fault === 'ntc-glass' ? 'fault' : 'ok' },
        { text: p.fault === 'fan-jam' ? { fr: 'Ventilo bloqué → E6', ar: 'المروحة متوقفة ← E6', en: 'Fan stalled → E6' } : { fr: 'Refroidissement OK', ar: 'التبريد سليم', en: 'Cooling OK' }, state: p.fault === 'fan-jam' ? 'fault' : 'ok' },
      ],
      explain: { fr: 'Ajuste la fréquence entre 20,5 kHz (fort) et 31 kHz (doux) pour doser la puissance sans pertes.', ar: 'يضبط التردد بين 20.5 و31 kHz للتحكم الدقيق بالقدرة.', en: 'Sweeps switching frequency to regulate pan power with ZVS efficiency.' },
    },
    branches: [
      {
        id: 'i-coil',
        zoneId: 'igbt',
        sensorIds: ['s-pan', 's-ntc'],
        powerRail: 'hv-dc',
        switchKind: 'inverter',
        switchLabel: { fr: 'IGBT quasi-résonant', ar: 'ترانزستور IGBT', en: 'Resonant IGBT' },
        switchRef: 'Q1 (1200 V) · C_RES',
        dutyPct: sim.heating ? p.powerPct / 100 : 0,
        organKind: 'coil',
        organLabel: { fr: 'Bobine cuivre L1', ar: 'الملف النحاسي L1', en: 'Copper spiral coil' },
        organValue: p.fault === 'igbt-short' ? 'COURT-CIRC.' : sim.heating ? `${sim.rawPowerW} W` : 'ARRÊT',
        state: p.fault === 'igbt-short' || p.fault === 'mkp-open' ? 'fault' : sim.heating ? 'on' : 'off',
        wireLabel: sim.heating ? `${sim.freqKhz} kHz` : undefined,
        danger: true,
        causalText: sim.heating
          ? { fr: `L’IGBT découpe le 310 V à ${sim.freqKhz} kHz : la bobine L1 génère un flux magnétique qui chauffe la casserole.`, ar: `يقطّع IGBT الجهد بتردد ${sim.freqKhz} kHz فيولّد الملف مجالاً يسخّن الإناء.`, en: `IGBT switches 310 V at ${sim.freqKhz} kHz so coil L1 induces heat inside the pan.` }
          : { fr: 'Découpage arrêté (pause, absence de casserole ou défaut sécurité).', ar: 'التقطيع متوقف حالياً للأمان أو غياب الإناء.', en: 'Switching halted (standby, missing pan, or fault lockout).' },
        ifText: sim.heating
          ? { fr: `une casserole acier est posée et la vitre = ${Math.round(p.glassTempC)} °C (sûr)`, ar: `الإناء الحديدي موجود وحرارة الزجاج ${Math.round(p.glassTempC)}°C`, en: `a steel pan is present and glass = ${Math.round(p.glassTempC)} °C` }
          : !sim.hasPan
          ? { fr: 'aucune casserole ferromagnétique n’est détectée', ar: 'لا يوجد إناء حديدي فوق الموقد', en: 'no ferromagnetic pan is detected' }
          : { fr: 'la plaque est en pause ou en défaut sécurité', ar: 'الموقد متوقف أو في حالة حماية', en: 'cooktop is paused or fault-locked' },
        thenText: sim.heating
          ? { fr: `l’IGBT découpe à ${sim.freqKhz} kHz pour injecter ${sim.rawPowerW} W dans la bobine.`, ar: `يقطّع IGBT بتردد ${sim.freqKhz} kHz بقدرة ${sim.rawPowerW} W.`, en: `IGBT switches at ${sim.freqKhz} kHz delivering ${sim.rawPowerW} W.` }
          : { fr: 'la bobine ne chauffe pas (impulsions de recherche E0 uniquement).', ar: 'يتوقف التسخين وتُرسل نبضات فحص E0.', en: 'coil stays off (E0 search pings only).' },
        techCheck: { fr: 'Tester IGBT Vce, diode roue libre et condensateur MKP 0,33 µF / 1200 V.', ar: 'افحص IGBT ومكثّف الرنين MKP الأخضر.', en: 'Check IGBT Vce, bridge rectifier, and 0.33 µF / 1200 V MKP cap.' },
        tpRef: 'TP_VCE',
        tpReading: `${sim.igbtPeakV} Vpk`,
        tpExpected: '700–1050 Vpk',
      },
      {
        id: 'i-pan',
        zoneId: 'pan',
        sensorIds: ['s-pan'],
        powerRail: 'hv-dc',
        switchKind: 'rectifier',
        switchLabel: { fr: 'Couplage magnétique', ar: 'اقتران مغناطيسي', en: 'Magnetic coupling' },
        switchRef: 'L1 ↔ ACIER',
        organKind: 'heater',
        organLabel: { fr: 'Fond de casserole', ar: 'قاع الإناء الحديدي', en: 'Steel pan base' },
        organValue: sim.heating ? `${Math.round(p.glassTempC)} °C` : sim.hasPan ? 'PRÊTE' : 'ABSENTE',
        state: !sim.hasPan ? 'off' : sim.heating ? 'on' : 'safe',
        causalText: { fr: 'Les courants de Foucault naissent directement dans le métal sans rougir la vitre.', ar: 'تتولّد التيارات الدوّامية داخل المعدن نفسه دون توهّج الزجاج.', en: 'Eddy currents heat the pan bottom directly while keeping glass cooler.' },
        ifText: sim.heating
          ? { fr: 'la bobine crée un champ magnétique alternatif face au fond acier', ar: 'يولّد الملف مجالاً مغناطيسياً أسفل الإناء الحديدي', en: 'the coil radiates alternating flux beneath steel' }
          : { fr: 'le champ magnétique est éteint', ar: 'المجال المغناطيسي متوقف', en: 'magnetic flux is off' },
        thenText: sim.heating
          ? { fr: `la casserole chauffe directement (${Math.round(p.glassTempC)} °C mesurés).`, ar: `يسخن قاع الإناء مباشرةً (${Math.round(p.glassTempC)}°C).`, en: `the pan heats directly (${Math.round(p.glassTempC)} °C).` }
          : { fr: 'aucune chaleur n’est transférée à la casserole.', ar: 'لا تنتقل حرارة إلى الإناء.', en: 'no heat transfers into the pan.' },
      },
      {
        id: 'i-fan',
        zoneId: 'fan',
        sensorIds: ['s-ntc'],
        powerRail: 'lv-dc',
        switchKind: 'relay',
        switchLabel: { fr: 'Commande 18 V DC', ar: 'تغذية المروحة 18 V', en: '18 V fan driver' },
        switchRef: 'Q_FAN · 18 V',
        organKind: 'fan',
        organLabel: { fr: 'Ventilateur IGBT', ar: 'مروحة التبريد', en: 'Cooling fan' },
        organValue: p.fault === 'fan-jam' ? 'BLOQUÉ' : sim.fanOn ? 'ACTIF' : 'ARRÊT',
        state: p.fault === 'fan-jam' ? 'fault' : sim.fanOn ? 'on' : 'off',
        causalText: { fr: 'Souffle de l’air sur les ailettes en aluminium pour garder l’IGBT au frais.', ar: 'تدفع الهواء عبر مبدّد الألمنيوم لتبريد IGBT.', en: 'Drives airflow across heatsink fins to keep the IGBT cool.' },
        ifText: p.fault === 'fan-jam'
          ? { fr: 'le ventilateur 18 V est bloqué', ar: 'مروحة التبريد 18 V عالقة', en: 'the 18 V cooling fan is stalled' }
          : sim.fanOn
          ? { fr: `la chauffe est active ou la vitre dépasse 48 °C (${Math.round(p.glassTempC)} °C)`, ar: `التسخين يعمل أو الحرارة > 48°C (${Math.round(p.glassTempC)}°C)`, en: `heating is active or glass > 48 °C (${Math.round(p.glassTempC)} °C)` }
          : { fr: 'la plaque est froide et en veille', ar: 'الموقد بارد وفي وضع استعداد', en: 'cooktop is cool and idle' },
        thenText: p.fault === 'fan-jam'
          ? { fr: 'erreur E6 et mise en sécurité thermique.', ar: 'رمز E6 وفصل حراري للأمان.', en: 'E6 fault trips thermal shutdown.' }
          : sim.fanOn
          ? { fr: 'le ventilateur 18 V refroidit le radiateur IGBT.', ar: 'تدفع المروحة الهواء البارد على المبدّد.', en: '18 V fan cools the IGBT heatsink.' }
          : { fr: 'le ventilateur reste éteint.', ar: 'تبقى المروحة متوقفة.', en: 'fan stays off.' },
      },
    ],
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// M-09 : Chargeur & BMS Li-Ion 4S (BMS·4S30A)
// ─────────────────────────────────────────────────────────────────────────────
export function buildBmsPcb2DSpec(p: BmsSimParams, sim: ReturnType<typeof computeBmsSim>): Pcb2DSpec {
  return {
    boardCode: 'BMS·4S30A',
    rev: 'rev A',
    voltageClass: '14,8 V nom / 16,8 V max',
    title: { fr: 'Schéma fonctionnel — Chargeur & BMS Li-Ion 4S', ar: 'مخطّط وظيفي — شاحن وBMS لبطارية 4S', en: 'Functional Flow — 4S Li-Ion Charger & BMS' },
    statusText: sim.errorCode ? `PROT ${sim.errorCode}` : `${sim.packV} V · Δ${sim.deltaMv} mV`,
    errorCode: sim.errorCode,
    summary: {
      fr: 'Le superviseur U1 (BMS4S) lit chaque cellule 18650 (B1–B4), la sonde NTC et le courant via SH1. Il pilote les MOSFET Q1 (CHG) et Q2 (DSG) ainsi que les résistances RB1/RB2 (47 Ω) en cas de déséquilibre ou d’anomalie.',
      ar: 'تقرأ شريحة U1 (BMS4S) كل خلية 18650 وحسّاس NTC وتيار الشانت SH1، وتقود الترانزستورين Q1 (CHG) وQ2 (DSG) ومقاومتي الموازنة RB1/RB2 عند أي خلل.',
      en: 'Controller U1 (BMS4S) monitors every 18650 cell (B1–B4), the NTC probe, and SH1 current, driving Q1 (CHG), Q2 (DSG), and RB1/RB2 (47 Ω) bleed resistors.',
    },
    source: {
      id: 'charger',
      title: { fr: 'Chargeur CC/CV 16,8 V', ar: 'شاحن CC/CV 16.8 V', en: '16.8 V CC/CV charger' },
      value: `${sim.currentA > 0 ? '+' : ''}${sim.currentA.toFixed(1)} A`,
      sub: { fr: `Pack ${sim.packV} V`, ar: `الحزمة ${sim.packV} V`, en: `Pack ${sim.packV} V` },
      protectionRef: 'F1 · SH1 (5 mΩ)',
      protectionOk: !sim.scpTrip,
      protectionLabel: sim.scpTrip ? { fr: 'Court-circuit SCP !', ar: 'قصر SCP!', en: 'Short circuit!' } : { fr: 'Shunt 5 mΩ OK', ar: 'الشانت سليم', en: '5 mΩ shunt OK' },
      kind: 'battery',
      state: sim.scpTrip ? 'fault' : p.running ? 'live' : 'off',
      explain: { fr: 'Alimente la chaîne de 4 cellules en courant constant puis tension constante précise à 16,80 V.', ar: 'يغذّي الخلايا الأربع بتيار ثابت ثم جهد ثابت 16.80 V.', en: 'Charges the 4S pack in constant current then 16.80 V constant voltage.' },
    },
    converter: {
      id: 'bus',
      zoneId: 'bus',
      title: { fr: 'Barrette & shunt', ar: 'الناقل والشانت', en: 'Power bus & shunt' },
      inputLabel: '16,8 V DC',
      outputLabel: `${sim.packV} V`,
      ref: 'BR1 · SH1 (5 mΩ)',
      state: sim.scpTrip ? 'fault' : 'live',
      explain: { fr: 'BR1 redresse l’entrée J_IN et SH1 mesure en continu le courant vers P+ pour détecter un court-circuit en < 300 µs.', ar: 'يقوّم BR1 دخل J_IN ويقيس الشانت SH1 التيار باستمرار نحو P+ لكشف القصر خلال أقل من 300 µs.', en: 'BR1 feeds J_IN into the bus while SH1 continuously senses pack current to P+ for < 300 µs SCP detection.' },
    },
    sensors: [
      {
        id: 's-cells',
        zoneId: 'cells',
        label: { fr: 'Écart cellules (ΔV)', ar: 'فرق الخلايا (ΔV)', en: 'Cell delta (ΔV)' },
        value: `${sim.deltaMv} mV`,
        ref: 'B1–B4',
        state: sim.ovpTrip || sim.uvpTrip ? 'fault' : sim.deltaMv >= 80 ? 'warn' : 'ok',
        explain: { fr: `Cellules : ${sim.cells.join(' / ')} V. Chaque prise B1–B4 est lue directement par U1 (broches 5 à 8).`, ar: `جهد الخلايا: ${sim.cells.join(' / ')} V. تُقرأ أطراف B1–B4 مباشرةً بواسطة U1 (الأطراف 5–8).`, en: `Cells: ${sim.cells.join(' / ')} V. Each B1–B4 tap is read directly by U1 (pins 5–8).` },
      },
      {
        id: 's-ntc',
        zoneId: 'ntc',
        label: { fr: 'Température pack', ar: 'حرارة البطارية', en: 'Pack temp NTC' },
        value: `${Math.round(p.cellTempC)} °C`,
        ref: 'NTC 10k',
        state: sim.otpTrip ? 'fault' : p.cellTempC > 45 ? 'warn' : 'active',
        explain: { fr: 'Coupe charge et décharge au-dessus de 55 °C pour protéger la chimie Li-Ion.', ar: 'تفصل الشحن والتفريغ فوق 55 °C لحماية الخلايا.', en: 'Blocks both CHG and DSG above 55 °C.' },
      },
    ],
    brain: {
      zoneId: 'mosfets',
      title: { fr: 'Superviseur U1 (BMS 4S)', ar: 'شريحة التحكّم U1 (BMS 4S)', en: 'U1 4S BMS controller' },
      ref: 'U1 · BMS4S (SOIC-8)',
      badge: sim.errorCode ?? 'ARMÉ',
      state: sim.errorCode && sim.errorCode !== 'BAL' ? 'fault' : 'live',
      rules: [
        { text: sim.ovpTrip ? { fr: 'Cell > 4,25 V → CHG OFF', ar: 'خلية > 4.25 V ← فصل شحن', en: 'Cell > 4.25 V → CHG OFF' } : { fr: 'Plage haute OK (< 4,25 V)', ar: 'الحد الأعلى سليم', en: 'High voltage OK' }, state: sim.ovpTrip ? 'fault' : 'ok' },
        { text: sim.uvpTrip ? { fr: 'Cell < 2,75 V → DSG OFF', ar: 'خلية < 2.75 V ← فصل تفريغ', en: 'Cell < 2.75 V → DSG OFF' } : { fr: 'Plage basse OK (> 2,75 V)', ar: 'الحد الأدنى سليم', en: 'Low voltage OK' }, state: sim.uvpTrip ? 'fault' : 'ok' },
        { text: sim.otpTrip || sim.scpTrip ? { fr: 'Coupure totale sécurité !', ar: 'فصل أمان شامل!', en: 'Full safety cutoff!' } : { fr: 'Temp & courant OK', ar: 'الحرارة والتيار سليم', en: 'Temp & current OK' }, state: sim.otpTrip || sim.scpTrip ? 'fault' : 'ok' },
      ],
      explain: { fr: 'U1 commande séparément les grilles de Q1 (CHG, broche 2), Q2 (DSG, broche 1) et les résistances RB1/RB2 (broches 3 et 4).', ar: 'تقود U1 باستقلال بوابتي Q1 (الطرف 2) وQ2 (الطرف 1) ومقاومتي الموازنة RB1/RB2 (الطرفين 3 و4).', en: 'U1 independently drives Q1 gate (CHG, pin 2), Q2 gate (DSG, pin 1), and bleed resistors RB1/RB2 (pins 3 & 4).' },
    },
    branches: [
      {
        id: 'b-chg',
        zoneId: 'mosfets',
        sensorIds: ['s-cells', 's-ntc'],
        powerRail: 'battery',
        switchKind: 'inverter',
        switchLabel: { fr: 'MOSFET Charge (CHG)', ar: 'ترانزستور الشحن', en: 'CHG MOSFET' },
        switchRef: 'U1 → Q1 (8 mΩ)',
        organKind: 'cells',
        organLabel: { fr: '4 cellules 18650', ar: '4 خلايا 18650', en: '4× 18650 pack' },
        organValue: sim.ovpTrip ? 'OVP COUPÉ' : sim.chgMosfetOn ? `+${sim.currentA.toFixed(1)} A` : 'FERMÉ',
        state: sim.ovpTrip || sim.otpTrip || sim.scpTrip ? 'fault' : sim.chgMosfetOn ? 'on' : 'off',
        wireLabel: sim.chgMosfetOn ? '16,8 V' : undefined,
        causalText: sim.chgMosfetOn
          ? { fr: 'Conditions sûres réunies : U1 pilote la grille de Q1 (CHG) qui ferme le retour de charge vers BR1−.', ar: 'جميع الشروط سليمة: تقود U1 بوابة Q1 (CHG) لإكمال مسار الشحن نحو BR1−.', en: 'All limits safe: U1 drives Q1 (CHG) gate to close the charging return path to BR1−.' }
          : { fr: 'U1 bloque Q1 (CHG) pour empêcher toute surcharge ou chauffe excessive.', ar: 'تحجب U1 الترانزستور Q1 (CHG) لمنع الشحن الزائد أو السخونة.', en: 'U1 turns off Q1 (CHG) to prevent overcharge or thermal stress.' },
        ifText: sim.ovpTrip
          ? { fr: `une cellule dépasse 4,25 V (max ${Math.max(...sim.cells).toFixed(2)} V)`, ar: `تجاوزت إحدى الخلايا 4.25 V`, en: `a cell exceeds 4.25 V (max ${Math.max(...sim.cells).toFixed(2)} V)` }
          : sim.otpTrip
          ? { fr: `la température batterie = ${Math.round(p.cellTempC)} °C (> 55 °C)`, ar: `حرارة البطارية ${Math.round(p.cellTempC)}°C (> 55°C)`, en: `pack temp = ${Math.round(p.cellTempC)} °C (> 55 °C)` }
          : sim.chgMosfetOn
          ? { fr: `toutes les cellules < 4,25 V et température sûre (${Math.round(p.cellTempC)} °C)`, ar: `الخلايا < 4.25 V والحرارة آمنة (${Math.round(p.cellTempC)}°C)`, en: `all cells < 4.25 V and temp is safe (${Math.round(p.cellTempC)} °C)` }
          : { fr: 'le mode décharge est actif ou le chargeur est coupé', ar: 'وضع التفريغ نشط أو الشاحن متوقف', en: 'discharging or charger is off' },
        thenText: sim.ovpTrip || sim.otpTrip || sim.scpTrip
          ? { fr: 'U1 ouvre le MOSFET Q1 (CHG) pour bloquer la charge.', ar: 'تفتح U1 الترانزستور Q1 (CHG) لوقف الشحن فوراً.', en: 'U1 opens CHG MOSFET Q1 immediately.' }
          : sim.chgMosfetOn
          ? { fr: `U1 rend Q1 passant et laisse entrer +${sim.currentA.toFixed(1)} A dans le pack 4S.`, ar: `تفعّل U1 الترانزستور Q1 ليسمح بدخول +${sim.currentA.toFixed(1)} A للحزمة.`, en: `U1 enables Q1 to pass +${sim.currentA.toFixed(1)} A into the 4S pack.` }
          : { fr: 'aucun courant de charge ne passe.', ar: 'لا يمر تيار شحن.', en: 'no charging current flows.' },
      },
      {
        id: 'b-bal',
        zoneId: 'balance',
        sensorIds: ['s-cells'],
        powerRail: 'lv-dc',
        switchKind: 'triac',
        switchLabel: { fr: 'Bleed équilibrage', ar: 'مقاومات موازنة', en: 'Bleed switch' },
        switchRef: 'U1 · RB1/RB2 (47 Ω)',
        organKind: 'heater',
        organLabel: { fr: 'Dissipation cellule haute', ar: 'تفريغ الخلية الأعلى', en: 'High-cell bleed' },
        organValue: sim.balancing ? '~85 mA' : 'INACTIF',
        state: p.fault === 'imbalance' ? 'fault' : sim.balancing ? 'on' : 'off',
        causalText: sim.balancing
          ? { fr: `Écart ΔV = ${sim.deltaMv} mV : U1 active RB1/RB2 (47 Ω CMS) pour décharger doucement la cellule la plus haute.`, ar: `فرق ${sim.deltaMv} mV: تفعّل U1 المقاومتين RB1/RB2 (47 Ω) لمساواة الخلايا.`, en: `Delta ${sim.deltaMv} mV: U1 switches RB1/RB2 (47 Ω SMD) to bleed the highest cell.` }
          : { fr: 'Cellules alignées : aucune dissipation nécessaire.', ar: 'الخلايا متوازنة حالياً.', en: 'Pack is balanced; bleed resistors remain idle.' },
        ifText: sim.balancing
          ? { fr: `l’écart entre cellules atteint ΔV = ${sim.deltaMv} mV`, ar: `فرق الجهد بين الخلايا ΔV = ${sim.deltaMv} mV`, en: `cell imbalance reaches ΔV = ${sim.deltaMv} mV` }
          : { fr: `les 4 cellules sont alignées (ΔV = ${sim.deltaMv} mV)`, ar: `الخلايا الأربع متوازنة (ΔV = ${sim.deltaMv} mV)`, en: `all 4 cells are aligned (ΔV = ${sim.deltaMv} mV)` },
        thenText: sim.balancing
          ? { fr: 'U1 active RB1/RB2 (47 Ω) pour décharger doucement la cellule la plus haute.', ar: 'تفعّل U1 المقاومتين RB1/RB2 لتفريغ الخلية الأعلى تدريجياً.', en: 'U1 switches RB1/RB2 (47 Ω) to gently discharge the highest cell.' }
          : { fr: 'l’équilibrage reste au repos.', ar: 'تبقى الموازنة متوقفة.', en: 'bleed bank remains idle.' },
      },
      {
        id: 'b-out',
        zoneId: 'output',
        sensorIds: ['s-cells', 's-ntc'],
        powerRail: 'battery',
        switchKind: 'relay',
        switchLabel: { fr: 'MOSFET Décharge (DSG)', ar: 'ترانزستور التفريغ', en: 'DSG MOSFET' },
        switchRef: 'U1 → Q2 (8 mΩ)',
        organKind: 'pc',
        organLabel: { fr: 'Sortie P+ / P−', ar: 'مخرج P+ / P−', en: 'Load output P+/P−' },
        organValue: sim.scpTrip ? 'SCP COUPÉ' : sim.uvpTrip ? 'UVP COUPÉ' : sim.dsgMosfetOn ? `${sim.packV} V OK` : 'OFF',
        state: sim.scpTrip || sim.uvpTrip || sim.otpTrip ? 'fault' : sim.dsgMosfetOn ? 'on' : 'off',
        wireLabel: sim.dsgMosfetOn ? `${sim.packV} V` : undefined,
        causalText: sim.dsgMosfetOn
          ? { fr: 'U1 pilote Q2 (DSG) : le pack alimente la sortie P+/P− en toute sécurité (P− relié par Q2).', ar: 'تقود U1 الترانزستور Q2 (DSG): تغذّي البطارية المخرج P+/P− بأمان.', en: 'U1 drives Q2 (DSG), safely enabling the P+/P− output return path.' }
          : { fr: 'U1 coupe Q2 (DSG) instantanément pour isoler la sortie et protéger les cellules lithium.', ar: 'تفصل U1 الترانزستور Q2 (DSG) فوراً لحماية الخلايا.', en: 'U1 turns off Q2 (DSG) immediately to isolate P+/P− and protect lithium cells.' },
        ifText: sim.scpTrip
          ? { fr: 'le shunt SH1 détecte un court-circuit en sortie', ar: 'الشانت SH1 يرصد قصراً في الخرج', en: 'shunt SH1 detects an output short circuit' }
          : sim.uvpTrip
          ? { fr: `une cellule chute sous 2,75 V (min ${Math.min(...sim.cells).toFixed(2)} V)`, ar: `انخفضت خلية دون 2.75 V`, en: `a cell drops below 2.75 V (min ${Math.min(...sim.cells).toFixed(2)} V)` }
          : sim.dsgMosfetOn
          ? { fr: 'toutes les cellules > 2,75 V et aucun court-circuit', ar: 'جميع الخلايا > 2.75 V ولا يوجد قصر', en: 'all cells > 2.75 V and no short circuit' }
          : { fr: 'le pack est coupé ou en surchauffe', ar: 'البطارية مفصولة أو ساخنة', en: 'pack is off or overheated' },
        thenText: sim.scpTrip || sim.uvpTrip || sim.otpTrip
          ? { fr: 'U1 ouvre Q2 (DSG) et isole instantanément la sortie P+/P−.', ar: 'تفتح U1 الترانزستور Q2 (DSG) وتفصل المخارج فوراً.', en: 'U1 opens DSG MOSFET Q2 to isolate P+/P− immediately.' }
          : sim.dsgMosfetOn
          ? { fr: `U1 maintient Q2 passant : P+/P− délivre ${sim.packV} V en sécurité.`, ar: `تُبقي U1 الترانزستور Q2 موصلاً لتوفير ${sim.packV} V بأمان.`, en: `U1 holds Q2 on so P+/P− safely outputs ${sim.packV} V.` }
          : { fr: 'aucun courant ne sort du pack.', ar: 'لا تيار يخرج من الحزمة.', en: 'no discharge current leaves the pack.' },
      },
    ],
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// M-10 : Chaudière murale à gaz (BOILER·24KW)
// ─────────────────────────────────────────────────────────────────────────────
export function buildBoilerPcb2DSpec(p: BoilerSimParams, sim: ReturnType<typeof computeBoilerSim>): Pcb2DSpec {
  return {
    boardCode: 'BOILER·24KW',
    rev: 'rev C',
    voltageClass: '230 V~ / 24 V DC',
    title: { fr: 'Schéma fonctionnel — Chaudière murale à gaz', ar: 'مخطّط وظيفي — المرجل الجداري بالغاز', en: 'Functional Flow — Wall-Hung Gas Boiler' },
    statusText: sim.errorCode ? `ERR ${sim.errorCode}` : `${sim.powerKw} kW · ${Math.round(p.flowTempC)} °C`,
    errorCode: sim.errorCode,
    summary: {
      fr: 'Avant d’ouvrir la vanne gaz, la carte vérifie la pression d’eau, la température limite et le tirage de l’extracteur. Dès l’étincelle, la sonde d’ionisation (µA) confirme la flamme bleue.',
      ar: 'قبل فتح الغاز تتحقق اللوحة من ضغط الماء والحرارة وسحب الدخان. بعد الشرارة يؤكد قطب التأيّن (µA) استقرار اللهب.',
      en: 'Before opening gas, the PCB checks pressure, high-limit temp, and flue draft. Ionization (µA) confirms a stable blue flame.',
    },
    source: {
      id: 'pcb',
      title: { fr: 'Alimentation 230 V~', ar: 'تغذية 230 V', en: '230 V~ mains feed' },
      value: sim.burnerOn ? `${sim.powerKw} kW th.` : 'VEILLE',
      sub: { fr: `Pression ${p.pressureBar.toFixed(1)} bar`, ar: `الضغط ${p.pressureBar.toFixed(1)} بار`, en: `Loop ${p.pressureBar.toFixed(1)} bar` },
      protectionRef: 'F1 · KLIXON 95°C',
      protectionOk: !sim.overheat,
      protectionLabel: sim.overheat ? { fr: 'Surchauffe F20 !', ar: 'سخونة زائدة F20!', en: 'Overheat F20!' } : { fr: 'Sécurités OK', ar: 'الأمان سليم', en: 'Limits OK' },
      kind: 'mains',
      state: sim.overheat ? 'fault' : 'live',
      explain: { fr: 'Alimente la pompe, l’extracteur et le transformateur basse tension des vannes gaz.', ar: 'تغذّي المضخّة ومروحة السحب ومحوّل صمّام الغاز.', en: 'Powers circulation pump, flue fan, and 24 V gas valve supply.' },
    },
    converter: {
      id: 'exchanger',
      zoneId: 'exchanger',
      title: { fr: 'Transfo 24 V & chaîne', ar: 'محوّل 24 V وسلسلة الأمان', en: '24 V safety chain' },
      inputLabel: '230 V~',
      outputLabel: '24 V DC',
      ref: 'GV1 · PRESS · AIR',
      state: !sim.pressureOk || !sim.airOk ? 'fault' : 'live',
      explain: { fr: 'Si un seul contact (eau, air ou surchauffe) s’ouvre, le 24 V tombe et ferme la vanne gaz.', ar: 'إذا انفتح أي قاطع أمان ينقطع جهد 24 V ويُغلق الغاز فوراً.', en: 'Any open limit drops 24 V immediately, closing the gas valve.' },
    },
    sensors: [
      {
        id: 's-press',
        zoneId: 'vessel',
        label: { fr: 'Pression circuit eau', ar: 'ضغط ماء التدفئة', en: 'Water pressure' },
        value: `${p.pressureBar.toFixed(1)} bar`,
        ref: 'PR_H2O',
        state: !sim.pressureOk ? 'fault' : p.pressureBar > 2.2 ? 'warn' : 'ok',
        explain: { fr: 'Doit rester entre 1,0 et 2,0 bar ; sous 0,7 bar la chaudière passe en défaut F22.', ar: 'يجب أن يبقى بين 1 و2 بار؛ أقل من 0.7 يظهر F22.', en: 'Must stay between 1.0–2.0 bar; below 0.7 trips F22.' },
      },
      {
        id: 's-ion',
        zoneId: 'ionization',
        label: { fr: 'Courant d’ionisation', ar: 'تيار تأيّن اللهب', en: 'Flame ionization' },
        value: `${sim.flameIonUa} µA`,
        ref: 'ION',
        state: p.fault === 'no-flame' ? 'fault' : sim.burnerOn ? 'ok' : 'off',
        explain: { fr: 'La flamme ionise l’air et laisse passer quelques µA : preuve absolue que le gaz brûle bien.', ar: 'يؤكّد مرور بضعة ميكرو أمبير وجود اللهب بأمان.', en: 'Conductive flame passes µA to prove safe combustion.' },
      },
    ],
    brain: {
      zoneId: 'pcb',
      title: { fr: 'Automate de sécurité', ar: 'معالج أمان الغاز', en: 'Burner safety MCU' },
      ref: 'MCU · F20–F32',
      badge: sim.errorCode ?? (sim.burnerOn ? 'FLAMME OK' : 'VEILLE'),
      state: sim.errorCode ? 'fault' : 'live',
      rules: [
        { text: sim.pressureOk ? { fr: 'Eau OK (≥ 0,7 bar)', ar: 'الضغط سليم', en: 'Pressure OK' } : { fr: 'Manque d’eau → F22', ar: 'نقص ماء ← F22', en: 'Low water → F22' }, state: sim.pressureOk ? 'ok' : 'fault' },
        { text: sim.airOk ? { fr: 'Tirage extracteur OK', ar: 'سحب الهواء سليم', en: 'Draft proven' } : { fr: 'Défaut air → F32', ar: 'عطل تهوية ← F32', en: 'Draft fault → F32' }, state: sim.airOk ? 'ok' : 'fault' },
        { text: p.fault === 'no-flame' ? { fr: 'Ionisation 0 µA → F28', ar: 'غياب اللهب ← F28', en: 'No flame → F28' } : sim.burnerOn ? { fr: `Flamme ${sim.flameIonUa} µA OK`, ar: `اللهب ${sim.flameIonUa} µA`, en: `Flame ${sim.flameIonUa} µA` } : { fr: 'Brûleur éteint', ar: 'الشعلة مطفأة', en: 'Burner idle' }, state: p.fault === 'no-flame' ? 'fault' : sim.burnerOn ? 'ok' : 'off' },
      ],
      explain: { fr: 'Impose l’ordre strict : pré-purge → étincelle → ouverture gaz → contrôle ionisation.', ar: 'يفرض التسلسل الآمن: تهوية ← شرارة ← فتح غاز ← كشف اللهب.', en: 'Enforces strict sequence: purge → spark → gas → flame proof.' },
    },
    branches: [
      {
        id: 'g-fan',
        zoneId: 'fan',
        sensorIds: ['s-press'],
        powerRail: 'ac',
        switchKind: 'triac',
        switchLabel: { fr: 'Extracteur fumées', ar: 'مروحة السحب', en: 'Flue fan driver' },
        switchRef: 'TR_FAN · 230 V',
        organKind: 'fan',
        organLabel: { fr: 'Ventilateur extraction', ar: 'مروحة سحب الدخان', en: 'Flue extractor' },
        organValue: !sim.airOk ? 'F32 HS' : sim.fanOn ? 'PURGE ON' : 'ARRÊT',
        state: !sim.airOk ? 'fault' : sim.fanOn ? 'on' : 'off',
        causalText: { fr: 'Évacue les fumées et crée la dépression exigée avant l’étincelle.', ar: 'تطرد الدخان وتخلق السحب اللازم قبل الإشعال.', en: 'Evacuates flue gas and proves draft before ignition.' },
        ifText: !sim.airOk
          ? { fr: 'le pressostat d’air ne détecte aucun tirage', ar: 'حسّاس الهواء لا يرصد سحباً', en: 'the air pressure switch sees no draft' }
          : sim.fanOn
          ? { fr: 'il y a une demande de chauffe ou de pré-purge', ar: 'يوجد طلب تسخين أو تهوية', en: 'heat demand or pre-purge is active' }
          : { fr: 'la chaudière est en veille', ar: 'المرجل في وضع استعداد', en: 'boiler is in standby' },
        thenText: !sim.airOk
          ? { fr: 'défaut F32 : l’étincelle et le gaz sont interdits.', ar: 'خطأ F32: يُمنع الإشعال وفتح الغاز.', en: 'F32 fault locks out spark and gas.' }
          : sim.fanOn
          ? { fr: 'l’extracteur tourne pour évacuer les fumées.', ar: 'تعمل المروحة لطرد الدخان.', en: 'flue extractor spins to vent exhaust.' }
          : { fr: 'l’extracteur s’arrête.', ar: 'تتوقف مروحة السحب.', en: 'extractor stops.' },
      },
      {
        id: 'g-burn',
        zoneId: 'burner',
        sensorIds: ['s-ion', 's-press'],
        powerRail: 'lv-dc',
        switchKind: 'lock',
        switchLabel: { fr: 'Double vanne gaz', ar: 'صمّام الغاز المزدوج', en: 'Dual gas valve' },
        switchRef: 'GV1 (24 V DC)',
        organKind: 'flame',
        organLabel: { fr: 'Brûleur flamme bleue', ar: 'شعلة الغاز الزرقاء', en: 'Premix burner' },
        organValue: p.fault === 'no-flame' ? 'F28 COUPÉ' : sim.burnerOn ? `${sim.powerKw} kW` : 'FERMÉ',
        state: p.fault === 'no-flame' || sim.overheat ? 'fault' : sim.burnerOn ? 'on' : 'off',
        wireLabel: sim.burnerOn ? '24 V OPEN' : undefined,
        danger: true,
        causalText: sim.burnerOn
          ? { fr: `Sécurités vertes : la vanne gaz module le brûleur à ${sim.powerKw} kW et l’ionisation mesure ${sim.flameIonUa} µA.`, ar: `الأمان مكتمل: يفتح الصمّام وتشتعل الشعلة بقدرة ${sim.powerKw} kW.`, en: `Limits proven: gas valve feeds ${sim.powerKw} kW flame confirmed at ${sim.flameIonUa} µA.` }
          : { fr: 'Vanne gaz fermée par sécurité (< 1 s).', ar: 'صمّام الغاز مغلق للأمان.', en: 'Gas valve safely shut (< 1 s).' },
        ifText: sim.burnerOn
          ? { fr: `pression = ${p.pressureBar.toFixed(1)} bar, air OK, temp < 95 °C et flamme = ${sim.flameIonUa} µA`, ar: `الضغط ${p.pressureBar.toFixed(1)} بار والتهوية سليمة واللهب ${sim.flameIonUa} µA`, en: `pressure = ${p.pressureBar.toFixed(1)} bar, draft OK, temp < 95 °C, and flame = ${sim.flameIonUa} µA` }
          : p.fault === 'no-flame'
          ? { fr: 'la sonde d’ionisation mesure 0 µA (pas de flamme)', ar: 'تيار التأيّن = 0 µA (غياب اللهب)', en: 'ionization rod reads 0 µA (no flame)' }
          : { fr: 'une sécurité est ouverte ou l’eau est assez chaude', ar: 'أحد شروط الأمان مفتوح أو الحرارة مكتملة', en: 'a safety limit is open or setpoint is met' },
        thenText: sim.burnerOn
          ? { fr: `la double vanne gaz s’ouvre pour fournir ${sim.powerKw} kW.`, ar: `يفتح صمّام الغاز لإعطاء ${sim.powerKw} kW.`, en: `dual gas valve opens to deliver ${sim.powerKw} kW.` }
          : p.fault === 'no-flame'
          ? { fr: 'la vanne gaz se referme en < 1 s (défaut F28).', ar: 'يُغلق صمّام الغاز خلال أقل من ثانية (F28).', en: 'gas valve shuts in < 1 s (F28 lockout).' }
          : { fr: 'la vanne gaz reste fermée.', ar: 'يبقى صمّام الغاز مغلقاً.', en: 'gas valve stays closed.' },
      },
      {
        id: 'g-pump',
        zoneId: 'pump',
        sensorIds: ['s-press'],
        powerRail: 'ac',
        switchKind: 'relay',
        switchLabel: { fr: 'Relais circulateur', ar: 'مرحّل المضخّة', en: 'Pump relay' },
        switchRef: 'K_PMP · 230 V',
        organKind: 'pump',
        organLabel: { fr: 'Circulateur chauffage', ar: 'مضخّة التدوير', en: 'Circulation pump' },
        organValue: sim.pumpFault ? 'F24 BLOQUÉ' : sim.pumpOn ? `${Math.round(p.flowTempC)} °C` : 'ARRÊT',
        state: sim.pumpFault ? 'fault' : sim.pumpOn ? 'on' : 'off',
        causalText: { fr: 'Fait circuler l’eau chaude de l’échangeur inox vers les radiateurs.', ar: 'تدفع الماء الساخن من المبادل نحو الرادياتورات.', en: 'Moves heated water from the exchanger out to radiators.' },
        ifText: sim.pumpFault
          ? { fr: 'le rotor du circulateur est grippé', ar: 'محور المضخّة عالق', en: 'the circulation pump rotor is seized' }
          : sim.pumpOn
          ? { fr: `pression OK (${p.pressureBar.toFixed(1)} bar) et eau à ${Math.round(p.flowTempC)} °C`, ar: `الضغط سليم (${p.pressureBar.toFixed(1)} بار) والماء ${Math.round(p.flowTempC)}°C`, en: `pressure OK (${p.pressureBar.toFixed(1)} bar) and flow at ${Math.round(p.flowTempC)} °C` }
          : { fr: 'aucune circulation n’est demandée', ar: 'لا حاجة لتدوير الماء الآن', en: 'no circulation demand is active' },
        thenText: sim.pumpFault
          ? { fr: 'défaut F24 : la chaudière stoppe pour éviter l’ébullition.', ar: 'خطأ F24: يتوقف المرجل لمنع الغليان.', en: 'F24 lockout stops burner to prevent boiling.' }
          : sim.pumpOn
          ? { fr: 'l’eau chaude circule vers les radiateurs.', ar: 'يدور الماء الساخن نحو الرادياتورات.', en: 'hot water circulates out to radiators.' }
          : { fr: 'la pompe reste à l’arrêt.', ar: 'تبقى المضخّة متوقفة.', en: 'pump remains stopped.' },
      },
    ],
  };
}

