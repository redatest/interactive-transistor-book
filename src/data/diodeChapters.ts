import { ChapterDef } from '../types';

export const DIODE_CHAPTERS: ChapterDef[] = [
  // ------------------------------------------------------------------ 1
  {
    id: 1,
    slug: 'diode-pn',
    pageRef: 'Ch. 1 · Jonction PN',
    title: {
      fr: 'La jonction PN : un sens passant, un sens bloqué',
      ar: 'الوصلة PN: اتجاه مارّ واتجاه محجوب',
      en: 'The PN Junction: One Way Through, One Way Blocked',
    },
    subtitle: {
      fr: 'Une diode laisse passer le courant de l’**anode** vers la **cathode** dès que sa tension dépasse un seuil d’environ $0{,}6$ à $0{,}7\\,\\text{V}$ (silicium), et le **bloque** dans l’autre sens.',
      ar: 'يمرّر الدايود التيار من **المصعد** إلى **المهبط** حالما يتجاوز جهده عتبة تقارب $0.6$ إلى $0.7\\,\\text{V}$ (سيليسيوم)، و**يحجبه** في الاتجاه الآخر.',
      en: 'A diode lets current flow from **anode** to **cathode** once its voltage exceeds a threshold of about $0.6$ to $0.7\\,\\text{V}$ (silicon), and **blocks** it the other way.',
    },
    analogyTitle: { fr: 'Le clapet anti-retour', ar: 'صمام عدم الرجوع', en: 'The Check Valve' },
    analogyText: {
      fr: 'Dans une conduite d’eau, un **clapet anti-retour** est une petite porte retenue par un ressort.\n\n- Poussée dans le bon sens, l’eau doit d’abord vaincre le ressort (le **seuil** $V_F$), puis elle passe librement.\n- Poussée à l’envers, elle plaque la porte contre son siège : **rien ne passe**.\n\nLa pression est la tension, le débit est le courant.',
      ar: 'في أنبوب ماء، **صمام عدم الرجوع** باب صغير يمسكه نابض.\n\n- إذا دُفع الماء في الاتجاه الصحيح عليه أولاً أن يغلب النابض (**العتبة** $V_F$)، ثم يمرّ بحرية.\n- وإذا دُفع بالعكس ضغط الباب على مقعده: **لا يمرّ شيء**.\n\nالضغط هو الجهد، والتدفّق هو التيار.',
      en: 'In a water pipe, a **check valve** is a small flap held by a spring.\n\n- Pushed the right way, the water must first overcome the spring (the **threshold** $V_F$), then it flows freely.\n- Pushed backwards, it presses the flap onto its seat: **nothing gets through**.\n\nPressure is voltage, flow is current.',
    },
    theory: [
      {
        fr: "### Une jonction entre deux siliciums dopés\nComme un clapet anti-retour sur un tuyau : l’eau passe dans un sens, pas dans l’autre.\n\nUne zone **P** (excès de « trous ») est accolée à une zone **N** (excès d’électrons). À la frontière se forme une **zone de déplétion** vide de porteurs, qui crée une petite barrière de potentiel d’environ $0{,}6\\,\\text{V}$. La **cathode** (côté N) est repérée par un **anneau** sur le boîtier.\n\n[Exemple : sur une 1N4148, l’anneau noir marque la cathode : le courant entre par l’autre patte.]\n\n[À retenir : le courant va de l’anode vers la cathode, de la patte sans anneau vers l’anneau.]",
        ar: "### وصلة بين سيليسيومين مطعّمين\nكصمام عدم الرجوع في أنبوب: يمرّ الماء في اتجاه ولا يمرّ في الآخر.\n\nتُلصق منطقة **P** (فائض من « الثقوب ») بمنطقة **N** (فائض من الإلكترونات). وعند الحدّ تتكوّن **منطقة استنزاف** خالية من الحاملات، تُنشئ حاجز جهد صغيراً يقارب $0.6\\,\\text{V}$. ويُعلَّم **المهبط** (جهة N) **بحلقة** على الغلاف.\n\n[مثال : في 1N4148 تشير الحلقة السوداء إلى المهبط: يدخل التيار من الطرف الآخر.]\n\n[للتذكّر : يسري التيار من المصعد إلى المهبط، من الطرف دون حلقة نحو الحلقة.]",
        en: "### A junction between two doped silicons\nLike a check valve in a pipe: water flows one way, not the other.\n\nA **P** region (excess “holes”) meets an **N** region (excess electrons). At the boundary a carrier-free **depletion region** forms, creating a small potential barrier of about $0.6\\,\\text{V}$. The **cathode** (N side) is marked by a **band** on the package.\n\n[Example : on a 1N4148, the black band marks the cathode: current enters by the other lead.]\n\n[Key point : current flows anode to cathode, from the unbanded lead toward the band.]",
      },
      {
        fr: "### Polarisation directe et inverse\n- **Directe** (anode au $+$) : au-delà du seuil $V_F$, la barrière s’efface et le courant croît très vite.\n- **Inverse** (cathode au $+$) : la zone de déplétion s’élargit, seul un **courant de fuite** de quelques nanoampères circule, jusqu’à la tension maximale $V_{RRM}$.\n\n[Exemple : 1N4007 : passante vers $0{,}7\\,\\text{V}$ dans un sens, elle bloque jusqu’à $1\\,000\\,\\text{V}$ dans l’autre.]\n\n[À retenir : en direct, elle conduit au-delà de $0{,}7\\,\\text{V}$ ; en inverse, elle bloque jusqu’à $V_{RRM}$.]",
        ar: "### الانحياز المباشر والعكسي\n- **مباشر** (المصعد على $+$): بعد العتبة $V_F$ يزول الحاجز ويتزايد التيار بسرعة كبيرة.\n- **عكسي** (المهبط على $+$): تتّسع منطقة الاستنزاف، ولا يمرّ إلا **تيار تسرّب** من بضعة نانو أمبير، حتى الجهد الأقصى $V_{RRM}$.\n\n[مثال : 1N4007: موصلة عند نحو $0{,}7\\,\\text{V}$ في اتجاه، وتحجب حتى $1\\,000\\,\\text{V}$ في الآخر.]\n\n[للتذكّر : في الاتجاه المباشر توصل فوق $0{,}7\\,\\text{V}$؛ وفي العكسي تحجب حتى $V_{RRM}$.]",
        en: "### Forward and reverse bias\n- **Forward** (anode to $+$): beyond the threshold $V_F$ the barrier vanishes and current rises very quickly.\n- **Reverse** (cathode to $+$): the depletion region widens, only a few nanoamps of **leakage** flow, up to the maximum voltage $V_{RRM}$.\n\n[Example : 1N4007: conducts at about $0.7\\,\\text{V}$ one way, blocks up to $1{,}000\\,\\text{V}$ the other.]\n\n[Key point : forward, it conducts above $0.7\\,\\text{V}$; reverse, it blocks up to $V_{RRM}$.]",
      },
      {
        fr: "### Toujours limiter le courant\nUne fois passante, la diode ne limite presque plus rien : sa tension reste vers $0{,}7\\,\\text{V}$. Une **résistance série** fixe le courant :\n$$I = \\dfrac{E - V_F}{R}$$\n\n[Application immédiate : une diode en série dans l’alimentation **protège contre l’inversion de polarité**.]\n\n[Exemple : $E = 5\\,\\text{V}$, $R = 1\\,\\text{k}\\Omega$ : $I = (5 - 0{,}7)/1 = 4{,}3\\,\\text{mA}$.]\n\n[À retenir : jamais de diode directement sur une source : toujours une résistance ou une charge en série.]",
        ar: "### يجب دائماً تحديد التيار\nحين يصبح الدايود مارّاً لا يكاد يحدّ شيئاً: يبقى جهده نحو $0.7\\,\\text{V}$. لذا تحدّد **مقاومة على التوالي** التيار:\n$$I = \\dfrac{E - V_F}{R}$$\n\n[تطبيق مباشر: دايود على التوالي في التغذية **يحمي من عكس القطبية**.]\n\n[مثال : $E = 5\\,\\text{V}$ و$R = 1\\,\\text{k}\\Omega$: $I = (5 - 0{,}7)/1 = 4{,}3\\,\\text{mA}$.]\n\n[للتذكّر : لا دايود مباشرة على مصدر أبداً: دائماً مقاومة أو حمل على التوالي.]",
        en: "### Always limit the current\nOnce conducting, the diode hardly limits anything: its voltage stays near $0.7\\,\\text{V}$. A **series resistor** sets the current:\n$$I = \\dfrac{E - V_F}{R}$$\n\n[Direct application: a series diode in a supply line **protects against reverse polarity**.]\n\n[Example : $E = 5\\,\\text{V}$, $R = 1\\,\\text{k}\\Omega$: $I = (5 - 0.7)/1 = 4.3\\,\\text{mA}$.]\n\n[Key point : never put a diode straight across a source: always a resistor or load in series.]",
      },
    ],
    formula: '$E = R \\cdot I + V_F \\quad \\cdot \\quad I = \\dfrac{E - V_F}{R} \\quad \\cdot \\quad V_F \\approx 0{,}7\\,\\text{V}$',
    formulaVars: [
      { symbol: '$V_F$', meaning: { fr: 'Tension directe (seuil) de la diode', ar: 'الجهد المباشر (العتبة) للدايود', en: 'Diode forward voltage (threshold)' }, unit: '$\\text{V}$' },
      { symbol: '$I$', meaning: { fr: 'Courant dans la maille', ar: 'التيار في العروة', en: 'Loop current' }, unit: '$\\text{A}$' },
      { symbol: '$V_{RRM}$', meaning: { fr: 'Tension inverse maximale', ar: 'أقصى جهد عكسي', en: 'Maximum reverse voltage' }, unit: '$\\text{V}$' },
    ],
    examples: [
      {
        id: 'forward-on',
        pageRef: 'Ex. 1.1',
        title: { fr: '1N4148 en direct sur 9 V', ar: '1N4148 مباشراً على 9 V', en: '1N4148 Forward on 9 V' },
        summary: {
          fr: 'Pile $9\\,\\text{V}$, résistance $1\\,\\text{k}\\Omega$, diode 1N4148 dans le sens passant : $V_F \\approx 0{,}71\\,\\text{V}$ et $I \\approx 8{,}3\\,\\text{mA}$.',
          ar: 'بطارية $9\\,\\text{V}$ ومقاومة $1\\,\\text{k}\\Omega$ ودايود 1N4148 في الاتجاه المارّ: $V_F \\approx 0.71\\,\\text{V}$ و $I \\approx 8.3\\,\\text{mA}$.',
          en: '$9\\,\\text{V}$ battery, $1\\,\\text{k}\\Omega$ resistor, 1N4148 diode forward: $V_F \\approx 0.71\\,\\text{V}$ and $I \\approx 8.3\\,\\text{mA}$.',
        },
        howItWorks: {
          fr: '1. **Seuil franchi** : $9\\,\\text{V} \\gg 0{,}7\\,\\text{V}$, la diode conduit.\n2. **Loi des mailles** : $9 = 1000 \\cdot I + V_F$.\n3. **Courant** : $I = (9 - 0{,}71)/1000 \\approx 8{,}3\\,\\text{mA}$.\n4. **La résistance prend presque tout** : $8{,}3\\,\\text{V}$ pour elle, $0{,}71\\,\\text{V}$ pour la diode.\n\nDoublez $E$ : le courant double presque, la tension de la diode ne gagne que quelques dizaines de millivolts.',
          ar: '1. **تجاوز العتبة**: $9\\,\\text{V} \\gg 0.7\\,\\text{V}$ فيمرّر الدايود.\n2. **قانون العروة**: $9 = 1000 \\cdot I + V_F$.\n3. **التيار**: $I = (9 - 0.71)/1000 \\approx 8.3\\,\\text{mA}$.\n4. **تأخذ المقاومة كل شيء تقريباً**: $8.3\\,\\text{V}$ لها و $0.71\\,\\text{V}$ للدايود.\n\nضاعف $E$: يتضاعف التيار تقريباً، ولا يكسب جهد الدايود إلا بضع عشرات من الميلي فولط.',
          en: '1. **Threshold crossed**: $9\\,\\text{V} \\gg 0.7\\,\\text{V}$, the diode conducts.\n2. **KVL**: $9 = 1000 \\cdot I + V_F$.\n3. **Current**: $I = (9 - 0.71)/1000 \\approx 8.3\\,\\text{mA}$.\n4. **The resistor takes almost everything**: $8.3\\,\\text{V}$ across it, $0.71\\,\\text{V}$ across the diode.\n\nDouble $E$: the current nearly doubles, the diode voltage gains only a few tens of millivolts.',
        },
        components: ['E = 9 V', 'R = 1 kΩ', '1N4148'],
      },
      {
        id: 'reverse-block',
        pageRef: 'Ex. 1.2',
        title: { fr: 'Pile à l’envers : protection de polarité', ar: 'بطارية مقلوبة: حماية القطبية', en: 'Battery Reversed: Polarity Protection' },
        summary: {
          fr: 'La même maille avec la pile retournée : la diode est polarisée en inverse, **aucun courant** ne circule et le circuit en aval est protégé.',
          ar: 'العروة نفسها مع بطارية مقلوبة: الدايود منحاز عكسياً، و**لا يمرّ أي تيار**، فتكون الدارة اللاحقة محمية.',
          en: 'The same loop with the battery flipped: the diode is reverse biased, **no current** flows and the downstream circuit is protected.',
        },
        howItWorks: {
          fr: '- La cathode est maintenant au potentiel le plus haut : la zone de déplétion s’élargit.\n- Seul un courant de fuite de l’ordre de $25\\,\\text{nA}$ circule : la chute dans $R$ est nulle en pratique.\n- **Toute la tension ($9\\,\\text{V}$) se retrouve aux bornes de la diode** ; elle tient jusqu’à $V_{RRM} = 100\\,\\text{V}$.\n\nC’est le principe de la diode de protection placée en tête des montages alimentés par pile.',
          ar: '- أصبح المهبط عند الجهد الأعلى: تتّسع منطقة الاستنزاف.\n- لا يمرّ إلا تيار تسرّب من رتبة $25\\,\\text{nA}$: فالهبوط في $R$ منعدم عملياً.\n- **يظهر كل الجهد ($9\\,\\text{V}$) بين طرفي الدايود**؛ ويتحمّل حتى $V_{RRM} = 100\\,\\text{V}$.\n\nهذا مبدأ دايود الحماية الموضوع في مدخل الدارات المغذّاة ببطارية.',
          en: '- The cathode is now at the higher potential: the depletion region widens.\n- Only a leakage current of about $25\\,\\text{nA}$ flows: the drop across $R$ is practically zero.\n- **The whole $9\\,\\text{V}$ appears across the diode**; it withstands up to $V_{RRM} = 100\\,\\text{V}$.\n\nThis is the protection diode found at the input of battery-powered circuits.',
        },
        components: ['E = −9 V', 'R = 1 kΩ', '1N4148'],
      },
    ],
    prediction: {
      question: {
        fr: 'On remplace $R = 1\\,\\text{k}\\Omega$ par $R = 100\\,\\Omega$ dans le montage direct $9\\,\\text{V}$. Que devient la tension de la diode ?',
        ar: 'نستبدل $R = 1\\,\\text{k}\\Omega$ بـ $R = 100\\,\\Omega$ في التركيب المباشر $9\\,\\text{V}$. ماذا يصبح جهد الدايود؟',
        en: 'In the $9\\,\\text{V}$ forward circuit, $R = 1\\,\\text{k}\\Omega$ is replaced by $R = 100\\,\\Omega$. What happens to the diode voltage?',
      },
      options: [
        { fr: 'Elle est multipliée par 10', ar: 'يتضاعف 10 مرات', en: 'It is multiplied by 10' },
        { fr: 'Elle augmente à peine (≈ 0,86 V) alors que le courant est ×10', ar: 'يزداد قليلاً (≈ 0.86 V) بينما يتضاعف التيار 10 مرات', en: 'It barely rises (≈ 0.86 V) while the current is ×10' },
        { fr: 'Elle tombe à zéro', ar: 'ينعدم', en: 'It drops to zero' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : elle augmente à peine.** La courbe d’une diode est presque verticale : passer de $8\\,\\text{mA}$ à $81\\,\\text{mA}$ ne déplace $V_F$ que d’environ $0{,}15\\,\\text{V}$ (loi exponentielle + résistance interne). C’est pour cela qu’on assimile souvent la diode passante à une source de $0{,}7\\,\\text{V}$.',
        ar: '**الجواب: يزداد قليلاً.** منحنى الدايود شبه عمودي: الانتقال من $8\\,\\text{mA}$ إلى $81\\,\\text{mA}$ لا يزيح $V_F$ إلا بنحو $0.15\\,\\text{V}$ (قانون أُسّي + مقاومة داخلية). لهذا نعامل غالباً الدايود المارّ كمصدر $0.7\\,\\text{V}$.',
        en: '**Answer: it barely rises.** A diode curve is almost vertical: going from $8\\,\\text{mA}$ to $81\\,\\text{mA}$ moves $V_F$ by only about $0.15\\,\\text{V}$ (exponential law + internal resistance). That is why a conducting diode is often modelled as a $0.7\\,\\text{V}$ source.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Au multimètre en position « diode », mesurez une 1N4148 dans les deux sens : environ $0{,}6\\,\\text{V}$ dans un sens, « OL » dans l’autre. Les élèves repèrent ainsi l’anneau de cathode sans schéma.',
      ar: '**نصيحة تربوية.** بمتعدّد القياس على وضع « الدايود » قِس 1N4148 في الاتجاهين: نحو $0.6\\,\\text{V}$ في اتجاه و « OL » في الآخر. فيتعرّف التلاميذ على حلقة المهبط دون مخطط.',
      en: '**Teaching tip.** With a multimeter on “diode” mode, measure a 1N4148 both ways: about $0.6\\,\\text{V}$ one way, “OL” the other. Students locate the cathode band without a schematic.',
    },
  },

  // ------------------------------------------------------------------ 2
  {
    id: 2,
    slug: 'diode-iv',
    pageRef: 'Ch. 2 · Courbe I-V',
    title: {
      fr: 'Caractéristique I-V : la loi de Shockley et la température',
      ar: 'المميّزة I-V: قانون شوكلي ودرجة الحرارة',
      en: 'The I-V Curve: Shockley’s Law and Temperature',
    },
    subtitle: {
      fr: 'Le courant d’une diode croît **exponentiellement** avec sa tension : $\\times 10$ tous les $\\approx 100\\,\\text{mV}$. Et à courant constant, $V_F$ **baisse d’environ $2\\,\\text{mV}$ par degré**.',
      ar: 'يتزايد تيار الدايود **أُسّياً** مع جهده: $\\times 10$ كل $\\approx 100\\,\\text{mV}$. وبتيار ثابت **ينخفض $V_F$ بنحو $2\\,\\text{mV}$ لكل درجة**.',
      en: 'A diode’s current grows **exponentially** with its voltage: $\\times 10$ every $\\approx 100\\,\\text{mV}$. At constant current, $V_F$ **falls by about $2\\,\\text{mV}$ per degree**.',
    },
    analogyTitle: { fr: 'Un ressort qui s’effondre', ar: 'نابض ينهار', en: 'A Spring That Gives Way' },
    analogyText: {
      fr: 'Le ressort du clapet n’est pas un « tout ou rien » : un peu de pression laisse déjà suinter quelques gouttes, puis chaque petite poussée supplémentaire **multiplie** le débit.\n\nQuand l’eau est chaude, le ressort est plus mou : il s’ouvre pour une pression un peu plus faible (le seuil baisse).',
      ar: 'نابض الصمام ليس « كل شيء أو لا شيء »: قليل من الضغط يُسرّب بعض القطرات، ثم كل دفعة إضافية صغيرة **تضاعف** التدفّق.\n\nوحين يكون الماء ساخناً يلين النابض: فينفتح بضغط أضعف قليلاً (تنخفض العتبة).',
      en: 'The valve spring is not all-or-nothing: a little pressure already lets a few drops seep through, then each small extra push **multiplies** the flow.\n\nWhen the water is hot the spring is softer: it opens at slightly lower pressure (the threshold drops).',
    },
    theory: [
      {
        fr: "### La loi de Shockley\n$$I = I_S\\left(e^{V/(n V_T)} - 1\\right)$$\n- $I_S$ : courant de saturation (de $10^{-15}$ à $10^{-9}\\,\\text{A}$) ;\n- $V_T = kT/q \\approx 25{,}9\\,\\text{mV}$ à $25\\,°\\text{C}$ ;\n- $n$ : facteur d’idéalité, entre $1$ et $2$.\nEn échelle **logarithmique**, la courbe devient une **droite** : c’est la signature de l’exponentielle.\n\n[Exemple : avec $n = 1$, chaque hausse de $60\\,\\text{mV}$ multiplie le courant par 10 : de $1$ à $10\\,\\text{mA}$, $V_F$ ne gagne que $60\\,\\text{mV}$.]\n\n[À retenir : courant ×10 ≈ $+60\\,\\text{mV}$ de tension (pour $n = 1$).]",
        ar: "### قانون شوكلي\n$$I = I_S\\left(e^{V/(n V_T)} - 1\\right)$$\n- $I_S$: تيار الإشباع (من $10^{-15}$ إلى $10^{-9}\\,\\text{A}$)؛\n- $V_T = kT/q \\approx 25.9\\,\\text{mV}$ عند $25\\,°\\text{C}$؛\n- $n$: معامل المثالية بين $1$ و $2$.\nبسلّم **لوغاريتمي** يصبح المنحنى **خطاً مستقيماً**: وهذه بصمة الدالة الأُسّية.\n\n[مثال : مع $n = 1$ كل زيادة $60\\,\\text{mV}$ تضرب التيار في 10: من $1$ إلى $10\\,\\text{mA}$ لا يزيد $V_F$ إلا $60\\,\\text{mV}$.]\n\n[للتذكّر : التيار ×10 ≈ $+60\\,\\text{mV}$ في الجهد (عند $n = 1$).]",
        en: "### Shockley’s law\n$$I = I_S\\left(e^{V/(n V_T)} - 1\\right)$$\n- $I_S$: saturation current ($10^{-15}$ to $10^{-9}\\,\\text{A}$);\n- $V_T = kT/q \\approx 25.9\\,\\text{mV}$ at $25\\,°\\text{C}$;\n- $n$: ideality factor, between $1$ and $2$.\nOn a **log** scale the curve becomes a **straight line**: the signature of the exponential.\n\n[Example : with $n = 1$, every $60\\,\\text{mV}$ rise multiplies the current by 10: from $1$ to $10\\,\\text{mA}$, $V_F$ only gains $60\\,\\text{mV}$.]\n\n[Key point : current ×10 ≈ $+60\\,\\text{mV}$ of voltage (for $n = 1$).]",
      },
      {
        fr: "### Le « seuil » n’existe pas vraiment\nLa diode conduit déjà un peu à $0{,}4\\,\\text{V}$. Le seuil de $0{,}6$ à $0{,}7\\,\\text{V}$ n’est que la tension où le courant devient **utile** (quelques mA). Au-delà, la **résistance série interne** $R_S$ ajoute une pente : à fort courant, $V_F$ dépasse $1\\,\\text{V}$.\n\n[Exemple : une 1N4007 montre environ $0{,}6\\,\\text{V}$ à $10\\,\\text{mA}$ et $0{,}9\\,\\text{V}$ à $1\\,\\text{A}$.]\n\n[À retenir : « $0{,}7\\,\\text{V}$ » est une approximation commode, pas une constante.]",
        ar: "### « العتبة » ليست موجودة فعلاً\nيمرّر الدايود قليلاً منذ $0.4\\,\\text{V}$. والعتبة $0.6$ إلى $0.7\\,\\text{V}$ ليست إلا الجهد الذي يصير فيه التيار **مفيداً** (بضعة mA). وبعدها تضيف **المقاومة الداخلية** $R_S$ ميلاً: فعند تيار قوي يتجاوز $V_F$ قيمة $1\\,\\text{V}$.\n\n[مثال : تُظهر 1N4007 نحو $0{,}6\\,\\text{V}$ عند $10\\,\\text{mA}$ و$0{,}9\\,\\text{V}$ عند $1\\,\\text{A}$.]\n\n[للتذكّر : « $0{,}7\\,\\text{V}$ » تقريب مريح وليس ثابتاً.]",
        en: "### The “threshold” does not really exist\nThe diode already conducts a little at $0.4\\,\\text{V}$. The $0.6$–$0.7\\,\\text{V}$ threshold is just where the current becomes **useful** (a few mA). Beyond that, the internal **series resistance** $R_S$ adds a slope: at high current $V_F$ exceeds $1\\,\\text{V}$.\n\n[Example : a 1N4007 shows about $0.6\\,\\text{V}$ at $10\\,\\text{mA}$ and $0.9\\,\\text{V}$ at $1\\,\\text{A}$.]\n\n[Key point : “$0.7\\,\\text{V}$” is a handy approximation, not a constant.]",
      },
      {
        fr: "### Effet de la température\n$I_S$ double environ tous les $10\\,°\\text{C}$ : à courant fixé, $V_F$ diminue d’environ $-2\\,\\text{mV/K}$. On s’en sert comme **capteur de température** bon marché ; mais en puissance, deux diodes en parallèle se déséquilibrent (la plus chaude prend plus de courant).\n\n[Exemple : $V_F = 0{,}65\\,\\text{V}$ à $25\\,°\\text{C}$ devient environ $0{,}53\\,\\text{V}$ à $85\\,°\\text{C}$ ($-2\\,\\text{mV/K} \\times 60$).]\n\n[À retenir : plus chaude, la diode a un $V_F$ plus bas : environ $-2\\,\\text{mV}$ par degré.]",
        ar: "### أثر الحرارة\nيتضاعف $I_S$ تقريباً كل $10\\,°\\text{C}$: فبتيار ثابت ينخفض $V_F$ بنحو $-2\\,\\text{mV/K}$. ويُستعمل ذلك **كحسّاس حرارة** رخيص؛ لكن في القدرة يختلّ توازن دايودين على التوازي (الأسخن يأخذ تياراً أكبر).\n\n[مثال : $V_F = 0{,}65\\,\\text{V}$ عند $25\\,°\\text{C}$ تصبح نحو $0{,}53\\,\\text{V}$ عند $85\\,°\\text{C}$ ($-2\\,\\text{mV/K} \\times 60$).]\n\n[للتذكّر : كلما سخن الدايود انخفض $V_F$: نحو $-2\\,\\text{mV}$ لكل درجة.]",
        en: "### Effect of temperature\n$I_S$ roughly doubles every $10\\,°\\text{C}$: at fixed current, $V_F$ drops by about $-2\\,\\text{mV/K}$. This makes a cheap **temperature sensor**; but in power circuits two paralleled diodes become unbalanced (the hotter one hogs the current).\n\n[Example : $V_F = 0.65\\,\\text{V}$ at $25\\,°\\text{C}$ becomes about $0.53\\,\\text{V}$ at $85\\,°\\text{C}$ ($-2\\,\\text{mV/K} \\times 60$).]\n\n[Key point : hotter diode, lower $V_F$: about $-2\\,\\text{mV}$ per degree.]",
      },
    ],
    formula: '$I = I_S\\left(e^{V_F/(n V_T)} - 1\\right) \\quad \\cdot \\quad \\Delta V_F \\approx n V_T \\ln 10 \\approx 100\\,\\text{mV/décade} \\quad \\cdot \\quad dV_F/dT \\approx -2\\,\\text{mV/K}$',
    formulaVars: [
      { symbol: '$I_S$', meaning: { fr: 'Courant de saturation', ar: 'تيار الإشباع', en: 'Saturation current' }, unit: '$\\text{A}$' },
      { symbol: '$V_T$', meaning: { fr: 'Tension thermique kT/q', ar: 'الجهد الحراري kT/q', en: 'Thermal voltage kT/q' }, unit: '$\\text{V}$' },
      { symbol: '$n$', meaning: { fr: 'Facteur d’idéalité', ar: 'معامل المثالية', en: 'Ideality factor' }, unit: '—' },
    ],
    examples: [
      {
        id: 'iv-shockley',
        pageRef: 'Ex. 2.1',
        title: { fr: 'Courbe I(V) et droite de charge', ar: 'المنحنى I(V) وخط الحمل', en: 'I(V) Curve and Load Line' },
        summary: {
          fr: 'Le point de fonctionnement est l’**intersection** de la courbe de la diode et de la droite de charge $I = (E - V)/R$.',
          ar: 'نقطة العمل هي **تقاطع** منحنى الدايود مع خط الحمل $I = (E - V)/R$.',
          en: 'The operating point is the **intersection** of the diode curve with the load line $I = (E - V)/R$.',
        },
        howItWorks: {
          fr: '- La droite de charge part de $E/R$ (diode court-circuitée) et rejoint $E$ sur l’axe des tensions (diode ouverte).\n- La courbe de la diode est presque verticale vers $0{,}7\\,\\text{V}$.\n- Faites varier $R$ : la droite pivote, mais le point reste presque à la même tension.\n\nC’est la méthode graphique utilisée pour **tout composant non linéaire**.',
          ar: '- ينطلق خط الحمل من $E/R$ (دايود مقصور) ويصل إلى $E$ على محور الجهود (دايود مفتوح).\n- منحنى الدايود شبه عمودي قرب $0.7\\,\\text{V}$.\n- غيّر $R$: يدور الخط لكن النقطة تبقى تقريباً عند الجهد نفسه.\n\nهذه هي الطريقة البيانية المستعملة مع **كل مكوّن غير خطي**.',
          en: '- The load line starts at $E/R$ (diode shorted) and meets $E$ on the voltage axis (diode open).\n- The diode curve is almost vertical near $0.7\\,\\text{V}$.\n- Vary $R$: the line pivots, but the point stays at nearly the same voltage.\n\nThis graphical method works for **any non-linear component**.',
        },
        components: ['E = 5 V', 'R = 220 Ω', '1N4148'],
      },
      {
        id: 'iv-log-temp',
        pageRef: 'Ex. 2.2',
        title: { fr: 'Échelle log et diode chaude (75 °C)', ar: 'سلّم لوغاريتمي ودايود ساخن (75 °C)', en: 'Log Scale and a Hot Diode (75 °C)' },
        summary: {
          fr: 'En échelle logarithmique, la courbe est une droite ; à $75\\,°\\text{C}$ elle glisse d’environ $100\\,\\text{mV}$ vers la gauche.',
          ar: 'بسلّم لوغاريتمي يصبح المنحنى خطاً مستقيماً؛ وعند $75\\,°\\text{C}$ ينزاح نحو $100\\,\\text{mV}$ إلى اليسار.',
          en: 'On a log scale the curve is a straight line; at $75\\,°\\text{C}$ it shifts about $100\\,\\text{mV}$ to the left.',
        },
        howItWorks: {
          fr: '1. **Une décade de courant** coûte $n V_T \\ln 10 \\approx 1{,}75 \\times 59\\,\\text{mV} \\approx 104\\,\\text{mV}$.\n2. **Chauffage de $50\\,°\\text{C}$** : $\\Delta V_F \\approx 50 \\times (-2\\,\\text{mV}) = -100\\,\\text{mV}$.\n3. À tension fixée, le courant serait donc multiplié par $\\approx 10$ : d’où l’**emballement thermique** possible si rien ne limite le courant.',
          ar: '1. **عقد واحد من التيار** يكلّف $n V_T \\ln 10 \\approx 1.75 \\times 59\\,\\text{mV} \\approx 104\\,\\text{mV}$.\n2. **تسخين بـ $50\\,°\\text{C}$**: $\\Delta V_F \\approx 50 \\times (-2\\,\\text{mV}) = -100\\,\\text{mV}$.\n3. بجهد ثابت يتضاعف التيار نحو $10$ مرات: ومن هنا **الجموح الحراري** الممكن إن لم يحدّ شيء التيار.',
          en: '1. **One decade of current** costs $n V_T \\ln 10 \\approx 1.75 \\times 59\\,\\text{mV} \\approx 104\\,\\text{mV}$.\n2. **Heating by $50\\,°\\text{C}$**: $\\Delta V_F \\approx 50 \\times (-2\\,\\text{mV}) = -100\\,\\text{mV}$.\n3. At fixed voltage the current would be multiplied by $\\approx 10$: hence possible **thermal runaway** if nothing limits the current.',
        },
        components: ['E = 5 V', 'R = 220 Ω', '1N4148', 'T = 75 °C'],
      },
    ],
    prediction: {
      question: {
        fr: 'Une diode conduit $1\\,\\text{mA}$ sous $0{,}60\\,\\text{V}$ (n·V_T·ln10 ≈ 100 mV). Quel courant sous $0{,}80\\,\\text{V}$ (en négligeant $R_S$) ?',
        ar: 'يمرّر دايود $1\\,\\text{mA}$ تحت $0.60\\,\\text{V}$ (n·V_T·ln10 ≈ 100 mV). ما التيار تحت $0.80\\,\\text{V}$ (بإهمال $R_S$)؟',
        en: 'A diode passes $1\\,\\text{mA}$ at $0.60\\,\\text{V}$ (n·V_T·ln10 ≈ 100 mV). What current at $0.80\\,\\text{V}$ (neglecting $R_S$)?',
      },
      options: [
        { fr: '1,33 mA (proportionnel)', ar: '1.33 mA (تناسبي)', en: '1.33 mA (proportional)' },
        { fr: '10 mA', ar: '10 mA', en: '10 mA' },
        { fr: '100 mA', ar: '100 mA', en: '100 mA' },
      ],
      correctIndex: 2,
      explanation: {
        fr: '**Réponse : 100 mA.** $+200\\,\\text{mV}$ représentent **deux décades** : $1\\,\\text{mA} \\times 10 \\times 10 = 100\\,\\text{mA}$. La diode n’obéit pas à la loi d’Ohm, d’où la nécessité d’une résistance série.',
        ar: '**الجواب: 100 mA.** $+200\\,\\text{mV}$ تمثّل **عقدين**: $1\\,\\text{mA} \\times 10 \\times 10 = 100\\,\\text{mA}$. الدايود لا يخضع لقانون أوم، ومن هنا ضرورة مقاومة على التوالي.',
        en: '**Answer: 100 mA.** $+200\\,\\text{mV}$ is **two decades**: $1\\,\\text{mA} \\times 10 \\times 10 = 100\\,\\text{mA}$. A diode does not obey Ohm’s law, hence the need for a series resistor.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Tracez la courbe au banc avec $R = 1\\,\\text{k}\\Omega$ et une alimentation réglable, puis chauffez la diode au sèche-cheveux à courant constant : la baisse de $V_F$ se lit directement au voltmètre.',
      ar: '**نصيحة تربوية.** ارسم المنحنى على المنضدة بـ $R = 1\\,\\text{k}\\Omega$ ومصدر قابل للضبط، ثم سخّن الدايود بمجفّف الشعر بتيار ثابت: يُقرأ انخفاض $V_F$ مباشرة على الفولطمتر.',
      en: '**Teaching tip.** Plot the curve on the bench with $R = 1\\,\\text{k}\\Omega$ and an adjustable supply, then warm the diode with a hair dryer at constant current: the drop in $V_F$ shows directly on the voltmeter.',
    },
  },

  // ------------------------------------------------------------------ 3
  {
    id: 3,
    slug: 'diode-families',
    pageRef: 'Ch. 3 · Familles',
    title: {
      fr: 'Familles de diodes : silicium, Schottky, germanium et LED',
      ar: 'عائلات الدايودات: سيليسيوم وشوتكي وجرمانيوم و LED',
      en: 'Diode Families: Silicon, Schottky, Germanium and LED',
    },
    subtitle: {
      fr: 'Le matériau fixe la tension directe : **$\\approx 0{,}25\\,\\text{V}$** (germanium), **$0{,}3$–$0{,}45\\,\\text{V}$** (Schottky), **$0{,}7\\,\\text{V}$** (silicium), **$1{,}8$ à $3{,}3\\,\\text{V}$** (LED selon la couleur).',
      ar: 'تحدّد المادة الجهد المباشر: **$\\approx 0.25\\,\\text{V}$** (جرمانيوم)، **$0.3$–$0.45\\,\\text{V}$** (شوتكي)، **$0.7\\,\\text{V}$** (سيليسيوم)، **$1.8$ إلى $3.3\\,\\text{V}$** (LED حسب اللون).',
      en: 'The material sets the forward voltage: **$\\approx 0.25\\,\\text{V}$** (germanium), **$0.3$–$0.45\\,\\text{V}$** (Schottky), **$0.7\\,\\text{V}$** (silicon), **$1.8$ to $3.3\\,\\text{V}$** (LED, by colour).',
    },
    analogyTitle: { fr: 'Des clapets plus ou moins raides', ar: 'صمامات بنوابض متفاوتة الصلابة', en: 'Valves with Stiffer or Softer Springs' },
    analogyText: {
      fr: 'Tous les clapets bloquent le retour, mais leurs ressorts diffèrent :\n\n- germanium et Schottky : ressort **souple**, peu de pression perdue (mais ils fuient un peu en inverse) ;\n- silicium : ressort moyen ;\n- LED : ressort **raide**… et l’énergie perdue ressort sous forme de **lumière**.',
      ar: 'كل الصمامات تمنع الرجوع، لكن نوابضها تختلف:\n\n- الجرمانيوم وشوتكي: نابض **ليّن**، ضغط ضائع قليل (لكنها تسرّب قليلاً عكسياً)؛\n- السيليسيوم: نابض متوسط؛\n- LED: نابض **صلب**… والطاقة الضائعة تخرج في شكل **ضوء**.',
      en: 'All valves stop backflow, but their springs differ:\n\n- germanium and Schottky: **soft** spring, little pressure lost (but they leak a bit in reverse);\n- silicon: medium spring;\n- LED: **stiff** spring… and the lost energy comes out as **light**.',
    },
    theory: [
      {
        fr: "### Schottky : un contact métal-semi-conducteur\nPas de jonction PN mais une barrière métal/silicium N : $V_F \\approx 0{,}3$ à $0{,}45\\,\\text{V}$ et **commutation très rapide** (pas de charge stockée). Revers : fuite inverse plus forte et $V_{RRM}$ souvent limitée ($40\\,\\text{V}$ pour la 1N5819). Idéale en alimentation à découpage et en protection de batterie.\n\n[Exemple : diode anti-inversion sur une batterie qui débite $1\\,\\text{A}$ : environ $0{,}4\\,\\text{W}$ perdus avec une Schottky, $0{,}9\\,\\text{W}$ avec une 1N4007.]\n\n[À retenir : Schottky : moins de chute et plus rapide, mais plus de fuite et une tension inverse limitée.]",
        ar: "### شوتكي: تماس معدن-شبه موصل\nلا وصلة PN بل حاجز معدن/سيليسيوم N: $V_F \\approx 0.3$ إلى $0.45\\,\\text{V}$ و**تبديل سريع جداً** (لا شحنة مخزّنة). العيب: تسرّب عكسي أكبر و $V_{RRM}$ محدود غالباً ($40\\,\\text{V}$ لـ 1N5819). مثالية في التغذيات التبديلية وحماية البطاريات.\n\n[مثال : دايود حماية من عكس القطبية على بطارية تعطي $1\\,\\text{A}$: نحو $0{,}4\\,\\text{W}$ ضائعة مع شوتكي، و$0{,}9\\,\\text{W}$ مع 1N4007.]\n\n[للتذكّر : شوتكي: هبوط أقل وسرعة أكبر، لكن تسرّب أكبر وجهد عكسي محدود.]",
        en: "### Schottky: a metal-semiconductor contact\nNo PN junction but a metal/N-silicon barrier: $V_F \\approx 0.3$ to $0.45\\,\\text{V}$ and **very fast switching** (no stored charge). Downside: higher reverse leakage and often limited $V_{RRM}$ ($40\\,\\text{V}$ for the 1N5819). Ideal in switch-mode supplies and battery protection.\n\n[Example : reverse-polarity diode on a battery supplying $1\\,\\text{A}$: about $0.4\\,\\text{W}$ lost with a Schottky, $0.9\\,\\text{W}$ with a 1N4007.]\n\n[Key point : Schottky: lower drop and faster, but more leakage and a limited reverse voltage.]",
      },
      {
        fr: "### LED : une diode qui éclaire\nDans une LED (AsGaP, InGaN…), chaque électron qui franchit la jonction libère un **photon**. L’énergie du photon fixe la couleur… et la tension directe : rouge $\\approx 1{,}9\\,\\text{V}$, vert $\\approx 2{,}1\\,\\text{V}$, bleu/blanc $\\approx 3{,}1\\,\\text{V}$. La luminosité suit le **courant** (typ. $5$ à $20\\,\\text{mA}$), pas la tension.\n\n[Exemple : une LED blanche à $20\\,\\text{mA}$ tourne vers $3{,}1\\,\\text{V}$ ; à $10\\,\\text{mA}$ elle éclaire environ deux fois moins, et sa tension bouge à peine.]\n\n[À retenir : une LED se commande en **courant**, pas en tension.]",
        ar: "### LED: دايود يضيء\nفي الـ LED (AsGaP، InGaN…) يحرّر كل إلكترون يعبر الوصلة **فوتوناً**. طاقة الفوتون تحدّد اللون… والجهد المباشر: أحمر $\\approx 1.9\\,\\text{V}$، أخضر $\\approx 2.1\\,\\text{V}$، أزرق/أبيض $\\approx 3.1\\,\\text{V}$. ويتبع السطوع **التيار** (عادة $5$ إلى $20\\,\\text{mA}$) لا الجهد.\n\n[مثال : LED بيضاء عند $20\\,\\text{mA}$ تعمل قرب $3{,}1\\,\\text{V}$؛ وعند $10\\,\\text{mA}$ تضيء نحو النصف، وجهدها بالكاد يتغيّر.]\n\n[للتذكّر : تُقاد LED **بالتيار** لا بالجهد.]",
        en: "### LED: a diode that shines\nIn an LED (AsGaP, InGaN…), each electron crossing the junction releases a **photon**. Photon energy sets the colour… and the forward voltage: red $\\approx 1.9\\,\\text{V}$, green $\\approx 2.1\\,\\text{V}$, blue/white $\\approx 3.1\\,\\text{V}$. Brightness follows the **current** (typ. $5$ to $20\\,\\text{mA}$), not the voltage.\n\n[Example : a white LED at $20\\,\\text{mA}$ sits near $3.1\\,\\text{V}$; at $10\\,\\text{mA}$ it is about half as bright, and its voltage barely moves.]\n\n[Key point : an LED is driven by **current**, not voltage.]",
      },
      {
        fr: "### Calcul de la résistance d’une LED\n$$R = \\dfrac{E - V_F}{I_F}$$\nOn prend la valeur normalisée **supérieure** pour ne pas dépasser $I_F$. Attention : une LED ne supporte que **$5\\,\\text{V}$ en inverse**.\n\n[Exemple : LED verte ($2{,}1\\,\\text{V}$) sur $5\\,\\text{V}$ à $15\\,\\text{mA}$ : $R = 2{,}9 / 0{,}015 \\approx 193\\,\\Omega$ → on prend $220\\,\\Omega$ ($13\\,\\text{mA}$).]\n\n[À retenir : arrondissez $R$ vers le haut : la LED reste sous son courant maximal.]",
        ar: "### حساب مقاومة LED\n$$R = \\dfrac{E - V_F}{I_F}$$\nنأخذ القيمة المعيارية **الأعلى** حتى لا نتجاوز $I_F$. انتبه: لا يتحمّل الـ LED إلا **$5\\,\\text{V}$ عكسياً**.\n\n[مثال : LED خضراء ($2{,}1\\,\\text{V}$) على $5\\,\\text{V}$ بتيار $15\\,\\text{mA}$: $R = 2{,}9 / 0{,}015 \\approx 193\\,\\Omega$ ← نأخذ $220\\,\\Omega$ ($13\\,\\text{mA}$).]\n\n[للتذكّر : قرّب $R$ نحو الأعلى: يبقى تيار LED تحت حدّه الأقصى.]",
        en: "### Sizing an LED resistor\n$$R = \\dfrac{E - V_F}{I_F}$$\nPick the next standard value **up** so as not to exceed $I_F$. Beware: an LED only withstands **$5\\,\\text{V}$ in reverse**.\n\n[Example : green LED ($2.1\\,\\text{V}$) on $5\\,\\text{V}$ at $15\\,\\text{mA}$: $R = 2.9 / 0.015 \\approx 193\\,\\Omega$ → use $220\\,\\Omega$ ($13\\,\\text{mA}$).]\n\n[Key point : round $R$ up: the LED stays below its maximum current.]",
      },
    ],
    formula: '$R_{LED} = \\dfrac{E - V_F}{I_F} \\quad \\cdot \\quad V_F: \\text{Ge} \\approx 0{,}25 < \\text{Schottky} \\approx 0{,}4 < \\text{Si} \\approx 0{,}7 < \\text{LED} \\approx 2\\text{–}3\\,\\text{V}$',
    formulaVars: [
      { symbol: '$V_F$', meaning: { fr: 'Tension directe (selon la famille)', ar: 'الجهد المباشر (حسب العائلة)', en: 'Forward voltage (by family)' }, unit: '$\\text{V}$' },
      { symbol: '$I_F$', meaning: { fr: 'Courant direct visé', ar: 'التيار المباشر المطلوب', en: 'Target forward current' }, unit: '$\\text{A}$' },
      { symbol: '$R_{LED}$', meaning: { fr: 'Résistance de limitation', ar: 'مقاومة التحديد', en: 'Limiting resistor' }, unit: '$\\Omega$' },
    ],
    examples: [
      {
        id: 'schottky-drop',
        pageRef: 'Ex. 3.1',
        title: { fr: 'Schottky contre silicium sur 3,3 V', ar: 'شوتكي مقابل سيليسيوم على 3.3 V', en: 'Schottky vs Silicon on 3.3 V' },
        summary: {
          fr: 'Sur une alimentation $3{,}3\\,\\text{V}$ et $100\\,\\Omega$, une 1N5819 ne perd que $\\approx 0{,}27\\,\\text{V}$ : la résistance garde $\\approx 3{,}03\\,\\text{V}$. Changez de diode pour comparer.',
          ar: 'على تغذية $3.3\\,\\text{V}$ و $100\\,\\Omega$ لا يفقد 1N5819 إلا $\\approx 0.27\\,\\text{V}$: فيبقى للمقاومة $\\approx 3.03\\,\\text{V}$. غيّر الدايود للمقارنة.',
          en: 'On a $3.3\\,\\text{V}$ supply with $100\\,\\Omega$, a 1N5819 drops only $\\approx 0.27\\,\\text{V}$: the resistor keeps $\\approx 3.03\\,\\text{V}$. Change the diode to compare.',
        },
        howItWorks: {
          fr: '- **Schottky** : $V_F \\approx 0{,}27\\,\\text{V}$ à $30\\,\\text{mA}$ → $I \\approx 30\\,\\text{mA}$.\n- **Silicium 1N4148** : $V_F \\approx 0{,}77\\,\\text{V}$ → $I \\approx 25\\,\\text{mA}$ : près d’un quart de la tension est perdu.\n- **Germanium OA90** : seuil le plus bas à faible courant, mais sa résistance interne ($10\\,\\Omega$) le pénalise ici ($\\approx 0{,}62\\,\\text{V}$).\n\nLe graphe « familles » superpose les courbes : plus elle est à gauche, plus la diode est « économe ».',
          ar: '- **شوتكي**: $V_F \\approx 0.27\\,\\text{V}$ عند $30\\,\\text{mA}$ ← $I \\approx 30\\,\\text{mA}$.\n- **سيليسيوم 1N4148**: $V_F \\approx 0.77\\,\\text{V}$ ← $I \\approx 25\\,\\text{mA}$: يضيع نحو ربع الجهد.\n- **جرمانيوم OA90**: أدنى عتبة عند تيار ضعيف، لكن مقاومته الداخلية ($10\\,\\Omega$) تعاقبه هنا ($\\approx 0.62\\,\\text{V}$).\n\nيراكب منحنى « العائلات » المنحنيات: كلما كان إلى اليسار كان الدايود أكثر « اقتصاداً ».',
          en: '- **Schottky**: $V_F \\approx 0.27\\,\\text{V}$ at $30\\,\\text{mA}$ → $I \\approx 30\\,\\text{mA}$.\n- **Silicon 1N4148**: $V_F \\approx 0.77\\,\\text{V}$ → $I \\approx 25\\,\\text{mA}$: nearly a quarter of the voltage is lost.\n- **Germanium OA90**: lowest threshold at low current, but its internal resistance ($10\\,\\Omega$) penalises it here ($\\approx 0.62\\,\\text{V}$).\n\nThe “families” plot overlays the curves: the further left, the more “economical” the diode.',
        },
        components: ['E = 3.3 V', 'R = 100 Ω', '1N5819 / 1N4148 / OA90'],
      },
      {
        id: 'led-resistor',
        pageRef: 'Ex. 3.2',
        title: { fr: 'LED rouge sur 9 V : R = 390 Ω', ar: 'LED حمراء على 9 V: R = 390 Ω', en: 'Red LED on 9 V: R = 390 Ω' },
        summary: {
          fr: '$R = (9 - 1{,}95)/0{,}02 = 352\\,\\Omega$ → on choisit $390\\,\\Omega$ (E12) : $I \\approx 18\\,\\text{mA}$. Passez en LED bleue : le courant baisse à $\\approx 15\\,\\text{mA}$.',
          ar: '$R = (9 - 1.95)/0.02 = 352\\,\\Omega$ ← نختار $390\\,\\Omega$ (E12): $I \\approx 18\\,\\text{mA}$. انتقل إلى LED زرقاء: ينخفض التيار إلى $\\approx 15\\,\\text{mA}$.',
          en: '$R = (9 - 1.95)/0.02 = 352\\,\\Omega$ → choose $390\\,\\Omega$ (E12): $I \\approx 18\\,\\text{mA}$. Switch to a blue LED: the current falls to $\\approx 15\\,\\text{mA}$.',
        },
        howItWorks: {
          fr: '1. **Tension à absorber** : $9 - 1{,}95 = 7{,}05\\,\\text{V}$.\n2. **Résistance théorique** : $7{,}05 / 20\\,\\text{mA} = 352\\,\\Omega$ → **$390\\,\\Omega$**.\n3. **Courant réel** : $\\approx 18\\,\\text{mA}$, sous la limite de $30\\,\\text{mA}$.\n4. **Puissance dans R** : $390 \\times 0{,}018^2 \\approx 0{,}13\\,\\text{W}$ : une résistance $1/4\\,\\text{W}$ suffit.\n\nRetournez la pile : la LED voit $-9\\,\\text{V}$, au-delà de ses $5\\,\\text{V}$ de tenue inverse !',
          ar: '1. **الجهد الواجب امتصاصه**: $9 - 1.95 = 7.05\\,\\text{V}$.\n2. **المقاومة النظرية**: $7.05 / 20\\,\\text{mA} = 352\\,\\Omega$ ← **$390\\,\\Omega$**.\n3. **التيار الفعلي**: $\\approx 18\\,\\text{mA}$، دون الحد $30\\,\\text{mA}$.\n4. **القدرة في R**: $390 \\times 0.018^2 \\approx 0.13\\,\\text{W}$: تكفي مقاومة $1/4\\,\\text{W}$.\n\nاقلب البطارية: يرى الـ LED $-9\\,\\text{V}$، أكثر من تحمّله العكسي $5\\,\\text{V}$!',
          en: '1. **Voltage to absorb**: $9 - 1.95 = 7.05\\,\\text{V}$.\n2. **Theoretical resistor**: $7.05 / 20\\,\\text{mA} = 352\\,\\Omega$ → **$390\\,\\Omega$**.\n3. **Actual current**: $\\approx 18\\,\\text{mA}$, below the $30\\,\\text{mA}$ limit.\n4. **Power in R**: $390 \\times 0.018^2 \\approx 0.13\\,\\text{W}$: a $1/4\\,\\text{W}$ resistor is enough.\n\nFlip the battery: the LED sees $-9\\,\\text{V}$, beyond its $5\\,\\text{V}$ reverse rating!',
        },
        components: ['E = 9 V', 'R = 390 Ω', 'LED rouge 20 mA'],
      },
    ],
    prediction: {
      question: {
        fr: 'On branche une LED blanche ($V_F \\approx 3{,}2\\,\\text{V}$) directement sur une pile $3\\,\\text{V}$, sans résistance. Que se passe-t-il ?',
        ar: 'نوصل LED بيضاء ($V_F \\approx 3.2\\,\\text{V}$) مباشرة ببطارية $3\\,\\text{V}$ دون مقاومة. ماذا يحدث؟',
        en: 'A white LED ($V_F \\approx 3.2\\,\\text{V}$) is connected straight to a $3\\,\\text{V}$ cell with no resistor. What happens?',
      },
      options: [
        { fr: 'Elle grille immédiatement', ar: 'يحترق فوراً', en: 'It burns out at once' },
        { fr: 'Elle éclaire faiblement : 3 V est sous son V_F nominal', ar: 'يضيء ضعيفاً: 3 V دون V_F الاسمي', en: 'It glows dimly: 3 V is below its nominal V_F' },
        { fr: 'Elle ne s’allume pas du tout', ar: 'لا يضيء إطلاقاً', en: 'It does not light at all' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : elle éclaire faiblement.** À $3\\,\\text{V}$ la LED conduit déjà quelques milliampères (la courbe est exponentielle, pas un interrupteur), mais moins que les $20\\,\\text{mA}$ nominaux. La résistance interne de la pile bouton limite aussi le courant : c’est le principe des porte-clés lumineux.',
        ar: '**الجواب: يضيء ضعيفاً.** عند $3\\,\\text{V}$ يمرّر الـ LED بضعة ميلي أمبير (المنحنى أُسّي لا قاطع)، لكن أقل من $20\\,\\text{mA}$ الاسمية. وتحدّ المقاومة الداخلية لبطارية الزرّ التيار أيضاً: هذا مبدأ مصابيح المفاتيح.',
        en: '**Answer: it glows dimly.** At $3\\,\\text{V}$ the LED already passes a few milliamps (the curve is exponential, not a switch), but less than the nominal $20\\,\\text{mA}$. The coin cell’s internal resistance also limits the current: that is how LED key-rings work.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Alignez quatre LED (rouge, jaune, verte, bleue) avec la même résistance sur une alimentation réglable : en montant doucement la tension, elles s’allument **dans l’ordre des couleurs du spectre**, rouge d’abord.',
      ar: '**نصيحة تربوية.** صفّ أربعة LED (أحمر، أصفر، أخضر، أزرق) بالمقاومة نفسها على مصدر قابل للضبط: برفع الجهد ببطء تضيء **بترتيب ألوان الطيف**، الأحمر أولاً.',
      en: '**Teaching tip.** Line up four LEDs (red, yellow, green, blue) with the same resistor on an adjustable supply: slowly raising the voltage lights them **in spectral order**, red first.',
    },
  },

  // ------------------------------------------------------------------ 4
  {
    id: 4,
    slug: 'diode-halfwave',
    pageRef: 'Ch. 4 · Simple alternance',
    title: {
      fr: 'Redressement simple alternance',
      ar: 'التقويم أحادي النصف',
      en: 'Half-Wave Rectification',
    },
    subtitle: {
      fr: 'Une seule diode entre le transformateur et la charge ne laisse passer que les **alternances positives** : on obtient un courant **unidirectionnel**, de valeur moyenne $\\approx \\hat V/\\pi$.',
      ar: 'دايود واحد بين المحوّل والحمل لا يمرّر إلا **الأنصاف الموجبة**: نحصل على تيار **أحادي الاتجاه** قيمته المتوسطة $\\approx \\hat V/\\pi$.',
      en: 'A single diode between transformer and load passes only the **positive half-cycles**: the current becomes **unidirectional**, with a mean of $\\approx \\hat V/\\pi$.',
    },
    analogyTitle: { fr: 'Une pompe qui va-et-vient', ar: 'مضخة ذهاباً وإياباً', en: 'A Back-and-Forth Pump' },
    analogyText: {
      fr: 'Le secteur pousse l’eau alternativement dans un sens puis dans l’autre. Avec **un seul clapet**, l’eau n’avance que pendant la moitié du temps : la roue à aubes (la charge) tourne par **à-coups**, toujours dans le même sens.',
      ar: 'تدفع الشبكة الماء بالتناوب في اتجاه ثم في الآخر. مع **صمام واحد** لا يتقدّم الماء إلا نصف الوقت: فتدور العجلة المائية (الحمل) **بدفعات**، دائماً في الاتجاه نفسه.',
      en: 'The mains pushes water one way then the other. With **one valve**, water advances only half the time: the water-wheel (the load) turns in **jerks**, always the same way.',
    },
    theory: [
      {
        fr: "### Fonctionnement\n- Alternance positive : la diode conduit, $v_{out} = v_s - V_F$.\n- Alternance négative : la diode bloque, $v_{out} = 0$ et **toute la tension inverse** $\\hat V_s$ est sur la diode.\nLa fréquence de la sortie est celle du secteur ($50\\,\\text{Hz}$).\n\n[Exemple : transformateur $12\\,\\text{V}$ efficace : $\\hat V_s = 17\\,\\text{V}$, crête de sortie $\\approx 16{,}3\\,\\text{V}$, puis $0\\,\\text{V}$ pendant toute l’alternance négative.]\n\n[À retenir : une alternance sur deux seulement : la moitié du temps, rien.]",
        ar: "### طريقة العمل\n- النصف الموجب: يمرّر الدايود، $v_{out} = v_s - V_F$.\n- النصف السالب: يحجب الدايود، $v_{out} = 0$ و**كل الجهد العكسي** $\\hat V_s$ على الدايود.\nتردد الخرج هو تردد الشبكة ($50\\,\\text{Hz}$).\n\n[مثال : محوّل $12\\,\\text{V}$ فعّال: $\\hat V_s = 17\\,\\text{V}$، وذروة الخرج $\\approx 16{,}3\\,\\text{V}$، ثم $0\\,\\text{V}$ طوال النصف السالب.]\n\n[للتذكّر : نصف دور من اثنين فقط: نصف الوقت لا شيء.]",
        en: "### Operation\n- Positive half-cycle: the diode conducts, $v_{out} = v_s - V_F$.\n- Negative half-cycle: the diode blocks, $v_{out} = 0$ and **the whole reverse voltage** $\\hat V_s$ is across the diode.\nThe output frequency is the mains frequency ($50\\,\\text{Hz}$).\n\n[Example : $12\\,\\text{V}$ RMS transformer: $\\hat V_s = 17\\,\\text{V}$, output peak $\\approx 16.3\\,\\text{V}$, then $0\\,\\text{V}$ for the whole negative half.]\n\n[Key point : only one half-cycle in two: half the time, nothing.]",
      },
      {
        fr: "### Valeurs moyenne et efficace\n$$V_{moy} = \\dfrac{\\hat V_{out}}{\\pi} \\approx 0{,}318\\,\\hat V_{out} \\qquad V_{eff} = \\dfrac{\\hat V_{out}}{2}$$\nLe rendement est faible et le transformateur voit un courant continu qui le **sature** : ce montage est réservé aux petites puissances.\n\n[Exemple : $\\hat V_{out} = 16{,}3\\,\\text{V}$ : $V_{moy} \\approx 5{,}2\\,\\text{V}$ et $V_{eff} \\approx 8{,}2\\,\\text{V}$.]\n\n[À retenir : en simple alternance, la moyenne ne fait qu’un tiers de la crête.]",
        ar: "### القيمتان المتوسطة والفعّالة\n$$V_{moy} = \\dfrac{\\hat V_{out}}{\\pi} \\approx 0.318\\,\\hat V_{out} \\qquad V_{eff} = \\dfrac{\\hat V_{out}}{2}$$\nالمردود ضعيف ويرى المحوّل تياراً مستمراً **يشبعه**: هذا التركيب محصور في القدرات الصغيرة.\n\n[مثال : $\\hat V_{out} = 16{,}3\\,\\text{V}$: $V_{moy} \\approx 5{,}2\\,\\text{V}$ و$V_{eff} \\approx 8{,}2\\,\\text{V}$.]\n\n[للتذكّر : في نصف الموجة لا يتجاوز المتوسط ثلث الذروة.]",
        en: "### Mean and RMS values\n$$V_{mean} = \\dfrac{\\hat V_{out}}{\\pi} \\approx 0.318\\,\\hat V_{out} \\qquad V_{rms} = \\dfrac{\\hat V_{out}}{2}$$\nEfficiency is poor and the transformer sees a DC current that **saturates** it: this circuit is kept for low power.\n\n[Example : $\\hat V_{out} = 16.3\\,\\text{V}$: $V_{avg} \\approx 5.2\\,\\text{V}$ and $V_{RMS} \\approx 8.2\\,\\text{V}$.]\n\n[Key point : in half-wave, the average is only a third of the peak.]",
      },
      {
        fr: "### Tension inverse de crête (PIV)\nSans condensateur, la diode supporte $\\hat V_s$. **Avec** un condensateur de filtrage chargé à $\\hat V_s$, elle voit jusqu’à **$2\\hat V_s$** au creux de l’alternance négative : on choisit $V_{RRM}$ en conséquence (1N4007 : $1000\\,\\text{V}$).\n\n[Exemple : $\\hat V_s = 17\\,\\text{V}$ avec condensateur : la diode voit jusqu’à $34\\,\\text{V}$ en inverse ; une 1N4001 ($50\\,\\text{V}$) suffit.]\n\n[À retenir : avec un condensateur, prévoyez $V_{RRM} \\geq 2 \\times$ la crête.]",
        ar: "### الجهد العكسي الأقصى (PIV)\nبدون مكثّف يتحمّل الدايود $\\hat V_s$. **ومع** مكثّف ترشيح مشحون إلى $\\hat V_s$ يرى حتى **$2\\hat V_s$** في قاع النصف السالب: فنختار $V_{RRM}$ وفق ذلك (1N4007: $1000\\,\\text{V}$).\n\n[مثال : $\\hat V_s = 17\\,\\text{V}$ مع مكثّف: يرى الدايود حتى $34\\,\\text{V}$ عكسياً؛ و1N4001 ($50\\,\\text{V}$) تكفي.]\n\n[للتذكّر : مع مكثّف، اختر $V_{RRM} \\geq 2 \\times$ الذروة.]",
        en: "### Peak inverse voltage (PIV)\nWithout a capacitor the diode withstands $\\hat V_s$. **With** a filter capacitor charged to $\\hat V_s$ it sees up to **$2\\hat V_s$** at the bottom of the negative half-cycle: choose $V_{RRM}$ accordingly (1N4007: $1000\\,\\text{V}$).\n\n[Example : $\\hat V_s = 17\\,\\text{V}$ with a capacitor: the diode sees up to $34\\,\\text{V}$ reverse; a 1N4001 ($50\\,\\text{V}$) is enough.]\n\n[Key point : with a capacitor, choose $V_{RRM} \\geq 2 \\times$ the peak.]",
      },
    ],
    formula: '$\\hat V_{out} = \\hat V_s - V_F \\quad \\cdot \\quad V_{moy} = \\hat V_{out}/\\pi \\quad \\cdot \\quad PIV = \\hat V_s \\;(2\\hat V_s \\text{ avec C})$',
    formulaVars: [
      { symbol: '$\\hat V_s$', meaning: { fr: 'Tension crête du secondaire', ar: 'جهد القمّة للثانوي', en: 'Secondary peak voltage' }, unit: '$\\text{V}$' },
      { symbol: '$V_{moy}$', meaning: { fr: 'Valeur moyenne de sortie', ar: 'القيمة المتوسطة للخرج', en: 'Mean output voltage' }, unit: '$\\text{V}$' },
      { symbol: '$PIV$', meaning: { fr: 'Tension inverse de crête sur la diode', ar: 'الجهد العكسي الأقصى على الدايود', en: 'Peak inverse voltage on the diode' }, unit: '$\\text{V}$' },
    ],
    examples: [
      {
        id: 'hw-resistive',
        pageRef: 'Ex. 4.1',
        title: { fr: '12 V crête sur 1 kΩ', ar: '12 V قمّة على 1 kΩ', en: '12 V Peak into 1 kΩ' },
        summary: {
          fr: 'Secondaire $12\\,\\text{V}$ crête, 1N4007, charge $1\\,\\text{k}\\Omega$ : sortie en « bosses » de $11{,}3\\,\\text{V}$, moyenne $\\approx 3{,}5\\,\\text{V}$.',
          ar: 'ثانوي $12\\,\\text{V}$ قمّة، 1N4007، حمل $1\\,\\text{k}\\Omega$: خرج على شكل « حدبات » من $11.3\\,\\text{V}$، متوسطها $\\approx 3.5\\,\\text{V}$.',
          en: '$12\\,\\text{V}$ peak secondary, 1N4007, $1\\,\\text{k}\\Omega$ load: output “humps” of $11.3\\,\\text{V}$, mean $\\approx 3.5\\,\\text{V}$.',
        },
        howItWorks: {
          fr: '1. **Crête de sortie** : $12 - 0{,}7 \\approx 11{,}3\\,\\text{V}$.\n2. **Moyenne** : $11{,}3/\\pi \\approx 3{,}6\\,\\text{V}$ (un peu moins à cause du seuil).\n3. **Courant crête** : $11{,}3\\,\\text{mA}$, moyenne $\\approx 3{,}5\\,\\text{mA}$.\n\nUn voltmètre continu affiche $3{,}5\\,\\text{V}$, alors que la charge reçoit des impulsions de $11\\,\\text{V}$.',
          ar: '1. **قمّة الخرج**: $12 - 0.7 \\approx 11.3\\,\\text{V}$.\n2. **المتوسط**: $11.3/\\pi \\approx 3.6\\,\\text{V}$ (أقل قليلاً بسبب العتبة).\n3. **تيار القمّة**: $11.3\\,\\text{mA}$، والمتوسط $\\approx 3.5\\,\\text{mA}$.\n\nيعرض الفولطمتر المستمر $3.5\\,\\text{V}$ بينما يتلقّى الحمل نبضات من $11\\,\\text{V}$.',
          en: '1. **Output peak**: $12 - 0.7 \\approx 11.3\\,\\text{V}$.\n2. **Mean**: $11.3/\\pi \\approx 3.6\\,\\text{V}$ (slightly less because of the threshold).\n3. **Peak current**: $11.3\\,\\text{mA}$, mean $\\approx 3.5\\,\\text{mA}$.\n\nA DC voltmeter reads $3.5\\,\\text{V}$, while the load gets $11\\,\\text{V}$ pulses.',
        },
        components: ['V̂s = 12 V, 50 Hz', '1N4007', 'R_L = 1 kΩ'],
      },
      {
        id: 'hw-piv',
        pageRef: 'Ex. 4.2',
        title: { fr: 'Avec condensateur : la diode voit 2 V̂', ar: 'مع مكثّف: يرى الدايود 2 V̂', en: 'With a Capacitor: the Diode Sees 2 V̂' },
        summary: {
          fr: 'On ajoute $470\\,\\mu\\text{F}$ : la sortie devient presque continue ($\\approx 10{,}9\\,\\text{V}$), mais la diode doit tenir $\\approx 23\\,\\text{V}$ en inverse et ne conduit que par **courtes pointes**.',
          ar: 'نضيف $470\\,\\mu\\text{F}$: يصبح الخرج شبه مستمر ($\\approx 10.9\\,\\text{V}$)، لكن على الدايود أن يتحمّل $\\approx 23\\,\\text{V}$ عكسياً ولا يمرّر إلا **بنبضات قصيرة**.',
          en: 'Add $470\\,\\mu\\text{F}$: the output becomes almost DC ($\\approx 10.9\\,\\text{V}$), but the diode must withstand $\\approx 23\\,\\text{V}$ reverse and conducts only in **short spikes**.',
        },
        howItWorks: {
          fr: '- Le condensateur se charge à la crête puis garde sa tension.\n- Au creux de l’alternance négative : anode à $-12\\,\\text{V}$, cathode à $+11\\,\\text{V}$ → **$\\approx 23\\,\\text{V}$ en inverse**.\n- La diode ne conduit que $\\approx 8\\,\\%$ du temps, avec des pointes de courant de plus de $200\\,\\text{mA}$ pour fournir $11\\,\\text{mA}$ en moyenne.\n\nGraphe « diode » : observez $v_D$ descendre à $-2\\hat V$.',
          ar: '- يُشحن المكثّف عند القمّة ثم يحتفظ بجهده.\n- في قاع النصف السالب: المصعد عند $-12\\,\\text{V}$ والمهبط عند $+11\\,\\text{V}$ ← **$\\approx 23\\,\\text{V}$ عكسياً**.\n- لا يمرّر الدايود إلا $\\approx 8\\,\\%$ من الوقت، بنبضات تيار تتجاوز $200\\,\\text{mA}$ ليوفّر $11\\,\\text{mA}$ في المتوسط.\n\nمنحنى « الدايود »: لاحظ $v_D$ ينزل إلى $-2\\hat V$.',
          en: '- The capacitor charges at the peak and then holds its voltage.\n- At the bottom of the negative half-cycle: anode at $-12\\,\\text{V}$, cathode at $+11\\,\\text{V}$ → **$\\approx 23\\,\\text{V}$ reverse**.\n- The diode conducts only $\\approx 8\\,\\%$ of the time, with current spikes over $200\\,\\text{mA}$ to supply $11\\,\\text{mA}$ on average.\n\n“Diode” plot: watch $v_D$ fall to $-2\\hat V$.',
        },
        components: ['V̂s = 12 V, 50 Hz', '1N4007', 'C = 470 µF', 'R_L = 1 kΩ'],
      },
    ],
    prediction: {
      question: {
        fr: 'Redresseur simple alternance sans condensateur, $\\hat V_s = 20\\,\\text{V}$. Quelle tension inverse maximale voit la diode ?',
        ar: 'مقوّم أحادي النصف بدون مكثّف، $\\hat V_s = 20\\,\\text{V}$. ما أقصى جهد عكسي يراه الدايود؟',
        en: 'Half-wave rectifier without a capacitor, $\\hat V_s = 20\\,\\text{V}$. What maximum reverse voltage does the diode see?',
      },
      options: [
        { fr: '0,7 V', ar: '0.7 V', en: '0.7 V' },
        { fr: '20 V', ar: '20 V', en: '20 V' },
        { fr: '40 V', ar: '40 V', en: '40 V' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : 20 V.** Pendant l’alternance négative, la charge ne reçoit plus rien ($v_{out} = 0$) : toute la tension du secondaire, soit $\\hat V_s = 20\\,\\text{V}$, est aux bornes de la diode. Avec un condensateur ce serait $\\approx 40\\,\\text{V}$.',
        ar: '**الجواب: 20 V.** خلال النصف السالب لا يتلقّى الحمل شيئاً ($v_{out} = 0$): فيكون كل جهد الثانوي $\\hat V_s = 20\\,\\text{V}$ بين طرفي الدايود. ومع مكثّف يصبح $\\approx 40\\,\\text{V}$.',
        en: '**Answer: 20 V.** During the negative half-cycle the load gets nothing ($v_{out} = 0$): the whole secondary voltage, $\\hat V_s = 20\\,\\text{V}$, is across the diode. With a capacitor it would be $\\approx 40\\,\\text{V}$.',
      },
    },
    teacherNote: {
      fr: '**Sécurité.** Travaillez **toujours** sur le secondaire basse tension d’un transformateur ($\\le 12\\,\\text{V}$ eff.), jamais directement sur le secteur. À l’oscilloscope, la masse de la sonde doit être reliée au **même point** que la masse du montage.',
      ar: '**السلامة.** اعمل **دائماً** على الثانوي منخفض الجهد لمحوّل ($\\le 12\\,\\text{V}$ فعّال)، ولا تعمل مباشرة على الشبكة أبداً. وعلى راسم الإشارات، يجب وصل أرضي المجسّ **بالنقطة نفسها** التي هي أرضي التركيب.',
      en: '**Safety.** **Always** work on the low-voltage secondary of a transformer ($\\le 12\\,\\text{V}$ rms), never directly on the mains. On the oscilloscope, the probe ground must go to the **same point** as the circuit ground.',
    },
  },

  // ------------------------------------------------------------------ 5
  {
    id: 5,
    slug: 'diode-fullwave',
    pageRef: 'Ch. 5 · Double alternance',
    title: {
      fr: 'Redressement double alternance : pont de Graetz et point milieu',
      ar: 'التقويم ثنائي النصف: جسر غريتز والنقطة الوسطى',
      en: 'Full-Wave Rectification: Graetz Bridge and Centre-Tap',
    },
    subtitle: {
      fr: 'Avec **quatre diodes en pont** (ou deux diodes et un transformateur à point milieu), les deux alternances sont utilisées : $v_{out} = |v_s|$, à **$100\\,\\text{Hz}$**, de moyenne $\\approx 2\\hat V/\\pi$.',
      ar: 'مع **أربعة دايودات في جسر** (أو دايودين ومحوّل بنقطة وسطى) يُستعمل النصفان: $v_{out} = |v_s|$ بتردد **$100\\,\\text{Hz}$** ومتوسط $\\approx 2\\hat V/\\pi$.',
      en: 'With **four diodes in a bridge** (or two diodes and a centre-tapped transformer) both half-cycles are used: $v_{out} = |v_s|$, at **$100\\,\\text{Hz}$**, with a mean of $\\approx 2\\hat V/\\pi$.',
    },
    analogyTitle: { fr: 'Quatre clapets en losange', ar: 'أربعة صمامات على شكل معيّن', en: 'Four Valves in a Diamond' },
    analogyText: {
      fr: 'Placez quatre clapets en losange autour de la roue à aubes : quel que soit le sens de poussée de la pompe, deux clapets s’ouvrent et dirigent l’eau **dans le même sens** à travers la roue. Plus de temps mort : la roue est poussée deux fois par cycle.',
      ar: 'ضع أربعة صمامات على شكل معيّن حول العجلة المائية: مهما كان اتجاه دفع المضخة ينفتح صمامان ويوجّهان الماء **في الاتجاه نفسه** عبر العجلة. لا وقت ضائع: تُدفع العجلة مرتين في كل دورة.',
      en: 'Arrange four valves in a diamond around the water-wheel: whichever way the pump pushes, two valves open and steer the water **the same way** through the wheel. No dead time: the wheel is pushed twice per cycle.',
    },
    theory: [
      {
        fr: "### Le pont de Graetz\n- Alternance positive : D1 et D3 conduisent.\n- Alternance négative : D2 et D4 conduisent.\nLe courant traverse toujours la charge dans le même sens, mais il passe par **deux diodes** : $\\hat V_{out} = \\hat V_s - 2V_F$. Chaque diode bloquée supporte $\\approx \\hat V_s$.\n\n[Exemple : $12\\,\\text{V}$ efficace : $\\hat V_{out} = 17 - 1{,}4 \\approx 15{,}6\\,\\text{V}$.]\n\n[À retenir : pont : deux diodes conduisent à la fois, donc deux chutes de $0{,}7\\,\\text{V}$.]",
        ar: "### جسر غريتز\n- النصف الموجب: يمرّر D1 و D3.\n- النصف السالب: يمرّر D2 و D4.\nيعبر التيار الحمل دائماً في الاتجاه نفسه، لكنه يمرّ عبر **دايودين**: $\\hat V_{out} = \\hat V_s - 2V_F$. ويتحمّل كل دايود محجوب $\\approx \\hat V_s$.\n\n[مثال : $12\\,\\text{V}$ فعّال: $\\hat V_{out} = 17 - 1{,}4 \\approx 15{,}6\\,\\text{V}$.]\n\n[للتذكّر : القنطرة: دايودان يوصلان معاً، إذن هبوطان بـ $0{,}7\\,\\text{V}$.]",
        en: "### The Graetz bridge\n- Positive half-cycle: D1 and D3 conduct.\n- Negative half-cycle: D2 and D4 conduct.\nCurrent always crosses the load the same way, but through **two diodes**: $\\hat V_{out} = \\hat V_s - 2V_F$. Each blocked diode withstands $\\approx \\hat V_s$.\n\n[Example : $12\\,\\text{V}$ RMS: $\\hat V_{out} = 17 - 1.4 \\approx 15.6\\,\\text{V}$.]\n\n[Key point : bridge: two diodes conduct at once, so two $0.7\\,\\text{V}$ drops.]",
      },
      {
        fr: "### Le transformateur à point milieu\nDeux demi-enroulements en opposition et **deux diodes** seulement : une seule chute $V_F$, mais chaque diode bloquée voit **$2\\hat V_s$** et le transformateur est utilisé à moitié à chaque alternance.\n\n[Exemple : transformateur $2 \\times 12\\,\\text{V}$ : $\\hat V_{out} \\approx 16{,}3\\,\\text{V}$, mais chaque diode doit tenir $34\\,\\text{V}$ en inverse.]\n\n[À retenir : point milieu : une seule chute, mais deux fois plus de tension inverse.]",
        ar: "### المحوّل ذو النقطة الوسطى\nنصفا لفّ متعاكسان و**دايودان** فقط: هبوط $V_F$ واحد، لكن كل دايود محجوب يرى **$2\\hat V_s$** ويُستعمل المحوّل بنصفه في كل نصف موجة.\n\n[مثال : محوّل $2 \\times 12\\,\\text{V}$: $\\hat V_{out} \\approx 16{,}3\\,\\text{V}$، لكن كل دايود يجب أن يتحمّل $34\\,\\text{V}$ عكسياً.]\n\n[للتذكّر : النقطة الوسطى: هبوط واحد، لكن ضعف الجهد العكسي.]",
        en: "### The centre-tapped transformer\nTwo opposing half-windings and only **two diodes**: a single $V_F$ drop, but each blocked diode sees **$2\\hat V_s$** and only half of the transformer works on each half-cycle.\n\n[Example : $2 \\times 12\\,\\text{V}$ transformer: $\\hat V_{out} \\approx 16.3\\,\\text{V}$, but each diode must withstand $34\\,\\text{V}$ reverse.]\n\n[Key point : centre tap: one drop, but twice the reverse voltage.]",
      },
      {
        fr: "### Bilan\n$$V_{moy} = \\dfrac{2\\hat V_{out}}{\\pi} \\approx 0{,}637\\,\\hat V_{out}$$\nDeux fois plus que la simple alternance, avec une ondulation à **$2f$** plus facile à filtrer. Le pont est aujourd’hui un composant unique à 4 broches (marquées $\\sim\\;\\sim\\;+\\;-$).\n\n[Exemple : $\\hat V_{out} = 15{,}6\\,\\text{V}$ : $V_{moy} \\approx 9{,}9\\,\\text{V}$, avec une ondulation à $100\\,\\text{Hz}$.]\n\n[À retenir : double alternance : deux fois plus de moyenne, ondulation à $2f$.]",
        ar: "### الحصيلة\n$$V_{moy} = \\dfrac{2\\hat V_{out}}{\\pi} \\approx 0.637\\,\\hat V_{out}$$\nضعف التقويم أحادي النصف، مع تموّج بتردد **$2f$** أسهل في الترشيح. والجسر اليوم مكوّن واحد بأربعة أطراف (مُعلَّمة $\\sim\\;\\sim\\;+\\;-$).\n\n[مثال : $\\hat V_{out} = 15{,}6\\,\\text{V}$: $V_{moy} \\approx 9{,}9\\,\\text{V}$، مع تموّج عند $100\\,\\text{Hz}$.]\n\n[للتذكّر : الموجة الكاملة: ضعف المتوسط وتموّج عند $2f$.]",
        en: "### Summary\n$$V_{mean} = \\dfrac{2\\hat V_{out}}{\\pi} \\approx 0.637\\,\\hat V_{out}$$\nTwice the half-wave value, with ripple at **$2f$** that is easier to filter. A bridge is now a single 4-pin part (marked $\\sim\\;\\sim\\;+\\;-$).\n\n[Example : $\\hat V_{out} = 15.6\\,\\text{V}$: $V_{avg} \\approx 9.9\\,\\text{V}$, with $100\\,\\text{Hz}$ ripple.]\n\n[Key point : full-wave: twice the average, ripple at $2f$.]",
      },
    ],
    formula: '$\\hat V_{out} = \\hat V_s - 2V_F \\;(\\text{pont}) \\quad \\cdot \\quad V_{moy} = 2\\hat V_{out}/\\pi \\quad \\cdot \\quad f_{out} = 2f$',
    formulaVars: [
      { symbol: '$2V_F$', meaning: { fr: 'Deux diodes en série dans le pont', ar: 'دايودان على التوالي في الجسر', en: 'Two diodes in series in the bridge' }, unit: '$\\text{V}$' },
      { symbol: '$V_{moy}$', meaning: { fr: 'Valeur moyenne de sortie', ar: 'القيمة المتوسطة للخرج', en: 'Mean output voltage' }, unit: '$\\text{V}$' },
      { symbol: '$f_{out}$', meaning: { fr: 'Fréquence de l’ondulation', ar: 'تردد التموّج', en: 'Ripple frequency' }, unit: '$\\text{Hz}$' },
    ],
    examples: [
      {
        id: 'bridge',
        pageRef: 'Ex. 5.1',
        title: { fr: 'Pont de 4 × 1N4007 sur 1 kΩ', ar: 'جسر من 4 × 1N4007 على 1 kΩ', en: '4 × 1N4007 Bridge into 1 kΩ' },
        summary: {
          fr: '$12\\,\\text{V}$ crête, pont, $1\\,\\text{k}\\Omega$ : crête $\\approx 10{,}7\\,\\text{V}$ (deux seuils), moyenne $\\approx 6{,}4\\,\\text{V}$ — près du double de la simple alternance.',
          ar: '$12\\,\\text{V}$ قمّة، جسر، $1\\,\\text{k}\\Omega$: قمّة $\\approx 10.7\\,\\text{V}$ (عتبتان)، متوسط $\\approx 6.4\\,\\text{V}$ — قرابة ضعف أحادي النصف.',
          en: '$12\\,\\text{V}$ peak, bridge, $1\\,\\text{k}\\Omega$: peak $\\approx 10.7\\,\\text{V}$ (two thresholds), mean $\\approx 6.4\\,\\text{V}$ — nearly twice the half-wave value.',
        },
        howItWorks: {
          fr: '- Chaque alternance est « retournée » vers le haut.\n- Deux seuils en série : $12 - 2 \\times 0{,}65 \\approx 10{,}7\\,\\text{V}$.\n- La sortie ne retombe à zéro que brièvement autour des passages par zéro (quand $|v_s| < 2V_F$).\n\nComparez avec le chapitre 4 : même transformateur, presque deux fois plus d’énergie utile.',
          ar: '- « يُقلب » كل نصف موجة إلى الأعلى.\n- عتبتان على التوالي: $12 - 2 \\times 0.65 \\approx 10.7\\,\\text{V}$.\n- لا ينزل الخرج إلى الصفر إلا لحظياً حول المرور بالصفر (حين $|v_s| < 2V_F$).\n\nقارن مع الفصل 4: المحوّل نفسه وقرابة ضعف الطاقة المفيدة.',
          en: '- Each half-cycle is “flipped” upwards.\n- Two thresholds in series: $12 - 2 \\times 0.65 \\approx 10.7\\,\\text{V}$.\n- The output only drops to zero briefly around the zero crossings (when $|v_s| < 2V_F$).\n\nCompare with chapter 4: same transformer, nearly twice the useful energy.',
        },
        components: ['V̂s = 12 V, 50 Hz', '4 × 1N4007', 'R_L = 1 kΩ'],
      },
      {
        id: 'center-tap',
        pageRef: 'Ex. 5.2',
        title: { fr: 'Point milieu 2 × 12 V', ar: 'نقطة وسطى 2 × 12 V', en: 'Centre-Tap 2 × 12 V' },
        summary: {
          fr: 'Transformateur $2 \\times 12\\,\\text{V}$ crête, deux 1N4007 : une seule chute de seuil ($\\approx 11{,}3\\,\\text{V}$ crête), mais **$\\approx 23\\,\\text{V}$ en inverse** sur chaque diode.',
          ar: 'محوّل $2 \\times 12\\,\\text{V}$ قمّة ودايودان 1N4007: هبوط عتبة واحد ($\\approx 11.3\\,\\text{V}$ قمّة)، لكن **$\\approx 23\\,\\text{V}$ عكسياً** على كل دايود.',
          en: '$2 \\times 12\\,\\text{V}$ peak transformer, two 1N4007: a single threshold drop ($\\approx 11.3\\,\\text{V}$ peak), but **$\\approx 23\\,\\text{V}$ reverse** on each diode.',
        },
        howItWorks: {
          fr: '- Le point milieu est la masse ; les deux extrémités sont en opposition de phase.\n- D1 conduit pendant l’alternance positive, D2 pendant l’alternance négative.\n- Quand D1 est bloquée, son anode est à $-12\\,\\text{V}$ et sa cathode à $+11\\,\\text{V}$ : **PIV $\\approx 2\\hat V_s$**.\n\nAvantage : une seule diode dans le trajet du courant (utile en basse tension).',
          ar: '- النقطة الوسطى هي الأرضي؛ والطرفان في تعاكس طوري.\n- يمرّر D1 خلال النصف الموجب و D2 خلال النصف السالب.\n- حين يكون D1 محجوباً يكون مصعده عند $-12\\,\\text{V}$ ومهبطه عند $+11\\,\\text{V}$: **PIV $\\approx 2\\hat V_s$**.\n\nالميزة: دايود واحد فقط في مسار التيار (مفيد في الجهد المنخفض).',
          en: '- The centre tap is ground; both ends are in antiphase.\n- D1 conducts on the positive half-cycle, D2 on the negative one.\n- When D1 is off, its anode is at $-12\\,\\text{V}$ and its cathode at $+11\\,\\text{V}$: **PIV $\\approx 2\\hat V_s$**.\n\nAdvantage: a single diode in the current path (useful at low voltage).',
        },
        components: ['2 × 12 V crête', '2 × 1N4007', 'R_L = 1 kΩ'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans un pont de Graetz, une des quatre diodes est coupée (circuit ouvert). Que devient la sortie ?',
        ar: 'في جسر غريتز انقطع أحد الدايودات الأربعة (دارة مفتوحة). ماذا يصبح الخرج؟',
        en: 'In a Graetz bridge, one of the four diodes fails open. What happens to the output?',
      },
      options: [
        { fr: 'Plus rien du tout', ar: 'لا شيء إطلاقاً', en: 'Nothing at all' },
        { fr: 'Le montage fonctionne en simple alternance', ar: 'تعمل الدارة كتقويم أحادي النصف', en: 'The circuit works as a half-wave rectifier' },
        { fr: 'La sortie est inchangée', ar: 'يبقى الخرج دون تغيير', en: 'The output is unchanged' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : simple alternance.** Une alternance sur deux utilise la paire qui contient la diode coupée : elle est perdue. La sortie garde la même crête, mais sa moyenne est divisée par deux et l’ondulation passe à $50\\,\\text{Hz}$ — un symptôme classique de dépannage.',
        ar: '**الجواب: أحادي النصف.** نصف موجة من اثنين يستعمل الزوج الذي فيه الدايود المقطوع: فيضيع. يحتفظ الخرج بالقمّة نفسها، لكن متوسطه ينقسم على اثنين ويصير التموّج $50\\,\\text{Hz}$ — عَرَض كلاسيكي في الإصلاح.',
        en: '**Answer: half-wave.** Every other half-cycle uses the pair that contains the open diode: it is lost. The output keeps the same peak, but its mean halves and the ripple drops to $50\\,\\text{Hz}$ — a classic troubleshooting symptom.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Faites dessiner le trajet du courant au surligneur pour chaque alternance : deux couleurs, deux paires de diodes, et la charge toujours traversée dans le même sens.',
      ar: '**نصيحة تربوية.** اطلب رسم مسار التيار بقلم ملوّن لكل نصف موجة: لونان، زوجان من الدايودات، والحمل يُعبر دائماً في الاتجاه نفسه.',
      en: '**Teaching tip.** Have students highlight the current path for each half-cycle: two colours, two diode pairs, and the load always crossed the same way.',
    },
  },

  // ------------------------------------------------------------------ 6
  {
    id: 6,
    slug: 'diode-filter',
    pageRef: 'Ch. 6 · Filtrage',
    title: {
      fr: 'Filtrage par condensateur : de la tension redressée à la tension continue',
      ar: 'الترشيح بالمكثّف: من الجهد المقوَّم إلى الجهد المستمر',
      en: 'Capacitor Filtering: from Rectified to DC',
    },
    subtitle: {
      fr: 'Un **condensateur réservoir** se recharge à chaque crête et alimente la charge entre deux crêtes. Il reste une **ondulation** $\\Delta V \\approx I/(f_r C)$.',
      ar: '**مكثّف خزّان** يُعاد شحنه عند كل قمّة ويغذّي الحمل بين قمّتين. ويبقى **تموّج** $\\Delta V \\approx I/(f_r C)$.',
      en: 'A **reservoir capacitor** recharges at every peak and feeds the load between peaks. A **ripple** $\\Delta V \\approx I/(f_r C)$ remains.',
    },
    analogyTitle: { fr: 'Le château d’eau', ar: 'خزّان الماء المرتفع', en: 'The Water Tower' },
    analogyText: {
      fr: 'La pompe (le pont) ne remplit le château d’eau (le condensateur) que par **courtes giclées**, à chaque crête. Entre deux giclées, la ville (la charge) puise dans la réserve et le niveau baisse un peu : c’est l’ondulation. Plus le réservoir est grand, moins le niveau baisse.',
      ar: 'لا تملأ المضخة (الجسر) الخزّان المرتفع (المكثّف) إلا **بدفقات قصيرة** عند كل قمّة. وبين دفقتين تسحب المدينة (الحمل) من الاحتياطي فينخفض المستوى قليلاً: هذا هو التموّج. كلما كبر الخزّان قلّ انخفاض المستوى.',
      en: 'The pump (the bridge) fills the water tower (the capacitor) only in **short bursts**, at each peak. Between bursts the town (the load) draws on the reserve and the level drops a little: that is the ripple. The bigger the tower, the less the level drops.',
    },
    theory: [
      {
        fr: "### Charge et décharge\nPrès de la crête, $|v_s| - 2V_F > v_C$ : les diodes conduisent et rechargent $C$. Ensuite $C$ se décharge dans $R_L$ pendant presque toute la période $1/f_r$ ($f_r = 2f$ en double alternance) :\n$$\\Delta V \\approx \\dfrac{I_{L}}{f_r \\cdot C}$$\n\n[Exemple : $I_L = 0{,}5\\,\\text{A}$, $f_r = 100\\,\\text{Hz}$, $C = 2\\,200\\,\\mu\\text{F}$ : $\\Delta V \\approx 0{,}5 / (100 \\times 0{,}0022) \\approx 2{,}3\\,\\text{V}$.]\n\n[À retenir : plus de courant = plus d’ondulation ; plus de capacité = moins.]",
        ar: "### الشحن والتفريغ\nقرب القمّة يكون $|v_s| - 2V_F > v_C$: تمرّر الدايودات وتعيد شحن $C$. ثم يتفرّغ $C$ في $R_L$ طوال الدور تقريباً $1/f_r$ ($f_r = 2f$ في ثنائي النصف):\n$$\\Delta V \\approx \\dfrac{I_{L}}{f_r \\cdot C}$$\n\n[مثال : $I_L = 0{,}5\\,\\text{A}$ و$f_r = 100\\,\\text{Hz}$ و$C = 2\\,200\\,\\mu\\text{F}$: $\\Delta V \\approx 0{,}5 / (100 \\times 0{,}0022) \\approx 2{,}3\\,\\text{V}$.]\n\n[للتذكّر : تيار أكبر = تموّج أكبر؛ سعة أكبر = تموّج أقل.]",
        en: "### Charge and discharge\nNear the peak, $|v_s| - 2V_F > v_C$: the diodes conduct and recharge $C$. Then $C$ discharges into $R_L$ for almost the whole period $1/f_r$ ($f_r = 2f$ full-wave):\n$$\\Delta V \\approx \\dfrac{I_{L}}{f_r \\cdot C}$$\n\n[Example : $I_L = 0.5\\,\\text{A}$, $f_r = 100\\,\\text{Hz}$, $C = 2{,}200\\,\\mu\\text{F}$: $\\Delta V \\approx 0.5 / (100 \\times 0.0022) \\approx 2.3\\,\\text{V}$.]\n\n[Key point : more current = more ripple; more capacitance = less.]",
      },
      {
        fr: "### Le prix du filtrage : des pointes de courant\nToute la charge consommée sur une période doit être restituée pendant le **court angle de conduction** (10 à 30 % du temps). Les diodes et le transformateur subissent des **pointes** de courant de 3 à 10 fois le courant moyen.\n\n[Exemple : $0{,}5\\,\\text{A}$ moyen avec $20\\,\\%$ de temps de conduction : les diodes voient des pointes d’environ $2{,}5\\,\\text{A}$.]\n\n[À retenir : dimensionnez diodes et transformateur sur les pointes, pas sur la moyenne.]",
        ar: "### ثمن الترشيح: نبضات تيار\nكل الشحنة المستهلكة خلال دور يجب إرجاعها خلال **زاوية التوصيل القصيرة** (10 إلى 30 % من الوقت). فتتحمّل الدايودات والمحوّل **نبضات** تيار من 3 إلى 10 أضعاف التيار المتوسط.\n\n[مثال : $0{,}5\\,\\text{A}$ متوسط مع $20\\,\\%$ من زمن التوصيل: يرى الدايود ذروات نحو $2{,}5\\,\\text{A}$.]\n\n[للتذكّر : اختر الدايودات والمحوّل على أساس الذروات لا المتوسط.]",
        en: "### The price of filtering: current spikes\nAll the charge used over a period must be returned during the **short conduction angle** (10 to 30 % of the time). Diodes and transformer suffer current **spikes** of 3 to 10 times the mean current.\n\n[Example : $0.5\\,\\text{A}$ average with $20\\,\\%$ conduction time: the diodes see peaks of about $2.5\\,\\text{A}$.]\n\n[Key point : size the diodes and transformer for the peaks, not the average.]",
      },
      {
        fr: "### Choisir le condensateur\nRègle courante : $\\Delta V \\le 10\\,\\%$ de $V_{out}$. Exemple : $100\\,\\text{mA}$ à $100\\,\\text{Hz}$ avec $\\Delta V = 1\\,\\text{V}$ → $C = 1000\\,\\mu\\text{F}$. Tension de service $\\ge 1{,}5 \\times \\hat V$, et un régulateur (Zener ou 78xx) en aval pour effacer le reste.\n\n[Exemple : $\\hat V \\approx 15{,}6\\,\\text{V}$ : condensateur de $25\\,\\text{V}$ au minimum ($1{,}5 \\times 15{,}6 = 23{,}4\\,\\text{V}$).]\n\n[À retenir : ondulation ≤ $10\\,\\%$, tension de service ≥ $1{,}5 \\times$ crête, puis un régulateur.]",
        ar: "### اختيار المكثّف\nقاعدة شائعة: $\\Delta V \\le 10\\,\\%$ من $V_{out}$. مثال: $100\\,\\text{mA}$ عند $100\\,\\text{Hz}$ مع $\\Delta V = 1\\,\\text{V}$ ← $C = 1000\\,\\mu\\text{F}$. جهد عمل $\\ge 1.5 \\times \\hat V$، ومنظّم (زينر أو 78xx) بعده لمحو الباقي.\n\n[مثال : $\\hat V \\approx 15{,}6\\,\\text{V}$: مكثّف $25\\,\\text{V}$ على الأقل ($1{,}5 \\times 15{,}6 = 23{,}4\\,\\text{V}$).]\n\n[للتذكّر : تموّج ≤ $10\\,\\%$، وجهد عمل ≥ $1{,}5 \\times$ الذروة، ثم منظّم.]",
        en: "### Choosing the capacitor\nCommon rule: $\\Delta V \\le 10\\,\\%$ of $V_{out}$. Example: $100\\,\\text{mA}$ at $100\\,\\text{Hz}$ with $\\Delta V = 1\\,\\text{V}$ → $C = 1000\\,\\mu\\text{F}$. Voltage rating $\\ge 1.5 \\times \\hat V$, and a regulator (Zener or 78xx) after it to remove the rest.\n\n[Example : $\\hat V \\approx 15.6\\,\\text{V}$: a $25\\,\\text{V}$ capacitor at least ($1.5 \\times 15.6 = 23.4\\,\\text{V}$).]\n\n[Key point : ripple ≤ $10\\,\\%$, working voltage ≥ $1.5 \\times$ peak, then a regulator.]",
      },
    ],
    formula: '$\\Delta V \\approx \\dfrac{I_L}{f_r C} \\quad \\cdot \\quad V_{moy} \\approx \\hat V_{out} - \\dfrac{\\Delta V}{2} \\quad \\cdot \\quad C = \\dfrac{I_L}{f_r \\, \\Delta V}$',
    formulaVars: [
      { symbol: '$\\Delta V$', meaning: { fr: 'Ondulation crête-crête', ar: 'التموّج قمّة-قمّة', en: 'Peak-to-peak ripple' }, unit: '$\\text{V}$' },
      { symbol: '$f_r$', meaning: { fr: 'Fréquence de recharge (f ou 2f)', ar: 'تردد إعادة الشحن (f أو 2f)', en: 'Recharge frequency (f or 2f)' }, unit: '$\\text{Hz}$' },
      { symbol: '$C$', meaning: { fr: 'Condensateur réservoir', ar: 'المكثّف الخزّان', en: 'Reservoir capacitor' }, unit: '$\\text{F}$' },
    ],
    examples: [
      {
        id: 'smoothing',
        pageRef: 'Ex. 6.1',
        title: { fr: 'Pont + 1000 µF sur 100 Ω', ar: 'جسر + 1000 µF على 100 Ω', en: 'Bridge + 1000 µF into 100 Ω' },
        summary: {
          fr: 'Pont, $12\\,\\text{V}$ crête, $1000\\,\\mu\\text{F}$, $100\\,\\Omega$ : $V_{moy} \\approx 9{,}7\\,\\text{V}$ avec $\\Delta V \\approx 0{,}8\\,\\text{V}$ ; les diodes reçoivent des pointes de $\\approx 0{,}7\\,\\text{A}$.',
          ar: 'جسر، $12\\,\\text{V}$ قمّة، $1000\\,\\mu\\text{F}$، $100\\,\\Omega$: $V_{moy} \\approx 9.7\\,\\text{V}$ مع $\\Delta V \\approx 0.8\\,\\text{V}$؛ وتتلقّى الدايودات نبضات $\\approx 0.7\\,\\text{A}$.',
          en: 'Bridge, $12\\,\\text{V}$ peak, $1000\\,\\mu\\text{F}$, $100\\,\\Omega$: $V_{mean} \\approx 9.7\\,\\text{V}$ with $\\Delta V \\approx 0.8\\,\\text{V}$; the diodes get spikes of $\\approx 0.7\\,\\text{A}$.',
        },
        howItWorks: {
          fr: '1. **Courant de charge** : $\\approx 9{,}7/100 \\approx 97\\,\\text{mA}$.\n2. **Ondulation** : $0{,}097/(100 \\times 0{,}001) \\approx 0{,}97\\,\\text{V}$ (la simulation, plus précise, donne un peu moins).\n3. **Conduction** : $\\approx 20\\,\\%$ du temps seulement → pointes de $\\approx 7\\times$ le courant moyen.\n\nGraphe « diode » : les impulsions de courant sont étroites et hautes.',
          ar: '1. **تيار الحمل**: $\\approx 9.7/100 \\approx 97\\,\\text{mA}$.\n2. **التموّج**: $0.097/(100 \\times 0.001) \\approx 0.97\\,\\text{V}$ (المحاكاة الأدق تعطي أقل قليلاً).\n3. **التوصيل**: $\\approx 20\\,\\%$ من الوقت فقط ← نبضات $\\approx 7\\times$ التيار المتوسط.\n\nمنحنى « الدايود »: نبضات التيار ضيّقة وعالية.',
          en: '1. **Load current**: $\\approx 9.7/100 \\approx 97\\,\\text{mA}$.\n2. **Ripple**: $0.097/(100 \\times 0.001) \\approx 0.97\\,\\text{V}$ (the more accurate simulation gives a little less).\n3. **Conduction**: only $\\approx 20\\,\\%$ of the time → spikes of $\\approx 7\\times$ the mean current.\n\n“Diode” plot: the current pulses are narrow and tall.',
        },
        components: ['V̂s = 12 V, 50 Hz', '4 × 1N4007', 'C = 1000 µF / 25 V', 'R_L = 100 Ω'],
      },
      {
        id: 'ripple-heavy',
        pageRef: 'Ex. 6.2',
        title: { fr: 'Condensateur trop petit : 220 µF sur 47 Ω', ar: 'مكثّف صغير جداً: 220 µF على 47 Ω', en: 'Capacitor Too Small: 220 µF into 47 Ω' },
        summary: {
          fr: 'Avec $220\\,\\mu\\text{F}$ et une charge de $47\\,\\Omega$, l’ondulation dépasse $3\\,\\text{V}$ : un régulateur en aval décrocherait au creux.',
          ar: 'مع $220\\,\\mu\\text{F}$ وحمل $47\\,\\Omega$ يتجاوز التموّج $3\\,\\text{V}$: والمنظّم اللاحق يفقد التنظيم في القاع.',
          en: 'With $220\\,\\mu\\text{F}$ and a $47\\,\\Omega$ load, the ripple exceeds $3\\,\\text{V}$: a downstream regulator would drop out at the trough.',
        },
        howItWorks: {
          fr: '- Courant $\\approx 170\\,\\text{mA}$, $f_r = 100\\,\\text{Hz}$, $C = 220\\,\\mu\\text{F}$ → $\\Delta V \\approx 8\\,\\text{V}$ selon la formule… qui **surestime** ici : quand l’ondulation est grande, la tension moyenne baisse et le courant aussi.\n- La simulation montre une vraie « dent de scie ».\n\nAugmentez $C$ jusqu’à obtenir $\\Delta V < 1\\,\\text{V}$ : il faut près de $2200\\,\\mu\\text{F}$.',
          ar: '- تيار $\\approx 170\\,\\text{mA}$، $f_r = 100\\,\\text{Hz}$، $C = 220\\,\\mu\\text{F}$ ← $\\Delta V \\approx 8\\,\\text{V}$ حسب الصيغة… التي **تبالغ** هنا: فحين يكبر التموّج ينخفض الجهد المتوسط وينخفض التيار أيضاً.\n- تُظهر المحاكاة « سنّ منشار » حقيقياً.\n\nزِد $C$ حتى تحصل على $\\Delta V < 1\\,\\text{V}$: يلزم نحو $2200\\,\\mu\\text{F}$.',
          en: '- Current $\\approx 170\\,\\text{mA}$, $f_r = 100\\,\\text{Hz}$, $C = 220\\,\\mu\\text{F}$ → $\\Delta V \\approx 8\\,\\text{V}$ from the formula… which **overestimates** here: with large ripple the mean voltage and therefore the current both fall.\n- The simulation shows a real “sawtooth”.\n\nRaise $C$ until $\\Delta V < 1\\,\\text{V}$: it takes about $2200\\,\\mu\\text{F}$.',
        },
        components: ['V̂s = 12 V, 50 Hz', '4 × 1N4007', 'C = 220 µF', 'R_L = 47 Ω'],
      },
    ],
    prediction: {
      question: {
        fr: 'Un redresseur filtré passe de la simple alternance au pont, même $C$ et même charge. L’ondulation…',
        ar: 'ينتقل مقوّم مرشَّح من أحادي النصف إلى الجسر بنفس $C$ ونفس الحمل. التموّج…',
        en: 'A filtered rectifier goes from half-wave to bridge, same $C$ and load. The ripple…',
      },
      options: [
        { fr: '… double', ar: '… يتضاعف', en: '… doubles' },
        { fr: '… est à peu près divisée par deux', ar: '… ينقسم على اثنين تقريباً', en: '… roughly halves' },
        { fr: '… ne change pas', ar: '… لا يتغيّر', en: '… does not change' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : divisée par deux.** Le condensateur est rechargé **deux fois** par période : il se décharge pendant $10\\,\\text{ms}$ au lieu de $20\\,\\text{ms}$, donc $\\Delta V = I/(2fC)$ au lieu de $I/(fC)$.',
        ar: '**الجواب: ينقسم على اثنين.** يُعاد شحن المكثّف **مرتين** في الدور: فيتفرّغ خلال $10\\,\\text{ms}$ بدل $20\\,\\text{ms}$، إذن $\\Delta V = I/(2fC)$ بدل $I/(fC)$.',
        en: '**Answer: it halves.** The capacitor is recharged **twice** per period: it discharges for $10\\,\\text{ms}$ instead of $20\\,\\text{ms}$, so $\\Delta V = I/(2fC)$ instead of $I/(fC)$.',
      },
    },
    teacherNote: {
      fr: '**Sécurité.** Un gros condensateur reste chargé après la coupure : déchargez-le avec une résistance de $1\\,\\text{k}\\Omega$ avant de toucher le montage, et respectez **la polarité** des électrolytiques (un électrolytique inversé peut exploser).',
      ar: '**السلامة.** يبقى المكثّف الكبير مشحوناً بعد قطع التيار: فرّغه بمقاومة $1\\,\\text{k}\\Omega$ قبل لمس التركيب، واحترم **قطبية** المكثّفات الكيميائية (قد ينفجر المكثّف المقلوب).',
      en: '**Safety.** A large capacitor stays charged after power-off: discharge it through a $1\\,\\text{k}\\Omega$ resistor before touching the circuit, and respect electrolytic **polarity** (a reversed electrolytic can burst).',
    },
  },

  // ------------------------------------------------------------------ 7
  {
    id: 7,
    slug: 'diode-clipper',
    pageRef: 'Ch. 7 · Écrêtage',
    title: {
      fr: 'Écrêteurs et verrouillage : façonner un signal avec des diodes',
      ar: 'القاصّات وتثبيت المستوى: تشكيل إشارة بالدايودات',
      en: 'Clippers and Clampers: Shaping Signals with Diodes',
    },
    subtitle: {
      fr: 'Deux diodes **tête-bêche** limitent un signal à $\\pm 0{,}7\\,\\text{V}$ ; une diode et un condensateur **décalent** un signal sans le déformer.',
      ar: 'دايودان **متعاكسان** يحدّان إشارة عند $\\pm 0.7\\,\\text{V}$؛ ودايود ومكثّف **يزيحان** إشارة دون تشويهها.',
      en: 'Two **antiparallel** diodes limit a signal to $\\pm 0.7\\,\\text{V}$; a diode and a capacitor **shift** a signal without distorting it.',
    },
    analogyTitle: { fr: 'La soupape de surpression', ar: 'صمام تخفيف الضغط', en: 'The Pressure-Relief Valve' },
    analogyText: {
      fr: 'Sur un circuit d’eau, une **soupape** reliée au caniveau ne s’ouvre que si la pression dépasse son tarage : tant que la pression est normale elle est invisible, au-delà elle **évacue l’excédent**. Deux soupapes montées en sens opposés protègent contre la surpression **et** la dépression.',
      ar: 'في دارة ماء لا ينفتح **صمام** موصول بالمصرف إلا إذا تجاوز الضغط معايرته: ما دام الضغط عادياً فهو غير مرئي، وبعده **يُصرّف الفائض**. وصمامان مركّبان باتجاهين متعاكسين يحميان من فرط الضغط **ومن** انخفاضه.',
      en: 'In a water circuit, a **relief valve** to the drain opens only when pressure exceeds its setting: invisible at normal pressure, beyond it it **dumps the excess**. Two valves fitted in opposite directions protect against over-pressure **and** vacuum.',
    },
    theory: [
      {
        fr: "### Écrêteur parallèle\nUne résistance série $R$ puis une diode vers la masse : tant que $|v_{in}| < V_F$, la diode est bloquée et $v_{out} = v_{in}$. Au-delà, elle conduit et **dérive l’excédent** dans $R$. Avec deux diodes tête-bêche, la sortie reste dans $[-0{,}7 ; +0{,}7]\\,\\text{V}$ : c’est la **protection d’entrée** des amplis et des circuits logiques.\n\n[Exemple : sinus de $5\\,\\text{V}$ crête sur deux 1N4148 tête-bêche via $1\\,\\text{k}\\Omega$ : sortie aplatie à $\\pm 0{,}7\\,\\text{V}$, courant max $(5 - 0{,}7)/1 = 4{,}3\\,\\text{mA}$.]\n\n[À retenir : résistance série + diodes vers la masse : la sortie ne dépasse jamais $\\pm 0{,}7\\,\\text{V}$.]",
        ar: "### القاصّ المتوازي\nمقاومة على التوالي $R$ ثم دايود نحو الأرضي: ما دام $|v_{in}| < V_F$ يبقى الدايود محجوباً و $v_{out} = v_{in}$. وبعدها يمرّر و**يحوّل الفائض** إلى $R$. مع دايودين متعاكسين يبقى الخرج في $[-0.7 ; +0.7]\\,\\text{V}$: هذه **حماية مدخل** المضخّمات والدارات المنطقية.\n\n[مثال : جيبية $5\\,\\text{V}$ ذروة على دايودين 1N4148 متعاكسين عبر $1\\,\\text{k}\\Omega$: خرج مسطّح عند $\\pm 0{,}7\\,\\text{V}$، وأقصى تيار $(5 - 0{,}7)/1 = 4{,}3\\,\\text{mA}$.]\n\n[للتذكّر : مقاومة على التوالي + دايودات نحو الأرضي: لا يتجاوز الخرج أبداً $\\pm 0{,}7\\,\\text{V}$.]",
        en: "### Shunt clipper\nA series resistor $R$ then a diode to ground: while $|v_{in}| < V_F$ the diode is off and $v_{out} = v_{in}$. Beyond that it conducts and **diverts the excess** into $R$. With two antiparallel diodes the output stays within $[-0.7 ; +0.7]\\,\\text{V}$: the **input protection** of amplifiers and logic ICs.\n\n[Example : a $5\\,\\text{V}$ peak sine into two back-to-back 1N4148s through $1\\,\\text{k}\\Omega$: output flattened at $\\pm 0.7\\,\\text{V}$, max current $(5 - 0.7)/1 = 4.3\\,\\text{mA}$.]\n\n[Key point : series resistor + diodes to ground: the output never exceeds $\\pm 0.7\\,\\text{V}$.]",
      },
      {
        fr: "### Écrêteur polarisé\nEn mettant une tension $V_{ref}$ en série avec la diode, le seuil devient $V_{ref} + V_F$. C’est ainsi qu’une entrée de microcontrôleur est limitée à $V_{CC} + 0{,}3\\,\\text{V}$ par ses diodes internes.\n\n[Exemple : avec $V_{ref} = 3{,}3\\,\\text{V}$, le signal est coupé vers $4\\,\\text{V}$, juste au-dessus de l’alimentation d’un microcontrôleur 3,3 V.]\n\n[À retenir : seuil = $V_{ref} + V_F$ : on choisit où couper.]",
        ar: "### القاصّ المنحاز\nبوضع جهد $V_{ref}$ على التوالي مع الدايود تصبح العتبة $V_{ref} + V_F$. هكذا يُحدّ مدخل متحكّم دقيق عند $V_{CC} + 0.3\\,\\text{V}$ بدايوداته الداخلية.\n\n[مثال : مع $V_{ref} = 3{,}3\\,\\text{V}$ تُقطع الإشارة عند نحو $4\\,\\text{V}$، فوق تغذية متحكّم 3,3 V بقليل.]\n\n[للتذكّر : العتبة = $V_{ref} + V_F$: نختار أين نقطع.]",
        en: "### Biased clipper\nPutting a voltage $V_{ref}$ in series with the diode moves the threshold to $V_{ref} + V_F$. That is how a microcontroller input is limited to $V_{CC} + 0.3\\,\\text{V}$ by its internal diodes.\n\n[Example : with $V_{ref} = 3.3\\,\\text{V}$, the signal is cut at about $4\\,\\text{V}$, just above a 3.3 V microcontroller’s supply.]\n\n[Key point : threshold = $V_{ref} + V_F$: you choose where to cut.]",
      },
      {
        fr: "### Verrouillage (clamp)\nUn condensateur en série et une diode vers la masse : au premier sommet, $C$ se charge à $\\hat V - V_F$ puis ne se décharge plus. La sortie est le signal d’entrée **décalé** de $-(\\hat V - V_F)$ : sa forme est intacte, seul son niveau continu change (restitution de composante continue, vidéo).\n\n[Exemple : sinus $\\pm 5\\,\\text{V}$ : $C$ se charge à $4{,}3\\,\\text{V}$, la sortie va de $-9{,}3$ à $+0{,}7\\,\\text{V}$.]\n\n[À retenir : verrouillage = même forme, niveau continu décalé.]",
        ar: "### تثبيت المستوى (clamp)\nمكثّف على التوالي ودايود نحو الأرضي: عند القمّة الأولى يُشحن $C$ إلى $\\hat V - V_F$ ثم لا يتفرّغ. يكون الخرج إشارة الدخل **مُزاحة** بـ $-(\\hat V - V_F)$: شكلها سليم ولا يتغيّر إلا مستواها المستمر (استرجاع المركّبة المستمرة، الفيديو).\n\n[مثال : جيبية $\\pm 5\\,\\text{V}$: يُشحن $C$ إلى $4{,}3\\,\\text{V}$، ويمتدّ الخرج من $-9{,}3$ إلى $+0{,}7\\,\\text{V}$.]\n\n[للتذكّر : التثبيت = الشكل نفسه ومستوى مستمر مُزاح.]",
        en: "### Clamp\nA series capacitor and a diode to ground: at the first peak $C$ charges to $\\hat V - V_F$ and then stops discharging. The output is the input **shifted** by $-(\\hat V - V_F)$: its shape is intact, only its DC level changes (DC restoration, video).\n\n[Example : $\\pm 5\\,\\text{V}$ sine: $C$ charges to $4.3\\,\\text{V}$, the output swings from $-9.3$ to $+0.7\\,\\text{V}$.]\n\n[Key point : clamp = same shape, shifted DC level.]",
      },
    ],
    formula: '$v_{out} = v_{in} \\; (|v_{in}| < V_F) \\quad \\cdot \\quad v_{out} \\approx \\pm V_F \\text{ sinon} \\quad \\cdot \\quad \\text{clamp} : v_{out} = v_{in} - (\\hat V - V_F)$',
    formulaVars: [
      { symbol: '$V_F$', meaning: { fr: 'Seuil de la diode', ar: 'عتبة الدايود', en: 'Diode threshold' }, unit: '$\\text{V}$' },
      { symbol: '$V_{ref}$', meaning: { fr: 'Tension de polarisation', ar: 'جهد الانحياز', en: 'Bias voltage' }, unit: '$\\text{V}$' },
      { symbol: '$R$', meaning: { fr: 'Résistance série (limite le courant)', ar: 'مقاومة على التوالي (تحدّ التيار)', en: 'Series resistor (limits current)' }, unit: '$\\Omega$' },
    ],
    examples: [
      {
        id: 'limiter',
        pageRef: 'Ex. 7.1',
        title: { fr: 'Limiteur ±0,7 V (2 × 1N4148)', ar: 'محدّد ±0.7 V (2 × 1N4148)', en: '±0.7 V Limiter (2 × 1N4148)' },
        summary: {
          fr: 'Un sinus de $5\\,\\text{V}$ crête à travers $1\\,\\text{k}\\Omega$, deux 1N4148 tête-bêche : la sortie est un quasi-carré de $\\pm 0{,}68\\,\\text{V}$, le courant de crête $\\approx 4{,}3\\,\\text{mA}$.',
          ar: 'جيبية $5\\,\\text{V}$ قمّة عبر $1\\,\\text{k}\\Omega$ ودايودان 1N4148 متعاكسان: الخرج شبه مربّع $\\pm 0.68\\,\\text{V}$ وتيار القمّة $\\approx 4.3\\,\\text{mA}$.',
          en: 'A $5\\,\\text{V}$ peak sine through $1\\,\\text{k}\\Omega$, two antiparallel 1N4148: the output is a near-square $\\pm 0.68\\,\\text{V}$, peak current $\\approx 4.3\\,\\text{mA}$.',
        },
        howItWorks: {
          fr: '- Entre $-0{,}5$ et $+0{,}5\\,\\text{V}$ environ, aucune diode ne conduit : la sortie suit l’entrée.\n- Au-delà, une des deux diodes conduit et la sortie plafonne vers $\\pm 0{,}68\\,\\text{V}$.\n- $R$ absorbe le reste : $(5 - 0{,}68)/1000 \\approx 4{,}3\\,\\text{mA}$.\n\nGraphe « transfert » : la droite $v_{out} = v_{in}$ se couche au-delà du seuil.',
          ar: '- بين نحو $-0.5$ و $+0.5\\,\\text{V}$ لا يمرّر أي دايود: يتبع الخرج الدخل.\n- وبعدها يمرّر أحد الدايودين ويستقرّ الخرج قرب $\\pm 0.68\\,\\text{V}$.\n- وتمتصّ $R$ الباقي: $(5 - 0.68)/1000 \\approx 4.3\\,\\text{mA}$.\n\nمنحنى « التحويل »: الخط $v_{out} = v_{in}$ يستلقي بعد العتبة.',
          en: '- Between about $-0.5$ and $+0.5\\,\\text{V}$ no diode conducts: the output follows the input.\n- Beyond that, one diode conducts and the output levels off near $\\pm 0.68\\,\\text{V}$.\n- $R$ absorbs the rest: $(5 - 0.68)/1000 \\approx 4.3\\,\\text{mA}$.\n\n“Transfer” plot: the $v_{out} = v_{in}$ line flattens beyond the threshold.',
        },
        components: ['v̂_in = 5 V, 1 kHz', 'R = 1 kΩ', '2 × 1N4148'],
      },
      {
        id: 'clamper',
        pageRef: 'Ex. 7.2',
        title: { fr: 'Verrouillage : décaler sans déformer', ar: 'تثبيت المستوى: إزاحة دون تشويه', en: 'Clamp: Shift Without Distorting' },
        summary: {
          fr: 'Sinus $\\pm 5\\,\\text{V}$, condensateur série et 1N4148 vers la masse : la sortie varie de $-9{,}4$ à $+0{,}6\\,\\text{V}$, même forme, $10\\,\\text{V}$ crête-crête.',
          ar: 'جيبية $\\pm 5\\,\\text{V}$ ومكثّف على التوالي و 1N4148 نحو الأرضي: يتغيّر الخرج من $-9.4$ إلى $+0.6\\,\\text{V}$، بالشكل نفسه و $10\\,\\text{V}$ قمّة-قمّة.',
          en: '$\\pm 5\\,\\text{V}$ sine, series capacitor and a 1N4148 to ground: the output swings from $-9.4$ to $+0.6\\,\\text{V}$, same shape, $10\\,\\text{V}$ peak-to-peak.',
        },
        howItWorks: {
          fr: '1. **Premier sommet** : la diode conduit, $C$ se charge à $5 - 0{,}6 = 4{,}4\\,\\text{V}$.\n2. **Ensuite** : la diode reste bloquée, $C$ se comporte comme une pile de $4{,}4\\,\\text{V}$ en série.\n3. **Sortie** : $v_{in} - 4{,}4\\,\\text{V}$, sommet « collé » à $+0{,}6\\,\\text{V}$.\n\nRetournez la diode : le creux serait collé à $-0{,}6\\,\\text{V}$ et le signal décalé vers le haut.',
          ar: '1. **القمّة الأولى**: يمرّر الدايود ويُشحن $C$ إلى $5 - 0.6 = 4.4\\,\\text{V}$.\n2. **بعد ذلك**: يبقى الدايود محجوباً ويتصرّف $C$ كبطارية $4.4\\,\\text{V}$ على التوالي.\n3. **الخرج**: $v_{in} - 4.4\\,\\text{V}$، والقمّة « ملتصقة » بـ $+0.6\\,\\text{V}$.\n\nاقلب الدايود: يلتصق القاع بـ $-0.6\\,\\text{V}$ وتُزاح الإشارة إلى الأعلى.',
          en: '1. **First peak**: the diode conducts, $C$ charges to $5 - 0.6 = 4.4\\,\\text{V}$.\n2. **Afterwards**: the diode stays off, $C$ acts like a $4.4\\,\\text{V}$ battery in series.\n3. **Output**: $v_{in} - 4.4\\,\\text{V}$, top “clamped” at $+0.6\\,\\text{V}$.\n\nFlip the diode: the trough would be clamped at $-0.6\\,\\text{V}$ and the signal shifted up.',
        },
        components: ['v̂_in = 5 V, 1 kHz', 'C = 1 µF', '1N4148', 'R_L = 100 kΩ'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans le limiteur $\\pm 0{,}7\\,\\text{V}$, on passe l’amplitude d’entrée de $5$ à $20\\,\\text{V}$ (même $R = 1\\,\\text{k}\\Omega$). La sortie…',
        ar: 'في المحدّد $\\pm 0.7\\,\\text{V}$ نرفع اتساع الدخل من $5$ إلى $20\\,\\text{V}$ (بنفس $R = 1\\,\\text{k}\\Omega$). الخرج…',
        en: 'In the $\\pm 0.7\\,\\text{V}$ limiter, the input amplitude goes from $5$ to $20\\,\\text{V}$ (same $R = 1\\,\\text{k}\\Omega$). The output…',
      },
      options: [
        { fr: '… monte à ±2,8 V', ar: '… يرتفع إلى ±2.8 V', en: '… rises to ±2.8 V' },
        { fr: '… reste vers ±0,7–0,8 V, mais le courant dans les diodes est ×4', ar: '… يبقى قرب ±0.7–0.8 V لكن تيار الدايودات ×4', en: '… stays near ±0.7–0.8 V, but the diode current is ×4' },
        { fr: '… s’annule', ar: '… ينعدم', en: '… drops to zero' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : elle reste vers ±0,7–0,8 V.** La tension d’une diode passante varie peu avec le courant. Le courant de crête passe de $4{,}3$ à $\\approx 19\\,\\text{mA}$ : c’est $R$ qui fixe la protection, elle doit être assez grande pour que les diodes ne chauffent pas.',
        ar: '**الجواب: يبقى قرب ±0.7–0.8 V.** جهد الدايود المارّ لا يتغيّر كثيراً مع التيار. يرتفع تيار القمّة من $4.3$ إلى $\\approx 19\\,\\text{mA}$: إنها $R$ التي تحدّد الحماية، ويجب أن تكون كبيرة بما يكفي كي لا تسخن الدايودات.',
        en: '**Answer: it stays near ±0.7–0.8 V.** A conducting diode’s voltage changes little with current. The peak current goes from $4.3$ to $\\approx 19\\,\\text{mA}$: $R$ sets the protection and must be large enough to keep the diodes cool.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Branchez un GBF sur le limiteur et écoutez la sortie dans un petit haut-parleur via un ampli : en montant le niveau, le son devient « saturé » — c’est exactement le principe d’une pédale de distorsion pour guitare.',
      ar: '**نصيحة تربوية.** صِل مولّد إشارات بالمحدّد واستمع إلى الخرج في مكبّر صوت صغير عبر مضخّم: برفع المستوى يصبح الصوت « مشبعاً » — هذا بالضبط مبدأ دوّاسة التشويه للقيثارة.',
      en: '**Teaching tip.** Feed a function generator into the limiter and listen to the output through a small amp and speaker: as the level rises the sound becomes “fuzzy” — exactly how a guitar distortion pedal works.',
    },
  },

  // ------------------------------------------------------------------ 8
  {
    id: 8,
    slug: 'diode-flyback',
    pageRef: 'Ch. 8 · Roue libre',
    title: {
      fr: 'Diode de roue libre : protéger un transistor qui commande un relais',
      ar: 'دايود العجلة الحرّة: حماية ترانزستور يتحكّم في مرحّل',
      en: 'Freewheel Diode: Protecting a Transistor that Drives a Relay',
    },
    subtitle: {
      fr: 'Quand on coupe le courant d’une bobine, elle produit une **surtension** énorme ($u = L\\,di/dt$). Une diode en **antiparallèle** sur la bobine lui offre un chemin et protège l’interrupteur.',
      ar: 'حين نقطع تيار وشيعة تُنتج **فرط جهد** هائلاً ($u = L\\,di/dt$). ودايود **معاكس التوازي** على الوشيعة يوفّر له مساراً ويحمي القاطع.',
      en: 'When a coil’s current is interrupted it produces a huge **voltage spike** ($u = L\\,di/dt$). A diode **across** the coil gives the current a path and protects the switch.',
    },
    analogyTitle: { fr: 'Le coup de bélier', ar: 'المطرقة المائية', en: 'Water Hammer' },
    analogyText: {
      fr: 'L’eau qui coule dans un long tuyau a de l’**élan**. Fermez brusquement le robinet : la pression grimpe d’un coup et peut faire éclater le tuyau (coup de bélier). Un **by-pass** muni d’un clapet laisse l’eau tourner en rond et s’arrêter doucement : c’est la diode de roue libre.',
      ar: 'للماء الجاري في أنبوب طويل **اندفاع**. أغلق الصنبور فجأة: يقفز الضغط دفعة واحدة وقد ينفجر الأنبوب (المطرقة المائية). و**ممرّ جانبي** بصمام يترك الماء يدور ويتوقف بلطف: هذا هو دايود العجلة الحرّة.',
      en: 'Water flowing in a long pipe has **momentum**. Shut the tap suddenly and the pressure jumps and can burst the pipe (water hammer). A **bypass** with a check valve lets the water circulate and slow down gently: that is the freewheel diode.',
    },
    theory: [
      {
        fr: "### L’énergie de la bobine doit aller quelque part\nUne bobine parcourue par $I_0$ stocke $W = \\tfrac12 L I_0^2$. Si le transistor coupe brutalement, $di/dt$ est énorme et la tension monte jusqu’à ce que **quelque chose cède** : l’avalanche du transistor ($\\approx 50$–$60\\,\\text{V}$ pour un BC337), qui absorbe toute l’énergie à chaque commutation.\n\n[Exemple : relais de $100\\,\\text{mH}$ parcouru par $50\\,\\text{mA}$ : $W = 0{,}5 \\times 0{,}1 \\times 0{,}0025 = 125\\,\\mu\\text{J}$ à évacuer à chaque coupure.]\n\n[À retenir : sans chemin pour le courant, c’est le transistor qui encaisse l’énergie.]",
        ar: "### يجب أن تذهب طاقة الوشيعة إلى مكان ما\nوشيعة يعبرها $I_0$ تخزّن $W = \\tfrac12 L I_0^2$. إذا قطع الترانزستور فجأة يكون $di/dt$ هائلاً ويرتفع الجهد حتى **ينهار شيء ما**: انهيار الترانزستور ($\\approx 50$–$60\\,\\text{V}$ لـ BC337)، الذي يمتصّ كل الطاقة عند كل تبديل.\n\n[مثال : مرحّل $100\\,\\text{mH}$ يمرّ فيه $50\\,\\text{mA}$: $W = 0{,}5 \\times 0{,}1 \\times 0{,}0025 = 125\\,\\mu\\text{J}$ يجب تصريفها عند كل قطع.]\n\n[للتذكّر : دون مسار للتيار، الترانزستور هو الذي يتلقّى الطاقة.]",
        en: "### The coil’s energy must go somewhere\nA coil carrying $I_0$ stores $W = \\tfrac12 L I_0^2$. If the transistor cuts off abruptly, $di/dt$ is huge and the voltage rises until **something gives**: the transistor’s avalanche ($\\approx 50$–$60\\,\\text{V}$ for a BC337), which absorbs all the energy at every turn-off.\n\n[Example : a $100\\,\\text{mH}$ relay carrying $50\\,\\text{mA}$: $W = 0.5 \\times 0.1 \\times 0.0025 = 125\\,\\mu\\text{J}$ to get rid of at every turn-off.]\n\n[Key point : without a path for the current, the transistor takes the energy.]",
      },
      {
        fr: "### La diode de roue libre\nPlacée **en inverse** aux bornes de la bobine (cathode au $+V$), elle ne conduit jamais en fonctionnement normal. À la coupure, la bobine inverse sa tension : la diode conduit et le courant **tourne en rond** dans la boucle L-R-D, en décroissant avec $\\tau = L/R$. Le transistor ne voit que $V_s + 0{,}7\\,\\text{V}$.\n\n[Exemple : relais $12\\,\\text{V}$ de $240\\,\\Omega$ et $100\\,\\text{mH}$ : $\\tau \\approx 0{,}42\\,\\text{ms}$, et le transistor ne voit que $12{,}7\\,\\text{V}$.]\n\n[À retenir : diode en inverse aux bornes de la bobine, cathode au $+V$.]",
        ar: "### دايود العجلة الحرّة\nيوضع **عكسياً** على طرفي الوشيعة (المهبط على $+V$)، فلا يمرّر أبداً في العمل العادي. وعند القطع تعكس الوشيعة جهدها: فيمرّر الدايود و**يدور** التيار في العروة L-R-D متناقصاً بثابت $\\tau = L/R$. ولا يرى الترانزستور إلا $V_s + 0.7\\,\\text{V}$.\n\n[مثال : مرحّل $12\\,\\text{V}$ مقاومته $240\\,\\Omega$ و$100\\,\\text{mH}$: $\\tau \\approx 0{,}42\\,\\text{ms}$، ولا يرى الترانزستور إلا $12{,}7\\,\\text{V}$.]\n\n[للتذكّر : دايود معكوس بين طرفي الوشيعة، والمهبط إلى $+V$.]",
        en: "### The freewheel diode\nFitted **reverse-biased** across the coil (cathode to $+V$), it never conducts in normal operation. At turn-off the coil reverses its voltage: the diode conducts and the current **circulates** in the L-R-D loop, decaying with $\\tau = L/R$. The transistor only sees $V_s + 0.7\\,\\text{V}$.\n\n[Example : a $12\\,\\text{V}$, $240\\,\\Omega$, $100\\,\\text{mH}$ relay: $\\tau \\approx 0.42\\,\\text{ms}$, and the transistor only sees $12.7\\,\\text{V}$.]\n\n[Key point : reverse diode across the coil, cathode to $+V$.]",
      },
      {
        fr: "### Relâchement plus rapide : diode + Zener\nLa diode seule ralentit la retombée du relais (le courant décroît lentement). En ajoutant une **Zener** en série (ex. $24\\,\\text{V}$), la tension de blocage monte à $V_s + V_Z$ : le courant s’éteint bien plus vite, tout en restant sous la tension d’avalanche.\n\n[Exemple : avec une Zener de $24\\,\\text{V}$ sur $12\\,\\text{V}$, le transistor voit environ $36{,}7\\,\\text{V}$, sous les $45\\,\\text{V}$ d’un BC547.]\n\n[À retenir : diode seule = protection simple ; diode + Zener = protection et retombée rapide.]",
        ar: "### تحرّر أسرع: دايود + زينر\nالدايود وحده يبطّئ تحرّر المرحّل (يتناقص التيار ببطء). وبإضافة **زينر** على التوالي (مثلاً $24\\,\\text{V}$) يرتفع جهد الحدّ إلى $V_s + V_Z$: فينطفئ التيار أسرع بكثير مع البقاء دون جهد الانهيار.\n\n[مثال : مع زينر $24\\,\\text{V}$ على $12\\,\\text{V}$ يرى الترانزستور نحو $36{,}7\\,\\text{V}$، تحت $45\\,\\text{V}$ لـ BC547.]\n\n[للتذكّر : دايود وحده = حماية بسيطة؛ دايود + زينر = حماية وتحرير سريع.]",
        en: "### Faster release: diode + Zener\nThe diode alone slows the relay drop-out (the current decays slowly). Adding a **Zener** in series (e.g. $24\\,\\text{V}$) raises the clamp to $V_s + V_Z$: the current dies much faster while staying below the avalanche voltage.\n\n[Example : with a $24\\,\\text{V}$ Zener on $12\\,\\text{V}$, the transistor sees about $36.7\\,\\text{V}$, below a BC547’s $45\\,\\text{V}$.]\n\n[Key point : diode alone = simple protection; diode + Zener = protection and fast release.]",
      },
    ],
    formula: '$W = \\tfrac12 L I_0^2 \\quad \\cdot \\quad u_L = L\\dfrac{di}{dt} \\quad \\cdot \\quad v_{CE,max} = V_s + V_F \\quad \\cdot \\quad \\tau = L/R$',
    formulaVars: [
      { symbol: '$L$', meaning: { fr: 'Inductance de la bobine du relais', ar: 'محاثة وشيعة المرحّل', en: 'Relay coil inductance' }, unit: '$\\text{H}$' },
      { symbol: '$I_0$', meaning: { fr: 'Courant établi avant la coupure', ar: 'التيار المستقرّ قبل القطع', en: 'Steady current before turn-off' }, unit: '$\\text{A}$' },
      { symbol: '$\\tau$', meaning: { fr: 'Constante de temps L/R', ar: 'ثابت الزمن L/R', en: 'Time constant L/R' }, unit: '$\\text{s}$' },
    ],
    examples: [
      {
        id: 'no-diode',
        pageRef: 'Ex. 8.1',
        title: { fr: 'Relais 12 V sans diode', ar: 'مرحّل 12 V بدون دايود', en: '12 V Relay Without a Diode' },
        summary: {
          fr: 'Bobine $240\\,\\Omega$ / $0{,}5\\,\\text{H}$ ($50\\,\\text{mA}$). Sans protection, la tension théorique dépasserait $2\\,\\text{kV}$ : le BC337 part en avalanche à $\\approx 60\\,\\text{V}$ à chaque coupure.',
          ar: 'وشيعة $240\\,\\Omega$ / $0.5\\,\\text{H}$ ($50\\,\\text{mA}$). بدون حماية يتجاوز الجهد النظري $2\\,\\text{kV}$: فينهار BC337 عند $\\approx 60\\,\\text{V}$ عند كل قطع.',
          en: '$240\\,\\Omega$ / $0.5\\,\\text{H}$ coil ($50\\,\\text{mA}$). Unprotected, the theoretical voltage would exceed $2\\,\\text{kV}$: the BC337 avalanches at $\\approx 60\\,\\text{V}$ at every turn-off.',
        },
        howItWorks: {
          fr: '1. **Courant établi** : $12/240 = 50\\,\\text{mA}$.\n2. **Énergie stockée** : $\\tfrac12 \\times 0{,}5 \\times 0{,}05^2 = 0{,}625\\,\\text{mJ}$.\n3. **À la coupure** : avec $\\approx 150\\,\\text{pF}$ de capacité parasite, $v \\approx I_0\\sqrt{L/C} \\approx 2{,}9\\,\\text{kV}$ en théorie.\n4. **En réalité** le transistor claque vers $60\\,\\text{V}$ et dissipe les $0{,}625\\,\\text{mJ}$ : à $10$ commutations par seconde, il finit par mourir.',
          ar: '1. **التيار المستقرّ**: $12/240 = 50\\,\\text{mA}$.\n2. **الطاقة المخزّنة**: $\\tfrac12 \\times 0.5 \\times 0.05^2 = 0.625\\,\\text{mJ}$.\n3. **عند القطع**: مع $\\approx 150\\,\\text{pF}$ سعة طفيلية يكون $v \\approx I_0\\sqrt{L/C} \\approx 2.9\\,\\text{kV}$ نظرياً.\n4. **في الواقع** ينهار الترانزستور قرب $60\\,\\text{V}$ ويبدّد $0.625\\,\\text{mJ}$: بـ $10$ تبديلات في الثانية يموت في النهاية.',
          en: '1. **Steady current**: $12/240 = 50\\,\\text{mA}$.\n2. **Stored energy**: $\\tfrac12 \\times 0.5 \\times 0.05^2 = 0.625\\,\\text{mJ}$.\n3. **At turn-off**: with $\\approx 150\\,\\text{pF}$ of stray capacitance, $v \\approx I_0\\sqrt{L/C} \\approx 2.9\\,\\text{kV}$ in theory.\n4. **In reality** the transistor breaks down near $60\\,\\text{V}$ and dissipates the $0.625\\,\\text{mJ}$: at $10$ switchings per second it eventually dies.',
        },
        components: ['V_s = 12 V', 'Relais 240 Ω / 0,5 H', 'BC337', 'R_B = 1 kΩ'],
      },
      {
        id: 'with-diode',
        pageRef: 'Ex. 8.2',
        title: { fr: 'Avec 1N4148 de roue libre', ar: 'مع 1N4148 للعجلة الحرّة', en: 'With a 1N4148 Freewheel Diode' },
        summary: {
          fr: 'La même bobine avec une 1N4148 en antiparallèle : $v_{CE}$ est limitée à $\\approx 12{,}8\\,\\text{V}$, le courant décroît en $\\approx 5\\tau \\approx 10\\,\\text{ms}$. Essayez aussi « diode + Zener ».',
          ar: 'الوشيعة نفسها مع 1N4148 معاكس التوازي: يُحدّ $v_{CE}$ عند $\\approx 12.8\\,\\text{V}$ ويتناقص التيار خلال $\\approx 5\\tau \\approx 10\\,\\text{ms}$. جرّب أيضاً « دايود + زينر ».',
          en: 'The same coil with a 1N4148 across it: $v_{CE}$ is limited to $\\approx 12.8\\,\\text{V}$, the current decays in $\\approx 5\\tau \\approx 10\\,\\text{ms}$. Also try “diode + Zener”.',
        },
        howItWorks: {
          fr: '- En marche, la diode est polarisée en inverse ($12\\,\\text{V}$) : elle ne fait rien.\n- À la coupure, la bobine fait monter le collecteur au-dessus de $+12\\,\\text{V}$ : dès $+12{,}8\\,\\text{V}$, la diode conduit.\n- Le courant de $50\\,\\text{mA}$ tourne dans la boucle et décroît avec $\\tau = 0{,}5/240 \\approx 2{,}1\\,\\text{ms}$.\n- L’énergie est dissipée dans la **résistance de la bobine**, pas dans le transistor.\n\nUne 1N4148 suffit : elle ne voit que le courant de la bobine, pendant quelques millisecondes.',
          ar: '- أثناء التشغيل يكون الدايود منحازاً عكسياً ($12\\,\\text{V}$): لا يفعل شيئاً.\n- عند القطع ترفع الوشيعة المجمّع فوق $+12\\,\\text{V}$: وابتداء من $+12.8\\,\\text{V}$ يمرّر الدايود.\n- يدور تيار $50\\,\\text{mA}$ في العروة ويتناقص بـ $\\tau = 0.5/240 \\approx 2.1\\,\\text{ms}$.\n- تتبدّد الطاقة في **مقاومة الوشيعة** لا في الترانزستور.\n\nيكفي 1N4148: لا يرى إلا تيار الوشيعة لبضع ميلي ثوانٍ.',
          en: '- While on, the diode is reverse biased ($12\\,\\text{V}$): it does nothing.\n- At turn-off the coil drives the collector above $+12\\,\\text{V}$: from $+12.8\\,\\text{V}$ the diode conducts.\n- The $50\\,\\text{mA}$ current circulates in the loop and decays with $\\tau = 0.5/240 \\approx 2.1\\,\\text{ms}$.\n- The energy is dissipated in the **coil resistance**, not in the transistor.\n\nA 1N4148 is enough: it only carries the coil current for a few milliseconds.',
        },
        components: ['V_s = 12 V', 'Relais 240 Ω / 0,5 H', 'BC337', '1N4148'],
      },
    ],
    prediction: {
      question: {
        fr: 'On monte la diode de roue libre **à l’envers** (anode au $+12\\,\\text{V}$). Que se passe-t-il à la mise en marche ?',
        ar: 'نركّب دايود العجلة الحرّة **بالمقلوب** (المصعد على $+12\\,\\text{V}$). ماذا يحدث عند التشغيل؟',
        en: 'The freewheel diode is fitted **backwards** (anode to $+12\\,\\text{V}$). What happens at switch-on?',
      },
      options: [
        { fr: 'Rien de spécial, elle protège toujours', ar: 'لا شيء خاص، يبقى يحمي', en: 'Nothing special, it still protects' },
        { fr: 'Elle court-circuite l’alimentation via le transistor : diode et transistor grillent', ar: 'يقصر التغذية عبر الترانزستور: يحترق الدايود والترانزستور', en: 'It shorts the supply through the transistor: diode and transistor burn' },
        { fr: 'Le relais colle plus vite', ar: 'يلتصق المرحّل أسرع', en: 'The relay pulls in faster' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : court-circuit.** Montée à l’envers, la diode est **passante** dès que le transistor conduit : elle relie directement $+12\\,\\text{V}$ au collecteur en court-circuitant la bobine. Seuls le gain du transistor et la résistance des pistes limitent le courant : quelque chose grille.',
        ar: '**الجواب: قصر.** حين يُركّب بالمقلوب يكون الدايود **مارّاً** حالما يوصل الترانزستور: فيصل $+12\\,\\text{V}$ مباشرة بالمجمّع قاصراً الوشيعة. ولا يحدّ التيار إلا ربح الترانزستور ومقاومة المسارات: فيحترق شيء ما.',
        en: '**Answer: a short circuit.** Fitted backwards, the diode is **forward biased** as soon as the transistor conducts: it ties $+12\\,\\text{V}$ straight to the collector, shorting the coil. Only the transistor gain and track resistance limit the current: something burns.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** À l’oscilloscope (sonde ×10 !), comparez le collecteur avec et sans diode. Sans diode on voit une pointe écrêtée par l’avalanche ; avec la diode, un simple palier à $12{,}8\\,\\text{V}$. Faites aussi entendre le « clac » plus tardif du relais protégé.',
      ar: '**نصيحة تربوية.** على راسم الإشارات (مجسّ ×10!) قارن المجمّع مع الدايود وبدونه. بدونه نرى ذروة يقصّها الانهيار؛ ومعه مجرّد درجة عند $12.8\\,\\text{V}$. واجعلهم يسمعون أيضاً « طقّة » المرحّل المحمي المتأخرة.',
      en: '**Teaching tip.** On the oscilloscope (×10 probe!), compare the collector with and without the diode. Without it you see a spike clipped by avalanche; with it, a simple plateau at $12.8\\,\\text{V}$. Also let students hear the later “click” of the protected relay.',
    },
  },

  // ------------------------------------------------------------------ 9
  {
    id: 9,
    slug: 'diode-schottky',
    pageRef: 'Ch. 9 · Schottky',
    title: { fr: "Diode Schottky : seuil bas, commutation rapide, fuite à chaud", ar: "دايود شوتكي: عتبة منخفضة وتبديل سريع وتسرّب عند الحرارة", en: "The Schottky Diode: Low Drop, Fast Switching, Leaky When Hot" },
    subtitle: {
      fr: "Une diode **Schottky** remplace la jonction PN par un contact **métal–semi-conducteur** : elle perd environ deux fois moins de tension ($\\approx 0{,}45\\,\\text{V}$ contre $\\approx 0{,}9\\,\\text{V}$ à $1\\,\\text{A}$) et commute sans charge stockée. Le prix à payer : une **fuite** qui grimpe avec la température et une tension inverse limitée.",
      ar: "تستبدل دايود **شوتكي** الوصلة PN بتماس **معدن–شبه موصل**: فيفقد نحو نصف الجهد ($\\approx 0.45\\,\\text{V}$ مقابل $\\approx 0.9\\,\\text{V}$ عند $1\\,\\text{A}$) ويبدّل دون شحنة مخزّنة. والثمن: **تسرّب** يرتفع مع الحرارة وجهد عكسي محدود.",
      en: "A **Schottky** diode swaps the PN junction for a **metal–semiconductor** contact: it drops about half the voltage ($\\approx 0.45\\,\\text{V}$ vs $\\approx 0.9\\,\\text{V}$ at $1\\,\\text{A}$) and switches with no stored charge. The price: a **leakage** that climbs with temperature and a limited reverse voltage.",
    },
    analogyTitle: { fr: "Le clapet léger", ar: "الصمام الخفيف", en: "The Light Valve" },
    analogyText: {
      fr: "Reprenons notre clapet anti-retour.\n\n- Une diode au silicium est un clapet à **ressort raide** : il faut pousser fort pour l’ouvrir (le seuil) et il traîne un peu à se refermer.\n- Une **Schottky** est un clapet **ultra-léger** : il s’ouvre à la moindre poussée et se referme sur-le-champ.\n\nMais il ferme moins hermétiquement : **ça goutte**, d’autant plus que l’eau est chaude, et sa charnière fragile ne résiste pas à une forte pression à l’envers.",
      ar: "لنعد إلى صمام عدم الرجوع.\n\n- دايود السيليسيوم صمام ذو **نابض قاسٍ**: يلزم دفع قوي لفتحه (العتبة) ويتأخر قليلاً في الإغلاق.\n- أمّا **شوتكي** فصمام **خفيف جداً**: ينفتح لأقل دفعة وينغلق فوراً.\n\nلكنه أقل إحكاماً: **يتسرّب** الماء منه، وأكثر كلما سخن، ولا يتحمّل مفصله الهشّ ضغطاً عكسياً كبيراً.",
      en: "Back to our check valve.\n\n- A silicon diode is a **stiff-spring** valve: you push hard to open it (the threshold) and it is a little slow to close.\n- A **Schottky** is an **ultra-light** valve: it opens at the slightest push and shuts at once.\n\nBut it seals less tightly: it **drips**, more so as the water gets hot, and its frail hinge cannot take much pressure the wrong way.",
    },
    theory: [
      {
        fr: "### Pourquoi si rapide et si économe ?\nDans une jonction PN, conduire revient à **stocker des charges** près de la jonction : au blocage il faut les évacuer, ce qui fait circuler un courant inverse pendant le **temps de recouvrement** (de l’ordre de la microseconde pour une diode de redressement standard). Dans une Schottky, seuls des électrons **majoritaires** traversent la barrière métal/silicium : presque aucune charge stockée, donc presque aucun recouvrement, et un seuil bas de $0{,}3$ à $0{,}5\\,\\text{V}$.\n\n[Exemple : dans un chargeur USB qui découpe à plusieurs dizaines de $\\text{kHz}$, la diode de sortie est une Schottky : une 1N4007, trop lente, laisserait passer un courant inverse à chaque cycle et chaufferait.]\n\n[À retenir : Schottky = porteurs majoritaires seulement : pas de charge stockée, donc pas de temps de recouvrement.]",
        ar: "### لماذا هي سريعة واقتصادية؟\nفي الوصلة PN يعني التوصيل **تخزين شحنات** قرب الوصلة: وعند الحجب يجب تفريغها، فيسري تيار عكسي خلال **زمن الاسترداد** (من رتبة الميكروثانية لدايود تقويم عادي). أمّا في شوتكي فلا يعبر حاجز المعدن/السيليسيوم إلا إلكترونات **أغلبية**: فلا تكاد توجد شحنة مخزّنة، ولا استرداد تقريباً، وعتبة منخفضة من $0.3$ إلى $0.5\\,\\text{V}$.\n\n[مثال : في شاحن USB يقطّع بعشرات $\\text{kHz}$ يكون دايود الخرج من نوع شوتكي: أمّا 1N4007 فبطيء جداً، يمرّر تياراً عكسياً في كل دورة ويسخن.]\n\n[للتذكّر : شوتكي = حاملات أغلبية فقط: لا شحنة مخزّنة، إذن لا زمن استرداد.]",
        en: "### Why so fast and so frugal?\nIn a PN junction, conducting means **storing charge** near the junction: at turn-off it must be swept out, so a reverse current flows during the **recovery time** (around a microsecond for a standard rectifier diode). In a Schottky only **majority** electrons cross the metal/silicon barrier: almost no stored charge, hence almost no recovery, and a low threshold of $0.3$ to $0.5\\,\\text{V}$.\n\n[Example : in a USB charger switching at tens of $\\text{kHz}$, the output diode is a Schottky: a 1N4007, too slow, would pass reverse current every cycle and run hot.]\n\n[Key point : Schottky = majority carriers only: no stored charge, so no recovery time.]",
      },
      {
        fr: "### Le bilan : $P_D \\approx V_F \\cdot I$\nLa diode dissipe en chaleur ce qu’elle « prélève » : $P_D \\approx V_F \\cdot I$. À $\\approx 1\\,\\text{A}$ ($5\\,\\text{V}$ sur $4{,}7\\,\\Omega$), la 1N5819 perd $\\approx 0{,}45\\,\\text{V}$ soit $\\approx 0{,}43\\,\\text{W}$ ; la 1N4007 perd $\\approx 0{,}92\\,\\text{V}$ soit $\\approx 0{,}80\\,\\text{W}$. Dans un pont de Graetz le courant traverse **deux** diodes : on perd $2\\,V_F$, ce qui compte énormément quand la tension de sortie est faible.\n\n[Exemple : même pont, même charge de $22\\,\\Omega$, même condensateur de $1000\\,\\mu\\text{F}$ sur un secondaire de $6\\,\\text{V}$ crête : $\\approx 4{,}4\\,\\text{V}$ en sortie avec des 1N5819, seulement $\\approx 3{,}5\\,\\text{V}$ avec des 1N4007.]\n\n[À retenir : plus la tension de sortie est basse, plus chaque dixième de volt perdu pèse sur le rendement.]",
        ar: "### الحصيلة: $P_D \\approx V_F \\cdot I$\nيبدّد الدايود حرارةً ما « يقتطعه »: $P_D \\approx V_F \\cdot I$. عند $\\approx 1\\,\\text{A}$ ($5\\,\\text{V}$ على $4.7\\,\\Omega$) يفقد 1N5819 نحو $0.45\\,\\text{V}$ أي $\\approx 0.43\\,\\text{W}$؛ ويفقد 1N4007 نحو $0.92\\,\\text{V}$ أي $\\approx 0.80\\,\\text{W}$. وفي قنطرة Graetz يعبر التيار **دايودين**: فيضيع $2\\,V_F$، وهذا مهمّ جداً حين يكون جهد الخرج منخفضاً.\n\n[مثال : القنطرة نفسها والحمل $22\\,\\Omega$ والمكثّف $1000\\,\\mu\\text{F}$ على ثانوي ذروته $6\\,\\text{V}$: $\\approx 4.4\\,\\text{V}$ عند الخرج مع 1N5819، و$\\approx 3.5\\,\\text{V}$ فقط مع 1N4007.]\n\n[للتذكّر : كلما انخفض جهد الخرج ثقل على المردود كل عُشر فولت يضيع.]",
        en: "### The balance sheet: $P_D \\approx V_F \\cdot I$\nThe diode turns what it “takes” into heat: $P_D \\approx V_F \\cdot I$. At $\\approx 1\\,\\text{A}$ ($5\\,\\text{V}$ across $4.7\\,\\Omega$), the 1N5819 drops $\\approx 0.45\\,\\text{V}$, i.e. $\\approx 0.43\\,\\text{W}$; the 1N4007 drops $\\approx 0.92\\,\\text{V}$, i.e. $\\approx 0.80\\,\\text{W}$. In a bridge the current crosses **two** diodes: you lose $2\\,V_F$, which matters a lot when the output voltage is low.\n\n[Example : same bridge, same $22\\,\\Omega$ load, same $1000\\,\\mu\\text{F}$ capacitor on a $6\\,\\text{V}$-peak secondary: $\\approx 4.4\\,\\text{V}$ out with 1N5819s, only $\\approx 3.5\\,\\text{V}$ with 1N4007s.]\n\n[Key point : the lower the output voltage, the more every tenth of a volt lost weighs on efficiency.]",
      },
      {
        fr: "### Le prix à payer : fuite et tension inverse\nLa barrière étant basse, le courant inverse est bien plus fort qu’avec une jonction PN et il **double environ tous les $10\\,\\text{K}$** (ordre de grandeur). Le simulateur prend $10\\,\\mu\\text{A}$ à $25\\,\\text{°C}$ pour la 1N5819 (la fiche tolère jusqu’à $\\approx 1\\,\\text{mA}$). En inverse la diode dissipe $V_R \\cdot I_R$, ce qui la réchauffe… donc augmente encore la fuite : c’est la porte ouverte à l’**emballement thermique**. Côté tension, $V_{RRM}$ reste modeste : $40\\,\\text{V}$ pour la 1N5819 ; au-delà d’une centaine de volts on choisit des diodes rapides au silicium ou des Schottky au carbure de silicium (SiC).\n\n[Exemple : à $-30\\,\\text{V}$ sur $1\\,\\text{k}\\Omega$, le simulateur donne $\\approx 0{,}3\\,\\text{mW}$ de puissance de fuite à $25\\,\\text{°C}$ mais $\\approx 51\\,\\text{mW}$ à $100\\,\\text{°C}$.]\n\n[À retenir : on gagne en $V_F$ et en vitesse, on perd en fuite à chaud et en tension inverse admissible.]",
        ar: "### الثمن: التسرّب والجهد العكسي\nبما أن الحاجز منخفض فالتيار العكسي أقوى بكثير منه في وصلة PN، و**يتضاعف نحو كل $10\\,\\text{K}$** (رتبة قدر). يعتمد المحاكي $10\\,\\mu\\text{A}$ عند $25\\,\\text{°C}$ لـ 1N5819 (وتسمح الوثيقة بحتى $\\approx 1\\,\\text{mA}$). وفي الاتجاه العكسي يبدّد الدايود $V_R \\cdot I_R$ فيسخن… فيزداد التسرّب أكثر: وهذا باب **الانفلات الحراري**. أمّا الجهد فيبقى $V_{RRM}$ متواضعاً: $40\\,\\text{V}$ لـ 1N5819؛ وفوق مئة فولت تقريباً نختار دايودات سريعة من السيليسيوم أو شوتكي من كربيد السيليسيوم (SiC).\n\n[مثال : عند $-30\\,\\text{V}$ على $1\\,\\text{k}\\Omega$ يعطي المحاكي قدرة تسرّب $\\approx 0.3\\,\\text{mW}$ عند $25\\,\\text{°C}$ لكن $\\approx 51\\,\\text{mW}$ عند $100\\,\\text{°C}$.]\n\n[للتذكّر : نربح في $V_F$ وفي السرعة، ونخسر في التسرّب الساخن وفي الجهد العكسي المسموح.]",
        en: "### The price: leakage and reverse voltage\nWith such a low barrier, the reverse current is far larger than in a PN junction and it **roughly doubles every $10\\,\\text{K}$** (rule of thumb). The simulator uses $10\\,\\mu\\text{A}$ at $25\\,\\text{°C}$ for the 1N5819 (the datasheet allows up to $\\approx 1\\,\\text{mA}$). In reverse the diode dissipates $V_R \\cdot I_R$, which warms it… and raises the leakage further: that is the road to **thermal runaway**. As for voltage, $V_{RRM}$ stays modest: $40\\,\\text{V}$ for the 1N5819; beyond about a hundred volts you pick fast silicon diodes or silicon-carbide (SiC) Schottkys.\n\n[Example : at $-30\\,\\text{V}$ across $1\\,\\text{k}\\Omega$, the simulator gives $\\approx 0.3\\,\\text{mW}$ of leakage power at $25\\,\\text{°C}$ but $\\approx 51\\,\\text{mW}$ at $100\\,\\text{°C}$.]\n\n[Key point : you gain on $V_F$ and speed, you lose on hot leakage and permissible reverse voltage.]",
      },
      {
        fr: "### Quand choisir une Schottky ?\n**Oui** : redresseur de sortie d’une alimentation à découpage ($3{,}3$ à $12\\,\\text{V}$), chargeur USB, diode anti-inversion de batterie, « OU » de deux sources, diode de roue libre d’un convertisseur abaisseur, détecteur haute fréquence.\n\n**Non** : redressement direct du secteur ($230\\,\\text{V}$, soit $\\approx 325\\,\\text{V}$ crête), fonctionnement très chaud sans refroidissement, circuits où une fuite de quelques $\\mu\\text{A}$ fausse la mesure.\n\n[Exemple : un chargeur de téléphone de $5\\,\\text{V}$ : pont à diodes silicium côté secteur, Schottky côté $5\\,\\text{V}$.]\n\n[À retenir : basse tension, haute fréquence, fort courant → Schottky ; haute tension ou fuite critique → silicium.]",
        ar: "### متى نختار شوتكي؟\n**نعم**: مقوّم خرج مصدر تغذية بالتقطيع ($3.3$ إلى $12\\,\\text{V}$)، شاحن USB، دايود منع عكس قطبية البطارية، « OR » بين مصدرين، دايود العجلة الحرّة في محوّل خافض، كاشف عالي التردد.\n\n**لا**: التقويم المباشر للشبكة ($230\\,\\text{V}$ أي $\\approx 325\\,\\text{V}$ ذروة)، التشغيل الساخن جداً دون تبريد، الدارات التي يفسد فيها تسرّب بضعة $\\mu\\text{A}$ القياس.\n\n[مثال : شاحن هاتف $5\\,\\text{V}$: قنطرة دايودات سيليسيوم من جهة الشبكة، وشوتكي من جهة $5\\,\\text{V}$.]\n\n[للتذكّر : جهد منخفض وتردد عالٍ وتيار كبير ← شوتكي؛ جهد عالٍ أو تسرّب حرج ← سيليسيوم.]",
        en: "### When to pick a Schottky?\n**Yes**: output rectifier of a switch-mode supply ($3.3$ to $12\\,\\text{V}$), USB charger, battery reverse-polarity diode, “OR-ing” of two sources, freewheel diode of a buck converter, high-frequency detector.\n\n**No**: direct mains rectification ($230\\,\\text{V}$, i.e. $\\approx 325\\,\\text{V}$ peak), very hot operation without cooling, circuits where a few $\\mu\\text{A}$ of leakage spoils the measurement.\n\n[Example : a $5\\,\\text{V}$ phone charger: silicon diode bridge on the mains side, Schottky on the $5\\,\\text{V}$ side.]\n\n[Key point : low voltage, high frequency, high current → Schottky; high voltage or critical leakage → silicon.]",
      },
    ],
    formula: "$P_D \\approx V_F \\cdot I \\quad \\cdot \\quad P_{pont} \\approx 2\\,V_F \\cdot I \\quad \\cdot \\quad I_R(T) \\approx I_R(25\\,\\text{°C}) \\cdot 2^{(T-25)/10}$",
    formulaVars: [
      { symbol: "$V_F$", meaning: { fr: "Tension directe de la diode", ar: "الجهد المباشر للدايود", en: "Diode forward voltage" }, unit: "$\\text{V}$" },
      { symbol: "$I$", meaning: { fr: "Courant moyen dans la diode", ar: "التيار المتوسط في الدايود", en: "Average diode current" }, unit: "$\\text{A}$" },
      { symbol: "$I_R(T)$", meaning: { fr: "Courant de fuite inverse à la température $T$", ar: "تيار التسرّب العكسي عند الحرارة $T$", en: "Reverse leakage current at temperature $T$" }, unit: "$\\text{A}$" },
    ],
    examples: [
      {
        id: "drop-vs-silicon",
        pageRef: "Ex. 9.1",
        title: { fr: "Schottky contre silicium à 1 A", ar: "شوتكي مقابل سيليسيوم عند 1 A", en: "Schottky vs Silicon at 1 A" },
        summary: {
          fr: "Sur $5\\,\\text{V}$ et $4{,}7\\,\\Omega$ (environ $1\\,\\text{A}$), la 1N5819 perd $\\approx 0{,}45\\,\\text{V}$ et dissipe $\\approx 0{,}43\\,\\text{W}$ ; la 1N4007 perd $\\approx 0{,}92\\,\\text{V}$ et dissipe $\\approx 0{,}80\\,\\text{W}$. Changez de diode pour comparer.",
          ar: "على $5\\,\\text{V}$ و$4.7\\,\\Omega$ (نحو $1\\,\\text{A}$) يفقد 1N5819 نحو $0.45\\,\\text{V}$ ويبدّد $\\approx 0.43\\,\\text{W}$؛ ويفقد 1N4007 نحو $0.92\\,\\text{V}$ ويبدّد $\\approx 0.80\\,\\text{W}$. بدّل الدايود للمقارنة.",
          en: "On $5\\,\\text{V}$ and $4.7\\,\\Omega$ (about $1\\,\\text{A}$), the 1N5819 drops $\\approx 0.45\\,\\text{V}$ and dissipates $\\approx 0.43\\,\\text{W}$; the 1N4007 drops $\\approx 0.92\\,\\text{V}$ and dissipates $\\approx 0.80\\,\\text{W}$. Change the diode to compare.",
        },
        howItWorks: {
          fr: "1. **Schottky 1N5819** : $V_F \\approx 0{,}45\\,\\text{V}$ → $I = (5 - 0{,}45)/4{,}7 \\approx 0{,}97\\,\\text{A}$, $P_D \\approx 0{,}43\\,\\text{W}$.\n2. **Silicium 1N4007** : $V_F \\approx 0{,}92\\,\\text{V}$ → $I \\approx 0{,}87\\,\\text{A}$, $P_D \\approx 0{,}80\\,\\text{W}$ : presque le double de chaleur.\n3. La 1N4148 ($200\\,\\text{mA}$ max) n’est pas faite pour ce courant : le simulateur signale la surintensité.\n\nLe graphe « Comparer les familles » superpose les trois courbes : à courant égal, la Schottky est la plus à gauche.",
          ar: "1. **شوتكي 1N5819**: $V_F \\approx 0.45\\,\\text{V}$ ← $I = (5 - 0.45)/4.7 \\approx 0.97\\,\\text{A}$، $P_D \\approx 0.43\\,\\text{W}$.\n2. **سيليسيوم 1N4007**: $V_F \\approx 0.92\\,\\text{V}$ ← $I \\approx 0.87\\,\\text{A}$، $P_D \\approx 0.80\\,\\text{W}$: ضعف الحرارة تقريباً.\n3. دايود 1N4148 (حدّه $200\\,\\text{mA}$) لا يصلح لهذا التيار: ينبّه المحاكي إلى التيار الزائد.\n\nيراكب منحنى « مقارنة العائلات » المنحنيات الثلاثة: عند التيار نفسه يكون شوتكي أقصى اليسار.",
          en: "1. **Schottky 1N5819**: $V_F \\approx 0.45\\,\\text{V}$ → $I = (5 - 0.45)/4.7 \\approx 0.97\\,\\text{A}$, $P_D \\approx 0.43\\,\\text{W}$.\n2. **Silicon 1N4007**: $V_F \\approx 0.92\\,\\text{V}$ → $I \\approx 0.87\\,\\text{A}$, $P_D \\approx 0.80\\,\\text{W}$: nearly twice the heat.\n3. The 1N4148 ($200\\,\\text{mA}$ max) is not built for this current: the simulator flags the over-current.\n\nThe “Compare families” plot overlays the three curves: at equal current, the Schottky sits furthest left.",
        },
        components: ["E = 5 V", "R = 4,7 Ω", "1N5819 / 1N4007 / 1N4148"],
      },
      {
        id: "rectifier-lowv",
        pageRef: "Ex. 9.2",
        title: { fr: "Pont de Graetz sur 6 V crête : Schottky ou silicium ?", ar: "قنطرة Graetz على ذروة 6 V: شوتكي أم سيليسيوم؟", en: "Bridge on 6 V Peak: Schottky or Silicon?" },
        summary: {
          fr: "Pont, charge $22\\,\\Omega$, $1000\\,\\mu\\text{F}$, secondaire $6\\,\\text{V}$ crête : avec des 1N5819 la sortie moyenne vaut $\\approx 4{,}4\\,\\text{V}$ ($\\approx 199\\,\\text{mA}$) ; avec des 1N4007, $\\approx 3{,}5\\,\\text{V}$ ($\\approx 160\\,\\text{mA}$).",
          ar: "قنطرة وحمل $22\\,\\Omega$ و$1000\\,\\mu\\text{F}$ وثانوي ذروته $6\\,\\text{V}$: مع 1N5819 يبلغ متوسط الخرج $\\approx 4.4\\,\\text{V}$ ($\\approx 199\\,\\text{mA}$)؛ ومع 1N4007 نحو $3.5\\,\\text{V}$ ($\\approx 160\\,\\text{mA}$).",
          en: "Bridge, $22\\,\\Omega$ load, $1000\\,\\mu\\text{F}$, $6\\,\\text{V}$-peak secondary: with 1N5819s the average output is $\\approx 4.4\\,\\text{V}$ ($\\approx 199\\,\\text{mA}$); with 1N4007s, $\\approx 3.5\\,\\text{V}$ ($\\approx 160\\,\\text{mA}$).",
        },
        howItWorks: {
          fr: "- Le courant traverse **deux** diodes en série : on perd $2\\,V_F$ à chaque alternance.\n- Avec des Schottky (environ $0{,}4\\,\\text{V}$ chacune) il reste environ $5\\,\\text{V}$ en crête ; avec des 1N4007 (environ $0{,}9\\,\\text{V}$), environ $4\\,\\text{V}$.\n- Le condensateur lisse : la moyenne vaut $\\approx 4{,}4\\,\\text{V}$ contre $\\approx 3{,}5\\,\\text{V}$, soit $\\approx 0{,}85\\,\\text{V}$ de gagnés.\n- Le courant de crête dans une diode ($\\approx 0{,}9\\,\\text{A}$) reste sous les $1\\,\\text{A}$ de la 1N5819.\n\nChangez le type de diode dans le banc pour voir l’écart apparaître.",
          ar: "- يعبر التيار **دايودين** على التوالي: فيضيع $2\\,V_F$ في كل نصف دورة.\n- مع شوتكي (نحو $0.4\\,\\text{V}$ لكل دايود) يبقى نحو $5\\,\\text{V}$ عند الذروة؛ ومع 1N4007 (نحو $0.9\\,\\text{V}$) نحو $4\\,\\text{V}$.\n- يُنعّم المكثّف: المتوسط $\\approx 4.4\\,\\text{V}$ مقابل $\\approx 3.5\\,\\text{V}$، أي ربح $\\approx 0.85\\,\\text{V}$.\n- تيار الذروة في الدايود ($\\approx 0.9\\,\\text{A}$) يبقى دون $1\\,\\text{A}$ حدّ 1N5819.\n\nغيّر نوع الدايود في المنصّة لترى الفرق.",
          en: "- The current crosses **two** diodes in series: you lose $2\\,V_F$ on every half-cycle.\n- With Schottkys (about $0.4\\,\\text{V}$ each) about $5\\,\\text{V}$ remains at the peak; with 1N4007s (about $0.9\\,\\text{V}$), about $4\\,\\text{V}$.\n- The capacitor smooths it: the average is $\\approx 4.4\\,\\text{V}$ vs $\\approx 3.5\\,\\text{V}$, a gain of $\\approx 0.85\\,\\text{V}$.\n- The peak diode current ($\\approx 0.9\\,\\text{A}$) stays under the 1N5819’s $1\\,\\text{A}$.\n\nChange the diode type on the bench to see the gap appear.",
        },
        components: ["Secondaire 6 V crête", "4 × 1N5819 / 1N4007", "C = 1000 µF", "Charge 22 Ω"],
      },
      {
        id: "hot-leakage",
        pageRef: "Ex. 9.3",
        title: { fr: "Fuite à chaud : −30 V à 100 °C", ar: "التسرّب الساخن: −30 V عند 100 °C", en: "Hot Leakage: −30 V at 100 °C" },
        summary: {
          fr: "La 1N5819 bloque $30\\,\\text{V}$ en inverse. À $25\\,\\text{°C}$ elle fuit $10\\,\\mu\\text{A}$ ; à $100\\,\\text{°C}$, $\\approx 1{,}8\\,\\text{mA}$ ($\\approx 181\\times$ plus) et dissipe $\\approx 51\\,\\text{mW}$. Montez à $125\\,\\text{°C}$ : $\\approx 10\\,\\text{mA}$ et $\\approx 0{,}2\\,\\text{W}$.",
          ar: "يحجب 1N5819 جهد $30\\,\\text{V}$ عكسياً. عند $25\\,\\text{°C}$ يتسرّب $10\\,\\mu\\text{A}$؛ وعند $100\\,\\text{°C}$ نحو $1.8\\,\\text{mA}$ (أكثر بـ $\\approx 181$ مرة) ويبدّد $\\approx 51\\,\\text{mW}$. ارفع إلى $125\\,\\text{°C}$: $\\approx 10\\,\\text{mA}$ و$\\approx 0.2\\,\\text{W}$.",
          en: "The 1N5819 blocks $30\\,\\text{V}$ in reverse. At $25\\,\\text{°C}$ it leaks $10\\,\\mu\\text{A}$; at $100\\,\\text{°C}$, $\\approx 1.8\\,\\text{mA}$ ($\\approx 181\\times$ more) and dissipates $\\approx 51\\,\\text{mW}$. Raise it to $125\\,\\text{°C}$: $\\approx 10\\,\\text{mA}$ and $\\approx 0.2\\,\\text{W}$.",
        },
        howItWorks: {
          fr: "1. **À $25\\,\\text{°C}$** : $I_R \\approx 10\\,\\mu\\text{A}$, $P \\approx 0{,}3\\,\\text{mW}$ : négligeable.\n2. **À $+75\\,\\text{K}$** : la fuite double environ tous les $10\\,\\text{K}$ : $2^{7{,}5} \\approx 181$ → $\\approx 1{,}8\\,\\text{mA}$.\n3. **Conséquence** : $P_R = V_{AK} \\cdot I_R \\approx 28{,}2 \\times 1{,}8\\,\\text{mA} \\approx 51\\,\\text{mW}$, de la chaleur en plus dans une diode déjà chaude.\n4. **Boucle** : plus chaud → plus de fuite → plus de chaleur : c’est l’emballement thermique qu’on évite en gardant de la marge sur $V_R$ et sur la température.\n\nRéglez la température pour suivre la fuite, puis comparez avec une 1N4007 ($\\approx 9\\,\\mu\\text{A}$ à $100\\,\\text{°C}$).",
          ar: "1. **عند $25\\,\\text{°C}$**: $I_R \\approx 10\\,\\mu\\text{A}$ و$P \\approx 0.3\\,\\text{mW}$: مهملة.\n2. **عند $+75\\,\\text{K}$**: يتضاعف التسرّب نحو كل $10\\,\\text{K}$: $2^{7.5} \\approx 181$ ← $\\approx 1.8\\,\\text{mA}$.\n3. **النتيجة**: $P_R = V_{AK} \\cdot I_R \\approx 28.2 \\times 1.8\\,\\text{mA} \\approx 51\\,\\text{mW}$، حرارة إضافية في دايود ساخن أصلاً.\n4. **الحلقة**: أسخن ← تسرّب أكبر ← حرارة أكثر: وهذا الانفلات الحراري الذي نتجنبه بترك هامش في $V_R$ وفي الحرارة.\n\nاضبط الحرارة لتتابع التسرّب، ثم قارن مع 1N4007 ($\\approx 9\\,\\mu\\text{A}$ عند $100\\,\\text{°C}$).",
          en: "1. **At $25\\,\\text{°C}$**: $I_R \\approx 10\\,\\mu\\text{A}$, $P \\approx 0.3\\,\\text{mW}$: negligible.\n2. **At $+75\\,\\text{K}$**: the leakage roughly doubles every $10\\,\\text{K}$: $2^{7.5} \\approx 181$ → $\\approx 1.8\\,\\text{mA}$.\n3. **Consequence**: $P_R = V_{AK} \\cdot I_R \\approx 28.2 \\times 1.8\\,\\text{mA} \\approx 51\\,\\text{mW}$, extra heat in an already hot diode.\n4. **Loop**: hotter → more leakage → more heat: this is the thermal runaway you avoid by keeping margin on $V_R$ and on temperature.\n\nSet the temperature to follow the leakage, then compare with a 1N4007 ($\\approx 9\\,\\mu\\text{A}$ at $100\\,\\text{°C}$).",
        },
        components: ["E = −30 V", "R = 1 kΩ", "1N5819", "T = 100 °C"],
      },
    ],
    prediction: {
      question: {
        fr: "On remplace les quatre 1N4007 d’un pont de Graetz par des 1N5819, sur un secondaire de $6\\,\\text{V}$ crête. Quel est le principal bénéfice ?",
        ar: "نستبدل دايودات 1N4007 الأربعة في قنطرة Graetz بـ 1N5819، على ثانوي ذروته $6\\,\\text{V}$. ما أهم فائدة؟",
        en: "The four 1N4007s of a bridge rectifier are replaced by 1N5819s, on a $6\\,\\text{V}$-peak secondary. What is the main benefit?",
      },
      options: [
        { fr: "Une tension de sortie plus haute d’environ $0{,}9\\,\\text{V}$ (deux seuils plus bas)", ar: "جهد خرج أعلى بنحو $0.9\\,\\text{V}$ (عتبتان أخفض)", en: "An output about $0.9\\,\\text{V}$ higher (two lower thresholds)" },
        { fr: "Une bien meilleure tenue en tension inverse", ar: "تحمّل أفضل بكثير للجهد العكسي", en: "A much better reverse-voltage rating" },
        { fr: "Moins de courant de fuite, surtout à chaud", ar: "تسرّب أقل، خاصة عند الحرارة", en: "Less leakage current, especially when hot" },
      ],
      correctIndex: 0,
      explanation: {
        fr: "**Réponse : un seuil plus bas, donc plus de tension en sortie.** Deux diodes en série perdent $2\\,V_F$ : environ $0{,}9\\,\\text{V}$ de moins avec des Schottky. Mais $V_{RRM}$ tombe à $40\\,\\text{V}$ (contre $1000\\,\\text{V}$) et la fuite est plus forte, surtout à chaud.",
        ar: "**الجواب: عتبة أخفض، إذن جهد خرج أعلى.** دايودان على التوالي يفقدان $2\\,V_F$: نحو $0.9\\,\\text{V}$ أقل مع شوتكي. لكن $V_{RRM}$ ينخفض إلى $40\\,\\text{V}$ (مقابل $1000\\,\\text{V}$) ويقوى التسرّب، خاصة عند الحرارة.",
        en: "**Answer: a lower threshold, so more output voltage.** Two diodes in series lose $2\\,V_F$: about $0.9\\,\\text{V}$ less with Schottkys. But $V_{RRM}$ falls to $40\\,\\text{V}$ (vs $1000\\,\\text{V}$) and the leakage is higher, especially when hot.",
      },
    },
    teacherNote: {
      fr: "**Conseil pédagogique.** Au multimètre en mode diode (courant d’environ $1\\,\\text{mA}$), une 1N4007 affiche $\\approx 0{,}55\\,\\text{V}$ et une Schottky $\\approx 0{,}2\\,\\text{V}$ : l’écart se voit en une seconde. Faites ensuite repérer sur la fiche $I_R$ à $25\\,\\text{°C}$ et à $100\\,\\text{°C}$ pour que les élèves voient le revers de la médaille.",
      ar: "**نصيحة تربوية.** بالمتعدّد في وضع الدايود (تيار نحو $1\\,\\text{mA}$) يعرض 1N4007 نحو $0.55\\,\\text{V}$ ويعرض شوتكي نحو $0.2\\,\\text{V}$: يظهر الفرق في ثانية. ثم اطلب إيجاد $I_R$ عند $25\\,\\text{°C}$ وعند $100\\,\\text{°C}$ في الوثيقة ليرى الطلاب الوجه الآخر للعملة.",
      en: "**Teaching tip.** With a multimeter in diode mode (about $1\\,\\text{mA}$), a 1N4007 reads $\\approx 0.55\\,\\text{V}$ and a Schottky $\\approx 0.2\\,\\text{V}$: the gap shows in a second. Then have students find $I_R$ at $25\\,\\text{°C}$ and at $100\\,\\text{°C}$ on the datasheet so they see the other side of the coin.",
    },
  },
];
