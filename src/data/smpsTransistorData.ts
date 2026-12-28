import { BiText } from '../types';

export type TransistorConfigId =
  | 'low_side_nmos'
  | 'high_side_pmos'
  | 'high_side_nmos'
  | 'push_pull'
  | 'half_bridge'
  | 'emitter_follower'
  | 'common_emitter'
  | 'open_collector';

export type TransistorCategory = 'switch' | 'bridge' | 'linear';

export interface TransistorConfigDef {
  id: TransistorConfigId;
  num: string;
  category: TransistorCategory;
  shortTag: string;
  name: BiText;
  summary: BiText;
  deviceType: BiText;
  logicPolarity: BiText;
  driveRule: BiText;
  typicalUse: BiText;
  advantage: BiText;
  benchPitfall: BiText;
  faultLabel: BiText;
  faultSymptom: BiText;
  testTip: BiText;
}

export const TRANSISTOR_CONFIGS: TransistorConfigDef[] = [
  {
    id: 'low_side_nmos',
    num: '01',
    category: 'switch',
    shortTag: 'LOW-SIDE N',
    name: {
      fr: 'Low-Side (MOSFET N)',
      ar: 'الجانب المنخفض (MOSFET-N)',
      en: 'Low-Side (N-MOSFET)',
    },
    summary: {
      fr: 'Le transistor coupe la liaison vers la masse (GND). La charge reste reliée au +VCC.',
      ar: 'يقطع الترانزستور الاتصال بالأرضي (GND)، بينما يبقى الحمل متصلاً بالجهد الموجب (+VCC).',
      en: 'The transistor switches the ground (GND) return path while the load stays tied to +VCC.',
    },
    deviceType: { fr: 'N-MOSFET (ou NPN)', ar: 'N-MOSFET (أو NPN)', en: 'N-MOSFET (or NPN)' },
    logicPolarity: { fr: 'Active HAUT (10 V → ON)', ar: 'فعال عند العالي (10V → ON)', en: 'Active HIGH (10 V → ON)' },
    driveRule: { fr: 'V_GS = V_G − 0 V (très simple)', ar: 'V_GS = V_G − 0V (سهل جداً)', en: 'V_GS = V_G − 0 V (easy)' },
    typicalUse: {
      fr: 'Relais, LED de puissance, ventilateur, injecteur, primaire Flyback',
      ar: 'ريليه، ليد قدرة، مروحة، بخاخ، الابتدائي في Flyback',
      en: 'Relays, power LEDs, fans, solenoids, Flyback primary',
    },
    advantage: {
      fr: 'R_DS(on) très faible, pilotage direct depuis un IC ou un driver référencé à GND.',
      ar: 'مقاومة R_DS(on) منخفضة جداً وقيادة مباشرة من IC مربوط بالأرضي.',
      en: 'Very low R_DS(on); driven directly by a ground-referenced controller.',
    },
    benchPitfall: {
      fr: 'Même OFF, la charge reste au potentiel +VCC (risque de court-circuit accidentel au châssis).',
      ar: 'حتى عند الإطفاء يبقى الحمل تحت جهد +VCC (خطر تماس مع الهيكل).',
      en: 'Even when OFF, the load sits live at +VCC (chassis short hazard).',
    },
    faultLabel: { fr: 'Court-circuit D–S', ar: 'قصر D–S', en: 'D–S short' },
    faultSymptom: {
      fr: 'La charge reste alimentée en permanence dès la mise sous tension, impossible à éteindre.',
      ar: 'يبقى الحمل يعمل باستمرار بمجرد تشغيل الطاقة ولا ينطفئ أبداً.',
      en: 'The load stays permanently ON at power-up and cannot be turned off.',
    },
    testTip: {
      fr: 'Hors tension en mode diode : D→S doit bloquer (OL). S→D affiche ~0,45–0,65 V (diode interne).',
      ar: 'بدون طاقة في وضع الدايود: D→S يعطي OL، و S→D يعطي ~0.5V (الدايود الداخلي).',
      en: 'Unpowered diode test: D→S must read OL; S→D shows ~0.45–0.65 V (body diode).',
    },
  },
  {
    id: 'high_side_pmos',
    num: '02',
    category: 'switch',
    shortTag: 'HIGH-SIDE P',
    name: {
      fr: 'High-Side (MOSFET P)',
      ar: 'الجانب المرتفع (MOSFET-P)',
      en: 'High-Side (P-MOSFET)',
    },
    summary: {
      fr: 'Le transistor coupe le rail positif +VCC. La charge est reliée en permanence à la masse.',
      ar: 'يقطع الترانزستور الخط الموجب (+VCC) بينما يبقى الحمل مؤرّضاً بأمان دائماً.',
      en: 'The transistor switches the positive +VCC rail while the load stays safely grounded.',
    },
    deviceType: { fr: 'P-MOSFET (+ NPN driver)', ar: 'P-MOSFET (+ NPN للقيادة)', en: 'P-MOSFET (+ NPN driver)' },
    logicPolarity: { fr: 'Active BAS (V_GS < −4 V → ON)', ar: 'فعال عند المنخفض (V_GS سالب)', en: 'Active LOW (V_GS < −4 V → ON)' },
    driveRule: { fr: 'V_G = V_CC (OFF) / V_G = 0 V (ON)', ar: 'V_G = V_CC (إطفاء) / 0V (تشغيل)', en: 'V_G = V_CC (OFF) / 0 V (ON)' },
    typicalUse: {
      fr: 'Commutation 5 V / 12 V / 24 V, protection inversion de polarité, rail veille carte mère',
      ar: 'فصل خطوط 5V/12V/24V، حماية عكس القطبية، خط الاستعداد',
      en: '5 V / 12 V / 24 V rail switching, reverse-polarity protection, standby rails',
    },
    advantage: {
      fr: 'La charge est à 0 V lorsqu’elle est coupée (plus sûr). Aucun condensateur bootstrap requis.',
      ar: 'يبقى الحمل عند 0V عند الإطفاء (أكثر أماناً) ولا يحتاج مكثف Bootstrap.',
      en: 'Load sits safely at 0 V when OFF; works at 100 % DC with no bootstrap cap.',
    },
    benchPitfall: {
      fr: 'Si V_CC > 20 V, tirer la grille à 0 V détruit l’oxyde de grille ! Ajouter une Zener 12 V G–S.',
      ar: 'إذا كان V_CC أكبر من 20V فإن سحب البوابة لـ 0V يحرقها! يجب وضع زينر 12V.',
      en: 'If V_CC > 20 V, pulling Gate to 0 V destroys the gate oxide! Clamp G–S with a 12 V Zener.',
    },
    faultLabel: { fr: 'NPN Q_drv bloqué ouvert', ar: 'انقطاع ترانزستور القيادة', en: 'Open NPN driver' },
    faultSymptom: {
      fr: 'La résistance R_pull tire la grille au +VCC : le P-MOS reste coincé OFF (charge morte).',
      ar: 'تسحب مقاومة الرفع البوابة نحو +VCC فيبقى الترانزستور مطفأً دائماً.',
      en: 'Pull-up holds Gate at +VCC so the P-MOS stays stuck OFF (dead load).',
    },
    testTip: {
      fr: 'En test actif : mesurer V_G par rapport à GND. Si V_G ≈ V_CC, la commande NPN ne conduit pas.',
      ar: 'أثناء الفحص الحي: قس V_G مقابل GND. إذا ساوى V_CC فإن ترانزستور القيادة لا يعمل.',
      en: 'Live check: measure V_G to GND. If V_G ≈ V_CC, the NPN level-shifter is not pulling down.',
    },
  },
  {
    id: 'high_side_nmos',
    num: '03',
    category: 'switch',
    shortTag: 'HIGH-SIDE N',
    name: {
      fr: 'High-Side (N-MOS + Bootstrap)',
      ar: 'الجانب المرتفع (N-MOS + Bootstrap)',
      en: 'High-Side (N-MOS + Bootstrap)',
    },
    summary: {
      fr: 'Pour utiliser un N-MOSFET en haut, il faut une grille à +12 V AU-DESSUS de sa source (V_CC + 12 V).',
      ar: 'لتشغيل N-MOSFET في الجانب المرتفع يلزم جهد بوابة أعلى من المصدر بـ 12V (أي V_CC + 12V).',
      en: 'Driving an N-MOS on the high side requires boosting the gate ~12 V ABOVE its rising source (V_CC + 12 V).',
    },
    deviceType: { fr: 'N-MOSFET + D_boot + C_boot', ar: 'N-MOSFET + D_boot + C_boot', en: 'N-MOSFET + D_boot + C_boot' },
    logicPolarity: { fr: 'Flottant (référencé à SW)', ar: 'عائم (مرجعه عقدة SW)', en: 'Floating (referenced to SW)' },
    driveRule: { fr: 'V_G = V_S + 12 V (pompe Bootstrap)', ar: 'V_G = V_S + 12V (مضخة Bootstrap)', en: 'V_G = V_S + 12 V (bootstrap cap)' },
    typicalUse: {
      fr: 'Buck synchrone, onduleurs solaire/variateur, alimentation PC ATX, Half-Bridge',
      ar: 'Buck متزامن، عاكسات الطاقة ومغيرات السرعة، مزودات ATX، Half-Bridge',
      en: 'Synchronous Buck, inverters, motor drives, ATX PSU, Half-Bridge',
    },
    advantage: {
      fr: 'Performance maximale : N-MOS plus rapide, moins cher et R_DS(on) bien plus bas qu’un P-MOS.',
      ar: 'أداء أعلى: أسرع وأرخص ومقاومة توصيل أقل بكثير من P-MOS.',
      en: 'Best efficiency: N-MOS is faster, cheaper, and far lower R_DS(on) than P-MOS.',
    },
    benchPitfall: {
      fr: 'À 100 % de rapport cyclique ou si C_boot est sec, V_boot s’effondre : Q1 passe en zone linéaire et grille !',
      ar: 'عند 100% دورة عمل أو جفاف C_boot ينهار الجهد فيدخل Q1 المنطقة الخطية ويحترق!',
      en: 'At 100 % duty or with a dry C_boot, boot voltage collapses and Q1 overheats in linear mode!',
    },
    faultLabel: { fr: '100% DC / C_boot sec', ar: 'دورة 100% / تلف C_boot', en: '100% DC / dry C_boot' },
    faultSymptom: {
      fr: 'Le MOSFET chauffe énormément et V_out chute sous la tension d’entrée.',
      ar: 'يسخن الترانزستور بشدة وينخفض جهد الخرج عن القيمة المطلوبة.',
      en: 'MOSFET runs scorching hot and output voltage sags below input.',
    },
    testTip: {
      fr: 'Ne pas relier la pointe noire du voltmètre à GND pour mesurer V_GS : la poser sur la Source (SW) !',
      ar: 'لا تضع المجس الأسود على GND لقياس V_GS؛ ضعه مباشرة على المصدر (SW)!',
      en: 'Measure V_GS floating across G and S (SW) — never read G relative to GND and panic!',
    },
  },
  {
    id: 'push_pull',
    num: '04',
    category: 'bridge',
    shortTag: 'PUSH-PULL',
    name: {
      fr: 'Push-Pull / Totem-Pole (Driver)',
      ar: 'دفع-سحب / Totem-Pole (قائد)',
      en: 'Push-Pull / Totem-Pole (Driver)',
    },
    summary: {
      fr: 'Un NPN (haut) charge rapidement la grille du MOSFET ; un PNP (bas) la vide brutalement vers GND.',
      ar: 'يقوم NPN (العلوي) بشحن بوابة الترانزستور بسرعة، ويقوم PNP (السفلي) بتفريغها نحو الأرضي.',
      en: 'Top NPN sources strong current to charge the MOSFET gate; bottom PNP sinks it straight to GND.',
    },
    deviceType: { fr: 'Paire complémentaire NPN + PNP', ar: 'زوج متكامل NPN + PNP', en: 'Complementary NPN + PNP pair' },
    logicPolarity: { fr: 'Non-inverseur (suiveur)', ar: 'غير عاكس (تابع)', en: 'Non-inverting buffer' },
    driveRule: { fr: 'I_pk jusqu’à ±2 A (fronts < 40 ns)', ar: 'تيار ذروة حتى ±2A (حواف سريعة)', en: 'Peak ±2 A (< 40 ns edges)' },
    typicalUse: {
      fr: 'Sortie de UC3842 / SG3525, étage driver entre MCU 3,3 V et gros IGBT / MOSFET',
      ar: 'خرج UC3842 و SG3525، مرحلة قيادة بين المتحكم والترانزستورات الكبيرة',
      en: 'UC3842 / SG3525 outputs, discrete buffer between MCU/PWM and big MOSFET/IGBT',
    },
    advantage: {
      fr: 'Réduit fortement les pertes de commutation et la chauffe du transistor de puissance.',
      ar: 'يقلّص فواقد التبديل ويخفض حرارة ترانزستور القدرة بشكل كبير.',
      en: 'Slashes switching losses and keeps the main power transistor cool.',
    },
    benchPitfall: {
      fr: 'Si la résistance de grille R_G est absente ou coupée, des oscillations parasites détruisent le driver.',
      ar: 'غياب مقاومة البوابة R_G يسبب رنيناً وتذبذباً عالياً يتلف مرحلة القيادة.',
      en: 'Missing R_G causes violent gate ringing and EMI spikes.',
    },
    faultLabel: { fr: 'PNP Q2 coupé (ouvert)', ar: 'تلف/انقطاع PNP Q2', en: 'Open PNP Q2' },
    faultSymptom: {
      fr: 'Le MOSFET s’allume vite mais reste lent à s’éteindre (queue de descente) → surchauffe sévère.',
      ar: 'يعمل الترانزستور بسرعة لكنه ينطفئ ببطء شديد فيسخن بشكل مفرط.',
      en: 'MOSFET turns ON fast but drags slowly OFF — causing severe thermal failure.',
    },
    testTip: {
      fr: 'Après un claquage MOSFET sur SMPS, tester systématiquement la paire NPN/PNP de commande !',
      ar: 'بعد احتراق MOSFET في أي SMPS افحص دائماً زوج القيادة NPN/PNP!',
      en: 'Always diode-check the NPN/PNP driver pair after a blown power MOSFET!',
    },
  },
  {
    id: 'half_bridge',
    num: '05',
    category: 'bridge',
    shortTag: 'HALF-BRIDGE',
    name: {
      fr: 'Demi-pont (Half-Bridge + Dead-Time)',
      ar: 'نصف جسر (Half-Bridge + زمن ميت)',
      en: 'Half-Bridge (High+Low + Dead-Time)',
    },
    summary: {
      fr: 'Deux N-MOS empilés découpent +VBUS en créneau sur le nœud SW, séparés par un temps mort obligatoire.',
      ar: 'ترانزستوران متتاليان يولّدان موجة مربعة على عقدة SW مع فاصل زمني ميت إلزامي بينهما.',
      en: 'Stacked high- and low-side N-MOS chop +VBUS onto SW with mandatory dead-time between pulses.',
    },
    deviceType: { fr: '2× N-MOSFET identiques', ar: '2× N-MOSFET متماثلين', en: 'Matched 2× N-MOSFETs' },
    logicPolarity: { fr: 'Alternance HO / LO + Dead-Time', ar: 'تبادل HO / LO مع زمن ميت', en: 'Complementary HO / LO + dead-time' },
    driveRule: { fr: 'Jamais Q1 et Q2 ON en même temps !', ar: 'ممنوع تشغيل Q1 و Q2 معاً أبداً!', en: 'Never turn Q1 and Q2 ON together!' },
    typicalUse: {
      fr: 'Alimentations ATX/LLC TV, onduleurs solaires, commande moteur brushless, chauffage induction',
      ar: 'مزودات ATX/LLC للتلفاز، العاكسات الشمسية، قيادة المحركات، التسخين بالحث',
      en: 'ATX/LLC TV PSUs, solar inverters, BLDC motor phases, induction cookers',
    },
    advantage: {
      fr: 'Tension vue par chaque transistor limitée à VBUS (contre 2× VBUS en Flyback).',
      ar: 'الجهد على كل ترانزستور لا يتجاوز VBUS (مقارنة بضعفه في Flyback).',
      en: 'Switch voltage stress stays clamped to VBUS (unlike ~2× in Flyback).',
    },
    benchPitfall: {
      fr: 'Absence de Dead-Time = court-circuit direct +VBUS → Q1 → Q2 → GND (shoot-through instantané).',
      ar: 'غياب الزمن الميت يسبب قصر مباشر للخط العالي (Shoot-Through) وتلف فوري.',
      en: 'Zero dead-time creates a direct +VBUS → Q1 → Q2 → GND shoot-through explosion.',
    },
    faultLabel: { fr: 'Sans Dead-Time (Shoot-Through)', ar: 'بدون زمن ميت (قصر مباشر)', en: 'No Dead-Time (Shoot-Through)' },
    faultSymptom: {
      fr: 'Courant de crête catastrophique, fusible pulvérisé et les deux transistors en court-circuit.',
      ar: 'تيار قصر هائل يضرب الفيوز ويتلف الترانزستورين معاً فوراً.',
      en: 'Massive bus current spike blows the fuse and shorts both MOSFETs together.',
    },
    testTip: {
      fr: 'Si un seul transistor du demi-pont est en court-circuit, remplacer systématiquement la PAIRE.',
      ar: 'إذا تلف أحد ترانزستوري نصف الجسر فاستبدل الزوج معاً دائماً.',
      en: 'Always replace BOTH half-bridge MOSFETs as a pair when one shorts.',
    },
  },
  {
    id: 'emitter_follower',
    num: '06',
    category: 'linear',
    shortTag: 'SUIVEUR',
    name: {
      fr: 'Collecteur commun (Suiveur)',
      ar: 'المجمّع المشترك (تابع جهد)',
      en: 'Common Collector (Emitter Follower)',
    },
    summary: {
      fr: 'La tension de sortie suit la base moins 0,7 V (V_E = V_B − 0,7 V) tout en multipliant le courant par β.',
      ar: 'يتبع جهد الخرج جهد القاعدة ناقص 0.7V بينما يضاعف القدرة على تقديم التيار بمعامل β.',
      en: 'Emitter voltage tracks Base minus 0.7 V while multiplying available current by β.',
    },
    deviceType: { fr: 'BJT NPN (ou N-MOS source follower)', ar: 'BJT NPN (أو تابع مصدر)', en: 'NPN BJT (or Source Follower)' },
    logicPolarity: { fr: 'Linéaire analogique', ar: 'خطّي تناظري', en: 'Linear analog' },
    driveRule: { fr: 'V_E = V_B − 0,7 V · Gain Av ≈ 1', ar: 'V_E = V_B − 0.7V · كسب الجهد ≈ 1', en: 'V_E = V_B − 0.7 V · Av ≈ 1' },
    typicalUse: {
      fr: 'Pré-régulateur Zener + transistor, buffer audio, adaptation d’impédance de capteur',
      ar: 'مثبّت جهد خطي مع دايود زينر، عازل إشارة صوتية، مطابقة ممانعة',
      en: 'Zener linear regulator, audio output buffer, impedance matching stage',
    },
    advantage: {
      fr: 'Haute impédance d’entrée, très faible impédance de sortie et grande simplicité.',
      ar: 'ممانعة دخل عالية وممانعة خرج منخفضة جداً وتصميم بسيط.',
      en: 'High input impedance, low output impedance, inherently stable.',
    },
    benchPitfall: {
      fr: 'Dissipe P = (V_CC − V_E) × I_load en pure chaleur : sans radiateur, le transistor surchauffe.',
      ar: 'تتحول فارق القدرة إلى حرارة صافية، لذا يلزم مشتت حراري عند التيارات المتوسطة.',
      en: 'Drops (V_CC − V_E) × I_load as pure heat; needs a heatsink under load.',
    },
    faultLabel: { fr: 'Jonction B–E coupée', ar: 'انقطاع وصلة B–E', en: 'Open B–E junction' },
    faultSymptom: {
      fr: 'V_B reste normal (ex. 5,7 V) mais V_E tombe à 0 V : la charge n’est plus alimentée.',
      ar: 'يبقى V_B طبيعياً بينما يهبط V_E إلى 0V ويتوقف الحمل.',
      en: 'Base reads normal while Emitter drops to 0 V and the rail dies.',
    },
    testTip: {
      fr: 'Si V_E ≈ V_B − 0,7 V sur un régulateur linéaire Zener+NPN, la régulation fonctionne.',
      ar: 'إذا كان V_E أقل من V_B بنحو 0.7V فدارة التثبيت تعمل بشكل سليم.',
      en: 'Seeing V_E ≈ V_B − 0.7 V confirms a healthy emitter-follower regulator.',
    },
  },
  {
    id: 'common_emitter',
    num: '07',
    category: 'switch',
    shortTag: 'BJT SWITCH',
    name: {
      fr: 'Émetteur commun (BJT saturé)',
      ar: 'الباعث المشترك (مفتاح BJT)',
      en: 'Common Emitter (BJT Switch)',
    },
    summary: {
      fr: 'Un petit courant de base I_B commande un fort courant collecteur I_C vers GND. En saturation, V_CE ≈ 0,2 V.',
      ar: 'يتحكم تيار قاعدة صغير I_B في تيار مجمّع كبير I_C نحو الأرضي. عند التشبع V_CE ≈ 0.2V.',
      en: 'A small Base current I_B controls a large Collector current I_C to GND; saturated V_CE ≈ 0.2 V.',
    },
    deviceType: { fr: 'BJT NPN + R_B + R_BE', ar: 'BJT NPN + مقاومة R_B و R_BE', en: 'NPN BJT + R_B + R_BE' },
    logicPolarity: { fr: 'Inverseur (Base HAUT → Collecteur BAS)', ar: 'عاكس (قاعدة عالي → مجمّع منخفض)', en: 'Inverting (Base HIGH → Collector LOW)' },
    driveRule: { fr: 'I_B ≥ I_C / 10 (pour saturer)', ar: 'I_B ≥ I_C / 10 (لضمان التشبع)', en: 'I_B ≥ I_C / 10 (forced saturation)' },
    typicalUse: {
      fr: 'Relais 12 V, buzzer, optocoupleur, décalage de niveau logique, LED de façade',
      ar: 'ريليه 12V، جرس إنذار، ليد لوحة أمامية، تحويل مستويات منطقية',
      en: '12 V relays, buzzers, panel LEDs, logic inversion, indicator lamps',
    },
    advantage: {
      fr: 'Très économique, commande fiable dès 0,8 V (pas de seuil 4–10 V comme un MOSFET standard).',
      ar: 'رخيص جداً ويعمل انطلاقاً من ~0.8V دون الحاجة لجهد بوابة مرتفع.',
      en: 'Low cost and turns ON cleanly from logic levels (~0.8 V) with simple drive.',
    },
    benchPitfall: {
      fr: 'Si R_B est trop grande, le transistor sort de saturation (V_CE = 3–6 V) et chauffe fortement.',
      ar: 'إذا كانت R_B كبيرة جداً فلا يتشبع الترانزستور ويهبط عليه عدة فولتات فيسخن.',
      en: 'If R_B is too large, V_CE rises to 3–6 V (linear region) and the BJT overheats.',
    },
    faultLabel: { fr: 'R_B trop grande (non saturé)', ar: 'R_B مرتفعة (غير مشبع)', en: 'High R_B (unsaturated)' },
    faultSymptom: {
      fr: 'La charge manque de tension (ex. relais qui vibre) et le transistor brûle au toucher.',
      ar: 'جهد الحمل ناقص (مثل ريليه يهتز) والترانزستور شديد السخونة.',
      en: 'Load starves for voltage (chattering relay) and the BJT gets very hot.',
    },
    testTip: {
      fr: 'Mesurer V_CE quand la charge est ON : < 0,3 V = saturé OK ; > 1 V = manque de courant base.',
      ar: 'قس V_CE عند التشغيل: أقل من 0.3V يعني تشبع سليم؛ أكثر من 1V يعني نقص تيار القاعدة.',
      en: 'Check V_CE while ON: < 0.3 V = well saturated; > 1 V = insufficient base drive.',
    },
  },
  {
    id: 'open_collector',
    num: '08',
    category: 'linear',
    shortTag: 'OPEN-COLL.',
    name: {
      fr: 'Collecteur / Drain ouvert',
      ar: 'المجمّع / المصرف المفتوح',
      en: 'Open-Collector / Open-Drain',
    },
    summary: {
      fr: 'Le transistor ne tire que vers 0 V. C’est la résistance externe Pull-Up qui fixe la tension du niveau HAUT.',
      ar: 'يسحب الترانزستور الخط نحو 0V فقط، وتحدد مقاومة الرفع الخارجية (Pull-Up) جهد المستوى العالي.',
      en: 'The output only pulls LOW to 0 V; an external pull-up resistor sets the HIGH voltage level.',
    },
    deviceType: { fr: 'NPN ou N-MOS + Pull-Up externe', ar: 'NPN أو N-MOS + مقاومة رفع خارجية', en: 'NPN / N-MOS + external Pull-Up' },
    logicPolarity: { fr: 'Tire à GND uniquement (Active BAS)', ar: 'سحب للأرضي فقط (فعال منخفض)', en: 'Pulls LOW only (wired-AND)' },
    driveRule: { fr: 'V_HIGH = V_PU (choisi librement)', ar: 'V_HIGH = V_PU (اختيار مرن)', en: 'V_HIGH = V_PU (any rail)' },
    typicalUse: {
      fr: 'Sortie PGOOD / FAULT d’alim, bus I²C, comparateur LM393, transistor du PC817',
      ar: 'مخرج PGOOD / FAULT في المزودات، ناقل I²C، مقارن LM393، خرج PC817',
      en: 'PSU PGOOD / FAULT pins, I²C buses, LM393 comparators, PC817 phototransistor',
    },
    advantage: {
      fr: 'Permet de relier plusieurs sorties sur un même fil et d’adapter 3,3 V vers 5 V / 12 V.',
      ar: 'يسمح بربط عدة مخارج على سلك واحد ومواءمة 3.3V مع 5V أو 12V.',
      en: 'Allows wired-AND sharing on one line and easy 3.3 V → 5 V / 12 V shifting.',
    },
    benchPitfall: {
      fr: 'Oublier la résistance de Pull-Up : le signal reste bloqué à 0 V ou flottant même si tout est sain !',
      ar: 'نسيان أو تلف مقاومة Pull-Up يترك الإشارة عالقة عند 0V رغم سلامة الترانزستور!',
      en: 'A missing/open pull-up leaves the line stuck at 0 V or floating even with a good IC.',
    },
    faultLabel: { fr: 'Résistance Pull-Up coupée', ar: 'انقطاع مقاومة Pull-Up', en: 'Open Pull-Up resistor' },
    faultSymptom: {
      fr: 'La sortie reste toujours à ~0 V (jamais de niveau HAUT), fausse erreur PGOOD / FAULT.',
      ar: 'يبقى الخرج دائماً عند 0V مما يعطي إنذار عطل وهمي في PGOOD أو FAULT.',
      en: 'Output never goes HIGH (stuck ~0 V), causing a false PGOOD/FAULT lockout.',
    },
    testTip: {
      fr: 'Avant de remplacer un LM393 ou un IC PGOOD, vérifier la tension d’alimentation de sa Pull-Up !',
      ar: 'قبل استبدال LM393 أو IC PGOOD تأكد أولاً من وجود جهد مقاومة Pull-Up!',
      en: 'Before replacing an LM393 or supervisor IC, check its pull-up rail and resistor first!',
    },
  },
];
