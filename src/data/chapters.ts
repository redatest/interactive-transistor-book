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
      ar: 'تخيّل الترانزستور **صمّاماً بغطاء داخل أنبوب**.\n\n- دفعة خفيفة على ذراع القاعدة (التيار $I_B$) ترفع الغطاء.\n- فيُطلق الغطاء المفتوح **تدفقاً أكبر بكثير** بين المجمّع (C) والباعث (E).\n\nفي دارة الإصبع، جلدك هو الذراع: كلما ضغطتَ على السلكين أقوى، سمح بمرور ميكروأمبيرات أكثر إلى القاعدة.',
      en: 'Picture the transistor as a **flap valve inside a pipe**.\n\n- A gentle push on the base lever (the current $I_B$) lifts the flap.\n- The open flap then releases a **much larger flow** between the collector (C) and the emitter (E).\n\nIn the finger circuit, your skin is the lever: the harder you squeeze the wires, the more microamps it lets into the base.',
    },
    theory: [
      {
        fr: "### Un transistor bipolaire se commande en courant\nPensez à un robinet : la base est la poignée, et il faut un minimum d’effort ($0{,}6\\,\\text{V}$) avant que l’eau coule.\n\nUne tension seule ne suffit pas à rendre passant un transistor bipolaire. Il faut qu’un **véritable courant entre dans sa base**, ce qui n’arrive qu’une fois le **seuil de la jonction base-émetteur** franchi : $V_{BE} \\approx 0{,}6\\,\\text{V}$.\n\n[Exemple : base reliée par $10\\,\\text{k}\\Omega$ à $0{,}5\\,\\text{V}$ : aucun courant. À $1{,}6\\,\\text{V}$ : $I_B = 1/10\\,\\text{k} = 100\\,\\mu\\text{A}$.]\n\n[À retenir : un bipolaire se commande par un courant de base, après le seuil de $0{,}6\\,\\text{V}$.]",
        ar: "### الترانزستور ثنائي القطب يُتحكَّم فيه بالتيار\nتخيّل صنبوراً: القاعدة هي المقبض، ويلزم حدّ أدنى من الجهد ($0{,}6\\,\\text{V}$) قبل أن يسيل الماء.\n\nلا يكفي الجهد وحده لتشغيل ترانزستور ثنائي القطب. يجب أن **يدخل تيار فعلي إلى قاعدته**، وهذا لا يحدث إلا بعد تجاوز **عتبة وصلة القاعدة–الباعث**: $V_{BE} \\approx 0.6\\,\\text{V}$.\n\n[مثال : قاعدة موصولة عبر $10\\,\\text{k}\\Omega$ بـ $0{,}5\\,\\text{V}$: لا تيار. وعند $1{,}6\\,\\text{V}$: $I_B = 1/10\\,\\text{k} = 100\\,\\mu\\text{A}$.]\n\n[للتذكّر : الثنائي القطب يُقاد بتيار قاعدة بعد عتبة $0{,}6\\,\\text{V}$.]",
        en: "### A bipolar transistor is current-controlled\nThink of a tap: the base is the handle, and it takes a minimum effort ($0.6\\,\\text{V}$) before water flows.\n\nVoltage alone cannot turn a bipolar transistor on. A **real current must flow into its base**, which only happens once the **base-emitter junction threshold** is crossed: $V_{BE} \\approx 0.6\\,\\text{V}$.\n\n[Example : base fed through $10\\,\\text{k}\\Omega$ from $0.5\\,\\text{V}$: no current. From $1.6\\,\\text{V}$: $I_B = 1/10\\,\\text{k} = 100\\,\\mu\\text{A}$.]\n\n[Key point : a BJT is driven by base current, once past the $0.6\\,\\text{V}$ threshold.]",
      },
      {
        fr: "### Le doigt comme commande\nDans le « Circuit le plus simple au monde » (p. 27), votre peau laisse passer **quelques microampères** dans la base. Le transistor multiplie ensuite ce courant par son **gain en courant** $\\beta$ (de l’ordre de $100$ à $200$) : c’est ce courant amplifié qui circule entre C et E.\n\n[Exemple : $5\\,\\mu\\text{A}$ à travers la peau, $\\beta = 200$ : $I_C = 1\\,\\text{mA}$, assez pour qu’une LED rouge luise.]\n\n[À retenir : $I_C = \\beta \\cdot I_B$ : un courant minuscule en commande un bien plus grand.]",
        ar: "### الإصبع أداةً للتحكّم\nفي «أبسط دارة في العالم» (ص ٢٧)، يمرّر جلدك **بضعة ميكروأمبيرات** إلى القاعدة. ثم يضاعف الترانزستور هذا التيار بـ**كسب التيار** $\\beta$ (نحو $100$ إلى $200$): وهذا التيار المضخَّم هو الذي يمرّ بين C وE.\n\n[مثال : $5\\,\\mu\\text{A}$ عبر الجلد و$\\beta = 200$: $I_C = 1\\,\\text{mA}$، وهذا يكفي ليتوهّج LED أحمر.]\n\n[للتذكّر : $I_C = \\beta \\cdot I_B$: تيار ضئيل يتحكّم في تيار أكبر بكثير.]",
        en: "### The finger as the control\nIn the “World’s Simplest Circuit” (p. 27), your skin lets **a few microamps** into the base. The transistor then multiplies this current by its **current gain** $\\beta$ (around $100$ to $200$): this amplified current is what flows between C and E.\n\n[Example : $5\\,\\mu\\text{A}$ through the skin, $\\beta = 200$: $I_C = 1\\,\\text{mA}$, enough for a red LED to glow.]\n\n[Key point : $I_C = \\beta \\cdot I_B$: a tiny current controls a much larger one.]",
      },
    ],
    formula: '$I_C = \\beta \\times I_B$',
    formulaVars: [
      { symbol: '$I_B$', meaning: { fr: 'Courant de base (commande)', ar: 'تيار القاعدة (التحكم)', en: 'Base current (control)' }, unit: '$\\mu\\text{A}$' },
      { symbol: '$\\beta\\ (h_{FE})$', meaning: { fr: 'Gain en courant du BC547', ar: 'كسب التيار للترانزستور BC547', en: 'BC547 current gain' }, unit: '$\\times 200$' },
      { symbol: '$I_C$', meaning: { fr: 'Courant de collecteur (charge)', ar: 'تيار المجمّع (الحِمل)', en: 'Collector current (load)' }, unit: '$\\text{mA}$' },
    ],
    examples: [
      {
        id: 'simplest',
        pageRef: 'p. 3 & p. 27',
        title: { fr: 'Circuit le plus simple (doigt)', ar: 'أبسط دارة (مفتاح الإصبع)', en: 'World’s Simplest Circuit (finger)' },
        summary: {
          fr: 'Deux doigts relient la base au $+9\\,\\text{V}$. Plus la pression augmente, plus la résistance de la peau $R_{peau}$ chute (de $2\\,\\text{M}\\Omega$ à $20\\,\\text{k}\\Omega$) et plus la LED brille.',
          ar: 'يصل إصبعان القاعدةَ بـ $+9\\,\\text{V}$. كلما ضغطتَ أقوى، انخفضت مقاومة الجلد $R_{skin}$ (من $2\\,\\text{M}\\Omega$ حتى $20\\,\\text{k}\\Omega$) وازداد سطوع الـ LED.',
          en: 'Two fingers bridge the base to $+9\\,\\text{V}$. The harder you press, the lower the skin resistance $R_{skin}$ (from $2\\,\\text{M}\\Omega$ down to $20\\,\\text{k}\\Omega$) and the brighter the LED.',
        },
        howItWorks: {
          fr: 'Le fonctionnement se déroule en trois temps :\n\n1. **Le doigt, résistance variable.** Votre doigt se comporte comme une résistance réglable placée entre le $+9\\,\\text{V}$ et la base B du BC547.\n2. **Ouverture de la jonction.** Dès que la base atteint $V_{BE} \\approx 0{,}6\\,\\text{V}$, un très petit courant $I_B$ (quelques $\\mu\\text{A}$) circule de B vers E.\n3. **Amplification.** Le transistor multiplie ce courant par $\\beta \\approx 200$ entre le collecteur C et l’émetteur E. Ce courant principal traverse la **résistance de protection** de $220\\,\\Omega$ et allume la LED.\n\nLa luminosité de la LED suit donc directement la force de votre appui.',
          ar: 'تعمل الدارة في ثلاث مراحل:\n\n1. **الإصبع مقاومةً متغيّرة.** يتصرّف إصبعك كمقاومة قابلة للضبط بين $+9\\,\\text{V}$ والقاعدة B للترانزستور BC547.\n2. **انفتاح الوصلة.** بمجرد أن تبلغ القاعدة $V_{BE} \\approx 0.6\\,\\text{V}$، يمرّ تيار ضئيل $I_B$ (بضعة $\\mu\\text{A}$) من B إلى E.\n3. **التضخيم.** يضاعف الترانزستور هذا التيار بـ $\\beta \\approx 200$ بين المجمّع C والباعث E. ويمرّ هذا التيار الرئيسي عبر **مقاومة الحماية** $220\\,\\Omega$ فيُضيء الـ LED.\n\nوهكذا يتبع سطوع الـ LED شدّة ضغطك.',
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
          ar: 'دارة $3\\,\\text{V}$ بمقاومة قاعدة $220\\,\\text{k}\\Omega$: يغيّر المسباران المغروسان في التربة $I_B$ حسب الرطوبة. ويبقى التيار محدوداً عند نحو $2\\,\\text{mA}$، دون مقاومة إضافية للـ LED.',
          en: 'A $3\\,\\text{V}$ circuit with a $220\\,\\text{k}\\Omega$ base resistor: the probes in the soil vary $I_B$ according to moisture. The current stays limited to about $2\\,\\text{mA}$, with no extra LED resistor.',
        },
        howItWorks: {
          fr: '### Principe\nLes deux sondes plantées dans la terre forment une **résistance sensible à l’humidité** $R_{sol}$, placée en série avec la résistance de protection de $220\\,\\text{k}\\Omega$.\n\n### Terre humide : la LED s’allume\nL’eau et les minéraux dissous conduisent un faible courant de base :\n$$I_B \\approx \\dfrac{3 - 0{,}6}{220\\,\\text{k}\\Omega + R_{sol}}$$\nCe courant suffit à allumer la LED rouge. Sous $3\\,\\text{V}$, la résistance de $220\\,\\text{k}\\Omega$ **limite naturellement** le courant autour de $2\\,\\text{mA}$, ce qui protège la LED.\n\n### Terre sèche : la LED s’éteint\nQuand la terre sèche, $R_{sol}$ augmente fortement, $I_B$ s’effondre et la LED s’éteint : il est temps d’arroser.',
          ar: '### المبدأ\nيشكّل المسباران المغروسان في التربة **مقاومة حسّاسة للرطوبة** $R_{soil}$، على التوالي مع مقاومة الحماية $220\\,\\text{k}\\Omega$.\n\n### تربة رطبة: يضيء الـ LED\nيوصل الماء والأملاح الذائبة تيار قاعدة صغيراً:\n$$I_B \\approx \\dfrac{3 - 0.6}{220\\,\\text{k}\\Omega + R_{soil}}$$\nوهذا يكفي لإضاءة الـ LED الأحمر. وتحت $3\\,\\text{V}$، **تحدّ** المقاومة $220\\,\\text{k}\\Omega$ **طبيعياً** التيار عند نحو $2\\,\\text{mA}$، فتحمي الـ LED.\n\n### تربة جافة: ينطفئ الـ LED\nكلما جفّت التربة، ارتفعت $R_{soil}$ بشدة، وانهار $I_B$ وانطفأ الـ LED: حان وقت السقي.',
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
          ar: 'دارة «سُلّمية» بأربعة مصابيح LED: يضيف كل طابق عتبة $0.6\\,\\text{V}$ (دايود 1N4148 أو وصلة B-E). كلما ضغطتَ أقوى، أضاءت مصابيح أكثر!',
          en: 'A 4-LED “staircase” circuit: each stage adds a $0.6\\,\\text{V}$ threshold (1N4148 diode or B-E junction). The harder you squeeze, the more LEDs light up!',
        },
        howItWorks: {
          fr: '### Une chaîne de seuils\nLes bases des quatre transistors BC547 sont reliées entre elles par une **chaîne de diodes 1N4148 en série**. Chaque étage exige donc une « marche » de tension supplémentaire :\n\n- Q1 : environ $0{,}6\\,\\text{V}$ ;\n- Q2 : environ $1{,}2\\,\\text{V}$ ;\n- Q3 : environ $1{,}8\\,\\text{V}$ ;\n- Q4 : environ $2{,}4\\,\\text{V}$.\n\n### L’effet « bargraphe »\nPlus vous serrez fort les plaques d’entrée, plus la tension d’entrée monte et franchit ces seuils **un par un**. Les 4 LEDs s’allument alors successivement, comme un **indicateur de niveau**.',
          ar: '### سلسلة من العتبات\nتُربط قواعد الترانزستورات BC547 الأربعة بـ**سلسلة من الدايودات 1N4148 على التوالي**. لذلك يحتاج كل طابق إلى «درجة» جهد إضافية:\n\n- Q1: نحو $0.6\\,\\text{V}$؛\n- Q2: نحو $1.2\\,\\text{V}$؛\n- Q3: نحو $1.8\\,\\text{V}$؛\n- Q4: نحو $2.4\\,\\text{V}$.\n\n### أثر مخطّط الأعمدة\nكلما ضغطتَ على لوحَي الدخل أقوى، ارتفع جهد الدخل متجاوزاً هذه العتبات **واحدة تلو الأخرى**. فتُضيء المصابيح الأربعة بالتتابع، مثل **مقياس مستوى**.',
          en: '### A chain of thresholds\nThe bases of the four BC547 transistors are linked by a **series chain of 1N4148 diodes**. Each stage therefore needs one extra voltage “step”:\n\n- Q1: about $0.6\\,\\text{V}$;\n- Q2: about $1.2\\,\\text{V}$;\n- Q3: about $1.8\\,\\text{V}$;\n- Q4: about $2.4\\,\\text{V}$.\n\n### The bar-graph effect\nThe harder you squeeze the input pads, the higher the input voltage rises, crossing these thresholds **one at a time**. The 4 LEDs light up in turn, like a **level meter**.',
        },
        components: ['4×BC547', '3×1N4148', '4×LED', '100R', '9V'],
      },
    ],
    prediction: {
      question: {
        fr: 'Vous serrez plus fort les deux fils entre vos doigts. Que deviennent la résistance de votre peau et le courant de base $I_B$ ?',
        ar: 'تضغط على السلكين أقوى بين أصابعك. ماذا يحدث لمقاومة جلدك ولتيار القاعدة $I_B$؟',
        en: 'You squeeze the two wires harder between your fingers. What happens to your skin resistance and to the base current $I_B$?',
      },
      options: [
        { fr: 'La résistance augmente et $I_B$ diminue', ar: 'تزداد المقاومة وينخفض $I_B$', en: 'Resistance increases and $I_B$ decreases' },
        { fr: 'La résistance diminue et $I_B$ augmente', ar: 'تنخفض المقاومة ويزداد $I_B$', en: 'Resistance decreases and $I_B$ increases' },
        { fr: 'Seule la tension augmente, $I_B$ reste nul', ar: 'يرتفع الجهد فقط؛ ويبقى $I_B$ معدوماً', en: 'Only the voltage rises; $I_B$ stays zero' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : la résistance diminue et $I_B$ augmente.**\n\n- En appuyant plus fort, la **surface de contact** avec la peau s’agrandit : le courant passe mieux et $R_{peau}$ baisse nettement.\n- Le courant de base augmente donc : $I_B = \\dfrac{V_{CC} - 0{,}6\\,\\text{V}}{R_{peau}}$.\n- Le courant de collecteur suit : $I_C = \\beta \\times I_B$, et la LED brille davantage (p. 3, Schéma F).',
        ar: '**الجواب: تنخفض المقاومة ويزداد $I_B$.**\n\n- الضغط الأقوى يوسّع **سطح التلامس** مع الجلد: يمرّ التيار بسهولة أكبر وتنخفض $R_{skin}$ بشدة.\n- لذلك يرتفع تيار القاعدة: $I_B = \\dfrac{V_{CC} - 0.6\\,\\text{V}}{R_{skin}}$.\n- ويتبعه تيار المجمّع: $I_C = \\beta \\times I_B$، فيزداد سطوع الـ LED (ص ٣، الشكل F).',
        en: '**Answer: resistance decreases and $I_B$ increases.**\n\n- Pressing harder enlarges the **contact area** with the skin: current flows more easily and $R_{skin}$ drops sharply.\n- The base current therefore rises: $I_B = \\dfrac{V_{CC} - 0.6\\,\\text{V}}{R_{skin}}$.\n- The collector current follows: $I_C = \\beta \\times I_B$, and the LED glows brighter (p. 3, Diagram F).',
      },
    },
    teacherNote: {
      fr: '**Précision sur le livre (p. 3 et p. 27).** L’auteur cite $\\beta \\approx 100$ à la p. 3 et $\\beta \\approx 200$ à la p. 27.\n\nEn **saturation**, avec $R_{LED} = 220\\,\\Omega$ sous $9\\,\\text{V}$, le courant plafonne à :\n$$I_{max} \\approx \\dfrac{9 - 2 - 0{,}2}{220} \\approx 30{,}9\\,\\text{mA}$$\n(ou $31{,}8\\,\\text{mA}$ si l’on néglige $V_{CE(sat)} = 0{,}2\\,\\text{V}$).\n\n[Note pédagogique : au numérateur, on retranche à la tension d’alimentation la chute de tension de la LED ($\\approx 2\\,\\text{V}$) et celle du transistor saturé ($V_{CE(sat)} = 0{,}2\\,\\text{V}$) ; il ne reste que la tension appliquée à la résistance.]',
      ar: '**ملاحظة حول الكتاب (ص ٣ وص ٢٧).** يذكر المؤلف $\\beta \\approx 100$ في ص ٣ و$\\beta \\approx 200$ في ص ٢٧.\n\nفي **الإشباع**، مع $R_{LED} = 220\\,\\Omega$ تحت $9\\,\\text{V}$، يبلغ التيار حدّه الأقصى عند:\n$$I_{max} \\approx \\dfrac{9 - 2 - 0.2}{220} \\approx 30.9\\,\\text{mA}$$\n(أو $31.8\\,\\text{mA}$ إذا أُهمل $V_{CE(sat)} = 0.2\\,\\text{V}$).\n\n[ملاحظة تربوية : في البسط، يُطرح من التغذية هبوط الـ LED ($\\approx 2\\,\\text{V}$) وهبوط الترانزستور المشبَع ($V_{CE(sat)} = 0.2\\,\\text{V}$)؛ والباقي هو الجهد على طرفي المقاومة.]',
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
      ar: 'يدلّ اتجاه **سهم الباعث** على اتجاه التيار:\n\n- **NPN (BC547)**: السهم يتّجه نحو الخارج («Not Pointing iN»). يدخل التيار **عبر C وB** ويخرج **عبر E**.\n- **PNP (BC557)**: السهم يتّجه نحو الداخل. يدخل التيار **عبر E** ويخرج **عبر B وC**.\n\n[مخطط للإدراج : رمزا NPN وPNP جنباً إلى جنب، مع تسمية الأطراف B وC وE؛ أسهم التيار الاصطلاحي $I_B$ و$I_C$ و$I_E$؛ الجهد $V_{BE}$ بسهم من E إلى B لترانزستور NPN، و$V_{EB}$ من B إلى E لترانزستور PNP.]',
      en: 'The direction of the **emitter arrow** shows the direction of current:\n\n- **NPN (BC547)**: the arrow points outward (“Not Pointing iN”). Current **enters through C and B** and **leaves through E**.\n- **PNP (BC557)**: the arrow points inward. Current **enters through E** and **leaves through B and C**.\n\n[Diagram to insert: NPN and PNP symbols side by side, pins B, C, E labelled; conventional current arrows $I_B$, $I_C$, $I_E$; voltage $V_{BE}$ arrowed from E to B for the NPN and $V_{EB}$ from B to E for the PNP.]',
    },
    theory: [
      {
        fr: "### Le testeur le plus simple\nDans le « Testeur de transistor le plus simple » (p. 23–24), **une pile de $9\\,\\text{V}$, une résistance de $1\\,\\text{k}\\Omega$ et une LED** suffisent pour distinguer un NPN d’un PNP. Pour tester un PNP dans le même montage, il suffit de **retourner la pile**.\n\n[Exemple : $9\\,\\text{V}$, $1\\,\\text{k}\\Omega$, LED rouge ($\\approx 2\\,\\text{V}$), transistor saturé : $I \\approx (9 - 2 - 0{,}2)/1\\,\\text{k} \\approx 7\\,\\text{mA}$.]\n\n[À retenir : NPN : base vers le $+$. PNP : base vers le $-$. Tout est inversé.]",
        ar: "### أبسط فاحص\nفي «أبسط فاحص للترانزستور» (ص ٢٣–٢٤)، تكفي **بطارية $9\\,\\text{V}$ ومقاومة $1\\,\\text{k}\\Omega$ وLED** للتمييز بين NPN وPNP. ولاختبار PNP في الدارة نفسها، يكفي **قلب البطارية**.\n\n[مثال : $9\\,\\text{V}$ و$1\\,\\text{k}\\Omega$ وLED أحمر ($\\approx 2\\,\\text{V}$) وترانزستور مشبع: $I \\approx (9 - 2 - 0{,}2)/1\\,\\text{k} \\approx 7\\,\\text{mA}$.]\n\n[للتذكّر : NPN: القاعدة نحو $+$. PNP: القاعدة نحو $-$. كل شيء معكوس.]",
        en: "### The simplest tester\nIn the “Simplest Transistor Tester” (pp. 23–24), **a $9\\,\\text{V}$ battery, a $1\\,\\text{k}\\Omega$ resistor and an LED** are enough to tell an NPN from a PNP. To test a PNP in the same circuit, simply **flip the battery**.\n\n[Example : $9\\,\\text{V}$, $1\\,\\text{k}\\Omega$, red LED ($\\approx 2\\,\\text{V}$), saturated transistor: $I \\approx (9 - 2 - 0.2)/1\\,\\text{k} \\approx 7\\,\\text{mA}$.]\n\n[Key point : NPN: base toward $+$. PNP: base toward $-$. Everything is reversed.]",
      },
      {
        fr: "### NPN et PNP associés\nEn plaçant un NPN et un PNP côte à côte (comme dans la Sonde logique, p. 55), on détecte à la fois le niveau **HAUT** ($> 2{,}3\\,\\text{V}$) et le niveau **BAS** ($0\\,\\text{V}$), **sans consommer de courant au repos** !\n\n[Exemple : entrée à $5\\,\\text{V}$ : le NPN conduit, LED « HAUT ». Entrée à $0\\,\\text{V}$ : le PNP conduit, LED « BAS ». Entrée en l’air : aucune ne s’allume.]\n\n[À retenir : le NPN voit le HAUT, le PNP voit le BAS.]",
        ar: "### NPN وPNP معاً\nبوضع NPN وPNP جنباً إلى جنب (كما في المجسّ المنطقي، ص ٥٥)، يمكن كشف المستوى **المرتفع** ($> 2.3\\,\\text{V}$) والمستوى **المنخفض** ($0\\,\\text{V}$) معاً، **بتيار سكون معدوم**!\n\n[مثال : المدخل عند $5\\,\\text{V}$: يوصل NPN فيضيء « مرتفع ». المدخل عند $0\\,\\text{V}$: يوصل PNP فيضيء « منخفض ». مدخل حرّ: لا يضيء أيّ منهما.]\n\n[للتذكّر : NPN يرى المرتفع، وPNP يرى المنخفض.]",
        en: "### NPN and PNP together\nBy placing an NPN and a PNP side by side (as in the Logic Probe, p. 55), you can detect both a **HIGH** level ($> 2.3\\,\\text{V}$) and a **LOW** level ($0\\,\\text{V}$), **with zero standby current**!\n\n[Example : input at $5\\,\\text{V}$: the NPN conducts, “HIGH” LED. Input at $0\\,\\text{V}$: the PNP conducts, “LOW” LED. Floating input: neither lights.]\n\n[Key point : the NPN sees HIGH, the PNP sees LOW.]",
      },
    ],
    formula: '$\\text{NPN} \\rightleftarrows \\text{PNP}$',
    formulaVars: [
      { symbol: 'NPN (BC547)', meaning: { fr: '$V_C > V_E$, courant $I_B$ entrant dans B', ar: '$V_C > V_E$، و$I_B$ يدخل إلى B', en: '$V_C > V_E$, $I_B$ flows into B' }, unit: '$+V_{BE}$' },
      { symbol: 'PNP (BC557)', meaning: { fr: '$V_E > V_C$, courant $I_B$ sortant de B', ar: '$V_E > V_C$، و$I_B$ يخرج من B', en: '$V_E > V_C$, $I_B$ flows out of B' }, unit: '$-V_{BE}$' },
    ],
    examples: [
      {
        id: 'tester',
        pageRef: 'p. 23–24',
        title: { fr: 'Testeur NPN / PNP à pile 9 V', ar: 'فاحص NPN / PNP ببطارية 9V', en: 'NPN / PNP Tester with a 9 V Battery' },
        summary: {
          fr: 'Choisissez un BC337 (NPN) ou un BC327 (PNP), puis inversez la polarité de la pile : la LED ne s’allume que lorsque **le type de transistor et la polarité concordent**.',
          ar: 'اختر BC337 (NPN) أو BC327 (PNP)، ثم اعكس البطارية: لا يضيء الـ LED إلا عندما **يتوافق نوع الترانزستور مع القطبية**.',
          en: 'Choose a BC337 (NPN) or a BC327 (PNP), then reverse the battery: the LED lights only when **transistor type and polarity match**.',
        },
        howItWorks: {
          fr: '### Les deux règles de conduction\n- **NPN** : il conduit seulement si C et B sont **plus positifs que E**. Le courant entre par B et sort par E.\n- **PNP** : c’est exactement l’inverse. E doit être **plus positif que B et C**, et le courant sort par B et par C.\n\n### Ce que montre le testeur\nLa résistance de $1\\,\\text{k}\\Omega$ et la LED sont placées en série sur le collecteur. Seule la **bonne orientation de la pile** polarise en direct la jonction B–E ($0{,}6\\,\\text{V}$) et allume la LED. Avec la pile à l’envers, aucun courant ne circule.',
          ar: '### قاعدتا التوصيل\n- **NPN**: لا يوصل إلا إذا كان C وB **أعلى جهداً من E**. يدخل التيار عبر B ويخرج عبر E.\n- **PNP**: العكس تماماً. يجب أن يكون E **أعلى جهداً من B وC**، ويخرج التيار عبر B وC.\n\n### ما يبيّنه الفاحص\nالمقاومة $1\\,\\text{k}\\Omega$ والـ LED على التوالي في المجمّع. ولا يُحيِّز وصلةَ B–E أمامياً ($0.6\\,\\text{V}$) ويُضيء الـ LED إلا **الاتجاه الصحيح للبطارية**. أمّا مع البطارية معكوسة فلا يمرّ أي تيار.',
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
          ar: 'مجسّ الكتاب: والطرف عائم، تُجمع العتبات $2.1 + 0.6 + 1.7 + 0.6 = 5\\,\\text{V} > 3\\,\\text{V}$، فلا يضيء أي LED. عند المستوى المنخفض ($0\\,\\text{V}$) يُضيء BC557 الـ LED الأخضر؛ وعند المستوى المرتفع ($> 2.3\\,\\text{V}$) يُضيء BC547 الـ LED الأحمر.',
          en: 'The book’s probe: with the tip floating, the thresholds add up to $2.1 + 0.6 + 1.7 + 0.6 = 5\\,\\text{V} > 3\\,\\text{V}$, so no LED lights. On a LOW level ($0\\,\\text{V}$) the BC557 lights the green LED; on a HIGH level ($> 2.3\\,\\text{V}$) the BC547 lights the red LED.',
        },
        howItWorks: {
          fr: '### L’astuce : additionner les seuils\nEntre $+3\\,\\text{V}$ et $0\\,\\text{V}$, on trouve en série, de haut en bas :\n\n- la LED verte : $2{,}1\\,\\text{V}$ ;\n- la jonction $V_{EB}$ du BC557 : $0{,}6\\,\\text{V}$ ;\n- la jonction $V_{BE}$ du BC547 : $0{,}6\\,\\text{V}$ ;\n- la LED rouge : $1{,}7\\,\\text{V}$.\n\nAu total, il faudrait $5{,}0\\,\\text{V}$ ! Avec une pile de $3\\,\\text{V}$, **rien ne s’allume tant que la pointe reste en l’air**.\n\n### Pointe au niveau BAS ou HAUT\n- **Pointe à $0\\,\\text{V}$ (BAS)** : un courant sort de la base du PNP (BC557) à travers la $10\\,\\text{k}\\Omega$ et allume la LED verte.\n- **Pointe à $+3\\,\\text{V}$ (HAUT)** : un courant entre dans la base du NPN (BC547) et allume la LED rouge.',
          ar: '### الحيلة: جمع العتبات\nبين $+3\\,\\text{V}$ و$0\\,\\text{V}$، من الأعلى إلى الأسفل، نجد على التوالي:\n\n- الـ LED الأخضر: $2.1\\,\\text{V}$؛\n- وصلة BC557 $V_{EB}$: $0.6\\,\\text{V}$؛\n- وصلة BC547 $V_{BE}$: $0.6\\,\\text{V}$؛\n- الـ LED الأحمر: $1.7\\,\\text{V}$.\n\nأي $5.0\\,\\text{V}$ في المجموع! ومع بطارية $3\\,\\text{V}$، **لا يضيء شيء ما دام الطرف عائماً**.\n\n### الطرف على المنخفض أو المرتفع\n- **الطرف عند $0\\,\\text{V}$ (منخفض)**: يخرج التيار من قاعدة PNP (BC557) عبر $10\\,\\text{k}\\Omega$ ويُضيء الـ LED الأخضر.\n- **الطرف عند $+3\\,\\text{V}$ (مرتفع)**: يدخل التيار إلى قاعدة NPN (BC547) ويُضيء الـ LED الأحمر.',
          en: '### The trick: adding up thresholds\nBetween $+3\\,\\text{V}$ and $0\\,\\text{V}$, from top to bottom, we find in series:\n\n- the green LED: $2.1\\,\\text{V}$;\n- the BC557 junction $V_{EB}$: $0.6\\,\\text{V}$;\n- the BC547 junction $V_{BE}$: $0.6\\,\\text{V}$;\n- the red LED: $1.7\\,\\text{V}$.\n\nThat makes $5.0\\,\\text{V}$ in total! With a $3\\,\\text{V}$ battery, **nothing lights while the tip is floating**.\n\n### Tip on LOW or HIGH\n- **Tip at $0\\,\\text{V}$ (LOW)**: current flows out of the PNP (BC557) base through the $10\\,\\text{k}\\Omega$ and lights the green LED.\n- **Tip at $+3\\,\\text{V}$ (HIGH)**: current flows into the NPN (BC547) base and lights the red LED.',
        },
        components: ['BC547', 'BC557', 'LED Verte', 'LED Rouge', '2×10k', '2×100R', '3V'],
      },
    ],
    prediction: {
      question: {
        fr: 'On branche un PNP (BC557) avec le « + » côté collecteur (comme pour un NPN), puis on appuie fort sur les fils de test. La LED s’allume-t-elle ?',
        ar: 'يوصل PNP (BC557) والقطب «+» جهة المجمّع (كما لو كان NPN)، وتضغط بقوة على سلكَي الاختبار. هل يضيء الـ LED؟',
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
        ar: '**لا، يبقى الـ LED مطفأً.** **لتحييز** وصلة القاعدة–الباعث لترانزستور PNP **أمامياً**، يجب أن يكون الباعث **أعلى جهداً** من القاعدة والمجمّع. ومع «+» على المجمّع تكون الوصلة محجوبة: يجب **عكس البطارية** (ص ٢٤).',
        en: '**No, the LED stays dark.** To **forward-bias** a PNP’s base-emitter junction, the emitter must be **more positive** than the base and collector. With “+” on the collector, the junction is blocked: you must **reverse the battery** (p. 24).',
      },
    },
    teacherNote: {
      fr: '**Astuce du livre (p. 2) : équivalences.**\n\n- Le BC547 peut être remplacé par presque tout **petit NPN** : BC337, 2N2222, 2N3904.\n- Le BC557 peut être remplacé par tout **petit PNP** : BC327, 2N3906.\n\nDans tous les cas, **vérifiez le brochage E-B-C** : il diffère d’une référence à l’autre.',
      ar: '**نصيحة الكتاب (ص ٢): البدائل.**\n\n- يمكن استبدال BC547 بأي **NPN صغير** تقريباً: BC337، 2N2222، 2N3904.\n- ويمكن استبدال BC557 بأي **PNP صغير**: BC327، 2N3906.\n\nوفي كل الحالات، **تحقّق من ترتيب الأطراف E-B-C**: فهو يختلف من مرجع إلى آخر.',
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
      ar: 'يتصرّف المكثف كـ**خزّان**:\n\n1. **وهو مفرَّغ**، يعمل في البداية كسلك بسيط: يمرّ تيار الشحن عبر القاعدة فيُضيء الـ LED بقوة.\n2. **وهو مشحون**، لا يمرّر أي تيار مستمر بعد ذلك: فينطفئ الـ LED.\n3. ولإعادة التجربة، يجب **تفريغه**.',
      en: 'The capacitor behaves like a **reservoir**:\n\n1. **Discharged**, it first acts like a plain wire: the charging current flows through the base and the LED lights brightly.\n2. **Charged**, it passes no more direct current: the LED goes out.\n3. To start again, it must be **discharged**.',
    },
    theory: [
      {
        fr: "### Le condensateur sur la base (Schéma H)\nPlacé sur la base (Schéma H, p. 5–6), un condensateur de forte valeur (par exemple $100\\,\\mu\\text{F}$ ou $220\\,\\mu\\text{F}$) **entretient le courant de base plus longtemps** avant que celui-ci ne s’annule. Cette durée est fixée par la **constante de temps** $\\tau = R \\times C$.\n\n[Exemple : $10\\,\\text{k}\\Omega \\times 100\\,\\mu\\text{F}$ : $\\tau = 1\\,\\text{s}$ ; avec $220\\,\\mu\\text{F}$, $2{,}2\\,\\text{s}$.]\n\n[À retenir : le condensateur est un réservoir : plus $R \\times C$ est grand, plus l’effet dure.]",
        ar: "### المكثف على القاعدة (الشكل H)\nعند وضع مكثف كبير على القاعدة (الشكل H، ص ٥–٦) (مثلاً $100\\,\\mu\\text{F}$ أو $220\\,\\mu\\text{F}$)، فإنه **يُطيل تيار القاعدة** قبل أن يخمد. ويحدّد هذه المدة **ثابت الزمن** $\\tau = R \\times C$.\n\n[مثال : $10\\,\\text{k}\\Omega \\times 100\\,\\mu\\text{F}$: $\\tau = 1\\,\\text{s}$؛ ومع $220\\,\\mu\\text{F}$ تصبح $2{,}2\\,\\text{s}$.]\n\n[للتذكّر : المكثّف خزّان: كلما كبر $R \\times C$ طال الأثر.]",
        en: "### The capacitor on the base (Diagram H)\nPlaced on the base (Diagram H, pp. 5–6), a large capacitor (e.g. $100\\,\\mu\\text{F}$ or $220\\,\\mu\\text{F}$) **sustains the base current longer** before it dies out. This duration is set by the **time constant** $\\tau = R \\times C$.\n\n[Example : $10\\,\\text{k}\\Omega \\times 100\\,\\mu\\text{F}$: $\\tau = 1\\,\\text{s}$; with $220\\,\\mu\\text{F}$, $2.2\\,\\text{s}$.]\n\n[Key point : the capacitor is a reservoir: the larger $R \\times C$, the longer the effect lasts.]",
      },
      {
        fr: "### Application : la minuterie de plafonnier\nDans l’« Extenseur d’éclairage voiture MkII » (p. 64), à la fermeture de la portière, un condensateur de $47\\,\\mu\\text{F}$ se charge lentement à travers $100\\,\\text{k}\\Omega$. Le plafonnier **reste allumé plusieurs secondes**, le temps que le passager s’installe.\n\n[Exemple : $100\\,\\text{k}\\Omega \\times 47\\,\\mu\\text{F}$ : $\\tau = 4{,}7\\,\\text{s}$, de l’ordre de grandeur du délai observé.]\n\n[À retenir : minuterie = un $RC$ qui fixe le temps + un transistor qui commande la charge.]",
        ar: "### تطبيق: مؤقّت مصباح السيارة الداخلي\nفي «مؤخّر إطفاء ضوء السيارة MkII» (ص ٦٤)، عند إغلاق الباب، يُشحن مكثف $47\\,\\mu\\text{F}$ ببطء عبر $100\\,\\text{k}\\Omega$. فـ**يبقى** المصباح الداخلي **مضيئاً عدة ثوانٍ** ريثما يستقرّ الراكب.\n\n[مثال : $100\\,\\text{k}\\Omega \\times 47\\,\\mu\\text{F}$: $\\tau = 4{,}7\\,\\text{s}$، وهو من رتبة التأخير الملاحظ.]\n\n[للتذكّر : المؤقّت = $RC$ يحدّد الزمن + ترانزستور يتحكّم في الحمل.]",
        en: "### Application: the courtesy-light timer\nIn the “Car Light Extender MkII” (p. 64), when the door closes, a $47\\,\\mu\\text{F}$ capacitor charges slowly through $100\\,\\text{k}\\Omega$. The dome light **stays on for several seconds** while the passenger settles in.\n\n[Example : $100\\,\\text{k}\\Omega \\times 47\\,\\mu\\text{F}$: $\\tau = 4.7\\,\\text{s}$, the same order as the delay you see.]\n\n[Key point : timer = an $RC$ that sets the time + a transistor that switches the load.]",
      },
    ],
    formula: '$\\tau = R \\times C$',
    formulaVars: [
      { symbol: '$\\tau$', meaning: { fr: 'Constante de temps (charge à $\\approx 63\\,\\%$)', ar: 'ثابت الزمن (الشحن إلى $\\approx 63\\,\\%$)', en: 'Time constant (charge to $\\approx 63\\,\\%$)' }, unit: '$\\text{s}$' },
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
          ar: 'اضغط «لمس»: يضيء الـ LED، ثم ينطفئ بمجرد شحن $C$. انقر «تفريغ» لإعادة تهيئة الدارة.',
          en: 'Press “Touch”: the LED lights, then goes out once $C$ is charged. Click “Discharge” to re-arm the circuit.',
        },
        howItWorks: {
          fr: '1. **État initial.** Le condensateur est vide : $0\\,\\text{V}$ à ses bornes.\n2. **Fermeture du contact.** Le courant de charge part du $+6\\,\\text{V}$, traverse $C$ et entre directement dans la base du premier BC547. Les deux transistors conduisent fortement et la LED s’allume.\n3. **Charge progressive.** À mesure que $C$ se charge vers $5{,}4\\,\\text{V}$, ce courant diminue jusqu’à zéro, et la LED s’éteint d’elle-même.\n\nLa durée d’allumage est fixée par $\\tau = R \\times C$.\n\n[Note pédagogique : le condensateur ne monte qu’à $5{,}4\\,\\text{V}$ et non $6\\,\\text{V}$, car la jonction base-émetteur en série prélève environ $0{,}6\\,\\text{V}$ : $6 - 0{,}6 = 5{,}4\\,\\text{V}$.]',
          ar: '1. **الحالة الابتدائية.** المكثف فارغ: $0\\,\\text{V}$ على طرفيه.\n2. **إغلاق التلامس.** يغادر تيار الشحن $+6\\,\\text{V}$، ويعبر $C$ ويدخل مباشرةً إلى قاعدة BC547 الأول. يوصل الترانزستوران بقوة ويضيء الـ LED.\n3. **الشحن التدريجي.** كلما شُحن $C$ نحو $5.4\\,\\text{V}$، ينخفض هذا التيار إلى الصفر وينطفئ الـ LED من تلقاء نفسه.\n\nويحدّد مدة الإضاءة $\\tau = R \\times C$.\n\n[ملاحظة تربوية : لا يبلغ المكثف إلا $5.4\\,\\text{V}$، لا $6\\,\\text{V}$، لأن وصلة القاعدة–الباعث الموصولة على التوالي تأخذ نحو $0.6\\,\\text{V}$: $6 - 0.6 = 5.4\\,\\text{V}$.]',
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
          ar: 'عند إغلاق الباب، يُبقي BC557 وBD679 المصباح مضيئاً بينما يُشحن المكثف $47\\,\\mu\\text{F}$ عبر $100\\,\\text{k}\\Omega$.',
          en: 'When the door closes, the BC557 and BD679 keep the lamp on while the $47\\,\\mu\\text{F}$ charges through $100\\,\\text{k}\\Omega$.',
        },
        howItWorks: {
          fr: '### Portière ouverte\nLe contacteur relie la base à la masse : le condensateur de $47\\,\\mu\\text{F}$ se **vide d’un coup** et le plafonnier s’allume.\n\n### Portière refermée\n1. Le $47\\,\\mu\\text{F}$ se **recharge lentement** à travers $100\\,\\text{k}\\Omega$.\n2. Ce petit courant de charge suffit à commander le PNP **BC557**.\n3. Le BC557 pilote à son tour le transistor de puissance **BD679**.\n\nRésultat : le plafonnier $12\\,\\text{V}$ reste allumé **5 à 10 secondes**, puis baisse en douceur.',
          ar: '### الباب مفتوح\nيصل مفتاح الباب القاعدة بالأرضي: **يتفرّغ** المكثف $47\\,\\mu\\text{F}$ **فوراً** ويضيء المصباح الداخلي.\n\n### الباب مغلق\n1. **يُعاد شحن** المكثف $47\\,\\mu\\text{F}$ **ببطء** عبر $100\\,\\text{k}\\Omega$.\n2. يكفي تيار الشحن الصغير هذا لقيادة الترانزستور PNP **BC557**.\n3. ويقود BC557 بدوره ترانزستور القدرة **BD679**.\n\nالنتيجة: يبقى المصباح الداخلي $12\\,\\text{V}$ مضيئاً **من 5 إلى 10 ثوانٍ**، ثم يخفت بسلاسة.',
          en: '### Door open\nThe door switch ties the base to ground: the $47\\,\\mu\\text{F}$ capacitor **empties at once** and the dome light comes on.\n\n### Door closed\n1. The $47\\,\\mu\\text{F}$ **recharges slowly** through $100\\,\\text{k}\\Omega$.\n2. This small charging current is enough to drive the **BC557** PNP.\n3. The BC557 in turn drives the **BD679** power transistor.\n\nResult: the $12\\,\\text{V}$ dome light stays on for **5 to 10 seconds**, then fades smoothly.',
        },
        components: ['BC557', 'BD679', '47µF', '2×100k', '10k', 'Lampe 12V'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans le Schéma H (p. 6), on remplace le condensateur de $10\\,\\mu\\text{F}$ par un $220\\,\\mu\\text{F}$ déchargé, puis on touche les fils. Que se passe-t-il ?',
        ar: 'في الشكل H (ص ٦)، يُستبدل المكثف $10\\,\\mu\\text{F}$ بمكثف $220\\,\\mu\\text{F}$ مفرَّغ، وتلمس السلكين. ماذا يحدث؟',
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
        ar: '**يبقى الـ LED مضيئاً مدة أطول بكثير.** مكثف **أكبر بـ 22 مرة** يخزّن **شحنة أكبر بـ 22 مرة** للجهد نفسه ($Q = C \\times U$). لذلك يتدفق تيار الشحن في القاعدة مدة أطول بكثير قبل أن يخمد.',
        en: '**The LED stays on much longer.** A capacitor **22 times larger** stores **22 times more charge** for the same voltage ($Q = C \\times U$). The charging current therefore flows into the base much longer before dying out.',
      },
    },
    teacherNote: {
      fr: '**Attention (p. 6).** Si l’on oublie de décharger le condensateur (par un bouton, ou par une **diode de décharge 1N4148** comme aux p. 41 et 64), le second contact ne produit **plus aucun flash** !',
      ar: '**تحذير (ص ٦).** إذا نسيت تفريغ المكثف (بزرّ، أو بـ**دايود تفريغ 1N4148** كما في ص ٤١ وص ٦٤)، فلن تُحدث اللمسة الثانية **أي وميض**!',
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
      ar: 'بدلاً من استعمال ترانزستور واحد ($\\beta = 200$)، **تُسلسَل** الطوابق: يغذّي باعث Q1 قاعدة Q2 مباشرةً، ثم يغذّي Q2 الترانزستور Q3.\n\nيضاعف كل طابق التيار بـ $200$:\n\n- طابقان: $200 \\times 200 = 40\\,000$؛\n- ثلاثة طوابق: $200^3 = 8\\,000\\,000$!',
      en: 'Instead of using a single transistor ($\\beta = 200$), the stages are **chained**: Q1’s emitter feeds Q2’s base directly, then Q2 feeds Q3.\n\nEach stage multiplies the current by $200$:\n\n- 2 stages: $200 \\times 200 = 40\\,000$;\n- 3 stages: $200^3 = 8\\,000\\,000$!',
    },
    theory: [
      {
        fr: "### Deux transistors : la paire Darlington\nAvec 2 transistors (paire **Super-Alpha** ou **Darlington**, p. 28), un effleurement à peine perceptible suffit à saturer le transistor et à allumer la LED à pleine puissance.\n\n[Exemple : deux transistors de $\\beta = 200$ : gain total $40\\,000$ ; $1\\,\\mu\\text{A}$ en entrée donne $40\\,\\text{mA}$.]\n\n[À retenir : Darlington : les gains se multiplient, et le seuil d’entrée passe à $\\approx 1{,}2\\,\\text{V}$.]",
        ar: "### ترانزستوران: زوج دارلنغتون\nمع ترانزستورين (زوج **Super-Alpha** أو **دارلنغتون**، ص ٢٨)، تكفي لمسة بالكاد محسوسة لإشباع الترانزستور وإضاءة الـ LED بكامل قدرته.\n\n[مثال : ترانزستوران بـ $\\beta = 200$: ربح كلّي $40\\,000$؛ و$1\\,\\mu\\text{A}$ في المدخل يعطي $40\\,\\text{mA}$.]\n\n[للتذكّر : دارلنغتون: الأرباح تتضاعف، وعتبة المدخل تصبح $\\approx 1{,}2\\,\\text{V}$.]",
        en: "### Two transistors: the Darlington pair\nWith 2 transistors (**Super-Alpha** or **Darlington** pair, p. 28), a barely perceptible touch is enough to saturate the transistor and light the LED at full power.\n\n[Example : two transistors with $\\beta = 200$: total gain $40\\,000$; $1\\,\\mu\\text{A}$ in gives $40\\,\\text{mA}$.]\n\n[Key point : Darlington: the gains multiply, and the input threshold rises to $\\approx 1.2\\,\\text{V}$.]",
      },
      {
        fr: "### Trois transistors : un détecteur ultra-sensible\nAvec 3 transistors (p. 28–29), l’**impédance d’entrée** devient si énorme qu’une simple antenne (ou une piste de cuivre) détecte :\n\n- l’**électricité statique** de votre main à distance ;\n- le **ronflement à $50\\,\\text{Hz}$** des câbles secteur, à $2\\,\\text{cm}$, à travers le mur !\n\n[Exemple : $200^3 = 8 \\times 10^6$ : $2{,}5\\,\\text{nA}$ captés par l’antenne suffisent pour $20\\,\\text{mA}$ dans la LED.]\n\n[À retenir : un gain énorme capte des courants infimes… et aussi tous les parasites.]",
        ar: "### ثلاثة ترانزستورات: كاشف فائق الحساسية\nمع 3 ترانزستورات (ص ٢٨–٢٩)، تصبح **ممانعة الدخل** هائلة إلى حدّ أن هوائياً بسيطاً (أو مساراً نحاسياً) يكشف:\n\n- **الكهرباء الساكنة** ليدك عن بُعد؛\n- **طنين $50\\,\\text{Hz}$** لأسلاك الكهرباء، على بُعد $2\\,\\text{cm}$، عبر الجدار!\n\n[مثال : $200^3 = 8 \\times 10^6$: $2{,}5\\,\\text{nA}$ يلتقطها الهوائي تكفي لـ $20\\,\\text{mA}$ في الـ LED.]\n\n[للتذكّر : ربح هائل يلتقط تيارات ضئيلة… وكل التشويشات أيضاً.]",
        en: "### Three transistors: an ultra-sensitive detector\nWith 3 transistors (pp. 28–29), the **input impedance** becomes so huge that a simple antenna (or copper track) detects:\n\n- the **static electricity** of your hand at a distance;\n- the **$50\\,\\text{Hz}$ hum** of mains cables, $2\\,\\text{cm}$ away, through the wall!\n\n[Example : $200^3 = 8 \\times 10^6$: $2.5\\,\\text{nA}$ picked up by the antenna is enough for $20\\,\\text{mA}$ in the LED.]\n\n[Key point : a huge gain picks up tiny currents… and all the interference too.]",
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
          ar: 'أضِف Q2 وQ3 على اللوحة ولاحظ تيار كل طابق، وكذلك عتبة الدخل $n \\times 0.6\\,\\text{V}$.',
          en: 'Add Q2 and Q3 on the board and watch each stage’s current, as well as the input threshold $n \\times 0.6\\,\\text{V}$.',
        },
        howItWorks: {
          fr: '### Architecture\nChaque transistor envoie son **courant d’émetteur** directement dans la **base du suivant**, tandis que tous les collecteurs sont reliés ensemble vers la LED.\n\n### Conséquence sur le seuil d’allumage\nLe seuil monte de $0{,}6\\,\\text{V}$ à chaque étage ajouté :\n\n- 1 étage : $0{,}6\\,\\text{V}$, gain $200$ ;\n- 2 étages : $1{,}2\\,\\text{V}$, gain $40\\,000$ ;\n- 3 étages : $1{,}8\\,\\text{V}$, gain $8\\,000\\,000$.\n\nEnfin, la résistance de $1\\,\\text{M}\\Omega$ empêche que des **parasites** ne déclenchent Q1 par erreur.',
          ar: '### البنية\nيرسل كل ترانزستور **تيار باعثه** مباشرةً إلى **قاعدة الترانزستور التالي**، بينما تُربط كل المجمّعات معاً بالـ LED.\n\n### الأثر على عتبة التشغيل\nترتفع العتبة بـ $0.6\\,\\text{V}$ مع كل طابق مُضاف:\n\n- طابق واحد: $0.6\\,\\text{V}$، كسب $200$؛\n- طابقان: $1.2\\,\\text{V}$، كسب $40\\,000$؛\n- ثلاثة طوابق: $1.8\\,\\text{V}$، كسب $8\\,000\\,000$.\n\nوأخيراً، تمنع المقاومة $1\\,\\text{M}\\Omega$ **الضجيج** من تشغيل Q1 خطأً.',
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
          ar: 'ترانزستورا BC547 موصولان كزوج Super-Alpha: $\\beta = 200 \\times 200 = 40\\,000$. أخفّ لمسة تكفي لإضاءة الـ LED.',
          en: 'Two BC547s wired as a Super-Alpha pair: $\\beta = 200 \\times 200 = 40\\,000$. The lightest touch is enough to light the LED.',
        },
        howItWorks: {
          fr: '1. **Entrée.** Un courant infime (à peine $0{,}5\\,\\mu\\text{A}$) entre dans la base de Q1.\n2. **Premier étage.** Il ressort **200 fois plus grand** par l’émetteur de Q1 ($100\\,\\mu\\text{A}$) et entre dans la base de Q2.\n3. **Second étage.** Q2 l’amplifie encore 200 fois et envoie environ $20\\,\\text{mA}$ dans la LED (courant limité par la $220\\,\\Omega$).\n\nLa résistance de $100\\,\\text{k}\\Omega$ **protège la base** si les fils d’entrée se touchent franchement.',
          ar: '1. **الدخل.** تيار ضئيل (بالكاد $0.5\\,\\mu\\text{A}$) يدخل قاعدة Q1.\n2. **الطابق الأول.** يخرج **أكبر بـ 200 مرة** عبر باعث Q1 ($100\\,\\mu\\text{A}$) ويدخل قاعدة Q2.\n3. **الطابق الثاني.** يضخّمه Q2 مرة أخرى 200 مرة ويرسل نحو $20\\,\\text{mA}$ إلى الـ LED (محدوداً بالمقاومة $220\\,\\Omega$).\n\n**تحمي** المقاومة $100\\,\\text{k}\\Omega$ **القاعدة** إذا تلامس سلكا الدخل مباشرةً.',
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
          ar: 'ثلاثة ترانزستورات BC547 متتالية ($200^3 = 8\\,000\\,000$): تكشف الدارة الكهرباء الساكنة ليدٍ أو لمسطرة بلاستيكية على بُعد عدة سنتيمترات.',
          en: 'Three BC547s in cascade ($200^3 = 8\\,000\\,000$): the circuit detects static from a hand or a plastic ruler several centimetres away.',
        },
        howItWorks: {
          fr: 'Grâce aux trois étages en cascade, **quelques nanoampères** ($10^{-9}\\,\\text{A}$) sur la piste-antenne suffisent :\n\n1. le champ électrostatique d’une main ou d’une règle frottée met Q1 en conduction ;\n2. Q2 amplifie ce courant ;\n3. Q3 allume la LED à pleine puissance.\n\nLe circuit agit ainsi comme un **détecteur sans contact**.',
          ar: 'بفضل الطوابق الثلاثة المتتالية، تكفي **بضعة نانوأمبيرات** ($10^{-9}\\,\\text{A}$) على مسار الهوائي:\n\n1. المجال الكهروستاتيكي ليدٍ أو لمسطرة مفروكة يشغّل Q1؛\n2. يضخّم Q2 هذا التيار؛\n3. يُضيء Q3 الـ LED بكامل قدرته.\n\nوهكذا تعمل الدارة **كاشفاً دون تلامس**.',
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
          ar: 'قرّب هوائي اللوحة المطبوعة من سلك كهرباء حيّ (**دون تعريته!**): على بُعد $2$ إلى $5\\,\\text{cm}$، تلتقط الطوابق الثلاثة طنين $50\\,\\text{Hz}$ وتُطلق الطنّان الكهروضغطي.',
          en: 'Bring the PCB antenna near a live mains cable (**without stripping it!**): from $2$ to $5\\,\\text{cm}$, the 3 stages pick up the $50\\,\\text{Hz}$ hum and trigger the piezo buzzer.',
        },
        howItWorks: {
          fr: '### Le phénomène physique\nUn fil sous tension ($230\\,\\text{V}$ / $50\\,\\text{Hz}$) crée autour de lui un **champ électrique alternatif**, qui traverse le plâtre ou la gaine isolante.\n\n### La détection\nCe champ induit de minuscules impulsions sur l’antenne reliée à Q1. À chaque **demi-alternance positive**, les trois transistors conduisent en cascade : la LED et le buzzer piézo vibrent à $50\\,\\text{Hz}$ et indiquent précisément le trajet du fil.',
          ar: '### الفيزياء\nالسلك الحيّ ($230\\,\\text{V}$ / $50\\,\\text{Hz}$) يُنشئ حوله **مجالاً كهربائياً متناوباً**، يخترق الجصّ أو العازل.\n\n### الكشف\nيحرّض هذا المجال نبضات دقيقة على الهوائي الموصول بـ Q1. وفي كل **نصف دورة موجبة**، توصل الترانزستورات الثلاثة بالتتابع: فينبض الـ LED والطنّان الكهروضغطي بتردد $50\\,\\text{Hz}$ ويحدّدان مسار السلك.',
          en: '### The physics\nA live wire ($230\\,\\text{V}$ / $50\\,\\text{Hz}$) creates an **alternating electric field** around it, which passes through plaster or insulation.\n\n### Detection\nThis field induces tiny pulses on the antenna connected to Q1. On every **positive half-cycle**, the three transistors conduct in cascade: the LED and piezo buzzer pulse at $50\\,\\text{Hz}$ and pinpoint where the wire runs.',
        },
        components: ['3×BC547', '1M', '100k', '220R', 'Piezo + LED', 'Antenne PCB'],
      },
    ],
    prediction: {
      question: {
        fr: 'En associant deux transistors de gain $\\beta = 200$ en Darlington, le gain total vaut-il $400$ (addition) ou $40\\,000$ (multiplication) ?',
        ar: 'عند تركيب ترانزستورين كسب كلٍّ منهما $\\beta = 200$ في زوج دارلنغتون، هل الكسب الكلي $400$ (جمع) أم $40\\,000$ (ضرب)؟',
        en: 'When two transistors with gain $\\beta = 200$ are combined as a Darlington pair, is the total gain $400$ (addition) or $40\\,000$ (multiplication)?',
      },
      options: [
        { fr: '$400$ $(200 + 200)$', ar: '$400$ $(200 + 200)$', en: '$400$ $(200 + 200)$' },
        { fr: '$40\\,000$ $(200 \\times 200)$', ar: '$40\\,000$ $(200 \\times 200)$', en: '$40\\,000$ $(200 \\times 200)$' },
        { fr: '$200$ (le second n’amplifie pas)', ar: '$200$ (الثاني لا يضخّم)', en: '$200$ (the second one does not amplify)' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : $40\\,000$.** Tout le courant de sortie du premier transistor ($200 \\times I_B$) devient le **courant d’entrée** du second, qui le multiplie à nouveau par $200$ : $200 \\times 200 = 40\\,000$. Les gains **se multiplient**, ils ne s’additionnent pas.',
        ar: '**الجواب: $40\\,000$.** يصبح كامل تيار الخرج للترانزستور الأول ($200 \\times I_B$) **تيارَ الدخل** للثاني، الذي يضاعفه بـ $200$ من جديد: $200 \\times 200 = 40\\,000$. فالكسوب **تُضرب** ولا تُجمع.',
        en: '**Answer: $40\\,000$.** The entire output current of the first transistor ($200 \\times I_B$) becomes the **input current** of the second, which multiplies it by $200$ again: $200 \\times 200 = 40\\,000$. Gains **multiply**; they do not add.',
      },
    },
    teacherNote: {
      fr: '**Précision importante.** Chaque jonction base-émetteur placée en série demande environ $0{,}6\\,\\text{V}$. Il faut donc au moins $1{,}2\\,\\text{V}$ pour 2 étages et $1{,}8\\,\\text{V}$ pour 3 étages :\n$$I_B = \\dfrac{V_{CC} - n \\cdot 0{,}6}{R_f}$$',
      ar: '**تفصيل مهمّ.** تحتاج كل وصلة قاعدة–باعث على التوالي إلى نحو $0.6\\,\\text{V}$. لذلك يلزم $1.2\\,\\text{V}$ على الأقل لطابقين و$1.8\\,\\text{V}$ لثلاثة طوابق:\n$$I_B = \\dfrac{V_{CC} - n \\cdot 0.6}{R_f}$$',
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
      ar: 'دارات عملية من الكتاب: مفتاح لمس ON/OFF، ومقاومة ضوئية LDR، وقادح شميت، ومفتاح التصفيق',
      en: 'Practical circuits from the book: ON/OFF touch switch, LDR, Schmitt trigger and clap switch',
    },
    analogyTitle: {
      fr: 'De la commande progressive à la décision logique tout-ou-rien',
      ar: 'من التضخيم التناسبي إلى القرار المنطقي (تشغيل / إطفاء)',
      en: 'From Gradual Control to All-or-Nothing Logic',
    },
    analogyText: {
      fr: 'En ajoutant une **boucle de rétroaction** (comme la résistance de $4{,}7\\,\\text{M}\\Omega$ de la p. 50) ou un **trigger de Schmitt** (p. 120), le transistor acquiert une forme de **mémoire** : il bascule franchement et **reste verrouillé** même après la disparition du signal de commande.',
      ar: 'بإضافة **حلقة تغذية راجعة** (مثل المقاومة $4.7\\,\\text{M}\\Omega$ في ص ٥٠) أو **قادح شميت** (ص ١٢٠)، يكتسب الترانزستور نوعاً من **الذاكرة**: يبدّل بشكل نظيف و**يبقى مثبَّتاً** حتى بعد زوال إشارة التحكّم.',
      en: 'By adding a **feedback loop** (like the $4.7\\,\\text{M}\\Omega$ resistor on p. 50) or a **Schmitt trigger** (p. 120), the transistor gains a form of **memory**: it switches cleanly and **stays latched** even after the control signal disappears.',
    },
    theory: [
      {
        fr: "### Interrupteur tactile à verrouillage (p. 50)\n1. **Toucher ON** déclenche la paire de BC547, qui met en conduction le BC557.\n2. La sortie renvoie aussitôt un petit courant vers la base d’entrée par la résistance de $4{,}7\\,\\text{M}\\Omega$ : la lampe **reste allumée** toute seule.\n3. **Toucher OFF** ramène l’entrée à la masse grâce à un autre BC547 et coupe l’ensemble.\n\n[Exemple : sous $9\\,\\text{V}$, la $4{,}7\\,\\text{M}\\Omega$ renvoie $\\approx 1{,}7\\,\\mu\\text{A}$ ; multiplié par $40\\,000$, cela donne $\\approx 66\\,\\text{mA}$ disponibles : largement de quoi rester allumé.]\n\n[À retenir : verrouillage = la sortie entretient sa propre commande (réaction positive).]",
        ar: "### مفتاح اللمس بالتثبيت (ص ٥٠)\n1. **لمس ON** يُطلق زوج BC547، الذي يشغّل BC557.\n2. يُعيد الخرج فوراً تياراً صغيراً إلى قاعدة الدخل عبر المقاومة $4.7\\,\\text{M}\\Omega$: فـ**يبقى** المصباح **مضيئاً** من تلقاء نفسه.\n3. **لمس OFF** يسحب الدخل إلى الأرضي عبر BC547 آخر ويطفئ كل شيء.\n\n[مثال : تحت $9\\,\\text{V}$ تعيد المقاومة $4{,}7\\,\\text{M}\\Omega$ نحو $1{,}7\\,\\mu\\text{A}$؛ ومضروباً في $40\\,000$ يعطي $\\approx 66\\,\\text{mA}$ متاحة: أكثر من كافٍ للبقاء مضاءً.]\n\n[للتذكّر : القفل = الخرج يغذّي أمره بنفسه (تغذية راجعة موجبة).]",
        en: "### Latching touch switch (p. 50)\n1. **Touching ON** triggers the BC547 pair, which turns on the BC557.\n2. The output immediately feeds a small current back to the input base through the $4.7\\,\\text{M}\\Omega$ resistor: the lamp **stays on** by itself.\n3. **Touching OFF** pulls the input to ground through another BC547 and shuts everything off.\n\n[Example : at $9\\,\\text{V}$ the $4.7\\,\\text{M}\\Omega$ feeds back $\\approx 1.7\\,\\mu\\text{A}$; times $40\\,000$ that gives $\\approx 66\\,\\text{mA}$ available: plenty to stay on.]\n\n[Key point : latching = the output keeps its own drive alive (positive feedback).]",
      },
      {
        fr: "### Veilleuse à LDR et trigger de Schmitt (p. 71 et 120)\nLa photorésistance **ORP12** conduit bien en plein jour et présente une forte résistance dans l’obscurité : elle peut donc commander un relais ou une LED. Le **trigger de Schmitt** supprime tout clignotement gênant pendant la transition jour/nuit.\n\n[Exemple : une LDR fait plusieurs mégohms dans le noir et quelques centaines d’ohms en plein jour : un rapport de plus de $1000$.]\n\n[À retenir : le trigger de Schmitt a deux seuils : pas de clignotement à la tombée du jour.]",
        ar: "### مصباح الليل بالـ LDR وقادح شميت (ص ٧١ وص ١٢٠)\nتوصل المقاومة الضوئية **ORP12** جيداً في ضوء النهار وتكون مقاومتها عالية في الظلام، فيمكنها قيادة مرحّل أو LED. ويزيل **قادح شميت** أي ارتجاف مزعج عند الانتقال بين النهار والليل.\n\n[مثال : مقاومة LDR تبلغ عدّة ميغاأوم في الظلام وبضع مئات من الأوم في وضح النهار: نسبة تفوق $1000$.]\n\n[للتذكّر : قادح شميت له عتبتان: لا وميض عند الغروب.]",
        en: "### LDR night light and Schmitt trigger (pp. 71 and 120)\nThe **ORP12** photoresistor conducts well in daylight and has a high resistance in the dark, so it can drive a relay or an LED. The **Schmitt trigger** removes any annoying flicker during the day/night transition.\n\n[Example : an LDR is several megohms in the dark and a few hundred ohms in daylight: a ratio of more than $1000$.]\n\n[Key point : a Schmitt trigger has two thresholds: no flicker at dusk.]",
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
        title: { fr: 'Touch Switch ON/OFF (verrouillage 4M7)', ar: 'مفتاح اللمس ON/OFF (تثبيت 4M7، ص ٥٠)', en: 'ON/OFF Touch Switch (4M7 latch)' },
        summary: {
          fr: 'Testez les vraies pastilles ON et OFF de la page 50 : une simple impulsion sur ON **verrouille** la lampe grâce à la $4{,}7\\,\\text{M}\\Omega$, et OFF la coupe.',
          ar: 'جرّب لوحَي ON وOFF الحقيقيين من الصفحة 50: لمسة واحدة على ON **تثبّت** المصباح عبر المقاومة $4.7\\,\\text{M}\\Omega$، وOFF تطفئه.',
          en: 'Try the real ON and OFF pads from page 50: a single tap on ON **latches** the lamp through the $4.7\\,\\text{M}\\Omega$, and OFF turns it off.',
        },
        howItWorks: {
          fr: '### Mise en marche (ON)\n1. Un effleurement sur ON injecte quelques $\\mu\\text{A}$ dans le **Darlington** (2 × BC547).\n2. Le Darlington abaisse la base du PNP BC557, qui se met à conduire.\n\n### Verrouillage\nDès que la sortie monte à $+6\\,\\text{V}$, la résistance de $4{,}7\\,\\text{M}\\Omega$ renvoie environ $1\\,\\mu\\text{A}$ vers la base d’entrée : le montage **reste verrouillé tout seul**.\n\n### Arrêt (OFF)\nToucher OFF met en conduction le 3ᵉ BC547, qui force l’entrée à $0\\,\\text{V}$, **casse la boucle** et éteint la lampe.',
          ar: '### التشغيل (ON)\n1. لمسة على ON تحقن بضعة $\\mu\\text{A}$ في **الدارلنغتون** (2 × BC547).\n2. يسحب الدارلنغتون قاعدة الترانزستور PNP BC557، فيبدأ بالتوصيل.\n\n### التثبيت\nبمجرد أن يرتفع الخرج إلى $+6\\,\\text{V}$، تُعيد المقاومة $4.7\\,\\text{M}\\Omega$ نحو $1\\,\\mu\\text{A}$ إلى قاعدة الدخل: فـ**تُبقي** الدارة **نفسها في حالة تشغيل**.\n\n### الإطفاء (OFF)\nلمس OFF يشغّل BC547 الثالث، الذي يفرض $0\\,\\text{V}$ على الدخل، و**يكسر الحلقة** ويطفئ المصباح.',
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
          ar: 'مقاومة ضوئية ORP12 تقود زوجاً BC557 + BC547 يُشغّل مرحّلاً $12\\,\\text{V}$ (محمياً بالدايود D1) بمجرد أن ينخفض الضوء تحت العتبة المضبوطة.',
          en: 'An ORP12 photoresistor drives a BC557 + BC547 pair that pulls in a $12\\,\\text{V}$ relay (protected by diode D1) as soon as the light falls below the set threshold.',
        },
        howItWorks: {
          fr: '### Le capteur : un pont diviseur\nLa LDR ORP12 et le potentiomètre de $1\\,\\text{M}\\Omega$ forment un **pont diviseur de tension** appliqué à la base du BC557.\n\n### En plein jour\nLa LDR a une **faible résistance** (environ $1\\,\\text{k}\\Omega$) et tire la base près de $+12\\,\\text{V}$ : le BC557 reste bloqué et le relais au repos.\n\n### À la tombée de la nuit\n1. La résistance de la LDR dépasse $100\\,\\text{k}\\Omega$.\n2. La base du BC557 descend sous $+11{,}4\\,\\text{V}$ : le BC557 conduit.\n3. Il sature le BC547, qui enclenche le relais $12\\,\\text{V}$ (protégé par la diode D1).\n\n[Note pédagogique : le seuil de $11{,}4\\,\\text{V}$ correspond à $12 - 0{,}6\\,\\text{V}$ : un PNP dont l’émetteur est au $+12\\,\\text{V}$ conduit dès que sa base descend de $0{,}6\\,\\text{V}$ sous l’émetteur.]',
          ar: '### الحسّاس: مقسّم جهد\nتشكّل المقاومة الضوئية ORP12 ومقياس الجهد $1\\,\\text{M}\\Omega$ **مقسّم جهد** مطبّقاً على قاعدة BC557.\n\n### في ضوء النهار\nتكون مقاومة الـ LDR **منخفضة** (نحو $1\\,\\text{k}\\Omega$) فتسحب القاعدة قرب $+12\\,\\text{V}$: يبقى BC557 مقطوعاً ويبقى المرحّل في السكون.\n\n### عند حلول الليل\n1. ترتفع مقاومة الـ LDR فوق $100\\,\\text{k}\\Omega$.\n2. تنخفض قاعدة BC557 تحت $+11.4\\,\\text{V}$: فيوصل BC557.\n3. ويُشبع BC547، الذي يُشغّل المرحّل $12\\,\\text{V}$ (المحمي بالدايود D1).\n\n[ملاحظة تربوية : العتبة $11.4\\,\\text{V}$ تساوي $12 - 0.6\\,\\text{V}$: فالترانزستور PNP الذي يكون باعثه عند $+12\\,\\text{V}$ يوصل بمجرد أن تنخفض قاعدته $0.6\\,\\text{V}$ تحت الباعث.]',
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
          ar: 'ثلاثة ترانزستورات BC547 بمقاومة باعث مشتركة: تحت العتبة المنخفضة ($30\\,\\%$ من الضوء) يضيء الـ LED بحزم؛ ويجب أن يعود الضوء إلى $55\\,\\%$ لإطفائه.',
          en: 'Three BC547s with a shared emitter resistor: below the low threshold ($30\\,\\%$ light) the LED turns firmly on; light must climb back to $55\\,\\%$ to turn it off.',
        },
        howItWorks: {
          fr: '### Une bascule à deux seuils\nDeux BC547 partagent **la même résistance d’émetteur**, ce qui crée une bascule à deux seuils distincts : c’est l’**hystérésis**.\n\n### Le basculement\nAu crépuscule, dès que Q1 commence à se bloquer, Q2 prend immédiatement le relais et **décale la tension de l’émetteur commun**. Ce décalage verrouille le basculement :\n\n- la LED s’allume franchement **sous $30\\,\\%$** de lumière ;\n- elle ne s’éteint qu’**au-dessus de $55\\,\\%$** ;\n- entre les deux, l’état est conservé : la LED ne clignote jamais.',
          ar: '### مفتاح بعتبتين\nيتقاسم ترانزستوران BC547 **مقاومة الباعث نفسها**، ما يُنشئ مفتاحاً بعتبتين مختلفتين: هذه هي **الهسترة**.\n\n### آلية الانقلاب\nعند الغسق، بمجرد أن يبدأ Q1 بالانقطاع، يتولّى Q2 الدور فوراً و**يزيح جهد الباعث المشترك**. وهذه الإزاحة تثبّت الانتقال:\n\n- يضيء الـ LED بحزم **تحت $30\\,\\%$** من الضوء؛\n- ولا ينطفئ إلا **فوق $55\\,\\%$**؛\n- وبين القيمتين تُحفظ الحالة: فلا يرتجف الـ LED أبداً.',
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
          ar: 'ميكروفون إلكتريت مضخَّم «يضخّ» الشحنة عبر 1N4148 في مكثف $10\\,\\mu\\text{F}$ (أو $100\\,\\mu\\text{F}$): صفّق بيديك ليضيء الـ LED لبعض الوقت!',
          en: 'An amplified electret mic “pumps” charge through a 1N4148 into a $10\\,\\mu\\text{F}$ (or $100\\,\\mu\\text{F}$) capacitor: clap your hands to light the LED for a while!',
        },
        howItWorks: {
          fr: '1. **Captation.** Le micro électret transforme le claquement de mains en un très faible **signal alternatif**.\n2. **Amplification.** Ce signal est transmis à Q1 par le condensateur de $100\\,\\text{nF}$, puis amplifié.\n3. **Redressement.** La diode 1N4148 ne laisse passer que les **crêtes positives** : elle charge très vite le condensateur de $10\\,\\mu\\text{F}$ et l’empêche de se vider en sens inverse.\n4. **Temporisation.** Cette charge maintient Q2 passant : la LED reste allumée quelques secondes, le temps que le $10\\,\\mu\\text{F}$ se décharge lentement.',
          ar: '1. **الالتقاط.** يحوّل ميكروفون الإلكتريت التصفيقة إلى **إشارة متناوبة** ضعيفة جداً.\n2. **التضخيم.** تُقرَن هذه الإشارة بـ Q1 عبر المكثف $100\\,\\text{nF}$، ثم تُضخَّم.\n3. **التقويم.** لا يمرّر الدايود 1N4148 إلا **القمم الموجبة**: فيشحن المكثف $10\\,\\mu\\text{F}$ بسرعة كبيرة ويمنعه من التفرّغ إلى الخلف.\n4. **التوقيت.** تُبقي هذه الشحنة Q2 في حالة توصيل: فيبقى الـ LED مضيئاً بضع ثوانٍ بينما يتفرّغ المكثف $10\\,\\mu\\text{F}$ ببطء.',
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
          ar: 'يقود BC338 ($800\\,\\text{mA}$) محركاً أو مرحّلاً $12\\,\\text{V}$. لاحظ الدايود 1N4148 على طرفي الملف: إنه يمتصّ ذروات الجهد عند الإطفاء.',
          en: 'A BC338 ($800\\,\\text{mA}$) drives a $12\\,\\text{V}$ motor or relay. Note the 1N4148 diode across the coil: it absorbs voltage spikes at switch-off.',
        },
        howItWorks: {
          fr: '### Commande\nLa résistance de $10\\,\\text{k}\\Omega$ fournit assez de courant de base pour **saturer** le transistor de puissance BC338 ($800\\,\\text{mA}$ max), qui relie le moteur ou le relais à la masse.\n\n### Protection à la coupure\nAu moment où le transistor se bloque, la bobine s’oppose à la variation de courant et crée une **forte surtension** sur le collecteur :\n$$V = -L\\,\\dfrac{dI}{dt}$$\nLa **diode de roue libre** D1 (1N4148), placée aux bornes de la bobine, dérive aussitôt ce pic vers le $+12\\,\\text{V}$ et protège le BC338.',
          ar: '### القيادة\nتقدّم المقاومة $10\\,\\text{k}\\Omega$ تيار قاعدة كافياً **لإشباع** ترانزستور القدرة BC338 ($800\\,\\text{mA}$ كحدّ أقصى)، الذي يصل المحرك أو المرحّل بالأرضي.\n\n### الحماية عند الإطفاء\nعندما ينقطع الترانزستور، يقاوم الملف تغيّر التيار ويُنشئ **ذروة جهد كبيرة** على المجمّع:\n$$V = -L\\,\\dfrac{dI}{dt}$$\nويحوّل **دايود العجلة الحرة** D1 (1N4148)، الموضوع على طرفي الملف، هذه الذروة فوراً نحو $+12\\,\\text{V}$ ويحمي BC338.',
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
          ar: 'زوج BC557 + BC338 يرسل نبضات بكامل القدرة إلى المحرك $3\\,\\text{V}$: فيحتفظ بعزم إقلاع قوي حتى عند السرعة المنخفضة.',
          en: 'A BC557 + BC338 pair sends full-power pulses to the $3\\,\\text{V}$ motor: it keeps strong starting torque even at low speed.',
        },
        howItWorks: {
          fr: '### Pourquoi ne pas utiliser une simple résistance ?\nFreiner le courant avec une résistance réduit aussi la tension disponible : à basse vitesse, le moteur **cale**.\n\n### La solution : la modulation de largeur d’impulsion (MLI / PWM)\nLa paire BC557 + BC338 et le condensateur de $100\\,\\mu\\text{F}$ produisent des **impulsions** :\n\n- chaque impulsion applique la **totalité des $3\\,\\text{V}$** disponibles pour lancer le rotor ;\n- puis le courant est brièvement coupé.\n\nEn réglant la **durée des impulsions**, on ajuste la vitesse en douceur tout en conservant un **couple élevé**.',
          ar: '### لماذا لا نكتفي بمقاومة؟\nتحديد التيار بمقاومة يخفّض أيضاً الجهد المتاح: فعند السرعة المنخفضة **يتوقّف** المحرك.\n\n### الحل: تعديل عرض النبضة (PWM)\nينتج الزوج BC557 + BC338 والمكثف $100\\,\\mu\\text{F}$ **نبضات**:\n\n- تطبّق كل نبضة **كامل الـ $3\\,\\text{V}$** لدفع الدوّار؛\n- ثم يُقطع التيار لحظة قصيرة.\n\nوبضبط **عرض النبضة**، تتغيّر السرعة بسلاسة مع الحفاظ على **عزم مرتفع**.',
          en: '### Why not just use a resistor?\nLimiting the current with a resistor also reduces the available voltage: at low speed, the motor **stalls**.\n\n### The solution: pulse-width modulation (PWM)\nThe BC557 + BC338 pair and the $100\\,\\mu\\text{F}$ capacitor produce **pulses**:\n\n- each pulse applies the **full $3\\,\\text{V}$** to kick the rotor;\n- then the current is briefly cut.\n\nBy adjusting the **pulse width**, speed is varied smoothly while keeping **high torque**.',
        },
        components: ['BC557', 'BC338', '100u', '47R', '22k', 'Moteur 3V'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans le Touch Switch de la page 50, on touche brièvement les pastilles ON puis on retire le doigt. Pourquoi la lampe reste-t-elle allumée ?',
        ar: 'في مفتاح اللمس بالصفحة 50، تلمس لوحَي ON لحظةً ثم ترفع إصبعك. لماذا يبقى المصباح مضيئاً؟',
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
        ar: '**الجواب: المقاومة $4.7\\,\\text{M}\\Omega$ تُعيد تيار الخرج إلى الدخل.** فهي تصل مجمّع الخرج (BC557) بقاعدة الدخل: بمجرد التشغيل، **تُغذّي** الدارة **نفسها** («تأخذ مكان إصبعك»، ص ٥٠).',
        en: '**Answer: the $4.7\\,\\text{M}\\Omega$ resistor feeds output current back to the input.** It connects the output collector (BC557) to the input base: once on, the circuit **sustains itself** (“take the place of your finger”, p. 50).',
      },
    },
    teacherNote: {
      fr: '**Détail du livre (p. 50).** Toucher OFF active un BC547 qui tire la base de la paire Darlington vers $0\\,\\text{V}$ (« robs the super transistor of voltage ») et **casse la boucle de maintien**.',
      ar: '**تفصيل من الكتاب (ص ٥٠).** لمس OFF يفعّل BC547 يسحب قاعدة الدارلنغتون إلى $0\\,\\text{V}$ («يحرم الترانزستور الفائق من الجهد») و**يكسر حلقة التثبيت**.',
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
      ar: 'ترانزستوران **مقترنان تقاطعياً** بمكثفين لا يمكن أن يوصلا في الوقت نفسه أبداً:\n\n1. عندما يوصل Q1، يُبقي مكثفه Q2 مقطوعاً أثناء شحنه.\n2. ثم يعمل Q2 ويُبقي Q1 مقطوعاً بدوره.\n3. ويتكرّر هذا الذهاب والإياب إلى ما لا نهاية: إنه **هزّاز متعدّد لا مستقرّ**.',
      en: 'Two transistors **cross-coupled** by two capacitors can never conduct at the same time:\n\n1. When Q1 conducts, its capacitor holds Q2 off while it charges.\n2. Then Q2 switches on and holds Q1 off in turn.\n3. The back-and-forth repeats forever: this is an **astable multivibrator**.',
    },
    theory: [
      {
        fr: "### Robot Man : un clignotant à deux yeux\nDans « Robot Man » (p. 58 et 91), deux BC547, deux condensateurs de $100\\,\\mu\\text{F}$ et deux résistances de $10\\,\\text{k}\\Omega$ font clignoter les deux yeux rouges **en alternance**, à environ $1{,}4\\,\\text{Hz}$.\n\n[Note pédagogique : la formule du chapitre donne $f \\approx \\dfrac{1}{1{,}38 \\times 10\\,\\text{k}\\Omega \\times 100\\,\\mu\\text{F}} \\approx 0{,}72\\,\\text{Hz}$ pour un cycle complet. Chaque cycle comporte deux basculements (un par œil), soit environ $1{,}4$ basculements par seconde : c’est vraisemblablement ce que désigne la valeur de $1{,}4\\,\\text{Hz}$.]\n\n[Exemple : remplacer les $100\\,\\mu\\text{F}$ par des $47\\,\\mu\\text{F}$ : $f \\approx 1/(1{,}38 \\times 10\\,\\text{k} \\times 47\\,\\mu) \\approx 1{,}5\\,\\text{Hz}$, les yeux clignotent deux fois plus vite.]\n\n[À retenir : $f \\approx 1/(1{,}38\\,RC)$ : $RC$ plus petit = clignotement plus rapide.]",
        ar: "### الرجل الآلي: ومّاض بعينين\nفي «Robot Man» (ص ٥٨ وص ٩١)، يجعل ترانزستورا BC547 ومكثفان $100\\,\\mu\\text{F}$ ومقاومتان $10\\,\\text{k}\\Omega$ العينين الحمراوين تومضان **بالتناوب** بنحو $1.4\\,\\text{Hz}$.\n\n[ملاحظة تربوية : تعطي صيغة الفصل $f \\approx \\dfrac{1}{1.38 \\times 10\\,\\text{k}\\Omega \\times 100\\,\\mu\\text{F}} \\approx 0.72\\,\\text{Hz}$ لدورة كاملة. وتضمّ كل دورة انقلابين (واحد لكل عين)، أي نحو $1.4$ انقلاب في الثانية: وهذا على الأرجح ما تشير إليه القيمة $1.4\\,\\text{Hz}$.]\n\n[مثال : استبدال $100\\,\\mu\\text{F}$ بـ $47\\,\\mu\\text{F}$: $f \\approx 1/(1{,}38 \\times 10\\,\\text{k} \\times 47\\,\\mu) \\approx 1{,}5\\,\\text{Hz}$، فتومض العينان أسرع بمرّتين.]\n\n[للتذكّر : $f \\approx 1/(1{,}38\\,RC)$: $RC$ أصغر = وميض أسرع.]",
        en: "### Robot Man: a two-eyed flasher\nIn “Robot Man” (pp. 58 and 91), two BC547s, two $100\\,\\mu\\text{F}$ capacitors and two $10\\,\\text{k}\\Omega$ resistors flash the two red eyes **alternately** at about $1.4\\,\\text{Hz}$.\n\n[Teaching note: the chapter formula gives $f \\approx \\dfrac{1}{1.38 \\times 10\\,\\text{k}\\Omega \\times 100\\,\\mu\\text{F}} \\approx 0.72\\,\\text{Hz}$ for a full cycle. Each cycle contains two switch-overs (one per eye), i.e. about $1.4$ switch-overs per second: this is most likely what the $1.4\\,\\text{Hz}$ figure refers to.]\n\n[Example : swap the $100\\,\\mu\\text{F}$ for $47\\,\\mu\\text{F}$: $f \\approx 1/(1.38 \\times 10\\,\\text{k} \\times 47\\,\\mu) \\approx 1.5\\,\\text{Hz}$, the eyes blink twice as fast.]\n\n[Key point : $f \\approx 1/(1.38\\,RC)$: smaller $RC$ = faster blinking.]",
      },
      {
        fr: "### Chenillard et sons\n- **Chenillard à 3 LEDs — « Running Hole »** (p. 74–75) : trois étages montés en boucle font tourner un « trou » (une LED éteinte) d’une LED à l’autre.\n- **« Ticking Bomb / Siren »** (p. 48) : en associant un NPN et un PNP dans un montage audio, on obtient des clics secs ou une sirène !\n\n[À retenir : un oscillateur = des étages qui se relancent les uns les autres en boucle.]",
        ar: "### الملاحق والأصوات\n- **ملاحق 3 مصابيح «Running Hole»** (ص ٧٤–٧٥): ثلاثة طوابق في حلقة تنقل «ثقباً» (LED مطفأ) من مصباح إلى آخر.\n- **«القنبلة الموقوتة / الصفّارة»** (ص ٤٨): اقتران NPN وPNP في دارة صوتية يُنتج نقرات حادّة أو صفّارة إنذار!\n\n[للتذكّر : المذبذب = مراحل يُطلق بعضها بعضاً في حلقة.]",
        en: "### Chaser and sounds\n- **3-LED chaser — “Running Hole”** (pp. 74–75): three stages in a loop move a “hole” (one dark LED) from LED to LED.\n- **“Ticking Bomb / Siren”** (p. 48): pairing an NPN and a PNP in an audio circuit produces sharp clicks or a siren!\n\n[Key point : an oscillator = stages that keep restarting each other in a loop.]",
      },
    ],
    formula: '$f \\approx \\dfrac{1}{1{,}38 \\times R \\times C}$',
    formulaVars: [
      { symbol: '$f$', meaning: { fr: 'Fréquence d’oscillation', ar: 'تردد التذبذب', en: 'Oscillation frequency' }, unit: '$\\text{Hz}$' },
      { symbol: '$R$', meaning: { fr: 'Résistance de base (ex. $10\\,\\text{k}\\Omega$ à $220\\,\\text{k}\\Omega$)', ar: 'مقاومة القاعدة (مثلاً $10\\,\\text{k}\\Omega$ إلى $220\\,\\text{k}\\Omega$)', en: 'Base resistor (e.g. $10\\,\\text{k}\\Omega$ to $220\\,\\text{k}\\Omega$)' }, unit: '$\\text{k}\\Omega$' },
      { symbol: '$C$', meaning: { fr: 'Condensateur de couplage', ar: 'مكثف الربط', en: 'Coupling capacitor' }, unit: '$\\mu\\text{F}$' },
    ],
    examples: [
      {
        id: 'flipflop-2led',
        pageRef: 'p. 58 & p. 91',
        title: { fr: 'Clignotant 2 LEDs (Robot Man)', ar: 'ومّاض مصباحين بالتناوب (ص ٥٨ و٩١)', en: '2-LED Flasher (Robot Man)' },
        summary: {
          fr: 'Multivibrateur astable à 2 × BC547 : réglez la résistance $R$ de $4{,}7\\,\\text{k}\\Omega$ à $47\\,\\text{k}\\Omega$ et observez l’alternance de LED1 et LED2, ainsi que les signaux à l’oscilloscope.',
          ar: 'هزّاز متعدّد لا مستقرّ بترانزستورين BC547: اضبط المقاومة $R$ من $4.7\\,\\text{k}\\Omega$ إلى $47\\,\\text{k}\\Omega$ ولاحظ تناوب LED1 وLED2، وكذلك منحنيات راسم الإشارة.',
          en: 'Astable multivibrator with 2 × BC547: set resistor $R$ from $4.7\\,\\text{k}\\Omega$ to $47\\,\\text{k}\\Omega$ and watch LED1 and LED2 alternate, along with the scope traces.',
        },
        howItWorks: {
          fr: '### Le couplage croisé\nLes deux condensateurs de $100\\,\\mu\\text{F}$ relient **en croix** le collecteur de chaque transistor à la base de l’autre.\n\n### Un cycle de basculement\n1. **Q1 conduit** : son collecteur chute vers $0\\,\\text{V}$. Par le condensateur, cette chute pousse la base de Q2 à une tension négative (environ $-5{,}4\\,\\text{V}$) : Q2 se bloque et LED2 s’éteint.\n2. **Recharge** : pendant que LED1 brille, $R$ recharge le condensateur vers $+6\\,\\text{V}$, jusqu’à ramener la base de Q2 à $+0{,}6\\,\\text{V}$.\n3. **Basculement** : Q2 conduit brusquement, bloque Q1, et le cycle repart dans l’autre sens.\n\nLe rythme est fixé par $f \\approx \\dfrac{1}{1{,}38 \\cdot R \\cdot C}$.\n\n[Note pédagogique : la base descend à $-5{,}4\\,\\text{V}$ car un condensateur conserve la tension à ses bornes pendant un saut brusque : le collecteur passe de $\\approx +6\\,\\text{V}$ à $\\approx 0\\,\\text{V}$, donc la base, qui était à $+0{,}6\\,\\text{V}$, chute elle aussi d’environ $6\\,\\text{V}$.]',
          ar: '### الاقتران التقاطعي\nيصل المكثفان $100\\,\\mu\\text{F}$ **تقاطعياً** مجمّع كل ترانزستور بقاعدة الآخر.\n\n### دورة انقلاب واحدة\n1. **Q1 يوصل**: ينخفض مجمّعه نحو $0\\,\\text{V}$. وعبر المكثف، يدفع هذا الانخفاض قاعدة Q2 إلى جهد سالب (نحو $-5.4\\,\\text{V}$): فينقطع Q2 وينطفئ LED2.\n2. **إعادة الشحن**: بينما LED1 مضيء، تُعيد $R$ شحن المكثف نحو $+6\\,\\text{V}$ حتى تعود قاعدة Q2 إلى $+0.6\\,\\text{V}$.\n3. **الانقلاب**: يوصل Q2 فجأةً، ويقطع Q1، وتبدأ الدورة من جديد في الاتجاه المعاكس.\n\nويحدّد الإيقاعَ $f \\approx \\dfrac{1}{1.38 \\cdot R \\cdot C}$.\n\n[ملاحظة تربوية : تنخفض القاعدة إلى $-5.4\\,\\text{V}$ لأن المكثف يحافظ على جهده أثناء القفزة المفاجئة: ينتقل المجمّع من $\\approx +6\\,\\text{V}$ إلى $\\approx 0\\,\\text{V}$، فتنخفض القاعدة، التي كانت عند $+0.6\\,\\text{V}$، بنحو $6\\,\\text{V}$ هي أيضاً.]',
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
          ar: 'حلقة فردية من 3 ترانزستورات BC547: في كل لحظة، تُدير موجة شحن حالة التشغيل/الإطفاء حول الحلقة.',
          en: 'Odd loop of 3 BC547 transistors: at every moment, a charge wave rotates the on/off state around the ring.',
        },
        howItWorks: {
          fr: '### Une boucle de trois inverseurs\nTrois étages identiques (BC547 + $22\\,\\mu\\text{F}$ + $39\\,\\text{k}\\Omega$) forment une **boucle fermée** : Q1 → Q2 → Q3 → Q1.\n\n### Pourquoi le circuit ne s’arrête jamais\nLe nombre d’étages inverseurs est **impair** (3) : aucun état stable n’est possible.\n\n1. Un transistor conduit et bloque le suivant.\n2. Le troisième se trouve alors libéré.\n3. Il finit par faire basculer le premier lorsque son condensateur de $22\\,\\mu\\text{F}$ s’est déchargé dans la $39\\,\\text{k}\\Omega$.\n\nUne LED éteinte (le « trou ») tourne ainsi en cercle, sans fin.',
          ar: '### حلقة من ثلاثة عواكس\nثلاثة طوابق متماثلة (BC547 + $22\\,\\mu\\text{F}$ + $39\\,\\text{k}\\Omega$) تشكّل **حلقة مغلقة**: Q1 ← Q2 ← Q3 ← Q1.\n\n### لماذا لا تتوقّف الدارة أبداً\nعدد الطوابق العاكسة **فردي** (3): فلا توجد أي حالة مستقرة ممكنة.\n\n1. يوصل ترانزستور ويقطع الذي يليه.\n2. فيتحرّر الثالث.\n3. ويُقلِب في النهاية الأول بمجرد أن يتفرّغ مكثفه $22\\,\\mu\\text{F}$ عبر $39\\,\\text{k}\\Omega$.\n\nوهكذا يدور LED مطفأ («الثقب») حول الحلقة إلى ما لا نهاية.',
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
          ar: 'دارة BC547 + BC557 بمكثف $2.2\\,\\mu\\text{F}$ ومكبّر صوت $8\\,\\Omega$. شغّل الصوت لتسمع الإيقاع الذي يحدّده مقياس الجهد، أو الصفّارة!',
          en: 'BC547 + BC557 circuit with a $2.2\\,\\mu\\text{F}$ capacitor and an $8\\,\\Omega$ speaker. Turn on sound to hear the rhythm set by the potentiometer, or the siren!',
        },
        howItWorks: {
          fr: '### Une paire qui conduit ensemble\nDans le clignotant à deux NPN, l’un des transistors conduit toujours. Ici, au contraire, la paire **BC547 (NPN) + BC557 (PNP)** conduit et se bloque **simultanément**.\n\n### Le cycle\n1. **Attente** : les deux transistors sont bloqués (consommation quasi nulle, $\\approx 0\\,\\text{mA}$) pendant que le condensateur se charge à travers le potentiomètre de $200\\,\\text{k}\\Omega$.\n2. **Déclenchement** : le seuil atteint, ils conduisent d’un coup et envoient une **brève impulsion** dans le haut-parleur de $8\\,\\Omega$.\n\n### Le son obtenu\n- avec $2{,}2\\,\\mu\\text{F}$ : un **tic-tac** ;\n- avec $100\\,\\text{nF}$ : une **note continue**.',
          ar: '### زوج يوصل معاً\nفي الومّاض بترانزستورَي NPN، يكون أحد الترانزستورين دائماً في حالة توصيل. أمّا هنا، فالزوج **BC547 (NPN) + BC557 (PNP)** يعمل وينقطع **في آنٍ واحد**.\n\n### الدورة\n1. **الانتظار**: الترانزستوران مقطوعان (استهلاك شبه معدوم، $\\approx 0\\,\\text{mA}$) بينما يُشحن المكثف عبر مقياس الجهد $200\\,\\text{k}\\Omega$.\n2. **الإطلاق**: بمجرد بلوغ العتبة، يعمل الاثنان معاً ويرسلان **نبضة قصيرة** إلى مكبّر الصوت $8\\,\\Omega$.\n\n### الصوت الناتج\n- مع $2.2\\,\\mu\\text{F}$: **تك-تك**؛\n- مع $100\\,\\text{nF}$: **نغمة مستمرة**.',
          en: '### A pair that conducts together\nIn the two-NPN flasher, one transistor is always on. Here, by contrast, the **BC547 (NPN) + BC557 (PNP)** pair turns on and off **simultaneously**.\n\n### The cycle\n1. **Waiting**: both transistors are off (almost no consumption, $\\approx 0\\,\\text{mA}$) while the capacitor charges through the $200\\,\\text{k}\\Omega$ potentiometer.\n2. **Trigger**: once the threshold is reached, both turn on at once and send a **short pulse** into the $8\\,\\Omega$ speaker.\n\n### The resulting sound\n- with $2.2\\,\\mu\\text{F}$: a **tick-tock**;\n- with $100\\,\\text{nF}$: a **continuous tone**.',
        },
        components: ['BC547', 'BC557', '2u2 / 100n', '200k pot', 'HP 8Ω', '9V'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans le clignotant à 2 transistors (p. 91), si l’on double la valeur des deux condensateurs ($100\\,\\mu\\text{F} \\rightarrow 220\\,\\mu\\text{F}$), comment évolue le clignotement ?',
        ar: 'في الومّاض بترانزستورين (ص ٩١)، إذا ضوعف المكثفان ($100\\,\\mu\\text{F} \\rightarrow 220\\,\\mu\\text{F}$)، كيف يتغيّر الوميض؟',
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
        ar: '**الجواب: يصبح أبطأ بنحو الضعف.** دور الانقلاب **يتناسب مع $R \\times C$**. ومكثف أكبر بمرتين يستغرق ضعف الوقت للشحن والتفريغ: فيُقسم التردد **على اثنين**.',
        en: '**Answer: it becomes about twice as slow.** The switching period is **proportional to $R \\times C$**. A capacitor twice as large takes twice as long to charge and discharge: the frequency is therefore **halved**.',
      },
    },
    teacherNote: {
      fr: '**Remarque du livre (p. 75).** Le chenillard « Running Hole » exige un **nombre impair** de transistors (3, 5, 7…). Avec un nombre pair, la boucle se figerait en deux moitiés statiques !',
      ar: '**ملاحظة الكتاب (ص ٧٥).** يحتاج ملاحق «Running Hole» إلى **عدد فردي** من الترانزستورات (3، 5، 7…). ومع عدد زوجي، تتجمّد الحلقة في نصفين ساكنين!',
      en: '**Book remark (p. 75).** The “Running Hole” chaser needs an **odd number** of transistors (3, 5, 7…). With an even number, the loop would freeze into two static halves!',
    },
  },
  {
    id: 7,
    slug: 'boost-1v5',
    pageRef: 'pp. 34–38, 103, 105',
    title: {
      fr: '7. Allumer une LED de 3,4 V avec une pile de 1,5 V',
      ar: '٧. تشغيل LED بجهد 3.4 V من بطارية 1.5 V',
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
      ar: '### المشكلة\nيحتاج LED أحمر إلى $1.7\\,\\text{V}$ على الأقل، وLED أبيض إلى $3.2\\,\\text{V}$ على الأقل: فبطارية $1.5\\,\\text{V}$ واحدة **لا يمكنها أبداً إضاءتهما مباشرةً**.\n\n### حيلتان من الكتاب\n- **تكديس** مكثف مشحون على التوالي مع البطارية (ص ٣٤)؛\n- **قطع** التيار **فجأةً** في ملف لإحداث ذروة جهد (ص ٣٦ وص ١٠٣).',
      en: '### The problem\nA red LED needs at least $1.7\\,\\text{V}$, and a white LED at least $3.2\\,\\text{V}$: a single $1.5\\,\\text{V}$ cell **can never light them directly**.\n\n### Two tricks from the book\n- **Stack** a charged capacitor in series with the cell (p. 34);\n- **Abruptly interrupt** the current in a coil to create a voltage spike (pp. 36 and 103).',
    },
    theory: [
      {
        fr: "### Pompe de charge « LED on 1.5V Supply » (p. 34)\n1. **Phase A** : le condensateur de $1\\,\\mu\\text{F}$ se charge à environ $1{,}3\\,\\text{V}$.\n2. **Phase B** : le transistor ramène son pôle positif à $0\\,\\text{V}$. Le condensateur conservant sa tension, son pôle négatif passe à $-1\\,\\text{V}$.\n3. La LED voit alors : $1{,}5\\,\\text{V} - (-1\\,\\text{V}) = 2{,}5\\,\\text{V}$ !\n\n[À retenir : pompe de charge : le condensateur chargé s’empile sur la pile et additionne les tensions.]",
        ar: "### مضخة الشحنة «LED on 1.5V Supply» (ص ٣٤)\n1. **المرحلة A**: يُشحن المكثف $1\\,\\mu\\text{F}$ إلى نحو $1.3\\,\\text{V}$.\n2. **المرحلة B**: يسحب الترانزستور طرفه الموجب إلى $0\\,\\text{V}$. ولأن المكثف يحافظ على جهده، ينتقل طرفه السالب إلى $-1\\,\\text{V}$.\n3. فيرى الـ LED عندئذ: $1.5\\,\\text{V} - (-1\\,\\text{V}) = 2.5\\,\\text{V}$!\n\n[للتذكّر : مضخّة الشحن: المكثّف المشحون يتراكب مع البطارية فتُجمع الجهود.]",
        en: "### “LED on 1.5V Supply” charge pump (p. 34)\n1. **Phase A**: the $1\\,\\mu\\text{F}$ capacitor charges to about $1.3\\,\\text{V}$.\n2. **Phase B**: the transistor pulls its positive terminal to $0\\,\\text{V}$. Since the capacitor keeps its voltage, its negative terminal goes to $-1\\,\\text{V}$.\n3. The LED then sees: $1.5\\,\\text{V} - (-1\\,\\text{V}) = 2.5\\,\\text{V}$!\n\n[Key point : charge pump: the charged capacitor stacks on top of the battery and the voltages add up.]",
      },
      {
        fr: "### Torche $1{,}5\\,\\text{V}$ / Bike Flasher (p. 36–38 et 103)\n- **Transistor passant** : la bobine accumule de l’**énergie magnétique**.\n- **Transistor bloqué** : cette énergie est libérée brutalement et fait bondir la tension ($V = L \\cdot \\dfrac{dI}{dt}$), jusqu’à allumer la LED blanche.\n\n[Exemple : $L = 100\\,\\mu\\text{H}$, $50\\,\\text{mA}$ coupés en $1\\,\\mu\\text{s}$ : $V = 100\\,\\mu \\times 0{,}05 / 1\\,\\mu = 5\\,\\text{V}$, de quoi allumer une LED blanche.]\n\n[À retenir : couper brutalement le courant d’une bobine fait bondir la tension.]",
        ar: "### كشّاف / ومّاض دراجة $1.5\\,\\text{V}$ (ص ٣٦–٣٨ وص ١٠٣)\n- **الترانزستور في التوصيل**: يخزّن الملف **طاقة مغناطيسية**.\n- **الترانزستور مقطوع**: تتحرّر هذه الطاقة فجأةً وتجعل الجهد يقفز ($V = L \\cdot \\dfrac{dI}{dt}$) بما يكفي لإضاءة الـ LED الأبيض.\n\n[مثال : $L = 100\\,\\mu\\text{H}$ و$50\\,\\text{mA}$ تُقطع في $1\\,\\mu\\text{s}$: $V = 100\\,\\mu \\times 0{,}05 / 1\\,\\mu = 5\\,\\text{V}$، وهذا يكفي لإضاءة LED أبيض.]\n\n[للتذكّر : قطع تيار وشيعة فجأة يجعل الجهد يقفز.]",
        en: "### $1.5\\,\\text{V}$ Torch / Bike Flasher (pp. 36–38 and 103)\n- **Transistor on**: the coil stores **magnetic energy**.\n- **Transistor off**: this energy is released abruptly and makes the voltage jump ($V = L \\cdot \\dfrac{dI}{dt}$) high enough to light the white LED.\n\n[Example : $L = 100\\,\\mu\\text{H}$, $50\\,\\text{mA}$ cut in $1\\,\\mu\\text{s}$: $V = 100\\,\\mu \\times 0.05 / 1\\,\\mu = 5\\,\\text{V}$, enough to light a white LED.]\n\n[Key point : cutting a coil’s current abruptly makes the voltage jump.]",
      },
    ],
    formula: '$V_{LED} = V_{batt} + |V_{boost}|$',
    formulaVars: [
      { symbol: '$V_{batt}$', meaning: { fr: 'Pile de $1{,}5\\,\\text{V}$ (même usée !)', ar: 'بطارية $1.5\\,\\text{V}$ (حتى المستهلكة!)', en: '$1.5\\,\\text{V}$ cell (even a worn one!)' }, unit: '$\\text{V}$' },
      { symbol: '$V_{cap}\\ /\\ L \\cdot \\frac{dI}{dt}$', meaning: { fr: 'Surtension apportée par $C$ ou par $L$', ar: 'الرفع الذي يضيفه $C$ أو $L$', en: 'Boost added by $C$ or by $L$' }, unit: '$+1$ à $+5\\,\\text{V}$' },
    ],
    examples: [
      {
        id: 'charge-pump',
        pageRef: 'p. 34–35',
        title: { fr: 'Pompe de charge 1,5 V → 2,5 V (schémas A et B)', ar: 'مضخة الشحنة 1.5V ← 2.5V (ص ٣٤)', en: 'Charge Pump 1.5 V → 2.5 V (Diagrams A & B)' },
        summary: {
          fr: 'Basculez entre la phase A (charge du $1\\,\\mu\\text{F}$) et la phase B (addition des tensions dans la LED), ou laissez tourner en mode automatique !',
          ar: 'بدّل بين المرحلة A (شحن المكثف $1\\,\\mu\\text{F}$) والمرحلة B (جمع الجهود في الـ LED)، أو اتركها تعمل في الوضع التلقائي!',
          en: 'Switch between phase A (charging the $1\\,\\mu\\text{F}$) and phase B (voltages adding up in the LED), or let it run in automatic mode!',
        },
        howItWorks: {
          fr: 'Un oscillateur à deux BC547 commande en boucle un 3ᵉ transistor.\n\n1. **Phase A — charge.** Le condensateur de $1\\,\\mu\\text{F}$ se charge entre $+1{,}5\\,\\text{V}$ et la masse, jusqu’à environ $1{,}3\\,\\text{V}$.\n2. **Phase B — décalage.** Le transistor relie brusquement la borne positive du condensateur à $0\\,\\text{V}$. La tension à ses bornes ne pouvant pas changer instantanément, sa borne négative chute à $-1{,}3\\,\\text{V}$ !\n3. **Addition.** La LED rouge voit $+1{,}5\\,\\text{V}$ d’un côté et $-1{,}3\\,\\text{V}$ de l’autre : environ $2{,}5\\,\\text{V}$ nets, ce qui suffit à la faire briller.\n\n[Note pédagogique : l’écart théorique serait $1{,}5 - (-1{,}3) = 2{,}8\\,\\text{V}$ ; la valeur nette d’environ $2{,}5\\,\\text{V}$ tient compte des chutes de tension dans les transistors et de la décharge partielle du condensateur pendant l’impulsion.]',
          ar: 'مذبذب بترانزستورين BC547 يقود ترانزستوراً ثالثاً بشكل متكرّر.\n\n1. **المرحلة A — الشحن.** يُشحن المكثف $1\\,\\mu\\text{F}$ بين $+1.5\\,\\text{V}$ والأرضي، حتى نحو $1.3\\,\\text{V}$.\n2. **المرحلة B — إزاحة المستوى.** يصل الترانزستور فجأةً الطرف الموجب للمكثف بـ $0\\,\\text{V}$. ولأن الجهد على طرفيه لا يمكن أن يتغيّر لحظياً، ينخفض طرفه السالب إلى $-1.3\\,\\text{V}$!\n3. **الجمع.** يرى الـ LED الأحمر $+1.5\\,\\text{V}$ من جهة و$-1.3\\,\\text{V}$ من الجهة الأخرى: أي نحو $2.5\\,\\text{V}$ صافية، وهذا يكفي لإضاءته.\n\n[ملاحظة تربوية : الفرق النظري سيكون $1.5 - (-1.3) = 2.8\\,\\text{V}$؛ والقيمة الصافية التي تقارب $2.5\\,\\text{V}$ تأخذ في الحسبان هبوطات الجهد في الترانزستورات والتفريغ الجزئي للمكثف أثناء النبضة.]',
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
          ar: 'ملف هوائي بسيط (30 + 30 لفة، دون فيريت!) ومكثف $10\\,\\mu\\text{F}$ يجعلان مصباحَي LED أبيضين على التوالي يومضان من $1.5\\,\\text{V}$.',
          en: 'A simple air-core coil (30 + 30 turns, no ferrite!) and a $10\\,\\mu\\text{F}$ capacitor flash 2 white LEDs in series from $1.5\\,\\text{V}$.',
        },
        howItWorks: {
          fr: 'Le double bobinage (30 + 30 spires à air) fonctionne comme un petit **transformateur à réaction**.\n\n1. **Démarrage.** La résistance de $100\\,\\text{k}\\Omega$ et le condensateur de $10\\,\\mu\\text{F}$ mettent le BC547 en conduction.\n2. **Emballement.** Le courant augmente dans la bobine, ce qui renforce encore la commande de la base.\n3. **Coupure.** Quand le condensateur bloque le transistor d’un coup, le **champ magnétique s’effondre**.\n4. **Éclair.** Une pointe de plus de $6{,}5\\,\\text{V}$ allume brièvement les deux LEDs blanches en série (environ $3{,}3\\,\\text{V}$ chacune), avec une simple pile de $1{,}5\\,\\text{V}$.',
          ar: 'يعمل الملف المزدوج (30 + 30 لفة هوائية) كـ**محوّل تغذية راجعة** صغير.\n\n1. **الإقلاع.** تشغّل المقاومة $100\\,\\text{k}\\Omega$ والمكثف $10\\,\\mu\\text{F}$ الترانزستور BC547.\n2. **التصاعد.** يرتفع التيار في الملف، ما يقوّي قيادة القاعدة أكثر.\n3. **القطع.** عندما يقطع المكثف الترانزستور فجأةً، **ينهار المجال المغناطيسي**.\n4. **الوميض.** ذروة تفوق $6.5\\,\\text{V}$ تُضيء لحظياً مصباحَي LED الأبيضين على التوالي (نحو $3.3\\,\\text{V}$ لكلٍّ منهما)، من بطارية واحدة $1.5\\,\\text{V}$.',
          en: 'The double winding (30 + 30 air-core turns) works like a small **feedback transformer**.\n\n1. **Start-up.** The $100\\,\\text{k}\\Omega$ resistor and the $10\\,\\mu\\text{F}$ capacitor turn the BC547 on.\n2. **Build-up.** Current rises in the coil, which strengthens the base drive even further.\n3. **Cut-off.** When the capacitor suddenly turns the transistor off, the **magnetic field collapses**.\n4. **Flash.** A spike above $6.5\\,\\text{V}$ briefly lights the two white LEDs in series (about $3.3\\,\\text{V}$ each), from a single $1.5\\,\\text{V}$ cell.',
        },
        components: ['BC547', 'Bobine 30t+30t air', '10u', '100k', '2×LED Blanche', '1.5V'],
      },
      {
        id: 'joule-thief',
        pageRef: 'p. 103',
        title: { fr: 'Torche LED blanche 1,5 V (ferrite F29)', ar: 'كشّاف LED أبيض 1.5 V (فيريت F29، ص ١٠٣)', en: '1.5 V White LED Torch (F29 Ferrite)' },
        summary: {
          fr: 'Avec un noyau de ferrite F29 (60 + 40 spires) et un BC337, le montage oscille à haute fréquence et fournit un faisceau blanc continu très lumineux, jusqu’à une tension de pile de $0{,}85\\,\\text{V}$.',
          ar: 'مع قلب فيريت F29 (60 + 40 لفة) وترانزستور BC337، تتذبذب الدارة بتردد عالٍ وتعطي حزمة ضوء بيضاء ساطعة جداً ومستمرة، حتى جهد بطارية $0.85\\,\\text{V}$.',
          en: 'With an F29 ferrite core (60 + 40 turns) and a BC337, the circuit oscillates at high frequency and delivers a very bright, continuous white beam, down to a cell voltage of $0.85\\,\\text{V}$.',
        },
        howItWorks: {
          fr: '### Le rôle de la ferrite\nLe tore en ferrite F29 (60 + 40 spires) stocke **bien plus d’énergie magnétique** qu’une bobine à air : le BC337 oscille entre $30\\,\\text{kHz}$ et $100\\,\\text{kHz}$.\n\n### Le cycle\n1. **Phase ON** : la bobine emmagasine le courant de la pile.\n2. **Saturation** : dès que la ferrite sature, le BC337 se bloque.\n3. **Impulsion** : la bobine envoie une impulsion de plus de $3{,}4\\,\\text{V}$ directement dans la LED blanche.\n\nÀ cette fréquence, l’œil perçoit une **lumière parfaitement continue**, même avec une pile usée descendue à $0{,}85\\,\\text{V}$.',
          ar: '### دور الفيريت\nتخزّن حلقة الفيريت F29 (60 + 40 لفة) **طاقة مغناطيسية أكبر بكثير** من الملف الهوائي: يتذبذب BC337 بين $30\\,\\text{kHz}$ و$100\\,\\text{kHz}$.\n\n### الدورة\n1. **مرحلة التشغيل**: يخزّن الملف التيار القادم من البطارية.\n2. **الإشباع**: بمجرد أن تتشبّع الفيريت، ينقطع BC337.\n3. **النبضة**: يرسل الملف نبضة تفوق $3.4\\,\\text{V}$ مباشرةً إلى الـ LED الأبيض.\n\nوبهذا التردد، ترى العين **ضوءاً ثابتاً تماماً**، حتى مع بطارية مستهلكة حتى $0.85\\,\\text{V}$.',
          en: '### The role of the ferrite\nThe F29 ferrite toroid (60 + 40 turns) stores **far more magnetic energy** than an air-core coil: the BC337 oscillates between $30\\,\\text{kHz}$ and $100\\,\\text{kHz}$.\n\n### The cycle\n1. **ON phase**: the coil stores current from the cell.\n2. **Saturation**: as soon as the ferrite saturates, the BC337 turns off.\n3. **Pulse**: the coil sends a pulse above $3.4\\,\\text{V}$ straight into the white LED.\n\nAt this frequency, the eye sees a **perfectly steady light**, even with a worn cell down to $0.85\\,\\text{V}$.',
        },
        components: ['BC337', 'Ferrite F29 60t+40t', '2k7', '10n', 'LED Blanche', '1.5V'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans le Bike Flasher / Joule Thief (p. 38 et 103), si l’on retire la LED blanche pendant que le circuit oscille, que risque le transistor ?',
        ar: 'في ومّاض الدراجة / Joule Thief (ص ٣٨ وص ١٠٣)، ما الخطر الذي يتعرّض له الترانزستور إذا نُزع الـ LED الأبيض أثناء تذبذب الدارة؟',
        en: 'In the Bike Flasher / Joule Thief (pp. 38 and 103), what risk does the transistor face if the white LED is removed while the circuit is oscillating?',
      },
      options: [
        { fr: 'La tension de crête n’est plus absorbée : elle peut dépasser $25$ à $45\\,\\text{V}$ et détruire le transistor', ar: 'لا تُمتصّ ذروة الجهد بعد ذلك: قد تتجاوز $25$ إلى $45\\,\\text{V}$ وتُتلف الترانزستور', en: 'The peak voltage is no longer absorbed: it can exceed $25$ to $45\\,\\text{V}$ and destroy the transistor' },
        { fr: 'La pile se recharge instantanément', ar: 'تشحن البطارية نفسها فوراً', en: 'The cell recharges instantly' },
        { fr: 'Rien, la bobine reste à $1{,}5\\,\\text{V}$', ar: 'لا شيء؛ يبقى الملف عند $1.5\\,\\text{V}$', en: 'Nothing; the coil stays at $1.5\\,\\text{V}$' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : la surtension peut détruire le transistor.** Le livre le signale explicitement (p. 40 et p. 103) : sans la LED pour absorber les pointes de tension et les **limiter à environ $3{,}4\\,\\text{V}$**, la bobine génère de $25\\,\\text{V}$ à $100\\,\\text{V}$ en circuit ouvert !',
        ar: '**الجواب: قد تُتلف ذروة الجهد الترانزستور.** يحذّر الكتاب صراحةً (ص ٤٠ وص ١٠٣): دون الـ LED لامتصاص الذروات و**تحديدها عند نحو $3.4\\,\\text{V}$**، يولّد الملف من $25\\,\\text{V}$ إلى $100\\,\\text{V}$ في الدارة المفتوحة!',
        en: '**Answer: the voltage spike can destroy the transistor.** The book explicitly warns (p. 40 and p. 103): without the LED to absorb the spikes and **clamp them to about $3.4\\,\\text{V}$**, the coil generates $25\\,\\text{V}$ to $100\\,\\text{V}$ open-circuit!',
      },
    },
    teacherNote: {
      fr: '**Observation du livre (p. 37 et 103).** Notre œil est sensible à la **luminosité de crête** des impulsions rapides : à courant moyen égal, une LED alimentée par impulsions paraît donc **plus lumineuse** qu’en continu !',
      ar: '**ملاحظة الكتاب (ص ٣٧ وص ١٠٣).** تستجيب أعيننا لـ**سطوع الذروة** في النبضات السريعة: فبالتيار المتوسط نفسه، يبدو الـ LED المغذّى بالنبضات **أسطع** من المغذّى بشكل مستمر!',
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
      ar: 'هسترة الشحن بين $12.5\\,\\text{V}$ و$13.7\\,\\text{V}$، وتنظيم فعّال دون هدر',
      en: 'Charge hysteresis between $12.5\\,\\text{V}$ and $13.7\\,\\text{V}$, and active regulation without waste',
    },
    analogyTitle: {
      fr: 'La zone mémoire (hystérésis) et la soupape de limitation',
      ar: 'نطاق الذاكرة (الهسترة) وصمّام تحديد التيار',
      en: 'The Memory Zone (Hysteresis) and the Relief Valve',
    },
    analogyText: {
      fr: '### Pourquoi une hystérésis ?\nSans **zone mémoire** (hystérésis), le relais d’un chargeur solaire claquerait sans arrêt autour de $13{,}7\\,\\text{V}$ !\n\n### Le fonctionnement\n- Le montage **coupe la charge à $13{,}7\\,\\text{V}$** ;\n- il **attend que la batterie redescende à $12{,}5\\,\\text{V}$** avant de reprendre ;\n- entre-temps, les $3{,}25\\,\\text{W}$ du panneau sont dissipés dans une **résistance de délestage** de $100\\,\\Omega$.',
      ar: '### لماذا الهسترة؟\nدون **منطقة ذاكرة** (هسترة)، سيطقطق مرحّل الشاحن الشمسي باستمرار حول $13.7\\,\\text{V}$!\n\n### كيف تعمل\n- **تقطع** الدارة **الشحن عند $13.7\\,\\text{V}$**؛\n- و**تنتظر أن تعود البطارية إلى $12.5\\,\\text{V}$** قبل الاستئناف؛\n- وفي الأثناء، تُصرَّف قدرة اللوح $3.25\\,\\text{W}$ في **مقاومة حِمل وهمي** $100\\,\\Omega$.',
      en: '### Why hysteresis?\nWithout a **memory zone** (hysteresis), a solar charger relay would chatter constantly around $13.7\\,\\text{V}$!\n\n### How it works\n- The circuit **cuts charging at $13.7\\,\\text{V}$**;\n- it **waits for the battery to fall back to $12.5\\,\\text{V}$** before resuming;\n- in the meantime, the panel’s $3.25\\,\\text{W}$ is dumped into a $100\\,\\Omega$ **dummy-load resistor**.',
    },
    theory: [
      {
        fr: "### Chargeur solaire $12\\,\\text{V}$ (p. 18)\nUn panneau de $18\\,\\text{V}$ ($28$ cellules $\\times\\ 0{,}6\\,\\text{V}$) est indispensable pour dépasser les $\\approx 15\\,\\text{V}$ nécessaires : tension d’une batterie pleine **plus** chute dans la diode.\n\nÀ $13{,}7\\,\\text{V}$, le BC547 fait basculer le relais K1 vers la résistance de $100\\,\\Omega$ / $5\\,\\text{W}$, qui dissipe :\n$$P = \\dfrac{18^2}{100} \\approx 3{,}24\\,\\text{W}$$\n\n[Exemple : sous $18\\,\\text{V}$, la $100\\,\\Omega$ absorbe $0{,}18\\,\\text{A}$ : le panneau débite dans la résistance au lieu de surcharger la batterie.]\n\n[À retenir : batterie pleine ($13{,}7\\,\\text{V}$) : le relais détourne l’énergie vers une charge de délestage.]",
        ar: "### الشاحن الشمسي $12\\,\\text{V}$ (ص ١٨)\nلا غنى عن لوح $18\\,\\text{V}$ ($28$ خلية $\\times\\ 0.6\\,\\text{V}$) لتجاوز الـ $\\approx 15\\,\\text{V}$ المطلوبة: جهد البطارية المشحونة **زائد** هبوط الدايود.\n\nعند $13.7\\,\\text{V}$، يحوّل BC547 المرحّل K1 نحو المقاومة $100\\,\\Omega$ / $5\\,\\text{W}$، التي تبدّد:\n$$P = \\dfrac{18^2}{100} \\approx 3.24\\,\\text{W}$$\n\n[مثال : تحت $18\\,\\text{V}$ تمتصّ المقاومة $100\\,\\Omega$ تياراً $0{,}18\\,\\text{A}$: يصبّ اللوح في المقاومة بدل أن يُفرط في شحن البطارية.]\n\n[للتذكّر : بطارية ممتلئة ($13{,}7\\,\\text{V}$): يحوّل المرحّل الطاقة نحو حمل تفريغ.]",
        en: "### $12\\,\\text{V}$ solar charger (p. 18)\nAn $18\\,\\text{V}$ panel ($28$ cells $\\times\\ 0.6\\,\\text{V}$) is essential to exceed the $\\approx 15\\,\\text{V}$ required: full-battery voltage **plus** the diode drop.\n\nAt $13.7\\,\\text{V}$, the BC547 switches relay K1 over to the $100\\,\\Omega$ / $5\\,\\text{W}$ resistor, which dissipates:\n$$P = \\dfrac{18^2}{100} \\approx 3.24\\,\\text{W}$$\n\n[Example : at $18\\,\\text{V}$ the $100\\,\\Omega$ draws $0.18\\,\\text{A}$: the panel dumps into the resistor instead of overcharging the battery.]\n\n[Key point : full battery ($13.7\\,\\text{V}$): the relay diverts the energy into a dump load.]",
      },
      {
        fr: "### Source de courant constant (p. 45–46)\n1. Le courant traverse une résistance de mesure $R_{sense}$, qui développe une tension $I \\times R$.\n2. Dès que cette tension atteint $0{,}6\\,\\text{V}$, un BC547 conduit et **détourne le courant de base** du transistor de puissance.\n3. Le courant reste ainsi **fixé à environ $25\\,\\text{mA}$**, que l’alimentation fournisse $6\\,\\text{V}$ ou $15\\,\\text{V}$ !\n\n[Exemple : $R_{sense} = 24\\,\\Omega$ : $I = 0{,}6 / 24 = 25\\,\\text{mA}$ ; pour $10\\,\\text{mA}$, prenez $60\\,\\Omega$.]\n\n[À retenir : $I \\approx 0{,}6\\,\\text{V} / R_{sense}$, quelle que soit l’alimentation.]",
        ar: "### مصدر التيار الثابت (ص ٤٥–٤٦)\n1. يمرّ التيار عبر مقاومة قياس $R_{sense}$، تُنشئ جهداً $I \\times R$.\n2. بمجرد أن يبلغ هذا الجهد $0.6\\,\\text{V}$، يوصل BC547 و**يحوّل تيار قاعدة** ترانزستور القدرة.\n3. فيبقى التيار **ثابتاً عند نحو $25\\,\\text{mA}$**، سواء كانت التغذية $6\\,\\text{V}$ أو $15\\,\\text{V}$!\n\n[مثال : $R_{sense} = 24\\,\\Omega$: $I = 0{,}6 / 24 = 25\\,\\text{mA}$؛ ولـ $10\\,\\text{mA}$ خذ $60\\,\\Omega$.]\n\n[للتذكّر : $I \\approx 0{,}6\\,\\text{V} / R_{sense}$ مهما كانت التغذية.]",
        en: "### Constant current source (pp. 45–46)\n1. The current flows through a sense resistor $R_{sense}$, which develops a voltage $I \\times R$.\n2. As soon as this voltage reaches $0.6\\,\\text{V}$, a BC547 turns on and **diverts the base current** of the power transistor.\n3. The current thus stays **fixed at about $25\\,\\text{mA}$**, whether the supply is $6\\,\\text{V}$ or $15\\,\\text{V}$!\n\n[Example : $R_{sense} = 24\\,\\Omega$: $I = 0.6 / 24 = 25\\,\\text{mA}$; for $10\\,\\text{mA}$, use $60\\,\\Omega$.]\n\n[Key point : $I \\approx 0.6\\,\\text{V} / R_{sense}$, whatever the supply.]",
      },
    ],
    formula: '$P = \\dfrac{V^2}{R} \\quad \\big| \\quad I_{const} \\approx \\dfrac{0{,}6\\,\\text{V}}{R_{sense}}$',
    formulaVars: [
      { symbol: '$13{,}7\\,\\text{V}\\ /\\ 12{,}5\\,\\text{V}$', meaning: { fr: 'Seuils haut et bas (hystérésis)', ar: 'عتبتا الفصل وإعادة الشحن', en: 'High and low thresholds (hysteresis)' }, unit: '$\\text{V}$' },
      { symbol: '$P_{dummy}$', meaning: { fr: 'Puissance dissipée ($18^2 / 100$)', ar: 'القدرة المبدّدة ($18^2 / 100$)', en: 'Dissipated power ($18^2 / 100$)' }, unit: '$3{,}24\\,\\text{W}$' },
      { symbol: '$I_{const}$', meaning: { fr: 'Courant régulé (ex. $R = 22\\,\\Omega \\rightarrow 27\\,\\text{mA}$)', ar: 'التيار المنظَّم (مثلاً $R = 22\\,\\Omega \\rightarrow 27\\,\\text{mA}$)', en: 'Regulated current (e.g. $R = 22\\,\\Omega \\rightarrow 27\\,\\text{mA}$)' }, unit: '$\\text{mA}$' },
    ],
    examples: [
      {
        id: 'solar-charger',
        pageRef: 'p. 18',
        title: { fr: 'Régulateur solaire à relais 12 V', ar: 'منظّم الشاحن الشمسي 12V (ص ١٨)', en: '12 V Solar Relay Regulator' },
        summary: {
          fr: 'Montez $V_{batt}$ jusqu’à $13{,}7\\,\\text{V}$ (le relais bascule vers la $100\\,\\Omega$, qui chauffe à $3{,}24\\,\\text{W}$), puis redescendez : la charge ne reprend qu’à $V_{batt} \\leq 12{,}5\\,\\text{V}$.',
          ar: 'ارفع $V_{batt}$ إلى $13.7\\,\\text{V}$ (ينتقل المرحّل إلى المقاومة $100\\,\\Omega$، التي تسخن بقدرة $3.24\\,\\text{W}$)، ثم اخفضه: لا يُستأنف الشحن إلا عند $V_{batt} \\leq 12.5\\,\\text{V}$.',
          en: 'Raise $V_{batt}$ to $13.7\\,\\text{V}$ (the relay switches to the $100\\,\\Omega$, which heats up at $3.24\\,\\text{W}$), then lower it: charging only resumes at $V_{batt} \\leq 12.5\\,\\text{V}$.',
        },
        howItWorks: {
          fr: '### Mesure de la tension\nLe potentiomètre de $1\\,\\text{k}\\Omega$ prélève une fraction de la tension de la batterie et l’applique à la base du BC547.\n\n### Les deux états\n- **Sous $13{,}7\\,\\text{V}$** : le transistor est bloqué ; le relais laisse passer le courant du panneau $18\\,\\text{V}$ vers la batterie.\n- **À $13{,}7\\,\\text{V}$** : le BC547 conduit et enclenche le relais. Le panneau est alors dévié vers la résistance de délestage de $100\\,\\Omega$ / $5\\,\\text{W}$ :\n$$P = \\dfrac{18^2}{100} = 3{,}24\\,\\text{W}$$\n\n### L’origine de l’hystérésis\nUn relais demande **moins de courant pour rester collé que pour s’enclencher**. La charge attend donc que la tension retombe à $12{,}5\\,\\text{V}$ avant de reprendre.',
          ar: '### قياس الجهد\nيأخذ مقياس الجهد $1\\,\\text{k}\\Omega$ جزءاً من جهد البطارية ويطبّقه على قاعدة BC547.\n\n### الحالتان\n- **تحت $13.7\\,\\text{V}$**: الترانزستور مقطوع؛ ويمرّر المرحّل التيار من اللوح $18\\,\\text{V}$ إلى البطارية.\n- **عند $13.7\\,\\text{V}$**: يوصل BC547 ويُشغّل المرحّل. فيُحوَّل اللوح نحو الحِمل الوهمي $100\\,\\Omega$ / $5\\,\\text{W}$:\n$$P = \\dfrac{18^2}{100} = 3.24\\,\\text{W}$$\n\n### مصدر الهسترة\nيحتاج المرحّل إلى **تيار أقل للبقاء مُشغَّلاً من التيار اللازم لتشغيله**. لذلك ينتظر الشحن أن ينخفض الجهد إلى $12.5\\,\\text{V}$ قبل أن يُستأنف.',
          en: '### Measuring the voltage\nThe $1\\,\\text{k}\\Omega$ potentiometer takes a fraction of the battery voltage and applies it to the BC547 base.\n\n### The two states\n- **Below $13.7\\,\\text{V}$**: the transistor is off; the relay passes current from the $18\\,\\text{V}$ panel to the battery.\n- **At $13.7\\,\\text{V}$**: the BC547 conducts and pulls in the relay. The panel is then diverted to the $100\\,\\Omega$ / $5\\,\\text{W}$ dummy load:\n$$P = \\dfrac{18^2}{100} = 3.24\\,\\text{W}$$\n\n### Where the hysteresis comes from\nA relay needs **less current to stay pulled in than to pull in**. Charging therefore waits until the voltage falls back to $12.5\\,\\text{V}$ before resuming.',
        },
        components: ['Panneau 18V (28 cel.)', 'BC547', 'Pot 1k', 'Relais 12V', '100R 5W', 'Batterie 12V'],
      },
      {
        id: 'constant-current',
        pageRef: 'p. 45–46',
        title: { fr: 'Source de courant constant (6 V à 15 V)', ar: 'مصدر التيار الثابت (6 V إلى 15 V، ص ٤٥–٤٦)', en: 'Constant Current Source (6 V to 15 V)' },
        summary: {
          fr: 'Faites varier la tension de $6\\,\\text{V}$ à $15\\,\\text{V}$ et choisissez $R_{sense}$ ($120\\,\\Omega$, $47\\,\\Omega$, $22\\,\\Omega$) : le BC547 régule automatiquement $I_{LED}$, sans qu’il faille recalculer la résistance !',
          ar: 'غيّر الجهد من $6\\,\\text{V}$ إلى $15\\,\\text{V}$ واختر $R_{sense}$ ($120\\,\\Omega$، $47\\,\\Omega$، $22\\,\\Omega$): ينظّم BC547 التيار $I_{LED}$ تلقائياً، دون حاجة إلى إعادة حساب المقاومة!',
          en: 'Vary the voltage from $6\\,\\text{V}$ to $15\\,\\text{V}$ and choose $R_{sense}$ ($120\\,\\Omega$, $47\\,\\Omega$, $22\\,\\Omega$): the BC547 regulates $I_{LED}$ automatically, with no need to recalculate the resistor!',
        },
        howItWorks: {
          fr: '### Le chemin du courant\nTout le courant des LEDs traverse le transistor BD679, puis rejoint la masse à travers la résistance de mesure $R_{sense}$. Il y crée la tension :\n$$U_{sense} = I_{LED} \\times R_{sense}$$\n\n### La boucle de régulation\n1. La base du petit BC547 **surveille** cette tension $U_{sense}$.\n2. Dès qu’elle approche $0{,}6\\,\\text{V}$, le BC547 conduit et **détourne** le courant issu de la $10\\,\\text{k}\\Omega$, loin de la base du BD679.\n3. Ce frein automatique maintient le courant à :\n$$I_{const} \\approx \\dfrac{0{,}6\\,\\text{V}}{R_{sense}}$$\n\nCe résultat est indépendant de la tension de la batterie, qu’elle fournisse $6\\,\\text{V}$ ou $15\\,\\text{V}$.',
          ar: '### مسار التيار\nيمرّ كل تيار الـ LED عبر الترانزستور BD679، ثم يعود إلى الأرضي عبر مقاومة القياس $R_{sense}$، فيُنشئ الجهد:\n$$U_{sense} = I_{LED} \\times R_{sense}$$\n\n### حلقة التنظيم\n1. **تراقب** قاعدة BC547 الصغير هذا الجهد $U_{sense}$.\n2. بمجرد أن يقترب من $0.6\\,\\text{V}$، يوصل BC547 و**يحوّل** التيار القادم من $10\\,\\text{k}\\Omega$ بعيداً عن قاعدة BD679.\n3. يثبّت هذا الكابح التلقائي التيار عند:\n$$I_{const} \\approx \\dfrac{0.6\\,\\text{V}}{R_{sense}}$$\n\nوهذه النتيجة مستقلة عن جهد البطارية، سواء قدّمت $6\\,\\text{V}$ أو $15\\,\\text{V}$.',
          en: '### The current path\nAll the LED current flows through the BD679 transistor, then returns to ground through the sense resistor $R_{sense}$, creating the voltage:\n$$U_{sense} = I_{LED} \\times R_{sense}$$\n\n### The regulation loop\n1. The base of the small BC547 **monitors** this voltage $U_{sense}$.\n2. As soon as it approaches $0.6\\,\\text{V}$, the BC547 conducts and **diverts** the current coming from the $10\\,\\text{k}\\Omega$ away from the BD679 base.\n3. This automatic brake holds the current at:\n$$I_{const} \\approx \\dfrac{0.6\\,\\text{V}}{R_{sense}}$$\n\nThis result is independent of the battery voltage, whether it supplies $6\\,\\text{V}$ or $15\\,\\text{V}$.',
        },
        components: ['BC547', 'BD679 / BC338', 'R_sense (22R–120R)', '10k', 'LEDs', '6–15V'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans le régulateur solaire (p. 18), la batterie vient d’atteindre $13{,}7\\,\\text{V}$ et le relais coupe la charge. Si la tension redescend ensuite à $13{,}0\\,\\text{V}$, le chargeur reprend-il ?',
        ar: 'في المنظّم الشمسي (ص ١٨)، بلغت البطارية للتوّ $13.7\\,\\text{V}$ وقطع المرحّل الشحن. إذا انخفض الجهد بعد ذلك إلى $13.0\\,\\text{V}$، هل يُستأنف الشحن؟',
        en: 'In the solar regulator (p. 18), the battery has just reached $13.7\\,\\text{V}$ and the relay cuts charging. If the voltage then drops to $13.0\\,\\text{V}$, does charging resume?',
      },
      options: [
        { fr: 'Oui, immédiatement sous $13{,}7\\,\\text{V}$', ar: 'نعم، فوراً تحت $13.7\\,\\text{V}$', en: 'Yes, immediately below $13.7\\,\\text{V}$' },
        { fr: 'Non, il reste coupé jusqu’à environ $12{,}5\\,\\text{V}$', ar: 'لا، يبقى مقطوعاً حتى نحو $12.5\\,\\text{V}$', en: 'No, it stays off until about $12.5\\,\\text{V}$' },
        { fr: 'Il grille la batterie', ar: 'يحرق البطارية', en: 'It destroys the battery' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : non.** C’est précisément le rôle de l’**hystérésis** du relais : à $13{,}0\\,\\text{V}$, la charge reste coupée pour laisser la batterie se reposer. Elle ne reprend qu’à environ $12{,}5\\,\\text{V}$ (p. 18).',
        ar: '**الجواب: لا.** هذا بالضبط دور **هسترة** المرحّل: عند $13.0\\,\\text{V}$ يبقى الشحن مقطوعاً لترتاح البطارية. ولا يُستأنف إلا عند نحو $12.5\\,\\text{V}$ (ص ١٨).',
        en: '**Answer: no.** That is precisely the role of the relay’s **hysteresis**: at $13.0\\,\\text{V}$, charging stays off to let the battery rest. It only resumes at about $12.5\\,\\text{V}$ (p. 18).',
      },
    },
    teacherNote: {
      fr: '**Écarts relevés dans le livre (p. 18).**\n\n- Le texte annonce « $3{,}25\\,\\text{W}$ », arrondi de $18^2/100 = 3{,}24\\,\\text{W}$.\n- Le schéma dessine **24 cellules**, alors que le texte précise lui-même qu’il en faut **28** pour atteindre $17$ à $18\\,\\text{V}$.',
      ar: '**تباينات في الكتاب (ص ١٨).**\n\n- يذكر النص «$3.25\\,\\text{W}$»، وهو تقريب لـ $18^2/100 = 3.24\\,\\text{W}$.\n- يُظهر المخطط **24 خلية**، بينما يذكر النص نفسه أن **28** خلية لازمة لبلوغ $17$ إلى $18\\,\\text{V}$.',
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
      ar: 'اضبط $V_C = V_{CC}/2$ للتضخيم **دون قصّ**',
      en: 'Set $V_C = V_{CC}/2$ to amplify **without clipping**',
    },
    analogyTitle: {
      fr: 'Le point de repos (point Q) : centrer l’oscillation',
      ar: 'نقطة التشغيل الوسطى: توسيط تأرجح الإشارة في المنتصف',
      en: 'The Quiescent Point (Q-Point): Centring the Swing',
    },
    analogyText: {
      fr: 'Pour qu’un signal sonore puisse **monter ET descendre** librement entre $0\\,\\text{V}$ et $5\\,\\text{V}$, il faut placer le collecteur **exactement au milieu** ($2{,}5\\,\\text{V}$) au repos.\n\nSi ce point de repos est trop haut ou trop bas, l’onde vient buter contre le « plafond » ou le « sol » : elle est **écrêtée** et donc déformée !',
      ar: 'لكي تتأرجح إشارة صوتية **صعوداً ونزولاً** بحرية بين $0\\,\\text{V}$ و$5\\,\\text{V}$، يجب أن يكون المجمّع **في المنتصف تماماً** ($2.5\\,\\text{V}$) في السكون.\n\nوإذا كانت نقطة التشغيل هذه مرتفعة جداً أو منخفضة جداً، تصطدم الموجة بـ«السقف» أو «الأرض»: فـ**تُقصّ** وتتشوّه!',
      en: 'For an audio signal to swing **up AND down** freely between $0\\,\\text{V}$ and $5\\,\\text{V}$, the collector must sit **exactly in the middle** ($2.5\\,\\text{V}$) at rest.\n\nIf this operating point is too high or too low, the wave hits the “ceiling” or the “floor”: it is **clipped** and therefore distorted!',
    },
    theory: [
      {
        fr: "### Le montage étudié\nDans cet **étage émetteur commun** (p. 3, Schéma E), on a $R_L = 22\\,\\text{k}\\Omega$ et $V_{CC} = 5\\,\\text{V}$. Le livre montre comment ajuster $R_B$ (autour de $2{,}2\\,\\text{M}\\Omega$) jusqu’à mesurer exactement $V_C = 2{,}5\\,\\text{V}$ sur le collecteur.\n\n[Schéma à insérer : étage émetteur commun NPN alimenté sous $V_{CC} = 5\\,\\text{V}$ ; $R_B$ entre $V_{CC}$ et la base, $R_L = 22\\,\\text{k}\\Omega$ entre $V_{CC}$ et le collecteur, émetteur à la masse ; courants $I_B$ et $I_C$ fléchés entrant dans le transistor ; tension $V_C$ fléchée de la masse vers le collecteur ; tension $I_C \\times R_L$ fléchée aux bornes de $R_L$.]\n\n[Exemple : $V_C = 2{,}5\\,\\text{V}$ : $I_C = 2{,}5 / 22\\,\\text{k} \\approx 114\\,\\mu\\text{A}$ ; $I_B = 4{,}4 / 2{,}2\\,\\text{M} = 2\\,\\mu\\text{A}$, donc ce transistor a $\\beta \\approx 57$.]\n\n[À retenir : $V_C = V_{CC} - I_C \\cdot R_L$ : régler $R_B$ revient à régler $I_C$.]",
        ar: "### الدارة المدروسة\nفي **طابق الباعث المشترك** هذا (ص ٣، الشكل E)، $R_L = 22\\,\\text{k}\\Omega$ و$V_{CC} = 5\\,\\text{V}$. ويبيّن الكتاب كيف نضبط $R_B$ (نحو $2.2\\,\\text{M}\\Omega$) حتى يقرأ المجمّع $V_C = 2.5\\,\\text{V}$ تماماً.\n\n[مخطط للإدراج : طابق باعث مشترك بترانزستور NPN يتغذّى بـ $V_{CC} = 5\\,\\text{V}$؛ $R_B$ بين $V_{CC}$ والقاعدة، و$R_L = 22\\,\\text{k}\\Omega$ بين $V_{CC}$ والمجمّع، والباعث موصول بالأرضي؛ التياران $I_B$ و$I_C$ بسهمين نحو الترانزستور؛ الجهد $V_C$ بسهم من الأرضي نحو المجمّع؛ والجهد $I_C \\times R_L$ بسهم على طرفي $R_L$.]\n\n[مثال : $V_C = 2{,}5\\,\\text{V}$: $I_C = 2{,}5 / 22\\,\\text{k} \\approx 114\\,\\mu\\text{A}$؛ و$I_B = 4{,}4 / 2{,}2\\,\\text{M} = 2\\,\\mu\\text{A}$، إذن لهذا الترانزستور $\\beta \\approx 57$.]\n\n[للتذكّر : $V_C = V_{CC} - I_C \\cdot R_L$: ضبط $R_B$ يعني ضبط $I_C$.]",
        en: "### The circuit studied\nIn this **common-emitter stage** (p. 3, Diagram E), $R_L = 22\\,\\text{k}\\Omega$ and $V_{CC} = 5\\,\\text{V}$. The book shows how to adjust $R_B$ (around $2.2\\,\\text{M}\\Omega$) until the collector reads exactly $V_C = 2.5\\,\\text{V}$.\n\n[Diagram to insert: NPN common-emitter stage supplied by $V_{CC} = 5\\,\\text{V}$; $R_B$ between $V_{CC}$ and the base, $R_L = 22\\,\\text{k}\\Omega$ between $V_{CC}$ and the collector, emitter grounded; currents $I_B$ and $I_C$ arrowed into the transistor; voltage $V_C$ arrowed from ground to the collector; voltage $I_C \\times R_L$ arrowed across $R_L$.]\n\n[Example : $V_C = 2.5\\,\\text{V}$: $I_C = 2.5 / 22\\,\\text{k} \\approx 114\\,\\mu\\text{A}$; $I_B = 4.4 / 2.2\\,\\text{M} = 2\\,\\mu\\text{A}$, so this transistor has $\\beta \\approx 57$.]\n\n[Key point : $V_C = V_{CC} - I_C \\cdot R_L$: adjusting $R_B$ means adjusting $I_C$.]",
      },
      {
        fr: "### Pourquoi viser le milieu ?\nCe centrage offre la **plus grande excursion possible sans déformation** : une sinusoïde injectée à l’entrée peut osciller pleinement, aussi bien vers le haut que vers le bas.\n\n[Exemple : centré à $2{,}5\\,\\text{V}$ : environ $\\pm 2{,}3\\,\\text{V}$ d’excursion. Polarisé à $4\\,\\text{V}$ : à peine $1\\,\\text{V}$ vers le haut avant écrêtage.]\n\n[À retenir : viser $V_{CC}/2$ = autant de marge en haut qu’en bas.]",
        ar: "### لماذا نستهدف المنتصف؟\nيمنح هذا التوسيط **أكبر تأرجح ممكن دون تشوّه**: فالموجة الجيبية المحقونة في الدخل يمكنها التأرجح كاملاً صعوداً ونزولاً.\n\n[مثال : متمركز عند $2{,}5\\,\\text{V}$: نحو $\\pm 2{,}3\\,\\text{V}$ من التأرجح. ومستقطب عند $4\\,\\text{V}$: بالكاد $1\\,\\text{V}$ نحو الأعلى قبل القصّ.]\n\n[للتذكّر : استهداف $V_{CC}/2$ = هامش متساوٍ في الأعلى والأسفل.]",
        en: "### Why aim for the middle?\nThis centring gives the **largest possible undistorted swing**: a sine wave injected at the input can swing fully, both up and down.\n\n[Example : centred at $2.5\\,\\text{V}$: about $\\pm 2.3\\,\\text{V}$ of swing. Biased at $4\\,\\text{V}$: barely $1\\,\\text{V}$ upward before clipping.]\n\n[Key point : aim for $V_{CC}/2$ = equal headroom up and down.]",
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
        title: { fr: 'Défi : ajuster R_B pour V_C = 2,50 V, puis test en alternatif', ar: 'التحدّي: ضبط R_B للحصول على V_C = 2.50 V، ثم اختبار بموجة AC', en: 'Challenge: Tune R_B for V_C = 2.50 V, then AC Test' },
        summary: {
          fr: 'Ajustez $R_B$ pour viser $2{,}50\\,\\text{V}$ ($\\pm 0{,}10\\,\\text{V}$ pour obtenir 3 étoiles), puis activez le signal sinusoïdal d’entrée : l’écrêtage disparaît lorsque le point de repos est centré !',
          ar: 'اضبط $R_B$ لبلوغ $2.50\\,\\text{V}$ ($\\pm 0.10\\,\\text{V}$ تمنحك 3 نجوم)، ثم شغّل الدخل الجيبي: يختفي القصّ بمجرد توسيط نقطة التشغيل!',
          en: 'Adjust $R_B$ to hit $2.50\\,\\text{V}$ ($\\pm 0.10\\,\\text{V}$ earns 3 stars), then switch on the sine input: clipping disappears once the operating point is centred!',
        },
        howItWorks: {
          fr: 'Le calcul se fait en trois étapes :\n\n1. **Courant de base.** La résistance $R_B$ fixe le courant de repos :\n$$I_B = \\dfrac{5{,}0 - 0{,}6}{R_B}$$\n2. **Courant de collecteur.** Ce courant est amplifié : $I_C = \\beta \\cdot I_B$, et il traverse la charge $R_L = 22\\,\\text{k}\\Omega$.\n3. **Tension de collecteur.**\n$$V_C = 5{,}0 - I_C \\cdot 22\\,\\text{k}\\Omega$$\n\nAvec $R_B \\approx 2{,}2\\,\\text{M}\\Omega$, on obtient exactement $V_C = 2{,}50\\,\\text{V}$. Une onde alternative injectée à l’entrée dispose alors d’environ $\\pm 2{,}3\\,\\text{V}$ de marge, aussi bien vers le haut ($+5\\,\\text{V}$) que vers le bas ($0{,}2\\,\\text{V}$), sans être coupée.',
          ar: 'يتمّ الحساب في ثلاث مراحل:\n\n1. **تيار القاعدة.** تحدّد $R_B$ تيار السكون:\n$$I_B = \\dfrac{5.0 - 0.6}{R_B}$$\n2. **تيار المجمّع.** يُضخَّم هذا التيار: $I_C = \\beta \\cdot I_B$، ويمرّ عبر الحِمل $R_L = 22\\,\\text{k}\\Omega$.\n3. **جهد المجمّع.**\n$$V_C = 5.0 - I_C \\cdot 22\\,\\text{k}\\Omega$$\n\nمع $R_B \\approx 2.2\\,\\text{M}\\Omega$، نحصل على $V_C = 2.50\\,\\text{V}$ تماماً. وعندئذ يكون للموجة المتناوبة المحقونة في الدخل هامش نحو $\\pm 2.3\\,\\text{V}$، صعوداً (نحو $+5\\,\\text{V}$) ونزولاً (نحو $0.2\\,\\text{V}$)، دون أن تُقصّ.',
          en: 'The calculation takes three steps:\n\n1. **Base current.** $R_B$ sets the quiescent current:\n$$I_B = \\dfrac{5.0 - 0.6}{R_B}$$\n2. **Collector current.** This current is amplified: $I_C = \\beta \\cdot I_B$, and it flows through the load $R_L = 22\\,\\text{k}\\Omega$.\n3. **Collector voltage.**\n$$V_C = 5.0 - I_C \\cdot 22\\,\\text{k}\\Omega$$\n\nWith $R_B \\approx 2.2\\,\\text{M}\\Omega$, you get exactly $V_C = 2.50\\,\\text{V}$. An AC wave injected at the input then has about $\\pm 2.3\\,\\text{V}$ of headroom, both up (toward $+5\\,\\text{V}$) and down (toward $0.2\\,\\text{V}$), without being clipped.',
        },
        components: ['BC547', 'R_L 22k', 'R_B ≈ 2M2', '5V'],
      },
    ],
    prediction: {
      question: {
        fr: 'Si vous diminuez la résistance de base $R_B$ (de $2{,}2\\,\\text{M}\\Omega$ vers $220\\,\\text{k}\\Omega$), que fait la tension de collecteur $V_C$ ?',
        ar: 'إذا خفّضتَ مقاومة القاعدة $R_B$ (من $2.2\\,\\text{M}\\Omega$ نحو $220\\,\\text{k}\\Omega$)، ماذا يحدث لجهد المجمّع $V_C$؟',
        en: 'If you decrease the base resistor $R_B$ (from $2.2\\,\\text{M}\\Omega$ toward $220\\,\\text{k}\\Omega$), what happens to the collector voltage $V_C$?',
      },
      options: [
        { fr: '$V_C$ monte vers $5\\,\\text{V}$', ar: 'يرتفع $V_C$ نحو $5\\,\\text{V}$', en: '$V_C$ rises toward $5\\,\\text{V}$' },
        { fr: '$V_C$ descend vers $0{,}2\\,\\text{V}$', ar: 'ينخفض $V_C$ نحو $0.2\\,\\text{V}$', en: '$V_C$ drops toward $0.2\\,\\text{V}$' },
        { fr: '$V_C$ reste fixé à $2{,}5\\,\\text{V}$', ar: 'يبقى $V_C$ ثابتاً عند $2.5\\,\\text{V}$', en: '$V_C$ stays fixed at $2.5\\,\\text{V}$' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : $V_C$ descend vers $0{,}2\\,\\text{V}$.** Le raisonnement suit une chaîne de causes :\n\n1. $R_B$ plus petite $\\Rightarrow$ $I_B$ plus grand ;\n2. $I_B$ plus grand $\\Rightarrow$ $I_C$ plus grand ;\n3. la chute de tension $I_C \\times R_L$ augmente ;\n4. donc $V_C = V_{CC} - I_C \\times R_L$ diminue nettement, jusqu’à la **saturation** ($0{,}2\\,\\text{V}$).',
        ar: '**الجواب: ينخفض $V_C$ نحو $0.2\\,\\text{V}$.** يتبع الاستدلال سلسلة من الأسباب:\n\n1. $R_B$ أصغر $\\Rightarrow$ $I_B$ أكبر؛\n2. $I_B$ أكبر $\\Rightarrow$ $I_C$ أكبر؛\n3. يزداد هبوط الجهد $I_C \\times R_L$؛\n4. إذن ينخفض $V_C = V_{CC} - I_C \\times R_L$ بشدة، حتى **الإشباع** ($0.2\\,\\text{V}$).',
        en: '**Answer: $V_C$ drops toward $0.2\\,\\text{V}$.** The reasoning follows a chain of causes:\n\n1. smaller $R_B$ $\\Rightarrow$ larger $I_B$;\n2. larger $I_B$ $\\Rightarrow$ larger $I_C$;\n3. the voltage drop $I_C \\times R_L$ increases;\n4. so $V_C = V_{CC} - I_C \\times R_L$ falls sharply, down to **saturation** ($0.2\\,\\text{V}$).',
      },
    },
    teacherNote: {
      fr: '[Note pédagogique : le livre (p. 3) ne précise ni $\\beta$ ni $V_{BE}$ dans ce paragraphe. En prenant $V_{BE} = 0{,}6\\,\\text{V}$ et $\\beta = 57$ (valeur typique à faible courant, $I_C \\approx 113\\,\\mu\\text{A}$) :\n$R_B = \\dfrac{5 - 0{,}6}{113{,}6\\,\\mu\\text{A} / 57} \\approx 2{,}2\\,\\text{M}\\Omega$, ce qui donne exactement $V_C = 2{,}50\\,\\text{V}$ !]',
      ar: '[ملاحظة تربوية : لا يذكر الكتاب (ص ٣) في هذه الفقرة لا $\\beta$ ولا $V_{BE}$. بأخذ $V_{BE} = 0.6\\,\\text{V}$ و$\\beta = 57$ (قيمة نموذجية عند تيار ضعيف، $I_C \\approx 113\\,\\mu\\text{A}$):\n$R_B = \\dfrac{5 - 0.6}{113.6\\,\\mu\\text{A} / 57} \\approx 2.2\\,\\text{M}\\Omega$، وهذا يعطي $V_C = 2.50\\,\\text{V}$ تماماً!]',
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
      ar: 'من بضعة ملّي فولت إلى عدة فولتات: يتوقّف الكسب على $R_C$ و$r_e$ و$R_E$',
      en: 'From a few millivolts to several volts: the gain depends on $R_C$, $r_e$ and $R_E$',
    },
    analogyTitle: {
      fr: 'Le levier : un petit geste en entrée, un grand mouvement en sortie',
      ar: 'الرافعة: حركة صغيرة في الدخل وحركة كبيرة في الخرج',
      en: 'The Lever: A Small Motion In, a Large Motion Out',
    },
    analogyText: {
      fr: 'Imaginez un **levier** dont le bras d’entrée est court et le bras de sortie très long : un déplacement de $5\\,\\text{mm}$ d’un côté fait bouger l’autre extrémité de $50\\,\\text{cm}$.\n\n- Le **rapport des bras**, c’est le gain $A_v$.\n- Le **signe moins** du transistor, c’est le levier qui bascule : quand l’entrée monte, la sortie descend.\n- Le levier ne peut pas sortir de la pièce : de même, la sortie **ne dépasse jamais les rails d’alimentation**.',
      ar: 'تخيّل **رافعة** ذراع دخلها قصير وذراع خرجها طويلة جداً: تحريك أحد الطرفين بـ $5\\,\\text{mm}$ يحرّك الطرف الآخر بـ $50\\,\\text{cm}$.\n\n- **نسبة الذراعين** هي الكسب $A_v$.\n- **إشارة السالب** في الترانزستور هي دوران الرافعة حول محورها: عندما يصعد الدخل، ينزل الخرج.\n- لا يمكن للرافعة أن تخرج من الغرفة: وبالمثل، **لا يتجاوز الخرج أبداً خطَّي التغذية**.',
      en: 'Picture a **lever** with a short input arm and a very long output arm: moving one end by $5\\,\\text{mm}$ moves the other end by $50\\,\\text{cm}$.\n\n- The **arm ratio** is the gain $A_v$.\n- The transistor’s **minus sign** is the lever pivoting: when the input goes up, the output goes down.\n- The lever cannot leave the room: likewise, the output **never exceeds the supply rails**.',
    },
    theory: [
      {
        fr: "## Qu’est-ce qu’amplifier ?\nAmplifier, c’est obtenir en sortie **le même signal, mais plus grand**. Le facteur d’agrandissement s’appelle le **gain en tension** :\n$$A_v = \\dfrac{V_{out}}{V_{in}}$$\nExemple : $A_v = 100$ signifie que $5\\,\\text{mV}$ à l’entrée deviennent $0{,}5\\,\\text{V}$ en sortie. En décibels : $20 \\log_{10} 100 = 40\\,\\text{dB}$.\n\n[Exemple : $A_v = 10$ : $20\\,\\text{dB}$ ; $A_v = 1000$ : $60\\,\\text{dB}$.]\n\n[À retenir : chaque facteur $10$ de gain ajoute $20\\,\\text{dB}$.]",
        ar: "## ماذا يعني التضخيم؟\nالتضخيم هو الحصول في الخرج على **الإشارة نفسها، لكن أكبر**. ويُسمّى معامل التكبير **كسب الجهد**:\n$$A_v = \\dfrac{V_{out}}{V_{in}}$$\nمثال: $A_v = 100$ يعني أن $5\\,\\text{mV}$ في الدخل تصبح $0.5\\,\\text{V}$ في الخرج. وبالديسيبل: $20 \\log_{10} 100 = 40\\,\\text{dB}$.\n\n[مثال : $A_v = 10$: $20\\,\\text{dB}$؛ و$A_v = 1000$: $60\\,\\text{dB}$.]\n\n[للتذكّر : كل عامل $10$ في الربح يضيف $20\\,\\text{dB}$.]",
        en: "## What does amplifying mean?\nAmplifying means getting **the same signal, only bigger**, at the output. The enlargement factor is called the **voltage gain**:\n$$A_v = \\dfrac{V_{out}}{V_{in}}$$\nExample: $A_v = 100$ means $5\\,\\text{mV}$ at the input becomes $0.5\\,\\text{V}$ at the output. In decibels: $20 \\log_{10} 100 = 40\\,\\text{dB}$.\n\n[Example : $A_v = 10$: $20\\,\\text{dB}$; $A_v = 1000$: $60\\,\\text{dB}$.]\n\n[Key point : every factor of $10$ in gain adds $20\\,\\text{dB}$.]",
      },
      {
        fr: "## Comment le transistor amplifie-t-il ?\n1. Une petite variation de $V_{in}$ (sur la base) provoque une variation plus grande du courant $I_C$.\n2. Ce courant traverse la résistance $R_C$ et y crée une chute de tension : $V_{RC} = I_C \\times R_C$.\n3. Quand $I_C$ augmente, cette chute augmente, donc $V_{out} = V_{CC} - V_{RC}$ **diminue**.\n\nC’est pourquoi la sortie est **inversée** : quand l’entrée monte, la sortie descend. C’est l’origine du signe $-$ dans $A_v$.\n\n[Exemple : $I_C$ augmente de $10\\,\\mu\\text{A}$ dans $22\\,\\text{k}\\Omega$ : $V_{out}$ baisse de $0{,}22\\,\\text{V}$.]\n\n[À retenir : émetteur commun : l’entrée monte, la sortie descend.]",
        ar: "## كيف يضخّم الترانزستور؟\n1. تغيّر صغير في $V_{in}$ (على القاعدة) يُحدث تغيّراً أكبر في التيار $I_C$.\n2. يمرّ هذا التيار عبر $R_C$ ويُنشئ هبوط جهد: $V_{RC} = I_C \\times R_C$.\n3. عندما يزداد $I_C$، يزداد هذا الهبوط، فـ**ينخفض** $V_{out} = V_{CC} - V_{RC}$.\n\nلهذا يكون الخرج **معكوساً**: عندما يرتفع الدخل، ينخفض الخرج. ومن هنا تأتي الإشارة $-$ في $A_v$.\n\n[مثال : يزيد $I_C$ بمقدار $10\\,\\mu\\text{A}$ في $22\\,\\text{k}\\Omega$: ينخفض $V_{out}$ بـ $0{,}22\\,\\text{V}$.]\n\n[للتذكّر : باعث مشترك: المدخل يصعد والخرج ينزل.]",
        en: "## How does the transistor amplify?\n1. A small change in $V_{in}$ (on the base) causes a larger change in the current $I_C$.\n2. This current flows through $R_C$ and creates a voltage drop: $V_{RC} = I_C \\times R_C$.\n3. When $I_C$ increases, this drop increases, so $V_{out} = V_{CC} - V_{RC}$ **decreases**.\n\nThat is why the output is **inverted**: when the input rises, the output falls. This is where the $-$ sign in $A_v$ comes from.\n\n[Example : $I_C$ rises by $10\\,\\mu\\text{A}$ through $22\\,\\text{k}\\Omega$: $V_{out}$ drops by $0.22\\,\\text{V}$.]\n\n[Key point : common emitter: input goes up, output goes down.]",
      },
      {
        fr: "## Quelle est la valeur du gain ?\nLe transistor se comporte comme s’il possédait une petite **résistance interne d’émetteur** :\n$$r_e \\approx \\dfrac{26\\,\\text{mV}}{I_C}$$\n(plus $I_C$ est grand, plus $r_e$ est petite). Le gain vaut alors :\n$$A_v \\approx -\\dfrac{R_C}{r_e}$$\n\n**Exemple (chapitre 9)** : $I_C = 114\\,\\mu\\text{A}$ et $R_C = 22\\,\\text{k}\\Omega$ donnent $r_e \\approx 227\\,\\Omega$, donc $A_v \\approx -96$.\n\n### Deux défauts\n- le gain **change si $I_C$ change** (température, dispersion entre transistors) ;\n- le signal **se déforme** dès que $V_{in}$ dépasse environ $10\\,\\text{mV}$.\n\n[Exemple : $I_C = 1\\,\\text{mA}$ : $r_e = 26\\,\\Omega$ ; avec $R_C = 4{,}7\\,\\text{k}\\Omega$, $A_v \\approx -180$.]\n\n[À retenir : sans $R_E$, le gain dépend de $I_C$ : il est grand mais instable.]",
        ar: "## ما قيمة الكسب؟\nيتصرّف الترانزستور كما لو كانت له **مقاومة باعث داخلية** صغيرة:\n$$r_e \\approx \\dfrac{26\\,\\text{mV}}{I_C}$$\n(كلما كبر $I_C$، صغرت $r_e$). ويكون الكسب عندئذ:\n$$A_v \\approx -\\dfrac{R_C}{r_e}$$\n\n**مثال (الفصل 9)**: $I_C = 114\\,\\mu\\text{A}$ و$R_C = 22\\,\\text{k}\\Omega$ تعطيان $r_e \\approx 227\\,\\Omega$، إذن $A_v \\approx -96$.\n\n### عيبان\n- **يتغيّر الكسب إذا تغيّر $I_C$** (الحرارة، التشتّت بين الترانزستورات)؛\n- **تتشوّه** الإشارة بمجرد أن يتجاوز $V_{in}$ نحو $10\\,\\text{mV}$.\n\n[مثال : $I_C = 1\\,\\text{mA}$: $r_e = 26\\,\\Omega$؛ ومع $R_C = 4{,}7\\,\\text{k}\\Omega$ يكون $A_v \\approx -180$.]\n\n[للتذكّر : بدون $R_E$ يتعلّق الربح بـ $I_C$: كبير لكنه غير مستقر.]",
        en: "## What is the gain value?\nThe transistor behaves as if it had a small **internal emitter resistance**:\n$$r_e \\approx \\dfrac{26\\,\\text{mV}}{I_C}$$\n(the larger $I_C$, the smaller $r_e$). The gain is then:\n$$A_v \\approx -\\dfrac{R_C}{r_e}$$\n\n**Example (chapter 9)**: $I_C = 114\\,\\mu\\text{A}$ and $R_C = 22\\,\\text{k}\\Omega$ give $r_e \\approx 227\\,\\Omega$, so $A_v \\approx -96$.\n\n### Two drawbacks\n- the gain **changes if $I_C$ changes** (temperature, transistor-to-transistor spread);\n- the signal **distorts** as soon as $V_{in}$ exceeds about $10\\,\\text{mV}$.\n\n[Example : $I_C = 1\\,\\text{mA}$: $r_e = 26\\,\\Omega$; with $R_C = 4.7\\,\\text{k}\\Omega$, $A_v \\approx -180$.]\n\n[Key point : without $R_E$ the gain depends on $I_C$: large but unstable.]",
      },
      {
        fr: "## La solution : la résistance d’émetteur $R_E$\nEn ajoutant une résistance $R_E$ sur l’émetteur, le gain devient :\n$$A_v \\approx -\\dfrac{R_C}{r_e + R_E}$$\nIl **diminue**, mais il dépend surtout de résistances (stables), et la **déformation diminue**.\n\n### La contre-réaction du pré-ampli (p. 60)\nLe pré-ampli du livre va plus loin : une **contre-réaction** ($R_F$ et $R_E$) fixe le gain à :\n$$A_v = 1 + \\dfrac{R_F}{R_E} \\approx 100$$\n\n**Limite** : la sortie ne peut pas dépasser l’alimentation (environ $\\pm 4\\,\\text{V}$ sous $9\\,\\text{V}$) ; $V_{in}$ doit donc rester sous $\\approx 40\\,\\text{mV}$.\n\n*Remarque (p. 59)* : le micro dynamique y est monté en **base commune**, montage qui n’inverse pas le signal.\n\n[Exemple : chapitre 9 avec $R_E = 2{,}2\\,\\text{k}\\Omega$ : $A_v \\approx -22\\,000 / (227 + 2200) \\approx -9$, presque indépendant de $I_C$.]\n\n[À retenir : $R_E$ échange du gain contre de la stabilité et de la fidélité.]",
        ar: "## العلاج: مقاومة الباعث $R_E$\nبإضافة مقاومة $R_E$ على الباعث يصبح الكسب:\n$$A_v \\approx -\\dfrac{R_C}{r_e + R_E}$$\nوهو **ينخفض**، لكنه أصبح يتوقّف أساساً على مقاومات (مستقرة)، و**يتراجع التشوّه**.\n\n### التغذية الراجعة في المضخّم الأولي (ص ٦٠)\nيذهب المضخّم الأولي في الكتاب أبعد من ذلك: **التغذية الراجعة السالبة** ($R_F$ و$R_E$) تثبّت الكسب عند:\n$$A_v = 1 + \\dfrac{R_F}{R_E} \\approx 100$$\n\n**الحدّ**: لا يمكن للخرج أن يتجاوز التغذية (نحو $\\pm 4\\,\\text{V}$ تحت $9\\,\\text{V}$)، فيجب أن يبقى $V_{in}$ تحت $\\approx 40\\,\\text{mV}$.\n\n*ملاحظة (ص ٥٩)*: يُستعمل الميكروفون الديناميكي هناك في طابق **قاعدة مشتركة**، لا يعكس الإشارة.\n\n[مثال : الفصل 9 مع $R_E = 2{,}2\\,\\text{k}\\Omega$: $A_v \\approx -22\\,000 / (227 + 2200) \\approx -9$، شبه مستقلّ عن $I_C$.]\n\n[للتذكّر : $R_E$ تقايض الربح بالاستقرار والأمانة.]",
        en: "## The fix: the emitter resistor $R_E$\nAdding a resistor $R_E$ on the emitter makes the gain:\n$$A_v \\approx -\\dfrac{R_C}{r_e + R_E}$$\nIt **decreases**, but it now depends mostly on (stable) resistors, and **distortion drops**.\n\n### Feedback in the preamp (p. 60)\nThe book’s preamp goes further: **negative feedback** ($R_F$ and $R_E$) sets the gain to:\n$$A_v = 1 + \\dfrac{R_F}{R_E} \\approx 100$$\n\n**Limit**: the output cannot exceed the supply (about $\\pm 4\\,\\text{V}$ at $9\\,\\text{V}$), so $V_{in}$ must stay below $\\approx 40\\,\\text{mV}$.\n\n*Note (p. 59)*: the dynamic mic there is used in a **common-base** stage, which does not invert the signal.\n\n[Example : chapter 9 with $R_E = 2.2\\,\\text{k}\\Omega$: $A_v \\approx -22\\,000 / (227 + 2200) \\approx -9$, almost independent of $I_C$.]\n\n[Key point : $R_E$ trades gain for stability and fidelity.]",
      },
      {
        fr: "## Comment lire la platine\n- **Pointillés jaunes** : le courant, du $+$ vers $0\\,\\text{V}$. Plus ils défilent vite, plus le courant est fort.\n- **Flèches ▲** : les tensions. Elles sont toujours mesurées par rapport à $0\\,\\text{V}$ et pointent vers le potentiel le plus élevé.\n- **Couleurs** : $V_{in}$ en bleu, $V_{out}$ en orange.\n- **Bandeau « Que se passe-t-il quand $V_{in}$ monte ? »** (sous la platine) : il déroule la chaîne de causes et d’effets avec les valeurs réelles.\n\n[À retenir : bleu = entrée, orange = sortie ; la vitesse des pointillés montre l’intensité du courant.]",
        ar: "## كيف تقرأ اللوحة\n- **الشَّرَطات الصفراء**: التيار، من $+$ إلى $0\\,\\text{V}$. كلما تحرّكت أسرع، كان التيار أقوى.\n- **الأسهم ▲**: الجهود. تُقاس دائماً بالنسبة إلى $0\\,\\text{V}$ وتتّجه نحو الكمون الأعلى.\n- **الألوان**: $V_{in}$ بالأزرق، و$V_{out}$ بالبرتقالي.\n- **شريط «ماذا يحدث عندما يرتفع $V_{in}$؟»** (تحت اللوحة): يشرح سلسلة الأسباب والنتائج بقيم حقيقية.\n\n[للتذكّر : الأزرق = المدخل، البرتقالي = الخرج؛ وسرعة النقاط تبيّن شدّة التيار.]",
        en: "## How to read the board\n- **Yellow dashes**: current, from $+$ to $0\\,\\text{V}$. The faster they move, the stronger the current.\n- **▲ arrows**: voltages. They are always measured relative to $0\\,\\text{V}$ and point toward the higher potential.\n- **Colours**: $V_{in}$ in blue, $V_{out}$ in orange.\n- **“What happens when $V_{in}$ rises?” strip** (below the board): it walks through the chain of cause and effect with real values.\n\n[Key point : blue = input, orange = output; the speed of the dots shows how strong the current is.]",
      },
    ],
    formula: '$A_v = \\dfrac{V_{out}}{V_{in}} \\approx -\\dfrac{R_C}{r_e + R_E}$',
    formulaVars: [
      { symbol: '$A_v$', meaning: { fr: 'Gain en tension (négatif = sortie inversée)', ar: 'كسب الجهد (سالب = خرج معكوس)', en: 'Voltage gain (negative = inverted output)' }, unit: '$\\times$' },
      { symbol: '$R_C$', meaning: { fr: 'Résistance de collecteur (charge)', ar: 'مقاومة المجمّع (الحِمل)', en: 'Collector resistor (load)' }, unit: '$\\text{k}\\Omega$' },
      { symbol: '$r_e$', meaning: { fr: 'Résistance interne d’émetteur $\\approx 26\\,\\text{mV} / I_C$', ar: 'مقاومة الباعث الداخلية $\\approx 26\\,\\text{mV} / I_C$', en: 'Internal emitter resistance $\\approx 26\\,\\text{mV} / I_C$' }, unit: '$\\Omega$' },
      { symbol: '$R_E$', meaning: { fr: 'Résistance d’émetteur ajoutée ($0$ = aucune)', ar: 'مقاومة الباعث المضافة ($0$ = دونها)', en: 'Added emitter resistor ($0$ = none)' }, unit: '$\\Omega$' },
    ],
    examples: [
      {
        id: 'ce-gain',
        pageRef: 'p. 3 (E) & pp. 5–6',
        title: { fr: 'Étage émetteur commun : A_v = −R_C / r_e', ar: 'مرحلة الباعث المشترك: A_v = −R_C / r_e', en: 'Common-Emitter Stage: A_v = −R_C / r_e' },
        summary: {
          fr: 'Le montage du livre (schéma E, $5\\,\\text{V}$). Faites varier le courant de repos $I_C$ et observez le gain suivre. Augmentez ensuite $V_{in}$ : la sortie se déforme, puis s’écrête.',
          ar: 'دارة الكتاب (الشكل E، $5\\,\\text{V}$). غيّر تيار السكون $I_C$ ولاحظ الكسب يتبعه. ثم زِد $V_{in}$: يتشوّه الخرج، ثم يُقصّ.',
          en: 'The book’s circuit (Diagram E, $5\\,\\text{V}$). Vary the quiescent current $I_C$ and watch the gain follow. Then increase $V_{in}$: the output distorts, then clips.',
        },
        howItWorks: {
          fr: '1. **Au repos** : $I_C \\approx 114\\,\\mu\\text{A}$ traverse $R_C = 22\\,\\text{k}\\Omega$, soit une chute de $2{,}5\\,\\text{V}$. Donc $V_C \\approx 2{,}5\\,\\text{V}$ (la moitié de $5\\,\\text{V}$).\n2. **Signal d’entrée** : $5\\,\\text{mV}$ sur la base font varier $I_C$ d’environ $\\pm 24\\,\\mu\\text{A}$.\n3. **Signal de sortie** : cette variation traverse $R_C$ et fait varier $V_C$ d’environ $\\pm 0{,}5\\,\\text{V}$, **en sens inverse**.\n\n**Gain** : $0{,}5\\,\\text{V} \\div 5\\,\\text{mV} \\approx 96$.\n\n- Si l’on réduit $I_C$ à $57\\,\\mu\\text{A}$, $r_e$ double et le gain tombe à $48$.\n- Si $V_{in}$ devient trop grand, la sortie se déforme, puis touche les rails et **s’écrête**.\n\n[Note pédagogique : $22\\,\\text{k}\\Omega \\times 24\\,\\mu\\text{A} \\approx 0{,}53\\,\\text{V}$, ce qui justifie la variation de sortie d’environ $\\pm 0{,}5\\,\\text{V}$.]',
          ar: '1. **في السكون**: يمرّ $I_C \\approx 114\\,\\mu\\text{A}$ عبر $R_C = 22\\,\\text{k}\\Omega$، أي هبوط $2.5\\,\\text{V}$. إذن $V_C \\approx 2.5\\,\\text{V}$ (نصف $5\\,\\text{V}$).\n2. **إشارة الدخل**: $5\\,\\text{mV}$ على القاعدة تغيّر $I_C$ بنحو $\\pm 24\\,\\mu\\text{A}$.\n3. **إشارة الخرج**: يمرّ هذا التغيّر عبر $R_C$ فيغيّر $V_C$ بنحو $\\pm 0.5\\,\\text{V}$، **في الاتجاه المعاكس**.\n\n**الكسب**: $0.5\\,\\text{V} \\div 5\\,\\text{mV} \\approx 96$.\n\n- إذا خُفّض $I_C$ إلى $57\\,\\mu\\text{A}$، تتضاعف $r_e$ وينخفض الكسب إلى $48$.\n- وإذا كبر $V_{in}$ أكثر من اللازم، يتشوّه الخرج، ثم يصطدم بخطَّي التغذية و**يُقصّ**.\n\n[ملاحظة تربوية : $22\\,\\text{k}\\Omega \\times 24\\,\\mu\\text{A} \\approx 0.53\\,\\text{V}$، وهذا يفسّر تأرجح الخرج بنحو $\\pm 0.5\\,\\text{V}$.]',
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
          ar: 'الطابق نفسه تحت $9\\,\\text{V}$، مع $V_{in} = 20\\,\\text{mV}$. اختر $R_E = 0$ أو $47$ أو $100$ أو $220$ أو $470\\,\\Omega$: ينخفض الكسب، لكن الخرج يصبح أنقى.',
          en: 'Same stage at $9\\,\\text{V}$, with $V_{in} = 20\\,\\text{mV}$. Choose $R_E = 0$, $47$, $100$, $220$ or $470\\,\\Omega$: the gain drops, but the output gets cleaner.',
        },
        howItWorks: {
          fr: '1. **$R_E = 0$** : gain $\\approx -154$, mais $20\\,\\text{mV}$ c’est trop pour le transistor seul : la sortie est déformée (distorsion $\\approx 19\\,\\%$).\n2. **$R_E = 100\\,\\Omega$** : gain $\\approx -60$, distorsion $\\approx 3\\,\\%$.\n3. **$R_E = 470\\,\\Omega$** : gain $\\approx -19$, distorsion $\\approx 0{,}3\\,\\%$.\n\nOn **échange du gain contre de la qualité**. Quand $R_E$ est grande devant $r_e$ (environ $65\\,\\Omega$ ici), le gain se réduit à un simple **rapport de deux résistances** :\n$$A_v \\approx -\\dfrac{R_C}{R_E}$$',
          ar: '1. **$R_E = 0$**: الكسب $\\approx -154$، لكن $20\\,\\text{mV}$ كثيرة على الترانزستور وحده: فيتشوّه الخرج (التشوّه $\\approx 19\\,\\%$).\n2. **$R_E = 100\\,\\Omega$**: الكسب $\\approx -60$، والتشوّه $\\approx 3\\,\\%$.\n3. **$R_E = 470\\,\\Omega$**: الكسب $\\approx -19$، والتشوّه $\\approx 0.3\\,\\%$.\n\nإنك **تقايض الكسب بالجودة**. وعندما تكون $R_E$ كبيرة مقارنةً بـ $r_e$ (نحو $65\\,\\Omega$ هنا)، يُختزل الكسب إلى **نسبة بسيطة بين مقاومتين**:\n$$A_v \\approx -\\dfrac{R_C}{R_E}$$',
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
          ar: 'المضخّم الأولي للميكروفون في الكتاب (ص ٦٠): ترانزستوران وتغذية راجعة سالبة. غيّر $R_F$ و$R_E$: يتبع الكسبُ نسبةَ المقاومتين.',
          en: 'The book’s mic preamp (p. 60): two transistors and negative feedback. Change $R_F$ and $R_E$: the gain follows the ratio of the two resistors.',
        },
        howItWorks: {
          fr: '### Le principe de la contre-réaction\nQ1 et Q2 ont ensemble un gain **énorme**. La résistance $R_F$ ramène une partie de la sortie sur l’émetteur de Q1 : cette **contre-réaction** freine le gain et le fixe, quels que soient les transistors, à :\n$$A_v = 1 + \\dfrac{R_F}{R_E} = 1 + \\dfrac{10\\,\\text{k}\\Omega}{100\\,\\Omega} \\approx 101$$\n\nLa simulation donne $99$, en supposant un gain sans contre-réaction de $5000$ (le livre ne donne pas cette valeur).\n\n### Ce qu’on observe\n- $5\\,\\text{mV}$ deviennent $\\approx 0{,}5\\,\\text{V}$, **en phase** avec l’entrée.\n- Au-delà de $\\approx 40\\,\\text{mV}$ en entrée, la sortie touche les rails ($\\pm 4\\,\\text{V}$) et s’écrête.\n- Avec $R_F = 47\\,\\text{k}\\Omega$, le gain monte vers $430$ : la contre-réaction devient moins précise.\n\n[Note pédagogique : l’écart entre $101$ et $99$ vient du gain fini de l’amplificateur ; avec un gain en boucle ouverte $A_{ol}$, le gain réel vaut $\\dfrac{A_{ol}}{1 + A_{ol}/101}$, légèrement inférieur à $101$.]',
          ar: '### مبدأ التغذية الراجعة\nيملك Q1 وQ2 معاً كسباً **هائلاً**. وتُعيد المقاومة $R_F$ جزءاً من الخرج إلى باعث Q1: هذه **التغذية الراجعة السالبة** تكبح الكسب وتثبّته، مهما كانت الترانزستورات، عند:\n$$A_v = 1 + \\dfrac{R_F}{R_E} = 1 + \\dfrac{10\\,\\text{k}\\Omega}{100\\,\\Omega} \\approx 101$$\n\nتعطي المحاكاة $99$، بافتراض كسب في الحلقة المفتوحة قدره $5000$ (لا يذكر الكتاب هذه القيمة).\n\n### ما تلاحظه\n- تصبح $5\\,\\text{mV}$ نحو $\\approx 0.5\\,\\text{V}$، **على الطور نفسه** مع الدخل.\n- فوق $\\approx 40\\,\\text{mV}$ في الدخل، يصطدم الخرج بخطَّي التغذية ($\\pm 4\\,\\text{V}$) ويُقصّ.\n- مع $R_F = 47\\,\\text{k}\\Omega$، يرتفع الكسب نحو $430$: فتصبح التغذية الراجعة أقل دقة.\n\n[ملاحظة تربوية : يعود الفرق بين $101$ و$99$ إلى الكسب المحدود للمضخّم؛ فمع كسب حلقة مفتوحة $A_{ol}$، يكون الكسب الفعلي $\\dfrac{A_{ol}}{1 + A_{ol}/101}$، أي أقل بقليل من $101$.]',
          en: '### The feedback principle\nTogether, Q1 and Q2 have an **enormous** gain. Resistor $R_F$ feeds part of the output back to Q1’s emitter: this **negative feedback** reins in the gain and fixes it, whatever the transistors, at:\n$$A_v = 1 + \\dfrac{R_F}{R_E} = 1 + \\dfrac{10\\,\\text{k}\\Omega}{100\\,\\Omega} \\approx 101$$\n\nThe simulation gives $99$, assuming an open-loop gain of $5000$ (the book does not give this value).\n\n### What you observe\n- $5\\,\\text{mV}$ becomes $\\approx 0.5\\,\\text{V}$, **in phase** with the input.\n- Above $\\approx 40\\,\\text{mV}$ input, the output hits the rails ($\\pm 4\\,\\text{V}$) and clips.\n- With $R_F = 47\\,\\text{k}\\Omega$, the gain climbs toward $430$: the feedback becomes less precise.\n\n[Teaching note: the gap between $101$ and $99$ comes from the amplifier’s finite gain; with an open-loop gain $A_{ol}$, the actual gain is $\\dfrac{A_{ol}}{1 + A_{ol}/101}$, slightly below $101$.]',
        },
        components: ['BC547', 'BC557', 'R_F 10k', 'R_E 100R', '10µ', '9V'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans l’étage du schéma E ($V_{CC} = 5\\,\\text{V}$, $R_C = 22\\,\\text{k}\\Omega$), on diminue $R_B$ pour faire passer $I_C$ de $57\\,\\mu\\text{A}$ à $114\\,\\mu\\text{A}$. Que devient $|A_v|$ ?',
        ar: 'في طابق الشكل E ($V_{CC} = 5\\,\\text{V}$، $R_C = 22\\,\\text{k}\\Omega$)، تُخفَّض $R_B$ فينتقل $I_C$ من $57\\,\\mu\\text{A}$ إلى $114\\,\\mu\\text{A}$. ماذا يحدث لـ $|A_v|$؟',
        en: 'In the Diagram E stage ($V_{CC} = 5\\,\\text{V}$, $R_C = 22\\,\\text{k}\\Omega$), $R_B$ is reduced so that $I_C$ goes from $57\\,\\mu\\text{A}$ to $114\\,\\mu\\text{A}$. What happens to $|A_v|$?',
      },
      options: [
        { fr: 'Il reste $\\approx 48$ : le gain ne dépend que de $R_C$', ar: 'يبقى $\\approx 48$: الكسب لا يتوقّف إلا على $R_C$', en: 'It stays $\\approx 48$: the gain depends only on $R_C$' },
        { fr: 'Il double : $\\approx 96$', ar: 'يتضاعف: $\\approx 96$', en: 'It doubles: $\\approx 96$' },
        { fr: 'Il est divisé par deux : $\\approx 24$', ar: 'ينقسم على اثنين: $\\approx 24$', en: 'It halves: $\\approx 24$' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : il double.**\n\n- Sans résistance d’émetteur : $A_v \\approx -\\dfrac{R_C}{r_e}$ avec $r_e = \\dfrac{26\\,\\text{mV}}{I_C}$.\n- Doubler $I_C$ divise $r_e$ par deux ($454\\,\\Omega \\rightarrow 227\\,\\Omega$).\n- Le gain double donc : $\\approx -48 \\rightarrow \\approx -96$.\n\nC’est aussi la raison pour laquelle un étage sans $R_E$ **dérive avec la température**.',
        ar: '**الجواب: يتضاعف.**\n\n- دون مقاومة باعث: $A_v \\approx -\\dfrac{R_C}{r_e}$ مع $r_e = \\dfrac{26\\,\\text{mV}}{I_C}$.\n- مضاعفة $I_C$ تقسم $r_e$ على اثنين ($454\\,\\Omega \\rightarrow 227\\,\\Omega$).\n- فيتضاعف الكسب: $\\approx -48 \\rightarrow \\approx -96$.\n\nولهذا أيضاً **ينجرف** الطابق الخالي من $R_E$ **مع الحرارة**.',
        en: '**Answer: it doubles.**\n\n- Without an emitter resistor: $A_v \\approx -\\dfrac{R_C}{r_e}$ with $r_e = \\dfrac{26\\,\\text{mV}}{I_C}$.\n- Doubling $I_C$ halves $r_e$ ($454\\,\\Omega \\rightarrow 227\\,\\Omega$).\n- The gain therefore doubles: $\\approx -48 \\rightarrow \\approx -96$.\n\nThis is also why a stage without $R_E$ **drifts with temperature**.',
      },
    },
    teacherNote: {
      fr: '**Sources et hypothèses de simulation.** Le livre présente le principe de l’étage (schéma E, pp. 3, 5–6) et le pré-ampli de la p. 60, **sans donner la formule du gain**. Les valeurs simulées reposent sur la physique standard :\n\n- $V_T = 25{,}85\\,\\text{mV}$ ;\n- $\\alpha = \\dfrac{\\beta}{\\beta + 1}$ avec $\\beta = 200$ ;\n- calcul exact des harmoniques de distorsion ;\n- $V_{out}$ = composante alternative prélevée après le condensateur de sortie ;\n- gain en boucle ouverte $A_{ol} = 5000$ modélisé pour le pré-ampli.\n\nLe chapitre 9 réglait la marge au repos ; ici, on mesure le **véritable gain en petits signaux** (en millivolts).',
      ar: '**المصادر وفرضيات المحاكاة.** يعرض الكتاب مبدأ الطابق (الشكل E، ص ٣ وص ٥–٦) والمضخّم الأولي في ص ٦٠، **دون ذكر صيغة الكسب**. وتستند القيم المحاكاة إلى الفيزياء المعيارية:\n\n- $V_T = 25.85\\,\\text{mV}$؛\n- $\\alpha = \\dfrac{\\beta}{\\beta + 1}$ مع $\\beta = 200$؛\n- حساب دقيق لتوافقيات التشوّه؛\n- $V_{out}$ = المركّبة المتناوبة المأخوذة بعد مكثف الخرج؛\n- كسب حلقة مفتوحة $A_{ol} = 5000$ منمذَج للمضخّم الأولي.\n\nحدّد الفصل 9 هامش السكون؛ أمّا هنا فنقيس **الكسب الحقيقي للإشارة الصغيرة** (بالملّي فولت).',
      en: '**Sources and simulation assumptions.** The book presents the principle of the stage (Diagram E, pp. 3, 5–6) and the preamp on p. 60, **without giving the gain formula**. The simulated values rely on standard physics:\n\n- $V_T = 25.85\\,\\text{mV}$;\n- $\\alpha = \\dfrac{\\beta}{\\beta + 1}$ with $\\beta = 200$;\n- exact calculation of the distortion harmonics;\n- $V_{out}$ = AC component taken after the output capacitor;\n- open-loop gain $A_{ol} = 5000$ modelled for the preamp.\n\nChapter 9 set the quiescent headroom; here we measure the **true small-signal gain** (in millivolts).',
    },
  },
  {
    id: 11,
    slug: "power-stages",
    pageRef: "Complément",
    title: {
      fr: "11. Étages de puissance bipolaires",
      ar: "١١. مراحل القدرة بالترانزستور ثنائي القطب",
      en: "11. Bipolar Power Stages",
    },
    subtitle: {
      fr: "Côté bas, côté haut, push-pull et pont en H : où passe le courant et combien de volts y restent",
      ar: "الجهة السفلية والجهة العلوية والدفع والسحب وجسر H: من أين يمرّ التيار وكم فولتاً يضيع",
      en: "Low side, high side, push-pull and H-bridge: where the current flows and how many volts are lost",
    },
    analogyTitle: {
      fr: "Les vannes d’un réseau d’eau",
      ar: "صمّامات شبكة الماء",
      en: "The Valves of a Water Network",
    },
    analogyText: {
      fr: "Pensez à une **conduite** qui va du château d’eau (+U) à l’égout (0 V), avec la machine à alimenter au milieu.\n\n- **Côté bas** : la vanne est placée **après** la machine, côté égout.\n- **Côté haut** : la vanne est placée **avant** la machine, côté château d’eau.\n- **Push-pull** : deux vannes, l’une remplit et l’autre vide ; elles ne doivent jamais être ouvertes ensemble.\n- **Pont en H** : quatre vannes qui permettent de faire passer l’eau dans un sens ou dans l’autre.\n\nUne vanne bipolaire n’est jamais tout à fait ouverte : il reste toujours **quelques dixièmes de volt** à ses bornes, et cette chute chauffe le transistor.",
      ar: "تخيّل **أنبوباً** يمتدّ من خزّان الماء (+U) إلى المجرى (0 V)، والآلة المراد تغذيتها في الوسط.\n\n- **الجهة السفلية**: الصمّام **بعد** الآلة، من جهة المجرى.\n- **الجهة العلوية**: الصمّام **قبل** الآلة، من جهة الخزّان.\n- **الدفع والسحب**: صمّامان، أحدهما يملأ والآخر يفرغ؛ ولا يجوز فتحهما معاً أبداً.\n- **جسر H**: أربعة صمّامات تسمح بتمرير الماء في اتجاه أو في الاتجاه المعاكس.\n\nالصمّام ثنائي القطب لا يُفتح كلياً أبداً: يبقى دائماً **بضعة أعشار الفولت** بين طرفيه، وهذا الهبوط يسخّن الترانزستور.",
      en: "Picture a **pipe** running from the water tower (+U) to the drain (0 V), with the machine to supply in the middle.\n\n- **Low side**: the valve sits **after** the machine, on the drain side.\n- **High side**: the valve sits **before** the machine, on the tower side.\n- **Push-pull**: two valves, one fills and the other empties; they must never be open together.\n- **H-bridge**: four valves that let the water flow one way or the other.\n\nA bipolar valve never opens completely: a **few tenths of a volt** always remain across it, and that drop heats the transistor.",
    },
    theory: [
      {
        fr: "## Le transistor en interrupteur : saturer franchement\nDans un étage de puissance, le transistor ne doit pas amplifier : il doit être **bloqué** ($I_C = 0$) ou **saturé** ($V_{CE}$ minimal).\n\nPour saturer, il faut fournir **plus** de courant de base que le strict nécessaire :\n$$I_B \\ge \\dfrac{I_C}{\\beta_{forcé}} \\quad \\text{avec } \\beta_{forcé} \\approx 10 \\text{ à } 20$$\n\n- Si $\\beta \\times I_B < I_{charge}$, le transistor reste en **régime linéaire** : $V_{CE}$ grimpe à plusieurs volts.\n- La puissance perdue vaut $P = V_{CE} \\times I_C$ : c’est elle qui chauffe.\n\n[Exemple : TIP31C, charge $1\\,\\text{A}$ sous $12\\,\\text{V}$ ($R_L = 12\\,\\Omega$). Avec $I_B = 20\\,\\text{mA}$ et $\\beta \\approx 40$ : $I_C = 0{,}8\\,\\text{A}$, $V_{CE} = 12 - 0{,}8 \\times 12 = 2{,}4\\,\\text{V}$, soit $P \\approx 1{,}9\\,\\text{W}$. Avec $I_B = 100\\,\\text{mA}$ : $V_{CE} \\approx 0{,}21\\,\\text{V}$ et $P \\approx 0{,}28\\,\\text{W}$.]\n\n[À retenir : un transistor de puissance seul a un $\\beta$ faible ($25$ garanti à $0{,}3\\,\\text{A}$, $10$ à $3\\,\\text{A}$ pour le TIP31C). Une broche de microcontrôleur ($\\approx 20\\,\\text{mA}$) ne suffit pas à le saturer au-delà de quelques centaines de mA.]",
        ar: "## الترانزستور كمفتاح: الإشباع الكامل\nفي مرحلة القدرة، لا يجب أن يضخّم الترانزستور: إمّا أن يكون **مقطوعاً** ($I_C = 0$) أو **مشبعاً** ($V_{CE}$ في حدّه الأدنى).\n\nللإشباع، يجب تقديم تيار قاعدة **أكبر** من الحدّ الأدنى اللازم:\n$$I_B \\ge \\dfrac{I_C}{\\beta_{forcé}} \\quad \\text{مع } \\beta_{forcé} \\approx 10 \\text{ إلى } 20$$\n\n- إذا كان $\\beta \\times I_B < I_{charge}$، يبقى الترانزستور في **المنطقة الخطية**: يرتفع $V_{CE}$ إلى عدة فولتات.\n- القدرة الضائعة هي $P = V_{CE} \\times I_C$: وهي التي تسبّب السخونة.\n\n[مثال : TIP31C، حمل $1\\,\\text{A}$ تحت $12\\,\\text{V}$ ($R_L = 12\\,\\Omega$). مع $I_B = 20\\,\\text{mA}$ و$\\beta \\approx 40$: $I_C = 0.8\\,\\text{A}$ و$V_{CE} = 12 - 0.8 \\times 12 = 2.4\\,\\text{V}$، أي $P \\approx 1.9\\,\\text{W}$. ومع $I_B = 100\\,\\text{mA}$: $V_{CE} \\approx 0.21\\,\\text{V}$ و$P \\approx 0.28\\,\\text{W}$.]\n\n[للتذكّر : ترانزستور القدرة المنفرد ذو $\\beta$ ضعيف ($25$ مضمون عند $0.3\\,\\text{A}$ و$10$ عند $3\\,\\text{A}$ للـ TIP31C). منفذ المتحكّم الدقيق ($\\approx 20\\,\\text{mA}$) لا يكفي لإشباعه فوق بضع مئات من mA.]",
        en: "## The transistor as a switch: saturate it fully\nIn a power stage the transistor must not amplify: it must be **off** ($I_C = 0$) or **saturated** ($V_{CE}$ at its minimum).\n\nTo saturate it, supply **more** base current than strictly needed:\n$$I_B \\ge \\dfrac{I_C}{\\beta_{forced}} \\quad \\text{with } \\beta_{forced} \\approx 10 \\text{ to } 20$$\n\n- If $\\beta \\times I_B < I_{load}$, the transistor stays in the **linear region**: $V_{CE}$ climbs to several volts.\n- The lost power is $P = V_{CE} \\times I_C$: that is what heats it.\n\n[Example : TIP31C, $1\\,\\text{A}$ load on $12\\,\\text{V}$ ($R_L = 12\\,\\Omega$). With $I_B = 20\\,\\text{mA}$ and $\\beta \\approx 40$: $I_C = 0.8\\,\\text{A}$, $V_{CE} = 12 - 0.8 \\times 12 = 2.4\\,\\text{V}$, so $P \\approx 1.9\\,\\text{W}$. With $I_B = 100\\,\\text{mA}$: $V_{CE} \\approx 0.21\\,\\text{V}$ and $P \\approx 0.28\\,\\text{W}$.]\n\n[Key point : a lone power transistor has a low $\\beta$ ($25$ guaranteed at $0.3\\,\\text{A}$, $10$ at $3\\,\\text{A}$ for the TIP31C). A microcontroller pin ($\\approx 20\\,\\text{mA}$) cannot saturate it beyond a few hundred mA.]",
      },
      {
        fr: "## Le Darlington : facile à commander, mais il chauffe plus\nDeux transistors en cascade (TIP120) multiplient les gains : $\\beta \\ge 1000$. Quelques mA suffisent pour commuter plusieurs ampères.\n\nLe prix à payer : le transistor de sortie ne peut pas descendre sous le $V_{BE}$ du second étage.\n$$V_{CE(sat)} \\approx V_{BE} + V_{CE(sat),1} \\approx 0{,}7 + 0{,}1 \\approx 0{,}8\\,\\text{V}$$\n\n[Exemple : à $1\\,\\text{A}$, le TIP120 dissipe $\\approx 0{,}8\\,\\text{W}$ contre $\\approx 0{,}3\\,\\text{W}$ pour un TIP31C bien saturé — mais il ne demande que $5\\,\\text{mA}$ de base au lieu de $100\\,\\text{mA}$.]\n\nSon $V_{BE}$ est lui aussi doublé : $\\approx 1{,}3$ à $1{,}5\\,\\text{V}$, à prendre en compte pour calculer $R_B$.",
        ar: "## الدارلينغتون: سهل القيادة لكنه يسخن أكثر\nترانزستوران متتاليان (TIP120) يضربان الكسبين: $\\beta \\ge 1000$. بضعة mA تكفي لتبديل عدة أمبيرات.\n\nالثمن: ترانزستور الخرج لا يستطيع النزول تحت $V_{BE}$ للطابق الثاني.\n$$V_{CE(sat)} \\approx V_{BE} + V_{CE(sat),1} \\approx 0.7 + 0.1 \\approx 0.8\\,\\text{V}$$\n\n[مثال : عند $1\\,\\text{A}$، يبدّد TIP120 حوالي $0.8\\,\\text{W}$ مقابل $\\approx 0.3\\,\\text{W}$ لـ TIP31C مشبع جيداً — لكنه لا يحتاج إلا $5\\,\\text{mA}$ في القاعدة بدل $100\\,\\text{mA}$.]\n\nكما أن $V_{BE}$ مضاعف أيضاً: $\\approx 1.3$ إلى $1.5\\,\\text{V}$، ويجب أخذه في الحسبان عند حساب $R_B$.",
        en: "## The Darlington: easy to drive, but it runs hotter\nTwo cascaded transistors (TIP120) multiply their gains: $\\beta \\ge 1000$. A few mA are enough to switch several amps.\n\nThe price: the output transistor cannot go below the $V_{BE}$ of the second stage.\n$$V_{CE(sat)} \\approx V_{BE} + V_{CE(sat),1} \\approx 0.7 + 0.1 \\approx 0.8\\,\\text{V}$$\n\n[Example : at $1\\,\\text{A}$, the TIP120 dissipates $\\approx 0.8\\,\\text{W}$ against $\\approx 0.3\\,\\text{W}$ for a well-saturated TIP31C — but it only needs $5\\,\\text{mA}$ of base current instead of $100\\,\\text{mA}$.]\n\nIts $V_{BE}$ is doubled too: $\\approx 1.3$ to $1.5\\,\\text{V}$, to be taken into account when calculating $R_B$.",
      },
      {
        fr: "## Côté haut : le piège de l’émetteur suiveur\nPour commuter le **+** d’une charge, on est tenté de mettre un NPN avec la charge dans l’émetteur. Mais l’émetteur **suit** la base, moins $V_{BE}$ :\n$$V_{charge} = V_B - V_{BE}$$\n\n- Base commandée en $5\\,\\text{V}$ par un microcontrôleur : la charge ne reçoit que $\\approx 4{,}1\\,\\text{V}$ sur $12\\,\\text{V}$.\n- Le reste ($\\approx 7{,}9\\,\\text{V}$) tombe dans le transistor : à $0{,}34\\,\\text{A}$, cela fait $\\approx 2{,}7\\,\\text{W}$ !\n\nLa bonne solution est un **PNP** : émetteur au $+12\\,\\text{V}$, collecteur vers la charge. Pour le saturer, on **tire sa base vers la masse** à travers $R_B$, au moyen d’un petit NPN (BC547) commandé par le microcontrôleur.\n\n[À retenir : une broche $5\\,\\text{V}$ ne peut pas bloquer un PNP dont l’émetteur est à $12\\,\\text{V}$ : il faut toujours ce transistor décaleur de niveau, et une résistance de $1\\,\\text{k}\\Omega$ entre base et émetteur pour le bloquer.]",
        ar: "## الجهة العلوية: فخّ الباعث التابع\nلتبديل **الموجب** لحمل ما، يُغري وضع NPN مع الحمل في الباعث. لكن الباعث **يتبع** القاعدة ناقص $V_{BE}$:\n$$V_{charge} = V_B - V_{BE}$$\n\n- قاعدة مقادة بـ $5\\,\\text{V}$ من متحكّم دقيق: لا يتلقّى الحمل إلا $\\approx 4.1\\,\\text{V}$ من $12\\,\\text{V}$.\n- الباقي ($\\approx 7.9\\,\\text{V}$) يسقط في الترانزستور: عند $0.34\\,\\text{A}$ يعطي ذلك $\\approx 2.7\\,\\text{W}$!\n\nالحلّ الصحيح هو **PNP**: الباعث على $+12\\,\\text{V}$ والمجمّع نحو الحمل. ولإشباعه، **تُسحب قاعدته نحو الأرضي** عبر $R_B$ بواسطة NPN صغير (BC547) يقوده المتحكّم.\n\n[للتذكّر : منفذ $5\\,\\text{V}$ لا يستطيع قطع PNP باعثه على $12\\,\\text{V}$: يلزم دائماً ترانزستور إزاحة المستوى هذا، ومقاومة $1\\,\\text{k}\\Omega$ بين القاعدة والباعث لقطعه.]",
        en: "## High side: the emitter-follower trap\nTo switch the **+** of a load, it is tempting to use an NPN with the load in its emitter. But the emitter **follows** the base, minus $V_{BE}$:\n$$V_{load} = V_B - V_{BE}$$\n\n- Base driven at $5\\,\\text{V}$ by a microcontroller: the load only gets $\\approx 4.1\\,\\text{V}$ out of $12\\,\\text{V}$.\n- The rest ($\\approx 7.9\\,\\text{V}$) drops across the transistor: at $0.34\\,\\text{A}$ that is $\\approx 2.7\\,\\text{W}$!\n\nThe right answer is a **PNP**: emitter on $+12\\,\\text{V}$, collector to the load. To saturate it, **pull its base toward ground** through $R_B$ with a small NPN (BC547) driven by the microcontroller.\n\n[Key point : a $5\\,\\text{V}$ pin cannot turn off a PNP whose emitter sits at $12\\,\\text{V}$: you always need this level-shifting transistor, plus a $1\\,\\text{k}\\Omega$ resistor between base and emitter to turn it off.]",
      },
      {
        fr: "## Le push-pull complémentaire (demi-pont)\nUn NPN (TIP41C) pousse le courant vers la charge pendant l’alternance positive, un PNP (TIP42C) le tire pendant l’alternance négative. Les deux sont montés en **émetteur suiveur** : le gain en tension est $\\approx 1$, mais le gain en courant est élevé.\n\n**Classe B** (bases reliées ensemble) : aucun transistor ne conduit tant que $|V_{in}| < V_{BE} \\approx 0{,}6\\,\\text{V}$. La sinusoïde est **coupée près de zéro** : c’est la **distorsion de croisement**, très audible à faible volume.\n\n**Classe AB** : deux diodes (1N4148) écartent les bases de $2 \\times 0{,}67\\,\\text{V}$. Un petit courant de repos ($\\approx 15$ à $20\\,\\text{mA}$) circule en permanence et la zone morte disparaît.\n\n[Exemple : signal de $2\\,\\text{V}$ crête sur $8\\,\\Omega$. Classe B : sortie $\\pm 1{,}2\\,\\text{V}$ et THD $\\approx 22\\,\\%$. Classe AB : sortie $\\pm 1{,}8\\,\\text{V}$ et THD $< 0{,}5\\,\\%$.]\n\n[À retenir : les résistances d’émetteur ($0{,}47\\,\\Omega$) et des diodes collées au dissipateur évitent l’**emballement thermique** : quand le transistor chauffe, son $V_{BE}$ baisse d’environ $2\\,\\text{mV/°C}$ et le courant de repos augmenterait sinon sans limite.]",
        ar: "## الدفع والسحب المتكامل (نصف الجسر)\nيدفع NPN (TIP41C) التيار نحو الحمل خلال النصف الموجب، ويسحبه PNP (TIP42C) خلال النصف السالب. كلاهما في تركيب **الباعث التابع**: كسب الجهد $\\approx 1$، لكن كسب التيار كبير.\n\n**الصنف B** (القاعدتان موصولتان معاً): لا يوصل أيّ ترانزستور ما دام $|V_{in}| < V_{BE} \\approx 0.6\\,\\text{V}$. فتُقطع الموجة الجيبية **قرب الصفر**: هذا هو **تشوّه التقاطع**، وهو مسموع جداً عند الصوت المنخفض.\n\n**الصنف AB**: صمّامان ثنائيان (1N4148) يباعدان بين القاعدتين بـ $2 \\times 0.67\\,\\text{V}$. يمرّ تيار راحة صغير ($\\approx 15$ إلى $20\\,\\text{mA}$) باستمرار وتختفي المنطقة الميتة.\n\n[مثال : إشارة $2\\,\\text{V}$ قمة على $8\\,\\Omega$. الصنف B: خرج $\\pm 1.2\\,\\text{V}$ وTHD $\\approx 22\\,\\%$. الصنف AB: خرج $\\pm 1.8\\,\\text{V}$ وTHD $< 0.5\\,\\%$.]\n\n[للتذكّر : مقاومات الباعث ($0.47\\,\\Omega$) والثنائيات الملصقة بالمبدّد تمنع **الانفلات الحراري**: عندما يسخن الترانزستور ينخفض $V_{BE}$ بنحو $2\\,\\text{mV/°C}$، وإلا لارتفع تيار الراحة دون حدّ.]",
        en: "## The complementary push-pull (half bridge)\nAn NPN (TIP41C) pushes current into the load during the positive half-cycle, a PNP (TIP42C) pulls it during the negative half-cycle. Both are wired as **emitter followers**: the voltage gain is $\\approx 1$, but the current gain is high.\n\n**Class B** (bases tied together): neither transistor conducts while $|V_{in}| < V_{BE} \\approx 0.6\\,\\text{V}$. The sine wave is **cut near zero**: this is **crossover distortion**, very audible at low volume.\n\n**Class AB**: two diodes (1N4148) spread the bases apart by $2 \\times 0.67\\,\\text{V}$. A small idle current ($\\approx 15$ to $20\\,\\text{mA}$) flows permanently and the dead zone disappears.\n\n[Example : $2\\,\\text{V}$ peak signal into $8\\,\\Omega$. Class B: output $\\pm 1.2\\,\\text{V}$ and THD $\\approx 22\\,\\%$. Class AB: output $\\pm 1.8\\,\\text{V}$ and THD $< 0.5\\,\\%$.]\n\n[Key point : the emitter resistors ($0.47\\,\\Omega$) and diodes glued to the heatsink prevent **thermal runaway**: as the transistor heats up, its $V_{BE}$ drops by about $2\\,\\text{mV/°C}$, and the idle current would otherwise rise without limit.]",
      },
      {
        fr: "## Le pont en H bipolaire et le L298\nQuatre transistors : Q1 et Q2 en haut (PNP), Q3 et Q4 en bas (NPN), le moteur au milieu.\n\n- **Avant** : Q1 + Q4. **Arrière** : Q2 + Q3.\n- **Freinage** : Q3 + Q4 court-circuitent le moteur. **Roue libre** : tout est bloqué.\n- Jamais Q1 + Q3 (ou Q2 + Q4) ensemble : c’est un court-circuit de l’alimentation.\n\nLe courant traverse **deux** transistors en série, donc deux chutes :\n$$U_M = U - V_{sat,haut} - V_{sat,bas}$$\n\n[Exemple : à $1\\,\\text{A}$ sous $12\\,\\text{V}$ — TIP42C/TIP41C saturés : $\\approx 0{,}46\\,\\text{V}$ perdus ; Darlington TIP125/TIP120 : $\\approx 1{,}6\\,\\text{V}$ ; L298 : $2{,}55\\,\\text{V}$ typique ($3{,}2\\,\\text{V}$ maximum selon la fiche ST).]\n\n[À retenir : le L298 est un pont **bipolaire** intégré, simple à câbler (entrées logiques, quelques µA), mais il gaspille plusieurs volts. Il lui faut aussi **4 diodes rapides externes** (ou 8 pour les deux ponts) et un dissipateur dès $1\\,\\text{A}$.]",
        ar: "## جسر H ثنائي القطب والـ L298\nأربعة ترانزستورات: Q1 وQ2 في الأعلى (PNP)، وQ3 وQ4 في الأسفل (NPN)، والمحرك في الوسط.\n\n- **أمام**: Q1 + Q4. **خلف**: Q2 + Q3.\n- **فرملة**: Q3 + Q4 يقصران المحرك. **دوران حر**: الكل مقطوع.\n- لا يجوز أبداً Q1 + Q3 (أو Q2 + Q4) معاً: فذلك قصر في التغذية.\n\nيمرّ التيار عبر ترانزستورين **متسلسلين**، أي هبوطين:\n$$U_M = U - V_{sat,haut} - V_{sat,bas}$$\n\n[مثال : عند $1\\,\\text{A}$ تحت $12\\,\\text{V}$ — TIP42C/TIP41C مشبعان: $\\approx 0.46\\,\\text{V}$ ضائعة؛ دارلينغتون TIP125/TIP120: $\\approx 1.6\\,\\text{V}$؛ L298: $2.55\\,\\text{V}$ نموذجياً ($3.2\\,\\text{V}$ كحدّ أقصى حسب وثيقة ST).]\n\n[للتذكّر : الـ L298 جسر **ثنائي القطب** مدمج، سهل التوصيل (مداخل منطقية ببضع µA)، لكنه يهدر عدة فولتات. ويحتاج أيضاً **4 ثنائيات سريعة خارجية** (أو 8 للجسرين) ومبدّداً حرارياً ابتداءً من $1\\,\\text{A}$.]",
        en: "## The bipolar H-bridge and the L298\nFour transistors: Q1 and Q2 on top (PNP), Q3 and Q4 at the bottom (NPN), the motor in the middle.\n\n- **Forward**: Q1 + Q4. **Reverse**: Q2 + Q3.\n- **Brake**: Q3 + Q4 short the motor. **Coast**: everything is off.\n- Never Q1 + Q3 (or Q2 + Q4) together: that shorts the supply.\n\nThe current flows through **two** transistors in series, hence two drops:\n$$U_M = U - V_{sat,high} - V_{sat,low}$$\n\n[Example : at $1\\,\\text{A}$ on $12\\,\\text{V}$ — saturated TIP42C/TIP41C: $\\approx 0.46\\,\\text{V}$ lost; TIP125/TIP120 Darlingtons: $\\approx 1.6\\,\\text{V}$; L298: $2.55\\,\\text{V}$ typical ($3.2\\,\\text{V}$ maximum per the ST datasheet).]\n\n[Key point : the L298 is an integrated **bipolar** bridge, easy to wire (logic inputs, a few µA), but it wastes several volts. It also needs **4 external fast diodes** (or 8 for both bridges) and a heatsink from $1\\,\\text{A}$ upward.]",
      },
    ],
    formula: "$P_Q = V_{CE} \\times I_C \\qquad I_B \\ge \\dfrac{I_C}{\\beta_{forcé}} \\qquad U_M = U - V_{sat,haut} - V_{sat,bas}$",
    formulaVars: [
      {
        symbol: "$P_Q$",
        meaning: {
          fr: "Puissance dissipée dans le transistor",
          ar: "القدرة المبدّدة في الترانزستور",
          en: "Power dissipated in the transistor",
        },
        unit: "$\\text{W}$",
      },
      {
        symbol: "$V_{CE}$",
        meaning: {
          fr: "Tension collecteur-émetteur (saturé : $0{,}2$ à $0{,}8\\,\\text{V}$)",
          ar: "جهد المجمّع-الباعث (مشبع: $0.2$ إلى $0.8\\,\\text{V}$)",
          en: "Collector-emitter voltage (saturated: $0.2$ to $0.8\\,\\text{V}$)",
        },
        unit: "$\\text{V}$",
      },
      {
        symbol: "$\\beta_{forcé}$",
        meaning: {
          fr: "Rapport $I_C / I_B$ imposé ($10$ à $20$ pour saturer)",
          ar: "النسبة $I_C / I_B$ المفروضة ($10$ إلى $20$ للإشباع)",
          en: "Imposed $I_C / I_B$ ratio ($10$ to $20$ to saturate)",
        },
        unit: "—",
      },
      {
        symbol: "$U_M$",
        meaning: {
          fr: "Tension reçue par la charge ou le moteur",
          ar: "الجهد الذي يتلقّاه الحمل أو المحرك",
          en: "Voltage seen by the load or motor",
        },
        unit: "$\\text{V}$",
      },
    ],
    examples: [
      {
        id: "bjt-lowside",
        pageRef: "Complément",
        title: {
          fr: "Côté bas : TIP31C saturé ou Darlington TIP120",
          ar: "الجهة السفلية: TIP31C مشبع أو دارلينغتون TIP120",
          en: "Low Side: Saturated TIP31C or TIP120 Darlington",
        },
        summary: {
          fr: "Une charge de $12\\,\\text{V}$ commutée côté masse par un NPN : réglez le courant de base et comparez la chute et l’échauffement.",
          ar: "حمل $12\\,\\text{V}$ يُبدَّل من جهة الأرضي بـ NPN: اضبط تيار القاعدة وقارن الهبوط والسخونة.",
          en: "A $12\\,\\text{V}$ load switched on the ground side by an NPN: set the base current and compare the drop and heating.",
        },
        howItWorks: {
          fr: "### Le montage\nLa charge ($R_L$) va du $+12\\,\\text{V}$ au collecteur ; l’émetteur est à la masse. La base reçoit le courant $I_B$ d’une broche $5\\,\\text{V}$ à travers $R_B = \\dfrac{5 - V_{BE}}{I_B}$.\n\n### Ce que vous observez\n- **TIP31C, $I_B = 20\\,\\text{mA}$** : $\\beta \\times I_B = 0{,}8\\,\\text{A} < 1\\,\\text{A}$. Le transistor n’est pas saturé : $V_{CE} = 2{,}4\\,\\text{V}$, $1{,}9\\,\\text{W}$ dissipés, $\\approx 145\\,\\text{°C}$ sans dissipateur.\n- **TIP31C, $I_B = 100\\,\\text{mA}$** : saturé, $V_{CE} \\approx 0{,}21\\,\\text{V}$, $\\approx 0{,}28\\,\\text{W}$. Mais aucune broche de microcontrôleur ne fournit $100\\,\\text{mA}$.\n- **TIP120, $I_B = 5\\,\\text{mA}$** : saturé sans effort, mais $V_{CE} \\approx 0{,}8\\,\\text{V}$ et $\\approx 0{,}75\\,\\text{W}$.\n\n[À retenir : pour une charge inductive (relais, moteur), ajoutez une diode de roue libre en parallèle sur la charge.]",
          ar: "### التركيب\nيمتدّ الحمل ($R_L$) من $+12\\,\\text{V}$ إلى المجمّع، والباعث على الأرضي. تتلقّى القاعدة التيار $I_B$ من منفذ $5\\,\\text{V}$ عبر $R_B = \\dfrac{5 - V_{BE}}{I_B}$.\n\n### ما تلاحظه\n- **TIP31C، $I_B = 20\\,\\text{mA}$**: $\\beta \\times I_B = 0.8\\,\\text{A} < 1\\,\\text{A}$. الترانزستور غير مشبع: $V_{CE} = 2.4\\,\\text{V}$ و$1.9\\,\\text{W}$ مبدّدة، و$\\approx 145\\,\\text{°C}$ دون مبدّد.\n- **TIP31C، $I_B = 100\\,\\text{mA}$**: مشبع، $V_{CE} \\approx 0.21\\,\\text{V}$ و$\\approx 0.28\\,\\text{W}$. لكن لا يوجد منفذ متحكّم يعطي $100\\,\\text{mA}$.\n- **TIP120، $I_B = 5\\,\\text{mA}$**: مشبع بسهولة، لكن $V_{CE} \\approx 0.8\\,\\text{V}$ و$\\approx 0.75\\,\\text{W}$.\n\n[للتذكّر : مع حمل حثّي (مرحّل، محرك)، أضف ثنائي دوران حر على التوازي مع الحمل.]",
          en: "### The circuit\nThe load ($R_L$) runs from $+12\\,\\text{V}$ to the collector; the emitter is grounded. The base receives $I_B$ from a $5\\,\\text{V}$ pin through $R_B = \\dfrac{5 - V_{BE}}{I_B}$.\n\n### What you observe\n- **TIP31C, $I_B = 20\\,\\text{mA}$**: $\\beta \\times I_B = 0.8\\,\\text{A} < 1\\,\\text{A}$. The transistor is not saturated: $V_{CE} = 2.4\\,\\text{V}$, $1.9\\,\\text{W}$ dissipated, $\\approx 145\\,\\text{°C}$ without heatsink.\n- **TIP31C, $I_B = 100\\,\\text{mA}$**: saturated, $V_{CE} \\approx 0.21\\,\\text{V}$, $\\approx 0.28\\,\\text{W}$. But no microcontroller pin supplies $100\\,\\text{mA}$.\n- **TIP120, $I_B = 5\\,\\text{mA}$**: saturated effortlessly, but $V_{CE} \\approx 0.8\\,\\text{V}$ and $\\approx 0.75\\,\\text{W}$.\n\n[Key point : for an inductive load (relay, motor), add a freewheeling diode across the load.]",
        },
        components: ["TIP31C", "TIP120", "R_B", "R_L 12Ω", "12V"],
      },
      {
        id: "bjt-highside",
        pageRef: "Complément",
        title: {
          fr: "Côté haut : NPN suiveur (piège) ou PNP saturé",
          ar: "الجهة العلوية: NPN تابع (فخ) أو PNP مشبع",
          en: "High Side: NPN Follower (Trap) or Saturated PNP",
        },
        summary: {
          fr: "Alimenter le + d’une charge depuis une broche $5\\,\\text{V}$ : le NPN perd presque $8\\,\\text{V}$, le PNP piloté par un BC547 n’en perd que $0{,}23$.",
          ar: "تغذية موجب الحمل من منفذ $5\\,\\text{V}$: يضيّع NPN قرابة $8\\,\\text{V}$، بينما لا يضيّع PNP المقاد بـ BC547 إلا $0.23$.",
          en: "Feeding the + of a load from a $5\\,\\text{V}$ pin: the NPN loses almost $8\\,\\text{V}$, the PNP driven by a BC547 only $0.23$.",
        },
        howItWorks: {
          fr: "### NPN suiveur\nCollecteur au $+12\\,\\text{V}$, charge dans l’émetteur, base sur la broche $5\\,\\text{V}$. L’émetteur s’arrête à $5 - V_{BE} \\approx 4{,}1\\,\\text{V}$ : la charge reçoit le tiers de la tension prévue et Q1 dissipe $\\approx 2{,}7\\,\\text{W}$.\n\n### PNP saturé (TIP32C)\nÉmetteur au $+12\\,\\text{V}$, collecteur vers la charge. Un BC547 tire la base vers la masse à travers $R_B$, dimensionnée pour $\\beta_{forcé} = 15$ :\n$$R_B = \\dfrac{12 - V_{EB} - 0{,}1}{I_C / 15} \\approx 167\\,\\Omega \\text{ à } 1\\,\\text{A}$$\n\nRésultat : $V_{EC} \\approx 0{,}23\\,\\text{V}$, la charge reçoit $11{,}77\\,\\text{V}$.\n\n[À retenir : $R_B$ dissipe alors $\\approx 0{,}74\\,\\text{W}$ (plus que le transistor !) : prenez une résistance de $1\\,\\text{W}$, ou un Darlington PNP (TIP125) pour réduire $I_B$.]",
          ar: "### NPN التابع\nالمجمّع على $+12\\,\\text{V}$، والحمل في الباعث، والقاعدة على منفذ $5\\,\\text{V}$. يتوقّف الباعث عند $5 - V_{BE} \\approx 4.1\\,\\text{V}$: يتلقّى الحمل ثلث الجهد المطلوب ويبدّد Q1 حوالي $2.7\\,\\text{W}$.\n\n### PNP المشبع (TIP32C)\nالباعث على $+12\\,\\text{V}$ والمجمّع نحو الحمل. يسحب BC547 القاعدة نحو الأرضي عبر $R_B$، المحسوبة لـ $\\beta_{forcé} = 15$:\n$$R_B = \\dfrac{12 - V_{EB} - 0.1}{I_C / 15} \\approx 167\\,\\Omega \\text{ عند } 1\\,\\text{A}$$\n\nالنتيجة: $V_{EC} \\approx 0.23\\,\\text{V}$، ويتلقّى الحمل $11.77\\,\\text{V}$.\n\n[للتذكّر : تبدّد $R_B$ حينها $\\approx 0.74\\,\\text{W}$ (أكثر من الترانزستور!): استعمل مقاومة $1\\,\\text{W}$، أو دارلينغتون PNP (TIP125) لتقليل $I_B$.]",
          en: "### NPN follower\nCollector on $+12\\,\\text{V}$, load in the emitter, base on the $5\\,\\text{V}$ pin. The emitter stops at $5 - V_{BE} \\approx 4.1\\,\\text{V}$: the load gets a third of the intended voltage and Q1 dissipates $\\approx 2.7\\,\\text{W}$.\n\n### Saturated PNP (TIP32C)\nEmitter on $+12\\,\\text{V}$, collector to the load. A BC547 pulls the base toward ground through $R_B$, sized for $\\beta_{forced} = 15$:\n$$R_B = \\dfrac{12 - V_{EB} - 0.1}{I_C / 15} \\approx 167\\,\\Omega \\text{ at } 1\\,\\text{A}$$\n\nResult: $V_{EC} \\approx 0.23\\,\\text{V}$, the load gets $11.77\\,\\text{V}$.\n\n[Key point : $R_B$ then dissipates $\\approx 0.74\\,\\text{W}$ (more than the transistor!): use a $1\\,\\text{W}$ resistor, or a PNP Darlington (TIP125) to cut $I_B$.]",
        },
        components: ["TIP31C", "TIP32C", "BC547", "R_B", "R_BE 1k", "12V"],
      },
      {
        id: "push-pull",
        pageRef: "Complément",
        title: {
          fr: "Push-pull TIP41C / TIP42C : classe B ou AB",
          ar: "الدفع والسحب TIP41C / TIP42C: الصنف B أو AB",
          en: "TIP41C / TIP42C Push-Pull: Class B or AB",
        },
        summary: {
          fr: "Un haut-parleur de $8\\,\\Omega$ sous $\\pm 12\\,\\text{V}$ : observez la distorsion de croisement, puis supprimez-la avec deux diodes.",
          ar: "مكبّر صوت $8\\,\\Omega$ تحت $\\pm 12\\,\\text{V}$: لاحظ تشوّه التقاطع، ثم أزله بثنائيين.",
          en: "An $8\\,\\Omega$ speaker on $\\pm 12\\,\\text{V}$: watch the crossover distortion, then remove it with two diodes.",
        },
        howItWorks: {
          fr: "### Le montage\nNPN en haut (collecteur au $+12\\,\\text{V}$), PNP en bas (collecteur au $-12\\,\\text{V}$), émetteurs reliés au haut-parleur à travers deux résistances de $0{,}47\\,\\Omega$.\n\n### Ce que vous observez\n- **Classe B, $2\\,\\text{V}$ crête** : la sortie est plate autour de zéro, $\\pm 1{,}2\\,\\text{V}$ seulement, THD $\\approx 22\\,\\%$.\n- **Classe AB** : $I_{repos} \\approx 17\\,\\text{mA}$, la sortie suit l’entrée ($\\pm 1{,}8\\,\\text{V}$), THD $< 0{,}5\\,\\%$.\n- **Pleine puissance ($11{,}5\\,\\text{V}$ crête)** : $\\approx 7\\,\\text{W}$ dans $8\\,\\Omega$, rendement $\\approx 70\\,\\%$ (théorie : $78{,}5\\,\\%$ au maximum).\n\n[Exemple : la puissance dissipée par transistor est maximale vers $2/\\pi$ de la pleine excursion, pas à pleine puissance : c’est elle qui dimensionne le dissipateur.]",
          ar: "### التركيب\nNPN في الأعلى (المجمّع على $+12\\,\\text{V}$)، وPNP في الأسفل (المجمّع على $-12\\,\\text{V}$)، والباعثان موصولان بمكبّر الصوت عبر مقاومتين $0.47\\,\\Omega$.\n\n### ما تلاحظه\n- **الصنف B، $2\\,\\text{V}$ قمة**: الخرج مسطّح حول الصفر، $\\pm 1.2\\,\\text{V}$ فقط، وTHD $\\approx 22\\,\\%$.\n- **الصنف AB**: $I_{repos} \\approx 17\\,\\text{mA}$، الخرج يتبع الدخل ($\\pm 1.8\\,\\text{V}$)، وTHD $< 0.5\\,\\%$.\n- **القدرة القصوى ($11.5\\,\\text{V}$ قمة)**: $\\approx 7\\,\\text{W}$ في $8\\,\\Omega$، ومردود $\\approx 70\\,\\%$ (نظرياً: $78.5\\,\\%$ كحدّ أقصى).\n\n[مثال : القدرة المبدّدة في كل ترانزستور تبلغ أقصاها قرب $2/\\pi$ من المدى الكامل، لا عند القدرة القصوى: وهي التي تحدّد حجم المبدّد.]",
          en: "### The circuit\nNPN on top (collector on $+12\\,\\text{V}$), PNP below (collector on $-12\\,\\text{V}$), emitters tied to the speaker through two $0.47\\,\\Omega$ resistors.\n\n### What you observe\n- **Class B, $2\\,\\text{V}$ peak**: the output is flat around zero, only $\\pm 1.2\\,\\text{V}$, THD $\\approx 22\\,\\%$.\n- **Class AB**: $I_{idle} \\approx 17\\,\\text{mA}$, the output follows the input ($\\pm 1.8\\,\\text{V}$), THD $< 0.5\\,\\%$.\n- **Full power ($11.5\\,\\text{V}$ peak)**: $\\approx 7\\,\\text{W}$ into $8\\,\\Omega$, efficiency $\\approx 70\\,\\%$ (theory: $78.5\\,\\%$ at most).\n\n[Example : the power dissipated per transistor peaks near $2/\\pi$ of full swing, not at full power: that is what sizes the heatsink.]",
        },
        components: ["TIP41C", "TIP42C", "2× 1N4148", "2× 0.47Ω", "HP 8Ω", "±12V"],
      },
      {
        id: "bjt-hbridge",
        pageRef: "Complément",
        title: {
          fr: "Pont en H : transistors discrets, Darlington ou L298",
          ar: "جسر H: ترانزستورات منفصلة أو دارلينغتون أو L298",
          en: "H-Bridge: Discrete, Darlington or L298",
        },
        summary: {
          fr: "Le même moteur $12\\,\\text{V}$ avec trois ponts bipolaires : combien de volts restent dans le pont ?",
          ar: "المحرك نفسه $12\\,\\text{V}$ مع ثلاثة جسور ثنائية القطب: كم فولتاً يبقى في الجسر؟",
          en: "The same $12\\,\\text{V}$ motor with three bipolar bridges: how many volts stay in the bridge?",
        },
        howItWorks: {
          fr: "### Le montage\nQ1/Q2 (PNP) en haut, Q3/Q4 (NPN) en bas. Choisissez le sens, puis la technologie.\n\n### Ce que vous observez (à $1\\,\\text{A}$)\n- **TIP42C / TIP41C** saturés ($\\beta_{forcé} = 15$) : $0{,}46\\,\\text{V}$ perdus, $U_M = 11{,}54\\,\\text{V}$. Mais chaque base demande $67\\,\\text{mA}$ : il faut des transistors de commande.\n- **Darlington TIP125 / TIP120** : $1{,}6\\,\\text{V}$ perdus, $4\\,\\text{mA}$ de base seulement.\n- **L298** : $2{,}55\\,\\text{V}$ perdus ($U_M = 9{,}45\\,\\text{V}$) et $2{,}5\\,\\text{W}$ à évacuer ; à $2\\,\\text{A}$, $3{,}7\\,\\text{V}$ et $7{,}4\\,\\text{W}$.\n\n[À retenir : à basse tension ($5$ à $6\\,\\text{V}$), les $2$ à $3\\,\\text{V}$ du L298 sont rédhibitoires : un pont MOSFET (chapitre 8 de la filière MOSFET) ne perd que quelques dixièmes de volt.]",
          ar: "### التركيب\nQ1/Q2 (PNP) في الأعلى، وQ3/Q4 (NPN) في الأسفل. اختر الاتجاه ثم التقنية.\n\n### ما تلاحظه (عند $1\\,\\text{A}$)\n- **TIP42C / TIP41C** مشبعان ($\\beta_{forcé} = 15$): $0.46\\,\\text{V}$ ضائعة، $U_M = 11.54\\,\\text{V}$. لكن كل قاعدة تطلب $67\\,\\text{mA}$: تلزم ترانزستورات قيادة.\n- **دارلينغتون TIP125 / TIP120**: $1.6\\,\\text{V}$ ضائعة، و$4\\,\\text{mA}$ فقط في القاعدة.\n- **L298**: $2.55\\,\\text{V}$ ضائعة ($U_M = 9.45\\,\\text{V}$) و$2.5\\,\\text{W}$ يجب تصريفها؛ وعند $2\\,\\text{A}$: $3.7\\,\\text{V}$ و$7.4\\,\\text{W}$.\n\n[للتذكّر : عند جهد منخفض ($5$ إلى $6\\,\\text{V}$)، تصبح الـ $2$ إلى $3\\,\\text{V}$ الضائعة في L298 غير مقبولة: جسر MOSFET (الفصل 8 من مسار MOSFET) لا يضيّع إلا بضعة أعشار الفولت.]",
          en: "### The circuit\nQ1/Q2 (PNP) on top, Q3/Q4 (NPN) at the bottom. Pick the direction, then the technology.\n\n### What you observe (at $1\\,\\text{A}$)\n- **TIP42C / TIP41C** saturated ($\\beta_{forced} = 15$): $0.46\\,\\text{V}$ lost, $U_M = 11.54\\,\\text{V}$. But each base needs $67\\,\\text{mA}$: driver transistors are required.\n- **TIP125 / TIP120 Darlingtons**: $1.6\\,\\text{V}$ lost, only $4\\,\\text{mA}$ of base current.\n- **L298**: $2.55\\,\\text{V}$ lost ($U_M = 9.45\\,\\text{V}$) and $2.5\\,\\text{W}$ to remove; at $2\\,\\text{A}$, $3.7\\,\\text{V}$ and $7.4\\,\\text{W}$.\n\n[Key point : at low voltage ($5$ to $6\\,\\text{V}$), the L298’s $2$ to $3\\,\\text{V}$ are a deal-breaker: a MOSFET bridge (chapter 8 of the MOSFET track) loses only a few tenths of a volt.]",
        },
        components: ["TIP41C", "TIP42C", "TIP120", "TIP125", "L298N", "Moteur 12V"],
      },
    ],
    prediction: {
      question: {
        fr: "Une charge de $1\\,\\text{A}$ sous $12\\,\\text{V}$ est commutée côté bas. On remplace un TIP31C bien saturé ($V_{CE} \\approx 0{,}2\\,\\text{V}$) par un Darlington TIP120. Que devient la puissance dissipée dans le transistor ?",
        ar: "حمل $1\\,\\text{A}$ تحت $12\\,\\text{V}$ يُبدَّل من الجهة السفلية. نستبدل TIP31C مشبعاً جيداً ($V_{CE} \\approx 0.2\\,\\text{V}$) بدارلينغتون TIP120. ماذا يحدث للقدرة المبدّدة في الترانزستور؟",
        en: "A $1\\,\\text{A}$ load on $12\\,\\text{V}$ is switched on the low side. A well-saturated TIP31C ($V_{CE} \\approx 0.2\\,\\text{V}$) is replaced by a TIP120 Darlington. What happens to the power dissipated in the transistor?",
      },
      options: [
        {
          fr: "Elle baisse : le gain $\\beta \\ge 1000$ sature mieux",
          ar: "تنخفض: الكسب $\\beta \\ge 1000$ يُشبع أفضل",
          en: "It drops: the $\\beta \\ge 1000$ gain saturates better",
        },
        {
          fr: "Elle reste la même : le courant de charge ne change pas",
          ar: "تبقى نفسها: تيار الحمل لا يتغيّر",
          en: "It stays the same: the load current does not change",
        },
        {
          fr: "Elle est multipliée par $3$ à $4$ : $V_{CE(sat)} \\approx 0{,}8\\,\\text{V}$",
          ar: "تتضاعف $3$ إلى $4$ مرات: $V_{CE(sat)} \\approx 0.8\\,\\text{V}$",
          en: "It is multiplied by $3$ to $4$: $V_{CE(sat)} \\approx 0.8\\,\\text{V}$",
        },
      ],
      correctIndex: 2,
      explanation: {
        fr: "**Réponse : elle est multipliée par 3 à 4.**\n\n- Dans un Darlington, le transistor de sortie reste polarisé par le $V_{BE}$ du second étage : $V_{CE(sat)} \\approx 0{,}7 + 0{,}1 = 0{,}8\\,\\text{V}$.\n- $P = 0{,}8 \\times 0{,}93 \\approx 0{,}75\\,\\text{W}$ contre $0{,}21 \\times 0{,}98 \\approx 0{,}2\\,\\text{W}$ (plus $\\approx 0{,}08\\,\\text{W}$ dans la jonction B-E du TIP31C).\n\nLe Darlington gagne sur la **commande** ($5\\,\\text{mA}$ au lieu de $100\\,\\text{mA}$), pas sur les **pertes**.",
        ar: "**الجواب: تتضاعف 3 إلى 4 مرات.**\n\n- في الدارلينغتون، يبقى ترانزستور الخرج مستقطباً بـ $V_{BE}$ للطابق الثاني: $V_{CE(sat)} \\approx 0.7 + 0.1 = 0.8\\,\\text{V}$.\n- $P = 0.8 \\times 0.93 \\approx 0.75\\,\\text{W}$ مقابل $0.21 \\times 0.98 \\approx 0.2\\,\\text{W}$ (يُضاف $\\approx 0.08\\,\\text{W}$ في وصلة B-E للـ TIP31C).\n\nيربح الدارلينغتون في **القيادة** ($5\\,\\text{mA}$ بدل $100\\,\\text{mA}$)، لا في **الضياع**.",
        en: "**Answer: it is multiplied by 3 to 4.**\n\n- In a Darlington, the output transistor stays biased by the second stage’s $V_{BE}$: $V_{CE(sat)} \\approx 0.7 + 0.1 = 0.8\\,\\text{V}$.\n- $P = 0.8 \\times 0.93 \\approx 0.75\\,\\text{W}$ against $0.21 \\times 0.98 \\approx 0.2\\,\\text{W}$ (plus $\\approx 0.08\\,\\text{W}$ in the TIP31C’s B-E junction).\n\nThe Darlington wins on **drive** ($5\\,\\text{mA}$ instead of $100\\,\\text{mA}$), not on **losses**.",
      },
    },
    teacherNote: {
      fr: "**Hors livre : chapitre de complément.** Le livre ne traite pas les étages de puissance ; les valeurs viennent des fiches techniques ON Semiconductor (TIP31C/32C, TIP41C/42C, TIP120/125) et ST (L298) :\n\n- $\\beta \\approx 40$ pour le TIP31C vers $1\\,\\text{A}$, $\\beta = 1000$ (minimum garanti) pour le TIP120 ;\n- $V_{CE(sat)}$ modélisé en fonction de $I_C$ et du $\\beta$ forcé ; Darlington : $0{,}72\\,\\text{V} + 0{,}08\\,\\text{V/A}$ ;\n- L298 : $1{,}35 + 1{,}2\\,\\text{V}$ à $1\\,\\text{A}$, $2{,}0 + 1{,}7\\,\\text{V}$ à $2\\,\\text{A}$ (valeurs typiques) ;\n- push-pull résolu par la loi exponentielle de la jonction ($V_T = 25{,}85\\,\\text{mV}$) avec $R_E = 0{,}47\\,\\Omega$, THD calculée sur les harmoniques $2$ à $15$ ;\n- $T_j$ estimée sans dissipateur, à $25\\,\\text{°C}$ ambiants, $R_{\\theta JA} = 62{,}5\\,\\text{°C/W}$ (TO-220) et $35\\,\\text{°C/W}$ (L298 Multiwatt).\n\nÀ comparer avec les mêmes montages en MOSFET (filière MOSFET, chapitres 3, 4 et 8).",
      ar: "**خارج الكتاب: فصل تكميلي.** لا يتناول الكتاب مراحل القدرة؛ والقيم مأخوذة من وثائق ON Semiconductor (TIP31C/32C وTIP41C/42C وTIP120/125) وST (L298):\n\n- $\\beta \\approx 40$ للـ TIP31C قرب $1\\,\\text{A}$، و$\\beta = 1000$ (الحدّ الأدنى المضمون) للـ TIP120؛\n- $V_{CE(sat)}$ منمذج بدلالة $I_C$ و$\\beta$ المفروض؛ الدارلينغتون: $0.72\\,\\text{V} + 0.08\\,\\text{V/A}$؛\n- L298: $1.35 + 1.2\\,\\text{V}$ عند $1\\,\\text{A}$، و$2.0 + 1.7\\,\\text{V}$ عند $2\\,\\text{A}$ (قيم نموذجية)؛\n- الدفع والسحب محلول بالقانون الأسّي للوصلة ($V_T = 25.85\\,\\text{mV}$) مع $R_E = 0.47\\,\\Omega$، وTHD محسوب على التوافقيات $2$ إلى $15$؛\n- $T_j$ مقدّرة دون مبدّد، عند $25\\,\\text{°C}$ محيطة، $R_{\\theta JA} = 62.5\\,\\text{°C/W}$ (TO-220) و$35\\,\\text{°C/W}$ (L298 Multiwatt).\n\nللمقارنة مع التراكيب نفسها بالـ MOSFET (مسار MOSFET، الفصول 3 و4 و8).",
      en: "**Beyond the book: a supplementary chapter.** The book does not cover power stages; the values come from the ON Semiconductor (TIP31C/32C, TIP41C/42C, TIP120/125) and ST (L298) datasheets:\n\n- $\\beta \\approx 40$ for the TIP31C around $1\\,\\text{A}$, $\\beta = 1000$ (guaranteed minimum) for the TIP120;\n- $V_{CE(sat)}$ modelled as a function of $I_C$ and forced $\\beta$; Darlington: $0.72\\,\\text{V} + 0.08\\,\\text{V/A}$;\n- L298: $1.35 + 1.2\\,\\text{V}$ at $1\\,\\text{A}$, $2.0 + 1.7\\,\\text{V}$ at $2\\,\\text{A}$ (typical values);\n- push-pull solved with the junction’s exponential law ($V_T = 25.85\\,\\text{mV}$) with $R_E = 0.47\\,\\Omega$, THD computed over harmonics $2$ to $15$;\n- $T_j$ estimated without heatsink, at $25\\,\\text{°C}$ ambient, $R_{\\theta JA} = 62.5\\,\\text{°C/W}$ (TO-220) and $35\\,\\text{°C/W}$ (L298 Multiwatt).\n\nCompare with the same circuits in MOSFET form (MOSFET track, chapters 3, 4 and 8).",
    },
  },
  {
    id: 12,
    slug: "series-regulator",
    pageRef: "Complément",
    title: {
      fr: "12. Régulateur série à transistor ballast",
      ar: "١٢. المنظّم التسلسلي بترانزستور موازن",
      en: "12. Series Regulator with a Pass Transistor",
    },
    subtitle: {
      fr: "Une Zener donne la référence, un transistor de puissance porte le courant : on obtient $5\\,\\text{V}$ stables sous $1\\,\\text{A}$, puis on le protège contre les courts-circuits.",
      ar: "زينر تعطي المرجع وترانزستور قدرة يحمل التيار: نحصل على $5\\,\\text{V}$ مستقرّة تحت $1\\,\\text{A}$، ثم نحميه من القصر.",
      en: "A Zener sets the reference, a power transistor carries the current: we get a steady $5\\,\\text{V}$ at $1\\,\\text{A}$, then protect it against short circuits.",
    },
    analogyTitle: {
      fr: "Le niveau d’eau et la vanne flottante",
      ar: "منسوب الماء والصمّام العائم",
      en: "The Water Level and the Float Valve",
    },
    analogyText: {
      fr: "Un **flotteur** (la Zener) indique le niveau voulu. Il commande une grosse **vanne** (le transistor ballast) entre un réservoir haut ($V_{in}$) et un bassin ($V_{out}$).\n\n- Si on puise plus d’eau dans le bassin, la vanne s’ouvre davantage et le niveau reste presque le même.\n- Toute la hauteur entre le réservoir et le bassin est **perdue** dans la vanne : elle chauffe.\n- Une **soupape de sécurité** (limitation de courant) referme la vanne quand le débit devient anormal.",
      ar: "**عوّامة** (الزينر) تشير إلى المنسوب المطلوب. وهي تتحكّم في **صمّام** كبير (الترانزستور الموازن) بين خزّان عالٍ ($V_{in}$) وحوض ($V_{out}$).\n\n- إذا سحبنا ماءً أكثر من الحوض انفتح الصمّام أكثر وبقي المنسوب تقريباً كما هو.\n- كلّ الارتفاع بين الخزّان والحوض **يضيع** في الصمّام: فيسخن.\n- و**صمّام أمان** (تحديد التيار) يغلق الصمّام عندما يصبح التدفّق غير طبيعي.",
      en: "A **float** (the Zener) marks the desired level. It drives a big **valve** (the pass transistor) between a high tank ($V_{in}$) and a basin ($V_{out}$).\n\n- Draw more water from the basin and the valve opens wider: the level barely moves.\n- The whole height between tank and basin is **lost** in the valve: it heats up.\n- A **safety valve** (current limiting) shuts the valve when the flow becomes abnormal.",
    },
    theory: [
      {
        fr: "## Zener + ballast : le principe\nUne Zener seule ne peut fournir que quelques dizaines de milliampères. On lui confie seulement la **référence** et on ajoute un NPN de puissance monté en **émetteur suiveur** :\n$$V_{out} = V_Z - V_{BE}$$\n\nLa Zener ne fournit plus que le courant de base $I_B = I_{out}/\\beta$ : le transistor **multiplie sa capacité par $\\beta$**.\n\nLe prix à payer : toute la différence de tension tombe dans le transistor.\n$$P_Q = (V_{in} - V_{out}) \\cdot I_{out} \\qquad \\eta \\approx \\dfrac{V_{out}}{V_{in}}$$\n\n[Exemple : $12 \\rightarrow 4{,}75\\,\\text{V}$ sous $0{,}95\\,\\text{A}$ : $P_Q = 6{,}9\\,\\text{W}$ et $\\eta = 38\\,\\%$. Le buck du chapitre 9 MOSFET dépasse $95\\,\\%$ pour la même conversion.]\n\n[À retenir : un régulateur linéaire est simple et silencieux (aucun découpage), mais il **brûle** la tension en trop.]",
        ar: "## زينر + موازن: المبدأ\nلا يستطيع الزينر وحده توفير أكثر من بضع عشرات من الملّي أمبير. لذا لا نكلّفه إلا بـ **المرجع** ونضيف NPN قدرة في تركيب **الباعث التابع**:\n$$V_{out} = V_Z - V_{BE}$$\n\nلا يوفّر الزينر بعد ذلك إلا تيار القاعدة $I_B = I_{out}/\\beta$: فالترانزستور **يضاعف قدرته بـ $\\beta$**.\n\nوالثمن: كلّ فرق الجهد يسقط في الترانزستور.\n$$P_Q = (V_{in} - V_{out}) \\cdot I_{out} \\qquad \\eta \\approx \\dfrac{V_{out}}{V_{in}}$$\n\n[مثال : $12 \\rightarrow 4.75\\,\\text{V}$ تحت $0.95\\,\\text{A}$: $P_Q = 6.9\\,\\text{W}$ و$\\eta = 38\\,\\%$. أمّا المحوّل الخافض في الفصل 9 من مسار MOSFET فيتجاوز $95\\,\\%$ للتحويل نفسه.]\n\n[للتذكّر : المنظّم الخطّي بسيط وهادئ (لا تقطيع)، لكنّه **يحرق** الجهد الزائد.]",
        en: "## Zener + pass transistor: the principle\nA Zener alone can only supply a few tens of milliamps. We give it just the **reference** job and add a power NPN wired as an **emitter follower**:\n$$V_{out} = V_Z - V_{BE}$$\n\nThe Zener now only supplies the base current $I_B = I_{out}/\\beta$: the transistor **multiplies its capability by $\\beta$**.\n\nThe price: the whole voltage difference drops across the transistor.\n$$P_Q = (V_{in} - V_{out}) \\cdot I_{out} \\qquad \\eta \\approx \\dfrac{V_{out}}{V_{in}}$$\n\n[Example : $12 \\rightarrow 4.75\\,\\text{V}$ at $0.95\\,\\text{A}$: $P_Q = 6.9\\,\\text{W}$ and $\\eta = 38\\,\\%$. The buck in MOSFET chapter 9 exceeds $95\\,\\%$ for the same conversion.]\n\n[Key point : a linear regulator is simple and quiet (no switching), but it **burns off** the excess voltage.]",
      },
      {
        fr: "## Dimensionner R1 : ne pas affamer la Zener\nR1 alimente à la fois la Zener et la base du ballast :\n$$I_{R1} = \\dfrac{V_{in} - V_Z}{R_1} = I_Z + \\dfrac{I_{out}}{\\beta}$$\n\nIl faut garder $I_Z$ au-dessus de quelques mA **au courant maximal et à $V_{in}$ minimal** :\n$$R_1 \\leq \\dfrac{V_{in,min} - V_Z}{I_{Z,min} + I_{out,max}/\\beta}$$\n\n- Avec un TIP31C ($\\beta \\approx 40$), $1\\,\\text{A}$ demande $25\\,\\text{mA}$ de base : sur $29\\,\\text{mA}$ disponibles, la Zener n’en garde que $6\\,\\text{mA}$.\n- Avec un **Darlington** TIP120 ($\\beta \\geq 1000$), $1\\,\\text{mA}$ suffit et la Zener reste à $25\\,\\text{mA}$. En contrepartie, $V_{BE} \\approx 1{,}3\\,\\text{V}$ : on prend une Zener de $6{,}2\\,\\text{V}$.\n\n[Exemple : de $0{,}1$ à $1\\,\\text{A}$, la sortie baisse de $0{,}23\\,\\text{V}$ avec le TIP31C, de $0{,}11\\,\\text{V}$ avec le TIP120. Au-delà de $1{,}25\\,\\text{A}$ environ, le TIP31C éteint la Zener et la sortie s’effondre.]",
        ar: "## تحديد R1: لا تُجِع الزينر\nتغذّي R1 الزينر وقاعدة الموازن معاً:\n$$I_{R1} = \\dfrac{V_{in} - V_Z}{R_1} = I_Z + \\dfrac{I_{out}}{\\beta}$$\n\nيجب إبقاء $I_Z$ فوق بضعة mA **عند أقصى تيار وأدنى $V_{in}$**:\n$$R_1 \\leq \\dfrac{V_{in,min} - V_Z}{I_{Z,min} + I_{out,max}/\\beta}$$\n\n- مع TIP31C ($\\beta \\approx 40$) يتطلّب $1\\,\\text{A}$ تيار قاعدة $25\\,\\text{mA}$: من أصل $29\\,\\text{mA}$ متاحة لا يبقى للزينر إلا $6\\,\\text{mA}$.\n- مع **دارلينغتون** TIP120 ($\\beta \\geq 1000$) يكفي $1\\,\\text{mA}$ ويبقى الزينر عند $25\\,\\text{mA}$. في المقابل $V_{BE} \\approx 1.3\\,\\text{V}$: فنختار زينر $6.2\\,\\text{V}$.\n\n[مثال : من $0.1$ إلى $1\\,\\text{A}$ ينخفض الخرج بـ $0.23\\,\\text{V}$ مع TIP31C، وبـ $0.11\\,\\text{V}$ مع TIP120. وفوق نحو $1.25\\,\\text{A}$ يطفئ TIP31C الزينر فينهار الخرج.]",
        en: "## Sizing R1: don’t starve the Zener\nR1 feeds both the Zener and the pass transistor’s base:\n$$I_{R1} = \\dfrac{V_{in} - V_Z}{R_1} = I_Z + \\dfrac{I_{out}}{\\beta}$$\n\n$I_Z$ must stay above a few mA **at maximum current and minimum $V_{in}$**:\n$$R_1 \\leq \\dfrac{V_{in,min} - V_Z}{I_{Z,min} + I_{out,max}/\\beta}$$\n\n- With a TIP31C ($\\beta \\approx 40$), $1\\,\\text{A}$ needs $25\\,\\text{mA}$ of base current: out of $29\\,\\text{mA}$ available, the Zener keeps only $6\\,\\text{mA}$.\n- With a TIP120 **Darlington** ($\\beta \\geq 1000$), $1\\,\\text{mA}$ is enough and the Zener stays at $25\\,\\text{mA}$. In return $V_{BE} \\approx 1.3\\,\\text{V}$: use a $6.2\\,\\text{V}$ Zener.\n\n[Example : from $0.1$ to $1\\,\\text{A}$, the output drops by $0.23\\,\\text{V}$ with the TIP31C, by $0.11\\,\\text{V}$ with the TIP120. Beyond about $1.25\\,\\text{A}$, the TIP31C starves the Zener and the output collapses.]",
      },
      {
        fr: "## Limitation de courant constante\nSans protection, un court-circuit en sortie met **toute** la tension d’entrée sur le ballast, avec un courant seulement limité par $\\beta \\cdot I_B$ : destruction en quelques millisecondes.\n\nOn ajoute un shunt $R_S$ et un petit NPN $Q_2$ (BC547) dont la base-émetteur est **aux bornes de $R_S$**. Dès que $R_S \\cdot I \\approx 0{,}65\\,\\text{V}$, $Q_2$ conduit et **détourne** le courant de base de $Q_1$ :\n$$I_{lim} = \\dfrac{V_{BE2}}{R_S} = \\dfrac{0{,}65}{0{,}47} \\approx 1{,}38\\,\\text{A}$$\n\nMais en court-circuit, le ballast supporte toujours presque tout $V_{in}$ :\n$$P_{Q,cc} \\approx V_{in} \\cdot I_{lim}$$\n\n[Exemple : $12\\,\\text{V} \\times 1{,}38\\,\\text{A} \\approx 15{,}7\\,\\text{W}$ dans le TIP120 : $T_j \\approx 141\\,°\\text{C}$ sur un dissipateur de $5\\,\\text{K/W}$, contre plus de $10\\,\\text{A}$ et une destruction immédiate sans limitation.]",
        ar: "## التحديد الثابت للتيار\nدون حماية، يضع القصر عند الخرج **كامل** جهد الدخل على الموازن، مع تيار لا يحدّه إلا $\\beta \\cdot I_B$: إتلاف في بضع ملّي ثوانٍ.\n\nنضيف مقاومة قياس $R_S$ وNPN صغيراً $Q_2$ (BC547) وصلةُ قاعدته-باعثه **على طرفي $R_S$**. ما إن يصبح $R_S \\cdot I \\approx 0.65\\,\\text{V}$ حتى يوصل $Q_2$ و**يحوّل** تيار قاعدة $Q_1$:\n$$I_{lim} = \\dfrac{V_{BE2}}{R_S} = \\dfrac{0.65}{0.47} \\approx 1.38\\,\\text{A}$$\n\nلكن عند القصر يبقى الموازن يتحمّل تقريباً كلّ $V_{in}$:\n$$P_{Q,cc} \\approx V_{in} \\cdot I_{lim}$$\n\n[مثال : $12\\,\\text{V} \\times 1.38\\,\\text{A} \\approx 15.7\\,\\text{W}$ في TIP120: $T_j \\approx 141\\,°\\text{C}$ على مبدّد $5\\,\\text{K/W}$، مقابل أكثر من $10\\,\\text{A}$ وإتلاف فوري دون تحديد.]",
        en: "## Constant current limiting\nWithout protection, a short at the output puts the **whole** input voltage across the pass transistor, with a current limited only by $\\beta \\cdot I_B$: destruction within milliseconds.\n\nWe add a sense resistor $R_S$ and a small NPN $Q_2$ (BC547) whose base-emitter sits **across $R_S$**. As soon as $R_S \\cdot I \\approx 0.65\\,\\text{V}$, $Q_2$ turns on and **diverts** $Q_1$’s base current:\n$$I_{lim} = \\dfrac{V_{BE2}}{R_S} = \\dfrac{0.65}{0.47} \\approx 1.38\\,\\text{A}$$\n\nBut in a short circuit the pass transistor still takes almost all of $V_{in}$:\n$$P_{Q,sc} \\approx V_{in} \\cdot I_{lim}$$\n\n[Example : $12\\,\\text{V} \\times 1.38\\,\\text{A} \\approx 15.7\\,\\text{W}$ in the TIP120: $T_j \\approx 141\\,°\\text{C}$ on a $5\\,\\text{K/W}$ heatsink, versus over $10\\,\\text{A}$ and instant destruction with no limit.]",
      },
      {
        fr: "## La limitation à repliement (foldback)\nUn pont diviseur $R_4$/$R_5$ ne présente à la base de $Q_2$ qu’une fraction $k = R_5/(R_4 + R_5)$ de la tension. Le seuil dépend alors de $V_{out}$ :\n$$I_{lim}(V_{out}) = \\dfrac{V_{BE2} + V_{out}(1 - k)}{k\\,R_S} \\qquad I_{cc} = \\dfrac{V_{BE2}}{k\\,R_S}$$\n\nPlus la sortie s’effondre, plus le courant autorisé **baisse** : la caractéristique $V_{out}(I)$ « se replie » vers l’origine.\n\n[Exemple : $R_S = 1\\,\\Omega$, $R_4 = 330\\,\\Omega$, $R_5 = 2{,}2\\,\\text{k}\\Omega$ : jusqu’à $1{,}21\\,\\text{A}$ en fonctionnement, mais $0{,}75\\,\\text{A}$ en court-circuit. Le ballast n’y dissipe plus que $8{,}4\\,\\text{W}$ ($T_j \\approx 87\\,°\\text{C}$).]\n\n[À retenir : deux défauts de ce montage simple. Le shunt est **hors de la régulation**, donc $V_{out}$ baisse de $R_S \\cdot I$. Et une charge à courant constant ou un moteur au démarrage peut **verrouiller** le régulateur sur le repli. Les régulateurs intégrés (LM317, 7805) incluent shunt, limitation et protection thermique dans la boucle.]",
        ar: "## التحديد بالانطواء (foldback)\nمقسّم جهد $R_4$/$R_5$ لا يقدّم لقاعدة $Q_2$ إلا جزءاً $k = R_5/(R_4 + R_5)$ من الجهد. فتصبح العتبة متعلّقة بـ $V_{out}$:\n$$I_{lim}(V_{out}) = \\dfrac{V_{BE2} + V_{out}(1 - k)}{k\\,R_S} \\qquad I_{cc} = \\dfrac{V_{BE2}}{k\\,R_S}$$\n\nكلّما انهار الخرج **انخفض** التيار المسموح: فالمنحنى $V_{out}(I)$ «ينطوي» نحو المبدأ.\n\n[مثال : $R_S = 1\\,\\Omega$ و$R_4 = 330\\,\\Omega$ و$R_5 = 2.2\\,\\text{k}\\Omega$: حتى $1.21\\,\\text{A}$ أثناء العمل لكن $0.75\\,\\text{A}$ عند القصر. ولا يبدّد الموازن إلا $8.4\\,\\text{W}$ ($T_j \\approx 87\\,°\\text{C}$).]\n\n[للتذكّر : لهذا التركيب البسيط عيبان. مقاومة القياس **خارج التنظيم** فينخفض $V_{out}$ بـ $R_S \\cdot I$. وقد يُقفل حملٌ بتيار ثابت أو محرّكٌ عند الإقلاع المنظّمَ على الانطواء. أمّا المنظّمات المدمجة (LM317 و7805) فتضمّ القياس والتحديد والحماية الحرارية داخل الحلقة.]",
        en: "## Foldback limiting\nA divider $R_4$/$R_5$ feeds only a fraction $k = R_5/(R_4 + R_5)$ of the voltage to $Q_2$’s base. The threshold then depends on $V_{out}$:\n$$I_{lim}(V_{out}) = \\dfrac{V_{BE2} + V_{out}(1 - k)}{k\\,R_S} \\qquad I_{sc} = \\dfrac{V_{BE2}}{k\\,R_S}$$\n\nThe more the output collapses, the **lower** the allowed current: the $V_{out}(I)$ curve « folds back » towards the origin.\n\n[Example : $R_S = 1\\,\\Omega$, $R_4 = 330\\,\\Omega$, $R_5 = 2.2\\,\\text{k}\\Omega$: up to $1.21\\,\\text{A}$ in operation, but $0.75\\,\\text{A}$ into a short. The pass transistor now dissipates only $8.4\\,\\text{W}$ ($T_j \\approx 87\\,°\\text{C}$).]\n\n[Key point : this simple circuit has two flaws. The shunt is **outside the regulation**, so $V_{out}$ drops by $R_S \\cdot I$. And a constant-current load or a starting motor can **latch** the regulator on the fold. Integrated regulators (LM317, 7805) put sensing, limiting and thermal shutdown inside the loop.]",
      },
    ],
    formula: "$V_{out} = V_Z - V_{BE} \\quad \\cdot \\quad P_Q = (V_{in} - V_{out})\\,I \\quad \\cdot \\quad I_{lim} = \\dfrac{0{,}65\\,\\text{V}}{R_S}$",
    formulaVars: [
      {
        symbol: "$V_Z$",
        meaning: {
          fr: "Tension de la Zener de référence",
          ar: "جهد زينر المرجع",
          en: "Reference Zener voltage",
        },
        unit: "$\\text{V}$",
      },
      {
        symbol: "$I_Z$",
        meaning: {
          fr: "Courant restant dans la Zener",
          ar: "التيار المتبقّي في الزينر",
          en: "Current left in the Zener",
        },
        unit: "$\\text{mA}$",
      },
      {
        symbol: "$P_Q$",
        meaning: {
          fr: "Puissance dissipée dans le ballast",
          ar: "القدرة المبدّدة في الموازن",
          en: "Power dissipated in the pass transistor",
        },
        unit: "$\\text{W}$",
      },
      {
        symbol: "$R_S$",
        meaning: {
          fr: "Shunt de mesure du courant",
          ar: "مقاومة قياس التيار",
          en: "Current-sense resistor",
        },
        unit: "$\\Omega$",
      },
      {
        symbol: "$k$",
        meaning: {
          fr: "Rapport du diviseur de repli $R_5/(R_4 + R_5)$",
          ar: "نسبة مقسّم الانطواء $R_5/(R_4 + R_5)$",
          en: "Foldback divider ratio $R_5/(R_4 + R_5)$",
        },
        unit: "—",
      },
    ],
    examples: [
      {
        id: "series-regulator",
        pageRef: "Complément",
        title: {
          fr: "Alimentation 5 V : Zener + ballast",
          ar: "تغذية 5 V: زينر + موازن",
          en: "5 V supply: Zener + pass transistor",
        },
        summary: {
          fr: "Une Zener alimentée par $R_1 = 220\\,\\Omega$ pilote un ballast TIP31C ou TIP120 sur dissipateur de $5\\,\\text{K/W}$. Montez le courant de charge et la tension d’entrée : observez $I_Z$, $V_{out}$ et l’échauffement.",
          ar: "زينر تغذّيها $R_1 = 220\\,\\Omega$ تقود موازناً TIP31C أو TIP120 على مبدّد $5\\,\\text{K/W}$. ارفع تيار الحمل وجهد الدخل: لاحظ $I_Z$ و$V_{out}$ والتسخين.",
          en: "A Zener fed through $R_1 = 220\\,\\Omega$ drives a TIP31C or TIP120 pass transistor on a $5\\,\\text{K/W}$ heatsink. Raise the load current and input voltage: watch $I_Z$, $V_{out}$ and the heating.",
        },
        howItWorks: {
          fr: "1. **Référence.** $R_1$ fait passer $29\\,\\text{mA}$ sous $12\\,\\text{V}$ ; la Zener fixe la base à environ $5{,}6\\,\\text{V}$.\n2. **Suiveur.** L’émetteur suit la base à $V_{BE}$ près : $4{,}99\\,\\text{V}$ à $0{,}1\\,\\text{A}$, $4{,}75\\,\\text{V}$ à $0{,}95\\,\\text{A}$ avec le TIP31C.\n3. **La Zener s’affame.** À $1\\,\\text{A}$, le TIP31C prend $25\\,\\text{mA}$ de base : $I_Z$ tombe à $6\\,\\text{mA}$. Vers $1{,}25\\,\\text{A}$, elle s’éteint et $V_{out}$ chute.\n4. **Darlington.** Avec le TIP120 et une Zener de $6{,}2\\,\\text{V}$, $I_Z$ reste à $25\\,\\text{mA}$ et $V_{out}$ tient à $4{,}87\\,\\text{V}$ à $1\\,\\text{A}$.\n5. **Chaleur.** À $1\\,\\text{A}$ : $6{,}9\\,\\text{W}$ dans le ballast. Passez $V_{in}$ à $20\\,\\text{V}$ : $15\\,\\text{W}$ et $T_j \\approx 154\\,°\\text{C}$ avec le TIP31C.\n\n[Note pédagogique : à $V_{in} = 9\\,\\text{V}$ et $1\\,\\text{A}$, le TIP31C éteint déjà la Zener ($V_{out} = 3{,}9\\,\\text{V}$) ; le TIP120 régule encore à $8\\,\\text{V}$.]",
          ar: "1. **المرجع.** تمرّر $R_1$ تياراً $29\\,\\text{mA}$ تحت $12\\,\\text{V}$؛ ويثبّت الزينر القاعدة عند نحو $5.6\\,\\text{V}$.\n2. **التابع.** يتبع الباعث القاعدة بفارق $V_{BE}$: $4.99\\,\\text{V}$ عند $0.1\\,\\text{A}$ و$4.75\\,\\text{V}$ عند $0.95\\,\\text{A}$ مع TIP31C.\n3. **الزينر يجوع.** عند $1\\,\\text{A}$ يأخذ TIP31C تيار قاعدة $25\\,\\text{mA}$: فينخفض $I_Z$ إلى $6\\,\\text{mA}$. ونحو $1.25\\,\\text{A}$ ينطفئ ويهبط $V_{out}$.\n4. **دارلينغتون.** مع TIP120 وزينر $6.2\\,\\text{V}$ يبقى $I_Z$ عند $25\\,\\text{mA}$ ويصمد $V_{out}$ عند $4.87\\,\\text{V}$ تحت $1\\,\\text{A}$.\n5. **الحرارة.** عند $1\\,\\text{A}$: $6.9\\,\\text{W}$ في الموازن. ارفع $V_{in}$ إلى $20\\,\\text{V}$: $15\\,\\text{W}$ و$T_j \\approx 154\\,°\\text{C}$ مع TIP31C.\n\n[ملاحظة تربوية : عند $V_{in} = 9\\,\\text{V}$ و$1\\,\\text{A}$ يطفئ TIP31C الزينر أصلاً ($V_{out} = 3.9\\,\\text{V}$)؛ بينما يواصل TIP120 التنظيم عند $8\\,\\text{V}$.]",
          en: "1. **Reference.** $R_1$ passes $29\\,\\text{mA}$ at $12\\,\\text{V}$; the Zener holds the base at about $5.6\\,\\text{V}$.\n2. **Follower.** The emitter follows the base minus $V_{BE}$: $4.99\\,\\text{V}$ at $0.1\\,\\text{A}$, $4.75\\,\\text{V}$ at $0.95\\,\\text{A}$ with the TIP31C.\n3. **The Zener starves.** At $1\\,\\text{A}$ the TIP31C takes $25\\,\\text{mA}$ of base current: $I_Z$ drops to $6\\,\\text{mA}$. Around $1.25\\,\\text{A}$ it turns off and $V_{out}$ falls.\n4. **Darlington.** With the TIP120 and a $6.2\\,\\text{V}$ Zener, $I_Z$ stays at $25\\,\\text{mA}$ and $V_{out}$ holds $4.87\\,\\text{V}$ at $1\\,\\text{A}$.\n5. **Heat.** At $1\\,\\text{A}$: $6.9\\,\\text{W}$ in the pass transistor. Take $V_{in}$ to $20\\,\\text{V}$: $15\\,\\text{W}$ and $T_j \\approx 154\\,°\\text{C}$ with the TIP31C.\n\n[Teaching note: at $V_{in} = 9\\,\\text{V}$ and $1\\,\\text{A}$, the TIP31C already starves the Zener ($V_{out} = 3.9\\,\\text{V}$); the TIP120 still regulates at $8\\,\\text{V}$.]",
        },
        components: ["TIP31C / TIP120", "1N4734A / 1N4735A", "R1 220 Ω", "Radiateur 5 K/W"],
      },
      {
        id: "current-limit",
        pageRef: "Complément",
        title: {
          fr: "Court-circuit : limitation constante ou à repliement",
          ar: "القصر: تحديد ثابت أو بالانطواء",
          en: "Short circuit: constant or foldback limiting",
        },
        summary: {
          fr: "Le régulateur TIP120 + Zener $6{,}2\\,\\text{V}$ reçoit un shunt et un BC547. Baissez $R_L$ jusqu’au court-circuit avec les trois protections, et comparez la chaleur dans le ballast.",
          ar: "يتلقّى المنظّم TIP120 + زينر $6.2\\,\\text{V}$ مقاومة قياس وBC547. اخفض $R_L$ حتى القصر مع الحمايات الثلاث وقارن الحرارة في الموازن.",
          en: "The TIP120 + $6.2\\,\\text{V}$ Zener regulator gets a shunt and a BC547. Lower $R_L$ down to a short with all three protections, and compare the heat in the pass transistor.",
        },
        howItWorks: {
          fr: "1. **Sans protection.** À $R_L = 1\\,\\Omega$ : $4{,}4\\,\\text{A}$ et $33\\,\\text{W}$ dans le TIP120. En court-circuit, plus de $10\\,\\text{A}$ : destruction.\n2. **Constante.** Le BC547 entre en jeu à $1{,}38\\,\\text{A}$ ($R_L \\approx 3\\,\\Omega$). En court-circuit : $1{,}38\\,\\text{A}$, $15{,}7\\,\\text{W}$, $T_j \\approx 141\\,°\\text{C}$.\n3. **Repliement.** Le courant culmine à $1{,}21\\,\\text{A}$ vers $3\\,\\text{V}$, puis redescend à $0{,}75\\,\\text{A}$ en court-circuit : $8{,}4\\,\\text{W}$, $T_j \\approx 87\\,°\\text{C}$.\n4. **Le prix.** À $R_L = 10\\,\\Omega$, la sortie vaut $4{,}93\\,\\text{V}$ sans shunt, $4{,}71\\,\\text{V}$ avec $0{,}47\\,\\Omega$ et $4{,}49\\,\\text{V}$ avec $1\\,\\Omega$.\n\n[À retenir : la courbe $V_{out}(I)$ du panneau droit montre les trois caractéristiques : verticale (constante) ou repliée vers l’origine (foldback).]",
          ar: "1. **دون حماية.** عند $R_L = 1\\,\\Omega$: $4.4\\,\\text{A}$ و$33\\,\\text{W}$ في TIP120. وعند القصر أكثر من $10\\,\\text{A}$: إتلاف.\n2. **ثابتة.** يتدخّل BC547 عند $1.38\\,\\text{A}$ ($R_L \\approx 3\\,\\Omega$). وعند القصر: $1.38\\,\\text{A}$ و$15.7\\,\\text{W}$ و$T_j \\approx 141\\,°\\text{C}$.\n3. **الانطواء.** يبلغ التيار ذروته $1.21\\,\\text{A}$ نحو $3\\,\\text{V}$ ثم ينخفض إلى $0.75\\,\\text{A}$ عند القصر: $8.4\\,\\text{W}$ و$T_j \\approx 87\\,°\\text{C}$.\n4. **الثمن.** عند $R_L = 10\\,\\Omega$ يكون الخرج $4.93\\,\\text{V}$ دون مقاومة قياس، و$4.71\\,\\text{V}$ مع $0.47\\,\\Omega$، و$4.49\\,\\text{V}$ مع $1\\,\\Omega$.\n\n[للتذكّر : يُظهر منحنى $V_{out}(I)$ في اللوحة اليمنى الخصائص الثلاث: عمودية (ثابتة) أو منطوية نحو المبدأ (foldback).]",
          en: "1. **No protection.** At $R_L = 1\\,\\Omega$: $4.4\\,\\text{A}$ and $33\\,\\text{W}$ in the TIP120. Into a short, over $10\\,\\text{A}$: destruction.\n2. **Constant.** The BC547 kicks in at $1.38\\,\\text{A}$ ($R_L \\approx 3\\,\\Omega$). Into a short: $1.38\\,\\text{A}$, $15.7\\,\\text{W}$, $T_j \\approx 141\\,°\\text{C}$.\n3. **Foldback.** The current peaks at $1.21\\,\\text{A}$ around $3\\,\\text{V}$, then falls to $0.75\\,\\text{A}$ into a short: $8.4\\,\\text{W}$, $T_j \\approx 87\\,°\\text{C}$.\n4. **The price.** At $R_L = 10\\,\\Omega$, the output is $4.93\\,\\text{V}$ with no shunt, $4.71\\,\\text{V}$ with $0.47\\,\\Omega$ and $4.49\\,\\text{V}$ with $1\\,\\Omega$.\n\n[Key point : the $V_{out}(I)$ curve on the right panel shows the three characteristics: vertical (constant) or folded back towards the origin (foldback).]",
        },
        components: ["TIP120", "BC547", "R_S 0,47 / 1 Ω", "R4 330 Ω · R5 2,2 kΩ"],
      },
    ],
    prediction: {
      question: {
        fr: "La sortie d’un régulateur à limitation **constante** ($1{,}38\\,\\text{A}$, $V_{in} = 12\\,\\text{V}$) est court-circuitée. Que devient la puissance dans le ballast par rapport au fonctionnement normal ($5\\,\\text{V}$, $1\\,\\text{A}$, $7\\,\\text{W}$) ?",
        ar: "يُقصَر خرج منظّم بتحديد **ثابت** ($1.38\\,\\text{A}$ و$V_{in} = 12\\,\\text{V}$). ماذا تصبح القدرة في الموازن مقارنة بالعمل العادي ($5\\,\\text{V}$ و$1\\,\\text{A}$ و$7\\,\\text{W}$)؟",
        en: "The output of a **constant**-limit regulator ($1.38\\,\\text{A}$, $V_{in} = 12\\,\\text{V}$) is shorted. What happens to the pass-transistor power compared with normal operation ($5\\,\\text{V}$, $1\\,\\text{A}$, $7\\,\\text{W}$)?",
      },
      options: [
        {
          fr: "Elle tombe à zéro : la sortie est à $0\\,\\text{V}$",
          ar: "تنعدم: الخرج عند $0\\,\\text{V}$",
          en: "It drops to zero: the output is at $0\\,\\text{V}$",
        },
        {
          fr: "Elle reste vers $7\\,\\text{W}$ : le courant est limité",
          ar: "تبقى نحو $7\\,\\text{W}$: التيار محدود",
          en: "It stays around $7\\,\\text{W}$: the current is limited",
        },
        {
          fr: "Elle double environ : tout $V_{in}$ tombe dans le ballast",
          ar: "تتضاعف تقريباً: كلّ $V_{in}$ يسقط في الموازن",
          en: "It roughly doubles: all of $V_{in}$ drops across the pass transistor",
        },
      ],
      correctIndex: 2,
      explanation: {
        fr: "**Réponse : elle double environ.** $P_Q = (V_{in} - V_{out}) \\cdot I$ : en court-circuit, $V_{out} = 0$ et $I = I_{lim}$, d’où $\\approx 12 \\times 1{,}38 - $ la chute du shunt $= 15{,}7\\,\\text{W}$.\n\nC’est pourquoi on préfère la limitation **à repliement**, qui réduit le courant de court-circuit ($8{,}4\\,\\text{W}$ dans l’exemple).",
        ar: "**الجواب: تتضاعف تقريباً.** $P_Q = (V_{in} - V_{out}) \\cdot I$: عند القصر $V_{out} = 0$ و$I = I_{lim}$، ومنه $\\approx 12 \\times 1.38$ ناقص هبوط مقاومة القياس $= 15.7\\,\\text{W}$.\n\nلذلك نفضّل التحديد **بالانطواء** الذي يقلّص تيار القصر ($8.4\\,\\text{W}$ في المثال).",
        en: "**Answer: it roughly doubles.** $P_Q = (V_{in} - V_{out}) \\cdot I$: into a short, $V_{out} = 0$ and $I = I_{lim}$, giving $\\approx 12 \\times 1.38$ minus the shunt drop $= 15.7\\,\\text{W}$.\n\nThat is why **foldback** limiting is preferred: it reduces the short-circuit current ($8.4\\,\\text{W}$ in the example).",
      },
    },
    teacherNote: {
      fr: "**Hors livre : chapitre de complément.** Faites d’abord trouver le courant où la Zener s’éteint avec le TIP31C, puis vérifier la formule de $R_1$. Dans 12B, faites tracer à la main $I_{lim}(V_{out})$ pour le repliement et comparer à la courbe affichée.\n\nModèle : Zener $V_Z = V_{Z0} + 7\\,\\Omega \\cdot I_Z$, $\\beta$ fixe (40 ou 1000), $V_{BE2} = 0{,}65\\,\\text{V}$, dissipateur de $5\\,\\text{K/W}$ plus $0{,}5\\,\\text{K/W}$ d’isolant. Pas de régulation par boucle à amplificateur (LM317 et 7805 la contiennent).",
      ar: "**خارج الكتاب: فصل تكميلي.** اطلب أوّلاً إيجاد التيار الذي ينطفئ عنده الزينر مع TIP31C ثم التحقّق من صيغة $R_1$. وفي 12B اطلب رسم $I_{lim}(V_{out})$ يدوياً للانطواء ومقارنته بالمنحنى المعروض.\n\nالنموذج: زينر $V_Z = V_{Z0} + 7\\,\\Omega \\cdot I_Z$، و$\\beta$ ثابت (40 أو 1000)، و$V_{BE2} = 0.65\\,\\text{V}$، ومبدّد $5\\,\\text{K/W}$ مع $0.5\\,\\text{K/W}$ للعازل. دون حلقة تنظيم بمضخّم (يحتويها LM317 و7805).",
      en: "**Beyond the book: a supplementary chapter.** First have students find the current at which the Zener turns off with the TIP31C, then check the $R_1$ formula. In 12B, have them sketch $I_{lim}(V_{out})$ for foldback by hand and compare with the displayed curve.\n\nModel: Zener $V_Z = V_{Z0} + 7\\,\\Omega \\cdot I_Z$, fixed $\\beta$ (40 or 1000), $V_{BE2} = 0.65\\,\\text{V}$, $5\\,\\text{K/W}$ heatsink plus $0.5\\,\\text{K/W}$ insulator. No op-amp regulation loop (the LM317 and 7805 have one).",
    },
  },
  {
    id: 13,
    slug: "bjt-thermal-soa",
    pageRef: "Complément",
    title: {
      fr: "13. Emballement thermique, mise en parallèle et SOA",
      ar: "١٣. الانفلات الحراري والتوصيل على التوازي وSOA",
      en: "13. Thermal Runaway, Paralleling and SOA",
    },
    subtitle: {
      fr: "Un transistor bipolaire qui chauffe conduit **davantage** : comment éviter qu’il s’emballe, partager le courant entre plusieurs boîtiers et respecter le second claquage.",
      ar: "الترانزستور ثنائي القطب الذي يسخن يوصل **أكثر**: كيف نمنع انفلاته ونقسم التيار بين عدّة أغلفة ونحترم الانهيار الثانوي.",
      en: "A bipolar transistor that heats up conducts **more**: how to stop it running away, share current between several packages and respect second breakdown.",
    },
    analogyTitle: {
      fr: "Le coureur qui accélère quand il a chaud",
      ar: "العدّاء الذي يسرع حين يسخن",
      en: "The Runner Who Speeds Up When Hot",
    },
    analogyText: {
      fr: "Imaginez deux coureurs reliés par une corde qui doivent tirer une charge ensemble. Le premier est un peu plus fort : il tire davantage, s’échauffe… et, chose étrange, **plus il a chaud, plus il tire**. Bientôt il fait tout le travail et s’effondre.\n\nLa **résistance de ballast** est un élastique entre chaque coureur et la charge : plus l’un tire, plus son élastique s’étire et le retient. Les efforts s’égalisent.",
      ar: "تخيّل عدّاءين مربوطين بحبل يجرّان حمولة معاً. الأوّل أقوى قليلاً: يجرّ أكثر ويسخن… والغريب أنّه **كلّما سخن جرّ أكثر**. وسرعان ما يقوم بكلّ العمل وينهار.\n\n**مقاومة الموازنة** شريط مطّاطي بين كلّ عدّاء والحمولة: كلّما جرّ أحدهما أكثر تمدّد شريطه وكبحه. فتتساوى الجهود.",
      en: "Picture two runners tied by a rope, pulling a load together. The first is a little stronger: he pulls more, warms up… and, oddly, **the hotter he gets, the harder he pulls**. Soon he does all the work and collapses.\n\nThe **ballast resistor** is an elastic between each runner and the load: the harder one pulls, the more his elastic stretches and holds him back. The efforts even out.",
    },
    theory: [
      {
        fr: "## $V_{BE}$ baisse quand la puce chauffe\nÀ courant constant, $V_{BE}$ diminue d’environ $2{,}2\\,\\text{mV/°C}$. Dit autrement, à $V_{BE}$ **imposé**, le courant augmente avec la température :\n$$I_C \\propto \\exp\\left(\\dfrac{V_{BE} + 2{,}2\\,\\text{mV} \\cdot \\Delta T}{V_T}\\right)$$\n\nUne hausse de $8\\,°\\text{C}$ suffit à **doubler** $I_C$ ($V_T \\ln 2 / 2{,}2\\,\\text{mV} \\approx 8\\,°\\text{C}$).\n\nDans un étage **linéaire** (push-pull, régulateur, charge électronique), cela forme une boucle : plus de courant → plus de puissance → plus chaud → encore plus de courant. Si le gain de cette boucle dépasse 1, c’est l’**emballement thermique**.\n\n[À retenir : un MOSFET en commutation fait l’inverse (son $R_{DS(on)}$ augmente avec $T$, chapitre 10 MOSFET). C’est la différence clé entre les deux familles en puissance.]",
        ar: "## ينخفض $V_{BE}$ حين تسخن الرقاقة\nعند تيار ثابت ينخفض $V_{BE}$ بنحو $2.2\\,\\text{mV/°C}$. وبعبارة أخرى، عند $V_{BE}$ **مفروض** يزداد التيار مع الحرارة:\n$$I_C \\propto \\exp\\left(\\dfrac{V_{BE} + 2.2\\,\\text{mV} \\cdot \\Delta T}{V_T}\\right)$$\n\nيكفي ارتفاع $8\\,°\\text{C}$ لـ **مضاعفة** $I_C$ ($V_T \\ln 2 / 2.2\\,\\text{mV} \\approx 8\\,°\\text{C}$).\n\nفي مرحلة **خطّية** (دفع وسحب، منظّم، حمل إلكتروني) يشكّل ذلك حلقة: تيار أكثر ← قدرة أكثر ← حرارة أكثر ← تيار أكثر بعد. وإذا تجاوز كسب هذه الحلقة 1 حدث **الانفلات الحراري**.\n\n[للتذكّر : يفعل MOSFET في التبديل العكس (تزداد $R_{DS(on)}$ مع $T$، الفصل 10 من مسار MOSFET). وهذا هو الفرق الجوهري بين العائلتين في القدرة.]",
        en: "## $V_{BE}$ drops as the die heats up\nAt constant current, $V_{BE}$ falls by about $2.2\\,\\text{mV/°C}$. Put another way, at a **fixed** $V_{BE}$ the current rises with temperature:\n$$I_C \\propto \\exp\\left(\\dfrac{V_{BE} + 2.2\\,\\text{mV} \\cdot \\Delta T}{V_T}\\right)$$\n\nA rise of $8\\,°\\text{C}$ is enough to **double** $I_C$ ($V_T \\ln 2 / 2.2\\,\\text{mV} \\approx 8\\,°\\text{C}$).\n\nIn a **linear** stage (push-pull, regulator, electronic load) this forms a loop: more current → more power → hotter → even more current. If the loop gain exceeds 1, that is **thermal runaway**.\n\n[Key point : a switching MOSFET does the opposite (its $R_{DS(on)}$ rises with $T$, MOSFET chapter 10). That is the key difference between the two families in power work.]",
      },
      {
        fr: "## Mettre des bipolaires en parallèle : le ballast\nDeux transistors à bases reliées reçoivent le même $V_{BE}$. Un écart de fabrication de $18\\,\\text{mV}$ suffit déjà à **doubler** le rapport des courants ; ensuite, le plus chargé chauffe et prend encore plus.\n\nLe remède : une **résistance d’émetteur** $R_E$ par transistor. Si l’un prend plus de courant, $R_E \\cdot I$ augmente et réduit son $V_{BE}$ effectif :\n$$V_B = V_{BE,k} + I_k R_E$$\n\nRègle pratique : choisir $R_E \\cdot I \\approx 0{,}2$ à $0{,}5\\,\\text{V}$ au courant nominal, soit bien plus que les écarts de $V_{BE}$ à compenser.\n\n[Exemple : 2 TIP41C, $3\\,\\text{A}$ sous $12\\,\\text{V}$, $\\Delta V_{BE} = 20\\,\\text{mV}$. Sans ballast : $2{,}64$ / $0{,}36\\,\\text{A}$, $T_j = 156$ / $89\\,°\\text{C}$. Avec $0{,}22\\,\\Omega$ : $1{,}54$ / $1{,}46\\,\\text{A}$. À $4\\,\\text{A}$ sans ballast : emballement.]",
        ar: "## وصل ثنائيات القطب على التوازي: الموازنة\nيتلقّى ترانزستوران قاعدتاهما موصولتان الـ $V_{BE}$ نفسه. ويكفي فرق تصنيع قدره $18\\,\\text{mV}$ لـ **مضاعفة** نسبة التيارين؛ ثم يسخن الأكثر حملاً ويأخذ أكثر بعد.\n\nالعلاج: **مقاومة باعث** $R_E$ لكلّ ترانزستور. فإذا أخذ أحدهما تياراً أكبر ارتفع $R_E \\cdot I$ وقلّص $V_{BE}$ الفعلي له:\n$$V_B = V_{BE,k} + I_k R_E$$\n\nقاعدة عملية: اختر $R_E \\cdot I \\approx 0.2$ إلى $0.5\\,\\text{V}$ عند التيار الاسمي، أي أكبر بكثير من فروق $V_{BE}$ المراد تعويضها.\n\n[مثال : ترانزستوران TIP41C و$3\\,\\text{A}$ تحت $12\\,\\text{V}$ و$\\Delta V_{BE} = 20\\,\\text{mV}$. دون موازنة: $2.64$ / $0.36\\,\\text{A}$ و$T_j = 156$ / $89\\,°\\text{C}$. ومع $0.22\\,\\Omega$: $1.54$ / $1.46\\,\\text{A}$. وعند $4\\,\\text{A}$ دون موازنة: انفلات.]",
        en: "## Paralleling bipolars: the ballast\nTwo transistors with tied bases see the same $V_{BE}$. A manufacturing spread of $18\\,\\text{mV}$ is already enough to **double** the current ratio; then the more loaded one heats up and takes even more.\n\nThe cure: one **emitter resistor** $R_E$ per transistor. If one takes more current, $R_E \\cdot I$ rises and reduces its effective $V_{BE}$:\n$$V_B = V_{BE,k} + I_k R_E$$\n\nRule of thumb: choose $R_E \\cdot I \\approx 0.2$ to $0.5\\,\\text{V}$ at rated current, well above the $V_{BE}$ spreads to absorb.\n\n[Example : 2 TIP41Cs, $3\\,\\text{A}$ at $12\\,\\text{V}$, $\\Delta V_{BE} = 20\\,\\text{mV}$. No ballast: $2.64$ / $0.36\\,\\text{A}$, $T_j = 156$ / $89\\,°\\text{C}$. With $0.22\\,\\Omega$: $1.54$ / $1.46\\,\\text{A}$. At $4\\,\\text{A}$ with no ballast: runaway.]",
      },
      {
        fr: "## Stabiliser la polarisation d’un push-pull\nLe push-pull classe AB du chapitre 11 est polarisé par deux diodes. Si les transistors de sortie chauffent et pas les diodes, le courant de repos grimpe.\n\nLes amplificateurs réels utilisent un **multiplicateur de $V_{BE}$** : un petit NPN avec un pont $R_1$/$R_2$ entre base et collecteur.\n$$V_{polar} = V_{BE}\\left(1 + \\dfrac{R_1}{R_2}\\right)$$\n\n- On règle $R_1$ (ajustable) pour obtenir le courant de repos voulu.\n- On **colle** ce transistor sur le dissipateur : sa tension baisse de $2{,}2\\,\\text{mV/°C} \\times (1 + R_1/R_2)$, au même rythme que les $V_{BE}$ des transistors de sortie.\n\n[À retenir : ajoutez toujours des résistances d’émetteur de $0{,}22$ à $0{,}47\\,\\Omega$ aux transistors de sortie, même avec une bonne compensation.]",
        ar: "## تثبيت استقطاب الدفع والسحب\nيُستقطب الدفع والسحب من الصنف AB في الفصل 11 بثنائيين. فإذا سخنت ترانزستورات الخرج دون الثنائيين ارتفع تيار الراحة.\n\nتستعمل المضخّمات الحقيقية **مضاعِف $V_{BE}$**: NPN صغير مع مقسّم $R_1$/$R_2$ بين القاعدة والمجمّع.\n$$V_{polar} = V_{BE}\\left(1 + \\dfrac{R_1}{R_2}\\right)$$\n\n- نضبط $R_1$ (قابلة للتعديل) للحصول على تيار الراحة المطلوب.\n- و**نلصق** هذا الترانزستور بالمبدّد: ينخفض جهده بـ $2.2\\,\\text{mV/°C} \\times (1 + R_1/R_2)$، بالوتيرة نفسها لـ $V_{BE}$ ترانزستورات الخرج.\n\n[للتذكّر : أضف دائماً مقاومات باعث من $0.22$ إلى $0.47\\,\\Omega$ لترانزستورات الخرج، حتى مع تعويض جيّد.]",
        en: "## Stabilising push-pull bias\nChapter 11’s class-AB push-pull is biased by two diodes. If the output transistors heat up but the diodes do not, the idle current climbs.\n\nReal amplifiers use a **$V_{BE}$ multiplier**: a small NPN with an $R_1$/$R_2$ divider between base and collector.\n$$V_{bias} = V_{BE}\\left(1 + \\dfrac{R_1}{R_2}\\right)$$\n\n- $R_1$ (a trimmer) is adjusted for the desired idle current.\n- This transistor is **glued** to the heatsink: its voltage drops by $2.2\\,\\text{mV/°C} \\times (1 + R_1/R_2)$, at the same rate as the output transistors’ $V_{BE}$.\n\n[Key point : always add $0.22$ to $0.47\\,\\Omega$ emitter resistors to the output transistors, even with good compensation.]",
      },
      {
        fr: "## La SOA d’un bipolaire : le second claquage\nComme pour le MOSFET, la SOA en continu est bornée par $I_{C,max}$ ($6\\,\\text{A}$ pour le TIP41C), la puissance $P_D$ ($65\\,\\text{W}$ à boîtier $25\\,°\\text{C}$) et $V_{CEO}$ ($100\\,\\text{V}$).\n\nMais à **tension élevée**, le courant se concentre en points chauds dans la puce : c’est le **second claquage**. Au-delà d’environ $30\\,\\text{V}$, la limite descend **plus vite** que l’hyperbole de puissance (ici $I \\propto 1/V^2$).\n\nPuis la chaîne thermique s’applique comme au chapitre 10 MOSFET :\n$$T_j = 25 + P\\,(R_{θJC} + R_{θCS} + R_{θSA})$$\n\n[Exemple : $24\\,\\text{V} \\times 1{,}5\\,\\text{A}$ et $60\\,\\text{V} \\times 0{,}6\\,\\text{A}$ font tous deux $36\\,\\text{W}$. Le premier point est dans la SOA ; le second est **hors SOA** (second claquage : $0{,}54\\,\\text{A}$ max à $60\\,\\text{V}$), bien que $36\\,\\text{W} < 65\\,\\text{W}$.]\n\n[À retenir : en régime linéaire à haute tension, on préfère plusieurs transistors avec ballast, ou des MOSFET spécifiés « linear mode ».]",
        ar: "## SOA ثنائي القطب: الانهيار الثانوي\nكما في MOSFET، تُحدّ SOA المستمرّة بـ $I_{C,max}$ ($6\\,\\text{A}$ لـ TIP41C) والقدرة $P_D$ ($65\\,\\text{W}$ مع غلاف عند $25\\,°\\text{C}$) و$V_{CEO}$ ($100\\,\\text{V}$).\n\nلكن عند **جهد مرتفع** يتركّز التيار في نقاط ساخنة داخل الرقاقة: هذا هو **الانهيار الثانوي**. فوق نحو $30\\,\\text{V}$ ينخفض الحدّ **أسرع** من قطع القدرة الزائد (هنا $I \\propto 1/V^2$).\n\nثم تنطبق السلسلة الحرارية كما في الفصل 10 من مسار MOSFET:\n$$T_j = 25 + P\\,(R_{θJC} + R_{θCS} + R_{θSA})$$\n\n[مثال : $24\\,\\text{V} \\times 1.5\\,\\text{A}$ و$60\\,\\text{V} \\times 0.6\\,\\text{A}$ يعطيان كلاهما $36\\,\\text{W}$. النقطة الأولى داخل SOA؛ والثانية **خارجها** (الانهيار الثانوي: $0.54\\,\\text{A}$ كحدّ أقصى عند $60\\,\\text{V}$)، رغم أنّ $36\\,\\text{W} < 65\\,\\text{W}$.]\n\n[للتذكّر : في النظام الخطّي بجهد عالٍ نفضّل عدّة ترانزستورات مع موازنة، أو MOSFET مخصّصة لـ «linear mode».]",
        en: "## A bipolar’s SOA: second breakdown\nAs for the MOSFET, the DC SOA is bounded by $I_{C,max}$ ($6\\,\\text{A}$ for the TIP41C), the power $P_D$ ($65\\,\\text{W}$ with the case at $25\\,°\\text{C}$) and $V_{CEO}$ ($100\\,\\text{V}$).\n\nBut at **high voltage**, current crowds into hot spots in the die: this is **second breakdown**. Above about $30\\,\\text{V}$, the limit falls **faster** than the power hyperbola (here $I \\propto 1/V^2$).\n\nThen the thermal chain applies as in MOSFET chapter 10:\n$$T_j = 25 + P\\,(R_{θJC} + R_{θCS} + R_{θSA})$$\n\n[Example : $24\\,\\text{V} \\times 1.5\\,\\text{A}$ and $60\\,\\text{V} \\times 0.6\\,\\text{A}$ are both $36\\,\\text{W}$. The first point is inside the SOA; the second is **outside** (second breakdown: $0.54\\,\\text{A}$ max at $60\\,\\text{V}$), even though $36\\,\\text{W} < 65\\,\\text{W}$.]\n\n[Key point : for high-voltage linear work, use several ballasted transistors, or MOSFETs rated for « linear mode ».]",
      },
    ],
    formula: "$\\Delta V_{BE} \\approx -2{,}2\\,\\text{mV/°C} \\quad \\cdot \\quad V_B = V_{BE,k} + I_k R_E \\quad \\cdot \\quad T_j = 25 + P\\,R_{θ}$",
    formulaVars: [
      {
        symbol: "$R_E$",
        meaning: {
          fr: "Résistance de ballast d’émetteur",
          ar: "مقاومة موازنة الباعث",
          en: "Emitter ballast resistor",
        },
        unit: "$\\Omega$",
      },
      {
        symbol: "$\\Delta V_{BE}$",
        meaning: {
          fr: "Écart ou dérive de $V_{BE}$",
          ar: "فرق $V_{BE}$ أو انجرافه",
          en: "$V_{BE}$ spread or drift",
        },
        unit: "$\\text{mV}$",
      },
      {
        symbol: "$R_{θ}$",
        meaning: {
          fr: "Résistance thermique jonction → air",
          ar: "المقاومة الحرارية وصلة ← هواء",
          en: "Junction-to-air thermal resistance",
        },
        unit: "$\\text{K/W}$",
      },
      {
        symbol: "$V_T$",
        meaning: {
          fr: "Tension thermique ($\\approx 25{,}9\\,\\text{mV}$ à $25\\,°\\text{C}$)",
          ar: "الجهد الحراري ($\\approx 25.9\\,\\text{mV}$ عند $25\\,°\\text{C}$)",
          en: "Thermal voltage ($\\approx 25.9\\,\\text{mV}$ at $25\\,°\\text{C}$)",
        },
        unit: "$\\text{mV}$",
      },
    ],
    examples: [
      {
        id: "bjt-parallel",
        pageRef: "Complément",
        title: {
          fr: "Deux TIP41C en parallèle : avec ou sans ballast",
          ar: "TIP41C اثنان على التوازي: مع موازنة أو دونها",
          en: "Two TIP41Cs in parallel: with or without ballast",
        },
        summary: {
          fr: "Deux TIP41C sur un dissipateur commun se partagent $3\\,\\text{A}$ sous $12\\,\\text{V}$ ($36\\,\\text{W}$). Q1 a un $V_{BE}$ plus bas de $20\\,\\text{mV}$. Essayez les résistances d’émetteur et montez le courant.",
          ar: "ترانزستوران TIP41C على مبدّد مشترك يتقاسمان $3\\,\\text{A}$ تحت $12\\,\\text{V}$ ($36\\,\\text{W}$). لـ Q1 جهد $V_{BE}$ أدنى بـ $20\\,\\text{mV}$. جرّب مقاومات الباعث وارفع التيار.",
          en: "Two TIP41Cs on a shared heatsink split $3\\,\\text{A}$ at $12\\,\\text{V}$ ($36\\,\\text{W}$). Q1 has a $V_{BE}$ $20\\,\\text{mV}$ lower. Try the emitter resistors and raise the current.",
        },
        howItWorks: {
          fr: "1. **À froid.** Sans ballast, $20\\,\\text{mV}$ d’écart donnent déjà $1{,}65$ / $1{,}35\\,\\text{A}$.\n2. **À chaud.** Q1 chauffe davantage, son $V_{BE}$ baisse encore : l’équilibre s’établit à $2{,}64$ / $0{,}36\\,\\text{A}$, avec $T_j = 156\\,°\\text{C}$ contre $89\\,°\\text{C}$.\n3. **Emballement.** Montez à $4\\,\\text{A}$ : Q1 prend $3{,}7\\,\\text{A}$ et dépasse $200\\,°\\text{C}$.\n4. **Ballast.** Avec $0{,}1\\,\\Omega$ : $1{,}60$ / $1{,}40\\,\\text{A}$ ; avec $0{,}22\\,\\Omega$ : $1{,}54$ / $1{,}46\\,\\text{A}$, et les deux jonctions restent vers $120\\,°\\text{C}$.\n\n[Note pédagogique : le panneau droit donne la part de Q1 pour chaque $R_E$. Avec $\\Delta V_{BE} = 0$, le partage est parfait même sans ballast, mais personne ne trie ses transistors à $1\\,\\text{mV}$ près.]",
          ar: "1. **بارداً.** دون موازنة يعطي فرق $20\\,\\text{mV}$ أصلاً $1.65$ / $1.35\\,\\text{A}$.\n2. **ساخناً.** يسخن Q1 أكثر فينخفض $V_{BE}$ له أكثر: يستقرّ التوازن عند $2.64$ / $0.36\\,\\text{A}$ مع $T_j = 156\\,°\\text{C}$ مقابل $89\\,°\\text{C}$.\n3. **الانفلات.** ارفع إلى $4\\,\\text{A}$: يأخذ Q1 $3.7\\,\\text{A}$ ويتجاوز $200\\,°\\text{C}$.\n4. **الموازنة.** مع $0.1\\,\\Omega$: $1.60$ / $1.40\\,\\text{A}$؛ ومع $0.22\\,\\Omega$: $1.54$ / $1.46\\,\\text{A}$، وتبقى الوصلتان نحو $120\\,°\\text{C}$.\n\n[ملاحظة تربوية : تعطي اللوحة اليمنى حصّة Q1 لكلّ $R_E$. مع $\\Delta V_{BE} = 0$ يكون التقاسم مثالياً حتى دون موازنة، لكن لا أحد يفرز ترانزستوراته بدقّة $1\\,\\text{mV}$.]",
          en: "1. **Cold.** Without ballast, a $20\\,\\text{mV}$ spread already gives $1.65$ / $1.35\\,\\text{A}$.\n2. **Hot.** Q1 heats up more, its $V_{BE}$ drops further: equilibrium settles at $2.64$ / $0.36\\,\\text{A}$, with $T_j = 156\\,°\\text{C}$ versus $89\\,°\\text{C}$.\n3. **Runaway.** Go up to $4\\,\\text{A}$: Q1 takes $3.7\\,\\text{A}$ and exceeds $200\\,°\\text{C}$.\n4. **Ballast.** With $0.1\\,\\Omega$: $1.60$ / $1.40\\,\\text{A}$; with $0.22\\,\\Omega$: $1.54$ / $1.46\\,\\text{A}$, and both junctions stay around $120\\,°\\text{C}$.\n\n[Teaching note: the right panel gives Q1’s share for each $R_E$. With $\\Delta V_{BE} = 0$ the split is perfect even without ballast, but nobody sorts transistors to within $1\\,\\text{mV}$.]",
        },
        components: ["2×TIP41C", "R_E 0,1–0,47 Ω", "Radiateur commun", "Commande de base"],
      },
      {
        id: "bjt-soa",
        pageRef: "Complément",
        title: {
          fr: "SOA bipolaire : la même puissance, deux verdicts",
          ar: "SOA ثنائي القطب: القدرة نفسها وحكمان",
          en: "Bipolar SOA: same power, two verdicts",
        },
        summary: {
          fr: "Un TIP41C en régime linéaire. Placez le point $(V_{CE}, I_C)$ sur la SOA, puis comparez $24\\,\\text{V} \\times 1{,}5\\,\\text{A}$ et $60\\,\\text{V} \\times 0{,}6\\,\\text{A}$ : même puissance, pas le même sort.",
          ar: "TIP41C في النظام الخطّي. ضع النقطة $(V_{CE}, I_C)$ على SOA ثم قارن $24\\,\\text{V} \\times 1.5\\,\\text{A}$ و$60\\,\\text{V} \\times 0.6\\,\\text{A}$: القدرة نفسها والمصير مختلف.",
          en: "A TIP41C in linear mode. Place the $(V_{CE}, I_C)$ point on the SOA, then compare $24\\,\\text{V} \\times 1.5\\,\\text{A}$ and $60\\,\\text{V} \\times 0.6\\,\\text{A}$: same power, different fate.",
        },
        howItWorks: {
          fr: "1. **Point de départ.** $40\\,\\text{V} \\times 0{,}8\\,\\text{A} = 32\\,\\text{W}$ sur un dissipateur de $1\\,\\text{K/W}$ : dans la SOA, $T_j \\approx 134\\,°\\text{C}$.\n2. **Basse tension.** $24\\,\\text{V} \\times 1{,}5\\,\\text{A} = 36\\,\\text{W}$ : toujours dans la SOA, $T_j \\approx 148\\,°\\text{C}$.\n3. **Haute tension.** $60\\,\\text{V} \\times 0{,}6\\,\\text{A} = 36\\,\\text{W}$ : **hors SOA**. À $60\\,\\text{V}$, le second claquage limite $I_C$ à $0{,}54\\,\\text{A}$.\n4. **Dissipateur.** Pour garder $T_j \\leq 125\\,°\\text{C}$ à $32\\,\\text{W}$, il faut $R_{θSA} \\leq 0{,}71\\,\\text{K/W}$. Boîtier nu : limite thermique immédiate.\n\n[À retenir : la ligne pointillée bleue prolonge l’hyperbole de $65\\,\\text{W}$ ; l’écart avec le contour est la zone interdite par le second claquage.]",
          ar: "1. **نقطة البداية.** $40\\,\\text{V} \\times 0.8\\,\\text{A} = 32\\,\\text{W}$ على مبدّد $1\\,\\text{K/W}$: داخل SOA و$T_j \\approx 134\\,°\\text{C}$.\n2. **جهد منخفض.** $24\\,\\text{V} \\times 1.5\\,\\text{A} = 36\\,\\text{W}$: ما يزال داخل SOA و$T_j \\approx 148\\,°\\text{C}$.\n3. **جهد مرتفع.** $60\\,\\text{V} \\times 0.6\\,\\text{A} = 36\\,\\text{W}$: **خارج SOA**. عند $60\\,\\text{V}$ يحدّ الانهيار الثانوي $I_C$ بـ $0.54\\,\\text{A}$.\n4. **المبدّد.** لإبقاء $T_j \\leq 125\\,°\\text{C}$ عند $32\\,\\text{W}$ يلزم $R_{θSA} \\leq 0.71\\,\\text{K/W}$. والغلاف العاري: حدّ حراري فوري.\n\n[للتذكّر : يمدّد الخطّ الأزرق المنقّط قطع $65\\,\\text{W}$ الزائد؛ والفرق بينه وبين الحدود هو المنطقة التي يمنعها الانهيار الثانوي.]",
          en: "1. **Starting point.** $40\\,\\text{V} \\times 0.8\\,\\text{A} = 32\\,\\text{W}$ on a $1\\,\\text{K/W}$ heatsink: inside the SOA, $T_j \\approx 134\\,°\\text{C}$.\n2. **Low voltage.** $24\\,\\text{V} \\times 1.5\\,\\text{A} = 36\\,\\text{W}$: still inside the SOA, $T_j \\approx 148\\,°\\text{C}$.\n3. **High voltage.** $60\\,\\text{V} \\times 0.6\\,\\text{A} = 36\\,\\text{W}$: **outside the SOA**. At $60\\,\\text{V}$, second breakdown limits $I_C$ to $0.54\\,\\text{A}$.\n4. **Heatsink.** To keep $T_j \\leq 125\\,°\\text{C}$ at $32\\,\\text{W}$, you need $R_{θSA} \\leq 0.71\\,\\text{K/W}$. Bare package: immediate thermal limit.\n\n[Key point : the dotted blue line extends the $65\\,\\text{W}$ hyperbola; the gap to the outline is the area ruled out by second breakdown.]",
        },
        components: ["TIP41C", "Radiateur 0,3–10 K/W", "Shunt 0,1 Ω", "Commande de base"],
      },
    ],
    prediction: {
      question: {
        fr: "Deux TIP41C ont leurs bases reliées, **sans** résistance d’émetteur. Q1 chauffe un peu plus que Q2. Que se passe-t-il ensuite ?",
        ar: "ترانزستوران TIP41C قاعدتاهما موصولتان **دون** مقاومة باعث. يسخن Q1 أكثر قليلاً من Q2. ماذا يحدث بعد ذلك؟",
        en: "Two TIP41Cs have their bases tied, **without** emitter resistors. Q1 runs slightly hotter than Q2. What happens next?",
      },
      options: [
        {
          fr: "Q1 conduit moins et le partage s’équilibre de lui-même",
          ar: "يوصل Q1 أقلّ ويتوازن التقاسم تلقائياً",
          en: "Q1 conducts less and the sharing balances itself",
        },
        {
          fr: "Q1 conduit davantage, chauffe encore plus : le déséquilibre s’aggrave",
          ar: "يوصل Q1 أكثر ويسخن أكثر: يتفاقم عدم التوازن",
          en: "Q1 conducts more, heats up further: the imbalance grows",
        },
        {
          fr: "Rien : la température n’influence pas un bipolaire",
          ar: "لا شيء: الحرارة لا تؤثّر في ثنائي القطب",
          en: "Nothing: temperature does not affect a bipolar",
        },
      ],
      correctIndex: 1,
      explanation: {
        fr: "**Réponse : le déséquilibre s’aggrave.** À $V_{BE}$ commun, $I_C$ double tous les $8\\,°\\text{C}$ environ : le plus chaud prend plus de courant, donc plus de puissance, donc chauffe encore.\n\nC’est l’inverse d’un MOSFET en commutation. Les résistances d’émetteur ($0{,}1$ à $0{,}47\\,\\Omega$) cassent cette boucle.",
        ar: "**الجواب: يتفاقم عدم التوازن.** عند $V_{BE}$ مشترك يتضاعف $I_C$ كلّ $8\\,°\\text{C}$ تقريباً: يأخذ الأسخن تياراً أكبر فقدرة أكبر فيسخن أكثر.\n\nوهذا عكس MOSFET في التبديل. وتكسر مقاومات الباعث ($0.1$ إلى $0.47\\,\\Omega$) هذه الحلقة.",
        en: "**Answer: the imbalance grows.** At a common $V_{BE}$, $I_C$ doubles roughly every $8\\,°\\text{C}$: the hotter device takes more current, so more power, so it heats further.\n\nIt is the opposite of a switching MOSFET. Emitter resistors ($0.1$ to $0.47\\,\\Omega$) break this loop.",
      },
    },
    teacherNote: {
      fr: "**Hors livre : chapitre de complément.** Mettez ce chapitre en regard du chapitre 10 MOSFET : même problème (partager le courant, rester dans la SOA), réponses opposées.\n\nModèle : $I_C = 1\\,\\text{A} \\cdot e^{(V_{BE} - 0{,}7)/V_T}$ à $25\\,°\\text{C}$, $-2{,}2\\,\\text{mV/°C}$, résistance interne d’émetteur $0{,}05\\,\\Omega$, $R_{θJC} = 1{,}92$ et $R_{θCS} = 0{,}5\\,\\text{K/W}$. La SOA est **idéalisée** (second claquage en $1/V^2$ au-delà de $30\\,\\text{V}$) : lire la vraie courbe sur la fiche du composant utilisé.",
      ar: "**خارج الكتاب: فصل تكميلي.** ضع هذا الفصل في مقابل الفصل 10 من مسار MOSFET: المشكلة نفسها (تقاسم التيار والبقاء داخل SOA) والإجابات متعاكسة.\n\nالنموذج: $I_C = 1\\,\\text{A} \\cdot e^{(V_{BE} - 0.7)/V_T}$ عند $25\\,°\\text{C}$، و$-2.2\\,\\text{mV/°C}$، ومقاومة باعث داخلية $0.05\\,\\Omega$، و$R_{θJC} = 1.92$ و$R_{θCS} = 0.5\\,\\text{K/W}$. منطقة SOA **مثالية** (انهيار ثانوي بـ $1/V^2$ فوق $30\\,\\text{V}$): اقرأ المنحنى الحقيقي في ورقة بيانات المكوّن المستعمل.",
      en: "**Beyond the book: a supplementary chapter.** Set this chapter against MOSFET chapter 10: same problem (share current, stay inside the SOA), opposite answers.\n\nModel: $I_C = 1\\,\\text{A} \\cdot e^{(V_{BE} - 0.7)/V_T}$ at $25\\,°\\text{C}$, $-2.2\\,\\text{mV/°C}$, $0.05\\,\\Omega$ internal emitter resistance, $R_{θJC} = 1.92$ and $R_{θCS} = 0.5\\,\\text{K/W}$. The SOA is **idealised** (second breakdown as $1/V^2$ above $30\\,\\text{V}$): read the real curve from the datasheet of the part you use.",
    },
  },
];
