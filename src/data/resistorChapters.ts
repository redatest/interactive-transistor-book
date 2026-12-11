import { ChapterDef } from '../types';

export const RESISTOR_CHAPTERS: ChapterDef[] = [
  // ------------------------------------------------------------------ 1
  {
    id: 1,
    slug: 'ohm-law',
    pageRef: 'Ch. 1 · Loi d’Ohm',
    title: {
      fr: 'La loi d’Ohm : tension, courant, résistance',
      ar: 'قانون أوم: الجهد والتيار والمقاومة',
      en: 'Ohm’s Law: Voltage, Current, Resistance',
    },
    subtitle: {
      fr: 'Une résistance impose une relation fixe entre la tension à ses bornes et le courant qui la traverse : $U = R \\cdot I$. Toute la suite du cours repose sur cette ligne.',
      ar: 'تفرض المقاومة علاقة ثابتة بين الجهد بين طرفيها والتيار المارّ فيها: $U = R \\cdot I$. وكل ما يأتي في هذا المسار مبنيّ على هذا السطر.',
      en: 'A resistor imposes a fixed relationship between the voltage across it and the current through it: $U = R \\cdot I$. The rest of the course builds on this line.',
    },
    analogyTitle: { fr: 'Le tuyau étroit', ar: 'الأنبوب الضيّق', en: 'The Narrow Pipe' },
    analogyText: {
      fr: 'Un réservoir pousse de l’eau dans un tuyau.\n\n- La **pression** est la tension $U$.\n- Le **débit** est le courant $I$.\n- Un **rétrécissement** du tuyau freine l’eau : c’est la résistance $R$.\n\nPlus de pression donne plus de débit ; un tuyau plus étroit donne moins de débit à pression égale.',
      ar: 'خزّان يدفع الماء في أنبوب.\n\n- **الضغط** هو الجهد $U$.\n- **التدفّق** هو التيار $I$.\n- **تضيّق** الأنبوب يكبح الماء: إنه المقاومة $R$.\n\nضغط أكبر يعطي تدفّقاً أكبر؛ وأنبوب أضيق يعطي تدفّقاً أقل بالضغط نفسه.',
      en: 'A tank pushes water through a pipe.\n\n- **Pressure** is the voltage $U$.\n- **Flow** is the current $I$.\n- A **narrowing** in the pipe slows the water: that is the resistance $R$.\n\nMore pressure gives more flow; a narrower pipe gives less flow at the same pressure.',
    },
    theory: [
      {
        fr: '### Trois grandeurs, une relation\n$$U = R \\cdot I \\qquad I = \\dfrac{U}{R} \\qquad R = \\dfrac{U}{I}$$\nAvec $U$ en volts, $I$ en ampères et $R$ en ohms ($\\Omega$). En électronique on manipule surtout des $\\text{k}\\Omega$ et des $\\text{mA}$ : $\\text{V} / \\text{k}\\Omega = \\text{mA}$.',
        ar: '### ثلاثة مقادير وعلاقة واحدة\n$$U = R \\cdot I \\qquad I = \\dfrac{U}{R} \\qquad R = \\dfrac{U}{I}$$\nحيث $U$ بالفولط و$I$ بالأمبير و$R$ بالأوم ($\\Omega$). وفي الإلكترونيات نتعامل غالباً مع $\\text{k}\\Omega$ و$\\text{mA}$: $\\text{V} / \\text{k}\\Omega = \\text{mA}$.',
        en: '### Three quantities, one relationship\n$$U = R \\cdot I \\qquad I = \\dfrac{U}{R} \\qquad R = \\dfrac{U}{I}$$\nWith $U$ in volts, $I$ in amps and $R$ in ohms ($\\Omega$). In electronics we mostly handle $\\text{k}\\Omega$ and $\\text{mA}$: $\\text{V} / \\text{k}\\Omega = \\text{mA}$.',
      },
      {
        fr: '### Un dipôle linéaire\nLa caractéristique $U(I)$ d’une résistance est une **droite passant par l’origine** : doubler la tension double le courant. Son inverse est la **conductance** $G = 1/R$, en siemens ($\\text{S}$).\n\n[Une diode ou une lampe ne suivent pas cette droite : elles ne sont pas « ohmiques ».]',
        ar: '### ثنائي قطب خطّي\nمميّزة المقاومة $U(I)$ **خط مستقيم يمرّ بالمبدأ**: مضاعفة الجهد تضاعف التيار. ومقلوبها هو **الموصلية** $G = 1/R$ بالسيمنز ($\\text{S}$).\n\n[الدايود أو المصباح لا يتبعان هذا الخط: ليسا « أوميّين ».]',
        en: '### A linear component\nA resistor’s $U(I)$ characteristic is a **straight line through the origin**: doubling the voltage doubles the current. Its inverse is the **conductance** $G = 1/R$, in siemens ($\\text{S}$).\n\n[A diode or a lamp does not follow this line: they are not “ohmic”.]',
      },
      {
        fr: '### Toute résistance chauffe\nL’énergie perdue par les charges devient de la chaleur (**effet Joule**) :\n$$P = U \\cdot I = R \\cdot I^2 = \\dfrac{U^2}{R}$$\nUne résistance courante (traversante, ¼ W) ne supporte que $0{,}25\\,\\text{W}$ : le chapitre 4 y revient.',
        ar: '### كل مقاومة تسخن\nتتحوّل الطاقة التي تفقدها الشحنات إلى حرارة (**أثر جول**):\n$$P = U \\cdot I = R \\cdot I^2 = \\dfrac{U^2}{R}$$\nالمقاومة العادية (ذات الأسلاك، ¼ W) لا تتحمّل إلا $0.25\\,\\text{W}$: يعود الفصل 4 إلى ذلك.',
        en: '### Every resistor heats up\nThe energy lost by the charges becomes heat (**Joule heating**):\n$$P = U \\cdot I = R \\cdot I^2 = \\dfrac{U^2}{R}$$\nA common through-hole resistor (¼ W) handles only $0.25\\,\\text{W}$: chapter 4 comes back to this.',
      },
    ],
    formula: '$U = R \\cdot I \\quad \\cdot \\quad G = \\dfrac{1}{R} \\quad \\cdot \\quad P = U \\cdot I = \\dfrac{U^2}{R}$',
    formulaVars: [
      { symbol: '$U$', meaning: { fr: 'Tension aux bornes', ar: 'الجهد بين الطرفين', en: 'Voltage across' }, unit: '$\\text{V}$' },
      { symbol: '$I$', meaning: { fr: 'Courant traversant', ar: 'التيار المارّ', en: 'Current through' }, unit: '$\\text{A}$' },
      { symbol: '$R$', meaning: { fr: 'Résistance', ar: 'المقاومة', en: 'Resistance' }, unit: '$\\Omega$' },
      { symbol: '$G$', meaning: { fr: 'Conductance', ar: 'الموصلية', en: 'Conductance' }, unit: '$\\text{S}$' },
    ],
    examples: [
      {
        id: 'ohm-basic',
        pageRef: 'Ex. 1.1',
        title: { fr: '9 V sur 1 kΩ', ar: '9 V على 1 kΩ', en: '9 V Across 1 kΩ' },
        summary: {
          fr: 'Une pile de $9\\,\\text{V}$ sur une résistance de $1\\,\\text{k}\\Omega$ : $I = 9\\,\\text{mA}$, $P = 81\\,\\text{mW}$.',
          ar: 'بطارية $9\\,\\text{V}$ على مقاومة $1\\,\\text{k}\\Omega$: $I = 9\\,\\text{mA}$ و$P = 81\\,\\text{mW}$.',
          en: 'A $9\\,\\text{V}$ battery across a $1\\,\\text{k}\\Omega$ resistor: $I = 9\\,\\text{mA}$, $P = 81\\,\\text{mW}$.',
        },
        howItWorks: {
          fr: '1. **Courant** : $I = \\dfrac{9\\,\\text{V}}{1\\,\\text{k}\\Omega} = 9\\,\\text{mA}$.\n2. **Conductance** : $G = 1/1000 = 1\\,\\text{mS}$.\n3. **Puissance** : $P = 9 \\times 0{,}009 = 81\\,\\text{mW}$, un tiers de ce que tolère une ¼ W.\n\nFaites varier $E$ : le point se déplace sur la droite $U(I)$, sa pente ne change pas.',
          ar: '1. **التيار**: $I = \\dfrac{9\\,\\text{V}}{1\\,\\text{k}\\Omega} = 9\\,\\text{mA}$.\n2. **الموصلية**: $G = 1/1000 = 1\\,\\text{mS}$.\n3. **القدرة**: $P = 9 \\times 0.009 = 81\\,\\text{mW}$، أي ثلث ما تتحمّله مقاومة ¼ W.\n\nغيّر $E$: تتحرّك النقطة على الخط $U(I)$ ولا يتغيّر ميله.',
          en: '1. **Current**: $I = \\dfrac{9\\,\\text{V}}{1\\,\\text{k}\\Omega} = 9\\,\\text{mA}$.\n2. **Conductance**: $G = 1/1000 = 1\\,\\text{mS}$.\n3. **Power**: $P = 9 \\times 0.009 = 81\\,\\text{mW}$, a third of what a ¼ W part tolerates.\n\nVary $E$: the point moves along the $U(I)$ line, its slope does not change.',
        },
        components: ['E = 9 V', 'R = 1 kΩ'],
      },
      {
        id: 'ohm-conductance',
        pageRef: 'Ex. 1.2',
        title: { fr: '5 V sur 100 Ω : à la limite du ¼ W', ar: '5 V على 100 Ω: عند حدّ ¼ W', en: '5 V Across 100 Ω: At the ¼ W Limit' },
        summary: {
          fr: 'Dix fois moins de résistance, et la tension divisée par 1,8 : $I = 50\\,\\text{mA}$, $G = 10\\,\\text{mS}$ et $P = 250\\,\\text{mW}$, pile la puissance d’une ¼ W.',
          ar: 'مقاومة أقل بعشر مرات وجهد مقسوم على 1.8: $I = 50\\,\\text{mA}$ و$G = 10\\,\\text{mS}$ و$P = 250\\,\\text{mW}$، أي بالضبط قدرة مقاومة ¼ W.',
          en: 'Ten times less resistance and the voltage divided by 1.8: $I = 50\\,\\text{mA}$, $G = 10\\,\\text{mS}$ and $P = 250\\,\\text{mW}$, exactly a ¼ W rating.',
        },
        howItWorks: {
          fr: '- $I = 5 / 100 = 50\\,\\text{mA}$ : la résistance plus faible laisse passer beaucoup plus de courant.\n- $P = U^2/R = 25/100 = 0{,}25\\,\\text{W}$.\n- Passez à $6\\,\\text{V}$ : $P = 0{,}36\\,\\text{W}$, la puissance croît comme le **carré** de la tension.\n\nOn retiendra : à faible $R$, vérifier la puissance avant de choisir le composant.',
          ar: '- $I = 5 / 100 = 50\\,\\text{mA}$: المقاومة الأضعف تمرّر تياراً أكبر بكثير.\n- $P = U^2/R = 25/100 = 0.25\\,\\text{W}$.\n- انتقل إلى $6\\,\\text{V}$: $P = 0.36\\,\\text{W}$، فالقدرة تنمو مثل **مربّع** الجهد.\n\nالخلاصة: مع $R$ صغيرة تحقّق من القدرة قبل اختيار المكوّن.',
          en: '- $I = 5 / 100 = 50\\,\\text{mA}$: the smaller resistance lets much more current through.\n- $P = U^2/R = 25/100 = 0.25\\,\\text{W}$.\n- Go to $6\\,\\text{V}$: $P = 0.36\\,\\text{W}$, power grows with the **square** of the voltage.\n\nTakeaway: with a small $R$, check the power before choosing the part.',
        },
        components: ['E = 5 V', 'R = 100 Ω'],
      },
    ],
    prediction: {
      question: {
        fr: 'Une résistance de $4{,}7\\,\\text{k}\\Omega$ est branchée sur $12\\,\\text{V}$. Quel courant la traverse ?',
        ar: 'مقاومة $4.7\\,\\text{k}\\Omega$ موصولة على $12\\,\\text{V}$. ما التيار المارّ فيها؟',
        en: 'A $4.7\\,\\text{k}\\Omega$ resistor is connected to $12\\,\\text{V}$. What current flows through it?',
      },
      options: [
        { fr: '$56\\,\\text{mA}$', ar: '$56\\,\\text{mA}$', en: '$56\\,\\text{mA}$' },
        { fr: '$2{,}55\\,\\text{mA}$', ar: '$2.55\\,\\text{mA}$', en: '$2.55\\,\\text{mA}$' },
        { fr: '$0{,}39\\,\\text{mA}$', ar: '$0.39\\,\\text{mA}$', en: '$0.39\\,\\text{mA}$' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**$I = U/R = 12 / 4\\,700 \\approx 2{,}55\\,\\text{mA}$.** Astuce : des volts divisés par des kilo-ohms donnent directement des milliampères ($12 / 4{,}7 = 2{,}55$).',
        ar: '**$I = U/R = 12 / 4\\,700 \\approx 2.55\\,\\text{mA}$.** حيلة: الفولط مقسوماً على الكيلو أوم يعطي الميلي أمبير مباشرة ($12 / 4.7 = 2.55$).',
        en: '**$I = U/R = 12 / 4\\,700 \\approx 2.55\\,\\text{mA}$.** Tip: volts divided by kilo-ohms give milliamps directly ($12 / 4.7 = 2.55$).',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Faites tracer $U(I)$ point par point avec le curseur $E$, puis basculez sur la vue « hyperbole » : les élèves voient que $I \\propto U$ à $R$ fixe, mais $I \\propto 1/R$ à $U$ fixe.',
      ar: '**نصيحة تربوية.** اطلب رسم $U(I)$ نقطة بنقطة بالمزلق $E$، ثم انتقل إلى عرض « القطع الزائد »: يرى الطلاب أن $I \\propto U$ عند $R$ ثابتة، وأن $I \\propto 1/R$ عند $U$ ثابت.',
      en: '**Teaching tip.** Have students plot $U(I)$ point by point with the $E$ slider, then switch to the “hyperbola” view: they see that $I \\propto U$ at fixed $R$, but $I \\propto 1/R$ at fixed $U$.',
    },
  },
  // ------------------------------------------------------------------ 2
  {
    id: 2,
    slug: 'series-resistors',
    pageRef: 'Ch. 2 · Série',
    title: {
      fr: 'Résistances en série : additionner les obstacles',
      ar: 'المقاومات على التوالي: جمع العوائق الكهربائية',
      en: 'Resistors in Series: Adding Up the Obstacles',
    },
    subtitle: {
      fr: 'Avant d’aborder les circuits à plusieurs mailles, découvrez pourquoi des résistances placées bout à bout **additionnent leurs valeurs** ($R_{eq} = R_1 + R_2$) et freinent d’autant le courant.',
      ar: 'قبل التطرّق إلى الدارات متعددة الحلقات، اكتشف لماذا **تُجمع قيم** المقاومات الموصولة طرفاً لطرف ($R_{eq} = R_1 + R_2$) فتكبح التيار بالقدر نفسه.',
      en: 'Before tackling multi-loop circuits, discover why resistors placed end to end **add their values** ($R_{eq} = R_1 + R_2$) and hold back the current accordingly.',
    },
    analogyTitle: {
      fr: 'Deux rétrécissements à la queue leu leu',
      ar: 'ممرّان ضيّقان متتاليان في طريق واحد',
      en: 'Two Bottlenecks in a Row',
    },
    analogyText: {
      fr: 'Imaginez une route à une seule voie : chaque voiture doit franchir un premier rétrécissement $R_1$, puis un second $R_2$.\n\n- Il n’existe **aucun raccourci** : chaque électron subit les deux freins, l’un après l’autre.\n- La résistance totale s’additionne donc : $R_{eq} = R_1 + R_2$.\n- Conséquence : le débit $I$ diminue.',
      ar: 'تخيّل طريقاً بمسار واحد: على كل سيارة أن تعبر ممرّاً ضيّقاً أول $R_1$، ثم ممرّاً ثانياً $R_2$.\n\n- **لا يوجد أي طريق مختصر**: يتعرّض كل إلكترون للكابحين، واحداً تلو الآخر.\n- لذلك تُجمع المقاومة الكلية: $R_{eq} = R_1 + R_2$.\n- النتيجة: ينخفض التدفق $I$.',
      en: 'Picture a single-lane road: every car must get through a first bottleneck $R_1$, then a second one $R_2$.\n\n- There is **no shortcut**: each electron suffers both brakes, one after the other.\n- The total resistance therefore adds up: $R_{eq} = R_1 + R_2$.\n- Consequence: the flow $I$ decreases.',
    },
    theory: [
      {
        fr: '### Reconnaître un montage en série\nDeux résistances sont **en série** lorsqu’elles sont reliées bout à bout par un fil unique, **sans aucun embranchement** entre elles. Le **même courant** $I$ traverse donc obligatoirement $R_1$, $R_2$ et $R_3$.',
        ar: '### التعرّف على التركيب على التوالي\nتكون مقاومتان **على التوالي** عندما تُوصلان طرفاً لطرف بسلك واحد، **دون أي تفرّع** بينهما. لذلك يمرّ **التيار نفسه** $I$ حتماً عبر $R_1$ و$R_2$ و$R_3$.',
        en: '### Recognising a series circuit\nTwo resistors are **in series** when they are joined end to end by a single wire, **with no branch** between them. The **same current** $I$ must therefore flow through $R_1$, $R_2$ and $R_3$.',
      },
      {
        fr: '### Calculer la résistance équivalente\nOn additionne simplement les valeurs :\n$$R_{eq} = R_1 + R_2 \\ (+ R_3)$$\n**Contrôle rapide** : $R_{eq}$ est toujours strictement **plus grande que la plus grande** des résistances.',
        ar: '### حساب المقاومة المكافئة\nنجمع القيم ببساطة:\n$$R_{eq} = R_1 + R_2 \\ (+ R_3)$$\n**تحقّق سريع**: تكون $R_{eq}$ دائماً **أكبر تماماً من أكبر** المقاومات.',
        en: '### Computing the equivalent resistance\nSimply add the values:\n$$R_{eq} = R_1 + R_2 \\ (+ R_3)$$\n**Quick check**: $R_{eq}$ is always strictly **greater than the largest** of the resistors.',
      },
      {
        fr: '### Partage de la tension et de la puissance\nLe courant $I$ étant identique partout, la loi d’Ohm $U_k = R_k \\cdot I$ montre que **la plus grande résistance reçoit la plus grande chute de tension**. C’est donc aussi elle qui chauffe le plus : $P_k = R_k \\cdot I^2$.',
        ar: '### تقاسم الجهد والقدرة\nبما أن التيار $I$ متماثل في كل مكان، يبيّن قانون أوم $U_k = R_k \\cdot I$ أن **المقاومة الأكبر تتلقّى أكبر هبوط في الجهد**. وهي أيضاً التي تسخن أكثر: $P_k = R_k \\cdot I^2$.',
        en: '### Sharing voltage and power\nSince the current $I$ is the same everywhere, Ohm’s law $U_k = R_k \\cdot I$ shows that **the largest resistor receives the largest voltage drop**. It is therefore also the one that heats up most: $P_k = R_k \\cdot I^2$.',
      },
      {
        fr: '### Astuce d’atelier\nOn associe des résistances en série pour :\n\n- obtenir une valeur absente de sa boîte (par exemple $1\\,\\text{k}\\Omega + 2{,}2\\,\\text{k}\\Omega = 3{,}2\\,\\text{k}\\Omega$) ;\n- **répartir la chaleur** sur deux résistances identiques.',
        ar: '### حيلة من الورشة\nنجمع المقاومات على التوالي من أجل:\n\n- الحصول على قيمة غير موجودة في علبتك (مثلاً $1\\,\\text{k}\\Omega + 2.2\\,\\text{k}\\Omega = 3.2\\,\\text{k}\\Omega$)؛\n- **توزيع الحرارة** على مقاومتين متماثلتين.',
        en: '### Workshop tip\nResistors are combined in series to:\n\n- obtain a value missing from your kit (for example $1\\,\\text{k}\\Omega + 2.2\\,\\text{k}\\Omega = 3.2\\,\\text{k}\\Omega$);\n- **spread the heat** over two identical resistors.',
      },
    ],
    formula: '$R_{eq} = R_1 + R_2 \\ (+R_3) \\quad \\cdot \\quad I = \\dfrac{E}{R_{eq}} \\quad \\cdot \\quad U_k = R_k \\cdot I$',
    formulaVars: [
      { symbol: '$R_{eq}$', meaning: { fr: 'Résistance équivalente totale (somme)', ar: 'المقاومة المكافئة الكلية (المجموع)', en: 'Total equivalent resistance (sum)' }, unit: '$\\Omega$' },
      { symbol: '$I$', meaning: { fr: 'Courant identique dans toute la chaîne', ar: 'التيار المشترك في السلسلة كلها', en: 'Same current throughout the chain' }, unit: '$\\text{mA}$' },
      { symbol: '$U_1,\\ U_2$', meaning: { fr: 'Tensions individuelles ($U_1 + U_2 = E$)', ar: 'الجهود الفردية ($U_1 + U_2 = E$)', en: 'Individual voltages ($U_1 + U_2 = E$)' }, unit: '$\\text{V}$' },
    ],
    examples: [
      {
        id: 'series-res-combine',
        pageRef: 'Ex. 2.1',
        title: { fr: 'Fabriquer 3 kΩ avec 1 kΩ + 2 kΩ', ar: 'تركيب 3kΩ من 1kΩ + 2kΩ', en: 'Making 3 kΩ from 1 kΩ + 2 kΩ' },
        summary: {
          fr: 'Deux résistances bout à bout forment un bloc équivalent de $3{,}0\\,\\text{k}\\Omega$, qui limite le courant de la pile de $9\\,\\text{V}$ à exactement $3{,}00\\,\\text{mA}$.',
          ar: 'تشكّل مقاومتان موصولتان طرفاً لطرف كتلة مكافئة قيمتها $3.0\\,\\text{k}\\Omega$، تحدّ تيار البطارية $9\\,\\text{V}$ عند $3.00\\,\\text{mA}$ تماماً.',
          en: 'Two resistors end to end form an equivalent $3.0\\,\\text{k}\\Omega$ block, which limits the current from the $9\\,\\text{V}$ battery to exactly $3.00\\,\\text{mA}$.',
        },
        howItWorks: {
          fr: '1. **Câblage.** $R_1$ ($1\\,\\text{k}\\Omega$) et $R_2$ ($2\\,\\text{k}\\Omega$) sont reliées l’une après l’autre entre $+9\\,\\text{V}$ et la masse.\n2. **Résistance équivalente.** Vue de la pile $E_1$, la chaîne équivaut à une résistance unique : $R_{eq} = R_1 + R_2 = 3\\,000\\,\\Omega$.\n3. **Courant.** $I = \\dfrac{9\\,\\text{V}}{3\\,000\\,\\Omega} = 3{,}00\\,\\text{mA}$.\n4. **Tensions.** Ce même courant crée $U_1 = 3{,}00\\,\\text{V}$ aux bornes de $R_1$, et le double, $U_2 = 6{,}00\\,\\text{V}$, aux bornes de $R_2$.\n\n**Vérification** : $3{,}00 + 6{,}00 = 9\\,\\text{V}$.',
          ar: '1. **التوصيل.** توصل $R_1$ ($1\\,\\text{k}\\Omega$) و$R_2$ ($2\\,\\text{k}\\Omega$) واحدة تلو الأخرى بين $+9\\,\\text{V}$ والأرضي.\n2. **المقاومة المكافئة.** من وجهة نظر البطارية $E_1$، تكافئ السلسلةُ مقاومةً واحدة: $R_{eq} = R_1 + R_2 = 3\\,000\\,\\Omega$.\n3. **التيار.** $I = \\dfrac{9\\,\\text{V}}{3\\,000\\,\\Omega} = 3.00\\,\\text{mA}$.\n4. **الجهود.** يُنشئ هذا التيار نفسه $U_1 = 3.00\\,\\text{V}$ على طرفي $R_1$، وضعفه، $U_2 = 6.00\\,\\text{V}$، على طرفي $R_2$.\n\n**التحقّق**: $3.00 + 6.00 = 9\\,\\text{V}$.',
          en: '1. **Wiring.** $R_1$ ($1\\,\\text{k}\\Omega$) and $R_2$ ($2\\,\\text{k}\\Omega$) are connected one after the other between $+9\\,\\text{V}$ and ground.\n2. **Equivalent resistance.** Seen from battery $E_1$, the chain is equivalent to a single resistor: $R_{eq} = R_1 + R_2 = 3\\,000\\,\\Omega$.\n3. **Current.** $I = \\dfrac{9\\,\\text{V}}{3\\,000\\,\\Omega} = 3.00\\,\\text{mA}$.\n4. **Voltages.** This same current creates $U_1 = 3.00\\,\\text{V}$ across $R_1$, and twice as much, $U_2 = 6.00\\,\\text{V}$, across $R_2$.\n\n**Check**: $3.00 + 6.00 = 9\\,\\text{V}$.',
        },
        components: ['9V', 'R₁ 1kΩ', 'R₂ 2kΩ', 'R_eq 3kΩ'],
      },
      {
        id: 'series-res-equal-double',
        pageRef: 'Ex. 2.2',
        title: { fr: 'Doubler R et partager la chaleur (2,2 kΩ + 2,2 kΩ)', ar: 'مضاعفة المقاومة وتقاسم الحرارة (2.2kΩ + 2.2kΩ)', en: 'Doubling R and Sharing the Heat (2.2 kΩ + 2.2 kΩ)' },
        summary: {
          fr: 'Deux résistances égales en série donnent $R_{eq} = 2R$ ($4{,}4\\,\\text{k}\\Omega$) : elles divisent la tension par 2 et doublent la capacité à évacuer la chaleur.',
          ar: 'تعطي مقاومتان متساويتان على التوالي $R_{eq} = 2R$ ($4.4\\,\\text{k}\\Omega$): فيتقاسمان الجهد مناصفةً وتتضاعف القدرة على تصريف الحرارة.',
          en: 'Two equal resistors in series give $R_{eq} = 2R$ ($4.4\\,\\text{k}\\Omega$): they halve the voltage across each and double the ability to shed heat.',
        },
        howItWorks: {
          fr: 'Avec $R_1 = R_2 = 2{,}2\\,\\text{k}\\Omega$ sous $12\\,\\text{V}$ :\n\n- la résistance équivalente **double exactement** : $R_{eq} = 4{,}4\\,\\text{k}\\Omega$ ;\n- le courant tombe à $I = \\dfrac{12\\,\\text{V}}{4{,}4\\,\\text{k}\\Omega} \\approx 2{,}73\\,\\text{mA}$ ;\n- les résistances étant identiques, chacune reçoit **exactement la moitié** de la tension ($U_1 = U_2 = 6{,}00\\,\\text{V}$) et la moitié de la chaleur totale.\n\nC’est une astuce très courante pour éviter qu’une résistance seule ne surchauffe ou ne dépasse sa tension maximale.',
          ar: 'مع $R_1 = R_2 = 2.2\\,\\text{k}\\Omega$ تحت $12\\,\\text{V}$:\n\n- **تتضاعف** المقاومة المكافئة **تماماً**: $R_{eq} = 4.4\\,\\text{k}\\Omega$؛\n- ينخفض التيار إلى $I = \\dfrac{12\\,\\text{V}}{4.4\\,\\text{k}\\Omega} \\approx 2.73\\,\\text{mA}$؛\n- ولأن المقاومتين متماثلتان، تتلقّى كلٌّ منهما **نصف** الجهد **تماماً** ($U_1 = U_2 = 6.00\\,\\text{V}$) ونصف الحرارة الكلية.\n\nوهي حيلة شائعة جداً لتجنّب أن تسخن مقاومة واحدة أكثر من اللازم أو تتجاوز جهدها الأقصى.',
          en: 'With $R_1 = R_2 = 2.2\\,\\text{k}\\Omega$ at $12\\,\\text{V}$:\n\n- the equivalent resistance **exactly doubles**: $R_{eq} = 4.4\\,\\text{k}\\Omega$;\n- the current falls to $I = \\dfrac{12\\,\\text{V}}{4.4\\,\\text{k}\\Omega} \\approx 2.73\\,\\text{mA}$;\n- since the resistors are identical, each receives **exactly half** of the voltage ($U_1 = U_2 = 6.00\\,\\text{V}$) and half of the total heat.\n\nThis is a very common trick to stop a single resistor from overheating or exceeding its maximum voltage.',
        },
        components: ['12V', '2.2kΩ', '2.2kΩ', 'R_eq 4.4kΩ'],
      },
      {
        id: 'series-res-3chain',
        pageRef: 'Ex. 2.3',
        title: { fr: 'Chaîne de 3 résistances (ajustement précis)', ar: 'سلسلة من 3 مقاومات (توليف دقيق)', en: 'Chain of 3 Resistors (Fine Adjustment)' },
        summary: {
          fr: 'Additionnez $R_1$ ($1\\,\\text{k}\\Omega$) $+ R_2$ ($2{,}2\\,\\text{k}\\Omega$) $+ R_3$ ($1{,}5\\,\\text{k}\\Omega$) $= 4{,}7\\,\\text{k}\\Omega$ et observez comment $R_3$ ajuste finement le courant total.',
          ar: 'اجمع $R_1$ ($1\\,\\text{k}\\Omega$) $+ R_2$ ($2.2\\,\\text{k}\\Omega$) $+ R_3$ ($1.5\\,\\text{k}\\Omega$) $= 4.7\\,\\text{k}\\Omega$ ولاحظ كيف تضبط $R_3$ التيار الكلي بدقة.',
          en: 'Add $R_1$ ($1\\,\\text{k}\\Omega$) $+ R_2$ ($2.2\\,\\text{k}\\Omega$) $+ R_3$ ($1.5\\,\\text{k}\\Omega$) $= 4.7\\,\\text{k}\\Omega$ and watch how $R_3$ fine-tunes the total current.',
        },
        howItWorks: {
          fr: '1. **Une seule chaîne.** Les trois résistances forment une chaîne continue : $R_{eq} = R_1 + R_2 + R_3 = 4{,}7\\,\\text{k}\\Omega$. Sous $12\\,\\text{V}$, cela donne $I \\approx 2{,}55\\,\\text{mA}$.\n2. **Effet de $R_3$.** Faites glisser $R_3$ vers le haut : $R_{eq}$ augmente régulièrement et le courant diminue **simultanément dans toute la boucle**. C’est la preuve qu’aucune charge ne s’accumule nulle part.\n3. **Chutes de tension.** Chaque résistance crée une chute $U_k$ proportionnelle à sa valeur.',
          ar: '1. **سلسلة واحدة.** تشكّل المقاومات الثلاث سلسلة متصلة: $R_{eq} = R_1 + R_2 + R_3 = 4.7\\,\\text{k}\\Omega$. تحت $12\\,\\text{V}$ يعطي ذلك $I \\approx 2.55\\,\\text{mA}$.\n2. **تأثير $R_3$.** حرّك $R_3$ نحو الأعلى: تزداد $R_{eq}$ بانتظام وينخفض التيار **في الوقت نفسه في الحلقة كلها**. وهذا دليل على أن الشحنة لا تتراكم في أي مكان.\n3. **هبوطات الجهد.** تُنشئ كل مقاومة هبوطاً $U_k$ يتناسب مع قيمتها.',
          en: '1. **A single chain.** The three resistors form one continuous chain: $R_{eq} = R_1 + R_2 + R_3 = 4.7\\,\\text{k}\\Omega$. At $12\\,\\text{V}$, this gives $I \\approx 2.55\\,\\text{mA}$.\n2. **Effect of $R_3$.** Slide $R_3$ upward: $R_{eq}$ rises steadily and the current falls **simultaneously throughout the loop**. This proves that no charge accumulates anywhere.\n3. **Voltage drops.** Each resistor creates a drop $U_k$ proportional to its value.',
        },
        components: ['12V', '1kΩ', '2.2kΩ', '1.5kΩ'],
      },
    ],
    prediction: {
      question: {
        fr: 'Vous avez une résistance $R_1 = 1\\,\\text{k}\\Omega$ sous $10\\,\\text{V}$ ($I = 10\\,\\text{mA}$). Vous ajoutez $R_2 = 4\\,\\text{k}\\Omega$ EN SÉRIE avec $R_1$. Que deviennent la résistance équivalente $R_{eq}$ et le courant ?',
        ar: 'لديك مقاومة $R_1 = 1\\,\\text{k}\\Omega$ تحت $10\\,\\text{V}$ ($I = 10\\,\\text{mA}$). تضيف $R_2 = 4\\,\\text{k}\\Omega$ **على التوالي** مع $R_1$. ماذا يحدث للمقاومة المكافئة $R_{eq}$ وللتيار؟',
        en: 'You have a resistor $R_1 = 1\\,\\text{k}\\Omega$ at $10\\,\\text{V}$ ($I = 10\\,\\text{mA}$). You add $R_2 = 4\\,\\text{k}\\Omega$ IN SERIES with $R_1$. What happens to the equivalent resistance $R_{eq}$ and the current?',
      },
      options: [
        { fr: '$R_{eq} = 5\\,\\text{k}\\Omega$ et le courant chute à $2{,}0\\,\\text{mA}$', ar: '$R_{eq} = 5\\,\\text{k}\\Omega$ وينخفض التيار إلى $2.0\\,\\text{mA}$', en: '$R_{eq} = 5\\,\\text{k}\\Omega$ and the current drops to $2.0\\,\\text{mA}$' },
        { fr: '$R_{eq} = 800\\,\\Omega$ et le courant monte à $12{,}5\\,\\text{mA}$', ar: '$R_{eq} = 800\\,\\Omega$ ويرتفع التيار إلى $12.5\\,\\text{mA}$', en: '$R_{eq} = 800\\,\\Omega$ and the current rises to $12.5\\,\\text{mA}$' },
        { fr: '$R_{eq} = 4\\,\\text{k}\\Omega$ car seule la plus grande compte', ar: '$R_{eq} = 4\\,\\text{k}\\Omega$ لأن المقاومة الأكبر وحدها تُحسب', en: '$R_{eq} = 4\\,\\text{k}\\Omega$ because only the largest counts' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : $R_{eq} = 5\\,\\text{k}\\Omega$ et $I = 2{,}0\\,\\text{mA}$.**\n\n- En série, les résistances s’additionnent : $R_{eq} = 1\\,\\text{k}\\Omega + 4\\,\\text{k}\\Omega = 5\\,\\text{k}\\Omega$ (bien $> 4\\,\\text{k}\\Omega$).\n- Donc $I = \\dfrac{10\\,\\text{V}}{5\\,\\text{k}\\Omega} = 2{,}0\\,\\text{mA}$ : **5 fois moins** qu’avant !',
        ar: '**الجواب: $R_{eq} = 5\\,\\text{k}\\Omega$ و$I = 2.0\\,\\text{mA}$.**\n\n- على التوالي تُجمع المقاومات: $R_{eq} = 1\\,\\text{k}\\Omega + 4\\,\\text{k}\\Omega = 5\\,\\text{k}\\Omega$ (وهي فعلاً $> 4\\,\\text{k}\\Omega$).\n- إذن $I = \\dfrac{10\\,\\text{V}}{5\\,\\text{k}\\Omega} = 2.0\\,\\text{mA}$: **أقل بخمس مرات** من قبل!',
        en: '**Answer: $R_{eq} = 5\\,\\text{k}\\Omega$ and $I = 2.0\\,\\text{mA}$.**\n\n- In series, resistors add up: $R_{eq} = 1\\,\\text{k}\\Omega + 4\\,\\text{k}\\Omega = 5\\,\\text{k}\\Omega$ (indeed $> 4\\,\\text{k}\\Omega$).\n- Hence $I = \\dfrac{10\\,\\text{V}}{5\\,\\text{k}\\Omega} = 2.0\\,\\text{mA}$: **5 times less** than before!',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Avant d’introduire la loi des mailles, faites ajouter $R_2$ puis $R_3$ en série par les élèves. Ils comprendront immédiatement que « **en série = obstacle plus long = moins de courant** ».',
      ar: '**نصيحة تربوية.** قبل تقديم قانون الحلقات، اطلب من الطلاب إضافة $R_2$ ثم $R_3$ على التوالي. سيفهمون فوراً أن «**على التوالي = عائق أطول = تيار أقل**».',
      en: '**Teaching tip.** Before introducing the loop law, have students add $R_2$ then $R_3$ in series. They will immediately understand that “**in series = longer obstacle = less current**”.',
    },
  },
  // ------------------------------------------------------------------ 3
  {
    id: 3,
    slug: 'parallel-resistors',
    pageRef: 'Ch. 3 · Parallèle',
    title: {
      fr: 'Résistances en parallèle : multiplier les chemins',
      ar: 'المقاومات على التوازي: فتح مسارات إضافية',
      en: 'Resistors in Parallel: Multiplying the Paths',
    },
    subtitle: {
      fr: 'Pourquoi brancher une résistance supplémentaire sur la même tension **DIMINUE** la résistance totale ($R_{eq} < \\min R_i$) et augmente le courant total.',
      ar: 'لماذا يؤدّي وصل مقاومة إضافية على الجهد نفسه إلى **تخفيض** المقاومة الكلية ($R_{eq} < \\min R_i$) وزيادة التيار الكلي.',
      en: 'Why connecting an extra resistor across the same voltage **DECREASES** the total resistance ($R_{eq} < \\min R_i$) and increases the total current.',
    },
    analogyTitle: {
      fr: 'Ouvrir de nouvelles voies au péage d’autoroute',
      ar: 'فتح مسارات جديدة عند محطة تحصيل الطريق السريع',
      en: 'Opening New Lanes at the Motorway Toll',
    },
    analogyText: {
      fr: 'Imaginez un péage engorgé, avec une seule voie étroite $R_1$. Si l’on ouvre à côté une deuxième voie $R_2$ (même un peu étroite), les voitures disposent désormais de **deux passages simultanés** entre l’entrée ($+E$) et la sortie ($0\\,\\text{V}$).\n\nLe bouchon diminue donc toujours : $R_{eq}$ est forcément **inférieure à la voie la plus rapide** !',
      ar: 'تخيّل محطة تحصيل مزدحمة بمسار ضيّق واحد $R_1$. إذا فُتح بجانبه مسار ثانٍ $R_2$ (ولو كان ضيّقاً بعض الشيء)، أصبح للسيارات **ممرّان متزامنان** بين المدخل ($+E$) والمخرج ($0\\,\\text{V}$).\n\nلذلك يتراجع الازدحام دائماً: $R_{eq}$ هي بالضرورة **أصغر من أسرع مسار**!',
      en: 'Picture a congested toll plaza with a single narrow lane $R_1$. If a second lane $R_2$ is opened beside it (even a slightly narrow one), cars now have **two simultaneous passages** between the entrance ($+E$) and the exit ($0\\,\\text{V}$).\n\nThe jam therefore always shrinks: $R_{eq}$ is necessarily **lower than the fastest lane**!',
    },
    theory: [
      {
        fr: '### Reconnaître un montage en parallèle\nToutes les résistances ont leurs **deux extrémités reliées aux deux mêmes nœuds** (le bus $+E$ en haut, la masse $0\\,\\text{V}$ en bas). Elles sont donc soumises à la **même tension** : $U_1 = U_2 = E$.',
        ar: '### التعرّف على التركيب على التوازي\nتكون **نهايتا** كل المقاومات **موصولتين بالعقدتين نفسيهما** (ناقل $+E$ في الأعلى، والأرضي $0\\,\\text{V}$ في الأسفل). لذلك تخضع كلها **للجهد نفسه**: $U_1 = U_2 = E$.',
        en: '### Recognising a parallel circuit\nAll the resistors have their **two ends connected to the same two nodes** (the $+E$ bus at the top, the $0\\,\\text{V}$ ground at the bottom). They are therefore subjected to the **same voltage**: $U_1 = U_2 = E$.',
      },
      {
        fr: '### Pourquoi $R_{eq}$ diminue\nChaque branche ajoute une voie de passage, c’est-à-dire une **conductance** $G = 1/R$. Les conductances s’additionnent :\n$$\\dfrac{1}{R_{eq}} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2} \\ \\left(+ \\dfrac{1}{R_3}\\right)$$\n**Règle d’or** : $R_{eq}$ est toujours strictement **plus petite que la plus petite** résistance du groupe.',
        ar: '### لماذا تنخفض $R_{eq}$\nيضيف كل فرع ممرّاً، أي **ناقلية** $G = 1/R$. والناقليات تُجمع:\n$$\\dfrac{1}{R_{eq}} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2} \\ \\left(+ \\dfrac{1}{R_3}\\right)$$\n**القاعدة الذهبية**: تكون $R_{eq}$ دائماً **أصغر تماماً من أصغر** مقاومة في المجموعة.',
        en: '### Why $R_{eq}$ decreases\nEach branch adds a path, that is, a **conductance** $G = 1/R$. Conductances add up:\n$$\\dfrac{1}{R_{eq}} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2} \\ \\left(+ \\dfrac{1}{R_3}\\right)$$\n**Golden rule**: $R_{eq}$ is always strictly **smaller than the smallest** resistor in the group.',
      },
      {
        fr: '### Deux raccourcis pratiques\n- **Deux résistances** : la règle « produit sur somme »\n$$R_{eq} = \\dfrac{R_1 \\cdot R_2}{R_1 + R_2}$$\n- **$n$ résistances identiques $R$** : on divise simplement par $n$, soit $R_{eq} = R/n$ (par exemple $1\\,\\text{k}\\Omega \\parallel 1\\,\\text{k}\\Omega = 500\\,\\Omega$).',
        ar: '### اختصاران عمليان\n- **مقاومتان**: قاعدة «الضرب على الجمع»\n$$R_{eq} = \\dfrac{R_1 \\cdot R_2}{R_1 + R_2}$$\n- **$n$ مقاومات متماثلة $R$**: نقسم ببساطة على $n$، أي $R_{eq} = R/n$ (مثلاً $1\\,\\text{k}\\Omega \\parallel 1\\,\\text{k}\\Omega = 500\\,\\Omega$).',
        en: '### Two practical shortcuts\n- **Two resistors**: the “product over sum” rule\n$$R_{eq} = \\dfrac{R_1 \\cdot R_2}{R_1 + R_2}$$\n- **$n$ identical resistors $R$**: simply divide by $n$, giving $R_{eq} = R/n$ (for example $1\\,\\text{k}\\Omega \\parallel 1\\,\\text{k}\\Omega = 500\\,\\Omega$).',
      },
      {
        fr: '### La plus petite résistance prend le plus de courant\nComme $I_k = E / R_k$, la branche la plus faible laisse passer **le courant le plus fort**, et chauffe donc le plus. C’est exactement **l’inverse du montage en série** !',
        ar: '### المقاومة الأصغر تأخذ أكبر تيار\nبما أن $I_k = E / R_k$، يمرّر الفرع الأضعف **أقوى تيار**، فيسخن أكثر من غيره. وهذا **عكس التركيب على التوالي** تماماً!',
        en: '### The smallest resistor takes the most current\nSince $I_k = E / R_k$, the weakest branch passes **the strongest current**, and therefore heats up the most. This is exactly **the opposite of the series circuit**!',
      },
    ],
    formula: '$\\dfrac{1}{R_{eq}} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2} \\left(+\\dfrac{1}{R_3}\\right) \\quad \\cdot \\quad R_1 \\parallel R_2 = \\dfrac{R_1 R_2}{R_1 + R_2} \\quad \\cdot \\quad R \\parallel R = \\dfrac{R}{2}$',
    formulaVars: [
      { symbol: '$R_{eq}$', meaning: { fr: 'Résistance équivalente ($< \\min R_i$)', ar: 'المقاومة المكافئة ($< \\min R_i$)', en: 'Equivalent resistance ($< \\min R_i$)' }, unit: '$\\Omega$' },
      { symbol: '$U_{branche}$', meaning: { fr: 'Tension commune à chaque branche ($= E$)', ar: 'الجهد المشترك على كل فرع ($= E$)', en: 'Common voltage across each branch ($= E$)' }, unit: '$\\text{V}$' },
      { symbol: '$I_{tot}$', meaning: { fr: 'Courant total $E / R_{eq} = \\sum I_k$', ar: 'التيار الكلي $E / R_{eq} = \\sum I_k$', en: 'Total current $E / R_{eq} = \\sum I_k$' }, unit: '$\\text{mA}$' },
    ],
    examples: [
      {
        id: 'parallel-res-equal',
        pageRef: 'Ex. 3.1',
        title: { fr: 'Deux résistances égales (1 kΩ // 1 kΩ = 500 Ω)', ar: 'مقاومتان متساويتان على التوازي (1kΩ // 1kΩ = 500Ω)', en: 'Two Equal Resistors (1 kΩ // 1 kΩ = 500 Ω)' },
        summary: {
          fr: 'Deux chemins identiques de $1\\,\\text{k}\\Omega$ divisent la résistance par deux ($R_{eq} = 500\\,\\Omega$) et doublent le courant total, qui atteint $20\\,\\text{mA}$.',
          ar: 'يقسم مساران متماثلان قيمة كلٍّ منهما $1\\,\\text{k}\\Omega$ المقاومةَ على اثنين ($R_{eq} = 500\\,\\Omega$) ويضاعفان التيار الكلي، الذي يبلغ $20\\,\\text{mA}$.',
          en: 'Two identical $1\\,\\text{k}\\Omega$ paths halve the resistance ($R_{eq} = 500\\,\\Omega$) and double the total current, which reaches $20\\,\\text{mA}$.',
        },
        howItWorks: {
          fr: '1. **Câblage.** $R_1$ ($1\\,\\text{k}\\Omega$) et $R_2$ ($1\\,\\text{k}\\Omega$) sont toutes deux branchées directement entre $+10\\,\\text{V}$ et $0\\,\\text{V}$.\n2. **Courant par branche.** Chacune reçoit $10\\,\\text{V}$ et laisse passer $\\dfrac{10\\,\\text{V}}{1\\,\\text{k}\\Omega} = 10{,}0\\,\\text{mA}$.\n3. **Courant total.** La pile alimente les deux chemins à la fois : $20{,}0\\,\\text{mA}$ au total.\n4. **Résistance équivalente.** Pour la pile, le circuit équivaut à une seule résistance : $R_{eq} = \\dfrac{10\\,\\text{V}}{20\\,\\text{mA}} = 500\\,\\Omega = R/2$ !',
          ar: '1. **التوصيل.** توصل $R_1$ ($1\\,\\text{k}\\Omega$) و$R_2$ ($1\\,\\text{k}\\Omega$) كلتاهما مباشرةً بين $+10\\,\\text{V}$ و$0\\,\\text{V}$.\n2. **تيار كل فرع.** تتلقّى كلٌّ منهما $10\\,\\text{V}$ وتمرّر $\\dfrac{10\\,\\text{V}}{1\\,\\text{k}\\Omega} = 10.0\\,\\text{mA}$.\n3. **التيار الكلي.** تغذّي البطارية المسارين معاً: $20.0\\,\\text{mA}$ في المجموع.\n4. **المقاومة المكافئة.** بالنسبة للبطارية، تكافئ الدارةُ مقاومةً واحدة: $R_{eq} = \\dfrac{10\\,\\text{V}}{20\\,\\text{mA}} = 500\\,\\Omega = R/2$!',
          en: '1. **Wiring.** $R_1$ ($1\\,\\text{k}\\Omega$) and $R_2$ ($1\\,\\text{k}\\Omega$) are both connected directly between $+10\\,\\text{V}$ and $0\\,\\text{V}$.\n2. **Current per branch.** Each receives $10\\,\\text{V}$ and passes $\\dfrac{10\\,\\text{V}}{1\\,\\text{k}\\Omega} = 10.0\\,\\text{mA}$.\n3. **Total current.** The battery feeds both paths at once: $20.0\\,\\text{mA}$ in total.\n4. **Equivalent resistance.** For the battery, the circuit is equivalent to a single resistor: $R_{eq} = \\dfrac{10\\,\\text{V}}{20\\,\\text{mA}} = 500\\,\\Omega = R/2$!',
        },
        components: ['10V', 'R₁ 1kΩ', 'R₂ 1kΩ', 'R_eq 500Ω'],
      },
      {
        id: 'parallel-res-unequal',
        pageRef: 'Ex. 3.2',
        title: { fr: 'Produit sur somme (1 kΩ // 4 kΩ = 800 Ω)', ar: 'الضرب على الجمع (1kΩ // 4kΩ = 800Ω)', en: 'Product over Sum (1 kΩ // 4 kΩ = 800 Ω)' },
        summary: {
          fr: 'Vérifiez que $1\\,\\text{k}\\Omega \\parallel 4\\,\\text{k}\\Omega$ donne $800\\,\\Omega$ ($< 1\\,\\text{k}\\Omega$), et que le chemin le plus faible ($1\\,\\text{k}\\Omega$) absorbe 4 fois plus de courant.',
          ar: 'تحقّق من أن $1\\,\\text{k}\\Omega \\parallel 4\\,\\text{k}\\Omega$ تعطي $800\\,\\Omega$ ($< 1\\,\\text{k}\\Omega$)، وأن المسار الأضعف ($1\\,\\text{k}\\Omega$) يمتصّ تياراً أكبر بأربع مرات.',
          en: 'Check that $1\\,\\text{k}\\Omega \\parallel 4\\,\\text{k}\\Omega$ gives $800\\,\\Omega$ ($< 1\\,\\text{k}\\Omega$), and that the weakest path ($1\\,\\text{k}\\Omega$) takes 4 times more current.',
        },
        howItWorks: {
          fr: 'Avec $R_1 = 1\\,\\text{k}\\Omega$ et $R_2 = 4\\,\\text{k}\\Omega$ sous $10\\,\\text{V}$ :\n\n1. **Produit sur somme** : $R_{eq} = \\dfrac{1000 \\times 4000}{1000 + 4000} = 800\\,\\Omega$, bien plus petit que la branche la plus faible ($1\\,\\text{k}\\Omega$).\n2. **Courants** : $R_1$ laisse passer $I_1 = 10\\,\\text{mA}$, tandis que $R_2$, quatre fois plus grande, ne laisse passer que $I_2 = 2{,}5\\,\\text{mA}$.\n3. **Vérification** : $I_{tot} = 12{,}5\\,\\text{mA} = \\dfrac{10\\,\\text{V}}{800\\,\\Omega}$.',
          ar: 'مع $R_1 = 1\\,\\text{k}\\Omega$ و$R_2 = 4\\,\\text{k}\\Omega$ تحت $10\\,\\text{V}$:\n\n1. **الضرب على الجمع**: $R_{eq} = \\dfrac{1000 \\times 4000}{1000 + 4000} = 800\\,\\Omega$، وهي أصغر بكثير من الفرع الأضعف ($1\\,\\text{k}\\Omega$).\n2. **التيارات**: تمرّر $R_1$ التيار $I_1 = 10\\,\\text{mA}$، بينما لا تمرّر $R_2$، الأكبر بأربع مرات، إلا $I_2 = 2.5\\,\\text{mA}$.\n3. **التحقّق**: $I_{tot} = 12.5\\,\\text{mA} = \\dfrac{10\\,\\text{V}}{800\\,\\Omega}$.',
          en: 'With $R_1 = 1\\,\\text{k}\\Omega$ and $R_2 = 4\\,\\text{k}\\Omega$ at $10\\,\\text{V}$:\n\n1. **Product over sum**: $R_{eq} = \\dfrac{1000 \\times 4000}{1000 + 4000} = 800\\,\\Omega$, well below the weakest branch ($1\\,\\text{k}\\Omega$).\n2. **Currents**: $R_1$ passes $I_1 = 10\\,\\text{mA}$, while $R_2$, four times larger, passes only $I_2 = 2.5\\,\\text{mA}$.\n3. **Check**: $I_{tot} = 12.5\\,\\text{mA} = \\dfrac{10\\,\\text{V}}{800\\,\\Omega}$.',
        },
        components: ['10V', '1kΩ', '4kΩ', 'R_eq 800Ω'],
      },
      {
        id: 'parallel-res-3branch',
        pageRef: 'Ex. 3.3',
        title: { fr: 'Réduction à 3 branches (1 kΩ // 2 kΩ // 2 kΩ = 500 Ω)', ar: 'اختزال 3 مقاومات على التوازي (1kΩ // 2kΩ // 2kΩ = 500Ω)', en: 'Reducing 3 Branches (1 kΩ // 2 kΩ // 2 kΩ = 500 Ω)' },
        summary: {
          fr: 'Regroupez d’abord $2\\,\\text{k}\\Omega \\parallel 2\\,\\text{k}\\Omega = 1\\,\\text{k}\\Omega$, puis $1\\,\\text{k}\\Omega \\parallel 1\\,\\text{k}\\Omega = 500\\,\\Omega$ : la méthode de calcul mental des électroniciens !',
          ar: 'اجمع أولاً $2\\,\\text{k}\\Omega \\parallel 2\\,\\text{k}\\Omega = 1\\,\\text{k}\\Omega$، ثم $1\\,\\text{k}\\Omega \\parallel 1\\,\\text{k}\\Omega = 500\\,\\Omega$: إنها طريقة الحساب الذهني لدى مهندسي الإلكترونيات!',
          en: 'First group $2\\,\\text{k}\\Omega \\parallel 2\\,\\text{k}\\Omega = 1\\,\\text{k}\\Omega$, then $1\\,\\text{k}\\Omega \\parallel 1\\,\\text{k}\\Omega = 500\\,\\Omega$: the electronics engineer’s mental-arithmetic method!',
        },
        howItWorks: {
          fr: 'Pour calculer de tête trois branches en parallèle ($1\\,\\text{k}\\Omega \\parallel 2\\,\\text{k}\\Omega \\parallel 2\\,\\text{k}\\Omega$) sous $12\\,\\text{V}$, on les **regroupe par paires** :\n\n1. $R_2 \\parallel R_3 = 2\\,\\text{k}\\Omega \\parallel 2\\,\\text{k}\\Omega = 1\\,\\text{k}\\Omega$ ;\n2. il reste $R_1$ ($1\\,\\text{k}\\Omega$) en parallèle avec $1\\,\\text{k}\\Omega$, d’où $R_{eq} = 500\\,\\Omega$ ;\n3. courant total : $I_{tot} = \\dfrac{12\\,\\text{V}}{500\\,\\Omega} = 24{,}0\\,\\text{mA}$, soit $12 + 6 + 6\\,\\text{mA}$.',
          ar: 'لحساب ثلاثة فروع متوازية ذهنياً ($1\\,\\text{k}\\Omega \\parallel 2\\,\\text{k}\\Omega \\parallel 2\\,\\text{k}\\Omega$) تحت $12\\,\\text{V}$، **نجمعها أزواجاً**:\n\n1. $R_2 \\parallel R_3 = 2\\,\\text{k}\\Omega \\parallel 2\\,\\text{k}\\Omega = 1\\,\\text{k}\\Omega$؛\n2. تبقى $R_1$ ($1\\,\\text{k}\\Omega$) على التوازي مع $1\\,\\text{k}\\Omega$، ومنه $R_{eq} = 500\\,\\Omega$؛\n3. التيار الكلي: $I_{tot} = \\dfrac{12\\,\\text{V}}{500\\,\\Omega} = 24.0\\,\\text{mA}$، أي $12 + 6 + 6\\,\\text{mA}$.',
          en: 'To work out three parallel branches in your head ($1\\,\\text{k}\\Omega \\parallel 2\\,\\text{k}\\Omega \\parallel 2\\,\\text{k}\\Omega$) at $12\\,\\text{V}$, **group them in pairs**:\n\n1. $R_2 \\parallel R_3 = 2\\,\\text{k}\\Omega \\parallel 2\\,\\text{k}\\Omega = 1\\,\\text{k}\\Omega$;\n2. what remains is $R_1$ ($1\\,\\text{k}\\Omega$) in parallel with $1\\,\\text{k}\\Omega$, hence $R_{eq} = 500\\,\\Omega$;\n3. total current: $I_{tot} = \\dfrac{12\\,\\text{V}}{500\\,\\Omega} = 24.0\\,\\text{mA}$, i.e. $12 + 6 + 6\\,\\text{mA}$.',
        },
        components: ['12V', '1kΩ', '2kΩ', '2kΩ'],
      },
    ],
    prediction: {
      question: {
        fr: 'Une résistance $R_1 = 100\\,\\Omega$ est déjà branchée sur une batterie. Vous branchez $R_2 = 10\\,\\text{k}\\Omega$ (très grande !) EN PARALLÈLE avec $R_1$. Que devient $R_{eq}$ ?',
        ar: 'مقاومة $R_1 = 100\\,\\Omega$ موصولة أصلاً ببطارية. تصل $R_2 = 10\\,\\text{k}\\Omega$ (كبيرة جداً!) **على التوازي** مع $R_1$. ماذا يحدث لـ $R_{eq}$؟',
        en: 'A resistor $R_1 = 100\\,\\Omega$ is already connected to a battery. You connect $R_2 = 10\\,\\text{k}\\Omega$ (very large!) IN PARALLEL with $R_1$. What happens to $R_{eq}$?',
      },
      options: [
        { fr: 'Elle descend légèrement sous $100\\,\\Omega$ ($\\approx 99\\,\\Omega$)', ar: 'تنخفض قليلاً تحت $100\\,\\Omega$ ($\\approx 99\\,\\Omega$)', en: 'It falls slightly below $100\\,\\Omega$ ($\\approx 99\\,\\Omega$)' },
        { fr: 'Elle monte à $10\\,100\\,\\Omega$', ar: 'ترتفع إلى $10\\,100\\,\\Omega$', en: 'It rises to $10\\,100\\,\\Omega$' },
        { fr: 'Elle vaut la moyenne ($\\approx 5\\,050\\,\\Omega$)', ar: 'تساوي المتوسط ($\\approx 5\\,050\\,\\Omega$)', en: 'It equals the average ($\\approx 5\\,050\\,\\Omega$)' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : elle descend légèrement sous $100\\,\\Omega$.** En parallèle, ajouter un chemin (même étroit, comme $10\\,\\text{k}\\Omega$) ne peut **que diminuer** la résistance totale :\n$$R_{eq} = \\dfrac{100 \\times 10\\,000}{10\\,100} \\approx 99{,}0\\,\\Omega < 100\\,\\Omega$$',
        ar: '**الجواب: تنخفض قليلاً تحت $100\\,\\Omega$.** على التوازي، لا يمكن لإضافة مسار (ولو كان ضيّقاً مثل $10\\,\\text{k}\\Omega$) إلا أن **تخفّض** المقاومة الكلية:\n$$R_{eq} = \\dfrac{100 \\times 10\\,000}{10\\,100} \\approx 99.0\\,\\Omega < 100\\,\\Omega$$',
        en: '**Answer: it falls slightly below $100\\,\\Omega$.** In parallel, adding a path (even a narrow one, like $10\\,\\text{k}\\Omega$) can **only decrease** the total resistance:\n$$R_{eq} = \\dfrac{100 \\times 10\\,000}{10\\,100} \\approx 99.0\\,\\Omega < 100\\,\\Omega$$',
      },
    },
    teacherNote: {
      fr: '**Réflexe de contrôle à installer : « $R_{eq} < \\min(R_i)$ ».** Neuf erreurs de calcul sur dix disparaissent dès que l’on vérifie que le résultat est plus petit que la plus petite résistance.',
      ar: '**عادة تحقّق يجب ترسيخها: «$R_{eq} < \\min(R_i)$».** تختفي تسعة أخطاء حسابية من كل عشرة بمجرد التحقّق من أن النتيجة أصغر من أصغر مقاومة.',
      en: '**A checking reflex to instil: “$R_{eq} < \\min(R_i)$”.** Nine calculation errors out of ten disappear as soon as you check that the result is smaller than the smallest resistor.',
    },
  },
  // ------------------------------------------------------------------ 4
  {
    id: 4,
    slug: 'power-rating',
    pageRef: 'Ch. 4 · Puissance',
    title: {
      fr: 'Puissance et échauffement : choisir le bon wattage',
      ar: 'القدرة والتسخين: اختيار القدرة المناسبة',
      en: 'Power and Heating: Choosing the Right Wattage',
    },
    subtitle: {
      fr: 'Une résistance ne se choisit pas seulement par sa valeur : il faut qu’elle **évacue** la puissance $P = U^2/R$ sans dépasser sa température maximale, en tenant compte de l’ambiante.',
      ar: 'لا تُختار المقاومة بقيمتها فقط: يجب أن **تصرّف** القدرة $P = U^2/R$ دون تجاوز حرارتها القصوى، مع مراعاة حرارة المحيط.',
      en: 'A resistor is not chosen by value alone: it must **shed** the power $P = U^2/R$ without exceeding its maximum temperature, taking the ambient into account.',
    },
    analogyTitle: { fr: 'Le frein de vélo en descente', ar: 'مكبح الدراجة في المنحدر', en: 'The Bike Brake on a Downhill' },
    analogyText: {
      fr: 'Un frein transforme le mouvement en chaleur.\n\n- Freiner doucement sur une courte pente : le patin tiédit.\n- Freiner fort sur une longue descente : le patin chauffe jusqu’à brûler.\n- Un **gros disque** (grande surface) évacue mieux la chaleur : c’est une résistance de plus fort wattage.\n\nPar un jour de canicule, le même frein chauffe plus vite : c’est le **déclassement** avec l’ambiante.',
      ar: 'يحوّل المكبح الحركة إلى حرارة.\n\n- كبح خفيف على منحدر قصير: تدفأ الوسادة.\n- كبح قويّ على منحدر طويل: تسخن الوسادة حتى تحترق.\n- **قرص كبير** (مساحة أكبر) يصرّف الحرارة أفضل: إنه مقاومة بقدرة أعلى.\n\nوفي يوم شديد الحرّ يسخن المكبح نفسه أسرع: إنه **التخفيض** بحسب حرارة المحيط.',
      en: 'A brake turns motion into heat.\n\n- Braking gently on a short slope: the pad gets warm.\n- Braking hard on a long descent: the pad heats until it burns.\n- A **big disc** (larger area) sheds heat better: that is a higher-wattage resistor.\n\nOn a scorching day the same brake heats faster: that is **derating** with ambient temperature.',
    },
    theory: [
      {
        fr: '### Puissance nominale\nChaque boîtier a une puissance nominale $P_n$ : $0{,}125$, $0{,}25$, $0{,}5$, $1$, $2$, $3\\,\\text{W}$… Elle est garantie jusqu’à une **ambiante de 70 °C** pour les résistances à couche courantes.',
        ar: '### القدرة الاسمية\nلكل غلاف قدرة اسمية $P_n$: $0.125$ و$0.25$ و$0.5$ و$1$ و$2$ و$3\\,\\text{W}$… وهي مضمونة حتى **حرارة محيط 70 °C** في مقاومات الطبقة الشائعة.',
        en: '### Rated power\nEach package has a rated power $P_n$: $0.125$, $0.25$, $0.5$, $1$, $2$, $3\\,\\text{W}$… It is guaranteed up to a **70 °C ambient** for common film resistors.',
      },
      {
        fr: '### Courbe de déclassement\nAu-delà de $70\\,°\\text{C}$, la puissance admissible décroît linéairement jusqu’à zéro à $155\\,°\\text{C}$ :\n$$P_{adm} = P_n \\cdot \\dfrac{155 - T_a}{85}$$\nOn en déduit une résistance thermique $R_{th} = 85 / P_n$ (340 K/W pour une ¼ W) et la température du point chaud $T = T_a + P \\cdot R_{th}$.',
        ar: '### منحنى التخفيض\nبعد $70\\,°\\text{C}$ تتناقص القدرة المسموحة خطّياً حتى الصفر عند $155\\,°\\text{C}$:\n$$P_{adm} = P_n \\cdot \\dfrac{155 - T_a}{85}$$\nونستنتج منه مقاومة حرارية $R_{th} = 85 / P_n$ (340 K/W لمقاومة ¼ W) وحرارة النقطة الساخنة $T = T_a + P \\cdot R_{th}$.',
        en: '### Derating curve\nAbove $70\\,°\\text{C}$, the allowed power falls linearly to zero at $155\\,°\\text{C}$:\n$$P_{adm} = P_n \\cdot \\dfrac{155 - T_a}{85}$$\nFrom it we get a thermal resistance $R_{th} = 85 / P_n$ (340 K/W for a ¼ W part) and the hot-spot temperature $T = T_a + P \\cdot R_{th}$.',
      },
      {
        fr: '### Règle de conception : marge ×2\nOn choisit $P_n \\geq 2 \\cdot P$. La résistance reste tiède, sa valeur dérive moins et elle vit plus longtemps.\n\n[Ce modèle simple suppose une résistance à couche dans l’air calme ; les boîtiers bobinés ou céramique ont leur propre courbe.]',
        ar: '### قاعدة التصميم: هامش ×2\nنختار $P_n \\geq 2 \\cdot P$. فتبقى المقاومة دافئة وتنحرف قيمتها أقل وتعيش أطول.\n\n[يفترض هذا النموذج البسيط مقاومة طبقة في هواء ساكن؛ وللأغلفة الملفوفة أو الخزفية منحنياتها الخاصة.]',
        en: '### Design rule: ×2 margin\nChoose $P_n \\geq 2 \\cdot P$. The resistor stays warm rather than hot, drifts less and lasts longer.\n\n[This simple model assumes a film resistor in still air; wirewound or ceramic packages have their own curves.]',
      },
    ],
    formula: '$P = \\dfrac{U^2}{R} \\quad \\cdot \\quad P_{adm} = P_n \\cdot \\dfrac{155 - T_a}{85} \\quad \\cdot \\quad T = T_a + P \\cdot R_{th}$',
    formulaVars: [
      { symbol: '$P_n$', meaning: { fr: 'Puissance nominale (à 70 °C)', ar: 'القدرة الاسمية (عند 70 °C)', en: 'Rated power (at 70 °C)' }, unit: '$\\text{W}$' },
      { symbol: '$T_a$', meaning: { fr: 'Température ambiante', ar: 'حرارة المحيط', en: 'Ambient temperature' }, unit: '$°\\text{C}$' },
      { symbol: '$R_{th}$', meaning: { fr: 'Résistance thermique', ar: 'المقاومة الحرارية', en: 'Thermal resistance' }, unit: '$\\text{K/W}$' },
    ],
    examples: [
      {
        id: 'power-ok',
        pageRef: 'Ex. 4.1',
        title: { fr: '220 Ω ¼ W sur 5 V : tiède', ar: '220 Ω ¼ W على 5 V: دافئة', en: '220 Ω ¼ W on 5 V: Warm' },
        summary: {
          fr: '$P = 25/220 \\approx 114\\,\\text{mW}$, soit $45\\,\\%$ de la capacité d’une ¼ W ; point chaud $\\approx 64\\,°\\text{C}$.',
          ar: '$P = 25/220 \\approx 114\\,\\text{mW}$، أي $45\\,\\%$ من قدرة مقاومة ¼ W؛ والنقطة الساخنة $\\approx 64\\,°\\text{C}$.',
          en: '$P = 25/220 \\approx 114\\,\\text{mW}$, i.e. $45\\,\\%$ of a ¼ W rating; hot spot $\\approx 64\\,°\\text{C}$.',
        },
        howItWorks: {
          fr: '1. $P = U^2/R = 25 / 220 = 0{,}114\\,\\text{W}$.\n2. À $25\\,°\\text{C}$, une ¼ W admet $0{,}25\\,\\text{W}$ : taux de charge $45\\,\\%$, la règle ×2 est respectée.\n3. $T = 25 + 0{,}114 \\times 340 \\approx 64\\,°\\text{C}$ : chaude au doigt, mais sans danger.\n\nMontez l’ambiante à $100\\,°\\text{C}$ (boîtier fermé près d’un moteur) : $P_{adm}$ tombe à $0{,}16\\,\\text{W}$.',
          ar: '1. $P = U^2/R = 25 / 220 = 0.114\\,\\text{W}$.\n2. عند $25\\,°\\text{C}$ تسمح مقاومة ¼ W بـ $0.25\\,\\text{W}$: نسبة التحميل $45\\,\\%$، وقاعدة ×2 محترمة.\n3. $T = 25 + 0.114 \\times 340 \\approx 64\\,°\\text{C}$: ساخنة عند اللمس لكن دون خطر.\n\nارفع حرارة المحيط إلى $100\\,°\\text{C}$ (علبة مغلقة قرب محرّك): تنخفض $P_{adm}$ إلى $0.16\\,\\text{W}$.',
          en: '1. $P = U^2/R = 25 / 220 = 0.114\\,\\text{W}$.\n2. At $25\\,°\\text{C}$, a ¼ W part allows $0.25\\,\\text{W}$: $45\\,\\%$ load, the ×2 rule holds.\n3. $T = 25 + 0.114 \\times 340 \\approx 64\\,°\\text{C}$: hot to the touch, but safe.\n\nRaise the ambient to $100\\,°\\text{C}$ (closed box near a motor): $P_{adm}$ drops to $0.16\\,\\text{W}$.',
        },
        components: ['E = 5 V', 'R = 220 Ω', '¼ W'],
      },
      {
        id: 'power-overload',
        pageRef: 'Ex. 4.2',
        title: { fr: '100 Ω sur 12 V : la ¼ W grille', ar: '100 Ω على 12 V: تحترق مقاومة ¼ W', en: '100 Ω on 12 V: the ¼ W Burns' },
        summary: {
          fr: '$P = 144/100 = 1{,}44\\,\\text{W}$, près de 6 fois la capacité d’une ¼ W. Il faut au moins une $3\\,\\text{W}$.',
          ar: '$P = 144/100 = 1.44\\,\\text{W}$، أي نحو 6 أضعاف قدرة مقاومة ¼ W. يلزم على الأقل $3\\,\\text{W}$.',
          en: '$P = 144/100 = 1.44\\,\\text{W}$, almost 6 times a ¼ W rating. At least a $3\\,\\text{W}$ part is needed.',
        },
        howItWorks: {
          fr: '- Avec une ¼ W, le modèle donne un point chaud de plus de $500\\,°\\text{C}$ : en pratique la couche noircit, la valeur dérive puis la résistance s’ouvre.\n- Avec une $2\\,\\text{W}$ : $72\\,\\%$ de charge et $T \\approx 86\\,°\\text{C}$, acceptable mais sans marge.\n- La règle ×2 ($P_n \\geq 2{,}9\\,\\text{W}$) conduit à une $3\\,\\text{W}$.\n\nEssayez les boutons de puissance nominale et regardez la carte rougir.',
          ar: '- مع مقاومة ¼ W يعطي النموذج نقطة ساخنة تتجاوز $500\\,°\\text{C}$: عملياً تسودّ الطبقة وتنحرف القيمة ثم تنقطع المقاومة.\n- مع $2\\,\\text{W}$: تحميل $72\\,\\%$ و$T \\approx 86\\,°\\text{C}$، مقبول لكن بلا هامش.\n- تقود قاعدة ×2 ($P_n \\geq 2.9\\,\\text{W}$) إلى مقاومة $3\\,\\text{W}$.\n\nجرّب أزرار القدرة الاسمية وانظر إلى البطاقة وهي تحمرّ.',
          en: '- With a ¼ W part, the model gives a hot spot above $500\\,°\\text{C}$: in practice the film blackens, the value drifts, then the resistor opens.\n- With a $2\\,\\text{W}$ part: $72\\,\\%$ load and $T \\approx 86\\,°\\text{C}$, acceptable but with no margin.\n- The ×2 rule ($P_n \\geq 2.9\\,\\text{W}$) leads to a $3\\,\\text{W}$ part.\n\nTry the rating buttons and watch the board glow.',
        },
        components: ['E = 12 V', 'R = 100 Ω', '¼ W → 3 W'],
      },
    ],
    prediction: {
      question: {
        fr: 'Une résistance $0{,}5\\,\\text{W}$ fonctionne dans une ambiante de $100\\,°\\text{C}$. Quelle puissance peut-elle encore dissiper ?',
        ar: 'مقاومة $0.5\\,\\text{W}$ تعمل في محيط حرارته $100\\,°\\text{C}$. ما القدرة التي لا تزال تستطيع تبديدها؟',
        en: 'A $0.5\\,\\text{W}$ resistor operates in a $100\\,°\\text{C}$ ambient. How much power can it still dissipate?',
      },
      options: [
        { fr: '$0{,}5\\,\\text{W}$, la valeur nominale', ar: '$0.5\\,\\text{W}$، القيمة الاسمية', en: '$0.5\\,\\text{W}$, the rated value' },
        { fr: 'Environ $0{,}32\\,\\text{W}$', ar: 'نحو $0.32\\,\\text{W}$', en: 'About $0.32\\,\\text{W}$' },
        { fr: 'Rien : au-delà de 70 °C elle est interdite', ar: 'لا شيء: يُمنع استعمالها بعد 70 °C', en: 'Nothing: it is forbidden above 70 °C' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**$P_{adm} = 0{,}5 \\times (155 - 100)/85 \\approx 0{,}32\\,\\text{W}$.** La puissance n’est pas interdite au-delà de $70\\,°\\text{C}$ : elle diminue linéairement jusqu’à zéro à $155\\,°\\text{C}$.',
        ar: '**$P_{adm} = 0.5 \\times (155 - 100)/85 \\approx 0.32\\,\\text{W}$.** القدرة ليست ممنوعة بعد $70\\,°\\text{C}$: بل تتناقص خطّياً حتى الصفر عند $155\\,°\\text{C}$.',
        en: '**$P_{adm} = 0.5 \\times (155 - 100)/85 \\approx 0.32\\,\\text{W}$.** Power is not forbidden above $70\\,°\\text{C}$: it decreases linearly to zero at $155\\,°\\text{C}$.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Faites comparer « ¼ W, 64 °C » et « 2 W, 86 °C » : une résistance plus grosse ne dissipe pas moins de puissance, elle l’évacue mieux. La puissance dépend du circuit ; le wattage dépend du boîtier.',
      ar: '**نصيحة تربوية.** قارن « ¼ W، 64 °C » و« 2 W، 86 °C »: المقاومة الأكبر لا تبدّد قدرة أقل، بل تصرّفها أفضل. القدرة يحدّدها الدارة؛ والقدرة الاسمية يحدّدها الغلاف.',
      en: '**Teaching tip.** Compare “¼ W, 64 °C” with “2 W, 86 °C”: a bigger resistor does not dissipate less power, it sheds it better. The power is set by the circuit; the wattage by the package.',
    },
  },
  // ------------------------------------------------------------------ 5
  {
    id: 5,
    slug: 'colour-code-tolerance',
    pageRef: 'Ch. 5 · Code & tolérance',
    title: {
      fr: 'Code couleur, séries E et tolérance',
      ar: 'رمز الألوان وسلاسل E والتفاوت',
      en: 'Colour Code, E-Series and Tolerance',
    },
    subtitle: {
      fr: 'La valeur d’une résistance est peinte en anneaux de couleur et n’est garantie qu’à $\\pm t\\,\\%$ près. Les valeurs disponibles suivent des séries géométriques normalisées (E12, E24, E96).',
      ar: 'تُطلى قيمة المقاومة على شكل حلقات ملوّنة ولا تُضمن إلا بتفاوت $\\pm t\\,\\%$. وتتبع القيم المتوفّرة سلاسل هندسية موحّدة (E12 وE24 وE96).',
      en: 'A resistor’s value is painted as colour bands and is only guaranteed within $\\pm t\\,\\%$. Available values follow standard geometric series (E12, E24, E96).',
    },
    analogyTitle: { fr: 'Les tailles de vêtements', ar: 'مقاسات الملابس', en: 'Clothing Sizes' },
    analogyText: {
      fr: 'On n’achète pas un pantalon au millimètre : on choisit une **taille** (S, M, L…).\n\n- Les tailles sont espacées pour couvrir tout le monde : ce sont les **séries E**.\n- Deux pantalons « M » ne sont jamais identiques : c’est la **tolérance**.\n- Plus la gamme est fine (E96), plus les tailles sont serrées et précises.',
      ar: 'لا نشتري سروالاً بالمليمتر: نختار **مقاساً** (S وM وL…).\n\n- المقاسات متباعدة لتغطّي الجميع: إنها **سلاسل E**.\n- لا يتطابق سروالان من مقاس « M » أبداً: إنه **التفاوت**.\n- وكلما كانت السلسلة أدقّ (E96) تقاربت المقاسات وزادت الدقة.',
      en: 'You don’t buy trousers to the millimetre: you choose a **size** (S, M, L…).\n\n- Sizes are spaced to fit everyone: these are the **E-series**.\n- Two “M” trousers are never identical: that is the **tolerance**.\n- The finer the range (E96), the closer and more precise the sizes.',
    },
    theory: [
      {
        fr: '### Lire les anneaux\n- **4 anneaux** (tolérance $\\geq 2\\,\\%$) : 2 chiffres, un multiplicateur, la tolérance.\n- **5 anneaux** (précision $\\leq 1\\,\\%$) : 3 chiffres, un multiplicateur, la tolérance.\n\nNoir 0, marron 1, rouge 2, orange 3, jaune 4, vert 5, bleu 6, violet 7, gris 8, blanc 9. Or : $\\times 0{,}1$ ou $\\pm 5\\,\\%$ ; argent : $\\times 0{,}01$ ou $\\pm 10\\,\\%$. L’anneau de tolérance est le plus écarté des autres.',
        ar: '### قراءة الحلقات\n- **4 حلقات** (تفاوت $\\geq 2\\,\\%$): رقمان ومضاعِف والتفاوت.\n- **5 حلقات** (دقة $\\leq 1\\,\\%$): 3 أرقام ومضاعِف والتفاوت.\n\nأسود 0، بنّي 1، أحمر 2، برتقالي 3، أصفر 4، أخضر 5، أزرق 6، بنفسجي 7، رمادي 8، أبيض 9. الذهبي: $\\times 0.1$ أو $\\pm 5\\,\\%$؛ الفضّي: $\\times 0.01$ أو $\\pm 10\\,\\%$. وحلقة التفاوت هي الأبعد عن الباقي.',
        en: '### Reading the bands\n- **4 bands** (tolerance $\\geq 2\\,\\%$): 2 digits, a multiplier, the tolerance.\n- **5 bands** (precision $\\leq 1\\,\\%$): 3 digits, a multiplier, the tolerance.\n\nBlack 0, brown 1, red 2, orange 3, yellow 4, green 5, blue 6, violet 7, grey 8, white 9. Gold: $\\times 0.1$ or $\\pm 5\\,\\%$; silver: $\\times 0.01$ or $\\pm 10\\,\\%$. The tolerance band is set apart from the others.',
      },
      {
        fr: '### Les séries E\nDans une décade, la série E$n$ compte $n$ valeurs en progression géométrique de raison $\\sqrt[n]{10}$ : E12 ($\\times 1{,}21$, pour $\\pm 10\\,\\%$), E24 ($\\times 1{,}10$, pour $\\pm 5\\,\\%$), E96 ($\\times 1{,}024$, pour $\\pm 1\\,\\%$). Ainsi $4{,}7\\,\\text{k}\\Omega$ existe, mais pas $5\\,\\text{k}\\Omega$ en E12.',
        ar: '### سلاسل E\nفي كل عقد تضمّ السلسلة E$n$ عدد $n$ من القيم في متتالية هندسية أساسها $\\sqrt[n]{10}$: E12 ($\\times 1.21$، لتفاوت $\\pm 10\\,\\%$) وE24 ($\\times 1.10$، لـ $\\pm 5\\,\\%$) وE96 ($\\times 1.024$، لـ $\\pm 1\\,\\%$). لذلك توجد $4.7\\,\\text{k}\\Omega$ ولا توجد $5\\,\\text{k}\\Omega$ في E12.',
        en: '### The E-series\nWithin a decade, the E$n$ series has $n$ values in a geometric progression of ratio $\\sqrt[n]{10}$: E12 ($\\times 1.21$, for $\\pm 10\\,\\%$), E24 ($\\times 1.10$, for $\\pm 5\\,\\%$), E96 ($\\times 1.024$, for $\\pm 1\\,\\%$). So $4.7\\,\\text{k}\\Omega$ exists, but not $5\\,\\text{k}\\Omega$ in E12.',
      },
      {
        fr: '### Le pire cas\nDans un pont diviseur, l’erreur la plus grande survient quand une résistance est au maximum et l’autre au minimum :\n$$V_{out,min} = E \\cdot \\dfrac{R_2(1-t)}{R_1(1+t) + R_2(1-t)}$$\nAvec deux résistances égales à $\\pm 5\\,\\%$, la sortie peut s’écarter de $\\pm 5\\,\\%$ ; à $\\pm 1\\,\\%$, de $\\pm 1\\,\\%$.',
        ar: '### أسوأ حالة\nفي مقسّم الجهد يقع أكبر خطأ حين تكون إحدى المقاومتين في حدّها الأقصى والأخرى في حدّها الأدنى:\n$$V_{out,min} = E \\cdot \\dfrac{R_2(1-t)}{R_1(1+t) + R_2(1-t)}$$\nمع مقاومتين متساويتين بتفاوت $\\pm 5\\,\\%$ قد ينحرف الخرج بـ $\\pm 5\\,\\%$؛ ومع $\\pm 1\\,\\%$ بـ $\\pm 1\\,\\%$.',
        en: '### The worst case\nIn a voltage divider, the largest error occurs when one resistor is at its maximum and the other at its minimum:\n$$V_{out,min} = E \\cdot \\dfrac{R_2(1-t)}{R_1(1+t) + R_2(1-t)}$$\nWith two equal $\\pm 5\\,\\%$ resistors, the output can deviate by $\\pm 5\\,\\%$; with $\\pm 1\\,\\%$, by $\\pm 1\\,\\%$.',
      },
    ],
    formula: '$R = (\\overline{ab}) \\times 10^m \\quad \\cdot \\quad R \\in [R_n(1-t);\\ R_n(1+t)] \\quad \\cdot \\quad \\text{E}n : \\times\\sqrt[n]{10}$',
    formulaVars: [
      { symbol: '$t$', meaning: { fr: 'Tolérance', ar: 'التفاوت', en: 'Tolerance' }, unit: '$\\%$' },
      { symbol: '$m$', meaning: { fr: 'Exposant donné par l’anneau multiplicateur', ar: 'الأُس الذي تعطيه حلقة المضاعِف', en: 'Exponent given by the multiplier band' }, unit: '' },
      { symbol: '$\\text{E}n$', meaning: { fr: 'Série normalisée à $n$ valeurs par décade', ar: 'سلسلة موحّدة بـ $n$ قيمة في العقد', en: 'Standard series with $n$ values per decade' }, unit: '' },
    ],
    examples: [
      {
        id: 'code-4band',
        pageRef: 'Ex. 5.1',
        title: { fr: 'Jaune-violet-rouge-or : 4,7 kΩ ±5 %', ar: 'أصفر-بنفسجي-أحمر-ذهبي: 4.7 kΩ ±5 %', en: 'Yellow-Violet-Red-Gold: 4.7 kΩ ±5 %' },
        summary: {
          fr: 'Deux $4{,}7\\,\\text{k}\\Omega$ $\\pm 5\\,\\%$ en diviseur sous $10\\,\\text{V}$ : la sortie nominale de $5\\,\\text{V}$ peut valoir entre $4{,}75$ et $5{,}25\\,\\text{V}$.',
          ar: 'مقاومتان $4.7\\,\\text{k}\\Omega$ $\\pm 5\\,\\%$ في مقسّم تحت $10\\,\\text{V}$: الخرج الاسمي $5\\,\\text{V}$ قد يكون بين $4.75$ و$5.25\\,\\text{V}$.',
          en: 'Two $4.7\\,\\text{k}\\Omega$ $\\pm 5\\,\\%$ resistors as a divider on $10\\,\\text{V}$: the nominal $5\\,\\text{V}$ output can be anywhere from $4.75$ to $5.25\\,\\text{V}$.',
        },
        howItWorks: {
          fr: '1. **Lecture** : jaune (4), violet (7), rouge ($\\times 100$), or ($\\pm 5\\,\\%$) : $47 \\times 100 = 4\\,700\\,\\Omega$.\n2. **Plage** : $4\\,465$ à $4\\,935\\,\\Omega$.\n3. **Pire cas bas** : $R_1 = 4\\,935$, $R_2 = 4\\,465$ : $V_{out} = 10 \\times 0{,}95 / 2 = 4{,}75\\,\\text{V}$.\n4. **Pire cas haut** : $5{,}25\\,\\text{V}$.',
          ar: '1. **القراءة**: أصفر (4)، بنفسجي (7)، أحمر ($\\times 100$)، ذهبي ($\\pm 5\\,\\%$): $47 \\times 100 = 4\\,700\\,\\Omega$.\n2. **المجال**: من $4\\,465$ إلى $4\\,935\\,\\Omega$.\n3. **أسوأ حالة دنيا**: $R_1 = 4\\,935$ و$R_2 = 4\\,465$: $V_{out} = 10 \\times 0.95 / 2 = 4.75\\,\\text{V}$.\n4. **أسوأ حالة عليا**: $5.25\\,\\text{V}$.',
          en: '1. **Reading**: yellow (4), violet (7), red ($\\times 100$), gold ($\\pm 5\\,\\%$): $47 \\times 100 = 4\\,700\\,\\Omega$.\n2. **Range**: $4\\,465$ to $4\\,935\\,\\Omega$.\n3. **Low worst case**: $R_1 = 4\\,935$, $R_2 = 4\\,465$: $V_{out} = 10 \\times 0.95 / 2 = 4.75\\,\\text{V}$.\n4. **High worst case**: $5.25\\,\\text{V}$.',
        },
        components: ['E = 10 V', '2 × 4.7 kΩ ±5 %'],
      },
      {
        id: 'code-5band',
        pageRef: 'Ex. 5.2',
        title: { fr: 'Marron-noir-noir-rouge-marron : 10 kΩ ±1 %', ar: 'بنّي-أسود-أسود-أحمر-بنّي: 10 kΩ ±1 %', en: 'Brown-Black-Black-Red-Brown: 10 kΩ ±1 %' },
        summary: {
          fr: 'Le même diviseur en $10\\,\\text{k}\\Omega$ $\\pm 1\\,\\%$ : la sortie reste entre $4{,}95$ et $5{,}05\\,\\text{V}$, cinq fois plus serrée.',
          ar: 'المقسّم نفسه بمقاومتين $10\\,\\text{k}\\Omega$ $\\pm 1\\,\\%$: يبقى الخرج بين $4.95$ و$5.05\\,\\text{V}$، أي أضيق بخمس مرات.',
          en: 'The same divider with $10\\,\\text{k}\\Omega$ $\\pm 1\\,\\%$ parts: the output stays between $4.95$ and $5.05\\,\\text{V}$, five times tighter.',
        },
        howItWorks: {
          fr: '- **Lecture à 5 anneaux** : marron (1), noir (0), noir (0), rouge ($\\times 100$), marron ($\\pm 1\\,\\%$) : $100 \\times 100 = 10\\,\\text{k}\\Omega$.\n- Le corps est souvent **bleu** (couche métallique) au lieu de beige (carbone).\n- $V_{out} \\in [4{,}95 ;\\ 5{,}05]\\,\\text{V}$.\n\nPour une référence de mesure, la précision des résistances compte autant que celle de la source.',
          ar: '- **قراءة 5 حلقات**: بنّي (1)، أسود (0)، أسود (0)، أحمر ($\\times 100$)، بنّي ($\\pm 1\\,\\%$): $100 \\times 100 = 10\\,\\text{k}\\Omega$.\n- يكون الجسم غالباً **أزرق** (طبقة معدنية) بدل البيج (كربون).\n- $V_{out} \\in [4.95 ;\\ 5.05]\\,\\text{V}$.\n\nفي مرجع قياس تهمّ دقة المقاومات بقدر دقة المصدر.',
          en: '- **5-band reading**: brown (1), black (0), black (0), red ($\\times 100$), brown ($\\pm 1\\,\\%$): $100 \\times 100 = 10\\,\\text{k}\\Omega$.\n- The body is often **blue** (metal film) instead of beige (carbon).\n- $V_{out} \\in [4.95 ;\\ 5.05]\\,\\text{V}$.\n\nFor a measurement reference, resistor precision matters as much as the source’s.',
        },
        components: ['E = 10 V', '2 × 10 kΩ ±1 %'],
      },
    ],
    prediction: {
      question: {
        fr: 'Une résistance porte les anneaux rouge, rouge, orange, or. Quelle est sa valeur ?',
        ar: 'تحمل مقاومة الحلقات: أحمر، أحمر، برتقالي، ذهبي. ما قيمتها؟',
        en: 'A resistor has the bands red, red, orange, gold. What is its value?',
      },
      options: [
        { fr: '$223\\,\\Omega$ $\\pm 5\\,\\%$', ar: '$223\\,\\Omega$ $\\pm 5\\,\\%$', en: '$223\\,\\Omega$ $\\pm 5\\,\\%$' },
        { fr: '$22\\,\\text{k}\\Omega$ $\\pm 5\\,\\%$', ar: '$22\\,\\text{k}\\Omega$ $\\pm 5\\,\\%$', en: '$22\\,\\text{k}\\Omega$ $\\pm 5\\,\\%$' },
        { fr: '$2{,}2\\,\\text{k}\\Omega$ $\\pm 10\\,\\%$', ar: '$2.2\\,\\text{k}\\Omega$ $\\pm 10\\,\\%$', en: '$2.2\\,\\text{k}\\Omega$ $\\pm 10\\,\\%$' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**$22 \\times 10^3 = 22\\,\\text{k}\\Omega$, $\\pm 5\\,\\%$.** Le troisième anneau d’une résistance à 4 anneaux est un **multiplicateur** (orange = $10^3$), pas un chiffre.',
        ar: '**$22 \\times 10^3 = 22\\,\\text{k}\\Omega$، $\\pm 5\\,\\%$.** الحلقة الثالثة في مقاومة ذات 4 حلقات **مضاعِف** (البرتقالي = $10^3$)، وليست رقماً.',
        en: '**$22 \\times 10^3 = 22\\,\\text{k}\\Omega$, $\\pm 5\\,\\%$.** The third band of a 4-band resistor is a **multiplier** (orange = $10^3$), not a digit.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Distribuez un sachet de résistances E12 et faites mesurer au multimètre : les élèves constatent que les valeurs réelles tombent dans la tolérance, mais rarement pile sur la valeur nominale.',
      ar: '**نصيحة تربوية.** وزّع كيساً من مقاومات E12 واطلب قياسها بالمتعدّد: يلاحظ الطلاب أن القيم الحقيقية تقع ضمن التفاوت، لكنها نادراً ما تساوي القيمة الاسمية تماماً.',
      en: '**Teaching tip.** Hand out a bag of E12 resistors and have students measure them: they find the real values fall within tolerance, but rarely exactly on the nominal value.',
    },
  },
  // ------------------------------------------------------------------ 6
  {
    id: 6,
    slug: 'technology-tempco',
    pageRef: 'Ch. 6 · Technologies',
    title: {
      fr: 'Technologies et coefficient de température',
      ar: 'التقنيات ومعامل الحرارة',
      en: 'Technologies and Temperature Coefficient',
    },
    subtitle: {
      fr: 'Carbone, couche métallique, couche épaisse CMS, shunt, fil de cuivre : chaque matériau fait varier sa résistance avec la température selon un coefficient $\\alpha$ exprimé en ppm/K.',
      ar: 'الكربون والطبقة المعدنية والطبقة السميكة SMD والشنت والسلك النحاسي: كل مادة تغيّر مقاومتها مع الحرارة بمعامل $\\alpha$ يُعبَّر عنه بـ ppm/K.',
      en: 'Carbon, metal film, thick-film SMD, shunt, copper wire: each material changes its resistance with temperature according to a coefficient $\\alpha$ in ppm/K.',
    },
    analogyTitle: { fr: 'La foule dans un couloir', ar: 'الحشد في الممرّ', en: 'The Crowd in a Corridor' },
    analogyText: {
      fr: 'Dans un métal, les électrons traversent un réseau d’atomes qui vibrent.\n\n- Plus il fait chaud, plus les atomes s’agitent et **gênent** le passage : la résistance du cuivre monte vite.\n- Dans les alliages de précision, le désordre est déjà maximal : la chaleur n’ajoute presque rien.\n- Dans le carbone, la chaleur libère au contraire des porteurs : la résistance **baisse** légèrement.',
      ar: 'في المعدن تعبر الإلكترونات شبكة من الذرّات المهتزّة.\n\n- كلما ارتفعت الحرارة ازداد اهتزاز الذرّات **فعرقلت** المرور: ترتفع مقاومة النحاس بسرعة.\n- في سبائك الدقة يكون الاضطراب أقصى أصلاً: فلا تضيف الحرارة شيئاً يُذكر.\n- أما في الكربون فتحرّر الحرارة حاملات إضافية: فتنخفض المقاومة **قليلاً**.',
      en: 'In a metal, electrons travel through a lattice of vibrating atoms.\n\n- The hotter it gets, the more the atoms shake and **obstruct** the flow: copper’s resistance rises fast.\n- In precision alloys the disorder is already maximal: heat adds almost nothing.\n- In carbon, heat instead frees extra carriers: the resistance **drops** slightly.',
    },
    theory: [
      {
        fr: '### Le modèle linéaire\n$$R(T) = R_{25} \\cdot \\big(1 + \\alpha \\cdot (T - 25\\,°\\text{C})\\big)$$\n$\\alpha$ s’exprime en ppm/K (millionièmes par kelvin) : $100\\,\\text{ppm/K}$ sur $60\\,\\text{K}$ donnent $0{,}6\\,\\%$.',
        ar: '### النموذج الخطّي\n$$R(T) = R_{25} \\cdot \\big(1 + \\alpha \\cdot (T - 25\\,°\\text{C})\\big)$$\nيُعبَّر عن $\\alpha$ بـ ppm/K (أجزاء من المليون لكل كلفن): $100\\,\\text{ppm/K}$ على $60\\,\\text{K}$ تعطي $0.6\\,\\%$.',
        en: '### The linear model\n$$R(T) = R_{25} \\cdot \\big(1 + \\alpha \\cdot (T - 25\\,°\\text{C})\\big)$$\n$\\alpha$ is in ppm/K (millionths per kelvin): $100\\,\\text{ppm/K}$ over $60\\,\\text{K}$ gives $0.6\\,\\%$.',
      },
      {
        fr: '### Valeurs typiques retenues ici\n- **Couche carbone** : $\\approx -300\\,\\text{ppm/K}$ (−200 à −500)\n- **Couche épaisse CMS** : $\\approx +100\\,\\text{ppm/K}$ ($\\pm 100$ à $\\pm 200$)\n- **Couche métallique** : $\\approx +25\\,\\text{ppm/K}$ ($\\pm 15$ à $\\pm 50$)\n- **Shunt manganine** : $\\approx +10\\,\\text{ppm/K}$\n- **Fil de cuivre** : $+3\\,930\\,\\text{ppm/K}$',
        ar: '### القيم النموذجية المعتمدة هنا\n- **طبقة كربونية**: $\\approx -300\\,\\text{ppm/K}$ (−200 إلى −500)\n- **طبقة سميكة SMD**: $\\approx +100\\,\\text{ppm/K}$ ($\\pm 100$ إلى $\\pm 200$)\n- **طبقة معدنية**: $\\approx +25\\,\\text{ppm/K}$ ($\\pm 15$ إلى $\\pm 50$)\n- **شنت منغانين**: $\\approx +10\\,\\text{ppm/K}$\n- **سلك نحاسي**: $+3\\,930\\,\\text{ppm/K}$',
        en: '### Typical values used here\n- **Carbon film**: $\\approx -300\\,\\text{ppm/K}$ (−200 to −500)\n- **Thick-film SMD**: $\\approx +100\\,\\text{ppm/K}$ ($\\pm 100$ to $\\pm 200$)\n- **Metal film**: $\\approx +25\\,\\text{ppm/K}$ ($\\pm 15$ to $\\pm 50$)\n- **Manganin shunt**: $\\approx +10\\,\\text{ppm/K}$\n- **Copper wire**: $+3\\,930\\,\\text{ppm/K}$',
      },
      {
        fr: '### Choisir sa technologie\n- **Carbone** : bon marché, bruyante, dérive notable.\n- **Couche métallique** : standard des montages de mesure.\n- **CMS couche épaisse** : la quasi-totalité des cartes modernes.\n- **Shunt** : mesure de courant, $\\alpha$ quasi nul.\n- **Cuivre** : ce n’est pas une « résistance », mais tout bobinage (moteur, relais, transformateur) en est une qui varie de $+24\\,\\%$ entre $25$ et $85\\,°\\text{C}$.',
        ar: '### اختيار التقنية\n- **الكربون**: رخيص وكثير الضجيج وانحرافه ملحوظ.\n- **الطبقة المعدنية**: المعيار في دارات القياس.\n- **SMD طبقة سميكة**: معظم البطاقات الحديثة.\n- **الشنت**: لقياس التيار، و$\\alpha$ شبه منعدم.\n- **النحاس**: ليس « مقاومة »، لكن كل لفّ (محرّك، مرحّل، محوّل) مقاومة تتغيّر بـ $+24\\,\\%$ بين $25$ و$85\\,°\\text{C}$.',
        en: '### Choosing a technology\n- **Carbon**: cheap, noisy, noticeable drift.\n- **Metal film**: the standard for measurement circuits.\n- **Thick-film SMD**: almost every modern board.\n- **Shunt**: current sensing, $\\alpha$ almost zero.\n- **Copper**: not a “resistor”, but every winding (motor, relay, transformer) is one, changing by $+24\\,\\%$ between $25$ and $85\\,°\\text{C}$.',
      },
    ],
    formula: '$R(T) = R_{25} \\cdot \\big(1 + \\alpha \\cdot (T - 25)\\big) \\quad \\cdot \\quad \\dfrac{\\Delta R}{R} = \\alpha \\cdot \\Delta T$',
    formulaVars: [
      { symbol: '$\\alpha$', meaning: { fr: 'Coefficient de température', ar: 'معامل الحرارة', en: 'Temperature coefficient' }, unit: '$\\text{ppm/K}$' },
      { symbol: '$R_{25}$', meaning: { fr: 'Résistance à 25 °C', ar: 'المقاومة عند 25 °C', en: 'Resistance at 25 °C' }, unit: '$\\Omega$' },
      { symbol: '$\\Delta T$', meaning: { fr: 'Écart à 25 °C', ar: 'الفرق عن 25 °C', en: 'Difference from 25 °C' }, unit: '$\\text{K}$' },
    ],
    examples: [
      {
        id: 'tempco-carbon',
        pageRef: 'Ex. 6.1',
        title: { fr: '10 kΩ carbone à 85 °C', ar: '10 kΩ كربونية عند 85 °C', en: '10 kΩ Carbon at 85 °C' },
        summary: {
          fr: 'À $85\\,°\\text{C}$, une $10\\,\\text{k}\\Omega$ carbone perd $1{,}8\\,\\%$ ($9{,}82\\,\\text{k}\\Omega$) ; une couche métallique ne bouge que de $+0{,}15\\,\\%$.',
          ar: 'عند $85\\,°\\text{C}$ تفقد مقاومة كربونية $10\\,\\text{k}\\Omega$ نسبة $1.8\\,\\%$ ($9.82\\,\\text{k}\\Omega$)؛ ولا تتغيّر الطبقة المعدنية إلا بـ $+0.15\\,\\%$.',
          en: 'At $85\\,°\\text{C}$, a $10\\,\\text{k}\\Omega$ carbon part loses $1.8\\,\\%$ ($9.82\\,\\text{k}\\Omega$); a metal film moves only $+0.15\\,\\%$.',
        },
        howItWorks: {
          fr: '1. $\\Delta T = 85 - 25 = 60\\,\\text{K}$.\n2. Carbone : $-300 \\times 10^{-6} \\times 60 = -1{,}8\\,\\%$ : $R = 9{,}82\\,\\text{k}\\Omega$.\n3. Couche métallique : $+25 \\times 10^{-6} \\times 60 = +0{,}15\\,\\%$ : $R = 10{,}015\\,\\text{k}\\Omega$.\n\nUne dérive de $1{,}8\\,\\%$ dépasse déjà la tolérance d’une résistance $\\pm 1\\,\\%$ : la précision à $25\\,°\\text{C}$ ne suffit pas.',
          ar: '1. $\\Delta T = 85 - 25 = 60\\,\\text{K}$.\n2. الكربون: $-300 \\times 10^{-6} \\times 60 = -1.8\\,\\%$: $R = 9.82\\,\\text{k}\\Omega$.\n3. الطبقة المعدنية: $+25 \\times 10^{-6} \\times 60 = +0.15\\,\\%$: $R = 10.015\\,\\text{k}\\Omega$.\n\nانحراف $1.8\\,\\%$ يتجاوز تفاوت مقاومة $\\pm 1\\,\\%$: فالدقة عند $25\\,°\\text{C}$ لا تكفي.',
          en: '1. $\\Delta T = 85 - 25 = 60\\,\\text{K}$.\n2. Carbon: $-300 \\times 10^{-6} \\times 60 = -1.8\\,\\%$: $R = 9.82\\,\\text{k}\\Omega$.\n3. Metal film: $+25 \\times 10^{-6} \\times 60 = +0.15\\,\\%$: $R = 10.015\\,\\text{k}\\Omega$.\n\nA $1.8\\,\\%$ drift already exceeds a $\\pm 1\\,\\%$ tolerance: precision at $25\\,°\\text{C}$ is not enough.',
        },
        components: ['E = 5 V', '10 kΩ carbone', 'T = 85 °C'],
      },
      {
        id: 'tempco-copper',
        pageRef: 'Ex. 6.2',
        title: { fr: 'Bobinage cuivre de 100 Ω qui chauffe', ar: 'لفّ نحاسي 100 Ω يسخن', en: 'A 100 Ω Copper Winding Heating Up' },
        summary: {
          fr: 'Une bobine de relais de $100\\,\\Omega$ à $25\\,°\\text{C}$ passe à $123{,}6\\,\\Omega$ à $85\\,°\\text{C}$ : sous $12\\,\\text{V}$, son courant tombe de $120$ à $97\\,\\text{mA}$.',
          ar: 'وشيعة مرحّل $100\\,\\Omega$ عند $25\\,°\\text{C}$ تصبح $123.6\\,\\Omega$ عند $85\\,°\\text{C}$: تحت $12\\,\\text{V}$ ينخفض تيارها من $120$ إلى $97\\,\\text{mA}$.',
          en: 'A $100\\,\\Omega$ relay coil at $25\\,°\\text{C}$ becomes $123.6\\,\\Omega$ at $85\\,°\\text{C}$: on $12\\,\\text{V}$ its current falls from $120$ to $97\\,\\text{mA}$.',
        },
        howItWorks: {
          fr: '- $R(85) = 100 \\times (1 + 0{,}00393 \\times 60) = 123{,}6\\,\\Omega$.\n- $I = 12 / 123{,}6 = 97\\,\\text{mA}$, soit $-19\\,\\%$.\n- Conséquence : un relais ou un moteur chaud a moins de force. C’est aussi ainsi qu’on **mesure la température d’un bobinage** : en mesurant sa résistance.',
          ar: '- $R(85) = 100 \\times (1 + 0.00393 \\times 60) = 123.6\\,\\Omega$.\n- $I = 12 / 123.6 = 97\\,\\text{mA}$، أي $-19\\,\\%$.\n- النتيجة: المرحّل أو المحرّك الساخن أضعف قوة. وبهذه الطريقة أيضاً **نقيس حرارة اللفّ**: بقياس مقاومته.',
          en: '- $R(85) = 100 \\times (1 + 0.00393 \\times 60) = 123.6\\,\\Omega$.\n- $I = 12 / 123.6 = 97\\,\\text{mA}$, i.e. $-19\\,\\%$.\n- Consequence: a hot relay or motor is weaker. This is also how the **temperature of a winding is measured**: by measuring its resistance.',
        },
        components: ['E = 12 V', '100 Ω cuivre', 'T = 85 °C'],
      },
    ],
    prediction: {
      question: {
        fr: 'Un shunt manganine ($\\alpha \\approx 10\\,\\text{ppm/K}$) passe de $25$ à $125\\,°\\text{C}$. De combien varie-t-il ?',
        ar: 'شنت منغانين ($\\alpha \\approx 10\\,\\text{ppm/K}$) ينتقل من $25$ إلى $125\\,°\\text{C}$. بكم يتغيّر؟',
        en: 'A manganin shunt ($\\alpha \\approx 10\\,\\text{ppm/K}$) goes from $25$ to $125\\,°\\text{C}$. By how much does it change?',
      },
      options: [
        { fr: '$+10\\,\\%$', ar: '$+10\\,\\%$', en: '$+10\\,\\%$' },
        { fr: '$+1\\,\\%$', ar: '$+1\\,\\%$', en: '$+1\\,\\%$' },
        { fr: '$+0{,}1\\,\\%$', ar: '$+0.1\\,\\%$', en: '$+0.1\\,\\%$' },
      ],
      correctIndex: 2,
      explanation: {
        fr: '**$10 \\times 10^{-6} \\times 100 = 10^{-3} = 0{,}1\\,\\%$.** C’est pourquoi les shunts de mesure de courant sont en manganine : leur valeur ne dépend presque pas de l’échauffement dû au courant mesuré.',
        ar: '**$10 \\times 10^{-6} \\times 100 = 10^{-3} = 0.1\\,\\%$.** لهذا تُصنع شنتات قياس التيار من المنغانين: قيمتها لا تكاد تتأثّر بالتسخين الناتج عن التيار المقاس.',
        en: '**$10 \\times 10^{-6} \\times 100 = 10^{-3} = 0.1\\,\\%$.** That is why current-sense shunts are made of manganin: their value barely depends on the heating caused by the measured current.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Basculez la courbe en « avec le cuivre » : la différence d’échelle (×100) frappe les élèves et explique pourquoi on ne fait pas de résistances de précision en cuivre.',
      ar: '**نصيحة تربوية.** بدّل المنحنى إلى « مع النحاس »: فرق السلّم (×100) يلفت انتباه الطلاب ويشرح لماذا لا تُصنع مقاومات الدقة من النحاس.',
      en: '**Teaching tip.** Switch the plot to “with copper”: the scale difference (×100) strikes students and explains why precision resistors are not made of copper.',
    },
  },
  // ------------------------------------------------------------------ 7
  {
    id: 7,
    slug: 'potentiometer',
    pageRef: 'Ch. 7 · Potentiomètre',
    title: {
      fr: 'Le potentiomètre : diviseur réglable ou rhéostat',
      ar: 'مقياس الجهد: مقسّم قابل للضبط أو مقاومة متغيّرة',
      en: 'The Potentiometer: Adjustable Divider or Rheostat',
    },
    subtitle: {
      fr: 'Un potentiomètre est une piste résistive $R_P$ parcourue par un curseur. Câblé sur ses 3 bornes, c’est un **diviseur de tension** ; sur 2 bornes, une **résistance variable** (rhéostat).',
      ar: 'مقياس الجهد مسار مقاوم $R_P$ يجري عليه مزلق. موصولاً بأطرافه الثلاثة يكون **مقسّم جهد**؛ وبطرفين يكون **مقاومة متغيّرة** (ريوستات).',
      en: 'A potentiometer is a resistive track $R_P$ with a sliding wiper. Wired on its 3 terminals it is a **voltage divider**; on 2 terminals, a **variable resistor** (rheostat).',
    },
    analogyTitle: { fr: 'La vanne de dérivation', ar: 'صمام التفريع', en: 'The Diverter Tap' },
    analogyText: {
      fr: 'Une conduite descend d’un réservoir au sol.\n\n- Un **piquage mobile** prélève la pression à n’importe quelle hauteur : c’est le curseur du diviseur.\n- Si on tire beaucoup d’eau par le piquage (charge faible), la pression y **chute** : c’est l’effet de charge.\n- En rhéostat, on règle simplement la longueur du passage étroit.',
      ar: 'أنبوب ينزل من خزّان إلى الأرض.\n\n- **مأخذ متحرّك** يأخذ الضغط عند أي ارتفاع: إنه مزلق المقسّم.\n- إذا سحبنا ماءً كثيراً من المأخذ (حمل صغير) **ينخفض** الضغط عنده: إنه أثر التحميل.\n- وفي وضع الريوستات نضبط ببساطة طول الممرّ الضيّق.',
      en: 'A pipe runs down from a tank to the ground.\n\n- A **movable tap** draws pressure at any height: that is the divider’s wiper.\n- Draw a lot of water through the tap (low-value load) and the pressure there **drops**: that is the loading effect.\n- As a rheostat, you simply adjust the length of the narrow passage.',
    },
    theory: [
      {
        fr: '### Montage diviseur (3 bornes)\nLe curseur partage la piste en $R_a = (1-x)R_P$ et $R_b = x R_P$. À vide :\n$$V_{out} = x \\cdot E$$\nC’est ainsi que fonctionnent un bouton de volume ou la consigne d’un régulateur.',
        ar: '### تركيب المقسّم (3 أطراف)\nيقسم المزلق المسار إلى $R_a = (1-x)R_P$ و$R_b = x R_P$. بلا حمل:\n$$V_{out} = x \\cdot E$$\nهكذا يعمل زرّ الصوت أو مرجع المنظّم.',
        en: '### Divider wiring (3 terminals)\nThe wiper splits the track into $R_a = (1-x)R_P$ and $R_b = x R_P$. Unloaded:\n$$V_{out} = x \\cdot E$$\nThis is how a volume knob or a regulator set-point works.',
      },
      {
        fr: '### Effet de charge\nUne charge $R_L$ se place en parallèle sur $R_b$ :\n$$V_{out} = E \\cdot \\dfrac{R_b \\parallel R_L}{R_a + R_b \\parallel R_L}$$\nLa courbe se creuse sous la droite idéale. Règle pratique : $R_L \\geq 10 \\cdot R_P$ pour rester à quelques pourcents.',
        ar: '### أثر التحميل\nيوضع الحمل $R_L$ على التوازي مع $R_b$:\n$$V_{out} = E \\cdot \\dfrac{R_b \\parallel R_L}{R_a + R_b \\parallel R_L}$$\nفينحني المنحنى تحت الخط المثالي. قاعدة عملية: $R_L \\geq 10 \\cdot R_P$ للبقاء في حدود بضعة بالمئة.',
        en: '### Loading effect\nA load $R_L$ sits in parallel with $R_b$:\n$$V_{out} = E \\cdot \\dfrac{R_b \\parallel R_L}{R_a + R_b \\parallel R_L}$$\nThe curve sags below the ideal line. Rule of thumb: $R_L \\geq 10 \\cdot R_P$ to stay within a few percent.',
      },
      {
        fr: '### Montage rhéostat (2 bornes)\nOn n’utilise qu’une extrémité et le curseur : $R_v = x R_P$. Une **résistance de butée** $R_s$ en série est indispensable : à $x = 0$, sans elle, le courant ne serait limité par rien.\n$$I = \\dfrac{E}{R_s + x R_P}$$',
        ar: '### تركيب الريوستات (طرفان)\nنستعمل طرفاً واحداً والمزلق: $R_v = x R_P$. ولا بدّ من **مقاومة حدّ** $R_s$ على التوالي: فعند $x = 0$ ومن دونها لن يحدّ التيارَ شيء.\n$$I = \\dfrac{E}{R_s + x R_P}$$',
        en: '### Rheostat wiring (2 terminals)\nOnly one end and the wiper are used: $R_v = x R_P$. A series **end-stop resistor** $R_s$ is essential: at $x = 0$, without it, nothing would limit the current.\n$$I = \\dfrac{E}{R_s + x R_P}$$',
      },
    ],
    formula: '$V_{out} = x \\cdot E \\ \\text{(à vide)} \\quad \\cdot \\quad V_{out} = E \\cdot \\dfrac{R_b \\parallel R_L}{R_a + R_b \\parallel R_L} \\quad \\cdot \\quad I = \\dfrac{E}{R_s + x R_P}$',
    formulaVars: [
      { symbol: '$x$', meaning: { fr: 'Position du curseur (0 à 1)', ar: 'موضع المزلق (0 إلى 1)', en: 'Wiper position (0 to 1)' }, unit: '' },
      { symbol: '$R_P$', meaning: { fr: 'Résistance totale de la piste', ar: 'المقاومة الكلية للمسار', en: 'Total track resistance' }, unit: '$\\Omega$' },
      { symbol: '$R_L$', meaning: { fr: 'Résistance de la charge', ar: 'مقاومة الحمل', en: 'Load resistance' }, unit: '$\\Omega$' },
      { symbol: '$R_s$', meaning: { fr: 'Résistance de butée (rhéostat)', ar: 'مقاومة الحدّ (ريوستات)', en: 'End-stop resistor (rheostat)' }, unit: '$\\Omega$' },
    ],
    examples: [
      {
        id: 'pot-divider',
        pageRef: 'Ex. 7.1',
        title: { fr: '10 kΩ à mi-course chargé par 10 kΩ', ar: '10 kΩ في المنتصف محمّل بـ 10 kΩ', en: '10 kΩ at Mid-Travel Loaded by 10 kΩ' },
        summary: {
          fr: 'Sous $5\\,\\text{V}$, curseur au milieu : $2{,}5\\,\\text{V}$ à vide, mais seulement $2{,}0\\,\\text{V}$ avec une charge de $10\\,\\text{k}\\Omega$ ($-20\\,\\%$).',
          ar: 'تحت $5\\,\\text{V}$ والمزلق في المنتصف: $2.5\\,\\text{V}$ بلا حمل، لكن $2.0\\,\\text{V}$ فقط مع حمل $10\\,\\text{k}\\Omega$ ($-20\\,\\%$).',
          en: 'On $5\\,\\text{V}$, wiper at the middle: $2.5\\,\\text{V}$ unloaded, but only $2.0\\,\\text{V}$ with a $10\\,\\text{k}\\Omega$ load ($-20\\,\\%$).',
        },
        howItWorks: {
          fr: '1. $R_a = R_b = 5\\,\\text{k}\\Omega$.\n2. $R_b \\parallel R_L = 5 \\parallel 10 = 3{,}33\\,\\text{k}\\Omega$.\n3. $V_{out} = 5 \\times 3{,}33 / (5 + 3{,}33) = 2{,}0\\,\\text{V}$.\n\nPassez $R_L$ à $100\\,\\text{k}\\Omega$ : l’erreur tombe à $-2{,}4\\,\\%$. Décochez la charge : on retrouve la droite.',
          ar: '1. $R_a = R_b = 5\\,\\text{k}\\Omega$.\n2. $R_b \\parallel R_L = 5 \\parallel 10 = 3.33\\,\\text{k}\\Omega$.\n3. $V_{out} = 5 \\times 3.33 / (5 + 3.33) = 2.0\\,\\text{V}$.\n\nاجعل $R_L$ تساوي $100\\,\\text{k}\\Omega$: ينخفض الخطأ إلى $-2.4\\,\\%$. وافصل الحمل: نعود إلى الخط المستقيم.',
          en: '1. $R_a = R_b = 5\\,\\text{k}\\Omega$.\n2. $R_b \\parallel R_L = 5 \\parallel 10 = 3.33\\,\\text{k}\\Omega$.\n3. $V_{out} = 5 \\times 3.33 / (5 + 3.33) = 2.0\\,\\text{V}$.\n\nSet $R_L$ to $100\\,\\text{k}\\Omega$: the error falls to $-2.4\\,\\%$. Disconnect the load: the straight line is back.',
        },
        components: ['E = 5 V', 'P = 10 kΩ', 'R_L = 10 kΩ'],
      },
      {
        id: 'pot-rheostat',
        pageRef: 'Ex. 7.2',
        title: { fr: 'Rhéostat 1 kΩ avec butée de 330 Ω', ar: 'ريوستات 1 kΩ مع مقاومة حدّ 330 Ω', en: '1 kΩ Rheostat with a 330 Ω End-Stop' },
        summary: {
          fr: 'Sous $9\\,\\text{V}$, le courant se règle de $6{,}8\\,\\text{mA}$ ($x = 1$) à $27{,}3\\,\\text{mA}$ ($x = 0$) ; la butée de $330\\,\\Omega$ fixe ce maximum.',
          ar: 'تحت $9\\,\\text{V}$ يُضبط التيار من $6.8\\,\\text{mA}$ ($x = 1$) إلى $27.3\\,\\text{mA}$ ($x = 0$)؛ ومقاومة الحدّ $330\\,\\Omega$ هي التي تحدّد هذا الأقصى.',
          en: 'On $9\\,\\text{V}$, the current is adjusted from $6.8\\,\\text{mA}$ ($x = 1$) to $27.3\\,\\text{mA}$ ($x = 0$); the $330\\,\\Omega$ end-stop sets this maximum.',
        },
        howItWorks: {
          fr: '- $x = 1$ : $I = 9 / 1\\,330 = 6{,}8\\,\\text{mA}$.\n- $x = 0{,}5$ : $I = 9 / 830 = 10{,}8\\,\\text{mA}$.\n- $x = 0$ : $I = 9 / 330 = 27{,}3\\,\\text{mA}$.\n\nRéduisez $R_s$ : à $x = 0$ tout le courant passe par le contact du curseur, qui ne supporte que quelques dizaines de mA.',
          ar: '- $x = 1$: $I = 9 / 1\\,330 = 6.8\\,\\text{mA}$.\n- $x = 0.5$: $I = 9 / 830 = 10.8\\,\\text{mA}$.\n- $x = 0$: $I = 9 / 330 = 27.3\\,\\text{mA}$.\n\nقلّل $R_s$: عند $x = 0$ يمرّ كل التيار عبر تماسّ المزلق الذي لا يتحمّل إلا بضع عشرات من mA.',
          en: '- $x = 1$: $I = 9 / 1\\,330 = 6.8\\,\\text{mA}$.\n- $x = 0.5$: $I = 9 / 830 = 10.8\\,\\text{mA}$.\n- $x = 0$: $I = 9 / 330 = 27.3\\,\\text{mA}$.\n\nReduce $R_s$: at $x = 0$ all the current flows through the wiper contact, which only handles a few tens of mA.',
        },
        components: ['E = 9 V', 'P = 1 kΩ', 'R_s = 330 Ω'],
      },
    ],
    prediction: {
      question: {
        fr: 'Le même potentiomètre de $10\\,\\text{k}\\Omega$ à mi-course ($5\\,\\text{V}$) est chargé par $100\\,\\text{k}\\Omega$. Que vaut $V_{out}$ ?',
        ar: 'مقياس الجهد نفسه $10\\,\\text{k}\\Omega$ في المنتصف ($5\\,\\text{V}$) محمّل بـ $100\\,\\text{k}\\Omega$. كم يساوي $V_{out}$؟',
        en: 'The same $10\\,\\text{k}\\Omega$ pot at mid-travel ($5\\,\\text{V}$) is loaded by $100\\,\\text{k}\\Omega$. What is $V_{out}$?',
      },
      options: [
        { fr: '$2{,}50\\,\\text{V}$ exactement', ar: '$2.50\\,\\text{V}$ تماماً', en: 'Exactly $2.50\\,\\text{V}$' },
        { fr: 'Environ $2{,}44\\,\\text{V}$', ar: 'نحو $2.44\\,\\text{V}$', en: 'About $2.44\\,\\text{V}$' },
        { fr: 'Environ $2{,}0\\,\\text{V}$', ar: 'نحو $2.0\\,\\text{V}$', en: 'About $2.0\\,\\text{V}$' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**$5 \\parallel 100 = 4{,}76\\,\\text{k}\\Omega$, donc $V_{out} = 5 \\times 4{,}76 / 9{,}76 \\approx 2{,}44\\,\\text{V}$.** L’erreur n’est plus que de $-2{,}4\\,\\%$ : c’est la règle $R_L \\geq 10 R_P$.',
        ar: '**$5 \\parallel 100 = 4.76\\,\\text{k}\\Omega$، إذن $V_{out} = 5 \\times 4.76 / 9.76 \\approx 2.44\\,\\text{V}$.** لم يعد الخطأ إلا $-2.4\\,\\%$: إنها قاعدة $R_L \\geq 10 R_P$.',
        en: '**$5 \\parallel 100 = 4.76\\,\\text{k}\\Omega$, so $V_{out} = 5 \\times 4.76 / 9.76 \\approx 2.44\\,\\text{V}$.** The error is now only $-2.4\\,\\%$: that is the $R_L \\geq 10 R_P$ rule.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Faites deviner la forme de la courbe chargée avant de cocher la charge : beaucoup d’élèves s’attendent à une droite décalée, pas à une courbe qui rejoint la droite aux deux extrémités.',
      ar: '**نصيحة تربوية.** اطلب تخمين شكل المنحنى المحمّل قبل تفعيل الحمل: يتوقّع كثير من الطلاب خطاً مزاحاً، لا منحنى يلتقي بالخط عند الطرفين.',
      en: '**Teaching tip.** Have students guess the shape of the loaded curve before enabling the load: many expect a shifted line, not a curve that meets the line at both ends.',
    },
  },
  // ------------------------------------------------------------------ 8
  {
    id: 8,
    slug: 'resistive-sensors',
    pageRef: 'Ch. 8 · Capteurs',
    title: {
      fr: 'Résistances variables : CTN, Pt1000 et photorésistance',
      ar: 'المقاومات المتغيّرة: CTN وPt1000 والمقاومة الضوئية',
      en: 'Variable Resistors: NTC, Pt1000 and LDR',
    },
    subtitle: {
      fr: 'Certaines résistances sont faites pour varier : avec la température (CTN, sonde platine) ou avec la lumière (LDR). Placées dans un pont diviseur, elles transforment une grandeur physique en tension.',
      ar: 'بعض المقاومات مصنوعة لتتغيّر: مع الحرارة (CTN ومسبار البلاتين) أو مع الضوء (LDR). وحين توضع في مقسّم جهد تحوّل مقداراً فيزيائياً إلى جهد.',
      en: 'Some resistors are made to vary: with temperature (NTC, platinum probe) or with light (LDR). Placed in a voltage divider, they turn a physical quantity into a voltage.',
    },
    analogyTitle: { fr: 'Le tuyau qui se dilate', ar: 'الأنبوب الذي يتمدّد', en: 'The Pipe That Widens' },
    analogyText: {
      fr: 'Imaginez un tuyau dont le diamètre change tout seul.\n\n- La **CTN** s’élargit quand il fait chaud : sa résistance chute.\n- La **Pt1000** se rétrécit très légèrement et régulièrement avec la chaleur.\n- La **LDR** s’ouvre quand on l’éclaire.\n\nAvec un rétrécissement fixe en série, la pression au milieu indique l’état du tuyau variable.',
      ar: 'تخيّل أنبوباً يتغيّر قطره من تلقاء نفسه.\n\n- **CTN** يتّسع حين ترتفع الحرارة: تنخفض مقاومته.\n- **Pt1000** يضيق قليلاً وبانتظام مع الحرارة.\n- **LDR** ينفتح حين يُضاء.\n\nومع تضيّق ثابت على التوالي، يدلّ الضغط في الوسط على حالة الأنبوب المتغيّر.',
      en: 'Picture a pipe whose diameter changes by itself.\n\n- The **NTC** widens when it is hot: its resistance falls.\n- The **Pt1000** narrows slightly and steadily with heat.\n- The **LDR** opens up when lit.\n\nWith a fixed narrowing in series, the pressure in the middle tells the state of the variable pipe.',
    },
    theory: [
      {
        fr: '### CTN (thermistance à coefficient négatif)\n$$R(T) = R_{25} \\cdot e^{B\\left(\\frac{1}{T} - \\frac{1}{298{,}15}\\right)}$$\n$T$ en kelvins. Une CTN $10\\,\\text{k}\\Omega$, $B = 3\\,950\\,\\text{K}$ vaut $33{,}6\\,\\text{k}\\Omega$ à $0\\,°\\text{C}$ et $3{,}59\\,\\text{k}\\Omega$ à $50\\,°\\text{C}$ : très sensible, mais non linéaire.',
        ar: '### CTN (مقاومة حرارية بمعامل سالب)\n$$R(T) = R_{25} \\cdot e^{B\\left(\\frac{1}{T} - \\frac{1}{298.15}\\right)}$$\n$T$ بالكلفن. قيمة CTN من $10\\,\\text{k}\\Omega$ و$B = 3\\,950\\,\\text{K}$ هي $33.6\\,\\text{k}\\Omega$ عند $0\\,°\\text{C}$ و$3.59\\,\\text{k}\\Omega$ عند $50\\,°\\text{C}$: حسّاسة جداً لكنها غير خطّية.',
        en: '### NTC (negative temperature coefficient thermistor)\n$$R(T) = R_{25} \\cdot e^{B\\left(\\frac{1}{T} - \\frac{1}{298.15}\\right)}$$\n$T$ in kelvins. A $10\\,\\text{k}\\Omega$, $B = 3\\,950\\,\\text{K}$ NTC is $33.6\\,\\text{k}\\Omega$ at $0\\,°\\text{C}$ and $3.59\\,\\text{k}\\Omega$ at $50\\,°\\text{C}$: very sensitive, but non-linear.',
      },
      {
        fr: '### Sonde platine Pt1000\n$$R(T) = 1000 \\cdot (1 + A T + B T^2),\\ A = 3{,}908 \\times 10^{-3},\\ B = -5{,}775 \\times 10^{-7}$$\n(norme CEI 60751, $T \\geq 0\\,°\\text{C}$). Environ $+3{,}85\\,\\Omega/°\\text{C}$, presque linéaire et interchangeable : c’est la référence industrielle.',
        ar: '### مسبار البلاتين Pt1000\n$$R(T) = 1000 \\cdot (1 + A T + B T^2),\\ A = 3.908 \\times 10^{-3},\\ B = -5.775 \\times 10^{-7}$$\n(المعيار CEI 60751، $T \\geq 0\\,°\\text{C}$). نحو $+3.85\\,\\Omega/°\\text{C}$، شبه خطّي وقابل للتبديل: إنه المرجع الصناعي.',
        en: '### Pt1000 platinum probe\n$$R(T) = 1000 \\cdot (1 + A T + B T^2),\\ A = 3.908 \\times 10^{-3},\\ B = -5.775 \\times 10^{-7}$$\n(IEC 60751, $T \\geq 0\\,°\\text{C}$). About $+3.85\\,\\Omega/°\\text{C}$, nearly linear and interchangeable: the industrial reference.',
      },
      {
        fr: '### Photorésistance (LDR) et mise en œuvre\n$R \\approx R_{10} \\cdot (E_v / 10\\,\\text{lx})^{-\\gamma}$ avec, pour une GL5528, $R_{10} \\approx 15\\,\\text{k}\\Omega$ et $\\gamma \\approx 0{,}6$ ; environ $1\\,\\text{M}\\Omega$ dans le noir.\n\nDans un pont diviseur, choisir $R_{fixe} \\approx R_{capteur}$ au milieu de la plage donne la meilleure sensibilité. Attention à l’**auto-échauffement** : le courant du pont chauffe la CTN ($\\Delta T = P/\\delta$, $\\delta \\approx 1{,}5\\,\\text{mW/K}$).',
        ar: '### المقاومة الضوئية (LDR) والتطبيق\n$R \\approx R_{10} \\cdot (E_v / 10\\,\\text{lx})^{-\\gamma}$ حيث لـ GL5528: $R_{10} \\approx 15\\,\\text{k}\\Omega$ و$\\gamma \\approx 0.6$؛ ونحو $1\\,\\text{M}\\Omega$ في الظلام.\n\nفي مقسّم الجهد يعطي اختيار $R_{fixe} \\approx R_{capteur}$ في وسط المجال أفضل حساسية. وانتبه إلى **التسخين الذاتي**: تيار المقسّم يسخّن الـ CTN ($\\Delta T = P/\\delta$، $\\delta \\approx 1.5\\,\\text{mW/K}$).',
        en: '### LDR and practical use\n$R \\approx R_{10} \\cdot (E_v / 10\\,\\text{lx})^{-\\gamma}$ with, for a GL5528, $R_{10} \\approx 15\\,\\text{k}\\Omega$ and $\\gamma \\approx 0.6$; about $1\\,\\text{M}\\Omega$ in the dark.\n\nIn a divider, choosing $R_{fixed} \\approx R_{sensor}$ in the middle of the range gives the best sensitivity. Beware of **self-heating**: the divider current warms the NTC ($\\Delta T = P/\\delta$, $\\delta \\approx 1.5\\,\\text{mW/K}$).',
      },
    ],
    formula: '$R_{CTN} = R_{25}\\,e^{B(1/T - 1/T_{25})} \\quad \\cdot \\quad R_{Pt} = R_0(1 + AT + BT^2) \\quad \\cdot \\quad V_{out} = E \\cdot \\dfrac{R_{bas}}{R_{haut} + R_{bas}}$',
    formulaVars: [
      { symbol: '$B$', meaning: { fr: 'Constante de la CTN', ar: 'ثابت الـ CTN', en: 'NTC constant' }, unit: '$\\text{K}$' },
      { symbol: '$E_v$', meaning: { fr: 'Éclairement', ar: 'الإضاءة', en: 'Illuminance' }, unit: '$\\text{lx}$' },
      { symbol: '$\\delta$', meaning: { fr: 'Constante de dissipation', ar: 'ثابت التبديد', en: 'Dissipation constant' }, unit: '$\\text{mW/K}$' },
    ],
    examples: [
      {
        id: 'ntc-divider',
        pageRef: 'Ex. 8.1',
        title: { fr: 'Thermomètre CTN 10 kΩ sur 5 V', ar: 'ميزان حرارة CTN 10 kΩ على 5 V', en: '10 kΩ NTC Thermometer on 5 V' },
        summary: {
          fr: 'CTN en haut, $10\\,\\text{k}\\Omega$ fixe en bas : $V_{out} = 2{,}50\\,\\text{V}$ à $25\\,°\\text{C}$ et $3{,}68\\,\\text{V}$ à $50\\,°\\text{C}$. La tension monte avec la température.',
          ar: 'CTN في الأعلى و$10\\,\\text{k}\\Omega$ ثابتة في الأسفل: $V_{out} = 2.50\\,\\text{V}$ عند $25\\,°\\text{C}$ و$3.68\\,\\text{V}$ عند $50\\,°\\text{C}$. يرتفع الجهد مع الحرارة.',
          en: 'NTC on top, fixed $10\\,\\text{k}\\Omega$ at the bottom: $V_{out} = 2.50\\,\\text{V}$ at $25\\,°\\text{C}$ and $3.68\\,\\text{V}$ at $50\\,°\\text{C}$. The voltage rises with temperature.',
        },
        howItWorks: {
          fr: '1. À $25\\,°\\text{C}$ : $R_{CTN} = 10\\,\\text{k}\\Omega = R_{fixe}$, d’où $V_{out} = E/2 = 2{,}5\\,\\text{V}$.\n2. À $50\\,°\\text{C}$ : $R_{CTN} = 3{,}59\\,\\text{k}\\Omega$, $V_{out} = 5 \\times 10 / 13{,}59 = 3{,}68\\,\\text{V}$.\n3. Auto-échauffement à $25\\,°\\text{C}$ : $P = 0{,}625\\,\\text{mW}$, soit $\\approx 0{,}4\\,\\text{K}$ d’erreur.\n\nUn microcontrôleur lit $V_{out}$ et inverse la formule pour retrouver $T$.',
          ar: '1. عند $25\\,°\\text{C}$: $R_{CTN} = 10\\,\\text{k}\\Omega = R_{fixe}$، ومنه $V_{out} = E/2 = 2.5\\,\\text{V}$.\n2. عند $50\\,°\\text{C}$: $R_{CTN} = 3.59\\,\\text{k}\\Omega$ و$V_{out} = 5 \\times 10 / 13.59 = 3.68\\,\\text{V}$.\n3. التسخين الذاتي عند $25\\,°\\text{C}$: $P = 0.625\\,\\text{mW}$، أي خطأ $\\approx 0.4\\,\\text{K}$.\n\nيقرأ المتحكّم الدقيق $V_{out}$ ويعكس الصيغة ليجد $T$.',
          en: '1. At $25\\,°\\text{C}$: $R_{NTC} = 10\\,\\text{k}\\Omega = R_{fixed}$, hence $V_{out} = E/2 = 2.5\\,\\text{V}$.\n2. At $50\\,°\\text{C}$: $R_{NTC} = 3.59\\,\\text{k}\\Omega$, $V_{out} = 5 \\times 10 / 13.59 = 3.68\\,\\text{V}$.\n3. Self-heating at $25\\,°\\text{C}$: $P = 0.625\\,\\text{mW}$, i.e. $\\approx 0.4\\,\\text{K}$ of error.\n\nA microcontroller reads $V_{out}$ and inverts the formula to recover $T$.',
        },
        components: ['E = 5 V', 'CTN 10 kΩ B3950', 'R = 10 kΩ'],
      },
      {
        id: 'ldr-night',
        pageRef: 'Ex. 8.2',
        title: { fr: 'Détecteur jour/nuit à LDR', ar: 'كاشف نهار/ليل بمقاومة ضوئية', en: 'LDR Day/Night Detector' },
        summary: {
          fr: 'LDR en haut, $10\\,\\text{k}\\Omega$ en bas, $5\\,\\text{V}$ : $2{,}0\\,\\text{V}$ à $10\\,\\text{lx}$, $0{,}2\\,\\text{V}$ dans le noir ($0{,}1\\,\\text{lx}$) et $4{,}6\\,\\text{V}$ en plein jour intérieur ($1\\,000\\,\\text{lx}$).',
          ar: 'LDR في الأعلى و$10\\,\\text{k}\\Omega$ في الأسفل و$5\\,\\text{V}$: $2.0\\,\\text{V}$ عند $10\\,\\text{lx}$، و$0.2\\,\\text{V}$ في الظلام ($0.1\\,\\text{lx}$)، و$4.6\\,\\text{V}$ في ضوء نهار داخلي ($1\\,000\\,\\text{lx}$).',
          en: 'LDR on top, $10\\,\\text{k}\\Omega$ below, $5\\,\\text{V}$: $2.0\\,\\text{V}$ at $10\\,\\text{lx}$, $0.2\\,\\text{V}$ in the dark ($0.1\\,\\text{lx}$) and $4.6\\,\\text{V}$ in bright indoor light ($1\\,000\\,\\text{lx}$).',
        },
        howItWorks: {
          fr: '- $10\\,\\text{lx}$ : $R_{LDR} = 15\\,\\text{k}\\Omega$, $V_{out} = 5 \\times 10/25 = 2{,}0\\,\\text{V}$.\n- $0{,}1\\,\\text{lx}$ : $R_{LDR} \\approx 238\\,\\text{k}\\Omega$, $V_{out} \\approx 0{,}2\\,\\text{V}$.\n- $1\\,000\\,\\text{lx}$ : $R_{LDR} \\approx 946\\,\\Omega$, $V_{out} \\approx 4{,}6\\,\\text{V}$.\n\nUn comparateur (seuil $\\approx 1\\,\\text{V}$) allume l’éclairage à la tombée de la nuit. Échelle logarithmique : chaque décade de lumière divise $R$ par $10^{0{,}6} \\approx 4$.',
          ar: '- $10\\,\\text{lx}$: $R_{LDR} = 15\\,\\text{k}\\Omega$ و$V_{out} = 5 \\times 10/25 = 2.0\\,\\text{V}$.\n- $0.1\\,\\text{lx}$: $R_{LDR} \\approx 238\\,\\text{k}\\Omega$ و$V_{out} \\approx 0.2\\,\\text{V}$.\n- $1\\,000\\,\\text{lx}$: $R_{LDR} \\approx 946\\,\\Omega$ و$V_{out} \\approx 4.6\\,\\text{V}$.\n\nيشغّل مقارن (عتبة $\\approx 1\\,\\text{V}$) الإنارة عند حلول الليل. السلّم لوغاريتمي: كل عقد من الضوء يقسم $R$ على $10^{0.6} \\approx 4$.',
          en: '- $10\\,\\text{lx}$: $R_{LDR} = 15\\,\\text{k}\\Omega$, $V_{out} = 5 \\times 10/25 = 2.0\\,\\text{V}$.\n- $0.1\\,\\text{lx}$: $R_{LDR} \\approx 238\\,\\text{k}\\Omega$, $V_{out} \\approx 0.2\\,\\text{V}$.\n- $1\\,000\\,\\text{lx}$: $R_{LDR} \\approx 946\\,\\Omega$, $V_{out} \\approx 4.6\\,\\text{V}$.\n\nA comparator (threshold $\\approx 1\\,\\text{V}$) switches the lights on at dusk. Log scale: each decade of light divides $R$ by $10^{0.6} \\approx 4$.',
        },
        components: ['E = 5 V', 'LDR GL5528', 'R = 10 kΩ'],
      },
    ],
    prediction: {
      question: {
        fr: 'Que vaut une sonde Pt1000 à $100\\,°\\text{C}$ ?',
        ar: 'كم تساوي مقاومة مسبار Pt1000 عند $100\\,°\\text{C}$؟',
        en: 'What is the resistance of a Pt1000 probe at $100\\,°\\text{C}$?',
      },
      options: [
        { fr: '$1\\,100\\,\\Omega$', ar: '$1\\,100\\,\\Omega$', en: '$1\\,100\\,\\Omega$' },
        { fr: 'Environ $1\\,385\\,\\Omega$', ar: 'نحو $1\\,385\\,\\Omega$', en: 'About $1\\,385\\,\\Omega$' },
        { fr: 'Environ $720\\,\\Omega$', ar: 'نحو $720\\,\\Omega$', en: 'About $720\\,\\Omega$' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**$1000 \\times (1 + 0{,}3908 - 0{,}0058) \\approx 1\\,385\\,\\Omega$.** Le platine a un coefficient positif (sa résistance monte) d’environ $0{,}385\\,\\%/°\\text{C}$, très proche du cuivre.',
        ar: '**$1000 \\times (1 + 0.3908 - 0.0058) \\approx 1\\,385\\,\\Omega$.** للبلاتين معامل موجب (ترتفع مقاومته) يقارب $0.385\\,\\%/°\\text{C}$، قريب جداً من النحاس.',
        en: '**$1000 \\times (1 + 0.3908 - 0.0058) \\approx 1\\,385\\,\\Omega$.** Platinum has a positive coefficient (its resistance rises) of about $0.385\\,\\%/°\\text{C}$, very close to copper.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Inversez la position du capteur (haut/bas) : la tension varie dans l’autre sens. C’est l’occasion de rappeler qu’un pont diviseur se raisonne toujours avec la formule, pas « à l’intuition ».',
      ar: '**نصيحة تربوية.** اعكس موضع المستشعر (أعلى/أسفل): يتغيّر الجهد في الاتجاه المعاكس. إنها فرصة للتذكير بأن مقسّم الجهد يُحلَّل دائماً بالصيغة لا « بالحدس ».',
      en: '**Teaching tip.** Flip the sensor position (top/bottom): the voltage moves the other way. A good moment to stress that a divider is always reasoned with the formula, not “by intuition”.',
    },
  },
];
