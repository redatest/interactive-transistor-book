import { CatalogCircuit } from '../types';
import { createDefaultInductorParams, InductorSimParams } from '../utils/inductorPhysics';

/** Simulator presets for every chapter example of the inductor track. */
export function buildInductorParams(chapterId: number, exampleId?: string): InductorSimParams {
  const ex = exampleId ?? '';
  const d = (o: Partial<InductorSimParams>) => createDefaultInductorParams({ chapterId, exampleId: ex, ...o });
  switch (chapterId) {
    case 1:
      return d({ exampleId: ex || 'coil-air', topology: 'solenoid', turns: 100, lengthMM: 50, diameterMM: 20, mur: ex === 'coil-ferrite' ? 50 : 1, currentA: 1 });
    case 2:
      return d({ exampleId: ex || 'solenoid-formula', topology: 'solenoid', plotMode: 'alt', turns: ex === 'double-turns' ? 400 : 200, lengthMM: 40, diameterMM: 10, mur: 1, currentA: 1 });
    case 3:
      return d({ exampleId: ex || 'didt-ramp', topology: 'didt', inductanceMH: 10, currentA: 1, riseMs: 2, fallMs: ex === 'didt-abrupt' ? 0.01 : 2 });
    case 4:
      return ex === 'energy-release'
        ? d({ topology: 'energy', inductanceMH: 100, currentA: 0.5, resistanceOhm: 1000 })
        : d({ exampleId: ex || 'energy-store', topology: 'energy', plotMode: 'alt', inductanceMH: 10, currentA: 2, resistanceOhm: 10 });
    case 5:
      return ex === 'xl-frequency'
        ? d({ topology: 'ac-reactance', plotMode: 'alt', inductanceMH: 1, freqHz: 10000, voltageV: 5, resistanceOhm: 47 })
        : d({ exampleId: ex || 'xl-mains', topology: 'ac-reactance', inductanceMH: 100, freqHz: 50, voltageV: 12, resistanceOhm: 10 });
    case 6:
      if (ex === 'parallel-2') return d({ topology: 'combination', combination: 'parallel', coilCount: 2, inductanceMH: 10, l2MH: 10, l3MH: 47 });
      if (ex === 'parallel-3') return d({ topology: 'combination', combination: 'parallel', coilCount: 3, inductanceMH: 10, l2MH: 22, l3MH: 47 });
      return d({ exampleId: ex || 'series-2', topology: 'combination', combination: 'series', coilCount: 2, inductanceMH: 10, l2MH: 22, l3MH: 47 });
    case 7:
      return ex === 'mutual-coupling'
        ? d({ topology: 'transformer', turns: 50, n2: 50, inductanceMH: 0.1, freqHz: 100000, voltageV: 5, resistanceOhm: 50, kCoupling: 0.3 })
        : d({ exampleId: ex || 'transfo-step-down', topology: 'transformer', turns: 1150, n2: 60, inductanceMH: 5000, freqHz: 50, voltageV: 230, resistanceOhm: 10, kCoupling: 0.99 });
    case 8:
      return d({ exampleId: ex || 'rl-rise', topology: 'rl-transient', voltageV: 12, resistanceOhm: 100, inductanceMH: 100, rlPhase: ex === 'rl-decay' ? 'decay' : 'rise', timeRatioTau: 1 });
    case 9:
      return ex === 'saturation'
        ? d({ topology: 'real-coil', plotMode: 'alt', inductanceUH: 22, resistanceOhm: 0.05, cpPF: 5, freqHz: 200000, currentA: 2, isatA: 3 })
        : d({ exampleId: ex || 'srf-q', topology: 'real-coil', inductanceUH: 100, resistanceOhm: 0.2, cpPF: 10, freqHz: 100000, currentA: 0.5, isatA: 3 });
    case 10:
      if (ex === 'lc-filter') return d({ topology: 'lc-filter', inductanceMH: 1, capacitanceUF: 10, resistanceOhm: 10, freqHz: 10000 });
      if (ex === 'relay-flyback') return d({ topology: 'relay-flyback', inductanceMH: 200, resistanceOhm: 400, voltageV: 12, flybackDiode: true });
      return d({ exampleId: ex || 'buck-ripple', topology: 'buck', voltageV: 12, voutV: 5, freqHz: 200000, inductanceUH: 22, currentA: 2 });
    default:
      return d({});
  }
}

/** Link between a catalog circuit and the simulator preset it opens. */
export const INDUCTOR_CATALOG_PRESETS: Record<string, { chapterId: number; exampleId: string; overrides?: Partial<InductorSimParams> }> = {
  'ind-air-coil': { chapterId: 2, exampleId: 'solenoid-formula', overrides: { turns: 30, lengthMM: 15, diameterMM: 8 } },
  'ind-ferrite-antenna': { chapterId: 1, exampleId: 'coil-ferrite', overrides: { turns: 60, lengthMM: 25, diameterMM: 10, mur: 80 } },
  'ind-relay-flyback': { chapterId: 10, exampleId: 'relay-flyback' },
  'ind-buck-5v': { chapterId: 10, exampleId: 'buck-ripple' },
  'ind-lc-supply-filter': { chapterId: 10, exampleId: 'lc-filter', overrides: { inductanceMH: 0.1, capacitanceUF: 100, resistanceOhm: 5, freqHz: 20000 } },
  'ind-speaker-crossover': { chapterId: 5, exampleId: 'xl-frequency', overrides: { inductanceMH: 0.47, resistanceOhm: 8, voltageV: 4, freqHz: 2700 } },
  'ind-mains-transformer': { chapterId: 7, exampleId: 'transfo-step-down' },
  'ind-wireless-charger': { chapterId: 7, exampleId: 'mutual-coupling', overrides: { inductanceMH: 0.024, kCoupling: 0.5, freqHz: 140000, resistanceOhm: 10 } },
  'ind-rl-delay': { chapterId: 8, exampleId: 'rl-rise' },
  'ind-ignition-spike': { chapterId: 3, exampleId: 'didt-abrupt', overrides: { inductanceMH: 5, currentA: 6, riseMs: 3, fallMs: 0.02 } },
  'ind-choke-saturation': { chapterId: 9, exampleId: 'saturation' },
  'ind-rf-choke': { chapterId: 9, exampleId: 'srf-q', overrides: { inductanceUH: 10, resistanceOhm: 0.5, cpPF: 2.5, freqHz: 2000000 } },
};

export function buildInductorCatalogParams(circuitId: string): InductorSimParams {
  const preset = INDUCTOR_CATALOG_PRESETS[circuitId] ?? { chapterId: 1, exampleId: 'coil-air' };
  return { ...buildInductorParams(preset.chapterId, preset.exampleId), ...(preset.overrides ?? {}) };
}

export const INDUCTOR_CATALOG: CatalogCircuit[] = [
  {
    id: 'ind-air-coil',
    page: 2,
    title: 'Air-Core Coil Design',
    titleBi: { fr: 'Concevoir une bobine à air', ar: 'تصميم وشيعة هوائية', en: 'Designing an Air-Core Coil' },
    category: 'basics',
    transistors: ['L = µ0N²A/l'],
    supply: '—',
    parts: ['30 spires', 'Ø 8 mm', 'l = 15 mm', 'Fil émaillé 0.5 mm'],
    concept: {
      fr: 'Calculez l’inductance d’une petite bobine HF de 30 spires et voyez comment $N$, le diamètre et la longueur la modifient.',
      ar: 'احسب محاثة وشيعة صغيرة عالية التردد من 30 لفّة ولاحظ كيف يغيّرها $N$ والقطر والطول.',
      en: 'Compute the inductance of a small 30-turn RF coil and see how $N$, diameter and length change it.',
    },
    analogyTitle: { fr: 'La taille du volant', ar: 'حجم الحذّافة', en: 'The size of the flywheel' },
    analogyText: {
      fr: 'Plus de spires et un plus grand diamètre, c’est un volant **plus lourd** : plus d’inertie électrique.',
      ar: 'لفّات أكثر وقطر أكبر يعنيان حذّافة **أثقل**: قصوراً كهربائياً أكبر.',
      en: 'More turns and a bigger diameter make a **heavier** flywheel: more electrical inertia.',
    },
  },
  {
    id: 'ind-ferrite-antenna',
    page: 1,
    title: 'AM Ferrite Rod Antenna',
    titleBi: { fr: 'Antenne ferrite de récepteur AM', ar: 'هوائي فريت لمستقبل AM', en: 'AM Receiver Ferrite Antenna' },
    category: 'sensors',
    transistors: ['Ferrite', 'µr,eff'],
    supply: '—',
    parts: ['Barreau ferrite Ø 10 mm', '60 spires', 'µr,eff ≈ 80'],
    concept: {
      fr: 'Le barreau de ferrite **concentre le champ** de l’onde radio : avec seulement 60 spires on obtient environ $1{,}1\\,\\text{mH}$.',
      ar: 'يركّز قضيب الفريت **حقل** الموجة الراديوية: بستين لفّة فقط نحصل على حوالي $1.1\\,\\text{mH}$.',
      en: 'The ferrite rod **concentrates the field** of the radio wave: with only 60 turns, about $1.1\\,\\text{mH}$ is obtained.',
    },
    analogyTitle: { fr: 'Un entonnoir à champ', ar: 'قمع للحقل', en: 'A field funnel' },
    analogyText: {
      fr: 'La ferrite agit comme un entonnoir qui rassemble les lignes de champ dans la bobine.',
      ar: 'يعمل الفريت كقمع يجمع خطوط الحقل داخل الوشيعة.',
      en: 'The ferrite acts like a funnel gathering field lines into the coil.',
    },
  },
  {
    id: 'ind-relay-flyback',
    page: 10,
    title: 'Relay Driver with Flyback Diode',
    titleBi: { fr: 'Commande de relais avec diode de roue libre', ar: 'التحكم بمرحّل مع دايود الحماية', en: 'Relay Driver With Flyback Diode' },
    category: 'power',
    transistors: ['BC547', '1N4007'],
    supply: '12 V',
    parts: ['Relais 12 V / 400 Ω', '1N4007', 'BC547', 'R_B 4.7 kΩ'],
    concept: {
      fr: 'Comparez la tension sur le collecteur au relâchement du relais **avec et sans diode** : $12{,}7\\,\\text{V}$ contre plus d’un kilovolt dans le modèle.',
      ar: 'قارن الجهد على المجمّع عند تحرّر المرحّل **مع الدايود ودونه**: $12.7\\,\\text{V}$ مقابل أكثر من كيلوفولت في النموذج.',
      en: 'Compare the collector voltage when the relay releases **with and without the diode**: $12.7\\,\\text{V}$ versus over a kilovolt in the model.',
    },
    analogyTitle: { fr: 'La soupape anti-bélier', ar: 'صمام منع المطرقة المائية', en: 'The anti-hammer valve' },
    analogyText: {
      fr: 'La diode est une soupape qui laisse l’eau tourner en boucle quand la vanne se ferme.',
      ar: 'الدايود صمام يترك الماء يدور في حلقة عندما يُغلق الصنبور.',
      en: 'The diode is a valve letting the water loop around when the tap closes.',
    },
  },
  {
    id: 'ind-buck-5v',
    page: 10,
    title: '12 V → 5 V Buck Converter',
    titleBi: { fr: 'Convertisseur Buck 12 V → 5 V / 2 A', ar: 'محوّل Buck من 12 V إلى 5 V / 2 A', en: '12 V → 5 V / 2 A Buck Converter' },
    category: 'power',
    transistors: ['MOSFET', 'Self 22 µH'],
    supply: '12 V',
    parts: ['L = 22 µH (I_sat ≥ 3 A)', 'f = 200 kHz', 'Diode Schottky SS34', 'C_out 100 µF'],
    concept: {
      fr: 'Dimensionnez la self d’un abaisseur : ondulation $\\Delta I_L$, courant crête et passage en mode discontinu à faible charge.',
      ar: 'حدّد أبعاد وشيعة محوّل خافض: التموّج $\\Delta I_L$ والتيار الأقصى والانتقال إلى النمط المتقطّع عند حمل ضعيف.',
      en: 'Size a step-down converter’s choke: ripple $\\Delta I_L$, peak current and entry into discontinuous mode at light load.',
    },
    analogyTitle: { fr: 'Le volant lisse les à-coups', ar: 'الحذّافة تنعّم الدفعات', en: 'The flywheel smooths the jolts' },
    analogyText: {
      fr: 'Le transistor donne des coups de pompe, la bobine les transforme en débit presque constant.',
      ar: 'يعطي الترانزستور دفعات ضخّ، وتحوّلها الوشيعة إلى تدفق شبه ثابت.',
      en: 'The transistor gives pump strokes, the coil turns them into an almost constant flow.',
    },
  },
  {
    id: 'ind-lc-supply-filter',
    page: 10,
    title: 'LC Supply Filter',
    titleBi: { fr: 'Filtre LC d’alimentation (100 µH + 100 µF)', ar: 'مرشح LC للتغذية (100 µH + 100 µF)', en: 'LC Supply Filter (100 µH + 100 µF)' },
    category: 'power',
    transistors: ['LC', '−40 dB/dec'],
    supply: '5 V',
    parts: ['L = 100 µH', 'C = 100 µF', 'Charge 5 Ω'],
    concept: {
      fr: 'Un filtre LC placé avant un circuit sensible bloque l’ondulation de découpage à $20\\,\\text{kHz}$. Attention au pic de résonance à $f_0$.',
      ar: 'مرشح LC يوضع قبل دارة حسّاسة يحجب تموّج التقطيع عند $20\\,\\text{kHz}$. انتبه إلى قمة الرنين عند $f_0$.',
      en: 'An LC filter placed before a sensitive circuit blocks the $20\\,\\text{kHz}$ switching ripple. Beware of the resonance peak at $f_0$.',
    },
    analogyTitle: { fr: 'Volant + réservoir', ar: 'حذّافة + خزّان', en: 'Flywheel + reservoir' },
    analogyText: {
      fr: 'La bobine refuse les variations rapides de débit, le condensateur absorbe celles de pression.',
      ar: 'ترفض الوشيعة التغيّرات السريعة للتدفق، ويمتصّ المكثف تغيّرات الضغط.',
      en: 'The coil refuses fast flow changes, the capacitor absorbs pressure changes.',
    },
  },
  {
    id: 'ind-speaker-crossover',
    page: 5,
    title: 'Loudspeaker Crossover Coil',
    titleBi: { fr: 'Self de filtre pour haut-parleur de graves', ar: 'وشيعة مرشح لمكبّر صوت الترددات المنخفضة', en: 'Woofer Crossover Coil' },
    category: 'audio',
    transistors: ['R-L', '6 dB/oct'],
    supply: '4 V~',
    parts: ['L = 0.47 mH', 'HP 8 Ω', 'f_c ≈ 2.7 kHz'],
    concept: {
      fr: 'Une self en série avec un haut-parleur de $8\\,\\Omega$ coupe les aigus au-dessus de $f_c = R/(2\\pi L) \\approx 2{,}7\\,\\text{kHz}$.',
      ar: 'وشيعة على التوالي مع مكبّر صوت $8\\,\\Omega$ تقطع الترددات الحادّة فوق $f_c = R/(2\\pi L) \\approx 2.7\\,\\text{kHz}$.',
      en: 'A coil in series with an $8\\,\\Omega$ speaker cuts the treble above $f_c = R/(2\\pi L) \\approx 2.7\\,\\text{kHz}$.',
    },
    analogyTitle: { fr: 'Trop lourd pour vibrer vite', ar: 'أثقل من أن يهتزّ بسرعة', en: 'Too heavy to vibrate fast' },
    analogyText: {
      fr: 'Le volant suit les basses lentes mais refuse les aigus rapides.',
      ar: 'تتبع الحذّافة الترددات المنخفضة البطيئة لكنها ترفض الترددات الحادّة السريعة.',
      en: 'The flywheel follows slow bass but refuses fast treble.',
    },
  },
  {
    id: 'ind-mains-transformer',
    page: 7,
    title: '230 V / 12 V Mains Transformer',
    titleBi: { fr: 'Transformateur secteur 230 V / 12 V', ar: 'محوّل الشبكة 230 V / 12 V', en: '230 V / 12 V Mains Transformer' },
    category: 'power',
    transistors: ['N₁/N₂', 'k ≈ 0.99'],
    supply: '230 V~',
    parts: ['N₁ = 1150 sp.', 'N₂ = 60 sp.', 'Charge 10 Ω'],
    concept: {
      fr: 'Le rapport des spires fixe la tension, la charge fixe le courant. Observez le **courant magnétisant** qui circule même à vide.',
      ar: 'تحدّد نسبة اللفّات الجهد، ويحدّد الحمل التيار. لاحظ **تيار المغنطة** الذي يمرّ حتى دون حمل.',
      en: 'The turns ratio sets the voltage, the load sets the current. Watch the **magnetising current** flowing even with no load.',
    },
    analogyTitle: { fr: 'Poulies reliées par courroie', ar: 'بكرتان يربطهما سير', en: 'Pulleys linked by a belt' },
    analogyText: {
      fr: 'Grande poulie au primaire, petite au secondaire : moins de tension, plus de courant.',
      ar: 'بكرة كبيرة في الابتدائي وصغيرة في الثانوي: جهد أقل وتيار أكبر.',
      en: 'Big pulley on the primary, small on the secondary: less voltage, more current.',
    },
  },
  {
    id: 'ind-wireless-charger',
    page: 7,
    title: 'Wireless Charging Coils',
    titleBi: { fr: 'Bobines de recharge sans fil (couplage k = 0,5)', ar: 'وشائع الشحن اللاسلكي (اقتران k = 0.5)', en: 'Wireless Charging Coils (Coupling k = 0.5)' },
    category: 'power',
    transistors: ['k < 1', 'M'],
    supply: '5 V~',
    parts: ['L₁ = L₂ = 24 µH', 'f = 140 kHz', 'Charge 10 Ω'],
    concept: {
      fr: 'Deux bobines plates séparées par quelques millimètres : faites varier $k$ et voyez la tension reçue s’effondrer quand on éloigne le téléphone.',
      ar: 'وشيعتان مسطّحتان تفصلهما بضعة مليمترات: غيّر $k$ وشاهد الجهد المستقبَل ينهار عند إبعاد الهاتف.',
      en: 'Two flat coils a few millimetres apart: vary $k$ and watch the received voltage collapse as the phone is moved away.',
    },
    analogyTitle: { fr: 'Une courroie qui patine', ar: 'سير ينزلق', en: 'A slipping belt' },
    analogyText: {
      fr: 'Moins les bobines sont proches, plus la courroie magnétique patine.',
      ar: 'كلما ابتعدت الوشيعتان انزلق السير المغناطيسي أكثر.',
      en: 'The further apart the coils, the more the magnetic belt slips.',
    },
  },
  {
    id: 'ind-rl-delay',
    page: 8,
    title: 'RL Current Build-Up',
    titleBi: { fr: 'Établissement du courant dans un circuit RL', ar: 'نشوء التيار في دارة RL', en: 'Current Build-Up in an RL Circuit' },
    category: 'basics',
    transistors: ['τ = L/R'],
    supply: '12 V',
    parts: ['L = 100 mH', 'R = 100 Ω', 'τ = 1 ms'],
    concept: {
      fr: 'Mesurez $\\tau$ sur la courbe : $63\\,\\%$ du courant final à $t = \\tau$. Changez $R$ et vérifiez que $\\tau = L/R$.',
      ar: 'قِس $\\tau$ على المنحنى: $63\\,\\%$ من التيار النهائي عند $t = \\tau$. غيّر $R$ وتحقّق من أن $\\tau = L/R$.',
      en: 'Measure $\\tau$ on the curve: $63\\,\\%$ of the final current at $t = \\tau$. Change $R$ and check that $\\tau = L/R$.',
    },
    analogyTitle: { fr: 'Le volant qui démarre', ar: 'الحذّافة عند الانطلاق', en: 'The flywheel starting up' },
    analogyText: {
      fr: 'Le débit s’approche de sa valeur finale de plus en plus lentement.',
      ar: 'يقترب التدفق من قيمته النهائية ببطء متزايد.',
      en: 'The flow approaches its final value more and more slowly.',
    },
  },
  {
    id: 'ind-ignition-spike',
    page: 3,
    title: 'Ignition-Coil Style Spike',
    titleBi: { fr: 'Surtension type bobine d’allumage', ar: 'جهد زائد على طريقة وشيعة الإشعال', en: 'Ignition-Coil Style Spike' },
    category: 'testers',
    transistors: ['u = L di/dt'],
    supply: '12 V',
    parts: ['L = 5 mH', 'I = 6 A', 't_coupure = 20 µs'],
    concept: {
      fr: 'Couper $6\\,\\text{A}$ en $20\\,\\mu\\text{s}$ dans $5\\,\\text{mH}$ produit $-1{,}5\\,\\text{kV}$ au primaire : le secondaire d’une vraie bobine d’allumage multiplie encore cette tension par son rapport de spires.',
      ar: 'قطع $6\\,\\text{A}$ خلال $20\\,\\mu\\text{s}$ في $5\\,\\text{mH}$ يُنتج $-1.5\\,\\text{kV}$ على الابتدائي: ويضاعف ثانوي وشيعة الإشعال الحقيقية هذا الجهد بنسبة لفّاته.',
      en: 'Cutting $6\\,\\text{A}$ in $20\\,\\mu\\text{s}$ in $5\\,\\text{mH}$ produces $-1.5\\,\\text{kV}$ on the primary: a real ignition coil’s secondary multiplies this further by its turns ratio.',
    },
    analogyTitle: { fr: 'Coup de bélier volontaire', ar: 'مطرقة مائية مقصودة', en: 'Deliberate water hammer' },
    analogyText: {
      fr: 'Ici, on veut le coup de bélier : il produit l’étincelle de la bougie.',
      ar: 'هنا نريد المطرقة المائية: فهي تُنتج شرارة الشمعة.',
      en: 'Here we want the water hammer: it produces the spark-plug spark.',
    },
  },
  {
    id: 'ind-choke-saturation',
    page: 9,
    title: 'Power Choke Saturation',
    titleBi: { fr: 'Saturation d’une self de puissance', ar: 'تشبّع وشيعة القدرة', en: 'Power Choke Saturation' },
    category: 'testers',
    transistors: ['I_sat', 'L_eff'],
    supply: '—',
    parts: ['L₀ = 22 µH', 'I_sat = 3 A', 'R_DC = 50 mΩ'],
    concept: {
      fr: 'Augmentez le courant continu et regardez $L$ chuter : au-delà de $I_{sat}$, la self ne remplit plus son rôle.',
      ar: 'زِد التيار المستمر وراقب انخفاض $L$: فوق $I_{sat}$ لا تعود الوشيعة تؤدّي دورها.',
      en: 'Raise the DC current and watch $L$ drop: beyond $I_{sat}$, the choke no longer does its job.',
    },
    analogyTitle: { fr: 'Le volant qui patine', ar: 'الحذّافة التي تنزلق', en: 'The slipping flywheel' },
    analogyText: {
      fr: 'Trop de débit et le volant glisse sur son arbre : il ne freine plus rien.',
      ar: 'تدفق زائد فتنزلق الحذّافة على محورها: فلا تكبح شيئاً.',
      en: 'Too much flow and the flywheel slips on its shaft: it no longer brakes anything.',
    },
  },
  {
    id: 'ind-rf-choke',
    page: 9,
    title: 'RF Choke Self-Resonance',
    titleBi: { fr: 'Self d’arrêt HF 10 µH et autorésonance', ar: 'وشيعة حجب HF بقيمة 10 µH والرنين الذاتي', en: '10 µH RF Choke and Self-Resonance' },
    category: 'testers',
    transistors: ['SRF', 'C_p'],
    supply: '—',
    parts: ['L = 10 µH', 'C_p = 2.5 pF', 'SRF ≈ 32 MHz'],
    concept: {
      fr: 'Balayez la fréquence : la self bloque bien à $2\\,\\text{MHz}$, culmine à $\\approx 32\\,\\text{MHz}$ puis devient capacitive.',
      ar: 'امسح الترددات: تحجب الوشيعة جيداً عند $2\\,\\text{MHz}$، وتبلغ القمة عند $\\approx 32\\,\\text{MHz}$ ثم تصبح سعوية.',
      en: 'Sweep the frequency: the choke blocks well at $2\\,\\text{MHz}$, peaks at $\\approx 32\\,\\text{MHz}$ then becomes capacitive.',
    },
    analogyTitle: { fr: 'L’arbre élastique', ar: 'المحور المرن', en: 'The springy shaft' },
    analogyText: {
      fr: 'Secoué trop vite, l’arbre vibre seul au lieu d’entraîner le volant.',
      ar: 'عند هزّه بسرعة مفرطة يهتزّ المحور وحده بدل أن يجرّ الحذّافة.',
      en: 'Shaken too fast, the shaft vibrates on its own instead of driving the flywheel.',
    },
  },
];
