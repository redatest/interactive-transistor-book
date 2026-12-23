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
