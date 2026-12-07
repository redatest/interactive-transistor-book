import { ChapterDef } from '../types';

export const MOSFET_CHAPTERS: ChapterDef[] = [
  {
    id: 1,
    slug: 'mosfet-gate-field',
    pageRef: 'Module 1 · 2N7000 / SiO₂',
    title: {
      fr: '1. Comment un champ électrique ouvre-t-il le canal sans courant ?',
      ar: '١. كيف يفتح المجال الكهربائي القناة دون تيار بوابة؟',
      en: '1. How Does an Electric Field Open the Channel Without Current?',
    },
    subtitle: {
      fr: 'La **grille isolée** ($\\text{SiO}_2$) commande le drain **par une tension**, et non par un courant',
      ar: 'البوابة المعزولة (SiO₂) تتحكّم في المصرف بالجهد لا بالتيار',
      en: 'The **insulated gate** ($\\text{SiO}_2$) controls the drain **by voltage**, not by current',
    },
    analogyTitle: {
      fr: 'Analogie : la membrane élastique étanche (I_G = 0)',
      ar: 'التشبيه: الغشاء المرن المحكم الإغلاق (I_G = 0)',
      en: 'Analogy: The Sealed Elastic Membrane (I_G = 0)',
    },
    analogyText: {
      fr: '### BJT et MOSFET : deux modes de commande\n- Le **BJT** réclame un petit courant continu dans sa base ($I_B$).\n- La grille du **MOSFET** est séparée du canal par une fine paroi « vitreuse » d’oxyde ($\\text{SiO}_2$). Une simple **tension** $V_{GS}$ suffit à repousser une membrane interne et à ouvrir le canal drain → source, **sans laisser passer de courant**.\n\n### Le piège\nSans **résistance de rappel** ($1\\,\\text{M}\\Omega$), cette « pression » reste piégée sur la grille, même après avoir retiré votre doigt !',
      ar: 'على عكس ترانزستور BJT الذي يحتاج إلى تيار مستمر صغير عند القاعدة (I_B)، فإن بوابة الـ MOSFET معزولة بجدار زجاجي رقيق (SiO₂). لذلك يكفي جهد بسيط V_GS لدفع غشاء داخلي وفتح القناة بين المصرف والمنبع (Drain→Source) دون مرور تيار في البوابة. انتبه — من دون مقاومة تفريغ (1 MΩ)، يبقى هذا الضغط محبوساً حتى بعد أن ترفع إصبعك!',
      en: '### BJT and MOSFET: two ways of control\n- The **BJT** needs a small continuous current into its base ($I_B$).\n- The **MOSFET** gate is separated from the channel by a thin “glassy” oxide wall ($\\text{SiO}_2$). A simple **voltage** $V_{GS}$ is enough to push an internal membrane and open the drain → source channel, **without letting any current through**.\n\n### The trap\nWithout a **pull-down resistor** ($1\\,\\text{M}\\Omega$), this “pressure” stays trapped on the gate, even after you remove your finger!',
    },
    theory: [
      {
        fr: '### Une grille isolée\nDans un MOSFET à canal N (2N7000, IRF540), la grille (G) est séparée du silicium par une **couche isolante d’oxyde** $\\text{SiO}_2$. En continu, son impédance dépasse $10^{12}\\,\\Omega$ : le courant d’entrée est pratiquement nul ($I_G \\approx 0\\,\\text{nA}$).',
        ar: 'في MOSFET القناة N (مثل 2N7000 و IRF540)، تفصل طبقة أكسيد عازلة SiO₂ البوابة (G) عن السيليكون. في التيار المستمر، تتجاوز معاوقة الدخل 10¹² Ω؛ لذا يكون تيار البوابة صفراً عملياً (I_G ≈ 0 nA).',
        en: '### An insulated gate\nIn an N-channel MOSFET (2N7000, IRF540), the gate (G) is separated from the silicon by an **insulating oxide layer** $\\text{SiO}_2$. At DC, its impedance exceeds $10^{12}\\,\\Omega$: the input current is practically zero ($I_G \\approx 0\\,\\text{nA}$).',
      },
      {
        fr: '### Une grille qui mémorise\nEn pratique, cette grille isolée forme un petit **condensateur** $C_{iss}$ (d’environ $50\\,\\text{pF}$ à $2\\,\\text{nF}$). Si vous la chargez par un contact, puis relâchez le fil **sans résistance vers la source**, le MOSFET **reste passant tout seul** !',
        ar: 'عملياً، تكوّن هذه البوابة المعزولة مكثفاً صغيراً C_iss (من ~50 pF إلى 2 nF). وإذا شحنتها بلمسة ثم تركت السلك بلا مقاومة متصلة بالمنبع، فسيبقى الـ MOSFET مشغّلاً من تلقاء نفسه!',
        en: '### A gate that remembers\nIn practice, this insulated gate forms a small **capacitor** $C_{iss}$ (about $50\\,\\text{pF}$ to $2\\,\\text{nF}$). If you charge it through a contact, then release the wire **with no resistor to the source**, the MOSFET **stays on by itself**!',
      },
    ],
    formula: '$V_{GS} > V_{th} \\quad (I_G \\approx 0)$',
    formulaVars: [
      { symbol: '$V_{GS}$', meaning: { fr: 'Tension grille-source appliquée', ar: 'الجهد بين البوابة والمنبع', en: 'Applied gate-source voltage' }, unit: '$\\text{V}$' },
      { symbol: '$V_{th}$', meaning: { fr: 'Tension de seuil de formation du canal', ar: 'جهد العتبة لتكوين القناة', en: 'Channel-formation threshold voltage' }, unit: '$\\text{V}$' },
      { symbol: '$C_{iss}$', meaning: { fr: 'Capacité d’entrée de la grille (effet mémoire)', ar: 'سعة البوابة الداخلية (تخزين الشحنة)', en: 'Gate input capacitance (memory effect)' }, unit: '$\\text{pF}$ – $\\text{nF}$' },
    ],
    examples: [
      {
        id: 'gate-cap-memory',
        pageRef: 'Exp. 1A · 2N7000',
        title: { fr: 'Mémoire statique sur grille flottante', ar: 'ذاكرة الشحنة على البوابة العائمة', en: 'Static Memory on a Floating Gate' },
        summary: {
          fr: 'Chargez la grille d’un 2N7000 par une impulsion : la LED reste allumée jusqu’à ce que vous activiez la résistance de décharge de $1\\,\\text{M}\\Omega$.',
          ar: 'اشحن بوابة 2N7000 بنبضة واحدة، ثم شاهد الـ LED تبقى مضيئة حتى تفعّل مقاومة التفريغ 1 MΩ.',
          en: 'Charge a 2N7000 gate with a pulse: the LED stays lit until you enable the $1\\,\\text{M}\\Omega$ discharge resistor.',
        },
        howItWorks: {
          fr: '1. **Une grille-condensateur.** La grille du 2N7000 est isolée du canal par une couche de dioxyde de silicium ($\\text{SiO}_2$) : elle se comporte comme un minuscule condensateur $C_{iss}$ (environ $50\\,\\text{pF}$).\n2. **Charge.** Une brève impulsion positive suffit à la charger au-dessus du seuil $V_{th}$. Le **champ électrique** attire alors les électrons dans le canal drain → source, et la LED (protégée par $330\\,\\Omega$) s’allume.\n3. **Mémoire.** Tant qu’aucune résistance de décharge n’est branchée, les charges restent **piégées** et la LED reste allumée.\n4. **Effacement.** Dès que la résistance de $1\\,\\text{M}\\Omega$ vers la source est activée, $C_{iss}$ se vide et la LED s’éteint net.',
          ar: 'بوابة الترانزستور 2N7000 معزولة عن القناة بطبقة من ثاني أكسيد السيليكون (SiO₂)، لذلك تعمل كمكثف دقيق C_iss (~50 pF). تكفي نبضة موجبة قصيرة لشحنها فوق العتبة V_th؛ عندها يجذب المجال الكهربائي الإلكترونات داخل قناة Drain→Source وتضيء الـ LED (المحمية بمقاومة 330 Ω). وما لم توصل مقاومة تفريغ، تبقى الشحنة محبوسة وتظل الـ LED مضيئة. وبمجرد تفعيل مقاومة 1 MΩ نحو المنبع، يتفرغ C_iss وتنطفئ الـ LED فوراً.',
          en: '1. **A capacitor-gate.** The 2N7000 gate is insulated from the channel by a layer of silicon dioxide ($\\text{SiO}_2$): it behaves like a tiny capacitor $C_{iss}$ (about $50\\,\\text{pF}$).\n2. **Charging.** A brief positive pulse is enough to charge it above the threshold $V_{th}$. The **electric field** then draws electrons into the drain → source channel, and the LED (protected by $330\\,\\Omega$) lights.\n3. **Memory.** As long as no discharge resistor is connected, the charges stay **trapped** and the LED stays on.\n4. **Erasing.** As soon as the $1\\,\\text{M}\\Omega$ resistor to the source is enabled, $C_{iss}$ empties and the LED goes out instantly.',
        },
        components: ['2N7000', '1 MΩ (option)', 'LED', '330R', '5V'],
      },
      {
        id: 'logic-level-led',
        pageRef: 'Exp. 1B · Commande CMOS',
        title: { fr: 'Commande directe par tension (0 → 5 V)', ar: 'تحكّم مباشر بالجهد (0 → 5 V)', en: 'Direct Voltage Control (0 → 5 V)' },
        summary: {
          fr: 'Avec la résistance de rappel active, faites varier $V_{GS}$ : en dessous de $V_{th}$, le canal est bloqué ; au-dessus, la LED s’allume, avec $I_G = 0\\,\\mu\\text{A}$.',
          ar: 'مع تفعيل مقاومة السحب (pull-down)، غيّر قيمة V_GS — تحت العتبة V_th تنقطع القناة، وفوقها تضيء الـ LED مع I_G = 0 µA.',
          en: 'With the pull-down resistor active, vary $V_{GS}$: below $V_{th}$ the channel is off; above it, the LED lights, with $I_G = 0\\,\\mu\\text{A}$.',
        },
        howItWorks: {
          fr: '1. **Au repos.** La **résistance de rappel** (pull-down) de $1\\,\\text{M}\\Omega$ entre grille et source impose $V_{GS} = 0\\,\\text{V}$.\n2. **Montée de $V_{GS}$.** L’isolant bloque tout courant continu : $I_G \\approx 0$.\n3. **Conduction.** Dès que $V_{GS}$ dépasse le seuil $V_{th}$ (environ $2{,}1\\,\\text{V}$), le canal devient conducteur. Le courant issu du $+5\\,\\text{V}$ traverse la LED et la résistance de $220\\,\\Omega$, entre par le drain et rejoint la masse par la source.',
          ar: 'تجبر مقاومة السحب 1 MΩ الموصولة بين البوابة والمنبع الجهد V_GS على البقاء عند 0 V في وضع الراحة. وعندما ترفع الجهد V_GS، يمنع العازل مرور أي تيار مستمر (I_G ≈ 0). وبمجرد أن يتجاوز V_GS جهد العتبة V_th (نحو 2.1 V)، تصبح القناة موصلة؛ فيمر التيار من +5 V عبر الـ LED ومقاومة 220 Ω، ثم يدخل المصرف ويعود إلى الأرضي عبر المنبع.',
          en: '1. **At rest.** The $1\\,\\text{M}\\Omega$ **pull-down resistor** between gate and source forces $V_{GS} = 0\\,\\text{V}$.\n2. **Raising $V_{GS}$.** The insulator blocks all DC current: $I_G \\approx 0$.\n3. **Conduction.** As soon as $V_{GS}$ exceeds the threshold $V_{th}$ (about $2.1\\,\\text{V}$), the channel conducts. Current from $+5\\,\\text{V}$ flows through the LED and the $220\\,\\Omega$ resistor, enters the drain and returns to ground through the source.',
        },
        components: ['2N7000', '1 MΩ Pull-down', 'LED', '220R', '5V'],
      },
    ],
    prediction: {
      question: {
        fr: 'Vous chargez la grille d’un MOSFET à $+5\\,\\text{V}$, puis débranchez le fil de commande (aucune résistance sur la grille). Que fait la LED de sortie ?',
        ar: 'شحنتَ بوابة MOSFET بجهد +5V ثم فصلتَ سلك التحكم دون وجود مقاومة سحب للأرضي. ماذا يحدث لمصباح الخرج؟',
        en: 'You charge a MOSFET gate to $+5\\,\\text{V}$, then disconnect the control wire (no resistor on the gate). What does the output LED do?',
      },
      options: [
        { fr: 'Elle s’éteint immédiatement car $V_{GS}$ disparaît', ar: 'ينطفئ فوراً لأن السلك فُصل', en: 'It goes out immediately because $V_{GS}$ disappears' },
        { fr: 'Elle reste allumée grâce à la charge piégée dans $C_{iss}$', ar: 'يبقى مضيئاً بسبب بقاء الشحنة محبوسة في سعة البوابة', en: 'It stays lit thanks to the charge trapped in $C_{iss}$' },
        { fr: 'Le MOSFET est détruit par surintensité de grille', ar: 'يحترق الترانزستور بسبب تيار البوابة', en: 'The MOSFET is destroyed by gate overcurrent' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : elle reste allumée.** L’oxyde $\\text{SiO}_2$ isole la grille : la charge piégée dans $C_{iss}$ maintient $V_{GS} \\approx +5\\,\\text{V}$. Le canal reste donc conducteur jusqu’à ce qu’une fuite, ou une résistance de rappel ($100\\,\\text{k}\\Omega$ à $1\\,\\text{M}\\Omega$), décharge la grille.',
        ar: 'طبقة الأكسيد SiO₂ تعزل البوابة؛ لذلك تحافظ الشحنة المحبوسة داخل C_iss على جهد V_GS ≈ +5 V، فتبقى القناة موصلة حتى تقوم مقاومة سحب (100 kΩ–1 MΩ) أو أي تسريب بتفريغها.',
        en: '**Answer: it stays lit.** The $\\text{SiO}_2$ oxide insulates the gate: the charge trapped in $C_{iss}$ holds $V_{GS} \\approx +5\\,\\text{V}$. The channel therefore keeps conducting until leakage, or a pull-down resistor ($100\\,\\text{k}\\Omega$ to $1\\,\\text{M}\\Omega$), discharges the gate.',
      },
    },
    teacherNote: {
      fr: '**Règle d’or : ne laissez jamais la grille d’un MOSFET « en l’air » !**\n\n- Placez toujours une résistance de $10\\,\\text{k}\\Omega$ à $1\\,\\text{M}\\Omega$ entre grille et source.\n- Protégez la grille des **décharges électrostatiques** (ESD) : au-delà de $\\pm 20\\,\\text{V}$, elles peuvent percer l’isolant.',
      ar: 'قاعدة عملية ذهبية — لا تترك بوابة الـ MOSFET عائمة في الهواء أبداً! أضف دائماً مقاومة بين 10 kΩ و 1 MΩ بين البوابة والمنبع، واحمِها من التفريغ الساكن (ESD) الذي قد يثقب العازل إذا تجاوز ±20 V.',
      en: '**Golden rule: never leave a MOSFET gate floating!**\n\n- Always fit a $10\\,\\text{k}\\Omega$ to $1\\,\\text{M}\\Omega$ resistor between gate and source.\n- Protect the gate from **electrostatic discharge** (ESD): beyond $\\pm 20\\,\\text{V}$, it can puncture the insulator.',
    },
  },
  {
    id: 2,
    slug: 'threshold-and-rdson',
    pageRef: 'Module 2 · IRF540 vs IRLZ44N',
    title: {
      fr: '2. Seuil V_th et zone ohmique : le piège des 5 V',
      ar: '٢. جهد العتبة V_th والمقاومة R_DS(on): فخّ الـ 5 فولت',
      en: '2. Threshold V_th & Ohmic Region: The 5 V Trap',
    },
    subtitle: {
      fr: 'Pourquoi un MOSFET standard chauffe sous $5\\,\\text{V}$ de commande, alors qu’un modèle **Logic-Level** reste froid',
      ar: 'لماذا يسخن الـ MOSFET القياسي عند 5 V بينما يبقى الـ Logic-Level بارداً',
      en: 'Why a standard MOSFET heats up with a $5\\,\\text{V}$ drive, while a **Logic-Level** part stays cool',
    },
    analogyTitle: {
      fr: 'Analogie : vanne entrouverte ou canal grand ouvert',
      ar: 'التشبيه: صمّام نصف مفتوح مقابل قناة مفتوحة على اتساعها',
      en: 'Analogy: Half-Open Valve vs. Wide-Open Channel',
    },
    analogyText: {
      fr: 'Juste au-dessus du seuil $V_{th}$, le canal est encore **étroit** : il freine le courant et **chauffe beaucoup** !\n\n- Un **IRF540** classique a besoin de $10\\,\\text{V}$ pour s’ouvrir complètement ($44\\,\\text{m}\\Omega$).\n- Un **IRLZ44N « Logic-Level »** est déjà complètement ouvert entre $4{,}5$ et $5\\,\\text{V}$ ($22\\,\\text{m}\\Omega$).',
      ar: 'فوق العتبة V_th مباشرة، تبقى القناة ضيقة وتقاوم مرور التيار فتسخن بشدة! يحتاج ترانزستور IRF540 التقليدي إلى 10 V ليفتح بالكامل (44 mΩ)، بينما يفتح IRLZ44N المنطقي (Logic-Level) بكامل سعته ما بين 4.5 و 5 V فقط (22 mΩ).',
      en: 'Just above the threshold $V_{th}$, the channel is still **narrow**: it restricts the current and **heats up a lot**!\n\n- A classic **IRF540** needs $10\\,\\text{V}$ to open fully ($44\\,\\text{m}\\Omega$).\n- An **IRLZ44N “Logic-Level”** is already fully open between $4.5$ and $5\\,\\text{V}$ ($22\\,\\text{m}\\Omega$).',
    },
    theory: [
      {
        fr: '### Le seuil n’est pas l’ouverture complète\n**Attention** : $V_{GS(th)}$ (souvent $2$ à $4\\,\\text{V}$) n’indique **PAS** l’ouverture complète du canal, mais seulement le **tout début de la conduction** (à peine $250\\,\\mu\\text{A}$ !).\n\nCommandé en $5\\,\\text{V}$, un IRF540 standard reste donc partiellement résistif et dissipe beaucoup de chaleur :\n$$P = I_D^2 \\times R_{DS}$$',
        ar: 'انتبه — القيمة V_GS(th) (التي تكون عادة بين 2 و 4 V) لا تعني الفتح الكامل، بل بداية التوصيل فقط (بالكاد 250 µA!). لذلك، عندما يُغذّى IRF540 قياسي بجهد 5 V، يظلّ مقاومته عالية نسبياً ويبدّد حرارة كبيرة وفق العلاقة P = I_D² × R_DS.',
        en: '### The threshold is not full turn-on\n**Caution**: $V_{GS(th)}$ (often $2$ to $4\\,\\text{V}$) does **NOT** indicate a fully open channel, only the **very start of conduction** (a mere $250\\,\\mu\\text{A}$!).\n\nDriven at $5\\,\\text{V}$, a standard IRF540 therefore stays partly resistive and dissipates a lot of heat:\n$$P = I_D^2 \\times R_{DS}$$',
      },
      {
        fr: '### En zone ohmique : un simple fil\nUne fois bien saturé (**zone ohmique**), le MOSFET se comporte comme un fil de quelques milliohms. Même sous $8\\,\\text{A}$, un IRLZ44N ne dissipe que :\n$$P = 8^2 \\times 0{,}022 = 1{,}4\\,\\text{W}$$',
        ar: 'أما عندما يتشبّع جيداً (في المنطقة الأومية)، يتصرف الـ MOSFET كسلك بسيط مقاومته بضعة ملّي أوم فقط. وحتى مع تيار 8 A، لا يفقد IRLZ44N سوى P = 8² × 0.022 = 1.4 W.',
        en: '### In the ohmic region: just a wire\nOnce fully enhanced (**ohmic region**), the MOSFET behaves like a wire of a few milliohms. Even at $8\\,\\text{A}$, an IRLZ44N dissipates only:\n$$P = 8^2 \\times 0.022 = 1.4\\,\\text{W}$$',
      },
    ],
    formula: '$P_{loss} = I_D^2 \\times R_{DS(on)}$',
    formulaVars: [
      { symbol: '$R_{DS(on)}$', meaning: { fr: 'Résistance drain-source à l’état passant', ar: 'مقاومة القناة عند التشغيل الكامل', en: 'Drain-source on-state resistance' }, unit: '$\\text{m}\\Omega$' },
      { symbol: '$I_D$', meaning: { fr: 'Courant traversant le drain et la charge', ar: 'تيار المصرف المار في الحِمل', en: 'Current through the drain and the load' }, unit: '$\\text{A}$' },
      { symbol: '$P_{loss}$', meaning: { fr: 'Puissance dissipée en chaleur', ar: 'القدرة المبددة على شكل حرارة', en: 'Power dissipated as heat' }, unit: '$\\text{W}$' },
    ],
    examples: [
      {
        id: 'arduino-5v-trap',
        pageRef: 'Exp. 2A · Arduino 5V',
        title: { fr: 'Piège des 5 V : IRF540 contre IRLZ44N', ar: 'مقارنة 5V: IRF540 مقابل IRLZ44N', en: '5 V Trap: IRF540 vs. IRLZ44N' },
        summary: {
          fr: 'Réglez $V_{GS}$ à $5\\,\\text{V}$ avec une charge de $5\\,\\text{A}$, puis comparez la température en basculant entre l’IRF540N standard et l’IRLZ44N Logic-Level.',
          ar: 'اضبط V_GS على 5 V مع حمل يسحب 5 A، وقارن الحرارة عند التبديل بين IRF540N القياسي و IRLZ44N المنطقي.',
          en: 'Set $V_{GS}$ to $5\\,\\text{V}$ with a $5\\,\\text{A}$ load, then compare temperatures by switching between the standard IRF540N and the Logic-Level IRLZ44N.',
        },
        howItWorks: {
          fr: '### Le montage\nLa charge de $5\\,\\text{A}$ (sous $12\\,\\text{V}$) est branchée en série sur le drain. La grille reçoit un signal logique $V_{GS} = 5\\,\\text{V}$ issu d’un Arduino.\n\n### Avec l’IRF540N (conçu pour $10\\,\\text{V}$)\nIl n’est **ouvert qu’à moitié**. Sa résistance $R_{DS}$ reste élevée (plusieurs centaines de $\\text{m}\\Omega$) : la tension $V_{DS}$ est importante et le composant chauffe rapidement, selon $P = I_D^2 \\times R_{DS}$.\n\n### Avec l’IRLZ44N « Logic-Level »\nSon seuil est plus bas ($V_{th} \\approx 1{,}6\\,\\text{V}$) : les mêmes $5\\,\\text{V}$ ouvrent le canal à environ $22\\,\\text{m}\\Omega$. $V_{DS}$ tombe vers $0{,}1\\,\\text{V}$ et le boîtier reste tiède.\n\n[Note pédagogique : $5\\,\\text{A} \\times 22\\,\\text{m}\\Omega = 0{,}11\\,\\text{V}$, d’où $V_{DS} \\approx 0{,}1\\,\\text{V}$ et une dissipation d’environ $5\\,\\text{A} \\times 0{,}11\\,\\text{V} \\approx 0{,}55\\,\\text{W}$ seulement.]',
          ar: 'الحِمل الذي يسحب 5 A (على 12 V) مربوط على التوالي مع المصرف. عند استقبال إشارة منطقية V_GS = 5 V من أردوينو، لا يُفتح IRF540N (المصمّم لجهد 10 V) إلا جزئياً. تظلّ مقاومته R_DS مرتفعة (مئات الملّي أومات)، فيهبط عليه جهد كبير V_DS ويسخن بسرعة حسب P = I_D² × R_DS. أما عند اختيار IRLZ44N المنطقي (عتبته أخفض عند ≈ 1.6 V)، فتفتح الـ 5 V نفسها القناة عند ~22 mΩ؛ فيهبط V_DS قرب 0.1 V ويبقى الجسم بارداً نسبياً.',
          en: '### The circuit\nThe $5\\,\\text{A}$ load (at $12\\,\\text{V}$) is in series with the drain. The gate receives a $V_{GS} = 5\\,\\text{V}$ logic signal from an Arduino.\n\n### With the IRF540N (designed for $10\\,\\text{V}$)\nIt is **only half open**. Its $R_{DS}$ stays high (several hundred $\\text{m}\\Omega$): $V_{DS}$ is large and the part heats up quickly, according to $P = I_D^2 \\times R_{DS}$.\n\n### With the IRLZ44N “Logic-Level”\nIts threshold is lower ($V_{th} \\approx 1.6\\,\\text{V}$): the same $5\\,\\text{V}$ opens the channel to about $22\\,\\text{m}\\Omega$. $V_{DS}$ drops to about $0.1\\,\\text{V}$ and the package stays warm at most.\n\n[Teaching note: $5\\,\\text{A} \\times 22\\,\\text{m}\\Omega = 0.11\\,\\text{V}$, hence $V_{DS} \\approx 0.1\\,\\text{V}$ and a dissipation of only about $5\\,\\text{A} \\times 0.11\\,\\text{V} \\approx 0.55\\,\\text{W}$.]',
        },
        components: ['IRF540N / IRLZ44N', 'Charge 5 A', '12V'],
      },
      {
        id: 'saturation-ohmic',
        pageRef: 'Exp. 2B · Zone Ohmique',
        title: { fr: 'Exploration de la grille de 0 à 12 V', ar: 'استكشاف القناة من 0 إلى 12 V', en: 'Gate Sweep from 0 to 12 V' },
        summary: {
          fr: 'Balayez $V_{GS}$ de $0\\,\\text{V}$ à $12\\,\\text{V}$ pour observer la transition critique entre blocage, zone résistive chaude et conduction ohmique froide.',
          ar: 'حرّك V_GS من 0 V إلى 12 V لمراقبة الانتقال الحرج بين القطع، والمنطقة المقاوِمة الساخنة، والتوصيل الأومي البارد.',
          en: 'Sweep $V_{GS}$ from $0\\,\\text{V}$ to $12\\,\\text{V}$ to watch the critical transition between cut-off, the hot resistive zone and cool ohmic conduction.',
        },
        howItWorks: {
          fr: 'En montant $V_{GS}$ de $0$ à $12\\,\\text{V}$, le MOSFET traverse **trois zones** :\n\n1. **Blocage** ($V_{GS} < V_{th}$) : aucun courant ne passe ($I_D = 0$) ; toute la tension de $12\\,\\text{V}$ se retrouve aux bornes du composant.\n2. **Zone de transition** (juste au-dessus de $V_{th}$) : un courant fort **et** une tension $V_{DS}$ élevée coexistent, ce qui provoque le **pic de chaleur**.\n3. **Zone ohmique** ($V_{GS} \\geq 8$ à $10\\,\\text{V}$) : $R_{DS(on)}$ atteint son minimum, $V_{DS}$ devient minuscule et les pertes chutent.\n\n[Note pédagogique : la puissance dissipée vaut $P = V_{DS} \\times I_D$. Elle est nulle lorsque l’un des deux facteurs est nul (blocage : $I_D = 0$ ; zone ohmique : $V_{DS} \\approx 0$), et maximale lorsque les deux sont importants simultanément.]',
          ar: 'عند رفع V_GS من 0 إلى 12 V، يمر الـ MOSFET بثلاث مناطق متميزة. أولاً منطقة القطع (V_GS < V_th) حيث لا يمر أي تيار (I_D = 0) ويبقى كامل جهد 12 V على طرفَي الترانزستور. تليها المنطقة الانتقالية (فوق V_th بقليل)، حيث يجتمع تيار قوي مع جهد V_DS مرتفع فيظهر أعلى تسخين. وأخيراً، في المنطقة الأومية الكاملة (V_GS ≥ 8–10 V)، تهبط R_DS(on) إلى أدنى قيمة ويصير V_DS ضئيلاً جداً وتنخفض الحرارة.',
          en: 'As $V_{GS}$ rises from $0$ to $12\\,\\text{V}$, the MOSFET passes through **three regions**:\n\n1. **Cut-off** ($V_{GS} < V_{th}$): no current flows ($I_D = 0$); the full $12\\,\\text{V}$ appears across the device.\n2. **Transition region** (just above $V_{th}$): high current **and** high $V_{DS}$ coexist, which causes the **heat peak**.\n3. **Ohmic region** ($V_{GS} \\geq 8$ to $10\\,\\text{V}$): $R_{DS(on)}$ reaches its minimum, $V_{DS}$ becomes tiny and losses collapse.\n\n[Teaching note: the dissipated power is $P = V_{DS} \\times I_D$. It is zero when either factor is zero (cut-off: $I_D = 0$; ohmic region: $V_{DS} \\approx 0$), and maximum when both are large at the same time.]',
        },
        components: ['IRF540N', 'Shunt 12V', 'Capteur T°'],
      },
    ],
    prediction: {
      question: {
        fr: 'Un microcontrôleur $3{,}3\\,\\text{V}$ commande directement un IRF540N ($V_{th} = 3{,}5\\,\\text{V}$) pour piloter un ruban de LEDs de $4\\,\\text{A}$. Que va-t-il se passer ?',
        ar: 'متحكم 3.3V يغذي بوابة IRF540N (عتبته 3.5V) لتشغيل شريط LED يسحب 4A. ماذا سيحدث؟',
        en: 'A $3.3\\,\\text{V}$ microcontroller drives an IRF540N ($V_{th} = 3.5\\,\\text{V}$) directly to switch a $4\\,\\text{A}$ LED strip. What will happen?',
      },
      options: [
        { fr: 'Le ruban de LEDs brille à $100\\,\\%$ et le transistor reste froid', ar: 'يضيء الشريط 100% ويبقى الترانزستور بارداً', en: 'The LED strip shines at $100\\,\\%$ and the transistor stays cool' },
        { fr: 'Le canal reste bloqué ou à peine ouvert, et surchauffe', ar: 'تبقى القناة مغلقة أو شبه مغلقة وتسخن بشدة عند الاقتراب من العتبة', en: 'The channel stays off or barely open, and overheats' },
        { fr: 'Le courant de grille détruit le microcontrôleur', ar: 'تيار البوابة يدمر المتحكم', en: 'Gate current destroys the microcontroller' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : le canal reste bloqué ou à peine ouvert.**\n\n- À $3{,}3\\,\\text{V}$, $V_{GS}$ n’atteint même pas le seuil $V_{th}$ de l’IRF540N : le ruban reste **éteint**.\n- Même si $V_{th}$ était proche de $3\\,\\text{V}$, le canal resterait si résistif que le transistor **surchaufferait** rapidement.\n\n**Solutions** : utiliser un MOSFET Logic-Level (comme l’IRLZ44N), ou ajouter un **étage de commande** en $10\\,\\text{V}$.',
        ar: 'عند 3.3 V، لا يبلغ V_GS حتى عتبة التشغيل V_th الخاصة بـ IRF540N؛ فتبقى الـ LED مطفأة. وحتى لو كانت العتبة قريبة من 3 V، فستظل القناة عالية المقاومة ويسخن الترانزستور بسرعة. الحل هو استخدام MOSFET منطقي (مثل IRLZ44N) أو إضافة مرحلة قيادة بجهد 10 V.',
        en: '**Answer: the channel stays off or barely open.**\n\n- At $3.3\\,\\text{V}$, $V_{GS}$ does not even reach the IRF540N threshold $V_{th}$: the strip stays **dark**.\n- Even if $V_{th}$ were close to $3\\,\\text{V}$, the channel would be so resistive that the transistor would **overheat** quickly.\n\n**Solutions**: use a Logic-Level MOSFET (such as the IRLZ44N), or add a $10\\,\\text{V}$ **gate-driver stage**.',
      },
    },
    teacherNote: {
      fr: '**Astuce de lecture de fiche technique (datasheet).** Vérifiez toujours **pour quelle tension $V_{GS}$** la résistance $R_{DS(on)}$ est garantie : on lit souvent « $V_{GS} = 10\\,\\text{V}$ » pour les modèles standards et « $V_{GS} = 4{,}5\\,\\text{V}$ » pour les modèles Logic-Level.',
      ar: 'نصيحة لقراءة الداتاشيت — تحقّق دائماً من جهد البوابة V_GS الذي تضمن عنده الشركة قيمة R_DS(on). ستجد غالباً «V_GS = 10 V» للأنواع القياسية و«V_GS = 4.5 V» للأنواع المنطقية (Logic-Level).',
      en: '**Datasheet reading tip.** Always check **at which $V_{GS}$** the $R_{DS(on)}$ is guaranteed: you will often read “$V_{GS} = 10\\,\\text{V}$” for standard parts and “$V_{GS} = 4.5\\,\\text{V}$” for Logic-Level parts.',
    },
  },
  {
    id: 3,
    slug: 'nmos-vs-pmos',
    pageRef: 'Module 3 · N-MOS & P-MOS',
    title: {
      fr: '3. N-MOS (côté bas) ou P-MOS (côté haut)',
      ar: '٣. N-MOS (الطرف السالب) مقابل P-MOS (الطرف الموجب)',
      en: '3. N-MOS (Low-Side) vs. P-MOS (High-Side)',
    },
    subtitle: {
      fr: 'Commuter côté masse ou côté $+12\\,\\text{V}$, et se protéger d’une inversion de batterie **sans perte**',
      ar: 'فصل الحمل من جهة الأرضي أو من جهة +12 V، وحماية عكس البطارية دون خسارة في الجهد',
      en: 'Switching on the ground side or the $+12\\,\\text{V}$ side, and blocking reverse battery polarity **without loss**',
    },
    analogyTitle: {
      fr: 'Analogie : robinet d’évacuation ou robinet d’alimentation',
      ar: 'التشبيه: صمّام التصريف مقابل صمّام التغذية العلوي',
      en: 'Analogy: Drain Tap vs. Supply Tap',
    },
    analogyText: {
      fr: '- **N-MOS (IRF540) — côté bas (low-side)** : placé entre la charge et le $0\\,\\text{V}$. Pour le rendre passant, on **monte** sa grille au-dessus de $0\\,\\text{V}$ ($+5$ ou $+10\\,\\text{V}$).\n- **P-MOS (IRF9540) — côté haut (high-side)** : placé sur le $+12\\,\\text{V}$. Sa source étant fixée à $+12\\,\\text{V}$, on le rend passant en **tirant sa grille vers le bas** : avec $V_G = 0\\,\\text{V}$, on obtient $V_{GS} = -12\\,\\text{V}$.\n\n[Schéma à insérer : deux montages côte à côte. À gauche, N-MOS côté bas : $+12\\,\\text{V}$ → charge → drain, source à la masse, $V_{GS}$ fléchée de la source vers la grille. À droite, P-MOS côté haut : $+12\\,\\text{V}$ → source, drain → charge → masse, $V_{GS}$ fléchée de la source vers la grille (valeur négative). Courant $I_D$ fléché dans la charge.]',
      ar: 'يوضع ترانزستور N-MOS (مثل IRF540) في الأسفل بين الحمل وخط 0 V؛ ولتشغيله يكفي رفع جهد بوابته فوق الصفر (+5 أو +10 V). أما P-MOS (مثل IRF9540) فيوضع في الأعلى على خط +12 V؛ وبما أن منبعه مثبت عند +12 V، فإننا نشغّله بسحب بوابته نحو الأسفل (عند V_G = 0 V يصبح V_GS = −12 V).',
      en: '- **N-MOS (IRF540) — low-side**: placed between the load and $0\\,\\text{V}$. To turn it on, you **raise** its gate above $0\\,\\text{V}$ ($+5$ or $+10\\,\\text{V}$).\n- **P-MOS (IRF9540) — high-side**: placed on the $+12\\,\\text{V}$ rail. Since its source is fixed at $+12\\,\\text{V}$, you turn it on by **pulling its gate down**: with $V_G = 0\\,\\text{V}$, you get $V_{GS} = -12\\,\\text{V}$.\n\n[Diagram to insert: two circuits side by side. Left, low-side N-MOS: $+12\\,\\text{V}$ → load → drain, source to ground, $V_{GS}$ arrowed from source to gate. Right, high-side P-MOS: $+12\\,\\text{V}$ → source, drain → load → ground, $V_{GS}$ arrowed from source to gate (negative value). Current $I_D$ arrowed through the load.]',
    },
    theory: [
      {
        fr: '### Le P-MOS : une logique inversée\nDans un P-MOS (canal P), la **source est reliée au rail positif** ($+V_{CC}$). Le canal conduit dès que $V_{GS} = V_G - V_S$ devient suffisamment **négatif** : sous $-|V_{th}|$, avec des tensions de commande usuelles comprises entre $-4\\,\\text{V}$ et $-12\\,\\text{V}$.',
        ar: 'في ترانزستور P-MOS (القناة P)، يتصل المنبع بالخط الموجب (+V_CC). وتبدأ القناة بالتوصيل بمجرد أن يصبح الفرق V_GS = V_G − V_S سالباً بما يكفي (تحت −|V_th|، وغالباً بين −4 V و −12 V).',
        en: '### The P-MOS: inverted logic\nIn a P-MOS (P-channel), the **source is tied to the positive rail** ($+V_{CC}$). The channel conducts once $V_{GS} = V_G - V_S$ becomes sufficiently **negative**: below $-|V_{th}|$, with typical drive voltages between $-4\\,\\text{V}$ and $-12\\,\\text{V}$.',
      },
      {
        fr: '### Astuce : la protection contre l’inversion de batterie\nOn monte le P-MOS « à l’envers » : **drain côté batterie, grille au $0\\,\\text{V}$**.\n\n- **Pile dans le bon sens** : la diode interne s’amorce, puis le canal P s’ouvre (environ $30\\,\\text{m}\\Omega$). La perte est quasi nulle, contre $0{,}7\\,\\text{V}$ perdus dans une diode série classique !\n- **Pile à l’envers** : $V_{GS} \\geq 0$ et tout est bloqué.',
        ar: 'حيلة عملية مفيدة جداً — تركيب P-MOS «معكوساً» لحماية الدارة من عكس البطارية (المصرف جهة البطارية والبوابة عند 0 V). إذا وُضعت البطارية في الاتجاه الصحيح، يبدأ الدايود الداخلي التوصيل ثم تنفتح القناة P بمقاومة ~30 mΩ فقط، أي بلا خسارة تذكر مقارنةً بهبوط 0.7 V في الدايود العادي! أما إذا عُكست البطارية، فيجعل V_GS ≥ 0 القناة مغلقة تماماً.',
        en: '### Tip: reverse-battery protection\nThe P-MOS is mounted “backwards”: **drain on the battery side, gate at $0\\,\\text{V}$**.\n\n- **Battery the right way round**: the internal diode conducts first, then the P-channel opens (about $30\\,\\text{m}\\Omega$). The loss is almost zero, compared with $0.7\\,\\text{V}$ lost in a conventional series diode!\n- **Battery reversed**: $V_{GS} \\geq 0$ and everything is blocked.',
      },
    ],
    formula: '$\\text{N-MOS : } V_{GS} > +V_{th} \\quad \\big| \\quad \\text{P-MOS : } V_{GS} < -|V_{th}|$',
    formulaVars: [
      { symbol: 'N-MOS', meaning: { fr: 'Commutation côté bas (source à $0\\,\\text{V}$)', ar: 'تبديل جهة الأرضي (Source = 0V)', en: 'Low-side switching (source at $0\\,\\text{V}$)' }, unit: '$V_G \\uparrow$' },
      { symbol: 'P-MOS', meaning: { fr: 'Commutation côté haut (source à $+V_{CC}$)', ar: 'تبديل جهة الموجب (Source = +V)', en: 'High-side switching (source at $+V_{CC}$)' }, unit: '$V_G \\downarrow$' },
    ],
    examples: [
      {
        id: 'nmos-lowside',
        pageRef: 'Exp. 3A · IRF540',
        title: { fr: 'N-MOS côté bas (+12 V → charge → D)', ar: 'N-MOS جهة الأرضي (Low-Side)', en: 'Low-Side N-MOS (+12 V → Load → D)' },
        summary: {
          fr: 'Charge reliée au $+12\\,\\text{V}$, drain vers source, source à la masse : grille haute ($+10\\,\\text{V}$) = ON ; grille basse ($0\\,\\text{V}$) = OFF.',
          ar: 'الحمل مربوط بـ +12 V والمصرف يتجه إلى الأرضي — بوابة مرتفعة (+10 V) تعني التشغيل، وبوابة منخفضة (0 V) تعني الإطفاء.',
          en: 'Load tied to $+12\\,\\text{V}$, drain to source, source to ground: gate high ($+10\\,\\text{V}$) = ON; gate low ($0\\,\\text{V}$) = OFF.',
        },
        howItWorks: {
          fr: '### Le câblage\nLa charge est reliée en permanence au $+12\\,\\text{V}$ ; son autre borne rejoint le drain du N-MOS, dont la source est à $0\\,\\text{V}$.\n\n### La commande\nComme $V_S = 0\\,\\text{V}$, la tension de commande est simplement $V_{GS} = V_G$.\n\n- **$V_G = 0\\,\\text{V}$** (imposé par la résistance de rappel de $10\\,\\text{k}\\Omega$) : le circuit est ouvert et le drain monte à $+12\\,\\text{V}$.\n- **$V_G = +10\\,\\text{V}$** : le N-MOS relie le drain au $0\\,\\text{V}$ et la charge est alimentée.',
          ar: 'يبقى الحمل متصلاً دائماً بالخط الموجب +12 V، بينما يتجه طرفه الآخر إلى مصرف N-MOS (الذي يرتبط منبعه بـ 0 V). وبما أن V_S = 0 V، فإن جهد التحكم V_GS يساوي V_G مباشرة. عند V_G = 0 V (تثبته مقاومة السحب 10 kΩ)، تبقى الدارة مفتوحة ويرتفع جهد المصرف إلى +12 V. وبمجرد وصول V_G إلى +10 V، يوصل N-MOS المصرف بالأرضي فيعمل الحمل.',
          en: '### Wiring\nThe load is permanently tied to $+12\\,\\text{V}$; its other terminal goes to the drain of the N-MOS, whose source is at $0\\,\\text{V}$.\n\n### Control\nSince $V_S = 0\\,\\text{V}$, the control voltage is simply $V_{GS} = V_G$.\n\n- **$V_G = 0\\,\\text{V}$** (held by the $10\\,\\text{k}\\Omega$ pull-down): the circuit is open and the drain rises to $+12\\,\\text{V}$.\n- **$V_G = +10\\,\\text{V}$**: the N-MOS connects the drain to $0\\,\\text{V}$ and the load is powered.',
        },
        components: ['IRF540 (N-MOS)', 'Charge 12 V', '10k Pull-down'],
      },
      {
        id: 'pmos-highside',
        pageRef: 'Exp. 3B · IRF9540',
        title: { fr: 'P-MOS côté haut (+12 V → S → D → charge)', ar: 'P-MOS جهة الموجب (High-Side)', en: 'High-Side P-MOS (+12 V → S → D → Load)' },
        summary: {
          fr: 'Source au $+12\\,\\text{V}$ : grille tirée à $0\\,\\text{V}$ $\\Rightarrow$ $V_{GS} = -12\\,\\text{V}$ (ON) ; grille à $+12\\,\\text{V}$ $\\Rightarrow$ $V_{GS} = 0\\,\\text{V}$ (OFF).',
          ar: 'المنبع عند +12 V — خفض البوابة إلى 0 V يعطي V_GS = −12 V (تشغيل)، ورفعها إلى +12 V يعطي V_GS = 0 V (إطفاء).',
          en: 'Source at $+12\\,\\text{V}$: gate pulled to $0\\,\\text{V}$ $\\Rightarrow$ $V_{GS} = -12\\,\\text{V}$ (ON); gate at $+12\\,\\text{V}$ $\\Rightarrow$ $V_{GS} = 0\\,\\text{V}$ (OFF).',
        },
        howItWorks: {
          fr: '### Le câblage\nIci, le P-MOS coupe le **fil positif** ($+12\\,\\text{V}$) en amont de la charge, dont l’autre borne reste reliée au $0\\,\\text{V}$. La source est fixée à $+12\\,\\text{V}$.\n\n### La commande\n- **Bloqué** : la résistance de rappel (pull-up) de $10\\,\\text{k}\\Omega$ tire la grille à $+12\\,\\text{V}$, d’où $V_{GS} = 12 - 12 = 0\\,\\text{V}$.\n- **Passant** : on abaisse la grille à $0\\,\\text{V}$, d’où $V_{GS} = 0 - 12 = -12\\,\\text{V}$. Le canal P s’ouvre complètement et le $+12\\,\\text{V}$ alimente la charge.',
          ar: 'هنا يقطع الـ P-MOS السلك الموجب (+12 V) قبل الحمل المربوط بالأرضي 0 V. المنبع مثبت عند +12 V؛ لذا عندما تسحب مقاومة الرفع 10 kΩ البوابة إلى +12 V، يصبح V_GS = 12 − 12 = 0 V ويتوقف الترانزستور. ولتشغيله، نخفض البوابة إلى 0 V؛ فيصير V_GS = 0 − 12 = −12 V، وتفتح القناة P بالكامل لتمرير +12 V إلى الحمل.',
          en: '### Wiring\nHere, the P-MOS switches the **positive wire** ($+12\\,\\text{V}$) ahead of the load, whose other terminal stays at $0\\,\\text{V}$. The source is fixed at $+12\\,\\text{V}$.\n\n### Control\n- **Off**: the $10\\,\\text{k}\\Omega$ pull-up pulls the gate to $+12\\,\\text{V}$, so $V_{GS} = 12 - 12 = 0\\,\\text{V}$.\n- **On**: the gate is pulled down to $0\\,\\text{V}$, so $V_{GS} = 0 - 12 = -12\\,\\text{V}$. The P-channel opens fully and $+12\\,\\text{V}$ powers the load.',
        },
        components: ['IRF9540 (P-MOS)', 'Charge 12 V', '10k Pull-up'],
      },
      {
        id: 'pmos-reverse-polarity',
        pageRef: 'Exp. 3C · Anti-inversion',
        title: { fr: 'Protection contre l’inversion de polarité, sans perte', ar: 'حماية عكس القطبية بدون هبوط جهد', en: 'Lossless Reverse-Polarity Protection' },
        summary: {
          fr: 'Inversez la batterie de $12\\,\\text{V}$ : le P-MOS protège instantanément la charge, sans aucune chute de diode de $0{,}7\\,\\text{V}$ en fonctionnement normal.',
          ar: 'اقلب بطارية 12 V لترى كيف يحمي الـ P-MOS الحمل فوراً، مع عمله في الوضع الطبيعي دون خسارة الـ 0.7 V المعتادة في الدايود.',
          en: 'Reverse the $12\\,\\text{V}$ battery: the P-MOS protects the load instantly, with no $0.7\\,\\text{V}$ diode drop in normal operation.',
        },
        howItWorks: {
          fr: '### Un montage volontairement « à l’envers »\nSur le fil positif, le P-MOS est branché ainsi :\n\n- le **drain** côté batterie ;\n- la **source** côté charge ;\n- la **grille** reliée à la masse (protégée par une diode Zener de $12\\,\\text{V}$).\n\n### Batterie dans le bon sens\n1. La diode interne conduit d’abord et amène la source vers $+11{,}3\\,\\text{V}$.\n2. Aussitôt, $V_{GS} \\approx -11{,}3\\,\\text{V}$ : le canal P s’ouvre (environ $30\\,\\text{m}\\Omega$).\n3. Le canal court-circuite la diode et supprime presque toute la perte de tension.\n\n### Batterie à l’envers\nLa diode est bloquée et $V_{GS} \\geq 0$ : le circuit reste **totalement coupé**.\n\n[Note pédagogique : $11{,}3\\,\\text{V} = 12\\,\\text{V} - 0{,}7\\,\\text{V}$, soit la tension de la batterie moins la chute dans la diode interne, avant que le canal ne prenne le relais.]',
          ar: 'يُوصل الـ P-MOS عمداً «بالعكس» على السلك الموجب — المصرف يتجه نحو البطارية، والمنبع نحو الحمل، والبوابة متصلة بالأرضي (مع حماية بدايود زينر 12 V). في الاتجاه السليم، يرفع الدايود الداخلي جهد المنبع أولاً إلى نحو +11.3 V. عندها يهبط V_GS فوراً إلى ≈ −11.3 V فيفتح القناة P (~30 mΩ) لتتجاوز الدايود وتلغي هبوط الجهد تقريباً. أما إذا عُكست البطارية، فيحجب الدايود التيار ويبقي V_GS ≥ 0 الدارة مقطوعة تماماً.',
          en: '### A deliberately “backwards” connection\nOn the positive wire, the P-MOS is connected as follows:\n\n- **drain** on the battery side;\n- **source** on the load side;\n- **gate** tied to ground (protected by a $12\\,\\text{V}$ Zener diode).\n\n### Battery the right way round\n1. The internal diode conducts first and brings the source up to about $+11.3\\,\\text{V}$.\n2. Immediately, $V_{GS} \\approx -11.3\\,\\text{V}$: the P-channel opens (about $30\\,\\text{m}\\Omega$).\n3. The channel shorts out the diode and removes almost all the voltage loss.\n\n### Battery reversed\nThe diode is blocked and $V_{GS} \\geq 0$: the circuit stays **completely off**.\n\n[Teaching note: $11.3\\,\\text{V} = 12\\,\\text{V} - 0.7\\,\\text{V}$, the battery voltage minus the internal diode drop, before the channel takes over.]',
        },
        components: ['IRF4905 (P-MOS)', 'Batterie 12 V', 'Zener 12V'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans un montage côté haut, avec un P-MOS dont la source est au $+12\\,\\text{V}$, on applique $+5\\,\\text{V}$ sur la grille (au lieu de $+12\\,\\text{V}$) pour tenter de le bloquer. Que se passe-t-il ?',
        ar: 'في دارة High-Side بترانزستور P-MOS منبعه عند +12V، وضعتَ +5V على البوابة (بدلاً من +12V) محاولاً إطفاءه. ماذا يحدث؟',
        en: 'In a high-side circuit with a P-MOS whose source is at $+12\\,\\text{V}$, $+5\\,\\text{V}$ is applied to the gate (instead of $+12\\,\\text{V}$) to try to turn it off. What happens?',
      },
      options: [
        { fr: 'Il se bloque proprement car $+5\\,\\text{V}$ est positif', ar: 'ينطفئ تماماً لأن +5V جهد موجب', en: 'It turns off cleanly because $+5\\,\\text{V}$ is positive' },
        { fr: 'Il reste PASSANT car $V_{GS} = 5 - 12 = -7\\,\\text{V}$ ($< -4\\,\\text{V}$) !', ar: 'يبقى مضاءً لأن V_GS = 5 − 12 = −7V وهو سالب يكفي لتشغيله!', en: 'It stays ON because $V_{GS} = 5 - 12 = -7\\,\\text{V}$ ($< -4\\,\\text{V}$)!' },
        { fr: 'Le drain devient négatif', ar: 'يصبح المصرف سالباً', en: 'The drain goes negative' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : il reste passant.** Ce qui compte, c’est l’écart entre grille et source :\n$$V_{GS} = V_G - V_S = 5\\,\\text{V} - 12\\,\\text{V} = -7\\,\\text{V}$$\nComme $-7\\,\\text{V}$ dépasse largement le seuil de $-4\\,\\text{V}$, le P-MOS reste complètement ouvert.\n\n**Solution** : pour commander un P-MOS sur du $+12\\,\\text{V}$ depuis un circuit $5\\,\\text{V}$, on intercale un petit N-MOS (ou un NPN) et une résistance de rappel vers le $+12\\,\\text{V}$.',
        ar: 'المهم حقاً هو الفرق V_GS = V_G − V_S = 5 V − 12 V = −7 V! وبما أن −7 V تتجاوز بكثير عتبة −4 V، يظل الـ P-MOS مفتوحاً على اتساعه. لقيادة P-MOS على خط +12 V انطلاقاً من متحكم 5 V، يجب وضع ترانزستور N-MOS (أو NPN) ومقاومة رفع نحو +12 V.',
        en: '**Answer: it stays on.** What matters is the gate-to-source difference:\n$$V_{GS} = V_G - V_S = 5\\,\\text{V} - 12\\,\\text{V} = -7\\,\\text{V}$$\nSince $-7\\,\\text{V}$ is well beyond the $-4\\,\\text{V}$ threshold, the P-MOS stays fully open.\n\n**Solution**: to drive a P-MOS on a $+12\\,\\text{V}$ rail from a $5\\,\\text{V}$ circuit, insert a small N-MOS (or NPN) and a pull-up resistor to $+12\\,\\text{V}$.',
      },
    },
    teacherNote: {
      fr: '**Erreur n° 1 avec un P-MOS** : relier directement une sortie $5\\,\\text{V}$ à la grille d’un P-MOS alimenté en $12\\,\\text{V}$. Non seulement le P-MOS ne se bloque jamais, mais le $12\\,\\text{V}$ risque aussi d’endommager le microcontrôleur.',
      ar: 'الخطأ رقم 1 مع P-MOS — توصيل مخرج 5 V مباشرةً ببوابة P-MOS يغذي 12 V. لا يقتصر الأمر على عدم انطفاء الـ P-MOS أبداً، بل قد يُتلف جهد 12 V المتحكم الدقيق أيضاً.',
      en: '**P-MOS mistake no. 1**: connecting a $5\\,\\text{V}$ output directly to the gate of a P-MOS on a $12\\,\\text{V}$ rail. Not only does the P-MOS never turn off, but the $12\\,\\text{V}$ may also damage the microcontroller.',
    },
  },
  {
    id: 4,
    slug: 'cmos-push-pull',
    pageRef: 'Module 4 · CMOS & Shoot-Through',
    title: {
      fr: '4. L’inverseur CMOS et le danger du shoot-through',
      ar: '٤. بوابة CMOS المتكاملة وخطر تيار القصر (Shoot-Through)',
      en: '4. The CMOS Inverter & the Shoot-Through Hazard',
    },
    subtitle: {
      fr: '**Consommation nulle au repos**, mais **court-circuit transitoire** si les deux transistors conduisent ensemble pendant le basculement',
      ar: 'استهلاك صفري في الراحة، لكن يحدث قصر لحظي إذا تداخل زمن فتح الترانزستورين',
      en: '**Zero standby consumption**, but a **transient short circuit** if both transistors conduct together during switching',
    },
    analogyTitle: {
      fr: 'Analogie : deux écluses synchronisées (temps mort)',
      ar: 'التشبيه: بوابتا ماء متزامنتان (الزمن الميت)',
      en: 'Analogy: Two Synchronised Locks (Dead-Time)',
    },
    analogyText: {
      fr: 'Le P-MOS du haut et le N-MOS du bas ne doivent **jamais être ouverts en même temps** : sinon, l’alimentation de $+5\\,\\text{V}$ se vide directement vers la masse, sans passer par la charge !\n\nOn insère donc un bref **temps mort** (dead-time) : il garantit que l’un est bien bloqué avant que l’autre ne s’ouvre.',
      ar: 'يجب ألّا يُفتح الـ P-MOS العلوي والـ N-MOS السفلي في اللحظة نفسها أبداً؛ وإلّا يتفرغ مصدر +5 V مباشرةً نحو الأرضي 0 V دون المرور بالحمل! إضافة «زمن ميت» قصير (Dead-Time) تضمن إغلاق أحدهما تماماً قبل أن يبدأ الآخر بالفتح.',
      en: 'The top P-MOS and the bottom N-MOS must **never be open at the same time**: otherwise the $+5\\,\\text{V}$ supply drains straight to ground without passing through the load!\n\nA brief **dead-time** is therefore inserted: it guarantees that one is fully off before the other turns on.',
    },
    theory: [
      {
        fr: '### L’inverseur CMOS\nUn P-MOS relié à $+V_{DD}$ et un N-MOS relié à $0\\,\\text{V}$ forment l’**inverseur CMOS**, brique de base de toute l’électronique numérique :\n\n- **$V_{in} = 0\\,\\text{V}$** : le P-MOS conduit, le N-MOS est bloqué. La sortie est au niveau HAUT, avec $I_{statique} = 0$.\n- **$V_{in} = V_{DD}$** : les rôles s’inversent et la sortie passe au niveau BAS.',
        ar: 'يشكّل ترانزستور P-MOS مربوطاً بـ +V_DD و N-MOS مربوطاً بـ 0 V معاً بوابة العاكس CMOS، وهي اللبنة الأساسية لكل الإلكترونيات الرقمية. عندما يكون V_in = 0 V يوصّل P-MOS ويقطع N-MOS (الخرج HIGH مع I_statique = 0)؛ وعند V_in = V_DD تتبادل الأدوار.',
        en: '### The CMOS inverter\nA P-MOS tied to $+V_{DD}$ and an N-MOS tied to $0\\,\\text{V}$ form the **CMOS inverter**, the basic building block of all digital electronics:\n\n- **$V_{in} = 0\\,\\text{V}$**: the P-MOS conducts, the N-MOS is off. The output is HIGH, with $I_{static} = 0$.\n- **$V_{in} = V_{DD}$**: the roles swap and the output goes LOW.',
      },
      {
        fr: '### Le point faible : la mi-tension\nVers $V_{in} \\approx V_{DD}/2$, les **deux MOSFET conduisent simultanément**. Un pic de courant de court-circuit (« **shoot-through** ») circule alors directement de $+V_{DD}$ vers la masse. Dans les étages de puissance, on l’évite en ajoutant un **temps mort**.',
        ar: 'في المقابل، عند منتصف الجهد (V_in ≈ V_DD / 2)، يصبح كلا الترانزستورين موصلين في آنٍ واحد. عندها يندفع تيار قصر عابر («shoot-through») مباشرة من +V_DD نحو الأرضي GND. ولتفادي ذلك في مراحل القدرة، نضيف زمناً ميتاً (dead-time).',
        en: '### The weak spot: mid-supply\nAround $V_{in} \\approx V_{DD}/2$, **both MOSFETs conduct simultaneously**. A short-circuit current spike (“**shoot-through**”) then flows straight from $+V_{DD}$ to ground. In power stages, it is avoided by adding a **dead-time**.',
      },
    ],
    formula: '$I_{static} \\approx 0 \\ (\\text{CMOS}) \\quad \\big| \\quad t_{dead} > t_{off}$',
    formulaVars: [
      { symbol: '$V_{out}$', meaning: { fr: 'Sortie logique inversée ($0 \\leftrightarrow +5\\,\\text{V}$)', ar: 'الخرج المنطقي المعكوس (0 ↔ +5V)', en: 'Inverted logic output ($0 \\leftrightarrow +5\\,\\text{V}$)' }, unit: '$\\text{V}$' },
      { symbol: '$I_{shoot}$', meaning: { fr: 'Courant de court-circuit transversal', ar: 'تيار القصر العابر بين التغذية والأرضي', en: 'Cross-conduction short-circuit current' }, unit: '$\\text{mA}$ – $\\text{A}$' },
    ],
    examples: [
      {
        id: 'cmos-inverter',
        pageRef: 'Exp. 4A · Inverseur CMOS',
        title: { fr: 'Inverseur logique CMOS sans perte', ar: 'عاكس منطقي CMOS بلا استهلاك سكون', en: 'Lossless CMOS Logic Inverter' },
        summary: {
          fr: 'Basculez $V_{in}$ entre $0\\,\\text{V}$ et $5\\,\\text{V}$ : la consommation est nulle aux extrêmes, et une zone critique apparaît au milieu, vers $2{,}5\\,\\text{V}$.',
          ar: 'بدّل V_in بين 0 V و 5 V — لاحظ انعدام الاستهلاك في الطرفين والمنطقة الحرجة في المنتصف عند 2.5 V.',
          en: 'Toggle $V_{in}$ between $0\\,\\text{V}$ and $5\\,\\text{V}$: consumption is zero at both extremes, and a critical zone appears in the middle, around $2.5\\,\\text{V}$.',
        },
        howItWorks: {
          fr: '### Le câblage\nLes grilles du P-MOS (en haut, sur $+5\\,\\text{V}$) et du N-MOS (en bas, à $0\\,\\text{V}$) reçoivent **la même tension** $V_{in}$. Leurs drains, reliés ensemble, fournissent la sortie $V_{out}$.\n\n### Les trois situations\n- **$V_{in} = 0\\,\\text{V}$** : seul le P-MOS conduit ($V_{GS} = -5\\,\\text{V}$). La sortie vaut $+5\\,\\text{V}$, sans aucune fuite vers la masse.\n- **$V_{in} = +5\\,\\text{V}$** : seul le N-MOS conduit. $V_{out}$ passe à $0\\,\\text{V}$, toujours avec $I_{statique} \\approx 0$.\n- **$V_{in} \\approx 2{,}5\\,\\text{V}$** : les deux canaux sont **entrouverts ensemble** et laissent passer un pic de courant transversal.',
          ar: 'تستقبل بوابة P-MOS (في الأعلى على +5 V) وبوابة N-MOS (في الأسفل عند 0 V) إشارة الدخل V_in نفسها، ويشكّل مصبّهما المشترك المخرج V_out. عند V_in = 0 V، يوصّل P-MOS وحده (V_GS = −5 V) فيكون الخرج +5 V دون أي تسريب للأرضي. وعند V_in = +5 V، يوصّل N-MOS وحده فينتقل V_out إلى 0 V مع بقاء I_statique ≈ 0. وفقط حول المنتصف (~2.5 V) تنفتح القناتان معاً للحظة وتسمحان بمرور نبضة قصر.',
          en: '### Wiring\nThe gates of the P-MOS (top, on $+5\\,\\text{V}$) and of the N-MOS (bottom, at $0\\,\\text{V}$) receive **the same voltage** $V_{in}$. Their drains, tied together, provide the output $V_{out}$.\n\n### The three situations\n- **$V_{in} = 0\\,\\text{V}$**: only the P-MOS conducts ($V_{GS} = -5\\,\\text{V}$). The output is $+5\\,\\text{V}$, with no leakage to ground.\n- **$V_{in} = +5\\,\\text{V}$**: only the N-MOS conducts. $V_{out}$ goes to $0\\,\\text{V}$, still with $I_{static} \\approx 0$.\n- **$V_{in} \\approx 2.5\\,\\text{V}$**: both channels are **partly open together** and let a cross-conduction current spike through.',
        },
        components: ['2N7000 (N-MOS)', 'BS250 (P-MOS)', '5V'],
      },
      {
        id: 'shoot-through-trap',
        pageRef: 'Exp. 4B · Temps mort',
        title: { fr: 'Protection par temps mort (dead-time)', ar: 'الحماية بالزمن الميت (Dead-Time)', en: 'Dead-Time Protection' },
        summary: {
          fr: 'Désactivez puis réactivez le temps mort à mi-course ($V_{in} = 2{,}5\\,\\text{V}$) : le pic destructeur disparaît immédiatement.',
          ar: 'أوقف ثم أعد تفعيل الزمن الميت عند منتصف المسار (V_in = 2.5 V) لتشاهد اختفاء نبضة القصر المدمّرة فوراً.',
          en: 'Disable then re-enable dead-time at mid-swing ($V_{in} = 2.5\\,\\text{V}$): the destructive spike disappears immediately.',
        },
        howItWorks: {
          fr: '### Des grilles commandées séparément\nDans un **demi-pont de puissance**, on ne relie jamais les deux grilles au même fil : le circuit de commande pilote **séparément** le MOSFET du haut et celui du bas.\n\n### Le rôle du temps mort\nAu moment du basculement (vers $2{,}5\\,\\text{V}$), le temps mort **retarde l’ouverture** du second transistor de quelques centaines de nanosecondes. Le premier a ainsi le temps de vider sa grille et de se bloquer complètement : le court-circuit $+V \\rightarrow$ masse est supprimé.',
          ar: 'في نصف جسر القدرة، لا نوصل البوابتين بسلك واحد أبداً؛ بل تقود دارة التشغيل MOSFET العلوي والسفلي بشكل مستقل. وعند لحظة التبديل (قرب 2.5 V)، يؤخّر «الزمن الميت» تشغيل الترانزستور الثاني بضع مئات من النانوثانية، فيمنح الأول وقتاً كافياً لتفريغ بوابته والإغلاق تماماً قبل أن يفتح الآخر، مما يمنع قصر +V → GND.',
          en: '### Separately driven gates\nIn a **power half-bridge**, the two gates are never tied to the same wire: the driver circuit controls the top and bottom MOSFETs **separately**.\n\n### The role of dead-time\nAt the switching moment (around $2.5\\,\\text{V}$), the dead-time **delays the turn-on** of the second transistor by a few hundred nanoseconds. The first one thus has time to discharge its gate and turn fully off: the $+V \\rightarrow$ ground short circuit is eliminated.',
        },
        components: ['Half-Bridge', 'Driver Dead-Time', 'Shunt'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans un inverseur CMOS alimenté en $+5\\,\\text{V}$, à quel moment la consommation atteint-elle un pic brutal ?',
        ar: 'في بوابة CMOS المغذاة بـ +5V، متى يقفز استهلاك التيار إلى ذروة مفاجئة؟',
        en: 'In a CMOS inverter supplied at $+5\\,\\text{V}$, when does the current draw spike sharply?',
      },
      options: [
        { fr: 'Quand $V_{in} = 0\\,\\text{V}$ (fixe)', ar: 'عند ثبات الدخل على 0V', en: 'When $V_{in} = 0\\,\\text{V}$ (steady)' },
        { fr: 'Quand $V_{in} = +5\\,\\text{V}$ (fixe)', ar: 'عند ثبات الدخل على +5V', en: 'When $V_{in} = +5\\,\\text{V}$ (steady)' },
        { fr: 'Pendant le passage par $V_{in} \\approx 2{,}5\\,\\text{V}$ (basculement)', ar: 'أثناء عبور الدخل لنقطة المنتصف ≈ 2.5V', en: 'While passing through $V_{in} \\approx 2.5\\,\\text{V}$ (switching)' },
      ],
      correctIndex: 2,
      explanation: {
        fr: '**Réponse : pendant le basculement.**\n\n- Aux extrêmes ($0\\,\\text{V}$ et $5\\,\\text{V}$), l’un des deux MOSFET est **complètement bloqué** : aucun courant ne traverse la branche.\n- Au passage par le milieu ($V_{in} \\approx 2{,}5\\,\\text{V}$), le P-MOS et le N-MOS **conduisent ensemble**.\n\nC’est précisément pour cette raison qu’un processeur **chauffe davantage** lorsqu’on augmente sa fréquence : il bascule plus souvent !',
        ar: 'عند الطرفين (0 V و 5 V) يكون أحد الترانزستورين مغلقاً تماماً، فلا يعبر أي تيار في الجسر. وفقط عند العبور بالمنتصف (V_in ≈ 2.5 V) يوصّل P-MOS و N-MOS معاً؛ ولهذا السبب بالضبط تزداد سخونة المعالجات كلما رفعنا ترددها!',
        en: '**Answer: during switching.**\n\n- At the extremes ($0\\,\\text{V}$ and $5\\,\\text{V}$), one of the two MOSFETs is **fully off**: no current flows through the leg.\n- Passing through the middle ($V_{in} \\approx 2.5\\,\\text{V}$), the P-MOS and the N-MOS **conduct together**.\n\nThis is precisely why a processor **runs hotter** when its clock frequency is raised: it switches more often!',
      },
    },
    teacherNote: {
      fr: '**Lien avec l’informatique.** Des milliards de paires P-MOS + N-MOS basculent chaque seconde dans un processeur. Des transitions plus rapides **réduisent le temps passé** dans cette zone de court-circuit.',
      ar: 'ربط ملموس بالحوسبة — تبدّل مليارات الأزواج من P-MOS + N-MOS حالتها كل ثانية داخل معالجك. وكلما كانت الانتقالات أسرع، قلّ الزمن الضائع داخل منطقة القصر هذه.',
      en: '**Link with computing.** Billions of P-MOS + N-MOS pairs switch every second inside a processor. Faster transitions **reduce the time spent** in this short-circuit zone.',
    },
  },
  {
    id: 5,
    slug: 'gate-charge-pwm',
    pageRef: 'Module 5 · R_G & Plateau Miller',
    title: {
      fr: '5. Résistance de grille R_G, plateau Miller et MLI rapide',
      ar: '٥. مقاومة البوابة R_G ومنطقة ميلر في التبديل السريع PWM',
      en: '5. Gate Resistor R_G, Miller Plateau & Fast PWM',
    },
    subtitle: {
      fr: 'En haute fréquence, charger et décharger $C_{iss}$ exige de **véritables ampères transitoires**',
      ar: 'في الترددات العالية، يتطلب شحن البوابة C_iss وتفريغها تياراً لحظياً حقيقياً',
      en: 'At high frequency, charging and discharging $C_{iss}$ takes **real transient amps**',
    },
    analogyTitle: {
      fr: 'Analogie : gonfler vite une chambre à air (t = R_G × C_iss)',
      ar: 'التشبيه: نفخ حجرة هوائية بسرعة (t = R_G × C_iss)',
      en: 'Analogy: Quickly Inflating an Inner Tube (t = R_G × C_iss)',
    },
    analogyText: {
      fr: 'Au repos, la « poche » de grille ne consomme rien. Mais pour ouvrir et fermer la vanne **25 000 fois par seconde** ($25\\,\\text{kHz}$), il faut la **remplir puis la vider à chaque cycle** !\n\nUn tuyau trop étroit ($R_G = 1\\,\\text{k}\\Omega$) freine la manœuvre : la vanne reste longtemps entrouverte et **chauffe fortement**.',
      ar: 'في حالة السكون، لا تستهلك حجرة البوابة شيئاً. لكن إذا أردت فتح الصمّام وإغلاقه 25,000 مرة في الثانية (25 kHz)، فلا بد من ملئه وتفريغه في كل دورة! وإذا كان الأنبوب ضيقاً جداً (R_G = 1 kΩ)، تتباطأ الحركة فيبقى الصمّام نصف مفتوح مدة طويلة ويسخن بقوة.',
      en: 'At rest, the gate “pocket” consumes nothing. But to open and close the valve **25,000 times a second** ($25\\,\\text{kHz}$), it must be **filled and emptied on every cycle**!\n\nA pipe that is too narrow ($R_G = 1\\,\\text{k}\\Omega$) slows the operation: the valve spends a long time half-open and **heats up badly**.',
    },
    theory: [
      {
        fr: '### Une idée reçue\nOn entend souvent qu’« un MOSFET ne consomme rien sur sa grille ». **Ce n’est vrai qu’en continu !** À chaque basculement MLI (PWM), le circuit de commande doit fournir un **pic de courant** pour charger $C_{iss}$ et franchir le **plateau Miller** $Q_{gd}$ :\n$$I_{pic} = \\dfrac{V_{drv}}{R_G}$$',
        ar: 'كثيراً ما يُقال إن «بوابة الـ MOSFET لا تستهلك أي تيار» — وهذا صحيح في التيار المستمر فقط! عند كل تبديل PWM، يجب على دارة القيادة دفع نبضة تيار I_pic = V_drv / R_G لشحن C_iss وتجاوز هضبة ميلر Q_gd.',
        en: '### A common misconception\nPeople often say that “a MOSFET draws nothing at its gate”. **That is only true at DC!** On every PWM transition, the driver must supply a **current spike** to charge $C_{iss}$ and get through the **Miller plateau** $Q_{gd}$:\n$$I_{pk} = \\dfrac{V_{drv}}{R_G}$$',
      },
      {
        fr: '### Le choix de $R_G$\n- **$R_G = 10$ à $47\\,\\Omega$** avec un circuit de commande adapté : le transistor bascule en environ $50\\,\\text{ns}$ et chauffe très peu.\n- **$R_G = 1\\,\\text{k}\\Omega$ à $50\\,\\text{kHz}$** : les fronts deviennent mous et la température s’envole.',
        ar: 'باستخدام مقاومة R_G بين 10 و 47 Ω مع مشغّل مناسب، ينقلب الترانزستور خلال ~50 ns ولا يسخن تقريباً. وعلى العكس، مع R_G = 1 kΩ عند 50 kHz، تصبح الحواف بطيئة وترتفع الحرارة بشدة.',
        en: '### Choosing $R_G$\n- **$R_G = 10$ to $47\\,\\Omega$** with a suitable driver: the transistor switches in about $50\\,\\text{ns}$ and barely warms up.\n- **$R_G = 1\\,\\text{k}\\Omega$ at $50\\,\\text{kHz}$**: edges become sluggish and the temperature soars.',
      },
    ],
    formula: '$t_{sw} \\approx R_G \\times C_{eff} \\quad \\big| \\quad I_{pic} = \\dfrac{V_{drv}}{R_G}$',
    formulaVars: [
      { symbol: '$R_G$', meaning: { fr: 'Résistance série de grille (amortissement)', ar: 'مقاومة البوابة التسلسلية', en: 'Series gate resistor (damping)' }, unit: '$\\Omega$' },
      { symbol: '$Q_g$', meaning: { fr: 'Charge totale de grille à fournir', ar: 'الشحنة الكلية المطلوبة للبوابة', en: 'Total gate charge to deliver' }, unit: '$\\text{nC}$' },
      { symbol: '$f_{PWM}$', meaning: { fr: 'Fréquence de découpage MLI', ar: 'تردد نبضات PWM', en: 'PWM switching frequency' }, unit: '$\\text{kHz}$' },
    ],
    examples: [
      {
        id: 'pwm-gate-drive',
        pageRef: 'Exp. 5A · Plateau Miller',
        title: { fr: 'Effet de R_G à l’oscilloscope (25 kHz)', ar: 'تأثير R_G على راسم الإشارة (25 kHz)', en: 'Effect of R_G on the Scope (25 kHz)' },
        summary: {
          fr: 'Augmentez $R_G$ de $10\\,\\Omega$ à $1\\,\\text{k}\\Omega$ : le signal $V_{GS}$ s’arrondit et les pertes de commutation explosent.',
          ar: 'ارفع R_G من 10 Ω إلى 1 kΩ وراقب كيف تتقوّس حافة الإشارة V_GS وكيف تقفز خسائر التبديل.',
          en: 'Increase $R_G$ from $10\\,\\Omega$ to $1\\,\\text{k}\\Omega$: the $V_{GS}$ waveform rounds off and switching losses explode.',
        },
        howItWorks: {
          fr: '1. **Un filtre RC.** La résistance série $R_G$ forme un filtre RC avec la capacité de grille $C_{iss}$.\n2. **Courant limité.** À chaque front MLI, le circuit de commande $10\\,\\text{V}$ charge ou décharge cette capacité avec un courant maximal $I_{pic} = \\dfrac{10\\,\\text{V}}{R_G}$.\n3. **Le plateau Miller.** Vers $4$ à $5\\,\\text{V}$, $V_{GS}$ marque un palier : le courant de grille sert alors surtout à faire **basculer $V_{DS}$**.\n4. **Conséquence.** Si $R_G$ est grande ($1\\,\\text{k}\\Omega$), ce passage s’étire et le MOSFET chauffe à chaque cycle.\n\n[Note pédagogique : pendant le plateau Miller, $V_{GS}$ cesse de monter car le courant de grille est entièrement absorbé par la capacité grille-drain $C_{gd}$, qui doit se décharger au fur et à mesure que $V_{DS}$ chute.]',
          ar: 'تكوّن المقاومة التسلسلية R_G مرشّح RC مع سعة البوابة C_iss. عند كل حافة PWM، يقوم المشغّل ذو الـ 10 V بشحن هذه السعة أو تفريغها بتيار أقصاه I_pic = 10 V / R_G. وعلى هضبة ميلر (قرب 4–5 V)، يُستهلك معظم التيار في قلب الجهد V_DS. وإذا كانت R_G كبيرة (1 kΩ)، تطول هذه المرحلة ويسخن الـ MOSFET في كل دورة.',
          en: '1. **An RC filter.** The series resistor $R_G$ forms an RC filter with the gate capacitance $C_{iss}$.\n2. **Limited current.** On each PWM edge, the $10\\,\\text{V}$ driver charges or discharges this capacitance with a peak current $I_{pk} = \\dfrac{10\\,\\text{V}}{R_G}$.\n3. **The Miller plateau.** Around $4$ to $5\\,\\text{V}$, $V_{GS}$ flattens out: the gate current is then mainly used to **swing $V_{DS}$**.\n4. **Consequence.** If $R_G$ is large ($1\\,\\text{k}\\Omega$), this phase stretches out and the MOSFET heats up on every cycle.\n\n[Teaching note: during the Miller plateau, $V_{GS}$ stops rising because the gate current is entirely absorbed by the gate-drain capacitance $C_{gd}$, which must discharge as $V_{DS}$ falls.]',
        },
        components: ['IRLZ44N', 'R_G (10Ω..1k)', 'Driver 10V', 'PWM'],
      },
      {
        id: 'motor-pwm-mosfet',
        pageRef: 'Exp. 5B · Variateur Moteur',
        title: { fr: 'Variateur de moteur 12 V à haut rendement', ar: 'متحكّم سرعة محرك 12 V عالي الكفاءة', en: 'High-Efficiency 12 V Motor Speed Controller' },
        summary: {
          fr: 'Réglez le rapport cyclique ($10$ à $100\\,\\%$) et la fréquence MLI pour commander un moteur $12\\,\\text{V}$ sans échauffement.',
          ar: 'اضبط نسبة التشغيل (10–100%) وتردد PWM للتحكّم في محرك 12 V من دون حرارة.',
          en: 'Set the duty cycle ($10$ to $100\\,\\%$) and the PWM frequency to control a $12\\,\\text{V}$ motor without heating.',
        },
        howItWorks: {
          fr: '### Deux états seulement\nÀ $25\\,\\text{kHz}$ (fréquence inaudible), le MOSFET alterne rapidement entre :\n\n- **bloqué** : aucune perte ;\n- **complètement ouvert** : $V_{DS} \\approx 0\\,\\text{V}$.\n\n### Le rôle du moteur et de la diode\n- Le moteur reçoit une **tension moyenne** $D \\times 12\\,\\text{V}$ ; sa bobine lisse naturellement le courant.\n- Quand le MOSFET se bloque, la **diode Schottky** placée aux bornes du moteur offre un chemin de retour au courant inductif et protège le drain des surtensions.',
          ar: 'عند تردد 25 kHz (غير مسموع)، يتناوب الـ MOSFET بسرعة بين القطع الكامل (بلا خسارة) والفتح التام (V_DS ≈ 0 V). يتلقى المحرك جهداً متوسطاً قدره D × 12 V، بينما يقوم ملفّ المحرك نفسه بتنعيم التيار طبيعياً. وعند إغلاق الـ MOSFET، توفّر دايود شوتكي الموصولة على المحرك مسار عودة لتيار الحث وتحمي المصرف من ارتفاعات الجهد المفاجئة.',
          en: '### Only two states\nAt $25\\,\\text{kHz}$ (inaudible), the MOSFET alternates quickly between:\n\n- **off**: no loss;\n- **fully on**: $V_{DS} \\approx 0\\,\\text{V}$.\n\n### The role of the motor and the diode\n- The motor receives an **average voltage** $D \\times 12\\,\\text{V}$; its winding naturally smooths the current.\n- When the MOSFET turns off, the **Schottky diode** across the motor gives the inductive current a return path and protects the drain from overvoltage.',
        },
        components: ['IRLZ44N', 'Moteur 12V', 'Diode Schottky'],
      },
    ],
    prediction: {
      question: {
        fr: 'Vous pilotez un gros MOSFET à $80\\,\\text{kHz}$ avec une résistance de grille trop élevée ($R_G = 1\\,\\text{k}\\Omega$). Que constatez-vous ?',
        ar: 'تقود MOSFET قدرة بتردد 80 kHz بمقاومة بوابة كبيرة جداً (1 kΩ). ماذا سيحدث؟',
        en: 'You drive a large MOSFET at $80\\,\\text{kHz}$ with too high a gate resistor ($R_G = 1\\,\\text{k}\\Omega$). What do you observe?',
      },
      options: [
        { fr: 'La grille est mieux protégée et le MOSFET reste froid', ar: 'تُحمى البوابة ويبقى الترانزستور بارداً تماماً', en: 'The gate is better protected and the MOSFET stays cool' },
        { fr: 'Les fronts lents laissent le MOSFET chauffer dans sa zone linéaire', ar: 'بطء الشحن والتفريغ يُبقي الترانزستور في المنطقة الخطية الساخنة', en: 'Slow edges leave the MOSFET heating up in its linear region' },
        { fr: 'La fréquence MLI double automatiquement', ar: 'يتضاعف تردد PWM تلقائياً', en: 'The PWM frequency doubles automatically' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : le MOSFET chauffe dans sa zone linéaire.**\n\n- À $80\\,\\text{kHz}$, une période ne dure que $12{,}5\\,\\mu\\text{s}$.\n- Avec $R_G = 1\\,\\text{k}\\Omega$ et $C_{iss} = 2\\,\\text{nF}$ : $\\tau = R_G \\times C_{iss} \\approx 2\\,\\mu\\text{s}$.\n- Le MOSFET passe donc une grande partie de chaque cycle **à moitié ouvert**, avec simultanément du courant et de la tension : il chauffe fortement.',
        ar: 'عند تردد 80 kHz، لا تدوم الدورة الواحدة سوى 12.5 µs! وبمقاومة R_G = 1 kΩ وسعة C_iss = 2 nF، يستغرق الانتقال قرابة τ ≈ 2 µs. وهكذا يقضي الـ MOSFET جزءاً كبيراً من كل دورة وهو نصف مفتوح بوجود تيار وجهد معاً؛ فيسخن بشدة.',
        en: '**Answer: the MOSFET heats up in its linear region.**\n\n- At $80\\,\\text{kHz}$, one period lasts only $12.5\\,\\mu\\text{s}$.\n- With $R_G = 1\\,\\text{k}\\Omega$ and $C_{iss} = 2\\,\\text{nF}$: $\\tau = R_G \\times C_{iss} \\approx 2\\,\\mu\\text{s}$.\n- The MOSFET therefore spends a large part of each cycle **half-open**, with current and voltage at the same time: it heats up badly.',
      },
    },
    teacherNote: {
      fr: '**Vrai rôle de $R_G$ ($10$ à $47\\,\\Omega$)** : non pas ralentir la MLI, mais **empêcher les pistes du circuit d’osciller** (phénomène de *ringing*) lors des commutations rapides.',
      ar: 'الدور الحقيقي لـ R_G (10–47 Ω) — ليس إبطاء إشارة PWM، بل منع مسارات الدارة من التذبذب والرنين (ringing) أثناء التبديل السريع.',
      en: '**The real role of $R_G$ ($10$ to $47\\,\\Omega$)**: not to slow down the PWM, but to **stop the circuit traces from oscillating** (*ringing*) during fast switching.',
    },
  },
  {
    id: 6,
    slug: 'flyback-and-body-diode',
    pageRef: 'Module 6 · Bobine & Body Diode',
    title: {
      fr: '6. Charges inductives, roue libre et diode interne',
      ar: '٦. الأحمال الحثية ودايود الحماية والدايود الداخلي للترانزستور',
      en: '6. Inductive Loads, Freewheeling & the Body Diode',
    },
    subtitle: {
      fr: 'Pourquoi tout MOSFET contient une **diode parasite**, et comment maîtriser la surtension $-L \\cdot \\dfrac{dI}{dt}$',
      ar: 'لماذا يحتوي كل MOSFET على دايود طفيلي داخلي، وكيف نكبح ارتفاع الجهد −L·dI/dt',
      en: 'Why every MOSFET contains a **parasitic diode**, and how to tame the $-L \\cdot \\dfrac{dI}{dt}$ spike',
    },
    analogyTitle: {
      fr: 'Analogie : coup de bélier hydraulique et clapet de décharge',
      ar: 'التشبيه: مطرقة الماء وصمّام التنفيس',
      en: 'Analogy: Water Hammer & Relief Valve',
    },
    analogyText: {
      fr: 'Une bobine ou un moteur possède de l’**inertie**, comme l’eau lancée à grande vitesse dans un long tuyau.\n\n- Si le MOSFET coupe le courant en quelques nanosecondes, la « pression » explose : c’est un **coup de bélier** qui dépasse $80\\,\\text{V}$ !\n- La **diode de roue libre** offre alors un chemin de décharge en douceur pour évacuer cette énergie sans danger.',
      ar: 'يملك الملف أو المحرك قصوراً ذاتياً، مثل الماء المندفع بسرعة داخل أنبوب طويل. فإذا قطع الـ MOSFET التيار خلال بضع نانوثوانٍ، ينفجر الضغط («مطرقة مائية» تتجاوز 80 V)! عندها توفّر دايود الحماية مسار تفريغ سلساً لتبديد هذه الطاقة بأمان.',
      en: 'A coil or motor has **inertia**, like water rushing through a long pipe.\n\n- If the MOSFET cuts the current in a few nanoseconds, the “pressure” explodes: a **water hammer** exceeding $80\\,\\text{V}$!\n- The **freewheeling diode** then provides a gentle discharge path to dump this energy safely.',
    },
    theory: [
      {
        fr: '### La diode interne (body diode)\nPar construction, dans un N-MOS, le silicium du **substrat (body) est relié à la source**. Tout MOSFET de puissance contient donc une véritable **diode entre la source (anode) et le drain (cathode)** : c’est la **diode interne**, ou *body diode*.',
        ar: 'بحكم تركيبه الداخلي (حيث يتصل جسم السيليكون بالمنبع في N-MOS)، يضمّ كل MOSFET قدرة دايوداً حقيقياً بين المنبع (المصعد) والمصرف (المهبط) يُسمّى «Body Diode».',
        en: '### The body diode\nBy construction, in an N-MOS the silicon **body is tied to the source**. Every power MOSFET therefore contains a real **diode between source (anode) and drain (cathode)**: the **body diode**.',
      },
      {
        fr: '### La diode de roue libre\nPour commander une bobine (relais, électrovanne, moteur), on place **toujours** une **diode de roue libre** en parallèle. Elle absorbe le pic de coupure\n$$V = -L \\times \\dfrac{dI}{dt}$$\navant qu’il n’atteigne la **tension d’avalanche** $V_{(BR)DSS}$ du MOSFET.',
        ar: 'عند قيادة ملف حثّي (مرحّل، أو صمّام كهربائي، أو محرك)، نضع دائماً دايود حماية على التوازي معه. فهي تمتص ذروة الفصل V = −L × (dI/dt) قبل أن تبلغ جهد الانهيار V_(BR)DSS للـ MOSFET.',
        en: '### The freewheeling diode\nWhen driving a coil (relay, solenoid valve, motor), **always** place a **freewheeling diode** in parallel. It absorbs the turn-off spike\n$$V = -L \\times \\dfrac{dI}{dt}$$\nbefore it reaches the MOSFET’s **avalanche voltage** $V_{(BR)DSS}$.',
      },
    ],
    formula: '$V_{pic} = V_{CC} - L \\times \\dfrac{dI}{dt}$',
    formulaVars: [
      { symbol: '$L$', meaning: { fr: 'Inductance de la bobine ou du moteur', ar: 'محاثة الملف أو المحرك', en: 'Coil or motor inductance' }, unit: '$\\text{mH}$' },
      { symbol: '$dI/dt$', meaning: { fr: 'Rapidité de coupure du MOSFET', ar: 'سرعة قطع التيار عند الإغلاق', en: 'MOSFET turn-off speed' }, unit: '$\\text{A}/\\mu\\text{s}$' },
      { symbol: '$D_{body}$', meaning: { fr: 'Diode intrinsèque intégrée, de S vers D', ar: 'الدايود الداخلي من S إلى D', en: 'Built-in intrinsic diode, from S to D' }, unit: '$\\approx 0.7\\,\\text{V}$' },
    ],
    examples: [
      {
        id: 'inductive-flyback',
        pageRef: 'Exp. 6A · Roue libre',
        title: { fr: 'Coupure d’une bobine avec ou sans diode', ar: 'فصل ملف حثي مع وبدون دايود حماية', en: 'Coil Turn-Off With / Without Diode' },
        summary: {
          fr: 'Retirez la diode de roue libre 1N5819 : à la coupure du MOSFET, le pic sur le drain dépasse $90\\,\\text{V}$.',
          ar: 'أزل دايود الحماية 1N5819 لترى جهد المصرف يقفز إلى أكثر من 90 V لحظة إغلاق الـ MOSFET.',
          en: 'Remove the 1N5819 freewheeling diode: when the MOSFET turns off, the drain spike exceeds $90\\,\\text{V}$.',
        },
        howItWorks: {
          fr: '1. **MOSFET passant.** Le courant traverse la bobine vers la masse : la bobine accumule de l’**énergie magnétique**.\n2. **Coupure.** Dès que la grille retombe à $0\\,\\text{V}$, la bobine s’oppose à l’arrêt du courant et **inverse sa tension** ($V = -L \\cdot \\dfrac{dI}{dt}$) : le drain monte bien au-dessus de $+12\\,\\text{V}$.\n3. **Avec la diode 1N5819** aux bornes de la bobine : elle conduit dès $+12{,}4\\,\\text{V}$ et fait circuler le courant en boucle, en douceur.\n4. **Sans diode** : le pic dépasse $90\\,\\text{V}$ et force le MOSFET en **avalanche**.\n\n[Note pédagogique : $12{,}4\\,\\text{V} = 12\\,\\text{V} + 0{,}4\\,\\text{V}$, la faible tension de seuil d’une diode Schottky comme la 1N5819.]',
          ar: 'عندما يوصّل الـ MOSFET، يمر التيار عبر الملف نحو الأرضي ويخزّن طاقة مغناطيسية. وفي اللحظة التي يهبط فيها جهد البوابة إلى 0 V، يرفض الملف إيقاف التيار ويعكس قطبيته (V = −L·dI/dt)؛ فيقفز جهد المصرف أعلى بكثير من +12 V. مع وجود الدايود 1N5819 على الملف، يبدأ بالتوصيل عند +12.4 V ويدوّر التيار في حلقة بسلاسة. ومن دونه، تتجاوز الذروة 90 V وتُدخل الـ MOSFET في انهيار الانهيال.',
          en: '1. **MOSFET on.** Current flows through the coil to ground: the coil stores **magnetic energy**.\n2. **Turn-off.** As soon as the gate drops to $0\\,\\text{V}$, the coil opposes the interruption and **reverses its voltage** ($V = -L \\cdot \\dfrac{dI}{dt}$): the drain shoots well above $+12\\,\\text{V}$.\n3. **With the 1N5819 diode** across the coil: it conducts from $+12.4\\,\\text{V}$ and circulates the current in a loop, gently.\n4. **Without the diode**: the spike exceeds $90\\,\\text{V}$ and forces the MOSFET into **avalanche**.\n\n[Teaching note: $12.4\\,\\text{V} = 12\\,\\text{V} + 0.4\\,\\text{V}$, the low forward voltage of a Schottky diode such as the 1N5819.]',
        },
        components: ['IRF540N', 'Bobine Relais 12V', '1N5819 Flyback'],
      },
      {
        id: 'body-diode-conduction',
        pageRef: 'Exp. 6B · Diode de Corps',
        title: { fr: 'Conduction inverse par la diode interne', ar: 'التوصيل العكسي عبر Body Diode', en: 'Reverse Conduction Through the Body Diode' },
        summary: {
          fr: 'Même avec $V_{GS} = 0\\,\\text{V}$ (grille au repos !), appliquez une tension positive sur la source (ou inversez drain et source) : la diode interne conduit, avec environ $0{,}7\\,\\text{V}$ de chute.',
          ar: 'حتى مع V_GS = 0 V (البوابة مقطوعة تماماً!)، طبّق جهداً موجباً على المنبع (أو اعكس المصرف والمنبع) — يوصّل الدايود الداخلي عند ~0.7 V.',
          en: 'Even with $V_{GS} = 0\\,\\text{V}$ (gate off!), apply a positive voltage to the source (or swap drain and source): the body diode conducts, with about $0.7\\,\\text{V}$ of drop.',
        },
        howItWorks: {
          fr: '### Une jonction PN cachée\nÀ l’intérieur, le substrat d’un N-MOS est relié à sa broche source. Cela forme une **jonction PN** (anode en S, cathode en D) **en parallèle du canal**.\n\n### Conséquence\nSi la source devient plus positive que le drain d’environ $0{,}7\\,\\text{V}$, cette diode interne conduit de S vers D, **même avec $V_{GS} = 0\\,\\text{V}$** ! Un MOSFET seul ne bloque donc le courant que **dans un seul sens**.',
          ar: 'داخلياً، يتصل جسم السيليكون في N-MOS برجل المنبع، مما يشكّل وصلة PN (مصعدها في S ومهبطها في D) على التوازي مع القناة. فإذا أصبح المنبع أعلى موجبية من المصرف بنحو 0.7 V، يسمح هذا الـ «Body Diode» بمرور التيار من S إلى D حتى لو كان V_GS = 0 V! لذلك لا يمنع MOSFET واحد التيار إلا في اتجاه واحد.',
          en: '### A hidden PN junction\nInternally, an N-MOS body is tied to its source pin. This forms a **PN junction** (anode at S, cathode at D) **in parallel with the channel**.\n\n### Consequence\nIf the source becomes more positive than the drain by about $0.7\\,\\text{V}$, this body diode conducts from S to D, **even with $V_{GS} = 0\\,\\text{V}$**! A single MOSFET therefore blocks current **in one direction only**.',
        },
        components: ['IRF540N', 'Charge R', 'Test Inverse'],
      },
    ],
    prediction: {
      question: {
        fr: 'Vous essayez de couper un courant continu circulant de la source vers le drain en imposant $V_{GS} = 0\\,\\text{V}$ sur un MOSFET seul. Pourquoi le courant passe-t-il quand même ?',
        ar: 'تحاول منع تيار يسير من المنبع S نحو المصرف D بجعل V_GS = 0V في MOSFET واحد. لماذا يستمر التيار بالمرور؟',
        en: 'You try to block a DC current flowing from source to drain by setting $V_{GS} = 0\\,\\text{V}$ on a single MOSFET. Why does current still flow?',
      },
      options: [
        { fr: 'Parce que $V_{GS} = 0\\,\\text{V}$ ouvre le canal N', ar: 'لأن V_GS = 0V يفتح القناة N', en: 'Because $V_{GS} = 0\\,\\text{V}$ opens the N-channel' },
        { fr: 'Parce que la diode interne conduit de S vers D', ar: 'لأن الدايود الداخلي (Body Diode) يمرر التيار في اتجاه S → D', en: 'Because the body diode conducts from S to D' },
        { fr: 'Parce que la grille fuit vers le drain', ar: 'لأن البوابة تسرّب للمصرف', en: 'Because the gate leaks to the drain' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : la diode interne conduit de S vers D.** Elle est toujours présente dans un MOSFET à 3 broches et conduit comme une diode classique, même lorsque la grille est à $0\\,\\text{V}$.\n\nPour bloquer **dans les deux sens** (dans un système de gestion de batterie, ou BMS, par exemple), on monte **deux MOSFET tête-bêche**.',
        ar: 'يكون الـ Body Diode حاضراً دائماً داخل MOSFET ذي 3 أرجل؛ ومن S إلى D يوصّل كأي دايود عادي حتى لو كانت البوابة عند 0 V. ولمنع التيار في الاتجاهين (مثلاً في نظام إدارة البطارية BMS)، نركّب ترانزستوري MOSFET ظهرًا لظهر.',
        en: '**Answer: the body diode conducts from S to D.** It is always present in a 3-pin MOSFET and conducts like an ordinary diode, even with the gate at $0\\,\\text{V}$.\n\nTo block **in both directions** (in a battery management system, or BMS, for example), **two MOSFETs are mounted back-to-back**.',
      },
    },
    teacherNote: {
      fr: '**Astuce.** Dans les convertisseurs modernes et les ponts en H, on exploite cette diode interne comme **roue libre naturelle** pendant le temps mort, avant de rendre le canal à nouveau passant !',
      ar: 'معلومة مفيدة — في المحوّلات الحديثة وجسور H، نستفيد من هذا الـ Body Diode كحماية طبيعية خلال الزمن الميت قبل إعادة تفعيل القناة!',
      en: '**Tip.** In modern converters and H-bridges, this body diode is used as a **natural freewheeling path** during the dead-time, before the channel is turned back on!',
    },
  },
  {
    id: 7,
    slug: 'mosfet-boost-dcdc',
    pageRef: 'Module 7 · Hacheur Élévateur Boost',
    title: {
      fr: '7. Convertisseur élévateur (boost DC-DC) à MOSFET',
      ar: '٧. محوّل رفع الجهد (Boost DC-DC) بالـ MOSFET',
      en: '7. MOSFET Boost Converter (DC-DC Step-Up)',
    },
    subtitle: {
      fr: 'Stocker l’énergie dans une bobine, puis l’**ajouter** à celle de la batterie à travers une diode Schottky',
      ar: 'تخزين الطاقة في الملف ثم إضافتها إلى البطارية عبر دايود شوتكي',
      en: 'Store energy in a coil, then **add** it to the battery’s through a Schottky diode',
    },
    analogyTitle: {
      fr: 'Analogie : l’élan du bélier hydraulique pour hisser l’eau plus haut',
      ar: 'التشبيه: اندفاع المطرقة المائية لرفع الماء إلى مستوى أعلى',
      en: 'Analogy: The Hydraulic Ram’s Momentum Lifts Water Higher',
    },
    analogyText: {
      fr: '1. **MOSFET fermé** (fraction $D$ de la période) : le courant prend de l’**élan** dans la bobine $L$, vers la masse.\n2. **MOSFET ouvert** (fraction $1 - D$) : l’élan de la bobine force le passage à travers la diode Schottky et **s’ajoute à $V_{in}$**.\n\nLe condensateur de sortie monte alors à $12\\,\\text{V}$, voire $20\\,\\text{V}$ !',
      ar: 'عندما يغلق الـ MOSFET المسار (نسبة D)، يكتسب التيار اندفاعاً داخل الملف L نحو الأرضي. وبمجرد أن يفتح الـ MOSFET الدارة (1 − D)، يجبر اندفاع الملف التيار على العبور من خلال دايود شوتكي ويُضاف إلى V_in — عندها يرتفع جهد مكثف الخرج إلى 12 V أو 20 V!',
      en: '1. **MOSFET closed** (fraction $D$ of the period): current builds up **momentum** in the coil $L$, toward ground.\n2. **MOSFET open** (fraction $1 - D$): the coil’s momentum forces its way through the Schottky diode and **adds to $V_{in}$**.\n\nThe output capacitor then climbs to $12\\,\\text{V}$, or even $20\\,\\text{V}$!',
    },
    theory: [
      {
        fr: '### Le cousin moderne du Joule Thief\nVoici le cousin moderne, à **haut rendement** ($> 90\\,\\%$), du « Voleur de Joule » étudié dans la filière BJT. Il comprend :\n\n- une bobine $L$ ;\n- un MOSFET à faible $R_{DS(on)}$ ;\n- une diode Schottky rapide ;\n- un condensateur de sortie.',
        ar: 'هذا هو النظير الحديث العالي الكفاءة (> 90%) لدائرة «سارق الجول» التي رأيناها في مسار BJT — ملف L، و MOSFET بمقاومة R_DS(on) منخفضة، ودايود شوتكي سريع، ومكثف خرج.',
        en: '### The modern cousin of the Joule Thief\nHere is the **high-efficiency** ($> 90\\,\\%$) modern cousin of the “Joule Thief” from the BJT track. It consists of:\n\n- a coil $L$;\n- a low-$R_{DS(on)}$ MOSFET;\n- a fast Schottky diode;\n- an output capacitor.',
      },
      {
        fr: '### La loi du boost\nEn conduction continue idéale, le rapport cyclique $D$ (de $0$ à $80\\,\\%$) fixe la tension de sortie :\n$$V_{out} = \\dfrac{V_{in}}{1 - D}$$\nExemple : avec $V_{in} = 5\\,\\text{V}$ et $D = 60\\,\\%$, on obtient $V_{out} = \\dfrac{5}{1 - 0{,}6} = 12{,}5\\,\\text{V}$ !\n\n[Note pédagogique : cette loi traduit l’équilibre de la bobine sur une période. Pendant $D \\cdot T$, elle reçoit $V_{in}$ ; pendant $(1-D) \\cdot T$, elle subit $V_{in} - V_{out}$. Sa tension moyenne étant nulle en régime établi : $V_{in} \\cdot D = (V_{out} - V_{in})(1 - D)$, d’où $V_{out} = \\dfrac{V_{in}}{1 - D}$.]',
        ar: 'في التشغيل المستمر المثالي، تضبط نسبة التشغيل D (من 0 إلى 80%) جهد الخرج حسب العلاقة V_out = V_in / (1 − D). مثلاً، مع V_in = 5 V و D = 60% نحصل على V_out = 5 / (1 − 0.6) = 12.5 V!',
        en: '### The boost law\nIn ideal continuous conduction, the duty cycle $D$ ($0$ to $80\\,\\%$) sets the output voltage:\n$$V_{out} = \\dfrac{V_{in}}{1 - D}$$\nExample: with $V_{in} = 5\\,\\text{V}$ and $D = 60\\,\\%$, you get $V_{out} = \\dfrac{5}{1 - 0.6} = 12.5\\,\\text{V}$!\n\n[Teaching note: this law expresses the coil’s balance over one period. During $D \\cdot T$ it sees $V_{in}$; during $(1-D) \\cdot T$ it sees $V_{in} - V_{out}$. Since its average voltage is zero in steady state: $V_{in} \\cdot D = (V_{out} - V_{in})(1 - D)$, hence $V_{out} = \\dfrac{V_{in}}{1 - D}$.]',
      },
    ],
    formula: '$V_{out} = \\dfrac{V_{in}}{1 - D}$',
    formulaVars: [
      { symbol: '$V_{in}$', meaning: { fr: 'Tension d’entrée (batterie)', ar: 'جهد الدخل من البطارية', en: 'Input voltage (battery)' }, unit: '$\\text{V}$' },
      { symbol: '$D$', meaning: { fr: 'Rapport cyclique (temps de conduction du MOSFET)', ar: 'نسبة التشغيل PWM (Duty Cycle)', en: 'Duty cycle (MOSFET on-time)' }, unit: '$\\%$' },
      { symbol: '$V_{out}$', meaning: { fr: 'Tension régulée en sortie', ar: 'الجهد المرفوع على المكثف', en: 'Regulated output voltage' }, unit: '$\\text{V}$' },
    ],
    examples: [
      {
        id: 'dc-boost-converter',
        pageRef: 'Exp. 7A · Boost 5→15V',
        title: { fr: 'Élévateur DC-DC 5 V → 15 V régulé', ar: 'رافع جهد DC-DC من 5V إلى 15V', en: 'Regulated 5 V → 15 V DC-DC Boost' },
        summary: {
          fr: 'Ajustez $V_{in}$ et le rapport cyclique $D$ pour élever la tension, et vérifiez la loi $\\dfrac{V_{in}}{1 - D}$ en direct à l’oscilloscope.',
          ar: 'اضبط V_in ونسبة التشغيل D لرفع الجهد ومراقبة القانون V_in / (1 − D) مباشرة على راسم الإشارة.',
          en: 'Adjust $V_{in}$ and the duty cycle $D$ to step the voltage up, and check the $\\dfrac{V_{in}}{1 - D}$ law live on the scope.',
        },
        howItWorks: {
          fr: 'Chaque cycle MLI se déroule en **deux temps** :\n\n1. **MOSFET passant (durée $D \\cdot T$)** : la bobine de $100\\,\\mu\\text{H}$ est reliée à la masse. Son courant augmente et elle stocke de l’énergie magnétique. Pendant ce temps, la Schottky est bloquée et empêche le condensateur de $470\\,\\mu\\text{F}$ de se décharger.\n2. **MOSFET bloqué** : la bobine inverse sa tension, qui **s’additionne à $V_{in}$**, et pousse le courant à travers la Schottky. $V_{out}$ monte jusqu’à $\\dfrac{V_{in}}{1 - D}$.',
          ar: 'تجري كل دورة PWM على مرحلتين. أولاً، حالة MOSFET ON (بمدة D·T) — يُوصل الملف 100 µH بالأرضي، فيتزايد تياره ويخزّن طاقة مغناطيسية بينما تحجب دايود شوتكي الرجوع لتحتفظ بشحنة المكثف 470 µF. ثانياً، حالة MOSFET OFF — يعكس الملف جهده، ويُجمع مع V_in، ثم يدفع التيار عبر الشوتكي ليرتفع V_out إلى V_in / (1 − D).',
          en: 'Each PWM cycle has **two phases**:\n\n1. **MOSFET on (duration $D \\cdot T$)**: the $100\\,\\mu\\text{H}$ coil is connected to ground. Its current rises and it stores magnetic energy. Meanwhile, the Schottky is blocked and stops the $470\\,\\mu\\text{F}$ capacitor from discharging.\n2. **MOSFET off**: the coil reverses its voltage, which **adds to $V_{in}$**, and pushes current through the Schottky. $V_{out}$ rises to $\\dfrac{V_{in}}{1 - D}$.',
        },
        components: ['IRLZ44N', 'Inductance 100 µH', '1N5819 Schottky', '470 µF'],
      },
      {
        id: 'strobe-driver',
        pageRef: 'Exp. 7B · Rampe LEDs',
        title: { fr: 'Alimentation haute tension pour LEDs en série', ar: 'تغذية عالية الجهد لمصابيح LED على التوالي', en: 'High-Voltage Supply for Series LEDs' },
        summary: {
          fr: 'À partir d’une batterie Li-Ion de $3{,}7\\,\\text{V}$, montez $D$ au-delà de $65\\,\\%$ pour dépasser le seuil d’une branche de 3 LEDs blanches (environ $10\\,\\text{V}$).',
          ar: 'ارفع D فوق 65% انطلاقاً من بطارية 3.7 V Li-Ion لتتخطى عتبة فرع من 3 لمبات LED بيضاء (≈ 10 V).',
          en: 'From a $3.7\\,\\text{V}$ Li-Ion battery, raise $D$ above $65\\,\\%$ to exceed the threshold of a string of 3 white LEDs (about $10\\,\\text{V}$).',
        },
        howItWorks: {
          fr: '### Le besoin\nTrois LEDs blanches en série demandent environ $3 \\times 3{,}2\\,\\text{V} = 9{,}6\\,\\text{V}$ pour s’allumer : presque **trois fois** la tension d’une batterie Li-Ion de $3{,}7\\,\\text{V}$.\n\n### La solution\nAvec un rapport cyclique $D$ supérieur à $65\\,\\%$, la bobine de $47\\,\\mu\\text{H}$ stocke assez d’énergie à chaque phase ON pour hisser la sortie **au-delà de $10\\,\\text{V}$** pendant la phase OFF, et alimenter toute la rangée de LEDs.\n\n[Note pédagogique : vérification avec la loi idéale : $\\dfrac{3{,}7}{1 - 0{,}65} \\approx 10{,}6\\,\\text{V}$.]',
          ar: 'تحتاج ثلاث لمبات LED بيضاء على التوالي إلى نحو 3 × 3.2 V = 9.6 V كي تضيء، أي ما يقارب ثلاثة أضعاف بطارية الليثيوم 3.7 V. وعند رفع نسبة التشغيل D فوق 65%، يخزّن الملف 47 µH طاقة كافية في كل مرحلة تشغيل ON لرفع الخرج فوق 10 V خلال مرحلة الفصل OFF وتغذية صف المصابيح بأكمله.',
          en: '### The need\nThree white LEDs in series need about $3 \\times 3.2\\,\\text{V} = 9.6\\,\\text{V}$ to light: almost **three times** the voltage of a $3.7\\,\\text{V}$ Li-Ion battery.\n\n### The solution\nWith a duty cycle $D$ above $65\\,\\%$, the $47\\,\\mu\\text{H}$ coil stores enough energy in each ON phase to lift the output **above $10\\,\\text{V}$** during the OFF phase, powering the whole LED string.\n\n[Teaching note: check with the ideal law: $\\dfrac{3.7}{1 - 0.65} \\approx 10.6\\,\\text{V}$.]',
        },
        components: ['MOSFET N-CH', 'Bobine 47 µH', '3×LED Blanches'],
      },
    ],
    prediction: {
      question: {
        fr: 'Un hacheur boost reçoit $V_{in} = 5\\,\\text{V}$ avec un rapport cyclique $D = 75\\,\\%$ (le MOSFET conduit $75\\,\\%$ du temps). Quelle tension idéale $V_{out}$ obtient-on ?',
        ar: 'محوّل Boost يستقبل 5V بنسبة نبض D = 75%. ما هو الجهد المثالي الناتج V_out؟',
        en: 'A boost chopper receives $V_{in} = 5\\,\\text{V}$ with a duty cycle $D = 75\\,\\%$ (the MOSFET is on $75\\,\\%$ of the time). What ideal $V_{out}$ do you get?',
      },
      options: [
        { fr: '$3{,}75\\,\\text{V}$ $(5 \\times 0{,}75)$', ar: '3.75 فولت (5 × 0.75)', en: '$3.75\\,\\text{V}$ $(5 \\times 0.75)$' },
        { fr: '$10{,}0\\,\\text{V}$', ar: '10.0 فولت', en: '$10.0\\,\\text{V}$' },
        { fr: '$20{,}0\\,\\text{V}$ $\\left(\\dfrac{5}{1 - 0{,}75}\\right)$', ar: '20.0 فولت (5 ÷ 0.25)', en: '$20.0\\,\\text{V}$ $\\left(\\dfrac{5}{1 - 0.75}\\right)$' },
      ],
      correctIndex: 2,
      explanation: {
        fr: '**Réponse : $20\\,\\text{V}$.** D’après $V_{out} = \\dfrac{V_{in}}{1 - D}$ :\n\n- $D = 0{,}75$ donne $1 - D = 0{,}25$ ;\n- donc $V_{out} = \\dfrac{5\\,\\text{V}}{0{,}25} = 20\\,\\text{V}$ !\n\nEn pratique, si $D$ approche $95\\,\\%$, les pertes internes de la bobine freinent la montée.',
        ar: 'وفقاً للعلاقة V_out = V_in / (1 − D)، عندما تكون D = 0.75 نحصل على 1 − D = 0.25، أي 5 V / 0.25 = 20 V! (وعملياً، إذا اقتربت D من 95%، تحدّ المقاومة الداخلية للملف من الصعود.)',
        en: '**Answer: $20\\,\\text{V}$.** From $V_{out} = \\dfrac{V_{in}}{1 - D}$:\n\n- $D = 0.75$ gives $1 - D = 0.25$;\n- so $V_{out} = \\dfrac{5\\,\\text{V}}{0.25} = 20\\,\\text{V}$!\n\nIn practice, as $D$ approaches $95\\,\\%$, internal coil losses hold back the rise.',
      },
    },
    teacherNote: {
      fr: '**Consigne de sécurité.** Ne faites **jamais** fonctionner un convertisseur boost **à vide**, sans boucle de régulation ni charge. Sans consommateur en sortie, la tension monte jusqu’au **claquage** du condensateur ou du MOSFET.',
      ar: 'إرشاد أمان — لا تشغّل محوّل Boost أبداً على الفراغ دون حلقة تنظيم أو حمل؛ فمن دون مستهلك على المخرج، يرتفع الجهد باستمرار حتى ينفجر المكثف أو ينهار الـ MOSFET.',
      en: '**Safety rule.** **Never** run a boost converter **unloaded**, without a regulation loop or a load. With nothing drawing current at the output, the voltage climbs until the capacitor or the MOSFET **breaks down**.',
    },
  },
  {
    id: 8,
    slug: 'hbridge-and-linear-load',
    pageRef: 'Module 8 · Pont en H & Charge DC',
    title: {
      fr: '8. Pont en H à 4 MOSFET et charge électronique linéaire',
      ar: '٨. جسر H بأربعة MOSFETs والحِمل الإلكتروني الخطي',
      en: '8. 4-MOSFET H-Bridge & Linear Electronic Load',
    },
    subtitle: {
      fr: 'Inverser le sens de rotation d’un moteur, ou réguler un courant constant **au milliampère près**',
      ar: 'عكس دوران المحرك أو تثبيت تيار مستمر بدقة تصل إلى الملّي أمبير',
      en: 'Reversing a motor’s direction, or regulating a constant current **to the milliamp**',
    },
    analogyTitle: {
      fr: 'Analogie : un carrefour de 4 vannes, ou un régulateur à contre-pression',
      ar: 'التشبيه: تقاطع 4 صمّامات أو منظّم بالضغط المعاكس',
      en: 'Analogy: A Junction of 4 Valves, or a Back-Pressure Regulator',
    },
    analogyText: {
      fr: '### Le pont en H\nQuatre « vannes » MOSFET sont disposées en forme de **H** autour du moteur :\n\n- ouvrir la diagonale **Q1 + Q4** fait tourner le moteur dans un sens ;\n- ouvrir **Q2 + Q3** inverse le courant, donc le **sens de rotation** !\n\n### La charge électronique\nUn **amplificateur opérationnel** ajuste finement $V_{GS}$ pour maintenir le courant $I_D$ rigoureusement constant dans $R_{shunt}$.',
      ar: 'بوضع 4 صمّامات MOSFET على شكل حرف «H» حول المحرك، يؤدي فتح القطر Q1 + Q4 إلى دورانه في اتجاه، بينما يعكس فتح القطر Q2 + Q3 التيار واتجاه الدوران! أما في وضع الحِمل الإلكتروني، فيضبط مكبّر العمليات V_GS بدقة لإبقاء التيار I_D ثابتاً تماماً عبر R_shunt.',
      en: '### The H-bridge\nFour MOSFET “valves” are arranged in an **H** around the motor:\n\n- opening the **Q1 + Q4** diagonal turns the motor one way;\n- opening **Q2 + Q3** reverses the current, and therefore the **direction of rotation**!\n\n### The electronic load\nAn **op-amp** fine-tunes $V_{GS}$ to keep the current $I_D$ strictly constant through $R_{shunt}$.',
    },
    theory: [
      {
        fr: '### Le pont en H\nLe pont en H réunit **deux demi-ponts** : P-MOS en haut (Q1, Q2), N-MOS en bas (Q3, Q4).\n\n- **Q1 + Q4 fermés** : marche avant ;\n- **Q2 + Q3 fermés** : marche arrière ;\n- **Q3 + Q4 fermés** (les deux du bas) : le moteur est court-circuité, ce qui provoque un **freinage immédiat** !\n\n[Schéma à insérer : pont en H, Q1 (P-MOS) en haut à gauche, Q2 (P-MOS) en haut à droite, Q3 (N-MOS) en bas à gauche, Q4 (N-MOS) en bas à droite, moteur M au centre ; rail $+12\\,\\text{V}$ en haut, masse en bas ; courant fléché à travers Q1 → M → Q4 (avant) et à travers Q2 → M → Q3 (arrière) ; tension $U_M$ fléchée aux bornes du moteur.]',
        ar: 'يجمع جسر H بين نصفي جسر (P-MOS في الأعلى Q1/Q2 و N-MOS في الأسفل Q3/Q4). إغلاق Q1 + Q4 يدير المحرك للأمام؛ وإغلاق Q2 + Q3 يديره للخلف؛ أما إغلاق السفليين معاً (Q3 + Q4) فيقصر طرفي المحرك لإيقافه بفرملة فورية!',
        en: '### The H-bridge\nThe H-bridge combines **two half-bridges**: P-MOS on top (Q1, Q2), N-MOS at the bottom (Q3, Q4).\n\n- **Q1 + Q4 closed**: forward;\n- **Q2 + Q3 closed**: reverse;\n- **Q3 + Q4 closed** (both low-side): the motor is shorted, giving **immediate braking**!\n\n[Diagram to insert: H-bridge with Q1 (P-MOS) top left, Q2 (P-MOS) top right, Q3 (N-MOS) bottom left, Q4 (N-MOS) bottom right, motor M in the middle; $+12\\,\\text{V}$ rail at the top, ground at the bottom; current arrowed through Q1 → M → Q4 (forward) and through Q2 → M → Q3 (reverse); voltage $U_M$ arrowed across the motor.]',
      },
      {
        fr: '### La charge électronique\nContrairement au montage à BJT, un MOSFET piloté par un amplificateur opérationnel et une résistance de mesure $R_{shunt}$ régule le courant **sans erreur liée au courant de base** :\n$$I_D = \\dfrac{V_{ref}}{R_{shunt}} \\quad \\text{exactement}$$\n\n[Note pédagogique : avec un BJT, le courant mesuré dans le shunt vaut $I_E = I_C + I_B$ ; le courant utile $I_C$ diffère donc légèrement de la consigne. Avec un MOSFET, $I_G \\approx 0$, d’où $I_S = I_D$.]',
        ar: 'على عكس دارة الـ BJT، فإن قيادة الـ MOSFET بمكبّر عمليات مع مقاومة قياس R_shunt ينظّم التيار دون أي خطأ ناتج عن تيار القاعدة — ليصبح I_D = V_ref / R_shunt بدقة تامة.',
        en: '### The electronic load\nUnlike the BJT version, a MOSFET driven by an op-amp and a sense resistor $R_{shunt}$ regulates current **with no base-current error**:\n$$I_D = \\dfrac{V_{ref}}{R_{shunt}} \\quad \\text{exactly}$$\n\n[Teaching note: with a BJT, the current measured in the shunt is $I_E = I_C + I_B$, so the useful current $I_C$ differs slightly from the set-point. With a MOSFET, $I_G \\approx 0$, hence $I_S = I_D$.]',
      },
    ],
    formula: '$\\text{Avant : Q1+Q4} \\quad \\big| \\quad I_D = \\dfrac{V_{ref}}{R_{shunt}}$',
    formulaVars: [
      { symbol: '$\\text{Q1+Q4}$', meaning: { fr: 'Diagonale de marche avant ($+ \\rightarrow -$)', ar: 'القطر الأول: دوران للأمام', en: 'Forward diagonal ($+ \\rightarrow -$)' }, unit: 'FWD' },
      { symbol: '$\\text{Q2+Q3}$', meaning: { fr: 'Diagonale de marche arrière ($- \\rightarrow +$)', ar: 'القطر المعاكس: دوران للخلف', en: 'Reverse diagonal ($- \\rightarrow +$)' }, unit: 'REV' },
      { symbol: '$I_D$', meaning: { fr: 'Courant constant régulé par shunt', ar: 'التيار الثابت المضبوط بالمقاومة', en: 'Shunt-regulated constant current' }, unit: '$\\text{A}$' },
    ],
    examples: [
      {
        id: 'h-bridge-motor',
        pageRef: 'Exp. 8A · Pont en H',
        title: { fr: 'Pont en H (avant / frein / arrière)', ar: 'جسر H (أمام / فرملة / خلف)', en: 'H-Bridge (Forward / Brake / Reverse)' },
        summary: {
          fr: 'Commandez les 4 MOSFET pour inverser la polarité appliquée au moteur à courant continu, ou pour activer le freinage instantané.',
          ar: 'تحكّم في ترانزستورات MOSFET الأربعة لعكس القطبية على محرك DC أو تفعيل الفرملة المغناطيسية اللحظية.',
          en: 'Drive the 4 MOSFETs to reverse the polarity across the DC motor, or to apply instant braking.',
        },
        howItWorks: {
          fr: '### L’architecture\nLe moteur forme la **barre centrale du H**, entre deux branches verticales :\n\n- P-MOS Q1 et Q2 en haut, sur $+12\\,\\text{V}$ ;\n- N-MOS Q3 et Q4 en bas, à $0\\,\\text{V}$.\n\n### Les trois modes\n1. **Avant** : la diagonale Q1 + Q4 fait circuler le courant de gauche à droite.\n2. **Arrière** : la diagonale Q2 + Q3 inverse la polarité aux bornes du moteur.\n3. **Frein** : Q3 et Q4 relient toutes deux les bornes du moteur à la masse. L’énergie de rotation se dissipe rapidement et le moteur s’arrête net.',
          ar: 'يشكّل المحرك العارضة الوسطى لحرف «H» بين فرعين عموديين (P-MOS Q1/Q2 في الأعلى على +12 V، و N-MOS Q3/Q4 في الأسفل عند 0 V). إغلاق القطر Q1 + Q4 يرسل التيار من اليسار إلى اليمين (أمام). وإغلاق Q2 + Q3 يعكس القطبية على طرفي المحرك (خلف). وأخيراً، في وضع الفرملة، يربط Q3 و Q4 كلا طرفي المحرك بالأرضي؛ فتتبدّد طاقة الدوران سريعاً ويتوقف المحرك فوراً.',
          en: '### Architecture\nThe motor forms the **crossbar of the H**, between two vertical legs:\n\n- P-MOS Q1 and Q2 at the top, on $+12\\,\\text{V}$;\n- N-MOS Q3 and Q4 at the bottom, at $0\\,\\text{V}$.\n\n### The three modes\n1. **Forward**: the Q1 + Q4 diagonal drives current from left to right.\n2. **Reverse**: the Q2 + Q3 diagonal reverses the polarity across the motor.\n3. **Brake**: Q3 and Q4 both tie the motor terminals to ground. The rotational energy is dissipated quickly and the motor stops dead.',
        },
        components: ['2×IRF9540 (P)', '2×IRF540 (N)', 'Moteur DC', '12V'],
      },
      {
        id: 'electronic-dc-load',
        pageRef: 'Exp. 8B · Charge Active',
        title: { fr: 'Charge électronique à courant constant', ar: 'حِمل إلكتروني بتيار ثابت', en: 'Constant-Current Electronic Load' },
        summary: {
          fr: 'Faites varier la tension de la batterie testée ($5 \\rightarrow 18\\,\\text{V}$) : le courant $I_D$ reste parfaitement constant grâce au shunt de $0{,}1\\,\\Omega$.',
          ar: 'غيّر جهد البطارية المختبرة (5 → 18 V) مع الحفاظ على ثبات تيار I_D بدقة تامة بفضل مقاومة الشنت 0.1 Ω.',
          en: 'Vary the voltage of the battery under test ($5 \\rightarrow 18\\,\\text{V}$): the current $I_D$ stays perfectly constant thanks to the $0.1\\,\\Omega$ shunt.',
        },
        howItWorks: {
          fr: '1. **Mesure.** Tout le courant de la batterie traverse le MOSFET IRFP250N, puis le shunt de $0{,}1\\,\\Omega$ vers la masse. Il y crée une **tension image** : $V_{shunt} = I_D \\times 0{,}1\\,\\Omega$.\n2. **Comparaison.** L’amplificateur opérationnel LM358 compare en permanence cette tension à la consigne $V_{ref}$.\n3. **Correction.** Il ajuste la grille du MOSFET : si la tension de la batterie monte ou baisse, c’est $V_{DS}$ qui **absorbe l’écart**.\n\nRésultat : $I_D$ reste fixé exactement à $\\dfrac{V_{ref}}{0{,}1\\,\\Omega}$.',
          ar: 'يمرّ تيار البطارية كله عبر الـ MOSFET IRFP250N ثم عبر مقاومة القياس 0.1 Ω إلى الأرضي، مما يولّد جهداً مرآتياً V_shunt = I_D × 0.1 Ω. يقارنه مكبّر العمليات LM358 باستمرار مع القيمة المطلوبة V_ref ويضبط بوابة الـ MOSFET — وهكذا حتى لو ارتفع جهد البطارية أو انخفض، يمتص V_DS الفرق ويبقى I_D ثابتاً بدقة عند V_ref / 0.1 Ω.',
          en: '1. **Sensing.** All the battery current flows through the IRFP250N MOSFET, then through the $0.1\\,\\Omega$ shunt to ground. It creates an **image voltage** there: $V_{shunt} = I_D \\times 0.1\\,\\Omega$.\n2. **Comparison.** The LM358 op-amp continuously compares this voltage with the set-point $V_{ref}$.\n3. **Correction.** It adjusts the MOSFET gate: if the battery voltage rises or falls, $V_{DS}$ **absorbs the difference**.\n\nResult: $I_D$ stays fixed at exactly $\\dfrac{V_{ref}}{0.1\\,\\Omega}$.',
        },
        components: ['IRFP250N', 'AOP LM358', 'Shunt 0,1 Ω', 'Radiateur'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans un pont en H, que se passe-t-il si vous fermez par erreur Q1 (en haut à gauche) et Q3 (en bas à gauche) en même temps ?',
        ar: 'في جسر H، ماذا يحدث إذا أغلقتَ عن طريق الخطأ Q1 (أعلى اليسار) و Q3 (أسفل اليسار) في الوقت نفسه؟',
        en: 'In an H-bridge, what happens if you accidentally close Q1 (top left) and Q3 (bottom left) at the same time?',
      },
      options: [
        { fr: 'Le moteur tourne deux fois plus vite', ar: 'يدور المحرك بسرعة مضاعفة', en: 'The motor spins twice as fast' },
        { fr: 'Court-circuit direct (shoot-through) de la batterie à travers Q1 et Q3 !', ar: 'قصر مباشر للبطارية عبر Q1 و Q3 يحرق الترانزستورات!', en: 'A direct short circuit (shoot-through) of the battery through Q1 and Q3!' },
        { fr: 'Le moteur freine en douceur, sans courant', ar: 'يتوقف المحرك بلطف دون تيار', en: 'The motor brakes gently, with no current' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : court-circuit direct.** Q1 et Q3 forment une liaison directe entre $+12\\,\\text{V}$ et $0\\,\\text{V}$. Leur résistance totale n’étant que d’environ $0{,}08\\,\\Omega$, un **courant énorme** traverse cette branche !\n\n**Règle absolue** : n’activez jamais le haut et le bas d’une même branche en même temps.\n\n[Note pédagogique : d’après la loi d’Ohm, $I = \\dfrac{12\\,\\text{V}}{0{,}08\\,\\Omega} = 150\\,\\text{A}$ en théorie : bien au-delà de ce que supportent la batterie, les pistes et les transistors.]',
        ar: 'يشكّل Q1 و Q3 خطاً مستقيماً بين +12 V و 0 V. وبما أن مجموع مقاومتهما لا يتجاوز ~0.08 Ω، يندفع تيار هائل عبر هذا الفرع في حالة قصر مباشر! القاعدة الحديدية — لا تفعّل أبداً المفتاح العلوي والسفلي من الذراع نفسها في الوقت ذاته.',
        en: '**Answer: a direct short circuit.** Q1 and Q3 form a direct path between $+12\\,\\text{V}$ and $0\\,\\text{V}$. With a total resistance of only about $0.08\\,\\Omega$, a **huge current** flows through this leg!\n\n**Absolute rule**: never turn on the top and bottom of the same leg at the same time.\n\n[Teaching note: by Ohm’s law, $I = \\dfrac{12\\,\\text{V}}{0.08\\,\\Omega} = 150\\,\\text{A}$ in theory: far beyond what the battery, the traces and the transistors can withstand.]',
      },
    },
    teacherNote: {
      fr: '**Bilan BJT ou MOSFET ?**\n\n- Pour **amplifier de petits signaux** audio analogiques, le BJT reste très linéaire et simple.\n- Pour **commander de fortes puissances** ($> 1\\,\\text{A}$), le MOSFET l’emporte largement, grâce à $I_G \\approx 0$ et à un $R_{DS(on)}$ de quelques milliohms.',
      ar: 'خلاصة BJT مقابل MOSFET — لتكبير الإشارات الصوتية التناظرية الصغيرة، يبقى الـ BJT خطياً وبسيطاً جداً. أما للتحكّم في القدرات الكبيرة (> 1 A)، فيتفوّق الـ MOSFET بجدارة بفضل I_G ≈ 0 ومقاومة R_DS(on) بالملّي أوم.',
      en: '**BJT or MOSFET? The verdict.**\n\n- To **amplify small analog audio signals**, the BJT remains very linear and simple.\n- To **switch high power** ($> 1\\,\\text{A}$), the MOSFET wins hands down, thanks to $I_G \\approx 0$ and an $R_{DS(on)}$ of just a few milliohms.',
    },
  },
];
