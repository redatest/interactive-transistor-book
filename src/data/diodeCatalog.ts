import { CatalogCircuit } from '../types';
import { createDefaultDiodeParams, DiodeSimParams } from '../utils/diodePhysics';

/** Préréglages du simulateur pour chaque exemple de la filière Diodes. */
export function buildDiodeParams(chapterId: number, exampleId?: string): DiodeSimParams {
  const ex = exampleId ?? '';
  const d = (o: Partial<DiodeSimParams>) => createDefaultDiodeParams({ chapterId, exampleId: ex, ...o });
  switch (chapterId) {
    case 1:
      return ex === 'reverse-block'
        ? d({ topology: 'dc', diode: '1N4148', sourceV: -9, resistanceOhm: 1000 })
        : d({ exampleId: ex || 'forward-on', topology: 'dc', diode: '1N4148', sourceV: 9, resistanceOhm: 1000 });
    case 2:
      return ex === 'iv-log-temp'
        ? d({ topology: 'dc', plotMode: 'alt', diode: '1N4148', sourceV: 5, resistanceOhm: 220, tempC: 75 })
        : d({ exampleId: ex || 'iv-shockley', topology: 'dc', diode: '1N4148', sourceV: 5, resistanceOhm: 220 });
    case 3:
      return ex === 'led-resistor'
        ? d({ topology: 'dc', diode: 'LED-red', sourceV: 9, resistanceOhm: 390 })
        : d({ exampleId: ex || 'schottky-drop', topology: 'dc', plotMode: 'alt', diode: '1N5819', sourceV: 3.3, resistanceOhm: 100 });
    case 4:
      return ex === 'hw-piv'
        ? d({ topology: 'rectifier', rectMode: 'half', plotMode: 'alt', diode: '1N4007', amplitudeV: 12, loadOhm: 1000, capUF: 470 })
        : d({ exampleId: ex || 'hw-resistive', topology: 'rectifier', rectMode: 'half', diode: '1N4007', amplitudeV: 12, loadOhm: 1000, capUF: 0 });
    case 5:
      return ex === 'center-tap'
        ? d({ topology: 'rectifier', rectMode: 'center', diode: '1N4007', amplitudeV: 12, loadOhm: 1000, capUF: 0 })
        : d({ exampleId: ex || 'bridge', topology: 'rectifier', rectMode: 'bridge', diode: '1N4007', amplitudeV: 12, loadOhm: 1000, capUF: 0 });
    case 6:
      return ex === 'ripple-heavy'
        ? d({ topology: 'rectifier', rectMode: 'bridge', diode: '1N4007', amplitudeV: 12, loadOhm: 47, capUF: 220 })
        : d({ exampleId: ex || 'smoothing', topology: 'rectifier', rectMode: 'bridge', diode: '1N4007', amplitudeV: 12, loadOhm: 100, capUF: 1000 });
    case 7:
      return ex === 'clamper'
        ? d({ topology: 'clipper', clipKind: 'clamp', diode: '1N4148', amplitudeV: 5, freqHz: 1000, resistanceOhm: 100000 })
        : d({ exampleId: ex || 'limiter', topology: 'clipper', clipKind: 'antiparallel', diode: '1N4148', amplitudeV: 5, freqHz: 1000, resistanceOhm: 1000 });
    case 8:
      return ex === 'with-diode'
        ? d({ topology: 'flyback', flyback: 'diode', diode: '1N4148', sourceV: 12, coilmH: 500, coilOhm: 240 })
        : d({ exampleId: ex || 'no-diode', topology: 'flyback', flyback: 'none', diode: '1N4148', sourceV: 12, coilmH: 500, coilOhm: 240 });
    case 9:
      return ex === 'rectifier-lowv'
        ? d({ topology: 'rectifier', rectMode: 'bridge', diode: '1N5819', amplitudeV: 6, loadOhm: 22, capUF: 1000, freqHz: 50 })
        : ex === 'hot-leakage'
        ? d({ topology: 'dc', diode: '1N5819', sourceV: -30, resistanceOhm: 1000, tempC: 100 })
        : d({ exampleId: ex || 'drop-vs-silicon', topology: 'dc', plotMode: 'alt', diode: '1N5819', sourceV: 5, resistanceOhm: 4.7 });
    default:
      return d({});
  }
}

/** Lien entre un montage du catalogue et le préréglage du simulateur. */
export const DIODE_CATALOG_PRESETS: Record<string, { chapterId: number; exampleId: string; overrides?: Partial<DiodeSimParams> }> = {
  'dio-polarity': { chapterId: 1, exampleId: 'reverse-block', overrides: { diode: '1N5819', sourceV: -12, resistanceOhm: 120 } },
  'dio-led-12v': { chapterId: 3, exampleId: 'led-resistor', overrides: { diode: 'LED-green', sourceV: 12, resistanceOhm: 560 } },
  'dio-led-usb': { chapterId: 3, exampleId: 'led-resistor', overrides: { diode: 'LED-white', sourceV: 5, resistanceOhm: 100 } },
  'dio-temp-sensor': { chapterId: 2, exampleId: 'iv-log-temp', overrides: { sourceV: 5, resistanceOhm: 4700, plotMode: 'default' } },
  'dio-charger': { chapterId: 4, exampleId: 'hw-resistive', overrides: { amplitudeV: 17, loadOhm: 47 } },
  'dio-psu-12v': { chapterId: 6, exampleId: 'smoothing', overrides: { amplitudeV: 17, loadOhm: 120, capUF: 2200 } },
  'dio-psu-ct': { chapterId: 5, exampleId: 'center-tap', overrides: { capUF: 1000, loadOhm: 100 } },
  'dio-audio-limiter': { chapterId: 7, exampleId: 'limiter', overrides: { amplitudeV: 2, resistanceOhm: 2200 } },
  'dio-input-protect': { chapterId: 7, exampleId: 'limiter', overrides: { clipKind: 'biased', biasV: 5, amplitudeV: 12, resistanceOhm: 1000 } },
  'dio-dc-restorer': { chapterId: 7, exampleId: 'clamper' },
  'dio-relay-flyback': { chapterId: 8, exampleId: 'with-diode' },
  'dio-fast-release': { chapterId: 8, exampleId: 'with-diode', overrides: { flyback: 'zener' } },
  'dio-smps-output': { chapterId: 9, exampleId: 'rectifier-lowv' },
};

export function buildDiodeCatalogParams(circuitId: string): DiodeSimParams {
  const preset = DIODE_CATALOG_PRESETS[circuitId];
  if (!preset) return buildDiodeParams(1);
  return { ...buildDiodeParams(preset.chapterId, preset.exampleId), ...preset.overrides };
}

const c = (
  id: string,
  page: number,
  title: string,
  titleBi: CatalogCircuit['titleBi'],
  category: CatalogCircuit['category'],
  tags: string[],
  supply: string,
  parts: string[],
  concept: CatalogCircuit['concept'],
  analogyTitle: CatalogCircuit['analogyTitle'],
  analogyText: CatalogCircuit['analogyText']
): CatalogCircuit => ({ id, page, title, titleBi, category, transistors: tags, supply, parts, concept, analogyTitle, analogyText });

export const DIODE_CATALOG: CatalogCircuit[] = [
  c(
    'dio-polarity',
    1,
    'Reverse-Polarity Protection',
    { fr: 'Protection contre l’inversion de polarité', ar: 'حماية من عكس القطبية', en: 'Reverse-Polarity Protection' },
    'power',
    ['Schottky', '1N5819'],
    '12 V',
    ['1N5819', 'Charge 120 Ω'],
    {
      fr: 'Une Schottky en série dans le $+$ : pile à l’endroit, elle ne perd que $\\approx 0{,}4\\,\\text{V}$ ; pile à l’envers, elle bloque et la carte ne reçoit **rien**.',
      ar: 'دايود شوتكي على التوالي في $+$: البطارية في وضعها الصحيح لا يفقد إلا $\\approx 0.4\\,\\text{V}$؛ وإذا قُلبت يحجب فلا تتلقّى البطاقة **شيئاً**.',
      en: 'A Schottky in series with $+$: battery the right way, it drops only $\\approx 0.4\\,\\text{V}$; reversed, it blocks and the board gets **nothing**.',
    },
    { fr: 'Le clapet à l’entrée de la maison', ar: 'الصمام عند مدخل البيت', en: 'The valve at the house inlet' },
    {
      fr: 'Si le réseau pousse l’eau à l’envers, le clapet se ferme et l’installation reste à l’abri.',
      ar: 'إذا دفعت الشبكة الماء بالعكس ينغلق الصمام وتبقى التجهيزات في مأمن.',
      en: 'If the network pushes water backwards, the valve closes and the plumbing stays safe.',
    }
  ),
  c(
    'dio-led-12v',
    3,
    '12 V LED Indicator',
    { fr: 'Voyant LED sur 12 V', ar: 'مؤشّر LED على 12 V', en: '12 V LED Indicator' },
    'leds',
    ['LED', 'R série'],
    '12 V',
    ['LED verte', 'R = 560 Ω'],
    {
      fr: '$R = (12 - 2{,}1)/18\\,\\text{mA} \\approx 550\\,\\Omega$ → $560\\,\\Omega$ (E12). Puissance dans $R$ : $\\approx 0{,}17\\,\\text{W}$.',
      ar: '$R = (12 - 2.1)/18\\,\\text{mA} \\approx 550\\,\\Omega$ ← $560\\,\\Omega$ (E12). القدرة في $R$: $\\approx 0.17\\,\\text{W}$.',
      en: '$R = (12 - 2.1)/18\\,\\text{mA} \\approx 550\\,\\Omega$ → $560\\,\\Omega$ (E12). Power in $R$: $\\approx 0.17\\,\\text{W}$.',
    },
    { fr: 'Le robinet de réglage', ar: 'صنبور الضبط', en: 'The flow regulator' },
    {
      fr: 'La résistance est un robinet à moitié fermé : elle fixe le débit qui fait tourner la petite turbine lumineuse.',
      ar: 'المقاومة صنبور نصف مغلق: تحدّد التدفّق الذي يدير التوربين المضيء الصغير.',
      en: 'The resistor is a half-closed tap: it sets the flow that spins the little light turbine.',
    }
  ),
  c(
    'dio-led-usb',
    3,
    'USB White LED',
    { fr: 'LED blanche sur port USB 5 V', ar: 'LED بيضاء على منفذ USB 5 V', en: 'White LED on a 5 V USB Port' },
    'leds',
    ['LED blanche', 'V_F ≈ 3,2 V'],
    '5 V',
    ['LED blanche', 'R = 100 Ω'],
    {
      fr: 'Avec seulement $5 - 3{,}2 = 1{,}8\\,\\text{V}$ à absorber, la résistance est petite et le courant **sensible** à la dispersion de $V_F$ : $\\pm 0{,}2\\,\\text{V}$ change $I$ de $\\pm 2\\,\\text{mA}$.',
      ar: 'مع $5 - 3.2 = 1.8\\,\\text{V}$ فقط للامتصاص تكون المقاومة صغيرة والتيار **حسّاساً** لتشتّت $V_F$: $\\pm 0.2\\,\\text{V}$ يغيّر $I$ بـ $\\pm 2\\,\\text{mA}$.',
      en: 'With only $5 - 3.2 = 1.8\\,\\text{V}$ to drop, the resistor is small and the current is **sensitive** to $V_F$ spread: $\\pm 0.2\\,\\text{V}$ changes $I$ by $\\pm 2\\,\\text{mA}$.',
    },
    { fr: 'Peu de pression disponible', ar: 'ضغط متاح قليل', en: 'Little pressure to spare' },
    {
      fr: 'Quand la pression d’arrivée est à peine supérieure à celle qu’il faut pour ouvrir le clapet, le moindre écart change beaucoup le débit.',
      ar: 'حين يكون ضغط الوصول أعلى بالكاد مما يلزم لفتح الصمام، يغيّر أدنى فرق التدفّق كثيراً.',
      en: 'When the inlet pressure is barely above what opens the valve, the slightest difference changes the flow a lot.',
    }
  ),
  c(
    'dio-temp-sensor',
    2,
    'Diode Thermometer',
    { fr: 'Thermomètre à diode', ar: 'ميزان حرارة بدايود', en: 'Diode Thermometer' },
    'sensors',
    ['1N4148', '−2 mV/K'],
    '5 V',
    ['1N4148', 'R = 4,7 kΩ'],
    {
      fr: 'Alimentée à courant quasi constant ($\\approx 0{,}9\\,\\text{mA}$), la diode voit sa tension baisser d’environ $2\\,\\text{mV}$ par degré : un capteur de température linéaire à quelques centimes.',
      ar: 'بتغذية بتيار شبه ثابت ($\\approx 0.9\\,\\text{mA}$) ينخفض جهد الدايود بنحو $2\\,\\text{mV}$ لكل درجة: حسّاس حرارة خطّي ببضعة سنتيمات.',
      en: 'Fed at a near-constant current ($\\approx 0.9\\,\\text{mA}$), the diode voltage falls by about $2\\,\\text{mV}$ per degree: a linear temperature sensor for pennies.',
    },
    { fr: 'Le ressort qui ramollit', ar: 'النابض الذي يلين', en: 'The softening spring' },
    {
      fr: 'Plus l’eau est chaude, plus le ressort du clapet est mou : la pression d’ouverture devient un thermomètre.',
      ar: 'كلما سخن الماء لان نابض الصمام: فيصبح ضغط الفتح ميزان حرارة.',
      en: 'The hotter the water, the softer the valve spring: the opening pressure becomes a thermometer.',
    }
  ),
  c(
    'dio-charger',
    4,
    'Half-Wave Trickle Charger',
    { fr: 'Chargeur d’entretien simple alternance', ar: 'شاحن صيانة أحادي النصف', en: 'Half-Wave Trickle Charger' },
    'power',
    ['1N4007', 'Simple alternance'],
    '12 V~ (17 V crête)',
    ['Transformateur 12 V', '1N4007', 'Charge 47 Ω'],
    {
      fr: 'Le plus simple des redresseurs : une diode et un transformateur. Le courant moyen ($\\approx 105\\,\\text{mA}$ ici) suffit pour maintenir une batterie, mais la moitié du temps rien ne passe.',
      ar: 'أبسط المقوّمات: دايود ومحوّل. يكفي التيار المتوسط (هنا $\\approx 105\\,\\text{mA}$) لصيانة بطارية، لكن لا يمرّ شيء نصف الوقت.',
      en: 'The simplest rectifier: one diode and a transformer. The mean current (here $\\approx 105\\,\\text{mA}$) is enough to maintain a battery, but nothing flows half the time.',
    },
    { fr: 'La pompe à un clapet', ar: 'مضخة بصمام واحد', en: 'The one-valve pump' },
    {
      fr: 'Le piston va et vient, mais l’eau n’avance que pendant la poussée.',
      ar: 'يذهب المكبس ويجيء، لكن الماء لا يتقدّم إلا أثناء الدفع.',
      en: 'The piston goes back and forth, but water only moves on the push stroke.',
    }
  ),
  c(
    'dio-psu-12v',
    6,
    'Unregulated 15 V Supply',
    { fr: 'Alimentation non régulée pont + 2200 µF', ar: 'تغذية غير منظّمة جسر + 2200 µF', en: 'Unregulated Supply: Bridge + 2200 µF' },
    'power',
    ['Pont', 'Filtrage'],
    '12 V~ (17 V crête)',
    ['4 × 1N4007', 'C = 2200 µF / 35 V', 'R_L = 120 Ω'],
    {
      fr: 'La base de toute alimentation linéaire : transformateur, pont, gros condensateur. On obtient $\\approx 15\\,\\text{V}$ avec $\\approx 0{,}45\\,\\text{V}$ d’ondulation, prêts pour un régulateur 7812.',
      ar: 'أساس كل تغذية خطّية: محوّل، جسر، مكثّف كبير. نحصل على $\\approx 15\\,\\text{V}$ مع تموّج $\\approx 0.45\\,\\text{V}$، جاهزة لمنظّم 7812.',
      en: 'The heart of every linear supply: transformer, bridge, big capacitor. You get $\\approx 15\\,\\text{V}$ with $\\approx 0.45\\,\\text{V}$ ripple, ready for a 7812 regulator.',
    },
    { fr: 'Le château d’eau', ar: 'الخزّان المرتفع', en: 'The water tower' },
    {
      fr: 'Le pont remplit le réservoir deux fois par cycle ; la ville puise dedans en continu.',
      ar: 'يملأ الجسر الخزّان مرتين في كل دورة؛ وتسحب المدينة منه باستمرار.',
      en: 'The bridge fills the tower twice per cycle; the town draws from it continuously.',
    }
  ),
  c(
    'dio-psu-ct',
    5,
    'Centre-Tap Supply',
    { fr: 'Alimentation à point milieu filtrée', ar: 'تغذية بنقطة وسطى مرشَّحة', en: 'Filtered Centre-Tap Supply' },
    'power',
    ['Point milieu', '2 diodes'],
    '2 × 12 V crête',
    ['2 × 1N4007', 'C = 1000 µF', 'R_L = 100 Ω'],
    {
      fr: 'Une seule chute de diode au lieu de deux : utile pour les basses tensions. En contrepartie, chaque diode doit tenir $2\\hat V$ en inverse.',
      ar: 'هبوط دايود واحد بدل اثنين: مفيد في الجهود المنخفضة. وبالمقابل يجب أن يتحمّل كل دايود $2\\hat V$ عكسياً.',
      en: 'Only one diode drop instead of two: handy at low voltage. In exchange each diode must withstand $2\\hat V$ in reverse.',
    },
    { fr: 'Deux pompes en opposition', ar: 'مضختان متعاكستان', en: 'Two opposing pumps' },
    {
      fr: 'Chaque moitié du transformateur pousse à son tour à travers son propre clapet.',
      ar: 'يدفع كل نصف من المحوّل بدوره عبر صمامه الخاص.',
      en: 'Each half of the transformer pushes in turn through its own valve.',
    }
  ),
  c(
    'dio-audio-limiter',
    7,
    'Diode Distortion / Limiter',
    { fr: 'Limiteur audio (distorsion à diodes)', ar: 'محدّد صوتي (تشويه بالدايودات)', en: 'Audio Limiter (Diode Distortion)' },
    'audio',
    ['2 × 1N4148', 'Tête-bêche'],
    'Signal ±2 V',
    ['R = 2,2 kΩ', '2 × 1N4148'],
    {
      fr: 'Deux 1N4148 tête-bêche écrêtent le signal vers $\\pm 0{,}6\\,\\text{V}$ : c’est le cœur des pédales de distorsion et des protections d’entrée de casque.',
      ar: 'دايودا 1N4148 متعاكسان يقصّان الإشارة قرب $\\pm 0.6\\,\\text{V}$: هذا قلب دوّاسات التشويه وحمايات مدخل السمّاعات.',
      en: 'Two antiparallel 1N4148 clip the signal near $\\pm 0.6\\,\\text{V}$: the heart of distortion pedals and headphone input protection.',
    },
    { fr: 'Deux soupapes', ar: 'صمامان', en: 'Two relief valves' },
    {
      fr: 'Une soupape pour la surpression, une pour la dépression : la pression reste dans une fenêtre étroite.',
      ar: 'صمام لفرط الضغط وآخر لانخفاضه: يبقى الضغط في نافذة ضيّقة.',
      en: 'One valve for over-pressure, one for vacuum: the pressure stays in a narrow window.',
    }
  ),
  c(
    'dio-input-protect',
    7,
    'MCU Input Protection',
    { fr: 'Protection d’entrée de microcontrôleur', ar: 'حماية مدخل متحكّم دقيق', en: 'Microcontroller Input Protection' },
    'testers',
    ['Écrêteur polarisé', 'V_CC + 0,6 V'],
    '5 V + signal ±12 V',
    ['R = 1 kΩ', '1N4148 vers +5 V'],
    {
      fr: 'Une diode vers $V_{CC}$ limite l’entrée à $\\approx 5{,}7\\,\\text{V}$ même si le signal monte à $12\\,\\text{V}$ ; la résistance série limite le courant injecté dans le rail.',
      ar: 'دايود نحو $V_{CC}$ يحدّ المدخل عند $\\approx 5.7\\,\\text{V}$ حتى لو صعدت الإشارة إلى $12\\,\\text{V}$؛ وتحدّ المقاومة على التوالي التيار المحقون في الخط.',
      en: 'A diode to $V_{CC}$ limits the input to $\\approx 5.7\\,\\text{V}$ even if the signal reaches $12\\,\\text{V}$; the series resistor limits the current injected into the rail.',
    },
    { fr: 'Le trop-plein vers un bassin', ar: 'الفائض نحو حوض', en: 'Overflow to a basin' },
    {
      fr: 'Au-delà d’un certain niveau, l’eau déborde dans un bassin voisin au lieu de noyer la machine.',
      ar: 'بعد مستوى معيّن يفيض الماء في حوض مجاور بدل أن يُغرق الآلة.',
      en: 'Beyond a certain level, water spills into a nearby basin instead of flooding the machine.',
    }
  ),
  c(
    'dio-dc-restorer',
    7,
    'DC Restorer (Clamp)',
    { fr: 'Restitution de composante continue', ar: 'استرجاع المركّبة المستمرة', en: 'DC Restorer (Clamp)' },
    'testers',
    ['Clamp', 'C + diode'],
    'Signal ±5 V',
    ['C = 1 µF', '1N4148', 'R_L = 100 kΩ'],
    {
      fr: 'Le condensateur se charge à la crête et reste chargé : le signal est **décalé** pour que son sommet soit collé à $+0{,}6\\,\\text{V}$. Utilisé en vidéo et dans les multiplicateurs de tension.',
      ar: 'يُشحن المكثّف عند القمّة ويبقى مشحوناً: **تُزاح** الإشارة لتلتصق قمّتها بـ $+0.6\\,\\text{V}$. يُستعمل في الفيديو ومضاعِفات الجهد.',
      en: 'The capacitor charges at the peak and stays charged: the signal is **shifted** so its top sits at $+0.6\\,\\text{V}$. Used in video and voltage multipliers.',
    },
    { fr: 'L’écluse', ar: 'الهويس', en: 'The canal lock' },
    {
      fr: 'Le bateau (le signal) garde sa forme, seul le niveau de l’eau sous lui change.',
      ar: 'يحتفظ القارب (الإشارة) بشكله، ولا يتغيّر إلا مستوى الماء تحته.',
      en: 'The boat (the signal) keeps its shape; only the water level beneath it changes.',
    }
  ),
  c(
    'dio-relay-flyback',
    8,
    'Relay Freewheel Diode',
    { fr: 'Diode de roue libre sur relais', ar: 'دايود عجلة حرّة على مرحّل', en: 'Relay Freewheel Diode' },
    'power',
    ['1N4148', 'BC337'],
    '12 V',
    ['Relais 12 V 240 Ω', 'BC337', '1N4148'],
    {
      fr: 'La diode en antiparallèle sur la bobine limite le collecteur à $V_s + 0{,}7\\,\\text{V}$ au lieu de laisser le transistor partir en avalanche à chaque coupure.',
      ar: 'الدايود معاكس التوازي على الوشيعة يحدّ المجمّع عند $V_s + 0.7\\,\\text{V}$ بدل ترك الترانزستور ينهار عند كل قطع.',
      en: 'The diode across the coil limits the collector to $V_s + 0.7\\,\\text{V}$ instead of letting the transistor avalanche at every turn-off.',
    },
    { fr: 'Le by-pass anti-bélier', ar: 'الممرّ الجانبي ضد المطرقة المائية', en: 'The anti-hammer bypass' },
    {
      fr: 'Quand on ferme le robinet, l’eau lancée tourne dans une petite boucle au lieu de frapper le tuyau.',
      ar: 'حين نغلق الصنبور يدور الماء المندفع في حلقة صغيرة بدل أن يضرب الأنبوب.',
      en: 'When the tap closes, the moving water circulates in a small loop instead of hammering the pipe.',
    }
  ),
  c(
    'dio-fast-release',
    8,
    'Fast-Release Clamp (Diode + Zener)',
    { fr: 'Relâchement rapide : diode + Zener', ar: 'تحرّر سريع: دايود + زينر', en: 'Fast Release: Diode + Zener' },
    'power',
    ['1N4148', 'Zener 24 V'],
    '12 V',
    ['Relais 12 V 240 Ω', 'BC337', '1N4148 + Zener 24 V'],
    {
      fr: 'En série avec la diode, une Zener de $24\\,\\text{V}$ laisse monter le collecteur à $\\approx 37\\,\\text{V}$ : le courant s’éteint environ $7\\times$ plus vite et le relais retombe sans délai, sans atteindre l’avalanche ($60\\,\\text{V}$).',
      ar: 'زينر $24\\,\\text{V}$ على التوالي مع الدايود يترك المجمّع يصعد إلى $\\approx 37\\,\\text{V}$: فينطفئ التيار أسرع بنحو $7$ مرات ويتحرّر المرحّل دون تأخير، دون بلوغ الانهيار ($60\\,\\text{V}$).',
      en: 'In series with the diode, a $24\\,\\text{V}$ Zener lets the collector rise to $\\approx 37\\,\\text{V}$: the current dies about $7\\times$ faster and the relay drops out promptly, without reaching avalanche ($60\\,\\text{V}$).',
    },
    { fr: 'Un by-pass avec frein', ar: 'ممرّ جانبي بمكبح', en: 'A bypass with a brake' },
    {
      fr: 'La boucle de dérivation contient une vanne tarée : l’eau s’arrête plus vite, sans coup de bélier.',
      ar: 'تحتوي حلقة التحويل صماماً معايَراً: يتوقف الماء أسرع دون مطرقة مائية.',
      en: 'The bypass loop has a pressure-set valve: the water stops faster, with no hammer.',
    }
  ),
  c(
    'dio-smps-output',
    9,
    'Switch-Mode Supply Output Rectifier',
    { fr: 'Redresseur de sortie d’une alimentation à découpage', ar: 'مقوّم خرج مصدر تغذية بالتقطيع', en: 'Switch-Mode Supply Output Rectifier' },
    'power',
    ['Schottky', '1N5819'],
    '6 V crête',
    ['4 × 1N5819', 'C = 1000 µF', 'Charge 22 Ω'],
    {
      fr: 'Sur un secondaire de $6\\,\\text{V}$ crête, un pont de Schottky rend $\\approx 4{,}4\\,\\text{V}$ là où un pont de 1N4007 n’en rend que $\\approx 3{,}5\\,\\text{V}$ : deux seuils de $\\approx 0{,}45\\,\\text{V}$ au lieu de deux de $\\approx 0{,}9\\,\\text{V}$. À haute fréquence elle commute en plus sans recouvrement.',
      ar: 'على ثانوي ذروته $6\\,\\text{V}$ تعطي قنطرة شوتكي $\\approx 4.4\\,\\text{V}$ بينما لا تعطي قنطرة 1N4007 إلا $\\approx 3.5\\,\\text{V}$: عتبتان بـ $\\approx 0.45\\,\\text{V}$ بدل عتبتين بـ $\\approx 0.9\\,\\text{V}$. وعند التردد العالي تبدّل أيضاً دون استرداد.',
      en: 'On a $6\\,\\text{V}$-peak secondary, a Schottky bridge delivers $\\approx 4.4\\,\\text{V}$ where a 1N4007 bridge only gives $\\approx 3.5\\,\\text{V}$: two thresholds of $\\approx 0.45\\,\\text{V}$ instead of two of $\\approx 0.9\\,\\text{V}$. At high frequency it also switches with no recovery.',
    },
    { fr: 'Deux portillons légers', ar: 'بوّابتان خفيفتان', en: 'Two Light Gates' },
    {
      fr: 'Le courant franchit deux portillons en série : plus ils sont légers, plus il reste de pression à la sortie.',
      ar: 'يعبر التيار بوّابتين على التوالي: وكلما خفّتا بقي ضغط أكبر عند الخرج.',
      en: 'The current goes through two gates in series: the lighter they are, the more pressure is left at the output.',
    }
  ),
];
