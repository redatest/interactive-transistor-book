import { ChapterDef } from '../types';

export const KIRCHHOFF_CHAPTERS: ChapterDef[] = [
  {
    id: 1,
    slug: 'series-resistors',
    pageRef: 'Ch. 1 · Série',
    title: {
      fr: 'Résistances en Série : Additionner les Obstacles',
      ar: 'المقاومات على التوالي: جمع العوائق الكهربائية',
      en: 'Resistors in Series: Adding Obstacles Together',
    },
    subtitle: {
      fr: 'Avant d’aborder les circuits à plusieurs mailles, découvrez pourquoi des résistances placées bout à bout additionnent leurs valeurs (R_eq = R₁ + R₂) et freinent d’autant le courant.',
      ar: 'قبل الانتقال إلى الدارات متعددة الحلقات، اكتشف لماذا تُجمع قيم المقاومات الموصولة الواحدة تلو الأخرى (R_eq = R₁ + R₂) وكيف تزيد من كبح التيار.',
      en: 'Before diving into multi-loop networks, discover why resistors wired end-to-end add directly (R_eq = R₁ + R₂) and slow the current down together.',
    },
    analogyTitle: {
      fr: 'Deux passages étroits à la queue leu leu',
      ar: 'ممرّان ضيّقان متتاليان في طريق واحد',
      en: 'Two Narrow Toll Gates in a Single Lane',
    },
    analogyText: {
      fr: 'Imaginez une route à une seule voie où chaque voiture doit franchir un premier rétrécissement R₁, puis un second R₂. Comme il n’existe aucun raccourci, chaque électron subit les deux freins l’un après l’autre. La résistance totale s’additionne donc (R_eq = R₁ + R₂) et le débit I diminue.',
      ar: 'تخيّل طريقاً بمسرب واحد تضطر فيه كل سيارة إلى عبور ممر ضيق أول R₁ ثم ممر ضيق ثانٍ R₂. ولأنه لا يوجد أي مسار جانبي بديل، يواجه كل إلكترون العائقين واحداً تلو الآخر. لذلك تُجمع المقاومتان معاً (R_eq = R₁ + R₂) وينخفض التدفق العام I.',
      en: 'Picture a single-lane road where every car has to squeeze through narrow gate R₁ and then immediately through gate R₂. Since there is no side detour, every electron meets both obstacles back-to-back. Total opposition adds up (R_eq = R₁ + R₂), and the overall flow I drops.',
    },
    theory: [
      {
        fr: 'Reconnaître un montage SÉRIE — Deux résistances sont en série lorsqu’elles sont reliées bout à bout par un fil unique, sans aucun embranchement entre elles. Le même courant I traverse donc obligatoirement R₁, R₂ et R₃.',
        ar: 'كيف تتعرّف التوصيل على التوالي — تكون المقاومات على التوالي عندما تتصل الواحدة تلو الأخرى بسلك وحيد دون أي تفرّع بينها، فيضطر التيار نفسه I إلى المرور عبر R₁ وR₂ وR₃ جميعاً.',
        en: 'Spotting a SERIES layout — resistors are in series when they connect end-to-end along a single wire with no branching junction in between. The exact same current I must pass through R₁, R₂, and R₃.',
      },
      {
        fr: 'Calcul de la résistance équivalente — On additionne simplement les valeurs : R_eq = R₁ + R₂ (+ R₃). Pour vérifier votre calcul d’un coup d’œil, retenez que R_eq est toujours strictement plus grande que la plus grande des résistances.',
        ar: 'حساب المقاومة المكافئة — نجمع القيم ببساطة: R_eq = R₁ + R₂ (+ R₃). وللتأكد من حسابك بنظرة سريعة، تذكّر أن R_eq تكون دائماً أكبر تماماً من أكبر مقاومة منفردة.',
        en: 'Finding total resistance — simply add the values together: R_eq = R₁ + R₂ (+ R₃). As a quick sanity check, your total R_eq will always be strictly larger than the single largest resistor.',
      },
      {
        fr: 'Partage de tension et de puissance — Comme le courant I est identique partout, la loi d’Ohm (U_k = R_k · I) montre que la plus grosse résistance prend la plus grande chute de tension. C’est donc aussi elle qui chauffe le plus (P_k = R_k · I²).',
        ar: 'توزيع الجهد والحرارة — لأن التيار I متطابق في السلسلة كلها، يُظهر قانون أوم (U_k = R_k · I) أن المقاومة الأكبر تستحوذ على أكبر هبوط في الجهد، ولذلك تسخن أكثر من غيرها (P_k = R_k · I²).',
        en: 'Sharing voltage and heat — because the same current I flows everywhere, Ohm’s law (U_k = R_k · I) guarantees that the largest resistor takes the biggest voltage drop and sheds the most heat (P_k = R_k · I²).',
      },
      {
        fr: 'Astuce d’atelier — En pratique, on associe des résistances en série pour obtenir une valeur absente de sa boîte (par exemple 1 kΩ + 2,2 kΩ = 3,2 kΩ). On le fait aussi pour répartir la chaleur sur deux résistances identiques.',
        ar: 'حيلة من الورشة — عملياً، نوصل المقاومات على التوالي للحصول على قيمة غير متوفرة في صندوقنا (مثل 1 kΩ + 2.2 kΩ = 3.2 kΩ)، أو لتوزيع الحرارة على مقاومتين متماثلتين.',
        en: 'Workbench tip — in real projects, you can wire resistors in series to make a value missing from your parts box (such as 1 kΩ + 2.2 kΩ = 3.2 kΩ), or to share heat across two identical bodies.',
      },
    ],
    formula: 'R_eq = R₁ + R₂ (+ R₃)   ·   I = E / R_eq   ·   U_k = R_k · I',
    formulaVars: [
      { symbol: 'R_eq', meaning: { fr: 'Résistance équivalente totale (somme)', ar: 'المقاومة المكافئة الكلية (المجموع)', en: 'Total equivalent series resistance' }, unit: 'Ω' },
      { symbol: 'I', meaning: { fr: 'Courant identique dans toute la chaîne', ar: 'التيار المشترك في السلسلة كلها', en: 'Common series current' }, unit: 'mA' },
      { symbol: 'U₁, U₂', meaning: { fr: 'Tensions individuelles (U₁ + U₂ = E)', ar: 'هبوط الجهد على كل مقاومة', en: 'Individual resistor drops' }, unit: 'V' },
    ],
    examples: [
      {
        id: 'series-res-combine',
        pageRef: 'Ex. 1.1',
        title: { fr: 'Fabriquer 3 kΩ avec 1 kΩ + 2 kΩ', ar: 'تركيب 3kΩ من 1kΩ + 2kΩ', en: 'Building 3 kΩ from 1 kΩ + 2 kΩ' },
        summary: {
          fr: 'Deux résistances bout à bout forment un bloc équivalent de 3,0 kΩ qui limite la pile 9 V à exactement 3,00 mA.',
          ar: 'مقاومتان متتاليتان تشكّلان كتلةً مكافئة قدرها 3.0 kΩ تحدّ تيار بطارية 9 V عند 3.00 mA بالضبط.',
          en: 'Two end-to-end resistors act together as a 3.0 kΩ block, holding a 9 V battery cleanly at 3.00 mA.',
        },
        howItWorks: {
          fr: 'R₁ (1 kΩ) et R₂ (2 kΩ) sont câblées à la suite entre +9 V et la masse. Vue de la pile E₁, la chaîne équivaut à une résistance unique R_eq = R₁ + R₂ = 3 000 Ω et tire donc I = 9 V / 3 000 Ω = 3,00 mA. Ce même courant provoque U₁ = 3,00 V aux bornes de R₁ et le double (U₂ = 6,00 V) aux bornes de R₂, dont la somme redonne bien 9 V.',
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
          fr: 'Deux résistances égales en série donnent R_eq = 2·R (4,4 kΩ), divisent la tension par 2 et doublent la capacité thermique.',
          ar: 'مقاومتان متساويتان على التوالي تعطيان R_eq = 2·R (4.4 kΩ)، وتقسّمان الجهد إلى النصف مع مضاعفة القدرة على تحمّل الحرارة.',
          en: 'Two equal series resistors yield R_eq = 2·R (4.4 kΩ), split the voltage 50/50, and double the thermal headroom.',
        },
        howItWorks: {
          fr: 'Avec R₁ = R₂ = 2,2 kΩ sous 12 V, la résistance équivalente double exactement : R_eq = 4,4 kΩ, et le courant tombe à I = 12 V / 4,4 kΩ ≈ 2,73 mA. Comme les deux résistances sont identiques, chacune prend exactement la moitié de la tension (U₁ = U₂ = 6,00 V) et la moitié de la chaleur totale. C’est une astuce très courante pour éviter qu’une seule résistance ne surchauffe ou ne dépasse sa tension limite.',
          ar: 'عند اختيار R₁ = R₂ = 2.2 kΩ تحت 12 V، تتضاعف المقاومة المكافئة بالضبط لتصبح R_eq = 4.4 kΩ، وينخفض التيار إلى I = 12 V / 4.4 kΩ ≈ 2.73 mA. وبما أن المقاومتين متطابقتان، تأخذ كل واحدة نصف الجهد تماماً (U₁ = U₂ = 6.00 V) ونصف الحرارة الكلية. وتُستخدم هذه الحيلة كثيراً لحماية مقاومة واحدة من السخونة الزائدة أو تجاوز حد جهدها.',
          en: 'With equal legs R₁ = R₂ = 2.2 kΩ across 12 V, equivalent resistance doubles cleanly to R_eq = 4.4 kΩ and current falls to I = 12 V / 4.4 kΩ ≈ 2.73 mA. Because both parts are identical, each drops half the voltage (U₁ = U₂ = 6.00 V) and absorbs half the heat — a practical trick whenever one resistor alone would run too hot or exceed its voltage rating.',
        },
        components: ['12V', '2.2kΩ', '2.2kΩ', 'R_eq 4.4kΩ'],
      },
      {
        id: 'series-res-3chain',
        pageRef: 'Ex. 1.3',
        title: { fr: 'Chaîne à 3 résistances (ajustement précis)', ar: 'سلسلة من 3 مقاومات (توليف دقيق)', en: '3-Resistor Series Trim Chain' },
        summary: {
          fr: 'Additionnez R₁ (1 kΩ) + R₂ (2,2 kΩ) + R₃ (1,5 kΩ) = 4,7 kΩ et observez comment R₃ ajuste finement le courant total.',
          ar: 'اجمع R₁ (1 kΩ) + R₂ (2.2 kΩ) + R₃ (1.5 kΩ) = 4.7 kΩ وراقب كيف تتيح R₃ ضبط التيار الكلي بدقة.',
          en: 'Add R₁ (1 kΩ) + R₂ (2.2 kΩ) + R₃ (1.5 kΩ) = 4.7 kΩ and watch R₃ fine-tune the overall loop current.',
        },
        howItWorks: {
          fr: 'Les trois résistances forment une seule chaîne continue de R_eq = R₁ + R₂ + R₃ = 4,7 kΩ sous 12 V, soit I ≈ 2,55 mA. Faites glisser R₃ vers le haut : R_eq augmente régulièrement et le courant ralentit en même temps dans toute la boucle, preuve qu’aucune charge ne s’accumule. Chaque résistance crée ensuite une chute de tension U_k proportionnelle à sa valeur.',
          ar: 'تشكّل المقاومات الثلاث سلسلةً متواصلة بمجموع R_eq = R₁ + R₂ + R₃ = 4.7 kΩ تحت 12 V، أي بتيار يقارب I ≈ 2.55 mA. حرّك R₃ للأعلى وستلاحظ أن R_eq تزيد بانتظام بينما يتباطأ التيار في الوقت نفسه عبر الحلقة كلها، ما يؤكد أن الشحنات لا تتجمع في أي نقطة. كما تُحدث كل مقاومة هبوط جهد U_k يتناسب مع قيمتها.',
          en: 'All three resistors form one unbroken chain totaling R_eq = R₁ + R₂ + R₃ = 4.7 kΩ across 12 V, giving I ≈ 2.55 mA. Slide R₃ higher: R_eq grows smoothly while current slows down everywhere in the loop at the same instant, showing that charge never piles up. Each resistor then takes a voltage drop U_k proportional to its size.',
        },
        components: ['12V', '1kΩ', '2.2kΩ', '1.5kΩ'],
      },
    ],
    prediction: {
      question: {
        fr: 'Vous avez une résistance R₁ = 1 kΩ sous 10 V (I = 10 mA). Vous ajoutez R₂ = 4 kΩ EN SÉRIE avec R₁. Que devient la résistance équivalente R_eq et le courant ?',
        ar: 'لديك مقاومة R₁ = 1kΩ على 10V (تيار 10mA). أضفت مقاومة R₂ = 4kΩ على التوالي معها. كم تصبح R_eq والتيار الجديد؟',
        en: 'You start with R₁ = 1 kΩ across 10 V (10 mA). You add R₂ = 4 kΩ IN SERIES with R₁. What become R_eq and loop current?',
      },
      options: [
        { fr: 'R_eq = 5 kΩ et le courant chute à 2,0 mA', ar: 'R_eq = 5kΩ وينخفض التيار إلى 2.0mA', en: 'R_eq = 5 kΩ and current drops to 2.0 mA' },
        { fr: 'R_eq = 800 Ω et le courant grimpe à 12,5 mA', ar: 'R_eq = 800Ω ويرتفع التيار إلى 12.5mA', en: 'R_eq = 800 Ω and current rises to 12.5 mA' },
        { fr: 'R_eq = 4 kΩ car seule la plus grande compte', ar: 'R_eq = 4kΩ لأن الكبيرة فقط تؤثر', en: 'R_eq = 4 kΩ because only the largest counts' },
      ],
      correctIndex: 0,
      explanation: {
        fr: 'En série, les résistances s’additionnent : R_eq = 1 kΩ + 4 kΩ = 5 kΩ (> 4 kΩ). Donc I = 10 V / 5 kΩ = 2,0 mA, soit 5 fois moins qu’avant !',
        ar: 'في التوصيل على التوالي تُجمع المقاومات: R_eq = 1 kΩ + 4 kΩ = 5 kΩ (وهي أكبر من 4 kΩ). ومن ثَم يصبح التيار I = 10 V / 5 kΩ = 2.0 mA، أي أقل بـ ٥ مرات مما كان عليه.',
        en: 'In series, resistors add directly: R_eq = 1 kΩ + 4 kΩ = 5 kΩ (> 4 kΩ). Therefore I = 10 V / 5 kΩ = 2.0 mA — five times smaller than before.',
      },
    },
    teacherNote: {
      fr: 'Avant d’introduire la loi des mailles, faites tester aux élèves l’ajout de R₂ puis de R₃ en série. Ils comprendront immédiatement que « en série = obstacle plus long = moins de courant ».',
      ar: 'قبل شرح قانون الحلقات رسمياً، دع الطلاب يجرّبون إضافة R₂ ثم R₃ على التوالي؛ سيفهمون فوراً أن «التوالي = عائق أطول = تيار أقل».',
      en: 'Before introducing formal KVL, let learners experiment with sliding R₂ and R₃ in series — they immediately see that “series = longer obstacle = less current.”',
    },
  },
  {
    id: 2,
    slug: 'parallel-resistors',
    pageRef: 'Ch. 2 · Parallèle',
    title: {
      fr: 'Résistances en Parallèle : Multiplier les Chemins',
      ar: 'المقاومات على التوازي: فتح مسارات إضافية',
      en: 'Resistors in Parallel: Opening Extra Paths',
    },
    subtitle: {
      fr: 'Pourquoi brancher une résistance en plus sur la même tension DIMINUE la résistance totale (R_eq < min R_i) et augmente le débit global.',
      ar: 'لماذا يؤدي وصل مقاومة إضافية على التوازي تحت الجهد نفسه إلى خفض المقاومة الكلية (R_eq < أصغر R_i) وزيادة التدفق الإجمالي للتيار؟',
      en: 'Why wiring an extra resistor across the same voltage REDUCES total resistance (R_eq < smallest R_i) and boosts overall current.',
    },
    analogyTitle: {
      fr: 'Ouvrir de nouvelles voies au péage d’autoroute',
      ar: 'فتح مسارات جديدة عند محطة تحصيل الطريق السريع',
      en: 'Opening Extra Highway Toll Lanes',
    },
    analogyText: {
      fr: 'Imaginez un péage bloqué avec une seule file étroite R₁. Si vous ouvrez à côté une deuxième file R₂ (même un peu étroite), les voitures disposent désormais de deux passages simultanés entre l’entrée (+E) et la sortie (0 V). Le bouchon diminue donc toujours : R_eq est forcément inférieure à la file la plus rapide !',
      ar: 'تخيّل محطة مرور مزدحمة بمسرب ضيق وحيد R₁. إذا فتحتَ بجانبه مسرباً ثانياً R₂ — حتى لو كان أضيق قليلاً — فسيصبح أمام السيارات ممرّان متزامنان بين المدخل (+E) والمخرج (0 V). لذلك يقلّ الازدحام دائماً، وتكون المقاومة المكافئة R_eq أصغر حتماً من أسرع مسرب بمفرده.',
      en: 'Picture a backed-up toll plaza with only one narrow lane R₁. If you open a second lane R₂ beside it — even a fairly narrow one — cars immediately have two simultaneous routes from +E to 0 V. Traffic congestion always drops, which is why R_eq is always smaller than even the fastest single lane.',
    },
    theory: [
      {
        fr: 'Reconnaître un montage PARALLÈLE — Toutes les résistances ont leurs deux extrémités reliées aux mêmes deux nœuds (le bus +E en haut et GND 0 V en bas). Elles reçoivent donc obligatoirement la même tension U₁ = U₂ = E.',
        ar: 'تعرّف التوصيل على التوازي — ترتبط أطراف كل المقاومات بين العقدتين نفسيهما (الخط الموجب +E في الأعلى والأرضي 0 V في الأسفل)، ولذلك تتلقى جميعها حتماً الجهد نفسه U₁ = U₂ = E.',
        en: 'Spotting a PARALLEL layout — all resistors tie their two ends across the exact same pair of nodes (the +E rail on top and 0 V GND below), so every branch sees the identical voltage U₁ = U₂ = E.',
      },
      {
        fr: 'Pourquoi R_eq DIMINUE — Chaque branche ajoute une voie de passage supplémentaire, donc une conductance G = 1/R : 1/R_eq = 1/R₁ + 1/R₂ (+ 1/R₃). Règle d’or : R_eq est toujours strictement plus petite que la plus petite résistance du groupe.',
        ar: 'لماذا تقلّ R_eq — يضيف كل فرع جديد مساراً إضافياً للمرور، أي موصليةً جديدة G = 1/R، فنجمع الموصليات: 1/R_eq = 1/R₁ + 1/R₂ (+ 1/R₃). القاعدة الذهبية: تكون R_eq دائماً أصغر تماماً من أصغر مقاومة في المجموعة.',
        en: 'Why R_eq DROPS — each branch opens an extra path and adds conductance G = 1/R, giving 1/R_eq = 1/R₁ + 1/R₂ (+ 1/R₃). Golden rule: R_eq is always strictly smaller than the smallest single resistor in the group.',
      },
      {
        fr: 'Deux raccourcis pratiques — Pour deux résistances, utilisez « Produit / Somme » : R_eq = (R₁ · R₂) / (R₁ + R₂). Pour n résistances identiques R, divisez simplement par n : R_eq = R / n (par exemple 1 kΩ // 1 kΩ = 500 Ω).',
        ar: 'اختصاران عمليان — لمقاومتين استخدم قاعدة «الضرب على الجمع»: R_eq = (R₁ · R₂) / (R₁ + R₂). ولـ n مقاومة متماثلة R اقسم ببساطة على n: مثلاً R_eq = R / n (فالمقاومتان 1 kΩ // 1 kΩ تعطيان 500 Ω).',
        en: 'Two handy shortcuts — for two resistors use Product-over-Sum: R_eq = (R₁ · R₂) / (R₁ + R₂). For n identical resistors R, just divide by n: R_eq = R / n (for example, 1 kΩ // 1 kΩ = 500 Ω).',
      },
      {
        fr: 'La plus petite résistance prend le plus de courant — Comme I_k = E / R_k, la branche la plus faible laisse passer le plus fort courant et chauffe donc le plus. C’est exactement l’inverse du montage série !',
        ar: 'المقاومة الأصغر تسحب التيار الأكبر — بما أن I_k = E / R_k، يسمح الفرع الأقل مقاومةً بمرور أكبر تيار فيسخن أكثر من غيره. وهذا عكس التوصيل على التوالي تماماً.',
        en: 'The smallest resistor takes the biggest current — since I_k = E / R_k, the lowest-value branch passes the largest current and runs warmest. That is the exact opposite of series wiring.',
      },
    ],
    formula: '1/R_eq = 1/R₁ + 1/R₂ (+ 1/R₃)   ·   R₁//R₂ = (R₁·R₂)/(R₁+R₂)   ·   R//R = R/2',
    formulaVars: [
      { symbol: 'R_eq', meaning: { fr: 'Résistance équivalente (< min R_i)', ar: 'المقاومة المكافئة (أصغر من أصغر فرع)', en: 'Equivalent parallel resistance (< min R_i)' }, unit: 'Ω' },
      { symbol: 'U_branche', meaning: { fr: 'Tension commune à chaque branche (= E)', ar: 'الجهد المتساوي على كل الفروع (= E)', en: 'Shared voltage across every branch (= E)' }, unit: 'V' },
      { symbol: 'I_tot', meaning: { fr: 'Courant total E / R_eq = ∑ I_k', ar: 'التيار الكلي E / R_eq = مجموع تيارات الفروع', en: 'Total current E / R_eq = ∑ I_k' }, unit: 'mA' },
    ],
    examples: [
      {
        id: 'parallel-res-equal',
        pageRef: 'Ex. 2.1',
        title: { fr: 'Deux résistances égales (1 kΩ // 1 kΩ = 500 Ω)', ar: 'مقاومتان متساويتان على التوازي (1kΩ // 1kΩ = 500Ω)', en: 'Two Equal Resistors (1 kΩ // 1 kΩ = 500 Ω)' },
        summary: {
          fr: 'Deux chemins identiques de 1 kΩ divisent la résistance par deux (R_eq = 500 Ω) et doublent le courant total à 20 mA.',
          ar: 'مساران متماثلان بـ 1 kΩ يُنصّفان المقاومة الكلية إلى R_eq = 500 Ω ويضاعفان التيار الإجمالي إلى 20 mA.',
          en: 'Two identical 1 kΩ paths cut resistance in half (R_eq = 500 Ω) and double total current to 20 mA.',
        },
        howItWorks: {
          fr: 'R₁ (1 kΩ) et R₂ (1 kΩ) sont branchées toutes les deux directement entre +10 V et 0 V. Chaque résistance reçoit 10 V et laisse donc passer 10 V / 1 kΩ = 10,0 mA. La pile doit alimenter les deux chemins ensemble, soit 20,0 mA au total. Pour la pile, le circuit équivaut exactement à une seule résistance R_eq = 10 V / 20 mA = 500 Ω = R / 2 !',
          ar: 'تُوصَل R₁ (1 kΩ) وR₂ (1 kΩ) كلتاهما مباشرةً بين +10 V و0 V. وبما أن كل مقاومة ترى 10 V كاملة، يمر عبر كل واحدة 10 V / 1 kΩ = 10.0 mA. ولأن البطارية تغذي المسارين معاً، تدفع 20.0 mA إجمالاً — أي ما يكافئ تماماً مقاومة واحدة R_eq = 10 V / 20 mA = 500 Ω = R / 2.',
          en: 'Both R₁ (1 kΩ) and R₂ (1 kΩ) sit straight across +10 V and 0 V. Each branch receives the full 10 V and passes 10 V / 1 kΩ = 10.0 mA. Since the battery feeds both paths simultaneously, it supplies 20.0 mA in total — behaving identically to a single resistor R_eq = 10 V / 20 mA = 500 Ω = R / 2.',
        },
        components: ['10V', 'R₁ 1kΩ', 'R₂ 1kΩ', 'R_eq 500Ω'],
      },
      {
        id: 'parallel-res-unequal',
        pageRef: 'Ex. 2.2',
        title: { fr: 'Produit sur Somme (1 kΩ // 4 kΩ = 800 Ω)', ar: 'الضرب على الجمع (1kΩ // 4kΩ = 800Ω)', en: 'Product-over-Sum (1 kΩ // 4 kΩ = 800 Ω)' },
        summary: {
          fr: 'Vérifiez que 1 kΩ // 4 kΩ donne 800 Ω (< 1 kΩ) et que le chemin le plus faible (1 kΩ) absorbe 4× plus de courant.',
          ar: 'تأكّد من أن 1 kΩ // 4 kΩ تعطي 800 Ω (< 1 kΩ)، وأن المسار الأسهل (1 kΩ) يسحب ٤ أضعاف التيار.',
          en: 'See how 1 kΩ // 4 kΩ yields 800 Ω (< 1 kΩ) while the smaller 1 kΩ path carries 4× as much current.',
        },
        howItWorks: {
          fr: 'Avec R₁ = 1 kΩ et R₂ = 4 kΩ sous 10 V, la formule « Produit / Somme » donne R_eq = (1000 × 4000) / (1000 + 4000) = 800 Ω. Ce résultat est bien plus petit que la plus faible branche (1 kΩ). R₁ laisse passer I₁ = 10 mA tandis que R₂, quatre fois plus grande, ne laisse passer que I₂ = 2,5 mA, soit I_tot = 12,5 mA = 10 V / 800 Ω.',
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
          fr: 'Regroupez d’abord 2 kΩ // 2 kΩ = 1 kΩ, puis 1 kΩ // 1 kΩ = 500 Ω : la méthode mentale des électroniciens !',
          ar: 'اجمع أولاً 2 kΩ // 2 kΩ = 1 kΩ، ثم احسب 1 kΩ // 1 kΩ = 500 Ω — طريقة الحساب الذهني المفضلة لدى مهندسي الإلكترونيات.',
          en: 'First combine 2 kΩ // 2 kΩ = 1 kΩ, then take 1 kΩ // 1 kΩ = 500 Ω — a quick mental shortcut used by engineers.',
        },
        howItWorks: {
          fr: 'Pour calculer de tête trois branches en parallèle (1 kΩ // 2 kΩ // 2 kΩ) sous 12 V, regroupez-les par paires. D’abord R₂ // R₃ = 2 kΩ // 2 kΩ = 1 kΩ. Il reste alors R₁ (1 kΩ) en parallèle avec 1 kΩ, ce qui donne aussitôt R_eq = 500 Ω et un courant total I_tot = 12 V / 500 Ω = 24,0 mA (12 mA + 6 mA + 6 mA).',
          ar: 'لحساب ثلاثة فروع متوازية (1 kΩ // 2 kΩ // 2 kΩ) ذهنياً تحت 12 V، ابدأ بتجميعها على أزواج. أولاً: R₂ // R₃ = 2 kΩ // 2 kΩ = 1 kΩ. وبعدها تبقى R₁ (1 kΩ) على التوازي مع 1 kΩ، فيعطي ذلك فوراً R_eq = 500 Ω وتياراً إجمالياً I_tot = 12 V / 500 Ω = 24.0 mA (12 mA + 6 mA + 6 mA).',
          en: 'To work out three parallel branches (1 kΩ // 2 kΩ // 2 kΩ) at 12 V in your head, group them in pairs. Start with R₂ // R₃ = 2 kΩ // 2 kΩ = 1 kΩ. That leaves R₁ (1 kΩ) in parallel with 1 kΩ, which immediately gives R_eq = 500 Ω and a total current of I_tot = 12 V / 500 Ω = 24.0 mA (12 mA + 6 mA + 6 mA).',
        },
        components: ['12V', '1kΩ', '2kΩ', '2kΩ'],
      },
    ],
    prediction: {
      question: {
        fr: 'Vous avez déjà R₁ = 100 Ω sur une batterie. Vous branchez R₂ = 10 kΩ (très grande !) EN PARALLÈLE avec R₁. Que devient R_eq ?',
        ar: 'لديك مقاومة R₁ = 100Ω، ثم ربطت معها على التوازي مقاومة كبيرة جداً R₂ = 10kΩ. كيف تتغير المقاومة المكافئة R_eq؟',
        en: 'You already have R₁ = 100 Ω across a battery, and you connect a huge R₂ = 10 kΩ IN PARALLEL. What happens to R_eq?',
      },
      options: [
        { fr: 'Elle descend légèrement sous 100 Ω (≈ 99 Ω)', ar: 'تنخفض قليلاً تحت 100Ω (نحو 99Ω)', en: 'It drops slightly below 100 Ω (≈ 99 Ω)' },
        { fr: 'Elle grimpe à 10 100 Ω', ar: 'ترتفع إلى 10,100Ω', en: 'It jumps to 10,100 Ω' },
        { fr: 'Elle vaut la moyenne (~5 050 Ω)', ar: 'تساوي المتوسط (~5,050Ω)', en: 'It equals the average (~5,050 Ω)' },
      ],
      correctIndex: 0,
      explanation: {
        fr: 'En parallèle, ajouter un nouveau chemin (même étroit comme 10 kΩ) ne peut QUE diminuer la résistance totale : (100 × 10000) / 10100 ≈ 99,0 Ω < 100 Ω !',
        ar: 'في التوصيل على التوازي، إضافة أي مسار جديد — مهما كان ضيقاً مثل 10 kΩ — لا يمكن إلا أن يقلّل المقاومة الكلية: (100 × 10000) / 10100 ≈ 99.0 Ω < 100 Ω.',
        en: 'In parallel, opening any extra path — even a narrow 10 kΩ branch — can only lower total resistance: (100 × 10000) / 10100 ≈ 99.0 Ω < 100 Ω.',
      },
    },
    teacherNote: {
      fr: 'Insistez sur le réflexe de contrôle « R_eq < min(R_i) ». Neuf erreurs de calcul sur dix disparaissent dès que l’on vérifie que le résultat est plus petit que la plus petite résistance.',
      ar: 'رسّخ لدى الطلاب عادة التحقق السريع «R_eq < أصغر R_i»، فهي كفيلة بكشف تسعة أعشار أخطاء الحساب في التوازي بمجرد مقارنة الناتج بأصغر مقاومة.',
      en: 'Build the habit of checking “R_eq < min(R_i)” — nine out of ten parallel math mistakes vanish the instant learners compare their answer to the smallest resistor.',
    },
  },
  {
    id: 3,
    slug: 'kvl-closed-loop',
    pageRef: 'Ch. 3 · KVL',
    title: {
      fr: 'La Loi des Mailles (KVL) : Bilan d’Altitude',
      ar: 'قانون كيرشوف للحلقات (KVL): ميزان الارتفاع',
      en: 'Kirchhoff’s Voltage Law (KVL): The Loop Balance',
    },
    subtitle: {
      fr: 'Sur n’importe quel parcours fermé, tout ce que la pile monte en tension doit être redescendu exactement par les dipôles.',
      ar: 'في أي مسار مغلق، كل جهد ترفعه البطارية لا بد أن تستهلكه العناصر خطوةً بخطوة حتى العودة إلى الصفر.',
      en: 'Around any closed loop, every volt lifted by the battery must be stepped back down by the components to zero.',
    },
    analogyTitle: {
      fr: 'La randonnée en boucle fermée',
      ar: 'رحلة دائرية في الجبل',
      en: 'The Closed-Loop Mountain Hike',
    },
    analogyText: {
      fr: 'Une pompe (la pile) hisse l’eau de 9 mètres d’altitude. Si l’eau dévale ensuite deux cascades R₁ et R₂ avant de revenir au bassin à 0 m, la somme des deux chutes vaut obligatoirement 9 m — même si R₁ est deux fois plus grande que R₂.',
      ar: 'ترفع المضخة (البطارية) الماء إلى ارتفاع 9 أمتار. وحين ينحدر الماء عبر شلالين R₁ وR₂ ليعود إلى الحوض عند 0 m، فلا بد أن يساوي مجموع الهبوطين 9 أمتار بالضبط — حتى لو كانت R₁ أكبر من R₂ بمرتين.',
      en: 'A water pump (the battery) lifts water 9 meters up. If that water tumbles down two waterfalls R₁ and R₂ before returning to the 0 m basin, the two drops must add up to 9 meters — even if R₁ is twice as big as R₂.',
    },
    theory: [
      {
        fr: 'Convention de signes dans une maille — On choisit un sens de parcours et on additionne les tensions algébriquement. On compte +E pour une source traversée du − vers le +, et −U pour un récepteur traversé dans le sens du courant.',
        ar: 'قاعدة الإشارات داخل الحلقة — نختار اتجاهاً للدوران ونجمع الجهود جبرياً: نكتب +E للمصدر عند عبوره من − إلى +، ونكتب −U للمقاومة عند عبورها في اتجاه التيار.',
        en: 'Loop sign convention — pick a direction around the loop and add voltages algebraically. Count +E when crossing a source from − to +, and −U across a resistor along the current.',
      },
      {
        fr: 'Bilan nul autour de la boucle — La somme totale vaut toujours zéro : ∑ U_maille = 0, soit E = U₁ + U₂ (+ U₃). C’est la traduction directe de la conservation de l’énergie.',
        ar: 'توازن يساوي الصفر — المجموع الكلي حول الحلقة المغلقة يساوي دائماً صفراً: ∑ U_maille = 0، أي E = U₁ + U₂ (+ U₃). وهذه صورة مباشرة لقانون حفظ الطاقة.',
        en: 'Zero net sum around the loop — the total always comes out to zero: ∑ U_loop = 0, or E = U₁ + U₂ (+ U₃). That is conservation of energy written in circuit form.',
      },
      {
        fr: 'Réflexe terrain — Dans une boucle série, le courant est identique partout. La plus grande résistance reçoit donc toujours la plus grande part de tension.',
        ar: 'قاعدة سريعة — في الحلقة المتوالية يمر التيار نفسه في كل عنصر، ولذلك تحصل المقاومة الأكبر دائماً على الحصة الأكبر من الجهد.',
        en: 'Quick bench rule — around a single series loop, current is identical everywhere, so the largest resistor always claims the largest share of the voltage.',
      },
    ],
    formula: '∑ U_maille = E − U₁ − U₂ = 0   ⇒   U₂ = E · R₂ / (R₁ + R₂)',
    formulaVars: [
      { symbol: 'E', meaning: { fr: 'Force électromotrice (pile)', ar: 'القوة الدافعة للبطارية', en: 'Supply EMF' }, unit: 'V' },
      { symbol: 'U₁, U₂', meaning: { fr: 'Chutes de tension aux bornes', ar: 'هبوط الجهد على المقاومات', en: 'Component drops' }, unit: 'V' },
      { symbol: 'I', meaning: { fr: 'Courant unique de la maille', ar: 'التيار الوحيد في الحلقة', en: 'Shared loop current' }, unit: 'mA' },
    ],
    examples: [
      {
        id: 'kvl-2r-loop',
        pageRef: 'Ex. 3.1',
        title: { fr: 'Maille simple à 2 résistances', ar: 'حلقة بسيطة بمقاومتين', en: 'Basic 2-Resistor Loop' },
        summary: {
          fr: 'Pile 9 V avec R₁ = 1 kΩ et R₂ = 2 kΩ : observez V_A = 6,00 V et ∑U = 0,00 V.',
          ar: 'بطارية 9 V مع R₁ = 1 kΩ وR₂ = 2 kΩ — راقب استقرار V_A = 6.00 V وتحقق ∑U = 0.00 V.',
          en: 'A 9 V battery with R₁ = 1 kΩ and R₂ = 2 kΩ — observe V_A = 6.00 V and verify ∑U = 0.00 V.',
        },
        howItWorks: {
          fr: 'Le courant quitte la borne + de E₁, traverse d’abord R₁ puis passe par le nœud intermédiaire A avant de traverser R₂ pour rejoindre la masse 0 V. Comme il n’y a qu’un seul chemin fermé, le même courant I = E₁ / (R₁ + R₂) parcourt les deux résistances. R₁ provoque une première chute U₁ = I·R₁ (de 9 V à V_A), puis R₂ consomme exactement le reste U₂ = V_A = I·R₂ jusqu’à 0 V, garantissant E₁ − U₁ − U₂ = 0.',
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
          fr: 'Trois chutes U₁ + U₂ + U₃ qui reconduisent progressivement V+ jusqu’à 0 V.',
          ar: 'ثلاثة هبوطات متتالية U₁ + U₂ + U₃ تعيد الجهد تدريجياً من +V نزولاً إلى 0 V.',
          en: 'Three step-down drops U₁ + U₂ + U₃ bringing V+ steadily down to 0 V.',
        },
        howItWorks: {
          fr: 'Les trois résistances R₁, R₂ et R₃ forment un escalier de tension entre E₁ et la masse. Le courant unique vaut I = E₁ / (R₁ + R₂ + R₃). Après R₁, le nœud A descend à V_A = E₁ − U₁. Après R₂, le nœud B tombe à V_B = V_A − U₂ = U₃, puis R₃ ramène le potentiel à 0 V. Plus une résistance est grande, plus sa marche de tension est haute.',
          ar: 'تشكّل المقاومات الثلاث R₁ وR₂ وR₃ سلّماً للجهد بين E₁ والأرضي، ويكون التيار الموحّد I = E₁ / (R₁ + R₂ + R₃). بعد R₁ يهبط جهد العقدة A إلى V_A = E₁ − U₁، وبعد R₂ ينزل جهد العقدة B إلى V_B = V_A − U₂ = U₃، وأخيراً تعيد R₃ الجهد إلى 0 V. وكلما كبرت المقاومة زاد ارتفاع درجتها في الهبوط.',
          en: 'Resistors R₁, R₂, and R₃ form a voltage staircase from E₁ down to ground, carrying a single current I = E₁ / (R₁ + R₂ + R₃). After R₁, Node A steps down to V_A = E₁ − U₁. After R₂, Node B drops to V_B = V_A − U₂ = U₃, and R₃ finishes the descent to 0 V — the bigger the resistor, the taller its voltage step.',
        },
        components: ['12V', '1kΩ', '2kΩ', '1.5kΩ'],
      },
    ],
    prediction: {
      question: {
        fr: 'Si E = 9 V, R₁ = 1 kΩ et R₂ = 2 kΩ en série, que mesure le voltmètre entre le nœud central A et la masse ?',
        ar: 'إذا كانت E = 9V و R₁ = 1kΩ و R₂ = 2kΩ على التوالي، فماذا يقيس الفولتميتر على النقطة الوسطى A؟',
        en: 'If E = 9 V, R₁ = 1 kΩ and R₂ = 2 kΩ in series, what does a voltmeter read from center node A to GND?',
      },
      options: [
        { fr: '6,00 V (R₂ représente 2/3 de la résistance totale)', ar: '6.00V لأن R₂ تمثّل ثلثي المقاومة الكلية', en: '6.00 V (R₂ is 2/3 of total loop resistance)' },
        { fr: '4,50 V (la pile se partage toujours en deux parts égales)', ar: '4.50V لأن الجهد ينقسم دائماً بالتساوي', en: '4.50 V (voltage always splits 50/50)' },
        { fr: '3,00 V (car R₁ laisse passer moins de courant)', ar: '3.00V لأن R₁ أكبر قرب البطارية', en: '3.00 V (since R₁ is closer to V+)' },
      ],
      correctIndex: 0,
      explanation: {
        fr: 'I = 9 V / 3 kΩ = 3 mA. Donc U₁ = 3 V et U₂ = 3 mA × 2 kΩ = 6,00 V. On vérifie KVL : 9 − 3 − 6 = 0 V !',
        ar: 'التيار I = 9 V / 3 kΩ = 3 mA، ومنه U₁ = 3 V وU₂ = 3 mA × 2 kΩ = 6.00 V. وبالعودة إلى قانون الحلقات: 9 − 3 − 6 = 0 V.',
        en: 'First find current: I = 9 V / 3 kΩ = 3 mA. That gives U₁ = 3 V and U₂ = 3 mA × 2 kΩ = 6.00 V. KVL checks out: 9 − 3 − 6 = 0 V.',
      },
    },
    teacherNote: {
      fr: 'Faites remarquer aux élèves qu’inverser l’ordre des résistances (R₁ puis R₂ ou R₂ puis R₁) modifie le potentiel V_A. En revanche, cela ne change ni le courant I ni la loi ∑U = 0.',
      ar: 'نبّه المتعلّمين إلى أن عكس ترتيب المقاومتين (R₁ ثم R₂ أو العكس) يغيّر جهد العقدة الوسطى V_A، لكنه لا يغيّر التيار الكلي I ولا قانون ∑U = 0.',
      en: 'Point out that swapping the order of R₁ and R₂ changes midpoint potential V_A, yet leaves both loop current I and ∑U = 0 untouched.',
    },
  },
  {
    id: 4,
    slug: 'loaded-voltage-divider',
    pageRef: 'Ch. 4 · Diviseur',
    title: {
      fr: 'Pont Diviseur à Vide vs En Charge (2 Mailles)',
      ar: 'مقسّم الجهد: بين الفراغ والحمل (حلقتان)',
      en: 'Unloaded vs Loaded Voltage Divider',
    },
    subtitle: {
      fr: 'Pourquoi un diviseur prévu pour 4,5 V s’écroule dès qu’on y branche une charge : l’effet combiné des lois des mailles (KVL) et des nœuds (KCL).',
      ar: 'لماذا ينهار مقسّم الجهد المصمّم لإعطاء 4.5 V فور وصل حملٍ به؟ هنا يجتمع أثر قانون الحلقات (KVL) وقانون العقد (KCL).',
      en: 'Why a divider built for 4.5 V sags the instant you attach a load — a combined effect of KVL and KCL.',
    },
    analogyTitle: {
      fr: 'La dérivation sur un château d’eau',
      ar: 'تفريع أنبوب من خزان مرتفع',
      en: 'Tapping a Restricted Water Pipe',
    },
    analogyText: {
      fr: 'Si un robinet aval R_L prélève de l’eau au nœud central, tout ce débit supplémentaire doit traverser le tuyau étroit du haut R₁ : la perte de pression dans R₁ augmente et la pression de sortie V_out s’effondre.',
      ar: 'إذا سحب صنبور إضافي R_L ماءً من العقدة الوسطى، يضطر هذا التدفق الإضافي كله إلى المرور عبر الأنبوب العلوي الضيق R₁. ونتيجةً لذلك يزداد فقد الضغط في R₁ ويهبط ضغط الخرج V_out بشدة.',
      en: 'When a downstream tap R_L pulls water from the midpoint node, all that extra flow still has to squeeze through the narrow top pipe R₁. Pressure loss across R₁ jumps, and the output pressure V_out collapses.',
    },
    theory: [
      {
        fr: 'À vide (I_L = 0), la loi des mailles donne la formule célèbre V_out = E · R₂ / (R₁ + R₂). Attention : cette formule suppose qu’aucun courant ne sort vers une charge !',
        ar: 'عند عدم وجود حمل (I_L = 0)، يعطي قانون الحلقات الصيغة الشهيرة V_out = E · R₂ / (R₁ + R₂). لكن انتبه: تفترض هذه الصيغة أنه لا يوجد أي تيار يخرج نحو حمل.',
        en: 'Unloaded (I_L = 0), KVL gives the classic formula V_out = E · R₂ / (R₁ + R₂). Be careful though — that shortcut only works when zero current leaves to a load.',
      },
      {
        fr: 'Dès qu’une charge R_L est branchée en parallèle sur R₂, la loi des nœuds impose I₁ = I₂ + I_L. R₂ et R_L forment alors une résistance équivalente R_eq = (R₂ // R_L), plus petite que R₂ seule.',
        ar: 'ما إن نوصل حملاً R_L على التوازي مع R₂، يفرض قانون العقد I₁ = I₂ + I_L. عندها تشكّل R₂ وR_L معاً مقاومة مكافئة R_eq = (R₂ // R_L) أصغر من R₂ وحدها.',
        en: 'Once a load R_L connects across R₂, KCL requires I₁ = I₂ + I_L. Together, R₂ and R_L now form a combined lower resistance R_eq = (R₂ // R_L) that is smaller than R₂ on its own.',
      },
      {
        fr: 'Règle de conception — Pour limiter la chute sous 10 %, on choisit R₂ ≤ R_L / 10 (règle du « courant de pont 10× »). Sinon, on intercale un étage suiveur à transistor ou à AOP.',
        ar: 'قاعدة التصميم — لإبقاء الهبوط أقل من 10%، نختار R₂ ≤ R_L / 10 (قاعدة «تيار المقسّم ١٠ أضعاف»). وإلا نضع بينهما مرحلة عزل (Buffer) بترانزستور أو مضخم عمليات.',
        en: 'Design rule — to keep voltage sag under 10%, pick R₂ ≤ R_L / 10 (the “10× divider current” rule). Otherwise, insert a transistor or op-amp buffer stage in between.',
      },
    ],
    formula: 'V_out = E · (R₂ // R_L) / [R₁ + (R₂ // R_L)]   &   I₁ = I₂ + I_L',
    formulaVars: [
      { symbol: 'R₂ // R_L', meaning: { fr: 'Résistance équivalente basse', ar: 'المكافئة السفلية على التوازي', en: 'Parallel lower resistance' }, unit: 'Ω' },
      { symbol: 'I_L', meaning: { fr: 'Courant prélevé par la charge', ar: 'تيار الحمل المسحوب', en: 'Load current' }, unit: 'mA' },
      { symbol: 'V_out', meaning: { fr: 'Tension réelle au nœud A', ar: 'الجهد الفعلي عند العقدة A', en: 'Loaded node voltage' }, unit: 'V' },
    ],
    examples: [
      {
        id: 'divider-loaded',
        pageRef: 'Ex. 4.1',
        title: { fr: 'Diviseur 10 kΩ chargé par 1 kΩ', ar: 'مقسّم 10kΩ محمّل بـ 1kΩ', en: '10 kΩ Divider Loaded by 1 kΩ' },
        summary: {
          fr: 'Passez de « À vide » (5,00 V) à « En charge » et observez l’effondrement brutal du potentiel.',
          ar: 'بدّل من «دون حمل» (5.00 V) إلى «مع حمل» وراقب كيف ينهار الجهد فجأة عند المخرج.',
          en: 'Switch from “Unloaded” (5.00 V) to “Loaded” and watch the node voltage drop sharply.',
        },
        howItWorks: {
          fr: 'À vide, R₁ et R₂ (10 kΩ chacune) ne laissent passer que 0,5 mA et fixent V_A à E₁ / 2 = 5,00 V. Dès qu’on branche R_L = 1 kΩ entre le nœud A et la masse, la loi des nœuds impose I₁ = I₂ + I_L. Le bloc inférieur tombe alors à R₂ // R_L ≈ 909 Ω, soit dix fois moins que R₁ : presque toute la tension (9,17 V) chute dans R₁ et la sortie s’effondre à ~0,83 V.',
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
          fr: 'Avec R₁ = R₂ = 220 Ω et R_L = 2,2 kΩ, le pont ne fléchit presque plus.',
          ar: 'عند استخدام R₁ = R₂ = 220 Ω وحمل R_L = 2.2 kΩ، يكاد جهد المقسّم لا يتزحزح.',
          en: 'With R₁ = R₂ = 220 Ω feeding R_L = 2.2 kΩ, the divider barely sags at all.',
        },
        howItWorks: {
          fr: 'Ici, le courant dans le pont (10 V / 440 Ω ≈ 22,7 mA) est volontairement ~10 fois supérieur à celui tiré par R_L = 2,2 kΩ (~2 mA). L’ensemble R₂ // R_L = 220 // 2200 = 200 Ω reste donc très proche de 220 Ω. La tension V_A ne recule que de 5,00 V à 4,76 V, au prix d’une dissipation thermique plus élevée dans R₁ et R₂.',
          ar: 'هنا نصمّم التيار المار في المقسّم (10 V / 440 Ω ≈ 22.7 mA) ليكون أكبر بعمدٍ بنحو ١٠ أضعاف من تيار الحمل R_L = 2.2 kΩ (~2 mA). وبذلك تظل المكافئة R₂ // R_L = 220 // 2200 = 200 Ω قريبةً جداً من 220 Ω، فلا يتراجع جهد العقدة V_A إلا قليلاً من 5.00 V إلى 4.76 V — لكن مقابل تبديد حراري أعلى في R₁ وR₂.',
          en: 'Here the divider bleed current (10 V / 440 Ω ≈ 22.7 mA) is deliberately chosen ~10× larger than the ~2 mA drawn by R_L = 2.2 kΩ. As a result, R₂ // R_L = 220 // 2200 = 200 Ω stays very close to 220 Ω: V_A only dips from 5.00 V to 4.76 V, at the trade-off of higher heat dissipation in R₁ and R₂.',
        },
        components: ['10V', '220Ω', '220Ω', '2.2kΩ'],
      },
    ],
    prediction: {
      question: {
        fr: 'Un pont 10 V avec R₁ = R₂ = 10 kΩ sort 5,00 V à vide. On y branche une LED/charge R_L = 1 kΩ : à peu près quelle tension reste-t-il ?',
        ar: 'مقسّم 10V بمقاومتين 10kΩ يعطي 5V دون حمل. إذا وصلنا به حملاً 1kΩ، كم سيبقى من الجهد تقريباً؟',
        en: 'A 10 V divider (10 kΩ / 10 kΩ) outputs 5.0 V unloaded. You attach a 1 kΩ load. Roughly what voltage remains?',
      },
      options: [
        { fr: 'Environ 0,83 V (l’association 10 kΩ // 1 kΩ vaut ~0,91 kΩ)', ar: 'حوالي 0.83V لأن التوازي يجعل الأسفل ≈ 0.91kΩ', en: 'About 0.83 V (10 kΩ // 1 kΩ is only ~0.91 kΩ)' },
        { fr: 'Toujours 5,00 V car les résistances du pont n’ont pas changé', ar: 'يبقى 5.00V لأن مقاومتي المقسّم لم تتغيرا', en: 'Still 5.00 V because R₁ and R₂ didn’t change' },
        { fr: '9,10 V car le courant total a augmenté', ar: '9.10V لأن التيار الكلي ازداد', en: '9.10 V because total current increased' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '10 kΩ en parallèle avec 1 kΩ chute à 909 Ω. Sur R₁ = 10 kΩ, la fraction devient 0,91 / 10,91 ≈ 8,3 %, soit 0,83 V !',
        ar: 'تنخفض مقاومة 10 kΩ على التوازي مع 1 kΩ إلى 909 Ω. وبمقارنتها مع R₁ = 10 kΩ تصبح النسبة 0.91 / 10.91 ≈ 8.3% فقط، أي نحو 0.83 V.',
        en: 'Putting 10 kΩ in parallel with 1 kΩ pulls the lower leg down to 909 Ω. Against R₁ = 10 kΩ, only 0.91 / 10.91 ≈ 8.3% remains — about 0.83 V.',
      },
    },
    teacherNote: {
      fr: 'Démonstration parlante pour vos élèves : c’est exactement pour cette raison qu’on n’alimente jamais un moteur ou un Arduino 5 V depuis une batterie 12 V avec un simple pont diviseur.',
      ar: 'مثال واقعي ممتاز: لهذا السبب تحديداً لا نغذّي أبداً محركاً أو لوحة أردوينو 5 V من بطارية 12 V باستخدام مقسّم جهد بسيط.',
      en: 'A memorable real-world lesson — this is the exact reason you never power a motor or 5 V Arduino off a 12 V battery with a plain resistor divider.',
    },
  },
  {
    id: 5,
    slug: 'dual-sources-kvl',
    pageRef: 'Ch. 5 · Signes',
    title: {
      fr: 'Sens des Flèches & Deux Sources en Maille',
      ar: 'إشارات الجهد ومصدران في حلقة واحدة',
      en: 'Loop Sign Convention & Dual Sources',
    },
    subtitle: {
      fr: 'Quand deux générateurs s’entraident ou s’affrontent dans la même boucle, maîtrisez la somme algébrique sans jamais vous tromper de signe.',
      ar: 'عندما يتعاون مصدران أو يتعاكسان في الحلقة نفسها، تعلّم كيف تجمع الجهود جبرياً من دون أي التباس في الإشارات.',
      en: 'When two voltage sources help or fight each other inside the same loop, learn how to add their voltages algebraically without ever mixing up a sign.',
    },
    analogyTitle: {
      fr: 'Deux cyclistes sur une piste fermée',
      ar: 'مضختان في أنبوب مغلق واحد',
      en: 'Two Pumps Facing Off in One Pipe',
    },
    analogyText: {
      fr: 'Si deux pompes poussent dans le même sens, leurs hauteurs s’additionnent (E₁ + E₂). Si elles se font face, c’est la différence (E₁ − E₂) qui décide à la fois de la valeur ET du sens réel de circulation !',
      ar: 'إذا دفعت مضختان الماء في الاتجاه نفسه، فإن ضغطيهما يجتمعان معاً (E₁ + E₂). أما إذا تقابلتا وجهاً لوجه، فإن الفرق بينهما (E₁ − E₂) هو الذي يحدّد مقدار التدفق واتجاهه الحقيقي في الدارة.',
      en: 'If two pumps push water the same way, their pressures add together (E₁ + E₂). When they push head-to-head against each other, the difference (E₁ − E₂) decides both how strong the flow is and which way it actually moves.',
    },
    theory: [
      {
        fr: 'Méthode infaillible — Choisissez un sens de parcours arbitraire, par exemple le sens horaire. Si vous traversez une pile du − vers le +, comptez +E ; si vous la traversez du + vers le −, comptez −E.',
        ar: 'طريقة مضمونة للحل — اختر اتجاه دوران افتراضياً حول الحلقة، مثل اتجاه عقارب الساعة. كلما عبرت بطاريةً من القطب السالب (−) إلى الموجب (+) أضف +E، وإذا عبرتها من الموجب (+) إلى السالب (−) فاطرح −E.',
        en: 'A foolproof sign rule — pick any walking direction around the loop, such as clockwise. Whenever you step through a battery from − to +, count +E; whenever you cross from + to −, count −E.',
      },
      {
        fr: 'Si votre calcul donne un courant I négatif, inutile de tout recommencer ! Cela signifie simplement que le courant réel circule en sens inverse de votre flèche initiale.',
        ar: 'إذا ظهر معك التيار I بإشارة سالبة، فلا داعي لإعادة الحساب أبداً — تعني الإشارة السالبة ببساطة أن التيار الحقيقي يجري عكس السهم الذي افترضته في البداية.',
        en: 'If your math yields a negative current I, there is no need to start over — a minus sign simply tells you that real current flows opposite to the arrow you guessed at the beginning.',
      },
      {
        fr: 'Application réelle — Un chargeur 14,2 V branché en opposition sur une batterie 12 V impose un courant de recharge I = (14,2 − 12) / R.',
        ar: 'تطبيق عملي — عند توصيل شاحن بجهد 14.2 V في حالة تعاكس مع بطارية 12 V، يدفع الشاحن تيار إعادة الشحن داخل البطارية بمقدار I = (14.2 − 12) / R.',
        en: 'Real-world example — connecting a 14.2 V charger opposing a 12 V battery forces a charging current I = (14.2 − 12) / R back into the battery.',
      },
    ],
    formula: '+E₁ − I·R₁ − I·R₂ ± E₂ = 0   ⇒   I = (E₁ ± E₂) / (R₁ + R₂)',
    formulaVars: [
      { symbol: 'E₁, E₂', meaning: { fr: 'Deux sources dans la maille', ar: 'مصدران داخل الحلقة', en: 'Two loop EMF sources' }, unit: 'V' },
      { symbol: '±E₂', meaning: { fr: '+E₂ en série, −E₂ en opposition', ar: '+E₂ عند التتالي المتعاون، و−E₂ عند التعاكس', en: '+E₂ when aiding, −E₂ when opposing' }, unit: 'V' },
      { symbol: 'I', meaning: { fr: 'Courant algébrique signé', ar: 'التيار الجبري مع إشارته', en: 'Signed algebraic loop current' }, unit: 'mA' },
    ],
    examples: [
      {
        id: 'dual-opposing',
        pageRef: 'Ex. 5.1',
        title: { fr: 'Batterie en charge (opposition)', ar: 'شحن بطارية (مصدران متعاكسان)', en: 'Battery Charging (Opposing Sources)' },
        summary: {
          fr: 'E₁ = 12 V oppose E₂ : montez E₂ au-dessus de E₁ pour voir le courant s’inverser en direct.',
          ar: 'يتقابل E₁ = 12 V مع E₂ وجهاً لوجه: ارفع E₂ فوق E₁ لتشاهد انعكاس اتجاه التيار وإشارته فوراً.',
          en: 'E₁ = 12 V pushes against E₂: slide E₂ above E₁ and watch the current arrow reverse live.',
        },
        howItWorks: {
          fr: 'Les deux bornes positives de E₁ et E₂ se font face à travers les résistances R₁ et R₂ en série. La tension motrice nette de la maille vaut ΔE = E₁ − E₂. Tant que E₁ > E₂, E₁ pousse un courant positif dans la borne + de E₂, ce qui la recharge. Dès que E₂ dépasse E₁, ΔE devient négatif et le courant s’inverse aussitôt pour circuler de E₂ vers E₁.',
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
          fr: 'Les deux tensions s’additionnent (E₁ + E₂) dans le même sens autour de la maille.',
          ar: 'تتجمع قوتَا المصدرين (E₁ + E₂) في الاتجاه نفسه حول الحلقة لزيادة التيار.',
          en: 'Both EMFs push the same way around the loop, adding directly (E₁ + E₂) to boost current.',
        },
        howItWorks: {
          fr: 'Ici, E₂ est orientée dans le même sens horaire que E₁ (du − vers le +). En parcourant la maille, les deux sources additionnent leurs efforts : E_tot = E₁ + E₂. Le courant vaut donc (E₁ + E₂) / (R₁ + R₂), exactement comme dans une lampe torche où l’on place deux piles bout à bout pour additionner leurs tensions.',
          ar: 'في هذا التوصيل يتجه المصدر E₂ في المسار نفسه مع عقارب الساعة مثل E₁ (من السالب إلى الموجب). وعند تتبع الحلقة يجمع المصدران جهديهما معاً ليصبح المجموع E_tot = E₁ + E₂، فيسري تيار قدره (E₁ + E₂) / (R₁ + R₂)، تماماً مثل وضع بطاريتين متتاليتين داخل مصباح يدوي.',
          en: 'Here E₂ points in the exact same clockwise direction (− to +) as E₁. Walking around the loop adds both sources together to give E_tot = E₁ + E₂, driving I = (E₁ + E₂) / (R₁ + R₂) — just like stacking two batteries end-to-end inside a flashlight.',
        },
        components: ['9V', '4.5V', '1kΩ', '1kΩ'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans une même maille, E₁ = 9 V et E₂ = 12 V sont montées + face à + (en opposition) avec R_tot = 1 kΩ. Que vaut le courant ?',
        ar: 'في حلقة واحدة، رُبطت E₁ = 9 V وE₂ = 12 V بتعاكس (+ مقابل +) مع مقاومة كلية 1 kΩ. ما قيمة التيار وما اتجاهه؟',
        en: 'In one loop, E₁ = 9 V and E₂ = 12 V face each other (+ to + opposing) across R_tot = 1 kΩ. What is the resulting current?',
      },
      options: [
        { fr: '3,0 mA poussés par E₂ vers E₁', ar: '3.0 mA يدفعها المصدر الأكبر E₂ نحو E₁', en: '3.0 mA driven by E₂ back toward E₁' },
        { fr: '21,0 mA car les deux piles s’additionnent', ar: '21.0 mA لأن البطاريتين تتجمعان دائماً', en: '21.0 mA because batteries always add' },
        { fr: '0 mA car les deux pôles + se bloquent mutuellement', ar: '0 mA لأن القطبين الموجبين يمنعان مرور التيار', en: '0 mA because + terminals block each other' },
      ],
      correctIndex: 0,
      explanation: {
        fr: 'Somme algébrique horaire : +9 − 12 − I·1kΩ = 0 ⇒ I = −3 mA. Le signe « − » indique 3 mA dans le sens anti-horaire (mené par E₂).',
        ar: 'بالمجموع الجبري مع عقارب الساعة: +9 − 12 − I·1 kΩ = 0، ومنه I = −3 mA. وتعني الإشارة السالبة تياراً قدره 3 mA عكس عقارب الساعة يقوده المصدر الأقوى E₂.',
        en: 'Summing clockwise gives +9 − 12 − I·1 kΩ = 0 ⇒ I = −3 mA. The minus sign means 3 mA flows counter-clockwise, pushed by the stronger source E₂.',
      },
    },
    teacherNote: {
      fr: 'Insistez sur le fait qu’un signe négatif n’est jamais une faute de calcul. C’est une information physique précieuse qui indique le sens réel du courant.',
      ar: 'ذكّر المتعلّمين بأن الإشارة السالبة في التيار ليست خطأً حسابياً أبداً، بل هي معلومة فيزيائية دقيقة تكشف الاتجاه الحقيقي لسريان التيار.',
      en: 'Reassure learners that a negative current sign is never a math error — it is valuable physical information showing which way current truly flows.',
    },
  },
  {
    id: 6,
    slug: 'kcl-node-junction',
    pageRef: 'Ch. 6 · KCL',
    title: {
      fr: 'La Loi des Nœuds (KCL) : Conservation du Courant',
      ar: 'قانون كيرشوف للعقد (KCL): حفظ التيار الكهربائي',
      en: 'Kirchhoff’s Current Law (KCL): Conservation of Current',
    },
    subtitle: {
      fr: 'Tout le courant qui entre dans une soudure doit en ressortir à l’identique. Aucune charge ne s’y accumule jamais.',
      ar: 'كل ملي أمبير يدخل إلى نقطة التقاء أو لحام يجب أن يخرج منها كاملاً — فلا تتراكم الشحنات عند أي عقدة إطلاقاً.',
      en: 'Every milliamp entering a solder junction must leave it immediately — electric charge never piles up at a node.',
    },
    analogyTitle: {
      fr: 'Le raccord de plomberie en T ou en étoile',
      ar: 'وصلة أنابيب المياه المتفرّعة (حرف T)',
      en: 'A Plumbing T-Junction Manifold',
    },
    analogyText: {
      fr: 'Si 15 L/min arrivent au raccord en laiton et que le tuyau de gauche laisse passer 10 L/min, le tuyau de droite emporte obligatoirement 5 L/min. Chaque branche en parallèle voit la même pression E, et les débits s’additionnent.',
      ar: 'إذا دخل 15 لتراً في الدقيقة إلى وصلة نحاسية وخرج 10 لترات من الأنبوب الأيسر، فلا بد أن يخرج 5 لترات من الأنبوب الأيمن. كل فرع متوازٍ يستقبل الضغط نفسه E، ومجموع التدفقات الخارجة يساوي الداخل دائماً.',
      en: 'If 15 L/min flow into a brass T-fitting and 10 L/min exit down the left pipe, the remaining 5 L/min must exit to the right. Every parallel branch sees the same pressure E, and their flows add up.',
    },
    theory: [
      {
        fr: 'Définition d’un nœud — Un nœud est un point de jonction reliant au moins trois fils. La loi des nœuds affirme que ∑ I_entrants = ∑ I_sortants, soit ∑ I_nœud = 0.',
        ar: 'تعريف العقدة — العقدة هي نقطة اتصال تجمع ثلاثة أسلاك أو أكثر. وينص قانون كيرشوف للعقد على أن مجموع التيارات الداخلة يساوي مجموع التيارات الخارجة (∑ I_in = ∑ I_out)، أي ∑ I_node = 0.',
        en: 'What a node is — a node is any junction tying three or more wires together. KCL states that total incoming current equals total outgoing current: ∑ I_in = ∑ I_out, or ∑ I_node = 0.',
      },
      {
        fr: 'Branches en parallèle sous tension E — Plus une branche possède une faible résistance R, plus elle laisse passer de courant (I_k = E / R_k). La résistance équivalente totale reste toujours inférieure à la plus petite branche.',
        ar: 'الفروع المتوازية تحت الجهد E — كلما كانت مقاومة الفرع أصغر سمحت بمرور تيار أكبر (I_k = E / R_k)، وتظل المقاومة المكافئة الكلية دائماً أصغر من أصغر مقاومة منفردة.',
        en: 'Parallel branches across voltage E — the branch with the smallest resistance R lets the most current through (I_k = E / R_k), and the combined R_eq is always lower than the smallest individual branch.',
      },
      {
        fr: 'Conséquence pratique — Ouvrir (couper) une branche parallèle ramène son courant à 0 mA. En revanche, cela ne modifie ni la tension E ni les courants dans les autres branches.',
        ar: 'نتيجة عملية — عند فتح أحد الفروع المتوازية ينخفض تياره وحده إلى 0 mA، بينما لا يتغير الجهد E ولا تتأثر تيارات الفروع الأخرى إطلاقاً.',
        en: 'Practical takeaway — opening one parallel branch cuts its own current to 0 mA while leaving supply voltage E and all neighboring branches completely unaffected.',
      },
    ],
    formula: '∑ I_entrants = ∑ I_sortants   ⇒   I_tot = E/R₁ + E/R₂ (+ E/R₃)',
    formulaVars: [
      { symbol: 'I_tot', meaning: { fr: 'Courant fourni par la pile au nœud A', ar: 'التيار الكلي القادم من البطارية إلى العقدة A', en: 'Total battery current entering Node A' }, unit: 'mA' },
      { symbol: 'I₁, I₂, I₃', meaning: { fr: 'Courants sortants dans chaque branche', ar: 'التيارات الخارجة عبر كل فرع', en: 'Branch currents leaving Node A' }, unit: 'mA' },
    ],
    examples: [
      {
        id: 'kcl-2-branches',
        pageRef: 'Ex. 6.1',
        title: { fr: 'Nœud à 2 branches (1 kΩ // 2 kΩ)', ar: 'عقدة بفرعين على التوازي (1 kΩ // 2 kΩ)', en: '2-Branch KCL Node (1 kΩ // 2 kΩ)' },
        summary: {
          fr: 'I₁ = 9 mA et I₂ = 4,5 mA fusionnent au retour pour redonner exactement 13,5 mA.',
          ar: 'يتفرع التيار إلى I₁ = 9 mA وI₂ = 4.5 mA، ثم يجتمعان في خط العودة ليعطيا 13.5 mA بدقة.',
          en: 'I₁ = 9.0 mA and I₂ = 4.5 mA split at Node A and merge back on the return line to total 13.5 mA.',
        },
        howItWorks: {
          fr: 'La pile E₁ maintient le bus supérieur (nœud A) à la même tension pour les deux résistances en parallèle. La branche R₁ tire I₁ = E₁ / R₁ et la branche R₂ tire I₂ = E₁ / R₂ de manière totalement indépendante. Au nœud d’entrée comme au nœud de retour GND, la somme des débits vaut strictement I_tot = I₁ + I₂.',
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
          fr: 'Trois charges indépendantes sous 9 V : observez ∑ I = I₁ + I₂ + I₃.',
          ar: 'ثلاثة أحمال مستقلة تحت جهد 9 V: لاحظ تحقق ∑ I = I₁ + I₂ + I₃ في كل لحظة.',
          en: 'Three independent loads sharing 9 V — verify ∑ I = I₁ + I₂ + I₃ live.',
        },
        howItWorks: {
          fr: 'Trois résistances R₁, R₂ et R₃ sont connectées en parallèle entre le rail positif V_A = E₁ et la masse. Ajouter cette troisième branche abaisse la résistance équivalente globale et augmente le courant total tiré à la source (I_tot = I₁ + I₂ + I₃). En même temps, les courants I₁ et I₂ des branches voisines restent totalement inchangés.',
          ar: 'تتصل المقاومات الثلاث R₁ وR₂ وR₃ على التوازي بين خط الجهد الموجب V_A = E₁ والأرضي. إضافة فرع ثالث تخفّض المقاومة المكافئة الكلية وترفع التيار المسحوب من المصدر إلى (I_tot = I₁ + I₂ + I₃)، بينما يبقى تيار الفرعين المجاورين I₁ وI₂ ثابتين تماماً دون أي تغيير.',
          en: 'Three resistors R₁, R₂, and R₃ wire in parallel from supply rail V_A = E₁ down to GND. Adding that third branch lowers total equivalent resistance and increases source current to I_tot = I₁ + I₂ + I₃, while neighboring branch currents I₁ and I₂ stay completely unchanged.',
        },
        components: ['9V', '1kΩ', '2kΩ', '1.5kΩ'],
      },
    ],
    prediction: {
      question: {
        fr: 'Sur une batterie 12 V, la branche 1 tire 20 mA, la branche 2 tire 40 mA et la branche 3 est débranchée (0 mA). Que mesure l’ampèremètre principal ?',
        ar: 'على بطارية 12 V، يسحب الفرع 1 تياراً قدره 20 mA، والفرع 2 يسحب 40 mA، والفرع 3 مفصول (0 mA). كم يقرأ الأميتر الرئيسي؟',
        en: 'On a 12 V battery, branch 1 draws 20 mA, branch 2 draws 40 mA, and branch 3 is disconnected (0 mA). What does the main ammeter read?',
      },
      options: [
        { fr: '60 mA (I_tot = 20 + 40 + 0 mA)', ar: '60 mA لأن I_tot = 20 + 40 + 0 mA', en: '60 mA (I_tot = 20 + 40 + 0 mA)' },
        { fr: '20 mA (le courant prend toujours le chemin le plus court)', ar: '20 mA لأن التيار يأخذ دائماً أقصر مسار', en: '20 mA (current always takes the shortest path)' },
        { fr: '0 mA car la branche 3 est ouverte', ar: '0 mA لأن الفرع الثالث مفتوح', en: '0 mA because branch 3 is open' },
      ],
      correctIndex: 0,
      explanation: {
        fr: 'Chaque branche fermée sous 12 V conduit indépendamment. Par la loi des nœuds, la batterie fournit la somme : 20 + 40 = 60 mA.',
        ar: 'كل فرع مغلق تحت 12 V يمرّر تياره باستقلال تام. وبحسب قانون العقد، تزوّد البطارية مجموع التيارات: 20 + 40 = 60 mA.',
        en: 'Each closed parallel branch conducts independently across 12 V. By KCL, the battery delivers the sum: 20 + 40 = 60 mA.',
      },
    },
    teacherNote: {
      fr: 'Utilisez le bouton « Couper une branche » dans ce chapitre. Il montre concrètement que les branches parallèles restent indépendantes, alors qu’une coupure bloque tout un circuit série.',
      ar: 'جرّب زر «فتح فرع» في هذا الفصل لترى بوضوح أن الفروع المتوازية تظل مستقلة، على عكس دارات التوالي التي يتوقف فيها التيار بالكامل عند أي قطع.',
      en: 'Use the “Open a branch” toggle in this chapter — it shows vividly how parallel branches stay independent, whereas a single break halts an entire series loop.',
    },
  },
  {
    id: 7,
    slug: 'leds-kvl-parallel-trap',
    pageRef: 'Ch. 7 · LEDs',
    title: {
      fr: 'Mailles Non-Linéaires : LEDs & Piège du Parallèle',
      ar: 'الحلقات غير الخطية: مصابيح LED وفخ التوازي',
      en: 'Non-Linear KVL: LEDs & The Parallel Trap',
    },
    subtitle: {
      fr: 'Dimensionner une résistance de LED par la loi des mailles — et comprendre pourquoi deux LEDs différentes en parallèle se cannibalisent.',
      ar: 'احسب مقاومة حماية LED بقانون الحلقات، واكتشف لماذا يستأثر مصباح واحد بالتيار ويطفئ الآخر عند توصيلهما على التوازي.',
      en: 'Size a protective LED resistor with KVL — and learn why wiring two different LEDs directly in parallel starves one of them.',
    },
    analogyTitle: {
      fr: 'Deux clapets tarés à des pressions différentes',
      ar: 'صمّامان يفتحان عند ضغطين مختلفين',
      en: 'Two Spring Valves with Different Opening Pressures',
    },
    analogyText: {
      fr: 'Une LED rouge s’ouvre dès 1,9 m de pression, tandis qu’une LED bleue exige 3,1 m. Si on les place côte à côte sur le même tuyau, la rouge s’ouvre en premier et plafonne la pression à 1,9 m. La bleue reste alors fermée à jamais !',
      ar: 'تفتح الـ LED الحمراء عند جهد 1.9 V فقط، بينما تحتاج الزرقاء إلى 3.1 V. إذا رُبطتا جنباً إلى جنب على الأنبوب نفسه، تفتح الحمراء أولاً وتُبقي الضغط محصوراً عند 1.9 V، فتبقى الزرقاء مغلقة ومنطفئة تماماً.',
      en: 'A red LED opens as soon as pressure reaches 1.9 V, whereas a blue LED needs 3.1 V to budge. If you put them side-by-side on the same pipe, the red valve pops open first and holds the line down at 1.9 V — leaving the blue valve shut forever.',
    },
    theory: [
      {
        fr: 'Maille avec LED — La diode impose sa tension de seuil V_F (≈ 1,9 V pour une rouge, ≈ 3,1 V pour une bleue ou blanche). Par la loi des mailles, la résistance reçoit exactement le reste : U_R = E − V_F.',
        ar: 'الحلقة مع مصباح LED — يفرض الثنائي الضوئي جهد عتبته V_F (قرابة 1.9 V للأحمر و3.1 V للأزرق أو الأبيض). وبحسب قانون الحلقات، تأخذ المقاومة الفائض المتبقي تماماً: U_R = E − V_F.',
        en: 'A loop with an LED — the diode locks in its forward threshold V_F (~1.9 V for red, ~3.1 V for blue or white). By KVL, the resistor automatically absorbs whatever voltage is left over: U_R = E − V_F.',
      },
      {
        fr: 'Piège du parallèle — Si deux LEDs différentes partagent une seule résistance en parallèle, celle qui a le plus petit seuil V_F verrouille la tension du nœud V_A. Elle absorbe alors 100 % du courant (avec risque de destruction) et empêche l’autre de s’allumer.',
        ar: 'فخ التوصيل على التوازي — إذا تشارك مصباحا LED مختلفان مقاومة واحدة على التوازي، فإن صاحب العتبة الأصغر V_F يثبّت جهد العقدة V_A عند حده. عندئذٍ يسحب 100% من التيار (ما قد يتلفه) ويمنع المصباح الآخر من الإضاءة.',
        en: 'The parallel trap — if two different LEDs share a single resistor in parallel, whichever LED has the lower V_F clamps node voltage V_A down at its threshold. It hogs 100% of the current (risking burnout) and prevents the second LED from ever lighting up.',
      },
      {
        fr: 'La bonne solution — Prévoyez une résistance par branche parallèle afin de former deux mailles propres. Vous pouvez aussi câbler les LEDs en série si E > V_F1 + V_F2.',
        ar: 'الحل الصحيح — خصّص مقاومة مستقلة لكل فرع متوازٍ لتكوين حلقتين منفصلتين تماماً، أو وصّل المصباحين على التوالي إذا كان جهد المصدر أكبر من مجموع عتبتيهما (E > V_F1 + V_F2).',
        en: 'The clean fix — give each parallel branch its own resistor so each LED gets a separate KVL loop. Alternatively, wire them in series if your supply exceeds both drops combined (E > V_F1 + V_F2).',
      },
    ],
    formula: 'R = (E − ∑ V_F) / I_LED',
    formulaVars: [
      { symbol: 'V_F', meaning: { fr: 'Tension de seuil de la LED', ar: 'جهد العتبة الأمامي للـ LED', en: 'LED forward voltage' }, unit: 'V' },
      { symbol: 'E − ∑V_F', meaning: { fr: 'Tension restante sur R', ar: 'الجهد المتبقي على المقاومة R', en: 'Voltage dropped across R' }, unit: 'V' },
      { symbol: 'I_LED', meaning: { fr: 'Courant cible (ex. 10–20 mA)', ar: 'التيار المطلوب (مثلاً 10–20 mA)', en: 'Target current (e.g. 10–20 mA)' }, unit: 'mA' },
    ],
    examples: [
      {
        id: 'led-parallel-trap',
        pageRef: 'Ex. 7.1',
        title: { fr: 'Piège Rouge (1,9 V) // Bleue (3,1 V)', ar: 'فخ التوازي: أحمر (1.9 V) // أزرق (3.1 V)', en: 'Red (1.9 V) // Blue (3.1 V) Parallel Trap' },
        summary: {
          fr: 'Une seule résistance pour deux LEDs : la rouge brille à plein régime, la bleue reste noire.',
          ar: 'مقاومة واحدة لمصباحين: يشتعل الأحمر بأقصى سطوع بينما يبقى الأزرق منطفئاً تماماً.',
          en: 'One resistor shared by two LEDs: red shines at full power while blue stays completely dark.',
        },
        howItWorks: {
          fr: 'En mode piège (une seule résistance R₁ partagée), la LED rouge commence à conduire dès que V_A atteint 1,9 V et bloque ce nœud à 1,9 V. Comme la LED bleue exige au moins 3,1 V, aucun courant ne peut la traverser (I_bleue = 0 mA). Toute la tension excédentaire (E₁ − 1,9 V) passe alors par R₁ vers la seule LED rouge. Dès qu’on passe à des résistances séparées, chaque LED retrouve sa propre maille et les deux brillent normalement.',
          ar: 'في وضع الفخ (مع مشاركة مقاومة واحدة R₁)، تبدأ الـ LED الحمراء بالتوصيل فور وصول V_A إلى 1.9 V وتثبّت العقدة عند هذا الجهد. وبما أن الـ LED الزرقاء تحتاج إلى 3.1 V على الأقل، يبقى تيارها صفراً (I_blue = 0 mA)، ويتجه كل التيار الناتج عن الفائض (E₁ − 1.9 V) عبر R₁ نحو الحمراء وحدها. وبمجرد الفصل إلى مقاومتين مستقلتين، تستعيد كل LED حلقتها الخاصة ويضيئان معاً بشكل طبيعي.',
          en: 'In trap mode (one shared resistor R₁), the red LED begins conducting as soon as V_A hits 1.9 V and clamps the node right there. Because the blue LED needs at least 3.1 V, zero current flows through it (I_blue = 0 mA) and the entire excess voltage (E₁ − 1.9 V) pushes current through R₁ into red alone. Switching to separate resistors gives each LED its own loop so both glow normally.',
        },
        components: ['5V', '150Ω', 'LED R', 'LED B'],
      },
      {
        id: 'led-kvl-series',
        pageRef: 'Ex. 7.2',
        title: { fr: 'Dimensionnement KVL série', ar: 'حساب مقاومة LED على التوالي بقانون الحلقات', en: 'Series KVL LED Resistor Sizing' },
        summary: {
          fr: 'Calculez U_R = E − V_F et réglez R₁ pour viser 10 à 15 mA sans surchauffer la LED.',
          ar: 'احسب U_R = E − V_F واضبط R₁ للوصول إلى تيار آمن بين 10 و15 mA دون تسخين الـ LED.',
          en: 'Compute U_R = E − V_F and tune R₁ to target a safe 10–15 mA without overheating the LED.',
        },
        howItWorks: {
          fr: 'La résistance R₁ et la LED sont placées en série, et la diode maintient une tension quasi constante V_F à ses bornes (1,9 V pour une rouge, ou 5,0 V pour rouge + bleue en série). La loi des mailles envoie donc tout le surplus (E₁ − ∑V_F) sur R₁. C’est elle qui règle directement le courant de sécurité I = (E₁ − ∑V_F) / R₁, tandis que la LED s’éteint si E₁ passe sous ∑V_F.',
          ar: 'تُوصَل المقاومة R₁ والـ LED على التوالي، فتحافظ الـ LED على جهد شبه ثابت V_F على طرفيها (1.9 V للحمراء وحدها، أو 5.0 V للأحمر والأزرق معاً على التوالي). وبحسب قانون الحلقات، يتحمّل R₁ كامل الفرق (E₁ − ∑V_F) فيحدّد تيار الأمان مباشرة I = (E₁ − ∑V_F) / R₁، وتنطفئ الإضاءة إذا هبط E₁ دون ∑V_F.',
          en: 'Resistor R₁ and the LED sit in series, while the diode holds a nearly fixed drop V_F across itself (1.9 V for red, or 5.0 V for red + blue in series). KVL shifts the remaining voltage (E₁ − ∑V_F) onto R₁, which sets safe current directly via I = (E₁ − ∑V_F) / R₁ — and the LEDs turn off if E₁ drops below ∑V_F.',
        },
        components: ['9V', '470Ω', 'LED 2V'],
      },
    ],
    prediction: {
      question: {
        fr: 'Une pile 5 V alimente via une seule résistance 150 Ω une LED rouge (1,9 V) et une LED bleue (3,1 V) soudées en parallèle. Que se passe-t-il ?',
        ar: 'تغذّي بطارية 5 V عبر مقاومة واحدة 150 Ω مصباح LED أحمر (1.9 V) وآخر أزرق (3.1 V) ملحومين على التوازي. ماذا يحدث؟',
        en: 'A 5 V supply feeds a red LED (1.9 V) and a blue LED (3.1 V) soldered in parallel behind a single 150 Ω resistor. What happens?',
      },
      options: [
        { fr: 'Seule la rouge s’allume (à ~20,7 mA), la bleue reste éteinte à 1,9 V', ar: 'يضيء الأحمر فقط (~20.7 mA) ويبقى الأزرق منطفئاً عند 1.9 V', en: 'Only red lights (~20.7 mA); blue stays off at 1.9 V' },
        { fr: 'Les deux s’allument à moitié car le courant se divise en deux', ar: 'يضيئان بنصف الشدة لأن التيار ينقسم بينهما', en: 'Both glow dimly because current splits in half' },
        { fr: 'Seule la bleue s’allume car 3,1 V est plus grand', ar: 'يضيء الأزرق فقط لأن جهده 3.1 V أكبر', en: 'Only blue lights because 3.1 V is higher' },
      ],
      correctIndex: 0,
      explanation: {
        fr: 'La LED rouge conduit dès 1,9 V et bloque V_A à 1,9 V. Pour la bleue (seuil 3,1 V), 1,9 V est insuffisant ! Tout le courant (5−1,9)/150 = 20,7 mA passe dans la rouge.',
        ar: 'يبدأ المصباح الأحمر بالتوصيل عند 1.9 V ويثبّت V_A عند هذا الحد، وهو غير كافٍ أبداً لعتبة الأزرق (3.1 V). لذا يمر كامل التيار (5 − 1.9)/150 = 20.7 mA عبر الأحمر.',
        en: 'The red LED starts conducting at 1.9 V and pins node V_A right there, leaving too little voltage for the blue LED’s 3.1 V threshold. All (5 − 1.9)/150 = 20.7 mA flows through red.',
      },
    },
    teacherNote: {
      fr: 'Basculez l’interrupteur « Résistances séparées » sur le banc pour voir la LED bleue s’allumer instantanément dès que les deux branches sont découplées !',
      ar: 'جرّب تبديل مفتاح «مقاومات منفصلة» على المنضدة لترى الـ LED الزرقاء تضيء في اللحظة نفسها التي تنفصل فيها الحلقتان.',
      en: 'Flip the “Separate Resistors” switch on the bench to watch the blue LED snap on the instant each branch gets its own resistor.',
    },
  },
  {
    id: 8,
    slug: 'two-mesh-millman-bridge',
    pageRef: 'Ch. 8 · 2 Mailles',
    title: {
      fr: 'Réseaux à 2 Mailles, Théorème de Millman & Pont',
      ar: 'الشبكات ذات الحلقتين، مبرهنة ميلمان وجسر ويتستون',
      en: '2-Mesh Networks, Millman’s Theorem & Wheatstone Bridge',
    },
    subtitle: {
      fr: 'Résoudre deux sources et trois branches en deux lignes grâce au potentiel de nœud — et équilibrer un pont de mesure à 0,00 V.',
      ar: 'حل دارة بمصدرين وثلاثة فروع في سطرين فقط عبر جهد العقدة الوسطى، وتعلم كيفية موازنة جسر قياس عند 0.00 V تماماً.',
      en: 'Solve two sources and three branches in two quick lines using node voltage — and balance a precision sensor bridge down to 0.00 V.',
    },
    analogyTitle: {
      fr: 'Le lac central alimenté par deux réservoirs',
      ar: 'بحيرة وسطى يغذّيها خزّانان مرتفعان',
      en: 'A Central Basin Fed by Two Reservoirs',
    },
    analogyText: {
      fr: 'Deux châteaux d’eau E₁ et E₂ déversent vers un lac central V_A muni d’un exutoire R₃. Le niveau V_A s’équilibre exactement là où le débit total entrant égale le débit sortant par R₃.',
      ar: 'يصب خزانان E₁ وE₂ مياههما نحو حوض وسطي عند المنسوب V_A يملك مخرج تصريف R₃. يستقر منسوب الحوض V_A تماماً عند المستوى الذي يتساوى فيه مجموع الداخل مع الخارج عبر R₃.',
      en: 'Two water towers E₁ and E₂ drain into a central lake V_A that empties through outlet R₃. Water level V_A settles right where total incoming flow matches the flow leaving through R₃.',
    },
    theory: [
      {
        fr: 'Le raccourci de Millman — Dans un réseau à 2 mailles partageant un nœud A (E₁ via R₁, E₂ via R₂, charge R₃ vers GND), la méthode des mailles demande un système 2×2. En écrivant simplement I₁ + I₂ = I₃ au nœud A, le théorème de Millman donne directement le potentiel V_A en une ligne.',
        ar: 'اختصار ميلمان — في شبكة من حلقتين تشتركان في العقدة A (حيث E₁ عبر R₁، وE₂ عبر R₂، والحمل R₃ نحو الأرضي)، يتطلّب تحليل الحلقات حل معادلتين. أما بكتابة I₁ + I₂ = I₃ عند العقدة A، فتمنحك مبرهنة ميلمان جهد العقدة V_A مباشرةً في سطر واحد.',
        en: 'Millman’s shortcut — in a two-loop circuit sharing Node A (E₁ through R₁, E₂ through R₂, load R₃ to GND), mesh equations require a 2×2 system. By simply writing I₁ + I₂ = I₃ at Node A, Millman’s theorem hands you node voltage V_A in one line.',
      },
      {
        fr: 'Calcul rapide des courants — Une fois V_A trouvé, chaque courant se calcule par une simple soustraction : I₁ = (E₁ − V_A)/R₁, I₂ = (E₂ − V_A)/R₂ et I₃ = V_A / R₃.',
        ar: 'حساب سريع للتيارات — فور معرفة V_A، يُحسب تيار كل فرع بعملية طرح مباشرة: I₁ = (E₁ − V_A)/R₁، وI₂ = (E₂ − V_A)/R₂، وI₃ = V_A / R₃.',
        en: 'Fast branch currents — once V_A is solved, every branch current takes a single subtraction: I₁ = (E₁ − V_A)/R₁, I₂ = (E₂ − V_A)/R₂, and I₃ = V_A / R₃.',
      },
      {
        fr: 'Le pont de Wheatstone — Il place deux diviseurs de tension côte à côte. Dès que R₁ · R_L = R₂ · R₃, les deux nœuds atteignent le même potentiel (V_A = V_B) et aucun courant ne traverse le pont central.',
        ar: 'جسر ويتستون — يضع الجسر مقسّمَي جهد جنباً إلى جنب. وعندما يتحقق التناسب R₁ · R_L = R₂ · R₃ يتساوى جهدا العقدتين (V_A = V_B) فلا يمر أي تيار عبر الفرع الوسطي.',
        en: 'The Wheatstone bridge — it places two voltage dividers side by side. Whenever R₁ · R_L = R₂ · R₃, both midpoints reach the same voltage (V_A = V_B) and zero current crosses the center bridge.',
      },
    ],
    formula: 'V_A = (E₁/R₁ + E₂/R₂) / (1/R₁ + 1/R₂ + 1/R₃)   ·   Pont: R₁·R_L = R₂·R₃',
    formulaVars: [
      { symbol: 'V_A', meaning: { fr: 'Potentiel unique du nœud central', ar: 'الجهد الموحّد للعقدة الوسطى', en: 'Central node voltage' }, unit: 'V' },
      { symbol: 'I₁ + I₂', meaning: { fr: 'Somme entrante au nœud A', ar: 'مجموع التيارين الداخلين للعقدة A', en: 'Total current entering Node A' }, unit: 'mA' },
      { symbol: 'ΔV_AB', meaning: { fr: 'Déséquilibre du pont de mesure', ar: 'فرق جهد عدم توازن الجسر', en: 'Bridge imbalance voltage' }, unit: 'V' },
    ],
    examples: [
      {
        id: 'two-mesh-millman',
        pageRef: 'Ex. 8.1',
        title: { fr: 'Réseau 2 mailles (E₁, E₂, R₃)', ar: 'شبكة حلقتين بمصدرين وR₃', en: '2-Mesh Dual-Source Network' },
        summary: {
          fr: 'Modifiez E₁, E₂ et R₃ : voyez V_A et les 3 courants obéir simultanément à KVL et KCL.',
          ar: 'غيّر E₁ وE₂ وR₃ وراقب كيف يحقق V_A والتيارات الثلاثة قانوني الحلقات والعقد معاً.',
          en: 'Vary E₁, E₂, and R₃ to watch V_A and all three currents obey both KVL and KCL at the same time.',
        },
        howItWorks: {
          fr: 'Deux sources E₁ (via R₁) et E₂ (via R₂) convergent au nœud central A, relié à la masse par R₃. La tension V_A est la moyenne pondérée par les conductances (théorème de Millman) : V_A = (E₁/R₁ + E₂/R₂) / (1/R₁ + 1/R₂ + 1/R₃). Si V_A dépasse E₂, le courant I₂ s’inverse vers E₂ tout en vérifiant toujours I₁ + I₂ = I₃ au nœud A.',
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
          fr: 'Ajustez R_L pour annuler ΔV_AB = V_A − V_B à 0,00 V exactement.',
          ar: 'اضبط قيمة R_L حتى ينعدم فرق الجهد ΔV_AB = V_A − V_B عند 0.00 V تماماً.',
          en: 'Adjust R_L to null ΔV_AB = V_A − V_B cleanly down to 0.00 V.',
        },
        howItWorks: {
          fr: 'Le pont place deux diviseurs de tension en parallèle sur E₁. La branche gauche (R₁, R₂) fixe V_A = E₁ · R₂ / (R₁ + R₂), tandis que la branche droite (R₃, capteur R_L) fixe V_B = E₁ · R_L / (R₃ + R_L). Le voltmètre central lit la différence ΔV_AB = V_A − V_B. Dès que R_L / R₃ = R₂ / R₁, les potentiels s’égalisent (ΔV_AB = 0,00 V), ce qui permet de détecter d’infimes variations du capteur.',
          ar: 'يضع الجسر مقسّمَي جهد على التوازي مع المصدر E₁: يحدّد الفرع الأيسر (R₁, R₂) الجهد V_A = E₁ · R₂ / (R₁ + R₂)، بينما يحدّد الفرع الأيمن (R₃, الحساس R_L) الجهد V_B = E₁ · R_L / (R₃ + R_L). ويقرأ الفولتميتر الأوسط الفرق ΔV_AB = V_A − V_B. بمجرد تحقق R_L / R₃ = R₂ / R₁ يتساوى الجهدان (ΔV_AB = 0.00 V)، ما يسمح بالتقاط أدق تغير في الحساس.',
          en: 'The bridge wires two voltage dividers in parallel across E₁: the left leg (R₁, R₂) sets V_A = E₁ · R₂ / (R₁ + R₂), while the right leg (R₃, sensor R_L) sets V_B = E₁ · R_L / (R₃ + R_L). The center voltmeter measures ΔV_AB = V_A − V_B. Whenever R_L / R₃ = R₂ / R₁, both voltages equalize (ΔV_AB = 0.00 V), turning tiny sensor shifts into an easy-to-read signal.',
        },
        components: ['R₁', 'R₂', 'R₃', 'R_L'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans le réseau 2 mailles avec E₁ = 10 V (R₁ = 1 kΩ), E₂ = 4 V (R₂ = 1 kΩ) et R₃ = 1 kΩ vers GND, que vaut le potentiel V_A au nœud central ?',
        ar: 'في شبكة الحلقتين مع E₁ = 10 V (R₁ = 1 kΩ) وE₂ = 4 V (R₂ = 1 kΩ) وR₃ = 1 kΩ نحو الأرضي، كم يساوي جهد العقدة الوسطى V_A؟',
        en: 'In the 2-mesh network with E₁ = 10 V (R₁ = 1 kΩ), E₂ = 4 V (R₂ = 1 kΩ), and R₃ = 1 kΩ to GND, what is node potential V_A?',
      },
      options: [
        { fr: '4,67 V  [ (10 + 4 + 0) / 3 ]', ar: '4.67 V  [ (10 + 4 + 0) / 3 ]', en: '4.67 V  [ (10 + 4 + 0) / 3 ]' },
        { fr: '7,00 V  [ moyenne simple (10 + 4) / 2 ]', ar: '7.00 V  [ المتوسط البسيط (10 + 4) / 2 ]', en: '7.00 V  [ simple average (10 + 4) / 2 ]' },
        { fr: '14,00 V  [ somme des deux piles ]', ar: '14.00 V  [ مجموع البطاريتين ]', en: '14.00 V  [ sum of both batteries ]' },
      ],
      correctIndex: 0,
      explanation: {
        fr: 'Les trois résistances étant égales à 1 kΩ, la branche vers GND (0 V) pèse autant que E₁ et E₂ : V_A = (10 + 4 + 0) / 3 = 4,67 V !',
        ar: 'بما أن المقاومات الثلاث متساوية وتبلغ 1 kΩ، فإن الفرع المتصل بالأرضي (0 V) يملك الوزن نفسه مثل E₁ وE₂، فتصبح النتيجة V_A = (10 + 4 + 0) / 3 = 4.67 V.',
        en: 'Because all three resistors equal 1 kΩ, the branch to GND (0 V) carries just as much weight as E₁ and E₂: V_A = (10 + 4 + 0) / 3 = 4.67 V.',
      },
    },
    teacherNote: {
      fr: 'Remarquez que dans cet exemple (V_A = 4,67 V > E₂ = 4 V), I₂ devient légèrement négatif (−0,67 mA). La maille 1 recharge alors la source de 4 V !',
      ar: 'لاحظ أن قيمة V_A = 4.67 V هنا أكبر من E₂ = 4 V، مما يجعل I₂ سالباً قليلاً (−0.67 mA) — أي إن الحلقة الأولى تدفع تياراً يعيد شحن مصدر 4 V.',
      en: 'Notice that in this example V_A (4.67 V) rises above E₂ (4 V), turning I₂ slightly negative (−0.67 mA) as loop 1 pushes current back into the 4 V source.',
    },
  },
  {
    id: 9,
    slug: 'internal-resistance-sag',
    pageRef: 'Ch. 9 · Pile r_i',
    title: {
      fr: 'Résistance Interne r_i & Effondrement de Batterie',
      ar: 'المقاومة الداخلية r_i وهبوط جهد البطارية',
      en: 'Internal Resistance r_i & Battery Voltage Sag',
    },
    subtitle: {
      fr: 'Pourquoi une pile mesurée à 9,0 V au repos chute à 6,2 V dès que le moteur démarre. Modélisez ce phénomène avec une simple maille r_i + R_L.',
      ar: 'لماذا تقرأ البطارية 9.0 V وهي مستريحة ثم تهبط فجأة إلى 6.2 V لحظة تشغيل المحرك؟ فسّر هذه الظاهرة عبر حلقة بسيطة تجمع r_i + R_L.',
      en: 'Why a battery measuring 9.0 V at rest suddenly drops to 6.2 V the moment a motor spins up — model it with a simple r_i + R_L loop.',
    },
    analogyTitle: {
      fr: 'La pression statique vs tuyau bouché',
      ar: 'ضغط الماء الساكن مقابل أنبوب متكلّس من الداخل',
      en: 'Static Pressure vs. a Clogged Pipe',
    },
    analogyText: {
      fr: 'À robinet fermé (I = 0), même un tuyau à moitié entartré affiche la pression maximale du réseau. Mais dès qu’on ouvre grand la vanne, le tartre interne r_i freine le débit et mange une partie de la pression avant même la sortie.',
      ar: 'عند إغلاق الصنبور تماماً (I = 0)، يُظهر حتى الأنبوب المتكلّس من الداخل كامل ضغط الشبكة. لكن فور فتح الصمام على مصراعيه، تعيق الرواسب الداخلية r_i التدفق وتستهلك جزءاً من الضغط قبل أن يصل الماء إلى المخرج أصلاً.',
      en: 'With the tap shut (I = 0), even a half-clogged pipe holds full static line pressure. Open the valve wide, though, and internal buildup r_i chokes the flow and wastes pressure before water ever leaves the spout.',
    },
    theory: [
      {
        fr: 'Source réelle = pile idéale + r_i — Aucune source réelle n’est parfaite : on la modélise par une FEM idéale E en série avec une résistance interne r_i. La loi des mailles donne alors V_bornes = E − r_i · I.',
        ar: 'المصدر الحقيقي = بطارية مثالية + r_i — لا توجد بطارية مثالية في الواقع؛ لذلك نمثّلها بقوة دافعة كهربائية مثالية E موصولة على التوالي مع مقاومة داخلية r_i. عندئذٍ يعطينا قانون الحلقات الجهد المتاح على الأقطاب: V_bornes = E − r_i · I.',
        en: 'Real source = ideal battery + r_i — no physical power source is ideal, so we model it as an ideal EMF E in series with internal resistance r_i. By KVL, terminal voltage is V_term = E − r_i · I.',
      },
      {
        fr: 'Le piège du voltmètre à vide — Mesurer une pile 9 V sans charge (I ≈ 0) ne révèle pas son usure. Une pile usée affiche souvent encore E ≈ 8,7 V à vide, alors que sa résistance interne r_i a grimpé à 20–50 Ω.',
        ar: 'فخ قياس البطارية من دون حمل — فحص بطارية 9 V بالفولتميتر وحده من دون سحب تيار (I ≈ 0) يخدعك ولا يكشف تآكلها؛ إذ قد تعرض البطارية المستهلكة E ≈ 8.7 V في الفراغ بينما تكون مقاومتها الداخلية r_i قد ارتفعت إلى 20–50 Ω.',
        en: 'The no-load voltmeter trap — checking a 9 V battery with nothing connected (I ≈ 0) hides wear. A nearly spent cell often still reads E ≈ 8.7 V open-circuit, even while its internal resistance r_i has climbed to 20–50 Ω.',
      },
      {
        fr: 'Rendement de transfert — Il vaut η = R_L / (r_i + R_L). La puissance utile sur R_L atteint son maximum lorsque R_L = r_i, mais avec 50 % de l’énergie perdue en chaleur dans la pile.',
        ar: 'كفاءة نقل الطاقة — تُحسب بالعلاقة η = R_L / (r_i + R_L). وتبلغ القدرة المفيدة على الحمل R_L ذروتها عندما يتساوى R_L = r_i، غير أن 50% من الطاقة يضيع حينها على شكل حرارة داخل البطارية نفسها.',
        en: 'Transfer efficiency — efficiency equals η = R_L / (r_i + R_L). Useful load power peaks when R_L = r_i, though half of the total energy is lost as heat inside the battery itself.',
      },
    ],
    formula: 'V_bornes = E − r_i · I   &   P_perdue = r_i · I²',
    formulaVars: [
      { symbol: 'E', meaning: { fr: 'FEM à vide de la pile', ar: 'القوة الدافعة للبطارية من دون حمل', en: 'Open-circuit battery EMF' }, unit: 'V' },
      { symbol: 'r_i', meaning: { fr: 'Résistance interne de la source', ar: 'المقاومة الداخلية للمصدر', en: 'Internal source resistance' }, unit: 'Ω' },
      { symbol: 'V_bornes', meaning: { fr: 'Tension réelle disponible en charge', ar: 'الجهد الحقيقي المتاح عند التحميل', en: 'Actual terminal voltage under load' }, unit: 'V' },
    ],
    examples: [
      {
        id: 'ri-battery-sag',
        pageRef: 'Ex. 9.1',
        title: { fr: 'Pile neuve vs pile usée en charge', ar: 'بطارية جديدة مقابل بطارية مستهلكة تحت الحمل', en: 'Fresh vs. Worn Battery Under Load' },
        summary: {
          fr: 'Montez r_i de 0,5 Ω à 15 Ω et observez V_bornes s’effondrer dès que R_L tire du courant.',
          ar: 'ارفع r_i من 0.5 Ω إلى 15 Ω ولاحظ كيف ينهار V_bornes بمجرد أن يسحب الحمل R_L تياراً.',
          en: 'Raise r_i from 0.5 Ω to 15 Ω and watch V_term sag the moment R_L draws current.',
        },
        howItWorks: {
          fr: 'Une pile réelle se comporte comme une source parfaite E₁ suivie en série d’une résistance interne r_i cachée dans son boîtier. À vide (R_L débranchée), I = 0 : la chute interne r_i · I est nulle et les bornes affichent E₁. Dès que R_L est connectée, le courant I = E₁ / (r_i + R_L) crée une perte U_int = r_i · I à l’intérieur de la pile, ne laissant plus que V_bornes = E₁ − r_i · I à la charge.',
          ar: 'تتصرف البطارية الحقيقية كمصدر مثالي E₁ تليه على التوالي مقاومة داخلية r_i مخبأة داخل غلافها. في الفراغ (عند فصل R_L)، يكون I = 0؛ فلا يحدث أي هبوط داخلي وتقرأ الأقطاب الجهد الكامل E₁. لكن فور توصيل R_L، يُنتج التيار I = E₁ / (r_i + R_L) خسارة داخلية U_int = r_i · I داخل البطارية، فلا يصل إلى الحمل سوى المتبقي V_bornes = E₁ − r_i · I.',
          en: 'A real battery acts like a perfect source E₁ in series with an internal resistance r_i tucked inside its case. Open-circuit (R_L disconnected), I = 0, so the internal drop r_i · I is zero and the posts read full E₁. As soon as R_L is wired in, current I = E₁ / (r_i + R_L) creates an internal loss U_int = r_i · I inside the battery, leaving only V_term = E₁ − r_i · I for the load.',
        },
        components: ['9V', 'r_i', 'R_L'],
      },
    ],
    prediction: {
      question: {
        fr: 'Une batterie de 12 V (r_i = 0,5 Ω) alimente un démarreur tirant I = 8 A (ou R_L = 1 Ω). Que vaut V_bornes mesuré aux cosses ?',
        ar: 'تغذّي بطارية 12 V (مقاومتها الداخلية r_i = 0.5 Ω) بادئ تشغيل يسحب I = 8 A (أو حملاً R_L = 1 Ω). كم يقيس الفولتميتر على أقطاب البطارية؟',
        en: 'A 12 V battery (r_i = 0.5 Ω) powers a starter drawing I = 8 A (with R_L = 1 Ω). What voltage V_term appears across its terminals?',
      },
      options: [
        { fr: '8,0 V  (V_bornes = 12 − 0,5 × 8)', ar: '8.0 V  (V_bornes = 12 − 0.5 × 8)', en: '8.0 V  (V_term = 12 − 0.5 × 8)' },
        { fr: '12,0 V  (la pile garde sa tension nominale)', ar: '12.0 V  (تحتفظ البطارية بجهدها الاسمي)', en: '12.0 V  (battery always holds its rated 12 V)' },
        { fr: '16,0 V  (la résistance interne ajoute de la tension)', ar: '16.0 V  (المقاومة الداخلية ترفع الجهد)', en: '16.0 V  (internal resistance adds voltage)' },
      ],
      correctIndex: 0,
      explanation: {
        fr: 'Par la loi des mailles : V_bornes = E − r_i · I = 12 − (0,5 × 8) = 8,0 V. Les 4 V manquants chauffent l’intérieur de la batterie !',
        ar: 'بحسب قانون الحلقات: V_bornes = E − r_i · I = 12 − (0.5 × 8) = 8.0 V. أما الـ 4 V المفقودة فتتحوّل إلى حرارة تسخّن البطارية من الداخل.',
        en: 'By KVL: V_term = E − r_i · I = 12 − (0.5 × 8) = 8.0 V. The missing 4 V is wasted heating the inside of the battery.',
      },
    },
    teacherNote: {
      fr: 'Reliez ce chapitre au test des piles au multimètre. C’est exactement pourquoi les testeurs de piles intègrent une résistance de charge de 10 Ω à 100 Ω pendant la mesure.',
      ar: 'اربط هذا الدرس بفحص البطاريات عملياً بالمقياس؛ فلهذا السبب تحديداً تحتوي أجهزة فحص البطاريات على مقاومة حمل من 10 Ω إلى 100 Ω أثناء القياس.',
      en: 'Connect this lesson directly to real multimeter battery checks — it is the exact reason dedicated battery testers switch in a 10 Ω to 100 Ω test load while measuring.',
    },
  },
  {
    id: 10,
    slug: 'fault-diagnosis-kvl-kcl',
    pageRef: 'Ch. 10 · Diagnostic',
    title: {
      fr: 'Dépannage au Multimètre par KVL & KCL',
      ar: 'تشخيص الأعطال بالمقياس المتعدّد عبر KVL وKCL',
      en: 'Multimeter Fault Diagnosis with KVL & KCL',
    },
    subtitle: {
      fr: 'Utiliser les signatures de tension et de courant pour localiser sans dessouder une piste coupée (circuit ouvert) ou un court-circuit.',
      ar: 'استخدم دلالات الجهد والتيار لاكتشاف المسار المقطوع (الدارة المفتوحة) أو القصر الكهربائي بدقة من دون فك أي لحام.',
      en: 'Use voltage and current clues to pinpoint a broken trace (open circuit) or solder bridge (short circuit) without desoldering a single part.',
    },
    analogyTitle: {
      fr: 'Le détective de circulation routière',
      ar: 'محقّق حركة المرور على الطريق',
      en: 'The Highway Traffic Detective',
    },
    analogyText: {
      fr: 'Un pont coupé bloque toutes les voitures derrière lui. Le flux tombe à zéro et toute la pression s’accumule juste devant la coupure. À l’inverse, un pont court-circuité fait tomber sa propre tension à 0 V pendant que le reste du circuit sature.',
      ar: 'الجسر المقطوع يوقف كل السيارات خلفه؛ فينعدم التدفق إلى الصفر ويتجمّع كامل الضغط أمام نقطة القطع مباشرة. وفي المقابل، يُسقط القصر جهده الخاص إلى 0 V بينما يندفع تيار قوي عبر بقية الدارة.',
      en: 'A collapsed bridge stops every car behind it: traffic drops to zero while full pressure stacks up right across the gap. A shorted section drops 0 V across itself while pushing heavy surge traffic through the rest of the route.',
    },
    theory: [
      {
        fr: 'Signature d’un CIRCUIT OUVERT en série — Le courant I tombe à 0,00 mA partout. Tous les composants sains passent à U = R·0 = 0 V, et 100 % de la tension E apparaît aux bornes de la coupure.',
        ar: 'بصمة الدارة المفتوحة على التوالي — يهبط التيار I إلى 0.00 mA في الدارة كلها، وتقرأ كل العناصر السليمة U = R·0 = 0 V، بينما يظهر 100% من جهد المصدر E كاملاً على طرفي القطع.',
        en: 'Open-circuit clue in series — current I drops to 0.00 mA everywhere. Every healthy resistor drops U = R·0 = 0 V, so 100% of supply voltage E shows up right across the break.',
      },
      {
        fr: 'Signature d’un COURT-CIRCUIT — Aux bornes d’un composant court-circuité, la tension tombe à 0,00 V. En même temps, les résistances restées en série voient leur chute de tension et leur courant grimper brutalement.',
        ar: 'بصمة القصر الكهربائي — ينخفض الجهد على طرفي العنصر المقصور إلى 0.00 V، وفي الوقت نفسه يرتفع الجهد والتيار فجأةً في المقاومات المتبقية على التوالي.',
        en: 'Short-circuit clue — voltage across the shorted component collapses to 0.00 V. At the same time, the remaining series resistors jump sharply in both voltage drop and current.',
      },
      {
        fr: 'En parallèle, c’est l’inverse — Un circuit ouvert n’interrompt qu’une seule branche. En revanche, un court-circuit sur une branche tire tout le nœud commun à 0 V.',
        ar: 'في التوازي ينقلب التأثير — يوقف القطع فرعاً واحداً فقط وتبقى الفروع الأخرى تعمل، أما القصر في أي فرع فيسحب جهد العقدة المشتركة كلها إلى 0 V.',
        en: 'In parallel, the roles flip — an open circuit knocks out only its own branch, whereas a short in one branch drags the entire shared node down to 0 V.',
      },
    ],
    formula: 'Ouvert : I = 0, U_coupure = E   ·   Court-circuit : U_cc = 0 V, I = E / R_restant',
    formulaVars: [
      { symbol: 'U_coupure', meaning: { fr: 'Tension mesurée sur la rupture', ar: 'الجهد المقاس عبر نقطة القطع', en: 'Voltage measured across open break' }, unit: 'V' },
      { symbol: 'U_cc', meaning: { fr: 'Tension nulle aux bornes du pont de soudure', ar: 'الجهد الصفري على طرفي القصر', en: 'Zero voltage across solder short' }, unit: 'V' },
    ],
    examples: [
      {
        id: 'fault-series-lab',
        pageRef: 'Ex. 10.1',
        title: { fr: 'Injecteur de pannes Série (Ouvert / CC)', ar: 'مختبر أعطال التوالي (قطع / قصر)', en: 'Series Fault Injector (Open / Short)' },
        summary: {
          fr: 'Injectez une rupture ou un court-circuit sur R₂ et lisez les signatures au voltmètre.',
          ar: 'أحدِث قطعاً أو قصراً في R₂ واقرأ البصمة الدقيقة لكل عطل على الفولتميتر.',
          en: 'Inject an open break or a short across R₂ and read each fault’s unmistakable voltmeter clues.',
        },
        howItWorks: {
          fr: 'Dans cette maille série E₁ → R₁ → A → R₂ → GND, observez les deux pannes types. En panne « Ouvert » sur R₂, le courant tombe à 0 mA partout : R₁ n’a plus aucune chute (0 V) et le nœud A monte à E₁, affichant toute la pile sur la coupure. En panne « Court-circuit » sur R₂, le nœud A est tiré à 0,00 V : 100 % de E₁ s’applique sur R₁ et le courant grimpe fortement.',
          ar: 'في حلقة التوالي E₁ → R₁ → A → R₂ → GND، لاحظ العطلين النموذجيين. عند حدوث عطل «قطع» في R₂، ينعدم التيار إلى 0 mA في الدارة بأكملها: فلا يقع أي هبوط على R₁ (0 V)، ويرتفع جهد العقدة A إلى E₁ ليُظهر كامل جهد البطارية على القطع. أما عند عطل «قصر» في R₂، فيُسحب جهد العقدة A إلى 0.00 V، ويتحمّل R₁ وحده 100% من E₁ مع ارتفاع حاد في التيار.',
          en: 'In series loop E₁ → R₁ → A → R₂ → GND, watch both classic faults. With an Open on R₂, current drops to 0 mA everywhere: R₁ drops 0 V and Node A floats up to full E₁, placing the entire battery across the break. With a Short across R₂, Node A is clamped to 0.00 V, placing 100% of E₁ across R₁ and spiking current.',
        },
        components: ['9V', '1kΩ', '2kΩ', 'Sonde'],
      },
      {
        id: 'fault-parallel-lab',
        pageRef: 'Ex. 10.2',
        title: { fr: 'Injecteur de pannes Parallèle', ar: 'مختبر أعطال التوازي', en: 'Parallel Fault Injector' },
        summary: {
          fr: 'Comparez la survie du circuit sous panne ouverte vs l’effondrement total sous court-circuit.',
          ar: 'قارن استمرار عمل الفرع السليم عند القطع مقابل انهيار الخط المشترك بالكامل عند القصر.',
          en: 'Compare how healthy branches survive an open fault versus how a short collapses the whole bus.',
        },
        howItWorks: {
          fr: 'Deux branches R₁ et R₂ sont alimentées en parallèle par le bus V_A. Si la branche R₂ subit une coupure, son courant I₂ tombe à 0 mA mais la branche R₁ garde la tension E₁ et continue de fonctionner normalement. En revanche, si R₂ se met en court-circuit vers la masse, tout le bus V_A s’effondre à 0 V (ou déclenche la protection) et prive également R₁ de tension.',
          ar: 'يتغذى الفرعان R₁ وR₂ على التوازي من الخط المشترك V_A. إذا تعرّض الفرع R₂ لقطع، يهبط تياره وحده I₂ إلى 0 mA بينما يحتفظ الفرع R₁ بكامل الجهد E₁ ويواصل العمل بشكل طبيعي. على العكس تماماً، إذا تعرّض R₂ لقصر نحو الأرضي، ينهار الخط المشترك V_A بأكمله إلى 0 V (أو يفعّل الحماية) ويُحرم R₁ أيضاً من التغذية.',
          en: 'Two branches R₁ and R₂ share parallel bus V_A. If R₂ opens, only I₂ drops to 0 mA while R₁ keeps full E₁ and continues operating normally. By contrast, if R₂ shorts to ground, the entire shared rail V_A collapses to 0 V (or trips protection), starving R₁ as well.',
        },
        components: ['9V', '1kΩ', '2kΩ', 'Sonde'],
      },
    ],
    prediction: {
      question: {
        fr: 'Sur une boucle série 9 V → R₁ (1 kΩ) → R₂ (2 kΩ) → GND, vous mesurez V_A = 9,00 V entre R₁ et R₂, et I = 0 mA. Quelle est la panne ?',
        ar: 'في حلقة توالي 9 V → R₁ (1 kΩ) → R₂ (2 kΩ) → GND، قست الجهد V_A = 9.00 V بين R₁ وR₂، وكان التيار I = 0 mA. ما هو العطل؟',
        en: 'In the series loop 9 V → R₁ (1 kΩ) → R₂ (2 kΩ) → GND, you measure V_A = 9.00 V between R₁ and R₂, and I = 0 mA. What is the fault?',
      },
      options: [
        { fr: 'R₂ (ou la piste vers GND) est coupée (circuit ouvert)', ar: 'المقاومة R₂ (أو المسار نحو الأرضي) مقطوعة (دارة مفتوحة)', en: 'R₂ (or its GND trace) is open-circuited' },
        { fr: 'R₂ est en court-circuit vers GND', ar: 'المقاومة R₂ في حالة قصر نحو الأرضي', en: 'R₂ is shorted to GND' },
        { fr: 'La pile 9 V est déchargée', ar: 'بطارية 9 V فارغة تماماً', en: 'The 9 V battery is dead' },
      ],
      correctIndex: 0,
      explanation: {
        fr: 'Si R₂ était en court-circuit, V_A vaudrait 0 V ! Mesurer 9 V à V_A avec I = 0 mA prouve que R₁ est intègre (0 V dessus) et que R₂/GND est ouvert.',
        ar: 'لو كانت R₂ مقصورة لكانت قراءة V_A تساوي 0 V! أمّا قياس 9 V عند V_A مع I = 0 mA فيثبت أن R₁ سليمة (هبوطها 0 V) وأن القطع موجود في R₂ أو مسار الأرضي.',
        en: 'If R₂ were shorted, V_A would be 0 V. Reading 9 V at V_A with I = 0 mA proves R₁ is intact (0 V drop across it) and the break sits in R₂ or its ground path.',
      },
    },
    teacherNote: {
      fr: 'C’est le réflexe le plus précieux en dépannage réel. Retenez que mesurer toute la tension d’alimentation aux bornes d’un composant signale aussitôt une coupure interne.',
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
      fr: 'Remplacer tout réseau linéaire complexe vu par une charge R_L par une seule pile idéale E_th en série avec une seule résistance R_th.',
      ar: 'استبدل أي شبكة مقاومات ومصادر معقدة يراها الحمل R_L بمصدر مثالي وحيد E_th على التوالي مع مقاومة وحيدة R_th.',
      en: 'Replace any complex linear network seen by load R_L with a single ideal battery E_th in series with one resistor R_th.',
    },
    analogyTitle: {
      fr: 'La boîte noire vue depuis la prise murale',
      ar: 'الصندوق الأسود كما يراه المأخذ الخارجي',
      en: 'The Black-Box Wall Outlet',
    },
    analogyText: {
      fr: 'Peu importe le labyrinthe de tuyaux et de pompes caché derrière le mur : si vous branchez un manomètre à vide, vous lisez la pression E_th, et la pente de chute lorsque vous ouvrez le robinet donne R_th. Toute charge R_L voit exactement une simple maille E_th + R_th.',
      ar: 'مهما كان تشابك الأنابيب والمضخات خلف الجدار، يكفي أن تقيس الضغط من دون سحب لتقرأ E_th، وأن تلاحظ انخفاضه عند فتح الصنبور لتعرف R_th. بالنسبة للحمل R_L، كل ما خلف الجدار يتصرف كحلقة واحدة بسيطة E_th + R_th.',
      en: 'No matter how tangled the pipes and pumps hidden behind a wall may be, reading static pressure with the tap closed gives E_th, and measuring how pressure dips when you open the valve gives R_th. Any load R_L behaves just as if hooked up to that single E_th + R_th pair.',
    },
    theory: [
      {
        fr: 'Étape 1 (Trouver E_th) — Débranchez la charge R_L pour laisser les bornes A–B ouvertes. La tension mesurée à vide entre A et B vaut exactement E_th (par exemple E₁ · R₂ / (R₁ + R₂) pour un pont diviseur).',
        ar: 'الخطوة ١ (إيجاد E_th) — افصل الحمل R_L لتترك الطرفين A–B مفتوحين. الجهد المقاس في الفراغ بين A وB هو بالضبط E_th (مثلاً E₁ · R₂ / (R₁ + R₂) في مقسّم الجهد).',
        en: 'Step 1 (Find E_th) — disconnect load R_L so terminals A–B sit open. The open-circuit voltage you measure between A and B is E_th (for example, E₁ · R₂ / (R₁ + R₂) in a divider).',
      },
      {
        fr: 'Étape 2 (Trouver R_th) — Charge toujours débranchée, éteignez toutes les sources indépendantes en remplaçant les sources de tension par de simples fils. Calculez ensuite la résistance vue entre A et B : R_th = R₁ // R₂ = (R₁ · R₂) / (R₁ + R₂).',
        ar: 'الخطوة ٢ (إيجاد R_th) — مع بقاء الحمل مفصولاً، أطفئ جميع المصادر المستقلة باستبدال مصادر الجهد بأسلاك توصيل عادية، ثم احسب المقاومة المكافئة بين A وB: R_th = R₁ // R₂ = (R₁ · R₂) / (R₁ + R₂).',
        en: 'Step 2 (Find R_th) — keeping R_L disconnected, turn off all independent sources by replacing ideal voltage sources with plain wires. Then compute the resistance looking back into A–B: R_th = R₁ // R₂ = (R₁ · R₂) / (R₁ + R₂).',
      },
      {
        fr: 'Étape 3 (Rebrancher R_L) — Le circuit entier se ramène à une maille à deux résistances ! On obtient V_L = E_th · R_L / (R_th + R_L) et I_L = E_th / (R_th + R_L), identiques au millivolt près au réseau complet.',
        ar: 'الخطوة ٣ (إعادة وصل R_L) — تنكمش الشبكة بأكملها الآن إلى حلقة واحدة بمقاومتين! فتحصل على V_L = E_th · R_L / (R_th + R_L) وI_L = E_th / (R_th + R_L)، متطابقتين تماماً مع الشبكة الكاملة.',
        en: 'Step 3 (Reconnect R_L) — the entire circuit now shrinks to a single two-resistor loop! You immediately get V_L = E_th · R_L / (R_th + R_L) and I_L = E_th / (R_th + R_L), matching the full circuit down to the millivolt.',
      },
    ],
    formula: 'E_th = V_vide   ·   R_th = R₁·R₂ / (R₁ + R₂)   ·   V_L = E_th · R_L / (R_th + R_L)',
    formulaVars: [
      { symbol: 'E_th', meaning: { fr: 'Tension de Thévenin à vide (A–B)', ar: 'جهد ثيفنان في الفراغ بين A وB', en: 'Open-circuit Thévenin voltage (A–B)' }, unit: 'V' },
      { symbol: 'R_th', meaning: { fr: 'Résistance équivalente sources éteintes', ar: 'المقاومة المكافئة بعد إطفاء المصادر', en: 'Equivalent resistance with sources zeroed' }, unit: 'Ω' },
      { symbol: 'I_N', meaning: { fr: 'Courant de Norton = E_th / R_th', ar: 'تيار نورتن = E_th / R_th', en: 'Norton current = E_th / R_th' }, unit: 'mA' },
    ],
    examples: [
      {
        id: 'thevenin-divider',
        pageRef: 'Ex. 11.1',
        title: { fr: 'Réduction du pont diviseur (E₁, R₁, R₂)', ar: 'اختزال مقسّم الجهد إلى مكافئ ثيفنان (E₁, R₁, R₂)', en: 'Voltage Divider Thévenin Reduction (E₁, R₁, R₂)' },
        summary: {
          fr: 'Comparez le pont diviseur complet et son modèle (E_th, R_th) : observez que V_L et I_L restent strictement identiques.',
          ar: 'قارن بين مقسّم الجهد الكامل ونموذج (E_th, R_th) ولاحظ تطابق V_L وI_L بدقة تامة.',
          en: 'Compare the full voltage divider against its (E_th, R_th) equivalent and watch V_L and I_L match identically.',
        },
        howItWorks: {
          fr: 'Pour simplifier le pont (E₁, R₁, R₂) vu par R_L, on commence par débrancher R_L afin de lire la tension à vide E_th = E₁ · R₂ / (R₁ + R₂). Ensuite, on remplace idéalement la pile E₁ par un fil vers GND, ce qui place R₁ et R₂ en parallèle entre A et B : R_th = R₁ // R₂. Enfin, on rebranche R_L sur le couple (E_th, R_th) : le courant I_L = E_th / (R_th + R_L) et la tension V_L restent strictement identiques à ceux du pont complet.',
          ar: 'لتبسيط مقسّم الجهد (E₁, R₁, R₂) كما يراه الحمل R_L، نبدأ بفصل R_L لقراءة الجهد في الفراغ E_th = E₁ · R₂ / (R₁ + R₂). بعد ذلك نستبدل البطارية E₁ بسلك مثالي نحو الأرضي، مما يضع R₁ وR₂ على التوازي بين A وB لتكون المقاومة R_th = R₁ // R₂. وأخيراً نعيد وصل R_L بالنموذج (E_th, R_th)، فيتطابق التيار I_L = E_th / (R_th + R_L) والجهد V_L تماماً مع الدارة الأصلية.',
          en: 'To simplify divider (E₁, R₁, R₂) from R_L’s viewpoint, start by disconnecting R_L to read the open-circuit voltage E_th = E₁ · R₂ / (R₁ + R₂). Next, replace ideal battery E₁ with a wire to GND, putting R₁ and R₂ in parallel across A–B so R_th = R₁ // R₂. Finally, reconnect R_L to (E_th, R_th): current I_L = E_th / (R_th + R_L) and voltage V_L stay 100% identical to the full divider.',
        },
        components: ['E₁', 'R₁', 'R₂', 'R_L'],
      },
      {
        id: 'thevenin-dual-mesh',
        pageRef: 'Ex. 11.2',
        title: { fr: 'Thévenin sur réseau à 2 sources (E₁, E₂)', ar: 'ثيفنان لشبكة بمصدرين (E₁, E₂)', en: 'Thévenin for a 2-Source Network (E₁, E₂)' },
        summary: {
          fr: 'Réduisez un réseau actif à deux piles vers une seule source E_th via Millman et R_th = R₁ // R₂.',
          ar: 'اختزل شبكة نشطة ببطاريتين إلى مصدر وحيد E_th عبر ميلمان ومقاومة وحيدة R_th = R₁ // R₂.',
          en: 'Reduce an active two-battery network into a single E_th via Millman and R_th = R₁ // R₂.',
        },
        howItWorks: {
          fr: 'Deux sources E₁ (via R₁) et E₂ (via R₂) alimentent ensemble le nœud de sortie A où se branche R_L. Lorsque R_L est débranchée, le théorème de Millman donne aussitôt la tension à vide E_th = (E₁/R₁ + E₂/R₂) / (1/R₁ + 1/R₂). En éteignant E₁ et E₂ (mises à 0 V), R₁ et R₂ se retrouvent en parallèle vers la masse, soit R_th = R₁ // R₂. Toute variation de R_L se calcule alors en une seule division.',
          ar: 'يغذّي المصدران E₁ (عبر R₁) وE₂ (عبر R₂) معاً عقدة الخرج A التي يتصل بها الحمل R_L. عندما يكون R_L مفصولاً، تمنحنا مبرهنة ميلمان مباشرةً جهد الفراغ E_th = (E₁/R₁ + E₂/R₂) / (1/R₁ + 1/R₂). وبإطفاء E₁ وE₂ (إرجاعهما إلى 0 V)، تتصل R₁ وR₂ على التوازي نحو الأرضي لتعطي R_th = R₁ // R₂، وعندها يُحسب تأثير أي تغيير في R_L بقسمة واحدة بسيطة.',
          en: 'Two sources E₁ (via R₁) and E₂ (via R₂) both feed output Node A where R_L connects. With R_L disconnected, Millman’s theorem immediately delivers open-circuit voltage E_th = (E₁/R₁ + E₂/R₂) / (1/R₁ + 1/R₂). Zeroing both E₁ and E₂ to 0 V puts R₁ and R₂ in parallel to GND, giving R_th = R₁ // R₂ — so any new load R_L takes just one quick division.',
        },
        components: ['E₁', 'E₂', 'R₁', 'R₂', 'R_L'],
      },
    ],
    prediction: {
      question: {
        fr: 'Un pont diviseur E₁ = 12 V avec R₁ = 2 kΩ et R₂ = 2 kΩ alimente une charge R_L = 1 kΩ. Quels sont E_th et R_th vus par R_L ?',
        ar: 'مقسّم جهد E₁ = 12 V مع R₁ = 2 kΩ وR₂ = 2 kΩ يغذّي حملاً R_L = 1 kΩ. ما قيمتا E_th وR_th اللتان يراهما الحمل R_L؟',
        en: 'A 12 V divider with R₁ = 2 kΩ and R₂ = 2 kΩ feeds load R_L = 1 kΩ. What are E_th and R_th seen by R_L?',
      },
      options: [
        { fr: 'E_th = 6,0 V et R_th = 1,0 kΩ (donc V_L = 3,0 V)', ar: 'E_th = 6.0 V وR_th = 1.0 kΩ (ومن ثَم V_L = 3.0 V)', en: 'E_th = 6.0 V and R_th = 1.0 kΩ (giving V_L = 3.0 V)' },
        { fr: 'E_th = 6,0 V et R_th = 4,0 kΩ (R₁ + R₂)', ar: 'E_th = 6.0 V وR_th = 4.0 kΩ (R₁ + R₂)', en: 'E_th = 6.0 V and R_th = 4.0 kΩ (R₁ + R₂)' },
        { fr: 'E_th = 12,0 V et R_th = 2,0 kΩ', ar: 'E_th = 12.0 V وR_th = 2.0 kΩ', en: 'E_th = 12.0 V and R_th = 2.0 kΩ' },
      ],
      correctIndex: 0,
      explanation: {
        fr: 'À vide, le pont 2k/2k divise 12 V par 2 → E_th = 6,0 V. Avec E₁ court-circuitée à GND, R₁ et R₂ sont en parallèle → R_th = 2k // 2k = 1,0 kΩ. Sur R_L = 1 kΩ, V_L = 6 × 1 / (1+1) = 3,0 V !',
        ar: 'في الفراغ، يقسم المقسّم 2k / 2k الجهد 12 V إلى النصف فتكون E_th = 6.0 V. وعند إطفاء E₁ نحو الأرضي تصبح R₁ وR₂ على التوازي، أي R_th = 2k // 2k = 1.0 kΩ. ومع R_L = 1 kΩ نحصل على V_L = 6 × 1 / (1 + 1) = 3.0 V.',
        en: 'Open-circuit, the equal 2k/2k divider halves 12 V to E_th = 6.0 V. Zeroing E₁ to GND places R₁ and R₂ in parallel so R_th = 2k // 2k = 1.0 kΩ. Across R_L = 1 kΩ, V_L = 6 × 1 / (1 + 1) = 3.0 V.',
      },
    },
    teacherNote: {
      fr: 'Basculez le bouton « Modèle Équivalent Thévenin » sur la platine pour prouver visuellement que V_L et I_L ne bougent pas d’un centième de volt après réduction !',
      ar: 'بدّل زر «نموذج ثيفنان المكافئ» على اللوحة لترى بعينك أن V_L وI_L لا يتغيران ولو بمقدار جزء من مئة من الفولت بعد الاختزال.',
      en: 'Flip the “Thévenin Equivalent View” switch on the board to see for yourself that V_L and I_L do not budge by even a hundredth of a volt after reduction.',
    },
  },
  {
    id: 12,
    slug: 'norton-duality',
    pageRef: 'Ch. 12 · Norton',
    title: {
      fr: 'Théorème de Norton & Dualité (I_N, R_N)',
      ar: 'مبرهنة نورتن والازدواجية (I_N, R_N)',
      en: 'Norton’s Theorem & Duality (I_N, R_N)',
    },
    subtitle: {
      fr: 'Transformer toute source de tension réelle en une source de courant idéale I_N en parallèle avec sa résistance R_N = R_th.',
      ar: 'حوّل أي مصدر جهد حقيقي إلى مصدر تيار مثالي I_N موصول على التوازي مع مقاومته R_N = R_th، واكتشف التكافؤ التام مع ثيفنان.',
      en: 'Turn any real voltage source into an ideal current source I_N in parallel with resistance R_N = R_th.',
    },
    analogyTitle: {
      fr: 'Pompe à pression (Thévenin) vs Pompe à débit constant (Norton)',
      ar: 'مضخة ضغط (ثيفنان) مقابل مضخة تدفق ثابت (نورتن)',
      en: 'Pressure Pump (Thévenin) vs. Constant-Flow Pump (Norton)',
    },
    analogyText: {
      fr: 'Une citerne en hauteur avec un tuyau étroit (Thévenin) ou une pompe poussant un débit fixe I_N avec une soupape de dérivation R_N en parallèle (Norton) produisent exactement le même jet sur votre robinet de charge R_L !',
      ar: 'سواءً اعتمدت على خزان مرتفع بأنبوب ضيق (نموذج ثيفنان) أم على مضخة تدفع تدفقاً ثابتاً I_N مع صمام جانبي R_N على التوازي (نموذج نورتن)، فكلاهما يقدّم عند صنبور الحمل R_L التدفق والضغط نفسيهما تماماً.',
      en: 'Whether you use an elevated tank feeding a narrow pipe (Thévenin) or a constant-flow pump shunted by a bypass valve R_N in parallel (Norton), your load valve R_L sees the exact same jet and pressure either way.',
    },
    theory: [
      {
        fr: 'Étape 1 (Courant de Norton I_N) — Court-circuitez mentalement les bornes de sortie A–B en remplaçant R_L par un fil. Le courant qui traverse ce court-circuit vaut exactement I_N = I_cc.',
        ar: 'الخطوة ١ (تيار نورتن I_N) — اقصر طرفي الخرج A–B ذهنياً باستبدال R_L بسلك توصيل مباشر. التيار المار عبر هذا القصر هو بالضبط I_N = I_cc.',
        en: 'Step 1 (Norton current I_N) — mentally short output terminals A–B together by replacing R_L with a plain wire. Whatever current flows through that short is I_N = I_cc.',
      },
      {
        fr: 'Étape 2 (Résistance de Norton R_N) — Elle est strictement identique à R_th ! Charge retirée et sources indépendantes éteintes, on obtient la même résistance équivalente R_N = R_th entre A et B.',
        ar: 'الخطوة ٢ (مقاومة نورتن R_N) — إنها مطابقة تماماً لمقاومة R_th! بعد إزالة الحمل وإطفاء المصادر المستقلة، نقيس المقاومة المكافئة نفسها R_N = R_th بين A وB.',
        en: 'Step 2 (Norton resistance R_N) — it is strictly identical to R_th. With the load removed and independent sources zeroed, you measure the exact same resistance R_N = R_th across A–B.',
      },
      {
        fr: 'Étape 3 (Dualité directe) — On passe d’un modèle à l’autre grâce à la loi d’Ohm : I_N = E_th / R_th et E_th = I_N · R_N. Avec R_L branchée, Norton applique un simple diviseur de courant : I_L = I_N · R_N / (R_N + R_L).',
        ar: 'الخطوة ٣ (الازدواجية المباشرة) — يمكنك الانتقال بين النموذجين بسهولة عبر قانون أوم: I_N = E_th / R_th وE_th = I_N · R_N. وعند وصل الحمل R_L يطبّق نورتن مجزئ تيار بسيطاً: I_L = I_N · R_N / (R_N + R_L).',
        en: 'Step 3 (Direct duality) — switch freely between both models using Ohm’s law: I_N = E_th / R_th and E_th = I_N · R_N. With R_L connected, Norton simply uses a current divider: I_L = I_N · R_N / (R_N + R_L).',
      },
      {
        fr: 'Atout majeur de Norton — Quand plusieurs branches sources sont en parallèle, il suffit d’additionner leurs courants de Norton (I_N,tot = I_N1 + I_N2) et de combiner R_N = R₁ // R₂.',
        ar: 'الميزة الكبرى لنورتن — عندما تجتمع عدة فروع تغذية على التوازي، يكفي أن تجمع تيارات نورتن مباشرةً (I_N,tot = I_N1 + I_N2) وتحسب مكافئ التوازي R_N = R₁ // R₂.',
        en: 'Norton’s big advantage — whenever multiple source branches sit in parallel, you simply add their Norton currents together (I_N,tot = I_N1 + I_N2) and combine R_N = R₁ // R₂.',
      },
    ],
    formula: 'I_N = E_th / R_th   ·   R_N = R_th   ·   I_L = I_N · R_N / (R_N + R_L)',
    formulaVars: [
      { symbol: 'I_N', meaning: { fr: 'Courant de court-circuit de Norton', ar: 'تيار القصر لنورتن', en: 'Norton short-circuit current' }, unit: 'mA' },
      { symbol: 'R_N', meaning: { fr: 'Résistance parallèle (= R_th)', ar: 'المقاومة الموازية (= R_th)', en: 'Parallel shunt resistance (= R_th)' }, unit: 'Ω' },
      { symbol: 'I_L', meaning: { fr: 'Courant dévié vers la charge R_L', ar: 'التيار المتجه إلى الحمل R_L', en: 'Current flowing into load R_L' }, unit: 'mA' },
    ],
    examples: [
      {
        id: 'norton-divider',
        pageRef: 'Ex. 12.1',
        title: { fr: 'Dualité sur pont diviseur (I_N // R_N)', ar: 'الازدواجية على مقسّم الجهد (I_N // R_N)', en: 'Divider Norton Equivalent (I_N // R_N)' },
        summary: {
          fr: 'Transformez (E_th, R_th) en (I_N, R_N) et vérifiez que le diviseur de courant donne exactement le même V_L et I_L.',
          ar: 'حوّل (E_th, R_th) إلى (I_N, R_N) وتأكد أن مجزئ التيار يعطي الـ V_L والـ I_L نفسيهما تماماً.',
          en: 'Convert (E_th, R_th) into (I_N, R_N) and confirm the current divider produces the exact same V_L and I_L.',
        },
        howItWorks: {
          fr: 'Si l’on court-circuite A–B, R₂ est mise à 0 V et tout le courant E₁ / R₁ passe dans le court-circuit. Le pont (E₁, R₁, R₂) se réduit donc à une source de courant I_N = E₁ / R₁ en parallèle avec R_N = R₁ // R₂. Au nœud A, ce débit constant I_N se partage entre R_N et la charge R_L selon le diviseur de courant I_L = I_N · R_N / (R_N + R_L), donnant exactement les mêmes V_L et I_L que Thévenin.',
          ar: 'إذا قصرنا الطرفين A–B معاً، يصبح الجهد على R₂ مساوياً لـ 0 V ويمر كامل التيار E₁ / R₁ في سلك القصر. لذلك يُختزل المقسّم (E₁, R₁, R₂) إلى مصدر تيار I_N = E₁ / R₁ على التوازي مع R_N = R₁ // R₂. وعند العقدة A ينقسم هذا التيار الثابت I_N بين R_N والحمل R_L وفق مجزئ التيار I_L = I_N · R_N / (R_N + R_L)، ليعطي القيم نفسها تماماً لـ V_L وI_L كما في نموذج ثيفنان.',
          en: 'Shorting terminals A–B holds R₂ at 0 V so the entire current E₁ / R₁ flows through the short. That reduces divider (E₁, R₁, R₂) to a current source I_N = E₁ / R₁ in parallel with R_N = R₁ // R₂. At Node A, steady current I_N splits between R_N and load R_L via current divider I_L = I_N · R_N / (R_N + R_L), reproducing the exact same V_L and I_L as Thévenin.',
        },
        components: ['I_N', 'R_N', 'R_L'],
      },
      {
        id: 'norton-parallel-combine',
        pageRef: 'Ex. 12.2',
        title: { fr: 'Addition de 2 sources parallèles (I_N1 + I_N2)', ar: 'جمع مصدرين متوازيين بطريقة نورتن (I_N1 + I_N2)', en: 'Adding 2 Parallel Sources via Norton (I_N1 + I_N2)' },
        summary: {
          fr: 'Additionnez deux branches sources (E₁/R₁ + E₂/R₂) en un seul courant I_N,tot pour résoudre un réseau en 3 secondes.',
          ar: 'اجمع فرعي تغذية (E₁/R₁ + E₂/R₂) في تيار واحد I_N,tot لتحل الشبكة في ثوانٍ معدودة.',
          en: 'Combine two active source branches (E₁/R₁ + E₂/R₂) into a single I_N,tot to solve the network in seconds.',
        },
        howItWorks: {
          fr: 'Quand deux sources E₁ (via R₁) et E₂ (via R₂) convergent au nœud A, Norton convertit aussitôt chaque branche en source de courant : I_N1 = E₁ / R₁ et I_N2 = E₂ / R₂. Comme elles sont en parallèle sur le nœud A, leurs courants s’additionnent (I_N,tot = I_N1 + I_N2) et la résistance globale vaut R_N = R₁ // R₂. On en déduit immédiatement E_th = I_N,tot · R_N, puis V_L et I_L sur la charge R_L.',
          ar: 'عندما تلتقي المصدران E₁ (عبر R₁) وE₂ (عبر R₂) في العقدة A، يحوّل نورتن كل فرع فوراً إلى مصدر تيار: I_N1 = E₁ / R₁ وI_N2 = E₂ / R₂. وبما أنهما موصولان على التوازي عند العقدة A، يتجمع تياراهما مباشرةً (I_N,tot = I_N1 + I_N2) وتصبح المقاومة الكلية R_N = R₁ // R₂. ومن هنا نحسب فوراً E_th = I_N,tot · R_N ثم V_L وI_L على الحمل R_L.',
          en: 'When two sources E₁ (through R₁) and E₂ (through R₂) meet at Node A, Norton instantly converts each branch into a current source: I_N1 = E₁ / R₁ and I_N2 = E₂ / R₂. Because both branches sit in parallel at Node A, their currents add directly (I_N,tot = I_N1 + I_N2) and the combined resistance is R_N = R₁ // R₂. From there you immediately find E_th = I_N,tot · R_N, plus V_L and I_L on load R_L.',
        },
        components: ['E₁', 'E₂', 'R₁', 'R₂', 'R_L'],
      },
    ],
    prediction: {
      question: {
        fr: 'Un générateur de Thévenin possède E_th = 10 V et R_th = 500 Ω. Quel est son modèle équivalent de Norton ?',
        ar: 'مولّد ثيفنان يملك E_th = 10 V وR_th = 500 Ω. ما هو نموذجه المكافئ حسب نورتن؟',
        en: 'A Thévenin source has E_th = 10 V and R_th = 500 Ω. What is its Norton equivalent model?',
      },
      options: [
        { fr: 'I_N = 20 mA en parallèle avec R_N = 500 Ω', ar: 'I_N = 20 mA على التوازي مع R_N = 500 Ω', en: 'I_N = 20 mA in parallel with R_N = 500 Ω' },
        { fr: 'I_N = 20 mA en série avec R_N = 500 Ω', ar: 'I_N = 20 mA على التوالي مع R_N = 500 Ω', en: 'I_N = 20 mA in series with R_N = 500 Ω' },
        { fr: 'I_N = 5 mA en parallèle avec R_N = 2 kΩ', ar: 'I_N = 5 mA على التوازي مع R_N = 2 kΩ', en: 'I_N = 5 mA in parallel with R_N = 2 kΩ' },
      ],
      correctIndex: 0,
      explanation: {
        fr: 'I_N = E_th / R_th = 10 V / 500 Ω = 0,020 A = 20 mA, et R_N = R_th = 500 Ω placée EN PARALLÈLE avec la source de courant.',
        ar: 'نحسب التيار أولاً: I_N = E_th / R_th = 10 V / 500 Ω = 0.020 A = 20 mA، وتوضع المقاومة R_N = R_th = 500 Ω على التوازي مع مصدر التيار.',
        en: 'I_N = E_th / R_th = 10 V / 500 Ω = 0.020 A = 20 mA, with R_N = R_th = 500 Ω wired IN PARALLEL across the current source.',
      },
    },
    teacherNote: {
      fr: 'Faites remarquer aux élèves que, même à vide (R_L débranchée), le modèle de Norton dissipe de l’énergie dans R_N. Vue de l’extérieur entre A et B, la courbe tension-courant reste pourtant strictement identique à celle de Thévenin.',
      ar: 'نبّه المتعلّمين إلى أن نموذج نورتن يستهلك طاقةً داخل R_N حتى في الفراغ (عند فصل R_L)، لكن عند النظر إليه من الخارج بين الطرفين A وB يظل منحنى الجهد والتيار مطابقاً تماماً لنموذج ثيفنان.',
      en: 'Point out that even open-circuit (R_L removed), a Norton model dissipates internal power in R_N — yet looking from outside terminals A–B, its voltage-current behavior matches Thévenin identically.',
    },
  },
  {
    id: 13,
    slug: 'superposition-theorem',
    pageRef: 'Ch. 13 · Superposition',
    title: {
      fr: 'Théorème de Superposition (Réseaux à 2 Sources)',
      ar: 'مبرهنة التراكب (تحليل الشبكات متعددة المصادر)',
      en: 'Superposition Theorem (Multi-Source Networks)',
    },
    subtitle: {
      fr: 'Résoudre un circuit à plusieurs générateurs en étudiant chaque source isolément, puis en additionnant algébriquement leurs effets.',
      ar: 'حل دارة تضمّ عدة مصادر بدراسة أثر كل مصدر وحده على انفراد، ثم جمع الجهود والتيارات الناتجة جبرياً مع مراعاة الإشارة.',
      en: 'Solve a multi-source circuit by analyzing each generator on its own first, then adding their effects algebraically.',
    },
    analogyTitle: {
      fr: 'Deux vagues qui se croisent dans un canal',
      ar: 'موجتان تتلاقيان في قناة مائية',
      en: 'Two Ripples Crossing in a Channel',
    },
    analogyText: {
      fr: 'Si deux pierres tombent dans un bassin linéaire, la hauteur totale de l’eau en un point A est simplement la somme de la vague créée par la pierre 1 seule et de la vague créée par la pierre 2 seule.',
      ar: 'إذا سقط حجران في حوض خطي هادئ، فإن ارتفاع الماء الكلي عند النقطة A يساوي ببساطة مجموع الموجة التي يصنعها الحجر الأول وحده مع الموجة التي يصنعها الحجر الثاني وحده.',
      en: 'Drop two stones into a linear basin, and the total water height at point A is simply the wave caused by stone 1 alone added to the wave caused by stone 2 alone.',
    },
    theory: [
      {
        fr: 'Principe de linéarité — Dans tout circuit composé uniquement de résistances et de sources indépendantes, chaque potentiel V_A et chaque courant I_k varie proportionnellement aux sources.',
        ar: 'مبدأ الخطية — في أي دارة تتكوّن من مقاومات ومصادر مستقلة فقط، يتغيّر جهد كل عقدة V_A وتيار كل فرع I_k بتناسب خطي مباشر مع مساهمات المصادر.',
        en: 'Principle of linearity — in any circuit built strictly from resistors and independent sources, every node voltage V_A and branch current I_k scales linearly with the active sources.',
      },
      {
        fr: 'Comment « éteindre » une source — Une source de tension mise à 0 V devient un fil (court-circuit) : surtout, ne débranchez pas la branche ! Une source de courant mise à 0 A devient au contraire un circuit ouvert.',
        ar: 'كيف «نُطفئ» مصدراً؟ — عند ضبط مصدر جهد على 0 V يصبح سلك توصيل عادياً (قصراً): إياك أن تقطع الفرع! أما مصدر التيار عند ضبطه على 0 A فيصبح على العكس دارةً مفتوحة.',
        en: 'How to turn a source off — setting a voltage source to 0 V turns it into a plain wire (short circuit) — never leave its branch hanging open! By contrast, setting a current source to 0 A turns it into an open break.',
      },
      {
        fr: 'Méthode en 3 temps — Calculez d’abord V_A\' et I\' avec E₁ seule (E₂ = 0 V). Calculez ensuite V_A\'\' et I\'\' avec E₂ seule (E₁ = 0 V). Additionnez enfin avec les signes : V_A = V_A\' + V_A\'\' et I_k = I_k\' + I_k\'\'.',
        ar: 'الطريقة في ٣ خطوات — احسب أولاً V_A\' وI\' عند تشغيل E₁ وحدها (مع إطفاء E₂ = 0 V). ثم احسب V_A\'\' وI\'\' عند تشغيل E₂ وحدها (مع إطفاء E₁ = 0 V). وأخيراً اجمع القيم بإشاراتها: V_A = V_A\' + V_A\'\' وI_k = I_k\' + I_k\'\'.',
        en: '3-step recipe — first solve V_A\' and I\' with E₁ active alone (E₂ = 0 V). Next, solve V_A\'\' and I\'\' with E₂ active alone (E₁ = 0 V). Finally, add both signed results together: V_A = V_A\' + V_A\'\' and I_k = I_k\' + I_k\'\'.',
      },
      {
        fr: 'Attention aux puissances ! La superposition fonctionne pour les tensions (V) et les courants (I), mais jamais directement pour les puissances, car P = R·I² n’est pas linéaire.',
        ar: 'انتبه عند حساب القدرة — ينطبق التراكب على الجهود (V) والتيارات (I)، لكنه لا ينطبق أبداً على القدرة الكهربائية مباشرةً لأن العلاقة P = R·I² غير خطية.',
        en: 'Watch out for power! Superposition works for voltages (V) and currents (I), but never directly for power, because P = R·I² is non-linear.',
      },
    ],
    formula: 'V_A = V_A(E₁ seule) + V_A(E₂ seule)   ·   I_k = I_k\' + I_k\'\'   (P ≠ P\' + P\'\')',
    formulaVars: [
      { symbol: 'V_A\'', meaning: { fr: 'Contribution au nœud A due à E₁ seule (E₂ = 0 V)', ar: 'مساهمة E₁ وحدها في جهد العقدة A (E₂ = 0 V)', en: 'Node A contribution from E₁ alone (E₂ = 0 V)' }, unit: 'V' },
      { symbol: 'V_A\'\'', meaning: { fr: 'Contribution au nœud A due à E₂ seule (E₁ = 0 V)', ar: 'مساهمة E₂ وحدها في جهد العقدة A (E₁ = 0 V)', en: 'Node A contribution from E₂ alone (E₁ = 0 V)' }, unit: 'V' },
      { symbol: 'I₃', meaning: { fr: 'Courant réel total I₃\' + I₃\'\' dans R₃', ar: 'التيار الحقيقي الكلي I₃\' + I₃\'\' في R₃', en: 'True combined current I₃\' + I₃\'\' through R₃' }, unit: 'mA' },
    ],
    examples: [
      {
        id: 'superposition-sum',
        pageRef: 'Ex. 13.1',
        title: { fr: 'Addition directe de 2 contributions (E₁ + E₂)', ar: 'جمع مباشر لمساهمتين (E₁ + E₂)', en: 'Direct Addition of 2 Contributions (E₁ + E₂)' },
        summary: {
          fr: 'Basculez entre « E₁ seule », « E₂ seule » et « Les deux » et constatez que V_A\' + V_A\'\' = V_A au centième près.',
          ar: 'بدّل بين «E₁ وحدها» و«E₂ وحدها» و«كلاهما معاً» وشاهد أن V_A\' + V_A\'\' = V_A بدقة تصل إلى جزء من مئة من الفولت.',
          en: 'Switch between “E₁ only”, “E₂ only”, and “Both active” to watch V_A\' + V_A\'\' equal V_A to the hundredth of a volt.',
        },
        howItWorks: {
          fr: 'Dans ce réseau symétrique (R₁ = R₂ = R₃ = 1 kΩ), lorsque E₁ = 12 V agit seule (avec E₂ remplacée par un fil à 0 V), R₂ et R₃ forment 500 Ω en parallèle vers GND. E₁ voit alors un diviseur 1 kΩ / 500 Ω et produit V_A\' = 4,00 V. Ensuite, avec E₂ = 6 V seule (E₁ mise à 0 V), R₁ // R₃ vaut 500 Ω et donne V_A\'\' = 2,00 V. Avec les deux sources actives ensemble, le nœud A s’établit exactement à V_A = 4,00 + 2,00 = 6,00 V et I₃ = 4,00 + 2,00 = 6,00 mA.',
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
          fr: 'Observez comment E₁ pousse du courant à rebours dans R₂ (−I₂\'), que l’addition algébrique avec +I₂\'\' corrige automatiquement.',
          ar: 'شاهد كيف يدفع E₁ تياراً عكسياً في R₂ (−I₂\')، وكيف يضبط الجمع الجبري مع +I₂\'\' الاتجاه النهائي تلقائياً.',
          en: 'See how E₁ drives reverse current through R₂ (−I₂\'), and how adding +I₂\'\' algebraically yields the true direction automatically.',
        },
        howItWorks: {
          fr: 'Avec E₁ = 15 V bien plus forte que E₂ = 3 V et des résistances dissymétriques, l’état « E₁ seule » montre un courant I₂\' négatif qui s’écoule de A vers la masse à travers R₂. Dans l’état « E₂ seule », E₂ injecte au contraire un courant positif I₂\'\' de R₂ vers A. Lorsqu’on superpose les deux états, la somme algébrique I₂ = I₂\' + I₂\'\' reste négative. Cela prouve que, dans le circuit réel, E₁ impose V_A > E₂ et refoule du courant dans la branche 2.',
          ar: 'مع تفوّق E₁ = 15 V بوضوح على E₂ = 3 V وتفاوت قيم المقاومات، يُظهر وضع «E₁ وحدها» تياراً سالباً I₂\' يتجه من A عبر R₂ نحو الأرضي. أما في وضع «E₂ وحدها»، فيحقن E₂ على العكس تياراً موجباً I₂\'\' من R₂ نحو A. وعند تراكب الحالتين معاً، يبقى المجموع الجبري I₂ = I₂\' + I₂\'\' سالباً؛ ما يثبت أن E₁ يفرض في الدارة الحقيقية V_A > E₂ ويدفع التيار عكسياً داخل الفرع الثاني.',
          en: 'With E₁ = 15 V much stronger than E₂ = 3 V and unequal resistors, “E₁ only” reveals a negative current I₂\' flowing from Node A down through R₂ to ground. Under “E₂ only”, E₂ pushes a positive current I₂\'\' from R₂ back into Node A instead. When you combine both states, the algebraic sum I₂ = I₂\' + I₂\'\' stays negative — proving that in the real circuit, E₁ forces V_A > E₂ and pushes current backward into branch 2.',
        },
        components: ['E₁ (15V)', 'E₂ (3V)', 'R₁', 'R₂', 'R₃'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans un circuit linéaire à 2 sources, E₁ seule donne I₃\' = +4 mA et E₂ seule donne I₃\'\' = +2 mA. Quelle est la puissance dans R₃ (1 kΩ) lorsque les deux sources agissent ensemble ?',
        ar: 'في دارة خطية بمصدرين، يعطي E₁ وحده تياراً I₃\' = +4 mA ويعطي E₂ وحده تياراً I₃\'\' = +2 mA. ما القدرة المتبددة في R₃ (1 kΩ) عند عمل المصدرين معاً؟',
        en: 'In a linear 2-source circuit, E₁ alone gives I₃\' = +4 mA and E₂ alone gives I₃\'\' = +2 mA. How much power does R₃ (1 kΩ) dissipate when both sources act together?',
      },
      options: [
        { fr: '36 mW (car I₃ = 4 + 2 = 6 mA, donc P = R·I₃² = 1k × 0,006²)', ar: '36 mW (لأن I₃ = 4 + 2 = 6 mA، ومن ثَم P = R·I₃² = 1k × 0.006²)', en: '36 mW (since I₃ = 4 + 2 = 6 mA, P = R·I₃² = 1k × 0.006²)' },
        { fr: '20 mW (somme de P\' = 16 mW et P\'\' = 4 mW)', ar: '20 mW (مجموع P\' = 16 mW وP\'\' = 4 mW)', en: '20 mW (sum of P\' = 16 mW and P\'\' = 4 mW)' },
        { fr: '12 mW', ar: '12 mW', en: '12 mW' },
      ],
      correctIndex: 0,
      explanation: {
        fr: 'Additionnez d’abord les courants (I₃ = 4 + 2 = 6 mA), puis seulement calculez la puissance : P = 1000 × (0,006)² = 36 mW, et non 16 + 4 mW !',
        ar: 'اجمع التيارات أولاً (I₃ = 4 + 2 = 6 mA)، وبعدها فقط احسب القدرة: P = 1000 × (0.006)² = 36 mW، وليس 16 + 4 mW أبداً!',
        en: 'Add the currents first (I₃ = 4 + 2 = 6 mA), and only then calculate power: P = 1,000 × (0.006)² = 36 mW — never 16 + 4 mW.',
      },
    },
    teacherNote: {
      fr: 'Utilisez les trois boutons de mode (« E₁ seule », « E₂ seule », « Superposition réelle ») pour faire calculer V_A\' + V_A\'\' de tête avant d’afficher le résultat final.',
      ar: 'استفد من أزرار الأوضاع الثلاثة («E₁ وحدها»، «E₂ وحدها»، «التراكب الفعلي») لتحسب V_A\' + V_A\'\' ذهنياً قبل إظهار النتيجة النهائية.',
      en: 'Use the three mode buttons (“E₁ only”, “E₂ only”, “Full Superposition”) to work out V_A\' + V_A\'\' in your head before revealing the combined circuit.',
    },
  },
  {
    id: 14,
    slug: 'mixed-series-parallel',
    pageRef: 'Ch. 14 · Mixte & Adaptation',
    title: {
      fr: 'Circuits Mixtes Série–Parallèle & Adaptation',
      ar: 'الدارات المختلطة (توالي–توازي) ومواءمة القدرة',
      en: 'Mixed Series–Parallel Circuits & Power Matching',
    },
    subtitle: {
      fr: 'Réduire un réseau combinant série et parallèle étape par étape, et découvrir le théorème d’adaptation maximale de puissance.',
      ar: 'اختزل أي شبكة تجمع بين التوالي والتوازي خطوةً بخطوة، واكتشف شرط نقل أقصى قدرة ممكنة إلى الحمل.',
      en: 'Simplify networks mixing series and parallel resistors step by step — and discover the Maximum Power Transfer theorem.',
    },
    analogyTitle: {
      fr: 'Un tronc commun suivi d’une fourche à 2 canaux',
      ar: 'مجرى رئيسي واحد يتفرّع إلى قناتين متوازيتين',
      en: 'One Main Trunk Feeding a Twin Fork',
    },
    analogyText: {
      fr: 'Toute l’eau passe d’abord dans l’étranglement R₁ (série), puis arrive à l’embranchement A où elle choisit entre deux sorties parallèles R₂ et R₃ vers le bassin 0 V.',
      ar: 'يمر الماء كله أولاً عبر الممر الضيق R₁ (على التوالي)، ثم يصل إلى المفترق A حيث ينقسم بين مخرجين متوازيين R₂ وR₃ نحو الحوض السفلي 0 V.',
      en: 'All water squeezes through upstream choke R₁ (in series) first, then reaches fork A where it divides between two parallel outlets R₂ and R₃ down to the 0 V basin.',
    },
    theory: [
      {
        fr: 'Règle d’or de réduction — On simplifie toujours de l’intérieur vers l’extérieur. Calculez d’abord le bloc parallèle R₂₃ = (R₂ · R₃) / (R₂ + R₃), puis additionnez-le en série avec R₁ : R_eq = R₁ + R₂₃.',
        ar: 'القاعدة الذهبية للاختزال — بسّط الشبكة دائماً من الداخل نحو الخارج. احسب أولاً مكافئ الكتلة المتوازية R₂₃ = (R₂ · R₃) / (R₂ + R₃)، ثم اجمعه على التوالي مع R₁ لتجد R_eq = R₁ + R₂₃.',
        en: 'Golden reduction rule — always simplify from the inside out. Collapse parallel pair R₂₃ = (R₂ · R₃) / (R₂ + R₃) first, then add series resistor R₁ onto it: R_eq = R₁ + R₂₃.',
      },
      {
        fr: 'Remontée des calculs — Le courant total vaut I₁ = E₁ / R_eq, ce qui donne la chute U₁ = R₁ · I₁. Le nœud A se trouve donc à V_A = E₁ − U₁ = R₂₃ · I₁.',
        ar: 'تتبّع القيم خطوةً بخطوة — يساوي التيار الكلي I₁ = E₁ / R_eq، مما يعطيك الهبوط U₁ = R₁ · I₁، ومن ثَم يستقر جهد العقدة A عند V_A = E₁ − U₁ = R₂₃ · I₁.',
        en: 'Working back up the ladder — total current is I₁ = E₁ / R_eq, giving voltage drop U₁ = R₁ · I₁. That places Node A at V_A = E₁ − U₁ = R₂₃ · I₁.',
      },
      {
        fr: 'Division du courant au nœud A — Comme R₂ et R₃ sont en parallèle sous la même tension V_A, on obtient I₂ = V_A / R₂ et I₃ = V_A / R₃, avec exactement I₁ = I₂ + I₃ (KCL).',
        ar: 'توزيع التيار عند العقدة A — بما أن R₂ وR₃ موصولتان على التوازي تحت الجهد نفسه V_A، نحسب I₂ = V_A / R₂ وI₃ = V_A / R₃، مع تحقق I₁ = I₂ + I₃ بدقة (قانون العقد).',
        en: 'Splitting current at Node A — since R₂ and R₃ sit in parallel across the same voltage V_A, their currents are I₂ = V_A / R₂ and I₃ = V_A / R₃, summing cleanly to I₁ = I₂ + I₃ by KCL.',
      },
      {
        fr: 'Adaptation maximale de puissance — Pour une source E₁ avec une résistance série R₁, la puissance reçue par la charge R₂₃ atteint son maximum quand R₂₃ = R₁. Elle vaut alors P_max = E₁² / (4·R₁), pour un rendement de 50 %.',
        ar: 'مواءمة أقصى قدرة — لمصدر E₁ ذي مقاومة متسلسلة R₁، تبلغ القدرة التي يستقبلها الحمل R₂₃ حدّها الأقصى عندما يتطابق R₂₃ = R₁ تماماً. عندها تصل القدرة إلى P_max = E₁² / (4·R₁)، بكفاءة 50%.',
        en: 'Maximum power transfer — for a source E₁ behind series resistor R₁, power delivered to load block R₂₃ peaks when R₂₃ = R₁. At that match point, P_max = E₁² / (4·R₁) with 50% efficiency.',
      },
    ],
    formula: 'R₂₃ = (R₂·R₃)/(R₂+R₃)   ·   R_eq = R₁ + R₂₃   ·   P_max ⟺ R₂₃ = R₁',
    formulaVars: [
      { symbol: 'R₂₃', meaning: { fr: 'Résistance équivalente du bloc parallèle R₂ // R₃', ar: 'المقاومة المكافئة للكتلة المتوازية R₂ // R₃', en: 'Equivalent resistance of parallel block R₂ // R₃' }, unit: 'Ω' },
      { symbol: 'R_eq', meaning: { fr: 'Résistance totale vue par E₁ (R₁ + R₂₃)', ar: 'المقاومة الكلية التي يراها المصدر E₁ (R₁ + R₂₃)', en: 'Total resistance seen by E₁ (R₁ + R₂₃)' }, unit: 'Ω' },
      { symbol: 'P_load', meaning: { fr: 'Puissance dissipée dans le bloc (R₂ // R₃)', ar: 'القدرة المتبددة في كتلة الحمل (R₂ // R₃)', en: 'Power delivered to load block (R₂ // R₃)' }, unit: 'mW' },
    ],
    examples: [
      {
        id: 'mixed-r1-plus-r2r3',
        pageRef: 'Ex. 14.1',
        title: { fr: 'Échelle mixte classique : R₁ + (R₂ // R₃)', ar: 'سلم مختلط تقليدي: R₁ + (R₂ // R₃)', en: 'Classic Mixed Ladder: R₁ + (R₂ // R₃)' },
        summary: {
          fr: 'Réduisez R₂ // R₃, trouvez R_eq, remontez au nœud V_A et vérifiez KVL + KCL simultanément.',
          ar: 'اختزل R₂ // R₃، وأوجد R_eq، ثم احسب جهد العقدة V_A وتأكد من تحقق KVL وKCL معاً.',
          en: 'Collapse R₂ // R₃, find R_eq, solve midpoint V_A, and check both KVL and KCL at the same time.',
        },
        howItWorks: {
          fr: 'Avec R₁ = 1 kΩ en série suivie de deux résistances parallèles R₂ = 2 kΩ et R₃ = 2 kΩ, le bloc parallèle vaut R₂₃ = 2k // 2k = 1 kΩ. La pile 12 V voit donc R_eq = 1k + 1k = 2 kΩ et débite I₁ = 12 V / 2 kΩ = 6,0 mA. R₁ prend U₁ = 6,0 V et laisse V_A = 6,0 V sur les deux branches parallèles, qui se partagent exactement I₂ = 3,0 mA et I₃ = 3,0 mA.',
          ar: 'عند ربط R₁ = 1 kΩ على التوالي مع مقاومتين متوازيتين R₂ = 2 kΩ وR₃ = 2 kΩ، يصبح مكافئ التوازي R₂₃ = 2k // 2k = 1 kΩ. لذلك ترى البطارية 12 V مقاومة كلية R_eq = 1k + 1k = 2 kΩ فتدفع I₁ = 12 V / 2 kΩ = 6.0 mA. تأخذ R₁ هبوطاً قدره U₁ = 6.0 V وتترك V_A = 6.0 V على الفرعين المتوازيين، فينقسم التيار بالتساوي: I₂ = 3.0 mA وI₃ = 3.0 mA.',
          en: 'With series R₁ = 1 kΩ feeding parallel resistors R₂ = 2 kΩ and R₃ = 2 kΩ, the parallel pair equals R₂₃ = 2k // 2k = 1 kΩ. The 12 V battery therefore sees R_eq = 1k + 1k = 2 kΩ and delivers I₁ = 12 V / 2 kΩ = 6.0 mA. R₁ drops U₁ = 6.0 V and leaves V_A = 6.0 V across both parallel branches, splitting evenly into I₂ = 3.0 mA and I₃ = 3.0 mA.',
        },
        components: ['E₁', 'R₁', 'R₂', 'R₃'],
      },
      {
        id: 'mixed-max-power',
        pageRef: 'Ex. 14.2',
        title: { fr: 'Théorème d’adaptation maximale (R₂₃ = R₁)', ar: 'مبرهنة مواءمة القدرة القصوى (R₂₃ = R₁)', en: 'Maximum Power Transfer (R₂₃ = R₁)' },
        summary: {
          fr: 'Faites glisser R₂ ou R₃ autour de la valeur d’équilibre R₂₃ = R₁ = 1 kΩ et observez P_charge chuter des deux côtés du pic !',
          ar: 'حرّك R₂ أو R₃ حول نقطة التوازن R₂₃ = R₁ = 1 kΩ وراقب هبوط قدرة الحمل P_charge على جانبي القمة.',
          en: 'Sweep R₂ or R₃ above and below R₂₃ = R₁ = 1 kΩ and watch load power fall away on both sides of the peak.',
        },
        howItWorks: {
          fr: 'Si R₂₃ est trop petite, le courant I₁ est fort mais V_A s’effondre près de 0 V, donc la puissance P = V_A · I₁ reste faible. Si R₂₃ est trop grande, V_A monte vers 12 V mais I₁ devient minuscule, donc P est faible aussi. Le compromis exact qui maximise V_A × I₁ apparaît quand la charge équivalente égale R₁ (R₂ // R₃ = R₁ = 1 kΩ) : on obtient alors V_A = 6 V, I₁ = 6 mA et P_max = 36,0 mW.',
          ar: 'إذا كانت R₂₃ صغيرة جداً يكون التيار I₁ قوياً لكن الجهد V_A ينهار قرب 0 V، فتبقى القدرة P = V_A · I₁ صغيرة. وإذا كانت R₂₃ كبيرة جداً يرتفع V_A نحو 12 V لكن التيار I₁ يتضاءل، فتبقى القدرة ضعيفة أيضاً. ويحدث التوازن المثالي الذي يعظّم الجداء V_A × I₁ عندما تساوي المقاومة المكافئة للحمل قيمة R₁ (R₂ // R₃ = R₁ = 1 kΩ): عندها يبلغ V_A = 6 V وI₁ = 6 mA، وتصل القدرة إلى ذروتها P_max = 36.0 mW.',
          en: 'If R₂₃ is too small, current I₁ runs high but V_A collapses near 0 V, keeping load power P = V_A · I₁ low. If R₂₃ is too large, V_A climbs toward 12 V while I₁ shrinks to a trickle, leaving power low again. The sweet spot that maximizes V_A × I₁ hits precisely when the equivalent load matches R₁ (R₂ // R₃ = R₁ = 1 kΩ), yielding V_A = 6 V, I₁ = 6 mA, and P_max = 36.0 mW.',
        },
        components: ['E₁', 'R₁ (Source)', 'R₂ // R₃ (Charge)'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans un circuit mixte alimenté en 12 V avec R₁ = 1 kΩ en série suivi de R₂ = 2 kΩ en parallèle avec R₃ = 2 kΩ, quelle est la valeur de R_eq totale ?',
        ar: 'في دارة مختلطة مغذّاة بجهد 12 V، مع R₁ = 1 kΩ على التوالي متبوعةً بـ R₂ = 2 kΩ على التوازي مع R₃ = 2 kΩ، ما قيمة المقاومة المكافئة الكلية R_eq؟',
        en: 'In a 12 V mixed circuit with R₁ = 1 kΩ in series followed by R₂ = 2 kΩ in parallel with R₃ = 2 kΩ, what is the total equivalent resistance R_eq?',
      },
      options: [
        { fr: '2,0 kΩ (car 2k // 2k = 1k, puis 1k + 1k = 2k)', ar: '2.0 kΩ (لأن 2k // 2k = 1k، ثم 1k + 1k = 2k)', en: '2.0 kΩ (since 2k // 2k = 1k, then 1k + 1k = 2k)' },
        { fr: '5,0 kΩ (1k + 2k + 2k)', ar: '5.0 kΩ (1k + 2k + 2k)', en: '5.0 kΩ (1k + 2k + 2k)' },
        { fr: '1,5 kΩ', ar: '1.5 kΩ', en: '1.5 kΩ' },
      ],
      correctIndex: 0,
      explanation: {
        fr: 'R₂ // R₃ = (2k × 2k)/(2k + 2k) = 1,0 kΩ. On additionne ensuite R₁ en série : R_eq = 1,0 + 1,0 = 2,0 kΩ, soit I₁ = 6 mA.',
        ar: 'أولاً نحسب التوازي: R₂ // R₃ = (2k × 2k) / (2k + 2k) = 1.0 kΩ. ثم نضيف R₁ على التوالي: R_eq = 1.0 + 1.0 = 2.0 kΩ، أي بتيار I₁ = 6 mA.',
        en: 'First R₂ // R₃ = (2k × 2k) / (2k + 2k) = 1.0 kΩ. Adding series R₁ gives R_eq = 1.0 + 1.0 = 2.0 kΩ, which yields I₁ = 6 mA.',
      },
    },
    teacherNote: {
      fr: 'Sur l’Ex. 14.2, faites doubler puis diviser par deux la valeur de R₃. Les élèves verront aussitôt que la puissance transmise à la charge diminue dans les deux sens dès qu’on s’écarte de R₂₃ = R₁.',
      ar: 'في المثال 14.2، ضاعف قيمة R₃ ثم اقسمها على اثنين؛ سيتضح فوراً أن القدرة الواصلة إلى الحمل تتناقص في الاتجاهين بمجرد الابتعاد عن الشرط R₂₃ = R₁.',
      en: 'In Ex. 14.2, try doubling and then halving R₃ — you will immediately see power delivered to the load fall off in either direction as soon as you leave R₂₃ = R₁.',
    },
  },
  {
    id: 15,
    slug: 'rc-transient-tau',
    pageRef: 'Ch. 15 · Circuits RC',
    title: {
      fr: 'Circuits RC en Régime Variable (τ = R · C)',
      ar: 'دارات RC في النظام العابر وثابت الزمن (τ = R · C)',
      en: 'RC Transient Circuits & Time Constant (τ = R · C)',
    },
    subtitle: {
      fr: 'Appliquer la loi des mailles à chaque instant t lors de la charge et de la décharge d’un condensateur : E = R·i(t) + u_C(t).',
      ar: 'تعلّم كيف ينطبق قانون الحلقات في كل لحظة زمنية t أثناء شحن المكثف وتفريغه: E = R·i(t) + u_C(t).',
      en: 'Apply KVL at every single instant t as a capacitor charges and discharges: E = R·i(t) + u_C(t).',
    },
    analogyTitle: {
      fr: 'Un réservoir élastique rempli à travers un goulot R',
      ar: 'خزّان مرن يمتلئ عبر عنق ضيّق R',
      en: 'Filling an Elastic Tank Through a Narrow Neck R',
    },
    analogyText: {
      fr: 'Au tout début (t = 0), le réservoir C est vide (u_C = 0 V). Toute la pression E s’applique donc sur le goulot R et le débit i(0) est maximal. À mesure que le niveau u_C monte, l’écart E − u_C diminue et le remplissage ralentit progressivement.',
      ar: 'عند البداية تماماً (t = 0)، يكون الخزان C فارغاً (u_C = 0 V). لذلك ينصبّ كامل الضغط E على العنق R ويكون التدفق i(0) عند ذروته. ومع ارتفاع المنسوب u_C تدريجياً، يقل الفارق E − u_C ويتباطأ الامتلاء شيئاً فشيئاً.',
      en: 'Right at the start (t = 0), tank C is empty (u_C = 0 V), so full supply pressure E pushes across neck R and starting flow i(0) is at maximum. As level u_C rises, pressure gap E − u_C narrows and filling slows down gradually.',
    },
    theory: [
      {
        fr: 'KVL à chaque milliseconde — La loi des mailles reste vraie à tout instant t de la charge : E₁ = u_R(t) + u_C(t), avec u_R(t) = R₁ · i(t).',
        ar: 'قانون الحلقات في كل جزء من الثانية — يظل قانون الحلقات صحيحاً في كل لحظة t أثناء الشحن: E₁ = u_R(t) + u_C(t)، حيث u_R(t) = R₁ · i(t).',
        en: 'KVL at every millisecond — Kirchhoff’s voltage law stays true at every instant t during charging: E₁ = u_R(t) + u_C(t), with u_R(t) = R₁ · i(t).',
      },
      {
        fr: 'Constante de temps τ = R₁ · C — Exprimée en secondes (avec R en Ω et C en Farads), elle mesure la vitesse du circuit. À t = 1τ, le condensateur atteint exactement 63,2 % de E₁ (1 − e⁻¹ ≈ 0,632).',
        ar: 'ثابت الزمن τ = R₁ · C — يُقاس بالثواني (بضرب R بالأوم في C بالفاراد) ويعبّر عن سرعة استجابة الدارة. فعند اللحظة t = 1τ يبلغ جهد المكثف 63.2% بالضبط من جهد المصدر E₁ (أي 1 − e⁻¹ ≈ 0.632).',
        en: 'Time constant τ = R₁ · C — measured in seconds (with R in Ω and C in farads), τ sets how fast the circuit responds. At t = 1τ, the capacitor reaches exactly 63.2% of E₁ (1 − e⁻¹ ≈ 0.632).',
      },
      {
        fr: 'Régime permanent à 5τ — À t = 5τ, e⁻⁵ ≈ 0,0067, ce qui représente 99,3 % de charge (et 0,7 % restant lors d’une décharge). En pratique, on considère que la transition d’un circuit RC est terminée après 5τ.',
        ar: 'الاستقرار الكامل عند 5τ — عند t = 5τ تكون قيمة e⁻⁵ ≈ 0.0067، وهو ما يعادل 99.3% من الشحن الكامل (أو بقاء 0.7% فقط أثناء التفريغ). وعملياً نعتبر أن مرحلة الانتقال انتهت بعد 5τ.',
        en: 'Steady state at 5τ — by t = 5τ, e⁻⁵ ≈ 0.0067, leaving the capacitor 99.3% charged (or down to 0.7% during discharge). In practice, an RC transition is considered complete after 5τ.',
      },
      {
        fr: 'Continuité de u_C — La tension aux bornes d’un condensateur ne peut jamais sauter instantanément. En décharge (source mise à 0 V), u_C(t) décroît selon E₁ · e^(−t/τ) et le courant s’inverse (u_R = −u_C).',
        ar: 'استمرارية الجهد u_C — لا يمكن للجهد على طرفي المكثف أن يقفز لحظياً أبداً. وعند التفريغ (عند خفض المصدر إلى 0 V)، يتناقص u_C(t) وفق E₁ · e^(−t/τ) وينعكس اتجاه التيار بحيث يصبح u_R = −u_C.',
        en: 'Continuity of u_C — voltage across a capacitor can never jump instantaneously. During discharge (supply switched to 0 V), u_C(t) decays along E₁ · e^(−t/τ) while current reverses direction (u_R = −u_C).',
      },
    ],
    formula: 'τ = R · C   ·   Charge : u_C(t) = E·(1 − e^(−t/τ))   ·   Décharge : u_C(t) = E·e^(−t/τ)',
    formulaVars: [
      { symbol: 'τ', meaning: { fr: 'Constante de temps R₁ × C', ar: 'ثابت الزمن R₁ × C', en: 'Time constant R₁ × C' }, unit: 's' },
      { symbol: 'u_C(t)', meaning: { fr: 'Tension instantanée du condensateur', ar: 'الجهد اللحظي على طرفي المكثف', en: 'Instantaneous capacitor voltage' }, unit: 'V' },
      { symbol: 'u_R(t)', meaning: { fr: 'Chute sur R₁ = E₁ − u_C(t) en charge', ar: 'الهبوط اللحظي على R₁ = E₁ − u_C(t) أثناء الشحن', en: 'Drop across R₁ = E₁ − u_C(t) during charge' }, unit: 'V' },
    ],
    examples: [
      {
        id: 'rc-charge-tau',
        pageRef: 'Ex. 15.1',
        title: { fr: 'Charge exponentielle & point clé t = 1τ (63,2 %)', ar: 'الشحن الأسي والنقطة المفتاحية t = 1τ (63.2%)', en: 'Exponential Charge & Key Point t = 1τ (63.2%)' },
        summary: {
          fr: 'Déplacez le curseur temporel t/τ de 0 à 5τ : observez u_C monter pendant que u_R et i(t) décroissent en gardant u_R + u_C = E₁.',
          ar: 'حرّك منزلق الزمن t/τ من 0 إلى 5τ وراقب ارتفاع u_C بينما ينخفض u_R وi(t) مع بقاء u_R + u_C = E₁ دائماً.',
          en: 'Drag the time slider t/τ from 0 to 5τ and watch u_C rise as u_R and i(t) decay, always preserving u_R + u_C = E₁.',
        },
        howItWorks: {
          fr: 'Avec E₁ = 10 V, R₁ = 2 kΩ et C = 470 µF, la constante de temps vaut τ = 2000 × 0,00047 = 0,94 s. À t = 0, le condensateur est vide et se comporte comme un court-circuit (u_C = 0 V) : R₁ encaisse tout et i(0) = 5,0 mA. À t = 1τ (0,94 s), u_C atteint 6,32 V (63,2 %) pendant que u_R tombe à 3,68 V. À t = 5τ (4,70 s), u_C vaut 9,93 V et le courant devient quasi nul.',
          ar: 'مع E₁ = 10 V وR₁ = 2 kΩ وC = 470 µF، يبلغ ثابت الزمن τ = 2000 × 0.00047 = 0.94 s. عند t = 0 يكون المكثف فارغاً ويتصرف مؤقتاً كقصر (u_C = 0 V)، فتتحمّل R₁ الجهد كله ويكون التيار الابتدائي i(0) = 5.0 mA. وعند t = 1τ (0.94 s) يبلغ u_C قيمة 6.32 V (63.2%) بينما يهبط u_R إلى 3.68 V. وأخيراً عند t = 5τ (4.70 s) يصل u_C إلى 9.93 V ويكاد التيار يتلاشى.',
          en: 'With E₁ = 10 V, R₁ = 2 kΩ, and C = 470 µF, the time constant is τ = 2,000 × 0.00047 = 0.94 s. At t = 0, the empty capacitor acts like a momentary short (u_C = 0 V), so R₁ takes the whole supply and i(0) = 5.0 mA. At t = 1τ (0.94 s), u_C reaches 6.32 V (63.2%) while u_R falls to 3.68 V. By t = 5τ (4.70 s), u_C stands at 9.93 V and current nearly vanishes.',
        },
        components: ['E₁ (10V)', 'R₁ (2kΩ)', 'C (470µF)'],
      },
      {
        id: 'rc-discharge-5tau',
        pageRef: 'Ex. 15.2',
        title: { fr: 'Décharge du condensateur & seuil des 5τ', ar: 'تفريغ المكثف وعتبة 5τ', en: 'Capacitor Discharge & 5τ Threshold' },
        summary: {
          fr: 'Source retirée (0 V), le condensateur se vide dans R₁ : à 1τ il reste 36,8 %, à 5τ il ne reste que 0,7 %.',
          ar: 'بعد إرجاع المصدر إلى 0 V، يفرّغ المكثف شحنته عبر R₁: عند 1τ يتبقّى 36.8%، وعند 5τ لا يبقى سوى 0.7%.',
          en: 'With the source switched off (0 V), the capacitor drains through R₁: 36.8% remains at 1τ, falling to 0.7% at 5τ.',
        },
        howItWorks: {
          fr: 'Chargé au départ à 10 V, le condensateur devient l’unique source de la maille dès que l’alimentation est basculée à 0 V. La loi des mailles impose alors 0 − u_R(t) − u_C(t) = 0, soit u_R(t) = −u_C(t), et le courant s’écoule en sens inverse vers la masse à travers R₁. Après 1τ il reste 3,68 V (36,8 %), puis à 5τ le condensateur est pratiquement déchargé (0,07 V).',
          ar: 'يبدأ المكثف مشحوناً بجهد 10 V، فيصبح هو المصدر الوحيد في الحلقة بمجرد تحويل التغذية إلى 0 V. عندئذٍ يفرض قانون الحلقات 0 − u_R(t) − u_C(t) = 0، أي u_R(t) = −u_C(t)، فينعكس اتجاه التيار عائداً عبر R₁ نحو الأرضي. بعد مرور 1τ يتبقى 3.68 V (36.8%)، وعند 5τ يصبح المكثف شبه فارغ تماماً (0.07 V).',
          en: 'Starting pre-charged to 10 V, the capacitor becomes the sole energy source in the loop the moment the supply switches to 0 V. KVL enforces 0 − u_R(t) − u_C(t) = 0, or u_R(t) = −u_C(t), driving current backward through R₁ toward ground. After 1τ, 3.68 V (36.8%) remains; by 5τ, the capacitor is practically empty at 0.07 V.',
        },
        components: ['R₁', 'C (Chargé)', 'Chrono t/τ'],
      },
    ],
    prediction: {
      question: {
        fr: 'Un condensateur initialement vide est chargé sous 10 V à travers R = 10 kΩ et C = 100 µF. Quelle tension u_C aura-t-il après 1,0 seconde ?',
        ar: 'مكثف فارغ في البداية يُشحن من مصدر 10 V عبر R = 10 kΩ وC = 100 µF. كم يصبح جهده u_C بعد مرور 1.0 ثانية؟',
        en: 'An initially empty capacitor charges from a 10 V source through R = 10 kΩ and C = 100 µF. What voltage u_C will it reach after 1.0 second?',
      },
      options: [
        { fr: '6,32 V (car τ = 10k × 100µF = 1,0 s, donc t = 1τ = 63,2 %)', ar: '6.32 V (لأن τ = 10k × 100 µF = 1.0 s، أي t = 1τ = 63.2%)', en: '6.32 V (since τ = 10k × 100 µF = 1.0 s, so t = 1τ = 63.2%)' },
        { fr: '5,00 V (la moitié de 10 V)', ar: '5.00 V (نصف جهد 10 V)', en: '5.00 V (half of 10 V)' },
        { fr: '10,0 V (charge instantanée)', ar: '10.0 V (شحن فوري لحظي)', en: '10.0 V (instant full charge)' },
      ],
      correctIndex: 0,
      explanation: {
        fr: 'τ = 10 000 Ω × 100×10⁻⁶ F = 1,0 s ! À t = 1τ, la charge atteint toujours 1 − e⁻¹ ≈ 63,2 % de la tension finale, soit 6,32 V.',
        ar: 'نحسب ثابت الزمن أولاً: τ = 10 000 Ω × 100×10⁻⁶ F = 1.0 s! وعند t = 1τ يبلغ الشحن دائماً 1 − e⁻¹ ≈ 63.2% من الجهد النهائي، أي 6.32 V.',
        en: 'τ = 10,000 Ω × 100×10⁻⁶ F = 1.0 s. At t = 1τ, charging always reaches 1 − e⁻¹ ≈ 63.2% of the final voltage, which equals 6.32 V.',
      },
    },
    teacherNote: {
      fr: 'Faites remarquer aux élèves sur le graphe du « Schéma & Bilan » que la tangente à l’origine (t = 0) coupe l’asymptote E₁ exactement en t = τ !',
      ar: 'انتبه على الرسم البياني في تبويب «المخطط والنتائج» إلى أن المماس عند لحظة البداية (t = 0) يقطع خط الاستقرار E₁ عند اللحظة t = τ بالضبط.',
      en: 'Notice on the “Schematic & Totals” graph that the tangent line drawn right at the start (t = 0) hits the steady-state E₁ line at t = τ.',
    },
  },
];
