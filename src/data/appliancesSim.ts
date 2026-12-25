import { TriText } from './realMachines';

// ─────────────────────────────────────────────────────────────────────────────
// M-02 : Lave-vaisselle (Dishwasher)
// ─────────────────────────────────────────────────────────────────────────────
export type DishPhase = 'fill' | 'heat' | 'wash' | 'drain' | 'dry';
export type DishFaultId = 'none' | 'aquastop' | 'heater-open' | 'pump-jam' | 'ntc-drift' | 'turbidity' | 'door-switch';
export type DishSubId = 'arms' | 'aquastop' | 'circ' | 'heater' | 'drain' | 'turbidity' | 'door' | 'pcb';

export const DISH_PHASES: { id: DishPhase; step: string; label: TriText; targetWaterPct: number; durationSec: number }[] = [
  { id: 'fill', step: '1', label: { fr: 'Remplissage', ar: 'التعبئة', en: 'Fill' }, targetWaterPct: 72, durationSec: 6 },
  { id: 'heat', step: '2', label: { fr: 'Chauffage', ar: 'التسخين', en: 'Heat' }, targetWaterPct: 72, durationSec: 8 },
  { id: 'wash', step: '3', label: { fr: 'Lavage jets', ar: 'الغسل بالرشّ', en: 'Spray wash' }, targetWaterPct: 72, durationSec: 10 },
  { id: 'drain', step: '4', label: { fr: 'Vidange', ar: 'التصريف', en: 'Drain' }, targetWaterPct: 0, durationSec: 6 },
  { id: 'dry', step: '5', label: { fr: 'Séchage', ar: 'التجفيف', en: 'Dry' }, targetWaterPct: 0, durationSec: 7 },
];

export const DISH_FAULTS: { id: DishFaultId; code: string; label: TriText; hint: TriText }[] = [
  { id: 'none', code: 'OK', label: { fr: 'Fonctionnement normal', ar: 'تشغيل طبيعي', en: 'Normal operation' }, hint: { fr: 'Jets, chauffage, pompe et capteurs conformes.', ar: 'الرشّ والتسخين والمضخّة والحسّاسات طبيعية.', en: 'Spray, heating, pump and sensors nominal.' } },
  { id: 'aquastop', code: 'E15', label: { fr: 'Fuite bac / Aquastop actif', ar: 'تسرّب ماء / تفعيل Aquastop', en: 'Base leak / Aquastop' }, hint: { fr: 'Le flotteur polystyrène en fond de cuve coupe l’électrovanne et force la pompe de vidange.', ar: 'العوّامة السفلية تغلق الصمّام وتُشغّل مضخّة التصريف باستمرار.', en: 'The base tray float cuts the inlet valve and runs the drain pump continuously.' } },
  { id: 'heater-open', code: 'E09', label: { fr: 'Tunnel chauffant coupé', ar: 'سخّان التدفق مقطوع', en: 'Flow heater open' }, hint: { fr: 'Mesurez ~26 Ω hors tension sur le tunnel chauffant et vérifiez le relais K1 sur la carte.', ar: 'قِس ~26 Ω على السخّان دون كهرباء وافحص المرحّل K1 على البطاقة.', en: 'Measure ~26 Ω unpowered across the heater element and inspect relay K1.' } },
  { id: 'pump-jam', code: 'E24', label: { fr: 'Pompe de vidange bloquée', ar: 'مضخّة التصريف مسدودة', en: 'Drain pump jammed' }, hint: { fr: 'Débris dans le clapet anti-retour ou la turbine ; la pompe surchauffe sans évacuer l’eau.', ar: 'بقايا طعام تعيق العنفة؛ ترتفع حرارة المضخّة دون تصريف الماء.', en: 'Debris blocking check valve or impeller; pump heats up without draining.' } },
  { id: 'ntc-drift', code: 'E11', label: { fr: 'Sonde NTC dérivée', ar: 'انحراف حسّاس الحرارة NTC', en: 'NTC sensor drifted' }, hint: { fr: 'Lecture de température faussée : l’eau reste tiède ou le chauffage s’interrompt.', ar: 'قراءة حرارة خاطئة فتبقى المياه فاترة أو يتوقف التسخين.', en: 'Skewed temperature reading leaves water lukewarm or stops heating.' } },
  { id: 'turbidity', code: 'E04', label: { fr: 'Capteur turbidité encrassé', ar: 'حسّاس العكارة متّسخ', en: 'Turbidity sensor fouled' }, hint: { fr: 'La photodiode IR ne reçoit plus assez de lumière : la carte croit l’eau très sale et rallonge le lavage.', ar: 'الدايود الضوئي لا يستقبل ضوءاً كافياً فتعتقد اللوحة أن الماء عكر جداً.', en: 'IR photodiode sees dim light so the MCU assumes dirty water and extends wash.' } },
  { id: 'door-switch', code: 'E06', label: { fr: 'Micro-contact porte HS', ar: 'مفتاح الباب معطّل', en: 'Door switch open' }, hint: { fr: 'Sans retour de porte fermée, la carte interdit l’arrivée d’eau et le démarrage des bras.', ar: 'بدون إشارة إغلاق الباب تمنع اللوحة التعبئة وتشغيل الأذرع.', en: 'Without closed-door feedback, fill and spray pumps remain disabled.' } },
];

export const DISH_SUBSYSTEMS: { id: DishSubId; code: string; label: TriText; role: TriText; nominal: TriText }[] = [
  { id: 'arms', code: 'BR1', label: { fr: 'Bras de lavage rotatifs', ar: 'أذرع الرشّ الدوّارة', en: 'Rotating spray arms' }, role: { fr: 'Tournent uniquement par réaction hydraulique grâce à l’eau sous pression envoyée par la pompe de cyclage.', ar: 'تدور بفعل ردّ فعل ضغط الماء القادم من مضخّة التدوير.', en: 'Spin purely by hydraulic reaction from pressurized water jets.' }, nominal: { fr: '0,4–0,8 bar · 25–45 tr/min', ar: '0.4–0.8 بار · 25–45 د/د', en: '0.4–0.8 bar · 25–45 rpm' } },
  { id: 'aquastop', code: 'AQ1', label: { fr: 'Aquastop & flotteur', ar: 'صمّام Aquastop والعوّامة', en: 'Aquastop & float' }, role: { fr: 'Électrovanne de sécurité + contact flotteur de fond de cuve coupant l’eau en cas de fuite.', ar: 'صمّام أمان مع عوّامة سفلية يقطعان الماء فوراً عند التسرّب.', en: 'Safety inlet solenoid + base float switch cutting water on leak.' }, nominal: { fr: '230 V~ · R ≈ 3,6 kΩ', ar: '230 V~ · R ≈ 3.6 kΩ', en: '230 V~ · R ≈ 3.6 kΩ' } },
  { id: 'circ', code: 'PC1', label: { fr: 'Pompe de cyclage', ar: 'مضخّة التدوير', en: 'Circulation pump' }, role: { fr: 'Met l’eau en pression vers les bras gicleurs supérieur et inférieur à travers le tunnel chauffant.', ar: 'تضخّ الماء بضغط عالٍ نحو الأذرع عبر السخّان.', en: 'Pressurizes wash water through the flow heater into the spray arms.' }, nominal: { fr: '230 V~ · 75–110 W', ar: '230 V~ · 75–110 W', en: '230 V~ · 75–110 W' } },
  { id: 'heater', code: 'EH1', label: { fr: 'Tunnel chauffant + NTC', ar: 'السخّان الفوري + NTC', en: 'Flow heater + NTC' }, role: { fr: 'Chauffe l’eau en circulation entre 50 °C et 70 °C et réchauffe l’enceinte pendant le séchage.', ar: 'يسخّن الماء الجاري بين 50 و70 °C ويساعد على التجفيف.', en: 'Heats circulating water to 50–70 °C and warms the tub for drying.' }, nominal: { fr: '1800–2100 W · ~26 Ω', ar: '1800–2100 W · ~26 Ω', en: '1800–2100 W · ~26 Ω' } },
  { id: 'drain', code: 'PV1', label: { fr: 'Pompe de vidange', ar: 'مضخّة التصريف', en: 'Drain pump' }, role: { fr: 'Évacue l’eau chargée avant le rinçage, en fin de cycle et en urgence lors d’un déclenchement Aquastop.', ar: 'تصرّف الماء قبل الشطف وفي نهاية الدورة وعند الطوارئ.', en: 'Clears greywater before rinse, at cycle end, and during Aquastop alarm.' }, nominal: { fr: '230 V~ · 30 W · ~160 Ω', ar: '230 V~ · 30 W · ~160 Ω', en: '230 V~ · 30 W · ~160 Ω' } },
  { id: 'turbidity', code: 'TB1', label: { fr: 'Capteur optique turbidité', ar: 'حسّاس عكارة الماء', en: 'Optical turbidity sensor' }, role: { fr: 'Une LED infrarouge traverse l’eau vers un phototransistor pour mesurer la clarté et adapter la durée.', ar: 'يمرّ شعاع تحت أحمر عبر الماء لقياس درجة نقائه وضبط زمن الغسل.', en: 'IR LED shines across water to a phototransistor to sense soil level.' }, nominal: { fr: '0,6 V (sale) → 4,2 V (claire)', ar: '0.6 V (عكر) ← 4.2 V (نقي)', en: '0.6 V (dirty) → 4.2 V (clear)' } },
  { id: 'door', code: 'SW1', label: { fr: 'Contact de porte', ar: 'مفتاح الباب', en: 'Door interlock' }, role: { fr: 'Coupe instantanément la pompe et le chauffage si la porte est entrouverte.', ar: 'يقطع المضخّة والسخّان فوراً عند فتح الباب.', en: 'Immediately cuts pump and heater whenever the door opens.' }, nominal: { fr: 'Contact sec NO/NC', ar: 'تماس ميكانيكي NO/NC', en: 'Dry switch NO/NC' } },
  { id: 'pcb', code: 'PCB', label: { fr: 'Carte de commande', ar: 'لوحة التحكّم والقدرة', en: 'Main control PCB' }, role: { fr: 'Alimente la logique via LNK304, commande le chauffage par relais et les pompes par triacs.', ar: 'تغذّي المعالج عبر LNK304 وتقود السخّان بمرحّل والمضخّات بترياك.', en: 'Powers logic via LNK304, switches heater with relay and pumps with triacs.' }, nominal: { fr: '230 V~ → 12 V / 5 V', ar: '230 V~ ← 12 V / 5 V', en: '230 V~ → 12 V / 5 V' } },
];

export interface DishSimParams {
  phase: DishPhase;
  running: boolean;
  doorClosed: boolean;
  targetTempC: number;
  waterTempC: number;
  waterLevelPct: number;
  soilLevelPct: number;
  fault: DishFaultId;
  timeSec: number;
}

export function computeDishSim(p: DishSimParams) {
  const meta = DISH_PHASES.find((x) => x.id === p.phase) ?? DISH_PHASES[0];
  const leak = p.fault === 'aquastop';
  const doorOk = p.doorClosed && p.fault !== 'door-switch';
  const canRun = p.running && doorOk;

  const inletOn = canRun && !leak && p.phase === 'fill' && p.waterLevelPct < meta.targetWaterPct - 1;
  const circOn = canRun && !leak && (p.phase === 'heat' || p.phase === 'wash') && p.waterLevelPct >= 30;
  const ntcMeasTempC = p.fault === 'ntc-drift' ? Math.min(100, p.waterTempC + 38) : p.waterTempC;
  const heaterOn = canRun && !leak && p.phase === 'heat' && circOn && ntcMeasTempC < p.targetTempC - 0.5 && p.fault !== 'heater-open';
  const dryOn = canRun && !leak && p.phase === 'dry';
  const drainOn = (canRun && p.phase === 'drain' && p.waterLevelPct > 1) || (leak && p.running);
  const pumpJammed = drainOn && p.fault === 'pump-jam';
  const armRpm = circOn ? 38 : 0;
  const turbidityV = p.fault === 'turbidity' ? 0.55 : +(4.2 - (p.soilLevelPct / 100) * 3.3).toFixed(2);
  const ntcKOhm = 10 * Math.exp(3950 * (1 / (ntcMeasTempC + 273.15) - 1 / 298.15));

  const totalPowerW = Math.round(8 + (heaterOn ? 1950 : 0) + (dryOn ? 320 : 0) + (circOn ? 95 : 0) + (drainOn ? (pumpJammed ? 48 : 30) : 0) + (inletOn ? 9 : 0));
  const mainsCurrentA = +(totalPowerW / 230).toFixed(2);

  let errorCode: string | null = null;
  if (leak) errorCode = 'E15';
  else if (p.fault === 'door-switch' && p.running) errorCode = 'E06';
  else if (p.fault === 'heater-open' && p.running && p.phase === 'heat') errorCode = 'E09';
  else if (p.fault === 'pump-jam' && p.running && p.phase === 'drain') errorCode = 'E24';
  else if (p.fault === 'ntc-drift' && (p.phase === 'heat' || p.phase === 'wash')) errorCode = 'E11';
  else if (p.fault === 'turbidity' && p.phase === 'wash') errorCode = 'E04';

  return {
    meta,
    leak,
    inletOn,
    circOn,
    heaterOn,
    dryOn,
    drainOn,
    pumpJammed,
    armRpm,
    turbidityV,
    ntcMeasTempC,
    ntcKOhm,
    totalPowerW,
    mainsCurrentA,
    errorCode,
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// M-03 : Réfrigérateur Inverter (Inverter Fridge)
// ─────────────────────────────────────────────────────────────────────────────
export type FridgeMode = 'normal' | 'boost' | 'defrost' | 'eco';
export type FridgeFaultId = 'none' | 'ipm-fault' | 'compressor-lock' | 'defrost-heater' | 'ntc-fridge' | 'fan-jam' | 'gas-leak';
export type FridgeSubId = 'compressor' | 'ipm' | 'evap' | 'condenser' | 'capillary' | 'defrost' | 'ntc' | 'door';

export const FRIDGE_MODES: { id: FridgeMode; step: string; label: TriText; targetFreqHz: number }[] = [
  { id: 'normal', step: '1', label: { fr: 'Normal', ar: 'عادي', en: 'Normal' }, targetFreqHz: 58 },
  { id: 'boost', step: '2', label: { fr: 'Super Cool', ar: 'تبريد سريع', en: 'Super Cool' }, targetFreqHz: 108 },
  { id: 'defrost', step: '3', label: { fr: 'Dégivrage', ar: 'إذابة الجليد', en: 'Defrost' }, targetFreqHz: 0 },
  { id: 'eco', step: '4', label: { fr: 'Éco maintien', ar: 'اقتصادي', en: 'Eco hold' }, targetFreqHz: 34 },
];

export const FRIDGE_FAULTS: { id: FridgeFaultId; code: string; label: TriText; hint: TriText }[] = [
  { id: 'none', code: 'OK', label: { fr: 'Fonctionnement normal', ar: 'تشغيل طبيعي', en: 'Normal operation' }, hint: { fr: 'Compresseur BLDC modulé, échanges froids/chauds équilibrés.', ar: 'الضاغط يعمل بتردد متغيّر والتبادل الحراري متوازن.', en: 'BLDC compressor modulated smoothly, thermal balance nominal.' } },
  { id: 'ipm-fault', code: 'F01', label: { fr: 'Module IPM en défaut', ar: 'عطل وحدة القدرة IPM', en: 'IPM module fault' }, hint: { fr: 'Vérifiez le bus DC 325 V, l’équilibre des 3 phases U/V/W et la présence de court-circuit IGBT.', ar: 'افحص ناقل 325 V المستمر وتوازن الأطوار الثلاثة U/V/W وسلامة IGBT.', en: 'Check the 325 V DC bus, balanced U/V/W resistance, and shorted IGBTs.' } },
  { id: 'compressor-lock', code: 'F02', label: { fr: 'Compresseur bloqué', ar: 'انحشار الضاغط', en: 'Compressor locked' }, hint: { fr: 'Surintensité au démarrage : le module IPM coupe en sécurité après 3 tentatives.', ar: 'تيار زائد عند الإقلاع؛ تفصل وحدة IPM للحماية تلقائياً.', en: 'Overcurrent on startup: IPM trips into lockout protection.' } },
  { id: 'defrost-heater', code: 'F03', label: { fr: 'Résistance dégivrage coupée', ar: 'سخّان إذابة الجليد مقطوع', en: 'Defrost heater open' }, hint: { fr: 'L’évaporateur se prend en glace : mesurez la résistance de dégivrage (~240 Ω) et le thermofusible.', ar: 'يتراكم الجليد على المبخّر: قِس السخّان (~240 Ω) والمنصهر الحراري.', en: 'Evaporator ices up: check defrost heater (~240 Ω) and thermal fuse.' } },
  { id: 'ntc-fridge', code: 'F04', label: { fr: 'Sonde CTN frigo coupée', ar: 'انقطاع حسّاس الحرارة CTN', en: 'Fridge NTC open' }, hint: { fr: 'Sans lecture CTN, le MCU passe en marche dégradée (cycle minuté fixe).', ar: 'بدون قراءة CTN يعمل المعالج بدورة احتياطية ثابتة.', en: 'Without NTC reading, the MCU falls back to timed fail-safe duty.' } },
  { id: 'fan-jam', code: 'F05', label: { fr: 'Ventilateur évaporateur HS', ar: 'مروحة المبخّر متوقفة', en: 'Evaporator fan jammed' }, hint: { fr: 'L’air froid reste piégé au congélateur et la partie frigo se réchauffe.', ar: 'يحتبس الهواء البارد بالمجمّد وترتفع حرارة الثلاجة.', en: 'Cold air stays trapped in freezer and the fridge compartment warms up.' } },
  { id: 'gas-leak', code: 'F06', label: { fr: 'Manque de gaz R600a', ar: 'نقص غاز التبريد R600a', en: 'Low R600a refrigerant' }, hint: { fr: 'Le compresseur tourne à fond (115 Hz) sans faire descendre la température ni chauffer le condenseur.', ar: 'يدور الضاغط بأقصى سرعة دون انخفاض الحرارة أو سخونة المكثّف.', en: 'Compressor races at max Hz while temperatures stay warm and condenser stays cool.' } },
];

export const FRIDGE_SUBSYSTEMS: { id: FridgeSubId; code: string; label: TriText; role: TriText; nominal: TriText }[] = [
  { id: 'compressor', code: 'COMP', label: { fr: 'Compresseur BLDC Inverter', ar: 'ضاغط BLDC إنفرتر', en: 'BLDC inverter compressor' }, role: { fr: 'Adapte sa vitesse de 30 à 120 Hz selon le besoin de froid, évitant les arrêts/démarrages brusques.', ar: 'يعدّل سرعته بين 30 و120 Hz حسب الحاجة لتوفير الطاقة وتقليل الضجيج.', en: 'Scales speed 30–120 Hz to match cooling load with soft starts.' }, nominal: { fr: '30–120 Hz · 3 phases égales (~15 Ω)', ar: '30–120 Hz · 3 أطوار متماثلة (~15 Ω)', en: '30–120 Hz · balanced 3-phase (~15 Ω)' } },
  { id: 'ipm', code: 'IPM', label: { fr: 'Carte Inverter IPM (6 IGBT)', ar: 'وحدة القدرة IPM (6 IGBT)', en: 'IPM inverter board' }, role: { fr: 'Redresse 230 V~ en 325 V DC puis génère un signal triphasé MLI (SPWM) vers le compresseur.', ar: 'تحوّل 230 V~ إلى 325 V DC ثم تولّد إشارة ثلاثية الأطوار للضاغط.', en: 'Rectifies 230 V~ to 325 V DC and synthesizes 3-phase SPWM for BLDC motor.' }, nominal: { fr: 'Bus DC 325 V · U/V/W déphasés 120°', ar: 'ناقل 325 V · أطوار بزاوية 120°', en: '325 V DC bus · 120° 3-phase SPWM' } },
  { id: 'evap', code: 'EVAP', label: { fr: 'Évaporateur & ventilateur', ar: 'المبخّر والمروحة', en: 'Evaporator & fan' }, role: { fr: 'Le fluide R600a s’évapore en absorbant la chaleur interne ; la turbine 12 V répartit l’air glacé.', ar: 'يمتص غاز R600a الحرارة عند تبخّره وتوزّع المروحة الهواء البارد.', en: 'R600a evaporates absorbing cabinet heat; 12 V fan circulates chilled air.' }, nominal: { fr: '−22 °C tube · Vent. 12 V DC', ar: '−22 °C · مروحة 12 V DC', en: '−22 °C coil · 12 V DC fan' } },
  { id: 'condenser', code: 'COND', label: { fr: 'Condenseur arrière', ar: 'المكثّف الخلفي', en: 'Rear condenser coil' }, role: { fr: 'Évacue dans la pièce la chaleur prélevée dans les aliments et recondense le fluide en liquide.', ar: 'يطرد الحرارة المسحوبة إلى الغرفة ويكثّف الغاز إلى سائل.', en: 'Rejects cabinet heat into the room, condensing refrigerant to liquid.' }, nominal: { fr: '38–52 °C en fonctionnement', ar: '38–52 °C أثناء العمل', en: '38–52 °C when running' } },
  { id: 'capillary', code: 'CAP', label: { fr: 'Tube capillaire (détente)', ar: 'الأنبوب الشعري (التمدد)', en: 'Capillary expansion tube' }, role: { fr: 'Chute brutalement la pression du fluide liquide avant son entrée dans l’évaporateur froid.', ar: 'يخفض ضغط السائل فجأة قبل دخوله المبخّر ليتحوّل إلى رذاذ بارد.', en: 'Drops liquid refrigerant pressure sharply before entering the cold evaporator.' }, nominal: { fr: 'Détente haute → basse pression', ar: 'تمدّد من ضغط عالٍ لمنخفض', en: 'High → low pressure drop' } },
  { id: 'defrost', code: 'DEF', label: { fr: 'Résistance de dégivrage', ar: 'سخّان إذابة الجليد', en: 'Defrost heater' }, role: { fr: 'Fond régulièrement le givre accumulé sur l’évaporateur No-Frost.', ar: 'يذيب الصقيع المتراكم على مبخّر الأنظمة الخالية من الجليد.', en: 'Periodically melts frost buildup on the No-Frost evaporator fins.' }, nominal: { fr: '180–240 W · ~240 Ω', ar: '180–240 W · ~240 Ω', en: '180–240 W · ~240 Ω' } },
  { id: 'ntc', code: 'NTC', label: { fr: 'Sondes CTN (frigo / congél.)', ar: 'حسّاسات الحرارة CTN', en: 'NTC temperature probes' }, role: { fr: 'Mesurent les températures réelles pour moduler précisément la fréquence du compresseur.', ar: 'تقيس الحرارة الفعلية لضبط تردد الضاغط بدقّة.', en: 'Feed real compartment temps back to scale inverter frequency.' }, nominal: { fr: 'Frigo +4 °C · Congél. −18 °C', ar: 'ثلاجة +4 °C · مجمّد −18 °C', en: 'Fridge +4 °C · Freezer −18 °C' } },
  { id: 'door', code: 'LED', label: { fr: 'Contact porte & LED', ar: 'مفتاح الباب وإضاءة LED', en: 'Door switch & LED' }, role: { fr: 'Allume l’éclairage LED et coupe le ventilateur à l’ouverture pour éviter les entrées d’air chaud.', ar: 'يضيء LED ويوقف المروحة عند الفتح لمنع دخول الهواء الدافئ.', en: 'Turns on LED light and pauses evaporator fan when opened.' }, nominal: { fr: '12 V DC · Capteur magnétique', ar: '12 V DC · حسّاس مغناطيسي', en: '12 V DC · reed/hall sensor' } },
];

export interface FridgeSimParams {
  mode: FridgeMode;
  running: boolean;
  doorClosed: boolean;
  setFridgeC: number;
  fridgeTempC: number;
  freezerTempC: number;
  frostPct: number;
  fault: FridgeFaultId;
  timeSec: number;
}

export function computeFridgeSim(p: FridgeSimParams) {
  const meta = FRIDGE_MODES.find((x) => x.id === p.mode) ?? FRIDGE_MODES[0];
  const compBlocked = p.fault === 'ipm-fault' || p.fault === 'compressor-lock';
  const defrosting = p.running && p.mode === 'defrost';
  const defrostHeaterOn = defrosting && p.fault !== 'defrost-heater';
  const freqHz = !p.running || defrosting || compBlocked
    ? 0
    : p.fault === 'gas-leak'
    ? 115
    : p.fault === 'ntc-fridge'
    ? 65
    : Math.max(30, Math.min(120, meta.targetFreqHz + Math.round((p.fridgeTempC - p.setFridgeC) * 6)));

  const fanOn = p.running && p.doorClosed && !defrosting && p.fault !== 'fan-jam' && freqHz > 0;
  const condenserTempC = freqHz > 0 && p.fault !== 'gas-leak' ? Math.round(28 + freqHz * 0.22) : 25;
  const compPowerW = freqHz > 0 ? Math.round(25 + freqHz * 1.18) : p.fault === 'compressor-lock' ? 210 : 0;
  const totalPowerW = Math.round(6 + compPowerW + (defrostHeaterOn ? 210 : 0) + (fanOn ? 6 : 0) + (!p.doorClosed ? 4 : 0));
  const mainsCurrentA = +(totalPowerW / 230).toFixed(2);
  const ipmHeat = p.fault === 'ipm-fault' || p.fault === 'compressor-lock' ? 0.96 : Math.min(0.85, freqHz / 120);

  let errorCode: string | null = null;
  if (p.fault === 'ipm-fault') errorCode = 'F01';
  else if (p.fault === 'compressor-lock') errorCode = 'F02';
  else if (p.fault === 'defrost-heater' && p.mode === 'defrost') errorCode = 'F03';
  else if (p.fault === 'ntc-fridge') errorCode = 'F04';
  else if (p.fault === 'fan-jam' && p.running && !defrosting) errorCode = 'F05';
  else if (p.fault === 'gas-leak' && p.running && !defrosting) errorCode = 'F06';

  return {
    meta,
    freqHz,
    fanOn,
    defrosting,
    defrostHeaterOn,
    condenserTempC,
    compPowerW,
    totalPowerW,
    mainsCurrentA,
    ipmHeat,
    errorCode,
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// M-04 : Micro-ondes (Microwave Oven)
// ─────────────────────────────────────────────────────────────────────────────
export type MicroMode = 'idle' | 'cook' | 'defrost' | 'grill';
export type MicroFaultId = 'none' | 'hv-fuse' | 'hv-diode-short' | 'magnetron-open' | 'door-switch' | 'thermal-klixon' | 'turntable-jam';
export type MicroSubId = 'magnetron' | 'mot' | 'hvcap' | 'waveguide' | 'turntable' | 'grill' | 'fan' | 'door';

export const MICRO_MODES: { id: MicroMode; step: string; label: TriText; dutyPct: number }[] = [
  { id: 'idle', step: '1', label: { fr: 'Veille', ar: 'استعداد', en: 'Standby' }, dutyPct: 0 },
  { id: 'cook', step: '2', label: { fr: 'Cuisson', ar: 'طهي', en: 'Cook' }, dutyPct: 100 },
  { id: 'defrost', step: '3', label: { fr: 'Décongélation', ar: 'إذابة التجميد', en: 'Defrost' }, dutyPct: 35 },
  { id: 'grill', step: '4', label: { fr: 'Gril quartz', ar: 'شواية كوارتز', en: 'Quartz grill' }, dutyPct: 0 },
];

export const MICRO_FAULTS: { id: MicroFaultId; code: string; label: TriText; hint: TriText }[] = [
  { id: 'none', code: 'OK', label: { fr: 'Fonctionnement normal', ar: 'تشغيل طبيعي', en: 'Normal operation' }, hint: { fr: 'Doublement de tension HT actif, magnétron 2,45 GHz ventilé.', ar: 'مضاعف الجهد العالي سليم والماغنترون مبرد جيداً.', en: 'HV doubler healthy, 2.45 GHz magnetron cooled properly.' } },
  { id: 'hv-fuse', code: 'E01', label: { fr: 'Fusible HT grillé', ar: 'منصهر الجهد العالي محروق', en: 'HV fuse blown' }, hint: { fr: 'Le plateau tourne et la lampe s’allume mais aucune chauffe : vérifiez le fusible 5 kV (hors tension, condo déchargé !).', ar: 'يدور الطبق دون تسخين: افحص منصهر 5 kV بعد تفريغ المكثّف!', en: 'Turntable spins with light on but no heat: test 5 kV fuse (power off, cap discharged!).' } },
  { id: 'hv-diode-short', code: 'E02', label: { fr: 'Diode HT en court-circuit', ar: 'دايود الجهد العالي في قصر', en: 'HV diode shorted' }, hint: { fr: 'Bourdonnement fort du transformateur MOT et déclenchement du fusible secteur.', ar: 'طنين عالٍ من المحوّل مع فصل منصهر التغذية.', en: 'Loud MOT hum and rapid mains fuse trip.' } },
  { id: 'magnetron-open', code: 'E03', label: { fr: 'Filament magnétron coupé', ar: 'فتيل الماغنترون مقطوع', en: 'Magnetron filament open' }, hint: { fr: 'Mesurez ~0,2–0,5 Ω entre les bornes FA/F du magnétron et ∞ vers la masse.', ar: 'قِس ~0.2–0.5 Ω بين طرفي الفتيل ومقاومة لا نهائية مع الهيكل.', en: 'Expect ~0.2–0.5 Ω across filament terminals and ∞ to chassis.' } },
  { id: 'door-switch', code: 'E04', label: { fr: 'Micro-interrupteur porte HS', ar: 'مفتاح أمان الباب عاطل', en: 'Door interlock open' }, hint: { fr: 'Les 3 contacts de sécurité doivent être synchronisés pour autoriser la HT.', ar: 'يجب تطابق مفاتيح الأمان الثلاثة للسماح بالجهد العالي.', en: 'All 3 door safety microswitches must agree before HV energizes.' } },
  { id: 'thermal-klixon', code: 'E05', label: { fr: 'Klixon surchauffe ouvert', ar: 'ثرموستات الحماية مفتوح', en: 'Thermal klixon tripped' }, hint: { fr: 'Coupe le primaire du MOT lorsque la cavité ou le magnétron dépasse ~115 °C.', ar: 'يفصل التغذية عندما تتجاوز حرارة الماغنترون ~115 °C.', en: 'Cuts MOT primary when cavity/magnetron exceeds ~115 °C.' } },
  { id: 'turntable-jam', code: 'E06', label: { fr: 'Moteur plateau bloqué', ar: 'محرّك الطبق متوقف', en: 'Turntable jammed' }, hint: { fr: 'Point chaud localisé dans les aliments : vérifiez l’engrenage et le moteur synchrone 230 V~.', ar: 'تسخين غير متوازن للطعام؛ افحص المسنن ومحرّك الطبق.', en: 'Uneven heating hotspot: check coupler and synchronous drive motor.' } },
];

export const MICRO_SUBSYSTEMS: { id: MicroSubId; code: string; label: TriText; role: TriText; nominal: TriText }[] = [
  { id: 'magnetron', code: 'MAG', label: { fr: 'Magnétron 2,45 GHz', ar: 'الماغنترون 2.45 GHz', en: '2.45 GHz magnetron' }, role: { fr: 'Convertit l’énergie électrique HT en ondes électromagnétiques agitant les molécules d’eau.', ar: 'يحوّل الجهد العالي إلى موجات ميكروويف تحرّك جزيئات الماء فتولّد الحرارة.', en: 'Converts HV power into microwaves that agitate polar water molecules.' }, nominal: { fr: '2,45 GHz · ~4000 Vc cathode', ar: '2.45 GHz · ~4000 V ذروة', en: '2.45 GHz · ~4000 Vpk cathode' } },
  { id: 'mot', code: 'T1', label: { fr: 'Transformateur HT (MOT)', ar: 'محوّل الجهد العالي MOT', en: 'HV transformer (MOT)' }, role: { fr: 'Élève 230 V~ en ~2100 V~ et fournit 3,2 V~ pour le filament cathode.', ar: 'يرفع 230 V~ إلى ~2100 V~ ويزوّد الفتيل بـ 3.2 V~.', en: 'Steps 230 V~ up to ~2100 V~ plus a 3.2 V~ filament winding.' }, nominal: { fr: '230 V → 2100 V~ · 3,2 V~', ar: '230 V ← 2100 V~ · 3.2 V~', en: '230 V → 2100 V~ · 3.2 V~' } },
  { id: 'hvcap', code: 'C/D', label: { fr: 'Condensateur & diode HT', ar: 'مكثّف ودايود الجهد العالي', en: 'HV capacitor & diode' }, role: { fr: 'Forment un doubleur demi-onde portant la cathode du magnétron à −4000 V DC pulsé.', ar: 'يكوّنان مضاعف جهد نصف موجي يرفع الجهد إلى −4000 V.', en: 'Half-wave voltage doubler lifting cathode bias to −4000 V pulsed.' }, nominal: { fr: '≈ 1 µF / 2100 V · Diode 12 kV', ar: '≈ 1 µF / 2100 V · دايود 12 kV', en: '≈ 1 µF / 2100 V · 12 kV diode' } },
  { id: 'waveguide', code: 'WG1', label: { fr: 'Guide d’ondes & mica', ar: 'دليل الموجات والميكا', en: 'Waveguide & mica cover' }, role: { fr: 'Canalisent les micro-ondes de l’antenne vers la cavité métallique.', ar: 'يوجّهان الموجات من الهوائي نحو حجرة الطهي.', en: 'Channels microwaves from the antenna into the metal cavity.' }, nominal: { fr: 'Plaque mica propre et sèche', ar: 'شريحة ميكا نظيفة وجافّة', en: 'Clean dry mica cover' } },
  { id: 'turntable', code: 'M1', label: { fr: 'Plateau tournant', ar: 'الطبق الدوّار', en: 'Turntable drive' }, role: { fr: 'Fait tourner les aliments pour lisser les nœuds et ventres des ondes stationnaires.', ar: 'يدوّر الطعام لضمان توزيع متجانس للحرارة داخل الموجات الواقفة.', en: 'Rotates food continuously through standing-wave nodes/antinodes.' }, nominal: { fr: '5–6 tr/min · moteur synchrone', ar: '5–6 د/د · محرّك متزامن', en: '5–6 rpm · synchronous motor' } },
  { id: 'grill', code: 'GRL', label: { fr: 'Résistance gril quartz', ar: 'شواية الكوارتز', en: 'Quartz grill element' }, role: { fr: 'Rayonne de l’infrarouge intense pour dorer en surface sans activer le magnétron.', ar: 'تُشعّ حرارة تحت حمراء للتحمير دون تشغيل الماغنترون.', en: 'Radiates intense infrared heat for browning independently of HV.' }, nominal: { fr: '900–1100 W · ~50 Ω', ar: '900–1100 W · ~50 Ω', en: '900–1100 W · ~50 Ω' } },
  { id: 'fan', code: 'FAN', label: { fr: 'Ventilateur refroidissement', ar: 'مروحة التبريد', en: 'Cooling fan' }, role: { fr: 'Refroidit impérativement les ailettes du magnétron et chasse la vapeur de la cavité.', ar: 'تبرّد زعانف الماغنترون وتخرج البخار من الحجرة.', en: 'Cools magnetron fins and vents steam out of the cavity.' }, nominal: { fr: '230 V~ · actif dès le départ', ar: '230 V~ · يعمل فور التشغيل', en: '230 V~ · active during cooking' } },
  { id: 'door', code: 'SW3', label: { fr: 'Micro-interrupteurs (×3)', ar: 'مفاتيح أمان الباب (×3)', en: 'Door microswitches (×3)' }, role: { fr: 'Couplent sécurité primaire, retour logique et interrupteur « monitor » court-circuitant en cas d’anomalie.', ar: 'تضمن قطع الإشعاع تماماً فور فتح الباب.', en: 'Primary, secondary, and monitor interlocks guarantee zero leakage.' }, nominal: { fr: 'NO / NC synchronisés', ar: 'تماسات متزامنة NO/NC', en: 'Synchronized NO/NC contacts' } },
];

export interface MicroSimParams {
  mode: MicroMode;
  running: boolean;
  doorClosed: boolean;
  powerPct: number;
  foodTempC: number;
  fault: MicroFaultId;
  timeSec: number;
}

export function computeMicroSim(p: MicroSimParams) {
  const meta = MICRO_MODES.find((x) => x.id === p.mode) ?? MICRO_MODES[0];
  const doorOk = p.doorClosed && p.fault !== 'door-switch';
  const active = p.running && doorOk && p.mode !== 'idle';
  const klixonOpen = p.fault === 'thermal-klixon';
  const hvBlocked = klixonOpen || p.fault === 'hv-fuse' || p.fault === 'hv-diode-short' || p.fault === 'magnetron-open';

  const dutyPct = p.mode === 'cook' ? p.powerPct : p.mode === 'defrost' ? 35 : 0;
  const pulseWindow = p.timeSec % 4;
  const pulseActive = dutyPct > 0 && pulseWindow < (dutyPct / 100) * 4;

  const fanOn = active && !klixonOpen;
  const grillOn = active && p.mode === 'grill' && !klixonOpen;
  const turntableOn = active && !klixonOpen && p.fault !== 'turntable-jam';
  const hvOn = active && (p.mode === 'cook' || p.mode === 'defrost') && pulseActive && !hvBlocked;
  const hvPeakV = hvOn ? 4000 : 0;

  const totalPowerW = Math.round(
    (active ? 25 : 4) +
      (hvOn ? 1280 : 0) +
      (p.fault === 'hv-diode-short' && active ? 1650 : 0) +
      (grillOn ? 1050 : 0) +
      (turntableOn ? 5 : 0)
  );
  const mainsCurrentA = +(totalPowerW / 230).toFixed(2);
  const motHeat = p.fault === 'hv-diode-short' && active ? 0.98 : hvOn ? 0.65 : 0;

  let errorCode: string | null = null;
  if (p.fault === 'door-switch' && p.running) errorCode = 'E04';
  else if (p.fault === 'thermal-klixon' && p.running) errorCode = 'E05';
  else if (p.fault === 'hv-diode-short' && active) errorCode = 'E02';
  else if (p.fault === 'hv-fuse' && active && p.mode !== 'grill') errorCode = 'E01';
  else if (p.fault === 'magnetron-open' && active && p.mode !== 'grill') errorCode = 'E03';
  else if (p.fault === 'turntable-jam' && active) errorCode = 'E06';

  return {
    meta,
    dutyPct,
    pulseActive,
    fanOn,
    grillOn,
    turntableOn,
    hvOn,
    hvPeakV,
    totalPowerW,
    mainsCurrentA,
    motHeat,
    errorCode,
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// M-05 : Climatiseur Inverter (Split AC Inverter)
// ─────────────────────────────────────────────────────────────────────────────
export type AcMode = 'cool' | 'heat' | 'dry' | 'fan';
export type AcFaultId = 'none' | 'ipm-overcurrent' | 'comm-error' | 'sensor-room' | 'outdoor-fan' | 'fourway-valve' | 'low-refrigerant';
export type AcSubId = 'indoor' | 'outdoor' | 'compressor' | 'fourway' | 'exv' | 'ipm' | 'ntc' | 'louver';

export const AC_MODES: { id: AcMode; step: string; label: TriText }[] = [
  { id: 'cool', step: '1', label: { fr: 'Froid', ar: 'تبريد', en: 'Cool' } },
  { id: 'heat', step: '2', label: { fr: 'Chaud (PAC)', ar: 'تدفئة', en: 'Heat' } },
  { id: 'dry', step: '3', label: { fr: 'Déshumidifier', ar: 'إزالة الرطوبة', en: 'Dry' } },
  { id: 'fan', step: '4', label: { fr: 'Ventilation', ar: 'تهوية', en: 'Fan' } },
];

export const AC_FAULTS: { id: AcFaultId; code: string; label: TriText; hint: TriText }[] = [
  { id: 'none', code: 'OK', label: { fr: 'Fonctionnement normal', ar: 'تشغيل طبيعي', en: 'Normal operation' }, hint: { fr: 'Communication split ↔ groupe OK, modulation BLDC fluide.', ar: 'التواصل بين الوحدتين سليم وتعديل التردد مستقر.', en: 'Indoor ↔ outdoor link OK, smooth BLDC modulation.' } },
  { id: 'ipm-overcurrent', code: 'P0', label: { fr: 'Protection IPM surintensité', ar: 'حماية IPM من التيار الزائد', en: 'IPM overcurrent trip' }, hint: { fr: 'Vérifiez la dissipation du module IPM, le pont redresseur, la PFC et la résistance des 3 enroulements compresseur.', ar: 'افحص مبدّد IPM ودائرة PFC وتماثل ملفات الضاغط الثلاثة.', en: 'Inspect IPM heatsink, PFC stage, and 3-phase compressor winding balance.' } },
  { id: 'comm-error', code: 'E1', label: { fr: 'Perte comm. int./ext. (fil S)', ar: 'انقطاع التواصل بين الوحدتين', en: 'Comm link error (S wire)' }, hint: { fr: 'Le fil série S (boucle de courant optocouplée) n’échange plus entre unité intérieure et extérieure.', ar: 'سلك الإشارة S لا ينقل البيانات بين الوحدة الداخلية والخارجية.', en: 'Optocoupled serial wire S no longer exchanges packets between units.' } },
  { id: 'sensor-room', code: 'E2', label: { fr: 'Sonde ambiante coupée', ar: 'حسّاس حرارة الغرفة مقطوع', en: 'Room NTC open' }, hint: { fr: 'Sans mesure de température pièce, la régulation PID Inverter est figée ou stoppée.', ar: 'بدون قراءة حرارة الغرفة تتوقف حلقة التحكّم PID.', en: 'Without room temp feedback, Inverter PID regulation stops.' } },
  { id: 'outdoor-fan', code: 'E3', label: { fr: 'Ventilateur extérieur bloqué', ar: 'مروحة الوحدة الخارجية متوقفة', en: 'Outdoor fan jammed' }, hint: { fr: 'La chaleur ne s’évacue plus dehors : haute pression et montée rapide du courant compresseur.', ar: 'تحتبس الحرارة فيرتفع الضغط والتيار سريعاً.', en: 'Condenser cannot shed heat: high pressure and surging compressor current.' } },
  { id: 'fourway-valve', code: 'E4', label: { fr: 'Vanne 4 voies bloquée', ar: 'الصمّام الرباعي عالق', en: '4-way valve stuck' }, hint: { fr: 'Impossible d’inverser le cycle froid ↔ chaud : vérifiez la bobine 230 V~ et son relais K1.', ar: 'يتعذّر عكس الدورة بين البارد والساخن: افحص ملف 230 V~ والمرحّل K1.', en: 'Cannot reverse cooling ↔ heating: check 230 V~ coil and relay K1.' } },
  { id: 'low-refrigerant', code: 'E5', label: { fr: 'Manque de fluide R32', ar: 'نقص غاز التبريد R32', en: 'Low R32 refrigerant' }, hint: { fr: 'Surchauffe élevée : la vanne EXV s’ouvre au maximum mais la batterie intérieure ne refroidit plus.', ar: 'يفتح الصمّام الإلكتروني لأقصى حد دون تبريد فعلي للمبخّر.', en: 'High superheat: EXV opens fully yet indoor coil barely cools.' } },
];

export const AC_SUBSYSTEMS: { id: AcSubId; code: string; label: TriText; role: TriText; nominal: TriText }[] = [
  { id: 'indoor', code: 'UI', label: { fr: 'Unité intérieure (turbine)', ar: 'الوحدة الداخلية (المروحة)', en: 'Indoor unit (blower)' }, role: { fr: 'Aspire l’air ambiant à travers l’échangeur interne et le souffle refroidi ou réchauffé dans la pièce.', ar: 'تسحب هواء الغرفة عبر المبادل الحراري وتعيد ضخه بارداً أو دافئاً.', en: 'Draws room air across the indoor coil and returns conditioned air.' }, nominal: { fr: 'Vent. 300–1200 tr/min · ΔT ≈ 10–14 °C', ar: 'مروحة 300–1200 د/د · ΔT ≈ 10–14 °C', en: 'Fan 300–1200 rpm · ΔT ≈ 10–14 °C' } },
  { id: 'outdoor', code: 'UE', label: { fr: 'Unité extérieure (hélice)', ar: 'الوحدة الخارجية (المكثّف)', en: 'Outdoor unit (condenser)' }, role: { fr: 'Échange la chaleur avec l’air extérieur via une hélice axiale BLDC silencieuse.', ar: 'تتبادل الحرارة مع الهواء الخارجي بمروحة محورية هادئة.', en: 'Exchanges heat with outdoor air using a quiet axial BLDC fan.' }, nominal: { fr: '230 V~ · Batterie propre', ar: '230 V~ · مبادل نظيف', en: '230 V~ · clean coil' } },
  { id: 'compressor', code: 'COMP', label: { fr: 'Compresseur BLDC Inverter', ar: 'ضاغط BLDC إنفرتر', en: 'BLDC inverter compressor' }, role: { fr: 'Régule finement le débit de fluide (20–115 Hz) pour maintenir la consigne sans à-coups.', ar: 'يعدّل تدفق الغاز بدقّة (20–115 Hz) للحفاظ على الحرارة دون توقف متكرر.', en: 'Modulates refrigerant flow (20–115 Hz) to hold setpoint smoothly.' }, nominal: { fr: '20–115 Hz · Triphasé U/V/W', ar: '20–115 Hz · ثلاثي الأطوار', en: '20–115 Hz · 3-phase U/V/W' } },
  { id: 'fourway', code: 'V4V', label: { fr: 'Vanne d’inversion 4 voies', ar: 'الصمّام الرباعي العاكس', en: '4-way reversing valve' }, role: { fr: 'Inverse le sens de circulation du R32 pour transformer le climatiseur en pompe à chaleur.', ar: 'يعكس اتجاه الغاز لتحويل المكيّف من التبريد إلى التدفئة.', en: 'Swaps refrigerant path to turn the AC into a heat pump.' }, nominal: { fr: 'Bobine 230 V~ (ON en Chaud)', ar: 'ملف 230 V~ (يعمل بالتدفئة)', en: '230 V~ coil (ON in Heat)' } },
  { id: 'exv', code: 'EXV', label: { fr: 'Détendeur électronique', ar: 'صمّام التمدّد الإلكتروني', en: 'Electronic expansion valve' }, role: { fr: 'Moteur pas à pas dosant finement l’ouverture (0–500 pas) selon la surchauffe.', ar: 'محرّك خطوي يضبط فتحة التمدّد بدقّة (0–500 خطوة).', en: 'Stepper-driven needle metering flow (0–500 steps) by superheat.' }, nominal: { fr: '12 V DC · 0–500 pas', ar: '12 V DC · 0–500 خطوة', en: '12 V DC · 0–500 steps' } },
  { id: 'ipm', code: 'IPM', label: { fr: 'Carte Inverter + PFC', ar: 'لوحة الإنفرتر + PFC', en: 'Inverter + PFC PCB' }, role: { fr: 'Corrige le facteur de puissance (PFC) et découpe 325–380 V DC en triphasé vers le compresseur.', ar: 'تحسّن معامل القدرة وتحوّل الجهد المستمر إلى ثلاثي الأطوار للضاغط.', en: 'Active PFC feeds 325–380 V DC into the 3-phase IGBT bridge.' }, nominal: { fr: 'PFC 360–380 V DC', ar: 'PFC 360–380 V DC', en: 'PFC 360–380 V DC' } },
  { id: 'ntc', code: 'NTC', label: { fr: 'Sondes CTN (pièce / tube)', ar: 'حسّاسات الحرارة CTN', en: 'NTC room & coil probes' }, role: { fr: 'Pilotent la fréquence Inverter (PID), la vitesse de soufflage et la protection antigel.', ar: 'تتحكم في تردد الإنفرتر وسرعة المروحة وحماية التجمّد.', en: 'Drive Inverter PID frequency, blower speed, and anti-freeze.' }, nominal: { fr: '10 kΩ @ 25 °C', ar: '10 kΩ @ 25 °C', en: '10 kΩ @ 25 °C' } },
  { id: 'louver', code: 'SWG', label: { fr: 'Volet motorisé (Swing)', ar: 'ريشة توجيه الهواء', en: 'Motorized louver' }, role: { fr: 'Oriente le flux vers le plafond en froid et vers le sol en chaud pour homogénéiser la pièce.', ar: 'توجّه الهواء للأعلى بالتبريد وللأسفل بالتدفئة.', en: 'Directs cool air upward and warm air downward for even comfort.' }, nominal: { fr: 'Pas-à-pas 12 V DC', ar: 'محرّك خطوي 12 V', en: '12 V stepper actuator' } },
];

export interface AcSimParams {
  mode: AcMode;
  running: boolean;
  targetTempC: number;
  roomTempC: number;
  outdoorTempC: number;
  fault: AcFaultId;
  timeSec: number;
}

export function computeAcSim(p: AcSimParams) {
  const meta = AC_MODES.find((x) => x.id === p.mode) ?? AC_MODES[0];
  const needsComp = p.running && p.mode !== 'fan';
  const deltaT = p.mode === 'heat' ? p.targetTempC - p.roomTempC : p.roomTempC - p.targetTempC;
  const blocked = p.fault === 'ipm-overcurrent' || p.fault === 'comm-error' || p.fault === 'sensor-room';

  const compFreqHz = !needsComp || blocked
    ? 0
    : p.fault === 'low-refrigerant'
    ? 110
    : Math.max(20, Math.min(115, Math.round(28 + Math.max(0, deltaT) * 14 + (p.mode === 'dry' ? 10 : 0))));

  const fourWayOn = p.mode === 'heat' && p.fault !== 'fourway-valve';
  const indoorFanOn = p.running && p.fault !== 'comm-error';
  const outdoorFanOn = compFreqHz > 0 && p.fault !== 'outdoor-fan';
  const exvSteps = compFreqHz === 0 ? 0 : p.fault === 'low-refrigerant' ? 495 : Math.min(480, Math.round(90 + compFreqHz * 3.1));
  const indoorCoilC = compFreqHz === 0
    ? p.roomTempC
    : p.mode === 'heat' && p.fault !== 'fourway-valve'
    ? p.roomTempC + (p.fault === 'low-refrigerant' ? 4 : 18)
    : p.roomTempC - (p.fault === 'low-refrigerant' ? 3 : 14);

  const compPowerW = compFreqHz > 0 ? Math.round(140 + compFreqHz * 11.5 + (p.fault === 'outdoor-fan' ? 420 : 0)) : 0;
  const totalPowerW = Math.round(12 + compPowerW + (indoorFanOn ? 38 : 0) + (outdoorFanOn ? 55 : 0));
  const mainsCurrentA = +(totalPowerW / 230).toFixed(2);
  const ipmHeat = p.fault === 'ipm-overcurrent' || p.fault === 'outdoor-fan' ? 0.96 : Math.min(0.85, compFreqHz / 115);

  let errorCode: string | null = null;
  if (p.fault === 'ipm-overcurrent') errorCode = 'P0';
  else if (p.fault === 'comm-error') errorCode = 'E1';
  else if (p.fault === 'sensor-room') errorCode = 'E2';
  else if (p.fault === 'outdoor-fan' && compFreqHz > 0) errorCode = 'E3';
  else if (p.fault === 'fourway-valve' && p.mode === 'heat') errorCode = 'E4';
  else if (p.fault === 'low-refrigerant' && compFreqHz > 0) errorCode = 'E5';

  return {
    meta,
    deltaT,
    compFreqHz,
    fourWayOn,
    indoorFanOn,
    outdoorFanOn,
    exvSteps,
    indoorCoilC,
    compPowerW,
    totalPowerW,
    mainsCurrentA,
    ipmHeat,
    errorCode,
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// M-06 : Poste de soudure Inverter MMA (IGBT 160 A)
// ─────────────────────────────────────────────────────────────────────────────
export type WeldMode = 'idle' | 'mma' | 'hotstart' | 'tig';
export type WeldFaultId = 'none' | 'igbt-short' | 'thermal-trip' | 'rectifier-open' | 'sec-diode-short' | 'fan-jam' | 'electrode-stick';
export type WeldSubId = 'mains' | 'rectifier' | 'igbt' | 'xfmr' | 'diodes' | 'shunt' | 'fan' | 'output';

export const WELD_MODES: { id: WeldMode; step: string; label: TriText }[] = [
  { id: 'idle', step: '1', label: { fr: 'Veille (OCV)', ar: 'استعداد (65 V)', en: 'Standby (OCV)' } },
  { id: 'mma', step: '2', label: { fr: 'Soudage MMA', ar: 'لحام MMA', en: 'MMA Stick' } },
  { id: 'hotstart', step: '3', label: { fr: 'Hot-Start', ar: 'إشعال سريع', en: 'Hot-Start' } },
  { id: 'tig', step: '4', label: { fr: 'Lift TIG', ar: 'تيغ TIG', en: 'Lift TIG' } },
];

export const WELD_FAULTS: { id: WeldFaultId; code: string; label: TriText; hint: TriText }[] = [
  { id: 'none', code: 'OK', label: { fr: 'Fonctionnement normal', ar: 'تشغيل طبيعي', en: 'Normal operation' }, hint: { fr: 'Bus 325 V stable, PWM 40 kHz propre, arc régulé par shunt.', ar: 'ناقل 325 V مستقر، تقطيع 40 kHz سليم والقوس منظّم.', en: 'Steady 325 V bus, clean 40 kHz PWM, shunt-regulated arc.' } },
  { id: 'igbt-short', code: 'E01', label: { fr: 'IGBT en court-circuit', ar: 'قصر في ترانزستور IGBT', en: 'IGBT shorted' }, hint: { fr: 'Court-circuit collecteur-émetteur : fait disjoncter le secteur. Testez les 4 TO-247 hors tension et leurs résistances grille (10–22 Ω).', ar: 'قصر بين المجمع والباعث يفصل القاطع. افحص الترانزستورات الأربعة ومقاومات البوابة.', en: 'C-E short trips mains breaker. Test all 4 TO-247s and gate resistors unpowered.' } },
  { id: 'thermal-trip', code: 'OC', label: { fr: 'Protection thermique (>85 °C)', ar: 'حماية حرارية (>85 °C)', en: 'Thermal overload (OC)' }, hint: { fr: 'La sonde Klixon du radiateur coupe le PWM. Laissez le ventilateur tourner jusqu’au refroidissement.', ar: 'يقطع حسّاس الحرارة إشارة PWM. اترك المروحة تعمل حتى يبرد المبدّد.', en: 'Heatsink Klixon disables PWM output. Keep fan running to cool down.' } },
  { id: 'rectifier-open', code: 'E03', label: { fr: 'Pont / soft-start ouvert', ar: 'عطل جسر التقويم أو NTC', en: 'Rectifier / soft-start open' }, hint: { fr: 'Plus de 325 V DC sur les gros condensateurs : vérifiez la NTC, le relais de bypass et le pont redresseur.', ar: 'لا يوجد 325 V على المكثّفات: افحص NTC والمرحّل وجسر التقويم.', en: 'Missing 325 V DC on bulk caps: inspect NTC, bypass relay and bridge rectifier.' } },
  { id: 'sec-diode-short', code: 'E04', label: { fr: 'Diode secondaire en court-circuit', ar: 'قصر في دايود الخرج', en: 'Secondary diode shorted' }, hint: { fr: 'Tension de sortie Dinse nulle (0 V) et mise en sécurité surintensité dès l’allumage.', ar: 'جهد الخرج 0 V وتفعيل حماية التيار الزائد فوراً.', en: 'Zero Dinse output voltage and immediate overcurrent lockout.' } },
  { id: 'fan-jam', code: 'E05', label: { fr: 'Ventilateur bloqué', ar: 'مروحة التبريد متوقفة', en: 'Cooling fan jammed' }, hint: { fr: 'La température IGBT grimpe rapidement sans flux d’air : vérifiez le 24 V DC ventilateur et la poussière.', ar: 'ترتفع حرارة المبدّد سريعاً دون تهوية: افحص تغذية 24 V والغبار.', en: 'IGBT temperature spikes without airflow: check 24 V fan supply and dust.' } },
  { id: 'electrode-stick', code: 'E06', label: { fr: 'Électrode collée (Anti-Stick)', ar: 'التصاق الإلكترود (Anti-Stick)', en: 'Electrode stuck (Anti-Stick)' }, hint: { fr: 'V_arc < 10 V détectée : l’électronique réduit aussitôt le courant à ~12 A pour décoller la baguette sans la rougir.', ar: 'عند هبوط الجهد أقل من 10 V يخفض الجهاز التيار إلى ~12 A لفصل السلك بأمان.', en: 'V_arc < 10 V detected: controller drops current to ~12 A so the rod releases safely.' } },
];

export const WELD_SUBSYSTEMS: { id: WeldSubId; code: string; label: TriText; role: TriText; nominal: TriText }[] = [
  { id: 'mains', code: 'J1', label: { fr: 'Entrée 230 V~ & soft-start', ar: 'مدخل 230 V وبدء ناعم', en: '230 V~ input & soft-start' }, role: { fr: 'Reçoit le secteur, filtre les parasites EMI et charge doucement les condensateurs via résistance NTC + relais.', ar: 'يستقبل الكهرباء ويصفّي التشويش ويشحن المكثّفات تدريجياً عبر NTC ومرحّل.', en: 'Accepts mains, filters EMI, and soft-charges bulk caps via NTC + bypass relay.' }, nominal: { fr: '230 V~ · Disj. 16 A · NTC 47 Ω', ar: '230 V~ · قاطع 16 A · NTC 47 Ω', en: '230 V~ · 16 A breaker · 47 Ω NTC' } },
  { id: 'rectifier', code: 'BR1', label: { fr: 'Pont & bus continu 325 V', ar: 'التقويم وناقل 325 V DC', en: 'Bridge & 325 V DC bus' }, role: { fr: 'Transforme le secteur alternatif en tension continue filtrée par 4 condensateurs 470 µF / 400 V.', ar: 'يحوّل التيار المتردّد إلى مستمر مُنعّم عبر 4 مكثّفات 470 µF / 400 V.', en: 'Rectifies AC mains into smoothed DC across four 470 µF / 400 V bulk caps.' }, nominal: { fr: '320–330 V DC · 1880 µF total', ar: '320–330 V DC · سعة 1880 µF', en: '320–330 V DC · 1880 µF bank' } },
  { id: 'igbt', code: 'IGBT', label: { fr: 'Pont IGBT 40 kHz (×4)', ar: 'عاكس IGBT 40 kHz (×4)', en: '40 kHz IGBT bridge (×4)' }, role: { fr: 'Quatre transistors TO-247 montés sur radiateur aluminium découpent le 325 V en impulsion haute fréquence.', ar: 'أربعة ترانزستورات TO-247 تقطّع 325 V إلى نبضات عالية التردد.', en: 'Four TO-247 IGBTs on aluminum heatsink chop 325 V at high frequency.' }, nominal: { fr: 'f = 40 kHz · Duty 5–48%', ar: 'تردد 40 kHz · نسبة 5–48%', en: 'f = 40 kHz · 5–48% duty' } },
  { id: 'xfmr', code: 'T1', label: { fr: 'Transformateur ferrite HF', ar: 'محوّل فيرايت عالي التردد', en: 'HF ferrite transformer' }, role: { fr: 'Abaisse la tension élevée 325 V en basse tension / très fort courant grâce au fonctionnement à 40 kHz.', ar: 'يخفض الجهد إلى مستوى لحام آمن بتيار عالٍ جداً بفضل التردد العالي.', en: 'Steps high-voltage pulses down to safe high-current welding output.' }, nominal: { fr: 'OCV ~65 V · Rapport ≈ 5:1', ar: 'جهد لا حمل ~65 V · نسبة ~5:1', en: 'OCV ~65 V · ~5:1 ratio' } },
  { id: 'diodes', code: 'D1–L', label: { fr: 'Diodes rapides & self de sortie', ar: 'الدايودات السريعة وملف الخرج', en: 'Fast diodes & output choke' }, role: { fr: 'Redressent l’onde HF secondaire et lissent le courant continu vers les barres cuivre et bornes Dinse.', ar: 'تقوّم الموجة السريعة وتنعّم التيار المستمر نحو قضبان النحاس ومخارج Dinse.', en: 'Rectify secondary HF waveform and smooth DC through heavy copper chokes.' }, nominal: { fr: 'MUR / Schottky 200 V · 160 A', ar: 'دايود سريع 200 V · 160 A', en: '200 V fast recovery · 160 A' } },
  { id: 'shunt', code: 'SH1', label: { fr: 'Shunt de mesure courant', ar: 'شانت قياس التيار', en: 'Current sense shunt' }, role: { fr: 'Renvoie une tension proportionnelle à l’intensité de soudage pour réguler la consigne et déclencher l’Anti-Stick.', ar: 'يعيد إشارة متناسبة مع التيار لضبط PWM وتفعيل حماية الالتصاق.', en: 'Feeds live arc current back to PWM controller for CC regulation & Anti-Stick.' }, nominal: { fr: '75 mV @ 160 A · PID', ar: '75 mV عند 160 A', en: '75 mV @ 160 A · PID loop' } },
  { id: 'fan', code: 'FAN', label: { fr: 'Ventilateur & Klixon', ar: 'مروحة التبريد وحسّاس الحرارة', en: 'Cooling fan & Klixon' }, role: { fr: 'Refroidit en continu le tunnel radiateur IGBT et le transformateur ; le Klixon coupe à 85 °C.', ar: 'تبرّد مبدّد IGBT والمحوّل باستمرار؛ يفصل Klixon عند 85 °C.', en: 'Draws tunnel airflow over IGBT fins & transformer; trips at 85 °C.' }, nominal: { fr: '24 V DC · Coupure 85 °C', ar: '24 V DC · فصل 85 °C', en: '24 V DC · 85 °C trip' } },
  { id: 'output', code: 'ARC', label: { fr: 'Bornes Dinse (+ / −) & arc', ar: 'مخارج Dinse والقوس', en: 'Dinse sockets & arc' }, role: { fr: 'Connecteurs rapides haute intensité alimentant la pince porte-électrode (+) et la pince de masse (−).', ar: 'موصلات تيار عالٍ تغذّي ماسك الإلكترود (+) وملقط الأرضي (−).', en: 'High-current twist connectors feeding electrode holder (+) and ground clamp (−).' }, nominal: { fr: '10–160 A · 20–27 V en charge', ar: '10–160 A · 20–27 V أثناء اللحام', en: '10–160 A · 20–27 V arc' } },
];

export interface WeldSimParams {
  mode: WeldMode;
  running: boolean;
  setCurrentA: number;
  electrodeMm: number;
  arcStriking: boolean;
  heatsinkTempC: number;
  fault: WeldFaultId;
  timeSec: number;
}

export function computeWeldSim(p: WeldSimParams) {
  const meta = WELD_MODES.find((x) => x.id === p.mode) ?? WELD_MODES[0];
  const busOk = p.running && p.fault !== 'rectifier-open' && p.fault !== 'igbt-short';
  const busVoltageV = busOk ? 325 : 0;
  const thermalTripped = p.fault === 'thermal-trip' || p.heatsinkTempC >= 85;
  const fanOn = p.running && p.fault !== 'fan-jam' && p.fault !== 'igbt-short' && p.fault !== 'rectifier-open';
  const outputBlocked = !busOk || thermalTripped || p.fault === 'sec-diode-short';

  const isStuck = p.fault === 'electrode-stick' && !outputBlocked;
  const arcActive = p.arcStriking && p.mode !== 'idle' && !outputBlocked && !isStuck;
  const hotBoost = p.mode === 'hotstart' ? Math.min(1.25, 1 + 0.25) : 1;
  const targetA = p.mode === 'tig' ? Math.min(140, p.setCurrentA) : p.setCurrentA;

  const actualCurrentA = outputBlocked
    ? 0
    : isStuck
    ? 12
    : arcActive
    ? Math.min(165, Math.round(targetA * hotBoost + Math.sin(p.timeSec * 14) * 2))
    : 0;

  const arcVoltageV = outputBlocked
    ? 0
    : isStuck
    ? 4.2
    : arcActive
    ? +(20 + 0.04 * actualCurrentA + (p.mode === 'tig' ? -4 : 0)).toFixed(1)
    : p.mode === 'idle' || p.mode === 'mma' || p.mode === 'hotstart' || p.mode === 'tig'
    ? 64.5
    : 0;

  const pwmDutyPct = outputBlocked
    ? 0
    : isStuck
    ? 7
    : arcActive
    ? Math.min(48, Math.round(10 + (actualCurrentA / 160) * 36))
    : 4;

  const arcPowerW = Math.round(actualCurrentA * arcVoltageV);
  const totalPowerW = outputBlocked ? (p.running ? 14 : 0) : Math.round(28 + arcPowerW / 0.85 + (fanOn ? 16 : 0));
  const mainsCurrentA = +(totalPowerW / 230).toFixed(1);
  const igbtHeat = p.fault === 'igbt-short' ? 0.98 : thermalTripped ? 0.94 : Math.min(0.92, (p.heatsinkTempC - 20) / 70);
  const dutyCyclePct = actualCurrentA > 140 ? 35 : actualCurrentA > 110 ? 60 : 100;

  let errorCode: string | null = null;
  if (p.fault === 'igbt-short') errorCode = 'E01';
  else if (p.fault === 'thermal-trip' || p.heatsinkTempC >= 85) errorCode = 'OC';
  else if (p.fault === 'rectifier-open') errorCode = 'E03';
  else if (p.fault === 'sec-diode-short') errorCode = 'E04';
  else if (p.fault === 'fan-jam') errorCode = 'E05';
  else if (isStuck) errorCode = 'E06';

  return {
    meta,
    busOk,
    busVoltageV,
    thermalTripped,
    fanOn,
    isStuck,
    arcActive,
    actualCurrentA,
    arcVoltageV,
    pwmDutyPct,
    arcPowerW,
    totalPowerW,
    mainsCurrentA,
    igbtHeat,
    dutyCyclePct,
    errorCode,
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// M-07 : Onduleur pour PC — Line-Interactive UPS (1000 VA / 600 W)
// ─────────────────────────────────────────────────────────────────────────────
export type UpsMode = 'normal' | 'avr-boost' | 'avr-trim' | 'battery';
export type UpsFaultId = 'none' | 'battery-dead' | 'mosfet-short' | 'overload' | 'relay-weld' | 'charger-fail' | 'mains-surge';
export type UpsSubId = 'mains' | 'avr' | 'battery' | 'charger' | 'inverter' | 'transfer' | 'mcu' | 'output';

export const UPS_MODES: { id: UpsMode; step: string; label: TriText; defaultVin: number }[] = [
  { id: 'normal', step: '1', label: { fr: 'Secteur normal', ar: 'شبكة طبيعية', en: 'Line normal' }, defaultVin: 230 },
  { id: 'avr-boost', step: '2', label: { fr: 'AVR Boost (185 V)', ar: 'رفع AVR (185 V)', en: 'AVR Boost (185 V)' }, defaultVin: 185 },
  { id: 'avr-trim', step: '3', label: { fr: 'AVR Trim (258 V)', ar: 'خفض AVR (258 V)', en: 'AVR Trim (258 V)' }, defaultVin: 258 },
  { id: 'battery', step: '4', label: { fr: 'Coupure (batterie)', ar: 'انقطاع (بطارية)', en: 'Battery backup' }, defaultVin: 0 },
];

export const UPS_FAULTS: { id: UpsFaultId; code: string; label: TriText; hint: TriText }[] = [
  { id: 'none', code: 'OK', label: { fr: 'Fonctionnement normal', ar: 'تشغيل طبيعي', en: 'Normal operation' }, hint: { fr: 'Sortie 230 V~ régulée, batterie maintenue à 13,8 V float.', ar: 'الخرج 230 V مستقر والبطارية مشحونة عند 13.8 V.', en: 'Regulated 230 V~ output and battery floated at 13.8 V.' } },
  { id: 'battery-dead', code: 'B01', label: { fr: 'Batterie AGM HS / sulfatée', ar: 'بطارية تالفة / ضعيفة', en: 'Dead / sulfated battery' }, hint: { fr: 'En coupure secteur, la tension chute sous 9,5 V immédiatement : remplacez la batterie 12 V 9 Ah.', ar: 'يهبط جهد البطارية فوراً تحت 9.5 V عند الانقطاع: استبدل بطارية 12 V 9 Ah.', en: 'Voltage collapses below 9.5 V under load: replace the 12 V 9 Ah SLA block.' } },
  { id: 'mosfet-short', code: 'U02', label: { fr: 'MOSFET onduleur en court-circuit', ar: 'قصر في ترانزستورات MOSFET', en: 'Inverter MOSFET short' }, hint: { fr: 'Fait fondre le fusible DC 40 A. Testez les MOSFET push-pull sur les deux radiateurs aluminium.', ar: 'يُحرق منصهر 40 A DC. افحص ترانزستورات MOSFET على المبدّدين.', en: 'Blows the 40 A DC fuse. Check push-pull MOSFET banks on both heatsinks.' } },
  { id: 'overload', code: 'U03', label: { fr: 'Surcharge PC (> 600 W)', ar: 'حمل زائد (> 600 W)', en: 'Output overload (> 600 W)' }, hint: { fr: 'Le buzzer bippe en continu puis coupe la sortie pour protéger le transformateur et les MOSFET.', ar: 'يطلق الجرس إنذاراً متواصلاً ثم يفصل الخرج لحماية المحوّل.', en: 'Continuous alarm then shutdown to shield transformer and MOSFETs.' } },
  { id: 'relay-weld', code: 'U04', label: { fr: 'Relais de transfert collé', ar: 'مرحّل التحويل عالق', en: 'Transfer relay welded' }, hint: { fr: 'Les contacts charbonnés empêchent une bascule propre en 4 ms : inspectez les relais noirs PCB.', ar: 'التماسات التالفة تمنع التحويل النظيف خلال 4 ms.', en: 'Welded relay contacts prevent clean 4 ms line/battery switching.' } },
  { id: 'charger-fail', code: 'U05', label: { fr: 'Chargeur 13,8 V en panne', ar: 'عطل دائرة الشحن', en: 'Charger circuit failed' }, hint: { fr: 'Tension batterie reste < 12,1 V même sur secteur : contrôlez le régulateur et la diode de charge.', ar: 'يبقى الجهد تحت 12.1 V رغم وجود الكهرباء: افحص منظم الشحن والدايود.', en: 'Battery voltage stays < 12.1 V on mains: check charger regulator and diode.' } },
  { id: 'mains-surge', code: 'U06', label: { fr: 'Surtension / pic secteur (MOV)', ar: 'صاعقة / ارتفاع شديد بالشبكة', en: 'Mains surge / MOV clamp' }, hint: { fr: 'La varistance MOV absorbe le pic de foudre et l’onduleur isole immédiatement le PC sur batterie.', ar: 'يمتص الفاريستور MOV الصدمة ويعزل الجهاز الحاسوب على البطارية.', en: 'MOV clamps the surge while the UPS instantly isolates the PC onto battery.' } },
];

export const UPS_SUBSYSTEMS: { id: UpsSubId; code: string; label: TriText; role: TriText; nominal: TriText }[] = [
  { id: 'mains', code: 'IN', label: { fr: 'Entrée IEC, disjoncteur & MOV', ar: 'مدخل IEC وحماية MOV', en: 'IEC input & MOV surge' }, role: { fr: 'Filtre les parasites HF et absorbe les surtensions réseau grâce à la varistance MOV.', ar: 'يصفّي التشويش ويمتص الارتفاعات المفاجئة للجهد.', en: 'Filters line noise and suppresses surges using an MOV varistor.' }, nominal: { fr: '230 V~ · Disj. 7 A · MOV 275 V', ar: '230 V~ · قاطع 7 A · MOV 275 V', en: '230 V~ · 7 A breaker · 275 V MOV' } },
  { id: 'avr', code: 'AVR', label: { fr: 'Transformateur AVR / élévateur', ar: 'محوّل AVR والرفع', en: 'AVR / step-up transformer' }, role: { fr: 'Corrige ±15 % la tension secteur via ses prises intermédiaires et élève le 12 V ondulé vers 230 V~ en mode batterie.', ar: 'يعدّل جهد الشبكة ±15% ويرفع 12 V إلى 230 V~ عند انقطاع الكهرباء.', en: 'Trims/boosts mains ±15% and steps 12 V inverter pulses up to 230 V~.' }, nominal: { fr: '1000 VA / 600 W · EI cuivre', ar: '1000 VA / 600 W · قلب حديدي', en: '1000 VA / 600 W · laminated EI' } },
  { id: 'battery', code: 'BAT', label: { fr: 'Batterie AGM 12 V 9 Ah', ar: 'بطارية 12 V 9 Ah AGM', en: '12 V 9 Ah AGM battery' }, role: { fr: 'Stocke l’énergie de secours pour maintenir le PC allumé de 6 à 30 minutes selon la charge.', ar: 'تخزّن الطاقة لتشغيل الحاسوب بين 6 و30 دقيقة عند الانقطاع.', en: 'Stores backup energy for 6–30 min runtime depending on PC load.' }, nominal: { fr: '12 V nom. · 13,8 V float · 40 A max', ar: '12 V · شحن عائم 13.8 V', en: '12 V nom · 13.8 V float · 40 A fuse' } },
  { id: 'charger', code: 'CHG', label: { fr: 'Chargeur CC/CV intégré', ar: 'شاحن البطارية الذكي', en: 'CC/CV battery charger' }, role: { fr: 'Recharge automatiquement la batterie dès le retour du secteur sans surcharge ni échauffement.', ar: 'يشحن البطارية تلقائياً عند عودة الكهرباء بأمان.', en: 'Automatically recharges and floats the battery whenever mains return.' }, nominal: { fr: '13,8 V float / 14,4 V boost · 1,2 A', ar: '13.8 V عائم · تيار 1.2 A', en: '13.8 V float / 14.4 V · 1.2 A' } },
  { id: 'inverter', code: 'INV', label: { fr: 'Onduleur Push-Pull MOSFET', ar: 'عاكس MOSFET ثنائي المبدّد', en: 'MOSFET push-pull inverter' }, role: { fr: 'Deux rangées de MOSFET sur radiateurs découpent le 12 V DC à 50 Hz pour fabriquer une sinusoïde modifiée.', ar: 'صفّان من MOSFET يقطّعان 12 V إلى 50 Hz لتكوين موجة جيبية معدّلة.', en: 'Dual heatsink MOSFET banks chop 12 V DC into 50 Hz modified sine.' }, nominal: { fr: '50 Hz · ±325 V crête (paliers)', ar: '50 Hz · ذروة ±325 V', en: '50 Hz · ±325 Vpk stepped' } },
  { id: 'transfer', code: 'RLY', label: { fr: 'Relais AVR & transfert 4 ms', ar: 'مرحّلات AVR والتحويل 4 ms', en: 'AVR & 4 ms transfer relays' }, role: { fr: 'Trois relais commandés par le MCU sélectionnent secteur direct, Boost, Trim ou sortie onduleur batterie.', ar: 'ثلاثة مرحّلات تختار الشبكة أو الرفع أو الخفض أو البطارية بسرعة.', en: 'Three PCB relays pick direct line, Boost, Trim, or battery inverter.' }, nominal: { fr: 'Bascule ≤ 4–8 ms · 10 A', ar: 'زمن تحويل ≤ 4–8 ms', en: 'Transfer ≤ 4–8 ms · 10 A' } },
  { id: 'mcu', code: 'MCU', label: { fr: 'Contrôleur, LED & USB HID', ar: 'المتحكّم والمؤشرات وUSB', en: 'MCU, LEDs & USB HID' }, role: { fr: 'Surveille en continu V_in, la charge, la batterie, actionne le buzzer et informe l’OS par USB.', ar: 'يراقب الجهد والحمل والبطارية ويشغّل الجرس ومنفذ USB.', en: 'Monitors line, load, and battery; drives alarm buzzer and USB telemetry.' }, nominal: { fr: '5 V logique · synchro secteur', ar: 'منطق 5 V · تزامن 50 Hz', en: '5 V logic · phase-locked 50 Hz' } },
  { id: 'output', code: 'OUT', label: { fr: 'Prises protégées PC / écran', ar: 'مخارج الحماية للحاسوب', en: 'Protected AC outlets' }, role: { fr: 'Alimentent l’unité centrale, l’écran et le routeur sans micro-coupure ni surtension.', ar: 'تغذّي الحاسوب والشاشة والموجّه دون انقطاع أو تشويش.', en: 'Supply PC tower, monitor, and router cleanly without brownouts.' }, nominal: { fr: '230 V~ ±8% · max 600 W', ar: '230 V~ ±8% · أقصى 600 W', en: '230 V~ ±8% · max 600 W' } },
];

export interface UpsSimParams {
  mode: UpsMode;
  running: boolean;
  mainsVoltIn: number;
  loadWatts: number;
  batteryPct: number;
  fault: UpsFaultId;
  timeSec: number;
}

export function computeUpsSim(p: UpsSimParams) {
  const meta = UPS_MODES.find((x) => x.id === p.mode) ?? UPS_MODES[0];
  const surge = p.fault === 'mains-surge';
  const mainsPresent = p.mode !== 'battery' && p.mainsVoltIn >= 150 && !surge;
  const avrBoost = mainsPresent && p.mainsVoltIn < 205;
  const avrTrim = mainsPresent && p.mainsVoltIn > 246;
  const onBattery = p.running && !mainsPresent;

  const isOverload = p.fault === 'overload' || p.loadWatts > 600;
  const mosfetDead = p.fault === 'mosfet-short';
  const batteryCollapsed = p.fault === 'battery-dead' || p.batteryPct <= 3;

  const outputAlive = p.running && !isOverload && !(onBattery && (mosfetDead || batteryCollapsed));
  const vOut = !outputAlive
    ? 0
    : onBattery
    ? 228
    : avrBoost
    ? Math.round(Math.min(242, p.mainsVoltIn * 1.18))
    : avrTrim
    ? Math.round(Math.max(212, p.mainsVoltIn * 0.87))
    : p.mainsVoltIn;

  const chargerOn = p.running && mainsPresent && p.fault !== 'charger-fail' && p.batteryPct < 99;
  const batteryVoltV = onBattery
    ? batteryCollapsed
      ? 8.9
      : +(11.2 + (p.batteryPct / 100) * 1.4 - (p.loadWatts / 600) * 0.55).toFixed(2)
    : p.fault === 'charger-fail'
    ? +(11.6 + (p.batteryPct / 100) * 0.4).toFixed(2)
    : chargerOn
    ? +(13.5 + (p.batteryPct / 100) * 0.8).toFixed(2)
    : 13.78;

  const batteryCurrentA = onBattery
    ? outputAlive
      ? +(p.loadWatts / Math.max(9.5, batteryVoltV * 0.82)).toFixed(1)
      : 0
    : chargerOn
    ? +(0.3 + ((100 - p.batteryPct) / 100) * 0.9).toFixed(2)
    : 0.05;

  const runtimeMin = p.loadWatts > 0 && !batteryCollapsed
    ? Math.max(1, Math.round(((p.batteryPct / 100) * 108 * 0.82) / (p.loadWatts / 60)))
    : 0;

  const transferMs = p.fault === 'relay-weld' ? 28 : onBattery ? 4 : 0;
  const loadPct = Math.round((Math.min(720, p.loadWatts) / 600) * 100);
  const waveform: 'sine' | 'mod-sine' | 'off' = !outputAlive ? 'off' : onBattery ? 'mod-sine' : 'sine';

  let errorCode: string | null = null;
  if (mosfetDead && (onBattery || p.running)) errorCode = 'U02';
  else if (isOverload && p.running) errorCode = 'U03';
  else if (surge) errorCode = 'U06';
  else if (p.fault === 'relay-weld' && p.running) errorCode = 'U04';
  else if (p.fault === 'battery-dead' && p.running) errorCode = 'B01';
  else if (p.fault === 'charger-fail' && mainsPresent) errorCode = 'U05';

  return {
    meta,
    mainsPresent,
    avrBoost,
    avrTrim,
    onBattery,
    isOverload,
    outputAlive,
    vOut,
    chargerOn,
    batteryVoltV,
    batteryCurrentA,
    runtimeMin,
    transferMs,
    loadPct,
    waveform,
    errorCode,
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// 7) PLAQUE À INDUCTION (M-08)
// ─────────────────────────────────────────────────────────────────────────────
export type IndMode = 'simmer' | 'medium' | 'boost' | 'no-pan';
export type IndFaultId = 'none' | 'no-pan' | 'igbt-short' | 'ntc-glass' | 'fan-jam' | 'mkp-open';
export type IndSubId = 'mains' | 'rectifier' | 'igbt' | 'coil' | 'ntc' | 'fan' | 'mcu' | 'pan';

export const IND_MODES: { id: IndMode; step: string; label: TriText; defaultLvl: number }[] = [
  { id: 'simmer', step: '1', label: { fr: 'Mijoter (400 W)', ar: 'طهي هادئ (400 W)', en: 'Simmer (400 W)' }, defaultLvl: 25 },
  { id: 'medium', step: '2', label: { fr: 'Cuisson (1200 W)', ar: 'طهي متوسط (1200 W)', en: 'Medium (1200 W)' }, defaultLvl: 60 },
  { id: 'boost', step: '3', label: { fr: 'Boost (2100 W)', ar: 'أقصى قدرة (2100 W)', en: 'Boost (2100 W)' }, defaultLvl: 100 },
  { id: 'no-pan', step: '4', label: { fr: 'Sans casserole', ar: 'دون إناء', en: 'No pan' }, defaultLvl: 60 },
];

export const IND_FAULTS: { id: IndFaultId; code: string; label: TriText; hint: TriText }[] = [
  { id: 'none', code: 'OK', label: { fr: 'Fonctionnement normal', ar: 'تشغيل طبيعي', en: 'Normal operation' }, hint: { fr: 'Casserole détectée, résonance LC stable autour de 25 kHz.', ar: 'الإناء مكتشف والرنين مستقر عند ~25 kHz.', en: 'Pan detected and LC resonance stable near 25 kHz.' } },
  { id: 'no-pan', code: 'E0', label: { fr: 'Casserole absente / non compatible', ar: 'لا يوجد إناء حديدي', en: 'No / non-magnetic pan' }, hint: { fr: 'Le MCU émet des impulsions de recherche toutes les 2 s. Posez un fond acier/fonte.', ar: 'يرسل المعالج نبضات فحص كل ثانيتين: ضع إناءً حديدياً.', en: 'MCU sends search pings every 2 s. Place a steel or cast-iron pan.' } },
  { id: 'igbt-short', code: 'F1', label: { fr: 'IGBT en court-circuit (fusible)', ar: 'قصر IGBT واحتراق المصهر', en: 'IGBT shorted (fuse blown)' }, hint: { fr: 'Fusible 12 A coupé instantanément : remplacez IGBT, pont redresseur et résistances grille.', ar: 'يحترق مصهر 12 A فوراً: استبدل IGBT وجسر التقويم.', en: '12 A fuse blows immediately: inspect IGBT, bridge, and gate driver.' } },
  { id: 'ntc-glass', code: 'E2', label: { fr: 'Surchauffe / sonde vitre NTC HS', ar: 'حرارة زائدة / عطل NTC', en: 'Glass overheat / NTC fault' }, hint: { fr: 'Coupure sécurité : vérifiez la thermistance centrale (100 kΩ @ 25 °C) sous la vitre.', ar: 'إيقاف أمان: افحص حسّاس NTC أسفل الزجاج (100 kΩ @ 25°C).', en: 'Thermal cutout: check center glass NTC (100 kΩ @ 25 °C).' } },
  { id: 'fan-jam', code: 'E6', label: { fr: 'Ventilateur de refroidissement bloqué', ar: 'المروحة متوقفة', en: 'Cooling fan stalled' }, hint: { fr: 'Le radiateur IGBT chauffe vite et déclenche la mise en veille thermique.', ar: 'يسخن مبدّد IGBT بسرعة وتفصل اللوحة للحماية.', en: 'IGBT heatsink climbs rapidly and trips thermal shutdown.' } },
  { id: 'mkp-open', code: 'E3', label: { fr: 'Condensateur résonance MKP dégradé', ar: 'عطل مكثّف الرنين MKP', en: 'Resonant MKP cap open' }, hint: { fr: 'La fréquence dérive et la puissance chute : vérifiez les condensateurs verts 0,33 µF / 1200 V.', ar: 'ينحرف التردد وتهبط القدرة: افحص المكثّفات الخضراء.', en: 'Frequency drifts and power drops: test the 0.33 µF / 1200 V film cap.' } },
];

export const IND_SUBSYSTEMS: { id: IndSubId; code: string; label: TriText; role: TriText; nominal: TriText }[] = [
  { id: 'mains', code: 'IN', label: { fr: 'Entrée 230 V~ & fusible', ar: 'دخل 230 V والمصهر', en: 'Mains input & fuse' }, role: { fr: 'Protège le circuit contre tout court-circuit IGBT et filtre les parasites HF.', ar: 'يحمي الدارة من قصر IGBT ويصفّي التشويش.', en: 'Protects against IGBT shorts and suppresses HF EMI.' }, nominal: { fr: '230 V~ · Fusible 12 A', ar: '230 V~ · مصهر 12 A', en: '230 V~ · 12 A fuse' } },
  { id: 'rectifier', code: 'BR1', label: { fr: 'Pont redresseur & MKP', ar: 'جسر التقويم ومكثّف MKP', en: 'Bridge & MKP filter' }, role: { fr: 'Redresse le 230 V~ en bus continu pulsé ~310 V sans gros électrolytique.', ar: 'يقوّم 230 V~ إلى جهد ~310 V DC لدارة الرنين.', en: 'Rectifies 230 V~ into a ~310 V low-capacitance DC bus.' }, nominal: { fr: 'GBJ2510 · 5 µF / 400 V', ar: 'GBJ2510 · 5 µF / 400 V', en: 'GBJ2510 · 5 µF / 400 V' } },
  { id: 'igbt', code: 'Q1', label: { fr: 'IGBT quasi-résonant', ar: 'ترانزستور IGBT', en: 'Resonant IGBT' }, role: { fr: 'Commute le courant dans la bobine à 20–35 kHz au passage par zéro (ZVS).', ar: 'يقطّع التيار في الملف بتردد 20–35 kHz لتقليل الحرارة.', en: 'Switches coil current at 20–35 kHz zero-voltage crossing.' }, nominal: { fr: '1200 V / 25 A · TO-247', ar: '1200 V / 25 A · TO-247', en: '1200 V / 25 A · TO-247' } },
  { id: 'coil', code: 'L1', label: { fr: 'Bobine cuivre spirale', ar: 'الملف النحاسي الحلزوني', en: 'Copper spiral coil' }, role: { fr: 'Génère un champ magnétique alternatif qui crée des courants de Foucault dans la casserole.', ar: 'يولّد مجالاً مغناطيسياً يسخّن قاع الإناء مباشرة.', en: 'Radiates alternating magnetic flux heating the pan steel.' }, nominal: { fr: '80–110 µH · barres ferrite', ar: '80–110 µH · قضبان فيرايت', en: '80–110 µH · ferrite spokes' } },
  { id: 'pan', code: 'PAN', label: { fr: 'Casserole (charge magnétique)', ar: 'الإناء الحديدي', en: 'Ferromagnetic pan' }, role: { fr: 'Joue le rôle de secondaire en court-circuit : la chaleur naît directement dans le métal.', ar: 'يمثّل الثانوي في المحوّل فتتولّد الحرارة داخل القاع.', en: 'Acts as shorted secondary: heat forms directly in the base.' }, nominal: { fr: 'Acier / fonte · Ø 14–26 cm', ar: 'فولاذ / زهر · قطر 14–26 سم', en: 'Steel / iron · Ø 14–26 cm' } },
  { id: 'ntc', code: 'NTC', label: { fr: 'Sonde verre centrale', ar: 'حسّاس حرارة الزجاج', en: 'Center glass NTC' }, role: { fr: 'Surveille la température du fond de casserole pour stopper la chauffe à sec.', ar: 'يراقب حرارة قاع الإناء لمنع الاحتراق.', en: 'Monitors pan base temp to prevent dry-boil damage.' }, nominal: { fr: '100 kΩ @ 25 °C · max 240 °C', ar: '100 kΩ @ 25°C', en: '100 kΩ @ 25 °C · max 240 °C' } },
  { id: 'fan', code: 'FAN', label: { fr: 'Ventilateur IGBT 18 V', ar: 'مروحة التبريد 18 V', en: '18 V cooling fan' }, role: { fr: 'Souffle de l’air frais à travers les ailettes aluminium pour protéger l’IGBT et le pont.', ar: 'تدفع الهواء البارد عبر المبدّد لحماية IGBT.', en: 'Forces air across heatsink fins protecting IGBT & bridge.' }, nominal: { fr: '18 V DC · 0,22 A', ar: '18 V DC · 0.22 A', en: '18 V DC · 0.22 A' } },
  { id: 'mcu', code: 'MCU', label: { fr: 'Contrôleur & détection', ar: 'المتحكّم وكشف الأواني', en: 'MCU & pan sense' }, role: { fr: 'Mesure la fréquence, le courant d’entrée, la NTC et gère le découpage de puissance.', ar: 'يقيس التردد والتيار والحرارة ويدير القدرة.', en: 'Tracks resonance, current, NTC and power duty.' }, nominal: { fr: '5 V logique · PWM 25 kHz', ar: '5 V · نبضات 25 kHz', en: '5 V logic · 25 kHz PWM' } },
];

export interface IndSimParams {
  mode: IndMode;
  running: boolean;
  powerPct: number;
  panPresent: boolean;
  glassTempC: number;
  fault: IndFaultId;
  timeSec: number;
}

export function computeIndSim(p: IndSimParams) {
  const meta = IND_MODES.find((x) => x.id === p.mode) ?? IND_MODES[1];
  const hasPan = p.panPresent && p.mode !== 'no-pan' && p.fault !== 'no-pan';
  const igbtShort = p.fault === 'igbt-short';
  const ntcFault = p.fault === 'ntc-glass';
  const fanFault = p.fault === 'fan-jam';
  const mkpFault = p.fault === 'mkp-open';

  const heating = p.running && hasPan && !igbtShort && !ntcFault && p.powerPct > 0;
  const rawPowerW = heating ? Math.round((p.powerPct / 100) * 2100 * (mkpFault ? 0.35 : 1)) : 0;
  const freqKhz = heating ? +(mkpFault ? 39.5 : 31 - (p.powerPct / 100) * 10.5).toFixed(1) : 0;
  const mainsCurrentA = +(rawPowerW / 230).toFixed(1);
  const fanOn = p.running && !fanFault && (heating || p.glassTempC > 48);
  const igbtPeakV = heating ? Math.round(680 + (p.powerPct / 100) * 340) : 0;

  let errorCode: string | null = null;
  if (igbtShort) errorCode = 'F1';
  else if (ntcFault) errorCode = 'E2';
  else if (fanFault && p.running) errorCode = 'E6';
  else if (mkpFault && p.running) errorCode = 'E3';
  else if (p.running && !hasPan) errorCode = 'E0';

  return { meta, hasPan, heating, rawPowerW, freqKhz, mainsCurrentA, fanOn, igbtPeakV, errorCode };
}

// ─────────────────────────────────────────────────────────────────────────────
// 8) CHARGEUR & BMS LI-ION 4S (M-09)
// ─────────────────────────────────────────────────────────────────────────────
export type BmsMode = 'cc' | 'cv' | 'balance' | 'discharge';
export type BmsFaultId = 'none' | 'ovp' | 'uvp' | 'imbalance' | 'overtemp' | 'short';
export type BmsSubId = 'charger' | 'bus' | 'mosfets' | 'balance' | 'cells' | 'ntc' | 'shunt' | 'output';

export const BMS_MODES: { id: BmsMode; step: string; label: TriText; defaultSoc: number }[] = [
  { id: 'cc', step: '1', label: { fr: 'Charge rapide CC', ar: 'شحن تيار ثابت CC', en: 'CC Fast Charge' }, defaultSoc: 42 },
  { id: 'cv', step: '2', label: { fr: 'Finition CV (16,8 V)', ar: 'شحن جهد ثابت CV', en: 'CV Taper (16.8 V)' }, defaultSoc: 88 },
  { id: 'balance', step: '3', label: { fr: 'Équilibrage actif', ar: 'موازنة الخلايا', en: 'Cell Balancing' }, defaultSoc: 96 },
  { id: 'discharge', step: '4', label: { fr: 'Décharge charge', ar: 'تفريغ على حمل', en: 'Load Discharge' }, defaultSoc: 68 },
];

export const BMS_FAULTS: { id: BmsFaultId; code: string; label: TriText; hint: TriText }[] = [
  { id: 'none', code: 'OK', label: { fr: 'Pack sain & équilibré', ar: 'الحزمة سليمة ومتوازنة', en: 'Healthy balanced pack' }, hint: { fr: 'U1 (BMS4S) confirme que les 4 cellules 18650 restent entre 3,0 et 4,20 V.', ar: 'تؤكّد U1 (BMS4S) أن الخلايا الأربع ضمن النطاق الآمن 3.0–4.20 V.', en: 'U1 (BMS4S) confirms all four 18650 cells stay within 3.0–4.20 V.' } },
  { id: 'ovp', code: 'OVP', label: { fr: 'Surtension cellule (> 4,25 V)', ar: 'زيادة جهد خلية', en: 'Cell over-voltage' }, hint: { fr: 'U1 (BMS4S) coupe immédiatement la grille de Q1 (CHG OFF) pour éviter tout gonflement.', ar: 'تفصل شريحة U1 (BMS4S) بوابة Q1 (CHG OFF) فوراً لحماية الخلية.', en: 'U1 (BMS4S) immediately opens Q1 gate (CHG OFF) to prevent overcharge.' } },
  { id: 'uvp', code: 'UVP', label: { fr: 'Décharge profonde (< 2,75 V)', ar: 'تفريغ مفرط للخلية', en: 'Cell under-voltage' }, hint: { fr: 'U1 coupe la grille de Q2 (DSG OFF) pour sauver les cellules au lithium.', ar: 'تفصل U1 بوابة Q2 (DSG OFF) لحماية الخلايا من التلف.', en: 'U1 opens Q2 gate (DSG OFF) to prevent irreversible lithium damage.' } },
  { id: 'imbalance', code: 'BAL', label: { fr: 'Déséquilibre cellules (ΔV fort)', ar: 'عدم توازن الخلايا', en: 'Severe cell imbalance' }, hint: { fr: 'Une cellule est nettement plus haute : U1 active les résistances CMS RB1/RB2 (47 Ω) pour la ramener au niveau des autres.', ar: 'تفعّل U1 مقاومتَي الموازنة RB1/RB2 (47 Ω) لتفريغ الخلية المرتفعة.', en: 'High cell triggers U1 to switch SMD bleed resistors RB1/RB2 (47 Ω) to equalize the string.' } },
  { id: 'overtemp', code: 'OTP', label: { fr: 'Surchauffe pack (> 55 °C)', ar: 'سخونة زائدة بالبطارية', en: 'Pack over-temperature' }, hint: { fr: 'La sonde NTC informe U1 qui coupe Q1 (CHG) et Q2 (DSG) tant que les cellules ne refroidissent pas.', ar: 'يبلغ حسّاس NTC شريحة U1 فتفصل Q1 وQ2 حتى تبرد الخلايا.', en: 'NTC probe signals U1 to shut off both Q1 (CHG) & Q2 (DSG) until cells cool.' } },
  { id: 'short', code: 'SCP', label: { fr: 'Court-circuit sortie (P+/P−)', ar: 'قصر في المخارج', en: 'Output short circuit' }, hint: { fr: 'Le shunt SH1 (5 mΩ) détecte un pic de courant et U1 coupe Q1/Q2 en < 300 µs.', ar: 'يكشف الشانت SH1 التيار العالي وتفصل U1 الترانزستورين Q1/Q2 خلال أقل من 300 µs.', en: 'Shunt SH1 (5 mΩ) detects the spike and U1 trips Q1/Q2 in under 300 µs.' } },
];

export const BMS_SUBSYSTEMS: { id: BmsSubId; code: string; label: TriText; role: TriText; nominal: TriText }[] = [
  { id: 'charger', code: 'CHG', label: { fr: 'Chargeur CC/CV 16,8 V (J_IN · BR1)', ar: 'شاحن CC/CV (J_IN · BR1)', en: '16.8 V CC/CV charger (J_IN · BR1)' }, role: { fr: 'Entre par J_IN et BR1 pour fournir un courant constant puis une tension constante précise pour 4S.', ar: 'يدخل عبر J_IN وBR1 لتوفير شحن آمن بتيار ثم جهد ثابت.', en: 'Feeds via J_IN and BR1 for precision 4S CC/CV charging.' }, nominal: { fr: '16,80 V ±0,05 V · 4 A', ar: '16.80 V · 4 A', en: '16.80 V ±0.05 V · 4 A' } },
  { id: 'bus', code: 'BUS', label: { fr: 'Barrette cuivre puissance', ar: 'ناقل نحاسي للتيار', en: 'Copper power busbar' }, role: { fr: 'Transporte les forts courants entre BR1+, SH1 et la sortie P+ avec une très faible chute ohmique.', ar: 'ينقل التيارات العالية بين BR1+ وSH1 وP+ بأقل فقد ممكن.', en: 'Carries high pack current between BR1+, SH1, and P+ with minimal drop.' }, nominal: { fr: '30 A continu · cuivre étamé', ar: '30 A مستمر', en: '30 A continuous' } },
  { id: 'mosfets', code: 'U1·Q1/2', label: { fr: 'Superviseur U1 & MOSFET CHG/DSG', ar: 'شريحة U1 وترانزستورات Q1/Q2', en: 'U1 controller & CHG/DSG MOSFETs' }, role: { fr: 'U1 (BMS4S) pilote Q1 (CHG) et Q2 (DSG) dos-à-dos (drain commun) pour couper indépendamment charge ou décharge.', ar: 'تقود U1 الترانزستورين Q1 (CHG) وQ2 (DSG) بشكل مستقل لفصل الشحن أو التفريغ.', en: 'U1 (BMS4S) drives back-to-back Q1 (CHG) and Q2 (DSG) MOSFETs to isolate charge or discharge.' }, nominal: { fr: 'SOIC-8 · Rds(on) < 8 mΩ · 40 V', ar: 'SOIC-8 · Rds(on) < 8 mΩ', en: 'SOIC-8 · Rds(on) < 8 mΩ · 40 V' } },
  { id: 'balance', code: 'BAL', label: { fr: 'Équilibrage CMS (RB1 / RB2)', ar: 'مقاومات موازنة (RB1 / RB2)', en: 'SMD balance bank (RB1 / RB2)' }, role: { fr: 'Pilotées par U1 (broches 3 et 4), RB1/RB2 déchargent doucement toute cellule dépassant 4,18 V.', ar: 'تُفعَّل RB1/RB2 عبر U1 لتفريغ الخلايا المرتفعة فوق 4.18 V تدريجياً.', en: 'Driven by U1 (pins 3 & 4), RB1/RB2 gently bleed cells above 4.18 V.' }, nominal: { fr: '47 Ω CMS (470) · ~85 mA', ar: '47 Ω (470) · ~85 mA', en: '47 Ω SMD (470) · ~85 mA' } },
  { id: 'cells', code: '4S', label: { fr: '4 cellules 18650 (B1–B4)', ar: '4 خلايا 18650 (B1–B4)', en: '4× 18650 Li-Ion cells (B1–B4)' }, role: { fr: 'Stockent l’énergie chimique ; les 4 prises B1–B4 sont lues séparément par U1 (broches 5 à 8).', ar: 'تخزّن الطاقة وتُقرأ أطراف B1–B4 منفردةً عبر U1 (الأطراف 5–8).', en: 'Store energy; B1–B4 taps are individually sensed by U1 (pins 5–8).' }, nominal: { fr: '14,8 V nom. · 16,8 V max', ar: '14.8 V اسمي · 16.8 V أقصى', en: '14.8 V nom · 16.8 V max' } },
  { id: 'ntc', code: 'NTC', label: { fr: 'Sonde thermique cellules', ar: 'حسّاس حرارة الخلايا', en: 'Cell temp NTC' }, role: { fr: 'Interdit via U1 la charge sous 0 °C et toute utilisation au-delà de 55 °C.', ar: 'تمنع عبر U1 الشحن في البرودة الشديدة أو السخونة فوق 55 °C.', en: 'Tells U1 to block charging below 0 °C or any use above 55 °C.' }, nominal: { fr: '10 kΩ @ 25 °C', ar: '10 kΩ @ 25°C', en: '10 kΩ @ 25 °C' } },
  { id: 'shunt', code: 'SH1', label: { fr: 'Shunt de mesure courant', ar: 'مقاومة قياس التيار SH1', en: 'Current sense shunt SH1' }, role: { fr: 'Mesure chaque ampère entrant/sortant sur le rail + pour déclencher la coupure court-circuit.', ar: 'يقيس التيار الداخل والخارج ويكشف القصر فوراً.', en: 'Measures live pack current on the + rail to trigger SCP cutoff.' }, nominal: { fr: '5 mΩ · précision 1%', ar: '5 mΩ · دقة 1%', en: '5 mΩ · 1% precision' } },
  { id: 'output', code: 'OUT', label: { fr: 'Câbles sortie P+ / P−', ar: 'كابلات الخرج P+ / P−', en: 'Output leads P+ / P−' }, role: { fr: 'Alimentent la charge uniquement si U1 maintient Q2 (DSG) passant et SH1 sans défaut.', ar: 'تغذّي الحمل فقط عندما تُبقي U1 الترانزستور Q2 موصلاً.', en: 'Power the load only while U1 keeps Q2 (DSG) on and SH1 clear.' }, nominal: { fr: 'Silicone 12 AWG · 16,8 V max', ar: 'سلك سيليكون 12 AWG', en: '12 AWG silicone · 16.8 V max' } },
];

export interface BmsSimParams {
  mode: BmsMode;
  running: boolean;
  socPct: number;
  cellTempC: number;
  fault: BmsFaultId;
  timeSec: number;
}

export function computeBmsSim(p: BmsSimParams) {
  const meta = BMS_MODES.find((x) => x.id === p.mode) ?? BMS_MODES[0];
  const baseV = 3.0 + (p.socPct / 100) * 1.18;
  const cells = [
    +(baseV + (p.fault === 'uvp' ? -0.45 : 0)).toFixed(2),
    +(baseV + 0.01).toFixed(2),
    +(baseV + (p.fault === 'ovp' ? 0.42 : p.fault === 'imbalance' || p.mode === 'balance' ? 0.14 : -0.01)).toFixed(2),
    +(baseV + (p.fault === 'imbalance' ? -0.12 : 0.01)).toFixed(2),
  ].map((v) => Math.max(2.4, Math.min(4.35, v)));

  const packV = +cells.reduce((a, b) => a + b, 0).toFixed(2);
  const deltaMv = Math.round((Math.max(...cells) - Math.min(...cells)) * 1000);

  const ovpTrip = p.fault === 'ovp' || Math.max(...cells) >= 4.25;
  const uvpTrip = p.fault === 'uvp' || Math.min(...cells) <= 2.75;
  const otpTrip = p.fault === 'overtemp' || p.cellTempC > 55;
  const scpTrip = p.fault === 'short';

  const chgMosfetOn = p.running && p.mode !== 'discharge' && !ovpTrip && !otpTrip && !scpTrip;
  const dsgMosfetOn = p.running && !uvpTrip && !otpTrip && !scpTrip;
  const balancing = p.running && (p.mode === 'balance' || p.fault === 'imbalance' || deltaMv >= 80) && !otpTrip && !scpTrip;

  const currentA = !p.running
    ? 0
    : p.mode === 'discharge'
    ? dsgMosfetOn ? -6.5 : 0
    : chgMosfetOn
    ? p.mode === 'cc' ? 4.0 : p.mode === 'cv' ? +Math.max(0.4, (100 - p.socPct) * 0.14).toFixed(1) : 0.25
    : 0;

  let errorCode: string | null = null;
  if (scpTrip) errorCode = 'SCP';
  else if (ovpTrip) errorCode = 'OVP';
  else if (uvpTrip) errorCode = 'UVP';
  else if (otpTrip) errorCode = 'OTP';
  else if (p.fault === 'imbalance') errorCode = 'BAL';

  return { meta, cells, packV, deltaMv, chgMosfetOn, dsgMosfetOn, balancing, currentA, ovpTrip, uvpTrip, otpTrip, scpTrip, errorCode };
}

// ─────────────────────────────────────────────────────────────────────────────
// 9) CHAUDIÈRE MURALE À GAZ (M-10)
// ─────────────────────────────────────────────────────────────────────────────
export type BoilerMode = 'standby' | 'heating' | 'dhw' | 'purge';
export type BoilerFaultId = 'none' | 'no-flame' | 'air-switch' | 'low-pressure' | 'overheat' | 'pump-jam';
export type BoilerSubId = 'fan' | 'exchanger' | 'burner' | 'ionization' | 'gasvalve' | 'vessel' | 'pump' | 'pcb';

export const BOILER_MODES: { id: BoilerMode; step: string; label: TriText; targetC: number }[] = [
  { id: 'standby', step: '1', label: { fr: 'Veille été', ar: 'استعداد', en: 'Standby' }, targetC: 40 },
  { id: 'heating', step: '2', label: { fr: 'Chauffage (65 °C)', ar: 'تدفئة (65°C)', en: 'Heating (65 °C)' }, targetC: 65 },
  { id: 'dhw', step: '3', label: { fr: 'Eau chaude (ECS)', ar: 'ماء ساخن فوري', en: 'Hot water (DHW)' }, targetC: 50 },
  { id: 'purge', step: '4', label: { fr: 'Pré-purge fumées', ar: 'طرد الغازات', en: 'Flue pre-purge' }, targetC: 45 },
];

export const BOILER_FAULTS: { id: BoilerFaultId; code: string; label: TriText; hint: TriText }[] = [
  { id: 'none', code: 'OK', label: { fr: 'Fonctionnement normal', ar: 'تشغيل طبيعي', en: 'Normal operation' }, hint: { fr: 'Dépression d’air OK, flamme bleue stable détectée par ionisation.', ar: 'ضغط الهواء سليم واللهب الأزرق مستقر.', en: 'Draft OK and stable blue flame confirmed by ionization rod.' } },
  { id: 'no-flame', code: 'F28', label: { fr: 'Défaut allumage / ionisation', ar: 'فشل الإشعال / غياب اللهب', en: 'Ignition / flame loss' }, hint: { fr: 'Aucun courant µA sur la sonde d’ionisation : la vanne gaz se referme aussitôt (vérifier gaz/électrode).', ar: 'لا تيار تأيّن على القطب: يُغلق صمّام الغاز فوراً.', en: 'No µA flame signal: gas valve shuts immediately.' } },
  { id: 'air-switch', code: 'F32', label: { fr: 'Extracteur / pressostat air KO', ar: 'عطل مروحة السحب / الهواء', en: 'Flue fan / air fault' }, hint: { fr: 'Sans confirmation de tirage, l’étincelle et le gaz sont interdits.', ar: 'دون تأكيد التهوية يُمنع الإشعال وفتح الغاز.', en: 'Without draft proof, spark and gas remain locked out.' } },
  { id: 'low-pressure', code: 'F22', label: { fr: 'Manque d’eau (< 0,7 bar)', ar: 'نقص ضغط الماء', en: 'Low water pressure' }, hint: { fr: 'Ouvrez le robinet de remplissage jusqu’à 1,2–1,5 bar pour réarmer la chaudière.', ar: 'افتح صمّام التعبئة حتى 1.2–1.5 بار.', en: 'Refill heating loop to 1.2–1.5 bar to clear lockout.' } },
  { id: 'overheat', code: 'F20', label: { fr: 'Surchauffe échangeur (> 95 °C)', ar: 'سخونة زائدة بالمبادل', en: 'Overheat limit (> 95 °C)' }, hint: { fr: 'Le limiteur Klixon coupe immédiatement la vanne gaz pour éviter l’ébullition.', ar: 'يفصل قاطع الحرارة صمّام الغاز لمنع الغليان.', en: 'High-limit Klixon cuts gas immediately to prevent boiling.' } },
  { id: 'pump-jam', code: 'F24', label: { fr: 'Circulateur bloqué', ar: 'مضخّة التدوير عالقة', en: 'Circulation pump jammed' }, hint: { fr: 'L’eau ne circule plus dans l’échangeur : montée rapide en °C puis sécurité.', ar: 'الماء لا يدور فترتفع الحرارة بسرعة وتفصل الحماية.', en: 'Stagnant coil spikes temperature into safety cutoff.' } },
];

export const BOILER_SUBSYSTEMS: { id: BoilerSubId; code: string; label: TriText; role: TriText; nominal: TriText }[] = [
  { id: 'fan', code: 'FAN', label: { fr: 'Extracteur de fumées', ar: 'مروحة سحب الدخان', en: 'Flue extractor fan' }, role: { fr: 'Purge la chambre avant allumage et évacue les fumées vers l’extérieur.', ar: 'تطرد الغازات قبل الإشعال وتخرج الدخان بأمان.', en: 'Purges combustion chamber and exhausts flue gases.' }, nominal: { fr: '230 V~ modulé · pressostat OK', ar: '230 V~ متغيّر السرعة', en: 'Variable speed · draft proven' } },
  { id: 'exchanger', code: 'HEX', label: { fr: 'Échangeur serpentin inox', ar: 'المبادل الحراري اللولبي', en: 'Spiral heat exchanger' }, role: { fr: 'Capte la chaleur des flammes pour chauffer rapidement l’eau du circuit.', ar: 'يمتص حرارة اللهب لتسخين الماء بسرعة.', en: 'Transfers burner heat cleanly into circulating water.' }, nominal: { fr: '24 kW · inox 316L', ar: '24 kW · ستانلس', en: '24 kW · 316L stainless' } },
  { id: 'burner', code: 'BRN', label: { fr: 'Brûleur flamme bleue', ar: 'شعلة الغاز الزرقاء', en: 'Premix gas burner' }, role: { fr: 'Mélange air et gaz pour une combustion propre modulée selon la température.', ar: 'يمزج الهواء والغاز لاحتراق نظيف وفعّال.', en: 'Modulating air-gas mix for clean blue flame.' }, nominal: { fr: '3,5–24 kW modulable', ar: '3.5–24 kW', en: '3.5–24 kW modulating' } },
  { id: 'ionization', code: 'ION', label: { fr: 'Allumeur & sonde ionisation', ar: 'شرارة وقطب التأيّن', en: 'Igniter & flame rod' }, role: { fr: 'L’électrode allume le gaz puis la sonde confirme la flamme par courant µA.', ar: 'تشعل الغاز ثم تؤكّد وجود اللهب بتيار دقيق µA.', en: 'Sparks the gas and senses flame presence in µA.' }, nominal: { fr: 'I_ion = 2–15 µA', ar: '2–15 µA', en: '2–15 µA flame current' } },
  { id: 'gasvalve', code: 'GV1', label: { fr: 'Vanne gaz proportionnelle', ar: 'صمّام الغاز النسبي', en: 'Proportional gas valve' }, role: { fr: 'Double électrovanne de sécurité qui ouvre et dose le débit de gaz.', ar: 'صمّام أمان مزدوج ينظّم تدفق الغاز بدقّة.', en: 'Dual safety solenoid modulating gas flow.' }, nominal: { fr: '24 V DC · fermeture < 1 s', ar: '24 V DC · إغلاق < 1 ث', en: '24 V DC · shut < 1 s' } },
  { id: 'vessel', code: 'EXP', label: { fr: 'Vase d’expansion rouge', ar: 'خزّان التمدّد', en: 'Expansion vessel' }, role: { fr: 'Absorbe la dilatation de l’eau chaude pour maintenir la pression entre 1 et 2 bar.', ar: 'يمتص تمدّد الماء الساخن للحفاظ على الضغط.', en: 'Absorbs hot water expansion to stabilize pressure.' }, nominal: { fr: '1,2–1,5 bar à froid', ar: '1.2–1.5 بار', en: '1.2–1.5 bar cold' } },
  { id: 'pump', code: 'PMP', label: { fr: 'Circulateur chauffage', ar: 'مضخّة تدوير الماء', en: 'Circulation pump' }, role: { fr: 'Fait circuler l’eau chaude vers les radiateurs et empêche la surchauffe.', ar: 'تدفع الماء الساخن للرادياتورات وتمنع الغليان.', en: 'Circulates hot water through radiators & exchanger.' }, nominal: { fr: '230 V~ · 45–65 W', ar: '230 V~ · 45–65 W', en: '230 V~ · 45–65 W' } },
  { id: 'pcb', code: 'PCB', label: { fr: 'Carte sécurité & régulation', ar: 'لوحة الأمان والتحكّم', en: 'Safety & control PCB' }, role: { fr: 'Orchestre la séquence complète (purge → étincelle → gaz → ionisation) et affiche F20–F32.', ar: 'تدير تسلسل الأمان الكامل وتعرض رموز الأعطال.', en: 'Runs full safety sequence and reports F20–F32 faults.' }, nominal: { fr: '230 V~ / 24 V DC', ar: '230 V~ / 24 V DC', en: '230 V~ / 24 V DC' } },
];

export interface BoilerSimParams {
  mode: BoilerMode;
  running: boolean;
  targetTempC: number;
  flowTempC: number;
  pressureBar: number;
  fault: BoilerFaultId;
  timeSec: number;
}

export function computeBoilerSim(p: BoilerSimParams) {
  const meta = BOILER_MODES.find((x) => x.id === p.mode) ?? BOILER_MODES[1];
  const demand = p.running && (p.mode === 'heating' || p.mode === 'dhw');
  const pressureOk = p.fault !== 'low-pressure' && p.pressureBar >= 0.7;
  const airOk = p.fault !== 'air-switch';
  const overheat = p.fault === 'overheat' || p.flowTempC >= 95;
  const pumpFault = p.fault === 'pump-jam';
  const noFlame = p.fault === 'no-flame';

  const fanOn = p.running && airOk && (demand || p.mode === 'purge');
  const pumpOn = p.running && !pumpFault && pressureOk && (demand || p.flowTempC > 60);
  const gasValveOpen = demand && pressureOk && airOk && !overheat && !noFlame && p.flowTempC < p.targetTempC + 3;
  const burnerOn = gasValveOpen;
  const flameIonUa = burnerOn ? +(6.5 + Math.sin(p.timeSec * 3) * 0.6 + (p.targetTempC - 40) * 0.08).toFixed(1) : 0;
  const powerKw = burnerOn ? +(Math.min(24, Math.max(4, (p.targetTempC - p.flowTempC + 10) * 0.6))).toFixed(1) : 0;

  let errorCode: string | null = null;
  if (noFlame && demand) errorCode = 'F28';
  else if (!airOk && p.running) errorCode = 'F32';
  else if (!pressureOk) errorCode = 'F22';
  else if (overheat) errorCode = 'F20';
  else if (pumpFault && demand) errorCode = 'F24';

  return { meta, demand, pressureOk, airOk, overheat, pumpFault, fanOn, pumpOn, gasValveOpen, burnerOn, flameIonUa, powerKw, errorCode };
}


