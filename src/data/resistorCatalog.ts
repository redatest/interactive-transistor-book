import { CatalogCircuit } from '../types';
import { createDefaultResistorParams, ResistorSimParams } from '../utils/resistorPhysics';

/** Préréglages du simulateur pour chaque exemple de la filière Résistances. */
export function buildResistorParams(chapterId: number, exampleId?: string): ResistorSimParams {
  const ex = exampleId ?? '';
  const d = (o: Partial<ResistorSimParams>) => createDefaultResistorParams({ chapterId, exampleId: ex, ...o });
  switch (chapterId) {
    case 1:
      return ex === 'ohm-conductance' ? d({ topology: 'ohm', sourceV: 5, r1: 100 }) : d({ exampleId: ex || 'ohm-basic', topology: 'ohm', sourceV: 9, r1: 1000 });
    case 2:
      if (ex === 'series-res-equal-double') return d({ topology: 'series', sourceV: 12, r1: 2200, r2: 2200, nRes: 2 });
      if (ex === 'series-res-3chain') return d({ topology: 'series', sourceV: 12, r1: 1000, r2: 2200, r3: 1500, nRes: 3 });
      return d({ exampleId: ex || 'series-res-combine', topology: 'series', sourceV: 9, r1: 1000, r2: 2000, nRes: 2 });
    case 3:
      if (ex === 'parallel-res-unequal') return d({ topology: 'parallel', sourceV: 10, r1: 1000, r2: 4000, nRes: 2 });
      if (ex === 'parallel-res-3branch') return d({ topology: 'parallel', sourceV: 12, r1: 1000, r2: 2000, r3: 2000, nRes: 3 });
      return d({ exampleId: ex || 'parallel-res-equal', topology: 'parallel', sourceV: 10, r1: 1000, r2: 1000, nRes: 2 });
    case 4:
      return ex === 'power-overload'
        ? d({ topology: 'power', sourceV: 12, r1: 100, ratingW: 0.25, ambientC: 25 })
        : d({ exampleId: ex || 'power-ok', topology: 'power', sourceV: 5, r1: 220, ratingW: 0.25, ambientC: 25 });
    case 5:
      return ex === 'code-5band'
        ? d({ topology: 'tolerance', sourceV: 10, r1: 10000, r2: 10000, tolPct: 1 })
        : d({ exampleId: ex || 'code-4band', topology: 'tolerance', sourceV: 10, r1: 4700, r2: 4700, tolPct: 5 });
    case 6:
      return ex === 'tempco-copper'
        ? d({ topology: 'tempco', sourceV: 12, r1: 100, tech: 'copper', tempC: 85 })
        : d({ exampleId: ex || 'tempco-carbon', topology: 'tempco', sourceV: 5, r1: 10000, tech: 'carbon', tempC: 85 });
    case 7:
      return ex === 'pot-rheostat'
        ? d({ topology: 'pot', potMode: 'rheostat', sourceV: 9, potOhm: 1000, r1: 330, wiper: 0.5 })
        : d({ exampleId: ex || 'pot-divider', topology: 'pot', potMode: 'divider', sourceV: 5, potOhm: 10000, wiper: 0.5, loadOhm: 10000, loadOn: true });
    case 8:
      return ex === 'ldr-night'
        ? d({ topology: 'sensor', sensor: 'ldr', sensorTop: true, sourceV: 5, r2: 10000, lux: 10 })
        : d({ exampleId: ex || 'ntc-divider', topology: 'sensor', sensor: 'ntc', sensorTop: true, sourceV: 5, r2: 10000, tempC: 25 });
    default:
      return d({});
  }
}

/** Lien entre un montage du catalogue et le préréglage du simulateur. */
export const RESISTOR_CATALOG_PRESETS: Record<string, { chapterId: number; exampleId: string; overrides?: Partial<ResistorSimParams> }> = {
  'res-pullup': { chapterId: 1, exampleId: 'ohm-basic', overrides: { sourceV: 3.3, r1: 10000 } },
  'res-hv-chain': { chapterId: 2, exampleId: 'series-res-3chain', overrides: { sourceV: 300, r1: 100000, r2: 100000, r3: 100000 } },
  'res-parallel-power': { chapterId: 3, exampleId: 'parallel-res-equal', overrides: { sourceV: 5, r1: 200, r2: 200 } },
  'res-shunt': { chapterId: 4, exampleId: 'power-ok', overrides: { sourceV: 0.2, r1: 0.1, ratingW: 1 } },
  'res-dropper-hot': { chapterId: 4, exampleId: 'power-overload', overrides: { sourceV: 12, r1: 150, ratingW: 2, ambientC: 60 } },
  'res-battery-monitor': { chapterId: 5, exampleId: 'code-5band', overrides: { sourceV: 12, r1: 27000, r2: 10000, tolPct: 1 } },
  'res-winding-temp': { chapterId: 6, exampleId: 'tempco-copper', overrides: { sourceV: 24, r1: 240, tempC: 70 } },
  'res-volume': { chapterId: 7, exampleId: 'pot-divider', overrides: { sourceV: 1, potOhm: 10000, loadOhm: 47000, wiper: 0.3 } },
  'res-current-adjust': { chapterId: 7, exampleId: 'pot-rheostat' },
  'res-ntc-fan': { chapterId: 8, exampleId: 'ntc-divider', overrides: { tempC: 40 } },
  'res-pt1000': { chapterId: 8, exampleId: 'ntc-divider', overrides: { sensor: 'pt1000', sensorTop: false, sourceV: 3.3, r2: 1000, tempC: 100, plotMode: 'alt' } },
  'res-night-light': { chapterId: 8, exampleId: 'ldr-night', overrides: { lux: 2 } },
};

export function buildResistorCatalogParams(circuitId: string): ResistorSimParams {
  const preset = RESISTOR_CATALOG_PRESETS[circuitId];
  if (!preset) return buildResistorParams(1);
  return { ...buildResistorParams(preset.chapterId, preset.exampleId), ...preset.overrides };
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

export const RESISTOR_CATALOG: CatalogCircuit[] = [
  c(
    'res-pullup',
    1,
    'Pull-Up Resistor',
    { fr: 'Résistance de rappel (pull-up)', ar: 'مقاومة السحب للأعلى (pull-up)', en: 'Pull-Up Resistor' },
    'basics',
    ['Pull-up', 'Loi d’Ohm'],
    '3,3 V',
    ['10 kΩ', 'Bouton'],
    {
      fr: 'Une $10\\,\\text{k}\\Omega$ relie l’entrée d’un microcontrôleur au $3{,}3\\,\\text{V}$ : bouton relâché, l’entrée lit « 1 » ; bouton appuyé, il ne circule que $0{,}33\\,\\text{mA}$ vers la masse.',
      ar: 'مقاومة $10\\,\\text{k}\\Omega$ تصل مدخل المتحكّم الدقيق بـ $3.3\\,\\text{V}$: الزرّ محرّر فيقرأ المدخل « 1 »؛ والزرّ مضغوط فلا يمرّ إلا $0.33\\,\\text{mA}$ نحو الأرضي.',
      en: 'A $10\\,\\text{k}\\Omega$ ties a microcontroller input to $3.3\\,\\text{V}$: button released, the input reads “1”; button pressed, only $0.33\\,\\text{mA}$ flows to ground.',
    },
    { fr: 'Le ressort de porte', ar: 'نابض الباب', en: 'The door spring' },
    {
      fr: 'Un ressort ramène la porte fermée ; on peut l’ouvrir sans effort excessif. La résistance « tire » l’entrée vers le haut sans court-circuiter le bouton.',
      ar: 'يعيد النابض الباب مغلقاً؛ ويمكن فتحه دون جهد كبير. والمقاومة « تسحب » المدخل للأعلى دون أن تقصّر الزرّ.',
      en: 'A spring pulls the door shut; you can still open it without much effort. The resistor “pulls” the input high without shorting the button.',
    }
  ),
  c(
    'res-hv-chain',
    2,
    'High-Voltage Resistor Chain',
    { fr: 'Chaîne de résistances haute tension', ar: 'سلسلة مقاومات للجهد العالي', en: 'High-Voltage Resistor Chain' },
    'power',
    ['Série', 'Tension max'],
    '300 V',
    ['3 × 100 kΩ'],
    {
      fr: 'Une résistance courante ne tient que $200$ à $250\\,\\text{V}$ entre ses bornes. Trois $100\\,\\text{k}\\Omega$ en série partagent $300\\,\\text{V}$ : $100\\,\\text{V}$ et $0{,}1\\,\\text{W}$ chacune.',
      ar: 'لا تتحمّل المقاومة العادية إلا $200$ إلى $250\\,\\text{V}$ بين طرفيها. ثلاث مقاومات $100\\,\\text{k}\\Omega$ على التوالي تتقاسم $300\\,\\text{V}$: $100\\,\\text{V}$ و$0.1\\,\\text{W}$ لكلٍّ منها.',
      en: 'A common resistor only withstands $200$ to $250\\,\\text{V}$ across it. Three $100\\,\\text{k}\\Omega$ in series share $300\\,\\text{V}$: $100\\,\\text{V}$ and $0.1\\,\\text{W}$ each.',
    },
    { fr: 'Les écluses en escalier', ar: 'الأهوسة المتدرّجة', en: 'The lock staircase' },
    {
      fr: 'Un bateau descend une grande dénivellation par plusieurs écluses : aucune porte ne retient toute la hauteur d’eau.',
      ar: 'ينزل المركب فرق ارتفاع كبيراً عبر عدّة أهوسة: لا يحجز أيّ باب ارتفاع الماء كلّه.',
      en: 'A boat descends a large drop through several locks: no single gate holds back the full height of water.',
    }
  ),
  c(
    'res-parallel-power',
    3,
    'Two 200 Ω in Parallel for 0.5 W',
    { fr: 'Deux 200 Ω en parallèle pour tenir 0,5 W', ar: 'مقاومتان 200 Ω على التوازي لتحمّل 0.5 W', en: 'Two 200 Ω in Parallel for 0.5 W' },
    'power',
    ['Parallèle', 'Puissance'],
    '5 V',
    ['2 × 200 Ω ¼ W'],
    {
      fr: 'Pas de $100\\,\\Omega$ ½ W dans le tiroir ? Deux $200\\,\\Omega$ ¼ W en parallèle font $100\\,\\Omega$ et se partagent les $250\\,\\text{mW}$ : $125\\,\\text{mW}$ chacune.',
      ar: 'لا توجد مقاومة $100\\,\\Omega$ ½ W في الدرج؟ مقاومتان $200\\,\\Omega$ ¼ W على التوازي تعطيان $100\\,\\Omega$ وتتقاسمان $250\\,\\text{mW}$: $125\\,\\text{mW}$ لكلٍّ منهما.',
      en: 'No $100\\,\\Omega$ ½ W part in the drawer? Two $200\\,\\Omega$ ¼ W in parallel give $100\\,\\Omega$ and share the $250\\,\\text{mW}$: $125\\,\\text{mW}$ each.',
    },
    { fr: 'Deux caisses au péage', ar: 'شبّاكان عند الأداء', en: 'Two toll booths' },
    {
      fr: 'Deux guichets ouverts écoulent deux fois plus de voitures, et chaque guichetier n’en voit passer que la moitié.',
      ar: 'شبّاكان مفتوحان يمرّران ضعف السيارات، ولا يرى كلّ موظّف إلا نصفها.',
      en: 'Two open booths pass twice as many cars, and each attendant sees only half of them.',
    }
  ),
  c(
    'res-shunt',
    4,
    'Current-Sense Shunt',
    { fr: 'Shunt de mesure de courant', ar: 'شنت قياس التيار', en: 'Current-Sense Shunt' },
    'testers',
    ['Shunt', '0,1 Ω'],
    '2 A',
    ['0,1 Ω 1 W'],
    {
      fr: 'Un shunt de $0{,}1\\,\\Omega$ traversé par $2\\,\\text{A}$ développe $0{,}2\\,\\text{V}$, que mesure un amplificateur. Il dissipe $0{,}4\\,\\text{W}$ : un boîtier $1\\,\\text{W}$ garde la marge ×2.',
      ar: 'شنت $0.1\\,\\Omega$ يمرّ فيه $2\\,\\text{A}$ يُنتج $0.2\\,\\text{V}$ يقيسها مضخّم. ويبدّد $0.4\\,\\text{W}$: غلاف $1\\,\\text{W}$ يحفظ هامش ×2.',
      en: 'A $0.1\\,\\Omega$ shunt carrying $2\\,\\text{A}$ develops $0.2\\,\\text{V}$, measured by an amplifier. It dissipates $0.4\\,\\text{W}$: a $1\\,\\text{W}$ package keeps the ×2 margin.',
    },
    { fr: 'Le compteur d’eau', ar: 'عدّاد الماء', en: 'The water meter' },
    {
      fr: 'Un petit rétrécissement calibré crée une chute de pression proportionnelle au débit : on lit le débit en mesurant la pression.',
      ar: 'تضيّق صغير معايَر يُحدث هبوط ضغط يتناسب مع التدفّق: نقرأ التدفّق بقياس الضغط.',
      en: 'A small calibrated narrowing creates a pressure drop proportional to flow: you read the flow by measuring the pressure.',
    }
  ),
  c(
    'res-dropper-hot',
    4,
    'Dropper Resistor in a Hot Box',
    { fr: 'Résistance chutrice dans un boîtier chaud', ar: 'مقاومة إسقاط في علبة ساخنة', en: 'Dropper Resistor in a Hot Box' },
    'power',
    ['Déclassement', '60 °C'],
    '12 V',
    ['150 Ω 2 W'],
    {
      fr: '$12\\,\\text{V}$ sur $150\\,\\Omega$ : $0{,}96\\,\\text{W}$. Une $2\\,\\text{W}$ suffit à $25\\,°\\text{C}$, mais dans un boîtier à $60\\,°\\text{C}$ le point chaud atteint $\\approx 101\\,°\\text{C}$ : marge juste.',
      ar: '$12\\,\\text{V}$ على $150\\,\\Omega$: $0.96\\,\\text{W}$. تكفي مقاومة $2\\,\\text{W}$ عند $25\\,°\\text{C}$، لكن في علبة حرارتها $60\\,°\\text{C}$ تبلغ النقطة الساخنة $\\approx 101\\,°\\text{C}$: هامش ضيّق.',
      en: '$12\\,\\text{V}$ across $150\\,\\Omega$: $0.96\\,\\text{W}$. A $2\\,\\text{W}$ part is fine at $25\\,°\\text{C}$, but in a $60\\,°\\text{C}$ box the hot spot reaches $\\approx 101\\,°\\text{C}$: a thin margin.',
    },
    { fr: 'Courir en pleine chaleur', ar: 'الجري في الحرّ', en: 'Running in the heat' },
    {
      fr: 'Le même effort, par $40\\,°\\text{C}$, fait monter la température du coureur bien plus haut.',
      ar: 'الجهد نفسه في حرارة $40\\,°\\text{C}$ يرفع حرارة العدّاء أكثر بكثير.',
      en: 'The same effort at $40\\,°\\text{C}$ drives the runner’s temperature much higher.',
    }
  ),
  c(
    'res-battery-monitor',
    5,
    '12 V Battery Monitor Divider',
    { fr: 'Diviseur de mesure de batterie 12 V', ar: 'مقسّم قياس بطارية 12 V', en: '12 V Battery Monitor Divider' },
    'testers',
    ['Diviseur', '±1 %'],
    '12 V',
    ['27 kΩ 1 %', '10 kΩ 1 %'],
    {
      fr: 'Un CAN $3{,}3\\,\\text{V}$ lit la batterie à travers $27\\,\\text{k}\\Omega / 10\\,\\text{k}\\Omega$ : $3{,}24\\,\\text{V}$ pour $12\\,\\text{V}$. Avec des $\\pm 1\\,\\%$, l’erreur reste sous $\\pm 1{,}5\\,\\%$, soit $\\pm 0{,}2\\,\\text{V}$ sur la batterie.',
      ar: 'يقرأ محوّل رقمي $3.3\\,\\text{V}$ البطارية عبر $27\\,\\text{k}\\Omega / 10\\,\\text{k}\\Omega$: $3.24\\,\\text{V}$ مقابل $12\\,\\text{V}$. ومع مقاومات $\\pm 1\\,\\%$ يبقى الخطأ دون $\\pm 1.5\\,\\%$، أي $\\pm 0.2\\,\\text{V}$ على البطارية.',
      en: 'A $3.3\\,\\text{V}$ ADC reads the battery through $27\\,\\text{k}\\Omega / 10\\,\\text{k}\\Omega$: $3.24\\,\\text{V}$ for $12\\,\\text{V}$. With $\\pm 1\\,\\%$ parts, the error stays under $\\pm 1.5\\,\\%$, i.e. $\\pm 0.2\\,\\text{V}$ at the battery.',
    },
    { fr: 'La règle graduée', ar: 'المسطرة المدرّجة', en: 'The ruler' },
    {
      fr: 'Mesurer une grande longueur avec une petite règle demande un facteur d’échelle précis : une erreur sur le facteur se retrouve sur le résultat.',
      ar: 'قياس طول كبير بمسطرة صغيرة يتطلّب معامل سلّم دقيقاً: أيّ خطأ في المعامل يظهر في النتيجة.',
      en: 'Measuring a long distance with a short ruler needs an exact scale factor: any error in the factor shows up in the result.',
    }
  ),
  c(
    'res-winding-temp',
    6,
    'Winding Temperature by Resistance',
    { fr: 'Température d’un bobinage par sa résistance', ar: 'حرارة اللفّ عبر مقاومته', en: 'Winding Temperature by Resistance' },
    'testers',
    ['Cuivre', '+3 930 ppm/K'],
    '24 V',
    ['Bobine 240 Ω'],
    {
      fr: 'Une bobine de $240\\,\\Omega$ à froid vaut $282\\,\\Omega$ après échauffement : $+17{,}7\\,\\%$, soit $\\Delta T \\approx 45\\,\\text{K}$ ($70\\,°\\text{C}$). C’est la méthode normalisée pour mesurer l’échauffement des moteurs.',
      ar: 'وشيعة $240\\,\\Omega$ على البارد تصبح $282\\,\\Omega$ بعد التسخين: $+17.7\\,\\%$، أي $\\Delta T \\approx 45\\,\\text{K}$ ($70\\,°\\text{C}$). إنها الطريقة الموحّدة لقياس تسخين المحرّكات.',
      en: 'A $240\\,\\Omega$ coil when cold reads $282\\,\\Omega$ after warming up: $+17.7\\,\\%$, i.e. $\\Delta T \\approx 45\\,\\text{K}$ ($70\\,°\\text{C}$). This is the standard method to measure motor temperature rise.',
    },
    { fr: 'Le thermomètre caché', ar: 'ميزان الحرارة الخفيّ', en: 'The hidden thermometer' },
    {
      fr: 'Le cuivre est son propre thermomètre : inutile d’atteindre le cœur du bobinage, il suffit de mesurer sa résistance.',
      ar: 'النحاس ميزان حرارة لنفسه: لا حاجة للوصول إلى قلب اللفّ، يكفي قياس مقاومته.',
      en: 'Copper is its own thermometer: no need to reach the core of the winding, just measure its resistance.',
    }
  ),
  c(
    'res-volume',
    7,
    'Volume Control',
    { fr: 'Réglage de volume', ar: 'ضبط مستوى الصوت', en: 'Volume Control' },
    'audio',
    ['Potentiomètre', 'Charge 47 kΩ'],
    '1 V',
    ['P 10 kΩ', 'Entrée ampli 47 kΩ'],
    {
      fr: 'Un potentiomètre de $10\\,\\text{k}\\Omega$ dose le signal vers un amplificateur d’impédance d’entrée $47\\,\\text{k}\\Omega$ : la charge est presque 5 fois la piste, l’erreur de réglage reste modérée.',
      ar: 'مقياس جهد $10\\,\\text{k}\\Omega$ يجرّع الإشارة نحو مضخّم ممانعة دخله $47\\,\\text{k}\\Omega$: الحمل نحو 5 أضعاف المسار، فيبقى خطأ الضبط معتدلاً.',
      en: 'A $10\\,\\text{k}\\Omega$ pot meters the signal into an amplifier with a $47\\,\\text{k}\\Omega$ input impedance: the load is almost 5 times the track, so the setting error stays moderate.',
    },
    { fr: 'Le robinet mélangeur', ar: 'صنبور الخلط', en: 'The mixer tap' },
    {
      fr: 'Le levier choisit quelle part de la pression arrive au bec ; si le bec débite beaucoup, la pression y baisse un peu.',
      ar: 'يختار المقبض أيّ جزء من الضغط يصل إلى الفوهة؛ وإذا كان تدفّق الفوهة كبيراً ينخفض الضغط فيها قليلاً.',
      en: 'The lever picks how much of the pressure reaches the spout; if the spout draws a lot, the pressure there drops a little.',
    }
  ),
  c(
    'res-current-adjust',
    7,
    'Adjustable Current with End-Stop',
    { fr: 'Courant réglable avec butée', ar: 'تيار قابل للضبط مع مقاومة حدّ', en: 'Adjustable Current with End-Stop' },
    'leds',
    ['Rhéostat', 'Butée 330 Ω'],
    '9 V',
    ['P 1 kΩ', '330 Ω'],
    {
      fr: 'Le potentiomètre monté en rhéostat règle le courant d’une charge entre $6{,}8$ et $27\\,\\text{mA}$ ; la $330\\,\\Omega$ empêche un court-circuit en butée.',
      ar: 'مقياس الجهد في وضع الريوستات يضبط تيار الحمل بين $6.8$ و$27\\,\\text{mA}$؛ وتمنع مقاومة $330\\,\\Omega$ حدوث قصر عند الطرف.',
      en: 'The pot wired as a rheostat sets a load current between $6.8$ and $27\\,\\text{mA}$; the $330\\,\\Omega$ prevents a short at the end stop.',
    },
    { fr: 'La vanne avec limiteur', ar: 'الصمام مع محدّد', en: 'The valve with a limiter' },
    {
      fr: 'Même grande ouverte, la vanne garde un diaphragme fixe qui limite le débit maximal.',
      ar: 'حتى وهو مفتوح تماماً يحتفظ الصمام بحاجز ثابت يحدّ التدفّق الأقصى.',
      en: 'Even fully open, the valve keeps a fixed orifice that limits the maximum flow.',
    }
  ),
  c(
    'res-ntc-fan',
    8,
    'NTC Fan Thermostat Sensor',
    { fr: 'Sonde CTN de thermostat de ventilateur', ar: 'مسبار CTN لترموستات مروحة', en: 'NTC Fan Thermostat Sensor' },
    'sensors',
    ['CTN 10 kΩ', 'Pont diviseur'],
    '5 V',
    ['CTN 10 kΩ B3950', '10 kΩ'],
    {
      fr: 'À $40\\,°\\text{C}$ la CTN ne vaut plus que $5{,}3\\,\\text{k}\\Omega$ et le pont donne $3{,}27\\,\\text{V}$ : un comparateur réglé à $3{,}2\\,\\text{V}$ démarre le ventilateur.',
      ar: 'عند $40\\,°\\text{C}$ لا تساوي الـ CTN إلا $5.3\\,\\text{k}\\Omega$ ويعطي المقسّم $3.27\\,\\text{V}$: مقارن مضبوط على $3.2\\,\\text{V}$ يشغّل المروحة.',
      en: 'At $40\\,°\\text{C}$ the NTC is down to $5.3\\,\\text{k}\\Omega$ and the divider gives $3.27\\,\\text{V}$: a comparator set at $3.2\\,\\text{V}$ starts the fan.',
    },
    { fr: 'Le thermostat de radiateur', ar: 'ترموستات المدفأة', en: 'The radiator thermostat' },
    {
      fr: 'Une cire se dilate avec la chaleur et pousse une tige ; ici, c’est la résistance qui change et pousse la tension.',
      ar: 'شمع يتمدّد بالحرارة ويدفع ساقاً؛ وهنا المقاومة هي التي تتغيّر وتدفع الجهد.',
      en: 'A wax capsule expands with heat and pushes a pin; here the resistance changes and pushes the voltage.',
    }
  ),
  c(
    'res-pt1000',
    8,
    'Pt1000 Probe on 3.3 V',
    { fr: 'Sonde Pt1000 sur 3,3 V', ar: 'مسبار Pt1000 على 3.3 V', en: 'Pt1000 Probe on 3.3 V' },
    'sensors',
    ['Pt1000', 'CEI 60751'],
    '3,3 V',
    ['Pt1000', '1 kΩ 0,1 %'],
    {
      fr: 'Pt1000 en bas, $1\\,\\text{k}\\Omega$ de précision en haut : $1{,}91\\,\\text{V}$ à $100\\,°\\text{C}$. La variation est faible ($\\approx 2{,}2\\,\\text{mV/°C}$ autour de $100\\,°\\text{C}$) mais presque linéaire et interchangeable.',
      ar: 'Pt1000 في الأسفل و$1\\,\\text{k}\\Omega$ دقيقة في الأعلى: $1.91\\,\\text{V}$ عند $100\\,°\\text{C}$. التغيّر ضعيف ($\\approx 2.2\\,\\text{mV/°C}$ حول $100\\,°\\text{C}$) لكنه شبه خطّي وقابل للتبديل.',
      en: 'Pt1000 at the bottom, a precision $1\\,\\text{k}\\Omega$ on top: $1.91\\,\\text{V}$ at $100\\,°\\text{C}$. The change is small ($\\approx 2.2\\,\\text{mV/°C}$ around $100\\,°\\text{C}$) but almost linear and interchangeable.',
    },
    { fr: 'La règle en métal', ar: 'المسطرة المعدنية', en: 'The metal ruler' },
    {
      fr: 'Une règle métallique s’allonge un tout petit peu, mais toujours de la même façon : on peut s’y fier.',
      ar: 'تطول المسطرة المعدنية قليلاً جداً، لكن دائماً بالطريقة نفسها: يمكن الوثوق بها.',
      en: 'A metal ruler lengthens only very slightly, but always the same way: you can rely on it.',
    }
  ),
  c(
    'res-night-light',
    8,
    'LDR Night Light',
    { fr: 'Veilleuse automatique à LDR', ar: 'ضوء ليلي تلقائي بمقاومة ضوئية', en: 'LDR Night Light' },
    'sensors',
    ['LDR', 'Seuil'],
    '5 V',
    ['LDR GL5528', '10 kΩ'],
    {
      fr: 'À la tombée de la nuit ($2\\,\\text{lx}$), la LDR monte à $39\\,\\text{k}\\Omega$ et le pont descend à $1{,}0\\,\\text{V}$ : c’est le seuil d’allumage de la veilleuse.',
      ar: 'عند حلول الليل ($2\\,\\text{lx}$) ترتفع الـ LDR إلى $39\\,\\text{k}\\Omega$ وينخفض المقسّم إلى $1.0\\,\\text{V}$: إنها عتبة تشغيل الضوء الليلي.',
      en: 'At dusk ($2\\,\\text{lx}$), the LDR rises to $39\\,\\text{k}\\Omega$ and the divider falls to $1.0\\,\\text{V}$: the night light’s switching threshold.',
    },
    { fr: 'La paupière', ar: 'الجفن', en: 'The eyelid' },
    {
      fr: 'Moins il y a de lumière, plus la LDR « ferme » le passage : la pression au point milieu chute.',
      ar: 'كلما قلّ الضوء « أغلقت » الـ LDR الممرّ أكثر: فينخفض الضغط في النقطة الوسطى.',
      en: 'The less light there is, the more the LDR “closes” the passage: the pressure at the midpoint falls.',
    }
  ),
];
