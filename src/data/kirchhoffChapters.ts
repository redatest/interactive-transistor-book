import { ChapterDef } from '../types';

export const KIRCHHOFF_CHAPTERS: ChapterDef[] = [
  {
    id: 1,
    slug: 'series-resistors',
    pageRef: 'Ch. 1 · Série',
    title: {
      fr: 'Résistances en série : additionner les obstacles',
      ar: 'المقاومات على التوالي: جمع العوائق الكهربائية',
      en: 'Resistors in Series: Adding Obstacles Together',
    },
    subtitle: {
      fr: 'Avant d’aborder les circuits à plusieurs mailles, découvrez pourquoi des résistances placées bout à bout **additionnent leurs valeurs** ($R_{eq} = R_1 + R_2$) et freinent d’autant le courant.',
      ar: 'قبل الانتقال إلى الدارات متعددة الحلقات، اكتشف لماذا تُجمع قيم المقاومات الموصولة الواحدة تلو الأخرى (R_eq = R₁ + R₂) وكيف تزيد من كبح التيار.',
      en: 'Before diving into multi-loop networks, discover why resistors wired end-to-end add directly (R_eq = R₁ + R₂) and slow the current down together.',
    },
    analogyTitle: {
      fr: 'Deux rétrécissements à la queue leu leu',
      ar: 'ممرّان ضيّقان متتاليان في طريق واحد',
      en: 'Two Narrow Toll Gates in a Single Lane',
    },
    analogyText: {
      fr: 'Imaginez une route à une seule voie : chaque voiture doit franchir un premier rétrécissement $R_1$, puis un second $R_2$.\n\n- Il n’existe **aucun raccourci** : chaque électron subit les deux freins, l’un après l’autre.\n- La résistance totale s’additionne donc : $R_{eq} = R_1 + R_2$.\n- Conséquence : le débit $I$ diminue.',
      ar: 'تخيّل طريقاً بمسرب واحد تضطر فيه كل سيارة إلى عبور ممر ضيق أول R₁ ثم ممر ضيق ثانٍ R₂. ولأنه لا يوجد أي مسار جانبي بديل، يواجه كل إلكترون العائقين واحداً تلو الآخر. لذلك تُجمع المقاومتان معاً (R_eq = R₁ + R₂) وينخفض التدفق العام I.',
      en: 'Picture a single-lane road where every car has to squeeze through narrow gate R₁ and then immediately through gate R₂. Since there is no side detour, every electron meets both obstacles back-to-back. Total opposition adds up (R_eq = R₁ + R₂), and the overall flow I drops.',
    },
    theory: [
      {
        fr: '### Reconnaître un montage en série\nDeux résistances sont **en série** lorsqu’elles sont reliées bout à bout par un fil unique, **sans aucun embranchement** entre elles. Le **même courant** $I$ traverse donc obligatoirement $R_1$, $R_2$ et $R_3$.',
        ar: 'كيف تتعرّف التوصيل على التوالي — تكون المقاومات على التوالي عندما تتصل الواحدة تلو الأخرى بسلك وحيد دون أي تفرّع بينها، فيضطر التيار نفسه I إلى المرور عبر R₁ وR₂ وR₃ جميعاً.',
        en: 'Spotting a SERIES layout — resistors are in series when they connect end-to-end along a single wire with no branching junction in between. The exact same current I must pass through R₁, R₂, and R₃.',
      },
      {
        fr: '### Calculer la résistance équivalente\nOn additionne simplement les valeurs :\n$$R_{eq} = R_1 + R_2 \\ (+ R_3)$$\n**Contrôle rapide** : $R_{eq}$ est toujours strictement **plus grande que la plus grande** des résistances.',
        ar: 'حساب المقاومة المكافئة — نجمع القيم ببساطة: R_eq = R₁ + R₂ (+ R₃). وللتأكد من حسابك بنظرة سريعة، تذكّر أن R_eq تكون دائماً أكبر تماماً من أكبر مقاومة منفردة.',
        en: 'Finding total resistance — simply add the values together: R_eq = R₁ + R₂ (+ R₃). As a quick sanity check, your total R_eq will always be strictly larger than the single largest resistor.',
      },
      {
        fr: '### Partage de la tension et de la puissance\nLe courant $I$ étant identique partout, la loi d’Ohm $U_k = R_k \\cdot I$ montre que **la plus grande résistance reçoit la plus grande chute de tension**. C’est donc aussi elle qui chauffe le plus : $P_k = R_k \\cdot I^2$.',
        ar: 'توزيع الجهد والحرارة — لأن التيار I متطابق في السلسلة كلها، يُظهر قانون أوم (U_k = R_k · I) أن المقاومة الأكبر تستحوذ على أكبر هبوط في الجهد، ولذلك تسخن أكثر من غيرها (P_k = R_k · I²).',
        en: 'Sharing voltage and heat — because the same current I flows everywhere, Ohm’s law (U_k = R_k · I) guarantees that the largest resistor takes the biggest voltage drop and sheds the most heat (P_k = R_k · I²).',
      },
      {
        fr: '### Astuce d’atelier\nOn associe des résistances en série pour :\n\n- obtenir une valeur absente de sa boîte (par exemple $1\\,\\text{k}\\Omega + 2{,}2\\,\\text{k}\\Omega = 3{,}2\\,\\text{k}\\Omega$) ;\n- **répartir la chaleur** sur deux résistances identiques.',
        ar: 'حيلة من الورشة — عملياً، نوصل المقاومات على التوالي للحصول على قيمة غير متوفرة في صندوقنا (مثل 1 kΩ + 2.2 kΩ = 3.2 kΩ)، أو لتوزيع الحرارة على مقاومتين متماثلتين.',
        en: 'Workbench tip — in real projects, you can wire resistors in series to make a value missing from your parts box (such as 1 kΩ + 2.2 kΩ = 3.2 kΩ), or to share heat across two identical bodies.',
      },
    ],
    formula: '$R_{eq} = R_1 + R_2 \\ (+R_3) \\quad \\cdot \\quad I = \\dfrac{E}{R_{eq}} \\quad \\cdot \\quad U_k = R_k \\cdot I$',
    formulaVars: [
      { symbol: '$R_{eq}$', meaning: { fr: 'Résistance équivalente totale (somme)', ar: 'المقاومة المكافئة الكلية (المجموع)', en: 'Total equivalent series resistance' }, unit: '$\\Omega$' },
      { symbol: '$I$', meaning: { fr: 'Courant identique dans toute la chaîne', ar: 'التيار المشترك في السلسلة كلها', en: 'Common series current' }, unit: '$\\text{mA}$' },
      { symbol: '$U_1,\\ U_2$', meaning: { fr: 'Tensions individuelles ($U_1 + U_2 = E$)', ar: 'هبوط الجهد على كل مقاومة', en: 'Individual resistor drops' }, unit: '$\\text{V}$' },
    ],
    examples: [
      {
        id: 'series-res-combine',
        pageRef: 'Ex. 1.1',
        title: { fr: 'Fabriquer 3 kΩ avec 1 kΩ + 2 kΩ', ar: 'تركيب 3kΩ من 1kΩ + 2kΩ', en: 'Building 3 kΩ from 1 kΩ + 2 kΩ' },
        summary: {
          fr: 'Deux résistances bout à bout forment un bloc équivalent de $3{,}0\\,\\text{k}\\Omega$, qui limite le courant de la pile de $9\\,\\text{V}$ à exactement $3{,}00\\,\\text{mA}$.',
          ar: 'مقاومتان متتاليتان تشكّلان كتلةً مكافئة قدرها 3.0 kΩ تحدّ تيار بطارية 9 V عند 3.00 mA بالضبط.',
          en: 'Two end-to-end resistors act together as a 3.0 kΩ block, holding a 9 V battery cleanly at 3.00 mA.',
        },
        howItWorks: {
          fr: '1. **Câblage.** $R_1$ ($1\\,\\text{k}\\Omega$) et $R_2$ ($2\\,\\text{k}\\Omega$) sont reliées l’une après l’autre entre $+9\\,\\text{V}$ et la masse.\n2. **Résistance équivalente.** Vue de la pile $E_1$, la chaîne équivaut à une résistance unique : $R_{eq} = R_1 + R_2 = 3\\,000\\,\\Omega$.\n3. **Courant.** $I = \\dfrac{9\\,\\text{V}}{3\\,000\\,\\Omega} = 3{,}00\\,\\text{mA}$.\n4. **Tensions.** Ce même courant crée $U_1 = 3{,}00\\,\\text{V}$ aux bornes de $R_1$, et le double, $U_2 = 6{,}00\\,\\text{V}$, aux bornes de $R_2$.\n\n**Vérification** : $3{,}00 + 6{,}00 = 9\\,\\text{V}$.',
          ar: 'تُوصَل المقاومتان R₁ (1 kΩ) وR₂ (2 kΩ) الواحدة بعد الأخرى بين +9 V والأرضي. من منظور البطارية E₁، تكافئ هذه السلسلة مقاومةً واحدة قدرها R_eq = R₁ + R₂ = 3000 Ω، فتسحب تياراً I = 9 V / 3000 Ω = 3.00 mA. ويولّد هذا التيار نفسه هبوطاً قدره U₁ = 3.00 V على R₁ وضعفه U₂ = 6.00 V على R₂، ويعود مجموعهما إلى 9 V بدقة.',
          en: 'R₁ (1 kΩ) and R₂ (2 kΩ) sit back-to-back between +9 V and ground. From battery E₁’s point of view, the chain behaves like a single R_eq = R₁ + R₂ = 3,000 Ω resistor, drawing I = 9 V / 3,000 Ω = 3.00 mA. That shared current drops U₁ = 3.00 V across R₁ and twice as much (U₂ = 6.00 V) across R₂, adding right back up to 9 V.',
        },
        components: ['9V', 'R₁ 1kΩ', 'R₂ 2kΩ', 'R_eq 3kΩ'],
      },
      {
        id: 'series-res-equal-double',
        pageRef: 'Ex. 1.2',
        title: { fr: 'Doubler R et partager la chaleur (2,2 kΩ + 2,2 kΩ)', ar: 'مضاعفة المقاومة وتقاسم الحرارة (2.2kΩ + 2.2kΩ)', en: 'Doubling R & Splitting Heat (2.2 kΩ + 2.2 kΩ)' },
        summary: {
          fr: 'Deux résistances égales en série donnent $R_{eq} = 2R$ ($4{,}4\\,\\text{k}\\Omega$) : elles divisent la tension par 2 et doublent la capacité à évacuer la chaleur.',
          ar: 'مقاومتان متساويتان على التوالي تعطيان R_eq = 2·R (4.4 kΩ)، وتقسّمان الجهد إلى النصف مع مضاعفة القدرة على تحمّل الحرارة.',
          en: 'Two equal series resistors yield R_eq = 2·R (4.4 kΩ), split the voltage 50/50, and double the thermal headroom.',
        },
        howItWorks: {
          fr: 'Avec $R_1 = R_2 = 2{,}2\\,\\text{k}\\Omega$ sous $12\\,\\text{V}$ :\n\n- la résistance équivalente **double exactement** : $R_{eq} = 4{,}4\\,\\text{k}\\Omega$ ;\n- le courant tombe à $I = \\dfrac{12\\,\\text{V}}{4{,}4\\,\\text{k}\\Omega} \\approx 2{,}73\\,\\text{mA}$ ;\n- les résistances étant identiques, chacune reçoit **exactement la moitié** de la tension ($U_1 = U_2 = 6{,}00\\,\\text{V}$) et la moitié de la chaleur totale.\n\nC’est une astuce très courante pour éviter qu’une résistance seule ne surchauffe ou ne dépasse sa tension maximale.',
          ar: 'عند اختيار R₁ = R₂ = 2.2 kΩ تحت 12 V، تتضاعف المقاومة المكافئة بالضبط لتصبح R_eq = 4.4 kΩ، وينخفض التيار إلى I = 12 V / 4.4 kΩ ≈ 2.73 mA. وبما أن المقاومتين متطابقتان، تأخذ كل واحدة نصف الجهد تماماً (U₁ = U₂ = 6.00 V) ونصف الحرارة الكلية. وتُستخدم هذه الحيلة كثيراً لحماية مقاومة واحدة من السخونة الزائدة أو تجاوز حد جهدها.',
          en: 'With equal legs R₁ = R₂ = 2.2 kΩ across 12 V, equivalent resistance doubles cleanly to R_eq = 4.4 kΩ and current falls to I = 12 V / 4.4 kΩ ≈ 2.73 mA. Because both parts are identical, each drops half the voltage (U₁ = U₂ = 6.00 V) and absorbs half the heat — a practical trick whenever one resistor alone would run too hot or exceed its voltage rating.',
        },
        components: ['12V', '2.2kΩ', '2.2kΩ', 'R_eq 4.4kΩ'],
      },
      {
        id: 'series-res-3chain',
        pageRef: 'Ex. 1.3',
        title: { fr: 'Chaîne de 3 résistances (ajustement précis)', ar: 'سلسلة من 3 مقاومات (توليف دقيق)', en: '3-Resistor Series Trim Chain' },
        summary: {
          fr: 'Additionnez $R_1$ ($1\\,\\text{k}\\Omega$) $+ R_2$ ($2{,}2\\,\\text{k}\\Omega$) $+ R_3$ ($1{,}5\\,\\text{k}\\Omega$) $= 4{,}7\\,\\text{k}\\Omega$ et observez comment $R_3$ ajuste finement le courant total.',
          ar: 'اجمع R₁ (1 kΩ) + R₂ (2.2 kΩ) + R₃ (1.5 kΩ) = 4.7 kΩ وراقب كيف تتيح R₃ ضبط التيار الكلي بدقة.',
          en: 'Add R₁ (1 kΩ) + R₂ (2.2 kΩ) + R₃ (1.5 kΩ) = 4.7 kΩ and watch R₃ fine-tune the overall loop current.',
        },
        howItWorks: {
          fr: '1. **Une seule chaîne.** Les trois résistances forment une chaîne continue : $R_{eq} = R_1 + R_2 + R_3 = 4{,}7\\,\\text{k}\\Omega$. Sous $12\\,\\text{V}$, cela donne $I \\approx 2{,}55\\,\\text{mA}$.\n2. **Effet de $R_3$.** Faites glisser $R_3$ vers le haut : $R_{eq}$ augmente régulièrement et le courant diminue **simultanément dans toute la boucle**. C’est la preuve qu’aucune charge ne s’accumule nulle part.\n3. **Chutes de tension.** Chaque résistance crée une chute $U_k$ proportionnelle à sa valeur.',
          ar: 'تشكّل المقاومات الثلاث سلسلةً متواصلة بمجموع R_eq = R₁ + R₂ + R₃ = 4.7 kΩ تحت 12 V، أي بتيار يقارب I ≈ 2.55 mA. حرّك R₃ للأعلى وستلاحظ أن R_eq تزيد بانتظام بينما يتباطأ التيار في الوقت نفسه عبر الحلقة كلها، ما يؤكد أن الشحنات لا تتجمع في أي نقطة. كما تُحدث كل مقاومة هبوط جهد U_k يتناسب مع قيمتها.',
          en: 'All three resistors form one unbroken chain totaling R_eq = R₁ + R₂ + R₃ = 4.7 kΩ across 12 V, giving I ≈ 2.55 mA. Slide R₃ higher: R_eq grows smoothly while current slows down everywhere in the loop at the same instant, showing that charge never piles up. Each resistor then takes a voltage drop U_k proportional to its size.',
        },
        components: ['12V', '1kΩ', '2.2kΩ', '1.5kΩ'],
      },
    ],
    prediction: {
      question: {
        fr: 'Vous avez une résistance $R_1 = 1\\,\\text{k}\\Omega$ sous $10\\,\\text{V}$ ($I = 10\\,\\text{mA}$). Vous ajoutez $R_2 = 4\\,\\text{k}\\Omega$ EN SÉRIE avec $R_1$. Que deviennent la résistance équivalente $R_{eq}$ et le courant ?',
        ar: 'لديك مقاومة R₁ = 1kΩ على 10V (تيار 10mA). أضفت مقاومة R₂ = 4kΩ على التوالي معها. كم تصبح R_eq والتيار الجديد؟',
        en: 'You start with R₁ = 1 kΩ across 10 V (10 mA). You add R₂ = 4 kΩ IN SERIES with R₁. What become R_eq and loop current?',
      },
      options: [
        { fr: '$R_{eq} = 5\\,\\text{k}\\Omega$ et le courant chute à $2{,}0\\,\\text{mA}$', ar: 'R_eq = 5kΩ وينخفض التيار إلى 2.0mA', en: 'R_eq = 5 kΩ and current drops to 2.0 mA' },
        { fr: '$R_{eq} = 800\\,\\Omega$ et le courant monte à $12{,}5\\,\\text{mA}$', ar: 'R_eq = 800Ω ويرتفع التيار إلى 12.5mA', en: 'R_eq = 800 Ω and current rises to 12.5 mA' },
        { fr: '$R_{eq} = 4\\,\\text{k}\\Omega$ car seule la plus grande compte', ar: 'R_eq = 4kΩ لأن الكبيرة فقط تؤثر', en: 'R_eq = 4 kΩ because only the largest counts' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : $R_{eq} = 5\\,\\text{k}\\Omega$ et $I = 2{,}0\\,\\text{mA}$.**\n\n- En série, les résistances s’additionnent : $R_{eq} = 1\\,\\text{k}\\Omega + 4\\,\\text{k}\\Omega = 5\\,\\text{k}\\Omega$ (bien $> 4\\,\\text{k}\\Omega$).\n- Donc $I = \\dfrac{10\\,\\text{V}}{5\\,\\text{k}\\Omega} = 2{,}0\\,\\text{mA}$ : **5 fois moins** qu’avant !',
        ar: 'في التوصيل على التوالي تُجمع المقاومات: R_eq = 1 kΩ + 4 kΩ = 5 kΩ (وهي أكبر من 4 kΩ). ومن ثَم يصبح التيار I = 10 V / 5 kΩ = 2.0 mA، أي أقل بـ ٥ مرات مما كان عليه.',
        en: 'In series, resistors add directly: R_eq = 1 kΩ + 4 kΩ = 5 kΩ (> 4 kΩ). Therefore I = 10 V / 5 kΩ = 2.0 mA — five times smaller than before.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Avant d’introduire la loi des mailles, faites ajouter $R_2$ puis $R_3$ en série par les élèves. Ils comprendront immédiatement que « **en série = obstacle plus long = moins de courant** ».',
      ar: 'قبل شرح قانون الحلقات رسمياً، دع الطلاب يجرّبون إضافة R₂ ثم R₃ على التوالي؛ سيفهمون فوراً أن «التوالي = عائق أطول = تيار أقل».',
      en: 'Before introducing formal KVL, let learners experiment with sliding R₂ and R₃ in series — they immediately see that “series = longer obstacle = less current.”',
    },
  },
  {
    id: 2,
    slug: 'parallel-resistors',
    pageRef: 'Ch. 2 · Parallèle',
    title: {
      fr: 'Résistances en parallèle : multiplier les chemins',
      ar: 'المقاومات على التوازي: فتح مسارات إضافية',
      en: 'Resistors in Parallel: Opening Extra Paths',
    },
    subtitle: {
      fr: 'Pourquoi brancher une résistance supplémentaire sur la même tension **DIMINUE** la résistance totale ($R_{eq} < \\min R_i$) et augmente le courant total.',
      ar: 'لماذا يؤدي وصل مقاومة إضافية على التوازي تحت الجهد نفسه إلى خفض المقاومة الكلية (R_eq < أصغر R_i) وزيادة التدفق الإجمالي للتيار؟',
      en: 'Why wiring an extra resistor across the same voltage REDUCES total resistance (R_eq < smallest R_i) and boosts overall current.',
    },
    analogyTitle: {
      fr: 'Ouvrir de nouvelles voies au péage d’autoroute',
      ar: 'فتح مسارات جديدة عند محطة تحصيل الطريق السريع',
      en: 'Opening Extra Highway Toll Lanes',
    },
    analogyText: {
      fr: 'Imaginez un péage engorgé, avec une seule voie étroite $R_1$. Si l’on ouvre à côté une deuxième voie $R_2$ (même un peu étroite), les voitures disposent désormais de **deux passages simultanés** entre l’entrée ($+E$) et la sortie ($0\\,\\text{V}$).\n\nLe bouchon diminue donc toujours : $R_{eq}$ est forcément **inférieure à la voie la plus rapide** !',
      ar: 'تخيّل محطة مرور مزدحمة بمسرب ضيق وحيد R₁. إذا فتحتَ بجانبه مسرباً ثانياً R₂ — حتى لو كان أضيق قليلاً — فسيصبح أمام السيارات ممرّان متزامنان بين المدخل (+E) والمخرج (0 V). لذلك يقلّ الازدحام دائماً، وتكون المقاومة المكافئة R_eq أصغر حتماً من أسرع مسرب بمفرده.',
      en: 'Picture a backed-up toll plaza with only one narrow lane R₁. If you open a second lane R₂ beside it — even a fairly narrow one — cars immediately have two simultaneous routes from +E to 0 V. Traffic congestion always drops, which is why R_eq is always smaller than even the fastest single lane.',
    },
    theory: [
      {
        fr: '### Reconnaître un montage en parallèle\nToutes les résistances ont leurs **deux extrémités reliées aux deux mêmes nœuds** (le bus $+E$ en haut, la masse $0\\,\\text{V}$ en bas). Elles sont donc soumises à la **même tension** : $U_1 = U_2 = E$.',
        ar: 'تعرّف التوصيل على التوازي — ترتبط أطراف كل المقاومات بين العقدتين نفسيهما (الخط الموجب +E في الأعلى والأرضي 0 V في الأسفل)، ولذلك تتلقى جميعها حتماً الجهد نفسه U₁ = U₂ = E.',
        en: 'Spotting a PARALLEL layout — all resistors tie their two ends across the exact same pair of nodes (the +E rail on top and 0 V GND below), so every branch sees the identical voltage U₁ = U₂ = E.',
      },
      {
        fr: '### Pourquoi $R_{eq}$ diminue\nChaque branche ajoute une voie de passage, c’est-à-dire une **conductance** $G = 1/R$. Les conductances s’additionnent :\n$$\\dfrac{1}{R_{eq}} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2} \\ \\left(+ \\dfrac{1}{R_3}\\right)$$\n**Règle d’or** : $R_{eq}$ est toujours strictement **plus petite que la plus petite** résistance du groupe.',
        ar: 'لماذا تقلّ R_eq — يضيف كل فرع جديد مساراً إضافياً للمرور، أي موصليةً جديدة G = 1/R، فنجمع الموصليات: 1/R_eq = 1/R₁ + 1/R₂ (+ 1/R₃). القاعدة الذهبية: تكون R_eq دائماً أصغر تماماً من أصغر مقاومة في المجموعة.',
        en: 'Why R_eq DROPS — each branch opens an extra path and adds conductance G = 1/R, giving 1/R_eq = 1/R₁ + 1/R₂ (+ 1/R₃). Golden rule: R_eq is always strictly smaller than the smallest single resistor in the group.',
      },
      {
        fr: '### Deux raccourcis pratiques\n- **Deux résistances** : la règle « produit sur somme »\n$$R_{eq} = \\dfrac{R_1 \\cdot R_2}{R_1 + R_2}$$\n- **$n$ résistances identiques $R$** : on divise simplement par $n$, soit $R_{eq} = R/n$ (par exemple $1\\,\\text{k}\\Omega \\parallel 1\\,\\text{k}\\Omega = 500\\,\\Omega$).',
        ar: 'اختصاران عمليان — لمقاومتين استخدم قاعدة «الضرب على الجمع»: R_eq = (R₁ · R₂) / (R₁ + R₂). ولـ n مقاومة متماثلة R اقسم ببساطة على n: مثلاً R_eq = R / n (فالمقاومتان 1 kΩ // 1 kΩ تعطيان 500 Ω).',
        en: 'Two handy shortcuts — for two resistors use Product-over-Sum: R_eq = (R₁ · R₂) / (R₁ + R₂). For n identical resistors R, just divide by n: R_eq = R / n (for example, 1 kΩ // 1 kΩ = 500 Ω).',
      },
      {
        fr: '### La plus petite résistance prend le plus de courant\nComme $I_k = E / R_k$, la branche la plus faible laisse passer **le courant le plus fort**, et chauffe donc le plus. C’est exactement **l’inverse du montage en série** !',
        ar: 'المقاومة الأصغر تسحب التيار الأكبر — بما أن I_k = E / R_k، يسمح الفرع الأقل مقاومةً بمرور أكبر تيار فيسخن أكثر من غيره. وهذا عكس التوصيل على التوالي تماماً.',
        en: 'The smallest resistor takes the biggest current — since I_k = E / R_k, the lowest-value branch passes the largest current and runs warmest. That is the exact opposite of series wiring.',
      },
    ],
    formula: '$\\dfrac{1}{R_{eq}} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2} \\left(+\\dfrac{1}{R_3}\\right) \\quad \\cdot \\quad R_1 \\parallel R_2 = \\dfrac{R_1 R_2}{R_1 + R_2} \\quad \\cdot \\quad R \\parallel R = \\dfrac{R}{2}$',
    formulaVars: [
      { symbol: '$R_{eq}$', meaning: { fr: 'Résistance équivalente ($< \\min R_i$)', ar: 'المقاومة المكافئة (أصغر من أصغر فرع)', en: 'Equivalent parallel resistance (< min R_i)' }, unit: '$\\Omega$' },
      { symbol: '$U_{branche}$', meaning: { fr: 'Tension commune à chaque branche ($= E$)', ar: 'الجهد المتساوي على كل الفروع (= E)', en: 'Shared voltage across every branch (= E)' }, unit: '$\\text{V}$' },
      { symbol: '$I_{tot}$', meaning: { fr: 'Courant total $E / R_{eq} = \\sum I_k$', ar: 'التيار الكلي E / R_eq = مجموع تيارات الفروع', en: 'Total current E / R_eq = ∑ I_k' }, unit: '$\\text{mA}$' },
    ],
    examples: [
      {
        id: 'parallel-res-equal',
        pageRef: 'Ex. 2.1',
        title: { fr: 'Deux résistances égales (1 kΩ // 1 kΩ = 500 Ω)', ar: 'مقاومتان متساويتان على التوازي (1kΩ // 1kΩ = 500Ω)', en: 'Two Equal Resistors (1 kΩ // 1 kΩ = 500 Ω)' },
        summary: {
          fr: 'Deux chemins identiques de $1\\,\\text{k}\\Omega$ divisent la résistance par deux ($R_{eq} = 500\\,\\Omega$) et doublent le courant total, qui atteint $20\\,\\text{mA}$.',
          ar: 'مساران متماثلان بـ 1 kΩ يُنصّفان المقاومة الكلية إلى R_eq = 500 Ω ويضاعفان التيار الإجمالي إلى 20 mA.',
          en: 'Two identical 1 kΩ paths cut resistance in half (R_eq = 500 Ω) and double total current to 20 mA.',
        },
        howItWorks: {
          fr: '1. **Câblage.** $R_1$ ($1\\,\\text{k}\\Omega$) et $R_2$ ($1\\,\\text{k}\\Omega$) sont toutes deux branchées directement entre $+10\\,\\text{V}$ et $0\\,\\text{V}$.\n2. **Courant par branche.** Chacune reçoit $10\\,\\text{V}$ et laisse passer $\\dfrac{10\\,\\text{V}}{1\\,\\text{k}\\Omega} = 10{,}0\\,\\text{mA}$.\n3. **Courant total.** La pile alimente les deux chemins à la fois : $20{,}0\\,\\text{mA}$ au total.\n4. **Résistance équivalente.** Pour la pile, le circuit équivaut à une seule résistance : $R_{eq} = \\dfrac{10\\,\\text{V}}{20\\,\\text{mA}} = 500\\,\\Omega = R/2$ !',
          ar: 'تُوصَل R₁ (1 kΩ) وR₂ (1 kΩ) كلتاهما مباشرةً بين +10 V و0 V. وبما أن كل مقاومة ترى 10 V كاملة، يمر عبر كل واحدة 10 V / 1 kΩ = 10.0 mA. ولأن البطارية تغذي المسارين معاً، تدفع 20.0 mA إجمالاً — أي ما يكافئ تماماً مقاومة واحدة R_eq = 10 V / 20 mA = 500 Ω = R / 2.',
          en: 'Both R₁ (1 kΩ) and R₂ (1 kΩ) sit straight across +10 V and 0 V. Each branch receives the full 10 V and passes 10 V / 1 kΩ = 10.0 mA. Since the battery feeds both paths simultaneously, it supplies 20.0 mA in total — behaving identically to a single resistor R_eq = 10 V / 20 mA = 500 Ω = R / 2.',
        },
        components: ['10V', 'R₁ 1kΩ', 'R₂ 1kΩ', 'R_eq 500Ω'],
      },
      {
        id: 'parallel-res-unequal',
        pageRef: 'Ex. 2.2',
        title: { fr: 'Produit sur somme (1 kΩ // 4 kΩ = 800 Ω)', ar: 'الضرب على الجمع (1kΩ // 4kΩ = 800Ω)', en: 'Product-over-Sum (1 kΩ // 4 kΩ = 800 Ω)' },
        summary: {
          fr: 'Vérifiez que $1\\,\\text{k}\\Omega \\parallel 4\\,\\text{k}\\Omega$ donne $800\\,\\Omega$ ($< 1\\,\\text{k}\\Omega$), et que le chemin le plus faible ($1\\,\\text{k}\\Omega$) absorbe 4 fois plus de courant.',
          ar: 'تأكّد من أن 1 kΩ // 4 kΩ تعطي 800 Ω (< 1 kΩ)، وأن المسار الأسهل (1 kΩ) يسحب ٤ أضعاف التيار.',
          en: 'See how 1 kΩ // 4 kΩ yields 800 Ω (< 1 kΩ) while the smaller 1 kΩ path carries 4× as much current.',
        },
        howItWorks: {
          fr: 'Avec $R_1 = 1\\,\\text{k}\\Omega$ et $R_2 = 4\\,\\text{k}\\Omega$ sous $10\\,\\text{V}$ :\n\n1. **Produit sur somme** : $R_{eq} = \\dfrac{1000 \\times 4000}{1000 + 4000} = 800\\,\\Omega$, bien plus petit que la branche la plus faible ($1\\,\\text{k}\\Omega$).\n2. **Courants** : $R_1$ laisse passer $I_1 = 10\\,\\text{mA}$, tandis que $R_2$, quatre fois plus grande, ne laisse passer que $I_2 = 2{,}5\\,\\text{mA}$.\n3. **Vérification** : $I_{tot} = 12{,}5\\,\\text{mA} = \\dfrac{10\\,\\text{V}}{800\\,\\Omega}$.',
          ar: 'مع R₁ = 1 kΩ وR₂ = 4 kΩ تحت 10 V، تعطي قاعدة «الضرب على الجمع» R_eq = (1000 × 4000) / (1000 + 4000) = 800 Ω، وهي أصغر فعلاً من أضعف فرع (1 kΩ). يمرر الفرع R₁ تياراً قدره I₁ = 10 mA، بينما لا يمرر R₂ الأكبر بأربع مرات سوى I₂ = 2.5 mA، بمجموع I_tot = 12.5 mA = 10 V / 800 Ω.',
          en: 'With R₁ = 1 kΩ and R₂ = 4 kΩ across 10 V, Product-over-Sum gives R_eq = (1000 × 4000) / (1000 + 4000) = 800 Ω — strictly smaller than the 1 kΩ branch. R₁ passes I₁ = 10 mA while 4× larger R₂ passes only I₂ = 2.5 mA, adding up to I_tot = 12.5 mA = 10 V / 800 Ω.',
        },
        components: ['10V', '1kΩ', '4kΩ', 'R_eq 800Ω'],
      },
      {
        id: 'parallel-res-3branch',
        pageRef: 'Ex. 2.3',
        title: { fr: 'Réduction à 3 branches (1 kΩ // 2 kΩ // 2 kΩ = 500 Ω)', ar: 'اختزال 3 مقاومات على التوازي (1kΩ // 2kΩ // 2kΩ = 500Ω)', en: '3-Branch Reduction (1 kΩ // 2 kΩ // 2 kΩ = 500 Ω)' },
        summary: {
          fr: 'Regroupez d’abord $2\\,\\text{k}\\Omega \\parallel 2\\,\\text{k}\\Omega = 1\\,\\text{k}\\Omega$, puis $1\\,\\text{k}\\Omega \\parallel 1\\,\\text{k}\\Omega = 500\\,\\Omega$ : la méthode de calcul mental des électroniciens !',
          ar: 'اجمع أولاً 2 kΩ // 2 kΩ = 1 kΩ، ثم احسب 1 kΩ // 1 kΩ = 500 Ω — طريقة الحساب الذهني المفضلة لدى مهندسي الإلكترونيات.',
          en: 'First combine 2 kΩ // 2 kΩ = 1 kΩ, then take 1 kΩ // 1 kΩ = 500 Ω — a quick mental shortcut used by engineers.',
        },
        howItWorks: {
          fr: 'Pour calculer de tête trois branches en parallèle ($1\\,\\text{k}\\Omega \\parallel 2\\,\\text{k}\\Omega \\parallel 2\\,\\text{k}\\Omega$) sous $12\\,\\text{V}$, on les **regroupe par paires** :\n\n1. $R_2 \\parallel R_3 = 2\\,\\text{k}\\Omega \\parallel 2\\,\\text{k}\\Omega = 1\\,\\text{k}\\Omega$ ;\n2. il reste $R_1$ ($1\\,\\text{k}\\Omega$) en parallèle avec $1\\,\\text{k}\\Omega$, d’où $R_{eq} = 500\\,\\Omega$ ;\n3. courant total : $I_{tot} = \\dfrac{12\\,\\text{V}}{500\\,\\Omega} = 24{,}0\\,\\text{mA}$, soit $12 + 6 + 6\\,\\text{mA}$.',
          ar: 'لحساب ثلاثة فروع متوازية (1 kΩ // 2 kΩ // 2 kΩ) ذهنياً تحت 12 V، ابدأ بتجميعها على أزواج. أولاً: R₂ // R₃ = 2 kΩ // 2 kΩ = 1 kΩ. وبعدها تبقى R₁ (1 kΩ) على التوازي مع 1 kΩ، فيعطي ذلك فوراً R_eq = 500 Ω وتياراً إجمالياً I_tot = 12 V / 500 Ω = 24.0 mA (12 mA + 6 mA + 6 mA).',
          en: 'To work out three parallel branches (1 kΩ // 2 kΩ // 2 kΩ) at 12 V in your head, group them in pairs. Start with R₂ // R₃ = 2 kΩ // 2 kΩ = 1 kΩ. That leaves R₁ (1 kΩ) in parallel with 1 kΩ, which immediately gives R_eq = 500 Ω and a total current of I_tot = 12 V / 500 Ω = 24.0 mA (12 mA + 6 mA + 6 mA).',
        },
        components: ['12V', '1kΩ', '2kΩ', '2kΩ'],
      },
    ],
    prediction: {
      question: {
        fr: 'Une résistance $R_1 = 100\\,\\Omega$ est déjà branchée sur une batterie. Vous branchez $R_2 = 10\\,\\text{k}\\Omega$ (très grande !) EN PARALLÈLE avec $R_1$. Que devient $R_{eq}$ ?',
        ar: 'لديك مقاومة R₁ = 100Ω، ثم ربطت معها على التوازي مقاومة كبيرة جداً R₂ = 10kΩ. كيف تتغير المقاومة المكافئة R_eq؟',
        en: 'You already have R₁ = 100 Ω across a battery, and you connect a huge R₂ = 10 kΩ IN PARALLEL. What happens to R_eq?',
      },
      options: [
        { fr: 'Elle descend légèrement sous $100\\,\\Omega$ ($\\approx 99\\,\\Omega$)', ar: 'تنخفض قليلاً تحت 100Ω (نحو 99Ω)', en: 'It drops slightly below 100 Ω (≈ 99 Ω)' },
        { fr: 'Elle monte à $10\\,100\\,\\Omega$', ar: 'ترتفع إلى 10,100Ω', en: 'It jumps to 10,100 Ω' },
        { fr: 'Elle vaut la moyenne ($\\approx 5\\,050\\,\\Omega$)', ar: 'تساوي المتوسط (~5,050Ω)', en: 'It equals the average (~5,050 Ω)' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : elle descend légèrement sous $100\\,\\Omega$.** En parallèle, ajouter un chemin (même étroit, comme $10\\,\\text{k}\\Omega$) ne peut **que diminuer** la résistance totale :\n$$R_{eq} = \\dfrac{100 \\times 10\\,000}{10\\,100} \\approx 99{,}0\\,\\Omega < 100\\,\\Omega$$',
        ar: 'في التوصيل على التوازي، إضافة أي مسار جديد — مهما كان ضيقاً مثل 10 kΩ — لا يمكن إلا أن يقلّل المقاومة الكلية: (100 × 10000) / 10100 ≈ 99.0 Ω < 100 Ω.',
        en: 'In parallel, opening any extra path — even a narrow 10 kΩ branch — can only lower total resistance: (100 × 10000) / 10100 ≈ 99.0 Ω < 100 Ω.',
      },
    },
    teacherNote: {
      fr: '**Réflexe de contrôle à installer : « $R_{eq} < \\min(R_i)$ ».** Neuf erreurs de calcul sur dix disparaissent dès que l’on vérifie que le résultat est plus petit que la plus petite résistance.',
      ar: 'رسّخ لدى الطلاب عادة التحقق السريع «R_eq < أصغر R_i»، فهي كفيلة بكشف تسعة أعشار أخطاء الحساب في التوازي بمجرد مقارنة الناتج بأصغر مقاومة.',
      en: 'Build the habit of checking “R_eq < min(R_i)” — nine out of ten parallel math mistakes vanish the instant learners compare their answer to the smallest resistor.',
    },
  },
  {
    id: 3,
    slug: 'kvl-closed-loop',
    pageRef: 'Ch. 3 · KVL',
    title: {
      fr: 'La loi des mailles (KVL) : un bilan d’altitude',
      ar: 'قانون كيرشوف للحلقات (KVL): ميزان الارتفاع',
      en: 'Kirchhoff’s Voltage Law (KVL): The Loop Balance',
    },
    subtitle: {
      fr: 'Sur n’importe quel parcours fermé, **tout ce que la pile fait monter en tension doit être redescendu exactement** par les dipôles.',
      ar: 'في أي مسار مغلق، كل جهد ترفعه البطارية لا بد أن تستهلكه العناصر خطوةً بخطوة حتى العودة إلى الصفر.',
      en: 'Around any closed loop, every volt lifted by the battery must be stepped back down by the components to zero.',
    },
    analogyTitle: {
      fr: 'La randonnée en boucle fermée',
      ar: 'رحلة دائرية في الجبل',
      en: 'The Closed-Loop Mountain Hike',
    },
    analogyText: {
      fr: 'Une pompe (la pile) hisse l’eau à $9$ mètres d’altitude. L’eau dévale ensuite deux cascades $R_1$ et $R_2$ avant de revenir au bassin, à $0\\,\\text{m}$.\n\nLa somme des deux chutes vaut **obligatoirement** $9\\,\\text{m}$, même si $R_1$ est deux fois plus grande que $R_2$.',
      ar: 'ترفع المضخة (البطارية) الماء إلى ارتفاع 9 أمتار. وحين ينحدر الماء عبر شلالين R₁ وR₂ ليعود إلى الحوض عند 0 m، فلا بد أن يساوي مجموع الهبوطين 9 أمتار بالضبط — حتى لو كانت R₁ أكبر من R₂ بمرتين.',
      en: 'A water pump (the battery) lifts water 9 meters up. If that water tumbles down two waterfalls R₁ and R₂ before returning to the 0 m basin, the two drops must add up to 9 meters — even if R₁ is twice as big as R₂.',
    },
    theory: [
      {
        fr: '### Convention de signes dans une maille\nOn choisit un **sens de parcours**, puis on additionne les tensions **algébriquement** :\n\n- $+E$ pour une source traversée du $-$ vers le $+$ ;\n- $-U$ pour un récepteur traversé dans le sens du courant.\n\n[Schéma à insérer : maille rectangulaire avec une pile $E$ (borne $+$ en haut) et deux résistances $R_1$, $R_2$ en série ; sens de parcours horaire indiqué par une flèche courbe au centre ; courant $I$ fléché dans le sens horaire ; tensions $U_1$ et $U_2$ fléchées en convention récepteur (flèche opposée au courant), $E$ fléchée en convention générateur.]',
        ar: 'قاعدة الإشارات داخل الحلقة — نختار اتجاهاً للدوران ونجمع الجهود جبرياً: نكتب +E للمصدر عند عبوره من − إلى +، ونكتب −U للمقاومة عند عبورها في اتجاه التيار.',
        en: 'Loop sign convention — pick a direction around the loop and add voltages algebraically. Count +E when crossing a source from − to +, and −U across a resistor along the current.',
      },
      {
        fr: '### Un bilan toujours nul\nLa somme totale des tensions le long d’une maille vaut toujours zéro :\n$$\\sum U_{maille} = 0 \\quad \\Leftrightarrow \\quad E = U_1 + U_2 \\ (+ U_3)$$\nC’est la traduction directe de la **conservation de l’énergie**.',
        ar: 'توازن يساوي الصفر — المجموع الكلي حول الحلقة المغلقة يساوي دائماً صفراً: ∑ U_maille = 0، أي E = U₁ + U₂ (+ U₃). وهذه صورة مباشرة لقانون حفظ الطاقة.',
        en: 'Zero net sum around the loop — the total always comes out to zero: ∑ U_loop = 0, or E = U₁ + U₂ (+ U₃). That is conservation of energy written in circuit form.',
      },
      {
        fr: '### Réflexe de terrain\nDans une boucle série, le courant est **identique partout** : la plus grande résistance reçoit donc toujours la plus grande part de la tension.',
        ar: 'قاعدة سريعة — في الحلقة المتوالية يمر التيار نفسه في كل عنصر، ولذلك تحصل المقاومة الأكبر دائماً على الحصة الأكبر من الجهد.',
        en: 'Quick bench rule — around a single series loop, current is identical everywhere, so the largest resistor always claims the largest share of the voltage.',
      },
    ],
    formula: '$\\sum U_{maille} = E - U_1 - U_2 = 0 \\ \\Rightarrow \\ U_2 = E \\cdot \\dfrac{R_2}{R_1 + R_2}$',
    formulaVars: [
      { symbol: '$E$', meaning: { fr: 'Force électromotrice (pile)', ar: 'القوة الدافعة للبطارية', en: 'Supply EMF' }, unit: '$\\text{V}$' },
      { symbol: '$U_1,\\ U_2$', meaning: { fr: 'Chutes de tension aux bornes', ar: 'هبوط الجهد على المقاومات', en: 'Component drops' }, unit: '$\\text{V}$' },
      { symbol: '$I$', meaning: { fr: 'Courant unique de la maille', ar: 'التيار الوحيد في الحلقة', en: 'Shared loop current' }, unit: '$\\text{mA}$' },
    ],
    examples: [
      {
        id: 'kvl-2r-loop',
        pageRef: 'Ex. 3.1',
        title: { fr: 'Maille simple à 2 résistances', ar: 'حلقة بسيطة بمقاومتين', en: 'Basic 2-Resistor Loop' },
        summary: {
          fr: 'Pile de $9\\,\\text{V}$ avec $R_1 = 1\\,\\text{k}\\Omega$ et $R_2 = 2\\,\\text{k}\\Omega$ : observez $V_A = 6{,}00\\,\\text{V}$ et $\\sum U = 0{,}00\\,\\text{V}$.',
          ar: 'بطارية 9 V مع R₁ = 1 kΩ وR₂ = 2 kΩ — راقب استقرار V_A = 6.00 V وتحقق ∑U = 0.00 V.',
          en: 'A 9 V battery with R₁ = 1 kΩ and R₂ = 2 kΩ — observe V_A = 6.00 V and verify ∑U = 0.00 V.',
        },
        howItWorks: {
          fr: '1. **Le trajet.** Le courant quitte la borne $+$ de $E_1$, traverse $R_1$, passe par le nœud intermédiaire A, traverse $R_2$ et rejoint la masse ($0\\,\\text{V}$).\n2. **Un seul courant.** Il n’existe qu’un seul chemin fermé : le même courant $I = \\dfrac{E_1}{R_1 + R_2}$ parcourt les deux résistances.\n3. **Première chute.** $R_1$ provoque $U_1 = I \\cdot R_1$ : le potentiel passe de $9\\,\\text{V}$ à $V_A$.\n4. **Seconde chute.** $R_2$ consomme exactement le reste, $U_2 = V_A = I \\cdot R_2$, jusqu’à $0\\,\\text{V}$.\n\nOn vérifie bien : $E_1 - U_1 - U_2 = 0$.',
          ar: 'يغادر التيار القطب الموجب للمصدر E₁، ويعبر المقاومة R₁ أولاً ثم يمر بالعقدة الوسطى A قبل أن يكمل عبر R₂ نحو الأرضي 0 V. ولأن المسار المغلق وحيد، يسري التيار نفسه I = E₁ / (R₁ + R₂) في المقاومتين. تستهلك R₁ الهبوط الأول U₁ = I·R₁ (من 9 V نزولاً إلى V_A)، ثم تستهلك R₂ الباقي تماماً U₂ = V_A = I·R₂ وصولاً إلى 0 V، مما يضمن E₁ − U₁ − U₂ = 0.',
          en: 'Current leaves the + terminal of E₁, passes through R₁ into midpoint node A, and continues through R₂ down to 0 V ground. With only one closed path, the same current I = E₁ / (R₁ + R₂) flows through both resistors. R₁ creates the first drop U₁ = I·R₁ (from 9 V down to V_A), and R₂ takes the exact remainder U₂ = V_A = I·R₂ down to 0 V, keeping E₁ − U₁ − U₂ = 0.',
        },
        components: ['9V', '1kΩ', '2kΩ'],
      },
      {
        id: 'kvl-3r-loop',
        pageRef: 'Ex. 3.2',
        title: { fr: 'Chaîne série à 3 potentiels', ar: 'سلسلة من 3 مقاومات', en: '3-Resistor Voltage Ladder' },
        summary: {
          fr: 'Trois chutes $U_1 + U_2 + U_3$ ramènent progressivement le potentiel de $V_+$ jusqu’à $0\\,\\text{V}$.',
          ar: 'ثلاثة هبوطات متتالية U₁ + U₂ + U₃ تعيد الجهد تدريجياً من +V نزولاً إلى 0 V.',
          en: 'Three step-down drops U₁ + U₂ + U₃ bringing V+ steadily down to 0 V.',
        },
        howItWorks: {
          fr: 'Les trois résistances $R_1$, $R_2$ et $R_3$ forment un **escalier de tension** entre $E_1$ et la masse.\n\n1. Courant unique : $I = \\dfrac{E_1}{R_1 + R_2 + R_3}$.\n2. Après $R_1$, le nœud A descend à $V_A = E_1 - U_1$.\n3. Après $R_2$, le nœud B tombe à $V_B = V_A - U_2 = U_3$.\n4. Enfin, $R_3$ ramène le potentiel à $0\\,\\text{V}$.\n\n**À retenir** : plus une résistance est grande, plus sa « marche » de tension est haute.',
          ar: 'تشكّل المقاومات الثلاث R₁ وR₂ وR₃ سلّماً للجهد بين E₁ والأرضي، ويكون التيار الموحّد I = E₁ / (R₁ + R₂ + R₃). بعد R₁ يهبط جهد العقدة A إلى V_A = E₁ − U₁، وبعد R₂ ينزل جهد العقدة B إلى V_B = V_A − U₂ = U₃، وأخيراً تعيد R₃ الجهد إلى 0 V. وكلما كبرت المقاومة زاد ارتفاع درجتها في الهبوط.',
          en: 'Resistors R₁, R₂, and R₃ form a voltage staircase from E₁ down to ground, carrying a single current I = E₁ / (R₁ + R₂ + R₃). After R₁, Node A steps down to V_A = E₁ − U₁. After R₂, Node B drops to V_B = V_A − U₂ = U₃, and R₃ finishes the descent to 0 V — the bigger the resistor, the taller its voltage step.',
        },
        components: ['12V', '1kΩ', '2kΩ', '1.5kΩ'],
      },
    ],
    prediction: {
      question: {
        fr: 'Avec $E = 9\\,\\text{V}$, $R_1 = 1\\,\\text{k}\\Omega$ et $R_2 = 2\\,\\text{k}\\Omega$ en série, que mesure le voltmètre entre le nœud central A et la masse ?',
        ar: 'إذا كانت E = 9V و R₁ = 1kΩ و R₂ = 2kΩ على التوالي، فماذا يقيس الفولتميتر على النقطة الوسطى A؟',
        en: 'If E = 9 V, R₁ = 1 kΩ and R₂ = 2 kΩ in series, what does a voltmeter read from center node A to GND?',
      },
      options: [
        { fr: '$6{,}00\\,\\text{V}$ ($R_2$ représente $2/3$ de la résistance totale)', ar: '6.00V لأن R₂ تمثّل ثلثي المقاومة الكلية', en: '6.00 V (R₂ is 2/3 of total loop resistance)' },
        { fr: '$4{,}50\\,\\text{V}$ (la tension de la pile se partage toujours en deux parts égales)', ar: '4.50V لأن الجهد ينقسم دائماً بالتساوي', en: '4.50 V (voltage always splits 50/50)' },
        { fr: '$3{,}00\\,\\text{V}$ (car $R_1$ laisse passer moins de courant)', ar: '3.00V لأن R₁ أكبر قرب البطارية', en: '3.00 V (since R₁ is closer to V+)' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : $6{,}00\\,\\text{V}$.**\n\n1. $I = \\dfrac{9\\,\\text{V}}{3\\,\\text{k}\\Omega} = 3\\,\\text{mA}$.\n2. $U_1 = 3\\,\\text{V}$ et $U_2 = 3\\,\\text{mA} \\times 2\\,\\text{k}\\Omega = 6{,}00\\,\\text{V}$.\n3. Vérification par la loi des mailles : $9 - 3 - 6 = 0\\,\\text{V}$ !',
        ar: 'التيار I = 9 V / 3 kΩ = 3 mA، ومنه U₁ = 3 V وU₂ = 3 mA × 2 kΩ = 6.00 V. وبالعودة إلى قانون الحلقات: 9 − 3 − 6 = 0 V.',
        en: 'First find current: I = 9 V / 3 kΩ = 3 mA. That gives U₁ = 3 V and U₂ = 3 mA × 2 kΩ = 6.00 V. KVL checks out: 9 − 3 − 6 = 0 V.',
      },
    },
    teacherNote: {
      fr: '**À faire remarquer.** Inverser l’ordre des résistances ($R_1$ puis $R_2$, ou $R_2$ puis $R_1$) **modifie le potentiel** $V_A$. En revanche, cela ne change **ni le courant** $I$, **ni la loi** $\\sum U = 0$.',
      ar: 'نبّه المتعلّمين إلى أن عكس ترتيب المقاومتين (R₁ ثم R₂ أو العكس) يغيّر جهد العقدة الوسطى V_A، لكنه لا يغيّر التيار الكلي I ولا قانون ∑U = 0.',
      en: 'Point out that swapping the order of R₁ and R₂ changes midpoint potential V_A, yet leaves both loop current I and ∑U = 0 untouched.',
    },
  },
  {
    id: 4,
    slug: 'loaded-voltage-divider',
    pageRef: 'Ch. 4 · Diviseur',
    title: {
      fr: 'Pont diviseur à vide et en charge (2 mailles)',
      ar: 'مقسّم الجهد: بين الفراغ والحمل (حلقتان)',
      en: 'Unloaded vs Loaded Voltage Divider',
    },
    subtitle: {
      fr: 'Pourquoi un diviseur prévu pour $4{,}5\\,\\text{V}$ s’effondre dès qu’on y branche une charge : l’effet combiné de la **loi des mailles** (KVL) et de la **loi des nœuds** (KCL).',
      ar: 'لماذا ينهار مقسّم الجهد المصمّم لإعطاء 4.5 V فور وصل حملٍ به؟ هنا يجتمع أثر قانون الحلقات (KVL) وقانون العقد (KCL).',
      en: 'Why a divider built for 4.5 V sags the instant you attach a load — a combined effect of KVL and KCL.',
    },
    analogyTitle: {
      fr: 'La dérivation sur un château d’eau',
      ar: 'تفريع أنبوب من خزان مرتفع',
      en: 'Tapping a Restricted Water Pipe',
    },
    analogyText: {
      fr: 'Si un robinet en aval, $R_L$, prélève de l’eau au nœud central, **tout ce débit supplémentaire doit traverser le tuyau étroit du haut**, $R_1$.\n\n- La perte de pression dans $R_1$ augmente ;\n- la pression de sortie $V_{out}$ s’effondre.',
      ar: 'إذا سحب صنبور إضافي R_L ماءً من العقدة الوسطى، يضطر هذا التدفق الإضافي كله إلى المرور عبر الأنبوب العلوي الضيق R₁. ونتيجةً لذلك يزداد فقد الضغط في R₁ ويهبط ضغط الخرج V_out بشدة.',
      en: 'When a downstream tap R_L pulls water from the midpoint node, all that extra flow still has to squeeze through the narrow top pipe R₁. Pressure loss across R₁ jumps, and the output pressure V_out collapses.',
    },
    theory: [
      {
        fr: '### Le diviseur à vide\nÀ vide ($I_L = 0$), la loi des mailles donne la formule classique :\n$$V_{out} = E \\cdot \\dfrac{R_2}{R_1 + R_2}$$\n**Attention** : cette formule suppose qu’**aucun courant** ne sort vers une charge !',
        ar: 'عند عدم وجود حمل (I_L = 0)، يعطي قانون الحلقات الصيغة الشهيرة V_out = E · R₂ / (R₁ + R₂). لكن انتبه: تفترض هذه الصيغة أنه لا يوجد أي تيار يخرج نحو حمل.',
        en: 'Unloaded (I_L = 0), KVL gives the classic formula V_out = E · R₂ / (R₁ + R₂). Be careful though — that shortcut only works when zero current leaves to a load.',
      },
      {
        fr: '### Le diviseur en charge\nDès qu’une charge $R_L$ est branchée en parallèle sur $R_2$ :\n\n- la loi des nœuds impose $I_1 = I_2 + I_L$ ;\n- $R_2$ et $R_L$ forment une résistance équivalente $R_2 \\parallel R_L$, **plus petite** que $R_2$ seule.',
        ar: 'ما إن نوصل حملاً R_L على التوازي مع R₂، يفرض قانون العقد I₁ = I₂ + I_L. عندها تشكّل R₂ وR_L معاً مقاومة مكافئة R_eq = (R₂ // R_L) أصغر من R₂ وحدها.',
        en: 'Once a load R_L connects across R₂, KCL requires I₁ = I₂ + I_L. Together, R₂ and R_L now form a combined lower resistance R_eq = (R₂ // R_L) that is smaller than R₂ on its own.',
      },
      {
        fr: '### Règle de conception\nPour limiter la chute de tension à moins de $10\\,\\%$, on choisit $R_2 \\leq R_L / 10$ (règle du « courant de pont 10× »). Sinon, on intercale un **étage suiveur** à transistor ou à amplificateur opérationnel.',
        ar: 'قاعدة التصميم — لإبقاء الهبوط أقل من 10%، نختار R₂ ≤ R_L / 10 (قاعدة «تيار المقسّم ١٠ أضعاف»). وإلا نضع بينهما مرحلة عزل (Buffer) بترانزستور أو مضخم عمليات.',
        en: 'Design rule — to keep voltage sag under 10%, pick R₂ ≤ R_L / 10 (the “10× divider current” rule). Otherwise, insert a transistor or op-amp buffer stage in between.',
      },
    ],
    formula: '$V_{out} = E \\cdot \\dfrac{R_2 \\parallel R_L}{R_1 + (R_2 \\parallel R_L)} \\quad \\text{et} \\quad I_1 = I_2 + I_L$',
    formulaVars: [
      { symbol: '$R_2 \\parallel R_L$', meaning: { fr: 'Résistance équivalente abaissée', ar: 'المكافئة السفلية على التوازي', en: 'Parallel lower resistance' }, unit: '$\\Omega$' },
      { symbol: '$I_L$', meaning: { fr: 'Courant prélevé par la charge', ar: 'تيار الحمل المسحوب', en: 'Load current' }, unit: '$\\text{mA}$' },
      { symbol: '$V_{out}$', meaning: { fr: 'Tension réelle au nœud A', ar: 'الجهد الفعلي عند العقدة A', en: 'Loaded node voltage' }, unit: '$\\text{V}$' },
    ],
    examples: [
      {
        id: 'divider-loaded',
        pageRef: 'Ex. 4.1',
        title: { fr: 'Diviseur 10 kΩ chargé par 1 kΩ', ar: 'مقسّم 10kΩ محمّل بـ 1kΩ', en: '10 kΩ Divider Loaded by 1 kΩ' },
        summary: {
          fr: 'Passez de « À vide » ($5{,}00\\,\\text{V}$) à « En charge » et observez l’effondrement brutal du potentiel.',
          ar: 'بدّل من «دون حمل» (5.00 V) إلى «مع حمل» وراقب كيف ينهار الجهد فجأة عند المخرج.',
          en: 'Switch from “Unloaded” (5.00 V) to “Loaded” and watch the node voltage drop sharply.',
        },
        howItWorks: {
          fr: '### À vide\n$R_1$ et $R_2$ ($10\\,\\text{k}\\Omega$ chacune) ne laissent passer que $0{,}5\\,\\text{mA}$ et fixent $V_A = E_1/2 = 5{,}00\\,\\text{V}$.\n\n### En charge\n1. On branche $R_L = 1\\,\\text{k}\\Omega$ entre le nœud A et la masse : la loi des nœuds impose $I_1 = I_2 + I_L$.\n2. Le bloc inférieur tombe à $R_2 \\parallel R_L \\approx 909\\,\\Omega$, soit **dix fois moins** que $R_1$.\n3. Presque toute la tension ($9{,}17\\,\\text{V}$) chute dans $R_1$, et la sortie s’effondre à environ $0{,}83\\,\\text{V}$.',
          ar: 'عند الفراغ، لا تمرّر المقاومتان R₁ وR₂ (10 kΩ لكل منهما) سوى 0.5 mA وتثبّتان V_A عند E₁ / 2 = 5.00 V. لكن فور وصل الحمل R_L = 1 kΩ بين العقدة A والأرضي، يفرض قانون العقد I₁ = I₂ + I_L، فتهبط مقاومة الجزء السفلي إلى R₂ // R_L ≈ 909 Ω — أي أقل بعشر مرات من R₁! وهكذا تسحب R₁ معظم الجهد (9.17 V) وينهار المخرج إلى ~0.83 V.',
          en: 'Unloaded, R₁ and R₂ (10 kΩ each) pass just 0.5 mA and hold V_A at E₁ / 2 = 5.00 V. Once you wire R_L = 1 kΩ from Node A to ground, KCL forces I₁ = I₂ + I_L. The lower block falls to R₂ // R_L ≈ 909 Ω — ten times smaller than R₁ — so R₁ eats nearly all the supply (9.17 V) and V_out collapses to ~0.83 V.',
        },
        components: ['10V', '10kΩ', '10kΩ', 'R_L'],
      },
      {
        id: 'divider-stiff',
        pageRef: 'Ex. 4.2',
        title: { fr: 'Pont rigide (règle du 1/10)', ar: 'مقسّم صلب (قاعدة 10×)', en: 'Stiff Divider (10× Rule)' },
        summary: {
          fr: 'Avec $R_1 = R_2 = 220\\,\\Omega$ et $R_L = 2{,}2\\,\\text{k}\\Omega$, le pont ne fléchit presque plus.',
          ar: 'عند استخدام R₁ = R₂ = 220 Ω وحمل R_L = 2.2 kΩ، يكاد جهد المقسّم لا يتزحزح.',
          en: 'With R₁ = R₂ = 220 Ω feeding R_L = 2.2 kΩ, the divider barely sags at all.',
        },
        howItWorks: {
          fr: '1. **Un pont « gourmand ».** Le courant dans le pont ($\\dfrac{10\\,\\text{V}}{440\\,\\Omega} \\approx 22{,}7\\,\\text{mA}$) est volontairement environ **10 fois supérieur** à celui prélevé par $R_L = 2{,}2\\,\\text{k}\\Omega$ (environ $2\\,\\text{mA}$).\n2. **Effet sur le bloc inférieur.** $R_2 \\parallel R_L = 220 \\parallel 2200 = 200\\,\\Omega$, une valeur très proche de $220\\,\\Omega$.\n3. **Résultat.** $V_A$ ne recule que de $5{,}00\\,\\text{V}$ à $4{,}76\\,\\text{V}$.\n\n**Contrepartie** : une dissipation thermique plus élevée dans $R_1$ et $R_2$.',
          ar: 'هنا نصمّم التيار المار في المقسّم (10 V / 440 Ω ≈ 22.7 mA) ليكون أكبر بعمدٍ بنحو ١٠ أضعاف من تيار الحمل R_L = 2.2 kΩ (~2 mA). وبذلك تظل المكافئة R₂ // R_L = 220 // 2200 = 200 Ω قريبةً جداً من 220 Ω، فلا يتراجع جهد العقدة V_A إلا قليلاً من 5.00 V إلى 4.76 V — لكن مقابل تبديد حراري أعلى في R₁ وR₂.',
          en: 'Here the divider bleed current (10 V / 440 Ω ≈ 22.7 mA) is deliberately chosen ~10× larger than the ~2 mA drawn by R_L = 2.2 kΩ. As a result, R₂ // R_L = 220 // 2200 = 200 Ω stays very close to 220 Ω: V_A only dips from 5.00 V to 4.76 V, at the trade-off of higher heat dissipation in R₁ and R₂.',
        },
        components: ['10V', '220Ω', '220Ω', '2.2kΩ'],
      },
    ],
    prediction: {
      question: {
        fr: 'Un pont alimenté en $10\\,\\text{V}$, avec $R_1 = R_2 = 10\\,\\text{k}\\Omega$, fournit $5{,}00\\,\\text{V}$ à vide. On y branche une charge $R_L = 1\\,\\text{k}\\Omega$ : quelle tension reste-t-il, approximativement ?',
        ar: 'مقسّم 10V بمقاومتين 10kΩ يعطي 5V دون حمل. إذا وصلنا به حملاً 1kΩ، كم سيبقى من الجهد تقريباً؟',
        en: 'A 10 V divider (10 kΩ / 10 kΩ) outputs 5.0 V unloaded. You attach a 1 kΩ load. Roughly what voltage remains?',
      },
      options: [
        { fr: 'Environ $0{,}83\\,\\text{V}$ (l’association $10\\,\\text{k}\\Omega \\parallel 1\\,\\text{k}\\Omega$ vaut $\\approx 0{,}91\\,\\text{k}\\Omega$)', ar: 'حوالي 0.83V لأن التوازي يجعل الأسفل ≈ 0.91kΩ', en: 'About 0.83 V (10 kΩ // 1 kΩ is only ~0.91 kΩ)' },
        { fr: 'Toujours $5{,}00\\,\\text{V}$, car les résistances du pont n’ont pas changé', ar: 'يبقى 5.00V لأن مقاومتي المقسّم لم تتغيرا', en: 'Still 5.00 V because R₁ and R₂ didn’t change' },
        { fr: '$9{,}10\\,\\text{V}$, car le courant total a augmenté', ar: '9.10V لأن التيار الكلي ازداد', en: '9.10 V because total current increased' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : environ $0{,}83\\,\\text{V}$.**\n\n1. $10\\,\\text{k}\\Omega$ en parallèle avec $1\\,\\text{k}\\Omega$ donne $909\\,\\Omega$.\n2. Le diviseur devient : $\\dfrac{0{,}91}{10{,}91} \\approx 8{,}3\\,\\%$.\n3. Soit $10\\,\\text{V} \\times 8{,}3\\,\\% \\approx 0{,}83\\,\\text{V}$ !',
        ar: 'تنخفض مقاومة 10 kΩ على التوازي مع 1 kΩ إلى 909 Ω. وبمقارنتها مع R₁ = 10 kΩ تصبح النسبة 0.91 / 10.91 ≈ 8.3% فقط، أي نحو 0.83 V.',
        en: 'Putting 10 kΩ in parallel with 1 kΩ pulls the lower leg down to 909 Ω. Against R₁ = 10 kΩ, only 0.91 / 10.91 ≈ 8.3% remains — about 0.83 V.',
      },
    },
    teacherNote: {
      fr: '**Démonstration parlante.** C’est exactement pour cette raison qu’on n’alimente **jamais** un moteur ou un Arduino $5\\,\\text{V}$ à partir d’une batterie $12\\,\\text{V}$ avec un simple pont diviseur.',
      ar: 'مثال واقعي ممتاز: لهذا السبب تحديداً لا نغذّي أبداً محركاً أو لوحة أردوينو 5 V من بطارية 12 V باستخدام مقسّم جهد بسيط.',
      en: 'A memorable real-world lesson — this is the exact reason you never power a motor or 5 V Arduino off a 12 V battery with a plain resistor divider.',
    },
  },
  {
    id: 5,
    slug: 'dual-sources-kvl',
    pageRef: 'Ch. 5 · Signes',
    title: {
      fr: 'Sens des flèches : deux sources dans une maille',
      ar: 'إشارات الجهد ومصدران في حلقة واحدة',
      en: 'Loop Sign Convention & Dual Sources',
    },
    subtitle: {
      fr: 'Quand deux générateurs **s’entraident ou s’opposent** dans la même boucle : maîtriser la somme algébrique sans jamais se tromper de signe.',
      ar: 'عندما يتعاون مصدران أو يتعاكسان في الحلقة نفسها، تعلّم كيف تجمع الجهود جبرياً من دون أي التباس في الإشارات.',
      en: 'When two voltage sources help or fight each other inside the same loop, learn how to add their voltages algebraically without ever mixing up a sign.',
    },
    analogyTitle: {
      fr: 'Deux cyclistes sur une piste fermée',
      ar: 'مضختان في أنبوب مغلق واحد',
      en: 'Two Pumps Facing Off in One Pipe',
    },
    analogyText: {
      fr: '- Si deux pompes poussent **dans le même sens**, leurs hauteurs s’additionnent : $E_1 + E_2$.\n- Si elles **se font face**, c’est la différence $E_1 - E_2$ qui décide à la fois de la **valeur** et du **sens réel** de circulation !',
      ar: 'إذا دفعت مضختان الماء في الاتجاه نفسه، فإن ضغطيهما يجتمعان معاً (E₁ + E₂). أما إذا تقابلتا وجهاً لوجه، فإن الفرق بينهما (E₁ − E₂) هو الذي يحدّد مقدار التدفق واتجاهه الحقيقي في الدارة.',
      en: 'If two pumps push water the same way, their pressures add together (E₁ + E₂). When they push head-to-head against each other, the difference (E₁ − E₂) decides both how strong the flow is and which way it actually moves.',
    },
    theory: [
      {
        fr: '### Une méthode infaillible\n1. Choisissez un sens de parcours **arbitraire** (par exemple le sens horaire).\n2. Pile traversée du $-$ vers le $+$ : comptez $+E$.\n3. Pile traversée du $+$ vers le $-$ : comptez $-E$.',
        ar: 'طريقة مضمونة للحل — اختر اتجاه دوران افتراضياً حول الحلقة، مثل اتجاه عقارب الساعة. كلما عبرت بطاريةً من القطب السالب (−) إلى الموجب (+) أضف +E، وإذا عبرتها من الموجب (+) إلى السالب (−) فاطرح −E.',
        en: 'A foolproof sign rule — pick any walking direction around the loop, such as clockwise. Whenever you step through a battery from − to +, count +E; whenever you cross from + to −, count −E.',
      },
      {
        fr: '### Un courant négatif n’est pas une erreur\nSi votre calcul donne un courant $I$ **négatif**, inutile de tout recommencer ! Cela signifie simplement que le courant réel circule **en sens inverse** de la flèche choisie au départ.',
        ar: 'إذا ظهر معك التيار I بإشارة سالبة، فلا داعي لإعادة الحساب أبداً — تعني الإشارة السالبة ببساطة أن التيار الحقيقي يجري عكس السهم الذي افترضته في البداية.',
        en: 'If your math yields a negative current I, there is no need to start over — a minus sign simply tells you that real current flows opposite to the arrow you guessed at the beginning.',
      },
      {
        fr: '### Application réelle\nUn chargeur de $14{,}2\\,\\text{V}$ branché **en opposition** sur une batterie de $12\\,\\text{V}$ impose un courant de recharge :\n$$I = \\dfrac{14{,}2 - 12}{R}$$',
        ar: 'تطبيق عملي — عند توصيل شاحن بجهد 14.2 V في حالة تعاكس مع بطارية 12 V، يدفع الشاحن تيار إعادة الشحن داخل البطارية بمقدار I = (14.2 − 12) / R.',
        en: 'Real-world example — connecting a 14.2 V charger opposing a 12 V battery forces a charging current I = (14.2 − 12) / R back into the battery.',
      },
    ],
    formula: '$+E_1 - I R_1 - I R_2 \\pm E_2 = 0 \\ \\Rightarrow \\ I = \\dfrac{E_1 \\pm E_2}{R_1 + R_2}$',
    formulaVars: [
      { symbol: '$E_1,\\ E_2$', meaning: { fr: 'Deux sources dans la maille', ar: 'مصدران داخل الحلقة', en: 'Two loop EMF sources' }, unit: '$\\text{V}$' },
      { symbol: '$\\pm E_2$', meaning: { fr: '$+E_2$ en série additive, $-E_2$ en opposition', ar: '+E₂ عند التتالي المتعاون، و−E₂ عند التعاكس', en: '+E₂ when aiding, −E₂ when opposing' }, unit: '$\\text{V}$' },
      { symbol: '$I$', meaning: { fr: 'Courant algébrique (signé)', ar: 'التيار الجبري مع إشارته', en: 'Signed algebraic loop current' }, unit: '$\\text{mA}$' },
    ],
    examples: [
      {
        id: 'dual-opposing',
        pageRef: 'Ex. 5.1',
        title: { fr: 'Batterie en charge (opposition)', ar: 'شحن بطارية (مصدران متعاكسان)', en: 'Battery Charging (Opposing Sources)' },
        summary: {
          fr: '$E_1 = 12\\,\\text{V}$ s’oppose à $E_2$ : montez $E_2$ au-dessus de $E_1$ pour voir le courant s’inverser en direct.',
          ar: 'يتقابل E₁ = 12 V مع E₂ وجهاً لوجه: ارفع E₂ فوق E₁ لتشاهد انعكاس اتجاه التيار وإشارته فوراً.',
          en: 'E₁ = 12 V pushes against E₂: slide E₂ above E₁ and watch the current arrow reverse live.',
        },
        howItWorks: {
          fr: '1. **Montage.** Les bornes positives de $E_1$ et $E_2$ se font face, à travers les résistances $R_1$ et $R_2$ en série.\n2. **Tension motrice nette.** Elle vaut $\\Delta E = E_1 - E_2$.\n3. **Si $E_1 > E_2$** : $E_1$ fait entrer un courant positif par la borne $+$ de $E_2$, ce qui la **recharge**.\n4. **Si $E_2 > E_1$** : $\\Delta E$ devient négatif et le courant **s’inverse** aussitôt, circulant de $E_2$ vers $E_1$.',
          ar: 'يتواجه القطبان الموجبان للمصدرين E₁ وE₂ عبر المقاومتين المتتاليتين R₁ وR₂، فتصبح القوة المحركة الصافية في الحلقة هي الفرق ΔE = E₁ − E₂. طالما أن E₁ > E₂، يدفع E₁ تياراً موجباً نحو القطب الموجب لـ E₂ (كما في شحن البطارية). وعندما يرتفع E₂ فوق E₁ تصبح ΔE سالبة فينعكس اتجاه التيار فوراً ليتدفق من E₂ نحو E₁.',
          en: 'Both positive terminals of E₁ and E₂ face each other through series resistors R₁ and R₂, making the net driving voltage ΔE = E₁ − E₂. As long as E₁ > E₂, E₁ pushes positive current into E₂’s + terminal, charging it. As soon as E₂ rises above E₁, ΔE flips negative and current reverses immediately from E₂ back toward E₁.',
        },
        components: ['E₁', 'E₂', '470Ω', '470Ω'],
      },
      {
        id: 'dual-aiding',
        pageRef: 'Ex. 5.2',
        title: { fr: 'Piles en série additive (+)', ar: 'بطاريتان متعاضدتان على التوالي (+)', en: 'Aiding Cells in Series (+)' },
        summary: {
          fr: 'Les deux tensions s’additionnent ($E_1 + E_2$), car elles agissent dans le même sens autour de la maille.',
          ar: 'تتجمع قوتَا المصدرين (E₁ + E₂) في الاتجاه نفسه حول الحلقة لزيادة التيار.',
          en: 'Both EMFs push the same way around the loop, adding directly (E₁ + E₂) to boost current.',
        },
        howItWorks: {
          fr: 'Ici, $E_2$ est orientée dans le même sens horaire que $E_1$ (du $-$ vers le $+$).\n\n- En parcourant la maille, les deux sources **additionnent leurs efforts** : $E_{tot} = E_1 + E_2$.\n- Le courant vaut donc $I = \\dfrac{E_1 + E_2}{R_1 + R_2}$.\n\nC’est exactement le principe de la lampe torche, où l’on place deux piles bout à bout pour additionner leurs tensions.',
          ar: 'في هذا التوصيل يتجه المصدر E₂ في المسار نفسه مع عقارب الساعة مثل E₁ (من السالب إلى الموجب). وعند تتبع الحلقة يجمع المصدران جهديهما معاً ليصبح المجموع E_tot = E₁ + E₂، فيسري تيار قدره (E₁ + E₂) / (R₁ + R₂)، تماماً مثل وضع بطاريتين متتاليتين داخل مصباح يدوي.',
          en: 'Here E₂ points in the exact same clockwise direction (− to +) as E₁. Walking around the loop adds both sources together to give E_tot = E₁ + E₂, driving I = (E₁ + E₂) / (R₁ + R₂) — just like stacking two batteries end-to-end inside a flashlight.',
        },
        components: ['9V', '4.5V', '1kΩ', '1kΩ'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans une même maille, $E_1 = 9\\,\\text{V}$ et $E_2 = 12\\,\\text{V}$ sont montées « $+$ face à $+$ » (en opposition), avec $R_{tot} = 1\\,\\text{k}\\Omega$. Que vaut le courant ?',
        ar: 'في حلقة واحدة، رُبطت E₁ = 9 V وE₂ = 12 V بتعاكس (+ مقابل +) مع مقاومة كلية 1 kΩ. ما قيمة التيار وما اتجاهه؟',
        en: 'In one loop, E₁ = 9 V and E₂ = 12 V face each other (+ to + opposing) across R_tot = 1 kΩ. What is the resulting current?',
      },
      options: [
        { fr: '$3{,}0\\,\\text{mA}$, poussés par $E_2$ vers $E_1$', ar: '3.0 mA يدفعها المصدر الأكبر E₂ نحو E₁', en: '3.0 mA driven by E₂ back toward E₁' },
        { fr: '$21{,}0\\,\\text{mA}$, car les deux piles s’additionnent', ar: '21.0 mA لأن البطاريتين تتجمعان دائماً', en: '21.0 mA because batteries always add' },
        { fr: '$0\\,\\text{mA}$, car les deux pôles $+$ se bloquent mutuellement', ar: '0 mA لأن القطبين الموجبين يمنعان مرور التيار', en: '0 mA because + terminals block each other' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : $3{,}0\\,\\text{mA}$ poussés par $E_2$.** Somme algébrique dans le sens horaire :\n$$+9 - 12 - I \\cdot 1\\,\\text{k}\\Omega = 0 \\ \\Rightarrow \\ I = -3\\,\\text{mA}$$\nLe signe « $-$ » indique un courant de $3\\,\\text{mA}$ dans le sens **anti-horaire**, imposé par $E_2$.',
        ar: 'بالمجموع الجبري مع عقارب الساعة: +9 − 12 − I·1 kΩ = 0، ومنه I = −3 mA. وتعني الإشارة السالبة تياراً قدره 3 mA عكس عقارب الساعة يقوده المصدر الأقوى E₂.',
        en: 'Summing clockwise gives +9 − 12 − I·1 kΩ = 0 ⇒ I = −3 mA. The minus sign means 3 mA flows counter-clockwise, pushed by the stronger source E₂.',
      },
    },
    teacherNote: {
      fr: '**Message clé.** Un signe négatif n’est **jamais une faute de calcul** : c’est une information physique précieuse, qui indique le sens réel du courant.',
      ar: 'ذكّر المتعلّمين بأن الإشارة السالبة في التيار ليست خطأً حسابياً أبداً، بل هي معلومة فيزيائية دقيقة تكشف الاتجاه الحقيقي لسريان التيار.',
      en: 'Reassure learners that a negative current sign is never a math error — it is valuable physical information showing which way current truly flows.',
    },
  },
  {
    id: 6,
    slug: 'kcl-node-junction',
    pageRef: 'Ch. 6 · KCL',
    title: {
      fr: 'La loi des nœuds (KCL) : conservation du courant',
      ar: 'قانون كيرشوف للعقد (KCL): حفظ التيار الكهربائي',
      en: 'Kirchhoff’s Current Law (KCL): Conservation of Current',
    },
    subtitle: {
      fr: 'Tout le courant qui entre dans une jonction doit en ressortir à l’identique : **aucune charge ne s’y accumule jamais**.',
      ar: 'كل ملي أمبير يدخل إلى نقطة التقاء أو لحام يجب أن يخرج منها كاملاً — فلا تتراكم الشحنات عند أي عقدة إطلاقاً.',
      en: 'Every milliamp entering a solder junction must leave it immediately — electric charge never piles up at a node.',
    },
    analogyTitle: {
      fr: 'Le raccord de plomberie en T ou en étoile',
      ar: 'وصلة أنابيب المياه المتفرّعة (حرف T)',
      en: 'A Plumbing T-Junction Manifold',
    },
    analogyText: {
      fr: 'Si $15\\,\\text{L/min}$ arrivent dans un raccord en laiton et que le tuyau de gauche emporte $10\\,\\text{L/min}$, le tuyau de droite emporte **obligatoirement** $5\\,\\text{L/min}$.\n\nDe même, chaque branche en parallèle voit la même pression $E$, et les débits s’additionnent.',
      ar: 'إذا دخل 15 لتراً في الدقيقة إلى وصلة نحاسية وخرج 10 لترات من الأنبوب الأيسر، فلا بد أن يخرج 5 لترات من الأنبوب الأيمن. كل فرع متوازٍ يستقبل الضغط نفسه E، ومجموع التدفقات الخارجة يساوي الداخل دائماً.',
      en: 'If 15 L/min flow into a brass T-fitting and 10 L/min exit down the left pipe, the remaining 5 L/min must exit to the right. Every parallel branch sees the same pressure E, and their flows add up.',
    },
    theory: [
      {
        fr: '### Définition d’un nœud\nUn **nœud** est un point de jonction reliant **au moins trois fils**. La loi des nœuds affirme :\n$$\\sum I_{entrants} = \\sum I_{sortants} \\quad \\Leftrightarrow \\quad \\sum I_{nœud} = 0$$\n[Schéma à insérer : nœud A relié à quatre fils ; $I_1$ et $I_2$ fléchés vers le nœud, $I_3$ et $I_4$ fléchés en s’éloignant ; légende $I_1 + I_2 = I_3 + I_4$.]',
        ar: 'تعريف العقدة — العقدة هي نقطة اتصال تجمع ثلاثة أسلاك أو أكثر. وينص قانون كيرشوف للعقد على أن مجموع التيارات الداخلة يساوي مجموع التيارات الخارجة (∑ I_in = ∑ I_out)، أي ∑ I_node = 0.',
        en: 'What a node is — a node is any junction tying three or more wires together. KCL states that total incoming current equals total outgoing current: ∑ I_in = ∑ I_out, or ∑ I_node = 0.',
      },
      {
        fr: '### Branches en parallèle sous la tension $E$\nPlus une branche a une **faible résistance** $R$, plus elle laisse passer de courant : $I_k = E / R_k$. La résistance équivalente totale reste toujours inférieure à celle de la plus petite branche.',
        ar: 'الفروع المتوازية تحت الجهد E — كلما كانت مقاومة الفرع أصغر سمحت بمرور تيار أكبر (I_k = E / R_k)، وتظل المقاومة المكافئة الكلية دائماً أصغر من أصغر مقاومة منفردة.',
        en: 'Parallel branches across voltage E — the branch with the smallest resistance R lets the most current through (I_k = E / R_k), and the combined R_eq is always lower than the smallest individual branch.',
      },
      {
        fr: '### Conséquence pratique\nOuvrir (couper) une branche parallèle ramène son courant à $0\\,\\text{mA}$. En revanche, cela ne modifie **ni la tension** $E$, **ni les courants** des autres branches.',
        ar: 'نتيجة عملية — عند فتح أحد الفروع المتوازية ينخفض تياره وحده إلى 0 mA، بينما لا يتغير الجهد E ولا تتأثر تيارات الفروع الأخرى إطلاقاً.',
        en: 'Practical takeaway — opening one parallel branch cuts its own current to 0 mA while leaving supply voltage E and all neighboring branches completely unaffected.',
      },
    ],
    formula: '$\\sum I_{entrants} = \\sum I_{sortants} \\ \\Rightarrow \\ I_{tot} = \\dfrac{E}{R_1} + \\dfrac{E}{R_2} \\left(+ \\dfrac{E}{R_3}\\right)$',
    formulaVars: [
      { symbol: '$I_{tot}$', meaning: { fr: 'Courant fourni par la pile au nœud A', ar: 'التيار الكلي القادم من البطارية إلى العقدة A', en: 'Total battery current entering Node A' }, unit: '$\\text{mA}$' },
      { symbol: '$I_1,\\ I_2,\\ I_3$', meaning: { fr: 'Courants sortants, dans chaque branche', ar: 'التيارات الخارجة عبر كل فرع', en: 'Branch currents leaving Node A' }, unit: '$\\text{mA}$' },
    ],
    examples: [
      {
        id: 'kcl-2-branches',
        pageRef: 'Ex. 6.1',
        title: { fr: 'Nœud à 2 branches (1 kΩ // 2 kΩ)', ar: 'عقدة بفرعين على التوازي (1 kΩ // 2 kΩ)', en: '2-Branch KCL Node (1 kΩ // 2 kΩ)' },
        summary: {
          fr: '$I_1 = 9\\,\\text{mA}$ et $I_2 = 4{,}5\\,\\text{mA}$ se rejoignent au retour pour redonner exactement $13{,}5\\,\\text{mA}$.',
          ar: 'يتفرع التيار إلى I₁ = 9 mA وI₂ = 4.5 mA، ثم يجتمعان في خط العودة ليعطيا 13.5 mA بدقة.',
          en: 'I₁ = 9.0 mA and I₂ = 4.5 mA split at Node A and merge back on the return line to total 13.5 mA.',
        },
        howItWorks: {
          fr: '1. **Même tension.** La pile $E_1$ maintient le bus supérieur (nœud A) à la même tension pour les deux résistances en parallèle.\n2. **Courants indépendants.** La branche $R_1$ tire $I_1 = E_1 / R_1$ et la branche $R_2$ tire $I_2 = E_1 / R_2$, de manière totalement indépendante.\n3. **Loi des nœuds.** Au nœud d’entrée comme au nœud de retour (masse), la somme des courants vaut exactement $I_{tot} = I_1 + I_2$.',
          ar: 'تحافظ البطارية E₁ على الخط العلوي (العقدة A) عند الجهد نفسه للمقاومتين الموصولتين على التوازي. تسحب المقاومة R₁ تيارها I₁ = E₁ / R₁ وتسحب R₂ تيارها I₂ = E₁ / R₂ باستقلال تام. وعند عقدة الدخول كما عند خط العودة GND، يساوي التيار الكلي مجموعهما بدقة: I_tot = I₁ + I₂.',
          en: 'Battery E₁ holds the upper rail (Node A) at the same voltage across both parallel resistors. Branch R₁ draws I₁ = E₁ / R₁ and branch R₂ draws I₂ = E₁ / R₂ completely independently. Both at Node A and back at the GND return junction, the total always satisfies I_tot = I₁ + I₂.',
        },
        components: ['9V', '1kΩ', '2kΩ'],
      },
      {
        id: 'kcl-3-branches',
        pageRef: 'Ex. 6.2',
        title: { fr: 'Bus d’alimentation à 3 branches', ar: 'ناقل تغذية بـ 3 فروع متوازية', en: '3-Branch Parallel Power Bus' },
        summary: {
          fr: 'Trois charges indépendantes sous $9\\,\\text{V}$ : observez $\\sum I = I_1 + I_2 + I_3$.',
          ar: 'ثلاثة أحمال مستقلة تحت جهد 9 V: لاحظ تحقق ∑ I = I₁ + I₂ + I₃ في كل لحظة.',
          en: 'Three independent loads sharing 9 V — verify ∑ I = I₁ + I₂ + I₃ live.',
        },
        howItWorks: {
          fr: 'Trois résistances $R_1$, $R_2$ et $R_3$ sont branchées en parallèle entre le rail positif $V_A = E_1$ et la masse.\n\n- **Ajouter la 3ᵉ branche** abaisse la résistance équivalente et augmente le courant total fourni par la source : $I_{tot} = I_1 + I_2 + I_3$.\n- **Les branches voisines** ne sont pas affectées : $I_1$ et $I_2$ restent rigoureusement inchangés.',
          ar: 'تتصل المقاومات الثلاث R₁ وR₂ وR₃ على التوازي بين خط الجهد الموجب V_A = E₁ والأرضي. إضافة فرع ثالث تخفّض المقاومة المكافئة الكلية وترفع التيار المسحوب من المصدر إلى (I_tot = I₁ + I₂ + I₃)، بينما يبقى تيار الفرعين المجاورين I₁ وI₂ ثابتين تماماً دون أي تغيير.',
          en: 'Three resistors R₁, R₂, and R₃ wire in parallel from supply rail V_A = E₁ down to GND. Adding that third branch lowers total equivalent resistance and increases source current to I_tot = I₁ + I₂ + I₃, while neighboring branch currents I₁ and I₂ stay completely unchanged.',
        },
        components: ['9V', '1kΩ', '2kΩ', '1.5kΩ'],
      },
    ],
    prediction: {
      question: {
        fr: 'Sur une batterie de $12\\,\\text{V}$, la branche 1 tire $20\\,\\text{mA}$, la branche 2 tire $40\\,\\text{mA}$ et la branche 3 est débranchée ($0\\,\\text{mA}$). Que mesure l’ampèremètre principal ?',
        ar: 'على بطارية 12 V، يسحب الفرع 1 تياراً قدره 20 mA، والفرع 2 يسحب 40 mA، والفرع 3 مفصول (0 mA). كم يقرأ الأميتر الرئيسي؟',
        en: 'On a 12 V battery, branch 1 draws 20 mA, branch 2 draws 40 mA, and branch 3 is disconnected (0 mA). What does the main ammeter read?',
      },
      options: [
        { fr: '$60\\,\\text{mA}$ ($I_{tot} = 20 + 40 + 0\\,\\text{mA}$)', ar: '60 mA لأن I_tot = 20 + 40 + 0 mA', en: '60 mA (I_tot = 20 + 40 + 0 mA)' },
        { fr: '$20\\,\\text{mA}$ (le courant prend toujours le chemin le plus court)', ar: '20 mA لأن التيار يأخذ دائماً أقصر مسار', en: '20 mA (current always takes the shortest path)' },
        { fr: '$0\\,\\text{mA}$, car la branche 3 est ouverte', ar: '0 mA لأن الفرع الثالث مفتوح', en: '0 mA because branch 3 is open' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : $60\\,\\text{mA}$.** Chaque branche fermée sous $12\\,\\text{V}$ conduit indépendamment. D’après la loi des nœuds, la batterie fournit la somme : $20 + 40 = 60\\,\\text{mA}$.',
        ar: 'كل فرع مغلق تحت 12 V يمرّر تياره باستقلال تام. وبحسب قانون العقد، تزوّد البطارية مجموع التيارات: 20 + 40 = 60 mA.',
        en: 'Each closed parallel branch conducts independently across 12 V. By KCL, the battery delivers the sum: 20 + 40 = 60 mA.',
      },
    },
    teacherNote: {
      fr: '**Conseil.** Utilisez le bouton « Couper une branche » : il montre concrètement que les branches parallèles **restent indépendantes**, alors qu’une coupure bloque **tout** un circuit série.',
      ar: 'جرّب زر «فتح فرع» في هذا الفصل لترى بوضوح أن الفروع المتوازية تظل مستقلة، على عكس دارات التوالي التي يتوقف فيها التيار بالكامل عند أي قطع.',
      en: 'Use the “Open a branch” toggle in this chapter — it shows vividly how parallel branches stay independent, whereas a single break halts an entire series loop.',
    },
  },
  {
    id: 7,
    slug: 'leds-kvl-parallel-trap',
    pageRef: 'Ch. 7 · LEDs',
    title: {
      fr: 'Mailles non linéaires : LEDs et piège du parallèle',
      ar: 'الحلقات غير الخطية: مصابيح LED وفخ التوازي',
      en: 'Non-Linear KVL: LEDs & The Parallel Trap',
    },
    subtitle: {
      fr: 'Dimensionner la résistance d’une LED grâce à la loi des mailles, et comprendre pourquoi deux LEDs différentes en parallèle **se cannibalisent**.',
      ar: 'احسب مقاومة حماية LED بقانون الحلقات، واكتشف لماذا يستأثر مصباح واحد بالتيار ويطفئ الآخر عند توصيلهما على التوازي.',
      en: 'Size a protective LED resistor with KVL — and learn why wiring two different LEDs directly in parallel starves one of them.',
    },
    analogyTitle: {
      fr: 'Deux clapets tarés à des pressions différentes',
      ar: 'صمّامان يفتحان عند ضغطين مختلفين',
      en: 'Two Spring Valves with Different Opening Pressures',
    },
    analogyText: {
      fr: 'Une LED rouge s’ouvre dès $1{,}9\\,\\text{m}$ de pression, tandis qu’une LED bleue en exige $3{,}1\\,\\text{m}$.\n\nPlacées côte à côte sur le même tuyau, la rouge s’ouvre la première et **plafonne la pression** à $1{,}9\\,\\text{m}$ : la bleue reste fermée pour toujours !',
      ar: 'تفتح الـ LED الحمراء عند جهد 1.9 V فقط، بينما تحتاج الزرقاء إلى 3.1 V. إذا رُبطتا جنباً إلى جنب على الأنبوب نفسه، تفتح الحمراء أولاً وتُبقي الضغط محصوراً عند 1.9 V، فتبقى الزرقاء مغلقة ومنطفئة تماماً.',
      en: 'A red LED opens as soon as pressure reaches 1.9 V, whereas a blue LED needs 3.1 V to budge. If you put them side-by-side on the same pipe, the red valve pops open first and holds the line down at 1.9 V — leaving the blue valve shut forever.',
    },
    theory: [
      {
        fr: '### Maille comportant une LED\nLa diode impose sa **tension de seuil** $V_F$ (environ $1{,}9\\,\\text{V}$ pour une rouge, $3{,}1\\,\\text{V}$ pour une bleue ou une blanche). D’après la loi des mailles, la résistance reçoit **exactement le reste** :\n$$U_R = E - V_F$$',
        ar: 'الحلقة مع مصباح LED — يفرض الثنائي الضوئي جهد عتبته V_F (قرابة 1.9 V للأحمر و3.1 V للأزرق أو الأبيض). وبحسب قانون الحلقات، تأخذ المقاومة الفائض المتبقي تماماً: U_R = E − V_F.',
        en: 'A loop with an LED — the diode locks in its forward threshold V_F (~1.9 V for red, ~3.1 V for blue or white). By KVL, the resistor automatically absorbs whatever voltage is left over: U_R = E − V_F.',
      },
      {
        fr: '### Le piège du parallèle\nSi deux LEDs différentes partagent **une seule résistance** en parallèle, celle qui a le **plus petit seuil** $V_F$ fixe la tension du nœud $V_A$.\n\n- Elle absorbe alors $100\\,\\%$ du courant (avec un risque de destruction) ;\n- elle **empêche l’autre** de s’allumer.',
        ar: 'فخ التوصيل على التوازي — إذا تشارك مصباحا LED مختلفان مقاومة واحدة على التوازي، فإن صاحب العتبة الأصغر V_F يثبّت جهد العقدة V_A عند حده. عندئذٍ يسحب 100% من التيار (ما قد يتلفه) ويمنع المصباح الآخر من الإضاءة.',
        en: 'The parallel trap — if two different LEDs share a single resistor in parallel, whichever LED has the lower V_F clamps node voltage V_A down at its threshold. It hogs 100% of the current (risking burnout) and prevents the second LED from ever lighting up.',
      },
      {
        fr: '### La bonne solution\n- Prévoir **une résistance par branche** parallèle, afin de former deux mailles indépendantes ;\n- ou câbler les LEDs **en série**, à condition que $E > V_{F1} + V_{F2}$.',
        ar: 'الحل الصحيح — خصّص مقاومة مستقلة لكل فرع متوازٍ لتكوين حلقتين منفصلتين تماماً، أو وصّل المصباحين على التوالي إذا كان جهد المصدر أكبر من مجموع عتبتيهما (E > V_F1 + V_F2).',
        en: 'The clean fix — give each parallel branch its own resistor so each LED gets a separate KVL loop. Alternatively, wire them in series if your supply exceeds both drops combined (E > V_F1 + V_F2).',
      },
    ],
    formula: '$R = \\dfrac{E - \\sum V_F}{I_{LED}}$',
    formulaVars: [
      { symbol: '$V_F$', meaning: { fr: 'Tension de seuil de la LED', ar: 'جهد العتبة الأمامي للـ LED', en: 'LED forward voltage' }, unit: '$\\text{V}$' },
      { symbol: '$E - \\sum V_F$', meaning: { fr: 'Tension restant aux bornes de $R$', ar: 'الجهد المتبقي على المقاومة R', en: 'Voltage dropped across R' }, unit: '$\\text{V}$' },
      { symbol: '$I_{LED}$', meaning: { fr: 'Courant visé (ex. $10$ à $20\\,\\text{mA}$)', ar: 'التيار المطلوب (مثلاً 10–20 mA)', en: 'Target current (e.g. 10–20 mA)' }, unit: '$\\text{mA}$' },
    ],
    examples: [
      {
        id: 'led-parallel-trap',
        pageRef: 'Ex. 7.1',
        title: { fr: 'Piège : rouge (1,9 V) // bleue (3,1 V)', ar: 'فخ التوازي: أحمر (1.9 V) // أزرق (3.1 V)', en: 'Red (1.9 V) // Blue (3.1 V) Parallel Trap' },
        summary: {
          fr: 'Une seule résistance pour deux LEDs : la rouge brille à pleine puissance, la bleue reste éteinte.',
          ar: 'مقاومة واحدة لمصباحين: يشتعل الأحمر بأقصى سطوع بينما يبقى الأزرق منطفئاً تماماً.',
          en: 'One resistor shared by two LEDs: red shines at full power while blue stays completely dark.',
        },
        howItWorks: {
          fr: '### Mode piège (une seule résistance $R_1$ partagée)\n1. La LED rouge commence à conduire dès que $V_A$ atteint $1{,}9\\,\\text{V}$, et **bloque ce nœud** à $1{,}9\\,\\text{V}$.\n2. La LED bleue exige au moins $3{,}1\\,\\text{V}$ : aucun courant ne peut la traverser ($I_{bleue} = 0\\,\\text{mA}$).\n3. Toute la tension excédentaire ($E_1 - 1{,}9\\,\\text{V}$) s’applique à $R_1$, dont le courant va entièrement à la LED rouge.\n\n### Mode résistances séparées\nChaque LED retrouve **sa propre maille**, et les deux brillent normalement.',
          ar: 'في وضع الفخ (مع مشاركة مقاومة واحدة R₁)، تبدأ الـ LED الحمراء بالتوصيل فور وصول V_A إلى 1.9 V وتثبّت العقدة عند هذا الجهد. وبما أن الـ LED الزرقاء تحتاج إلى 3.1 V على الأقل، يبقى تيارها صفراً (I_blue = 0 mA)، ويتجه كل التيار الناتج عن الفائض (E₁ − 1.9 V) عبر R₁ نحو الحمراء وحدها. وبمجرد الفصل إلى مقاومتين مستقلتين، تستعيد كل LED حلقتها الخاصة ويضيئان معاً بشكل طبيعي.',
          en: 'In trap mode (one shared resistor R₁), the red LED begins conducting as soon as V_A hits 1.9 V and clamps the node right there. Because the blue LED needs at least 3.1 V, zero current flows through it (I_blue = 0 mA) and the entire excess voltage (E₁ − 1.9 V) pushes current through R₁ into red alone. Switching to separate resistors gives each LED its own loop so both glow normally.',
        },
        components: ['5V', '150Ω', 'LED R', 'LED B'],
      },
      {
        id: 'led-kvl-series',
        pageRef: 'Ex. 7.2',
        title: { fr: 'Dimensionnement série par la loi des mailles', ar: 'حساب مقاومة LED على التوالي بقانون الحلقات', en: 'Series KVL LED Resistor Sizing' },
        summary: {
          fr: 'Calculez $U_R = E - V_F$ et réglez $R_1$ pour viser $10$ à $15\\,\\text{mA}$ sans surchauffer la LED.',
          ar: 'احسب U_R = E − V_F واضبط R₁ للوصول إلى تيار آمن بين 10 و15 mA دون تسخين الـ LED.',
          en: 'Compute U_R = E − V_F and tune R₁ to target a safe 10–15 mA without overheating the LED.',
        },
        howItWorks: {
          fr: '1. **Une tension quasi constante.** $R_1$ et la LED sont en série ; la diode maintient à ses bornes une tension presque constante $V_F$ ($1{,}9\\,\\text{V}$ pour une rouge, ou $5{,}0\\,\\text{V}$ pour une rouge et une bleue en série).\n2. **Le surplus sur la résistance.** La loi des mailles reporte tout le surplus, $E_1 - \\sum V_F$, sur $R_1$.\n3. **Le courant de sécurité.** C’est donc $R_1$ qui fixe directement le courant :\n$$I = \\dfrac{E_1 - \\sum V_F}{R_1}$$\n\nSi $E_1$ descend sous $\\sum V_F$, la LED s’éteint.',
          ar: 'تُوصَل المقاومة R₁ والـ LED على التوالي، فتحافظ الـ LED على جهد شبه ثابت V_F على طرفيها (1.9 V للحمراء وحدها، أو 5.0 V للأحمر والأزرق معاً على التوالي). وبحسب قانون الحلقات، يتحمّل R₁ كامل الفرق (E₁ − ∑V_F) فيحدّد تيار الأمان مباشرة I = (E₁ − ∑V_F) / R₁، وتنطفئ الإضاءة إذا هبط E₁ دون ∑V_F.',
          en: 'Resistor R₁ and the LED sit in series, while the diode holds a nearly fixed drop V_F across itself (1.9 V for red, or 5.0 V for red + blue in series). KVL shifts the remaining voltage (E₁ − ∑V_F) onto R₁, which sets safe current directly via I = (E₁ − ∑V_F) / R₁ — and the LEDs turn off if E₁ drops below ∑V_F.',
        },
        components: ['9V', '470Ω', 'LED 2V'],
      },
    ],
    prediction: {
      question: {
        fr: 'Une pile de $5\\,\\text{V}$ alimente, à travers une seule résistance de $150\\,\\Omega$, une LED rouge ($1{,}9\\,\\text{V}$) et une LED bleue ($3{,}1\\,\\text{V}$) soudées en parallèle. Que se passe-t-il ?',
        ar: 'تغذّي بطارية 5 V عبر مقاومة واحدة 150 Ω مصباح LED أحمر (1.9 V) وآخر أزرق (3.1 V) ملحومين على التوازي. ماذا يحدث؟',
        en: 'A 5 V supply feeds a red LED (1.9 V) and a blue LED (3.1 V) soldered in parallel behind a single 150 Ω resistor. What happens?',
      },
      options: [
        { fr: 'Seule la rouge s’allume (environ $20{,}7\\,\\text{mA}$) ; la bleue reste éteinte à $1{,}9\\,\\text{V}$', ar: 'يضيء الأحمر فقط (~20.7 mA) ويبقى الأزرق منطفئاً عند 1.9 V', en: 'Only red lights (~20.7 mA); blue stays off at 1.9 V' },
        { fr: 'Les deux s’allument à moitié, car le courant se divise en deux', ar: 'يضيئان بنصف الشدة لأن التيار ينقسم بينهما', en: 'Both glow dimly because current splits in half' },
        { fr: 'Seule la bleue s’allume, car $3{,}1\\,\\text{V}$ est plus grand', ar: 'يضيء الأزرق فقط لأن جهده 3.1 V أكبر', en: 'Only blue lights because 3.1 V is higher' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : seule la rouge s’allume.**\n\n1. La LED rouge conduit dès $1{,}9\\,\\text{V}$ et bloque $V_A$ à $1{,}9\\,\\text{V}$.\n2. Pour la bleue (seuil $3{,}1\\,\\text{V}$), $1{,}9\\,\\text{V}$ est insuffisant !\n3. Tout le courant passe dans la rouge : $I = \\dfrac{5 - 1{,}9}{150} = 20{,}7\\,\\text{mA}$.',
        ar: 'يبدأ المصباح الأحمر بالتوصيل عند 1.9 V ويثبّت V_A عند هذا الحد، وهو غير كافٍ أبداً لعتبة الأزرق (3.1 V). لذا يمر كامل التيار (5 − 1.9)/150 = 20.7 mA عبر الأحمر.',
        en: 'The red LED starts conducting at 1.9 V and pins node V_A right there, leaving too little voltage for the blue LED’s 3.1 V threshold. All (5 − 1.9)/150 = 20.7 mA flows through red.',
      },
    },
    teacherNote: {
      fr: '**Démonstration.** Basculez l’interrupteur « Résistances séparées » sur le banc : la LED bleue s’allume instantanément dès que les deux branches sont découplées !',
      ar: 'جرّب تبديل مفتاح «مقاومات منفصلة» على المنضدة لترى الـ LED الزرقاء تضيء في اللحظة نفسها التي تنفصل فيها الحلقتان.',
      en: 'Flip the “Separate Resistors” switch on the bench to watch the blue LED snap on the instant each branch gets its own resistor.',
    },
  },
  {
    id: 8,
    slug: 'two-mesh-millman-bridge',
    pageRef: 'Ch. 8 · 2 Mailles',
    title: {
      fr: 'Réseaux à 2 mailles : théorème de Millman et pont de Wheatstone',
      ar: 'الشبكات ذات الحلقتين، مبرهنة ميلمان وجسر ويتستون',
      en: '2-Mesh Networks, Millman’s Theorem & Wheatstone Bridge',
    },
    subtitle: {
      fr: 'Résoudre un réseau à deux sources et trois branches **en deux lignes**, grâce au potentiel de nœud, et équilibrer un pont de mesure à $0{,}00\\,\\text{V}$.',
      ar: 'حل دارة بمصدرين وثلاثة فروع في سطرين فقط عبر جهد العقدة الوسطى، وتعلم كيفية موازنة جسر قياس عند 0.00 V تماماً.',
      en: 'Solve two sources and three branches in two quick lines using node voltage — and balance a precision sensor bridge down to 0.00 V.',
    },
    analogyTitle: {
      fr: 'Le lac central alimenté par deux réservoirs',
      ar: 'بحيرة وسطى يغذّيها خزّانان مرتفعان',
      en: 'A Central Basin Fed by Two Reservoirs',
    },
    analogyText: {
      fr: 'Deux châteaux d’eau $E_1$ et $E_2$ se déversent dans un lac central $V_A$, muni d’un exutoire $R_3$.\n\nLe niveau $V_A$ se stabilise **exactement** là où le débit total entrant égale le débit sortant par $R_3$.',
      ar: 'يصب خزانان E₁ وE₂ مياههما نحو حوض وسطي عند المنسوب V_A يملك مخرج تصريف R₃. يستقر منسوب الحوض V_A تماماً عند المستوى الذي يتساوى فيه مجموع الداخل مع الخارج عبر R₃.',
      en: 'Two water towers E₁ and E₂ drain into a central lake V_A that empties through outlet R₃. Water level V_A settles right where total incoming flow matches the flow leaving through R₃.',
    },
    theory: [
      {
        fr: '### Le raccourci de Millman\nConsidérons un réseau à 2 mailles partageant un nœud A : $E_1$ via $R_1$, $E_2$ via $R_2$, et une charge $R_3$ vers la masse.\n\n- La méthode des mailles exige de résoudre un **système $2 \\times 2$**.\n- En écrivant simplement $I_1 + I_2 = I_3$ au nœud A, le **théorème de Millman** donne directement le potentiel $V_A$, en une seule ligne.\n\n[Schéma à insérer : nœud central A ; à gauche, branche $E_1$ en série avec $R_1$ ; à droite, branche $E_2$ en série avec $R_2$ ; au centre, $R_3$ entre A et la masse ; courants $I_1$ et $I_2$ fléchés vers A, $I_3$ fléché de A vers la masse ; potentiel $V_A$ fléché de la masse vers A.]',
        ar: 'اختصار ميلمان — في شبكة من حلقتين تشتركان في العقدة A (حيث E₁ عبر R₁، وE₂ عبر R₂، والحمل R₃ نحو الأرضي)، يتطلّب تحليل الحلقات حل معادلتين. أما بكتابة I₁ + I₂ = I₃ عند العقدة A، فتمنحك مبرهنة ميلمان جهد العقدة V_A مباشرةً في سطر واحد.',
        en: 'Millman’s shortcut — in a two-loop circuit sharing Node A (E₁ through R₁, E₂ through R₂, load R₃ to GND), mesh equations require a 2×2 system. By simply writing I₁ + I₂ = I₃ at Node A, Millman’s theorem hands you node voltage V_A in one line.',
      },
      {
        fr: '### Calcul rapide des courants\nUne fois $V_A$ connu, chaque courant s’obtient par une simple soustraction :\n- $I_1 = \\dfrac{E_1 - V_A}{R_1}$ ;\n- $I_2 = \\dfrac{E_2 - V_A}{R_2}$ ;\n- $I_3 = \\dfrac{V_A}{R_3}$.',
        ar: 'حساب سريع للتيارات — فور معرفة V_A، يُحسب تيار كل فرع بعملية طرح مباشرة: I₁ = (E₁ − V_A)/R₁، وI₂ = (E₂ − V_A)/R₂، وI₃ = V_A / R₃.',
        en: 'Fast branch currents — once V_A is solved, every branch current takes a single subtraction: I₁ = (E₁ − V_A)/R₁, I₂ = (E₂ − V_A)/R₂, and I₃ = V_A / R₃.',
      },
      {
        fr: '### Le pont de Wheatstone\nIl place **deux diviseurs de tension côte à côte**. Dès que $R_1 \\cdot R_L = R_2 \\cdot R_3$, les deux nœuds atteignent le même potentiel ($V_A = V_B$) : **aucun courant** ne traverse la branche centrale.',
        ar: 'جسر ويتستون — يضع الجسر مقسّمَي جهد جنباً إلى جنب. وعندما يتحقق التناسب R₁ · R_L = R₂ · R₃ يتساوى جهدا العقدتين (V_A = V_B) فلا يمر أي تيار عبر الفرع الوسطي.',
        en: 'The Wheatstone bridge — it places two voltage dividers side by side. Whenever R₁ · R_L = R₂ · R₃, both midpoints reach the same voltage (V_A = V_B) and zero current crosses the center bridge.',
      },
    ],
    formula: '$V_A = \\dfrac{\\frac{E_1}{R_1} + \\frac{E_2}{R_2}}{\\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3}} \\quad \\cdot \\quad \\text{Pont : } R_1 R_L = R_2 R_3$',
    formulaVars: [
      { symbol: '$V_A$', meaning: { fr: 'Potentiel unique du nœud central', ar: 'الجهد الموحّد للعقدة الوسطى', en: 'Central node voltage' }, unit: '$\\text{V}$' },
      { symbol: '$I_1 + I_2$', meaning: { fr: 'Somme des courants entrant au nœud A', ar: 'مجموع التيارين الداخلين للعقدة A', en: 'Total current entering Node A' }, unit: '$\\text{mA}$' },
      { symbol: '$\\Delta V_{AB}$', meaning: { fr: 'Déséquilibre du pont de mesure', ar: 'فرق جهد عدم توازن الجسر', en: 'Bridge imbalance voltage' }, unit: '$\\text{V}$' },
    ],
    examples: [
      {
        id: 'two-mesh-millman',
        pageRef: 'Ex. 8.1',
        title: { fr: 'Réseau à 2 mailles (E₁, E₂, R₃)', ar: 'شبكة حلقتين بمصدرين وR₃', en: '2-Mesh Dual-Source Network' },
        summary: {
          fr: 'Modifiez $E_1$, $E_2$ et $R_3$ : $V_A$ et les 3 courants obéissent simultanément à la loi des mailles et à la loi des nœuds.',
          ar: 'غيّر E₁ وE₂ وR₃ وراقب كيف يحقق V_A والتيارات الثلاثة قانوني الحلقات والعقد معاً.',
          en: 'Vary E₁, E₂, and R₃ to watch V_A and all three currents obey both KVL and KCL at the same time.',
        },
        howItWorks: {
          fr: '1. **Le réseau.** Deux sources, $E_1$ (via $R_1$) et $E_2$ (via $R_2$), convergent vers le nœud central A, relié à la masse par $R_3$.\n2. **Le potentiel du nœud.** $V_A$ est la **moyenne des sources pondérée par les conductances** (théorème de Millman) :\n$$V_A = \\dfrac{E_1/R_1 + E_2/R_2}{1/R_1 + 1/R_2 + 1/R_3}$$\n3. **Inversion possible.** Si $V_A$ dépasse $E_2$, le courant $I_2$ s’inverse et entre dans $E_2$, tout en respectant toujours $I_1 + I_2 = I_3$ au nœud A.',
          ar: 'يلتقي المصدران E₁ (عبر R₁) وE₂ (عبر R₂) عند العقدة الوسطى A الموصولة بالأرضي عبر R₃. ويستقر جهد العقدة V_A عند المتوسط الموزون حسب التوصيليات (مبرهنة ميلمان): V_A = (E₁/R₁ + E₂/R₂) / (1/R₁ + 1/R₂ + 1/R₃). وإذا ارتفع V_A فوق E₂ ينعكس التيار I₂ عائداً نحو E₂، ومع ذلك يظل الشرط I₁ + I₂ = I₃ متحققاً عند العقدة A دائماً.',
          en: 'Sources E₁ (through R₁) and E₂ (through R₂) meet at central Node A, tied to ground via R₃. Node voltage V_A equals the conductance-weighted average given by Millman: V_A = (E₁/R₁ + E₂/R₂) / (1/R₁ + 1/R₂ + 1/R₃). Whenever V_A rises above E₂, current I₂ flows backward into E₂ while still keeping I₁ + I₂ = I₃ exact at Node A.',
        },
        components: ['E₁', 'E₂', 'R₁', 'R₂', 'R₃'],
      },
      {
        id: 'wheatstone-bridge',
        pageRef: 'Ex. 8.2',
        title: { fr: 'Pont de Wheatstone (capteur R_L)', ar: 'جسر ويتستون (حسّاس R_L)', en: 'Wheatstone Sensor Bridge (R_L)' },
        summary: {
          fr: 'Ajustez $R_L$ pour annuler exactement $\\Delta V_{AB} = V_A - V_B$ ($0{,}00\\,\\text{V}$).',
          ar: 'اضبط قيمة R_L حتى ينعدم فرق الجهد ΔV_AB = V_A − V_B عند 0.00 V تماماً.',
          en: 'Adjust R_L to null ΔV_AB = V_A − V_B cleanly down to 0.00 V.',
        },
        howItWorks: {
          fr: '### Deux diviseurs en parallèle\nLe pont place deux diviseurs de tension en parallèle sur $E_1$ :\n\n- **branche gauche** ($R_1$, $R_2$) : $V_A = E_1 \\cdot \\dfrac{R_2}{R_1 + R_2}$ ;\n- **branche droite** ($R_3$, capteur $R_L$) : $V_B = E_1 \\cdot \\dfrac{R_L}{R_3 + R_L}$.\n\n### La mesure\nLe voltmètre central lit la différence $\\Delta V_{AB} = V_A - V_B$. Dès que $\\dfrac{R_L}{R_3} = \\dfrac{R_2}{R_1}$, les potentiels s’égalisent ($\\Delta V_{AB} = 0{,}00\\,\\text{V}$). Autour de ce point d’équilibre, le pont permet de **détecter d’infimes variations** du capteur.',
          ar: 'يضع الجسر مقسّمَي جهد على التوازي مع المصدر E₁: يحدّد الفرع الأيسر (R₁, R₂) الجهد V_A = E₁ · R₂ / (R₁ + R₂)، بينما يحدّد الفرع الأيمن (R₃, الحساس R_L) الجهد V_B = E₁ · R_L / (R₃ + R_L). ويقرأ الفولتميتر الأوسط الفرق ΔV_AB = V_A − V_B. بمجرد تحقق R_L / R₃ = R₂ / R₁ يتساوى الجهدان (ΔV_AB = 0.00 V)، ما يسمح بالتقاط أدق تغير في الحساس.',
          en: 'The bridge wires two voltage dividers in parallel across E₁: the left leg (R₁, R₂) sets V_A = E₁ · R₂ / (R₁ + R₂), while the right leg (R₃, sensor R_L) sets V_B = E₁ · R_L / (R₃ + R_L). The center voltmeter measures ΔV_AB = V_A − V_B. Whenever R_L / R₃ = R₂ / R₁, both voltages equalize (ΔV_AB = 0.00 V), turning tiny sensor shifts into an easy-to-read signal.',
        },
        components: ['R₁', 'R₂', 'R₃', 'R_L'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans le réseau à 2 mailles, avec $E_1 = 10\\,\\text{V}$ ($R_1 = 1\\,\\text{k}\\Omega$), $E_2 = 4\\,\\text{V}$ ($R_2 = 1\\,\\text{k}\\Omega$) et $R_3 = 1\\,\\text{k}\\Omega$ vers la masse, que vaut le potentiel $V_A$ du nœud central ?',
        ar: 'في شبكة الحلقتين مع E₁ = 10 V (R₁ = 1 kΩ) وE₂ = 4 V (R₂ = 1 kΩ) وR₃ = 1 kΩ نحو الأرضي، كم يساوي جهد العقدة الوسطى V_A؟',
        en: 'In the 2-mesh network with E₁ = 10 V (R₁ = 1 kΩ), E₂ = 4 V (R₂ = 1 kΩ), and R₃ = 1 kΩ to GND, what is node potential V_A?',
      },
      options: [
        { fr: '$4{,}67\\,\\text{V}$ $\\left[\\dfrac{10 + 4 + 0}{3}\\right]$', ar: '4.67 V  [ (10 + 4 + 0) / 3 ]', en: '4.67 V  [ (10 + 4 + 0) / 3 ]' },
        { fr: '$7{,}00\\,\\text{V}$ [moyenne simple $\\dfrac{10 + 4}{2}$]', ar: '7.00 V  [ المتوسط البسيط (10 + 4) / 2 ]', en: '7.00 V  [ simple average (10 + 4) / 2 ]' },
        { fr: '$14{,}00\\,\\text{V}$ [somme des deux piles]', ar: '14.00 V  [ مجموع البطاريتين ]', en: '14.00 V  [ sum of both batteries ]' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : $4{,}67\\,\\text{V}$.** Les trois résistances étant égales ($1\\,\\text{k}\\Omega$), la branche vers la masse ($0\\,\\text{V}$) **pèse autant** que $E_1$ et $E_2$ :\n$$V_A = \\dfrac{10 + 4 + 0}{3} = 4{,}67\\,\\text{V}$$',
        ar: 'بما أن المقاومات الثلاث متساوية وتبلغ 1 kΩ، فإن الفرع المتصل بالأرضي (0 V) يملك الوزن نفسه مثل E₁ وE₂، فتصبح النتيجة V_A = (10 + 4 + 0) / 3 = 4.67 V.',
        en: 'Because all three resistors equal 1 kΩ, the branch to GND (0 V) carries just as much weight as E₁ and E₂: V_A = (10 + 4 + 0) / 3 = 4.67 V.',
      },
    },
    teacherNote: {
      fr: '**À remarquer.** Dans cet exemple, $V_A = 4{,}67\\,\\text{V} > E_2 = 4\\,\\text{V}$ : $I_2$ devient légèrement négatif ($-0{,}67\\,\\text{mA}$). La maille 1 **recharge** alors la source de $4\\,\\text{V}$ !',
      ar: 'لاحظ أن قيمة V_A = 4.67 V هنا أكبر من E₂ = 4 V، مما يجعل I₂ سالباً قليلاً (−0.67 mA) — أي إن الحلقة الأولى تدفع تياراً يعيد شحن مصدر 4 V.',
      en: 'Notice that in this example V_A (4.67 V) rises above E₂ (4 V), turning I₂ slightly negative (−0.67 mA) as loop 1 pushes current back into the 4 V source.',
    },
  },
  {
    id: 9,
    slug: 'internal-resistance-sag',
    pageRef: 'Ch. 9 · Pile r_i',
    title: {
      fr: 'Résistance interne r_i : l’effondrement de la batterie',
      ar: 'المقاومة الداخلية r_i وهبوط جهد البطارية',
      en: 'Internal Resistance r_i & Battery Voltage Sag',
    },
    subtitle: {
      fr: 'Pourquoi une pile mesurée à $9{,}0\\,\\text{V}$ au repos chute à $6{,}2\\,\\text{V}$ dès que le moteur démarre : modélisation par une simple maille $r_i + R_L$.',
      ar: 'لماذا تقرأ البطارية 9.0 V وهي مستريحة ثم تهبط فجأة إلى 6.2 V لحظة تشغيل المحرك؟ فسّر هذه الظاهرة عبر حلقة بسيطة تجمع r_i + R_L.',
      en: 'Why a battery measuring 9.0 V at rest suddenly drops to 6.2 V the moment a motor spins up — model it with a simple r_i + R_L loop.',
    },
    analogyTitle: {
      fr: 'Pression statique et tuyau entartré',
      ar: 'ضغط الماء الساكن مقابل أنبوب متكلّس من الداخل',
      en: 'Static Pressure vs. a Clogged Pipe',
    },
    analogyText: {
      fr: 'Robinet fermé ($I = 0$), même un tuyau à moitié entartré affiche la **pression maximale** du réseau.\n\nMais dès qu’on ouvre la vanne en grand, le tartre interne $r_i$ freine le débit et **consomme une partie de la pression** avant même la sortie.',
      ar: 'عند إغلاق الصنبور تماماً (I = 0)، يُظهر حتى الأنبوب المتكلّس من الداخل كامل ضغط الشبكة. لكن فور فتح الصمام على مصراعيه، تعيق الرواسب الداخلية r_i التدفق وتستهلك جزءاً من الضغط قبل أن يصل الماء إلى المخرج أصلاً.',
      en: 'With the tap shut (I = 0), even a half-clogged pipe holds full static line pressure. Open the valve wide, though, and internal buildup r_i chokes the flow and wastes pressure before water ever leaves the spout.',
    },
    theory: [
      {
        fr: '### Modèle d’une source réelle\nAucune source réelle n’est parfaite. On la modélise par une **f.é.m. idéale** $E$ en série avec une **résistance interne** $r_i$. La loi des mailles donne alors :\n$$V_{bornes} = E - r_i \\cdot I$$\n[Schéma à insérer : générateur réel encadré en pointillés, contenant une source idéale $E$ en série avec $r_i$ ; bornes de sortie reliées à une charge $R_L$ ; courant $I$ fléché dans la maille ; tension $r_i \\cdot I$ fléchée aux bornes de $r_i$ ; $V_{bornes}$ fléchée aux bornes de $R_L$.]',
        ar: 'المصدر الحقيقي = بطارية مثالية + r_i — لا توجد بطارية مثالية في الواقع؛ لذلك نمثّلها بقوة دافعة كهربائية مثالية E موصولة على التوالي مع مقاومة داخلية r_i. عندئذٍ يعطينا قانون الحلقات الجهد المتاح على الأقطاب: V_bornes = E − r_i · I.',
        en: 'Real source = ideal battery + r_i — no physical power source is ideal, so we model it as an ideal EMF E in series with internal resistance r_i. By KVL, terminal voltage is V_term = E − r_i · I.',
      },
      {
        fr: '### Le piège du voltmètre à vide\nMesurer une pile de $9\\,\\text{V}$ **sans charge** ($I \\approx 0$) ne révèle pas son usure. Une pile usée affiche souvent encore $E \\approx 8{,}7\\,\\text{V}$ à vide, alors que sa résistance interne $r_i$ est montée à $20$ – $50\\,\\Omega$.',
        ar: 'فخ قياس البطارية من دون حمل — فحص بطارية 9 V بالفولتميتر وحده من دون سحب تيار (I ≈ 0) يخدعك ولا يكشف تآكلها؛ إذ قد تعرض البطارية المستهلكة E ≈ 8.7 V في الفراغ بينما تكون مقاومتها الداخلية r_i قد ارتفعت إلى 20–50 Ω.',
        en: 'The no-load voltmeter trap — checking a 9 V battery with nothing connected (I ≈ 0) hides wear. A nearly spent cell often still reads E ≈ 8.7 V open-circuit, even while its internal resistance r_i has climbed to 20–50 Ω.',
      },
      {
        fr: '### Rendement et transfert de puissance\nLe rendement vaut :\n$$\\eta = \\dfrac{R_L}{r_i + R_L}$$\nLa puissance utile dans $R_L$ est **maximale lorsque $R_L = r_i$**, mais alors $50\\,\\%$ de l’énergie est perdue en chaleur dans la pile.',
        ar: 'كفاءة نقل الطاقة — تُحسب بالعلاقة η = R_L / (r_i + R_L). وتبلغ القدرة المفيدة على الحمل R_L ذروتها عندما يتساوى R_L = r_i، غير أن 50% من الطاقة يضيع حينها على شكل حرارة داخل البطارية نفسها.',
        en: 'Transfer efficiency — efficiency equals η = R_L / (r_i + R_L). Useful load power peaks when R_L = r_i, though half of the total energy is lost as heat inside the battery itself.',
      },
    ],
    formula: '$V_{bornes} = E - r_i \\cdot I \\quad \\text{et} \\quad P_{perdue} = r_i \\cdot I^2$',
    formulaVars: [
      { symbol: '$E$', meaning: { fr: 'F.é.m. à vide de la pile', ar: 'القوة الدافعة للبطارية من دون حمل', en: 'Open-circuit battery EMF' }, unit: '$\\text{V}$' },
      { symbol: '$r_i$', meaning: { fr: 'Résistance interne de la source', ar: 'المقاومة الداخلية للمصدر', en: 'Internal source resistance' }, unit: '$\\Omega$' },
      { symbol: '$V_{bornes}$', meaning: { fr: 'Tension réellement disponible en charge', ar: 'الجهد الحقيقي المتاح عند التحميل', en: 'Actual terminal voltage under load' }, unit: '$\\text{V}$' },
    ],
    examples: [
      {
        id: 'ri-battery-sag',
        pageRef: 'Ex. 9.1',
        title: { fr: 'Pile neuve contre pile usée, en charge', ar: 'بطارية جديدة مقابل بطارية مستهلكة تحت الحمل', en: 'Fresh vs. Worn Battery Under Load' },
        summary: {
          fr: 'Augmentez $r_i$ de $0{,}5\\,\\Omega$ à $15\\,\\Omega$ et observez $V_{bornes}$ s’effondrer dès que $R_L$ tire du courant.',
          ar: 'ارفع r_i من 0.5 Ω إلى 15 Ω ولاحظ كيف ينهار V_bornes بمجرد أن يسحب الحمل R_L تياراً.',
          en: 'Raise r_i from 0.5 Ω to 15 Ω and watch V_term sag the moment R_L draws current.',
        },
        howItWorks: {
          fr: 'Une pile réelle se comporte comme une source parfaite $E_1$ suivie, en série, d’une résistance interne $r_i$ cachée dans son boîtier.\n\n- **À vide** ($R_L$ débranchée) : $I = 0$, la chute interne $r_i \\cdot I$ est nulle et les bornes affichent $E_1$.\n- **En charge** : le courant $I = \\dfrac{E_1}{r_i + R_L}$ crée une perte $U_{int} = r_i \\cdot I$ **à l’intérieur** de la pile. Il ne reste plus que $V_{bornes} = E_1 - r_i \\cdot I$ pour la charge.',
          ar: 'تتصرف البطارية الحقيقية كمصدر مثالي E₁ تليه على التوالي مقاومة داخلية r_i مخبأة داخل غلافها. في الفراغ (عند فصل R_L)، يكون I = 0؛ فلا يحدث أي هبوط داخلي وتقرأ الأقطاب الجهد الكامل E₁. لكن فور توصيل R_L، يُنتج التيار I = E₁ / (r_i + R_L) خسارة داخلية U_int = r_i · I داخل البطارية، فلا يصل إلى الحمل سوى المتبقي V_bornes = E₁ − r_i · I.',
          en: 'A real battery acts like a perfect source E₁ in series with an internal resistance r_i tucked inside its case. Open-circuit (R_L disconnected), I = 0, so the internal drop r_i · I is zero and the posts read full E₁. As soon as R_L is wired in, current I = E₁ / (r_i + R_L) creates an internal loss U_int = r_i · I inside the battery, leaving only V_term = E₁ − r_i · I for the load.',
        },
        components: ['9V', 'r_i', 'R_L'],
      },
    ],
    prediction: {
      question: {
        fr: 'Une batterie de $12\\,\\text{V}$ ($r_i = 0{,}5\\,\\Omega$) alimente un démarreur qui tire $I = 8\\,\\text{A}$ (soit $R_L = 1\\,\\Omega$). Que vaut $V_{bornes}$, mesurée aux cosses ?',
        ar: 'تغذّي بطارية 12 V (مقاومتها الداخلية r_i = 0.5 Ω) بادئ تشغيل يسحب I = 8 A (أو حملاً R_L = 1 Ω). كم يقيس الفولتميتر على أقطاب البطارية؟',
        en: 'A 12 V battery (r_i = 0.5 Ω) powers a starter drawing I = 8 A (with R_L = 1 Ω). What voltage V_term appears across its terminals?',
      },
      options: [
        { fr: '$8{,}0\\,\\text{V}$ ($V_{bornes} = 12 - 0{,}5 \\times 8$)', ar: '8.0 V  (V_bornes = 12 − 0.5 × 8)', en: '8.0 V  (V_term = 12 − 0.5 × 8)' },
        { fr: '$12{,}0\\,\\text{V}$ (la pile garde sa tension nominale)', ar: '12.0 V  (تحتفظ البطارية بجهدها الاسمي)', en: '12.0 V  (battery always holds its rated 12 V)' },
        { fr: '$16{,}0\\,\\text{V}$ (la résistance interne ajoute de la tension)', ar: '16.0 V  (المقاومة الداخلية ترفع الجهد)', en: '16.0 V  (internal resistance adds voltage)' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : $8{,}0\\,\\text{V}$.** D’après la loi des mailles :\n$$V_{bornes} = E - r_i \\cdot I = 12 - (0{,}5 \\times 8) = 8{,}0\\,\\text{V}$$\nLes $4\\,\\text{V}$ manquants **chauffent l’intérieur** de la batterie !',
        ar: 'بحسب قانون الحلقات: V_bornes = E − r_i · I = 12 − (0.5 × 8) = 8.0 V. أما الـ 4 V المفقودة فتتحوّل إلى حرارة تسخّن البطارية من الداخل.',
        en: 'By KVL: V_term = E − r_i · I = 12 − (0.5 × 8) = 8.0 V. The missing 4 V is wasted heating the inside of the battery.',
      },
    },
    teacherNote: {
      fr: '**Lien avec la pratique.** Reliez ce chapitre au test des piles au multimètre : c’est précisément pour cette raison que les testeurs de piles placent une **résistance de charge** de $10$ à $100\\,\\Omega$ pendant la mesure.',
      ar: 'اربط هذا الدرس بفحص البطاريات عملياً بالمقياس؛ فلهذا السبب تحديداً تحتوي أجهزة فحص البطاريات على مقاومة حمل من 10 Ω إلى 100 Ω أثناء القياس.',
      en: 'Connect this lesson directly to real multimeter battery checks — it is the exact reason dedicated battery testers switch in a 10 Ω to 100 Ω test load while measuring.',
    },
  },
  {
    id: 10,
    slug: 'fault-diagnosis-kvl-kcl',
    pageRef: 'Ch. 10 · Diagnostic',
    title: {
      fr: 'Dépannage au multimètre par KVL et KCL',
      ar: 'تشخيص الأعطال بالمقياس المتعدّد عبر KVL وKCL',
      en: 'Multimeter Fault Diagnosis with KVL & KCL',
    },
    subtitle: {
      fr: 'Utiliser les **signatures de tension et de courant** pour localiser, sans dessouder, une piste coupée (circuit ouvert) ou un court-circuit.',
      ar: 'استخدم دلالات الجهد والتيار لاكتشاف المسار المقطوع (الدارة المفتوحة) أو القصر الكهربائي بدقة من دون فك أي لحام.',
      en: 'Use voltage and current clues to pinpoint a broken trace (open circuit) or solder bridge (short circuit) without desoldering a single part.',
    },
    analogyTitle: {
      fr: 'Le détective de la circulation routière',
      ar: 'محقّق حركة المرور على الطريق',
      en: 'The Highway Traffic Detective',
    },
    analogyText: {
      fr: '- **Un pont coupé** bloque toutes les voitures : le flux tombe à zéro et toute la « pression » s’accumule juste devant la coupure.\n- **Un pont court-circuité**, à l’inverse, fait tomber sa propre tension à $0\\,\\text{V}$, tandis que le reste du circuit est surchargé.',
      ar: 'الجسر المقطوع يوقف كل السيارات خلفه؛ فينعدم التدفق إلى الصفر ويتجمّع كامل الضغط أمام نقطة القطع مباشرة. وفي المقابل، يُسقط القصر جهده الخاص إلى 0 V بينما يندفع تيار قوي عبر بقية الدارة.',
      en: 'A collapsed bridge stops every car behind it: traffic drops to zero while full pressure stacks up right across the gap. A shorted section drops 0 V across itself while pushing heavy surge traffic through the rest of the route.',
    },
    theory: [
      {
        fr: '### Signature d’un circuit OUVERT (en série)\n- Le courant $I$ tombe à $0{,}00\\,\\text{mA}$ **partout**.\n- Tous les composants sains passent à $U = R \\cdot 0 = 0\\,\\text{V}$.\n- $100\\,\\%$ de la tension $E$ apparaît **aux bornes de la coupure**.',
        ar: 'بصمة الدارة المفتوحة على التوالي — يهبط التيار I إلى 0.00 mA في الدارة كلها، وتقرأ كل العناصر السليمة U = R·0 = 0 V، بينما يظهر 100% من جهد المصدر E كاملاً على طرفي القطع.',
        en: 'Open-circuit clue in series — current I drops to 0.00 mA everywhere. Every healthy resistor drops U = R·0 = 0 V, so 100% of supply voltage E shows up right across the break.',
      },
      {
        fr: '### Signature d’un COURT-CIRCUIT\n- Aux bornes du composant court-circuité, la tension tombe à $0{,}00\\,\\text{V}$.\n- Les résistances restées en série voient leur chute de tension et leur courant **augmenter brutalement**.',
        ar: 'بصمة القصر الكهربائي — ينخفض الجهد على طرفي العنصر المقصور إلى 0.00 V، وفي الوقت نفسه يرتفع الجهد والتيار فجأةً في المقاومات المتبقية على التوالي.',
        en: 'Short-circuit clue — voltage across the shorted component collapses to 0.00 V. At the same time, the remaining series resistors jump sharply in both voltage drop and current.',
      },
      {
        fr: '### En parallèle, c’est l’inverse\n- Un circuit ouvert n’interrompt **qu’une seule branche**.\n- Un court-circuit sur une branche tire **tout le nœud commun** à $0\\,\\text{V}$.',
        ar: 'في التوازي ينقلب التأثير — يوقف القطع فرعاً واحداً فقط وتبقى الفروع الأخرى تعمل، أما القصر في أي فرع فيسحب جهد العقدة المشتركة كلها إلى 0 V.',
        en: 'In parallel, the roles flip — an open circuit knocks out only its own branch, whereas a short in one branch drags the entire shared node down to 0 V.',
      },
    ],
    formula: '$\\text{Ouvert : } I = 0,\\ U_{coupure} = E \\quad \\cdot \\quad \\text{Court-circuit : } U_{cc} = 0\\,\\text{V},\\ I = \\dfrac{E}{R_{restant}}$',
    formulaVars: [
      { symbol: '$U_{coupure}$', meaning: { fr: 'Tension mesurée aux bornes de la coupure', ar: 'الجهد المقاس عبر نقطة القطع', en: 'Voltage measured across open break' }, unit: '$\\text{V}$' },
      { symbol: '$U_{cc}$', meaning: { fr: 'Tension nulle aux bornes du pont de soudure', ar: 'الجهد الصفري على طرفي القصر', en: 'Zero voltage across solder short' }, unit: '$\\text{V}$' },
    ],
    examples: [
      {
        id: 'fault-series-lab',
        pageRef: 'Ex. 10.1',
        title: { fr: 'Injecteur de pannes, série (ouvert / court-circuit)', ar: 'مختبر أعطال التوالي (قطع / قصر)', en: 'Series Fault Injector (Open / Short)' },
        summary: {
          fr: 'Provoquez une coupure ou un court-circuit sur $R_2$, puis lisez les signatures au voltmètre.',
          ar: 'أحدِث قطعاً أو قصراً في R₂ واقرأ البصمة الدقيقة لكل عطل على الفولتميتر.',
          en: 'Inject an open break or a short across R₂ and read each fault’s unmistakable voltmeter clues.',
        },
        howItWorks: {
          fr: 'Dans la maille série $E_1 \\rightarrow R_1 \\rightarrow \\text{A} \\rightarrow R_2 \\rightarrow$ masse, comparez les deux pannes types :\n\n- **$R_2$ ouverte** : le courant tombe à $0\\,\\text{mA}$ partout. $R_1$ n’a plus aucune chute ($0\\,\\text{V}$), donc le nœud A monte à $E_1$ : **toute la tension de la pile** apparaît sur la coupure.\n- **$R_2$ en court-circuit** : le nœud A est tiré à $0{,}00\\,\\text{V}$. $100\\,\\%$ de $E_1$ s’applique sur $R_1$, et le courant augmente fortement.',
          ar: 'في حلقة التوالي E₁ → R₁ → A → R₂ → GND، لاحظ العطلين النموذجيين. عند حدوث عطل «قطع» في R₂، ينعدم التيار إلى 0 mA في الدارة بأكملها: فلا يقع أي هبوط على R₁ (0 V)، ويرتفع جهد العقدة A إلى E₁ ليُظهر كامل جهد البطارية على القطع. أما عند عطل «قصر» في R₂، فيُسحب جهد العقدة A إلى 0.00 V، ويتحمّل R₁ وحده 100% من E₁ مع ارتفاع حاد في التيار.',
          en: 'In series loop E₁ → R₁ → A → R₂ → GND, watch both classic faults. With an Open on R₂, current drops to 0 mA everywhere: R₁ drops 0 V and Node A floats up to full E₁, placing the entire battery across the break. With a Short across R₂, Node A is clamped to 0.00 V, placing 100% of E₁ across R₁ and spiking current.',
        },
        components: ['9V', '1kΩ', '2kΩ', 'Sonde'],
      },
      {
        id: 'fault-parallel-lab',
        pageRef: 'Ex. 10.2',
        title: { fr: 'Injecteur de pannes, parallèle', ar: 'مختبر أعطال التوازي', en: 'Parallel Fault Injector' },
        summary: {
          fr: 'Comparez la survie du circuit avec une coupure, et son effondrement total avec un court-circuit.',
          ar: 'قارن استمرار عمل الفرع السليم عند القطع مقابل انهيار الخط المشترك بالكامل عند القصر.',
          en: 'Compare how healthy branches survive an open fault versus how a short collapses the whole bus.',
        },
        howItWorks: {
          fr: 'Deux branches $R_1$ et $R_2$ sont alimentées en parallèle par le bus $V_A$.\n\n- **Coupure de $R_2$** : son courant $I_2$ tombe à $0\\,\\text{mA}$, mais $R_1$ conserve la tension $E_1$ et continue de fonctionner normalement.\n- **Court-circuit de $R_2$ vers la masse** : tout le bus $V_A$ s’effondre à $0\\,\\text{V}$ (ou la protection se déclenche), ce qui **prive aussi $R_1$** de tension.',
          ar: 'يتغذى الفرعان R₁ وR₂ على التوازي من الخط المشترك V_A. إذا تعرّض الفرع R₂ لقطع، يهبط تياره وحده I₂ إلى 0 mA بينما يحتفظ الفرع R₁ بكامل الجهد E₁ ويواصل العمل بشكل طبيعي. على العكس تماماً، إذا تعرّض R₂ لقصر نحو الأرضي، ينهار الخط المشترك V_A بأكمله إلى 0 V (أو يفعّل الحماية) ويُحرم R₁ أيضاً من التغذية.',
          en: 'Two branches R₁ and R₂ share parallel bus V_A. If R₂ opens, only I₂ drops to 0 mA while R₁ keeps full E₁ and continues operating normally. By contrast, if R₂ shorts to ground, the entire shared rail V_A collapses to 0 V (or trips protection), starving R₁ as well.',
        },
        components: ['9V', '1kΩ', '2kΩ', 'Sonde'],
      },
    ],
    prediction: {
      question: {
        fr: 'Sur une boucle série $9\\,\\text{V} \\rightarrow R_1\\ (1\\,\\text{k}\\Omega) \\rightarrow R_2\\ (2\\,\\text{k}\\Omega) \\rightarrow$ masse, vous mesurez $V_A = 9{,}00\\,\\text{V}$ entre $R_1$ et $R_2$, et $I = 0\\,\\text{mA}$. Quelle est la panne ?',
        ar: 'في حلقة توالي 9 V → R₁ (1 kΩ) → R₂ (2 kΩ) → GND، قست الجهد V_A = 9.00 V بين R₁ وR₂، وكان التيار I = 0 mA. ما هو العطل؟',
        en: 'In the series loop 9 V → R₁ (1 kΩ) → R₂ (2 kΩ) → GND, you measure V_A = 9.00 V between R₁ and R₂, and I = 0 mA. What is the fault?',
      },
      options: [
        { fr: '$R_2$ (ou la piste vers la masse) est coupée (circuit ouvert)', ar: 'المقاومة R₂ (أو المسار نحو الأرضي) مقطوعة (دارة مفتوحة)', en: 'R₂ (or its GND trace) is open-circuited' },
        { fr: '$R_2$ est en court-circuit vers la masse', ar: 'المقاومة R₂ في حالة قصر نحو الأرضي', en: 'R₂ is shorted to GND' },
        { fr: 'La pile de $9\\,\\text{V}$ est déchargée', ar: 'بطارية 9 V فارغة تماماً', en: 'The 9 V battery is dead' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : $R_2$ (ou la piste vers la masse) est coupée.**\n\n- Si $R_2$ était en court-circuit, on mesurerait $V_A = 0\\,\\text{V}$.\n- Mesurer $9\\,\\text{V}$ en A avec $I = 0\\,\\text{mA}$ prouve que $R_1$ est intacte ($0\\,\\text{V}$ à ses bornes) et que la liaison $R_2$ / masse est ouverte.',
        ar: 'لو كانت R₂ مقصورة لكانت قراءة V_A تساوي 0 V! أمّا قياس 9 V عند V_A مع I = 0 mA فيثبت أن R₁ سليمة (هبوطها 0 V) وأن القطع موجود في R₂ أو مسار الأرضي.',
        en: 'If R₂ were shorted, V_A would be 0 V. Reading 9 V at V_A with I = 0 mA proves R₁ is intact (0 V drop across it) and the break sits in R₂ or its ground path.',
      },
    },
    teacherNote: {
      fr: '**Le réflexe le plus précieux en dépannage réel** : mesurer **toute la tension d’alimentation** aux bornes d’un composant signale immédiatement une **coupure interne**.',
      ar: 'هذه أهم عادة عملية في الصيانة الحقيقية: قراءة كامل جهد التغذية على طرفي أي مكوّن تشير فوراً إلى وجود قطع داخلي فيه.',
      en: 'This is the single best real-world troubleshooting habit: seeing full supply voltage across a component immediately flags an open fault inside it.',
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
      en: 'Replace any complex linear network seen by load R_L with a single ideal battery E_th in series with one resistor R_th.',
    },
    analogyTitle: {
      fr: 'La boîte noire vue depuis la prise murale',
      ar: 'الصندوق الأسود كما يراه المأخذ الخارجي',
      en: 'The Black-Box Wall Outlet',
    },
    analogyText: {
      fr: 'Peu importe le labyrinthe de tuyaux et de pompes caché derrière le mur :\n\n- un manomètre branché **à vide** indique la pression $E_{th}$ ;\n- la **chute de pression** observée quand on ouvre le robinet donne $R_{th}$.\n\nToute charge $R_L$ voit exactement une simple maille $E_{th} + R_{th}$.',
      ar: 'مهما كان تشابك الأنابيب والمضخات خلف الجدار، يكفي أن تقيس الضغط من دون سحب لتقرأ E_th، وأن تلاحظ انخفاضه عند فتح الصنبور لتعرف R_th. بالنسبة للحمل R_L، كل ما خلف الجدار يتصرف كحلقة واحدة بسيطة E_th + R_th.',
      en: 'No matter how tangled the pipes and pumps hidden behind a wall may be, reading static pressure with the tap closed gives E_th, and measuring how pressure dips when you open the valve gives R_th. Any load R_L behaves just as if hooked up to that single E_th + R_th pair.',
    },
    theory: [
      {
        fr: '### Étape 1 : trouver $E_{th}$\nDébranchez la charge $R_L$ pour laisser les bornes A–B **ouvertes**. La tension mesurée à vide entre A et B vaut exactement $E_{th}$ (par exemple $E_1 \\cdot \\dfrac{R_2}{R_1 + R_2}$ pour un pont diviseur).',
        ar: 'الخطوة ١ (إيجاد E_th) — افصل الحمل R_L لتترك الطرفين A–B مفتوحين. الجهد المقاس في الفراغ بين A وB هو بالضبط E_th (مثلاً E₁ · R₂ / (R₁ + R₂) في مقسّم الجهد).',
        en: 'Step 1 (Find E_th) — disconnect load R_L so terminals A–B sit open. The open-circuit voltage you measure between A and B is E_th (for example, E₁ · R₂ / (R₁ + R₂) in a divider).',
      },
      {
        fr: '### Étape 2 : trouver $R_{th}$\nCharge toujours débranchée, **éteignez toutes les sources indépendantes** : chaque source de tension est remplacée par un simple fil. Calculez ensuite la résistance vue entre A et B :\n$$R_{th} = R_1 \\parallel R_2 = \\dfrac{R_1 \\cdot R_2}{R_1 + R_2}$$',
        ar: 'الخطوة ٢ (إيجاد R_th) — مع بقاء الحمل مفصولاً، أطفئ جميع المصادر المستقلة باستبدال مصادر الجهد بأسلاك توصيل عادية، ثم احسب المقاومة المكافئة بين A وB: R_th = R₁ // R₂ = (R₁ · R₂) / (R₁ + R₂).',
        en: 'Step 2 (Find R_th) — keeping R_L disconnected, turn off all independent sources by replacing ideal voltage sources with plain wires. Then compute the resistance looking back into A–B: R_th = R₁ // R₂ = (R₁ · R₂) / (R₁ + R₂).',
      },
      {
        fr: '### Étape 3 : rebrancher $R_L$\nLe circuit entier se ramène à **une maille à deux résistances** ! On obtient :\n$$V_L = E_{th} \\cdot \\dfrac{R_L}{R_{th} + R_L} \\qquad I_L = \\dfrac{E_{th}}{R_{th} + R_L}$$\nCes valeurs sont **identiques au millivolt près** à celles du réseau complet.\n\n[Schéma à insérer : à gauche, le pont diviseur complet ($E_1$, $R_1$, $R_2$) alimentant $R_L$ entre A et B ; à droite, le modèle équivalent $E_{th}$ en série avec $R_{th}$ alimentant la même $R_L$ ; $V_L$ et $I_L$ fléchés de manière identique sur les deux schémas.]',
        ar: 'الخطوة ٣ (إعادة وصل R_L) — تنكمش الشبكة بأكملها الآن إلى حلقة واحدة بمقاومتين! فتحصل على V_L = E_th · R_L / (R_th + R_L) وI_L = E_th / (R_th + R_L)، متطابقتين تماماً مع الشبكة الكاملة.',
        en: 'Step 3 (Reconnect R_L) — the entire circuit now shrinks to a single two-resistor loop! You immediately get V_L = E_th · R_L / (R_th + R_L) and I_L = E_th / (R_th + R_L), matching the full circuit down to the millivolt.',
      },
    ],
    formula: '$E_{th} = V_{vide} \\quad \\cdot \\quad R_{th} = \\dfrac{R_1 R_2}{R_1 + R_2} \\quad \\cdot \\quad V_L = E_{th} \\cdot \\dfrac{R_L}{R_{th} + R_L}$',
    formulaVars: [
      { symbol: '$E_{th}$', meaning: { fr: 'Tension de Thévenin, à vide (entre A et B)', ar: 'جهد ثيفنان في الفراغ بين A وB', en: 'Open-circuit Thévenin voltage (A–B)' }, unit: '$\\text{V}$' },
      { symbol: '$R_{th}$', meaning: { fr: 'Résistance équivalente, sources éteintes', ar: 'المقاومة المكافئة بعد إطفاء المصادر', en: 'Equivalent resistance with sources zeroed' }, unit: '$\\Omega$' },
      { symbol: '$I_N$', meaning: { fr: 'Courant de Norton $= E_{th} / R_{th}$', ar: 'تيار نورتن = E_th / R_th', en: 'Norton current = E_th / R_th' }, unit: '$\\text{mA}$' },
    ],
    examples: [
      {
        id: 'thevenin-divider',
        pageRef: 'Ex. 11.1',
        title: { fr: 'Réduction du pont diviseur (E₁, R₁, R₂)', ar: 'اختزال مقسّم الجهد إلى مكافئ ثيفنان (E₁, R₁, R₂)', en: 'Voltage Divider Thévenin Reduction (E₁, R₁, R₂)' },
        summary: {
          fr: 'Comparez le pont diviseur complet et son modèle ($E_{th}$, $R_{th}$) : $V_L$ et $I_L$ restent strictement identiques.',
          ar: 'قارن بين مقسّم الجهد الكامل ونموذج (E_th, R_th) ولاحظ تطابق V_L وI_L بدقة تامة.',
          en: 'Compare the full voltage divider against its (E_th, R_th) equivalent and watch V_L and I_L match identically.',
        },
        howItWorks: {
          fr: 'Pour simplifier le pont ($E_1$, $R_1$, $R_2$) vu par $R_L$ :\n\n1. **Débrancher $R_L$** et lire la tension à vide : $E_{th} = E_1 \\cdot \\dfrac{R_2}{R_1 + R_2}$.\n2. **Éteindre la source** : on remplace $E_1$ par un fil vers la masse. $R_1$ et $R_2$ se retrouvent alors en parallèle entre A et B : $R_{th} = R_1 \\parallel R_2$.\n3. **Rebrancher $R_L$** sur le couple ($E_{th}$, $R_{th}$) : le courant $I_L = \\dfrac{E_{th}}{R_{th} + R_L}$ et la tension $V_L$ sont strictement identiques à ceux du pont complet.',
          ar: 'لتبسيط مقسّم الجهد (E₁, R₁, R₂) كما يراه الحمل R_L، نبدأ بفصل R_L لقراءة الجهد في الفراغ E_th = E₁ · R₂ / (R₁ + R₂). بعد ذلك نستبدل البطارية E₁ بسلك مثالي نحو الأرضي، مما يضع R₁ وR₂ على التوازي بين A وB لتكون المقاومة R_th = R₁ // R₂. وأخيراً نعيد وصل R_L بالنموذج (E_th, R_th)، فيتطابق التيار I_L = E_th / (R_th + R_L) والجهد V_L تماماً مع الدارة الأصلية.',
          en: 'To simplify divider (E₁, R₁, R₂) from R_L’s viewpoint, start by disconnecting R_L to read the open-circuit voltage E_th = E₁ · R₂ / (R₁ + R₂). Next, replace ideal battery E₁ with a wire to GND, putting R₁ and R₂ in parallel across A–B so R_th = R₁ // R₂. Finally, reconnect R_L to (E_th, R_th): current I_L = E_th / (R_th + R_L) and voltage V_L stay 100% identical to the full divider.',
        },
        components: ['E₁', 'R₁', 'R₂', 'R_L'],
      },
      {
        id: 'thevenin-dual-mesh',
        pageRef: 'Ex. 11.2',
        title: { fr: 'Thévenin sur un réseau à 2 sources (E₁, E₂)', ar: 'ثيفنان لشبكة بمصدرين (E₁, E₂)', en: 'Thévenin for a 2-Source Network (E₁, E₂)' },
        summary: {
          fr: 'Réduisez un réseau actif à deux piles en une seule source $E_{th}$, grâce à Millman et à $R_{th} = R_1 \\parallel R_2$.',
          ar: 'اختزل شبكة نشطة ببطاريتين إلى مصدر وحيد E_th عبر ميلمان ومقاومة وحيدة R_th = R₁ // R₂.',
          en: 'Reduce an active two-battery network into a single E_th via Millman and R_th = R₁ // R₂.',
        },
        howItWorks: {
          fr: 'Deux sources, $E_1$ (via $R_1$) et $E_2$ (via $R_2$), alimentent ensemble le nœud de sortie A, sur lequel se branche $R_L$.\n\n1. **Tension à vide** ($R_L$ débranchée) : le théorème de Millman donne directement\n$$E_{th} = \\dfrac{E_1/R_1 + E_2/R_2}{1/R_1 + 1/R_2}$$\n2. **Résistance** : en éteignant $E_1$ et $E_2$ (mises à $0\\,\\text{V}$), $R_1$ et $R_2$ se retrouvent en parallèle vers la masse : $R_{th} = R_1 \\parallel R_2$.\n3. **Exploitation** : toute variation de $R_L$ se calcule ensuite en une seule division.',
          ar: 'يغذّي المصدران E₁ (عبر R₁) وE₂ (عبر R₂) معاً عقدة الخرج A التي يتصل بها الحمل R_L. عندما يكون R_L مفصولاً، تمنحنا مبرهنة ميلمان مباشرةً جهد الفراغ E_th = (E₁/R₁ + E₂/R₂) / (1/R₁ + 1/R₂). وبإطفاء E₁ وE₂ (إرجاعهما إلى 0 V)، تتصل R₁ وR₂ على التوازي نحو الأرضي لتعطي R_th = R₁ // R₂، وعندها يُحسب تأثير أي تغيير في R_L بقسمة واحدة بسيطة.',
          en: 'Two sources E₁ (via R₁) and E₂ (via R₂) both feed output Node A where R_L connects. With R_L disconnected, Millman’s theorem immediately delivers open-circuit voltage E_th = (E₁/R₁ + E₂/R₂) / (1/R₁ + 1/R₂). Zeroing both E₁ and E₂ to 0 V puts R₁ and R₂ in parallel to GND, giving R_th = R₁ // R₂ — so any new load R_L takes just one quick division.',
        },
        components: ['E₁', 'E₂', 'R₁', 'R₂', 'R_L'],
      },
    ],
    prediction: {
      question: {
        fr: 'Un pont diviseur avec $E_1 = 12\\,\\text{V}$, $R_1 = 2\\,\\text{k}\\Omega$ et $R_2 = 2\\,\\text{k}\\Omega$ alimente une charge $R_L = 1\\,\\text{k}\\Omega$. Quels sont $E_{th}$ et $R_{th}$, vus par $R_L$ ?',
        ar: 'مقسّم جهد E₁ = 12 V مع R₁ = 2 kΩ وR₂ = 2 kΩ يغذّي حملاً R_L = 1 kΩ. ما قيمتا E_th وR_th اللتان يراهما الحمل R_L؟',
        en: 'A 12 V divider with R₁ = 2 kΩ and R₂ = 2 kΩ feeds load R_L = 1 kΩ. What are E_th and R_th seen by R_L?',
      },
      options: [
        { fr: '$E_{th} = 6{,}0\\,\\text{V}$ et $R_{th} = 1{,}0\\,\\text{k}\\Omega$ (donc $V_L = 3{,}0\\,\\text{V}$)', ar: 'E_th = 6.0 V وR_th = 1.0 kΩ (ومن ثَم V_L = 3.0 V)', en: 'E_th = 6.0 V and R_th = 1.0 kΩ (giving V_L = 3.0 V)' },
        { fr: '$E_{th} = 6{,}0\\,\\text{V}$ et $R_{th} = 4{,}0\\,\\text{k}\\Omega$ ($R_1 + R_2$)', ar: 'E_th = 6.0 V وR_th = 4.0 kΩ (R₁ + R₂)', en: 'E_th = 6.0 V and R_th = 4.0 kΩ (R₁ + R₂)' },
        { fr: '$E_{th} = 12{,}0\\,\\text{V}$ et $R_{th} = 2{,}0\\,\\text{k}\\Omega$', ar: 'E_th = 12.0 V وR_th = 2.0 kΩ', en: 'E_th = 12.0 V and R_th = 2.0 kΩ' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : $E_{th} = 6{,}0\\,\\text{V}$ et $R_{th} = 1{,}0\\,\\text{k}\\Omega$.**\n\n1. **À vide**, le pont $2\\,\\text{k}\\Omega / 2\\,\\text{k}\\Omega$ divise $12\\,\\text{V}$ par 2 : $E_{th} = 6{,}0\\,\\text{V}$.\n2. **Source éteinte** ($E_1$ remplacée par un fil vers la masse) : $R_1$ et $R_2$ sont en parallèle, $R_{th} = 2\\,\\text{k}\\Omega \\parallel 2\\,\\text{k}\\Omega = 1{,}0\\,\\text{k}\\Omega$.\n3. **Sur $R_L = 1\\,\\text{k}\\Omega$** : $V_L = 6 \\times \\dfrac{1}{1 + 1} = 3{,}0\\,\\text{V}$ !',
        ar: 'في الفراغ، يقسم المقسّم 2k / 2k الجهد 12 V إلى النصف فتكون E_th = 6.0 V. وعند إطفاء E₁ نحو الأرضي تصبح R₁ وR₂ على التوازي، أي R_th = 2k // 2k = 1.0 kΩ. ومع R_L = 1 kΩ نحصل على V_L = 6 × 1 / (1 + 1) = 3.0 V.',
        en: 'Open-circuit, the equal 2k/2k divider halves 12 V to E_th = 6.0 V. Zeroing E₁ to GND places R₁ and R₂ in parallel so R_th = 2k // 2k = 1.0 kΩ. Across R_L = 1 kΩ, V_L = 6 × 1 / (1 + 1) = 3.0 V.',
      },
    },
    teacherNote: {
      fr: '**Démonstration.** Basculez le bouton « Modèle équivalent Thévenin » sur la platine : $V_L$ et $I_L$ ne varient **pas d’un centième de volt** après la réduction !',
      ar: 'بدّل زر «نموذج ثيفنان المكافئ» على اللوحة لترى بعينك أن V_L وI_L لا يتغيران ولو بمقدار جزء من مئة من الفولت بعد الاختزال.',
      en: 'Flip the “Thévenin Equivalent View” switch on the board to see for yourself that V_L and I_L do not budge by even a hundredth of a volt after reduction.',
    },
  },
  {
    id: 12,
    slug: 'norton-duality',
    pageRef: 'Ch. 12 · Norton',
    title: {
      fr: 'Théorème de Norton et dualité (I_N, R_N)',
      ar: 'مبرهنة نورتن والازدواجية (I_N, R_N)',
      en: 'Norton’s Theorem & Duality (I_N, R_N)',
    },
    subtitle: {
      fr: 'Transformer toute source de tension réelle en une **source de courant idéale** $I_N$, en parallèle avec sa résistance $R_N = R_{th}$.',
      ar: 'حوّل أي مصدر جهد حقيقي إلى مصدر تيار مثالي I_N موصول على التوازي مع مقاومته R_N = R_th، واكتشف التكافؤ التام مع ثيفنان.',
      en: 'Turn any real voltage source into an ideal current source I_N in parallel with resistance R_N = R_th.',
    },
    analogyTitle: {
      fr: 'Pompe à pression (Thévenin) ou pompe à débit constant (Norton)',
      ar: 'مضخة ضغط (ثيفنان) مقابل مضخة تدفق ثابت (نورتن)',
      en: 'Pressure Pump (Thévenin) vs. Constant-Flow Pump (Norton)',
    },
    analogyText: {
      fr: 'Deux installations différentes produisent **exactement le même jet** sur votre robinet de charge $R_L$ :\n\n- **Thévenin** : une citerne en hauteur, avec un tuyau étroit ;\n- **Norton** : une pompe qui impose un débit fixe $I_N$, avec une soupape de dérivation $R_N$ en parallèle.',
      ar: 'سواءً اعتمدت على خزان مرتفع بأنبوب ضيق (نموذج ثيفنان) أم على مضخة تدفع تدفقاً ثابتاً I_N مع صمام جانبي R_N على التوازي (نموذج نورتن)، فكلاهما يقدّم عند صنبور الحمل R_L التدفق والضغط نفسيهما تماماً.',
      en: 'Whether you use an elevated tank feeding a narrow pipe (Thévenin) or a constant-flow pump shunted by a bypass valve R_N in parallel (Norton), your load valve R_L sees the exact same jet and pressure either way.',
    },
    theory: [
      {
        fr: '### Étape 1 : le courant de Norton $I_N$\nCourt-circuitez (mentalement) les bornes de sortie A–B, en remplaçant $R_L$ par un fil. Le courant qui traverse ce court-circuit vaut exactement $I_N = I_{cc}$.',
        ar: 'الخطوة ١ (تيار نورتن I_N) — اقصر طرفي الخرج A–B ذهنياً باستبدال R_L بسلك توصيل مباشر. التيار المار عبر هذا القصر هو بالضبط I_N = I_cc.',
        en: 'Step 1 (Norton current I_N) — mentally short output terminals A–B together by replacing R_L with a plain wire. Whatever current flows through that short is I_N = I_cc.',
      },
      {
        fr: '### Étape 2 : la résistance de Norton $R_N$\nElle est **strictement identique à $R_{th}$** ! Charge retirée et sources indépendantes éteintes, on obtient la même résistance équivalente entre A et B : $R_N = R_{th}$.',
        ar: 'الخطوة ٢ (مقاومة نورتن R_N) — إنها مطابقة تماماً لمقاومة R_th! بعد إزالة الحمل وإطفاء المصادر المستقلة، نقيس المقاومة المكافئة نفسها R_N = R_th بين A وB.',
        en: 'Step 2 (Norton resistance R_N) — it is strictly identical to R_th. With the load removed and independent sources zeroed, you measure the exact same resistance R_N = R_th across A–B.',
      },
      {
        fr: '### Étape 3 : la dualité\nOn passe d’un modèle à l’autre grâce à la loi d’Ohm :\n$$I_N = \\dfrac{E_{th}}{R_{th}} \\qquad E_{th} = I_N \\cdot R_N$$\nAvec $R_L$ branchée, le modèle de Norton se traite par un simple **diviseur de courant** :\n$$I_L = I_N \\cdot \\dfrac{R_N}{R_N + R_L}$$',
        ar: 'الخطوة ٣ (الازدواجية المباشرة) — يمكنك الانتقال بين النموذجين بسهولة عبر قانون أوم: I_N = E_th / R_th وE_th = I_N · R_N. وعند وصل الحمل R_L يطبّق نورتن مجزئ تيار بسيطاً: I_L = I_N · R_N / (R_N + R_L).',
        en: 'Step 3 (Direct duality) — switch freely between both models using Ohm’s law: I_N = E_th / R_th and E_th = I_N · R_N. With R_L connected, Norton simply uses a current divider: I_L = I_N · R_N / (R_N + R_L).',
      },
      {
        fr: '### L’atout majeur de Norton\nQuand plusieurs branches sources sont **en parallèle**, il suffit d’additionner leurs courants de Norton, $I_{N,tot} = I_{N1} + I_{N2}$, et de combiner $R_N = R_1 \\parallel R_2$.',
        ar: 'الميزة الكبرى لنورتن — عندما تجتمع عدة فروع تغذية على التوازي، يكفي أن تجمع تيارات نورتن مباشرةً (I_N,tot = I_N1 + I_N2) وتحسب مكافئ التوازي R_N = R₁ // R₂.',
        en: 'Norton’s big advantage — whenever multiple source branches sit in parallel, you simply add their Norton currents together (I_N,tot = I_N1 + I_N2) and combine R_N = R₁ // R₂.',
      },
    ],
    formula: '$I_N = \\dfrac{E_{th}}{R_{th}} \\quad \\cdot \\quad R_N = R_{th} \\quad \\cdot \\quad I_L = I_N \\cdot \\dfrac{R_N}{R_N + R_L}$',
    formulaVars: [
      { symbol: '$I_N$', meaning: { fr: 'Courant de court-circuit de Norton', ar: 'تيار القصر لنورتن', en: 'Norton short-circuit current' }, unit: '$\\text{mA}$' },
      { symbol: '$R_N$', meaning: { fr: 'Résistance en parallèle ($= R_{th}$)', ar: 'المقاومة الموازية (= R_th)', en: 'Parallel shunt resistance (= R_th)' }, unit: '$\\Omega$' },
      { symbol: '$I_L$', meaning: { fr: 'Courant dérivé vers la charge $R_L$', ar: 'التيار المتجه إلى الحمل R_L', en: 'Current flowing into load R_L' }, unit: '$\\text{mA}$' },
    ],
    examples: [
      {
        id: 'norton-divider',
        pageRef: 'Ex. 12.1',
        title: { fr: 'Dualité sur le pont diviseur (I_N // R_N)', ar: 'الازدواجية على مقسّم الجهد (I_N // R_N)', en: 'Divider Norton Equivalent (I_N // R_N)' },
        summary: {
          fr: 'Transformez ($E_{th}$, $R_{th}$) en ($I_N$, $R_N$) et vérifiez que le diviseur de courant donne exactement les mêmes $V_L$ et $I_L$.',
          ar: 'حوّل (E_th, R_th) إلى (I_N, R_N) وتأكد أن مجزئ التيار يعطي الـ V_L والـ I_L نفسيهما تماماً.',
          en: 'Convert (E_th, R_th) into (I_N, R_N) and confirm the current divider produces the exact same V_L and I_L.',
        },
        howItWorks: {
          fr: '1. **Court-circuit de A–B.** $R_2$ se retrouve à $0\\,\\text{V}$ et tout le courant $E_1/R_1$ passe dans le court-circuit.\n2. **Modèle de Norton.** Le pont ($E_1$, $R_1$, $R_2$) se réduit donc à une source de courant $I_N = E_1/R_1$, en parallèle avec $R_N = R_1 \\parallel R_2$.\n3. **Diviseur de courant.** Au nœud A, ce débit constant $I_N$ se partage entre $R_N$ et la charge $R_L$ :\n$$I_L = I_N \\cdot \\dfrac{R_N}{R_N + R_L}$$\n\nOn retrouve exactement les mêmes $V_L$ et $I_L$ qu’avec Thévenin.',
          ar: 'إذا قصرنا الطرفين A–B معاً، يصبح الجهد على R₂ مساوياً لـ 0 V ويمر كامل التيار E₁ / R₁ في سلك القصر. لذلك يُختزل المقسّم (E₁, R₁, R₂) إلى مصدر تيار I_N = E₁ / R₁ على التوازي مع R_N = R₁ // R₂. وعند العقدة A ينقسم هذا التيار الثابت I_N بين R_N والحمل R_L وفق مجزئ التيار I_L = I_N · R_N / (R_N + R_L)، ليعطي القيم نفسها تماماً لـ V_L وI_L كما في نموذج ثيفنان.',
          en: 'Shorting terminals A–B holds R₂ at 0 V so the entire current E₁ / R₁ flows through the short. That reduces divider (E₁, R₁, R₂) to a current source I_N = E₁ / R₁ in parallel with R_N = R₁ // R₂. At Node A, steady current I_N splits between R_N and load R_L via current divider I_L = I_N · R_N / (R_N + R_L), reproducing the exact same V_L and I_L as Thévenin.',
        },
        components: ['I_N', 'R_N', 'R_L'],
      },
      {
        id: 'norton-parallel-combine',
        pageRef: 'Ex. 12.2',
        title: { fr: 'Addition de 2 sources en parallèle (I_N1 + I_N2)', ar: 'جمع مصدرين متوازيين بطريقة نورتن (I_N1 + I_N2)', en: 'Adding 2 Parallel Sources via Norton (I_N1 + I_N2)' },
        summary: {
          fr: 'Additionnez deux branches sources ($E_1/R_1 + E_2/R_2$) en un seul courant $I_{N,tot}$ pour résoudre un réseau en 3 secondes.',
          ar: 'اجمع فرعي تغذية (E₁/R₁ + E₂/R₂) في تيار واحد I_N,tot لتحل الشبكة في ثوانٍ معدودة.',
          en: 'Combine two active source branches (E₁/R₁ + E₂/R₂) into a single I_N,tot to solve the network in seconds.',
        },
        howItWorks: {
          fr: 'Deux sources, $E_1$ (via $R_1$) et $E_2$ (via $R_2$), convergent vers le nœud A.\n\n1. **Conversion.** Norton transforme chaque branche en source de courant : $I_{N1} = E_1/R_1$ et $I_{N2} = E_2/R_2$.\n2. **Addition.** Ces sources étant en parallèle sur le nœud A, leurs courants s’additionnent : $I_{N,tot} = I_{N1} + I_{N2}$. La résistance globale vaut $R_N = R_1 \\parallel R_2$.\n3. **Exploitation.** On en déduit immédiatement $E_{th} = I_{N,tot} \\cdot R_N$, puis $V_L$ et $I_L$ sur la charge $R_L$.',
          ar: 'عندما تلتقي المصدران E₁ (عبر R₁) وE₂ (عبر R₂) في العقدة A، يحوّل نورتن كل فرع فوراً إلى مصدر تيار: I_N1 = E₁ / R₁ وI_N2 = E₂ / R₂. وبما أنهما موصولان على التوازي عند العقدة A، يتجمع تياراهما مباشرةً (I_N,tot = I_N1 + I_N2) وتصبح المقاومة الكلية R_N = R₁ // R₂. ومن هنا نحسب فوراً E_th = I_N,tot · R_N ثم V_L وI_L على الحمل R_L.',
          en: 'When two sources E₁ (through R₁) and E₂ (through R₂) meet at Node A, Norton instantly converts each branch into a current source: I_N1 = E₁ / R₁ and I_N2 = E₂ / R₂. Because both branches sit in parallel at Node A, their currents add directly (I_N,tot = I_N1 + I_N2) and the combined resistance is R_N = R₁ // R₂. From there you immediately find E_th = I_N,tot · R_N, plus V_L and I_L on load R_L.',
        },
        components: ['E₁', 'E₂', 'R₁', 'R₂', 'R_L'],
      },
    ],
    prediction: {
      question: {
        fr: 'Un générateur de Thévenin a pour caractéristiques $E_{th} = 10\\,\\text{V}$ et $R_{th} = 500\\,\\Omega$. Quel est son modèle équivalent de Norton ?',
        ar: 'مولّد ثيفنان يملك E_th = 10 V وR_th = 500 Ω. ما هو نموذجه المكافئ حسب نورتن؟',
        en: 'A Thévenin source has E_th = 10 V and R_th = 500 Ω. What is its Norton equivalent model?',
      },
      options: [
        { fr: '$I_N = 20\\,\\text{mA}$ en parallèle avec $R_N = 500\\,\\Omega$', ar: 'I_N = 20 mA على التوازي مع R_N = 500 Ω', en: 'I_N = 20 mA in parallel with R_N = 500 Ω' },
        { fr: '$I_N = 20\\,\\text{mA}$ en série avec $R_N = 500\\,\\Omega$', ar: 'I_N = 20 mA على التوالي مع R_N = 500 Ω', en: 'I_N = 20 mA in series with R_N = 500 Ω' },
        { fr: '$I_N = 5\\,\\text{mA}$ en parallèle avec $R_N = 2\\,\\text{k}\\Omega$', ar: 'I_N = 5 mA على التوازي مع R_N = 2 kΩ', en: 'I_N = 5 mA in parallel with R_N = 2 kΩ' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : $I_N = 20\\,\\text{mA}$ en parallèle avec $R_N = 500\\,\\Omega$.**\n\n- $I_N = \\dfrac{E_{th}}{R_{th}} = \\dfrac{10\\,\\text{V}}{500\\,\\Omega} = 0{,}020\\,\\text{A} = 20\\,\\text{mA}$ ;\n- $R_N = R_{th} = 500\\,\\Omega$, placée **EN PARALLÈLE** avec la source de courant.',
        ar: 'نحسب التيار أولاً: I_N = E_th / R_th = 10 V / 500 Ω = 0.020 A = 20 mA، وتوضع المقاومة R_N = R_th = 500 Ω على التوازي مع مصدر التيار.',
        en: 'I_N = E_th / R_th = 10 V / 500 Ω = 0.020 A = 20 mA, with R_N = R_th = 500 Ω wired IN PARALLEL across the current source.',
      },
    },
    teacherNote: {
      fr: '**À faire remarquer.** Même à vide ($R_L$ débranchée), le modèle de Norton **dissipe de l’énergie** dans $R_N$. Pourtant, vue de l’extérieur (entre A et B), sa caractéristique tension-courant reste **strictement identique** à celle du modèle de Thévenin.\n\n[Note pédagogique : les deux modèles sont équivalents **vus des bornes A–B** seulement. Ils ne décrivent pas ce qui se passe réellement à l’intérieur du générateur : l’équivalence porte sur la relation $V_{AB}(I)$, pas sur les pertes internes.]',
      ar: 'نبّه المتعلّمين إلى أن نموذج نورتن يستهلك طاقةً داخل R_N حتى في الفراغ (عند فصل R_L)، لكن عند النظر إليه من الخارج بين الطرفين A وB يظل منحنى الجهد والتيار مطابقاً تماماً لنموذج ثيفنان.',
      en: 'Point out that even open-circuit (R_L removed), a Norton model dissipates internal power in R_N — yet looking from outside terminals A–B, its voltage-current behavior matches Thévenin identically.',
    },
  },
  {
    id: 13,
    slug: 'superposition-theorem',
    pageRef: 'Ch. 13 · Superposition',
    title: {
      fr: 'Théorème de superposition (réseaux à 2 sources)',
      ar: 'مبرهنة التراكب (تحليل الشبكات متعددة المصادر)',
      en: 'Superposition Theorem (Multi-Source Networks)',
    },
    subtitle: {
      fr: 'Résoudre un circuit à plusieurs générateurs en étudiant **chaque source isolément**, puis en **additionnant algébriquement** leurs effets.',
      ar: 'حل دارة تضمّ عدة مصادر بدراسة أثر كل مصدر وحده على انفراد، ثم جمع الجهود والتيارات الناتجة جبرياً مع مراعاة الإشارة.',
      en: 'Solve a multi-source circuit by analyzing each generator on its own first, then adding their effects algebraically.',
    },
    analogyTitle: {
      fr: 'Deux vagues qui se croisent dans un canal',
      ar: 'موجتان تتلاقيان في قناة مائية',
      en: 'Two Ripples Crossing in a Channel',
    },
    analogyText: {
      fr: 'Deux pierres tombent dans un bassin. La hauteur de l’eau en un point A est simplement **la somme** de la vague créée par la pierre 1 seule et de la vague créée par la pierre 2 seule.',
      ar: 'إذا سقط حجران في حوض خطي هادئ، فإن ارتفاع الماء الكلي عند النقطة A يساوي ببساطة مجموع الموجة التي يصنعها الحجر الأول وحده مع الموجة التي يصنعها الحجر الثاني وحده.',
      en: 'Drop two stones into a linear basin, and the total water height at point A is simply the wave caused by stone 1 alone added to the wave caused by stone 2 alone.',
    },
    theory: [
      {
        fr: '### Le principe de linéarité\nDans tout circuit composé uniquement de **résistances et de sources indépendantes**, chaque potentiel $V_A$ et chaque courant $I_k$ varie **proportionnellement** aux sources.',
        ar: 'مبدأ الخطية — في أي دارة تتكوّن من مقاومات ومصادر مستقلة فقط، يتغيّر جهد كل عقدة V_A وتيار كل فرع I_k بتناسب خطي مباشر مع مساهمات المصادر.',
        en: 'Principle of linearity — in any circuit built strictly from resistors and independent sources, every node voltage V_A and branch current I_k scales linearly with the active sources.',
      },
      {
        fr: '### Comment « éteindre » une source\n- **Source de tension** mise à $0\\,\\text{V}$ : elle devient un **fil** (court-circuit). Surtout, ne débranchez pas la branche !\n- **Source de courant** mise à $0\\,\\text{A}$ : elle devient au contraire un **circuit ouvert**.',
        ar: 'كيف «نُطفئ» مصدراً؟ — عند ضبط مصدر جهد على 0 V يصبح سلك توصيل عادياً (قصراً): إياك أن تقطع الفرع! أما مصدر التيار عند ضبطه على 0 A فيصبح على العكس دارةً مفتوحة.',
        en: 'How to turn a source off — setting a voltage source to 0 V turns it into a plain wire (short circuit) — never leave its branch hanging open! By contrast, setting a current source to 0 A turns it into an open break.',
      },
      {
        fr: '### La méthode en 3 temps\n1. Calculez $V_A\'$ et $I\'$ avec $E_1$ seule ($E_2 = 0\\,\\text{V}$).\n2. Calculez $V_A\'\'$ et $I\'\'$ avec $E_2$ seule ($E_1 = 0\\,\\text{V}$).\n3. Additionnez **avec les signes** : $V_A = V_A\' + V_A\'\'$ et $I_k = I_k\' + I_k\'\'$.',
        ar: 'الطريقة في ٣ خطوات — احسب أولاً V_A\' وI\' عند تشغيل E₁ وحدها (مع إطفاء E₂ = 0 V). ثم احسب V_A\'\' وI\'\' عند تشغيل E₂ وحدها (مع إطفاء E₁ = 0 V). وأخيراً اجمع القيم بإشاراتها: V_A = V_A\' + V_A\'\' وI_k = I_k\' + I_k\'\'.',
        en: '3-step recipe — first solve V_A\' and I\' with E₁ active alone (E₂ = 0 V). Next, solve V_A\'\' and I\'\' with E₂ active alone (E₁ = 0 V). Finally, add both signed results together: V_A = V_A\' + V_A\'\' and I_k = I_k\' + I_k\'\'.',
      },
      {
        fr: '### Attention aux puissances !\nLa superposition s’applique aux **tensions** et aux **courants**, mais **jamais directement aux puissances**, car $P = R \\cdot I^2$ n’est pas une relation linéaire.',
        ar: 'انتبه عند حساب القدرة — ينطبق التراكب على الجهود (V) والتيارات (I)، لكنه لا ينطبق أبداً على القدرة الكهربائية مباشرةً لأن العلاقة P = R·I² غير خطية.',
        en: 'Watch out for power! Superposition works for voltages (V) and currents (I), but never directly for power, because P = R·I² is non-linear.',
      },
    ],
    formula: '$V_A = V_A(E_1 \\text{ seule}) + V_A(E_2 \\text{ seule}) \\quad \\cdot \\quad I_k = I_k\' + I_k\'\' \\quad (P \\neq P\' + P\'\')$',
    formulaVars: [
      { symbol: '$V_A\'$', meaning: { fr: 'Contribution au nœud A de $E_1$ seule ($E_2 = 0\\,\\text{V}$)', ar: 'مساهمة E₁ وحدها في جهد العقدة A (E₂ = 0 V)', en: 'Node A contribution from E₁ alone (E₂ = 0 V)' }, unit: '$\\text{V}$' },
      { symbol: '$V_A\'\'$', meaning: { fr: 'Contribution au nœud A de $E_2$ seule ($E_1 = 0\\,\\text{V}$)', ar: 'مساهمة E₂ وحدها في جهد العقدة A (E₁ = 0 V)', en: 'Node A contribution from E₂ alone (E₁ = 0 V)' }, unit: '$\\text{V}$' },
      { symbol: '$I_3$', meaning: { fr: 'Courant réel total $I_3\' + I_3\'\'$ dans $R_3$', ar: 'التيار الحقيقي الكلي I₃\' + I₃\'\' في R₃', en: 'True combined current I₃\' + I₃\'\' through R₃' }, unit: '$\\text{mA}$' },
    ],
    examples: [
      {
        id: 'superposition-sum',
        pageRef: 'Ex. 13.1',
        title: { fr: 'Addition directe de 2 contributions (E₁ + E₂)', ar: 'جمع مباشر لمساهمتين (E₁ + E₂)', en: 'Direct Addition of 2 Contributions (E₁ + E₂)' },
        summary: {
          fr: 'Basculez entre « $E_1$ seule », « $E_2$ seule » et « Les deux » : vous constaterez que $V_A\' + V_A\'\' = V_A$ au centième près.',
          ar: 'بدّل بين «E₁ وحدها» و«E₂ وحدها» و«كلاهما معاً» وشاهد أن V_A\' + V_A\'\' = V_A بدقة تصل إلى جزء من مئة من الفولت.',
          en: 'Switch between “E₁ only”, “E₂ only”, and “Both active” to watch V_A\' + V_A\'\' equal V_A to the hundredth of a volt.',
        },
        howItWorks: {
          fr: 'Réseau symétrique : $R_1 = R_2 = R_3 = 1\\,\\text{k}\\Omega$.\n\n1. **$E_1 = 12\\,\\text{V}$ seule** ($E_2$ remplacée par un fil) : $R_2$ et $R_3$ forment $500\\,\\Omega$ en parallèle vers la masse. $E_1$ voit un diviseur $1\\,\\text{k}\\Omega / 500\\,\\Omega$, d’où $V_A\' = 4{,}00\\,\\text{V}$.\n2. **$E_2 = 6\\,\\text{V}$ seule** ($E_1$ mise à $0\\,\\text{V}$) : $R_1 \\parallel R_3 = 500\\,\\Omega$, d’où $V_A\'\' = 2{,}00\\,\\text{V}$.\n3. **Les deux sources actives** : le nœud A s’établit exactement à $V_A = 4{,}00 + 2{,}00 = 6{,}00\\,\\text{V}$, et $I_3 = 4{,}00 + 2{,}00 = 6{,}00\\,\\text{mA}$.\n\n[Note pédagogique : pour le premier calcul, $V_A\' = 12 \\times \\dfrac{500}{1000 + 500} = 4{,}00\\,\\text{V}$ ; pour le second, $V_A\'\' = 6 \\times \\dfrac{500}{1000 + 500} = 2{,}00\\,\\text{V}$.]',
          ar: 'في هذه الشبكة المتماثلة (R₁ = R₂ = R₃ = 1 kΩ)، عندما يعمل E₁ = 12 V وحده (بعد استبدال E₂ بسلك إلى 0 V)، تشكّل R₂ وR₃ معاً مقاومة 500 Ω على التوازي نحو الأرضي. عندئذٍ يرى E₁ مقسّم جهد 1 kΩ / 500 Ω فيعطي V_A\' = 4.00 V. وبعدها مع تشغيل E₂ = 6 V وحده (وإرجاع E₁ إلى 0 V)، تساوي R₁ // R₃ أيضاً 500 Ω فتعطي V_A\'\' = 2.00 V. ومع عمل المصدرين معاً، يستقر جهد العقدة A تماماً عند V_A = 4.00 + 2.00 = 6.00 V وI₃ = 4.00 + 2.00 = 6.00 mA.',
          en: 'In this symmetric network (R₁ = R₂ = R₃ = 1 kΩ), when E₁ = 12 V runs alone (with E₂ replaced by a wire to 0 V), R₂ and R₃ form 500 Ω in parallel to GND. E₁ then sees a 1 kΩ / 500 Ω divider, producing V_A\' = 4.00 V. Next, with E₂ = 6 V alone (E₁ set to 0 V), R₁ // R₃ equals 500 Ω and produces V_A\'\' = 2.00 V. With both sources active together, Node A settles cleanly at V_A = 4.00 + 2.00 = 6.00 V and I₃ = 4.00 + 2.00 = 6.00 mA.',
        },
        components: ['E₁', 'E₂', 'R₁', 'R₂', 'R₃'],
      },
      {
        id: 'superposition-opposing',
        pageRef: 'Ex. 13.2',
        title: { fr: 'Courants partiels de signes opposés', ar: 'تيارات جزئية متعاكسة الإشارة', en: 'Opposing Partial Branch Currents' },
        summary: {
          fr: 'Observez comment $E_1$ pousse du courant à rebours dans $R_2$ ($-I_2\'$), et comment l’addition algébrique avec $+I_2\'\'$ le corrige automatiquement.',
          ar: 'شاهد كيف يدفع E₁ تياراً عكسياً في R₂ (−I₂\')، وكيف يضبط الجمع الجبري مع +I₂\'\' الاتجاه النهائي تلقائياً.',
          en: 'See how E₁ drives reverse current through R₂ (−I₂\'), and how adding +I₂\'\' algebraically yields the true direction automatically.',
        },
        howItWorks: {
          fr: 'Ici, $E_1 = 15\\,\\text{V}$ est bien plus forte que $E_2 = 3\\,\\text{V}$, et les résistances sont dissymétriques.\n\n1. **État « $E_1$ seule »** : le courant $I_2\'$ est négatif ; il s’écoule de A vers la masse à travers $R_2$.\n2. **État « $E_2$ seule »** : $E_2$ injecte au contraire un courant positif $I_2\'\'$, de $R_2$ vers A.\n3. **Superposition** : la somme algébrique $I_2 = I_2\' + I_2\'\'$ reste **négative**.\n\n**Interprétation** : dans le circuit réel, $E_1$ impose $V_A > E_2$ et **refoule** du courant dans la branche 2.',
          ar: 'مع تفوّق E₁ = 15 V بوضوح على E₂ = 3 V وتفاوت قيم المقاومات، يُظهر وضع «E₁ وحدها» تياراً سالباً I₂\' يتجه من A عبر R₂ نحو الأرضي. أما في وضع «E₂ وحدها»، فيحقن E₂ على العكس تياراً موجباً I₂\'\' من R₂ نحو A. وعند تراكب الحالتين معاً، يبقى المجموع الجبري I₂ = I₂\' + I₂\'\' سالباً؛ ما يثبت أن E₁ يفرض في الدارة الحقيقية V_A > E₂ ويدفع التيار عكسياً داخل الفرع الثاني.',
          en: 'With E₁ = 15 V much stronger than E₂ = 3 V and unequal resistors, “E₁ only” reveals a negative current I₂\' flowing from Node A down through R₂ to ground. Under “E₂ only”, E₂ pushes a positive current I₂\'\' from R₂ back into Node A instead. When you combine both states, the algebraic sum I₂ = I₂\' + I₂\'\' stays negative — proving that in the real circuit, E₁ forces V_A > E₂ and pushes current backward into branch 2.',
        },
        components: ['E₁ (15V)', 'E₂ (3V)', 'R₁', 'R₂', 'R₃'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans un circuit linéaire à 2 sources, $E_1$ seule donne $I_3\' = +4\\,\\text{mA}$ et $E_2$ seule donne $I_3\'\' = +2\\,\\text{mA}$. Quelle est la puissance dans $R_3$ ($1\\,\\text{k}\\Omega$) lorsque les deux sources agissent ensemble ?',
        ar: 'في دارة خطية بمصدرين، يعطي E₁ وحده تياراً I₃\' = +4 mA ويعطي E₂ وحده تياراً I₃\'\' = +2 mA. ما القدرة المتبددة في R₃ (1 kΩ) عند عمل المصدرين معاً؟',
        en: 'In a linear 2-source circuit, E₁ alone gives I₃\' = +4 mA and E₂ alone gives I₃\'\' = +2 mA. How much power does R₃ (1 kΩ) dissipate when both sources act together?',
      },
      options: [
        { fr: '$36\\,\\text{mW}$ (car $I_3 = 4 + 2 = 6\\,\\text{mA}$, donc $P = R \\cdot I_3^2 = 1\\,\\text{k}\\Omega \\times 0{,}006^2$)', ar: '36 mW (لأن I₃ = 4 + 2 = 6 mA، ومن ثَم P = R·I₃² = 1k × 0.006²)', en: '36 mW (since I₃ = 4 + 2 = 6 mA, P = R·I₃² = 1k × 0.006²)' },
        { fr: '$20\\,\\text{mW}$ (somme de $P\' = 16\\,\\text{mW}$ et $P\'\' = 4\\,\\text{mW}$)', ar: '20 mW (مجموع P\' = 16 mW وP\'\' = 4 mW)', en: '20 mW (sum of P\' = 16 mW and P\'\' = 4 mW)' },
        { fr: '$12\\,\\text{mW}$', ar: '12 mW', en: '12 mW' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : $36\\,\\text{mW}$.**\n\n1. On additionne **d’abord les courants** : $I_3 = 4 + 2 = 6\\,\\text{mA}$.\n2. On calcule **ensuite** la puissance : $P = 1000 \\times (0{,}006)^2 = 36\\,\\text{mW}$.\n\nEt non $16 + 4 = 20\\,\\text{mW}$ !',
        ar: 'اجمع التيارات أولاً (I₃ = 4 + 2 = 6 mA)، وبعدها فقط احسب القدرة: P = 1000 × (0.006)² = 36 mW، وليس 16 + 4 mW أبداً!',
        en: 'Add the currents first (I₃ = 4 + 2 = 6 mA), and only then calculate power: P = 1,000 × (0.006)² = 36 mW — never 16 + 4 mW.',
      },
    },
    teacherNote: {
      fr: '**Conseil.** Utilisez les trois boutons de mode (« $E_1$ seule », « $E_2$ seule », « Superposition réelle ») pour faire calculer $V_A\' + V_A\'\'$ de tête, avant d’afficher le résultat final.',
      ar: 'استفد من أزرار الأوضاع الثلاثة («E₁ وحدها»، «E₂ وحدها»، «التراكب الفعلي») لتحسب V_A\' + V_A\'\' ذهنياً قبل إظهار النتيجة النهائية.',
      en: 'Use the three mode buttons (“E₁ only”, “E₂ only”, “Full Superposition”) to work out V_A\' + V_A\'\' in your head before revealing the combined circuit.',
    },
  },
  {
    id: 14,
    slug: 'mixed-series-parallel',
    pageRef: 'Ch. 14 · Mixte & Adaptation',
    title: {
      fr: 'Circuits mixtes série-parallèle et adaptation',
      ar: 'الدارات المختلطة (توالي–توازي) ومواءمة القدرة',
      en: 'Mixed Series–Parallel Circuits & Power Matching',
    },
    subtitle: {
      fr: 'Réduire **étape par étape** un réseau combinant série et parallèle, et découvrir le **théorème du transfert maximal de puissance**.',
      ar: 'اختزل أي شبكة تجمع بين التوالي والتوازي خطوةً بخطوة، واكتشف شرط نقل أقصى قدرة ممكنة إلى الحمل.',
      en: 'Simplify networks mixing series and parallel resistors step by step — and discover the Maximum Power Transfer theorem.',
    },
    analogyTitle: {
      fr: 'Un tronc commun suivi d’une fourche à 2 canaux',
      ar: 'مجرى رئيسي واحد يتفرّع إلى قناتين متوازيتين',
      en: 'One Main Trunk Feeding a Twin Fork',
    },
    analogyText: {
      fr: 'Toute l’eau traverse d’abord l’étranglement $R_1$ (en série), puis arrive à l’embranchement A, où elle se répartit entre deux sorties parallèles $R_2$ et $R_3$, vers le bassin à $0\\,\\text{V}$.',
      ar: 'يمر الماء كله أولاً عبر الممر الضيق R₁ (على التوالي)، ثم يصل إلى المفترق A حيث ينقسم بين مخرجين متوازيين R₂ وR₃ نحو الحوض السفلي 0 V.',
      en: 'All water squeezes through upstream choke R₁ (in series) first, then reaches fork A where it divides between two parallel outlets R₂ and R₃ down to the 0 V basin.',
    },
    theory: [
      {
        fr: '### Règle d’or de la réduction\nOn simplifie toujours **de l’intérieur vers l’extérieur** :\n\n1. calculer d’abord le bloc parallèle : $R_{23} = \\dfrac{R_2 \\cdot R_3}{R_2 + R_3}$ ;\n2. l’ajouter ensuite en série avec $R_1$ : $R_{eq} = R_1 + R_{23}$.',
        ar: 'القاعدة الذهبية للاختزال — بسّط الشبكة دائماً من الداخل نحو الخارج. احسب أولاً مكافئ الكتلة المتوازية R₂₃ = (R₂ · R₃) / (R₂ + R₃)، ثم اجمعه على التوالي مع R₁ لتجد R_eq = R₁ + R₂₃.',
        en: 'Golden reduction rule — always simplify from the inside out. Collapse parallel pair R₂₃ = (R₂ · R₃) / (R₂ + R₃) first, then add series resistor R₁ onto it: R_eq = R₁ + R₂₃.',
      },
      {
        fr: '### Remonter les calculs\n- Courant total : $I_1 = \\dfrac{E_1}{R_{eq}}$ ;\n- chute dans $R_1$ : $U_1 = R_1 \\cdot I_1$ ;\n- potentiel du nœud A : $V_A = E_1 - U_1 = R_{23} \\cdot I_1$.',
        ar: 'تتبّع القيم خطوةً بخطوة — يساوي التيار الكلي I₁ = E₁ / R_eq، مما يعطيك الهبوط U₁ = R₁ · I₁، ومن ثَم يستقر جهد العقدة A عند V_A = E₁ − U₁ = R₂₃ · I₁.',
        en: 'Working back up the ladder — total current is I₁ = E₁ / R_eq, giving voltage drop U₁ = R₁ · I₁. That places Node A at V_A = E₁ − U₁ = R₂₃ · I₁.',
      },
      {
        fr: '### Division du courant au nœud A\n$R_2$ et $R_3$ sont en parallèle sous la même tension $V_A$ : on obtient $I_2 = V_A / R_2$ et $I_3 = V_A / R_3$, avec exactement $I_1 = I_2 + I_3$ (loi des nœuds).',
        ar: 'توزيع التيار عند العقدة A — بما أن R₂ وR₃ موصولتان على التوازي تحت الجهد نفسه V_A، نحسب I₂ = V_A / R₂ وI₃ = V_A / R₃، مع تحقق I₁ = I₂ + I₃ بدقة (قانون العقد).',
        en: 'Splitting current at Node A — since R₂ and R₃ sit in parallel across the same voltage V_A, their currents are I₂ = V_A / R₂ and I₃ = V_A / R₃, summing cleanly to I₁ = I₂ + I₃ by KCL.',
      },
      {
        fr: '### Transfert maximal de puissance\nPour une source $E_1$ associée à une résistance série $R_1$, la puissance reçue par la charge $R_{23}$ est **maximale lorsque $R_{23} = R_1$**. Elle vaut alors :\n$$P_{max} = \\dfrac{E_1^2}{4 R_1}$$\navec un rendement de $50\\,\\%$.',
        ar: 'مواءمة أقصى قدرة — لمصدر E₁ ذي مقاومة متسلسلة R₁، تبلغ القدرة التي يستقبلها الحمل R₂₃ حدّها الأقصى عندما يتطابق R₂₃ = R₁ تماماً. عندها تصل القدرة إلى P_max = E₁² / (4·R₁)، بكفاءة 50%.',
        en: 'Maximum power transfer — for a source E₁ behind series resistor R₁, power delivered to load block R₂₃ peaks when R₂₃ = R₁. At that match point, P_max = E₁² / (4·R₁) with 50% efficiency.',
      },
    ],
    formula: '$R_{23} = \\dfrac{R_2 R_3}{R_2 + R_3} \\quad \\cdot \\quad R_{eq} = R_1 + R_{23} \\quad \\cdot \\quad P_{max} \\Leftrightarrow R_{23} = R_1$',
    formulaVars: [
      { symbol: '$R_{23}$', meaning: { fr: 'Résistance équivalente du bloc parallèle $R_2 \\parallel R_3$', ar: 'المقاومة المكافئة للكتلة المتوازية R₂ // R₃', en: 'Equivalent resistance of parallel block R₂ // R₃' }, unit: '$\\Omega$' },
      { symbol: '$R_{eq}$', meaning: { fr: 'Résistance totale vue par $E_1$ ($R_1 + R_{23}$)', ar: 'المقاومة الكلية التي يراها المصدر E₁ (R₁ + R₂₃)', en: 'Total resistance seen by E₁ (R₁ + R₂₃)' }, unit: '$\\Omega$' },
      { symbol: '$P_{load}$', meaning: { fr: 'Puissance dissipée dans le bloc $R_2 \\parallel R_3$', ar: 'القدرة المتبددة في كتلة الحمل (R₂ // R₃)', en: 'Power delivered to load block (R₂ // R₃)' }, unit: '$\\text{mW}$' },
    ],
    examples: [
      {
        id: 'mixed-r1-plus-r2r3',
        pageRef: 'Ex. 14.1',
        title: { fr: 'Échelle mixte classique : R₁ + (R₂ // R₃)', ar: 'سلم مختلط تقليدي: R₁ + (R₂ // R₃)', en: 'Classic Mixed Ladder: R₁ + (R₂ // R₃)' },
        summary: {
          fr: 'Réduisez $R_2 \\parallel R_3$, trouvez $R_{eq}$, remontez jusqu’au potentiel $V_A$ et vérifiez simultanément la loi des mailles et la loi des nœuds.',
          ar: 'اختزل R₂ // R₃، وأوجد R_eq، ثم احسب جهد العقدة V_A وتأكد من تحقق KVL وKCL معاً.',
          en: 'Collapse R₂ // R₃, find R_eq, solve midpoint V_A, and check both KVL and KCL at the same time.',
        },
        howItWorks: {
          fr: 'Montage : $R_1 = 1\\,\\text{k}\\Omega$ en série, suivie de deux résistances en parallèle $R_2 = 2\\,\\text{k}\\Omega$ et $R_3 = 2\\,\\text{k}\\Omega$.\n\n1. **Bloc parallèle** : $R_{23} = 2\\,\\text{k}\\Omega \\parallel 2\\,\\text{k}\\Omega = 1\\,\\text{k}\\Omega$.\n2. **Résistance totale** : la pile de $12\\,\\text{V}$ voit $R_{eq} = 1\\,\\text{k}\\Omega + 1\\,\\text{k}\\Omega = 2\\,\\text{k}\\Omega$.\n3. **Courant total** : $I_1 = \\dfrac{12\\,\\text{V}}{2\\,\\text{k}\\Omega} = 6{,}0\\,\\text{mA}$.\n4. **Tensions** : $R_1$ prend $U_1 = 6{,}0\\,\\text{V}$ et laisse $V_A = 6{,}0\\,\\text{V}$ aux deux branches parallèles.\n5. **Partage** : celles-ci se répartissent exactement $I_2 = 3{,}0\\,\\text{mA}$ et $I_3 = 3{,}0\\,\\text{mA}$.',
          ar: 'عند ربط R₁ = 1 kΩ على التوالي مع مقاومتين متوازيتين R₂ = 2 kΩ وR₃ = 2 kΩ، يصبح مكافئ التوازي R₂₃ = 2k // 2k = 1 kΩ. لذلك ترى البطارية 12 V مقاومة كلية R_eq = 1k + 1k = 2 kΩ فتدفع I₁ = 12 V / 2 kΩ = 6.0 mA. تأخذ R₁ هبوطاً قدره U₁ = 6.0 V وتترك V_A = 6.0 V على الفرعين المتوازيين، فينقسم التيار بالتساوي: I₂ = 3.0 mA وI₃ = 3.0 mA.',
          en: 'With series R₁ = 1 kΩ feeding parallel resistors R₂ = 2 kΩ and R₃ = 2 kΩ, the parallel pair equals R₂₃ = 2k // 2k = 1 kΩ. The 12 V battery therefore sees R_eq = 1k + 1k = 2 kΩ and delivers I₁ = 12 V / 2 kΩ = 6.0 mA. R₁ drops U₁ = 6.0 V and leaves V_A = 6.0 V across both parallel branches, splitting evenly into I₂ = 3.0 mA and I₃ = 3.0 mA.',
        },
        components: ['E₁', 'R₁', 'R₂', 'R₃'],
      },
      {
        id: 'mixed-max-power',
        pageRef: 'Ex. 14.2',
        title: { fr: 'Théorème du transfert maximal (R₂₃ = R₁)', ar: 'مبرهنة مواءمة القدرة القصوى (R₂₃ = R₁)', en: 'Maximum Power Transfer (R₂₃ = R₁)' },
        summary: {
          fr: 'Faites glisser $R_2$ ou $R_3$ autour de la valeur d’équilibre $R_{23} = R_1 = 1\\,\\text{k}\\Omega$ : $P_{charge}$ diminue de part et d’autre du maximum !',
          ar: 'حرّك R₂ أو R₃ حول نقطة التوازن R₂₃ = R₁ = 1 kΩ وراقب هبوط قدرة الحمل P_charge على جانبي القمة.',
          en: 'Sweep R₂ or R₃ above and below R₂₃ = R₁ = 1 kΩ and watch load power fall away on both sides of the peak.',
        },
        howItWorks: {
          fr: '- **$R_{23}$ trop petite** : le courant $I_1$ est fort, mais $V_A$ s’effondre vers $0\\,\\text{V}$ ; la puissance $P = V_A \\cdot I_1$ reste faible.\n- **$R_{23}$ trop grande** : $V_A$ monte vers $12\\,\\text{V}$, mais $I_1$ devient minuscule ; $P$ est faible, là aussi.\n- **Le compromis optimal** qui maximise $V_A \\times I_1$ est atteint lorsque la charge équivalente égale $R_1$ ($R_2 \\parallel R_3 = R_1 = 1\\,\\text{k}\\Omega$) : on obtient $V_A = 6\\,\\text{V}$, $I_1 = 6\\,\\text{mA}$ et $P_{max} = 36{,}0\\,\\text{mW}$.\n\n[Note pédagogique : on retrouve ce résultat avec la formule du cours : $P_{max} = \\dfrac{E_1^2}{4 R_1} = \\dfrac{12^2}{4 \\times 1000} = 36\\,\\text{mW}$.]',
          ar: 'إذا كانت R₂₃ صغيرة جداً يكون التيار I₁ قوياً لكن الجهد V_A ينهار قرب 0 V، فتبقى القدرة P = V_A · I₁ صغيرة. وإذا كانت R₂₃ كبيرة جداً يرتفع V_A نحو 12 V لكن التيار I₁ يتضاءل، فتبقى القدرة ضعيفة أيضاً. ويحدث التوازن المثالي الذي يعظّم الجداء V_A × I₁ عندما تساوي المقاومة المكافئة للحمل قيمة R₁ (R₂ // R₃ = R₁ = 1 kΩ): عندها يبلغ V_A = 6 V وI₁ = 6 mA، وتصل القدرة إلى ذروتها P_max = 36.0 mW.',
          en: 'If R₂₃ is too small, current I₁ runs high but V_A collapses near 0 V, keeping load power P = V_A · I₁ low. If R₂₃ is too large, V_A climbs toward 12 V while I₁ shrinks to a trickle, leaving power low again. The sweet spot that maximizes V_A × I₁ hits precisely when the equivalent load matches R₁ (R₂ // R₃ = R₁ = 1 kΩ), yielding V_A = 6 V, I₁ = 6 mA, and P_max = 36.0 mW.',
        },
        components: ['E₁', 'R₁ (Source)', 'R₂ // R₃ (Charge)'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans un circuit mixte alimenté en $12\\,\\text{V}$, avec $R_1 = 1\\,\\text{k}\\Omega$ en série suivie de $R_2 = 2\\,\\text{k}\\Omega$ en parallèle avec $R_3 = 2\\,\\text{k}\\Omega$, quelle est la résistance équivalente totale $R_{eq}$ ?',
        ar: 'في دارة مختلطة مغذّاة بجهد 12 V، مع R₁ = 1 kΩ على التوالي متبوعةً بـ R₂ = 2 kΩ على التوازي مع R₃ = 2 kΩ، ما قيمة المقاومة المكافئة الكلية R_eq؟',
        en: 'In a 12 V mixed circuit with R₁ = 1 kΩ in series followed by R₂ = 2 kΩ in parallel with R₃ = 2 kΩ, what is the total equivalent resistance R_eq?',
      },
      options: [
        { fr: '$2{,}0\\,\\text{k}\\Omega$ (car $2\\,\\text{k} \\parallel 2\\,\\text{k} = 1\\,\\text{k}$, puis $1\\,\\text{k} + 1\\,\\text{k} = 2\\,\\text{k}$)', ar: '2.0 kΩ (لأن 2k // 2k = 1k، ثم 1k + 1k = 2k)', en: '2.0 kΩ (since 2k // 2k = 1k, then 1k + 1k = 2k)' },
        { fr: '$5{,}0\\,\\text{k}\\Omega$ ($1\\,\\text{k} + 2\\,\\text{k} + 2\\,\\text{k}$)', ar: '5.0 kΩ (1k + 2k + 2k)', en: '5.0 kΩ (1k + 2k + 2k)' },
        { fr: '$1{,}5\\,\\text{k}\\Omega$', ar: '1.5 kΩ', en: '1.5 kΩ' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : $2{,}0\\,\\text{k}\\Omega$.**\n\n1. $R_2 \\parallel R_3 = \\dfrac{2\\,\\text{k} \\times 2\\,\\text{k}}{2\\,\\text{k} + 2\\,\\text{k}} = 1{,}0\\,\\text{k}\\Omega$.\n2. On ajoute $R_1$ en série : $R_{eq} = 1{,}0 + 1{,}0 = 2{,}0\\,\\text{k}\\Omega$.\n3. D’où $I_1 = 6\\,\\text{mA}$.',
        ar: 'أولاً نحسب التوازي: R₂ // R₃ = (2k × 2k) / (2k + 2k) = 1.0 kΩ. ثم نضيف R₁ على التوالي: R_eq = 1.0 + 1.0 = 2.0 kΩ، أي بتيار I₁ = 6 mA.',
        en: 'First R₂ // R₃ = (2k × 2k) / (2k + 2k) = 1.0 kΩ. Adding series R₁ gives R_eq = 1.0 + 1.0 = 2.0 kΩ, which yields I₁ = 6 mA.',
      },
    },
    teacherNote: {
      fr: '**Conseil.** Sur l’exemple 14.2, faites doubler puis diviser par deux la valeur de $R_3$ : les élèves verront aussitôt que la puissance transmise à la charge **diminue dans les deux cas** dès qu’on s’écarte de $R_{23} = R_1$.',
      ar: 'في المثال 14.2، ضاعف قيمة R₃ ثم اقسمها على اثنين؛ سيتضح فوراً أن القدرة الواصلة إلى الحمل تتناقص في الاتجاهين بمجرد الابتعاد عن الشرط R₂₃ = R₁.',
      en: 'In Ex. 14.2, try doubling and then halving R₃ — you will immediately see power delivered to the load fall off in either direction as soon as you leave R₂₃ = R₁.',
    },
  },
  {
    id: 15,
    slug: 'rc-transient-tau',
    pageRef: 'Ch. 15 · Circuits RC',
    title: {
      fr: 'Circuits RC en régime variable (τ = R · C)',
      ar: 'دارات RC في النظام العابر وثابت الزمن (τ = R · C)',
      en: 'RC Transient Circuits & Time Constant (τ = R · C)',
    },
    subtitle: {
      fr: 'Appliquer la loi des mailles **à chaque instant** $t$ pendant la charge et la décharge d’un condensateur : $E = R \\cdot i(t) + u_C(t)$.',
      ar: 'تعلّم كيف ينطبق قانون الحلقات في كل لحظة زمنية t أثناء شحن المكثف وتفريغه: E = R·i(t) + u_C(t).',
      en: 'Apply KVL at every single instant t as a capacitor charges and discharges: E = R·i(t) + u_C(t).',
    },
    analogyTitle: {
      fr: 'Un réservoir élastique rempli à travers un goulot R',
      ar: 'خزّان مرن يمتلئ عبر عنق ضيّق R',
      en: 'Filling an Elastic Tank Through a Narrow Neck R',
    },
    analogyText: {
      fr: '1. **À $t = 0$**, le réservoir $C$ est vide ($u_C = 0\\,\\text{V}$) : toute la pression $E$ s’applique sur le goulot $R$, et le débit $i(0)$ est **maximal**.\n2. **Ensuite**, à mesure que le niveau $u_C$ monte, l’écart $E - u_C$ diminue : le remplissage **ralentit progressivement**.',
      ar: 'عند البداية تماماً (t = 0)، يكون الخزان C فارغاً (u_C = 0 V). لذلك ينصبّ كامل الضغط E على العنق R ويكون التدفق i(0) عند ذروته. ومع ارتفاع المنسوب u_C تدريجياً، يقل الفارق E − u_C ويتباطأ الامتلاء شيئاً فشيئاً.',
      en: 'Right at the start (t = 0), tank C is empty (u_C = 0 V), so full supply pressure E pushes across neck R and starting flow i(0) is at maximum. As level u_C rises, pressure gap E − u_C narrows and filling slows down gradually.',
    },
    theory: [
      {
        fr: '### La loi des mailles, à chaque instant\nLa loi des mailles reste vraie à **tout instant** $t$ de la charge :\n$$E_1 = u_R(t) + u_C(t) \\quad \\text{avec} \\quad u_R(t) = R_1 \\cdot i(t)$$\n[Schéma à insérer : maille série $E_1$, $R_1$, $C$ ; interrupteur K ; courant $i(t)$ fléché dans le sens de la charge ; $u_R(t)$ fléchée aux bornes de $R_1$ et $u_C(t)$ aux bornes de $C$, toutes deux en convention récepteur.]',
        ar: 'قانون الحلقات في كل جزء من الثانية — يظل قانون الحلقات صحيحاً في كل لحظة t أثناء الشحن: E₁ = u_R(t) + u_C(t)، حيث u_R(t) = R₁ · i(t).',
        en: 'KVL at every millisecond — Kirchhoff’s voltage law stays true at every instant t during charging: E₁ = u_R(t) + u_C(t), with u_R(t) = R₁ · i(t).',
      },
      {
        fr: '### La constante de temps $\\tau = R_1 \\cdot C$\nExprimée en **secondes** (avec $R$ en $\\Omega$ et $C$ en farads), elle mesure la **rapidité** du circuit. À $t = 1\\tau$, le condensateur atteint exactement $63{,}2\\,\\%$ de $E_1$, car $1 - e^{-1} \\approx 0{,}632$.',
        ar: 'ثابت الزمن τ = R₁ · C — يُقاس بالثواني (بضرب R بالأوم في C بالفاراد) ويعبّر عن سرعة استجابة الدارة. فعند اللحظة t = 1τ يبلغ جهد المكثف 63.2% بالضبط من جهد المصدر E₁ (أي 1 − e⁻¹ ≈ 0.632).',
        en: 'Time constant τ = R₁ · C — measured in seconds (with R in Ω and C in farads), τ sets how fast the circuit responds. At t = 1τ, the capacitor reaches exactly 63.2% of E₁ (1 − e⁻¹ ≈ 0.632).',
      },
      {
        fr: '### Le régime permanent à $5\\tau$\nÀ $t = 5\\tau$, $e^{-5} \\approx 0{,}0067$ : la charge atteint $99{,}3\\,\\%$ (et il ne reste que $0{,}7\\,\\%$ lors d’une décharge). En pratique, on considère que le régime transitoire d’un circuit RC est **terminé après $5\\tau$**.',
        ar: 'الاستقرار الكامل عند 5τ — عند t = 5τ تكون قيمة e⁻⁵ ≈ 0.0067، وهو ما يعادل 99.3% من الشحن الكامل (أو بقاء 0.7% فقط أثناء التفريغ). وعملياً نعتبر أن مرحلة الانتقال انتهت بعد 5τ.',
        en: 'Steady state at 5τ — by t = 5τ, e⁻⁵ ≈ 0.0067, leaving the capacitor 99.3% charged (or down to 0.7% during discharge). In practice, an RC transition is considered complete after 5τ.',
      },
      {
        fr: '### Continuité de $u_C$\nLa tension aux bornes d’un condensateur **ne peut jamais varier instantanément**. En décharge (source mise à $0\\,\\text{V}$) :\n$$u_C(t) = E_1 \\cdot e^{-t/\\tau}$$\net le courant s’inverse ($u_R = -u_C$).\n\n[Note pédagogique : la tension $u_C$ est continue car l’énergie stockée, $\\tfrac{1}{2} C u_C^2$, ne peut pas varier instantanément : cela exigerait une puissance infinie.]',
        ar: 'استمرارية الجهد u_C — لا يمكن للجهد على طرفي المكثف أن يقفز لحظياً أبداً. وعند التفريغ (عند خفض المصدر إلى 0 V)، يتناقص u_C(t) وفق E₁ · e^(−t/τ) وينعكس اتجاه التيار بحيث يصبح u_R = −u_C.',
        en: 'Continuity of u_C — voltage across a capacitor can never jump instantaneously. During discharge (supply switched to 0 V), u_C(t) decays along E₁ · e^(−t/τ) while current reverses direction (u_R = −u_C).',
      },
    ],
    formula: '$\\tau = R \\cdot C \\quad \\cdot \\quad \\text{Charge : } u_C(t) = E\\left(1 - e^{-t/\\tau}\\right) \\quad \\cdot \\quad \\text{Décharge : } u_C(t) = E\\,e^{-t/\\tau}$',
    formulaVars: [
      { symbol: '$\\tau$', meaning: { fr: 'Constante de temps $R_1 \\times C$', ar: 'ثابت الزمن R₁ × C', en: 'Time constant R₁ × C' }, unit: '$\\text{s}$' },
      { symbol: '$u_C(t)$', meaning: { fr: 'Tension instantanée du condensateur', ar: 'الجهد اللحظي على طرفي المكثف', en: 'Instantaneous capacitor voltage' }, unit: '$\\text{V}$' },
      { symbol: '$u_R(t)$', meaning: { fr: 'Chute dans $R_1$, égale à $E_1 - u_C(t)$ pendant la charge', ar: 'الهبوط اللحظي على R₁ = E₁ − u_C(t) أثناء الشحن', en: 'Drop across R₁ = E₁ − u_C(t) during charge' }, unit: '$\\text{V}$' },
    ],
    examples: [
      {
        id: 'rc-charge-tau',
        pageRef: 'Ex. 15.1',
        title: { fr: 'Charge exponentielle et point clé t = 1τ (63,2 %)', ar: 'الشحن الأسي والنقطة المفتاحية t = 1τ (63.2%)', en: 'Exponential Charge & Key Point t = 1τ (63.2%)' },
        summary: {
          fr: 'Déplacez le curseur temporel $t/\\tau$ de $0$ à $5\\tau$ : $u_C$ monte tandis que $u_R$ et $i(t)$ décroissent, avec toujours $u_R + u_C = E_1$.',
          ar: 'حرّك منزلق الزمن t/τ من 0 إلى 5τ وراقب ارتفاع u_C بينما ينخفض u_R وi(t) مع بقاء u_R + u_C = E₁ دائماً.',
          en: 'Drag the time slider t/τ from 0 to 5τ and watch u_C rise as u_R and i(t) decay, always preserving u_R + u_C = E₁.',
        },
        howItWorks: {
          fr: 'Données : $E_1 = 10\\,\\text{V}$, $R_1 = 2\\,\\text{k}\\Omega$, $C = 470\\,\\mu\\text{F}$.\n\n1. **Constante de temps** : $\\tau = 2000 \\times 0{,}00047 = 0{,}94\\,\\text{s}$.\n2. **À $t = 0$** : le condensateur est vide et se comporte comme un court-circuit ($u_C = 0\\,\\text{V}$). $R_1$ reçoit toute la tension, et $i(0) = 5{,}0\\,\\text{mA}$.\n3. **À $t = 1\\tau$** ($0{,}94\\,\\text{s}$) : $u_C$ atteint $6{,}32\\,\\text{V}$ ($63{,}2\\,\\%$), tandis que $u_R$ tombe à $3{,}68\\,\\text{V}$.\n4. **À $t = 5\\tau$** ($4{,}70\\,\\text{s}$) : $u_C$ vaut $9{,}93\\,\\text{V}$ et le courant devient quasi nul.',
          ar: 'مع E₁ = 10 V وR₁ = 2 kΩ وC = 470 µF، يبلغ ثابت الزمن τ = 2000 × 0.00047 = 0.94 s. عند t = 0 يكون المكثف فارغاً ويتصرف مؤقتاً كقصر (u_C = 0 V)، فتتحمّل R₁ الجهد كله ويكون التيار الابتدائي i(0) = 5.0 mA. وعند t = 1τ (0.94 s) يبلغ u_C قيمة 6.32 V (63.2%) بينما يهبط u_R إلى 3.68 V. وأخيراً عند t = 5τ (4.70 s) يصل u_C إلى 9.93 V ويكاد التيار يتلاشى.',
          en: 'With E₁ = 10 V, R₁ = 2 kΩ, and C = 470 µF, the time constant is τ = 2,000 × 0.00047 = 0.94 s. At t = 0, the empty capacitor acts like a momentary short (u_C = 0 V), so R₁ takes the whole supply and i(0) = 5.0 mA. At t = 1τ (0.94 s), u_C reaches 6.32 V (63.2%) while u_R falls to 3.68 V. By t = 5τ (4.70 s), u_C stands at 9.93 V and current nearly vanishes.',
        },
        components: ['E₁ (10V)', 'R₁ (2kΩ)', 'C (470µF)'],
      },
      {
        id: 'rc-discharge-5tau',
        pageRef: 'Ex. 15.2',
        title: { fr: 'Décharge du condensateur et seuil des 5τ', ar: 'تفريغ المكثف وعتبة 5τ', en: 'Capacitor Discharge & 5τ Threshold' },
        summary: {
          fr: 'Source retirée ($0\\,\\text{V}$) : le condensateur se vide dans $R_1$. À $1\\tau$, il reste $36{,}8\\,\\%$ ; à $5\\tau$, il ne reste que $0{,}7\\,\\%$.',
          ar: 'بعد إرجاع المصدر إلى 0 V، يفرّغ المكثف شحنته عبر R₁: عند 1τ يتبقّى 36.8%، وعند 5τ لا يبقى سوى 0.7%.',
          en: 'With the source switched off (0 V), the capacitor drains through R₁: 36.8% remains at 1τ, falling to 0.7% at 5τ.',
        },
        howItWorks: {
          fr: '1. **Situation initiale.** Le condensateur est chargé à $10\\,\\text{V}$. Dès que l’alimentation est basculée à $0\\,\\text{V}$, il devient **l’unique source** de la maille.\n2. **Loi des mailles.** Elle impose $0 - u_R(t) - u_C(t) = 0$, soit $u_R(t) = -u_C(t)$ : le courant s’écoule **en sens inverse**, vers la masse, à travers $R_1$.\n3. **Évolution.** Après $1\\tau$, il reste $3{,}68\\,\\text{V}$ ($36{,}8\\,\\%$) ; à $5\\tau$, le condensateur est pratiquement déchargé ($0{,}07\\,\\text{V}$).',
          ar: 'يبدأ المكثف مشحوناً بجهد 10 V، فيصبح هو المصدر الوحيد في الحلقة بمجرد تحويل التغذية إلى 0 V. عندئذٍ يفرض قانون الحلقات 0 − u_R(t) − u_C(t) = 0، أي u_R(t) = −u_C(t)، فينعكس اتجاه التيار عائداً عبر R₁ نحو الأرضي. بعد مرور 1τ يتبقى 3.68 V (36.8%)، وعند 5τ يصبح المكثف شبه فارغ تماماً (0.07 V).',
          en: 'Starting pre-charged to 10 V, the capacitor becomes the sole energy source in the loop the moment the supply switches to 0 V. KVL enforces 0 − u_R(t) − u_C(t) = 0, or u_R(t) = −u_C(t), driving current backward through R₁ toward ground. After 1τ, 3.68 V (36.8%) remains; by 5τ, the capacitor is practically empty at 0.07 V.',
        },
        components: ['R₁', 'C (Chargé)', 'Chrono t/τ'],
      },
    ],
    prediction: {
      question: {
        fr: 'Un condensateur initialement vide est chargé sous $10\\,\\text{V}$ à travers $R = 10\\,\\text{k}\\Omega$, avec $C = 100\\,\\mu\\text{F}$. Quelle tension $u_C$ aura-t-il après $1{,}0$ seconde ?',
        ar: 'مكثف فارغ في البداية يُشحن من مصدر 10 V عبر R = 10 kΩ وC = 100 µF. كم يصبح جهده u_C بعد مرور 1.0 ثانية؟',
        en: 'An initially empty capacitor charges from a 10 V source through R = 10 kΩ and C = 100 µF. What voltage u_C will it reach after 1.0 second?',
      },
      options: [
        { fr: '$6{,}32\\,\\text{V}$ (car $\\tau = 10\\,\\text{k}\\Omega \\times 100\\,\\mu\\text{F} = 1{,}0\\,\\text{s}$, donc $t = 1\\tau$, soit $63{,}2\\,\\%$)', ar: '6.32 V (لأن τ = 10k × 100 µF = 1.0 s، أي t = 1τ = 63.2%)', en: '6.32 V (since τ = 10k × 100 µF = 1.0 s, so t = 1τ = 63.2%)' },
        { fr: '$5{,}00\\,\\text{V}$ (la moitié de $10\\,\\text{V}$)', ar: '5.00 V (نصف جهد 10 V)', en: '5.00 V (half of 10 V)' },
        { fr: '$10{,}0\\,\\text{V}$ (charge instantanée)', ar: '10.0 V (شحن فوري لحظي)', en: '10.0 V (instant full charge)' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : $6{,}32\\,\\text{V}$.**\n\n1. $\\tau = 10\\,000\\,\\Omega \\times 100 \\times 10^{-6}\\,\\text{F} = 1{,}0\\,\\text{s}$ !\n2. À $t = 1\\tau$, la charge atteint toujours $1 - e^{-1} \\approx 63{,}2\\,\\%$ de la tension finale.\n3. Soit $0{,}632 \\times 10\\,\\text{V} = 6{,}32\\,\\text{V}$.',
        ar: 'نحسب ثابت الزمن أولاً: τ = 10 000 Ω × 100×10⁻⁶ F = 1.0 s! وعند t = 1τ يبلغ الشحن دائماً 1 − e⁻¹ ≈ 63.2% من الجهد النهائي، أي 6.32 V.',
        en: 'τ = 10,000 Ω × 100×10⁻⁶ F = 1.0 s. At t = 1τ, charging always reaches 1 − e⁻¹ ≈ 63.2% of the final voltage, which equals 6.32 V.',
      },
    },
    teacherNote: {
      fr: '**À faire observer** sur le graphe « Schéma & Bilan » : la **tangente à l’origine** ($t = 0$) coupe l’asymptote $E_1$ exactement à l’instant $t = \\tau$ !',
      ar: 'انتبه على الرسم البياني في تبويب «المخطط والنتائج» إلى أن المماس عند لحظة البداية (t = 0) يقطع خط الاستقرار E₁ عند اللحظة t = τ بالضبط.',
      en: 'Notice on the “Schematic & Totals” graph that the tangent line drawn right at the start (t = 0) hits the steady-state E₁ line at t = τ.',
    },
  },
];
