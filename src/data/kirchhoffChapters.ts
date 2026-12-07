import { ChapterDef } from '../types';

export const KIRCHHOFF_CHAPTERS: ChapterDef[] = [
  {
    id: 1,
    slug: 'series-resistors',
    pageRef: 'Ch. 1 · Série',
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
        pageRef: 'Ex. 1.1',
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
        pageRef: 'Ex. 1.2',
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
        pageRef: 'Ex. 1.3',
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
  {
    id: 2,
    slug: 'parallel-resistors',
    pageRef: 'Ch. 2 · Parallèle',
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
        pageRef: 'Ex. 2.1',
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
        pageRef: 'Ex. 2.2',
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
        pageRef: 'Ex. 2.3',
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
  {
    id: 3,
    slug: 'kvl-closed-loop',
    pageRef: 'Ch. 3 · KVL',
    title: {
      fr: 'La loi des mailles (KVL) : un bilan d’altitude',
      ar: 'قانون كيرشوف للحلقات (KVL): ميزان الارتفاع',
      en: 'The Loop Law (KVL): An Altitude Balance',
    },
    subtitle: {
      fr: 'Sur n’importe quel parcours fermé, **tout ce que la pile fait monter en tension doit être redescendu exactement** par les dipôles.',
      ar: 'على أي مسار مغلق، **يجب أن تُنزِل المكوّنات بالضبط كلَّ ما ترفعه البطارية من جهد**.',
      en: 'Around any closed path, **everything the battery raises in voltage must be dropped again exactly** by the components.',
    },
    analogyTitle: {
      fr: 'La randonnée en boucle fermée',
      ar: 'رحلة دائرية في الجبل',
      en: 'The Round-Trip Hike',
    },
    analogyText: {
      fr: 'Une pompe (la pile) hisse l’eau à $9$ mètres d’altitude. L’eau dévale ensuite deux cascades $R_1$ et $R_2$ avant de revenir au bassin, à $0\\,\\text{m}$.\n\nLa somme des deux chutes vaut **obligatoirement** $9\\,\\text{m}$, même si $R_1$ est deux fois plus grande que $R_2$.',
      ar: 'مضخة (البطارية) ترفع الماء إلى ارتفاع $9$ أمتار. ثم ينحدر الماء عبر شلالين $R_1$ و$R_2$ قبل أن يعود إلى الحوض عند $0\\,\\text{m}$.\n\nمجموع الهبوطين يساوي **حتماً** $9\\,\\text{m}$، حتى لو كانت $R_1$ ضعف $R_2$.',
      en: 'A pump (the battery) lifts water to an altitude of $9$ metres. The water then tumbles down two waterfalls $R_1$ and $R_2$ before returning to the basin, at $0\\,\\text{m}$.\n\nThe sum of the two drops is **necessarily** $9\\,\\text{m}$, even if $R_1$ is twice as large as $R_2$.',
    },
    theory: [
      {
        fr: '### Convention de signes dans une maille\nOn choisit un **sens de parcours**, puis on additionne les tensions **algébriquement** :\n\n- $+E$ pour une source traversée du $-$ vers le $+$ ;\n- $-U$ pour un récepteur traversé dans le sens du courant.\n\n[Schéma à insérer : maille rectangulaire avec une pile $E$ (borne $+$ en haut) et deux résistances $R_1$, $R_2$ en série ; sens de parcours horaire indiqué par une flèche courbe au centre ; courant $I$ fléché dans le sens horaire ; tensions $U_1$ et $U_2$ fléchées en convention récepteur (flèche opposée au courant), $E$ fléchée en convention générateur.]',
        ar: '### اصطلاح الإشارات في الحلقة\nنختار **اتجاه دوران**، ثم نجمع الجهود **جبرياً**:\n\n- $+E$ لمصدر نعبره من $-$ إلى $+$؛\n- $-U$ لمستقبِل نعبره في اتجاه التيار.\n\n[مخطط للإدراج : حلقة مستطيلة فيها بطارية $E$ (القطب $+$ في الأعلى) ومقاومتان $R_1$ و$R_2$ على التوالي؛ اتجاه الدوران مع عقارب الساعة يبيّنه سهم منحنٍ في الوسط؛ التيار $I$ بسهم مع عقارب الساعة؛ الجهدان $U_1$ و$U_2$ بأسهم وفق اصطلاح المستقبِل (السهم عكس التيار)، و$E$ بسهم وفق اصطلاح المولّد.]',
        en: '### Sign convention in a loop\nChoose a **direction of travel**, then add the voltages **algebraically**:\n\n- $+E$ for a source crossed from $-$ to $+$;\n- $-U$ for a load crossed in the direction of the current.\n\n[Diagram to insert: rectangular loop with a battery $E$ ($+$ terminal at the top) and two resistors $R_1$, $R_2$ in series; clockwise direction of travel shown by a curved arrow in the centre; current $I$ arrowed clockwise; voltages $U_1$ and $U_2$ arrowed in load convention (arrow opposite to the current), $E$ arrowed in source convention.]',
      },
      {
        fr: '### Un bilan toujours nul\nLa somme totale des tensions le long d’une maille vaut toujours zéro :\n$$\\sum U_{maille} = 0 \\quad \\Leftrightarrow \\quad E = U_1 + U_2 \\ (+ U_3)$$\nC’est la traduction directe de la **conservation de l’énergie**.',
        ar: '### حصيلة معدومة دائماً\nمجموع الجهود على طول الحلقة يساوي الصفر دائماً:\n$$\\sum U_{loop} = 0 \\quad \\Leftrightarrow \\quad E = U_1 + U_2 \\ (+ U_3)$$\nوهذا هو التعبير المباشر عن **انحفاظ الطاقة**.',
        en: '### A balance that is always zero\nThe total sum of voltages around a loop is always zero:\n$$\\sum U_{loop} = 0 \\quad \\Leftrightarrow \\quad E = U_1 + U_2 \\ (+ U_3)$$\nThis is the direct expression of **conservation of energy**.',
      },
      {
        fr: '### Réflexe de terrain\nDans une boucle série, le courant est **identique partout** : la plus grande résistance reçoit donc toujours la plus grande part de la tension.',
        ar: '### عادة ميدانية\nفي حلقة على التوالي، يكون التيار **متماثلاً في كل مكان**: لذلك تتلقّى المقاومة الأكبر دائماً الحصة الأكبر من الجهد.',
        en: '### Field reflex\nIn a series loop, the current is **the same everywhere**: the largest resistor therefore always receives the largest share of the voltage.',
      },
    ],
    formula: '$\\sum U_{maille} = E - U_1 - U_2 = 0 \\ \\Rightarrow \\ U_2 = E \\cdot \\dfrac{R_2}{R_1 + R_2}$',
    formulaVars: [
      { symbol: '$E$', meaning: { fr: 'Force électromotrice (pile)', ar: 'القوة الدافعة للبطارية', en: 'Electromotive force (battery)' }, unit: '$\\text{V}$' },
      { symbol: '$U_1,\\ U_2$', meaning: { fr: 'Chutes de tension aux bornes', ar: 'هبوط الجهد على المقاومات', en: 'Voltage drops across components' }, unit: '$\\text{V}$' },
      { symbol: '$I$', meaning: { fr: 'Courant unique de la maille', ar: 'التيار الوحيد في الحلقة', en: 'Single loop current' }, unit: '$\\text{mA}$' },
    ],
    examples: [
      {
        id: 'kvl-2r-loop',
        pageRef: 'Ex. 3.1',
        title: { fr: 'Maille simple à 2 résistances', ar: 'حلقة بسيطة بمقاومتين', en: 'Simple Loop with 2 Resistors' },
        summary: {
          fr: 'Pile de $9\\,\\text{V}$ avec $R_1 = 1\\,\\text{k}\\Omega$ et $R_2 = 2\\,\\text{k}\\Omega$ : observez $V_A = 6{,}00\\,\\text{V}$ et $\\sum U = 0{,}00\\,\\text{V}$.',
          ar: 'بطارية $9\\,\\text{V}$ مع $R_1 = 1\\,\\text{k}\\Omega$ و$R_2 = 2\\,\\text{k}\\Omega$: لاحظ $V_A = 6.00\\,\\text{V}$ و$\\sum U = 0.00\\,\\text{V}$.',
          en: '$9\\,\\text{V}$ battery with $R_1 = 1\\,\\text{k}\\Omega$ and $R_2 = 2\\,\\text{k}\\Omega$: observe $V_A = 6.00\\,\\text{V}$ and $\\sum U = 0.00\\,\\text{V}$.',
        },
        howItWorks: {
          fr: '1. **Le trajet.** Le courant quitte la borne $+$ de $E_1$, traverse $R_1$, passe par le nœud intermédiaire A, traverse $R_2$ et rejoint la masse ($0\\,\\text{V}$).\n2. **Un seul courant.** Il n’existe qu’un seul chemin fermé : le même courant $I = \\dfrac{E_1}{R_1 + R_2}$ parcourt les deux résistances.\n3. **Première chute.** $R_1$ provoque $U_1 = I \\cdot R_1$ : le potentiel passe de $9\\,\\text{V}$ à $V_A$.\n4. **Seconde chute.** $R_2$ consomme exactement le reste, $U_2 = V_A = I \\cdot R_2$, jusqu’à $0\\,\\text{V}$.\n\nOn vérifie bien : $E_1 - U_1 - U_2 = 0$.',
          ar: '1. **المسار.** يغادر التيار القطب $+$ لـ $E_1$، ويعبر $R_1$، ثم العقدة الوسطى A، ثم $R_2$، ويصل إلى الأرضي ($0\\,\\text{V}$).\n2. **تيار واحد.** لا يوجد إلا مسار مغلق واحد: التيار نفسه $I = \\dfrac{E_1}{R_1 + R_2}$ يمرّ في المقاومتين.\n3. **الهبوط الأول.** تُحدث $R_1$ هبوطاً $U_1 = I \\cdot R_1$: ينتقل الكمون من $9\\,\\text{V}$ إلى $V_A$.\n4. **الهبوط الثاني.** تستهلك $R_2$ الباقي تماماً، $U_2 = V_A = I \\cdot R_2$، حتى $0\\,\\text{V}$.\n\nونتحقّق فعلاً من أن: $E_1 - U_1 - U_2 = 0$.',
          en: '1. **The path.** The current leaves the $+$ terminal of $E_1$, passes through $R_1$, through the intermediate node A, through $R_2$ and reaches ground ($0\\,\\text{V}$).\n2. **A single current.** There is only one closed path: the same current $I = \\dfrac{E_1}{R_1 + R_2}$ flows through both resistors.\n3. **First drop.** $R_1$ causes $U_1 = I \\cdot R_1$: the potential goes from $9\\,\\text{V}$ to $V_A$.\n4. **Second drop.** $R_2$ uses up exactly the rest, $U_2 = V_A = I \\cdot R_2$, down to $0\\,\\text{V}$.\n\nWe do indeed check: $E_1 - U_1 - U_2 = 0$.',
        },
        components: ['9V', '1kΩ', '2kΩ'],
      },
      {
        id: 'kvl-3r-loop',
        pageRef: 'Ex. 3.2',
        title: { fr: 'Chaîne série à 3 potentiels', ar: 'سلسلة من 3 مقاومات', en: 'Series Chain with 3 Potentials' },
        summary: {
          fr: 'Trois chutes $U_1 + U_2 + U_3$ ramènent progressivement le potentiel de $V_+$ jusqu’à $0\\,\\text{V}$.',
          ar: 'ثلاثة هبوطات $U_1 + U_2 + U_3$ تُنزل الكمون تدريجياً من $V_+$ إلى $0\\,\\text{V}$.',
          en: 'Three drops $U_1 + U_2 + U_3$ gradually bring the potential down from $V_+$ to $0\\,\\text{V}$.',
        },
        howItWorks: {
          fr: 'Les trois résistances $R_1$, $R_2$ et $R_3$ forment un **escalier de tension** entre $E_1$ et la masse.\n\n1. Courant unique : $I = \\dfrac{E_1}{R_1 + R_2 + R_3}$.\n2. Après $R_1$, le nœud A descend à $V_A = E_1 - U_1$.\n3. Après $R_2$, le nœud B tombe à $V_B = V_A - U_2 = U_3$.\n4. Enfin, $R_3$ ramène le potentiel à $0\\,\\text{V}$.\n\n**À retenir** : plus une résistance est grande, plus sa « marche » de tension est haute.',
          ar: 'تشكّل المقاومات الثلاث $R_1$ و$R_2$ و$R_3$ **سُلّماً للجهد** بين $E_1$ والأرضي.\n\n1. تيار واحد: $I = \\dfrac{E_1}{R_1 + R_2 + R_3}$.\n2. بعد $R_1$، تنزل العقدة A إلى $V_A = E_1 - U_1$.\n3. بعد $R_2$، تنخفض العقدة B إلى $V_B = V_A - U_2 = U_3$.\n4. أخيراً، تُعيد $R_3$ الكمون إلى $0\\,\\text{V}$.\n\n**للتذكّر**: كلما كبرت المقاومة، ارتفعت «درجة» الجهد الخاصة بها.',
          en: 'The three resistors $R_1$, $R_2$ and $R_3$ form a **voltage staircase** between $E_1$ and ground.\n\n1. Single current: $I = \\dfrac{E_1}{R_1 + R_2 + R_3}$.\n2. After $R_1$, node A drops to $V_A = E_1 - U_1$.\n3. After $R_2$, node B falls to $V_B = V_A - U_2 = U_3$.\n4. Finally, $R_3$ brings the potential back to $0\\,\\text{V}$.\n\n**Key point**: the larger a resistor, the higher its voltage “step”.',
        },
        components: ['12V', '1kΩ', '2kΩ', '1.5kΩ'],
      },
    ],
    prediction: {
      question: {
        fr: 'Avec $E = 9\\,\\text{V}$, $R_1 = 1\\,\\text{k}\\Omega$ et $R_2 = 2\\,\\text{k}\\Omega$ en série, que mesure le voltmètre entre le nœud central A et la masse ?',
        ar: 'مع $E = 9\\,\\text{V}$ و$R_1 = 1\\,\\text{k}\\Omega$ و$R_2 = 2\\,\\text{k}\\Omega$ على التوالي، ماذا يقيس الفولتمتر بين العقدة الوسطى A والأرضي؟',
        en: 'With $E = 9\\,\\text{V}$, $R_1 = 1\\,\\text{k}\\Omega$ and $R_2 = 2\\,\\text{k}\\Omega$ in series, what does the voltmeter read between the middle node A and ground?',
      },
      options: [
        { fr: '$6{,}00\\,\\text{V}$ ($R_2$ représente $2/3$ de la résistance totale)', ar: '$6.00\\,\\text{V}$ (تمثّل $R_2$ نسبة $2/3$ من المقاومة الكلية)', en: '$6.00\\,\\text{V}$ ($R_2$ makes up $2/3$ of the total resistance)' },
        { fr: '$4{,}50\\,\\text{V}$ (la tension de la pile se partage toujours en deux parts égales)', ar: '$4.50\\,\\text{V}$ (ينقسم جهد البطارية دائماً إلى قسمين متساويين)', en: '$4.50\\,\\text{V}$ (the battery voltage always splits into two equal parts)' },
        { fr: '$3{,}00\\,\\text{V}$ (car $R_1$ laisse passer moins de courant)', ar: '$3.00\\,\\text{V}$ (لأن $R_1$ تمرّر تياراً أقل)', en: '$3.00\\,\\text{V}$ (because $R_1$ passes less current)' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : $6{,}00\\,\\text{V}$.**\n\n1. $I = \\dfrac{9\\,\\text{V}}{3\\,\\text{k}\\Omega} = 3\\,\\text{mA}$.\n2. $U_1 = 3\\,\\text{V}$ et $U_2 = 3\\,\\text{mA} \\times 2\\,\\text{k}\\Omega = 6{,}00\\,\\text{V}$.\n3. Vérification par la loi des mailles : $9 - 3 - 6 = 0\\,\\text{V}$ !',
        ar: '**الجواب: $6.00\\,\\text{V}$.**\n\n1. $I = \\dfrac{9\\,\\text{V}}{3\\,\\text{k}\\Omega} = 3\\,\\text{mA}$.\n2. $U_1 = 3\\,\\text{V}$ و$U_2 = 3\\,\\text{mA} \\times 2\\,\\text{k}\\Omega = 6.00\\,\\text{V}$.\n3. التحقّق بقانون الحلقات: $9 - 3 - 6 = 0\\,\\text{V}$!',
        en: '**Answer: $6.00\\,\\text{V}$.**\n\n1. $I = \\dfrac{9\\,\\text{V}}{3\\,\\text{k}\\Omega} = 3\\,\\text{mA}$.\n2. $U_1 = 3\\,\\text{V}$ and $U_2 = 3\\,\\text{mA} \\times 2\\,\\text{k}\\Omega = 6.00\\,\\text{V}$.\n3. Check with the loop law: $9 - 3 - 6 = 0\\,\\text{V}$!',
      },
    },
    teacherNote: {
      fr: '**À faire remarquer.** Inverser l’ordre des résistances ($R_1$ puis $R_2$, ou $R_2$ puis $R_1$) **modifie le potentiel** $V_A$. En revanche, cela ne change **ni le courant** $I$, **ni la loi** $\\sum U = 0$.',
      ar: '**يُلفت الانتباه إلى أن** تبديل ترتيب المقاومات ($R_1$ ثم $R_2$، أو $R_2$ ثم $R_1$) **يغيّر الكمون** $V_A$. لكنه لا يغيّر **لا التيار** $I$ **ولا القانون** $\\sum U = 0$.',
      en: '**Point this out.** Swapping the order of the resistors ($R_1$ then $R_2$, or $R_2$ then $R_1$) **changes the potential** $V_A$. However, it changes **neither the current** $I$ **nor the law** $\\sum U = 0$.',
    },
  },
  {
    id: 4,
    slug: 'loaded-voltage-divider',
    pageRef: 'Ch. 4 · Diviseur',
    title: {
      fr: 'Pont diviseur à vide et en charge (2 mailles)',
      ar: 'مقسّم الجهد: بين الفراغ والحمل (حلقتان)',
      en: 'Voltage Divider Unloaded and Loaded (2 Loops)',
    },
    subtitle: {
      fr: 'Pourquoi un diviseur prévu pour $4{,}5\\,\\text{V}$ s’effondre dès qu’on y branche une charge : l’effet combiné de la **loi des mailles** (KVL) et de la **loi des nœuds** (KCL).',
      ar: 'لماذا ينهار مقسّم مصمَّم لـ $4.5\\,\\text{V}$ بمجرد وصل حِمل به: الأثر المشترك لـ **قانون الحلقات** (KVL) و**قانون العقد** (KCL).',
      en: 'Why a divider designed for $4.5\\,\\text{V}$ collapses as soon as a load is connected: the combined effect of the **loop law** (KVL) and the **node law** (KCL).',
    },
    analogyTitle: {
      fr: 'La dérivation sur un château d’eau',
      ar: 'تفريع أنبوب من خزان مرتفع',
      en: 'Tapping Off a Water Tower',
    },
    analogyText: {
      fr: 'Si un robinet en aval, $R_L$, prélève de l’eau au nœud central, **tout ce débit supplémentaire doit traverser le tuyau étroit du haut**, $R_1$.\n\n- La perte de pression dans $R_1$ augmente ;\n- la pression de sortie $V_{out}$ s’effondre.',
      ar: 'إذا سحب صنبور في الأسفل، $R_L$، ماءً من العقدة الوسطى، **فعلى كل هذا التدفق الإضافي أن يمرّ عبر الأنبوب الضيّق العلوي**، $R_1$.\n\n- يزداد فقدان الضغط في $R_1$؛\n- وينهار ضغط الخرج $V_{out}$.',
      en: 'If a downstream tap, $R_L$, draws water at the middle node, **all that extra flow must pass through the narrow upper pipe**, $R_1$.\n\n- The pressure loss in $R_1$ increases;\n- the output pressure $V_{out}$ collapses.',
    },
    theory: [
      {
        fr: '### Le diviseur à vide\nÀ vide ($I_L = 0$), la loi des mailles donne la formule classique :\n$$V_{out} = E \\cdot \\dfrac{R_2}{R_1 + R_2}$$\n**Attention** : cette formule suppose qu’**aucun courant** ne sort vers une charge !',
        ar: '### المقسّم دون حِمل\nدون حِمل ($I_L = 0$)، يعطي قانون الحلقات الصيغة المعروفة:\n$$V_{out} = E \\cdot \\dfrac{R_2}{R_1 + R_2}$$\n**انتبه**: تفترض هذه الصيغة أنه **لا يخرج أي تيار** نحو حِمل!',
        en: '### The unloaded divider\nUnloaded ($I_L = 0$), the loop law gives the classic formula:\n$$V_{out} = E \\cdot \\dfrac{R_2}{R_1 + R_2}$$\n**Caution**: this formula assumes that **no current** leaves toward a load!',
      },
      {
        fr: '### Le diviseur en charge\nDès qu’une charge $R_L$ est branchée en parallèle sur $R_2$ :\n\n- la loi des nœuds impose $I_1 = I_2 + I_L$ ;\n- $R_2$ et $R_L$ forment une résistance équivalente $R_2 \\parallel R_L$, **plus petite** que $R_2$ seule.',
        ar: '### المقسّم تحت الحِمل\nبمجرد وصل حِمل $R_L$ على التوازي مع $R_2$:\n\n- يفرض قانون العقد $I_1 = I_2 + I_L$؛\n- تشكّل $R_2$ و$R_L$ مقاومة مكافئة $R_2 \\parallel R_L$، **أصغر** من $R_2$ وحدها.',
        en: '### The loaded divider\nAs soon as a load $R_L$ is connected in parallel with $R_2$:\n\n- the node law requires $I_1 = I_2 + I_L$;\n- $R_2$ and $R_L$ form an equivalent resistance $R_2 \\parallel R_L$, **smaller** than $R_2$ alone.',
      },
      {
        fr: '### Règle de conception\nPour limiter la chute de tension à moins de $10\\,\\%$, on choisit $R_2 \\leq R_L / 10$ (règle du « courant de pont 10× »). Sinon, on intercale un **étage suiveur** à transistor ou à amplificateur opérationnel.',
        ar: '### قاعدة التصميم\nلإبقاء هبوط الجهد تحت $10\\,\\%$، نختار $R_2 \\leq R_L / 10$ (قاعدة «تيار المقسّم 10×»). وإلا نُدرج **طابق تابع** بترانزستور أو بمضخّم عملياتي.',
        en: '### Design rule\nTo keep the voltage drop below $10\\,\\%$, choose $R_2 \\leq R_L / 10$ (the “10× bridge current” rule). Otherwise, insert a transistor or op-amp **follower stage**.',
      },
    ],
    formula: '$V_{out} = E \\cdot \\dfrac{R_2 \\parallel R_L}{R_1 + (R_2 \\parallel R_L)} \\quad \\text{et} \\quad I_1 = I_2 + I_L$',
    formulaVars: [
      { symbol: '$R_2 \\parallel R_L$', meaning: { fr: 'Résistance équivalente abaissée', ar: 'المكافئة السفلية على التوازي', en: 'Lowered equivalent resistance' }, unit: '$\\Omega$' },
      { symbol: '$I_L$', meaning: { fr: 'Courant prélevé par la charge', ar: 'تيار الحمل المسحوب', en: 'Current drawn by the load' }, unit: '$\\text{mA}$' },
      { symbol: '$V_{out}$', meaning: { fr: 'Tension réelle au nœud A', ar: 'الجهد الفعلي عند العقدة A', en: 'Actual voltage at node A' }, unit: '$\\text{V}$' },
    ],
    examples: [
      {
        id: 'divider-loaded',
        pageRef: 'Ex. 4.1',
        title: { fr: 'Diviseur 10 kΩ chargé par 1 kΩ', ar: 'مقسّم 10kΩ محمّل بـ 1kΩ', en: '10 kΩ Divider Loaded by 1 kΩ' },
        summary: {
          fr: 'Passez de « À vide » ($5{,}00\\,\\text{V}$) à « En charge » et observez l’effondrement brutal du potentiel.',
          ar: 'انتقل من «دون حِمل» ($5.00\\,\\text{V}$) إلى «تحت الحِمل» ولاحظ الانهيار المفاجئ للكمون.',
          en: 'Switch from “Unloaded” ($5.00\\,\\text{V}$) to “Loaded” and watch the potential collapse abruptly.',
        },
        howItWorks: {
          fr: '### À vide\n$R_1$ et $R_2$ ($10\\,\\text{k}\\Omega$ chacune) ne laissent passer que $0{,}5\\,\\text{mA}$ et fixent $V_A = E_1/2 = 5{,}00\\,\\text{V}$.\n\n### En charge\n1. On branche $R_L = 1\\,\\text{k}\\Omega$ entre le nœud A et la masse : la loi des nœuds impose $I_1 = I_2 + I_L$.\n2. Le bloc inférieur tombe à $R_2 \\parallel R_L \\approx 909\\,\\Omega$, soit **dix fois moins** que $R_1$.\n3. Presque toute la tension ($9{,}17\\,\\text{V}$) chute dans $R_1$, et la sortie s’effondre à environ $0{,}83\\,\\text{V}$.',
          ar: '### دون حِمل\nلا تمرّر $R_1$ و$R_2$ (قيمة كلٍّ منهما $10\\,\\text{k}\\Omega$) إلا $0.5\\,\\text{mA}$ وتثبّتان $V_A = E_1/2 = 5.00\\,\\text{V}$.\n\n### تحت الحِمل\n1. نصل $R_L = 1\\,\\text{k}\\Omega$ بين العقدة A والأرضي: يفرض قانون العقد $I_1 = I_2 + I_L$.\n2. تنخفض الكتلة السفلية إلى $R_2 \\parallel R_L \\approx 909\\,\\Omega$، أي **أقل بعشر مرات** من $R_1$.\n3. يهبط معظم الجهد ($9.17\\,\\text{V}$) على $R_1$، وينهار الخرج إلى نحو $0.83\\,\\text{V}$.',
          en: '### Unloaded\n$R_1$ and $R_2$ ($10\\,\\text{k}\\Omega$ each) pass only $0.5\\,\\text{mA}$ and set $V_A = E_1/2 = 5.00\\,\\text{V}$.\n\n### Loaded\n1. $R_L = 1\\,\\text{k}\\Omega$ is connected between node A and ground: the node law requires $I_1 = I_2 + I_L$.\n2. The lower block drops to $R_2 \\parallel R_L \\approx 909\\,\\Omega$, that is, **ten times less** than $R_1$.\n3. Almost all the voltage ($9.17\\,\\text{V}$) drops across $R_1$, and the output collapses to about $0.83\\,\\text{V}$.',
        },
        components: ['10V', '10kΩ', '10kΩ', 'R_L'],
      },
      {
        id: 'divider-stiff',
        pageRef: 'Ex. 4.2',
        title: { fr: 'Pont rigide (règle du 1/10)', ar: 'مقسّم صلب (قاعدة 10×)', en: 'Stiff Divider (1/10 Rule)' },
        summary: {
          fr: 'Avec $R_1 = R_2 = 220\\,\\Omega$ et $R_L = 2{,}2\\,\\text{k}\\Omega$, le pont ne fléchit presque plus.',
          ar: 'مع $R_1 = R_2 = 220\\,\\Omega$ و$R_L = 2.2\\,\\text{k}\\Omega$، لا يكاد المقسّم ينخفض.',
          en: 'With $R_1 = R_2 = 220\\,\\Omega$ and $R_L = 2.2\\,\\text{k}\\Omega$, the divider barely sags at all.',
        },
        howItWorks: {
          fr: '1. **Un pont « gourmand ».** Le courant dans le pont ($\\dfrac{10\\,\\text{V}}{440\\,\\Omega} \\approx 22{,}7\\,\\text{mA}$) est volontairement environ **10 fois supérieur** à celui prélevé par $R_L = 2{,}2\\,\\text{k}\\Omega$ (environ $2\\,\\text{mA}$).\n2. **Effet sur le bloc inférieur.** $R_2 \\parallel R_L = 220 \\parallel 2200 = 200\\,\\Omega$, une valeur très proche de $220\\,\\Omega$.\n3. **Résultat.** $V_A$ ne recule que de $5{,}00\\,\\text{V}$ à $4{,}76\\,\\text{V}$.\n\n**Contrepartie** : une dissipation thermique plus élevée dans $R_1$ et $R_2$.',
          ar: '1. **مقسّم «شَرِه».** التيار في المقسّم ($\\dfrac{10\\,\\text{V}}{440\\,\\Omega} \\approx 22.7\\,\\text{mA}$) أكبر عمداً بنحو **10 مرات** من التيار الذي تسحبه $R_L = 2.2\\,\\text{k}\\Omega$ (نحو $2\\,\\text{mA}$).\n2. **الأثر على الكتلة السفلية.** $R_2 \\parallel R_L = 220 \\parallel 2200 = 200\\,\\Omega$، وهي قيمة قريبة جداً من $220\\,\\Omega$.\n3. **النتيجة.** لا ينخفض $V_A$ إلا من $5.00\\,\\text{V}$ إلى $4.76\\,\\text{V}$.\n\n**المقابل**: تبديد حراري أكبر في $R_1$ و$R_2$.',
          en: '1. **A “hungry” divider.** The current in the divider ($\\dfrac{10\\,\\text{V}}{440\\,\\Omega} \\approx 22.7\\,\\text{mA}$) is deliberately about **10 times greater** than the current drawn by $R_L = 2.2\\,\\text{k}\\Omega$ (about $2\\,\\text{mA}$).\n2. **Effect on the lower block.** $R_2 \\parallel R_L = 220 \\parallel 2200 = 200\\,\\Omega$, a value very close to $220\\,\\Omega$.\n3. **Result.** $V_A$ only falls from $5.00\\,\\text{V}$ to $4.76\\,\\text{V}$.\n\n**Trade-off**: higher heat dissipation in $R_1$ and $R_2$.',
        },
        components: ['10V', '220Ω', '220Ω', '2.2kΩ'],
      },
    ],
    prediction: {
      question: {
        fr: 'Un pont alimenté en $10\\,\\text{V}$, avec $R_1 = R_2 = 10\\,\\text{k}\\Omega$, fournit $5{,}00\\,\\text{V}$ à vide. On y branche une charge $R_L = 1\\,\\text{k}\\Omega$ : quelle tension reste-t-il, approximativement ?',
        ar: 'مقسّم يتغذّى بـ $10\\,\\text{V}$، مع $R_1 = R_2 = 10\\,\\text{k}\\Omega$، يعطي $5.00\\,\\text{V}$ دون حِمل. نصل به حِملاً $R_L = 1\\,\\text{k}\\Omega$: كم يبقى من الجهد تقريباً؟',
        en: 'A divider supplied at $10\\,\\text{V}$, with $R_1 = R_2 = 10\\,\\text{k}\\Omega$, delivers $5.00\\,\\text{V}$ unloaded. A load $R_L = 1\\,\\text{k}\\Omega$ is connected: roughly what voltage remains?',
      },
      options: [
        { fr: 'Environ $0{,}83\\,\\text{V}$ (l’association $10\\,\\text{k}\\Omega \\parallel 1\\,\\text{k}\\Omega$ vaut $\\approx 0{,}91\\,\\text{k}\\Omega$)', ar: 'نحو $0.83\\,\\text{V}$ (التركيب $10\\,\\text{k}\\Omega \\parallel 1\\,\\text{k}\\Omega$ يساوي $\\approx 0.91\\,\\text{k}\\Omega$)', en: 'About $0.83\\,\\text{V}$ (the combination $10\\,\\text{k}\\Omega \\parallel 1\\,\\text{k}\\Omega$ is $\\approx 0.91\\,\\text{k}\\Omega$)' },
        { fr: 'Toujours $5{,}00\\,\\text{V}$, car les résistances du pont n’ont pas changé', ar: 'دائماً $5.00\\,\\text{V}$، لأن مقاومات المقسّم لم تتغيّر', en: 'Still $5.00\\,\\text{V}$, since the divider resistors have not changed' },
        { fr: '$9{,}10\\,\\text{V}$, car le courant total a augmenté', ar: '$9.10\\,\\text{V}$، لأن التيار الكلي ازداد', en: '$9.10\\,\\text{V}$, since the total current has increased' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : environ $0{,}83\\,\\text{V}$.**\n\n1. $10\\,\\text{k}\\Omega$ en parallèle avec $1\\,\\text{k}\\Omega$ donne $909\\,\\Omega$.\n2. Le diviseur devient : $\\dfrac{0{,}91}{10{,}91} \\approx 8{,}3\\,\\%$.\n3. Soit $10\\,\\text{V} \\times 8{,}3\\,\\% \\approx 0{,}83\\,\\text{V}$ !',
        ar: '**الجواب: نحو $0.83\\,\\text{V}$.**\n\n1. $10\\,\\text{k}\\Omega$ على التوازي مع $1\\,\\text{k}\\Omega$ تعطي $909\\,\\Omega$.\n2. تصبح نسبة المقسّم: $\\dfrac{0.91}{10.91} \\approx 8.3\\,\\%$.\n3. أي $10\\,\\text{V} \\times 8.3\\,\\% \\approx 0.83\\,\\text{V}$!',
        en: '**Answer: about $0.83\\,\\text{V}$.**\n\n1. $10\\,\\text{k}\\Omega$ in parallel with $1\\,\\text{k}\\Omega$ gives $909\\,\\Omega$.\n2. The divider ratio becomes: $\\dfrac{0.91}{10.91} \\approx 8.3\\,\\%$.\n3. That is $10\\,\\text{V} \\times 8.3\\,\\% \\approx 0.83\\,\\text{V}$!',
      },
    },
    teacherNote: {
      fr: '**Démonstration parlante.** C’est exactement pour cette raison qu’on n’alimente **jamais** un moteur ou un Arduino $5\\,\\text{V}$ à partir d’une batterie $12\\,\\text{V}$ avec un simple pont diviseur.',
      ar: '**عرض بليغ.** لهذا السبب بالضبط **لا نغذّي أبداً** محركاً أو Arduino بـ $5\\,\\text{V}$ من بطارية $12\\,\\text{V}$ بواسطة مقسّم جهد بسيط.',
      en: '**A telling demonstration.** This is exactly why you **never** power a motor or a $5\\,\\text{V}$ Arduino from a $12\\,\\text{V}$ battery through a simple voltage divider.',
    },
  },
  {
    id: 5,
    slug: 'dual-sources-kvl',
    pageRef: 'Ch. 5 · Signes',
    title: {
      fr: 'Sens des flèches : deux sources dans une maille',
      ar: 'إشارات الجهد ومصدران في حلقة واحدة',
      en: 'Arrow Directions: Two Sources in One Loop',
    },
    subtitle: {
      fr: 'Quand deux générateurs **s’entraident ou s’opposent** dans la même boucle : maîtriser la somme algébrique sans jamais se tromper de signe.',
      ar: 'عندما **يتعاضد مولّدان أو يتعاكسان** في الحلقة نفسها: أتقِن الجمع الجبري دون أن تخطئ في الإشارة أبداً.',
      en: 'When two sources **help or oppose each other** in the same loop: master the algebraic sum without ever getting a sign wrong.',
    },
    analogyTitle: {
      fr: 'Deux cyclistes sur une piste fermée',
      ar: 'مضختان في أنبوب مغلق واحد',
      en: 'Two Cyclists on a Closed Track',
    },
    analogyText: {
      fr: '- Si deux pompes poussent **dans le même sens**, leurs hauteurs s’additionnent : $E_1 + E_2$.\n- Si elles **se font face**, c’est la différence $E_1 - E_2$ qui décide à la fois de la **valeur** et du **sens réel** de circulation !',
      ar: '- إذا دفعت مضختان **في الاتجاه نفسه**، يُجمع ارتفاعاهما: $E_1 + E_2$.\n- وإذا **تواجهتا**، فالفرق $E_1 - E_2$ هو الذي يحدّد **القيمة** و**الاتجاه الحقيقي** للجريان معاً!',
      en: '- If two pumps push **in the same direction**, their heads add up: $E_1 + E_2$.\n- If they **face each other**, the difference $E_1 - E_2$ decides both the **magnitude** and the **actual direction** of flow!',
    },
    theory: [
      {
        fr: '### Une méthode infaillible\n1. Choisissez un sens de parcours **arbitraire** (par exemple le sens horaire).\n2. Pile traversée du $-$ vers le $+$ : comptez $+E$.\n3. Pile traversée du $+$ vers le $-$ : comptez $-E$.',
        ar: '### طريقة لا تخطئ\n1. اختر اتجاه دوران **اعتباطياً** (مع عقارب الساعة مثلاً).\n2. بطارية نعبرها من $-$ إلى $+$: احسب $+E$.\n3. بطارية نعبرها من $+$ إلى $-$: احسب $-E$.',
        en: '### A foolproof method\n1. Choose an **arbitrary** direction of travel (for example clockwise).\n2. Battery crossed from $-$ to $+$: count $+E$.\n3. Battery crossed from $+$ to $-$: count $-E$.',
      },
      {
        fr: '### Un courant négatif n’est pas une erreur\nSi votre calcul donne un courant $I$ **négatif**, inutile de tout recommencer ! Cela signifie simplement que le courant réel circule **en sens inverse** de la flèche choisie au départ.',
        ar: '### التيار السالب ليس خطأً\nإذا أعطاك الحساب تياراً $I$ **سالباً**، فلا داعي لإعادة كل شيء! هذا يعني ببساطة أن التيار الحقيقي يسري **عكس** السهم الذي اخترته في البداية.',
        en: '### A negative current is not a mistake\nIf your calculation gives a **negative** current $I$, there is no need to start over! It simply means that the actual current flows **opposite** to the arrow chosen at the start.',
      },
      {
        fr: '### Application réelle\nUn chargeur de $14{,}2\\,\\text{V}$ branché **en opposition** sur une batterie de $12\\,\\text{V}$ impose un courant de recharge :\n$$I = \\dfrac{14{,}2 - 12}{R}$$',
        ar: '### تطبيق واقعي\nشاحن $14.2\\,\\text{V}$ موصول **بالتعاكس** مع بطارية $12\\,\\text{V}$ يفرض تيار شحن:\n$$I = \\dfrac{14.2 - 12}{R}$$',
        en: '### Real-world application\nA $14.2\\,\\text{V}$ charger connected **in opposition** to a $12\\,\\text{V}$ battery drives a charging current:\n$$I = \\dfrac{14.2 - 12}{R}$$',
      },
    ],
    formula: '$+E_1 - I R_1 - I R_2 \\pm E_2 = 0 \\ \\Rightarrow \\ I = \\dfrac{E_1 \\pm E_2}{R_1 + R_2}$',
    formulaVars: [
      { symbol: '$E_1,\\ E_2$', meaning: { fr: 'Deux sources dans la maille', ar: 'مصدران داخل الحلقة', en: 'Two sources in the loop' }, unit: '$\\text{V}$' },
      { symbol: '$\\pm E_2$', meaning: { fr: '$+E_2$ en série additive, $-E_2$ en opposition', ar: '$+E_2$ عند التعاضد على التوالي، و$-E_2$ عند التعاكس', en: '$+E_2$ when series-aiding, $-E_2$ when opposing' }, unit: '$\\text{V}$' },
      { symbol: '$I$', meaning: { fr: 'Courant algébrique (signé)', ar: 'التيار الجبري مع إشارته', en: 'Algebraic (signed) current' }, unit: '$\\text{mA}$' },
    ],
    examples: [
      {
        id: 'dual-opposing',
        pageRef: 'Ex. 5.1',
        title: { fr: 'Batterie en charge (opposition)', ar: 'شحن بطارية (مصدران متعاكسان)', en: 'Battery Being Charged (Opposition)' },
        summary: {
          fr: '$E_1 = 12\\,\\text{V}$ s’oppose à $E_2$ : montez $E_2$ au-dessus de $E_1$ pour voir le courant s’inverser en direct.',
          ar: '$E_1 = 12\\,\\text{V}$ تعاكس $E_2$: ارفع $E_2$ فوق $E_1$ لترى التيار ينعكس مباشرةً.',
          en: '$E_1 = 12\\,\\text{V}$ opposes $E_2$: raise $E_2$ above $E_1$ to see the current reverse live.',
        },
        howItWorks: {
          fr: '1. **Montage.** Les bornes positives de $E_1$ et $E_2$ se font face, à travers les résistances $R_1$ et $R_2$ en série.\n2. **Tension motrice nette.** Elle vaut $\\Delta E = E_1 - E_2$.\n3. **Si $E_1 > E_2$** : $E_1$ fait entrer un courant positif par la borne $+$ de $E_2$, ce qui la **recharge**.\n4. **Si $E_2 > E_1$** : $\\Delta E$ devient négatif et le courant **s’inverse** aussitôt, circulant de $E_2$ vers $E_1$.',
          ar: '1. **التركيب.** يتواجه القطبان الموجبان لـ $E_1$ و$E_2$، عبر المقاومتين $R_1$ و$R_2$ على التوالي.\n2. **الجهد الدافع الصافي.** يساوي $\\Delta E = E_1 - E_2$.\n3. **إذا كان $E_1 > E_2$**: تُدخل $E_1$ تياراً موجباً عبر القطب $+$ لـ $E_2$، فـ**تشحنها**.\n4. **إذا كان $E_2 > E_1$**: يصبح $\\Delta E$ سالباً و**ينعكس** التيار فوراً، ليسري من $E_2$ نحو $E_1$.',
          en: '1. **Circuit.** The positive terminals of $E_1$ and $E_2$ face each other, through resistors $R_1$ and $R_2$ in series.\n2. **Net driving voltage.** It equals $\\Delta E = E_1 - E_2$.\n3. **If $E_1 > E_2$**: $E_1$ drives a positive current into the $+$ terminal of $E_2$, which **charges** it.\n4. **If $E_2 > E_1$**: $\\Delta E$ becomes negative and the current **reverses** at once, flowing from $E_2$ toward $E_1$.',
        },
        components: ['E₁', 'E₂', '470Ω', '470Ω'],
      },
      {
        id: 'dual-aiding',
        pageRef: 'Ex. 5.2',
        title: { fr: 'Piles en série additive (+)', ar: 'بطاريتان متعاضدتان على التوالي (+)', en: 'Series-Aiding Batteries (+)' },
        summary: {
          fr: 'Les deux tensions s’additionnent ($E_1 + E_2$), car elles agissent dans le même sens autour de la maille.',
          ar: 'يُجمع الجهدان ($E_1 + E_2$)، لأنهما يعملان في الاتجاه نفسه حول الحلقة.',
          en: 'The two voltages add up ($E_1 + E_2$), because they act in the same direction around the loop.',
        },
        howItWorks: {
          fr: 'Ici, $E_2$ est orientée dans le même sens horaire que $E_1$ (du $-$ vers le $+$).\n\n- En parcourant la maille, les deux sources **additionnent leurs efforts** : $E_{tot} = E_1 + E_2$.\n- Le courant vaut donc $I = \\dfrac{E_1 + E_2}{R_1 + R_2}$.\n\nC’est exactement le principe de la lampe torche, où l’on place deux piles bout à bout pour additionner leurs tensions.',
          ar: 'هنا تكون $E_2$ موجّهة في اتجاه عقارب الساعة نفسه الذي تتّجه فيه $E_1$ (من $-$ إلى $+$).\n\n- عند الدوران في الحلقة، **يجمع** المصدران **جهديهما**: $E_{tot} = E_1 + E_2$.\n- لذلك يكون التيار $I = \\dfrac{E_1 + E_2}{R_1 + R_2}$.\n\nوهذا تماماً مبدأ المصباح اليدوي، حيث توضع بطاريتان طرفاً لطرف لجمع جهديهما.',
          en: 'Here, $E_2$ is oriented in the same clockwise direction as $E_1$ (from $-$ to $+$).\n\n- Going around the loop, the two sources **combine their efforts**: $E_{tot} = E_1 + E_2$.\n- The current is therefore $I = \\dfrac{E_1 + E_2}{R_1 + R_2}$.\n\nThis is exactly the principle of a torch, where two batteries are placed end to end to add their voltages.',
        },
        components: ['9V', '4.5V', '1kΩ', '1kΩ'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans une même maille, $E_1 = 9\\,\\text{V}$ et $E_2 = 12\\,\\text{V}$ sont montées « $+$ face à $+$ » (en opposition), avec $R_{tot} = 1\\,\\text{k}\\Omega$. Que vaut le courant ?',
        ar: 'في الحلقة نفسها، $E_1 = 9\\,\\text{V}$ و$E_2 = 12\\,\\text{V}$ موصولتان «$+$ مقابل $+$» (بالتعاكس)، مع $R_{tot} = 1\\,\\text{k}\\Omega$. ما قيمة التيار؟',
        en: 'In the same loop, $E_1 = 9\\,\\text{V}$ and $E_2 = 12\\,\\text{V}$ are connected “$+$ facing $+$” (in opposition), with $R_{tot} = 1\\,\\text{k}\\Omega$. What is the current?',
      },
      options: [
        { fr: '$3{,}0\\,\\text{mA}$, poussés par $E_2$ vers $E_1$', ar: '$3.0\\,\\text{mA}$، تدفعه $E_2$ نحو $E_1$', en: '$3.0\\,\\text{mA}$, driven by $E_2$ toward $E_1$' },
        { fr: '$21{,}0\\,\\text{mA}$, car les deux piles s’additionnent', ar: '$21.0\\,\\text{mA}$، لأن البطاريتين تُجمعان', en: '$21.0\\,\\text{mA}$, because the two batteries add up' },
        { fr: '$0\\,\\text{mA}$, car les deux pôles $+$ se bloquent mutuellement', ar: '$0\\,\\text{mA}$، لأن القطبين $+$ يتعادلان', en: '$0\\,\\text{mA}$, because the two $+$ terminals block each other' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : $3{,}0\\,\\text{mA}$ poussés par $E_2$.** Somme algébrique dans le sens horaire :\n$$+9 - 12 - I \\cdot 1\\,\\text{k}\\Omega = 0 \\ \\Rightarrow \\ I = -3\\,\\text{mA}$$\nLe signe « $-$ » indique un courant de $3\\,\\text{mA}$ dans le sens **anti-horaire**, imposé par $E_2$.',
        ar: '**الجواب: $3.0\\,\\text{mA}$ تدفعه $E_2$.** الجمع الجبري في اتجاه عقارب الساعة:\n$$+9 - 12 - I \\cdot 1\\,\\text{k}\\Omega = 0 \\ \\Rightarrow \\ I = -3\\,\\text{mA}$$\nتدلّ الإشارة «$-$» على تيار $3\\,\\text{mA}$ في الاتجاه **المعاكس لعقارب الساعة**، تفرضه $E_2$.',
        en: '**Answer: $3.0\\,\\text{mA}$ driven by $E_2$.** Algebraic sum in the clockwise direction:\n$$+9 - 12 - I \\cdot 1\\,\\text{k}\\Omega = 0 \\ \\Rightarrow \\ I = -3\\,\\text{mA}$$\nThe “$-$” sign indicates a $3\\,\\text{mA}$ current in the **anticlockwise** direction, imposed by $E_2$.',
      },
    },
    teacherNote: {
      fr: '**Message clé.** Un signe négatif n’est **jamais une faute de calcul** : c’est une information physique précieuse, qui indique le sens réel du courant.',
      ar: '**رسالة أساسية.** الإشارة السالبة **ليست أبداً خطأً حسابياً**: إنها معلومة فيزيائية ثمينة تدلّ على الاتجاه الحقيقي للتيار.',
      en: '**Key message.** A negative sign is **never a calculation error**: it is valuable physical information that tells you the actual direction of the current.',
    },
  },
  {
    id: 6,
    slug: 'kcl-node-junction',
    pageRef: 'Ch. 6 · KCL',
    title: {
      fr: 'La loi des nœuds (KCL) : conservation du courant',
      ar: 'قانون كيرشوف للعقد (KCL): حفظ التيار الكهربائي',
      en: 'The Node Law (KCL): Conservation of Current',
    },
    subtitle: {
      fr: 'Tout le courant qui entre dans une jonction doit en ressortir à l’identique : **aucune charge ne s’y accumule jamais**.',
      ar: 'كل التيار الذي يدخل الوصلة يجب أن يخرج منها كما هو: **لا تتراكم فيها أي شحنة أبداً**.',
      en: 'All the current entering a junction must leave it unchanged: **no charge ever accumulates there**.',
    },
    analogyTitle: {
      fr: 'Le raccord de plomberie en T ou en étoile',
      ar: 'وصلة أنابيب المياه المتفرّعة (حرف T)',
      en: 'The T or Star Plumbing Fitting',
    },
    analogyText: {
      fr: 'Si $15\\,\\text{L/min}$ arrivent dans un raccord en laiton et que le tuyau de gauche emporte $10\\,\\text{L/min}$, le tuyau de droite emporte **obligatoirement** $5\\,\\text{L/min}$.\n\nDe même, chaque branche en parallèle voit la même pression $E$, et les débits s’additionnent.',
      ar: 'إذا وصل $15\\,\\text{L/min}$ إلى وصلة نحاسية وحمل الأنبوب الأيسر $10\\,\\text{L/min}$، فإن الأنبوب الأيمن يحمل **حتماً** $5\\,\\text{L/min}$.\n\nوبالمثل، يرى كل فرع متوازٍ الضغط نفسه $E$، وتُجمع التدفقات.',
      en: 'If $15\\,\\text{L/min}$ arrive at a brass fitting and the left pipe carries away $10\\,\\text{L/min}$, the right pipe **necessarily** carries away $5\\,\\text{L/min}$.\n\nLikewise, each parallel branch sees the same pressure $E$, and the flows add up.',
    },
    theory: [
      {
        fr: '### Définition d’un nœud\nUn **nœud** est un point de jonction reliant **au moins trois fils**. La loi des nœuds affirme :\n$$\\sum I_{entrants} = \\sum I_{sortants} \\quad \\Leftrightarrow \\quad \\sum I_{nœud} = 0$$\n[Schéma à insérer : nœud A relié à quatre fils ; $I_1$ et $I_2$ fléchés vers le nœud, $I_3$ et $I_4$ fléchés en s’éloignant ; légende $I_1 + I_2 = I_3 + I_4$.]',
        ar: '### تعريف العقدة\n**العقدة** نقطة تقاطع تربط **ثلاثة أسلاك على الأقل**. وينصّ قانون العقد على:\n$$\\sum I_{in} = \\sum I_{out} \\quad \\Leftrightarrow \\quad \\sum I_{node} = 0$$\n[مخطط للإدراج : العقدة A موصولة بأربعة أسلاك؛ $I_1$ و$I_2$ بسهمين نحو العقدة، و$I_3$ و$I_4$ بسهمين مبتعدين عنها؛ مع التعليق $I_1 + I_2 = I_3 + I_4$.]',
        en: '### Definition of a node\nA **node** is a junction point connecting **at least three wires**. The node law states:\n$$\\sum I_{in} = \\sum I_{out} \\quad \\Leftrightarrow \\quad \\sum I_{node} = 0$$\n[Diagram to insert: node A connected to four wires; $I_1$ and $I_2$ arrowed toward the node, $I_3$ and $I_4$ arrowed away from it; caption $I_1 + I_2 = I_3 + I_4$.]',
      },
      {
        fr: '### Branches en parallèle sous la tension $E$\nPlus une branche a une **faible résistance** $R$, plus elle laisse passer de courant : $I_k = E / R_k$. La résistance équivalente totale reste toujours inférieure à celle de la plus petite branche.',
        ar: '### فروع متوازية تحت الجهد $E$\nكلما كانت **مقاومة** الفرع $R$ **أصغر**، مرّر تياراً أكبر: $I_k = E / R_k$. وتبقى المقاومة المكافئة الكلية دائماً أصغر من مقاومة أصغر فرع.',
        en: '### Parallel branches at voltage $E$\nThe **lower the resistance** $R$ of a branch, the more current it passes: $I_k = E / R_k$. The total equivalent resistance always stays below that of the smallest branch.',
      },
      {
        fr: '### Conséquence pratique\nOuvrir (couper) une branche parallèle ramène son courant à $0\\,\\text{mA}$. En revanche, cela ne modifie **ni la tension** $E$, **ni les courants** des autres branches.',
        ar: '### نتيجة عملية\nفتح (قطع) فرع متوازٍ يُرجع تياره إلى $0\\,\\text{mA}$. لكنه لا يغيّر **لا الجهد** $E$ **ولا تيارات** الفروع الأخرى.',
        en: '### Practical consequence\nOpening (cutting) a parallel branch brings its current to $0\\,\\text{mA}$. However, it changes **neither the voltage** $E$ **nor the currents** in the other branches.',
      },
    ],
    formula: '$\\sum I_{entrants} = \\sum I_{sortants} \\ \\Rightarrow \\ I_{tot} = \\dfrac{E}{R_1} + \\dfrac{E}{R_2} \\left(+ \\dfrac{E}{R_3}\\right)$',
    formulaVars: [
      { symbol: '$I_{tot}$', meaning: { fr: 'Courant fourni par la pile au nœud A', ar: 'التيار الكلي القادم من البطارية إلى العقدة A', en: 'Current supplied by the battery at node A' }, unit: '$\\text{mA}$' },
      { symbol: '$I_1,\\ I_2,\\ I_3$', meaning: { fr: 'Courants sortants, dans chaque branche', ar: 'التيارات الخارجة عبر كل فرع', en: 'Outgoing currents, in each branch' }, unit: '$\\text{mA}$' },
    ],
    examples: [
      {
        id: 'kcl-2-branches',
        pageRef: 'Ex. 6.1',
        title: { fr: 'Nœud à 2 branches (1 kΩ // 2 kΩ)', ar: 'عقدة بفرعين على التوازي (1 kΩ // 2 kΩ)', en: 'Node with 2 Branches (1 kΩ // 2 kΩ)' },
        summary: {
          fr: '$I_1 = 9\\,\\text{mA}$ et $I_2 = 4{,}5\\,\\text{mA}$ se rejoignent au retour pour redonner exactement $13{,}5\\,\\text{mA}$.',
          ar: 'يلتقي $I_1 = 9\\,\\text{mA}$ و$I_2 = 4.5\\,\\text{mA}$ في طريق العودة ليعطيا من جديد $13.5\\,\\text{mA}$ تماماً.',
          en: '$I_1 = 9\\,\\text{mA}$ and $I_2 = 4.5\\,\\text{mA}$ merge on the return path to give exactly $13.5\\,\\text{mA}$ again.',
        },
        howItWorks: {
          fr: '1. **Même tension.** La pile $E_1$ maintient le bus supérieur (nœud A) à la même tension pour les deux résistances en parallèle.\n2. **Courants indépendants.** La branche $R_1$ tire $I_1 = E_1 / R_1$ et la branche $R_2$ tire $I_2 = E_1 / R_2$, de manière totalement indépendante.\n3. **Loi des nœuds.** Au nœud d’entrée comme au nœud de retour (masse), la somme des courants vaut exactement $I_{tot} = I_1 + I_2$.',
          ar: '1. **الجهد نفسه.** تحافظ البطارية $E_1$ على الناقل العلوي (العقدة A) عند الجهد نفسه للمقاومتين المتوازيتين.\n2. **تيارات مستقلة.** يسحب الفرع $R_1$ التيار $I_1 = E_1 / R_1$ ويسحب الفرع $R_2$ التيار $I_2 = E_1 / R_2$، باستقلال تام.\n3. **قانون العقد.** عند عقدة الدخول كما عند عقدة العودة (الأرضي)، مجموع التيارات يساوي تماماً $I_{tot} = I_1 + I_2$.',
          en: '1. **Same voltage.** Battery $E_1$ holds the upper bus (node A) at the same voltage for both parallel resistors.\n2. **Independent currents.** Branch $R_1$ draws $I_1 = E_1 / R_1$ and branch $R_2$ draws $I_2 = E_1 / R_2$, completely independently.\n3. **Node law.** At the input node as at the return node (ground), the sum of the currents is exactly $I_{tot} = I_1 + I_2$.',
        },
        components: ['9V', '1kΩ', '2kΩ'],
      },
      {
        id: 'kcl-3-branches',
        pageRef: 'Ex. 6.2',
        title: { fr: 'Bus d’alimentation à 3 branches', ar: 'ناقل تغذية بـ 3 فروع متوازية', en: '3-Branch Supply Bus' },
        summary: {
          fr: 'Trois charges indépendantes sous $9\\,\\text{V}$ : observez $\\sum I = I_1 + I_2 + I_3$.',
          ar: 'ثلاثة أحمال مستقلة تحت $9\\,\\text{V}$: لاحظ $\\sum I = I_1 + I_2 + I_3$.',
          en: 'Three independent loads at $9\\,\\text{V}$: observe $\\sum I = I_1 + I_2 + I_3$.',
        },
        howItWorks: {
          fr: 'Trois résistances $R_1$, $R_2$ et $R_3$ sont branchées en parallèle entre le rail positif $V_A = E_1$ et la masse.\n\n- **Ajouter la 3ᵉ branche** abaisse la résistance équivalente et augmente le courant total fourni par la source : $I_{tot} = I_1 + I_2 + I_3$.\n- **Les branches voisines** ne sont pas affectées : $I_1$ et $I_2$ restent rigoureusement inchangés.',
          ar: 'ثلاث مقاومات $R_1$ و$R_2$ و$R_3$ موصولة على التوازي بين الخط الموجب $V_A = E_1$ والأرضي.\n\n- **إضافة الفرع الثالث** تخفّض المقاومة المكافئة وتزيد التيار الكلي الذي يقدّمه المصدر: $I_{tot} = I_1 + I_2 + I_3$.\n- **الفروع المجاورة** لا تتأثر: يبقى $I_1$ و$I_2$ دون أي تغيير.',
          en: 'Three resistors $R_1$, $R_2$ and $R_3$ are connected in parallel between the positive rail $V_A = E_1$ and ground.\n\n- **Adding the 3rd branch** lowers the equivalent resistance and increases the total current supplied by the source: $I_{tot} = I_1 + I_2 + I_3$.\n- **The neighbouring branches** are not affected: $I_1$ and $I_2$ stay strictly unchanged.',
        },
        components: ['9V', '1kΩ', '2kΩ', '1.5kΩ'],
      },
    ],
    prediction: {
      question: {
        fr: 'Sur une batterie de $12\\,\\text{V}$, la branche 1 tire $20\\,\\text{mA}$, la branche 2 tire $40\\,\\text{mA}$ et la branche 3 est débranchée ($0\\,\\text{mA}$). Que mesure l’ampèremètre principal ?',
        ar: 'على بطارية $12\\,\\text{V}$، يسحب الفرع 1 تياراً $20\\,\\text{mA}$، ويسحب الفرع 2 تياراً $40\\,\\text{mA}$، والفرع 3 مفصول ($0\\,\\text{mA}$). ماذا يقيس الأمبيرمتر الرئيسي؟',
        en: 'On a $12\\,\\text{V}$ battery, branch 1 draws $20\\,\\text{mA}$, branch 2 draws $40\\,\\text{mA}$ and branch 3 is disconnected ($0\\,\\text{mA}$). What does the main ammeter read?',
      },
      options: [
        { fr: '$60\\,\\text{mA}$ ($I_{tot} = 20 + 40 + 0\\,\\text{mA}$)', ar: '$60\\,\\text{mA}$ ($I_{tot} = 20 + 40 + 0\\,\\text{mA}$)', en: '$60\\,\\text{mA}$ ($I_{tot} = 20 + 40 + 0\\,\\text{mA}$)' },
        { fr: '$20\\,\\text{mA}$ (le courant prend toujours le chemin le plus court)', ar: '$20\\,\\text{mA}$ (يسلك التيار دائماً أقصر طريق)', en: '$20\\,\\text{mA}$ (current always takes the shortest path)' },
        { fr: '$0\\,\\text{mA}$, car la branche 3 est ouverte', ar: '$0\\,\\text{mA}$، لأن الفرع 3 مفتوح', en: '$0\\,\\text{mA}$, because branch 3 is open' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : $60\\,\\text{mA}$.** Chaque branche fermée sous $12\\,\\text{V}$ conduit indépendamment. D’après la loi des nœuds, la batterie fournit la somme : $20 + 40 = 60\\,\\text{mA}$.',
        ar: '**الجواب: $60\\,\\text{mA}$.** كل فرع مغلق تحت $12\\,\\text{V}$ يوصل باستقلال. ووفق قانون العقد، تقدّم البطارية المجموع: $20 + 40 = 60\\,\\text{mA}$.',
        en: '**Answer: $60\\,\\text{mA}$.** Each closed branch at $12\\,\\text{V}$ conducts independently. By the node law, the battery supplies the sum: $20 + 40 = 60\\,\\text{mA}$.',
      },
    },
    teacherNote: {
      fr: '**Conseil.** Utilisez le bouton « Couper une branche » : il montre concrètement que les branches parallèles **restent indépendantes**, alors qu’une coupure bloque **tout** un circuit série.',
      ar: '**نصيحة.** استعمل زرّ «قطع فرع»: فهو يبيّن عملياً أن الفروع المتوازية **تبقى مستقلة**، بينما يوقف القطع دارة التوالي **كلها**.',
      en: '**Tip.** Use the “Cut a branch” button: it shows concretely that parallel branches **stay independent**, whereas a break stops an **entire** series circuit.',
    },
  },
  {
    id: 7,
    slug: 'leds-kvl-parallel-trap',
    pageRef: 'Ch. 7 · LEDs',
    title: {
      fr: 'Mailles non linéaires : LEDs et piège du parallèle',
      ar: 'الحلقات غير الخطية: مصابيح LED وفخ التوازي',
      en: 'Non-Linear Loops: LEDs and the Parallel Trap',
    },
    subtitle: {
      fr: 'Dimensionner la résistance d’une LED grâce à la loi des mailles, et comprendre pourquoi deux LEDs différentes en parallèle **se cannibalisent**.',
      ar: 'احسب مقاومة LED بقانون الحلقات، وافهم لماذا **يلتهم** مصباحا LED مختلفان على التوازي **أحدهما الآخر**.',
      en: 'Size an LED’s resistor using the loop law, and understand why two different LEDs in parallel **cannibalise each other**.',
    },
    analogyTitle: {
      fr: 'Deux clapets tarés à des pressions différentes',
      ar: 'صمّامان يفتحان عند ضغطين مختلفين',
      en: 'Two Valves Set to Different Pressures',
    },
    analogyText: {
      fr: 'Une LED rouge s’ouvre dès $1{,}9\\,\\text{m}$ de pression, tandis qu’une LED bleue en exige $3{,}1\\,\\text{m}$.\n\nPlacées côte à côte sur le même tuyau, la rouge s’ouvre la première et **plafonne la pression** à $1{,}9\\,\\text{m}$ : la bleue reste fermée pour toujours !',
      ar: 'يفتح LED أحمر ابتداءً من ضغط $1.9\\,\\text{m}$، بينما يتطلّب LED أزرق $3.1\\,\\text{m}$.\n\nعند وضعهما جنباً إلى جنب على الأنبوب نفسه، يفتح الأحمر أولاً و**يحدّ الضغط** عند $1.9\\,\\text{m}$: فيبقى الأزرق مغلقاً إلى الأبد!',
      en: 'A red LED opens at $1.9\\,\\text{m}$ of pressure, while a blue LED requires $3.1\\,\\text{m}$.\n\nPlaced side by side on the same pipe, the red one opens first and **caps the pressure** at $1.9\\,\\text{m}$: the blue one stays closed forever!',
    },
    theory: [
      {
        fr: '### Maille comportant une LED\nLa diode impose sa **tension de seuil** $V_F$ (environ $1{,}9\\,\\text{V}$ pour une rouge, $3{,}1\\,\\text{V}$ pour une bleue ou une blanche). D’après la loi des mailles, la résistance reçoit **exactement le reste** :\n$$U_R = E - V_F$$',
        ar: '### حلقة تحتوي على LED\nيفرض الدايود **جهد عتبته** $V_F$ (نحو $1.9\\,\\text{V}$ للأحمر، و$3.1\\,\\text{V}$ للأزرق أو الأبيض). ووفق قانون الحلقات، تتلقّى المقاومة **الباقي تماماً**:\n$$U_R = E - V_F$$',
        en: '### A loop containing an LED\nThe diode imposes its **forward voltage** $V_F$ (about $1.9\\,\\text{V}$ for red, $3.1\\,\\text{V}$ for blue or white). By the loop law, the resistor receives **exactly the rest**:\n$$U_R = E - V_F$$',
      },
      {
        fr: '### Le piège du parallèle\nSi deux LEDs différentes partagent **une seule résistance** en parallèle, celle qui a le **plus petit seuil** $V_F$ fixe la tension du nœud $V_A$.\n\n- Elle absorbe alors $100\\,\\%$ du courant (avec un risque de destruction) ;\n- elle **empêche l’autre** de s’allumer.',
        ar: '### فخّ التوازي\nإذا تقاسم مصباحا LED مختلفان **مقاومة واحدة** على التوازي، فإن صاحب **العتبة الأصغر** $V_F$ هو الذي يحدّد جهد العقدة $V_A$.\n\n- فيمتصّ عندئذ $100\\,\\%$ من التيار (مع خطر التلف)؛\n- و**يمنع الآخر** من الإضاءة.',
        en: '### The parallel trap\nIf two different LEDs share **a single resistor** in parallel, the one with the **lower threshold** $V_F$ sets the node voltage $V_A$.\n\n- It then takes $100\\,\\%$ of the current (with a risk of destruction);\n- it **prevents the other** from lighting.',
      },
      {
        fr: '### La bonne solution\n- Prévoir **une résistance par branche** parallèle, afin de former deux mailles indépendantes ;\n- ou câbler les LEDs **en série**, à condition que $E > V_{F1} + V_{F2}$.',
        ar: '### الحل الصحيح\n- خصّص **مقاومة لكل فرع** متوازٍ، لتكوين حلقتين مستقلتين؛\n- أو صِل المصابيح **على التوالي**، بشرط أن يكون $E > V_{F1} + V_{F2}$.',
        en: '### The right solution\n- Provide **one resistor per parallel branch**, so as to form two independent loops;\n- or wire the LEDs **in series**, provided that $E > V_{F1} + V_{F2}$.',
      },
    ],
    formula: '$R = \\dfrac{E - \\sum V_F}{I_{LED}}$',
    formulaVars: [
      { symbol: '$V_F$', meaning: { fr: 'Tension de seuil de la LED', ar: 'جهد العتبة الأمامي للـ LED', en: 'LED forward voltage' }, unit: '$\\text{V}$' },
      { symbol: '$E - \\sum V_F$', meaning: { fr: 'Tension restant aux bornes de $R$', ar: 'الجهد المتبقّي على طرفي $R$', en: 'Voltage remaining across $R$' }, unit: '$\\text{V}$' },
      { symbol: '$I_{LED}$', meaning: { fr: 'Courant visé (ex. $10$ à $20\\,\\text{mA}$)', ar: 'التيار المستهدف (مثلاً $10$ إلى $20\\,\\text{mA}$)', en: 'Target current (e.g. $10$ to $20\\,\\text{mA}$)' }, unit: '$\\text{mA}$' },
    ],
    examples: [
      {
        id: 'led-parallel-trap',
        pageRef: 'Ex. 7.1',
        title: { fr: 'Piège : rouge (1,9 V) // bleue (3,1 V)', ar: 'فخ التوازي: أحمر (1.9 V) // أزرق (3.1 V)', en: 'Trap: Red (1.9 V) // Blue (3.1 V)' },
        summary: {
          fr: 'Une seule résistance pour deux LEDs : la rouge brille à pleine puissance, la bleue reste éteinte.',
          ar: 'مقاومة واحدة لمصباحين: يضيء الأحمر بكامل قدرته، ويبقى الأزرق مطفأً.',
          en: 'A single resistor for two LEDs: the red one shines at full power, the blue one stays dark.',
        },
        howItWorks: {
          fr: '### Mode piège (une seule résistance $R_1$ partagée)\n1. La LED rouge commence à conduire dès que $V_A$ atteint $1{,}9\\,\\text{V}$, et **bloque ce nœud** à $1{,}9\\,\\text{V}$.\n2. La LED bleue exige au moins $3{,}1\\,\\text{V}$ : aucun courant ne peut la traverser ($I_{bleue} = 0\\,\\text{mA}$).\n3. Toute la tension excédentaire ($E_1 - 1{,}9\\,\\text{V}$) s’applique à $R_1$, dont le courant va entièrement à la LED rouge.\n\n### Mode résistances séparées\nChaque LED retrouve **sa propre maille**, et les deux brillent normalement.',
          ar: '### وضع الفخّ (مقاومة واحدة مشتركة $R_1$)\n1. يبدأ LED الأحمر بالتوصيل بمجرد أن يبلغ $V_A$ القيمة $1.9\\,\\text{V}$، و**يثبّت هذه العقدة** عند $1.9\\,\\text{V}$.\n2. يتطلّب LED الأزرق $3.1\\,\\text{V}$ على الأقل: فلا يمكن لأي تيار أن يعبره ($I_{blue} = 0\\,\\text{mA}$).\n3. يُطبَّق كل الجهد الفائض ($E_1 - 1.9\\,\\text{V}$) على $R_1$، ويذهب تيارها كله إلى LED الأحمر.\n\n### وضع المقاومات المنفصلة\nيستعيد كل LED **حلقته الخاصة**، فيضيء الاثنان بشكل طبيعي.',
          en: '### Trap mode (a single shared resistor $R_1$)\n1. The red LED starts conducting as soon as $V_A$ reaches $1.9\\,\\text{V}$, and **clamps this node** at $1.9\\,\\text{V}$.\n2. The blue LED requires at least $3.1\\,\\text{V}$: no current can flow through it ($I_{blue} = 0\\,\\text{mA}$).\n3. All the excess voltage ($E_1 - 1.9\\,\\text{V}$) appears across $R_1$, whose current goes entirely to the red LED.\n\n### Separate-resistor mode\nEach LED regains **its own loop**, and both shine normally.',
        },
        components: ['5V', '150Ω', 'LED R', 'LED B'],
      },
      {
        id: 'led-kvl-series',
        pageRef: 'Ex. 7.2',
        title: { fr: 'Dimensionnement série par la loi des mailles', ar: 'حساب مقاومة LED على التوالي بقانون الحلقات', en: 'Series Sizing with the Loop Law' },
        summary: {
          fr: 'Calculez $U_R = E - V_F$ et réglez $R_1$ pour viser $10$ à $15\\,\\text{mA}$ sans surchauffer la LED.',
          ar: 'احسب $U_R = E - V_F$ واضبط $R_1$ لاستهداف $10$ إلى $15\\,\\text{mA}$ دون تسخين الـ LED.',
          en: 'Compute $U_R = E - V_F$ and adjust $R_1$ to target $10$ to $15\\,\\text{mA}$ without overheating the LED.',
        },
        howItWorks: {
          fr: '1. **Une tension quasi constante.** $R_1$ et la LED sont en série ; la diode maintient à ses bornes une tension presque constante $V_F$ ($1{,}9\\,\\text{V}$ pour une rouge, ou $5{,}0\\,\\text{V}$ pour une rouge et une bleue en série).\n2. **Le surplus sur la résistance.** La loi des mailles reporte tout le surplus, $E_1 - \\sum V_F$, sur $R_1$.\n3. **Le courant de sécurité.** C’est donc $R_1$ qui fixe directement le courant :\n$$I = \\dfrac{E_1 - \\sum V_F}{R_1}$$\n\nSi $E_1$ descend sous $\\sum V_F$, la LED s’éteint.',
          ar: '1. **جهد شبه ثابت.** $R_1$ والـ LED على التوالي؛ يحافظ الدايود على طرفيه على جهد شبه ثابت $V_F$ ($1.9\\,\\text{V}$ لأحمر، أو $5.0\\,\\text{V}$ لأحمر وأزرق على التوالي).\n2. **الفائض على المقاومة.** ينقل قانون الحلقات كل الفائض، $E_1 - \\sum V_F$، إلى $R_1$.\n3. **تيار الأمان.** لذلك تحدّد $R_1$ التيار مباشرةً:\n$$I = \\dfrac{E_1 - \\sum V_F}{R_1}$$\n\nإذا انخفض $E_1$ تحت $\\sum V_F$، ينطفئ الـ LED.',
          en: '1. **An almost constant voltage.** $R_1$ and the LED are in series; the diode holds an almost constant voltage $V_F$ across itself ($1.9\\,\\text{V}$ for a red one, or $5.0\\,\\text{V}$ for a red and a blue in series).\n2. **The surplus on the resistor.** The loop law places the entire surplus, $E_1 - \\sum V_F$, across $R_1$.\n3. **The safe current.** It is therefore $R_1$ that directly sets the current:\n$$I = \\dfrac{E_1 - \\sum V_F}{R_1}$$\n\nIf $E_1$ falls below $\\sum V_F$, the LED goes out.',
        },
        components: ['9V', '470Ω', 'LED 2V'],
      },
    ],
    prediction: {
      question: {
        fr: 'Une pile de $5\\,\\text{V}$ alimente, à travers une seule résistance de $150\\,\\Omega$, une LED rouge ($1{,}9\\,\\text{V}$) et une LED bleue ($3{,}1\\,\\text{V}$) soudées en parallèle. Que se passe-t-il ?',
        ar: 'بطارية $5\\,\\text{V}$ تغذّي، عبر مقاومة واحدة $150\\,\\Omega$، مصباح LED أحمر ($1.9\\,\\text{V}$) وآخر أزرق ($3.1\\,\\text{V}$) ملحومين على التوازي. ماذا يحدث؟',
        en: 'A $5\\,\\text{V}$ battery supplies, through a single $150\\,\\Omega$ resistor, a red LED ($1.9\\,\\text{V}$) and a blue LED ($3.1\\,\\text{V}$) soldered in parallel. What happens?',
      },
      options: [
        { fr: 'Seule la rouge s’allume (environ $20{,}7\\,\\text{mA}$) ; la bleue reste éteinte à $1{,}9\\,\\text{V}$', ar: 'يضيء الأحمر وحده (نحو $20.7\\,\\text{mA}$)؛ ويبقى الأزرق مطفأً عند $1.9\\,\\text{V}$', en: 'Only the red one lights (about $20.7\\,\\text{mA}$); the blue one stays dark at $1.9\\,\\text{V}$' },
        { fr: 'Les deux s’allument à moitié, car le courant se divise en deux', ar: 'يضيئان بنصف الشدة لأن التيار ينقسم بينهما', en: 'Both light at half brightness, because the current splits in two' },
        { fr: 'Seule la bleue s’allume, car $3{,}1\\,\\text{V}$ est plus grand', ar: 'يضيء الأزرق وحده، لأن $3.1\\,\\text{V}$ أكبر', en: 'Only the blue one lights, because $3.1\\,\\text{V}$ is larger' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : seule la rouge s’allume.**\n\n1. La LED rouge conduit dès $1{,}9\\,\\text{V}$ et bloque $V_A$ à $1{,}9\\,\\text{V}$.\n2. Pour la bleue (seuil $3{,}1\\,\\text{V}$), $1{,}9\\,\\text{V}$ est insuffisant !\n3. Tout le courant passe dans la rouge : $I = \\dfrac{5 - 1{,}9}{150} = 20{,}7\\,\\text{mA}$.',
        ar: '**الجواب: يضيء الأحمر وحده.**\n\n1. يوصل LED الأحمر ابتداءً من $1.9\\,\\text{V}$ ويثبّت $V_A$ عند $1.9\\,\\text{V}$.\n2. بالنسبة للأزرق (عتبته $3.1\\,\\text{V}$)، فإن $1.9\\,\\text{V}$ غير كافية!\n3. يمرّ كل التيار في الأحمر: $I = \\dfrac{5 - 1.9}{150} = 20.7\\,\\text{mA}$.',
        en: '**Answer: only the red one lights.**\n\n1. The red LED conducts from $1.9\\,\\text{V}$ and clamps $V_A$ at $1.9\\,\\text{V}$.\n2. For the blue one (threshold $3.1\\,\\text{V}$), $1.9\\,\\text{V}$ is not enough!\n3. All the current flows through the red one: $I = \\dfrac{5 - 1.9}{150} = 20.7\\,\\text{mA}$.',
      },
    },
    teacherNote: {
      fr: '**Démonstration.** Basculez l’interrupteur « Résistances séparées » sur le banc : la LED bleue s’allume instantanément dès que les deux branches sont découplées !',
      ar: '**عرض عملي.** بدّل مفتاح «مقاومات منفصلة» على المنصّة: يضيء LED الأزرق فوراً بمجرد فصل الفرعين!',
      en: '**Demonstration.** Flip the “Separate resistors” switch on the bench: the blue LED lights instantly as soon as the two branches are decoupled!',
    },
  },
  {
    id: 8,
    slug: 'two-mesh-millman-bridge',
    pageRef: 'Ch. 8 · 2 Mailles',
    title: {
      fr: 'Réseaux à 2 mailles : théorème de Millman et pont de Wheatstone',
      ar: 'الشبكات ذات الحلقتين، مبرهنة ميلمان وجسر ويتستون',
      en: '2-Loop Networks: Millman’s Theorem and the Wheatstone Bridge',
    },
    subtitle: {
      fr: 'Résoudre un réseau à deux sources et trois branches **en deux lignes**, grâce au potentiel de nœud, et équilibrer un pont de mesure à $0{,}00\\,\\text{V}$.',
      ar: 'حُلّ شبكة بمصدرين وثلاثة فروع **في سطرين**، بفضل كمون العقدة، ووازِن جسر قياس عند $0.00\\,\\text{V}$.',
      en: 'Solve a network with two sources and three branches **in two lines**, thanks to the node potential, and balance a measuring bridge at $0.00\\,\\text{V}$.',
    },
    analogyTitle: {
      fr: 'Le lac central alimenté par deux réservoirs',
      ar: 'بحيرة وسطى يغذّيها خزّانان مرتفعان',
      en: 'The Central Lake Fed by Two Reservoirs',
    },
    analogyText: {
      fr: 'Deux châteaux d’eau $E_1$ et $E_2$ se déversent dans un lac central $V_A$, muni d’un exutoire $R_3$.\n\nLe niveau $V_A$ se stabilise **exactement** là où le débit total entrant égale le débit sortant par $R_3$.',
      ar: 'خزّانان مرتفعان $E_1$ و$E_2$ يصبّان في بحيرة وسطى $V_A$ لها مخرج $R_3$.\n\nيستقرّ المستوى $V_A$ **بالضبط** حيث يساوي التدفق الداخل الكلي التدفقَ الخارج عبر $R_3$.',
      en: 'Two water towers $E_1$ and $E_2$ pour into a central lake $V_A$, which has an outlet $R_3$.\n\nThe level $V_A$ settles **exactly** where the total inflow equals the outflow through $R_3$.',
    },
    theory: [
      {
        fr: '### Le raccourci de Millman\nConsidérons un réseau à 2 mailles partageant un nœud A : $E_1$ via $R_1$, $E_2$ via $R_2$, et une charge $R_3$ vers la masse.\n\n- La méthode des mailles exige de résoudre un **système $2 \\times 2$**.\n- En écrivant simplement $I_1 + I_2 = I_3$ au nœud A, le **théorème de Millman** donne directement le potentiel $V_A$, en une seule ligne.\n\n[Schéma à insérer : nœud central A ; à gauche, branche $E_1$ en série avec $R_1$ ; à droite, branche $E_2$ en série avec $R_2$ ; au centre, $R_3$ entre A et la masse ; courants $I_1$ et $I_2$ fléchés vers A, $I_3$ fléché de A vers la masse ; potentiel $V_A$ fléché de la masse vers A.]',
        ar: '### اختصار ميلمان\nلنأخذ شبكة بحلقتين تتقاسمان عقدة A: $E_1$ عبر $R_1$، و$E_2$ عبر $R_2$، وحِمل $R_3$ نحو الأرضي.\n\n- تتطلّب طريقة الحلقات حلّ **جملة معادلات $2 \\times 2$**.\n- أمّا بكتابة $I_1 + I_2 = I_3$ عند العقدة A ببساطة، فتعطي **مبرهنة ميلمان** الكمون $V_A$ مباشرةً، في سطر واحد.\n\n[مخطط للإدراج : العقدة الوسطى A؛ يساراً، فرع $E_1$ على التوالي مع $R_1$؛ يميناً، فرع $E_2$ على التوالي مع $R_2$؛ في الوسط، $R_3$ بين A والأرضي؛ التياران $I_1$ و$I_2$ بسهمين نحو A، و$I_3$ بسهم من A نحو الأرضي؛ والكمون $V_A$ بسهم من الأرضي نحو A.]',
        en: '### Millman’s shortcut\nConsider a 2-loop network sharing a node A: $E_1$ via $R_1$, $E_2$ via $R_2$, and a load $R_3$ to ground.\n\n- The mesh method requires solving a **$2 \\times 2$ system**.\n- By simply writing $I_1 + I_2 = I_3$ at node A, **Millman’s theorem** gives the potential $V_A$ directly, in a single line.\n\n[Diagram to insert: central node A; on the left, branch $E_1$ in series with $R_1$; on the right, branch $E_2$ in series with $R_2$; in the centre, $R_3$ between A and ground; currents $I_1$ and $I_2$ arrowed toward A, $I_3$ arrowed from A to ground; potential $V_A$ arrowed from ground to A.]',
      },
      {
        fr: '### Calcul rapide des courants\nUne fois $V_A$ connu, chaque courant s’obtient par une simple soustraction :\n- $I_1 = \\dfrac{E_1 - V_A}{R_1}$ ;\n- $I_2 = \\dfrac{E_2 - V_A}{R_2}$ ;\n- $I_3 = \\dfrac{V_A}{R_3}$.',
        ar: '### حساب سريع للتيارات\nبمجرد معرفة $V_A$، نحصل على كل تيار بطرح بسيط:\n- $I_1 = \\dfrac{E_1 - V_A}{R_1}$؛\n- $I_2 = \\dfrac{E_2 - V_A}{R_2}$؛\n- $I_3 = \\dfrac{V_A}{R_3}$.',
        en: '### Quick calculation of the currents\nOnce $V_A$ is known, each current follows from a simple subtraction:\n- $I_1 = \\dfrac{E_1 - V_A}{R_1}$;\n- $I_2 = \\dfrac{E_2 - V_A}{R_2}$;\n- $I_3 = \\dfrac{V_A}{R_3}$.',
      },
      {
        fr: '### Le pont de Wheatstone\nIl place **deux diviseurs de tension côte à côte**. Dès que $R_1 \\cdot R_L = R_2 \\cdot R_3$, les deux nœuds atteignent le même potentiel ($V_A = V_B$) : **aucun courant** ne traverse la branche centrale.',
        ar: '### جسر ويتستون\nيضع **مقسّمَي جهد جنباً إلى جنب**. بمجرد أن يتحقّق $R_1 \\cdot R_L = R_2 \\cdot R_3$، تبلغ العقدتان الكمون نفسه ($V_A = V_B$): فلا يمرّ **أي تيار** في الفرع المركزي.',
        en: '### The Wheatstone bridge\nIt places **two voltage dividers side by side**. As soon as $R_1 \\cdot R_L = R_2 \\cdot R_3$, both nodes reach the same potential ($V_A = V_B$): **no current** flows through the central branch.',
      },
    ],
    formula: '$V_A = \\dfrac{\\frac{E_1}{R_1} + \\frac{E_2}{R_2}}{\\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3}} \\quad \\cdot \\quad \\text{Pont : } R_1 R_L = R_2 R_3$',
    formulaVars: [
      { symbol: '$V_A$', meaning: { fr: 'Potentiel unique du nœud central', ar: 'الجهد الموحّد للعقدة الوسطى', en: 'Single potential of the central node' }, unit: '$\\text{V}$' },
      { symbol: '$I_1 + I_2$', meaning: { fr: 'Somme des courants entrant au nœud A', ar: 'مجموع التيارين الداخلين للعقدة A', en: 'Sum of the currents entering node A' }, unit: '$\\text{mA}$' },
      { symbol: '$\\Delta V_{AB}$', meaning: { fr: 'Déséquilibre du pont de mesure', ar: 'فرق جهد عدم توازن الجسر', en: 'Measuring-bridge imbalance' }, unit: '$\\text{V}$' },
    ],
    examples: [
      {
        id: 'two-mesh-millman',
        pageRef: 'Ex. 8.1',
        title: { fr: 'Réseau à 2 mailles (E₁, E₂, R₃)', ar: 'شبكة حلقتين بمصدرين وR₃', en: '2-Loop Network (E₁, E₂, R₃)' },
        summary: {
          fr: 'Modifiez $E_1$, $E_2$ et $R_3$ : $V_A$ et les 3 courants obéissent simultanément à la loi des mailles et à la loi des nœuds.',
          ar: 'غيّر $E_1$ و$E_2$ و$R_3$: يخضع $V_A$ والتيارات الثلاثة في آنٍ واحد لقانون الحلقات ولقانون العقد.',
          en: 'Change $E_1$, $E_2$ and $R_3$: $V_A$ and the 3 currents obey the loop law and the node law simultaneously.',
        },
        howItWorks: {
          fr: '1. **Le réseau.** Deux sources, $E_1$ (via $R_1$) et $E_2$ (via $R_2$), convergent vers le nœud central A, relié à la masse par $R_3$.\n2. **Le potentiel du nœud.** $V_A$ est la **moyenne des sources pondérée par les conductances** (théorème de Millman) :\n$$V_A = \\dfrac{E_1/R_1 + E_2/R_2}{1/R_1 + 1/R_2 + 1/R_3}$$\n3. **Inversion possible.** Si $V_A$ dépasse $E_2$, le courant $I_2$ s’inverse et entre dans $E_2$, tout en respectant toujours $I_1 + I_2 = I_3$ au nœud A.',
          ar: '1. **الشبكة.** مصدران، $E_1$ (عبر $R_1$) و$E_2$ (عبر $R_2$)، يلتقيان عند العقدة الوسطى A، الموصولة بالأرضي عبر $R_3$.\n2. **كمون العقدة.** $V_A$ هو **متوسط المصادر المرجَّح بالناقليات** (مبرهنة ميلمان):\n$$V_A = \\dfrac{E_1/R_1 + E_2/R_2}{1/R_1 + 1/R_2 + 1/R_3}$$\n3. **انعكاس ممكن.** إذا تجاوز $V_A$ قيمة $E_2$، ينعكس التيار $I_2$ ويدخل $E_2$، مع احترام $I_1 + I_2 = I_3$ دائماً عند العقدة A.',
          en: '1. **The network.** Two sources, $E_1$ (via $R_1$) and $E_2$ (via $R_2$), converge on the central node A, which is tied to ground through $R_3$.\n2. **The node potential.** $V_A$ is the **average of the sources weighted by the conductances** (Millman’s theorem):\n$$V_A = \\dfrac{E_1/R_1 + E_2/R_2}{1/R_1 + 1/R_2 + 1/R_3}$$\n3. **Possible reversal.** If $V_A$ exceeds $E_2$, the current $I_2$ reverses and flows into $E_2$, while still respecting $I_1 + I_2 = I_3$ at node A.',
        },
        components: ['E₁', 'E₂', 'R₁', 'R₂', 'R₃'],
      },
      {
        id: 'wheatstone-bridge',
        pageRef: 'Ex. 8.2',
        title: { fr: 'Pont de Wheatstone (capteur R_L)', ar: 'جسر ويتستون (حسّاس R_L)', en: 'Wheatstone Bridge (Sensor R_L)' },
        summary: {
          fr: 'Ajustez $R_L$ pour annuler exactement $\\Delta V_{AB} = V_A - V_B$ ($0{,}00\\,\\text{V}$).',
          ar: 'اضبط $R_L$ لإلغاء $\\Delta V_{AB} = V_A - V_B$ تماماً ($0.00\\,\\text{V}$).',
          en: 'Adjust $R_L$ to cancel $\\Delta V_{AB} = V_A - V_B$ exactly ($0.00\\,\\text{V}$).',
        },
        howItWorks: {
          fr: '### Deux diviseurs en parallèle\nLe pont place deux diviseurs de tension en parallèle sur $E_1$ :\n\n- **branche gauche** ($R_1$, $R_2$) : $V_A = E_1 \\cdot \\dfrac{R_2}{R_1 + R_2}$ ;\n- **branche droite** ($R_3$, capteur $R_L$) : $V_B = E_1 \\cdot \\dfrac{R_L}{R_3 + R_L}$.\n\n### La mesure\nLe voltmètre central lit la différence $\\Delta V_{AB} = V_A - V_B$. Dès que $\\dfrac{R_L}{R_3} = \\dfrac{R_2}{R_1}$, les potentiels s’égalisent ($\\Delta V_{AB} = 0{,}00\\,\\text{V}$). Autour de ce point d’équilibre, le pont permet de **détecter d’infimes variations** du capteur.',
          ar: '### مقسّمان على التوازي\nيضع الجسر مقسّمَي جهد على التوازي على $E_1$:\n\n- **الفرع الأيسر** ($R_1$، $R_2$): $V_A = E_1 \\cdot \\dfrac{R_2}{R_1 + R_2}$؛\n- **الفرع الأيمن** ($R_3$، الحسّاس $R_L$): $V_B = E_1 \\cdot \\dfrac{R_L}{R_3 + R_L}$.\n\n### القياس\nيقرأ الفولتمتر المركزي الفرق $\\Delta V_{AB} = V_A - V_B$. بمجرد أن يتحقّق $\\dfrac{R_L}{R_3} = \\dfrac{R_2}{R_1}$، يتساوى الكمونان ($\\Delta V_{AB} = 0.00\\,\\text{V}$). وحول نقطة التوازن هذه، يتيح الجسر **كشف أدقّ التغيّرات** في الحسّاس.',
          en: '### Two dividers in parallel\nThe bridge places two voltage dividers in parallel across $E_1$:\n\n- **left branch** ($R_1$, $R_2$): $V_A = E_1 \\cdot \\dfrac{R_2}{R_1 + R_2}$;\n- **right branch** ($R_3$, sensor $R_L$): $V_B = E_1 \\cdot \\dfrac{R_L}{R_3 + R_L}$.\n\n### The measurement\nThe central voltmeter reads the difference $\\Delta V_{AB} = V_A - V_B$. As soon as $\\dfrac{R_L}{R_3} = \\dfrac{R_2}{R_1}$, the potentials become equal ($\\Delta V_{AB} = 0.00\\,\\text{V}$). Around this balance point, the bridge can **detect tiny variations** of the sensor.',
        },
        components: ['R₁', 'R₂', 'R₃', 'R_L'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans le réseau à 2 mailles, avec $E_1 = 10\\,\\text{V}$ ($R_1 = 1\\,\\text{k}\\Omega$), $E_2 = 4\\,\\text{V}$ ($R_2 = 1\\,\\text{k}\\Omega$) et $R_3 = 1\\,\\text{k}\\Omega$ vers la masse, que vaut le potentiel $V_A$ du nœud central ?',
        ar: 'في الشبكة ذات الحلقتين، مع $E_1 = 10\\,\\text{V}$ ($R_1 = 1\\,\\text{k}\\Omega$) و$E_2 = 4\\,\\text{V}$ ($R_2 = 1\\,\\text{k}\\Omega$) و$R_3 = 1\\,\\text{k}\\Omega$ نحو الأرضي، ما قيمة كمون العقدة الوسطى $V_A$؟',
        en: 'In the 2-loop network, with $E_1 = 10\\,\\text{V}$ ($R_1 = 1\\,\\text{k}\\Omega$), $E_2 = 4\\,\\text{V}$ ($R_2 = 1\\,\\text{k}\\Omega$) and $R_3 = 1\\,\\text{k}\\Omega$ to ground, what is the potential $V_A$ of the central node?',
      },
      options: [
        { fr: '$4{,}67\\,\\text{V}$ $\\left[\\dfrac{10 + 4 + 0}{3}\\right]$', ar: '$4.67\\,\\text{V}$ $\\left[\\dfrac{10 + 4 + 0}{3}\\right]$', en: '$4.67\\,\\text{V}$ $\\left[\\dfrac{10 + 4 + 0}{3}\\right]$' },
        { fr: '$7{,}00\\,\\text{V}$ [moyenne simple $\\dfrac{10 + 4}{2}$]', ar: '$7.00\\,\\text{V}$ [متوسط بسيط $\\dfrac{10 + 4}{2}$]', en: '$7.00\\,\\text{V}$ [simple average $\\dfrac{10 + 4}{2}$]' },
        { fr: '$14{,}00\\,\\text{V}$ [somme des deux piles]', ar: '$14.00\\,\\text{V}$ [مجموع البطاريتين]', en: '$14.00\\,\\text{V}$ [sum of the two batteries]' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : $4{,}67\\,\\text{V}$.** Les trois résistances étant égales ($1\\,\\text{k}\\Omega$), la branche vers la masse ($0\\,\\text{V}$) **pèse autant** que $E_1$ et $E_2$ :\n$$V_A = \\dfrac{10 + 4 + 0}{3} = 4{,}67\\,\\text{V}$$',
        ar: '**الجواب: $4.67\\,\\text{V}$.** بما أن المقاومات الثلاث متساوية ($1\\,\\text{k}\\Omega$)، فإن الفرع نحو الأرضي ($0\\,\\text{V}$) **يزن بقدر** $E_1$ و$E_2$:\n$$V_A = \\dfrac{10 + 4 + 0}{3} = 4.67\\,\\text{V}$$',
        en: '**Answer: $4.67\\,\\text{V}$.** Since the three resistors are equal ($1\\,\\text{k}\\Omega$), the branch to ground ($0\\,\\text{V}$) **weighs as much** as $E_1$ and $E_2$:\n$$V_A = \\dfrac{10 + 4 + 0}{3} = 4.67\\,\\text{V}$$',
      },
    },
    teacherNote: {
      fr: '**À remarquer.** Dans cet exemple, $V_A = 4{,}67\\,\\text{V} > E_2 = 4\\,\\text{V}$ : $I_2$ devient légèrement négatif ($-0{,}67\\,\\text{mA}$). La maille 1 **recharge** alors la source de $4\\,\\text{V}$ !',
      ar: '**ملاحظة.** في هذا المثال، $V_A = 4.67\\,\\text{V} > E_2 = 4\\,\\text{V}$: فيصبح $I_2$ سالباً قليلاً ($-0.67\\,\\text{mA}$). وعندئذ **تشحن** الحلقة 1 المصدرَ ذا $4\\,\\text{V}$!',
      en: '**Note.** In this example, $V_A = 4.67\\,\\text{V} > E_2 = 4\\,\\text{V}$: $I_2$ becomes slightly negative ($-0.67\\,\\text{mA}$). Loop 1 then **charges** the $4\\,\\text{V}$ source!',
    },
  },
  {
    id: 9,
    slug: 'internal-resistance-sag',
    pageRef: 'Ch. 9 · Pile r_i',
    title: {
      fr: 'Résistance interne r_i : l’effondrement de la batterie',
      ar: 'المقاومة الداخلية r_i وهبوط جهد البطارية',
      en: 'Internal Resistance r_i: The Battery Collapse',
    },
    subtitle: {
      fr: 'Pourquoi une pile mesurée à $9{,}0\\,\\text{V}$ au repos chute à $6{,}2\\,\\text{V}$ dès que le moteur démarre : modélisation par une simple maille $r_i + R_L$.',
      ar: 'لماذا تهبط بطارية مقيسة عند $9.0\\,\\text{V}$ في السكون إلى $6.2\\,\\text{V}$ بمجرد تشغيل المحرك: النمذجة بحلقة بسيطة $r_i + R_L$.',
      en: 'Why a battery measured at $9.0\\,\\text{V}$ at rest drops to $6.2\\,\\text{V}$ as soon as the motor starts: modelling with a simple $r_i + R_L$ loop.',
    },
    analogyTitle: {
      fr: 'Pression statique et tuyau entartré',
      ar: 'ضغط الماء الساكن مقابل أنبوب متكلّس من الداخل',
      en: 'Static Pressure and a Scaled-Up Pipe',
    },
    analogyText: {
      fr: 'Robinet fermé ($I = 0$), même un tuyau à moitié entartré affiche la **pression maximale** du réseau.\n\nMais dès qu’on ouvre la vanne en grand, le tartre interne $r_i$ freine le débit et **consomme une partie de la pression** avant même la sortie.',
      ar: 'والصنبور مغلق ($I = 0$)، حتى الأنبوب المتكلّس نصفه يُظهر **الضغط الأقصى** للشبكة.\n\nلكن بمجرد فتح الصمّام على آخره، يكبح الكلس الداخلي $r_i$ التدفق و**يستهلك جزءاً من الضغط** قبل أن يصل إلى المخرج.',
      en: 'With the tap closed ($I = 0$), even a half-scaled pipe shows the network’s **full pressure**.\n\nBut as soon as the valve is opened wide, the internal scale $r_i$ restricts the flow and **uses up part of the pressure** before it even reaches the outlet.',
    },
    theory: [
      {
        fr: '### Modèle d’une source réelle\nAucune source réelle n’est parfaite. On la modélise par une **f.é.m. idéale** $E$ en série avec une **résistance interne** $r_i$. La loi des mailles donne alors :\n$$V_{bornes} = E - r_i \\cdot I$$\n[Schéma à insérer : générateur réel encadré en pointillés, contenant une source idéale $E$ en série avec $r_i$ ; bornes de sortie reliées à une charge $R_L$ ; courant $I$ fléché dans la maille ; tension $r_i \\cdot I$ fléchée aux bornes de $r_i$ ; $V_{bornes}$ fléchée aux bornes de $R_L$.]',
        ar: '### نموذج المصدر الحقيقي\nلا يوجد مصدر حقيقي مثالي. ننمذجه بـ **قوة دافعة كهربائية مثالية** $E$ على التوالي مع **مقاومة داخلية** $r_i$. فيعطي قانون الحلقات:\n$$V_{terminals} = E - r_i \\cdot I$$\n[مخطط للإدراج : مولّد حقيقي داخل إطار منقّط، يحتوي على مصدر مثالي $E$ على التوالي مع $r_i$؛ طرفا الخرج موصولان بحِمل $R_L$؛ التيار $I$ بسهم في الحلقة؛ الجهد $r_i \\cdot I$ بسهم على طرفي $r_i$؛ و$V_{terminals}$ بسهم على طرفي $R_L$.]',
        en: '### Model of a real source\nNo real source is perfect. It is modelled as an **ideal EMF** $E$ in series with an **internal resistance** $r_i$. The loop law then gives:\n$$V_{terminals} = E - r_i \\cdot I$$\n[Diagram to insert: real source framed by a dashed box, containing an ideal source $E$ in series with $r_i$; output terminals connected to a load $R_L$; current $I$ arrowed around the loop; voltage $r_i \\cdot I$ arrowed across $r_i$; $V_{terminals}$ arrowed across $R_L$.]',
      },
      {
        fr: '### Le piège du voltmètre à vide\nMesurer une pile de $9\\,\\text{V}$ **sans charge** ($I \\approx 0$) ne révèle pas son usure. Une pile usée affiche souvent encore $E \\approx 8{,}7\\,\\text{V}$ à vide, alors que sa résistance interne $r_i$ est montée à $20$ – $50\\,\\Omega$.',
        ar: '### فخّ الفولتمتر دون حِمل\nقياس بطارية $9\\,\\text{V}$ **دون حِمل** ($I \\approx 0$) لا يكشف تآكلها. فالبطارية المستهلكة كثيراً ما تُظهر $E \\approx 8.7\\,\\text{V}$ دون حِمل، بينما ارتفعت مقاومتها الداخلية $r_i$ إلى $20$ – $50\\,\\Omega$.',
        en: '### The unloaded-voltmeter trap\nMeasuring a $9\\,\\text{V}$ battery **without a load** ($I \\approx 0$) does not reveal its wear. A worn battery often still shows $E \\approx 8.7\\,\\text{V}$ unloaded, while its internal resistance $r_i$ has risen to $20$ – $50\\,\\Omega$.',
      },
      {
        fr: '### Rendement et transfert de puissance\nLe rendement vaut :\n$$\\eta = \\dfrac{R_L}{r_i + R_L}$$\nLa puissance utile dans $R_L$ est **maximale lorsque $R_L = r_i$**, mais alors $50\\,\\%$ de l’énergie est perdue en chaleur dans la pile.',
        ar: '### المردود ونقل القدرة\nالمردود هو:\n$$\\eta = \\dfrac{R_L}{r_i + R_L}$$\nتكون القدرة المفيدة في $R_L$ **قصوى عندما $R_L = r_i$**، لكن $50\\,\\%$ من الطاقة تضيع حينئذ حرارةً داخل البطارية.',
        en: '### Efficiency and power transfer\nThe efficiency is:\n$$\\eta = \\dfrac{R_L}{r_i + R_L}$$\nThe useful power in $R_L$ is **maximum when $R_L = r_i$**, but then $50\\,\\%$ of the energy is lost as heat inside the battery.',
      },
    ],
    formula: '$V_{bornes} = E - r_i \\cdot I \\quad \\text{et} \\quad P_{perdue} = r_i \\cdot I^2$',
    formulaVars: [
      { symbol: '$E$', meaning: { fr: 'F.é.m. à vide de la pile', ar: 'القوة الدافعة للبطارية من دون حمل', en: 'Open-circuit EMF of the battery' }, unit: '$\\text{V}$' },
      { symbol: '$r_i$', meaning: { fr: 'Résistance interne de la source', ar: 'المقاومة الداخلية للمصدر', en: 'Internal resistance of the source' }, unit: '$\\Omega$' },
      { symbol: '$V_{bornes}$', meaning: { fr: 'Tension réellement disponible en charge', ar: 'الجهد الحقيقي المتاح عند التحميل', en: 'Voltage actually available under load' }, unit: '$\\text{V}$' },
    ],
    examples: [
      {
        id: 'ri-battery-sag',
        pageRef: 'Ex. 9.1',
        title: { fr: 'Pile neuve contre pile usée, en charge', ar: 'بطارية جديدة مقابل بطارية مستهلكة تحت الحمل', en: 'New Battery vs. Worn Battery, Under Load' },
        summary: {
          fr: 'Augmentez $r_i$ de $0{,}5\\,\\Omega$ à $15\\,\\Omega$ et observez $V_{bornes}$ s’effondrer dès que $R_L$ tire du courant.',
          ar: 'زِد $r_i$ من $0.5\\,\\Omega$ إلى $15\\,\\Omega$ ولاحظ انهيار $V_{terminals}$ بمجرد أن تسحب $R_L$ تياراً.',
          en: 'Increase $r_i$ from $0.5\\,\\Omega$ to $15\\,\\Omega$ and watch $V_{terminals}$ collapse as soon as $R_L$ draws current.',
        },
        howItWorks: {
          fr: 'Une pile réelle se comporte comme une source parfaite $E_1$ suivie, en série, d’une résistance interne $r_i$ cachée dans son boîtier.\n\n- **À vide** ($R_L$ débranchée) : $I = 0$, la chute interne $r_i \\cdot I$ est nulle et les bornes affichent $E_1$.\n- **En charge** : le courant $I = \\dfrac{E_1}{r_i + R_L}$ crée une perte $U_{int} = r_i \\cdot I$ **à l’intérieur** de la pile. Il ne reste plus que $V_{bornes} = E_1 - r_i \\cdot I$ pour la charge.',
          ar: 'تتصرّف البطارية الحقيقية كمصدر مثالي $E_1$ تليه، على التوالي، مقاومة داخلية $r_i$ مخفيّة في غلافها.\n\n- **دون حِمل** ($R_L$ مفصولة): $I = 0$، والهبوط الداخلي $r_i \\cdot I$ معدوم، ويُظهر الطرفان $E_1$.\n- **تحت الحِمل**: يُنشئ التيار $I = \\dfrac{E_1}{r_i + R_L}$ خسارةً $U_{int} = r_i \\cdot I$ **داخل** البطارية. فلا يبقى للحِمل إلا $V_{terminals} = E_1 - r_i \\cdot I$.',
          en: 'A real battery behaves like a perfect source $E_1$ followed, in series, by an internal resistance $r_i$ hidden in its case.\n\n- **Unloaded** ($R_L$ disconnected): $I = 0$, the internal drop $r_i \\cdot I$ is zero and the terminals show $E_1$.\n- **Under load**: the current $I = \\dfrac{E_1}{r_i + R_L}$ creates a loss $U_{int} = r_i \\cdot I$ **inside** the battery. Only $V_{terminals} = E_1 - r_i \\cdot I$ remains for the load.',
        },
        components: ['9V', 'r_i', 'R_L'],
      },
    ],
    prediction: {
      question: {
        fr: 'Une batterie de $12\\,\\text{V}$ ($r_i = 0{,}5\\,\\Omega$) alimente un démarreur qui tire $I = 8\\,\\text{A}$ (soit $R_L = 1\\,\\Omega$). Que vaut $V_{bornes}$, mesurée aux cosses ?',
        ar: 'بطارية $12\\,\\text{V}$ ($r_i = 0.5\\,\\Omega$) تغذّي محرك إقلاع يسحب $I = 8\\,\\text{A}$ (أي $R_L = 1\\,\\Omega$). ما قيمة $V_{terminals}$ المقيسة عند المرابط؟',
        en: 'A $12\\,\\text{V}$ battery ($r_i = 0.5\\,\\Omega$) powers a starter motor drawing $I = 8\\,\\text{A}$ (i.e. $R_L = 1\\,\\Omega$). What is $V_{terminals}$, measured at the battery posts?',
      },
      options: [
        { fr: '$8{,}0\\,\\text{V}$ ($V_{bornes} = 12 - 0{,}5 \\times 8$)', ar: '$8.0\\,\\text{V}$ ($V_{terminals} = 12 - 0.5 \\times 8$)', en: '$8.0\\,\\text{V}$ ($V_{terminals} = 12 - 0.5 \\times 8$)' },
        { fr: '$12{,}0\\,\\text{V}$ (la pile garde sa tension nominale)', ar: '$12.0\\,\\text{V}$ (تحافظ البطارية على جهدها الاسمي)', en: '$12.0\\,\\text{V}$ (the battery keeps its nominal voltage)' },
        { fr: '$16{,}0\\,\\text{V}$ (la résistance interne ajoute de la tension)', ar: '$16.0\\,\\text{V}$ (المقاومة الداخلية تضيف جهداً)', en: '$16.0\\,\\text{V}$ (the internal resistance adds voltage)' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : $8{,}0\\,\\text{V}$.** D’après la loi des mailles :\n$$V_{bornes} = E - r_i \\cdot I = 12 - (0{,}5 \\times 8) = 8{,}0\\,\\text{V}$$\nLes $4\\,\\text{V}$ manquants **chauffent l’intérieur** de la batterie !',
        ar: '**الجواب: $8.0\\,\\text{V}$.** وفق قانون الحلقات:\n$$V_{terminals} = E - r_i \\cdot I = 12 - (0.5 \\times 8) = 8.0\\,\\text{V}$$\nالـ $4\\,\\text{V}$ الناقصة **تُسخّن داخل** البطارية!',
        en: '**Answer: $8.0\\,\\text{V}$.** By the loop law:\n$$V_{terminals} = E - r_i \\cdot I = 12 - (0.5 \\times 8) = 8.0\\,\\text{V}$$\nThe missing $4\\,\\text{V}$ **heat the inside** of the battery!',
      },
    },
    teacherNote: {
      fr: '**Lien avec la pratique.** Reliez ce chapitre au test des piles au multimètre : c’est précisément pour cette raison que les testeurs de piles placent une **résistance de charge** de $10$ à $100\\,\\Omega$ pendant la mesure.',
      ar: '**صلة بالممارسة.** اربط هذا الفصل باختبار البطاريات بالمقياس المتعدّد: لهذا السبب بالتحديد تضع أجهزة اختبار البطاريات **مقاومة حِمل** من $10$ إلى $100\\,\\Omega$ أثناء القياس.',
      en: '**Link to practice.** Connect this chapter to testing batteries with a multimeter: this is precisely why battery testers place a **load resistor** of $10$ to $100\\,\\Omega$ during the measurement.',
    },
  },
  {
    id: 10,
    slug: 'fault-diagnosis-kvl-kcl',
    pageRef: 'Ch. 10 · Diagnostic',
    title: {
      fr: 'Dépannage au multimètre par KVL et KCL',
      ar: 'تشخيص الأعطال بالمقياس المتعدّد عبر KVL وKCL',
      en: 'Multimeter Troubleshooting with KVL and KCL',
    },
    subtitle: {
      fr: 'Utiliser les **signatures de tension et de courant** pour localiser, sans dessouder, une piste coupée (circuit ouvert) ou un court-circuit.',
      ar: 'استعمل **بصمات الجهد والتيار** لتحديد موضع مسار مقطوع (دارة مفتوحة) أو قصر، دون فكّ اللحام.',
      en: 'Use **voltage and current signatures** to locate, without desoldering, a broken trace (open circuit) or a short circuit.',
    },
    analogyTitle: {
      fr: 'Le détective de la circulation routière',
      ar: 'محقّق حركة المرور على الطريق',
      en: 'The Traffic Detective',
    },
    analogyText: {
      fr: '- **Un pont coupé** bloque toutes les voitures : le flux tombe à zéro et toute la « pression » s’accumule juste devant la coupure.\n- **Un pont court-circuité**, à l’inverse, fait tomber sa propre tension à $0\\,\\text{V}$, tandis que le reste du circuit est surchargé.',
      ar: '- **جسر مقطوع** يوقف كل السيارات: ينخفض التدفق إلى الصفر ويتراكم كل «الضغط» أمام نقطة القطع مباشرةً.\n- **جسر مقصور**، على العكس، يُنزل جهده الخاص إلى $0\\,\\text{V}$، بينما يُحمَّل باقي الدارة فوق طاقته.',
      en: '- **A broken bridge** blocks all cars: the flow drops to zero and all the “pressure” builds up right in front of the break.\n- **A shorted bridge**, on the contrary, drops its own voltage to $0\\,\\text{V}$, while the rest of the circuit is overloaded.',
    },
    theory: [
      {
        fr: '### Signature d’un circuit OUVERT (en série)\n- Le courant $I$ tombe à $0{,}00\\,\\text{mA}$ **partout**.\n- Tous les composants sains passent à $U = R \\cdot 0 = 0\\,\\text{V}$.\n- $100\\,\\%$ de la tension $E$ apparaît **aux bornes de la coupure**.',
        ar: '### بصمة الدارة المفتوحة (على التوالي)\n- ينخفض التيار $I$ إلى $0.00\\,\\text{mA}$ **في كل مكان**.\n- تنتقل كل المكوّنات السليمة إلى $U = R \\cdot 0 = 0\\,\\text{V}$.\n- يظهر $100\\,\\%$ من الجهد $E$ **على طرفي نقطة القطع**.',
        en: '### Signature of an OPEN circuit (in series)\n- The current $I$ drops to $0.00\\,\\text{mA}$ **everywhere**.\n- All healthy components go to $U = R \\cdot 0 = 0\\,\\text{V}$.\n- $100\\,\\%$ of the voltage $E$ appears **across the break**.',
      },
      {
        fr: '### Signature d’un COURT-CIRCUIT\n- Aux bornes du composant court-circuité, la tension tombe à $0{,}00\\,\\text{V}$.\n- Les résistances restées en série voient leur chute de tension et leur courant **augmenter brutalement**.',
        ar: '### بصمة القصر\n- على طرفي المكوّن المقصور، ينخفض الجهد إلى $0.00\\,\\text{V}$.\n- أمّا المقاومات الباقية على التوالي فيرتفع هبوط جهدها وتيارها **فجأةً**.',
        en: '### Signature of a SHORT CIRCUIT\n- Across the shorted component, the voltage drops to $0.00\\,\\text{V}$.\n- The resistors remaining in series see their voltage drop and current **rise abruptly**.',
      },
      {
        fr: '### En parallèle, c’est l’inverse\n- Un circuit ouvert n’interrompt **qu’une seule branche**.\n- Un court-circuit sur une branche tire **tout le nœud commun** à $0\\,\\text{V}$.',
        ar: '### على التوازي، العكس\n- لا تقطع الدارة المفتوحة **إلا فرعاً واحداً**.\n- أمّا القصر في فرع فيسحب **العقدة المشتركة كلها** إلى $0\\,\\text{V}$.',
        en: '### In parallel, it is the opposite\n- An open circuit interrupts **only one branch**.\n- A short on one branch pulls **the whole common node** to $0\\,\\text{V}$.',
      },
    ],
    formula: '$\\text{Ouvert : } I = 0,\\ U_{coupure} = E \\quad \\cdot \\quad \\text{Court-circuit : } U_{cc} = 0\\,\\text{V},\\ I = \\dfrac{E}{R_{restant}}$',
    formulaVars: [
      { symbol: '$U_{coupure}$', meaning: { fr: 'Tension mesurée aux bornes de la coupure', ar: 'الجهد المقاس عبر نقطة القطع', en: 'Voltage measured across the break' }, unit: '$\\text{V}$' },
      { symbol: '$U_{cc}$', meaning: { fr: 'Tension nulle aux bornes du pont de soudure', ar: 'الجهد الصفري على طرفي القصر', en: 'Zero voltage across the solder bridge' }, unit: '$\\text{V}$' },
    ],
    examples: [
      {
        id: 'fault-series-lab',
        pageRef: 'Ex. 10.1',
        title: { fr: 'Injecteur de pannes, série (ouvert / court-circuit)', ar: 'مختبر أعطال التوالي (قطع / قصر)', en: 'Fault Injector, Series (Open / Short)' },
        summary: {
          fr: 'Provoquez une coupure ou un court-circuit sur $R_2$, puis lisez les signatures au voltmètre.',
          ar: 'أحدِث قطعاً أو قصراً في $R_2$، ثم اقرأ البصمات بالفولتمتر.',
          en: 'Cause a break or a short on $R_2$, then read the signatures with the voltmeter.',
        },
        howItWorks: {
          fr: 'Dans la maille série $E_1 \\rightarrow R_1 \\rightarrow \\text{A} \\rightarrow R_2 \\rightarrow$ masse, comparez les deux pannes types :\n\n- **$R_2$ ouverte** : le courant tombe à $0\\,\\text{mA}$ partout. $R_1$ n’a plus aucune chute ($0\\,\\text{V}$), donc le nœud A monte à $E_1$ : **toute la tension de la pile** apparaît sur la coupure.\n- **$R_2$ en court-circuit** : le nœud A est tiré à $0{,}00\\,\\text{V}$. $100\\,\\%$ de $E_1$ s’applique sur $R_1$, et le courant augmente fortement.',
          ar: 'في حلقة التوالي $E_1 \\rightarrow R_1 \\rightarrow \\text{A} \\rightarrow R_2 \\rightarrow$ الأرضي، قارن العطلين النموذجيين:\n\n- **$R_2$ مفتوحة**: ينخفض التيار إلى $0\\,\\text{mA}$ في كل مكان. لا يبقى على $R_1$ أي هبوط ($0\\,\\text{V}$)، فترتفع العقدة A إلى $E_1$: يظهر **جهد البطارية كاملاً** على نقطة القطع.\n- **$R_2$ مقصورة**: تُسحب العقدة A إلى $0.00\\,\\text{V}$. يُطبَّق $100\\,\\%$ من $E_1$ على $R_1$، ويرتفع التيار بشدة.',
          en: 'In the series loop $E_1 \\rightarrow R_1 \\rightarrow \\text{A} \\rightarrow R_2 \\rightarrow$ ground, compare the two typical faults:\n\n- **$R_2$ open**: the current drops to $0\\,\\text{mA}$ everywhere. $R_1$ no longer has any drop ($0\\,\\text{V}$), so node A rises to $E_1$: **the full battery voltage** appears across the break.\n- **$R_2$ shorted**: node A is pulled to $0.00\\,\\text{V}$. $100\\,\\%$ of $E_1$ is applied across $R_1$, and the current rises sharply.',
        },
        components: ['9V', '1kΩ', '2kΩ', 'Sonde'],
      },
      {
        id: 'fault-parallel-lab',
        pageRef: 'Ex. 10.2',
        title: { fr: 'Injecteur de pannes, parallèle', ar: 'مختبر أعطال التوازي', en: 'Fault Injector, Parallel' },
        summary: {
          fr: 'Comparez la survie du circuit avec une coupure, et son effondrement total avec un court-circuit.',
          ar: 'قارن صمود الدارة مع القطع، وانهيارها التام مع القصر.',
          en: 'Compare the circuit surviving a break with its total collapse under a short.',
        },
        howItWorks: {
          fr: 'Deux branches $R_1$ et $R_2$ sont alimentées en parallèle par le bus $V_A$.\n\n- **Coupure de $R_2$** : son courant $I_2$ tombe à $0\\,\\text{mA}$, mais $R_1$ conserve la tension $E_1$ et continue de fonctionner normalement.\n- **Court-circuit de $R_2$ vers la masse** : tout le bus $V_A$ s’effondre à $0\\,\\text{V}$ (ou la protection se déclenche), ce qui **prive aussi $R_1$** de tension.',
          ar: 'فرعان $R_1$ و$R_2$ يتغذّيان على التوازي من الناقل $V_A$.\n\n- **قطع $R_2$**: ينخفض تيارها $I_2$ إلى $0\\,\\text{mA}$، لكن $R_1$ تحتفظ بالجهد $E_1$ وتستمر في العمل بشكل طبيعي.\n- **قصر $R_2$ نحو الأرضي**: ينهار الناقل $V_A$ كله إلى $0\\,\\text{V}$ (أو تنطلق الحماية)، ما **يحرم $R_1$ أيضاً** من الجهد.',
          en: 'Two branches $R_1$ and $R_2$ are fed in parallel by the bus $V_A$.\n\n- **$R_2$ broken**: its current $I_2$ drops to $0\\,\\text{mA}$, but $R_1$ keeps the voltage $E_1$ and continues to work normally.\n- **$R_2$ shorted to ground**: the whole bus $V_A$ collapses to $0\\,\\text{V}$ (or the protection trips), which **also deprives $R_1$** of voltage.',
        },
        components: ['9V', '1kΩ', '2kΩ', 'Sonde'],
      },
    ],
    prediction: {
      question: {
        fr: 'Sur une boucle série $9\\,\\text{V} \\rightarrow R_1\\ (1\\,\\text{k}\\Omega) \\rightarrow R_2\\ (2\\,\\text{k}\\Omega) \\rightarrow$ masse, vous mesurez $V_A = 9{,}00\\,\\text{V}$ entre $R_1$ et $R_2$, et $I = 0\\,\\text{mA}$. Quelle est la panne ?',
        ar: 'على حلقة توالٍ $9\\,\\text{V} \\rightarrow R_1\\ (1\\,\\text{k}\\Omega) \\rightarrow R_2\\ (2\\,\\text{k}\\Omega) \\rightarrow$ الأرضي، تقيس $V_A = 9.00\\,\\text{V}$ بين $R_1$ و$R_2$، و$I = 0\\,\\text{mA}$. ما العطل؟',
        en: 'On a series loop $9\\,\\text{V} \\rightarrow R_1\\ (1\\,\\text{k}\\Omega) \\rightarrow R_2\\ (2\\,\\text{k}\\Omega) \\rightarrow$ ground, you measure $V_A = 9.00\\,\\text{V}$ between $R_1$ and $R_2$, and $I = 0\\,\\text{mA}$. What is the fault?',
      },
      options: [
        { fr: '$R_2$ (ou la piste vers la masse) est coupée (circuit ouvert)', ar: '$R_2$ (أو المسار نحو الأرضي) مقطوعة (دارة مفتوحة)', en: '$R_2$ (or the trace to ground) is broken (open circuit)' },
        { fr: '$R_2$ est en court-circuit vers la masse', ar: '$R_2$ مقصورة نحو الأرضي', en: '$R_2$ is shorted to ground' },
        { fr: 'La pile de $9\\,\\text{V}$ est déchargée', ar: 'البطارية $9\\,\\text{V}$ فارغة', en: 'The $9\\,\\text{V}$ battery is flat' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : $R_2$ (ou la piste vers la masse) est coupée.**\n\n- Si $R_2$ était en court-circuit, on mesurerait $V_A = 0\\,\\text{V}$.\n- Mesurer $9\\,\\text{V}$ en A avec $I = 0\\,\\text{mA}$ prouve que $R_1$ est intacte ($0\\,\\text{V}$ à ses bornes) et que la liaison $R_2$ / masse est ouverte.',
        ar: '**الجواب: $R_2$ (أو المسار نحو الأرضي) مقطوعة.**\n\n- لو كانت $R_2$ مقصورة، لقسنا $V_A = 0\\,\\text{V}$.\n- قياس $9\\,\\text{V}$ عند A مع $I = 0\\,\\text{mA}$ يثبت أن $R_1$ سليمة ($0\\,\\text{V}$ على طرفيها) وأن الوصلة $R_2$ / الأرضي مفتوحة.',
        en: '**Answer: $R_2$ (or the trace to ground) is broken.**\n\n- If $R_2$ were shorted, you would measure $V_A = 0\\,\\text{V}$.\n- Measuring $9\\,\\text{V}$ at A with $I = 0\\,\\text{mA}$ proves that $R_1$ is intact ($0\\,\\text{V}$ across it) and that the $R_2$ / ground link is open.',
      },
    },
    teacherNote: {
      fr: '**Le réflexe le plus précieux en dépannage réel** : mesurer **toute la tension d’alimentation** aux bornes d’un composant signale immédiatement une **coupure interne**.',
      ar: '**أثمن عادة في التشخيص الحقيقي**: قياس **جهد التغذية كاملاً** على طرفي مكوّن يدلّ فوراً على **قطع داخلي**.',
      en: '**The most valuable reflex in real troubleshooting**: measuring **the full supply voltage** across a component immediately signals an **internal break**.',
    },
  },
  {
    id: 11,
    slug: 'thevenin-theorem',
    pageRef: 'Ch. 11 · Thévenin',
    title: {
      fr: 'Théorème de Thévenin (E_th, R_th)',
      ar: 'مبرهنة ثيفنان (E_th, R_th)',
      en: 'Thévenin’s Theorem (E_th, R_th)',
    },
    subtitle: {
      fr: 'Remplacer **tout réseau linéaire**, vu par une charge $R_L$, par une seule pile idéale $E_{th}$ en série avec une seule résistance $R_{th}$.',
      ar: 'استبدل **أي شبكة خطية**، كما يراها حِمل $R_L$، ببطارية مثالية واحدة $E_{th}$ على التوالي مع مقاومة واحدة $R_{th}$.',
      en: 'Replace **any linear network**, as seen by a load $R_L$, with a single ideal source $E_{th}$ in series with a single resistor $R_{th}$.',
    },
    analogyTitle: {
      fr: 'La boîte noire vue depuis la prise murale',
      ar: 'الصندوق الأسود كما يراه المأخذ الخارجي',
      en: 'The Black Box Seen from the Wall Socket',
    },
    analogyText: {
      fr: 'Peu importe le labyrinthe de tuyaux et de pompes caché derrière le mur :\n\n- un manomètre branché **à vide** indique la pression $E_{th}$ ;\n- la **chute de pression** observée quand on ouvre le robinet donne $R_{th}$.\n\nToute charge $R_L$ voit exactement une simple maille $E_{th} + R_{th}$.',
      ar: 'لا يهمّ ما تخفيه الجدران من متاهة أنابيب ومضخات:\n\n- مقياس ضغط موصول **دون تدفق** يُظهر الضغط $E_{th}$؛\n- و**هبوط الضغط** الملاحَظ عند فتح الصنبور يعطي $R_{th}$.\n\nكل حِمل $R_L$ يرى بالضبط حلقة بسيطة $E_{th} + R_{th}$.',
      en: 'No matter what maze of pipes and pumps is hidden behind the wall:\n\n- a pressure gauge connected **with no flow** shows the pressure $E_{th}$;\n- the **pressure drop** observed when the tap is opened gives $R_{th}$.\n\nAny load $R_L$ sees exactly a simple $E_{th} + R_{th}$ loop.',
    },
    theory: [
      {
        fr: '### Étape 1 : trouver $E_{th}$\nDébranchez la charge $R_L$ pour laisser les bornes A–B **ouvertes**. La tension mesurée à vide entre A et B vaut exactement $E_{th}$ (par exemple $E_1 \\cdot \\dfrac{R_2}{R_1 + R_2}$ pour un pont diviseur).',
        ar: '### الخطوة 1: إيجاد $E_{th}$\nافصل الحِمل $R_L$ لتترك الطرفين A–B **مفتوحين**. الجهد المقيس دون حِمل بين A وB يساوي $E_{th}$ تماماً (مثلاً $E_1 \\cdot \\dfrac{R_2}{R_1 + R_2}$ لمقسّم جهد).',
        en: '### Step 1: find $E_{th}$\nDisconnect the load $R_L$ to leave terminals A–B **open**. The open-circuit voltage measured between A and B is exactly $E_{th}$ (for example $E_1 \\cdot \\dfrac{R_2}{R_1 + R_2}$ for a voltage divider).',
      },
      {
        fr: '### Étape 2 : trouver $R_{th}$\nCharge toujours débranchée, **éteignez toutes les sources indépendantes** : chaque source de tension est remplacée par un simple fil. Calculez ensuite la résistance vue entre A et B :\n$$R_{th} = R_1 \\parallel R_2 = \\dfrac{R_1 \\cdot R_2}{R_1 + R_2}$$',
        ar: '### الخطوة 2: إيجاد $R_{th}$\nوالحِمل لا يزال مفصولاً، **أطفئ كل المصادر المستقلة**: يُستبدل كل مصدر جهد بسلك بسيط. ثم احسب المقاومة المرئية بين A وB:\n$$R_{th} = R_1 \\parallel R_2 = \\dfrac{R_1 \\cdot R_2}{R_1 + R_2}$$',
        en: '### Step 2: find $R_{th}$\nWith the load still disconnected, **turn off all independent sources**: each voltage source is replaced by a plain wire. Then compute the resistance seen between A and B:\n$$R_{th} = R_1 \\parallel R_2 = \\dfrac{R_1 \\cdot R_2}{R_1 + R_2}$$',
      },
      {
        fr: '### Étape 3 : rebrancher $R_L$\nLe circuit entier se ramène à **une maille à deux résistances** ! On obtient :\n$$V_L = E_{th} \\cdot \\dfrac{R_L}{R_{th} + R_L} \\qquad I_L = \\dfrac{E_{th}}{R_{th} + R_L}$$\nCes valeurs sont **identiques au millivolt près** à celles du réseau complet.\n\n[Schéma à insérer : à gauche, le pont diviseur complet ($E_1$, $R_1$, $R_2$) alimentant $R_L$ entre A et B ; à droite, le modèle équivalent $E_{th}$ en série avec $R_{th}$ alimentant la même $R_L$ ; $V_L$ et $I_L$ fléchés de manière identique sur les deux schémas.]',
        ar: '### الخطوة 3: إعادة وصل $R_L$\nتُختزل الدارة كلها إلى **حلقة بمقاومتين**! فنحصل على:\n$$V_L = E_{th} \\cdot \\dfrac{R_L}{R_{th} + R_L} \\qquad I_L = \\dfrac{E_{th}}{R_{th} + R_L}$$\nوهذه القيم **مطابقة بدقة الملّي فولت** لقيم الشبكة الكاملة.\n\n[مخطط للإدراج : يساراً، مقسّم الجهد الكامل ($E_1$، $R_1$، $R_2$) يغذّي $R_L$ بين A وB؛ يميناً، النموذج المكافئ $E_{th}$ على التوالي مع $R_{th}$ يغذّي $R_L$ نفسها؛ $V_L$ و$I_L$ بأسهم متطابقة في المخطّطين.]',
        en: '### Step 3: reconnect $R_L$\nThe whole circuit reduces to **a loop with two resistors**! We get:\n$$V_L = E_{th} \\cdot \\dfrac{R_L}{R_{th} + R_L} \\qquad I_L = \\dfrac{E_{th}}{R_{th} + R_L}$$\nThese values are **identical to the millivolt** to those of the complete network.\n\n[Diagram to insert: on the left, the complete voltage divider ($E_1$, $R_1$, $R_2$) feeding $R_L$ between A and B; on the right, the equivalent model $E_{th}$ in series with $R_{th}$ feeding the same $R_L$; $V_L$ and $I_L$ arrowed identically on both diagrams.]',
      },
    ],
    formula: '$E_{th} = V_{vide} \\quad \\cdot \\quad R_{th} = \\dfrac{R_1 R_2}{R_1 + R_2} \\quad \\cdot \\quad V_L = E_{th} \\cdot \\dfrac{R_L}{R_{th} + R_L}$',
    formulaVars: [
      { symbol: '$E_{th}$', meaning: { fr: 'Tension de Thévenin, à vide (entre A et B)', ar: 'جهد ثيفنان في الفراغ بين A وB', en: 'Thévenin voltage, open circuit (between A and B)' }, unit: '$\\text{V}$' },
      { symbol: '$R_{th}$', meaning: { fr: 'Résistance équivalente, sources éteintes', ar: 'المقاومة المكافئة بعد إطفاء المصادر', en: 'Equivalent resistance, sources turned off' }, unit: '$\\Omega$' },
      { symbol: '$I_N$', meaning: { fr: 'Courant de Norton $= E_{th} / R_{th}$', ar: 'تيار نورتن $= E_{th} / R_{th}$', en: 'Norton current $= E_{th} / R_{th}$' }, unit: '$\\text{mA}$' },
    ],
    examples: [
      {
        id: 'thevenin-divider',
        pageRef: 'Ex. 11.1',
        title: { fr: 'Réduction du pont diviseur (E₁, R₁, R₂)', ar: 'اختزال مقسّم الجهد إلى مكافئ ثيفنان (E₁, R₁, R₂)', en: 'Reducing the Voltage Divider (E₁, R₁, R₂)' },
        summary: {
          fr: 'Comparez le pont diviseur complet et son modèle ($E_{th}$, $R_{th}$) : $V_L$ et $I_L$ restent strictement identiques.',
          ar: 'قارن مقسّم الجهد الكامل بنموذجه ($E_{th}$، $R_{th}$): يبقى $V_L$ و$I_L$ متطابقين تماماً.',
          en: 'Compare the complete voltage divider with its model ($E_{th}$, $R_{th}$): $V_L$ and $I_L$ remain strictly identical.',
        },
        howItWorks: {
          fr: 'Pour simplifier le pont ($E_1$, $R_1$, $R_2$) vu par $R_L$ :\n\n1. **Débrancher $R_L$** et lire la tension à vide : $E_{th} = E_1 \\cdot \\dfrac{R_2}{R_1 + R_2}$.\n2. **Éteindre la source** : on remplace $E_1$ par un fil vers la masse. $R_1$ et $R_2$ se retrouvent alors en parallèle entre A et B : $R_{th} = R_1 \\parallel R_2$.\n3. **Rebrancher $R_L$** sur le couple ($E_{th}$, $R_{th}$) : le courant $I_L = \\dfrac{E_{th}}{R_{th} + R_L}$ et la tension $V_L$ sont strictement identiques à ceux du pont complet.',
          ar: 'لتبسيط المقسّم ($E_1$، $R_1$، $R_2$) كما تراه $R_L$:\n\n1. **افصل $R_L$** واقرأ الجهد دون حِمل: $E_{th} = E_1 \\cdot \\dfrac{R_2}{R_1 + R_2}$.\n2. **أطفئ المصدر**: استبدل $E_1$ بسلك نحو الأرضي. فتصبح $R_1$ و$R_2$ على التوازي بين A وB: $R_{th} = R_1 \\parallel R_2$.\n3. **أعِد وصل $R_L$** بالزوج ($E_{th}$، $R_{th}$): التيار $I_L = \\dfrac{E_{th}}{R_{th} + R_L}$ والجهد $V_L$ مطابقان تماماً لقيم المقسّم الكامل.',
          en: 'To simplify the divider ($E_1$, $R_1$, $R_2$) as seen by $R_L$:\n\n1. **Disconnect $R_L$** and read the open-circuit voltage: $E_{th} = E_1 \\cdot \\dfrac{R_2}{R_1 + R_2}$.\n2. **Turn off the source**: replace $E_1$ with a wire to ground. $R_1$ and $R_2$ then end up in parallel between A and B: $R_{th} = R_1 \\parallel R_2$.\n3. **Reconnect $R_L$** to the ($E_{th}$, $R_{th}$) pair: the current $I_L = \\dfrac{E_{th}}{R_{th} + R_L}$ and the voltage $V_L$ are strictly identical to those of the complete divider.',
        },
        components: ['E₁', 'R₁', 'R₂', 'R_L'],
      },
      {
        id: 'thevenin-dual-mesh',
        pageRef: 'Ex. 11.2',
        title: { fr: 'Thévenin sur un réseau à 2 sources (E₁, E₂)', ar: 'ثيفنان لشبكة بمصدرين (E₁, E₂)', en: 'Thévenin on a 2-Source Network (E₁, E₂)' },
        summary: {
          fr: 'Réduisez un réseau actif à deux piles en une seule source $E_{th}$, grâce à Millman et à $R_{th} = R_1 \\parallel R_2$.',
          ar: 'اختزل شبكة فعّالة ببطاريتين إلى مصدر واحد $E_{th}$، بفضل ميلمان و$R_{th} = R_1 \\parallel R_2$.',
          en: 'Reduce an active network with two batteries to a single source $E_{th}$, using Millman and $R_{th} = R_1 \\parallel R_2$.',
        },
        howItWorks: {
          fr: 'Deux sources, $E_1$ (via $R_1$) et $E_2$ (via $R_2$), alimentent ensemble le nœud de sortie A, sur lequel se branche $R_L$.\n\n1. **Tension à vide** ($R_L$ débranchée) : le théorème de Millman donne directement\n$$E_{th} = \\dfrac{E_1/R_1 + E_2/R_2}{1/R_1 + 1/R_2}$$\n2. **Résistance** : en éteignant $E_1$ et $E_2$ (mises à $0\\,\\text{V}$), $R_1$ et $R_2$ se retrouvent en parallèle vers la masse : $R_{th} = R_1 \\parallel R_2$.\n3. **Exploitation** : toute variation de $R_L$ se calcule ensuite en une seule division.',
          ar: 'مصدران، $E_1$ (عبر $R_1$) و$E_2$ (عبر $R_2$)، يغذّيان معاً عقدة الخرج A، التي تُوصل بها $R_L$.\n\n1. **الجهد دون حِمل** ($R_L$ مفصولة): تعطي مبرهنة ميلمان مباشرةً\n$$E_{th} = \\dfrac{E_1/R_1 + E_2/R_2}{1/R_1 + 1/R_2}$$\n2. **المقاومة**: بإطفاء $E_1$ و$E_2$ (أي جعلهما $0\\,\\text{V}$)، تصبح $R_1$ و$R_2$ على التوازي نحو الأرضي: $R_{th} = R_1 \\parallel R_2$.\n3. **الاستثمار**: يُحسب بعد ذلك أي تغيّر في $R_L$ بقسمة واحدة.',
          en: 'Two sources, $E_1$ (via $R_1$) and $E_2$ (via $R_2$), jointly feed the output node A, to which $R_L$ is connected.\n\n1. **Open-circuit voltage** ($R_L$ disconnected): Millman’s theorem gives directly\n$$E_{th} = \\dfrac{E_1/R_1 + E_2/R_2}{1/R_1 + 1/R_2}$$\n2. **Resistance**: turning off $E_1$ and $E_2$ (set to $0\\,\\text{V}$), $R_1$ and $R_2$ end up in parallel to ground: $R_{th} = R_1 \\parallel R_2$.\n3. **Use**: any change in $R_L$ can then be computed with a single division.',
        },
        components: ['E₁', 'E₂', 'R₁', 'R₂', 'R_L'],
      },
    ],
    prediction: {
      question: {
        fr: 'Un pont diviseur avec $E_1 = 12\\,\\text{V}$, $R_1 = 2\\,\\text{k}\\Omega$ et $R_2 = 2\\,\\text{k}\\Omega$ alimente une charge $R_L = 1\\,\\text{k}\\Omega$. Quels sont $E_{th}$ et $R_{th}$, vus par $R_L$ ?',
        ar: 'مقسّم جهد مع $E_1 = 12\\,\\text{V}$ و$R_1 = 2\\,\\text{k}\\Omega$ و$R_2 = 2\\,\\text{k}\\Omega$ يغذّي حِملاً $R_L = 1\\,\\text{k}\\Omega$. ما قيمتا $E_{th}$ و$R_{th}$ كما تراهما $R_L$؟',
        en: 'A voltage divider with $E_1 = 12\\,\\text{V}$, $R_1 = 2\\,\\text{k}\\Omega$ and $R_2 = 2\\,\\text{k}\\Omega$ feeds a load $R_L = 1\\,\\text{k}\\Omega$. What are $E_{th}$ and $R_{th}$, as seen by $R_L$?',
      },
      options: [
        { fr: '$E_{th} = 6{,}0\\,\\text{V}$ et $R_{th} = 1{,}0\\,\\text{k}\\Omega$ (donc $V_L = 3{,}0\\,\\text{V}$)', ar: '$E_{th} = 6.0\\,\\text{V}$ و$R_{th} = 1.0\\,\\text{k}\\Omega$ (إذن $V_L = 3.0\\,\\text{V}$)', en: '$E_{th} = 6.0\\,\\text{V}$ and $R_{th} = 1.0\\,\\text{k}\\Omega$ (so $V_L = 3.0\\,\\text{V}$)' },
        { fr: '$E_{th} = 6{,}0\\,\\text{V}$ et $R_{th} = 4{,}0\\,\\text{k}\\Omega$ ($R_1 + R_2$)', ar: '$E_{th} = 6.0\\,\\text{V}$ و$R_{th} = 4.0\\,\\text{k}\\Omega$ ($R_1 + R_2$)', en: '$E_{th} = 6.0\\,\\text{V}$ and $R_{th} = 4.0\\,\\text{k}\\Omega$ ($R_1 + R_2$)' },
        { fr: '$E_{th} = 12{,}0\\,\\text{V}$ et $R_{th} = 2{,}0\\,\\text{k}\\Omega$', ar: '$E_{th} = 12.0\\,\\text{V}$ و$R_{th} = 2.0\\,\\text{k}\\Omega$', en: '$E_{th} = 12.0\\,\\text{V}$ and $R_{th} = 2.0\\,\\text{k}\\Omega$' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : $E_{th} = 6{,}0\\,\\text{V}$ et $R_{th} = 1{,}0\\,\\text{k}\\Omega$.**\n\n1. **À vide**, le pont $2\\,\\text{k}\\Omega / 2\\,\\text{k}\\Omega$ divise $12\\,\\text{V}$ par 2 : $E_{th} = 6{,}0\\,\\text{V}$.\n2. **Source éteinte** ($E_1$ remplacée par un fil vers la masse) : $R_1$ et $R_2$ sont en parallèle, $R_{th} = 2\\,\\text{k}\\Omega \\parallel 2\\,\\text{k}\\Omega = 1{,}0\\,\\text{k}\\Omega$.\n3. **Sur $R_L = 1\\,\\text{k}\\Omega$** : $V_L = 6 \\times \\dfrac{1}{1 + 1} = 3{,}0\\,\\text{V}$ !',
        ar: '**الجواب: $E_{th} = 6.0\\,\\text{V}$ و$R_{th} = 1.0\\,\\text{k}\\Omega$.**\n\n1. **دون حِمل**، يقسم المقسّم $2\\,\\text{k}\\Omega / 2\\,\\text{k}\\Omega$ الجهد $12\\,\\text{V}$ على 2: $E_{th} = 6.0\\,\\text{V}$.\n2. **المصدر مطفأ** ($E_1$ مستبدلة بسلك نحو الأرضي): $R_1$ و$R_2$ على التوازي، $R_{th} = 2\\,\\text{k}\\Omega \\parallel 2\\,\\text{k}\\Omega = 1.0\\,\\text{k}\\Omega$.\n3. **على $R_L = 1\\,\\text{k}\\Omega$**: $V_L = 6 \\times \\dfrac{1}{1 + 1} = 3.0\\,\\text{V}$!',
        en: '**Answer: $E_{th} = 6.0\\,\\text{V}$ and $R_{th} = 1.0\\,\\text{k}\\Omega$.**\n\n1. **Open circuit**, the $2\\,\\text{k}\\Omega / 2\\,\\text{k}\\Omega$ divider halves $12\\,\\text{V}$: $E_{th} = 6.0\\,\\text{V}$.\n2. **Source turned off** ($E_1$ replaced by a wire to ground): $R_1$ and $R_2$ are in parallel, $R_{th} = 2\\,\\text{k}\\Omega \\parallel 2\\,\\text{k}\\Omega = 1.0\\,\\text{k}\\Omega$.\n3. **On $R_L = 1\\,\\text{k}\\Omega$**: $V_L = 6 \\times \\dfrac{1}{1 + 1} = 3.0\\,\\text{V}$!',
      },
    },
    teacherNote: {
      fr: '**Démonstration.** Basculez le bouton « Modèle équivalent Thévenin » sur la platine : $V_L$ et $I_L$ ne varient **pas d’un centième de volt** après la réduction !',
      ar: '**عرض عملي.** بدّل زرّ «النموذج المكافئ لثيفنان» على اللوحة: لا يتغيّر $V_L$ و$I_L$ **ولو بجزء من مئة من الفولت** بعد الاختزال!',
      en: '**Demonstration.** Flip the “Thévenin equivalent model” switch on the board: $V_L$ and $I_L$ do **not change by a hundredth of a volt** after the reduction!',
    },
  },
  {
    id: 12,
    slug: 'norton-duality',
    pageRef: 'Ch. 12 · Norton',
    title: {
      fr: 'Théorème de Norton et dualité (I_N, R_N)',
      ar: 'مبرهنة نورتن والازدواجية (I_N, R_N)',
      en: 'Norton’s Theorem and Duality (I_N, R_N)',
    },
    subtitle: {
      fr: 'Transformer toute source de tension réelle en une **source de courant idéale** $I_N$, en parallèle avec sa résistance $R_N = R_{th}$.',
      ar: 'حوّل أي مصدر جهد حقيقي إلى **مصدر تيار مثالي** $I_N$، على التوازي مع مقاومته $R_N = R_{th}$.',
      en: 'Turn any real voltage source into an **ideal current source** $I_N$, in parallel with its resistance $R_N = R_{th}$.',
    },
    analogyTitle: {
      fr: 'Pompe à pression (Thévenin) ou pompe à débit constant (Norton)',
      ar: 'مضخة ضغط (ثيفنان) مقابل مضخة تدفق ثابت (نورتن)',
      en: 'Pressure Pump (Thévenin) or Constant-Flow Pump (Norton)',
    },
    analogyText: {
      fr: 'Deux installations différentes produisent **exactement le même jet** sur votre robinet de charge $R_L$ :\n\n- **Thévenin** : une citerne en hauteur, avec un tuyau étroit ;\n- **Norton** : une pompe qui impose un débit fixe $I_N$, avec une soupape de dérivation $R_N$ en parallèle.',
      ar: 'منشأتان مختلفتان تنتجان **الدفق نفسه تماماً** على صنبور الحِمل $R_L$:\n\n- **ثيفنان**: خزّان مرتفع بأنبوب ضيّق؛\n- **نورتن**: مضخة تفرض تدفقاً ثابتاً $I_N$، مع صمّام تحويل $R_N$ على التوازي.',
      en: 'Two different installations produce **exactly the same jet** at your load tap $R_L$:\n\n- **Thévenin**: an elevated tank with a narrow pipe;\n- **Norton**: a pump imposing a fixed flow $I_N$, with a bypass valve $R_N$ in parallel.',
    },
    theory: [
      {
        fr: '### Étape 1 : le courant de Norton $I_N$\nCourt-circuitez (mentalement) les bornes de sortie A–B, en remplaçant $R_L$ par un fil. Le courant qui traverse ce court-circuit vaut exactement $I_N = I_{cc}$.',
        ar: '### الخطوة 1: تيار نورتن $I_N$\nاقصر (ذهنياً) طرفي الخرج A–B، باستبدال $R_L$ بسلك. التيار الذي يمرّ في هذا القصر يساوي تماماً $I_N = I_{sc}$.',
        en: '### Step 1: the Norton current $I_N$\n(Mentally) short the output terminals A–B, replacing $R_L$ with a wire. The current flowing through this short is exactly $I_N = I_{sc}$.',
      },
      {
        fr: '### Étape 2 : la résistance de Norton $R_N$\nElle est **strictement identique à $R_{th}$** ! Charge retirée et sources indépendantes éteintes, on obtient la même résistance équivalente entre A et B : $R_N = R_{th}$.',
        ar: '### الخطوة 2: مقاومة نورتن $R_N$\nهي **مطابقة تماماً لـ $R_{th}$**! مع نزع الحِمل وإطفاء المصادر المستقلة، نحصل على المقاومة المكافئة نفسها بين A وB: $R_N = R_{th}$.',
        en: '### Step 2: the Norton resistance $R_N$\nIt is **strictly identical to $R_{th}$**! With the load removed and independent sources turned off, you get the same equivalent resistance between A and B: $R_N = R_{th}$.',
      },
      {
        fr: '### Étape 3 : la dualité\nOn passe d’un modèle à l’autre grâce à la loi d’Ohm :\n$$I_N = \\dfrac{E_{th}}{R_{th}} \\qquad E_{th} = I_N \\cdot R_N$$\nAvec $R_L$ branchée, le modèle de Norton se traite par un simple **diviseur de courant** :\n$$I_L = I_N \\cdot \\dfrac{R_N}{R_N + R_L}$$',
        ar: '### الخطوة 3: الازدواجية\nننتقل من نموذج إلى آخر بقانون أوم:\n$$I_N = \\dfrac{E_{th}}{R_{th}} \\qquad E_{th} = I_N \\cdot R_N$$\nومع وصل $R_L$، يُعالَج نموذج نورتن بـ**مقسّم تيار** بسيط:\n$$I_L = I_N \\cdot \\dfrac{R_N}{R_N + R_L}$$',
        en: '### Step 3: duality\nYou go from one model to the other using Ohm’s law:\n$$I_N = \\dfrac{E_{th}}{R_{th}} \\qquad E_{th} = I_N \\cdot R_N$$\nWith $R_L$ connected, the Norton model is handled with a simple **current divider**:\n$$I_L = I_N \\cdot \\dfrac{R_N}{R_N + R_L}$$',
      },
      {
        fr: '### L’atout majeur de Norton\nQuand plusieurs branches sources sont **en parallèle**, il suffit d’additionner leurs courants de Norton, $I_{N,tot} = I_{N1} + I_{N2}$, et de combiner $R_N = R_1 \\parallel R_2$.',
        ar: '### الميزة الكبرى لنورتن\nعندما تكون عدة فروع مصادر **على التوازي**، يكفي جمع تيارات نورتن الخاصة بها، $I_{N,tot} = I_{N1} + I_{N2}$، وتركيب $R_N = R_1 \\parallel R_2$.',
        en: '### Norton’s major advantage\nWhen several source branches are **in parallel**, you simply add their Norton currents, $I_{N,tot} = I_{N1} + I_{N2}$, and combine $R_N = R_1 \\parallel R_2$.',
      },
    ],
    formula: '$I_N = \\dfrac{E_{th}}{R_{th}} \\quad \\cdot \\quad R_N = R_{th} \\quad \\cdot \\quad I_L = I_N \\cdot \\dfrac{R_N}{R_N + R_L}$',
    formulaVars: [
      { symbol: '$I_N$', meaning: { fr: 'Courant de court-circuit de Norton', ar: 'تيار القصر لنورتن', en: 'Norton short-circuit current' }, unit: '$\\text{mA}$' },
      { symbol: '$R_N$', meaning: { fr: 'Résistance en parallèle ($= R_{th}$)', ar: 'المقاومة على التوازي ($= R_{th}$)', en: 'Parallel resistance ($= R_{th}$)' }, unit: '$\\Omega$' },
      { symbol: '$I_L$', meaning: { fr: 'Courant dérivé vers la charge $R_L$', ar: 'التيار المحوَّل نحو الحِمل $R_L$', en: 'Current diverted to the load $R_L$' }, unit: '$\\text{mA}$' },
    ],
    examples: [
      {
        id: 'norton-divider',
        pageRef: 'Ex. 12.1',
        title: { fr: 'Dualité sur le pont diviseur (I_N // R_N)', ar: 'الازدواجية على مقسّم الجهد (I_N // R_N)', en: 'Duality on the Voltage Divider (I_N // R_N)' },
        summary: {
          fr: 'Transformez ($E_{th}$, $R_{th}$) en ($I_N$, $R_N$) et vérifiez que le diviseur de courant donne exactement les mêmes $V_L$ et $I_L$.',
          ar: 'حوّل ($E_{th}$، $R_{th}$) إلى ($I_N$، $R_N$) وتحقّق من أن مقسّم التيار يعطي القيم نفسها تماماً لـ $V_L$ و$I_L$.',
          en: 'Transform ($E_{th}$, $R_{th}$) into ($I_N$, $R_N$) and check that the current divider gives exactly the same $V_L$ and $I_L$.',
        },
        howItWorks: {
          fr: '1. **Court-circuit de A–B.** $R_2$ se retrouve à $0\\,\\text{V}$ et tout le courant $E_1/R_1$ passe dans le court-circuit.\n2. **Modèle de Norton.** Le pont ($E_1$, $R_1$, $R_2$) se réduit donc à une source de courant $I_N = E_1/R_1$, en parallèle avec $R_N = R_1 \\parallel R_2$.\n3. **Diviseur de courant.** Au nœud A, ce débit constant $I_N$ se partage entre $R_N$ et la charge $R_L$ :\n$$I_L = I_N \\cdot \\dfrac{R_N}{R_N + R_L}$$\n\nOn retrouve exactement les mêmes $V_L$ et $I_L$ qu’avec Thévenin.',
          ar: '1. **قصر A–B.** تصبح $R_2$ عند $0\\,\\text{V}$ ويمرّ كل التيار $E_1/R_1$ في القصر.\n2. **نموذج نورتن.** يُختزل المقسّم ($E_1$، $R_1$، $R_2$) إذن إلى مصدر تيار $I_N = E_1/R_1$، على التوازي مع $R_N = R_1 \\parallel R_2$.\n3. **مقسّم التيار.** عند العقدة A، يتوزّع هذا التدفق الثابت $I_N$ بين $R_N$ والحِمل $R_L$:\n$$I_L = I_N \\cdot \\dfrac{R_N}{R_N + R_L}$$\n\nونحصل على $V_L$ و$I_L$ نفسيهما تماماً كما مع ثيفنان.',
          en: '1. **Short A–B.** $R_2$ ends up at $0\\,\\text{V}$ and the entire current $E_1/R_1$ flows through the short.\n2. **Norton model.** The divider ($E_1$, $R_1$, $R_2$) therefore reduces to a current source $I_N = E_1/R_1$, in parallel with $R_N = R_1 \\parallel R_2$.\n3. **Current divider.** At node A, this constant flow $I_N$ splits between $R_N$ and the load $R_L$:\n$$I_L = I_N \\cdot \\dfrac{R_N}{R_N + R_L}$$\n\nYou get exactly the same $V_L$ and $I_L$ as with Thévenin.',
        },
        components: ['I_N', 'R_N', 'R_L'],
      },
      {
        id: 'norton-parallel-combine',
        pageRef: 'Ex. 12.2',
        title: { fr: 'Addition de 2 sources en parallèle (I_N1 + I_N2)', ar: 'جمع مصدرين متوازيين بطريقة نورتن (I_N1 + I_N2)', en: 'Adding 2 Sources in Parallel (I_N1 + I_N2)' },
        summary: {
          fr: 'Additionnez deux branches sources ($E_1/R_1 + E_2/R_2$) en un seul courant $I_{N,tot}$ pour résoudre un réseau en 3 secondes.',
          ar: 'اجمع فرعين مصدرين ($E_1/R_1 + E_2/R_2$) في تيار واحد $I_{N,tot}$ لحلّ شبكة في 3 ثوانٍ.',
          en: 'Add two source branches ($E_1/R_1 + E_2/R_2$) into a single current $I_{N,tot}$ to solve a network in 3 seconds.',
        },
        howItWorks: {
          fr: 'Deux sources, $E_1$ (via $R_1$) et $E_2$ (via $R_2$), convergent vers le nœud A.\n\n1. **Conversion.** Norton transforme chaque branche en source de courant : $I_{N1} = E_1/R_1$ et $I_{N2} = E_2/R_2$.\n2. **Addition.** Ces sources étant en parallèle sur le nœud A, leurs courants s’additionnent : $I_{N,tot} = I_{N1} + I_{N2}$. La résistance globale vaut $R_N = R_1 \\parallel R_2$.\n3. **Exploitation.** On en déduit immédiatement $E_{th} = I_{N,tot} \\cdot R_N$, puis $V_L$ et $I_L$ sur la charge $R_L$.',
          ar: 'مصدران، $E_1$ (عبر $R_1$) و$E_2$ (عبر $R_2$)، يلتقيان عند العقدة A.\n\n1. **التحويل.** يحوّل نورتن كل فرع إلى مصدر تيار: $I_{N1} = E_1/R_1$ و$I_{N2} = E_2/R_2$.\n2. **الجمع.** بما أن هذين المصدرين على التوازي عند العقدة A، يُجمع تياراهما: $I_{N,tot} = I_{N1} + I_{N2}$. والمقاومة الإجمالية $R_N = R_1 \\parallel R_2$.\n3. **الاستثمار.** نستنتج فوراً $E_{th} = I_{N,tot} \\cdot R_N$، ثم $V_L$ و$I_L$ على الحِمل $R_L$.',
          en: 'Two sources, $E_1$ (via $R_1$) and $E_2$ (via $R_2$), converge on node A.\n\n1. **Conversion.** Norton turns each branch into a current source: $I_{N1} = E_1/R_1$ and $I_{N2} = E_2/R_2$.\n2. **Addition.** Since these sources are in parallel at node A, their currents add up: $I_{N,tot} = I_{N1} + I_{N2}$. The overall resistance is $R_N = R_1 \\parallel R_2$.\n3. **Use.** You immediately deduce $E_{th} = I_{N,tot} \\cdot R_N$, then $V_L$ and $I_L$ on the load $R_L$.',
        },
        components: ['E₁', 'E₂', 'R₁', 'R₂', 'R_L'],
      },
    ],
    prediction: {
      question: {
        fr: 'Un générateur de Thévenin a pour caractéristiques $E_{th} = 10\\,\\text{V}$ et $R_{th} = 500\\,\\Omega$. Quel est son modèle équivalent de Norton ?',
        ar: 'مولّد ثيفنان خصائصه $E_{th} = 10\\,\\text{V}$ و$R_{th} = 500\\,\\Omega$. ما نموذجه المكافئ لنورتن؟',
        en: 'A Thévenin source has $E_{th} = 10\\,\\text{V}$ and $R_{th} = 500\\,\\Omega$. What is its equivalent Norton model?',
      },
      options: [
        { fr: '$I_N = 20\\,\\text{mA}$ en parallèle avec $R_N = 500\\,\\Omega$', ar: '$I_N = 20\\,\\text{mA}$ على التوازي مع $R_N = 500\\,\\Omega$', en: '$I_N = 20\\,\\text{mA}$ in parallel with $R_N = 500\\,\\Omega$' },
        { fr: '$I_N = 20\\,\\text{mA}$ en série avec $R_N = 500\\,\\Omega$', ar: '$I_N = 20\\,\\text{mA}$ على التوالي مع $R_N = 500\\,\\Omega$', en: '$I_N = 20\\,\\text{mA}$ in series with $R_N = 500\\,\\Omega$' },
        { fr: '$I_N = 5\\,\\text{mA}$ en parallèle avec $R_N = 2\\,\\text{k}\\Omega$', ar: '$I_N = 5\\,\\text{mA}$ على التوازي مع $R_N = 2\\,\\text{k}\\Omega$', en: '$I_N = 5\\,\\text{mA}$ in parallel with $R_N = 2\\,\\text{k}\\Omega$' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : $I_N = 20\\,\\text{mA}$ en parallèle avec $R_N = 500\\,\\Omega$.**\n\n- $I_N = \\dfrac{E_{th}}{R_{th}} = \\dfrac{10\\,\\text{V}}{500\\,\\Omega} = 0{,}020\\,\\text{A} = 20\\,\\text{mA}$ ;\n- $R_N = R_{th} = 500\\,\\Omega$, placée **EN PARALLÈLE** avec la source de courant.',
        ar: '**الجواب: $I_N = 20\\,\\text{mA}$ على التوازي مع $R_N = 500\\,\\Omega$.**\n\n- $I_N = \\dfrac{E_{th}}{R_{th}} = \\dfrac{10\\,\\text{V}}{500\\,\\Omega} = 0.020\\,\\text{A} = 20\\,\\text{mA}$؛\n- $R_N = R_{th} = 500\\,\\Omega$، موضوعة **على التوازي** مع مصدر التيار.',
        en: '**Answer: $I_N = 20\\,\\text{mA}$ in parallel with $R_N = 500\\,\\Omega$.**\n\n- $I_N = \\dfrac{E_{th}}{R_{th}} = \\dfrac{10\\,\\text{V}}{500\\,\\Omega} = 0.020\\,\\text{A} = 20\\,\\text{mA}$;\n- $R_N = R_{th} = 500\\,\\Omega$, placed **IN PARALLEL** with the current source.',
      },
    },
    teacherNote: {
      fr: '**À faire remarquer.** Même à vide ($R_L$ débranchée), le modèle de Norton **dissipe de l’énergie** dans $R_N$. Pourtant, vue de l’extérieur (entre A et B), sa caractéristique tension-courant reste **strictement identique** à celle du modèle de Thévenin.\n\n[Note pédagogique : les deux modèles sont équivalents **vus des bornes A–B** seulement. Ils ne décrivent pas ce qui se passe réellement à l’intérieur du générateur : l’équivalence porte sur la relation $V_{AB}(I)$, pas sur les pertes internes.]',
      ar: '**يُلفت الانتباه إلى أن** نموذج نورتن، حتى دون حِمل ($R_L$ مفصولة)، **يبدّد طاقة** في $R_N$. ومع ذلك، من الخارج (بين A وB)، تبقى خاصيّته جهد–تيار **مطابقة تماماً** لخاصيّة نموذج ثيفنان.\n\n[ملاحظة تربوية : النموذجان متكافئان **من جهة الطرفين A–B** فقط. ولا يصفان ما يحدث فعلاً داخل المولّد: فالتكافؤ يخصّ العلاقة $V_{AB}(I)$، لا الخسائر الداخلية.]',
      en: '**Point this out.** Even unloaded ($R_L$ disconnected), the Norton model **dissipates energy** in $R_N$. Yet, seen from outside (between A and B), its voltage-current characteristic remains **strictly identical** to that of the Thévenin model.\n\n[Teaching note: the two models are equivalent **as seen from terminals A–B** only. They do not describe what actually happens inside the source: the equivalence concerns the relation $V_{AB}(I)$, not the internal losses.]',
    },
  },
  {
    id: 13,
    slug: 'superposition-theorem',
    pageRef: 'Ch. 13 · Superposition',
    title: {
      fr: 'Théorème de superposition (réseaux à 2 sources)',
      ar: 'مبرهنة التراكب (تحليل الشبكات متعددة المصادر)',
      en: 'Superposition Theorem (2-Source Networks)',
    },
    subtitle: {
      fr: 'Résoudre un circuit à plusieurs générateurs en étudiant **chaque source isolément**, puis en **additionnant algébriquement** leurs effets.',
      ar: 'حُلّ دارة بعدة مولّدات بدراسة **كل مصدر على حدة**، ثم **جمع آثارها جبرياً**.',
      en: 'Solve a circuit with several sources by studying **each source on its own**, then **adding their effects algebraically**.',
    },
    analogyTitle: {
      fr: 'Deux vagues qui se croisent dans un canal',
      ar: 'موجتان تتلاقيان في قناة مائية',
      en: 'Two Waves Crossing in a Canal',
    },
    analogyText: {
      fr: 'Deux pierres tombent dans un bassin. La hauteur de l’eau en un point A est simplement **la somme** de la vague créée par la pierre 1 seule et de la vague créée par la pierre 2 seule.',
      ar: 'تسقط حجرتان في حوض. ارتفاع الماء في نقطة A هو ببساطة **مجموع** الموجة التي تُحدثها الحجرة 1 وحدها والموجة التي تُحدثها الحجرة 2 وحدها.',
      en: 'Two stones fall into a pond. The water height at a point A is simply **the sum** of the wave created by stone 1 alone and the wave created by stone 2 alone.',
    },
    theory: [
      {
        fr: '### Le principe de linéarité\nDans tout circuit composé uniquement de **résistances et de sources indépendantes**, chaque potentiel $V_A$ et chaque courant $I_k$ varie **proportionnellement** aux sources.',
        ar: '### مبدأ الخطّية\nفي أي دارة مكوّنة فقط من **مقاومات ومصادر مستقلة**، يتغيّر كل كمون $V_A$ وكل تيار $I_k$ **تناسبياً** مع المصادر.',
        en: '### The principle of linearity\nIn any circuit made only of **resistors and independent sources**, every potential $V_A$ and every current $I_k$ varies **proportionally** to the sources.',
      },
      {
        fr: '### Comment « éteindre » une source\n- **Source de tension** mise à $0\\,\\text{V}$ : elle devient un **fil** (court-circuit). Surtout, ne débranchez pas la branche !\n- **Source de courant** mise à $0\\,\\text{A}$ : elle devient au contraire un **circuit ouvert**.',
        ar: '### كيف «نطفئ» مصدراً\n- **مصدر جهد** نجعله $0\\,\\text{V}$: يصبح **سلكاً** (قصراً). وإياك أن تفصل الفرع!\n- **مصدر تيار** نجعله $0\\,\\text{A}$: يصبح على العكس **دارة مفتوحة**.',
        en: '### How to “turn off” a source\n- **Voltage source** set to $0\\,\\text{V}$: it becomes a **wire** (short circuit). Above all, do not disconnect the branch!\n- **Current source** set to $0\\,\\text{A}$: on the contrary, it becomes an **open circuit**.',
      },
      {
        fr: '### La méthode en 3 temps\n1. Calculez $V_A\'$ et $I\'$ avec $E_1$ seule ($E_2 = 0\\,\\text{V}$).\n2. Calculez $V_A\'\'$ et $I\'\'$ avec $E_2$ seule ($E_1 = 0\\,\\text{V}$).\n3. Additionnez **avec les signes** : $V_A = V_A\' + V_A\'\'$ et $I_k = I_k\' + I_k\'\'$.',
        ar: '### الطريقة في 3 مراحل\n1. احسب $V_A\'$ و$I\'$ مع $E_1$ وحدها ($E_2 = 0\\,\\text{V}$).\n2. احسب $V_A\'\'$ و$I\'\'$ مع $E_2$ وحدها ($E_1 = 0\\,\\text{V}$).\n3. اجمع **مع الإشارات**: $V_A = V_A\' + V_A\'\'$ و$I_k = I_k\' + I_k\'\'$.',
        en: '### The 3-step method\n1. Compute $V_A\'$ and $I\'$ with $E_1$ alone ($E_2 = 0\\,\\text{V}$).\n2. Compute $V_A\'\'$ and $I\'\'$ with $E_2$ alone ($E_1 = 0\\,\\text{V}$).\n3. Add **with signs**: $V_A = V_A\' + V_A\'\'$ and $I_k = I_k\' + I_k\'\'$.',
      },
      {
        fr: '### Attention aux puissances !\nLa superposition s’applique aux **tensions** et aux **courants**, mais **jamais directement aux puissances**, car $P = R \\cdot I^2$ n’est pas une relation linéaire.',
        ar: '### احذر القدرات!\nينطبق التراكب على **الجهود** و**التيارات**، لكن **لا ينطبق أبداً مباشرةً على القدرات**، لأن $P = R \\cdot I^2$ ليست علاقة خطّية.',
        en: '### Beware of power!\nSuperposition applies to **voltages** and **currents**, but **never directly to power**, because $P = R \\cdot I^2$ is not a linear relation.',
      },
    ],
    formula: '$V_A = V_A(E_1 \\text{ seule}) + V_A(E_2 \\text{ seule}) \\quad \\cdot \\quad I_k = I_k\' + I_k\'\' \\quad (P \\neq P\' + P\'\')$',
    formulaVars: [
      { symbol: '$V_A\'$', meaning: { fr: 'Contribution au nœud A de $E_1$ seule ($E_2 = 0\\,\\text{V}$)', ar: 'مساهمة $E_1$ وحدها عند العقدة A ($E_2 = 0\\,\\text{V}$)', en: 'Contribution at node A from $E_1$ alone ($E_2 = 0\\,\\text{V}$)' }, unit: '$\\text{V}$' },
      { symbol: '$V_A\'\'$', meaning: { fr: 'Contribution au nœud A de $E_2$ seule ($E_1 = 0\\,\\text{V}$)', ar: 'مساهمة $E_2$ وحدها عند العقدة A ($E_1 = 0\\,\\text{V}$)', en: 'Contribution at node A from $E_2$ alone ($E_1 = 0\\,\\text{V}$)' }, unit: '$\\text{V}$' },
      { symbol: '$I_3$', meaning: { fr: 'Courant réel total $I_3\' + I_3\'\'$ dans $R_3$', ar: 'التيار الحقيقي الكلي $I_3\' + I_3\'\'$ في $R_3$', en: 'Actual total current $I_3\' + I_3\'\'$ in $R_3$' }, unit: '$\\text{mA}$' },
    ],
    examples: [
      {
        id: 'superposition-sum',
        pageRef: 'Ex. 13.1',
        title: { fr: 'Addition directe de 2 contributions (E₁ + E₂)', ar: 'جمع مباشر لمساهمتين (E₁ + E₂)', en: 'Direct Addition of 2 Contributions (E₁ + E₂)' },
        summary: {
          fr: 'Basculez entre « $E_1$ seule », « $E_2$ seule » et « Les deux » : vous constaterez que $V_A\' + V_A\'\' = V_A$ au centième près.',
          ar: 'بدّل بين «$E_1$ وحدها» و«$E_2$ وحدها» و«الاثنتان»: ستلاحظ أن $V_A\' + V_A\'\' = V_A$ بدقة الجزء من المئة.',
          en: 'Switch between “$E_1$ alone”, “$E_2$ alone” and “Both”: you will see that $V_A\' + V_A\'\' = V_A$ to the hundredth.',
        },
        howItWorks: {
          fr: 'Réseau symétrique : $R_1 = R_2 = R_3 = 1\\,\\text{k}\\Omega$.\n\n1. **$E_1 = 12\\,\\text{V}$ seule** ($E_2$ remplacée par un fil) : $R_2$ et $R_3$ forment $500\\,\\Omega$ en parallèle vers la masse. $E_1$ voit un diviseur $1\\,\\text{k}\\Omega / 500\\,\\Omega$, d’où $V_A\' = 4{,}00\\,\\text{V}$.\n2. **$E_2 = 6\\,\\text{V}$ seule** ($E_1$ mise à $0\\,\\text{V}$) : $R_1 \\parallel R_3 = 500\\,\\Omega$, d’où $V_A\'\' = 2{,}00\\,\\text{V}$.\n3. **Les deux sources actives** : le nœud A s’établit exactement à $V_A = 4{,}00 + 2{,}00 = 6{,}00\\,\\text{V}$, et $I_3 = 4{,}00 + 2{,}00 = 6{,}00\\,\\text{mA}$.\n\n[Note pédagogique : pour le premier calcul, $V_A\' = 12 \\times \\dfrac{500}{1000 + 500} = 4{,}00\\,\\text{V}$ ; pour le second, $V_A\'\' = 6 \\times \\dfrac{500}{1000 + 500} = 2{,}00\\,\\text{V}$.]',
          ar: 'شبكة متناظرة: $R_1 = R_2 = R_3 = 1\\,\\text{k}\\Omega$.\n\n1. **$E_1 = 12\\,\\text{V}$ وحدها** ($E_2$ مستبدلة بسلك): تشكّل $R_2$ و$R_3$ مقاومة $500\\,\\Omega$ على التوازي نحو الأرضي. ترى $E_1$ مقسّماً $1\\,\\text{k}\\Omega / 500\\,\\Omega$، ومنه $V_A\' = 4.00\\,\\text{V}$.\n2. **$E_2 = 6\\,\\text{V}$ وحدها** ($E_1$ عند $0\\,\\text{V}$): $R_1 \\parallel R_3 = 500\\,\\Omega$، ومنه $V_A\'\' = 2.00\\,\\text{V}$.\n3. **المصدران فعّالان**: تستقرّ العقدة A تماماً عند $V_A = 4.00 + 2.00 = 6.00\\,\\text{V}$، و$I_3 = 4.00 + 2.00 = 6.00\\,\\text{mA}$.\n\n[ملاحظة تربوية : للحساب الأول، $V_A\' = 12 \\times \\dfrac{500}{1000 + 500} = 4.00\\,\\text{V}$؛ وللثاني، $V_A\'\' = 6 \\times \\dfrac{500}{1000 + 500} = 2.00\\,\\text{V}$.]',
          en: 'Symmetrical network: $R_1 = R_2 = R_3 = 1\\,\\text{k}\\Omega$.\n\n1. **$E_1 = 12\\,\\text{V}$ alone** ($E_2$ replaced by a wire): $R_2$ and $R_3$ form $500\\,\\Omega$ in parallel to ground. $E_1$ sees a $1\\,\\text{k}\\Omega / 500\\,\\Omega$ divider, hence $V_A\' = 4.00\\,\\text{V}$.\n2. **$E_2 = 6\\,\\text{V}$ alone** ($E_1$ set to $0\\,\\text{V}$): $R_1 \\parallel R_3 = 500\\,\\Omega$, hence $V_A\'\' = 2.00\\,\\text{V}$.\n3. **Both sources active**: node A settles at exactly $V_A = 4.00 + 2.00 = 6.00\\,\\text{V}$, and $I_3 = 4.00 + 2.00 = 6.00\\,\\text{mA}$.\n\n[Teaching note: for the first calculation, $V_A\' = 12 \\times \\dfrac{500}{1000 + 500} = 4.00\\,\\text{V}$; for the second, $V_A\'\' = 6 \\times \\dfrac{500}{1000 + 500} = 2.00\\,\\text{V}$.]',
        },
        components: ['E₁', 'E₂', 'R₁', 'R₂', 'R₃'],
      },
      {
        id: 'superposition-opposing',
        pageRef: 'Ex. 13.2',
        title: { fr: 'Courants partiels de signes opposés', ar: 'تيارات جزئية متعاكسة الإشارة', en: 'Partial Currents of Opposite Signs' },
        summary: {
          fr: 'Observez comment $E_1$ pousse du courant à rebours dans $R_2$ ($-I_2\'$), et comment l’addition algébrique avec $+I_2\'\'$ le corrige automatiquement.',
          ar: 'لاحظ كيف تدفع $E_1$ تياراً معاكساً في $R_2$ ($-I_2\'$)، وكيف يصحّحه الجمع الجبري مع $+I_2\'\'$ تلقائياً.',
          en: 'Watch how $E_1$ pushes current backward through $R_2$ ($-I_2\'$), and how the algebraic addition with $+I_2\'\'$ corrects it automatically.',
        },
        howItWorks: {
          fr: 'Ici, $E_1 = 15\\,\\text{V}$ est bien plus forte que $E_2 = 3\\,\\text{V}$, et les résistances sont dissymétriques.\n\n1. **État « $E_1$ seule »** : le courant $I_2\'$ est négatif ; il s’écoule de A vers la masse à travers $R_2$.\n2. **État « $E_2$ seule »** : $E_2$ injecte au contraire un courant positif $I_2\'\'$, de $R_2$ vers A.\n3. **Superposition** : la somme algébrique $I_2 = I_2\' + I_2\'\'$ reste **négative**.\n\n**Interprétation** : dans le circuit réel, $E_1$ impose $V_A > E_2$ et **refoule** du courant dans la branche 2.',
          ar: 'هنا تكون $E_1 = 15\\,\\text{V}$ أقوى بكثير من $E_2 = 3\\,\\text{V}$، والمقاومات غير متناظرة.\n\n1. **حالة «$E_1$ وحدها»**: التيار $I_2\'$ سالب؛ يسري من A نحو الأرضي عبر $R_2$.\n2. **حالة «$E_2$ وحدها»**: تحقن $E_2$ على العكس تياراً موجباً $I_2\'\'$، من $R_2$ نحو A.\n3. **التراكب**: يبقى المجموع الجبري $I_2 = I_2\' + I_2\'\'$ **سالباً**.\n\n**التفسير**: في الدارة الحقيقية، تفرض $E_1$ أن $V_A > E_2$ و**تدفع** تياراً عائداً في الفرع 2.',
          en: 'Here, $E_1 = 15\\,\\text{V}$ is much stronger than $E_2 = 3\\,\\text{V}$, and the resistors are asymmetrical.\n\n1. **“$E_1$ alone” state**: the current $I_2\'$ is negative; it flows from A to ground through $R_2$.\n2. **“$E_2$ alone” state**: $E_2$, on the contrary, injects a positive current $I_2\'\'$, from $R_2$ toward A.\n3. **Superposition**: the algebraic sum $I_2 = I_2\' + I_2\'\'$ stays **negative**.\n\n**Interpretation**: in the real circuit, $E_1$ imposes $V_A > E_2$ and **pushes current back** into branch 2.',
        },
        components: ['E₁ (15V)', 'E₂ (3V)', 'R₁', 'R₂', 'R₃'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans un circuit linéaire à 2 sources, $E_1$ seule donne $I_3\' = +4\\,\\text{mA}$ et $E_2$ seule donne $I_3\'\' = +2\\,\\text{mA}$. Quelle est la puissance dans $R_3$ ($1\\,\\text{k}\\Omega$) lorsque les deux sources agissent ensemble ?',
        ar: 'في دارة خطّية بمصدرين، تعطي $E_1$ وحدها $I_3\' = +4\\,\\text{mA}$ وتعطي $E_2$ وحدها $I_3\'\' = +2\\,\\text{mA}$. ما القدرة في $R_3$ ($1\\,\\text{k}\\Omega$) عندما يعمل المصدران معاً؟',
        en: 'In a linear 2-source circuit, $E_1$ alone gives $I_3\' = +4\\,\\text{mA}$ and $E_2$ alone gives $I_3\'\' = +2\\,\\text{mA}$. What is the power in $R_3$ ($1\\,\\text{k}\\Omega$) when both sources act together?',
      },
      options: [
        { fr: '$36\\,\\text{mW}$ (car $I_3 = 4 + 2 = 6\\,\\text{mA}$, donc $P = R \\cdot I_3^2 = 1\\,\\text{k}\\Omega \\times 0{,}006^2$)', ar: '$36\\,\\text{mW}$ (لأن $I_3 = 4 + 2 = 6\\,\\text{mA}$، إذن $P = R \\cdot I_3^2 = 1\\,\\text{k}\\Omega \\times 0.006^2$)', en: '$36\\,\\text{mW}$ (since $I_3 = 4 + 2 = 6\\,\\text{mA}$, so $P = R \\cdot I_3^2 = 1\\,\\text{k}\\Omega \\times 0.006^2$)' },
        { fr: '$20\\,\\text{mW}$ (somme de $P\' = 16\\,\\text{mW}$ et $P\'\' = 4\\,\\text{mW}$)', ar: '$20\\,\\text{mW}$ (مجموع $P\' = 16\\,\\text{mW}$ و$P\'\' = 4\\,\\text{mW}$)', en: '$20\\,\\text{mW}$ (sum of $P\' = 16\\,\\text{mW}$ and $P\'\' = 4\\,\\text{mW}$)' },
        { fr: '$12\\,\\text{mW}$', ar: '$12\\,\\text{mW}$', en: '$12\\,\\text{mW}$' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : $36\\,\\text{mW}$.**\n\n1. On additionne **d’abord les courants** : $I_3 = 4 + 2 = 6\\,\\text{mA}$.\n2. On calcule **ensuite** la puissance : $P = 1000 \\times (0{,}006)^2 = 36\\,\\text{mW}$.\n\nEt non $16 + 4 = 20\\,\\text{mW}$ !',
        ar: '**الجواب: $36\\,\\text{mW}$.**\n\n1. نجمع **التيارات أولاً**: $I_3 = 4 + 2 = 6\\,\\text{mA}$.\n2. **ثم** نحسب القدرة: $P = 1000 \\times (0.006)^2 = 36\\,\\text{mW}$.\n\nوليس $16 + 4 = 20\\,\\text{mW}$!',
        en: '**Answer: $36\\,\\text{mW}$.**\n\n1. Add **the currents first**: $I_3 = 4 + 2 = 6\\,\\text{mA}$.\n2. **Then** compute the power: $P = 1000 \\times (0.006)^2 = 36\\,\\text{mW}$.\n\nNot $16 + 4 = 20\\,\\text{mW}$!',
      },
    },
    teacherNote: {
      fr: '**Conseil.** Utilisez les trois boutons de mode (« $E_1$ seule », « $E_2$ seule », « Superposition réelle ») pour faire calculer $V_A\' + V_A\'\'$ de tête, avant d’afficher le résultat final.',
      ar: '**نصيحة.** استعمل أزرار الأوضاع الثلاثة («$E_1$ وحدها»، «$E_2$ وحدها»، «التراكب الحقيقي») ليحسب الطلاب $V_A\' + V_A\'\'$ ذهنياً قبل عرض النتيجة النهائية.',
      en: '**Tip.** Use the three mode buttons (“$E_1$ alone”, “$E_2$ alone”, “Actual superposition”) to have students compute $V_A\' + V_A\'\'$ in their heads before showing the final result.',
    },
  },
  {
    id: 14,
    slug: 'mixed-series-parallel',
    pageRef: 'Ch. 14 · Mixte & Adaptation',
    title: {
      fr: 'Circuits mixtes série-parallèle et adaptation',
      ar: 'الدارات المختلطة (توالي–توازي) ومواءمة القدرة',
      en: 'Mixed Series-Parallel Circuits and Matching',
    },
    subtitle: {
      fr: 'Réduire **étape par étape** un réseau combinant série et parallèle, et découvrir le **théorème du transfert maximal de puissance**.',
      ar: 'اختزل **خطوةً بخطوة** شبكة تجمع التوالي والتوازي، واكتشف **مبرهنة النقل الأقصى للقدرة**.',
      en: 'Reduce a network combining series and parallel **step by step**, and discover the **maximum power transfer theorem**.',
    },
    analogyTitle: {
      fr: 'Un tronc commun suivi d’une fourche à 2 canaux',
      ar: 'مجرى رئيسي واحد يتفرّع إلى قناتين متوازيتين',
      en: 'A Common Trunk Followed by a 2-Channel Fork',
    },
    analogyText: {
      fr: 'Toute l’eau traverse d’abord l’étranglement $R_1$ (en série), puis arrive à l’embranchement A, où elle se répartit entre deux sorties parallèles $R_2$ et $R_3$, vers le bassin à $0\\,\\text{V}$.',
      ar: 'يعبر كل الماء أولاً الاختناق $R_1$ (على التوالي)، ثم يصل إلى التفرّع A، حيث يتوزّع بين مخرجين متوازيين $R_2$ و$R_3$، نحو الحوض عند $0\\,\\text{V}$.',
      en: 'All the water first passes through the constriction $R_1$ (in series), then reaches junction A, where it splits between two parallel outlets $R_2$ and $R_3$, toward the basin at $0\\,\\text{V}$.',
    },
    theory: [
      {
        fr: '### Règle d’or de la réduction\nOn simplifie toujours **de l’intérieur vers l’extérieur** :\n\n1. calculer d’abord le bloc parallèle : $R_{23} = \\dfrac{R_2 \\cdot R_3}{R_2 + R_3}$ ;\n2. l’ajouter ensuite en série avec $R_1$ : $R_{eq} = R_1 + R_{23}$.',
        ar: '### القاعدة الذهبية للاختزال\nنبسّط دائماً **من الداخل إلى الخارج**:\n\n1. نحسب أولاً الكتلة المتوازية: $R_{23} = \\dfrac{R_2 \\cdot R_3}{R_2 + R_3}$؛\n2. ثم نضيفها على التوالي مع $R_1$: $R_{eq} = R_1 + R_{23}$.',
        en: '### Golden rule of reduction\nAlways simplify **from the inside out**:\n\n1. first compute the parallel block: $R_{23} = \\dfrac{R_2 \\cdot R_3}{R_2 + R_3}$;\n2. then add it in series with $R_1$: $R_{eq} = R_1 + R_{23}$.',
      },
      {
        fr: '### Remonter les calculs\n- Courant total : $I_1 = \\dfrac{E_1}{R_{eq}}$ ;\n- chute dans $R_1$ : $U_1 = R_1 \\cdot I_1$ ;\n- potentiel du nœud A : $V_A = E_1 - U_1 = R_{23} \\cdot I_1$.',
        ar: '### الرجوع في الحسابات\n- التيار الكلي: $I_1 = \\dfrac{E_1}{R_{eq}}$؛\n- الهبوط في $R_1$: $U_1 = R_1 \\cdot I_1$؛\n- كمون العقدة A: $V_A = E_1 - U_1 = R_{23} \\cdot I_1$.',
        en: '### Working back through the calculations\n- Total current: $I_1 = \\dfrac{E_1}{R_{eq}}$;\n- drop across $R_1$: $U_1 = R_1 \\cdot I_1$;\n- potential of node A: $V_A = E_1 - U_1 = R_{23} \\cdot I_1$.',
      },
      {
        fr: '### Division du courant au nœud A\n$R_2$ et $R_3$ sont en parallèle sous la même tension $V_A$ : on obtient $I_2 = V_A / R_2$ et $I_3 = V_A / R_3$, avec exactement $I_1 = I_2 + I_3$ (loi des nœuds).',
        ar: '### تقسيم التيار عند العقدة A\n$R_2$ و$R_3$ على التوازي تحت الجهد نفسه $V_A$: نحصل على $I_2 = V_A / R_2$ و$I_3 = V_A / R_3$، مع $I_1 = I_2 + I_3$ تماماً (قانون العقد).',
        en: '### Current division at node A\n$R_2$ and $R_3$ are in parallel at the same voltage $V_A$: we get $I_2 = V_A / R_2$ and $I_3 = V_A / R_3$, with exactly $I_1 = I_2 + I_3$ (node law).',
      },
      {
        fr: '### Transfert maximal de puissance\nPour une source $E_1$ associée à une résistance série $R_1$, la puissance reçue par la charge $R_{23}$ est **maximale lorsque $R_{23} = R_1$**. Elle vaut alors :\n$$P_{max} = \\dfrac{E_1^2}{4 R_1}$$\navec un rendement de $50\\,\\%$.',
        ar: '### النقل الأقصى للقدرة\nلمصدر $E_1$ مقترن بمقاومة توالٍ $R_1$، تكون القدرة التي يتلقّاها الحِمل $R_{23}$ **قصوى عندما $R_{23} = R_1$**. وتساوي عندئذ:\n$$P_{max} = \\dfrac{E_1^2}{4 R_1}$$\nبمردود $50\\,\\%$.',
        en: '### Maximum power transfer\nFor a source $E_1$ combined with a series resistor $R_1$, the power received by the load $R_{23}$ is **maximum when $R_{23} = R_1$**. It is then:\n$$P_{max} = \\dfrac{E_1^2}{4 R_1}$$\nwith an efficiency of $50\\,\\%$.',
      },
    ],
    formula: '$R_{23} = \\dfrac{R_2 R_3}{R_2 + R_3} \\quad \\cdot \\quad R_{eq} = R_1 + R_{23} \\quad \\cdot \\quad P_{max} \\Leftrightarrow R_{23} = R_1$',
    formulaVars: [
      { symbol: '$R_{23}$', meaning: { fr: 'Résistance équivalente du bloc parallèle $R_2 \\parallel R_3$', ar: 'المقاومة المكافئة للكتلة المتوازية $R_2 \\parallel R_3$', en: 'Equivalent resistance of the parallel block $R_2 \\parallel R_3$' }, unit: '$\\Omega$' },
      { symbol: '$R_{eq}$', meaning: { fr: 'Résistance totale vue par $E_1$ ($R_1 + R_{23}$)', ar: 'المقاومة الكلية التي تراها $E_1$ ($R_1 + R_{23}$)', en: 'Total resistance seen by $E_1$ ($R_1 + R_{23}$)' }, unit: '$\\Omega$' },
      { symbol: '$P_{load}$', meaning: { fr: 'Puissance dissipée dans le bloc $R_2 \\parallel R_3$', ar: 'القدرة المبدّدة في الكتلة $R_2 \\parallel R_3$', en: 'Power dissipated in the $R_2 \\parallel R_3$ block' }, unit: '$\\text{mW}$' },
    ],
    examples: [
      {
        id: 'mixed-r1-plus-r2r3',
        pageRef: 'Ex. 14.1',
        title: { fr: 'Échelle mixte classique : R₁ + (R₂ // R₃)', ar: 'سلم مختلط تقليدي: R₁ + (R₂ // R₃)', en: 'Classic Mixed Ladder: R₁ + (R₂ // R₃)' },
        summary: {
          fr: 'Réduisez $R_2 \\parallel R_3$, trouvez $R_{eq}$, remontez jusqu’au potentiel $V_A$ et vérifiez simultanément la loi des mailles et la loi des nœuds.',
          ar: 'اختزل $R_2 \\parallel R_3$، وأوجد $R_{eq}$، وارجع حتى الكمون $V_A$ وتحقّق في آنٍ واحد من قانون الحلقات وقانون العقد.',
          en: 'Reduce $R_2 \\parallel R_3$, find $R_{eq}$, work back to the potential $V_A$ and check the loop law and the node law simultaneously.',
        },
        howItWorks: {
          fr: 'Montage : $R_1 = 1\\,\\text{k}\\Omega$ en série, suivie de deux résistances en parallèle $R_2 = 2\\,\\text{k}\\Omega$ et $R_3 = 2\\,\\text{k}\\Omega$.\n\n1. **Bloc parallèle** : $R_{23} = 2\\,\\text{k}\\Omega \\parallel 2\\,\\text{k}\\Omega = 1\\,\\text{k}\\Omega$.\n2. **Résistance totale** : la pile de $12\\,\\text{V}$ voit $R_{eq} = 1\\,\\text{k}\\Omega + 1\\,\\text{k}\\Omega = 2\\,\\text{k}\\Omega$.\n3. **Courant total** : $I_1 = \\dfrac{12\\,\\text{V}}{2\\,\\text{k}\\Omega} = 6{,}0\\,\\text{mA}$.\n4. **Tensions** : $R_1$ prend $U_1 = 6{,}0\\,\\text{V}$ et laisse $V_A = 6{,}0\\,\\text{V}$ aux deux branches parallèles.\n5. **Partage** : celles-ci se répartissent exactement $I_2 = 3{,}0\\,\\text{mA}$ et $I_3 = 3{,}0\\,\\text{mA}$.',
          ar: 'التركيب: $R_1 = 1\\,\\text{k}\\Omega$ على التوالي، تليها مقاومتان على التوازي $R_2 = 2\\,\\text{k}\\Omega$ و$R_3 = 2\\,\\text{k}\\Omega$.\n\n1. **الكتلة المتوازية**: $R_{23} = 2\\,\\text{k}\\Omega \\parallel 2\\,\\text{k}\\Omega = 1\\,\\text{k}\\Omega$.\n2. **المقاومة الكلية**: ترى البطارية $12\\,\\text{V}$ المقاومة $R_{eq} = 1\\,\\text{k}\\Omega + 1\\,\\text{k}\\Omega = 2\\,\\text{k}\\Omega$.\n3. **التيار الكلي**: $I_1 = \\dfrac{12\\,\\text{V}}{2\\,\\text{k}\\Omega} = 6.0\\,\\text{mA}$.\n4. **الجهود**: تأخذ $R_1$ الجهد $U_1 = 6.0\\,\\text{V}$ وتترك $V_A = 6.0\\,\\text{V}$ للفرعين المتوازيين.\n5. **التقاسم**: يتوزّعان تماماً $I_2 = 3.0\\,\\text{mA}$ و$I_3 = 3.0\\,\\text{mA}$.',
          en: 'Circuit: $R_1 = 1\\,\\text{k}\\Omega$ in series, followed by two parallel resistors $R_2 = 2\\,\\text{k}\\Omega$ and $R_3 = 2\\,\\text{k}\\Omega$.\n\n1. **Parallel block**: $R_{23} = 2\\,\\text{k}\\Omega \\parallel 2\\,\\text{k}\\Omega = 1\\,\\text{k}\\Omega$.\n2. **Total resistance**: the $12\\,\\text{V}$ battery sees $R_{eq} = 1\\,\\text{k}\\Omega + 1\\,\\text{k}\\Omega = 2\\,\\text{k}\\Omega$.\n3. **Total current**: $I_1 = \\dfrac{12\\,\\text{V}}{2\\,\\text{k}\\Omega} = 6.0\\,\\text{mA}$.\n4. **Voltages**: $R_1$ takes $U_1 = 6.0\\,\\text{V}$ and leaves $V_A = 6.0\\,\\text{V}$ for the two parallel branches.\n5. **Sharing**: these split exactly $I_2 = 3.0\\,\\text{mA}$ and $I_3 = 3.0\\,\\text{mA}$.',
        },
        components: ['E₁', 'R₁', 'R₂', 'R₃'],
      },
      {
        id: 'mixed-max-power',
        pageRef: 'Ex. 14.2',
        title: { fr: 'Théorème du transfert maximal (R₂₃ = R₁)', ar: 'مبرهنة مواءمة القدرة القصوى (R₂₃ = R₁)', en: 'Maximum Transfer Theorem (R₂₃ = R₁)' },
        summary: {
          fr: 'Faites glisser $R_2$ ou $R_3$ autour de la valeur d’équilibre $R_{23} = R_1 = 1\\,\\text{k}\\Omega$ : $P_{charge}$ diminue de part et d’autre du maximum !',
          ar: 'حرّك $R_2$ أو $R_3$ حول قيمة التوازن $R_{23} = R_1 = 1\\,\\text{k}\\Omega$: تنخفض $P_{load}$ على جانبي القيمة القصوى!',
          en: 'Slide $R_2$ or $R_3$ around the balance value $R_{23} = R_1 = 1\\,\\text{k}\\Omega$: $P_{load}$ decreases on either side of the maximum!',
        },
        howItWorks: {
          fr: '- **$R_{23}$ trop petite** : le courant $I_1$ est fort, mais $V_A$ s’effondre vers $0\\,\\text{V}$ ; la puissance $P = V_A \\cdot I_1$ reste faible.\n- **$R_{23}$ trop grande** : $V_A$ monte vers $12\\,\\text{V}$, mais $I_1$ devient minuscule ; $P$ est faible, là aussi.\n- **Le compromis optimal** qui maximise $V_A \\times I_1$ est atteint lorsque la charge équivalente égale $R_1$ ($R_2 \\parallel R_3 = R_1 = 1\\,\\text{k}\\Omega$) : on obtient $V_A = 6\\,\\text{V}$, $I_1 = 6\\,\\text{mA}$ et $P_{max} = 36{,}0\\,\\text{mW}$.\n\n[Note pédagogique : on retrouve ce résultat avec la formule du cours : $P_{max} = \\dfrac{E_1^2}{4 R_1} = \\dfrac{12^2}{4 \\times 1000} = 36\\,\\text{mW}$.]',
          ar: '- **$R_{23}$ صغيرة جداً**: التيار $I_1$ قوي، لكن $V_A$ ينهار نحو $0\\,\\text{V}$؛ فتبقى القدرة $P = V_A \\cdot I_1$ ضعيفة.\n- **$R_{23}$ كبيرة جداً**: يرتفع $V_A$ نحو $12\\,\\text{V}$، لكن $I_1$ يصبح ضئيلاً جداً؛ فتكون $P$ ضعيفة هنا أيضاً.\n- **التسوية المثلى** التي تجعل $V_A \\times I_1$ قصوى تتحقّق عندما يساوي الحِمل المكافئ $R_1$ ($R_2 \\parallel R_3 = R_1 = 1\\,\\text{k}\\Omega$): فنحصل على $V_A = 6\\,\\text{V}$ و$I_1 = 6\\,\\text{mA}$ و$P_{max} = 36.0\\,\\text{mW}$.\n\n[ملاحظة تربوية : نجد هذه النتيجة بصيغة الدرس: $P_{max} = \\dfrac{E_1^2}{4 R_1} = \\dfrac{12^2}{4 \\times 1000} = 36\\,\\text{mW}$.]',
          en: '- **$R_{23}$ too small**: the current $I_1$ is high, but $V_A$ collapses toward $0\\,\\text{V}$; the power $P = V_A \\cdot I_1$ stays low.\n- **$R_{23}$ too large**: $V_A$ rises toward $12\\,\\text{V}$, but $I_1$ becomes tiny; $P$ is low here too.\n- **The optimal compromise** that maximises $V_A \\times I_1$ is reached when the equivalent load equals $R_1$ ($R_2 \\parallel R_3 = R_1 = 1\\,\\text{k}\\Omega$): we get $V_A = 6\\,\\text{V}$, $I_1 = 6\\,\\text{mA}$ and $P_{max} = 36.0\\,\\text{mW}$.\n\n[Teaching note: this result matches the formula from the lesson: $P_{max} = \\dfrac{E_1^2}{4 R_1} = \\dfrac{12^2}{4 \\times 1000} = 36\\,\\text{mW}$.]',
        },
        components: ['E₁', 'R₁ (Source)', 'R₂ // R₃ (Charge)'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans un circuit mixte alimenté en $12\\,\\text{V}$, avec $R_1 = 1\\,\\text{k}\\Omega$ en série suivie de $R_2 = 2\\,\\text{k}\\Omega$ en parallèle avec $R_3 = 2\\,\\text{k}\\Omega$, quelle est la résistance équivalente totale $R_{eq}$ ?',
        ar: 'في دارة مختلطة تتغذّى بـ $12\\,\\text{V}$، مع $R_1 = 1\\,\\text{k}\\Omega$ على التوالي تليها $R_2 = 2\\,\\text{k}\\Omega$ على التوازي مع $R_3 = 2\\,\\text{k}\\Omega$، ما المقاومة المكافئة الكلية $R_{eq}$؟',
        en: 'In a mixed circuit supplied at $12\\,\\text{V}$, with $R_1 = 1\\,\\text{k}\\Omega$ in series followed by $R_2 = 2\\,\\text{k}\\Omega$ in parallel with $R_3 = 2\\,\\text{k}\\Omega$, what is the total equivalent resistance $R_{eq}$?',
      },
      options: [
        { fr: '$2{,}0\\,\\text{k}\\Omega$ (car $2\\,\\text{k} \\parallel 2\\,\\text{k} = 1\\,\\text{k}$, puis $1\\,\\text{k} + 1\\,\\text{k} = 2\\,\\text{k}$)', ar: '$2.0\\,\\text{k}\\Omega$ (لأن $2\\,\\text{k} \\parallel 2\\,\\text{k} = 1\\,\\text{k}$، ثم $1\\,\\text{k} + 1\\,\\text{k} = 2\\,\\text{k}$)', en: '$2.0\\,\\text{k}\\Omega$ (since $2\\,\\text{k} \\parallel 2\\,\\text{k} = 1\\,\\text{k}$, then $1\\,\\text{k} + 1\\,\\text{k} = 2\\,\\text{k}$)' },
        { fr: '$5{,}0\\,\\text{k}\\Omega$ ($1\\,\\text{k} + 2\\,\\text{k} + 2\\,\\text{k}$)', ar: '$5.0\\,\\text{k}\\Omega$ ($1\\,\\text{k} + 2\\,\\text{k} + 2\\,\\text{k}$)', en: '$5.0\\,\\text{k}\\Omega$ ($1\\,\\text{k} + 2\\,\\text{k} + 2\\,\\text{k}$)' },
        { fr: '$1{,}5\\,\\text{k}\\Omega$', ar: '$1.5\\,\\text{k}\\Omega$', en: '$1.5\\,\\text{k}\\Omega$' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : $2{,}0\\,\\text{k}\\Omega$.**\n\n1. $R_2 \\parallel R_3 = \\dfrac{2\\,\\text{k} \\times 2\\,\\text{k}}{2\\,\\text{k} + 2\\,\\text{k}} = 1{,}0\\,\\text{k}\\Omega$.\n2. On ajoute $R_1$ en série : $R_{eq} = 1{,}0 + 1{,}0 = 2{,}0\\,\\text{k}\\Omega$.\n3. D’où $I_1 = 6\\,\\text{mA}$.',
        ar: '**الجواب: $2.0\\,\\text{k}\\Omega$.**\n\n1. $R_2 \\parallel R_3 = \\dfrac{2\\,\\text{k} \\times 2\\,\\text{k}}{2\\,\\text{k} + 2\\,\\text{k}} = 1.0\\,\\text{k}\\Omega$.\n2. نضيف $R_1$ على التوالي: $R_{eq} = 1.0 + 1.0 = 2.0\\,\\text{k}\\Omega$.\n3. ومنه $I_1 = 6\\,\\text{mA}$.',
        en: '**Answer: $2.0\\,\\text{k}\\Omega$.**\n\n1. $R_2 \\parallel R_3 = \\dfrac{2\\,\\text{k} \\times 2\\,\\text{k}}{2\\,\\text{k} + 2\\,\\text{k}} = 1.0\\,\\text{k}\\Omega$.\n2. Add $R_1$ in series: $R_{eq} = 1.0 + 1.0 = 2.0\\,\\text{k}\\Omega$.\n3. Hence $I_1 = 6\\,\\text{mA}$.',
      },
    },
    teacherNote: {
      fr: '**Conseil.** Sur l’exemple 14.2, faites doubler puis diviser par deux la valeur de $R_3$ : les élèves verront aussitôt que la puissance transmise à la charge **diminue dans les deux cas** dès qu’on s’écarte de $R_{23} = R_1$.',
      ar: '**نصيحة.** في المثال 14.2، اطلب مضاعفة قيمة $R_3$ ثم قسمتها على اثنين: سيرى الطلاب فوراً أن القدرة المنقولة إلى الحِمل **تنخفض في الحالتين** بمجرد الابتعاد عن $R_{23} = R_1$.',
      en: '**Tip.** On example 14.2, have students double and then halve the value of $R_3$: they will see immediately that the power delivered to the load **decreases in both cases** as soon as you move away from $R_{23} = R_1$.',
    },
  },
  {
    id: 15,
    slug: 'rc-transient-tau',
    pageRef: 'Ch. 15 · Circuits RC',
    title: {
      fr: 'Circuits RC en régime variable (τ = R · C)',
      ar: 'دارات RC في النظام العابر وثابت الزمن (τ = R · C)',
      en: 'RC Circuits in Transient Mode (τ = R · C)',
    },
    subtitle: {
      fr: 'Appliquer la loi des mailles **à chaque instant** $t$ pendant la charge et la décharge d’un condensateur : $E = R \\cdot i(t) + u_C(t)$.',
      ar: 'طبّق قانون الحلقات **في كل لحظة** $t$ أثناء شحن مكثف وتفريغه: $E = R \\cdot i(t) + u_C(t)$.',
      en: 'Apply the loop law **at every instant** $t$ during the charging and discharging of a capacitor: $E = R \\cdot i(t) + u_C(t)$.',
    },
    analogyTitle: {
      fr: 'Un réservoir élastique rempli à travers un goulot R',
      ar: 'خزّان مرن يمتلئ عبر عنق ضيّق R',
      en: 'An Elastic Tank Filled Through a Narrow Neck R',
    },
    analogyText: {
      fr: '1. **À $t = 0$**, le réservoir $C$ est vide ($u_C = 0\\,\\text{V}$) : toute la pression $E$ s’applique sur le goulot $R$, et le débit $i(0)$ est **maximal**.\n2. **Ensuite**, à mesure que le niveau $u_C$ monte, l’écart $E - u_C$ diminue : le remplissage **ralentit progressivement**.',
      ar: '1. **عند $t = 0$**، يكون الخزّان $C$ فارغاً ($u_C = 0\\,\\text{V}$): يُطبَّق كامل الضغط $E$ على العنق $R$، ويكون التدفق $i(0)$ **أقصى**.\n2. **بعد ذلك**، كلما ارتفع المستوى $u_C$، يتناقص الفرق $E - u_C$: فـ**يتباطأ** الملء **تدريجياً**.',
      en: '1. **At $t = 0$**, tank $C$ is empty ($u_C = 0\\,\\text{V}$): the full pressure $E$ is applied to the neck $R$, and the flow $i(0)$ is **maximum**.\n2. **Then**, as the level $u_C$ rises, the difference $E - u_C$ decreases: filling **gradually slows down**.',
    },
    theory: [
      {
        fr: '### La loi des mailles, à chaque instant\nLa loi des mailles reste vraie à **tout instant** $t$ de la charge :\n$$E_1 = u_R(t) + u_C(t) \\quad \\text{avec} \\quad u_R(t) = R_1 \\cdot i(t)$$\n[Schéma à insérer : maille série $E_1$, $R_1$, $C$ ; interrupteur K ; courant $i(t)$ fléché dans le sens de la charge ; $u_R(t)$ fléchée aux bornes de $R_1$ et $u_C(t)$ aux bornes de $C$, toutes deux en convention récepteur.]',
        ar: '### قانون الحلقات، في كل لحظة\nيبقى قانون الحلقات صحيحاً في **كل لحظة** $t$ من الشحن:\n$$E_1 = u_R(t) + u_C(t)$$\nمع $u_R(t) = R_1 \\cdot i(t)$.\n[مخطط للإدراج : حلقة توالٍ $E_1$، $R_1$، $C$؛ قاطعة K؛ التيار $i(t)$ بسهم في اتجاه الشحن؛ $u_R(t)$ بسهم على طرفي $R_1$ و$u_C(t)$ على طرفي $C$، كلاهما وفق اصطلاح المستقبِل.]',
        en: '### The loop law, at every instant\nThe loop law remains true at **every instant** $t$ of the charge:\n$$E_1 = u_R(t) + u_C(t) \\quad \\text{with} \\quad u_R(t) = R_1 \\cdot i(t)$$\n[Diagram to insert: series loop $E_1$, $R_1$, $C$; switch K; current $i(t)$ arrowed in the charging direction; $u_R(t)$ arrowed across $R_1$ and $u_C(t)$ across $C$, both in load convention.]',
      },
      {
        fr: '### La constante de temps $\\tau = R_1 \\cdot C$\nExprimée en **secondes** (avec $R$ en $\\Omega$ et $C$ en farads), elle mesure la **rapidité** du circuit. À $t = 1\\tau$, le condensateur atteint exactement $63{,}2\\,\\%$ de $E_1$, car $1 - e^{-1} \\approx 0{,}632$.',
        ar: '### ثابت الزمن $\\tau = R_1 \\cdot C$\nيُعبَّر عنه **بالثواني** (مع $R$ بالأوم و$C$ بالفاراد)، ويقيس **سرعة** الدارة. عند $t = 1\\tau$، يبلغ المكثف تماماً $63.2\\,\\%$ من $E_1$، لأن $1 - e^{-1} \\approx 0.632$.',
        en: '### The time constant $\\tau = R_1 \\cdot C$\nExpressed in **seconds** (with $R$ in $\\Omega$ and $C$ in farads), it measures how **fast** the circuit is. At $t = 1\\tau$, the capacitor reaches exactly $63.2\\,\\%$ of $E_1$, because $1 - e^{-1} \\approx 0.632$.',
      },
      {
        fr: '### Le régime permanent à $5\\tau$\nÀ $t = 5\\tau$, $e^{-5} \\approx 0{,}0067$ : la charge atteint $99{,}3\\,\\%$ (et il ne reste que $0{,}7\\,\\%$ lors d’une décharge). En pratique, on considère que le régime transitoire d’un circuit RC est **terminé après $5\\tau$**.',
        ar: '### النظام الدائم عند $5\\tau$\nعند $t = 5\\tau$، $e^{-5} \\approx 0.0067$: يبلغ الشحن $99.3\\,\\%$ (ولا يبقى إلا $0.7\\,\\%$ أثناء التفريغ). عملياً، نعتبر أن النظام العابر لدارة RC **ينتهي بعد $5\\tau$**.',
        en: '### Steady state at $5\\tau$\nAt $t = 5\\tau$, $e^{-5} \\approx 0.0067$: the charge reaches $99.3\\,\\%$ (and only $0.7\\,\\%$ remains during a discharge). In practice, the transient of an RC circuit is considered **over after $5\\tau$**.',
      },
      {
        fr: '### Continuité de $u_C$\nLa tension aux bornes d’un condensateur **ne peut jamais varier instantanément**. En décharge (source mise à $0\\,\\text{V}$) :\n$$u_C(t) = E_1 \\cdot e^{-t/\\tau}$$\net le courant s’inverse ($u_R = -u_C$).\n\n[Note pédagogique : la tension $u_C$ est continue car l’énergie stockée, $\\tfrac{1}{2} C u_C^2$, ne peut pas varier instantanément : cela exigerait une puissance infinie.]',
        ar: '### استمرارية $u_C$\nالجهد على طرفي مكثف **لا يمكن أن يتغيّر لحظياً أبداً**. أثناء التفريغ (المصدر عند $0\\,\\text{V}$):\n$$u_C(t) = E_1 \\cdot e^{-t/\\tau}$$\nوينعكس التيار ($u_R = -u_C$).\n\n[ملاحظة تربوية : الجهد $u_C$ مستمرّ لأن الطاقة المخزّنة، $\\tfrac{1}{2} C u_C^2$، لا يمكن أن تتغيّر لحظياً: فذلك يتطلّب قدرة لانهائية.]',
        en: '### Continuity of $u_C$\nThe voltage across a capacitor **can never change instantaneously**. During discharge (source set to $0\\,\\text{V}$):\n$$u_C(t) = E_1 \\cdot e^{-t/\\tau}$$\nand the current reverses ($u_R = -u_C$).\n\n[Teaching note: the voltage $u_C$ is continuous because the stored energy, $\\tfrac{1}{2} C u_C^2$, cannot change instantaneously: that would require infinite power.]',
      },
    ],
    formula: '$\\tau = R \\cdot C \\quad \\cdot \\quad \\text{Charge : } u_C(t) = E\\left(1 - e^{-t/\\tau}\\right) \\quad \\cdot \\quad \\text{Décharge : } u_C(t) = E\\,e^{-t/\\tau}$',
    formulaVars: [
      { symbol: '$\\tau$', meaning: { fr: 'Constante de temps $R_1 \\times C$', ar: 'ثابت الزمن $R_1 \\times C$', en: 'Time constant $R_1 \\times C$' }, unit: '$\\text{s}$' },
      { symbol: '$u_C(t)$', meaning: { fr: 'Tension instantanée du condensateur', ar: 'الجهد اللحظي على طرفي المكثف', en: 'Instantaneous capacitor voltage' }, unit: '$\\text{V}$' },
      { symbol: '$u_R(t)$', meaning: { fr: 'Chute dans $R_1$, égale à $E_1 - u_C(t)$ pendant la charge', ar: 'الهبوط في $R_1$، ويساوي $E_1 - u_C(t)$ أثناء الشحن', en: 'Drop across $R_1$, equal to $E_1 - u_C(t)$ during charging' }, unit: '$\\text{V}$' },
    ],
    examples: [
      {
        id: 'rc-charge-tau',
        pageRef: 'Ex. 15.1',
        title: { fr: 'Charge exponentielle et point clé t = 1τ (63,2 %)', ar: 'الشحن الأسي والنقطة المفتاحية t = 1τ (63.2%)', en: 'Exponential Charge and the Key Point t = 1τ (63.2 %)' },
        summary: {
          fr: 'Déplacez le curseur temporel $t/\\tau$ de $0$ à $5\\tau$ : $u_C$ monte tandis que $u_R$ et $i(t)$ décroissent, avec toujours $u_R + u_C = E_1$.',
          ar: 'حرّك مؤشّر الزمن $t/\\tau$ من $0$ إلى $5\\tau$: يرتفع $u_C$ بينما يتناقص $u_R$ و$i(t)$، مع $u_R + u_C = E_1$ دائماً.',
          en: 'Move the time slider $t/\\tau$ from $0$ to $5\\tau$: $u_C$ rises while $u_R$ and $i(t)$ decrease, always with $u_R + u_C = E_1$.',
        },
        howItWorks: {
          fr: 'Données : $E_1 = 10\\,\\text{V}$, $R_1 = 2\\,\\text{k}\\Omega$, $C = 470\\,\\mu\\text{F}$.\n\n1. **Constante de temps** : $\\tau = 2000 \\times 0{,}00047 = 0{,}94\\,\\text{s}$.\n2. **À $t = 0$** : le condensateur est vide et se comporte comme un court-circuit ($u_C = 0\\,\\text{V}$). $R_1$ reçoit toute la tension, et $i(0) = 5{,}0\\,\\text{mA}$.\n3. **À $t = 1\\tau$** ($0{,}94\\,\\text{s}$) : $u_C$ atteint $6{,}32\\,\\text{V}$ ($63{,}2\\,\\%$), tandis que $u_R$ tombe à $3{,}68\\,\\text{V}$.\n4. **À $t = 5\\tau$** ($4{,}70\\,\\text{s}$) : $u_C$ vaut $9{,}93\\,\\text{V}$ et le courant devient quasi nul.',
          ar: 'المعطيات: $E_1 = 10\\,\\text{V}$، $R_1 = 2\\,\\text{k}\\Omega$، $C = 470\\,\\mu\\text{F}$.\n\n1. **ثابت الزمن**: $\\tau = 2000 \\times 0.00047 = 0.94\\,\\text{s}$.\n2. **عند $t = 0$**: المكثف فارغ ويتصرّف كقصر ($u_C = 0\\,\\text{V}$). تتلقّى $R_1$ الجهد كاملاً، و$i(0) = 5.0\\,\\text{mA}$.\n3. **عند $t = 1\\tau$** ($0.94\\,\\text{s}$): يبلغ $u_C$ القيمة $6.32\\,\\text{V}$ ($63.2\\,\\%$)، بينما ينخفض $u_R$ إلى $3.68\\,\\text{V}$.\n4. **عند $t = 5\\tau$** ($4.70\\,\\text{s}$): يساوي $u_C$ القيمة $9.93\\,\\text{V}$ ويصبح التيار شبه معدوم.',
          en: 'Data: $E_1 = 10\\,\\text{V}$, $R_1 = 2\\,\\text{k}\\Omega$, $C = 470\\,\\mu\\text{F}$.\n\n1. **Time constant**: $\\tau = 2000 \\times 0.00047 = 0.94\\,\\text{s}$.\n2. **At $t = 0$**: the capacitor is empty and behaves like a short circuit ($u_C = 0\\,\\text{V}$). $R_1$ receives the full voltage, and $i(0) = 5.0\\,\\text{mA}$.\n3. **At $t = 1\\tau$** ($0.94\\,\\text{s}$): $u_C$ reaches $6.32\\,\\text{V}$ ($63.2\\,\\%$), while $u_R$ falls to $3.68\\,\\text{V}$.\n4. **At $t = 5\\tau$** ($4.70\\,\\text{s}$): $u_C$ is $9.93\\,\\text{V}$ and the current becomes almost zero.',
        },
        components: ['E₁ (10V)', 'R₁ (2kΩ)', 'C (470µF)'],
      },
      {
        id: 'rc-discharge-5tau',
        pageRef: 'Ex. 15.2',
        title: { fr: 'Décharge du condensateur et seuil des 5τ', ar: 'تفريغ المكثف وعتبة 5τ', en: 'Capacitor Discharge and the 5τ Threshold' },
        summary: {
          fr: 'Source retirée ($0\\,\\text{V}$) : le condensateur se vide dans $R_1$. À $1\\tau$, il reste $36{,}8\\,\\%$ ; à $5\\tau$, il ne reste que $0{,}7\\,\\%$.',
          ar: 'المصدر منزوع ($0\\,\\text{V}$): يتفرّغ المكثف في $R_1$. عند $1\\tau$ يبقى $36.8\\,\\%$؛ وعند $5\\tau$ لا يبقى إلا $0.7\\,\\%$.',
          en: 'Source removed ($0\\,\\text{V}$): the capacitor empties into $R_1$. At $1\\tau$, $36.8\\,\\%$ remains; at $5\\tau$, only $0.7\\,\\%$ remains.',
        },
        howItWorks: {
          fr: '1. **Situation initiale.** Le condensateur est chargé à $10\\,\\text{V}$. Dès que l’alimentation est basculée à $0\\,\\text{V}$, il devient **l’unique source** de la maille.\n2. **Loi des mailles.** Elle impose $0 - u_R(t) - u_C(t) = 0$, soit $u_R(t) = -u_C(t)$ : le courant s’écoule **en sens inverse**, vers la masse, à travers $R_1$.\n3. **Évolution.** Après $1\\tau$, il reste $3{,}68\\,\\text{V}$ ($36{,}8\\,\\%$) ; à $5\\tau$, le condensateur est pratiquement déchargé ($0{,}07\\,\\text{V}$).',
          ar: '1. **الوضع الابتدائي.** المكثف مشحون عند $10\\,\\text{V}$. بمجرد تحويل التغذية إلى $0\\,\\text{V}$، يصبح **المصدر الوحيد** في الحلقة.\n2. **قانون الحلقات.** يفرض $0 - u_R(t) - u_C(t) = 0$، أي $u_R(t) = -u_C(t)$: يسري التيار **في الاتجاه المعاكس**، نحو الأرضي، عبر $R_1$.\n3. **التطوّر.** بعد $1\\tau$ يبقى $3.68\\,\\text{V}$ ($36.8\\,\\%$)؛ وعند $5\\tau$ يكون المكثف شبه مفرَّغ ($0.07\\,\\text{V}$).',
          en: '1. **Initial situation.** The capacitor is charged to $10\\,\\text{V}$. As soon as the supply is switched to $0\\,\\text{V}$, it becomes **the only source** in the loop.\n2. **Loop law.** It requires $0 - u_R(t) - u_C(t) = 0$, i.e. $u_R(t) = -u_C(t)$: the current flows **in the opposite direction**, toward ground, through $R_1$.\n3. **Evolution.** After $1\\tau$, $3.68\\,\\text{V}$ remains ($36.8\\,\\%$); at $5\\tau$, the capacitor is practically discharged ($0.07\\,\\text{V}$).',
        },
        components: ['R₁', 'C (Chargé)', 'Chrono t/τ'],
      },
    ],
    prediction: {
      question: {
        fr: 'Un condensateur initialement vide est chargé sous $10\\,\\text{V}$ à travers $R = 10\\,\\text{k}\\Omega$, avec $C = 100\\,\\mu\\text{F}$. Quelle tension $u_C$ aura-t-il après $1{,}0$ seconde ?',
        ar: 'مكثف فارغ في البداية يُشحن تحت $10\\,\\text{V}$ عبر $R = 10\\,\\text{k}\\Omega$، مع $C = 100\\,\\mu\\text{F}$. ما الجهد $u_C$ بعد $1.0$ ثانية؟',
        en: 'An initially empty capacitor is charged at $10\\,\\text{V}$ through $R = 10\\,\\text{k}\\Omega$, with $C = 100\\,\\mu\\text{F}$. What voltage $u_C$ will it have after $1.0$ second?',
      },
      options: [
        { fr: '$6{,}32\\,\\text{V}$ (car $\\tau = 10\\,\\text{k}\\Omega \\times 100\\,\\mu\\text{F} = 1{,}0\\,\\text{s}$, donc $t = 1\\tau$, soit $63{,}2\\,\\%$)', ar: '$6.32\\,\\text{V}$ (لأن $\\tau = 10\\,\\text{k}\\Omega \\times 100\\,\\mu\\text{F} = 1.0\\,\\text{s}$، إذن $t = 1\\tau$، أي $63.2\\,\\%$)', en: '$6.32\\,\\text{V}$ (since $\\tau = 10\\,\\text{k}\\Omega \\times 100\\,\\mu\\text{F} = 1.0\\,\\text{s}$, so $t = 1\\tau$, i.e. $63.2\\,\\%$)' },
        { fr: '$5{,}00\\,\\text{V}$ (la moitié de $10\\,\\text{V}$)', ar: '$5.00\\,\\text{V}$ (نصف $10\\,\\text{V}$)', en: '$5.00\\,\\text{V}$ (half of $10\\,\\text{V}$)' },
        { fr: '$10{,}0\\,\\text{V}$ (charge instantanée)', ar: '$10.0\\,\\text{V}$ (شحن لحظي)', en: '$10.0\\,\\text{V}$ (instantaneous charge)' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : $6{,}32\\,\\text{V}$.**\n\n1. $\\tau = 10\\,000\\,\\Omega \\times 100 \\times 10^{-6}\\,\\text{F} = 1{,}0\\,\\text{s}$ !\n2. À $t = 1\\tau$, la charge atteint toujours $1 - e^{-1} \\approx 63{,}2\\,\\%$ de la tension finale.\n3. Soit $0{,}632 \\times 10\\,\\text{V} = 6{,}32\\,\\text{V}$.',
        ar: '**الجواب: $6.32\\,\\text{V}$.**\n\n1. $\\tau = 10\\,000\\,\\Omega \\times 100 \\times 10^{-6}\\,\\text{F} = 1.0\\,\\text{s}$!\n2. عند $t = 1\\tau$، يبلغ الشحن دائماً $1 - e^{-1} \\approx 63.2\\,\\%$ من الجهد النهائي.\n3. أي $0.632 \\times 10\\,\\text{V} = 6.32\\,\\text{V}$.',
        en: '**Answer: $6.32\\,\\text{V}$.**\n\n1. $\\tau = 10\\,000\\,\\Omega \\times 100 \\times 10^{-6}\\,\\text{F} = 1.0\\,\\text{s}$!\n2. At $t = 1\\tau$, the charge always reaches $1 - e^{-1} \\approx 63.2\\,\\%$ of the final voltage.\n3. That is $0.632 \\times 10\\,\\text{V} = 6.32\\,\\text{V}$.',
      },
    },
    teacherNote: {
      fr: '**À faire observer** sur le graphe « Schéma & Bilan » : la **tangente à l’origine** ($t = 0$) coupe l’asymptote $E_1$ exactement à l’instant $t = \\tau$ !',
      ar: '**اطلب ملاحظة** ما يلي على مخطّط «المخطط والحصيلة»: **المماس عند الأصل** ($t = 0$) يقطع الخط المقارب $E_1$ تماماً عند اللحظة $t = \\tau$!',
      en: '**Have students observe** on the “Diagram & Summary” graph: the **tangent at the origin** ($t = 0$) crosses the asymptote $E_1$ exactly at the instant $t = \\tau$!',
    },
  },
];
