import { BiText, ChapterDef } from '../types';

export type SmpsRoleId =
  | 'ntc'
  | 'x2'
  | 'bleeder'
  | 'bulk'
  | 'gate'
  | 'pulldown'
  | 'shunt'
  | 'snubber_rcd'
  | 'snubber_sec'
  | 'low_esr'
  | 'vcc_decouple'
  | 'feedback'
  | 'mov'
  | 'emi_y'
  | 'startup';

export type SmpsRoleCategory = 'input' | 'switch' | 'snubber' | 'regulation';

export interface SmpsRoleSliderDef {
  id: 'a' | 'b';
  label: BiText;
  unit: string;
  min: number;
  max: number;
  step: number;
  defaultVal: number;
}

export interface SmpsRoleDef {
  id: SmpsRoleId;
  num: number;
  ref: string;
  category: SmpsRoleCategory;
  side: 'primary' | 'isolation' | 'secondary';
  title: BiText;
  typicalValue: string;
  packageInfo: BiText;
  shortRole: BiText;
  liveExplanation: BiText;
  imageCorrectionNote?: BiText;
  testTip: BiText;
  classicSymptom: BiText;
  safetyTip: BiText;
  faultLabel: BiText;
  faultEffect: BiText;
  formula: string;
  sliderA: SmpsRoleSliderDef;
  sliderB: SmpsRoleSliderDef;
  hotspot: { x: number; y: number; w: number; h: number };
}

export type SmpsTopologyId = 'buck' | 'boost' | 'buck-boost' | 'flyback' | 'forward' | 'half-bridge' | 'pfc';

export interface SmpsTopologyDef {
  id: SmpsTopologyId;
  title: BiText;
  subtitle: BiText;
  isolated: boolean;
  formula: string;
  formulaNote: BiText;
  tonSummary: BiText;
  toffSummary: BiText;
  realApps: BiText;
  mosfetShortEffect: BiText;
  diodeShortEffect: BiText;
  firstCheck: BiText;
  defaults: {
    vin: number;
    duty: number;
    iout: number;
    turnsRatio: number;
    inductanceUh: number;
    freqKhz: number;
  };
  vinRange: [number, number];
}

export interface SmpsFaultGuideItem {
  id: string;
  symptom: BiText;
  severity: 'danger' | 'warn' | 'info';
  probableParts: string[];
  checks: BiText[];
  benchTip: BiText;
}

export interface SmpsCompareRow {
  ref: string;
  name: BiText;
  kind: 'R' | 'C' | 'NTC' | 'RCD' | 'IC' | 'MOV' | 'EMI';
  typicalRange: string;
  powerOrVoltage: string;
  packageStyle: BiText;
  side: 'primary' | 'secondary' | 'isolation';
  inCircuitTest: BiText;
  commonTrap: BiText;
}

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

export const SMPS_CATEGORY_LABELS: Record<SmpsRoleCategory, BiText> = {
  input: bi('Entrée & Protection', 'الدخل والحماية', 'Input & Protection'),
  switch: bi('Commutation & MOSFET', 'التبديل والـ MOSFET', 'Switching & MOSFET'),
  snubber: bi('Snubbers & Filtrage', 'الخمّد والترشيح', 'Snubbers & Filtering'),
  regulation: bi('Régulation & Feedback', 'التنظيم والتغذية العكسية', 'Regulation & Feedback'),
};

export const SMPS_ROLES: SmpsRoleDef[] = [
  {
    id: 'ntc',
    num: 1,
    ref: 'RT1',
    category: 'input',
    side: 'primary',
    title: bi('Thermistance NTC d’appel', 'مقاومة حرارية NTC للاندفاع', 'Inrush NTC Thermistor'),
    typicalValue: '5 Ω – 10 Ω / 3 A',
    packageInfo: bi('Disque noir Ø10–15 mm (type SCK/MF72)', 'قرص أسود Ø10–15 ملم (SCK/MF72)', 'Black disc Ø10–15 mm (SCK/MF72)'),
    shortRole: bi(
      'Limite le courant d’appel à la mise sous tension pendant la charge du gros condensateur 400 V.',
      'تحدّ من تيار الاندفاع لحظة التشغيل أثناء شحن المكثف الرئيسي 400 فولت.',
      'Limits the inrush surge current at power-on while the 400 V bulk capacitor charges.'
    ),
    liveExplanation: bi(
      'À froid sa résistance est élevée (ex. 5 Ω) et freine le pic de charge. Dès qu’elle chauffe en quelques secondes, elle chute (~0,3 Ω) pour limiter les pertes.',
      'تكون مقاومتها مرتفعة باردةً (مثلاً 5 Ω) فتكبح ذروة الشحن. وبعد ثوانٍ تسخن فتنخفض (~0.3 Ω) لتقليل الضياعات.',
      'Cold resistance is high (e.g. 5 Ω) to tame the surge. Within seconds self-heating drops it (~0.3 Ω) to minimize continuous losses.'
    ),
    testTip: bi(
      'Hors tension : ~5–10 Ω à température ambiante (25 °C). Si « OL » → fissurée/coupée (souvent suite à un MOSFET en court-circuit).',
      'دون تغذية: ~5–10 Ω عند 25°م. إذا ظهرت «OL» فهي مكسورة/مقطوعة (غالباً بعد قِصر MOSFET).',
      'Power off: ~5–10 Ω at 25 °C. Reads OL if cracked/open (often after a shorted MOSFET).'
    ),
    classicSymptom: bi(
      '0 V sur le condensateur bulk 325 V malgré un fusible intact (ou NTC fendue/noircie).',
      '0 فولت على المكثف الرئيسي 325 فولت رغم سلامة الفيوز (أو NTC مشقوقة/مسوّدة).',
      '0 V across the 325 V bulk cap even with a good fuse (or cracked/burnt NTC).'
    ),
    safetyTip: bi(
      'Ne jamais la court-circuiter pour un test final : le pont de diodes risque d’exploser à la mise sous tension.',
      'لا تقم بقصرها أبداً بشكل دائم: قد يتلف جسر الدايودات عند لحظة التشغيل.',
      'Never permanently bypass it: the bridge rectifier can fail on power-on surge.'
    ),
    faultLabel: bi('NTC court-circuitée / absente', 'NTC مقصورة / مفقودة', 'NTC shorted / bypassed'),
    faultEffect: bi(
      'Le pic d’appel monte à > 60 A : contrainte extrême sur le fusible et le pont redresseur.',
      'يقفز تيار الاندفاع فوق 60 أمبير: إجهاد شديد على الفيوز وجسر التقويم.',
      'Inrush spike exceeds 60 A, severely stressing the fuse and bridge rectifier.'
    ),
    formula: 'I_peak = V_pk / (R_NTC + ESR_bulk)',
    sliderA: {
      id: 'a',
      label: bi('Résistance NTC à froid', 'مقاومة NTC باردة', 'Cold NTC resistance'),
      unit: 'Ω',
      min: 1,
      max: 20,
      step: 0.5,
      defaultVal: 5,
    },
    sliderB: {
      id: 'b',
      label: bi('Température NTC (auto-échauff.)', 'حرارة NTC (تسخين ذاتي)', 'NTC temp (self-heat)'),
      unit: '°C',
      min: 25,
      max: 110,
      step: 5,
      defaultVal: 25,
    },
    hotspot: { x: 42, y: 158, w: 62, h: 66 },
  },
  {
    id: 'x2',
    num: 2,
    ref: 'CX1',
    category: 'input',
    side: 'primary',
    title: bi('Condensateur X2 anti-parasite (EMI)', 'مكثف X2 لمنع التشويش (EMI)', 'X2 EMI Safety Capacitor'),
    typicalValue: '0,1 µF – 0,47 µF / 275 VAC',
    packageInfo: bi('Boîtier rectangulaire jaune/gris « X2 » entre Phase et Neutre', 'علبة مستطيلة صفراء/رمادية «X2» بين الطور والمحايد', 'Yellow/grey box rated X2 across Line and Neutral'),
    shortRole: bi(
      'Court-circuite les parasites HF générés par le découpage pour qu’ils ne repartent pas sur le secteur 230 V.',
      'يصرّف تشويش التردد العالي الناتج عن التبديل لمنعه من الرجوع إلى شبكة 230 فولت.',
      'Shunts high-frequency switching noise so it cannot leak back onto the 230 V AC mains.'
    ),
    liveExplanation: bi(
      'À 50 Hz son impédance est énorme (~6,8 kΩ pour 0,47 µF) : il ne laisse presque rien passer. À 100 kHz elle s’effondre (~3,4 Ω) et absorbe les bruits EMI.',
      'عند 50 هرتز ممانعته عالية جداً (~6.8 kΩ)، بينما عند 100 كيلوهرتز تنهار (~3.4 Ω) فيمتص التشويش.',
      'At 50 Hz reactance is huge (~6.8 kΩ), blocking mains current. At 100 kHz it drops to ~3.4 Ω, absorbing switching noise.'
    ),
    imageCorrectionNote: bi(
      'Placé en parallèle côté secteur AC (avant ou juste après le fusible), jamais en série sur la masse continue.',
      'يوضع بالتوازي جهة التيار المتردد AC (قبل أو بعد الفيوز مباشرة) وليس على التوالي مع الأرضي المستمر.',
      'Placed across AC mains (before or just after the fuse), never in series on the DC rail.'
    ),
    testTip: bi(
      'Décharger d’abord ! Au capacimètre : valeur proche de l’étiquette (0,47 µF ±10 %). S’il descend sous 0,25 µF (vieillissement auto-cicatrisant), remplacer.',
      'فرّغه أولاً! بجهاز السعة: قيمة قريبة من المكتوب (0.47 µF ±10%). إذا هبطت كثيراً يُستبدل.',
      'Discharge first! Capacitance meter should read within ±10% of label; replace if degraded.'
    ),
    classicSymptom: bi(
      'Bruit sur radio/TV, disjonction si CX1 est en court-circuit, ou fusible sauté immédiatement.',
      'تشويش على الراديو/التلفاز، أو فصل القاطع/الفيوز فوراً عند قِصر CX1.',
      'RF interference on mains, or blown fuse / tripped breaker if CX1 fails short.'
    ),
    safetyTip: bi(
      'Toujours remplacer par un vrai condensateur classe X2 (275/310 VAC auto-cicatrisant), jamais un film ordinaire.',
      'استبدله دائماً بفئة X2 المعتمدة (275/310 VAC)، وليس بمكثف فيلم عادي.',
      'Always replace with a certified X2 safety capacitor (275/310 VAC), never a standard film cap.'
    ),
    faultLabel: bi('X2 sec / déconnecté', 'مكثف X2 جاف / مفصول', 'X2 degraded / open'),
    faultEffect: bi(
      'Les parasites HF (100 kHz) envahissent la ligne secteur 230 V.',
      'يتسرب تشويش التردد العالي مباشرة إلى خط الشبكة 230 فولت.',
      'High-frequency switching noise leaks directly back onto the AC mains.'
    ),
    formula: 'X_C = 1 / (2π · f · C)',
    sliderA: {
      id: 'a',
      label: bi('Capacité X2', 'سعة X2', 'X2 capacitance'),
      unit: 'µF',
      min: 0.1,
      max: 1.0,
      step: 0.05,
      defaultVal: 0.47,
    },
    sliderB: {
      id: 'b',
      label: bi('Fréquence parasite', 'تردد التشويش', 'Noise frequency'),
      unit: 'kHz',
      min: 10,
      max: 250,
      step: 10,
      defaultVal: 100,
    },
    hotspot: { x: 118, y: 66, w: 60, h: 48 },
  },
  {
    id: 'bleeder',
    num: 3,
    ref: 'R1 / R_BLEED',
    category: 'input',
    side: 'primary',
    title: bi('Résistance de décharge (Bleeder)', 'مقاومة التفريغ (Bleeder)', 'Bleeder / Discharge Resistor'),
    typicalValue: '330 kΩ – 1 MΩ, ½ W (ou 2 × 470 kΩ)',
    packageInfo: bi('Résistance carbone/métal haute tension (ou 2 CMS en série)', 'مقاومة جهد عالٍ ½ واط (أو اثنتان على التوالي)', 'HV through-hole ½ W resistor (or two SMD in series)'),
    shortRole: bi(
      'Vide lentement le condensateur 325 V (et/ou X2) après coupure secteur pour éviter une décharge électrique mortelle.',
      'تفرّغ المكثف الرئيسي 325 فولت (أو X2) ببطء بعد فصل الكهرباء لتفادي الصدمة القاتلة.',
      'Safely bleeds down the 325 V bulk (and/or X2) capacitor after unplugging to prevent shock.'
    ),
    liveExplanation: bi(
      'Branchée en parallèle du bulk 325 V : en fonctionnement elle ne dissipe que ~0,2–0,3 W. Dès qu’on débranche, U(t) = 325·e^(−t/RC) décroît vers 0 V.',
      'موصولة بالتوازي مع المكثف الرئيسي: ضياعها أثناء العمل ~0.2–0.3 واط فقط. وعند الفصل ينخفض الجهد أُسّياً نحو 0 فولت.',
      'Wired across the bulk cap: burns only ~0.2–0.3 W when on. Once unplugged, V(t) = 325·e^(−t/RC) decays safely.'
    ),
    imageCorrectionNote: bi(
      'Correction vs image : il s’agit bien d’une RÉSISTANCE (330 kΩ, ½ W), et non d’un « Bleeder / Capacitor ».',
      'تصحيح للصورة: هي مقاومة حقيقية (330 kΩ، ½ واط) وليست مكثفاً.',
      'Correction vs diagram: this is strictly a RESISTOR (330 kΩ, ½ W), not a capacitor.'
    ),
    testTip: bi(
      'Hors tension après décharge : mesurer entre ses bornes. Attention, en circuit la valeur lue peut baisser légèrement lors de la charge du bulk par l’ohmmètre.',
      'بعد الفصل والتفريغ: قِس مقاومتها. قد تتأثر القراءة قليلاً في البداية بسبب شحن المكثف من جهاز القياس.',
      'Unpowered & discharged: read resistance. Initial reading may drift slightly as the meter charges the cap.'
    ),
    classicSymptom: bi(
      'Si coupée : l’alimentation fonctionne encore, mais la prise ou le bulk restent chargés à 325 V très longtemps (danger choc !).',
      'إذا انقطعت: تعمل الوحدة عادةً، لكن يبقى المكثف مشحوناً بـ 325 فولت لفترة طويلة (خطر صعق!).',
      'If open: the supply still runs, yet the plug/bulk cap stays dangerously charged at 325 V.'
    ),
    safetyTip: bi(
      'Ne JAMAIS supposer qu’une bleeder est bonne : toujours mesurer au voltmètre DC sur le gros condo avant d’y toucher !',
      'لا تفترض أبداً أن مقاومة التفريغ سليمة: قِس جهد المكثف بالفولتميتر المستمر قبل لمسه دائماً!',
      'Never trust a bleeder blindly — always verify bulk cap voltage with a DC voltmeter before touching.'
    ),
    faultLabel: bi('Bleeder coupée (open)', 'مقاومة التفريغ مقطوعة', 'Bleeder resistor open'),
    faultEffect: bi(
      'La tension reste piégée à > 300 V pendant des minutes : risque majeur d’électrocution.',
      'يبقى الجهد محبوساً فوق 300 فولت لدقائق طويلة: خطر صعق كهربائي كبير.',
      'Lethal > 300 V remains trapped for minutes after unplugging.'
    ),
    formula: 'τ = R · C   ·   t_safe ≈ 5 · τ',
    sliderA: {
      id: 'a',
      label: bi('Résistance bleeder', 'مقاومة التفريغ', 'Bleeder resistance'),
      unit: 'kΩ',
      min: 100,
      max: 1500,
      step: 50,
      defaultVal: 330,
    },
    sliderB: {
      id: 'b',
      label: bi('Capacité bulk HT', 'سعة المكثف الرئيسي', 'Bulk capacitance'),
      unit: 'µF',
      min: 22,
      max: 220,
      step: 10,
      defaultVal: 100,
    },
    hotspot: { x: 184, y: 204, w: 30, h: 66 },
  },
  {
    id: 'bulk',
    num: 4,
    ref: 'C1 / BULK',
    category: 'input',
    side: 'primary',
    title: bi('Condensateur Bulk HT 400 V', 'المكثف الرئيسي عالي الجهد 400V', 'Primary Bulk Reservoir Cap'),
    typicalValue: '47 µF – 150 µF / 400 V – 450 V',
    packageInfo: bi('Gros électrolytique cylindrique 105 °C (attention polarité +/−)', 'مكثف كيميائي كبير 105°م (انتبه للقطبية +/−)', 'Large 105 °C electrolytic can (watch +/− polarity)'),
    shortRole: bi(
      'Lisse le secteur 230 V redressé (~325 V DC) et fournit l’énergie continue entre deux crêtes 100 Hz.',
      'ينعّم جهد الشبكة المقوّم (~325 فولت مستمر) ويخزن الطاقة بين قمم 100 هرتز.',
      'Smooths rectified 230 V mains (~325 V DC) and supplies energy between 100 Hz peaks.'
    ),
    liveExplanation: bi(
      'Plus la capacité est grande, plus l’ondulation ΔV à 100 Hz est faible. S’il sèche, la tension s’écroule entre les crêtes et le PWM coupe ou redémarre (hiccup).',
      'كلما زادت السعة قلّ التموّج ΔV عند 100 هرتز. عند جفافه ينهار الجهد بين القمم فيدخل المتحكم في وضع التقطع.',
      'Larger capacitance keeps 100 Hz ripple ΔV low. When dry, voltage droops between peaks causing ripple/hiccup.'
    ),
    testTip: bi(
      'Décharger d’abord via résistance 1 kΩ–10 kΩ 5 W ! Vérifier au capacimètre + ESR-mètre (ESR typ. 0,5–2 Ω). Tension en marche : ~310–330 V DC (sans PFC) ou ~380–400 V (avec PFC).',
      'فرّغه بمقاومة 1–10 kΩ (5 واط)! قِس السعة والـ ESR. أثناء العمل: ~325 فولت (بدون PFC) أو ~390 فولت (مع PFC).',
      'Discharge via 1–10 kΩ 5 W resistor first! Check C and ESR. Running voltage: ~325 V DC (no PFC) or ~390 V (PFC).'
    ),
    classicSymptom: bi(
      'Bombé sur le dessus, ondulation audible/sifflement, chute de tension en charge ou démarrage impossible.',
      'انتفاخ علوي، صفير/أزيز مسموع، هبوط الجهد عند التحميل، أو فشل الإقلاع.',
      'Bulging top, audible hum/whine, voltage sag under load, or no startup.'
    ),
    safetyTip: bi(
      'POINT LE PLUS DANGEREUX de la carte : ~325 V DC stockés. Décharger lentement avec résistance ou ampoule, JAMAIS au tournevis.',
      'أخطر نقطة في اللوحة: تخزن ~325 فولت مستمر. فرّغها بمقاومة أو مصباح وليس بمفك أبداً.',
      'MOST DANGEROUS point on the board (~325 V DC). Discharge with resistor/bulb, NEVER a screwdriver.'
    ),
    faultLabel: bi('Bulk sec (capacité −70 %)', 'المكثف جاف (فقد 70% من السعة)', 'Dry bulk cap (−70% C)'),
    faultEffect: bi(
      'Forte ondulation 100 Hz : les creux tombent très bas et déstabilisent tout le secondaire.',
      'تموّج عنيف 100 هرتز: تنخفض القيعان بشدة فترتبك كل مخارج الثانوي.',
      'Severe 100 Hz ripple drops DC troughs dangerously low, destabilizing output.'
    ),
    formula: 'ΔV ≈ I_in / (100 · C)',
    sliderA: {
      id: 'a',
      label: bi('Capacité Bulk', 'السعة الرئيسية', 'Bulk capacitance'),
      unit: 'µF',
      min: 10,
      max: 220,
      step: 5,
      defaultVal: 100,
    },
    sliderB: {
      id: 'b',
      label: bi('Puissance tirée', 'القدرة المسحوبة', 'Output power'),
      unit: 'W',
      min: 10,
      max: 150,
      step: 5,
      defaultVal: 60,
    },
    hotspot: { x: 112, y: 150, w: 68, h: 120 },
  },
  {
    id: 'gate',
    num: 5,
    ref: 'RG',
    category: 'switch',
    side: 'primary',
    title: bi('Résistance de grille (Gate)', 'مقاومة البوابة (Gate)', 'MOSFET Gate Resistor'),
    typicalValue: '10 Ω – 47 Ω (¼ W – ½ W)',
    packageInfo: bi('Petite résistance CMS (100 / 220 / 470) ou carbone tout près de la broche G', 'مقاومة صغيرة CMS أو كربونية ملاصقة لطرف G', 'Small SMD (100/220/470) or axial right next to Gate pin'),
    shortRole: bi(
      'Amortit les oscillations parasites (ringing) de la grille et dose la vitesse de commutation du MOSFET.',
      'تخمد التذبذبات الطفيلية (ringing) وتضبط سرعة تبديل الـ MOSFET لتقليل التشويش.',
      'Damps parasitic gate ringing and controls MOSFET switching speed (EMI vs heat trade-off).'
    ),
    liveExplanation: bi(
      'Trop faible : commutation ultra-rapide mais gros rebond sur la grille (EMI et pics V_GS). Trop forte : front mou, le MOSFET chauffe fortement par pertes de commutation.',
      'صغيرة جداً: تبديل سريع لكن تذبذب وارتداد كبير. كبيرة جداً: جبهة بطيئة فيسخن الـ MOSFET بسبب ضياعات التبديل.',
      'Too low: fast edges with severe gate ringing/EMI. Too high: slow edges causing heavy MOSFET switching heat.'
    ),
    imageCorrectionNote: bi(
      'Correction majeure vs image : RG est une RÉSISTANCE en ohms (10 Ω–47 Ω), JAMAIS « 10nF, 25V » !',
      'تصحيح جوهري للصورة: مقاومة البوابة تقاس بالأوم (10 Ω–47 Ω) وليست أبداً «10nF, 25V»!',
      'Major correction vs diagram: Gate resistor is measured in ohms (10 Ω–47 Ω), NEVER "10nF, 25V"!'
    ),
    testTip: bi(
      'TOUJOURS la contrôler après un MOSFET brûlé ! Mesurer entre broche OUT du PWM et broche G du MOSFET (doit lire 10–47 Ω, pas « OL » ni kΩ).',
      'افحصها دائماً بعد احتراق MOSFET! قِس بين مخرج PWM وبوابة G (يجب أن تقرأ 10–47 Ω وليس OL).',
      'ALWAYS check after a blown MOSFET! Read between PWM OUT and MOSFET Gate (expect 10–47 Ω, not OL).'
    ),
    classicSymptom: bi(
      'Si coupée (brûlée par le court-circuit D→G) : on change le MOSFET, mais l’alim reste morte — ou le nouveau MOSFET grille aussitôt.',
      'إذا احترقت عند قِصر D→G: حتى بعد تغيير MOSFET لا تقلع الدارة أو يحترق الجديد فوراً.',
      'If burned open by a D→G short: replacing only the MOSFET leaves the PSU dead or blows it again.'
    ),
    safetyTip: bi(
      'Un court-circuit Drain-Gate envoie 325 V dans RG et le contrôleur PWM : vérifier RG + R_CS + IC PWM ensemble.',
      'قِصر D→G يرسل 325 فولت عبر RG إلى المتحكم: افحص RG و R_CS ومتحكم PWM معاً.',
      'A Drain-Gate short injects 325 V into RG and PWM IC: always inspect RG + R_CS + IC together.'
    ),
    faultLabel: bi('RG coupée / brûlée', 'مقاومة RG مقطوعة / محترقة', 'Gate resistor open'),
    faultEffect: bi(
      'Le signal PWM n’atteint plus la grille : la tension de commande reste à 0 V (ou flottante dangereusement).',
      'لا تصل نبضة PWM إلى البوابة: يبقى جهد البوابة 0 فولت أو عائماً بشكل خطير.',
      'PWM drive cannot reach the gate: MOSFET fails to switch (or floats dangerously).'
    ),
    formula: 'I_G(pk) = V_drv / R_G   ·   t_sw ∝ R_G · C_iss',
    sliderA: {
      id: 'a',
      label: bi('Valeur de RG', 'قيمة مقاومة RG', 'Gate resistor RG'),
      unit: 'Ω',
      min: 2,
      max: 100,
      step: 2,
      defaultVal: 22,
    },
    sliderB: {
      id: 'b',
      label: bi('Fréquence PWM', 'تردد PWM', 'Switching freq'),
      unit: 'kHz',
      min: 30,
      max: 150,
      step: 10,
      defaultVal: 65,
    },
    hotspot: { x: 250, y: 184, w: 46, h: 28 },
  },
  {
    id: 'pulldown',
    num: 6,
    ref: 'RGS',
    category: 'switch',
    side: 'primary',
    title: bi('Résistance Pull-Down grille', 'مقاومة سحب البوابة للأسفل', 'Gate-Source Pull-Down'),
    typicalValue: '10 kΩ – 47 kΩ',
    packageInfo: bi('Résistance CMS (103 / 473) reliée entre broche G et broche S du MOSFET', 'مقاومة CMS (103/473) بين G و S', 'SMD resistor (103/473) bridged between MOSFET G and S'),
    shortRole: bi(
      'Garantit que la grille reste strictement à 0 V quand le contrôleur PWM est éteint, en défaut ou déconnecté.',
      'تضمن بقاء البوابة عند 0 فولت تماماً عند إطفاء المتحكم أو انقطاع مساره.',
      'Guarantees Gate stays firmly at 0 V when the PWM driver is off, reset, or disconnected.'
    ),
    liveExplanation: bi(
      'La grille d’un MOSFET se comporte comme un petit condensateur isolé (C_iss). Sans R_GS, le moindre parasite électrostatique ou capacitif suffit à l’allumer par accident.',
      'تتصرف البوابة كمكثف معزول صغير. بدون R_GS يكفي أي تشويش سعوي لفتح الـ MOSFET بالخطأ.',
      'A MOSFET gate acts like a tiny insulated capacitor. Without R_GS, stray coupling charges it and latches the MOSFET ON.'
    ),
    testTip: bi(
      'Hors tension, entre G et S : doit lire ~10 kΩ (pas OL, pas 0 Ω). Si 0 Ω → MOSFET probablement en court-circuit G-S.',
      'دون تغذية بين G و S: يجب قراءة ~10 kΩ (وليس OL أو 0 Ω). إذا 0 Ω فالموسفت غالباً مقصور.',
      'Power off between G and S: expect ~10 kΩ (not OL, not 0 Ω). 0 Ω means likely shorted MOSFET.'
    ),
    classicSymptom: bi(
      'Si absente ou coupée : le MOSFET s’amorce spontanément au branchement (surtout si RG est coupée) et explose instantanément.',
      'إذا غابت أو انقطعت: ينقدح الـ MOSFET ذاتياً عند التوصيل (خصوصاً مع انقطاع RG) وينفجر فوراً.',
      'If missing/open: MOSFET can spuriously turn ON at plug-in (especially if RG fails) and blow instantly.'
    ),
    safetyTip: bi(
      'Jamais alimenter un MOSFET sans R_GS : même un test à vide peut laisser la grille chargée à 10 V.',
      'لا تشغّل MOSFET دون مقاومة R_GS أبداً لأن الشحنة الساكنة تبقي البوابة مفتوحة.',
      'Never power a MOSFET without R_GS: static charge can keep the gate latched on.'
    ),
    faultLabel: bi('RGS absente / coupée', 'مقاومة RGS مفقودة / مقطوعة', 'Pull-down RGS open'),
    faultEffect: bi(
      'La grille devient flottante, ramasse le bruit ambiant et débloque accidentellement le MOSFET.',
      'تصبح البوابة عائمة وتلتقط التشويش فتفتح الـ MOSFET بشكل غير متوقع.',
      'Gate floats, picks up noise, and falsely triggers the MOSFET on.'
    ),
    formula: 'V_GS(off) = 0 V   ·   τ_pd = R_GS · C_iss',
    sliderA: {
      id: 'a',
      label: bi('Résistance RGS', 'قيمة مقاومة RGS', 'Pull-down RGS'),
      unit: 'kΩ',
      min: 2,
      max: 100,
      step: 2,
      defaultVal: 10,
    },
    sliderB: {
      id: 'b',
      label: bi('Bruit couplé (dv/dt)', 'مستوى التشويش السعوي', 'Coupled dv/dt noise'),
      unit: 'V',
      min: 0.5,
      max: 8,
      step: 0.5,
      defaultVal: 4,
    },
    hotspot: { x: 250, y: 218, w: 46, h: 24 },
  },
  {
    id: 'shunt',
    num: 7,
    ref: 'RCS',
    category: 'switch',
    side: 'primary',
    title: bi('Résistance Shunt / Current Sense', 'مقاومة القياس / الشنت (RCS)', 'Current Sense / Shunt Resistor'),
    typicalValue: '0,1 Ω – 0,68 Ω, 1 W – 2 W',
    packageInfo: bi('Résistance basse valeur (R10, R22, R33, R47) entre Source (S) et masse primaire (−325 V)', 'مقاومة منخفضة القيمة (R10–R47) بين S والأرضي الابتدائي', 'Low-ohm resistor (R10/R22/R33) from Source to primary GND'),
    shortRole: bi(
      'Mesure instantanément le courant qui traverse le MOSFET pour couper la pulse si I_D dépasse la limite.',
      'تقيس تيار الـ MOSFET لحظياً لإيقاف النبضة عند تجاوز التيار للحد المسموح.',
      'Converts MOSFET current into a voltage so the PWM IC cuts off each pulse at overcurrent.'
    ),
    liveExplanation: bi(
      'Selon U = R_CS · I_D : quand V_CS atteint le seuil interne du contrôleur (~0,7 V à 1,0 V), la commutation s’arrête cycle par cycle (protection surintensité).',
      'وفق U = R_CS · I_D: عند بلوغ V_CS عتبة المتحكم (~0.7–1.0 فولت) تتوقف النبضة في كل دورة لحماية الدارة.',
      'By V = R_CS · I_D: once V_CS hits the IC threshold (~0.7–1.0 V), switching terminates cycle-by-cycle.'
    ),
    testTip: bi(
      'Un multimètre basique lit ~0,2–0,8 Ω (inclut la résistance des pointes !). Soustraire d’abord la valeur pointes en court-circuit.',
      'قد يقرأ الملتيميتر ~0.2–0.8 Ω شاملةً مقاومة الأسلاك! اطرح مقاومة الأسلاك عند تلامسها أولاً.',
      'Subtract meter probe lead resistance first! Good R_CS reads 0.1–0.68 Ω (no OL, no black burn).'
    ),
    classicSymptom: bi(
      'Si elle a dérivé à la hausse (ex. 2 Ω au lieu de 0,22 Ω) : l’alim démarre puis « pompe » (hiccup) dès la moindre charge ! Si coupée : 0 V + souvent PWM IC détruit.',
      'إذا ارتفعت قيمتها: تعمل الوحدة بتقطع (hiccup) عند التحميل. إذا انقطعت: 0 فولت وغالباً تلف متحكم PWM.',
      'If drifted high (e.g. 2 Ω): PSU hiccups under load. If open: dead PSU and likely damaged PWM IC.'
    ),
    safetyTip: bi(
      'Remplacer à l’IDENTIQUE en valeur ohmique et puissance : une valeur trop basse supprime la protection surintensité.',
      'استبدلها بنفس القيمة والقدرة تماماً: قيمة أقل تعني إلغاء الحماية من زيادة التيار.',
      'Match exact resistance and wattage: lowering R_CS disables overcurrent protection!'
    ),
    faultLabel: bi('RCS dérivée (+ haute)', 'مقاومة RCS متضررة (ارتفعت قيمتها)', 'R_CS drifted high'),
    faultEffect: bi(
      'Le seuil 1 V est atteint bien trop tôt : l’alim coupe en boucle (mode hiccup) à faible courant.',
      'يتم بلوغ عتبة 1 فولت مبكراً جداً فتدخل الوحدة في وضع التقطع المتكرر.',
      '1 V limit trips prematurely, forcing repeated hiccup shutdown at light load.'
    ),
    formula: 'V_CS = R_CS · I_D   ·   P = R_CS · I_rms²',
    sliderA: {
      id: 'a',
      label: bi('Valeur Shunt RCS', 'قيمة الشنت RCS', 'Shunt value RCS'),
      unit: 'Ω',
      min: 0.1,
      max: 1.0,
      step: 0.05,
      defaultVal: 0.33,
    },
    sliderB: {
      id: 'b',
      label: bi('Courant pic drain I_D', 'تيار ذروة المصرف I_D', 'Peak drain current'),
      unit: 'A',
      min: 0.5,
      max: 5.0,
      step: 0.1,
      defaultVal: 2.2,
    },
    hotspot: { x: 300, y: 230, w: 38, h: 42 },
  },
  {
    id: 'snubber_rcd',
    num: 8,
    ref: 'Snubber R+C+D',
    category: 'snubber',
    side: 'primary',
    title: bi(
      'Snubber primaire (Résistance + Condo + Diode)',
      'خمّد ابتدائي (مقاومة + مكثف + دايود)',
      'Primary Snubber (Resistor + Cap + Diode)'
    ),
    typicalValue: '47 kΩ 2 W · 1 nF–2,2 nF 1 kV · UF4007',
    packageInfo: bi('Grosse résistance 2 W + condensateur bleu 1 kV + diode rapide (FR107/UF4007)', 'مقاومة كبيرة 2 واط + مكثف أزرق 1 kV + دايود سريع', '2 W resistor + 1 kV ceramic cap + fast diode (UF4007)'),
    shortRole: bi(
      'Écrête la surtension générée par l’inductance de fuite du transformateur quand le MOSFET se coupe.',
      'يقصّ ذروة الجهد الناتجة عن محاثة التسرّب في المحوّل لحظة إطفاء الـ MOSFET.',
      'Clamps the high-voltage spike from transformer leakage inductance when the MOSFET turns off.'
    ),
    liveExplanation: bi(
      'À la coupure du MOSFET, l’énergie ½·L_lk·I_pk² veut faire exploser V_DS (> 800 V). La diode UF4007 dévie le pic vers C_snub, puis R_snub dissipe doucement cette énergie.',
      'عند إطفاء MOSFET تحاول طاقة محاثة التسرّب رفع V_DS فوق 800 فولت. يوجّه دايود UF4007 الذروة إلى المكثف فتبددها المقاومة.',
      'At turn-off, leakage energy tries to spike V_DS past 800 V. UF4007 steers it into C_snub, where R_snub dissipates it.'
    ),
    testTip: bi(
      'Diode UF4007 en test diode (~0,5 V). R_snub souvent noircie ou surchauffée. Attention : jamais remplacer UF4007 par une 1N4007 lente (elle chauffe et explose).',
      'افحص UF4007 بوضع الدايود (~0.5V). لا تستبدلها أبداً بـ 1N4007 البطيئة لأنها تحترق فوراً!',
      'Check UF4007 (~0.5 V forward). NEVER substitute a slow 1N4007 rectifier — it overheats and fails.'
    ),
    classicSymptom: bi(
      'Si R, C ou la diode du snubber est coupé : le MOSFET claque en quelques secondes par surtension V_DS > 650 V.',
      'إذا تلف أي عنصر في Snubber RCD: ينهار الـ MOSFET بعد ثوانٍ بسبب زيادة الجهد V_DS > 650V.',
      'If any RCD part opens: the MOSFET fails in seconds from V_DS avalanche overvoltage.'
    ),
    safetyTip: bi(
      'Le snubber est directement relié au +325 V : résistor très chaud même en fonctionnement normal (bien laisser refroidir).',
      'الـ Snubber متصل مباشرة بـ +325 فولت وتكون مقاومته ساخنة جداً حتى في العمل الطبيعي.',
      'Directly on the +325 V rail; the clamp resistor runs very hot even in healthy PSUs.'
    ),
    faultLabel: bi('Snubber RCD coupé', 'دارة Snubber RCD مقطوعة', 'RCD snubber open'),
    faultEffect: bi(
      'Énorme pic de surtension (> 850 V) à chaque ouverture du MOSFET : claquage imminent !',
      'ذروة جهد خطيرة (> 850 فولت) عند كل إطفاء للـ MOSFET: تلف وشيك!',
      'Massive voltage spike (> 850 V) hits the drain every cycle, destroying the MOSFET.'
    ),
    formula: 'V_clamp ≈ V_in + V_or + ΔV_spike',
    sliderA: {
      id: 'a',
      label: bi('Capacité C_snub', 'سعة C_snub', 'Snubber cap C_snub'),
      unit: 'nF',
      min: 0.2,
      max: 4.7,
      step: 0.1,
      defaultVal: 1.0,
    },
    sliderB: {
      id: 'b',
      label: bi('Inductance de fuite L_lk', 'محاثة التسرّب L_lk', 'Leakage inductance'),
      unit: 'µH',
      min: 5,
      max: 60,
      step: 5,
      defaultVal: 20,
    },
    hotspot: { x: 256, y: 66, w: 122, h: 52 },
  },
  {
    id: 'snubber_sec',
    num: 9,
    ref: 'Snubber R+C',
    category: 'snubber',
    side: 'secondary',
    title: bi(
      'Snubber Schottky (Résistance + Condo)',
      'خمّد شوتكي (مقاومة + مكثف)',
      'Schottky Snubber (Resistor + Cap)'
    ),
    typicalValue: '10 Ω – 22 Ω · 1 nF – 4,7 nF / 50–100 V',
    packageInfo: bi('Petit réseau R+C CMS ou traversant en parallèle de la diode Schottky', 'مقاومة ومكثف صغيران بالتوازي مع دايود شوتكي', 'Small R+C network directly across the Schottky diode'),
    shortRole: bi(
      'Amortit les oscillations parasites haute fréquence (10–30 MHz) au blocage de la diode de sortie.',
      'يخمد رنين التردد العالي (10–30 ميغاهرتز) لحظة إغلاق دايود الخرج الثانوي.',
      'Damps high-frequency ringing (10–30 MHz) when the secondary rectifier diode snaps off.'
    ),
    liveExplanation: bi(
      'Sans RC, la capacité parasite de la Schottky résonne avec la fuite du transformateur : fortes émissions EMI et pic inverse qui dépasse la tension max de la diode.',
      'بدون RC يتفاعل سعة الدايود مع محاثة التسرّب منتجاً تشويشاً وذروة جهد عكسية عالية.',
      'Without RC, diode capacitance rings with leakage inductance, causing EMI and excess reverse voltage.'
    ),
    testTip: bi(
      'En circuit, vérifier que C_s n’est pas en court-circuit (sinon R_s surchauffe et fume). Tester la diode Schottky séparément (~0,2–0,4 V).',
      'تأكد من عدم قِصر C_s (وإلا تسخن R_s وتحترق). افحص دايود شوتكي (~0.2–0.4 فولت).',
      'Check C_s is not shorted (would burn R_s). Test Schottky forward drop (~0.2–0.4 V).'
    ),
    classicSymptom: bi(
      'Bruit parasite / lignes sur un écran LCD, résistance R_s brunie, ou diode Schottky qui claque en court-circuit.',
      'تشويش على شاشة/صوت، اسوداد مقاومة R_s، أو تلف دايود شوتكي بالقِصر.',
      'Noise/bands on LCDs, browned R_s resistor, or shorted Schottky diode.'
    ),
    safetyTip: bi(
      'R_s peut chauffer légèrement. Sur une sortie 24 V ou 48 V, prévoir C_s ≥ 100–250 V (pas 50 V).',
      'على مخارج 24 أو 48 فولت اختر مكثفاً يتحمل 100–250 فولت وليس 50 فولت.',
      'For 24 V / 48 V rails, rate C_s at 100–250 V rather than 50 V.'
    ),
    faultLabel: bi('Snubber RC coupé', 'الخمّد RC مفصول', 'RC snubber open'),
    faultEffect: bi(
      'Fort ringing oscillatoire à 15 MHz superposé au blocage de la diode Schottky.',
      'رنين عالٍ بتردد 15 ميغاهرتز يتراكب مع لحظة إغلاق دايود شوتكي.',
      'Severe 15 MHz ringing appears across the Schottky diode during turn-off.'
    ),
    formula: 'f_ring = 1 / (2π √(L_lk · C_j))',
    sliderA: {
      id: 'a',
      label: bi('Résistance amortissement R_s', 'مقاومة التخميد R_s', 'Damping R_s'),
      unit: 'Ω',
      min: 2,
      max: 68,
      step: 2,
      defaultVal: 12,
    },
    sliderB: {
      id: 'b',
      label: bi('Capacité C_s', 'سعة C_s', 'Snubber cap C_s'),
      unit: 'nF',
      min: 0.5,
      max: 10,
      step: 0.5,
      defaultVal: 4.7,
    },
    hotspot: { x: 484, y: 84, w: 66, h: 48 },
  },
  {
    id: 'low_esr',
    num: 10,
    ref: 'COUT',
    category: 'snubber',
    side: 'secondary',
    title: bi('Condensateur de sortie Low-ESR', 'مكثف الخرج منخفض المقاومة (Low-ESR)', 'Low-ESR Output Filter Cap'),
    typicalValue: '470 µF – 2200 µF / 16 V – 25 V',
    packageInfo: bi('Électrolytique Low-ESR 105 °C (souvent doublé en filtre π : C1–L–C2)', 'كيميائي 105°م منخفض ESR (غالباً مرشح π)', '105 °C Low-ESR electrolytic (often in C–L–C pi filter)'),
    shortRole: bi(
      'Filtre les impulsions hachées (65–100 kHz) pour livrer une tension DC propre (12 V ou 5 V) sans ondulation.',
      'يرشّح نبضات التبديل (65–100 كيلوهرتز) لإنتاج جهد مستمر نقي دون تموّج.',
      'Filters 65–100 kHz current pulses into clean, low-ripple DC output (e.g. 12 V / 5 V).'
    ),
    liveExplanation: bi(
      'À 100 kHz, l’ondulation ΔV_out vient surtout de ΔI · ESR (plus que de la capacité !). Dès que l’ESR monte avec la chaleur/l’âge, la tension ondule et chauffe le condensateur.',
      'عند 100 كيلوهرتز ينتج معظم التموّج عن ΔI · ESR. عند ارتفاع الـ ESR مع الزمن يزداد التموّج ويسخن المكثف.',
      'At 100 kHz, ripple ΔV_out is dominated by ΔI · ESR. Aging raises ESR, heating the cap and spiking ripple.'
    ),
    testTip: bi(
      'La panne #1 des alims SMPS ! Vérifier au ESR-mètre (typ. 0,03–0,15 Ω). Visuellement : dôme bombé ou trace brunâtre à la base.',
      'العطل رقم 1 في مزودات SMPS! افحصه بمقياس ESR (~0.03–0.15 Ω) ولاحظ الانتفاخ.',
      'The #1 SMPS failure! Measure ESR (~0.03–0.15 Ω) and check for bulging tops or leaking base.'
    ),
    classicSymptom: bi(
      'Tension instable, appareil qui redémarre en boucle, sifflement ou écran qui clignote.',
      'جهد غير مستقر، إعادة تشغيل متكررة للجهاز، أو وميض الشاشة.',
      'Unstable output, reboot loops, audible whine, or flickering displays.'
    ),
    safetyTip: bi(
      'Toujours remplacer par un modèle « Low-ESR 105 °C » (et non 85 °C standard, qui sèchera en quelques mois).',
      'استبدله دائماً بمكثف Low-ESR حرارة 105°م وليس مكثف 85°م العادي.',
      'Always use 105 °C Low-ESR rated caps; standard 85 °C types fail quickly under ripple.'
    ),
    faultLabel: bi('ESR élevé (condo vieilli)', 'ESR مرتفع (مكثف تالف)', 'High-ESR aged cap'),
    faultEffect: bi(
      'L’ondulation crête-à-crête explose et peut faire planter les cartes numériques / TV.',
      'يتضاعف التموّج بشكل كبير مما يسبب تعليق اللوحات الرقمية وإعادة الإقلاع.',
      'Peak-to-peak ripple spikes sharply, resetting downstream logic boards.'
    ),
    formula: 'ΔV_ripple ≈ ΔI_L · ESR + ΔI_L / (8·f·C)',
    sliderA: {
      id: 'a',
      label: bi('ESR du condensateur', 'مقاومة ESR', 'Capacitor ESR'),
      unit: 'mΩ',
      min: 20,
      max: 800,
      step: 20,
      defaultVal: 60,
    },
    sliderB: {
      id: 'b',
      label: bi('Courant de sortie', 'تيار الحمل', 'Output load current'),
      unit: 'A',
      min: 0.5,
      max: 6,
      step: 0.5,
      defaultVal: 2.5,
    },
    hotspot: { x: 562, y: 66, w: 94, h: 52 },
  },
  {
    id: 'vcc_decouple',
    num: 11,
    ref: 'Condo VCC',
    category: 'regulation',
    side: 'primary',
    title: bi('Condensateur VCC du contrôleur PWM', 'مكثف تغذية VCC لمتحكم PWM', 'PWM Controller VCC Capacitor'),
    typicalValue: '10 µF – 47 µF / 25–50 V  +  100 nF',
    packageInfo: bi('Petit électrolytique (22 µF) + céramique 100 nF collé aux broches VCC/GND du CI', 'كيميائي صغير (22 µF) + سيراميك 100 nF ملاصق لـ VCC/GND', 'Small electrolytic + 100 nF ceramic right at IC VCC/GND'),
    shortRole: bi(
      'Soutient l’alimentation auxiliaire VCC du contrôleur PWM entre le démarrage et la prise de relais par l’enroulement auxiliaire.',
      'يدعم تغذية VCC للمتحكم أثناء لحظة الإقلاع قبل تولّي الملف المساعد المهمة.',
      'Holds up the PWM IC supply rail between startup trickle charge and auxiliary winding takeover.'
    ),
    liveExplanation: bi(
      'Au démarrage, une résistance charge C_VCC jusqu’au seuil UVLO ON (~15 V). Le CI commence à découper ; si C_VCC est sec, VCC chute sous UVLO OFF (~9 V) avant que le transfo ne recharge → redémarrage en boucle !',
      'عند التشغيل يُشحن C_VCC حتى عتبة الإقلاع (~15V). إذا كان جافاً يهبط الجهد تحت (~9V) قبل أن يشحنه المحول فيحدث تقطّع متكرر!',
      'Startup resistor charges C_VCC to UVLO ON (~15 V). If dry, VCC sags below UVLO OFF (~9 V) before aux takeover → hiccup!'
    ),
    imageCorrectionNote: bi(
      'Correction vs image : C_VCC se trouve côté PRIMAIRE près du CI PWM (et non près du filtre de sortie secondaire).',
      'تصحيح للصورة: مكثف C_VCC يوضع جهة الابتدائي قرب متحكم PWM وليس قرب مرشح الخرج الثانوي.',
      'Correction vs diagram: C_VCC sits on the PRIMARY side right at the PWM IC, not near output filters.'
    ),
    testTip: bi(
      'Panne ultra-fréquente et trompeuse : mesurer VCC au voltmètre. S’il oscille entre 9 V et 15 V → remplacer C_VCC (même s’il paraît visuellement intact !).',
      'عطل شائع ومخادع: قِس جهد VCC. إذا كان يتأرجح بين 9 و15 فولت فاستبدل C_VCC فوراً ولو بدا سليماً!',
      'Classic stealth fault: measure VCC. If pulsing between ~9 V and 15 V, replace C_VCC even if it looks pristine.'
    ),
    classicSymptom: bi(
      '« Hiccup » rythmique (tic-tic-tic), tension de sortie qui pulse à 1 Hz, ou démarrage à froid impossible.',
      'صوت تكتكة إيقاعي، جهد خرج متقطع بنبض 1 هرتز، أو فشل التشغيل على البارد.',
      'Rhythmic clicking/hiccup, output pulsing ~1 Hz, or failure to start when cold.'
    ),
    safetyTip: bi(
      'Attention : GND du CI PWM est au −325 V (masse primaire CHAUDE). Ne jamais y relier la pince de terre d’un oscilloscope sans transfo d’isolement !',
      'انتبه: أرضي متحكم PWM متصل بـ −325 فولت (أرضي ساخن). لا توصل أرضي الأوسيلوسكوب به دون عزل!',
      'PWM IC GND is HOT primary (−325 V). Never attach a grounded scope probe without isolation!'
    ),
    faultLabel: bi('C_VCC sec (2,2 µF)', 'مكثف C_VCC جاف', 'Dry C_VCC cap'),
    faultEffect: bi(
      'VCC s’effondre sous UVLO OFF (9 V) à chaque cycle : le contrôleur redémarre en boucle (hiccup).',
      'يهبط VCC تحت عتبة 9 فولت في كل محاولة فيعيد المتحكم الإقلاع بشكل متكرر.',
      'VCC drops below UVLO OFF (9 V) every attempt, locking the IC into hiccup restart.'
    ),
    formula: 'UVLO_ON ≈ 15 V   ·   UVLO_OFF ≈ 9 V',
    sliderA: {
      id: 'a',
      label: bi('Capacité C_VCC', 'سعة C_VCC', 'VCC capacitance'),
      unit: 'µF',
      min: 1,
      max: 47,
      step: 1,
      defaultVal: 22,
    },
    sliderB: {
      id: 'b',
      label: bi('Courant de consommation CI', 'استهلاك المتحكم', 'IC supply current'),
      unit: 'mA',
      min: 2,
      max: 25,
      step: 1,
      defaultVal: 10,
    },
    hotspot: { x: 422, y: 174, w: 46, h: 48 },
  },
  {
    id: 'feedback',
    num: 12,
    ref: 'FB / TL431',
    category: 'regulation',
    side: 'isolation',
    title: bi('Pont Feedback + TL431 + Optocoupleur', 'مقسم التغذية العكسية + TL431 + مقرنة ضوئية', 'Feedback Divider + TL431 + Opto'),
    typicalValue: 'R_H / R_L (1 %) · TL431 (V_ref = 2,5 V) · PC817',
    packageInfo: bi('Deux résistances de précision + boîtier TO-92/SOT-23 (TL431) + DIP-4 (PC817)', 'مقاومتان دقيقتان + TL431 + مقرنة ضوئية PC817', 'Precision divider + TO-92 TL431 + 4-pin PC817 optocoupler'),
    shortRole: bi(
      'Maintient V_out parfaitement stable à travers la barrière d’isolement 4 kV en modulant le rapport cyclique PWM.',
      'تحافظ على ثبات جهد الخرج بدقة عبر حاجز العزل 4 kV عبر تعديل نسبة التشغيل PWM.',
      'Locks V_out tightly across the 4 kV isolation barrier by adjusting PWM duty cycle.'
    ),
    liveExplanation: bi(
      'Dès que la tension sur la broche REF du TL431 dépasse 2,50 V, le TL431 conduit, éclaire la LED interne du PC817 et ordonne au contrôleur PWM (côté primaire) de réduire le rapport cyclique.',
      'عند تجاوز جهد طرف REF لعتبة 2.50 فولت يمرر TL431 تياراً في LED المقرنة PC817 فيخفض المتحكم الابتدائي نسبة التشغيل.',
      'When TL431 REF rises above 2.50 V, it conducts, lights the PC817 LED, and tells the primary PWM IC to trim duty cycle.'
    ),
    testTip: bi(
      'Vérifier V_REF sur TL431 : doit être proche de 2,50 V si V_out est bon. Contrôler les résistances R_H/R_L (tolérance 1 %) et le CTR du PC817.',
      'قِس جهد REF في TL431: يجب أن يساوي ~2.50 فولت. افحص دقة R_H/R_L وسلامة PC817.',
      'Measure TL431 REF pin: expect ~2.50 V when regulated. Check 1% resistors R_H/R_L and PC817 LED/transistor.'
    ),
    classicSymptom: bi(
      'Si R_H ou PC817 coupé : boucle ouverte → V_out monte en flèche (surtension destructrice !) ou coupe en OVP. Si R_L coupée : V_out très bas.',
      'انقطاع R_H أو PC817: حلقة مفتوحة → ارتفاع خطير في جهد الخرج! انقطاع R_L: جهد خرج منخفض جداً.',
      'Open R_H or PC817: open loop → dangerous output overshoot / OVP trip. Open R_L: very low V_out.'
    ),
    safetyTip: bi(
      'Respecter l’isolement du PC817 : ses pattes 1-2 sont côté SECONDAIRE BT, ses pattes 3-4 côté PRIMAIRE HT.',
      'انتبه لعزل المقرنة PC817: الأرجل 1-2 جهة الثانوي منخفض الجهد، والأرجل 3-4 جهة الابتدائي عالي الجهد.',
      'PC817 straddles the barrier: pins 1–2 are safe secondary, pins 3–4 are HOT primary.'
    ),
    faultLabel: bi('Optocoupleur / boucle ouverte', 'المقرنة / الحلقة مفتوحة', 'Open feedback loop'),
    faultEffect: bi(
      'Perte de régulation : le PWM pousse le rapport cyclique au max et fait grimper V_out dangereusement !',
      'فقدان التنظيم: يدفع المتحكم دورة التشغيل للأقصى فيرتفع الخرج بشكل خطير!',
      'Lost regulation: PWM slams to max duty, driving V_out into dangerous overvoltage!'
    ),
    formula: 'V_out = 2,5 V · (1 + R_H / R_L)',
    sliderA: {
      id: 'a',
      label: bi('Résistance haute R_H', 'المقاومة العليا R_H', 'Top resistor R_H'),
      unit: 'kΩ',
      min: 2.2,
      max: 47,
      step: 0.5,
      defaultVal: 19,
    },
    sliderB: {
      id: 'b',
      label: bi('Résistance basse R_L', 'المقاومة السفلى R_L', 'Bottom resistor R_L'),
      unit: 'kΩ',
      min: 1,
      max: 15,
      step: 0.5,
      defaultVal: 5,
    },
    hotspot: { x: 472, y: 170, w: 180, h: 98 },
  },
  {
    id: 'mov',
    num: 13,
    ref: 'MOV1',
    category: 'input',
    side: 'primary',
    title: bi('Varistance MOV (anti-surtension)', 'فاريستور MOV (حماية من الصواعق والارتفاع)', 'MOV Varistor (Surge Clamp)'),
    typicalValue: '14D471K (275–300 VAC)',
    packageInfo: bi('Disque bleu/jaune épais Ø10–20 mm après le fusible', 'قرص أزرق أو أصفر سميك Ø10–20 ملم بعد الفيوز', 'Thick blue/yellow disc Ø10–20 mm after fuse'),
    shortRole: bi(
      'Reste invisible à 230 V, puis entre brusquement en court-circuit pour écrêter les pics de foudre ou surtension secteur (> 470 V).',
      'يبقى عازلاً عند 230 فولت ثم يقصر فجأةً لامتصاص طفرات الجهد العالي (>470V) وحرق الفيوز بدل إتلاف اللوحة.',
      'Stays open at 230 V, then clamps lightning/grid spikes (>470 V) by shorting briefly so the fuse protects the PSU.'
    ),
    liveExplanation: bi(
      'Tant que la crête secteur reste sous le seuil de serrage (V_clamp), la MOV laisse passer moins d’un milliampère. Si une surtension survient, sa résistance chute brutalement pour protéger le pont redresseur et le condensateur bulk.',
      'ما دامت ذروة الكهرباء أقل من عتبة القص لا يمر تيار يُذكر. عند حدوث طفرة تنخفض مقاومتها فجأةً لحماية الجسر والمكثف الرئيسي.',
      'Below its clamping voltage the MOV draws <1 mA. Above threshold its resistance collapses to absorb spike energy safely.'
    ),
    testTip: bi(
      'Hors tension à l’ohmmètre : doit lire OL (infini) ! Si elle lit quelques ohms, est fissurée ou noircie, elle a sacrifié sa vie pour sauver la carte.',
      'عند فصل الكهرباء بالأوم: يجب أن تقرأ OL (مفتوحة). إن قرأت قِصراً أو كانت متفحمة فيجب استبدالها.',
      'Unplugged ohms check: must read OL (open). Low ohms, cracks, or soot mean it sacrificed itself during a surge.'
    ),
    classicSymptom: bi(
      'Fait sauter le fusible immédiatement après un orage ou une surtension 380 V (fusible noirci + MOV éclatée).',
      'احتراق الفيوز فوراً بعد صاعقة أو ارتفاع الجهد إلى 380 فولت.',
      'Blows fuse instantly after a storm or neutral loss (blackened fuse + split MOV).'
    ),
    safetyTip: bi(
      'Ne JAMAIS ponter la MOV si elle est explosée : la remplacer par le même modèle (ex. 14D471K) — l’alim peut tester sans elle via ampoule série uniquement.',
      'لا تعمل قصراً مكانها أبداً! استبدلها بنفس المواصفة لحماية الجهاز مستقبلاً.',
      'Never jumper a blown MOV; replace with the same clamp rating for continued surge safety.'
    ),
    faultLabel: bi('MOV en court-circuit après orage', 'قِصر MOV بعد صاعقة', 'Shorted MOV after surge'),
    faultEffect: bi(
      'Le secteur L-N est court-circuité juste après le fusible → le fusible principal grille instantanément.',
      'يُقصر خط الكهرباء بعد الفيوز مباشرةً فيحترق الفيوز فوراً.',
      'Shorts L to N right behind the fuse → instant main fuse blowout.'
    ),
    formula: 'V_clamp ≈ 1,7 × V_VAC(max)',
    sliderA: {
      id: 'a',
      label: bi('Crête surtension secteur', 'ذروة ارتفاع الجهد', 'Grid surge peak'),
      unit: 'V',
      min: 250,
      max: 900,
      step: 10,
      defaultVal: 325,
    },
    sliderB: {
      id: 'b',
      label: bi('Seuil varistance (V_var)', 'عتبة الفاريستور', 'MOV threshold'),
      unit: 'V',
      min: 390,
      max: 620,
      step: 10,
      defaultVal: 470,
    },
    hotspot: { x: 48, y: 168, w: 40, h: 54 },
  },
  {
    id: 'emi_y',
    num: 14,
    ref: 'LF1 / CY1',
    category: 'input',
    side: 'isolation',
    title: bi('Filtre mode commun (EMI + condo Y1)', 'مرشح النمط المشترك + مكثف Y1', 'Common-Mode Choke + Y1 Cap'),
    typicalValue: '10–30 mH + Y1 1–2,2 nF / 400 VAC',
    packageInfo: bi('Tore vert/noir à double bobinage cuivre + disque bleu Y1 chevauchant la fente 4 kV', 'حلقة فيرايت بلفّين نحاسيين + مكثف أزرق Y1 فوق فجوة العزل', 'Dual-wound green/black toroid + blue Y1 disc across 4 kV slot'),
    shortRole: bi(
      'Bloque les parasites haute fréquence identiques sur L et N (mode commun) et renvoie le bruit du transformateur vers le primaire via Y1.',
      'يمنع خروج تشويش التردد العالي إلى الشبكة الكهربائية ويعيد تصريف ضجيج المحوّل عبر مكثف الأمان Y1.',
      'Blocks common-mode switching noise from escaping onto mains and returns transformer noise safely via Y1.'
    ),
    liveExplanation: bi(
      'Les deux bobinages du tore s’annulent pour le courant secteur 50 Hz mais présentent une forte impédance aux parasites 100 kHz–30 MHz. Le condensateur Y1 boucle ce bruit entre primaire HT et secondaire BT sans laisser passer le 50 Hz mortel.',
      'يمرر الملف تيار 50Hz بسهولة ويعيق الضجيج العالي التردد. يعيد Y1 مسار التشويش دون تمرير جهد الشبكة.',
      '50 Hz currents cancel in the choke core while HF noise hits high impedance; Y1 shunts HF across the barrier safely.'
    ),
    testTip: bi(
      'Vérifier la continuité des deux enroulements du tore (< 2 Ω chacun) et l’absence totale de court-circuit entre L et N ou sur Y1 (OL !).',
      'افحص استمرارية الملفين (<2 Ω لكل واحد) وتأكد من عدم وجود قِصر بينهما أو في Y1.',
      'Verify continuity on both windings (<2 Ω each) and confirm zero leakage/short on Y1 (OL!).'
    ),
    classicSymptom: bi(
      'Enroulement coupé → 0 V absolu malgré fusible bon. Y1 en fuite → picotement électrique sur la carcasse métallique ou disjoncteur différentiel qui saute.',
      'انقطاع الملف ← 0 فولت رغم سلامة الفيوز. تسرّب Y1 ← لسعة كهربائية أو فصل القاطع التفاضلي.',
      'Open choke = dead PSU with intact fuse. Leaky Y1 = tingle on chassis or tripped RCD/GFCI.'
    ),
    safetyTip: bi(
      'Un condensateur Y1 est certifié « fail-open » (ne se met pas en court-circuit mortel) : ne JAMAIS remplacer par un disque céramique ordinaire !',
      'مكثف Y1 مصمم للأمان العالي؛ يمنع استبداله بمكثف خزفي عادي!',
      'Y1 caps are fail-safe rated across mains isolation—NEVER substitute a standard ceramic disc!'
    ),
    faultLabel: bi('Self EMI coupée / Y1 en fuite', 'ملف EMI مقطوع / Y1 مسرّب', 'Open choke / leaky Y1'),
    faultEffect: bi(
      'Perte de filtrage (parasites radio/TV énormes) et blocage d’alimentation si un enroulement du tore est ouvert.',
      'تشويش كهرومغناطيسي كبير أو انقطاع كامل للجهد عند فتح أحد الملفات.',
      'Heavy EMI noise escaping onto mains or dead input rail when a winding opens.'
    ),
    formula: 'Z_CM = 2π · f · L_CM',
    sliderA: {
      id: 'a',
      label: bi('Inductance mode commun L_CM', 'محاثة المرشح L_CM', 'CM choke L_CM'),
      unit: 'mH',
      min: 2,
      max: 40,
      step: 1,
      defaultVal: 15,
    },
    sliderB: {
      id: 'b',
      label: bi('Fréquence parasite f', 'تردد التشويش', 'Noise frequency f'),
      unit: 'kHz',
      min: 50,
      max: 1000,
      step: 25,
      defaultVal: 250,
    },
    hotspot: { x: 112, y: 150, w: 48, h: 98 },
  },
  {
    id: 'startup',
    num: 15,
    ref: 'R_START',
    category: 'switch',
    side: 'primary',
    title: bi('Résistance de démarrage (Startup)', 'مقاومة الإقلاع (Startup)', 'Startup Resistor'),
    typicalValue: '100 kΩ – 1 MΩ (2 W ou 2× CMS 1206)',
    packageInfo: bi('Résistance haute tension entre le rail +325 V DC et la broche VCC du contrôleur PWM', 'مقاومة جهد عالٍ بين +325V وطرف VCC للمتحكم', 'HV resistor from +325 V DC rail straight to PWM IC VCC'),
    shortRole: bi(
      'Donne le tout premier « coup de pouce » pour charger C_VCC jusqu’à ~15 V et réveiller le contrôleur PWM avant que l’enroulement auxiliaire ne prenne le relais.',
      'تعطي أول شحنة لمكثف C_VCC ليصل إلى ~15V ويقلع متحكم PWM قبل أن يتولى الملف المساعد التغذية.',
      'Provides the initial trickle current to charge C_VCC to ~15 V so the PWM IC wakes up before the aux winding takes over.'
    ),
    liveExplanation: bi(
      'Pendant la charge initiale, le courant vaut I ≈ 325 V / R_start (~0,5 à 1 mA). Dès que VCC atteint le seuil UVLO ON (~15 V), le MOSFET commence à découper et le bobinage auxiliaire entretient VCC durablement.',
      'تشحن C_VCC بتيار خفيف (~0.5–1 mA). عندما يبلغ VCC عتبة الإقلاع (~15V) يبدأ التقطيع ويتولى الملف المساعد التغذية.',
      'Trickle current I ≈ 325 V / R_start charges C_VCC until UVLO ON (~15 V), then the transformer aux winding powers VCC.'
    ),
    testTip: bi(
      'Hors tension (bulk déchargé !) : vérifier sa continuité (souvent 2 ou 3 résistances CMS en série pour tenir 325 V). Sous tension : si C_VCC reste à 0 V malgré 325 V sur le bulk, elle est coupée !',
      'بعد تفريغ المكثف قِس قيمتها بالأوم (غالباً مقاومتان أو ثلاث على التوالي). إذا بقي VCC صفراً رغم وجود 325V فهي مقطوعة.',
      'With bulk discharged, check resistance (often 2–3 SMDs in series). Live: 325 V present + 0 V on VCC points to open R_start.'
    ),
    classicSymptom: bi(
      'Alimentation totalement muette (0 V en sortie, fusible bon, 325 V présents sur le bulk, 0 V sur VCC du CI PWM).',
      'الجهاز ميت تماماً: 0V بالخرج، الفيوز سليم، 325V موجودة، لكن VCC = 0V.',
      'Completely dead PSU: good fuse, 325 V on bulk cap, yet 0 V on PWM VCC pin.'
    ),
    safetyTip: bi(
      'Sa patte supérieure est directement reliée au rail +325 V DC ! Ne jamais tester à l’ohmmètre sous tension.',
      'أحد طرفيها متصل مباشرة بـ +325V! لا تقِسها بالأوم تحت الجهد أبداً.',
      'One end connects directly to +325 V DC! Never probe in ohms mode while live.'
    ),
    faultLabel: bi('Résistance de démarrage coupée', 'انقطاع مقاومة الإقلاع', 'Open startup resistor'),
    faultEffect: bi(
      'C_VCC ne se charge jamais : le contrôleur PWM reste éteint en permanence (0 V en sortie).',
      'لا يُشحن مكثف C_VCC أبداً فيبقى المتحكم مطفأً (خرج 0 فولت).',
      'C_VCC never charges: PWM IC stays asleep forever (0 V output).'
    ),
    formula: 'I_start ≈ 325 V / R_start',
    sliderA: {
      id: 'a',
      label: bi('Valeur R_start', 'قيمة مقاومة الإقلاع', 'R_start value'),
      unit: 'kΩ',
      min: 100,
      max: 1200,
      step: 50,
      defaultVal: 470,
    },
    sliderB: {
      id: 'b',
      label: bi('Capacité C_VCC', 'سعة C_VCC', 'C_VCC capacitance'),
      unit: 'µF',
      min: 10,
      max: 100,
      step: 5,
      defaultVal: 22,
    },
    hotspot: { x: 422, y: 122, w: 32, h: 98 },
  },
];

export const SMPS_TOPOLOGIES: SmpsTopologyDef[] = [
  {
    id: 'buck',
    title: bi('Buck (Abaisseur)', 'Buck (خافض للجهد)', 'Buck (Step-Down)'),
    subtitle: bi('V_out < V_in · Non isolé', 'V_out < V_in · غير معزول', 'V_out < V_in · Non-isolated'),
    isolated: false,
    formula: 'V_out = D · V_in',
    formulaNote: bi(
      'Le rapport cyclique D (0 à 1) fixe directement la fraction de V_in transmise à la charge.',
      'تحدد نسبة التشغيل D مباشرةً جزء جهد الدخل المنقول إلى الحمل.',
      'Duty cycle D (0 to 1) directly sets the fraction of V_in delivered to the load.'
    ),
    tonSummary: bi(
      'MOSFET fermé : la bobine L reçoit (V_in − V_out), stocke de l’énergie et alimente la charge. Diode bloquée.',
      'الـ MOSFET مغلق: تتلقى الوشيعة (V_in − V_out) وتخزن الطاقة وتغذي الحمل. الدايود مقفل.',
      'Switch ON: inductor sees (V_in − V_out), stores energy and feeds load. Diode reverse-biased.'
    ),
    toffSummary: bi(
      'MOSFET ouvert : la bobine restitue son courant à travers la diode de roue libre (continuité de I_L).',
      'الـ MOSFET مفتوح: تتابع الوشيعة دفع التيار عبر دايود التمرير الحر.',
      'Switch OFF: inductor freewheels current through the catch diode to keep I_L continuous.'
    ),
    realApps: bi(
      'Cartes mères (12 V → 5 V / 3,3 V / 1,2 V), chargeurs USB voiture, drivers LED.',
      'اللوحات الأم، شواحن USB للسيارة، مشغلات LED.',
      'Motherboards (12 V → 5 V/3.3 V/1.2 V), car USB chargers, LED drivers.'
    ),
    mosfetShortEffect: bi(
      'DANGER : V_in passe directement sur V_out ! Peut détruire instantanément le microcontrôleur/charge 5 V.',
      'خطر شديد: يمر V_in مباشرة إلى الخرج وقد يتلف الحمل فوراً!',
      'DANGER: full V_in hits the output directly, destroying downstream 5 V/3.3 V loads.'
    ),
    diodeShortEffect: bi(
      'Court-circuit de l’entrée dès la fermeture du MOSFET → fusible sauté / MOSFET brûlé.',
      'قِصر في الدخل لحظة إغلاق MOSFET → احتراق الفيوز أو الـ MOSFET.',
      'Shorts input rail on switch ON → blows fuse or MOSFET.'
    ),
    firstCheck: bi(
      'Tester continuité entre Drain et Source du MOSFET + diode de roue libre + ESR du condensateur de sortie.',
      'افحص القِصر بين Drain و Source للـ MOSFET ودايود التمرير وESR لمكثف الخرج.',
      'Check MOSFET Drain-Source short, freewheeling diode, and output cap ESR.'
    ),
    defaults: { vin: 24, duty: 0.5, iout: 2.0, turnsRatio: 0.25, inductanceUh: 100, freqKhz: 100 },
    vinRange: [5, 48],
  },
  {
    id: 'boost',
    title: bi('Boost (Élévateur)', 'Boost (رافع للجهد)', 'Boost (Step-Up)'),
    subtitle: bi('V_out > V_in · Non isolé', 'V_out > V_in · غير معزول', 'V_out > V_in · Non-isolated'),
    isolated: false,
    formula: 'V_out = V_in / (1 − D)',
    formulaNote: bi(
      'Plus D s’approche de 1, plus V_out grimpe (en pratique limité vers D ≤ 0,85 par les pertes).',
      'كلما اقتربت D من 1 ارتفع جهد الخرج (يحد عملياً عند 0.85 بسبب الضياعات).',
      'As D approaches 1, V_out rises steeply (practically capped near D ≤ 0.85 by losses).'
    ),
    tonSummary: bi(
      'MOSFET fermé à la masse : la bobine charge directement sous V_in. La diode bloque le condensateur C qui nourrit seul la charge.',
      'الـ MOSFET مغلق للأرضي: تشحن الوشيعة مباشرة من V_in بينما يغذي المكثف الحمل وحده.',
      'Switch ON to GND: inductor charges directly from V_in while output cap alone powers the load.'
    ),
    toffSummary: bi(
      'MOSFET ouvert : V_L s’additionne à V_in ! La somme (V_in + V_L > V_out) passe par la diode et recharge C.',
      'الـ MOSFET مفتوح: ينضاف جهد الوشيعة إلى V_in ويشحن المكثف عبر الدايود.',
      'Switch OFF: inductor flyback adds to V_in, forward-biasing the diode to boost-charge C.'
    ),
    realApps: bi(
      'Étage PFC actif (325 V → 390 V), rétroéclairage LED TV, powerbanks (3,7 V → 5 V).',
      'مرحلة PFC (325→390 فولت)، إضاءة خلفية LED للتلفاز، بنوك الطاقة.',
      'Active PFC stage (325 V → 390 V), TV LED backlights, power banks (3.7 V → 5 V).'
    ),
    mosfetShortEffect: bi(
      'V_in est court-circuité à la masse via L : échauffement massif de la bobine et fusible grillé.',
      'قِصر V_in إلى الأرضي عبر الوشيعة: سخونة شديدة واحتراق الفيوز.',
      'Shorts V_in to ground through the inductor: heavy heating and blown fuse.'
    ),
    diodeShortEffect: bi(
      'Le condensateur de sortie se décharge brutalement dans le MOSFET dès sa fermeture → panne fatale.',
      'يتفرغ مكثف الخرج بعنف في الـ MOSFET عند كل نبضة → عطل فوري.',
      'Output cap dumps into the MOSFET on switch ON → instant destruction.'
    ),
    firstCheck: bi(
      'Note clé : si le contrôleur est coupé, on doit quand même retrouver V_out ≈ V_in − 0,6 V (via L et D) !',
      'ملاحظة مهمة: حتى لو توقف المتحكم يجب وجود V_out ≈ V_in − 0.6V عبر الوشيعة والدايود!',
      'Key tip: even with PWM off, V_out ≈ V_in − 0.6 V should appear through L and D.'
    ),
    defaults: { vin: 12, duty: 0.5, iout: 1.0, turnsRatio: 0.25, inductanceUh: 100, freqKhz: 100 },
    vinRange: [3, 36],
  },
  {
    id: 'buck-boost',
    title: bi('Buck-Boost (Inverseur)', 'Buck-Boost (عاكس للقطبية)', 'Buck-Boost (Inverting)'),
    subtitle: bi('Abaisse ou élève · Polarité inversée', 'يخفض أو يرفع · قطبية معكوسة', 'Step up or down · Inverted polarity'),
    isolated: false,
    formula: '|V_out| = V_in · D / (1 − D)',
    formulaNote: bi(
      'Si D < 0,5 : mode abaisseur. Si D > 0,5 : mode élévateur. Attention, la sortie est NÉGATIVE par rapport à GND !',
      'إذا D < 0.5 يخفض، وإذا D > 0.5 يرفع. انتبه: قطبية الخرج سالبة مقارنةً بالأرضي!',
      'D < 0.5 steps down; D > 0.5 steps up. Output is NEGATIVE relative to input ground.'
    ),
    tonSummary: bi(
      'MOSFET fermé : la bobine emmagasine de l’énergie sous V_in. La diode est bloquée, C soutient la charge.',
      'الـ MOSFET مغلق: تخزن الوشيعة الطاقة تحت V_in بينما يدعم المكثف الحمل.',
      'Switch ON: inductor stores energy from V_in; diode is reverse-biased while C sustains load.'
    ),
    toffSummary: bi(
      'MOSFET ouvert : le courant force le nœud de la diode en négatif pour circuler de la masse vers la charge.',
      'الـ MOSFET مفتوح: يدفع تيار الوشيعة عقدة الدايود للسالب لتغذية الحمل بجهد عكسي.',
      'Switch OFF: inductor pulls diode anode negative to force current from GND through the load.'
    ),
    realApps: bi(
      'Alimentations négatives (−5 V / −12 V pour amplis op), écrans OLED, équipements télécoms/batterie.',
      'تغذية سالبة لمضخمات العمليات، شاشات OLED، أنظمة البطاريات.',
      'Negative rails (−5 V / −12 V for op-amps), OLED bias, battery-powered equipment.'
    ),
    mosfetShortEffect: bi(
      'Court-circuit franc sur l’entrée V_in via la bobine.',
      'قِصر مباشر على دخل V_in عبر الوشيعة.',
      'Direct short across input rail via the inductor.'
    ),
    diodeShortEffect: bi(
      'Le rail négatif est ramené au rail d’entrée : destruction rapide du condensateur polarisé.',
      'يتلامس الخط السالب مع الدخل مما يتلف المكثف القطبي بسرعة.',
      'Couples negative rail back to input, rapidly damaging polarized caps.'
    ),
    firstCheck: bi(
      'Vérifier la polarité des condensateurs de sortie (son « + » est relié à la masse GND !) et l’état de la diode.',
      'تحقق من قطبية مكثف الخرج (طرفه الموجب متصل بالأرضي GND!) وسلامة الدايود.',
      'Check output cap polarity (its + terminal sits at GND!) and diode integrity.'
    ),
    defaults: { vin: 12, duty: 0.55, iout: 1.0, turnsRatio: 0.25, inductanceUh: 120, freqKhz: 80 },
    vinRange: [5, 30],
  },
  {
    id: 'flyback',
    title: bi('Flyback (Isolé HT → BT)', 'Flyback (معزول جهد عالٍ ← منخفض)', 'Flyback (Isolated Mains PSU)'),
    subtitle: bi('Primaire 325 V | Barrière 4 kV | Secondaire', 'ابتدائي 325V | عزل 4kV | ثانوي', 'Primary 325 V | 4 kV Barrier | Secondary'),
    isolated: true,
    formula: 'V_out = V_in · (N_s / N_p) · D / (1 − D)',
    formulaNote: bi(
      'Topologie reine des chargeurs et cartes TV/électroménager (< 150 W). Les points de polarité inversés (•) stockent puis restituent.',
      'الطوبولوجيا الأشهر للشواحن وأجهزة التلفاز (<150 واط). نقاط القطبية المتعاكسة تخزن ثم تفرّغ.',
      'King of phone chargers, TVs, and appliance PSUs (<150 W). Opposing transformer dots store then transfer.'
    ),
    tonSummary: bi(
      'MOSFET fermé : le courant croît dans le primaire. Grâce aux points inversés, la diode secondaire est BLOQUÉE (stockage magnétique).',
      'الـ MOSFET مغلق: يزداد التيار في الابتدائي وتبقى الدايود الثانوي مقفلاً (تخزين مغناطيسي).',
      'Switch ON: primary current ramps up; opposing winding dots keep secondary diode OFF (energy stored).'
    ),
    toffSummary: bi(
      'MOSFET ouvert : la polarité s’inverse, la diode Schottky conduit et recharge le condensateur Low-ESR. Le snubber RCD écrête la fuite !',
      'الـ MOSFET مفتوح: تنعكس القطبية ويوصل دايود شوتكي لشحن المكثف، بينما يقصّ RCD ذروة التسرّب!',
      'Switch OFF: polarity flips, Schottky conducts to charge Low-ESR cap, and RCD snubber clamps leakage spike.'
    ),
    realApps: bi(
      'Chargeurs téléphone/PC, veille TV, cartes de machines à laver, chaudières, décodeurs (< 150 W).',
      'شواحن الهواتف والحواسيب، تغذية الغسالات، أجهزة الاستقبال، التلفاز.',
      'Phone/laptop chargers, TV standby, washing machine & boiler boards, set-top boxes (<150 W).'
    ),
    mosfetShortEffect: bi(
      'Coupure fusible + souvent RG, R_CS et le contrôleur PWM détruits en cascade !',
      'احتراق الفيوز وتدمير RG و R_CS ومتحكم PWM بالتسلسل غالباً!',
      'Blows main fuse and frequently cascades into RG, R_CS, and the PWM controller IC.'
    ),
    diodeShortEffect: bi(
      'Court-circuit secondaire : le contrôleur primaire passe en mode hiccup/protection (tic-tic).',
      'قِصر في الثانوي: يدخل المتحكم الابتدائي في وضع التقطع والحماية.',
      'Secondary short triggers repeated primary overcurrent hiccup (clicking sound).'
    ),
    firstCheck: bi(
      'Tester d’abord la Schottky secondaire en court-circuit, puis le MOSFET, RG, R_CS et C_VCC avant de remettre sous tension (via ampoule série !).',
      'افحص أولاً دايود شوتكي، ثم MOSFET وRG وR_CS وC_VCC قبل التوصيل (عبر لمبة على التوالي!).',
      'Check secondary Schottky for short first, then MOSFET, RG, R_CS, and C_VCC (power via series bulb!).'
    ),
    defaults: { vin: 325, duty: 0.36, iout: 2.0, turnsRatio: 0.08, inductanceUh: 600, freqKhz: 65 },
    vinRange: [100, 400],
  },
  {
    id: 'forward',
    title: bi('Forward 1-Switch (Isolé)', 'Forward (معزول · نقل مباشر)', 'Forward (Direct Isolated)'),
    subtitle: bi('Transfert direct pendant TON · 100–300 W', 'نقل مباشر أثناء TON · 100–300 واط', 'Direct transfer during TON · 100–300 W'),
    isolated: true,
    formula: 'V_out = V_in · (N_s / N_p) · D',
    formulaNote: bi(
      'Contrairement au Flyback, les points de polarité sont dans le MÊME sens : l’énergie passe immédiatement pendant TON, lissée par une self L de sortie.',
      'بخلاف Flyback، نقاط القطبية متماثلة: تنتقل الطاقة مباشرة أثناء TON وتُنعم عبر وشيعة خرج L.',
      'Unlike Flyback, winding dots match: energy transfers during TON into a real output inductor L.'
    ),
    tonSummary: bi(
      'Q1 fermé : D1 conduit et transfère directement vers la bobine L et la charge. D2 (roue libre) est bloquée.',
      'Q1 مغلق: يوصل D1 الطاقة مباشرةً نحو الوشيعة L والحمل بينما يبقى D2 مقفلاً.',
      'Q1 ON: D1 conducts directly to output inductor L and load; freewheeling diode D2 is off.'
    ),
    toffSummary: bi(
      'Q1 ouvert : le courant de sortie continue dans L via D2 (roue libre). L’enroulement de démagnétisation (reset) vide le noyau.',
      'Q1 مفتوح: يتابع تيار الخرج مروره عبر D2 الحر، ويفرّغ ملف إعادة التمغنط قلب المحوّل.',
      'Q1 OFF: L freewheels through D2 while the reset winding demagnetizes the transformer core.'
    ),
    realApps: bi(
      'Alimentations ATX PC (entrée de gamme), chargeurs vélo/outillage 200 W, alims industrielles 24 V rail DIN.',
      'مزودات الحاسوب ATX، شواحن الدراجات الكهربائية، مزودات صناعية 24 فولت.',
      'ATX PC supplies, 200 W tool/e-bike chargers, industrial 24 V DIN-rail PSUs.'
    ),
    mosfetShortEffect: bi(
      'Saturation magnétique violente du transformateur → fusible grillé + Q1/R_CS/CI PWM détruits.',
      'إشباع مغناطيسي عنيف للمحوّل ← احتراق الفيوز وتلف Q1 و R_CS.',
      'Violent core saturation → blows fuse, Q1, R_CS, and often PWM driver.'
    ),
    diodeShortEffect: bi(
      'D1 ou D2 en court-circuit : surintensité immédiate au primaire (protection OCP ou fusible sauté).',
      'قِصر D1 أو D2 ← زيادة تيار فورية في الابتدائي وفصل الحماية أو الفيوز.',
      'Shorted D1 or D2 causes immediate primary overcurrent / hiccup or fuse failure.'
    ),
    firstCheck: bi(
      'Tester les deux diodes secondaires (D1 redressement + D2 roue libre), puis Q1 et la diode de démagnétisation primaire.',
      'افحص الدايودين الثانويين (D1 و D2) ثم Q1 ودايود تفريغ النواة الابتدائي.',
      'Check both secondary diodes (D1 & D2), then Q1 and the primary reset diode.'
    ),
    defaults: { vin: 325, duty: 0.35, iout: 4.0, turnsRatio: 0.14, inductanceUh: 120, freqKhz: 80 },
    vinRange: [150, 420],
  },
  {
    id: 'half-bridge',
    title: bi('Half-Bridge / LLC (Résonant)', 'Half-Bridge / LLC (رنيني)', 'Half-Bridge / LLC Resonant'),
    subtitle: bi('2 MOSFET en demi-pont · 150–1000 W', 'ترانزستوران بنصف جسر · 150–1000 واط', 'Dual MOSFET half-bridge · 150–1000 W'),
    isolated: true,
    formula: 'V_out ≈ (V_in / 2) · (N_s / N_p)',
    formulaNote: bi(
      'Deux MOSFET (Q1 haut / Q2 bas) attaquent un réservoir résonant (C_r + L_r) à 50 % fixe : la régulation se fait par la FRÉQUENCE (rendement > 93 % !).',
      'يعمل ترانزستوران بالتناوب على دائرة رنين (L_r و C_r) بنسبة 50% ويتم التنظيم بتغيير التردد (كفاءة > 93%).',
      'High/low MOSFETs drive a resonant tank (Lr+Cr) at ~50% duty; frequency regulates V_out (>93% efficiency!).'
    ),
    tonSummary: bi(
      'Q1 haut fermé (Q2 ouvert) : demi-alternance positive dans le circuit résonant L_r-C_r → redressement haut D1.',
      'Q1 العلوي مغلق: نصف موجة موجبة في دارة الرنين ← تقويم عبر D1.',
      'High-side Q1 ON: positive resonant pulse excites Lr-Cr and drives secondary rectifier D1.'
    ),
    toffSummary: bi(
      'Q2 bas fermé (Q1 ouvert) : demi-alternance négative symétrique → redressement bas D2 (commutation douce ZVS !).',
      'Q2 السفلي مغلق: نصف موجة سالبة متناظرة ← تقويم عبر D2 (تبديل ناعم ZVS!).',
      'Low-side Q2 ON: symmetric negative resonant half-cycle drives secondary rectifier D2 (soft ZVS!).'
    ),
    realApps: bi(
      'Alimentations TV LED grand format, ATX 80+ Gold, chargeurs PC portables 100–240 W, amplis classe D.',
      'مزودات التلفاز الكبيرة، حواسيب 80+ Gold، شواحن اللابتوب العالية القدرة.',
      'Large LED TV PSUs, 80+ Gold ATX, 100–240 W laptop bricks, Class-D audio rails.'
    ),
    mosfetShortEffect: bi(
      'Si Q1 et Q2 conduisent ensemble (shoot-through) : court-circuit direct 390 V → explosion fusible + 2 MOSFET + driver !',
      'قِصر مباشر بين +390V والأرضي (Shoot-through) ← تلف الفيوز والترانزستورين معاً!',
      'Deadly shoot-through directly across 390 V bus → destroys fuse, both FETs, and driver.'
    ),
    diodeShortEffect: bi(
      'Déséquilibre secondaire et surintensité résonante : le CI LLC coupe instantanément en protection.',
      'خلل في التقويم الثانوي وتيار زائد في الرنين ← فصل فوري للحماية.',
      'Secondary imbalance triggers overcurrent latch protection in the LLC controller.'
    ),
    firstCheck: bi(
      'TOUJOURS remplacer Q1 et Q2 par paire + vérifier leurs résistances RG/RGS et le condensateur bootstrap avant essai.',
      'استبدل Q1 و Q2 معاً دائماً وافحص RG/RGS ومكثف bootstrap.',
      'Always replace Q1 & Q2 as a matched pair and check both RG/RGS sets plus bootstrap cap.'
    ),
    defaults: { vin: 390, duty: 0.5, iout: 5.0, turnsRatio: 0.08, inductanceUh: 180, freqKhz: 100 },
    vinRange: [200, 420],
  },
  {
    id: 'pfc',
    title: bi('Boost PFC Actif (390 V DC)', 'Boost PFC فعّال (390 فولت)', 'Active Boost PFC (390 V DC)'),
    subtitle: bi('Redressement sinusoïdal · cos φ ≈ 0,99', 'تصحيح معامل القدرة · cos φ ≈ 0.99', 'Sinusoidal current shaping · PF ≈ 0.99'),
    isolated: false,
    formula: 'V_bulk ≈ 385 – 400 V DC',
    formulaNote: bi(
      'S’intercale entre le pont redresseur et le condensateur bulk 450 V : il force le courant à suivre la tension secteur et élève le rail à ~390 V.',
      'يُوضع بين الجسر والمكثف الرئيسي 450V: يجعل التيار مطابقاً لموجة الجهد ويرفع المستمر إلى ~390V.',
      'Sits between bridge rectifier and 450 V bulk cap: shapes input current into a sine wave and boosts bus to ~390 V.'
    ),
    tonSummary: bi(
      'Q1 fermé : la grosse bobine PFC charge sous la tension secteur redressée |230 sin(ωt)|.',
      'Q1 مغلق: تشحن وشيعة PFC من الجهد المتناوب المقوّم.',
      'Q1 ON: PFC boost choke stores energy from the rectified mains waveform.'
    ),
    toffSummary: bi(
      'Q1 ouvert : la bobine force la diode rapide (boost SiC/ultrafast) à élever le condensateur 450 V jusqu’à 390 V DC.',
      'Q1 مفتوح: تفرّغ الوشيعة عبر الدايود السريع لرفع المكثف الرئيسي إلى ~390V مستمر.',
      'Q1 OFF: inductor discharges through ultrafast/SiC diode to regulate the 450 V bulk cap at ~390 V DC.'
    ),
    realApps: bi(
      'Présent dans presque toutes les alimentations > 75 W : TV modernes, ATX PC, climatiseurs Inverter, chargeurs VE.',
      'موجود في معظم المزودات >75 واط: تلفاز حديث، ATX، مكيفات Inverter.',
      'Required in most PSUs >75 W: modern TVs, ATX supplies, Inverter A/Cs, EV chargers.'
    ),
    mosfetShortEffect: bi(
      'Court-circuit direct du secteur redressé via L_PFC : fusible sauté + diode PFC et pont parfois détruits.',
      'قِصر مباشر على الشبكة المقوّمة عبر الملف ← احتراق الفيوز وربما الجسر.',
      'Shorts rectified mains through L_PFC → blows main fuse, often damaging bridge/diode.'
    ),
    diodeShortEffect: bi(
      'Le gros condensateur 450 V se décharge brutalement dans Q1 → panne catastrophique du MOSFET PFC.',
      'يتفرغ مكثف 450V بعنف في Q1 ← تلف فوري للـ MOSFET.',
      '450 V bulk cap dumps straight through Q1 → catastrophic MOSFET failure.'
    ),
    firstCheck: bi(
      'Mesurer la tension sur le condensateur 450 V : ~325 V = PFC éteint (veille ou panne) ; ~390 V = PFC ACTIF et OK !',
      'قِس المكثف الرئيسي 450V: ~325V تعني PFC متوقف، بينما ~390V تعني أنه يعمل بنجاح!',
      'Read the 450 V bulk cap: ~325 V = PFC OFF (standby or fault); ~390 V = PFC RUNNING!'
    ),
    defaults: { vin: 325, duty: 0.17, iout: 1.2, turnsRatio: 1, inductanceUh: 350, freqKhz: 65 },
    vinRange: [120, 340],
  },
];

export const SMPS_FAULT_GUIDE: SmpsFaultGuideItem[] = [
  {
    id: 'fuse_blown',
    symptom: bi('Fusible sauté / noirci immédiatement', 'الفيوز محترق / مسوّد فوراً', 'Fuse blows immediately / blackened'),
    severity: 'danger',
    probableParts: ['MOV', 'Pont de diodes', 'MOSFET HT', 'CX1 / NTC'],
    checks: [
      bi('Court-circuit franc sur le primaire ! Ne JAMAIS remplacer le fusible sans trouver le coupable.', 'قِصر مباشر في الابتدائي! لا تستبدل الفيوز أبداً قبل كشف السبب.', 'Hard primary short! Never replace the fuse before finding the shorted part.'),
      bi('Tester dans l’ordre : varistance MOV (explosée/en court-circuit) → pont redresseur → Drain-Source du MOSFET → NTC fissurée.', 'افحص بالترتيب: الفاريستور MOV → جسر التقويم → MOSFET (D-S) → NTC.', 'Test in order: MOV varistor → bridge rectifier → MOSFET D-S → cracked NTC.'),
      bi('Si MOSFET en court-circuit : contrôler IMPÉRATIVEMENT RG, R_CS et le CI PWM avant tout essai.', 'عند قِصر MOSFET افحص وجوباً RG و R_CS ومتحكم PWM.', 'If MOSFET is shorted, ALWAYS check RG, R_CS, and PWM IC too.'),
    ],
    benchTip: bi(
      'Astuce atelier : remplacer temporairement le fusible par une ampoule halogène 230 V / 60 W en série. Si elle reste allumée fort → court-circuit toujours présent !',
      'خدعة الورشة: ضع لمبة هالوجين 230V / 60W مؤقتاً بدل الفيوز. إذا بقيت مضاءة بشدة فالقِصر لا يزال موجوداً!',
      'Bench trick: substitute a 230 V / 60 W incandescent lamp in series. Stays bright = short still present.'
    ),
  },
  {
    id: 'dead_zero',
    symptom: bi('0 V en sortie, fusible intact', '0 فولت في الخرج والفيوز سليم', '0 V output, fuse intact'),
    severity: 'warn',
    probableParts: ['NTC', 'R_startup', 'C_VCC', 'RG', 'R_CS'],
    checks: [
      bi('Mesurer le gros condensateur bulk HT : y a-t-il ~325 V DC ? Si 0 V → vérifier piste AC, filtre EMI et NTC coupée.', 'قِس المكثف الرئيسي: هل يوجد ~325 فولت؟ إذا 0 فولت افحص مسار AC والـ NTC.', 'Check bulk cap for ~325 V DC. If 0 V, trace AC path, EMI filter, and NTC.'),
      bi('Si ~325 V présents : mesurer VCC du contrôleur PWM (masse primaire !). Si 0 V → résistance de démarrage coupée ou CI en court-circuit.', 'إذا وُجد 325 فولت قِس VCC للمتحكم (على الأرضي الابتدائي). إذا 0V → مقاومة البدء أو تلف المتحكم.', 'If 325 V present, read PWM IC VCC (primary GND!). 0 V = open startup resistor or shorted IC.'),
      bi('Tester côté secondaire : une diode Schottky en court-circuit bloque parfois tout le primaire en silence.', 'افحص الثانوي: قِصر دايود شوتكي قد يوقف الابتدائي بالكامل بصمت.', 'Check secondary for a shorted Schottky diode clamping the supply silently.'),
    ],
    benchTip: bi(
      'Toujours valider les deux masses séparément : GND primaire (−325 V) et GND secondaire (0 V isolé).',
      'انتبه للقياس على الأرضي الصحيح: أرضي الابتدائي ساخن وأرضي الثانوي معزول.',
      'Always reference measurements to the correct ground: HOT primary vs isolated secondary.'
    ),
  },
  {
    id: 'hiccup',
    symptom: bi('Tension qui pulse / « tic-tic-tic » (hiccup)', 'جهد متقطع / صوت «تكتكة» (Hiccup)', 'Pulsing output / ticking (hiccup)'),
    severity: 'warn',
    probableParts: ['C_VCC', 'Schottky sec.', 'C_OUT Low-ESR', 'R_CS'],
    checks: [
      bi('Remplacer systématiquement le petit condensateur C_VCC (10–47 µF / 50 V) près du contrôleur PWM.', 'استبدل مباشرةً المكثف الصغير C_VCC قرب متحكم PWM.', 'Replace the small C_VCC capacitor (10–47 µF / 50 V) next to the PWM IC first.'),
      bi('Tester la diode Schottky secondaire et vérifier qu’il n’y a pas de court-circuit sur la charge aval.', 'افحص دايود شوتكي وتأكد من عدم وجود قِصر في الحمل.', 'Check secondary Schottky and downstream rail resistance for shorts.'),
      bi('Vérifier si R_CS a dérivé à la hausse (ex. 1,5 Ω au lieu de 0,22 Ω) : faux déclenchement surintensité.', 'تأكد أن قيمة R_CS لم ترتفع مما يفعّل الحماية خطأً.', 'Verify R_CS hasn’t drifted high, falsely tripping overcurrent protection.'),
    ],
    benchTip: bi(
      'C’est le symptôme classique d’une alim qui essaie de démarrer, détecte une anomalie (UVLO ou OCP), coupe et recommence.',
      'العرض الكلاسيكي لوحدة تحاول الإقلاع، تكتشف خطأً، تفصل ثم تعيد المحاولة.',
      'Classic signature of a PSU starting, tripping UVLO or OCP, shutting down, and retrying.'
    ),
  },
  {
    id: 'wrong_vout',
    symptom: bi('Tension trop haute ou trop basse', 'جهد خرج مرتفع جداً أو منخفض جداً', 'Output voltage too high or too low'),
    severity: 'danger',
    probableParts: ['TL431', 'PC817', 'R_H / R_L', 'Bulk HT'],
    checks: [
      bi('Mesurer la broche REF du TL431 : doit valoir 2,50 V en régulation normale.', 'قِس جهد طرف REF في TL431: يجب أن يساوي 2.50 فولت عند التنظيم السليم.', 'Check TL431 REF pin: should sit right at 2.50 V when regulated.'),
      bi('Si V_out trop haute : boucle ouverte ! Vérifier R_H, TL431 et la LED/transistor du PC817.', 'إذا كان الخرج مرتفعاً: حلقة مفتوحة! افحص R_H و TL431 و PC817.', 'Too high = open feedback loop! Test R_H, TL431, and PC817 optocoupler.'),
      bi('Si V_out faible et instable en charge : bulk HT sec ou condensateurs de sortie Low-ESR gonflés.', 'إذا كان منخفضاً ويهبط بالتحميل: المكثف الرئيسي أو مكثفات الخرج جافة.', 'Low & sagging under load = dry bulk cap or high-ESR output caps.'),
    ],
    benchTip: bi(
      'Débrancher la carte mère / charge sensible tant que V_out n’est pas revenu à sa valeur exacte !',
      'افصل اللوحة الأم أو الحمل الحساس حتى يعود جهد الخرج لقيمته الصحيحة!',
      'Keep expensive downstream boards disconnected until V_out regulates accurately.'
    ),
  },
  {
    id: 'blows_again',
    symptom: bi('Le MOSFET neuf claque à nouveau aussitôt', 'الـ MOSFET الجديد يحترق فوراً من جديد', 'New MOSFET blows immediately again'),
    severity: 'danger',
    probableParts: ['Snubber RCD', 'RG / RGS', 'R_CS', 'CI PWM'],
    checks: [
      bi('Vérifier les 3 composants du snubber RCD primaire (UF4007, R_snub 2 W, C_snub 1 kV).', 'افحص العناصر الثلاثة في Snubber RCD الابتدائي (UF4007, R, C).', 'Test all 3 primary RCD snubber parts (UF4007, R_snub, 1 kV C_snub).'),
      bi('Contrôler R_GS (10 kΩ), R_G (10–47 Ω) et R_CS (< 1 Ω) — et remplacer le contrôleur PWM si D→G avait claqué.', 'تحقق من R_GS و R_G و R_CS واستبدل متحكم PWM إذا حدث قِصر D→G.', 'Verify R_GS, R_G, R_CS — and replace the PWM IC if the old MOSFET shorted D→G.'),
      bi('Vérifier qu’il n’y a pas de spires en court-circuit sur le transformateur.', 'تأكد من عدم وجود قِصر داخلي في لفّات المحوّل.', 'Rule out shorted primary windings on the transformer (ring/inductance test).'),
    ],
    benchTip: bi(
      'Utiliser toujours une ampoule série lors du premier redémarrage après remplacement MOSFET.',
      'استخدم دائماً لمبة على التوالي عند أول تشغيل بعد استبدال الـ MOSFET.',
      'Always power through a series incandescent lamp on first test after MOSFET replacement.'
    ),
  },
  {
    id: 'ripple_heat',
    symptom: bi('Bruit / sifflement / condensateurs très chauds', 'صفير / تشويش / سخونة شديدة في المكثفات', 'Whine / noise / hot capacitors'),
    severity: 'info',
    probableParts: ['C_OUT Low-ESR', 'Snubber RC sec.', 'CX1 X2'],
    checks: [
      bi('Inspecter et mesurer l’ESR de tous les électrolytiques secondaires (remplacer par 105 °C Low-ESR).', 'افحص ESR لكل المكثفات الكيميائية الثانوية واستبدل التالف بـ 105°م Low-ESR.', 'Check ESR on all secondary electrolytics (replace with 105 °C Low-ESR).'),
      bi('Contrôler le snubber RC en parallèle de la Schottky (C_s en fuite fait chauffer R_s).', 'افحص الـ Snubber RC بالتوازي مع دايود شوتكي.', 'Verify secondary RC snubber across Schottky diode.'),
      bi('Si sifflement audible uniquement en veille : souvent C_VCC fatigué ou boucle feedback instable.', 'الصفير وقت السكون سببه غالباً جفاف C_VCC أو عدم استقرار التغذية العكسية.', 'Standby whine often stems from dry C_VCC or marginally stable feedback.'),
    ],
    benchTip: bi(
      'Si un condensateur est gonflé dans un banc de 2 ou 3 en parallèle, remplacer TOUT le groupe ensemble.',
      'إذا انتفخ مكثف واحد ضمن مجموعة متوازية استبدل المجموعة كلها معاً.',
      'When one cap in a parallel bank bulges, replace the whole matched bank.'
    ),
  },
];

export const SMPS_COMPARE_TABLE: SmpsCompareRow[] = [
  {
    ref: 'RT1',
    name: bi('NTC d’appel', 'NTC للاندفاع', 'Inrush NTC'),
    kind: 'NTC',
    typicalRange: '5 – 10 Ω',
    powerOrVoltage: '2 – 5 A',
    packageStyle: bi('Disque noir Ø10–15 mm', 'قرص أسود', 'Black disc'),
    side: 'primary',
    inCircuitTest: bi('Ohmmètre à froid : 5–10 Ω', 'أوم باردة: 5–10 Ω', 'Cold Ω: 5–10 Ω'),
    commonTrap: bi('Ne pas confondre avec une MOV (bleue/rouge, OL à froid).', 'لا تخلطها مع الفاريستور MOV (يقرأ OL).', 'Not a MOV varistor (MOV reads OL).'),
  },
  {
    ref: 'CX1',
    name: bi('Condensateur X2 EMI', 'مكثف X2', 'X2 EMI Cap'),
    kind: 'C',
    typicalRange: '0,1 – 0,47 µF',
    powerOrVoltage: '275 / 310 VAC',
    packageStyle: bi('Boîtier jaune/gris marqué X2', 'علبة صفراء X2', 'Yellow/grey X2 box'),
    side: 'primary',
    inCircuitTest: bi('Capacimètre (déchargé)', 'مقياس السعة بعد التفريغ', 'Cap meter (discharged)'),
    commonTrap: bi('Ne jamais remplacer par un condensateur film ordinaire.', 'لا يُستبدل بمكثف عادي.', 'Must be certified safety class X2.'),
  },
  {
    ref: 'R_BLEED',
    name: bi('Bleeder (décharge)', 'مقاومة التفريغ', 'Bleeder R'),
    kind: 'R',
    typicalRange: '330 kΩ – 1 MΩ',
    powerOrVoltage: '½ W (HV)',
    packageStyle: bi('Axiale ou 2 CMS en série', 'محورية أو اثنتان CMS', 'Axial or 2× SMD'),
    side: 'primary',
    inCircuitTest: bi('Ohmmètre (bulk déchargé)', 'أوم بعد التفريغ', 'Ω after discharge'),
    commonTrap: bi('C’est une RÉSISTANCE, pas un condensateur.', 'هي مقاومة وليست مكثفاً.', 'It is a RESISTOR, not a cap.'),
  },
  {
    ref: 'C_BULK',
    name: bi('Bulk HT 400 V', 'المكثف الرئيسي', 'Bulk HV Cap'),
    kind: 'C',
    typicalRange: '47 – 150 µF',
    powerOrVoltage: '400 – 450 VDC',
    packageStyle: bi('Gros cylindre 105 °C', 'أسطوانة كبيرة 105°م', 'Large 105 °C can'),
    side: 'primary',
    inCircuitTest: bi('ESR + capacité (après décharge)', 'ESR والسعة بعد التفريغ', 'ESR + C (discharged!)'),
    commonTrap: bi('Reste chargé à 325 V après débranchement.', 'يبقى مشحوناً بـ 325V!', 'Holds lethal 325 V when unplugged.'),
  },
  {
    ref: 'RG',
    name: bi('Résistance Gate', 'مقاومة البوابة', 'Gate R'),
    kind: 'R',
    typicalRange: '10 – 47 Ω',
    powerOrVoltage: '¼ – ½ W',
    packageStyle: bi('CMS (100/220/470) près de G', 'CMS ملاصقة لـ G', 'SMD near Gate pin'),
    side: 'primary',
    inCircuitTest: bi('Ohmmètre PWM→G', 'أوم بين PWM و G', 'Ω from PWM OUT to G'),
    commonTrap: bi('Mesurée en Ω, JAMAIS en nF ! Grille souvent avec le MOSFET.', 'تقاس بالأوم وليست nF!', 'In Ω, NEVER nF! Often dies with FET.'),
  },
  {
    ref: 'RGS',
    name: bi('Pull-Down grille', 'سحب البوابة للأسفل', 'Gate Pull-Down'),
    kind: 'R',
    typicalRange: '10 – 47 kΩ',
    powerOrVoltage: '¼ W',
    packageStyle: bi('CMS (103/473) entre G et S', 'CMS بين G و S', 'SMD across G-S'),
    side: 'primary',
    inCircuitTest: bi('Ohmmètre G↔S', 'أوم بين G و S', 'Ω between G and S'),
    commonTrap: bi('Protège la grille quand le CI PWM est coupé.', 'تمنع الانقداح العشوائي.', 'Prevents floating gate turn-on.'),
  },
  {
    ref: 'RCS',
    name: bi('Shunt / Current Sense', 'مقاومة الشنت', 'Shunt / Sense R'),
    kind: 'R',
    typicalRange: '0,1 – 0,68 Ω',
    powerOrVoltage: '1 – 2 W',
    packageStyle: bi('Grosse résistance (R10–R47)', 'مقاومة قدرة منخفضة', 'Power low-ohm (R10–R47)'),
    side: 'primary',
    inCircuitTest: bi('Ohmmètre (soustraire les pointes)', 'اطرح مقاومة الأسلاك', 'Ω (subtract probe leads)'),
    commonTrap: bi('Baisser sa valeur désactive la protection surintensité.', 'تقليلها يلغي الحماية!', 'Lowering R disables OCP!'),
  },
  {
    ref: 'RCD',
    name: bi('Snubber RCD prim.', 'خمّد RCD الابتدائي', 'Primary RCD'),
    kind: 'RCD',
    typicalRange: '47 kΩ · 1 nF · UF4007',
    powerOrVoltage: '2 W · 1 kV',
    packageStyle: bi('R 2 W + C bleu 1 kV + diode rapide', 'مقاومة 2W + مكثف 1kV + دايود', '2 W R + 1 kV C + fast D'),
    side: 'primary',
    inCircuitTest: bi('Diode ~0,5 V, R, C', 'فحص الدايود والمقاومة', 'Test fast D, R, and C'),
    commonTrap: bi('Ne jamais remplacer UF4007 par 1N4007 lente.', 'ممنوع استبدال UF4007 بـ 1N4007.', 'Never use slow 1N4007 here.'),
  },
  {
    ref: 'RS/CS',
    name: bi('Snubber Schottky', 'خمّد شوتكي', 'Schottky Snubber'),
    kind: 'RCD',
    typicalRange: '10–22 Ω · 1–4,7 nF',
    powerOrVoltage: '½ W · 50–100 V',
    packageStyle: bi('Petit RC en // de la diode', 'RC صغير بالتوازي', 'Small RC across diode'),
    side: 'secondary',
    inCircuitTest: bi('C non court-circuité, R non brûlée', 'فحص عدم قِصر المكثف', 'Check C not shorted'),
    commonTrap: bi('Sur 24–48 V, C doit tenir 100–250 V.', 'على 24–48V استخدم 100–250V.', 'Use 100–250 V cap on 24–48 V rails.'),
  },
  {
    ref: 'COUT',
    name: bi('Filtre Low-ESR', 'مكثف الخرج Low-ESR', 'Low-ESR Out Cap'),
    kind: 'C',
    typicalRange: '470 – 2200 µF',
    powerOrVoltage: '16 – 25 V (105 °C)',
    packageStyle: bi('Électrolytique Low-ESR', 'كيميائي Low-ESR', 'Low-ESR electrolytic'),
    side: 'secondary',
    inCircuitTest: bi('ESR-mètre (< 0,15 Ω)', 'مقياس ESR', 'ESR meter (< 0.15 Ω)'),
    commonTrap: bi('Un condo peut sembler plat mais avoir un ESR de 2 Ω.', 'قد يبدو سليماً رغم ارتفاع ESR.', 'Can look flat yet have terrible ESR.'),
  },
  {
    ref: 'CVCC',
    name: bi('Découplage VCC CI', 'مكثف VCC للمتحكم', 'PWM VCC Cap'),
    kind: 'C',
    typicalRange: '10–47 µF + 100 nF',
    powerOrVoltage: '25 – 50 V',
    packageStyle: bi('Petit élec. + céramique collé au CI', 'صغير ملاصق للمتحكم', 'Small cap right at IC'),
    side: 'primary',
    inCircuitTest: bi('ESR + tension VCC stable', 'استقرار جهد VCC', 'ESR + steady VCC voltage'),
    commonTrap: bi('Se trouve côté PRIMAIRE (cause #1 du hiccup).', 'في الابتدائي (سبب التقطع الأول).', 'Primary side (#1 hiccup cause).'),
  },
  {
    ref: 'FB',
    name: bi('RH/RL + TL431 + PC817', 'تغذية عكسية TL431', 'Feedback Loop'),
    kind: 'IC',
    typicalRange: 'V_ref = 2,50 V',
    powerOrVoltage: 'Isolement 4 kV',
    packageStyle: bi('2 R 1 % + TO-92 + DIP-4', 'مقاومتان + TL431 + PC817', '2× 1% R + TO-92 + DIP-4'),
    side: 'isolation',
    inCircuitTest: bi('V_REF ≈ 2,50 V sur TL431', 'قياس 2.50 فولت على REF', 'Check REF = 2.50 V'),
    commonTrap: bi('PC817 chevauche la fente : 1-2 BT, 3-4 HT.', 'PC817 بين البارد والساخن.', 'Pins 1–2 cold, 3–4 HOT.'),
  },
  {
    ref: 'MOV1',
    name: bi('Varistance MOV', 'فاريستور MOV', 'MOV Varistor'),
    kind: 'MOV',
    typicalRange: '14D471K (OL à froid)',
    powerOrVoltage: '275 – 300 VAC',
    packageStyle: bi('Disque bleu/jaune épais', 'قرص أزرق/أصفر سميك', 'Thick blue/yellow disc'),
    side: 'primary',
    inCircuitTest: bi('Ohmmètre : doit lire OL', 'يجب أن يقرأ OL', 'Unplugged Ω: OL'),
    commonTrap: bi('Explosée/en court-circuit après orage (à distinguer de la NTC).', 'ينفجر بعد صاعقة؛ لا تخلطه بـ NTC.', 'Blows after surges (don’t confuse with NTC).'),
  },
  {
    ref: 'LF1 / CY1',
    name: bi('Filtre mode commun + Y1', 'مرشح EMI ومكثف Y1', 'CM Choke + Y1 Cap'),
    kind: 'EMI',
    typicalRange: '10–30 mH · 1–2,2 nF',
    powerOrVoltage: '250–400 VAC (Y1)',
    packageStyle: bi('Tore double bobinage + disque bleu Y1', 'حلقة ملفين + قرص أزرق Y1', 'Dual-wound toroid + Y1'),
    side: 'isolation',
    inCircuitTest: bi('Continuité L/N < 2 Ω · Y1 OL', 'استمرارية الملفين <2 Ω', 'Windings < 2 Ω · Y1 OL'),
    commonTrap: bi('Remplacer Y1 uniquement par un condo certifié Y1 (fail-open).', 'يُستبدل بـ Y1 فقط للأمان.', 'Only replace with safety-rated Y1.'),
  },
  {
    ref: 'R_START',
    name: bi('Résistance de démarrage', 'مقاومة الإقلاع', 'Startup Resistor'),
    kind: 'R',
    typicalRange: '100 kΩ – 1 MΩ',
    powerOrVoltage: '1 – 2 W (HV)',
    packageStyle: bi('Axiale ou 2–3 CMS en série', 'محورية أو عدة CMS متتالية', 'Axial or 2–3× SMD series'),
    side: 'primary',
    inCircuitTest: bi('Ohmmètre (325 V déchargé !)', 'أوم بعد التفريغ التام', 'Ω (bulk discharged!)'),
    commonTrap: bi('Si coupée : 325 V présents mais VCC PWM = 0 V.', 'إذا انقطعت يبقى VCC = 0V.', 'Open = 325 V OK but PWM VCC = 0 V.'),
  },
];

// Compact chapter descriptors so home progress/search integrate cleanly with the rest of the app.
export const SMPS_GUIDE_CHAPTERS: ChapterDef[] = [
  {
    id: 1,
    slug: 'smps-roles-input',
    pageRef: 'SMPS · 01',
    title: bi('Entrée, X2, NTC, Bleeder & Bulk', 'الدخل و X2 و NTC والتفريغ والـ Bulk', 'Input, X2, NTC, Bleeder & Bulk'),
    subtitle: bi('Côté primaire 325 V', 'جهة الابتدائي 325V', '325 V primary side'),
    analogyTitle: bi('Sas de sécurité', 'بوابة الأمان', 'Safety airlock'),
    analogyText: bi('Protège la prise, absorbe le courant d’appel et vide le réservoir après arrêt.', 'يحمي المأخذ ويمتص الاندفاع ويفرغ المكثف.', 'Protects mains, tames surge, discharges bulk energy.'),
    theory: [bi('NTC, X2, Bleeder (R!) et condensateur bulk HT 400 V expliqués en live.', 'شرح حي لكل من NTC و X2 و Bleeder و Bulk.', 'Live breakdown of NTC, X2, bleeder R, and 400 V bulk cap.')],
    formula: 'τ = R · C',
    formulaVars: [],
    examples: [],
    prediction: {
      question: bi('Quelle est la nature réelle d’une Bleeder ?', 'ما طبيعة عنصر Bleeder؟', 'What is a bleeder component?'),
      options: [bi('Une résistance haute valeur (330 kΩ–1 MΩ)', 'مقاومة عالية القيمة', 'High-value resistor (330 kΩ–1 MΩ)'), bi('Un condensateur 10 nF', 'مكثف 10 nF', '10 nF capacitor')],
      correctIndex: 0,
      explanation: bi('Elle décharge le condensateur bulk 325 V après débranchement.', 'تفرغ المكثف الرئيسي بعد الفصل.', 'It discharges the 325 V bulk cap when unplugged.'),
    },
    teacherNote: bi('Toujours vérifier le 325 V au voltmètre avant toute intervention.', 'قِس جهد المكثف دائماً قبل اللمس.', 'Always verify bulk voltage before touching.'),
  },
  {
    id: 2,
    slug: 'smps-roles-switch-snubber',
    pageRef: 'SMPS · 02',
    title: bi('Gate, Pull-Down, Shunt & Snubbers', 'البوابة والسحب والشنت والخمّد', 'Gate, Pull-Down, Shunt & Snubbers'),
    subtitle: bi('Protéger et piloter le MOSFET', 'حماية وقيادة الـ MOSFET', 'Drive & protect the MOSFET'),
    analogyTitle: bi('Frein & airbag du découpage', 'فرامل ووسادة أمان التبديل', 'Switching brake & airbag'),
    analogyText: bi('RG dose la vitesse, RGS empêche l’allumage parasite, RCS surveille le courant, RCD écrête la pointe.', 'RG تضبط السرعة و RGS تمنع الفتح العشوائي و RCS تقيس التيار و RCD تقص الذروة.', 'RG damps edges, RGS holds off, RCS senses current, RCD clamps spikes.'),
    theory: [bi('Montages vivants interactifs avec simulation de panne pour chaque résistance et snubber.', 'دارات حية مع محاكاة الأعطال لكل مقاومة وخمّد.', 'Interactive live rigs with fault injection for every resistor and snubber.')],
    formula: 'V_CS = R_CS · I_D',
    formulaVars: [],
    examples: [],
    prediction: {
      question: bi('Quelle unité correspond à une résistance de Gate ?', 'ما وحدة مقاومة البوابة؟', 'What unit is a Gate resistor?'),
      options: [bi('Ohms (10 Ω–47 Ω)', 'أوم (10–47 Ω)', 'Ohms (10 Ω–47 Ω)'), bi('Nanofarads (10 nF)', 'نانوفاراد', 'Nanofarads (10 nF)')],
      correctIndex: 0,
      explanation: bi('RG se mesure toujours en ohms (typiquement 10 Ω à 47 Ω).', 'تقاس دائماً بالأوم.', 'RG is always measured in ohms (typically 10–47 Ω).'),
    },
    teacherNote: bi('Un MOSFET brûlé exige de contrôler RG, RGS, RCS et le snubber RCD.', 'عند احتراق MOSFET افحص RG و RGS و RCS و RCD.', 'After a dead MOSFET, always check RG, RGS, RCS, and RCD.'),
  },
  {
    id: 3,
    slug: 'smps-topologies',
    pageRef: 'SMPS · 03',
    title: bi('Topologies : Buck, Boost, Buck-Boost & Flyback', 'الطوبولوجيات: Buck و Boost و Buck-Boost و Flyback', 'Topologies: Buck, Boost, Buck-Boost & Flyback'),
    subtitle: bi('Schémas vivants TON/TOFF + oscillogrammes', 'مخططات حية TON/TOFF + موجات', 'Live TON/TOFF schematics & scope'),
    analogyTitle: bi('Boîte de vitesses de la tension', 'علبة سرعة للجهد', 'Voltage gearbox'),
    analogyText: bi('Abaisser, élever, inverser ou isoler selon la façon dont la bobine est connectée.', 'خفض أو رفع أو عكس أو عزل حسب ربط الوشيعة.', 'Step down, step up, invert, or isolate by rearranging the inductor.'),
    theory: [bi('Animation en direct des boucles de courant TON et TOFF avec curseurs et oscillogrammes.', 'تحريك حي لمسارات التيار TON و TOFF مع منحنيات.', 'Live animated TON/TOFF current loops with sliders and dual scope traces.')],
    formula: 'V_out = D · V_in',
    formulaVars: [],
    examples: [],
    prediction: {
      question: bi('Quelle topologie assure l’isolement galvanique secteur ?', 'أي طوبولوجيا توفر العزل؟', 'Which topology provides mains isolation?'),
      options: [bi('Flyback', 'Flyback', 'Flyback'), bi('Buck simple', 'Buck البسيط', 'Simple Buck')],
      correctIndex: 0,
      explanation: bi('Le transformateur couplé et l’optocoupleur séparent primaire et secondaire.', 'المحوّل والمقرنة الضوئية يفصلان الابتدائي عن الثانوي.', 'Coupled windings plus optocoupler isolate primary from secondary.'),
    },
    teacherNote: bi('Maîtriser TON/TOFF rend le diagnostic de n’importe quelle alimentation évident.', 'فهم TON/TOFF يجعل تتبع أي عطل سهلاً.', 'Mastering TON/TOFF makes any PSU readable.'),
  },
  {
    id: 4,
    slug: 'smps-troubleshooting-memo',
    pageRef: 'SMPS · 04',
    title: bi('Mémo dépannage réel & tableau repère', 'مذكرة التشخيص العملي وجدول التمييز', 'Real Bench Troubleshooting Memo'),
    subtitle: bi('Arbre de pannes & sécurité HT', 'دليل الأعطال والسلامة', 'Fault tree & HV safety'),
    analogyTitle: bi('Carnet de chevet du dépanneur', 'دفتر المصلّح اليومي', 'Bench pocket reference'),
    analogyText: bi('Partir du symptôme réel (fusible, 0 V, hiccup, surtension) pour tester dans le bon ordre.', 'الانطلاق من العَرَض الحقيقي للفحص بالترتيب الصحيح.', 'Start from the real symptom and test in logical order.'),
    theory: [bi('6 pannes classiques, tableau comparatif R/C/Snubber et protocole décharge 325 V.', '6 أعطال شائعة، جدول مقارنة، وبروتوكول التفريغ.', '6 classic faults, ID comparison table, and 325 V discharge safety.')],
    formula: 'V_out = 2,5 · (1 + R_H/R_L)',
    formulaVars: [],
    examples: [],
    prediction: {
      question: bi('Comment décharger un condensateur 400 V en sécurité ?', 'كيف نفرغ مكثف 400 فولت بأمان؟', 'How to safely discharge a 400 V bulk cap?'),
      options: [bi('Via résistance 1–10 kΩ 5 W ou ampoule', 'بمقاومة 1–10 kΩ (5W) أو لمبة', 'Through a 1–10 kΩ 5 W resistor or bulb'), bi('Avec un tournevis', 'بمفك براغي', 'Short with a screwdriver')],
      correctIndex: 0,
      explanation: bi('Un tournevis provoque un arc violent qui peut endommager le PCB et le condensateur.', 'المفك يسبب شرارة خطيرة وتلفاً للوحة.', 'A screwdriver causes dangerous arcing and PCB damage.'),
    },
    teacherNote: bi('Utiliser une ampoule série lors de chaque remise sous tension après réparation.', 'استخدم لمبة على التوالي عند التجربة بعد الإصلاح.', 'Always use a series bulb on first power-up after repair.'),
  },
];
