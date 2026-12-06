import { ChapterDef } from '../types';

export const MOSFET_CHAPTERS: ChapterDef[] = [
  {
    id: 1,
    slug: 'mosfet-gate-field',
    pageRef: 'Module 1 · 2N7000 / SiO₂',
    title: {
      fr: '1. Comment un champ électrique ouvre le canal sans courant ?',
      ar: '١. كيف يفتح المجال الكهربائي القناة دون تيار بوابة؟',
      en: '1. How Does an Electric Field Open the Channel With Zero Gate Current?',
    },
    subtitle: {
      fr: 'La grille isolée (SiO₂) commande le drain par tension, pas par courant',
      ar: 'البوابة المعزولة (SiO₂) تتحكّم في المصرف بالجهد لا بالتيار',
      en: 'The insulated oxide gate (SiO₂) controls drain current with voltage, not current',
    },
    analogyTitle: {
      fr: 'Analogie : la membrane élastique étanche (I_G = 0)',
      ar: 'التشبيه: الغشاء المرن المحكم الإغلاق (I_G = 0)',
      en: 'Analogy: The Sealed Elastic Diaphragm Valve (I_G = 0)',
    },
    analogyText: {
      fr: 'Contrairement au BJT qui réclame un petit courant continu à sa base (I_B), la grille du MOSFET est isolée par une fine paroi vitreuse (SiO₂). Une simple tension V_GS suffit donc à repousser une membrane interne et à ouvrir le canal Drain→Source, sans laisser passer de courant. Attention : sans résistance de rappel (1 MΩ), cette pression reste piégée même lorsque vous retirez votre doigt !',
      ar: 'على عكس ترانزستور BJT الذي يحتاج إلى تيار مستمر صغير عند القاعدة (I_B)، فإن بوابة الـ MOSFET معزولة بجدار زجاجي رقيق (SiO₂). لذلك يكفي جهد بسيط V_GS لدفع غشاء داخلي وفتح القناة بين المصرف والمنبع (Drain→Source) دون مرور تيار في البوابة. انتبه — من دون مقاومة تفريغ (1 MΩ)، يبقى هذا الضغط محبوساً حتى بعد أن ترفع إصبعك!',
      en: 'Unlike a BJT, which needs a small steady base current (I_B), a MOSFET gate sits behind a thin glass-like barrier (SiO₂). A simple voltage V_GS pushes an internal diaphragm and opens the Drain→Source channel without letting current flow into the gate. Watch out — without a 1 MΩ pull-down resistor, that pressure stays trapped even after you lift your finger!',
    },
    theory: [
      {
        fr: 'Dans un MOSFET canal N (2N7000, IRF540), la grille (G) est séparée du silicium par une couche isolante d’oxyde SiO₂. En courant continu, son impédance dépasse 10¹² Ω : le courant d’entrée est pratiquement nul (I_G ≈ 0 nA).',
        ar: 'في MOSFET القناة N (مثل 2N7000 و IRF540)، تفصل طبقة أكسيد عازلة SiO₂ البوابة (G) عن السيليكون. في التيار المستمر، تتجاوز معاوقة الدخل 10¹² Ω؛ لذا يكون تيار البوابة صفراً عملياً (I_G ≈ 0 nA).',
        en: 'In an N-channel MOSFET (such as 2N7000 or IRF540), an insulating SiO₂ layer separates the Gate (G) from the silicon body. At DC, input impedance exceeds 10¹² Ω, so gate current is virtually zero (I_G ≈ 0 nA).',
      },
      {
        fr: 'En pratique, cette grille isolée forme un petit condensateur C_iss (~50 pF à 2 nF). Si vous la chargez par un contact puis relâchez le fil sans résistance vers la Source, le MOSFET reste allumé tout seul !',
        ar: 'عملياً، تكوّن هذه البوابة المعزولة مكثفاً صغيراً C_iss (من ~50 pF إلى 2 nF). وإذا شحنتها بلمسة ثم تركت السلك بلا مقاومة متصلة بالمنبع، فسيبقى الـ MOSFET مشغّلاً من تلقاء نفسه!',
        en: 'In practice, this insulated gate acts like a tiny capacitor C_iss (~50 pF to 2 nF). If you charge it with a touch and leave it without a resistor to Source, the MOSFET stays latched ON all by itself!',
      },
    ],
    formula: 'V_GS > V_th  (I_G ≈ 0)',
    formulaVars: [
      { symbol: 'V_GS', meaning: { fr: 'Tension Grille–Source appliquée', ar: 'الجهد بين البوابة والمنبع', en: 'Applied Gate–Source voltage' }, unit: 'V' },
      { symbol: 'V_th', meaning: { fr: 'Tension de seuil de création du canal', ar: 'جهد العتبة لتكوين القناة', en: 'Channel threshold voltage' }, unit: 'V' },
      { symbol: 'C_iss', meaning: { fr: 'Capacité d’entrée de grille (mémoire)', ar: 'سعة البوابة الداخلية (تخزين الشحنة)', en: 'Gate input capacitance (charge memory)' }, unit: 'pF–nF' },
    ],
    examples: [
      {
        id: 'gate-cap-memory',
        pageRef: 'Exp. 1A · 2N7000',
        title: { fr: 'Mémoire statique sur grille flottante', ar: 'ذاكرة الشحنة على البوابة العائمة', en: 'Floating-Gate Static Memory' },
        summary: {
          fr: 'Chargez la grille d’un 2N7000 par une impulsion, puis observez la LED rester allumée jusqu’à ce que vous activiez la résistance de décharge 1 MΩ.',
          ar: 'اشحن بوابة 2N7000 بنبضة واحدة، ثم شاهد الـ LED تبقى مضيئة حتى تفعّل مقاومة التفريغ 1 MΩ.',
          en: 'Charge a 2N7000 gate with one pulse, then watch the LED stay lit until you switch in the 1 MΩ discharge resistor.',
        },
        howItWorks: {
          fr: 'La grille du 2N7000 est isolée du canal par une couche de dioxyde de silicium (SiO₂). Elle se comporte donc comme un minuscule condensateur C_iss (~50 pF). Une brève impulsion positive suffit à le charger au-dessus du seuil V_th : le champ électrique attire les électrons dans le canal Drain→Source et allume la LED (protégée par 330 Ω). Tant qu’aucune résistance de décharge n’est branchée, les charges restent piégées et la LED reste allumée. Dès que vous activez la résistance de 1 MΩ vers la Source, C_iss se vide et la LED s’éteint net.',
          ar: 'بوابة الترانزستور 2N7000 معزولة عن القناة بطبقة من ثاني أكسيد السيليكون (SiO₂)، لذلك تعمل كمكثف دقيق C_iss (~50 pF). تكفي نبضة موجبة قصيرة لشحنها فوق العتبة V_th؛ عندها يجذب المجال الكهربائي الإلكترونات داخل قناة Drain→Source وتضيء الـ LED (المحمية بمقاومة 330 Ω). وما لم توصل مقاومة تفريغ، تبقى الشحنة محبوسة وتظل الـ LED مضيئة. وبمجرد تفعيل مقاومة 1 MΩ نحو المنبع، يتفرغ C_iss وتنطفئ الـ LED فوراً.',
          en: 'The 2N7000’s gate is insulated from the channel by a silicon dioxide (SiO₂) layer, so it behaves like a tiny capacitor C_iss (~50 pF). A brief positive pulse charges it above threshold V_th: the electric field draws electrons into the Drain→Source channel and lights the LED (protected by 330 Ω). As long as no discharge path is connected, that charge stays trapped and keeps the LED lit. The instant you switch in the 1 MΩ resistor to Source, C_iss drains and the LED snaps off.',
        },
        components: ['2N7000', '1 MΩ (option)', 'LED', '330R', '5V'],
      },
      {
        id: 'logic-level-led',
        pageRef: 'Exp. 1B · Commande CMOS',
        title: { fr: 'Commande directe par tension (0 → 5 V)', ar: 'تحكّم مباشر بالجهد (0 → 5 V)', en: 'Direct Voltage Drive (0 → 5 V)' },
        summary: {
          fr: 'Avec une résistance pull-down active, faites varier V_GS : en dessous de V_th le canal est coupé, au-dessus la LED s’illumine avec I_G = 0 µA.',
          ar: 'مع تفعيل مقاومة السحب (pull-down)، غيّر قيمة V_GS — تحت العتبة V_th تنقطع القناة، وفوقها تضيء الـ LED مع I_G = 0 µA.',
          en: 'With a pull-down resistor active, vary V_GS — below V_th the channel stays cut off, and above V_th the LED lights up with I_G = 0 µA.',
        },
        howItWorks: {
          fr: 'La résistance de rappel (pull-down) de 1 MΩ entre Grille et Source force V_GS à 0 V au repos. Quand vous augmentez la tension V_GS, l’isolant bloque le courant continu (I_G ≈ 0). Dès que V_GS dépasse le seuil V_th (≈ 2,1 V), le canal devient conducteur : le courant du +5 V traverse la LED et la résistance de 220 Ω, entre par le Drain et rejoint la masse par la Source.',
          ar: 'تجبر مقاومة السحب 1 MΩ الموصولة بين البوابة والمنبع الجهد V_GS على البقاء عند 0 V في وضع الراحة. وعندما ترفع الجهد V_GS، يمنع العازل مرور أي تيار مستمر (I_G ≈ 0). وبمجرد أن يتجاوز V_GS جهد العتبة V_th (نحو 2.1 V)، تصبح القناة موصلة؛ فيمر التيار من +5 V عبر الـ LED ومقاومة 220 Ω، ثم يدخل المصرف ويعود إلى الأرضي عبر المنبع.',
          en: 'The 1 MΩ pull-down resistor between Gate and Source holds V_GS at 0 V while idle. As you increase V_GS, the oxide blocks any steady DC current (I_G ≈ 0). As soon as V_GS passes threshold V_th (~2.1 V), the channel becomes conductive — current from +5 V flows through the LED and the 220 Ω resistor, enters the Drain, and returns to ground via Source.',
        },
        components: ['2N7000', '1 MΩ Pull-down', 'LED', '220R', '5V'],
      },
    ],
    prediction: {
      question: {
        fr: 'Vous chargez la grille d’un MOSFET à +5 V puis débranchez le fil de commande (aucune résistance sur la grille). Que fait la LED de sortie ?',
        ar: 'شحنتَ بوابة MOSFET بجهد +5V ثم فصلتَ سلك التحكم دون وجود مقاومة سحب للأرضي. ماذا يحدث لمصباح الخرج؟',
        en: 'You charge a MOSFET gate to +5 V and disconnect the wire (no pull-down resistor fitted). What does the output LED do?',
      },
      options: [
        { fr: 'Elle s’éteint immédiatement car V_GS disparaît', ar: 'ينطفئ فوراً لأن السلك فُصل', en: 'It turns off immediately because the wire was unplugged' },
        { fr: 'Elle reste allumée grâce à la charge piégée sur C_iss', ar: 'يبقى مضيئاً بسبب بقاء الشحنة محبوسة في سعة البوابة', en: 'It stays ON thanks to charge trapped on C_iss' },
        { fr: 'Le MOSFET grille par surintensité de grille', ar: 'يحترق الترانزستور بسبب تيار البوابة', en: 'The MOSFET burns from gate overcurrent' },
      ],
      correctIndex: 1,
      explanation: {
        fr: 'L’oxyde SiO₂ isole la grille : la charge électrique piégée dans C_iss maintient V_GS ≈ +5 V, donc le canal reste conducteur jusqu’à ce qu’une fuite ou une résistance pull-down (100 kΩ–1 MΩ) la décharge.',
        ar: 'طبقة الأكسيد SiO₂ تعزل البوابة؛ لذلك تحافظ الشحنة المحبوسة داخل C_iss على جهد V_GS ≈ +5 V، فتبقى القناة موصلة حتى تقوم مقاومة سحب (100 kΩ–1 MΩ) أو أي تسريب بتفريغها.',
        en: 'The SiO₂ oxide layer insulates the gate, so electric charge trapped inside C_iss holds V_GS ≈ +5 V. The channel stays conductive until leakage or a pull-down resistor (100 kΩ–1 MΩ) drains it.',
      },
    },
    teacherNote: {
      fr: 'Règle d’or pratique : ne laissez jamais la grille d’un MOSFET en l’air ! Ajoutez toujours une résistance de 10 kΩ à 1 MΩ entre Grille et Source, et protégez-la des décharges statiques (ESD) qui peuvent percer l’isolant au-delà de ±20 V.',
      ar: 'قاعدة عملية ذهبية — لا تترك بوابة الـ MOSFET عائمة في الهواء أبداً! أضف دائماً مقاومة بين 10 kΩ و 1 MΩ بين البوابة والمنبع، واحمِها من التفريغ الساكن (ESD) الذي قد يثقب العازل إذا تجاوز ±20 V.',
      en: 'Golden practical rule — never leave a MOSFET gate floating! Always add a 10 kΩ to 1 MΩ resistor between Gate and Source, and guard against static discharge (ESD) that can punch through the oxide beyond ±20 V.',
    },
  },
  {
    id: 2,
    slug: 'threshold-and-rdson',
    pageRef: 'Module 2 · IRF540 vs IRLZ44N',
    title: {
      fr: '2. Seuil V_th & Zone Ohmique : le piège des 5 V',
      ar: '٢. جهد العتبة V_th والمقاومة R_DS(on): فخّ الـ 5 فولت',
      en: '2. Threshold V_th & Ohmic Region: The 5 V Drive Trap',
    },
    subtitle: {
      fr: 'Pourquoi un MOSFET standard chauffe à 5 V alors qu’un Logic-Level reste froid',
      ar: 'لماذا يسخن الـ MOSFET القياسي عند 5 V بينما يبقى الـ Logic-Level بارداً',
      en: 'Why a standard MOSFET overheats at 5 V while a Logic-Level part stays cool',
    },
    analogyTitle: {
      fr: 'Analogie : vanne entrouverte vs canal grand ouvert',
      ar: 'التشبيه: صمّام نصف مفتوح مقابل قناة مفتوحة على اتساعها',
      en: 'Analogy: Half-Cracked Valve vs. Wide-Open Channel',
    },
    analogyText: {
      fr: 'Juste au-dessus du seuil V_th, le canal reste encore étroit et freine le courant : il chauffe donc beaucoup ! Un IRF540 classique réclame 10 V pour s’ouvrir en grand (44 mΩ), alors qu’un IRLZ44N « Logic-Level » s’ouvre déjà à fond entre 4,5 et 5 V (22 mΩ).',
      ar: 'فوق العتبة V_th مباشرة، تبقى القناة ضيقة وتقاوم مرور التيار فتسخن بشدة! يحتاج ترانزستور IRF540 التقليدي إلى 10 V ليفتح بالكامل (44 mΩ)، بينما يفتح IRLZ44N المنطقي (Logic-Level) بكامل سعته ما بين 4.5 و 5 V فقط (22 mΩ).',
      en: 'Just above V_th, the channel is still narrow and chokes the current — so it heats up fast! A classic IRF540 needs 10 V to open all the way (44 mΩ), whereas a “Logic-Level” IRLZ44N already opens completely between 4.5 and 5 V (22 mΩ).',
    },
    theory: [
      {
        fr: 'Attention : V_GS(th) (souvent 2 à 4 V) n’indique PAS l’ouverture complète, mais seulement le tout début de conduction (à peine 250 µA !). Alimenté en 5 V, un IRF540 standard reste donc partiellement résistif et dissipe une forte chaleur : P = I_D² × R_DS.',
        ar: 'انتبه — القيمة V_GS(th) (التي تكون عادة بين 2 و 4 V) لا تعني الفتح الكامل، بل بداية التوصيل فقط (بالكاد 250 µA!). لذلك، عندما يُغذّى IRF540 قياسي بجهد 5 V، يظلّ مقاومته عالية نسبياً ويبدّد حرارة كبيرة وفق العلاقة P = I_D² × R_DS.',
        en: 'Watch out — V_GS(th) (often 2 to 4 V) does NOT mean full turn-on; it only marks the very first trickle of conduction (barely 250 µA!). Driven at 5 V, a standard IRF540 stays partially resistive and wastes heavy heat: P = I_D² × R_DS.',
      },
      {
        fr: 'Une fois bien saturé (zone ohmique), le MOSFET agit comme un simple fil de quelques milliohms. Même sous 8 A, un IRLZ44N ne perd que P = 8² × 0,022 = 1,4 W.',
        ar: 'أما عندما يتشبّع جيداً (في المنطقة الأومية)، يتصرف الـ MOSFET كسلك بسيط مقاومته بضعة ملّي أوم فقط. وحتى مع تيار 8 A، لا يفقد IRLZ44N سوى P = 8² × 0.022 = 1.4 W.',
        en: 'Once fully enhanced (in the ohmic region), the MOSFET acts like a plain wire of just a few milliohms. Even carrying 8 A, an IRLZ44N wastes only P = 8² × 0.022 = 1.4 W.',
      },
    ],
    formula: 'P_loss = I_D² × R_DS(on)',
    formulaVars: [
      { symbol: 'R_DS(on)', meaning: { fr: 'Résistance Drain-Source à l’état passant', ar: 'مقاومة القناة عند التشغيل الكامل', en: 'On-state Drain-Source resistance' }, unit: 'mΩ' },
      { symbol: 'I_D', meaning: { fr: 'Courant traversant le Drain et la charge', ar: 'تيار المصرف المار في الحِمل', en: 'Drain load current' }, unit: 'A' },
      { symbol: 'P_loss', meaning: { fr: 'Puissance dissipée en chaleur', ar: 'القدرة المبددة على شكل حرارة', en: 'Heat dissipation power' }, unit: 'W' },
    ],
    examples: [
      {
        id: 'arduino-5v-trap',
        pageRef: 'Exp. 2A · Arduino 5V',
        title: { fr: 'Piège 5 V : IRF540 vs IRLZ44N', ar: 'مقارنة 5V: IRF540 مقابل IRLZ44N', en: '5 V Trap: IRF540 vs. IRLZ44N' },
        summary: {
          fr: 'Réglez V_GS à 5 V avec une charge de 5 A et comparez la température en basculant entre IRF540N standard et IRLZ44N Logic-Level.',
          ar: 'اضبط V_GS على 5 V مع حمل يسحب 5 A، وقارن الحرارة عند التبديل بين IRF540N القياسي و IRLZ44N المنطقي.',
          en: 'Set V_GS to 5 V with a 5 A load and compare the temperature as you toggle between a standard IRF540N and a logic-level IRLZ44N.',
        },
        howItWorks: {
          fr: 'La charge de 5 A (sous 12 V) est branchée en série sur le Drain. Avec un signal logique de V_GS = 5 V venant d’un Arduino, l’IRF540N (conçu pour 10 V) n’est ouvert qu’à moitié. Sa résistance R_DS reste élevée (plusieurs centaines de mΩ) : la tension V_DS chute fortement et provoque un échauffement rapide selon P = I_D² × R_DS. En choisissant plutôt l’IRLZ44N « Logic-Level » (seuil V_th plus bas ≈ 1,6 V), ces mêmes 5 V ouvrent le canal à ~22 mΩ : V_DS tombe près de 0,1 V et le boîtier reste tiède.',
          ar: 'الحِمل الذي يسحب 5 A (على 12 V) مربوط على التوالي مع المصرف. عند استقبال إشارة منطقية V_GS = 5 V من أردوينو، لا يُفتح IRF540N (المصمّم لجهد 10 V) إلا جزئياً. تظلّ مقاومته R_DS مرتفعة (مئات الملّي أومات)، فيهبط عليه جهد كبير V_DS ويسخن بسرعة حسب P = I_D² × R_DS. أما عند اختيار IRLZ44N المنطقي (عتبته أخفض عند ≈ 1.6 V)، فتفتح الـ 5 V نفسها القناة عند ~22 mΩ؛ فيهبط V_DS قرب 0.1 V ويبقى الجسم بارداً نسبياً.',
          en: 'The 5 A load (on 12 V) sits in series with the Drain. Driven by a 5 V logic pin from an Arduino, the standard IRF540N (designed for 10 V) is only half-open. Its R_DS remains high (hundreds of milliohms), dropping several volts across V_DS and heating rapidly via P = I_D² × R_DS. Switching to a logic-level IRLZ44N (lower V_th ≈ 1.6 V) lets that exact same 5 V open the channel to ~22 mΩ — V_DS drops near 0.1 V and the package stays lukewarm.',
        },
        components: ['IRF540N / IRLZ44N', 'Charge 5 A', '12V'],
      },
      {
        id: 'saturation-ohmic',
        pageRef: 'Exp. 2B · Zone Ohmique',
        title: { fr: 'Exploration 0 → 12 V de la grille', ar: 'استكشاف القناة من 0 إلى 12 V', en: '0 → 12 V Gate Sweep' },
        summary: {
          fr: 'Balayez V_GS de 0 V à 12 V pour voir la transition critique entre blocage, zone résistive chaude et conduction ohmique froide.',
          ar: 'حرّك V_GS من 0 V إلى 12 V لمراقبة الانتقال الحرج بين القطع، والمنطقة المقاوِمة الساخنة، والتوصيل الأومي البارد.',
          en: 'Sweep V_GS from 0 V to 12 V to watch the critical shift between cutoff, hot resistive conduction, and cool ohmic saturation.',
        },
        howItWorks: {
          fr: 'En montant V_GS de 0 à 12 V, le MOSFET traverse trois zones bien distinctes. D’abord le blocage (V_GS < V_th) : aucun courant ne passe (I_D = 0) et toute la tension de 12 V reste aux bornes du composant. Ensuite vient la zone de transition (juste au-dessus de V_th) : courant fort et tension V_DS élevée se superposent, provoquant le pic de chaleur. Enfin, en zone ohmique complète (V_GS ≥ 8–10 V), R_DS(on) tombe au minimum, V_DS devient minuscule et les pertes chauffantes chutent.',
          ar: 'عند رفع V_GS من 0 إلى 12 V، يمر الـ MOSFET بثلاث مناطق متميزة. أولاً منطقة القطع (V_GS < V_th) حيث لا يمر أي تيار (I_D = 0) ويبقى كامل جهد 12 V على طرفَي الترانزستور. تليها المنطقة الانتقالية (فوق V_th بقليل)، حيث يجتمع تيار قوي مع جهد V_DS مرتفع فيظهر أعلى تسخين. وأخيراً، في المنطقة الأومية الكاملة (V_GS ≥ 8–10 V)، تهبط R_DS(on) إلى أدنى قيمة ويصير V_DS ضئيلاً جداً وتنخفض الحرارة.',
          en: 'As you raise V_GS from 0 to 12 V, the MOSFET passes through three clear stages. First comes Cutoff (V_GS < V_th): zero current flows (I_D = 0) and all 12 V sits across the transistor. Next is the transition zone (just past V_th): heavy current overlaps with high V_DS, causing peak heat. Finally, in full Ohmic conduction (V_GS ≥ 8–10 V), R_DS(on) bottoms out, V_DS shrinks, and heat losses drop sharply.',
        },
        components: ['IRF540N', 'Shunt 12V', 'Capteur T°'],
      },
    ],
    prediction: {
      question: {
        fr: 'Un microcontrôleur 3,3 V alimente directement un IRF540N (V_th = 3,5 V) pour piloter une bande LED de 4 A. Que va-t-il se passer ?',
        ar: 'متحكم 3.3V يغذي بوابة IRF540N (عتبته 3.5V) لتشغيل شريط LED يسحب 4A. ماذا سيحدث؟',
        en: 'A 3.3 V MCU drives an IRF540N gate (V_th = 3.5 V) directly to switch a 4 A LED strip. What happens?',
      },
      options: [
        { fr: 'La bande LED brille à 100 % et le transistor reste froid', ar: 'يضيء الشريط 100% ويبقى الترانزستور بارداً', en: 'The strip runs at 100% and the MOSFET stays cool' },
        { fr: 'Le canal reste bloqué ou à peine ouvert et surchauffe', ar: 'تبقى القناة مغلقة أو شبه مغلقة وتسخن بشدة عند الاقتراب من العتبة', en: 'The channel stays off or barely open and overheats near threshold' },
        { fr: 'Le courant de grille détruit le microcontrôleur', ar: 'تيار البوابة يدمر المتحكم', en: 'Gate current destroys the microcontroller' },
      ],
      correctIndex: 1,
      explanation: {
        fr: 'À 3,3 V, V_GS n’atteint même pas le seuil V_th de l’IRF540N : la bande LED reste éteinte. Même si V_th était proche de 3 V, le canal resterait si résistif que le transistor surchaufferait vite. La solution : utiliser un MOSFET Logic-Level (comme l’IRLZ44N) ou ajouter un étage pilote en 10 V.',
        ar: 'عند 3.3 V، لا يبلغ V_GS حتى عتبة التشغيل V_th الخاصة بـ IRF540N؛ فتبقى الـ LED مطفأة. وحتى لو كانت العتبة قريبة من 3 V، فستظل القناة عالية المقاومة ويسخن الترانزستور بسرعة. الحل هو استخدام MOSFET منطقي (مثل IRLZ44N) أو إضافة مرحلة قيادة بجهد 10 V.',
        en: 'At 3.3 V, V_GS does not even reach the IRF540N’s threshold V_th, so the LED strip stays off. Even if V_th sat near 3 V, the channel would remain so resistive that the transistor would quickly overheat. The fix is to use a Logic-Level MOSFET (like IRLZ44N) or add a 10 V driver stage.',
      },
    },
    teacherNote: {
      fr: 'Astuce de lecture de datasheet : vérifiez toujours pour quelle tension V_GS la résistance R_DS(on) est garantie. On trouve souvent « V_GS = 10 V » sur les modèles standards et « V_GS = 4,5 V » sur les modèles Logic-Level.',
      ar: 'نصيحة لقراءة الداتاشيت — تحقّق دائماً من جهد البوابة V_GS الذي تضمن عنده الشركة قيمة R_DS(on). ستجد غالباً «V_GS = 10 V» للأنواع القياسية و«V_GS = 4.5 V» للأنواع المنطقية (Logic-Level).',
      en: 'Datasheet reading tip — always check which gate voltage V_GS the rated R_DS(on) is guaranteed at. Standard parts usually specify “V_GS = 10 V”, while Logic-Level parts specify “V_GS = 4.5 V”.',
    },
  },
  {
    id: 3,
    slug: 'nmos-vs-pmos',
    pageRef: 'Module 3 · N-MOS & P-MOS',
    title: {
      fr: '3. N-MOS (Low-Side) vs P-MOS (High-Side)',
      ar: '٣. N-MOS (الطرف السالب) مقابل P-MOS (الطرف الموجب)',
      en: '3. N-MOS (Low-Side) vs. P-MOS (High-Side)',
    },
    subtitle: {
      fr: 'Commuter côté masse ou côté +12 V, et bloquer l’inversion de batterie sans perte',
      ar: 'فصل الحمل من جهة الأرضي أو من جهة +12 V، وحماية عكس البطارية دون خسارة في الجهد',
      en: 'Switch on the ground side or the +12 V side, and block reverse battery polarity with zero diode loss',
    },
    analogyTitle: {
      fr: 'Analogie : robinet d’évacuation vs robinet d’alimentation',
      ar: 'التشبيه: صمّام التصريف مقابل صمّام التغذية العلوي',
      en: 'Analogy: Bottom Drain Valve vs. Top Supply Valve',
    },
    analogyText: {
      fr: 'Un N-MOS (IRF540) se place en bas, entre la charge et le 0 V : pour l’allumer, il suffit de monter sa grille au-dessus de 0 V (+5 ou +10 V). Un P-MOS (IRF9540) se place au contraire en haut, sur le +12 V. Comme sa Source est fixée à +12 V, on l’allume en tirant sa grille VERS LE BAS (à V_G = 0 V, on obtient V_GS = −12 V).',
      ar: 'يوضع ترانزستور N-MOS (مثل IRF540) في الأسفل بين الحمل وخط 0 V؛ ولتشغيله يكفي رفع جهد بوابته فوق الصفر (+5 أو +10 V). أما P-MOS (مثل IRF9540) فيوضع في الأعلى على خط +12 V؛ وبما أن منبعه مثبت عند +12 V، فإننا نشغّله بسحب بوابته نحو الأسفل (عند V_G = 0 V يصبح V_GS = −12 V).',
      en: 'An N-MOS (IRF540) sits at the bottom between the load and 0 V — to turn it on, simply raise its gate above 0 V (+5 V or +10 V). A P-MOS (IRF9540) sits at the top on +12 V instead. Because its Source is fixed at +12 V, you turn it on by pulling its gate DOWN (at V_G = 0 V, you get V_GS = −12 V).',
    },
    theory: [
      {
        fr: 'Dans un P-MOS (canal P), la Source est reliée au rail positif (+V_CC). Le canal commence à conduire dès que V_GS = V_G − V_S devient assez négatif (sous −|V_th|, souvent entre −4 V et −12 V).',
        ar: 'في ترانزستور P-MOS (القناة P)، يتصل المنبع بالخط الموجب (+V_CC). وتبدأ القناة بالتوصيل بمجرد أن يصبح الفرق V_GS = V_G − V_S سالباً بما يكفي (تحت −|V_th|، وغالباً بين −4 V و −12 V).',
        en: 'In a P-MOS (P-channel), the Source connects to the positive rail (+V_CC). The channel begins to conduct as soon as V_GS = V_G − V_S becomes negative enough (below −|V_th|, often between −4 V and −12 V).',
      },
      {
        fr: 'Astuce très utile — le P-MOS monté « à l’envers » contre l’inversion de batterie (Drain côté batterie, Grille au 0 V). Si la pile est à l’endroit, la diode interne amorce puis le canal P s’ouvre à ~30 mΩ : presque zéro perte, contre 0,7 V perdus dans une diode classique ! Si la pile est branchée à l’envers, V_GS ≥ 0 bloque tout.',
        ar: 'حيلة عملية مفيدة جداً — تركيب P-MOS «معكوساً» لحماية الدارة من عكس البطارية (المصرف جهة البطارية والبوابة عند 0 V). إذا وُضعت البطارية في الاتجاه الصحيح، يبدأ الدايود الداخلي التوصيل ثم تنفتح القناة P بمقاومة ~30 mΩ فقط، أي بلا خسارة تذكر مقارنةً بهبوط 0.7 V في الدايود العادي! أما إذا عُكست البطارية، فيجعل V_GS ≥ 0 القناة مغلقة تماماً.',
        en: 'A super useful trick — wiring a P-MOS “backwards” for reverse-battery protection (Drain toward the battery, Gate tied to 0 V). With normal polarity, the body diode starts conduction and then the P-channel snaps open to ~30 mΩ, losing almost nothing compared to 0.7 V across an ordinary diode! If the battery is plugged in backwards, V_GS ≥ 0 shuts everything off.',
      },
    ],
    formula: 'N-MOS: V_GS > +V_th  |  P-MOS: V_GS < −|V_th|',
    formulaVars: [
      { symbol: 'N-MOS', meaning: { fr: 'Commutation Low-Side (Source à 0 V)', ar: 'تبديل جهة الأرضي (Source = 0V)', en: 'Low-Side switch (Source at 0 V)' }, unit: 'V_G ↑' },
      { symbol: 'P-MOS', meaning: { fr: 'Commutation High-Side (Source à +V_CC)', ar: 'تبديل جهة الموجب (Source = +V)', en: 'High-Side switch (Source at +V_CC)' }, unit: 'V_G ↓' },
    ],
    examples: [
      {
        id: 'nmos-lowside',
        pageRef: 'Exp. 3A · IRF540',
        title: { fr: 'N-MOS Low-Side (+12 V → Charge → D)', ar: 'N-MOS جهة الأرضي (Low-Side)', en: 'N-MOS Low-Side Switch' },
        summary: {
          fr: 'Charge reliée au +12 V, Drain vers Source à la masse : grille haute (+10 V) = ON, grille basse (0 V) = OFF.',
          ar: 'الحمل مربوط بـ +12 V والمصرف يتجه إلى الأرضي — بوابة مرتفعة (+10 V) تعني التشغيل، وبوابة منخفضة (0 V) تعني الإطفاء.',
          en: 'Load connected to +12 V and Drain returning to ground — Gate high (+10 V) means ON, Gate low (0 V) means OFF.',
        },
        howItWorks: {
          fr: 'La charge reste branchée en permanence au +12 V, tandis que son autre borne rejoint le Drain du N-MOS (dont la Source est reliée au 0 V). Comme V_S = 0 V, la tension de commande V_GS vaut simplement V_G. À V_G = 0 V (maintenu par la résistance pull-down de 10 kΩ), le circuit reste ouvert et le Drain monte à +12 V. Dès que V_G atteint +10 V, le N-MOS relie le Drain au 0 V et alimente la charge.',
          ar: 'يبقى الحمل متصلاً دائماً بالخط الموجب +12 V، بينما يتجه طرفه الآخر إلى مصرف N-MOS (الذي يرتبط منبعه بـ 0 V). وبما أن V_S = 0 V، فإن جهد التحكم V_GS يساوي V_G مباشرة. عند V_G = 0 V (تثبته مقاومة السحب 10 kΩ)، تبقى الدارة مفتوحة ويرتفع جهد المصرف إلى +12 V. وبمجرد وصول V_G إلى +10 V، يوصل N-MOS المصرف بالأرضي فيعمل الحمل.',
          en: 'The load stays permanently wired to +12 V while its other lead goes to the N-MOS Drain (whose Source connects to 0 V). Since V_S = 0 V, the control voltage V_GS is simply V_G. At V_G = 0 V (held steady by the 10 kΩ pull-down resistor), the circuit stays open and the Drain floats to +12 V. Once V_G reaches +10 V, the N-MOS connects the Drain to 0 V and powers the load.',
        },
        components: ['IRF540 (N-MOS)', 'Charge 12 V', '10k Pull-down'],
      },
      {
        id: 'pmos-highside',
        pageRef: 'Exp. 3B · IRF9540',
        title: { fr: 'P-MOS High-Side (+12 V → S → D → Charge)', ar: 'P-MOS جهة الموجب (High-Side)', en: 'P-MOS High-Side Switch' },
        summary: {
          fr: 'Source au +12 V : tirer la grille à 0 V donne V_GS = −12 V (ON) ; mettre la grille à +12 V donne V_GS = 0 V (OFF).',
          ar: 'المنبع عند +12 V — خفض البوابة إلى 0 V يعطي V_GS = −12 V (تشغيل)، ورفعها إلى +12 V يعطي V_GS = 0 V (إطفاء).',
          en: 'Source tied to +12 V — pulling the gate down to 0 V gives V_GS = −12 V (ON), while setting it to +12 V gives V_GS = 0 V (OFF).',
        },
        howItWorks: {
          fr: 'Ici, le P-MOS coupe le fil positif (+12 V) avant la charge, qui reste elle-même reliée au 0 V. La Source est fixée à +12 V : quand la résistance pull-up de 10 kΩ tire la Grille à +12 V, on obtient V_GS = 12 − 12 = 0 V et le transistor est bloqué. Pour l’allumer, on abaisse la Grille à 0 V : alors V_GS = 0 − 12 = −12 V, le canal P s’ouvre en grand et envoie le +12 V dans la charge.',
          ar: 'هنا يقطع الـ P-MOS السلك الموجب (+12 V) قبل الحمل المربوط بالأرضي 0 V. المنبع مثبت عند +12 V؛ لذا عندما تسحب مقاومة الرفع 10 kΩ البوابة إلى +12 V، يصبح V_GS = 12 − 12 = 0 V ويتوقف الترانزستور. ولتشغيله، نخفض البوابة إلى 0 V؛ فيصير V_GS = 0 − 12 = −12 V، وتفتح القناة P بالكامل لتمرير +12 V إلى الحمل.',
          en: 'Here, the P-MOS interrupts the +12 V wire before the load, which stays connected to 0 V. With Source fixed at +12 V, when the 10 kΩ pull-up resistor holds the Gate at +12 V, V_GS = 12 − 12 = 0 V and the transistor stays OFF. To turn it ON, pull the Gate down to 0 V — then V_GS = 0 − 12 = −12 V, opening the P-channel wide to feed +12 V into the load.',
        },
        components: ['IRF9540 (P-MOS)', 'Charge 12 V', '10k Pull-up'],
      },
      {
        id: 'pmos-reverse-polarity',
        pageRef: 'Exp. 3C · Anti-inversion',
        title: { fr: 'Protection anti-inversion sans perte', ar: 'حماية عكس القطبية بدون هبوط جهد', en: 'Zero-Drop Reverse Polarity Guard' },
        summary: {
          fr: 'Inversez la batterie 12 V pour voir le P-MOS protéger instantanément la charge sans aucune chute de diode de 0,7 V en marche normale.',
          ar: 'اقلب بطارية 12 V لترى كيف يحمي الـ P-MOS الحمل فوراً، مع عمله في الوضع الطبيعي دون خسارة الـ 0.7 V المعتادة في الدايود.',
          en: 'Flip the 12 V battery around to watch the P-MOS protect the load instantly, while avoiding the 0.7 V diode drop during normal operation.',
        },
        howItWorks: {
          fr: 'Le P-MOS est volontairement branché « à l’envers » sur le fil positif : le Drain regarde la batterie, la Source regarde la charge, et la Grille est reliée à la masse (protégée par une Zener 12 V). En polarité correcte, sa diode interne amorce d’abord la Source vers +11,3 V. Aussitôt, V_GS chute à ≈ −11,3 V et ouvre le canal P (~30 mΩ), qui court-circuite la diode pour supprimer presque toute perte de tension. Si la batterie est branchée à l’envers, la diode bloque et V_GS ≥ 0 garde le circuit totalement coupé.',
          ar: 'يُوصل الـ P-MOS عمداً «بالعكس» على السلك الموجب — المصرف يتجه نحو البطارية، والمنبع نحو الحمل، والبوابة متصلة بالأرضي (مع حماية بدايود زينر 12 V). في الاتجاه السليم، يرفع الدايود الداخلي جهد المنبع أولاً إلى نحو +11.3 V. عندها يهبط V_GS فوراً إلى ≈ −11.3 V فيفتح القناة P (~30 mΩ) لتتجاوز الدايود وتلغي هبوط الجهد تقريباً. أما إذا عُكست البطارية، فيحجب الدايود التيار ويبقي V_GS ≥ 0 الدارة مقطوعة تماماً.',
          en: 'The P-MOS is deliberately placed “backwards” on the positive wire — Drain faces the battery, Source faces the load, and Gate ties to ground (protected by a 12 V Zener). With normal polarity, the internal body diode first lifts Source toward +11.3 V. Immediately, V_GS drops to ~−11.3 V and snaps the P-channel open (~30 mΩ), bypassing the diode so almost no voltage is lost. If the battery is reversed, the diode blocks current and V_GS ≥ 0 keeps the circuit completely cut off.',
        },
        components: ['IRF4905 (P-MOS)', 'Batterie 12 V', 'Zener 12V'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans un montage High-Side avec un P-MOS dont la Source est au +12 V, on applique +5 V sur la Grille (au lieu de +12 V) pour tenter de l’éteindre. Que se passe-t-il ?',
        ar: 'في دارة High-Side بترانزستور P-MOS منبعه عند +12V، وضعتَ +5V على البوابة (بدلاً من +12V) محاولاً إطفاءه. ماذا يحدث؟',
        en: 'In a P-MOS high-side switch with Source at +12 V, you drive the Gate with +5 V (instead of +12 V) trying to turn it OFF. What happens?',
      },
      options: [
        { fr: 'Il s’éteint proprement car +5 V est positif', ar: 'ينطفئ تماماً لأن +5V جهد موجب', en: 'It turns cleanly OFF because +5 V is positive' },
        { fr: 'Il reste ALLUMÉ car V_GS = 5 − 12 = −7 V (< −4 V) !', ar: 'يبقى مضاءً لأن V_GS = 5 − 12 = −7V وهو سالب يكفي لتشغيله!', en: 'It stays ON because V_GS = 5 − 12 = −7 V (< −4 V)!' },
        { fr: 'Le Drain devient négatif', ar: 'يصبح المصرف سالباً', en: 'The Drain goes negative' },
      ],
      correctIndex: 1,
      explanation: {
        fr: 'Ce qui compte vraiment, c’est l’écart V_GS = V_G − V_S = 5 V − 12 V = −7 V ! Comme −7 V dépasse largement le seuil de −4 V, le P-MOS reste grand ouvert. Pour commander un P-MOS sur du +12 V depuis une puce 5 V, il faut intercaler un petit N-MOS (ou NPN) et une résistance de rappel vers le +12 V.',
        ar: 'المهم حقاً هو الفرق V_GS = V_G − V_S = 5 V − 12 V = −7 V! وبما أن −7 V تتجاوز بكثير عتبة −4 V، يظل الـ P-MOS مفتوحاً على اتساعه. لقيادة P-MOS على خط +12 V انطلاقاً من متحكم 5 V، يجب وضع ترانزستور N-MOS (أو NPN) ومقاومة رفع نحو +12 V.',
        en: 'What truly counts is the difference V_GS = V_G − V_S = 5 V − 12 V = −7 V! Since −7 V easily clears the −4 V threshold, the P-MOS stays wide open. To control a +12 V P-MOS from a 5 V chip, you need a small N-MOS (or NPN) driver and a pull-up resistor to +12 V.',
      },
    },
    teacherNote: {
      fr: 'Erreur n° 1 avec un P-MOS : relier directement une sortie 5 V à la grille d’un P-MOS alimenté en 12 V. Non seulement le P-MOS ne s’éteint jamais, mais le 12 V risque aussi d’endommager le microcontrôleur.',
      ar: 'الخطأ رقم 1 مع P-MOS — توصيل مخرج 5 V مباشرةً ببوابة P-MOS يغذي 12 V. لا يقتصر الأمر على عدم انطفاء الـ P-MOS أبداً، بل قد يُتلف جهد 12 V المتحكم الدقيق أيضاً.',
      en: '#1 beginner mistake with a P-MOS — wiring a 5 V pin straight to the gate of a 12 V P-MOS. Not only will the P-MOS never turn off, but the 12 V rail can also damage your microcontroller.',
    },
  },
  {
    id: 4,
    slug: 'cmos-push-pull',
    pageRef: 'Module 4 · CMOS & Shoot-Through',
    title: {
      fr: '4. L’inverseur CMOS & le danger du Shoot-Through',
      ar: '٤. بوابة CMOS المتكاملة وخطر تيار القصر (Shoot-Through)',
      en: '4. The CMOS Push-Pull Pair & Shoot-Through Hazard',
    },
    subtitle: {
      fr: 'Zéro consommation au repos, mais court-circuit transitoire si le basculement chevauche',
      ar: 'استهلاك صفري في الراحة، لكن يحدث قصر لحظي إذا تداخل زمن فتح الترانزستورين',
      en: 'Zero idle power draw, yet a brief short-circuit if both transitions overlap',
    },
    analogyTitle: {
      fr: 'Analogie : deux écluses synchronisées (Temps Mort)',
      ar: 'التشبيه: بوابتا ماء متزامنتان (الزمن الميت)',
      en: 'Analogy: Synchronized Sluice Gates (Dead-Time)',
    },
    analogyText: {
      fr: 'Le P-MOS du haut et le N-MOS du bas ne doivent jamais être ouverts au même instant. Sinon, l’alimentation +5 V se vide tout droit vers la masse 0 V sans passer par la charge ! Insérer un bref « temps mort » (Dead-Time) garantit que l’un est bien fermé avant que l’autre ne s’ouvre.',
      ar: 'يجب ألّا يُفتح الـ P-MOS العلوي والـ N-MOS السفلي في اللحظة نفسها أبداً؛ وإلّا يتفرغ مصدر +5 V مباشرةً نحو الأرضي 0 V دون المرور بالحمل! إضافة «زمن ميت» قصير (Dead-Time) تضمن إغلاق أحدهما تماماً قبل أن يبدأ الآخر بالفتح.',
      en: 'The top P-MOS and bottom N-MOS must never be open at the exact same moment. Otherwise, the +5 V supply drains straight to 0 V ground without passing through the load! Adding a brief dead-time ensures one switch is fully shut before the other opens.',
    },
    theory: [
      {
        fr: 'Un P-MOS relié à +V_DD et un N-MOS relié à 0 V forment l’inverseur CMOS, brique de base de toute l’électronique numérique. Quand V_in = 0 V, le P-MOS conduit et le N-MOS bloque (sortie HIGH, I_statique = 0) ; à V_in = V_DD, les rôles s’inversent.',
        ar: 'يشكّل ترانزستور P-MOS مربوطاً بـ +V_DD و N-MOS مربوطاً بـ 0 V معاً بوابة العاكس CMOS، وهي اللبنة الأساسية لكل الإلكترونيات الرقمية. عندما يكون V_in = 0 V يوصّل P-MOS ويقطع N-MOS (الخرج HIGH مع I_statique = 0)؛ وعند V_in = V_DD تتبادل الأدوار.',
        en: 'A P-MOS tied to +V_DD and an N-MOS tied to 0 V form the CMOS inverter, the fundamental building block of all digital electronics. When V_in = 0 V, the P-MOS conducts and the N-MOS blocks (output HIGH, I_static = 0); at V_in = V_DD, they swap roles.',
      },
      {
        fr: 'En revanche, à mi-tension (V_in ≈ V_DD / 2), les deux MOSFETs se trouvent passants en même temps. Un pic de courant de court-circuit (« shoot-through ») file alors directement de +V_DD vers GND : pour l’éviter dans les étages de puissance, on ajoute un temps mort (dead-time).',
        ar: 'في المقابل، عند منتصف الجهد (V_in ≈ V_DD / 2)، يصبح كلا الترانزستورين موصلين في آنٍ واحد. عندها يندفع تيار قصر عابر («shoot-through») مباشرة من +V_DD نحو الأرضي GND. ولتفادي ذلك في مراحل القدرة، نضيف زمناً ميتاً (dead-time).',
        en: 'However, at mid-voltage (V_in ≈ V_DD / 2), both MOSFETs end up conducting at once. A sharp short-circuit spike (“shoot-through”) rushes straight from +V_DD to GND — power stages add dead-time between drive signals to stop it.',
      },
    ],
    formula: 'I_static ≈ 0  (CMOS)  |  t_dead > t_off',
    formulaVars: [
      { symbol: 'V_out', meaning: { fr: 'Sortie logique inversée (0 ↔ +5 V)', ar: 'الخرج المنطقي المعكوس (0 ↔ +5V)', en: 'Inverted logic output (0 ↔ +5 V)' }, unit: 'V' },
      { symbol: 'I_shoot', meaning: { fr: 'Courant de court-circuit transversal', ar: 'تيار القصر العابر بين التغذية والأرضي', en: 'Cross-conduction shoot-through current' }, unit: 'mA–A' },
    ],
    examples: [
      {
        id: 'cmos-inverter',
        pageRef: 'Exp. 4A · Inverseur CMOS',
        title: { fr: 'Inverseur logique CMOS sans perte', ar: 'عاكس منطقي CMOS بلا استهلاك سكون', en: 'Zero-Idle CMOS Inverter' },
        summary: {
          fr: 'Basculez V_in entre 0 V et 5 V : admirez la consommation nulle aux extrêmes et la zone critique au milieu à 2,5 V.',
          ar: 'بدّل V_in بين 0 V و 5 V — لاحظ انعدام الاستهلاك في الطرفين والمنطقة الحرجة في المنتصف عند 2.5 V.',
          en: 'Toggle V_in between 0 V and 5 V — admire the zero steady draw at both extremes and the critical zone right in the middle at 2.5 V.',
        },
        howItWorks: {
          fr: 'Les grilles du P-MOS (en haut sur +5 V) et du N-MOS (en bas à 0 V) reçoivent ensemble V_in, et leurs deux Drains réunis fournissent la sortie V_out. À V_in = 0 V, seul le P-MOS conduit (V_GS = −5 V) : la sortie vaut +5 V sans aucune fuite vers la masse. À V_in = +5 V, seul le N-MOS conduit : V_out passe à 0 V, toujours avec I_statique ≈ 0. C’est uniquement autour du milieu (~2,5 V) que les deux canaux sont entrouverts ensemble et laissent passer un pic transversal.',
          ar: 'تستقبل بوابة P-MOS (في الأعلى على +5 V) وبوابة N-MOS (في الأسفل عند 0 V) إشارة الدخل V_in نفسها، ويشكّل مصبّهما المشترك المخرج V_out. عند V_in = 0 V، يوصّل P-MOS وحده (V_GS = −5 V) فيكون الخرج +5 V دون أي تسريب للأرضي. وعند V_in = +5 V، يوصّل N-MOS وحده فينتقل V_out إلى 0 V مع بقاء I_statique ≈ 0. وفقط حول المنتصف (~2.5 V) تنفتح القناتان معاً للحظة وتسمحان بمرور نبضة قصر.',
          en: 'The gates of the top P-MOS (on +5 V) and bottom N-MOS (on 0 V) receive V_in together, while their joined Drains provide V_out. At V_in = 0 V, only the P-MOS conducts (V_GS = −5 V), pulling V_out to +5 V with zero leakage to ground. At V_in = +5 V, only the N-MOS conducts, pulling V_out to 0 V, still with I_static ≈ 0. Only around the midpoint (~2.5 V) are both channels cracked open together, letting a brief cross-current pulse slip through.',
        },
        components: ['2N7000 (N-MOS)', 'BS250 (P-MOS)', '5V'],
      },
      {
        id: 'shoot-through-trap',
        pageRef: 'Exp. 4B · Temps mort',
        title: { fr: 'Protection par Temps Mort (Dead-Time)', ar: 'الحماية بالزمن الميت (Dead-Time)', en: 'Dead-Time Protection' },
        summary: {
          fr: 'Désactivez puis réactivez le temps mort à mi-course (V_in = 2,5 V) pour observer la suppression immédiate du pic destructeur.',
          ar: 'أوقف ثم أعد تفعيل الزمن الميت عند منتصف المسار (V_in = 2.5 V) لتشاهد اختفاء نبضة القصر المدمّرة فوراً.',
          en: 'Turn dead-time protection off and back on at mid-swing (V_in = 2.5 V) to watch the destructive current spike vanish immediately.',
        },
        howItWorks: {
          fr: 'Dans un demi-pont de puissance, on ne relie jamais les deux grilles sur un même fil : le circuit pilote commande séparément le MOSFET du haut et celui du bas. Au moment du basculement (vers 2,5 V), le « Dead-Time » retarde l’allumage du second transistor de quelques centaines de nanosecondes. Le premier a ainsi le temps de vider sa grille et de se fermer complètement avant l’ouverture de l’autre, supprimant le court-circuit +V → GND.',
          ar: 'في نصف جسر القدرة، لا نوصل البوابتين بسلك واحد أبداً؛ بل تقود دارة التشغيل MOSFET العلوي والسفلي بشكل مستقل. وعند لحظة التبديل (قرب 2.5 V)، يؤخّر «الزمن الميت» تشغيل الترانزستور الثاني بضع مئات من النانوثانية، فيمنح الأول وقتاً كافياً لتفريغ بوابته والإغلاق تماماً قبل أن يفتح الآخر، مما يمنع قصر +V → GND.',
          en: 'In a power half-bridge, the two gates never share a single wire — the driver chip controls the top and bottom MOSFETs separately. At the switching instant (around 2.5 V), dead-time holds off turning on the second transistor by a few hundred nanoseconds. That gives the first transistor time to drain its gate and shut completely before the other opens, eliminating the +V → GND short.',
        },
        components: ['Half-Bridge', 'Driver Dead-Time', 'Shunt'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans un inverseur CMOS alimenté en +5 V, à quel moment la consommation électrique atteint-elle un pic brutal ?',
        ar: 'في بوابة CMOS المغذاة بـ +5V، متى يقفز استهلاك التيار إلى ذروة مفاجئة؟',
        en: 'In a +5 V CMOS inverter, when does supply current spike dramatically?',
      },
      options: [
        { fr: 'Quand V_in = 0 V fixe', ar: 'عند ثبات الدخل على 0V', en: 'When V_in sits steady at 0 V' },
        { fr: 'Quand V_in = +5 V fixe', ar: 'عند ثبات الدخل على +5V', en: 'When V_in sits steady at +5 V' },
        { fr: 'Pendant le passage par V_in ≈ 2,5 V (basculement)', ar: 'أثناء عبور الدخل لنقطة المنتصف ≈ 2.5V', en: 'While V_in crosses the ~2.5 V midpoint during switching' },
      ],
      correctIndex: 2,
      explanation: {
        fr: 'Aux extrêmes (0 V et 5 V), l’un des deux MOSFETs est complètement fermé, donc aucun courant ne traverse le pont. C’est uniquement au passage par le milieu (V_in ≈ 2,5 V) que P-MOS et N-MOS conduisent ensemble : c’est exactement pour cette raison qu’un processeur chauffe davantage quand on augmente sa fréquence !',
        ar: 'عند الطرفين (0 V و 5 V) يكون أحد الترانزستورين مغلقاً تماماً، فلا يعبر أي تيار في الجسر. وفقط عند العبور بالمنتصف (V_in ≈ 2.5 V) يوصّل P-MOS و N-MOS معاً؛ ولهذا السبب بالضبط تزداد سخونة المعالجات كلما رفعنا ترددها!',
        en: 'At the rails (0 V and 5 V), one of the two MOSFETs is completely shut off, so zero current crosses the bridge. Only while passing through the middle (V_in ≈ 2.5 V) do P-MOS and N-MOS conduct together — which is the exact reason a processor runs hotter when you raise its clock speed!',
      },
    },
    teacherNote: {
      fr: 'Lien concret avec l’informatique : des milliards de paires P-MOS + N-MOS basculent chaque seconde dans votre processeur. Des transitions plus rapides réduisent justement le temps passé dans cette zone de court-circuit.',
      ar: 'ربط ملموس بالحوسبة — تبدّل مليارات الأزواج من P-MOS + N-MOS حالتها كل ثانية داخل معالجك. وكلما كانت الانتقالات أسرع، قلّ الزمن الضائع داخل منطقة القصر هذه.',
      en: 'Real-world computing link — billions of P-MOS + N-MOS pairs switch every second inside your CPU. Faster edges shrink the time spent crossing that short-circuit zone.',
    },
  },
  {
    id: 5,
    slug: 'gate-charge-pwm',
    pageRef: 'Module 5 · R_G & Plateau Miller',
    title: {
      fr: '5. Résistance de grille R_G, Plateau de Miller & PWM rapide',
      ar: '٥. مقاومة البوابة R_G ومنطقة ميلر في التبديل السريع PWM',
      en: '5. Gate Resistor R_G, Miller Plateau & Fast PWM Switching',
    },
    subtitle: {
      fr: 'En haute fréquence, charger et décharger C_iss exige de vrais ampères transitoires',
      ar: 'في الترددات العالية، يتطلب شحن البوابة C_iss وتفريغها تياراً لحظياً حقيقياً',
      en: 'At high frequencies, charging and discharging C_iss demands real peak amps',
    },
    analogyTitle: {
      fr: 'Analogie : gonfler vite une chambre à air (t = R_G × C_iss)',
      ar: 'التشبيه: نفخ حجرة هوائية بسرعة (t = R_G × C_iss)',
      en: 'Analogy: Inflating an Air Bladder Fast (t = R_G × C_iss)',
    },
    analogyText: {
      fr: 'Au repos, cette poche de grille ne consomme rien. Mais si vous voulez ouvrir et fermer la vanne 25 000 fois par seconde (25 kHz), il faut la remplir puis la vider à chaque cycle ! Un tuyau trop étroit (R_G = 1 kΩ) freine la manœuvre : la vanne passe beaucoup de temps entrouverte et chauffe fort.',
      ar: 'في حالة السكون، لا تستهلك حجرة البوابة شيئاً. لكن إذا أردت فتح الصمّام وإغلاقه 25,000 مرة في الثانية (25 kHz)، فلا بد من ملئه وتفريغه في كل دورة! وإذا كان الأنبوب ضيقاً جداً (R_G = 1 kΩ)، تتباطأ الحركة فيبقى الصمّام نصف مفتوح مدة طويلة ويسخن بقوة.',
      en: 'At rest, this gate pocket consumes nothing. But if you want to snap the valve open and shut 25,000 times per second (25 kHz), you have to fill and empty it on every cycle! Too narrow a pipe (R_G = 1 kΩ) slows the motion down — the valve spends way too long half-open and heats up badly.',
    },
    theory: [
      {
        fr: 'On entend souvent dire qu’un « MOSFET ne consomme rien sur sa grille ». Ce n’est vrai qu’en continu ! À chaque basculement PWM, le circuit pilote doit envoyer un pic de courant I_pic = V_drv / R_G pour charger C_iss et passer le plateau de Miller Q_gd.',
        ar: 'كثيراً ما يُقال إن «بوابة الـ MOSFET لا تستهلك أي تيار» — وهذا صحيح في التيار المستمر فقط! عند كل تبديل PWM، يجب على دارة القيادة دفع نبضة تيار I_pic = V_drv / R_G لشحن C_iss وتجاوز هضبة ميلر Q_gd.',
        en: 'You often hear that “a MOSFET draws zero gate current.” That is only true at steady DC! On every PWM edge, the driver must push a current pulse I_pic = V_drv / R_G to charge C_iss and cross the Miller plateau Q_gd.',
      },
      {
        fr: 'Avec R_G = 10 à 47 Ω et un pilote adapté, le transistor bascule en ~50 ns et chauffe très peu. À l’inverse, avec R_G = 1 kΩ à 50 kHz, les fronts deviennent mous et la température s’envole.',
        ar: 'باستخدام مقاومة R_G بين 10 و 47 Ω مع مشغّل مناسب، ينقلب الترانزستور خلال ~50 ns ولا يسخن تقريباً. وعلى العكس، مع R_G = 1 kΩ عند 50 kHz، تصبح الحواف بطيئة وترتفع الحرارة بشدة.',
        en: 'With R_G = 10 to 47 Ω and a proper driver, the transistor switches in ~50 ns and stays cool. Conversely, with R_G = 1 kΩ at 50 kHz, the edges turn sluggish and temperature skyrockets.',
      },
    ],
    formula: 't_sw ≈ R_G × C_eff  |  I_pic = V_drv / R_G',
    formulaVars: [
      { symbol: 'R_G', meaning: { fr: 'Résistance série de grille (amortissement)', ar: 'مقاومة البوابة التسلسلية', en: 'Series gate drive resistor' }, unit: 'Ω' },
      { symbol: 'Q_g', meaning: { fr: 'Charge totale de grille à injecter', ar: 'الشحنة الكلية المطلوبة للبوابة', en: 'Total gate charge' }, unit: 'nC' },
      { symbol: 'f_PWM', meaning: { fr: 'Fréquence de découpage PWM', ar: 'تردد نبضات PWM', en: 'PWM switching frequency' }, unit: 'kHz' },
    ],
    examples: [
      {
        id: 'pwm-gate-drive',
        pageRef: 'Exp. 5A · Plateau Miller',
        title: { fr: 'Effet de R_G à l’oscilloscope (25 kHz)', ar: 'تأثير R_G على راسم الإشارة (25 kHz)', en: 'Scope View: R_G & Miller Plateau' },
        summary: {
          fr: 'Montez R_G de 10 Ω à 1 kΩ et observez l’arrondissement du signal V_GS et l’explosion des pertes de commutation.',
          ar: 'ارفع R_G من 10 Ω إلى 1 kΩ وراقب كيف تتقوّس حافة الإشارة V_GS وكيف تقفز خسائر التبديل.',
          en: 'Increase R_G from 10 Ω to 1 kΩ and watch the V_GS waveform round off while switching losses surge.',
        },
        howItWorks: {
          fr: 'La résistance série R_G forme un filtre RC avec la capacité de grille C_iss. À chaque front PWM, le pilote 10 V charge ou vide cette capacité avec un courant maximal limité à I_pic = 10 V / R_G. Sur le plateau de Miller (vers 4–5 V), le courant sert surtout à faire basculer V_DS. Si R_G est grande (1 kΩ), ce passage s’étire et fait chauffer le MOSFET à chaque cycle.',
          ar: 'تكوّن المقاومة التسلسلية R_G مرشّح RC مع سعة البوابة C_iss. عند كل حافة PWM، يقوم المشغّل ذو الـ 10 V بشحن هذه السعة أو تفريغها بتيار أقصاه I_pic = 10 V / R_G. وعلى هضبة ميلر (قرب 4–5 V)، يُستهلك معظم التيار في قلب الجهد V_DS. وإذا كانت R_G كبيرة (1 kΩ)، تطول هذه المرحلة ويسخن الـ MOSFET في كل دورة.',
          en: 'The series resistor R_G forms an RC filter with the gate capacitance C_iss. On each PWM edge, the 10 V driver charges or drains that capacitance with peak current capped at I_pic = 10 V / R_G. Along the Miller plateau (around 4–5 V), most of that current goes into swinging V_DS. If R_G is large (1 kΩ), this transition stretches out and heats the MOSFET every cycle.',
        },
        components: ['IRLZ44N', 'R_G (10Ω..1k)', 'Driver 10V', 'PWM'],
      },
      {
        id: 'motor-pwm-mosfet',
        pageRef: 'Exp. 5B · Variateur Moteur',
        title: { fr: 'Variateur moteur 12 V à haut rendement', ar: 'متحكّم سرعة محرك 12 V عالي الكفاءة', en: 'High-Efficiency 12 V Motor Controller' },
        summary: {
          fr: 'Réglez le rapport cyclique (10–100 %) et la fréquence PWM pour contrôler un moteur 12 V sans chaleur.',
          ar: 'اضبط نسبة التشغيل (10–100%) وتردد PWM للتحكّم في محرك 12 V من دون حرارة.',
          en: 'Adjust the duty cycle (10–100%) and PWM frequency to drive a 12 V motor smoothly without wasting heat.',
        },
        howItWorks: {
          fr: 'À 25 kHz (inaudible), le MOSFET alterne vite entre bloqué (0 perte) et grand ouvert (V_DS ≈ 0 V). Le moteur reçoit une tension moyenne de D × 12 V, tandis que sa propre bobine lisse naturellement le courant. Quand le MOSFET se ferme, la diode Schottky placée sur le moteur offre une boucle de retour au courant inductif et protège le Drain des surtensions.',
          ar: 'عند تردد 25 kHz (غير مسموع)، يتناوب الـ MOSFET بسرعة بين القطع الكامل (بلا خسارة) والفتح التام (V_DS ≈ 0 V). يتلقى المحرك جهداً متوسطاً قدره D × 12 V، بينما يقوم ملفّ المحرك نفسه بتنعيم التيار طبيعياً. وعند إغلاق الـ MOSFET، توفّر دايود شوتكي الموصولة على المحرك مسار عودة لتيار الحث وتحمي المصرف من ارتفاعات الجهد المفاجئة.',
          en: 'At 25 kHz (above hearing), the MOSFET switches briskly between cut off (zero loss) and wide open (V_DS ≈ 0 V). The motor sees an average voltage of D × 12 V, while its own winding naturally smooths out the current. When the MOSFET turns off, the Schottky diode across the motor gives the inductive current a safe return loop and protects the Drain from voltage spikes.',
        },
        components: ['IRLZ44N', 'Moteur 12V', 'Diode Schottky'],
      },
    ],
    prediction: {
      question: {
        fr: 'Vous pilotez un gros MOSFET à 80 kHz avec une résistance de grille trop élevée (R_G = 1 kΩ). Que constatez-vous ?',
        ar: 'تقود MOSFET قدرة بتردد 80 kHz بمقاومة بوابة كبيرة جداً (1 kΩ). ماذا سيحدث؟',
        en: 'You drive a large power MOSFET at 80 kHz through an oversized 1 kΩ gate resistor. What happens?',
      },
      options: [
        { fr: 'La grille est mieux protégée et le MOSFET reste glacé', ar: 'تُحمى البوابة ويبقى الترانزستور بارداً تماماً', en: 'The gate is safer and the MOSFET stays ice cold' },
        { fr: 'Les fronts lents laissent le MOSFET chauffer dans sa zone linéaire', ar: 'بطء الشحن والتفريغ يُبقي الترانزستور في المنطقة الخطية الساخنة', en: 'Slow edges trap the MOSFET in linear heating every cycle' },
        { fr: 'La fréquence PWM double automatiquement', ar: 'يتضاعف تردد PWM تلقائياً', en: 'PWM frequency doubles automatically' },
      ],
      correctIndex: 1,
      explanation: {
        fr: 'À 80 kHz, une période complète ne dure que 12,5 µs ! Avec R_G = 1 kΩ et C_iss = 2 nF, la transition dure environ τ ≈ 2 µs. Le MOSFET passe donc une grande part de chaque cycle à moitié ouvert, avec du courant et de la tension en même temps : il chauffe fort.',
        ar: 'عند تردد 80 kHz، لا تدوم الدورة الواحدة سوى 12.5 µs! وبمقاومة R_G = 1 kΩ وسعة C_iss = 2 nF، يستغرق الانتقال قرابة τ ≈ 2 µs. وهكذا يقضي الـ MOSFET جزءاً كبيراً من كل دورة وهو نصف مفتوح بوجود تيار وجهد معاً؛ فيسخن بشدة.',
        en: 'At 80 kHz, an entire period lasts just 12.5 µs! With R_G = 1 kΩ and C_iss = 2 nF, the transition takes roughly τ ≈ 2 µs. That leaves the MOSFET spending a big chunk of every cycle half-open, carrying both voltage and current at once — so it gets very hot.',
      },
    },
    teacherNote: {
      fr: 'Vrai rôle de R_G (10–47 Ω) : non pas ralentir le PWM, mais éviter que les pistes du circuit ne se mettent à osciller (ringing) lors des commutations rapides.',
      ar: 'الدور الحقيقي لـ R_G (10–47 Ω) — ليس إبطاء إشارة PWM، بل منع مسارات الدارة من التذبذب والرنين (ringing) أثناء التبديل السريع.',
      en: 'The real job of R_G (10–47 Ω) — not slowing PWM down, but stopping PCB traces from ringing during fast switching edges.',
    },
  },
  {
    id: 6,
    slug: 'flyback-and-body-diode',
    pageRef: 'Module 6 · Bobine & Body Diode',
    title: {
      fr: '6. Charges inductives, Roue libre & Diode de corps interne',
      ar: '٦. الأحمال الحثية ودايود الحماية والدايود الداخلي للترانزستور',
      en: '6. Inductive Loads, Flyback Diode & Internal Body Diode',
    },
    subtitle: {
      fr: 'Pourquoi tout MOSFET contient une diode parasite et comment dompter −L·dI/dt',
      ar: 'لماذا يحتوي كل MOSFET على دايود طفيلي داخلي، وكيف نكبح ارتفاع الجهد −L·dI/dt',
      en: 'Why every MOSFET hides a built-in diode, and how to tame −L·dI/dt spikes',
    },
    analogyTitle: {
      fr: 'Analogie : coup de bélier hydraulique & clapet de décharge',
      ar: 'التشبيه: مطرقة الماء وصمّام التنفيس',
      en: 'Analogy: Hydraulic Water Hammer & Relief Valve',
    },
    analogyText: {
      fr: 'Une bobine ou un moteur a de l’inertie, comme l’eau lancée à toute vitesse dans un long tuyau. Si le MOSFET coupe le courant en quelques nanosecondes, la pression explose (un « coup de bélier » qui dépasse 80 V) ! La diode de roue libre offre alors un circuit de décharge doux pour évacuer cette énergie sans danger.',
      ar: 'يملك الملف أو المحرك قصوراً ذاتياً، مثل الماء المندفع بسرعة داخل أنبوب طويل. فإذا قطع الـ MOSFET التيار خلال بضع نانوثوانٍ، ينفجر الضغط («مطرقة مائية» تتجاوز 80 V)! عندها توفّر دايود الحماية مسار تفريغ سلساً لتبديد هذه الطاقة بأمان.',
      en: 'A coil or motor has momentum, just like water racing through a long pipe. If the MOSFET cuts the current in nanoseconds, pressure spikes wildly (a “water hammer” well past 80 V)! A flyback diode provides a smooth bypass path to bleed that energy off safely.',
    },
    theory: [
      {
        fr: 'Par construction interne (le silicium du corps est relié à la Source sur un N-MOS), tout MOSFET de puissance renferme une vraie diode entre Source (anode) et Drain (cathode) : c’est la « Body Diode ».',
        ar: 'بحكم تركيبه الداخلي (حيث يتصل جسم السيليكون بالمنبع في N-MOS)، يضمّ كل MOSFET قدرة دايوداً حقيقياً بين المنبع (المصعد) والمصرف (المهبط) يُسمّى «Body Diode».',
        en: 'By internal construction (the silicon body connects to Source in an N-MOS), every power MOSFET contains a real diode from Source (anode) to Drain (cathode) — the “Body Diode”.',
      },
      {
        fr: 'Quand on commande une bobine (relais, électrovanne, moteur), on place toujours une diode de roue libre en parallèle. Elle absorbe le pic de coupure V = −L × (dI/dt) avant qu’il n’atteigne la tension d’avalanche V_(BR)DSS du MOSFET.',
        ar: 'عند قيادة ملف حثّي (مرحّل، أو صمّام كهربائي، أو محرك)، نضع دائماً دايود حماية على التوازي معه. فهي تمتص ذروة الفصل V = −L × (dI/dt) قبل أن تبلغ جهد الانهيار V_(BR)DSS للـ MOSFET.',
        en: 'Whenever you drive a coil (relay, solenoid, or motor), always wire a flyback diode across it. It absorbs the turn-off spike V = −L × (dI/dt) before it hits the MOSFET’s avalanche rating V_(BR)DSS.',
      },
    ],
    formula: 'V_pic = V_CC − L × (dI / dt)',
    formulaVars: [
      { symbol: 'L', meaning: { fr: 'Inductance de la bobine ou du moteur', ar: 'محاثة الملف أو المحرك', en: 'Coil or motor inductance' }, unit: 'mH' },
      { symbol: 'dI/dt', meaning: { fr: 'Rapidité de coupure du MOSFET', ar: 'سرعة قطع التيار عند الإغلاق', en: 'Turn-off current slew rate' }, unit: 'A/µs' },
      { symbol: 'D_body', meaning: { fr: 'Diode intrinsèque S → D intégrée', ar: 'الدايود الداخلي من S إلى D', en: 'Intrinsic S → D body diode' }, unit: '≈0.7 V' },
    ],
    examples: [
      {
        id: 'inductive-flyback',
        pageRef: 'Exp. 6A · Roue libre',
        title: { fr: 'Coupure de bobine avec / sans diode', ar: 'فصل ملف حثي مع وبدون دايود حماية', en: 'Coil Turn-Off: With vs. Without Flyback Diode' },
        summary: {
          fr: 'Retirez la diode de roue libre 1N5819 pour voir le pic de Drain bondir au-delà de 90 V à la coupure du MOSFET.',
          ar: 'أزل دايود الحماية 1N5819 لترى جهد المصرف يقفز إلى أكثر من 90 V لحظة إغلاق الـ MOSFET.',
          en: 'Remove the 1N5819 flyback diode to watch the Drain spike shoot past 90 V when the MOSFET switches off.',
        },
        howItWorks: {
          fr: 'Quand le MOSFET conduit, le courant traverse la bobine vers la masse et accumule de l’énergie magnétique. À la seconde où la grille retombe à 0 V, la bobine refuse d’arrêter le courant et inverse sa tension (V = −L·dI/dt) : le Drain grimpe bien au-dessus de +12 V. Avec la diode 1N5819 sur la bobine, elle conduit dès +12,4 V et fait tourner le courant en boucle en douceur. Sans elle, le pic dépasse 90 V et force le MOSFET en avalanche.',
          ar: 'عندما يوصّل الـ MOSFET، يمر التيار عبر الملف نحو الأرضي ويخزّن طاقة مغناطيسية. وفي اللحظة التي يهبط فيها جهد البوابة إلى 0 V، يرفض الملف إيقاف التيار ويعكس قطبيته (V = −L·dI/dt)؛ فيقفز جهد المصرف أعلى بكثير من +12 V. مع وجود الدايود 1N5819 على الملف، يبدأ بالتوصيل عند +12.4 V ويدوّر التيار في حلقة بسلاسة. ومن دونه، تتجاوز الذروة 90 V وتُدخل الـ MOSFET في انهيار الانهيال.',
          en: 'While the MOSFET conducts, current flows through the coil to ground and stores magnetic energy. The instant the gate drops to 0 V, the coil resists stopping the current and flips its voltage (V = −L·dI/dt), shooting the Drain far above +12 V. With the 1N5819 diode across the coil, it starts conducting at +12.4 V and circulates current smoothly. Without it, the spike tops 90 V and pushes the MOSFET into avalanche.',
        },
        components: ['IRF540N', 'Bobine Relais 12V', '1N5819 Flyback'],
      },
      {
        id: 'body-diode-conduction',
        pageRef: 'Exp. 6B · Diode de Corps',
        title: { fr: 'Conduction inverse par la Body Diode', ar: 'التوصيل العكسي عبر Body Diode', en: 'Reverse Conduction via the Body Diode' },
        summary: {
          fr: 'Même avec V_GS = 0 V (grille coupée !), appliquez une tension positive sur la Source (ou inversez Drain/Source) : la diode interne conduit à ~0,7 V.',
          ar: 'حتى مع V_GS = 0 V (البوابة مقطوعة تماماً!)، طبّق جهداً موجباً على المنبع (أو اعكس المصرف والمنبع) — يوصّل الدايود الداخلي عند ~0.7 V.',
          en: 'Even with V_GS = 0 V (gate completely off!), apply positive voltage to the Source (or swap Drain and Source) — the internal diode conducts at ~0.7 V.',
        },
        howItWorks: {
          fr: 'En interne, le boîtier silicium d’un N-MOS est relié à sa broche Source, ce qui forme une jonction PN (anode en S, cathode en D) en parallèle du canal. Si la Source devient plus positive que le Drain d’environ 0,7 V, cette « Body Diode » laisse passer le courant de S vers D, même si V_GS = 0 V ! Un MOSFET seul ne bloque donc le courant que dans un seul sens.',
          ar: 'داخلياً، يتصل جسم السيليكون في N-MOS برجل المنبع، مما يشكّل وصلة PN (مصعدها في S ومهبطها في D) على التوازي مع القناة. فإذا أصبح المنبع أعلى موجبية من المصرف بنحو 0.7 V، يسمح هذا الـ «Body Diode» بمرور التيار من S إلى D حتى لو كان V_GS = 0 V! لذلك لا يمنع MOSFET واحد التيار إلا في اتجاه واحد.',
          en: 'Inside an N-MOS, the silicon body is tied to the Source pin, creating a PN junction (anode at S, cathode at D) in parallel with the channel. If Source sits roughly 0.7 V more positive than Drain, this “Body Diode” lets current pass from S to D even when V_GS = 0 V! A single MOSFET can therefore block current in one direction only.',
        },
        components: ['IRF540N', 'Charge R', 'Test Inverse'],
      },
    ],
    prediction: {
      question: {
        fr: 'Vous essayez de couper un courant continu allant de Source vers Drain en mettant V_GS = 0 V sur un MOSFET seul. Pourquoi le courant passe-t-il quand même ?',
        ar: 'تحاول منع تيار يسير من المنبع S نحو المصرف D بجعل V_GS = 0V في MOSFET واحد. لماذا يستمر التيار بالمرور؟',
        en: 'You try to block reverse current flowing from Source to Drain by holding V_GS = 0 V on a single N-MOSFET. Why does current still flow?',
      },
      options: [
        { fr: 'Parce que V_GS = 0 V ouvre le canal N', ar: 'لأن V_GS = 0V يفتح القناة N', en: 'Because V_GS = 0 V turns the N-channel ON' },
        { fr: 'Parce que la Body Diode interne laisse passer de S vers D', ar: 'لأن الدايود الداخلي (Body Diode) يمرر التيار في اتجاه S → D', en: 'Because the intrinsic Body Diode conducts freely from S to D' },
        { fr: 'Parce que la grille fuit vers le Drain', ar: 'لأن البوابة تسرّب للمصرف', en: 'Because the gate leaks into the Drain' },
      ],
      correctIndex: 1,
      explanation: {
        fr: 'La Body Diode est toujours présente dans un MOSFET à 3 broches : de S vers D, elle conduit comme une diode classique même lorsque la grille est à 0 V. Pour bloquer dans les deux sens (dans un BMS de batterie par exemple), on monte deux MOSFETs dos à dos.',
        ar: 'يكون الـ Body Diode حاضراً دائماً داخل MOSFET ذي 3 أرجل؛ ومن S إلى D يوصّل كأي دايود عادي حتى لو كانت البوابة عند 0 V. ولمنع التيار في الاتجاهين (مثلاً في نظام إدارة البطارية BMS)، نركّب ترانزستوري MOSFET ظهرًا لظهر.',
        en: 'The Body Diode is always present in a 3-pin MOSFET — from S to D, it conducts like an ordinary diode even when the gate sits at 0 V. To block current in both directions (such as in a battery BMS), you wire two MOSFETs back-to-back.',
      },
    },
    teacherNote: {
      fr: 'Astuce utile : dans les convertisseurs modernes et les ponts en H, on profite de cette Body Diode comme roue libre naturelle pendant le temps mort, avant de réactiver le canal !',
      ar: 'معلومة مفيدة — في المحوّلات الحديثة وجسور H، نستفيد من هذا الـ Body Diode كحماية طبيعية خلال الزمن الميت قبل إعادة تفعيل القناة!',
      en: 'Handy trick — in modern converters and H-bridges, that Body Diode serves as built-in freewheeling during dead-time right before the channel turns back on!',
    },
  },
  {
    id: 7,
    slug: 'mosfet-boost-dcdc',
    pageRef: 'Module 7 · Hacheur Élévateur Boost',
    title: {
      fr: '7. Convertisseur Élévateur (Boost DC-DC) à MOSFET',
      ar: '٧. محوّل رفع الجهد (Boost DC-DC) بالـ MOSFET',
      en: '7. MOSFET DC-DC Boost Converter (Step-Up)',
    },
    subtitle: {
      fr: 'Stocker l’énergie dans la bobine puis l’additionner à la batterie via Schottky',
      ar: 'تخزين الطاقة في الملف ثم إضافتها إلى البطارية عبر دايود شوتكي',
      en: 'Store energy in an inductor coil, then stack it on top of the battery via a Schottky diode',
    },
    analogyTitle: {
      fr: 'Analogie : l’élan du bélier pour hisser l’eau plus haut',
      ar: 'التشبيه: اندفاع المطرقة المائية لرفع الماء إلى مستوى أعلى',
      en: 'Analogy: Water-Ram Momentum to Lift Water Higher',
    },
    analogyText: {
      fr: 'Quand le MOSFET est fermé (rapport D), le courant prend de l’élan dans la bobine L vers la masse. Dès que le MOSFET coupe (1 − D), l’élan de la bobine force le passage par la diode Schottky et s’ajoute à V_in : le condensateur de sortie grimpe alors à 12 V ou 20 V !',
      ar: 'عندما يغلق الـ MOSFET المسار (نسبة D)، يكتسب التيار اندفاعاً داخل الملف L نحو الأرضي. وبمجرد أن يفتح الـ MOSFET الدارة (1 − D)، يجبر اندفاع الملف التيار على العبور من خلال دايود شوتكي ويُضاف إلى V_in — عندها يرتفع جهد مكثف الخرج إلى 12 V أو 20 V!',
      en: 'While the MOSFET is closed (duty ratio D), current builds momentum through coil L toward ground. The instant the MOSFET opens (1 − D), that coil momentum pushes straight through the Schottky diode and adds onto V_in — pumping the output capacitor up to 12 V or 20 V!',
    },
    theory: [
      {
        fr: 'Voici le cousin moderne à haut rendement (> 90 %) du « Voleur de Joule » vu en filière BJT : une bobine L, un MOSFET à faible R_DS(on), une diode Schottky rapide et un condensateur de sortie.',
        ar: 'هذا هو النظير الحديث العالي الكفاءة (> 90%) لدائرة «سارق الجول» التي رأيناها في مسار BJT — ملف L، و MOSFET بمقاومة R_DS(on) منخفضة، ودايود شوتكي سريع، ومكثف خرج.',
        en: 'Meet the modern high-efficiency (> 90%) cousin of the BJT Joule Thief — an inductor L, a low-R_DS(on) MOSFET, a fast Schottky diode, and an output capacitor.',
      },
      {
        fr: 'En fonctionnement continu idéal, le rapport cyclique D (de 0 à 80 %) règle la tension selon V_out = V_in / (1 − D). Par exemple, avec V_in = 5 V et D = 60 %, on obtient V_out = 5 / (1 − 0,6) = 12,5 V !',
        ar: 'في التشغيل المستمر المثالي، تضبط نسبة التشغيل D (من 0 إلى 80%) جهد الخرج حسب العلاقة V_out = V_in / (1 − D). مثلاً، مع V_in = 5 V و D = 60% نحصل على V_out = 5 / (1 − 0.6) = 12.5 V!',
        en: 'In ideal continuous operation, duty cycle D (from 0 to 80%) sets the output voltage using V_out = V_in / (1 − D). For example, with V_in = 5 V and D = 60%, you get V_out = 5 / (1 − 0.6) = 12.5 V!',
      },
    ],
    formula: 'V_out = V_in / (1 − D)',
    formulaVars: [
      { symbol: 'V_in', meaning: { fr: 'Tension batterie d’entrée', ar: 'جهد الدخل من البطارية', en: 'Input supply voltage' }, unit: 'V' },
      { symbol: 'D', meaning: { fr: 'Rapport cyclique (temps ON du MOSFET)', ar: 'نسبة التشغيل PWM (Duty Cycle)', en: 'PWM Duty cycle (MOSFET ON share)' }, unit: '%' },
      { symbol: 'V_out', meaning: { fr: 'Tension régulée en sortie', ar: 'الجهد المرفوع على المكثف', en: 'Boosted output voltage' }, unit: 'V' },
    ],
    examples: [
      {
        id: 'dc-boost-converter',
        pageRef: 'Exp. 7A · Boost 5→15V',
        title: { fr: 'Élévateur DC-DC 5 V → 15 V régulé', ar: 'رافع جهد DC-DC من 5V إلى 15V', en: '5 V → 15 V Boost Converter' },
        summary: {
          fr: 'Ajustez V_in et le rapport cyclique D pour élever la tension et observer la loi V_in / (1 − D) en direct à l’oscilloscope.',
          ar: 'اضبط V_in ونسبة التشغيل D لرفع الجهد ومراقبة القانون V_in / (1 − D) مباشرة على راسم الإشارة.',
          en: 'Adjust V_in and duty cycle D to boost the voltage and watch the V_in / (1 − D) law unfold live on the scope.',
        },
        howItWorks: {
          fr: 'Chaque cycle PWM se déroule en deux temps. D’abord, MOSFET ON (durée D·T) : la bobine de 100 µH est reliée à la masse, son courant augmente et stocke de l’énergie magnétique pendant que la Schottky bloque pour retenir la charge du condensateur 470 µF. Ensuite, MOSFET OFF : la bobine inverse sa tension, s’additionne à V_in et pousse le courant à travers la Schottky pour élever V_out jusqu’à V_in / (1 − D).',
          ar: 'تجري كل دورة PWM على مرحلتين. أولاً، حالة MOSFET ON (بمدة D·T) — يُوصل الملف 100 µH بالأرضي، فيتزايد تياره ويخزّن طاقة مغناطيسية بينما تحجب دايود شوتكي الرجوع لتحتفظ بشحنة المكثف 470 µF. ثانياً، حالة MOSFET OFF — يعكس الملف جهده، ويُجمع مع V_in، ثم يدفع التيار عبر الشوتكي ليرتفع V_out إلى V_in / (1 − D).',
          en: 'Each PWM cycle unfolds in two stages. First, MOSFET ON (duration D·T) — the 100 µH coil is connected to ground, ramping up its current and storing magnetic energy while the Schottky blocks reverse flow to hold the 470 µF capacitor charged. Second, MOSFET OFF — the coil flips its voltage, adds onto V_in, and pushes current through the Schottky to boost V_out up to V_in / (1 − D).',
        },
        components: ['IRLZ44N', 'Inductance 100 µH', '1N5819 Schottky', '470 µF'],
      },
      {
        id: 'strobe-driver',
        pageRef: 'Exp. 7B · Rampe LEDs',
        title: { fr: 'Alimentation haute tension pour LEDs en série', ar: 'تغذية عالية الجهد لمصابيح LED على التوالي', en: 'High-Voltage Supply for Series LEDs' },
        summary: {
          fr: 'Montez D au-delà de 65 % à partir d’une batterie 3,7 V Li-Ion pour dépasser le seuil d’une branche de 3 LEDs blanches (≈ 10 V).',
          ar: 'ارفع D فوق 65% انطلاقاً من بطارية 3.7 V Li-Ion لتتخطى عتبة فرع من 3 لمبات LED بيضاء (≈ 10 V).',
          en: 'Raise D past 65% from a single 3.7 V Li-Ion cell to clear the voltage threshold of a 3-white-LED string (~10 V).',
        },
        howItWorks: {
          fr: 'Trois LEDs blanches en série demandent environ 3 × 3,2 V = 9,6 V pour s’allumer, soit presque trois fois une batterie Li-Ion de 3,7 V. En montant le rapport cyclique D au-dessus de 65 %, la bobine de 47 µH stocke assez d’énergie à chaque phase ON pour hisser la sortie au-delà de 10 V en phase OFF et alimenter toute la rangée de LEDs.',
          ar: 'تحتاج ثلاث لمبات LED بيضاء على التوالي إلى نحو 3 × 3.2 V = 9.6 V كي تضيء، أي ما يقارب ثلاثة أضعاف بطارية الليثيوم 3.7 V. وعند رفع نسبة التشغيل D فوق 65%، يخزّن الملف 47 µH طاقة كافية في كل مرحلة تشغيل ON لرفع الخرج فوق 10 V خلال مرحلة الفصل OFF وتغذية صف المصابيح بأكمله.',
          en: 'Three white LEDs in series require about 3 × 3.2 V = 9.6 V to light — nearly three times what a 3.7 V Li-Ion cell provides. Pushing duty cycle D above 65% lets the 47 µH coil store enough energy during each ON phase to lift the output past 10 V during the OFF phase and power the whole LED string.',
        },
        components: ['MOSFET N-CH', 'Bobine 47 µH', '3×LED Blanches'],
      },
    ],
    prediction: {
      question: {
        fr: 'Un hacheur Boost reçoit V_in = 5 V avec un rapport cyclique D = 75 % (le MOSFET est ON 75 % du temps). Quelle tension idéale V_out obtient-on ?',
        ar: 'محوّل Boost يستقبل 5V بنسبة نبض D = 75%. ما هو الجهد المثالي الناتج V_out؟',
        en: 'A Boost converter takes V_in = 5 V at D = 75% duty cycle. What ideal output voltage V_out does it produce?',
      },
      options: [
        { fr: '3,75 V (5 × 0,75)', ar: '3.75 فولت (5 × 0.75)', en: '3.75 V (5 × 0.75)' },
        { fr: '10,0 V', ar: '10.0 فولت', en: '10.0 V' },
        { fr: '20,0 V (5 / (1 − 0,75))', ar: '20.0 فولت (5 ÷ 0.25)', en: '20.0 V (5 / (1 − 0.75))' },
      ],
      correctIndex: 2,
      explanation: {
        fr: 'D’après V_out = V_in / (1 − D), pour D = 0,75 on obtient 1 − D = 0,25, donc 5 V / 0,25 = 20 V ! (En pratique, si D approche 95 %, les pertes internes de la bobine freinent la montée.)',
        ar: 'وفقاً للعلاقة V_out = V_in / (1 − D)، عندما تكون D = 0.75 نحصل على 1 − D = 0.25، أي 5 V / 0.25 = 20 V! (وعملياً، إذا اقتربت D من 95%، تحدّ المقاومة الداخلية للملف من الصعود.)',
        en: 'Using V_out = V_in / (1 − D), with D = 0.75 we get 1 − D = 0.25, so 5 V / 0.25 = 20 V! (In practice, as D approaches 95%, internal coil losses hold the voltage back.)',
      },
    },
    teacherNote: {
      fr: 'Consigne de sécurité : ne faites jamais tourner un convertisseur Boost à vide sans boucle de régulation ni charge. Sans consommateur en sortie, la tension grimpe jusqu’au claquage du condensateur ou du MOSFET.',
      ar: 'إرشاد أمان — لا تشغّل محوّل Boost أبداً على الفراغ دون حلقة تنظيم أو حمل؛ فمن دون مستهلك على المخرج، يرتفع الجهد باستمرار حتى ينفجر المكثف أو ينهار الـ MOSFET.',
      en: 'Safety reminder — never run an unregulated boost converter completely unloaded. With nothing at the output to absorb the energy, voltage climbs until the capacitor or MOSFET breaks down.',
    },
  },
  {
    id: 8,
    slug: 'hbridge-and-linear-load',
    pageRef: 'Module 8 · Pont en H & Charge DC',
    title: {
      fr: '8. Pont en H à 4 MOSFETs & Charge Électronique Linéaire',
      ar: '٨. جسر H بأربعة MOSFETs والحِمل الإلكتروني الخطي',
      en: '8. 4-MOSFET H-Bridge Motor Drive & Linear Current Sink',
    },
    subtitle: {
      fr: 'Inverser la rotation d’un moteur ou réguler un courant constant au milliampère près',
      ar: 'عكس دوران المحرك أو تثبيت تيار مستمر بدقة تصل إلى الملّي أمبير',
      en: 'Reverse motor rotation or hold a constant current accurate to the milliamp',
    },
    analogyTitle: {
      fr: 'Analogie : croisement de 4 vannes ou régulateur à contre-pression',
      ar: 'التشبيه: تقاطع 4 صمّامات أو منظّم بالضغط المعاكس',
      en: 'Analogy: 4-Valve Crossroad or Back-Pressure Regulator',
    },
    analogyText: {
      fr: 'En plaçant 4 vannes MOSFET en forme de « H » autour du moteur, ouvrir la diagonale Q1 + Q4 le fait tourner dans un sens, tandis qu’ouvrir Q2 + Q3 inverse le courant et le sens de rotation ! En mode Charge Électronique, un ampli-op règle finement V_GS pour garder le courant I_D rigoureusement fixe sur R_shunt.',
      ar: 'بوضع 4 صمّامات MOSFET على شكل حرف «H» حول المحرك، يؤدي فتح القطر Q1 + Q4 إلى دورانه في اتجاه، بينما يعكس فتح القطر Q2 + Q3 التيار واتجاه الدوران! أما في وضع الحِمل الإلكتروني، فيضبط مكبّر العمليات V_GS بدقة لإبقاء التيار I_D ثابتاً تماماً عبر R_shunt.',
      en: 'By arranging 4 MOSFET valves in an “H” around the motor, opening the Q1 + Q4 diagonal spins it one way, while opening Q2 + Q3 flips both current and rotation! In Electronic Load mode, an op-amp finely adjusts V_GS to keep I_D rock-steady across R_shunt.',
    },
    theory: [
      {
        fr: 'Le Pont en H réunit deux demi-ponts (P-MOS en haut Q1/Q2, N-MOS en bas Q3/Q4). Fermer Q1 + Q4 fait tourner le moteur en Avant ; fermer Q2 + Q3 le fait tourner en Arrière ; fermer les deux du bas (Q3 + Q4) met le moteur en court-circuit pour un freinage immédiat !',
        ar: 'يجمع جسر H بين نصفي جسر (P-MOS في الأعلى Q1/Q2 و N-MOS في الأسفل Q3/Q4). إغلاق Q1 + Q4 يدير المحرك للأمام؛ وإغلاق Q2 + Q3 يديره للخلف؛ أما إغلاق السفليين معاً (Q3 + Q4) فيقصر طرفي المحرك لإيقافه بفرملة فورية!',
        en: 'An H-Bridge pairs two half-bridges (top P-MOS Q1/Q2, bottom N-MOS Q3/Q4). Closing Q1 + Q4 drives Forward; closing Q2 + Q3 drives Reverse; and closing both bottom switches (Q3 + Q4) shorts the motor terminals for instant dynamic braking!',
      },
      {
        fr: 'Contrairement au montage BJT, un MOSFET piloté par ampli-op et résistance shunt R_shunt régule le courant sans erreur due au courant de base : I_D = V_ref / R_shunt exactement.',
        ar: 'على عكس دارة الـ BJT، فإن قيادة الـ MOSFET بمكبّر عمليات مع مقاومة قياس R_shunt ينظّم التيار دون أي خطأ ناتج عن تيار القاعدة — ليصبح I_D = V_ref / R_shunt بدقة تامة.',
        en: 'Unlike the BJT circuit, a MOSFET driven by an op-amp and shunt resistor R_shunt regulates current with zero base-current error — so I_D = V_ref / R_shunt holds accurately.',
      },
    ],
    formula: 'Avant: Q1+Q4  |  I_D = V_ref / R_shunt',
    formulaVars: [
      { symbol: 'Q1+Q4', meaning: { fr: 'Diagonale marche Avant (+ → −)', ar: 'القطر الأول: دوران للأمام', en: 'Forward diagonal (+ → −)' }, unit: 'FWD' },
      { symbol: 'Q2+Q3', meaning: { fr: 'Diagonale marche Arrière (− → +)', ar: 'القطر المعاكس: دوران للخلف', en: 'Reverse diagonal (− → +)' }, unit: 'REV' },
      { symbol: 'I_D', meaning: { fr: 'Courant constant régulé par shunt', ar: 'التيار الثابت المضبوط بالمقاومة', en: 'Shunt-regulated constant current' }, unit: 'A' },
    ],
    examples: [
      {
        id: 'h-bridge-motor',
        pageRef: 'Exp. 8A · Pont en H',
        title: { fr: 'Pont en H (Avant / Frein / Arrière)', ar: 'جسر H (أمام / فرملة / خلف)', en: '4-MOSFET H-Bridge (FWD / Brake / REV)' },
        summary: {
          fr: 'Commandez les 4 MOSFETs pour inverser la polarité sur le moteur DC ou activer le freinage magnétique instantané.',
          ar: 'تحكّم في ترانزستورات MOSFET الأربعة لعكس القطبية على محرك DC أو تفعيل الفرملة المغناطيسية اللحظية.',
          en: 'Drive the 4 MOSFETs to reverse polarity across the DC motor or engage instant magnetic braking.',
        },
        howItWorks: {
          fr: 'Le moteur forme la barre centrale du « H » entre deux branches verticales (P-MOS Q1/Q2 en haut sur +12 V, N-MOS Q3/Q4 en bas à 0 V). Fermer la diagonale Q1 + Q4 envoie le courant de gauche à droite (marche Avant). Fermer Q2 + Q3 inverse la polarité aux bornes du moteur (marche Arrière). Enfin, en mode Frein, Q3 et Q4 ferment tous deux les bornes du moteur à la masse : l’énergie de rotation se dissipe vite et le moteur s’arrête net.',
          ar: 'يشكّل المحرك العارضة الوسطى لحرف «H» بين فرعين عموديين (P-MOS Q1/Q2 في الأعلى على +12 V، و N-MOS Q3/Q4 في الأسفل عند 0 V). إغلاق القطر Q1 + Q4 يرسل التيار من اليسار إلى اليمين (أمام). وإغلاق Q2 + Q3 يعكس القطبية على طرفي المحرك (خلف). وأخيراً، في وضع الفرملة، يربط Q3 و Q4 كلا طرفي المحرك بالأرضي؛ فتتبدّد طاقة الدوران سريعاً ويتوقف المحرك فوراً.',
          en: 'The motor forms the crossbar of the “H” between two vertical legs (top P-MOS Q1/Q2 on +12 V, bottom N-MOS Q3/Q4 on 0 V). Closing diagonal Q1 + Q4 sends current left to right (Forward). Closing Q2 + Q3 flips polarity across the motor (Reverse). Finally, in Brake mode, both Q3 and Q4 tie the motor leads to ground — rotational energy dissipates fast and the motor stops dead.',
        },
        components: ['2×IRF9540 (P)', '2×IRF540 (N)', 'Moteur DC', '12V'],
      },
      {
        id: 'electronic-dc-load',
        pageRef: 'Exp. 8B · Charge Active',
        title: { fr: 'Charge électronique à courant constant', ar: 'حِمل إلكتروني بتيار ثابت', en: 'Constant-Current Electronic Load' },
        summary: {
          fr: 'Faites varier la tension de batterie testée (5 → 18 V) tout en maintenant le courant I_D parfaitement constant grâce au shunt 0,1 Ω.',
          ar: 'غيّر جهد البطارية المختبرة (5 → 18 V) مع الحفاظ على ثبات تيار I_D بدقة تامة بفضل مقاومة الشنت 0.1 Ω.',
          en: 'Vary the test battery voltage (5 → 18 V) while holding current I_D perfectly steady thanks to the 0.1 Ω shunt.',
        },
        howItWorks: {
          fr: 'Tout le courant de la batterie passe par le MOSFET IRFP250N puis par la résistance shunt de 0,1 Ω vers la masse. Cela crée une tension image V_shunt = I_D × 0,1 Ω. L’ampli-op LM358 la compare sans cesse à la consigne V_ref et ajuste la grille du MOSFET : même si la tension de la batterie monte ou baisse, V_DS absorbe l’écart et I_D reste figé exactement à V_ref / 0,1 Ω.',
          ar: 'يمرّ تيار البطارية كله عبر الـ MOSFET IRFP250N ثم عبر مقاومة القياس 0.1 Ω إلى الأرضي، مما يولّد جهداً مرآتياً V_shunt = I_D × 0.1 Ω. يقارنه مكبّر العمليات LM358 باستمرار مع القيمة المطلوبة V_ref ويضبط بوابة الـ MOSFET — وهكذا حتى لو ارتفع جهد البطارية أو انخفض، يمتص V_DS الفرق ويبقى I_D ثابتاً بدقة عند V_ref / 0.1 Ω.',
          en: 'All of the battery current flows through the IRFP250N MOSFET and then through the 0.1 Ω shunt resistor to ground, creating a proportional voltage V_shunt = I_D × 0.1 Ω. Op-amp LM358 constantly compares it to setpoint V_ref and adjusts the MOSFET gate — even as battery voltage rises or falls, V_DS absorbs the difference and I_D stays locked right at V_ref / 0.1 Ω.',
        },
        components: ['IRFP250N', 'AOP LM358', 'Shunt 0,1 Ω', 'Radiateur'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans un Pont en H, que se passe-t-il si vous fermez par erreur Q1 (haut gauche) et Q3 (bas gauche) en même temps ?',
        ar: 'في جسر H، ماذا يحدث إذا أغلقتَ عن طريق الخطأ Q1 (أعلى اليسار) و Q3 (أسفل اليسار) في الوقت نفسه؟',
        en: 'In an H-Bridge, what happens if you accidentally turn ON Q1 (top-left) and Q3 (bottom-left) at the exact same time?',
      },
      options: [
        { fr: 'Le moteur tourne deux fois plus vite', ar: 'يدور المحرك بسرعة مضاعفة', en: 'The motor spins twice as fast' },
        { fr: 'Court-circuit direct (Shoot-Through) de la batterie à travers Q1 et Q3 !', ar: 'قصر مباشر للبطارية عبر Q1 و Q3 يحرق الترانزستورات!', en: 'Dead short (Shoot-Through) across the battery through Q1 and Q3!' },
        { fr: 'Le moteur freine en douceur sans courant', ar: 'يتوقف المحرك بلطف دون تيار', en: 'The motor coasts to a gentle stop' },
      ],
      correctIndex: 1,
      explanation: {
        fr: 'Q1 et Q3 forment une ligne directe entre +12 V et 0 V. Comme leur résistance totale n’est que de ~0,08 Ω, un courant énorme traverse cette branche en court-circuit ! Règle absolue : n’activez jamais le haut et le bas d’un même bras en même temps.',
        ar: 'يشكّل Q1 و Q3 خطاً مستقيماً بين +12 V و 0 V. وبما أن مجموع مقاومتهما لا يتجاوز ~0.08 Ω، يندفع تيار هائل عبر هذا الفرع في حالة قصر مباشر! القاعدة الحديدية — لا تفعّل أبداً المفتاح العلوي والسفلي من الذراع نفسها في الوقت ذاته.',
        en: 'Q1 and Q3 create a direct path straight from +12 V to 0 V. Since their combined resistance is only ~0.08 Ω, massive short-circuit current surges down that leg! Ironclad rule — never enable top and bottom switches in the same vertical leg together.',
      },
    },
    teacherNote: {
      fr: 'Bilan BJT vs MOSFET : pour amplifier de petits signaux audio analogiques, le BJT reste très linéaire et simple. Pour commander de fortes puissances (> 1 A), le MOSFET l’emporte haut la main grâce à I_G ≈ 0 et R_DS(on) en milliohms.',
      ar: 'خلاصة BJT مقابل MOSFET — لتكبير الإشارات الصوتية التناظرية الصغيرة، يبقى الـ BJT خطياً وبسيطاً جداً. أما للتحكّم في القدرات الكبيرة (> 1 A)، فيتفوّق الـ MOSFET بجدارة بفضل I_G ≈ 0 ومقاومة R_DS(on) بالملّي أوم.',
      en: 'BJT vs. MOSFET summary — to amplify small analog audio signals, a BJT remains simple and smooth. For switching heavy power (> 1 A), the MOSFET wins hands down thanks to I_G ≈ 0 and milliohm R_DS(on).',
    },
  },
];
