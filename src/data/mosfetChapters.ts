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
      ar: '**البوابة المعزولة** ($\\text{SiO}_2$) تتحكّم في المصرف **بالجهد** لا بالتيار',
      en: 'The **insulated gate** ($\\text{SiO}_2$) controls the drain **by voltage**, not by current',
    },
    analogyTitle: {
      fr: 'Analogie : la membrane élastique étanche (I_G = 0)',
      ar: 'التشبيه: الغشاء المرن المحكم الإغلاق (I_G = 0)',
      en: 'Analogy: The Sealed Elastic Membrane (I_G = 0)',
    },
    analogyText: {
      fr: '### BJT et MOSFET : deux modes de commande\n- Le **BJT** réclame un petit courant continu dans sa base ($I_B$).\n- La grille du **MOSFET** est séparée du canal par une fine paroi « vitreuse » d’oxyde ($\\text{SiO}_2$). Une simple **tension** $V_{GS}$ suffit à repousser une membrane interne et à ouvrir le canal drain → source, **sans laisser passer de courant**.\n\n### Le piège\nSans **résistance de rappel** ($1\\,\\text{M}\\Omega$), cette « pression » reste piégée sur la grille, même après avoir retiré votre doigt !',
      ar: '### BJT وMOSFET: طريقتان للتحكّم\n- يحتاج **BJT** إلى تيار صغير مستمر يدخل قاعدته ($I_B$).\n- أمّا بوابة **MOSFET** فتفصلها عن القناة طبقة أكسيد رقيقة «زجاجية» ($\\text{SiO}_2$). يكفي **جهد** بسيط $V_{GS}$ لدفع غشاء داخلي وفتح القناة مصرف ← منبع، **دون مرور أي تيار**.\n\n### الفخّ\nبدون **مقاومة سحب إلى الأرضي** ($1\\,\\text{M}\\Omega$)، يبقى هذا «الضغط» محبوساً على البوابة، حتى بعد رفع إصبعك!',
      en: '### BJT and MOSFET: two ways of control\n- The **BJT** needs a small continuous current into its base ($I_B$).\n- The **MOSFET** gate is separated from the channel by a thin “glassy” oxide wall ($\\text{SiO}_2$). A simple **voltage** $V_{GS}$ is enough to push an internal membrane and open the drain → source channel, **without letting any current through**.\n\n### The trap\nWithout a **pull-down resistor** ($1\\,\\text{M}\\Omega$), this “pressure” stays trapped on the gate, even after you remove your finger!',
    },
    theory: [
      {
        fr: "### Une grille isolée\nComme ouvrir une vanne avec un aimant à travers une vitre : on agit à distance, sans jamais toucher le fluide.\n\nDans un MOSFET à canal N (2N7000, IRF540), la grille (G) est séparée du silicium par une **couche isolante d’oxyde** $\\text{SiO}_2$. En continu, son impédance dépasse $10^{12}\\,\\Omega$ : le courant d’entrée est pratiquement nul ($I_G \\approx 0\\,\\text{nA}$).\n\n[Exemple : $10\\,\\text{V}$ sur $10^{12}\\,\\Omega$ : $I_G = 10\\,\\text{pA}$, un million de fois moins qu’une base de BJT.]\n\n[À retenir : un MOSFET se commande en tension ; en continu, sa grille ne consomme rien.]",
        ar: "### بوابة معزولة\nكأنك تفتح صماماً بمغناطيس عبر زجاج: تؤثّر عن بُعد دون أن تلمس السائل.\n\nفي ترانزستور MOSFET بقناة N (2N7000، IRF540)، تُفصل البوابة (G) عن السيليكون بـ**طبقة أكسيد عازلة** $\\text{SiO}_2$. في التيار المستمر تتجاوز ممانعتها $10^{12}\\,\\Omega$: فتيار الدخل معدوم عملياً ($I_G \\approx 0\\,\\text{nA}$).\n\n[مثال : $10\\,\\text{V}$ على $10^{12}\\,\\Omega$: $I_G = 10\\,\\text{pA}$، أقلّ بمليون مرّة من تيار قاعدة BJT.]\n\n[للتذكّر : الـ MOSFET يُقاد بالجهد؛ وفي التيار المستمر لا تستهلك بوابته شيئاً.]",
        en: "### An insulated gate\nLike opening a valve with a magnet through a glass pane: you act at a distance, never touching the fluid.\n\nIn an N-channel MOSFET (2N7000, IRF540), the gate (G) is separated from the silicon by an **insulating oxide layer** $\\text{SiO}_2$. At DC, its impedance exceeds $10^{12}\\,\\Omega$: the input current is practically zero ($I_G \\approx 0\\,\\text{nA}$).\n\n[Example : $10\\,\\text{V}$ across $10^{12}\\,\\Omega$: $I_G = 10\\,\\text{pA}$, a million times less than a BJT base.]\n\n[Key point : a MOSFET is voltage-driven; at DC its gate draws nothing.]",
      },
      {
        fr: "### Une grille qui mémorise\nEn pratique, cette grille isolée forme un petit **condensateur** $C_{iss}$ (d’environ $50\\,\\text{pF}$ à $2\\,\\text{nF}$). Si vous la chargez par un contact, puis relâchez le fil **sans résistance vers la source**, le MOSFET **reste passant tout seul** !\n\n[Exemple : $C_{iss} = 1\\,\\text{nF}$ avec $100\\,\\text{k}\\Omega$ vers la source : $\\tau = 100\\,\\mu\\text{s}$, il se bloque presque aussitôt. Sans résistance, il peut rester passant des minutes.]\n\n[À retenir : toujours une résistance grille-source ($10$ à $100\\,\\text{k}\\Omega$) pour un état défini.]",
        ar: "### بوابة تتذكّر\nعملياً، تشكّل هذه البوابة المعزولة **مكثفاً** صغيراً $C_{iss}$ (من نحو $50\\,\\text{pF}$ إلى $2\\,\\text{nF}$). إذا شحنتها بلمسة ثم تركت السلك **دون مقاومة نحو المنبع**، يبقى الـ MOSFET **في حالة توصيل من تلقاء نفسه**!\n\n[مثال : $C_{iss} = 1\\,\\text{nF}$ مع $100\\,\\text{k}\\Omega$ نحو المنبع: $\\tau = 100\\,\\mu\\text{s}$، فيُحجب فوراً تقريباً. وبدون مقاومة قد يبقى موصلاً دقائق.]\n\n[للتذكّر : دائماً مقاومة بين البوابة والمنبع ($10$ إلى $100\\,\\text{k}\\Omega$) لحالة محدّدة.]",
        en: "### A gate that remembers\nIn practice, this insulated gate forms a small **capacitor** $C_{iss}$ (about $50\\,\\text{pF}$ to $2\\,\\text{nF}$). If you charge it through a contact, then release the wire **with no resistor to the source**, the MOSFET **stays on by itself**!\n\n[Example : $C_{iss} = 1\\,\\text{nF}$ with $100\\,\\text{k}\\Omega$ to the source: $\\tau = 100\\,\\mu\\text{s}$, it turns off almost at once. With no resistor it can stay on for minutes.]\n\n[Key point : always fit a gate-source resistor ($10$ to $100\\,\\text{k}\\Omega$) for a defined state.]",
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
          ar: 'اشحن بوابة 2N7000 بنبضة: يبقى الـ LED مضيئاً إلى أن تُفعّل مقاومة التفريغ $1\\,\\text{M}\\Omega$.',
          en: 'Charge a 2N7000 gate with a pulse: the LED stays lit until you enable the $1\\,\\text{M}\\Omega$ discharge resistor.',
        },
        howItWorks: {
          fr: '1. **Une grille-condensateur.** La grille du 2N7000 est isolée du canal par une couche de dioxyde de silicium ($\\text{SiO}_2$) : elle se comporte comme un minuscule condensateur $C_{iss}$ (environ $50\\,\\text{pF}$).\n2. **Charge.** Une brève impulsion positive suffit à la charger au-dessus du seuil $V_{th}$. Le **champ électrique** attire alors les électrons dans le canal drain → source, et la LED (protégée par $330\\,\\Omega$) s’allume.\n3. **Mémoire.** Tant qu’aucune résistance de décharge n’est branchée, les charges restent **piégées** et la LED reste allumée.\n4. **Effacement.** Dès que la résistance de $1\\,\\text{M}\\Omega$ vers la source est activée, $C_{iss}$ se vide et la LED s’éteint net.',
          ar: '1. **بوابة-مكثف.** بوابة 2N7000 معزولة عن القناة بطبقة من ثاني أكسيد السيليكون ($\\text{SiO}_2$): فهي تتصرّف كمكثف صغير جداً $C_{iss}$ (نحو $50\\,\\text{pF}$).\n2. **الشحن.** تكفي نبضة موجبة قصيرة لشحنها فوق العتبة $V_{th}$. عندئذ يجذب **المجال الكهربائي** الإلكترونات إلى القناة مصرف ← منبع، فيضيء الـ LED (المحمي بـ $330\\,\\Omega$).\n3. **الذاكرة.** ما دامت لا توجد مقاومة تفريغ موصولة، تبقى الشحنات **محبوسة** ويبقى الـ LED مضيئاً.\n4. **المسح.** بمجرد تفعيل المقاومة $1\\,\\text{M}\\Omega$ نحو المنبع، يتفرّغ $C_{iss}$ وينطفئ الـ LED فوراً.',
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
          ar: 'مع تفعيل مقاومة السحب إلى الأرضي، غيّر $V_{GS}$: تحت $V_{th}$ تكون القناة مغلقة؛ وفوقها يضيء الـ LED، مع $I_G = 0\\,\\mu\\text{A}$.',
          en: 'With the pull-down resistor active, vary $V_{GS}$: below $V_{th}$ the channel is off; above it, the LED lights, with $I_G = 0\\,\\mu\\text{A}$.',
        },
        howItWorks: {
          fr: '1. **Au repos.** La **résistance de rappel** (pull-down) de $1\\,\\text{M}\\Omega$ entre grille et source impose $V_{GS} = 0\\,\\text{V}$.\n2. **Montée de $V_{GS}$.** L’isolant bloque tout courant continu : $I_G \\approx 0$.\n3. **Conduction.** Dès que $V_{GS}$ dépasse le seuil $V_{th}$ (environ $2{,}1\\,\\text{V}$), le canal devient conducteur. Le courant issu du $+5\\,\\text{V}$ traverse la LED et la résistance de $220\\,\\Omega$, entre par le drain et rejoint la masse par la source.',
          ar: '1. **في السكون.** تفرض **مقاومة السحب** $1\\,\\text{M}\\Omega$ بين البوابة والمنبع $V_{GS} = 0\\,\\text{V}$.\n2. **رفع $V_{GS}$.** يمنع العازل أي تيار مستمر: $I_G \\approx 0$.\n3. **التوصيل.** بمجرد أن يتجاوز $V_{GS}$ العتبة $V_{th}$ (نحو $2.1\\,\\text{V}$)، توصل القناة. يمرّ التيار القادم من $+5\\,\\text{V}$ عبر الـ LED والمقاومة $220\\,\\Omega$، ويدخل المصرف ثم يعود إلى الأرضي عبر المنبع.',
          en: '1. **At rest.** The $1\\,\\text{M}\\Omega$ **pull-down resistor** between gate and source forces $V_{GS} = 0\\,\\text{V}$.\n2. **Raising $V_{GS}$.** The insulator blocks all DC current: $I_G \\approx 0$.\n3. **Conduction.** As soon as $V_{GS}$ exceeds the threshold $V_{th}$ (about $2.1\\,\\text{V}$), the channel conducts. Current from $+5\\,\\text{V}$ flows through the LED and the $220\\,\\Omega$ resistor, enters the drain and returns to ground through the source.',
        },
        components: ['2N7000', '1 MΩ Pull-down', 'LED', '220R', '5V'],
      },
    ],
    prediction: {
      question: {
        fr: 'Vous chargez la grille d’un MOSFET à $+5\\,\\text{V}$, puis débranchez le fil de commande (aucune résistance sur la grille). Que fait la LED de sortie ?',
        ar: 'تشحن بوابة MOSFET إلى $+5\\,\\text{V}$، ثم تفصل سلك التحكّم (دون أي مقاومة على البوابة). ماذا يفعل LED الخرج؟',
        en: 'You charge a MOSFET gate to $+5\\,\\text{V}$, then disconnect the control wire (no resistor on the gate). What does the output LED do?',
      },
      options: [
        { fr: 'Elle s’éteint immédiatement car $V_{GS}$ disparaît', ar: 'ينطفئ فوراً لأن $V_{GS}$ يختفي', en: 'It goes out immediately because $V_{GS}$ disappears' },
        { fr: 'Elle reste allumée grâce à la charge piégée dans $C_{iss}$', ar: 'يبقى مضيئاً بفضل الشحنة المحبوسة في $C_{iss}$', en: 'It stays lit thanks to the charge trapped in $C_{iss}$' },
        { fr: 'Le MOSFET est détruit par surintensité de grille', ar: 'يحترق الترانزستور بسبب تيار البوابة', en: 'The MOSFET is destroyed by gate overcurrent' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : elle reste allumée.** L’oxyde $\\text{SiO}_2$ isole la grille : la charge piégée dans $C_{iss}$ maintient $V_{GS} \\approx +5\\,\\text{V}$. Le canal reste donc conducteur jusqu’à ce qu’une fuite, ou une résistance de rappel ($100\\,\\text{k}\\Omega$ à $1\\,\\text{M}\\Omega$), décharge la grille.',
        ar: '**الجواب: يبقى مضيئاً.** يعزل أكسيد $\\text{SiO}_2$ البوابة: فالشحنة المحبوسة في $C_{iss}$ تحافظ على $V_{GS} \\approx +5\\,\\text{V}$. وتستمر القناة في التوصيل إلى أن تُفرّغ البوابةَ تسرّباتٌ أو مقاومةُ سحب ($100\\,\\text{k}\\Omega$ إلى $1\\,\\text{M}\\Omega$).',
        en: '**Answer: it stays lit.** The $\\text{SiO}_2$ oxide insulates the gate: the charge trapped in $C_{iss}$ holds $V_{GS} \\approx +5\\,\\text{V}$. The channel therefore keeps conducting until leakage, or a pull-down resistor ($100\\,\\text{k}\\Omega$ to $1\\,\\text{M}\\Omega$), discharges the gate.',
      },
    },
    teacherNote: {
      fr: '**Règle d’or : ne laissez jamais la grille d’un MOSFET « en l’air » !**\n\n- Placez toujours une résistance de $10\\,\\text{k}\\Omega$ à $1\\,\\text{M}\\Omega$ entre grille et source.\n- Protégez la grille des **décharges électrostatiques** (ESD) : au-delà de $\\pm 20\\,\\text{V}$, elles peuvent percer l’isolant.',
      ar: '**القاعدة الذهبية: لا تترك بوابة MOSFET عائمة أبداً!**\n\n- ركّب دائماً مقاومة من $10\\,\\text{k}\\Omega$ إلى $1\\,\\text{M}\\Omega$ بين البوابة والمنبع.\n- احمِ البوابة من **التفريغ الكهروستاتيكي** (ESD): فوق $\\pm 20\\,\\text{V}$ قد يُثقب العازل.',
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
      ar: 'لماذا يسخن MOSFET عادي عند قيادته بـ $5\\,\\text{V}$، بينما يبقى نوع **Logic-Level** بارداً',
      en: 'Why a standard MOSFET heats up with a $5\\,\\text{V}$ drive, while a **Logic-Level** part stays cool',
    },
    analogyTitle: {
      fr: 'Analogie : vanne entrouverte ou canal grand ouvert',
      ar: 'التشبيه: صمّام نصف مفتوح مقابل قناة مفتوحة على اتساعها',
      en: 'Analogy: Half-Open Valve vs. Wide-Open Channel',
    },
    analogyText: {
      fr: 'Juste au-dessus du seuil $V_{th}$, le canal est encore **étroit** : il freine le courant et **chauffe beaucoup** !\n\n- Un **IRF540** classique a besoin de $10\\,\\text{V}$ pour s’ouvrir complètement ($44\\,\\text{m}\\Omega$).\n- Un **IRLZ44N « Logic-Level »** est déjà complètement ouvert entre $4{,}5$ et $5\\,\\text{V}$ ($22\\,\\text{m}\\Omega$).',
      ar: 'فوق العتبة $V_{th}$ مباشرةً، تكون القناة لا تزال **ضيّقة**: فهي تحدّ من التيار و**تسخن كثيراً**!\n\n- يحتاج **IRF540** التقليدي إلى $10\\,\\text{V}$ لينفتح تماماً ($44\\,\\text{m}\\Omega$).\n- أمّا **IRLZ44N «Logic-Level»** فيكون مفتوحاً تماماً بين $4.5$ و$5\\,\\text{V}$ ($22\\,\\text{m}\\Omega$).',
      en: 'Just above the threshold $V_{th}$, the channel is still **narrow**: it restricts the current and **heats up a lot**!\n\n- A classic **IRF540** needs $10\\,\\text{V}$ to open fully ($44\\,\\text{m}\\Omega$).\n- An **IRLZ44N “Logic-Level”** is already fully open between $4.5$ and $5\\,\\text{V}$ ($22\\,\\text{m}\\Omega$).',
    },
    theory: [
      {
        fr: "### Le seuil n’est pas l’ouverture complète\n**Attention** : $V_{GS(th)}$ (souvent $2$ à $4\\,\\text{V}$) n’indique **PAS** l’ouverture complète du canal, mais seulement le **tout début de la conduction** (à peine $250\\,\\mu\\text{A}$ !).\n\nCommandé en $5\\,\\text{V}$, un IRF540 standard reste donc partiellement résistif et dissipe beaucoup de chaleur :\n$$P = I_D^2 \\times R_{DS}$$\n\n[Exemple : à $5\\,\\text{A}$, un canal resté à $0{,}5\\,\\Omega$ dissipe $12{,}5\\,\\text{W}$ ; bien commandé en $10\\,\\text{V}$ ($44\\,\\text{m}\\Omega$ pour un IRF540N), seulement $1{,}1\\,\\text{W}$.]\n\n[À retenir : lisez $R_{DS(on)}$ à votre tension de commande ; en $5\\,\\text{V}$, prenez un modèle « logic level ».]",
        ar: "### العتبة ليست التشغيل الكامل\n**انتبه**: لا يدلّ $V_{GS(th)}$ (غالباً من $2$ إلى $4\\,\\text{V}$) **على قناة مفتوحة تماماً**، بل على **بداية التوصيل فقط** (مجرد $250\\,\\mu\\text{A}$!).\n\nعند قيادته بـ $5\\,\\text{V}$، يبقى IRF540 العادي إذن مقاوماً جزئياً ويبدّد حرارة كبيرة:\n$$P = I_D^2 \\times R_{DS}$$\n\n[مثال : عند $5\\,\\text{A}$ تبدّد قناة بقيت عند $0{,}5\\,\\Omega$ قدرة $12{,}5\\,\\text{W}$؛ ومع قيادة جيّدة بـ $10\\,\\text{V}$ ($44\\,\\text{m}\\Omega$ لـ IRF540N) فقط $1{,}1\\,\\text{W}$.]\n\n[للتذكّر : اقرأ $R_{DS(on)}$ عند جهد القيادة الفعلي؛ وفي $5\\,\\text{V}$ خذ نموذج « logic level ».]",
        en: "### The threshold is not full turn-on\n**Caution**: $V_{GS(th)}$ (often $2$ to $4\\,\\text{V}$) does **NOT** indicate a fully open channel, only the **very start of conduction** (a mere $250\\,\\mu\\text{A}$!).\n\nDriven at $5\\,\\text{V}$, a standard IRF540 therefore stays partly resistive and dissipates a lot of heat:\n$$P = I_D^2 \\times R_{DS}$$\n\n[Example : at $5\\,\\text{A}$, a channel stuck at $0.5\\,\\Omega$ dissipates $12.5\\,\\text{W}$; properly driven at $10\\,\\text{V}$ ($44\\,\\text{m}\\Omega$ for an IRF540N), only $1.1\\,\\text{W}$.]\n\n[Key point : read $R_{DS(on)}$ at your actual drive voltage; at $5\\,\\text{V}$, pick a “logic level” part.]",
      },
      {
        fr: "### En zone ohmique : un simple fil\nUne fois bien saturé (**zone ohmique**), le MOSFET se comporte comme un fil de quelques milliohms. Même sous $8\\,\\text{A}$, un IRLZ44N ne dissipe que :\n$$P = 8^2 \\times 0{,}022 = 1{,}4\\,\\text{W}$$\n\n[Exemple : même IRLZ44N à $4\\,\\text{A}$ : $P = 16 \\times 0{,}022 \\approx 0{,}35\\,\\text{W}$, quatre fois moins qu’à $8\\,\\text{A}$.]\n\n[À retenir : la chaleur croît comme $I^2$ : moitié du courant, quart des pertes.]",
        ar: "### في المنطقة الأومية: مجرد سلك\nبعد التعزيز الكامل (**المنطقة الأومية**)، يتصرّف الـ MOSFET كسلك من بضعة ملّي أوم. حتى عند $8\\,\\text{A}$، لا يبدّد IRLZ44N إلا:\n$$P = 8^2 \\times 0.022 = 1.4\\,\\text{W}$$\n\n[مثال : IRLZ44N نفسه عند $4\\,\\text{A}$: $P = 16 \\times 0{,}022 \\approx 0{,}35\\,\\text{W}$، أقلّ بأربع مرّات مما عند $8\\,\\text{A}$.]\n\n[للتذكّر : الحرارة تزداد مثل $I^2$: نصف التيار = ربع الضياع.]",
        en: "### In the ohmic region: just a wire\nOnce fully enhanced (**ohmic region**), the MOSFET behaves like a wire of a few milliohms. Even at $8\\,\\text{A}$, an IRLZ44N dissipates only:\n$$P = 8^2 \\times 0.022 = 1.4\\,\\text{W}$$\n\n[Example : the same IRLZ44N at $4\\,\\text{A}$: $P = 16 \\times 0.022 \\approx 0.35\\,\\text{W}$, four times less than at $8\\,\\text{A}$.]\n\n[Key point : heat grows as $I^2$: half the current, a quarter of the loss.]",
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
          ar: 'اضبط $V_{GS}$ على $5\\,\\text{V}$ مع حِمل $5\\,\\text{A}$، ثم قارن درجات الحرارة بالتبديل بين IRF540N العادي وIRLZ44N من نوع Logic-Level.',
          en: 'Set $V_{GS}$ to $5\\,\\text{V}$ with a $5\\,\\text{A}$ load, then compare temperatures by switching between the standard IRF540N and the Logic-Level IRLZ44N.',
        },
        howItWorks: {
          fr: '### Le montage\nLa charge de $5\\,\\text{A}$ (sous $12\\,\\text{V}$) est branchée en série sur le drain. La grille reçoit un signal logique $V_{GS} = 5\\,\\text{V}$ issu d’un Arduino.\n\n### Avec l’IRF540N (conçu pour $10\\,\\text{V}$)\nIl n’est **ouvert qu’à moitié**. Sa résistance $R_{DS}$ reste élevée (plusieurs centaines de $\\text{m}\\Omega$) : la tension $V_{DS}$ est importante et le composant chauffe rapidement, selon $P = I_D^2 \\times R_{DS}$.\n\n### Avec l’IRLZ44N « Logic-Level »\nSon seuil est plus bas ($V_{th} \\approx 1{,}6\\,\\text{V}$) : les mêmes $5\\,\\text{V}$ ouvrent le canal à environ $22\\,\\text{m}\\Omega$. $V_{DS}$ tombe vers $0{,}1\\,\\text{V}$ et le boîtier reste tiède.\n\n[Note pédagogique : $5\\,\\text{A} \\times 22\\,\\text{m}\\Omega = 0{,}11\\,\\text{V}$, d’où $V_{DS} \\approx 0{,}1\\,\\text{V}$ et une dissipation d’environ $5\\,\\text{A} \\times 0{,}11\\,\\text{V} \\approx 0{,}55\\,\\text{W}$ seulement.]',
          ar: '### الدارة\nالحِمل $5\\,\\text{A}$ (تحت $12\\,\\text{V}$) موصول على التوالي مع المصرف. تتلقّى البوابة إشارة منطقية $V_{GS} = 5\\,\\text{V}$ من Arduino.\n\n### مع IRF540N (المصمَّم لـ $10\\,\\text{V}$)\nيكون **نصف مفتوح فقط**. تبقى $R_{DS}$ مرتفعة (عدة مئات من $\\text{m}\\Omega$): فيكون $V_{DS}$ كبيراً ويسخن المكوّن بسرعة، وفق $P = I_D^2 \\times R_{DS}$.\n\n### مع IRLZ44N «Logic-Level»\nعتبته أخفض ($V_{th} \\approx 1.6\\,\\text{V}$): فالـ $5\\,\\text{V}$ نفسها تفتح القناة إلى نحو $22\\,\\text{m}\\Omega$. ينخفض $V_{DS}$ إلى نحو $0.1\\,\\text{V}$ ويبقى الغلاف فاتراً على الأكثر.\n\n[ملاحظة تربوية : $5\\,\\text{A} \\times 22\\,\\text{m}\\Omega = 0.11\\,\\text{V}$، ومن هنا $V_{DS} \\approx 0.1\\,\\text{V}$ وتبديد لا يتجاوز نحو $5\\,\\text{A} \\times 0.11\\,\\text{V} \\approx 0.55\\,\\text{W}$.]',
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
          ar: 'امسح $V_{GS}$ من $0\\,\\text{V}$ إلى $12\\,\\text{V}$ لمشاهدة الانتقال الحرج بين القطع، والمنطقة المقاومة الساخنة، والتوصيل الأومي البارد.',
          en: 'Sweep $V_{GS}$ from $0\\,\\text{V}$ to $12\\,\\text{V}$ to watch the critical transition between cut-off, the hot resistive zone and cool ohmic conduction.',
        },
        howItWorks: {
          fr: 'En montant $V_{GS}$ de $0$ à $12\\,\\text{V}$, le MOSFET traverse **trois zones** :\n\n1. **Blocage** ($V_{GS} < V_{th}$) : aucun courant ne passe ($I_D = 0$) ; toute la tension de $12\\,\\text{V}$ se retrouve aux bornes du composant.\n2. **Zone de transition** (juste au-dessus de $V_{th}$) : un courant fort **et** une tension $V_{DS}$ élevée coexistent, ce qui provoque le **pic de chaleur**.\n3. **Zone ohmique** ($V_{GS} \\geq 8$ à $10\\,\\text{V}$) : $R_{DS(on)}$ atteint son minimum, $V_{DS}$ devient minuscule et les pertes chutent.\n\n[Note pédagogique : la puissance dissipée vaut $P = V_{DS} \\times I_D$. Elle est nulle lorsque l’un des deux facteurs est nul (blocage : $I_D = 0$ ; zone ohmique : $V_{DS} \\approx 0$), et maximale lorsque les deux sont importants simultanément.]',
          ar: 'عندما يرتفع $V_{GS}$ من $0$ إلى $12\\,\\text{V}$، يمرّ الـ MOSFET بـ**ثلاث مناطق**:\n\n1. **القطع** ($V_{GS} < V_{th}$): لا يمرّ أي تيار ($I_D = 0$)؛ ويظهر الـ $12\\,\\text{V}$ كاملاً على المكوّن.\n2. **منطقة الانتقال** (فوق $V_{th}$ مباشرةً): يجتمع تيار مرتفع **و**$V_{DS}$ مرتفع، ما يسبّب **ذروة الحرارة**.\n3. **المنطقة الأومية** ($V_{GS} \\geq 8$ إلى $10\\,\\text{V}$): تبلغ $R_{DS(on)}$ قيمتها الدنيا، ويصبح $V_{DS}$ ضئيلاً وتنهار الخسائر.\n\n[ملاحظة تربوية : القدرة المبدّدة هي $P = V_{DS} \\times I_D$. تنعدم عندما ينعدم أحد العاملين (القطع: $I_D = 0$؛ المنطقة الأومية: $V_{DS} \\approx 0$)، وتبلغ أقصاها عندما يكون الاثنان كبيرين في آن واحد.]',
          en: 'As $V_{GS}$ rises from $0$ to $12\\,\\text{V}$, the MOSFET passes through **three regions**:\n\n1. **Cut-off** ($V_{GS} < V_{th}$): no current flows ($I_D = 0$); the full $12\\,\\text{V}$ appears across the device.\n2. **Transition region** (just above $V_{th}$): high current **and** high $V_{DS}$ coexist, which causes the **heat peak**.\n3. **Ohmic region** ($V_{GS} \\geq 8$ to $10\\,\\text{V}$): $R_{DS(on)}$ reaches its minimum, $V_{DS}$ becomes tiny and losses collapse.\n\n[Teaching note: the dissipated power is $P = V_{DS} \\times I_D$. It is zero when either factor is zero (cut-off: $I_D = 0$; ohmic region: $V_{DS} \\approx 0$), and maximum when both are large at the same time.]',
        },
        components: ['IRF540N', 'Shunt 12V', 'Capteur T°'],
      },
    ],
    prediction: {
      question: {
        fr: 'Un microcontrôleur $3{,}3\\,\\text{V}$ commande directement un IRF540N ($V_{th} = 3{,}5\\,\\text{V}$) pour piloter un ruban de LEDs de $4\\,\\text{A}$. Que va-t-il se passer ?',
        ar: 'متحكّم دقيق يعمل بـ $3.3\\,\\text{V}$ يقود مباشرةً IRF540N ($V_{th} = 3.5\\,\\text{V}$) لتشغيل شريط LED يستهلك $4\\,\\text{A}$. ماذا سيحدث؟',
        en: 'A $3.3\\,\\text{V}$ microcontroller drives an IRF540N ($V_{th} = 3.5\\,\\text{V}$) directly to switch a $4\\,\\text{A}$ LED strip. What will happen?',
      },
      options: [
        { fr: 'Le ruban de LEDs brille à $100\\,\\%$ et le transistor reste froid', ar: 'يضيء الشريط بنسبة $100\\,\\%$ ويبقى الترانزستور بارداً', en: 'The LED strip shines at $100\\,\\%$ and the transistor stays cool' },
        { fr: 'Le canal reste bloqué ou à peine ouvert, et surchauffe', ar: 'تبقى القناة مغلقة أو شبه مغلقة وتسخن بشدة عند الاقتراب من العتبة', en: 'The channel stays off or barely open, and overheats' },
        { fr: 'Le courant de grille détruit le microcontrôleur', ar: 'تيار البوابة يدمر المتحكم', en: 'Gate current destroys the microcontroller' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : le canal reste bloqué ou à peine ouvert.**\n\n- À $3{,}3\\,\\text{V}$, $V_{GS}$ n’atteint même pas le seuil $V_{th}$ de l’IRF540N : le ruban reste **éteint**.\n- Même si $V_{th}$ était proche de $3\\,\\text{V}$, le canal resterait si résistif que le transistor **surchaufferait** rapidement.\n\n**Solutions** : utiliser un MOSFET Logic-Level (comme l’IRLZ44N), ou ajouter un **étage de commande** en $10\\,\\text{V}$.',
        ar: '**الجواب: تبقى القناة مغلقة أو شبه مغلقة.**\n\n- عند $3.3\\,\\text{V}$، لا يبلغ $V_{GS}$ حتى عتبة IRF540N $V_{th}$: فيبقى الشريط **مطفأً**.\n- وحتى لو كانت $V_{th}$ قريبة من $3\\,\\text{V}$، لكانت القناة مقاوِمة إلى حدّ أن الترانزستور **يسخن بشدة** بسرعة.\n\n**الحلول**: استعمل MOSFET من نوع Logic-Level (مثل IRLZ44N)، أو أضِف **طابق قيادة للبوابة** بـ $10\\,\\text{V}$.',
        en: '**Answer: the channel stays off or barely open.**\n\n- At $3.3\\,\\text{V}$, $V_{GS}$ does not even reach the IRF540N threshold $V_{th}$: the strip stays **dark**.\n- Even if $V_{th}$ were close to $3\\,\\text{V}$, the channel would be so resistive that the transistor would **overheat** quickly.\n\n**Solutions**: use a Logic-Level MOSFET (such as the IRLZ44N), or add a $10\\,\\text{V}$ **gate-driver stage**.',
      },
    },
    teacherNote: {
      fr: '**Astuce de lecture de fiche technique (datasheet).** Vérifiez toujours **pour quelle tension $V_{GS}$** la résistance $R_{DS(on)}$ est garantie : on lit souvent « $V_{GS} = 10\\,\\text{V}$ » pour les modèles standards et « $V_{GS} = 4{,}5\\,\\text{V}$ » pour les modèles Logic-Level.',
      ar: '**نصيحة لقراءة ورقة البيانات.** تحقّق دائماً **عند أي $V_{GS}$** تكون $R_{DS(on)}$ مضمونة: ستقرأ غالباً «$V_{GS} = 10\\,\\text{V}$» للأنواع العادية و«$V_{GS} = 4.5\\,\\text{V}$» لأنواع Logic-Level.',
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
      ar: 'التبديل في جهة الأرضي أو جهة $+12\\,\\text{V}$، وحجب انعكاس قطبية البطارية **دون خسارة**',
      en: 'Switching on the ground side or the $+12\\,\\text{V}$ side, and blocking reverse battery polarity **without loss**',
    },
    analogyTitle: {
      fr: 'Analogie : robinet d’évacuation ou robinet d’alimentation',
      ar: 'التشبيه: صمّام التصريف مقابل صمّام التغذية العلوي',
      en: 'Analogy: Drain Tap vs. Supply Tap',
    },
    analogyText: {
      fr: '- **N-MOS (IRF540) — côté bas (low-side)** : placé entre la charge et le $0\\,\\text{V}$. Pour le rendre passant, on **monte** sa grille au-dessus de $0\\,\\text{V}$ ($+5$ ou $+10\\,\\text{V}$).\n- **P-MOS (IRF9540) — côté haut (high-side)** : placé sur le $+12\\,\\text{V}$. Sa source étant fixée à $+12\\,\\text{V}$, on le rend passant en **tirant sa grille vers le bas** : avec $V_G = 0\\,\\text{V}$, on obtient $V_{GS} = -12\\,\\text{V}$.\n\n[Schéma à insérer : deux montages côte à côte. À gauche, N-MOS côté bas : $+12\\,\\text{V}$ → charge → drain, source à la masse, $V_{GS}$ fléchée de la source vers la grille. À droite, P-MOS côté haut : $+12\\,\\text{V}$ → source, drain → charge → masse, $V_{GS}$ fléchée de la source vers la grille (valeur négative). Courant $I_D$ fléché dans la charge.]',
      ar: '- **N-MOS (IRF540) — جهة الأرضي**: يوضع بين الحِمل و$0\\,\\text{V}$. لتشغيله **ترفع** بوابته فوق $0\\,\\text{V}$ ($+5$ أو $+10\\,\\text{V}$).\n- **P-MOS (IRF9540) — جهة الموجب**: يوضع على خط $+12\\,\\text{V}$. ولأن منبعه مثبّت عند $+12\\,\\text{V}$، تشغّله **بخفض بوابته**: مع $V_G = 0\\,\\text{V}$ تحصل على $V_{GS} = -12\\,\\text{V}$.\n\n[مخطط للإدراج : دارتان متجاورتان. يساراً، N-MOS في جهة الأرضي: $+12\\,\\text{V}$ ← الحِمل ← المصرف، والمنبع إلى الأرضي، و$V_{GS}$ بسهم من المنبع إلى البوابة. يميناً، P-MOS في جهة الموجب: $+12\\,\\text{V}$ ← المنبع، والمصرف ← الحِمل ← الأرضي، و$V_{GS}$ بسهم من المنبع إلى البوابة (قيمة سالبة). التيار $I_D$ بسهم عبر الحِمل.]',
      en: '- **N-MOS (IRF540) — low-side**: placed between the load and $0\\,\\text{V}$. To turn it on, you **raise** its gate above $0\\,\\text{V}$ ($+5$ or $+10\\,\\text{V}$).\n- **P-MOS (IRF9540) — high-side**: placed on the $+12\\,\\text{V}$ rail. Since its source is fixed at $+12\\,\\text{V}$, you turn it on by **pulling its gate down**: with $V_G = 0\\,\\text{V}$, you get $V_{GS} = -12\\,\\text{V}$.\n\n[Diagram to insert: two circuits side by side. Left, low-side N-MOS: $+12\\,\\text{V}$ → load → drain, source to ground, $V_{GS}$ arrowed from source to gate. Right, high-side P-MOS: $+12\\,\\text{V}$ → source, drain → load → ground, $V_{GS}$ arrowed from source to gate (negative value). Current $I_D$ arrowed through the load.]',
    },
    theory: [
      {
        fr: "### Le P-MOS : une logique inversée\nDans un P-MOS (canal P), la **source est reliée au rail positif** ($+V_{CC}$). Le canal conduit dès que $V_{GS} = V_G - V_S$ devient suffisamment **négatif** : sous $-|V_{th}|$, avec des tensions de commande usuelles comprises entre $-4\\,\\text{V}$ et $-12\\,\\text{V}$.\n\n[Exemple : source à $+12\\,\\text{V}$ : grille à $0\\,\\text{V}$ → $V_{GS} = -12\\,\\text{V}$, il conduit. Grille à $5\\,\\text{V}$ (sortie de microcontrôleur) → $V_{GS} = -7\\,\\text{V}$ : il conduit **encore**.]\n\n[À retenir : pour bloquer un P-MOS côté haut, sa grille doit remonter jusqu’à $V_{CC}$ (souvent via un petit NPN).]",
        ar: "### P-MOS: منطق معكوس\nفي P-MOS (قناة P)، **يُربط المنبع بالخط الموجب** ($+V_{CC}$). توصل القناة متى أصبح $V_{GS} = V_G - V_S$ **سالباً** بما يكفي: تحت $-|V_{th}|$، مع جهود قيادة نموذجية بين $-4\\,\\text{V}$ و$-12\\,\\text{V}$.\n\n[مثال : المنبع عند $+12\\,\\text{V}$: البوابة عند $0\\,\\text{V}$ ← $V_{GS} = -12\\,\\text{V}$ فيوصل. البوابة عند $5\\,\\text{V}$ (خرج متحكّم) ← $V_{GS} = -7\\,\\text{V}$: **ما زال** يوصل.]\n\n[للتذكّر : لحجب P-MOS في الجهة العليا يجب أن ترتفع بوابته حتى $V_{CC}$ (غالباً عبر NPN صغير).]",
        en: "### The P-MOS: inverted logic\nIn a P-MOS (P-channel), the **source is tied to the positive rail** ($+V_{CC}$). The channel conducts once $V_{GS} = V_G - V_S$ becomes sufficiently **negative**: below $-|V_{th}|$, with typical drive voltages between $-4\\,\\text{V}$ and $-12\\,\\text{V}$.\n\n[Example : source at $+12\\,\\text{V}$: gate at $0\\,\\text{V}$ → $V_{GS} = -12\\,\\text{V}$, it conducts. Gate at $5\\,\\text{V}$ (microcontroller output) → $V_{GS} = -7\\,\\text{V}$: it **still** conducts.]\n\n[Key point : to turn off a high-side P-MOS, its gate must go all the way up to $V_{CC}$ (often via a small NPN).]",
      },
      {
        fr: "### Astuce : la protection contre l’inversion de batterie\nOn monte le P-MOS « à l’envers » : **drain côté batterie, grille au $0\\,\\text{V}$**.\n\n- **Pile dans le bon sens** : la diode interne s’amorce, puis le canal P s’ouvre (environ $30\\,\\text{m}\\Omega$). La perte est quasi nulle, contre $0{,}7\\,\\text{V}$ perdus dans une diode série classique !\n- **Pile à l’envers** : $V_{GS} \\geq 0$ et tout est bloqué.\n\n[Exemple : sous $2\\,\\text{A}$ : $2^2 \\times 0{,}03 = 0{,}12\\,\\text{W}$ perdus, contre $0{,}7 \\times 2 = 1{,}4\\,\\text{W}$ dans une diode série.]\n\n[À retenir : P-MOS anti-inversion = une diode presque parfaite.]",
        ar: "### حيلة: الحماية من عكس البطارية\nيُركَّب الـ P-MOS «بالمقلوب»: **المصرف جهة البطارية، والبوابة عند $0\\,\\text{V}$**.\n\n- **البطارية في الاتجاه الصحيح**: يوصل الدايود الداخلي أولاً، ثم تنفتح القناة P (نحو $30\\,\\text{m}\\Omega$). الخسارة شبه معدومة، مقارنةً بـ $0.7\\,\\text{V}$ تضيع في دايود تسلسلي تقليدي!\n- **البطارية معكوسة**: $V_{GS} \\geq 0$ ويُحجب كل شيء.\n\n[مثال : تحت $2\\,\\text{A}$: يضيع $2^2 \\times 0{,}03 = 0{,}12\\,\\text{W}$، مقابل $0{,}7 \\times 2 = 1{,}4\\,\\text{W}$ في دايود على التوالي.]\n\n[للتذكّر : P-MOS ضدّ عكس القطبية = دايود شبه مثالي.]",
        en: "### Tip: reverse-battery protection\nThe P-MOS is mounted “backwards”: **drain on the battery side, gate at $0\\,\\text{V}$**.\n\n- **Battery the right way round**: the internal diode conducts first, then the P-channel opens (about $30\\,\\text{m}\\Omega$). The loss is almost zero, compared with $0.7\\,\\text{V}$ lost in a conventional series diode!\n- **Battery reversed**: $V_{GS} \\geq 0$ and everything is blocked.\n\n[Example : at $2\\,\\text{A}$: $2^2 \\times 0.03 = 0.12\\,\\text{W}$ lost, versus $0.7 \\times 2 = 1.4\\,\\text{W}$ in a series diode.]\n\n[Key point : reverse-polarity P-MOS = an almost perfect diode.]",
      },
      {
        fr: "### N-MOS côté haut et bootstrap\nUn N-MOS conduit quand sa **grille dépasse sa source** de quelques volts. Côté bas, la source est à la masse : $5\\,\\text{V}$ suffisent. Côté haut, la source est reliée à la charge et **monte avec elle** jusqu’à $+U$.\n\n- Grille portée à $+U$ : la source s’arrête à $V_S = U - V_{GS}$, juste au-dessus du seuil. Le transistor travaille en **source suiveur** et chauffe.\n- Il faut donc une grille **au-dessus** du rail : $V_G \\approx U + 10\\,\\text{V}$.\n\nLe **bootstrap** fournit cette tension sans seconde alimentation :\n1. Pendant le temps bas, la source est à $0\\,\\text{V}$ : $C_{boot}$ se charge à $\\approx U - 0{,}7\\,\\text{V}$ à travers $D_{boot}$.\n2. Pendant le temps haut, le driver applique $C_{boot}$ entre grille et source : la tension de grille **monte avec la source**, $V_{GS}$ reste $\\approx 11\\,\\text{V}$.\n\n[Exemple : $12\\,\\text{V}$, $R_L = 6\\,\\Omega$, IRLZ44N, $\\alpha = 80\\,\\%$. Grille à $+12\\,\\text{V}$ : $V_S \\approx 9{,}9\\,\\text{V}$ et $\\approx 2{,}7\\,\\text{W}$ dans Q1. Avec bootstrap : $V_G \\approx 23\\,\\text{V}$ et $94\\,\\text{mW}$ seulement.]\n\n[À retenir : un N-MOS côté haut veut une grille au-dessus de $+U$ ; le bootstrap exige un temps bas à chaque période ($\\alpha < 100\\,\\%$).]",
        ar: "### N-MOS في الجهة العليا وتقنية bootstrap\nيوصل N-MOS عندما **يتجاوز جهدُ بوابته جهدَ مصدره** ببضعة فولتات. في الجهة السفلى يكون المصدر على الأرضي: تكفي $5\\,\\text{V}$. أمّا في الجهة العليا فالمصدر موصول بالحمل و**يرتفع معه** حتى $+U$.\n\n- بوابة مرفوعة إلى $+U$: يتوقّف المصدر عند $V_S = U - V_{GS}$، فوق العتبة بقليل. يعمل الترانزستور **تابعاً للمصدر** ويسخن.\n- إذن يلزم جهد بوابة **أعلى** من الخط: $V_G \\approx U + 10\\,\\text{V}$.\n\nتوفّر تقنية **bootstrap** هذا الجهد دون تغذية ثانية:\n1. خلال الزمن المنخفض يكون المصدر عند $0\\,\\text{V}$: يُشحن $C_{boot}$ إلى $\\approx U - 0{,}7\\,\\text{V}$ عبر $D_{boot}$.\n2. خلال الزمن المرتفع يطبّق المشغّل $C_{boot}$ بين البوابة والمصدر: **يرتفع** جهد البوابة مع المصدر ويبقى $V_{GS} \\approx 11\\,\\text{V}$.\n\n[مثال : $12\\,\\text{V}$ و$R_L = 6\\,\\Omega$ وIRLZ44N و$\\alpha = 80\\,\\%$. بوابة عند $+12\\,\\text{V}$: $V_S \\approx 9{,}9\\,\\text{V}$ و$\\approx 2{,}7\\,\\text{W}$ في Q1. مع bootstrap: $V_G \\approx 23\\,\\text{V}$ و$94\\,\\text{mW}$ فقط.]\n\n[للتذكّر : يحتاج N-MOS في الجهة العليا إلى بوابة فوق $+U$؛ وتتطلّب bootstrap زمناً منخفضاً في كل دورة ($\\alpha < 100\\,\\%$).]",
        en: "### High-side N-MOS and bootstrap\nAn N-MOS conducts when its **gate is a few volts above its source**. On the low side the source is grounded: $5\\,\\text{V}$ is enough. On the high side the source is tied to the load and **rises with it** up to $+U$.\n\n- Gate driven to $+U$: the source stops at $V_S = U - V_{GS}$, just above threshold. The transistor works as a **source follower** and heats up.\n- So the gate must go **above** the rail: $V_G \\approx U + 10\\,\\text{V}$.\n\nA **bootstrap** provides that voltage without a second supply:\n1. During the low time the source is at $0\\,\\text{V}$: $C_{boot}$ charges to $\\approx U - 0.7\\,\\text{V}$ through $D_{boot}$.\n2. During the high time the driver applies $C_{boot}$ between gate and source: the gate voltage **rides up with the source**, $V_{GS}$ stays $\\approx 11\\,\\text{V}$.\n\n[Example : $12\\,\\text{V}$, $R_L = 6\\,\\Omega$, IRLZ44N, $\\alpha = 80\\,\\%$. Gate at $+12\\,\\text{V}$: $V_S \\approx 9.9\\,\\text{V}$ and $\\approx 2.7\\,\\text{W}$ in Q1. With bootstrap: $V_G \\approx 23\\,\\text{V}$ and only $94\\,\\text{mW}$.]\n\n[Key point : a high-side N-MOS needs a gate above $+U$; a bootstrap needs a low time every period ($\\alpha < 100\\,\\%$).]",
      },
    ],
    formula: '$\\text{N-MOS : } V_{GS} > +V_{th} \\quad \\big| \\quad \\text{P-MOS : } V_{GS} < -|V_{th}|$',
    formulaVars: [
      { symbol: 'N-MOS', meaning: { fr: 'Commutation côté bas (source à $0\\,\\text{V}$)', ar: 'تبديل في جهة الأرضي (المنبع عند $0\\,\\text{V}$)', en: 'Low-side switching (source at $0\\,\\text{V}$)' }, unit: '$V_G \\uparrow$' },
      { symbol: 'P-MOS', meaning: { fr: 'Commutation côté haut (source à $+V_{CC}$)', ar: 'تبديل في جهة الموجب (المنبع عند $+V_{CC}$)', en: 'High-side switching (source at $+V_{CC}$)' }, unit: '$V_G \\downarrow$' },
    ],
    examples: [
      {
        id: 'nmos-lowside',
        pageRef: 'Exp. 3A · IRF540',
        title: { fr: 'N-MOS côté bas (+12 V → charge → D)', ar: 'N-MOS جهة الأرضي (+12 V ← الحِمل ← D)', en: 'Low-Side N-MOS (+12 V → Load → D)' },
        summary: {
          fr: 'Charge reliée au $+12\\,\\text{V}$, drain vers source, source à la masse : grille haute ($+10\\,\\text{V}$) = ON ; grille basse ($0\\,\\text{V}$) = OFF.',
          ar: 'الحِمل موصول بـ $+12\\,\\text{V}$، والمصرف إلى المنبع، والمنبع إلى الأرضي: بوابة مرتفعة ($+10\\,\\text{V}$) = تشغيل؛ بوابة منخفضة ($0\\,\\text{V}$) = إطفاء.',
          en: 'Load tied to $+12\\,\\text{V}$, drain to source, source to ground: gate high ($+10\\,\\text{V}$) = ON; gate low ($0\\,\\text{V}$) = OFF.',
        },
        howItWorks: {
          fr: '### Le câblage\nLa charge est reliée en permanence au $+12\\,\\text{V}$ ; son autre borne rejoint le drain du N-MOS, dont la source est à $0\\,\\text{V}$.\n\n### La commande\nComme $V_S = 0\\,\\text{V}$, la tension de commande est simplement $V_{GS} = V_G$.\n\n- **$V_G = 0\\,\\text{V}$** (imposé par la résistance de rappel de $10\\,\\text{k}\\Omega$) : le circuit est ouvert et le drain monte à $+12\\,\\text{V}$.\n- **$V_G = +10\\,\\text{V}$** : le N-MOS relie le drain au $0\\,\\text{V}$ et la charge est alimentée.',
          ar: '### التوصيل\nالحِمل موصول دائماً بـ $+12\\,\\text{V}$؛ وطرفه الآخر يذهب إلى مصرف الـ N-MOS، الذي يكون منبعه عند $0\\,\\text{V}$.\n\n### التحكّم\nبما أن $V_S = 0\\,\\text{V}$، فجهد التحكّم هو ببساطة $V_{GS} = V_G$.\n\n- **$V_G = 0\\,\\text{V}$** (تثبّته مقاومة السحب $10\\,\\text{k}\\Omega$): الدارة مفتوحة ويرتفع المصرف إلى $+12\\,\\text{V}$.\n- **$V_G = +10\\,\\text{V}$**: يصل الـ N-MOS المصرف بـ $0\\,\\text{V}$ فيتغذّى الحِمل.',
          en: '### Wiring\nThe load is permanently tied to $+12\\,\\text{V}$; its other terminal goes to the drain of the N-MOS, whose source is at $0\\,\\text{V}$.\n\n### Control\nSince $V_S = 0\\,\\text{V}$, the control voltage is simply $V_{GS} = V_G$.\n\n- **$V_G = 0\\,\\text{V}$** (held by the $10\\,\\text{k}\\Omega$ pull-down): the circuit is open and the drain rises to $+12\\,\\text{V}$.\n- **$V_G = +10\\,\\text{V}$**: the N-MOS connects the drain to $0\\,\\text{V}$ and the load is powered.',
        },
        components: ['IRF540 (N-MOS)', 'Charge 12 V', '10k Pull-down'],
      },
      {
        id: 'pmos-highside',
        pageRef: 'Exp. 3B · IRF9540',
        title: { fr: 'P-MOS côté haut (+12 V → S → D → charge)', ar: 'P-MOS جهة الموجب (+12 V ← S ← D ← الحِمل)', en: 'High-Side P-MOS (+12 V → S → D → Load)' },
        summary: {
          fr: 'Source au $+12\\,\\text{V}$ : grille tirée à $0\\,\\text{V}$ $\\Rightarrow$ $V_{GS} = -12\\,\\text{V}$ (ON) ; grille à $+12\\,\\text{V}$ $\\Rightarrow$ $V_{GS} = 0\\,\\text{V}$ (OFF).',
          ar: 'المنبع عند $+12\\,\\text{V}$: بوابة مسحوبة إلى $0\\,\\text{V}$ $\\Rightarrow$ $V_{GS} = -12\\,\\text{V}$ (تشغيل)؛ بوابة عند $+12\\,\\text{V}$ $\\Rightarrow$ $V_{GS} = 0\\,\\text{V}$ (إطفاء).',
          en: 'Source at $+12\\,\\text{V}$: gate pulled to $0\\,\\text{V}$ $\\Rightarrow$ $V_{GS} = -12\\,\\text{V}$ (ON); gate at $+12\\,\\text{V}$ $\\Rightarrow$ $V_{GS} = 0\\,\\text{V}$ (OFF).',
        },
        howItWorks: {
          fr: '### Le câblage\nIci, le P-MOS coupe le **fil positif** ($+12\\,\\text{V}$) en amont de la charge, dont l’autre borne reste reliée au $0\\,\\text{V}$. La source est fixée à $+12\\,\\text{V}$.\n\n### La commande\n- **Bloqué** : la résistance de rappel (pull-up) de $10\\,\\text{k}\\Omega$ tire la grille à $+12\\,\\text{V}$, d’où $V_{GS} = 12 - 12 = 0\\,\\text{V}$.\n- **Passant** : on abaisse la grille à $0\\,\\text{V}$, d’où $V_{GS} = 0 - 12 = -12\\,\\text{V}$. Le canal P s’ouvre complètement et le $+12\\,\\text{V}$ alimente la charge.',
          ar: '### التوصيل\nهنا يقطع الـ P-MOS **السلك الموجب** ($+12\\,\\text{V}$) قبل الحِمل، الذي يبقى طرفه الآخر عند $0\\,\\text{V}$. المنبع مثبّت عند $+12\\,\\text{V}$.\n\n### التحكّم\n- **الإطفاء**: تسحب مقاومة الرفع $10\\,\\text{k}\\Omega$ البوابة إلى $+12\\,\\text{V}$، فيكون $V_{GS} = 12 - 12 = 0\\,\\text{V}$.\n- **التشغيل**: تُخفَض البوابة إلى $0\\,\\text{V}$، فيكون $V_{GS} = 0 - 12 = -12\\,\\text{V}$. تنفتح القناة P تماماً ويغذّي $+12\\,\\text{V}$ الحِمل.',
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
          ar: 'اعكس بطارية $12\\,\\text{V}$: يحمي الـ P-MOS الحِمل فوراً، دون هبوط $0.7\\,\\text{V}$ لدايود في التشغيل العادي.',
          en: 'Reverse the $12\\,\\text{V}$ battery: the P-MOS protects the load instantly, with no $0.7\\,\\text{V}$ diode drop in normal operation.',
        },
        howItWorks: {
          fr: '### Un montage volontairement « à l’envers »\nSur le fil positif, le P-MOS est branché ainsi :\n\n- le **drain** côté batterie ;\n- la **source** côté charge ;\n- la **grille** reliée à la masse (protégée par une diode Zener de $12\\,\\text{V}$).\n\n### Batterie dans le bon sens\n1. La diode interne conduit d’abord et amène la source vers $+11{,}3\\,\\text{V}$.\n2. Aussitôt, $V_{GS} \\approx -11{,}3\\,\\text{V}$ : le canal P s’ouvre (environ $30\\,\\text{m}\\Omega$).\n3. Le canal court-circuite la diode et supprime presque toute la perte de tension.\n\n### Batterie à l’envers\nLa diode est bloquée et $V_{GS} \\geq 0$ : le circuit reste **totalement coupé**.\n\n[Note pédagogique : $11{,}3\\,\\text{V} = 12\\,\\text{V} - 0{,}7\\,\\text{V}$, soit la tension de la batterie moins la chute dans la diode interne, avant que le canal ne prenne le relais.]',
          ar: '### توصيل «معكوس» عن قصد\nعلى السلك الموجب، يوصل الـ P-MOS كما يلي:\n\n- **المصرف** جهة البطارية؛\n- **المنبع** جهة الحِمل؛\n- **البوابة** موصولة بالأرضي (محمية بدايود زينر $12\\,\\text{V}$).\n\n### البطارية في الاتجاه الصحيح\n1. يوصل الدايود الداخلي أولاً ويرفع المنبع إلى نحو $+11.3\\,\\text{V}$.\n2. فوراً يصبح $V_{GS} \\approx -11.3\\,\\text{V}$: تنفتح القناة P (نحو $30\\,\\text{m}\\Omega$).\n3. تقصر القناة الدايود وتزيل معظم هبوط الجهد.\n\n### البطارية معكوسة\nالدايود محجوب و$V_{GS} \\geq 0$: تبقى الدارة **مقطوعة تماماً**.\n\n[ملاحظة تربوية : $11.3\\,\\text{V} = 12\\,\\text{V} - 0.7\\,\\text{V}$، أي جهد البطارية ناقص هبوط الدايود الداخلي، قبل أن تتولّى القناة التوصيل.]',
          en: '### A deliberately “backwards” connection\nOn the positive wire, the P-MOS is connected as follows:\n\n- **drain** on the battery side;\n- **source** on the load side;\n- **gate** tied to ground (protected by a $12\\,\\text{V}$ Zener diode).\n\n### Battery the right way round\n1. The internal diode conducts first and brings the source up to about $+11.3\\,\\text{V}$.\n2. Immediately, $V_{GS} \\approx -11.3\\,\\text{V}$: the P-channel opens (about $30\\,\\text{m}\\Omega$).\n3. The channel shorts out the diode and removes almost all the voltage loss.\n\n### Battery reversed\nThe diode is blocked and $V_{GS} \\geq 0$: the circuit stays **completely off**.\n\n[Teaching note: $11.3\\,\\text{V} = 12\\,\\text{V} - 0.7\\,\\text{V}$, the battery voltage minus the internal diode drop, before the channel takes over.]',
        },
        components: ['IRF4905 (P-MOS)', 'Batterie 12 V', 'Zener 12V'],
      },
      {
        id: "nmos-highside-bootstrap",
        pageRef: "Exp. 3D · Bootstrap",
        title: { fr: "N-MOS côté haut : source suiveur ou bootstrap", ar: "N-MOS في الجهة العليا: تابع للمصدر أم bootstrap", en: "High-side N-MOS: source follower or bootstrap" },
        summary: { fr: "Placez un IRLZ44N **au-dessus** de la charge. Grille portée à $+12\\,\\text{V}$, il chauffe et la charge perd $2\\,\\text{V}$ ; avec un driver bootstrap, sa grille monte à $23\\,\\text{V}$ et il reste froid.", ar: "ضع IRLZ44N **فوق** الحمل. ببوابة مرفوعة إلى $+12\\,\\text{V}$ يسخن ويفقد الحمل $2\\,\\text{V}$؛ ومع مشغّل bootstrap ترتفع بوابته إلى $23\\,\\text{V}$ ويبقى بارداً.", en: "Put an IRLZ44N **above** the load. With its gate driven to $+12\\,\\text{V}$ it heats up and the load loses $2\\,\\text{V}$; with a bootstrap driver its gate rises to $23\\,\\text{V}$ and it stays cool." },
        howItWorks: { fr: "1. **Grille à $+12\\,\\text{V}$.** Q1 conduit, la source monte… et s’arrête dès que $V_{GS}$ retombe près du seuil : $V_S \\approx 9{,}9\\,\\text{V}$, $V_{GS} \\approx 2{,}1\\,\\text{V}$. Le canal est pincé : à $\\alpha = 80\\,\\%$, Q1 dissipe $\\approx 2{,}7\\,\\text{W}$, soit plus de $190\\,°\\text{C}$ sans radiateur.\n2. **Driver IR2117 et bootstrap.** Pendant le temps bas, $D_{boot}$ charge $C_{boot}$ à $11{,}3\\,\\text{V}$. Pendant le temps haut, la broche HO place cette tension au-dessus de la source : $V_G \\approx 23\\,\\text{V}$, $V_{GS} \\approx 11\\,\\text{V}$. Q1 ne dissipe plus que $94\\,\\text{mW}$.\n3. **La limite.** À chaque période, la charge de grille ($48\\,\\text{nC}$) et le courant de repos du driver vident $C_{boot}$ d’environ $0{,}5\\,\\text{V}$. À $\\alpha = 100\\,\\%$, plus de recharge : $C_{boot}$ perd $\\approx 1\\,\\text{V/ms}$ et Q1 se bloque en une dizaine de millisecondes.", ar: "1. **البوابة عند $+12\\,\\text{V}$.** يوصل Q1 ويرتفع المصدر… ثم يتوقّف حين يعود $V_{GS}$ قرب العتبة: $V_S \\approx 9{,}9\\,\\text{V}$ و$V_{GS} \\approx 2{,}1\\,\\text{V}$. القناة مختنقة: عند $\\alpha = 80\\,\\%$ يبدّد Q1 نحو $2{,}7\\,\\text{W}$، أي أكثر من $190\\,°\\text{C}$ دون مشتّت.\n2. **المشغّل IR2117 وbootstrap.** خلال الزمن المنخفض يشحن $D_{boot}$ المكثّف $C_{boot}$ إلى $11{,}3\\,\\text{V}$. وخلال الزمن المرتفع يضع الطرف HO هذا الجهد فوق المصدر: $V_G \\approx 23\\,\\text{V}$ و$V_{GS} \\approx 11\\,\\text{V}$. لا يبدّد Q1 إلا $94\\,\\text{mW}$.\n3. **الحدّ.** في كل دورة تفرّغ شحنة البوابة ($48\\,\\text{nC}$) وتيار سكون المشغّل $C_{boot}$ بنحو $0{,}5\\,\\text{V}$. عند $\\alpha = 100\\,\\%$ لا إعادة شحن: يفقد $C_{boot}$ نحو $1\\,\\text{V/ms}$ وينقطع Q1 خلال عشرة ملّي ثوانٍ تقريباً.", en: "1. **Gate at $+12\\,\\text{V}$.** Q1 conducts, the source rises… and stops as soon as $V_{GS}$ falls back near threshold: $V_S \\approx 9.9\\,\\text{V}$, $V_{GS} \\approx 2.1\\,\\text{V}$. The channel is pinched: at $\\alpha = 80\\,\\%$ Q1 dissipates $\\approx 2.7\\,\\text{W}$, over $190\\,°\\text{C}$ without a heatsink.\n2. **IR2117 driver and bootstrap.** During the low time $D_{boot}$ charges $C_{boot}$ to $11.3\\,\\text{V}$. During the high time the HO pin stacks that voltage on top of the source: $V_G \\approx 23\\,\\text{V}$, $V_{GS} \\approx 11\\,\\text{V}$. Q1 now dissipates only $94\\,\\text{mW}$.\n3. **The limit.** Every period the gate charge ($48\\,\\text{nC}$) and the driver’s quiescent current drain $C_{boot}$ by about $0.5\\,\\text{V}$. At $\\alpha = 100\\,\\%$ there is no recharge: $C_{boot}$ loses $\\approx 1\\,\\text{V/ms}$ and Q1 turns off within about ten milliseconds." },
        components: ["IRLZ44N", "IR2117", "D_boot UF4007", "C_boot 100 nF", "R_L 6 Ω"],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans un montage côté haut, avec un P-MOS dont la source est au $+12\\,\\text{V}$, on applique $+5\\,\\text{V}$ sur la grille (au lieu de $+12\\,\\text{V}$) pour tenter de le bloquer. Que se passe-t-il ?',
        ar: 'في دارة جهة الموجب بـ P-MOS منبعه عند $+12\\,\\text{V}$، يُطبَّق $+5\\,\\text{V}$ على البوابة (بدلاً من $+12\\,\\text{V}$) لمحاولة إطفائه. ماذا يحدث؟',
        en: 'In a high-side circuit with a P-MOS whose source is at $+12\\,\\text{V}$, $+5\\,\\text{V}$ is applied to the gate (instead of $+12\\,\\text{V}$) to try to turn it off. What happens?',
      },
      options: [
        { fr: 'Il se bloque proprement car $+5\\,\\text{V}$ est positif', ar: 'ينطفئ بشكل سليم لأن $+5\\,\\text{V}$ موجب', en: 'It turns off cleanly because $+5\\,\\text{V}$ is positive' },
        { fr: 'Il reste PASSANT car $V_{GS} = 5 - 12 = -7\\,\\text{V}$ ($< -4\\,\\text{V}$) !', ar: 'يبقى في حالة تشغيل لأن $V_{GS} = 5 - 12 = -7\\,\\text{V}$ ($< -4\\,\\text{V}$)!', en: 'It stays ON because $V_{GS} = 5 - 12 = -7\\,\\text{V}$ ($< -4\\,\\text{V}$)!' },
        { fr: 'Le drain devient négatif', ar: 'يصبح المصرف سالباً', en: 'The drain goes negative' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : il reste passant.** Ce qui compte, c’est l’écart entre grille et source :\n$$V_{GS} = V_G - V_S = 5\\,\\text{V} - 12\\,\\text{V} = -7\\,\\text{V}$$\nComme $-7\\,\\text{V}$ dépasse largement le seuil de $-4\\,\\text{V}$, le P-MOS reste complètement ouvert.\n\n**Solution** : pour commander un P-MOS sur du $+12\\,\\text{V}$ depuis un circuit $5\\,\\text{V}$, on intercale un petit N-MOS (ou un NPN) et une résistance de rappel vers le $+12\\,\\text{V}$.',
        ar: '**الجواب: يبقى في حالة تشغيل.** المهمّ هو الفرق بين البوابة والمنبع:\n$$V_{GS} = V_G - V_S = 5\\,\\text{V} - 12\\,\\text{V} = -7\\,\\text{V}$$\nوبما أن $-7\\,\\text{V}$ أبعد بكثير من العتبة $-4\\,\\text{V}$، يبقى الـ P-MOS مفتوحاً تماماً.\n\n**الحل**: لقيادة P-MOS على خط $+12\\,\\text{V}$ من دارة $5\\,\\text{V}$، أدخِل N-MOS صغيراً (أو NPN) ومقاومة رفع إلى $+12\\,\\text{V}$.',
        en: '**Answer: it stays on.** What matters is the gate-to-source difference:\n$$V_{GS} = V_G - V_S = 5\\,\\text{V} - 12\\,\\text{V} = -7\\,\\text{V}$$\nSince $-7\\,\\text{V}$ is well beyond the $-4\\,\\text{V}$ threshold, the P-MOS stays fully open.\n\n**Solution**: to drive a P-MOS on a $+12\\,\\text{V}$ rail from a $5\\,\\text{V}$ circuit, insert a small N-MOS (or NPN) and a pull-up resistor to $+12\\,\\text{V}$.',
      },
    },
    teacherNote: {
      fr: '**Erreur n° 1 avec un P-MOS** : relier directement une sortie $5\\,\\text{V}$ à la grille d’un P-MOS alimenté en $12\\,\\text{V}$. Non seulement le P-MOS ne se bloque jamais, mais le $12\\,\\text{V}$ risque aussi d’endommager le microcontrôleur.',
      ar: '**الخطأ رقم 1 مع P-MOS**: وصل خرج $5\\,\\text{V}$ مباشرةً ببوابة P-MOS على خط $12\\,\\text{V}$. لا ينطفئ الـ P-MOS أبداً، بل قد يُتلف الـ $12\\,\\text{V}$ المتحكّمَ الدقيق أيضاً.',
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
      ar: '**استهلاك معدوم في السكون**، لكن **قصر عابر** إذا وصل الترانزستوران معاً أثناء التبديل',
      en: '**Zero standby consumption**, but a **transient short circuit** if both transistors conduct together during switching',
    },
    analogyTitle: {
      fr: 'Analogie : deux écluses synchronisées (temps mort)',
      ar: 'التشبيه: بوابتا ماء متزامنتان (الزمن الميت)',
      en: 'Analogy: Two Synchronised Locks (Dead-Time)',
    },
    analogyText: {
      fr: 'Le P-MOS du haut et le N-MOS du bas ne doivent **jamais être ouverts en même temps** : sinon, l’alimentation de $+5\\,\\text{V}$ se vide directement vers la masse, sans passer par la charge !\n\nOn insère donc un bref **temps mort** (dead-time) : il garantit que l’un est bien bloqué avant que l’autre ne s’ouvre.',
      ar: 'يجب **ألا يكون** P-MOS العلوي وN-MOS السفلي **مفتوحين في الوقت نفسه** أبداً: وإلا تصرّف $+5\\,\\text{V}$ مباشرةً إلى الأرضي دون المرور بالحِمل!\n\nلذلك يُدرج **زمن ميت** قصير: يضمن أن ينطفئ أحدهما تماماً قبل أن يعمل الآخر.',
      en: 'The top P-MOS and the bottom N-MOS must **never be open at the same time**: otherwise the $+5\\,\\text{V}$ supply drains straight to ground without passing through the load!\n\nA brief **dead-time** is therefore inserted: it guarantees that one is fully off before the other turns on.',
    },
    theory: [
      {
        fr: "### L’inverseur CMOS\nUn P-MOS relié à $+V_{DD}$ et un N-MOS relié à $0\\,\\text{V}$ forment l’**inverseur CMOS**, brique de base de toute l’électronique numérique :\n\n- **$V_{in} = 0\\,\\text{V}$** : le P-MOS conduit, le N-MOS est bloqué. La sortie est au niveau HAUT, avec $I_{statique} = 0$.\n- **$V_{in} = V_{DD}$** : les rôles s’inversent et la sortie passe au niveau BAS.\n\n[Exemple : un microcontrôleur de plusieurs millions de transistors CMOS ne consomme que quelques µA en veille : sans basculement, pas de courant.]\n\n[À retenir : le CMOS ne consomme qu’en changeant d’état.]",
        ar: "### العاكس CMOS\nيشكّل P-MOS موصول بـ $+V_{DD}$ وN-MOS موصول بـ $0\\,\\text{V}$ **العاكسَ CMOS**، لبنة الأساس في كل الإلكترونيات الرقمية:\n\n- **$V_{in} = 0\\,\\text{V}$**: يوصل P-MOS، وينقطع N-MOS. الخرج مرتفع، مع $I_{static} = 0$.\n- **$V_{in} = V_{DD}$**: تنقلب الأدوار ويصبح الخرج منخفضاً.\n\n[مثال : متحكّم دقيق بملايين ترانزستورات CMOS لا يستهلك سوى بضعة µA في وضع السكون: بدون تبديل لا تيار.]\n\n[للتذكّر : الـ CMOS لا يستهلك إلا عند تغيير الحالة.]",
        en: "### The CMOS inverter\nA P-MOS tied to $+V_{DD}$ and an N-MOS tied to $0\\,\\text{V}$ form the **CMOS inverter**, the basic building block of all digital electronics:\n\n- **$V_{in} = 0\\,\\text{V}$**: the P-MOS conducts, the N-MOS is off. The output is HIGH, with $I_{static} = 0$.\n- **$V_{in} = V_{DD}$**: the roles swap and the output goes LOW.\n\n[Example : a microcontroller with millions of CMOS transistors draws only a few µA asleep: no switching, no current.]\n\n[Key point : CMOS only draws power when it changes state.]",
      },
      {
        fr: "### Le point faible : la mi-tension\nVers $V_{in} \\approx V_{DD}/2$, les **deux MOSFET conduisent simultanément**. Un pic de courant de court-circuit (« **shoot-through** ») circule alors directement de $+V_{DD}$ vers la masse. Dans les étages de puissance, on l’évite en ajoutant un **temps mort**.\n\n[Exemple : temps mort de $200\\,\\text{ns}$ à $20\\,\\text{kHz}$ : $0{,}4\\,\\%$ de la période de $50\\,\\mu\\text{s}$ par front, un prix négligeable.]\n\n[À retenir : jamais les deux transistors passants ensemble : on insère un temps mort.]",
        ar: "### نقطة الضعف: منتصف التغذية\nحول $V_{in} \\approx V_{DD}/2$، **يوصل الترانزستوران في آنٍ واحد**. فتمرّ ذروة تيار قصر («**shoot-through**») مباشرةً من $+V_{DD}$ إلى الأرضي. وفي طوابق القدرة، تُتجنَّب بإضافة **زمن ميت**.\n\n[مثال : زمن ميت $200\\,\\text{ns}$ عند $20\\,\\text{kHz}$: $0{,}4\\,\\%$ من الدور $50\\,\\mu\\text{s}$ لكل جبهة، ثمن مهمل.]\n\n[للتذكّر : لا يوصل الترانزستوران معاً أبداً: نُدرج زمناً ميتاً.]",
        en: "### The weak spot: mid-supply\nAround $V_{in} \\approx V_{DD}/2$, **both MOSFETs conduct simultaneously**. A short-circuit current spike (“**shoot-through**”) then flows straight from $+V_{DD}$ to ground. In power stages, it is avoided by adding a **dead-time**.\n\n[Example : a $200\\,\\text{ns}$ dead time at $20\\,\\text{kHz}$: $0.4\\,\\%$ of the $50\\,\\mu\\text{s}$ period per edge, a negligible price.]\n\n[Key point : never both transistors on together: insert a dead time.]",
      },
      {
        fr: "### Demi-pont synchrone et temps mort\nDans un **demi-pont**, Q1 (haut) et Q2 (bas) relient tour à tour le point milieu SW à $+U$ puis à la masse. C’est l’étage de sortie des hacheurs abaisseurs, des onduleurs et des commandes de moteur.\n\n- **Non synchrone** : une diode Schottky assure la roue libre, $P \\approx (1-\\alpha)\\cdot 0{,}45\\,\\text{V}\\cdot I$.\n- **Synchrone** : Q2 remplace la diode, $P \\approx (1-\\alpha)\\cdot I^2 R_{DS(on)}$, bien plus faible.\n\nQ1 et Q2 ne doivent **jamais** conduire ensemble, or un MOSFET met quelques dizaines de nanosecondes à se bloquer. On insère donc un **temps mort** $t_m$ entre l’arrêt de l’un et la mise en marche de l’autre. Pendant $t_m$, c’est la **diode interne** de Q2 ($\\approx 0{,}8\\,\\text{V}$) qui porte le courant.\n\n[Exemple : $12\\,\\text{V}$, $3\\,\\text{A}$, $\\alpha = 50\\,\\%$, $20\\,\\text{kHz}$, IRLZ44N. Avec Schottky : $810\\,\\text{mW}$ de pertes. Synchrone avec $t_m = 200\\,\\text{ns}$ : $252\\,\\text{mW}$. Avec $t_m = 0$ : $3{,}3\\,\\text{W}$ de plus en conduction croisée.]\n\n[À retenir : un temps mort juste supérieur au temps de blocage ; trop court, c’est le court-circuit ; trop long, la diode interne chauffe.]",
        ar: "### نصف الجسر المتزامن والزمن الميت\nفي **نصف الجسر** يربط Q1 (العلوي) وQ2 (السفلي) بالتناوب النقطةَ الوسطى SW بـ $+U$ ثم بالأرضي. إنها مرحلة خرج المقطّعات الخافضة والعاكسات ومتحكّمات المحرّكات.\n\n- **غير متزامن**: يتولّى ثنائي شوتكي الدوران الحرّ، $P \\approx (1-\\alpha)\\cdot 0{,}45\\,\\text{V}\\cdot I$.\n- **متزامن**: يحلّ Q2 محلّ الثنائي، $P \\approx (1-\\alpha)\\cdot I^2 R_{DS(on)}$، وهي أصغر بكثير.\n\nيجب **ألّا** يوصل Q1 وQ2 معاً **أبداً**، والـ MOSFET يحتاج بضع عشرات من النانوثانية لينقطع. لذا نُدرج **زمناً ميتاً** $t_m$ بين إطفاء أحدهما وتشغيل الآخر. خلال $t_m$ يحمل **الثنائيُّ الداخلي** لـ Q2 ($\\approx 0{,}8\\,\\text{V}$) التيار.\n\n[مثال : $12\\,\\text{V}$ و$3\\,\\text{A}$ و$\\alpha = 50\\,\\%$ و$20\\,\\text{kHz}$ وIRLZ44N. مع شوتكي: ضياع $810\\,\\text{mW}$. متزامن مع $t_m = 200\\,\\text{ns}$: $252\\,\\text{mW}$. ومع $t_m = 0$: $3{,}3\\,\\text{W}$ إضافية بالتوصيل المتقاطع.]\n\n[للتذكّر : زمن ميت أطول بقليل من زمن الانقطاع؛ إن قصُر فهو القصر، وإن طال سخن الثنائي الداخلي.]",
        en: "### Synchronous half bridge and dead time\nIn a **half bridge**, Q1 (high) and Q2 (low) take turns tying the midpoint SW to $+U$ and then to ground. It is the output stage of buck converters, inverters and motor drives.\n\n- **Non-synchronous**: a Schottky diode handles freewheeling, $P \\approx (1-\\alpha)\\cdot 0.45\\,\\text{V}\\cdot I$.\n- **Synchronous**: Q2 replaces the diode, $P \\approx (1-\\alpha)\\cdot I^2 R_{DS(on)}$, much lower.\n\nQ1 and Q2 must **never** conduct together, yet a MOSFET takes a few tens of nanoseconds to turn off. So a **dead time** $t_m$ is inserted between turning one off and turning the other on. During $t_m$ the **body diode** of Q2 ($\\approx 0.8\\,\\text{V}$) carries the current.\n\n[Example : $12\\,\\text{V}$, $3\\,\\text{A}$, $\\alpha = 50\\,\\%$, $20\\,\\text{kHz}$, IRLZ44N. With a Schottky: $810\\,\\text{mW}$ of losses. Synchronous with $t_m = 200\\,\\text{ns}$: $252\\,\\text{mW}$. With $t_m = 0$: $3.3\\,\\text{W}$ more in shoot-through.]\n\n[Key point : a dead time just longer than the turn-off time; too short is a short circuit, too long heats the body diode.]",
      },
    ],
    formula: '$I_{static} \\approx 0 \\ (\\text{CMOS}) \\quad \\big| \\quad t_{dead} > t_{off}$',
    formulaVars: [
      { symbol: '$V_{out}$', meaning: { fr: 'Sortie logique inversée ($0 \\leftrightarrow +5\\,\\text{V}$)', ar: 'خرج منطقي معكوس ($0 \\leftrightarrow +5\\,\\text{V}$)', en: 'Inverted logic output ($0 \\leftrightarrow +5\\,\\text{V}$)' }, unit: '$\\text{V}$' },
      { symbol: '$I_{shoot}$', meaning: { fr: 'Courant de court-circuit transversal', ar: 'تيار القصر العابر بين التغذية والأرضي', en: 'Cross-conduction short-circuit current' }, unit: '$\\text{mA}$ – $\\text{A}$' },
    ],
    examples: [
      {
        id: 'cmos-inverter',
        pageRef: 'Exp. 4A · Inverseur CMOS',
        title: { fr: 'Inverseur logique CMOS sans perte', ar: 'عاكس منطقي CMOS بلا استهلاك سكون', en: 'Lossless CMOS Logic Inverter' },
        summary: {
          fr: 'Basculez $V_{in}$ entre $0\\,\\text{V}$ et $5\\,\\text{V}$ : la consommation est nulle aux extrêmes, et une zone critique apparaît au milieu, vers $2{,}5\\,\\text{V}$.',
          ar: 'بدّل $V_{in}$ بين $0\\,\\text{V}$ و$5\\,\\text{V}$: الاستهلاك معدوم عند الطرفين، وتظهر منطقة حرجة في الوسط، حول $2.5\\,\\text{V}$.',
          en: 'Toggle $V_{in}$ between $0\\,\\text{V}$ and $5\\,\\text{V}$: consumption is zero at both extremes, and a critical zone appears in the middle, around $2.5\\,\\text{V}$.',
        },
        howItWorks: {
          fr: '### Le câblage\nLes grilles du P-MOS (en haut, sur $+5\\,\\text{V}$) et du N-MOS (en bas, à $0\\,\\text{V}$) reçoivent **la même tension** $V_{in}$. Leurs drains, reliés ensemble, fournissent la sortie $V_{out}$.\n\n### Les trois situations\n- **$V_{in} = 0\\,\\text{V}$** : seul le P-MOS conduit ($V_{GS} = -5\\,\\text{V}$). La sortie vaut $+5\\,\\text{V}$, sans aucune fuite vers la masse.\n- **$V_{in} = +5\\,\\text{V}$** : seul le N-MOS conduit. $V_{out}$ passe à $0\\,\\text{V}$, toujours avec $I_{statique} \\approx 0$.\n- **$V_{in} \\approx 2{,}5\\,\\text{V}$** : les deux canaux sont **entrouverts ensemble** et laissent passer un pic de courant transversal.',
          ar: '### التوصيل\nتتلقّى بوابتا P-MOS (في الأعلى، على $+5\\,\\text{V}$) وN-MOS (في الأسفل، عند $0\\,\\text{V}$) **الجهد نفسه** $V_{in}$. ويعطي مصرفاهما الموصولان معاً الخرج $V_{out}$.\n\n### الحالات الثلاث\n- **$V_{in} = 0\\,\\text{V}$**: يوصل P-MOS وحده ($V_{GS} = -5\\,\\text{V}$). الخرج $+5\\,\\text{V}$، دون تسرّب إلى الأرضي.\n- **$V_{in} = +5\\,\\text{V}$**: يوصل N-MOS وحده. ينزل $V_{out}$ إلى $0\\,\\text{V}$، دائماً مع $I_{static} \\approx 0$.\n- **$V_{in} \\approx 2.5\\,\\text{V}$**: تكون القناتان **مفتوحتين جزئياً معاً** وتمرّران ذروة تيار توصيل متقاطع.',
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
          ar: 'عطّل الزمن الميت ثم أعِد تفعيله عند منتصف المسار ($V_{in} = 2.5\\,\\text{V}$): تختفي الذروة المدمّرة فوراً.',
          en: 'Disable then re-enable dead-time at mid-swing ($V_{in} = 2.5\\,\\text{V}$): the destructive spike disappears immediately.',
        },
        howItWorks: {
          fr: '### Des grilles commandées séparément\nDans un **demi-pont de puissance**, on ne relie jamais les deux grilles au même fil : le circuit de commande pilote **séparément** le MOSFET du haut et celui du bas.\n\n### Le rôle du temps mort\nAu moment du basculement (vers $2{,}5\\,\\text{V}$), le temps mort **retarde l’ouverture** du second transistor de quelques centaines de nanosecondes. Le premier a ainsi le temps de vider sa grille et de se bloquer complètement : le court-circuit $+V \\rightarrow$ masse est supprimé.',
          ar: '### بوابات تُقاد كلٌّ على حدة\nفي **نصف جسر قدرة**، لا تُربط البوابتان أبداً بالسلك نفسه: تتحكّم دارة القيادة في الـ MOSFET العلوي والسفلي **كلٍّ على حدة**.\n\n### دور الزمن الميت\nعند لحظة التبديل (حول $2.5\\,\\text{V}$)، **يؤخّر** الزمن الميت تشغيل الترانزستور الثاني ببضع مئات من النانوثانية. فيجد الأول الوقت لتفريغ بوابته والانطفاء تماماً: ويُلغى القصر $+V \\rightarrow$ الأرضي.',
          en: '### Separately driven gates\nIn a **power half-bridge**, the two gates are never tied to the same wire: the driver circuit controls the top and bottom MOSFETs **separately**.\n\n### The role of dead-time\nAt the switching moment (around $2.5\\,\\text{V}$), the dead-time **delays the turn-on** of the second transistor by a few hundred nanoseconds. The first one thus has time to discharge its gate and turn fully off: the $+V \\rightarrow$ ground short circuit is eliminated.',
        },
        components: ['Half-Bridge', 'Driver Dead-Time', 'Shunt'],
      },
      {
        id: "sync-half-bridge",
        pageRef: "Exp. 4C · Demi-pont",
        title: { fr: "Demi-pont synchrone : régler le temps mort", ar: "نصف جسر متزامن: ضبط الزمن الميت", en: "Synchronous half bridge: tuning the dead time" },
        summary: { fr: "Remplacez la diode de roue libre par un second MOSFET, puis réglez le temps mort de $0$ à $1000\\,\\text{ns}$ : court-circuit à $0$, optimum vers $100$–$200\\,\\text{ns}$, diode interne qui chauffe au-delà.", ar: "استبدل ثنائي الدوران الحرّ بـ MOSFET ثانٍ، ثم اضبط الزمن الميت من $0$ إلى $1000\\,\\text{ns}$: قصر عند $0$، وأفضل قيمة نحو $100$–$200\\,\\text{ns}$، ثم يسخن الثنائي الداخلي بعدها.", en: "Replace the freewheeling diode with a second MOSFET, then sweep the dead time from $0$ to $1000\\,\\text{ns}$: a short at $0$, the sweet spot around $100$–$200\\,\\text{ns}$, a hot body diode beyond." },
        howItWorks: { fr: "1. **Deux commandes complémentaires.** Le microcontrôleur génère HIN et LIN, séparées par le temps mort ; le driver IR2181 les applique aux grilles (HO par bootstrap pour Q1, LO directement pour Q2).\n2. **Temps mort bien réglé ($200\\,\\text{ns}$).** La diode interne de Q2 ne conduit que $0{,}8\\,\\%$ du temps : $19\\,\\text{mW}$. Pertes totales $252\\,\\text{mW}$, rendement $98{,}6\\,\\%$.\n3. **Temps mort nul.** À chaque front, Q1 et Q2 conduisent ensemble pendant $\\approx 50\\,\\text{ns}$ : courant de crête $U/(2R_{DS(on)}) \\approx 270\\,\\text{A}$ et $3{,}3\\,\\text{W}$ de plus.\n4. **Sans Q2 (Schottky D2).** La diode chute $0{,}45\\,\\text{V}$ la moitié du temps : $675\\,\\text{mW}$ à elle seule, $810\\,\\text{mW}$ au total.", ar: "1. **أمران متكاملان.** يولّد المتحكّم الدقيق HIN وLIN مفصولين بالزمن الميت، ويطبّقهما المشغّل IR2181 على البوابتين (HO عبر bootstrap لـ Q1، وLO مباشرة لـ Q2).\n2. **زمن ميت مضبوط ($200\\,\\text{ns}$).** لا يوصل الثنائي الداخلي لـ Q2 إلا $0{,}8\\,\\%$ من الوقت: $19\\,\\text{mW}$. الضياع الكلي $252\\,\\text{mW}$ والمردود $98{,}6\\,\\%$.\n3. **زمن ميت معدوم.** عند كل جبهة يوصل Q1 وQ2 معاً نحو $50\\,\\text{ns}$: تيار ذروة $U/(2R_{DS(on)}) \\approx 270\\,\\text{A}$ و$3{,}3\\,\\text{W}$ إضافية.\n4. **دون Q2 (شوتكي D2).** يهبط على الثنائي $0{,}45\\,\\text{V}$ نصف الوقت: $675\\,\\text{mW}$ وحده، و$810\\,\\text{mW}$ إجمالاً.", en: "1. **Two complementary commands.** The microcontroller generates HIN and LIN, separated by the dead time; the IR2181 driver applies them to the gates (HO through a bootstrap for Q1, LO directly for Q2).\n2. **Well-tuned dead time ($200\\,\\text{ns}$).** Q2’s body diode conducts only $0.8\\,\\%$ of the time: $19\\,\\text{mW}$. Total losses $252\\,\\text{mW}$, efficiency $98.6\\,\\%$.\n3. **Zero dead time.** At every edge Q1 and Q2 conduct together for $\\approx 50\\,\\text{ns}$: peak current $U/(2R_{DS(on)}) \\approx 270\\,\\text{A}$ and $3.3\\,\\text{W}$ more.\n4. **Without Q2 (Schottky D2).** The diode drops $0.45\\,\\text{V}$ half the time: $675\\,\\text{mW}$ on its own, $810\\,\\text{mW}$ in total." },
        components: ["2×IRLZ44N", "IR2181", "MLI complémentaire (µC)", "L 47 µH", "SS54 (option)"],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans un inverseur CMOS alimenté en $+5\\,\\text{V}$, à quel moment la consommation atteint-elle un pic brutal ?',
        ar: 'في عاكس CMOS يتغذّى بـ $+5\\,\\text{V}$، متى يرتفع استهلاك التيار بحدّة؟',
        en: 'In a CMOS inverter supplied at $+5\\,\\text{V}$, when does the current draw spike sharply?',
      },
      options: [
        { fr: 'Quand $V_{in} = 0\\,\\text{V}$ (fixe)', ar: 'عندما $V_{in} = 0\\,\\text{V}$ (ثابت)', en: 'When $V_{in} = 0\\,\\text{V}$ (steady)' },
        { fr: 'Quand $V_{in} = +5\\,\\text{V}$ (fixe)', ar: 'عندما $V_{in} = +5\\,\\text{V}$ (ثابت)', en: 'When $V_{in} = +5\\,\\text{V}$ (steady)' },
        { fr: 'Pendant le passage par $V_{in} \\approx 2{,}5\\,\\text{V}$ (basculement)', ar: 'عند المرور بـ $V_{in} \\approx 2.5\\,\\text{V}$ (التبديل)', en: 'While passing through $V_{in} \\approx 2.5\\,\\text{V}$ (switching)' },
      ],
      correctIndex: 2,
      explanation: {
        fr: '**Réponse : pendant le basculement.**\n\n- Aux extrêmes ($0\\,\\text{V}$ et $5\\,\\text{V}$), l’un des deux MOSFET est **complètement bloqué** : aucun courant ne traverse la branche.\n- Au passage par le milieu ($V_{in} \\approx 2{,}5\\,\\text{V}$), le P-MOS et le N-MOS **conduisent ensemble**.\n\nC’est précisément pour cette raison qu’un processeur **chauffe davantage** lorsqu’on augmente sa fréquence : il bascule plus souvent !',
        ar: '**الجواب: أثناء التبديل.**\n\n- عند الطرفين ($0\\,\\text{V}$ و$5\\,\\text{V}$)، يكون أحد الترانزستورين **مقطوعاً تماماً**: لا يمرّ أي تيار في الذراع.\n- عند المرور بالوسط ($V_{in} \\approx 2.5\\,\\text{V}$)، **يوصل** P-MOS وN-MOS **معاً**.\n\nولهذا بالتحديد **يسخن** المعالج أكثر عند رفع تردد ساعته: فهو يبدّل أكثر!',
        en: '**Answer: during switching.**\n\n- At the extremes ($0\\,\\text{V}$ and $5\\,\\text{V}$), one of the two MOSFETs is **fully off**: no current flows through the leg.\n- Passing through the middle ($V_{in} \\approx 2.5\\,\\text{V}$), the P-MOS and the N-MOS **conduct together**.\n\nThis is precisely why a processor **runs hotter** when its clock frequency is raised: it switches more often!',
      },
    },
    teacherNote: {
      fr: '**Lien avec l’informatique.** Des milliards de paires P-MOS + N-MOS basculent chaque seconde dans un processeur. Des transitions plus rapides **réduisent le temps passé** dans cette zone de court-circuit.',
      ar: '**صلة بالحوسبة.** تتبدّل مليارات الأزواج P-MOS + N-MOS كل ثانية داخل المعالج. والانتقالات الأسرع **تقلّل الوقت المقضي** في منطقة القصر هذه.',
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
      ar: 'عند التردد العالي، يتطلّب شحن $C_{iss}$ وتفريغه **أمبيرات عابرة حقيقية**',
      en: 'At high frequency, charging and discharging $C_{iss}$ takes **real transient amps**',
    },
    analogyTitle: {
      fr: 'Analogie : gonfler vite une chambre à air (t = R_G × C_iss)',
      ar: 'التشبيه: نفخ حجرة هوائية بسرعة (t = R_G × C_iss)',
      en: 'Analogy: Quickly Inflating an Inner Tube (t = R_G × C_iss)',
    },
    analogyText: {
      fr: 'Au repos, la « poche » de grille ne consomme rien. Mais pour ouvrir et fermer la vanne **25 000 fois par seconde** ($25\\,\\text{kHz}$), il faut la **remplir puis la vider à chaque cycle** !\n\nUn tuyau trop étroit ($R_G = 1\\,\\text{k}\\Omega$) freine la manœuvre : la vanne reste longtemps entrouverte et **chauffe fortement**.',
      ar: 'في السكون، لا تستهلك «جيبة» البوابة شيئاً. لكن لفتح الصمّام وإغلاقه **25,000 مرة في الثانية** ($25\\,\\text{kHz}$)، يجب **ملؤها وتفريغها في كل دورة**!\n\nالأنبوب الضيّق جداً ($R_G = 1\\,\\text{k}\\Omega$) يبطئ العملية: يبقى الصمّام طويلاً نصف مفتوح و**يسخن بشدة**.',
      en: 'At rest, the gate “pocket” consumes nothing. But to open and close the valve **25,000 times a second** ($25\\,\\text{kHz}$), it must be **filled and emptied on every cycle**!\n\nA pipe that is too narrow ($R_G = 1\\,\\text{k}\\Omega$) slows the operation: the valve spends a long time half-open and **heats up badly**.',
    },
    theory: [
      {
        fr: "### Une idée reçue\nOn entend souvent qu’« un MOSFET ne consomme rien sur sa grille ». **Ce n’est vrai qu’en continu !** À chaque basculement MLI (PWM), le circuit de commande doit fournir un **pic de courant** pour charger $C_{iss}$ et franchir le **plateau Miller** $Q_{gd}$ :\n$$I_{pic} = \\dfrac{V_{drv}}{R_G}$$\n\n[Exemple : $V_{drv} = 12\\,\\text{V}$, $R_G = 10\\,\\Omega$ : pic de $1{,}2\\,\\text{A}$. Avec $Q_g = 70\\,\\text{nC}$ à $50\\,\\text{kHz}$, le courant moyen n’est que $Q_g \\cdot f = 3{,}5\\,\\text{mA}$.]\n\n[À retenir : courant moyen faible, mais des pics d’ampères à chaque commutation.]",
        ar: "### اعتقاد شائع خاطئ\nيُقال كثيراً إن «الـ MOSFET لا يستهلك شيئاً على بوابته». **هذا صحيح في التيار المستمر فقط!** في كل انتقال PWM، يجب على دارة القيادة أن تقدّم **ذروة تيار** لشحن $C_{iss}$ وتجاوز **هضبة ميلر** $Q_{gd}$:\n$$I_{pk} = \\dfrac{V_{drv}}{R_G}$$\n\n[مثال : $V_{drv} = 12\\,\\text{V}$ و$R_G = 10\\,\\Omega$: ذروة $1{,}2\\,\\text{A}$. ومع $Q_g = 70\\,\\text{nC}$ عند $50\\,\\text{kHz}$ لا يتجاوز التيار المتوسّط $Q_g \\cdot f = 3{,}5\\,\\text{mA}$.]\n\n[للتذكّر : تيار متوسّط ضعيف، لكن ذروات بالأمبير عند كل تبديل.]",
        en: "### A common misconception\nPeople often say that “a MOSFET draws nothing at its gate”. **That is only true at DC!** On every PWM transition, the driver must supply a **current spike** to charge $C_{iss}$ and get through the **Miller plateau** $Q_{gd}$:\n$$I_{pk} = \\dfrac{V_{drv}}{R_G}$$\n\n[Example : $V_{drv} = 12\\,\\text{V}$, $R_G = 10\\,\\Omega$: a $1.2\\,\\text{A}$ peak. With $Q_g = 70\\,\\text{nC}$ at $50\\,\\text{kHz}$, the average current is only $Q_g \\cdot f = 3.5\\,\\text{mA}$.]\n\n[Key point : low average current, but amp-level peaks at every switching edge.]",
      },
      {
        fr: "### Le choix de $R_G$\n- **$R_G = 10$ à $47\\,\\Omega$** avec un circuit de commande adapté : le transistor bascule en environ $50\\,\\text{ns}$ et chauffe très peu.\n- **$R_G = 1\\,\\text{k}\\Omega$ à $50\\,\\text{kHz}$** : les fronts deviennent mous et la température s’envole.\n\n[Exemple : $Q_{gd} = 20\\,\\text{nC}$, plateau à $5\\,\\text{V}$, commande $12\\,\\text{V}$ : avec $22\\,\\Omega$, $0{,}32\\,\\text{A}$ et $\\approx 60\\,\\text{ns}$ ; avec $1\\,\\text{k}\\Omega$, $7\\,\\text{mA}$ et $\\approx 3\\,\\mu\\text{s}$, soit $15\\,\\%$ de la période à $50\\,\\text{kHz}$ par front.]\n\n[À retenir : durée du basculement ≈ $Q_{gd} / I_G$ : $R_G$ faible = commutation rapide et froide.]",
        ar: "### اختيار $R_G$\n- **$R_G = 10$ إلى $47\\,\\Omega$** مع دارة قيادة مناسبة: يبدّل الترانزستور في نحو $50\\,\\text{ns}$ ولا يكاد يسخن.\n- **$R_G = 1\\,\\text{k}\\Omega$ عند $50\\,\\text{kHz}$**: تصبح الحواف بطيئة وترتفع الحرارة بشدة.\n\n[مثال : $Q_{gd} = 20\\,\\text{nC}$ وهضبة عند $5\\,\\text{V}$ وقيادة $12\\,\\text{V}$: مع $22\\,\\Omega$ تيار $0{,}32\\,\\text{A}$ ونحو $60\\,\\text{ns}$؛ ومع $1\\,\\text{k}\\Omega$ تيار $7\\,\\text{mA}$ ونحو $3\\,\\mu\\text{s}$، أي $15\\,\\%$ من الدور عند $50\\,\\text{kHz}$ لكل جبهة.]\n\n[للتذكّر : مدّة التبديل ≈ $Q_{gd} / I_G$: $R_G$ صغيرة = تبديل سريع وبارد.]",
        en: "### Choosing $R_G$\n- **$R_G = 10$ to $47\\,\\Omega$** with a suitable driver: the transistor switches in about $50\\,\\text{ns}$ and barely warms up.\n- **$R_G = 1\\,\\text{k}\\Omega$ at $50\\,\\text{kHz}$**: edges become sluggish and the temperature soars.\n\n[Example : $Q_{gd} = 20\\,\\text{nC}$, plateau at $5\\,\\text{V}$, $12\\,\\text{V}$ drive: with $22\\,\\Omega$, $0.32\\,\\text{A}$ and $\\approx 60\\,\\text{ns}$; with $1\\,\\text{k}\\Omega$, $7\\,\\text{mA}$ and $\\approx 3\\,\\mu\\text{s}$, i.e. $15\\,\\%$ of the period at $50\\,\\text{kHz}$ per edge.]\n\n[Key point : switching time ≈ $Q_{gd} / I_G$: small $R_G$ = fast, cool switching.]",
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
          ar: 'زِد $R_G$ من $10\\,\\Omega$ إلى $1\\,\\text{k}\\Omega$: يتقوّس شكل موجة $V_{GS}$ وتنفجر خسائر التبديل.',
          en: 'Increase $R_G$ from $10\\,\\Omega$ to $1\\,\\text{k}\\Omega$: the $V_{GS}$ waveform rounds off and switching losses explode.',
        },
        howItWorks: {
          fr: '1. **Un filtre RC.** La résistance série $R_G$ forme un filtre RC avec la capacité de grille $C_{iss}$.\n2. **Courant limité.** À chaque front MLI, le circuit de commande $10\\,\\text{V}$ charge ou décharge cette capacité avec un courant maximal $I_{pic} = \\dfrac{10\\,\\text{V}}{R_G}$.\n3. **Le plateau Miller.** Vers $4$ à $5\\,\\text{V}$, $V_{GS}$ marque un palier : le courant de grille sert alors surtout à faire **basculer $V_{DS}$**.\n4. **Conséquence.** Si $R_G$ est grande ($1\\,\\text{k}\\Omega$), ce passage s’étire et le MOSFET chauffe à chaque cycle.\n\n[Note pédagogique : pendant le plateau Miller, $V_{GS}$ cesse de monter car le courant de grille est entièrement absorbé par la capacité grille-drain $C_{gd}$, qui doit se décharger au fur et à mesure que $V_{DS}$ chute.]',
          ar: '1. **مرشّح RC.** تشكّل المقاومة التسلسلية $R_G$ مع سعة البوابة $C_{iss}$ مرشّح RC.\n2. **تيار محدود.** عند كل حافة PWM، تشحن دارة القيادة $10\\,\\text{V}$ هذه السعة أو تفرغها بتيار ذروة $I_{pk} = \\dfrac{10\\,\\text{V}}{R_G}$.\n3. **هضبة ميلر.** حول $4$ إلى $5\\,\\text{V}$، يستوي $V_{GS}$: يُستعمل تيار البوابة عندئذ أساساً **لتأرجح $V_{DS}$**.\n4. **النتيجة.** إذا كانت $R_G$ كبيرة ($1\\,\\text{k}\\Omega$)، تطول هذه المرحلة ويسخن الـ MOSFET في كل دورة.\n\n[ملاحظة تربوية : أثناء هضبة ميلر يتوقّف $V_{GS}$ عن الارتفاع لأن تيار البوابة يمتصّه بالكامل المكثف بوابة-مصرف $C_{gd}$، الذي يجب أن يتفرّغ مع انخفاض $V_{DS}$.]',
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
          ar: 'اضبط نسبة التشغيل ($10$ إلى $100\\,\\%$) وتردد PWM للتحكّم في محرك $12\\,\\text{V}$ دون تسخين.',
          en: 'Set the duty cycle ($10$ to $100\\,\\%$) and the PWM frequency to control a $12\\,\\text{V}$ motor without heating.',
        },
        howItWorks: {
          fr: '### Deux états seulement\nÀ $25\\,\\text{kHz}$ (fréquence inaudible), le MOSFET alterne rapidement entre :\n\n- **bloqué** : aucune perte ;\n- **complètement ouvert** : $V_{DS} \\approx 0\\,\\text{V}$.\n\n### Le rôle du moteur et de la diode\n- Le moteur reçoit une **tension moyenne** $D \\times 12\\,\\text{V}$ ; sa bobine lisse naturellement le courant.\n- Quand le MOSFET se bloque, la **diode Schottky** placée aux bornes du moteur offre un chemin de retour au courant inductif et protège le drain des surtensions.',
          ar: '### حالتان فقط\nعند $25\\,\\text{kHz}$ (غير مسموع)، يتناوب الـ MOSFET بسرعة بين:\n\n- **القطع**: لا خسارة؛\n- **التوصيل الكامل**: $V_{DS} \\approx 0\\,\\text{V}$.\n\n### دور المحرك والدايود\n- يتلقّى المحرك **جهداً متوسطاً** $D \\times 12\\,\\text{V}$؛ ويقوم ملفه طبيعياً بتنعيم التيار.\n- عند انطفاء الـ MOSFET، يمنح **دايود شوتكي** الموصول على المحرك التيارَ الحثي مساراً للعودة ويحمي المصرف من فرط الجهد.',
          en: '### Only two states\nAt $25\\,\\text{kHz}$ (inaudible), the MOSFET alternates quickly between:\n\n- **off**: no loss;\n- **fully on**: $V_{DS} \\approx 0\\,\\text{V}$.\n\n### The role of the motor and the diode\n- The motor receives an **average voltage** $D \\times 12\\,\\text{V}$; its winding naturally smooths the current.\n- When the MOSFET turns off, the **Schottky diode** across the motor gives the inductive current a return path and protects the drain from overvoltage.',
        },
        components: ['IRLZ44N', 'Moteur 12V', 'Diode Schottky'],
      },
    ],
    prediction: {
      question: {
        fr: 'Vous pilotez un gros MOSFET à $80\\,\\text{kHz}$ avec une résistance de grille trop élevée ($R_G = 1\\,\\text{k}\\Omega$). Que constatez-vous ?',
        ar: 'تقود MOSFET كبيراً عند $80\\,\\text{kHz}$ بمقاومة بوابة مرتفعة جداً ($R_G = 1\\,\\text{k}\\Omega$). ماذا تلاحظ؟',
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
        ar: '**الجواب: يسخن الـ MOSFET في منطقته الخطية.**\n\n- عند $80\\,\\text{kHz}$، لا تدوم الدورة إلا $12.5\\,\\mu\\text{s}$.\n- مع $R_G = 1\\,\\text{k}\\Omega$ و$C_{iss} = 2\\,\\text{nF}$: $\\tau = R_G \\times C_{iss} \\approx 2\\,\\mu\\text{s}$.\n- يقضي الـ MOSFET إذن جزءاً كبيراً من كل دورة **نصف مفتوح**، مع تيار وجهد في آنٍ واحد: فيسخن بشدة.',
        en: '**Answer: the MOSFET heats up in its linear region.**\n\n- At $80\\,\\text{kHz}$, one period lasts only $12.5\\,\\mu\\text{s}$.\n- With $R_G = 1\\,\\text{k}\\Omega$ and $C_{iss} = 2\\,\\text{nF}$: $\\tau = R_G \\times C_{iss} \\approx 2\\,\\mu\\text{s}$.\n- The MOSFET therefore spends a large part of each cycle **half-open**, with current and voltage at the same time: it heats up badly.',
      },
    },
    teacherNote: {
      fr: '**Vrai rôle de $R_G$ ($10$ à $47\\,\\Omega$)** : non pas ralentir la MLI, mais **empêcher les pistes du circuit d’osciller** (phénomène de *ringing*) lors des commutations rapides.',
      ar: '**الدور الحقيقي لـ $R_G$ ($10$ إلى $47\\,\\Omega$)**: ليس إبطاء الـ PWM، بل **منع مسارات الدارة من التذبذب** (*ringing*) أثناء التبديل السريع.',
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
      ar: 'لماذا يحتوي كل MOSFET على **دايود طفيلي**، وكيف نروّض ذروة $-L \\cdot \\dfrac{dI}{dt}$',
      en: 'Why every MOSFET contains a **parasitic diode**, and how to tame the $-L \\cdot \\dfrac{dI}{dt}$ spike',
    },
    analogyTitle: {
      fr: 'Analogie : coup de bélier hydraulique et clapet de décharge',
      ar: 'التشبيه: مطرقة الماء وصمّام التنفيس',
      en: 'Analogy: Water Hammer & Relief Valve',
    },
    analogyText: {
      fr: 'Une bobine ou un moteur possède de l’**inertie**, comme l’eau lancée à grande vitesse dans un long tuyau.\n\n- Si le MOSFET coupe le courant en quelques nanosecondes, la « pression » explose : c’est un **coup de bélier** qui dépasse $80\\,\\text{V}$ !\n- La **diode de roue libre** offre alors un chemin de décharge en douceur pour évacuer cette énergie sans danger.',
      ar: 'للملف أو المحرك **عطالة**، كالماء المندفع في أنبوب طويل.\n\n- إذا قطع الـ MOSFET التيار في بضع نانوثوانٍ، ينفجر «الضغط»: **مطرقة مائية** تتجاوز $80\\,\\text{V}$!\n- يوفّر عندئذ **دايود الحماية (العجلة الحرة)** مسار تفريغ لطيفاً لتصريف هذه الطاقة بأمان.',
      en: 'A coil or motor has **inertia**, like water rushing through a long pipe.\n\n- If the MOSFET cuts the current in a few nanoseconds, the “pressure” explodes: a **water hammer** exceeding $80\\,\\text{V}$!\n- The **freewheeling diode** then provides a gentle discharge path to dump this energy safely.',
    },
    theory: [
      {
        fr: "### La diode interne (body diode)\nPar construction, dans un N-MOS, le silicium du **substrat (body) est relié à la source**. Tout MOSFET de puissance contient donc une véritable **diode entre la source (anode) et le drain (cathode)** : c’est la **diode interne**, ou *body diode*.\n\n[Exemple : monté à l’envers (drain et source permutés), le N-MOS laisse passer le courant par sa diode interne, même grille à $0\\,\\text{V}$.]\n\n[À retenir : un MOSFET ne bloque que dans un seul sens.]",
        ar: "### الدايود الداخلي\nبحكم البنية، في N-MOS يكون **جسم السيليكون موصولاً بالمنبع**. يحتوي كل MOSFET قدرة إذن على **دايود حقيقي بين المنبع (المصعد) والمصرف (المهبط)**: هو **الدايود الداخلي** (Body Diode).\n\n[مثال : إذا رُكّب N-MOS بالمقلوب (المصرف والمنبع متبادلان) يمرّ التيار عبر دايوده الداخلي حتى والبوابة عند $0\\,\\text{V}$.]\n\n[للتذكّر : الـ MOSFET لا يحجب إلا في اتجاه واحد.]",
        en: "### The body diode\nBy construction, in an N-MOS the silicon **body is tied to the source**. Every power MOSFET therefore contains a real **diode between source (anode) and drain (cathode)**: the **body diode**.\n\n[Example : fitted backwards (drain and source swapped), the N-MOS passes current through its body diode, even with the gate at $0\\,\\text{V}$.]\n\n[Key point : a MOSFET only blocks in one direction.]",
      },
      {
        fr: "### La diode de roue libre\nPour commander une bobine (relais, électrovanne, moteur), on place **toujours** une **diode de roue libre** en parallèle. Elle absorbe le pic de coupure\n$$V = -L \\times \\dfrac{dI}{dt}$$\navant qu’il n’atteigne la **tension d’avalanche** $V_{(BR)DSS}$ du MOSFET.\n\n[Exemple : relais de $100\\,\\text{mH}$ à $100\\,\\text{mA}$ coupé en $1\\,\\mu\\text{s}$ : $10\\,\\text{kV}$ en théorie ; la diode ramène ce pic à $V_{CC} + 0{,}7\\,\\text{V}$.]\n\n[À retenir : toute bobine commutée = une diode de roue libre à ses bornes.]",
        ar: "### دايود العجلة الحرة\nعند قيادة ملف (مرحّل، صمّام كهرومغناطيسي، محرك)، ضع **دائماً** **دايود عجلة حرة** على التوازي. فهو يمتصّ ذروة الإطفاء\n$$V = -L \\times \\dfrac{dI}{dt}$$\nقبل أن تبلغ **جهد الانهيار** $V_{(BR)DSS}$ للـ MOSFET.\n\n[مثال : مرحّل $100\\,\\text{mH}$ بتيار $100\\,\\text{mA}$ يُقطع في $1\\,\\mu\\text{s}$: $10\\,\\text{kV}$ نظرياً؛ والدايود يحدّ الذروة عند $V_{CC} + 0{,}7\\,\\text{V}$.]\n\n[للتذكّر : كل وشيعة مُبدَّلة = دايود عجلة حرّة بين طرفيها.]",
        en: "### The freewheeling diode\nWhen driving a coil (relay, solenoid valve, motor), **always** place a **freewheeling diode** in parallel. It absorbs the turn-off spike\n$$V = -L \\times \\dfrac{dI}{dt}$$\nbefore it reaches the MOSFET’s **avalanche voltage** $V_{(BR)DSS}$.\n\n[Example : a $100\\,\\text{mH}$ relay at $100\\,\\text{mA}$ cut in $1\\,\\mu\\text{s}$: $10\\,\\text{kV}$ in theory; the diode clamps that spike to $V_{CC} + 0.7\\,\\text{V}$.]\n\n[Key point : every switched coil = a freewheeling diode across it.]",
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
          ar: 'انزع دايود العجلة الحرة 1N5819: عند انطفاء الـ MOSFET تتجاوز ذروة المصرف $90\\,\\text{V}$.',
          en: 'Remove the 1N5819 freewheeling diode: when the MOSFET turns off, the drain spike exceeds $90\\,\\text{V}$.',
        },
        howItWorks: {
          fr: '1. **MOSFET passant.** Le courant traverse la bobine vers la masse : la bobine accumule de l’**énergie magnétique**.\n2. **Coupure.** Dès que la grille retombe à $0\\,\\text{V}$, la bobine s’oppose à l’arrêt du courant et **inverse sa tension** ($V = -L \\cdot \\dfrac{dI}{dt}$) : le drain monte bien au-dessus de $+12\\,\\text{V}$.\n3. **Avec la diode 1N5819** aux bornes de la bobine : elle conduit dès $+12{,}4\\,\\text{V}$ et fait circuler le courant en boucle, en douceur.\n4. **Sans diode** : le pic dépasse $90\\,\\text{V}$ et force le MOSFET en **avalanche**.\n\n[Note pédagogique : $12{,}4\\,\\text{V} = 12\\,\\text{V} + 0{,}4\\,\\text{V}$, la faible tension de seuil d’une diode Schottky comme la 1N5819.]',
          ar: '1. **الـ MOSFET في التوصيل.** يمرّ التيار عبر الملف إلى الأرضي: يخزّن الملف **طاقة مغناطيسية**.\n2. **الإطفاء.** بمجرد انخفاض البوابة إلى $0\\,\\text{V}$، يقاوم الملف الانقطاع و**يعكس جهده** ($V = -L \\cdot \\dfrac{dI}{dt}$): يقفز المصرف إلى ما فوق $+12\\,\\text{V}$ بكثير.\n3. **مع الدايود 1N5819** على الملف: يوصل ابتداءً من $+12.4\\,\\text{V}$ ويُدير التيار في حلقة، بلطف.\n4. **بدون الدايود**: تتجاوز الذروة $90\\,\\text{V}$ وتدفع الـ MOSFET إلى **الانهيار** (avalanche).\n\n[ملاحظة تربوية : $12.4\\,\\text{V} = 12\\,\\text{V} + 0.4\\,\\text{V}$، أي الجهد الأمامي المنخفض لدايود شوتكي مثل 1N5819.]',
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
          ar: 'حتى مع $V_{GS} = 0\\,\\text{V}$ (البوابة مطفأة!)، طبّق جهداً موجباً على المنبع (أو بادِل المصرف والمنبع): يوصل الدايود الداخلي، بهبوط نحو $0.7\\,\\text{V}$.',
          en: 'Even with $V_{GS} = 0\\,\\text{V}$ (gate off!), apply a positive voltage to the source (or swap drain and source): the body diode conducts, with about $0.7\\,\\text{V}$ of drop.',
        },
        howItWorks: {
          fr: '### Une jonction PN cachée\nÀ l’intérieur, le substrat d’un N-MOS est relié à sa broche source. Cela forme une **jonction PN** (anode en S, cathode en D) **en parallèle du canal**.\n\n### Conséquence\nSi la source devient plus positive que le drain d’environ $0{,}7\\,\\text{V}$, cette diode interne conduit de S vers D, **même avec $V_{GS} = 0\\,\\text{V}$** ! Un MOSFET seul ne bloque donc le courant que **dans un seul sens**.',
          ar: '### وصلة PN مخفيّة\nداخلياً، يُربط جسم N-MOS بطرف منبعه. يشكّل ذلك **وصلة PN** (المصعد عند S، والمهبط عند D) **على التوازي مع القناة**.\n\n### النتيجة\nإذا أصبح المنبع أعلى جهداً من المصرف بنحو $0.7\\,\\text{V}$، يوصل هذا الدايود الداخلي من S إلى D، **حتى مع $V_{GS} = 0\\,\\text{V}$**! فالـ MOSFET الواحد يحجب التيار **في اتجاه واحد فقط**.',
          en: '### A hidden PN junction\nInternally, an N-MOS body is tied to its source pin. This forms a **PN junction** (anode at S, cathode at D) **in parallel with the channel**.\n\n### Consequence\nIf the source becomes more positive than the drain by about $0.7\\,\\text{V}$, this body diode conducts from S to D, **even with $V_{GS} = 0\\,\\text{V}$**! A single MOSFET therefore blocks current **in one direction only**.',
        },
        components: ['IRF540N', 'Charge R', 'Test Inverse'],
      },
    ],
    prediction: {
      question: {
        fr: 'Vous essayez de couper un courant continu circulant de la source vers le drain en imposant $V_{GS} = 0\\,\\text{V}$ sur un MOSFET seul. Pourquoi le courant passe-t-il quand même ?',
        ar: 'تحاول حجب تيار مستمر يسري من المنبع إلى المصرف بضبط $V_{GS} = 0\\,\\text{V}$ على MOSFET واحد. لماذا يستمرّ التيار في المرور؟',
        en: 'You try to block a DC current flowing from source to drain by setting $V_{GS} = 0\\,\\text{V}$ on a single MOSFET. Why does current still flow?',
      },
      options: [
        { fr: 'Parce que $V_{GS} = 0\\,\\text{V}$ ouvre le canal N', ar: 'لأن $V_{GS} = 0\\,\\text{V}$ يفتح القناة N', en: 'Because $V_{GS} = 0\\,\\text{V}$ opens the N-channel' },
        { fr: 'Parce que la diode interne conduit de S vers D', ar: 'لأن الدايود الداخلي (Body Diode) يمرر التيار في اتجاه S → D', en: 'Because the body diode conducts from S to D' },
        { fr: 'Parce que la grille fuit vers le drain', ar: 'لأن البوابة تسرّب للمصرف', en: 'Because the gate leaks to the drain' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : la diode interne conduit de S vers D.** Elle est toujours présente dans un MOSFET à 3 broches et conduit comme une diode classique, même lorsque la grille est à $0\\,\\text{V}$.\n\nPour bloquer **dans les deux sens** (dans un système de gestion de batterie, ou BMS, par exemple), on monte **deux MOSFET tête-bêche**.',
        ar: '**الجواب: يوصل الدايود الداخلي من S إلى D.** وهو موجود دائماً في MOSFET ثلاثي الأطراف، ويوصل كدايود عادي، حتى مع البوابة عند $0\\,\\text{V}$.\n\nولحجب التيار **في الاتجاهين** (في نظام إدارة البطارية BMS مثلاً)، **يُركَّب ترانزستورا MOSFET ظهراً لظهر**.',
        en: '**Answer: the body diode conducts from S to D.** It is always present in a 3-pin MOSFET and conducts like an ordinary diode, even with the gate at $0\\,\\text{V}$.\n\nTo block **in both directions** (in a battery management system, or BMS, for example), **two MOSFETs are mounted back-to-back**.',
      },
    },
    teacherNote: {
      fr: '**Astuce.** Dans les convertisseurs modernes et les ponts en H, on exploite cette diode interne comme **roue libre naturelle** pendant le temps mort, avant de rendre le canal à nouveau passant !',
      ar: '**حيلة.** في المحوّلات الحديثة وجسور H، يُستعمل هذا الدايود الداخلي **مساراً طبيعياً للعجلة الحرة** خلال الزمن الميت، قبل إعادة تشغيل القناة!',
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
      ar: 'خزّن الطاقة في ملف، ثم **أضِفها** إلى طاقة البطارية عبر دايود شوتكي',
      en: 'Store energy in a coil, then **add** it to the battery’s through a Schottky diode',
    },
    analogyTitle: {
      fr: 'Analogie : l’élan du bélier hydraulique pour hisser l’eau plus haut',
      ar: 'التشبيه: اندفاع المطرقة المائية لرفع الماء إلى مستوى أعلى',
      en: 'Analogy: The Hydraulic Ram’s Momentum Lifts Water Higher',
    },
    analogyText: {
      fr: '1. **MOSFET fermé** (fraction $D$ de la période) : le courant prend de l’**élan** dans la bobine $L$, vers la masse.\n2. **MOSFET ouvert** (fraction $1 - D$) : l’élan de la bobine force le passage à travers la diode Schottky et **s’ajoute à $V_{in}$**.\n\nLe condensateur de sortie monte alors à $12\\,\\text{V}$, voire $20\\,\\text{V}$ !',
      ar: '1. **الـ MOSFET مغلق** (الجزء $D$ من الدورة): يكتسب التيار **اندفاعاً** في الملف $L$ نحو الأرضي.\n2. **الـ MOSFET مفتوح** (الجزء $1 - D$): يشقّ اندفاع الملف طريقه عبر دايود شوتكي و**يُضاف إلى $V_{in}$**.\n\nفيرتفع مكثف الخرج إلى $12\\,\\text{V}$، بل إلى $20\\,\\text{V}$!',
      en: '1. **MOSFET closed** (fraction $D$ of the period): current builds up **momentum** in the coil $L$, toward ground.\n2. **MOSFET open** (fraction $1 - D$): the coil’s momentum forces its way through the Schottky diode and **adds to $V_{in}$**.\n\nThe output capacitor then climbs to $12\\,\\text{V}$, or even $20\\,\\text{V}$!',
    },
    theory: [
      {
        fr: "### Le cousin moderne du Joule Thief\nVoici le cousin moderne, à **haut rendement** ($> 90\\,\\%$), du « Voleur de Joule » étudié dans la filière BJT. Il comprend :\n\n- une bobine $L$ ;\n- un MOSFET à faible $R_{DS(on)}$ ;\n- une diode Schottky rapide ;\n- un condensateur de sortie.\n\n[Exemple : sous $1\\,\\text{A}$, une Schottky ($\\approx 0{,}4\\,\\text{V}$) perd $0{,}4\\,\\text{W}$, une 1N4001 ($\\approx 0{,}9\\,\\text{V}$, et trop lente) près de $1\\,\\text{W}$.]\n\n[À retenir : boost : la bobine stocke, puis relâche au-dessus de $V_{in}$.]",
        ar: "### القريب الحديث لـ Joule Thief\nهذا هو القريب الحديث **عالي الكفاءة** ($> 90\\,\\%$) لدارة «Joule Thief» من مسار BJT. يتكوّن من:\n\n- ملف $L$؛\n- MOSFET بـ $R_{DS(on)}$ منخفضة؛\n- دايود شوتكي سريع؛\n- مكثف خرج.\n\n[مثال : تحت $1\\,\\text{A}$ يضيع في دايود شوتكي ($\\approx 0{,}4\\,\\text{V}$) نحو $0{,}4\\,\\text{W}$، وفي 1N4001 ($\\approx 0{,}9\\,\\text{V}$ وبطيء جداً) قرابة $1\\,\\text{W}$.]\n\n[للتذكّر : الرافع: الوشيعة تخزّن ثم تُفرغ فوق $V_{in}$.]",
        en: "### The modern cousin of the Joule Thief\nHere is the **high-efficiency** ($> 90\\,\\%$) modern cousin of the “Joule Thief” from the BJT track. It consists of:\n\n- a coil $L$;\n- a low-$R_{DS(on)}$ MOSFET;\n- a fast Schottky diode;\n- an output capacitor.\n\n[Example : at $1\\,\\text{A}$, a Schottky ($\\approx 0.4\\,\\text{V}$) loses $0.4\\,\\text{W}$, a 1N4001 ($\\approx 0.9\\,\\text{V}$, and too slow) nearly $1\\,\\text{W}$.]\n\n[Key point : boost: the coil stores energy, then releases it above $V_{in}$.]",
      },
      {
        fr: "### La loi du boost\nEn conduction continue idéale, le rapport cyclique $D$ (de $0$ à $80\\,\\%$) fixe la tension de sortie :\n$$V_{out} = \\dfrac{V_{in}}{1 - D}$$\nExemple : avec $V_{in} = 5\\,\\text{V}$ et $D = 60\\,\\%$, on obtient $V_{out} = \\dfrac{5}{1 - 0{,}6} = 12{,}5\\,\\text{V}$ !\n\n[Note pédagogique : cette loi traduit l’équilibre de la bobine sur une période. Pendant $D \\cdot T$, elle reçoit $V_{in}$ ; pendant $(1-D) \\cdot T$, elle subit $V_{in} - V_{out}$. Sa tension moyenne étant nulle en régime établi : $V_{in} \\cdot D = (V_{out} - V_{in})(1 - D)$, d’où $V_{out} = \\dfrac{V_{in}}{1 - D}$.]\n\n[Exemple : batterie Li-ion $3{,}7\\,\\text{V}$ → $5\\,\\text{V}$ : $D = 1 - 3{,}7/5 = 26\\,\\%$. Pour $1\\,\\text{A}$ en sortie à $90\\,\\%$ de rendement, la batterie fournit $\\approx 1{,}5\\,\\text{A}$.]\n\n[À retenir : le boost élève la tension, mais le courant d’entrée grimpe d’autant.]",
        ar: "### قانون الرفع\nفي التوصيل المستمر المثالي، تحدّد نسبة التشغيل $D$ ($0$ إلى $80\\,\\%$) جهد الخرج:\n$$V_{out} = \\dfrac{V_{in}}{1 - D}$$\nمثال: مع $V_{in} = 5\\,\\text{V}$ و$D = 60\\,\\%$، تحصل على $V_{out} = \\dfrac{5}{1 - 0.6} = 12.5\\,\\text{V}$!\n\n[ملاحظة تربوية : يعبّر هذا القانون عن توازن الملف خلال دورة. خلال $D \\cdot T$ يرى $V_{in}$؛ وخلال $(1-D) \\cdot T$ يرى $V_{in} - V_{out}$. وبما أن متوسط جهده معدوم في النظام الدائم: $V_{in} \\cdot D = (V_{out} - V_{in})(1 - D)$، ومنه $V_{out} = \\dfrac{V_{in}}{1 - D}$.]\n\n[مثال : بطارية ليثيوم $3{,}7\\,\\text{V}$ ← $5\\,\\text{V}$: $D = 1 - 3{,}7/5 = 26\\,\\%$. ولـ $1\\,\\text{A}$ في الخرج بمردود $90\\,\\%$ تعطي البطارية نحو $1{,}5\\,\\text{A}$.]\n\n[للتذكّر : الرافع يرفع الجهد، لكن تيار المدخل يرتفع بالقدر نفسه.]",
        en: "### The boost law\nIn ideal continuous conduction, the duty cycle $D$ ($0$ to $80\\,\\%$) sets the output voltage:\n$$V_{out} = \\dfrac{V_{in}}{1 - D}$$\nExample: with $V_{in} = 5\\,\\text{V}$ and $D = 60\\,\\%$, you get $V_{out} = \\dfrac{5}{1 - 0.6} = 12.5\\,\\text{V}$!\n\n[Teaching note: this law expresses the coil’s balance over one period. During $D \\cdot T$ it sees $V_{in}$; during $(1-D) \\cdot T$ it sees $V_{in} - V_{out}$. Since its average voltage is zero in steady state: $V_{in} \\cdot D = (V_{out} - V_{in})(1 - D)$, hence $V_{out} = \\dfrac{V_{in}}{1 - D}$.]\n\n[Example : a $3.7\\,\\text{V}$ Li-ion cell → $5\\,\\text{V}$: $D = 1 - 3.7/5 = 26\\,\\%$. For $1\\,\\text{A}$ out at $90\\,\\%$ efficiency, the battery supplies $\\approx 1.5\\,\\text{A}$.]\n\n[Key point : a boost raises the voltage, but the input current rises to match.]",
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
          ar: 'اضبط $V_{in}$ ونسبة التشغيل $D$ لرفع الجهد، وتحقّق من القانون $\\dfrac{V_{in}}{1 - D}$ مباشرةً على راسم الإشارة.',
          en: 'Adjust $V_{in}$ and the duty cycle $D$ to step the voltage up, and check the $\\dfrac{V_{in}}{1 - D}$ law live on the scope.',
        },
        howItWorks: {
          fr: 'Chaque cycle MLI se déroule en **deux temps** :\n\n1. **MOSFET passant (durée $D \\cdot T$)** : la bobine de $100\\,\\mu\\text{H}$ est reliée à la masse. Son courant augmente et elle stocke de l’énergie magnétique. Pendant ce temps, la Schottky est bloquée et empêche le condensateur de $470\\,\\mu\\text{F}$ de se décharger.\n2. **MOSFET bloqué** : la bobine inverse sa tension, qui **s’additionne à $V_{in}$**, et pousse le courant à travers la Schottky. $V_{out}$ monte jusqu’à $\\dfrac{V_{in}}{1 - D}$.',
          ar: 'لكل دورة PWM **مرحلتان**:\n\n1. **الـ MOSFET في التوصيل (المدة $D \\cdot T$)**: يُوصَل الملف $100\\,\\mu\\text{H}$ بالأرضي. يرتفع تياره ويخزّن طاقة مغناطيسية. وفي الأثناء يكون دايود شوتكي محجوباً ويمنع المكثف $470\\,\\mu\\text{F}$ من التفرّغ.\n2. **الـ MOSFET مقطوع**: يعكس الملف جهده، الذي **يُضاف إلى $V_{in}$**، ويدفع التيار عبر دايود شوتكي. فيرتفع $V_{out}$ إلى $\\dfrac{V_{in}}{1 - D}$.',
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
          ar: 'من بطارية Li-Ion بـ $3.7\\,\\text{V}$، ارفع $D$ فوق $65\\,\\%$ لتجاوز عتبة سلسلة من 3 مصابيح LED بيضاء (نحو $10\\,\\text{V}$).',
          en: 'From a $3.7\\,\\text{V}$ Li-Ion battery, raise $D$ above $65\\,\\%$ to exceed the threshold of a string of 3 white LEDs (about $10\\,\\text{V}$).',
        },
        howItWorks: {
          fr: '### Le besoin\nTrois LEDs blanches en série demandent environ $3 \\times 3{,}2\\,\\text{V} = 9{,}6\\,\\text{V}$ pour s’allumer : presque **trois fois** la tension d’une batterie Li-Ion de $3{,}7\\,\\text{V}$.\n\n### La solution\nAvec un rapport cyclique $D$ supérieur à $65\\,\\%$, la bobine de $47\\,\\mu\\text{H}$ stocke assez d’énergie à chaque phase ON pour hisser la sortie **au-delà de $10\\,\\text{V}$** pendant la phase OFF, et alimenter toute la rangée de LEDs.\n\n[Note pédagogique : vérification avec la loi idéale : $\\dfrac{3{,}7}{1 - 0{,}65} \\approx 10{,}6\\,\\text{V}$.]',
          ar: '### الحاجة\nتحتاج ثلاثة مصابيح LED بيضاء على التوالي إلى نحو $3 \\times 3.2\\,\\text{V} = 9.6\\,\\text{V}$ لتضيء: أي قرابة **ثلاثة أضعاف** جهد بطارية Li-Ion بـ $3.7\\,\\text{V}$.\n\n### الحل\nمع نسبة تشغيل $D$ تفوق $65\\,\\%$، يخزّن الملف $47\\,\\mu\\text{H}$ في كل مرحلة تشغيل ما يكفي من الطاقة لرفع الخرج **فوق $10\\,\\text{V}$** خلال مرحلة القطع، فيغذّي سلسلة المصابيح كاملة.\n\n[ملاحظة تربوية : تحقّق بالقانون المثالي: $\\dfrac{3.7}{1 - 0.65} \\approx 10.6\\,\\text{V}$.]',
          en: '### The need\nThree white LEDs in series need about $3 \\times 3.2\\,\\text{V} = 9.6\\,\\text{V}$ to light: almost **three times** the voltage of a $3.7\\,\\text{V}$ Li-Ion battery.\n\n### The solution\nWith a duty cycle $D$ above $65\\,\\%$, the $47\\,\\mu\\text{H}$ coil stores enough energy in each ON phase to lift the output **above $10\\,\\text{V}$** during the OFF phase, powering the whole LED string.\n\n[Teaching note: check with the ideal law: $\\dfrac{3.7}{1 - 0.65} \\approx 10.6\\,\\text{V}$.]',
        },
        components: ['MOSFET N-CH', 'Bobine 47 µH', '3×LED Blanches'],
      },
    ],
    prediction: {
      question: {
        fr: 'Un hacheur boost reçoit $V_{in} = 5\\,\\text{V}$ avec un rapport cyclique $D = 75\\,\\%$ (le MOSFET conduit $75\\,\\%$ du temps). Quelle tension idéale $V_{out}$ obtient-on ?',
        ar: 'يتلقّى محوّل رافع $V_{in} = 5\\,\\text{V}$ بنسبة تشغيل $D = 75\\,\\%$ (الـ MOSFET في التوصيل $75\\,\\%$ من الوقت). ما قيمة $V_{out}$ المثالية؟',
        en: 'A boost chopper receives $V_{in} = 5\\,\\text{V}$ with a duty cycle $D = 75\\,\\%$ (the MOSFET is on $75\\,\\%$ of the time). What ideal $V_{out}$ do you get?',
      },
      options: [
        { fr: '$3{,}75\\,\\text{V}$ $(5 \\times 0{,}75)$', ar: '$3.75\\,\\text{V}$ $(5 \\times 0.75)$', en: '$3.75\\,\\text{V}$ $(5 \\times 0.75)$' },
        { fr: '$10{,}0\\,\\text{V}$', ar: '$10.0\\,\\text{V}$', en: '$10.0\\,\\text{V}$' },
        { fr: '$20{,}0\\,\\text{V}$ $\\left(\\dfrac{5}{1 - 0{,}75}\\right)$', ar: '$20.0\\,\\text{V}$ $\\left(\\dfrac{5}{1 - 0.75}\\right)$', en: '$20.0\\,\\text{V}$ $\\left(\\dfrac{5}{1 - 0.75}\\right)$' },
      ],
      correctIndex: 2,
      explanation: {
        fr: '**Réponse : $20\\,\\text{V}$.** D’après $V_{out} = \\dfrac{V_{in}}{1 - D}$ :\n\n- $D = 0{,}75$ donne $1 - D = 0{,}25$ ;\n- donc $V_{out} = \\dfrac{5\\,\\text{V}}{0{,}25} = 20\\,\\text{V}$ !\n\nEn pratique, si $D$ approche $95\\,\\%$, les pertes internes de la bobine freinent la montée.',
        ar: '**الجواب: $20\\,\\text{V}$.** من $V_{out} = \\dfrac{V_{in}}{1 - D}$:\n\n- $D = 0.75$ يعطي $1 - D = 0.25$؛\n- إذن $V_{out} = \\dfrac{5\\,\\text{V}}{0.25} = 20\\,\\text{V}$!\n\nعملياً، كلما اقتربت $D$ من $95\\,\\%$، تحدّ الخسائر الداخلية للملف من الارتفاع.',
        en: '**Answer: $20\\,\\text{V}$.** From $V_{out} = \\dfrac{V_{in}}{1 - D}$:\n\n- $D = 0.75$ gives $1 - D = 0.25$;\n- so $V_{out} = \\dfrac{5\\,\\text{V}}{0.25} = 20\\,\\text{V}$!\n\nIn practice, as $D$ approaches $95\\,\\%$, internal coil losses hold back the rise.',
      },
    },
    teacherNote: {
      fr: '**Consigne de sécurité.** Ne faites **jamais** fonctionner un convertisseur boost **à vide**, sans boucle de régulation ni charge. Sans consommateur en sortie, la tension monte jusqu’au **claquage** du condensateur ou du MOSFET.',
      ar: '**قاعدة أمان.** لا تشغّل محوّلاً رافعاً **دون حِمل أبداً**، أي دون حلقة تنظيم أو حِمل. فإن لم يستهلك شيء التيار عند الخرج، يرتفع الجهد إلى أن **ينهار** المكثف أو الـ MOSFET.',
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
      ar: 'عكس اتجاه دوران محرك، أو تنظيم تيار ثابت **إلى الملّي أمبير**',
      en: 'Reversing a motor’s direction, or regulating a constant current **to the milliamp**',
    },
    analogyTitle: {
      fr: 'Analogie : un carrefour de 4 vannes, ou un régulateur à contre-pression',
      ar: 'التشبيه: تقاطع 4 صمّامات أو منظّم بالضغط المعاكس',
      en: 'Analogy: A Junction of 4 Valves, or a Back-Pressure Regulator',
    },
    analogyText: {
      fr: '### Le pont en H\nQuatre « vannes » MOSFET sont disposées en forme de **H** autour du moteur :\n\n- ouvrir la diagonale **Q1 + Q4** fait tourner le moteur dans un sens ;\n- ouvrir **Q2 + Q3** inverse le courant, donc le **sens de rotation** !\n\n### La charge électronique\nUn **amplificateur opérationnel** ajuste finement $V_{GS}$ pour maintenir le courant $I_D$ rigoureusement constant dans $R_{shunt}$.',
      ar: '### جسر H\nتُرتَّب أربعة «صمّامات» MOSFET على شكل حرف **H** حول المحرك:\n\n- فتح القطر **Q1 + Q4** يُدير المحرك في اتجاه؛\n- فتح **Q2 + Q3** يعكس التيار، وبالتالي **اتجاه الدوران**!\n\n### الحِمل الإلكتروني\nيضبط **مضخّم عملياتي** $V_{GS}$ بدقة للحفاظ على التيار $I_D$ ثابتاً تماماً عبر $R_{shunt}$.',
      en: '### The H-bridge\nFour MOSFET “valves” are arranged in an **H** around the motor:\n\n- opening the **Q1 + Q4** diagonal turns the motor one way;\n- opening **Q2 + Q3** reverses the current, and therefore the **direction of rotation**!\n\n### The electronic load\nAn **op-amp** fine-tunes $V_{GS}$ to keep the current $I_D$ strictly constant through $R_{shunt}$.',
    },
    theory: [
      {
        fr: "### Le pont en H\nLe pont en H réunit **deux demi-ponts** : P-MOS en haut (Q1, Q2), N-MOS en bas (Q3, Q4).\n\n- **Q1 + Q4 fermés** : marche avant ;\n- **Q2 + Q3 fermés** : marche arrière ;\n- **Q3 + Q4 fermés** (les deux du bas) : le moteur est court-circuité, ce qui provoque un **freinage immédiat** !\n\n[Schéma à insérer : pont en H, Q1 (P-MOS) en haut à gauche, Q2 (P-MOS) en haut à droite, Q3 (N-MOS) en bas à gauche, Q4 (N-MOS) en bas à droite, moteur M au centre ; rail $+12\\,\\text{V}$ en haut, masse en bas ; courant fléché à travers Q1 → M → Q4 (avant) et à travers Q2 → M → Q3 (arrière) ; tension $U_M$ fléchée aux bornes du moteur.]\n\n[Exemple : Q1 + Q3 fermés ensemble (même côté) : le $+12\\,\\text{V}$ est relié directement à la masse, c’est le shoot-through.]\n\n[À retenir : on tourne par les diagonales ; jamais deux transistors d’un même côté.]",
        ar: "### جسر H\nيجمع جسر H **نصفَي جسر**: P-MOS في الأعلى (Q1، Q2)، وN-MOS في الأسفل (Q3، Q4).\n\n- **Q1 + Q4 مغلقان**: إلى الأمام؛\n- **Q2 + Q3 مغلقان**: إلى الخلف؛\n- **Q3 + Q4 مغلقان** (كلاهما في جهة الأرضي): يُقصَر المحرك، فتحدث **فرملة فورية**!\n\n[مخطط للإدراج : جسر H فيه Q1 (P-MOS) أعلى اليسار، وQ2 (P-MOS) أعلى اليمين، وQ3 (N-MOS) أسفل اليسار، وQ4 (N-MOS) أسفل اليمين، والمحرك M في الوسط؛ خط $+12\\,\\text{V}$ في الأعلى والأرضي في الأسفل؛ التيار بسهم عبر Q1 ← M ← Q4 (إلى الأمام) وعبر Q2 ← M ← Q3 (إلى الخلف)؛ والجهد $U_M$ بسهم على طرفي المحرك.]\n\n[مثال : Q1 + Q3 مغلقان معاً (الجهة نفسها): يُوصَل $+12\\,\\text{V}$ مباشرة بالأرضي، وهذا هو القصر.]\n\n[للتذكّر : ندير عبر الأقطار؛ ولا ترانزستورين من الجهة نفسها أبداً.]",
        en: "### The H-bridge\nThe H-bridge combines **two half-bridges**: P-MOS on top (Q1, Q2), N-MOS at the bottom (Q3, Q4).\n\n- **Q1 + Q4 closed**: forward;\n- **Q2 + Q3 closed**: reverse;\n- **Q3 + Q4 closed** (both low-side): the motor is shorted, giving **immediate braking**!\n\n[Diagram to insert: H-bridge with Q1 (P-MOS) top left, Q2 (P-MOS) top right, Q3 (N-MOS) bottom left, Q4 (N-MOS) bottom right, motor M in the middle; $+12\\,\\text{V}$ rail at the top, ground at the bottom; current arrowed through Q1 → M → Q4 (forward) and through Q2 → M → Q3 (reverse); voltage $U_M$ arrowed across the motor.]\n\n[Example : Q1 + Q3 on together (same side): $+12\\,\\text{V}$ is tied straight to ground, that is shoot-through.]\n\n[Key point : turn via the diagonals; never two transistors on the same side.]",
      },
      {
        fr: "### La charge électronique\nContrairement au montage à BJT, un MOSFET piloté par un amplificateur opérationnel et une résistance de mesure $R_{shunt}$ régule le courant **sans erreur liée au courant de base** :\n$$I_D = \\dfrac{V_{ref}}{R_{shunt}} \\quad \\text{exactement}$$\n\n[Note pédagogique : avec un BJT, le courant mesuré dans le shunt vaut $I_E = I_C + I_B$ ; le courant utile $I_C$ diffère donc légèrement de la consigne. Avec un MOSFET, $I_G \\approx 0$, d’où $I_S = I_D$.]\n\n[Exemple : $V_{ref} = 0{,}5\\,\\text{V}$, $R_{shunt} = 1\\,\\Omega$ : $I_D = 0{,}5\\,\\text{A}$. Sur une source de $12\\,\\text{V}$, le MOSFET dissipe $(12 - 0{,}5) \\times 0{,}5 \\approx 5{,}8\\,\\text{W}$ : radiateur obligatoire.]\n\n[À retenir : $I = V_{ref} / R_{shunt}$ ; presque toute la puissance finit dans le MOSFET.]",
        ar: "### الحِمل الإلكتروني\nبخلاف نسخة BJT، فإن MOSFET يقوده مضخّم عملياتي ومقاومة قياس $R_{shunt}$ ينظّم التيار **دون خطأ تيار القاعدة**، أي بالضبط:\n$$I_D = \\dfrac{V_{ref}}{R_{shunt}}$$\n\n[ملاحظة تربوية : مع BJT، يكون التيار المقيس في مقاومة القياس $I_E = I_C + I_B$، فيختلف التيار المفيد $I_C$ قليلاً عن القيمة المطلوبة. أمّا مع MOSFET فـ $I_G \\approx 0$، ومنه $I_S = I_D$.]\n\n[مثال : $V_{ref} = 0{,}5\\,\\text{V}$ و$R_{shunt} = 1\\,\\Omega$: $I_D = 0{,}5\\,\\text{A}$. وعلى مصدر $12\\,\\text{V}$ يبدّد الـ MOSFET $(12 - 0{,}5) \\times 0{,}5 \\approx 5{,}8\\,\\text{W}$: المشتّت الحراري ضروري.]\n\n[للتذكّر : $I = V_{ref} / R_{shunt}$؛ وتنتهي تقريباً كل القدرة في الـ MOSFET.]",
        en: "### The electronic load\nUnlike the BJT version, a MOSFET driven by an op-amp and a sense resistor $R_{shunt}$ regulates current **with no base-current error**:\n$$I_D = \\dfrac{V_{ref}}{R_{shunt}} \\quad \\text{exactly}$$\n\n[Teaching note: with a BJT, the current measured in the shunt is $I_E = I_C + I_B$, so the useful current $I_C$ differs slightly from the set-point. With a MOSFET, $I_G \\approx 0$, hence $I_S = I_D$.]\n\n[Example : $V_{ref} = 0.5\\,\\text{V}$, $R_{shunt} = 1\\,\\Omega$: $I_D = 0.5\\,\\text{A}$. On a $12\\,\\text{V}$ source the MOSFET dissipates $(12 - 0.5) \\times 0.5 \\approx 5.8\\,\\text{W}$: a heatsink is a must.]\n\n[Key point : $I = V_{ref} / R_{shunt}$; almost all the power ends up in the MOSFET.]",
      },
      {
        fr: "### Pont en H tout N-MOS\nLe pont de ce chapitre utilise des **P-MOS en haut** : on les commande simplement en tirant leur grille à $0\\,\\text{V}$. Mais à taille de puce égale, un P-MOS a une résistance **2 à 3 fois plus grande**, car les trous sont moins mobiles que les électrons : IRF9540N $117\\,\\text{m}\\Omega$ contre IRF540N $44\\,\\text{m}\\Omega$.\n\nLes ponts de puissance utilisent donc **4 N-MOS**. Les deux du haut ont besoin d’une grille à $U + 10\\,\\text{V}$ : un driver de demi-pont à bootstrap (IR2104…) par bras.\n\n- **P/N** : commande simple, mais $|V_{GS}| = U$ doit rester sous $20\\,\\text{V}$, et les pertes sont plus fortes.\n- **N/N** : pertes minimales, au prix des drivers, des condensateurs de bootstrap et d’un $\\alpha < 100\\,\\%$.\n\n[Exemple : moteur de $2{,}4\\,\\text{A}$ sous $12\\,\\text{V}$. P/N : $927\\,\\text{mW}$ perdus, dont $674\\,\\text{mW}$ dans le P-MOS. N/N : $507\\,\\text{mW}$.]\n\n[À retenir : au-delà de quelques ampères, un pont en H se construit avec 4 N-MOS et des drivers bootstrap.]",
        ar: "### جسر H من أربعة N-MOS\nيستخدم جسر هذا الفصل **P-MOS في الأعلى**: نتحكّم فيه ببساطة بسحب بوابته إلى $0\\,\\text{V}$. لكن عند المساحة نفسها للرقاقة تكون مقاومة P-MOS **أكبر بـ 2 إلى 3 مرّات**، لأن الثقوب أقلّ حركية من الإلكترونات: IRF9540N بـ $117\\,\\text{m}\\Omega$ مقابل IRF540N بـ $44\\,\\text{m}\\Omega$.\n\nلذا تستخدم جسور القدرة **4 N-MOS**. ويحتاج العلويان إلى بوابة عند $U + 10\\,\\text{V}$: مشغّل نصف جسر بـ bootstrap (IR2104…) لكل ذراع.\n\n- **P/N**: تحكّم بسيط، لكن يجب أن يبقى $|V_{GS}| = U$ تحت $20\\,\\text{V}$، والضياع أكبر.\n- **N/N**: أدنى ضياع، مقابل المشغّلات ومكثّفات bootstrap و$\\alpha < 100\\,\\%$.\n\n[مثال : محرّك $2{,}4\\,\\text{A}$ تحت $12\\,\\text{V}$. P/N: ضياع $927\\,\\text{mW}$ منها $674\\,\\text{mW}$ في P-MOS. N/N: $507\\,\\text{mW}$.]\n\n[للتذكّر : فوق بضعة أمبيرات يُبنى جسر H من 4 N-MOS ومشغّلات bootstrap.]",
        en: "### All-N-MOS H-bridge\nThis chapter’s bridge uses **P-MOS on top**: they are driven simply by pulling their gate to $0\\,\\text{V}$. But for the same die size a P-MOS has **2 to 3 times** the resistance, because holes are less mobile than electrons: IRF9540N $117\\,\\text{m}\\Omega$ versus IRF540N $44\\,\\text{m}\\Omega$.\n\nPower bridges therefore use **4 N-MOS**. The two high-side ones need a gate at $U + 10\\,\\text{V}$: one bootstrap half-bridge driver (IR2104…) per leg.\n\n- **P/N**: simple drive, but $|V_{GS}| = U$ must stay below $20\\,\\text{V}$, and losses are higher.\n- **N/N**: lowest losses, at the cost of drivers, bootstrap capacitors and $\\alpha < 100\\,\\%$.\n\n[Example : a $2.4\\,\\text{A}$ motor on $12\\,\\text{V}$. P/N: $927\\,\\text{mW}$ lost, $674\\,\\text{mW}$ of it in the P-MOS. N/N: $507\\,\\text{mW}$.]\n\n[Key point : beyond a few amps, an H-bridge is built from 4 N-MOS and bootstrap drivers.]",
      },
    ],
    formula: '$\\text{Avant : Q1+Q4} \\quad \\big| \\quad I_D = \\dfrac{V_{ref}}{R_{shunt}}$',
    formulaVars: [
      { symbol: '$\\text{Q1+Q4}$', meaning: { fr: 'Diagonale de marche avant ($+ \\rightarrow -$)', ar: 'القطر الأمامي ($+ \\rightarrow -$)', en: 'Forward diagonal ($+ \\rightarrow -$)' }, unit: 'FWD' },
      { symbol: '$\\text{Q2+Q3}$', meaning: { fr: 'Diagonale de marche arrière ($- \\rightarrow +$)', ar: 'القطر العكسي ($- \\rightarrow +$)', en: 'Reverse diagonal ($- \\rightarrow +$)' }, unit: 'REV' },
      { symbol: '$I_D$', meaning: { fr: 'Courant constant régulé par shunt', ar: 'التيار الثابت المضبوط بالمقاومة', en: 'Shunt-regulated constant current' }, unit: '$\\text{A}$' },
    ],
    examples: [
      {
        id: 'h-bridge-motor',
        pageRef: 'Exp. 8A · Pont en H',
        title: { fr: 'Pont en H (avant / frein / arrière)', ar: 'جسر H (أمام / فرملة / خلف)', en: 'H-Bridge (Forward / Brake / Reverse)' },
        summary: {
          fr: 'Commandez les 4 MOSFET pour inverser la polarité appliquée au moteur à courant continu, ou pour activer le freinage instantané.',
          ar: 'تحكّم في الـ MOSFET الأربعة لعكس القطبية على محرك التيار المستمر، أو لتطبيق فرملة فورية.',
          en: 'Drive the 4 MOSFETs to reverse the polarity across the DC motor, or to apply instant braking.',
        },
        howItWorks: {
          fr: '### L’architecture\nLe moteur forme la **barre centrale du H**, entre deux branches verticales :\n\n- P-MOS Q1 et Q2 en haut, sur $+12\\,\\text{V}$ ;\n- N-MOS Q3 et Q4 en bas, à $0\\,\\text{V}$.\n\n### Les trois modes\n1. **Avant** : la diagonale Q1 + Q4 fait circuler le courant de gauche à droite.\n2. **Arrière** : la diagonale Q2 + Q3 inverse la polarité aux bornes du moteur.\n3. **Frein** : Q3 et Q4 relient toutes deux les bornes du moteur à la masse. L’énergie de rotation se dissipe rapidement et le moteur s’arrête net.',
          ar: '### البنية\nيشكّل المحرك **العارضةَ الأفقية لحرف H**، بين ذراعين عموديتين:\n\n- P-MOS Q1 وQ2 في الأعلى، على $+12\\,\\text{V}$؛\n- N-MOS Q3 وQ4 في الأسفل، عند $0\\,\\text{V}$.\n\n### الأوضاع الثلاثة\n1. **إلى الأمام**: يدفع القطر Q1 + Q4 التيار من اليسار إلى اليمين.\n2. **إلى الخلف**: يعكس القطر Q2 + Q3 القطبية على المحرك.\n3. **الفرملة**: يربط Q3 وQ4 كلا طرفي المحرك بالأرضي. تُبدَّد طاقة الدوران بسرعة ويتوقّف المحرك فوراً.',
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
          ar: 'غيّر جهد البطارية قيد الاختبار ($5 \\rightarrow 18\\,\\text{V}$): يبقى التيار $I_D$ ثابتاً تماماً بفضل مقاومة القياس $0.1\\,\\Omega$.',
          en: 'Vary the voltage of the battery under test ($5 \\rightarrow 18\\,\\text{V}$): the current $I_D$ stays perfectly constant thanks to the $0.1\\,\\Omega$ shunt.',
        },
        howItWorks: {
          fr: '1. **Mesure.** Tout le courant de la batterie traverse le MOSFET IRFP250N, puis le shunt de $0{,}1\\,\\Omega$ vers la masse. Il y crée une **tension image** : $V_{shunt} = I_D \\times 0{,}1\\,\\Omega$.\n2. **Comparaison.** L’amplificateur opérationnel LM358 compare en permanence cette tension à la consigne $V_{ref}$.\n3. **Correction.** Il ajuste la grille du MOSFET : si la tension de la batterie monte ou baisse, c’est $V_{DS}$ qui **absorbe l’écart**.\n\nRésultat : $I_D$ reste fixé exactement à $\\dfrac{V_{ref}}{0{,}1\\,\\Omega}$.',
          ar: '1. **القياس.** يمرّ كل تيار البطارية عبر MOSFET IRFP250N، ثم عبر مقاومة القياس $0.1\\,\\Omega$ إلى الأرضي. فيُنشئ عليها **جهداً صورة**: $V_{shunt} = I_D \\times 0.1\\,\\Omega$.\n2. **المقارنة.** يقارن المضخّم العملياتي LM358 باستمرار هذا الجهد بالقيمة المرجعية $V_{ref}$.\n3. **التصحيح.** يضبط بوابة الـ MOSFET: إذا ارتفع جهد البطارية أو انخفض، **يمتصّ $V_{DS}$ الفرق**.\n\nالنتيجة: يبقى $I_D$ ثابتاً عند $\\dfrac{V_{ref}}{0.1\\,\\Omega}$ تماماً.',
          en: '1. **Sensing.** All the battery current flows through the IRFP250N MOSFET, then through the $0.1\\,\\Omega$ shunt to ground. It creates an **image voltage** there: $V_{shunt} = I_D \\times 0.1\\,\\Omega$.\n2. **Comparison.** The LM358 op-amp continuously compares this voltage with the set-point $V_{ref}$.\n3. **Correction.** It adjusts the MOSFET gate: if the battery voltage rises or falls, $V_{DS}$ **absorbs the difference**.\n\nResult: $I_D$ stays fixed at exactly $\\dfrac{V_{ref}}{0.1\\,\\Omega}$.',
        },
        components: ['IRFP250N', 'AOP LM358', 'Shunt 0,1 Ω', 'Radiateur'],
      },
      {
        id: "nmos-hbridge-driver",
        pageRef: "Exp. 8C · Pont N/N",
        title: { fr: "Pont en H tout N-MOS contre P/N", ar: "جسر H من N-MOS فقط مقابل P/N", en: "All-N-MOS H-bridge vs P/N" },
        summary: { fr: "Comparez le même pont en H avec des P-MOS en haut ou avec 4 N-MOS et deux drivers bootstrap : pertes, tension moteur et commande de grille.", ar: "قارن جسر H نفسه بـ P-MOS في الأعلى أو بـ 4 N-MOS ومشغّلَي bootstrap: الضياع وجهد المحرّك والتحكّم في البوابة.", en: "Compare the same H-bridge with P-MOS on top or with 4 N-MOS and two bootstrap drivers: losses, motor voltage and gate drive." },
        howItWorks: { fr: "1. **Même pont, deux technologies.** En P/N, Q1 et Q2 sont des IRF9540N ($117\\,\\text{m}\\Omega$) ; en N/N, les quatre transistors sont des IRF540N ($44\\,\\text{m}\\Omega$).\n2. **Pertes en marche avant ($2{,}4\\,\\text{A}$).** Le courant traverse un transistor du haut et un du bas : $I^2(R_{haut}+R_{bas})$ vaut $927\\,\\text{mW}$ en P/N contre $507\\,\\text{mW}$ en N/N. Le moteur reçoit $11{,}61\\,\\text{V}$ contre $11{,}79\\,\\text{V}$.\n3. **La commande.** En P/N, la grille du haut passe à $0\\,\\text{V}$ ($V_{GS} = -12\\,\\text{V}$). En N/N, chaque IR2104 porte la grille du haut à $\\approx 22\\,\\text{V}$ grâce à son condensateur de bootstrap, et impose un temps mort interne entre les deux transistors de son bras.", ar: "1. **الجسر نفسه بتقنيتين.** في P/N يكون Q1 وQ2 من نوع IRF9540N ($117\\,\\text{m}\\Omega$)؛ وفي N/N الترانزستورات الأربعة من نوع IRF540N ($44\\,\\text{m}\\Omega$).\n2. **الضياع في الدوران الأمامي ($2{,}4\\,\\text{A}$).** يعبر التيار ترانزستوراً علوياً وآخر سفلياً: $I^2(R_{haut}+R_{bas})$ يساوي $927\\,\\text{mW}$ في P/N مقابل $507\\,\\text{mW}$ في N/N. ويتلقّى المحرّك $11{,}61\\,\\text{V}$ مقابل $11{,}79\\,\\text{V}$.\n3. **التحكّم.** في P/N تنزل البوابة العليا إلى $0\\,\\text{V}$ ($V_{GS} = -12\\,\\text{V}$). وفي N/N يرفع كل IR2104 البوابة العليا إلى $\\approx 22\\,\\text{V}$ بفضل مكثّف bootstrap، ويفرض زمناً ميتاً داخلياً بين ترانزستورَي ذراعه.", en: "1. **Same bridge, two technologies.** In P/N, Q1 and Q2 are IRF9540N ($117\\,\\text{m}\\Omega$); in N/N, all four transistors are IRF540N ($44\\,\\text{m}\\Omega$).\n2. **Forward losses ($2.4\\,\\text{A}$).** The current flows through one high-side and one low-side transistor: $I^2(R_{high}+R_{low})$ is $927\\,\\text{mW}$ in P/N versus $507\\,\\text{mW}$ in N/N. The motor gets $11.61\\,\\text{V}$ versus $11.79\\,\\text{V}$.\n3. **The drive.** In P/N the high-side gate goes to $0\\,\\text{V}$ ($V_{GS} = -12\\,\\text{V}$). In N/N each IR2104 lifts the high-side gate to $\\approx 22\\,\\text{V}$ with its bootstrap capacitor, and enforces an internal dead time between the two transistors of its leg." },
        components: ["4×IRF540N", "2×IR2104", "2×C_boot 100 nF", "IRF9540N (P/N)"],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans un pont en H, que se passe-t-il si vous fermez par erreur Q1 (en haut à gauche) et Q3 (en bas à gauche) en même temps ?',
        ar: 'في جسر H، ماذا يحدث إذا أغلقتَ خطأً Q1 (أعلى اليسار) وQ3 (أسفل اليسار) في الوقت نفسه؟',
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
        ar: '**الجواب: قصر مباشر.** يشكّل Q1 وQ3 مساراً مباشراً بين $+12\\,\\text{V}$ و$0\\,\\text{V}$. ومع مقاومة كلية لا تتجاوز نحو $0.08\\,\\Omega$، يمرّ **تيار هائل** في هذه الذراع!\n\n**قاعدة مطلقة**: لا تشغّل أبداً أعلى الذراع نفسها وأسفلها في الوقت نفسه.\n\n[ملاحظة تربوية : وفق قانون أوم، $I = \\dfrac{12\\,\\text{V}}{0.08\\,\\Omega} = 150\\,\\text{A}$ نظرياً: وهو أبعد بكثير مما تحتمله البطارية والمسارات والترانزستورات.]',
        en: '**Answer: a direct short circuit.** Q1 and Q3 form a direct path between $+12\\,\\text{V}$ and $0\\,\\text{V}$. With a total resistance of only about $0.08\\,\\Omega$, a **huge current** flows through this leg!\n\n**Absolute rule**: never turn on the top and bottom of the same leg at the same time.\n\n[Teaching note: by Ohm’s law, $I = \\dfrac{12\\,\\text{V}}{0.08\\,\\Omega} = 150\\,\\text{A}$ in theory: far beyond what the battery, the traces and the transistors can withstand.]',
      },
    },
    teacherNote: {
      fr: '**Bilan BJT ou MOSFET ?**\n\n- Pour **amplifier de petits signaux** audio analogiques, le BJT reste très linéaire et simple.\n- Pour **commander de fortes puissances** ($> 1\\,\\text{A}$), le MOSFET l’emporte largement, grâce à $I_G \\approx 0$ et à un $R_{DS(on)}$ de quelques milliohms.',
      ar: '**BJT أم MOSFET؟ الخلاصة.**\n\n- **لتضخيم إشارات صوتية تماثلية صغيرة**، يبقى الـ BJT خطّياً جداً وبسيطاً.\n- **لتبديل قدرة عالية** ($> 1\\,\\text{A}$)، يتفوّق الـ MOSFET بلا منازع، بفضل $I_G \\approx 0$ و$R_{DS(on)}$ لا تتجاوز بضعة ملّي أوم.',
      en: '**BJT or MOSFET? The verdict.**\n\n- To **amplify small analog audio signals**, the BJT remains very linear and simple.\n- To **switch high power** ($> 1\\,\\text{A}$), the MOSFET wins hands down, thanks to $I_G \\approx 0$ and an $R_{DS(on)}$ of just a few milliohms.',
    },
  },
];
