import { ChapterDef } from '../types';

export const ZENER_CHAPTERS: ChapterDef[] = [
  // ------------------------------------------------------------------ 1
  {
    id: 1,
    slug: 'zener-principle',
    pageRef: 'Ch. 1 · Principe',
    title: {
      fr: 'Principe de fonctionnement : une diode faite pour claquer',
      ar: 'مبدأ العمل: دايود مصمَّم ليَنهار',
      en: 'How It Works: a Diode Designed to Break Down',
    },
    subtitle: {
      fr: 'Une diode Zener est une diode **conçue pour conduire en inverse** dès que la tension atteint une valeur précise $V_Z$. Elle **fixe alors la tension** à ses bornes, sans être détruite, tant que le courant est limité.',
      ar: 'دايود زينر هو دايود **مصمَّم ليمرّر التيار في الاتجاه العكسي** حالما يبلغ الجهد قيمة دقيقة $V_Z$. عندها **يثبّت الجهد** بين طرفيه دون أن يتلف، ما دام التيار محدوداً.',
      en: 'A Zener diode is a diode **designed to conduct in reverse** as soon as the voltage reaches a precise value $V_Z$. It then **pins the voltage** across itself, without being destroyed, as long as the current is limited.',
    },
    analogyTitle: {
      fr: 'Le trop-plein d’un réservoir',
      ar: 'فتحة الفائض في الخزّان',
      en: 'The Overflow of a Tank',
    },
    analogyText: {
      fr: 'Un réservoir est rempli par un tuyau étroit (la résistance $R$). Sur sa paroi, un **déversoir** est placé à la hauteur $V_Z$.\n\n- Tant que l’eau est plus basse, rien ne s’écoule par le déversoir.\n- Dès qu’elle atteint le bord, **tout l’excédent déborde** : le niveau ne monte plus.\n- Si l’on ouvre davantage le robinet, il déborde plus, mais le niveau reste au même endroit.\n\nLe niveau est la tension, le débit qui déborde est le courant Zener $I_Z$.',
      ar: 'يُملأ خزّان عبر أنبوب ضيّق (المقاومة $R$). وعلى جداره **فتحة فائض** على الارتفاع $V_Z$.\n\n- ما دام الماء أدنى منها، لا يسيل شيء عبرها.\n- وحالما يبلغ حافّتها **يفيض كل الزائد**: فلا يرتفع المستوى بعد ذلك.\n- وإذا فتحنا الصنبور أكثر يزداد الفيض، لكن المستوى يبقى في مكانه.\n\nالمستوى هو الجهد، والتدفق الفائض هو تيار زينر $I_Z$.',
      en: 'A tank is filled through a narrow pipe (the resistor $R$). On its wall sits an **overflow weir** at height $V_Z$.\n\n- While the water is lower, nothing flows over the weir.\n- As soon as it reaches the edge, **all the excess spills over**: the level stops rising.\n- Open the tap further and more spills, but the level stays where it is.\n\nThe level is the voltage, the overflow is the Zener current $I_Z$.',
    },
    theory: [
      {
        fr: "### Une jonction PN très dopée\nComme une soupape de sécurité réglée à une pression précise : en dessous, rien ne passe ; au-delà, elle s’ouvre et maintient la pression.\n\nComme toute diode, la Zener possède une anode et une cathode (repérée par un anneau). Ses deux zones P et N sont **fortement dopées** : la zone de déplétion est très mince et le champ électrique y devient énorme. Résultat : la jonction **claque** en inverse à une tension basse et bien maîtrisée, de $2{,}4\\,\\text{V}$ à plus de $200\\,\\text{V}$ selon le modèle.\n\n[Exemple : une BZX55C5V1 claque à $5{,}1\\,\\text{V}$ en inverse ; dans l’autre sens, elle conduit à $0{,}7\\,\\text{V}$ comme une diode ordinaire.]\n\n[À retenir : Zener = une diode conçue pour travailler en inverse, à une tension précise.]",
        ar: "### وصلة PN شديدة التطعيم\nكصمام أمان مضبوط على ضغط محدّد: تحته لا يمرّ شيء؛ وفوقه ينفتح ويحافظ على الضغط.\n\nلزينر، مثل كل دايود، مصعد ومهبط (يُعلَّم بحلقة). منطقتاه P و N **شديدتا التطعيم**: فتكون منطقة الاستنزاف رقيقة جداً ويصبح الحقل الكهربائي فيها هائلاً. والنتيجة أن الوصلة **تنهار** عكسياً عند جهد منخفض ومضبوط، من $2.4\\,\\text{V}$ إلى أكثر من $200\\,\\text{V}$ حسب الطراز.\n\n[مثال : BZX55C5V1 تنهار عند $5{,}1\\,\\text{V}$ عكسياً؛ وفي الاتجاه الآخر توصل عند $0{,}7\\,\\text{V}$ كدايود عادي.]\n\n[للتذكّر : زينر = دايود مصمّم للعمل عكسياً عند جهد محدّد.]",
        en: "### A heavily doped PN junction\nLike a safety valve set to an exact pressure: below it nothing passes; above it, it opens and holds the pressure.\n\nLike any diode, the Zener has an anode and a cathode (marked by a band). Its P and N regions are **heavily doped**: the depletion region is very thin and the electric field in it becomes huge. As a result the junction **breaks down** in reverse at a low, well-controlled voltage, from $2.4\\,\\text{V}$ to over $200\\,\\text{V}$ depending on the part.\n\n[Example : a BZX55C5V1 breaks down at $5.1\\,\\text{V}$ in reverse; the other way, it conducts at $0.7\\,\\text{V}$ like an ordinary diode.]\n\n[Key point : Zener = a diode designed to work in reverse, at a precise voltage.]",
      },
      {
        fr: "### Un claquage réversible\nPour une diode de redressement, le claquage inverse est un accident. Pour la Zener, c’est le **mode normal de fonctionnement** : le phénomène est réversible et la diode n’est pas abîmée **tant que la puissance $P_Z = V_Z \\cdot I_Z$ reste inférieure à sa limite**.\n\n[Exemple : Zener $5{,}1\\,\\text{V}$ de $0{,}5\\,\\text{W}$ : tant que $I_Z < 0{,}5/5{,}1 \\approx 98\\,\\text{mA}$, elle ne s’abîme pas.]\n\n[À retenir : le claquage n’est pas une panne, c’est son travail : seule la puissance compte.]",
        ar: "### انهيار قابل للعكس\nبالنسبة لدايود التقويم، الانهيار العكسي حادث. أما لزينر فهو **نمط العمل العادي**: الظاهرة عكوسة ولا يتضرّر الدايود **ما دامت القدرة $P_Z = V_Z \\cdot I_Z$ دون حدّها**.\n\n[مثال : زينر $5{,}1\\,\\text{V}$ بقدرة $0{,}5\\,\\text{W}$: ما دام $I_Z < 0{,}5/5{,}1 \\approx 98\\,\\text{mA}$ لا تتلف.]\n\n[للتذكّر : الانهيار ليس عطلاً بل هو عملها: القدرة وحدها هي المهمّة.]",
        en: "### A reversible breakdown\nFor a rectifier diode, reverse breakdown is an accident. For the Zener, it is the **normal operating mode**: the phenomenon is reversible and the diode is not harmed **as long as the power $P_Z = V_Z \\cdot I_Z$ stays below its limit**.\n\n[Example : a $0.5\\,\\text{W}$ $5.1\\,\\text{V}$ Zener: as long as $I_Z < 0.5/5.1 \\approx 98\\,\\text{mA}$, it is unharmed.]\n\n[Key point : breakdown is not a failure, it is its job: only the power matters.]",
      },
      {
        fr: "### Toujours une résistance en série\nUne Zener branchée directement sur une source supérieure à $V_Z$ laisserait passer un courant énorme. On place donc **toujours** une résistance de limitation $R$ : elle absorbe l’écart $E - V_Z$ et fixe le courant :\n$$I_Z = \\dfrac{E - V_Z}{R}$$\n\n[Exemple : $E = 12\\,\\text{V}$, Zener $5{,}1\\,\\text{V}$, $R = 470\\,\\Omega$ : $I_Z = 6{,}9 / 470 \\approx 14{,}7\\,\\text{mA}$.]\n\n[À retenir : $R$ absorbe l’écart de tension, la Zener garde sa tension.]",
        ar: "### دائماً مقاومة على التوالي\nلو وُصل زينر مباشرة بمصدر يفوق $V_Z$ لمرّ تيار هائل. لذلك نضع **دائماً** مقاومة تحديد $R$: تمتصّ الفرق $E - V_Z$ وتحدّد التيار:\n$$I_Z = \\dfrac{E - V_Z}{R}$$\n\n[مثال : $E = 12\\,\\text{V}$ وزينر $5{,}1\\,\\text{V}$ و$R = 470\\,\\Omega$: $I_Z = 6{,}9 / 470 \\approx 14{,}7\\,\\text{mA}$.]\n\n[للتذكّر : $R$ تمتصّ فرق الجهد، والزينر تحافظ على جهدها.]",
        en: "### Always a series resistor\nA Zener connected straight to a source above $V_Z$ would pass a huge current. A limiting resistor $R$ is therefore **always** fitted: it absorbs the difference $E - V_Z$ and sets the current:\n$$I_Z = \\dfrac{E - V_Z}{R}$$\n\n[Example : $E = 12\\,\\text{V}$, $5.1\\,\\text{V}$ Zener, $R = 470\\,\\Omega$: $I_Z = 6.9 / 470 \\approx 14.7\\,\\text{mA}$.]\n\n[Key point : $R$ takes the voltage difference, the Zener keeps its voltage.]",
      },
      {
        fr: "### Symbole et sens de branchement\nLe symbole est celui d’une diode dont la barre de cathode porte deux petits crochets (forme de « Z »). Pour l’utiliser en régulateur, la **cathode est reliée au potentiel le plus haut** : la diode est polarisée en inverse.\n\n[Note pédagogique : une Zener montée à l’envers conduit en direct et ne fixe plus que $\\approx 0{,}7\\,\\text{V}$.]\n\n[Exemple : pour obtenir $+5{,}1\\,\\text{V}$ : cathode (anneau) vers le $+$ à travers $R$, anode à la masse.]\n\n[À retenir : en régulateur, la Zener est montée à l’envers d’une diode normale : cathode vers le $+$.]",
        ar: "### الرمز واتجاه التوصيل\nرمزه رمز دايود يحمل خطّ مهبطه خطّافين صغيرين (على شكل « Z »). ولاستعماله منظّماً **يوصَل المهبط بالجهد الأعلى**: فيكون الدايود منحازاً عكسياً.\n\n[ملاحظة تربوية : زينر موصول بالمقلوب يمرّر التيار مباشرة ولا يثبّت إلا $\\approx 0.7\\,\\text{V}$.]\n\n[مثال : للحصول على $+5{,}1\\,\\text{V}$: المهبط (الحلقة) نحو $+$ عبر $R$، والمصعد إلى الأرضي.]\n\n[للتذكّر : في المنظّم تُركَّب الزينر بعكس الدايود العادي: المهبط نحو $+$.]",
        en: "### Symbol and orientation\nThe symbol is a diode whose cathode bar has two small hooks (a “Z” shape). To use it as a regulator, the **cathode goes to the higher potential**: the diode is reverse biased.\n\n[Teaching note: a Zener fitted backwards conducts forward and only pins $\\approx 0.7\\,\\text{V}$.]\n\n[Example : to get $+5.1\\,\\text{V}$: cathode (band) toward $+$ through $R$, anode to ground.]\n\n[Key point : as a regulator, the Zener is fitted the opposite way to a normal diode: cathode to $+$.]",
      },
    ],
    formula: '$E = R \\cdot I_Z + V_Z \\quad \\cdot \\quad I_Z = \\dfrac{E - V_Z}{R} \\quad \\cdot \\quad P_Z = V_Z \\cdot I_Z$',
    formulaVars: [
      { symbol: '$V_Z$', meaning: { fr: 'Tension Zener (fixée par la diode)', ar: 'جهد زينر (يثبّته الدايود)', en: 'Zener voltage (pinned by the diode)' }, unit: '$\\text{V}$' },
      { symbol: '$I_Z$', meaning: { fr: 'Courant inverse dans la Zener', ar: 'التيار العكسي في زينر', en: 'Reverse current in the Zener' }, unit: '$\\text{A}$' },
      { symbol: '$R$', meaning: { fr: 'Résistance de limitation', ar: 'مقاومة التحديد', en: 'Limiting resistor' }, unit: '$\\Omega$' },
    ],
    examples: [
      {
        id: 'reverse-pin',
        pageRef: 'Ex. 1.1',
        title: { fr: 'Zener 5,1 V sur 12 V', ar: 'زينر 5.1 V على 12 V', en: '5.1 V Zener on 12 V' },
        summary: {
          fr: 'Une Zener $5{,}1\\,\\text{V}$ en inverse, alimentée par $12\\,\\text{V}$ à travers $470\\,\\Omega$ : elle fixe $\\approx 5{,}1\\,\\text{V}$ et laisse passer $\\approx 14{,}7\\,\\text{mA}$.',
          ar: 'زينر $5.1\\,\\text{V}$ في الاتجاه العكسي، يُغذّى بـ $12\\,\\text{V}$ عبر $470\\,\\Omega$: يثبّت $\\approx 5.1\\,\\text{V}$ ويمرّر $\\approx 14.7\\,\\text{mA}$.',
          en: 'A $5.1\\,\\text{V}$ Zener in reverse, fed from $12\\,\\text{V}$ through $470\\,\\Omega$: it pins $\\approx 5.1\\,\\text{V}$ and passes $\\approx 14.7\\,\\text{mA}$.',
        },
        howItWorks: {
          fr: '1. **La Zener claque** : $12\\,\\text{V} > V_Z$, elle conduit en inverse et sa tension reste proche de $5{,}1\\,\\text{V}$.\n2. **La résistance prend le reste** : $U_R = 12 - 5{,}1 = 6{,}9\\,\\text{V}$.\n3. **Courant** : $I_Z = 6{,}9 / 470 \\approx 14{,}7\\,\\text{mA}$.\n4. **Puissance** : $P_Z = 5{,}1 \\times 14{,}7\\,\\text{mA} \\approx 75\\,\\text{mW}$, très loin de la limite de $1\\,\\text{W}$.\n\nPassez la source de $12$ à $20\\,\\text{V}$ : le courant augmente beaucoup, la tension de la Zener presque pas.',
          ar: '1. **ينهار زينر**: $12\\,\\text{V} > V_Z$ فيمرّر عكسياً ويبقى جهده قريباً من $5.1\\,\\text{V}$.\n2. **تأخذ المقاومة الباقي**: $U_R = 12 - 5.1 = 6.9\\,\\text{V}$.\n3. **التيار**: $I_Z = 6.9 / 470 \\approx 14.7\\,\\text{mA}$.\n4. **القدرة**: $P_Z = 5.1 \\times 14.7\\,\\text{mA} \\approx 75\\,\\text{mW}$، بعيداً جداً عن الحدّ $1\\,\\text{W}$.\n\nانقل المصدر من $12$ إلى $20\\,\\text{V}$: يزداد التيار كثيراً، ولا يكاد يتغيّر جهد زينر.',
          en: '1. **The Zener breaks down**: $12\\,\\text{V} > V_Z$, so it conducts in reverse and its voltage stays close to $5.1\\,\\text{V}$.\n2. **The resistor takes the rest**: $U_R = 12 - 5.1 = 6.9\\,\\text{V}$.\n3. **Current**: $I_Z = 6.9 / 470 \\approx 14.7\\,\\text{mA}$.\n4. **Power**: $P_Z = 5.1 \\times 14.7\\,\\text{mA} \\approx 75\\,\\text{mW}$, far below the $1\\,\\text{W}$ limit.\n\nRaise the source from $12$ to $20\\,\\text{V}$: the current rises a lot, the Zener voltage hardly moves.',
        },
        components: ['E = 12 V', 'R = 470 Ω', 'Zener 5.1 V / 1 W'],
      },
      {
        id: 'below-vz',
        pageRef: 'Ex. 1.2',
        title: { fr: 'Source inférieure à V_Z', ar: 'مصدر أدنى من V_Z', en: 'Source Below V_Z' },
        summary: {
          fr: 'Avec seulement $3\\,\\text{V}$ en inverse, la Zener $5{,}1\\,\\text{V}$ ne claque pas : le courant est quasi nul et toute la tension se retrouve à ses bornes.',
          ar: 'مع $3\\,\\text{V}$ فقط في الاتجاه العكسي لا ينهار زينر $5.1\\,\\text{V}$: التيار شبه معدوم وكل الجهد يظهر بين طرفيه.',
          en: 'With only $3\\,\\text{V}$ in reverse, the $5.1\\,\\text{V}$ Zener does not break down: the current is almost zero and the whole voltage appears across it.',
        },
        howItWorks: {
          fr: '- $E = 3\\,\\text{V} < V_Z$ : la diode se comporte comme une diode ordinaire **bloquée**.\n- Seul un courant de fuite minuscule circule : la chute dans $R$ est négligeable.\n- La tension aux bornes de la Zener vaut donc $\\approx 3\\,\\text{V}$, **pas** $5{,}1\\,\\text{V}$.\n\nUne Zener ne « fabrique » pas de tension : elle ne fait que **limiter** une tension trop élevée.',
          ar: '- $E = 3\\,\\text{V} < V_Z$: يتصرّف الدايود كدايود عادي **محجوب**.\n- لا يمرّ إلا تيار تسرّب ضئيل جداً: فالهبوط في $R$ مهمل.\n- إذن الجهد بين طرفي زينر $\\approx 3\\,\\text{V}$ **وليس** $5.1\\,\\text{V}$.\n\nزينر لا « يصنع » جهداً: إنه فقط **يحدّ** جهداً مرتفعاً جداً.',
          en: '- $E = 3\\,\\text{V} < V_Z$: the diode behaves like an ordinary **blocked** diode.\n- Only a tiny leakage current flows: the drop across $R$ is negligible.\n- The voltage across the Zener is therefore $\\approx 3\\,\\text{V}$, **not** $5.1\\,\\text{V}$.\n\nA Zener does not “create” a voltage: it only **limits** a voltage that is too high.',
        },
        components: ['E = 3 V', 'R = 470 Ω', 'Zener 5.1 V'],
      },
    ],
    prediction: {
      question: {
        fr: 'On remplace $R = 470\\,\\Omega$ par un simple fil dans le montage $12\\,\\text{V}$ / Zener $5{,}1\\,\\text{V}$. Que se passe-t-il ?',
        ar: 'نستبدل $R = 470\\,\\Omega$ بسلك بسيط في التركيب $12\\,\\text{V}$ / زينر $5.1\\,\\text{V}$. ماذا يحدث؟',
        en: 'In the $12\\,\\text{V}$ / $5.1\\,\\text{V}$ Zener circuit, $R = 470\\,\\Omega$ is replaced by a plain wire. What happens?',
      },
      options: [
        { fr: 'La Zener fixe toujours 5,1 V, sans problème', ar: 'يبقى زينر يثبّت 5.1 V دون مشكلة', en: 'The Zener still pins 5.1 V, no problem' },
        { fr: 'Le courant n’est plus limité : la Zener surchauffe et se détruit', ar: 'لم يعد التيار محدوداً: يسخن زينر ويتلف', en: 'The current is no longer limited: the Zener overheats and fails' },
        { fr: 'La Zener se bloque et plus aucun courant ne passe', ar: 'ينحجب زينر ولا يمرّ أي تيار', en: 'The Zener blocks and no current flows any more' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : elle se détruit.** Sans $R$, rien n’absorbe l’écart de $6{,}9\\,\\text{V}$ : seule la petite résistance dynamique de la diode limite le courant, qui atteint des ampères. $P_Z$ dépasse largement $1\\,\\text{W}$ en une fraction de seconde.',
        ar: '**الجواب: يتلف.** بدون $R$ لا شيء يمتصّ الفرق $6.9\\,\\text{V}$: فلا يحدّ التيار إلا المقاومة الديناميكية الصغيرة للدايود، فيبلغ عدة أمبيرات. وتتجاوز $P_Z$ كثيراً $1\\,\\text{W}$ في جزء من الثانية.',
        en: '**Answer: it fails.** Without $R$, nothing absorbs the $6.9\\,\\text{V}$ difference: only the diode’s small dynamic resistance limits the current, which reaches amperes. $P_Z$ shoots far beyond $1\\,\\text{W}$ in a fraction of a second.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Avec une alimentation réglable, une résistance de $1\\,\\text{k}\\Omega$ et deux multimètres, faites monter $E$ de $0$ à $15\\,\\text{V}$. Les élèves relèvent $V_Z$ et $I_Z$ : la tension suit $E$ jusqu’à $V_Z$, puis **plafonne** alors que le courant décolle.',
      ar: '**نصيحة تربوية.** بمصدر قابل للضبط ومقاومة $1\\,\\text{k}\\Omega$ ومتعدّدَي قياس، ارفع $E$ من $0$ إلى $15\\,\\text{V}$. يسجّل التلاميذ $V_Z$ و $I_Z$: يتبع الجهد $E$ حتى $V_Z$ ثم **يستقرّ** بينما ينطلق التيار.',
      en: '**Teaching tip.** With an adjustable supply, a $1\\,\\text{k}\\Omega$ resistor and two multimeters, raise $E$ from $0$ to $15\\,\\text{V}$. Students record $V_Z$ and $I_Z$: the voltage follows $E$ up to $V_Z$, then **levels off** while the current takes off.',
    },
  },

  // ------------------------------------------------------------------ 2
  {
    id: 2,
    slug: 'zener-iv-curve',
    pageRef: 'Ch. 2 · Courbe I-V',
    title: {
      fr: 'Caractéristique tension-courant : la courbe I-V',
      ar: 'مميّزة الجهد-التيار: المنحنى I-V',
      en: 'Voltage-Current Characteristic: the I-V Curve',
    },
    subtitle: {
      fr: 'La courbe $I(V)$ résume tout le comportement de la Zener : **conduction directe** vers $+0{,}7\\,\\text{V}$, **blocage** entre $-V_Z$ et $0$, et **mur vertical** au-delà de $-V_Z$.',
      ar: 'يلخّص المنحنى $I(V)$ كل سلوك زينر: **توصيل مباشر** قرب $+0.7\\,\\text{V}$، و**حجب** بين $-V_Z$ و $0$، و**جدار عمودي** بعد $-V_Z$.',
      en: 'The $I(V)$ curve sums up the Zener’s whole behaviour: **forward conduction** near $+0.7\\,\\text{V}$, **blocking** between $-V_Z$ and $0$, and a **vertical wall** beyond $-V_Z$.',
    },
    analogyTitle: { fr: 'Deux déversoirs, de hauteurs différentes', ar: 'فتحتا فائض بارتفاعين مختلفين', en: 'Two Weirs of Different Heights' },
    analogyText: {
      fr: 'Imaginez un bassin avec un déversoir **très bas** d’un côté ($0{,}7\\,\\text{V}$) et un déversoir **plus haut** de l’autre ($V_Z$).\n\n- Poussé d’un côté, le niveau déborde presque tout de suite (sens direct).\n- Poussé de l’autre, il faut monter jusqu’à $V_Z$ avant que ça déborde (sens inverse).\n- Entre les deux, l’eau reste immobile : la diode bloque.',
      ar: 'تخيّل حوضاً فيه فتحة فائض **منخفضة جداً** من جهة ($0.7\\,\\text{V}$) وفتحة **أعلى** من الجهة الأخرى ($V_Z$).\n\n- عند الدفع من جهة يفيض المستوى فوراً تقريباً (الاتجاه المباشر).\n- وعند الدفع من الجهة الأخرى يجب الصعود إلى $V_Z$ قبل الفيض (الاتجاه العكسي).\n- وبينهما يبقى الماء ساكناً: الدايود يحجب.',
      en: 'Picture a basin with a **very low** weir on one side ($0.7\\,\\text{V}$) and a **higher** weir on the other ($V_Z$).\n\n- Pushed one way, the level spills almost at once (forward direction).\n- Pushed the other way, it must rise to $V_Z$ before spilling (reverse direction).\n- In between, the water stays still: the diode blocks.',
    },
    theory: [
      {
        fr: "### Trois régions\n- **Directe** ($V_{AK} > 0$) : comme une diode au silicium, le courant décolle vers $0{,}6$ à $0{,}7\\,\\text{V}$.\n- **Blocage** ($-V_Z < V_{AK} < 0$) : seul un courant de fuite de quelques nA à µA circule.\n- **Zener** ($V_{AK} \\le -V_Z$) : le courant inverse croît très vite, la tension reste presque constante.\n\n[Exemple : Zener $5{,}1\\,\\text{V}$ : $+0{,}7\\,\\text{V}$ en direct, rien entre $-5$ et $0\\,\\text{V}$, puis $-5{,}1\\,\\text{V}$ quel que soit le courant inverse.]\n\n[À retenir : directe, bloquée, Zener : trois régions, trois comportements.]",
        ar: "### ثلاث مناطق\n- **المباشرة** ($V_{AK} > 0$): مثل دايود السيليسيوم، ينطلق التيار قرب $0.6$ إلى $0.7\\,\\text{V}$.\n- **الحجب** ($-V_Z < V_{AK} < 0$): لا يمرّ إلا تيار تسرّب من بضعة nA إلى µA.\n- **زينر** ($V_{AK} \\le -V_Z$): يتزايد التيار العكسي بسرعة كبيرة ويبقى الجهد شبه ثابت.\n\n[مثال : زينر $5{,}1\\,\\text{V}$: $+0{,}7\\,\\text{V}$ مباشرةً، لا شيء بين $-5$ و$0\\,\\text{V}$، ثم $-5{,}1\\,\\text{V}$ مهما كان التيار العكسي.]\n\n[للتذكّر : مباشرة، محجوبة، زينر: ثلاث مناطق وثلاثة سلوكات.]",
        en: "### Three regions\n- **Forward** ($V_{AK} > 0$): like a silicon diode, the current takes off around $0.6$ to $0.7\\,\\text{V}$.\n- **Blocking** ($-V_Z < V_{AK} < 0$): only a leakage current of a few nA to µA flows.\n- **Zener** ($V_{AK} \\le -V_Z$): the reverse current rises very fast while the voltage stays almost constant.\n\n[Example : $5.1\\,\\text{V}$ Zener: $+0.7\\,\\text{V}$ forward, nothing between $-5$ and $0\\,\\text{V}$, then $-5.1\\,\\text{V}$ whatever the reverse current.]\n\n[Key point : forward, blocked, Zener: three regions, three behaviours.]",
      },
      {
        fr: "### Le coude et la pente\nLe passage du blocage à la conduction se fait par un **coude**, défini par le courant $I_{ZK}$ (« knee »). Au-delà, la courbe n’est pas parfaitement verticale : sa pente inverse est la **résistance dynamique** $r_z$ :\n$$V_Z(I_Z) \\approx V_{Z0} + r_z \\cdot I_Z$$\n\n[Exemple : $r_z = 10\\,\\Omega$ : passer de $10$ à $30\\,\\text{mA}$ fait monter $V_Z$ de $0{,}2\\,\\text{V}$.]\n\n[À retenir : plus $r_z$ est faible, plus la tension est stable.]",
        ar: "### المنعطف والميل\nيتمّ الانتقال من الحجب إلى التوصيل عبر **منعطف** يُعرَّف بالتيار $I_{ZK}$ (« knee »). وبعده لا يكون المنحنى عمودياً تماماً: مقلوب ميله هو **المقاومة الديناميكية** $r_z$:\n$$V_Z(I_Z) \\approx V_{Z0} + r_z \\cdot I_Z$$\n\n[مثال : $r_z = 10\\,\\Omega$: الانتقال من $10$ إلى $30\\,\\text{mA}$ يرفع $V_Z$ بـ $0{,}2\\,\\text{V}$.]\n\n[للتذكّر : كلما صغرت $r_z$ كان الجهد أكثر ثباتاً.]",
        en: "### The knee and the slope\nThe transition from blocking to conduction happens at a **knee**, defined by the current $I_{ZK}$. Beyond it, the curve is not perfectly vertical: its inverse slope is the **dynamic resistance** $r_z$:\n$$V_Z(I_Z) \\approx V_{Z0} + r_z \\cdot I_Z$$\n\n[Example : $r_z = 10\\,\\Omega$: going from $10$ to $30\\,\\text{mA}$ raises $V_Z$ by $0.2\\,\\text{V}$.]\n\n[Key point : the lower $r_z$, the steadier the voltage.]",
      },
      {
        fr: "### La droite de charge\nLe point de fonctionnement est l’**intersection** de la courbe de la diode et de la droite imposée par le reste du circuit : $I = (E - V)/R$. Plus $R$ est petite, plus la droite est raide et plus le courant Zener est grand.\n\n[Exemple : $E = 12\\,\\text{V}$, Zener $5{,}1\\,\\text{V}$ : avec $R = 470\\,\\Omega$, la droite coupe la courbe vers $14{,}7\\,\\text{mA}$ ; avec $R = 220\\,\\Omega$, vers $31\\,\\text{mA}$.]\n\n[À retenir : le point de fonctionnement est là où la diode et le circuit sont d’accord.]",
        ar: "### خط الحمل\nنقطة العمل هي **تقاطع** منحنى الدايود مع الخط الذي تفرضه بقية الدارة: $I = (E - V)/R$. كلّما صغرت $R$ ازداد الخطّ انحداراً وكبر تيار زينر.\n\n[مثال : $E = 12\\,\\text{V}$ وزينر $5{,}1\\,\\text{V}$: مع $R = 470\\,\\Omega$ يقطع المستقيم المنحنى عند نحو $14{,}7\\,\\text{mA}$؛ ومع $R = 220\\,\\Omega$ عند نحو $31\\,\\text{mA}$.]\n\n[للتذكّر : نقطة العمل هي حيث يتّفق الدايود والدارة.]",
        en: "### The load line\nThe operating point is the **intersection** of the diode curve with the line imposed by the rest of the circuit: $I = (E - V)/R$. The smaller $R$, the steeper the line and the larger the Zener current.\n\n[Example : $E = 12\\,\\text{V}$, $5.1\\,\\text{V}$ Zener: with $R = 470\\,\\Omega$ the line meets the curve near $14.7\\,\\text{mA}$; with $R = 220\\,\\Omega$, near $31\\,\\text{mA}$.]\n\n[Key point : the operating point is where the diode and the circuit agree.]",
      },
      {
        fr: "### Modèle simplifié\nPour les calculs à la main, on remplace la courbe par trois segments : une source de $0{,}7\\,\\text{V}$ en direct, un circuit ouvert entre les deux, une source $V_Z$ en série avec $r_z$ en inverse.\n\n[Note pédagogique : convention utilisée ici : $V_{AK}$ et $I_{AK}$ comptés de l’anode vers la cathode, donc négatifs en zone Zener.]\n\n[Exemple : on remplace la diode par $5{,}1\\,\\text{V}$ en série avec $10\\,\\Omega$, puis on résout le circuit comme avec une pile.]\n\n[À retenir : trois segments suffisent pour la plupart des calculs à la main.]",
        ar: "### النموذج المبسّط\nللحسابات اليدوية نستبدل المنحنى بثلاث قطع: مصدر $0.7\\,\\text{V}$ في الاتجاه المباشر، ودارة مفتوحة بينهما، ومصدر $V_Z$ على التوالي مع $r_z$ في الاتجاه العكسي.\n\n[ملاحظة تربوية : الاصطلاح المستعمل هنا: $V_{AK}$ و $I_{AK}$ من المصعد إلى المهبط، فهما سالبان في منطقة زينر.]\n\n[مثال : نستبدل الدايود بـ $5{,}1\\,\\text{V}$ على التوالي مع $10\\,\\Omega$، ثم نحلّ الدارة كما لو كانت بطارية.]\n\n[للتذكّر : ثلاث قطع مستقيمة تكفي لمعظم الحسابات اليدوية.]",
        en: "### Simplified model\nFor hand calculations, the curve is replaced by three segments: a $0.7\\,\\text{V}$ source forward, an open circuit in between, and a $V_Z$ source in series with $r_z$ in reverse.\n\n[Teaching note: convention used here: $V_{AK}$ and $I_{AK}$ counted from anode to cathode, hence negative in the Zener region.]\n\n[Example : replace the diode with $5.1\\,\\text{V}$ in series with $10\\,\\Omega$, then solve the circuit as if it were a battery.]\n\n[Key point : three straight segments are enough for most hand calculations.]",
      },
    ],
    formula: '$I = \\dfrac{E - V}{R} \\quad \\cdot \\quad V_Z(I_Z) \\approx V_{Z0} + r_z I_Z \\quad \\cdot \\quad r_z = \\dfrac{\\Delta V_Z}{\\Delta I_Z}$',
    formulaVars: [
      { symbol: '$I_{ZK}$', meaning: { fr: 'Courant de coude (minimum utile)', ar: 'تيار المنعطف (الحدّ الأدنى المفيد)', en: 'Knee current (useful minimum)' }, unit: '$\\text{A}$' },
      { symbol: '$r_z$', meaning: { fr: 'Résistance dynamique dans la zone Zener', ar: 'المقاومة الديناميكية في منطقة زينر', en: 'Dynamic resistance in the Zener region' }, unit: '$\\Omega$' },
      { symbol: '$V_{Z0}$', meaning: { fr: 'Tension extrapolée à courant nul', ar: 'الجهد المستقرأ عند تيار معدوم', en: 'Voltage extrapolated to zero current' }, unit: '$\\text{V}$' },
    ],
    examples: [
      {
        id: 'iv-full',
        pageRef: 'Ex. 2.1',
        title: { fr: 'Courbe complète et point de fonctionnement', ar: 'المنحنى الكامل ونقطة العمل', en: 'Full Curve and Operating Point' },
        summary: {
          fr: 'Le montage $12\\,\\text{V}$ / $470\\,\\Omega$ place le point de fonctionnement sur le mur Zener : $V_{AK} \\approx -5{,}07\\,\\text{V}$, $I_{AK} \\approx -14{,}7\\,\\text{mA}$.',
          ar: 'يضع التركيب $12\\,\\text{V}$ / $470\\,\\Omega$ نقطة العمل على جدار زينر: $V_{AK} \\approx -5.07\\,\\text{V}$، $I_{AK} \\approx -14.7\\,\\text{mA}$.',
          en: 'The $12\\,\\text{V}$ / $470\\,\\Omega$ circuit puts the operating point on the Zener wall: $V_{AK} \\approx -5.07\\,\\text{V}$, $I_{AK} \\approx -14.7\\,\\text{mA}$.',
        },
        howItWorks: {
          fr: '1. La droite de charge passe par $V = -12\\,\\text{V}$ (courant nul) avec une pente de $1/470\\,\\Omega$.\n2. Elle coupe la courbe dans la zone presque verticale : la tension ne dépend presque pas de $R$.\n3. Changez $R$ : la droite pivote, le point glisse le long du mur, $I_Z$ varie fortement.\n4. Passez $E$ en positif : le point saute dans la région directe, près de $+0{,}7\\,\\text{V}$.',
          ar: '1. يمرّ خط الحمل بالنقطة $V = -12\\,\\text{V}$ (تيار معدوم) بميل $1/470\\,\\Omega$.\n2. ويقطع المنحنى في المنطقة شبه العمودية: الجهد لا يكاد يتعلّق بـ $R$.\n3. غيّر $R$: يدور الخطّ وتنزلق النقطة على الجدار ويتغيّر $I_Z$ بقوة.\n4. اجعل $E$ موجباً: تقفز النقطة إلى المنطقة المباشرة قرب $+0.7\\,\\text{V}$.',
          en: '1. The load line passes through $V = -12\\,\\text{V}$ (zero current) with a slope of $1/470\\,\\Omega$.\n2. It crosses the curve in the almost vertical region: the voltage hardly depends on $R$.\n3. Change $R$: the line pivots, the point slides along the wall, $I_Z$ changes strongly.\n4. Make $E$ positive: the point jumps into the forward region, near $+0.7\\,\\text{V}$.',
        },
        components: ['E = −12 V', 'R = 470 Ω', 'Zener 5.1 V'],
      },
      {
        id: 'iv-knee',
        pageRef: 'Ex. 2.2',
        title: { fr: 'Zoom sur le coude', ar: 'تكبير المنعطف', en: 'Zoom on the Knee' },
        summary: {
          fr: 'Avec $6\\,\\text{V}$ et $1\\,\\text{k}\\Omega$, seulement $\\approx 1\\,\\text{mA}$ traverse la diode : on se trouve juste au-dessus du coude, où la tension commence à se stabiliser ($\\approx 4{,}98\\,\\text{V}$).',
          ar: 'مع $6\\,\\text{V}$ و $1\\,\\text{k}\\Omega$ لا يمرّ إلا $\\approx 1\\,\\text{mA}$ في الدايود: نحن فوق المنعطف مباشرة، حيث يبدأ الجهد بالاستقرار ($\\approx 4.98\\,\\text{V}$).',
          en: 'With $6\\,\\text{V}$ and $1\\,\\text{k}\\Omega$, only $\\approx 1\\,\\text{mA}$ flows through the diode: we are just above the knee, where the voltage starts to settle ($\\approx 4.98\\,\\text{V}$).',
        },
        howItWorks: {
          fr: '- L’échelle logarithmique du courant fait apparaître le coude : sous $I_{ZK}$, la tension chute rapidement quand le courant diminue.\n- Au-dessus de $I_{ZK}$, plusieurs décades de courant ne changent la tension que de quelques dizaines de mV.\n- En pratique on vise $I_Z$ entre $I_{ZK}$ et la limite de puissance, souvent autour du courant d’essai $I_{ZT}$.',
          ar: '- يُظهر السلّم اللوغاريتمي للتيار المنعطف: تحت $I_{ZK}$ ينخفض الجهد بسرعة عندما يقلّ التيار.\n- وفوق $I_{ZK}$ لا تغيّر عدّة عشريات من التيار الجهد إلا ببضع عشرات من mV.\n- عملياً نستهدف $I_Z$ بين $I_{ZK}$ وحدّ القدرة، وغالباً قرب تيار الاختبار $I_{ZT}$.',
          en: '- The logarithmic current scale reveals the knee: below $I_{ZK}$, the voltage drops quickly as the current decreases.\n- Above $I_{ZK}$, several decades of current change the voltage by only a few tens of mV.\n- In practice $I_Z$ is aimed between $I_{ZK}$ and the power limit, often around the test current $I_{ZT}$.',
        },
        components: ['E = −6 V', 'R = 1 kΩ', 'I_ZK ≈ 1 mA'],
      },
    ],
    prediction: {
      question: {
        fr: 'Sur la courbe, on double le courant Zener de $10$ à $20\\,\\text{mA}$ ($r_z = 5\\,\\Omega$). De combien monte $V_Z$ ?',
        ar: 'على المنحنى نضاعف تيار زينر من $10$ إلى $20\\,\\text{mA}$ ($r_z = 5\\,\\Omega$). بكم يرتفع $V_Z$؟',
        en: 'On the curve, the Zener current is doubled from $10$ to $20\\,\\text{mA}$ ($r_z = 5\\,\\Omega$). By how much does $V_Z$ rise?',
      },
      options: [
        { fr: 'Elle double', ar: 'يتضاعف', en: 'It doubles' },
        { fr: 'D’environ 50 mV', ar: 'بحوالي 50 mV', en: 'By about 50 mV' },
        { fr: 'Pas du tout, une Zener est parfaite', ar: 'لا يرتفع إطلاقاً، فزينر مثالي', en: 'Not at all, a Zener is perfect' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : ≈ 50 mV.** $\\Delta V_Z = r_z \\cdot \\Delta I_Z = 5\\,\\Omega \\times 10\\,\\text{mA} = 50\\,\\text{mV}$. Petite variation, mais pas nulle : c’est ce qui limite la qualité d’un régulateur Zener (chapitre 5).',
        ar: '**الجواب: ≈ 50 mV.** $\\Delta V_Z = r_z \\cdot \\Delta I_Z = 5\\,\\Omega \\times 10\\,\\text{mA} = 50\\,\\text{mV}$. تغيّر صغير لكنه غير معدوم: وهو ما يحدّ من جودة منظّم زينر (الفصل 5).',
        en: '**Answer: ≈ 50 mV.** $\\Delta V_Z = r_z \\cdot \\Delta I_Z = 5\\,\\Omega \\times 10\\,\\text{mA} = 50\\,\\text{mV}$. A small change, but not zero: it is what limits the quality of a Zener regulator (chapter 5).',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Tracez la courbe point par point au multimètre, puis faites-la apparaître d’un coup à l’oscilloscope en mode XY (source triangulaire de $\\pm 10\\,\\text{V}$, résistance de $1\\,\\text{k}\\Omega$ pour mesurer le courant).',
      ar: '**نصيحة تربوية.** ارسم المنحنى نقطة بنقطة بمتعدّد القياس، ثم أظهره دفعة واحدة على راسم الإشارة بنمط XY (مصدر مثلثي $\\pm 10\\,\\text{V}$ ومقاومة $1\\,\\text{k}\\Omega$ لقياس التيار).',
      en: '**Teaching tip.** Plot the curve point by point with a multimeter, then show it in one go on an oscilloscope in XY mode (a $\\pm 10\\,\\text{V}$ triangle source and a $1\\,\\text{k}\\Omega$ resistor to sense the current).',
    },
  },

  // ------------------------------------------------------------------ 3
  {
    id: 3,
    slug: 'zener-breakdown',
    pageRef: 'Ch. 3 · Claquage',
    title: {
      fr: 'Tension de Zener et zone de claquage',
      ar: 'جهد زينر ومنطقة الانهيار',
      en: 'Zener Voltage and the Breakdown Region',
    },
    subtitle: {
      fr: 'Deux mécanismes physiques font claquer la jonction : l’**effet Zener** (tunnel) sous $\\approx 5\\,\\text{V}$ et l’**effet d’avalanche** au-dessus de $\\approx 6\\,\\text{V}$. Ils n’ont pas le même comportement en température.',
      ar: 'آليتان فيزيائيتان تُحدثان انهيار الوصلة: **تأثير زينر** (النفق) تحت $\\approx 5\\,\\text{V}$ و**تأثير الانهيار الجليدي** فوق $\\approx 6\\,\\text{V}$. ولا يتصرّفان بالطريقة نفسها مع الحرارة.',
      en: 'Two physical mechanisms make the junction break down: the **Zener effect** (tunnelling) below $\\approx 5\\,\\text{V}$ and the **avalanche effect** above $\\approx 6\\,\\text{V}$. They do not behave the same way with temperature.',
    },
    analogyTitle: { fr: 'Un barrage qui s’use ou qui gonfle', ar: 'سدّ يتآكل أو ينتفخ', en: 'A Dam That Wears Down or Swells' },
    analogyText: {
      fr: 'Le déversoir n’est pas rigoureusement fixe :\n\n- pour les Zener **basses tensions**, la chaleur l’**abaisse** un peu (coefficient négatif) ;\n- pour les Zener **hautes tensions**, la chaleur le **rehausse** (coefficient positif) ;\n- vers $5{,}1$ à $5{,}6\\,\\text{V}$, les deux effets se compensent presque.',
      ar: 'فتحة الفائض ليست ثابتة تماماً:\n\n- في زينر **الجهود المنخفضة** تُخفضها الحرارة قليلاً (معامل سالب)؛\n- وفي زينر **الجهود المرتفعة** ترفعها الحرارة (معامل موجب)؛\n- وقرب $5.1$ إلى $5.6\\,\\text{V}$ يكاد التأثيران يتعادلان.',
      en: 'The weir is not perfectly fixed:\n\n- for **low-voltage** Zeners, heat **lowers** it slightly (negative coefficient);\n- for **high-voltage** Zeners, heat **raises** it (positive coefficient);\n- around $5.1$ to $5.6\\,\\text{V}$, the two effects nearly cancel.',
    },
    theory: [
      {
        fr: "### Effet Zener (tunnel)\nDans une jonction très dopée, la zone de déplétion ne mesure que quelques nanomètres. Le champ électrique (> $10^8\\,\\text{V/m}$) arrache directement des électrons de leurs liaisons : ils **traversent la barrière par effet tunnel**. Ce mécanisme domine pour $V_Z < 5\\,\\text{V}$ et donne un coude assez **arrondi**.\n\n[Exemple : une Zener de $3{,}3\\,\\text{V}$ fonctionne surtout par effet tunnel : son coude est mou et sa tension varie davantage avec le courant.]\n\n[À retenir : sous $5\\,\\text{V}$ : effet tunnel, coude arrondi.]",
        ar: "### تأثير زينر (النفق)\nفي وصلة شديدة التطعيم لا يتجاوز عرض منطقة الاستنزاف بضعة نانومترات. والحقل الكهربائي (> $10^8\\,\\text{V/m}$) ينتزع الإلكترونات من روابطها مباشرة: فهي **تعبر الحاجز بتأثير النفق**. تهيمن هذه الآلية عندما $V_Z < 5\\,\\text{V}$ وتعطي منعطفاً **مستديراً** نسبياً.\n\n[مثال : زينر $3{,}3\\,\\text{V}$ تعمل أساساً بالمفعول النفقي: ركبتها ليّنة وجهدها يتغيّر أكثر مع التيار.]\n\n[للتذكّر : تحت $5\\,\\text{V}$: مفعول نفقي وركبة مستديرة.]",
        en: "### Zener (tunnelling) effect\nIn a very heavily doped junction, the depletion region is only a few nanometres wide. The electric field (> $10^8\\,\\text{V/m}$) tears electrons straight out of their bonds: they **tunnel through the barrier**. This mechanism dominates for $V_Z < 5\\,\\text{V}$ and gives a fairly **rounded** knee.\n\n[Example : a $3.3\\,\\text{V}$ Zener works mostly by tunnelling: its knee is soft and its voltage shifts more with current.]\n\n[Key point : below $5\\,\\text{V}$: tunnelling, rounded knee.]",
      },
      {
        fr: "### Effet d’avalanche\nAvec un dopage plus faible, la zone est plus large. Les rares porteurs qui la traversent sont accélérés et **ionisent** les atomes qu’ils percutent, qui libèrent d’autres porteurs : c’est une réaction en chaîne. Ce mécanisme domine pour $V_Z > 6\\,\\text{V}$ et donne un coude **franc**.\n\n[Exemple : une Zener de $12\\,\\text{V}$ fonctionne par avalanche : coude net, tension bien tenue dès quelques mA.]\n\n[À retenir : au-dessus de $6\\,\\text{V}$ : avalanche, coude franc.]",
        ar: "### تأثير الانهيار الجليدي\nمع تطعيم أضعف تكون المنطقة أعرض. والحاملات القليلة التي تعبرها تتسارع و**تؤيّن** الذرّات التي تصطدم بها، فتحرّر حاملات أخرى: إنه تفاعل متسلسل. تهيمن هذه الآلية عندما $V_Z > 6\\,\\text{V}$ وتعطي منعطفاً **حادّاً**.\n\n[مثال : زينر $12\\,\\text{V}$ تعمل بالانهيار التراكمي: ركبة حادّة وجهد ثابت منذ بضعة mA.]\n\n[للتذكّر : فوق $6\\,\\text{V}$: انهيار تراكمي وركبة حادّة.]",
        en: "### Avalanche effect\nWith lighter doping, the region is wider. The few carriers crossing it are accelerated and **ionise** the atoms they hit, which release more carriers: a chain reaction. This mechanism dominates for $V_Z > 6\\,\\text{V}$ and gives a **sharp** knee.\n\n[Example : a $12\\,\\text{V}$ Zener works by avalanche: a sharp knee, voltage held well from a few mA.]\n\n[Key point : above $6\\,\\text{V}$: avalanche, sharp knee.]",
      },
      {
        fr: "### Coefficient de température\n$$TC = \\dfrac{\\Delta V_Z}{\\Delta T}$$\nIl est **négatif** pour l’effet Zener (≈ $-2\\,\\text{mV/K}$ à $3{,}3\\,\\text{V}$) et **positif** pour l’avalanche (≈ $+8\\,\\text{mV/K}$ à $12\\,\\text{V}$, soit $\\approx +0{,}07\\,\\%/\\text{K}$). Ces valeurs sont des ordres de grandeur ; la fiche technique de chaque modèle donne les siennes.\n\n[Exemple : Zener $12\\,\\text{V}$ chauffée de $25$ à $75\\,°\\text{C}$ : $+8 \\times 50 = +400\\,\\text{mV}$, elle passe à $12{,}4\\,\\text{V}$.]\n\n[À retenir : vers $5$ à $6\\,\\text{V}$, les deux effets se compensent : c’est la zone la plus stable en température.]",
        ar: "### معامل الحرارة\n$$TC = \\dfrac{\\Delta V_Z}{\\Delta T}$$\nيكون **سالباً** في تأثير زينر (≈ $-2\\,\\text{mV/K}$ عند $3.3\\,\\text{V}$) و**موجباً** في الانهيار الجليدي (≈ $+8\\,\\text{mV/K}$ عند $12\\,\\text{V}$، أي $\\approx +0.07\\,\\%/\\text{K}$). هذه القيم مقادير تقريبية؛ وورقة بيانات كل طراز تعطي قيمه.\n\n[مثال : زينر $12\\,\\text{V}$ تُسخَّن من $25$ إلى $75\\,°\\text{C}$: $+8 \\times 50 = +400\\,\\text{mV}$، فتصبح $12{,}4\\,\\text{V}$.]\n\n[للتذكّر : قرب $5$ إلى $6\\,\\text{V}$ يتعادل المفعولان: هذه أكثر منطقة ثباتاً حرارياً.]",
        en: "### Temperature coefficient\n$$TC = \\dfrac{\\Delta V_Z}{\\Delta T}$$\nIt is **negative** for the Zener effect (≈ $-2\\,\\text{mV/K}$ at $3.3\\,\\text{V}$) and **positive** for avalanche (≈ $+8\\,\\text{mV/K}$ at $12\\,\\text{V}$, i.e. $\\approx +0.07\\,\\%/\\text{K}$). These are orders of magnitude; each part’s datasheet gives its own.\n\n[Example : a $12\\,\\text{V}$ Zener heated from $25$ to $75\\,°\\text{C}$: $+8 \\times 50 = +400\\,\\text{mV}$, it becomes $12.4\\,\\text{V}$.]\n\n[Key point : around $5$ to $6\\,\\text{V}$ the two effects cancel: the most temperature-stable range.]",
      },
      {
        fr: "### Tolérance et série E24\nLes Zener existent dans les valeurs de la série E24 ($3{,}3$ ; $3{,}6$ ; $3{,}9$ ; $4{,}3$ ; $4{,}7$ ; $5{,}1$ ; $5{,}6$ ; $6{,}2$… V). La tolérance usuelle est de $\\pm 5\\,\\%$ (lettre C dans BZX…-C5V1), $\\pm 2\\,\\%$ (lettre B) pour les versions sélectionnées.\n\n[Note pédagogique : le nom « Zener » est donné à toutes ces diodes, même celles qui fonctionnent par avalanche.]\n\n[Exemple : BZX55C6V2 = Zener $6{,}2\\,\\text{V}$ à $\\pm 5\\,\\%$ : entre $5{,}89$ et $6{,}51\\,\\text{V}$.]\n\n[À retenir : la valeur est dans le nom : C = $\\pm 5\\,\\%$, B = $\\pm 2\\,\\%$, et V marque la virgule.]",
        ar: "### التفاوت وسلسلة E24\nتوجد ثنائيات زينر بقيم سلسلة E24 ($3.3$؛ $3.6$؛ $3.9$؛ $4.3$؛ $4.7$؛ $5.1$؛ $5.6$؛ $6.2$… V). التفاوت المعتاد $\\pm 5\\,\\%$ (الحرف C في BZX…-C5V1)، و $\\pm 2\\,\\%$ (الحرف B) للإصدارات المنتقاة.\n\n[ملاحظة تربوية : يُطلق اسم « زينر » على كل هذه الثنائيات، حتى التي تعمل بالانهيار الجليدي.]\n\n[مثال : BZX55C6V2 = زينر $6{,}2\\,\\text{V}$ بتفاوت $\\pm 5\\,\\%$: بين $5{,}89$ و$6{,}51\\,\\text{V}$.]\n\n[للتذكّر : القيمة في الاسم: C = $\\pm 5\\,\\%$، B = $\\pm 2\\,\\%$، وV تمثّل الفاصلة.]",
        en: "### Tolerance and the E24 series\nZeners come in E24 values ($3.3$; $3.6$; $3.9$; $4.3$; $4.7$; $5.1$; $5.6$; $6.2$… V). The usual tolerance is $\\pm 5\\,\\%$ (letter C in BZX…-C5V1), $\\pm 2\\,\\%$ (letter B) for selected versions.\n\n[Teaching note: the name “Zener” is given to all these diodes, even those that work by avalanche.]\n\n[Example : BZX55C6V2 = $6.2\\,\\text{V}$ Zener at $\\pm 5\\,\\%$: between $5.89$ and $6.51\\,\\text{V}$.]\n\n[Key point : the value is in the name: C = $\\pm 5\\,\\%$, B = $\\pm 2\\,\\%$, and V marks the decimal point.]",
      },
    ],
    formula: '$V_Z(T) = V_Z(25\\,°\\text{C}) + TC \\cdot (T - 25\\,°\\text{C}) \\quad \\cdot \\quad TC\\,[\\%/\\text{K}] = \\dfrac{TC}{V_Z} \\times 100$',
    formulaVars: [
      { symbol: '$TC$', meaning: { fr: 'Coefficient de température de $V_Z$', ar: 'معامل حرارة $V_Z$', en: 'Temperature coefficient of $V_Z$' }, unit: '$\\text{mV/K}$' },
      { symbol: '$T$', meaning: { fr: 'Température de la jonction', ar: 'حرارة الوصلة', en: 'Junction temperature' }, unit: '$°\\text{C}$' },
      { symbol: '$V_Z$', meaning: { fr: 'Tension Zener au courant d’essai', ar: 'جهد زينر عند تيار الاختبار', en: 'Zener voltage at the test current' }, unit: '$\\text{V}$' },
    ],
    examples: [
      {
        id: 'tc-avalanche',
        pageRef: 'Ex. 3.1',
        title: { fr: 'Zener 12 V à 85 °C (avalanche)', ar: 'زينر 12 V عند 85 °C (انهيار جليدي)', en: '12 V Zener at 85 °C (avalanche)' },
        summary: {
          fr: 'Une Zener $12\\,\\text{V}$ ($TC \\approx +8{,}4\\,\\text{mV/K}$) passe de $25$ à $85\\,°\\text{C}$ : $V_Z$ monte d’environ $0{,}5\\,\\text{V}$, à $\\approx 12{,}5\\,\\text{V}$.',
          ar: 'زينر $12\\,\\text{V}$ ($TC \\approx +8.4\\,\\text{mV/K}$) ينتقل من $25$ إلى $85\\,°\\text{C}$: يرتفع $V_Z$ بنحو $0.5\\,\\text{V}$ إلى $\\approx 12.5\\,\\text{V}$.',
          en: 'A $12\\,\\text{V}$ Zener ($TC \\approx +8.4\\,\\text{mV/K}$) goes from $25$ to $85\\,°\\text{C}$: $V_Z$ rises by about $0.5\\,\\text{V}$, to $\\approx 12.5\\,\\text{V}$.',
        },
        howItWorks: {
          fr: '1. **Mécanisme** : à $12\\,\\text{V}$, c’est l’avalanche, donc $TC > 0$.\n2. **Dérive** : $\\Delta V_Z = 8{,}4\\,\\text{mV/K} \\times 60\\,\\text{K} \\approx 0{,}50\\,\\text{V}$.\n3. **En pourcentage** : $0{,}5/12 \\approx 4\\,\\%$, autant que la tolérance de fabrication.\n\nDans un boîtier chaud (voiture, armoire électrique), cette dérive s’ajoute à la tolérance.',
          ar: '1. **الآلية**: عند $12\\,\\text{V}$ إنه الانهيار الجليدي، إذن $TC > 0$.\n2. **الانجراف**: $\\Delta V_Z = 8.4\\,\\text{mV/K} \\times 60\\,\\text{K} \\approx 0.50\\,\\text{V}$.\n3. **بالنسبة المئوية**: $0.5/12 \\approx 4\\,\\%$، بقدر تفاوت التصنيع.\n\nفي علبة ساخنة (سيارة، خزانة كهربائية) يُضاف هذا الانجراف إلى التفاوت.',
          en: '1. **Mechanism**: at $12\\,\\text{V}$ it is avalanche, so $TC > 0$.\n2. **Drift**: $\\Delta V_Z = 8.4\\,\\text{mV/K} \\times 60\\,\\text{K} \\approx 0.50\\,\\text{V}$.\n3. **As a percentage**: $0.5/12 \\approx 4\\,\\%$, as much as the manufacturing tolerance.\n\nIn a hot enclosure (car, electrical cabinet), this drift adds to the tolerance.',
        },
        components: ['V_Z = 12 V', 'TC ≈ +8.4 mV/K', 'T = 85 °C'],
      },
      {
        id: 'tc-zener',
        pageRef: 'Ex. 3.2',
        title: { fr: 'Zener 3,3 V à 85 °C (effet tunnel)', ar: 'زينر 3.3 V عند 85 °C (تأثير النفق)', en: '3.3 V Zener at 85 °C (tunnelling)' },
        summary: {
          fr: 'Pour une Zener $3{,}3\\,\\text{V}$, le coefficient est négatif ($\\approx -2{,}3\\,\\text{mV/K}$) : à $85\\,°\\text{C}$, $V_Z$ **descend** à $\\approx 3{,}16\\,\\text{V}$.',
          ar: 'في زينر $3.3\\,\\text{V}$ يكون المعامل سالباً ($\\approx -2.3\\,\\text{mV/K}$): عند $85\\,°\\text{C}$ **ينخفض** $V_Z$ إلى $\\approx 3.16\\,\\text{V}$.',
          en: 'For a $3.3\\,\\text{V}$ Zener the coefficient is negative ($\\approx -2.3\\,\\text{mV/K}$): at $85\\,°\\text{C}$, $V_Z$ **falls** to $\\approx 3.16\\,\\text{V}$.',
        },
        howItWorks: {
          fr: '- L’effet tunnel est facilité par l’agitation thermique : il faut **moins** de tension pour claquer.\n- $\\Delta V_Z = -2{,}3\\,\\text{mV/K} \\times 60\\,\\text{K} \\approx -0{,}14\\,\\text{V}$.\n- Comparez avec l’exemple 12 V : la dérive change de **signe** entre les deux familles.',
          ar: '- يسهّل الاهتزاز الحراري تأثير النفق: فيلزم جهد **أقلّ** للانهيار.\n- $\\Delta V_Z = -2.3\\,\\text{mV/K} \\times 60\\,\\text{K} \\approx -0.14\\,\\text{V}$.\n- قارن مع مثال 12 V: تتغيّر **إشارة** الانجراف بين العائلتين.',
          en: '- Tunnelling is helped by thermal agitation: **less** voltage is needed to break down.\n- $\\Delta V_Z = -2.3\\,\\text{mV/K} \\times 60\\,\\text{K} \\approx -0.14\\,\\text{V}$.\n- Compare with the 12 V example: the drift changes **sign** between the two families.',
        },
        components: ['V_Z = 3.3 V', 'TC ≈ −2.3 mV/K', 'T = 85 °C'],
      },
      {
        id: 'tc-map',
        pageRef: 'Ex. 3.3',
        title: { fr: 'Carte du coefficient TC(V_Z)', ar: 'خريطة المعامل TC(V_Z)', en: 'Map of the Coefficient TC(V_Z)' },
        summary: {
          fr: 'Le graphe $TC(V_Z)$ montre le passage du négatif au positif : il s’annule entre $5{,}1$ et $5{,}6\\,\\text{V}$. Une Zener $5{,}6\\,\\text{V}$ ne dérive que d’environ $+0{,}9\\,\\text{mV/K}$.',
          ar: 'يُظهر المنحنى $TC(V_Z)$ الانتقال من السالب إلى الموجب: ينعدم بين $5.1$ و $5.6\\,\\text{V}$. ولا ينجرف زينر $5.6\\,\\text{V}$ إلا بنحو $+0.9\\,\\text{mV/K}$.',
          en: 'The $TC(V_Z)$ plot shows the change from negative to positive: it crosses zero between $5.1$ and $5.6\\,\\text{V}$. A $5.6\\,\\text{V}$ Zener drifts by only about $+0.9\\,\\text{mV/K}$.',
        },
        howItWorks: {
          fr: '- Faites glisser $V_Z$ de $2{,}4$ à $24\\,\\text{V}$ et suivez le point sur la courbe.\n- Vers $5$–$6\\,\\text{V}$, les deux mécanismes coexistent et leurs dérives se compensent.\n- C’est pourquoi les références de tension simples utilisent souvent une Zener de cette zone, ou une Zener $6{,}2\\,\\text{V}$ compensée par une diode (chapitre 9).',
          ar: '- حرّك $V_Z$ من $2.4$ إلى $24\\,\\text{V}$ وتتبّع النقطة على المنحنى.\n- قرب $5$–$6\\,\\text{V}$ تتعايش الآليتان ويتعادل انجرافاهما.\n- لهذا تستعمل مراجع الجهد البسيطة غالباً زينر من هذه المنطقة، أو زينر $6.2\\,\\text{V}$ معوَّضاً بدايود (الفصل 9).',
          en: '- Slide $V_Z$ from $2.4$ to $24\\,\\text{V}$ and follow the point on the curve.\n- Around $5$–$6\\,\\text{V}$ both mechanisms coexist and their drifts cancel.\n- That is why simple voltage references often use a Zener from this region, or a $6.2\\,\\text{V}$ Zener compensated by a diode (chapter 9).',
        },
        components: ['V_Z = 5.6 V', 'TC ≈ +0.9 mV/K'],
      },
    ],
    prediction: {
      question: {
        fr: 'Quelle Zener garde la tension la plus stable quand la température varie ?',
        ar: 'أيّ زينر يحافظ على أكثر جهد ثباتاً عند تغيّر الحرارة؟',
        en: 'Which Zener keeps the most stable voltage as the temperature changes?',
      },
      options: [
        { fr: '3,3 V', ar: '3.3 V', en: '3.3 V' },
        { fr: '5,6 V', ar: '5.6 V', en: '5.6 V' },
        { fr: '24 V', ar: '24 V', en: '24 V' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : 5,6 V.** C’est la zone où l’effet Zener ($TC < 0$) et l’avalanche ($TC > 0$) se compensent. Une $24\\,\\text{V}$ dérive d’environ $+20\\,\\text{mV/K}$, une $3{,}3\\,\\text{V}$ d’environ $-2\\,\\text{mV/K}$.',
        ar: '**الجواب: 5.6 V.** إنها المنطقة التي يتعادل فيها تأثير زينر ($TC < 0$) والانهيار الجليدي ($TC > 0$). ينجرف زينر $24\\,\\text{V}$ بنحو $+20\\,\\text{mV/K}$ وزينر $3.3\\,\\text{V}$ بنحو $-2\\,\\text{mV/K}$.',
        en: '**Answer: 5.6 V.** It is the region where the Zener effect ($TC < 0$) and avalanche ($TC > 0$) cancel out. A $24\\,\\text{V}$ part drifts by about $+20\\,\\text{mV/K}$, a $3.3\\,\\text{V}$ part by about $-2\\,\\text{mV/K}$.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Chauffez doucement une Zener $12\\,\\text{V}$ au sèche-cheveux en mesurant $V_Z$ au millivoltmètre : la tension monte. Refaites-le avec une $3{,}3\\,\\text{V}$ : elle descend. Gardez un courant constant pendant la mesure.',
      ar: '**نصيحة تربوية.** سخّن برفق زينر $12\\,\\text{V}$ بمجفّف الشعر مع قياس $V_Z$ بالميلي فولتمتر: يرتفع الجهد. أعد ذلك مع $3.3\\,\\text{V}$: ينخفض. حافظ على تيار ثابت أثناء القياس.',
      en: '**Teaching tip.** Gently warm a $12\\,\\text{V}$ Zener with a hair dryer while measuring $V_Z$ with a millivoltmeter: the voltage rises. Repeat with a $3.3\\,\\text{V}$ part: it falls. Keep the current constant during the measurement.',
    },
  },

  // ------------------------------------------------------------------ 4
  {
    id: 4,
    slug: 'zener-bias',
    pageRef: 'Ch. 4 · Polarisation',
    title: {
      fr: 'Polarisation directe et inverse',
      ar: 'الانحياز المباشر والعكسي',
      en: 'Forward and Reverse Bias',
    },
    subtitle: {
      fr: 'Selon le sens du branchement, la même Zener fixe **$\\approx 0{,}7\\,\\text{V}$** (directe, comme une diode ordinaire) ou **$V_Z$** (inverse, son mode d’emploi normal).',
      ar: 'حسب اتجاه التوصيل، يثبّت زينر نفسه **$\\approx 0.7\\,\\text{V}$** (مباشر، مثل دايود عادي) أو **$V_Z$** (عكسي، نمط استعماله العادي).',
      en: 'Depending on how it is connected, the same Zener pins **$\\approx 0.7\\,\\text{V}$** (forward, like an ordinary diode) or **$V_Z$** (reverse, its normal mode of use).',
    },
    analogyTitle: { fr: 'Le même bassin, poussé dans un sens ou dans l’autre', ar: 'الحوض نفسه، مدفوعاً في اتجاه أو في الآخر', en: 'The Same Basin, Pushed One Way or the Other' },
    analogyText: {
      fr: 'Dans un sens, le déversoir est presque au ras du sol : l’eau passe dès $0{,}7\\,\\text{V}$. Dans l’autre sens, elle doit grimper jusqu’à $V_Z$. Dans les deux cas, le niveau ne dépasse pas le bord : c’est la résistance $R$ qui encaisse le reste de la pression.',
      ar: 'في اتجاه تكون فتحة الفائض على مستوى الأرض تقريباً: يمرّ الماء من $0.7\\,\\text{V}$. وفي الاتجاه الآخر يجب أن يصعد إلى $V_Z$. وفي الحالتين لا يتجاوز المستوى الحافّة: المقاومة $R$ هي التي تتحمّل بقية الضغط.',
      en: 'One way, the weir is almost at ground level: water flows from $0.7\\,\\text{V}$. The other way, it must climb to $V_Z$. Either way the level never exceeds the edge: the resistor $R$ takes the rest of the pressure.',
    },
    theory: [
      {
        fr: "### Polarisation directe\nAnode au $+$, cathode au $-$ : la Zener est **passante** comme n’importe quelle diode au silicium. $V_F \\approx 0{,}6$ à $0{,}8\\,\\text{V}$ selon le courant, et\n$$I = \\dfrac{E - V_F}{R}$$\n\n[Exemple : Zener $5{,}1\\,\\text{V}$ montée à l’endroit sur $12\\,\\text{V}$ via $1\\,\\text{k}\\Omega$ : $I = 11{,}3\\,\\text{mA}$ et seulement $0{,}7\\,\\text{V}$ à ses bornes.]\n\n[À retenir : en direct, une Zener n’est qu’une diode ordinaire.]",
        ar: "### الانحياز المباشر\nالمصعد إلى $+$ والمهبط إلى $-$: زينر **مارّ** مثل أي دايود سيليسيوم. $V_F \\approx 0.6$ إلى $0.8\\,\\text{V}$ حسب التيار، و\n$$I = \\dfrac{E - V_F}{R}$$\n\n[مثال : زينر $5{,}1\\,\\text{V}$ مركّبة مباشرةً على $12\\,\\text{V}$ عبر $1\\,\\text{k}\\Omega$: $I = 11{,}3\\,\\text{mA}$ و$0{,}7\\,\\text{V}$ فقط بين طرفيها.]\n\n[للتذكّر : في الاتجاه المباشر الزينر مجرّد دايود عادي.]",
        en: "### Forward bias\nAnode to $+$, cathode to $-$: the Zener **conducts** like any silicon diode. $V_F \\approx 0.6$ to $0.8\\,\\text{V}$ depending on the current, and\n$$I = \\dfrac{E - V_F}{R}$$\n\n[Example : a $5.1\\,\\text{V}$ Zener fitted forward on $12\\,\\text{V}$ through $1\\,\\text{k}\\Omega$: $I = 11.3\\,\\text{mA}$ and only $0.7\\,\\text{V}$ across it.]\n\n[Key point : forward-biased, a Zener is just an ordinary diode.]",
      },
      {
        fr: "### Polarisation inverse sous V_Z\nCathode au $+$, mais $|E| < V_Z$ : la diode est **bloquée**. Le courant de fuite (nA à µA) ne provoque qu’une chute négligeable dans $R$ : la diode reçoit toute la tension.\n\n[Exemple : Zener $5{,}1\\,\\text{V}$ en inverse sur $3\\,\\text{V}$ : elle bloque, et les $3\\,\\text{V}$ sont à ses bornes.]\n\n[À retenir : sous $V_Z$, la Zener est un circuit ouvert.]",
        ar: "### الانحياز العكسي تحت V_Z\nالمهبط إلى $+$ لكن $|E| < V_Z$: الدايود **محجوب**. تيار التسرّب (nA إلى µA) لا يسبّب إلا هبوطاً مهملاً في $R$: فيتلقّى الدايود كل الجهد.\n\n[مثال : زينر $5{,}1\\,\\text{V}$ عكسياً على $3\\,\\text{V}$: تحجب، والـ $3\\,\\text{V}$ كلها بين طرفيها.]\n\n[للتذكّر : تحت $V_Z$ الزينر دارة مفتوحة.]",
        en: "### Reverse bias below V_Z\nCathode to $+$, but $|E| < V_Z$: the diode is **blocked**. The leakage current (nA to µA) causes only a negligible drop across $R$: the diode receives the whole voltage.\n\n[Example : a $5.1\\,\\text{V}$ Zener reversed on $3\\,\\text{V}$: it blocks, and the full $3\\,\\text{V}$ is across it.]\n\n[Key point : below $V_Z$, the Zener is an open circuit.]",
      },
      {
        fr: "### Polarisation inverse au-delà de V_Z\nCathode au $+$ et $|E| > V_Z$ : la Zener **claque** et fixe sa tension. C’est le seul cas où elle sert de régulateur :\n$$I_Z = \\dfrac{|E| - V_Z}{R}$$\n\n[Exemple : même Zener en inverse sur $12\\,\\text{V}$ via $1\\,\\text{k}\\Omega$ : $V = 5{,}1\\,\\text{V}$ et $I_Z = 6{,}9\\,\\text{mA}$.]\n\n[À retenir : au-delà de $V_Z$, elle fixe sa tension ; la résistance prend le reste.]",
        ar: "### الانحياز العكسي بعد V_Z\nالمهبط إلى $+$ و $|E| > V_Z$: **ينهار** زينر ويثبّت جهده. وهي الحالة الوحيدة التي يعمل فيها منظّماً:\n$$I_Z = \\dfrac{|E| - V_Z}{R}$$\n\n[مثال : الزينر نفسها عكسياً على $12\\,\\text{V}$ عبر $1\\,\\text{k}\\Omega$: $V = 5{,}1\\,\\text{V}$ و$I_Z = 6{,}9\\,\\text{mA}$.]\n\n[للتذكّر : فوق $V_Z$ تثبّت جهدها؛ والمقاومة تأخذ الباقي.]",
        en: "### Reverse bias beyond V_Z\nCathode to $+$ and $|E| > V_Z$: the Zener **breaks down** and pins its voltage. This is the only case where it acts as a regulator:\n$$I_Z = \\dfrac{|E| - V_Z}{R}$$\n\n[Example : same Zener reversed on $12\\,\\text{V}$ through $1\\,\\text{k}\\Omega$: $V = 5.1\\,\\text{V}$ and $I_Z = 6.9\\,\\text{mA}$.]\n\n[Key point : above $V_Z$ it fixes its voltage; the resistor takes the rest.]",
      },
      {
        fr: "### Méthode de résolution\n1. **Supposer** un état (passante, bloquée ou Zener).\n2. **Remplacer** la diode par son modèle ($0{,}7\\,\\text{V}$, circuit ouvert ou $V_Z$).\n3. **Vérifier** la cohérence : courant dans le bon sens, tension compatible. Sinon, recommencer avec un autre état.\n\n[Note pédagogique : en alternatif, la Zener passe alternativement par les deux polarisations ; c’est la base de l’écrêteur (chapitre 9).]\n\n[Exemple : on suppose « Zener » et on trouve $I_Z < 0$ : l’hypothèse est fausse, la diode est en fait bloquée.]\n\n[À retenir : supposer, remplacer, vérifier : la méthode marche pour toutes les diodes.]",
        ar: "### طريقة الحلّ\n1. **افترض** حالة (مارّ، محجوب أو زينر).\n2. **استبدل** الدايود بنموذجه ($0.7\\,\\text{V}$، دارة مفتوحة أو $V_Z$).\n3. **تحقّق** من الانسجام: التيار في الاتجاه الصحيح والجهد متوافق. وإلا أعد بحالة أخرى.\n\n[ملاحظة تربوية : في المتناوب يمرّ زينر بالانحيازين بالتناوب؛ وهذا أساس القاصّ (الفصل 9).]\n\n[مثال : نفترض حالة « زينر » فنجد $I_Z < 0$: الفرضية خاطئة، والدايود في الواقع محجوب.]\n\n[للتذكّر : افترض، استبدل، تحقّق: الطريقة تصلح لكل الدايودات.]",
        en: "### Solving method\n1. **Assume** a state (conducting, blocked or Zener).\n2. **Replace** the diode with its model ($0.7\\,\\text{V}$, open circuit or $V_Z$).\n3. **Check** consistency: current in the right direction, compatible voltage. Otherwise start again with another state.\n\n[Teaching note: with AC, the Zener goes through both biases in turn; this is the basis of the clipper (chapter 9).]\n\n[Example : you assume “Zener” and get $I_Z < 0$: the guess is wrong, the diode is actually blocked.]\n\n[Key point : assume, replace, check: the method works for every diode.]",
      },
    ],
    formula: '$\\text{directe : } I = \\dfrac{E - 0{,}7}{R} \\quad \\cdot \\quad \\text{inverse : } I_Z = \\dfrac{|E| - V_Z}{R} \\;\\; (|E| > V_Z)$',
    formulaVars: [
      { symbol: '$V_F$', meaning: { fr: 'Tension directe (≈ 0,7 V)', ar: 'الجهد المباشر (≈ 0.7 V)', en: 'Forward voltage (≈ 0.7 V)' }, unit: '$\\text{V}$' },
      { symbol: '$E$', meaning: { fr: 'Source (signe = sens de branchement)', ar: 'المصدر (الإشارة = اتجاه التوصيل)', en: 'Source (sign = connection direction)' }, unit: '$\\text{V}$' },
      { symbol: '$V_Z$', meaning: { fr: 'Tension Zener', ar: 'جهد زينر', en: 'Zener voltage' }, unit: '$\\text{V}$' },
    ],
    examples: [
      {
        id: 'forward',
        pageRef: 'Ex. 4.1',
        title: { fr: 'Zener en direct sous 5 V', ar: 'زينر مباشر تحت 5 V', en: 'Forward-Biased Zener on 5 V' },
        summary: {
          fr: 'Anode au $+5\\,\\text{V}$ via $470\\,\\Omega$ : la Zener conduit comme une diode normale, $V_{AK} \\approx 0{,}71\\,\\text{V}$ et $I \\approx 9{,}1\\,\\text{mA}$.',
          ar: 'المصعد إلى $+5\\,\\text{V}$ عبر $470\\,\\Omega$: يمرّر زينر مثل دايود عادي، $V_{AK} \\approx 0.71\\,\\text{V}$ و $I \\approx 9.1\\,\\text{mA}$.',
          en: 'Anode to $+5\\,\\text{V}$ through $470\\,\\Omega$: the Zener conducts like a normal diode, $V_{AK} \\approx 0.71\\,\\text{V}$ and $I \\approx 9.1\\,\\text{mA}$.',
        },
        howItWorks: {
          fr: '1. **Hypothèse** : diode passante, $V_F \\approx 0{,}7\\,\\text{V}$.\n2. **Courant** : $I = (5 - 0{,}71)/470 \\approx 9{,}1\\,\\text{mA}$, positif : hypothèse vérifiée.\n3. **Conclusion** : la valeur $V_Z$ ne joue **aucun rôle** dans ce sens.',
          ar: '1. **الفرضية**: الدايود مارّ، $V_F \\approx 0.7\\,\\text{V}$.\n2. **التيار**: $I = (5 - 0.71)/470 \\approx 9.1\\,\\text{mA}$، موجب: تحقّقت الفرضية.\n3. **الخلاصة**: القيمة $V_Z$ **لا دور لها** في هذا الاتجاه.',
          en: '1. **Assumption**: diode conducting, $V_F \\approx 0.7\\,\\text{V}$.\n2. **Current**: $I = (5 - 0.71)/470 \\approx 9.1\\,\\text{mA}$, positive: assumption confirmed.\n3. **Conclusion**: the value of $V_Z$ plays **no role** in this direction.',
        },
        components: ['E = +5 V', 'R = 470 Ω', 'Zener 5.1 V'],
      },
      {
        id: 'reverse',
        pageRef: 'Ex. 4.2',
        title: { fr: 'Même Zener retournée sous 9 V', ar: 'زينر نفسه مقلوباً تحت 9 V', en: 'Same Zener Reversed on 9 V' },
        summary: {
          fr: 'Cathode au $+9\\,\\text{V}$ via $470\\,\\Omega$ : $9\\,\\text{V} > V_Z$, la diode claque et fixe $\\approx 5{,}0\\,\\text{V}$ avec $I_Z \\approx 8{,}4\\,\\text{mA}$.',
          ar: 'المهبط إلى $+9\\,\\text{V}$ عبر $470\\,\\Omega$: $9\\,\\text{V} > V_Z$ فينهار الدايود ويثبّت $\\approx 5.0\\,\\text{V}$ مع $I_Z \\approx 8.4\\,\\text{mA}$.',
          en: 'Cathode to $+9\\,\\text{V}$ through $470\\,\\Omega$: $9\\,\\text{V} > V_Z$, the diode breaks down and pins $\\approx 5.0\\,\\text{V}$ with $I_Z \\approx 8.4\\,\\text{mA}$.',
        },
        howItWorks: {
          fr: '- **Hypothèse** : zone Zener, $V_R \\approx 5{,}1\\,\\text{V}$.\n- **Courant** : $I_Z = (9 - 5{,}04)/470 \\approx 8{,}4\\,\\text{mA}$, positif : hypothèse vérifiée.\n- La tension est un peu inférieure à $5{,}1\\,\\text{V}$ car $I_Z$ est plus faible que le courant d’essai : effet de $r_z$.\n- Basculez $E$ entre $+5$ et $-9\\,\\text{V}$ pour voir le point sauter d’une branche de la courbe à l’autre.',
          ar: '- **الفرضية**: منطقة زينر، $V_R \\approx 5.1\\,\\text{V}$.\n- **التيار**: $I_Z = (9 - 5.04)/470 \\approx 8.4\\,\\text{mA}$، موجب: تحقّقت الفرضية.\n- الجهد أقلّ قليلاً من $5.1\\,\\text{V}$ لأن $I_Z$ أضعف من تيار الاختبار: أثر $r_z$.\n- بدّل $E$ بين $+5$ و $-9\\,\\text{V}$ لترى النقطة تقفز من فرع إلى آخر في المنحنى.',
          en: '- **Assumption**: Zener region, $V_R \\approx 5.1\\,\\text{V}$.\n- **Current**: $I_Z = (9 - 5.04)/470 \\approx 8.4\\,\\text{mA}$, positive: assumption confirmed.\n- The voltage is slightly below $5.1\\,\\text{V}$ because $I_Z$ is lower than the test current: effect of $r_z$.\n- Toggle $E$ between $+5$ and $-9\\,\\text{V}$ to see the point jump from one branch of the curve to the other.',
        },
        components: ['E = −9 V', 'R = 470 Ω', 'Zener 5.1 V'],
      },
    ],
    prediction: {
      question: {
        fr: 'Une Zener $12\\,\\text{V}$ est montée **en direct** sur $5\\,\\text{V}$ avec $1\\,\\text{k}\\Omega$. Quelle tension mesure-t-on à ses bornes ?',
        ar: 'زينر $12\\,\\text{V}$ مركّب **مباشرة** على $5\\,\\text{V}$ مع $1\\,\\text{k}\\Omega$. ما الجهد المقيس بين طرفيه؟',
        en: 'A $12\\,\\text{V}$ Zener is fitted **forward** on $5\\,\\text{V}$ with $1\\,\\text{k}\\Omega$. What voltage is measured across it?',
      },
      options: [
        { fr: '≈ 0,7 V', ar: '≈ 0.7 V', en: '≈ 0.7 V' },
        { fr: '5 V', ar: '5 V', en: '5 V' },
        { fr: '12 V', ar: '12 V', en: '12 V' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : ≈ 0,7 V.** En direct, toute Zener se comporte comme une diode ordinaire, quelle que soit sa tension $V_Z$. Le courant vaut $(5 - 0{,}7)/1\\,\\text{k}\\Omega \\approx 4{,}3\\,\\text{mA}$.',
        ar: '**الجواب: ≈ 0.7 V.** في الاتجاه المباشر يتصرّف كل زينر كدايود عادي مهما كان $V_Z$. والتيار $(5 - 0.7)/1\\,\\text{k}\\Omega \\approx 4.3\\,\\text{mA}$.',
        en: '**Answer: ≈ 0.7 V.** Forward biased, any Zener behaves like an ordinary diode, whatever its $V_Z$. The current is $(5 - 0.7)/1\\,\\text{k}\\Omega \\approx 4.3\\,\\text{mA}$.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Faites mesurer une Zener en mode « diode » du multimètre dans les deux sens : $\\approx 0{,}7\\,\\text{V}$ dans un sens, « OL » dans l’autre. Le multimètre (≈ $3\\,\\text{V}$) ne peut pas faire claquer une Zener de $5{,}1\\,\\text{V}$ : ce test ne permet pas de lire $V_Z$.',
      ar: '**نصيحة تربوية.** اطلب قياس زينر بنمط « الدايود » في متعدّد القياس في الاتجاهين: $\\approx 0.7\\,\\text{V}$ في اتجاه و « OL » في الآخر. لا يستطيع الجهاز (≈ $3\\,\\text{V}$) إحداث انهيار زينر $5.1\\,\\text{V}$: فهذا الاختبار لا يسمح بقراءة $V_Z$.',
      en: '**Teaching tip.** Have students test a Zener in the multimeter’s “diode” mode both ways: $\\approx 0.7\\,\\text{V}$ one way, “OL” the other. The meter (≈ $3\\,\\text{V}$) cannot break down a $5.1\\,\\text{V}$ Zener: this test does not read $V_Z$.',
    },
  },

  // ------------------------------------------------------------------ 5
  {
    id: 5,
    slug: 'zener-regulation',
    pageRef: 'Ch. 5 · Régulation',
    title: {
      fr: 'Régulation de tension : le régulateur shunt',
      ar: 'تنظيم الجهد: المنظّم التفرّعي',
      en: 'Voltage Regulation: the Shunt Regulator',
    },
    subtitle: {
      fr: 'Une résistance série et une Zener en parallèle sur la charge forment le **régulateur le plus simple** : la Zener absorbe les variations de courant pour garder $V_{out} \\approx V_Z$.',
      ar: 'مقاومة على التوالي وزينر على التوازي مع الحمل يشكّلان **أبسط منظّم**: يمتصّ زينر تغيّرات التيار ليحافظ على $V_{out} \\approx V_Z$.',
      en: 'A series resistor and a Zener in parallel with the load form the **simplest regulator**: the Zener absorbs current changes to keep $V_{out} \\approx V_Z$.',
    },
    analogyTitle: { fr: 'Le niveau constant du château d’eau', ar: 'المستوى الثابت لبرج الماء', en: 'The Constant Level of a Water Tower' },
    analogyText: {
      fr: 'Le réservoir alimente les maisons (la charge) et déborde par le trop-plein (la Zener).\n\n- Si les maisons consomment plus, il déborde moins, mais le niveau ne bouge pas.\n- Si le débit d’arrivée augmente, il déborde plus, le niveau ne bouge toujours pas.\n- Le niveau ne baisse que si **plus rien ne déborde** : la régulation est alors perdue.',
      ar: 'يغذّي الخزّان المنازل (الحمل) ويفيض عبر فتحة الفائض (زينر).\n\n- إذا استهلكت المنازل أكثر يقلّ الفيض، لكن المستوى لا يتغيّر.\n- وإذا ازداد تدفق الوصول يزداد الفيض، ويبقى المستوى ثابتاً.\n- ولا ينخفض المستوى إلا إذا **توقّف الفيض تماماً**: عندها يضيع التنظيم.',
      en: 'The tank feeds the houses (the load) and spills through the overflow (the Zener).\n\n- If the houses draw more, less spills, but the level does not move.\n- If the inflow increases, more spills, and the level still does not move.\n- The level only drops when **nothing spills any more**: regulation is then lost.',
    },
    theory: [
      {
        fr: "### Le montage\n$V_{in}$ → résistance $R$ → nœud de sortie, sur lequel sont branchées en parallèle la Zener (cathode en haut) et la charge $R_L$. La loi des nœuds donne :\n$$I_R = I_Z + I_L \\qquad I_R = \\dfrac{V_{in} - V_Z}{R}$$\n\n[Exemple : $V_{in} = 12\\,\\text{V}$, $R = 220\\,\\Omega$, Zener $5{,}1\\,\\text{V}$, charge de $20\\,\\text{mA}$ : $I_R = 31{,}4\\,\\text{mA}$, donc $I_Z = 11{,}4\\,\\text{mA}$.]\n\n[À retenir : $I_R$ se partage entre la Zener et la charge.]",
        ar: "### التركيب\n$V_{in}$ ← المقاومة $R$ ← عقدة الخرج، الموصول بها على التوازي زينر (المهبط في الأعلى) والحمل $R_L$. يعطي قانون العُقد:\n$$I_R = I_Z + I_L \\qquad I_R = \\dfrac{V_{in} - V_Z}{R}$$\n\n[مثال : $V_{in} = 12\\,\\text{V}$ و$R = 220\\,\\Omega$ وزينر $5{,}1\\,\\text{V}$ وحمل $20\\,\\text{mA}$: $I_R = 31{,}4\\,\\text{mA}$، إذن $I_Z = 11{,}4\\,\\text{mA}$.]\n\n[للتذكّر : $I_R$ يُقسَم بين الزينر والحمل.]",
        en: "### The circuit\n$V_{in}$ → resistor $R$ → output node, to which the Zener (cathode up) and the load $R_L$ are connected in parallel. The current law gives:\n$$I_R = I_Z + I_L \\qquad I_R = \\dfrac{V_{in} - V_Z}{R}$$\n\n[Example : $V_{in} = 12\\,\\text{V}$, $R = 220\\,\\Omega$, $5.1\\,\\text{V}$ Zener, $20\\,\\text{mA}$ load: $I_R = 31.4\\,\\text{mA}$, so $I_Z = 11.4\\,\\text{mA}$.]\n\n[Key point : $I_R$ splits between the Zener and the load.]",
      },
      {
        fr: "### Régulation de ligne\nSi $V_{in}$ varie, $I_R$ varie, mais c’est la Zener qui absorbe la différence. La sortie ne bouge que dans le rapport :\n$$\\dfrac{\\Delta V_{out}}{\\Delta V_{in}} \\approx \\dfrac{r_z \\parallel R_L}{R + r_z \\parallel R_L} \\approx \\dfrac{r_z}{R}$$\nAvec $r_z = 5\\,\\Omega$ et $R = 220\\,\\Omega$, une ondulation de $1\\,\\text{V}$ devient environ $20\\,\\text{mV}$.\n\n[À retenir : régulation de ligne ≈ $r_z / R$ : $R$ grande et $r_z$ faible = sortie stable.]",
        ar: "### تنظيم الخط\nإذا تغيّر $V_{in}$ يتغيّر $I_R$، لكن زينر هو الذي يمتصّ الفرق. ولا يتحرّك الخرج إلا بالنسبة:\n$$\\dfrac{\\Delta V_{out}}{\\Delta V_{in}} \\approx \\dfrac{r_z \\parallel R_L}{R + r_z \\parallel R_L} \\approx \\dfrac{r_z}{R}$$\nمع $r_z = 5\\,\\Omega$ و $R = 220\\,\\Omega$ يصبح تموّج $1\\,\\text{V}$ نحو $20\\,\\text{mV}$.\n\n[للتذكّر : تنظيم الخط ≈ $r_z / R$: $R$ كبيرة و$r_z$ صغيرة = خرج ثابت.]",
        en: "### Line regulation\nIf $V_{in}$ changes, $I_R$ changes, but the Zener absorbs the difference. The output only moves in the ratio:\n$$\\dfrac{\\Delta V_{out}}{\\Delta V_{in}} \\approx \\dfrac{r_z \\parallel R_L}{R + r_z \\parallel R_L} \\approx \\dfrac{r_z}{R}$$\nWith $r_z = 5\\,\\Omega$ and $R = 220\\,\\Omega$, a $1\\,\\text{V}$ ripple becomes about $20\\,\\text{mV}$.\n\n[Key point : line regulation ≈ $r_z / R$: large $R$ and small $r_z$ = steady output.]",
      },
      {
        fr: "### Régulation de charge\nSi la charge demande plus de courant, $I_Z$ diminue d’autant ($I_R$ reste presque constant). La sortie baisse de $r_z \\cdot \\Delta I_L$. La limite est atteinte quand $I_Z$ tombe sous $I_{ZK}$ : au-delà, la sortie s’effondre.\n\n[Exemple : $r_z = 5\\,\\Omega$ : la charge passe de $10$ à $20\\,\\text{mA}$, la sortie ne baisse que de $50\\,\\text{mV}$.]\n\n[À retenir : tant que $I_Z$ reste au-dessus de $I_{ZK}$, la sortie tient.]",
        ar: "### تنظيم الحمل\nإذا طلب الحمل تياراً أكبر ينقص $I_Z$ بالقدر نفسه (يبقى $I_R$ شبه ثابت). وينخفض الخرج بـ $r_z \\cdot \\Delta I_L$. ويُبلغ الحدّ عندما ينزل $I_Z$ تحت $I_{ZK}$: بعدها ينهار الخرج.\n\n[مثال : $r_z = 5\\,\\Omega$: يمرّ الحمل من $10$ إلى $20\\,\\text{mA}$ فلا ينخفض الخرج إلا $50\\,\\text{mV}$.]\n\n[للتذكّر : ما دام $I_Z$ فوق $I_{ZK}$ يبقى الخرج ثابتاً.]",
        en: "### Load regulation\nIf the load draws more current, $I_Z$ drops by the same amount ($I_R$ stays almost constant). The output falls by $r_z \\cdot \\Delta I_L$. The limit is reached when $I_Z$ falls below $I_{ZK}$: beyond that, the output collapses.\n\n[Example : $r_z = 5\\,\\Omega$: the load goes from $10$ to $20\\,\\text{mA}$, the output only drops $50\\,\\text{mV}$.]\n\n[Key point : as long as $I_Z$ stays above $I_{ZK}$, the output holds.]",
      },
      {
        fr: "### Limites\nLe régulateur shunt gaspille de l’énergie : $I_R$ circule **en permanence**, même sans charge. Il convient aux faibles courants (références, polarisations, quelques dizaines de mA). Au-delà, on ajoute un transistor (chapitre 10) ou on utilise un régulateur intégré.\n\n[Note pédagogique : le nom « shunt » vient de la Zener branchée en dérivation, en parallèle sur la charge.]\n\n[Exemple : le montage ci-dessus tire $31{,}4\\,\\text{mA}$ sous $12\\,\\text{V}$, soit $0{,}38\\,\\text{W}$, même charge débranchée.]\n\n[À retenir : shunt = simple et robuste, mais il gaspille en permanence.]",
        ar: "### الحدود\nيهدر المنظّم التفرّعي الطاقة: يمرّ $I_R$ **باستمرار** حتى بدون حمل. وهو مناسب للتيارات الضعيفة (المراجع، الانحيازات، بضع عشرات من mA). وما زاد عن ذلك نضيف ترانزستوراً (الفصل 10) أو نستعمل منظّماً مدمجاً.\n\n[ملاحظة تربوية : تسمية « تفرّعي » (shunt) تأتي من كون زينر موصولاً على التفرّع، على التوازي مع الحمل.]\n\n[مثال : التركيب السابق يسحب $31{,}4\\,\\text{mA}$ تحت $12\\,\\text{V}$، أي $0{,}38\\,\\text{W}$ حتى دون حمل.]\n\n[للتذكّر : التفرّعي = بسيط ومتين، لكنه يهدر الطاقة باستمرار.]",
        en: "### Limits\nThe shunt regulator wastes energy: $I_R$ flows **all the time**, even with no load. It suits low currents (references, biasing, a few tens of mA). Beyond that, a transistor is added (chapter 10) or an integrated regulator is used.\n\n[Teaching note: the name “shunt” comes from the Zener being connected in parallel with the load.]\n\n[Example : the circuit above draws $31.4\\,\\text{mA}$ from $12\\,\\text{V}$, i.e. $0.38\\,\\text{W}$, even with no load.]\n\n[Key point : shunt = simple and robust, but it wastes power all the time.]",
      },
    ],
    formula: '$I_R = \\dfrac{V_{in} - V_Z}{R} \\quad \\cdot \\quad I_Z = I_R - I_L \\quad \\cdot \\quad \\dfrac{\\Delta V_{out}}{\\Delta V_{in}} \\approx \\dfrac{r_z}{R}$',
    formulaVars: [
      { symbol: '$I_R$', meaning: { fr: 'Courant dans la résistance série', ar: 'التيار في المقاومة التسلسلية', en: 'Current in the series resistor' }, unit: '$\\text{A}$' },
      { symbol: '$I_L$', meaning: { fr: 'Courant de charge $V_Z / R_L$', ar: 'تيار الحمل $V_Z / R_L$', en: 'Load current $V_Z / R_L$' }, unit: '$\\text{A}$' },
      { symbol: '$r_z$', meaning: { fr: 'Résistance dynamique de la Zener', ar: 'المقاومة الديناميكية لزينر', en: 'Zener dynamic resistance' }, unit: '$\\Omega$' },
    ],
    examples: [
      {
        id: 'line-reg',
        pageRef: 'Ex. 5.1',
        title: { fr: 'Régulateur 12 V → 5,1 V', ar: 'منظّم 12 V ← 5.1 V', en: '12 V → 5.1 V Regulator' },
        summary: {
          fr: '$V_{in} = 12\\,\\text{V}$, $R = 220\\,\\Omega$, charge $470\\,\\Omega$ : $V_{out} \\approx 5{,}10\\,\\text{V}$, $I_R \\approx 31\\,\\text{mA}$ dont $\\approx 11\\,\\text{mA}$ pour la charge et $\\approx 20\\,\\text{mA}$ pour la Zener.',
          ar: '$V_{in} = 12\\,\\text{V}$، $R = 220\\,\\Omega$، حمل $470\\,\\Omega$: $V_{out} \\approx 5.10\\,\\text{V}$، $I_R \\approx 31\\,\\text{mA}$ منها $\\approx 11\\,\\text{mA}$ للحمل و $\\approx 20\\,\\text{mA}$ لزينر.',
          en: '$V_{in} = 12\\,\\text{V}$, $R = 220\\,\\Omega$, $470\\,\\Omega$ load: $V_{out} \\approx 5.10\\,\\text{V}$, $I_R \\approx 31\\,\\text{mA}$ of which $\\approx 11\\,\\text{mA}$ goes to the load and $\\approx 20\\,\\text{mA}$ to the Zener.',
        },
        howItWorks: {
          fr: '1. $I_R = (12 - 5{,}1)/220 \\approx 31\\,\\text{mA}$.\n2. $I_L = 5{,}1/470 \\approx 10{,}9\\,\\text{mA}$.\n3. $I_Z = 31{,}4 - 10{,}9 \\approx 20{,}5\\,\\text{mA}$.\n4. **Sans la Zener**, le pont diviseur donnerait $8{,}2\\,\\text{V}$.\n\nSur le graphe $V_{out}(V_{in})$ : la sortie suit l’entrée jusqu’à $\\approx 7{,}5\\,\\text{V}$, puis reste plate. Le simulateur indique qu’un volt de plus à l’entrée ne déplace la sortie que d’environ $22\\,\\text{mV}$.',
          ar: '1. $I_R = (12 - 5.1)/220 \\approx 31\\,\\text{mA}$.\n2. $I_L = 5.1/470 \\approx 10.9\\,\\text{mA}$.\n3. $I_Z = 31.4 - 10.9 \\approx 20.5\\,\\text{mA}$.\n4. **بدون زينر** يعطي مقسّم الجهد $8.2\\,\\text{V}$.\n\nعلى المنحنى $V_{out}(V_{in})$: يتبع الخرج الدخل حتى $\\approx 7.5\\,\\text{V}$ ثم يستوي. ويبيّن المحاكي أن فولتاً إضافياً في الدخل لا يحرّك الخرج إلا بنحو $22\\,\\text{mV}$.',
          en: '1. $I_R = (12 - 5.1)/220 \\approx 31\\,\\text{mA}$.\n2. $I_L = 5.1/470 \\approx 10.9\\,\\text{mA}$.\n3. $I_Z = 31.4 - 10.9 \\approx 20.5\\,\\text{mA}$.\n4. **Without the Zener**, the divider would give $8.2\\,\\text{V}$.\n\nOn the $V_{out}(V_{in})$ plot, the output follows the input up to $\\approx 7.5\\,\\text{V}$, then stays flat. The simulator shows that one extra volt at the input moves the output by only about $22\\,\\text{mV}$.',
        },
        components: ['V_in = 12 V', 'R = 220 Ω', 'R_L = 470 Ω', 'Zener 5.1 V'],
      },
      {
        id: 'load-reg',
        pageRef: 'Ex. 5.2',
        title: { fr: 'Jusqu’où peut-on charger ?', ar: 'إلى أيّ حدّ يمكن التحميل؟', en: 'How Much Load Can It Take?' },
        summary: {
          fr: 'Même montage, mais on fait varier la charge : tant que $I_L < I_R - I_{ZK} \\approx 30\\,\\text{mA}$, la sortie reste vers $5{,}1\\,\\text{V}$. Au-delà, elle s’effondre.',
          ar: 'التركيب نفسه لكن نغيّر الحمل: ما دام $I_L < I_R - I_{ZK} \\approx 30\\,\\text{mA}$ يبقى الخرج قرب $5.1\\,\\text{V}$. وبعد ذلك ينهار.',
          en: 'Same circuit, but the load is varied: as long as $I_L < I_R - I_{ZK} \\approx 30\\,\\text{mA}$, the output stays near $5.1\\,\\text{V}$. Beyond that, it collapses.',
        },
        howItWorks: {
          fr: '- Le graphe montre $V_{out}$ et $I_Z$ en fonction du courant de charge.\n- $I_Z$ diminue en ligne droite : la Zener **cède** son courant à la charge.\n- Quand $I_Z$ atteint le coude, la sortie plonge : la charge consomme plus que ce que $R$ peut fournir.\n- Entre vide et $470\\,\\Omega$, la sortie ne baisse que de $\\approx 53\\,\\text{mV}$.',
          ar: '- يُظهر المنحنى $V_{out}$ و $I_Z$ بدلالة تيار الحمل.\n- ينقص $I_Z$ في خط مستقيم: **يتنازل** زينر عن تياره للحمل.\n- وعندما يبلغ $I_Z$ المنعطف يهوي الخرج: يستهلك الحمل أكثر مما تستطيع $R$ توفيره.\n- بين اللاحمل و $470\\,\\Omega$ لا ينخفض الخرج إلا بـ $\\approx 53\\,\\text{mV}$.',
          en: '- The plot shows $V_{out}$ and $I_Z$ versus the load current.\n- $I_Z$ falls in a straight line: the Zener **hands over** its current to the load.\n- When $I_Z$ reaches the knee, the output dives: the load draws more than $R$ can supply.\n- Between no load and $470\\,\\Omega$, the output drops by only $\\approx 53\\,\\text{mV}$.',
        },
        components: ['V_in = 12 V', 'R = 220 Ω', 'I_L : 0 → 40 mA'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans le régulateur shunt, on débranche la charge. Que devient le courant dans la Zener ?',
        ar: 'في المنظّم التفرّعي نفصل الحمل. ماذا يصبح التيار في زينر؟',
        en: 'In the shunt regulator, the load is disconnected. What happens to the Zener current?',
      },
      options: [
        { fr: 'Il s’annule', ar: 'ينعدم', en: 'It drops to zero' },
        { fr: 'Il ne change pas', ar: 'لا يتغيّر', en: 'It does not change' },
        { fr: 'Il augmente : la Zener reçoit tout $I_R$', ar: 'يزداد: يتلقّى زينر كل $I_R$', en: 'It increases: the Zener receives all of $I_R$' },
      ],
      correctIndex: 2,
      explanation: {
        fr: '**Réponse : il augmente.** $I_R$ reste fixé par $(V_{in} - V_Z)/R$ ; sans charge, tout ce courant passe par la Zener. C’est le cas le plus défavorable pour sa dissipation (chapitre 7).',
        ar: '**الجواب: يزداد.** يبقى $I_R$ محدّداً بـ $(V_{in} - V_Z)/R$؛ وبدون حمل يمرّ كل هذا التيار عبر زينر. إنها أسوأ حالة لتبديده (الفصل 7).',
        en: '**Answer: it increases.** $I_R$ is still set by $(V_{in} - V_Z)/R$; without a load, all of it goes through the Zener. This is the worst case for its dissipation (chapter 7).',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Alimentez le montage avec un transformateur, un pont et un condensateur : l’oscilloscope montre une ondulation de plusieurs volts à l’entrée et presque plus rien à la sortie. Mesurez le rapport pour retrouver $r_z/R$.',
      ar: '**نصيحة تربوية.** غذِّ التركيب بمحوّل وجسر ومكثف: يُظهر راسم الإشارة تموّجاً من عدّة فولتات في الدخل ولا شيء تقريباً في الخرج. قِس النسبة لتجد $r_z/R$.',
      en: '**Teaching tip.** Feed the circuit from a transformer, a bridge and a capacitor: the oscilloscope shows several volts of ripple at the input and almost nothing at the output. Measure the ratio to recover $r_z/R$.',
    },
  },

  // ------------------------------------------------------------------ 6
  {
    id: 6,
    slug: 'zener-resistor-design',
    pageRef: 'Ch. 6 · Calcul de R',
    title: {
      fr: 'Calculs de polarisation : choisir la résistance de limitation',
      ar: 'حسابات الانحياز: اختيار مقاومة التحديد',
      en: 'Bias Calculations: Choosing the Limiting Resistor',
    },
    subtitle: {
      fr: 'La résistance $R$ doit garantir **assez de courant** pour la Zener dans le pire cas bas ($V_{in}$ min, charge max) et **pas trop** dans le pire cas haut ($V_{in}$ max, charge min). Ces deux conditions définissent une **fenêtre** $[R_{min} ; R_{max}]$.',
      ar: 'يجب أن تضمن المقاومة $R$ **تياراً كافياً** لزينر في أسوأ حالة دنيا ($V_{in}$ أدنى، حمل أقصى) و**غير مفرط** في أسوأ حالة قصوى ($V_{in}$ أقصى، حمل أدنى). يحدّد هذان الشرطان **نافذة** $[R_{min} ; R_{max}]$.',
      en: 'The resistor $R$ must guarantee **enough current** for the Zener in the low worst case ($V_{in}$ min, max load) and **not too much** in the high worst case ($V_{in}$ max, min load). These two conditions define a **window** $[R_{min} ; R_{max}]$.',
    },
    analogyTitle: { fr: 'Le diamètre du tuyau d’arrivée', ar: 'قطر أنبوب الوصول', en: 'The Diameter of the Inlet Pipe' },
    analogyText: {
      fr: 'Trop étroit, le tuyau ne remplit plus le réservoir quand la pression est basse et que les maisons consomment beaucoup : le trop-plein s’arrête. Trop large, il envoie un torrent dans le trop-plein quand la pression est haute et que personne ne consomme : le déversoir est submergé.',
      ar: 'إذا كان الأنبوب ضيّقاً جداً لا يملأ الخزّان عندما يكون الضغط منخفضاً والمنازل تستهلك كثيراً: فيتوقّف الفيض. وإذا كان عريضاً جداً يرسل سيلاً في فتحة الفائض عندما يكون الضغط مرتفعاً ولا أحد يستهلك: فتُغمر الفتحة.',
      en: 'Too narrow, the pipe no longer fills the tank when the pressure is low and the houses draw a lot: the overflow stops. Too wide, it sends a torrent over the weir when the pressure is high and nobody draws anything: the weir is swamped.',
    },
    theory: [
      {
        fr: "### Pire cas bas → R_max\nLa Zener doit garder au moins $I_{Z,min}$ (≥ $I_{ZK}$) quand l’entrée est minimale et la charge maximale :\n$$R_{max} = \\dfrac{V_{in,min} - V_Z}{I_{L,max} + I_{Z,min}}$$\n\n[Exemple : $V_{in}$ de $10$ à $14\\,\\text{V}$, Zener $5{,}1\\,\\text{V}$, $I_{L,max} = 20\\,\\text{mA}$, $I_{Z,min} = 5\\,\\text{mA}$ : $R_{max} = 4{,}9 / 0{,}025 = 196\\,\\Omega$.]\n\n[À retenir : $R_{max}$ garantit que la Zener reste en régulation dans le pire cas bas.]",
        ar: "### أسوأ حالة دنيا ← R_max\nيجب أن يحتفظ زينر على الأقل بـ $I_{Z,min}$ (≥ $I_{ZK}$) عندما يكون الدخل أدنى والحمل أقصى:\n$$R_{max} = \\dfrac{V_{in,min} - V_Z}{I_{L,max} + I_{Z,min}}$$\n\n[مثال : $V_{in}$ من $10$ إلى $14\\,\\text{V}$ وزينر $5{,}1\\,\\text{V}$ و$I_{L,max} = 20\\,\\text{mA}$ و$I_{Z,min} = 5\\,\\text{mA}$: $R_{max} = 4{,}9 / 0{,}025 = 196\\,\\Omega$.]\n\n[للتذكّر : $R_{max}$ تضمن بقاء الزينر في التنظيم في أسوأ حالة دنيا.]",
        en: "### Low worst case → R_max\nThe Zener must keep at least $I_{Z,min}$ (≥ $I_{ZK}$) when the input is minimum and the load maximum:\n$$R_{max} = \\dfrac{V_{in,min} - V_Z}{I_{L,max} + I_{Z,min}}$$\n\n[Example : $V_{in}$ from $10$ to $14\\,\\text{V}$, $5.1\\,\\text{V}$ Zener, $I_{L,max} = 20\\,\\text{mA}$, $I_{Z,min} = 5\\,\\text{mA}$: $R_{max} = 4.9 / 0.025 = 196\\,\\Omega$.]\n\n[Key point : $R_{max}$ keeps the Zener regulating in the low worst case.]",
      },
      {
        fr: "### Pire cas haut → R_min\nLa Zener ne doit pas dépasser $I_{ZM} = P_{Z,max}/V_Z$ quand l’entrée est maximale et la charge minimale (souvent débranchée) :\n$$R_{min} = \\dfrac{V_{in,max} - V_Z}{I_{L,min} + I_{ZM}}$$\n\n[Exemple : même montage, Zener $0{,}5\\,\\text{W}$ ($I_{ZM} \\approx 98\\,\\text{mA}$), charge débranchée : $R_{min} = 8{,}9 / 0{,}098 \\approx 91\\,\\Omega$.]\n\n[À retenir : $R_{min}$ garantit que la Zener ne grille pas dans le pire cas haut.]",
        ar: "### أسوأ حالة قصوى ← R_min\nيجب ألا يتجاوز زينر $I_{ZM} = P_{Z,max}/V_Z$ عندما يكون الدخل أقصى والحمل أدنى (غالباً مفصولاً):\n$$R_{min} = \\dfrac{V_{in,max} - V_Z}{I_{L,min} + I_{ZM}}$$\n\n[مثال : التركيب نفسه، زينر $0{,}5\\,\\text{W}$ ($I_{ZM} \\approx 98\\,\\text{mA}$) ودون حمل: $R_{min} = 8{,}9 / 0{,}098 \\approx 91\\,\\Omega$.]\n\n[للتذكّر : $R_{min}$ تضمن ألّا تحترق الزينر في أسوأ حالة عليا.]",
        en: "### High worst case → R_min\nThe Zener must not exceed $I_{ZM} = P_{Z,max}/V_Z$ when the input is maximum and the load minimum (often disconnected):\n$$R_{min} = \\dfrac{V_{in,max} - V_Z}{I_{L,min} + I_{ZM}}$$\n\n[Example : same circuit, $0.5\\,\\text{W}$ Zener ($I_{ZM} \\approx 98\\,\\text{mA}$), no load: $R_{min} = 8.9 / 0.098 \\approx 91\\,\\Omega$.]\n\n[Key point : $R_{min}$ keeps the Zener from burning in the high worst case.]",
      },
      {
        fr: "### Choisir dans la fenêtre\nOn prend une valeur normalisée (E12) **un peu sous $R_{max}$** : c’est elle qui gaspille le moins de courant tout en gardant une marge. Si $R_{min} > R_{max}$, **aucune** résistance ne convient : il faut une Zener plus puissante, une entrée moins variable ou un transistor ballast.\n\n[Exemple : fenêtre de $91$ à $196\\,\\Omega$ : on prend $180\\,\\Omega$. Vérification : $7{,}2\\,\\text{mA}$ de Zener au pire bas, $49\\,\\text{mA}$ au pire haut.]\n\n[À retenir : valeur E12 juste sous $R_{max}$, puis on revérifie les deux pires cas.]",
        ar: "### الاختيار داخل النافذة\nنأخذ قيمة معيارية (E12) **أقلّ قليلاً من $R_{max}$**: فهي التي تهدر أقلّ تيار مع الحفاظ على هامش. وإذا كان $R_{min} > R_{max}$ فلا تناسب **أيّ** مقاومة: يلزم زينر أقوى أو دخل أقلّ تغيّراً أو ترانزستور تمرير.\n\n[مثال : النافذة من $91$ إلى $196\\,\\Omega$: نأخذ $180\\,\\Omega$. تحقّق: $7{,}2\\,\\text{mA}$ في الزينر في أسوأ حالة دنيا، و$49\\,\\text{mA}$ في أسوأ حالة عليا.]\n\n[للتذكّر : قيمة E12 تحت $R_{max}$ مباشرة، ثم نعيد التحقّق من الحالتين القصويين.]",
        en: "### Picking inside the window\nTake a standard value (E12) **slightly below $R_{max}$**: it wastes the least current while keeping a margin. If $R_{min} > R_{max}$, **no** resistor works: you need a more powerful Zener, a less variable input or a ballast transistor.\n\n[Example : window from $91$ to $196\\,\\Omega$: choose $180\\,\\Omega$. Check: $7.2\\,\\text{mA}$ of Zener current in the low worst case, $49\\,\\text{mA}$ in the high one.]\n\n[Key point : an E12 value just below $R_{max}$, then recheck both worst cases.]",
      },
      {
        fr: "### Puissance de la résistance\nLa résistance dissipe le plus quand $V_{in}$ est maximal :\n$$P_R = \\dfrac{(V_{in,max} - V_Z)^2}{R}$$\nOn prend une résistance de puissance au moins **double**.\n\n[Note pédagogique : on vérifie toujours le résultat en recalculant $I_Z$ dans les deux pires cas avec la valeur E12 retenue.]\n\n[Exemple : $180\\,\\Omega$ sous $14\\,\\text{V}$ : $P_R = 8{,}9^2 / 180 \\approx 0{,}44\\,\\text{W}$ → résistance de $1\\,\\text{W}$.]\n\n[À retenir : puissance de la résistance calculée au pire cas, puis ×2.]",
        ar: "### قدرة المقاومة\nتبدّد المقاومة أكثر ما يمكن عندما يكون $V_{in}$ أقصى:\n$$P_R = \\dfrac{(V_{in,max} - V_Z)^2}{R}$$\nنأخذ مقاومة قدرتها **ضعف** ذلك على الأقل.\n\n[ملاحظة تربوية : نتحقّق دائماً من النتيجة بإعادة حساب $I_Z$ في الحالتين القصويين بقيمة E12 المختارة.]\n\n[مثال : $180\\,\\Omega$ تحت $14\\,\\text{V}$: $P_R = 8{,}9^2 / 180 \\approx 0{,}44\\,\\text{W}$ ← مقاومة $1\\,\\text{W}$.]\n\n[للتذكّر : قدرة المقاومة تُحسب في أسوأ حالة ثم ×2.]",
        en: "### Resistor power rating\nThe resistor dissipates most when $V_{in}$ is maximum:\n$$P_R = \\dfrac{(V_{in,max} - V_Z)^2}{R}$$\nPick a resistor rated for at least **twice** that.\n\n[Teaching note: always check the result by recomputing $I_Z$ in both worst cases with the chosen E12 value.]\n\n[Example : $180\\,\\Omega$ at $14\\,\\text{V}$: $P_R = 8.9^2 / 180 \\approx 0.44\\,\\text{W}$ → a $1\\,\\text{W}$ resistor.]\n\n[Key point : resistor power at the worst case, then ×2.]",
      },
    ],
    formula: '$R_{max} = \\dfrac{V_{in,min} - V_Z}{I_{L,max} + I_{Z,min}} \\quad \\cdot \\quad R_{min} = \\dfrac{V_{in,max} - V_Z}{I_{L,min} + I_{ZM}}$',
    formulaVars: [
      { symbol: '$I_{Z,min}$', meaning: { fr: 'Courant Zener minimal (≥ I_ZK)', ar: 'أدنى تيار زينر (≥ I_ZK)', en: 'Minimum Zener current (≥ I_ZK)' }, unit: '$\\text{A}$' },
      { symbol: '$I_{ZM}$', meaning: { fr: 'Courant Zener maximal $P_{Z,max}/V_Z$', ar: 'أقصى تيار زينر $P_{Z,max}/V_Z$', en: 'Maximum Zener current $P_{Z,max}/V_Z$' }, unit: '$\\text{A}$' },
      { symbol: '$I_{L}$', meaning: { fr: 'Courant de charge (min / max)', ar: 'تيار الحمل (أدنى / أقصى)', en: 'Load current (min / max)' }, unit: '$\\text{A}$' },
    ],
    examples: [
      {
        id: 'design-ok',
        pageRef: 'Ex. 6.1',
        title: { fr: '9…15 V → 5,1 V, 0…30 mA', ar: '9…15 V ← 5.1 V، 0…30 mA', en: '9…15 V → 5.1 V, 0…30 mA' },
        summary: {
          fr: 'Entrée de $9$ à $15\\,\\text{V}$, charge de $0$ à $30\\,\\text{mA}$, Zener $5{,}1\\,\\text{V}$ / $1\\,\\text{W}$ : la fenêtre est $50{,}5\\,\\Omega \\le R \\le 126\\,\\Omega$. On choisit $120\\,\\Omega$ (E12).',
          ar: 'دخل من $9$ إلى $15\\,\\text{V}$ وحمل من $0$ إلى $30\\,\\text{mA}$ وزينر $5.1\\,\\text{V}$ / $1\\,\\text{W}$: النافذة $50.5\\,\\Omega \\le R \\le 126\\,\\Omega$. نختار $120\\,\\Omega$ (E12).',
          en: 'Input from $9$ to $15\\,\\text{V}$, load from $0$ to $30\\,\\text{mA}$, $5.1\\,\\text{V}$ / $1\\,\\text{W}$ Zener: the window is $50.5\\,\\Omega \\le R \\le 126\\,\\Omega$. We pick $120\\,\\Omega$ (E12).',
        },
        howItWorks: {
          fr: '1. $R_{max} = (9 - 5{,}1)/(30 + 1)\\,\\text{mA} \\approx 126\\,\\Omega$.\n2. $I_{ZM} = 1\\,\\text{W}/5{,}1\\,\\text{V} \\approx 196\\,\\text{mA}$ → $R_{min} = (15 - 5{,}1)/196\\,\\text{mA} \\approx 50{,}5\\,\\Omega$.\n3. **Vérification** avec $120\\,\\Omega$ : $I_Z$ varie de $2{,}5\\,\\text{mA}$ (pire cas bas) à $82{,}5\\,\\text{mA}$ (pire cas haut), soit $P_Z \\le 0{,}42\\,\\text{W}$.\n4. **Résistance** : $P_R = 9{,}9^2/120 \\approx 0{,}82\\,\\text{W}$ → modèle de $2\\,\\text{W}$.',
          ar: '1. $R_{max} = (9 - 5.1)/(30 + 1)\\,\\text{mA} \\approx 126\\,\\Omega$.\n2. $I_{ZM} = 1\\,\\text{W}/5.1\\,\\text{V} \\approx 196\\,\\text{mA}$ ← $R_{min} = (15 - 5.1)/196\\,\\text{mA} \\approx 50.5\\,\\Omega$.\n3. **التحقّق** بـ $120\\,\\Omega$: يتغيّر $I_Z$ من $2.5\\,\\text{mA}$ (أسوأ حالة دنيا) إلى $82.5\\,\\text{mA}$ (أسوأ حالة قصوى)، أي $P_Z \\le 0.42\\,\\text{W}$.\n4. **المقاومة**: $P_R = 9.9^2/120 \\approx 0.82\\,\\text{W}$ ← طراز $2\\,\\text{W}$.',
          en: '1. $R_{max} = (9 - 5.1)/(30 + 1)\\,\\text{mA} \\approx 126\\,\\Omega$.\n2. $I_{ZM} = 1\\,\\text{W}/5.1\\,\\text{V} \\approx 196\\,\\text{mA}$ → $R_{min} = (15 - 5.1)/196\\,\\text{mA} \\approx 50.5\\,\\Omega$.\n3. **Check** with $120\\,\\Omega$: $I_Z$ ranges from $2.5\\,\\text{mA}$ (low worst case) to $82.5\\,\\text{mA}$ (high worst case), so $P_Z \\le 0.42\\,\\text{W}$.\n4. **Resistor**: $P_R = 9.9^2/120 \\approx 0.82\\,\\text{W}$ → a $2\\,\\text{W}$ part.',
        },
        components: ['V_in = 9…15 V', 'I_L = 0…30 mA', 'R = 120 Ω / 2 W', 'Zener 5.1 V / 1 W'],
      },
      {
        id: 'design-too-small',
        pageRef: 'Ex. 6.2',
        title: { fr: 'Erreur : R = 47 Ω', ar: 'خطأ: R = 47 Ω', en: 'Mistake: R = 47 Ω' },
        summary: {
          fr: 'Avec $47\\,\\Omega$ (sous $R_{min}$), la Zener reçoit $\\approx 211\\,\\text{mA}$ à vide sous $15\\,\\text{V}$, au-delà de $I_{ZM} \\approx 196\\,\\text{mA}$ : elle surchauffe.',
          ar: 'مع $47\\,\\Omega$ (تحت $R_{min}$) يتلقّى زينر $\\approx 211\\,\\text{mA}$ دون حمل تحت $15\\,\\text{V}$، أي فوق $I_{ZM} \\approx 196\\,\\text{mA}$: فيسخن.',
          en: 'With $47\\,\\Omega$ (below $R_{min}$), the Zener receives $\\approx 211\\,\\text{mA}$ at no load on $15\\,\\text{V}$, above $I_{ZM} \\approx 196\\,\\text{mA}$: it overheats.',
        },
        howItWorks: {
          fr: '- Le graphe $I_Z(R)$ montre les deux courbes de pire cas et les deux limites $I_{ZK}$ et $I_{ZM}$.\n- La zone utilisable est celle où la courbe bleue reste **au-dessus** de $I_{ZK}$ et la rouge **sous** $I_{ZM}$.\n- Déplacez $R$ : sous $50\\,\\Omega$, la courbe rouge franchit $I_{ZM}$ ; au-dessus de $126\\,\\Omega$, la bleue passe sous $I_{ZK}$.',
          ar: '- يُظهر المنحنى $I_Z(R)$ منحنيي أسوأ الحالات والحدّين $I_{ZK}$ و $I_{ZM}$.\n- المنطقة الصالحة هي التي يبقى فيها المنحنى الأزرق **فوق** $I_{ZK}$ والأحمر **تحت** $I_{ZM}$.\n- حرّك $R$: تحت $50\\,\\Omega$ يتجاوز المنحنى الأحمر $I_{ZM}$؛ وفوق $126\\,\\Omega$ ينزل الأزرق تحت $I_{ZK}$.',
          en: '- The $I_Z(R)$ plot shows both worst-case curves and the two limits $I_{ZK}$ and $I_{ZM}$.\n- The usable zone is where the blue curve stays **above** $I_{ZK}$ and the red one **below** $I_{ZM}$.\n- Move $R$: below $50\\,\\Omega$ the red curve crosses $I_{ZM}$; above $126\\,\\Omega$ the blue one drops below $I_{ZK}$.',
        },
        components: ['R = 47 Ω', 'I_Z,max ≈ 211 mA', 'I_ZM ≈ 196 mA'],
      },
    ],
    prediction: {
      question: {
        fr: 'L’entrée varie désormais de $6$ à $20\\,\\text{V}$ (même charge, même Zener $1\\,\\text{W}$). Que devient la fenêtre de $R$ ?',
        ar: 'أصبح الدخل يتغيّر من $6$ إلى $20\\,\\text{V}$ (الحمل نفسه وزينر $1\\,\\text{W}$ نفسه). ماذا تصبح نافذة $R$؟',
        en: 'The input now ranges from $6$ to $20\\,\\text{V}$ (same load, same $1\\,\\text{W}$ Zener). What happens to the $R$ window?',
      },
      options: [
        { fr: 'Elle s’élargit', ar: 'تتّسع', en: 'It widens' },
        { fr: 'Elle se ferme : R_min ≈ 76 Ω > R_max ≈ 29 Ω', ar: 'تنغلق: R_min ≈ 76 Ω > R_max ≈ 29 Ω', en: 'It closes: R_min ≈ 76 Ω > R_max ≈ 29 Ω' },
        { fr: 'Elle ne change pas', ar: 'لا تتغيّر', en: 'It does not change' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : elle se ferme.** $R_{max} = 0{,}9/31\\,\\text{mA} \\approx 29\\,\\Omega$ et $R_{min} = 14{,}9/196\\,\\text{mA} \\approx 76\\,\\Omega$. Aucune valeur ne satisfait les deux cas : il faut un régulateur à transistor.',
        ar: '**الجواب: تنغلق.** $R_{max} = 0.9/31\\,\\text{mA} \\approx 29\\,\\Omega$ و $R_{min} = 14.9/196\\,\\text{mA} \\approx 76\\,\\Omega$. لا قيمة تحقّق الحالتين: يلزم منظّم بترانزستور.',
        en: '**Answer: it closes.** $R_{max} = 0.9/31\\,\\text{mA} \\approx 29\\,\\Omega$ and $R_{min} = 14.9/196\\,\\text{mA} \\approx 76\\,\\Omega$. No value satisfies both cases: a transistor regulator is needed.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Donnez un cahier des charges réel (batterie de voiture $11$–$14{,}5\\,\\text{V}$, capteur de $20\\,\\text{mA}$) et faites calculer la fenêtre, choisir une valeur E12, puis vérifier au simulateur.',
      ar: '**نصيحة تربوية.** أعطِ دفتر شروط واقعياً (بطارية سيارة $11$–$14.5\\,\\text{V}$، حسّاس $20\\,\\text{mA}$) واطلب حساب النافذة واختيار قيمة E12 ثم التحقّق في المحاكي.',
      en: '**Teaching tip.** Give a real specification (car battery $11$–$14.5\\,\\text{V}$, a $20\\,\\text{mA}$ sensor) and have students compute the window, pick an E12 value, then check it in the simulator.',
    },
  },

  // ------------------------------------------------------------------ 7
  {
    id: 7,
    slug: 'zener-power',
    pageRef: 'Ch. 7 · Puissance',
    title: {
      fr: 'Puissance dissipée et limitations',
      ar: 'القدرة المبدّدة والحدود',
      en: 'Dissipated Power and Limitations',
    },
    subtitle: {
      fr: 'Toute l’énergie absorbée par la Zener devient de la **chaleur** : $P_Z = V_Z \\cdot I_Z$. Sa limite $P_{Z,max}$ n’est valable qu’à basse température ; elle **diminue** quand l’ambiance chauffe.',
      ar: 'كل الطاقة التي يمتصّها زينر تتحوّل إلى **حرارة**: $P_Z = V_Z \\cdot I_Z$. وحدّه $P_{Z,max}$ لا يصحّ إلا عند حرارة منخفضة؛ و**ينخفض** عندما يسخن المحيط.',
      en: 'All the energy absorbed by the Zener turns into **heat**: $P_Z = V_Z \\cdot I_Z$. Its limit $P_{Z,max}$ only holds at low temperature; it **decreases** as the surroundings warm up.',
    },
    analogyTitle: { fr: 'Le déversoir qui s’érode', ar: 'فتحة الفائض التي تتآكل', en: 'The Weir That Erodes' },
    analogyText: {
      fr: 'Chaque litre qui déborde use un peu le déversoir. Un petit filet ne pose aucun problème ; un torrent permanent finit par le creuser et le détruire. Et si le bassin est déjà chaud, le béton cède encore plus vite.',
      ar: 'كل لتر يفيض يُتلف فتحة الفائض قليلاً. خيط ماء صغير لا يطرح مشكلة؛ أما سيل دائم فينتهي بحفرها وتدميرها. وإذا كان الحوض ساخناً أصلاً، يستسلم الإسمنت أسرع.',
      en: 'Every litre that spills wears the weir a little. A trickle is no problem; a permanent torrent ends up digging it out and destroying it. And if the basin is already hot, the concrete gives way even faster.',
    },
    theory: [
      {
        fr: "### Puissance dans la Zener\n$$P_Z = V_Z \\cdot I_Z$$\nDans un régulateur shunt, le pire cas est **charge débranchée et entrée maximale** : tout $I_R$ passe alors par la Zener. C’est ce cas qui fixe le choix du boîtier ($0{,}5$ W, $1$ W, $5$ W…).\n\n[Exemple : $180\\,\\Omega$, $14\\,\\text{V}$, charge débranchée : $I_Z = 49\\,\\text{mA}$ et $P_Z = 5{,}1 \\times 0{,}049 \\approx 0{,}25\\,\\text{W}$.]\n\n[À retenir : le pire cas pour la Zener, c’est quand la charge ne consomme rien.]",
        ar: "### القدرة في زينر\n$$P_Z = V_Z \\cdot I_Z$$\nفي المنظّم التفرّعي أسوأ حالة هي **الحمل مفصول والدخل أقصى**: فيمرّ كل $I_R$ عبر زينر. وهذه الحالة هي التي تحدّد اختيار العلبة ($0.5$ W، $1$ W، $5$ W…).\n\n[مثال : $180\\,\\Omega$ و$14\\,\\text{V}$ ودون حمل: $I_Z = 49\\,\\text{mA}$ و$P_Z = 5{,}1 \\times 0{,}049 \\approx 0{,}25\\,\\text{W}$.]\n\n[للتذكّر : أسوأ حالة للزينر هي عندما لا يستهلك الحمل شيئاً.]",
        en: "### Power in the Zener\n$$P_Z = V_Z \\cdot I_Z$$\nIn a shunt regulator, the worst case is **load disconnected and maximum input**: all of $I_R$ then goes through the Zener. That case sets the package choice ($0.5$ W, $1$ W, $5$ W…).\n\n[Example : $180\\,\\Omega$, $14\\,\\text{V}$, no load: $I_Z = 49\\,\\text{mA}$ and $P_Z = 5.1 \\times 0.049 \\approx 0.25\\,\\text{W}$.]\n\n[Key point : the Zener’s worst case is when the load draws nothing.]",
      },
      {
        fr: "### Température de jonction\nLa chaleur doit traverser le boîtier jusqu’à l’air ambiant, qui oppose une **résistance thermique** $R_{\\theta JA}$ (en K/W) :\n$$T_j = T_a + R_{\\theta JA} \\cdot P_Z$$\nLa jonction ne doit pas dépasser $T_{j,max}$ (souvent $150$ à $200\\,°\\text{C}$).\n\n[Exemple : $P_Z = 0{,}25\\,\\text{W}$, $R_{\\theta JA} = 300\\,\\text{K/W}$, $T_a = 40\\,°\\text{C}$ : $T_j = 40 + 75 = 115\\,°\\text{C}$.]\n\n[À retenir : chaque watt fait monter la jonction de $R_{\\theta JA}$ degrés.]",
        ar: "### حرارة الوصلة\nيجب أن تعبر الحرارة العلبة حتى الهواء المحيط، الذي يُبدي **مقاومة حرارية** $R_{\\theta JA}$ (بـ K/W):\n$$T_j = T_a + R_{\\theta JA} \\cdot P_Z$$\nويجب ألا تتجاوز الوصلة $T_{j,max}$ (غالباً $150$ إلى $200\\,°\\text{C}$).\n\n[مثال : $P_Z = 0{,}25\\,\\text{W}$ و$R_{\\theta JA} = 300\\,\\text{K/W}$ و$T_a = 40\\,°\\text{C}$: $T_j = 40 + 75 = 115\\,°\\text{C}$.]\n\n[للتذكّر : كل واط يرفع حرارة الوصلة بمقدار $R_{\\theta JA}$ درجة.]",
        en: "### Junction temperature\nThe heat must cross the package to the ambient air, which offers a **thermal resistance** $R_{\\theta JA}$ (in K/W):\n$$T_j = T_a + R_{\\theta JA} \\cdot P_Z$$\nThe junction must not exceed $T_{j,max}$ (often $150$ to $200\\,°\\text{C}$).\n\n[Example : $P_Z = 0.25\\,\\text{W}$, $R_{\\theta JA} = 300\\,\\text{K/W}$, $T_a = 40\\,°\\text{C}$: $T_j = 40 + 75 = 115\\,°\\text{C}$.]\n\n[Key point : each watt raises the junction by $R_{\\theta JA}$ degrees.]",
      },
      {
        fr: "### Courbe de déclassement\nEn inversant la relation, la puissance admissible dépend de l’ambiance :\n$$P_{max}(T_a) = \\dfrac{T_{j,max} - T_a}{R_{\\theta JA}} \\quad (\\le P_{Z,max})$$\nPour un boîtier $1\\,\\text{W}$ ($T_{j,max} = 200\\,°\\text{C}$, $R_{\\theta JA} \\approx 150\\,\\text{K/W}$), on dispose de $1\\,\\text{W}$ jusqu’à $50\\,°\\text{C}$, puis de $\\approx 0{,}87\\,\\text{W}$ à $70\\,°\\text{C}$.\n\n[À retenir : dans un coffret chaud, une Zener ne dispose plus de toute sa puissance nominale.]",
        ar: "### منحنى تخفيض القدرة\nبقلب العلاقة تصبح القدرة المسموح بها متعلّقة بالمحيط:\n$$P_{max}(T_a) = \\dfrac{T_{j,max} - T_a}{R_{\\theta JA}} \\quad (\\le P_{Z,max})$$\nلعلبة $1\\,\\text{W}$ ($T_{j,max} = 200\\,°\\text{C}$، $R_{\\theta JA} \\approx 150\\,\\text{K/W}$) نملك $1\\,\\text{W}$ حتى $50\\,°\\text{C}$، ثم $\\approx 0.87\\,\\text{W}$ عند $70\\,°\\text{C}$.\n\n[للتذكّر : في علبة ساخنة لا تملك الزينر كل قدرتها الاسمية.]",
        en: "### Derating curve\nInverting the relation, the allowed power depends on the ambient:\n$$P_{max}(T_a) = \\dfrac{T_{j,max} - T_a}{R_{\\theta JA}} \\quad (\\le P_{Z,max})$$\nFor a $1\\,\\text{W}$ package ($T_{j,max} = 200\\,°\\text{C}$, $R_{\\theta JA} \\approx 150\\,\\text{K/W}$), $1\\,\\text{W}$ is available up to $50\\,°\\text{C}$, then $\\approx 0.87\\,\\text{W}$ at $70\\,°\\text{C}$.\n\n[Key point : in a hot enclosure, a Zener no longer has its full rated power.]",
      },
      {
        fr: "### Rendement médiocre\nLa résistance série et la Zener chauffent même quand la charge consomme peu. Le rendement $\\eta = P_L / P_{in}$ d’un régulateur shunt dépasse rarement $30$ à $40\\,\\%$.\n\n[Note pédagogique : une Zener détruite par surchauffe se met le plus souvent **en court-circuit**, ce qui peut aussi protéger le circuit en aval.]\n\n[Exemple : charge de $5{,}1\\,\\text{V}$ à $20\\,\\text{mA}$ ($102\\,\\text{mW}$) alimentée en $12\\,\\text{V}$ à $31{,}4\\,\\text{mA}$ ($377\\,\\text{mW}$) : $\\eta \\approx 27\\,\\%$.]\n\n[À retenir : au-delà de quelques dizaines de mA, préférez un ballast ou un régulateur intégré.]",
        ar: "### مردود ضعيف\nتسخن المقاومة التسلسلية وزينر حتى عندما يستهلك الحمل قليلاً. ونادراً ما يتجاوز المردود $\\eta = P_L / P_{in}$ للمنظّم التفرّعي $30$ إلى $40\\,\\%$.\n\n[ملاحظة تربوية : زينر المتلف بفرط الحرارة يتحوّل في الغالب إلى **دارة قصيرة**، وقد يحمي ذلك الدارة اللاحقة أيضاً.]\n\n[مثال : حمل $5{,}1\\,\\text{V}$ بتيار $20\\,\\text{mA}$ ($102\\,\\text{mW}$) يُغذّى من $12\\,\\text{V}$ بتيار $31{,}4\\,\\text{mA}$ ($377\\,\\text{mW}$): $\\eta \\approx 27\\,\\%$.]\n\n[للتذكّر : فوق بضع عشرات من mA فضّل ترانزستور تمرير أو منظّماً مدمجاً.]",
        en: "### Poor efficiency\nThe series resistor and the Zener heat up even when the load draws little. The efficiency $\\eta = P_L / P_{in}$ of a shunt regulator rarely exceeds $30$ to $40\\,\\%$.\n\n[Teaching note: a Zener destroyed by overheating most often fails **short-circuit**, which can also protect the downstream circuit.]\n\n[Example : a $5.1\\,\\text{V}$, $20\\,\\text{mA}$ load ($102\\,\\text{mW}$) fed from $12\\,\\text{V}$ at $31.4\\,\\text{mA}$ ($377\\,\\text{mW}$): $\\eta \\approx 27\\,\\%$.]\n\n[Key point : beyond a few tens of mA, prefer a pass transistor or an integrated regulator.]",
      },
    ],
    formula: '$P_Z = V_Z I_Z \\quad \\cdot \\quad T_j = T_a + R_{\\theta JA} P_Z \\quad \\cdot \\quad P_{max}(T_a) = \\dfrac{T_{j,max} - T_a}{R_{\\theta JA}}$',
    formulaVars: [
      { symbol: '$R_{\\theta JA}$', meaning: { fr: 'Résistance thermique jonction-air', ar: 'المقاومة الحرارية وصلة-هواء', en: 'Junction-to-air thermal resistance' }, unit: '$\\text{K/W}$' },
      { symbol: '$T_a$', meaning: { fr: 'Température ambiante', ar: 'الحرارة المحيطة', en: 'Ambient temperature' }, unit: '$°\\text{C}$' },
      { symbol: '$T_{j,max}$', meaning: { fr: 'Température de jonction maximale', ar: 'أقصى حرارة للوصلة', en: 'Maximum junction temperature' }, unit: '$°\\text{C}$' },
    ],
    examples: [
      {
        id: 'no-load',
        pageRef: 'Ex. 7.1',
        title: { fr: 'Fonctionnement à vide : 15 V, 100 Ω', ar: 'العمل دون حمل: 15 V و 100 Ω', en: 'No-Load Operation: 15 V, 100 Ω' },
        summary: {
          fr: 'Charge débranchée, $15\\,\\text{V}$ et $100\\,\\Omega$ : la Zener $5{,}1\\,\\text{V}$ dissipe $\\approx 0{,}52\\,\\text{W}$ et sa jonction monte vers $100\\,°\\text{C}$ ; la résistance chauffe encore plus ($\\approx 0{,}9\\,\\text{W}$).',
          ar: 'الحمل مفصول، $15\\,\\text{V}$ و $100\\,\\Omega$: يبدّد زينر $5.1\\,\\text{V}$ نحو $0.52\\,\\text{W}$ وترتفع حرارة وصلته إلى نحو $100\\,°\\text{C}$؛ وتسخن المقاومة أكثر ($\\approx 0.9\\,\\text{W}$).',
          en: 'Load disconnected, $15\\,\\text{V}$ and $100\\,\\Omega$: the $5.1\\,\\text{V}$ Zener dissipates $\\approx 0.52\\,\\text{W}$ and its junction rises towards $100\\,°\\text{C}$; the resistor gets even hotter ($\\approx 0.9\\,\\text{W}$).',
        },
        howItWorks: {
          fr: '1. $I_Z = I_R \\approx (15 - 5{,}4)/100 \\approx 96\\,\\text{mA}$ : $V_Z$ monte à $\\approx 5{,}4\\,\\text{V}$ à cause du fort courant ($r_z$) et de la chaleur.\n2. $P_Z \\approx 5{,}4\\,\\text{V} \\times 96\\,\\text{mA} \\approx 0{,}52\\,\\text{W}$.\n3. $T_j = 25 + 150 \\times 0{,}52 \\approx 103\\,°\\text{C}$ : acceptable pour $T_{j,max} = 200\\,°\\text{C}$.\n4. **Rendement nul** : toute la puissance est perdue en chaleur.',
          ar: '1. $I_Z = I_R \\approx (15 - 5.4)/100 \\approx 96\\,\\text{mA}$: يرتفع $V_Z$ إلى $\\approx 5.4\\,\\text{V}$ بسبب التيار الكبير ($r_z$) والحرارة.\n2. $P_Z \\approx 5.4\\,\\text{V} \\times 96\\,\\text{mA} \\approx 0.52\\,\\text{W}$.\n3. $T_j = 25 + 150 \\times 0.52 \\approx 103\\,°\\text{C}$: مقبول بالنسبة لـ $T_{j,max} = 200\\,°\\text{C}$.\n4. **مردود معدوم**: كل القدرة تضيع حرارة.',
          en: '1. $I_Z = I_R \\approx (15 - 5.4)/100 \\approx 96\\,\\text{mA}$: $V_Z$ rises to $\\approx 5.4\\,\\text{V}$ because of the high current ($r_z$) and the heat.\n2. $P_Z \\approx 5.4\\,\\text{V} \\times 96\\,\\text{mA} \\approx 0.52\\,\\text{W}$.\n3. $T_j = 25 + 150 \\times 0.52 \\approx 103\\,°\\text{C}$: acceptable for $T_{j,max} = 200\\,°\\text{C}$.\n4. **Zero efficiency**: all the power is lost as heat.',
        },
        components: ['V_in = 15 V', 'R = 100 Ω', 'R_L = ∞', 'R_θJA = 150 K/W'],
      },
      {
        id: 'hot-box',
        pageRef: 'Ex. 7.2',
        title: { fr: 'Boîtier chaud à 70 °C', ar: 'علبة ساخنة عند 70 °C', en: 'Hot Enclosure at 70 °C' },
        summary: {
          fr: '$18\\,\\text{V}$, $68\\,\\Omega$, à vide, dans une ambiance à $70\\,°\\text{C}$ : la Zener dissipe $\\approx 1\\,\\text{W}$ alors qu’elle n’en supporte plus que $\\approx 0{,}87\\,\\text{W}$. Elle est en surcharge.',
          ar: '$18\\,\\text{V}$ و $68\\,\\Omega$ دون حمل في محيط حرارته $70\\,°\\text{C}$: يبدّد زينر نحو $1\\,\\text{W}$ بينما لم يعد يتحمّل إلا $\\approx 0.87\\,\\text{W}$. إنه في حمل زائد.',
          en: '$18\\,\\text{V}$, $68\\,\\Omega$, no load, in a $70\\,°\\text{C}$ ambient: the Zener dissipates $\\approx 1\\,\\text{W}$ whereas it can now only take $\\approx 0.87\\,\\text{W}$. It is overloaded.',
        },
        howItWorks: {
          fr: '- Le graphe de déclassement montre la limite $P_{max}(T_a)$ : plate jusqu’à $50\\,°\\text{C}$, puis décroissante jusqu’à zéro à $200\\,°\\text{C}$.\n- Le point de fonctionnement (en rose) se trouve **au-dessus** de la courbe : la jonction dépasserait $T_{j,max}$.\n- **Solutions** : augmenter $R$, choisir une Zener $5\\,\\text{W}$, ou ventiler le boîtier.',
          ar: '- يُظهر منحنى التخفيض الحدّ $P_{max}(T_a)$: مستوٍ حتى $50\\,°\\text{C}$ ثم متناقص حتى الصفر عند $200\\,°\\text{C}$.\n- تقع نقطة العمل (بالوردي) **فوق** المنحنى: فتتجاوز الوصلة $T_{j,max}$.\n- **الحلول**: زيادة $R$، أو اختيار زينر $5\\,\\text{W}$، أو تهوية العلبة.',
          en: '- The derating plot shows the limit $P_{max}(T_a)$: flat up to $50\\,°\\text{C}$, then falling to zero at $200\\,°\\text{C}$.\n- The operating point (in pink) sits **above** the curve: the junction would exceed $T_{j,max}$.\n- **Fixes**: increase $R$, choose a $5\\,\\text{W}$ Zener, or ventilate the enclosure.',
        },
        components: ['V_in = 18 V', 'R = 68 Ω', 'T_a = 70 °C', 'P_max(70 °C) ≈ 0.87 W'],
      },
    ],
    prediction: {
      question: {
        fr: 'Une Zener $1\\,\\text{W}$ ($T_{j,max} = 200\\,°\\text{C}$, $R_{\\theta JA} = 150\\,\\text{K/W}$) travaille dans une ambiance à $125\\,°\\text{C}$. Quelle puissance peut-elle dissiper ?',
        ar: 'زينر $1\\,\\text{W}$ ($T_{j,max} = 200\\,°\\text{C}$، $R_{\\theta JA} = 150\\,\\text{K/W}$) يعمل في محيط حرارته $125\\,°\\text{C}$. ما القدرة التي يمكنه تبديدها؟',
        en: 'A $1\\,\\text{W}$ Zener ($T_{j,max} = 200\\,°\\text{C}$, $R_{\\theta JA} = 150\\,\\text{K/W}$) runs in a $125\\,°\\text{C}$ ambient. How much power can it dissipate?',
      },
      options: [
        { fr: '1 W', ar: '1 W', en: '1 W' },
        { fr: '0,5 W', ar: '0.5 W', en: '0.5 W' },
        { fr: '0,8 W', ar: '0.8 W', en: '0.8 W' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : 0,5 W.** $P_{max} = (200 - 125)/150 = 0{,}5\\,\\text{W}$. La valeur « $1\\,\\text{W}$ » de l’étiquette ne vaut que jusqu’à $50\\,°\\text{C}$.',
        ar: '**الجواب: 0.5 W.** $P_{max} = (200 - 125)/150 = 0.5\\,\\text{W}$. القيمة « $1\\,\\text{W}$ » المكتوبة لا تصحّ إلا حتى $50\\,°\\text{C}$.',
        en: '**Answer: 0.5 W.** $P_{max} = (200 - 125)/150 = 0.5\\,\\text{W}$. The “$1\\,\\text{W}$” on the label only holds up to $50\\,°\\text{C}$.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Une caméra thermique ou un simple thermocouple collé sur la Zener rend la puissance tangible : comparez le montage à vide et en charge. Rappelez que la résistance série chauffe souvent plus que la Zener.',
      ar: '**نصيحة تربوية.** كاميرا حرارية أو مزدوجة حرارية بسيطة ملصقة على زينر تجعل القدرة ملموسة: قارن التركيب دون حمل ومع الحمل. وذكّر بأن المقاومة التسلسلية تسخن غالباً أكثر من زينر.',
      en: '**Teaching tip.** A thermal camera, or a simple thermocouple stuck to the Zener, makes power tangible: compare the circuit at no load and loaded. Point out that the series resistor often runs hotter than the Zener.',
    },
  },

  // ------------------------------------------------------------------ 8
  {
    id: 8,
    slug: 'zener-parameters',
    pageRef: 'Ch. 8 · Paramètres',
    title: {
      fr: 'Paramètres importants : lire une fiche technique',
      ar: 'المعاملات المهمّة: قراءة ورقة البيانات',
      en: 'Key Parameters: Reading a Datasheet',
    },
    subtitle: {
      fr: 'Une fiche technique de Zener donne $V_Z$ **à un courant précis** $I_{ZT}$, la résistance dynamique $Z_{ZT}$, le courant de coude $I_{ZK}$ (avec $Z_{ZK}$), le courant maximal $I_{ZM}$ et la puissance $P_Z$.',
      ar: 'تعطي ورقة بيانات زينر $V_Z$ **عند تيار محدّد** $I_{ZT}$، والمقاومة الديناميكية $Z_{ZT}$، وتيار المنعطف $I_{ZK}$ (مع $Z_{ZK}$)، والتيار الأقصى $I_{ZM}$، والقدرة $P_Z$.',
      en: 'A Zener datasheet gives $V_Z$ **at a specific current** $I_{ZT}$, the dynamic resistance $Z_{ZT}$, the knee current $I_{ZK}$ (with $Z_{ZK}$), the maximum current $I_{ZM}$ and the power $P_Z$.',
    },
    analogyTitle: { fr: 'La fiche d’identité du déversoir', ar: 'بطاقة هوية فتحة الفائض', en: 'The Weir’s ID Card' },
    analogyText: {
      fr: 'Hauteur nominale du bord ($V_Z$), débit auquel elle est mesurée ($I_{ZT}$), débit minimal pour que le niveau tienne ($I_{ZK}$), débit maximal avant érosion ($I_{ZM}$) et « souplesse » du bord ($Z_{ZT}$) : chaque chiffre répond à une question de conception.',
      ar: 'الارتفاع الاسمي للحافّة ($V_Z$)، والتدفق الذي تُقاس عنده ($I_{ZT}$)، وأدنى تدفق ليبقى المستوى ثابتاً ($I_{ZK}$)، وأقصى تدفق قبل التآكل ($I_{ZM}$)، و« ليونة » الحافّة ($Z_{ZT}$): كل رقم يجيب عن سؤال في التصميم.',
      en: 'The edge’s nominal height ($V_Z$), the flow at which it is measured ($I_{ZT}$), the minimum flow for the level to hold ($I_{ZK}$), the maximum flow before erosion ($I_{ZM}$) and the edge’s “give” ($Z_{ZT}$): each figure answers a design question.',
    },
    theory: [
      {
        fr: "### V_Z, I_ZT et la tolérance\n$V_Z$ n’a de sens qu’avec son courant d’essai $I_{ZT}$. Pour la série 1N47xxA ($1\\,\\text{W}$), $I_{ZT}$ correspond à environ un quart de la puissance : $49\\,\\text{mA}$ pour la $5{,}1\\,\\text{V}$, $21\\,\\text{mA}$ pour la $12\\,\\text{V}$. Le suffixe A indique $\\pm 5\\,\\%$.\n\n[Exemple : 1N4733A : $5{,}1\\,\\text{V}$ garantis à $I_{ZT} = 49\\,\\text{mA}$ ; à $5\\,\\text{mA}$, sa tension sera un peu plus basse.]\n\n[À retenir : une $V_Z$ n’a de sens qu’avec le courant auquel elle est mesurée.]",
        ar: "### V_Z و I_ZT والتفاوت\nلا معنى لـ $V_Z$ إلا مع تيار اختباره $I_{ZT}$. في سلسلة 1N47xxA ($1\\,\\text{W}$) يقابل $I_{ZT}$ نحو ربع القدرة: $49\\,\\text{mA}$ لزينر $5.1\\,\\text{V}$ و $21\\,\\text{mA}$ لزينر $12\\,\\text{V}$. ويدلّ اللاحق A على $\\pm 5\\,\\%$.\n\n[مثال : 1N4733A: $5{,}1\\,\\text{V}$ مضمونة عند $I_{ZT} = 49\\,\\text{mA}$؛ وعند $5\\,\\text{mA}$ يكون جهدها أقل قليلاً.]\n\n[للتذكّر : لا معنى لـ $V_Z$ إلا مع التيار الذي قيست عنده.]",
        en: "### V_Z, I_ZT and tolerance\n$V_Z$ only makes sense with its test current $I_{ZT}$. For the 1N47xxA series ($1\\,\\text{W}$), $I_{ZT}$ is about a quarter of the power: $49\\,\\text{mA}$ for the $5.1\\,\\text{V}$, $21\\,\\text{mA}$ for the $12\\,\\text{V}$. The A suffix means $\\pm 5\\,\\%$.\n\n[Example : 1N4733A: $5.1\\,\\text{V}$ guaranteed at $I_{ZT} = 49\\,\\text{mA}$; at $5\\,\\text{mA}$ its voltage will be slightly lower.]\n\n[Key point : a $V_Z$ only means something with the current it was measured at.]",
      },
      {
        fr: "### Z_ZT et Z_ZK\n$Z_{ZT}$ est la résistance dynamique au courant d’essai (quelques ohms). $Z_{ZK}$, mesurée au coude, est bien plus grande (plusieurs centaines d’ohms) : sous $I_{ZK}$, la Zener ne régule presque plus. Les Zener de $6$ à $7\\,\\text{V}$ ont les plus faibles $Z_{ZT}$ (≈ $2\\,\\Omega$ pour la 1N4735A).\n\n[Exemple : 1N4735A ($6{,}2\\,\\text{V}$) : $Z_{ZT} \\approx 2\\,\\Omega$ au courant d’essai, mais $Z_{ZK}$ de l’ordre de $700\\,\\Omega$ au coude.]\n\n[À retenir : travaillez bien au-dessus du coude : impédance faible, tension stable.]",
        ar: "### Z_ZT و Z_ZK\n$Z_{ZT}$ هي المقاومة الديناميكية عند تيار الاختبار (بضعة أوم). أما $Z_{ZK}$، المقيسة عند المنعطف، فهي أكبر بكثير (عدّة مئات من الأوم): تحت $I_{ZK}$ لا يكاد زينر ينظّم. ولثنائيات زينر بين $6$ و $7\\,\\text{V}$ أصغر $Z_{ZT}$ (≈ $2\\,\\Omega$ للطراز 1N4735A).\n\n[مثال : 1N4735A ($6{,}2\\,\\text{V}$): $Z_{ZT} \\approx 2\\,\\Omega$ عند تيار الاختبار، لكن $Z_{ZK}$ في حدود $700\\,\\Omega$ عند الركبة.]\n\n[للتذكّر : اعمل فوق الركبة بوضوح: ممانعة صغيرة وجهد ثابت.]",
        en: "### Z_ZT and Z_ZK\n$Z_{ZT}$ is the dynamic resistance at the test current (a few ohms). $Z_{ZK}$, measured at the knee, is much larger (several hundred ohms): below $I_{ZK}$, the Zener hardly regulates at all. Zeners of $6$ to $7\\,\\text{V}$ have the lowest $Z_{ZT}$ (≈ $2\\,\\Omega$ for the 1N4735A).\n\n[Example : 1N4735A ($6.2\\,\\text{V}$): $Z_{ZT} \\approx 2\\,\\Omega$ at the test current, but $Z_{ZK}$ around $700\\,\\Omega$ at the knee.]\n\n[Key point : work well above the knee: low impedance, steady voltage.]",
      },
      {
        fr: "### I_ZM et P_Z\n$P_Z$ est la puissance maximale à $T_a = 25$ ou $50\\,°\\text{C}$. Le courant maximal s’en déduit : $I_{ZM} \\approx P_Z / V_Z$ (la fiche donne une valeur un peu plus faible pour tenir compte de la tolérance). À utiliser avec la courbe de déclassement du chapitre 7.\n\n[Exemple : 1N4742A ($12\\,\\text{V}$, $1\\,\\text{W}$) : $1/12 \\approx 83\\,\\text{mA}$ en théorie, la fiche annonce $I_{ZM} = 76\\,\\text{mA}$.]\n\n[À retenir : prenez $I_{ZM}$ dans la fiche, pas le calcul brut.]",
        ar: "### I_ZM و P_Z\n$P_Z$ هي القدرة القصوى عند $T_a = 25$ أو $50\\,°\\text{C}$. ويُستنتج منها التيار الأقصى: $I_{ZM} \\approx P_Z / V_Z$ (تعطي الورقة قيمة أصغر قليلاً لمراعاة التفاوت). تُستعمل مع منحنى التخفيض في الفصل 7.\n\n[مثال : 1N4742A ($12\\,\\text{V}$، $1\\,\\text{W}$): $1/12 \\approx 83\\,\\text{mA}$ نظرياً، والوثيقة تعطي $I_{ZM} = 76\\,\\text{mA}$.]\n\n[للتذكّر : خذ $I_{ZM}$ من الوثيقة لا من الحساب الخام.]",
        en: "### I_ZM and P_Z\n$P_Z$ is the maximum power at $T_a = 25$ or $50\\,°\\text{C}$. The maximum current follows: $I_{ZM} \\approx P_Z / V_Z$ (the datasheet gives a slightly lower value to allow for tolerance). Use it with the derating curve of chapter 7.\n\n[Example : 1N4742A ($12\\,\\text{V}$, $1\\,\\text{W}$): $1/12 \\approx 83\\,\\text{mA}$ in theory, the datasheet gives $I_{ZM} = 76\\,\\text{mA}$.]\n\n[Key point : take $I_{ZM}$ from the datasheet, not the raw calculation.]",
      },
      {
        fr: "### Autres paramètres\n- **Courant de fuite $I_R$** à une tension inverse inférieure à $V_Z$ (souvent quelques µA).\n- **Tension directe $V_F$** à un courant donné (≈ $1{,}2\\,\\text{V}$ à $200\\,\\text{mA}$).\n- **Coefficient de température** $\\alpha_{VZ}$ en %/K ou mV/K.\n\n[Note pédagogique : dans ce simulateur, le coude est modélisé de façon simplifiée ; la valeur $Z_{ZK}$ réelle est généralement plus élevée que celle du modèle.]\n\n[Exemple : une Zener $5{,}1\\,\\text{V}$ qui fuit $10\\,\\mu\\text{A}$ sous $1\\,\\text{V}$ : négligeable pour une alimentation, gênant sur une entrée de mesure à haute impédance.]\n\n[À retenir : fuite, $V_F$, coefficient de température : les petits paramètres comptent en mesure.]",
        ar: "### معاملات أخرى\n- **تيار التسرّب $I_R$** عند جهد عكسي أدنى من $V_Z$ (غالباً بضعة µA).\n- **الجهد المباشر $V_F$** عند تيار معيّن (≈ $1.2\\,\\text{V}$ عند $200\\,\\text{mA}$).\n- **معامل الحرارة** $\\alpha_{VZ}$ بـ %/K أو mV/K.\n\n[ملاحظة تربوية : في هذا المحاكي يُنمذَج المنعطف بطريقة مبسّطة؛ وقيمة $Z_{ZK}$ الحقيقية أعلى عموماً من قيمة النموذج.]\n\n[مثال : زينر $5{,}1\\,\\text{V}$ تسرّب $10\\,\\mu\\text{A}$ تحت $1\\,\\text{V}$: مهمل في تغذية، ومزعج على مدخل قياس عالي الممانعة.]\n\n[للتذكّر : التسرّب و$V_F$ والمعامل الحراري: المعاملات الصغيرة مهمّة في القياس.]",
        en: "### Other parameters\n- **Leakage current $I_R$** at a reverse voltage below $V_Z$ (often a few µA).\n- **Forward voltage $V_F$** at a given current (≈ $1.2\\,\\text{V}$ at $200\\,\\text{mA}$).\n- **Temperature coefficient** $\\alpha_{VZ}$ in %/K or mV/K.\n\n[Teaching note: in this simulator the knee is modelled in a simplified way; the real $Z_{ZK}$ is generally higher than the model’s.]\n\n[Example : a $5.1\\,\\text{V}$ Zener leaking $10\\,\\mu\\text{A}$ at $1\\,\\text{V}$: negligible in a supply, a nuisance on a high-impedance measurement input.]\n\n[Key point : leakage, $V_F$, temperature coefficient: the small parameters matter in measurement.]",
      },
    ],
    formula: '$V_Z(I_Z) \\approx V_Z + Z_{ZT}\\,(I_Z - I_{ZT}) \\quad \\cdot \\quad I_{ZM} \\approx \\dfrac{P_Z}{V_Z}$',
    formulaVars: [
      { symbol: '$I_{ZT}$', meaning: { fr: 'Courant d’essai de la fiche', ar: 'تيار الاختبار في الورقة', en: 'Datasheet test current' }, unit: '$\\text{A}$' },
      { symbol: '$Z_{ZT}$', meaning: { fr: 'Impédance dynamique à I_ZT', ar: 'الممانعة الديناميكية عند I_ZT', en: 'Dynamic impedance at I_ZT' }, unit: '$\\Omega$' },
      { symbol: '$I_{ZM}$', meaning: { fr: 'Courant Zener maximal', ar: 'أقصى تيار زينر', en: 'Maximum Zener current' }, unit: '$\\text{A}$' },
    ],
    examples: [
      {
        id: 'datasheet-4733',
        pageRef: 'Ex. 8.1',
        title: { fr: 'La 1N4733A (5,1 V / 1 W)', ar: 'الطراز 1N4733A (5.1 V / 1 W)', en: 'The 1N4733A (5.1 V / 1 W)' },
        summary: {
          fr: 'À $I_{ZT} = 49\\,\\text{mA}$ : $V_Z = 5{,}1\\,\\text{V}$, $Z_{ZT} = 7\\,\\Omega$, $P = 0{,}25\\,\\text{W}$. Le courant maximal est $I_{ZM} = 178\\,\\text{mA}$.',
          ar: 'عند $I_{ZT} = 49\\,\\text{mA}$: $V_Z = 5.1\\,\\text{V}$، $Z_{ZT} = 7\\,\\Omega$، $P = 0.25\\,\\text{W}$. والتيار الأقصى $I_{ZM} = 178\\,\\text{mA}$.',
          en: 'At $I_{ZT} = 49\\,\\text{mA}$: $V_Z = 5.1\\,\\text{V}$, $Z_{ZT} = 7\\,\\Omega$, $P = 0.25\\,\\text{W}$. The maximum current is $I_{ZM} = 178\\,\\text{mA}$.',
        },
        howItWorks: {
          fr: '- Choisissez le modèle avec les boutons, puis faites glisser le courant d’essai.\n- Le graphe $I_Z(V_R)$ porte les repères $I_{ZT}$ et $I_{ZM}$.\n- Le graphe $r_z(I_Z)$ (échelles log) montre la résistance dynamique qui **explose** sous quelques mA et se stabilise vers $Z_{ZT}$ au courant d’essai.\n- Comparez la 1N4735A ($6{,}2\\,\\text{V}$, $Z_{ZT} = 2\\,\\Omega$) : la meilleure régulation de la série.',
          ar: '- اختر الطراز بالأزرار ثم حرّك تيار الاختبار.\n- يحمل المنحنى $I_Z(V_R)$ المعلمين $I_{ZT}$ و $I_{ZM}$.\n- ويُظهر المنحنى $r_z(I_Z)$ (سلالم لوغاريتمية) المقاومة الديناميكية التي **تنفجر** تحت بضعة mA وتستقرّ قرب $Z_{ZT}$ عند تيار الاختبار.\n- قارن مع 1N4735A ($6.2\\,\\text{V}$، $Z_{ZT} = 2\\,\\Omega$): أفضل تنظيم في السلسلة.',
          en: '- Pick the part with the buttons, then slide the test current.\n- The $I_Z(V_R)$ plot carries the $I_{ZT}$ and $I_{ZM}$ markers.\n- The $r_z(I_Z)$ plot (log scales) shows the dynamic resistance **blowing up** below a few mA and settling near $Z_{ZT}$ at the test current.\n- Compare the 1N4735A ($6.2\\,\\text{V}$, $Z_{ZT} = 2\\,\\Omega$): the best regulation in the series.',
        },
        components: ['1N4733A', 'V_Z = 5.1 V @ 49 mA', 'Z_ZT = 7 Ω', 'I_ZM = 178 mA'],
      },
      {
        id: 'below-izk',
        pageRef: 'Ex. 8.2',
        title: { fr: '1N4742A sous-alimentée', ar: 'الطراز 1N4742A بتغذية ناقصة', en: 'Under-Biased 1N4742A' },
        summary: {
          fr: 'Une 1N4742A ($12\\,\\text{V}$, $I_{ZK} = 0{,}25\\,\\text{mA}$) alimentée à seulement $0{,}1\\,\\text{mA}$ : la tension tombe vers $11{,}7\\,\\text{V}$ et $r_z$ dépasse plusieurs centaines d’ohms.',
          ar: 'زينر 1N4742A ($12\\,\\text{V}$، $I_{ZK} = 0.25\\,\\text{mA}$) يُغذّى بـ $0.1\\,\\text{mA}$ فقط: ينخفض الجهد نحو $11.7\\,\\text{V}$ وتتجاوز $r_z$ عدّة مئات من الأوم.',
          en: 'A 1N4742A ($12\\,\\text{V}$, $I_{ZK} = 0.25\\,\\text{mA}$) fed with only $0.1\\,\\text{mA}$: the voltage drops towards $11.7\\,\\text{V}$ and $r_z$ exceeds several hundred ohms.',
        },
        howItWorks: {
          fr: '- Sous le coude, la diode se comporte comme une grosse résistance : la moindre variation de courant déplace la tension.\n- Une Zener utilisée ainsi (par exemple derrière une résistance trop grande) donne une tension **imprécise et bruitée**.\n- Règle pratique : viser au moins $5$ à $10 \\times I_{ZK}$, idéalement près de $I_{ZT}$.',
          ar: '- تحت المنعطف يتصرّف الدايود كمقاومة كبيرة: أدنى تغيّر في التيار يحرّك الجهد.\n- زينر يُستعمل هكذا (مثلاً خلف مقاومة كبيرة جداً) يعطي جهداً **غير دقيق ومشوّشاً**.\n- قاعدة عملية: استهدف على الأقل $5$ إلى $10 \\times I_{ZK}$، والأفضل قرب $I_{ZT}$.',
          en: '- Below the knee, the diode behaves like a large resistor: the slightest current change moves the voltage.\n- A Zener used this way (for example behind too large a resistor) gives an **imprecise, noisy** voltage.\n- Rule of thumb: aim for at least $5$ to $10 \\times I_{ZK}$, ideally near $I_{ZT}$.',
        },
        components: ['1N4742A', 'I = 0.1 mA', 'I_ZK = 0.25 mA'],
      },
    ],
    prediction: {
      question: {
        fr: 'La fiche d’une 1N4742A indique $V_Z = 12\\,\\text{V}$ à $I_{ZT} = 21\\,\\text{mA}$ et $Z_{ZT} = 9\\,\\Omega$. Quelle tension attendre à $11\\,\\text{mA}$ ?',
        ar: 'تشير ورقة 1N4742A إلى $V_Z = 12\\,\\text{V}$ عند $I_{ZT} = 21\\,\\text{mA}$ و $Z_{ZT} = 9\\,\\Omega$. ما الجهد المتوقّع عند $11\\,\\text{mA}$؟',
        en: 'A 1N4742A datasheet gives $V_Z = 12\\,\\text{V}$ at $I_{ZT} = 21\\,\\text{mA}$ and $Z_{ZT} = 9\\,\\Omega$. What voltage should be expected at $11\\,\\text{mA}$?',
      },
      options: [
        { fr: '≈ 12,09 V', ar: '≈ 12.09 V', en: '≈ 12.09 V' },
        { fr: '≈ 11,91 V', ar: '≈ 11.91 V', en: '≈ 11.91 V' },
        { fr: '≈ 6 V', ar: '≈ 6 V', en: '≈ 6 V' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : ≈ 11,91 V.** $\\Delta V = Z_{ZT} \\cdot \\Delta I = 9\\,\\Omega \\times (-10\\,\\text{mA}) = -90\\,\\text{mV}$. Moins de courant → un peu moins de tension.',
        ar: '**الجواب: ≈ 11.91 V.** $\\Delta V = Z_{ZT} \\cdot \\Delta I = 9\\,\\Omega \\times (-10\\,\\text{mA}) = -90\\,\\text{mV}$. تيار أقلّ ← جهد أقلّ قليلاً.',
        en: '**Answer: ≈ 11.91 V.** $\\Delta V = Z_{ZT} \\cdot \\Delta I = 9\\,\\Omega \\times (-10\\,\\text{mA}) = -90\\,\\text{mV}$. Less current → slightly less voltage.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Distribuez une vraie fiche technique (1N47xx ou BZX55) et faites retrouver chaque grandeur du simulateur. Insistez sur le fait que les valeurs sont « typiques » ou « maximales » : elles ne se lisent pas de la même façon.',
      ar: '**نصيحة تربوية.** وزّع ورقة بيانات حقيقية (1N47xx أو BZX55) واطلب إيجاد كل مقدار من مقادير المحاكي. وأكّد أن القيم « نموذجية » أو « قصوى »: ولا تُقرأ بالطريقة نفسها.',
      en: '**Teaching tip.** Hand out a real datasheet (1N47xx or BZX55) and have students find each quantity used by the simulator. Stress that values are “typical” or “maximum”: they are not read the same way.',
    },
  },

  // ------------------------------------------------------------------ 9
  {
    id: 9,
    slug: 'zener-associations',
    pageRef: 'Ch. 9 · Associations',
    title: {
      fr: 'Associations de diodes Zener',
      ar: 'تجميعات ثنائيات زينر',
      en: 'Combining Zener Diodes',
    },
    subtitle: {
      fr: 'En **série**, les tensions s’ajoutent et la puissance se répartit. Avec une **diode en direct**, on compense la dérive thermique. **Tête-bêche**, on écrête les deux alternances. En **parallèle**, c’est à éviter.',
      ar: 'على **التوالي** تُجمع الجهود وتتوزّع القدرة. ومع **دايود مباشر** نعوّض الانجراف الحراري. و**متعاكسين** نقصّ النصفين. أما على **التوازي** فيجب تجنّبه.',
      en: 'In **series**, voltages add and power is shared. With a **forward diode**, thermal drift is compensated. **Back-to-back**, both half-cycles are clipped. In **parallel**: avoid it.',
    },
    analogyTitle: { fr: 'Des déversoirs empilés ou côte à côte', ar: 'فتحات فائض متراكبة أو متجاورة', en: 'Weirs Stacked or Side by Side' },
    analogyText: {
      fr: 'Empiler deux déversoirs l’un sur l’autre donne un bord deux fois plus haut. Les placer côte à côte, en revanche, ne partage rien : l’eau déborde entièrement par le **plus bas** des deux, même s’il ne l’est que d’un millimètre.',
      ar: 'تكديس فتحتي فائض إحداهما فوق الأخرى يعطي حافّة أعلى بمرّتين. أما وضعهما جنباً إلى جنب فلا يقسم شيئاً: يفيض الماء كلّه من **الأدنى** بينهما، حتى لو كان أدنى بمليمتر واحد فقط.',
      en: 'Stacking two weirs one on top of the other gives an edge twice as high. Placing them side by side, however, shares nothing: the water spills entirely over the **lower** of the two, even if it is lower by a single millimetre.',
    },
    theory: [
      {
        fr: "### En série\n$$V_{tot} = V_{Z1} + V_{Z2} \\qquad P_k = V_{Zk} \\cdot I$$\nLe même courant traverse les deux diodes. On obtient une valeur hors série E24 ou on répartit la chaleur sur deux boîtiers. Les coefficients de température s’ajoutent aussi.\n\n[Exemple : $5{,}1 + 6{,}8\\,\\text{V}$ en série = $11{,}9\\,\\text{V}$ ; à $20\\,\\text{mA}$, l’une dissipe $102\\,\\text{mW}$, l’autre $136\\,\\text{mW}$.]\n\n[À retenir : en série, les tensions et les dérives s’additionnent.]",
        ar: "### على التوالي\n$$V_{tot} = V_{Z1} + V_{Z2} \\qquad P_k = V_{Zk} \\cdot I$$\nيمرّ التيار نفسه في الدايودين. نحصل على قيمة خارج سلسلة E24 أو نوزّع الحرارة على علبتين. وتُجمع معاملات الحرارة أيضاً.\n\n[مثال : $5{,}1 + 6{,}8\\,\\text{V}$ على التوالي = $11{,}9\\,\\text{V}$؛ وعند $20\\,\\text{mA}$ تبدّد الأولى $102\\,\\text{mW}$ والثانية $136\\,\\text{mW}$.]\n\n[للتذكّر : على التوالي تُجمع الجهود والانحرافات.]",
        en: "### In series\n$$V_{tot} = V_{Z1} + V_{Z2} \\qquad P_k = V_{Zk} \\cdot I$$\nThe same current flows through both diodes. This gives a value outside the E24 series, or spreads the heat over two packages. The temperature coefficients add up too.\n\n[Example : $5.1 + 6.8\\,\\text{V}$ in series = $11.9\\,\\text{V}$; at $20\\,\\text{mA}$ one dissipates $102\\,\\text{mW}$, the other $136\\,\\text{mW}$.]\n\n[Key point : in series, voltages and drifts add up.]",
      },
      {
        fr: "### Zener + diode en direct\nUne diode en direct a un coefficient d’environ $-2\\,\\text{mV/K}$. En série avec une Zener $6{,}2\\,\\text{V}$ ($\\approx +2\\,\\text{mV/K}$), les dérives s’annulent presque :\n$$V_{ref} = V_Z + V_F \\approx 6{,}9\\,\\text{V}, \\quad TC \\approx 0$$\nC’est le principe des Zener « compensées » de référence.\n\n[Exemple : Zener $6{,}2\\,\\text{V}$ + 1N4148 en direct : $\\approx 6{,}9\\,\\text{V}$ qui bouge à peine entre $0$ et $50\\,°\\text{C}$.]\n\n[À retenir : une dérive positive + une négative = une référence stable.]",
        ar: "### زينر + دايود مباشر\nللدايود المباشر معامل نحو $-2\\,\\text{mV/K}$. وعلى التوالي مع زينر $6.2\\,\\text{V}$ ($\\approx +2\\,\\text{mV/K}$) يكاد الانجرافان يتلاشيان:\n$$V_{ref} = V_Z + V_F \\approx 6.9\\,\\text{V}, \\quad TC \\approx 0$$\nوهذا مبدأ ثنائيات زينر المرجعية « المعوَّضة ».\n\n[مثال : زينر $6{,}2\\,\\text{V}$ + 1N4148 مباشرةً: $\\approx 6{,}9\\,\\text{V}$ بالكاد تتغيّر بين $0$ و$50\\,°\\text{C}$.]\n\n[للتذكّر : انحراف موجب + انحراف سالب = مرجع ثابت.]",
        en: "### Zener + forward diode\nA forward diode has a coefficient of about $-2\\,\\text{mV/K}$. In series with a $6.2\\,\\text{V}$ Zener ($\\approx +2\\,\\text{mV/K}$), the drifts almost cancel:\n$$V_{ref} = V_Z + V_F \\approx 6.9\\,\\text{V}, \\quad TC \\approx 0$$\nThis is the principle of “compensated” reference Zeners.\n\n[Example : $6.2\\,\\text{V}$ Zener + forward 1N4148: $\\approx 6.9\\,\\text{V}$ that barely moves between $0$ and $50\\,°\\text{C}$.]\n\n[Key point : a positive drift + a negative one = a stable reference.]",
      },
      {
        fr: "### Tête-bêche (anti-série)\nDeux Zener cathode contre cathode : dans chaque sens, l’une claque pendant que l’autre conduit en direct. Le signal est écrêté à\n$$\\pm (V_Z + V_F)$$\nC’est la base des écrêteurs symétriques et des protections de lignes alternatives.\n\n[Exemple : deux Zener $4{,}7\\,\\text{V}$ tête-bêche : signal écrêté à $\\pm 5{,}4\\,\\text{V}$.]\n\n[À retenir : anti-série = écrêtage symétrique à $\\pm (V_Z + V_F)$.]",
        ar: "### متعاكسان (توالٍ معاكس)\nثنائيا زينر مهبطاً لمهبط: في كل اتجاه ينهار أحدهما بينما يمرّر الآخر مباشرة. فتُقصّ الإشارة عند\n$$\\pm (V_Z + V_F)$$\nوهذا أساس القاصّات المتناظرة وحماية الخطوط المتناوبة.\n\n[مثال : زينران $4{,}7\\,\\text{V}$ متعاكستان: تُقصّ الإشارة عند $\\pm 5{,}4\\,\\text{V}$.]\n\n[للتذكّر : التوالي المتعاكس = قصّ متناظر عند $\\pm (V_Z + V_F)$.]",
        en: "### Back-to-back (anti-series)\nTwo Zeners cathode to cathode: in each direction one breaks down while the other conducts forward. The signal is clipped at\n$$\\pm (V_Z + V_F)$$\nThis is the basis of symmetric clippers and AC line protection.\n\n[Example : two back-to-back $4.7\\,\\text{V}$ Zeners: the signal is clipped at $\\pm 5.4\\,\\text{V}$.]\n\n[Key point : anti-series = symmetrical clipping at $\\pm (V_Z + V_F)$.]",
      },
      {
        fr: "### En parallèle : à proscrire\nDeux Zener « identiques » n’ont jamais exactement la même $V_Z$ (tolérance $\\pm 5\\,\\%$). Celle de plus faible tension prend presque tout le courant, chauffe, et sa tension évolue encore. Pour plus de puissance, on prend une Zener plus grosse ou un **transistor ballast**.\n\n[Note pédagogique : le simulateur montre ce déséquilibre avec seulement $0{,}3\\,\\text{V}$ d’écart, bien dans la tolérance.]\n\n[Exemple : $5{,}0$ et $5{,}3\\,\\text{V}$ en parallèle : la $5{,}0\\,\\text{V}$ prend tout le courant, l’autre reste quasiment bloquée.]\n\n[À retenir : jamais de Zener en parallèle : une seule travaille.]",
        ar: "### على التوازي: ممنوع\nلا يكون لثنائيي زينر « متطابقين » أبداً $V_Z$ نفسه بالضبط (تفاوت $\\pm 5\\,\\%$). فيأخذ صاحب الجهد الأصغر كل التيار تقريباً، فيسخن، ويتغيّر جهده أكثر. ولمزيد من القدرة نأخذ زينر أكبر أو **ترانزستور تمرير**.\n\n[ملاحظة تربوية : يُظهر المحاكي هذا الاختلال بفرق $0.3\\,\\text{V}$ فقط، وهو ضمن التفاوت.]\n\n[مثال : $5{,}0$ و$5{,}3\\,\\text{V}$ على التوازي: تأخذ الـ $5{,}0\\,\\text{V}$ كل التيار وتبقى الأخرى شبه محجوبة.]\n\n[للتذكّر : لا زينر على التوازي أبداً: واحدة فقط تعمل.]",
        en: "### In parallel: don’t\nTwo “identical” Zeners never have exactly the same $V_Z$ (tolerance $\\pm 5\\,\\%$). The lower-voltage one takes almost all the current, heats up, and its voltage drifts further. For more power, use a bigger Zener or a **ballast transistor**.\n\n[Teaching note: the simulator shows this imbalance with only $0.3\\,\\text{V}$ of mismatch, well within tolerance.]\n\n[Example : $5.0$ and $5.3\\,\\text{V}$ in parallel: the $5.0\\,\\text{V}$ one takes all the current, the other stays almost blocked.]\n\n[Key point : never put Zeners in parallel: only one does the work.]",
      },
    ],
    formula: '$V_{série} = V_{Z1} + V_{Z2} \\quad \\cdot \\quad V_{ref} = V_Z + V_F \\quad \\cdot \\quad V_{écrêt} = \\pm (V_Z + V_F)$',
    formulaVars: [
      { symbol: '$V_F$', meaning: { fr: 'Tension directe d’une diode (≈ 0,7 V, −2 mV/K)', ar: 'الجهد المباشر لدايود (≈ 0.7 V، −2 mV/K)', en: 'Forward voltage of a diode (≈ 0.7 V, −2 mV/K)' }, unit: '$\\text{V}$' },
      { symbol: '$V_{Z1}, V_{Z2}$', meaning: { fr: 'Tensions des deux Zener', ar: 'جهدا ثنائيي زينر', en: 'Voltages of the two Zeners' }, unit: '$\\text{V}$' },
      { symbol: '$TC$', meaning: { fr: 'Coefficients de température (s’ajoutent en série)', ar: 'معاملات الحرارة (تُجمع على التوالي)', en: 'Temperature coefficients (add in series)' }, unit: '$\\text{mV/K}$' },
    ],
    examples: [
      {
        id: 'series-2x',
        pageRef: 'Ex. 9.1',
        title: { fr: '2 × 12 V en série = 24 V', ar: '2 × 12 V على التوالي = 24 V', en: '2 × 12 V in Series = 24 V' },
        summary: {
          fr: 'Deux Zener $12\\,\\text{V}$ en série sur $30\\,\\text{V}$ via $330\\,\\Omega$ : $V \\approx 24{,}0\\,\\text{V}$, $I \\approx 18\\,\\text{mA}$, $\\approx 0{,}22\\,\\text{W}$ dans chaque boîtier.',
          ar: 'ثنائيا زينر $12\\,\\text{V}$ على التوالي على $30\\,\\text{V}$ عبر $330\\,\\Omega$: $V \\approx 24.0\\,\\text{V}$، $I \\approx 18\\,\\text{mA}$، و $\\approx 0.22\\,\\text{W}$ في كل علبة.',
          en: 'Two $12\\,\\text{V}$ Zeners in series on $30\\,\\text{V}$ through $330\\,\\Omega$: $V \\approx 24.0\\,\\text{V}$, $I \\approx 18\\,\\text{mA}$, $\\approx 0.22\\,\\text{W}$ in each package.',
        },
        howItWorks: {
          fr: '1. $I = (30 - 24)/330 \\approx 18\\,\\text{mA}$.\n2. Chaque diode dissipe $12 \\times 18\\,\\text{mA} \\approx 0{,}22\\,\\text{W}$ : deux fois moins qu’une Zener $24\\,\\text{V}$ seule.\n3. **Revers** : les dérives s’ajoutent, $TC \\approx 2 \\times 8{,}4 = +16{,}8\\,\\text{mV/K}$.\n\nModifiez $V_{Z2}$ pour fabriquer des valeurs intermédiaires ($12 + 3{,}3 = 15{,}3\\,\\text{V}$…).',
          ar: '1. $I = (30 - 24)/330 \\approx 18\\,\\text{mA}$.\n2. يبدّد كل دايود $12 \\times 18\\,\\text{mA} \\approx 0.22\\,\\text{W}$: نصف ما يبدّده زينر $24\\,\\text{V}$ وحده.\n3. **العيب**: تُجمع الانجرافات، $TC \\approx 2 \\times 8.4 = +16.8\\,\\text{mV/K}$.\n\nغيّر $V_{Z2}$ لصنع قيم وسيطة ($12 + 3.3 = 15.3\\,\\text{V}$…).',
          en: '1. $I = (30 - 24)/330 \\approx 18\\,\\text{mA}$.\n2. Each diode dissipates $12 \\times 18\\,\\text{mA} \\approx 0.22\\,\\text{W}$: half as much as a single $24\\,\\text{V}$ Zener.\n3. **Downside**: the drifts add, $TC \\approx 2 \\times 8.4 = +16.8\\,\\text{mV/K}$.\n\nChange $V_{Z2}$ to build in-between values ($12 + 3.3 = 15.3\\,\\text{V}$…).',
        },
        components: ['V_s = 30 V', 'R = 330 Ω', '2 × Zener 12 V'],
      },
      {
        id: 'zener-diode-ref',
        pageRef: 'Ex. 9.2',
        title: { fr: 'Référence compensée 6,2 V + diode', ar: 'مرجع معوَّض 6.2 V + دايود', en: 'Compensated 6.2 V + Diode Reference' },
        summary: {
          fr: 'Une Zener $6{,}2\\,\\text{V}$ et une diode en direct, alimentées par $12\\,\\text{V}$ via $680\\,\\Omega$ : $V_{ref} \\approx 6{,}83\\,\\text{V}$ avec $TC \\approx +0{,}1\\,\\text{mV/K}$ au lieu de $+2{,}1\\,\\text{mV/K}$.',
          ar: 'زينر $6.2\\,\\text{V}$ ودايود مباشر، يُغذَّيان بـ $12\\,\\text{V}$ عبر $680\\,\\Omega$: $V_{ref} \\approx 6.83\\,\\text{V}$ مع $TC \\approx +0.1\\,\\text{mV/K}$ بدل $+2.1\\,\\text{mV/K}$.',
          en: 'A $6.2\\,\\text{V}$ Zener and a forward diode, fed from $12\\,\\text{V}$ through $680\\,\\Omega$: $V_{ref} \\approx 6.83\\,\\text{V}$ with $TC \\approx +0.1\\,\\text{mV/K}$ instead of $+2.1\\,\\text{mV/K}$.',
        },
        howItWorks: {
          fr: '- Le graphe trace la dérive $\\Delta V$ entre $-20$ et $100\\,°\\text{C}$ : la Zener seule dérive d’environ $250\\,\\text{mV}$, l’ensemble compensé d’une dizaine de mV seulement.\n- La compensation n’est bonne qu’avec une Zener d’environ $6{,}2\\,\\text{V}$ : essayez $12\\,\\text{V}$, il reste $\\approx +6\\,\\text{mV/K}$.\n- Le courant doit rester stable : sinon $r_z$ et la diode ajoutent leurs propres variations.',
          ar: '- يرسم المنحنى الانجراف $\\Delta V$ بين $-20$ و $100\\,°\\text{C}$: ينجرف زينر وحده بنحو $250\\,\\text{mV}$، والمجموع المعوَّض بنحو عشرة mV فقط.\n- لا يكون التعويض جيداً إلا مع زينر يقارب $6.2\\,\\text{V}$: جرّب $12\\,\\text{V}$، يبقى $\\approx +6\\,\\text{mV/K}$.\n- يجب أن يبقى التيار ثابتاً: وإلا أضافت $r_z$ والدايود تغيّراتهما الخاصة.',
          en: '- The plot traces the drift $\\Delta V$ from $-20$ to $100\\,°\\text{C}$: the Zener alone drifts by about $250\\,\\text{mV}$, the compensated pair by only a dozen mV or so.\n- The compensation only works well with a Zener of about $6.2\\,\\text{V}$: try $12\\,\\text{V}$, $\\approx +6\\,\\text{mV/K}$ remains.\n- The current must stay stable: otherwise $r_z$ and the diode add their own variations.',
        },
        components: ['Zener 6.2 V', '1N4148 (V_F)', 'R = 680 Ω', 'V_s = 12 V'],
      },
      {
        id: 'parallel-hog',
        pageRef: 'Ex. 9.3',
        title: { fr: 'Deux Zener en parallèle (piège)', ar: 'ثنائيا زينر على التوازي (فخّ)', en: 'Two Zeners in Parallel (Trap)' },
        summary: {
          fr: 'Une Zener $5{,}1\\,\\text{V}$ et une « $5{,}4\\,\\text{V}$ » (même référence, autre lot) en parallèle : la première prend $\\approx 72\\,\\%$ des $138\\,\\text{mA}$.',
          ar: 'زينر $5.1\\,\\text{V}$ وآخر « $5.4\\,\\text{V}$ » (المرجع نفسه، دفعة أخرى) على التوازي: يأخذ الأوّل $\\approx 72\\,\\%$ من $138\\,\\text{mA}$.',
          en: 'A $5.1\\,\\text{V}$ Zener and a “$5.4\\,\\text{V}$” one (same part number, another batch) in parallel: the first takes $\\approx 72\\,\\%$ of the $138\\,\\text{mA}$.',
        },
        howItWorks: {
          fr: '- Les deux diodes voient **la même tension** : celle qui claque la première fixe le niveau.\n- L’autre n’est qu’à peine au-dessus de son coude : elle ne reçoit que le reste.\n- Rapprochez $V_{Z2}$ de $V_{Z1}$ : le partage ne s’équilibre que si les tensions sont **identiques à quelques mV**, ce qui n’arrive jamais en pratique.',
          ar: '- يرى الدايودان **الجهد نفسه**: الذي ينهار أوّلاً يثبّت المستوى.\n- والآخر بالكاد فوق منعطفه: فلا يتلقّى إلا الباقي.\n- قرّب $V_{Z2}$ من $V_{Z1}$: لا يتوازن التقاسم إلا إذا كان الجهدان **متطابقين ببضعة mV**، وهو ما لا يحدث عملياً.',
          en: '- Both diodes see **the same voltage**: the one that breaks down first sets the level.\n- The other is barely above its knee: it only gets what is left.\n- Bring $V_{Z2}$ closer to $V_{Z1}$: sharing only balances if the voltages are **identical to within a few mV**, which never happens in practice.',
        },
        components: ['V_s = 12 V', 'R = 47 Ω', 'Z₁ 5.1 V ∥ Z₂ 5.4 V'],
      },
      {
        id: 'back-to-back',
        pageRef: 'Ex. 9.4',
        title: { fr: 'Écrêteur tête-bêche ±5,8 V', ar: 'قاصّ متعاكس ±5.8 V', en: '±5.8 V Back-to-Back Clipper' },
        summary: {
          fr: 'Deux Zener $5{,}1\\,\\text{V}$ tête-bêche limitent une sinusoïde de $12\\,\\text{V}$ crête à environ $\\pm 5{,}7\\,\\text{V}$, symétriquement.',
          ar: 'ثنائيا زينر $5.1\\,\\text{V}$ متعاكسان يحدّان جيبية قمّتها $12\\,\\text{V}$ عند نحو $\\pm 5.7\\,\\text{V}$ بشكل متناظر.',
          en: 'Two back-to-back $5.1\\,\\text{V}$ Zeners limit a $12\\,\\text{V}$ peak sine wave to about $\\pm 5.7\\,\\text{V}$, symmetrically.',
        },
        howItWorks: {
          fr: '- Alternance positive : $Z_1$ claque ($5{,}1\\,\\text{V}$), $Z_2$ conduit en direct ($0{,}7\\,\\text{V}$).\n- Alternance négative : les rôles s’inversent.\n- Le seuil théorique est $\\pm 5{,}8\\,\\text{V}$ ; on mesure un peu moins car le courant de crête ($\\approx 6\\,\\text{mA}$) est faible.\n- Le graphe de transfert $V_{out}(V_{in})$ montre la zone linéaire au centre et les deux plateaux.',
          ar: '- النصف الموجب: ينهار $Z_1$ ($5.1\\,\\text{V}$) ويمرّر $Z_2$ مباشرة ($0.7\\,\\text{V}$).\n- النصف السالب: تنعكس الأدوار.\n- العتبة النظرية $\\pm 5.8\\,\\text{V}$؛ ونقيس أقلّ قليلاً لأن تيار القمّة ($\\approx 6\\,\\text{mA}$) ضعيف.\n- يُظهر منحنى التحويل $V_{out}(V_{in})$ المنطقة الخطّية في الوسط والهضبتين.',
          en: '- Positive half-cycle: $Z_1$ breaks down ($5.1\\,\\text{V}$), $Z_2$ conducts forward ($0.7\\,\\text{V}$).\n- Negative half-cycle: the roles swap.\n- The theoretical threshold is $\\pm 5.8\\,\\text{V}$; slightly less is measured because the peak current ($\\approx 6\\,\\text{mA}$) is low.\n- The $V_{out}(V_{in})$ transfer plot shows the linear zone in the middle and the two plateaus.',
        },
        components: ['V̂_in = 12 V / 50 Hz', 'R = 1 kΩ', '2 × Zener 5.1 V', 'R_L = 10 kΩ'],
      },
    ],
    prediction: {
      question: {
        fr: 'On met en série une Zener $9{,}1\\,\\text{V}$ et une Zener $3{,}3\\,\\text{V}$. Quelle tension totale obtient-on (courant suffisant) ?',
        ar: 'نضع على التوالي زينر $9.1\\,\\text{V}$ وزينر $3.3\\,\\text{V}$. ما الجهد الكلي الذي نحصل عليه (بتيار كافٍ)؟',
        en: 'A $9.1\\,\\text{V}$ Zener and a $3.3\\,\\text{V}$ Zener are put in series. What total voltage results (with enough current)?',
      },
      options: [
        { fr: '3,3 V', ar: '3.3 V', en: '3.3 V' },
        { fr: '9,1 V', ar: '9.1 V', en: '9.1 V' },
        { fr: '12,4 V', ar: '12.4 V', en: '12.4 V' },
      ],
      correctIndex: 2,
      explanation: {
        fr: '**Réponse : 12,4 V.** En série, les tensions Zener s’additionnent : $9{,}1 + 3{,}3 = 12{,}4\\,\\text{V}$. En parallèle, on n’obtiendrait que $\\approx 3{,}3\\,\\text{V}$ (la plus basse impose sa tension).',
        ar: '**الجواب: 12.4 V.** على التوالي تُجمع جهود زينر: $9.1 + 3.3 = 12.4\\,\\text{V}$. وعلى التوازي لن نحصل إلا على $\\approx 3.3\\,\\text{V}$ (الأدنى يفرض جهده).',
        en: '**Answer: 12.4 V.** In series, Zener voltages add: $9.1 + 3.3 = 12.4\\,\\text{V}$. In parallel you would only get $\\approx 3.3\\,\\text{V}$ (the lowest one imposes its voltage).',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Pour l’écrêteur tête-bêche, utilisez un générateur basse fréquence et l’oscilloscope en mode XY : la caractéristique de transfert apparaît directement, avec ses deux plateaux.',
      ar: '**نصيحة تربوية.** للقاصّ المتعاكس استعمل مولّد ترددات منخفضة وراسم الإشارة بنمط XY: تظهر مميّزة التحويل مباشرة بهضبتيها.',
      en: '**Teaching tip.** For the back-to-back clipper, use a low-frequency generator and the oscilloscope in XY mode: the transfer characteristic appears directly, with its two plateaus.',
    },
  },

  // ------------------------------------------------------------------ 10
  {
    id: 10,
    slug: 'zener-applications',
    pageRef: 'Ch. 10 · Applications',
    title: {
      fr: 'Applications principales : régulateurs, protection, références',
      ar: 'التطبيقات الرئيسية: المنظّمات والحماية والمراجع',
      en: 'Main Applications: Regulators, Protection, References',
    },
    subtitle: {
      fr: 'La Zener sert à **fixer** une tension (régulateur, référence) ou à la **limiter** (protection, écrêtage). Associée à un transistor, elle régule des centaines de milliampères.',
      ar: 'يُستعمل زينر **لتثبيت** جهد (منظّم، مرجع) أو **لتحديده** (حماية، قصّ). ومع ترانزستور ينظّم مئات الميلي أمبير.',
      en: 'The Zener is used to **set** a voltage (regulator, reference) or to **limit** it (protection, clipping). Paired with a transistor, it regulates hundreds of milliamps.',
    },
    analogyTitle: { fr: 'Le niveau de référence qui commande une vanne', ar: 'مستوى مرجعي يتحكّم في صمام', en: 'A Reference Level That Drives a Valve' },
    analogyText: {
      fr: 'Plutôt que de faire déborder toute l’eau, on se sert du petit réservoir à niveau constant pour **commander une grosse vanne** (le transistor) qui alimente la ville. Le trop-plein ne voit plus passer qu’un mince filet : il n’est plus surchargé.',
      ar: 'بدل أن نجعل كل الماء يفيض، نستعمل الخزّان الصغير ذا المستوى الثابت **للتحكّم في صمام كبير** (الترانزستور) يغذّي المدينة. ولا يمرّ في فتحة الفائض إلا خيط رفيع: فلم تعد محمّلة فوق طاقتها.',
      en: 'Instead of spilling all the water, the small constant-level tank is used to **drive a big valve** (the transistor) feeding the town. The overflow only sees a thin trickle: it is no longer overloaded.',
    },
    theory: [
      {
        fr: "### Régulateur à transistor ballast\nLa Zener fixe la **base** d’un NPN monté en collecteur commun ; la sortie est prise sur l’émetteur :\n$$V_{out} = V_Z - V_{BE} \\approx V_Z - 0{,}65\\,\\text{V}$$\nLa Zener ne fournit plus que le courant de base $I_L/(\\beta+1)$ : elle peut réguler des courants $\\beta$ fois plus grands.\n\n[Exemple : Zener $5{,}6\\,\\text{V}$ + NPN de $\\beta = 100$ : sortie $\\approx 4{,}95\\,\\text{V}$ ; pour $500\\,\\text{mA}$ en sortie, la Zener ne fournit que $5\\,\\text{mA}$ de base.]\n\n[À retenir : la Zener fixe la tension, le transistor fournit le courant.]",
        ar: "### منظّم بترانزستور تمرير\nيثبّت زينر **قاعدة** ترانزستور NPN مركّب بمجمّع مشترك؛ ويؤخذ الخرج من الباعث:\n$$V_{out} = V_Z - V_{BE} \\approx V_Z - 0.65\\,\\text{V}$$\nلم يعد زينر يوفّر إلا تيار القاعدة $I_L/(\\beta+1)$: فيستطيع تنظيم تيارات أكبر بـ $\\beta$ مرة.\n\n[مثال : زينر $5{,}6\\,\\text{V}$ + NPN بـ $\\beta = 100$: خرج $\\approx 4{,}95\\,\\text{V}$؛ ولـ $500\\,\\text{mA}$ في الخرج لا تعطي الزينر سوى $5\\,\\text{mA}$ للقاعدة.]\n\n[للتذكّر : الزينر تثبّت الجهد، والترانزستور يعطي التيار.]",
        en: "### Ballast-transistor regulator\nThe Zener sets the **base** of an NPN in common-collector configuration; the output is taken from the emitter:\n$$V_{out} = V_Z - V_{BE} \\approx V_Z - 0.65\\,\\text{V}$$\nThe Zener now only supplies the base current $I_L/(\\beta+1)$: it can regulate currents $\\beta$ times larger.\n\n[Example : $5.6\\,\\text{V}$ Zener + NPN with $\\beta = 100$: output $\\approx 4.95\\,\\text{V}$; for $500\\,\\text{mA}$ out, the Zener only supplies $5\\,\\text{mA}$ of base current.]\n\n[Key point : the Zener sets the voltage, the transistor supplies the current.]",
      },
      {
        fr: "### Protection contre les surtensions\nPlacée en parallèle sur une entrée sensible (après une résistance série), la Zener **écrête** toute tension supérieure à $V_Z$ et toute tension négative à $-0{,}7\\,\\text{V}$. Exemples : entrée de microcontrôleur, grille de MOSFET (Zener $15\\,\\text{V}$ entre grille et source), ligne de capteur.\n\n[Exemple : grille de MOSFET pilotée en $12\\,\\text{V}$ : une Zener de $15\\,\\text{V}$ entre grille et source la garde sous sa limite de $\\pm 20\\,\\text{V}$.]\n\n[À retenir : résistance série + Zener : l’entrée ne dépasse jamais $V_Z$.]",
        ar: "### الحماية من فرط الجهد\nإذا وُضع زينر على التوازي مع دخل حسّاس (بعد مقاومة تسلسلية) فإنه **يقصّ** كل جهد يفوق $V_Z$ وكل جهد سالب عند $-0.7\\,\\text{V}$. أمثلة: دخل متحكّم دقيق، بوابة MOSFET (زينر $15\\,\\text{V}$ بين البوابة والمنبع)، خطّ حسّاس.\n\n[مثال : بوابة MOSFET تُقاد بـ $12\\,\\text{V}$: زينر $15\\,\\text{V}$ بين البوابة والمنبع تبقيها تحت حدّها $\\pm 20\\,\\text{V}$.]\n\n[للتذكّر : مقاومة على التوالي + زينر: لا يتجاوز المدخل أبداً $V_Z$.]",
        en: "### Overvoltage protection\nPlaced in parallel with a sensitive input (after a series resistor), the Zener **clips** any voltage above $V_Z$ and any negative voltage at $-0.7\\,\\text{V}$. Examples: microcontroller input, MOSFET gate ($15\\,\\text{V}$ Zener between gate and source), sensor line.\n\n[Example : a MOSFET gate driven at $12\\,\\text{V}$: a $15\\,\\text{V}$ Zener from gate to source keeps it under its $\\pm 20\\,\\text{V}$ limit.]\n\n[Key point : series resistor + Zener: the input never goes above $V_Z$.]",
      },
      {
        fr: "### Référence de tension\nAlimentée par un courant stable, une Zener bien choisie (≈ $5{,}6\\,\\text{V}$, ou $6{,}2\\,\\text{V}$ + diode) fournit une tension de référence pour un comparateur, un CAN ou un chargeur. Pour une précision meilleure que $1\\,\\%$, on utilise aujourd’hui des références intégrées (TL431, bandgap).\n\n[Exemple : Zener $5{,}6\\,\\text{V}$ alimentée à $5\\,\\text{mA}$ constants : référence correcte pour un seuil ; un TL431B atteint $\\pm 0{,}5\\,\\%$.]\n\n[À retenir : Zener pour une référence simple ; référence intégrée pour la précision.]",
        ar: "### مرجع الجهد\nزينر مُحسَن الاختيار (≈ $5.6\\,\\text{V}$، أو $6.2\\,\\text{V}$ + دايود)، يُغذّى بتيار ثابت، يوفّر جهداً مرجعياً لمقارن أو محوّل تماثلي-رقمي أو شاحن. ولدقّة أفضل من $1\\,\\%$ نستعمل اليوم مراجع مدمجة (TL431، bandgap).\n\n[مثال : زينر $5{,}6\\,\\text{V}$ بتيار ثابت $5\\,\\text{mA}$: مرجع مقبول لعتبة؛ وTL431B يبلغ $\\pm 0{,}5\\,\\%$.]\n\n[للتذكّر : زينر لمرجع بسيط؛ ومرجع مدمج للدقّة.]",
        en: "### Voltage reference\nFed by a stable current, a well-chosen Zener (≈ $5.6\\,\\text{V}$, or $6.2\\,\\text{V}$ + diode) provides a reference voltage for a comparator, an ADC or a charger. For better than $1\\,\\%$ accuracy, integrated references (TL431, bandgap) are used today.\n\n[Example : a $5.6\\,\\text{V}$ Zener fed a constant $5\\,\\text{mA}$: a decent threshold reference; a TL431B reaches $\\pm 0.5\\,\\%$.]\n\n[Key point : Zener for a simple reference; an integrated reference for precision.]",
      },
      {
        fr: "### Autres usages\n- **Décalage de niveau** : une Zener en série « retire » $V_Z$ à une tension (indicateur de batterie, voltmètre à zéro décalé).\n- **Démagnétisation rapide** d’un relais : Zener + diode sur la bobine.\n- **Diodes TVS** : des Zener optimisées pour absorber des impulsions de plusieurs centaines de watts.\n\n[Note pédagogique : les régulateurs intégrés (78xx, LDO) contiennent eux-mêmes une référence, puis un amplificateur et un transistor ballast : c’est le chapitre 10 en un seul boîtier.]\n\n[Exemple : indicateur de batterie : une Zener de $10\\,\\text{V}$ en série avec une LED rouge s’allume quand la batterie dépasse environ $12\\,\\text{V}$.]\n\n[À retenir : une Zener sait aussi retirer, écrêter ou absorber une tension.]",
        ar: "### استعمالات أخرى\n- **إزاحة المستوى**: زينر على التوالي « ينقص » $V_Z$ من جهد (مؤشّر بطارية، فولتمتر بصفر مزاح).\n- **إزالة مغنطة سريعة** لمرحّل: زينر + دايود على الوشيعة.\n- **ثنائيات TVS**: ثنائيات زينر محسّنة لامتصاص نبضات من عدّة مئات من الواط.\n\n[ملاحظة تربوية : تحتوي المنظّمات المدمجة (78xx، LDO) نفسها على مرجع ثم مضخّم وترانزستور تمرير: إنه الفصل 10 في علبة واحدة.]\n\n[مثال : مؤشّر بطارية: زينر $10\\,\\text{V}$ على التوالي مع LED حمراء تضيء عندما تتجاوز البطارية نحو $12\\,\\text{V}$.]\n\n[للتذكّر : الزينر تعرف أيضاً كيف تطرح جهداً أو تقصّه أو تمتصّه.]",
        en: "### Other uses\n- **Level shifting**: a Zener in series “subtracts” $V_Z$ from a voltage (battery indicator, offset-zero voltmeter).\n- **Fast relay release**: Zener + diode across the coil.\n- **TVS diodes**: Zeners optimised to absorb pulses of several hundred watts.\n\n[Teaching note: integrated regulators (78xx, LDO) themselves contain a reference, then an amplifier and a ballast transistor: chapter 10 in a single package.]\n\n[Example : battery indicator: a $10\\,\\text{V}$ Zener in series with a red LED lights when the battery goes above about $12\\,\\text{V}$.]\n\n[Key point : a Zener can also subtract, clip or absorb a voltage.]",
      },
    ],
    formula: '$V_{out} = V_Z - V_{BE} \\quad \\cdot \\quad I_Z = I_R - \\dfrac{I_L}{\\beta + 1} \\quad \\cdot \\quad P_Q = (V_{in} - V_{out})\\,I_L$',
    formulaVars: [
      { symbol: '$V_{BE}$', meaning: { fr: 'Tension base-émetteur (≈ 0,65 V)', ar: 'جهد القاعدة-الباعث (≈ 0.65 V)', en: 'Base-emitter voltage (≈ 0.65 V)' }, unit: '$\\text{V}$' },
      { symbol: '$\\beta$', meaning: { fr: 'Gain en courant du transistor', ar: 'ربح التيار للترانزستور', en: 'Transistor current gain' }, unit: '—' },
      { symbol: '$P_Q$', meaning: { fr: 'Puissance dissipée par le transistor', ar: 'القدرة التي يبدّدها الترانزستور', en: 'Power dissipated by the transistor' }, unit: '$\\text{W}$' },
    ],
    examples: [
      {
        id: 'ballast-reg',
        pageRef: 'Ex. 10.1',
        title: { fr: 'Alimentation 11 V / 240 mA à ballast', ar: 'تغذية 11 V / 240 mA بترانزستور تمرير', en: '11 V / 240 mA Ballast Supply' },
        summary: {
          fr: 'Zener $12\\,\\text{V}$ + NPN ($\\beta = 100$) sur $18\\,\\text{V}$, charge $47\\,\\Omega$ : $V_{out} \\approx 11{,}1\\,\\text{V}$, $I_L \\approx 237\\,\\text{mA}$, et la Zener ne fournit que $\\approx 2{,}3\\,\\text{mA}$ de courant de base.',
          ar: 'زينر $12\\,\\text{V}$ + NPN ($\\beta = 100$) على $18\\,\\text{V}$ وحمل $47\\,\\Omega$: $V_{out} \\approx 11.1\\,\\text{V}$، $I_L \\approx 237\\,\\text{mA}$، ولا يوفّر زينر إلا $\\approx 2.3\\,\\text{mA}$ تيار قاعدة.',
          en: '$12\\,\\text{V}$ Zener + NPN ($\\beta = 100$) on $18\\,\\text{V}$, $47\\,\\Omega$ load: $V_{out} \\approx 11.1\\,\\text{V}$, $I_L \\approx 237\\,\\text{mA}$, and the Zener supplies only $\\approx 2.3\\,\\text{mA}$ of base current.',
        },
        howItWorks: {
          fr: '1. $V_{out} = V_Z - V_{BE} \\approx 11{,}9 - 0{,}73 \\approx 11{,}1\\,\\text{V}$ ($V_{BE}$ augmente un peu avec le courant).\n2. $I_B = 237\\,\\text{mA}/101 \\approx 2{,}3\\,\\text{mA}$.\n3. La Zener garde $\\approx 6{,}7\\,\\text{mA}$ : largement au-dessus de son coude.\n4. **Sans transistor**, la même charge ferait chuter la sortie à $\\approx 1{,}2\\,\\text{V}$.\n5. Le transistor dissipe $(18 - 11{,}1) \\times 0{,}237 \\approx 1{,}6\\,\\text{W}$ : radiateur obligatoire.',
          ar: '1. $V_{out} = V_Z - V_{BE} \\approx 11.9 - 0.73 \\approx 11.1\\,\\text{V}$ (يزداد $V_{BE}$ قليلاً مع التيار).\n2. $I_B = 237\\,\\text{mA}/101 \\approx 2.3\\,\\text{mA}$.\n3. يحتفظ زينر بـ $\\approx 6.7\\,\\text{mA}$: أعلى بكثير من منعطفه.\n4. **بدون ترانزستور** يُسقط الحمل نفسه الخرج إلى $\\approx 1.2\\,\\text{V}$.\n5. يبدّد الترانزستور $(18 - 11.1) \\times 0.237 \\approx 1.6\\,\\text{W}$: المشتّت إلزامي.',
          en: '1. $V_{out} = V_Z - V_{BE} \\approx 11.9 - 0.73 \\approx 11.1\\,\\text{V}$ ($V_{BE}$ rises a little with current).\n2. $I_B = 237\\,\\text{mA}/101 \\approx 2.3\\,\\text{mA}$.\n3. The Zener keeps $\\approx 6.7\\,\\text{mA}$: well above its knee.\n4. **Without the transistor**, the same load would pull the output down to $\\approx 1.2\\,\\text{V}$.\n5. The transistor dissipates $(18 - 11.1) \\times 0.237 \\approx 1.6\\,\\text{W}$: a heatsink is mandatory.',
        },
        components: ['V_in = 18 V', 'R = 680 Ω', 'Zener 12 V', 'NPN BD139 (β ≈ 100)', 'R_L = 47 Ω'],
      },
      {
        id: 'input-protect',
        pageRef: 'Ex. 10.2',
        title: { fr: 'Protection d’une entrée 5 V', ar: 'حماية دخل 5 V', en: 'Protecting a 5 V Input' },
        summary: {
          fr: 'Un signal de $\\pm 12\\,\\text{V}$ attaque une entrée logique $5\\,\\text{V}$ via $1\\,\\text{k}\\Omega$ : la Zener $5{,}1\\,\\text{V}$ limite la tension entre $\\approx -0{,}7$ et $\\approx +5{,}0\\,\\text{V}$.',
          ar: 'إشارة $\\pm 12\\,\\text{V}$ تصل إلى دخل منطقي $5\\,\\text{V}$ عبر $1\\,\\text{k}\\Omega$: يحدّ زينر $5.1\\,\\text{V}$ الجهد بين $\\approx -0.7$ و $\\approx +5.0\\,\\text{V}$.',
          en: 'A $\\pm 12\\,\\text{V}$ signal drives a $5\\,\\text{V}$ logic input through $1\\,\\text{k}\\Omega$: the $5.1\\,\\text{V}$ Zener limits the voltage to between $\\approx -0.7$ and $\\approx +5.0\\,\\text{V}$.',
        },
        howItWorks: {
          fr: '- Alternance positive : au-delà de $5{,}1\\,\\text{V}$, la Zener claque et $R$ absorbe l’excédent.\n- Alternance négative : la Zener conduit en direct et bloque la tension à $-0{,}7\\,\\text{V}$.\n- Courant de crête : $(12 - 5{,}1)/1\\,\\text{k}\\Omega \\approx 7\\,\\text{mA}$ (le simulateur indique $\\approx 11\\,\\text{mA}$ à cause de l’alternance négative).\n- La résistance série est **indispensable** : sans elle, la source débiterait directement dans la Zener.',
          ar: '- النصف الموجب: فوق $5.1\\,\\text{V}$ ينهار زينر وتمتصّ $R$ الفائض.\n- النصف السالب: يمرّر زينر مباشرة ويحجز الجهد عند $-0.7\\,\\text{V}$.\n- تيار القمّة: $(12 - 5.1)/1\\,\\text{k}\\Omega \\approx 7\\,\\text{mA}$ (يبيّن المحاكي $\\approx 11\\,\\text{mA}$ بسبب النصف السالب).\n- المقاومة التسلسلية **ضرورية**: بدونها يصبّ المصدر تياره مباشرة في زينر.',
          en: '- Positive half-cycle: above $5.1\\,\\text{V}$ the Zener breaks down and $R$ absorbs the excess.\n- Negative half-cycle: the Zener conducts forward and holds the voltage at $-0.7\\,\\text{V}$.\n- Peak current: $(12 - 5.1)/1\\,\\text{k}\\Omega \\approx 7\\,\\text{mA}$ (the simulator shows $\\approx 11\\,\\text{mA}$ because of the negative half-cycle).\n- The series resistor is **essential**: without it, the source would drive straight into the Zener.',
        },
        components: ['V̂_in = 12 V', 'R = 1 kΩ', 'Zener 5.1 V', 'R_in = 10 kΩ'],
      },
      {
        id: 'ref-compensated',
        pageRef: 'Ex. 10.3',
        title: { fr: 'Référence stable dans un boîtier à 70 °C', ar: 'مرجع ثابت في علبة عند 70 °C', en: 'Stable Reference in a 70 °C Enclosure' },
        summary: {
          fr: 'La référence $6{,}2\\,\\text{V}$ + diode, alimentée en $15\\,\\text{V}$ via $1\\,\\text{k}\\Omega$, reste à $\\approx 6{,}84\\,\\text{V}$ ; à $70\\,°\\text{C}$ elle n’a bougé que de quelques millivolts.',
          ar: 'يبقى المرجع $6.2\\,\\text{V}$ + دايود، المغذّى بـ $15\\,\\text{V}$ عبر $1\\,\\text{k}\\Omega$، عند $\\approx 6.84\\,\\text{V}$؛ وعند $70\\,°\\text{C}$ لم يتحرّك إلا ببضعة ميلي فولت.',
          en: 'The $6.2\\,\\text{V}$ + diode reference, fed from $15\\,\\text{V}$ through $1\\,\\text{k}\\Omega$, stays at $\\approx 6.84\\,\\text{V}$; at $70\\,°\\text{C}$ it has moved by only a few millivolts.',
        },
        howItWorks: {
          fr: '- Faites varier la température : la courbe rose (Zener seule) monte de $\\approx +2\\,\\text{mV/K}$, la courbe turquoise (compensée) reste presque plate.\n- La tension de la Zener seule aurait bougé de $\\approx 95\\,\\text{mV}$ entre $25$ et $70\\,°\\text{C}$.\n- Ce genre de référence alimente un comparateur de seuil (alarme de batterie, thermostat).',
          ar: '- غيّر الحرارة: يرتفع المنحنى الوردي (زينر وحده) بـ $\\approx +2\\,\\text{mV/K}$، ويبقى المنحنى الفيروزي (المعوَّض) شبه مستوٍ.\n- كان جهد زينر وحده سيتحرّك بنحو $95\\,\\text{mV}$ بين $25$ و $70\\,°\\text{C}$.\n- يغذّي هذا النوع من المراجع مقارن عتبة (إنذار بطارية، منظّم حرارة).',
          en: '- Vary the temperature: the pink curve (Zener alone) climbs by $\\approx +2\\,\\text{mV/K}$, the teal curve (compensated) stays almost flat.\n- The Zener alone would have moved by $\\approx 95\\,\\text{mV}$ between $25$ and $70\\,°\\text{C}$.\n- This kind of reference feeds a threshold comparator (battery alarm, thermostat).',
        },
        components: ['V_s = 15 V', 'R = 1 kΩ', 'Zener 6.2 V + 1N4148', 'T = 70 °C'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans le régulateur à ballast ($V_Z = 12\\,\\text{V}$, $\\beta = 100$), la charge passe de $100$ à $200\\,\\text{mA}$. De combien varie le courant demandé à la Zener ?',
        ar: 'في المنظّم بترانزستور التمرير ($V_Z = 12\\,\\text{V}$، $\\beta = 100$) ينتقل الحمل من $100$ إلى $200\\,\\text{mA}$. بكم يتغيّر التيار المطلوب من زينر؟',
        en: 'In the ballast regulator ($V_Z = 12\\,\\text{V}$, $\\beta = 100$), the load goes from $100$ to $200\\,\\text{mA}$. By how much does the current asked of the Zener change?',
      },
      options: [
        { fr: '100 mA', ar: '100 mA', en: '100 mA' },
        { fr: '≈ 1 mA', ar: '≈ 1 mA', en: '≈ 1 mA' },
        { fr: 'Pas du tout', ar: 'لا يتغيّر إطلاقاً', en: 'Not at all' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : ≈ 1 mA.** Le courant de base passe de $100/101$ à $200/101\\,\\text{mA}$, soit $\\approx 1\\,\\text{mA}$ de plus. C’est pourquoi la sortie reste stable : la Zener voit une variation de charge $\\beta$ fois plus petite.',
        ar: '**الجواب: ≈ 1 mA.** ينتقل تيار القاعدة من $100/101$ إلى $200/101\\,\\text{mA}$، أي $\\approx 1\\,\\text{mA}$ إضافي. ولهذا يبقى الخرج ثابتاً: يرى زينر تغيّراً في الحمل أصغر بـ $\\beta$ مرة.',
        en: '**Answer: ≈ 1 mA.** The base current goes from $100/101$ to $200/101\\,\\text{mA}$, i.e. $\\approx 1\\,\\text{mA}$ more. That is why the output stays stable: the Zener sees a load change $\\beta$ times smaller.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Construisez d’abord le régulateur shunt, chargez-le jusqu’à l’effondrement, puis ajoutez le transistor sans changer $R$ : les élèves voient immédiatement le gain apporté. Terminez en ouvrant la fiche d’un 7805 pour retrouver le même principe.',
      ar: '**نصيحة تربوية.** ابنِ أوّلاً المنظّم التفرّعي وحمّله حتى ينهار، ثم أضف الترانزستور دون تغيير $R$: يرى التلاميذ فوراً المكسب. واختم بفتح ورقة بيانات 7805 لإيجاد المبدأ نفسه.',
      en: '**Teaching tip.** Build the shunt regulator first, load it until it collapses, then add the transistor without changing $R$: students immediately see the gain. Finish by opening a 7805 datasheet to find the same principle.',
    },
  },
];
