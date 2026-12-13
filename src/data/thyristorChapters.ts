import { BiText, ChapterDef } from '../types';

const t = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

export const THYRISTOR_CHAPTERS: ChapterDef[] = [
  // ------------------------------------------------------------------ 1
  {
    id: 1,
    slug: 'scr-basics',
    pageRef: 'Ch. 1 · SCR',
    title: t('Le thyristor (SCR) : un interrupteur qui s’accroche', 'الثايرستور (SCR): مفتاح يُمسك نفسه', 'The Thyristor (SCR): a Switch That Latches'),
    subtitle: t(
      'Une brève impulsion de gâchette suffit à rendre le SCR conducteur ; ensuite **il reste amorcé tout seul** tant que le courant d’anode ne descend pas sous le courant de maintien $I_H$.',
      'تكفي نبضة قصيرة في البوابة لجعل SCR موصلاً؛ ثم **يبقى مقدوحاً وحده** ما دام تيار المصعد لا ينزل تحت تيار الإمساك $I_H$.',
      'A brief gate pulse is enough to turn the SCR on; after that **it stays on by itself** as long as the anode current does not fall below the holding current $I_H$.'
    ),
    analogyTitle: t('Le clapet à verrou', 'الصمّام ذو المزلاج', 'The Latching Valve'),
    analogyText: t(
      'Une vanne est maintenue fermée par un ressort.\n\n- Un petit coup sur le levier (la **gâchette**) l’ouvre.\n- Dès que l’eau coule fort, sa poussée garde la vanne ouverte : on peut lâcher le levier.\n- Si le débit faiblit trop (sous $I_H$), le ressort l’emporte et la vanne se referme.',
      'صمّام يبقيه نابض مغلقاً.\n\n- ضربة صغيرة على الذراع (**البوابة**) تفتحه.\n- ما إن يجري الماء بقوة حتى يُبقي دفعُه الصمّامَ مفتوحاً: يمكن ترك الذراع.\n- وإذا ضعف التدفّق كثيراً (تحت $I_H$) غلب النابض وانغلق الصمّام.',
      'A valve is held shut by a spring.\n\n- A small tap on the lever (the **gate**) opens it.\n- Once water flows strongly, its push keeps the valve open: you can let go of the lever.\n- If the flow drops too much (below $I_H$), the spring wins and the valve closes.'
    ),
    theory: [
      {
        fr: "### Quatre couches, trois broches\nComme un interrupteur à bascule : une pichenette le fait basculer, puis il reste dans sa position sans qu’on le tienne.\n\nLe SCR (*Silicon Controlled Rectifier*) est une structure **PNPN** : anode **A**, cathode **K** et gâchette **G**. On peut le voir comme un PNP et un NPN câblés en boucle : chacun fournit le courant de base de l’autre. Une fois la boucle lancée, la gâchette ne sert plus à rien.\n\n[Exemple : un BT151 amorcé par une impulsion de $2\\,\\text{mA}$ peut ensuite conduire jusqu’à $12\\,\\text{A}$ efficaces sans plus rien demander à sa gâchette.]\n\n[À retenir : une impulsion l’allume, il reste allumé tout seul.]",
        ar: "### أربع طبقات وثلاثة أطراف\nكمفتاح قلاّب: نقرة خفيفة تقلبه، ثم يبقى في وضعه دون أن نمسكه.\n\nSCR (*مقوّم سيليكوني متحكَّم فيه*) بنية **PNPN**: مصعد **A** ومهبط **K** وبوابة **G**. يمكن تصوّره ترانزستور PNP وآخر NPN موصولين في حلقة: كلّ منهما يعطي تيار قاعدة الآخر. وما إن تنطلق الحلقة حتى لا تعود للبوابة فائدة.\n\n[مثال : BT151 يُقدَح بنبضة $2\\,\\text{mA}$ ثم يمكنه توصيل حتى $12\\,\\text{A}$ فعّالة دون أن يطلب شيئاً من بوابته.]\n\n[للتذكّر : نبضة تشعله، ويبقى مشتعلاً وحده.]",
        en: "### Four layers, three pins\nLike a toggle switch: one flick flips it, then it stays put without being held.\n\nThe SCR (*Silicon Controlled Rectifier*) is a **PNPN** structure: anode **A**, cathode **K** and gate **G**. Think of it as a PNP and an NPN wired in a loop: each supplies the other’s base current. Once the loop is running, the gate no longer matters.\n\n[Example : a BT151 fired by a $2\\,\\text{mA}$ pulse can then carry up to $12\\,\\text{A}$ RMS without asking anything more of its gate.]\n\n[Key point : one pulse turns it on, it stays on by itself.]",
      },
      {
        fr: "### Trois courants à connaître (BT151)\n- $I_{GT} \\approx 2\\,\\text{mA}$ : courant de gâchette pour amorcer, sous $V_{GT} \\approx 0{,}6\\,\\text{V}$.\n- $I_L \\approx 10\\,\\text{mA}$ : courant d’**accrochage**, le minimum d’anode **pendant** l’impulsion pour que le SCR reste amorcé.\n- $I_H \\approx 7\\,\\text{mA}$ : courant de **maintien**, en dessous duquel un SCR déjà amorcé se bloque.\n\nToujours $I_L > I_H$.\n\n[Exemple : charge de $5\\,\\text{mA}$ seulement : sous $I_L = 10\\,\\text{mA}$, le SCR retombe dès la fin de l’impulsion, même bien commandé.]\n\n[À retenir : pour s’accrocher, le courant d’anode doit dépasser $I_L$ ; pour rester accroché, $I_H$.]",
        ar: "### ثلاثة تيارات يجب معرفتها (BT151)\n- $I_{GT} \\approx 2\\,\\text{mA}$: تيار البوابة اللازم للقدح، تحت $V_{GT} \\approx 0.6\\,\\text{V}$.\n- $I_L \\approx 10\\,\\text{mA}$: تيار **التعلّق**، أدنى تيار مصعد **أثناء** النبضة ليبقى SCR مقدوحاً.\n- $I_H \\approx 7\\,\\text{mA}$: تيار **الإمساك**، تحته ينحجب SCR المقدوح.\n\nدائماً $I_L > I_H$.\n\n[مثال : حمل بـ $5\\,\\text{mA}$ فقط: تحت $I_L = 10\\,\\text{mA}$ يعود SCR إلى الحجب بمجرّد انتهاء النبضة، حتى مع قيادة جيّدة.]\n\n[للتذكّر : للتعلّق يجب أن يتجاوز تيار المصعد $I_L$؛ وللبقاء متعلّقاً $I_H$.]",
        en: "### Three currents to know (BT151)\n- $I_{GT} \\approx 2\\,\\text{mA}$: gate current to fire, at $V_{GT} \\approx 0.6\\,\\text{V}$.\n- $I_L \\approx 10\\,\\text{mA}$: **latching** current, the minimum anode current **during** the pulse for the SCR to stay on.\n- $I_H \\approx 7\\,\\text{mA}$: **holding** current, below which an SCR that is on turns off.\n\nAlways $I_L > I_H$.\n\n[Example : a load of only $5\\,\\text{mA}$: below $I_L = 10\\,\\text{mA}$, the SCR drops out as soon as the pulse ends, even when driven properly.]\n\n[Key point : to latch, anode current must exceed $I_L$; to stay latched, $I_H$.]",
      },
      {
        fr: "### Comment l’éteindre ?\nEn continu, la gâchette ne peut **pas** bloquer un SCR classique. Il faut faire passer $I_A$ sous $I_H$ : couper l’alimentation, court-circuiter A–K un instant, ou attendre le passage par zéro en alternatif (chapitre 3).\n\n[Exemple : SCR en continu sur une lampe de $120\\,\\text{mA}$ : un bouton-poussoir entre A et K, pressé un instant, annule $I_A$ et l’éteint.]\n\n[À retenir : on l’éteint en coupant son courant, jamais par la gâchette.]",
        ar: "### كيف نطفئه؟\nفي التيار المستمر لا تستطيع البوابة حجب SCR عادي. يجب إنزال $I_A$ تحت $I_H$: قطع التغذية، أو تقصير A–K لحظة، أو انتظار المرور بالصفر في المتناوب (الفصل 3).\n\n[مثال : SCR على تيار مستمر مع مصباح $120\\,\\text{mA}$: زرّ ضاغط بين A وK، يُضغط لحظة، يلغي $I_A$ ويطفئه.]\n\n[للتذكّر : نطفئه بقطع تياره، لا بالبوابة أبداً.]",
        en: "### How do you turn it off?\nOn DC, the gate **cannot** turn a standard SCR off. $I_A$ must fall below $I_H$: cut the supply, short A–K for an instant, or wait for the zero crossing on AC (chapter 3).\n\n[Example : an SCR on DC driving a $120\\,\\text{mA}$ lamp: a push-button across A and K, pressed for an instant, cancels $I_A$ and turns it off.]\n\n[Key point : you turn it off by removing its current, never via the gate.]",
      },
    ],
    formula: '$I_A = \\dfrac{E - V_T}{R} \\quad \\cdot \\quad \\text{amorçage si } I_G \\geq I_{GT} \\text{ et } I_A \\geq I_L \\quad \\cdot \\quad \\text{blocage si } I_A < I_H$',
    formulaVars: [
      { symbol: '$E$', meaning: t('Tension d’alimentation', 'جهد التغذية', 'Supply voltage'), unit: '$\\text{V}$' },
      { symbol: '$V_T$', meaning: t('Chute à l’état passant', 'هبوط الجهد في حالة التوصيل', 'On-state drop'), unit: '$\\approx 1\\,\\text{V}$' },
      { symbol: '$I_L$', meaning: t('Courant d’accrochage', 'تيار التعلّق', 'Latching current'), unit: '$\\text{mA}$' },
      { symbol: '$I_H$', meaning: t('Courant de maintien', 'تيار الإمساك', 'Holding current'), unit: '$\\text{mA}$' },
    ],
    examples: [
      {
        id: 'scr-latch',
        pageRef: 'Ex. 1.1',
        title: t('Une lampe qui reste allumée', 'مصباح يبقى مشتعلاً', 'A Lamp That Stays On'),
        summary: t(
          '$12\\,\\text{V}$, lampe de $60\\,\\Omega$ : une impulsion de $5\\,\\text{mA}$ amorce le SCR, $I_A = 183\\,\\text{mA}$ et la lampe reste allumée après l’impulsion.',
          '$12\\,\\text{V}$ ومصباح $60\\,\\Omega$: نبضة $5\\,\\text{mA}$ تقدح SCR فيصبح $I_A = 183\\,\\text{mA}$ ويبقى المصباح مشتعلاً بعد النبضة.',
          '$12\\,\\text{V}$, $60\\,\\Omega$ lamp: a $5\\,\\text{mA}$ pulse fires the SCR, $I_A = 183\\,\\text{mA}$ and the lamp stays lit after the pulse.'
        ),
        howItWorks: t(
          '1. Avant l’impulsion : SCR bloqué, $I_A \\approx 0$.\n2. Impulsion : $I_G = 5\\,\\text{mA} > I_{GT} = 2\\,\\text{mA}$.\n3. $I_A = (12 - 1)/60 = 183\\,\\text{mA}$, bien au-dessus de $I_L$ : il s’accroche.\n4. Relâchez : la lampe ($\\approx 2\\,\\text{W}$) reste allumée. Seul **Réarmer** l’éteint.',
          '1. قبل النبضة: SCR محجوب و$I_A \\approx 0$.\n2. النبضة: $I_G = 5\\,\\text{mA} > I_{GT} = 2\\,\\text{mA}$.\n3. $I_A = (12 - 1)/60 = 183\\,\\text{mA}$، أعلى بكثير من $I_L$: يتعلّق.\n4. اترك الزر: يبقى المصباح ($\\approx 2\\,\\text{W}$) مشتعلاً. لا يطفئه إلا **إعادة التسليح**.',
          '1. Before the pulse: SCR off, $I_A \\approx 0$.\n2. Pulse: $I_G = 5\\,\\text{mA} > I_{GT} = 2\\,\\text{mA}$.\n3. $I_A = (12 - 1)/60 = 183\\,\\text{mA}$, well above $I_L$: it latches.\n4. Release: the lamp ($\\approx 2\\,\\text{W}$) stays on. Only **Reset** turns it off.'
        ),
        components: ['E = 12 V', 'BT151', 'R = 60 Ω', 'I_G = 5 mA'],
      },
      {
        id: 'scr-holding',
        pageRef: 'Ex. 1.2',
        title: t('Trop peu de courant pour s’accrocher', 'تيار أضعف من أن يتعلّق', 'Too Little Current to Latch'),
        summary: t(
          'Avec $1{,}5\\,\\text{k}\\Omega$, $I_A = 7{,}3\\,\\text{mA}$ : au-dessus de $I_H$ mais sous $I_L$. Le SCR conduit pendant l’impulsion puis se bloque.',
          'مع $1.5\\,\\text{k}\\Omega$ يكون $I_A = 7.3\\,\\text{mA}$: أعلى من $I_H$ لكن تحت $I_L$. يوصل SCR أثناء النبضة ثم ينحجب.',
          'With $1.5\\,\\text{k}\\Omega$, $I_A = 7.3\\,\\text{mA}$: above $I_H$ but below $I_L$. The SCR conducts during the pulse, then turns off.'
        ),
        howItWorks: t(
          '- $I_A = 11/1500 = 7{,}33\\,\\text{mA} < I_L = 10\\,\\text{mA}$ : l’impulsion ne suffit pas à lancer la boucle interne.\n- Descendez à $1\\,\\text{k}\\Omega$ : $11\\,\\text{mA}$, il s’accroche.\n- Une fois accroché, remontez à $1{,}8\\,\\text{k}\\Omega$ : $6{,}1\\,\\text{mA} < I_H$, il se bloque.\n\nC’est l’hystérésis $I_L / I_H$.',
          '- $I_A = 11/1500 = 7.33\\,\\text{mA} < I_L = 10\\,\\text{mA}$: النبضة لا تكفي لإطلاق الحلقة الداخلية.\n- انزل إلى $1\\,\\text{k}\\Omega$: $11\\,\\text{mA}$ فيتعلّق.\n- بعد التعلّق ارفع إلى $1.8\\,\\text{k}\\Omega$: $6.1\\,\\text{mA} < I_H$ فينحجب.\n\nهذه هي التخلّفية $I_L / I_H$.',
          '- $I_A = 11/1500 = 7.33\\,\\text{mA} < I_L = 10\\,\\text{mA}$: the pulse cannot start the internal loop.\n- Go down to $1\\,\\text{k}\\Omega$: $11\\,\\text{mA}$, it latches.\n- Once latched, go up to $1.8\\,\\text{k}\\Omega$: $6.1\\,\\text{mA} < I_H$, it turns off.\n\nThat is the $I_L / I_H$ hysteresis.'
        ),
        components: ['E = 12 V', 'BT151', 'R = 1,5 kΩ'],
      },
    ],
    prediction: {
      question: t(
        'Un SCR est amorcé et alimente une charge en continu. On supprime le courant de gâchette. Que se passe-t-il ?',
        'SCR مقدوح يغذّي حملاً بتيار مستمر. نزيل تيار البوابة. ماذا يحدث؟',
        'An SCR is on and feeds a load from DC. The gate current is removed. What happens?'
      ),
      options: [
        t('Il se bloque immédiatement', 'ينحجب فوراً', 'It turns off immediately'),
        t('Il reste conducteur tant que $I_A > I_H$', 'يبقى موصلاً ما دام $I_A > I_H$', 'It stays on as long as $I_A > I_H$'),
        t('Il conduit à moitié', 'يوصل بالنصف', 'It conducts halfway'),
      ],
      correctIndex: 1,
      explanation: t(
        '**La gâchette amorce, elle n’entretient pas.** La boucle PNP/NPN s’auto-alimente tant que le courant d’anode dépasse $I_H$.',
        '**البوابة تقدح ولا تُبقي.** حلقة PNP/NPN تغذّي نفسها ما دام تيار المصعد يتجاوز $I_H$.',
        '**The gate fires, it does not sustain.** The PNP/NPN loop feeds itself as long as the anode current exceeds $I_H$.'
      ),
    },
    teacherNote: t(
      '**Conseil pédagogique.** Faites trouver expérimentalement la valeur de $R$ où l’impulsion cesse d’accrocher ($\\approx 1{,}1\\,\\text{k}\\Omega$), puis celle où le SCR accroché lâche ($\\approx 1{,}57\\,\\text{k}\\Omega$) : deux seuils différents.',
      '**نصيحة تربوية.** اطلب إيجاد قيمة $R$ التي تتوقّف عندها النبضة عن التعليق ($\\approx 1.1\\,\\text{k}\\Omega$) تجريبياً، ثم القيمة التي يُفلت عندها SCR المتعلّق ($\\approx 1.57\\,\\text{k}\\Omega$): عتبتان مختلفتان.',
      '**Teaching tip.** Have students find the $R$ where the pulse stops latching ($\\approx 1.1\\,\\text{k}\\Omega$), then where a latched SCR drops out ($\\approx 1.57\\,\\text{k}\\Omega$): two different thresholds.'
    ),
  },
  // ------------------------------------------------------------------ 2
  {
    id: 2,
    slug: 'iv-params',
    pageRef: 'Ch. 2 · Caractéristique',
    title: t('La caractéristique courant-tension', 'مميّزة التيار والجهد', 'The Current-Voltage Characteristic'),
    subtitle: t(
      'Bloqué, le thyristor tient la tension jusqu’à son **retournement** $V_{BO}$ ; passant, il ne laisse qu’environ $1\\,\\text{V}$ à ses bornes. Le courant de gâchette abaisse $V_{BO}$.',
      'في حالة الحجب يتحمّل الثايرستور الجهد حتى **الانقلاب** $V_{BO}$؛ وفي التوصيل لا يترك إلا نحو $1\\,\\text{V}$ بين طرفيه. ويخفض تيار البوابة $V_{BO}$.',
      'When off, the thyristor holds off the voltage up to its **breakover** $V_{BO}$; when on, only about $1\\,\\text{V}$ remains across it. Gate current lowers $V_{BO}$.'
    ),
    analogyTitle: t('La digue et la brèche', 'السدّ والثغرة', 'The Dam and the Breach'),
    analogyText: t(
      'Une digue retient l’eau jusqu’à une certaine hauteur.\n\n- Au-delà ($V_{BO}$), elle cède : l’eau passe en grand et le niveau tombe.\n- La gâchette, c’est creuser une petite rigole : la digue cède bien plus tôt.\n- Une fois la brèche ouverte, elle reste ouverte tant que l’eau coule.',
      'سدّ يحجز الماء حتى ارتفاع معيّن.\n\n- فوقه ($V_{BO}$) ينهار: يمرّ الماء بغزارة وينخفض المستوى.\n- البوابة هي حفر ساقية صغيرة: ينهار السدّ أبكر بكثير.\n- وما إن تنفتح الثغرة حتى تبقى مفتوحة ما دام الماء يجري.',
      'A dam holds water up to a certain height.\n\n- Above that ($V_{BO}$), it gives way: water rushes through and the level drops.\n- The gate is like digging a small channel: the dam gives way much sooner.\n- Once the breach is open, it stays open while water flows.'
    ),
    theory: [
      {
        fr: "### Trois zones\n- **Blocage inverse** : seul un courant de fuite passe, jusqu’à l’avalanche (à éviter).\n- **Blocage direct** : idem, jusqu’à $V_{BO}$.\n- **Conduction** : après le retournement, la tension s’effondre à $V_T \\approx 1\\,\\text{V}$ et le courant n’est limité que par la charge.\n\n[Exemple : passant à $10\\,\\text{A}$ : environ $1\\,\\text{V}$ à ses bornes, donc $\\approx 10\\,\\text{W}$ à évacuer.]\n\n[À retenir : passant, il garde $\\approx 1\\,\\text{V}$ ; c’est la charge qui fixe le courant.]",
        ar: "### ثلاث مناطق\n- **الحجب العكسي**: لا يمرّ إلا تيار تسرّب حتى الانهيار (يجب تجنّبه).\n- **الحجب المباشر**: كذلك حتى $V_{BO}$.\n- **التوصيل**: بعد الانقلاب ينهار الجهد إلى $V_T \\approx 1\\,\\text{V}$ ولا يحدّ التيارَ إلا الحمل.\n\n[مثال : في التوصيل عند $10\\,\\text{A}$: نحو $1\\,\\text{V}$ بين طرفيه، إذن $\\approx 10\\,\\text{W}$ يجب تصريفها.]\n\n[للتذكّر : في التوصيل يحافظ على $\\approx 1\\,\\text{V}$؛ والحمل هو الذي يحدّد التيار.]",
        en: "### Three regions\n- **Reverse blocking**: only leakage flows, up to avalanche (to be avoided).\n- **Forward blocking**: likewise, up to $V_{BO}$.\n- **Conduction**: after breakover the voltage collapses to $V_T \\approx 1\\,\\text{V}$ and only the load limits the current.\n\n[Example : conducting $10\\,\\text{A}$: about $1\\,\\text{V}$ across it, so $\\approx 10\\,\\text{W}$ to get rid of.]\n\n[Key point : when on, it holds $\\approx 1\\,\\text{V}$; the load sets the current.]",
      },
      {
        fr: "### Le rôle de la gâchette\nPlus $I_G$ est grand, plus $V_{BO}$ est bas. Avec $I_G \\geq I_{GT}$, le retournement a lieu dès quelques volts : c’est le fonctionnement normal. Amorcer par dépassement de $V_{BO}$ sans gâchette est un **défaut** pour un SCR, mais c’est le principe même du DIAC (chapitre 4).\n\n[Exemple : un BT151-500 voit une pointe au-delà de $500\\,\\text{V}$ : il s’amorce sans ordre de gâchette.]\n\n[À retenir : la gâchette abaisse $V_{BO}$ ; un amorçage par surtension est un défaut.]",
        ar: "### دور البوابة\nكلّما كبر $I_G$ انخفض $V_{BO}$. ومع $I_G \\geq I_{GT}$ يحدث الانقلاب منذ بضعة فولطات: هذا هو التشغيل العادي. أما القدح بتجاوز $V_{BO}$ دون بوابة فهو **عيب** في SCR، لكنه مبدأ DIAC نفسه (الفصل 4).\n\n[مثال : BT151-500 يتلقّى ذروة تفوق $500\\,\\text{V}$: فيُقدَح دون أمر من البوابة.]\n\n[للتذكّر : البوابة تخفّض $V_{BO}$؛ والقدح بفرط الجهد عطل.]",
        en: "### The role of the gate\nThe larger $I_G$, the lower $V_{BO}$. With $I_G \\geq I_{GT}$, breakover happens at a few volts: that is normal operation. Firing by exceeding $V_{BO}$ without a gate is a **fault** for an SCR, but it is the very principle of the DIAC (chapter 4).\n\n[Example : a BT151-500 sees a spike above $500\\,\\text{V}$: it fires with no gate command.]\n\n[Key point : the gate lowers $V_{BO}$; firing by overvoltage is a fault.]",
      },
      {
        fr: "### Le TRIAC : un SCR dans les deux sens\nLe TRIAC équivaut à deux SCR tête-bêche avec une gâchette commune. Sa caractéristique est **symétrique** : il conduit dans les deux sens, ses bornes s’appellent MT1, MT2 et G.\n\n[Exemple : sur le $230\\,\\text{V}$, une lampe commandée par un SCR reçoit une alternance sur deux ; par un TRIAC, les deux.]\n\n[À retenir : TRIAC = commande de l’alternatif complet.]",
        ar: "### TRIAC: SCR في الاتجاهين\nيكافئ TRIAC ثايرستورين متعاكسين ببوابة مشتركة. مميّزته **متناظرة**: يوصل في الاتجاهين، وأطرافه MT1 و MT2 و G.\n\n[مثال : على $230\\,\\text{V}$ يتلقّى مصباح يقوده SCR نصف موجة من اثنين؛ ومع TRIAC يتلقّى الاثنين.]\n\n[للتذكّر : TRIAC = التحكّم في التيار المتناوب كاملاً.]",
        en: "### The TRIAC: an SCR both ways\nThe TRIAC is equivalent to two back-to-back SCRs with a common gate. Its characteristic is **symmetrical**: it conducts both ways; its pins are MT1, MT2 and G.\n\n[Example : on $230\\,\\text{V}$, a lamp driven by an SCR gets one half-cycle in two; by a TRIAC, both.]\n\n[Key point : TRIAC = control of the full AC wave.]",
      },
    ],
    formula: '$V_{BO}(I_G) \\searrow \\text{ quand } I_G \\nearrow \\quad \\cdot \\quad V_T \\approx 1\\,\\text{V} \\quad \\cdot \\quad P_T \\approx V_T \\cdot I_A$',
    formulaVars: [
      { symbol: '$V_{BO}$', meaning: t('Tension de retournement', 'جهد الانقلاب', 'Breakover voltage'), unit: '$\\text{V}$' },
      { symbol: '$I_G$', meaning: t('Courant de gâchette', 'تيار البوابة', 'Gate current'), unit: '$\\text{mA}$' },
      { symbol: '$V_T$', meaning: t('Tension à l’état passant', 'جهد حالة التوصيل', 'On-state voltage'), unit: '$\\text{V}$' },
    ],
    examples: [
      {
        id: 'iv-scr-gate',
        pageRef: 'Ex. 2.1',
        title: t('SCR : $V_{BO}$ abaissée par la gâchette', 'SCR: $V_{BO}$ تنخفض بالبوابة', 'SCR: $V_{BO}$ Lowered by the Gate'),
        summary: t(
          'Sans gâchette, le BT151 tient environ $700\\,\\text{V}$. Avec $I_G = 1\\,\\text{mA}$ (la moitié de $I_{GT}$), le modèle donne $V_{BO} \\approx 350\\,\\text{V}$.',
          'دون بوابة يتحمّل BT151 نحو $700\\,\\text{V}$. ومع $I_G = 1\\,\\text{mA}$ (نصف $I_{GT}$) يعطي النموذج $V_{BO} \\approx 350\\,\\text{V}$.',
          'With no gate current, the BT151 holds about $700\\,\\text{V}$. With $I_G = 1\\,\\text{mA}$ (half of $I_{GT}$), the model gives $V_{BO} \\approx 350\\,\\text{V}$.'
        ),
        howItWorks: t(
          '- Faites varier $I_G$ de $0$ à $2\\,\\text{mA}$ : le genou de la courbe glisse vers la gauche.\n- À $I_G = I_{GT}$, il n’y a presque plus de zone de blocage direct.\n- Le modèle linéaire du simulateur est pédagogique : la vraie courbe dépend de la température.',
          '- غيّر $I_G$ من $0$ إلى $2\\,\\text{mA}$: تنزلق ركبة المنحنى نحو اليسار.\n- عند $I_G = I_{GT}$ لا تبقى تقريباً منطقة حجب مباشر.\n- النموذج الخطّي في المحاكي تعليمي: المنحنى الحقيقي يتعلّق بالحرارة.',
          '- Vary $I_G$ from $0$ to $2\\,\\text{mA}$: the knee of the curve slides to the left.\n- At $I_G = I_{GT}$, there is almost no forward-blocking region left.\n- The simulator’s linear model is a teaching aid: the real curve depends on temperature.'
        ),
        components: ['BT151', 'I_G = 1 mA'],
      },
      {
        id: 'iv-triac',
        pageRef: 'Ex. 2.2',
        title: t('TRIAC : une courbe symétrique', 'TRIAC: منحنى متناظر', 'TRIAC: a Symmetrical Curve'),
        summary: t(
          'Le BT136-600 retourne vers $\\pm 650\\,\\text{V}$ sans gâchette et conduit dans les deux quadrants de la caractéristique.',
          'ينقلب BT136-600 نحو $\\pm 650\\,\\text{V}$ دون بوابة ويوصل في ربعي المميّزة.',
          'The BT136-600 breaks over near $\\pm 650\\,\\text{V}$ without gate current and conducts in both quadrants of the characteristic.'
        ),
        howItWorks: t(
          '- Comparez avec le SCR : la branche négative n’est plus un blocage, c’est une copie de la branche positive.\n- Basculez sur **DIAC** puis **SIDAC** : même forme, mais à $32\\,\\text{V}$ et $120\\,\\text{V}$, sans gâchette.',
          '- قارن مع SCR: لم يعد الفرع السالب حجباً بل نسخة من الفرع الموجب.\n- انتقل إلى **DIAC** ثم **SIDAC**: الشكل نفسه لكن عند $32\\,\\text{V}$ و $120\\,\\text{V}$ ودون بوابة.',
          '- Compare with the SCR: the negative branch is no longer blocking but a copy of the positive one.\n- Switch to **DIAC** then **SIDAC**: same shape, but at $32\\,\\text{V}$ and $120\\,\\text{V}$, with no gate.'
        ),
        components: ['BT136-600', 'I_G = 0'],
      },
    ],
    prediction: {
      question: t(
        'Un SCR bloqué voit sa tension directe monter jusqu’à $V_{BO}$ sans courant de gâchette. Que se passe-t-il ?',
        'SCR محجوب يرتفع جهده المباشر حتى $V_{BO}$ دون تيار بوابة. ماذا يحدث؟',
        'An SCR that is off sees its forward voltage rise to $V_{BO}$ with no gate current. What happens?'
      ),
      options: [
        t('Il est détruit instantanément', 'يتلف فوراً', 'It is destroyed instantly'),
        t('Il reste bloqué', 'يبقى محجوباً', 'It stays off'),
        t('Il s’amorce de lui-même', 'يُقدح وحده', 'It turns on by itself'),
      ],
      correctIndex: 2,
      explanation: t(
        '**Il se retourne et devient passant.** Ce n’est pas destructif en soi, mais c’est un amorçage non commandé : on dimensionne $V_{DRM}$ au-dessus de la crête du réseau ($325\\,\\text{V}$ pour $230\\,\\text{V}$).',
        '**ينقلب ويصبح موصلاً.** ليس ذلك متلفاً في ذاته لكنه قدح غير متحكَّم فيه: نختار $V_{DRM}$ أعلى من ذروة الشبكة ($325\\,\\text{V}$ لـ $230\\,\\text{V}$).',
        '**It breaks over and turns on.** Not destructive in itself, but uncontrolled: $V_{DRM}$ is chosen above the mains peak ($325\\,\\text{V}$ for $230\\,\\text{V}$).'
      ),
    },
    teacherNote: t(
      '**Conseil pédagogique.** Faites lire la référence : BT136-**600** signifie $V_{DRM} = 600\\,\\text{V}$. Pour le réseau $230\\,\\text{V}$, on prend au moins $600\\,\\text{V}$ pour encaisser les surtensions.',
      '**نصيحة تربوية.** اطلب قراءة المرجع: BT136-**600** تعني $V_{DRM} = 600\\,\\text{V}$. ولشبكة $230\\,\\text{V}$ نأخذ $600\\,\\text{V}$ على الأقل لتحمّل الجهود الزائدة.',
      '**Teaching tip.** Have students decode the part number: BT136-**600** means $V_{DRM} = 600\\,\\text{V}$. On $230\\,\\text{V}$ mains, use at least $600\\,\\text{V}$ to absorb surges.'
    ),
  },
  // ------------------------------------------------------------------ 3
  {
    id: 3,
    slug: 'scr-ac',
    pageRef: 'Ch. 3 · SCR en alternatif',
    title: t('Le SCR sur le secteur : redressement commandé', 'SCR على الشبكة: تقويم متحكَّم فيه', 'The SCR on Mains: Controlled Rectification'),
    subtitle: t(
      'En alternatif, le courant repasse par zéro à chaque alternance : le SCR se **bloque tout seul**. En choisissant l’**angle d’amorçage** $\\alpha$, on règle la puissance.',
      'في المتناوب يمرّ التيار بالصفر في كل نصف موجة: فـ **ينحجب SCR وحده**. وباختيار **زاوية القدح** $\\alpha$ نضبط القدرة.',
      'On AC, the current returns to zero every half-cycle: the SCR **turns off by itself**. By choosing the **firing angle** $\\alpha$, you set the power.'
    ),
    analogyTitle: t('Le clapet anti-retour à ouverture retardée', 'صمّام عدم رجوع يُفتح متأخّراً', 'The Delayed Check Valve'),
    analogyText: t(
      'L’eau va et vient dans un tuyau.\n\n- Le clapet ne laisse passer que l’aller.\n- On peut en plus attendre avant de l’ouvrir : plus on attend ($\\alpha$ grand), moins d’eau passe.\n- Au retour, il se referme tout seul.',
      'يذهب الماء ويعود في أنبوب.\n\n- لا يسمح الصمّام إلا بالذهاب.\n- ويمكننا أيضاً الانتظار قبل فتحه: كلّما انتظرنا ($\\alpha$ كبيرة) مرّ ماء أقلّ.\n- وعند العودة ينغلق وحده.',
      'Water flows back and forth in a pipe.\n\n- The valve lets only the forward flow through.\n- You can also wait before opening it: the longer you wait (large $\\alpha$), the less water passes.\n- On the way back, it closes by itself.'
    ),
    theory: [
      {
        fr: "### L’angle d’amorçage\nL’alternance positive dure $180°$ ($10\\,\\text{ms}$ à $50\\,\\text{Hz}$). On envoie l’impulsion au bout de l’angle $\\alpha$ : le SCR conduit de $\\alpha$ à $180°$, puis se bloque au zéro de courant. L’alternance négative est toujours bloquée.\n\n[Exemple : à $50\\,\\text{Hz}$, $1\\,\\text{ms}$ vaut $18°$ : $\\alpha = 90°$ correspond à une impulsion $5\\,\\text{ms}$ après le zéro.]\n\n[À retenir : retarder l’impulsion = moins de tension dans la charge.]",
        ar: "### زاوية القدح\nيدوم النصف الموجب $180°$ ($10\\,\\text{ms}$ عند $50\\,\\text{Hz}$). نرسل النبضة عند الزاوية $\\alpha$: يوصل SCR من $\\alpha$ إلى $180°$ ثم ينحجب عند صفر التيار. ويبقى النصف السالب محجوباً دائماً.\n\n[مثال : عند $50\\,\\text{Hz}$ تساوي $1\\,\\text{ms}$ زاوية $18°$: $\\alpha = 90°$ توافق نبضة بعد $5\\,\\text{ms}$ من الصفر.]\n\n[للتذكّر : تأخير النبضة = جهد أقلّ في الحمل.]",
        en: "### The firing angle\nThe positive half-cycle lasts $180°$ ($10\\,\\text{ms}$ at $50\\,\\text{Hz}$). The pulse is sent at angle $\\alpha$: the SCR conducts from $\\alpha$ to $180°$, then turns off at current zero. The negative half-cycle is always blocked.\n\n[Example : at $50\\,\\text{Hz}$, $1\\,\\text{ms}$ equals $18°$: $\\alpha = 90°$ means a pulse $5\\,\\text{ms}$ after the zero crossing.]\n\n[Key point : delaying the pulse = less voltage in the load.]",
      },
      {
        fr: "### Valeurs moyenne et efficace\n$$V_{moy} = \\dfrac{\\hat V}{2\\pi}(1 + \\cos\\alpha)$$\n$$P = \\dfrac{P_{max}}{2}\\left[1 - \\dfrac{\\alpha}{\\pi} + \\dfrac{\\sin 2\\alpha}{2\\pi}\\right]$$\noù $P_{max} = V^2/R$ en pleine onde. Même à $\\alpha = 0$, un SCR ne donne que **la moitié** de la puissance.\n\n[Exemple : $\\hat V = 325\\,\\text{V}$ : $V_{moy} = 103\\,\\text{V}$ à $\\alpha = 0$, $52\\,\\text{V}$ à $\\alpha = 90°$ ; la puissance tombe alors à $P_{max}/4$.]\n\n[À retenir : un SCR seul plafonne à $50\\,\\%$ de la puissance.]",
        ar: "### القيمتان المتوسطة والفعّالة\n$$V_{moy} = \\dfrac{\\hat V}{2\\pi}(1 + \\cos\\alpha)$$\n$$P = \\dfrac{P_{max}}{2}\\left[1 - \\dfrac{\\alpha}{\\pi} + \\dfrac{\\sin 2\\alpha}{2\\pi}\\right]$$\nحيث $P_{max} = V^2/R$ في الموجة الكاملة. حتى عند $\\alpha = 0$ لا يعطي SCR إلا **نصف** القدرة.\n\n[مثال : $\\hat V = 325\\,\\text{V}$: $V_{moy} = 103\\,\\text{V}$ عند $\\alpha = 0$ و$52\\,\\text{V}$ عند $\\alpha = 90°$؛ فتنخفض القدرة إلى $P_{max}/4$.]\n\n[للتذكّر : SCR وحده لا يتجاوز $50\\,\\%$ من القدرة.]",
        en: "### Average and RMS values\n$$V_{avg} = \\dfrac{\\hat V}{2\\pi}(1 + \\cos\\alpha)$$\n$$P = \\dfrac{P_{max}}{2}\\left[1 - \\dfrac{\\alpha}{\\pi} + \\dfrac{\\sin 2\\alpha}{2\\pi}\\right]$$\nwhere $P_{max} = V^2/R$ at full wave. Even at $\\alpha = 0$, an SCR gives only **half** the power.\n\n[Example : $\\hat V = 325\\,\\text{V}$: $V_{moy} = 103\\,\\text{V}$ at $\\alpha = 0$, $52\\,\\text{V}$ at $\\alpha = 90°$; power then falls to $P_{max}/4$.]\n\n[Key point : an SCR alone tops out at $50\\,\\%$ of the power.]",
      },
      {
        fr: "### Une composante continue\nLe courant ne circule que dans un sens : il a une **valeur moyenne non nulle**. Sur un transformateur ou un moteur alternatif, c’est à proscrire ; sur une résistance chauffante, c’est acceptable.\n\n[Sécurité : ces montages sont au potentiel du secteur. Simulation uniquement, pas de manipulation sans encadrement.]\n\n[À retenir : SCR seul = courant continu dans la charge : jamais sur un transformateur.]",
        ar: "### مركّبة مستمرّة\nلا يجري التيار إلا في اتجاه واحد: له **قيمة متوسطة غير معدومة**. على محوّل أو محرّك متناوب يجب منع ذلك؛ وعلى مقاومة تسخين فهو مقبول.\n\n[السلامة: هذه التراكيب على كمون الشبكة. محاكاة فقط، ولا تعامل دون إشراف.]\n\n[للتذكّر : SCR وحده = تيار مستمر في الحمل: لا على محوّل أبداً.]",
        en: "### A DC component\nCurrent flows one way only: it has a **non-zero average**. On a transformer or an AC motor this must be avoided; on a heating element it is acceptable.\n\n[Safety: these circuits are at mains potential. Simulation only, no hands-on work without supervision.]\n\n[Key point : SCR alone = DC in the load: never on a transformer.]",
      },
    ],
    formula: '$V_{moy} = \\dfrac{\\hat V}{2\\pi}(1 + \\cos\\alpha) \\quad \\cdot \\quad P = \\dfrac{P_{max}}{2}\\left[1 - \\dfrac{\\alpha}{\\pi} + \\dfrac{\\sin 2\\alpha}{2\\pi}\\right]$',
    formulaVars: [
      { symbol: '$\\hat V$', meaning: t('Tension crête ($325\\,\\text{V}$)', 'جهد الذروة ($325\\,\\text{V}$)', 'Peak voltage ($325\\,\\text{V}$)'), unit: '$\\text{V}$' },
      { symbol: '$\\alpha$', meaning: t('Angle d’amorçage', 'زاوية القدح', 'Firing angle'), unit: '$°$' },
      { symbol: '$P_{max}$', meaning: t('Puissance en pleine onde', 'القدرة في الموجة الكاملة', 'Full-wave power'), unit: '$\\text{W}$' },
    ],
    examples: [
      {
        id: 'scr-ac-90',
        pageRef: 'Ex. 3.1',
        title: t('Amorçage à 90°', 'القدح عند 90°', 'Firing at 90°'),
        summary: t(
          'Radiateur de $1\\,\\text{kW}$ ($52{,}9\\,\\Omega$), $\\alpha = 90°$ : $V_{moy} = 51{,}8\\,\\text{V}$, $V_{eff} = 115\\,\\text{V}$, $P = 250\\,\\text{W}$.',
          'مدفأة $1\\,\\text{kW}$ ($52.9\\,\\Omega$) و $\\alpha = 90°$: $V_{moy} = 51.8\\,\\text{V}$ و $V_{eff} = 115\\,\\text{V}$ و $P = 250\\,\\text{W}$.',
          '$1\\,\\text{kW}$ heater ($52.9\\,\\Omega$), $\\alpha = 90°$: $V_{avg} = 51.8\\,\\text{V}$, $V_{rms} = 115\\,\\text{V}$, $P = 250\\,\\text{W}$.'
        ),
        howItWorks: t(
          '1. $\\hat V = 230\\sqrt 2 = 325\\,\\text{V}$.\n2. $V_{moy} = \\dfrac{325}{2\\pi}(1 + 0) = 51{,}8\\,\\text{V}$.\n3. $P = \\dfrac{1000}{2}[1 - 0{,}5 + 0] = 250\\,\\text{W}$ : un quart de la pleine onde.',
          '1. $\\hat V = 230\\sqrt 2 = 325\\,\\text{V}$.\n2. $V_{moy} = \\dfrac{325}{2\\pi}(1 + 0) = 51.8\\,\\text{V}$.\n3. $P = \\dfrac{1000}{2}[1 - 0.5 + 0] = 250\\,\\text{W}$: ربع الموجة الكاملة.',
          '1. $\\hat V = 230\\sqrt 2 = 325\\,\\text{V}$.\n2. $V_{avg} = \\dfrac{325}{2\\pi}(1 + 0) = 51.8\\,\\text{V}$.\n3. $P = \\dfrac{1000}{2}[1 - 0.5 + 0] = 250\\,\\text{W}$: a quarter of full wave.'
        ),
        components: ['230 V~', 'BT151-650', 'R = 52,9 Ω'],
      },
      {
        id: 'scr-ac-0',
        pageRef: 'Ex. 3.2',
        title: t('Amorçage à 0° : simple diode', 'القدح عند 0°: دايود بسيط', 'Firing at 0°: a Plain Diode'),
        summary: t(
          'À $\\alpha = 0$, le SCR se comporte comme une diode : $V_{moy} = 103{,}5\\,\\text{V}$ et $500\\,\\text{W}$, la moitié de $1\\,\\text{kW}$.',
          'عند $\\alpha = 0$ يتصرّف SCR كدايود: $V_{moy} = 103.5\\,\\text{V}$ و $500\\,\\text{W}$، نصف $1\\,\\text{kW}$.',
          'At $\\alpha = 0$, the SCR acts like a diode: $V_{avg} = 103.5\\,\\text{V}$ and $500\\,\\text{W}$, half of $1\\,\\text{kW}$.'
        ),
        howItWorks: t(
          '- $V_{moy} = \\hat V / \\pi = 103{,}5\\,\\text{V}$.\n- $V_{eff} = \\hat V / 2 = 163\\,\\text{V}$, d’où $P = 163^2/52{,}9 = 500\\,\\text{W}$.\n- Pour dépasser $50\\,\\%$, il faut piloter les deux alternances : c’est le rôle du TRIAC.',
          '- $V_{moy} = \\hat V / \\pi = 103.5\\,\\text{V}$.\n- $V_{eff} = \\hat V / 2 = 163\\,\\text{V}$، ومنه $P = 163^2/52.9 = 500\\,\\text{W}$.\n- لتجاوز $50\\,\\%$ يجب التحكّم في النصفين: هذا دور TRIAC.',
          '- $V_{avg} = \\hat V / \\pi = 103.5\\,\\text{V}$.\n- $V_{rms} = \\hat V / 2 = 163\\,\\text{V}$, hence $P = 163^2/52.9 = 500\\,\\text{W}$.\n- To exceed $50\\,\\%$, both half-cycles must be controlled: that is the TRIAC’s job.'
        ),
        components: ['230 V~', 'BT151-650', 'R = 52,9 Ω', 'α = 0°'],
      },
    ],
    prediction: {
      question: t(
        'Un SCR amorcé à $\\alpha = 0$ alimente un radiateur de $2\\,\\text{kW}$ (valeur en pleine onde). Quelle puissance reçoit-il ?',
        'SCR مقدوح عند $\\alpha = 0$ يغذّي مدفأة $2\\,\\text{kW}$ (في الموجة الكاملة). ما القدرة التي تتلقّاها؟',
        'An SCR fired at $\\alpha = 0$ feeds a $2\\,\\text{kW}$ heater (full-wave rating). What power does it receive?'
      ),
      options: [
        t('$2\\,\\text{kW}$', '$2\\,\\text{kW}$', '$2\\,\\text{kW}$'),
        t('$1\\,\\text{kW}$', '$1\\,\\text{kW}$', '$1\\,\\text{kW}$'),
        t('$1{,}41\\,\\text{kW}$', '$1.41\\,\\text{kW}$', '$1.41\\,\\text{kW}$'),
      ],
      correctIndex: 1,
      explanation: t(
        '**Une alternance sur deux : la moitié de l’énergie.** La puissance se moyenne sur le temps, et l’alternance négative est entièrement bloquée.',
        '**نصف موجة من اثنتين: نصف الطاقة.** القدرة تُحسب متوسّطاً على الزمن، والنصف السالب محجوب كلياً.',
        '**One half-cycle out of two: half the energy.** Power averages over time and the negative half-cycle is entirely blocked.'
      ),
    },
    teacherNote: t(
      '**Conseil pédagogique.** Piège classique : croire que $V_{eff} = 230/2$. Faites calculer $\\hat V / 2 = 163\\,\\text{V}$ et vérifier que $163^2 / R = P_{max} / 2$.',
      '**نصيحة تربوية.** فخّ شائع: الاعتقاد أن $V_{eff} = 230/2$. اطلب حساب $\\hat V / 2 = 163\\,\\text{V}$ والتحقّق من أن $163^2 / R = P_{max} / 2$.',
      '**Teaching tip.** Classic trap: thinking $V_{rms} = 230/2$. Have students compute $\\hat V / 2 = 163\\,\\text{V}$ and check that $163^2 / R = P_{max} / 2$.'
    ),
  },
  // ------------------------------------------------------------------ 4
  {
    id: 4,
    slug: 'diac-sidac',
    pageRef: 'Ch. 4 · DIAC & SIDAC',
    title: t('DIAC et SIDAC : des déclencheurs sans gâchette', 'DIAC و SIDAC: قادحات بلا بوابة', 'DIAC and SIDAC: Triggers Without a Gate'),
    subtitle: t(
      'Ils ne conduisent qu’au-delà de leur tension de retournement, dans les deux sens. Avec un condensateur et une résistance, ils forment un **oscillateur à relaxation**.',
      'لا يوصلان إلا فوق جهد انقلابهما، في الاتجاهين. ومع مكثّف ومقاومة يشكّلان **مذبذباً بالاسترخاء**.',
      'They conduct only above their breakover voltage, in both directions. With a capacitor and a resistor, they form a **relaxation oscillator**.'
    ),
    analogyTitle: t('Le seau basculant', 'الدلو القلّاب', 'The Tipping Bucket'),
    analogyText: t(
      'Un robinet remplit lentement un seau monté sur pivot.\n\n- Le robinet, c’est $R$ ; le seau, c’est $C$.\n- Quand le niveau atteint le seuil ($V_{BO}$), le seau bascule et se vide d’un coup.\n- Il se redresse et le cycle recommence : on obtient des impulsions régulières.',
      'صنبور يملأ ببطء دلواً مركّباً على محور.\n\n- الصنبور هو $R$؛ والدلو هو $C$.\n- حين يبلغ المستوى العتبة ($V_{BO}$) ينقلب الدلو ويفرغ دفعة واحدة.\n- ثم يستقيم وتبدأ الدورة من جديد: نحصل على نبضات منتظمة.',
      'A tap slowly fills a bucket on a pivot.\n\n- The tap is $R$; the bucket is $C$.\n- When the level reaches the threshold ($V_{BO}$), the bucket tips and empties at once.\n- It rights itself and the cycle starts again: regular pulses.'
    ),
    theory: [
      {
        fr: "### Le DIAC (DB3)\nDeux jonctions tête-bêche, **pas de gâchette**. Bloqué jusqu’à $V_{BO} \\approx 32\\,\\text{V}$, il bascule et sa tension chute d’environ $\\Delta V \\approx 5\\,\\text{V}$ (zone à résistance négative). Il n’est pas fait pour la puissance : son rôle est de fournir au TRIAC une **impulsion franche**.\n\n[Exemple : DB3 sur $C = 100\\,\\text{nF}$ : la chute de $5\\,\\text{V}$ libère $0{,}5\\,\\mu\\text{C}$ d’un coup dans la gâchette du TRIAC.]\n\n[À retenir : le DIAC est un déclencheur, pas un interrupteur de puissance.]",
        ar: "### DIAC (DB3)\nوصلتان متعاكستان، **بلا بوابة**. محجوب حتى $V_{BO} \\approx 32\\,\\text{V}$، ثم ينقلب وينخفض جهده بنحو $\\Delta V \\approx 5\\,\\text{V}$ (منطقة مقاومة سالبة). ليس للقدرة: دوره إعطاء TRIAC **نبضة واضحة**.\n\n[مثال : DB3 على $C = 100\\,\\text{nF}$: الهبوط بـ $5\\,\\text{V}$ يُطلق $0{,}5\\,\\mu\\text{C}$ دفعة واحدة في بوابة TRIAC.]\n\n[للتذكّر : الـ DIAC قادح لا مفتاح قدرة.]",
        en: "### The DIAC (DB3)\nTwo back-to-back junctions, **no gate**. Off up to $V_{BO} \\approx 32\\,\\text{V}$, it switches and its voltage drops by about $\\Delta V \\approx 5\\,\\text{V}$ (negative-resistance region). It is not a power device: its job is to give the TRIAC a **clean pulse**.\n\n[Example : a DB3 on $C = 100\\,\\text{nF}$: the $5\\,\\text{V}$ drop dumps $0.5\\,\\mu\\text{C}$ at once into the TRIAC gate.]\n\n[Key point : the DIAC is a trigger, not a power switch.]",
      },
      {
        fr: "### Le SIDAC (K1200)\nMême principe, mais il retombe presque à zéro ($V_{on} \\approx 1{,}1\\,\\text{V}$) et supporte des ampères. Il vide donc **presque tout** le condensateur : on s’en sert pour des allumeurs (lampes à décharge, brûleurs, clôtures électriques).\n\n[Exemple : $C = 1\\,\\mu\\text{F}$ chargé à $120\\,\\text{V}$ puis vidé jusqu’à $1{,}1\\,\\text{V}$ : $W \\approx 7{,}2\\,\\text{mJ}$ par impulsion.]\n\n[À retenir : le SIDAC vide presque tout le condensateur : idéal pour les allumeurs.]",
        ar: "### SIDAC (K1200)\nالمبدأ نفسه لكنه ينخفض إلى ما يقارب الصفر ($V_{on} \\approx 1.1\\,\\text{V}$) ويتحمّل أمبيرات. فيفرغ **تقريباً كلّ** المكثّف: يُستعمل في المُشعلات (مصابيح التفريغ، المواقد، الأسيجة الكهربائية).\n\n[مثال : $C = 1\\,\\mu\\text{F}$ مشحون إلى $120\\,\\text{V}$ ثم مُفرَغ حتى $1{,}1\\,\\text{V}$: $W \\approx 7{,}2\\,\\text{mJ}$ في كل نبضة.]\n\n[للتذكّر : الـ SIDAC يُفرغ المكثّف تقريباً كلّه: مثالي للمُشعِلات.]",
        en: "### The SIDAC (K1200)\nSame principle, but it drops almost to zero ($V_{on} \\approx 1.1\\,\\text{V}$) and handles amps. It therefore empties **almost all** of the capacitor: used in igniters (discharge lamps, burners, electric fences).\n\n[Example : $C = 1\\,\\mu\\text{F}$ charged to $120\\,\\text{V}$ then emptied down to $1.1\\,\\text{V}$: $W \\approx 7.2\\,\\text{mJ}$ per pulse.]\n\n[Key point : the SIDAC empties almost the whole capacitor: ideal for igniters.]",
      },
      {
        fr: "### Période de relaxation\nLe condensateur se charge de $V_{fin}$ (tension après décharge) à $V_{BO}$ à travers $R$ :\n$$T = RC \\ln\\dfrac{E - V_{fin}}{E - V_{BO}}$$\nCondition : $E > V_{BO}$, sinon $C$ n’atteint jamais le seuil. Énergie par impulsion : $W = \\tfrac12 C (V_{BO}^2 - V_{fin}^2)$.\n\n[Exemple : $E = 100\\,\\text{V}$, $R = 100\\,\\text{k}\\Omega$, $C = 100\\,\\text{nF}$, DB3 de $27$ à $32\\,\\text{V}$ : $T = 10\\,\\text{ms} \\times \\ln(73/68) \\approx 0{,}71\\,\\text{ms}$.]\n\n[À retenir : il faut $E > V_{BO}$, sinon l’oscillateur ne démarre jamais.]",
        ar: "### دور الاسترخاء\nيُشحن المكثّف من $V_{fin}$ (الجهد بعد التفريغ) إلى $V_{BO}$ عبر $R$:\n$$T = RC \\ln\\dfrac{E - V_{fin}}{E - V_{BO}}$$\nالشرط: $E > V_{BO}$، وإلا لا يبلغ $C$ العتبة أبداً. طاقة النبضة: $W = \\tfrac12 C (V_{BO}^2 - V_{fin}^2)$.\n\n[مثال : $E = 100\\,\\text{V}$ و$R = 100\\,\\text{k}\\Omega$ و$C = 100\\,\\text{nF}$ وDB3 من $27$ إلى $32\\,\\text{V}$: $T = 10\\,\\text{ms} \\times \\ln(73/68) \\approx 0{,}71\\,\\text{ms}$.]\n\n[للتذكّر : يجب $E > V_{BO}$، وإلا لا يبدأ المذبذب أبداً.]",
        en: "### Relaxation period\nThe capacitor charges from $V_{end}$ (voltage after discharge) to $V_{BO}$ through $R$:\n$$T = RC \\ln\\dfrac{E - V_{end}}{E - V_{BO}}$$\nCondition: $E > V_{BO}$, otherwise $C$ never reaches the threshold. Energy per pulse: $W = \\tfrac12 C (V_{BO}^2 - V_{end}^2)$.\n\n[Example : $E = 100\\,\\text{V}$, $R = 100\\,\\text{k}\\Omega$, $C = 100\\,\\text{nF}$, DB3 from $27$ to $32\\,\\text{V}$: $T = 10\\,\\text{ms} \\times \\ln(73/68) \\approx 0.71\\,\\text{ms}$.]\n\n[Key point : you need $E > V_{BO}$, otherwise the oscillator never starts.]",
      },
    ],
    formula: '$T = RC \\ln\\dfrac{E - V_{fin}}{E - V_{BO}} \\quad \\cdot \\quad f = \\dfrac{1}{T} \\quad \\cdot \\quad W = \\tfrac12 C\\,(V_{BO}^2 - V_{fin}^2)$',
    formulaVars: [
      { symbol: '$V_{BO}$', meaning: t('Retournement (DB3 : 32 V, K1200 : 120 V)', 'الانقلاب (DB3: 32 V، K1200: 120 V)', 'Breakover (DB3: 32 V, K1200: 120 V)'), unit: '$\\text{V}$' },
      { symbol: '$V_{fin}$', meaning: t('Tension de $C$ après décharge', 'جهد $C$ بعد التفريغ', 'Voltage on $C$ after discharge'), unit: '$\\text{V}$' },
      { symbol: '$RC$', meaning: t('Constante de temps', 'ثابت الزمن', 'Time constant'), unit: '$\\text{s}$' },
      { symbol: '$W$', meaning: t('Énergie par impulsion', 'طاقة النبضة', 'Energy per pulse'), unit: '$\\text{J}$' },
    ],
    examples: [
      {
        id: 'diac-relax',
        pageRef: 'Ex. 4.1',
        title: t('Oscillateur à DB3', 'مذبذب بـ DB3', 'DB3 Oscillator'),
        summary: t(
          '$E = 60\\,\\text{V}$, $R = 100\\,\\text{k}\\Omega$, $C = 100\\,\\text{nF}$ : $T = 1{,}64\\,\\text{ms}$, $f \\approx 609\\,\\text{Hz}$, $15\\,\\mu\\text{J}$ par impulsion.',
          '$E = 60\\,\\text{V}$ و $R = 100\\,\\text{k}\\Omega$ و $C = 100\\,\\text{nF}$: $T = 1.64\\,\\text{ms}$ و $f \\approx 609\\,\\text{Hz}$ و $15\\,\\mu\\text{J}$ لكل نبضة.',
          '$E = 60\\,\\text{V}$, $R = 100\\,\\text{k}\\Omega$, $C = 100\\,\\text{nF}$: $T = 1.64\\,\\text{ms}$, $f \\approx 609\\,\\text{Hz}$, $15\\,\\mu\\text{J}$ per pulse.'
        ),
        howItWorks: t(
          '1. $RC = 10\\,\\text{ms}$ ; après décharge, $V_{fin} = 32 - 5 = 27\\,\\text{V}$.\n2. $T = 10 \\ln\\dfrac{60 - 27}{60 - 32} = 10 \\ln 1{,}179 = 1{,}64\\,\\text{ms}$.\n3. $W = \\tfrac12 \\cdot 10^{-7}(32^2 - 27^2) = 14{,}8\\,\\mu\\text{J}$.\n\nDescendez $E$ à $32\\,\\text{V}$ : l’oscillation s’arrête.',
          '1. $RC = 10\\,\\text{ms}$؛ وبعد التفريغ $V_{fin} = 32 - 5 = 27\\,\\text{V}$.\n2. $T = 10 \\ln\\dfrac{60 - 27}{60 - 32} = 10 \\ln 1.179 = 1.64\\,\\text{ms}$.\n3. $W = \\tfrac12 \\cdot 10^{-7}(32^2 - 27^2) = 14.8\\,\\mu\\text{J}$.\n\nأنزل $E$ إلى $32\\,\\text{V}$: يتوقّف التذبذب.',
          '1. $RC = 10\\,\\text{ms}$; after discharge, $V_{end} = 32 - 5 = 27\\,\\text{V}$.\n2. $T = 10 \\ln\\dfrac{60 - 27}{60 - 32} = 10 \\ln 1.179 = 1.64\\,\\text{ms}$.\n3. $W = \\tfrac12 \\cdot 10^{-7}(32^2 - 27^2) = 14.8\\,\\mu\\text{J}$.\n\nLower $E$ to $32\\,\\text{V}$: oscillation stops.'
        ),
        components: ['E = 60 V', 'DB3', 'R = 100 kΩ', 'C = 100 nF'],
      },
      {
        id: 'sidac-relax',
        pageRef: 'Ex. 4.2',
        title: t('Allumeur à SIDAC', 'مُشعل بـ SIDAC', 'SIDAC Igniter'),
        summary: t(
          '$E = 200\\,\\text{V}$, $100\\,\\text{k}\\Omega$, $1\\,\\mu\\text{F}$, K1200 : $T = 90{,}6\\,\\text{ms}$ ($11\\,\\text{Hz}$) mais $7{,}2\\,\\text{mJ}$ par impulsion, 500 fois plus que le DIAC.',
          '$E = 200\\,\\text{V}$ و $100\\,\\text{k}\\Omega$ و $1\\,\\mu\\text{F}$ و K1200: $T = 90.6\\,\\text{ms}$ ($11\\,\\text{Hz}$) لكن $7.2\\,\\text{mJ}$ لكل نبضة، أي 500 مرة أكثر من DIAC.',
          '$E = 200\\,\\text{V}$, $100\\,\\text{k}\\Omega$, $1\\,\\mu\\text{F}$, K1200: $T = 90.6\\,\\text{ms}$ ($11\\,\\text{Hz}$) but $7.2\\,\\text{mJ}$ per pulse, 500 times more than the DIAC.'
        ),
        howItWorks: t(
          '- $C$ se vide jusqu’à environ $2\\,\\text{V}$ : $T = 0{,}1 \\ln\\dfrac{198}{80} = 90{,}6\\,\\text{ms}$.\n- $W = \\tfrac12 \\cdot 10^{-6}(120^2 - 2^2) \\approx 7{,}2\\,\\text{mJ}$.\n- Cette énergie, injectée dans le primaire d’un transformateur élévateur, produit l’étincelle.',
          '- يفرغ $C$ حتى نحو $2\\,\\text{V}$: $T = 0.1 \\ln\\dfrac{198}{80} = 90.6\\,\\text{ms}$.\n- $W = \\tfrac12 \\cdot 10^{-6}(120^2 - 2^2) \\approx 7.2\\,\\text{mJ}$.\n- هذه الطاقة، حين تُحقن في ابتدائي محوّل رافع، تولّد الشرارة.',
          '- $C$ empties down to about $2\\,\\text{V}$: $T = 0.1 \\ln\\dfrac{198}{80} = 90.6\\,\\text{ms}$.\n- $W = \\tfrac12 \\cdot 10^{-6}(120^2 - 2^2) \\approx 7.2\\,\\text{mJ}$.\n- Injected into the primary of a step-up transformer, this energy makes the spark.'
        ),
        components: ['E = 200 V', 'K1200', 'R = 100 kΩ', 'C = 1 µF'],
      },
    ],
    prediction: {
      question: t(
        'Un oscillateur à DB3 est alimenté en $30\\,\\text{V}$ continus. Que fait-il ?',
        'مذبذب بـ DB3 يُغذّى بـ $30\\,\\text{V}$ مستمر. ماذا يفعل؟',
        'A DB3 oscillator is supplied with $30\\,\\text{V}$ DC. What does it do?'
      ),
      options: [
        t('Il oscille plus lentement', 'يتذبذب أبطأ', 'It oscillates more slowly'),
        t('Il n’oscille pas', 'لا يتذبذب', 'It does not oscillate'),
        t('Il oscille plus vite', 'يتذبذب أسرع', 'It oscillates faster'),
      ],
      correctIndex: 1,
      explanation: t(
        '**$C$ tend vers $30\\,\\text{V}$ et n’atteint jamais $32\\,\\text{V}$.** Le DIAC ne bascule jamais : aucune impulsion.',
        '**يتّجه $C$ نحو $30\\,\\text{V}$ ولا يبلغ أبداً $32\\,\\text{V}$.** لا ينقلب DIAC أبداً: لا نبضة.',
        '**$C$ tends towards $30\\,\\text{V}$ and never reaches $32\\,\\text{V}$.** The DIAC never switches: no pulse.'
      ),
    },
    teacherNote: t(
      '**Conseil pédagogique.** Faites approcher $E$ de $V_{BO}$ par le haut : la période s’allonge sans limite ($\\ln$ d’un rapport qui tend vers l’infini). Bon exercice sur la charge exponentielle.',
      '**نصيحة تربوية.** اطلب تقريب $E$ من $V_{BO}$ من الأعلى: يطول الدور بلا حدّ ($\\ln$ نسبة تتّجه إلى اللانهاية). تمرين جيّد على الشحن الأسّي.',
      '**Teaching tip.** Have students bring $E$ down towards $V_{BO}$: the period grows without bound ($\\ln$ of a ratio tending to infinity). A good exercise on exponential charging.'
    ),
  },
  // ------------------------------------------------------------------ 5
  {
    id: 5,
    slug: 'triac-quadrants',
    pageRef: 'Ch. 5 · TRIAC',
    title: t('Le TRIAC et ses quatre quadrants', 'TRIAC وأرباعه الأربعة', 'The TRIAC and Its Four Quadrants'),
    subtitle: t(
      'Le TRIAC s’amorce avec une gâchette positive ou négative, quelle que soit la polarité de MT2. Mais les quatre combinaisons **n’ont pas la même sensibilité**.',
      'يُقدح TRIAC ببوابة موجبة أو سالبة مهما كانت قطبية MT2. لكن التركيبات الأربع **ليست بالحساسية نفسها**.',
      'The TRIAC fires with a positive or negative gate, whatever the polarity of MT2. But the four combinations **are not equally sensitive**.'
    ),
    analogyTitle: t('La porte battante', 'الباب المتأرجح', 'The Swing Door'),
    analogyText: t(
      'Une porte battante s’ouvre dans les deux sens.\n\n- On peut la débloquer en tirant ou en poussant le loquet.\n- Trois gestes sur quatre sont faciles ; le quatrième (Q4) demande beaucoup plus de force.\n- Bon réflexe : choisir un geste qui marche bien dans les deux sens (Q2 + Q3).',
      'باب متأرجح ينفتح في الاتجاهين.\n\n- يمكن فتح مزلاجه بالسحب أو بالدفع.\n- ثلاث حركات من أربع سهلة؛ والرابعة (Q4) تتطلّب قوة أكبر بكثير.\n- الصواب: اختيار حركة تنجح جيداً في الاتجاهين (Q2 + Q3).',
      'A swing door opens both ways.\n\n- You can release the latch by pulling or pushing.\n- Three moves out of four are easy; the fourth (Q4) takes much more force.\n- Good habit: pick a move that works well in both directions (Q2 + Q3).'
    ),
    theory: [
      {
        fr: "### Les quadrants\nTensions mesurées par rapport à **MT1** :\n- **Q1** : MT2 +, G + (sensible).\n- **Q2** : MT2 +, G − (sensible).\n- **Q3** : MT2 −, G − (sensible).\n- **Q4** : MT2 −, G + (**peu sensible**, $I_{GT}$ jusqu’à 2 à 3 fois plus grand).\n\n[Exemple : un microcontrôleur qui tire la gâchette vers le bas la rend négative par rapport à MT1 : on reste en Q2 ou Q3, quel que soit le signe de MT2.]\n\n[À retenir : Q4 est le quadrant à éviter.]",
        ar: "### الأرباع\nالجهود مقيسة بالنسبة إلى **MT1**:\n- **Q1**: MT2 + و G + (حسّاس).\n- **Q2**: MT2 + و G − (حسّاس).\n- **Q3**: MT2 − و G − (حسّاس).\n- **Q4**: MT2 − و G + (**قليل الحساسية**، $I_{GT}$ أكبر حتى 2 إلى 3 مرات).\n\n[مثال : متحكّم يسحب البوابة نحو الأسفل يجعلها سالبة بالنسبة إلى MT1: نبقى في Q2 أو Q3 مهما كانت إشارة MT2.]\n\n[للتذكّر : Q4 هو الربع الذي يجب تجنّبه.]",
        en: "### The quadrants\nVoltages measured with respect to **MT1**:\n- **Q1**: MT2 +, G + (sensitive).\n- **Q2**: MT2 +, G − (sensitive).\n- **Q3**: MT2 −, G − (sensitive).\n- **Q4**: MT2 −, G + (**poorly sensitive**, $I_{GT}$ up to 2 to 3 times larger).\n\n[Example : a microcontroller pulling the gate low makes it negative relative to MT1: you stay in Q2 or Q3, whatever the sign of MT2.]\n\n[Key point : Q4 is the quadrant to avoid.]",
      },
      {
        fr: "### Valeurs du BT136-600\n$I_{GT}$ typique : $5$, $8$, $11$ et $30\\,\\text{mA}$ en Q1 à Q4 ; maxima garantis : $35\\,\\text{mA}$ en Q1–Q3, $70\\,\\text{mA}$ en Q4. Pour une commande fiable, on dimensionne sur le **maximum**, pas sur le typique.\n\n[Exemple : $35\\,\\text{mA}$ garantis dépassent ce qu’une broche de microcontrôleur fournit (souvent $20\\,\\text{mA}$) : on passe par un transistor ou un optotriac.]\n\n[À retenir : dimensionnez la gâchette sur $I_{GT}$ maximal, pas typique.]",
        ar: "### قيم BT136-600\n$I_{GT}$ النموذجي: $5$ و $8$ و $11$ و $30\\,\\text{mA}$ في Q1 إلى Q4؛ والحدود القصوى المضمونة: $35\\,\\text{mA}$ في Q1–Q3 و $70\\,\\text{mA}$ في Q4. للتحكّم الموثوق نحسب على **الحدّ الأقصى** لا على النموذجي.\n\n[مثال : الـ $35\\,\\text{mA}$ المضمونة تتجاوز ما يعطيه طرف متحكّم دقيق (غالباً $20\\,\\text{mA}$): نمرّ عبر ترانزستور أو optotriac.]\n\n[للتذكّر : صمّم البوابة على $I_{GT}$ الأقصى لا النموذجي.]",
        en: "### BT136-600 values\nTypical $I_{GT}$: $5$, $8$, $11$ and $30\\,\\text{mA}$ in Q1 to Q4; guaranteed maxima: $35\\,\\text{mA}$ in Q1–Q3, $70\\,\\text{mA}$ in Q4. For reliable control, design for the **maximum**, not the typical value.\n\n[Example : a guaranteed $35\\,\\text{mA}$ exceeds what a microcontroller pin supplies (often $20\\,\\text{mA}$): go through a transistor or an optotriac.]\n\n[Key point : size the gate drive for maximum $I_{GT}$, not typical.]",
      },
      {
        fr: "### En pratique\nUne commande par microcontrôleur qui **absorbe** le courant de gâchette travaille toujours en Q2/Q3. Les TRIAC « 3 quadrants » (*snubberless*, ex. BTA16-600**B**W) n’acceptent même pas Q4, en échange d’une meilleure tenue en $dV/dt$.\n\n[À retenir : TRIAC 3 quadrants = Q1 à Q3 seulement, en échange d’une meilleure tenue en $dV/dt$.]",
        ar: "### عملياً\nالتحكّم بمتحكّم دقيق **يمتصّ** تيار البوابة يعمل دائماً في Q2/Q3. وTRIAC « ثلاثي الأرباع » (*snubberless*، مثل BTA16-600**B**W) لا يقبل Q4 أصلاً، مقابل تحمّل أفضل لـ $dV/dt$.\n\n[للتذكّر : TRIAC ثلاثي الأرباع = Q1 إلى Q3 فقط، مقابل تحمّل أفضل لـ $dV/dt$.]",
        en: "### In practice\nMicrocontroller drive that **sinks** gate current always works in Q2/Q3. “3-quadrant” TRIACs (*snubberless*, e.g. BTA16-600**B**W) do not even accept Q4, in exchange for better $dV/dt$ capability.\n\n[Key point : 3-quadrant TRIAC = Q1 to Q3 only, in exchange for better $dV/dt$ immunity.]",
      },
    ],
    formula: '$Q = f(\\text{signe } V_{MT2},\\ \\text{signe } V_G) \\quad \\cdot \\quad \\text{amorçage si } |I_G| \\geq I_{GT}(Q)$',
    formulaVars: [
      { symbol: '$V_{MT2}$', meaning: t('Tension MT2 par rapport à MT1', 'جهد MT2 بالنسبة إلى MT1', 'MT2 voltage relative to MT1'), unit: '$\\text{V}$' },
      { symbol: '$I_G$', meaning: t('Courant de gâchette', 'تيار البوابة', 'Gate current'), unit: '$\\text{mA}$' },
      { symbol: '$I_{GT}(Q)$', meaning: t('Seuil selon le quadrant', 'العتبة حسب الربع', 'Threshold per quadrant'), unit: '$\\text{mA}$' },
    ],
    examples: [
      {
        id: 'triac-q1',
        pageRef: 'Ex. 5.1',
        title: t('Q1 : 10 mA suffisent', 'Q1: تكفي 10 mA', 'Q1: 10 mA Is Enough'),
        summary: t(
          'MT2 +, G + avec $10\\,\\text{mA}$ : au-dessus des $5\\,\\text{mA}$ typiques, le BT136 s’amorce et la lampe s’allume.',
          'MT2 + و G + مع $10\\,\\text{mA}$: فوق $5\\,\\text{mA}$ النموذجية، يُقدح BT136 ويشتعل المصباح.',
          'MT2 +, G + with $10\\,\\text{mA}$: above the typical $5\\,\\text{mA}$, the BT136 fires and the lamp lights.'
        ),
        howItWorks: t(
          '- Inversez la gâchette (Q2) : $8\\,\\text{mA}$ typiques, toujours amorcé.\n- Inversez aussi MT2 (Q3) : $11\\,\\text{mA}$ typiques : $10\\,\\text{mA}$ ne suffisent plus.\n- Notez que $10\\,\\text{mA}$ reste **sous** le maximum garanti ($35\\,\\text{mA}$) : certains exemplaires ne s’amorceraient pas.',
          '- اعكس البوابة (Q2): $8\\,\\text{mA}$ نموذجية، يبقى مقدوحاً.\n- اعكس MT2 أيضاً (Q3): $11\\,\\text{mA}$ نموذجياً: لم تعد $10\\,\\text{mA}$ كافية.\n- لاحظ أن $10\\,\\text{mA}$ تبقى **تحت** الحدّ المضمون ($35\\,\\text{mA}$): بعض القطع لن تُقدح.',
          '- Reverse the gate (Q2): $8\\,\\text{mA}$ typical, still fires.\n- Reverse MT2 too (Q3): $11\\,\\text{mA}$ typical: $10\\,\\text{mA}$ is no longer enough.\n- Note that $10\\,\\text{mA}$ is still **below** the guaranteed maximum ($35\\,\\text{mA}$): some parts would not fire.'
        ),
        components: ['BT136-600', 'MT2 +', 'G +', 'I_G = 10 mA'],
      },
      {
        id: 'triac-q4',
        pageRef: 'Ex. 5.2',
        title: t('Q4 : le quadrant paresseux', 'Q4: الربع الكسول', 'Q4: the Lazy Quadrant'),
        summary: t(
          'MT2 −, G + avec les mêmes $10\\,\\text{mA}$ : le TRIAC ne s’amorce pas, il en faut $30\\,\\text{mA}$ typiques.',
          'MT2 − و G + بنفس $10\\,\\text{mA}$: لا يُقدح TRIAC، يلزم $30\\,\\text{mA}$ نموذجياً.',
          'MT2 −, G + with the same $10\\,\\text{mA}$: the TRIAC does not fire, it needs $30\\,\\text{mA}$ typical.'
        ),
        howItWorks: t(
          '- Montez $I_G$ jusqu’à $30\\,\\text{mA}$ : la lampe s’allume.\n- Sur secteur, une gâchette toujours positive fait passer de Q1 à Q4 à chaque alternance : une alternance sur deux devient capricieuse.\n- Solution : gâchette **négative** (Q2/Q3).',
          '- ارفع $I_G$ حتى $30\\,\\text{mA}$: يشتعل المصباح.\n- على الشبكة، بوابة موجبة دائماً تنقلنا من Q1 إلى Q4 في كل نصف موجة: نصف من اثنين يصبح متقلّباً.\n- الحلّ: بوابة **سالبة** (Q2/Q3).',
          '- Raise $I_G$ to $30\\,\\text{mA}$: the lamp lights.\n- On mains, an always-positive gate swaps between Q1 and Q4 every half-cycle: one half-cycle in two becomes unreliable.\n- Fix: **negative** gate (Q2/Q3).'
        ),
        components: ['BT136-600', 'MT2 −', 'G +', 'I_G = 10 mA'],
      },
    ],
    prediction: {
      question: t(
        'Un microcontrôleur pilote un TRIAC sur secteur en **absorbant** le courant de gâchette. Dans quels quadrants travaille-t-il ?',
        'متحكّم دقيق يقود TRIAC على الشبكة **بامتصاص** تيار البوابة. في أيّ أرباع يعمل؟',
        'A microcontroller drives a mains TRIAC by **sinking** the gate current. Which quadrants does it work in?'
      ),
      options: [
        t('Q1 et Q4', 'Q1 و Q4', 'Q1 and Q4'),
        t('Q2 et Q3', 'Q2 و Q3', 'Q2 and Q3'),
        t('Q1 et Q3', 'Q1 و Q3', 'Q1 and Q3'),
      ],
      correctIndex: 1,
      explanation: t(
        '**Gâchette toujours négative : Q2 quand MT2 est positif, Q3 quand il est négatif.** Deux quadrants sensibles, aucun passage par Q4.',
        '**البوابة سالبة دائماً: Q2 حين يكون MT2 موجباً و Q3 حين يكون سالباً.** ربعان حسّاسان دون المرور بـ Q4.',
        '**Gate always negative: Q2 when MT2 is positive, Q3 when it is negative.** Two sensitive quadrants, never Q4.'
      ),
    },
    teacherNote: t(
      '**Conseil pédagogique.** Faites dessiner le tableau des quadrants à la main, avec MT1 comme référence. L’erreur fréquente est de mesurer la gâchette par rapport à MT2.',
      '**نصيحة تربوية.** اطلب رسم جدول الأرباع يدوياً مع MT1 مرجعاً. الخطأ الشائع هو قياس البوابة بالنسبة إلى MT2.',
      '**Teaching tip.** Have students draw the quadrant chart by hand, with MT1 as the reference. The common mistake is measuring the gate relative to MT2.'
    ),
  },
  // ------------------------------------------------------------------ 6
  {
    id: 6,
    slug: 'dimmer',
    pageRef: 'Ch. 6 · Variateur',
    title: t('Le variateur de lampe : TRIAC + DIAC + RC', 'مُخفِّت المصباح: TRIAC + DIAC + RC', 'The Lamp Dimmer: TRIAC + DIAC + RC'),
    subtitle: t(
      'Le circuit le plus célèbre de la famille : un réseau $RC$ **retarde** la tension, le DIAC transforme ce retard en impulsion, le TRIAC commute la lampe.',
      'أشهر دارة في العائلة: شبكة $RC$ **تؤخّر** الجهد، و DIAC يحوّل هذا التأخير إلى نبضة، و TRIAC يبدّل المصباح.',
      'The family’s most famous circuit: an $RC$ network **delays** the voltage, the DIAC turns that delay into a pulse, the TRIAC switches the lamp.'
    ),
    analogyTitle: t('Le bassin de retard', 'حوض التأخير', 'The Delay Basin'),
    analogyText: t(
      'À chaque marée, un petit bassin se remplit par un étroit canal ($R$).\n\n- Quand il atteint une marque ($32\\,\\text{V}$), il déclenche l’ouverture de la grande écluse (le TRIAC).\n- Canal plus étroit = bassin plus lent = écluse ouverte plus tard = moins d’eau.',
      'مع كل مدّ يمتلئ حوض صغير عبر قناة ضيّقة ($R$).\n\n- حين يبلغ علامة ($32\\,\\text{V}$) يُطلق فتح الهويس الكبير (TRIAC).\n- قناة أضيق = حوض أبطأ = هويس يُفتح متأخّراً = ماء أقلّ.',
      'At every tide, a small basin fills through a narrow channel ($R$).\n\n- When it reaches a mark ($32\\,\\text{V}$), it triggers the big lock (the TRIAC).\n- Narrower channel = slower basin = lock opened later = less water.'
    ),
    theory: [
      {
        fr: "### Le déphasage RC\nAlimenté par le secteur, le condensateur voit une tension plus faible et **en retard** :\n$$\\hat V_C = \\dfrac{\\hat V}{\\sqrt{1 + (\\omega RC)^2}} \\qquad \\varphi = \\arctan(\\omega RC)$$\nAvec $R = 100\\,\\text{k}\\Omega$, $C = 100\\,\\text{nF}$ : $\\omega RC = 3{,}14$, $\\hat V_C = 99\\,\\text{V}$, $\\varphi = 72°$.\n\n[Exemple : $R = 200\\,\\text{k}\\Omega$ au lieu de $100\\,\\text{k}\\Omega$ : $\\omega RC = 6{,}28$, $\\hat V_C \\approx 51\\,\\text{V}$ et $\\varphi \\approx 81°$.]\n\n[À retenir : plus $RC$ est grand, plus $v_C$ est petite et en retard.]",
        ar: "### إزاحة الطور RC\nحين يُغذّى من الشبكة يرى المكثّف جهداً أضعف و **متأخّراً**:\n$$\\hat V_C = \\dfrac{\\hat V}{\\sqrt{1 + (\\omega RC)^2}} \\qquad \\varphi = \\arctan(\\omega RC)$$\nمع $R = 100\\,\\text{k}\\Omega$ و $C = 100\\,\\text{nF}$: $\\omega RC = 3.14$ و $\\hat V_C = 99\\,\\text{V}$ و $\\varphi = 72°$.\n\n[مثال : $R = 200\\,\\text{k}\\Omega$ بدل $100\\,\\text{k}\\Omega$: $\\omega RC = 6{,}28$ و$\\hat V_C \\approx 51\\,\\text{V}$ و$\\varphi \\approx 81°$.]\n\n[للتذكّر : كلما كبر $RC$ صغر $v_C$ وتأخّر أكثر.]",
        en: "### The RC phase shift\nFed from the mains, the capacitor sees a smaller, **lagging** voltage:\n$$\\hat V_C = \\dfrac{\\hat V}{\\sqrt{1 + (\\omega RC)^2}} \\qquad \\varphi = \\arctan(\\omega RC)$$\nWith $R = 100\\,\\text{k}\\Omega$, $C = 100\\,\\text{nF}$: $\\omega RC = 3.14$, $\\hat V_C = 99\\,\\text{V}$, $\\varphi = 72°$.\n\n[Example : $R = 200\\,\\text{k}\\Omega$ instead of $100\\,\\text{k}\\Omega$: $\\omega RC = 6.28$, $\\hat V_C \\approx 51\\,\\text{V}$ and $\\varphi \\approx 81°$.]\n\n[Key point : the larger $RC$, the smaller and later $v_C$.]",
      },
      {
        fr: "### L’angle d’amorçage\nLe DIAC bascule quand $v_C$ atteint $V_{BO} = 32\\,\\text{V}$ :\n$$\\alpha = \\varphi + \\arcsin\\dfrac{V_{BO}}{\\hat V_C}$$\nSi $\\hat V_C < V_{BO}$, la lampe ne s’allume **jamais**. Le même amorçage a lieu à chaque alternance, positive et négative : le DIAC et le TRIAC sont symétriques.\n\n[Exemple : $100\\,\\text{k}\\Omega$ : $\\alpha \\approx 72° + 19° = 91°$. $200\\,\\text{k}\\Omega$ : $\\alpha \\approx 81° + 39° = 120°$, la lampe baisse nettement.]\n\n[À retenir : tourner le potentiomètre, c’est déplacer $\\alpha$.]",
        ar: "### زاوية القدح\nينقلب DIAC حين يبلغ $v_C$ القيمة $V_{BO} = 32\\,\\text{V}$:\n$$\\alpha = \\varphi + \\arcsin\\dfrac{V_{BO}}{\\hat V_C}$$\nإذا كان $\\hat V_C < V_{BO}$ فلن يشتعل المصباح **أبداً**. ويحدث القدح نفسه في كل نصف موجة، موجب وسالب: DIAC و TRIAC متناظران.\n\n[مثال : $100\\,\\text{k}\\Omega$: $\\alpha \\approx 72° + 19° = 91°$. $200\\,\\text{k}\\Omega$: $\\alpha \\approx 81° + 39° = 120°$، فيخفت المصباح بوضوح.]\n\n[للتذكّر : تدوير مقياس الجهد يعني تحريك $\\alpha$.]",
        en: "### The firing angle\nThe DIAC switches when $v_C$ reaches $V_{BO} = 32\\,\\text{V}$:\n$$\\alpha = \\varphi + \\arcsin\\dfrac{V_{BO}}{\\hat V_C}$$\nIf $\\hat V_C < V_{BO}$, the lamp **never** lights. The same firing happens every half-cycle, positive and negative: DIAC and TRIAC are symmetrical.\n\n[Example : $100\\,\\text{k}\\Omega$: $\\alpha \\approx 72° + 19° = 91°$. $200\\,\\text{k}\\Omega$: $\\alpha \\approx 81° + 39° = 120°$, the lamp dims noticeably.]\n\n[Key point : turning the potentiometer moves $\\alpha$.]",
      },
      {
        fr: "### Limites du montage simple\n- **Hystérésis** : le DIAC décharge un peu $C$ à chaque amorçage ; la lampe s’allume à un réglage et s’éteint à un autre. Un second réseau RC réduit cet effet.\n- Le modèle du simulateur néglige le courant absorbé par le DIAC et la charge en série : il donne la tendance, pas la valeur exacte.\n- Une lampe à **LED** n’est pas une charge résistive : elle exige un variateur compatible.\n\n[À retenir : montage simple = hystérésis et charges résistives seulement.]",
        ar: "### حدود التركيب البسيط\n- **التخلّفية**: يفرغ DIAC قليلاً من $C$ عند كل قدح؛ يشتعل المصباح عند ضبط وينطفئ عند آخر. شبكة RC ثانية تقلّل ذلك.\n- يُهمل نموذج المحاكي التيار الذي يأخذه DIAC والحمل على التوالي: يعطي الاتجاه لا القيمة الدقيقة.\n- مصباح **LED** ليس حملاً مقاوماً: يتطلّب مُخفِّتاً متوافقاً.\n\n[للتذكّر : التركيب البسيط = تخلّف وأحمال مقاومية فقط.]",
        en: "### Limits of the simple circuit\n- **Hysteresis**: the DIAC discharges $C$ a little at each firing; the lamp turns on at one setting and off at another. A second RC network reduces this.\n- The simulator’s model ignores the current taken by the DIAC and the series load: it shows the trend, not the exact value.\n- An **LED** lamp is not a resistive load: it needs a compatible dimmer.\n\n[Key point : simple circuit = hysteresis, and resistive loads only.]",
      },
    ],
    formula: '$\\varphi = \\arctan(\\omega RC) \\quad \\cdot \\quad \\alpha = \\varphi + \\arcsin\\dfrac{V_{BO}}{\\hat V_C} \\quad \\cdot \\quad P = P_{max}\\left[1 - \\dfrac{\\alpha}{\\pi} + \\dfrac{\\sin 2\\alpha}{2\\pi}\\right]$',
    formulaVars: [
      { symbol: '$\\omega$', meaning: t('Pulsation ($2\\pi \\cdot 50$)', 'النبض ($2\\pi \\cdot 50$)', 'Angular frequency ($2\\pi \\cdot 50$)'), unit: '$\\text{rad/s}$' },
      { symbol: '$\\hat V_C$', meaning: t('Crête aux bornes de $C$', 'ذروة الجهد على $C$', 'Peak across $C$'), unit: '$\\text{V}$' },
      { symbol: '$\\varphi$', meaning: t('Retard de $v_C$', 'تأخّر $v_C$', 'Lag of $v_C$'), unit: '$°$' },
      { symbol: '$\\alpha$', meaning: t('Angle d’amorçage', 'زاوية القدح', 'Firing angle'), unit: '$°$' },
    ],
    examples: [
      {
        id: 'dimmer-mid',
        pageRef: 'Ex. 6.1',
        title: t('Lampe 60 W à mi-course', 'مصباح 60 W في منتصف الشوط', '60 W Lamp at Mid-Travel'),
        summary: t(
          '$R = 100\\,\\text{k}\\Omega$, $C = 100\\,\\text{nF}$ : $\\alpha \\approx 91°$, la lampe reçoit $29\\,\\text{W}$, soit $49\\,\\%$.',
          '$R = 100\\,\\text{k}\\Omega$ و $C = 100\\,\\text{nF}$: $\\alpha \\approx 91°$ ويتلقّى المصباح $29\\,\\text{W}$ أي $49\\,\\%$.',
          '$R = 100\\,\\text{k}\\Omega$, $C = 100\\,\\text{nF}$: $\\alpha \\approx 91°$, the lamp gets $29\\,\\text{W}$, i.e. $49\\,\\%$.'
        ),
        howItWorks: t(
          '1. $\\omega RC = 314 \\times 0{,}01 = 3{,}14$ → $\\varphi = 72{,}3°$, $\\hat V_C = 325/3{,}30 = 98{,}7\\,\\text{V}$.\n2. $\\arcsin(32/98{,}7) = 18{,}9°$ → $\\alpha = 91{,}3°$.\n3. $P = 60\\,[1 - 0{,}507 + \\sin(182{,}5°)/2\\pi] \\approx 29\\,\\text{W}$.\n\nTournez le potentiomètre de $10\\,\\text{k}\\Omega$ ($\\alpha = 23°$, $59\\,\\text{W}$) à $220\\,\\text{k}\\Omega$.',
          '1. $\\omega RC = 314 \\times 0.01 = 3.14$ ← $\\varphi = 72.3°$ و $\\hat V_C = 325/3.30 = 98.7\\,\\text{V}$.\n2. $\\arcsin(32/98.7) = 18.9°$ ← $\\alpha = 91.3°$.\n3. $P = 60\\,[1 - 0.507 + \\sin(182.5°)/2\\pi] \\approx 29\\,\\text{W}$.\n\nأدِر المقاومة المتغيّرة من $10\\,\\text{k}\\Omega$ ($\\alpha = 23°$، $59\\,\\text{W}$) إلى $220\\,\\text{k}\\Omega$.',
          '1. $\\omega RC = 314 \\times 0.01 = 3.14$ → $\\varphi = 72.3°$, $\\hat V_C = 325/3.30 = 98.7\\,\\text{V}$.\n2. $\\arcsin(32/98.7) = 18.9°$ → $\\alpha = 91.3°$.\n3. $P = 60\\,[1 - 0.507 + \\sin(182.5°)/2\\pi] \\approx 29\\,\\text{W}$.\n\nTurn the pot from $10\\,\\text{k}\\Omega$ ($\\alpha = 23°$, $59\\,\\text{W}$) to $220\\,\\text{k}\\Omega$.'
        ),
        components: ['230 V~', 'BT136-600', 'DB3', 'R = 100 kΩ', 'C = 100 nF', 'Lampe 60 W'],
      },
      {
        id: 'dimmer-low',
        pageRef: 'Ex. 6.2',
        title: t('Veilleuse : 220 kΩ', 'إضاءة خافتة: 220 kΩ', 'Night Light: 220 kΩ'),
        summary: t(
          'À $220\\,\\text{k}\\Omega$, $\\alpha = 125°$ et la lampe ne reçoit plus que $9{,}3\\,\\text{W}$ ($15\\,\\%$). Vers $330\\,\\text{k}\\Omega$, $\\hat V_C < 32\\,\\text{V}$ : extinction.',
          'عند $220\\,\\text{k}\\Omega$ تصبح $\\alpha = 125°$ ولا يتلقّى المصباح إلا $9.3\\,\\text{W}$ ($15\\,\\%$). ونحو $330\\,\\text{k}\\Omega$ يصبح $\\hat V_C < 32\\,\\text{V}$: انطفاء.',
          'At $220\\,\\text{k}\\Omega$, $\\alpha = 125°$ and the lamp gets only $9.3\\,\\text{W}$ ($15\\,\\%$). Around $330\\,\\text{k}\\Omega$, $\\hat V_C < 32\\,\\text{V}$: off.'
        ),
        howItWorks: t(
          '- $\\omega RC = 6{,}9$ : $\\hat V_C = 46\\,\\text{V}$, à peine plus que $V_{BO}$.\n- $\\alpha$ grimpe vite : le réglage devient très sensible en bout de course.\n- À $330\\,\\text{k}\\Omega$, $\\hat V_C = 31\\,\\text{V}$ : le DIAC ne bascule plus.',
          '- $\\omega RC = 6.9$: $\\hat V_C = 46\\,\\text{V}$، بالكاد فوق $V_{BO}$.\n- ترتفع $\\alpha$ بسرعة: يصبح الضبط حسّاساً جداً في آخر الشوط.\n- عند $330\\,\\text{k}\\Omega$ يصبح $\\hat V_C = 31\\,\\text{V}$: لم يعد DIAC ينقلب.',
          '- $\\omega RC = 6.9$: $\\hat V_C = 46\\,\\text{V}$, barely above $V_{BO}$.\n- $\\alpha$ climbs fast: the control becomes very touchy at the end of travel.\n- At $330\\,\\text{k}\\Omega$, $\\hat V_C = 31\\,\\text{V}$: the DIAC no longer switches.'
        ),
        components: ['230 V~', 'BT136-600', 'DB3', 'R = 220 kΩ', 'C = 100 nF'],
      },
    ],
    prediction: {
      question: t(
        'Dans un variateur, on remplace $C = 100\\,\\text{nF}$ par $47\\,\\text{nF}$, $R$ inchangée. La lampe…',
        'في مُخفِّت نستبدل $C = 100\\,\\text{nF}$ بـ $47\\,\\text{nF}$ مع بقاء $R$. المصباح…',
        'In a dimmer, $C = 100\\,\\text{nF}$ is replaced by $47\\,\\text{nF}$, $R$ unchanged. The lamp…'
      ),
      options: [
        t('brille davantage', 'يضيء أكثر', 'gets brighter'),
        t('brille moins', 'يضيء أقلّ', 'gets dimmer'),
        t('ne change pas', 'لا يتغيّر', 'does not change'),
      ],
      correctIndex: 0,
      explanation: t(
        '**$RC$ plus petit : moins de retard et $\\hat V_C$ plus grand.** Le DIAC bascule plus tôt, $\\alpha$ diminue, la puissance augmente.',
        '**$RC$ أصغر: تأخّر أقلّ و $\\hat V_C$ أكبر.** ينقلب DIAC أبكر فتنقص $\\alpha$ وتزيد القدرة.',
        '**Smaller $RC$: less lag and a larger $\\hat V_C$.** The DIAC switches earlier, $\\alpha$ decreases, power increases.'
      ),
    },
    teacherNote: t(
      '**Conseil pédagogique.** Faites tracer $\\alpha(R)$ avec 5 valeurs du potentiomètre : la courbe n’est pas linéaire. C’est pour cela que les variateurs utilisent souvent un potentiomètre logarithmique.',
      '**نصيحة تربوية.** اطلب رسم $\\alpha(R)$ بخمس قيم للمقاومة المتغيّرة: المنحنى غير خطّي. لهذا تستعمل المُخفِّتات غالباً مقاومة متغيّرة لوغاريتمية.',
      '**Teaching tip.** Have students plot $\\alpha(R)$ with five pot values: the curve is not linear. That is why dimmers often use a logarithmic pot.'
    ),
  },
  // ------------------------------------------------------------------ 7
  {
    id: 7,
    slug: 'phase-control',
    pageRef: 'Ch. 7 · Angle de phase',
    title: t('Gradateur à angle de phase', 'المُخفِّت بزاوية الطور', 'Phase-Angle Control'),
    subtitle: t(
      'Le TRIAC découpe les **deux** alternances au même angle $\\alpha$ : la puissance varie de 0 à 100 %. Mais le courant n’est plus sinusoïdal : facteur de puissance et harmoniques s’en ressentent.',
      'يقطع TRIAC **النصفين** عند الزاوية نفسها $\\alpha$: تتغيّر القدرة من 0 إلى 100 %. لكن التيار لم يعد جيبياً: يتأثّر عامل القدرة والتوافقيات.',
      'The TRIAC chops **both** half-cycles at the same angle $\\alpha$: power varies from 0 to 100 %. But the current is no longer sinusoidal: power factor and harmonics suffer.'
    ),
    analogyTitle: t('Le portail qu’on ouvre en retard', 'البوّابة التي تُفتح متأخّرة', 'The Gate Opened Late'),
    analogyText: t(
      'Deux fois par cycle, une foule veut passer un portail.\n\n- On attend un temps $\\alpha$ avant d’ouvrir, puis on laisse tout passer jusqu’à la fin.\n- Plus on attend, moins de monde passe.\n- La foule arrive par à-coups : le réseau « sent » ces à-coups (harmoniques).',
      'مرّتين في كل دورة يريد حشد عبور بوّابة.\n\n- ننتظر مدّة $\\alpha$ قبل الفتح ثم نترك الجميع يمرّ حتى النهاية.\n- كلّما انتظرنا مرّ عدد أقلّ.\n- يصل الحشد على دفعات: « تشعر » الشبكة بهذه الدفعات (التوافقيات).',
      'Twice per cycle, a crowd wants to get through a gate.\n\n- You wait a time $\\alpha$ before opening, then let everyone through until the end.\n- The longer you wait, the fewer people pass.\n- The crowd arrives in surges: the grid “feels” these surges (harmonics).'
    ),
    theory: [
      {
        fr: "### Puissance sur charge résistive\n$$\\dfrac{P}{P_{max}} = 1 - \\dfrac{\\alpha}{\\pi} + \\dfrac{\\sin 2\\alpha}{2\\pi}$$\n$$V_{eff} = V\\sqrt{\\dfrac{P}{P_{max}}}$$\nÀ $\\alpha = 90°$ : exactement $50\\,\\%$ ; à $60°$ : $80{,}4\\,\\%$ ; à $120°$ : $19{,}6\\,\\%$.\n\n[Exemple : lampe de $100\\,\\text{W}$ à $\\alpha = 90°$ : $50\\,\\text{W}$ et $V_{eff} = 230 \\times 0{,}707 \\approx 163\\,\\text{V}$.]\n\n[À retenir : $\\alpha = 90°$ donne exactement la moitié de la puissance.]",
        ar: "### القدرة على حمل مقاوم\n$$\\dfrac{P}{P_{max}} = 1 - \\dfrac{\\alpha}{\\pi} + \\dfrac{\\sin 2\\alpha}{2\\pi}$$\n$$V_{eff} = V\\sqrt{\\dfrac{P}{P_{max}}}$$\nعند $\\alpha = 90°$: $50\\,\\%$ بالضبط؛ عند $60°$: $80.4\\,\\%$؛ عند $120°$: $19.6\\,\\%$.\n\n[مثال : مصباح $100\\,\\text{W}$ عند $\\alpha = 90°$: $50\\,\\text{W}$ و$V_{eff} = 230 \\times 0{,}707 \\approx 163\\,\\text{V}$.]\n\n[للتذكّر : $\\alpha = 90°$ يعطي نصف القدرة تماماً.]",
        en: "### Power into a resistive load\n$$\\dfrac{P}{P_{max}} = 1 - \\dfrac{\\alpha}{\\pi} + \\dfrac{\\sin 2\\alpha}{2\\pi}$$\n$$V_{rms} = V\\sqrt{\\dfrac{P}{P_{max}}}$$\nAt $\\alpha = 90°$: exactly $50\\,\\%$; at $60°$: $80.4\\,\\%$; at $120°$: $19.6\\,\\%$.\n\n[Example : a $100\\,\\text{W}$ lamp at $\\alpha = 90°$: $50\\,\\text{W}$ and $V_{eff} = 230 \\times 0.707 \\approx 163\\,\\text{V}$.]\n\n[Key point : $\\alpha = 90°$ gives exactly half the power.]",
      },
      {
        fr: "### Facteur de puissance\nMême sur une résistance, le réseau voit un courant déformé :\n$$FP = \\dfrac{P}{V \\cdot I_{eff}} = \\sqrt{\\dfrac{P}{P_{max}}}$$\nÀ $\\alpha = 90°$, $FP = 0{,}707$ : la ligne transporte $41\\,\\%$ de courant de plus que nécessaire pour cette puissance.\n\n[Exemple : radiateur de $1\\,\\text{kW}$ réglé à $500\\,\\text{W}$ par $\\alpha = 90°$ : $I_{eff} \\approx 3{,}1\\,\\text{A}$, contre $2{,}2\\,\\text{A}$ pour une vraie charge de $500\\,\\text{W}$.]\n\n[À retenir : l’angle de phase fait circuler plus de courant que nécessaire.]",
        ar: "### عامل القدرة\nحتى على مقاومة ترى الشبكة تياراً مشوّهاً:\n$$FP = \\dfrac{P}{V \\cdot I_{eff}} = \\sqrt{\\dfrac{P}{P_{max}}}$$\nعند $\\alpha = 90°$ يكون $FP = 0.707$: ينقل الخطّ تياراً أكثر بـ $41\\,\\%$ من اللازم لهذه القدرة.\n\n[مثال : مدفأة $1\\,\\text{kW}$ مضبوطة على $500\\,\\text{W}$ بـ $\\alpha = 90°$: $I_{eff} \\approx 3{,}1\\,\\text{A}$، مقابل $2{,}2\\,\\text{A}$ لحمل حقيقي بـ $500\\,\\text{W}$.]\n\n[للتذكّر : زاوية الطور تجعل تياراً أكبر من اللازم يمرّ.]",
        en: "### Power factor\nEven on a resistor, the grid sees a distorted current:\n$$PF = \\dfrac{P}{V \\cdot I_{rms}} = \\sqrt{\\dfrac{P}{P_{max}}}$$\nAt $\\alpha = 90°$, $PF = 0.707$: the line carries $41\\,\\%$ more current than needed for that power.\n\n[Example : a $1\\,\\text{kW}$ heater set to $500\\,\\text{W}$ by $\\alpha = 90°$: $I_{eff} \\approx 3.1\\,\\text{A}$, versus $2.2\\,\\text{A}$ for a true $500\\,\\text{W}$ load.]\n\n[Key point : phase angle control draws more current than needed.]",
      },
      {
        fr: "### Parasites\nChaque amorçage crée un front de tension raide : des harmoniques et des parasites radio. Les variateurs commerciaux ajoutent une **self d’antiparasitage** et un condensateur X2. Pour le chauffage, on préfère le train d’ondes (chapitre 9).\n\n[À retenir : angle de phase = parasites ; pour chauffer, préférez le train d’ondes.]",
        ar: "### التشويش\nكل قدح يولّد جبهة جهد حادّة: توافقيات وتشويشاً لاسلكياً. تضيف المُخفِّتات التجارية **ملفّاً مضادّاً للتشويش** ومكثّف X2. وللتسخين نفضّل قطار الموجات (الفصل 9).\n\n[للتذكّر : زاوية الطور = تشويش؛ وللتسخين فضّل قطار الموجات.]",
        en: "### Interference\nEach firing creates a steep voltage edge: harmonics and radio noise. Commercial dimmers add a **suppression choke** and an X2 capacitor. For heating, burst firing is preferred (chapter 9).\n\n[Key point : phase angle = interference; for heating, prefer burst firing.]",
      },
    ],
    formula: '$\\dfrac{P}{P_{max}} = 1 - \\dfrac{\\alpha}{\\pi} + \\dfrac{\\sin 2\\alpha}{2\\pi} \\quad \\cdot \\quad FP = \\sqrt{\\dfrac{P}{P_{max}}}$',
    formulaVars: [
      { symbol: '$\\alpha$', meaning: t('Angle d’amorçage', 'زاوية القدح', 'Firing angle'), unit: '$\\text{rad}$' },
      { symbol: '$P_{max}$', meaning: t('Puissance pleine onde', 'قدرة الموجة الكاملة', 'Full-wave power'), unit: '$\\text{W}$' },
      { symbol: '$FP$', meaning: t('Facteur de puissance', 'عامل القدرة', 'Power factor'), unit: '—' },
    ],
    examples: [
      {
        id: 'phase-half',
        pageRef: 'Ex. 7.1',
        title: t('Radiateur 2 kW à 90°', 'مدفأة 2 kW عند 90°', '2 kW Heater at 90°'),
        summary: t(
          '$\\alpha = 90°$ : $1\\,000\\,\\text{W}$, $I_{eff} = 6{,}15\\,\\text{A}$, $FP = 0{,}707$.',
          '$\\alpha = 90°$: $1\\,000\\,\\text{W}$ و $I_{eff} = 6.15\\,\\text{A}$ و $FP = 0.707$.',
          '$\\alpha = 90°$: $1\\,000\\,\\text{W}$, $I_{rms} = 6.15\\,\\text{A}$, $PF = 0.707$.'
        ),
        howItWorks: t(
          '1. $R = 230^2 / 2000 = 26{,}45\\,\\Omega$.\n2. $P = 2000 \\times 0{,}5 = 1000\\,\\text{W}$.\n3. $V_{eff} = 230\\sqrt{0{,}5} = 163\\,\\text{V}$, $I_{eff} = 163/26{,}45 = 6{,}15\\,\\text{A}$.\n4. $FP = 1000/(230 \\times 6{,}15) = 0{,}707$.',
          '1. $R = 230^2 / 2000 = 26.45\\,\\Omega$.\n2. $P = 2000 \\times 0.5 = 1000\\,\\text{W}$.\n3. $V_{eff} = 230\\sqrt{0.5} = 163\\,\\text{V}$ و $I_{eff} = 163/26.45 = 6.15\\,\\text{A}$.\n4. $FP = 1000/(230 \\times 6.15) = 0.707$.',
          '1. $R = 230^2 / 2000 = 26.45\\,\\Omega$.\n2. $P = 2000 \\times 0.5 = 1000\\,\\text{W}$.\n3. $V_{rms} = 230\\sqrt{0.5} = 163\\,\\text{V}$, $I_{rms} = 163/26.45 = 6.15\\,\\text{A}$.\n4. $PF = 1000/(230 \\times 6.15) = 0.707$.'
        ),
        components: ['230 V~', 'BTA16-600', 'R = 26,45 Ω'],
      },
      {
        id: 'phase-60',
        pageRef: 'Ex. 7.2',
        title: t('Amorçage à 60°', 'القدح عند 60°', 'Firing at 60°'),
        summary: t(
          '$\\alpha = 60°$ : $1\\,609\\,\\text{W}$ ($80\\,\\%$), $I_{eff} = 7{,}8\\,\\text{A}$, $FP = 0{,}90$. Un tiers de retard ne coûte que $20\\,\\%$ de puissance.',
          '$\\alpha = 60°$: $1\\,609\\,\\text{W}$ ($80\\,\\%$) و $I_{eff} = 7.8\\,\\text{A}$ و $FP = 0.90$. تأخير بالثلث لا يكلّف إلا $20\\,\\%$ من القدرة.',
          '$\\alpha = 60°$: $1\\,609\\,\\text{W}$ ($80\\,\\%$), $I_{rms} = 7.8\\,\\text{A}$, $PF = 0.90$. A third of delay costs only $20\\,\\%$ of power.'
        ),
        howItWorks: t(
          '- Le début d’alternance contient peu d’énergie (tension faible) : le supprimer coûte peu.\n- $P/P_{max} = 1 - 1/3 + \\sin 120° / 2\\pi = 0{,}804$.\n- La courbe $P(\\alpha)$ est en S : plate aux extrémités, raide autour de $90°$.',
          '- بداية نصف الموجة تحتوي طاقة قليلة (جهد ضعيف): حذفها يكلّف قليلاً.\n- $P/P_{max} = 1 - 1/3 + \\sin 120° / 2\\pi = 0.804$.\n- منحنى $P(\\alpha)$ على شكل S: مسطّح في الطرفين وحادّ حول $90°$.',
          '- The start of the half-cycle holds little energy (low voltage): removing it costs little.\n- $P/P_{max} = 1 - 1/3 + \\sin 120° / 2\\pi = 0.804$.\n- The $P(\\alpha)$ curve is S-shaped: flat at the ends, steep around $90°$.'
        ),
        components: ['230 V~', 'BTA16-600', 'R = 26,45 Ω', 'α = 60°'],
      },
    ],
    prediction: {
      question: t(
        'Un gradateur amorce à $\\alpha = 150°$. Quelle fraction de la puissance maximale la charge reçoit-elle environ ?',
        'مُخفِّت يقدح عند $\\alpha = 150°$. ما الجزء من القدرة القصوى الذي يتلقّاه الحمل تقريباً؟',
        'A phase controller fires at $\\alpha = 150°$. Roughly what fraction of maximum power does the load get?'
      ),
      options: [
        t('$17\\,\\%$', '$17\\,\\%$', '$17\\,\\%$'),
        t('$8\\,\\%$', '$8\\,\\%$', '$8\\,\\%$'),
        t('$3\\,\\%$', '$3\\,\\%$', '$3\\,\\%$'),
      ],
      correctIndex: 2,
      explanation: t(
        '**$1 - 5/6 + \\sin 300°/2\\pi = 0{,}167 - 0{,}138 \\approx 2{,}9\\,\\%$.** La fin d’alternance contient très peu d’énergie : la bonne réponse est $3\\,\\%$, pas $17\\,\\%$ (proportion linéaire, fausse).',
        '**$1 - 5/6 + \\sin 300°/2\\pi = 0.167 - 0.138 \\approx 2.9\\,\\%$.** نهاية نصف الموجة تحتوي طاقة قليلة جداً: الجواب الصحيح $3\\,\\%$ لا $17\\,\\%$ (تناسب خطّي خاطئ).',
        '**$1 - 5/6 + \\sin 300°/2\\pi = 0.167 - 0.138 \\approx 2.9\\,\\%$.** The end of the half-cycle holds very little energy: the right answer is $3\\,\\%$, not $17\\,\\%$ (a wrong linear guess).'
      ),
    },
    teacherNote: t(
      '**Conseil pédagogique.** Comparez le courant efficace et la puissance : à $\\alpha = 90°$, $P$ est divisée par 2 mais $I_{eff}$ seulement par $\\sqrt 2$. Le fusible et les câbles doivent suivre $I_{eff}$.',
      '**نصيحة تربوية.** قارن التيار الفعّال بالقدرة: عند $\\alpha = 90°$ تُقسم $P$ على 2 لكن $I_{eff}$ على $\\sqrt 2$ فقط. المنصهر والكابلات يجب أن تتبع $I_{eff}$.',
      '**Teaching tip.** Compare RMS current and power: at $\\alpha = 90°$, $P$ is halved but $I_{rms}$ only drops by $\\sqrt 2$. Fuses and cables must follow $I_{rms}$.'
    ),
  },
  // ------------------------------------------------------------------ 8
  {
    id: 8,
    slug: 'inductive',
    pageRef: 'Ch. 8 · Charges inductives',
    title: t('Charges inductives et snubber', 'الأحمال الحثّية والـ snubber', 'Inductive Loads and the Snubber'),
    subtitle: t(
      'Sur un moteur, le courant s’annule **après** la tension. Au blocage, le TRIAC voit brusquement une forte tension : sans **snubber** RC, il peut se réamorcer tout seul.',
      'على محرّك ينعدم التيار **بعد** الجهد. وعند الحجب يرى TRIAC فجأة جهداً كبيراً: دون **snubber** RC قد يعود للقدح وحده.',
      'On a motor, the current reaches zero **after** the voltage. At turn-off, the TRIAC suddenly sees a large voltage: without an RC **snubber**, it can re-fire by itself.'
    ),
    analogyTitle: t('L’amortisseur de porte', 'مخمّد الباب', 'The Door Damper'),
    analogyText: t(
      'Une lourde porte (l’inductance) continue sur son élan.\n\n- Quand on la lâche, elle claque contre le chambranle et rebondit : c’est le $dV/dt$.\n- Un amortisseur (le snubber) ralentit sa course : elle se ferme sans choc.\n- Revers : l’amortisseur laisse passer un léger courant d’air (fuite).',
      'باب ثقيل (الحثّ) يستمرّ في اندفاعه.\n\n- حين نتركه يُصفق على الإطار ويرتدّ: هذا هو $dV/dt$.\n- المخمّد (snubber) يبطّئ حركته: ينغلق دون صدمة.\n- العيب: يترك المخمّد تيار هواء خفيفاً (تسرّب).',
      'A heavy door (the inductance) keeps going on its momentum.\n\n- When released, it slams against the frame and bounces: that is the $dV/dt$.\n- A damper (the snubber) slows it down: it closes without a shock.\n- Downside: the damper lets a slight draught through (leakage).'
    ),
    theory: [
      {
        fr: "### Courant en retard\nPour une charge $R$–$L$, $\\varphi = \\arctan(\\omega L / R)$. Après l’amorçage à $\\alpha$, le courant continue au-delà de $180°$ jusqu’à l’angle d’extinction $\\beta$. Si $\\alpha \\leq \\varphi$, le TRIAC conduit en **pleine onde** : on ne peut plus réduire la puissance.\n\n[Exemple : $R = 10\\,\\Omega$, $L = 50\\,\\text{mH}$ : $\\omega L = 15{,}7\\,\\Omega$, $\\varphi \\approx 57°$. Tout réglage $\\alpha < 57°$ donne la pleine onde.]\n\n[À retenir : sur charge inductive, la plage de réglage utile commence à $\\alpha = \\varphi$.]",
        ar: "### تيار متأخّر\nلحمل $R$–$L$ يكون $\\varphi = \\arctan(\\omega L / R)$. بعد القدح عند $\\alpha$ يستمرّ التيار بعد $180°$ حتى زاوية الانطفاء $\\beta$. وإذا كان $\\alpha \\leq \\varphi$ يوصل TRIAC **الموجة كاملة**: لا يمكن بعدها خفض القدرة.\n\n[مثال : $R = 10\\,\\Omega$ و$L = 50\\,\\text{mH}$: $\\omega L = 15{,}7\\,\\Omega$ و$\\varphi \\approx 57°$. كل ضبط $\\alpha < 57°$ يعطي الموجة الكاملة.]\n\n[للتذكّر : على حمل حثّي يبدأ مجال الضبط المفيد عند $\\alpha = \\varphi$.]",
        en: "### Lagging current\nFor an $R$–$L$ load, $\\varphi = \\arctan(\\omega L / R)$. After firing at $\\alpha$, the current continues past $180°$ up to the extinction angle $\\beta$. If $\\alpha \\leq \\varphi$, the TRIAC conducts **full wave**: power can no longer be reduced.\n\n[Example : $R = 10\\,\\Omega$, $L = 50\\,\\text{mH}$: $\\omega L = 15.7\\,\\Omega$, $\\varphi \\approx 57°$. Any setting $\\alpha < 57°$ gives full wave.]\n\n[Key point : with an inductive load, the useful control range starts at $\\alpha = \\varphi$.]",
      },
      {
        fr: "### Le problème de commutation\nAu blocage (à $\\beta$), la tension réseau vaut déjà $V_s = \\hat V |\\sin \\beta|$. Elle se reporte d’un coup sur le TRIAC, à travers $L$ et la capacité interne. Si ce $dV/dt$ dépasse le $(dV/dt)_c$ du composant (quelques $\\text{V}/\\mu\\text{s}$), le TRIAC **se réamorce** et la commande est perdue.\n\n[Exemple : extinction à $\\beta = 200°$ : le TRIAC reçoit d’un coup $325 \\times \\sin 20° \\approx 111\\,\\text{V}$.]\n\n[À retenir : $dV/dt$ trop rapide au blocage = réamorçage intempestif.]",
        ar: "### مشكلة التبديل\nعند الحجب (عند $\\beta$) يكون جهد الشبكة قد بلغ $V_s = \\hat V |\\sin \\beta|$. ينتقل دفعة واحدة إلى TRIAC عبر $L$ والسعة الداخلية. إذا تجاوز هذا $dV/dt$ قيمة $(dV/dt)_c$ للمكوّن (بضعة $\\text{V}/\\mu\\text{s}$) **يعود TRIAC للقدح** ويضيع التحكّم.\n\n[مثال : الانطفاء عند $\\beta = 200°$: يتلقّى TRIAC دفعة واحدة $325 \\times \\sin 20° \\approx 111\\,\\text{V}$.]\n\n[للتذكّر : $dV/dt$ سريع جداً عند الحجب = إعادة قدح غير مرغوبة.]",
        en: "### The commutation problem\nAt turn-off (at $\\beta$), the mains voltage is already $V_s = \\hat V |\\sin \\beta|$. It lands at once on the TRIAC, through $L$ and the internal capacitance. If that $dV/dt$ exceeds the device’s $(dV/dt)_c$ (a few $\\text{V}/\\mu\\text{s}$), the TRIAC **re-fires** and control is lost.\n\n[Example : turn-off at $\\beta = 200°$: the TRIAC suddenly sees $325 \\times \\sin 20° \\approx 111\\,\\text{V}$.]\n\n[Key point : too fast a $dV/dt$ at turn-off = unwanted re-triggering.]",
      },
      {
        fr: "### Le snubber RC\nUn $R_s$–$C_s$ en parallèle sur le TRIAC (typiquement $100\\,\\Omega$ + $100\\,\\text{nF}$ X2) forme avec $L$ un circuit amorti qui ralentit la montée de tension. Coût : un courant de fuite permanent $\\approx V \\omega C_s$ (≈ $7\\,\\text{mA}$), qui peut faire luire une petite lampe éteinte.\n\n[Exemple : $100\\,\\text{nF}$ sur $230\\,\\text{V}$ : $230 \\times 2\\pi \\cdot 50 \\times 100\\,\\text{n} \\approx 7{,}2\\,\\text{mA}$ de fuite permanente.]\n\n[À retenir : le snubber ralentit le $dV/dt$, au prix d’une petite fuite.]",
        ar: "### snubber RC\n$R_s$–$C_s$ على التوازي مع TRIAC (عادةً $100\\,\\Omega$ + $100\\,\\text{nF}$ X2) يشكّل مع $L$ دارة مخمّدة تبطّئ صعود الجهد. الكلفة: تيار تسرّب دائم $\\approx V \\omega C_s$ (≈ $7\\,\\text{mA}$) قد يُضيء مصباحاً صغيراً مطفأً.\n\n[مثال : $100\\,\\text{nF}$ على $230\\,\\text{V}$: $230 \\times 2\\pi \\cdot 50 \\times 100\\,\\text{n} \\approx 7{,}2\\,\\text{mA}$ تسرّب دائم.]\n\n[للتذكّر : الـ snubber يُبطئ $dV/dt$ مقابل تسرّب صغير.]",
        en: "### The RC snubber\nAn $R_s$–$C_s$ across the TRIAC (typically $100\\,\\Omega$ + $100\\,\\text{nF}$ X2) forms a damped circuit with $L$ that slows the voltage rise. Cost: a permanent leakage $\\approx V \\omega C_s$ (≈ $7\\,\\text{mA}$), which can make a small switched-off lamp glow.\n\n[Example : $100\\,\\text{nF}$ on $230\\,\\text{V}$: $230 \\times 2\\pi \\cdot 50 \\times 100\\,\\text{n} \\approx 7.2\\,\\text{mA}$ of constant leakage.]\n\n[Key point : the snubber slows $dV/dt$, at the cost of a small leak.]",
      },
    ],
    formula: '$\\varphi = \\arctan\\dfrac{\\omega L}{R} \\quad \\cdot \\quad V_s = \\hat V\\,|\\sin\\beta| \\quad \\cdot \\quad I_{fuite} \\approx V\\,\\omega C_s$',
    formulaVars: [
      { symbol: '$\\varphi$', meaning: t('Déphasage de la charge', 'إزاحة طور الحمل', 'Load phase angle'), unit: '$°$' },
      { symbol: '$\\beta$', meaning: t('Angle d’extinction du courant', 'زاوية انطفاء التيار', 'Current extinction angle'), unit: '$°$' },
      { symbol: '$V_s$', meaning: t('Saut de tension au blocage', 'قفزة الجهد عند الحجب', 'Voltage step at turn-off'), unit: '$\\text{V}$' },
      { symbol: '$(dV/dt)_c$', meaning: t('Tenue en commutation', 'تحمّل التبديل', 'Commutating dV/dt rating'), unit: '$\\text{V}/\\mu\\text{s}$' },
    ],
    examples: [
      {
        id: 'motor-nosnub',
        pageRef: 'Ex. 8.1',
        title: t('Moteur sans snubber', 'محرّك دون snubber', 'Motor Without a Snubber'),
        summary: t(
          '$R = 20\\,\\Omega$, $L = 0{,}1\\,\\text{H}$, $\\alpha = 90°$ : $\\varphi = 57{,}5°$, $\\beta = 231°$, saut de $253\\,\\text{V}$ et $dV/dt \\approx 113\\,\\text{V}/\\mu\\text{s}$ : réamorçage quasi certain.',
          '$R = 20\\,\\Omega$ و $L = 0.1\\,\\text{H}$ و $\\alpha = 90°$: $\\varphi = 57.5°$ و $\\beta = 231°$ وقفزة $253\\,\\text{V}$ و $dV/dt \\approx 113\\,\\text{V}/\\mu\\text{s}$: إعادة قدح شبه مؤكّدة.',
          '$R = 20\\,\\Omega$, $L = 0.1\\,\\text{H}$, $\\alpha = 90°$: $\\varphi = 57.5°$, $\\beta = 231°$, a $253\\,\\text{V}$ step and $dV/dt \\approx 113\\,\\text{V}/\\mu\\text{s}$: re-firing almost certain.'
        ),
        howItWorks: t(
          '1. $\\omega L = 31{,}4\\,\\Omega$ → $\\varphi = 57{,}5°$.\n2. Le courant s’annule à $\\beta = 231°$, où $v = 325 \\sin 231° = -253\\,\\text{V}$.\n3. Seule la capacité interne ($\\approx 50\\,\\text{pF}$) freine la montée : $113\\,\\text{V}/\\mu\\text{s}$, avec dépassement jusqu’à $\\approx 500\\,\\text{V}$.\n\nPassez sur l’onglet **Graphe** : la tension sonne.',
          '1. $\\omega L = 31.4\\,\\Omega$ ← $\\varphi = 57.5°$.\n2. ينعدم التيار عند $\\beta = 231°$ حيث $v = 325 \\sin 231° = -253\\,\\text{V}$.\n3. لا تكبح الصعودَ إلا السعة الداخلية ($\\approx 50\\,\\text{pF}$): $113\\,\\text{V}/\\mu\\text{s}$ مع تجاوز حتى $\\approx 500\\,\\text{V}$.\n\nانتقل إلى تبويب **الرسم**: يرنّ الجهد.',
          '1. $\\omega L = 31.4\\,\\Omega$ → $\\varphi = 57.5°$.\n2. The current reaches zero at $\\beta = 231°$, where $v = 325 \\sin 231° = -253\\,\\text{V}$.\n3. Only the internal capacitance ($\\approx 50\\,\\text{pF}$) slows the rise: $113\\,\\text{V}/\\mu\\text{s}$, overshooting to $\\approx 500\\,\\text{V}$.\n\nOpen the **Graph** tab: the voltage rings.'
        ),
        components: ['230 V~', 'BT136-600', 'R = 20 Ω', 'L = 0,1 H'],
      },
      {
        id: 'motor-snub',
        pageRef: 'Ex. 8.2',
        title: t('Avec snubber 100 Ω + 100 nF', 'مع snubber 100 Ω + 100 nF', 'With a 100 Ω + 100 nF Snubber'),
        summary: t(
          'Même moteur : le $dV/dt$ tombe à $2{,}3\\,\\text{V}/\\mu\\text{s}$, sous la limite de $5\\,\\text{V}/\\mu\\text{s}$. Fuite : $7\\,\\text{mA}$.',
          'المحرّك نفسه: ينخفض $dV/dt$ إلى $2.3\\,\\text{V}/\\mu\\text{s}$ تحت حدّ $5\\,\\text{V}/\\mu\\text{s}$. التسرّب: $7\\,\\text{mA}$.',
          'Same motor: $dV/dt$ drops to $2.3\\,\\text{V}/\\mu\\text{s}$, below the $5\\,\\text{V}/\\mu\\text{s}$ limit. Leakage: $7\\,\\text{mA}$.'
        ),
        howItWorks: t(
          '- $C_s$ doit se charger à travers $R_s$ et $L$ : la montée est 50 fois plus lente.\n- $I_{fuite} = 230 \\times 314 \\times 10^{-7} \\approx 7{,}2\\,\\text{mA}$.\n- Baissez $\\alpha$ à $30°$ : $\\alpha < \\varphi$, le TRIAC passe en pleine onde.',
          '- يجب أن يُشحن $C_s$ عبر $R_s$ و $L$: الصعود أبطأ 50 مرة.\n- $I_{fuite} = 230 \\times 314 \\times 10^{-7} \\approx 7.2\\,\\text{mA}$.\n- أنزل $\\alpha$ إلى $30°$: $\\alpha < \\varphi$ فيمرّ TRIAC إلى الموجة الكاملة.',
          '- $C_s$ must charge through $R_s$ and $L$: the rise is 50 times slower.\n- $I_{leak} = 230 \\times 314 \\times 10^{-7} \\approx 7.2\\,\\text{mA}$.\n- Lower $\\alpha$ to $30°$: $\\alpha < \\varphi$, the TRIAC goes full wave.'
        ),
        components: ['230 V~', 'BT136-600', 'R = 20 Ω', 'L = 0,1 H', 'R_s = 100 Ω', 'C_s = 100 nF X2'],
      },
    ],
    prediction: {
      question: t(
        'Sur une charge inductive ($\\varphi = 60°$), on règle $\\alpha = 45°$. Que se passe-t-il ?',
        'على حمل حثّي ($\\varphi = 60°$) نضبط $\\alpha = 45°$. ماذا يحدث؟',
        'On an inductive load ($\\varphi = 60°$), $\\alpha$ is set to $45°$. What happens?'
      ),
      options: [
        t('La charge reçoit environ 80 % de la puissance', 'يتلقّى الحمل نحو 80 % من القدرة', 'The load gets about 80 % of the power'),
        t('Le TRIAC conduit en pleine onde', 'يوصل TRIAC الموجة كاملة', 'The TRIAC conducts full wave'),
        t('Le TRIAC ne s’amorce pas', 'لا يُقدح TRIAC', 'The TRIAC does not fire'),
      ],
      correctIndex: 1,
      explanation: t(
        '**Pour $\\alpha \\leq \\varphi$, le courant de l’alternance précédente n’est pas encore éteint.** Le TRIAC enchaîne sans interruption : la commande n’agit plus. La plage utile est $\\varphi < \\alpha < 180°$.',
        '**عند $\\alpha \\leq \\varphi$ لم ينطفئ تيار نصف الموجة السابق بعد.** يتابع TRIAC دون انقطاع: لم يعد التحكّم يؤثّر. المجال المفيد $\\varphi < \\alpha < 180°$.',
        '**For $\\alpha \\leq \\varphi$, the previous half-cycle’s current has not died out yet.** The TRIAC carries on without a break: control no longer acts. The useful range is $\\varphi < \\alpha < 180°$.'
      ),
    },
    teacherNote: t(
      '**Conseil pédagogique.** Montrez l’oscillogramme sans puis avec snubber en échelle microseconde : la différence est spectaculaire et explique pourquoi les fiches techniques séparent $dV/dt$ (statique) et $(dV/dt)_c$ (commutation).',
      '**نصيحة تربوية.** اعرض المنحنى دون snubber ثم معه بمقياس الميكروثانية: الفرق لافت ويشرح لماذا تفصل الأوراق التقنية بين $dV/dt$ (ساكن) و $(dV/dt)_c$ (تبديل).',
      '**Teaching tip.** Show the waveform without, then with, the snubber on a microsecond scale: the difference is striking and explains why datasheets separate static $dV/dt$ from commutating $(dV/dt)_c$.'
    ),
  },
  // ------------------------------------------------------------------ 9
  {
    id: 9,
    slug: 'zero-cross',
    pageRef: 'Ch. 9 · Optotriac',
    title: t('Optotriac, zéro de tension et train d’ondes', 'المقرنة الضوئية، صفر الجهد وقطار الموجات', 'Optotriac, Zero-Cross and Burst Firing'),
    subtitle: t(
      'Un **optotriac** isole le microcontrôleur du secteur. Avec la détection de zéro, il ne commute qu’au passage par zéro : on règle la puissance en comptant des **périodes entières**.',
      '**المقرنة الضوئية** تعزل المتحكّم الدقيق عن الشبكة. ومع كشف الصفر لا تبدّل إلا عند المرور بالصفر: نضبط القدرة بعدّ **أدوار كاملة**.',
      'An **optotriac** isolates the microcontroller from the mains. With zero-cross detection, it switches only at the zero crossing: power is set by counting **whole cycles**.'
    ),
    analogyTitle: t('Le robinet tout ou rien', 'صنبور كل شيء أو لا شيء', 'The All-or-Nothing Tap'),
    analogyText: t(
      'Au lieu d’ouvrir un robinet à moitié, on l’ouvre en grand pendant 3 secondes sur 10.\n\n- En moyenne, le seau reçoit $30\\,\\%$ du débit.\n- On n’ouvre et ne ferme que quand la pression est nulle : pas de coup de bélier.\n- Le robinet est commandé par un faisceau lumineux : aucun contact entre la main et l’eau.',
      'بدلاً من فتح صنبور إلى النصف نفتحه كلياً 3 ثوانٍ من كل 10.\n\n- في المتوسط يتلقّى الدلو $30\\,\\%$ من التدفّق.\n- لا نفتح ولا نغلق إلا حين يكون الضغط منعدماً: لا مطرقة مائية.\n- يُتحكَّم في الصنبور بشعاع ضوئي: لا تماسّ بين اليد والماء.',
      'Instead of opening a tap halfway, open it fully for 3 seconds out of 10.\n\n- On average, the bucket gets $30\\,\\%$ of the flow.\n- You only open and close when pressure is zero: no water hammer.\n- The tap is controlled by a light beam: no contact between hand and water.'
    ),
    theory: [
      {
        fr: "### L’optotriac\nUne LED infrarouge éclaire un petit TRIAC photosensible, qui amorce à son tour le TRIAC de puissance. Isolation typique : $5\\,\\text{kV}$. Il faut un courant LED $\\geq I_{FT}$ :\n$$I_F = \\dfrac{V_{MCU} - V_F}{R_{LED}} \\qquad V_F \\approx 1{,}2\\,\\text{V}$$\nMOC3063 : $I_{FT} = 5\\,\\text{mA}$ ; MOC3052 : $10\\,\\text{mA}$.\n\n[Exemple : MOC3063 visé à $10\\,\\text{mA}$ (marge ×2) : $R = (5 - 1{,}2)/0{,}01 = 380 \\to 390\\,\\Omega$ en $5\\,\\text{V}$ ; $220\\,\\Omega$ en $3{,}3\\,\\text{V}$.]\n\n[À retenir : courant LED au moins égal à $I_{FT}$, avec une marge ×2.]",
        ar: "### المقرنة الضوئية\nLED تحت حمراء تُضيء TRIAC صغيراً حسّاساً للضوء يقدح بدوره TRIAC القدرة. العزل النموذجي: $5\\,\\text{kV}$. يلزم تيار LED $\\geq I_{FT}$:\n$$I_F = \\dfrac{V_{MCU} - V_F}{R_{LED}} \\qquad V_F \\approx 1.2\\,\\text{V}$$\nMOC3063: $I_{FT} = 5\\,\\text{mA}$؛ MOC3052: $10\\,\\text{mA}$.\n\n[مثال : MOC3063 مُستهدف عند $10\\,\\text{mA}$ (هامش ×2): $R = (5 - 1{,}2)/0{,}01 = 380 \\to 390\\,\\Omega$ في $5\\,\\text{V}$؛ و$220\\,\\Omega$ في $3{,}3\\,\\text{V}$.]\n\n[للتذكّر : تيار LED لا يقلّ عن $I_{FT}$ مع هامش ×2.]",
        en: "### The optotriac\nAn infrared LED lights a small photosensitive TRIAC, which in turn fires the power TRIAC. Typical isolation: $5\\,\\text{kV}$. The LED current must be $\\geq I_{FT}$:\n$$I_F = \\dfrac{V_{MCU} - V_F}{R_{LED}} \\qquad V_F \\approx 1.2\\,\\text{V}$$\nMOC3063: $I_{FT} = 5\\,\\text{mA}$; MOC3052: $10\\,\\text{mA}$.\n\n[Example : MOC3063 aimed at $10\\,\\text{mA}$ (×2 margin): $R = (5 - 1.2)/0.01 = 380 \\to 390\\,\\Omega$ at $5\\,\\text{V}$; $220\\,\\Omega$ at $3.3\\,\\text{V}$.]\n\n[Key point : LED current at least $I_{FT}$, with a ×2 margin.]",
      },
      {
        fr: "### Avec ou sans détection de zéro\n- **MOC306x** (zéro de tension) : l’amorçage attend le prochain passage par zéro. Idéal pour le chauffage : pas de front, pas de parasite.\n- **MOC305x** (*random phase*) : amorçage immédiat. Indispensable pour l’angle de phase, où le microcontrôleur choisit lui-même $\\alpha$.\n\n[À retenir : chauffage → détection de zéro ; gradation de lumière → random phase.]",
        ar: "### مع كشف الصفر أو دونه\n- **MOC306x** (صفر الجهد): ينتظر القدح المرور التالي بالصفر. مثالي للتسخين: لا جبهة ولا تشويش.\n- **MOC305x** (*طور عشوائي*): قدح فوري. ضروري لزاوية الطور حيث يختار المتحكّم $\\alpha$ بنفسه.\n\n[للتذكّر : التسخين ← كشف الصفر؛ وتخفيت الإضاءة ← random phase.]",
        en: "### With or without zero-cross\n- **MOC306x** (zero-cross): firing waits for the next zero crossing. Ideal for heating: no edge, no interference.\n- **MOC305x** (*random phase*): immediate firing. Required for phase-angle control, where the microcontroller chooses $\\alpha$ itself.\n\n[Key point : heating → zero-cross; light dimming → random phase.]",
      },
      {
        fr: "### Le train d’ondes\nSur $N$ périodes, on en laisse passer $n$ :\n$$P = P_{max} \\cdot \\dfrac{n}{N}$$\nLa réponse est parfaitement linéaire, le facteur de puissance reste $1$ pendant la conduction. Inconvénient : le scintillement, qui exclut l’éclairage. Pour un radiateur ou un four, dont la constante thermique est de plusieurs minutes, c’est invisible.\n\n[Exemple : $N = 10$, $n = 3$ : $30\\,\\%$ de la puissance, sur un cycle de $200\\,\\text{ms}$ à $50\\,\\text{Hz}$.]\n\n[À retenir : train d’ondes = linéaire et propre, mais réservé aux charges lentes.]",
        ar: "### قطار الموجات\nمن $N$ دوراً نمرّر $n$:\n$$P = P_{max} \\cdot \\dfrac{n}{N}$$\nالاستجابة خطّية تماماً ويبقى عامل القدرة $1$ أثناء التوصيل. العيب: الوميض الذي يستبعد الإنارة. أما لمدفأة أو فرن ثابتهما الحراري بضع دقائق فلا يُلاحظ.\n\n[مثال : $N = 10$ و$n = 3$: $30\\,\\%$ من القدرة على دورة $200\\,\\text{ms}$ عند $50\\,\\text{Hz}$.]\n\n[للتذكّر : قطار الموجات = خطّي ونظيف، لكنه للأحمال البطيئة فقط.]",
        en: "### Burst firing\nOut of $N$ cycles, $n$ are let through:\n$$P = P_{max} \\cdot \\dfrac{n}{N}$$\nThe response is perfectly linear and the power factor stays $1$ during conduction. Drawback: flicker, which rules out lighting. For a heater or oven, with a thermal time constant of minutes, it is invisible.\n\n[Example : $N = 10$, $n = 3$: $30\\,\\%$ of the power, over a $200\\,\\text{ms}$ cycle at $50\\,\\text{Hz}$.]\n\n[Key point : burst firing = linear and clean, but only for slow loads.]",
      },
    ],
    formula: '$I_F = \\dfrac{V_{MCU} - V_F}{R_{LED}} \\geq I_{FT} \\quad \\cdot \\quad P = P_{max} \\cdot \\dfrac{n}{N}$',
    formulaVars: [
      { symbol: '$I_F$', meaning: t('Courant LED de l’optotriac', 'تيار LED المقرنة', 'Optotriac LED current'), unit: '$\\text{mA}$' },
      { symbol: '$I_{FT}$', meaning: t('Seuil de déclenchement LED', 'عتبة قدح LED', 'LED trigger current'), unit: '$\\text{mA}$' },
      { symbol: '$n / N$', meaning: t('Périodes passantes / totales', 'الأدوار الموصلة / الكلّية', 'On cycles / total cycles'), unit: '—' },
    ],
    examples: [
      {
        id: 'burst-heater',
        pageRef: 'Ex. 9.1',
        title: t('Radiateur 2 kW à 3/10', 'مدفأة 2 kW بنسبة 3/10', '2 kW Heater at 3/10'),
        summary: t(
          '3 périodes sur 10 : $600\\,\\text{W}$ en moyenne. Le MOC3063 reçoit $11{,}5\\,\\text{mA}$ sous $5\\,\\text{V}$ avec $330\\,\\Omega$, plus du double de son seuil.',
          '3 أدوار من 10: $600\\,\\text{W}$ في المتوسط. يتلقّى MOC3063 $11.5\\,\\text{mA}$ تحت $5\\,\\text{V}$ مع $330\\,\\Omega$، أي أكثر من ضعف عتبته.',
          '3 cycles out of 10: $600\\,\\text{W}$ on average. The MOC3063 gets $11.5\\,\\text{mA}$ from $5\\,\\text{V}$ through $330\\,\\Omega$, more than twice its threshold.'
        ),
        howItWorks: t(
          '1. $P = 2000 \\times 3/10 = 600\\,\\text{W}$.\n2. $I_F = (5 - 1{,}2)/330 = 11{,}5\\,\\text{mA} \\geq 5\\,\\text{mA}$ : marge confortable (vieillissement de la LED).\n3. Chaque salve commence et finit à un zéro de tension : aucun front.',
          '1. $P = 2000 \\times 3/10 = 600\\,\\text{W}$.\n2. $I_F = (5 - 1.2)/330 = 11.5\\,\\text{mA} \\geq 5\\,\\text{mA}$: هامش مريح (تقادم LED).\n3. كل دفعة تبدأ وتنتهي عند صفر الجهد: لا جبهة.',
          '1. $P = 2000 \\times 3/10 = 600\\,\\text{W}$.\n2. $I_F = (5 - 1.2)/330 = 11.5\\,\\text{mA} \\geq 5\\,\\text{mA}$: comfortable margin (LED ageing).\n3. Each burst starts and ends at a voltage zero: no edge.'
        ),
        components: ['230 V~', 'BTA16-600', 'MOC3063', 'R_LED = 330 Ω', 'Radiateur 2 kW'],
      },
      {
        id: 'opto-3v3',
        pageRef: 'Ex. 9.2',
        title: t('Microcontrôleur 3,3 V : le piège', 'متحكّم 3.3 V: الفخّ', '3.3 V Microcontroller: the Trap'),
        summary: t(
          'Avec $3{,}3\\,\\text{V}$ et $330\\,\\Omega$, $I_F = 6{,}4\\,\\text{mA}$ : suffisant pour un MOC3063, **insuffisant** pour un MOC3052 ($10\\,\\text{mA}$). Il faut $180\\,\\Omega$.',
          'مع $3.3\\,\\text{V}$ و $330\\,\\Omega$ يكون $I_F = 6.4\\,\\text{mA}$: كافٍ لـ MOC3063 و**غير كافٍ** لـ MOC3052 ($10\\,\\text{mA}$). يلزم $180\\,\\Omega$.',
          'With $3.3\\,\\text{V}$ and $330\\,\\Omega$, $I_F = 6.4\\,\\text{mA}$: enough for a MOC3063, **not enough** for a MOC3052 ($10\\,\\text{mA}$). You need $180\\,\\Omega$.'
        ),
        howItWorks: t(
          '- $I_F = (3{,}3 - 1{,}2)/330 = 6{,}36\\,\\text{mA} < 10\\,\\text{mA}$.\n- $R_{LED} = (3{,}3 - 1{,}2)/0{,}0117 \\approx 180\\,\\Omega$ → $11{,}7\\,\\text{mA}$.\n- Vérifiez que la broche du microcontrôleur supporte ce courant (souvent $\\leq 20\\,\\text{mA}$).',
          '- $I_F = (3.3 - 1.2)/330 = 6.36\\,\\text{mA} < 10\\,\\text{mA}$.\n- $R_{LED} = (3.3 - 1.2)/0.0117 \\approx 180\\,\\Omega$ ← $11.7\\,\\text{mA}$.\n- تحقّق من أن منفذ المتحكّم يتحمّل هذا التيار (غالباً $\\leq 20\\,\\text{mA}$).',
          '- $I_F = (3.3 - 1.2)/330 = 6.36\\,\\text{mA} < 10\\,\\text{mA}$.\n- $R_{LED} = (3.3 - 1.2)/0.0117 \\approx 180\\,\\Omega$ → $11.7\\,\\text{mA}$.\n- Check that the microcontroller pin can supply this current (often $\\leq 20\\,\\text{mA}$).'
        ),
        components: ['V_MCU = 3,3 V', 'MOC3052', 'R_LED = 330 Ω', 'BTA16-600'],
      },
    ],
    prediction: {
      question: t(
        'Pour faire varier la luminosité d’une lampe halogène depuis un microcontrôleur, quel optotriac choisir ?',
        'لتغيير إضاءة مصباح هالوجين من متحكّم دقيق، أيّ مقرنة ضوئية نختار؟',
        'To dim a halogen lamp from a microcontroller, which optotriac should you choose?'
      ),
      options: [
        t('MOC3063 (zéro de tension)', 'MOC3063 (صفر الجهد)', 'MOC3063 (zero-cross)'),
        t('MOC3052 (phase aléatoire)', 'MOC3052 (طور عشوائي)', 'MOC3052 (random phase)'),
        t('Les deux conviennent', 'كلاهما يصلح', 'Either works'),
      ],
      correctIndex: 1,
      explanation: t(
        '**Varier une lampe exige l’angle de phase**, donc un amorçage au moment choisi. Un MOC3063 attendrait le zéro suivant : on ne pourrait faire que du train d’ondes, qui scintille.',
        '**تغيير إضاءة مصباح يتطلّب زاوية الطور**، أي قدحاً في اللحظة المختارة. أما MOC3063 فينتظر الصفر التالي: فلا يتاح إلا قطار الموجات الذي يومض.',
        '**Dimming a lamp needs phase-angle control**, i.e. firing at a chosen moment. A MOC3063 would wait for the next zero: only burst firing, which flickers, would be possible.'
      ),
    },
    teacherNote: t(
      '**Conseil pédagogique.** Faites comparer, pour la même puissance de $50\\,\\%$, l’angle de phase ($\\alpha = 90°$, $FP = 0{,}71$) et le train d’ondes (5/10, $FP$ égal à 1 pendant la conduction) : même énergie, effets différents sur le réseau.',
      '**نصيحة تربوية.** اطلب المقارنة، لقدرة $50\\,\\%$ نفسها، بين زاوية الطور ($\\alpha = 90°$، $FP = 0.71$) وقطار الموجات (5/10، $FP$ يساوي 1 أثناء التوصيل): الطاقة نفسها وآثار مختلفة على الشبكة.',
      '**Teaching tip.** Compare, at the same $50\\,\\%$ power, phase-angle ($\\alpha = 90°$, $PF = 0.71$) and burst firing (5/10, $PF$ of 1 while conducting): same energy, different effects on the grid.'
    ),
  },
  // ------------------------------------------------------------------ 10
  {
    id: 10,
    slug: 'thermal',
    pageRef: 'Ch. 10 · Dissipation',
    title: t('Pertes et dissipateur thermique', 'الضياعات والمبدّد الحراري', 'Losses and the Heatsink'),
    subtitle: t(
      'Un TRIAC passant perd environ $1\\,\\text{W}$ par ampère. Au-delà de quelques ampères, sans **dissipateur**, la jonction dépasse $125\\,°\\text{C}$ et le composant est détruit.',
      'يفقد TRIAC الموصل نحو $1\\,\\text{W}$ لكل أمبير. وبعد بضعة أمبيرات ودون **مبدّد** تتجاوز الوصلة $125\\,°\\text{C}$ ويتلف المكوّن.',
      'A conducting TRIAC loses about $1\\,\\text{W}$ per amp. Beyond a few amps, without a **heatsink**, the junction exceeds $125\\,°\\text{C}$ and the part is destroyed.'
    ),
    analogyTitle: t('Le radiateur de voiture', 'مشعّ السيارة', 'The Car Radiator'),
    analogyText: t(
      'Le moteur produit de la chaleur ; elle doit traverser plusieurs obstacles pour rejoindre l’air.\n\n- Chaque obstacle est une **résistance thermique** (en K/W).\n- Plus la somme est grande, plus le moteur doit être chaud pour évacuer la même chaleur.\n- Le radiateur remplace un gros obstacle (le boîtier nu) par un petit.',
      'ينتج المحرّك حرارة؛ يجب أن تعبر عدّة عوائق لتصل إلى الهواء.\n\n- كل عائق **مقاومة حرارية** (بـ K/W).\n- كلّما كبر المجموع وجب أن يسخن المحرّك أكثر ليُخرج الحرارة نفسها.\n- يستبدل المشعّ عائقاً كبيراً (العلبة العارية) بعائق صغير.',
      'The engine makes heat; it must cross several obstacles to reach the air.\n\n- Each obstacle is a **thermal resistance** (in K/W).\n- The larger the sum, the hotter the engine must be to shed the same heat.\n- The radiator replaces a big obstacle (the bare package) with a small one.'
    ),
    theory: [
      {
        fr: "### Pertes en conduction\nLe TRIAC se modélise par une tension de seuil et une résistance :\n$$P_T = V_{T0} \\cdot I_{moy} + r_T \\cdot I_{eff}^2 \\qquad I_{moy} = \\dfrac{2\\sqrt 2}{\\pi} I_{eff}$$\nBT136 : $V_{T0} = 0{,}9\\,\\text{V}$, $r_T = 0{,}1\\,\\Omega$. BTA16 : $0{,}85\\,\\text{V}$ et $25\\,\\text{m}\\Omega$.\n\n[Exemple : BT136 à $4\\,\\text{A}$ efficaces : $I_{moy} = 3{,}6\\,\\text{A}$, $P_T = 0{,}9 \\times 3{,}6 + 0{,}1 \\times 16 \\approx 4{,}8\\,\\text{W}$.]\n\n[À retenir : comptez environ $1\\,\\text{W}$ par ampère, plus le terme $r_T \\cdot I^2$.]",
        ar: "### ضياعات التوصيل\nيُنمذج TRIAC بجهد عتبة ومقاومة:\n$$P_T = V_{T0} \\cdot I_{moy} + r_T \\cdot I_{eff}^2 \\qquad I_{moy} = \\dfrac{2\\sqrt 2}{\\pi} I_{eff}$$\nBT136: $V_{T0} = 0.9\\,\\text{V}$ و $r_T = 0.1\\,\\Omega$. BTA16: $0.85\\,\\text{V}$ و $25\\,\\text{m}\\Omega$.\n\n[مثال : BT136 عند $4\\,\\text{A}$ فعّالة: $I_{moy} = 3{,}6\\,\\text{A}$ و$P_T = 0{,}9 \\times 3{,}6 + 0{,}1 \\times 16 \\approx 4{,}8\\,\\text{W}$.]\n\n[للتذكّر : احسب نحو $1\\,\\text{W}$ لكل أمبير، زائد الحدّ $r_T \\cdot I^2$.]",
        en: "### Conduction losses\nThe TRIAC is modelled by a threshold voltage and a resistance:\n$$P_T = V_{T0} \\cdot I_{avg} + r_T \\cdot I_{rms}^2 \\qquad I_{avg} = \\dfrac{2\\sqrt 2}{\\pi} I_{rms}$$\nBT136: $V_{T0} = 0.9\\,\\text{V}$, $r_T = 0.1\\,\\Omega$. BTA16: $0.85\\,\\text{V}$ and $25\\,\\text{m}\\Omega$.\n\n[Example : a BT136 at $4\\,\\text{A}$ RMS: $I_{moy} = 3.6\\,\\text{A}$, $P_T = 0.9 \\times 3.6 + 0.1 \\times 16 \\approx 4.8\\,\\text{W}$.]\n\n[Key point : count roughly $1\\,\\text{W}$ per amp, plus the $r_T \\cdot I^2$ term.]",
      },
      {
        fr: "### La loi d’Ohm thermique\n$$T_j = T_a + P_T \\cdot R_{th}$$\n- Sans dissipateur : $R_{th} = R_{th(j-a)} \\approx 60\\,\\text{K/W}$ (TO-220).\n- Avec : $R_{th} = R_{th(j-c)} + R_{th(c-s)} + R_{th(s-a)}$, avec $R_{th(c-s)} \\approx 0{,}5\\,\\text{K/W}$ (graisse thermique).\n\n[Exemple : ces $4{,}8\\,\\text{W}$ sans dissipateur : $T_j = 25 + 4{,}8 \\times 60 \\approx 313\\,°\\text{C}$, destruction assurée.]\n\n[À retenir : en TO-220, au-delà d’environ $1\\,\\text{W}$, le dissipateur devient obligatoire.]",
        ar: "### قانون أوم الحراري\n$$T_j = T_a + P_T \\cdot R_{th}$$\n- دون مبدّد: $R_{th} = R_{th(j-a)} \\approx 60\\,\\text{K/W}$ (TO-220).\n- معه: $R_{th} = R_{th(j-c)} + R_{th(c-s)} + R_{th(s-a)}$، مع $R_{th(c-s)} \\approx 0.5\\,\\text{K/W}$ (معجون حراري).\n\n[مثال : هذه الـ $4{,}8\\,\\text{W}$ دون مشتّت: $T_j = 25 + 4{,}8 \\times 60 \\approx 313\\,°\\text{C}$، تلف مؤكّد.]\n\n[للتذكّر : في علبة TO-220، فوق نحو $1\\,\\text{W}$ يصبح المشتّت ضرورياً.]",
        en: "### Thermal Ohm’s law\n$$T_j = T_a + P_T \\cdot R_{th}$$\n- Without a heatsink: $R_{th} = R_{th(j-a)} \\approx 60\\,\\text{K/W}$ (TO-220).\n- With one: $R_{th} = R_{th(j-c)} + R_{th(c-s)} + R_{th(s-a)}$, with $R_{th(c-s)} \\approx 0.5\\,\\text{K/W}$ (thermal grease).\n\n[Example : those $4.8\\,\\text{W}$ with no heatsink: $T_j = 25 + 4.8 \\times 60 \\approx 313\\,°\\text{C}$, certain destruction.]\n\n[Key point : in a TO-220, above about $1\\,\\text{W}$, a heatsink becomes mandatory.]",
      },
      {
        fr: "### Choisir le dissipateur\n$$R_{th(s-a)} \\leq \\dfrac{T_{j,max} - T_a}{P_T} - R_{th(j-c)} - R_{th(c-s)}$$\nPrenez une marge : viser $T_j \\leq 100\\,°\\text{C}$ plutôt que $125\\,°\\text{C}$. Les **BTA** ont une languette isolée, les **BTB** non : sur un BTB, la languette est au potentiel de MT2, donc du secteur.\n\n[Exemple : $4{,}8\\,\\text{W}$, $T_a = 40\\,°\\text{C}$, cible $100\\,°\\text{C}$, $R_{th(j-c)} = 3\\,\\text{K/W}$ : $R_{th(s-a)} \\leq 60/4{,}8 - 3 - 0{,}5 \\approx 9\\,\\text{K/W}$.]\n\n[À retenir : choisissez un dissipateur dont le $R_{th}$ est sous la valeur calculée, jamais au-dessus.]",
        ar: "### اختيار المبدّد\n$$R_{th(s-a)} \\leq \\dfrac{T_{j,max} - T_a}{P_T} - R_{th(j-c)} - R_{th(c-s)}$$\nخذ هامشاً: استهدف $T_j \\leq 100\\,°\\text{C}$ بدلاً من $125\\,°\\text{C}$. لسان **BTA** معزول ولسان **BTB** لا: في BTB يكون اللسان على كمون MT2، أي الشبكة.\n\n[مثال : $4{,}8\\,\\text{W}$ و$T_a = 40\\,°\\text{C}$ والهدف $100\\,°\\text{C}$ و$R_{th(j-c)} = 3\\,\\text{K/W}$: $R_{th(s-a)} \\leq 60/4{,}8 - 3 - 0{,}5 \\approx 9\\,\\text{K/W}$.]\n\n[للتذكّر : اختر مشتّتاً قيمة $R_{th}$ فيه أقلّ من القيمة المحسوبة لا أكبر.]",
        en: "### Choosing the heatsink\n$$R_{th(s-a)} \\leq \\dfrac{T_{j,max} - T_a}{P_T} - R_{th(j-c)} - R_{th(c-s)}$$\nKeep a margin: aim for $T_j \\leq 100\\,°\\text{C}$ rather than $125\\,°\\text{C}$. **BTA** parts have an insulated tab, **BTB** parts do not: on a BTB, the tab is at MT2 potential, i.e. mains.\n\n[Example : $4.8\\,\\text{W}$, $T_a = 40\\,°\\text{C}$, target $100\\,°\\text{C}$, $R_{th(j-c)} = 3\\,\\text{K/W}$: $R_{th(s-a)} \\leq 60/4.8 - 3 - 0.5 \\approx 9\\,\\text{K/W}$.]\n\n[Key point : pick a heatsink whose $R_{th}$ is below the calculated value, never above.]",
      },
    ],
    formula: '$P_T = V_{T0} I_{moy} + r_T I_{eff}^2 \\quad \\cdot \\quad T_j = T_a + P_T \\cdot R_{th} \\quad \\cdot \\quad R_{th} = R_{jc} + R_{cs} + R_{sa}$',
    formulaVars: [
      { symbol: '$P_T$', meaning: t('Pertes dans le TRIAC', 'ضياعات TRIAC', 'TRIAC losses'), unit: '$\\text{W}$' },
      { symbol: '$T_j$', meaning: t('Température de jonction', 'حرارة الوصلة', 'Junction temperature'), unit: '$°\\text{C}$' },
      { symbol: '$T_a$', meaning: t('Température ambiante', 'الحرارة المحيطة', 'Ambient temperature'), unit: '$°\\text{C}$' },
      { symbol: '$R_{th}$', meaning: t('Résistance thermique totale', 'المقاومة الحرارية الكلّية', 'Total thermal resistance'), unit: '$\\text{K/W}$' },
    ],
    examples: [
      {
        id: 'therm-lamp',
        pageRef: 'Ex. 10.1',
        title: t('Lampe 60 W : pas besoin de dissipateur', 'مصباح 60 W: لا حاجة لمبدّد', '60 W Lamp: No Heatsink Needed'),
        summary: t(
          '$I_{eff} = 0{,}26\\,\\text{A}$, $P_T = 0{,}22\\,\\text{W}$ : $T_j = 25 + 0{,}22 \\times 60 \\approx 38\\,°\\text{C}$. Le BT136 nu suffit largement.',
          '$I_{eff} = 0.26\\,\\text{A}$ و $P_T = 0.22\\,\\text{W}$: $T_j = 25 + 0.22 \\times 60 \\approx 38\\,°\\text{C}$. يكفي BT136 عارياً بكثير.',
          '$I_{rms} = 0.26\\,\\text{A}$, $P_T = 0.22\\,\\text{W}$: $T_j = 25 + 0.22 \\times 60 \\approx 38\\,°\\text{C}$. A bare BT136 is plenty.'
        ),
        howItWorks: t(
          '- $I_{moy} = 0{,}9 \\times 0{,}261 = 0{,}235\\,\\text{A}$.\n- $P_T = 0{,}9 \\times 0{,}235 + 0{,}1 \\times 0{,}261^2 = 0{,}218\\,\\text{W}$.\n- Montez la charge : vers $1\\,\\text{A}$ ($230\\,\\text{W}$), le BT136 nu atteint déjà $\\approx 80\\,°\\text{C}$.',
          '- $I_{moy} = 0.9 \\times 0.261 = 0.235\\,\\text{A}$.\n- $P_T = 0.9 \\times 0.235 + 0.1 \\times 0.261^2 = 0.218\\,\\text{W}$.\n- ارفع الحمل: نحو $1\\,\\text{A}$ ($230\\,\\text{W}$) يبلغ BT136 العاري نحو $\\approx 80\\,°\\text{C}$.',
          '- $I_{avg} = 0.9 \\times 0.261 = 0.235\\,\\text{A}$.\n- $P_T = 0.9 \\times 0.235 + 0.1 \\times 0.261^2 = 0.218\\,\\text{W}$.\n- Raise the load: around $1\\,\\text{A}$ ($230\\,\\text{W}$), the bare BT136 already reaches $\\approx 80\\,°\\text{C}$.'
        ),
        components: ['230 V~', 'BT136-600', 'Lampe 60 W', 'T_a = 25 °C'],
      },
      {
        id: 'therm-heater',
        pageRef: 'Ex. 10.2',
        title: t('Chauffe-eau 2 kW : dissipateur obligatoire', 'سخّان 2 kW: المبدّد إلزامي', '2 kW Water Heater: Heatsink Required'),
        summary: t(
          '$8{,}7\\,\\text{A}$ dans un BTA16 : $P_T = 8{,}5\\,\\text{W}$. Nu : $T_j > 500\\,°\\text{C}$. Avec $5\\,\\text{K/W}$ à $T_a = 40\\,°\\text{C}$ : $T_j \\approx 97\\,°\\text{C}$.',
          '$8.7\\,\\text{A}$ في BTA16: $P_T = 8.5\\,\\text{W}$. عارياً: $T_j > 500\\,°\\text{C}$. ومع $5\\,\\text{K/W}$ عند $T_a = 40\\,°\\text{C}$: $T_j \\approx 97\\,°\\text{C}$.',
          '$8.7\\,\\text{A}$ in a BTA16: $P_T = 8.5\\,\\text{W}$. Bare: $T_j > 500\\,°\\text{C}$. With $5\\,\\text{K/W}$ at $T_a = 40\\,°\\text{C}$: $T_j \\approx 97\\,°\\text{C}$.'
        ),
        howItWorks: t(
          '1. $I_{eff} = 2000/230 = 8{,}70\\,\\text{A}$ ; un BT136 ($4\\,\\text{A}$) est exclu.\n2. $P_T = 0{,}85 \\times 7{,}83 + 0{,}025 \\times 75{,}6 = 8{,}54\\,\\text{W}$.\n3. $R_{th} = 1{,}2 + 0{,}5 + 5 = 6{,}7\\,\\text{K/W}$ → $T_j = 40 + 57 = 97\\,°\\text{C}$.\n4. Dissipateur maximal admissible : $R_{th(s-a)} \\leq 8{,}25\\,\\text{K/W}$.',
          '1. $I_{eff} = 2000/230 = 8.70\\,\\text{A}$؛ يُستبعد BT136 ($4\\,\\text{A}$).\n2. $P_T = 0.85 \\times 7.83 + 0.025 \\times 75.6 = 8.54\\,\\text{W}$.\n3. $R_{th} = 1.2 + 0.5 + 5 = 6.7\\,\\text{K/W}$ ← $T_j = 40 + 57 = 97\\,°\\text{C}$.\n4. أقصى مبدّد مقبول: $R_{th(s-a)} \\leq 8.25\\,\\text{K/W}$.',
          '1. $I_{rms} = 2000/230 = 8.70\\,\\text{A}$; a BT136 ($4\\,\\text{A}$) is ruled out.\n2. $P_T = 0.85 \\times 7.83 + 0.025 \\times 75.6 = 8.54\\,\\text{W}$.\n3. $R_{th} = 1.2 + 0.5 + 5 = 6.7\\,\\text{K/W}$ → $T_j = 40 + 57 = 97\\,°\\text{C}$.\n4. Largest acceptable heatsink: $R_{th(s-a)} \\leq 8.25\\,\\text{K/W}$.'
        ),
        components: ['230 V~', 'BTA16-600', 'Dissipateur 5 K/W', 'T_a = 40 °C'],
      },
    ],
    prediction: {
      question: t(
        'Un TRIAC dissipe $5\\,\\text{W}$, $R_{th(j-c)} + R_{th(c-s)} = 2\\,\\text{K/W}$, $T_a = 30\\,°\\text{C}$. Pour $T_j \\leq 110\\,°\\text{C}$, quel dissipateur au maximum ?',
        'TRIAC يبدّد $5\\,\\text{W}$ و $R_{th(j-c)} + R_{th(c-s)} = 2\\,\\text{K/W}$ و $T_a = 30\\,°\\text{C}$. لـ $T_j \\leq 110\\,°\\text{C}$، ما أقصى مبدّد؟',
        'A TRIAC dissipates $5\\,\\text{W}$, $R_{th(j-c)} + R_{th(c-s)} = 2\\,\\text{K/W}$, $T_a = 30\\,°\\text{C}$. For $T_j \\leq 110\\,°\\text{C}$, what is the largest heatsink?'
      ),
      options: [
        t('$16\\,\\text{K/W}$', '$16\\,\\text{K/W}$', '$16\\,\\text{K/W}$'),
        t('$14\\,\\text{K/W}$', '$14\\,\\text{K/W}$', '$14\\,\\text{K/W}$'),
        t('$22\\,\\text{K/W}$', '$22\\,\\text{K/W}$', '$22\\,\\text{K/W}$'),
      ],
      correctIndex: 1,
      explanation: t(
        '**$(110 - 30)/5 = 16\\,\\text{K/W}$ au total, moins $2\\,\\text{K/W}$ déjà pris par le boîtier et l’interface : $14\\,\\text{K/W}$.** Un dissipateur de valeur plus faible (plus gros) convient aussi.',
        '**$(110 - 30)/5 = 16\\,\\text{K/W}$ إجمالاً، ناقص $2\\,\\text{K/W}$ تأخذها العلبة والواجهة: $14\\,\\text{K/W}$.** ويصلح أيضاً مبدّد بقيمة أصغر (أكبر حجماً).',
        '**$(110 - 30)/5 = 16\\,\\text{K/W}$ in total, minus the $2\\,\\text{K/W}$ already taken by the package and interface: $14\\,\\text{K/W}$.** A lower-value (bigger) heatsink also works.'
      ),
    },
    teacherNote: t(
      '**Conseil pédagogique.** Insistez sur le sens de la variable : un dissipateur de $2\\,\\text{K/W}$ est **plus gros** qu’un de $10\\,\\text{K/W}$. Rappelez aussi que BTB ≠ BTA : languette sous tension.',
      '**نصيحة تربوية.** أكّد على معنى المتغيّر: مبدّد $2\\,\\text{K/W}$ **أكبر** من مبدّد $10\\,\\text{K/W}$. وذكّر أيضاً بأن BTB ≠ BTA: اللسان تحت الجهد.',
      '**Teaching tip.** Stress what the number means: a $2\\,\\text{K/W}$ heatsink is **bigger** than a $10\\,\\text{K/W}$ one. Also remind students that BTB ≠ BTA: the tab is live.'
    ),
  },
  {
    id: 11,
    slug: "power-rectifiers",
    pageRef: "Ch. 11 · Puissance",
    title: {
      fr: "Étages de puissance : redresseurs commandés",
      ar: "مراحل القدرة: المقوّمات المتحكَّم فيها",
      en: "Power Stages: Controlled Rectifiers",
    },
    subtitle: {
      fr: "Avec des thyristors, on transforme le secteur en **tension continue réglable** pour un moteur à courant continu — et, avec un pont complet, on peut même **renvoyer l’énergie au réseau**.",
      ar: "بالثايرستورات نحوّل الشبكة إلى **جهد مستمرّ قابل للضبط** لمحرّك تيار مستمرّ — وبالجسر الكامل يمكن حتى **إعادة الطاقة إلى الشبكة**.",
      en: "With thyristors, the mains becomes an **adjustable DC voltage** for a DC motor — and with a full bridge, energy can even be **sent back to the grid**.",
    },
    analogyTitle: {
      fr: "La marée et la roue à aubes",
      ar: "المدّ والعجلة ذات الريش",
      en: "The Tide and the Water Wheel",
    },
    analogyText: {
      fr: "La **marée** (le secteur) monte et descend sans cesse. Des **vannes** (les thyristors) laissent entrer l’eau dans un canal qui fait tourner une **roue à aubes** (le moteur).\n\n- On ouvre les vannes **en retard** (angle $\\alpha$) : plus le retard est grand, moins le canal reçoit d’eau.\n- La roue est **lourde** (l’inductance $L$) : elle continue de tourner entre deux marées et entretient le courant.\n- Si la roue est **entraînée** par la charge (ascenseur qui descend), elle peut pousser l’eau vers la mer : l’énergie retourne au réseau.",
      ar: "**المدّ** (الشبكة) يرتفع وينخفض باستمرار. **صمّامات** (الثايرستورات) تُدخل الماء إلى قناة تدير **عجلة ذات ريش** (المحرّك).\n\n- نفتح الصمّامات **متأخّرين** (الزاوية $\\alpha$): كلّما كبر التأخير قلّ الماء الذي تتلقّاه القناة.\n- العجلة **ثقيلة** (الحثّ $L$): تواصل الدوران بين مدّين وتحافظ على التيار.\n- وإذا كانت العجلة **مدفوعة** بالحمل (مصعد نازل) أمكنها دفع الماء نحو البحر: تعود الطاقة إلى الشبكة.",
      en: "The **tide** (the mains) rises and falls endlessly. **Gates** (the thyristors) let water into a channel that turns a **water wheel** (the motor).\n\n- The gates open **late** (angle $\\alpha$): the larger the delay, the less water reaches the channel.\n- The wheel is **heavy** (the inductance $L$): it keeps turning between two tides and sustains the current.\n- If the wheel is **driven** by the load (a lift going down), it can push water back to the sea: energy returns to the grid.",
    },
    theory: [
      {
        fr: "## Simple alternance sur charge R-L\nUn seul thyristor, amorcé à l’angle $\\alpha$ de chaque alternance positive. Sur une résistance pure, il se bloque à $180°$ et :\n$$V_d = \\dfrac{\\hat V}{2\\pi}(1 + \\cos\\alpha)$$\n\nAvec une **inductance**, le courant ne peut pas s’annuler brutalement : le thyristor continue de conduire **après $180°$**, jusqu’à l’angle d’extinction $\\beta$. Pendant ce temps $v_d = v_s < 0$ et la tension moyenne chute :\n$$V_d = \\dfrac{\\hat V}{2\\pi}(\\cos\\alpha - \\cos\\beta)$$\n\n**La diode de roue libre** ($D_{RL}$, en inverse aux bornes de la charge) prend le courant dès que $v_s$ devient négative : $v_d$ reste à $0$ au lieu de devenir négative, et l’on retrouve $\\dfrac{\\hat V}{2\\pi}(1 + \\cos\\alpha)$.\n\n[Exemple : $230\\,\\text{V}$, $R = 20\\,\\Omega$, $L = 0{,}2\\,\\text{H}$, $\\alpha = 60°$. Sans roue libre : $\\beta \\approx 256°$, $V_d \\approx 38\\,\\text{V}$. Avec : $V_d \\approx 78\\,\\text{V}$, courant continu de $3{,}9\\,\\text{A}$.]",
        ar: "## أحادي النوبة على حمل R-L\nثايرستور واحد يُقدح عند الزاوية $\\alpha$ من كل نصف موجة موجب. على مقاومة صرفة ينحجب عند $180°$ و:\n$$V_d = \\dfrac{\\hat V}{2\\pi}(1 + \\cos\\alpha)$$\n\nمع **حثّ** لا يمكن للتيار أن ينعدم فجأة: يواصل الثايرستور التوصيل **بعد $180°$** حتى زاوية الانطفاء $\\beta$. وخلال ذلك $v_d = v_s < 0$ فينخفض الجهد المتوسط:\n$$V_d = \\dfrac{\\hat V}{2\\pi}(\\cos\\alpha - \\cos\\beta)$$\n\n**صمام العجلة الحرّة** ($D_{RL}$، معكوس على طرفي الحمل) يأخذ التيار ما إن يصبح $v_s$ سالباً: يبقى $v_d$ عند $0$ بدل أن يصبح سالباً، ونعود إلى $\\dfrac{\\hat V}{2\\pi}(1 + \\cos\\alpha)$.\n\n[مثال : $230\\,\\text{V}$، $R = 20\\,\\Omega$، $L = 0.2\\,\\text{H}$، $\\alpha = 60°$. دون عجلة حرّة: $\\beta \\approx 256°$ و$V_d \\approx 38\\,\\text{V}$. ومعها: $V_d \\approx 78\\,\\text{V}$ وتيار مستمرّ قدره $3.9\\,\\text{A}$.]",
        en: "## Half-wave on an R-L load\nA single thyristor, fired at angle $\\alpha$ of each positive half-cycle. On a pure resistor it turns off at $180°$ and:\n$$V_d = \\dfrac{\\hat V}{2\\pi}(1 + \\cos\\alpha)$$\n\nWith an **inductance**, the current cannot stop abruptly: the thyristor keeps conducting **past $180°$**, up to the extinction angle $\\beta$. Meanwhile $v_d = v_s < 0$ and the average voltage drops:\n$$V_d = \\dfrac{\\hat V}{2\\pi}(\\cos\\alpha - \\cos\\beta)$$\n\n**The freewheeling diode** ($D_{FW}$, reverse-connected across the load) takes the current as soon as $v_s$ turns negative: $v_d$ stays at $0$ instead of going negative, and we get back $\\dfrac{\\hat V}{2\\pi}(1 + \\cos\\alpha)$.\n\n[Example : $230\\,\\text{V}$, $R = 20\\,\\Omega$, $L = 0.2\\,\\text{H}$, $\\alpha = 60°$. Without freewheeling: $\\beta \\approx 256°$, $V_d \\approx 38\\,\\text{V}$. With it: $V_d \\approx 78\\,\\text{V}$, continuous current of $3.9\\,\\text{A}$.]",
      },
      {
        fr: "## Le pont mixte (2 thyristors + 2 diodes)\nLes deux alternances sont utilisées : T1 conduit sur l’alternance positive, T2 sur la négative. Les diodes D1 et D2 assurent le retour.\n$$V_d = \\dfrac{\\hat V}{\\pi}(1 + \\cos\\alpha)$$\n\n- Quand $v_s$ change de signe, le courant passe par un thyristor et la diode **du même bras** : c’est une **roue libre naturelle**, sans composant supplémentaire.\n- $v_d$ ne devient **jamais négative** : $V_d$ varie de $2\\hat V/\\pi$ ($\\alpha = 0$) à $0$ ($\\alpha = 180°$).\n- Moins cher qu’un pont complet (2 thyristors au lieu de 4) et meilleur facteur de puissance aux grands $\\alpha$.\n\n[À retenir : un pont mixte ne fonctionne qu’en **redresseur** (premier quadrant) : il ne peut pas freiner un moteur en renvoyant l’énergie au réseau.]",
        ar: "## الجسر المختلط (ثايرستوران + صمامان)\nيُستعمل نصفا الموجة: يوصل T1 في النصف الموجب وT2 في السالب، ويؤمّن الصمامان D1 وD2 العودة.\n$$V_d = \\dfrac{\\hat V}{\\pi}(1 + \\cos\\alpha)$$\n\n- عندما يغيّر $v_s$ إشارته يمرّ التيار عبر ثايرستور وصمام **من الذراع نفسه**: هذه **عجلة حرّة طبيعية** دون مكوّن إضافي.\n- لا يصبح $v_d$ **سالباً أبداً**: يتغيّر $V_d$ من $2\\hat V/\\pi$ ($\\alpha = 0$) إلى $0$ ($\\alpha = 180°$).\n- أرخص من الجسر الكامل (ثايرستوران بدل أربعة) ومعامل قدرة أفضل عند الزوايا الكبيرة.\n\n[للتذكّر : الجسر المختلط لا يعمل إلا **مقوّماً** (الربع الأول): لا يستطيع فرملة محرّك بإعادة الطاقة إلى الشبكة.]",
        en: "## The half-controlled bridge (2 thyristors + 2 diodes)\nBoth half-cycles are used: T1 conducts on the positive one, T2 on the negative one. Diodes D1 and D2 provide the return path.\n$$V_d = \\dfrac{\\hat V}{\\pi}(1 + \\cos\\alpha)$$\n\n- When $v_s$ changes sign, the current flows through a thyristor and the diode **of the same leg**: this is **natural freewheeling**, with no extra component.\n- $v_d$ **never goes negative**: $V_d$ ranges from $2\\hat V/\\pi$ ($\\alpha = 0$) down to $0$ ($\\alpha = 180°$).\n- Cheaper than a full bridge (2 thyristors instead of 4) and a better power factor at large $\\alpha$.\n\n[Key point : a half-controlled bridge only works as a **rectifier** (first quadrant): it cannot brake a motor by returning energy to the grid.]",
      },
      {
        fr: "## Le pont complet (4 thyristors)\nLes thyristors sont amorcés **par paires** : T1 + T4 à $\\alpha$, puis T2 + T3 à $\\alpha + 180°$. Une paire ne se bloque que lorsque l’autre est amorcée (**commutation naturelle** par le réseau).\n\nSi l’inductance est assez grande, le courant ne s’annule jamais (**conduction continue**) et :\n$$V_d = \\dfrac{2\\hat V}{\\pi}\\cos\\alpha$$\n\n- $\\alpha < 90°$ : $V_d > 0$, fonctionnement **redresseur**.\n- $\\alpha > 90°$ : $V_d < 0$ alors que le courant reste positif (les thyristors ne conduisent que dans un sens).\n- Côté réseau, le courant est presque carré et **décalé de $\\alpha$** : $FP \\approx 0{,}9\\cos\\alpha$. À faible vitesse (grand $\\alpha$), le pont consomme beaucoup de puissance réactive.\n\n[Exemple : $230\\,\\text{V}$, $\\alpha = 45°$, $R = 10\\,\\Omega$, $L = 0{,}5\\,\\text{H}$ : $V_d = 207 \\times 0{,}707 = 146\\,\\text{V}$, $I_d = 14{,}6\\,\\text{A}$, $FP \\approx 0{,}64$.]",
        ar: "## الجسر الكامل (4 ثايرستورات)\nتُقدح الثايرستورات **أزواجاً**: T1 + T4 عند $\\alpha$ ثم T2 + T3 عند $\\alpha + 180°$. ولا ينحجب زوج إلا عند قدح الآخر (**تبديل طبيعي** بالشبكة).\n\nإذا كان الحثّ كبيراً بما يكفي لا ينعدم التيار أبداً (**توصيل مستمرّ**) و:\n$$V_d = \\dfrac{2\\hat V}{\\pi}\\cos\\alpha$$\n\n- $\\alpha < 90°$: $V_d > 0$، عمل **مقوّم**.\n- $\\alpha > 90°$: $V_d < 0$ بينما يبقى التيار موجباً (الثايرستورات لا توصل إلا في اتجاه واحد).\n- من جهة الشبكة، التيار شبه مربّع و**مزاح بـ $\\alpha$**: $FP \\approx 0.9\\cos\\alpha$. عند السرعة المنخفضة ($\\alpha$ كبيرة) يستهلك الجسر قدرة ردّية كبيرة.\n\n[مثال : $230\\,\\text{V}$، $\\alpha = 45°$، $R = 10\\,\\Omega$، $L = 0.5\\,\\text{H}$: $V_d = 207 \\times 0.707 = 146\\,\\text{V}$، $I_d = 14.6\\,\\text{A}$، $FP \\approx 0.64$.]",
        en: "## The full bridge (4 thyristors)\nThe thyristors are fired **in pairs**: T1 + T4 at $\\alpha$, then T2 + T3 at $\\alpha + 180°$. A pair only turns off when the other one is fired (**natural commutation** by the grid).\n\nIf the inductance is large enough, the current never reaches zero (**continuous conduction**) and:\n$$V_d = \\dfrac{2\\hat V}{\\pi}\\cos\\alpha$$\n\n- $\\alpha < 90°$: $V_d > 0$, **rectifier** operation.\n- $\\alpha > 90°$: $V_d < 0$ while the current stays positive (thyristors only conduct one way).\n- On the grid side, the current is nearly square and **shifted by $\\alpha$**: $PF \\approx 0.9\\cos\\alpha$. At low speed (large $\\alpha$), the bridge draws a lot of reactive power.\n\n[Example : $230\\,\\text{V}$, $\\alpha = 45°$, $R = 10\\,\\Omega$, $L = 0.5\\,\\text{H}$: $V_d = 207 \\times 0.707 = 146\\,\\text{V}$, $I_d = 14.6\\,\\text{A}$, $PF \\approx 0.64$.]",
      },
      {
        fr: "## L’onduleur assisté : renvoyer l’énergie au réseau\nAvec $\\alpha > 90°$, $V_d < 0$ et $I_d > 0$ : la puissance $P = V_d \\cdot I_d$ est **négative**, elle va de la charge vers le réseau. Il faut pour cela une **source côté continu** qui entretient le courant : f.é.m. $E < 0$ d’une machine entraînée (ascenseur qui descend, train en descente, éolienne).\n$$I_d = \\dfrac{V_d - E}{R} > 0 \\quad \\Longrightarrow \\quad |E| > |V_d|$$\n\nLe réseau reste le « chef d’orchestre » : c’est sa tension alternative qui bloque les thyristors. D’où le nom **onduleur assisté** (ou non autonome).\n\n[À retenir : on ne s’approche jamais de $\\alpha = 180°$. Le thyristor sortant doit voir une tension inverse pendant au moins son temps $t_q$, plus l’**empiètement** dû à l’inductance du réseau. On garde une marge $\\gamma = 180° - \\alpha \\geq 30°$ environ : sinon la commutation échoue, la paire sortante se réamorce et $E$ se retrouve en court-circuit sur le réseau.]",
        ar: "## المموّج المُساعَد: إعادة الطاقة إلى الشبكة\nمع $\\alpha > 90°$ يكون $V_d < 0$ و$I_d > 0$: القدرة $P = V_d \\cdot I_d$ **سالبة**، تذهب من الحمل إلى الشبكة. ويلزم لذلك **منبع من جهة التيار المستمرّ** يحافظ على التيار: قوّة محرّكة $E < 0$ لآلة مدفوعة (مصعد نازل، قطار في منحدر، عنفة ريحية).\n$$I_d = \\dfrac{V_d - E}{R} > 0 \\quad \\Longrightarrow \\quad |E| > |V_d|$$\n\nتبقى الشبكة «قائد الجوقة»: جهدها المتناوب هو الذي يحجب الثايرستورات. ومن هنا اسم **المموّج المُساعَد** (غير المستقلّ).\n\n[للتذكّر : لا نقترب أبداً من $\\alpha = 180°$. يجب أن يرى الثايرستور الخارج جهداً عكسياً طوال زمن $t_q$ على الأقل، مضافاً إليه **التداخل** الناتج عن حثّ الشبكة. نحتفظ بهامش $\\gamma = 180° - \\alpha \\geq 30°$ تقريباً: وإلا فشل التبديل وأُعيد قدح الزوج الخارج فيُقصَر $E$ على الشبكة.]",
        en: "## The line-commutated inverter: returning energy to the grid\nWith $\\alpha > 90°$, $V_d < 0$ and $I_d > 0$: the power $P = V_d \\cdot I_d$ is **negative**, it flows from the load to the grid. This needs a **DC-side source** that sustains the current: the back-EMF $E < 0$ of a driven machine (a lift going down, a train on a downhill, a wind turbine).\n$$I_d = \\dfrac{V_d - E}{R} > 0 \\quad \\Longrightarrow \\quad |E| > |V_d|$$\n\nThe grid stays the « conductor »: its AC voltage is what turns the thyristors off. Hence the name **line-commutated** (non-autonomous) inverter.\n\n[Key point : never get close to $\\alpha = 180°$. The outgoing thyristor must see a reverse voltage for at least its $t_q$, plus the **overlap** caused by the grid inductance. Keep a margin $\\gamma = 180° - \\alpha \\geq$ about $30°$: otherwise commutation fails, the outgoing pair re-fires and $E$ is shorted onto the grid.]",
      },
    ],
    formula: "$V_d = \\dfrac{2\\hat V}{\\pi}\\cos\\alpha \\quad \\cdot \\quad V_d = \\dfrac{\\hat V}{\\pi}(1 + \\cos\\alpha) \\quad \\cdot \\quad I_d = \\dfrac{V_d - E}{R}$",
    formulaVars: [
      {
        symbol: "$V_d$",
        meaning: {
          fr: "Tension moyenne redressée",
          ar: "الجهد المتوسط المقوّم",
          en: "Average rectified voltage",
        },
        unit: "$\\text{V}$",
      },
      {
        symbol: "$\\hat V$",
        meaning: {
          fr: "Tension crête du secteur ($\\sqrt 2 \\times 230 = 325\\,\\text{V}$)",
          ar: "الجهد الأقصى للشبكة ($\\sqrt 2 \\times 230 = 325\\,\\text{V}$)",
          en: "Mains peak voltage ($\\sqrt 2 \\times 230 = 325\\,\\text{V}$)",
        },
        unit: "$\\text{V}$",
      },
      {
        symbol: "$\\alpha$",
        meaning: {
          fr: "Angle de retard à l’amorçage",
          ar: "زاوية تأخير القدح",
          en: "Firing delay angle",
        },
        unit: "$°$",
      },
      {
        symbol: "$E$",
        meaning: {
          fr: "F.é.m. du moteur (négative en onduleur)",
          ar: "القوّة المحرّكة للمحرّك (سالبة في التمويج)",
          en: "Motor back-EMF (negative in inverter mode)",
        },
        unit: "$\\text{V}$",
      },
      {
        symbol: "$I_d$",
        meaning: {
          fr: "Courant moyen dans la charge",
          ar: "التيار المتوسط في الحمل",
          en: "Average load current",
        },
        unit: "$\\text{A}$",
      },
    ],
    examples: [
      {
        id: "rect-half-rl",
        pageRef: "Ex. 11.1",
        title: {
          fr: "Simple alternance R-L : l’utilité de la roue libre",
          ar: "أحادي النوبة R-L: فائدة العجلة الحرّة",
          en: "Half-Wave R-L: Why Freewheeling Matters",
        },
        summary: {
          fr: "$R = 20\\,\\Omega$, $L = 0{,}2\\,\\text{H}$, $\\alpha = 60°$. Sans diode de roue libre, $v_d$ devient négative jusqu’à $\\beta \\approx 256°$ : $V_d \\approx 38\\,\\text{V}$. Avec la diode : $78\\,\\text{V}$.",
          ar: "$R = 20\\,\\Omega$، $L = 0.2\\,\\text{H}$، $\\alpha = 60°$. دون صمام العجلة الحرّة يصبح $v_d$ سالباً حتى $\\beta \\approx 256°$: $V_d \\approx 38\\,\\text{V}$. ومع الصمام: $78\\,\\text{V}$.",
          en: "$R = 20\\,\\Omega$, $L = 0.2\\,\\text{H}$, $\\alpha = 60°$. Without a freewheeling diode, $v_d$ goes negative until $\\beta \\approx 256°$: $V_d \\approx 38\\,\\text{V}$. With the diode: $78\\,\\text{V}$.",
        },
        howItWorks: {
          fr: "1. $\\varphi = \\arctan(\\omega L/R) = \\arctan(62{,}8/20) = 72°$ : la charge est très inductive.\n2. Sans roue libre, le courant s’éteint à $\\beta \\approx 256°$ ; $V_d = \\dfrac{325}{2\\pi}(\\cos 60° - \\cos 256°) \\approx 38\\,\\text{V}$.\n3. Cliquez sur **Monter la diode de roue libre** : $V_d = \\dfrac{325}{2\\pi}(1 + 0{,}5) = 78\\,\\text{V}$ et le courant ne s’annule plus ($3{,}9\\,\\text{A}$ moyen).",
          ar: "1. $\\varphi = \\arctan(\\omega L/R) = \\arctan(62.8/20) = 72°$: الحمل حثّي جداً.\n2. دون عجلة حرّة ينطفئ التيار عند $\\beta \\approx 256°$؛ $V_d = \\dfrac{325}{2\\pi}(\\cos 60° - \\cos 256°) \\approx 38\\,\\text{V}$.\n3. انقر على **ركّب صمام العجلة الحرّة**: $V_d = \\dfrac{325}{2\\pi}(1 + 0.5) = 78\\,\\text{V}$ ولا ينعدم التيار بعد ذلك ($3.9\\,\\text{A}$ متوسطاً).",
          en: "1. $\\varphi = \\arctan(\\omega L/R) = \\arctan(62.8/20) = 72°$: the load is highly inductive.\n2. Without freewheeling, the current dies at $\\beta \\approx 256°$; $V_d = \\dfrac{325}{2\\pi}(\\cos 60° - \\cos 256°) \\approx 38\\,\\text{V}$.\n3. Click **Fit the freewheeling diode**: $V_d = \\dfrac{325}{2\\pi}(1 + 0.5) = 78\\,\\text{V}$ and the current no longer reaches zero ($3.9\\,\\text{A}$ average).",
        },
        components: ["230 V~", "BT151", "R = 20 Ω", "L = 0,2 H", "Diode 6A10"],
      },
      {
        id: "rect-mixed",
        pageRef: "Ex. 11.2",
        title: {
          fr: "Pont mixte pour moteur de perceuse",
          ar: "جسر مختلط لمحرّك مثقب",
          en: "Half-Controlled Bridge for a Drill Motor",
        },
        summary: {
          fr: "2 BT151 + 2 diodes, $R = 10\\,\\Omega$, $L = 0{,}5\\,\\text{H}$, $\\alpha = 60°$ : $V_d = \\dfrac{325}{\\pi}(1 + 0{,}5) = 155\\,\\text{V}$, $I_d \\approx 15{,}5\\,\\text{A}$.",
          ar: "ثايرستوران BT151 + صمامان، $R = 10\\,\\Omega$، $L = 0.5\\,\\text{H}$، $\\alpha = 60°$: $V_d = \\dfrac{325}{\\pi}(1 + 0.5) = 155\\,\\text{V}$، $I_d \\approx 15.5\\,\\text{A}$.",
          en: "2 BT151 + 2 diodes, $R = 10\\,\\Omega$, $L = 0.5\\,\\text{H}$, $\\alpha = 60°$: $V_d = \\dfrac{325}{\\pi}(1 + 0.5) = 155\\,\\text{V}$, $I_d \\approx 15.5\\,\\text{A}$.",
        },
        howItWorks: {
          fr: "- Sur l’oscilloscope, $v_d$ suit $|v_s|$ à partir de $\\alpha$ puis reste à $0$ (roue libre par T et D d’un même bras).\n- $FP \\approx 0{,}82$ : meilleur qu’un pont complet au même $V_d$.\n- Passez $E$ à $100\\,\\text{V}$ (moteur en rotation) : $I_d = (155 - 100)/10 = 5{,}5\\,\\text{A}$.\n\n[À retenir : le BT151 est limité à $12\\,\\text{A}$ efficaces ; à $15\\,\\text{A}$ de charge, chaque thyristor conduit la moitié du temps ($\\approx 11\\,\\text{A}$ eff.) : on est en limite, avec dissipateur.]",
          ar: "- على راسم الإشارة يتبع $v_d$ قيمة $|v_s|$ ابتداءً من $\\alpha$ ثم يبقى عند $0$ (عجلة حرّة عبر T وD من الذراع نفسه).\n- $FP \\approx 0.82$: أفضل من جسر كامل عند $V_d$ نفسه.\n- اجعل $E = 100\\,\\text{V}$ (محرّك يدور): $I_d = (155 - 100)/10 = 5.5\\,\\text{A}$.\n\n[للتذكّر : BT151 محدود بـ $12\\,\\text{A}$ فعّالة؛ وعند حمل $15\\,\\text{A}$ يوصل كل ثايرستور نصف الوقت ($\\approx 11\\,\\text{A}$ فعّال): نحن عند الحدّ، مع مبدّد.]",
          en: "- On the scope, $v_d$ follows $|v_s|$ from $\\alpha$ on, then stays at $0$ (freewheeling through the T and D of one leg).\n- $PF \\approx 0.82$: better than a full bridge at the same $V_d$.\n- Set $E$ to $100\\,\\text{V}$ (motor spinning): $I_d = (155 - 100)/10 = 5.5\\,\\text{A}$.\n\n[Key point : the BT151 is rated $12\\,\\text{A}$ RMS; with a $15\\,\\text{A}$ load each thyristor conducts half the time ($\\approx 11\\,\\text{A}$ RMS): right at the limit, heatsink required.]",
        },
        components: ["230 V~", "2 × BT151", "2 × 6A10", "R = 10 Ω", "L = 0,5 H"],
      },
      {
        id: "rect-full",
        pageRef: "Ex. 11.3",
        title: {
          fr: "Pont complet en redresseur",
          ar: "الجسر الكامل كمقوّم",
          en: "Full Bridge as a Rectifier",
        },
        summary: {
          fr: "4 BT151, $\\alpha = 45°$, conduction continue : $V_d = \\dfrac{2 \\times 325}{\\pi}\\cos 45° = 146\\,\\text{V}$, $I_d = 14{,}6\\,\\text{A}$, $FP \\approx 0{,}64$.",
          ar: "4 × BT151، $\\alpha = 45°$، توصيل مستمرّ: $V_d = \\dfrac{2 \\times 325}{\\pi}\\cos 45° = 146\\,\\text{V}$، $I_d = 14.6\\,\\text{A}$، $FP \\approx 0.64$.",
          en: "4 BT151, $\\alpha = 45°$, continuous conduction: $V_d = \\dfrac{2 \\times 325}{\\pi}\\cos 45° = 146\\,\\text{V}$, $I_d = 14.6\\,\\text{A}$, $PF \\approx 0.64$.",
        },
        howItWorks: {
          fr: "1. Entre $\\alpha$ et $180°$, T1 + T4 conduisent : $v_d = v_s$.\n2. Après $180°$, ils **continuent** (l’inductance maintient le courant) : $v_d$ devient négative jusqu’à l’amorçage de T2 + T3.\n3. Faites varier $\\alpha$ avec le graphe **V_d selon α** : la courbe simulée colle à $207\\cos\\alpha$ tant que la conduction reste continue.\n4. Réduisez $L$ à $0{,}02\\,\\text{H}$ : le courant s’annule à chaque alternance et la formule ne s’applique plus.",
          ar: "1. بين $\\alpha$ و$180°$ يوصل T1 + T4: $v_d = v_s$.\n2. بعد $180°$ **يواصلان** (الحثّ يحافظ على التيار): يصبح $v_d$ سالباً حتى قدح T2 + T3.\n3. غيّر $\\alpha$ مع منحنى **V_d بدلالة α**: يطابق المنحنى المحاكى $207\\cos\\alpha$ ما دام التوصيل مستمرّاً.\n4. خفّض $L$ إلى $0.02\\,\\text{H}$: ينعدم التيار في كل نصف موجة ولا تعود العلاقة صالحة.",
          en: "1. Between $\\alpha$ and $180°$, T1 + T4 conduct: $v_d = v_s$.\n2. After $180°$ they **keep going** (the inductance sustains the current): $v_d$ goes negative until T2 + T3 are fired.\n3. Sweep $\\alpha$ with the **V_d vs α** plot: the simulated curve matches $207\\cos\\alpha$ as long as conduction stays continuous.\n4. Lower $L$ to $0.02\\,\\text{H}$: the current drops to zero every half-cycle and the formula no longer applies.",
        },
        components: ["230 V~", "4 × BT151", "R = 10 Ω", "L = 0,5 H"],
      },
      {
        id: "rect-inverter",
        pageRef: "Ex. 11.4",
        title: {
          fr: "Onduleur assisté : freinage par récupération",
          ar: "المموّج المُساعَد: الفرملة بالاسترجاع",
          en: "Line-Commutated Inverter: Regenerative Braking",
        },
        summary: {
          fr: "$\\alpha = 120°$, machine entraînée $E = -150\\,\\text{V}$ : $V_d = 207 \\times (-0{,}5) = -103{,}5\\,\\text{V}$, $I_d = (-103{,}5 + 150)/10 = 4{,}65\\,\\text{A}$. Environ $480\\,\\text{W}$ retournent au réseau.",
          ar: "$\\alpha = 120°$، آلة مدفوعة $E = -150\\,\\text{V}$: $V_d = 207 \\times (-0.5) = -103.5\\,\\text{V}$، $I_d = (-103.5 + 150)/10 = 4.65\\,\\text{A}$. نحو $480\\,\\text{W}$ تعود إلى الشبكة.",
          en: "$\\alpha = 120°$, driven machine $E = -150\\,\\text{V}$: $V_d = 207 \\times (-0.5) = -103.5\\,\\text{V}$, $I_d = (-103.5 + 150)/10 = 4.65\\,\\text{A}$. About $480\\,\\text{W}$ go back to the grid.",
        },
        howItWorks: {
          fr: "- La machine fournit $|E| \\cdot I_d \\approx 700\\,\\text{W}$ ; $R\\,I^2 \\approx 220\\,\\text{W}$ sont perdus dans la résistance, le reste part au réseau.\n- Le facteur de puissance est **négatif** ($\\approx 0{,}9\\cos 120° = -0{,}45$) : le réseau reçoit de la puissance active.\n- Montez $\\alpha$ vers $160°$ : le simulateur idéal continue, mais l’avertissement rappelle qu’en pratique la commutation échoue.\n- Ramenez $E$ à $0$ : plus rien n’entretient le courant ; il devient faible ($\\approx 0{,}4\\,\\text{A}$) et discontinu, et plus rien ne retourne au réseau — un onduleur assisté a besoin d’une source côté continu.",
          ar: "- تعطي الآلة $|E| \\cdot I_d \\approx 700\\,\\text{W}$؛ يضيع $R\\,I^2 \\approx 220\\,\\text{W}$ في المقاومة ويذهب الباقي إلى الشبكة.\n- معامل القدرة **سالب** ($\\approx 0.9\\cos 120° = -0.45$): الشبكة تتلقّى قدرة فعّالة.\n- ارفع $\\alpha$ نحو $160°$: تستمرّ المحاكاة المثالية، لكن التحذير يذكّر بأن التبديل يفشل عملياً.\n- أعد $E$ إلى $0$: لا شيء يحافظ على التيار؛ يصبح ضعيفاً ($\\approx 0.4\\,\\text{A}$) ومتقطّعاً ولا يعود شيء إلى الشبكة — المموّج المُساعَد يحتاج منبعاً من جهة التيار المستمرّ.",
          en: "- The machine supplies $|E| \\cdot I_d \\approx 700\\,\\text{W}$; $R\\,I^2 \\approx 220\\,\\text{W}$ is lost in the resistance, the rest goes to the grid.\n- The power factor is **negative** ($\\approx 0.9\\cos 120° = -0.45$): the grid receives active power.\n- Raise $\\alpha$ toward $160°$: the ideal simulator carries on, but the warning reminds you that commutation fails in practice.\n- Set $E$ back to $0$: nothing sustains the current; it becomes small ($\\approx 0.4\\,\\text{A}$) and discontinuous, and nothing returns to the grid — a line-commutated inverter needs a DC-side source.",
        },
        components: ["230 V~", "4 × BT151", "R = 10 Ω", "L = 0,5 H", "Machine E = −150 V"],
      },
    ],
    prediction: {
      question: {
        fr: "Pont complet sur le $230\\,\\text{V}$, conduction continue, $\\alpha = 60°$. Quelle est la tension moyenne $V_d$ ?",
        ar: "جسر كامل على $230\\,\\text{V}$، توصيل مستمرّ، $\\alpha = 60°$. ما الجهد المتوسط $V_d$؟",
        en: "Full bridge on $230\\,\\text{V}$, continuous conduction, $\\alpha = 60°$. What is the average voltage $V_d$?",
      },
      options: [
        {
          fr: "$207\\,\\text{V}$",
          ar: "$207\\,\\text{V}$",
          en: "$207\\,\\text{V}$",
        },
        {
          fr: "$155\\,\\text{V}$",
          ar: "$155\\,\\text{V}$",
          en: "$155\\,\\text{V}$",
        },
        {
          fr: "$103\\,\\text{V}$",
          ar: "$103\\,\\text{V}$",
          en: "$103\\,\\text{V}$",
        },
      ],
      correctIndex: 2,
      explanation: {
        fr: "**$V_d = \\dfrac{2 \\times 325}{\\pi} \\times \\cos 60° = 207 \\times 0{,}5 \\approx 103\\,\\text{V}$.** $207\\,\\text{V}$ correspond à $\\alpha = 0$ ; $155\\,\\text{V}$ est la valeur d’un **pont mixte** au même angle, car sa roue libre supprime les portions négatives de $v_d$.",
        ar: "**$V_d = \\dfrac{2 \\times 325}{\\pi} \\times \\cos 60° = 207 \\times 0.5 \\approx 103\\,\\text{V}$.** القيمة $207\\,\\text{V}$ توافق $\\alpha = 0$؛ و$155\\,\\text{V}$ هي قيمة **الجسر المختلط** عند الزاوية نفسها، لأن عجلته الحرّة تحذف الأجزاء السالبة من $v_d$.",
        en: "**$V_d = \\dfrac{2 \\times 325}{\\pi} \\times \\cos 60° = 207 \\times 0.5 \\approx 103\\,\\text{V}$.** $207\\,\\text{V}$ is the $\\alpha = 0$ value; $155\\,\\text{V}$ is what a **half-controlled bridge** gives at the same angle, because its freewheeling removes the negative parts of $v_d$.",
      },
    },
    teacherNote: {
      fr: "**Conseil pédagogique.** Faites comparer les trois montages au même $\\alpha = 60°$ (boutons **Montage**) : $V_d$ = $78$ (simple alternance avec roue libre), $155$ puis $103\\,\\text{V}$. Le pont complet donne **moins** que le pont mixte en redresseur ; son intérêt est le fonctionnement en onduleur.\n\nModèle : thyristors et diodes idéaux (chute nulle, pas d’empiètement), intégration temporelle de $L\\,di/dt = v_d - R\\,i - E$ jusqu’au régime établi. Les ponts réels de variateurs utilisent des modules (SKKT, Semikron) plutôt que des BT151.",
      ar: "**نصيحة تربوية.** اطلب مقارنة التراكيب الثلاثة عند $\\alpha = 60°$ نفسها (أزرار **التركيب**): $V_d$ = $78$ (أحادي النوبة مع عجلة حرّة) ثم $155$ ثم $103\\,\\text{V}$. الجسر الكامل يعطي **أقلّ** من المختلط كمقوّم؛ وميزته هي العمل كمموّج.\n\nالنموذج: ثايرستورات وصمامات مثالية (هبوط منعدم ودون تداخل)، وتكامل زمني لـ $L\\,di/dt = v_d - R\\,i - E$ حتى النظام المستقرّ. تستعمل جسور المغيّرات الحقيقية وحدات (SKKT من Semikron) بدل BT151.",
      en: "**Teaching tip.** Have students compare the three circuits at the same $\\alpha = 60°$ (**Circuit** buttons): $V_d$ = $78$ (half-wave with freewheeling), $155$, then $103\\,\\text{V}$. The full bridge gives **less** than the half-controlled one as a rectifier; its point is inverter operation.\n\nModel: ideal thyristors and diodes (zero drop, no overlap), time integration of $L\\,di/dt = v_d - R\\,i - E$ to steady state. Real drive bridges use modules (Semikron SKKT) rather than BT151s.",
    },
  },
];
