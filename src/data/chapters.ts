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
      en: 'A tiny base current controls a much larger collector current',
    },
    analogyTitle: {
      fr: 'Analogie du livre : la vanne hydraulique (p. 5, Schéma C)',
      ar: 'تشبيه الكتاب: صمّام الماء (ص ٥، الشكل C)',
      en: 'Book Analogy: The Water Valve (p. 5, Diagram C)',
    },
    analogyText: {
      fr: 'Imaginez le transistor comme un **clapet placé dans un tuyau**.\n\n- Une légère poussée sur le levier de la base (le courant $I_B$) soulève le clapet.\n- Le clapet ouvert libère alors un **débit bien plus important** entre le collecteur (C) et l’émetteur (E).\n\nDans le montage au doigt, c’est votre peau qui joue le rôle de levier : plus vous serrez les fils, plus elle laisse passer de microampères vers la base.',
      ar: 'تخيّل الترانزستور كصمّام داخل أنبوب ماء. دفعة خفيفة من التيار على القاعدة (I_B) تفتح البوابة، فيتدفق تيار أكبر بكثير بين المجمّع (C) والباعث (E). وكلما ضغطتَ أقوى بأصابعك على السلكين، زاد عدد الميكروأمبيرات التي تمرّ عبر جلدك.',
      en: 'Picture a transistor as a hinged valve inside a water pipe. A gentle push on the base lever (I_B) lifts the flap and releases a much larger flow between Collector (C) and Emitter (E). The harder you press the wires, the more microamps your skin lets through.',
    },
    theory: [
      {
        fr: '### Un transistor bipolaire se commande en courant\nUne tension seule ne suffit pas à rendre passant un transistor bipolaire. Il faut qu’un **véritable courant entre dans sa base**, ce qui n’arrive qu’une fois le **seuil de la jonction base-émetteur** franchi : $V_{BE} \\approx 0{,}6\\,\\text{V}$.',
        ar: 'لا يكتفي الترانزستور ثنائي القطب بالجهد وحده، بل يحتاج إلى تيار فعلي يدخل قاعدته — بعد تجاوز عتبة V_BE ≈ 0.6 V — حتى يبدأ بالتوصيل.',
        en: 'A bipolar transistor cannot be switched by voltage alone. It needs a real current flowing into its base (once it clears the V_BE ≈ 0.6 V threshold) before it turns on.',
      },
      {
        fr: '### Le doigt comme commande\nDans le « Circuit le plus simple au monde » (p. 27), votre peau laisse passer **quelques microampères** dans la base. Le transistor multiplie ensuite ce courant par son **gain en courant** $\\beta$ (de l’ordre de $100$ à $200$) : c’est ce courant amplifié qui circule entre C et E.',
        ar: 'في «أبسط دارة في العالم» (ص ٢٧)، تمرّر مقاومة جلدك بضعة ميكروأمبيرات فقط إلى القاعدة. عندها يضاعفها الترانزستور بمعامل التضخيم β (نحو ١٠٠ إلى ٢٠٠ مرة) بين المجمّع C والباعث E.',
        en: 'In the “World’s Simplest Circuit” (p. 27), your skin lets just a few microamps into the base. The transistor then multiplies that tiny current by its gain β (around 100–200) between Collector and Emitter.',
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
          en: 'Two fingers bridge the base to +9 V. Pressing harder lowers skin resistance (2 MΩ → 20 kΩ) so the LED shines brighter.',
        },
        howItWorks: {
          fr: 'Le fonctionnement se déroule en trois temps :\n\n1. **Le doigt, résistance variable.** Votre doigt se comporte comme une résistance réglable placée entre le $+9\\,\\text{V}$ et la base B du BC547.\n2. **Ouverture de la jonction.** Dès que la base atteint $V_{BE} \\approx 0{,}6\\,\\text{V}$, un très petit courant $I_B$ (quelques $\\mu\\text{A}$) circule de B vers E.\n3. **Amplification.** Le transistor multiplie ce courant par $\\beta \\approx 200$ entre le collecteur C et l’émetteur E. Ce courant principal traverse la **résistance de protection** de $220\\,\\Omega$ et allume la LED.\n\nLa luminosité de la LED suit donc directement la force de votre appui.',
          ar: 'يعمل إصبعك كمقاومة متغيرة بين خط +9V وقاعدة الترانزستور BC547. ما إن يبلغ جهد القاعدة نحو V_BE ≈ 0.6 V، يمر تيار ضئيل I_B (بضعة ميكروأمبيرات) من القاعدة B نحو الباعث E. عندها يضاعف الترانزستور هذا التيار بمعامل β ≈ 200 بين المجمّع C والباعث E، فيعبر التيار الأكبر مقاومة الحماية 220 Ω ليضيء الـ LED بحسب قوة ضغطك.',
          en: 'Your finger acts like a variable resistor between +9 V and the BC547 base. Once the base reaches V_BE ≈ 0.6 V, a tiny current I_B (just a few microamps) flows from Base to Emitter. The transistor multiplies that current by β ≈ 200 between Collector and Emitter, sending current through the 220 Ω protective resistor so the LED’s brightness tracks your grip.',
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
          en: 'A 3 V circuit with a 220 kΩ base resistor — moisture between the soil probes controls I_B while capping LED current safely near ~2 mA.',
        },
        howItWorks: {
          fr: '### Principe\nLes deux sondes plantées dans la terre forment une **résistance sensible à l’humidité** $R_{sol}$, placée en série avec la résistance de protection de $220\\,\\text{k}\\Omega$.\n\n### Terre humide : la LED s’allume\nL’eau et les minéraux dissous conduisent un faible courant de base :\n$$I_B \\approx \\dfrac{3 - 0{,}6}{220\\,\\text{k}\\Omega + R_{sol}}$$\nCe courant suffit à allumer la LED rouge. Sous $3\\,\\text{V}$, la résistance de $220\\,\\text{k}\\Omega$ **limite naturellement** le courant autour de $2\\,\\text{mA}$, ce qui protège la LED.\n\n### Terre sèche : la LED s’éteint\nQuand la terre sèche, $R_{sol}$ augmente fortement, $I_B$ s’effondre et la LED s’éteint : il est temps d’arroser.',
          ar: 'يشكّل المسباران داخل التربة مقاومةً تتغيّر حسب الرطوبة، وهي موصولة على التوالي مع مقاومة الحماية 220 kΩ نحو القاعدة. عندما تكون التربة رطبة، تسمح المياه والأملاح بمرور تيار قاعدة صغير I_B ≈ (3 − 0.6) / (220 kΩ + R_sol) يكفي لإضاءة الـ LED الحمراء. وتحت جهد 3 V تحدّ مقاومة 220 kΩ التيار طبيعياً حول 2 mA لحماية الـ LED. أما حين تجفّ التربة، فترتفع مقاومتها بشدة وتنطفئ الـ LED لتنبيهك إلى وقت السقي.',
          en: 'Two probes pushed into the potting soil act as a moisture-sensitive resistor in series with the 220 kΩ base resistor. When the soil is damp, water and dissolved minerals conduct a small current I_B ≈ (3 − 0.6) / (220 kΩ + R_soil) — plenty to light the red LED. At 3 V, that 220 kΩ resistor naturally caps LED current around ~2 mA with no extra series resistor needed. As the soil dries, R_soil climbs sharply and the LED turns off to warn you.',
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
          en: 'A 4-LED staircase circuit — each stage adds a 0.6 V step (1N4148 diode or B-E junction), so squeezing harder lights more LEDs in order.',
        },
        howItWorks: {
          fr: '### Une chaîne de seuils\nLes bases des quatre transistors BC547 sont reliées entre elles par une **chaîne de diodes 1N4148 en série**. Chaque étage exige donc une « marche » de tension supplémentaire :\n\n- Q1 : environ $0{,}6\\,\\text{V}$ ;\n- Q2 : environ $1{,}2\\,\\text{V}$ ;\n- Q3 : environ $1{,}8\\,\\text{V}$ ;\n- Q4 : environ $2{,}4\\,\\text{V}$.\n\n### L’effet « bargraphe »\nPlus vous serrez fort les plaques d’entrée, plus la tension d’entrée monte et franchit ces seuils **un par un**. Les 4 LEDs s’allument alors successivement, comme un **indicateur de niveau**.',
          ar: 'تتصل قواعد الترانزستورات الأربعة BC547 عبر سلسلة متتالية من دايودات 1N4148. لذلك يحتاج كل طابق إلى درجة جهد أعلى بنحو 0.6 V من سابقه: ~0.6 V للأول Q1، و~1.2 V للثاني Q2، و~1.8 V للثالث Q3، و~2.4 V للرابع Q4. كلما شددتَ الضغط على صفائح اللمس ارتفع الجهد وتجاوز هذه العتبات واحدة تلو الأخرى، فتضيء المصابيح الأربعة بشكل متدرج كمقياس مستوى.',
          en: 'All four BC547 bases connect through a series chain of 1N4148 diodes. As a result, each stage requires one extra 0.6 V step to turn on: ~0.6 V for Q1, ~1.2 V for Q2, ~1.8 V for Q3, and ~2.4 V for Q4. Squeezing the touch pads harder raises the input voltage across each threshold in turn, lighting all 4 LEDs up like a bar-graph meter.',
        },
        components: ['4×BC547', '3×1N4148', '4×LED', '100R', '9V'],
      },
    ],
    prediction: {
      question: {
        fr: 'Vous serrez plus fort les deux fils entre vos doigts. Que deviennent la résistance de votre peau et le courant de base $I_B$ ?',
        ar: 'تضغط أقوى على السلكين بأصابعك. ماذا يحدث لمقاومة جلدك ولتيار القاعدة I_B؟',
        en: 'You squeeze the two wires harder with your fingers. What happens to skin resistance and base current I_B?',
      },
      options: [
        { fr: 'La résistance augmente et $I_B$ diminue', ar: 'تزداد المقاومة وينقص I_B', en: 'Resistance increases and I_B decreases' },
        { fr: 'La résistance diminue et $I_B$ augmente', ar: 'تنقص المقاومة ويزداد I_B', en: 'Resistance decreases and I_B increases' },
        { fr: 'Seule la tension augmente, $I_B$ reste nul', ar: 'يرتفع الجهد فقط ويبقى I_B صفراً', en: 'Only voltage rises, I_B stays zero' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : la résistance diminue et $I_B$ augmente.**\n\n- En appuyant plus fort, la **surface de contact** avec la peau s’agrandit : le courant passe mieux et $R_{peau}$ baisse nettement.\n- Le courant de base augmente donc : $I_B = \\dfrac{V_{CC} - 0{,}6\\,\\text{V}}{R_{peau}}$.\n- Le courant de collecteur suit : $I_C = \\beta \\times I_B$, et la LED brille davantage (p. 3, Schéma F).',
        ar: 'عند الضغط بقوة أكبر تتسع مساحة التلامس مع الجلد ويمر التيار بسهولة أكبر، فتنخفض مقاومة الجلد R_skin بوضوح. وبذلك يزداد تيار القاعدة I_B = (V_CC − 0.6 V) / R_skin، ويرتفع I_C = β × I_B فيسطع الـ LED أكثر (ص ٣، الشكل F).',
        en: 'Pressing harder widens contact with your skin so current flows more easily and R_skin drops sharply. As a result, I_B = (V_CC − 0.6 V) / R_skin increases and I_C = β × I_B makes the LED glow brighter (p. 3, Diagram F).',
      },
    },
    teacherNote: {
      fr: '**Précision sur le livre (p. 3 et p. 27).** L’auteur cite $\\beta \\approx 100$ à la p. 3 et $\\beta \\approx 200$ à la p. 27.\n\nEn **saturation**, avec $R_{LED} = 220\\,\\Omega$ sous $9\\,\\text{V}$, le courant plafonne à :\n$$I_{max} \\approx \\dfrac{9 - 2 - 0{,}2}{220} \\approx 30{,}9\\,\\text{mA}$$\n(ou $31{,}8\\,\\text{mA}$ si l’on néglige $V_{CE(sat)} = 0{,}2\\,\\text{V}$).\n\n[Note pédagogique : au numérateur, on retranche à la tension d’alimentation la chute de tension de la LED ($\\approx 2\\,\\text{V}$) et celle du transistor saturé ($V_{CE(sat)} = 0{,}2\\,\\text{V}$) ; il ne reste que la tension appliquée à la résistance.]',
      ar: 'توضيح من الكتاب (ص ٣ و٢٧): يذكر المؤلف β ≈ 100 في ص٣ وβ ≈ 200 في ص٢٧. وعند التشبّع مع مقاومة 220 Ω تحت 9 V، يبلغ التيار حدّه الأقصى عند I_max ≈ (9 − 2 − 0.2) / 220 ≈ 30.9 mA (أو 31.8 mA عند إهمال V_CE(sat) = 0.2 V).',
      en: 'Book note (pp. 3 & 27): the author cites β ≈ 100 on p. 3 and ≈ 200 on p. 27. In saturation with R_LED = 220 Ω at 9 V, current caps at I_max ≈ (9 − 2 − 0.2) / 220 ≈ 30.9 mA (or 31.8 mA if V_CE(sat) = 0.2 V is neglected).',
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
      en: 'Two complementary families that require reversed supply polarity',
    },
    analogyTitle: {
      fr: 'Erreur courante : câbler les deux types de la même façon',
      ar: 'الخطأ الشائع: توصيل النوعين بنفس الطريقة',
      en: 'Common Mistake: Wiring Them Identically',
    },
    analogyText: {
      fr: 'Le sens de la **flèche de l’émetteur** indique le sens du courant :\n\n- **NPN (BC547)** : la flèche pointe vers l’extérieur (moyen mnémotechnique : « Ne Pointe Pas » vers l’intérieur). Le courant **entre par C et B** et **sort par E**.\n- **PNP (BC557)** : la flèche pointe vers l’intérieur. Le courant **entre par E** et **sort par B et C**.\n\n[Schéma à insérer : symboles NPN et PNP côte à côte, bornes B, C, E repérées ; flèches de courant $I_B$, $I_C$, $I_E$ dans le sens conventionnel ; tension $V_{BE}$ fléchée de E vers B pour le NPN et $V_{EB}$ de B vers E pour le PNP.]',
      ar: 'في رمز NPN (مثل BC547) يتجه سهم الباعث إلى الخارج، فيدخل التيار من المجمّع C والقاعدة B ويخرج من الباعث E. أما في رمز PNP (مثل BC557) فيتجه السهم إلى الداخل، إذ يدخل التيار من الباعث E ويخرج من القاعدة B والمجمّع C.',
      en: 'On an NPN symbol (BC547), the emitter arrow points outward (“Never Points iN”): current enters C and B and flows out of E. On a PNP (BC557), the arrow points inward: current enters E and flows out of B and C.',
    },
    theory: [
      {
        fr: '### Le testeur le plus simple\nDans le « Testeur de transistor le plus simple » (p. 23–24), **une pile de $9\\,\\text{V}$, une résistance de $1\\,\\text{k}\\Omega$ et une LED** suffisent pour distinguer un NPN d’un PNP. Pour tester un PNP dans le même montage, il suffit de **retourner la pile**.',
        ar: 'في «أبسط فاحص ترانزستور» (ص ٢٣–٢٤)، تكفي بطارية 9 V ومقاومة 1 kΩ وLED للتمييز بين NPN وPNP؛ ولاختبار ترانزستور PNP في الدارة نفسها لا بد من قلب قطبي البطارية.',
        en: 'In the “Simplest Transistor Tester” (pp. 23–24), a 9 V battery, a 1 kΩ resistor, and an LED are enough to tell NPN from PNP — just flip the battery around to test a PNP in the same rig.',
      },
      {
        fr: '### NPN et PNP associés\nEn plaçant un NPN et un PNP côte à côte (comme dans la Sonde logique, p. 55), on détecte à la fois le niveau **HAUT** ($> 2{,}3\\,\\text{V}$) et le niveau **BAS** ($0\\,\\text{V}$), **sans consommer de courant au repos** !',
        ar: 'عند الجمع بين NPN وPNP جنباً إلى جنب — كما في المجسّ المنطقي (ص ٥٥) — نكشف المستويين المرتفع (HIGH > 2.3 V) والمنخفض (LOW 0 V) دون أي استهلاك للتيار في وضع السكون.',
        en: 'Pairing an NPN and a PNP side by side (as in the Logic Probe on p. 55) lets you detect both HIGH (> 2.3 V) and LOW (0 V) signals while drawing zero standby current.',
      },
    ],
    formula: '$\\text{NPN} \\rightleftarrows \\text{PNP}$',
    formulaVars: [
      { symbol: 'NPN (BC547)', meaning: { fr: '$V_C > V_E$, courant $I_B$ entrant dans B', ar: 'C أعلى جهداً من E، وتيار B يدخل القاعدة', en: 'C > E, I_B flows into B' }, unit: '$+V_{BE}$' },
      { symbol: 'PNP (BC557)', meaning: { fr: '$V_E > V_C$, courant $I_B$ sortant de B', ar: 'E أعلى جهداً من C، وتيار B يخرج من القاعدة', en: 'E > C, I_B flows out of B' }, unit: '$-V_{BE}$' },
    ],
    examples: [
      {
        id: 'tester',
        pageRef: 'p. 23–24',
        title: { fr: 'Testeur NPN / PNP à pile 9 V', ar: 'فاحص NPN / PNP ببطارية 9V', en: '9 V NPN / PNP Tester' },
        summary: {
          fr: 'Choisissez un BC337 (NPN) ou un BC327 (PNP), puis inversez la polarité de la pile : la LED ne s’allume que lorsque **le type de transistor et la polarité concordent**.',
          ar: 'اختر BC337 (NPN) أو BC327 (PNP) ثم اعكس قطبية البطارية — لا يضيء الـ LED إلا عندما يتوافق نوع الترانزستور مع اتجاه البطارية.',
          en: 'Pick BC337 (NPN) or BC327 (PNP) and flip the battery polarity — the LED lights only when transistor type and polarity match.',
        },
        howItWorks: {
          fr: '### Les deux règles de conduction\n- **NPN** : il conduit seulement si C et B sont **plus positifs que E**. Le courant entre par B et sort par E.\n- **PNP** : c’est exactement l’inverse. E doit être **plus positif que B et C**, et le courant sort par B et par C.\n\n### Ce que montre le testeur\nLa résistance de $1\\,\\text{k}\\Omega$ et la LED sont placées en série sur le collecteur. Seule la **bonne orientation de la pile** polarise en direct la jonction B–E ($0{,}6\\,\\text{V}$) et allume la LED. Avec la pile à l’envers, aucun courant ne circule.',
          ar: 'لا يمرّر ترانزستور NPN التيار إلا إذا كان المجمّع C والقاعدة B أكثر إيجابية من الباعث E، بحيث يدخل التيار من B ويخرج من E. أما PNP فيعمل بالعكس تماماً، إذ يجب أن يكون E أكثر إيجابية من B وC ليخرج التيار عبرهما. ومع وجود مقاومة 1 kΩ والـ LED على التوالي في مسار الاختبار، لا تنفتح وصلة B–E (0.6 V) إلا بالاتجاه الصحيح للبطارية؛ وإن عكستها لا يمر شيء.',
          en: 'An NPN conducts only when Collector and Base are more positive than the Emitter, so current flows into B and out of E. A PNP works in reverse: Emitter must be more positive than Base and Collector so current exits B and C. With the 1 kΩ resistor and LED in series, only the matching battery orientation forward-biases the 0.6 V B–E junction to light the LED; wired backward, nothing passes.',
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
          en: 'Book logic probe: when floating (2.1 + 0.6 + 1.7 + 0.6 = 5 V > 3 V), both LEDs stay off. On LOW (0 V), BC557 lights green; on HIGH (> 2.3 V), BC547 lights red.',
        },
        howItWorks: {
          fr: '### L’astuce : additionner les seuils\nEntre $+3\\,\\text{V}$ et $0\\,\\text{V}$, on trouve en série, de haut en bas :\n\n- la LED verte : $2{,}1\\,\\text{V}$ ;\n- la jonction $V_{EB}$ du BC557 : $0{,}6\\,\\text{V}$ ;\n- la jonction $V_{BE}$ du BC547 : $0{,}6\\,\\text{V}$ ;\n- la LED rouge : $1{,}7\\,\\text{V}$.\n\nAu total, il faudrait $5{,}0\\,\\text{V}$ ! Avec une pile de $3\\,\\text{V}$, **rien ne s’allume tant que la pointe reste en l’air**.\n\n### Pointe au niveau BAS ou HAUT\n- **Pointe à $0\\,\\text{V}$ (BAS)** : un courant sort de la base du PNP (BC557) à travers la $10\\,\\text{k}\\Omega$ et allume la LED verte.\n- **Pointe à $+3\\,\\text{V}$ (HAUT)** : un courant entre dans la base du NPN (BC547) et allume la LED rouge.',
          ar: 'تعتمد الفكرة الذكية على جمع جهود العتبات بين +3 V و0 V. من الأعلى إلى الأسفل: LED خضراء (2.1 V) + وصلة BC557 (0.6 V) + وصلة BC547 (0.6 V) + LED حمراء (1.7 V) تساوي 5.0 V إجمالاً! وتحت بطارية 3 V لا يكفي هذا الجهد لتشغيلهما معاً، فتبقى الإضاءتان مطفأتين ما دام طرف الفحص حرّاً. وحين يلامس الطرف جهد 0 V (LOW) يخرج تيار من قاعدة PNP عبر 10 kΩ ليضيء الأخضر؛ وحين يلامس +3 V (HIGH) يدخل تيار إلى قاعدة NPN ليضيء الأحمر.',
          en: 'The trick stacks four thresholds across the 3 V battery. From top to bottom, green LED (2.1 V) + PNP V_EB (0.6 V) + NPN V_BE (0.6 V) + red LED (1.7 V) add up to 5.0 V! Under a 3 V supply, neither LED can turn on while the probe tip floats in air. Touching 0 V (LOW) pulls current out of the BC557 PNP base via 10 kΩ to light green; touching +3 V (HIGH) pushes current into the BC547 NPN base to light red.',
        },
        components: ['BC547', 'BC557', 'LED Verte', 'LED Rouge', '2×10k', '2×100R', '3V'],
      },
    ],
    prediction: {
      question: {
        fr: 'On branche un PNP (BC557) avec le « + » côté collecteur (comme pour un NPN), puis on appuie fort sur les fils de test. La LED s’allume-t-elle ?',
        ar: 'وصلتَ ترانزستور PNP (BC557) مع وضع القطب الموجب جهة المجمّع كما نفعل مع NPN، وضغطتَ بقوة على أسلاك الاختبار. هل يضيء الـ LED؟',
        en: 'You wire a PNP (BC557) with “+” on the collector (like an NPN) and press firmly. Does the LED light up?',
      },
      options: [
        { fr: 'Oui, elle brille normalement', ar: 'نعم، يضيء بشكل عادي', en: 'Yes, it glows normally' },
        { fr: 'Non, elle reste totalement éteinte', ar: 'لا، يبقى مطفأً تماماً', en: 'No, it stays completely off' },
        { fr: 'Elle clignote rapidement', ar: 'يومض بسرعة', en: 'It blinks rapidly' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Non, la LED reste éteinte.** Pour polariser **en direct** la jonction base-émetteur d’un PNP, l’émetteur doit être **plus positif** que la base et le collecteur. Avec le « + » sur le collecteur, la jonction est bloquée : il faut **inverser la pile** (p. 24).',
        ar: 'لا، لأن انحياز وصلة القاعدة-الباعث في ترانزستور PNP يتطلب أن يكون الباعث E أكثر إيجابية من القاعدة والمجمّع، لذا لن يضيء إلا إذا عكست البطارية (ص ٢٤).',
        en: 'No — to forward-bias a PNP Base–Emitter junction, the emitter must be more positive than both base and collector. Flip the battery around (p. 24).',
      },
    },
    teacherNote: {
      fr: '**Astuce du livre (p. 2) : équivalences.**\n\n- Le BC547 peut être remplacé par presque tout **petit NPN** : BC337, 2N2222, 2N3904.\n- Le BC557 peut être remplacé par tout **petit PNP** : BC327, 2N3906.\n\nDans tous les cas, **vérifiez le brochage E-B-C** : il diffère d’une référence à l’autre.',
      ar: 'معلومة مفيدة من الكتاب (ص ٢): يمكنك استبدال BC547 بأي ترانزستور NPN صغير شائع مثل BC337 أو 2N2222 أو 2N3904، واستبدال BC557 بأي PNP صغير مثل BC327 أو 2N3906 مع التحقق فقط من ترتيب الأرجل E-B-C.',
      en: 'Book tip (p. 2): BC547 swaps cleanly with nearly any small NPN (BC337, 2N2222, 2N3904) and BC557 with any small PNP (BC327, 2N3906) — just double-check the E-B-C pinout.',
    },
  },
  {
    id: 3,
    slug: 'capacitor-timing',
    pageRef: 'pp. 5–6 (H, I) & p. 64',
    title: {
      fr: '3. Condensateur et transistor : flashs et temporisation',
      ar: '٣. المكثف والترانزستور: الوميض والتأخير الزمني',
      en: '3. Capacitor & Transistor: Flashes & Timing',
    },
    subtitle: {
      fr: 'Un condensateur laisse passer le courant **jusqu’à ce qu’il soit complètement chargé**',
      ar: 'يمرّر المكثف التيار أثناء شحنه ثم يتوقف فور امتلائه',
      en: 'A capacitor passes current only until it reaches full charge',
    },
    analogyTitle: {
      fr: 'Schémas H et I du livre (pp. 5–6) : le réservoir qui se remplit',
      ar: 'الشكلان H و I في الكتاب (ص ٥–٦): الخزّان الذي يمتلئ',
      en: 'Book Diagrams H & I (pp. 5–6): The Filling Tank',
    },
    analogyText: {
      fr: 'Le condensateur se comporte comme un **réservoir** :\n\n1. **Déchargé**, il agit d’abord comme un simple fil : le courant de charge traverse la base et la LED s’allume vivement.\n2. **Chargé**, il ne laisse plus passer aucun courant continu : la LED s’éteint.\n3. Pour recommencer, il faut **le décharger**.',
      ar: 'يتصرف المكثف الفارغ في البداية كأنه سلك، فيمر تيار الشحن عبر القاعدة ويضيء الـ LED بقوة. وبمجرد امتلائه يتوقف التيار المستمر تماماً فينطفئ الـ LED، ولإعادة التجربة لا بد من تفريغه أولاً.',
      en: 'An empty capacitor acts like a short wire at first: charging current flows into the base and lights the LED brightly. Once full, steady DC current stops and the LED turns off — you must discharge it to repeat the flash.',
    },
    theory: [
      {
        fr: '### Le condensateur sur la base (Schéma H)\nPlacé sur la base (Schéma H, p. 5–6), un condensateur de forte valeur (par exemple $100\\,\\mu\\text{F}$ ou $220\\,\\mu\\text{F}$) **entretient le courant de base plus longtemps** avant que celui-ci ne s’annule. Cette durée est fixée par la **constante de temps** $\\tau = R \\times C$.',
        ar: 'الشكل H (ص ٥–٦): عند وضع مكثف كبير على القاعدة (مثل 100 µF أو 220 µF)، يستمر تيار القاعدة مدة أطول قبل أن ينقطع، وتتحدد المدة بالثابت الزمني τ = R × C.',
        en: 'Diagram H (pp. 5–6): placing a larger capacitor on the base (such as 100 µF or 220 µF) sustains base current longer before cutting off, set by time constant τ = R × C.',
      },
      {
        fr: '### Application : la minuterie de plafonnier\nDans l’« Extenseur d’éclairage voiture MkII » (p. 64), à la fermeture de la portière, un condensateur de $47\\,\\mu\\text{F}$ se charge lentement à travers $100\\,\\text{k}\\Omega$. Le plafonnier **reste allumé plusieurs secondes**, le temps que le passager s’installe.',
        ar: 'في «ممدّد إضاءة السيارة MkII» (ص ٦٤)، عندما يُغلق الباب يشحن مكثف 47 µF ببطء عبر مقاومة 100 kΩ، فيُبقي مصباح السقف مضيئاً بضع ثوانٍ ريثما يستقر الراكب.',
        en: 'In “Car Courtesy Light Extender MkII” (p. 64), closing the door slowly charges a 47 µF capacitor through 100 kΩ, keeping the dome lamp lit for several seconds while you settle in.',
      },
    ],
    formula: '$\\tau = R \\times C$',
    formulaVars: [
      { symbol: '$\\tau$', meaning: { fr: 'Constante de temps (charge à $\\approx 63\\,\\%$)', ar: 'الثابت الزمني للشحن', en: 'Time constant (≈ 63% charge)' }, unit: '$\\text{s}$' },
      { symbol: '$R$', meaning: { fr: 'Résistance de charge / de base', ar: 'مقاومة الشحن', en: 'Charging / base resistance' }, unit: '$\\text{k}\\Omega$' },
      { symbol: '$C$', meaning: { fr: 'Capacité du condensateur', ar: 'سعة المكثف', en: 'Capacitance' }, unit: '$\\mu\\text{F}$' },
    ],
    examples: [
      {
        id: 'cap-base',
        pageRef: 'p. 5–6 (Schéma H)',
        title: { fr: 'Condensateur sur la base', ar: 'مكثف على القاعدة (الشكل H)', en: 'Capacitor on the Base' },
        summary: {
          fr: 'Appuyez sur « Toucher » : la LED s’allume, puis s’éteint dès que $C$ est chargé. Cliquez sur « Décharger » pour réarmer le montage.',
          ar: 'المس السلكين — يضيء الـ LED ثم ينطفئ عند تمام شحن المكثف، واضغط «تفريغ» لإعادة التهيئة.',
          en: 'Press “Touch” — the LED lights up and then fades off once C is full. Click “Discharge” to reset.',
        },
        howItWorks: {
          fr: '1. **État initial.** Le condensateur est vide : $0\\,\\text{V}$ à ses bornes.\n2. **Fermeture du contact.** Le courant de charge part du $+6\\,\\text{V}$, traverse $C$ et entre directement dans la base du premier BC547. Les deux transistors conduisent fortement et la LED s’allume.\n3. **Charge progressive.** À mesure que $C$ se charge vers $5{,}4\\,\\text{V}$, ce courant diminue jusqu’à zéro, et la LED s’éteint d’elle-même.\n\nLa durée d’allumage est fixée par $\\tau = R \\times C$.\n\n[Note pédagogique : le condensateur ne monte qu’à $5{,}4\\,\\text{V}$ et non $6\\,\\text{V}$, car la jonction base-émetteur en série prélève environ $0{,}6\\,\\text{V}$ : $6 - 0{,}6 = 5{,}4\\,\\text{V}$.]',
          ar: 'يبدأ المكثف فارغاً (0 V). وعند إغلاق التلامس يندفع تيار الشحن من +6 V عبر المكثف C مباشرة إلى قاعدة الترانزستور BC547 الأول، فيفتح الترانزستوران وتضيء الـ LED مدةً يحددها الثابت الزمني τ = R × C. وبعدها، كلما اقترب المكثف من الامتلاء نحو ~5.4 V يتناقص هذا التيار حتى الصفر وتنطفئ الـ LED من تلقاء نفسها.',
          en: 'The capacitor starts empty at 0 V. When you close the contact, charging current rushes from +6 V through C straight into the first BC547 base, driving both transistors hard so the LED stays lit for a window set by τ = R × C. As C charges toward ~5.4 V, that current tapers off to zero and the LED turns off on its own.',
        },
        components: ['2×BC547', 'Condensateur 10–470µF', '100k', '220R', 'LED', '6V'],
      },
      {
        id: 'courtesy-light',
        pageRef: 'p. 64',
        title: { fr: 'Extenseur d’éclairage voiture MkII', ar: 'مؤخّر إطفاء ضوء السيارة (ص ٦٤)', en: 'Car Courtesy Light Extender MkII' },
        summary: {
          fr: 'À la fermeture de la porte, le BC557 et le BD679 maintiennent la lampe allumée le temps que le $47\\,\\mu\\text{F}$ se charge à travers $100\\,\\text{k}\\Omega$.',
          ar: 'عند إغلاق الباب يُبقي الثنائي BC557 + BD679 المصباح مضيئاً ريثما يشحن مكثف 47 µF عبر 100 kΩ.',
          en: 'Once the door closes, BC557 + BD679 keep the lamp lit while the 47 µF cap charges through 100 kΩ.',
        },
        howItWorks: {
          fr: '### Portière ouverte\nLe contacteur relie la base à la masse : le condensateur de $47\\,\\mu\\text{F}$ se **vide d’un coup** et le plafonnier s’allume.\n\n### Portière refermée\n1. Le $47\\,\\mu\\text{F}$ se **recharge lentement** à travers $100\\,\\text{k}\\Omega$.\n2. Ce petit courant de charge suffit à commander le PNP **BC557**.\n3. Le BC557 pilote à son tour le transistor de puissance **BD679**.\n\nRésultat : le plafonnier $12\\,\\text{V}$ reste allumé **5 à 10 secondes**, puis baisse en douceur.',
          ar: 'عندما يكون الباب مفتوحاً يربط المفتاح القاعدة بالأرضي، فيتفرغ مكثف 47 µF فوراً ويضيء مصباح السقف. وعند إغلاق الباب يعود المكثف ليشحن ببطء عبر مقاومة 100 kΩ. ويكفي تيار الشحن الصغير هذا لقيادة الترانزستور PNP BC557، الذي يشغّل بدوره ترانزستور القدرة BD679، فيبقى مصباح 12 V مضيئاً بين ٥ و١٠ ثوانٍ قبل أن يخبو بهدوء.',
          en: 'While the door is open, the switch pulls the base line to ground, draining the 47 µF capacitor instantly and lighting the dome lamp. As soon as you shut the door, the 47 µF cap slowly recharges through 100 kΩ. That gentle charging current keeps PNP BC557 active, which drives power Darlington BD679 so the 12 V light lingers for 5–10 seconds before dimming out.',
        },
        components: ['BC557', 'BD679', '47µF', '2×100k', '10k', 'Lampe 12V'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans le Schéma H (p. 6), on remplace le condensateur de $10\\,\\mu\\text{F}$ par un $220\\,\\mu\\text{F}$ déchargé, puis on touche les fils. Que se passe-t-il ?',
        ar: 'في الشكل H (ص ٦)، استبدلنا مكثف 10µF بآخر سعته 220µF فارغ ولمسنا السلكين. ماذا يحدث؟',
        en: 'In Diagram H (p. 6), we swap 10 µF for an empty 220 µF cap and touch the leads. What happens?',
      },
      options: [
        { fr: 'La LED reste allumée beaucoup plus longtemps avant de s’éteindre', ar: 'يبقى الـ LED مضيئاً مدة أطول بكثير قبل أن ينطفئ', en: 'The LED stays lit much longer before going off' },
        { fr: 'La LED ne s’allume plus du tout', ar: 'لا يضيء الـ LED إطلاقاً', en: 'The LED stays completely off' },
        { fr: 'La LED reste allumée pour toujours', ar: 'يبقى مضيئاً إلى الأبد', en: 'The LED stays lit forever' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**La LED reste allumée beaucoup plus longtemps.** Un condensateur **22 fois plus grand** stocke **22 fois plus de charge** pour une même tension ($Q = C \\times U$). Le courant de charge circule donc beaucoup plus longtemps dans la base avant de s’annuler.',
        ar: 'يخزّن المكثف الأكبر بـ ٢٢ مرة شحنةً أكبر بـ ٢٢ مرة عند الجهد نفسه، ولذلك يستمر تيار الشحن في القاعدة مدةً أطول بكثير (τ = R × C) قبل أن يتوقف.',
        en: 'A 22× larger capacitor stores 22× more charge at the same voltage, so base charging current flows much longer before tapering to zero.',
      },
    },
    teacherNote: {
      fr: '**Attention (p. 6).** Si l’on oublie de décharger le condensateur (par un bouton, ou par une **diode de décharge 1N4148** comme aux p. 41 et 64), le second contact ne produit **plus aucun flash** !',
      ar: 'تنبيه مهم (ص ٦): إذا نسيت تفريغ المكثف — عبر زر تفريغ أو دايود 1N4148 كما في ص ٤١ و٦٤ — فلن تُحدث اللمسة الثانية أي ومضة.',
      en: 'Watch out (p. 6): if you forget to discharge the capacitor (using a reset button or a 1N4148 discharge diode as on pp. 41 & 64), the second touch produces no flash at all.',
    },
  },
  {
    id: 4,
    slug: 'darlington-8million',
    pageRef: 'pp. 24, 28, 29',
    title: {
      fr: '4. Cascade Darlington : un gain de 8 millions',
      ar: '٤. الترانزستورات المتتالية وتضخيم ٨ ملايين مرة',
      en: '4. Darlington Cascade & 8 Million Gain',
    },
    subtitle: {
      fr: 'Les gains en courant **se multiplient** d’un étage à l’autre',
      ar: 'معاملات التضخيم تُضرب ببعضها من مرحلة إلى أخرى',
      en: 'Current gains multiply from one stage to the next',
    },
    analogyTitle: {
      fr: 'Du « Second Simplest Circuit » au « 8 Million Gain » (p. 28–29)',
      ar: 'من «ثاني أبسط دارة» إلى «تضخيم ٨ ملايين» (ص ٢٨–٢٩)',
      en: 'From “Second Simplest” to “8 Million Gain” (pp. 28–29)',
    },
    analogyText: {
      fr: 'Au lieu d’utiliser un seul transistor ($\\beta = 200$), on **chaîne** les étages : l’émetteur de Q1 alimente directement la base de Q2, puis Q2 alimente Q3.\n\nChaque étage multiplie le courant par $200$ :\n\n- 2 étages : $200 \\times 200 = 40\\,000$ ;\n- 3 étages : $200^3 = 8\\,000\\,000$ !',
      ar: 'بدلاً من ترانزستور واحد (β = 200)، يغذّي باعث Q1 قاعدة Q2 مباشرة، ثم يغذّي Q2 قاعدة Q3. وهكذا يضرب كل طابق التيار في ٢٠٠: من 40,000 بطابقين إلى 8,000,000 بثلاثة طوابق!',
      en: 'Instead of one transistor (β = 200), Q1’s emitter feeds Q2’s base, and Q2 feeds Q3. Each stage multiplies current by 200: 200 × 200 = 40,000, and 200³ = 8,000,000!',
    },
    theory: [
      {
        fr: '### Deux transistors : la paire Darlington\nAvec 2 transistors (paire **Super-Alpha** ou **Darlington**, p. 28), un effleurement à peine perceptible suffit à saturer le transistor et à allumer la LED à pleine puissance.',
        ar: 'بترانزستورين — ما يُعرف بزوج دارلنغتون أو Super-Alpha (ص ٢٨) — تكفي لمسة خفيفة بالكاد تُحَسّ لإشباع الـ LED بالكامل.',
        en: 'With 2 transistors (a Super-Alpha or Darlington pair, p. 28), a barely perceptible brush is enough to saturate the LED.',
      },
      {
        fr: '### Trois transistors : un détecteur ultra-sensible\nAvec 3 transistors (p. 28–29), l’**impédance d’entrée** devient si énorme qu’une simple antenne (ou une piste de cuivre) détecte :\n\n- l’**électricité statique** de votre main à distance ;\n- le **ronflement à $50\\,\\text{Hz}$** des câbles secteur, à $2\\,\\text{cm}$, à travers le mur !',
        ar: 'ومع ٣ ترانزستورات (ص ٢٨–٢٩)، تصبح ممانعة الدخل هائلة لدرجة أن مساراً نحاسياً أو هوائياً بسيطاً يلتقط كهرباء يدك الساكنة عن بُعد، بل ويكشف طنين أسلاك الكهرباء 50 Hz خلف الجدار من مسافة 2 cm.',
        en: 'With 3 transistors (pp. 28–29), input impedance grows so enormous that a simple copper trace or antenna picks up static charge from your hand from inches away — and detects 50 Hz mains cables 2 cm inside a wall.',
      },
    ],
    formula: '$\\beta_{total} = \\beta_1 \\times \\beta_2 \\times \\beta_3$',
    formulaVars: [
      { symbol: '$n = 1$', meaning: { fr: '1 transistor (simple)', ar: 'ترانزستور واحد', en: '1 transistor (Single)' }, unit: '$\\beta = 200$' },
      { symbol: '$n = 2$', meaning: { fr: 'Paire Darlington', ar: 'زوج دارلنغتون', en: 'Darlington pair' }, unit: '$\\beta = 40\\,000$' },
      { symbol: '$n = 3$', meaning: { fr: '« 8 Million Gain » (p. 28)', ar: 'كسب ٨ ملايين (ص ٢٨)', en: '8 Million Gain (p. 28)' }, unit: '$\\beta = 8\\,000\\,000$' },
    ],
    examples: [
      {
        id: 'darlington-stages',
        pageRef: 'p. 28',
        title: { fr: 'Cascade à 1, 2 ou 3 étages', ar: 'تضخيم متدرج بـ ١ أو ٢ أو ٣ ترانزستورات', en: '1-, 2-, or 3-Stage Cascade' },
        summary: {
          fr: 'Ajoutez Q2 et Q3 sur la platine et observez le courant de chaque étage, ainsi que le seuil d’entrée $n \\times 0{,}6\\,\\text{V}$.',
          ar: 'أضف Q2 وQ3 على اللوحة وراقب تيار كل مرحلة، مع ارتفاع عتبة الدخل بمقدار n × 0.6 V.',
          en: 'Add Q2 and Q3 on the board and watch each stage current alongside the rising n × 0.6 V input threshold.',
        },
        howItWorks: {
          fr: '### Architecture\nChaque transistor envoie son **courant d’émetteur** directement dans la **base du suivant**, tandis que tous les collecteurs sont reliés ensemble vers la LED.\n\n### Conséquence sur le seuil d’allumage\nLe seuil monte de $0{,}6\\,\\text{V}$ à chaque étage ajouté :\n\n- 1 étage : $0{,}6\\,\\text{V}$, gain $200$ ;\n- 2 étages : $1{,}2\\,\\text{V}$, gain $40\\,000$ ;\n- 3 étages : $1{,}8\\,\\text{V}$, gain $8\\,000\\,000$.\n\nEnfin, la résistance de $1\\,\\text{M}\\Omega$ empêche que des **parasites** ne déclenchent Q1 par erreur.',
          ar: 'يرسل كل ترانزستور تيار باعثه مباشرة إلى قاعدة الترانزستور التالي، بينما تجتمع المجمّعات كلها نحو الـ LED. ولذلك ترتفع عتبة التشغيل بمقدار 0.6 V مع كل طابق: 0.6 V لطابق واحد (كسب 200)، و1.2 V لطابقين (كسب 40,000)، و1.8 V لثلاثة طوابق (كسب 8,000,000). وأخيراً تمنع مقاومة 1 MΩ أي تشويش كهربائي عابر من تشغيل Q1 عن طريق الخطأ.',
          en: 'Each transistor sends its emitter current directly into the next transistor’s base while all collectors tie together toward the LED. As a result, the turn-on threshold climbs by 0.6 V per stage — 0.6 V for 1 stage (gain 200), 1.2 V for 2 stages (gain 40,000), and 1.8 V for 3 stages (gain 8,000,000) — and the 1 MΩ resistor keeps stray noise from false-triggering Q1.',
        },
        components: ['1 à 3×BC547', '1M', '100k', '220R', 'LED', '6V'],
      },
      {
        id: 'second-simplest',
        pageRef: 'p. 28',
        title: { fr: 'Second Simplest (paire Darlington ×40k)', ar: 'ثاني أبسط دارة (زوج دارلنغتون ×40k)', en: 'Second Simplest (Darlington ×40k)' },
        summary: {
          fr: 'Deux BC547 câblés en paire Super-Alpha : $\\beta = 200 \\times 200 = 40\\,000$. Le plus léger effleurement suffit à allumer la LED.',
          ar: 'ترانزستورا BC547 في زوج Super-Alpha — معامل التضخيم β = 200 × 200 = 40,000، وأخفّ لمسة تكفي لإضاءة الـ LED.',
          en: 'Two BC547s wired as a Super-Alpha pair (β = 200 × 200 = 40,000) — the lightest touch lights the LED brightly.',
        },
        howItWorks: {
          fr: '1. **Entrée.** Un courant infime (à peine $0{,}5\\,\\mu\\text{A}$) entre dans la base de Q1.\n2. **Premier étage.** Il ressort **200 fois plus grand** par l’émetteur de Q1 ($100\\,\\mu\\text{A}$) et entre dans la base de Q2.\n3. **Second étage.** Q2 l’amplifie encore 200 fois et envoie environ $20\\,\\text{mA}$ dans la LED (courant limité par la $220\\,\\Omega$).\n\nLa résistance de $100\\,\\text{k}\\Omega$ **protège la base** si les fils d’entrée se touchent franchement.',
          ar: 'تيار بالغ الضآلة لا يتجاوز 0.5 µA يدخل قاعدة Q1، فيضخّمه ٢٠٠ مرة ليخرج 100 µA من باعثه مباشرة إلى قاعدة Q2. ثم يضاعفه Q2 بدوره ٢٠٠ مرة أخرى ليدفع نحو ~20 mA (محدودة بمقاومة 220 Ω) عبر الـ LED. أما مقاومة 100 kΩ فتحمي القاعدة إذا تلامس سلكا الدخل مباشرة.',
          en: 'A tiny 0.5 µA trickle entering Q1 exits its emitter 200× stronger (100 µA) straight into Q2’s base. Q2 amplifies that by another 200× to push ~20 mA (capped by the 220 Ω resistor) through the LED, while the 100 kΩ resistor protects Q1 if the input leads touch directly.',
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
          en: 'Three cascaded BC547s (200³ = 8,000,000) sense static charge from a hand or plastic ruler centimeters away.',
        },
        howItWorks: {
          fr: 'Grâce aux trois étages en cascade, **quelques nanoampères** ($10^{-9}\\,\\text{A}$) sur la piste-antenne suffisent :\n\n1. le champ électrostatique d’une main ou d’une règle frottée met Q1 en conduction ;\n2. Q2 amplifie ce courant ;\n3. Q3 allume la LED à pleine puissance.\n\nLe circuit agit ainsi comme un **détecteur sans contact**.',
          ar: 'بفضل المراحل الثلاث المتعاقبة، تكفي بضعة نانوأمبيرات (10⁻⁹ A) على مسار الهوائي. فالمجال الكهروستاتيكي ليدك أو لمسطرة مدلوكة يحرّك Q1 أولاً، ثم يضخّمه Q2، وأخيراً يشغّل Q3 الـ LED بكامل طاقته ليعمل المدار ككاشف شحنة دون لمس.',
          en: 'With three stages in series, just a few nanoamps (10⁻⁹ A) induced on the antenna pad are enough. The electrostatic field of a hand or rubbed ruler nudges Q1, Q2 boosts the signal, and Q3 drives the LED at full brightness — turning the board into a contactless static detector.',
        },
        components: ['3×BC547', '1M', '100k', '220R', 'LED', '6V'],
      },
      {
        id: 'mains-hum',
        pageRef: 'p. 29',
        title: { fr: 'Détecteur de câbles secteur 50 Hz', ar: 'كاشف أسلاك الكهرباء 50Hz', en: '50 Hz Mains Cable Detector' },
        summary: {
          fr: 'Approchez l’antenne du circuit imprimé d’un câble secteur sous tension (**sans le dénuder !**) : dès $2$ à $5\\,\\text{cm}$, les 3 étages captent le ronflement à $50\\,\\text{Hz}$ et activent le buzzer piézo.',
          ar: 'قرّب هوائي اللوحة من سلك كهرباء منزلي دون كشفه — على بُعد 2–5 cm تلتقط المراحل الثلاث طنين 50 Hz وتشغّل الصفارة.',
          en: 'Hold the PCB antenna 2–5 cm from a live AC cable (no stripping!) — all 3 stages pick up the 50 Hz hum and trigger the piezo.',
        },
        howItWorks: {
          fr: '### Le phénomène physique\nUn fil sous tension ($230\\,\\text{V}$ / $50\\,\\text{Hz}$) crée autour de lui un **champ électrique alternatif**, qui traverse le plâtre ou la gaine isolante.\n\n### La détection\nCe champ induit de minuscules impulsions sur l’antenne reliée à Q1. À chaque **demi-alternance positive**, les trois transistors conduisent en cascade : la LED et le buzzer piézo vibrent à $50\\,\\text{Hz}$ et indiquent précisément le trajet du fil.',
          ar: 'يشعّ أي سلك موصول بالكهرباء (230 V / 50 Hz) مجالاً كهربائياً متردداً حوله حتى عبر الجص أو الغلاف العازل. يرسل هذا المجال نبضات ضئيلة إلى هوائي Q1، وفي كل نصف موجة موجبة تنفتح المراحل الثلاث بالتتابع، فتهتز الـ LED وطنان البيزو بتردد 50 Hz لتدلّك بدقة على مسار السلك المخفي.',
          en: 'A live 230 V / 50 Hz wire radiates a tiny alternating electric field right through drywall or plastic insulation, coupling small pulses onto Q1’s antenna pad. On every positive half-cycle, all three stages switch on in cascade so the LED and piezo buzz at 50 Hz — pinpointing hidden wires without stripping a thing.',
        },
        components: ['3×BC547', '1M', '100k', '220R', 'Piezo + LED', 'Antenne PCB'],
      },
    ],
    prediction: {
      question: {
        fr: 'En associant deux transistors de gain $\\beta = 200$ en Darlington, le gain total vaut-il $400$ (addition) ou $40\\,000$ (multiplication) ?',
        ar: 'عند ربط ترانزستورين بتضخيم β = 200 في دارة دارلنغتون، هل يصبح التضخيم الكلي 400 أم 40 000؟',
        en: 'Wiring two β = 200 transistors in Darlington gives a total gain of 400 (sum) or 40,000 (product)?',
      },
      options: [
        { fr: '$400$ $(200 + 200)$', ar: '400 (نجمع التضخيمين)', en: '400 (200 + 200)' },
        { fr: '$40\\,000$ $(200 \\times 200)$', ar: '40 000 (نضرب التضخيمين)', en: '40,000 (200 × 200)' },
        { fr: '$200$ (le second n’amplifie pas)', ar: '200 (الثاني لا يضخّم)', en: '200 (second stage adds nothing)' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : $40\\,000$.** Tout le courant de sortie du premier transistor ($200 \\times I_B$) devient le **courant d’entrée** du second, qui le multiplie à nouveau par $200$ : $200 \\times 200 = 40\\,000$. Les gains **se multiplient**, ils ne s’additionnent pas.',
        ar: 'تيار الخرج من الترانزستور الأول (200 × I_B) يدخل بأكمله إلى قاعدة الثاني، فيضخّمه بدوره ٢٠٠ مرة أخرى: 200 × 200 = 40,000.',
        en: 'All of Q1’s output current (200 × I_B) feeds straight into Q2’s base, which multiplies it by another 200 — giving 200 × 200 = 40,000.',
      },
    },
    teacherNote: {
      fr: '**Précision importante.** Chaque jonction base-émetteur placée en série demande environ $0{,}6\\,\\text{V}$. Il faut donc au moins $1{,}2\\,\\text{V}$ pour 2 étages et $1{,}8\\,\\text{V}$ pour 3 étages :\n$$I_B = \\dfrac{V_{CC} - n \\cdot 0{,}6}{R_f}$$',
      ar: 'ملاحظة مهمة: تتطلب كل وصلة قاعدة-باعث على التوالي نحو 0.6 V، لذلك تحتاج الدارة إلى 1.2 V على الأقل لطابقين و1.8 V لثلاثة طوابق (I_B = (V_CC − n·0.6) / R_f).',
      en: 'Important detail: each Base–Emitter junction in series needs ~0.6 V, so you need at least 1.2 V for 2 stages and 1.8 V for 3 stages (I_B = (V_CC − n·0.6) / R_f).',
    },
  },
  {
    id: 5,
    slug: 'switches-sensors',
    pageRef: 'pp. 50–54, 71, 99, 120',
    title: {
      fr: '5. Interrupteurs, verrouillage et capteurs réels',
      ar: '٥. المفاتيح الذكية، التثبيت بالذاكرة والحساسات',
      en: '5. Smart Switches, Latching & Real Sensors',
    },
    subtitle: {
      fr: 'Applications concrètes du livre : interrupteur tactile ON/OFF, LDR, trigger de Schmitt et détecteur de claquement',
      ar: 'تطبيقات عملية من الكتاب: مفتاح اللمس ON/OFF، الحساس الضوئي LDR، قادح شميت والتصفيق',
      en: 'Real-world circuits from the book: ON/OFF touch latch, LDR, Schmitt trigger, and clap switch',
    },
    analogyTitle: {
      fr: 'De la commande progressive à la décision logique tout-ou-rien',
      ar: 'من التضخيم التناسبي إلى القرار المنطقي (تشغيل / إطفاء)',
      en: 'From Linear Control to Crisp On/Off Logic',
    },
    analogyText: {
      fr: 'En ajoutant une **boucle de rétroaction** (comme la résistance de $4{,}7\\,\\text{M}\\Omega$ de la p. 50) ou un **trigger de Schmitt** (p. 120), le transistor acquiert une forme de **mémoire** : il bascule franchement et **reste verrouillé** même après la disparition du signal de commande.',
      ar: 'بإضافة حلقة تغذية راجعة — مثل مقاومة 4M7 (ص ٥٠) — أو استخدام قادح شميت (ص ١٢٠)، يكتسب الترانزستور ذاكرة حقيقية: ينقلب بسرعة وحسم، ويبقى مقفلاً على حالته حتى بعد زوال الإشارة.',
      en: 'By adding a feedback loop — such as the 4M7 resistor (p. 50) or a Schmitt Trigger (p. 120) — a transistor circuit gains memory. It snaps cleanly from off to on and stays locked even after your signal disappears.',
    },
    theory: [
      {
        fr: '### Interrupteur tactile à verrouillage (p. 50)\n1. **Toucher ON** déclenche la paire de BC547, qui met en conduction le BC557.\n2. La sortie renvoie aussitôt un petit courant vers la base d’entrée par la résistance de $4{,}7\\,\\text{M}\\Omega$ : la lampe **reste allumée** toute seule.\n3. **Toucher OFF** ramène l’entrée à la masse grâce à un autre BC547 et coupe l’ensemble.',
        ar: 'مفتاح اللمس المُثبَّت (ص ٥٠): لمس لوح ON يشغّل زوج BC547 الذي يفتح بدوره BC557. وفوراً يعيد الخرج تياراً صغيراً إلى القاعدة عبر مقاومة 4M7 ليُبقي المصباح مضيئاً بعد رفع إصبعك. وعند لمس لوح OFF يسحب ترانزستور BC547 آخر المدخل نحو الأرضي ويُطفئ الدارة كاملة.',
        en: 'Latching Touch Switch (p. 50): touching ON triggers the BC547 pair, which turns on the BC557. The output immediately sends a trickle of current back to the input base through the 4M7 resistor to keep the lamp lit. Touching OFF pulls the input to ground via another BC547 and shuts everything off.',
      },
      {
        fr: '### Veilleuse à LDR et trigger de Schmitt (p. 71 et 120)\nLa photorésistance **ORP12** conduit bien en plein jour et présente une forte résistance dans l’obscurité : elle peut donc commander un relais ou une LED. Le **trigger de Schmitt** supprime tout clignotement gênant pendant la transition jour/nuit.',
        ar: 'المصباح الليلي بالـ LDR وقادح شميت (ص ٧١ و١٢٠): تمرّر المقاومة الضوئية ORP12 التيار بسهولة في النهار وتقاومه بشدة في الظلام لتشغيل مرحّل أو LED. ويضيف قادح شميت عتبتين متباعدتين حتى لا يرتعش المصباح عند الغسق.',
        en: 'LDR Night Light & Schmitt Trigger (pp. 71 & 120): the ORP12 photoresistor conducts well in daylight and turns high-resistance in the dark to switch a relay or LED. Adding a Schmitt Trigger prevents annoying flicker right at dusk.',
      },
    ],
    formula: '$I_B = \\dfrac{V_{in} - V_{BE}}{R_B}$',
    formulaVars: [
      { symbol: '$4{,}7\\,\\text{M}\\Omega$ (4M7)', meaning: { fr: 'Boucle de maintien (Touch Switch, p. 50)', ar: 'مقاومة التثبيت الراجعة (ص ٥٠)', en: 'Latching feedback resistor (p. 50)' }, unit: '$\\text{M}\\Omega$' },
      { symbol: 'ORP12', meaning: { fr: 'Photorésistance LDR (p. 71)', ar: 'مقاومة ضوئية LDR (ص ٧١)', en: 'ORP12 photoresistor LDR (p. 71)' }, unit: '$\\text{k}\\Omega$' },
    ],
    examples: [
      {
        id: 'touch-latch',
        pageRef: 'p. 50–51',
        title: { fr: 'Touch Switch ON/OFF (verrouillage 4M7)', ar: 'مفتاح اللمس ON/OFF بالتثبيت (ص ٥٠)', en: 'Touch Switch ON/OFF (4M7 Latch)' },
        summary: {
          fr: 'Testez les vraies pastilles ON et OFF de la page 50 : une simple impulsion sur ON **verrouille** la lampe grâce à la $4{,}7\\,\\text{M}\\Omega$, et OFF la coupe.',
          ar: 'جرّب لوحي ON وOFF من صفحة ٥٠ — لمسة خفيفة على ON تُقفل المصباح في وضع التشغيل بفضل 4M7، ولمسة على OFF تفصله تماماً.',
          en: 'Try the ON and OFF touch pads from p. 50 — a brief tap on ON latches the lamp via 4M7, and OFF shuts it right down.',
        },
        howItWorks: {
          fr: '### Mise en marche (ON)\n1. Un effleurement sur ON injecte quelques $\\mu\\text{A}$ dans le **Darlington** (2 × BC547).\n2. Le Darlington abaisse la base du PNP BC557, qui se met à conduire.\n\n### Verrouillage\nDès que la sortie monte à $+6\\,\\text{V}$, la résistance de $4{,}7\\,\\text{M}\\Omega$ renvoie environ $1\\,\\mu\\text{A}$ vers la base d’entrée : le montage **reste verrouillé tout seul**.\n\n### Arrêt (OFF)\nToucher OFF met en conduction le 3ᵉ BC547, qui force l’entrée à $0\\,\\text{V}$, **casse la boucle** et éteint la lampe.',
          ar: 'لمسة خفيفة على لوح ON تدخل بضعة ميكروأمبيرات إلى زوج دارلنغتون (2×BC547)، الذي يخفض جهد قاعدة PNP BC557 فيشغّله. وفور صعود خرجه إلى +6 V، تعيد مقاومة 4.7 MΩ نحو ~1 µA إلى قاعدة الدخل، فتظل الدارة مقفلة على التشغيل من تلقاء نفسها. وعند لمس لوح OFF يفتح BC547 الثالث ليسحب المدخل إلى 0 V، فتنكسر الحلقة وينطفئ المصباح.',
          en: 'A light tap on ON injects a few microamps into the 2×BC547 Darlington pair, pulling down the PNP BC557 base to turn it on. The instant its output rises to +6 V, the 4.7 MΩ resistor feeds ~1 µA back to the input base so the circuit latches itself on. Touching OFF triggers a third BC547 that shorts the input to 0 V, breaking the loop and turning the lamp off.',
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
          en: 'An ORP12 LDR drives a BC557 + BC547 pair to close a 12 V relay (protected by diode D1) as soon as light drops below your threshold.',
        },
        howItWorks: {
          fr: '### Le capteur : un pont diviseur\nLa LDR ORP12 et le potentiomètre de $1\\,\\text{M}\\Omega$ forment un **pont diviseur de tension** appliqué à la base du BC557.\n\n### En plein jour\nLa LDR a une **faible résistance** (environ $1\\,\\text{k}\\Omega$) et tire la base près de $+12\\,\\text{V}$ : le BC557 reste bloqué et le relais au repos.\n\n### À la tombée de la nuit\n1. La résistance de la LDR dépasse $100\\,\\text{k}\\Omega$.\n2. La base du BC557 descend sous $+11{,}4\\,\\text{V}$ : le BC557 conduit.\n3. Il sature le BC547, qui enclenche le relais $12\\,\\text{V}$ (protégé par la diode D1).\n\n[Note pédagogique : le seuil de $11{,}4\\,\\text{V}$ correspond à $12 - 0{,}6\\,\\text{V}$ : un PNP dont l’émetteur est au $+12\\,\\text{V}$ conduit dès que sa base descend de $0{,}6\\,\\text{V}$ sous l’émetteur.]',
          ar: 'تشكّل المقاومة الضوئية ORP12 مع المقاومة الضبطية 1 MΩ مقسّم جهد على قاعدة BC557. في ضوء النهار تكون مقاومة الـ LDR منخفضة (~1 kΩ)، فتسحب القاعدة قرب +12 V ويبقى BC557 مقفلاً والمرحّل في وضع السكون. وعند حلول الظلام تتجاوز مقاومة الـ LDR قيمة 100 kΩ، فيهبط جهد القاعدة دون +11.4 V، فيفتح BC557 ويشبع BC547 ليعمل مرحّل 12 V (المحمي بالدايود D1).',
          en: 'The ORP12 LDR and 1 MΩ potentiometer form a voltage divider feeding the BC557 base. In bright daylight, the LDR’s low resistance (~1 kΩ) pulls the base close to +12 V, keeping BC557 off and the relay relaxed. As darkness falls, the LDR climbs past 100 kΩ: the base drops below +11.4 V, turning on BC557, saturating BC547, and closing the 12 V relay (safely clamped by flyback diode D1).',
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
          en: 'Three BC547s sharing an emitter resistor — below 30% light the LED snaps on cleanly, and light must climb back to 55% to turn it off.',
        },
        howItWorks: {
          fr: '### Une bascule à deux seuils\nDeux BC547 partagent **la même résistance d’émetteur**, ce qui crée une bascule à deux seuils distincts : c’est l’**hystérésis**.\n\n### Le basculement\nAu crépuscule, dès que Q1 commence à se bloquer, Q2 prend immédiatement le relais et **décale la tension de l’émetteur commun**. Ce décalage verrouille le basculement :\n\n- la LED s’allume franchement **sous $30\\,\\%$** de lumière ;\n- elle ne s’éteint qu’**au-dessus de $55\\,\\%$** ;\n- entre les deux, l’état est conservé : la LED ne clignote jamais.',
          ar: 'يشترك ترانزستورا BC547 في مقاومة الباعث نفسها لصنع قلاب بعتبتين (هسترة). وعند الغسق، ما إن يبدأ Q1 بالانقطاع حتى يتولى Q2 القيادة فوراً ويغيّر جهد الباعث المشترك. هذا الانزياح الطفيف يثبّت الانقلاب: تشتعل الـ LED بوضوح تحت 30% إضاءة، ولا تنطفئ إلا إذا ارتفع الضوء مجدداً إلى 55%، دون أي وميض مزعج.',
          en: 'Two BC547 transistors share one emitter resistor to build a dual-threshold toggle (hysteresis). At dusk, the instant Q1 begins to turn off, Q2 takes over and shifts the shared emitter voltage. That clean step locks the transition: the LED snaps on below 30% light, yet light has to climb back up to 55% to turn it off — completely eliminating flicker.',
        },
        components: ['LDR ORP12', '3×BC547', '22k', '4k7', '330R', '6V'],
      },
      {
        id: 'clap-sound',
        pageRef: 'p. 54 & p. 99',
        title: { fr: 'Détecteur sonore (Clap Switch)', ar: 'مفتاح التصفيق والصوت (ص ٥٤ و٩٩)', en: 'Sound / Clap Switch' },
        summary: {
          fr: 'Un micro électret amplifié « pompe » des charges à travers une 1N4148 vers un condensateur de $10\\,\\mu\\text{F}$ (ou $100\\,\\mu\\text{F}$) : frappez dans vos mains pour allumer la LED temporairement !',
          ar: 'يضخ الميكروفون المكبَّر الشحنات عبر دايود 1N4148 إلى مكثف 10 µF (أو 100 µF) — صفّق بيديك ليضيء الـ LED مؤقتاً.',
          en: 'An amplified electret mic pumps charge through a 1N4148 into a 10 µF (or 100 µF) cap — clap your hands to light the LED briefly.',
        },
        howItWorks: {
          fr: '1. **Captation.** Le micro électret transforme le claquement de mains en un très faible **signal alternatif**.\n2. **Amplification.** Ce signal est transmis à Q1 par le condensateur de $100\\,\\text{nF}$, puis amplifié.\n3. **Redressement.** La diode 1N4148 ne laisse passer que les **crêtes positives** : elle charge très vite le condensateur de $10\\,\\mu\\text{F}$ et l’empêche de se vider en sens inverse.\n4. **Temporisation.** Cette charge maintient Q2 passant : la LED reste allumée quelques secondes, le temps que le $10\\,\\mu\\text{F}$ se décharge lentement.',
          ar: 'يحوّل ميكروفون الإلكتريت صوت التصفيق إلى إشارة مترددة ضئيلة يضخّمها Q1 عبر مكثف 100 nF. بعد ذلك يمرّر دايود 1N4148 القمم الموجبة فقط ليشحن مكثف 10 µF بسرعة كبيرة ويمنع تفريغه بالاتجاه المعاكس. وتُبقي هذه الشحنة الترانزستور Q2 موصِّلاً والـ LED مضيئة بضع ثوانٍ ريثما يتفرغ المكثف ببطء.',
          en: 'The electret mic turns a hand clap into a tiny AC pulse, which Q1 amplifies through a 100 nF coupling capacitor. Diode 1N4148 passes only the positive peaks, rapidly charging the 10 µF capacitor while blocking reverse leakage. That stored charge keeps Q2 conducting and the LED lit for a few seconds until the 10 µF cap gently discharges.',
        },
        components: ['Micro Électret', '2×BC547', '1N4148', '10u', '100n', '6V'],
      },
      {
        id: 'motor-relay',
        pageRef: 'p. 43',
        title: { fr: 'Commande de moteur et de relais avec diode D1', ar: 'تشغيل محرك أو مرحّل مع دايود الحماية', en: 'Motor & Relay Driver with Flyback D1' },
        summary: {
          fr: 'Un BC338 ($800\\,\\text{mA}$) pilote un moteur ou un relais $12\\,\\text{V}$. Remarquez la diode 1N4148 placée en parallèle sur la bobine : elle absorbe les pics de surtension à la coupure.',
          ar: 'يقود BC338 (حتى 800 mA) محركاً أو مرحّلاً 12 V — لاحظ دايود 1N4148 على التوازي مع الملف لامتصاص قمم الجهد العالية لحظة الفصل.',
          en: 'A BC338 (800 mA) drives a 12 V motor or relay — notice the 1N4148 diode across the coil to absorb turn-off voltage spikes.',
        },
        howItWorks: {
          fr: '### Commande\nLa résistance de $10\\,\\text{k}\\Omega$ fournit assez de courant de base pour **saturer** le transistor de puissance BC338 ($800\\,\\text{mA}$ max), qui relie le moteur ou le relais à la masse.\n\n### Protection à la coupure\nAu moment où le transistor se bloque, la bobine s’oppose à la variation de courant et crée une **forte surtension** sur le collecteur :\n$$V = -L\\,\\dfrac{dI}{dt}$$\nLa **diode de roue libre** D1 (1N4148), placée aux bornes de la bobine, dérive aussitôt ce pic vers le $+12\\,\\text{V}$ et protège le BC338.',
          ar: 'تؤمّن مقاومة 10 kΩ تيار قاعدة كافياً لفتح ترانزستور القدرة BC338 (حدّه الأقصى 800 mA) بالكامل وربط المحرك أو المرحّل بالأرضي. وعند الفصل المفاجئ، يردّ الملف بتوليد طفرة جهد قوية على المجمّع (V = −L·dI/dt). وهنا يتدخل دايود الحماية D1 (1N4148) الموضوع على الملف ليحوّل هذه الطفرة فوراً نحو خط +12 V ويحمي BC338.',
          en: 'The 10 kΩ resistor supplies enough base current to drive the power BC338 (rated to 800 mA) full-on, grounding the motor or relay coil. The instant it turns off, the coil reacts with a sharp inductive voltage kick at the collector (V = −L·dI/dt). Diode D1 (1N4148) wired across the coil safely routes that spike back to the +12 V rail, protecting the BC338.',
        },
        components: ['BC338', 'Relais / Moteur', '1N4148', '10k', '12V'],
      },
      {
        id: 'motor-pwm',
        pageRef: 'p. 62',
        title: { fr: 'Variateur de vitesse de moteur (MLI 3 V)', ar: 'متحكّم سرعة المحرك بالنبضات (ص ٦٢)', en: '3 V PWM Motor Speed Controller' },
        summary: {
          fr: 'Une paire BC557 + BC338 envoie des impulsions à pleine puissance au moteur $3\\,\\text{V}$ : il garde un fort couple de démarrage, même à basse vitesse.',
          ar: 'ثنائي BC557 + BC338 يرسل نبضات بكامل القوة إلى محرك 3 V ليحتفظ بعزم دوران قوي عند الإقلاع حتى في السرعات البطيئة.',
          en: 'A BC557 + BC338 pair sends full-power pulses to a 3 V motor, preserving strong starting torque even at slow speeds.',
        },
        howItWorks: {
          fr: '### Pourquoi ne pas utiliser une simple résistance ?\nFreiner le courant avec une résistance réduit aussi la tension disponible : à basse vitesse, le moteur **cale**.\n\n### La solution : la modulation de largeur d’impulsion (MLI / PWM)\nLa paire BC557 + BC338 et le condensateur de $100\\,\\mu\\text{F}$ produisent des **impulsions** :\n\n- chaque impulsion applique la **totalité des $3\\,\\text{V}$** disponibles pour lancer le rotor ;\n- puis le courant est brièvement coupé.\n\nEn réglant la **durée des impulsions**, on ajuste la vitesse en douceur tout en conservant un **couple élevé**.',
          ar: 'بدلاً من خنق التيار بمقاومة قد تُوقف المحرك عند السرعات البطيئة، يولّد الثنائي BC557 + BC338 مع المكثف 100 µF نبضات PWM. كل نبضة تعطي المحرك كامل جهد 3 V ليتغلب على الاحتكاك ويدور بسهولة، ثم تنقطع لحظة. وبضبط مدة هذه النبضات نتحكم في السرعة بسلاسة مع بقاء العزم مرتفعاً.',
          en: 'Instead of wasting power through a series resistor (which stalls the motor at low speeds), the BC557 + BC338 pair and 100 µF capacitor generate PWM pulses. Each pulse delivers the full 3 V supply to kick the rotor past friction, then pauses briefly. Adjusting pulse width lets you dial speed down smoothly without losing torque.',
        },
        components: ['BC557', 'BC338', '100u', '47R', '22k', 'Moteur 3V'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans le Touch Switch de la page 50, on touche brièvement les pastilles ON puis on retire le doigt. Pourquoi la lampe reste-t-elle allumée ?',
        ar: 'في مفتاح اللمس (ص ٥٠)، نلمس لوح ON لحظة ثم نرفع الإصبع. لماذا يظل المصباح مضيئاً؟',
        en: 'In the p. 50 Touch Switch, you briefly tap ON and lift your finger. Why does the lamp stay lit?',
      },
      options: [
        { fr: 'Le doigt laisse une charge statique sur la carte', ar: 'يترك الإصبع شحنة ساكنة على اللوحة', en: 'Your finger leaves static charge on the board' },
        { fr: 'La résistance 4M7 renvoie le courant de sortie vers l’entrée', ar: 'المقاومة 4M7 تُعيد جزءاً من تيار الخرج إلى قاعدة الدخل', en: 'The 4M7 resistor feeds output current back to the input' },
        { fr: 'Le BC557 reste bloqué mécaniquement', ar: 'يبقى BC557 مقفولاً ميكانيكياً', en: 'The BC557 locks mechanically' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : la résistance de $4{,}7\\,\\text{M}\\Omega$ renvoie le courant de sortie vers l’entrée.** Elle relie le collecteur de sortie (BC557) à la base d’entrée : une fois allumé, le circuit **s’auto-entretient** (« take the place of your finger », p. 50).',
        ar: 'تربط مقاومة 4.7 MΩ مجمّع الخرج (BC557) بقاعدة الدخل؛ وهكذا يغذّي المدار نفسه بنفسه بعد تشغيله («يحلّ محلّ إصبعك»، ص ٥٠) حتى تلمس لوح OFF.',
        en: 'The 4.7 MΩ resistor links BC557’s output collector back to the input base: once triggered, the circuit keeps itself powered (“taking the place of your finger,” p. 50).',
      },
    },
    teacherNote: {
      fr: '**Détail du livre (p. 50).** Toucher OFF active un BC547 qui tire la base de la paire Darlington vers $0\\,\\text{V}$ (« robs the super transistor of voltage ») et **casse la boucle de maintien**.',
      ar: 'تفصيل مهم من الكتاب (ص ٥٠): لمس لوح OFF يشغّل ترانزستور BC547 الذي يسحب قاعدة زوج دارلنغتون نحو 0 V («يسلب الترانزستور الفائق جهده»)، فيكسر حلقة التثبيت فوراً.',
      en: 'Book detail (p. 50): touching OFF turns on a BC547 that pulls the Darlington pair’s base down to 0 V (“robs the super transistor of voltage”), snapping the latch open.',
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
      en: 'How two transistors keep a steady rhythm without any integrated circuit',
    },
    analogyTitle: {
      fr: 'La balançoire électronique (multivibrateur astable)',
      ar: 'الأرجوحة الإلكترونية (المذبذب غير المستقر)',
      en: 'The Electronic Seesaw (Astable Multivibrator)',
    },
    analogyText: {
      fr: 'Deux transistors reliés **en croix** par deux condensateurs ne peuvent jamais conduire en même temps :\n\n1. Quand Q1 conduit, son condensateur bloque Q2 le temps de se charger.\n2. Puis Q2 bascule et bloque Q1 à son tour.\n3. Le va-et-vient recommence sans fin : c’est un **multivibrateur astable**.',
      ar: 'عند ربط ترانزستورين بشكل متقاطع بمكثفين، يستحيل أن يظلا شغّالين معاً. فعندما يوصّل Q1، يقطع مكثفُه التوصيلَ عن Q2 ريثما يُشحن. وحين يمتلئ ينقلب Q2 ليقطع Q1 بدوره، وهكذا تستمر الأرجوحة ذهاباً وإياباً بلا توقف.',
      en: 'Two transistors cross-coupled by two capacitors can never stay on at the same time. While Q1 conducts, its capacitor holds Q2 off until it finishes charging. Then Q2 flips on and cuts off Q1 in return — keeping the back-and-forth going endlessly.',
    },
    theory: [
      {
        fr: '### Robot Man : un clignotant à deux yeux\nDans « Robot Man » (p. 58 et 91), deux BC547, deux condensateurs de $100\\,\\mu\\text{F}$ et deux résistances de $10\\,\\text{k}\\Omega$ font clignoter les deux yeux rouges **en alternance**, à environ $1{,}4\\,\\text{Hz}$.\n\n[Note pédagogique : la formule du chapitre donne $f \\approx \\dfrac{1}{1{,}38 \\times 10\\,\\text{k}\\Omega \\times 100\\,\\mu\\text{F}} \\approx 0{,}72\\,\\text{Hz}$ pour un cycle complet. Chaque cycle comporte deux basculements (un par œil), soit environ $1{,}4$ basculements par seconde : c’est vraisemblablement ce que désigne la valeur de $1{,}4\\,\\text{Hz}$.]',
        ar: 'في مشروع «الرجل الآلي» (ص ٥٨ و٩١)، يتبادل ترانزستورا BC547 ومكثفا 100 µF ومقاومتا 10 kΩ وميضَ العينين الحمراوين بالتناوب بتردد يقارب 1.4 Hz.',
        en: 'In “Robot Man” (pp. 58 & 91), two BC547s, two 100 µF capacitors, and two 10 kΩ resistors blink the two red eyes alternately at around ~1.4 Hz.',
      },
      {
        fr: '### Chenillard et sons\n- **Chenillard à 3 LEDs — « Running Hole »** (p. 74–75) : trois étages montés en boucle font tourner un « trou » (une LED éteinte) d’une LED à l’autre.\n- **« Ticking Bomb / Siren »** (p. 48) : en associant un NPN et un PNP dans un montage audio, on obtient des clics secs ou une sirène !',
        ar: 'في «ملاحق المصابيح الثلاثي — Running Hole» (ص ٧٤–٧٥)، تدير ثلاث مراحل في حلقة مغلقة فراغاً مظلماً ينتقل من LED إلى أخرى. وبجمع NPN مع PNP للصوت («القنبلة الموقوتة / الصفارة»، ص ٤٨)، نحصل على نقرات متقطعة أو صفارة إنذار.',
        en: 'In the “3-LED Running Hole Chaser” (pp. 74–75), three stages wired in a ring chase a single dark gap from one LED to the next. Pairing an NPN and a PNP for audio (“Ticking Bomb / Siren,” p. 48) gives crisp clicks or a continuous siren.',
      },
    ],
    formula: '$f \\approx \\dfrac{1}{1{,}38 \\times R \\times C}$',
    formulaVars: [
      { symbol: '$f$', meaning: { fr: 'Fréquence d’oscillation', ar: 'تردد التذبذب', en: 'Oscillation frequency' }, unit: '$\\text{Hz}$' },
      { symbol: '$R$', meaning: { fr: 'Résistance de base (ex. $10\\,\\text{k}\\Omega$ à $220\\,\\text{k}\\Omega$)', ar: 'مقاومة القاعدة', en: 'Base resistor (e.g. 10k–220k)' }, unit: '$\\text{k}\\Omega$' },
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
          en: 'A 2×BC547 astable multivibrator — sweep resistor R from 4k7 to 47k and watch LED1/LED2 trade places on both board and scope.',
        },
        howItWorks: {
          fr: '### Le couplage croisé\nLes deux condensateurs de $100\\,\\mu\\text{F}$ relient **en croix** le collecteur de chaque transistor à la base de l’autre.\n\n### Un cycle de basculement\n1. **Q1 conduit** : son collecteur chute vers $0\\,\\text{V}$. Par le condensateur, cette chute pousse la base de Q2 à une tension négative (environ $-5{,}4\\,\\text{V}$) : Q2 se bloque et LED2 s’éteint.\n2. **Recharge** : pendant que LED1 brille, $R$ recharge le condensateur vers $+6\\,\\text{V}$, jusqu’à ramener la base de Q2 à $+0{,}6\\,\\text{V}$.\n3. **Basculement** : Q2 conduit brusquement, bloque Q1, et le cycle repart dans l’autre sens.\n\nLe rythme est fixé par $f \\approx \\dfrac{1}{1{,}38 \\cdot R \\cdot C}$.\n\n[Note pédagogique : la base descend à $-5{,}4\\,\\text{V}$ car un condensateur conserve la tension à ses bornes pendant un saut brusque : le collecteur passe de $\\approx +6\\,\\text{V}$ à $\\approx 0\\,\\text{V}$, donc la base, qui était à $+0{,}6\\,\\text{V}$, chute elle aussi d’environ $6\\,\\text{V}$.]',
          ar: 'يربط مكثفا 100 µF بشكل متقاطع مجمّعَ كل ترانزستور بقاعدة جاره. عندما يشتعل Q1 يهبط جهد مجمّعه قرب 0 V، فيدفع قاعدة Q2 نحو جهد سالب (~−5.4 V)، فينقطع Q2 وتنطفئ LED2. وأثناء إضاءة LED1 تعيد المقاومة R شحن المكثف نحو +6 V حتى ترفع قاعدة Q2 إلى +0.6 V. عند تلك اللحظة يشتعل Q2 فجأة ويقطع Q1، وتنقلب الدورة بالاتجاه المعاكس بإيقاع f ≈ 1 / (1.38·R·C).',
          en: 'Two 100 µF capacitors cross-couple each collector to the opposite base. When Q1 turns on, its collector plunges near 0 V and pushes Q2’s base negative (around ~−5.4 V), shutting Q2 off so LED2 goes dark. While LED1 glows, resistor R recharges that capacitor toward +6 V until Q2’s base reaches +0.6 V. Right then Q2 snaps on, cuts off Q1, and the flip-flop repeats at rhythm f ≈ 1 / (1.38·R·C).',
        },
        components: ['2×BC547', '2×100u', '2×10k', '2×330R', '2×LED', '6V'],
      },
      {
        id: 'chaser-3led',
        pageRef: 'p. 74–75',
        title: { fr: 'Chenillard 3 LEDs « Running Hole »', ar: 'ملاحق ٣ مصابيح «الثقب الجاري» (ص ٧٤)', en: '3-LED “Running Hole” Chaser' },
        summary: {
          fr: 'Boucle impaire de 3 transistors BC547 : à chaque instant, une onde de charge fait tourner l’état allumé/éteint en cercle.',
          ar: 'حلقة فردية من ٣ ترانزستورات BC547 — في كل لحظة تُدير موجة الشحن حالة الإطفاء والإضاءة في دائرة متواصلة.',
          en: 'An odd loop of 3 BC547 transistors — each charging wave chases the on/off state continuously around the circle.',
        },
        howItWorks: {
          fr: '### Une boucle de trois inverseurs\nTrois étages identiques (BC547 + $22\\,\\mu\\text{F}$ + $39\\,\\text{k}\\Omega$) forment une **boucle fermée** : Q1 → Q2 → Q3 → Q1.\n\n### Pourquoi le circuit ne s’arrête jamais\nLe nombre d’étages inverseurs est **impair** (3) : aucun état stable n’est possible.\n\n1. Un transistor conduit et bloque le suivant.\n2. Le troisième se trouve alors libéré.\n3. Il finit par faire basculer le premier lorsque son condensateur de $22\\,\\mu\\text{F}$ s’est déchargé dans la $39\\,\\text{k}\\Omega$.\n\nUne LED éteinte (le « trou ») tourne ainsi en cercle, sans fin.',
          ar: 'تشكّل ثلاث مراحل متطابقة (BC547 + 22 µF + 39 kΩ) حلقةً مغلقة: Q1 ← Q2 ← Q3 ← Q1. ولأن عدد مراحل العكس فردي (٣)، يستحيل على الدارة أن تتجمد في حالة ثابتة. فما إن يشتعل أحد الترانزستورات ويقطع التالي، حتى يتحرر الثالث ويقلب الأول بدوره عندما يتفرغ مكثفه 22 µF عبر 39 kΩ، وهكذا تدور LED مطفأة («الثقب») في حلقة لا تتوقف.',
          en: 'Three identical stages (BC547 + 22 µF + 39 kΩ) link into a closed ring: Q1 → Q2 → Q3 → Q1. Because there is an odd number of inverting stages (3), the circuit can never lock still. As soon as one transistor turns on and shuts off the next, the third stage frees up and flips the first once its 22 µF cap discharges through 39 kΩ — sending one dark LED (“the hole”) chasing smoothly around the ring.',
        },
        components: ['3×BC547', '3×22u', '3×39k', '3×1k', '3×LED', '6V'],
      },
      {
        id: 'siren-tick',
        pageRef: 'p. 48',
        title: { fr: 'Tic-tac et sirène NPN + PNP', ar: 'صوت الساعة والصفارة NPN+PNP (ص ٤٨)', en: 'NPN + PNP Tick-Tock & Siren' },
        summary: {
          fr: 'Montage BC547 + BC557 avec un condensateur de $2{,}2\\,\\mu\\text{F}$ et un haut-parleur de $8\\,\\Omega$. Activez le son pour entendre le rythme réglé par le potentiomètre, ou la sirène !',
          ar: 'دارة BC547 + BC557 مع مكثف 2u2 ومكبر صوت 8 Ω — فعّل الصوت لتسمع إيقاع المقاومة المتغيرة أو نغمة الصفارة.',
          en: 'A BC547 + BC557 pair with a 2.2 µF cap and 8 Ω speaker — turn on sound to hear the pot’s rhythm or siren sweep.',
        },
        howItWorks: {
          fr: '### Une paire qui conduit ensemble\nDans le clignotant à deux NPN, l’un des transistors conduit toujours. Ici, au contraire, la paire **BC547 (NPN) + BC557 (PNP)** conduit et se bloque **simultanément**.\n\n### Le cycle\n1. **Attente** : les deux transistors sont bloqués (consommation quasi nulle, $\\approx 0\\,\\text{mA}$) pendant que le condensateur se charge à travers le potentiomètre de $200\\,\\text{k}\\Omega$.\n2. **Déclenchement** : le seuil atteint, ils conduisent d’un coup et envoient une **brève impulsion** dans le haut-parleur de $8\\,\\Omega$.\n\n### Le son obtenu\n- avec $2{,}2\\,\\mu\\text{F}$ : un **tic-tac** ;\n- avec $100\\,\\text{nF}$ : une **note continue**.',
          ar: 'على عكس الومّاض ثنائي الـ NPN الذي يبقى أحد ترانزستوريه مضاءً دائماً، فإن ثنائي BC547 (NPN) + BC557 (PNP) يفتحان وينغلقان معاً! أثناء فترة الانتظار يكون كلاهما مقطوعاً (باستهلاك يقارب 0 mA) ريثما يشحن المكثف عبر المقاومة المتغيرة 200 kΩ. وفور بلوغ العتبة يفتح الاثنان دفعةً واحدة ليرسلا نبضة قصيرة إلى مكبر الصوت 8 Ω: تكتكة ساعة مع مكثف 2.2 µF، أو نغمة متواصلة مع 100 nF.',
          en: 'Unlike the twin-NPN flasher where one transistor is always on, the BC547 (NPN) + BC557 (PNP) pair switches ON and OFF together. During the quiet interval, both stay off (drawing nearly 0 mA) while the capacitor charges via the 200 kΩ pot. Once threshold hits, both snap on at once to fire a crisp pulse into the 8 Ω speaker — giving slow clock ticks with 2.2 µF or a steady tone with 100 nF.',
        },
        components: ['BC547', 'BC557', '2u2 / 100n', '200k pot', 'HP 8Ω', '9V'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans le clignotant à 2 transistors (p. 91), si l’on double la valeur des deux condensateurs ($100\\,\\mu\\text{F} \\rightarrow 220\\,\\mu\\text{F}$), comment évolue le clignotement ?',
        ar: 'في ومّاض الترانزستورين (ص ٩١)، إذا ضاعفنا سعة المكثفين (من 100µF إلى 220µF)، كيف يتغيّر الوميض؟',
        en: 'In the 2-transistor flasher (p. 91), if you double both capacitors (100 µF → 220 µF), what happens to the blink rate?',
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
        en: 'The switching period is proportional to R × C. A capacitor twice as large takes twice as long to charge and discharge, cutting the blink frequency in half.',
      },
    },
    teacherNote: {
      fr: '**Remarque du livre (p. 75).** Le chenillard « Running Hole » exige un **nombre impair** de transistors (3, 5, 7…). Avec un nombre pair, la boucle se figerait en deux moitiés statiques !',
      ar: 'ملاحظة مهمة (ص ٧٥): يتطلب ملاحق «Running Hole» عدداً فردياً من الترانزستورات (٣ أو ٥ أو ٧...)، لأن العدد الزوجي يُجمد الحلقة في نصفين ساكنين.',
      en: 'Design note (p. 75): the “Running Hole” chaser needs an odd number of transistors (3, 5, 7...); an even ring locks up into two frozen halves.',
    },
  },
  {
    id: 7,
    slug: 'boost-1v5',
    pageRef: 'pp. 34–38, 103, 105',
    title: {
      fr: '7. Allumer une LED de 3,4 V avec une pile de 1,5 V',
      ar: '٧. تشغيل LED من بطارية 1.5V واحدة (مضخة الشحنة والرفع)',
      en: '7. Lighting a 3.4 V LED from a Single 1.5 V Cell',
    },
    subtitle: {
      fr: '**Pompe de charge** capacitive et **surtension d’inductance** (Joule Thief)',
      ar: 'مضخة الشحنة السعوية والرفع الحثّي بالملف (Joule Thief)',
      en: 'Capacitive charge pump and inductive flyback boost (Joule Thief)',
    },
    analogyTitle: {
      fr: 'L’élévateur de tension : condensateur ou bobine',
      ar: 'مضاعِف الجهد بالمكثف أو بالملف المغناطيسي',
      en: 'Voltage Booster: Capacitor or Inductor',
    },
    analogyText: {
      fr: '### Le problème\nUne LED rouge demande au moins $1{,}7\\,\\text{V}$, et une LED blanche au moins $3{,}2\\,\\text{V}$ : une pile seule de $1{,}5\\,\\text{V}$ **ne peut jamais les allumer directement**.\n\n### Deux astuces du livre\n- **Empiler** un condensateur chargé en série avec la pile (p. 34) ;\n- **Couper brutalement** le courant d’une bobine pour créer un pic de tension (p. 36 et 103).',
      ar: 'تحتاج الـ LED الحمراء إلى 1.7 V على الأقل، والبيضاء إلى 3.2 V على الأقل، لذلك لا تستطيع بطارية 1.5 V وحدها إضاءتهما مباشرة. يقدّم الكتاب حيلتين ذكيتين: تكديس مكثف مشحون على التوالي (ص ٣٤)، أو قطع تيار ملفّ فجأة لتوليد نبضة جهد مرتفعة (ص ٣٦ و١٠٣).',
      en: 'A red LED needs at least 1.7 V and a white LED at least 3.2 V, so a single 1.5 V cell can never light them directly. The book shows two clever workarounds: stack a charged capacitor in series (p. 34), or snap off current through an inductor coil to create a voltage kick (pp. 36 & 103).',
    },
    theory: [
      {
        fr: '### Pompe de charge « LED on 1.5V Supply » (p. 34)\n1. **Phase A** : le condensateur de $1\\,\\mu\\text{F}$ se charge à environ $1{,}3\\,\\text{V}$.\n2. **Phase B** : le transistor ramène son pôle positif à $0\\,\\text{V}$. Le condensateur conservant sa tension, son pôle négatif passe à $-1\\,\\text{V}$.\n3. La LED voit alors : $1{,}5\\,\\text{V} - (-1\\,\\text{V}) = 2{,}5\\,\\text{V}$ !',
        ar: 'مضخة الشحنة «LED على 1.5 V» (ص ٣٤): في الطور A يُشحن مكثف 1 µF إلى ~1.3 V. وفي الطور B يسحب الترانزستور طرفه الموجب إلى 0 V، فيهبط طرفه السالب إلى −1 V، وبذلك يتلقى الـ LED فرقاً قدره 1.5 V − (−1 V) = 2.5 V!',
        en: 'Charge pump “LED on 1.5 V Supply” (p. 34): in Phase A, the 1 µF capacitor charges to ~1.3 V. In Phase B, the transistor pulls its positive side to 0 V, dropping its negative side to −1 V — so the LED sees 1.5 V − (−1 V) = 2.5 V.',
      },
      {
        fr: '### Torche $1{,}5\\,\\text{V}$ / Bike Flasher (p. 36–38 et 103)\n- **Transistor passant** : la bobine accumule de l’**énergie magnétique**.\n- **Transistor bloqué** : cette énergie est libérée brutalement et fait bondir la tension ($V = L \\cdot \\dfrac{dI}{dt}$), jusqu’à allumer la LED blanche.',
        ar: 'كشّاف 1.5 V وومّاض الدراجة (ص ٣٦–٣٨ و١٠٣): بينما يوصّل الترانزستور، يخزّن الملف طاقةً مغناطيسية. وما إن ينقطع فجأة حتى ينهار المجال المغناطيسي ويرفع الجهد بقوة (V = L·dI/dt) إلى أن تضيء الـ LED البيضاء.',
        en: '1.5 V Torch / Bike Flasher (pp. 36–38 & 103): while the transistor conducts, the coil stores magnetic energy. The instant it switches off, that collapsing field kicks the voltage upward (V = L·dI/dt) high enough to light a white LED.',
      },
    ],
    formula: '$V_{LED} = V_{batt} + |V_{boost}|$',
    formulaVars: [
      { symbol: '$V_{batt}$', meaning: { fr: 'Pile de $1{,}5\\,\\text{V}$ (même usée !)', ar: 'بطارية 1.5V (حتى الضعيفة)', en: '1.5 V cell (even worn!)' }, unit: '$\\text{V}$' },
      { symbol: '$V_{cap}\\ /\\ L \\cdot \\frac{dI}{dt}$', meaning: { fr: 'Surtension apportée par $C$ ou par $L$', ar: 'الجهد المضاف من المكثف أو الملف', en: 'Boost voltage from C or L' }, unit: '$+1$ à $+5\\,\\text{V}$' },
    ],
    examples: [
      {
        id: 'charge-pump',
        pageRef: 'p. 34–35',
        title: { fr: 'Pompe de charge 1,5 V → 2,5 V (schémas A et B)', ar: 'مضخة الشحنة 1.5V ← 2.5V (ص ٣٤)', en: '1.5 V → 2.5 V Charge Pump (A & B)' },
        summary: {
          fr: 'Basculez entre la phase A (charge du $1\\,\\mu\\text{F}$) et la phase B (addition des tensions dans la LED), ou laissez tourner en mode automatique !',
          ar: 'بدّل بين الطور A (شحن مكثف 1 µF) والطور B (جمع الجهدين داخل الـ LED)، أو اترك الدارة تعمل تلقائياً.',
          en: 'Switch between Phase A (charging 1 µF) and Phase B (stacking voltages across the LED), or let it run in auto mode.',
        },
        howItWorks: {
          fr: 'Un oscillateur à deux BC547 commande en boucle un 3ᵉ transistor.\n\n1. **Phase A — charge.** Le condensateur de $1\\,\\mu\\text{F}$ se charge entre $+1{,}5\\,\\text{V}$ et la masse, jusqu’à environ $1{,}3\\,\\text{V}$.\n2. **Phase B — décalage.** Le transistor relie brusquement la borne positive du condensateur à $0\\,\\text{V}$. La tension à ses bornes ne pouvant pas changer instantanément, sa borne négative chute à $-1{,}3\\,\\text{V}$ !\n3. **Addition.** La LED rouge voit $+1{,}5\\,\\text{V}$ d’un côté et $-1{,}3\\,\\text{V}$ de l’autre : environ $2{,}5\\,\\text{V}$ nets, ce qui suffit à la faire briller.\n\n[Note pédagogique : l’écart théorique serait $1{,}5 - (-1{,}3) = 2{,}8\\,\\text{V}$ ; la valeur nette d’environ $2{,}5\\,\\text{V}$ tient compte des chutes de tension dans les transistors et de la décharge partielle du condensateur pendant l’impulsion.]',
          ar: 'يشغّل مذبذب من ترانزستورَي BC547 الترانزستورَ الثالث في حلقة مستمرة. في الطور A، يُشحن مكثف 1 µF بين +1.5 V والأرضي إلى نحو ~1.3 V. وفي الطور B، يوصل الترانزستور طرفه الموجب فجأة بـ 0 V؛ وبما أن المكثف يحافظ على فرق الجهد بين طرفيه، يهبط طرفه السالب إلى −1.3 V. عندها ترى الـ LED الحمراء +1.5 V من جهة و−1.3 V من الجهة الأخرى (نحو 2.5 V إجمالاً)، وهو ما يكفي لتتوهج بوضوح.',
          en: 'A two-BC547 oscillator toggles the third transistor in a continuous loop. During Phase A, the 1 µF capacitor charges between +1.5 V and ground up to ~1.3 V. During Phase B, the transistor suddenly ties its positive terminal to 0 V; because a capacitor holds the voltage across its plates, its negative side plunges to −1.3 V. The red LED now sees +1.5 V on one lead and −1.3 V on the other (around 2.5 V net) — plenty to light it brightly.',
        },
        components: ['3×BC547', '1u', '2×10n', '100R', 'LED Rouge', '1.5V'],
      },
      {
        id: 'bike-flasher',
        pageRef: 'p. 36',
        title: { fr: 'Feu de vélo 1,5 V (bobine sans noyau, 2 LEDs)', ar: 'ومّاض دراجة 1.5V بملف هوائي (ص ٣٦)', en: '1.5 V Bike Flasher (Air Coil · 2 LEDs)' },
        summary: {
          fr: 'Une simple bobine à air (30 + 30 spires, sans ferrite !) et un condensateur de $10\\,\\mu\\text{F}$ font clignoter 2 LEDs blanches en série sous $1{,}5\\,\\text{V}$.',
          ar: 'ملف هوائي بسيط (30+30 لفة دون قلب فيريت!) ومكثف 10 µF يجعل مصباحَي LED أبيضين على التوالي يومضان من بطارية 1.5 V.',
          en: 'A simple air-core coil (30+30 turns, no ferrite!) and a 10 µF cap flash two series white LEDs from a 1.5 V cell.',
        },
        howItWorks: {
          fr: 'Le double bobinage (30 + 30 spires à air) fonctionne comme un petit **transformateur à réaction**.\n\n1. **Démarrage.** La résistance de $100\\,\\text{k}\\Omega$ et le condensateur de $10\\,\\mu\\text{F}$ mettent le BC547 en conduction.\n2. **Emballement.** Le courant augmente dans la bobine, ce qui renforce encore la commande de la base.\n3. **Coupure.** Quand le condensateur bloque le transistor d’un coup, le **champ magnétique s’effondre**.\n4. **Éclair.** Une pointe de plus de $6{,}5\\,\\text{V}$ allume brièvement les deux LEDs blanches en série (environ $3{,}3\\,\\text{V}$ chacune), avec une simple pile de $1{,}5\\,\\text{V}$.',
          ar: 'يعمل الملف المزدوج (30 + 30 لفة هوائية) كمحوّل تغذية راجعة صغير. في البداية تطلق مقاومة 100 kΩ ومكثف 10 µF الترانزستور BC547، فيرتفع التيار في الملف ويعزز إشارة القاعدة. وحين يمتلئ المكثف ويقطع الترانزستور فجأة، ينهار المجال المغناطيسي مولّداً قفزة تتجاوز 6.5 V تضيء لحظياً مصباحَي LED أبيضين على التوالي (~3.3 V لكل منهما) من بطارية 1.5 V واحدة.',
          en: 'The double air-core winding (30 + 30 turns) acts as a small feedback transformer. First, the 100 kΩ resistor and 10 µF capacitor start the BC547, ramping current through the coil while reinforcing the base drive. Once the capacitor blocks base current and snaps the transistor off, the collapsing magnetic field spikes past 6.5 V — briefly lighting both series white LEDs (~3.3 V each) from one 1.5 V cell.',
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
          en: 'With an F29 ferrite core (60t+40t) and a BC337 — high-frequency oscillation delivers a steady, bright white beam down to 0.85 V.',
        },
        howItWorks: {
          fr: '### Le rôle de la ferrite\nLe tore en ferrite F29 (60 + 40 spires) stocke **bien plus d’énergie magnétique** qu’une bobine à air : le BC337 oscille entre $30\\,\\text{kHz}$ et $100\\,\\text{kHz}$.\n\n### Le cycle\n1. **Phase ON** : la bobine emmagasine le courant de la pile.\n2. **Saturation** : dès que la ferrite sature, le BC337 se bloque.\n3. **Impulsion** : la bobine envoie une impulsion de plus de $3{,}4\\,\\text{V}$ directement dans la LED blanche.\n\nÀ cette fréquence, l’œil perçoit une **lumière parfaitement continue**, même avec une pile usée descendue à $0{,}85\\,\\text{V}$.',
          ar: 'يركّز قلب الفيريت الحلقي F29 (60 + 40 لفة) طاقةً مغناطيسية أكبر بكثير من الملف الهوائي، فيتذبذب BC337 بين 30 kHz و100 kHz. في كل طور توصيل يختزن الملف تيار البطارية، وما إن يتشبّع الفيريت ينقطع BC337 فيرسل الملف نبضة تفوق 3.4 V مباشرة إلى الـ LED البيضاء. وبهذه السرعة العالية ترى العين ضوءاً مستمراً تماماً، حتى مع بطارية مستهلكة هبط جهدها إلى 0.85 V.',
          en: 'The F29 ferrite toroid (60 + 40 turns) packs far more magnetic energy than an air-core coil, letting the BC337 oscillate at 30–100 kHz. During each ON pulse the coil stores current from the cell; as soon as the ferrite saturates, the BC337 snaps off and the coil fires a pulse above 3.4 V straight into the white LED. At that speed your eyes see a rock-steady light — even from a dying cell down at 0.85 V.',
        },
        components: ['BC337', 'Ferrite F29 60t+40t', '2k7', '10n', 'LED Blanche', '1.5V'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans le Bike Flasher / Joule Thief (p. 38 et 103), si l’on retire la LED blanche pendant que le circuit oscille, que risque le transistor ?',
        ar: 'في دارة رفع الجهد بالملف (ص ٣٨ و١٠٣)، ماذا يواجه الترانزستور إذا نزعتَ الـ LED البيضاء أثناء التذبذب؟',
        en: 'In the Bike Flasher / Joule Thief (pp. 38 & 103), if you remove the white LED while oscillating, what risks happening?',
      },
      options: [
        { fr: 'La tension de crête n’est plus absorbée : elle peut dépasser $25$ à $45\\,\\text{V}$ et détruire le transistor', ar: 'لا يجد جهد الذروة ما يمتصّه، وقد يتجاوز 25–45 V ويتلف الترانزستور', en: 'Unclamped spikes exceed 25–45 V and can destroy the transistor' },
        { fr: 'La pile se recharge instantanément', ar: 'تشحن البطارية نفسها فوراً', en: 'The battery recharges instantly' },
        { fr: 'Rien, la bobine reste à $1{,}5\\,\\text{V}$', ar: 'لا شيء، يبقى الجهد 1.5V', en: 'Nothing, coil stays at 1.5 V' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : la surtension peut détruire le transistor.** Le livre le signale explicitement (p. 40 et p. 103) : sans la LED pour absorber les pointes de tension et les **limiter à environ $3{,}4\\,\\text{V}$**, la bobine génère de $25\\,\\text{V}$ à $100\\,\\text{V}$ en circuit ouvert !',
        ar: 'يحذّر الكتاب صراحةً في ص ٤٠ و١٠٣: دون وجود الـ LED التي تمتص الطاقة وتحدّ القمم عند ~3.4 V، يولّد الملف في الدارة المفتوحة جهداً بين 25 V و100 V وقد يتلف الترانزستور.',
        en: 'The book explicitly warns on pp. 40 and 103: without the LED to absorb energy and clamp spikes near ~3.4 V, the open-circuit coil kicks between 25 V and 100 V.',
      },
    },
    teacherNote: {
      fr: '**Observation du livre (p. 37 et 103).** Notre œil est sensible à la **luminosité de crête** des impulsions rapides : à courant moyen égal, une LED alimentée par impulsions paraît donc **plus lumineuse** qu’en continu !',
      ar: 'ملاحظة مهمة من الكتاب (ص ٣٧ و١٠٣): تدرك أعيننا سطوع الذروة للنبضات السريعة، مما يجعل الـ LED النابضة تبدو أكثر إشراقاً عند نفس متوسط التيار.',
      en: 'Book insight (pp. 37 & 103): human eyes perceive the peak brightness of fast pulses, making a pulsed LED look brighter than a steady LED at the same average current.',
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
      en: '12.5 V–13.7 V charging hysteresis and active current regulation without waste',
    },
    analogyTitle: {
      fr: 'La zone mémoire (hystérésis) et la soupape de limitation',
      ar: 'نطاق الذاكرة (الهسترة) وصمّام تحديد التيار',
      en: 'Memory Zone (Hysteresis) & Current-Limiting Valve',
    },
    analogyText: {
      fr: '### Pourquoi une hystérésis ?\nSans **zone mémoire** (hystérésis), le relais d’un chargeur solaire claquerait sans arrêt autour de $13{,}7\\,\\text{V}$ !\n\n### Le fonctionnement\n- Le montage **coupe la charge à $13{,}7\\,\\text{V}$** ;\n- il **attend que la batterie redescende à $12{,}5\\,\\text{V}$** avant de reprendre ;\n- entre-temps, les $3{,}25\\,\\text{W}$ du panneau sont dissipés dans une **résistance de délestage** de $100\\,\\Omega$.',
      ar: 'دون منطقة ذاكرة (هسترة)، سيطقطق مرحّل الشاحن الشمسي ذهاباً وإياباً بلا توقف عند عتبة 13.7 V. يقطع هذا المدار الشحن عند 13.7 V وينتظر هبوط البطارية إلى 12.5 V قبل استئنافه، بينما تُصرَّف طاقة اللوح (3.25 W) مؤقتاً في مقاومة تفريغ قدرها 100 Ω.',
      en: 'Without a memory band (hysteresis), a solar relay would chatter back and forth endlessly around 13.7 V. This circuit cuts charging off at 13.7 V and waits until battery voltage drops to 12.5 V before resuming — safely routing the panel’s 3.25 W into a 100 Ω dump resistor in the meantime.',
    },
    theory: [
      {
        fr: '### Chargeur solaire $12\\,\\text{V}$ (p. 18)\nUn panneau de $18\\,\\text{V}$ ($28$ cellules $\\times\\ 0{,}6\\,\\text{V}$) est indispensable pour dépasser les $\\approx 15\\,\\text{V}$ nécessaires : tension d’une batterie pleine **plus** chute dans la diode.\n\nÀ $13{,}7\\,\\text{V}$, le BC547 fait basculer le relais K1 vers la résistance de $100\\,\\Omega$ / $5\\,\\text{W}$, qui dissipe :\n$$P = \\dfrac{18^2}{100} \\approx 3{,}24\\,\\text{W}$$',
        ar: 'الشاحن الشمسي 12 V (ص ١٨): لا غنى عن لوح شمسي بجهد 18 V (٢٨ خلية × 0.6 V) لتجاوز جهد البطارية المشحونة (~15 V) وهبوط الدايود. وعند بلوغ 13.7 V يحوّل الترانزستور BC547 المرحّل K1 نحو المقاومة 100 Ω / 5 W لتبديد القدرة الزائدة (P = 18²/100 ≈ 3.24 W).',
        en: '12 V Solar Charger (p. 18): an 18 V solar panel (28 cells × 0.6 V) is essential to clear both a full ~15 V battery and the diode drop. When the battery hits 13.7 V, the BC547 switches relay K1 over to a 100 Ω / 5 W resistor (P = 18²/100 ≈ 3.24 W).',
      },
      {
        fr: '### Source de courant constant (p. 45–46)\n1. Le courant traverse une résistance de mesure $R_{sense}$, qui développe une tension $I \\times R$.\n2. Dès que cette tension atteint $0{,}6\\,\\text{V}$, un BC547 conduit et **détourne le courant de base** du transistor de puissance.\n3. Le courant reste ainsi **fixé à environ $25\\,\\text{mA}$**, que l’alimentation fournisse $6\\,\\text{V}$ ou $15\\,\\text{V}$ !',
        ar: 'مصدر التيار الثابت (ص ٤٥–٤٦): ما إن يبلغ فرق الجهد على مقاومة القياس R_sense قيمة I × R = 0.6 V، حتى يفتح الترانزستور BC547 ليحوّل تيار القاعدة بعيداً عن الترانزستور الرئيسي. وبذلك يثبت التيار عند نحو ~25 mA سواء كان مصدر التغذية 6 V أو 15 V.',
        en: 'Constant Current Source (pp. 45–46): the moment voltage across sense resistor R_sense reaches I × R = 0.6 V, a BC547 shunts base drive away from the power transistor. That automatic feedback locks LED current steady around ~25 mA whether the supply is 6 V or 15 V.',
      },
    ],
    formula: '$P = \\dfrac{V^2}{R} \\quad \\big| \\quad I_{const} \\approx \\dfrac{0{,}6\\,\\text{V}}{R_{sense}}$',
    formulaVars: [
      { symbol: '$13{,}7\\,\\text{V}\\ /\\ 12{,}5\\,\\text{V}$', meaning: { fr: 'Seuils haut et bas (hystérésis)', ar: 'عتبتا الفصل وإعادة الشحن', en: 'High & low thresholds (Hysteresis)' }, unit: '$\\text{V}$' },
      { symbol: '$P_{dummy}$', meaning: { fr: 'Puissance dissipée ($18^2 / 100$)', ar: 'القدرة في الحِمل الوهمي', en: 'Dummy load dissipation (18² / 100)' }, unit: '$3{,}24\\,\\text{W}$' },
      { symbol: '$I_{const}$', meaning: { fr: 'Courant régulé (ex. $R = 22\\,\\Omega \\rightarrow 27\\,\\text{mA}$)', ar: 'التيار الثابت المضبوط بـ R2', en: 'Regulated current (e.g. 22 Ω → 27 mA)' }, unit: '$\\text{mA}$' },
    ],
    examples: [
      {
        id: 'solar-charger',
        pageRef: 'p. 18',
        title: { fr: 'Régulateur solaire à relais 12 V', ar: 'منظّم الشاحن الشمسي 12V (ص ١٨)', en: '12 V Relay Solar Regulator' },
        summary: {
          fr: 'Montez $V_{batt}$ jusqu’à $13{,}7\\,\\text{V}$ (le relais bascule vers la $100\\,\\Omega$, qui chauffe à $3{,}24\\,\\text{W}$), puis redescendez : la charge ne reprend qu’à $V_{batt} \\leq 12{,}5\\,\\text{V}$.',
          ar: 'ارفع جهد البطارية V_batt إلى 13.7 V فينقلب المرحّل نحو 100 Ω (التي تسخن بقدرة 3.24 W)، ثم اهبط بالجهد — لا يعود الشحن إلا عند ≤ 12.5 V.',
          en: 'Raise V_batt to 13.7 V (the relay switches to the 100 Ω load at 3.24 W), then lower it — charging stays off until V_batt drops to ≤ 12.5 V.',
        },
        howItWorks: {
          fr: '### Mesure de la tension\nLe potentiomètre de $1\\,\\text{k}\\Omega$ prélève une fraction de la tension de la batterie et l’applique à la base du BC547.\n\n### Les deux états\n- **Sous $13{,}7\\,\\text{V}$** : le transistor est bloqué ; le relais laisse passer le courant du panneau $18\\,\\text{V}$ vers la batterie.\n- **À $13{,}7\\,\\text{V}$** : le BC547 conduit et enclenche le relais. Le panneau est alors dévié vers la résistance de délestage de $100\\,\\Omega$ / $5\\,\\text{W}$ :\n$$P = \\dfrac{18^2}{100} = 3{,}24\\,\\text{W}$$\n\n### L’origine de l’hystérésis\nUn relais demande **moins de courant pour rester collé que pour s’enclencher**. La charge attend donc que la tension retombe à $12{,}5\\,\\text{V}$ avant de reprendre.',
          ar: 'يقيس مقسّم الجهد الضبطي 1 kΩ جهدَ البطارية ويرسله إلى قاعدة BC547. ما دام الجهد دون 13.7 V يظل الترانزستور مغلقاً ويسمح المرحّل بمرور تيار اللوح 18 V إلى البطارية. وعند بلوغ 13.7 V يفتح BC547 ويجذب المرحّل، فيُحوَّل تيار اللوح إلى مقاومة التفريغ 100 Ω / 5 W (P = 18²/100 = 3.24 W). ولأن المرحّل يحتاج تياراً أقل ليبقى مجذوباً مما يحتاجه عند بدء اللقط، ينتظر الشاحن هبوط البطارية إلى 12.5 V قبل إعادة الشحن.',
          en: 'The 1 kΩ trimmer monitors battery voltage and feeds a scaled sample to the BC547 base. Below 13.7 V the transistor stays off, and the resting relay sends the 18 V solar panel straight into the battery. At 13.7 V, BC547 turns on and pulls in the relay, diverting panel power into the 100 Ω / 5 W dump resistor (P = 18²/100 = 3.24 W). Because a relay needs less current to stay latched than to pull in, charging naturally waits until the battery drops back to 12.5 V.',
        },
        components: ['Panneau 18V (28 cel.)', 'BC547', 'Pot 1k', 'Relais 12V', '100R 5W', 'Batterie 12V'],
      },
      {
        id: 'constant-current',
        pageRef: 'p. 45–46',
        title: { fr: 'Source de courant constant (6 V à 15 V)', ar: 'مصدر التيار الثابت (ص ٤٥–٤٦)', en: 'Constant Current Source (6 V–15 V)' },
        summary: {
          fr: 'Faites varier la tension de $6\\,\\text{V}$ à $15\\,\\text{V}$ et choisissez $R_{sense}$ ($120\\,\\Omega$, $47\\,\\Omega$, $22\\,\\Omega$) : le BC547 régule automatiquement $I_{LED}$, sans qu’il faille recalculer la résistance !',
          ar: 'غيّر الجهد بين 6 V و15 V واختر R_sense (120R أو 47R أو 22R) — يثبّت BC547 تيار الـ LED تلقائياً دون أي إعادة حساب للمقاومة.',
          en: 'Vary the supply between 6 V and 15 V and choose R_sense (120R, 47R, 22R) — BC547 keeps I_LED rock-steady with no resistor math needed.',
        },
        howItWorks: {
          fr: '### Le chemin du courant\nTout le courant des LEDs traverse le transistor BD679, puis rejoint la masse à travers la résistance de mesure $R_{sense}$. Il y crée la tension :\n$$U_{sense} = I_{LED} \\times R_{sense}$$\n\n### La boucle de régulation\n1. La base du petit BC547 **surveille** cette tension $U_{sense}$.\n2. Dès qu’elle approche $0{,}6\\,\\text{V}$, le BC547 conduit et **détourne** le courant issu de la $10\\,\\text{k}\\Omega$, loin de la base du BD679.\n3. Ce frein automatique maintient le courant à :\n$$I_{const} \\approx \\dfrac{0{,}6\\,\\text{V}}{R_{sense}}$$\n\nCe résultat est indépendant de la tension de la batterie, qu’elle fournisse $6\\,\\text{V}$ ou $15\\,\\text{V}$.',
          ar: 'يمرّ كل تيار الـ LEDs عبر ترانزستور القدرة BD679 ثم إلى الأرضي عبر مقاومة الاستشعار R_sense، فينشأ عليها جهد U_sense = I_LED × R_sense. وتراقب قاعدة الترانزستور الصغير BC547 هذا الجهد باستمرار: فما إن يقترب من 0.6 V حتى يفتح BC547 ويسحب التيار القادم من 10 kΩ بعيداً عن قاعدة BD679. هذه الكبح الذاتي يُبقي التيار ثابتاً عند I_const ≈ 0.6 V / R_sense سواء كانت البطارية 6 V أو 15 V.',
          en: 'All LED current flows through power transistor BD679 and returns to ground through sense resistor R_sense, creating voltage U_sense = I_LED × R_sense. The small BC547 watches that voltage across its Base–Emitter junction. As soon as it nears 0.6 V, BC547 turns on and diverts current from the 10 kΩ resistor away from BD679’s base — automatically throttling current at I_const ≈ 0.6 V / R_sense from 6 V all the way to 15 V.',
        },
        components: ['BC547', 'BD679 / BC338', 'R_sense (22R–120R)', '10k', 'LEDs', '6–15V'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans le régulateur solaire (p. 18), la batterie vient d’atteindre $13{,}7\\,\\text{V}$ et le relais coupe la charge. Si la tension redescend ensuite à $13{,}0\\,\\text{V}$, le chargeur reprend-il ?',
        ar: 'في الشاحن الشمسي (ص ١٨)، وصل جهد البطارية إلى 13.7V فتوقف الشحن. إذا نزل الجهد إلى 13.0V، هل يعود الشحن؟',
        en: 'In the solar regulator (p. 18), the battery reaches 13.7 V and cuts off charging. If voltage drops to 13.0 V, does charging resume?',
      },
      options: [
        { fr: 'Oui, immédiatement sous $13{,}7\\,\\text{V}$', ar: 'نعم، يعود فوراً تحت 13.7V', en: 'Yes, right below 13.7 V' },
        { fr: 'Non, il reste coupé jusqu’à environ $12{,}5\\,\\text{V}$', ar: 'لا، يبقى متوقفاً حتى يهبط الجهد إلى ~12.5V', en: 'No, it stays off until ~12.5 V' },
        { fr: 'Il grille la batterie', ar: 'يحرق البطارية', en: 'It overcharges the battery' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : non.** C’est précisément le rôle de l’**hystérésis** du relais : à $13{,}0\\,\\text{V}$, la charge reste coupée pour laisser la batterie se reposer. Elle ne reprend qu’à environ $12{,}5\\,\\text{V}$ (p. 18).',
        ar: 'هذا هو بالضبط دور الهسترة في المرحّل: عند 13.0 V يبقى الشحن مقطوعاً لتستريح البطارية، ولا يعود للعمل إلا عندما يهبط الجهد إلى ~12.5 V (ص ١٨).',
        en: 'That is the exact job of relay hysteresis: at 13.0 V charging stays off so the battery can rest, and it only kicks back in once voltage drops to ~12.5 V (p. 18).',
      },
    },
    teacherNote: {
      fr: '**Écarts relevés dans le livre (p. 18).**\n\n- Le texte annonce « $3{,}25\\,\\text{W}$ », arrondi de $18^2/100 = 3{,}24\\,\\text{W}$.\n- Le schéma dessine **24 cellules**, alors que le texte précise lui-même qu’il en faut **28** pour atteindre $17$ à $18\\,\\text{V}$.',
      ar: 'تدقيق مفيد من الكتاب (ص ١٨): يكتب النص «3.25 W» تقريبًا للناتج الدقيق 18²/100 = 3.24 W، كما يرسم المخطط ٢٤ خلية شمسية بينما يصحح المؤلف نفسه في النص أن المطلوب ٢٨ خلية لبلوغ ~17–18 V.',
      en: 'Book notes (p. 18): the text rounds 18²/100 = 3.24 W to “3.25 W,” and the diagram draws 24 solar cells even though the text itself points out you need 28 cells to reach ~17–18 V.',
    },
  },
  {
    id: 9,
    slug: 'self-bias-challenge',
    pageRef: 'pp. 3 (D, E) & 6',
    title: {
      fr: '9. Défi d’ingénierie : polarisation à mi-tension',
      ar: '٩. تحدّي الهندسة: التحيّز الذاتي عند نصف الجهد',
      en: '9. Engineering Challenge: Mid-Rail Self-Bias',
    },
    subtitle: {
      fr: 'Régler $V_C = V_{CC}/2$ pour amplifier **sans écrêtage**',
      ar: 'ضبط V_C = V_CC / 2 للحصول على تكبير نقي دون قصّ (Clipping)',
      en: 'Setting V_C = V_CC / 2 for clean amplification without clipping',
    },
    analogyTitle: {
      fr: 'Le point de repos (point Q) : centrer l’oscillation',
      ar: 'نقطة التشغيل الوسطى: توسيط تأرجح الإشارة في المنتصف',
      en: 'The Quiescent Point (Q-Point): Centering the Swing',
    },
    analogyText: {
      fr: 'Pour qu’un signal sonore puisse **monter ET descendre** librement entre $0\\,\\text{V}$ et $5\\,\\text{V}$, il faut placer le collecteur **exactement au milieu** ($2{,}5\\,\\text{V}$) au repos.\n\nSi ce point de repos est trop haut ou trop bas, l’onde vient buter contre le « plafond » ou le « sol » : elle est **écrêtée** et donc déformée !',
      ar: 'لكي تصعد الإشارة الصوتية وتهبط بحرية بين 0 V و5 V، لا بد أن يستقر المجمّع في المنتصف تماماً (2.5 V) أثناء السكون. أما إذا كان مرتفعاً جداً أو منخفضاً جداً، فستصطدم الموجة بالسقف أو بالأرضية وتتشوّه.',
      en: 'For an audio signal to rise AND fall freely between 0 V and 5 V, the idle collector must sit right in the middle at 2.5 V. If it sits too high or too low, the wave crashes into the ceiling or floor and distorts.',
    },
    theory: [
      {
        fr: '### Le montage étudié\nDans cet **étage émetteur commun** (p. 3, Schéma E), on a $R_L = 22\\,\\text{k}\\Omega$ et $V_{CC} = 5\\,\\text{V}$. Le livre montre comment ajuster $R_B$ (autour de $2{,}2\\,\\text{M}\\Omega$) jusqu’à mesurer exactement $V_C = 2{,}5\\,\\text{V}$ sur le collecteur.\n\n[Schéma à insérer : étage émetteur commun NPN alimenté sous $V_{CC} = 5\\,\\text{V}$ ; $R_B$ entre $V_{CC}$ et la base, $R_L = 22\\,\\text{k}\\Omega$ entre $V_{CC}$ et le collecteur, émetteur à la masse ; courants $I_B$ et $I_C$ fléchés entrant dans le transistor ; tension $V_C$ fléchée de la masse vers le collecteur ; tension $I_C \\times R_L$ fléchée aux bornes de $R_L$.]',
        ar: 'في هذه المرحلة ذات الباعث المشترك (ص ٣، الشكل E)، لدينا R_L = 22 kΩ وV_CC = 5 V. ويوضّح الكتاب كيف نضبط R_B (حول 2.2 MΩ) إلى أن نقيس V_C = 2.5 V بدقة على المجمّع.',
        en: 'In this common-emitter stage (p. 3, Diagram E), R_L = 22 kΩ and V_CC = 5 V. The book shows how to tune R_B (around 2.2 MΩ) until collector voltage reads V_C = 2.5 V.',
      },
      {
        fr: '### Pourquoi viser le milieu ?\nCe centrage offre la **plus grande excursion possible sans déformation** : une sinusoïde injectée à l’entrée peut osciller pleinement, aussi bien vers le haut que vers le bas.',
        ar: 'يمنحك هذا التوسيط أكبر هامش ممكن للتكبير دون تشويه — فبمجرد حقن موجة جيبية AC، تستطيع التأرجح بكامل حريتها صعوداً وهبوطاً.',
        en: 'Centering the Q-point gives you the widest distortion-free swing possible — as soon as you feed in an AC sine wave, it can travel just as far up as down without clipping.',
      },
    ],
    formula: '$V_C = V_{CC} - I_C \\times R_L$',
    formulaVars: [
      { symbol: '$V_{CC}$', meaning: { fr: 'Tension d’alimentation', ar: 'جهد التغذية', en: 'Supply voltage' }, unit: '$5{,}0\\,\\text{V}$' },
      { symbol: '$R_L$', meaning: { fr: 'Résistance de charge (collecteur)', ar: 'مقاومة حِمل المجمّع', en: 'Collector load resistor' }, unit: '$22\\,\\text{k}\\Omega$' },
      { symbol: '$V_C$ cible', meaning: { fr: 'Demi-tension de repos idéale', ar: 'نصف الجهد المثالي', en: 'Ideal mid-rail voltage' }, unit: '$2{,}50\\,\\text{V}$' },
    ],
    examples: [
      {
        id: 'half-rail-challenge',
        pageRef: 'p. 3 & p. 6',
        title: { fr: 'Défi : ajuster R_B pour V_C = 2,50 V, puis test en alternatif', ar: 'التحدّي: ضبط R_B واختبار موجة AC', en: 'Challenge: Tune R_B for V_C = 2.50 V + AC Test' },
        summary: {
          fr: 'Ajustez $R_B$ pour viser $2{,}50\\,\\text{V}$ ($\\pm 0{,}10\\,\\text{V}$ pour obtenir 3 étoiles), puis activez le signal sinusoïdal d’entrée : l’écrêtage disparaît lorsque le point de repos est centré !',
          ar: 'اضبط R_B لاستهداف 2.50 V (ضمن ±0.10 V لنيل ٣ نجوم)، ثم فعّل الإشارة الجيبية على الدخل لترى اختفاء القصّ تماماً في المنتصف.',
          en: 'Adjust R_B to hit 2.50 V (within ±0.10 V for 3 stars), then turn on the AC sine input to watch clipping vanish right at center.',
        },
        howItWorks: {
          fr: 'Le calcul se fait en trois étapes :\n\n1. **Courant de base.** La résistance $R_B$ fixe le courant de repos :\n$$I_B = \\dfrac{5{,}0 - 0{,}6}{R_B}$$\n2. **Courant de collecteur.** Ce courant est amplifié : $I_C = \\beta \\cdot I_B$, et il traverse la charge $R_L = 22\\,\\text{k}\\Omega$.\n3. **Tension de collecteur.**\n$$V_C = 5{,}0 - I_C \\cdot 22\\,\\text{k}\\Omega$$\n\nAvec $R_B \\approx 2{,}2\\,\\text{M}\\Omega$, on obtient exactement $V_C = 2{,}50\\,\\text{V}$. Une onde alternative injectée à l’entrée dispose alors d’environ $\\pm 2{,}3\\,\\text{V}$ de marge, aussi bien vers le haut ($+5\\,\\text{V}$) que vers le bas ($0{,}2\\,\\text{V}$), sans être coupée.',
          ar: 'تحدّد مقاومة القاعدة R_B تيار الراحة I_B = (5.0 − 0.6) / R_B. يتضاعف هذا التيار ليصبح I_C = β·I_B عبر مقاومة الحمل R_L = 22 kΩ، مما يضع جهد المجمّع عند V_C = 5.0 − I_C·22 kΩ. وعند اختيار R_B ≈ 2.2 MΩ نحصل على V_C = 2.50 V بالضبط، فتستفيد الموجة الجيبية من هامش متساوٍ يبلغ نحو ±2.3 V صعوداً نحو +5 V وهبوطاً نحو 0.2 V دون أي قصّ.',
          en: 'Base resistor R_B sets the idle base current I_B = (5.0 − 0.6) / R_B. The transistor multiplies it into I_C = β·I_B through load resistor R_L = 22 kΩ, placing collector voltage at V_C = 5.0 − I_C·22 kΩ. At R_B ≈ 2.2 MΩ, V_C sits cleanly at 2.50 V — giving an AC sine wave roughly ±2.3 V of headroom toward +5 V and down to 0.2 V with zero clipping.',
        },
        components: ['BC547', 'R_L 22k', 'R_B ≈ 2M2', '5V'],
      },
    ],
    prediction: {
      question: {
        fr: 'Si vous diminuez la résistance de base $R_B$ (de $2{,}2\\,\\text{M}\\Omega$ vers $220\\,\\text{k}\\Omega$), que fait la tension de collecteur $V_C$ ?',
        ar: 'إذا صغّرتَ مقاومة القاعدة R_B (من 2.2MΩ إلى 220kΩ)، ماذا يحدث لجهد المجمّع V_C؟',
        en: 'If you lower base resistor R_B (from 2.2 MΩ down to 220 kΩ), what happens to collector voltage V_C?',
      },
      options: [
        { fr: '$V_C$ monte vers $5\\,\\text{V}$', ar: 'يرتفع V_C نحو 5V', en: 'V_C rises toward 5 V' },
        { fr: '$V_C$ descend vers $0{,}2\\,\\text{V}$', ar: 'يهبط V_C نحو 0.2V', en: 'V_C drops toward 0.2 V' },
        { fr: '$V_C$ reste fixé à $2{,}5\\,\\text{V}$', ar: 'يبقى V_C ثابتاً عند 2.5V', en: 'V_C stays fixed at 2.5 V' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : $V_C$ descend vers $0{,}2\\,\\text{V}$.** Le raisonnement suit une chaîne de causes :\n\n1. $R_B$ plus petite $\\Rightarrow$ $I_B$ plus grand ;\n2. $I_B$ plus grand $\\Rightarrow$ $I_C$ plus grand ;\n3. la chute de tension $I_C \\times R_L$ augmente ;\n4. donc $V_C = V_{CC} - I_C \\times R_L$ diminue nettement, jusqu’à la **saturation** ($0{,}2\\,\\text{V}$).',
        ar: 'تسمح المقاومة الأصغر R_B بدخول تيار قاعدة أكبر I_B. ونتيجةً لذلك يرتفع I_C، فيكبر الهبوط I_C × R_L، ويهبط الجهد V_C = V_CC − I_C × R_L بوضوح نحو التشبّع (0.2 V).',
        en: 'A smaller R_B lets more base current I_B flow in. That raises I_C, increases the drop I_C × R_L, and pushes V_C = V_CC − I_C × R_L sharply down toward saturation (0.2 V).',
      },
    },
    teacherNote: {
      fr: '[Note pédagogique : le livre (p. 3) ne précise ni $\\beta$ ni $V_{BE}$ dans ce paragraphe. En prenant $V_{BE} = 0{,}6\\,\\text{V}$ et $\\beta = 57$ (valeur typique à faible courant, $I_C \\approx 113\\,\\mu\\text{A}$) :\n$R_B = \\dfrac{5 - 0{,}6}{113{,}6\\,\\mu\\text{A} / 57} \\approx 2{,}2\\,\\text{M}\\Omega$, ce qui donne exactement $V_C = 2{,}50\\,\\text{V}$ !]',
      ar: 'ملاحظة تعليمية (ص ٣): لا يذكر الكتاب قيمة β أو V_BE في هذه الفقرة. وباستخدام V_BE = 0.6 V وβ = 57 (قيمة نموذجية عند تيار منخفض I_C ≈ 113 µA)، تعطي المعادلة R_B = (5 − 0.6) / (113.6 µA / 57) ≈ 2.2 MΩ أي V_C = 2.50 V تماماً.',
      en: 'Teaching note (p. 3): the text omits β and V_BE in this section. Using V_BE = 0.6 V and β = 57 (typical at low I_C ≈ 113 µA), R_B = (5 − 0.6) / (113.6 µA / 57) ≈ 2.2 MΩ lands right on V_C = 2.50 V.',
    },
  },
  {
    id: 10,
    slug: 'voltage-gain',
    pageRef: 'pp. 3, 5–6, 59–60',
    title: {
      fr: '10. Amplifier une tension : le gain A_v',
      ar: '١٠. تكبير الجهد: معامل التضخيم A_v',
      en: '10. Amplifying a Voltage: the Gain Factor A_v',
    },
    subtitle: {
      fr: 'De quelques millivolts à plusieurs volts : le gain dépend de $R_C$, de $r_e$ et de $R_E$',
      ar: 'من بضعة ميلي فولت إلى عدة فولتات: الكسب يتحدد بـ R_C و r_e و R_E',
      en: 'From a few millivolts to several volts: gain is set by R_C, r_e and R_E',
    },
    analogyTitle: {
      fr: 'Le levier : un petit geste en entrée, un grand mouvement en sortie',
      ar: 'الرافعة: حركة صغيرة في الدخل وحركة كبيرة في الخرج',
      en: 'The Lever: a Small Move In, a Big Move Out',
    },
    analogyText: {
      fr: 'Imaginez un **levier** dont le bras d’entrée est court et le bras de sortie très long : un déplacement de $5\\,\\text{mm}$ d’un côté fait bouger l’autre extrémité de $50\\,\\text{cm}$.\n\n- Le **rapport des bras**, c’est le gain $A_v$.\n- Le **signe moins** du transistor, c’est le levier qui bascule : quand l’entrée monte, la sortie descend.\n- Le levier ne peut pas sortir de la pièce : de même, la sortie **ne dépasse jamais les rails d’alimentation**.',
      ar: 'تخيّل رافعةً ذراعها عند المدخل قصير وذراعها عند المخرج طويل جداً: حركة صغيرة بمقدار 5 mm من جهة تحرّك الطرف الآخر 50 cm. النسبة بين الذراعين هي الكسب A_v، وإشارة الناقص تعني أن الرافعة تنعكس كالأرجوحة — كلما ارتفع الدخل انخفض الخرج. وكما لا تستطيع الرافعة الخروج من الغرفة، لا يتجاوز الخرج أبداً حدود جهد التغذية.',
      en: 'Picture a lever with a short input arm and a long output arm: nudging one end 5 mm swings the far end 50 cm. The ratio between the arms is your gain A_v. The transistor’s minus sign works like a seesaw — when the input goes up, the output goes down — and just like a lever confined to a room, the output can never swing past the power supply rails.',
    },
    theory: [
      {
        fr: '## Qu’est-ce qu’amplifier ?\nAmplifier, c’est obtenir en sortie **le même signal, mais plus grand**. Le facteur d’agrandissement s’appelle le **gain en tension** :\n$$A_v = \\dfrac{V_{out}}{V_{in}}$$\nExemple : $A_v = 100$ signifie que $5\\,\\text{mV}$ à l’entrée deviennent $0{,}5\\,\\text{V}$ en sortie. En décibels : $20 \\log_{10} 100 = 40\\,\\text{dB}$.',
        ar: 'التكبير يعني الحصول في الخرج على الإشارة نفسها بحجم أكبر، ويُعرف معامل التكبير بكسب الجهد A_v = V_out ÷ V_in. فعندما يكون A_v = 100، تتحوّل إشارة 5 mV في الدخل إلى 0.5 V في الخرج (أو 40 dB = 20·log₁₀ 100 بالديسيبل).',
        en: 'To amplify a signal means reproducing the exact same wave at a larger scale. That scaling factor is voltage gain: A_v = V_out ÷ V_in. For instance, a gain of A_v = 100 turns a 5 mV input into 0.5 V at the output (20·log₁₀ 100 = 40 dB).',
      },
      {
        fr: '## Comment le transistor amplifie-t-il ?\n1. Une petite variation de $V_{in}$ (sur la base) provoque une variation plus grande du courant $I_C$.\n2. Ce courant traverse la résistance $R_C$ et y crée une chute de tension : $V_{RC} = I_C \\times R_C$.\n3. Quand $I_C$ augmente, cette chute augmente, donc $V_{out} = V_{CC} - V_{RC}$ **diminue**.\n\nC’est pourquoi la sortie est **inversée** : quand l’entrée monte, la sortie descend. C’est l’origine du signe $-$ dans $A_v$.',
        ar: 'كيف يحقّق الترانزستور ذلك؟ يُحدث تغيّر طفيف في جهد القاعدة V_in تغيّراً أكبر في تيار المجمّع I_C. ويمرّ هذا التيار عبر مقاومة R_C مسبباً هبوط جهد V_RC = I_C × R_C. وحين يرتفع I_C يزداد هذا الهبوط، فيهبط جهد الخرج V_out = V_CC − V_RC. ولهذا يكون الخرج مقلوب الطور دائماً — يرتفع الدخل فينخفض الخرج، وهو ما يعبّر عنه السالب في A_v.',
        en: 'How does the transistor pull this off? A tiny wiggle in base voltage V_in produces a much larger change in collector current I_C. That current flows through R_C and drops a voltage V_RC = I_C × R_C. Whenever I_C rises, the drop grows and V_out = V_CC − V_RC falls — which explains why the output is inverted (the minus sign in A_v).',
      },
      {
        fr: '## Quelle est la valeur du gain ?\nLe transistor se comporte comme s’il possédait une petite **résistance interne d’émetteur** :\n$$r_e \\approx \\dfrac{26\\,\\text{mV}}{I_C}$$\n(plus $I_C$ est grand, plus $r_e$ est petite). Le gain vaut alors :\n$$A_v \\approx -\\dfrac{R_C}{r_e}$$\n\n**Exemple (chapitre 9)** : $I_C = 114\\,\\mu\\text{A}$ et $R_C = 22\\,\\text{k}\\Omega$ donnent $r_e \\approx 227\\,\\Omega$, donc $A_v \\approx -96$.\n\n### Deux défauts\n- le gain **change si $I_C$ change** (température, dispersion entre transistors) ;\n- le signal **se déforme** dès que $V_{in}$ dépasse environ $10\\,\\text{mV}$.',
        ar: 'وكم يبلغ هذا الكسب؟ يتصرف الترانزستور كأن بداخله مقاومة باعث صغيرة r_e ≈ 26 mV ÷ I_C (تقلّ كلما زاد I_C)، ومنها يكون الكسب A_v ≈ −R_C ÷ r_e. ففي مثال الفصل ٩ (I_C = 114 µA وR_C = 22 kΩ) نحصل على r_e ≈ 227 Ω وكسب A_v ≈ −96. لكن لهذا التصميم عيبان: يتغير الكسب مع تغير I_C أو الحرارة أو استبدال الترانزستور، وتتشوه الموجة إذا تجاوز V_in نحو 10 mV.',
        en: 'How large is the gain? Inside, the transistor acts as if it has a small internal emitter resistance r_e ≈ 26 mV ÷ I_C (larger current gives smaller r_e), setting gain to A_v ≈ −R_C ÷ r_e. In Chapter 9’s circuit (I_C = 114 µA, R_C = 22 kΩ), r_e is ~227 Ω, giving A_v ≈ −96. Two drawbacks remain: gain drifts with I_C, temperature, or transistor swaps, and the wave distorts as soon as V_in tops ~10 mV.',
      },
      {
        fr: '## La solution : la résistance d’émetteur $R_E$\nEn ajoutant une résistance $R_E$ sur l’émetteur, le gain devient :\n$$A_v \\approx -\\dfrac{R_C}{r_e + R_E}$$\nIl **diminue**, mais il dépend surtout de résistances (stables), et la **déformation diminue**.\n\n### La contre-réaction du pré-ampli (p. 60)\nLe pré-ampli du livre va plus loin : une **contre-réaction** ($R_F$ et $R_E$) fixe le gain à :\n$$A_v = 1 + \\dfrac{R_F}{R_E} \\approx 100$$\n\n**Limite** : la sortie ne peut pas dépasser l’alimentation (environ $\\pm 4\\,\\text{V}$ sous $9\\,\\text{V}$) ; $V_{in}$ doit donc rester sous $\\approx 40\\,\\text{mV}$.\n\n*Remarque (p. 59)* : le micro dynamique y est monté en **base commune**, montage qui n’inverse pas le signal.',
        ar: 'الحل العملي هو إضافة مقاومة R_E على الباعث، ليصبح الكسب A_v ≈ −R_C ÷ (r_e + R_E). صحيح أن الكسب ينخفض قليلاً، لكنه يستقر لأنه يعتمد على مقاومتين ثابتتين وتقلّ نسبة التشويه بشدة. ويذهب مضخّم الميكروفون في الكتاب (ص ٦٠) خطوةً أعمق: إذ تُثبّت التغذية العكسية (R_F وR_E) الكسب عند 1 + R_F ÷ R_E ≈ 100. ومع ذلك يظل الخرج محصوراً ضمن حدود البطارية (≈ ±4 V عند 9 V)، لذا يجب أن يبقى الدخل دون ≈ 40 mV. (وفي ص ٥٩ يعمل الميكروفون الديناميكي بتوصيل قاعدة مشتركة دون عكس للطور.)',
        en: 'The fix is adding an emitter resistor R_E, which turns the gain formula into A_v ≈ −R_C ÷ (r_e + R_E). Gain is lower, yet it now depends mainly on stable resistors and distortion drops sharply. The book’s mic pre-amp (p. 60) goes even further: negative feedback via R_F and R_E locks gain at 1 + R_F ÷ R_E ≈ 100. Since output can still never swing beyond the supply rails (around ±4 V on 9 V), keep V_in below ~40 mV. (On p. 59, a dynamic mic runs in common-base mode with no phase inversion.)',
      },
      {
        fr: '## Comment lire la platine\n- **Pointillés jaunes** : le courant, du $+$ vers $0\\,\\text{V}$. Plus ils défilent vite, plus le courant est fort.\n- **Flèches ▲** : les tensions. Elles sont toujours mesurées par rapport à $0\\,\\text{V}$ et pointent vers le potentiel le plus élevé.\n- **Couleurs** : $V_{in}$ en bleu, $V_{out}$ en orange.\n- **Bandeau « Que se passe-t-il quand $V_{in}$ monte ? »** (sous la platine) : il déroule la chaîne de causes et d’effets avec les valeurs réelles.',
        ar: 'قراءة لوحة التجربة: تُظهر النقاط الصفراء المتحركة مسار التيار من + نحو 0 V، وكلما أسرعت كان التيار أكبر. أمّا الأسهم ▲ فتشير إلى الجهود المقاسة دائماً بالنسبة إلى 0 V وتتجه نحو الجهد الأعلى — يظهر V_in بالأزرق وV_out بالبرتقالي. وأسفل اللوحة، يتابع الشريط «ماذا يحدث عندما يرتفع V_in؟» سلسلة السبب والنتيجة لحظة بلحظة بالأرقام الحقيقية.',
        en: 'How to read the board: yellow moving dots trace current from + to 0 V — the faster they flow, the higher the current. The ▲ arrows indicate voltages measured relative to 0 V, pointing toward the higher potential, with V_in in blue and V_out in orange. Just beneath the board, the “What happens when V_in rises?” banner walks you through cause and effect with live figures.',
      },
    ],
    formula: '$A_v = \\dfrac{V_{out}}{V_{in}} \\approx -\\dfrac{R_C}{r_e + R_E}$',
    formulaVars: [
      { symbol: '$A_v$', meaning: { fr: 'Gain en tension (négatif = sortie inversée)', ar: 'كسب الجهد (سالب = خرج معكوس)', en: 'Voltage gain (negative = inverted output)' }, unit: '$\\times$' },
      { symbol: '$R_C$', meaning: { fr: 'Résistance de collecteur (charge)', ar: 'مقاومة المجمّع (الحِمل)', en: 'Collector (load) resistor' }, unit: '$\\text{k}\\Omega$' },
      { symbol: '$r_e$', meaning: { fr: 'Résistance interne d’émetteur $\\approx 26\\,\\text{mV} / I_C$', ar: 'مقاومة الباعث الداخلية ≈ 26 mV / I_C', en: 'Internal emitter resistance ≈ 26 mV / I_C' }, unit: '$\\Omega$' },
      { symbol: '$R_E$', meaning: { fr: 'Résistance d’émetteur ajoutée ($0$ = aucune)', ar: 'مقاومة الباعث المضافة (0 = بدونها)', en: 'Added emitter resistor (0 = none)' }, unit: '$\\Omega$' },
    ],
    examples: [
      {
        id: 'ce-gain',
        pageRef: 'p. 3 (E) & pp. 5–6',
        title: { fr: 'Étage émetteur commun : A_v = −R_C / r_e', ar: 'مرحلة الباعث المشترك: A_v = −R_C / r_e', en: 'Common-Emitter Stage: A_v = −R_C / r_e' },
        summary: {
          fr: 'Le montage du livre (schéma E, $5\\,\\text{V}$). Faites varier le courant de repos $I_C$ et observez le gain suivre. Augmentez ensuite $V_{in}$ : la sortie se déforme, puis s’écrête.',
          ar: 'دارة الكتاب (الشكل E، 5 V) — غيّر تيار الراحة I_C وشاهد الكسب يتبعه، ثم ارفع V_in لتلاحظ كيف تتشوه الإشارة وتنقصّ عند الحدود.',
          en: 'The book’s circuit (Diagram E, 5 V) — vary rest current I_C to see the gain shift, then raise V_in to watch the wave distort and clip.',
        },
        howItWorks: {
          fr: '1. **Au repos** : $I_C \\approx 114\\,\\mu\\text{A}$ traverse $R_C = 22\\,\\text{k}\\Omega$, soit une chute de $2{,}5\\,\\text{V}$. Donc $V_C \\approx 2{,}5\\,\\text{V}$ (la moitié de $5\\,\\text{V}$).\n2. **Signal d’entrée** : $5\\,\\text{mV}$ sur la base font varier $I_C$ d’environ $\\pm 24\\,\\mu\\text{A}$.\n3. **Signal de sortie** : cette variation traverse $R_C$ et fait varier $V_C$ d’environ $\\pm 0{,}5\\,\\text{V}$, **en sens inverse**.\n\n**Gain** : $0{,}5\\,\\text{V} \\div 5\\,\\text{mV} \\approx 96$.\n\n- Si l’on réduit $I_C$ à $57\\,\\mu\\text{A}$, $r_e$ double et le gain tombe à $48$.\n- Si $V_{in}$ devient trop grand, la sortie se déforme, puis touche les rails et **s’écrête**.\n\n[Note pédagogique : $22\\,\\text{k}\\Omega \\times 24\\,\\mu\\text{A} \\approx 0{,}53\\,\\text{V}$, ce qui justifie la variation de sortie d’environ $\\pm 0{,}5\\,\\text{V}$.]',
          ar: '١) أثناء الراحة، يمر تيار I_C ≈ 114 µA عبر R_C = 22 kΩ ليُحدث هبوطاً قدره 2.5 V، فيستقر V_C عند ≈ 2.5 V (نصف 5 V). ٢) تُحدث إشارة دخل صغيرة 5 mV على القاعدة تغيّراً في I_C بنحو ±24 µA. ٣) ويمرّ هذا التغيّر عبر R_C ليحرّك V_C بنحو ±0.5 V في الاتجاه المعاكس، أي بكسب 0.5 V ÷ 5 mV ≈ 96. وإذا خفّضنا I_C إلى 57 µA تتضاعف r_e ويهبط الكسب إلى 48، وإذا زاد V_in كثيراً تتشوه الإشارة ثم تلامس حدّي التغذية وتُقصّ.',
          en: '1) At idle, I_C ≈ 114 µA flows through R_C = 22 kΩ, dropping 2.5 V so V_C sits at ≈ 2.5 V (half of 5 V). 2) A tiny 5 mV wiggle on the base varies I_C by roughly ±24 µA. 3) Flowing through R_C, that change swings V_C by about ±0.5 V in the opposite direction — giving a gain near 0.5 V ÷ 5 mV ≈ 96. Cut I_C to 57 µA and r_e doubles, dropping gain to 48; push V_in too high and the wave bends before hitting the rails and clipping.',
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
          en: 'The same stage at 9 V with V_in = 20 mV — step R_E through 0, 47, 100, 220, and 470 Ω to watch gain drop as the waveform turns cleaner.',
        },
        howItWorks: {
          fr: '1. **$R_E = 0$** : gain $\\approx -154$, mais $20\\,\\text{mV}$ c’est trop pour le transistor seul : la sortie est déformée (distorsion $\\approx 19\\,\\%$).\n2. **$R_E = 100\\,\\Omega$** : gain $\\approx -60$, distorsion $\\approx 3\\,\\%$.\n3. **$R_E = 470\\,\\Omega$** : gain $\\approx -19$, distorsion $\\approx 0{,}3\\,\\%$.\n\nOn **échange du gain contre de la qualité**. Quand $R_E$ est grande devant $r_e$ (environ $65\\,\\Omega$ ici), le gain se réduit à un simple **rapport de deux résistances** :\n$$A_v \\approx -\\dfrac{R_C}{R_E}$$',
          ar: '١) عند R_E = 0: يبلغ الكسب ≈ −154، لكن 20 mV كبيرة على الترانزستور وحده فتظهر نسبة تشويه عالية (≈ 19%). ٢) عند R_E = 100 Ω: يصبح الكسب ≈ −60 وينخفض التشويه إلى ≈ 3%. ٣) عند R_E = 470 Ω: يصبح الكسب ≈ −19 ويتراجع التشويه إلى ≈ 0.3% فقط. وهكذا نبادل بعض الكسب بنقاء الإشارة؛ ومتى كانت R_E كبيرة مقارنة بـ r_e (≈ 65 Ω هنا)، يصبح الكسب ببساطة −R_C ÷ R_E — أي نسبةً دقيقة بين مقاومتين.',
          en: '1) With R_E = 0, gain reaches ≈ −154, but 20 mV overdrives the bare junction and creates heavy distortion (≈ 19%). 2) With R_E = 100 Ω, gain settles at ≈ −60 and distortion falls to ≈ 3%. 3) With R_E = 470 Ω, gain is ≈ −19 and distortion drops to ≈ 0.3%. We intentionally trade raw gain for signal purity — once R_E is large compared to r_e (≈ 65 Ω here), gain simplifies cleanly to −R_C ÷ R_E, a reliable resistor ratio.',
        },
        components: ['BC547', 'R_C 10k', 'R_E 0–470 Ω', '9V'],
      },
      {
        id: 'book-preamp',
        pageRef: 'p. 60',
        title: { fr: 'Pré-ampli micro du livre : gain 100 = 10 kΩ / 100 Ω', ar: 'مضخّم الميكروفون الأولي: الكسب ١٠٠ = 10k / 100Ω', en: 'The Book’s Mic Pre-Amp: Gain 100 = 10 kΩ / 100 Ω' },
        summary: {
          fr: 'Le pré-ampli micro du livre (p. 60) : deux transistors et une contre-réaction. Modifiez $R_F$ et $R_E$ : le gain suit le rapport des deux résistances.',
          ar: 'مضخّم الميكروفون من الكتاب (ص ٦٠) — ترانزستوران مع تغذية عكسية، وكلما غيّرت R_F وR_E يتبع الكسب مباشرة نسبة المقاومتين.',
          en: 'The book’s mic pre-amp (p. 60) — two transistors plus negative feedback where changing R_F and R_E locks gain directly to their ratio.',
        },
        howItWorks: {
          fr: '### Le principe de la contre-réaction\nQ1 et Q2 ont ensemble un gain **énorme**. La résistance $R_F$ ramène une partie de la sortie sur l’émetteur de Q1 : cette **contre-réaction** freine le gain et le fixe, quels que soient les transistors, à :\n$$A_v = 1 + \\dfrac{R_F}{R_E} = 1 + \\dfrac{10\\,\\text{k}\\Omega}{100\\,\\Omega} \\approx 101$$\n\nLa simulation donne $99$, en supposant un gain sans contre-réaction de $5000$ (le livre ne donne pas cette valeur).\n\n### Ce qu’on observe\n- $5\\,\\text{mV}$ deviennent $\\approx 0{,}5\\,\\text{V}$, **en phase** avec l’entrée.\n- Au-delà de $\\approx 40\\,\\text{mV}$ en entrée, la sortie touche les rails ($\\pm 4\\,\\text{V}$) et s’écrête.\n- Avec $R_F = 47\\,\\text{k}\\Omega$, le gain monte vers $430$ : la contre-réaction devient moins précise.\n\n[Note pédagogique : l’écart entre $101$ et $99$ vient du gain fini de l’amplificateur ; avec un gain en boucle ouverte $A_{ol}$, le gain réel vaut $\\dfrac{A_{ol}}{1 + A_{ol}/101}$, légèrement inférieur à $101$.]',
          ar: 'يوفر Q1 وQ2 معاً تكبيراً ضخماً، ثم تعيد المقاومة R_F جزءاً من الخرج إلى باعث Q1. تكبح هذه التغذية العكسية الكسب وتثبّته عند 1 + R_F ÷ R_E = 1 + 10 kΩ ÷ 100 Ω ≈ 101 بغضّ النظر عن تفاوت الترانزستورات (تعطي المحاكاة 99 على أساس كسب مفتوح مفترض يساوي 5000 نظراً لعدم ذكره في الكتاب). وبذلك تصبح إشارة 5 mV نحو ≈ 0.5 V بنفس الطور. أما إذا تجاوز الدخل ≈ 40 mV فسيصطدم الخرج بحدّي التغذية (±4 V) ويُقصّ؛ وعند رفع R_F إلى 47 kΩ يرتفع الكسب نحو 430 فتقلّ دقة التغذية العكسية.',
          en: 'Together Q1 and Q2 deliver huge raw amplification, and R_F returns a slice of the output to Q1’s emitter. That feedback tames the gain and locks it to 1 + R_F ÷ R_E = 1 + 10 kΩ ÷ 100 Ω ≈ 101 regardless of individual transistor tolerances (the simulation reads 99 assuming an open-loop gain of 5000, since the book omits that parameter). Thus 5 mV becomes ≈ 0.5 V in phase. Push input past ≈ 40 mV and the output hits the ±4 V rails and clips; raising R_F to 47 kΩ lifts gain toward 430, leaving feedback less precise.',
        },
        components: ['BC547', 'BC557', 'R_F 10k', 'R_E 100R', '10µ', '9V'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans l’étage du schéma E ($V_{CC} = 5\\,\\text{V}$, $R_C = 22\\,\\text{k}\\Omega$), on diminue $R_B$ pour faire passer $I_C$ de $57\\,\\mu\\text{A}$ à $114\\,\\mu\\text{A}$. Que devient $|A_v|$ ?',
        ar: 'في مرحلة الشكل E (V_CC = 5V و R_C = 22kΩ) نصغّر R_B فيرتفع I_C من 57 µA إلى 114 µA. ماذا يحدث لـ |A_v|؟',
        en: 'In the Diagram E stage (V_CC = 5 V, R_C = 22 kΩ), you lower R_B so I_C goes from 57 µA to 114 µA. What happens to |A_v|?',
      },
      options: [
        { fr: 'Il reste $\\approx 48$ : le gain ne dépend que de $R_C$', ar: 'يبقى ≈ 48: الكسب يتبع R_C فقط', en: 'Stays ≈ 48: gain depends only on R_C' },
        { fr: 'Il double : $\\approx 96$', ar: 'يتضاعف إلى ≈ 96', en: 'It doubles, ≈ 96' },
        { fr: 'Il est divisé par deux : $\\approx 24$', ar: 'ينخفض إلى النصف ≈ 24', en: 'It halves, ≈ 24' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : il double.**\n\n- Sans résistance d’émetteur : $A_v \\approx -\\dfrac{R_C}{r_e}$ avec $r_e = \\dfrac{26\\,\\text{mV}}{I_C}$.\n- Doubler $I_C$ divise $r_e$ par deux ($454\\,\\Omega \\rightarrow 227\\,\\Omega$).\n- Le gain double donc : $\\approx -48 \\rightarrow \\approx -96$.\n\nC’est aussi la raison pour laquelle un étage sans $R_E$ **dérive avec la température**.',
        ar: 'دون مقاومة باعث يكون الكسب A_v ≈ −R_C / r_e حيث r_e = 26 mV / I_C. ومضاعفة I_C تنصّف r_e من 454 Ω إلى 227 Ω، فيتضاعف الكسب من ≈ −48 إلى ≈ −96. وهذا يفسّر أيضاً لماذا ينجرف هذا التصميم مع الحرارة إذا خلا من R_E.',
        en: 'Without an emitter resistor, A_v ≈ −R_C / r_e and r_e = 26 mV / I_C. Doubling I_C cuts r_e in half (454 Ω → 227 Ω), so gain doubles from ≈ −48 to ≈ −96 — which is also why an un-degenerated stage drifts with temperature.',
      },
    },
    teacherNote: {
      fr: '**Sources et hypothèses de simulation.** Le livre présente le principe de l’étage (schéma E, pp. 3, 5–6) et le pré-ampli de la p. 60, **sans donner la formule du gain**. Les valeurs simulées reposent sur la physique standard :\n\n- $V_T = 25{,}85\\,\\text{mV}$ ;\n- $\\alpha = \\dfrac{\\beta}{\\beta + 1}$ avec $\\beta = 200$ ;\n- calcul exact des harmoniques de distorsion ;\n- $V_{out}$ = composante alternative prélevée après le condensateur de sortie ;\n- gain en boucle ouverte $A_{ol} = 5000$ modélisé pour le pré-ampli.\n\nLe chapitre 9 réglait la marge au repos ; ici, on mesure le **véritable gain en petits signaux** (en millivolts).',
      ar: 'يعرض الكتاب مبدأ هذه المرحلة (الشكل E، ص ٣ و٥–٦) ومضخّم الميكروفون (ص ٦٠) دون أن يكتب صيغة الكسب صراحةً. لذلك تستند القيم المحاكاة إلى الفيزياء القياسية: V_T = 25.85 mV وα = β/(β+1) مع β = 200، مع حلّ دقيق للدالة الأسيّة I_C(V_BE) وحساب التشوّه بتحليل فورييه (التوافقيات ٢ إلى ٩). ويمثل V_out المركّبة المتناوبة الخارجة بعد مكثف الربط، مع نمذجة الكسب المفتوح للمضخّم الأولي عند A_ol = 5000. وبينما خصّصنا الفصل ٩ لضبط هامش الراحة بتأرجح كبير، نقيس هنا الكسب الفعلي للإشارات الصغيرة بالميلي فولت.',
      en: 'The book introduces the stage’s behavior (Diagram E, pp. 3, 5–6) and the p. 60 pre-amp without writing out a gain formula. Our simulated figures use standard bipolar physics: V_T = 25.85 mV, α = β/(β+1) with β = 200, an exact solver for the exponential I_C(V_BE) curve, and Fourier analysis (harmonics 2 to 9) for distortion. V_out represents the AC collector signal after the output coupling capacitor, with A_ol = 5000 modeled for the pre-amp. Whereas Chapter 9 tuned idle headroom using large swings, here we measure true small-signal gain in millivolts.',
    },
  },
];
