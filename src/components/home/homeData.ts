import { BiText } from '../../types';

export type HomeTrackId = 'resistor' | 'kirchhoff' | 'capacitor' | 'inductor' | 'diode' | 'zener' | 'motor' | 'bjt' | 'mosfet' | 'thyristor' | 'smps';

const bi = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

export interface HomeTrack {
  id: HomeTrackId;
  num: string;
  level: 1 | 2 | 3 | 4;
  title: BiText;
  short: BiText;
  kicker: BiText;
  formulas: string;
  goal: BiText;
  prereq: string[];
  // Literal Tailwind classes (v4 needs them spelled out)
  text: string;
  bar: string;
  hover: string;
  softBg: string;
  hex: string;
  // Quick-reference row
  focus: BiText;
  principle: BiText;
  tools: BiText;
}

export const HOME_TRACKS: HomeTrack[] = [
  {
    id: 'resistor',
    num: '01',
    level: 1,
    title: bi('Résistances', 'المقاومات', 'Resistors'),
    short: bi('Résistances', 'المقاومات', 'Resistors'),
    kicker: bi('Loi d’Ohm', 'قانون أوم', 'Ohm’s law'),
    formulas: 'U = R·I · P = R·I² · E12/E24 · CTN/LDR',
    goal: bi(
      'Calculer U, I, R et P, lire un code couleur et choisir la bonne puissance.',
      'حساب U و I و R و P، قراءة رمز الألوان واختيار القدرة المناسبة.',
      'Compute U, I, R and P, read a colour code and pick the right wattage.'
    ),
    prereq: [],
    text: 'text-rose-600 dark:text-rose-400',
    bar: 'bg-rose-500',
    hover: 'hover:border-rose-500 dark:hover:border-rose-400',
    softBg: 'bg-rose-50/85 dark:bg-rose-950/30',
    hex: '#f43f5e',
    focus: bi('R · G = 1/R · P · tolérance · α', 'R · G = 1/R · P · التفاوت · α', 'R · G = 1/R · P · tolerance · α'),
    principle: bi('Proportionnalité U = R·I, dissipation en chaleur P = R·I²', 'التناسب U = R·I وتبديد حراري P = R·I²', 'Proportionality U = R·I, heat dissipation P = R·I²'),
    tools: bi('Code couleur · Combinaisons E · Puissance · Diviseur', 'رمز الألوان · تركيبات E · القدرة · المقسّم', 'Color code · E combos · Wattage · Divider'),
  },
  {
    id: 'kirchhoff',
    num: '02',
    level: 1,
    title: bi('Mailles, Nœuds & Thévenin', 'الحلقات والعقد وثيفنان', 'KVL, KCL & Thévenin'),
    short: bi('Mailles', 'الحلقات', 'Kirchhoff'),
    kicker: bi('Kirchhoff', 'كيرشوف', 'Kirchhoff'),
    formulas: 'ΣU = 0 · ΣI = 0 · E_th, R_th · Superposition',
    goal: bi(
      'Résoudre n’importe quel réseau : mailles, nœuds, diviseurs, Thévenin.',
      'حلّ أي شبكة: الحلقات، العقد، المقسّمات، ثيفنان.',
      'Solve any network: loops, nodes, dividers, Thévenin.'
    ),
    prereq: ['01'],
    text: 'text-emerald-600 dark:text-emerald-400',
    bar: 'bg-emerald-500',
    hover: 'hover:border-emerald-500 dark:hover:border-emerald-400',
    softBg: 'bg-emerald-50/85 dark:bg-emerald-950/30',
    hex: '#10b981',
    focus: bi('Mailles (∑U=0) · Nœuds (∑I=0) · Thévenin', 'الحلقات (∑U=0) · العقد · ثيفنان', 'KVL loops · KCL nodes · Thévenin'),
    principle: bi('Conservation (U, I) & réduction (E_th, R_th)', 'حفظ الجهد والتيار والاختزال المكافئ (E_th, R_th)', 'Voltage/current conservation & (E_th, R_th) reduction'),
    tools: bi('Solveur Millman · Réducteur Thévenin', 'حلّال ميلمان · مختزل ثيفنان', 'Millman solver · Thévenin reducer'),
  },
  {
    id: 'capacitor',
    num: '03',
    level: 2,
    title: bi('Condensateurs', 'المكثّفات', 'Capacitors'),
    short: bi('Condensateurs', 'المكثّفات', 'Capacitors'),
    kicker: bi('Stockage électrostatique', 'التخزين الكهروستاتيكي', 'Electrostatic storage'),
    formulas: 'Q = C·U · i = C·du/dt · W = ½CU² · τ = RC',
    goal: bi(
      'Prévoir une charge RC, lisser une alimentation, choisir un condensateur réel.',
      'توقّع شحن RC، تنعيم التغذية، واختيار مكثّف حقيقي.',
      'Predict an RC charge, smooth a supply, choose a real capacitor.'
    ),
    prereq: ['01', '02'],
    text: 'text-fuchsia-600 dark:text-fuchsia-400',
    bar: 'bg-fuchsia-500',
    hover: 'hover:border-fuchsia-500 dark:hover:border-fuchsia-400',
    softBg: 'bg-fuchsia-50/85 dark:bg-fuchsia-950/30',
    hex: '#d946ef',
    focus: bi('Charge Q · Capacité C · Énergie ½CU² · τ', 'الشحنة Q · السعة C · الطاقة ½CU² · τ', 'Charge Q · Capacitance C · Energy ½CU² · τ'),
    principle: bi('S’oppose aux variations de tension (i = C·du/dt)', 'يعارض تغيّرات الجهد (i = C·du/dt)', 'Opposes changes in voltage (i = C·du/dt)'),
    tools: bi('Code 104K · RC · Lissage · Série', 'رمز 104K · RC · التنعيم · التوالي', '104K code · RC · Smoothing · Series'),
  },
  {
    id: 'inductor',
    num: '04',
    level: 2,
    title: bi('Bobines & Inductance', 'الوشائع والمحاثة', 'Inductors & Inductance'),
    short: bi('Bobines', 'الوشائع', 'Inductors'),
    kicker: bi('Inductance', 'المحاثة', 'Inductance'),
    formulas: 'u = L·di/dt · W = ½LI² · X_L = 2πfL · τ = L/R',
    goal: bi(
      'Comprendre l’auto-induction, les transformateurs et les convertisseurs à découpage.',
      'فهم الحثّ الذاتي والمحوّلات ومغذّيات التقطيع.',
      'Understand self-induction, transformers and switch-mode converters.'
    ),
    prereq: ['01', '02'],
    text: 'text-violet-600 dark:text-violet-400',
    bar: 'bg-violet-500',
    hover: 'hover:border-violet-500 dark:hover:border-violet-400',
    softBg: 'bg-violet-50/85 dark:bg-violet-950/30',
    hex: '#8b5cf6',
    focus: bi('Champ B · Flux NΦ · Inductance L', 'الحقل B · التدفق NΦ · المحاثة L', 'Field B · Flux NΦ · Inductance L'),
    principle: bi('S’oppose aux variations de courant (u = L·di/dt)', 'تعارض تغيّرات التيار (u = L·di/dt)', 'Opposes changes in current (u = L·di/dt)'),
    tools: bi('Wheeler · Code CMS · Résonance LC', 'Wheeler · رمز CMS · رنين LC', 'Wheeler · SMD code · LC resonance'),
  },
  {
    id: 'diode',
    num: '05',
    level: 3,
    title: bi('Diodes', 'الدايودات', 'Diodes'),
    short: bi('Diodes', 'الدايودات', 'Diodes'),
    kicker: bi('Jonction PN', 'الوصلة PN', 'PN junction'),
    formulas: 'V_F ≈ 0,7 V · I = I_S(e^(V/nV_T) − 1) · PIV',
    goal: bi(
      'Redresser, filtrer, écrêter et protéger un circuit avec des diodes et des LED.',
      'التقويم والترشيح والقصّ وحماية الدارة بالدايودات و LED.',
      'Rectify, filter, clip and protect circuits with diodes and LEDs.'
    ),
    prereq: ['01', '02'],
    text: 'text-indigo-600 dark:text-indigo-400',
    bar: 'bg-indigo-500',
    hover: 'hover:border-indigo-500 dark:hover:border-indigo-400',
    softBg: 'bg-indigo-50/85 dark:bg-indigo-950/30',
    hex: '#6366f1',
    focus: bi('Anode (A) · Cathode (K) · V_F · PIV', 'المصعد (A) · المهبط (K) · V_F · PIV', 'Anode (A) · Cathode (K) · V_F · PIV'),
    principle: bi('Conduit dans un seul sens au-delà de V_F (loi exponentielle)', 'يوصل في اتجاه واحد بعد V_F (قانون أُسّي)', 'Conducts one way only beyond V_F (exponential law)'),
    tools: bi('R de LED · Redresseur + C · Roue libre', 'R الـ LED · مقوّم + C · العجلة الحرّة', 'LED R · Rectifier + C · Freewheel'),
  },
  {
    id: 'zener',
    num: '06',
    level: 3,
    title: bi('Diodes Zener', 'دايودات زينر', 'Zener Diodes'),
    short: bi('Zener', 'زينر', 'Zener'),
    kicker: bi('Claquage inverse', 'الانهيار العكسي', 'Reverse breakdown'),
    formulas: 'V_Z · R = (E − V_Z)/(I_Z + I_L) · P_Z = V_Z·I_Z',
    goal: bi(
      'Concevoir un régulateur shunt et dimensionner sa résistance et sa puissance.',
      'تصميم منظّم تفرعي وحساب مقاومته وقدرته.',
      'Design a shunt regulator and size its resistor and power.'
    ),
    prereq: ['05'],
    text: 'text-teal-600 dark:text-teal-400',
    bar: 'bg-teal-500',
    hover: 'hover:border-teal-500 dark:hover:border-teal-400',
    softBg: 'bg-teal-50/85 dark:bg-teal-950/30',
    hex: '#14b8a6',
    focus: bi('V_Z · I_Z · r_z · P_Z max', 'V_Z · I_Z · r_z · P_Z max', 'V_Z · I_Z · r_z · P_Z max'),
    principle: bi('Claquage inverse contrôlé : V quasi constante quand I varie', 'انهيار عكسي مضبوط: جهد شبه ثابت مع تغيّر التيار', 'Controlled reverse breakdown: nearly constant V as I varies'),
    tools: bi('Calcul de R · Code BZX · Thermique', 'حساب R · رمز BZX · الحرارة', 'R design · BZX code · Thermal'),
  },
  {
    id: 'motor',
    num: '07',
    level: 4,
    title: bi('Moteurs électriques', 'المحركات الكهربائية', 'Electric Motors'),
    short: bi('Moteurs', 'المحركات', 'Motors'),
    kicker: bi('Conversion électromécanique', 'التحويل الكهروميكانيكي', 'Electromechanical conversion'),
    formulas: 'F = B·I·L · E = k·Ω · n_s = 60f/p · P = T·Ω',
    goal: bi(
      'Choisir un moteur, lire sa plaque signalétique et régler sa vitesse.',
      'اختيار محرّك، قراءة لوحته التعريفية وضبط سرعته.',
      'Choose a motor, read its nameplate and control its speed.'
    ),
    prereq: ['01', '04'],
    text: 'text-orange-600 dark:text-orange-400',
    bar: 'bg-orange-500',
    hover: 'hover:border-orange-500 dark:hover:border-orange-400',
    softBg: 'bg-orange-50/85 dark:bg-orange-950/30',
    hex: '#f97316',
    focus: bi('Couple T · Vitesse n · Glissement g · η', 'العزم T · السرعة n · الانزلاق g · η', 'Torque T · Speed n · Slip s · η'),
    principle: bi('Force de Laplace F = B·I·L et champ tournant (n_s = 60f/p)', 'قوّة لابلاس F = B·I·L والحقل الدوّار (n_s = 60f/p)', 'Laplace force F = B·I·L and rotating field (n_s = 60f/p)'),
    tools: bi('Glissement · Modèle MCC · Treuil · Pas à pas', 'الانزلاق · نموذج المستمر · الرافعة · الخطوي', 'Slip · DC model · Hoist · Stepper'),
  },
  {
    id: 'bjt',
    num: '08',
    level: 4,
    title: bi('Transistors BJT', 'ترانزستورات BJT', 'BJT Transistors'),
    short: bi('BJT', 'BJT', 'BJT'),
    kicker: bi('Bipolaire', 'ثنائي القطب', 'Bipolar'),
    formulas: 'V_BE ≈ 0,7 V · I_C = β·I_B · BC547 · BC557',
    goal: bi(
      'Polariser un transistor, l’utiliser en interrupteur et en amplificateur.',
      'استقطاب الترانزستور واستعماله كمفتاح وكمضخّم.',
      'Bias a transistor and use it as a switch and an amplifier.'
    ),
    prereq: ['02', '05'],
    text: 'text-amber-600 dark:text-amber-400',
    bar: 'bg-amber-500',
    hover: 'hover:border-amber-500 dark:hover:border-amber-400',
    softBg: 'bg-amber-50/85 dark:bg-amber-950/30',
    hex: '#f59e0b',
    focus: bi('Base (B) · Collecteur (C) · Émetteur (E)', 'القاعدة (B) · المجمّع (C) · الباعث (E)', 'Base (B) · Collector (C) · Emitter (E)'),
    principle: bi('Courant permanent I_B (V_BE ≈ 0,7 V)', 'تيار مستمر في القاعدة I_B (V_BE ≈ 0.7 V)', 'Steady base current I_B (V_BE ≈ 0.7 V)'),
    tools: bi('Multimètre ×10/×10k · Code couleurs', 'فاحص BJT · ألوان المقاومات', 'BJT tester · Color code'),
  },
  {
    id: 'mosfet',
    num: '09',
    level: 4,
    title: bi('Transistors MOSFET', 'ترانزستورات MOSFET', 'MOSFET Transistors'),
    short: bi('MOSFET', 'MOSFET', 'MOSFET'),
    kicker: bi('Effet de champ', 'تأثير المجال', 'Field effect'),
    formulas: 'V_GS > V_th · I_G ≈ 0 · P = R_DS(on)·I_D²',
    goal: bi(
      'Commuter de fortes puissances par la tension et piloter un moteur en pont en H.',
      'تبديل قدرات كبيرة بالجهد وقيادة محرّك بجسر H.',
      'Switch high power by voltage and drive a motor with an H-bridge.'
    ),
    prereq: ['03', '08'],
    text: 'text-sky-600 dark:text-sky-400',
    bar: 'bg-sky-500',
    hover: 'hover:border-sky-500 dark:hover:border-sky-400',
    softBg: 'bg-sky-50/85 dark:bg-sky-950/30',
    hex: '#0ea5e9',
    focus: bi('Grille (G) · Drain (D) · Source (S)', 'البوابة (G) · المصرف (D) · المنبع (S)', 'Gate (G) · Drain (D) · Source (S)'),
    principle: bi('Champ électrique sans courant de grille (V_GS > V_th, I_G ≈ 0)', 'مجال كهربائي بالجهد دون تيار مستمر (V_GS > V_th, I_G ≈ 0)', 'Electric field by voltage, zero DC current (V_GS > V_th, I_G ≈ 0)'),
    tools: bi('Verrouillage G · Calcul thermique', 'فاحص قفل البوابة · حاسبة الحرارة', 'Gate latch · Thermal calc'),
  },
  {
    id: 'thyristor',
    num: '10',
    level: 4,
    title: bi('Thyristors, DIAC & TRIAC', 'الثايرستورات و DIAC و TRIAC', 'Thyristors, DIAC & TRIAC'),
    short: bi('Thyristors', 'الثايرستورات', 'Thyristors'),
    kicker: bi('Commande du secteur', 'التحكّم في الشبكة', 'Mains control'),
    formulas: 'I_A > I_H · α = φ + arcsin(V_BO/V̂_C)',
    goal: bi(
      'Commander une charge sur le 230 V : variateur de lampe, gradateur, thermostat à optotriac.',
      'التحكّم في حمل على 230 V: مُخفِّت مصباح، متحكّم بالطور، منظّم حرارة بمقرنة ضوئية.',
      'Control a load on 230 V mains: lamp dimmer, phase control, optotriac thermostat.'
    ),
    prereq: ['03', '05', '08'],
    text: 'text-cyan-600 dark:text-cyan-400',
    bar: 'bg-cyan-500',
    hover: 'hover:border-cyan-500 dark:hover:border-cyan-400',
    softBg: 'bg-cyan-50/85 dark:bg-cyan-950/30',
    hex: '#06b6d4',
    focus: bi('SCR · TRIAC · DIAC · SIDAC · optotriac', 'SCR · TRIAC · DIAC · SIDAC · مقرنة ضوئية', 'SCR · TRIAC · DIAC · SIDAC · optotriac'),
    principle: bi('Une impulsion amorce, le courant entretient (I_A > I_H)', 'نبضة تقدح والتيار يُبقي (I_A > I_H)', 'A pulse fires, the current sustains (I_A > I_H)'),
    tools: bi('Variateur α · Dissipateur · R de LED', 'المُخفِّت α · المبدّد · R الـ LED', 'Dimmer α · Heatsink · LED resistor'),
  },
  {
    id: 'smps',
    num: '11',
    level: 4,
    title: bi('Notions avancées : SMPS & Topologies', 'مفاهيم متقدّمة: SMPS والطوبولوجيات', 'Advanced Concepts: SMPS & Topologies'),
    short: bi('Notions avancées', 'مفاهيم متقدّمة', 'Advanced concepts'),
    kicker: bi('Aide-mémoire dépannage', 'مذكرة الصيانة', 'Bench reference'),
    formulas: 'V_out = D·V_in · V_CS = R_CS·I_D · τ = R·C',
    goal: bi(
      'Identifier chaque résistance (Gate, Shunt, Bleeder), snubber et condensateur SMPS, animer Buck/Boost/Flyback et diagnostiquer les pannes réelles.',
      'تحديد كل مقاومة (Gate، Shunt، Bleeder) وخمّد ومكثف SMPS، وتحريك Buck و Boost و Flyback وتشخيص الأعطال العملية.',
      'Identify every SMPS resistor (Gate, Shunt, Bleeder), snubber & cap, animate Buck/Boost/Flyback, and troubleshoot real boards.'
    ),
    prereq: ['03', '04', '09'],
    text: 'text-emerald-700 dark:text-emerald-400',
    bar: 'bg-emerald-600',
    hover: 'hover:border-emerald-600 dark:hover:border-emerald-400',
    softBg: 'bg-emerald-50/85 dark:bg-emerald-950/30',
    hex: '#00875A',
    focus: bi('Gate · Shunt · Bleeder · RCD · Buck/Boost/Flyback', 'Gate · Shunt · Bleeder · RCD · Buck/Boost/Flyback', 'Gate · Shunt · Bleeder · RCD · Buck/Boost/Flyback'),
    principle: bi('Découpage haute fréquence + isolement + régulation par feedback', 'تبديل تردد عالٍ + عزل + تنظيم عكسي', 'HF switching + isolation + feedback regulation'),
    tools: bi('Carte PCB vivante · Labo topologies · Arbre de pannes', 'خريطة PCB حية · مختبر الطوبولوجيات · دليل الأعطال', 'Live PCB map · Topologies lab · Fault tree'),
  },
];

export const LEVELS: { level: 1 | 2 | 3 | 4; title: BiText; aim: BiText }[] = [
  {
    level: 1,
    title: bi('Fondamentaux', 'الأساسيات', 'Foundations'),
    aim: bi(
      'Les lois valables dans tous les circuits. Commencez ici, même si vous visez les transistors.',
      'القوانين الصالحة في كل الدارات. ابدأ من هنا حتى لو كان هدفك الترانزستورات.',
      'The laws that hold in every circuit. Start here, even if transistors are your goal.'
    ),
  },
  {
    level: 2,
    title: bi('Stockage d’énergie', 'تخزين الطاقة', 'Energy storage'),
    aim: bi(
      'Les composants qui font intervenir le temps : charge, décharge et régimes transitoires.',
      'المكوّنات التي يدخل فيها الزمن: الشحن والتفريغ والأنظمة الانتقالية.',
      'Components that bring time into play: charge, discharge and transients.'
    ),
  },
  {
    level: 3,
    title: bi('Jonctions PN', 'الوصلات PN', 'PN junctions'),
    aim: bi(
      'Les premiers semi-conducteurs : conduire dans un seul sens, puis stabiliser une tension.',
      'أولى أشباه الموصلات: التوصيل في اتجاه واحد ثم تثبيت الجهد.',
      'The first semiconductors: conducting one way, then holding a voltage steady.'
    ),
  },
  {
    level: 4,
    title: bi('Commande & puissance', 'التحكم والقدرة', 'Control & power'),
    aim: bi(
      'Convertir l’énergie électrique en mouvement et la commander avec des transistors et des thyristors.',
      'تحويل الطاقة الكهربائية إلى حركة والتحكم فيها بالترانزستورات والثايرستورات.',
      'Turn electrical energy into motion and control it with transistors and thyristors.'
    ),
  },
];

export const KEY_FORMULAS: { f: string; name: BiText; units: string; track: string }[] = [
  { f: 'U = R · I', name: bi('Loi d’Ohm', 'قانون أوم', 'Ohm’s law'), units: 'V · Ω · A', track: '01' },
  { f: 'P = U · I = R · I²', name: bi('Puissance dissipée', 'القدرة المبدّدة', 'Power dissipated'), units: 'W', track: '01' },
  { f: 'R_s = R₁ + R₂   ·   1/R_p = 1/R₁ + 1/R₂', name: bi('Série / parallèle', 'التوالي / التوازي', 'Series / parallel'), units: 'Ω', track: '01' },
  { f: 'ΣU = 0   ·   ΣI_entrant = ΣI_sortant', name: bi('Lois de Kirchhoff', 'قانونا كيرشوف', 'Kirchhoff’s laws'), units: 'V · A', track: '02' },
  { f: 'V_out = E · R₂ / (R₁ + R₂)', name: bi('Pont diviseur', 'مقسّم الجهد', 'Voltage divider'), units: 'V', track: '02' },
  { f: 'Q = C · U   ·   τ = R · C', name: bi('Condensateur', 'المكثّف', 'Capacitor'), units: 'C · F · s', track: '03' },
  { f: 'u = L · di/dt   ·   W = ½ L I²', name: bi('Bobine', 'الوشيعة', 'Inductor'), units: 'V · H · J', track: '04' },
  { f: 'V_F ≈ 0,6 – 0,7 V (Si)', name: bi('Seuil d’une diode', 'عتبة الدايود', 'Diode threshold'), units: 'V', track: '05' },
  { f: 'R = (E − V_Z) / (I_Z + I_L)', name: bi('Résistance d’une Zener', 'مقاومة زينر', 'Zener resistor'), units: 'Ω', track: '06' },
  { f: 'P = T · Ω', name: bi('Puissance mécanique', 'القدرة الميكانيكية', 'Mechanical power'), units: 'W · N·m · rad/s', track: '07' },
  { f: 'I_C = β · I_B', name: bi('Gain du BJT', 'ربح BJT', 'BJT gain'), units: 'A', track: '08' },
  { f: 'P = R_DS(on) · I_D²', name: bi('Pertes du MOSFET', 'ضياعات MOSFET', 'MOSFET losses'), units: 'W', track: '09' },
  { f: 'P/P_max = 1 − α/π + sin 2α / 2π', name: bi('Gradateur à TRIAC', 'المُخفِّت بـ TRIAC', 'TRIAC phase control'), units: 'W · rad', track: '10' },
  { f: 'V_out = D·V_in   ·   V_out = V_in / (1 − D)', name: bi('Buck & Boost SMPS', 'خافض ورافع SMPS', 'Buck & Boost SMPS'), units: 'V · %', track: '11' },
  { f: 'V_CS = R_CS · I_D   ·   V_out = 2,5·(1 + R_H/R_L)', name: bi('Shunt & feedback TL431', 'مقاومة الشنت و TL431', 'Shunt & TL431 loop'), units: 'V · Ω · A', track: '11' },
];

/** One vivid colour per track, used for borders, LEDs, tints and signatures. */
export const TRACK_HEX: Record<HomeTrackId, string> = {
  resistor: '#f43f5e',
  kirchhoff: '#10b981',
  capacitor: '#d946ef',
  inductor: '#8b5cf6',
  diode: '#6366f1',
  zener: '#14b8a6',
  motor: '#f97316',
  bjt: '#f59e0b',
  mosfet: '#0ea5e9',
  thyristor: '#06b6d4',
  smps: '#00875A',
};

/** Gradient pair of each level marker. */
export const LEVEL_GRAD: Record<1 | 2 | 3 | 4, [string, string]> = {
  1: ['#f97316', '#facc15'],
  2: ['#ec4899', '#a855f7'],
  3: ['#22c55e', '#14b8a6'],
  4: ['#06b6d4', '#3b82f6'],
};
