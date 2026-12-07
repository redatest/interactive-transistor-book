import { ChapterDef } from '../types';

export const CHAPTERS: ChapterDef[] = [
  {
    id: 1,
    slug: 'base-current',
    pageRef: 'pp. 3, 5, 15, 27, 50, 57',
    title: {
      fr: '1. Comment un doigt peut-il allumer une LED ?',
      ar: '١. كيف يضيء إصبعٌ مصباحاً؟',
      en: '1. How Can a Finger Light an LED?',
    },
    subtitle: {
      fr: 'Un petit **courant de base** commande un **courant de collecteur** beaucoup plus grand',
      ar: 'تيار قاعدة صغير يتحكّم في تيار مجمّع أكبر بكثير',
      en: 'A small **base current** controls a much larger **collector current**',
    },
    analogyTitle: {
      fr: 'Analogie du livre : la vanne hydraulique (p. 5, Schéma C)',
      ar: 'تشبيه الكتاب: صمّام الماء (ص ٥، الشكل C)',
      en: 'Book Analogy: The Water Valve (p. 5, Diagram C)',
    },
    analogyText: {
      fr: 'Imaginez le transistor comme un **clapet placé dans un tuyau**.\n\n- Une légère poussée sur le levier de la base (le courant $I_B$) soulève le clapet.\n- Le clapet ouvert libère alors un **débit bien plus important** entre le collecteur (C) et l’émetteur (E).\n\nDans le montage au doigt, c’est votre peau qui joue le rôle de levier : plus vous serrez les fils, plus elle laisse passer de microampères vers la base.',
      ar: 'تخيّل الترانزستور كصمّام داخل أنبوب ماء. دفعة خفيفة من التيار على القاعدة (I_B) تفتح البوابة، فيتدفق تيار أكبر بكثير بين المجمّع (C) والباعث (E). وكلما ضغطتَ أقوى بأصابعك على السلكين، زاد عدد الميكروأمبيرات التي تمرّ عبر جلدك.',
      en: 'Picture the transistor as a **flap valve inside a pipe**.\n\n- A gentle push on the base lever (the current $I_B$) lifts the flap.\n- The open flap then releases a **much larger flow** between the collector (C) and the emitter (E).\n\nIn the finger circuit, your skin is the lever: the harder you squeeze the wires, the more microamps it lets into the base.',
    },
    theory: [
      {
        fr: '### Un transistor bipolaire se commande en courant\nUne tension seule ne suffit pas à rendre passant un transistor bipolaire. Il faut qu’un **véritable courant entre dans sa base**, ce qui n’arrive qu’une fois le **seuil de la jonction base-émetteur** franchi : $V_{BE} \\approx 0{,}6\\,\\text{V}$.',
        ar: 'لا يكتفي الترانزستور ثنائي القطب بالجهد وحده، بل يحتاج إلى تيار فعلي يدخل قاعدته — بعد تجاوز عتبة V_BE ≈ 0.6 V — حتى يبدأ بالتوصيل.',
        en: '### A bipolar transistor is current-controlled\nVoltage alone cannot turn a bipolar transistor on. A **real current must flow into its base**, which only happens once the **base-emitter junction threshold** is crossed: $V_{BE} \\approx 0.6\\,\\text{V}$.',
      },
      {
        fr: '### Le doigt comme commande\nDans le « Circuit le plus simple au monde » (p. 27), votre peau laisse passer **quelques microampères** dans la base. Le transistor multiplie ensuite ce courant par son **gain en courant** $\\beta$ (de l’ordre de $100$ à $200$) : c’est ce courant amplifié qui circule entre C et E.',
        ar: 'في «أبسط دارة في العالم» (ص ٢٧)، تمرّر مقاومة جلدك بضعة ميكروأمبيرات فقط إلى القاعدة. عندها يضاعفها الترانزستور بمعامل التضخيم β (نحو ١٠٠ إلى ٢٠٠ مرة) بين المجمّع C والباعث E.',
        en: '### The finger as the control\nIn the “World’s Simplest Circuit” (p. 27), your skin lets **a few microamps** into the base. The transistor then multiplies this current by its **current gain** $\\beta$ (around $100$ to $200$): this amplified current is what flows between C and E.',
      },
    ],
    formula: '$I_C = \\beta \\times I_B$',
    formulaVars: [
      { symbol: '$I_B$', meaning: { fr: 'Courant de base (commande)', ar: 'تيار القاعدة (التحكم)', en: 'Base current (control)' }, unit: '$\\mu\\text{A}$' },
      { symbol: '$\\beta\\ (h_{FE})$', meaning: { fr: 'Gain en courant du BC547', ar: 'معامل التضخيم β', en: 'BC547 current gain' }, unit: '$\\times 200$' },
      { symbol: '$I_C$', meaning: { fr: 'Courant de collecteur (charge)', ar: 'تيار المجمّع (الحِمل)', en: 'Collector current (load)' }, unit: '$\\text{mA}$' },
    ],
    examples: [
      {
        id: 'simplest',
        pageRef: 'p. 3 & p. 27',
        title: { fr: 'Circuit le plus simple (doigt)', ar: 'أبسط دارة (مفتاح الإصبع)', en: 'World’s Simplest Circuit (finger)' },
        summary: {
          fr: 'Deux doigts relient la base au $+9\\,\\text{V}$. Plus la pression augmente, plus la résistance de la peau $R_{peau}$ chute (de $2\\,\\text{M}\\Omega$ à $20\\,\\text{k}\\Omega$) et plus la LED brille.',
          ar: 'يصل إصبعان القاعدة بمصدر +9V. ومع اشتداد الضغط تنخفض مقاومة الجلد (من 2 MΩ إلى 20 kΩ) فيزداد سطوع الـ LED.',
          en: 'Two fingers bridge the base to $+9\\,\\text{V}$. The harder you press, the lower the skin resistance $R_{skin}$ (from $2\\,\\text{M}\\Omega$ down to $20\\,\\text{k}\\Omega$) and the brighter the LED.',
        },
        howItWorks: {
          fr: 'Le fonctionnement se déroule en trois temps :\n\n1. **Le doigt, résistance variable.** Votre doigt se comporte comme une résistance réglable placée entre le $+9\\,\\text{V}$ et la base B du BC547.\n2. **Ouverture de la jonction.** Dès que la base atteint $V_{BE} \\approx 0{,}6\\,\\text{V}$, un très petit courant $I_B$ (quelques $\\mu\\text{A}$) circule de B vers E.\n3. **Amplification.** Le transistor multiplie ce courant par $\\beta \\approx 200$ entre le collecteur C et l’émetteur E. Ce courant principal traverse la **résistance de protection** de $220\\,\\Omega$ et allume la LED.\n\nLa luminosité de la LED suit donc directement la force de votre appui.',
          ar: 'يعمل إصبعك كمقاومة متغيرة بين خط +9V وقاعدة الترانزستور BC547. ما إن يبلغ جهد القاعدة نحو V_BE ≈ 0.6 V، يمر تيار ضئيل I_B (بضعة ميكروأمبيرات) من القاعدة B نحو الباعث E. عندها يضاعف الترانزستور هذا التيار بمعامل β ≈ 200 بين المجمّع C والباعث E، فيعبر التيار الأكبر مقاومة الحماية 220 Ω ليضيء الـ LED بحسب قوة ضغطك.',
          en: 'The circuit works in three steps:\n\n1. **The finger as a variable resistor.** Your finger behaves like an adjustable resistor between $+9\\,\\text{V}$ and the base B of the BC547.\n2. **The junction opens.** As soon as the base reaches $V_{BE} \\approx 0.6\\,\\text{V}$, a tiny current $I_B$ (a few $\\mu\\text{A}$) flows from B to E.\n3. **Amplification.** The transistor multiplies this current by $\\beta \\approx 200$ between collector C and emitter E. This main current flows through the $220\\,\\Omega$ **protective resistor** and lights the LED.\n\nThe LED brightness therefore tracks how hard you press.',
        },
        components: ['BC547', 'LED', '220R', 'Pile 9V'],
      },
      {
        id: 'plant',
        pageRef: 'p. 14–15',
        title: { fr: 'Détecteur « plante à arroser »', ar: 'كاشف جفاف تربة النبات', en: 'Plant Watering Detector' },
        summary: {
          fr: 'Montage alimenté en $3\\,\\text{V}$ avec une résistance de base de $220\\,\\text{k}\\Omega$ : les sondes plantées dans la terre font varier $I_B$ selon l’humidité du sol. Le courant reste limité à environ $2\\,\\text{mA}$, sans résistance de LED supplémentaire.',
          ar: 'دارة 3 V بمقاومة قاعدة 220 kΩ — تغيّر رطوبة التربة تيار القاعدة I_B وتضبط الإضاءة بأمان (~2 mA) دون حاجة لمقاومة LED إضافية.',
          en: 'A $3\\,\\text{V}$ circuit with a $220\\,\\text{k}\\Omega$ base resistor: the probes in the soil vary $I_B$ according to moisture. The current stays limited to about $2\\,\\text{mA}$, with no extra LED resistor.',
        },
        howItWorks: {
          fr: '### Principe\nLes deux sondes plantées dans la terre forment une **résistance sensible à l’humidité** $R_{sol}$, placée en série avec la résistance de protection de $220\\,\\text{k}\\Omega$.\n\n### Terre humide : la LED s’allume\nL’eau et les minéraux dissous conduisent un faible courant de base :\n$$I_B \\approx \\dfrac{3 - 0{,}6}{220\\,\\text{k}\\Omega + R_{sol}}$$\nCe courant suffit à allumer la LED rouge. Sous $3\\,\\text{V}$, la résistance de $220\\,\\text{k}\\Omega$ **limite naturellement** le courant autour de $2\\,\\text{mA}$, ce qui protège la LED.\n\n### Terre sèche : la LED s’éteint\nQuand la terre sèche, $R_{sol}$ augmente fortement, $I_B$ s’effondre et la LED s’éteint : il est temps d’arroser.',
          ar: 'يشكّل المسباران داخل التربة مقاومةً تتغيّر حسب الرطوبة، وهي موصولة على التوالي مع مقاومة الحماية 220 kΩ نحو القاعدة. عندما تكون التربة رطبة، تسمح المياه والأملاح بمرور تيار قاعدة صغير I_B ≈ (3 − 0.6) / (220 kΩ + R_sol) يكفي لإضاءة الـ LED الحمراء. وتحت جهد 3 V تحدّ مقاومة 220 kΩ التيار طبيعياً حول 2 mA لحماية الـ LED. أما حين تجفّ التربة، فترتفع مقاومتها بشدة وتنطفئ الـ LED لتنبيهك إلى وقت السقي.',
          en: '### Principle\nThe two probes pushed into the soil form a **moisture-sensitive resistor** $R_{soil}$, in series with the $220\\,\\text{k}\\Omega$ protective resistor.\n\n### Damp soil: the LED lights\nWater and dissolved minerals conduct a small base current:\n$$I_B \\approx \\dfrac{3 - 0.6}{220\\,\\text{k}\\Omega + R_{soil}}$$\nThis is enough to light the red LED. At $3\\,\\text{V}$, the $220\\,\\text{k}\\Omega$ resistor **naturally limits** the current to about $2\\,\\text{mA}$, protecting the LED.\n\n### Dry soil: the LED goes out\nAs the soil dries, $R_{soil}$ rises sharply, $I_B$ collapses and the LED turns off: time to water.',
        },
        components: ['BC547', '220k', 'LED Rouge', '3V'],
      },
      {
        id: 'staircase',
        pageRef: 'p. 49–50 & p. 57',
        title: { fr: 'Détecteur de mensonge / de force', ar: 'كاشف الكذب / مقياس الضغط', en: 'Lie / Grip Strength Detector' },
        summary: {
          fr: 'Montage « en escalier » à 4 LEDs : chaque étage ajoute un seuil de $0{,}6\\,\\text{V}$ (diode 1N4148 ou jonction B-E). Plus on serre les bornes, plus le nombre de LEDs allumées augmente !',
          ar: 'دارة متدرجة بأربعة مصابيح LED — يضيف كل طابق عتبة 0.6 V (عبر دايود 1N4148 أو وصلة B-E)، فكلما ضغطتَ أقوى أضاءت مصابيح أكثر بالتتابع.',
          en: 'A 4-LED “staircase” circuit: each stage adds a $0.6\\,\\text{V}$ threshold (1N4148 diode or B-E junction). The harder you squeeze, the more LEDs light up!',
        },
        howItWorks: {
          fr: '### Une chaîne de seuils\nLes bases des quatre transistors BC547 sont reliées entre elles par une **chaîne de diodes 1N4148 en série**. Chaque étage exige donc une « marche » de tension supplémentaire :\n\n- Q1 : environ $0{,}6\\,\\text{V}$ ;\n- Q2 : environ $1{,}2\\,\\text{V}$ ;\n- Q3 : environ $1{,}8\\,\\text{V}$ ;\n- Q4 : environ $2{,}4\\,\\text{V}$.\n\n### L’effet « bargraphe »\nPlus vous serrez fort les plaques d’entrée, plus la tension d’entrée monte et franchit ces seuils **un par un**. Les 4 LEDs s’allument alors successivement, comme un **indicateur de niveau**.',
          ar: 'تتصل قواعد الترانزستورات الأربعة BC547 عبر سلسلة متتالية من دايودات 1N4148. لذلك يحتاج كل طابق إلى درجة جهد أعلى بنحو 0.6 V من سابقه: ~0.6 V للأول Q1، و~1.2 V للثاني Q2، و~1.8 V للثالث Q3، و~2.4 V للرابع Q4. كلما شددتَ الضغط على صفائح اللمس ارتفع الجهد وتجاوز هذه العتبات واحدة تلو الأخرى، فتضيء المصابيح الأربعة بشكل متدرج كمقياس مستوى.',
          en: '### A chain of thresholds\nThe bases of the four BC547 transistors are linked by a **series chain of 1N4148 diodes**. Each stage therefore needs one extra voltage “step”:\n\n- Q1: about $0.6\\,\\text{V}$;\n- Q2: about $1.2\\,\\text{V}$;\n- Q3: about $1.8\\,\\text{V}$;\n- Q4: about $2.4\\,\\text{V}$.\n\n### The bar-graph effect\nThe harder you squeeze the input pads, the higher the input voltage rises, crossing these thresholds **one at a time**. The 4 LEDs light up in turn, like a **level meter**.',
        },
        components: ['4×BC547', '3×1N4148', '4×LED', '100R', '9V'],
      },
    ],
    prediction: {
      question: {
        fr: 'Vous serrez plus fort les deux fils entre vos doigts. Que deviennent la résistance de votre peau et le courant de base $I_B$ ?',
        ar: 'تضغط أقوى على السلكين بأصابعك. ماذا يحدث لمقاومة جلدك ولتيار القاعدة I_B؟',
        en: 'You squeeze the two wires harder between your fingers. What happens to your skin resistance and to the base current $I_B$?',
      },
      options: [
        { fr: 'La résistance augmente et $I_B$ diminue', ar: 'تزداد المقاومة وينقص I_B', en: 'Resistance increases and $I_B$ decreases' },
        { fr: 'La résistance diminue et $I_B$ augmente', ar: 'تنقص المقاومة ويزداد I_B', en: 'Resistance decreases and $I_B$ increases' },
        { fr: 'Seule la tension augmente, $I_B$ reste nul', ar: 'يرتفع الجهد فقط ويبقى I_B صفراً', en: 'Only the voltage rises; $I_B$ stays zero' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : la résistance diminue et $I_B$ augmente.**\n\n- En appuyant plus fort, la **surface de contact** avec la peau s’agrandit : le courant passe mieux et $R_{peau}$ baisse nettement.\n- Le courant de base augmente donc : $I_B = \\dfrac{V_{CC} - 0{,}6\\,\\text{V}}{R_{peau}}$.\n- Le courant de collecteur suit : $I_C = \\beta \\times I_B$, et la LED brille davantage (p. 3, Schéma F).',
        ar: 'عند الضغط بقوة أكبر تتسع مساحة التلامس مع الجلد ويمر التيار بسهولة أكبر، فتنخفض مقاومة الجلد R_skin بوضوح. وبذلك يزداد تيار القاعدة I_B = (V_CC − 0.6 V) / R_skin، ويرتفع I_C = β × I_B فيسطع الـ LED أكثر (ص ٣، الشكل F).',
        en: '**Answer: resistance decreases and $I_B$ increases.**\n\n- Pressing harder enlarges the **contact area** with the skin: current flows more easily and $R_{skin}$ drops sharply.\n- The base current therefore rises: $I_B = \\dfrac{V_{CC} - 0.6\\,\\text{V}}{R_{skin}}$.\n- The collector current follows: $I_C = \\beta \\times I_B$, and the LED glows brighter (p. 3, Diagram F).',
      },
    },
    teacherNote: {
      fr: '**Précision sur le livre (p. 3 et p. 27).** L’auteur cite $\\beta \\approx 100$ à la p. 3 et $\\beta \\approx 200$ à la p. 27.\n\nEn **saturation**, avec $R_{LED} = 220\\,\\Omega$ sous $9\\,\\text{V}$, le courant plafonne à :\n$$I_{max} \\approx \\dfrac{9 - 2 - 0{,}2}{220} \\approx 30{,}9\\,\\text{mA}$$\n(ou $31{,}8\\,\\text{mA}$ si l’on néglige $V_{CE(sat)} = 0{,}2\\,\\text{V}$).\n\n[Note pédagogique : au numérateur, on retranche à la tension d’alimentation la chute de tension de la LED ($\\approx 2\\,\\text{V}$) et celle du transistor saturé ($V_{CE(sat)} = 0{,}2\\,\\text{V}$) ; il ne reste que la tension appliquée à la résistance.]',
      ar: 'توضيح من الكتاب (ص ٣ و٢٧): يذكر المؤلف β ≈ 100 في ص٣ وβ ≈ 200 في ص٢٧. وعند التشبّع مع مقاومة 220 Ω تحت 9 V، يبلغ التيار حدّه الأقصى عند I_max ≈ (9 − 2 − 0.2) / 220 ≈ 30.9 mA (أو 31.8 mA عند إهمال V_CE(sat) = 0.2 V).',
      en: '**Note on the book (p. 3 and p. 27).** The author quotes $\\beta \\approx 100$ on p. 3 and $\\beta \\approx 200$ on p. 27.\n\nIn **saturation**, with $R_{LED} = 220\\,\\Omega$ at $9\\,\\text{V}$, the current caps at:\n$$I_{max} \\approx \\dfrac{9 - 2 - 0.2}{220} \\approx 30.9\\,\\text{mA}$$\n(or $31.8\\,\\text{mA}$ if $V_{CE(sat)} = 0.2\\,\\text{V}$ is neglected).\n\n[Teaching note: in the numerator, the LED drop ($\\approx 2\\,\\text{V}$) and the saturated transistor drop ($V_{CE(sat)} = 0.2\\,\\text{V}$) are subtracted from the supply; what remains is the voltage across the resistor.]',
    },
  },
  {
    id: 2,
    slug: 'npn-vs-pnp',
    pageRef: 'pp. 1, 21–24, 55',
    title: {
      fr: '2. NPN ou PNP : des polarités opposées',
      ar: '٢. NPN أم PNP: القطبية المعكوسة',
      en: '2. NPN vs. PNP: Opposite Polarities',
    },
    subtitle: {
      fr: 'Deux familles **complémentaires** qui exigent une alimentation de **polarité inversée**',
      ar: 'عائلتان متكاملتان تتطلبان عكس قطبية التغذية',
      en: 'Two **complementary** families that require **reversed supply polarity**',
    },
    analogyTitle: {
      fr: 'Erreur courante : câbler les deux types de la même façon',
      ar: 'الخطأ الشائع: توصيل النوعين بنفس الطريقة',
      en: 'Common Mistake: Wiring Both Types the Same Way',
    },
    analogyText: {
      fr: 'Le sens de la **flèche de l’émetteur** indique le sens du courant :\n\n- **NPN (BC547)** : la flèche pointe vers l’extérieur (moyen mnémotechnique : « Ne Pointe Pas » vers l’intérieur). Le courant **entre par C et B** et **sort par E**.\n- **PNP (BC557)** : la flèche pointe vers l’intérieur. Le courant **entre par E** et **sort par B et C**.\n\n[Schéma à insérer : symboles NPN et PNP côte à côte, bornes B, C, E repérées ; flèches de courant $I_B$, $I_C$, $I_E$ dans le sens conventionnel ; tension $V_{BE}$ fléchée de E vers B pour le NPN et $V_{EB}$ de B vers E pour le PNP.]',
      ar: 'في رمز NPN (مثل BC547) يتجه سهم الباعث إلى الخارج، فيدخل التيار من المجمّع C والقاعدة B ويخرج من الباعث E. أما في رمز PNP (مثل BC557) فيتجه السهم إلى الداخل، إذ يدخل التيار من الباعث E ويخرج من القاعدة B والمجمّع C.',
      en: 'The direction of the **emitter arrow** shows the direction of current:\n\n- **NPN (BC547)**: the arrow points outward (“Not Pointing iN”). Current **enters through C and B** and **leaves through E**.\n- **PNP (BC557)**: the arrow points inward. Current **enters through E** and **leaves through B and C**.\n\n[Diagram to insert: NPN and PNP symbols side by side, pins B, C, E labelled; conventional current arrows $I_B$, $I_C$, $I_E$; voltage $V_{BE}$ arrowed from E to B for the NPN and $V_{EB}$ from B to E for the PNP.]',
    },
    theory: [
      {
        fr: '### Le testeur le plus simple\nDans le « Testeur de transistor le plus simple » (p. 23–24), **une pile de $9\\,\\text{V}$, une résistance de $1\\,\\text{k}\\Omega$ et une LED** suffisent pour distinguer un NPN d’un PNP. Pour tester un PNP dans le même montage, il suffit de **retourner la pile**.',
        ar: 'في «أبسط فاحص ترانزستور» (ص ٢٣–٢٤)، تكفي بطارية 9 V ومقاومة 1 kΩ وLED للتمييز بين NPN وPNP؛ ولاختبار ترانزستور PNP في الدارة نفسها لا بد من قلب قطبي البطارية.',
        en: '### The simplest tester\nIn the “Simplest Transistor Tester” (pp. 23–24), **a $9\\,\\text{V}$ battery, a $1\\,\\text{k}\\Omega$ resistor and an LED** are enough to tell an NPN from a PNP. To test a PNP in the same circuit, simply **flip the battery**.',
      },
      {
        fr: '### NPN et PNP associés\nEn plaçant un NPN et un PNP côte à côte (comme dans la Sonde logique, p. 55), on détecte à la fois le niveau **HAUT** ($> 2{,}3\\,\\text{V}$) et le niveau **BAS** ($0\\,\\text{V}$), **sans consommer de courant au repos** !',
        ar: 'عند الجمع بين NPN وPNP جنباً إلى جنب — كما في المجسّ المنطقي (ص ٥٥) — نكشف المستويين المرتفع (HIGH > 2.3 V) والمنخفض (LOW 0 V) دون أي استهلاك للتيار في وضع السكون.',
        en: '### NPN and PNP together\nBy placing an NPN and a PNP side by side (as in the Logic Probe, p. 55), you can detect both a **HIGH** level ($> 2.3\\,\\text{V}$) and a **LOW** level ($0\\,\\text{V}$), **with zero standby current**!',
      },
    ],
    formula: '$\\text{NPN} \\rightleftarrows \\text{PNP}$',
    formulaVars: [
      { symbol: 'NPN (BC547)', meaning: { fr: '$V_C > V_E$, courant $I_B$ entrant dans B', ar: 'C أعلى جهداً من E، وتيار B يدخل القاعدة', en: '$V_C > V_E$, $I_B$ flows into B' }, unit: '$+V_{BE}$' },
      { symbol: 'PNP (BC557)', meaning: { fr: '$V_E > V_C$, courant $I_B$ sortant de B', ar: 'E أعلى جهداً من C، وتيار B يخرج من القاعدة', en: '$V_E > V_C$, $I_B$ flows out of B' }, unit: '$-V_{BE}$' },
    ],
    examples: [
      {
        id: 'tester',
        pageRef: 'p. 23–24',
        title: { fr: 'Testeur NPN / PNP à pile 9 V', ar: 'فاحص NPN / PNP ببطارية 9V', en: 'NPN / PNP Tester with a 9 V Battery' },
        summary: {
          fr: 'Choisissez un BC337 (NPN) ou un BC327 (PNP), puis inversez la polarité de la pile : la LED ne s’allume que lorsque **le type de transistor et la polarité concordent**.',
          ar: 'اختر BC337 (NPN) أو BC327 (PNP) ثم اعكس قطبية البطارية — لا يضيء الـ LED إلا عندما يتوافق نوع الترانزستور مع اتجاه البطارية.',
          en: 'Choose a BC337 (NPN) or a BC327 (PNP), then reverse the battery: the LED lights only when **transistor type and polarity match**.',
        },
        howItWorks: {
          fr: '### Les deux règles de conduction\n- **NPN** : il conduit seulement si C et B sont **plus positifs que E**. Le courant entre par B et sort par E.\n- **PNP** : c’est exactement l’inverse. E doit être **plus positif que B et C**, et le courant sort par B et par C.\n\n### Ce que montre le testeur\nLa résistance de $1\\,\\text{k}\\Omega$ et la LED sont placées en série sur le collecteur. Seule la **bonne orientation de la pile** polarise en direct la jonction B–E ($0{,}6\\,\\text{V}$) et allume la LED. Avec la pile à l’envers, aucun courant ne circule.',
          ar: 'لا يمرّر ترانزستور NPN التيار إلا إذا كان المجمّع C والقاعدة B أكثر إيجابية من الباعث E، بحيث يدخل التيار من B ويخرج من E. أما PNP فيعمل بالعكس تماماً، إذ يجب أن يكون E أكثر إيجابية من B وC ليخرج التيار عبرهما. ومع وجود مقاومة 1 kΩ والـ LED على التوالي في مسار الاختبار، لا تنفتح وصلة B–E (0.6 V) إلا بالاتجاه الصحيح للبطارية؛ وإن عكستها لا يمر شيء.',
          en: '### The two conduction rules\n- **NPN**: it conducts only if C and B are **more positive than E**. Current enters through B and leaves through E.\n- **PNP**: exactly the opposite. E must be **more positive than B and C**, and current leaves through B and C.\n\n### What the tester shows\nThe $1\\,\\text{k}\\Omega$ resistor and the LED are in series on the collector. Only the **correct battery orientation** forward-biases the B–E junction ($0.6\\,\\text{V}$) and lights the LED. With the battery reversed, no current flows.',
        },
        components: ['BC547 / BC557', '1k', 'LED', '9V'],
      },
      {
        id: 'logic-probe',
        pageRef: 'p. 55',
        title: { fr: 'Sonde logique complémentaire', ar: 'المجسّ المنطقي البسيط (HIGH / LOW)', en: 'Complementary Logic Probe' },
        summary: {
          fr: 'Sonde du livre : à vide, la somme des seuils vaut $2{,}1 + 0{,}6 + 1{,}7 + 0{,}6 = 5\\,\\text{V} > 3\\,\\text{V}$, donc aucune LED ne s’allume. Sur un niveau BAS ($0\\,\\text{V}$), le BC557 allume la LED verte ; sur un niveau HAUT ($> 2{,}3\\,\\text{V}$), le BC547 allume la LED rouge.',
          ar: 'دارة الكتاب: عند السكون يبقى المصباحان مطفأين لأن مجموع العتبات (5 V) أكبر من 3 V. وعند لمس LOW (0 V) يشغّل BC557 الأخضر، وعند HIGH (> 2.3 V) يشغّل BC547 الأحمر.',
          en: 'The book’s probe: with the tip floating, the thresholds add up to $2.1 + 0.6 + 1.7 + 0.6 = 5\\,\\text{V} > 3\\,\\text{V}$, so no LED lights. On a LOW level ($0\\,\\text{V}$) the BC557 lights the green LED; on a HIGH level ($> 2.3\\,\\text{V}$) the BC547 lights the red LED.',
        },
        howItWorks: {
          fr: '### L’astuce : additionner les seuils\nEntre $+3\\,\\text{V}$ et $0\\,\\text{V}$, on trouve en série, de haut en bas :\n\n- la LED verte : $2{,}1\\,\\text{V}$ ;\n- la jonction $V_{EB}$ du BC557 : $0{,}6\\,\\text{V}$ ;\n- la jonction $V_{BE}$ du BC547 : $0{,}6\\,\\text{V}$ ;\n- la LED rouge : $1{,}7\\,\\text{V}$.\n\nAu total, il faudrait $5{,}0\\,\\text{V}$ ! Avec une pile de $3\\,\\text{V}$, **rien ne s’allume tant que la pointe reste en l’air**.\n\n### Pointe au niveau BAS ou HAUT\n- **Pointe à $0\\,\\text{V}$ (BAS)** : un courant sort de la base du PNP (BC557) à travers la $10\\,\\text{k}\\Omega$ et allume la LED verte.\n- **Pointe à $+3\\,\\text{V}$ (HAUT)** : un courant entre dans la base du NPN (BC547) et allume la LED rouge.',
          ar: 'تعتمد الفكرة الذكية على جمع جهود العتبات بين +3 V و0 V. من الأعلى إلى الأسفل: LED خضراء (2.1 V) + وصلة BC557 (0.6 V) + وصلة BC547 (0.6 V) + LED حمراء (1.7 V) تساوي 5.0 V إجمالاً! وتحت بطارية 3 V لا يكفي هذا الجهد لتشغيلهما معاً، فتبقى الإضاءتان مطفأتين ما دام طرف الفحص حرّاً. وحين يلامس الطرف جهد 0 V (LOW) يخرج تيار من قاعدة PNP عبر 10 kΩ ليضيء الأخضر؛ وحين يلامس +3 V (HIGH) يدخل تيار إلى قاعدة NPN ليضيء الأحمر.',
          en: '### The trick: adding up thresholds\nBetween $+3\\,\\text{V}$ and $0\\,\\text{V}$, from top to bottom, we find in series:\n\n- the green LED: $2.1\\,\\text{V}$;\n- the BC557 junction $V_{EB}$: $0.6\\,\\text{V}$;\n- the BC547 junction $V_{BE}$: $0.6\\,\\text{V}$;\n- the red LED: $1.7\\,\\text{V}$.\n\nThat makes $5.0\\,\\text{V}$ in total! With a $3\\,\\text{V}$ battery, **nothing lights while the tip is floating**.\n\n### Tip on LOW or HIGH\n- **Tip at $0\\,\\text{V}$ (LOW)**: current flows out of the PNP (BC557) base through the $10\\,\\text{k}\\Omega$ and lights the green LED.\n- **Tip at $+3\\,\\text{V}$ (HIGH)**: current flows into the NPN (BC547) base and lights the red LED.',
        },
        components: ['BC547', 'BC557', 'LED Verte', 'LED Rouge', '2×10k', '2×100R', '3V'],
      },
    ],
    prediction: {
      question: {
        fr: 'On branche un PNP (BC557) avec le « + » côté collecteur (comme pour un NPN), puis on appuie fort sur les fils de test. La LED s’allume-t-elle ?',
        ar: 'وصلتَ ترانزستور PNP (BC557) مع وضع القطب الموجب جهة المجمّع كما نفعل مع NPN، وضغطتَ بقوة على أسلاك الاختبار. هل يضيء الـ LED؟',
        en: 'A PNP (BC557) is connected with “+” on the collector side (as for an NPN), and you press the test wires firmly. Does the LED light?',
      },
      options: [
        { fr: 'Oui, elle brille normalement', ar: 'نعم، يضيء بشكل عادي', en: 'Yes, it shines normally' },
        { fr: 'Non, elle reste totalement éteinte', ar: 'لا، يبقى مطفأً تماماً', en: 'No, it stays completely dark' },
        { fr: 'Elle clignote rapidement', ar: 'يومض بسرعة', en: 'It flickers rapidly' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Non, la LED reste éteinte.** Pour polariser **en direct** la jonction base-émetteur d’un PNP, l’émetteur doit être **plus positif** que la base et le collecteur. Avec le « + » sur le collecteur, la jonction est bloquée : il faut **inverser la pile** (p. 24).',
        ar: 'لا، لأن انحياز وصلة القاعدة-الباعث في ترانزستور PNP يتطلب أن يكون الباعث E أكثر إيجابية من القاعدة والمجمّع، لذا لن يضيء إلا إذا عكست البطارية (ص ٢٤).',
        en: '**No, the LED stays dark.** To **forward-bias** a PNP’s base-emitter junction, the emitter must be **more positive** than the base and collector. With “+” on the collector, the junction is blocked: you must **reverse the battery** (p. 24).',
      },
    },
    teacherNote: {
      fr: '**Astuce du livre (p. 2) : équivalences.**\n\n- Le BC547 peut être remplacé par presque tout **petit NPN** : BC337, 2N2222, 2N3904.\n- Le BC557 peut être remplacé par tout **petit PNP** : BC327, 2N3906.\n\nDans tous les cas, **vérifiez le brochage E-B-C** : il diffère d’une référence à l’autre.',
      ar: 'معلومة مفيدة من الكتاب (ص ٢): يمكنك استبدال BC547 بأي ترانزستور NPN صغير شائع مثل BC337 أو 2N2222 أو 2N3904، واستبدال BC557 بأي PNP صغير مثل BC327 أو 2N3906 مع التحقق فقط من ترتيب الأرجل E-B-C.',
      en: '**Book tip (p. 2): substitutes.**\n\n- The BC547 can be replaced by almost any **small NPN**: BC337, 2N2222, 2N3904.\n- The BC557 can be replaced by any **small PNP**: BC327, 2N3906.\n\nIn every case, **check the E-B-C pinout**: it differs between part numbers.',
    },
  },
  {
    id: 3,
    slug: 'capacitor-timing',
    pageRef: 'pp. 5–6 (H, I) & p. 64',
    title: {
      fr: '3. Condensateur et transistor : flashs et temporisation',
      ar: '٣. المكثف والترانزستور: الوميض والتأخير الزمني',
      en: '3. Capacitor & Transistor: Flashes and Timing',
    },
    subtitle: {
      fr: 'Un condensateur laisse passer le courant **jusqu’à ce qu’il soit complètement chargé**',
      ar: 'يمرّر المكثف التيار أثناء شحنه ثم يتوقف فور امتلائه',
      en: 'A capacitor passes current **until it is fully charged**',
    },
    analogyTitle: {
      fr: 'Schémas H et I du livre (pp. 5–6) : le réservoir qui se remplit',
      ar: 'الشكلان H و I في الكتاب (ص ٥–٦): الخزّان الذي يمتلئ',
      en: 'Book Diagrams H & I (pp. 5–6): The Filling Reservoir',
    },
    analogyText: {
      fr: 'Le condensateur se comporte comme un **réservoir** :\n\n1. **Déchargé**, il agit d’abord comme un simple fil : le courant de charge traverse la base et la LED s’allume vivement.\n2. **Chargé**, il ne laisse plus passer aucun courant continu : la LED s’éteint.\n3. Pour recommencer, il faut **le décharger**.',
      ar: 'يتصرف المكثف الفارغ في البداية كأنه سلك، فيمر تيار الشحن عبر القاعدة ويضيء الـ LED بقوة. وبمجرد امتلائه يتوقف التيار المستمر تماماً فينطفئ الـ LED، ولإعادة التجربة لا بد من تفريغه أولاً.',
      en: 'The capacitor behaves like a **reservoir**:\n\n1. **Discharged**, it first acts like a plain wire: the charging current flows through the base and the LED lights brightly.\n2. **Charged**, it passes no more direct current: the LED goes out.\n3. To start again, it must be **discharged**.',
    },
    theory: [
      {
        fr: '### Le condensateur sur la base (Schéma H)\nPlacé sur la base (Schéma H, p. 5–6), un condensateur de forte valeur (par exemple $100\\,\\mu\\text{F}$ ou $220\\,\\mu\\text{F}$) **entretient le courant de base plus longtemps** avant que celui-ci ne s’annule. Cette durée est fixée par la **constante de temps** $\\tau = R \\times C$.',
        ar: 'الشكل H (ص ٥–٦): عند وضع مكثف كبير على القاعدة (مثل 100 µF أو 220 µF)، يستمر تيار القاعدة مدة أطول قبل أن ينقطع، وتتحدد المدة بالثابت الزمني τ = R × C.',
        en: '### The capacitor on the base (Diagram H)\nPlaced on the base (Diagram H, pp. 5–6), a large capacitor (e.g. $100\\,\\mu\\text{F}$ or $220\\,\\mu\\text{F}$) **sustains the base current longer** before it dies out. This duration is set by the **time constant** $\\tau = R \\times C$.',
      },
      {
        fr: '### Application : la minuterie de plafonnier\nDans l’« Extenseur d’éclairage voiture MkII » (p. 64), à la fermeture de la portière, un condensateur de $47\\,\\mu\\text{F}$ se charge lentement à travers $100\\,\\text{k}\\Omega$. Le plafonnier **reste allumé plusieurs secondes**, le temps que le passager s’installe.',
        ar: 'في «ممدّد إضاءة السيارة MkII» (ص ٦٤)، عندما يُغلق الباب يشحن مكثف 47 µF ببطء عبر مقاومة 100 kΩ، فيُبقي مصباح السقف مضيئاً بضع ثوانٍ ريثما يستقر الراكب.',
        en: '### Application: the courtesy-light timer\nIn the “Car Light Extender MkII” (p. 64), when the door closes, a $47\\,\\mu\\text{F}$ capacitor charges slowly through $100\\,\\text{k}\\Omega$. The dome light **stays on for several seconds** while the passenger settles in.',
      },
    ],
    formula: '$\\tau = R \\times C$',
    formulaVars: [
      { symbol: '$\\tau$', meaning: { fr: 'Constante de temps (charge à $\\approx 63\\,\\%$)', ar: 'الثابت الزمني للشحن', en: 'Time constant (charge to $\\approx 63\\,\\%$)' }, unit: '$\\text{s}$' },
      { symbol: '$R$', meaning: { fr: 'Résistance de charge / de base', ar: 'مقاومة الشحن', en: 'Charging / base resistor' }, unit: '$\\text{k}\\Omega$' },
      { symbol: '$C$', meaning: { fr: 'Capacité du condensateur', ar: 'سعة المكثف', en: 'Capacitor value' }, unit: '$\\mu\\text{F}$' },
    ],
    examples: [
      {
        id: 'cap-base',
        pageRef: 'p. 5–6 (Schéma H)',
        title: { fr: 'Condensateur sur la base', ar: 'مكثف على القاعدة (الشكل H)', en: 'Capacitor on the Base' },
        summary: {
          fr: 'Appuyez sur « Toucher » : la LED s’allume, puis s’éteint dès que $C$ est chargé. Cliquez sur « Décharger » pour réarmer le montage.',
          ar: 'المس السلكين — يضيء الـ LED ثم ينطفئ عند تمام شحن المكثف، واضغط «تفريغ» لإعادة التهيئة.',
          en: 'Press “Touch”: the LED lights, then goes out once $C$ is charged. Click “Discharge” to re-arm the circuit.',
        },
        howItWorks: {
          fr: '1. **État initial.** Le condensateur est vide : $0\\,\\text{V}$ à ses bornes.\n2. **Fermeture du contact.** Le courant de charge part du $+6\\,\\text{V}$, traverse $C$ et entre directement dans la base du premier BC547. Les deux transistors conduisent fortement et la LED s’allume.\n3. **Charge progressive.** À mesure que $C$ se charge vers $5{,}4\\,\\text{V}$, ce courant diminue jusqu’à zéro, et la LED s’éteint d’elle-même.\n\nLa durée d’allumage est fixée par $\\tau = R \\times C$.\n\n[Note pédagogique : le condensateur ne monte qu’à $5{,}4\\,\\text{V}$ et non $6\\,\\text{V}$, car la jonction base-émetteur en série prélève environ $0{,}6\\,\\text{V}$ : $6 - 0{,}6 = 5{,}4\\,\\text{V}$.]',
          ar: 'يبدأ المكثف فارغاً (0 V). وعند إغلاق التلامس يندفع تيار الشحن من +6 V عبر المكثف C مباشرة إلى قاعدة الترانزستور BC547 الأول، فيفتح الترانزستوران وتضيء الـ LED مدةً يحددها الثابت الزمني τ = R × C. وبعدها، كلما اقترب المكثف من الامتلاء نحو ~5.4 V يتناقص هذا التيار حتى الصفر وتنطفئ الـ LED من تلقاء نفسها.',
          en: '1. **Initial state.** The capacitor is empty: $0\\,\\text{V}$ across it.\n2. **Contact closed.** The charging current leaves $+6\\,\\text{V}$, passes through $C$ and flows straight into the base of the first BC547. Both transistors conduct hard and the LED lights.\n3. **Gradual charging.** As $C$ charges toward $5.4\\,\\text{V}$, this current falls to zero and the LED switches itself off.\n\nThe on-time is set by $\\tau = R \\times C$.\n\n[Teaching note: the capacitor only reaches $5.4\\,\\text{V}$, not $6\\,\\text{V}$, because the base-emitter junction in series takes about $0.6\\,\\text{V}$: $6 - 0.6 = 5.4\\,\\text{V}$.]',
        },
        components: ['2×BC547', 'Condensateur 10–470µF', '100k', '220R', 'LED', '6V'],
      },
      {
        id: 'courtesy-light',
        pageRef: 'p. 64',
        title: { fr: 'Extenseur d’éclairage voiture MkII', ar: 'مؤخّر إطفاء ضوء السيارة (ص ٦٤)', en: 'Car Light Extender MkII' },
        summary: {
          fr: 'À la fermeture de la porte, le BC557 et le BD679 maintiennent la lampe allumée le temps que le $47\\,\\mu\\text{F}$ se charge à travers $100\\,\\text{k}\\Omega$.',
          ar: 'عند إغلاق الباب يُبقي الثنائي BC557 + BD679 المصباح مضيئاً ريثما يشحن مكثف 47 µF عبر 100 kΩ.',
          en: 'When the door closes, the BC557 and BD679 keep the lamp on while the $47\\,\\mu\\text{F}$ charges through $100\\,\\text{k}\\Omega$.',
        },
        howItWorks: {
          fr: '### Portière ouverte\nLe contacteur relie la base à la masse : le condensateur de $47\\,\\mu\\text{F}$ se **vide d’un coup** et le plafonnier s’allume.\n\n### Portière refermée\n1. Le $47\\,\\mu\\text{F}$ se **recharge lentement** à travers $100\\,\\text{k}\\Omega$.\n2. Ce petit courant de charge suffit à commander le PNP **BC557**.\n3. Le BC557 pilote à son tour le transistor de puissance **BD679**.\n\nRésultat : le plafonnier $12\\,\\text{V}$ reste allumé **5 à 10 secondes**, puis baisse en douceur.',
          ar: 'عندما يكون الباب مفتوحاً يربط المفتاح القاعدة بالأرضي، فيتفرغ مكثف 47 µF فوراً ويضيء مصباح السقف. وعند إغلاق الباب يعود المكثف ليشحن ببطء عبر مقاومة 100 kΩ. ويكفي تيار الشحن الصغير هذا لقيادة الترانزستور PNP BC557، الذي يشغّل بدوره ترانزستور القدرة BD679، فيبقى مصباح 12 V مضيئاً بين ٥ و١٠ ثوانٍ قبل أن يخبو بهدوء.',
          en: '### Door open\nThe door switch ties the base to ground: the $47\\,\\mu\\text{F}$ capacitor **empties at once** and the dome light comes on.\n\n### Door closed\n1. The $47\\,\\mu\\text{F}$ **recharges slowly** through $100\\,\\text{k}\\Omega$.\n2. This small charging current is enough to drive the **BC557** PNP.\n3. The BC557 in turn drives the **BD679** power transistor.\n\nResult: the $12\\,\\text{V}$ dome light stays on for **5 to 10 seconds**, then fades smoothly.',
        },
        components: ['BC557', 'BD679', '47µF', '2×100k', '10k', 'Lampe 12V'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans le Schéma H (p. 6), on remplace le condensateur de $10\\,\\mu\\text{F}$ par un $220\\,\\mu\\text{F}$ déchargé, puis on touche les fils. Que se passe-t-il ?',
        ar: 'في الشكل H (ص ٦)، استبدلنا مكثف 10µF بآخر سعته 220µF فارغ ولمسنا السلكين. ماذا يحدث؟',
        en: 'In Diagram H (p. 6), the $10\\,\\mu\\text{F}$ capacitor is replaced by a discharged $220\\,\\mu\\text{F}$, and you touch the wires. What happens?',
      },
      options: [
        { fr: 'La LED reste allumée beaucoup plus longtemps avant de s’éteindre', ar: 'يبقى الـ LED مضيئاً مدة أطول بكثير قبل أن ينطفئ', en: 'The LED stays on much longer before going out' },
        { fr: 'La LED ne s’allume plus du tout', ar: 'لا يضيء الـ LED إطلاقاً', en: 'The LED no longer lights at all' },
        { fr: 'La LED reste allumée pour toujours', ar: 'يبقى مضيئاً إلى الأبد', en: 'The LED stays on forever' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**La LED reste allumée beaucoup plus longtemps.** Un condensateur **22 fois plus grand** stocke **22 fois plus de charge** pour une même tension ($Q = C \\times U$). Le courant de charge circule donc beaucoup plus longtemps dans la base avant de s’annuler.',
        ar: 'يخزّن المكثف الأكبر بـ ٢٢ مرة شحنةً أكبر بـ ٢٢ مرة عند الجهد نفسه، ولذلك يستمر تيار الشحن في القاعدة مدةً أطول بكثير (τ = R × C) قبل أن يتوقف.',
        en: '**The LED stays on much longer.** A capacitor **22 times larger** stores **22 times more charge** for the same voltage ($Q = C \\times U$). The charging current therefore flows into the base much longer before dying out.',
      },
    },
    teacherNote: {
      fr: '**Attention (p. 6).** Si l’on oublie de décharger le condensateur (par un bouton, ou par une **diode de décharge 1N4148** comme aux p. 41 et 64), le second contact ne produit **plus aucun flash** !',
      ar: 'تنبيه مهم (ص ٦): إذا نسيت تفريغ المكثف — عبر زر تفريغ أو دايود 1N4148 كما في ص ٤١ و٦٤ — فلن تُحدث اللمسة الثانية أي ومضة.',
      en: '**Warning (p. 6).** If you forget to discharge the capacitor (with a button, or with a **1N4148 discharge diode** as on pp. 41 and 64), the second touch produces **no flash at all**!',
    },
  },
  {
    id: 4,
    slug: 'darlington-8million',
    pageRef: 'pp. 24, 28, 29',
    title: {
      fr: '4. Cascade Darlington : un gain de 8 millions',
      ar: '٤. الترانزستورات المتتالية وتضخيم ٨ ملايين مرة',
      en: '4. Darlington Cascade: A Gain of 8 Million',
    },
    subtitle: {
      fr: 'Les gains en courant **se multiplient** d’un étage à l’autre',
      ar: 'معاملات التضخيم تُضرب ببعضها من مرحلة إلى أخرى',
      en: 'Current gains **multiply** from one stage to the next',
    },
    analogyTitle: {
      fr: 'Du « Second Simplest Circuit » au « 8 Million Gain » (p. 28–29)',
      ar: 'من «ثاني أبسط دارة» إلى «تضخيم ٨ ملايين» (ص ٢٨–٢٩)',
      en: 'From “Second Simplest Circuit” to “8 Million Gain” (pp. 28–29)',
    },
    analogyText: {
      fr: 'Au lieu d’utiliser un seul transistor ($\\beta = 200$), on **chaîne** les étages : l’émetteur de Q1 alimente directement la base de Q2, puis Q2 alimente Q3.\n\nChaque étage multiplie le courant par $200$ :\n\n- 2 étages : $200 \\times 200 = 40\\,000$ ;\n- 3 étages : $200^3 = 8\\,000\\,000$ !',
      ar: 'بدلاً من ترانزستور واحد (β = 200)، يغذّي باعث Q1 قاعدة Q2 مباشرة، ثم يغذّي Q2 قاعدة Q3. وهكذا يضرب كل طابق التيار في ٢٠٠: من 40,000 بطابقين إلى 8,000,000 بثلاثة طوابق!',
      en: 'Instead of using a single transistor ($\\beta = 200$), the stages are **chained**: Q1’s emitter feeds Q2’s base directly, then Q2 feeds Q3.\n\nEach stage multiplies the current by $200$:\n\n- 2 stages: $200 \\times 200 = 40\\,000$;\n- 3 stages: $200^3 = 8\\,000\\,000$!',
    },
    theory: [
      {
        fr: '### Deux transistors : la paire Darlington\nAvec 2 transistors (paire **Super-Alpha** ou **Darlington**, p. 28), un effleurement à peine perceptible suffit à saturer le transistor et à allumer la LED à pleine puissance.',
        ar: 'بترانزستورين — ما يُعرف بزوج دارلنغتون أو Super-Alpha (ص ٢٨) — تكفي لمسة خفيفة بالكاد تُحَسّ لإشباع الـ LED بالكامل.',
        en: '### Two transistors: the Darlington pair\nWith 2 transistors (**Super-Alpha** or **Darlington** pair, p. 28), a barely perceptible touch is enough to saturate the transistor and light the LED at full power.',
      },
      {
        fr: '### Trois transistors : un détecteur ultra-sensible\nAvec 3 transistors (p. 28–29), l’**impédance d’entrée** devient si énorme qu’une simple antenne (ou une piste de cuivre) détecte :\n\n- l’**électricité statique** de votre main à distance ;\n- le **ronflement à $50\\,\\text{Hz}$** des câbles secteur, à $2\\,\\text{cm}$, à travers le mur !',
        ar: 'ومع ٣ ترانزستورات (ص ٢٨–٢٩)، تصبح ممانعة الدخل هائلة لدرجة أن مساراً نحاسياً أو هوائياً بسيطاً يلتقط كهرباء يدك الساكنة عن بُعد، بل ويكشف طنين أسلاك الكهرباء 50 Hz خلف الجدار من مسافة 2 cm.',
        en: '### Three transistors: an ultra-sensitive detector\nWith 3 transistors (pp. 28–29), the **input impedance** becomes so huge that a simple antenna (or copper track) detects:\n\n- the **static electricity** of your hand at a distance;\n- the **$50\\,\\text{Hz}$ hum** of mains cables, $2\\,\\text{cm}$ away, through the wall!',
      },
    ],
    formula: '$\\beta_{total} = \\beta_1 \\times \\beta_2 \\times \\beta_3$',
    formulaVars: [
      { symbol: '$n = 1$', meaning: { fr: '1 transistor (simple)', ar: 'ترانزستور واحد', en: '1 transistor (single)' }, unit: '$\\beta = 200$' },
      { symbol: '$n = 2$', meaning: { fr: 'Paire Darlington', ar: 'زوج دارلنغتون', en: 'Darlington pair' }, unit: '$\\beta = 40\\,000$' },
      { symbol: '$n = 3$', meaning: { fr: '« 8 Million Gain » (p. 28)', ar: 'كسب ٨ ملايين (ص ٢٨)', en: '“8 Million Gain” (p. 28)' }, unit: '$\\beta = 8\\,000\\,000$' },
    ],
    examples: [
      {
        id: 'darlington-stages',
        pageRef: 'p. 28',
        title: { fr: 'Cascade à 1, 2 ou 3 étages', ar: 'تضخيم متدرج بـ ١ أو ٢ أو ٣ ترانزستورات', en: '1-, 2- or 3-Stage Cascade' },
        summary: {
          fr: 'Ajoutez Q2 et Q3 sur la platine et observez le courant de chaque étage, ainsi que le seuil d’entrée $n \\times 0{,}6\\,\\text{V}$.',
          ar: 'أضف Q2 وQ3 على اللوحة وراقب تيار كل مرحلة، مع ارتفاع عتبة الدخل بمقدار n × 0.6 V.',
          en: 'Add Q2 and Q3 on the board and watch each stage’s current, as well as the input threshold $n \\times 0.6\\,\\text{V}$.',
        },
        howItWorks: {
          fr: '### Architecture\nChaque transistor envoie son **courant d’émetteur** directement dans la **base du suivant**, tandis que tous les collecteurs sont reliés ensemble vers la LED.\n\n### Conséquence sur le seuil d’allumage\nLe seuil monte de $0{,}6\\,\\text{V}$ à chaque étage ajouté :\n\n- 1 étage : $0{,}6\\,\\text{V}$, gain $200$ ;\n- 2 étages : $1{,}2\\,\\text{V}$, gain $40\\,000$ ;\n- 3 étages : $1{,}8\\,\\text{V}$, gain $8\\,000\\,000$.\n\nEnfin, la résistance de $1\\,\\text{M}\\Omega$ empêche que des **parasites** ne déclenchent Q1 par erreur.',
          ar: 'يرسل كل ترانزستور تيار باعثه مباشرة إلى قاعدة الترانزستور التالي، بينما تجتمع المجمّعات كلها نحو الـ LED. ولذلك ترتفع عتبة التشغيل بمقدار 0.6 V مع كل طابق: 0.6 V لطابق واحد (كسب 200)، و1.2 V لطابقين (كسب 40,000)، و1.8 V لثلاثة طوابق (كسب 8,000,000). وأخيراً تمنع مقاومة 1 MΩ أي تشويش كهربائي عابر من تشغيل Q1 عن طريق الخطأ.',
          en: '### Architecture\nEach transistor sends its **emitter current** straight into the **base of the next**, while all collectors are tied together to the LED.\n\n### Effect on the turn-on threshold\nThe threshold rises by $0.6\\,\\text{V}$ for each added stage:\n\n- 1 stage: $0.6\\,\\text{V}$, gain $200$;\n- 2 stages: $1.2\\,\\text{V}$, gain $40\\,000$;\n- 3 stages: $1.8\\,\\text{V}$, gain $8\\,000\\,000$.\n\nFinally, the $1\\,\\text{M}\\Omega$ resistor prevents **noise** from falsely triggering Q1.',
        },
        components: ['1 à 3×BC547', '1M', '100k', '220R', 'LED', '6V'],
      },
      {
        id: 'second-simplest',
        pageRef: 'p. 28',
        title: { fr: 'Second Simplest (paire Darlington ×40k)', ar: 'ثاني أبسط دارة (زوج دارلنغتون ×40k)', en: 'Second Simplest (Darlington Pair ×40k)' },
        summary: {
          fr: 'Deux BC547 câblés en paire Super-Alpha : $\\beta = 200 \\times 200 = 40\\,000$. Le plus léger effleurement suffit à allumer la LED.',
          ar: 'ترانزستورا BC547 في زوج Super-Alpha — معامل التضخيم β = 200 × 200 = 40,000، وأخفّ لمسة تكفي لإضاءة الـ LED.',
          en: 'Two BC547s wired as a Super-Alpha pair: $\\beta = 200 \\times 200 = 40\\,000$. The lightest touch is enough to light the LED.',
        },
        howItWorks: {
          fr: '1. **Entrée.** Un courant infime (à peine $0{,}5\\,\\mu\\text{A}$) entre dans la base de Q1.\n2. **Premier étage.** Il ressort **200 fois plus grand** par l’émetteur de Q1 ($100\\,\\mu\\text{A}$) et entre dans la base de Q2.\n3. **Second étage.** Q2 l’amplifie encore 200 fois et envoie environ $20\\,\\text{mA}$ dans la LED (courant limité par la $220\\,\\Omega$).\n\nLa résistance de $100\\,\\text{k}\\Omega$ **protège la base** si les fils d’entrée se touchent franchement.',
          ar: 'تيار بالغ الضآلة لا يتجاوز 0.5 µA يدخل قاعدة Q1، فيضخّمه ٢٠٠ مرة ليخرج 100 µA من باعثه مباشرة إلى قاعدة Q2. ثم يضاعفه Q2 بدوره ٢٠٠ مرة أخرى ليدفع نحو ~20 mA (محدودة بمقاومة 220 Ω) عبر الـ LED. أما مقاومة 100 kΩ فتحمي القاعدة إذا تلامس سلكا الدخل مباشرة.',
          en: '1. **Input.** A tiny current (barely $0.5\\,\\mu\\text{A}$) enters Q1’s base.\n2. **First stage.** It comes out **200 times larger** through Q1’s emitter ($100\\,\\mu\\text{A}$) and enters Q2’s base.\n3. **Second stage.** Q2 amplifies it another 200 times and sends about $20\\,\\text{mA}$ into the LED (limited by the $220\\,\\Omega$).\n\nThe $100\\,\\text{k}\\Omega$ resistor **protects the base** if the input wires touch directly.',
        },
        components: ['2×BC547', '100k', '220R', 'LED', '6V'],
      },
      {
        id: 'eight-million',
        pageRef: 'p. 28',
        title: { fr: '8 Million Gain (détecteur d’électricité statique)', ar: 'تضخيم ٨ ملايين (كاشف الكهرباء الساكنة)', en: '8 Million Gain (Static Detector)' },
        summary: {
          fr: 'Trois BC547 en cascade ($200^3 = 8\\,000\\,000$) : le montage détecte l’électricité statique d’une main ou d’une règle en plastique à plusieurs centimètres.',
          ar: 'ثلاثة ترانزستورات BC547 متتالية (200³ = 8,000,000) تكشف الشحنة الساكنة ليد أو مسطرة بلاستيكية من مسافة سنتيمترات.',
          en: 'Three BC547s in cascade ($200^3 = 8\\,000\\,000$): the circuit detects static from a hand or a plastic ruler several centimetres away.',
        },
        howItWorks: {
          fr: 'Grâce aux trois étages en cascade, **quelques nanoampères** ($10^{-9}\\,\\text{A}$) sur la piste-antenne suffisent :\n\n1. le champ électrostatique d’une main ou d’une règle frottée met Q1 en conduction ;\n2. Q2 amplifie ce courant ;\n3. Q3 allume la LED à pleine puissance.\n\nLe circuit agit ainsi comme un **détecteur sans contact**.',
          ar: 'بفضل المراحل الثلاث المتعاقبة، تكفي بضعة نانوأمبيرات (10⁻⁹ A) على مسار الهوائي. فالمجال الكهروستاتيكي ليدك أو لمسطرة مدلوكة يحرّك Q1 أولاً، ثم يضخّمه Q2، وأخيراً يشغّل Q3 الـ LED بكامل طاقته ليعمل المدار ككاشف شحنة دون لمس.',
          en: 'Thanks to the three cascaded stages, **a few nanoamps** ($10^{-9}\\,\\text{A}$) on the antenna track are enough:\n\n1. the electrostatic field of a hand or a rubbed ruler turns Q1 on;\n2. Q2 amplifies this current;\n3. Q3 lights the LED at full power.\n\nThe circuit thus acts as a **contactless detector**.',
        },
        components: ['3×BC547', '1M', '100k', '220R', 'LED', '6V'],
      },
      {
        id: 'mains-hum',
        pageRef: 'p. 29',
        title: { fr: 'Détecteur de câbles secteur 50 Hz', ar: 'كاشف أسلاك الكهرباء 50Hz', en: 'Mains Cable Detector 50 Hz' },
        summary: {
          fr: 'Approchez l’antenne du circuit imprimé d’un câble secteur sous tension (**sans le dénuder !**) : dès $2$ à $5\\,\\text{cm}$, les 3 étages captent le ronflement à $50\\,\\text{Hz}$ et activent le buzzer piézo.',
          ar: 'قرّب هوائي اللوحة من سلك كهرباء منزلي دون كشفه — على بُعد 2–5 cm تلتقط المراحل الثلاث طنين 50 Hz وتشغّل الصفارة.',
          en: 'Bring the PCB antenna near a live mains cable (**without stripping it!**): from $2$ to $5\\,\\text{cm}$, the 3 stages pick up the $50\\,\\text{Hz}$ hum and trigger the piezo buzzer.',
        },
        howItWorks: {
          fr: '### Le phénomène physique\nUn fil sous tension ($230\\,\\text{V}$ / $50\\,\\text{Hz}$) crée autour de lui un **champ électrique alternatif**, qui traverse le plâtre ou la gaine isolante.\n\n### La détection\nCe champ induit de minuscules impulsions sur l’antenne reliée à Q1. À chaque **demi-alternance positive**, les trois transistors conduisent en cascade : la LED et le buzzer piézo vibrent à $50\\,\\text{Hz}$ et indiquent précisément le trajet du fil.',
          ar: 'يشعّ أي سلك موصول بالكهرباء (230 V / 50 Hz) مجالاً كهربائياً متردداً حوله حتى عبر الجص أو الغلاف العازل. يرسل هذا المجال نبضات ضئيلة إلى هوائي Q1، وفي كل نصف موجة موجبة تنفتح المراحل الثلاث بالتتابع، فتهتز الـ LED وطنان البيزو بتردد 50 Hz لتدلّك بدقة على مسار السلك المخفي.',
          en: '### The physics\nA live wire ($230\\,\\text{V}$ / $50\\,\\text{Hz}$) creates an **alternating electric field** around it, which passes through plaster or insulation.\n\n### Detection\nThis field induces tiny pulses on the antenna connected to Q1. On every **positive half-cycle**, the three transistors conduct in cascade: the LED and piezo buzzer pulse at $50\\,\\text{Hz}$ and pinpoint where the wire runs.',
        },
        components: ['3×BC547', '1M', '100k', '220R', 'Piezo + LED', 'Antenne PCB'],
      },
    ],
    prediction: {
      question: {
        fr: 'En associant deux transistors de gain $\\beta = 200$ en Darlington, le gain total vaut-il $400$ (addition) ou $40\\,000$ (multiplication) ?',
        ar: 'عند ربط ترانزستورين بتضخيم β = 200 في دارة دارلنغتون، هل يصبح التضخيم الكلي 400 أم 40 000؟',
        en: 'When two transistors with gain $\\beta = 200$ are combined as a Darlington pair, is the total gain $400$ (addition) or $40\\,000$ (multiplication)?',
      },
      options: [
        { fr: '$400$ $(200 + 200)$', ar: '400 (نجمع التضخيمين)', en: '$400$ $(200 + 200)$' },
        { fr: '$40\\,000$ $(200 \\times 200)$', ar: '40 000 (نضرب التضخيمين)', en: '$40\\,000$ $(200 \\times 200)$' },
        { fr: '$200$ (le second n’amplifie pas)', ar: '200 (الثاني لا يضخّم)', en: '$200$ (the second one does not amplify)' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : $40\\,000$.** Tout le courant de sortie du premier transistor ($200 \\times I_B$) devient le **courant d’entrée** du second, qui le multiplie à nouveau par $200$ : $200 \\times 200 = 40\\,000$. Les gains **se multiplient**, ils ne s’additionnent pas.',
        ar: 'تيار الخرج من الترانزستور الأول (200 × I_B) يدخل بأكمله إلى قاعدة الثاني، فيضخّمه بدوره ٢٠٠ مرة أخرى: 200 × 200 = 40,000.',
        en: '**Answer: $40\\,000$.** The entire output current of the first transistor ($200 \\times I_B$) becomes the **input current** of the second, which multiplies it by $200$ again: $200 \\times 200 = 40\\,000$. Gains **multiply**; they do not add.',
      },
    },
    teacherNote: {
      fr: '**Précision importante.** Chaque jonction base-émetteur placée en série demande environ $0{,}6\\,\\text{V}$. Il faut donc au moins $1{,}2\\,\\text{V}$ pour 2 étages et $1{,}8\\,\\text{V}$ pour 3 étages :\n$$I_B = \\dfrac{V_{CC} - n \\cdot 0{,}6}{R_f}$$',
      ar: 'ملاحظة مهمة: تتطلب كل وصلة قاعدة-باعث على التوالي نحو 0.6 V، لذلك تحتاج الدارة إلى 1.2 V على الأقل لطابقين و1.8 V لثلاثة طوابق (I_B = (V_CC − n·0.6) / R_f).',
      en: '**Important detail.** Each base-emitter junction in series needs about $0.6\\,\\text{V}$. You therefore need at least $1.2\\,\\text{V}$ for 2 stages and $1.8\\,\\text{V}$ for 3 stages:\n$$I_B = \\dfrac{V_{CC} - n \\cdot 0.6}{R_f}$$',
    },
  },
  {
    id: 5,
    slug: 'switches-sensors',
    pageRef: 'pp. 50–54, 71, 99, 120',
    title: {
      fr: '5. Interrupteurs, verrouillage et capteurs réels',
      ar: '٥. المفاتيح الذكية، التثبيت بالذاكرة والحساسات',
      en: '5. Switches, Latching & Real-World Sensors',
    },
    subtitle: {
      fr: 'Applications concrètes du livre : interrupteur tactile ON/OFF, LDR, trigger de Schmitt et détecteur de claquement',
      ar: 'تطبيقات عملية من الكتاب: مفتاح اللمس ON/OFF، الحساس الضوئي LDR، قادح شميت والتصفيق',
      en: 'Practical circuits from the book: ON/OFF touch switch, LDR, Schmitt trigger and clap switch',
    },
    analogyTitle: {
      fr: 'De la commande progressive à la décision logique tout-ou-rien',
      ar: 'من التضخيم التناسبي إلى القرار المنطقي (تشغيل / إطفاء)',
      en: 'From Gradual Control to All-or-Nothing Logic',
    },
    analogyText: {
      fr: 'En ajoutant une **boucle de rétroaction** (comme la résistance de $4{,}7\\,\\text{M}\\Omega$ de la p. 50) ou un **trigger de Schmitt** (p. 120), le transistor acquiert une forme de **mémoire** : il bascule franchement et **reste verrouillé** même après la disparition du signal de commande.',
      ar: 'بإضافة حلقة تغذية راجعة — مثل مقاومة 4M7 (ص ٥٠) — أو استخدام قادح شميت (ص ١٢٠)، يكتسب الترانزستور ذاكرة حقيقية: ينقلب بسرعة وحسم، ويبقى مقفلاً على حالته حتى بعد زوال الإشارة.',
      en: 'By adding a **feedback loop** (like the $4.7\\,\\text{M}\\Omega$ resistor on p. 50) or a **Schmitt trigger** (p. 120), the transistor gains a form of **memory**: it switches cleanly and **stays latched** even after the control signal disappears.',
    },
    theory: [
      {
        fr: '### Interrupteur tactile à verrouillage (p. 50)\n1. **Toucher ON** déclenche la paire de BC547, qui met en conduction le BC557.\n2. La sortie renvoie aussitôt un petit courant vers la base d’entrée par la résistance de $4{,}7\\,\\text{M}\\Omega$ : la lampe **reste allumée** toute seule.\n3. **Toucher OFF** ramène l’entrée à la masse grâce à un autre BC547 et coupe l’ensemble.',
        ar: 'مفتاح اللمس المُثبَّت (ص ٥٠): لمس لوح ON يشغّل زوج BC547 الذي يفتح بدوره BC557. وفوراً يعيد الخرج تياراً صغيراً إلى القاعدة عبر مقاومة 4M7 ليُبقي المصباح مضيئاً بعد رفع إصبعك. وعند لمس لوح OFF يسحب ترانزستور BC547 آخر المدخل نحو الأرضي ويُطفئ الدارة كاملة.',
        en: '### Latching touch switch (p. 50)\n1. **Touching ON** triggers the BC547 pair, which turns on the BC557.\n2. The output immediately feeds a small current back to the input base through the $4.7\\,\\text{M}\\Omega$ resistor: the lamp **stays on** by itself.\n3. **Touching OFF** pulls the input to ground through another BC547 and shuts everything off.',
      },
      {
        fr: '### Veilleuse à LDR et trigger de Schmitt (p. 71 et 120)\nLa photorésistance **ORP12** conduit bien en plein jour et présente une forte résistance dans l’obscurité : elle peut donc commander un relais ou une LED. Le **trigger de Schmitt** supprime tout clignotement gênant pendant la transition jour/nuit.',
        ar: 'المصباح الليلي بالـ LDR وقادح شميت (ص ٧١ و١٢٠): تمرّر المقاومة الضوئية ORP12 التيار بسهولة في النهار وتقاومه بشدة في الظلام لتشغيل مرحّل أو LED. ويضيف قادح شميت عتبتين متباعدتين حتى لا يرتعش المصباح عند الغسق.',
        en: '### LDR night light and Schmitt trigger (pp. 71 and 120)\nThe **ORP12** photoresistor conducts well in daylight and has a high resistance in the dark, so it can drive a relay or an LED. The **Schmitt trigger** removes any annoying flicker during the day/night transition.',
      },
    ],
    formula: '$I_B = \\dfrac{V_{in} - V_{BE}}{R_B}$',
    formulaVars: [
      { symbol: '$4{,}7\\,\\text{M}\\Omega$ (4M7)', meaning: { fr: 'Boucle de maintien (Touch Switch, p. 50)', ar: 'مقاومة التثبيت الراجعة (ص ٥٠)', en: 'Holding loop (Touch Switch, p. 50)' }, unit: '$\\text{M}\\Omega$' },
      { symbol: 'ORP12', meaning: { fr: 'Photorésistance LDR (p. 71)', ar: 'مقاومة ضوئية LDR (ص ٧١)', en: 'LDR photoresistor (p. 71)' }, unit: '$\\text{k}\\Omega$' },
    ],
    examples: [
      {
        id: 'touch-latch',
        pageRef: 'p. 50–51',
        title: { fr: 'Touch Switch ON/OFF (verrouillage 4M7)', ar: 'مفتاح اللمس ON/OFF بالتثبيت (ص ٥٠)', en: 'ON/OFF Touch Switch (4M7 latch)' },
        summary: {
          fr: 'Testez les vraies pastilles ON et OFF de la page 50 : une simple impulsion sur ON **verrouille** la lampe grâce à la $4{,}7\\,\\text{M}\\Omega$, et OFF la coupe.',
          ar: 'جرّب لوحي ON وOFF من صفحة ٥٠ — لمسة خفيفة على ON تُقفل المصباح في وضع التشغيل بفضل 4M7، ولمسة على OFF تفصله تماماً.',
          en: 'Try the real ON and OFF pads from page 50: a single tap on ON **latches** the lamp through the $4.7\\,\\text{M}\\Omega$, and OFF turns it off.',
        },
        howItWorks: {
          fr: '### Mise en marche (ON)\n1. Un effleurement sur ON injecte quelques $\\mu\\text{A}$ dans le **Darlington** (2 × BC547).\n2. Le Darlington abaisse la base du PNP BC557, qui se met à conduire.\n\n### Verrouillage\nDès que la sortie monte à $+6\\,\\text{V}$, la résistance de $4{,}7\\,\\text{M}\\Omega$ renvoie environ $1\\,\\mu\\text{A}$ vers la base d’entrée : le montage **reste verrouillé tout seul**.\n\n### Arrêt (OFF)\nToucher OFF met en conduction le 3ᵉ BC547, qui force l’entrée à $0\\,\\text{V}$, **casse la boucle** et éteint la lampe.',
          ar: 'لمسة خفيفة على لوح ON تدخل بضعة ميكروأمبيرات إلى زوج دارلنغتون (2×BC547)، الذي يخفض جهد قاعدة PNP BC557 فيشغّله. وفور صعود خرجه إلى +6 V، تعيد مقاومة 4.7 MΩ نحو ~1 µA إلى قاعدة الدخل، فتظل الدارة مقفلة على التشغيل من تلقاء نفسها. وعند لمس لوح OFF يفتح BC547 الثالث ليسحب المدخل إلى 0 V، فتنكسر الحلقة وينطفئ المصباح.',
          en: '### Switching on (ON)\n1. A tap on ON injects a few $\\mu\\text{A}$ into the **Darlington** (2 × BC547).\n2. The Darlington pulls down the base of the BC557 PNP, which starts conducting.\n\n### Latching\nAs soon as the output rises to $+6\\,\\text{V}$, the $4.7\\,\\text{M}\\Omega$ resistor feeds about $1\\,\\mu\\text{A}$ back to the input base: the circuit **holds itself on**.\n\n### Switching off (OFF)\nTouching OFF turns on the 3rd BC547, which forces the input to $0\\,\\text{V}$, **breaks the loop** and switches the lamp off.',
        },
        components: ['3×BC547', 'BC557', '4M7', '470k', '4k7', '10k', '6V'],
      },
      {
        id: 'night-light',
        pageRef: 'p. 71',
        title: { fr: 'Veilleuse automatique (LDR + relais)', ar: 'مصباح الليل التلقائي (LDR + مرحّل)', en: 'Automatic Night Light (LDR + Relay)' },
        summary: {
          fr: 'Une photorésistance ORP12 pilote une paire BC557 + BC547 qui enclenche un relais $12\\,\\text{V}$ (protégé par la diode D1) dès que la lumière descend sous le seuil réglé.',
          ar: 'تتحكم المقاومة الضوئية ORP12 في ثنائي BC557 + BC547 لتشغيل مرحّل 12 V (محمي بالدايود D1) ما إن يهبط الضوء تحت العتبة المضبوطة.',
          en: 'An ORP12 photoresistor drives a BC557 + BC547 pair that pulls in a $12\\,\\text{V}$ relay (protected by diode D1) as soon as the light falls below the set threshold.',
        },
        howItWorks: {
          fr: '### Le capteur : un pont diviseur\nLa LDR ORP12 et le potentiomètre de $1\\,\\text{M}\\Omega$ forment un **pont diviseur de tension** appliqué à la base du BC557.\n\n### En plein jour\nLa LDR a une **faible résistance** (environ $1\\,\\text{k}\\Omega$) et tire la base près de $+12\\,\\text{V}$ : le BC557 reste bloqué et le relais au repos.\n\n### À la tombée de la nuit\n1. La résistance de la LDR dépasse $100\\,\\text{k}\\Omega$.\n2. La base du BC557 descend sous $+11{,}4\\,\\text{V}$ : le BC557 conduit.\n3. Il sature le BC547, qui enclenche le relais $12\\,\\text{V}$ (protégé par la diode D1).\n\n[Note pédagogique : le seuil de $11{,}4\\,\\text{V}$ correspond à $12 - 0{,}6\\,\\text{V}$ : un PNP dont l’émetteur est au $+12\\,\\text{V}$ conduit dès que sa base descend de $0{,}6\\,\\text{V}$ sous l’émetteur.]',
          ar: 'تشكّل المقاومة الضوئية ORP12 مع المقاومة الضبطية 1 MΩ مقسّم جهد على قاعدة BC557. في ضوء النهار تكون مقاومة الـ LDR منخفضة (~1 kΩ)، فتسحب القاعدة قرب +12 V ويبقى BC557 مقفلاً والمرحّل في وضع السكون. وعند حلول الظلام تتجاوز مقاومة الـ LDR قيمة 100 kΩ، فيهبط جهد القاعدة دون +11.4 V، فيفتح BC557 ويشبع BC547 ليعمل مرحّل 12 V (المحمي بالدايود D1).',
          en: '### The sensor: a voltage divider\nThe ORP12 LDR and the $1\\,\\text{M}\\Omega$ potentiometer form a **voltage divider** applied to the BC557 base.\n\n### In daylight\nThe LDR has a **low resistance** (about $1\\,\\text{k}\\Omega$) and pulls the base close to $+12\\,\\text{V}$: the BC557 stays off and the relay rests.\n\n### At nightfall\n1. The LDR resistance rises above $100\\,\\text{k}\\Omega$.\n2. The BC557 base drops below $+11.4\\,\\text{V}$: the BC557 conducts.\n3. It saturates the BC547, which pulls in the $12\\,\\text{V}$ relay (protected by diode D1).\n\n[Teaching note: the $11.4\\,\\text{V}$ threshold equals $12 - 0.6\\,\\text{V}$: a PNP whose emitter sits at $+12\\,\\text{V}$ conducts as soon as its base drops $0.6\\,\\text{V}$ below the emitter.]',
        },
        components: ['LDR ORP12', 'BC557', 'BC547', '1M', '10k', 'Relais 12V'],
      },
      {
        id: 'dark-schmitt',
        pageRef: 'p. 120',
        title: { fr: 'Trigger de Schmitt (hystérésis sur LDR)', ar: 'قادح شميت بالهسترة (ص ١٢٠)', en: 'Schmitt Trigger (LDR Hysteresis)' },
        summary: {
          fr: 'Trois BC547 avec une résistance d’émetteur commune : sous le seuil bas ($30\\,\\%$ de lumière), la LED s’allume franchement ; il faut remonter à $55\\,\\%$ pour l’éteindre.',
          ar: 'ثلاثة ترانزستورات BC547 بمقاومة باعث مشتركة — تحت عتبة 30% يضيء الـ LED بحسم، ولا ينطفئ حتى يعود الضوء إلى 55%.',
          en: 'Three BC547s with a shared emitter resistor: below the low threshold ($30\\,\\%$ light) the LED turns firmly on; light must climb back to $55\\,\\%$ to turn it off.',
        },
        howItWorks: {
          fr: '### Une bascule à deux seuils\nDeux BC547 partagent **la même résistance d’émetteur**, ce qui crée une bascule à deux seuils distincts : c’est l’**hystérésis**.\n\n### Le basculement\nAu crépuscule, dès que Q1 commence à se bloquer, Q2 prend immédiatement le relais et **décale la tension de l’émetteur commun**. Ce décalage verrouille le basculement :\n\n- la LED s’allume franchement **sous $30\\,\\%$** de lumière ;\n- elle ne s’éteint qu’**au-dessus de $55\\,\\%$** ;\n- entre les deux, l’état est conservé : la LED ne clignote jamais.',
          ar: 'يشترك ترانزستورا BC547 في مقاومة الباعث نفسها لصنع قلاب بعتبتين (هسترة). وعند الغسق، ما إن يبدأ Q1 بالانقطاع حتى يتولى Q2 القيادة فوراً ويغيّر جهد الباعث المشترك. هذا الانزياح الطفيف يثبّت الانقلاب: تشتعل الـ LED بوضوح تحت 30% إضاءة، ولا تنطفئ إلا إذا ارتفع الضوء مجدداً إلى 55%، دون أي وميض مزعج.',
          en: '### A two-threshold switch\nTwo BC547s share **the same emitter resistor**, which creates a switch with two distinct thresholds: this is **hysteresis**.\n\n### The switching action\nAt dusk, as soon as Q1 begins to turn off, Q2 immediately takes over and **shifts the shared emitter voltage**. This shift locks the transition:\n\n- the LED turns firmly on **below $30\\,\\%$** light;\n- it only turns off **above $55\\,\\%$**;\n- in between, the state is held: the LED never flickers.',
        },
        components: ['LDR ORP12', '3×BC547', '22k', '4k7', '330R', '6V'],
      },
      {
        id: 'clap-sound',
        pageRef: 'p. 54 & p. 99',
        title: { fr: 'Détecteur sonore (Clap Switch)', ar: 'مفتاح التصفيق والصوت (ص ٥٤ و٩٩)', en: 'Sound Detector (Clap Switch)' },
        summary: {
          fr: 'Un micro électret amplifié « pompe » des charges à travers une 1N4148 vers un condensateur de $10\\,\\mu\\text{F}$ (ou $100\\,\\mu\\text{F}$) : frappez dans vos mains pour allumer la LED temporairement !',
          ar: 'يضخ الميكروفون المكبَّر الشحنات عبر دايود 1N4148 إلى مكثف 10 µF (أو 100 µF) — صفّق بيديك ليضيء الـ LED مؤقتاً.',
          en: 'An amplified electret mic “pumps” charge through a 1N4148 into a $10\\,\\mu\\text{F}$ (or $100\\,\\mu\\text{F}$) capacitor: clap your hands to light the LED for a while!',
        },
        howItWorks: {
          fr: '1. **Captation.** Le micro électret transforme le claquement de mains en un très faible **signal alternatif**.\n2. **Amplification.** Ce signal est transmis à Q1 par le condensateur de $100\\,\\text{nF}$, puis amplifié.\n3. **Redressement.** La diode 1N4148 ne laisse passer que les **crêtes positives** : elle charge très vite le condensateur de $10\\,\\mu\\text{F}$ et l’empêche de se vider en sens inverse.\n4. **Temporisation.** Cette charge maintient Q2 passant : la LED reste allumée quelques secondes, le temps que le $10\\,\\mu\\text{F}$ se décharge lentement.',
          ar: 'يحوّل ميكروفون الإلكتريت صوت التصفيق إلى إشارة مترددة ضئيلة يضخّمها Q1 عبر مكثف 100 nF. بعد ذلك يمرّر دايود 1N4148 القمم الموجبة فقط ليشحن مكثف 10 µF بسرعة كبيرة ويمنع تفريغه بالاتجاه المعاكس. وتُبقي هذه الشحنة الترانزستور Q2 موصِّلاً والـ LED مضيئة بضع ثوانٍ ريثما يتفرغ المكثف ببطء.',
          en: '1. **Pick-up.** The electret mic turns the hand clap into a very small **AC signal**.\n2. **Amplification.** This signal is coupled to Q1 through the $100\\,\\text{nF}$ capacitor, then amplified.\n3. **Rectification.** The 1N4148 diode passes only the **positive peaks**: it charges the $10\\,\\mu\\text{F}$ capacitor very quickly and prevents it from discharging backwards.\n4. **Timing.** This charge keeps Q2 on: the LED stays lit for a few seconds while the $10\\,\\mu\\text{F}$ slowly discharges.',
        },
        components: ['Micro Électret', '2×BC547', '1N4148', '10u', '100n', '6V'],
      },
      {
        id: 'motor-relay',
        pageRef: 'p. 43',
        title: { fr: 'Commande de moteur et de relais avec diode D1', ar: 'تشغيل محرك أو مرحّل مع دايود الحماية', en: 'Motor & Relay Driver with Diode D1' },
        summary: {
          fr: 'Un BC338 ($800\\,\\text{mA}$) pilote un moteur ou un relais $12\\,\\text{V}$. Remarquez la diode 1N4148 placée en parallèle sur la bobine : elle absorbe les pics de surtension à la coupure.',
          ar: 'يقود BC338 (حتى 800 mA) محركاً أو مرحّلاً 12 V — لاحظ دايود 1N4148 على التوازي مع الملف لامتصاص قمم الجهد العالية لحظة الفصل.',
          en: 'A BC338 ($800\\,\\text{mA}$) drives a $12\\,\\text{V}$ motor or relay. Note the 1N4148 diode across the coil: it absorbs voltage spikes at switch-off.',
        },
        howItWorks: {
          fr: '### Commande\nLa résistance de $10\\,\\text{k}\\Omega$ fournit assez de courant de base pour **saturer** le transistor de puissance BC338 ($800\\,\\text{mA}$ max), qui relie le moteur ou le relais à la masse.\n\n### Protection à la coupure\nAu moment où le transistor se bloque, la bobine s’oppose à la variation de courant et crée une **forte surtension** sur le collecteur :\n$$V = -L\\,\\dfrac{dI}{dt}$$\nLa **diode de roue libre** D1 (1N4148), placée aux bornes de la bobine, dérive aussitôt ce pic vers le $+12\\,\\text{V}$ et protège le BC338.',
          ar: 'تؤمّن مقاومة 10 kΩ تيار قاعدة كافياً لفتح ترانزستور القدرة BC338 (حدّه الأقصى 800 mA) بالكامل وربط المحرك أو المرحّل بالأرضي. وعند الفصل المفاجئ، يردّ الملف بتوليد طفرة جهد قوية على المجمّع (V = −L·dI/dt). وهنا يتدخل دايود الحماية D1 (1N4148) الموضوع على الملف ليحوّل هذه الطفرة فوراً نحو خط +12 V ويحمي BC338.',
          en: '### Drive\nThe $10\\,\\text{k}\\Omega$ resistor supplies enough base current to **saturate** the BC338 power transistor ($800\\,\\text{mA}$ max), which connects the motor or relay to ground.\n\n### Protection at switch-off\nWhen the transistor turns off, the coil opposes the change in current and creates a **large voltage spike** on the collector:\n$$V = -L\\,\\dfrac{dI}{dt}$$\nThe **flyback diode** D1 (1N4148), placed across the coil, immediately diverts this spike to $+12\\,\\text{V}$ and protects the BC338.',
        },
        components: ['BC338', 'Relais / Moteur', '1N4148', '10k', '12V'],
      },
      {
        id: 'motor-pwm',
        pageRef: 'p. 62',
        title: { fr: 'Variateur de vitesse de moteur (MLI 3 V)', ar: 'متحكّم سرعة المحرك بالنبضات (ص ٦٢)', en: 'Motor Speed Controller (3 V PWM)' },
        summary: {
          fr: 'Une paire BC557 + BC338 envoie des impulsions à pleine puissance au moteur $3\\,\\text{V}$ : il garde un fort couple de démarrage, même à basse vitesse.',
          ar: 'ثنائي BC557 + BC338 يرسل نبضات بكامل القوة إلى محرك 3 V ليحتفظ بعزم دوران قوي عند الإقلاع حتى في السرعات البطيئة.',
          en: 'A BC557 + BC338 pair sends full-power pulses to the $3\\,\\text{V}$ motor: it keeps strong starting torque even at low speed.',
        },
        howItWorks: {
          fr: '### Pourquoi ne pas utiliser une simple résistance ?\nFreiner le courant avec une résistance réduit aussi la tension disponible : à basse vitesse, le moteur **cale**.\n\n### La solution : la modulation de largeur d’impulsion (MLI / PWM)\nLa paire BC557 + BC338 et le condensateur de $100\\,\\mu\\text{F}$ produisent des **impulsions** :\n\n- chaque impulsion applique la **totalité des $3\\,\\text{V}$** disponibles pour lancer le rotor ;\n- puis le courant est brièvement coupé.\n\nEn réglant la **durée des impulsions**, on ajuste la vitesse en douceur tout en conservant un **couple élevé**.',
          ar: 'بدلاً من خنق التيار بمقاومة قد تُوقف المحرك عند السرعات البطيئة، يولّد الثنائي BC557 + BC338 مع المكثف 100 µF نبضات PWM. كل نبضة تعطي المحرك كامل جهد 3 V ليتغلب على الاحتكاك ويدور بسهولة، ثم تنقطع لحظة. وبضبط مدة هذه النبضات نتحكم في السرعة بسلاسة مع بقاء العزم مرتفعاً.',
          en: '### Why not just use a resistor?\nLimiting the current with a resistor also reduces the available voltage: at low speed, the motor **stalls**.\n\n### The solution: pulse-width modulation (PWM)\nThe BC557 + BC338 pair and the $100\\,\\mu\\text{F}$ capacitor produce **pulses**:\n\n- each pulse applies the **full $3\\,\\text{V}$** to kick the rotor;\n- then the current is briefly cut.\n\nBy adjusting the **pulse width**, speed is varied smoothly while keeping **high torque**.',
        },
        components: ['BC557', 'BC338', '100u', '47R', '22k', 'Moteur 3V'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans le Touch Switch de la page 50, on touche brièvement les pastilles ON puis on retire le doigt. Pourquoi la lampe reste-t-elle allumée ?',
        ar: 'في مفتاح اللمس (ص ٥٠)، نلمس لوح ON لحظة ثم نرفع الإصبع. لماذا يظل المصباح مضيئاً؟',
        en: 'In the Touch Switch on page 50, you briefly touch the ON pads and then lift your finger. Why does the lamp stay on?',
      },
      options: [
        { fr: 'Le doigt laisse une charge statique sur la carte', ar: 'يترك الإصبع شحنة ساكنة على اللوحة', en: 'The finger leaves static charge on the board' },
        { fr: 'La résistance 4M7 renvoie le courant de sortie vers l’entrée', ar: 'المقاومة 4M7 تُعيد جزءاً من تيار الخرج إلى قاعدة الدخل', en: 'The 4M7 resistor feeds output current back to the input' },
        { fr: 'Le BC557 reste bloqué mécaniquement', ar: 'يبقى BC557 مقفولاً ميكانيكياً', en: 'The BC557 is mechanically stuck' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : la résistance de $4{,}7\\,\\text{M}\\Omega$ renvoie le courant de sortie vers l’entrée.** Elle relie le collecteur de sortie (BC557) à la base d’entrée : une fois allumé, le circuit **s’auto-entretient** (« take the place of your finger », p. 50).',
        ar: 'تربط مقاومة 4.7 MΩ مجمّع الخرج (BC557) بقاعدة الدخل؛ وهكذا يغذّي المدار نفسه بنفسه بعد تشغيله («يحلّ محلّ إصبعك»، ص ٥٠) حتى تلمس لوح OFF.',
        en: '**Answer: the $4.7\\,\\text{M}\\Omega$ resistor feeds output current back to the input.** It connects the output collector (BC557) to the input base: once on, the circuit **sustains itself** (“take the place of your finger”, p. 50).',
      },
    },
    teacherNote: {
      fr: '**Détail du livre (p. 50).** Toucher OFF active un BC547 qui tire la base de la paire Darlington vers $0\\,\\text{V}$ (« robs the super transistor of voltage ») et **casse la boucle de maintien**.',
      ar: 'تفصيل مهم من الكتاب (ص ٥٠): لمس لوح OFF يشغّل ترانزستور BC547 الذي يسحب قاعدة زوج دارلنغتون نحو 0 V («يسلب الترانزستور الفائق جهده»)، فيكسر حلقة التثبيت فوراً.',
      en: '**Book detail (p. 50).** Touching OFF activates a BC547 that pulls the Darlington base down to $0\\,\\text{V}$ (“robs the super transistor of voltage”) and **breaks the holding loop**.',
    },
  },
  {
    id: 6,
    slug: 'oscillators-multivibrators',
    pageRef: 'pp. 32–33, 48, 58, 74–75, 91',
    title: {
      fr: '6. Oscillateurs, clignotants et sirènes',
      ar: '٦. المذبذبات، الوماضات وصفّارات الإنذار',
      en: '6. Oscillators, Flashers & Sirens',
    },
    subtitle: {
      fr: 'Comment deux transistors battent la mesure **sans aucun circuit intégré**',
      ar: 'كيف يحفظ ترانزستوران الإيقاع والوميض دون أي دارة متكاملة',
      en: 'How two transistors keep time **without any integrated circuit**',
    },
    analogyTitle: {
      fr: 'La balançoire électronique (multivibrateur astable)',
      ar: 'الأرجوحة الإلكترونية (المذبذب غير المستقر)',
      en: 'The Electronic Seesaw (Astable Multivibrator)',
    },
    analogyText: {
      fr: 'Deux transistors reliés **en croix** par deux condensateurs ne peuvent jamais conduire en même temps :\n\n1. Quand Q1 conduit, son condensateur bloque Q2 le temps de se charger.\n2. Puis Q2 bascule et bloque Q1 à son tour.\n3. Le va-et-vient recommence sans fin : c’est un **multivibrateur astable**.',
      ar: 'عند ربط ترانزستورين بشكل متقاطع بمكثفين، يستحيل أن يظلا شغّالين معاً. فعندما يوصّل Q1، يقطع مكثفُه التوصيلَ عن Q2 ريثما يُشحن. وحين يمتلئ ينقلب Q2 ليقطع Q1 بدوره، وهكذا تستمر الأرجوحة ذهاباً وإياباً بلا توقف.',
      en: 'Two transistors **cross-coupled** by two capacitors can never conduct at the same time:\n\n1. When Q1 conducts, its capacitor holds Q2 off while it charges.\n2. Then Q2 switches on and holds Q1 off in turn.\n3. The back-and-forth repeats forever: this is an **astable multivibrator**.',
    },
    theory: [
      {
        fr: '### Robot Man : un clignotant à deux yeux\nDans « Robot Man » (p. 58 et 91), deux BC547, deux condensateurs de $100\\,\\mu\\text{F}$ et deux résistances de $10\\,\\text{k}\\Omega$ font clignoter les deux yeux rouges **en alternance**, à environ $1{,}4\\,\\text{Hz}$.\n\n[Note pédagogique : la formule du chapitre donne $f \\approx \\dfrac{1}{1{,}38 \\times 10\\,\\text{k}\\Omega \\times 100\\,\\mu\\text{F}} \\approx 0{,}72\\,\\text{Hz}$ pour un cycle complet. Chaque cycle comporte deux basculements (un par œil), soit environ $1{,}4$ basculements par seconde : c’est vraisemblablement ce que désigne la valeur de $1{,}4\\,\\text{Hz}$.]',
        ar: 'في مشروع «الرجل الآلي» (ص ٥٨ و٩١)، يتبادل ترانزستورا BC547 ومكثفا 100 µF ومقاومتا 10 kΩ وميضَ العينين الحمراوين بالتناوب بتردد يقارب 1.4 Hz.',
        en: '### Robot Man: a two-eyed flasher\nIn “Robot Man” (pp. 58 and 91), two BC547s, two $100\\,\\mu\\text{F}$ capacitors and two $10\\,\\text{k}\\Omega$ resistors flash the two red eyes **alternately** at about $1.4\\,\\text{Hz}$.\n\n[Teaching note: the chapter formula gives $f \\approx \\dfrac{1}{1.38 \\times 10\\,\\text{k}\\Omega \\times 100\\,\\mu\\text{F}} \\approx 0.72\\,\\text{Hz}$ for a full cycle. Each cycle contains two switch-overs (one per eye), i.e. about $1.4$ switch-overs per second: this is most likely what the $1.4\\,\\text{Hz}$ figure refers to.]',
      },
      {
        fr: '### Chenillard et sons\n- **Chenillard à 3 LEDs — « Running Hole »** (p. 74–75) : trois étages montés en boucle font tourner un « trou » (une LED éteinte) d’une LED à l’autre.\n- **« Ticking Bomb / Siren »** (p. 48) : en associant un NPN et un PNP dans un montage audio, on obtient des clics secs ou une sirène !',
        ar: 'في «ملاحق المصابيح الثلاثي — Running Hole» (ص ٧٤–٧٥)، تدير ثلاث مراحل في حلقة مغلقة فراغاً مظلماً ينتقل من LED إلى أخرى. وبجمع NPN مع PNP للصوت («القنبلة الموقوتة / الصفارة»، ص ٤٨)، نحصل على نقرات متقطعة أو صفارة إنذار.',
        en: '### Chaser and sounds\n- **3-LED chaser — “Running Hole”** (pp. 74–75): three stages in a loop move a “hole” (one dark LED) from LED to LED.\n- **“Ticking Bomb / Siren”** (p. 48): pairing an NPN and a PNP in an audio circuit produces sharp clicks or a siren!',
      },
    ],
    formula: '$f \\approx \\dfrac{1}{1{,}38 \\times R \\times C}$',
    formulaVars: [
      { symbol: '$f$', meaning: { fr: 'Fréquence d’oscillation', ar: 'تردد التذبذب', en: 'Oscillation frequency' }, unit: '$\\text{Hz}$' },
      { symbol: '$R$', meaning: { fr: 'Résistance de base (ex. $10\\,\\text{k}\\Omega$ à $220\\,\\text{k}\\Omega$)', ar: 'مقاومة القاعدة', en: 'Base resistor (e.g. $10\\,\\text{k}\\Omega$ to $220\\,\\text{k}\\Omega$)' }, unit: '$\\text{k}\\Omega$' },
      { symbol: '$C$', meaning: { fr: 'Condensateur de couplage', ar: 'مكثف الربط', en: 'Coupling capacitor' }, unit: '$\\mu\\text{F}$' },
    ],
    examples: [
      {
        id: 'flipflop-2led',
        pageRef: 'p. 58 & p. 91',
        title: { fr: 'Clignotant 2 LEDs (Robot Man)', ar: 'ومّاض مصباحين بالتناوب (ص ٥٨ و٩١)', en: '2-LED Flasher (Robot Man)' },
        summary: {
          fr: 'Multivibrateur astable à 2 × BC547 : réglez la résistance $R$ de $4{,}7\\,\\text{k}\\Omega$ à $47\\,\\text{k}\\Omega$ et observez l’alternance de LED1 et LED2, ainsi que les signaux à l’oscilloscope.',
          ar: 'مذبذب غير مستقر بـ 2×BC547 — عدّل المقاومة R من 4k7 إلى 47k وراقب تناوب LED1 وLED2 مع الإشارات على راسم الإشارة.',
          en: 'Astable multivibrator with 2 × BC547: set resistor $R$ from $4.7\\,\\text{k}\\Omega$ to $47\\,\\text{k}\\Omega$ and watch LED1 and LED2 alternate, along with the scope traces.',
        },
        howItWorks: {
          fr: '### Le couplage croisé\nLes deux condensateurs de $100\\,\\mu\\text{F}$ relient **en croix** le collecteur de chaque transistor à la base de l’autre.\n\n### Un cycle de basculement\n1. **Q1 conduit** : son collecteur chute vers $0\\,\\text{V}$. Par le condensateur, cette chute pousse la base de Q2 à une tension négative (environ $-5{,}4\\,\\text{V}$) : Q2 se bloque et LED2 s’éteint.\n2. **Recharge** : pendant que LED1 brille, $R$ recharge le condensateur vers $+6\\,\\text{V}$, jusqu’à ramener la base de Q2 à $+0{,}6\\,\\text{V}$.\n3. **Basculement** : Q2 conduit brusquement, bloque Q1, et le cycle repart dans l’autre sens.\n\nLe rythme est fixé par $f \\approx \\dfrac{1}{1{,}38 \\cdot R \\cdot C}$.\n\n[Note pédagogique : la base descend à $-5{,}4\\,\\text{V}$ car un condensateur conserve la tension à ses bornes pendant un saut brusque : le collecteur passe de $\\approx +6\\,\\text{V}$ à $\\approx 0\\,\\text{V}$, donc la base, qui était à $+0{,}6\\,\\text{V}$, chute elle aussi d’environ $6\\,\\text{V}$.]',
          ar: 'يربط مكثفا 100 µF بشكل متقاطع مجمّعَ كل ترانزستور بقاعدة جاره. عندما يشتعل Q1 يهبط جهد مجمّعه قرب 0 V، فيدفع قاعدة Q2 نحو جهد سالب (~−5.4 V)، فينقطع Q2 وتنطفئ LED2. وأثناء إضاءة LED1 تعيد المقاومة R شحن المكثف نحو +6 V حتى ترفع قاعدة Q2 إلى +0.6 V. عند تلك اللحظة يشتعل Q2 فجأة ويقطع Q1، وتنقلب الدورة بالاتجاه المعاكس بإيقاع f ≈ 1 / (1.38·R·C).',
          en: '### Cross-coupling\nThe two $100\\,\\mu\\text{F}$ capacitors **cross-connect** each transistor’s collector to the other’s base.\n\n### One switching cycle\n1. **Q1 conducts**: its collector drops toward $0\\,\\text{V}$. Through the capacitor, this drop pushes Q2’s base to a negative voltage (about $-5.4\\,\\text{V}$): Q2 turns off and LED2 goes dark.\n2. **Recharge**: while LED1 is lit, $R$ recharges the capacitor toward $+6\\,\\text{V}$ until Q2’s base returns to $+0.6\\,\\text{V}$.\n3. **Switch-over**: Q2 suddenly conducts, turns Q1 off, and the cycle restarts the other way.\n\nThe rate is set by $f \\approx \\dfrac{1}{1.38 \\cdot R \\cdot C}$.\n\n[Teaching note: the base drops to $-5.4\\,\\text{V}$ because a capacitor keeps its voltage during a sudden jump: the collector goes from $\\approx +6\\,\\text{V}$ to $\\approx 0\\,\\text{V}$, so the base, which sat at $+0.6\\,\\text{V}$, also drops by about $6\\,\\text{V}$.]',
        },
        components: ['2×BC547', '2×100u', '2×10k', '2×330R', '2×LED', '6V'],
      },
      {
        id: 'chaser-3led',
        pageRef: 'p. 74–75',
        title: { fr: 'Chenillard 3 LEDs « Running Hole »', ar: 'ملاحق ٣ مصابيح «الثقب الجاري» (ص ٧٤)', en: '3-LED Chaser “Running Hole”' },
        summary: {
          fr: 'Boucle impaire de 3 transistors BC547 : à chaque instant, une onde de charge fait tourner l’état allumé/éteint en cercle.',
          ar: 'حلقة فردية من ٣ ترانزستورات BC547 — في كل لحظة تُدير موجة الشحن حالة الإطفاء والإضاءة في دائرة متواصلة.',
          en: 'Odd loop of 3 BC547 transistors: at every moment, a charge wave rotates the on/off state around the ring.',
        },
        howItWorks: {
          fr: '### Une boucle de trois inverseurs\nTrois étages identiques (BC547 + $22\\,\\mu\\text{F}$ + $39\\,\\text{k}\\Omega$) forment une **boucle fermée** : Q1 → Q2 → Q3 → Q1.\n\n### Pourquoi le circuit ne s’arrête jamais\nLe nombre d’étages inverseurs est **impair** (3) : aucun état stable n’est possible.\n\n1. Un transistor conduit et bloque le suivant.\n2. Le troisième se trouve alors libéré.\n3. Il finit par faire basculer le premier lorsque son condensateur de $22\\,\\mu\\text{F}$ s’est déchargé dans la $39\\,\\text{k}\\Omega$.\n\nUne LED éteinte (le « trou ») tourne ainsi en cercle, sans fin.',
          ar: 'تشكّل ثلاث مراحل متطابقة (BC547 + 22 µF + 39 kΩ) حلقةً مغلقة: Q1 ← Q2 ← Q3 ← Q1. ولأن عدد مراحل العكس فردي (٣)، يستحيل على الدارة أن تتجمد في حالة ثابتة. فما إن يشتعل أحد الترانزستورات ويقطع التالي، حتى يتحرر الثالث ويقلب الأول بدوره عندما يتفرغ مكثفه 22 µF عبر 39 kΩ، وهكذا تدور LED مطفأة («الثقب») في حلقة لا تتوقف.',
          en: '### A loop of three inverters\nThree identical stages (BC547 + $22\\,\\mu\\text{F}$ + $39\\,\\text{k}\\Omega$) form a **closed loop**: Q1 → Q2 → Q3 → Q1.\n\n### Why the circuit never stops\nThe number of inverting stages is **odd** (3): no stable state is possible.\n\n1. One transistor conducts and turns the next one off.\n2. The third one is then released.\n3. It eventually flips the first one once its $22\\,\\mu\\text{F}$ capacitor has discharged through the $39\\,\\text{k}\\Omega$.\n\nA dark LED (the “hole”) thus travels around the ring endlessly.',
        },
        components: ['3×BC547', '3×22u', '3×39k', '3×1k', '3×LED', '6V'],
      },
      {
        id: 'siren-tick',
        pageRef: 'p. 48',
        title: { fr: 'Tic-tac et sirène NPN + PNP', ar: 'صوت الساعة والصفارة NPN+PNP (ص ٤٨)', en: 'NPN + PNP Ticker & Siren' },
        summary: {
          fr: 'Montage BC547 + BC557 avec un condensateur de $2{,}2\\,\\mu\\text{F}$ et un haut-parleur de $8\\,\\Omega$. Activez le son pour entendre le rythme réglé par le potentiomètre, ou la sirène !',
          ar: 'دارة BC547 + BC557 مع مكثف 2u2 ومكبر صوت 8 Ω — فعّل الصوت لتسمع إيقاع المقاومة المتغيرة أو نغمة الصفارة.',
          en: 'BC547 + BC557 circuit with a $2.2\\,\\mu\\text{F}$ capacitor and an $8\\,\\Omega$ speaker. Turn on sound to hear the rhythm set by the potentiometer, or the siren!',
        },
        howItWorks: {
          fr: '### Une paire qui conduit ensemble\nDans le clignotant à deux NPN, l’un des transistors conduit toujours. Ici, au contraire, la paire **BC547 (NPN) + BC557 (PNP)** conduit et se bloque **simultanément**.\n\n### Le cycle\n1. **Attente** : les deux transistors sont bloqués (consommation quasi nulle, $\\approx 0\\,\\text{mA}$) pendant que le condensateur se charge à travers le potentiomètre de $200\\,\\text{k}\\Omega$.\n2. **Déclenchement** : le seuil atteint, ils conduisent d’un coup et envoient une **brève impulsion** dans le haut-parleur de $8\\,\\Omega$.\n\n### Le son obtenu\n- avec $2{,}2\\,\\mu\\text{F}$ : un **tic-tac** ;\n- avec $100\\,\\text{nF}$ : une **note continue**.',
          ar: 'على عكس الومّاض ثنائي الـ NPN الذي يبقى أحد ترانزستوريه مضاءً دائماً، فإن ثنائي BC547 (NPN) + BC557 (PNP) يفتحان وينغلقان معاً! أثناء فترة الانتظار يكون كلاهما مقطوعاً (باستهلاك يقارب 0 mA) ريثما يشحن المكثف عبر المقاومة المتغيرة 200 kΩ. وفور بلوغ العتبة يفتح الاثنان دفعةً واحدة ليرسلا نبضة قصيرة إلى مكبر الصوت 8 Ω: تكتكة ساعة مع مكثف 2.2 µF، أو نغمة متواصلة مع 100 nF.',
          en: '### A pair that conducts together\nIn the two-NPN flasher, one transistor is always on. Here, by contrast, the **BC547 (NPN) + BC557 (PNP)** pair turns on and off **simultaneously**.\n\n### The cycle\n1. **Waiting**: both transistors are off (almost no consumption, $\\approx 0\\,\\text{mA}$) while the capacitor charges through the $200\\,\\text{k}\\Omega$ potentiometer.\n2. **Trigger**: once the threshold is reached, both turn on at once and send a **short pulse** into the $8\\,\\Omega$ speaker.\n\n### The resulting sound\n- with $2.2\\,\\mu\\text{F}$: a **tick-tock**;\n- with $100\\,\\text{nF}$: a **continuous tone**.',
        },
        components: ['BC547', 'BC557', '2u2 / 100n', '200k pot', 'HP 8Ω', '9V'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans le clignotant à 2 transistors (p. 91), si l’on double la valeur des deux condensateurs ($100\\,\\mu\\text{F} \\rightarrow 220\\,\\mu\\text{F}$), comment évolue le clignotement ?',
        ar: 'في ومّاض الترانزستورين (ص ٩١)، إذا ضاعفنا سعة المكثفين (من 100µF إلى 220µF)، كيف يتغيّر الوميض؟',
        en: 'In the 2-transistor flasher (p. 91), if both capacitors are doubled ($100\\,\\mu\\text{F} \\rightarrow 220\\,\\mu\\text{F}$), how does the flashing change?',
      },
      options: [
        { fr: 'Il devient environ deux fois plus lent', ar: 'يصبح أبطأ بنحو الضعف', en: 'It becomes about twice as slow' },
        { fr: 'Il devient deux fois plus rapide', ar: 'يصبح أسرع بنحو الضعف', en: 'It becomes twice as fast' },
        { fr: 'Les deux LEDs restent allumées en continu', ar: 'يظل المصباحان مضيئين معاً بلا انقطاع', en: 'Both LEDs stay on continuously' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : il devient environ deux fois plus lent.** La période de basculement est **proportionnelle à $R \\times C$**. Un condensateur deux fois plus grand met deux fois plus de temps à se charger et se décharger : la fréquence est donc **divisée par 2**.',
        ar: 'يتناسب زمن دورة الانقلاب طردياً مع R × C؛ لذا فإن مكثفاً أكبر بمرتين يحتاج ضعف الوقت للشحن والتفريغ، فينخفض تردد الوميض إلى النصف.',
        en: '**Answer: it becomes about twice as slow.** The switching period is **proportional to $R \\times C$**. A capacitor twice as large takes twice as long to charge and discharge: the frequency is therefore **halved**.',
      },
    },
    teacherNote: {
      fr: '**Remarque du livre (p. 75).** Le chenillard « Running Hole » exige un **nombre impair** de transistors (3, 5, 7…). Avec un nombre pair, la boucle se figerait en deux moitiés statiques !',
      ar: 'ملاحظة مهمة (ص ٧٥): يتطلب ملاحق «Running Hole» عدداً فردياً من الترانزستورات (٣ أو ٥ أو ٧...)، لأن العدد الزوجي يُجمد الحلقة في نصفين ساكنين.',
      en: '**Book remark (p. 75).** The “Running Hole” chaser needs an **odd number** of transistors (3, 5, 7…). With an even number, the loop would freeze into two static halves!',
    },
  },
  {
    id: 7,
    slug: 'boost-1v5',
    pageRef: 'pp. 34–38, 103, 105',
    title: {
      fr: '7. Allumer une LED de 3,4 V avec une pile de 1,5 V',
      ar: '٧. تشغيل LED من بطارية 1.5V واحدة (مضخة الشحنة والرفع)',
      en: '7. Lighting a 3.4 V LED from a 1.5 V Cell',
    },
    subtitle: {
      fr: '**Pompe de charge** capacitive et **surtension d’inductance** (Joule Thief)',
      ar: 'مضخة الشحنة السعوية والرفع الحثّي بالملف (Joule Thief)',
      en: 'Capacitive **charge pump** and **inductive voltage spike** (Joule Thief)',
    },
    analogyTitle: {
      fr: 'L’élévateur de tension : condensateur ou bobine',
      ar: 'مضاعِف الجهد بالمكثف أو بالملف المغناطيسي',
      en: 'The Voltage Booster: Capacitor or Coil',
    },
    analogyText: {
      fr: '### Le problème\nUne LED rouge demande au moins $1{,}7\\,\\text{V}$, et une LED blanche au moins $3{,}2\\,\\text{V}$ : une pile seule de $1{,}5\\,\\text{V}$ **ne peut jamais les allumer directement**.\n\n### Deux astuces du livre\n- **Empiler** un condensateur chargé en série avec la pile (p. 34) ;\n- **Couper brutalement** le courant d’une bobine pour créer un pic de tension (p. 36 et 103).',
      ar: 'تحتاج الـ LED الحمراء إلى 1.7 V على الأقل، والبيضاء إلى 3.2 V على الأقل، لذلك لا تستطيع بطارية 1.5 V وحدها إضاءتهما مباشرة. يقدّم الكتاب حيلتين ذكيتين: تكديس مكثف مشحون على التوالي (ص ٣٤)، أو قطع تيار ملفّ فجأة لتوليد نبضة جهد مرتفعة (ص ٣٦ و١٠٣).',
      en: '### The problem\nA red LED needs at least $1.7\\,\\text{V}$, and a white LED at least $3.2\\,\\text{V}$: a single $1.5\\,\\text{V}$ cell **can never light them directly**.\n\n### Two tricks from the book\n- **Stack** a charged capacitor in series with the cell (p. 34);\n- **Abruptly interrupt** the current in a coil to create a voltage spike (pp. 36 and 103).',
    },
    theory: [
      {
        fr: '### Pompe de charge « LED on 1.5V Supply » (p. 34)\n1. **Phase A** : le condensateur de $1\\,\\mu\\text{F}$ se charge à environ $1{,}3\\,\\text{V}$.\n2. **Phase B** : le transistor ramène son pôle positif à $0\\,\\text{V}$. Le condensateur conservant sa tension, son pôle négatif passe à $-1\\,\\text{V}$.\n3. La LED voit alors : $1{,}5\\,\\text{V} - (-1\\,\\text{V}) = 2{,}5\\,\\text{V}$ !',
        ar: 'مضخة الشحنة «LED على 1.5 V» (ص ٣٤): في الطور A يُشحن مكثف 1 µF إلى ~1.3 V. وفي الطور B يسحب الترانزستور طرفه الموجب إلى 0 V، فيهبط طرفه السالب إلى −1 V، وبذلك يتلقى الـ LED فرقاً قدره 1.5 V − (−1 V) = 2.5 V!',
        en: '### “LED on 1.5V Supply” charge pump (p. 34)\n1. **Phase A**: the $1\\,\\mu\\text{F}$ capacitor charges to about $1.3\\,\\text{V}$.\n2. **Phase B**: the transistor pulls its positive terminal to $0\\,\\text{V}$. Since the capacitor keeps its voltage, its negative terminal goes to $-1\\,\\text{V}$.\n3. The LED then sees: $1.5\\,\\text{V} - (-1\\,\\text{V}) = 2.5\\,\\text{V}$!',
      },
      {
        fr: '### Torche $1{,}5\\,\\text{V}$ / Bike Flasher (p. 36–38 et 103)\n- **Transistor passant** : la bobine accumule de l’**énergie magnétique**.\n- **Transistor bloqué** : cette énergie est libérée brutalement et fait bondir la tension ($V = L \\cdot \\dfrac{dI}{dt}$), jusqu’à allumer la LED blanche.',
        ar: 'كشّاف 1.5 V وومّاض الدراجة (ص ٣٦–٣٨ و١٠٣): بينما يوصّل الترانزستور، يخزّن الملف طاقةً مغناطيسية. وما إن ينقطع فجأة حتى ينهار المجال المغناطيسي ويرفع الجهد بقوة (V = L·dI/dt) إلى أن تضيء الـ LED البيضاء.',
        en: '### $1.5\\,\\text{V}$ Torch / Bike Flasher (pp. 36–38 and 103)\n- **Transistor on**: the coil stores **magnetic energy**.\n- **Transistor off**: this energy is released abruptly and makes the voltage jump ($V = L \\cdot \\dfrac{dI}{dt}$) high enough to light the white LED.',
      },
    ],
    formula: '$V_{LED} = V_{batt} + |V_{boost}|$',
    formulaVars: [
      { symbol: '$V_{batt}$', meaning: { fr: 'Pile de $1{,}5\\,\\text{V}$ (même usée !)', ar: 'بطارية 1.5V (حتى الضعيفة)', en: '$1.5\\,\\text{V}$ cell (even a worn one!)' }, unit: '$\\text{V}$' },
      { symbol: '$V_{cap}\\ /\\ L \\cdot \\frac{dI}{dt}$', meaning: { fr: 'Surtension apportée par $C$ ou par $L$', ar: 'الجهد المضاف من المكثف أو الملف', en: 'Boost added by $C$ or by $L$' }, unit: '$+1$ à $+5\\,\\text{V}$' },
    ],
    examples: [
      {
        id: 'charge-pump',
        pageRef: 'p. 34–35',
        title: { fr: 'Pompe de charge 1,5 V → 2,5 V (schémas A et B)', ar: 'مضخة الشحنة 1.5V ← 2.5V (ص ٣٤)', en: 'Charge Pump 1.5 V → 2.5 V (Diagrams A & B)' },
        summary: {
          fr: 'Basculez entre la phase A (charge du $1\\,\\mu\\text{F}$) et la phase B (addition des tensions dans la LED), ou laissez tourner en mode automatique !',
          ar: 'بدّل بين الطور A (شحن مكثف 1 µF) والطور B (جمع الجهدين داخل الـ LED)، أو اترك الدارة تعمل تلقائياً.',
          en: 'Switch between phase A (charging the $1\\,\\mu\\text{F}$) and phase B (voltages adding up in the LED), or let it run in automatic mode!',
        },
        howItWorks: {
          fr: 'Un oscillateur à deux BC547 commande en boucle un 3ᵉ transistor.\n\n1. **Phase A — charge.** Le condensateur de $1\\,\\mu\\text{F}$ se charge entre $+1{,}5\\,\\text{V}$ et la masse, jusqu’à environ $1{,}3\\,\\text{V}$.\n2. **Phase B — décalage.** Le transistor relie brusquement la borne positive du condensateur à $0\\,\\text{V}$. La tension à ses bornes ne pouvant pas changer instantanément, sa borne négative chute à $-1{,}3\\,\\text{V}$ !\n3. **Addition.** La LED rouge voit $+1{,}5\\,\\text{V}$ d’un côté et $-1{,}3\\,\\text{V}$ de l’autre : environ $2{,}5\\,\\text{V}$ nets, ce qui suffit à la faire briller.\n\n[Note pédagogique : l’écart théorique serait $1{,}5 - (-1{,}3) = 2{,}8\\,\\text{V}$ ; la valeur nette d’environ $2{,}5\\,\\text{V}$ tient compte des chutes de tension dans les transistors et de la décharge partielle du condensateur pendant l’impulsion.]',
          ar: 'يشغّل مذبذب من ترانزستورَي BC547 الترانزستورَ الثالث في حلقة مستمرة. في الطور A، يُشحن مكثف 1 µF بين +1.5 V والأرضي إلى نحو ~1.3 V. وفي الطور B، يوصل الترانزستور طرفه الموجب فجأة بـ 0 V؛ وبما أن المكثف يحافظ على فرق الجهد بين طرفيه، يهبط طرفه السالب إلى −1.3 V. عندها ترى الـ LED الحمراء +1.5 V من جهة و−1.3 V من الجهة الأخرى (نحو 2.5 V إجمالاً)، وهو ما يكفي لتتوهج بوضوح.',
          en: 'A two-BC547 oscillator repeatedly drives a 3rd transistor.\n\n1. **Phase A — charge.** The $1\\,\\mu\\text{F}$ capacitor charges between $+1.5\\,\\text{V}$ and ground, up to about $1.3\\,\\text{V}$.\n2. **Phase B — level shift.** The transistor suddenly connects the capacitor’s positive terminal to $0\\,\\text{V}$. Since the voltage across it cannot change instantly, its negative terminal drops to $-1.3\\,\\text{V}$!\n3. **Addition.** The red LED sees $+1.5\\,\\text{V}$ on one side and $-1.3\\,\\text{V}$ on the other: about $2.5\\,\\text{V}$ net, enough to make it glow.\n\n[Teaching note: the theoretical difference would be $1.5 - (-1.3) = 2.8\\,\\text{V}$; the net value of about $2.5\\,\\text{V}$ accounts for voltage drops in the transistors and partial discharge of the capacitor during the pulse.]',
        },
        components: ['3×BC547', '1u', '2×10n', '100R', 'LED Rouge', '1.5V'],
      },
      {
        id: 'bike-flasher',
        pageRef: 'p. 36',
        title: { fr: 'Feu de vélo 1,5 V (bobine sans noyau, 2 LEDs)', ar: 'ومّاض دراجة 1.5V بملف هوائي (ص ٣٦)', en: '1.5 V Bike Light (Air-Core Coil, 2 LEDs)' },
        summary: {
          fr: 'Une simple bobine à air (30 + 30 spires, sans ferrite !) et un condensateur de $10\\,\\mu\\text{F}$ font clignoter 2 LEDs blanches en série sous $1{,}5\\,\\text{V}$.',
          ar: 'ملف هوائي بسيط (30+30 لفة دون قلب فيريت!) ومكثف 10 µF يجعل مصباحَي LED أبيضين على التوالي يومضان من بطارية 1.5 V.',
          en: 'A simple air-core coil (30 + 30 turns, no ferrite!) and a $10\\,\\mu\\text{F}$ capacitor flash 2 white LEDs in series from $1.5\\,\\text{V}$.',
        },
        howItWorks: {
          fr: 'Le double bobinage (30 + 30 spires à air) fonctionne comme un petit **transformateur à réaction**.\n\n1. **Démarrage.** La résistance de $100\\,\\text{k}\\Omega$ et le condensateur de $10\\,\\mu\\text{F}$ mettent le BC547 en conduction.\n2. **Emballement.** Le courant augmente dans la bobine, ce qui renforce encore la commande de la base.\n3. **Coupure.** Quand le condensateur bloque le transistor d’un coup, le **champ magnétique s’effondre**.\n4. **Éclair.** Une pointe de plus de $6{,}5\\,\\text{V}$ allume brièvement les deux LEDs blanches en série (environ $3{,}3\\,\\text{V}$ chacune), avec une simple pile de $1{,}5\\,\\text{V}$.',
          ar: 'يعمل الملف المزدوج (30 + 30 لفة هوائية) كمحوّل تغذية راجعة صغير. في البداية تطلق مقاومة 100 kΩ ومكثف 10 µF الترانزستور BC547، فيرتفع التيار في الملف ويعزز إشارة القاعدة. وحين يمتلئ المكثف ويقطع الترانزستور فجأة، ينهار المجال المغناطيسي مولّداً قفزة تتجاوز 6.5 V تضيء لحظياً مصباحَي LED أبيضين على التوالي (~3.3 V لكل منهما) من بطارية 1.5 V واحدة.',
          en: 'The double winding (30 + 30 air-core turns) works like a small **feedback transformer**.\n\n1. **Start-up.** The $100\\,\\text{k}\\Omega$ resistor and the $10\\,\\mu\\text{F}$ capacitor turn the BC547 on.\n2. **Build-up.** Current rises in the coil, which strengthens the base drive even further.\n3. **Cut-off.** When the capacitor suddenly turns the transistor off, the **magnetic field collapses**.\n4. **Flash.** A spike above $6.5\\,\\text{V}$ briefly lights the two white LEDs in series (about $3.3\\,\\text{V}$ each), from a single $1.5\\,\\text{V}$ cell.',
        },
        components: ['BC547', 'Bobine 30t+30t air', '10u', '100k', '2×LED Blanche', '1.5V'],
      },
      {
        id: 'joule-thief',
        pageRef: 'p. 103',
        title: { fr: 'Torche LED blanche 1,5 V (ferrite F29)', ar: 'كشّاف LED أبيض 1.5V بقلب فيريت (ص ١٠٣)', en: '1.5 V White LED Torch (F29 Ferrite)' },
        summary: {
          fr: 'Avec un noyau de ferrite F29 (60 + 40 spires) et un BC337, le montage oscille à haute fréquence et fournit un faisceau blanc continu très lumineux, jusqu’à une tension de pile de $0{,}85\\,\\text{V}$.',
          ar: 'مع قلب الفيريت F29 (60+40 لفة) وترانزستور BC337 — يتذبذب بتردد عالٍ ليُنتج شعاعاً أبيض متواصلاً وساطعاً حتى هبوط البطارية إلى 0.85 V.',
          en: 'With an F29 ferrite core (60 + 40 turns) and a BC337, the circuit oscillates at high frequency and delivers a very bright, continuous white beam, down to a cell voltage of $0.85\\,\\text{V}$.',
        },
        howItWorks: {
          fr: '### Le rôle de la ferrite\nLe tore en ferrite F29 (60 + 40 spires) stocke **bien plus d’énergie magnétique** qu’une bobine à air : le BC337 oscille entre $30\\,\\text{kHz}$ et $100\\,\\text{kHz}$.\n\n### Le cycle\n1. **Phase ON** : la bobine emmagasine le courant de la pile.\n2. **Saturation** : dès que la ferrite sature, le BC337 se bloque.\n3. **Impulsion** : la bobine envoie une impulsion de plus de $3{,}4\\,\\text{V}$ directement dans la LED blanche.\n\nÀ cette fréquence, l’œil perçoit une **lumière parfaitement continue**, même avec une pile usée descendue à $0{,}85\\,\\text{V}$.',
          ar: 'يركّز قلب الفيريت الحلقي F29 (60 + 40 لفة) طاقةً مغناطيسية أكبر بكثير من الملف الهوائي، فيتذبذب BC337 بين 30 kHz و100 kHz. في كل طور توصيل يختزن الملف تيار البطارية، وما إن يتشبّع الفيريت ينقطع BC337 فيرسل الملف نبضة تفوق 3.4 V مباشرة إلى الـ LED البيضاء. وبهذه السرعة العالية ترى العين ضوءاً مستمراً تماماً، حتى مع بطارية مستهلكة هبط جهدها إلى 0.85 V.',
          en: '### The role of the ferrite\nThe F29 ferrite toroid (60 + 40 turns) stores **far more magnetic energy** than an air-core coil: the BC337 oscillates between $30\\,\\text{kHz}$ and $100\\,\\text{kHz}$.\n\n### The cycle\n1. **ON phase**: the coil stores current from the cell.\n2. **Saturation**: as soon as the ferrite saturates, the BC337 turns off.\n3. **Pulse**: the coil sends a pulse above $3.4\\,\\text{V}$ straight into the white LED.\n\nAt this frequency, the eye sees a **perfectly steady light**, even with a worn cell down to $0.85\\,\\text{V}$.',
        },
        components: ['BC337', 'Ferrite F29 60t+40t', '2k7', '10n', 'LED Blanche', '1.5V'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans le Bike Flasher / Joule Thief (p. 38 et 103), si l’on retire la LED blanche pendant que le circuit oscille, que risque le transistor ?',
        ar: 'في دارة رفع الجهد بالملف (ص ٣٨ و١٠٣)، ماذا يواجه الترانزستور إذا نزعتَ الـ LED البيضاء أثناء التذبذب؟',
        en: 'In the Bike Flasher / Joule Thief (pp. 38 and 103), what risk does the transistor face if the white LED is removed while the circuit is oscillating?',
      },
      options: [
        { fr: 'La tension de crête n’est plus absorbée : elle peut dépasser $25$ à $45\\,\\text{V}$ et détruire le transistor', ar: 'لا يجد جهد الذروة ما يمتصّه، وقد يتجاوز 25–45 V ويتلف الترانزستور', en: 'The peak voltage is no longer absorbed: it can exceed $25$ to $45\\,\\text{V}$ and destroy the transistor' },
        { fr: 'La pile se recharge instantanément', ar: 'تشحن البطارية نفسها فوراً', en: 'The cell recharges instantly' },
        { fr: 'Rien, la bobine reste à $1{,}5\\,\\text{V}$', ar: 'لا شيء، يبقى الجهد 1.5V', en: 'Nothing; the coil stays at $1.5\\,\\text{V}$' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : la surtension peut détruire le transistor.** Le livre le signale explicitement (p. 40 et p. 103) : sans la LED pour absorber les pointes de tension et les **limiter à environ $3{,}4\\,\\text{V}$**, la bobine génère de $25\\,\\text{V}$ à $100\\,\\text{V}$ en circuit ouvert !',
        ar: 'يحذّر الكتاب صراحةً في ص ٤٠ و١٠٣: دون وجود الـ LED التي تمتص الطاقة وتحدّ القمم عند ~3.4 V، يولّد الملف في الدارة المفتوحة جهداً بين 25 V و100 V وقد يتلف الترانزستور.',
        en: '**Answer: the voltage spike can destroy the transistor.** The book explicitly warns (p. 40 and p. 103): without the LED to absorb the spikes and **clamp them to about $3.4\\,\\text{V}$**, the coil generates $25\\,\\text{V}$ to $100\\,\\text{V}$ open-circuit!',
      },
    },
    teacherNote: {
      fr: '**Observation du livre (p. 37 et 103).** Notre œil est sensible à la **luminosité de crête** des impulsions rapides : à courant moyen égal, une LED alimentée par impulsions paraît donc **plus lumineuse** qu’en continu !',
      ar: 'ملاحظة مهمة من الكتاب (ص ٣٧ و١٠٣): تدرك أعيننا سطوع الذروة للنبضات السريعة، مما يجعل الـ LED النابضة تبدو أكثر إشراقاً عند نفس متوسط التيار.',
      en: '**Book observation (pp. 37 and 103).** Our eyes respond to the **peak brightness** of fast pulses: for the same average current, a pulsed LED therefore looks **brighter** than one driven continuously!',
    },
  },
  {
    id: 8,
    slug: 'solar-and-regulation',
    pageRef: 'pp. 15–18, 45–47',
    title: {
      fr: '8. Régulateur solaire et courant constant',
      ar: '٨. الشاحن الشمسي ومنظم التيار الثابت',
      en: '8. Solar Regulator & Constant Current',
    },
    subtitle: {
      fr: 'Hystérésis de charge entre $12{,}5\\,\\text{V}$ et $13{,}7\\,\\text{V}$, et régulation active sans gaspillage',
      ar: 'هسترة الشحن 12.5 V–13.7 V وتنظيم التيار النشط دون هدر',
      en: 'Charge hysteresis between $12.5\\,\\text{V}$ and $13.7\\,\\text{V}$, and active regulation without waste',
    },
    analogyTitle: {
      fr: 'La zone mémoire (hystérésis) et la soupape de limitation',
      ar: 'نطاق الذاكرة (الهسترة) وصمّام تحديد التيار',
      en: 'The Memory Zone (Hysteresis) and the Relief Valve',
    },
    analogyText: {
      fr: '### Pourquoi une hystérésis ?\nSans **zone mémoire** (hystérésis), le relais d’un chargeur solaire claquerait sans arrêt autour de $13{,}7\\,\\text{V}$ !\n\n### Le fonctionnement\n- Le montage **coupe la charge à $13{,}7\\,\\text{V}$** ;\n- il **attend que la batterie redescende à $12{,}5\\,\\text{V}$** avant de reprendre ;\n- entre-temps, les $3{,}25\\,\\text{W}$ du panneau sont dissipés dans une **résistance de délestage** de $100\\,\\Omega$.',
      ar: 'دون منطقة ذاكرة (هسترة)، سيطقطق مرحّل الشاحن الشمسي ذهاباً وإياباً بلا توقف عند عتبة 13.7 V. يقطع هذا المدار الشحن عند 13.7 V وينتظر هبوط البطارية إلى 12.5 V قبل استئنافه، بينما تُصرَّف طاقة اللوح (3.25 W) مؤقتاً في مقاومة تفريغ قدرها 100 Ω.',
      en: '### Why hysteresis?\nWithout a **memory zone** (hysteresis), a solar charger relay would chatter constantly around $13.7\\,\\text{V}$!\n\n### How it works\n- The circuit **cuts charging at $13.7\\,\\text{V}$**;\n- it **waits for the battery to fall back to $12.5\\,\\text{V}$** before resuming;\n- in the meantime, the panel’s $3.25\\,\\text{W}$ is dumped into a $100\\,\\Omega$ **dummy-load resistor**.',
    },
    theory: [
      {
        fr: '### Chargeur solaire $12\\,\\text{V}$ (p. 18)\nUn panneau de $18\\,\\text{V}$ ($28$ cellules $\\times\\ 0{,}6\\,\\text{V}$) est indispensable pour dépasser les $\\approx 15\\,\\text{V}$ nécessaires : tension d’une batterie pleine **plus** chute dans la diode.\n\nÀ $13{,}7\\,\\text{V}$, le BC547 fait basculer le relais K1 vers la résistance de $100\\,\\Omega$ / $5\\,\\text{W}$, qui dissipe :\n$$P = \\dfrac{18^2}{100} \\approx 3{,}24\\,\\text{W}$$',
        ar: 'الشاحن الشمسي 12 V (ص ١٨): لا غنى عن لوح شمسي بجهد 18 V (٢٨ خلية × 0.6 V) لتجاوز جهد البطارية المشحونة (~15 V) وهبوط الدايود. وعند بلوغ 13.7 V يحوّل الترانزستور BC547 المرحّل K1 نحو المقاومة 100 Ω / 5 W لتبديد القدرة الزائدة (P = 18²/100 ≈ 3.24 W).',
        en: '### $12\\,\\text{V}$ solar charger (p. 18)\nAn $18\\,\\text{V}$ panel ($28$ cells $\\times\\ 0.6\\,\\text{V}$) is essential to exceed the $\\approx 15\\,\\text{V}$ required: full-battery voltage **plus** the diode drop.\n\nAt $13.7\\,\\text{V}$, the BC547 switches relay K1 over to the $100\\,\\Omega$ / $5\\,\\text{W}$ resistor, which dissipates:\n$$P = \\dfrac{18^2}{100} \\approx 3.24\\,\\text{W}$$',
      },
      {
        fr: '### Source de courant constant (p. 45–46)\n1. Le courant traverse une résistance de mesure $R_{sense}$, qui développe une tension $I \\times R$.\n2. Dès que cette tension atteint $0{,}6\\,\\text{V}$, un BC547 conduit et **détourne le courant de base** du transistor de puissance.\n3. Le courant reste ainsi **fixé à environ $25\\,\\text{mA}$**, que l’alimentation fournisse $6\\,\\text{V}$ ou $15\\,\\text{V}$ !',
        ar: 'مصدر التيار الثابت (ص ٤٥–٤٦): ما إن يبلغ فرق الجهد على مقاومة القياس R_sense قيمة I × R = 0.6 V، حتى يفتح الترانزستور BC547 ليحوّل تيار القاعدة بعيداً عن الترانزستور الرئيسي. وبذلك يثبت التيار عند نحو ~25 mA سواء كان مصدر التغذية 6 V أو 15 V.',
        en: '### Constant current source (pp. 45–46)\n1. The current flows through a sense resistor $R_{sense}$, which develops a voltage $I \\times R$.\n2. As soon as this voltage reaches $0.6\\,\\text{V}$, a BC547 turns on and **diverts the base current** of the power transistor.\n3. The current thus stays **fixed at about $25\\,\\text{mA}$**, whether the supply is $6\\,\\text{V}$ or $15\\,\\text{V}$!',
      },
    ],
    formula: '$P = \\dfrac{V^2}{R} \\quad \\big| \\quad I_{const} \\approx \\dfrac{0{,}6\\,\\text{V}}{R_{sense}}$',
    formulaVars: [
      { symbol: '$13{,}7\\,\\text{V}\\ /\\ 12{,}5\\,\\text{V}$', meaning: { fr: 'Seuils haut et bas (hystérésis)', ar: 'عتبتا الفصل وإعادة الشحن', en: 'High and low thresholds (hysteresis)' }, unit: '$\\text{V}$' },
      { symbol: '$P_{dummy}$', meaning: { fr: 'Puissance dissipée ($18^2 / 100$)', ar: 'القدرة في الحِمل الوهمي', en: 'Dissipated power ($18^2 / 100$)' }, unit: '$3{,}24\\,\\text{W}$' },
      { symbol: '$I_{const}$', meaning: { fr: 'Courant régulé (ex. $R = 22\\,\\Omega \\rightarrow 27\\,\\text{mA}$)', ar: 'التيار الثابت المضبوط بـ R2', en: 'Regulated current (e.g. $R = 22\\,\\Omega \\rightarrow 27\\,\\text{mA}$)' }, unit: '$\\text{mA}$' },
    ],
    examples: [
      {
        id: 'solar-charger',
        pageRef: 'p. 18',
        title: { fr: 'Régulateur solaire à relais 12 V', ar: 'منظّم الشاحن الشمسي 12V (ص ١٨)', en: '12 V Solar Relay Regulator' },
        summary: {
          fr: 'Montez $V_{batt}$ jusqu’à $13{,}7\\,\\text{V}$ (le relais bascule vers la $100\\,\\Omega$, qui chauffe à $3{,}24\\,\\text{W}$), puis redescendez : la charge ne reprend qu’à $V_{batt} \\leq 12{,}5\\,\\text{V}$.',
          ar: 'ارفع جهد البطارية V_batt إلى 13.7 V فينقلب المرحّل نحو 100 Ω (التي تسخن بقدرة 3.24 W)، ثم اهبط بالجهد — لا يعود الشحن إلا عند ≤ 12.5 V.',
          en: 'Raise $V_{batt}$ to $13.7\\,\\text{V}$ (the relay switches to the $100\\,\\Omega$, which heats up at $3.24\\,\\text{W}$), then lower it: charging only resumes at $V_{batt} \\leq 12.5\\,\\text{V}$.',
        },
        howItWorks: {
          fr: '### Mesure de la tension\nLe potentiomètre de $1\\,\\text{k}\\Omega$ prélève une fraction de la tension de la batterie et l’applique à la base du BC547.\n\n### Les deux états\n- **Sous $13{,}7\\,\\text{V}$** : le transistor est bloqué ; le relais laisse passer le courant du panneau $18\\,\\text{V}$ vers la batterie.\n- **À $13{,}7\\,\\text{V}$** : le BC547 conduit et enclenche le relais. Le panneau est alors dévié vers la résistance de délestage de $100\\,\\Omega$ / $5\\,\\text{W}$ :\n$$P = \\dfrac{18^2}{100} = 3{,}24\\,\\text{W}$$\n\n### L’origine de l’hystérésis\nUn relais demande **moins de courant pour rester collé que pour s’enclencher**. La charge attend donc que la tension retombe à $12{,}5\\,\\text{V}$ avant de reprendre.',
          ar: 'يقيس مقسّم الجهد الضبطي 1 kΩ جهدَ البطارية ويرسله إلى قاعدة BC547. ما دام الجهد دون 13.7 V يظل الترانزستور مغلقاً ويسمح المرحّل بمرور تيار اللوح 18 V إلى البطارية. وعند بلوغ 13.7 V يفتح BC547 ويجذب المرحّل، فيُحوَّل تيار اللوح إلى مقاومة التفريغ 100 Ω / 5 W (P = 18²/100 = 3.24 W). ولأن المرحّل يحتاج تياراً أقل ليبقى مجذوباً مما يحتاجه عند بدء اللقط، ينتظر الشاحن هبوط البطارية إلى 12.5 V قبل إعادة الشحن.',
          en: '### Measuring the voltage\nThe $1\\,\\text{k}\\Omega$ potentiometer takes a fraction of the battery voltage and applies it to the BC547 base.\n\n### The two states\n- **Below $13.7\\,\\text{V}$**: the transistor is off; the relay passes current from the $18\\,\\text{V}$ panel to the battery.\n- **At $13.7\\,\\text{V}$**: the BC547 conducts and pulls in the relay. The panel is then diverted to the $100\\,\\Omega$ / $5\\,\\text{W}$ dummy load:\n$$P = \\dfrac{18^2}{100} = 3.24\\,\\text{W}$$\n\n### Where the hysteresis comes from\nA relay needs **less current to stay pulled in than to pull in**. Charging therefore waits until the voltage falls back to $12.5\\,\\text{V}$ before resuming.',
        },
        components: ['Panneau 18V (28 cel.)', 'BC547', 'Pot 1k', 'Relais 12V', '100R 5W', 'Batterie 12V'],
      },
      {
        id: 'constant-current',
        pageRef: 'p. 45–46',
        title: { fr: 'Source de courant constant (6 V à 15 V)', ar: 'مصدر التيار الثابت (ص ٤٥–٤٦)', en: 'Constant Current Source (6 V to 15 V)' },
        summary: {
          fr: 'Faites varier la tension de $6\\,\\text{V}$ à $15\\,\\text{V}$ et choisissez $R_{sense}$ ($120\\,\\Omega$, $47\\,\\Omega$, $22\\,\\Omega$) : le BC547 régule automatiquement $I_{LED}$, sans qu’il faille recalculer la résistance !',
          ar: 'غيّر الجهد بين 6 V و15 V واختر R_sense (120R أو 47R أو 22R) — يثبّت BC547 تيار الـ LED تلقائياً دون أي إعادة حساب للمقاومة.',
          en: 'Vary the voltage from $6\\,\\text{V}$ to $15\\,\\text{V}$ and choose $R_{sense}$ ($120\\,\\Omega$, $47\\,\\Omega$, $22\\,\\Omega$): the BC547 regulates $I_{LED}$ automatically, with no need to recalculate the resistor!',
        },
        howItWorks: {
          fr: '### Le chemin du courant\nTout le courant des LEDs traverse le transistor BD679, puis rejoint la masse à travers la résistance de mesure $R_{sense}$. Il y crée la tension :\n$$U_{sense} = I_{LED} \\times R_{sense}$$\n\n### La boucle de régulation\n1. La base du petit BC547 **surveille** cette tension $U_{sense}$.\n2. Dès qu’elle approche $0{,}6\\,\\text{V}$, le BC547 conduit et **détourne** le courant issu de la $10\\,\\text{k}\\Omega$, loin de la base du BD679.\n3. Ce frein automatique maintient le courant à :\n$$I_{const} \\approx \\dfrac{0{,}6\\,\\text{V}}{R_{sense}}$$\n\nCe résultat est indépendant de la tension de la batterie, qu’elle fournisse $6\\,\\text{V}$ ou $15\\,\\text{V}$.',
          ar: 'يمرّ كل تيار الـ LEDs عبر ترانزستور القدرة BD679 ثم إلى الأرضي عبر مقاومة الاستشعار R_sense، فينشأ عليها جهد U_sense = I_LED × R_sense. وتراقب قاعدة الترانزستور الصغير BC547 هذا الجهد باستمرار: فما إن يقترب من 0.6 V حتى يفتح BC547 ويسحب التيار القادم من 10 kΩ بعيداً عن قاعدة BD679. هذه الكبح الذاتي يُبقي التيار ثابتاً عند I_const ≈ 0.6 V / R_sense سواء كانت البطارية 6 V أو 15 V.',
          en: '### The current path\nAll the LED current flows through the BD679 transistor, then returns to ground through the sense resistor $R_{sense}$, creating the voltage:\n$$U_{sense} = I_{LED} \\times R_{sense}$$\n\n### The regulation loop\n1. The base of the small BC547 **monitors** this voltage $U_{sense}$.\n2. As soon as it approaches $0.6\\,\\text{V}$, the BC547 conducts and **diverts** the current coming from the $10\\,\\text{k}\\Omega$ away from the BD679 base.\n3. This automatic brake holds the current at:\n$$I_{const} \\approx \\dfrac{0.6\\,\\text{V}}{R_{sense}}$$\n\nThis result is independent of the battery voltage, whether it supplies $6\\,\\text{V}$ or $15\\,\\text{V}$.',
        },
        components: ['BC547', 'BD679 / BC338', 'R_sense (22R–120R)', '10k', 'LEDs', '6–15V'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans le régulateur solaire (p. 18), la batterie vient d’atteindre $13{,}7\\,\\text{V}$ et le relais coupe la charge. Si la tension redescend ensuite à $13{,}0\\,\\text{V}$, le chargeur reprend-il ?',
        ar: 'في الشاحن الشمسي (ص ١٨)، وصل جهد البطارية إلى 13.7V فتوقف الشحن. إذا نزل الجهد إلى 13.0V، هل يعود الشحن؟',
        en: 'In the solar regulator (p. 18), the battery has just reached $13.7\\,\\text{V}$ and the relay cuts charging. If the voltage then drops to $13.0\\,\\text{V}$, does charging resume?',
      },
      options: [
        { fr: 'Oui, immédiatement sous $13{,}7\\,\\text{V}$', ar: 'نعم، يعود فوراً تحت 13.7V', en: 'Yes, immediately below $13.7\\,\\text{V}$' },
        { fr: 'Non, il reste coupé jusqu’à environ $12{,}5\\,\\text{V}$', ar: 'لا، يبقى متوقفاً حتى يهبط الجهد إلى ~12.5V', en: 'No, it stays off until about $12.5\\,\\text{V}$' },
        { fr: 'Il grille la batterie', ar: 'يحرق البطارية', en: 'It destroys the battery' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : non.** C’est précisément le rôle de l’**hystérésis** du relais : à $13{,}0\\,\\text{V}$, la charge reste coupée pour laisser la batterie se reposer. Elle ne reprend qu’à environ $12{,}5\\,\\text{V}$ (p. 18).',
        ar: 'هذا هو بالضبط دور الهسترة في المرحّل: عند 13.0 V يبقى الشحن مقطوعاً لتستريح البطارية، ولا يعود للعمل إلا عندما يهبط الجهد إلى ~12.5 V (ص ١٨).',
        en: '**Answer: no.** That is precisely the role of the relay’s **hysteresis**: at $13.0\\,\\text{V}$, charging stays off to let the battery rest. It only resumes at about $12.5\\,\\text{V}$ (p. 18).',
      },
    },
    teacherNote: {
      fr: '**Écarts relevés dans le livre (p. 18).**\n\n- Le texte annonce « $3{,}25\\,\\text{W}$ », arrondi de $18^2/100 = 3{,}24\\,\\text{W}$.\n- Le schéma dessine **24 cellules**, alors que le texte précise lui-même qu’il en faut **28** pour atteindre $17$ à $18\\,\\text{V}$.',
      ar: 'تدقيق مفيد من الكتاب (ص ١٨): يكتب النص «3.25 W» تقريبًا للناتج الدقيق 18²/100 = 3.24 W، كما يرسم المخطط ٢٤ خلية شمسية بينما يصحح المؤلف نفسه في النص أن المطلوب ٢٨ خلية لبلوغ ~17–18 V.',
      en: '**Discrepancies found in the book (p. 18).**\n\n- The text says “$3.25\\,\\text{W}$”, a rounding of $18^2/100 = 3.24\\,\\text{W}$.\n- The diagram shows **24 cells**, whereas the text itself states that **28** are needed to reach $17$ to $18\\,\\text{V}$.',
    },
  },
  {
    id: 9,
    slug: 'self-bias-challenge',
    pageRef: 'pp. 3 (D, E) & 6',
    title: {
      fr: '9. Défi d’ingénierie : polarisation à mi-tension',
      ar: '٩. تحدّي الهندسة: التحيّز الذاتي عند نصف الجهد',
      en: '9. Engineering Challenge: Mid-Supply Biasing',
    },
    subtitle: {
      fr: 'Régler $V_C = V_{CC}/2$ pour amplifier **sans écrêtage**',
      ar: 'ضبط V_C = V_CC / 2 للحصول على تكبير نقي دون قصّ (Clipping)',
      en: 'Set $V_C = V_{CC}/2$ to amplify **without clipping**',
    },
    analogyTitle: {
      fr: 'Le point de repos (point Q) : centrer l’oscillation',
      ar: 'نقطة التشغيل الوسطى: توسيط تأرجح الإشارة في المنتصف',
      en: 'The Quiescent Point (Q-Point): Centring the Swing',
    },
    analogyText: {
      fr: 'Pour qu’un signal sonore puisse **monter ET descendre** librement entre $0\\,\\text{V}$ et $5\\,\\text{V}$, il faut placer le collecteur **exactement au milieu** ($2{,}5\\,\\text{V}$) au repos.\n\nSi ce point de repos est trop haut ou trop bas, l’onde vient buter contre le « plafond » ou le « sol » : elle est **écrêtée** et donc déformée !',
      ar: 'لكي تصعد الإشارة الصوتية وتهبط بحرية بين 0 V و5 V، لا بد أن يستقر المجمّع في المنتصف تماماً (2.5 V) أثناء السكون. أما إذا كان مرتفعاً جداً أو منخفضاً جداً، فستصطدم الموجة بالسقف أو بالأرضية وتتشوّه.',
      en: 'For an audio signal to swing **up AND down** freely between $0\\,\\text{V}$ and $5\\,\\text{V}$, the collector must sit **exactly in the middle** ($2.5\\,\\text{V}$) at rest.\n\nIf this operating point is too high or too low, the wave hits the “ceiling” or the “floor”: it is **clipped** and therefore distorted!',
    },
    theory: [
      {
        fr: '### Le montage étudié\nDans cet **étage émetteur commun** (p. 3, Schéma E), on a $R_L = 22\\,\\text{k}\\Omega$ et $V_{CC} = 5\\,\\text{V}$. Le livre montre comment ajuster $R_B$ (autour de $2{,}2\\,\\text{M}\\Omega$) jusqu’à mesurer exactement $V_C = 2{,}5\\,\\text{V}$ sur le collecteur.\n\n[Schéma à insérer : étage émetteur commun NPN alimenté sous $V_{CC} = 5\\,\\text{V}$ ; $R_B$ entre $V_{CC}$ et la base, $R_L = 22\\,\\text{k}\\Omega$ entre $V_{CC}$ et le collecteur, émetteur à la masse ; courants $I_B$ et $I_C$ fléchés entrant dans le transistor ; tension $V_C$ fléchée de la masse vers le collecteur ; tension $I_C \\times R_L$ fléchée aux bornes de $R_L$.]',
        ar: 'في هذه المرحلة ذات الباعث المشترك (ص ٣، الشكل E)، لدينا R_L = 22 kΩ وV_CC = 5 V. ويوضّح الكتاب كيف نضبط R_B (حول 2.2 MΩ) إلى أن نقيس V_C = 2.5 V بدقة على المجمّع.',
        en: '### The circuit studied\nIn this **common-emitter stage** (p. 3, Diagram E), $R_L = 22\\,\\text{k}\\Omega$ and $V_{CC} = 5\\,\\text{V}$. The book shows how to adjust $R_B$ (around $2.2\\,\\text{M}\\Omega$) until the collector reads exactly $V_C = 2.5\\,\\text{V}$.\n\n[Diagram to insert: NPN common-emitter stage supplied by $V_{CC} = 5\\,\\text{V}$; $R_B$ between $V_{CC}$ and the base, $R_L = 22\\,\\text{k}\\Omega$ between $V_{CC}$ and the collector, emitter grounded; currents $I_B$ and $I_C$ arrowed into the transistor; voltage $V_C$ arrowed from ground to the collector; voltage $I_C \\times R_L$ arrowed across $R_L$.]',
      },
      {
        fr: '### Pourquoi viser le milieu ?\nCe centrage offre la **plus grande excursion possible sans déformation** : une sinusoïde injectée à l’entrée peut osciller pleinement, aussi bien vers le haut que vers le bas.',
        ar: 'يمنحك هذا التوسيط أكبر هامش ممكن للتكبير دون تشويه — فبمجرد حقن موجة جيبية AC، تستطيع التأرجح بكامل حريتها صعوداً وهبوطاً.',
        en: '### Why aim for the middle?\nThis centring gives the **largest possible undistorted swing**: a sine wave injected at the input can swing fully, both up and down.',
      },
    ],
    formula: '$V_C = V_{CC} - I_C \\times R_L$',
    formulaVars: [
      { symbol: '$V_{CC}$', meaning: { fr: 'Tension d’alimentation', ar: 'جهد التغذية', en: 'Supply voltage' }, unit: '$5{,}0\\,\\text{V}$' },
      { symbol: '$R_L$', meaning: { fr: 'Résistance de charge (collecteur)', ar: 'مقاومة حِمل المجمّع', en: 'Load resistor (collector)' }, unit: '$22\\,\\text{k}\\Omega$' },
      { symbol: '$V_C$ cible', meaning: { fr: 'Demi-tension de repos idéale', ar: 'نصف الجهد المثالي', en: 'Ideal mid-supply quiescent voltage' }, unit: '$2{,}50\\,\\text{V}$' },
    ],
    examples: [
      {
        id: 'half-rail-challenge',
        pageRef: 'p. 3 & p. 6',
        title: { fr: 'Défi : ajuster R_B pour V_C = 2,50 V, puis test en alternatif', ar: 'التحدّي: ضبط R_B واختبار موجة AC', en: 'Challenge: Tune R_B for V_C = 2.50 V, then AC Test' },
        summary: {
          fr: 'Ajustez $R_B$ pour viser $2{,}50\\,\\text{V}$ ($\\pm 0{,}10\\,\\text{V}$ pour obtenir 3 étoiles), puis activez le signal sinusoïdal d’entrée : l’écrêtage disparaît lorsque le point de repos est centré !',
          ar: 'اضبط R_B لاستهداف 2.50 V (ضمن ±0.10 V لنيل ٣ نجوم)، ثم فعّل الإشارة الجيبية على الدخل لترى اختفاء القصّ تماماً في المنتصف.',
          en: 'Adjust $R_B$ to hit $2.50\\,\\text{V}$ ($\\pm 0.10\\,\\text{V}$ earns 3 stars), then switch on the sine input: clipping disappears once the operating point is centred!',
        },
        howItWorks: {
          fr: 'Le calcul se fait en trois étapes :\n\n1. **Courant de base.** La résistance $R_B$ fixe le courant de repos :\n$$I_B = \\dfrac{5{,}0 - 0{,}6}{R_B}$$\n2. **Courant de collecteur.** Ce courant est amplifié : $I_C = \\beta \\cdot I_B$, et il traverse la charge $R_L = 22\\,\\text{k}\\Omega$.\n3. **Tension de collecteur.**\n$$V_C = 5{,}0 - I_C \\cdot 22\\,\\text{k}\\Omega$$\n\nAvec $R_B \\approx 2{,}2\\,\\text{M}\\Omega$, on obtient exactement $V_C = 2{,}50\\,\\text{V}$. Une onde alternative injectée à l’entrée dispose alors d’environ $\\pm 2{,}3\\,\\text{V}$ de marge, aussi bien vers le haut ($+5\\,\\text{V}$) que vers le bas ($0{,}2\\,\\text{V}$), sans être coupée.',
          ar: 'تحدّد مقاومة القاعدة R_B تيار الراحة I_B = (5.0 − 0.6) / R_B. يتضاعف هذا التيار ليصبح I_C = β·I_B عبر مقاومة الحمل R_L = 22 kΩ، مما يضع جهد المجمّع عند V_C = 5.0 − I_C·22 kΩ. وعند اختيار R_B ≈ 2.2 MΩ نحصل على V_C = 2.50 V بالضبط، فتستفيد الموجة الجيبية من هامش متساوٍ يبلغ نحو ±2.3 V صعوداً نحو +5 V وهبوطاً نحو 0.2 V دون أي قصّ.',
          en: 'The calculation takes three steps:\n\n1. **Base current.** $R_B$ sets the quiescent current:\n$$I_B = \\dfrac{5.0 - 0.6}{R_B}$$\n2. **Collector current.** This current is amplified: $I_C = \\beta \\cdot I_B$, and it flows through the load $R_L = 22\\,\\text{k}\\Omega$.\n3. **Collector voltage.**\n$$V_C = 5.0 - I_C \\cdot 22\\,\\text{k}\\Omega$$\n\nWith $R_B \\approx 2.2\\,\\text{M}\\Omega$, you get exactly $V_C = 2.50\\,\\text{V}$. An AC wave injected at the input then has about $\\pm 2.3\\,\\text{V}$ of headroom, both up (toward $+5\\,\\text{V}$) and down (toward $0.2\\,\\text{V}$), without being clipped.',
        },
        components: ['BC547', 'R_L 22k', 'R_B ≈ 2M2', '5V'],
      },
    ],
    prediction: {
      question: {
        fr: 'Si vous diminuez la résistance de base $R_B$ (de $2{,}2\\,\\text{M}\\Omega$ vers $220\\,\\text{k}\\Omega$), que fait la tension de collecteur $V_C$ ?',
        ar: 'إذا صغّرتَ مقاومة القاعدة R_B (من 2.2MΩ إلى 220kΩ)، ماذا يحدث لجهد المجمّع V_C؟',
        en: 'If you decrease the base resistor $R_B$ (from $2.2\\,\\text{M}\\Omega$ toward $220\\,\\text{k}\\Omega$), what happens to the collector voltage $V_C$?',
      },
      options: [
        { fr: '$V_C$ monte vers $5\\,\\text{V}$', ar: 'يرتفع V_C نحو 5V', en: '$V_C$ rises toward $5\\,\\text{V}$' },
        { fr: '$V_C$ descend vers $0{,}2\\,\\text{V}$', ar: 'يهبط V_C نحو 0.2V', en: '$V_C$ drops toward $0.2\\,\\text{V}$' },
        { fr: '$V_C$ reste fixé à $2{,}5\\,\\text{V}$', ar: 'يبقى V_C ثابتاً عند 2.5V', en: '$V_C$ stays fixed at $2.5\\,\\text{V}$' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : $V_C$ descend vers $0{,}2\\,\\text{V}$.** Le raisonnement suit une chaîne de causes :\n\n1. $R_B$ plus petite $\\Rightarrow$ $I_B$ plus grand ;\n2. $I_B$ plus grand $\\Rightarrow$ $I_C$ plus grand ;\n3. la chute de tension $I_C \\times R_L$ augmente ;\n4. donc $V_C = V_{CC} - I_C \\times R_L$ diminue nettement, jusqu’à la **saturation** ($0{,}2\\,\\text{V}$).',
        ar: 'تسمح المقاومة الأصغر R_B بدخول تيار قاعدة أكبر I_B. ونتيجةً لذلك يرتفع I_C، فيكبر الهبوط I_C × R_L، ويهبط الجهد V_C = V_CC − I_C × R_L بوضوح نحو التشبّع (0.2 V).',
        en: '**Answer: $V_C$ drops toward $0.2\\,\\text{V}$.** The reasoning follows a chain of causes:\n\n1. smaller $R_B$ $\\Rightarrow$ larger $I_B$;\n2. larger $I_B$ $\\Rightarrow$ larger $I_C$;\n3. the voltage drop $I_C \\times R_L$ increases;\n4. so $V_C = V_{CC} - I_C \\times R_L$ falls sharply, down to **saturation** ($0.2\\,\\text{V}$).',
      },
    },
    teacherNote: {
      fr: '[Note pédagogique : le livre (p. 3) ne précise ni $\\beta$ ni $V_{BE}$ dans ce paragraphe. En prenant $V_{BE} = 0{,}6\\,\\text{V}$ et $\\beta = 57$ (valeur typique à faible courant, $I_C \\approx 113\\,\\mu\\text{A}$) :\n$R_B = \\dfrac{5 - 0{,}6}{113{,}6\\,\\mu\\text{A} / 57} \\approx 2{,}2\\,\\text{M}\\Omega$, ce qui donne exactement $V_C = 2{,}50\\,\\text{V}$ !]',
      ar: 'ملاحظة تعليمية (ص ٣): لا يذكر الكتاب قيمة β أو V_BE في هذه الفقرة. وباستخدام V_BE = 0.6 V وβ = 57 (قيمة نموذجية عند تيار منخفض I_C ≈ 113 µA)، تعطي المعادلة R_B = (5 − 0.6) / (113.6 µA / 57) ≈ 2.2 MΩ أي V_C = 2.50 V تماماً.',
      en: '[Teaching note: the book (p. 3) gives neither $\\beta$ nor $V_{BE}$ in this paragraph. Taking $V_{BE} = 0.6\\,\\text{V}$ and $\\beta = 57$ (typical at low current, $I_C \\approx 113\\,\\mu\\text{A}$):\n$R_B = \\dfrac{5 - 0.6}{113.6\\,\\mu\\text{A} / 57} \\approx 2.2\\,\\text{M}\\Omega$, which gives exactly $V_C = 2.50\\,\\text{V}$!]',
    },
  },
  {
    id: 10,
    slug: 'voltage-gain',
    pageRef: 'pp. 3, 5–6, 59–60',
    title: {
      fr: '10. Amplifier une tension : le gain A_v',
      ar: '١٠. تكبير الجهد: معامل التضخيم A_v',
      en: '10. Amplifying a Voltage: The Gain A_v',
    },
    subtitle: {
      fr: 'De quelques millivolts à plusieurs volts : le gain dépend de $R_C$, de $r_e$ et de $R_E$',
      ar: 'من بضعة ميلي فولت إلى عدة فولتات: الكسب يتحدد بـ R_C و r_e و R_E',
      en: 'From a few millivolts to several volts: the gain depends on $R_C$, $r_e$ and $R_E$',
    },
    analogyTitle: {
      fr: 'Le levier : un petit geste en entrée, un grand mouvement en sortie',
      ar: 'الرافعة: حركة صغيرة في الدخل وحركة كبيرة في الخرج',
      en: 'The Lever: A Small Motion In, a Large Motion Out',
    },
    analogyText: {
      fr: 'Imaginez un **levier** dont le bras d’entrée est court et le bras de sortie très long : un déplacement de $5\\,\\text{mm}$ d’un côté fait bouger l’autre extrémité de $50\\,\\text{cm}$.\n\n- Le **rapport des bras**, c’est le gain $A_v$.\n- Le **signe moins** du transistor, c’est le levier qui bascule : quand l’entrée monte, la sortie descend.\n- Le levier ne peut pas sortir de la pièce : de même, la sortie **ne dépasse jamais les rails d’alimentation**.',
      ar: 'تخيّل رافعةً ذراعها عند المدخل قصير وذراعها عند المخرج طويل جداً: حركة صغيرة بمقدار 5 mm من جهة تحرّك الطرف الآخر 50 cm. النسبة بين الذراعين هي الكسب A_v، وإشارة الناقص تعني أن الرافعة تنعكس كالأرجوحة — كلما ارتفع الدخل انخفض الخرج. وكما لا تستطيع الرافعة الخروج من الغرفة، لا يتجاوز الخرج أبداً حدود جهد التغذية.',
      en: 'Picture a **lever** with a short input arm and a very long output arm: moving one end by $5\\,\\text{mm}$ moves the other end by $50\\,\\text{cm}$.\n\n- The **arm ratio** is the gain $A_v$.\n- The transistor’s **minus sign** is the lever pivoting: when the input goes up, the output goes down.\n- The lever cannot leave the room: likewise, the output **never exceeds the supply rails**.',
    },
    theory: [
      {
        fr: '## Qu’est-ce qu’amplifier ?\nAmplifier, c’est obtenir en sortie **le même signal, mais plus grand**. Le facteur d’agrandissement s’appelle le **gain en tension** :\n$$A_v = \\dfrac{V_{out}}{V_{in}}$$\nExemple : $A_v = 100$ signifie que $5\\,\\text{mV}$ à l’entrée deviennent $0{,}5\\,\\text{V}$ en sortie. En décibels : $20 \\log_{10} 100 = 40\\,\\text{dB}$.',
        ar: 'التكبير يعني الحصول في الخرج على الإشارة نفسها بحجم أكبر، ويُعرف معامل التكبير بكسب الجهد A_v = V_out ÷ V_in. فعندما يكون A_v = 100، تتحوّل إشارة 5 mV في الدخل إلى 0.5 V في الخرج (أو 40 dB = 20·log₁₀ 100 بالديسيبل).',
        en: '## What does amplifying mean?\nAmplifying means getting **the same signal, only bigger**, at the output. The enlargement factor is called the **voltage gain**:\n$$A_v = \\dfrac{V_{out}}{V_{in}}$$\nExample: $A_v = 100$ means $5\\,\\text{mV}$ at the input becomes $0.5\\,\\text{V}$ at the output. In decibels: $20 \\log_{10} 100 = 40\\,\\text{dB}$.',
      },
      {
        fr: '## Comment le transistor amplifie-t-il ?\n1. Une petite variation de $V_{in}$ (sur la base) provoque une variation plus grande du courant $I_C$.\n2. Ce courant traverse la résistance $R_C$ et y crée une chute de tension : $V_{RC} = I_C \\times R_C$.\n3. Quand $I_C$ augmente, cette chute augmente, donc $V_{out} = V_{CC} - V_{RC}$ **diminue**.\n\nC’est pourquoi la sortie est **inversée** : quand l’entrée monte, la sortie descend. C’est l’origine du signe $-$ dans $A_v$.',
        ar: 'كيف يحقّق الترانزستور ذلك؟ يُحدث تغيّر طفيف في جهد القاعدة V_in تغيّراً أكبر في تيار المجمّع I_C. ويمرّ هذا التيار عبر مقاومة R_C مسبباً هبوط جهد V_RC = I_C × R_C. وحين يرتفع I_C يزداد هذا الهبوط، فيهبط جهد الخرج V_out = V_CC − V_RC. ولهذا يكون الخرج مقلوب الطور دائماً — يرتفع الدخل فينخفض الخرج، وهو ما يعبّر عنه السالب في A_v.',
        en: '## How does the transistor amplify?\n1. A small change in $V_{in}$ (on the base) causes a larger change in the current $I_C$.\n2. This current flows through $R_C$ and creates a voltage drop: $V_{RC} = I_C \\times R_C$.\n3. When $I_C$ increases, this drop increases, so $V_{out} = V_{CC} - V_{RC}$ **decreases**.\n\nThat is why the output is **inverted**: when the input rises, the output falls. This is where the $-$ sign in $A_v$ comes from.',
      },
      {
        fr: '## Quelle est la valeur du gain ?\nLe transistor se comporte comme s’il possédait une petite **résistance interne d’émetteur** :\n$$r_e \\approx \\dfrac{26\\,\\text{mV}}{I_C}$$\n(plus $I_C$ est grand, plus $r_e$ est petite). Le gain vaut alors :\n$$A_v \\approx -\\dfrac{R_C}{r_e}$$\n\n**Exemple (chapitre 9)** : $I_C = 114\\,\\mu\\text{A}$ et $R_C = 22\\,\\text{k}\\Omega$ donnent $r_e \\approx 227\\,\\Omega$, donc $A_v \\approx -96$.\n\n### Deux défauts\n- le gain **change si $I_C$ change** (température, dispersion entre transistors) ;\n- le signal **se déforme** dès que $V_{in}$ dépasse environ $10\\,\\text{mV}$.',
        ar: 'وكم يبلغ هذا الكسب؟ يتصرف الترانزستور كأن بداخله مقاومة باعث صغيرة r_e ≈ 26 mV ÷ I_C (تقلّ كلما زاد I_C)، ومنها يكون الكسب A_v ≈ −R_C ÷ r_e. ففي مثال الفصل ٩ (I_C = 114 µA وR_C = 22 kΩ) نحصل على r_e ≈ 227 Ω وكسب A_v ≈ −96. لكن لهذا التصميم عيبان: يتغير الكسب مع تغير I_C أو الحرارة أو استبدال الترانزستور، وتتشوه الموجة إذا تجاوز V_in نحو 10 mV.',
        en: '## What is the gain value?\nThe transistor behaves as if it had a small **internal emitter resistance**:\n$$r_e \\approx \\dfrac{26\\,\\text{mV}}{I_C}$$\n(the larger $I_C$, the smaller $r_e$). The gain is then:\n$$A_v \\approx -\\dfrac{R_C}{r_e}$$\n\n**Example (chapter 9)**: $I_C = 114\\,\\mu\\text{A}$ and $R_C = 22\\,\\text{k}\\Omega$ give $r_e \\approx 227\\,\\Omega$, so $A_v \\approx -96$.\n\n### Two drawbacks\n- the gain **changes if $I_C$ changes** (temperature, transistor-to-transistor spread);\n- the signal **distorts** as soon as $V_{in}$ exceeds about $10\\,\\text{mV}$.',
      },
      {
        fr: '## La solution : la résistance d’émetteur $R_E$\nEn ajoutant une résistance $R_E$ sur l’émetteur, le gain devient :\n$$A_v \\approx -\\dfrac{R_C}{r_e + R_E}$$\nIl **diminue**, mais il dépend surtout de résistances (stables), et la **déformation diminue**.\n\n### La contre-réaction du pré-ampli (p. 60)\nLe pré-ampli du livre va plus loin : une **contre-réaction** ($R_F$ et $R_E$) fixe le gain à :\n$$A_v = 1 + \\dfrac{R_F}{R_E} \\approx 100$$\n\n**Limite** : la sortie ne peut pas dépasser l’alimentation (environ $\\pm 4\\,\\text{V}$ sous $9\\,\\text{V}$) ; $V_{in}$ doit donc rester sous $\\approx 40\\,\\text{mV}$.\n\n*Remarque (p. 59)* : le micro dynamique y est monté en **base commune**, montage qui n’inverse pas le signal.',
        ar: 'الحل العملي هو إضافة مقاومة R_E على الباعث، ليصبح الكسب A_v ≈ −R_C ÷ (r_e + R_E). صحيح أن الكسب ينخفض قليلاً، لكنه يستقر لأنه يعتمد على مقاومتين ثابتتين وتقلّ نسبة التشويه بشدة. ويذهب مضخّم الميكروفون في الكتاب (ص ٦٠) خطوةً أعمق: إذ تُثبّت التغذية العكسية (R_F وR_E) الكسب عند 1 + R_F ÷ R_E ≈ 100. ومع ذلك يظل الخرج محصوراً ضمن حدود البطارية (≈ ±4 V عند 9 V)، لذا يجب أن يبقى الدخل دون ≈ 40 mV. (وفي ص ٥٩ يعمل الميكروفون الديناميكي بتوصيل قاعدة مشتركة دون عكس للطور.)',
        en: '## The fix: the emitter resistor $R_E$\nAdding a resistor $R_E$ on the emitter makes the gain:\n$$A_v \\approx -\\dfrac{R_C}{r_e + R_E}$$\nIt **decreases**, but it now depends mostly on (stable) resistors, and **distortion drops**.\n\n### Feedback in the preamp (p. 60)\nThe book’s preamp goes further: **negative feedback** ($R_F$ and $R_E$) sets the gain to:\n$$A_v = 1 + \\dfrac{R_F}{R_E} \\approx 100$$\n\n**Limit**: the output cannot exceed the supply (about $\\pm 4\\,\\text{V}$ at $9\\,\\text{V}$), so $V_{in}$ must stay below $\\approx 40\\,\\text{mV}$.\n\n*Note (p. 59)*: the dynamic mic there is used in a **common-base** stage, which does not invert the signal.',
      },
      {
        fr: '## Comment lire la platine\n- **Pointillés jaunes** : le courant, du $+$ vers $0\\,\\text{V}$. Plus ils défilent vite, plus le courant est fort.\n- **Flèches ▲** : les tensions. Elles sont toujours mesurées par rapport à $0\\,\\text{V}$ et pointent vers le potentiel le plus élevé.\n- **Couleurs** : $V_{in}$ en bleu, $V_{out}$ en orange.\n- **Bandeau « Que se passe-t-il quand $V_{in}$ monte ? »** (sous la platine) : il déroule la chaîne de causes et d’effets avec les valeurs réelles.',
        ar: 'قراءة لوحة التجربة: تُظهر النقاط الصفراء المتحركة مسار التيار من + نحو 0 V، وكلما أسرعت كان التيار أكبر. أمّا الأسهم ▲ فتشير إلى الجهود المقاسة دائماً بالنسبة إلى 0 V وتتجه نحو الجهد الأعلى — يظهر V_in بالأزرق وV_out بالبرتقالي. وأسفل اللوحة، يتابع الشريط «ماذا يحدث عندما يرتفع V_in؟» سلسلة السبب والنتيجة لحظة بلحظة بالأرقام الحقيقية.',
        en: '## How to read the board\n- **Yellow dashes**: current, from $+$ to $0\\,\\text{V}$. The faster they move, the stronger the current.\n- **▲ arrows**: voltages. They are always measured relative to $0\\,\\text{V}$ and point toward the higher potential.\n- **Colours**: $V_{in}$ in blue, $V_{out}$ in orange.\n- **“What happens when $V_{in}$ rises?” strip** (below the board): it walks through the chain of cause and effect with real values.',
      },
    ],
    formula: '$A_v = \\dfrac{V_{out}}{V_{in}} \\approx -\\dfrac{R_C}{r_e + R_E}$',
    formulaVars: [
      { symbol: '$A_v$', meaning: { fr: 'Gain en tension (négatif = sortie inversée)', ar: 'كسب الجهد (سالب = خرج معكوس)', en: 'Voltage gain (negative = inverted output)' }, unit: '$\\times$' },
      { symbol: '$R_C$', meaning: { fr: 'Résistance de collecteur (charge)', ar: 'مقاومة المجمّع (الحِمل)', en: 'Collector resistor (load)' }, unit: '$\\text{k}\\Omega$' },
      { symbol: '$r_e$', meaning: { fr: 'Résistance interne d’émetteur $\\approx 26\\,\\text{mV} / I_C$', ar: 'مقاومة الباعث الداخلية ≈ 26 mV / I_C', en: 'Internal emitter resistance $\\approx 26\\,\\text{mV} / I_C$' }, unit: '$\\Omega$' },
      { symbol: '$R_E$', meaning: { fr: 'Résistance d’émetteur ajoutée ($0$ = aucune)', ar: 'مقاومة الباعث المضافة (0 = بدونها)', en: 'Added emitter resistor ($0$ = none)' }, unit: '$\\Omega$' },
    ],
    examples: [
      {
        id: 'ce-gain',
        pageRef: 'p. 3 (E) & pp. 5–6',
        title: { fr: 'Étage émetteur commun : A_v = −R_C / r_e', ar: 'مرحلة الباعث المشترك: A_v = −R_C / r_e', en: 'Common-Emitter Stage: A_v = −R_C / r_e' },
        summary: {
          fr: 'Le montage du livre (schéma E, $5\\,\\text{V}$). Faites varier le courant de repos $I_C$ et observez le gain suivre. Augmentez ensuite $V_{in}$ : la sortie se déforme, puis s’écrête.',
          ar: 'دارة الكتاب (الشكل E، 5 V) — غيّر تيار الراحة I_C وشاهد الكسب يتبعه، ثم ارفع V_in لتلاحظ كيف تتشوه الإشارة وتنقصّ عند الحدود.',
          en: 'The book’s circuit (Diagram E, $5\\,\\text{V}$). Vary the quiescent current $I_C$ and watch the gain follow. Then increase $V_{in}$: the output distorts, then clips.',
        },
        howItWorks: {
          fr: '1. **Au repos** : $I_C \\approx 114\\,\\mu\\text{A}$ traverse $R_C = 22\\,\\text{k}\\Omega$, soit une chute de $2{,}5\\,\\text{V}$. Donc $V_C \\approx 2{,}5\\,\\text{V}$ (la moitié de $5\\,\\text{V}$).\n2. **Signal d’entrée** : $5\\,\\text{mV}$ sur la base font varier $I_C$ d’environ $\\pm 24\\,\\mu\\text{A}$.\n3. **Signal de sortie** : cette variation traverse $R_C$ et fait varier $V_C$ d’environ $\\pm 0{,}5\\,\\text{V}$, **en sens inverse**.\n\n**Gain** : $0{,}5\\,\\text{V} \\div 5\\,\\text{mV} \\approx 96$.\n\n- Si l’on réduit $I_C$ à $57\\,\\mu\\text{A}$, $r_e$ double et le gain tombe à $48$.\n- Si $V_{in}$ devient trop grand, la sortie se déforme, puis touche les rails et **s’écrête**.\n\n[Note pédagogique : $22\\,\\text{k}\\Omega \\times 24\\,\\mu\\text{A} \\approx 0{,}53\\,\\text{V}$, ce qui justifie la variation de sortie d’environ $\\pm 0{,}5\\,\\text{V}$.]',
          ar: '١) أثناء الراحة، يمر تيار I_C ≈ 114 µA عبر R_C = 22 kΩ ليُحدث هبوطاً قدره 2.5 V، فيستقر V_C عند ≈ 2.5 V (نصف 5 V). ٢) تُحدث إشارة دخل صغيرة 5 mV على القاعدة تغيّراً في I_C بنحو ±24 µA. ٣) ويمرّ هذا التغيّر عبر R_C ليحرّك V_C بنحو ±0.5 V في الاتجاه المعاكس، أي بكسب 0.5 V ÷ 5 mV ≈ 96. وإذا خفّضنا I_C إلى 57 µA تتضاعف r_e ويهبط الكسب إلى 48، وإذا زاد V_in كثيراً تتشوه الإشارة ثم تلامس حدّي التغذية وتُقصّ.',
          en: '1. **At rest**: $I_C \\approx 114\\,\\mu\\text{A}$ flows through $R_C = 22\\,\\text{k}\\Omega$, a $2.5\\,\\text{V}$ drop. So $V_C \\approx 2.5\\,\\text{V}$ (half of $5\\,\\text{V}$).\n2. **Input signal**: $5\\,\\text{mV}$ on the base varies $I_C$ by about $\\pm 24\\,\\mu\\text{A}$.\n3. **Output signal**: this variation flows through $R_C$ and varies $V_C$ by about $\\pm 0.5\\,\\text{V}$, **in the opposite direction**.\n\n**Gain**: $0.5\\,\\text{V} \\div 5\\,\\text{mV} \\approx 96$.\n\n- If $I_C$ is reduced to $57\\,\\mu\\text{A}$, $r_e$ doubles and the gain drops to $48$.\n- If $V_{in}$ grows too large, the output distorts, then hits the rails and **clips**.\n\n[Teaching note: $22\\,\\text{k}\\Omega \\times 24\\,\\mu\\text{A} \\approx 0.53\\,\\text{V}$, which accounts for the output swing of about $\\pm 0.5\\,\\text{V}$.]',
        },
        components: ['BC547', 'R_C 22k', 'R_B ≈ 2M2', '5V'],
      },
      {
        id: 'emitter-degeneration',
        pageRef: 'pp. 5–6 + p. 60 (100 Ω)',
        title: { fr: 'Résistance d’émetteur : moins de gain, plus de précision', ar: 'مقاومة الباعث: كسب أقل ودقة أعلى', en: 'Emitter Resistor: Less Gain, More Precision' },
        summary: {
          fr: 'Même étage sous $9\\,\\text{V}$, avec $V_{in} = 20\\,\\text{mV}$. Choisissez $R_E = 0$, $47$, $100$, $220$ ou $470\\,\\Omega$ : le gain baisse, mais la sortie devient plus propre.',
          ar: 'المرحلة نفسها عند 9 V مع V_in = 20 mV — جرّب R_E = 0 أو 47 أو 100 أو 220 أو 470 Ω لتشهد كيف ينخفض الكسب لكن يصبح الخرج أنظف بكثير.',
          en: 'Same stage at $9\\,\\text{V}$, with $V_{in} = 20\\,\\text{mV}$. Choose $R_E = 0$, $47$, $100$, $220$ or $470\\,\\Omega$: the gain drops, but the output gets cleaner.',
        },
        howItWorks: {
          fr: '1. **$R_E = 0$** : gain $\\approx -154$, mais $20\\,\\text{mV}$ c’est trop pour le transistor seul : la sortie est déformée (distorsion $\\approx 19\\,\\%$).\n2. **$R_E = 100\\,\\Omega$** : gain $\\approx -60$, distorsion $\\approx 3\\,\\%$.\n3. **$R_E = 470\\,\\Omega$** : gain $\\approx -19$, distorsion $\\approx 0{,}3\\,\\%$.\n\nOn **échange du gain contre de la qualité**. Quand $R_E$ est grande devant $r_e$ (environ $65\\,\\Omega$ ici), le gain se réduit à un simple **rapport de deux résistances** :\n$$A_v \\approx -\\dfrac{R_C}{R_E}$$',
          ar: '١) عند R_E = 0: يبلغ الكسب ≈ −154، لكن 20 mV كبيرة على الترانزستور وحده فتظهر نسبة تشويه عالية (≈ 19%). ٢) عند R_E = 100 Ω: يصبح الكسب ≈ −60 وينخفض التشويه إلى ≈ 3%. ٣) عند R_E = 470 Ω: يصبح الكسب ≈ −19 ويتراجع التشويه إلى ≈ 0.3% فقط. وهكذا نبادل بعض الكسب بنقاء الإشارة؛ ومتى كانت R_E كبيرة مقارنة بـ r_e (≈ 65 Ω هنا)، يصبح الكسب ببساطة −R_C ÷ R_E — أي نسبةً دقيقة بين مقاومتين.',
          en: '1. **$R_E = 0$**: gain $\\approx -154$, but $20\\,\\text{mV}$ is too much for the bare transistor: the output is distorted (distortion $\\approx 19\\,\\%$).\n2. **$R_E = 100\\,\\Omega$**: gain $\\approx -60$, distortion $\\approx 3\\,\\%$.\n3. **$R_E = 470\\,\\Omega$**: gain $\\approx -19$, distortion $\\approx 0.3\\,\\%$.\n\nYou **trade gain for quality**. When $R_E$ is large compared with $r_e$ (about $65\\,\\Omega$ here), the gain reduces to a simple **ratio of two resistors**:\n$$A_v \\approx -\\dfrac{R_C}{R_E}$$',
        },
        components: ['BC547', 'R_C 10k', 'R_E 0–470 Ω', '9V'],
      },
      {
        id: 'book-preamp',
        pageRef: 'p. 60',
        title: { fr: 'Pré-ampli micro du livre : gain 100 = 10 kΩ / 100 Ω', ar: 'مضخّم الميكروفون الأولي: الكسب ١٠٠ = 10k / 100Ω', en: 'The Book’s Mic Preamp: Gain 100 = 10 kΩ / 100 Ω' },
        summary: {
          fr: 'Le pré-ampli micro du livre (p. 60) : deux transistors et une contre-réaction. Modifiez $R_F$ et $R_E$ : le gain suit le rapport des deux résistances.',
          ar: 'مضخّم الميكروفون من الكتاب (ص ٦٠) — ترانزستوران مع تغذية عكسية، وكلما غيّرت R_F وR_E يتبع الكسب مباشرة نسبة المقاومتين.',
          en: 'The book’s mic preamp (p. 60): two transistors and negative feedback. Change $R_F$ and $R_E$: the gain follows the ratio of the two resistors.',
        },
        howItWorks: {
          fr: '### Le principe de la contre-réaction\nQ1 et Q2 ont ensemble un gain **énorme**. La résistance $R_F$ ramène une partie de la sortie sur l’émetteur de Q1 : cette **contre-réaction** freine le gain et le fixe, quels que soient les transistors, à :\n$$A_v = 1 + \\dfrac{R_F}{R_E} = 1 + \\dfrac{10\\,\\text{k}\\Omega}{100\\,\\Omega} \\approx 101$$\n\nLa simulation donne $99$, en supposant un gain sans contre-réaction de $5000$ (le livre ne donne pas cette valeur).\n\n### Ce qu’on observe\n- $5\\,\\text{mV}$ deviennent $\\approx 0{,}5\\,\\text{V}$, **en phase** avec l’entrée.\n- Au-delà de $\\approx 40\\,\\text{mV}$ en entrée, la sortie touche les rails ($\\pm 4\\,\\text{V}$) et s’écrête.\n- Avec $R_F = 47\\,\\text{k}\\Omega$, le gain monte vers $430$ : la contre-réaction devient moins précise.\n\n[Note pédagogique : l’écart entre $101$ et $99$ vient du gain fini de l’amplificateur ; avec un gain en boucle ouverte $A_{ol}$, le gain réel vaut $\\dfrac{A_{ol}}{1 + A_{ol}/101}$, légèrement inférieur à $101$.]',
          ar: 'يوفر Q1 وQ2 معاً تكبيراً ضخماً، ثم تعيد المقاومة R_F جزءاً من الخرج إلى باعث Q1. تكبح هذه التغذية العكسية الكسب وتثبّته عند 1 + R_F ÷ R_E = 1 + 10 kΩ ÷ 100 Ω ≈ 101 بغضّ النظر عن تفاوت الترانزستورات (تعطي المحاكاة 99 على أساس كسب مفتوح مفترض يساوي 5000 نظراً لعدم ذكره في الكتاب). وبذلك تصبح إشارة 5 mV نحو ≈ 0.5 V بنفس الطور. أما إذا تجاوز الدخل ≈ 40 mV فسيصطدم الخرج بحدّي التغذية (±4 V) ويُقصّ؛ وعند رفع R_F إلى 47 kΩ يرتفع الكسب نحو 430 فتقلّ دقة التغذية العكسية.',
          en: '### The feedback principle\nTogether, Q1 and Q2 have an **enormous** gain. Resistor $R_F$ feeds part of the output back to Q1’s emitter: this **negative feedback** reins in the gain and fixes it, whatever the transistors, at:\n$$A_v = 1 + \\dfrac{R_F}{R_E} = 1 + \\dfrac{10\\,\\text{k}\\Omega}{100\\,\\Omega} \\approx 101$$\n\nThe simulation gives $99$, assuming an open-loop gain of $5000$ (the book does not give this value).\n\n### What you observe\n- $5\\,\\text{mV}$ becomes $\\approx 0.5\\,\\text{V}$, **in phase** with the input.\n- Above $\\approx 40\\,\\text{mV}$ input, the output hits the rails ($\\pm 4\\,\\text{V}$) and clips.\n- With $R_F = 47\\,\\text{k}\\Omega$, the gain climbs toward $430$: the feedback becomes less precise.\n\n[Teaching note: the gap between $101$ and $99$ comes from the amplifier’s finite gain; with an open-loop gain $A_{ol}$, the actual gain is $\\dfrac{A_{ol}}{1 + A_{ol}/101}$, slightly below $101$.]',
        },
        components: ['BC547', 'BC557', 'R_F 10k', 'R_E 100R', '10µ', '9V'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans l’étage du schéma E ($V_{CC} = 5\\,\\text{V}$, $R_C = 22\\,\\text{k}\\Omega$), on diminue $R_B$ pour faire passer $I_C$ de $57\\,\\mu\\text{A}$ à $114\\,\\mu\\text{A}$. Que devient $|A_v|$ ?',
        ar: 'في مرحلة الشكل E (V_CC = 5V و R_C = 22kΩ) نصغّر R_B فيرتفع I_C من 57 µA إلى 114 µA. ماذا يحدث لـ |A_v|؟',
        en: 'In the Diagram E stage ($V_{CC} = 5\\,\\text{V}$, $R_C = 22\\,\\text{k}\\Omega$), $R_B$ is reduced so that $I_C$ goes from $57\\,\\mu\\text{A}$ to $114\\,\\mu\\text{A}$. What happens to $|A_v|$?',
      },
      options: [
        { fr: 'Il reste $\\approx 48$ : le gain ne dépend que de $R_C$', ar: 'يبقى ≈ 48: الكسب يتبع R_C فقط', en: 'It stays $\\approx 48$: the gain depends only on $R_C$' },
        { fr: 'Il double : $\\approx 96$', ar: 'يتضاعف إلى ≈ 96', en: 'It doubles: $\\approx 96$' },
        { fr: 'Il est divisé par deux : $\\approx 24$', ar: 'ينخفض إلى النصف ≈ 24', en: 'It halves: $\\approx 24$' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : il double.**\n\n- Sans résistance d’émetteur : $A_v \\approx -\\dfrac{R_C}{r_e}$ avec $r_e = \\dfrac{26\\,\\text{mV}}{I_C}$.\n- Doubler $I_C$ divise $r_e$ par deux ($454\\,\\Omega \\rightarrow 227\\,\\Omega$).\n- Le gain double donc : $\\approx -48 \\rightarrow \\approx -96$.\n\nC’est aussi la raison pour laquelle un étage sans $R_E$ **dérive avec la température**.',
        ar: 'دون مقاومة باعث يكون الكسب A_v ≈ −R_C / r_e حيث r_e = 26 mV / I_C. ومضاعفة I_C تنصّف r_e من 454 Ω إلى 227 Ω، فيتضاعف الكسب من ≈ −48 إلى ≈ −96. وهذا يفسّر أيضاً لماذا ينجرف هذا التصميم مع الحرارة إذا خلا من R_E.',
        en: '**Answer: it doubles.**\n\n- Without an emitter resistor: $A_v \\approx -\\dfrac{R_C}{r_e}$ with $r_e = \\dfrac{26\\,\\text{mV}}{I_C}$.\n- Doubling $I_C$ halves $r_e$ ($454\\,\\Omega \\rightarrow 227\\,\\Omega$).\n- The gain therefore doubles: $\\approx -48 \\rightarrow \\approx -96$.\n\nThis is also why a stage without $R_E$ **drifts with temperature**.',
      },
    },
    teacherNote: {
      fr: '**Sources et hypothèses de simulation.** Le livre présente le principe de l’étage (schéma E, pp. 3, 5–6) et le pré-ampli de la p. 60, **sans donner la formule du gain**. Les valeurs simulées reposent sur la physique standard :\n\n- $V_T = 25{,}85\\,\\text{mV}$ ;\n- $\\alpha = \\dfrac{\\beta}{\\beta + 1}$ avec $\\beta = 200$ ;\n- calcul exact des harmoniques de distorsion ;\n- $V_{out}$ = composante alternative prélevée après le condensateur de sortie ;\n- gain en boucle ouverte $A_{ol} = 5000$ modélisé pour le pré-ampli.\n\nLe chapitre 9 réglait la marge au repos ; ici, on mesure le **véritable gain en petits signaux** (en millivolts).',
      ar: 'يعرض الكتاب مبدأ هذه المرحلة (الشكل E، ص ٣ و٥–٦) ومضخّم الميكروفون (ص ٦٠) دون أن يكتب صيغة الكسب صراحةً. لذلك تستند القيم المحاكاة إلى الفيزياء القياسية: V_T = 25.85 mV وα = β/(β+1) مع β = 200، مع حلّ دقيق للدالة الأسيّة I_C(V_BE) وحساب التشوّه بتحليل فورييه (التوافقيات ٢ إلى ٩). ويمثل V_out المركّبة المتناوبة الخارجة بعد مكثف الربط، مع نمذجة الكسب المفتوح للمضخّم الأولي عند A_ol = 5000. وبينما خصّصنا الفصل ٩ لضبط هامش الراحة بتأرجح كبير، نقيس هنا الكسب الفعلي للإشارات الصغيرة بالميلي فولت.',
      en: '**Sources and simulation assumptions.** The book presents the principle of the stage (Diagram E, pp. 3, 5–6) and the preamp on p. 60, **without giving the gain formula**. The simulated values rely on standard physics:\n\n- $V_T = 25.85\\,\\text{mV}$;\n- $\\alpha = \\dfrac{\\beta}{\\beta + 1}$ with $\\beta = 200$;\n- exact calculation of the distortion harmonics;\n- $V_{out}$ = AC component taken after the output capacitor;\n- open-loop gain $A_{ol} = 5000$ modelled for the preamp.\n\nChapter 9 set the quiescent headroom; here we measure the **true small-signal gain** (in millivolts).',
    },
  },
];
