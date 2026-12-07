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
      ar: 'قبل الانتقال إلى الدارات متعددة الحلقات، اكتشف لماذا تُجمع قيم المقاومات الموصولة الواحدة تلو الأخرى (R_eq = R₁ + R₂) وكيف تزيد من كبح التيار.',
      en: 'Before tackling multi-loop circuits, discover why resistors placed end to end **add their values** ($R_{eq} = R_1 + R_2$) and hold back the current accordingly.',
    },
    analogyTitle: {
      fr: 'Deux rétrécissements à la queue leu leu',
      ar: 'ممرّان ضيّقان متتاليان في طريق واحد',
      en: 'Two Bottlenecks in a Row',
    },
    analogyText: {
      fr: 'Imaginez une route à une seule voie : chaque voiture doit franchir un premier rétrécissement $R_1$, puis un second $R_2$.\n\n- Il n’existe **aucun raccourci** : chaque électron subit les deux freins, l’un après l’autre.\n- La résistance totale s’additionne donc : $R_{eq} = R_1 + R_2$.\n- Conséquence : le débit $I$ diminue.',
      ar: 'تخيّل طريقاً بمسرب واحد تضطر فيه كل سيارة إلى عبور ممر ضيق أول R₁ ثم ممر ضيق ثانٍ R₂. ولأنه لا يوجد أي مسار جانبي بديل، يواجه كل إلكترون العائقين واحداً تلو الآخر. لذلك تُجمع المقاومتان معاً (R_eq = R₁ + R₂) وينخفض التدفق العام I.',
      en: 'Picture a single-lane road: every car must get through a first bottleneck $R_1$, then a second one $R_2$.\n\n- There is **no shortcut**: each electron suffers both brakes, one after the other.\n- The total resistance therefore adds up: $R_{eq} = R_1 + R_2$.\n- Consequence: the flow $I$ decreases.',
    },
    theory: [
      {
        fr: '### Reconnaître un montage en série\nDeux résistances sont **en série** lorsqu’elles sont reliées bout à bout par un fil unique, **sans aucun embranchement** entre elles. Le **même courant** $I$ traverse donc obligatoirement $R_1$, $R_2$ et $R_3$.',
        ar: 'كيف تتعرّف التوصيل على التوالي — تكون المقاومات على التوالي عندما تتصل الواحدة تلو الأخرى بسلك وحيد دون أي تفرّع بينها، فيضطر التيار نفسه I إلى المرور عبر R₁ وR₂ وR₃ جميعاً.',
        en: '### Recognising a series circuit\nTwo resistors are **in series** when they are joined end to end by a single wire, **with no branch** between them. The **same current** $I$ must therefore flow through $R_1$, $R_2$ and $R_3$.',
      },
      {
        fr: '### Calculer la résistance équivalente\nOn additionne simplement les valeurs :\n$$R_{eq} = R_1 + R_2 \\ (+ R_3)$$\n**Contrôle rapide** : $R_{eq}$ est toujours strictement **plus grande que la plus grande** des résistances.',
        ar: 'حساب المقاومة المكافئة — نجمع القيم ببساطة: R_eq = R₁ + R₂ (+ R₃). وللتأكد من حسابك بنظرة سريعة، تذكّر أن R_eq تكون دائماً أكبر تماماً من أكبر مقاومة منفردة.',
        en: '### Computing the equivalent resistance\nSimply add the values:\n$$R_{eq} = R_1 + R_2 \\ (+ R_3)$$\n**Quick check**: $R_{eq}$ is always strictly **greater than the largest** of the resistors.',
      },
      {
        fr: '### Partage de la tension et de la puissance\nLe courant $I$ étant identique partout, la loi d’Ohm $U_k = R_k \\cdot I$ montre que **la plus grande résistance reçoit la plus grande chute de tension**. C’est donc aussi elle qui chauffe le plus : $P_k = R_k \\cdot I^2$.',
        ar: 'توزيع الجهد والحرارة — لأن التيار I متطابق في السلسلة كلها، يُظهر قانون أوم (U_k = R_k · I) أن المقاومة الأكبر تستحوذ على أكبر هبوط في الجهد، ولذلك تسخن أكثر من غيرها (P_k = R_k · I²).',
        en: '### Sharing voltage and power\nSince the current $I$ is the same everywhere, Ohm’s law $U_k = R_k \\cdot I$ shows that **the largest resistor receives the largest voltage drop**. It is therefore also the one that heats up most: $P_k = R_k \\cdot I^2$.',
      },
      {
        fr: '### Astuce d’atelier\nOn associe des résistances en série pour :\n\n- obtenir une valeur absente de sa boîte (par exemple $1\\,\\text{k}\\Omega + 2{,}2\\,\\text{k}\\Omega = 3{,}2\\,\\text{k}\\Omega$) ;\n- **répartir la chaleur** sur deux résistances identiques.',
        ar: 'حيلة من الورشة — عملياً، نوصل المقاومات على التوالي للحصول على قيمة غير متوفرة في صندوقنا (مثل 1 kΩ + 2.2 kΩ = 3.2 kΩ)، أو لتوزيع الحرارة على مقاومتين متماثلتين.',
        en: '### Workshop tip\nResistors are combined in series to:\n\n- obtain a value missing from your kit (for example $1\\,\\text{k}\\Omega + 2.2\\,\\text{k}\\Omega = 3.2\\,\\text{k}\\Omega$);\n- **spread the heat** over two identical resistors.',
      },
    ],
    formula: '$R_{eq} = R_1 + R_2 \\ (+R_3) \\quad \\cdot \\quad I = \\dfrac{E}{R_{eq}} \\quad \\cdot \\quad U_k = R_k \\cdot I$',
    formulaVars: [
      { symbol: '$R_{eq}$', meaning: { fr: 'Résistance équivalente totale (somme)', ar: 'المقاومة المكافئة الكلية (المجموع)', en: 'Total equivalent resistance (sum)' }, unit: '$\\Omega$' },
      { symbol: '$I$', meaning: { fr: 'Courant identique dans toute la chaîne', ar: 'التيار المشترك في السلسلة كلها', en: 'Same current throughout the chain' }, unit: '$\\text{mA}$' },
      { symbol: '$U_1,\\ U_2$', meaning: { fr: 'Tensions individuelles ($U_1 + U_2 = E$)', ar: 'هبوط الجهد على كل مقاومة', en: 'Individual voltages ($U_1 + U_2 = E$)' }, unit: '$\\text{V}$' },
    ],
    examples: [
      {
        id: 'series-res-combine',
        pageRef: 'Ex. 1.1',
        title: { fr: 'Fabriquer 3 kΩ avec 1 kΩ + 2 kΩ', ar: 'تركيب 3kΩ من 1kΩ + 2kΩ', en: 'Making 3 kΩ from 1 kΩ + 2 kΩ' },
        summary: {
          fr: 'Deux résistances bout à bout forment un bloc équivalent de $3{,}0\\,\\text{k}\\Omega$, qui limite le courant de la pile de $9\\,\\text{V}$ à exactement $3{,}00\\,\\text{mA}$.',
          ar: 'مقاومتان متتاليتان تشكّلان كتلةً مكافئة قدرها 3.0 kΩ تحدّ تيار بطارية 9 V عند 3.00 mA بالضبط.',
          en: 'Two resistors end to end form an equivalent $3.0\\,\\text{k}\\Omega$ block, which limits the current from the $9\\,\\text{V}$ battery to exactly $3.00\\,\\text{mA}$.',
        },
        howItWorks: {
          fr: '1. **Câblage.** $R_1$ ($1\\,\\text{k}\\Omega$) et $R_2$ ($2\\,\\text{k}\\Omega$) sont reliées l’une après l’autre entre $+9\\,\\text{V}$ et la masse.\n2. **Résistance équivalente.** Vue de la pile $E_1$, la chaîne équivaut à une résistance unique : $R_{eq} = R_1 + R_2 = 3\\,000\\,\\Omega$.\n3. **Courant.** $I = \\dfrac{9\\,\\text{V}}{3\\,000\\,\\Omega} = 3{,}00\\,\\text{mA}$.\n4. **Tensions.** Ce même courant crée $U_1 = 3{,}00\\,\\text{V}$ aux bornes de $R_1$, et le double, $U_2 = 6{,}00\\,\\text{V}$, aux bornes de $R_2$.\n\n**Vérification** : $3{,}00 + 6{,}00 = 9\\,\\text{V}$.',
          ar: 'تُوصَل المقاومتان R₁ (1 kΩ) وR₂ (2 kΩ) الواحدة بعد الأخرى بين +9 V والأرضي. من منظور البطارية E₁، تكافئ هذه السلسلة مقاومةً واحدة قدرها R_eq = R₁ + R₂ = 3000 Ω، فتسحب تياراً I = 9 V / 3000 Ω = 3.00 mA. ويولّد هذا التيار نفسه هبوطاً قدره U₁ = 3.00 V على R₁ وضعفه U₂ = 6.00 V على R₂، ويعود مجموعهما إلى 9 V بدقة.',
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
          ar: 'مقاومتان متساويتان على التوالي تعطيان R_eq = 2·R (4.4 kΩ)، وتقسّمان الجهد إلى النصف مع مضاعفة القدرة على تحمّل الحرارة.',
          en: 'Two equal resistors in series give $R_{eq} = 2R$ ($4.4\\,\\text{k}\\Omega$): they halve the voltage across each and double the ability to shed heat.',
        },
        howItWorks: {
          fr: 'Avec $R_1 = R_2 = 2{,}2\\,\\text{k}\\Omega$ sous $12\\,\\text{V}$ :\n\n- la résistance équivalente **double exactement** : $R_{eq} = 4{,}4\\,\\text{k}\\Omega$ ;\n- le courant tombe à $I = \\dfrac{12\\,\\text{V}}{4{,}4\\,\\text{k}\\Omega} \\approx 2{,}73\\,\\text{mA}$ ;\n- les résistances étant identiques, chacune reçoit **exactement la moitié** de la tension ($U_1 = U_2 = 6{,}00\\,\\text{V}$) et la moitié de la chaleur totale.\n\nC’est une astuce très courante pour éviter qu’une résistance seule ne surchauffe ou ne dépasse sa tension maximale.',
          ar: 'عند اختيار R₁ = R₂ = 2.2 kΩ تحت 12 V، تتضاعف المقاومة المكافئة بالضبط لتصبح R_eq = 4.4 kΩ، وينخفض التيار إلى I = 12 V / 4.4 kΩ ≈ 2.73 mA. وبما أن المقاومتين متطابقتان، تأخذ كل واحدة نصف الجهد تماماً (U₁ = U₂ = 6.00 V) ونصف الحرارة الكلية. وتُستخدم هذه الحيلة كثيراً لحماية مقاومة واحدة من السخونة الزائدة أو تجاوز حد جهدها.',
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
          ar: 'اجمع R₁ (1 kΩ) + R₂ (2.2 kΩ) + R₃ (1.5 kΩ) = 4.7 kΩ وراقب كيف تتيح R₃ ضبط التيار الكلي بدقة.',
          en: 'Add $R_1$ ($1\\,\\text{k}\\Omega$) $+ R_2$ ($2.2\\,\\text{k}\\Omega$) $+ R_3$ ($1.5\\,\\text{k}\\Omega$) $= 4.7\\,\\text{k}\\Omega$ and watch how $R_3$ fine-tunes the total current.',
        },
        howItWorks: {
          fr: '1. **Une seule chaîne.** Les trois résistances forment une chaîne continue : $R_{eq} = R_1 + R_2 + R_3 = 4{,}7\\,\\text{k}\\Omega$. Sous $12\\,\\text{V}$, cela donne $I \\approx 2{,}55\\,\\text{mA}$.\n2. **Effet de $R_3$.** Faites glisser $R_3$ vers le haut : $R_{eq}$ augmente régulièrement et le courant diminue **simultanément dans toute la boucle**. C’est la preuve qu’aucune charge ne s’accumule nulle part.\n3. **Chutes de tension.** Chaque résistance crée une chute $U_k$ proportionnelle à sa valeur.',
          ar: 'تشكّل المقاومات الثلاث سلسلةً متواصلة بمجموع R_eq = R₁ + R₂ + R₃ = 4.7 kΩ تحت 12 V، أي بتيار يقارب I ≈ 2.55 mA. حرّك R₃ للأعلى وستلاحظ أن R_eq تزيد بانتظام بينما يتباطأ التيار في الوقت نفسه عبر الحلقة كلها، ما يؤكد أن الشحنات لا تتجمع في أي نقطة. كما تُحدث كل مقاومة هبوط جهد U_k يتناسب مع قيمتها.',
          en: '1. **A single chain.** The three resistors form one continuous chain: $R_{eq} = R_1 + R_2 + R_3 = 4.7\\,\\text{k}\\Omega$. At $12\\,\\text{V}$, this gives $I \\approx 2.55\\,\\text{mA}$.\n2. **Effect of $R_3$.** Slide $R_3$ upward: $R_{eq}$ rises steadily and the current falls **simultaneously throughout the loop**. This proves that no charge accumulates anywhere.\n3. **Voltage drops.** Each resistor creates a drop $U_k$ proportional to its value.',
        },
        components: ['12V', '1kΩ', '2.2kΩ', '1.5kΩ'],
      },
    ],
    prediction: {
      question: {
        fr: 'Vous avez une résistance $R_1 = 1\\,\\text{k}\\Omega$ sous $10\\,\\text{V}$ ($I = 10\\,\\text{mA}$). Vous ajoutez $R_2 = 4\\,\\text{k}\\Omega$ EN SÉRIE avec $R_1$. Que deviennent la résistance équivalente $R_{eq}$ et le courant ?',
        ar: 'لديك مقاومة R₁ = 1kΩ على 10V (تيار 10mA). أضفت مقاومة R₂ = 4kΩ على التوالي معها. كم تصبح R_eq والتيار الجديد؟',
        en: 'You have a resistor $R_1 = 1\\,\\text{k}\\Omega$ at $10\\,\\text{V}$ ($I = 10\\,\\text{mA}$). You add $R_2 = 4\\,\\text{k}\\Omega$ IN SERIES with $R_1$. What happens to the equivalent resistance $R_{eq}$ and the current?',
      },
      options: [
        { fr: '$R_{eq} = 5\\,\\text{k}\\Omega$ et le courant chute à $2{,}0\\,\\text{mA}$', ar: 'R_eq = 5kΩ وينخفض التيار إلى 2.0mA', en: '$R_{eq} = 5\\,\\text{k}\\Omega$ and the current drops to $2.0\\,\\text{mA}$' },
        { fr: '$R_{eq} = 800\\,\\Omega$ et le courant monte à $12{,}5\\,\\text{mA}$', ar: 'R_eq = 800Ω ويرتفع التيار إلى 12.5mA', en: '$R_{eq} = 800\\,\\Omega$ and the current rises to $12.5\\,\\text{mA}$' },
        { fr: '$R_{eq} = 4\\,\\text{k}\\Omega$ car seule la plus grande compte', ar: 'R_eq = 4kΩ لأن الكبيرة فقط تؤثر', en: '$R_{eq} = 4\\,\\text{k}\\Omega$ because only the largest counts' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : $R_{eq} = 5\\,\\text{k}\\Omega$ et $I = 2{,}0\\,\\text{mA}$.**\n\n- En série, les résistances s’additionnent : $R_{eq} = 1\\,\\text{k}\\Omega + 4\\,\\text{k}\\Omega = 5\\,\\text{k}\\Omega$ (bien $> 4\\,\\text{k}\\Omega$).\n- Donc $I = \\dfrac{10\\,\\text{V}}{5\\,\\text{k}\\Omega} = 2{,}0\\,\\text{mA}$ : **5 fois moins** qu’avant !',
        ar: 'في التوصيل على التوالي تُجمع المقاومات: R_eq = 1 kΩ + 4 kΩ = 5 kΩ (وهي أكبر من 4 kΩ). ومن ثَم يصبح التيار I = 10 V / 5 kΩ = 2.0 mA، أي أقل بـ ٥ مرات مما كان عليه.',
        en: '**Answer: $R_{eq} = 5\\,\\text{k}\\Omega$ and $I = 2.0\\,\\text{mA}$.**\n\n- In series, resistors add up: $R_{eq} = 1\\,\\text{k}\\Omega + 4\\,\\text{k}\\Omega = 5\\,\\text{k}\\Omega$ (indeed $> 4\\,\\text{k}\\Omega$).\n- Hence $I = \\dfrac{10\\,\\text{V}}{5\\,\\text{k}\\Omega} = 2.0\\,\\text{mA}$: **5 times less** than before!',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Avant d’introduire la loi des mailles, faites ajouter $R_2$ puis $R_3$ en série par les élèves. Ils comprendront immédiatement que « **en série = obstacle plus long = moins de courant** ».',
      ar: 'قبل شرح قانون الحلقات رسمياً، دع الطلاب يجرّبون إضافة R₂ ثم R₃ على التوالي؛ سيفهمون فوراً أن «التوالي = عائق أطول = تيار أقل».',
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
      ar: 'لماذا يؤدي وصل مقاومة إضافية على التوازي تحت الجهد نفسه إلى خفض المقاومة الكلية (R_eq < أصغر R_i) وزيادة التدفق الإجمالي للتيار؟',
      en: 'Why connecting an extra resistor across the same voltage **DECREASES** the total resistance ($R_{eq} < \\min R_i$) and increases the total current.',
    },
    analogyTitle: {
      fr: 'Ouvrir de nouvelles voies au péage d’autoroute',
      ar: 'فتح مسارات جديدة عند محطة تحصيل الطريق السريع',
      en: 'Opening New Lanes at the Motorway Toll',
    },
    analogyText: {
      fr: 'Imaginez un péage engorgé, avec une seule voie étroite $R_1$. Si l’on ouvre à côté une deuxième voie $R_2$ (même un peu étroite), les voitures disposent désormais de **deux passages simultanés** entre l’entrée ($+E$) et la sortie ($0\\,\\text{V}$).\n\nLe bouchon diminue donc toujours : $R_{eq}$ est forcément **inférieure à la voie la plus rapide** !',
      ar: 'تخيّل محطة مرور مزدحمة بمسرب ضيق وحيد R₁. إذا فتحتَ بجانبه مسرباً ثانياً R₂ — حتى لو كان أضيق قليلاً — فسيصبح أمام السيارات ممرّان متزامنان بين المدخل (+E) والمخرج (0 V). لذلك يقلّ الازدحام دائماً، وتكون المقاومة المكافئة R_eq أصغر حتماً من أسرع مسرب بمفرده.',
      en: 'Picture a congested toll plaza with a single narrow lane $R_1$. If a second lane $R_2$ is opened beside it (even a slightly narrow one), cars now have **two simultaneous passages** between the entrance ($+E$) and the exit ($0\\,\\text{V}$).\n\nThe jam therefore always shrinks: $R_{eq}$ is necessarily **lower than the fastest lane**!',
    },
    theory: [
      {
        fr: '### Reconnaître un montage en parallèle\nToutes les résistances ont leurs **deux extrémités reliées aux deux mêmes nœuds** (le bus $+E$ en haut, la masse $0\\,\\text{V}$ en bas). Elles sont donc soumises à la **même tension** : $U_1 = U_2 = E$.',
        ar: 'تعرّف التوصيل على التوازي — ترتبط أطراف كل المقاومات بين العقدتين نفسيهما (الخط الموجب +E في الأعلى والأرضي 0 V في الأسفل)، ولذلك تتلقى جميعها حتماً الجهد نفسه U₁ = U₂ = E.',
        en: '### Recognising a parallel circuit\nAll the resistors have their **two ends connected to the same two nodes** (the $+E$ bus at the top, the $0\\,\\text{V}$ ground at the bottom). They are therefore subjected to the **same voltage**: $U_1 = U_2 = E$.',
      },
      {
        fr: '### Pourquoi $R_{eq}$ diminue\nChaque branche ajoute une voie de passage, c’est-à-dire une **conductance** $G = 1/R$. Les conductances s’additionnent :\n$$\\dfrac{1}{R_{eq}} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2} \\ \\left(+ \\dfrac{1}{R_3}\\right)$$\n**Règle d’or** : $R_{eq}$ est toujours strictement **plus petite que la plus petite** résistance du groupe.',
        ar: 'لماذا تقلّ R_eq — يضيف كل فرع جديد مساراً إضافياً للمرور، أي موصليةً جديدة G = 1/R، فنجمع الموصليات: 1/R_eq = 1/R₁ + 1/R₂ (+ 1/R₃). القاعدة الذهبية: تكون R_eq دائماً أصغر تماماً من أصغر مقاومة في المجموعة.',
        en: '### Why $R_{eq}$ decreases\nEach branch adds a path, that is, a **conductance** $G = 1/R$. Conductances add up:\n$$\\dfrac{1}{R_{eq}} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2} \\ \\left(+ \\dfrac{1}{R_3}\\right)$$\n**Golden rule**: $R_{eq}$ is always strictly **smaller than the smallest** resistor in the group.',
      },
      {
        fr: '### Deux raccourcis pratiques\n- **Deux résistances** : la règle « produit sur somme »\n$$R_{eq} = \\dfrac{R_1 \\cdot R_2}{R_1 + R_2}$$\n- **$n$ résistances identiques $R$** : on divise simplement par $n$, soit $R_{eq} = R/n$ (par exemple $1\\,\\text{k}\\Omega \\parallel 1\\,\\text{k}\\Omega = 500\\,\\Omega$).',
        ar: 'اختصاران عمليان — لمقاومتين استخدم قاعدة «الضرب على الجمع»: R_eq = (R₁ · R₂) / (R₁ + R₂). ولـ n مقاومة متماثلة R اقسم ببساطة على n: مثلاً R_eq = R / n (فالمقاومتان 1 kΩ // 1 kΩ تعطيان 500 Ω).',
        en: '### Two practical shortcuts\n- **Two resistors**: the “product over sum” rule\n$$R_{eq} = \\dfrac{R_1 \\cdot R_2}{R_1 + R_2}$$\n- **$n$ identical resistors $R$**: simply divide by $n$, giving $R_{eq} = R/n$ (for example $1\\,\\text{k}\\Omega \\parallel 1\\,\\text{k}\\Omega = 500\\,\\Omega$).',
      },
      {
        fr: '### La plus petite résistance prend le plus de courant\nComme $I_k = E / R_k$, la branche la plus faible laisse passer **le courant le plus fort**, et chauffe donc le plus. C’est exactement **l’inverse du montage en série** !',
        ar: 'المقاومة الأصغر تسحب التيار الأكبر — بما أن I_k = E / R_k، يسمح الفرع الأقل مقاومةً بمرور أكبر تيار فيسخن أكثر من غيره. وهذا عكس التوصيل على التوالي تماماً.',
        en: '### The smallest resistor takes the most current\nSince $I_k = E / R_k$, the weakest branch passes **the strongest current**, and therefore heats up the most. This is exactly **the opposite of the series circuit**!',
      },
    ],
    formula: '$\\dfrac{1}{R_{eq}} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2} \\left(+\\dfrac{1}{R_3}\\right) \\quad \\cdot \\quad R_1 \\parallel R_2 = \\dfrac{R_1 R_2}{R_1 + R_2} \\quad \\cdot \\quad R \\parallel R = \\dfrac{R}{2}$',
    formulaVars: [
      { symbol: '$R_{eq}$', meaning: { fr: 'Résistance équivalente ($< \\min R_i$)', ar: 'المقاومة المكافئة (أصغر من أصغر فرع)', en: 'Equivalent resistance ($< \\min R_i$)' }, unit: '$\\Omega$' },
      { symbol: '$U_{branche}$', meaning: { fr: 'Tension commune à chaque branche ($= E$)', ar: 'الجهد المتساوي على كل الفروع (= E)', en: 'Common voltage across each branch ($= E$)' }, unit: '$\\text{V}$' },
      { symbol: '$I_{tot}$', meaning: { fr: 'Courant total $E / R_{eq} = \\sum I_k$', ar: 'التيار الكلي E / R_eq = مجموع تيارات الفروع', en: 'Total current $E / R_{eq} = \\sum I_k$' }, unit: '$\\text{mA}$' },
    ],
    examples: [
      {
        id: 'parallel-res-equal',
        pageRef: 'Ex. 2.1',
        title: { fr: 'Deux résistances égales (1 kΩ // 1 kΩ = 500 Ω)', ar: 'مقاومتان متساويتان على التوازي (1kΩ // 1kΩ = 500Ω)', en: 'Two Equal Resistors (1 kΩ // 1 kΩ = 500 Ω)' },
        summary: {
          fr: 'Deux chemins identiques de $1\\,\\text{k}\\Omega$ divisent la résistance par deux ($R_{eq} = 500\\,\\Omega$) et doublent le courant total, qui atteint $20\\,\\text{mA}$.',
          ar: 'مساران متماثلان بـ 1 kΩ يُنصّفان المقاومة الكلية إلى R_eq = 500 Ω ويضاعفان التيار الإجمالي إلى 20 mA.',
          en: 'Two identical $1\\,\\text{k}\\Omega$ paths halve the resistance ($R_{eq} = 500\\,\\Omega$) and double the total current, which reaches $20\\,\\text{mA}$.',
        },
        howItWorks: {
          fr: '1. **Câblage.** $R_1$ ($1\\,\\text{k}\\Omega$) et $R_2$ ($1\\,\\text{k}\\Omega$) sont toutes deux branchées directement entre $+10\\,\\text{V}$ et $0\\,\\text{V}$.\n2. **Courant par branche.** Chacune reçoit $10\\,\\text{V}$ et laisse passer $\\dfrac{10\\,\\text{V}}{1\\,\\text{k}\\Omega} = 10{,}0\\,\\text{mA}$.\n3. **Courant total.** La pile alimente les deux chemins à la fois : $20{,}0\\,\\text{mA}$ au total.\n4. **Résistance équivalente.** Pour la pile, le circuit équivaut à une seule résistance : $R_{eq} = \\dfrac{10\\,\\text{V}}{20\\,\\text{mA}} = 500\\,\\Omega = R/2$ !',
          ar: 'تُوصَل R₁ (1 kΩ) وR₂ (1 kΩ) كلتاهما مباشرةً بين +10 V و0 V. وبما أن كل مقاومة ترى 10 V كاملة، يمر عبر كل واحدة 10 V / 1 kΩ = 10.0 mA. ولأن البطارية تغذي المسارين معاً، تدفع 20.0 mA إجمالاً — أي ما يكافئ تماماً مقاومة واحدة R_eq = 10 V / 20 mA = 500 Ω = R / 2.',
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
          ar: 'تأكّد من أن 1 kΩ // 4 kΩ تعطي 800 Ω (< 1 kΩ)، وأن المسار الأسهل (1 kΩ) يسحب ٤ أضعاف التيار.',
          en: 'Check that $1\\,\\text{k}\\Omega \\parallel 4\\,\\text{k}\\Omega$ gives $800\\,\\Omega$ ($< 1\\,\\text{k}\\Omega$), and that the weakest path ($1\\,\\text{k}\\Omega$) takes 4 times more current.',
        },
        howItWorks: {
          fr: 'Avec $R_1 = 1\\,\\text{k}\\Omega$ et $R_2 = 4\\,\\text{k}\\Omega$ sous $10\\,\\text{V}$ :\n\n1. **Produit sur somme** : $R_{eq} = \\dfrac{1000 \\times 4000}{1000 + 4000} = 800\\,\\Omega$, bien plus petit que la branche la plus faible ($1\\,\\text{k}\\Omega$).\n2. **Courants** : $R_1$ laisse passer $I_1 = 10\\,\\text{mA}$, tandis que $R_2$, quatre fois plus grande, ne laisse passer que $I_2 = 2{,}5\\,\\text{mA}$.\n3. **Vérification** : $I_{tot} = 12{,}5\\,\\text{mA} = \\dfrac{10\\,\\text{V}}{800\\,\\Omega}$.',
          ar: 'مع R₁ = 1 kΩ وR₂ = 4 kΩ تحت 10 V، تعطي قاعدة «الضرب على الجمع» R_eq = (1000 × 4000) / (1000 + 4000) = 800 Ω، وهي أصغر فعلاً من أضعف فرع (1 kΩ). يمرر الفرع R₁ تياراً قدره I₁ = 10 mA، بينما لا يمرر R₂ الأكبر بأربع مرات سوى I₂ = 2.5 mA، بمجموع I_tot = 12.5 mA = 10 V / 800 Ω.',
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
          ar: 'اجمع أولاً 2 kΩ // 2 kΩ = 1 kΩ، ثم احسب 1 kΩ // 1 kΩ = 500 Ω — طريقة الحساب الذهني المفضلة لدى مهندسي الإلكترونيات.',
          en: 'First group $2\\,\\text{k}\\Omega \\parallel 2\\,\\text{k}\\Omega = 1\\,\\text{k}\\Omega$, then $1\\,\\text{k}\\Omega \\parallel 1\\,\\text{k}\\Omega = 500\\,\\Omega$: the electronics engineer’s mental-arithmetic method!',
        },
        howItWorks: {
          fr: 'Pour calculer de tête trois branches en parallèle ($1\\,\\text{k}\\Omega \\parallel 2\\,\\text{k}\\Omega \\parallel 2\\,\\text{k}\\Omega$) sous $12\\,\\text{V}$, on les **regroupe par paires** :\n\n1. $R_2 \\parallel R_3 = 2\\,\\text{k}\\Omega \\parallel 2\\,\\text{k}\\Omega = 1\\,\\text{k}\\Omega$ ;\n2. il reste $R_1$ ($1\\,\\text{k}\\Omega$) en parallèle avec $1\\,\\text{k}\\Omega$, d’où $R_{eq} = 500\\,\\Omega$ ;\n3. courant total : $I_{tot} = \\dfrac{12\\,\\text{V}}{500\\,\\Omega} = 24{,}0\\,\\text{mA}$, soit $12 + 6 + 6\\,\\text{mA}$.',
          ar: 'لحساب ثلاثة فروع متوازية (1 kΩ // 2 kΩ // 2 kΩ) ذهنياً تحت 12 V، ابدأ بتجميعها على أزواج. أولاً: R₂ // R₃ = 2 kΩ // 2 kΩ = 1 kΩ. وبعدها تبقى R₁ (1 kΩ) على التوازي مع 1 kΩ، فيعطي ذلك فوراً R_eq = 500 Ω وتياراً إجمالياً I_tot = 12 V / 500 Ω = 24.0 mA (12 mA + 6 mA + 6 mA).',
          en: 'To work out three parallel branches in your head ($1\\,\\text{k}\\Omega \\parallel 2\\,\\text{k}\\Omega \\parallel 2\\,\\text{k}\\Omega$) at $12\\,\\text{V}$, **group them in pairs**:\n\n1. $R_2 \\parallel R_3 = 2\\,\\text{k}\\Omega \\parallel 2\\,\\text{k}\\Omega = 1\\,\\text{k}\\Omega$;\n2. what remains is $R_1$ ($1\\,\\text{k}\\Omega$) in parallel with $1\\,\\text{k}\\Omega$, hence $R_{eq} = 500\\,\\Omega$;\n3. total current: $I_{tot} = \\dfrac{12\\,\\text{V}}{500\\,\\Omega} = 24.0\\,\\text{mA}$, i.e. $12 + 6 + 6\\,\\text{mA}$.',
        },
        components: ['12V', '1kΩ', '2kΩ', '2kΩ'],
      },
    ],
    prediction: {
      question: {
        fr: 'Une résistance $R_1 = 100\\,\\Omega$ est déjà branchée sur une batterie. Vous branchez $R_2 = 10\\,\\text{k}\\Omega$ (très grande !) EN PARALLÈLE avec $R_1$. Que devient $R_{eq}$ ?',
        ar: 'لديك مقاومة R₁ = 100Ω، ثم ربطت معها على التوازي مقاومة كبيرة جداً R₂ = 10kΩ. كيف تتغير المقاومة المكافئة R_eq؟',
        en: 'A resistor $R_1 = 100\\,\\Omega$ is already connected to a battery. You connect $R_2 = 10\\,\\text{k}\\Omega$ (very large!) IN PARALLEL with $R_1$. What happens to $R_{eq}$?',
      },
      options: [
        { fr: 'Elle descend légèrement sous $100\\,\\Omega$ ($\\approx 99\\,\\Omega$)', ar: 'تنخفض قليلاً تحت 100Ω (نحو 99Ω)', en: 'It falls slightly below $100\\,\\Omega$ ($\\approx 99\\,\\Omega$)' },
        { fr: 'Elle monte à $10\\,100\\,\\Omega$', ar: 'ترتفع إلى 10,100Ω', en: 'It rises to $10\\,100\\,\\Omega$' },
        { fr: 'Elle vaut la moyenne ($\\approx 5\\,050\\,\\Omega$)', ar: 'تساوي المتوسط (~5,050Ω)', en: 'It equals the average ($\\approx 5\\,050\\,\\Omega$)' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : elle descend légèrement sous $100\\,\\Omega$.** En parallèle, ajouter un chemin (même étroit, comme $10\\,\\text{k}\\Omega$) ne peut **que diminuer** la résistance totale :\n$$R_{eq} = \\dfrac{100 \\times 10\\,000}{10\\,100} \\approx 99{,}0\\,\\Omega < 100\\,\\Omega$$',
        ar: 'في التوصيل على التوازي، إضافة أي مسار جديد — مهما كان ضيقاً مثل 10 kΩ — لا يمكن إلا أن يقلّل المقاومة الكلية: (100 × 10000) / 10100 ≈ 99.0 Ω < 100 Ω.',
        en: '**Answer: it falls slightly below $100\\,\\Omega$.** In parallel, adding a path (even a narrow one, like $10\\,\\text{k}\\Omega$) can **only decrease** the total resistance:\n$$R_{eq} = \\dfrac{100 \\times 10\\,000}{10\\,100} \\approx 99.0\\,\\Omega < 100\\,\\Omega$$',
      },
    },
    teacherNote: {
      fr: '**Réflexe de contrôle à installer : « $R_{eq} < \\min(R_i)$ ».** Neuf erreurs de calcul sur dix disparaissent dès que l’on vérifie que le résultat est plus petit que la plus petite résistance.',
      ar: 'رسّخ لدى الطلاب عادة التحقق السريع «R_eq < أصغر R_i»، فهي كفيلة بكشف تسعة أعشار أخطاء الحساب في التوازي بمجرد مقارنة الناتج بأصغر مقاومة.',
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
      ar: 'في أي مسار مغلق، كل جهد ترفعه البطارية لا بد أن تستهلكه العناصر خطوةً بخطوة حتى العودة إلى الصفر.',
      en: 'Around any closed path, **everything the battery raises in voltage must be dropped again exactly** by the components.',
    },
    analogyTitle: {
      fr: 'La randonnée en boucle fermée',
      ar: 'رحلة دائرية في الجبل',
      en: 'The Round-Trip Hike',
    },
    analogyText: {
      fr: 'Une pompe (la pile) hisse l’eau à $9$ mètres d’altitude. L’eau dévale ensuite deux cascades $R_1$ et $R_2$ avant de revenir au bassin, à $0\\,\\text{m}$.\n\nLa somme des deux chutes vaut **obligatoirement** $9\\,\\text{m}$, même si $R_1$ est deux fois plus grande que $R_2$.',
      ar: 'ترفع المضخة (البطارية) الماء إلى ارتفاع 9 أمتار. وحين ينحدر الماء عبر شلالين R₁ وR₂ ليعود إلى الحوض عند 0 m، فلا بد أن يساوي مجموع الهبوطين 9 أمتار بالضبط — حتى لو كانت R₁ أكبر من R₂ بمرتين.',
      en: 'A pump (the battery) lifts water to an altitude of $9$ metres. The water then tumbles down two waterfalls $R_1$ and $R_2$ before returning to the basin, at $0\\,\\text{m}$.\n\nThe sum of the two drops is **necessarily** $9\\,\\text{m}$, even if $R_1$ is twice as large as $R_2$.',
    },
    theory: [
      {
        fr: '### Convention de signes dans une maille\nOn choisit un **sens de parcours**, puis on additionne les tensions **algébriquement** :\n\n- $+E$ pour une source traversée du $-$ vers le $+$ ;\n- $-U$ pour un récepteur traversé dans le sens du courant.\n\n[Schéma à insérer : maille rectangulaire avec une pile $E$ (borne $+$ en haut) et deux résistances $R_1$, $R_2$ en série ; sens de parcours horaire indiqué par une flèche courbe au centre ; courant $I$ fléché dans le sens horaire ; tensions $U_1$ et $U_2$ fléchées en convention récepteur (flèche opposée au courant), $E$ fléchée en convention générateur.]',
        ar: 'قاعدة الإشارات داخل الحلقة — نختار اتجاهاً للدوران ونجمع الجهود جبرياً: نكتب +E للمصدر عند عبوره من − إلى +، ونكتب −U للمقاومة عند عبورها في اتجاه التيار.',
        en: '### Sign convention in a loop\nChoose a **direction of travel**, then add the voltages **algebraically**:\n\n- $+E$ for a source crossed from $-$ to $+$;\n- $-U$ for a load crossed in the direction of the current.\n\n[Diagram to insert: rectangular loop with a battery $E$ ($+$ terminal at the top) and two resistors $R_1$, $R_2$ in series; clockwise direction of travel shown by a curved arrow in the centre; current $I$ arrowed clockwise; voltages $U_1$ and $U_2$ arrowed in load convention (arrow opposite to the current), $E$ arrowed in source convention.]',
      },
      {
        fr: '### Un bilan toujours nul\nLa somme totale des tensions le long d’une maille vaut toujours zéro :\n$$\\sum U_{maille} = 0 \\quad \\Leftrightarrow \\quad E = U_1 + U_2 \\ (+ U_3)$$\nC’est la traduction directe de la **conservation de l’énergie**.',
        ar: 'توازن يساوي الصفر — المجموع الكلي حول الحلقة المغلقة يساوي دائماً صفراً: ∑ U_maille = 0، أي E = U₁ + U₂ (+ U₃). وهذه صورة مباشرة لقانون حفظ الطاقة.',
        en: '### A balance that is always zero\nThe total sum of voltages around a loop is always zero:\n$$\\sum U_{loop} = 0 \\quad \\Leftrightarrow \\quad E = U_1 + U_2 \\ (+ U_3)$$\nThis is the direct expression of **conservation of energy**.',
      },
      {
        fr: '### Réflexe de terrain\nDans une boucle série, le courant est **identique partout** : la plus grande résistance reçoit donc toujours la plus grande part de la tension.',
        ar: 'قاعدة سريعة — في الحلقة المتوالية يمر التيار نفسه في كل عنصر، ولذلك تحصل المقاومة الأكبر دائماً على الحصة الأكبر من الجهد.',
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
          ar: 'بطارية 9 V مع R₁ = 1 kΩ وR₂ = 2 kΩ — راقب استقرار V_A = 6.00 V وتحقق ∑U = 0.00 V.',
          en: '$9\\,\\text{V}$ battery with $R_1 = 1\\,\\text{k}\\Omega$ and $R_2 = 2\\,\\text{k}\\Omega$: observe $V_A = 6.00\\,\\text{V}$ and $\\sum U = 0.00\\,\\text{V}$.',
        },
        howItWorks: {
          fr: '1. **Le trajet.** Le courant quitte la borne $+$ de $E_1$, traverse $R_1$, passe par le nœud intermédiaire A, traverse $R_2$ et rejoint la masse ($0\\,\\text{V}$).\n2. **Un seul courant.** Il n’existe qu’un seul chemin fermé : le même courant $I = \\dfrac{E_1}{R_1 + R_2}$ parcourt les deux résistances.\n3. **Première chute.** $R_1$ provoque $U_1 = I \\cdot R_1$ : le potentiel passe de $9\\,\\text{V}$ à $V_A$.\n4. **Seconde chute.** $R_2$ consomme exactement le reste, $U_2 = V_A = I \\cdot R_2$, jusqu’à $0\\,\\text{V}$.\n\nOn vérifie bien : $E_1 - U_1 - U_2 = 0$.',
          ar: 'يغادر التيار القطب الموجب للمصدر E₁، ويعبر المقاومة R₁ أولاً ثم يمر بالعقدة الوسطى A قبل أن يكمل عبر R₂ نحو الأرضي 0 V. ولأن المسار المغلق وحيد، يسري التيار نفسه I = E₁ / (R₁ + R₂) في المقاومتين. تستهلك R₁ الهبوط الأول U₁ = I·R₁ (من 9 V نزولاً إلى V_A)، ثم تستهلك R₂ الباقي تماماً U₂ = V_A = I·R₂ وصولاً إلى 0 V، مما يضمن E₁ − U₁ − U₂ = 0.',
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
          ar: 'ثلاثة هبوطات متتالية U₁ + U₂ + U₃ تعيد الجهد تدريجياً من +V نزولاً إلى 0 V.',
          en: 'Three drops $U_1 + U_2 + U_3$ gradually bring the potential down from $V_+$ to $0\\,\\text{V}$.',
        },
        howItWorks: {
          fr: 'Les trois résistances $R_1$, $R_2$ et $R_3$ forment un **escalier de tension** entre $E_1$ et la masse.\n\n1. Courant unique : $I = \\dfrac{E_1}{R_1 + R_2 + R_3}$.\n2. Après $R_1$, le nœud A descend à $V_A = E_1 - U_1$.\n3. Après $R_2$, le nœud B tombe à $V_B = V_A - U_2 = U_3$.\n4. Enfin, $R_3$ ramène le potentiel à $0\\,\\text{V}$.\n\n**À retenir** : plus une résistance est grande, plus sa « marche » de tension est haute.',
          ar: 'تشكّل المقاومات الثلاث R₁ وR₂ وR₃ سلّماً للجهد بين E₁ والأرضي، ويكون التيار الموحّد I = E₁ / (R₁ + R₂ + R₃). بعد R₁ يهبط جهد العقدة A إلى V_A = E₁ − U₁، وبعد R₂ ينزل جهد العقدة B إلى V_B = V_A − U₂ = U₃، وأخيراً تعيد R₃ الجهد إلى 0 V. وكلما كبرت المقاومة زاد ارتفاع درجتها في الهبوط.',
          en: 'The three resistors $R_1$, $R_2$ and $R_3$ form a **voltage staircase** between $E_1$ and ground.\n\n1. Single current: $I = \\dfrac{E_1}{R_1 + R_2 + R_3}$.\n2. After $R_1$, node A drops to $V_A = E_1 - U_1$.\n3. After $R_2$, node B falls to $V_B = V_A - U_2 = U_3$.\n4. Finally, $R_3$ brings the potential back to $0\\,\\text{V}$.\n\n**Key point**: the larger a resistor, the higher its voltage “step”.',
        },
        components: ['12V', '1kΩ', '2kΩ', '1.5kΩ'],
      },
    ],
    prediction: {
      question: {
        fr: 'Avec $E = 9\\,\\text{V}$, $R_1 = 1\\,\\text{k}\\Omega$ et $R_2 = 2\\,\\text{k}\\Omega$ en série, que mesure le voltmètre entre le nœud central A et la masse ?',
        ar: 'إذا كانت E = 9V و R₁ = 1kΩ و R₂ = 2kΩ على التوالي، فماذا يقيس الفولتميتر على النقطة الوسطى A؟',
        en: 'With $E = 9\\,\\text{V}$, $R_1 = 1\\,\\text{k}\\Omega$ and $R_2 = 2\\,\\text{k}\\Omega$ in series, what does the voltmeter read between the middle node A and ground?',
      },
      options: [
        { fr: '$6{,}00\\,\\text{V}$ ($R_2$ représente $2/3$ de la résistance totale)', ar: '6.00V لأن R₂ تمثّل ثلثي المقاومة الكلية', en: '$6.00\\,\\text{V}$ ($R_2$ makes up $2/3$ of the total resistance)' },
        { fr: '$4{,}50\\,\\text{V}$ (la tension de la pile se partage toujours en deux parts égales)', ar: '4.50V لأن الجهد ينقسم دائماً بالتساوي', en: '$4.50\\,\\text{V}$ (the battery voltage always splits into two equal parts)' },
        { fr: '$3{,}00\\,\\text{V}$ (car $R_1$ laisse passer moins de courant)', ar: '3.00V لأن R₁ أكبر قرب البطارية', en: '$3.00\\,\\text{V}$ (because $R_1$ passes less current)' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : $6{,}00\\,\\text{V}$.**\n\n1. $I = \\dfrac{9\\,\\text{V}}{3\\,\\text{k}\\Omega} = 3\\,\\text{mA}$.\n2. $U_1 = 3\\,\\text{V}$ et $U_2 = 3\\,\\text{mA} \\times 2\\,\\text{k}\\Omega = 6{,}00\\,\\text{V}$.\n3. Vérification par la loi des mailles : $9 - 3 - 6 = 0\\,\\text{V}$ !',
        ar: 'التيار I = 9 V / 3 kΩ = 3 mA، ومنه U₁ = 3 V وU₂ = 3 mA × 2 kΩ = 6.00 V. وبالعودة إلى قانون الحلقات: 9 − 3 − 6 = 0 V.',
        en: '**Answer: $6.00\\,\\text{V}$.**\n\n1. $I = \\dfrac{9\\,\\text{V}}{3\\,\\text{k}\\Omega} = 3\\,\\text{mA}$.\n2. $U_1 = 3\\,\\text{V}$ and $U_2 = 3\\,\\text{mA} \\times 2\\,\\text{k}\\Omega = 6.00\\,\\text{V}$.\n3. Check with the loop law: $9 - 3 - 6 = 0\\,\\text{V}$!',
      },
    },
    teacherNote: {
      fr: '**À faire remarquer.** Inverser l’ordre des résistances ($R_1$ puis $R_2$, ou $R_2$ puis $R_1$) **modifie le potentiel** $V_A$. En revanche, cela ne change **ni le courant** $I$, **ni la loi** $\\sum U = 0$.',
      ar: 'نبّه المتعلّمين إلى أن عكس ترتيب المقاومتين (R₁ ثم R₂ أو العكس) يغيّر جهد العقدة الوسطى V_A، لكنه لا يغيّر التيار الكلي I ولا قانون ∑U = 0.',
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
      ar: 'لماذا ينهار مقسّم الجهد المصمّم لإعطاء 4.5 V فور وصل حملٍ به؟ هنا يجتمع أثر قانون الحلقات (KVL) وقانون العقد (KCL).',
      en: 'Why a divider designed for $4.5\\,\\text{V}$ collapses as soon as a load is connected: the combined effect of the **loop law** (KVL) and the **node law** (KCL).',
    },
    analogyTitle: {
      fr: 'La dérivation sur un château d’eau',
      ar: 'تفريع أنبوب من خزان مرتفع',
      en: 'Tapping Off a Water Tower',
    },
    analogyText: {
      fr: 'Si un robinet en aval, $R_L$, prélève de l’eau au nœud central, **tout ce débit supplémentaire doit traverser le tuyau étroit du haut**, $R_1$.\n\n- La perte de pression dans $R_1$ augmente ;\n- la pression de sortie $V_{out}$ s’effondre.',
      ar: 'إذا سحب صنبور إضافي R_L ماءً من العقدة الوسطى، يضطر هذا التدفق الإضافي كله إلى المرور عبر الأنبوب العلوي الضيق R₁. ونتيجةً لذلك يزداد فقد الضغط في R₁ ويهبط ضغط الخرج V_out بشدة.',
      en: 'If a downstream tap, $R_L$, draws water at the middle node, **all that extra flow must pass through the narrow upper pipe**, $R_1$.\n\n- The pressure loss in $R_1$ increases;\n- the output pressure $V_{out}$ collapses.',
    },
    theory: [
      {
        fr: '### Le diviseur à vide\nÀ vide ($I_L = 0$), la loi des mailles donne la formule classique :\n$$V_{out} = E \\cdot \\dfrac{R_2}{R_1 + R_2}$$\n**Attention** : cette formule suppose qu’**aucun courant** ne sort vers une charge !',
        ar: 'عند عدم وجود حمل (I_L = 0)، يعطي قانون الحلقات الصيغة الشهيرة V_out = E · R₂ / (R₁ + R₂). لكن انتبه: تفترض هذه الصيغة أنه لا يوجد أي تيار يخرج نحو حمل.',
        en: '### The unloaded divider\nUnloaded ($I_L = 0$), the loop law gives the classic formula:\n$$V_{out} = E \\cdot \\dfrac{R_2}{R_1 + R_2}$$\n**Caution**: this formula assumes that **no current** leaves toward a load!',
      },
      {
        fr: '### Le diviseur en charge\nDès qu’une charge $R_L$ est branchée en parallèle sur $R_2$ :\n\n- la loi des nœuds impose $I_1 = I_2 + I_L$ ;\n- $R_2$ et $R_L$ forment une résistance équivalente $R_2 \\parallel R_L$, **plus petite** que $R_2$ seule.',
        ar: 'ما إن نوصل حملاً R_L على التوازي مع R₂، يفرض قانون العقد I₁ = I₂ + I_L. عندها تشكّل R₂ وR_L معاً مقاومة مكافئة R_eq = (R₂ // R_L) أصغر من R₂ وحدها.',
        en: '### The loaded divider\nAs soon as a load $R_L$ is connected in parallel with $R_2$:\n\n- the node law requires $I_1 = I_2 + I_L$;\n- $R_2$ and $R_L$ form an equivalent resistance $R_2 \\parallel R_L$, **smaller** than $R_2$ alone.',
      },
      {
        fr: '### Règle de conception\nPour limiter la chute de tension à moins de $10\\,\\%$, on choisit $R_2 \\leq R_L / 10$ (règle du « courant de pont 10× »). Sinon, on intercale un **étage suiveur** à transistor ou à amplificateur opérationnel.',
        ar: 'قاعدة التصميم — لإبقاء الهبوط أقل من 10%، نختار R₂ ≤ R_L / 10 (قاعدة «تيار المقسّم ١٠ أضعاف»). وإلا نضع بينهما مرحلة عزل (Buffer) بترانزستور أو مضخم عمليات.',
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
          ar: 'بدّل من «دون حمل» (5.00 V) إلى «مع حمل» وراقب كيف ينهار الجهد فجأة عند المخرج.',
          en: 'Switch from “Unloaded” ($5.00\\,\\text{V}$) to “Loaded” and watch the potential collapse abruptly.',
        },
        howItWorks: {
          fr: '### À vide\n$R_1$ et $R_2$ ($10\\,\\text{k}\\Omega$ chacune) ne laissent passer que $0{,}5\\,\\text{mA}$ et fixent $V_A = E_1/2 = 5{,}00\\,\\text{V}$.\n\n### En charge\n1. On branche $R_L = 1\\,\\text{k}\\Omega$ entre le nœud A et la masse : la loi des nœuds impose $I_1 = I_2 + I_L$.\n2. Le bloc inférieur tombe à $R_2 \\parallel R_L \\approx 909\\,\\Omega$, soit **dix fois moins** que $R_1$.\n3. Presque toute la tension ($9{,}17\\,\\text{V}$) chute dans $R_1$, et la sortie s’effondre à environ $0{,}83\\,\\text{V}$.',
          ar: 'عند الفراغ، لا تمرّر المقاومتان R₁ وR₂ (10 kΩ لكل منهما) سوى 0.5 mA وتثبّتان V_A عند E₁ / 2 = 5.00 V. لكن فور وصل الحمل R_L = 1 kΩ بين العقدة A والأرضي، يفرض قانون العقد I₁ = I₂ + I_L، فتهبط مقاومة الجزء السفلي إلى R₂ // R_L ≈ 909 Ω — أي أقل بعشر مرات من R₁! وهكذا تسحب R₁ معظم الجهد (9.17 V) وينهار المخرج إلى ~0.83 V.',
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
          ar: 'عند استخدام R₁ = R₂ = 220 Ω وحمل R_L = 2.2 kΩ، يكاد جهد المقسّم لا يتزحزح.',
          en: 'With $R_1 = R_2 = 220\\,\\Omega$ and $R_L = 2.2\\,\\text{k}\\Omega$, the divider barely sags at all.',
        },
        howItWorks: {
          fr: '1. **Un pont « gourmand ».** Le courant dans le pont ($\\dfrac{10\\,\\text{V}}{440\\,\\Omega} \\approx 22{,}7\\,\\text{mA}$) est volontairement environ **10 fois supérieur** à celui prélevé par $R_L = 2{,}2\\,\\text{k}\\Omega$ (environ $2\\,\\text{mA}$).\n2. **Effet sur le bloc inférieur.** $R_2 \\parallel R_L = 220 \\parallel 2200 = 200\\,\\Omega$, une valeur très proche de $220\\,\\Omega$.\n3. **Résultat.** $V_A$ ne recule que de $5{,}00\\,\\text{V}$ à $4{,}76\\,\\text{V}$.\n\n**Contrepartie** : une dissipation thermique plus élevée dans $R_1$ et $R_2$.',
          ar: 'هنا نصمّم التيار المار في المقسّم (10 V / 440 Ω ≈ 22.7 mA) ليكون أكبر بعمدٍ بنحو ١٠ أضعاف من تيار الحمل R_L = 2.2 kΩ (~2 mA). وبذلك تظل المكافئة R₂ // R_L = 220 // 2200 = 200 Ω قريبةً جداً من 220 Ω، فلا يتراجع جهد العقدة V_A إلا قليلاً من 5.00 V إلى 4.76 V — لكن مقابل تبديد حراري أعلى في R₁ وR₂.',
          en: '1. **A “hungry” divider.** The current in the divider ($\\dfrac{10\\,\\text{V}}{440\\,\\Omega} \\approx 22.7\\,\\text{mA}$) is deliberately about **10 times greater** than the current drawn by $R_L = 2.2\\,\\text{k}\\Omega$ (about $2\\,\\text{mA}$).\n2. **Effect on the lower block.** $R_2 \\parallel R_L = 220 \\parallel 2200 = 200\\,\\Omega$, a value very close to $220\\,\\Omega$.\n3. **Result.** $V_A$ only falls from $5.00\\,\\text{V}$ to $4.76\\,\\text{V}$.\n\n**Trade-off**: higher heat dissipation in $R_1$ and $R_2$.',
        },
        components: ['10V', '220Ω', '220Ω', '2.2kΩ'],
      },
    ],
    prediction: {
      question: {
        fr: 'Un pont alimenté en $10\\,\\text{V}$, avec $R_1 = R_2 = 10\\,\\text{k}\\Omega$, fournit $5{,}00\\,\\text{V}$ à vide. On y branche une charge $R_L = 1\\,\\text{k}\\Omega$ : quelle tension reste-t-il, approximativement ?',
        ar: 'مقسّم 10V بمقاومتين 10kΩ يعطي 5V دون حمل. إذا وصلنا به حملاً 1kΩ، كم سيبقى من الجهد تقريباً؟',
        en: 'A divider supplied at $10\\,\\text{V}$, with $R_1 = R_2 = 10\\,\\text{k}\\Omega$, delivers $5.00\\,\\text{V}$ unloaded. A load $R_L = 1\\,\\text{k}\\Omega$ is connected: roughly what voltage remains?',
      },
      options: [
        { fr: 'Environ $0{,}83\\,\\text{V}$ (l’association $10\\,\\text{k}\\Omega \\parallel 1\\,\\text{k}\\Omega$ vaut $\\approx 0{,}91\\,\\text{k}\\Omega$)', ar: 'حوالي 0.83V لأن التوازي يجعل الأسفل ≈ 0.91kΩ', en: 'About $0.83\\,\\text{V}$ (the combination $10\\,\\text{k}\\Omega \\parallel 1\\,\\text{k}\\Omega$ is $\\approx 0.91\\,\\text{k}\\Omega$)' },
        { fr: 'Toujours $5{,}00\\,\\text{V}$, car les résistances du pont n’ont pas changé', ar: 'يبقى 5.00V لأن مقاومتي المقسّم لم تتغيرا', en: 'Still $5.00\\,\\text{V}$, since the divider resistors have not changed' },
        { fr: '$9{,}10\\,\\text{V}$, car le courant total a augmenté', ar: '9.10V لأن التيار الكلي ازداد', en: '$9.10\\,\\text{V}$, since the total current has increased' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : environ $0{,}83\\,\\text{V}$.**\n\n1. $10\\,\\text{k}\\Omega$ en parallèle avec $1\\,\\text{k}\\Omega$ donne $909\\,\\Omega$.\n2. Le diviseur devient : $\\dfrac{0{,}91}{10{,}91} \\approx 8{,}3\\,\\%$.\n3. Soit $10\\,\\text{V} \\times 8{,}3\\,\\% \\approx 0{,}83\\,\\text{V}$ !',
        ar: 'تنخفض مقاومة 10 kΩ على التوازي مع 1 kΩ إلى 909 Ω. وبمقارنتها مع R₁ = 10 kΩ تصبح النسبة 0.91 / 10.91 ≈ 8.3% فقط، أي نحو 0.83 V.',
        en: '**Answer: about $0.83\\,\\text{V}$.**\n\n1. $10\\,\\text{k}\\Omega$ in parallel with $1\\,\\text{k}\\Omega$ gives $909\\,\\Omega$.\n2. The divider ratio becomes: $\\dfrac{0.91}{10.91} \\approx 8.3\\,\\%$.\n3. That is $10\\,\\text{V} \\times 8.3\\,\\% \\approx 0.83\\,\\text{V}$!',
      },
    },
    teacherNote: {
      fr: '**Démonstration parlante.** C’est exactement pour cette raison qu’on n’alimente **jamais** un moteur ou un Arduino $5\\,\\text{V}$ à partir d’une batterie $12\\,\\text{V}$ avec un simple pont diviseur.',
      ar: 'مثال واقعي ممتاز: لهذا السبب تحديداً لا نغذّي أبداً محركاً أو لوحة أردوينو 5 V من بطارية 12 V باستخدام مقسّم جهد بسيط.',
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
      ar: 'عندما يتعاون مصدران أو يتعاكسان في الحلقة نفسها، تعلّم كيف تجمع الجهود جبرياً من دون أي التباس في الإشارات.',
      en: 'When two sources **help or oppose each other** in the same loop: master the algebraic sum without ever getting a sign wrong.',
    },
    analogyTitle: {
      fr: 'Deux cyclistes sur une piste fermée',
      ar: 'مضختان في أنبوب مغلق واحد',
      en: 'Two Cyclists on a Closed Track',
    },
    analogyText: {
      fr: '- Si deux pompes poussent **dans le même sens**, leurs hauteurs s’additionnent : $E_1 + E_2$.\n- Si elles **se font face**, c’est la différence $E_1 - E_2$ qui décide à la fois de la **valeur** et du **sens réel** de circulation !',
      ar: 'إذا دفعت مضختان الماء في الاتجاه نفسه، فإن ضغطيهما يجتمعان معاً (E₁ + E₂). أما إذا تقابلتا وجهاً لوجه، فإن الفرق بينهما (E₁ − E₂) هو الذي يحدّد مقدار التدفق واتجاهه الحقيقي في الدارة.',
      en: '- If two pumps push **in the same direction**, their heads add up: $E_1 + E_2$.\n- If they **face each other**, the difference $E_1 - E_2$ decides both the **magnitude** and the **actual direction** of flow!',
    },
    theory: [
      {
        fr: '### Une méthode infaillible\n1. Choisissez un sens de parcours **arbitraire** (par exemple le sens horaire).\n2. Pile traversée du $-$ vers le $+$ : comptez $+E$.\n3. Pile traversée du $+$ vers le $-$ : comptez $-E$.',
        ar: 'طريقة مضمونة للحل — اختر اتجاه دوران افتراضياً حول الحلقة، مثل اتجاه عقارب الساعة. كلما عبرت بطاريةً من القطب السالب (−) إلى الموجب (+) أضف +E، وإذا عبرتها من الموجب (+) إلى السالب (−) فاطرح −E.',
        en: '### A foolproof method\n1. Choose an **arbitrary** direction of travel (for example clockwise).\n2. Battery crossed from $-$ to $+$: count $+E$.\n3. Battery crossed from $+$ to $-$: count $-E$.',
      },
      {
        fr: '### Un courant négatif n’est pas une erreur\nSi votre calcul donne un courant $I$ **négatif**, inutile de tout recommencer ! Cela signifie simplement que le courant réel circule **en sens inverse** de la flèche choisie au départ.',
        ar: 'إذا ظهر معك التيار I بإشارة سالبة، فلا داعي لإعادة الحساب أبداً — تعني الإشارة السالبة ببساطة أن التيار الحقيقي يجري عكس السهم الذي افترضته في البداية.',
        en: '### A negative current is not a mistake\nIf your calculation gives a **negative** current $I$, there is no need to start over! It simply means that the actual current flows **opposite** to the arrow chosen at the start.',
      },
      {
        fr: '### Application réelle\nUn chargeur de $14{,}2\\,\\text{V}$ branché **en opposition** sur une batterie de $12\\,\\text{V}$ impose un courant de recharge :\n$$I = \\dfrac{14{,}2 - 12}{R}$$',
        ar: 'تطبيق عملي — عند توصيل شاحن بجهد 14.2 V في حالة تعاكس مع بطارية 12 V، يدفع الشاحن تيار إعادة الشحن داخل البطارية بمقدار I = (14.2 − 12) / R.',
        en: '### Real-world application\nA $14.2\\,\\text{V}$ charger connected **in opposition** to a $12\\,\\text{V}$ battery drives a charging current:\n$$I = \\dfrac{14.2 - 12}{R}$$',
      },
    ],
    formula: '$+E_1 - I R_1 - I R_2 \\pm E_2 = 0 \\ \\Rightarrow \\ I = \\dfrac{E_1 \\pm E_2}{R_1 + R_2}$',
    formulaVars: [
      { symbol: '$E_1,\\ E_2$', meaning: { fr: 'Deux sources dans la maille', ar: 'مصدران داخل الحلقة', en: 'Two sources in the loop' }, unit: '$\\text{V}$' },
      { symbol: '$\\pm E_2$', meaning: { fr: '$+E_2$ en série additive, $-E_2$ en opposition', ar: '+E₂ عند التتالي المتعاون، و−E₂ عند التعاكس', en: '$+E_2$ when series-aiding, $-E_2$ when opposing' }, unit: '$\\text{V}$' },
      { symbol: '$I$', meaning: { fr: 'Courant algébrique (signé)', ar: 'التيار الجبري مع إشارته', en: 'Algebraic (signed) current' }, unit: '$\\text{mA}$' },
    ],
    examples: [
      {
        id: 'dual-opposing',
        pageRef: 'Ex. 5.1',
        title: { fr: 'Batterie en charge (opposition)', ar: 'شحن بطارية (مصدران متعاكسان)', en: 'Battery Being Charged (Opposition)' },
        summary: {
          fr: '$E_1 = 12\\,\\text{V}$ s’oppose à $E_2$ : montez $E_2$ au-dessus de $E_1$ pour voir le courant s’inverser en direct.',
          ar: 'يتقابل E₁ = 12 V مع E₂ وجهاً لوجه: ارفع E₂ فوق E₁ لتشاهد انعكاس اتجاه التيار وإشارته فوراً.',
          en: '$E_1 = 12\\,\\text{V}$ opposes $E_2$: raise $E_2$ above $E_1$ to see the current reverse live.',
        },
        howItWorks: {
          fr: '1. **Montage.** Les bornes positives de $E_1$ et $E_2$ se font face, à travers les résistances $R_1$ et $R_2$ en série.\n2. **Tension motrice nette.** Elle vaut $\\Delta E = E_1 - E_2$.\n3. **Si $E_1 > E_2$** : $E_1$ fait entrer un courant positif par la borne $+$ de $E_2$, ce qui la **recharge**.\n4. **Si $E_2 > E_1$** : $\\Delta E$ devient négatif et le courant **s’inverse** aussitôt, circulant de $E_2$ vers $E_1$.',
          ar: 'يتواجه القطبان الموجبان للمصدرين E₁ وE₂ عبر المقاومتين المتتاليتين R₁ وR₂، فتصبح القوة المحركة الصافية في الحلقة هي الفرق ΔE = E₁ − E₂. طالما أن E₁ > E₂، يدفع E₁ تياراً موجباً نحو القطب الموجب لـ E₂ (كما في شحن البطارية). وعندما يرتفع E₂ فوق E₁ تصبح ΔE سالبة فينعكس اتجاه التيار فوراً ليتدفق من E₂ نحو E₁.',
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
          ar: 'تتجمع قوتَا المصدرين (E₁ + E₂) في الاتجاه نفسه حول الحلقة لزيادة التيار.',
          en: 'The two voltages add up ($E_1 + E_2$), because they act in the same direction around the loop.',
        },
        howItWorks: {
          fr: 'Ici, $E_2$ est orientée dans le même sens horaire que $E_1$ (du $-$ vers le $+$).\n\n- En parcourant la maille, les deux sources **additionnent leurs efforts** : $E_{tot} = E_1 + E_2$.\n- Le courant vaut donc $I = \\dfrac{E_1 + E_2}{R_1 + R_2}$.\n\nC’est exactement le principe de la lampe torche, où l’on place deux piles bout à bout pour additionner leurs tensions.',
          ar: 'في هذا التوصيل يتجه المصدر E₂ في المسار نفسه مع عقارب الساعة مثل E₁ (من السالب إلى الموجب). وعند تتبع الحلقة يجمع المصدران جهديهما معاً ليصبح المجموع E_tot = E₁ + E₂، فيسري تيار قدره (E₁ + E₂) / (R₁ + R₂)، تماماً مثل وضع بطاريتين متتاليتين داخل مصباح يدوي.',
          en: 'Here, $E_2$ is oriented in the same clockwise direction as $E_1$ (from $-$ to $+$).\n\n- Going around the loop, the two sources **combine their efforts**: $E_{tot} = E_1 + E_2$.\n- The current is therefore $I = \\dfrac{E_1 + E_2}{R_1 + R_2}$.\n\nThis is exactly the principle of a torch, where two batteries are placed end to end to add their voltages.',
        },
        components: ['9V', '4.5V', '1kΩ', '1kΩ'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans une même maille, $E_1 = 9\\,\\text{V}$ et $E_2 = 12\\,\\text{V}$ sont montées « $+$ face à $+$ » (en opposition), avec $R_{tot} = 1\\,\\text{k}\\Omega$. Que vaut le courant ?',
        ar: 'في حلقة واحدة، رُبطت E₁ = 9 V وE₂ = 12 V بتعاكس (+ مقابل +) مع مقاومة كلية 1 kΩ. ما قيمة التيار وما اتجاهه؟',
        en: 'In the same loop, $E_1 = 9\\,\\text{V}$ and $E_2 = 12\\,\\text{V}$ are connected “$+$ facing $+$” (in opposition), with $R_{tot} = 1\\,\\text{k}\\Omega$. What is the current?',
      },
      options: [
        { fr: '$3{,}0\\,\\text{mA}$, poussés par $E_2$ vers $E_1$', ar: '3.0 mA يدفعها المصدر الأكبر E₂ نحو E₁', en: '$3.0\\,\\text{mA}$, driven by $E_2$ toward $E_1$' },
        { fr: '$21{,}0\\,\\text{mA}$, car les deux piles s’additionnent', ar: '21.0 mA لأن البطاريتين تتجمعان دائماً', en: '$21.0\\,\\text{mA}$, because the two batteries add up' },
        { fr: '$0\\,\\text{mA}$, car les deux pôles $+$ se bloquent mutuellement', ar: '0 mA لأن القطبين الموجبين يمنعان مرور التيار', en: '$0\\,\\text{mA}$, because the two $+$ terminals block each other' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : $3{,}0\\,\\text{mA}$ poussés par $E_2$.** Somme algébrique dans le sens horaire :\n$$+9 - 12 - I \\cdot 1\\,\\text{k}\\Omega = 0 \\ \\Rightarrow \\ I = -3\\,\\text{mA}$$\nLe signe « $-$ » indique un courant de $3\\,\\text{mA}$ dans le sens **anti-horaire**, imposé par $E_2$.',
        ar: 'بالمجموع الجبري مع عقارب الساعة: +9 − 12 − I·1 kΩ = 0، ومنه I = −3 mA. وتعني الإشارة السالبة تياراً قدره 3 mA عكس عقارب الساعة يقوده المصدر الأقوى E₂.',
        en: '**Answer: $3.0\\,\\text{mA}$ driven by $E_2$.** Algebraic sum in the clockwise direction:\n$$+9 - 12 - I \\cdot 1\\,\\text{k}\\Omega = 0 \\ \\Rightarrow \\ I = -3\\,\\text{mA}$$\nThe “$-$” sign indicates a $3\\,\\text{mA}$ current in the **anticlockwise** direction, imposed by $E_2$.',
      },
    },
    teacherNote: {
      fr: '**Message clé.** Un signe négatif n’est **jamais une faute de calcul** : c’est une information physique précieuse, qui indique le sens réel du courant.',
      ar: 'ذكّر المتعلّمين بأن الإشارة السالبة في التيار ليست خطأً حسابياً أبداً، بل هي معلومة فيزيائية دقيقة تكشف الاتجاه الحقيقي لسريان التيار.',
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
      ar: 'كل ملي أمبير يدخل إلى نقطة التقاء أو لحام يجب أن يخرج منها كاملاً — فلا تتراكم الشحنات عند أي عقدة إطلاقاً.',
      en: 'All the current entering a junction must leave it unchanged: **no charge ever accumulates there**.',
    },
    analogyTitle: {
      fr: 'Le raccord de plomberie en T ou en étoile',
      ar: 'وصلة أنابيب المياه المتفرّعة (حرف T)',
      en: 'The T or Star Plumbing Fitting',
    },
    analogyText: {
      fr: 'Si $15\\,\\text{L/min}$ arrivent dans un raccord en laiton et que le tuyau de gauche emporte $10\\,\\text{L/min}$, le tuyau de droite emporte **obligatoirement** $5\\,\\text{L/min}$.\n\nDe même, chaque branche en parallèle voit la même pression $E$, et les débits s’additionnent.',
      ar: 'إذا دخل 15 لتراً في الدقيقة إلى وصلة نحاسية وخرج 10 لترات من الأنبوب الأيسر، فلا بد أن يخرج 5 لترات من الأنبوب الأيمن. كل فرع متوازٍ يستقبل الضغط نفسه E، ومجموع التدفقات الخارجة يساوي الداخل دائماً.',
      en: 'If $15\\,\\text{L/min}$ arrive at a brass fitting and the left pipe carries away $10\\,\\text{L/min}$, the right pipe **necessarily** carries away $5\\,\\text{L/min}$.\n\nLikewise, each parallel branch sees the same pressure $E$, and the flows add up.',
    },
    theory: [
      {
        fr: '### Définition d’un nœud\nUn **nœud** est un point de jonction reliant **au moins trois fils**. La loi des nœuds affirme :\n$$\\sum I_{entrants} = \\sum I_{sortants} \\quad \\Leftrightarrow \\quad \\sum I_{nœud} = 0$$\n[Schéma à insérer : nœud A relié à quatre fils ; $I_1$ et $I_2$ fléchés vers le nœud, $I_3$ et $I_4$ fléchés en s’éloignant ; légende $I_1 + I_2 = I_3 + I_4$.]',
        ar: 'تعريف العقدة — العقدة هي نقطة اتصال تجمع ثلاثة أسلاك أو أكثر. وينص قانون كيرشوف للعقد على أن مجموع التيارات الداخلة يساوي مجموع التيارات الخارجة (∑ I_in = ∑ I_out)، أي ∑ I_node = 0.',
        en: '### Definition of a node\nA **node** is a junction point connecting **at least three wires**. The node law states:\n$$\\sum I_{in} = \\sum I_{out} \\quad \\Leftrightarrow \\quad \\sum I_{node} = 0$$\n[Diagram to insert: node A connected to four wires; $I_1$ and $I_2$ arrowed toward the node, $I_3$ and $I_4$ arrowed away from it; caption $I_1 + I_2 = I_3 + I_4$.]',
      },
      {
        fr: '### Branches en parallèle sous la tension $E$\nPlus une branche a une **faible résistance** $R$, plus elle laisse passer de courant : $I_k = E / R_k$. La résistance équivalente totale reste toujours inférieure à celle de la plus petite branche.',
        ar: 'الفروع المتوازية تحت الجهد E — كلما كانت مقاومة الفرع أصغر سمحت بمرور تيار أكبر (I_k = E / R_k)، وتظل المقاومة المكافئة الكلية دائماً أصغر من أصغر مقاومة منفردة.',
        en: '### Parallel branches at voltage $E$\nThe **lower the resistance** $R$ of a branch, the more current it passes: $I_k = E / R_k$. The total equivalent resistance always stays below that of the smallest branch.',
      },
      {
        fr: '### Conséquence pratique\nOuvrir (couper) une branche parallèle ramène son courant à $0\\,\\text{mA}$. En revanche, cela ne modifie **ni la tension** $E$, **ni les courants** des autres branches.',
        ar: 'نتيجة عملية — عند فتح أحد الفروع المتوازية ينخفض تياره وحده إلى 0 mA، بينما لا يتغير الجهد E ولا تتأثر تيارات الفروع الأخرى إطلاقاً.',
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
          ar: 'يتفرع التيار إلى I₁ = 9 mA وI₂ = 4.5 mA، ثم يجتمعان في خط العودة ليعطيا 13.5 mA بدقة.',
          en: '$I_1 = 9\\,\\text{mA}$ and $I_2 = 4.5\\,\\text{mA}$ merge on the return path to give exactly $13.5\\,\\text{mA}$ again.',
        },
        howItWorks: {
          fr: '1. **Même tension.** La pile $E_1$ maintient le bus supérieur (nœud A) à la même tension pour les deux résistances en parallèle.\n2. **Courants indépendants.** La branche $R_1$ tire $I_1 = E_1 / R_1$ et la branche $R_2$ tire $I_2 = E_1 / R_2$, de manière totalement indépendante.\n3. **Loi des nœuds.** Au nœud d’entrée comme au nœud de retour (masse), la somme des courants vaut exactement $I_{tot} = I_1 + I_2$.',
          ar: 'تحافظ البطارية E₁ على الخط العلوي (العقدة A) عند الجهد نفسه للمقاومتين الموصولتين على التوازي. تسحب المقاومة R₁ تيارها I₁ = E₁ / R₁ وتسحب R₂ تيارها I₂ = E₁ / R₂ باستقلال تام. وعند عقدة الدخول كما عند خط العودة GND، يساوي التيار الكلي مجموعهما بدقة: I_tot = I₁ + I₂.',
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
          ar: 'ثلاثة أحمال مستقلة تحت جهد 9 V: لاحظ تحقق ∑ I = I₁ + I₂ + I₃ في كل لحظة.',
          en: 'Three independent loads at $9\\,\\text{V}$: observe $\\sum I = I_1 + I_2 + I_3$.',
        },
        howItWorks: {
          fr: 'Trois résistances $R_1$, $R_2$ et $R_3$ sont branchées en parallèle entre le rail positif $V_A = E_1$ et la masse.\n\n- **Ajouter la 3ᵉ branche** abaisse la résistance équivalente et augmente le courant total fourni par la source : $I_{tot} = I_1 + I_2 + I_3$.\n- **Les branches voisines** ne sont pas affectées : $I_1$ et $I_2$ restent rigoureusement inchangés.',
          ar: 'تتصل المقاومات الثلاث R₁ وR₂ وR₃ على التوازي بين خط الجهد الموجب V_A = E₁ والأرضي. إضافة فرع ثالث تخفّض المقاومة المكافئة الكلية وترفع التيار المسحوب من المصدر إلى (I_tot = I₁ + I₂ + I₃)، بينما يبقى تيار الفرعين المجاورين I₁ وI₂ ثابتين تماماً دون أي تغيير.',
          en: 'Three resistors $R_1$, $R_2$ and $R_3$ are connected in parallel between the positive rail $V_A = E_1$ and ground.\n\n- **Adding the 3rd branch** lowers the equivalent resistance and increases the total current supplied by the source: $I_{tot} = I_1 + I_2 + I_3$.\n- **The neighbouring branches** are not affected: $I_1$ and $I_2$ stay strictly unchanged.',
        },
        components: ['9V', '1kΩ', '2kΩ', '1.5kΩ'],
      },
    ],
    prediction: {
      question: {
        fr: 'Sur une batterie de $12\\,\\text{V}$, la branche 1 tire $20\\,\\text{mA}$, la branche 2 tire $40\\,\\text{mA}$ et la branche 3 est débranchée ($0\\,\\text{mA}$). Que mesure l’ampèremètre principal ?',
        ar: 'على بطارية 12 V، يسحب الفرع 1 تياراً قدره 20 mA، والفرع 2 يسحب 40 mA، والفرع 3 مفصول (0 mA). كم يقرأ الأميتر الرئيسي؟',
        en: 'On a $12\\,\\text{V}$ battery, branch 1 draws $20\\,\\text{mA}$, branch 2 draws $40\\,\\text{mA}$ and branch 3 is disconnected ($0\\,\\text{mA}$). What does the main ammeter read?',
      },
      options: [
        { fr: '$60\\,\\text{mA}$ ($I_{tot} = 20 + 40 + 0\\,\\text{mA}$)', ar: '60 mA لأن I_tot = 20 + 40 + 0 mA', en: '$60\\,\\text{mA}$ ($I_{tot} = 20 + 40 + 0\\,\\text{mA}$)' },
        { fr: '$20\\,\\text{mA}$ (le courant prend toujours le chemin le plus court)', ar: '20 mA لأن التيار يأخذ دائماً أقصر مسار', en: '$20\\,\\text{mA}$ (current always takes the shortest path)' },
        { fr: '$0\\,\\text{mA}$, car la branche 3 est ouverte', ar: '0 mA لأن الفرع الثالث مفتوح', en: '$0\\,\\text{mA}$, because branch 3 is open' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : $60\\,\\text{mA}$.** Chaque branche fermée sous $12\\,\\text{V}$ conduit indépendamment. D’après la loi des nœuds, la batterie fournit la somme : $20 + 40 = 60\\,\\text{mA}$.',
        ar: 'كل فرع مغلق تحت 12 V يمرّر تياره باستقلال تام. وبحسب قانون العقد، تزوّد البطارية مجموع التيارات: 20 + 40 = 60 mA.',
        en: '**Answer: $60\\,\\text{mA}$.** Each closed branch at $12\\,\\text{V}$ conducts independently. By the node law, the battery supplies the sum: $20 + 40 = 60\\,\\text{mA}$.',
      },
    },
    teacherNote: {
      fr: '**Conseil.** Utilisez le bouton « Couper une branche » : il montre concrètement que les branches parallèles **restent indépendantes**, alors qu’une coupure bloque **tout** un circuit série.',
      ar: 'جرّب زر «فتح فرع» في هذا الفصل لترى بوضوح أن الفروع المتوازية تظل مستقلة، على عكس دارات التوالي التي يتوقف فيها التيار بالكامل عند أي قطع.',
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
      ar: 'احسب مقاومة حماية LED بقانون الحلقات، واكتشف لماذا يستأثر مصباح واحد بالتيار ويطفئ الآخر عند توصيلهما على التوازي.',
      en: 'Size an LED’s resistor using the loop law, and understand why two different LEDs in parallel **cannibalise each other**.',
    },
    analogyTitle: {
      fr: 'Deux clapets tarés à des pressions différentes',
      ar: 'صمّامان يفتحان عند ضغطين مختلفين',
      en: 'Two Valves Set to Different Pressures',
    },
    analogyText: {
      fr: 'Une LED rouge s’ouvre dès $1{,}9\\,\\text{m}$ de pression, tandis qu’une LED bleue en exige $3{,}1\\,\\text{m}$.\n\nPlacées côte à côte sur le même tuyau, la rouge s’ouvre la première et **plafonne la pression** à $1{,}9\\,\\text{m}$ : la bleue reste fermée pour toujours !',
      ar: 'تفتح الـ LED الحمراء عند جهد 1.9 V فقط، بينما تحتاج الزرقاء إلى 3.1 V. إذا رُبطتا جنباً إلى جنب على الأنبوب نفسه، تفتح الحمراء أولاً وتُبقي الضغط محصوراً عند 1.9 V، فتبقى الزرقاء مغلقة ومنطفئة تماماً.',
      en: 'A red LED opens at $1.9\\,\\text{m}$ of pressure, while a blue LED requires $3.1\\,\\text{m}$.\n\nPlaced side by side on the same pipe, the red one opens first and **caps the pressure** at $1.9\\,\\text{m}$: the blue one stays closed forever!',
    },
    theory: [
      {
        fr: '### Maille comportant une LED\nLa diode impose sa **tension de seuil** $V_F$ (environ $1{,}9\\,\\text{V}$ pour une rouge, $3{,}1\\,\\text{V}$ pour une bleue ou une blanche). D’après la loi des mailles, la résistance reçoit **exactement le reste** :\n$$U_R = E - V_F$$',
        ar: 'الحلقة مع مصباح LED — يفرض الثنائي الضوئي جهد عتبته V_F (قرابة 1.9 V للأحمر و3.1 V للأزرق أو الأبيض). وبحسب قانون الحلقات، تأخذ المقاومة الفائض المتبقي تماماً: U_R = E − V_F.',
        en: '### A loop containing an LED\nThe diode imposes its **forward voltage** $V_F$ (about $1.9\\,\\text{V}$ for red, $3.1\\,\\text{V}$ for blue or white). By the loop law, the resistor receives **exactly the rest**:\n$$U_R = E - V_F$$',
      },
      {
        fr: '### Le piège du parallèle\nSi deux LEDs différentes partagent **une seule résistance** en parallèle, celle qui a le **plus petit seuil** $V_F$ fixe la tension du nœud $V_A$.\n\n- Elle absorbe alors $100\\,\\%$ du courant (avec un risque de destruction) ;\n- elle **empêche l’autre** de s’allumer.',
        ar: 'فخ التوصيل على التوازي — إذا تشارك مصباحا LED مختلفان مقاومة واحدة على التوازي، فإن صاحب العتبة الأصغر V_F يثبّت جهد العقدة V_A عند حده. عندئذٍ يسحب 100% من التيار (ما قد يتلفه) ويمنع المصباح الآخر من الإضاءة.',
        en: '### The parallel trap\nIf two different LEDs share **a single resistor** in parallel, the one with the **lower threshold** $V_F$ sets the node voltage $V_A$.\n\n- It then takes $100\\,\\%$ of the current (with a risk of destruction);\n- it **prevents the other** from lighting.',
      },
      {
        fr: '### La bonne solution\n- Prévoir **une résistance par branche** parallèle, afin de former deux mailles indépendantes ;\n- ou câbler les LEDs **en série**, à condition que $E > V_{F1} + V_{F2}$.',
        ar: 'الحل الصحيح — خصّص مقاومة مستقلة لكل فرع متوازٍ لتكوين حلقتين منفصلتين تماماً، أو وصّل المصباحين على التوالي إذا كان جهد المصدر أكبر من مجموع عتبتيهما (E > V_F1 + V_F2).',
        en: '### The right solution\n- Provide **one resistor per parallel branch**, so as to form two independent loops;\n- or wire the LEDs **in series**, provided that $E > V_{F1} + V_{F2}$.',
      },
    ],
    formula: '$R = \\dfrac{E - \\sum V_F}{I_{LED}}$',
    formulaVars: [
      { symbol: '$V_F$', meaning: { fr: 'Tension de seuil de la LED', ar: 'جهد العتبة الأمامي للـ LED', en: 'LED forward voltage' }, unit: '$\\text{V}$' },
      { symbol: '$E - \\sum V_F$', meaning: { fr: 'Tension restant aux bornes de $R$', ar: 'الجهد المتبقي على المقاومة R', en: 'Voltage remaining across $R$' }, unit: '$\\text{V}$' },
      { symbol: '$I_{LED}$', meaning: { fr: 'Courant visé (ex. $10$ à $20\\,\\text{mA}$)', ar: 'التيار المطلوب (مثلاً 10–20 mA)', en: 'Target current (e.g. $10$ to $20\\,\\text{mA}$)' }, unit: '$\\text{mA}$' },
    ],
    examples: [
      {
        id: 'led-parallel-trap',
        pageRef: 'Ex. 7.1',
        title: { fr: 'Piège : rouge (1,9 V) // bleue (3,1 V)', ar: 'فخ التوازي: أحمر (1.9 V) // أزرق (3.1 V)', en: 'Trap: Red (1.9 V) // Blue (3.1 V)' },
        summary: {
          fr: 'Une seule résistance pour deux LEDs : la rouge brille à pleine puissance, la bleue reste éteinte.',
          ar: 'مقاومة واحدة لمصباحين: يشتعل الأحمر بأقصى سطوع بينما يبقى الأزرق منطفئاً تماماً.',
          en: 'A single resistor for two LEDs: the red one shines at full power, the blue one stays dark.',
        },
        howItWorks: {
          fr: '### Mode piège (une seule résistance $R_1$ partagée)\n1. La LED rouge commence à conduire dès que $V_A$ atteint $1{,}9\\,\\text{V}$, et **bloque ce nœud** à $1{,}9\\,\\text{V}$.\n2. La LED bleue exige au moins $3{,}1\\,\\text{V}$ : aucun courant ne peut la traverser ($I_{bleue} = 0\\,\\text{mA}$).\n3. Toute la tension excédentaire ($E_1 - 1{,}9\\,\\text{V}$) s’applique à $R_1$, dont le courant va entièrement à la LED rouge.\n\n### Mode résistances séparées\nChaque LED retrouve **sa propre maille**, et les deux brillent normalement.',
          ar: 'في وضع الفخ (مع مشاركة مقاومة واحدة R₁)، تبدأ الـ LED الحمراء بالتوصيل فور وصول V_A إلى 1.9 V وتثبّت العقدة عند هذا الجهد. وبما أن الـ LED الزرقاء تحتاج إلى 3.1 V على الأقل، يبقى تيارها صفراً (I_blue = 0 mA)، ويتجه كل التيار الناتج عن الفائض (E₁ − 1.9 V) عبر R₁ نحو الحمراء وحدها. وبمجرد الفصل إلى مقاومتين مستقلتين، تستعيد كل LED حلقتها الخاصة ويضيئان معاً بشكل طبيعي.',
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
          ar: 'احسب U_R = E − V_F واضبط R₁ للوصول إلى تيار آمن بين 10 و15 mA دون تسخين الـ LED.',
          en: 'Compute $U_R = E - V_F$ and adjust $R_1$ to target $10$ to $15\\,\\text{mA}$ without overheating the LED.',
        },
        howItWorks: {
          fr: '1. **Une tension quasi constante.** $R_1$ et la LED sont en série ; la diode maintient à ses bornes une tension presque constante $V_F$ ($1{,}9\\,\\text{V}$ pour une rouge, ou $5{,}0\\,\\text{V}$ pour une rouge et une bleue en série).\n2. **Le surplus sur la résistance.** La loi des mailles reporte tout le surplus, $E_1 - \\sum V_F$, sur $R_1$.\n3. **Le courant de sécurité.** C’est donc $R_1$ qui fixe directement le courant :\n$$I = \\dfrac{E_1 - \\sum V_F}{R_1}$$\n\nSi $E_1$ descend sous $\\sum V_F$, la LED s’éteint.',
          ar: 'تُوصَل المقاومة R₁ والـ LED على التوالي، فتحافظ الـ LED على جهد شبه ثابت V_F على طرفيها (1.9 V للحمراء وحدها، أو 5.0 V للأحمر والأزرق معاً على التوالي). وبحسب قانون الحلقات، يتحمّل R₁ كامل الفرق (E₁ − ∑V_F) فيحدّد تيار الأمان مباشرة I = (E₁ − ∑V_F) / R₁، وتنطفئ الإضاءة إذا هبط E₁ دون ∑V_F.',
          en: '1. **An almost constant voltage.** $R_1$ and the LED are in series; the diode holds an almost constant voltage $V_F$ across itself ($1.9\\,\\text{V}$ for a red one, or $5.0\\,\\text{V}$ for a red and a blue in series).\n2. **The surplus on the resistor.** The loop law places the entire surplus, $E_1 - \\sum V_F$, across $R_1$.\n3. **The safe current.** It is therefore $R_1$ that directly sets the current:\n$$I = \\dfrac{E_1 - \\sum V_F}{R_1}$$\n\nIf $E_1$ falls below $\\sum V_F$, the LED goes out.',
        },
        components: ['9V', '470Ω', 'LED 2V'],
      },
    ],
    prediction: {
      question: {
        fr: 'Une pile de $5\\,\\text{V}$ alimente, à travers une seule résistance de $150\\,\\Omega$, une LED rouge ($1{,}9\\,\\text{V}$) et une LED bleue ($3{,}1\\,\\text{V}$) soudées en parallèle. Que se passe-t-il ?',
        ar: 'تغذّي بطارية 5 V عبر مقاومة واحدة 150 Ω مصباح LED أحمر (1.9 V) وآخر أزرق (3.1 V) ملحومين على التوازي. ماذا يحدث؟',
        en: 'A $5\\,\\text{V}$ battery supplies, through a single $150\\,\\Omega$ resistor, a red LED ($1.9\\,\\text{V}$) and a blue LED ($3.1\\,\\text{V}$) soldered in parallel. What happens?',
      },
      options: [
        { fr: 'Seule la rouge s’allume (environ $20{,}7\\,\\text{mA}$) ; la bleue reste éteinte à $1{,}9\\,\\text{V}$', ar: 'يضيء الأحمر فقط (~20.7 mA) ويبقى الأزرق منطفئاً عند 1.9 V', en: 'Only the red one lights (about $20.7\\,\\text{mA}$); the blue one stays dark at $1.9\\,\\text{V}$' },
        { fr: 'Les deux s’allument à moitié, car le courant se divise en deux', ar: 'يضيئان بنصف الشدة لأن التيار ينقسم بينهما', en: 'Both light at half brightness, because the current splits in two' },
        { fr: 'Seule la bleue s’allume, car $3{,}1\\,\\text{V}$ est plus grand', ar: 'يضيء الأزرق فقط لأن جهده 3.1 V أكبر', en: 'Only the blue one lights, because $3.1\\,\\text{V}$ is larger' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : seule la rouge s’allume.**\n\n1. La LED rouge conduit dès $1{,}9\\,\\text{V}$ et bloque $V_A$ à $1{,}9\\,\\text{V}$.\n2. Pour la bleue (seuil $3{,}1\\,\\text{V}$), $1{,}9\\,\\text{V}$ est insuffisant !\n3. Tout le courant passe dans la rouge : $I = \\dfrac{5 - 1{,}9}{150} = 20{,}7\\,\\text{mA}$.',
        ar: 'يبدأ المصباح الأحمر بالتوصيل عند 1.9 V ويثبّت V_A عند هذا الحد، وهو غير كافٍ أبداً لعتبة الأزرق (3.1 V). لذا يمر كامل التيار (5 − 1.9)/150 = 20.7 mA عبر الأحمر.',
        en: '**Answer: only the red one lights.**\n\n1. The red LED conducts from $1.9\\,\\text{V}$ and clamps $V_A$ at $1.9\\,\\text{V}$.\n2. For the blue one (threshold $3.1\\,\\text{V}$), $1.9\\,\\text{V}$ is not enough!\n3. All the current flows through the red one: $I = \\dfrac{5 - 1.9}{150} = 20.7\\,\\text{mA}$.',
      },
    },
    teacherNote: {
      fr: '**Démonstration.** Basculez l’interrupteur « Résistances séparées » sur le banc : la LED bleue s’allume instantanément dès que les deux branches sont découplées !',
      ar: 'جرّب تبديل مفتاح «مقاومات منفصلة» على المنضدة لترى الـ LED الزرقاء تضيء في اللحظة نفسها التي تنفصل فيها الحلقتان.',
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
      ar: 'حل دارة بمصدرين وثلاثة فروع في سطرين فقط عبر جهد العقدة الوسطى، وتعلم كيفية موازنة جسر قياس عند 0.00 V تماماً.',
      en: 'Solve a network with two sources and three branches **in two lines**, thanks to the node potential, and balance a measuring bridge at $0.00\\,\\text{V}$.',
    },
    analogyTitle: {
      fr: 'Le lac central alimenté par deux réservoirs',
      ar: 'بحيرة وسطى يغذّيها خزّانان مرتفعان',
      en: 'The Central Lake Fed by Two Reservoirs',
    },
    analogyText: {
      fr: 'Deux châteaux d’eau $E_1$ et $E_2$ se déversent dans un lac central $V_A$, muni d’un exutoire $R_3$.\n\nLe niveau $V_A$ se stabilise **exactement** là où le débit total entrant égale le débit sortant par $R_3$.',
      ar: 'يصب خزانان E₁ وE₂ مياههما نحو حوض وسطي عند المنسوب V_A يملك مخرج تصريف R₃. يستقر منسوب الحوض V_A تماماً عند المستوى الذي يتساوى فيه مجموع الداخل مع الخارج عبر R₃.',
      en: 'Two water towers $E_1$ and $E_2$ pour into a central lake $V_A$, which has an outlet $R_3$.\n\nThe level $V_A$ settles **exactly** where the total inflow equals the outflow through $R_3$.',
    },
    theory: [
      {
        fr: '### Le raccourci de Millman\nConsidérons un réseau à 2 mailles partageant un nœud A : $E_1$ via $R_1$, $E_2$ via $R_2$, et une charge $R_3$ vers la masse.\n\n- La méthode des mailles exige de résoudre un **système $2 \\times 2$**.\n- En écrivant simplement $I_1 + I_2 = I_3$ au nœud A, le **théorème de Millman** donne directement le potentiel $V_A$, en une seule ligne.\n\n[Schéma à insérer : nœud central A ; à gauche, branche $E_1$ en série avec $R_1$ ; à droite, branche $E_2$ en série avec $R_2$ ; au centre, $R_3$ entre A et la masse ; courants $I_1$ et $I_2$ fléchés vers A, $I_3$ fléché de A vers la masse ; potentiel $V_A$ fléché de la masse vers A.]',
        ar: 'اختصار ميلمان — في شبكة من حلقتين تشتركان في العقدة A (حيث E₁ عبر R₁، وE₂ عبر R₂، والحمل R₃ نحو الأرضي)، يتطلّب تحليل الحلقات حل معادلتين. أما بكتابة I₁ + I₂ = I₃ عند العقدة A، فتمنحك مبرهنة ميلمان جهد العقدة V_A مباشرةً في سطر واحد.',
        en: '### Millman’s shortcut\nConsider a 2-loop network sharing a node A: $E_1$ via $R_1$, $E_2$ via $R_2$, and a load $R_3$ to ground.\n\n- The mesh method requires solving a **$2 \\times 2$ system**.\n- By simply writing $I_1 + I_2 = I_3$ at node A, **Millman’s theorem** gives the potential $V_A$ directly, in a single line.\n\n[Diagram to insert: central node A; on the left, branch $E_1$ in series with $R_1$; on the right, branch $E_2$ in series with $R_2$; in the centre, $R_3$ between A and ground; currents $I_1$ and $I_2$ arrowed toward A, $I_3$ arrowed from A to ground; potential $V_A$ arrowed from ground to A.]',
      },
      {
        fr: '### Calcul rapide des courants\nUne fois $V_A$ connu, chaque courant s’obtient par une simple soustraction :\n- $I_1 = \\dfrac{E_1 - V_A}{R_1}$ ;\n- $I_2 = \\dfrac{E_2 - V_A}{R_2}$ ;\n- $I_3 = \\dfrac{V_A}{R_3}$.',
        ar: 'حساب سريع للتيارات — فور معرفة V_A، يُحسب تيار كل فرع بعملية طرح مباشرة: I₁ = (E₁ − V_A)/R₁، وI₂ = (E₂ − V_A)/R₂، وI₃ = V_A / R₃.',
        en: '### Quick calculation of the currents\nOnce $V_A$ is known, each current follows from a simple subtraction:\n- $I_1 = \\dfrac{E_1 - V_A}{R_1}$;\n- $I_2 = \\dfrac{E_2 - V_A}{R_2}$;\n- $I_3 = \\dfrac{V_A}{R_3}$.',
      },
      {
        fr: '### Le pont de Wheatstone\nIl place **deux diviseurs de tension côte à côte**. Dès que $R_1 \\cdot R_L = R_2 \\cdot R_3$, les deux nœuds atteignent le même potentiel ($V_A = V_B$) : **aucun courant** ne traverse la branche centrale.',
        ar: 'جسر ويتستون — يضع الجسر مقسّمَي جهد جنباً إلى جنب. وعندما يتحقق التناسب R₁ · R_L = R₂ · R₃ يتساوى جهدا العقدتين (V_A = V_B) فلا يمر أي تيار عبر الفرع الوسطي.',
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
          ar: 'غيّر E₁ وE₂ وR₃ وراقب كيف يحقق V_A والتيارات الثلاثة قانوني الحلقات والعقد معاً.',
          en: 'Change $E_1$, $E_2$ and $R_3$: $V_A$ and the 3 currents obey the loop law and the node law simultaneously.',
        },
        howItWorks: {
          fr: '1. **Le réseau.** Deux sources, $E_1$ (via $R_1$) et $E_2$ (via $R_2$), convergent vers le nœud central A, relié à la masse par $R_3$.\n2. **Le potentiel du nœud.** $V_A$ est la **moyenne des sources pondérée par les conductances** (théorème de Millman) :\n$$V_A = \\dfrac{E_1/R_1 + E_2/R_2}{1/R_1 + 1/R_2 + 1/R_3}$$\n3. **Inversion possible.** Si $V_A$ dépasse $E_2$, le courant $I_2$ s’inverse et entre dans $E_2$, tout en respectant toujours $I_1 + I_2 = I_3$ au nœud A.',
          ar: 'يلتقي المصدران E₁ (عبر R₁) وE₂ (عبر R₂) عند العقدة الوسطى A الموصولة بالأرضي عبر R₃. ويستقر جهد العقدة V_A عند المتوسط الموزون حسب التوصيليات (مبرهنة ميلمان): V_A = (E₁/R₁ + E₂/R₂) / (1/R₁ + 1/R₂ + 1/R₃). وإذا ارتفع V_A فوق E₂ ينعكس التيار I₂ عائداً نحو E₂، ومع ذلك يظل الشرط I₁ + I₂ = I₃ متحققاً عند العقدة A دائماً.',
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
          ar: 'اضبط قيمة R_L حتى ينعدم فرق الجهد ΔV_AB = V_A − V_B عند 0.00 V تماماً.',
          en: 'Adjust $R_L$ to cancel $\\Delta V_{AB} = V_A - V_B$ exactly ($0.00\\,\\text{V}$).',
        },
        howItWorks: {
          fr: '### Deux diviseurs en parallèle\nLe pont place deux diviseurs de tension en parallèle sur $E_1$ :\n\n- **branche gauche** ($R_1$, $R_2$) : $V_A = E_1 \\cdot \\dfrac{R_2}{R_1 + R_2}$ ;\n- **branche droite** ($R_3$, capteur $R_L$) : $V_B = E_1 \\cdot \\dfrac{R_L}{R_3 + R_L}$.\n\n### La mesure\nLe voltmètre central lit la différence $\\Delta V_{AB} = V_A - V_B$. Dès que $\\dfrac{R_L}{R_3} = \\dfrac{R_2}{R_1}$, les potentiels s’égalisent ($\\Delta V_{AB} = 0{,}00\\,\\text{V}$). Autour de ce point d’équilibre, le pont permet de **détecter d’infimes variations** du capteur.',
          ar: 'يضع الجسر مقسّمَي جهد على التوازي مع المصدر E₁: يحدّد الفرع الأيسر (R₁, R₂) الجهد V_A = E₁ · R₂ / (R₁ + R₂)، بينما يحدّد الفرع الأيمن (R₃, الحساس R_L) الجهد V_B = E₁ · R_L / (R₃ + R_L). ويقرأ الفولتميتر الأوسط الفرق ΔV_AB = V_A − V_B. بمجرد تحقق R_L / R₃ = R₂ / R₁ يتساوى الجهدان (ΔV_AB = 0.00 V)، ما يسمح بالتقاط أدق تغير في الحساس.',
          en: '### Two dividers in parallel\nThe bridge places two voltage dividers in parallel across $E_1$:\n\n- **left branch** ($R_1$, $R_2$): $V_A = E_1 \\cdot \\dfrac{R_2}{R_1 + R_2}$;\n- **right branch** ($R_3$, sensor $R_L$): $V_B = E_1 \\cdot \\dfrac{R_L}{R_3 + R_L}$.\n\n### The measurement\nThe central voltmeter reads the difference $\\Delta V_{AB} = V_A - V_B$. As soon as $\\dfrac{R_L}{R_3} = \\dfrac{R_2}{R_1}$, the potentials become equal ($\\Delta V_{AB} = 0.00\\,\\text{V}$). Around this balance point, the bridge can **detect tiny variations** of the sensor.',
        },
        components: ['R₁', 'R₂', 'R₃', 'R_L'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans le réseau à 2 mailles, avec $E_1 = 10\\,\\text{V}$ ($R_1 = 1\\,\\text{k}\\Omega$), $E_2 = 4\\,\\text{V}$ ($R_2 = 1\\,\\text{k}\\Omega$) et $R_3 = 1\\,\\text{k}\\Omega$ vers la masse, que vaut le potentiel $V_A$ du nœud central ?',
        ar: 'في شبكة الحلقتين مع E₁ = 10 V (R₁ = 1 kΩ) وE₂ = 4 V (R₂ = 1 kΩ) وR₃ = 1 kΩ نحو الأرضي، كم يساوي جهد العقدة الوسطى V_A؟',
        en: 'In the 2-loop network, with $E_1 = 10\\,\\text{V}$ ($R_1 = 1\\,\\text{k}\\Omega$), $E_2 = 4\\,\\text{V}$ ($R_2 = 1\\,\\text{k}\\Omega$) and $R_3 = 1\\,\\text{k}\\Omega$ to ground, what is the potential $V_A$ of the central node?',
      },
      options: [
        { fr: '$4{,}67\\,\\text{V}$ $\\left[\\dfrac{10 + 4 + 0}{3}\\right]$', ar: '4.67 V  [ (10 + 4 + 0) / 3 ]', en: '$4.67\\,\\text{V}$ $\\left[\\dfrac{10 + 4 + 0}{3}\\right]$' },
        { fr: '$7{,}00\\,\\text{V}$ [moyenne simple $\\dfrac{10 + 4}{2}$]', ar: '7.00 V  [ المتوسط البسيط (10 + 4) / 2 ]', en: '$7.00\\,\\text{V}$ [simple average $\\dfrac{10 + 4}{2}$]' },
        { fr: '$14{,}00\\,\\text{V}$ [somme des deux piles]', ar: '14.00 V  [ مجموع البطاريتين ]', en: '$14.00\\,\\text{V}$ [sum of the two batteries]' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : $4{,}67\\,\\text{V}$.** Les trois résistances étant égales ($1\\,\\text{k}\\Omega$), la branche vers la masse ($0\\,\\text{V}$) **pèse autant** que $E_1$ et $E_2$ :\n$$V_A = \\dfrac{10 + 4 + 0}{3} = 4{,}67\\,\\text{V}$$',
        ar: 'بما أن المقاومات الثلاث متساوية وتبلغ 1 kΩ، فإن الفرع المتصل بالأرضي (0 V) يملك الوزن نفسه مثل E₁ وE₂، فتصبح النتيجة V_A = (10 + 4 + 0) / 3 = 4.67 V.',
        en: '**Answer: $4.67\\,\\text{V}$.** Since the three resistors are equal ($1\\,\\text{k}\\Omega$), the branch to ground ($0\\,\\text{V}$) **weighs as much** as $E_1$ and $E_2$:\n$$V_A = \\dfrac{10 + 4 + 0}{3} = 4.67\\,\\text{V}$$',
      },
    },
    teacherNote: {
      fr: '**À remarquer.** Dans cet exemple, $V_A = 4{,}67\\,\\text{V} > E_2 = 4\\,\\text{V}$ : $I_2$ devient légèrement négatif ($-0{,}67\\,\\text{mA}$). La maille 1 **recharge** alors la source de $4\\,\\text{V}$ !',
      ar: 'لاحظ أن قيمة V_A = 4.67 V هنا أكبر من E₂ = 4 V، مما يجعل I₂ سالباً قليلاً (−0.67 mA) — أي إن الحلقة الأولى تدفع تياراً يعيد شحن مصدر 4 V.',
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
      ar: 'لماذا تقرأ البطارية 9.0 V وهي مستريحة ثم تهبط فجأة إلى 6.2 V لحظة تشغيل المحرك؟ فسّر هذه الظاهرة عبر حلقة بسيطة تجمع r_i + R_L.',
      en: 'Why a battery measured at $9.0\\,\\text{V}$ at rest drops to $6.2\\,\\text{V}$ as soon as the motor starts: modelling with a simple $r_i + R_L$ loop.',
    },
    analogyTitle: {
      fr: 'Pression statique et tuyau entartré',
      ar: 'ضغط الماء الساكن مقابل أنبوب متكلّس من الداخل',
      en: 'Static Pressure and a Scaled-Up Pipe',
    },
    analogyText: {
      fr: 'Robinet fermé ($I = 0$), même un tuyau à moitié entartré affiche la **pression maximale** du réseau.\n\nMais dès qu’on ouvre la vanne en grand, le tartre interne $r_i$ freine le débit et **consomme une partie de la pression** avant même la sortie.',
      ar: 'عند إغلاق الصنبور تماماً (I = 0)، يُظهر حتى الأنبوب المتكلّس من الداخل كامل ضغط الشبكة. لكن فور فتح الصمام على مصراعيه، تعيق الرواسب الداخلية r_i التدفق وتستهلك جزءاً من الضغط قبل أن يصل الماء إلى المخرج أصلاً.',
      en: 'With the tap closed ($I = 0$), even a half-scaled pipe shows the network’s **full pressure**.\n\nBut as soon as the valve is opened wide, the internal scale $r_i$ restricts the flow and **uses up part of the pressure** before it even reaches the outlet.',
    },
    theory: [
      {
        fr: '### Modèle d’une source réelle\nAucune source réelle n’est parfaite. On la modélise par une **f.é.m. idéale** $E$ en série avec une **résistance interne** $r_i$. La loi des mailles donne alors :\n$$V_{bornes} = E - r_i \\cdot I$$\n[Schéma à insérer : générateur réel encadré en pointillés, contenant une source idéale $E$ en série avec $r_i$ ; bornes de sortie reliées à une charge $R_L$ ; courant $I$ fléché dans la maille ; tension $r_i \\cdot I$ fléchée aux bornes de $r_i$ ; $V_{bornes}$ fléchée aux bornes de $R_L$.]',
        ar: 'المصدر الحقيقي = بطارية مثالية + r_i — لا توجد بطارية مثالية في الواقع؛ لذلك نمثّلها بقوة دافعة كهربائية مثالية E موصولة على التوالي مع مقاومة داخلية r_i. عندئذٍ يعطينا قانون الحلقات الجهد المتاح على الأقطاب: V_bornes = E − r_i · I.',
        en: '### Model of a real source\nNo real source is perfect. It is modelled as an **ideal EMF** $E$ in series with an **internal resistance** $r_i$. The loop law then gives:\n$$V_{terminals} = E - r_i \\cdot I$$\n[Diagram to insert: real source framed by a dashed box, containing an ideal source $E$ in series with $r_i$; output terminals connected to a load $R_L$; current $I$ arrowed around the loop; voltage $r_i \\cdot I$ arrowed across $r_i$; $V_{terminals}$ arrowed across $R_L$.]',
      },
      {
        fr: '### Le piège du voltmètre à vide\nMesurer une pile de $9\\,\\text{V}$ **sans charge** ($I \\approx 0$) ne révèle pas son usure. Une pile usée affiche souvent encore $E \\approx 8{,}7\\,\\text{V}$ à vide, alors que sa résistance interne $r_i$ est montée à $20$ – $50\\,\\Omega$.',
        ar: 'فخ قياس البطارية من دون حمل — فحص بطارية 9 V بالفولتميتر وحده من دون سحب تيار (I ≈ 0) يخدعك ولا يكشف تآكلها؛ إذ قد تعرض البطارية المستهلكة E ≈ 8.7 V في الفراغ بينما تكون مقاومتها الداخلية r_i قد ارتفعت إلى 20–50 Ω.',
        en: '### The unloaded-voltmeter trap\nMeasuring a $9\\,\\text{V}$ battery **without a load** ($I \\approx 0$) does not reveal its wear. A worn battery often still shows $E \\approx 8.7\\,\\text{V}$ unloaded, while its internal resistance $r_i$ has risen to $20$ – $50\\,\\Omega$.',
      },
      {
        fr: '### Rendement et transfert de puissance\nLe rendement vaut :\n$$\\eta = \\dfrac{R_L}{r_i + R_L}$$\nLa puissance utile dans $R_L$ est **maximale lorsque $R_L = r_i$**, mais alors $50\\,\\%$ de l’énergie est perdue en chaleur dans la pile.',
        ar: 'كفاءة نقل الطاقة — تُحسب بالعلاقة η = R_L / (r_i + R_L). وتبلغ القدرة المفيدة على الحمل R_L ذروتها عندما يتساوى R_L = r_i، غير أن 50% من الطاقة يضيع حينها على شكل حرارة داخل البطارية نفسها.',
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
          ar: 'ارفع r_i من 0.5 Ω إلى 15 Ω ولاحظ كيف ينهار V_bornes بمجرد أن يسحب الحمل R_L تياراً.',
          en: 'Increase $r_i$ from $0.5\\,\\Omega$ to $15\\,\\Omega$ and watch $V_{terminals}$ collapse as soon as $R_L$ draws current.',
        },
        howItWorks: {
          fr: 'Une pile réelle se comporte comme une source parfaite $E_1$ suivie, en série, d’une résistance interne $r_i$ cachée dans son boîtier.\n\n- **À vide** ($R_L$ débranchée) : $I = 0$, la chute interne $r_i \\cdot I$ est nulle et les bornes affichent $E_1$.\n- **En charge** : le courant $I = \\dfrac{E_1}{r_i + R_L}$ crée une perte $U_{int} = r_i \\cdot I$ **à l’intérieur** de la pile. Il ne reste plus que $V_{bornes} = E_1 - r_i \\cdot I$ pour la charge.',
          ar: 'تتصرف البطارية الحقيقية كمصدر مثالي E₁ تليه على التوالي مقاومة داخلية r_i مخبأة داخل غلافها. في الفراغ (عند فصل R_L)، يكون I = 0؛ فلا يحدث أي هبوط داخلي وتقرأ الأقطاب الجهد الكامل E₁. لكن فور توصيل R_L، يُنتج التيار I = E₁ / (r_i + R_L) خسارة داخلية U_int = r_i · I داخل البطارية، فلا يصل إلى الحمل سوى المتبقي V_bornes = E₁ − r_i · I.',
          en: 'A real battery behaves like a perfect source $E_1$ followed, in series, by an internal resistance $r_i$ hidden in its case.\n\n- **Unloaded** ($R_L$ disconnected): $I = 0$, the internal drop $r_i \\cdot I$ is zero and the terminals show $E_1$.\n- **Under load**: the current $I = \\dfrac{E_1}{r_i + R_L}$ creates a loss $U_{int} = r_i \\cdot I$ **inside** the battery. Only $V_{terminals} = E_1 - r_i \\cdot I$ remains for the load.',
        },
        components: ['9V', 'r_i', 'R_L'],
      },
    ],
    prediction: {
      question: {
        fr: 'Une batterie de $12\\,\\text{V}$ ($r_i = 0{,}5\\,\\Omega$) alimente un démarreur qui tire $I = 8\\,\\text{A}$ (soit $R_L = 1\\,\\Omega$). Que vaut $V_{bornes}$, mesurée aux cosses ?',
        ar: 'تغذّي بطارية 12 V (مقاومتها الداخلية r_i = 0.5 Ω) بادئ تشغيل يسحب I = 8 A (أو حملاً R_L = 1 Ω). كم يقيس الفولتميتر على أقطاب البطارية؟',
        en: 'A $12\\,\\text{V}$ battery ($r_i = 0.5\\,\\Omega$) powers a starter motor drawing $I = 8\\,\\text{A}$ (i.e. $R_L = 1\\,\\Omega$). What is $V_{terminals}$, measured at the battery posts?',
      },
      options: [
        { fr: '$8{,}0\\,\\text{V}$ ($V_{bornes} = 12 - 0{,}5 \\times 8$)', ar: '8.0 V  (V_bornes = 12 − 0.5 × 8)', en: '$8.0\\,\\text{V}$ ($V_{terminals} = 12 - 0.5 \\times 8$)' },
        { fr: '$12{,}0\\,\\text{V}$ (la pile garde sa tension nominale)', ar: '12.0 V  (تحتفظ البطارية بجهدها الاسمي)', en: '$12.0\\,\\text{V}$ (the battery keeps its nominal voltage)' },
        { fr: '$16{,}0\\,\\text{V}$ (la résistance interne ajoute de la tension)', ar: '16.0 V  (المقاومة الداخلية ترفع الجهد)', en: '$16.0\\,\\text{V}$ (the internal resistance adds voltage)' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : $8{,}0\\,\\text{V}$.** D’après la loi des mailles :\n$$V_{bornes} = E - r_i \\cdot I = 12 - (0{,}5 \\times 8) = 8{,}0\\,\\text{V}$$\nLes $4\\,\\text{V}$ manquants **chauffent l’intérieur** de la batterie !',
        ar: 'بحسب قانون الحلقات: V_bornes = E − r_i · I = 12 − (0.5 × 8) = 8.0 V. أما الـ 4 V المفقودة فتتحوّل إلى حرارة تسخّن البطارية من الداخل.',
        en: '**Answer: $8.0\\,\\text{V}$.** By the loop law:\n$$V_{terminals} = E - r_i \\cdot I = 12 - (0.5 \\times 8) = 8.0\\,\\text{V}$$\nThe missing $4\\,\\text{V}$ **heat the inside** of the battery!',
      },
    },
    teacherNote: {
      fr: '**Lien avec la pratique.** Reliez ce chapitre au test des piles au multimètre : c’est précisément pour cette raison que les testeurs de piles placent une **résistance de charge** de $10$ à $100\\,\\Omega$ pendant la mesure.',
      ar: 'اربط هذا الدرس بفحص البطاريات عملياً بالمقياس؛ فلهذا السبب تحديداً تحتوي أجهزة فحص البطاريات على مقاومة حمل من 10 Ω إلى 100 Ω أثناء القياس.',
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
      ar: 'استخدم دلالات الجهد والتيار لاكتشاف المسار المقطوع (الدارة المفتوحة) أو القصر الكهربائي بدقة من دون فك أي لحام.',
      en: 'Use **voltage and current signatures** to locate, without desoldering, a broken trace (open circuit) or a short circuit.',
    },
    analogyTitle: {
      fr: 'Le détective de la circulation routière',
      ar: 'محقّق حركة المرور على الطريق',
      en: 'The Traffic Detective',
    },
    analogyText: {
      fr: '- **Un pont coupé** bloque toutes les voitures : le flux tombe à zéro et toute la « pression » s’accumule juste devant la coupure.\n- **Un pont court-circuité**, à l’inverse, fait tomber sa propre tension à $0\\,\\text{V}$, tandis que le reste du circuit est surchargé.',
      ar: 'الجسر المقطوع يوقف كل السيارات خلفه؛ فينعدم التدفق إلى الصفر ويتجمّع كامل الضغط أمام نقطة القطع مباشرة. وفي المقابل، يُسقط القصر جهده الخاص إلى 0 V بينما يندفع تيار قوي عبر بقية الدارة.',
      en: '- **A broken bridge** blocks all cars: the flow drops to zero and all the “pressure” builds up right in front of the break.\n- **A shorted bridge**, on the contrary, drops its own voltage to $0\\,\\text{V}$, while the rest of the circuit is overloaded.',
    },
    theory: [
      {
        fr: '### Signature d’un circuit OUVERT (en série)\n- Le courant $I$ tombe à $0{,}00\\,\\text{mA}$ **partout**.\n- Tous les composants sains passent à $U = R \\cdot 0 = 0\\,\\text{V}$.\n- $100\\,\\%$ de la tension $E$ apparaît **aux bornes de la coupure**.',
        ar: 'بصمة الدارة المفتوحة على التوالي — يهبط التيار I إلى 0.00 mA في الدارة كلها، وتقرأ كل العناصر السليمة U = R·0 = 0 V، بينما يظهر 100% من جهد المصدر E كاملاً على طرفي القطع.',
        en: '### Signature of an OPEN circuit (in series)\n- The current $I$ drops to $0.00\\,\\text{mA}$ **everywhere**.\n- All healthy components go to $U = R \\cdot 0 = 0\\,\\text{V}$.\n- $100\\,\\%$ of the voltage $E$ appears **across the break**.',
      },
      {
        fr: '### Signature d’un COURT-CIRCUIT\n- Aux bornes du composant court-circuité, la tension tombe à $0{,}00\\,\\text{V}$.\n- Les résistances restées en série voient leur chute de tension et leur courant **augmenter brutalement**.',
        ar: 'بصمة القصر الكهربائي — ينخفض الجهد على طرفي العنصر المقصور إلى 0.00 V، وفي الوقت نفسه يرتفع الجهد والتيار فجأةً في المقاومات المتبقية على التوالي.',
        en: '### Signature of a SHORT CIRCUIT\n- Across the shorted component, the voltage drops to $0.00\\,\\text{V}$.\n- The resistors remaining in series see their voltage drop and current **rise abruptly**.',
      },
      {
        fr: '### En parallèle, c’est l’inverse\n- Un circuit ouvert n’interrompt **qu’une seule branche**.\n- Un court-circuit sur une branche tire **tout le nœud commun** à $0\\,\\text{V}$.',
        ar: 'في التوازي ينقلب التأثير — يوقف القطع فرعاً واحداً فقط وتبقى الفروع الأخرى تعمل، أما القصر في أي فرع فيسحب جهد العقدة المشتركة كلها إلى 0 V.',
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
          ar: 'أحدِث قطعاً أو قصراً في R₂ واقرأ البصمة الدقيقة لكل عطل على الفولتميتر.',
          en: 'Cause a break or a short on $R_2$, then read the signatures with the voltmeter.',
        },
        howItWorks: {
          fr: 'Dans la maille série $E_1 \\rightarrow R_1 \\rightarrow \\text{A} \\rightarrow R_2 \\rightarrow$ masse, comparez les deux pannes types :\n\n- **$R_2$ ouverte** : le courant tombe à $0\\,\\text{mA}$ partout. $R_1$ n’a plus aucune chute ($0\\,\\text{V}$), donc le nœud A monte à $E_1$ : **toute la tension de la pile** apparaît sur la coupure.\n- **$R_2$ en court-circuit** : le nœud A est tiré à $0{,}00\\,\\text{V}$. $100\\,\\%$ de $E_1$ s’applique sur $R_1$, et le courant augmente fortement.',
          ar: 'في حلقة التوالي E₁ → R₁ → A → R₂ → GND، لاحظ العطلين النموذجيين. عند حدوث عطل «قطع» في R₂، ينعدم التيار إلى 0 mA في الدارة بأكملها: فلا يقع أي هبوط على R₁ (0 V)، ويرتفع جهد العقدة A إلى E₁ ليُظهر كامل جهد البطارية على القطع. أما عند عطل «قصر» في R₂، فيُسحب جهد العقدة A إلى 0.00 V، ويتحمّل R₁ وحده 100% من E₁ مع ارتفاع حاد في التيار.',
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
          ar: 'قارن استمرار عمل الفرع السليم عند القطع مقابل انهيار الخط المشترك بالكامل عند القصر.',
          en: 'Compare the circuit surviving a break with its total collapse under a short.',
        },
        howItWorks: {
          fr: 'Deux branches $R_1$ et $R_2$ sont alimentées en parallèle par le bus $V_A$.\n\n- **Coupure de $R_2$** : son courant $I_2$ tombe à $0\\,\\text{mA}$, mais $R_1$ conserve la tension $E_1$ et continue de fonctionner normalement.\n- **Court-circuit de $R_2$ vers la masse** : tout le bus $V_A$ s’effondre à $0\\,\\text{V}$ (ou la protection se déclenche), ce qui **prive aussi $R_1$** de tension.',
          ar: 'يتغذى الفرعان R₁ وR₂ على التوازي من الخط المشترك V_A. إذا تعرّض الفرع R₂ لقطع، يهبط تياره وحده I₂ إلى 0 mA بينما يحتفظ الفرع R₁ بكامل الجهد E₁ ويواصل العمل بشكل طبيعي. على العكس تماماً، إذا تعرّض R₂ لقصر نحو الأرضي، ينهار الخط المشترك V_A بأكمله إلى 0 V (أو يفعّل الحماية) ويُحرم R₁ أيضاً من التغذية.',
          en: 'Two branches $R_1$ and $R_2$ are fed in parallel by the bus $V_A$.\n\n- **$R_2$ broken**: its current $I_2$ drops to $0\\,\\text{mA}$, but $R_1$ keeps the voltage $E_1$ and continues to work normally.\n- **$R_2$ shorted to ground**: the whole bus $V_A$ collapses to $0\\,\\text{V}$ (or the protection trips), which **also deprives $R_1$** of voltage.',
        },
        components: ['9V', '1kΩ', '2kΩ', 'Sonde'],
      },
    ],
    prediction: {
      question: {
        fr: 'Sur une boucle série $9\\,\\text{V} \\rightarrow R_1\\ (1\\,\\text{k}\\Omega) \\rightarrow R_2\\ (2\\,\\text{k}\\Omega) \\rightarrow$ masse, vous mesurez $V_A = 9{,}00\\,\\text{V}$ entre $R_1$ et $R_2$, et $I = 0\\,\\text{mA}$. Quelle est la panne ?',
        ar: 'في حلقة توالي 9 V → R₁ (1 kΩ) → R₂ (2 kΩ) → GND، قست الجهد V_A = 9.00 V بين R₁ وR₂، وكان التيار I = 0 mA. ما هو العطل؟',
        en: 'On a series loop $9\\,\\text{V} \\rightarrow R_1\\ (1\\,\\text{k}\\Omega) \\rightarrow R_2\\ (2\\,\\text{k}\\Omega) \\rightarrow$ ground, you measure $V_A = 9.00\\,\\text{V}$ between $R_1$ and $R_2$, and $I = 0\\,\\text{mA}$. What is the fault?',
      },
      options: [
        { fr: '$R_2$ (ou la piste vers la masse) est coupée (circuit ouvert)', ar: 'المقاومة R₂ (أو المسار نحو الأرضي) مقطوعة (دارة مفتوحة)', en: '$R_2$ (or the trace to ground) is broken (open circuit)' },
        { fr: '$R_2$ est en court-circuit vers la masse', ar: 'المقاومة R₂ في حالة قصر نحو الأرضي', en: '$R_2$ is shorted to ground' },
        { fr: 'La pile de $9\\,\\text{V}$ est déchargée', ar: 'بطارية 9 V فارغة تماماً', en: 'The $9\\,\\text{V}$ battery is flat' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : $R_2$ (ou la piste vers la masse) est coupée.**\n\n- Si $R_2$ était en court-circuit, on mesurerait $V_A = 0\\,\\text{V}$.\n- Mesurer $9\\,\\text{V}$ en A avec $I = 0\\,\\text{mA}$ prouve que $R_1$ est intacte ($0\\,\\text{V}$ à ses bornes) et que la liaison $R_2$ / masse est ouverte.',
        ar: 'لو كانت R₂ مقصورة لكانت قراءة V_A تساوي 0 V! أمّا قياس 9 V عند V_A مع I = 0 mA فيثبت أن R₁ سليمة (هبوطها 0 V) وأن القطع موجود في R₂ أو مسار الأرضي.',
        en: '**Answer: $R_2$ (or the trace to ground) is broken.**\n\n- If $R_2$ were shorted, you would measure $V_A = 0\\,\\text{V}$.\n- Measuring $9\\,\\text{V}$ at A with $I = 0\\,\\text{mA}$ proves that $R_1$ is intact ($0\\,\\text{V}$ across it) and that the $R_2$ / ground link is open.',
      },
    },
    teacherNote: {
      fr: '**Le réflexe le plus précieux en dépannage réel** : mesurer **toute la tension d’alimentation** aux bornes d’un composant signale immédiatement une **coupure interne**.',
      ar: 'هذه أهم عادة عملية في الصيانة الحقيقية: قراءة كامل جهد التغذية على طرفي أي مكوّن تشير فوراً إلى وجود قطع داخلي فيه.',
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
      ar: 'استبدل أي شبكة مقاومات ومصادر معقدة يراها الحمل R_L بمصدر مثالي وحيد E_th على التوالي مع مقاومة وحيدة R_th.',
      en: 'Replace **any linear network**, as seen by a load $R_L$, with a single ideal source $E_{th}$ in series with a single resistor $R_{th}$.',
    },
    analogyTitle: {
      fr: 'La boîte noire vue depuis la prise murale',
      ar: 'الصندوق الأسود كما يراه المأخذ الخارجي',
      en: 'The Black Box Seen from the Wall Socket',
    },
    analogyText: {
      fr: 'Peu importe le labyrinthe de tuyaux et de pompes caché derrière le mur :\n\n- un manomètre branché **à vide** indique la pression $E_{th}$ ;\n- la **chute de pression** observée quand on ouvre le robinet donne $R_{th}$.\n\nToute charge $R_L$ voit exactement une simple maille $E_{th} + R_{th}$.',
      ar: 'مهما كان تشابك الأنابيب والمضخات خلف الجدار، يكفي أن تقيس الضغط من دون سحب لتقرأ E_th، وأن تلاحظ انخفاضه عند فتح الصنبور لتعرف R_th. بالنسبة للحمل R_L، كل ما خلف الجدار يتصرف كحلقة واحدة بسيطة E_th + R_th.',
      en: 'No matter what maze of pipes and pumps is hidden behind the wall:\n\n- a pressure gauge connected **with no flow** shows the pressure $E_{th}$;\n- the **pressure drop** observed when the tap is opened gives $R_{th}$.\n\nAny load $R_L$ sees exactly a simple $E_{th} + R_{th}$ loop.',
    },
    theory: [
      {
        fr: '### Étape 1 : trouver $E_{th}$\nDébranchez la charge $R_L$ pour laisser les bornes A–B **ouvertes**. La tension mesurée à vide entre A et B vaut exactement $E_{th}$ (par exemple $E_1 \\cdot \\dfrac{R_2}{R_1 + R_2}$ pour un pont diviseur).',
        ar: 'الخطوة ١ (إيجاد E_th) — افصل الحمل R_L لتترك الطرفين A–B مفتوحين. الجهد المقاس في الفراغ بين A وB هو بالضبط E_th (مثلاً E₁ · R₂ / (R₁ + R₂) في مقسّم الجهد).',
        en: '### Step 1: find $E_{th}$\nDisconnect the load $R_L$ to leave terminals A–B **open**. The open-circuit voltage measured between A and B is exactly $E_{th}$ (for example $E_1 \\cdot \\dfrac{R_2}{R_1 + R_2}$ for a voltage divider).',
      },
      {
        fr: '### Étape 2 : trouver $R_{th}$\nCharge toujours débranchée, **éteignez toutes les sources indépendantes** : chaque source de tension est remplacée par un simple fil. Calculez ensuite la résistance vue entre A et B :\n$$R_{th} = R_1 \\parallel R_2 = \\dfrac{R_1 \\cdot R_2}{R_1 + R_2}$$',
        ar: 'الخطوة ٢ (إيجاد R_th) — مع بقاء الحمل مفصولاً، أطفئ جميع المصادر المستقلة باستبدال مصادر الجهد بأسلاك توصيل عادية، ثم احسب المقاومة المكافئة بين A وB: R_th = R₁ // R₂ = (R₁ · R₂) / (R₁ + R₂).',
        en: '### Step 2: find $R_{th}$\nWith the load still disconnected, **turn off all independent sources**: each voltage source is replaced by a plain wire. Then compute the resistance seen between A and B:\n$$R_{th} = R_1 \\parallel R_2 = \\dfrac{R_1 \\cdot R_2}{R_1 + R_2}$$',
      },
      {
        fr: '### Étape 3 : rebrancher $R_L$\nLe circuit entier se ramène à **une maille à deux résistances** ! On obtient :\n$$V_L = E_{th} \\cdot \\dfrac{R_L}{R_{th} + R_L} \\qquad I_L = \\dfrac{E_{th}}{R_{th} + R_L}$$\nCes valeurs sont **identiques au millivolt près** à celles du réseau complet.\n\n[Schéma à insérer : à gauche, le pont diviseur complet ($E_1$, $R_1$, $R_2$) alimentant $R_L$ entre A et B ; à droite, le modèle équivalent $E_{th}$ en série avec $R_{th}$ alimentant la même $R_L$ ; $V_L$ et $I_L$ fléchés de manière identique sur les deux schémas.]',
        ar: 'الخطوة ٣ (إعادة وصل R_L) — تنكمش الشبكة بأكملها الآن إلى حلقة واحدة بمقاومتين! فتحصل على V_L = E_th · R_L / (R_th + R_L) وI_L = E_th / (R_th + R_L)، متطابقتين تماماً مع الشبكة الكاملة.',
        en: '### Step 3: reconnect $R_L$\nThe whole circuit reduces to **a loop with two resistors**! We get:\n$$V_L = E_{th} \\cdot \\dfrac{R_L}{R_{th} + R_L} \\qquad I_L = \\dfrac{E_{th}}{R_{th} + R_L}$$\nThese values are **identical to the millivolt** to those of the complete network.\n\n[Diagram to insert: on the left, the complete voltage divider ($E_1$, $R_1$, $R_2$) feeding $R_L$ between A and B; on the right, the equivalent model $E_{th}$ in series with $R_{th}$ feeding the same $R_L$; $V_L$ and $I_L$ arrowed identically on both diagrams.]',
      },
    ],
    formula: '$E_{th} = V_{vide} \\quad \\cdot \\quad R_{th} = \\dfrac{R_1 R_2}{R_1 + R_2} \\quad \\cdot \\quad V_L = E_{th} \\cdot \\dfrac{R_L}{R_{th} + R_L}$',
    formulaVars: [
      { symbol: '$E_{th}$', meaning: { fr: 'Tension de Thévenin, à vide (entre A et B)', ar: 'جهد ثيفنان في الفراغ بين A وB', en: 'Thévenin voltage, open circuit (between A and B)' }, unit: '$\\text{V}$' },
      { symbol: '$R_{th}$', meaning: { fr: 'Résistance équivalente, sources éteintes', ar: 'المقاومة المكافئة بعد إطفاء المصادر', en: 'Equivalent resistance, sources turned off' }, unit: '$\\Omega$' },
      { symbol: '$I_N$', meaning: { fr: 'Courant de Norton $= E_{th} / R_{th}$', ar: 'تيار نورتن = E_th / R_th', en: 'Norton current $= E_{th} / R_{th}$' }, unit: '$\\text{mA}$' },
    ],
    examples: [
      {
        id: 'thevenin-divider',
        pageRef: 'Ex. 11.1',
        title: { fr: 'Réduction du pont diviseur (E₁, R₁, R₂)', ar: 'اختزال مقسّم الجهد إلى مكافئ ثيفنان (E₁, R₁, R₂)', en: 'Reducing the Voltage Divider (E₁, R₁, R₂)' },
        summary: {
          fr: 'Comparez le pont diviseur complet et son modèle ($E_{th}$, $R_{th}$) : $V_L$ et $I_L$ restent strictement identiques.',
          ar: 'قارن بين مقسّم الجهد الكامل ونموذج (E_th, R_th) ولاحظ تطابق V_L وI_L بدقة تامة.',
          en: 'Compare the complete voltage divider with its model ($E_{th}$, $R_{th}$): $V_L$ and $I_L$ remain strictly identical.',
        },
        howItWorks: {
          fr: 'Pour simplifier le pont ($E_1$, $R_1$, $R_2$) vu par $R_L$ :\n\n1. **Débrancher $R_L$** et lire la tension à vide : $E_{th} = E_1 \\cdot \\dfrac{R_2}{R_1 + R_2}$.\n2. **Éteindre la source** : on remplace $E_1$ par un fil vers la masse. $R_1$ et $R_2$ se retrouvent alors en parallèle entre A et B : $R_{th} = R_1 \\parallel R_2$.\n3. **Rebrancher $R_L$** sur le couple ($E_{th}$, $R_{th}$) : le courant $I_L = \\dfrac{E_{th}}{R_{th} + R_L}$ et la tension $V_L$ sont strictement identiques à ceux du pont complet.',
          ar: 'لتبسيط مقسّم الجهد (E₁, R₁, R₂) كما يراه الحمل R_L، نبدأ بفصل R_L لقراءة الجهد في الفراغ E_th = E₁ · R₂ / (R₁ + R₂). بعد ذلك نستبدل البطارية E₁ بسلك مثالي نحو الأرضي، مما يضع R₁ وR₂ على التوازي بين A وB لتكون المقاومة R_th = R₁ // R₂. وأخيراً نعيد وصل R_L بالنموذج (E_th, R_th)، فيتطابق التيار I_L = E_th / (R_th + R_L) والجهد V_L تماماً مع الدارة الأصلية.',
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
          ar: 'اختزل شبكة نشطة ببطاريتين إلى مصدر وحيد E_th عبر ميلمان ومقاومة وحيدة R_th = R₁ // R₂.',
          en: 'Reduce an active network with two batteries to a single source $E_{th}$, using Millman and $R_{th} = R_1 \\parallel R_2$.',
        },
        howItWorks: {
          fr: 'Deux sources, $E_1$ (via $R_1$) et $E_2$ (via $R_2$), alimentent ensemble le nœud de sortie A, sur lequel se branche $R_L$.\n\n1. **Tension à vide** ($R_L$ débranchée) : le théorème de Millman donne directement\n$$E_{th} = \\dfrac{E_1/R_1 + E_2/R_2}{1/R_1 + 1/R_2}$$\n2. **Résistance** : en éteignant $E_1$ et $E_2$ (mises à $0\\,\\text{V}$), $R_1$ et $R_2$ se retrouvent en parallèle vers la masse : $R_{th} = R_1 \\parallel R_2$.\n3. **Exploitation** : toute variation de $R_L$ se calcule ensuite en une seule division.',
          ar: 'يغذّي المصدران E₁ (عبر R₁) وE₂ (عبر R₂) معاً عقدة الخرج A التي يتصل بها الحمل R_L. عندما يكون R_L مفصولاً، تمنحنا مبرهنة ميلمان مباشرةً جهد الفراغ E_th = (E₁/R₁ + E₂/R₂) / (1/R₁ + 1/R₂). وبإطفاء E₁ وE₂ (إرجاعهما إلى 0 V)، تتصل R₁ وR₂ على التوازي نحو الأرضي لتعطي R_th = R₁ // R₂، وعندها يُحسب تأثير أي تغيير في R_L بقسمة واحدة بسيطة.',
          en: 'Two sources, $E_1$ (via $R_1$) and $E_2$ (via $R_2$), jointly feed the output node A, to which $R_L$ is connected.\n\n1. **Open-circuit voltage** ($R_L$ disconnected): Millman’s theorem gives directly\n$$E_{th} = \\dfrac{E_1/R_1 + E_2/R_2}{1/R_1 + 1/R_2}$$\n2. **Resistance**: turning off $E_1$ and $E_2$ (set to $0\\,\\text{V}$), $R_1$ and $R_2$ end up in parallel to ground: $R_{th} = R_1 \\parallel R_2$.\n3. **Use**: any change in $R_L$ can then be computed with a single division.',
        },
        components: ['E₁', 'E₂', 'R₁', 'R₂', 'R_L'],
      },
    ],
    prediction: {
      question: {
        fr: 'Un pont diviseur avec $E_1 = 12\\,\\text{V}$, $R_1 = 2\\,\\text{k}\\Omega$ et $R_2 = 2\\,\\text{k}\\Omega$ alimente une charge $R_L = 1\\,\\text{k}\\Omega$. Quels sont $E_{th}$ et $R_{th}$, vus par $R_L$ ?',
        ar: 'مقسّم جهد E₁ = 12 V مع R₁ = 2 kΩ وR₂ = 2 kΩ يغذّي حملاً R_L = 1 kΩ. ما قيمتا E_th وR_th اللتان يراهما الحمل R_L؟',
        en: 'A voltage divider with $E_1 = 12\\,\\text{V}$, $R_1 = 2\\,\\text{k}\\Omega$ and $R_2 = 2\\,\\text{k}\\Omega$ feeds a load $R_L = 1\\,\\text{k}\\Omega$. What are $E_{th}$ and $R_{th}$, as seen by $R_L$?',
      },
      options: [
        { fr: '$E_{th} = 6{,}0\\,\\text{V}$ et $R_{th} = 1{,}0\\,\\text{k}\\Omega$ (donc $V_L = 3{,}0\\,\\text{V}$)', ar: 'E_th = 6.0 V وR_th = 1.0 kΩ (ومن ثَم V_L = 3.0 V)', en: '$E_{th} = 6.0\\,\\text{V}$ and $R_{th} = 1.0\\,\\text{k}\\Omega$ (so $V_L = 3.0\\,\\text{V}$)' },
        { fr: '$E_{th} = 6{,}0\\,\\text{V}$ et $R_{th} = 4{,}0\\,\\text{k}\\Omega$ ($R_1 + R_2$)', ar: 'E_th = 6.0 V وR_th = 4.0 kΩ (R₁ + R₂)', en: '$E_{th} = 6.0\\,\\text{V}$ and $R_{th} = 4.0\\,\\text{k}\\Omega$ ($R_1 + R_2$)' },
        { fr: '$E_{th} = 12{,}0\\,\\text{V}$ et $R_{th} = 2{,}0\\,\\text{k}\\Omega$', ar: 'E_th = 12.0 V وR_th = 2.0 kΩ', en: '$E_{th} = 12.0\\,\\text{V}$ and $R_{th} = 2.0\\,\\text{k}\\Omega$' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : $E_{th} = 6{,}0\\,\\text{V}$ et $R_{th} = 1{,}0\\,\\text{k}\\Omega$.**\n\n1. **À vide**, le pont $2\\,\\text{k}\\Omega / 2\\,\\text{k}\\Omega$ divise $12\\,\\text{V}$ par 2 : $E_{th} = 6{,}0\\,\\text{V}$.\n2. **Source éteinte** ($E_1$ remplacée par un fil vers la masse) : $R_1$ et $R_2$ sont en parallèle, $R_{th} = 2\\,\\text{k}\\Omega \\parallel 2\\,\\text{k}\\Omega = 1{,}0\\,\\text{k}\\Omega$.\n3. **Sur $R_L = 1\\,\\text{k}\\Omega$** : $V_L = 6 \\times \\dfrac{1}{1 + 1} = 3{,}0\\,\\text{V}$ !',
        ar: 'في الفراغ، يقسم المقسّم 2k / 2k الجهد 12 V إلى النصف فتكون E_th = 6.0 V. وعند إطفاء E₁ نحو الأرضي تصبح R₁ وR₂ على التوازي، أي R_th = 2k // 2k = 1.0 kΩ. ومع R_L = 1 kΩ نحصل على V_L = 6 × 1 / (1 + 1) = 3.0 V.',
        en: '**Answer: $E_{th} = 6.0\\,\\text{V}$ and $R_{th} = 1.0\\,\\text{k}\\Omega$.**\n\n1. **Open circuit**, the $2\\,\\text{k}\\Omega / 2\\,\\text{k}\\Omega$ divider halves $12\\,\\text{V}$: $E_{th} = 6.0\\,\\text{V}$.\n2. **Source turned off** ($E_1$ replaced by a wire to ground): $R_1$ and $R_2$ are in parallel, $R_{th} = 2\\,\\text{k}\\Omega \\parallel 2\\,\\text{k}\\Omega = 1.0\\,\\text{k}\\Omega$.\n3. **On $R_L = 1\\,\\text{k}\\Omega$**: $V_L = 6 \\times \\dfrac{1}{1 + 1} = 3.0\\,\\text{V}$!',
      },
    },
    teacherNote: {
      fr: '**Démonstration.** Basculez le bouton « Modèle équivalent Thévenin » sur la platine : $V_L$ et $I_L$ ne varient **pas d’un centième de volt** après la réduction !',
      ar: 'بدّل زر «نموذج ثيفنان المكافئ» على اللوحة لترى بعينك أن V_L وI_L لا يتغيران ولو بمقدار جزء من مئة من الفولت بعد الاختزال.',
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
      ar: 'حوّل أي مصدر جهد حقيقي إلى مصدر تيار مثالي I_N موصول على التوازي مع مقاومته R_N = R_th، واكتشف التكافؤ التام مع ثيفنان.',
      en: 'Turn any real voltage source into an **ideal current source** $I_N$, in parallel with its resistance $R_N = R_{th}$.',
    },
    analogyTitle: {
      fr: 'Pompe à pression (Thévenin) ou pompe à débit constant (Norton)',
      ar: 'مضخة ضغط (ثيفنان) مقابل مضخة تدفق ثابت (نورتن)',
      en: 'Pressure Pump (Thévenin) or Constant-Flow Pump (Norton)',
    },
    analogyText: {
      fr: 'Deux installations différentes produisent **exactement le même jet** sur votre robinet de charge $R_L$ :\n\n- **Thévenin** : une citerne en hauteur, avec un tuyau étroit ;\n- **Norton** : une pompe qui impose un débit fixe $I_N$, avec une soupape de dérivation $R_N$ en parallèle.',
      ar: 'سواءً اعتمدت على خزان مرتفع بأنبوب ضيق (نموذج ثيفنان) أم على مضخة تدفع تدفقاً ثابتاً I_N مع صمام جانبي R_N على التوازي (نموذج نورتن)، فكلاهما يقدّم عند صنبور الحمل R_L التدفق والضغط نفسيهما تماماً.',
      en: 'Two different installations produce **exactly the same jet** at your load tap $R_L$:\n\n- **Thévenin**: an elevated tank with a narrow pipe;\n- **Norton**: a pump imposing a fixed flow $I_N$, with a bypass valve $R_N$ in parallel.',
    },
    theory: [
      {
        fr: '### Étape 1 : le courant de Norton $I_N$\nCourt-circuitez (mentalement) les bornes de sortie A–B, en remplaçant $R_L$ par un fil. Le courant qui traverse ce court-circuit vaut exactement $I_N = I_{cc}$.',
        ar: 'الخطوة ١ (تيار نورتن I_N) — اقصر طرفي الخرج A–B ذهنياً باستبدال R_L بسلك توصيل مباشر. التيار المار عبر هذا القصر هو بالضبط I_N = I_cc.',
        en: '### Step 1: the Norton current $I_N$\n(Mentally) short the output terminals A–B, replacing $R_L$ with a wire. The current flowing through this short is exactly $I_N = I_{sc}$.',
      },
      {
        fr: '### Étape 2 : la résistance de Norton $R_N$\nElle est **strictement identique à $R_{th}$** ! Charge retirée et sources indépendantes éteintes, on obtient la même résistance équivalente entre A et B : $R_N = R_{th}$.',
        ar: 'الخطوة ٢ (مقاومة نورتن R_N) — إنها مطابقة تماماً لمقاومة R_th! بعد إزالة الحمل وإطفاء المصادر المستقلة، نقيس المقاومة المكافئة نفسها R_N = R_th بين A وB.',
        en: '### Step 2: the Norton resistance $R_N$\nIt is **strictly identical to $R_{th}$**! With the load removed and independent sources turned off, you get the same equivalent resistance between A and B: $R_N = R_{th}$.',
      },
      {
        fr: '### Étape 3 : la dualité\nOn passe d’un modèle à l’autre grâce à la loi d’Ohm :\n$$I_N = \\dfrac{E_{th}}{R_{th}} \\qquad E_{th} = I_N \\cdot R_N$$\nAvec $R_L$ branchée, le modèle de Norton se traite par un simple **diviseur de courant** :\n$$I_L = I_N \\cdot \\dfrac{R_N}{R_N + R_L}$$',
        ar: 'الخطوة ٣ (الازدواجية المباشرة) — يمكنك الانتقال بين النموذجين بسهولة عبر قانون أوم: I_N = E_th / R_th وE_th = I_N · R_N. وعند وصل الحمل R_L يطبّق نورتن مجزئ تيار بسيطاً: I_L = I_N · R_N / (R_N + R_L).',
        en: '### Step 3: duality\nYou go from one model to the other using Ohm’s law:\n$$I_N = \\dfrac{E_{th}}{R_{th}} \\qquad E_{th} = I_N \\cdot R_N$$\nWith $R_L$ connected, the Norton model is handled with a simple **current divider**:\n$$I_L = I_N \\cdot \\dfrac{R_N}{R_N + R_L}$$',
      },
      {
        fr: '### L’atout majeur de Norton\nQuand plusieurs branches sources sont **en parallèle**, il suffit d’additionner leurs courants de Norton, $I_{N,tot} = I_{N1} + I_{N2}$, et de combiner $R_N = R_1 \\parallel R_2$.',
        ar: 'الميزة الكبرى لنورتن — عندما تجتمع عدة فروع تغذية على التوازي، يكفي أن تجمع تيارات نورتن مباشرةً (I_N,tot = I_N1 + I_N2) وتحسب مكافئ التوازي R_N = R₁ // R₂.',
        en: '### Norton’s major advantage\nWhen several source branches are **in parallel**, you simply add their Norton currents, $I_{N,tot} = I_{N1} + I_{N2}$, and combine $R_N = R_1 \\parallel R_2$.',
      },
    ],
    formula: '$I_N = \\dfrac{E_{th}}{R_{th}} \\quad \\cdot \\quad R_N = R_{th} \\quad \\cdot \\quad I_L = I_N \\cdot \\dfrac{R_N}{R_N + R_L}$',
    formulaVars: [
      { symbol: '$I_N$', meaning: { fr: 'Courant de court-circuit de Norton', ar: 'تيار القصر لنورتن', en: 'Norton short-circuit current' }, unit: '$\\text{mA}$' },
      { symbol: '$R_N$', meaning: { fr: 'Résistance en parallèle ($= R_{th}$)', ar: 'المقاومة الموازية (= R_th)', en: 'Parallel resistance ($= R_{th}$)' }, unit: '$\\Omega$' },
      { symbol: '$I_L$', meaning: { fr: 'Courant dérivé vers la charge $R_L$', ar: 'التيار المتجه إلى الحمل R_L', en: 'Current diverted to the load $R_L$' }, unit: '$\\text{mA}$' },
    ],
    examples: [
      {
        id: 'norton-divider',
        pageRef: 'Ex. 12.1',
        title: { fr: 'Dualité sur le pont diviseur (I_N // R_N)', ar: 'الازدواجية على مقسّم الجهد (I_N // R_N)', en: 'Duality on the Voltage Divider (I_N // R_N)' },
        summary: {
          fr: 'Transformez ($E_{th}$, $R_{th}$) en ($I_N$, $R_N$) et vérifiez que le diviseur de courant donne exactement les mêmes $V_L$ et $I_L$.',
          ar: 'حوّل (E_th, R_th) إلى (I_N, R_N) وتأكد أن مجزئ التيار يعطي الـ V_L والـ I_L نفسيهما تماماً.',
          en: 'Transform ($E_{th}$, $R_{th}$) into ($I_N$, $R_N$) and check that the current divider gives exactly the same $V_L$ and $I_L$.',
        },
        howItWorks: {
          fr: '1. **Court-circuit de A–B.** $R_2$ se retrouve à $0\\,\\text{V}$ et tout le courant $E_1/R_1$ passe dans le court-circuit.\n2. **Modèle de Norton.** Le pont ($E_1$, $R_1$, $R_2$) se réduit donc à une source de courant $I_N = E_1/R_1$, en parallèle avec $R_N = R_1 \\parallel R_2$.\n3. **Diviseur de courant.** Au nœud A, ce débit constant $I_N$ se partage entre $R_N$ et la charge $R_L$ :\n$$I_L = I_N \\cdot \\dfrac{R_N}{R_N + R_L}$$\n\nOn retrouve exactement les mêmes $V_L$ et $I_L$ qu’avec Thévenin.',
          ar: 'إذا قصرنا الطرفين A–B معاً، يصبح الجهد على R₂ مساوياً لـ 0 V ويمر كامل التيار E₁ / R₁ في سلك القصر. لذلك يُختزل المقسّم (E₁, R₁, R₂) إلى مصدر تيار I_N = E₁ / R₁ على التوازي مع R_N = R₁ // R₂. وعند العقدة A ينقسم هذا التيار الثابت I_N بين R_N والحمل R_L وفق مجزئ التيار I_L = I_N · R_N / (R_N + R_L)، ليعطي القيم نفسها تماماً لـ V_L وI_L كما في نموذج ثيفنان.',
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
          ar: 'اجمع فرعي تغذية (E₁/R₁ + E₂/R₂) في تيار واحد I_N,tot لتحل الشبكة في ثوانٍ معدودة.',
          en: 'Add two source branches ($E_1/R_1 + E_2/R_2$) into a single current $I_{N,tot}$ to solve a network in 3 seconds.',
        },
        howItWorks: {
          fr: 'Deux sources, $E_1$ (via $R_1$) et $E_2$ (via $R_2$), convergent vers le nœud A.\n\n1. **Conversion.** Norton transforme chaque branche en source de courant : $I_{N1} = E_1/R_1$ et $I_{N2} = E_2/R_2$.\n2. **Addition.** Ces sources étant en parallèle sur le nœud A, leurs courants s’additionnent : $I_{N,tot} = I_{N1} + I_{N2}$. La résistance globale vaut $R_N = R_1 \\parallel R_2$.\n3. **Exploitation.** On en déduit immédiatement $E_{th} = I_{N,tot} \\cdot R_N$, puis $V_L$ et $I_L$ sur la charge $R_L$.',
          ar: 'عندما تلتقي المصدران E₁ (عبر R₁) وE₂ (عبر R₂) في العقدة A، يحوّل نورتن كل فرع فوراً إلى مصدر تيار: I_N1 = E₁ / R₁ وI_N2 = E₂ / R₂. وبما أنهما موصولان على التوازي عند العقدة A، يتجمع تياراهما مباشرةً (I_N,tot = I_N1 + I_N2) وتصبح المقاومة الكلية R_N = R₁ // R₂. ومن هنا نحسب فوراً E_th = I_N,tot · R_N ثم V_L وI_L على الحمل R_L.',
          en: 'Two sources, $E_1$ (via $R_1$) and $E_2$ (via $R_2$), converge on node A.\n\n1. **Conversion.** Norton turns each branch into a current source: $I_{N1} = E_1/R_1$ and $I_{N2} = E_2/R_2$.\n2. **Addition.** Since these sources are in parallel at node A, their currents add up: $I_{N,tot} = I_{N1} + I_{N2}$. The overall resistance is $R_N = R_1 \\parallel R_2$.\n3. **Use.** You immediately deduce $E_{th} = I_{N,tot} \\cdot R_N$, then $V_L$ and $I_L$ on the load $R_L$.',
        },
        components: ['E₁', 'E₂', 'R₁', 'R₂', 'R_L'],
      },
    ],
    prediction: {
      question: {
        fr: 'Un générateur de Thévenin a pour caractéristiques $E_{th} = 10\\,\\text{V}$ et $R_{th} = 500\\,\\Omega$. Quel est son modèle équivalent de Norton ?',
        ar: 'مولّد ثيفنان يملك E_th = 10 V وR_th = 500 Ω. ما هو نموذجه المكافئ حسب نورتن؟',
        en: 'A Thévenin source has $E_{th} = 10\\,\\text{V}$ and $R_{th} = 500\\,\\Omega$. What is its equivalent Norton model?',
      },
      options: [
        { fr: '$I_N = 20\\,\\text{mA}$ en parallèle avec $R_N = 500\\,\\Omega$', ar: 'I_N = 20 mA على التوازي مع R_N = 500 Ω', en: '$I_N = 20\\,\\text{mA}$ in parallel with $R_N = 500\\,\\Omega$' },
        { fr: '$I_N = 20\\,\\text{mA}$ en série avec $R_N = 500\\,\\Omega$', ar: 'I_N = 20 mA على التوالي مع R_N = 500 Ω', en: '$I_N = 20\\,\\text{mA}$ in series with $R_N = 500\\,\\Omega$' },
        { fr: '$I_N = 5\\,\\text{mA}$ en parallèle avec $R_N = 2\\,\\text{k}\\Omega$', ar: 'I_N = 5 mA على التوازي مع R_N = 2 kΩ', en: '$I_N = 5\\,\\text{mA}$ in parallel with $R_N = 2\\,\\text{k}\\Omega$' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : $I_N = 20\\,\\text{mA}$ en parallèle avec $R_N = 500\\,\\Omega$.**\n\n- $I_N = \\dfrac{E_{th}}{R_{th}} = \\dfrac{10\\,\\text{V}}{500\\,\\Omega} = 0{,}020\\,\\text{A} = 20\\,\\text{mA}$ ;\n- $R_N = R_{th} = 500\\,\\Omega$, placée **EN PARALLÈLE** avec la source de courant.',
        ar: 'نحسب التيار أولاً: I_N = E_th / R_th = 10 V / 500 Ω = 0.020 A = 20 mA، وتوضع المقاومة R_N = R_th = 500 Ω على التوازي مع مصدر التيار.',
        en: '**Answer: $I_N = 20\\,\\text{mA}$ in parallel with $R_N = 500\\,\\Omega$.**\n\n- $I_N = \\dfrac{E_{th}}{R_{th}} = \\dfrac{10\\,\\text{V}}{500\\,\\Omega} = 0.020\\,\\text{A} = 20\\,\\text{mA}$;\n- $R_N = R_{th} = 500\\,\\Omega$, placed **IN PARALLEL** with the current source.',
      },
    },
    teacherNote: {
      fr: '**À faire remarquer.** Même à vide ($R_L$ débranchée), le modèle de Norton **dissipe de l’énergie** dans $R_N$. Pourtant, vue de l’extérieur (entre A et B), sa caractéristique tension-courant reste **strictement identique** à celle du modèle de Thévenin.\n\n[Note pédagogique : les deux modèles sont équivalents **vus des bornes A–B** seulement. Ils ne décrivent pas ce qui se passe réellement à l’intérieur du générateur : l’équivalence porte sur la relation $V_{AB}(I)$, pas sur les pertes internes.]',
      ar: 'نبّه المتعلّمين إلى أن نموذج نورتن يستهلك طاقةً داخل R_N حتى في الفراغ (عند فصل R_L)، لكن عند النظر إليه من الخارج بين الطرفين A وB يظل منحنى الجهد والتيار مطابقاً تماماً لنموذج ثيفنان.',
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
      ar: 'حل دارة تضمّ عدة مصادر بدراسة أثر كل مصدر وحده على انفراد، ثم جمع الجهود والتيارات الناتجة جبرياً مع مراعاة الإشارة.',
      en: 'Solve a circuit with several sources by studying **each source on its own**, then **adding their effects algebraically**.',
    },
    analogyTitle: {
      fr: 'Deux vagues qui se croisent dans un canal',
      ar: 'موجتان تتلاقيان في قناة مائية',
      en: 'Two Waves Crossing in a Canal',
    },
    analogyText: {
      fr: 'Deux pierres tombent dans un bassin. La hauteur de l’eau en un point A est simplement **la somme** de la vague créée par la pierre 1 seule et de la vague créée par la pierre 2 seule.',
      ar: 'إذا سقط حجران في حوض خطي هادئ، فإن ارتفاع الماء الكلي عند النقطة A يساوي ببساطة مجموع الموجة التي يصنعها الحجر الأول وحده مع الموجة التي يصنعها الحجر الثاني وحده.',
      en: 'Two stones fall into a pond. The water height at a point A is simply **the sum** of the wave created by stone 1 alone and the wave created by stone 2 alone.',
    },
    theory: [
      {
        fr: '### Le principe de linéarité\nDans tout circuit composé uniquement de **résistances et de sources indépendantes**, chaque potentiel $V_A$ et chaque courant $I_k$ varie **proportionnellement** aux sources.',
        ar: 'مبدأ الخطية — في أي دارة تتكوّن من مقاومات ومصادر مستقلة فقط، يتغيّر جهد كل عقدة V_A وتيار كل فرع I_k بتناسب خطي مباشر مع مساهمات المصادر.',
        en: '### The principle of linearity\nIn any circuit made only of **resistors and independent sources**, every potential $V_A$ and every current $I_k$ varies **proportionally** to the sources.',
      },
      {
        fr: '### Comment « éteindre » une source\n- **Source de tension** mise à $0\\,\\text{V}$ : elle devient un **fil** (court-circuit). Surtout, ne débranchez pas la branche !\n- **Source de courant** mise à $0\\,\\text{A}$ : elle devient au contraire un **circuit ouvert**.',
        ar: 'كيف «نُطفئ» مصدراً؟ — عند ضبط مصدر جهد على 0 V يصبح سلك توصيل عادياً (قصراً): إياك أن تقطع الفرع! أما مصدر التيار عند ضبطه على 0 A فيصبح على العكس دارةً مفتوحة.',
        en: '### How to “turn off” a source\n- **Voltage source** set to $0\\,\\text{V}$: it becomes a **wire** (short circuit). Above all, do not disconnect the branch!\n- **Current source** set to $0\\,\\text{A}$: on the contrary, it becomes an **open circuit**.',
      },
      {
        fr: '### La méthode en 3 temps\n1. Calculez $V_A\'$ et $I\'$ avec $E_1$ seule ($E_2 = 0\\,\\text{V}$).\n2. Calculez $V_A\'\'$ et $I\'\'$ avec $E_2$ seule ($E_1 = 0\\,\\text{V}$).\n3. Additionnez **avec les signes** : $V_A = V_A\' + V_A\'\'$ et $I_k = I_k\' + I_k\'\'$.',
        ar: 'الطريقة في ٣ خطوات — احسب أولاً V_A\' وI\' عند تشغيل E₁ وحدها (مع إطفاء E₂ = 0 V). ثم احسب V_A\'\' وI\'\' عند تشغيل E₂ وحدها (مع إطفاء E₁ = 0 V). وأخيراً اجمع القيم بإشاراتها: V_A = V_A\' + V_A\'\' وI_k = I_k\' + I_k\'\'.',
        en: '### The 3-step method\n1. Compute $V_A\'$ and $I\'$ with $E_1$ alone ($E_2 = 0\\,\\text{V}$).\n2. Compute $V_A\'\'$ and $I\'\'$ with $E_2$ alone ($E_1 = 0\\,\\text{V}$).\n3. Add **with signs**: $V_A = V_A\' + V_A\'\'$ and $I_k = I_k\' + I_k\'\'$.',
      },
      {
        fr: '### Attention aux puissances !\nLa superposition s’applique aux **tensions** et aux **courants**, mais **jamais directement aux puissances**, car $P = R \\cdot I^2$ n’est pas une relation linéaire.',
        ar: 'انتبه عند حساب القدرة — ينطبق التراكب على الجهود (V) والتيارات (I)، لكنه لا ينطبق أبداً على القدرة الكهربائية مباشرةً لأن العلاقة P = R·I² غير خطية.',
        en: '### Beware of power!\nSuperposition applies to **voltages** and **currents**, but **never directly to power**, because $P = R \\cdot I^2$ is not a linear relation.',
      },
    ],
    formula: '$V_A = V_A(E_1 \\text{ seule}) + V_A(E_2 \\text{ seule}) \\quad \\cdot \\quad I_k = I_k\' + I_k\'\' \\quad (P \\neq P\' + P\'\')$',
    formulaVars: [
      { symbol: '$V_A\'$', meaning: { fr: 'Contribution au nœud A de $E_1$ seule ($E_2 = 0\\,\\text{V}$)', ar: 'مساهمة E₁ وحدها في جهد العقدة A (E₂ = 0 V)', en: 'Contribution at node A from $E_1$ alone ($E_2 = 0\\,\\text{V}$)' }, unit: '$\\text{V}$' },
      { symbol: '$V_A\'\'$', meaning: { fr: 'Contribution au nœud A de $E_2$ seule ($E_1 = 0\\,\\text{V}$)', ar: 'مساهمة E₂ وحدها في جهد العقدة A (E₁ = 0 V)', en: 'Contribution at node A from $E_2$ alone ($E_1 = 0\\,\\text{V}$)' }, unit: '$\\text{V}$' },
      { symbol: '$I_3$', meaning: { fr: 'Courant réel total $I_3\' + I_3\'\'$ dans $R_3$', ar: 'التيار الحقيقي الكلي I₃\' + I₃\'\' في R₃', en: 'Actual total current $I_3\' + I_3\'\'$ in $R_3$' }, unit: '$\\text{mA}$' },
    ],
    examples: [
      {
        id: 'superposition-sum',
        pageRef: 'Ex. 13.1',
        title: { fr: 'Addition directe de 2 contributions (E₁ + E₂)', ar: 'جمع مباشر لمساهمتين (E₁ + E₂)', en: 'Direct Addition of 2 Contributions (E₁ + E₂)' },
        summary: {
          fr: 'Basculez entre « $E_1$ seule », « $E_2$ seule » et « Les deux » : vous constaterez que $V_A\' + V_A\'\' = V_A$ au centième près.',
          ar: 'بدّل بين «E₁ وحدها» و«E₂ وحدها» و«كلاهما معاً» وشاهد أن V_A\' + V_A\'\' = V_A بدقة تصل إلى جزء من مئة من الفولت.',
          en: 'Switch between “$E_1$ alone”, “$E_2$ alone” and “Both”: you will see that $V_A\' + V_A\'\' = V_A$ to the hundredth.',
        },
        howItWorks: {
          fr: 'Réseau symétrique : $R_1 = R_2 = R_3 = 1\\,\\text{k}\\Omega$.\n\n1. **$E_1 = 12\\,\\text{V}$ seule** ($E_2$ remplacée par un fil) : $R_2$ et $R_3$ forment $500\\,\\Omega$ en parallèle vers la masse. $E_1$ voit un diviseur $1\\,\\text{k}\\Omega / 500\\,\\Omega$, d’où $V_A\' = 4{,}00\\,\\text{V}$.\n2. **$E_2 = 6\\,\\text{V}$ seule** ($E_1$ mise à $0\\,\\text{V}$) : $R_1 \\parallel R_3 = 500\\,\\Omega$, d’où $V_A\'\' = 2{,}00\\,\\text{V}$.\n3. **Les deux sources actives** : le nœud A s’établit exactement à $V_A = 4{,}00 + 2{,}00 = 6{,}00\\,\\text{V}$, et $I_3 = 4{,}00 + 2{,}00 = 6{,}00\\,\\text{mA}$.\n\n[Note pédagogique : pour le premier calcul, $V_A\' = 12 \\times \\dfrac{500}{1000 + 500} = 4{,}00\\,\\text{V}$ ; pour le second, $V_A\'\' = 6 \\times \\dfrac{500}{1000 + 500} = 2{,}00\\,\\text{V}$.]',
          ar: 'في هذه الشبكة المتماثلة (R₁ = R₂ = R₃ = 1 kΩ)، عندما يعمل E₁ = 12 V وحده (بعد استبدال E₂ بسلك إلى 0 V)، تشكّل R₂ وR₃ معاً مقاومة 500 Ω على التوازي نحو الأرضي. عندئذٍ يرى E₁ مقسّم جهد 1 kΩ / 500 Ω فيعطي V_A\' = 4.00 V. وبعدها مع تشغيل E₂ = 6 V وحده (وإرجاع E₁ إلى 0 V)، تساوي R₁ // R₃ أيضاً 500 Ω فتعطي V_A\'\' = 2.00 V. ومع عمل المصدرين معاً، يستقر جهد العقدة A تماماً عند V_A = 4.00 + 2.00 = 6.00 V وI₃ = 4.00 + 2.00 = 6.00 mA.',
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
          ar: 'شاهد كيف يدفع E₁ تياراً عكسياً في R₂ (−I₂\')، وكيف يضبط الجمع الجبري مع +I₂\'\' الاتجاه النهائي تلقائياً.',
          en: 'Watch how $E_1$ pushes current backward through $R_2$ ($-I_2\'$), and how the algebraic addition with $+I_2\'\'$ corrects it automatically.',
        },
        howItWorks: {
          fr: 'Ici, $E_1 = 15\\,\\text{V}$ est bien plus forte que $E_2 = 3\\,\\text{V}$, et les résistances sont dissymétriques.\n\n1. **État « $E_1$ seule »** : le courant $I_2\'$ est négatif ; il s’écoule de A vers la masse à travers $R_2$.\n2. **État « $E_2$ seule »** : $E_2$ injecte au contraire un courant positif $I_2\'\'$, de $R_2$ vers A.\n3. **Superposition** : la somme algébrique $I_2 = I_2\' + I_2\'\'$ reste **négative**.\n\n**Interprétation** : dans le circuit réel, $E_1$ impose $V_A > E_2$ et **refoule** du courant dans la branche 2.',
          ar: 'مع تفوّق E₁ = 15 V بوضوح على E₂ = 3 V وتفاوت قيم المقاومات، يُظهر وضع «E₁ وحدها» تياراً سالباً I₂\' يتجه من A عبر R₂ نحو الأرضي. أما في وضع «E₂ وحدها»، فيحقن E₂ على العكس تياراً موجباً I₂\'\' من R₂ نحو A. وعند تراكب الحالتين معاً، يبقى المجموع الجبري I₂ = I₂\' + I₂\'\' سالباً؛ ما يثبت أن E₁ يفرض في الدارة الحقيقية V_A > E₂ ويدفع التيار عكسياً داخل الفرع الثاني.',
          en: 'Here, $E_1 = 15\\,\\text{V}$ is much stronger than $E_2 = 3\\,\\text{V}$, and the resistors are asymmetrical.\n\n1. **“$E_1$ alone” state**: the current $I_2\'$ is negative; it flows from A to ground through $R_2$.\n2. **“$E_2$ alone” state**: $E_2$, on the contrary, injects a positive current $I_2\'\'$, from $R_2$ toward A.\n3. **Superposition**: the algebraic sum $I_2 = I_2\' + I_2\'\'$ stays **negative**.\n\n**Interpretation**: in the real circuit, $E_1$ imposes $V_A > E_2$ and **pushes current back** into branch 2.',
        },
        components: ['E₁ (15V)', 'E₂ (3V)', 'R₁', 'R₂', 'R₃'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans un circuit linéaire à 2 sources, $E_1$ seule donne $I_3\' = +4\\,\\text{mA}$ et $E_2$ seule donne $I_3\'\' = +2\\,\\text{mA}$. Quelle est la puissance dans $R_3$ ($1\\,\\text{k}\\Omega$) lorsque les deux sources agissent ensemble ?',
        ar: 'في دارة خطية بمصدرين، يعطي E₁ وحده تياراً I₃\' = +4 mA ويعطي E₂ وحده تياراً I₃\'\' = +2 mA. ما القدرة المتبددة في R₃ (1 kΩ) عند عمل المصدرين معاً؟',
        en: 'In a linear 2-source circuit, $E_1$ alone gives $I_3\' = +4\\,\\text{mA}$ and $E_2$ alone gives $I_3\'\' = +2\\,\\text{mA}$. What is the power in $R_3$ ($1\\,\\text{k}\\Omega$) when both sources act together?',
      },
      options: [
        { fr: '$36\\,\\text{mW}$ (car $I_3 = 4 + 2 = 6\\,\\text{mA}$, donc $P = R \\cdot I_3^2 = 1\\,\\text{k}\\Omega \\times 0{,}006^2$)', ar: '36 mW (لأن I₃ = 4 + 2 = 6 mA، ومن ثَم P = R·I₃² = 1k × 0.006²)', en: '$36\\,\\text{mW}$ (since $I_3 = 4 + 2 = 6\\,\\text{mA}$, so $P = R \\cdot I_3^2 = 1\\,\\text{k}\\Omega \\times 0.006^2$)' },
        { fr: '$20\\,\\text{mW}$ (somme de $P\' = 16\\,\\text{mW}$ et $P\'\' = 4\\,\\text{mW}$)', ar: '20 mW (مجموع P\' = 16 mW وP\'\' = 4 mW)', en: '$20\\,\\text{mW}$ (sum of $P\' = 16\\,\\text{mW}$ and $P\'\' = 4\\,\\text{mW}$)' },
        { fr: '$12\\,\\text{mW}$', ar: '12 mW', en: '$12\\,\\text{mW}$' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : $36\\,\\text{mW}$.**\n\n1. On additionne **d’abord les courants** : $I_3 = 4 + 2 = 6\\,\\text{mA}$.\n2. On calcule **ensuite** la puissance : $P = 1000 \\times (0{,}006)^2 = 36\\,\\text{mW}$.\n\nEt non $16 + 4 = 20\\,\\text{mW}$ !',
        ar: 'اجمع التيارات أولاً (I₃ = 4 + 2 = 6 mA)، وبعدها فقط احسب القدرة: P = 1000 × (0.006)² = 36 mW، وليس 16 + 4 mW أبداً!',
        en: '**Answer: $36\\,\\text{mW}$.**\n\n1. Add **the currents first**: $I_3 = 4 + 2 = 6\\,\\text{mA}$.\n2. **Then** compute the power: $P = 1000 \\times (0.006)^2 = 36\\,\\text{mW}$.\n\nNot $16 + 4 = 20\\,\\text{mW}$!',
      },
    },
    teacherNote: {
      fr: '**Conseil.** Utilisez les trois boutons de mode (« $E_1$ seule », « $E_2$ seule », « Superposition réelle ») pour faire calculer $V_A\' + V_A\'\'$ de tête, avant d’afficher le résultat final.',
      ar: 'استفد من أزرار الأوضاع الثلاثة («E₁ وحدها»، «E₂ وحدها»، «التراكب الفعلي») لتحسب V_A\' + V_A\'\' ذهنياً قبل إظهار النتيجة النهائية.',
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
      ar: 'اختزل أي شبكة تجمع بين التوالي والتوازي خطوةً بخطوة، واكتشف شرط نقل أقصى قدرة ممكنة إلى الحمل.',
      en: 'Reduce a network combining series and parallel **step by step**, and discover the **maximum power transfer theorem**.',
    },
    analogyTitle: {
      fr: 'Un tronc commun suivi d’une fourche à 2 canaux',
      ar: 'مجرى رئيسي واحد يتفرّع إلى قناتين متوازيتين',
      en: 'A Common Trunk Followed by a 2-Channel Fork',
    },
    analogyText: {
      fr: 'Toute l’eau traverse d’abord l’étranglement $R_1$ (en série), puis arrive à l’embranchement A, où elle se répartit entre deux sorties parallèles $R_2$ et $R_3$, vers le bassin à $0\\,\\text{V}$.',
      ar: 'يمر الماء كله أولاً عبر الممر الضيق R₁ (على التوالي)، ثم يصل إلى المفترق A حيث ينقسم بين مخرجين متوازيين R₂ وR₃ نحو الحوض السفلي 0 V.',
      en: 'All the water first passes through the constriction $R_1$ (in series), then reaches junction A, where it splits between two parallel outlets $R_2$ and $R_3$, toward the basin at $0\\,\\text{V}$.',
    },
    theory: [
      {
        fr: '### Règle d’or de la réduction\nOn simplifie toujours **de l’intérieur vers l’extérieur** :\n\n1. calculer d’abord le bloc parallèle : $R_{23} = \\dfrac{R_2 \\cdot R_3}{R_2 + R_3}$ ;\n2. l’ajouter ensuite en série avec $R_1$ : $R_{eq} = R_1 + R_{23}$.',
        ar: 'القاعدة الذهبية للاختزال — بسّط الشبكة دائماً من الداخل نحو الخارج. احسب أولاً مكافئ الكتلة المتوازية R₂₃ = (R₂ · R₃) / (R₂ + R₃)، ثم اجمعه على التوالي مع R₁ لتجد R_eq = R₁ + R₂₃.',
        en: '### Golden rule of reduction\nAlways simplify **from the inside out**:\n\n1. first compute the parallel block: $R_{23} = \\dfrac{R_2 \\cdot R_3}{R_2 + R_3}$;\n2. then add it in series with $R_1$: $R_{eq} = R_1 + R_{23}$.',
      },
      {
        fr: '### Remonter les calculs\n- Courant total : $I_1 = \\dfrac{E_1}{R_{eq}}$ ;\n- chute dans $R_1$ : $U_1 = R_1 \\cdot I_1$ ;\n- potentiel du nœud A : $V_A = E_1 - U_1 = R_{23} \\cdot I_1$.',
        ar: 'تتبّع القيم خطوةً بخطوة — يساوي التيار الكلي I₁ = E₁ / R_eq، مما يعطيك الهبوط U₁ = R₁ · I₁، ومن ثَم يستقر جهد العقدة A عند V_A = E₁ − U₁ = R₂₃ · I₁.',
        en: '### Working back through the calculations\n- Total current: $I_1 = \\dfrac{E_1}{R_{eq}}$;\n- drop across $R_1$: $U_1 = R_1 \\cdot I_1$;\n- potential of node A: $V_A = E_1 - U_1 = R_{23} \\cdot I_1$.',
      },
      {
        fr: '### Division du courant au nœud A\n$R_2$ et $R_3$ sont en parallèle sous la même tension $V_A$ : on obtient $I_2 = V_A / R_2$ et $I_3 = V_A / R_3$, avec exactement $I_1 = I_2 + I_3$ (loi des nœuds).',
        ar: 'توزيع التيار عند العقدة A — بما أن R₂ وR₃ موصولتان على التوازي تحت الجهد نفسه V_A، نحسب I₂ = V_A / R₂ وI₃ = V_A / R₃، مع تحقق I₁ = I₂ + I₃ بدقة (قانون العقد).',
        en: '### Current division at node A\n$R_2$ and $R_3$ are in parallel at the same voltage $V_A$: we get $I_2 = V_A / R_2$ and $I_3 = V_A / R_3$, with exactly $I_1 = I_2 + I_3$ (node law).',
      },
      {
        fr: '### Transfert maximal de puissance\nPour une source $E_1$ associée à une résistance série $R_1$, la puissance reçue par la charge $R_{23}$ est **maximale lorsque $R_{23} = R_1$**. Elle vaut alors :\n$$P_{max} = \\dfrac{E_1^2}{4 R_1}$$\navec un rendement de $50\\,\\%$.',
        ar: 'مواءمة أقصى قدرة — لمصدر E₁ ذي مقاومة متسلسلة R₁، تبلغ القدرة التي يستقبلها الحمل R₂₃ حدّها الأقصى عندما يتطابق R₂₃ = R₁ تماماً. عندها تصل القدرة إلى P_max = E₁² / (4·R₁)، بكفاءة 50%.',
        en: '### Maximum power transfer\nFor a source $E_1$ combined with a series resistor $R_1$, the power received by the load $R_{23}$ is **maximum when $R_{23} = R_1$**. It is then:\n$$P_{max} = \\dfrac{E_1^2}{4 R_1}$$\nwith an efficiency of $50\\,\\%$.',
      },
    ],
    formula: '$R_{23} = \\dfrac{R_2 R_3}{R_2 + R_3} \\quad \\cdot \\quad R_{eq} = R_1 + R_{23} \\quad \\cdot \\quad P_{max} \\Leftrightarrow R_{23} = R_1$',
    formulaVars: [
      { symbol: '$R_{23}$', meaning: { fr: 'Résistance équivalente du bloc parallèle $R_2 \\parallel R_3$', ar: 'المقاومة المكافئة للكتلة المتوازية R₂ // R₃', en: 'Equivalent resistance of the parallel block $R_2 \\parallel R_3$' }, unit: '$\\Omega$' },
      { symbol: '$R_{eq}$', meaning: { fr: 'Résistance totale vue par $E_1$ ($R_1 + R_{23}$)', ar: 'المقاومة الكلية التي يراها المصدر E₁ (R₁ + R₂₃)', en: 'Total resistance seen by $E_1$ ($R_1 + R_{23}$)' }, unit: '$\\Omega$' },
      { symbol: '$P_{load}$', meaning: { fr: 'Puissance dissipée dans le bloc $R_2 \\parallel R_3$', ar: 'القدرة المتبددة في كتلة الحمل (R₂ // R₃)', en: 'Power dissipated in the $R_2 \\parallel R_3$ block' }, unit: '$\\text{mW}$' },
    ],
    examples: [
      {
        id: 'mixed-r1-plus-r2r3',
        pageRef: 'Ex. 14.1',
        title: { fr: 'Échelle mixte classique : R₁ + (R₂ // R₃)', ar: 'سلم مختلط تقليدي: R₁ + (R₂ // R₃)', en: 'Classic Mixed Ladder: R₁ + (R₂ // R₃)' },
        summary: {
          fr: 'Réduisez $R_2 \\parallel R_3$, trouvez $R_{eq}$, remontez jusqu’au potentiel $V_A$ et vérifiez simultanément la loi des mailles et la loi des nœuds.',
          ar: 'اختزل R₂ // R₃، وأوجد R_eq، ثم احسب جهد العقدة V_A وتأكد من تحقق KVL وKCL معاً.',
          en: 'Reduce $R_2 \\parallel R_3$, find $R_{eq}$, work back to the potential $V_A$ and check the loop law and the node law simultaneously.',
        },
        howItWorks: {
          fr: 'Montage : $R_1 = 1\\,\\text{k}\\Omega$ en série, suivie de deux résistances en parallèle $R_2 = 2\\,\\text{k}\\Omega$ et $R_3 = 2\\,\\text{k}\\Omega$.\n\n1. **Bloc parallèle** : $R_{23} = 2\\,\\text{k}\\Omega \\parallel 2\\,\\text{k}\\Omega = 1\\,\\text{k}\\Omega$.\n2. **Résistance totale** : la pile de $12\\,\\text{V}$ voit $R_{eq} = 1\\,\\text{k}\\Omega + 1\\,\\text{k}\\Omega = 2\\,\\text{k}\\Omega$.\n3. **Courant total** : $I_1 = \\dfrac{12\\,\\text{V}}{2\\,\\text{k}\\Omega} = 6{,}0\\,\\text{mA}$.\n4. **Tensions** : $R_1$ prend $U_1 = 6{,}0\\,\\text{V}$ et laisse $V_A = 6{,}0\\,\\text{V}$ aux deux branches parallèles.\n5. **Partage** : celles-ci se répartissent exactement $I_2 = 3{,}0\\,\\text{mA}$ et $I_3 = 3{,}0\\,\\text{mA}$.',
          ar: 'عند ربط R₁ = 1 kΩ على التوالي مع مقاومتين متوازيتين R₂ = 2 kΩ وR₃ = 2 kΩ، يصبح مكافئ التوازي R₂₃ = 2k // 2k = 1 kΩ. لذلك ترى البطارية 12 V مقاومة كلية R_eq = 1k + 1k = 2 kΩ فتدفع I₁ = 12 V / 2 kΩ = 6.0 mA. تأخذ R₁ هبوطاً قدره U₁ = 6.0 V وتترك V_A = 6.0 V على الفرعين المتوازيين، فينقسم التيار بالتساوي: I₂ = 3.0 mA وI₃ = 3.0 mA.',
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
          ar: 'حرّك R₂ أو R₃ حول نقطة التوازن R₂₃ = R₁ = 1 kΩ وراقب هبوط قدرة الحمل P_charge على جانبي القمة.',
          en: 'Slide $R_2$ or $R_3$ around the balance value $R_{23} = R_1 = 1\\,\\text{k}\\Omega$: $P_{load}$ decreases on either side of the maximum!',
        },
        howItWorks: {
          fr: '- **$R_{23}$ trop petite** : le courant $I_1$ est fort, mais $V_A$ s’effondre vers $0\\,\\text{V}$ ; la puissance $P = V_A \\cdot I_1$ reste faible.\n- **$R_{23}$ trop grande** : $V_A$ monte vers $12\\,\\text{V}$, mais $I_1$ devient minuscule ; $P$ est faible, là aussi.\n- **Le compromis optimal** qui maximise $V_A \\times I_1$ est atteint lorsque la charge équivalente égale $R_1$ ($R_2 \\parallel R_3 = R_1 = 1\\,\\text{k}\\Omega$) : on obtient $V_A = 6\\,\\text{V}$, $I_1 = 6\\,\\text{mA}$ et $P_{max} = 36{,}0\\,\\text{mW}$.\n\n[Note pédagogique : on retrouve ce résultat avec la formule du cours : $P_{max} = \\dfrac{E_1^2}{4 R_1} = \\dfrac{12^2}{4 \\times 1000} = 36\\,\\text{mW}$.]',
          ar: 'إذا كانت R₂₃ صغيرة جداً يكون التيار I₁ قوياً لكن الجهد V_A ينهار قرب 0 V، فتبقى القدرة P = V_A · I₁ صغيرة. وإذا كانت R₂₃ كبيرة جداً يرتفع V_A نحو 12 V لكن التيار I₁ يتضاءل، فتبقى القدرة ضعيفة أيضاً. ويحدث التوازن المثالي الذي يعظّم الجداء V_A × I₁ عندما تساوي المقاومة المكافئة للحمل قيمة R₁ (R₂ // R₃ = R₁ = 1 kΩ): عندها يبلغ V_A = 6 V وI₁ = 6 mA، وتصل القدرة إلى ذروتها P_max = 36.0 mW.',
          en: '- **$R_{23}$ too small**: the current $I_1$ is high, but $V_A$ collapses toward $0\\,\\text{V}$; the power $P = V_A \\cdot I_1$ stays low.\n- **$R_{23}$ too large**: $V_A$ rises toward $12\\,\\text{V}$, but $I_1$ becomes tiny; $P$ is low here too.\n- **The optimal compromise** that maximises $V_A \\times I_1$ is reached when the equivalent load equals $R_1$ ($R_2 \\parallel R_3 = R_1 = 1\\,\\text{k}\\Omega$): we get $V_A = 6\\,\\text{V}$, $I_1 = 6\\,\\text{mA}$ and $P_{max} = 36.0\\,\\text{mW}$.\n\n[Teaching note: this result matches the formula from the lesson: $P_{max} = \\dfrac{E_1^2}{4 R_1} = \\dfrac{12^2}{4 \\times 1000} = 36\\,\\text{mW}$.]',
        },
        components: ['E₁', 'R₁ (Source)', 'R₂ // R₃ (Charge)'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans un circuit mixte alimenté en $12\\,\\text{V}$, avec $R_1 = 1\\,\\text{k}\\Omega$ en série suivie de $R_2 = 2\\,\\text{k}\\Omega$ en parallèle avec $R_3 = 2\\,\\text{k}\\Omega$, quelle est la résistance équivalente totale $R_{eq}$ ?',
        ar: 'في دارة مختلطة مغذّاة بجهد 12 V، مع R₁ = 1 kΩ على التوالي متبوعةً بـ R₂ = 2 kΩ على التوازي مع R₃ = 2 kΩ، ما قيمة المقاومة المكافئة الكلية R_eq؟',
        en: 'In a mixed circuit supplied at $12\\,\\text{V}$, with $R_1 = 1\\,\\text{k}\\Omega$ in series followed by $R_2 = 2\\,\\text{k}\\Omega$ in parallel with $R_3 = 2\\,\\text{k}\\Omega$, what is the total equivalent resistance $R_{eq}$?',
      },
      options: [
        { fr: '$2{,}0\\,\\text{k}\\Omega$ (car $2\\,\\text{k} \\parallel 2\\,\\text{k} = 1\\,\\text{k}$, puis $1\\,\\text{k} + 1\\,\\text{k} = 2\\,\\text{k}$)', ar: '2.0 kΩ (لأن 2k // 2k = 1k، ثم 1k + 1k = 2k)', en: '$2.0\\,\\text{k}\\Omega$ (since $2\\,\\text{k} \\parallel 2\\,\\text{k} = 1\\,\\text{k}$, then $1\\,\\text{k} + 1\\,\\text{k} = 2\\,\\text{k}$)' },
        { fr: '$5{,}0\\,\\text{k}\\Omega$ ($1\\,\\text{k} + 2\\,\\text{k} + 2\\,\\text{k}$)', ar: '5.0 kΩ (1k + 2k + 2k)', en: '$5.0\\,\\text{k}\\Omega$ ($1\\,\\text{k} + 2\\,\\text{k} + 2\\,\\text{k}$)' },
        { fr: '$1{,}5\\,\\text{k}\\Omega$', ar: '1.5 kΩ', en: '$1.5\\,\\text{k}\\Omega$' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : $2{,}0\\,\\text{k}\\Omega$.**\n\n1. $R_2 \\parallel R_3 = \\dfrac{2\\,\\text{k} \\times 2\\,\\text{k}}{2\\,\\text{k} + 2\\,\\text{k}} = 1{,}0\\,\\text{k}\\Omega$.\n2. On ajoute $R_1$ en série : $R_{eq} = 1{,}0 + 1{,}0 = 2{,}0\\,\\text{k}\\Omega$.\n3. D’où $I_1 = 6\\,\\text{mA}$.',
        ar: 'أولاً نحسب التوازي: R₂ // R₃ = (2k × 2k) / (2k + 2k) = 1.0 kΩ. ثم نضيف R₁ على التوالي: R_eq = 1.0 + 1.0 = 2.0 kΩ، أي بتيار I₁ = 6 mA.',
        en: '**Answer: $2.0\\,\\text{k}\\Omega$.**\n\n1. $R_2 \\parallel R_3 = \\dfrac{2\\,\\text{k} \\times 2\\,\\text{k}}{2\\,\\text{k} + 2\\,\\text{k}} = 1.0\\,\\text{k}\\Omega$.\n2. Add $R_1$ in series: $R_{eq} = 1.0 + 1.0 = 2.0\\,\\text{k}\\Omega$.\n3. Hence $I_1 = 6\\,\\text{mA}$.',
      },
    },
    teacherNote: {
      fr: '**Conseil.** Sur l’exemple 14.2, faites doubler puis diviser par deux la valeur de $R_3$ : les élèves verront aussitôt que la puissance transmise à la charge **diminue dans les deux cas** dès qu’on s’écarte de $R_{23} = R_1$.',
      ar: 'في المثال 14.2، ضاعف قيمة R₃ ثم اقسمها على اثنين؛ سيتضح فوراً أن القدرة الواصلة إلى الحمل تتناقص في الاتجاهين بمجرد الابتعاد عن الشرط R₂₃ = R₁.',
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
      ar: 'تعلّم كيف ينطبق قانون الحلقات في كل لحظة زمنية t أثناء شحن المكثف وتفريغه: E = R·i(t) + u_C(t).',
      en: 'Apply the loop law **at every instant** $t$ during the charging and discharging of a capacitor: $E = R \\cdot i(t) + u_C(t)$.',
    },
    analogyTitle: {
      fr: 'Un réservoir élastique rempli à travers un goulot R',
      ar: 'خزّان مرن يمتلئ عبر عنق ضيّق R',
      en: 'An Elastic Tank Filled Through a Narrow Neck R',
    },
    analogyText: {
      fr: '1. **À $t = 0$**, le réservoir $C$ est vide ($u_C = 0\\,\\text{V}$) : toute la pression $E$ s’applique sur le goulot $R$, et le débit $i(0)$ est **maximal**.\n2. **Ensuite**, à mesure que le niveau $u_C$ monte, l’écart $E - u_C$ diminue : le remplissage **ralentit progressivement**.',
      ar: 'عند البداية تماماً (t = 0)، يكون الخزان C فارغاً (u_C = 0 V). لذلك ينصبّ كامل الضغط E على العنق R ويكون التدفق i(0) عند ذروته. ومع ارتفاع المنسوب u_C تدريجياً، يقل الفارق E − u_C ويتباطأ الامتلاء شيئاً فشيئاً.',
      en: '1. **At $t = 0$**, tank $C$ is empty ($u_C = 0\\,\\text{V}$): the full pressure $E$ is applied to the neck $R$, and the flow $i(0)$ is **maximum**.\n2. **Then**, as the level $u_C$ rises, the difference $E - u_C$ decreases: filling **gradually slows down**.',
    },
    theory: [
      {
        fr: '### La loi des mailles, à chaque instant\nLa loi des mailles reste vraie à **tout instant** $t$ de la charge :\n$$E_1 = u_R(t) + u_C(t) \\quad \\text{avec} \\quad u_R(t) = R_1 \\cdot i(t)$$\n[Schéma à insérer : maille série $E_1$, $R_1$, $C$ ; interrupteur K ; courant $i(t)$ fléché dans le sens de la charge ; $u_R(t)$ fléchée aux bornes de $R_1$ et $u_C(t)$ aux bornes de $C$, toutes deux en convention récepteur.]',
        ar: 'قانون الحلقات في كل جزء من الثانية — يظل قانون الحلقات صحيحاً في كل لحظة t أثناء الشحن: E₁ = u_R(t) + u_C(t)، حيث u_R(t) = R₁ · i(t).',
        en: '### The loop law, at every instant\nThe loop law remains true at **every instant** $t$ of the charge:\n$$E_1 = u_R(t) + u_C(t) \\quad \\text{with} \\quad u_R(t) = R_1 \\cdot i(t)$$\n[Diagram to insert: series loop $E_1$, $R_1$, $C$; switch K; current $i(t)$ arrowed in the charging direction; $u_R(t)$ arrowed across $R_1$ and $u_C(t)$ across $C$, both in load convention.]',
      },
      {
        fr: '### La constante de temps $\\tau = R_1 \\cdot C$\nExprimée en **secondes** (avec $R$ en $\\Omega$ et $C$ en farads), elle mesure la **rapidité** du circuit. À $t = 1\\tau$, le condensateur atteint exactement $63{,}2\\,\\%$ de $E_1$, car $1 - e^{-1} \\approx 0{,}632$.',
        ar: 'ثابت الزمن τ = R₁ · C — يُقاس بالثواني (بضرب R بالأوم في C بالفاراد) ويعبّر عن سرعة استجابة الدارة. فعند اللحظة t = 1τ يبلغ جهد المكثف 63.2% بالضبط من جهد المصدر E₁ (أي 1 − e⁻¹ ≈ 0.632).',
        en: '### The time constant $\\tau = R_1 \\cdot C$\nExpressed in **seconds** (with $R$ in $\\Omega$ and $C$ in farads), it measures how **fast** the circuit is. At $t = 1\\tau$, the capacitor reaches exactly $63.2\\,\\%$ of $E_1$, because $1 - e^{-1} \\approx 0.632$.',
      },
      {
        fr: '### Le régime permanent à $5\\tau$\nÀ $t = 5\\tau$, $e^{-5} \\approx 0{,}0067$ : la charge atteint $99{,}3\\,\\%$ (et il ne reste que $0{,}7\\,\\%$ lors d’une décharge). En pratique, on considère que le régime transitoire d’un circuit RC est **terminé après $5\\tau$**.',
        ar: 'الاستقرار الكامل عند 5τ — عند t = 5τ تكون قيمة e⁻⁵ ≈ 0.0067، وهو ما يعادل 99.3% من الشحن الكامل (أو بقاء 0.7% فقط أثناء التفريغ). وعملياً نعتبر أن مرحلة الانتقال انتهت بعد 5τ.',
        en: '### Steady state at $5\\tau$\nAt $t = 5\\tau$, $e^{-5} \\approx 0.0067$: the charge reaches $99.3\\,\\%$ (and only $0.7\\,\\%$ remains during a discharge). In practice, the transient of an RC circuit is considered **over after $5\\tau$**.',
      },
      {
        fr: '### Continuité de $u_C$\nLa tension aux bornes d’un condensateur **ne peut jamais varier instantanément**. En décharge (source mise à $0\\,\\text{V}$) :\n$$u_C(t) = E_1 \\cdot e^{-t/\\tau}$$\net le courant s’inverse ($u_R = -u_C$).\n\n[Note pédagogique : la tension $u_C$ est continue car l’énergie stockée, $\\tfrac{1}{2} C u_C^2$, ne peut pas varier instantanément : cela exigerait une puissance infinie.]',
        ar: 'استمرارية الجهد u_C — لا يمكن للجهد على طرفي المكثف أن يقفز لحظياً أبداً. وعند التفريغ (عند خفض المصدر إلى 0 V)، يتناقص u_C(t) وفق E₁ · e^(−t/τ) وينعكس اتجاه التيار بحيث يصبح u_R = −u_C.',
        en: '### Continuity of $u_C$\nThe voltage across a capacitor **can never change instantaneously**. During discharge (source set to $0\\,\\text{V}$):\n$$u_C(t) = E_1 \\cdot e^{-t/\\tau}$$\nand the current reverses ($u_R = -u_C$).\n\n[Teaching note: the voltage $u_C$ is continuous because the stored energy, $\\tfrac{1}{2} C u_C^2$, cannot change instantaneously: that would require infinite power.]',
      },
    ],
    formula: '$\\tau = R \\cdot C \\quad \\cdot \\quad \\text{Charge : } u_C(t) = E\\left(1 - e^{-t/\\tau}\\right) \\quad \\cdot \\quad \\text{Décharge : } u_C(t) = E\\,e^{-t/\\tau}$',
    formulaVars: [
      { symbol: '$\\tau$', meaning: { fr: 'Constante de temps $R_1 \\times C$', ar: 'ثابت الزمن R₁ × C', en: 'Time constant $R_1 \\times C$' }, unit: '$\\text{s}$' },
      { symbol: '$u_C(t)$', meaning: { fr: 'Tension instantanée du condensateur', ar: 'الجهد اللحظي على طرفي المكثف', en: 'Instantaneous capacitor voltage' }, unit: '$\\text{V}$' },
      { symbol: '$u_R(t)$', meaning: { fr: 'Chute dans $R_1$, égale à $E_1 - u_C(t)$ pendant la charge', ar: 'الهبوط اللحظي على R₁ = E₁ − u_C(t) أثناء الشحن', en: 'Drop across $R_1$, equal to $E_1 - u_C(t)$ during charging' }, unit: '$\\text{V}$' },
    ],
    examples: [
      {
        id: 'rc-charge-tau',
        pageRef: 'Ex. 15.1',
        title: { fr: 'Charge exponentielle et point clé t = 1τ (63,2 %)', ar: 'الشحن الأسي والنقطة المفتاحية t = 1τ (63.2%)', en: 'Exponential Charge and the Key Point t = 1τ (63.2 %)' },
        summary: {
          fr: 'Déplacez le curseur temporel $t/\\tau$ de $0$ à $5\\tau$ : $u_C$ monte tandis que $u_R$ et $i(t)$ décroissent, avec toujours $u_R + u_C = E_1$.',
          ar: 'حرّك منزلق الزمن t/τ من 0 إلى 5τ وراقب ارتفاع u_C بينما ينخفض u_R وi(t) مع بقاء u_R + u_C = E₁ دائماً.',
          en: 'Move the time slider $t/\\tau$ from $0$ to $5\\tau$: $u_C$ rises while $u_R$ and $i(t)$ decrease, always with $u_R + u_C = E_1$.',
        },
        howItWorks: {
          fr: 'Données : $E_1 = 10\\,\\text{V}$, $R_1 = 2\\,\\text{k}\\Omega$, $C = 470\\,\\mu\\text{F}$.\n\n1. **Constante de temps** : $\\tau = 2000 \\times 0{,}00047 = 0{,}94\\,\\text{s}$.\n2. **À $t = 0$** : le condensateur est vide et se comporte comme un court-circuit ($u_C = 0\\,\\text{V}$). $R_1$ reçoit toute la tension, et $i(0) = 5{,}0\\,\\text{mA}$.\n3. **À $t = 1\\tau$** ($0{,}94\\,\\text{s}$) : $u_C$ atteint $6{,}32\\,\\text{V}$ ($63{,}2\\,\\%$), tandis que $u_R$ tombe à $3{,}68\\,\\text{V}$.\n4. **À $t = 5\\tau$** ($4{,}70\\,\\text{s}$) : $u_C$ vaut $9{,}93\\,\\text{V}$ et le courant devient quasi nul.',
          ar: 'مع E₁ = 10 V وR₁ = 2 kΩ وC = 470 µF، يبلغ ثابت الزمن τ = 2000 × 0.00047 = 0.94 s. عند t = 0 يكون المكثف فارغاً ويتصرف مؤقتاً كقصر (u_C = 0 V)، فتتحمّل R₁ الجهد كله ويكون التيار الابتدائي i(0) = 5.0 mA. وعند t = 1τ (0.94 s) يبلغ u_C قيمة 6.32 V (63.2%) بينما يهبط u_R إلى 3.68 V. وأخيراً عند t = 5τ (4.70 s) يصل u_C إلى 9.93 V ويكاد التيار يتلاشى.',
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
          ar: 'بعد إرجاع المصدر إلى 0 V، يفرّغ المكثف شحنته عبر R₁: عند 1τ يتبقّى 36.8%، وعند 5τ لا يبقى سوى 0.7%.',
          en: 'Source removed ($0\\,\\text{V}$): the capacitor empties into $R_1$. At $1\\tau$, $36.8\\,\\%$ remains; at $5\\tau$, only $0.7\\,\\%$ remains.',
        },
        howItWorks: {
          fr: '1. **Situation initiale.** Le condensateur est chargé à $10\\,\\text{V}$. Dès que l’alimentation est basculée à $0\\,\\text{V}$, il devient **l’unique source** de la maille.\n2. **Loi des mailles.** Elle impose $0 - u_R(t) - u_C(t) = 0$, soit $u_R(t) = -u_C(t)$ : le courant s’écoule **en sens inverse**, vers la masse, à travers $R_1$.\n3. **Évolution.** Après $1\\tau$, il reste $3{,}68\\,\\text{V}$ ($36{,}8\\,\\%$) ; à $5\\tau$, le condensateur est pratiquement déchargé ($0{,}07\\,\\text{V}$).',
          ar: 'يبدأ المكثف مشحوناً بجهد 10 V، فيصبح هو المصدر الوحيد في الحلقة بمجرد تحويل التغذية إلى 0 V. عندئذٍ يفرض قانون الحلقات 0 − u_R(t) − u_C(t) = 0، أي u_R(t) = −u_C(t)، فينعكس اتجاه التيار عائداً عبر R₁ نحو الأرضي. بعد مرور 1τ يتبقى 3.68 V (36.8%)، وعند 5τ يصبح المكثف شبه فارغ تماماً (0.07 V).',
          en: '1. **Initial situation.** The capacitor is charged to $10\\,\\text{V}$. As soon as the supply is switched to $0\\,\\text{V}$, it becomes **the only source** in the loop.\n2. **Loop law.** It requires $0 - u_R(t) - u_C(t) = 0$, i.e. $u_R(t) = -u_C(t)$: the current flows **in the opposite direction**, toward ground, through $R_1$.\n3. **Evolution.** After $1\\tau$, $3.68\\,\\text{V}$ remains ($36.8\\,\\%$); at $5\\tau$, the capacitor is practically discharged ($0.07\\,\\text{V}$).',
        },
        components: ['R₁', 'C (Chargé)', 'Chrono t/τ'],
      },
    ],
    prediction: {
      question: {
        fr: 'Un condensateur initialement vide est chargé sous $10\\,\\text{V}$ à travers $R = 10\\,\\text{k}\\Omega$, avec $C = 100\\,\\mu\\text{F}$. Quelle tension $u_C$ aura-t-il après $1{,}0$ seconde ?',
        ar: 'مكثف فارغ في البداية يُشحن من مصدر 10 V عبر R = 10 kΩ وC = 100 µF. كم يصبح جهده u_C بعد مرور 1.0 ثانية؟',
        en: 'An initially empty capacitor is charged at $10\\,\\text{V}$ through $R = 10\\,\\text{k}\\Omega$, with $C = 100\\,\\mu\\text{F}$. What voltage $u_C$ will it have after $1.0$ second?',
      },
      options: [
        { fr: '$6{,}32\\,\\text{V}$ (car $\\tau = 10\\,\\text{k}\\Omega \\times 100\\,\\mu\\text{F} = 1{,}0\\,\\text{s}$, donc $t = 1\\tau$, soit $63{,}2\\,\\%$)', ar: '6.32 V (لأن τ = 10k × 100 µF = 1.0 s، أي t = 1τ = 63.2%)', en: '$6.32\\,\\text{V}$ (since $\\tau = 10\\,\\text{k}\\Omega \\times 100\\,\\mu\\text{F} = 1.0\\,\\text{s}$, so $t = 1\\tau$, i.e. $63.2\\,\\%$)' },
        { fr: '$5{,}00\\,\\text{V}$ (la moitié de $10\\,\\text{V}$)', ar: '5.00 V (نصف جهد 10 V)', en: '$5.00\\,\\text{V}$ (half of $10\\,\\text{V}$)' },
        { fr: '$10{,}0\\,\\text{V}$ (charge instantanée)', ar: '10.0 V (شحن فوري لحظي)', en: '$10.0\\,\\text{V}$ (instantaneous charge)' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : $6{,}32\\,\\text{V}$.**\n\n1. $\\tau = 10\\,000\\,\\Omega \\times 100 \\times 10^{-6}\\,\\text{F} = 1{,}0\\,\\text{s}$ !\n2. À $t = 1\\tau$, la charge atteint toujours $1 - e^{-1} \\approx 63{,}2\\,\\%$ de la tension finale.\n3. Soit $0{,}632 \\times 10\\,\\text{V} = 6{,}32\\,\\text{V}$.',
        ar: 'نحسب ثابت الزمن أولاً: τ = 10 000 Ω × 100×10⁻⁶ F = 1.0 s! وعند t = 1τ يبلغ الشحن دائماً 1 − e⁻¹ ≈ 63.2% من الجهد النهائي، أي 6.32 V.',
        en: '**Answer: $6.32\\,\\text{V}$.**\n\n1. $\\tau = 10\\,000\\,\\Omega \\times 100 \\times 10^{-6}\\,\\text{F} = 1.0\\,\\text{s}$!\n2. At $t = 1\\tau$, the charge always reaches $1 - e^{-1} \\approx 63.2\\,\\%$ of the final voltage.\n3. That is $0.632 \\times 10\\,\\text{V} = 6.32\\,\\text{V}$.',
      },
    },
    teacherNote: {
      fr: '**À faire observer** sur le graphe « Schéma & Bilan » : la **tangente à l’origine** ($t = 0$) coupe l’asymptote $E_1$ exactement à l’instant $t = \\tau$ !',
      ar: 'انتبه على الرسم البياني في تبويب «المخطط والنتائج» إلى أن المماس عند لحظة البداية (t = 0) يقطع خط الاستقرار E₁ عند اللحظة t = τ بالضبط.',
      en: '**Have students observe** on the “Diagram & Summary” graph: the **tangent at the origin** ($t = 0$) crosses the asymptote $E_1$ exactly at the instant $t = \\tau$!',
    },
  },
];
