export type TriText = { fr: string; ar: string; en: string };

export type RealMachineId =
  | 'washing-machine'
  | 'dishwasher'
  | 'fridge-inverter'
  | 'microwave'
  | 'ac-inverter'
  | 'welding-inverter'
  | 'pc-ups'
  | 'induction-cooktop'
  | 'liion-bms'
  | 'gas-boiler';

export interface RealMachineMeta {
  id: RealMachineId;
  code: string;
  title: TriText;
  subtitle: TriText;
  powerSpec: string;
  tags: string[];
  available: boolean;
}

export interface MachinePrinciple {
  summary: TriText;
  steps: { num: string; title: TriText; detail: TriText; spec: string }[];
  safety: TriText;
}

export const REAL_MACHINES: RealMachineMeta[] = [
  {
    id: 'washing-machine',
    code: 'M-01',
    title: { fr: 'Machine à laver (hublot)', ar: 'غسّالة ملابس (تحميل أمامي)', en: 'Front-Load Washing Machine' },
    subtitle: {
      fr: 'Tambour animé, cycle automatique, triac moteur, relais chauffage, NTC, pressostat, carte PCB 3D et pannes réelles.',
      ar: 'أسطوانة متحركة، دورة آلية، ترياك المحرّك، مرحّل التسخين، حسّاس NTC، ضغط الماء، لوحة PCB ثلاثية الأبعاد وأعطال حقيقية.',
      en: 'Live tumbling drum, automatic cycle, motor triac, heater relay, NTC, pressure switch, 3D PCB and real faults.',
    },
    powerSpec: '230 V~ · 50 Hz · 2,2 kW',
    tags: ['Triac', 'SMPS', 'NTC', 'Tachy', 'Pressostat'],
    available: true,
  },
  {
    id: 'dishwasher',
    code: 'M-02',
    title: { fr: 'Lave-vaisselle', ar: 'جلّاية صحون', en: 'Dishwasher' },
    subtitle: {
      fr: 'Bras rotatifs animés, Aquastop, pompe de cyclage, tunnel chauffant, capteur de turbidité optique et carte PCB 3D.',
      ar: 'أذرع رشّ دوّارة، صمّام Aquastop، مضخّة تدوير، سخّان فوري، حسّاس عكارة ضوئي ولوحة PCB ثلاثية الأبعاد.',
      en: 'Spinning spray arms, Aquastop safety, circulation pump, flow heater, optical turbidity sensor and 3D PCB.',
    },
    powerSpec: '230 V~ · 50 Hz · 2,1 kW',
    tags: ['Aquastop', 'Cyclage', 'NTC', 'Turbidité', 'Triac'],
    available: true,
  },
  {
    id: 'fridge-inverter',
    code: 'M-03',
    title: { fr: 'Réfrigérateur Inverter', ar: 'ثلاجة إنفرتر', en: 'Inverter Refrigerator' },
    subtitle: {
      fr: 'Cycle thermodynamique R600a, compresseur BLDC triphasé (30–120 Hz), module IPM, dégivrage No-Frost et carte PCB 3D.',
      ar: 'دورة تبريد R600a، ضاغط BLDC ثلاثي الأطوار (30–120 Hz)، وحدة IPM، إذابة جليد آلية ولوحة PCB ثلاثية الأبعاد.',
      en: 'R600a refrigeration cycle, 3-phase BLDC compressor (30–120 Hz), IPM board, No-Frost defrost and 3D PCB.',
    },
    powerSpec: '230 V~ · BLDC 3~ · 160 W',
    tags: ['IPM', 'BLDC', 'R600a', 'No-Frost', 'NTC'],
    available: true,
  },
  {
    id: 'microwave',
    code: 'M-04',
    title: { fr: 'Micro-ondes', ar: 'ميكروويف', en: 'Microwave Oven' },
    subtitle: {
      fr: 'Magnétron 2,45 GHz, doubleur HT 4000 V, transformateur MOT, plateau tournant, gril quartz et sécurité de porte.',
      ar: 'ماغنترون 2.45 GHz، مضاعف جهد عالٍ 4000 V، محوّل MOT، طبق دوّار، شواية كوارتز ومفاتيح أمان الباب.',
      en: '2.45 GHz magnetron, 4000 V HV doubler, MOT transformer, turntable, quartz grill and door interlocks.',
    },
    powerSpec: '230 V~ · HT 4 kV · 1,3 kW',
    tags: ['Magnétron', 'MOT', 'Doubleur HT', 'Gril', 'Klixon'],
    available: true,
  },
  {
    id: 'ac-inverter',
    code: 'M-05',
    title: { fr: 'Climatiseur Inverter', ar: 'مكيّف هواء إنفرتر', en: 'Inverter Air Conditioner' },
    subtitle: {
      fr: 'Système split réversible (froid/chaud), vanne 4 voies, détendeur électronique EXV, compresseur BLDC et PFC.',
      ar: 'نظام سبليت عاكس (بارد/ساخن)، صمّام رباعي، تمدّد إلكتروني EXV، ضاغط BLDC ودارة PFC.',
      en: 'Reversible split heat pump (cool/heat), 4-way valve, electronic EXV, BLDC compressor and active PFC.',
    },
    powerSpec: '230 V~ · R32 · 1,4 kW',
    tags: ['Split', 'PFC', 'IPM', 'Vanne 4V', 'EXV'],
    available: true,
  },
  {
    id: 'welding-inverter',
    code: 'M-06',
    title: { fr: 'Poste de soudure Inverter', ar: 'جهاز لحام إنفرتر MMA', en: 'Inverter Welding Machine' },
    subtitle: {
      fr: 'Onduleur IGBT 40 kHz, transformateur ferrite HF, redressement 160 A, shunt PID, Anti-Stick et carte PCB 3D.',
      ar: 'عاكس IGBT بتردد 40 kHz، محوّل فيرايت عالي التردد، تقويم 160 A، شانت PID، حماية الالتصاق ولوحة PCB.',
      en: '40 kHz IGBT inverter, HF ferrite transformer, 160 A output rectifier, PID shunt, Anti-Stick and 3D PCB.',
    },
    powerSpec: '230 V~ · IGBT 40 kHz · 160 A',
    tags: ['IGBT', 'HF T1', 'Arc MMA', 'Shunt', 'Anti-Stick'],
    available: true,
  },
  {
    id: 'pc-ups',
    code: 'M-07',
    title: { fr: 'Onduleur pour PC (UPS)', ar: 'جهاز UPS للحاسوب', en: 'PC UPS (Line-Interactive)' },
    subtitle: {
      fr: 'Régulation AVR (Boost/Trim), batterie 12 V 9 Ah, chargeur CC/CV, push-pull MOSFET, relais 4 ms et carte PCB 3D.',
      ar: 'منظّم AVR (رفع/خفض)، بطارية 12 V 9 Ah، شاحن ذكي، عاكس MOSFET، مرحّل تحويل 4 ms ولوحة PCB.',
      en: 'AVR Boost/Trim, 12 V 9 Ah AGM battery, CC/CV charger, MOSFET push-pull inverter, 4 ms relay and 3D PCB.',
    },
    powerSpec: '230 V~ · 12 V 9 Ah · 1000 VA',
    tags: ['AVR', 'Batterie', 'MOSFET', 'Relais 4ms', 'USB'],
    available: true,
  },
  {
    id: 'induction-cooktop',
    code: 'M-08',
    title: { fr: 'Plaque à induction', ar: 'موقد حثّي (إندكشن)', en: 'Induction Cooktop' },
    subtitle: {
      fr: 'Bobine cuivre plate, résonance LC 25 kHz, IGBT, détection casserole, sonde verre NTC et carte PCB 3D.',
      ar: 'ملف نحاسي حلزوني، رنين LC بتردد 25 kHz، IGBT، كشف الأواني، حسّاس NTC ولوحة PCB ثلاثية الأبعاد.',
      en: 'Flat copper spiral coil, 25 kHz LC resonance, IGBT switch, pan detection, glass NTC and 3D PCB.',
    },
    powerSpec: '230 V~ · 25 kHz · 2,1 kW',
    tags: ['IGBT', 'Bobine LC', 'Pan Detect', 'NTC', 'MKP'],
    available: true,
  },
  {
    id: 'liion-bms',
    code: 'M-09',
    title: { fr: 'Chargeur & BMS Li-Ion', ar: 'شاحن ونظام BMS ليثيوم', en: 'Li-Ion Charger & BMS' },
    subtitle: {
      fr: 'Pack 4S 18650, chargeur CC/CV, équilibrage actif/passif, MOSFET dos-à-dos, shunt et protections OVP/UVP.',
      ar: 'حزمة 4S 18650، شاحن CC/CV، موازنة الخلايا، ترانزستورات MOSFET وحمايات OVP/UVP.',
      en: '4S 18650 pack, CC/CV buck charger, cell balancing, back-to-back MOSFETs and OVP/UVP protection.',
    },
    powerSpec: '230 V~ → 16,8 V · 4S 5 A',
    tags: ['BMS 4S', 'CC/CV', 'Balance', 'MOSFET', 'NTC'],
    available: true,
  },
  {
    id: 'gas-boiler',
    code: 'M-10',
    title: { fr: 'Chaudière murale à gaz', ar: 'سخّان/مرجل غاز جداري', en: 'Wall-Hung Gas Boiler' },
    subtitle: {
      fr: 'Extracteur fumées, pressostat air, allumage HT, sonde ionisation flamme, vanne gaz proportionnelle et pompe.',
      ar: 'مروحة سحب الدخان، حسّاس الهواء، شرارة إشعال، قطب تأيّن اللهب، صمّام غاز ومضخّة تدوير.',
      en: 'Flue extractor fan, air switch, HV igniter, ionization flame rod, gas valve and hydronic pump.',
    },
    powerSpec: '230 V~ · 24 kW gaz',
    tags: ['Ionisation', 'Vanne gaz', 'Allumeur', 'Pompe', 'CTN'],
    available: true,
  },
];

export const MACHINE_PRINCIPLES: Record<RealMachineId, MachinePrinciple> = {
  'washing-machine': {
    summary: {
      fr: 'Le lave-linge transforme l’énergie électrique 230 V~ en action mécanique, thermique et hydraulique pilotée en boucle fermée par une carte électronique à microcontrôleur.',
      ar: 'تحوّل الغسّالة كهرباء 230 V~ إلى عمل ميكانيكي وحراري وهيدروليكي تُشرف عليه لوحة التحكّم ضمن حلقة مغلقة.',
      en: 'A washing machine converts 230 V~ mains into closed-loop mechanical, thermal, and hydraulic actions orchestrated by an MCU control board.',
    },
    steps: [
      { num: '01', title: { fr: 'Alimentation & verrouillage', ar: 'التغذية وقفل الباب', en: 'Power & door lock' }, detail: { fr: 'Le convertisseur SMPS (LNK304) produit 12 V/5 V depuis le bus 325 V DC. Le verrou PTC bloque le hublot et valide la sécurité.', ar: 'يولّد المزوّد 12 V/5 V ويقفل PTC الباب قبل السماح بأي مرحلة.', en: 'LNK304 SMPS creates 12 V/5 V from the 325 V bus. The PTC latch locks the door.' }, spec: '325 V → 12 V / 5 V' },
      { num: '02', title: { fr: 'Remplissage & pressostat', ar: 'التعبئة وحسّاس الضغط', en: 'Fill & pressure sensing' }, detail: { fr: 'L’électrovanne ouvre l’eau ; la colonne d’air comprimé fait varier la fréquence du pressostat jusqu’au niveau cible.', ar: 'يفتح الصمّام الماء فيرتفع ضغط الهواء وتتغيّر إشارة الحسّاس حتى المستوى المطلوب.', en: 'Solenoid admits water while trapped air shifts pressostat frequency to target.' }, spec: '26,5 → 21,8 kHz' },
      { num: '03', title: { fr: 'Chauffage régulé (NTC)', ar: 'التسخين المنظّم (NTC)', en: 'NTC-regulated heating' }, detail: { fr: 'Le relais K1 alimente la résistance 2000 W jusqu’à ce que la thermistance NTC atteigne la résistance correspondant à la consigne.', ar: 'يغذّي المرحّل K1 السخّان 2000 W حتى تصل مقاومة NTC إلى درجة الحرارة المضبوطة.', en: 'Relay K1 powers the 2000 W heater until the NTC probe hits setpoint.' }, spec: '~26 Ω · 10 kΩ @ 25 °C' },
      { num: '04', title: { fr: 'Moteur par triac + tachy', ar: 'الترياك والتاكو', en: 'Triac & tachometer loop' }, detail: { fr: 'Le MCU ajuste l’angle d’amorçage α du triac BTA16 et compare en permanence la vitesse renvoyée par la bobine tachy.', ar: 'يضبط المعالج زاوية قدح الترياك α ويراقب السرعة الفعلية عبر ملف التاكو.', en: 'MCU modulates triac firing angle α against tachometer RPM feedback.' }, spec: 'α = 30–130° · 8 p/tr' },
    ],
    safety: {
      fr: 'Sécurité atelier : débranchez avant toute mesure ohmique (résistance ~26 Ω, pompe ~160 Ω). La carte secteur n’est pas isolée du 230 V~.',
      ar: 'السلامة: افصل الكهرباء قبل قياس المقاومة؛ لوحة التغذية غير معزولة عن 230 V~.',
      en: 'Bench safety: unplug before ohm checks (heater ~26 Ω, pump ~160 Ω). The SMPS board is mains-referenced.',
    },
  },
  dishwasher: {
    summary: {
      fr: 'Le lave-vaisselle recycle une petite quantité d’eau chaude sous pression à travers des bras rotatifs, filtrée et contrôlée optiquement pour nettoyer puis sécher la vaisselle.',
      ar: 'تعيد جلّاية الصحون تدوير كمية صغيرة من الماء الساخن المضغوط عبر أذرع دوّارة مع مراقبة ضوئية لنقاوة الماء.',
      en: 'A dishwasher recirculates a small charge of pressurized hot water through rotating jets, optically tracking clarity before draining and drying.',
    },
    steps: [
      { num: '01', title: { fr: 'Admission sécurisée Aquastop', ar: 'دخول الماء الآمن', en: 'Aquastop intake' }, detail: { fr: 'L’électrovanne remplit le fond de cuve. Un flotteur polystyrène coupe immédiatement l’arrivée en cas de fuite.', ar: 'يمتلئ الحوض وتراقب العوّامة السفلية أي تسرّب فتغلق الصمّام فوراً.', en: 'Inlet solenoid fills the sump while a base float guards against leaks.' }, spec: '230 V~ · ~3,6 kΩ' },
      { num: '02', title: { fr: 'Cyclage & bras hydrauliques', ar: 'الضخّ والأذرع الدوّارة', en: 'Jet recirculation' }, detail: { fr: 'La pompe de cyclage envoie l’eau dans le tunnel chauffant puis dans les bras gicleurs qui tournent par simple réaction.', ar: 'تضغط المضخّة الماء عبر السخّان إلى الأذرع التي تدور بقوة ردّ الفعل المائي.', en: 'Circulation pump forces water through the heater into reaction-driven arms.' }, spec: '0,4–0,8 bar' },
      { num: '03', title: { fr: 'Contrôle turbidité optique', ar: 'قياس العكارة الضوئي', en: 'Optical soil sensing' }, detail: { fr: 'Une barrière infrarouge mesure la transparence de l’eau afin d’adapter la durée de lavage et le nombre de rinçages.', ar: 'يقيس شعاع تحت أحمر شفافية الماء لضبط مدّة الغسل والشطف تلقائياً.', en: 'IR beam transparency tailors wash time and extra rinse passes.' }, spec: '0,6 → 4,2 V DC' },
      { num: '04', title: { fr: 'Vidange & séchage chaud', ar: 'التصريف والتجفيف', en: 'Drain & thermal dry' }, detail: { fr: 'La pompe synchrone évacue l’eau sale puis la chaleur résiduelle condense la vapeur sur les parois inox.', ar: 'تفرّغ المضخّة الماء ثم تتكثّف الرطوبة على الجدران لتجفيف الأواني.', en: 'Synchronous drain clears greywater before warm condensation drying.' }, spec: '30 W · ~160 Ω' },
    ],
    safety: {
      fr: 'Sécurité atelier : contrôlez le tunnel chauffant (~26 Ω) hors tension et vidangez l’eau du fond de cuve avant d’inspecter le flotteur Aquastop.',
      ar: 'السلامة: افصل الكهرباء قبل فحص السخّان وفرّغ الماء قبل فحص عوّامة Aquastop.',
      en: 'Bench safety: verify the flow heater (~26 Ω) unpowered and clear sump water before testing the Aquastop float.',
    },
  },
  'fridge-inverter': {
    summary: {
      fr: 'Le réfrigérateur déplace la chaleur de l’intérieur vers la pièce grâce au changement d’état du fluide R600a, dont le compresseur BLDC ajuste continuellement la vitesse.',
      ar: 'تنقل الثلاجة الحرارة من الداخل للخارج عبر تبخّر وتكثّف غاز R600a مع تحكّم مستمر في سرعة الضاغط BLDC.',
      en: 'The fridge pumps heat from cabinet to room using R600a phase change, with a variable-speed BLDC compressor matching exact demand.',
    },
    steps: [
      { num: '01', title: { fr: 'Redressement & bus 325 V', ar: 'التقويم وناقل 325 V', en: 'Rectifier & DC bus' }, detail: { fr: 'Le pont redresseur et les gros condensateurs transforment 230 V~ en bus continu lissé de ~325 V.', ar: 'يحوّل الجسر والمكثّفات 230 V~ إلى جهد مستمر أملس 325 V.', en: 'Bridge rectifier and bulk caps turn 230 V~ into a steady 325 V DC bus.' }, spec: '325 V DC' },
      { num: '02', title: { fr: 'Onduleur triphasé IPM', ar: 'عاكس ثلاثي الأطوار IPM', en: '3-phase IPM drive' }, detail: { fr: 'Six IGBT commandés en MLI (SPWM) fabriquent trois phases déphasées de 120° entre 30 et 120 Hz.', ar: 'ستة ترانزستورات IGBT تولّد ثلاث موجات متوازنة بزاوية 120° بين 30 و120 Hz.', en: 'Six IGBTs generate balanced 120°-shifted SPWM phases from 30 to 120 Hz.' }, spec: '30–120 Hz · 3~' },
      { num: '03', title: { fr: 'Cycle frigorifique R600a', ar: 'دورة التبريد R600a', en: 'R600a thermo cycle' }, detail: { fr: 'Compression → condensation chaude dehors → détente par capillaire → évaporation glacée à l’intérieur.', ar: 'انضغاط ← تكثيف ساخن ← تمدّد بالشعري ← تبخّر بارد بالداخل.', en: 'Compression → hot outdoor condensation → capillary drop → cold evaporation.' }, spec: '−22 °C / +45 °C' },
      { num: '04', title: { fr: 'Dégivrage No-Frost', ar: 'إذابة الجليد الآلية', en: 'No-Frost defrost' }, detail: { fr: 'Le ventilateur coupe périodiquement et la résistance fond le givre de l’évaporateur sous surveillance CTN.', ar: 'تتوقف المروحة دورياً ويذيب السخّان الجليد بإشراف حسّاس CTN.', en: 'Fan pauses periodically while the heater clears evaporator frost.' }, spec: '180–240 W' },
    ],
    safety: {
      fr: 'Sécurité atelier : les condensateurs de la carte Inverter conservent 325 V DC après coupure ; attendez leur décharge et vérifiez l’absence de flamme (R600a inflammable).',
      ar: 'السلامة: يبقى الجهد 325 V على المكثّفات بعد الفصل، كما أن غاز R600a قابل للاشتعال.',
      en: 'Bench safety: Inverter bulk caps hold 325 V DC after unplugging; R600a refrigerant is flammable.',
    },
  },
  microwave: {
    summary: {
      fr: 'Le micro-ondes produit un rayonnement à 2,45 GHz qui met en vibration les molécules dipolaires d’eau des aliments, grâce à un élévateur haute tension de ~4000 V.',
      ar: 'يولّد الميكروويف أمواجاً بتردد 2.45 GHz تهزّ جزيئات الماء في الطعام عبر دارة رفع جهد تصل إلى ~4000 V.',
      en: 'A microwave radiates 2.45 GHz waves that vibrate polar water molecules inside food, powered by a ~4000 V half-wave voltage doubler.',
    },
    steps: [
      { num: '01', title: { fr: 'Chaîne de sécurité porte', ar: 'أمان الباب الثلاثي', en: 'Triple door interlock' }, detail: { fr: 'Trois micro-interrupteurs synchronisés coupent instantanément le primaire du transformateur à la moindre ouverture.', ar: 'ثلاثة مفاتيح متزامنة تفصل المحوّل فوراً عند أي فتح للباب.', en: 'Three synchronized microswitches drop MOT primary immediately on open.' }, spec: 'NO / NC ×3' },
      { num: '02', title: { fr: 'Transformateur MOT & doubleur', ar: 'المحوّل ومضاعف الجهد', en: 'MOT & HV doubler' }, detail: { fr: 'Le MOT élève 230 V~ à 2100 V~. Le condensateur et la diode HT additionnent les alternances pour atteindre −4000 Vc.', ar: 'يرفع المحوّل الجهد إلى 2100 V~ ويضاعفه المكثّف والدايود إلى −4000 V.', en: 'MOT outputs 2100 V~; HV cap and diode stack peaks to −4000 V.' }, spec: '2100 V~ → −4 kV' },
      { num: '03', title: { fr: 'Émission magnétron 2,45 GHz', ar: 'إشعاع الماغنترون', en: '2.45 GHz emission' }, detail: { fr: 'La cathode chauffée (3,2 V~) émet des électrons déviés par les aimants pour générer les micro-ondes dans les cavités résonantes.', ar: 'تنبعث الإلكترونات وتلتف بالمغناطيس لتوليد موجات 2.45 GHz داخل الرنّان.', en: 'Heated cathode emits electrons spun by magnets to radiate 2.45 GHz.' }, spec: '2,45 GHz · ~1 kW' },
      { num: '04', title: { fr: 'Régulation par découpage lent', ar: 'تعديل القدرة بالنبضات', en: 'Duty-cycle power control' }, detail: { fr: 'Pour réduire la puissance (ex. décongélation 35 %), le relais K1 allume et éteint le magnétron par créneaux de quelques secondes.', ar: 'لخفض القدرة يقوم المرحّل بتشغيل وإطفاء الماغنترون بدورات زمنية.', en: 'Lower power levels cycle relay K1 on/off over multi-second windows.' }, spec: 'Duty 10–100 %' },
    ],
    safety: {
      fr: 'DANGER MORTEL : ne travaillez jamais sous tension sur la partie HT (4000 V). Déchargez impérativement le condensateur HT avec une résistance isolée avant toute mesure.',
      ar: 'خطر قاتل: لا تعمل والجهد العالي (4000 V) موصول، وفرّغ المكثّف بمقاومة معزولة قبل القياس.',
      en: 'LETHAL HAZARD: never probe live HV (4000 V). Always discharge the HV capacitor safely before servicing.',
    },
  },
  'ac-inverter': {
    summary: {
      fr: 'Le climatiseur split est une pompe à chaleur réversible : en mode froid il évacue la chaleur dehors, en mode chaud la vanne 4 voies inverse le cycle thermodynamique.',
      ar: 'المكيّف السبليت مضخّة حرارة عكوسة: يطرد الحرارة خارجاً بالتبريد ويعكس الصمّام الرباعي الدورة للتدفئة.',
      en: 'A split Inverter AC is a reversible heat pump: cool mode rejects indoor heat outside, while the 4-way valve reverses the loop for heating.',
    },
    steps: [
      { num: '01', title: { fr: 'Liaison split ↔ extérieur', ar: 'التواصل بين الوحدتين', en: 'Indoor–outdoor link' }, detail: { fr: 'La carte intérieure transmet la consigne et la température ambiante via le fil série optocouplé S.', ar: 'ترسل الوحدة الداخلية درجة الحرارة المطلوبة عبر سلك الإشارة S.', en: 'Indoor unit relays setpoint and room temp over optocoupled wire S.' }, spec: 'Fil S (24 V pulse)' },
      { num: '02', title: { fr: 'PFC & onduleur IPM', ar: 'دارة PFC وعاكس IPM', en: 'Active PFC & IPM' }, detail: { fr: 'L’étage PFC élève le bus continu (~370 V DC) puis le module IPM varie la fréquence BLDC entre 20 et 115 Hz.', ar: 'ترفع PFC الجهد المستمر إلى ~370 V ثم تعدّل وحدة IPM التردد بين 20 و115 Hz.', en: 'Active PFC holds ~370 V DC as the IPM drives BLDC 20–115 Hz.' }, spec: '370 V DC · 20–115 Hz' },
      { num: '03', title: { fr: 'Vanne 4 voies (froid/chaud)', ar: 'الصمّام الرباعي', en: '4-way reversing valve' }, detail: { fr: 'Alimentée en 230 V~, elle inverse l’évaporateur et le condenseur pour chauffer efficacement en hiver.', ar: 'عند تغذيته بـ 230 V~ يعكس دور المبخّر والمكثّف للتدفئة شتاءً.', en: 'Energized at 230 V~, swaps evaporator and condenser roles for winter heat.' }, spec: '230 V~ ON = Chaud' },
      { num: '04', title: { fr: 'Détendeur pas-à-pas EXV', ar: 'التمدّد الإلكتروني EXV', en: 'Electronic EXV valve' }, detail: { fr: 'Ajuste en temps réel le débit de R32 (0–500 pas) afin de maintenir une surchauffe optimale.', ar: 'يضبط تدفق غاز R32 بدقّة لحظية عبر 0–500 خطوة.', en: 'Continuously meters R32 flow (0–500 steps) to hold optimal superheat.' }, spec: '12 V · 0–500 pas' },
    ],
    safety: {
      fr: 'Sécurité atelier : les condensateurs DC restent chargés à ~370 V après coupure. Toute intervention sur le circuit R32 exige du matériel frigoriste certifié.',
      ar: 'السلامة: تبقى المكثّفات مشحونة بـ ~370 V، وأعمال غاز R32 تتطلّب أدوات تبريد معتمدة.',
      en: 'Bench safety: DC link holds ~370 V after power-off. R32 refrigerant handling requires certified recovery gear.',
    },
  },
  'welding-inverter': {
    summary: {
      fr: 'Le poste de soudure Inverter redresse le 230 V~ en bus continu 325 V, le découpe à ~40 kHz via des IGBT pour réduire drastiquement la taille du transformateur, puis redresse le fort courant d’arc (20–160 A).',
      ar: 'يقوم جهاز اللحام إنفرتر بتقويم 230 V~ إلى 325 V DC، ثم تقطيعه بتردد ~40 kHz عبر IGBT لتصغير حجم المحوّل وتقويم تيار القوس العالي (20–160 A).',
      en: 'An Inverter welder rectifies 230 V~ to a 325 V DC bus, chops it at ~40 kHz with IGBTs to shrink the transformer, then rectifies high arc current (20–160 A).',
    },
    steps: [
      { num: '01', title: { fr: 'Soft-start & bus 325 V DC', ar: 'بدء ناعم وناقل 325 V', en: 'Soft-start & 325 V bus' }, detail: { fr: 'Une thermistance NTC limite l’appel de courant à l’allumage puis un relais la court-circuite dès que les gros condensateurs atteignent 325 V DC.', ar: 'تحدّ مقاومة NTC من تيار البدء ثم يغلقها المرحّل فور شحن المكثّفات إلى 325 V.', en: 'An NTC thermistor limits inrush until a bypass relay latches once bulk caps reach 325 V DC.' }, spec: '230 V~ → 325 V DC' },
      { num: '02', title: { fr: 'Découpage IGBT 40 kHz', ar: 'تقطيع IGBT بتردد 40 kHz', en: '40 kHz IGBT chopping' }, detail: { fr: 'Le contrôleur PWM pilote 4 IGBT TO-247 en pont. Leur rapport cyclique détermine la puissance transférée au transformateur.', ar: 'يقود متحكّم PWM أربعة ترانزستورات IGBT لتحديد الطاقة المنقولة للمحوّل.', en: 'A PWM controller drives 4 TO-247 IGBTs; duty cycle directly sets arc energy.' }, spec: 'f = 40 kHz · Duty 5–48%' },
      { num: '03', title: { fr: 'Transformateur HF & diodes', ar: 'محوّل فيرايت ودايودات سريعة', en: 'HF transformer & diodes' }, detail: { fr: 'Le transformateur ferrite abaisse la tension à ~65 V à vide. Des diodes rapides haute intensité et une self de lissage fournissent un courant continu stable.', ar: 'يخفض المحوّل الجهد إلى ~65 V ثم تقوّم الدايودات السريعة والملف تياراً مستمراً مستقراً.', en: 'Ferrite transformer steps down to ~65 V OCV; fast recovery diodes and choke smooth DC arc current.' }, spec: 'OCV 65 V · I_max 160 A' },
      { num: '04', title: { fr: 'Shunt PID & Anti-Stick', ar: 'شانت القياس وحماية الالتصاق', en: 'PID shunt & Anti-Stick' }, detail: { fr: 'Le shunt de sortie renvoie l’image du courant réel vers la carte PWM. Si l’électrode colle (< 10 V), le courant chute pour éviter de rougir la baguette.', ar: 'يراقب الشانت التيار الفعلي، وعند التصاق السلك ينخفض التيار فوراً لحمايته.', en: 'Output shunt closes the current loop. If voltage drops < 10 V (stick), current cuts back safely.' }, spec: 'V_arc ≈ 20 + 0,04·I' },
    ],
    safety: {
      fr: 'Sécurité atelier : déchargez toujours les condensateurs 325 V avant test diode IGBT. En soudure, portez masque auto-obscurcissant, gants cuir et respectez le facteur de marche.',
      ar: 'السلامة: فرّغ مكثّفات 325 V قبل فحص ترانزستورات IGBT، واستخدم قناعاً وقفازات عازلة أثناء اللحام.',
      en: 'Bench safety: discharge 325 V bulk caps before probing IGBTs. When welding, wear auto-darkening shield, leather gloves, and honor duty cycle.',
    },
  },
  'pc-ups': {
    summary: {
      fr: 'L’onduleur Line-Interactive protège le PC en permanence : il corrige les baisses et hausses de tension secteur via son transformateur AVR, et bascule en ~4 ms sur sa batterie 12 V lors d’une coupure.',
      ar: 'يحمي جهاز UPS الحاسوب باستمرار: يعدّل هبوط وارتفاع الجهد عبر محوّل AVR، ويحوّل خلال ~4 ms إلى بطارية 12 V عند انقطاع الكهرباء.',
      en: 'A Line-Interactive UPS keeps a PC safe by regulating mains dips/surges through its AVR transformer and switching to 12 V battery backup in ~4 ms.',
    },
    steps: [
      { num: '01', title: { fr: 'Filtrage EMI & varistance MOV', ar: 'تصفية EMI وحماية MOV', en: 'EMI filter & MOV clamp' }, detail: { fr: 'L’entrée IEC traverse un disjoncteur, un filtre anti-parasites et une varistance MOV qui absorbe les pics de tension ou foudre.', ar: 'يمرّ مدخل الكهرباء عبر قاطع ومرشّح تشويش وفاريستور MOV لامتصاص الارتفاعات المفاجئة.', en: 'IEC mains pass a breaker, EMI filter, and MOV surge suppressor against spikes.' }, spec: '275 V · 320 J' },
      { num: '02', title: { fr: 'Régulation AVR Boost / Trim', ar: 'تنظيم الجهد AVR رفع/خفض', en: 'AVR Boost / Trim taps' }, detail: { fr: 'Deux relais commutent les prises du transformateur EI pour relever une sous-tension (< 205 V) ou abaisser une surtension (> 248 V) sans user la batterie.', ar: 'تبدّل المرحّلات أطراف المحوّل لرفع الجهد المنخفض أو خفض المرتفع دون استهلاك البطارية.', en: 'Relays switch EI transformer taps to boost sags (< 205 V) or trim swells (> 248 V) off-battery.' }, spec: '185–265 V → 230 V ±8%' },
      { num: '03', title: { fr: 'Chargeur CC/CV 12 V AGM', ar: 'شاحن بطارية 12 V AGM', en: '12 V AGM CC/CV charger' }, detail: { fr: 'En présence secteur, l’étage chargeur maintient la batterie plomb 9 Ah à 13,8 V (float) avec limitation de courant.', ar: 'عند وجود الكهرباء يحافظ الشاحن على بطارية 9 Ah عند جهد 13.8 V عائم.', en: 'On mains power, the charger floats the 9 Ah SLA battery cleanly at 13.8 V.' }, spec: '13,8 V float · 1,2 A' },
      { num: '04', title: { fr: 'Onduleur Push-Pull & transfert', ar: 'عاكس MOSFET وتحويل 4 ms', en: 'Push-Pull & 4 ms transfer' }, detail: { fr: 'Dès la coupure secteur, le relais bascule en 4 ms tandis que les MOSFET découpent le 12 V vers le transformateur élévateur pour sortir 230 V~ pseudo-sinus.', ar: 'عند الانقطاع يحوّل المرحّل خلال 4 ms وتولّد MOSFET تيار 230 V~ عبر المحوّل الرافع.', en: 'On outage, the relay transfers in 4 ms while MOSFETs invert 12 V through the transformer to 230 V~.' }, spec: 't_sw ≤ 4–8 ms · 50 Hz' },
    ],
    safety: {
      fr: 'Sécurité atelier : attention au courant de court-circuit élevé d’une batterie 12 V (fusible DC 40 A) et à la présence de 230 V~ sur la sortie même prise secteur débranchée !',
      ar: 'السلامة: احذر من تيار القصر العالي لبطارية 12 V (منصهر 40 A) ومن وجود 230 V~ بالخارج حتى عند فصل القابس!',
      en: 'Bench safety: watch high 12 V short-circuit current (40 A DC fuse) and lethal 230 V~ present at outlets even while unplugged!',
    },
  },
  'induction-cooktop': {
    summary: {
      fr: 'La plaque à induction chauffe directement le fond ferromagnétique de la casserole par courants de Foucault, grâce à un champ magnétique alternant à ~25 kHz produit par un IGBT et un condensateur de résonance MKP.',
      ar: 'يسخّن الموقد الحثّي قاع الإناء مباشرة بتيارات إيدي عبر مجال مغناطيسي بتردد ~25 kHz يولّده ترانزستور IGBT ومكثّف رنين MKP.',
      en: 'An induction cooktop heats the steel pan directly via eddy currents from a ~25 kHz magnetic field driven by an IGBT and MKP resonant capacitor.',
    },
    steps: [
      { num: '01', title: { fr: 'Redressement & filtre LC', ar: 'التقويم ومرشّح LC', en: 'Rectifier & LC filter' }, detail: { fr: 'Le pont redresseur (25 A) transforme 230 V~ en bus continu pulsé ~310 V filtré par une self et un condensateur MKP 5 µF.', ar: 'يحوّل الجسر 230 V~ إلى جهد مستمر ~310 V ينعّمه ملف ومكثّف فيلم.', en: '25 A bridge rectifies 230 V~ to a ~310 V bus filtered by choke and MKP film cap.' }, spec: '230 V~ → 310 V DC' },
      { num: '02', title: { fr: 'Détection de casserole', ar: 'كشف وجود الإناء', en: 'Pan presence detect' }, detail: { fr: 'Le MCU envoie une brève impulsion sur la bobine : si un récipient acier/fonte est posé, l’oscillation s’amortit rapidement.', ar: 'يرسل المعالج نبضة اختبار: إذا وُضع إناء حديدي يتخمّد الرنين فوراً.', en: 'MCU pulses the coil: a ferromagnetic pan damps the ring-down rapidly.' }, spec: 'Q < seuil → OK' },
      { num: '03', title: { fr: 'Résonance quasi-résonante 25 kHz', ar: 'رنين 25 kHz عبر IGBT', en: '25 kHz quasi-resonant IGBT' }, detail: { fr: 'L’IGBT commute à 20–35 kHz au zéro de tension (ZVS) pour réduire les pertes et chauffer efficacement jusqu’à 2100 W.', ar: 'يقطّع IGBT عند الصفر لتقليل الفقد وتسخين الإناء حتى 2100 W.', en: 'IGBT switches at 20–35 kHz ZVS to minimize loss up to 2100 W.' }, spec: '20–35 kHz · 2100 W' },
      { num: '04', title: { fr: 'Thermistance vitre & ventilateur', ar: 'حسّاس الزجاج والمروحة', en: 'Glass NTC & cooling fan' }, detail: { fr: 'La sonde NTC centrale coupe la puissance si la casserole brûle à sec, pendant que la turbine refroidit le radiateur IGBT.', ar: 'يفصل حسّاس NTC القدرة عند جفاف الإناء بينما تبرّد المروحة المبدّد.', en: 'Center NTC prevents dry-boil overheating while the fan cools the IGBT sink.' }, spec: 'NTC ≤ 240 °C' },
    ],
    safety: {
      fr: 'Sécurité atelier : les condensateurs MKP gardent une haute tension après coupure. Remplacez toujours le pont redresseur et le driver si l’IGBT est en court-circuit.',
      ar: 'السلامة: تبقى المكثّفات مشحونة بجهد عالٍ بعد الفصل. افحص الجسر ودارة القيادة عند تلف IGBT.',
      en: 'Bench safety: MKP bus caps hold HV after unplugging. Always inspect bridge rectifier and gate driver after an IGBT short.',
    },
  },
  'liion-bms': {
    summary: {
      fr: 'Le système associe un chargeur régulé CC/CV (16,8 V max, entrée J_IN/BR1) et un superviseur U1 (BMS4S) qui lit chaque cellule 18650 (B1–B4), commande l’équilibrage RB1/RB2 (47 Ω) et pilote les MOSFET Q1 (CHG) et Q2 (DSG).',
      ar: 'يجمع النظام بين شاحن CC/CV (J_IN/BR1، حد 16.8 V) وشريحة U1 (BMS4S) التي تقرأ كل خلية 18650 (B1–B4)، وتفعّل الموازنة RB1/RB2 (47 Ω)، وتقود الترانزستورين Q1 (CHG) وQ2 (DSG).',
      en: 'Combines a CC/CV charger (J_IN/BR1, 16.8 V max) with a U1 (BMS4S) controller that monitors every 18650 cell (B1–B4), switches RB1/RB2 (47 Ω) bleed resistors, and drives Q1 (CHG) and Q2 (DSG).',
    },
    steps: [
      { num: '01', title: { fr: 'Phase courant constant (CC)', ar: 'طور التيار الثابت (CC)', en: 'Constant current (CC)' }, detail: { fr: 'Sous 16,4 V, le chargeur injecte un courant limité (ex. 2–4 A) via BR1 et SH1 afin de recharger rapidement sans échauffer les cellules.', ar: 'تحت 16.4 V يضخّ الشاحن تياراً ثابتاً محدوداً عبر BR1 وSH1 لشحن آمن وسريع.', en: 'Below 16.4 V the charger feeds fixed current via BR1 and SH1 for fast, safe charging.' }, spec: 'CC · 2–5 A' },
      { num: '02', title: { fr: 'Phase tension constante (CV)', ar: 'طور الجهد الثابت (CV)', en: 'Constant voltage (CV)' }, detail: { fr: 'À 16,80 V (4 × 4,20 V), la tension est maintenue exacte pendant que le courant diminue progressivement jusqu’à la fin de charge.', ar: 'عند 16.80 V يُثبَّت الجهد بينما يتناقص التيار تدريجياً حتى الامتلاء.', en: 'At 16.80 V (4 × 4.20 V), voltage holds steady as current tapers off.' }, spec: 'CV · 16,80 V' },
      { num: '03', title: { fr: 'Équilibrage passif (U1 · RB1/RB2)', ar: 'موازنة الخلايا السلبية (U1 · RB1/RB2)', en: 'Passive cell balancing (U1 · RB1/RB2)' }, detail: { fr: 'Dès qu’une cellule dépasse 4,18 V avant les autres, U1 active les résistances CMS RB1/RB2 (47 Ω) pour dissiper l’excédent.', ar: 'عندما تتجاوز خلية 4.18 V تفعّل U1 مقاومتَي RB1/RB2 (47 Ω) لتفريغ الفائض ومساواة الخلايا.', en: 'Cells reaching > 4.18 V cause U1 to switch SMD bleed resistors RB1/RB2 (47 Ω) to equalize.' }, spec: 'ΔV < 20 mV' },
      { num: '04', title: { fr: 'Coupure MOSFET dos-à-dos (U1 → Q1/Q2)', ar: 'حماية MOSFET ثنائية الاتجاه (U1 → Q1/Q2)', en: 'Back-to-back MOSFET cutoff (U1 → Q1/Q2)' }, detail: { fr: 'U1 commande séparément Q1 (CHG) et Q2 (DSG) à drain commun pour couper instantanément sur surtension (>4,25 V), décharge profonde (<2,75 V) ou court-circuit sur SH1.', ar: 'تقود U1 الترانزستورين Q1 (CHG) وQ2 (DSG) بشكل مستقل للفصل الفوري عند زيادة الشحن أو التفريغ أو القصر على SH1.', en: 'U1 independently drives common-drain Q1 (CHG) and Q2 (DSG) to trip on OVP (>4.25 V), UVP (<2.75 V), or SH1 short.' }, spec: 'OVP 4,25 / UVP 2,75 V' },
    ],
    safety: {
      fr: 'Sécurité atelier : ne court-circuitez jamais une cellule Li-Ion (risque d’emballement thermique). Vérifiez l’ordre des fils d’équilibrage (B−, B1, B2, B3, B+) avant de brancher le connecteur B_TAP vers U1.',
      ar: 'السلامة: لا تُحدِث قصراً أبداً على خلية ليثيوم، وتأكّد من ترتيب أسلاك الموازنة قبل توصيل B_TAP بشريحة U1.',
      en: 'Bench safety: never short a Li-Ion cell (thermal runaway hazard). Verify balance lead order (B− to B+) before plugging B_TAP into U1.',
    },
  },
  'gas-boiler': {
    summary: {
      fr: 'La chaudière murale à gaz applique une séquence de sécurité stricte avant d’ouvrir le gaz : purge des fumées, contrôle d’air, étincelle d’allumage, puis surveillance continue de la flamme par courant d’ionisation.',
      ar: 'يتّبع المرجل الجداري تسلسل أمان صارماً قبل فتح الغاز: طرد الدخان، تأكيد تدفق الهواء، شرارة الإشعال، ومراقبة اللهب باستمرار بتيار التأيّن.',
      en: 'A gas combi boiler follows a strict safety sequence before opening gas: flue purge, air-flow check, ignition spark, and continuous flame ionization sensing.',
    },
    steps: [
      { num: '01', title: { fr: 'Extraction & pressostat d’air', ar: 'سحب الدخان وحسّاس الهواء', en: 'Flue purge & air switch' }, detail: { fr: 'La turbine d’extraction démarre d’abord pour évacuer tout gaz résiduel ; le pressostat vérifie la dépression avant d’autoriser la suite.', ar: 'تعمل المروحة أولاً لطرد أي غاز متبقٍ ويؤكّد الحسّاس سلامة التهوية.', en: 'Extractor fan purges the chamber first; air switch confirms safe draft.' }, spec: 'Pré-purge 3–5 s' },
      { num: '02', title: { fr: 'Allumage HT & vanne gaz', ar: 'الإشعال وفتح صمّام الغاز', en: 'HV spark & gas valve' }, detail: { fr: 'La carte alimente l’électrode céramique haute tension et ouvre simultanément la vanne gaz proportionnelle modulante.', ar: 'يولّد القطب شرارة الإشعال بالتزامن مع فتح صمّام الغاز التدريجي.', en: 'High-voltage igniter sparks as the proportional gas valve opens.' }, spec: '24 kW modulable' },
      { num: '03', title: { fr: 'Sécurité flamme par ionisation', ar: 'حماية اللهب بتيار التأيّن', en: 'Ionization flame safety' }, detail: { fr: 'La flamme redresse un minuscule courant (µA) capté par la sonde. Si la flamme disparaît, la vanne gaz se referme en < 1 seconde.', ar: 'يقيس القطب تياراً دقيقاً (µA) يمرّ عبر اللهب؛ عند انطفائه يُغلق الغاز فوراً.', en: 'Flame rectifies a µA signal onto the rod. Loss of flame shuts gas in < 1 s.' }, spec: 'I_ion = 2–15 µA' },
      { num: '04', title: { fr: 'Échangeur & circulateur', ar: 'المبادل ومضخّة التدوير', en: 'Heat exchanger & pump' }, detail: { fr: 'La chaleur passe dans le serpentin inox puis la pompe fait circuler l’eau chaude vers les radiateurs ou l’eau sanitaire.', ar: 'تنتقل الحرارة للمبادل وتدفع المضخّة الماء الساخن للتدفئة والاستحمام.', en: 'Stainless coil transfers heat while the pump circulates hot water.' }, spec: 'CTN 35–80 °C' },
    ],
    safety: {
      fr: 'Sécurité atelier : les interventions sur le circuit gaz doivent être effectuées par un technicien habilité. Hors tension, vérifiez la continuité du limiteur de surchauffe (Klixon) et le câble de masse ionisation.',
      ar: 'السلامة: أعمال الغاز تتطلّب فنياً مختصاً. تأكّد من سلامة قاطع السخونة وتأريض قطب التأيّن.',
      en: 'Bench safety: gas circuit work requires a licensed technician. Unpowered, check overheat limit switch and ionization earth bonding.',
    },
  },
};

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
