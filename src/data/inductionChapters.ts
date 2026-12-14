import { BiText, ChapterDef } from '../types';
import { createDefaultInParams, InSimParams } from '../utils/inductionPhysics';

const t = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

/** Préréglage du banc pour chaque exemple du cas « Plaque à induction 2 kW ». */
export function buildInParams(chapterId: number, exampleId?: string): InSimParams {
  const ex = exampleId ?? '';
  const d = (id: string, o: Partial<InSimParams> = {}) => createDefaultInParams({ chapterId, exampleId: id, ...o });
  switch (chapterId) {
    case 1:
      if (ex === 'in1-mains') return d(ex, { probe: 'mains' });
      if (ex === 'in1-iron') return d(ex, { pan: 'iron', probe: 'vce' });
      return d('in1-base', { probe: 'vce' });
    case 2:
      if (ex === 'in2-cr33') return d(ex, { cr: 0.33e-6, probe: 'vce' });
      if (ex === 'in2-250') return d(ex, { vMains: 250, probe: 'power' });
      return d('in2-zvs', { probe: 'vce' });
    case 3:
      if (ex === 'in3-1200') return d(ex, { pSet: 1200, probe: 'vce' });
      if (ex === 'in3-burst') return d(ex, { pSet: 500, probe: 'mains' });
      return d('in3-curve', { probe: 'power' });
    case 4:
      if (ex === 'in4-alu') return d(ex, { pan: 'alu', probe: 'pan' });
      if (ex === 'in4-none') return d(ex, { pan: 'none', probe: 'pan' });
      return d('in4-steel', { probe: 'pan' });
    case 5:
      if (ex === 'in5-cap') return d(ex, { fault: 'cap-weak', probe: 'power' });
      if (ex === 'in5-ntc') return d(ex, { fault: 'ntc-open', probe: 'vce' });
      return d('in5-igbt', { fault: 'igbt-short', probe: 'mains' });
    default:
      return d('in1-base', { probe: 'vce' });
  }
}

const VARS = [
  { symbol: '$L$', meaning: t('Inductance de la bobine avec la casserole', 'محاثة الوشيعة مع القِدر', 'Coil inductance with the pan'), unit: '$90\\,\\mu\\text{H}$' },
  { symbol: '$C_r$', meaning: t('Condensateur de résonance', 'مكثّف الرنين', 'Resonant capacitor'), unit: '$270\\,\\text{nF}$' },
  { symbol: '$R$', meaning: t('Résistance ramenée par la casserole', 'المقاومة المنقولة من القِدر', 'Resistance reflected by the pan'), unit: '$\\approx 4{,}5\\,\\Omega$' },
  { symbol: '$T_{on}$', meaning: t('Temps de conduction de l’IGBT', 'زمن توصيل IGBT', 'IGBT on-time'), unit: '$\\mu\\text{s}$' },
  { symbol: '$V_{CE}$', meaning: t('Tension collecteur-émetteur de l’IGBT', 'جهد المجمّع-الباعث لـ IGBT', 'IGBT collector-emitter voltage'), unit: '$\\le 1200\\,\\text{V}$' },
];

export const IN_CHAPTERS: ChapterDef[] = [
  // ------------------------------------------------------------------ 1 · Principe
  {
    id: 1,
    slug: 'induction-principle',
    pageRef: 'Cas 1 · Principe',
    title: t('Chauffer une casserole sans flamme', 'تسخين قِدر دون لهب', 'Heating a Pan without a Flame'),
    subtitle: t(
      'Une bobine plate parcourue par un courant de $20\\,\\text{kHz}$ crée un champ magnétique alternatif. Le fond de la casserole, en métal magnétique, en devient le « secondaire » : des courants y circulent et le chauffent directement.',
      'وشيعة مسطّحة يمرّ فيها تيار بتردد $20\\,\\text{kHz}$ تولّد مجالاً مغناطيسياً متناوباً. يصير قاع القِدر، من معدن مغناطيسي، «ثانوياً» لها: تجري فيه تيارات تسخّنه مباشرة.',
      'A flat coil carrying a $20\\,\\text{kHz}$ current creates an alternating magnetic field. The bottom of the pan, made of magnetic metal, becomes its “secondary”: currents flow in it and heat it directly.'
    ),
    analogyTitle: t('Le transformateur sans fil', 'المحوّل دون سلك', 'The Wireless Transformer'),
    analogyText: t(
      'Un transformateur a un primaire et un secondaire enroulés sur le même noyau.\n\n- Ici, le primaire est la bobine sous la vitre.\n- Le secondaire est le fond de la casserole, une seule « spire » en court-circuit sur elle-même.\n- Toute l’énergie transmise se transforme en chaleur dans ce fond : la vitre ne chauffe que par contact avec la casserole.',
      'للمحوّل ابتدائي وثانوي ملفوفان على النواة نفسها.\n\n- هنا الابتدائي هو الوشيعة تحت الزجاج.\n- والثانوي هو قاع القِدر، «لفّة» واحدة مقصورة على نفسها.\n- تتحوّل كلّ الطاقة المنقولة إلى حرارة في هذا القاع: لا يسخن الزجاج إلا بملامسة القِدر.',
      'A transformer has a primary and a secondary wound on the same core.\n\n- Here, the primary is the coil under the glass.\n- The secondary is the bottom of the pan, a single “turn” shorted on itself.\n- All the energy transferred turns into heat in that bottom: the glass only warms by contact with the pan.'
    ),
    theory: [
      {
        fr: "### La chaîne de puissance\nLa plaque transforme le secteur en courant haute fréquence en trois étapes :\n\n- Un pont de diodes redresse le $230\\,\\text{V}$ ; un petit condensateur de $5\\,\\mu\\text{F}$ filtre seulement la haute fréquence : la tension de bus suit $|\\sin|$, de 0 à $323\\,\\text{V}$.\n- Un IGBT de $1200\\,\\text{V}$ hache ce bus à $20$–$30\\,\\text{kHz}$.\n- La bobine ($L \\approx 90\\,\\mu\\text{H}$) en parallèle avec $C_r = 270\\,\\text{nF}$ forme un circuit résonant. Avec la casserole, l’ensemble se comporte comme une résistance d’environ $4{,}5\\,\\Omega$ en série avec $L$.\n\n[À retenir : la casserole fait partie du circuit ; sans elle, il n’y a presque rien pour absorber l’énergie.]",
        ar: "### سلسلة القدرة\nيحوّل الموقد الشبكة إلى تيار عالي التردد في ثلاث مراحل:\n\n- تقوّم قنطرة دايودات $230\\,\\text{V}$؛ ولا يرشّح مكثّف صغير $5\\,\\mu\\text{F}$ إلا التردد العالي: يتبع جهد الناقل $|\\sin|$ من 0 إلى $323\\,\\text{V}$.\n- يقطّع IGBT بـ $1200\\,\\text{V}$ هذا الناقل عند $20$–$30\\,\\text{kHz}$.\n- تشكّل الوشيعة ($L \\approx 90\\,\\mu\\text{H}$) على التوازي مع $C_r = 270\\,\\text{nF}$ دارة رنين. ومع القِدر يتصرّف المجموع كمقاومة نحو $4.5\\,\\Omega$ على التسلسل مع $L$.\n\n[للتذكّر : القِدر جزء من الدارة؛ دونه لا يوجد تقريباً ما يمتصّ الطاقة.]",
        en: "### The power chain\nThe hob turns the mains into high-frequency current in three steps:\n\n- A diode bridge rectifies the $230\\,\\text{V}$; a small $5\\,\\mu\\text{F}$ capacitor only filters the high frequency: the bus voltage follows $|\\sin|$, from 0 to $323\\,\\text{V}$.\n- A $1200\\,\\text{V}$ IGBT chops this bus at $20$–$30\\,\\text{kHz}$.\n- The coil ($L \\approx 90\\,\\mu\\text{H}$) in parallel with $C_r = 270\\,\\text{nF}$ forms a resonant circuit. With the pan, the whole behaves like a resistance of about $4.5\\,\\Omega$ in series with $L$.\n\n[Key point : the pan is part of the circuit; without it, there is almost nothing to absorb the energy.]",
      },
      {
        fr: "### Pourquoi un bus non filtré\nOn pourrait lisser le bus avec un gros condensateur ; on ne le fait pas.\n\n- Avec $T_{on}$ fixe sur toute l’alternance, le courant tiré au secteur suit la tension : il est presque sinusoïdal et en phase.\n- Le facteur de puissance dépasse $0{,}99$ sans circuit PFC.\n- Contrepartie : près des passages par zéro, la plaque ne chauffe presque pas ; la puissance moyenne est celle d’une demi-sinusoïde.\n\n[À retenir : le « défaut » de filtrage est voulu : il rend la plaque propre côté secteur.]",
        ar: "### لماذا ناقل غير مرشَّح\nكان يمكن تنعيم الناقل بمكثّف كبير؛ لكننا لا نفعل.\n\n- مع $T_{on}$ ثابت طوال نصف الموجة يتبع التيار المسحوب من الشبكة الجهدَ: يكون شبه جيبي وفي الطور نفسه.\n- يتجاوز معامل القدرة $0.99$ دون دارة PFC.\n- المقابل: قرب المرور بالصفر لا يكاد الموقد يسخّن؛ والقدرة المتوسّطة هي قدرة نصف موجة جيبية.\n\n[للتذكّر : «عيب» الترشيح مقصود: يجعل الموقد نظيفاً من جهة الشبكة.]",
        en: "### Why an unfiltered bus\nThe bus could be smoothed with a big capacitor; it is not.\n\n- With a fixed $T_{on}$ over the whole half-cycle, the current drawn from the mains follows the voltage: it is nearly sinusoidal and in phase.\n- The power factor exceeds $0.99$ without a PFC circuit.\n- The trade-off: near the zero crossings, the hob barely heats; the average power is that of a half-sine.\n\n[Key point : the “missing” filtering is deliberate: it keeps the hob clean on the mains side.]",
      },
    ],
    formula: '$P = R\\,I_{eff}^2, \\qquad V_{bus}(t) = \\sqrt{2}\\,V_{eff}\\,|\\sin \\omega t|$',
    formulaVars: VARS,
    examples: [
      {
        id: 'in1-base',
        pageRef: 'Ex. 1.1',
        title: t('2 kW sur une casserole en inox', '2 kW على قِدر من الفولاذ المقاوم', '2 kW on a Stainless-Steel Pan'),
        summary: t(
          'L’IGBT conduit $28\\,\\mu\\text{s}$ par cycle, à $20{,}4\\,\\text{kHz}$ : $2000\\,\\text{W}$ dans la casserole, $49\\,\\text{A}$ crête dans la bobine.',
          'يوصّل IGBT مدّة $28\\,\\mu\\text{s}$ في كلّ دورة عند $20.4\\,\\text{kHz}$: ‏$2000\\,\\text{W}$ في القِدر و$49\\,\\text{A}$ ذروة في الوشيعة.',
          'The IGBT conducts for $28\\,\\mu\\text{s}$ per cycle, at $20.4\\,\\text{kHz}$: $2000\\,\\text{W}$ into the pan, $49\\,\\text{A}$ peak in the coil.'
        ),
        howItWorks: t(
          '1. Sonde « V_CE » : pendant $T_{on}$, V_CE = 0 et le courant (orange) monte en rampe.\n2. À l’ouverture, V_CE monte en arche jusqu’à $1045\\,\\text{V}$ puis redescend à 0 : le cycle suivant peut commencer.\n3. Bilan : $2100\\,\\text{W}$ tirés au secteur, $34\\,\\text{W}$ dans l’IGBT, rendement $95\\,\\%$.',
          '1. مسبار «V_CE»: خلال $T_{on}$ يكون V_CE = 0 ويصعد التيار (برتقالي) خطّياً.\n2. عند الفتح يصعد V_CE في قوس حتى $1045\\,\\text{V}$ ثم ينزل إلى 0: يمكن أن تبدأ الدورة التالية.\n3. الحصيلة: ‏$2100\\,\\text{W}$ مسحوبة من الشبكة و$34\\,\\text{W}$ في IGBT ومردود $95\\,\\%$.',
          '1. “V_CE” probe: during $T_{on}$, V_CE = 0 and the current (orange) ramps up.\n2. At turn-off, V_CE rises in an arch to $1045\\,\\text{V}$ then falls back to 0: the next cycle can start.\n3. Balance: $2100\\,\\text{W}$ drawn from the mains, $34\\,\\text{W}$ in the IGBT, $95\\,\\%$ efficiency.'
        ),
        components: ['IGBT 1200 V 25 A (H20R1203)', 'Bobine plate 90 µH', 'C_r 270 nF 1200 V MKP'],
      },
      {
        id: 'in1-mains',
        pageRef: 'Ex. 1.2',
        title: t('Côté secteur : un courant presque sinusoïdal', 'جهة الشبكة: تيار شبه جيبي', 'Mains Side: a Nearly Sinusoidal Current'),
        summary: t(
          'À $2\\,\\text{kW}$, la ligne fournit $9{,}2\\,\\text{A}$ efficaces avec un facteur de puissance de $0{,}998$.',
          'عند $2\\,\\text{kW}$ يقدّم الخطّ $9.2\\,\\text{A}$ فعّالة بمعامل قدرة $0.998$.',
          'At $2\\,\\text{kW}$, the line supplies $9.2\\,\\text{A}$ rms with a power factor of $0.998$.'
        ),
        howItWorks: t(
          '1. Sonde « Secteur » : la tension de bus (bleu) est une suite d’arches de 0 à $323\\,\\text{V}$.\n2. Le courant de ligne (ambre) suit la tension : il est sinusoïdal et en phase.\n3. Le petit déphasage restant vient des condensateurs du filtre ($7\\,\\mu\\text{F}$, $0{,}5\\,\\text{A}$ capacitifs).',
          '1. مسبار «الشبكة»: جهد الناقل (أزرق) سلسلة أقواس من 0 إلى $323\\,\\text{V}$.\n2. يتبع تيار الخطّ (كهرماني) الجهد: جيبي وفي الطور نفسه.\n3. يأتي الانزياح الصغير الباقي من مكثّفات المرشّح ($7\\,\\mu\\text{F}$، ‏$0.5\\,\\text{A}$ سعوية).',
          '1. “Mains” probe: the bus voltage (blue) is a series of arches from 0 to $323\\,\\text{V}$.\n2. The line current (amber) follows the voltage: sinusoidal and in phase.\n3. The small remaining phase shift comes from the filter capacitors ($7\\,\\mu\\text{F}$, $0.5\\,\\text{A}$ capacitive).'
        ),
        components: ['Pont 25 A 1000 V', 'C_bus 5 µF', 'Self de filtrage'],
      },
      {
        id: 'in1-iron',
        pageRef: 'Ex. 1.3',
        title: t('Une cocotte en fonte', 'قِدر من حديد الزهر', 'A Cast-Iron Pot'),
        summary: t(
          'La fonte ramène plus de résistance ($6{,}5\\,\\Omega$) : $2\\,\\text{kW}$ avec seulement $22\\,\\mu\\text{s}$ et $40\\,\\text{A}$, V_CE crête $838\\,\\text{V}$.',
          'يُرجع حديد الزهر مقاومة أكبر ($6.5\\,\\Omega$): ‏$2\\,\\text{kW}$ بـ $22\\,\\mu\\text{s}$ و$40\\,\\text{A}$ فقط، وذروة V_CE ‏$838\\,\\text{V}$.',
          'Cast iron reflects more resistance ($6.5\\,\\Omega$): $2\\,\\text{kW}$ with only $22\\,\\mu\\text{s}$ and $40\\,\\text{A}$, peak V_CE $838\\,\\text{V}$.'
        ),
        howItWorks: t(
          '1. Pour la même puissance, il faut moins de courant ($P = R I^2$) : l’IGBT est moins sollicité.\n2. L’oscillation est plus amortie : V_CE ne revient plus tout à fait à 0 ($\\approx 39\\,\\text{V}$ à la remise en conduction).\n3. Cette légère commutation « dure » ajoute un peu de pertes, sans danger à ce niveau.',
          '1. للقدرة نفسها يلزم تيار أقلّ ($P = R I^2$): يُجهد IGBT أقلّ.\n2. التذبذب أكثر تخامداً: لا يعود V_CE إلى 0 تماماً (نحو $39\\,\\text{V}$ عند إعادة التوصيل).\n3. يضيف هذا التبديل «القاسي» الخفيف بعض الضياعات دون خطر عند هذا المستوى.',
          '1. For the same power, less current is needed ($P = R I^2$): the IGBT is under less stress.\n2. The ringing is more damped: V_CE no longer returns quite to 0 ($\\approx 39\\,\\text{V}$ at turn-on).\n3. This slight “hard” switching adds a little loss, harmless at this level.'
        ),
        components: ['Cocotte en fonte'],
      },
    ],
    prediction: {
      question: t('Pourquoi une casserole en aluminium ne chauffe-t-elle pas sur une plaque à induction classique ?', 'لماذا لا يسخن قِدر من الألومنيوم على موقد حثّ عادي؟', 'Why does an aluminium pan not heat on a standard induction hob?'),
      options: [
        t('l’aluminium n’est pas conducteur', 'الألومنيوم غير موصل', 'aluminium does not conduct'),
        t('il est trop bon conducteur et non magnétique : il ramène trop peu de résistance', 'موصل جيّد جداً وغير مغناطيسي: يُرجع مقاومة قليلة جداً', 'it conducts too well and is non-magnetic: it reflects too little resistance'),
        t('il fond à la fréquence de 20 kHz', 'ينصهر عند تردد 20 kHz', 'it melts at 20 kHz'),
      ],
      correctIndex: 1,
      explanation: t(
        'Dans l’aluminium, les courants induits circulent presque sans pertes et sans effet magnétique : la résistance ramenée tombe à $\\approx 0{,}35\\,\\Omega$ au lieu de $4{,}5\\,\\Omega$. Il faudrait un courant énorme pour chauffer ; la plaque le détecte et refuse.',
        'في الألومنيوم تجري التيارات المحرَّضة تقريباً دون ضياع ودون أثر مغناطيسي: تنخفض المقاومة المنقولة إلى نحو $0.35\\,\\Omega$ بدل $4.5\\,\\Omega$. يلزم تيار ضخم للتسخين؛ يكشف الموقد ذلك ويرفض.',
        'In aluminium, the induced currents flow almost without loss and without any magnetic effect: the reflected resistance drops to $\\approx 0.35\\,\\Omega$ instead of $4.5\\,\\Omega$. A huge current would be needed to heat it; the hob detects this and refuses.'
      ),
    },
    teacherNote: t(
      'Danger : le circuit de puissance est relié au secteur et V_CE dépasse $1000\\,\\text{V}$. Mesures uniquement avec sonde différentielle haute tension, ou sur la simulation.',
      'خطر: دارة القدرة موصولة بالشبكة ويتجاوز V_CE ‏$1000\\,\\text{V}$. القياس فقط بمسبار تفاضلي عالي الجهد أو على المحاكاة.',
      'Danger: the power circuit is mains-connected and V_CE exceeds $1000\\,\\text{V}$. Measure only with a high-voltage differential probe, or on the simulation.'
    ),
  },

  // ------------------------------------------------------------------ 2 · Résonance et ZVS
  {
    id: 2,
    slug: 'induction-resonance',
    pageRef: 'Cas 2 · Résonance',
    title: t('Résonance et commutation à tension nulle', 'الرنين والتبديل عند جهد صفري', 'Resonance and Zero-Voltage Switching'),
    subtitle: t(
      'Un seul IGBT suffit parce que le condensateur $C_r$ et la bobine échangent l’énergie à chaque cycle. Le prix à payer : une tension collecteur-émetteur trois fois supérieure à celle du bus.',
      'يكفي IGBT واحد لأن المكثّف $C_r$ والوشيعة يتبادلان الطاقة في كلّ دورة. الثمن: جهد مجمّع-باعث يفوق جهد الناقل بثلاث مرّات.',
      'A single IGBT is enough because the capacitor $C_r$ and the coil swap energy every cycle. The price: a collector-emitter voltage three times the bus voltage.'
    ),
    analogyTitle: t('La balançoire', 'الأرجوحة', 'The Swing'),
    analogyText: t(
      'Pour faire monter une balançoire, on pousse au bon moment, quand elle repasse près de soi.\n\n- La poussée, c’est $T_{on}$ : l’IGBT « charge » la bobine.\n- Le va-et-vient libre, c’est l’oscillation entre $L$ et $C_r$.\n- On repousse quand la balançoire est revenue (V_CE = 0) : aucun choc, aucune perte.',
      'لرفع الأرجوحة ندفعها في اللحظة المناسبة حين تعود قربنا.\n\n- الدفعة هي $T_{on}$: «يشحن» IGBT الوشيعة.\n- الذهاب والإياب الحرّ هو التذبذب بين $L$ و$C_r$.\n- ندفع من جديد حين تعود الأرجوحة (V_CE = 0): لا صدمة ولا ضياع.',
      'To make a swing go higher, you push at the right moment, when it comes back near you.\n\n- The push is $T_{on}$: the IGBT “charges” the coil.\n- The free back-and-forth is the oscillation between $L$ and $C_r$.\n- You push again once the swing is back (V_CE = 0): no jolt, no loss.'
    ),
    theory: [
      {
        fr: "### L’arche de V_CE\nÀ l’ouverture de l’IGBT, la bobine porte le courant $I$ et doit le faire passer dans $C_r$.\n\n- L’énergie $\\tfrac12 L I^2$ passe dans le condensateur : la tension à ses bornes s’inverse.\n- $V_{CE}$ atteint $V_{bus} + \\sqrt{V_{bus}^2 + (I Z_0)^2}$ avec $Z_0 = \\sqrt{L/C_r} \\approx 18\\,\\Omega$.\n- À $323\\,\\text{V}$ et $49\\,\\text{A}$ : $\\approx 1280\\,\\text{V}$ sans pertes ; l’amortissement par la casserole ramène la crête à $1045\\,\\text{V}$.\n\n[À retenir : V_CE crête dépend du courant coupé ; c’est elle qui limite la puissance.]",
        ar: "### قوس V_CE\nعند فتح IGBT تحمل الوشيعة التيار $I$ ويجب أن تمرّره في $C_r$.\n\n- تنتقل الطاقة $\\tfrac12 L I^2$ إلى المكثّف: ينعكس الجهد على أطرافه.\n- يبلغ $V_{CE}$ القيمة $V_{bus} + \\sqrt{V_{bus}^2 + (I Z_0)^2}$ مع $Z_0 = \\sqrt{L/C_r} \\approx 18\\,\\Omega$.\n- عند $323\\,\\text{V}$ و$49\\,\\text{A}$: نحو $1280\\,\\text{V}$ دون ضياعات؛ ويُرجع تخامد القِدر الذروة إلى $1045\\,\\text{V}$.\n\n[للتذكّر : تتوقّف ذروة V_CE على التيار المقطوع؛ وهي التي تحدّ القدرة.]",
        en: "### The V_CE arch\nWhen the IGBT opens, the coil carries current $I$ and must push it into $C_r$.\n\n- The energy $\\tfrac12 L I^2$ moves into the capacitor: its voltage reverses.\n- $V_{CE}$ reaches $V_{bus} + \\sqrt{V_{bus}^2 + (I Z_0)^2}$ with $Z_0 = \\sqrt{L/C_r} \\approx 18\\,\\Omega$.\n- At $323\\,\\text{V}$ and $49\\,\\text{A}$: $\\approx 1280\\,\\text{V}$ lossless; damping by the pan brings the peak down to $1045\\,\\text{V}$.\n\n[Key point : peak V_CE depends on the current being switched off; it is what limits the power.]",
      },
      {
        fr: "### La commutation à tension nulle\nAprès l’arche, $V_{CE}$ redescend à 0 et la diode en parallèle de l’IGBT conduit.\n\n- L’IGBT est refermé pendant que sa diode conduit : la tension à ses bornes est nulle, aucune énergie n’est perdue.\n- Le condensateur $C_r$ ralentit aussi la montée de $V_{CE}$ à l’ouverture : les pertes de blocage diminuent.\n- Si l’on refermait l’IGBT trop tôt, $C_r$ chargé se viderait d’un coup dans l’IGBT : $\\tfrac12 C_r V^2$ perdu à chaque cycle, et un pic de courant.\n\n[À retenir : la commande attend que V_CE soit revenue à 0 ; un circuit compare V_CE au bus pour le savoir.]",
        ar: "### التبديل عند جهد صفري\nبعد القوس ينزل $V_{CE}$ إلى 0 ويوصّل الدايود الموازي لـ IGBT.\n\n- يُغلق IGBT من جديد بينما يوصّل دايوده: الجهد على أطرافه صفر ولا تضيع أيّ طاقة.\n- يبطئ $C_r$ أيضاً صعود $V_{CE}$ عند الفتح: تنخفض ضياعات القطع.\n- لو أُغلق IGBT باكراً لأفرغ $C_r$ المشحون نفسه دفعة واحدة في IGBT: تضيع $\\tfrac12 C_r V^2$ في كلّ دورة مع ذروة تيار.\n\n[للتذكّر : ينتظر التحكّم عودة V_CE إلى 0؛ وتقارن دارة V_CE بالناقل لمعرفة ذلك.]",
        en: "### Zero-voltage switching\nAfter the arch, $V_{CE}$ falls back to 0 and the diode across the IGBT conducts.\n\n- The IGBT is turned back on while its diode conducts: the voltage across it is zero, no energy is lost.\n- $C_r$ also slows down the rise of $V_{CE}$ at turn-off: turn-off losses drop.\n- If the IGBT were turned on too early, the charged $C_r$ would dump into it at once: $\\tfrac12 C_r V^2$ lost every cycle, plus a current spike.\n\n[Key point : the control waits for V_CE to return to 0; a circuit compares V_CE with the bus to know when.]",
      },
    ],
    formula: '$f_0 = \\dfrac{1}{2\\pi\\sqrt{L C_r}}, \\quad Z_0 = \\sqrt{L/C_r}, \\quad V_{CE,max} \\approx V_{bus} + \\sqrt{V_{bus}^2 + (I Z_0)^2}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'in2-zvs',
        pageRef: 'Ex. 2.1',
        title: t('Lire un cycle quasi-résonant', 'قراءة دورة شبه رنينية', 'Reading a Quasi-Resonant Cycle'),
        summary: t(
          '$f_0 = 32{,}3\\,\\text{kHz}$, $Z_0 = 18{,}3\\,\\Omega$ : l’arche dure $\\approx 21\\,\\mu\\text{s}$ et culmine à $1045\\,\\text{V}$.',
          '‏$f_0 = 32.3\\,\\text{kHz}$ و$Z_0 = 18.3\\,\\Omega$: يدوم القوس نحو $21\\,\\mu\\text{s}$ ويبلغ ذروته عند $1045\\,\\text{V}$.',
          '$f_0 = 32.3\\,\\text{kHz}$, $Z_0 = 18.3\\,\\Omega$: the arch lasts $\\approx 21\\,\\mu\\text{s}$ and peaks at $1045\\,\\text{V}$.'
        ),
        howItWorks: t(
          '1. Repérez $T_{on}$ (V_CE = 0, courant croissant) puis l’arche.\n2. Au sommet de l’arche, le courant de la bobine passe par 0 : toute l’énergie est dans $C_r$.\n3. En fin d’arche, le courant est négatif : c’est la diode qui conduit quand l’IGBT se referme.',
          '1. حدّدوا $T_{on}$ ‏(V_CE = 0، تيار متزايد) ثم القوس.\n2. في قمّة القوس يمرّ تيار الوشيعة بالصفر: كلّ الطاقة في $C_r$.\n3. في نهاية القوس يكون التيار سالباً: الدايود هو الذي يوصّل حين يُغلق IGBT.',
          '1. Spot $T_{on}$ (V_CE = 0, rising current) and then the arch.\n2. At the top of the arch, the coil current crosses 0: all the energy is in $C_r$.\n3. At the end of the arch, the current is negative: the diode conducts when the IGBT turns back on.'
        ),
        components: ['Comparateur LM339 (synchro V_CE)'],
      },
      {
        id: 'in2-cr33',
        pageRef: 'Ex. 2.2',
        title: t('C_r plus grand : moins de tension, mais audible', 'C_r أكبر: جهد أقلّ لكنه مسموع', 'Larger C_r: Less Voltage, but Audible'),
        summary: t(
          'Avec $330\\,\\text{nF}$, V_CE tombe à $963\\,\\text{V}$ mais la fréquence descend à $19{,}5\\,\\text{kHz}$ : la plaque siffle.',
          'مع $330\\,\\text{nF}$ ينخفض V_CE إلى $963\\,\\text{V}$ لكن التردد ينزل إلى $19.5\\,\\text{kHz}$: يصفر الموقد.',
          'With $330\\,\\text{nF}$, V_CE drops to $963\\,\\text{V}$ but the frequency falls to $19.5\\,\\text{kHz}$: the hob whistles.'
        ),
        howItWorks: t(
          '1. $Z_0$ passe de $18{,}3$ à $16{,}5\\,\\Omega$ : pour le même courant, l’arche est moins haute.\n2. Mais l’arche dure plus longtemps : la période s’allonge.\n3. Sous $\\approx 20\\,\\text{kHz}$, la bobine et la casserole vibrent dans la plage audible : le choix de $C_r$ est un compromis.',
          '1. ينتقل $Z_0$ من $18.3$ إلى $16.5\\,\\Omega$: للتيار نفسه يكون القوس أقلّ ارتفاعاً.\n2. لكن القوس يدوم أطول: يطول الدور.\n3. تحت نحو $20\\,\\text{kHz}$ تهتزّ الوشيعة والقِدر في المجال المسموع: اختيار $C_r$ حلّ وسط.',
          '1. $Z_0$ goes from $18.3$ to $16.5\\,\\Omega$: for the same current, the arch is lower.\n2. But the arch lasts longer: the period gets longer.\n3. Below $\\approx 20\\,\\text{kHz}$, the coil and the pan vibrate in the audible range: choosing $C_r$ is a compromise.'
        ),
        components: ['C_r 330 nF 1200 V'],
      },
      {
        id: 'in2-250',
        pageRef: 'Ex. 2.3',
        title: t('Secteur à 250 V', 'شبكة عند 250 V', '250 V Mains'),
        summary: t(
          'À $250\\,\\text{V}$, le bus monte à $352\\,\\text{V}$ : pour $2\\,\\text{kW}$, V_CE atteint $1080\\,\\text{V}$ et la marge avant la limite de $1100\\,\\text{V}$ fond.',
          'عند $250\\,\\text{V}$ يصعد الناقل إلى $352\\,\\text{V}$: لـ $2\\,\\text{kW}$ يبلغ V_CE ‏$1080\\,\\text{V}$ ويذوب الهامش قبل حدّ $1100\\,\\text{V}$.',
          'At $250\\,\\text{V}$, the bus rises to $352\\,\\text{V}$: for $2\\,\\text{kW}$, V_CE reaches $1080\\,\\text{V}$ and the margin to the $1100\\,\\text{V}$ limit shrinks.'
        ),
        howItWorks: t(
          '1. Sonde « P(T_on) » : à tension plus haute, chaque microseconde de $T_{on}$ donne plus de puissance.\n2. Mais la courbe de V_CE (violet) monte aussi : la limite rouge est atteinte plus tôt ($2{,}14\\,\\text{kW}$ maximum).\n3. C’est pourquoi le microcontrôleur mesure le secteur en permanence.',
          '1. مسبار «P(T_on)»: عند جهد أعلى تعطي كلّ ميكروثانية من $T_{on}$ قدرة أكبر.\n2. لكن منحنى V_CE (بنفسجي) يصعد أيضاً: يُبلغ الحدّ الأحمر أبكر ($2.14\\,\\text{kW}$ أقصى).\n3. لهذا يقيس المتحكّم الشبكة باستمرار.',
          '1. “P(T_on)” probe: at a higher voltage, each microsecond of $T_{on}$ gives more power.\n2. But the V_CE curve (violet) rises too: the red limit is reached sooner ($2.14\\,\\text{kW}$ maximum).\n3. That is why the microcontroller monitors the mains all the time.'
        ),
        components: ['Diviseur de mesure du secteur'],
      },
    ],
    prediction: {
      question: t('Que se passe-t-il si l’IGBT se referme alors que V_CE vaut encore 300 V ?', 'ماذا يحدث إذا أُغلق IGBT وV_CE ما يزال 300 V؟', 'What happens if the IGBT turns on while V_CE is still 300 V?'),
      options: [
        t('rien, l’IGBT supporte 1200 V', 'لا شيء، IGBT يتحمّل 1200 V', 'nothing, the IGBT withstands 1200 V'),
        t('C_r se vide dans l’IGBT : pic de courant et ½·C·V² perdu à chaque cycle', 'يفرغ C_r في IGBT: ذروة تيار وضياع ½·C·V² في كلّ دورة', 'C_r dumps into the IGBT: a current spike and ½·C·V² lost every cycle'),
        t('la casserole chauffe davantage', 'يسخن القِدر أكثر', 'the pan heats more'),
      ],
      correctIndex: 1,
      explanation: t(
        '$\\tfrac12 \\times 270\\,\\text{nF} \\times 300^2 = 12\\,\\text{mJ}$ par cycle, soit $\\approx 250\\,\\text{W}$ à $20\\,\\text{kHz}$, dissipés dans l’IGBT. C’est la première cause de destruction d’IGBT sur ces plaques.',
        '‏$\\tfrac12 \\times 270\\,\\text{nF} \\times 300^2 = 12\\,\\text{mJ}$ في كلّ دورة، أي نحو $250\\,\\text{W}$ عند $20\\,\\text{kHz}$ تتبدّد في IGBT. إنه السبب الأوّل لتلف IGBT في هذه المواقد.',
        '$\\tfrac12 \\times 270\\,\\text{nF} \\times 300^2 = 12\\,\\text{mJ}$ per cycle, i.e. $\\approx 250\\,\\text{W}$ at $20\\,\\text{kHz}$, dissipated in the IGBT. It is the leading cause of IGBT failure in these hobs.'
      ),
    },
    teacherNote: t(
      'Comparer avec une alimentation à découpage classique : ici, la tension maximale de l’interrupteur est fixée par la résonance, pas par le transformateur.',
      'قارنوا مع تغذية تقطيع عادية: هنا يحدّد الرنين الجهد الأقصى للمفتاح، لا المحوّل.',
      'Compare with a standard switch-mode supply: here, the switch’s maximum voltage is set by the resonance, not by the transformer.'
    ),
  },

  // ------------------------------------------------------------------ 3 · Réglage de puissance
  {
    id: 3,
    slug: 'induction-power',
    pageRef: 'Cas 3 · Puissance',
    title: t('Régler la puissance', 'ضبط القدرة', 'Setting the Power'),
    subtitle: t(
      'Le bouton de la plaque agit sur $T_{on}$. Plus l’IGBT conduit longtemps, plus le courant coupé est grand et plus la casserole reçoit d’énergie, jusqu’à la limite de V_CE. En dessous d’environ $900\\,\\text{W}$, la plaque fonctionne par intermittence.',
      'يؤثّر زرّ الموقد في $T_{on}$. كلّما طال توصيل IGBT كبر التيار المقطوع وتلقّى القِدر طاقة أكثر، حتى حدّ V_CE. وتحت نحو $900\\,\\text{W}$ يعمل الموقد بشكل متقطّع.',
      'The hob’s knob acts on $T_{on}$. The longer the IGBT conducts, the larger the current switched off and the more energy the pan gets, up to the V_CE limit. Below about $900\\,\\text{W}$, the hob runs intermittently.'
    ),
    analogyTitle: t('Le robinet et la chasse d’eau', 'الصنبور وخزّان المرحاض', 'The Tap and the Flush'),
    analogyText: t(
      'Un débit réglable ne descend pas toujours jusqu’à zéro.\n\n- Entre deux limites, on ouvre plus ou moins le robinet : c’est le réglage de $T_{on}$.\n- Sous le débit minimal, on remplit un réservoir et on vide d’un coup de temps en temps : c’est le mode intermittent.\n- En moyenne, la quantité d’eau est la bonne.',
      'التدفّق القابل للضبط لا ينزل دائماً إلى الصفر.\n\n- بين حدّين نفتح الصنبور قليلاً أو كثيراً: إنه ضبط $T_{on}$.\n- تحت التدفّق الأدنى نملأ خزّاناً ونفرغه دفعة من حين لآخر: إنه الوضع المتقطّع.\n- في المتوسّط تكون كمية الماء صحيحة.',
      'An adjustable flow does not always go down to zero.\n\n- Between two limits, you open the tap more or less: that is setting $T_{on}$.\n- Below the minimum flow, you fill a tank and empty it in one go now and then: that is burst mode.\n- On average, the amount of water is right.'
    ),
    theory: [
      {
        fr: "### La courbe P(T_on)\nÀ chaque $T_{on}$ correspondent une puissance et une V_CE crête.\n\n- De $5$ à $40\\,\\mu\\text{s}$, la puissance passe de $\\approx 340\\,\\text{W}$ à plus de $3\\,\\text{kW}$ ; V_CE de $625$ à $1170\\,\\text{V}$.\n- Le microcontrôleur cherche le $T_{on}$ qui donne la consigne, sans dépasser $1100\\,\\text{V}$.\n- La relation n’est pas linéaire : la casserole, le secteur et $C_r$ la déforment ; d’où une régulation en boucle fermée sur la puissance mesurée.\n\n[À retenir : la plaque mesure la puissance (courant et tension secteur) et corrige T_on en permanence.]",
        ar: "### منحنى P(T_on)\nلكلّ $T_{on}$ قدرة وذروة V_CE.\n\n- من $5$ إلى $40\\,\\mu\\text{s}$ تنتقل القدرة من نحو $340\\,\\text{W}$ إلى أكثر من $3\\,\\text{kW}$؛ وV_CE من $625$ إلى $1170\\,\\text{V}$.\n- يبحث المتحكّم عن $T_{on}$ الذي يعطي القيمة المطلوبة دون تجاوز $1100\\,\\text{V}$.\n- العلاقة غير خطّية: يشوّهها القِدر والشبكة و$C_r$؛ ومن هنا تنظيم بحلقة مغلقة على القدرة المقاسة.\n\n[للتذكّر : يقيس الموقد القدرة (تيار الشبكة وجهدها) ويصحّح T_on باستمرار.]",
        en: "### The P(T_on) curve\nEach $T_{on}$ gives a power and a peak V_CE.\n\n- From $5$ to $40\\,\\mu\\text{s}$, power goes from $\\approx 340\\,\\text{W}$ to over $3\\,\\text{kW}$; V_CE from $625$ to $1170\\,\\text{V}$.\n- The microcontroller looks for the $T_{on}$ that gives the set point, without exceeding $1100\\,\\text{V}$.\n- The relationship is not linear: the pan, the mains and $C_r$ distort it; hence closed-loop regulation on measured power.\n\n[Key point : the hob measures power (mains current and voltage) and corrects T_on continuously.]",
      },
      {
        fr: "### Le mode intermittent\nPourquoi ne pas réduire $T_{on}$ à volonté ?\n\n- À très faible $T_{on}$, le courant coupé est petit et les conditions de commutation douce deviennent fragiles, surtout près des passages par zéro du secteur.\n- La commande fixe donc une puissance minimale en continu ($\\approx 900\\,\\text{W}$ ici).\n- En dessous, elle chauffe à $900\\,\\text{W}$ par périodes : pour $500\\,\\text{W}$, $55\\,\\%$ du temps sur des cycles de $2\\,\\text{s}$.\n\n[À retenir : à faible puissance, une plaque à induction « pulse » ; l’inertie thermique de la casserole lisse le tout.]",
        ar: "### الوضع المتقطّع\nلماذا لا نقلّص $T_{on}$ كما نشاء؟\n\n- عند $T_{on}$ صغير جداً يكون التيار المقطوع صغيراً وتصبح شروط التبديل الناعم هشّة، خاصّة قرب المرور بصفر الشبكة.\n- لذا يحدّد التحكّم قدرة دنيا مستمرّة (نحو $900\\,\\text{W}$ هنا).\n- تحتها يسخّن عند $900\\,\\text{W}$ على فترات: لـ $500\\,\\text{W}$، ‏$55\\,\\%$ من الزمن على دورات $2\\,\\text{s}$.\n\n[للتذكّر : عند القدرة المنخفضة «ينبض» موقد الحثّ؛ ويُنعّم العطالةُ الحرارية للقِدر ذلك.]",
        en: "### Burst mode\nWhy not reduce $T_{on}$ at will?\n\n- At very short $T_{on}$, the switched current is small and soft-switching conditions become fragile, especially near the mains zero crossings.\n- So the control sets a minimum continuous power ($\\approx 900\\,\\text{W}$ here).\n- Below it, it heats at $900\\,\\text{W}$ in bursts: for $500\\,\\text{W}$, $55\\,\\%$ of the time over $2\\,\\text{s}$ cycles.\n\n[Key point : at low power, an induction hob “pulses”; the pan’s thermal inertia smooths it out.]",
      },
    ],
    formula: '$\\bar P = \\dfrac{1}{T}\\int_0^T R\\,i_L^2\\,dt, \\qquad \\bar P_{intermittent} = D \\cdot P_{min}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'in3-curve',
        pageRef: 'Ex. 3.1',
        title: t('La carte de puissance du foyer', 'خريطة قدرة الموقد', 'The Hob’s Power Map'),
        summary: t(
          'Point de fonctionnement à $2\\,\\text{kW}$ : $T_{on} = 28{,}3\\,\\mu\\text{s}$, V_CE $1045\\,\\text{V}$ ; le maximum sous la limite est $2{,}40\\,\\text{kW}$.',
          'نقطة التشغيل عند $2\\,\\text{kW}$: ‏$T_{on} = 28.3\\,\\mu\\text{s}$ وV_CE ‏$1045\\,\\text{V}$؛ والأقصى تحت الحدّ $2.40\\,\\text{kW}$.',
          'Operating point at $2\\,\\text{kW}$: $T_{on} = 28.3\\,\\mu\\text{s}$, V_CE $1045\\,\\text{V}$; the maximum below the limit is $2.40\\,\\text{kW}$.'
        ),
        howItWorks: t(
          '1. Sonde « P(T_on) » : la courbe orange est la puissance, la violette V_CE crête, la rouge la limite.\n2. Le point marqué est le $T_{on}$ choisi pour la consigne.\n3. Faites varier la consigne : le point glisse sur la courbe, jamais au-delà de l’intersection avec la limite.',
          '1. مسبار «P(T_on)»: المنحنى البرتقالي هو القدرة والبنفسجي ذروة V_CE والأحمر الحدّ.\n2. النقطة المحدّدة هي $T_{on}$ المختار للقيمة المطلوبة.\n3. غيّروا القيمة المطلوبة: تنزلق النقطة على المنحنى دون تجاوز تقاطعه مع الحدّ.',
          '1. “P(T_on)” probe: the orange curve is power, violet is peak V_CE, red is the limit.\n2. The marked point is the $T_{on}$ chosen for the set point.\n3. Change the set point: the point slides along the curve, never past where it meets the limit.'
        ),
        components: ['Microcontrôleur de la plaque', 'Transformateur de courant'],
      },
      {
        id: 'in3-1200',
        pageRef: 'Ex. 3.2',
        title: t('1,2 kW : plus court, plus rapide', '1.2 kW: أقصر وأسرع', '1.2 kW: Shorter and Faster'),
        summary: t(
          '$T_{on} = 18{,}3\\,\\mu\\text{s}$, $f = 24{,}6\\,\\text{kHz}$, V_CE $895\\,\\text{V}$, $38\\,\\text{A}$ crête.',
          '‏$T_{on} = 18.3\\,\\mu\\text{s}$ و$f = 24.6\\,\\text{kHz}$ وV_CE ‏$895\\,\\text{V}$ و$38\\,\\text{A}$ ذروة.',
          '$T_{on} = 18.3\\,\\mu\\text{s}$, $f = 24.6\\,\\text{kHz}$, V_CE $895\\,\\text{V}$, $38\\,\\text{A}$ peak.'
        ),
        howItWorks: t(
          '1. $T_{on}$ raccourcit, mais l’arche garde presque la même durée : la fréquence augmente.\n2. Avec moins de courant, l’arche est plus basse.\n3. La fréquence de la plaque change donc avec la puissance : c’est normal sur une plaque quasi-résonante.',
          '1. يقصر $T_{on}$ لكن القوس يحافظ تقريباً على المدّة نفسها: يزداد التردد.\n2. مع تيار أقلّ يكون القوس أخفض.\n3. يتغيّر تردد الموقد إذن مع القدرة: أمر عادي في موقد شبه رنيني.',
          '1. $T_{on}$ shortens, but the arch keeps almost the same length: the frequency goes up.\n2. With less current, the arch is lower.\n3. So the hob’s frequency changes with power: normal for a quasi-resonant hob.'
        ),
        components: ['Consigne 1,2 kW'],
      },
      {
        id: 'in3-burst',
        pageRef: 'Ex. 3.3',
        title: t('500 W : la plaque pulse', '500 W: الموقد ينبض', '500 W: the Hob Pulses'),
        summary: t(
          'Consigne $500\\,\\text{W}$ : la plaque chauffe à $\\approx 900\\,\\text{W}$ pendant $55\\,\\%$ du temps.',
          'القيمة المطلوبة $500\\,\\text{W}$: يسخّن الموقد عند نحو $900\\,\\text{W}$ خلال $55\\,\\%$ من الزمن.',
          'Set point $500\\,\\text{W}$: the hob heats at $\\approx 900\\,\\text{W}$ for $55\\,\\%$ of the time.'
        ),
        howItWorks: t(
          '1. Sonde « Secteur » : pendant les phases de marche, le courant de ligne vaut $4{,}2\\,\\text{A}$.\n2. On entend souvent un léger « clac » à chaque reprise : c’est normal.\n3. Pour mijoter très doucement, une casserole à fond épais lisse ces pulsations.',
          '1. مسبار «الشبكة»: خلال مراحل التشغيل يبلغ تيار الخطّ $4.2\\,\\text{A}$.\n2. نسمع غالباً «طقّة» خفيفة عند كلّ استئناف: أمر عادي.\n3. للطهي البطيء جداً يُنعّم قِدر بقاع سميك هذه النبضات.',
          '1. “Mains” probe: during the on phases, the line current is $4.2\\,\\text{A}$.\n2. You often hear a faint “click” at each restart: that is normal.\n3. For very gentle simmering, a thick-bottomed pan smooths these pulses.'
        ),
        components: ['Consigne 500 W'],
      },
    ],
    prediction: {
      question: t('Quand on baisse la puissance de 2 kW à 1,2 kW, la fréquence de découpage…', 'حين نخفض القدرة من 2 kW إلى 1.2 kW، فإن تردد التقطيع…', 'When power is lowered from 2 kW to 1.2 kW, the switching frequency…'),
      options: [t('baisse', 'ينخفض', 'goes down'), t('reste à 20 kHz', 'يبقى 20 kHz', 'stays at 20 kHz'), t('augmente', 'يرتفع', 'goes up')],
      correctIndex: 2,
      explanation: t(
        '$T_{on}$ raccourcit ($28 \\to 18\\,\\mu\\text{s}$) alors que l’arche résonante dure presque autant : la période diminue, la fréquence monte de $20{,}4$ à $24{,}6\\,\\text{kHz}$.',
        'يقصر $T_{on}$ ‏($28 \\to 18\\,\\mu\\text{s}$) بينما يدوم القوس الرنيني تقريباً المدّة نفسها: يقصر الدور ويرتفع التردد من $20.4$ إلى $24.6\\,\\text{kHz}$.',
        '$T_{on}$ shortens ($28 \\to 18\\,\\mu\\text{s}$) while the resonant arch lasts almost as long: the period shrinks, the frequency rises from $20.4$ to $24.6\\,\\text{kHz}$.'
      ),
    },
    teacherNote: t(
      'Avec un wattmètre prise, observer les variations de puissance en mode intermittent : les élèves comprennent tout de suite le principe.',
      'بمقياس واط يُركّب في المقبس، لاحظوا تغيّرات القدرة في الوضع المتقطّع: يفهم الطلاب المبدأ فوراً.',
      'With a plug-in wattmeter, watch the power swing in burst mode: students grasp the principle at once.'
    ),
  },

  // ------------------------------------------------------------------ 4 · Détection de casserole
  {
    id: 4,
    slug: 'induction-pan',
    pageRef: 'Cas 4 · Casserole',
    title: t('Détecter la casserole', 'كشف القِدر', 'Detecting the Pan'),
    subtitle: t(
      'Avant de chauffer, et plusieurs fois par seconde ensuite, la plaque envoie une courte impulsion et compte les oscillations qui suivent. Une bonne casserole les amortit vite ; sans casserole, elles durent longtemps.',
      'قبل التسخين، ثم عدّة مرّات في الثانية، يرسل الموقد نبضة قصيرة ويعدّ التذبذبات التي تليها. يُخمدها القِدر الجيّد بسرعة؛ ودون قِدر تدوم طويلاً.',
      'Before heating, and several times a second afterwards, the hob sends a short pulse and counts the oscillations that follow. A good pan damps them quickly; with no pan, they last a long time.'
    ),
    analogyTitle: t('La cloche', 'الجرس', 'The Bell'),
    analogyText: t(
      'Frappez une cloche : elle sonne longtemps. Posez la main dessus : le son s’éteint aussitôt.\n\n- L’impulsion test est le coup de marteau.\n- La casserole est la main qui absorbe la vibration.\n- La plaque « écoute » combien de temps ça sonne.',
      'اطرقوا جرساً: يرنّ طويلاً. ضعوا اليد عليه: ينطفئ الصوت فوراً.\n\n- نبضة الاختبار هي ضربة المطرقة.\n- القِدر هو اليد التي تمتصّ الاهتزاز.\n- «يستمع» الموقد إلى مدّة الرنين.',
      'Strike a bell: it rings for a long time. Put your hand on it: the sound dies at once.\n\n- The test pulse is the hammer blow.\n- The pan is the hand that absorbs the vibration.\n- The hob “listens” to how long it rings.'
    ),
    theory: [
      {
        fr: "### Compter les oscillations\nAprès l’impulsion, $L$ et $C_r$ oscillent librement ; l’amplitude décroît comme $e^{-\\alpha t}$ avec $\\alpha = R / 2L$.\n\n- Nombre d’oscillations avant de tomber à $10\\,\\%$ : $N = \\ln 10 / (\\alpha T_0)$.\n- Inox : $N \\approx 3$ ; fonte : $\\approx 2$ ; aluminium : $\\approx 24$ ; sans casserole : $\\approx 120$.\n- Le microcontrôleur compte les impulsions d’un comparateur : au-delà de $12$, pas de casserole utilisable.\n\n[À retenir : la détection mesure la résistance ramenée R, exactement ce qui permet de chauffer.]",
        ar: "### عدّ التذبذبات\nبعد النبضة يتذبذب $L$ و$C_r$ بحرّية؛ وتتناقص السعة كـ $e^{-\\alpha t}$ مع $\\alpha = R / 2L$.\n\n- عدد التذبذبات قبل النزول إلى $10\\,\\%$: ‏$N = \\ln 10 / (\\alpha T_0)$.\n- فولاذ مقاوم: ‏$N \\approx 3$؛ حديد زهر: نحو $2$؛ ألومنيوم: نحو $24$؛ دون قِدر: نحو $120$.\n- يعدّ المتحكّم نبضات مقارن: فوق $12$ لا يوجد قِدر صالح.\n\n[للتذكّر : يقيس الكشف المقاومة المنقولة R، وهي بالضبط ما يسمح بالتسخين.]",
        en: "### Counting the oscillations\nAfter the pulse, $L$ and $C_r$ ring freely; the amplitude decays as $e^{-\\alpha t}$ with $\\alpha = R / 2L$.\n\n- Number of oscillations before falling to $10\\,\\%$: $N = \\ln 10 / (\\alpha T_0)$.\n- Stainless: $N \\approx 3$; cast iron: $\\approx 2$; aluminium: $\\approx 24$; no pan: $\\approx 120$.\n- The microcontroller counts a comparator’s pulses: above $12$, no usable pan.\n\n[Key point : detection measures the reflected resistance R, exactly what makes heating possible.]",
      },
      {
        fr: "### Pourquoi l’aluminium échoue\nL’aluminium et le cuivre sont de très bons conducteurs et ne sont pas magnétiques.\n\n- Les courants induits restent en surface, sur une épaisseur plus grande, avec peu de résistance : $R \\approx 0{,}35\\,\\Omega$.\n- Pour $2\\,\\text{kW}$, il faudrait $\\approx 75\\,\\text{A}$ efficaces dans la bobine, et V_CE dépasserait de loin $1200\\,\\text{V}$.\n- Les plaques « tous métaux » utilisent une fréquence bien plus élevée et une autre topologie.\n\n[À retenir : un aimant qui colle au fond de la casserole est le test le plus simple.]",
        ar: "### لماذا يفشل الألومنيوم\nالألومنيوم والنحاس موصلان ممتازان وغير مغناطيسيين.\n\n- تبقى التيارات المحرَّضة على السطح، على سُمك أكبر، بمقاومة قليلة: ‏$R \\approx 0.35\\,\\Omega$.\n- لـ $2\\,\\text{kW}$ يلزم نحو $75\\,\\text{A}$ فعّالة في الوشيعة، وسيتجاوز V_CE ‏$1200\\,\\text{V}$ بكثير.\n- تستعمل المواقد «لكلّ المعادن» تردداً أعلى بكثير وطوبولوجيا أخرى.\n\n[للتذكّر : مغناطيس يلتصق بقاع القِدر هو أبسط اختبار.]",
        en: "### Why aluminium fails\nAluminium and copper are very good conductors and are not magnetic.\n\n- The induced currents stay near the surface, over a greater depth, with little resistance: $R \\approx 0.35\\,\\Omega$.\n- For $2\\,\\text{kW}$, about $75\\,\\text{A}$ rms would be needed in the coil, and V_CE would far exceed $1200\\,\\text{V}$.\n- “All-metal” hobs use a much higher frequency and a different topology.\n\n[Key point : a magnet that sticks to the bottom of the pan is the simplest test.]",
      },
    ],
    formula: '$N = \\dfrac{\\ln 10}{\\alpha\\,T_0}, \\qquad \\alpha = \\dfrac{R}{2L}, \\qquad T_0 = 2\\pi\\sqrt{L C_r}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'in4-steel',
        pageRef: 'Ex. 4.1',
        title: t('Inox : trois oscillations', 'فولاذ مقاوم: ثلاث تذبذبات', 'Stainless Steel: Three Oscillations'),
        summary: t(
          'Avec la casserole en inox, l’impulsion test s’éteint en $\\approx 3$ oscillations : détection immédiate.',
          'مع قِدر الفولاذ المقاوم تخمد نبضة الاختبار في نحو $3$ تذبذبات: كشف فوري.',
          'With the stainless pan, the test pulse dies out in $\\approx 3$ oscillations: immediate detection.'
        ),
        howItWorks: t(
          '1. Sonde « Casserole » : courbe orange amortie très vite.\n2. La courbe grise pointillée montre la même impulsion sans casserole : elle oscille encore à la fin de la fenêtre.\n3. Le rapport des deux amortissements est celui des résistances ramenées.',
          '1. مسبار «القِدر»: منحنى برتقالي يخمد بسرعة كبيرة.\n2. يُظهر المنحنى الرمادي المتقطّع النبضة نفسها دون قِدر: ما يزال يتذبذب في نهاية النافذة.\n3. نسبة التخامدين هي نسبة المقاومتين المنقولتين.',
          '1. “Pan” probe: the orange curve dies away very fast.\n2. The dashed grey curve shows the same pulse without a pan: it is still ringing at the end of the window.\n3. The ratio of the two dampings is that of the reflected resistances.'
        ),
        components: ['Comparateur de détection'],
      },
      {
        id: 'in4-alu',
        pageRef: 'Ex. 4.2',
        title: t('Aluminium : refusé', 'ألومنيوم: مرفوض', 'Aluminium: Rejected'),
        summary: t(
          '$24$ oscillations avant extinction (seuil $12$) : la plaque affiche « pas de casserole » et ne chauffe pas.',
          '‏$24$ تذبذباً قبل الخمود (العتبة $12$): يعرض الموقد «لا قِدر» ولا يسخّن.',
          '$24$ oscillations before dying out (threshold $12$): the hob shows “no pan” and does not heat.'
        ),
        howItWorks: t(
          '1. Même si l’on forçait la chauffe, la puissance maximale sous $1100\\,\\text{V}$ ne serait que de $\\approx 200\\,\\text{W}$.\n2. Le refus protège l’IGBT autant qu’il évite de gaspiller de l’énergie.\n3. Solution : un disque adaptateur en acier, au prix d’un rendement plus faible.',
          '1. حتى لو فُرض التسخين لما تجاوزت القدرة القصوى تحت $1100\\,\\text{V}$ نحو $200\\,\\text{W}$.\n2. يحمي الرفض IGBT بقدر ما يمنع هدر الطاقة.\n3. الحلّ: قرص مُهايئ من الفولاذ على حساب مردود أقلّ.',
          '1. Even if heating were forced, the maximum power under $1100\\,\\text{V}$ would only be $\\approx 200\\,\\text{W}$.\n2. Refusing protects the IGBT as much as it avoids wasting energy.\n3. Fix: a steel adapter disc, at the cost of lower efficiency.'
        ),
        components: ['Casserole aluminium'],
      },
      {
        id: 'in4-none',
        pageRef: 'Ex. 4.3',
        title: t('Rien sur le foyer', 'لا شيء على الموقد', 'Nothing on the Hob'),
        summary: t(
          'Sans casserole, l’oscillation dure $\\approx 120$ cycles : le foyer clignote et se coupe au bout d’une minute.',
          'دون قِدر يدوم التذبذب نحو $120$ دورة: يومض الموقد وينطفئ بعد دقيقة.',
          'With no pan, the ringing lasts $\\approx 120$ cycles: the zone blinks and shuts off after a minute.'
        ),
        howItWorks: t(
          '1. Seule la résistance du cuivre de la bobine amortit l’oscillation.\n2. Une cuillère ou un petit objet ne suffisent pas non plus : surface trop faible.\n3. La plaque répète l’impulsion test toutes les secondes environ, d’où le petit « tic » audible.',
          '1. وحدها مقاومة نحاس الوشيعة تخمد التذبذب.\n2. ولا تكفي ملعقة أو شيء صغير: المساحة صغيرة جداً.\n3. يكرّر الموقد نبضة الاختبار كلّ ثانية تقريباً، ومنه «النقرة» الصغيرة المسموعة.',
          '1. Only the coil’s copper resistance damps the ringing.\n2. A spoon or a small object is not enough either: too little area.\n3. The hob repeats the test pulse about every second, hence the faint audible “tick”.'
        ),
        components: ['Foyer vide'],
      },
    ],
    prediction: {
      question: t('Plus la casserole ramène de résistance, plus l’impulsion test…', 'كلّما أرجع القِدر مقاومة أكبر، فإن نبضة الاختبار…', 'The more resistance the pan reflects, the more the test pulse…'),
      options: [t('oscille longtemps', 'تتذبذب طويلاً', 'rings for long'), t('s’amortit vite', 'تخمد بسرعة', 'dies out quickly'), t('change de fréquence', 'يتغيّر ترددها', 'changes frequency')],
      correctIndex: 1,
      explanation: t(
        'L’amortissement $\\alpha = R/2L$ croît avec R : une casserole qui « boit » bien l’énergie l’absorbe dès les premières oscillations.',
        'يزداد التخامد $\\alpha = R/2L$ مع R: القِدر الذي «يشرب» الطاقة جيّداً يمتصّها منذ التذبذبات الأولى.',
        'Damping $\\alpha = R/2L$ grows with R: a pan that “drinks” energy well absorbs it from the very first oscillations.'
      ),
    },
    teacherNote: t(
      'Faire le test de l’aimant sur plusieurs casseroles de la cuisine du lycée avant la séance, puis comparer avec la simulation.',
      'أجروا اختبار المغناطيس على عدّة قدور من مطبخ الثانوية قبل الحصّة ثم قارنوا بالمحاكاة.',
      'Run the magnet test on several pans from the school kitchen before class, then compare with the simulation.'
    ),
  },

  // ------------------------------------------------------------------ 5 · Pannes
  {
    id: 5,
    slug: 'induction-faults',
    pageRef: 'Cas 5 · Pannes',
    title: t('Diagnostiquer trois pannes', 'تشخيص ثلاثة أعطال', 'Diagnosing Three Faults'),
    subtitle: t(
      'IGBT en court-circuit, condensateur de résonance fatigué, capteur de température coupé : les trois pannes les plus fréquentes en atelier, chacune avec un symptôme différent.',
      'IGBT في قصر، ومكثّف رنين متعب، وحسّاس حرارة مقطوع: الأعطال الثلاثة الأكثر شيوعاً في الورشة، لكلّ منها عرض مختلف.',
      'Shorted IGBT, tired resonant capacitor, open temperature sensor: the three most common workshop faults, each with a different symptom.'
    ),
    analogyTitle: t('Le médecin et les symptômes', 'الطبيب والأعراض', 'The Doctor and the Symptoms'),
    analogyText: t(
      'Un médecin distingue trois malades qui disent tous « ça ne va pas ».\n\n- Le premier s’effondre : plus rien ne fonctionne (fusible).\n- Le deuxième est faible et essoufflé : la plaque chauffe mal et siffle.\n- Le troisième refuse de se lever : un code d’erreur, sans aucun bruit.',
      'يميّز الطبيب ثلاثة مرضى يقولون جميعاً «لست بخير».\n\n- الأوّل ينهار: لا شيء يعمل (المصهر).\n- الثاني ضعيف ولاهث: يسخّن الموقد بشكل سيّئ ويصفر.\n- الثالث يرفض النهوض: رمز خطأ دون أيّ صوت.',
      'A doctor tells apart three patients who all say “I’m not well”.\n\n- The first collapses: nothing works any more (fuse).\n- The second is weak and breathless: the hob heats poorly and whistles.\n- The third refuses to get up: an error code, without a sound.'
    ),
    theory: [
      {
        fr: "### IGBT en court-circuit : la panne n° 1\nLe fusible grille dès le branchement.\n\n- Mesure hors tension, multimètre en mode diode entre C et E : $\\approx 0\\,\\text{V}$ dans les deux sens ⇒ IGBT en court-circuit.\n- Toujours vérifier aussi le pont redresseur (souvent emporté), $C_r$ et la résistance de grille.\n- Remplacer l’IGBT par un modèle de mêmes tension et courant ($1200\\,\\text{V}$, $\\ge 20\\,\\text{A}$, diode intégrée), avec de la pâte thermique neuve.\n- Remise en route avec une ampoule de $100\\,\\text{W}$ en série sur le secteur : si elle brille fort, il reste un court-circuit.\n\n[À retenir : un IGBT ne meurt presque jamais seul ; chercher pourquoi (C_r, ventilateur, commande).]",
        ar: "### IGBT في قصر: العطل رقم 1\nيحترق المصهر منذ التوصيل.\n\n- قياس دون جهد، المقياس في وضع الدايود بين C وE: نحو $0\\,\\text{V}$ في الاتجاهين ⇐ IGBT في قصر.\n- افحصوا دائماً أيضاً قنطرة التقويم (غالباً تتلف معه) و$C_r$ ومقاومة البوّابة.\n- استبدلوا IGBT بطراز بالجهد والتيار نفسيهما ($1200\\,\\text{V}$، ‏$\\ge 20\\,\\text{A}$، دايود مدمج) مع معجون حراري جديد.\n- إعادة التشغيل بمصباح $100\\,\\text{W}$ على التسلسل مع الشبكة: إن أضاء بقوّة فهناك قصر باقٍ.\n\n[للتذكّر : لا يموت IGBT وحده تقريباً أبداً؛ ابحثوا عن السبب (C_r، المروحة، التحكّم).]",
        en: "### Shorted IGBT: fault no. 1\nThe fuse blows as soon as the hob is plugged in.\n\n- Measure unpowered, multimeter in diode mode across C and E: $\\approx 0\\,\\text{V}$ both ways ⇒ shorted IGBT.\n- Always check the bridge rectifier too (often taken out with it), $C_r$ and the gate resistor.\n- Replace the IGBT with one of the same voltage and current ($1200\\,\\text{V}$, $\\ge 20\\,\\text{A}$, built-in diode), with fresh thermal paste.\n- Restart with a $100\\,\\text{W}$ bulb in series with the mains: if it glows brightly, a short remains.\n\n[Key point : an IGBT almost never dies alone; find out why (C_r, fan, control).]",
      },
      {
        fr: "### Condensateur fatigué et capteur coupé\nDeux pannes plus discrètes :\n\n- $C_r$ qui a perdu $40\\,\\%$ de sa capacité : $Z_0$ monte, V_CE atteint la limite plus tôt, la puissance chute ($1{,}24\\,\\text{kW}$ au lieu de $2$) et la fréquence monte. Mesurer $C_r$ dessoudé au capacimètre.\n- Capteur de température du radiateur coupé : le microcontrôleur lit une valeur impossible et refuse de démarrer, avec un code d’erreur. Mesurer la thermistance : quelques dizaines de kΩ à $25\\,\\text{°C}$, pas l’infini.\n\n[À retenir : une plaque qui chauffe « mollement » n’a pas forcément un IGBT faible ; regarder d’abord C_r.]",
        ar: "### مكثّف متعب وحسّاس مقطوع\nعطلان أخفى:\n\n- ‏$C_r$ فقد $40\\,\\%$ من سعته: يرتفع $Z_0$ ويبلغ V_CE الحدّ أبكر وتنخفض القدرة ($1.24\\,\\text{kW}$ بدل $2$) ويرتفع التردد. قيسوا $C_r$ بعد فكّ لحامه بمقياس السعة.\n- حسّاس حرارة المبدّد مقطوع: يقرأ المتحكّم قيمة مستحيلة ويرفض التشغيل مع رمز خطأ. قيسوا الثرمستور: بضع عشرات من kΩ عند $25\\,\\text{°C}$ لا ما لا نهاية.\n\n[للتذكّر : الموقد الذي يسخّن «بفتور» ليس بالضرورة ذا IGBT ضعيف؛ انظروا أوّلاً إلى C_r.]",
        en: "### Tired capacitor and open sensor\nTwo less obvious faults:\n\n- $C_r$ having lost $40\\,\\%$ of its capacitance: $Z_0$ rises, V_CE hits the limit sooner, power drops ($1.24\\,\\text{kW}$ instead of $2$) and frequency rises. Measure $C_r$ desoldered with a capacitance meter.\n- Heatsink temperature sensor open: the microcontroller reads an impossible value and refuses to start, with an error code. Measure the thermistor: a few tens of kΩ at $25\\,\\text{°C}$, not infinity.\n\n[Key point : a hob that heats “weakly” does not necessarily have a weak IGBT; look at C_r first.]",
      },
    ],
    formula: '$Z_0 = \\sqrt{L / C_r}: \\; C_r \\times 0{,}6 \\Rightarrow Z_0 \\times 1{,}29$',
    formulaVars: VARS,
    examples: [
      {
        id: 'in5-igbt',
        pageRef: 'Ex. 5.1',
        title: t('Le fusible grille au branchement', 'يحترق المصهر عند التوصيل', 'The Fuse Blows on Plug-In'),
        summary: t(
          'IGBT en court-circuit C-E : le bus de $323\\,\\text{V}$ se décharge à travers la bobine, le fusible de $15\\,\\text{A}$ fond.',
          'IGBT في قصر C-E: يُفرَّغ الناقل $323\\,\\text{V}$ عبر الوشيعة وينصهر المصهر $15\\,\\text{A}$.',
          'IGBT shorted C-E: the $323\\,\\text{V}$ bus discharges through the coil, the $15\\,\\text{A}$ fuse blows.'
        ),
        howItWorks: t(
          '1. Sonde « Secteur » : aucun courant après la fusion du fusible.\n2. En mode diode : C-E $\\approx 0\\,\\text{V}$ dans les deux sens. Un IGBT sain montre sa diode ($\\approx 0{,}4\\,\\text{V}$) d’un seul côté.\n3. Contrôler aussi le pont : chaque diode doit montrer $\\approx 0{,}5\\,\\text{V}$ dans un sens et rien dans l’autre.',
          '1. مسبار «الشبكة»: لا تيار بعد انصهار المصهر.\n2. في وضع الدايود: ‏C-E نحو $0\\,\\text{V}$ في الاتجاهين. يُظهر IGBT السليم دايوده (نحو $0.4\\,\\text{V}$) في جهة واحدة فقط.\n3. افحصوا القنطرة أيضاً: يجب أن يُظهر كلّ دايود نحو $0.5\\,\\text{V}$ في اتجاه ولا شيء في الآخر.',
          '1. “Mains” probe: no current once the fuse has blown.\n2. In diode mode: C-E $\\approx 0\\,\\text{V}$ both ways. A healthy IGBT shows its diode ($\\approx 0.4\\,\\text{V}$) one way only.\n3. Check the bridge too: each diode should show $\\approx 0.5\\,\\text{V}$ one way and nothing the other.'
        ),
        components: ['IGBT 1200 V 20–25 A', 'Fusible 15 A temporisé'],
      },
      {
        id: 'in5-cap',
        pageRef: 'Ex. 5.2',
        title: t('Chauffe faible et sifflement', 'تسخين ضعيف وصفير', 'Weak Heating and Whistling'),
        summary: t(
          '$C_r$ à $162\\,\\text{nF}$ : $Z_0 = 23{,}6\\,\\Omega$, la limite de V_CE plafonne la puissance à $1{,}24\\,\\text{kW}$.',
          '‏$C_r$ عند $162\\,\\text{nF}$: ‏$Z_0 = 23.6\\,\\Omega$ ويحدّ سقف V_CE القدرة عند $1.24\\,\\text{kW}$.',
          '$C_r$ at $162\\,\\text{nF}$: $Z_0 = 23.6\\,\\Omega$, the V_CE limit caps power at $1.24\\,\\text{kW}$.'
        ),
        howItWorks: t(
          '1. Sonde « P(T_on) » : la courbe violette de V_CE coupe la limite bien plus tôt.\n2. La fréquence de résonance passe à $41{,}7\\,\\text{kHz}$ : le comportement change, l’IGBT chauffe davantage par watt.\n3. Remplacer $C_r$ par un MKP de même valeur et de même tension ($1200\\,\\text{V}$ minimum).',
          '1. مسبار «P(T_on)»: يقطع منحنى V_CE البنفسجي الحدّ أبكر بكثير.\n2. ينتقل تردد الرنين إلى $41.7\\,\\text{kHz}$: يتغيّر السلوك ويسخن IGBT أكثر لكلّ واط.\n3. استبدلوا $C_r$ بمكثّف MKP بالقيمة والجهد نفسيهما ($1200\\,\\text{V}$ على الأقلّ).',
          '1. “P(T_on)” probe: the violet V_CE curve crosses the limit much earlier.\n2. The resonant frequency moves to $41.7\\,\\text{kHz}$: behaviour changes, the IGBT heats more per watt.\n3. Replace $C_r$ with an MKP of the same value and voltage ($1200\\,\\text{V}$ minimum).'
        ),
        components: ['C_r MKP 270 nF 1200 V'],
      },
      {
        id: 'in5-ntc',
        pageRef: 'Ex. 5.3',
        title: t('Code d’erreur, aucun bruit', 'رمز خطأ دون أيّ صوت', 'Error Code, No Sound'),
        summary: t(
          'Thermistance du radiateur coupée : la plaque affiche une erreur et refuse de démarrer, sans tenter la moindre impulsion.',
          'ثرمستور المبدّد مقطوع: يعرض الموقد خطأ ويرفض التشغيل دون أيّ نبضة.',
          'Heatsink thermistor open: the hob shows an error and refuses to start, without a single pulse.'
        ),
        howItWorks: t(
          '1. Sonde « V_CE » : aucune activité.\n2. Mesurer la thermistance débranchée : infinie ⇒ coupée ; quelques kΩ à quelques dizaines de kΩ ⇒ bonne, chercher le connecteur.\n3. Ne jamais la ponter par une résistance fixe : la plaque perdrait sa protection thermique.',
          '1. مسبار «V_CE»: لا نشاط.\n2. قيسوا الثرمستور مفصولاً: لا نهائية ⇐ مقطوع؛ بضعة kΩ إلى عشرات kΩ ⇐ سليم، ابحثوا في الموصل.\n3. لا تستبدلوه أبداً بمقاومة ثابتة: سيفقد الموقد حمايته الحرارية.',
          '1. “V_CE” probe: no activity.\n2. Measure the thermistor unplugged: infinite ⇒ open; a few kΩ to a few tens of kΩ ⇒ fine, check the connector.\n3. Never bypass it with a fixed resistor: the hob would lose its thermal protection.'
        ),
        components: ['Thermistance du radiateur'],
      },
    ],
    prediction: {
      question: t(
        'Une plaque chauffe faiblement à pleine puissance et siffle. Le premier composant à contrôler est…',
        'موقد يسخّن بضعف عند القدرة القصوى ويصفر. أوّل قطعة يجب فحصها هي…',
        'A hob heats weakly at full power and whistles. The first part to check is…'
      ),
      options: [t('le fusible', 'المصهر', 'the fuse'), t('le condensateur de résonance', 'مكثّف الرنين', 'the resonant capacitor'), t('le ventilateur', 'المروحة', 'the fan')],
      correctIndex: 1,
      explanation: t(
        'Un fusible grillé empêcherait tout fonctionnement. Un $C_r$ qui a perdu de la capacité fait monter V_CE : la commande réduit $T_{on}$ et la puissance chute, avec un bruit plus aigu.',
        'المصهر المحترق يمنع أيّ تشغيل. أمّا $C_r$ الذي فقد سعته فيرفع V_CE: يقلّص التحكّم $T_{on}$ وتنخفض القدرة مع صوت أحدّ.',
        'A blown fuse would stop everything. A $C_r$ that has lost capacitance raises V_CE: the control cuts $T_{on}$ and power drops, with a higher-pitched noise.'
      ),
    },
    teacherNote: t(
      'Avant toute mesure, décharger le condensateur de bus et attendre une minute : la carte est au potentiel du secteur.',
      'قبل أيّ قياس، فرّغوا مكثّف الناقل وانتظروا دقيقة: البطاقة عند جهد الشبكة.',
      'Before any measurement, discharge the bus capacitor and wait a minute: the board sits at mains potential.'
    ),
  },
];
