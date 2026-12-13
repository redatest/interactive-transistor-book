import { ChapterDef } from '../types';

export const MOTOR_CHAPTERS: ChapterDef[] = [
  // ------------------------------------------------------------------ 1
  {
    id: 1,
    slug: 'motor-principle',
    pageRef: 'Ch. 1 · Principe',
    title: {
      fr: 'Principe de fonctionnement : du courant au mouvement',
      ar: 'مبدأ العمل: من التيار إلى الحركة',
      en: 'Working Principle: from Current to Motion',
    },
    subtitle: {
      fr: 'Un moteur électrique transforme l’énergie électrique en énergie mécanique grâce à une seule loi : un **conducteur parcouru par un courant**, placé dans un **champ magnétique**, subit une force.',
      ar: 'يحوّل المحرّك الكهربائي الطاقة الكهربائية إلى طاقة ميكانيكية بفضل قانون واحد: **ناقل يمرّ فيه تيار** موضوع في **حقل مغناطيسي** يخضع لقوّة.',
      en: 'An electric motor turns electrical energy into mechanical energy thanks to a single law: a **current-carrying conductor** placed in a **magnetic field** feels a force.',
    },
    analogyTitle: { fr: 'La roue à aubes', ar: 'العجلة المائية', en: 'The Water Wheel' },
    analogyText: {
      fr: 'Imaginez une roue à aubes sous une chute d’eau :\n\n- la **hauteur** de la chute joue le rôle de la tension ;\n- le **débit** d’eau est le courant ;\n- la **poussée** de l’eau sur les aubes est le couple ;\n- un **frein** sur l’axe représente la charge.\n\nComme dans un moteur, l’eau ne pousse que les aubes qui sont du bon côté : il faut qu’elles se renouvellent, c’est le rôle du collecteur.',
      ar: 'تخيّل عجلة مائية تحت شلّال:\n\n- **ارتفاع** الشلّال يقوم مقام الجهد؛\n- **تدفّق** الماء هو التيار؛\n- **دفع** الماء على الريش هو العزم؛\n- **مكبح** على المحور يمثّل الحمل.\n\nوكما في المحرّك، لا يدفع الماء إلا الريش الموجودة في الجهة الصحيحة: يجب أن تتجدّد، وهذا دور المبدّل.',
      en: 'Picture a water wheel under a waterfall:\n\n- the **height** of the fall plays the role of voltage;\n- the water **flow** is the current;\n- the **push** of water on the paddles is the torque;\n- a **brake** on the shaft stands for the load.\n\nAs in a motor, the water only pushes the paddles on the right side: they must keep being renewed, which is the job of the commutator.',
    },
    theory: [
      {
        fr: "### La force de Laplace\nUn fil traversé par un courant, plongé dans un aimant, est poussé de côté : tout moteur électrique repose sur cette poussée.\n\nUn conducteur de longueur $L$, parcouru par un courant $I$ et placé dans un champ $B$ perpendiculaire, subit une force :\n$$F = B \\cdot I \\cdot L$$\nSon sens est donné par la **règle de la main droite** (ou du trièdre $\\vec I$, $\\vec B$, $\\vec F$). Avec une bobine de $N$ spires, la force est multipliée par $N$.\n\n[Exemple : $B = 0{,}5\\,\\text{T}$, $I = 2\\,\\text{A}$, $L = 0{,}1\\,\\text{m}$ : $F = 0{,}1\\,\\text{N}$ ; avec $100$ spires, $10\\,\\text{N}$.]\n\n[À retenir : plus de champ, plus de courant, plus de fil = plus de force.]",
        ar: "### قوّة لابلاس\nسلك يمرّ فيه تيار داخل مغناطيس يُدفَع جانباً: كل محرّك كهربائي يقوم على هذه الدفعة.\n\nناقل طوله $L$ يمرّ فيه تيار $I$ وموضوع في حقل $B$ عمودي عليه يخضع لقوّة:\n$$F = B \\cdot I \\cdot L$$\nويُحدَّد اتجاهها بـ **قاعدة اليد اليمنى** (أو الثلاثي $\\vec I$ و $\\vec B$ و $\\vec F$). ومع وشيعة من $N$ لفّة تُضرب القوّة في $N$.\n\n[مثال : $B = 0{,}5\\,\\text{T}$ و$I = 2\\,\\text{A}$ و$L = 0{,}1\\,\\text{m}$: $F = 0{,}1\\,\\text{N}$؛ ومع $100$ لفّة $10\\,\\text{N}$.]\n\n[للتذكّر : مجال أكبر وتيار أكبر وسلك أطول = قوة أكبر.]",
        en: "### The Laplace force\nA current-carrying wire inside a magnet gets pushed sideways: every electric motor relies on that push.\n\nA conductor of length $L$ carrying a current $I$ in a perpendicular field $B$ feels a force:\n$$F = B \\cdot I \\cdot L$$\nIts direction follows the **right-hand rule** (the $\\vec I$, $\\vec B$, $\\vec F$ trihedron). With a coil of $N$ turns, the force is multiplied by $N$.\n\n[Example : $B = 0.5\\,\\text{T}$, $I = 2\\,\\text{A}$, $L = 0.1\\,\\text{m}$: $F = 0.1\\,\\text{N}$; with $100$ turns, $10\\,\\text{N}$.]\n\n[Key point : more field, more current, more wire = more force.]",
      },
      {
        fr: "### Du couple sur une spire\nLes deux côtés d’une spire reçoivent des forces **opposées** : elles forment un couple. Pour une bobine de surface $A = L \\cdot 2r$ :\n$$T = N \\cdot B \\cdot I \\cdot A \\cdot \\sin\\theta$$\nLe couple est maximal quand le plan de la bobine est parallèle au champ ($\\theta = 90°$) et nul quand il lui est perpendiculaire.\n\n[Exemple : $N = 100$, $B = 0{,}5\\,\\text{T}$, $I = 2\\,\\text{A}$, bobine de $2 \\times 5\\,\\text{cm}$ ($A = 10^{-3}\\,\\text{m}^2$) : $T_{max} = 0{,}1\\,\\text{N·m}$.]\n\n[À retenir : deux forces opposées décalées = un couple qui fait tourner.]",
        ar: "### العزم على لفّة\nيتلقّى ضلعا اللفّة قوّتين **متعاكستين**: فتشكّلان عزماً. لوشيعة مساحتها $A = L \\cdot 2r$:\n$$T = N \\cdot B \\cdot I \\cdot A \\cdot \\sin\\theta$$\nيكون العزم أقصى حين يوازي مستوى الوشيعة الحقل ($\\theta = 90°$) ومنعدماً حين يتعامد معه.\n\n[مثال : $N = 100$ و$B = 0{,}5\\,\\text{T}$ و$I = 2\\,\\text{A}$ ووشيعة $2 \\times 5\\,\\text{cm}$ ($A = 10^{-3}\\,\\text{m}^2$): $T_{max} = 0{,}1\\,\\text{N·m}$.]\n\n[للتذكّر : قوّتان متعاكستان ومتباعدتان = عزم يُدير.]",
        en: "### Torque on a loop\nThe two sides of a loop receive **opposite** forces: they form a couple. For a coil of area $A = L \\cdot 2r$:\n$$T = N \\cdot B \\cdot I \\cdot A \\cdot \\sin\\theta$$\nTorque is maximum when the coil plane is parallel to the field ($\\theta = 90°$) and zero when perpendicular to it.\n\n[Example : $N = 100$, $B = 0.5\\,\\text{T}$, $I = 2\\,\\text{A}$, a $2 \\times 5\\,\\text{cm}$ coil ($A = 10^{-3}\\,\\text{m}^2$): $T_{max} = 0.1\\,\\text{N·m}$.]\n\n[Key point : two opposite, offset forces = a torque that turns.]",
      },
      {
        fr: "### Le collecteur : continuer à tourner\nAprès un demi-tour, $\\sin\\theta$ change de signe : le couple s’inverse et la bobine reviendrait en arrière. Le **collecteur** (avec ses balais) inverse le courant au bon moment : le couple garde toujours le même sens. Avec plusieurs bobines décalées, l’ondulation du couple diminue fortement.\n\n[Exemple : un petit moteur de jouet a $3$ lames au collecteur ; un moteur de perceuse en a $20$ ou plus, d’où un couple bien plus régulier.]\n\n[À retenir : le collecteur est un inverseur mécanique synchronisé avec la rotation.]",
        ar: "### المبدّل: الاستمرار في الدوران\nبعد نصف دورة تتغيّر إشارة $\\sin\\theta$: ينعكس العزم وتعود الوشيعة إلى الوراء. **المبدّل** (مع الفرش) يعكس التيار في الوقت المناسب: فيحافظ العزم دائماً على الاتجاه نفسه. ومع عدّة وشائع مزاحة يقلّ تموّج العزم كثيراً.\n\n[مثال : محرّك لعبة صغير له $3$ صفائح في المبدّل؛ ومحرّك مثقاب له $20$ أو أكثر، فيكون عزمه أكثر انتظاماً.]\n\n[للتذكّر : المبدّل عاكس ميكانيكي متزامن مع الدوران.]",
        en: "### The commutator: keep turning\nAfter half a turn, $\\sin\\theta$ changes sign: the torque reverses and the coil would swing back. The **commutator** (with its brushes) reverses the current at the right moment, so the torque always keeps the same direction. With several offset coils, the torque ripple drops sharply.\n\n[Example : a small toy motor has $3$ commutator segments; a drill motor has $20$ or more, so its torque is far smoother.]\n\n[Key point : the commutator is a mechanical reversing switch synchronised with the rotation.]",
      },
      {
        fr: "### Une machine réversible\nUne bobine qui tourne dans un champ voit aussi apparaître une **f.é.m. induite** (loi de Faraday). En moteur, cette f.é.m. s’oppose au courant (loi de Lenz) : c’est la **force contre-électromotrice** $E$. Faites tourner l’arbre de l’extérieur et la même machine devient une **génératrice**.\n\n[Note pédagogique : les vitesses sont notées en $\\text{min}^{-1}$, c’est-à-dire en tours par minute (tr/min, rpm).]\n\n[Exemple : $k = 0{,}02\\,\\text{V·s/rad}$ entraîné à $3000\\,\\text{min}^{-1}$ ($314\\,\\text{rad/s}$) : il produit $E \\approx 6{,}3\\,\\text{V}$ à ses bornes.]\n\n[À retenir : moteur et génératrice sont la même machine, seul le sens de l’énergie change.]",
        ar: "### آلة عكوسة\nوشيعة تدور في حقل تظهر فيها أيضاً **قوّة دافعة كهربائية محرَّضة** (قانون فاراداي). وفي المحرّك تعاكس هذه القوّة التيارَ (قانون لنز): إنها **القوّة الضدّ كهرمحرّكة** $E$. أدِر المحور من الخارج فتصبح الآلة نفسها **مولّداً**.\n\n[ملاحظة تربوية : تُكتب السرعات بـ $\\text{min}^{-1}$، أي دورة في الدقيقة (tr/min أو rpm).]\n\n[مثال : $k = 0{,}02\\,\\text{V·s/rad}$ يُدار بـ $3000\\,\\text{min}^{-1}$ ($314\\,\\text{rad/s}$): ينتج $E \\approx 6{,}3\\,\\text{V}$ بين طرفيه.]\n\n[للتذكّر : المحرّك والمولّد آلة واحدة، يتغيّر اتجاه الطاقة فقط.]",
        en: "### A reversible machine\nA coil turning in a field also develops an **induced EMF** (Faraday’s law). In a motor this EMF opposes the current (Lenz’s law): it is the **back-EMF** $E$. Drive the shaft from outside and the same machine becomes a **generator**.\n\n[Teaching note: speeds are written in $\\text{min}^{-1}$, i.e. revolutions per minute (rpm).]\n\n[Example : $k = 0.02\\,\\text{V·s/rad}$ driven at $3000\\,\\text{min}^{-1}$ ($314\\,\\text{rad/s}$): it produces $E \\approx 6.3\\,\\text{V}$ at its terminals.]\n\n[Key point : motor and generator are the same machine; only the direction of energy changes.]",
      },
    ],
    formula: '$F = N \\cdot B \\cdot I \\cdot L \\quad \\cdot \\quad T = N \\cdot B \\cdot I \\cdot A \\cdot \\sin\\theta$',
    formulaVars: [
      { symbol: '$B$', meaning: { fr: 'Induction magnétique', ar: 'الحثّ المغناطيسي', en: 'Magnetic flux density' }, unit: '$\\text{T}$' },
      { symbol: '$I$', meaning: { fr: 'Courant dans la bobine', ar: 'التيار في الوشيعة', en: 'Coil current' }, unit: '$\\text{A}$' },
      { symbol: '$A$', meaning: { fr: 'Surface de la bobine', ar: 'مساحة الوشيعة', en: 'Coil area' }, unit: '$\\text{m}^2$' },
      { symbol: '$T$', meaning: { fr: 'Couple', ar: 'العزم', en: 'Torque' }, unit: '$\\text{N·m}$' },
    ],
    examples: [
      {
        id: 'laplace',
        pageRef: 'Ex. 1.1',
        title: { fr: 'Bobine de 50 spires dans 0,5 T', ar: 'وشيعة من 50 لفّة في 0.5 T', en: '50-Turn Coil in 0.5 T' },
        summary: {
          fr: 'Avec $I = 2\\,\\text{A}$ et $L = 5\\,\\text{cm}$, chaque côté reçoit $2{,}5\\,\\text{N}$. Sur un rayon de $1{,}5\\,\\text{cm}$ le couple maximal vaut $75\\,\\text{mN·m}$.',
          ar: 'مع $I = 2\\,\\text{A}$ و $L = 5\\,\\text{cm}$ يتلقّى كل ضلع $2.5\\,\\text{N}$. وعلى نصف قطر $1.5\\,\\text{cm}$ يبلغ العزم الأقصى $75\\,\\text{mN·m}$.',
          en: 'With $I = 2\\,\\text{A}$ and $L = 5\\,\\text{cm}$, each side gets $2.5\\,\\text{N}$. On a $1.5\\,\\text{cm}$ radius the peak torque is $75\\,\\text{mN·m}$.',
        },
        howItWorks: {
          fr: '1. **Force** : $F = N \\cdot B \\cdot I \\cdot L = 50 \\times 0{,}5 \\times 2 \\times 0{,}05 = 2{,}5\\,\\text{N}$.\n2. **Couple** : les deux forces agissent à $r = 1{,}5\\,\\text{cm}$ de l’axe : $T_{max} = 2 \\cdot F \\cdot r = 75\\,\\text{mN·m}$.\n3. **Angle** : à $\\theta = 90°$ le bras de levier est maximal, on obtient bien $75\\,\\text{mN·m}$.\n4. **Moyenne** : avec le collecteur, le couple moyen sur un tour vaut $\\frac{2}{\\pi} T_{max} \\approx 48\\,\\text{mN·m}$.\n\nFaites varier $\\theta$ : le couple suit $|\\sin\\theta|$.',
          ar: '1. **القوّة**: $F = N \\cdot B \\cdot I \\cdot L = 50 \\times 0.5 \\times 2 \\times 0.05 = 2.5\\,\\text{N}$.\n2. **العزم**: تؤثّر القوّتان على بعد $r = 1.5\\,\\text{cm}$ من المحور: $T_{max} = 2 \\cdot F \\cdot r = 75\\,\\text{mN·m}$.\n3. **الزاوية**: عند $\\theta = 90°$ يكون ذراع الرافعة أقصى، فنحصل فعلاً على $75\\,\\text{mN·m}$.\n4. **المتوسّط**: مع المبدّل يساوي العزم المتوسّط على دورة $\\frac{2}{\\pi} T_{max} \\approx 48\\,\\text{mN·m}$.\n\nغيّر $\\theta$: يتبع العزم $|\\sin\\theta|$.',
          en: '1. **Force**: $F = N \\cdot B \\cdot I \\cdot L = 50 \\times 0.5 \\times 2 \\times 0.05 = 2.5\\,\\text{N}$.\n2. **Torque**: both forces act at $r = 1.5\\,\\text{cm}$ from the axis: $T_{max} = 2 \\cdot F \\cdot r = 75\\,\\text{mN·m}$.\n3. **Angle**: at $\\theta = 90°$ the lever arm is maximal, giving $75\\,\\text{mN·m}$.\n4. **Average**: with the commutator, the mean torque over a turn is $\\frac{2}{\\pi} T_{max} \\approx 48\\,\\text{mN·m}$.\n\nVary $\\theta$: the torque follows $|\\sin\\theta|$.',
        },
        components: ['B = 0.5 T', 'N = 50', 'I = 2 A', 'L = 5 cm', 'r = 1.5 cm'],
      },
      {
        id: 'no-commutator',
        pageRef: 'Ex. 1.2',
        title: { fr: 'Sans collecteur', ar: 'بدون مبدّل', en: 'Without a Commutator' },
        summary: {
          fr: 'Sans collecteur, le couple devient **négatif** sur un demi-tour : à $\\theta = 240°$ il vaut $-65\\,\\text{mN·m}$. La bobine oscille au lieu de tourner.',
          ar: 'بدون مبدّل يصبح العزم **سالباً** في نصف دورة: عند $\\theta = 240°$ يساوي $-65\\,\\text{mN·m}$. تتأرجح الوشيعة بدل أن تدور.',
          en: 'Without a commutator, torque turns **negative** for half a turn: at $\\theta = 240°$ it is $-65\\,\\text{mN·m}$. The coil rocks instead of turning.',
        },
        howItWorks: {
          fr: '- Le courant garde toujours le même sens dans la bobine.\n- Au-delà de $180°$, $\\sin\\theta < 0$ : $T = 75 \\times \\sin 240° \\approx -65\\,\\text{mN·m}$.\n- Le couple moyen sur un tour est **nul** : la bobine s’immobilise dans la position $\\theta = 0$, perpendiculaire au champ.\n\nRallumez le collecteur : la partie négative de la courbe est « repliée » vers le haut.',
          ar: '- يحافظ التيار دائماً على الاتجاه نفسه في الوشيعة.\n- بعد $180°$ يكون $\\sin\\theta < 0$: $T = 75 \\times \\sin 240° \\approx -65\\,\\text{mN·m}$.\n- العزم المتوسّط على دورة **منعدم**: تستقرّ الوشيعة في الوضع $\\theta = 0$ العمودي على الحقل.\n\nأعد تشغيل المبدّل: يُطوى الجزء السالب من المنحنى نحو الأعلى.',
          en: '- The current always keeps the same direction in the coil.\n- Beyond $180°$, $\\sin\\theta < 0$: $T = 75 \\times \\sin 240° \\approx -65\\,\\text{mN·m}$.\n- The mean torque over a turn is **zero**: the coil settles at $\\theta = 0$, perpendicular to the field.\n\nSwitch the commutator back on: the negative part of the curve is “folded” upwards.',
        },
        components: ['B = 0.5 T', 'I = 2 A', 'θ = 240°'],
      },
      {
        id: 'three-coils',
        pageRef: 'Ex. 1.3',
        title: { fr: 'Trois bobines décalées', ar: 'ثلاث وشائع مزاحة', en: 'Three Offset Coils' },
        summary: {
          fr: 'Avec trois bobines à $60°$ et un collecteur à six lames, le couple ne descend jamais sous $87\\,\\%$ du maximum : ondulation $\\approx 13\\,\\%$, couple moyen $\\approx 72\\,\\text{mN·m}$.',
          ar: 'مع ثلاث وشائع بزاوية $60°$ ومبدّل بست صفائح لا ينزل العزم أبداً تحت $87\\,\\%$ من الأقصى: تموّج $\\approx 13\\,\\%$ وعزم متوسّط $\\approx 72\\,\\text{mN·m}$.',
          en: 'With three coils at $60°$ and a six-segment commutator, torque never drops below $87\\,\\%$ of the maximum: ripple $\\approx 13\\,\\%$, mean torque $\\approx 72\\,\\text{mN·m}$.',
        },
        howItWorks: {
          fr: '- Le collecteur alimente à chaque instant la bobine la mieux placée (la plus proche de $\\theta = 90°$).\n- Le pire cas est à $30°$ du maximum : $\\cos 30° = 0{,}866$, d’où l’ondulation $1 - 0{,}866 \\approx 13\\,\\%$.\n- C’est pourquoi un vrai rotor de moteur à courant continu comporte de nombreuses encoches et lames.',
          ar: '- يغذّي المبدّل في كل لحظة الوشيعة الأحسن موضعاً (الأقرب إلى $\\theta = 90°$).\n- أسوأ حالة على بعد $30°$ من الأقصى: $\\cos 30° = 0.866$، ومنه التموّج $1 - 0.866 \\approx 13\\,\\%$.\n- لهذا يحتوي دوّار محرّك التيار المستمر الحقيقي على عدد كبير من المجاري والصفائح.',
          en: '- At every instant the commutator feeds the best-placed coil (closest to $\\theta = 90°$).\n- The worst case is $30°$ from the maximum: $\\cos 30° = 0.866$, hence the ripple $1 - 0.866 \\approx 13\\,\\%$.\n- That is why a real DC motor rotor has many slots and commutator segments.',
        },
        components: ['3 coils', '6 segments', 'T_max = 75 mN·m'],
      },
    ],
    prediction: {
      question: {
        fr: 'On double à la fois le courant $I$ et le champ $B$. Le couple maximal de la bobine…',
        ar: 'نضاعف التيار $I$ والحقل $B$ معاً. العزم الأقصى للوشيعة…',
        en: 'Both the current $I$ and the field $B$ are doubled. The coil’s peak torque…',
      },
      options: [
        { fr: 'double', ar: 'يتضاعف', en: 'doubles' },
        { fr: 'est multiplié par 4', ar: 'يُضرب في 4', en: 'is multiplied by 4' },
        { fr: 'ne change pas', ar: 'لا يتغيّر', en: 'does not change' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : ×4.** $T = N \\cdot B \\cdot I \\cdot A$ est proportionnel au **produit** $B \\cdot I$ : $2 \\times 2 = 4$. Dans un vrai moteur, $B$ est limité par la saturation du fer (≈ 1,5 à 2 T).',
        ar: '**الجواب: ×4.** $T = N \\cdot B \\cdot I \\cdot A$ يتناسب مع **جداء** $B \\cdot I$: $2 \\times 2 = 4$. وفي محرّك حقيقي يحدّ تشبّع الحديد من $B$ (≈ 1.5 إلى 2 T).',
        en: '**Answer: ×4.** $T = N \\cdot B \\cdot I \\cdot A$ is proportional to the **product** $B \\cdot I$: $2 \\times 2 = 4$. In a real motor, $B$ is limited by iron saturation (≈ 1.5 to 2 T).',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Le « moteur homopolaire » (une pile, un aimant néodyme, un fil de cuivre) ou le « rail de Laplace » montrent la force en quelques minutes. Faites inverser l’aimant ou le courant : le sens du mouvement s’inverse.',
      ar: '**نصيحة تربوية.** « المحرّك أحادي القطب » (بطارية ومغنطيس نيوديميوم وسلك نحاسي) أو « سكّة لابلاس » تُظهر القوّة في دقائق. اطلب عكس المغنطيس أو التيار: ينعكس اتجاه الحركة.',
      en: '**Teaching tip.** A “homopolar motor” (a battery, a neodymium magnet, a copper wire) or the “Laplace rails” show the force in minutes. Have students flip the magnet or the current: the motion reverses.',
    },
  },

  // ------------------------------------------------------------------ 2
  {
    id: 2,
    slug: 'motor-classification',
    pageRef: 'Ch. 2 · Classification',
    title: {
      fr: 'Classification des moteurs électriques',
      ar: 'تصنيف المحرّكات الكهربائية',
      en: 'Classification of Electric Motors',
    },
    subtitle: {
      fr: 'On classe les moteurs selon leur **alimentation** (continue ou alternative), la façon dont le courant est **commuté** (balais, électronique, champ tournant) et la relation entre **vitesse et fréquence**.',
      ar: 'تُصنَّف المحرّكات حسب **تغذيتها** (مستمرّة أو متناوبة)، وطريقة **تبديل** التيار (فرش، إلكترونيات، حقل دوّار)، والعلاقة بين **السرعة والتردّد**.',
      en: 'Motors are classified by their **supply** (DC or AC), how the current is **commutated** (brushes, electronics, rotating field) and the link between **speed and frequency**.',
    },
    analogyTitle: { fr: 'L’arbre généalogique', ar: 'شجرة العائلة', en: 'The Family Tree' },
    analogyText: {
      fr: 'Tous les moteurs sont « cousins » : ils utilisent la même force entre courant et champ. Ce qui change, c’est **qui fait tourner le champ** :\n\n- un **collecteur mécanique** (MCC) ;\n- le **réseau alternatif** lui-même (asynchrone, synchrone) ;\n- une **électronique** qui distribue des impulsions (pas à pas, brushless).',
      ar: 'كل المحرّكات « أبناء عمومة »: تستعمل القوّة نفسها بين التيار والحقل. ما يتغيّر هو **من يُدير الحقل**:\n\n- **مبدّل ميكانيكي** (محرّك التيار المستمر)؛\n- **الشبكة المتناوبة** نفسها (اللاتزامني والتزامني)؛\n- **إلكترونيات** توزّع النبضات (الخطوي وبدون فرش).',
      en: 'All motors are “cousins”: they use the same force between current and field. What changes is **who makes the field turn**:\n\n- a **mechanical commutator** (brushed DC);\n- the **AC grid** itself (induction, synchronous);\n- **electronics** that hand out pulses (stepper, brushless).',
    },
    theory: [
      {
        fr: "### Moteurs à courant continu\n- **MCC à balais** : inducteur à aimants ou bobiné (excitation séparée, shunt, série, composée), collecteur mécanique. Simple à commander : $n \\propto U$.\n- **Moteur universel** : un MCC à excitation série qui fonctionne aussi en alternatif (perceuses, aspirateurs).\n- **Brushless (BLDC)** : aimants au rotor, commutation électronique ; alimenté en continu à travers un onduleur.\n\n[Exemple : aspirateur secteur : moteur universel ; perceuse sans fil récente : brushless ; jouet à piles : MCC à balais.]\n\n[À retenir : en continu : balais (simple) ou brushless (électronique, sans usure).]",
        ar: "### محرّكات التيار المستمر\n- **محرّك بفرش**: محرِّض بمغانط أو ملفوف (تهييج مستقلّ، تفرّعي، تسلسلي، مركّب) ومبدّل ميكانيكي. سهل التحكّم: $n \\propto U$.\n- **المحرّك الشامل**: محرّك تيار مستمر بتهييج تسلسلي يعمل أيضاً بالمتناوب (المثاقب، المكانس).\n- **بدون فرش (BLDC)**: مغانط في الدوّار وتبديل إلكتروني؛ يُغذّى بالمستمر عبر عاكس.\n\n[مثال : مكنسة على الشبكة: محرّك عام؛ مثقاب لاسلكي حديث: بدون فُرش؛ لعبة بالبطاريات: محرّك تيار مستمر بفُرش.]\n\n[للتذكّر : في التيار المستمر: فُرش (بسيط) أو بدون فُرش (إلكتروني، بلا تآكل).]",
        en: "### DC motors\n- **Brushed DC**: magnet or wound field (separate, shunt, series, compound excitation), mechanical commutator. Easy to control: $n \\propto U$.\n- **Universal motor**: a series-wound DC motor that also runs on AC (drills, vacuum cleaners).\n- **Brushless (BLDC)**: magnets on the rotor, electronic commutation; fed from DC through an inverter.\n\n[Example : mains vacuum cleaner: universal motor; recent cordless drill: brushless; battery toy: brushed DC motor.]\n\n[Key point : on DC: brushed (simple) or brushless (electronic, no wear).]",
      },
      {
        fr: "### Moteurs à courant alternatif\n- **Asynchrone (induction)** : rotor à cage ou bobiné, le rotor tourne un peu moins vite que le champ ($n < n_s$). C’est le moteur industriel par excellence.\n- **Synchrone** : rotor à aimants ou à électro-aimant, il tourne **exactement** à $n_s = 60 f / p$.\n\n[Exemple : $p = 2$ à $50\\,\\text{Hz}$ : $n_s = 1500\\,\\text{min}^{-1}$ ; un asynchrone tourne à $1440$, un synchrone à $1500$ pile.]\n\n[À retenir : l’asynchrone glisse, le synchrone suit le réseau.]",
        ar: "### محرّكات التيار المتناوب\n- **اللاتزامني (التحريضي)**: دوّار قفصي أو ملفوف، يدور أبطأ قليلاً من الحقل ($n < n_s$). إنه المحرّك الصناعي بامتياز.\n- **التزامني**: دوّار بمغانط أو بمغنطيس كهربائي، يدور **تماماً** بـ $n_s = 60 f / p$.\n\n[مثال : $p = 2$ عند $50\\,\\text{Hz}$: $n_s = 1500\\,\\text{min}^{-1}$؛ اللاتزامني يدور بـ $1440$، والتزامني بـ $1500$ تماماً.]\n\n[للتذكّر : اللاتزامني ينزلق، والتزامني يتبع الشبكة.]",
        en: "### AC motors\n- **Induction (asynchronous)**: cage or wound rotor, the rotor turns slightly slower than the field ($n < n_s$). The industrial motor par excellence.\n- **Synchronous**: magnet or electromagnet rotor, it turns at **exactly** $n_s = 60 f / p$.\n\n[Example : $p = 2$ at $50\\,\\text{Hz}$: $n_s = 1500\\,\\text{min}^{-1}$; an induction motor runs at $1440$, a synchronous one at exactly $1500$.]\n\n[Key point : the induction motor slips, the synchronous one follows the grid.]",
      },
      {
        fr: "### Moteurs spéciaux\n- **Pas à pas** : chaque impulsion fait tourner le rotor d’un angle fixe ($1{,}8°$ pour un moteur 200 pas). Positionnement précis **sans capteur**.\n- On trouve aussi les moteurs à réluctance variable, les moteurs linéaires, les servomoteurs (moteur + capteur + asservissement).\n\n[Exemple : moteur de $200$ pas : $50$ impulsions = $90°$, $200$ impulsions = un tour.]\n\n[À retenir : pas à pas : on connaît la position en comptant les impulsions.]",
        ar: "### المحرّكات الخاصة\n- **الخطوي**: كل نبضة تدير الدوّار بزاوية ثابتة ($1.8°$ لمحرّك بـ 200 خطوة). تموضع دقيق **دون مستشعر**.\n- وهناك أيضاً محرّكات الممانعة المتغيّرة، والمحرّكات الخطّية، والمحرّكات المؤازرة (محرّك + مستشعر + تحكّم).\n\n[مثال : محرّك $200$ خطوة: $50$ نبضة = $90°$، و$200$ نبضة = دورة.]\n\n[للتذكّر : الخطوي: نعرف الموضع بعدّ النبضات.]",
        en: "### Special motors\n- **Stepper**: each pulse turns the rotor by a fixed angle ($1.8°$ for a 200-step motor). Precise positioning **without a sensor**.\n- There are also switched-reluctance motors, linear motors and servomotors (motor + sensor + feedback loop).\n\n[Example : a $200$-step motor: $50$ pulses = $90°$, $200$ pulses = one turn.]\n\n[Key point : stepper: you know the position by counting pulses.]",
      },
      {
        fr: "### Lire la caractéristique couple-vitesse\nLe graphe compare les courbes normalisées : le **MCC** et le **BLDC** ont une droite descendante (le couple chute quand la vitesse monte), l’**asynchrone** une courbe en « bosse » près de $n_s$, le **synchrone** une verticale (vitesse imposée), le **pas à pas** un couple qui baisse avec la cadence.\n\n[À retenir : droite = MCC/BLDC, bosse = asynchrone, verticale = synchrone.]",
        ar: "### قراءة مميّزة العزم-السرعة\nيقارن المنحنى بين المنحنيات المعيارية: لـ **محرّك التيار المستمر** و **BLDC** خطّ مستقيم نازل (ينخفض العزم حين ترتفع السرعة)، ولـ **اللاتزامني** منحنى « بحدبة » قرب $n_s$، ولـ **التزامني** خطّ عمودي (سرعة مفروضة)، ولـ **الخطوي** عزم ينخفض مع الوتيرة.\n\n[للتذكّر : مستقيم = تيار مستمر/بدون فُرش، حدبة = لاتزامني، عمودي = تزامني.]",
        en: "### Reading the torque-speed curve\nThe plot compares normalised curves: **brushed DC** and **BLDC** have a falling straight line (torque drops as speed rises), the **induction** motor a “hump” near $n_s$, the **synchronous** motor a vertical line (imposed speed), the **stepper** a torque that falls with the step rate.\n\n[Key point : straight line = DC/BLDC, hump = induction, vertical = synchronous.]",
      },
    ],
    formula: '$n_{MCC} \\propto U \\quad \\cdot \\quad n_s = \\dfrac{60 \\cdot f}{p} \\quad \\cdot \\quad n_{pas} = \\dfrac{60 \\cdot f_{pas}}{N_{pas}}$',
    formulaVars: [
      { symbol: '$f$', meaning: { fr: 'Fréquence d’alimentation', ar: 'تردّد التغذية', en: 'Supply frequency' }, unit: '$\\text{Hz}$' },
      { symbol: '$p$', meaning: { fr: 'Nombre de paires de pôles', ar: 'عدد أزواج الأقطاب', en: 'Number of pole pairs' }, unit: '—' },
      { symbol: '$N_{pas}$', meaning: { fr: 'Pas par tour', ar: 'خطوات لكل دورة', en: 'Steps per revolution' }, unit: '—' },
    ],
    examples: [
      {
        id: 'family-dc',
        pageRef: 'Ex. 2.1',
        title: { fr: 'Famille « continu »', ar: 'عائلة « المستمر »', en: 'The DC Family' },
        summary: {
          fr: 'MCC à balais : couple élevé au démarrage (droite qui part haut à $n = 0$), vitesse réglée par la tension.',
          ar: 'محرّك بفرش: عزم إقلاع مرتفع (خطّ يبدأ عالياً عند $n = 0$) وسرعة تُضبط بالجهد.',
          en: 'Brushed DC: high starting torque (line starting high at $n = 0$), speed set by the voltage.',
        },
        howItWorks: {
          fr: '- **Avantages** : commande très simple, fort couple de démarrage, prix bas.\n- **Inconvénients** : balais et collecteur s’usent, étincellent et limitent la vitesse.\n- **Usages** : jouets, essuie-glaces, lève-vitres, petits outils.\n\nSélectionnez ensuite **Brushless** : même allure de courbe, mais sans balais.',
          ar: '- **المزايا**: تحكّم بسيط جداً، عزم إقلاع قويّ، ثمن منخفض.\n- **العيوب**: تتآكل الفرش والمبدّل وتُحدث شرارات وتحدّ السرعة.\n- **الاستعمالات**: الألعاب، ماسحات الزجاج، رافعات النوافذ، الأدوات الصغيرة.\n\nاختر بعد ذلك **بدون فرش**: المنحنى نفسه تقريباً لكن دون فرش.',
          en: '- **Pros**: very simple control, strong starting torque, low cost.\n- **Cons**: brushes and commutator wear, spark and limit the speed.\n- **Uses**: toys, wipers, window lifters, small tools.\n\nThen select **Brushless**: a similar curve, but with no brushes.',
        },
        components: ['DC', 'Brushes', 'n ∝ U'],
      },
      {
        id: 'family-ac',
        pageRef: 'Ex. 2.2',
        title: { fr: 'Famille « alternatif »', ar: 'عائلة « المتناوب »', en: 'The AC Family' },
        summary: {
          fr: 'Le moteur asynchrone tourne un peu sous $n_s$ ; sa courbe présente un couple maximal (« bosse ») avant de chuter à zéro au synchronisme.',
          ar: 'يدور المحرّك اللاتزامني أدنى قليلاً من $n_s$؛ ويُظهر منحناه عزماً أقصى (« حدبة ») قبل أن ينزل إلى الصفر عند التزامن.',
          en: 'The induction motor turns slightly below $n_s$; its curve shows a breakdown torque (“hump”) before dropping to zero at synchronism.',
        },
        howItWorks: {
          fr: '- **Asynchrone** : robuste, sans contact glissant, branché directement sur le réseau triphasé. Sa vitesse dépend un peu de la charge.\n- **Synchrone** (sélectionnez-le) : la courbe devient une **verticale** à $n = n_s$ ; au-delà du couple maximal, il décroche.\n- Les deux sont pilotés en vitesse par un **variateur de fréquence**.',
          ar: '- **اللاتزامني**: متين، بلا تماس منزلق، يوصَل مباشرة بالشبكة الثلاثية. تتغيّر سرعته قليلاً مع الحمل.\n- **التزامني** (اختره): يصبح المنحنى **عمودياً** عند $n = n_s$؛ وبعد العزم الأقصى ينفلت.\n- يُتحكّم في سرعة كليهما بـ **مغيّر تردّد**.',
          en: '- **Induction**: rugged, no sliding contact, connected straight to the three-phase grid. Its speed varies a little with the load.\n- **Synchronous** (select it): the curve becomes a **vertical line** at $n = n_s$; beyond its maximum torque it pulls out.\n- Both are speed-controlled with a **frequency drive**.',
        },
        components: ['3~', 'n_s = 60·f/p'],
      },
      {
        id: 'family-special',
        pageRef: 'Ex. 2.3',
        title: { fr: 'Moteurs spéciaux : le pas à pas', ar: 'المحرّكات الخاصة: الخطوي', en: 'Special Motors: the Stepper' },
        summary: {
          fr: 'Le pas à pas a son meilleur couple à basse vitesse (couple de maintien) et le perd quand la cadence augmente.',
          ar: 'للمحرّك الخطوي أفضل عزم عند السرعة المنخفضة (عزم المسك) ويفقده حين تزداد الوتيرة.',
          en: 'A stepper has its best torque at low speed (holding torque) and loses it as the step rate increases.',
        },
        howItWorks: {
          fr: '- Il tient sa position à l’arrêt grâce au **couple de maintien**.\n- On le commande en **boucle ouverte** : on compte les impulsions.\n- Il est idéal pour les imprimantes 3D, scanners et petites CNC, mais pas pour la puissance.',
          ar: '- يحافظ على موضعه عند التوقّف بفضل **عزم المسك**.\n- يُتحكّم فيه بـ **حلقة مفتوحة**: نعدّ النبضات.\n- مثاليّ للطابعات ثلاثية الأبعاد والماسحات وآلات CNC الصغيرة، لا للقدرة.',
          en: '- It holds its position at standstill thanks to the **holding torque**.\n- It is driven **open loop**: you count the pulses.\n- Ideal for 3D printers, scanners and small CNCs, not for power.',
        },
        components: ['200 steps', '1.8°', 'open loop'],
      },
    ],
    prediction: {
      question: {
        fr: 'Une horloge doit tourner à une vitesse rigoureusement liée aux $50\\,\\text{Hz}$ du réseau. Quel moteur choisir ?',
        ar: 'يجب أن تدور ساعة بسرعة مرتبطة تماماً بتردّد الشبكة $50\\,\\text{Hz}$. أيّ محرّك نختار؟',
        en: 'A clock must turn at a speed strictly locked to the $50\\,\\text{Hz}$ grid. Which motor should be used?',
      },
      options: [
        { fr: 'Un moteur asynchrone', ar: 'محرّك لاتزامني', en: 'An induction motor' },
        { fr: 'Un moteur synchrone', ar: 'محرّك تزامني', en: 'A synchronous motor' },
        { fr: 'Un MCC à balais', ar: 'محرّك تيار مستمر بفرش', en: 'A brushed DC motor' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : synchrone.** Sa vitesse est exactement $60 f / p$, sans glissement. Les anciennes horloges électriques et platines tourne-disques utilisaient de petits moteurs synchrones.',
        ar: '**الجواب: التزامني.** سرعته تساوي تماماً $60 f / p$ دون انزلاق. استعملت الساعات الكهربائية القديمة وأجهزة الأسطوانات محرّكات تزامنية صغيرة.',
        en: '**Answer: synchronous.** Its speed is exactly $60 f / p$, with no slip. Old electric clocks and turntables used small synchronous motors.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Apportez des moteurs démontés (jouet, ventilateur, lecteur de disquette, imprimante) et faites-les classer par les élèves selon trois questions : alimentation ? balais ? vitesse liée à une fréquence ?',
      ar: '**نصيحة تربوية.** أحضر محرّكات مفكّكة (لعبة، مروحة، قارئ أقراص، طابعة) واطلب من التلاميذ تصنيفها بثلاثة أسئلة: التغذية؟ الفرش؟ هل السرعة مرتبطة بتردّد؟',
      en: '**Teaching tip.** Bring dismantled motors (toy, fan, floppy drive, printer) and have students sort them with three questions: what supply? brushes? is the speed tied to a frequency?',
    },
  },

  // ------------------------------------------------------------------ 3
  {
    id: 3,
    slug: 'motor-dc',
    pageRef: 'Ch. 3 · MCC',
    title: {
      fr: 'Moteurs à courant continu (MCC)',
      ar: 'محرّكات التيار المستمر',
      en: 'DC Motors',
    },
    subtitle: {
      fr: 'Trois équations suffisent à décrire un MCC : $U = E + R \\cdot I$, $E = k \\cdot \\Omega$ et $T = k \\cdot I$. **La tension fixe la vitesse, la charge fixe le courant.**',
      ar: 'تكفي ثلاث معادلات لوصف محرّك التيار المستمر: $U = E + R \\cdot I$ و $E = k \\cdot \\Omega$ و $T = k \\cdot I$. **الجهد يحدّد السرعة، والحمل يحدّد التيار.**',
      en: 'Three equations describe a DC motor: $U = E + R \\cdot I$, $E = k \\cdot \\Omega$ and $T = k \\cdot I$. **Voltage sets the speed, load sets the current.**',
    },
    analogyTitle: { fr: 'La roue qui repousse l’eau', ar: 'العجلة التي تدفع الماء', en: 'The Wheel that Pushes Back' },
    analogyText: {
      fr: 'Plus la roue tourne vite, plus elle **retient** l’eau qui arrive : c’est la f.c.é.m. $E$.\n\n- Roue libre : elle tourne presque aussi vite que l’eau, peu de débit passe.\n- Roue freinée : elle ralentit, l’eau passe davantage et pousse plus fort.\n- Roue bloquée : tout le débit passe, sans rien produire.',
      ar: 'كلما دارت العجلة أسرع **احتجزت** الماء القادم أكثر: إنها القوّة ض.ك.ع $E$.\n\n- عجلة حرّة: تدور تقريباً بسرعة الماء ويمرّ تدفّق قليل.\n- عجلة مكبوحة: تتباطأ فيمرّ ماء أكثر ويدفع بقوّة أكبر.\n- عجلة عالقة: يمرّ كل التدفّق دون أن ينتج شيئاً.',
      en: 'The faster the wheel turns, the more it **holds back** the incoming water: that is the back-EMF $E$.\n\n- Free wheel: it turns almost as fast as the water, little flow passes.\n- Braked wheel: it slows down, more water passes and pushes harder.\n- Blocked wheel: all the flow passes and produces nothing.',
    },
    theory: [
      {
        fr: "### Constitution\n- **Stator (inducteur)** : aimants permanents ou bobines qui créent le champ fixe.\n- **Rotor (induit)** : bobinages logés dans des encoches, reliés au **collecteur**.\n- **Balais** (carbone) : ils amènent le courant au collecteur et réalisent la commutation.\n\n[À retenir : balais et collecteur s’usent : c’est la principale maintenance d’un MCC.]",
        ar: "### التكوين\n- **الساكن (المحرِّض)**: مغانط دائمة أو وشائع تولّد الحقل الثابت.\n- **الدوّار (المتحرَّض)**: لفّات في مجاري مرتبطة بـ **المبدّل**.\n- **الفرش** (كربون): تنقل التيار إلى المبدّل وتنجز التبديل.\n\n[للتذكّر : الفُرش والمبدّل يتآكلان: هذه أهم صيانة لمحرّك التيار المستمر.]",
        en: "### Construction\n- **Stator (field)**: permanent magnets or coils creating the fixed field.\n- **Rotor (armature)**: windings in slots, connected to the **commutator**.\n- **Brushes** (carbon): they bring current to the commutator and perform the commutation.\n\n[Key point : brushes and commutator wear out: that is a DC motor’s main maintenance.]",
      },
      {
        fr: "### Les trois équations\n$$U = E + R \\cdot I \\qquad E = k \\cdot \\Omega \\qquad T_{em} = k \\cdot I$$\nLe **même** $k$ (en $\\text{V·s/rad}$ = $\\text{N·m/A}$) relie f.c.é.m. et vitesse, couple et courant. En régime permanent, $T_{em} = T_L + T_0$ ($T_0$ : couple de pertes mécaniques).\n\n[Exemple : $U = 12\\,\\text{V}$, $R = 1\\,\\Omega$, $k = 0{,}02$, $I = 1\\,\\text{A}$ : $E = 11\\,\\text{V}$, $\\Omega = 550\\,\\text{rad/s}$ ($\\approx 5250\\,\\text{min}^{-1}$), $T = 0{,}02\\,\\text{N·m}$.]\n\n[À retenir : la tension fixe la vitesse, le courant fixe le couple.]",
        ar: "### المعادلات الثلاث\n$$U = E + R \\cdot I \\qquad E = k \\cdot \\Omega \\qquad T_{em} = k \\cdot I$$\nيربط $k$ **نفسه** (بـ $\\text{V·s/rad}$ = $\\text{N·m/A}$) القوّة ض.ك.ع بالسرعة والعزم بالتيار. وفي النظام الدائم $T_{em} = T_L + T_0$ ($T_0$: عزم الضياع الميكانيكي).\n\n[مثال : $U = 12\\,\\text{V}$ و$R = 1\\,\\Omega$ و$k = 0{,}02$ و$I = 1\\,\\text{A}$: $E = 11\\,\\text{V}$ و$\\Omega = 550\\,\\text{rad/s}$ ($\\approx 5250\\,\\text{min}^{-1}$) و$T = 0{,}02\\,\\text{N·m}$.]\n\n[للتذكّر : الجهد يحدّد السرعة، والتيار يحدّد العزم.]",
        en: "### The three equations\n$$U = E + R \\cdot I \\qquad E = k \\cdot \\Omega \\qquad T_{em} = k \\cdot I$$\nThe **same** $k$ (in $\\text{V·s/rad}$ = $\\text{N·m/A}$) links back-EMF to speed and torque to current. In steady state, $T_{em} = T_L + T_0$ ($T_0$: mechanical loss torque).\n\n[Example : $U = 12\\,\\text{V}$, $R = 1\\,\\Omega$, $k = 0.02$, $I = 1\\,\\text{A}$: $E = 11\\,\\text{V}$, $\\Omega = 550\\,\\text{rad/s}$ ($\\approx 5250\\,\\text{min}^{-1}$), $T = 0.02\\,\\text{N·m}$.]\n\n[Key point : voltage sets the speed, current sets the torque.]",
      },
      {
        fr: "### Caractéristique mécanique\nEn éliminant $I$ : $\\Omega = \\dfrac{U}{k} - \\dfrac{R}{k^2}(T_L + T_0)$. C’est une **droite** : la vitesse baisse un peu quand la charge augmente. À vide on atteint $n_0$ ; à l’arrêt, le couple de démarrage vaut $k \\cdot U / R - T_0$.\n\n[Exemple : même moteur, couple de charge doublé ($+0{,}02\\,\\text{N·m}$) : $+1\\,\\text{A}$, la vitesse ne baisse que de $50\\,\\text{rad/s}$ ($\\approx 480\\,\\text{min}^{-1}$).]\n\n[À retenir : plus $R$ est faible, moins la vitesse chute en charge.]",
        ar: "### المميّزة الميكانيكية\nبحذف $I$: $\\Omega = \\dfrac{U}{k} - \\dfrac{R}{k^2}(T_L + T_0)$. إنها **خطّ مستقيم**: تنخفض السرعة قليلاً حين يزداد الحمل. على الفراغ نبلغ $n_0$، وعند التوقّف يساوي عزم الإقلاع $k \\cdot U / R - T_0$.\n\n[مثال : المحرّك نفسه وعزم الحمل مضاعف ($+0{,}02\\,\\text{N·m}$): $+1\\,\\text{A}$، ولا تنخفض السرعة إلا $50\\,\\text{rad/s}$ ($\\approx 480\\,\\text{min}^{-1}$).]\n\n[للتذكّر : كلما صغرت $R$ قلّ هبوط السرعة تحت الحمل.]",
        en: "### Mechanical characteristic\nEliminating $I$: $\\Omega = \\dfrac{U}{k} - \\dfrac{R}{k^2}(T_L + T_0)$. It is a **straight line**: speed drops slightly as load increases. With no load you reach $n_0$; at standstill the starting torque is $k \\cdot U / R - T_0$.\n\n[Example : same motor, load torque doubled ($+0.02\\,\\text{N·m}$): $+1\\,\\text{A}$, the speed only drops $50\\,\\text{rad/s}$ ($\\approx 480\\,\\text{min}^{-1}$).]\n\n[Key point : the lower $R$, the less the speed sags under load.]",
      },
      {
        fr: "### Le démarrage\nÀ l’arrêt $E = 0$ : seul $R$ limite le courant, $I_d = U/R$, souvent 5 à 10 fois le courant nominal. En accélérant, $E$ monte et le courant redescend avec la **constante de temps mécanique** $\\tau_m = J \\cdot R / k^2$.\n\n[Note pédagogique : inverser le sens de rotation d’un MCC à aimants = inverser la polarité de $U$.]\n\n[Exemple : $12\\,\\text{V}$ sur $1\\,\\Omega$ : $12\\,\\text{A}$ au démarrage pour $1\\,\\text{A}$ en marche ; avec $J = 10^{-5}\\,\\text{kg·m}^2$, $\\tau_m = 25\\,\\text{ms}$.]\n\n[À retenir : au démarrage, rien ne freine le courant : dimensionnez alimentation et driver pour ce pic.]",
        ar: "### الإقلاع\nعند التوقّف $E = 0$: لا يحدّ التيار إلا $R$، $I_d = U/R$، وغالباً 5 إلى 10 أضعاف التيار الاسمي. ومع التسارع ترتفع $E$ وينخفض التيار بـ **الثابت الزمني الميكانيكي** $\\tau_m = J \\cdot R / k^2$.\n\n[ملاحظة تربوية : عكس اتجاه دوران محرّك بمغانط = عكس قطبية $U$.]\n\n[مثال : $12\\,\\text{V}$ على $1\\,\\Omega$: $12\\,\\text{A}$ عند الإقلاع مقابل $1\\,\\text{A}$ أثناء الدوران؛ ومع $J = 10^{-5}\\,\\text{kg·m}^2$ يكون $\\tau_m = 25\\,\\text{ms}$.]\n\n[للتذكّر : عند الإقلاع لا شيء يحدّ التيار: اختر التغذية والمشغّل لتحمّل هذه الذروة.]",
        en: "### Starting\nAt standstill $E = 0$: only $R$ limits the current, $I_d = U/R$, often 5 to 10 times the rated current. As the motor accelerates, $E$ rises and the current falls with the **mechanical time constant** $\\tau_m = J \\cdot R / k^2$.\n\n[Teaching note: reversing a PM DC motor = reversing the polarity of $U$.]\n\n[Example : $12\\,\\text{V}$ across $1\\,\\Omega$: $12\\,\\text{A}$ at start versus $1\\,\\text{A}$ running; with $J = 10^{-5}\\,\\text{kg·m}^2$, $\\tau_m = 25\\,\\text{ms}$.]\n\n[Key point : at start-up nothing holds the current back: size the supply and driver for that peak.]",
      },
    ],
    formula: '$U = E + R \\cdot I \\quad \\cdot \\quad E = k \\cdot \\Omega \\quad \\cdot \\quad T = k \\cdot I \\quad \\cdot \\quad I_d = U / R$',
    formulaVars: [
      { symbol: '$E$', meaning: { fr: 'Force contre-électromotrice', ar: 'القوّة الضدّ كهرمحرّكة', en: 'Back-EMF' }, unit: '$\\text{V}$' },
      { symbol: '$k$', meaning: { fr: 'Constante de f.é.m. et de couple', ar: 'ثابت القوّة والعزم', en: 'EMF and torque constant' }, unit: '$\\text{V·s/rad}$' },
      { symbol: '$\\Omega$', meaning: { fr: 'Vitesse angulaire ($\\Omega = 2\\pi n / 60$)', ar: 'السرعة الزاوية ($\\Omega = 2\\pi n / 60$)', en: 'Angular speed ($\\Omega = 2\\pi n / 60$)' }, unit: '$\\text{rad/s}$' },
      { symbol: '$R$', meaning: { fr: 'Résistance d’induit', ar: 'مقاومة المتحرّض', en: 'Armature resistance' }, unit: '$\\Omega$' },
    ],
    examples: [
      {
        id: 'dc-load',
        pageRef: 'Ex. 3.1',
        title: { fr: 'MCC 12 V en charge', ar: 'محرّك 12 V تحت الحمل', en: '12 V DC Motor under Load' },
        summary: {
          fr: 'Avec $k = 0{,}025\\,\\text{V·s/rad}$, $R = 1{,}2\\,\\Omega$ et $T_L = 50\\,\\text{mN·m}$ : $I = 2{,}2\\,\\text{A}$, $E = 9{,}36\\,\\text{V}$, $n \\approx 3575\\,\\text{min}^{-1}$.',
          ar: 'مع $k = 0.025\\,\\text{V·s/rad}$ و $R = 1.2\\,\\Omega$ و $T_L = 50\\,\\text{mN·m}$: $I = 2.2\\,\\text{A}$ و $E = 9.36\\,\\text{V}$ و $n \\approx 3575\\,\\text{min}^{-1}$.',
          en: 'With $k = 0.025\\,\\text{V·s/rad}$, $R = 1.2\\,\\Omega$ and $T_L = 50\\,\\text{mN·m}$: $I = 2.2\\,\\text{A}$, $E = 9.36\\,\\text{V}$, $n \\approx 3575\\,\\text{min}^{-1}$.',
        },
        howItWorks: {
          fr: '1. **Courant** : $I = (T_L + T_0)/k = (0{,}050 + 0{,}005)/0{,}025 = 2{,}2\\,\\text{A}$.\n2. **F.c.é.m.** : $E = U - R \\cdot I = 12 - 2{,}64 = 9{,}36\\,\\text{V}$.\n3. **Vitesse** : $\\Omega = E/k = 374\\,\\text{rad/s}$, soit $n \\approx 3575\\,\\text{min}^{-1}$.\n4. **Rendement** : $\\eta = T_L \\cdot \\Omega / (U \\cdot I) = 18{,}7 / 26{,}4 \\approx 71\\,\\%$.\n\nBaissez $U$ : la vitesse baisse presque proportionnellement, le courant ne change pas.',
          ar: '1. **التيار**: $I = (T_L + T_0)/k = (0.050 + 0.005)/0.025 = 2.2\\,\\text{A}$.\n2. **القوّة ض.ك.ع**: $E = U - R \\cdot I = 12 - 2.64 = 9.36\\,\\text{V}$.\n3. **السرعة**: $\\Omega = E/k = 374\\,\\text{rad/s}$، أي $n \\approx 3575\\,\\text{min}^{-1}$.\n4. **المردود**: $\\eta = T_L \\cdot \\Omega / (U \\cdot I) = 18.7 / 26.4 \\approx 71\\,\\%$.\n\nخفّض $U$: تنخفض السرعة بشكل شبه متناسب ولا يتغيّر التيار.',
          en: '1. **Current**: $I = (T_L + T_0)/k = (0.050 + 0.005)/0.025 = 2.2\\,\\text{A}$.\n2. **Back-EMF**: $E = U - R \\cdot I = 12 - 2.64 = 9.36\\,\\text{V}$.\n3. **Speed**: $\\Omega = E/k = 374\\,\\text{rad/s}$, i.e. $n \\approx 3575\\,\\text{min}^{-1}$.\n4. **Efficiency**: $\\eta = T_L \\cdot \\Omega / (U \\cdot I) = 18.7 / 26.4 \\approx 71\\,\\%$.\n\nLower $U$: the speed drops almost proportionally, the current does not change.',
        },
        components: ['U = 12 V', 'R = 1.2 Ω', 'k = 0.025 V·s/rad', 'T_L = 50 mN·m', 'T_0 = 5 mN·m'],
      },
      {
        id: 'dc-startup',
        pageRef: 'Ex. 3.2',
        title: { fr: 'Le démarrage', ar: 'الإقلاع', en: 'Start-Up' },
        summary: {
          fr: 'À la mise sous tension le courant grimpe vers $U/R = 10\\,\\text{A}$ (pic simulé $\\approx 9{,}5\\,\\text{A}$), puis retombe à $2{,}2\\,\\text{A}$ quand la vitesse s’établit. À $\\tau_m = 38{,}4\\,\\text{ms}$, la vitesse atteint $63\\,\\%$ de sa valeur finale.',
          ar: 'عند وصل الجهد يرتفع التيار نحو $U/R = 10\\,\\text{A}$ (القمّة المحاكاة $\\approx 9.5\\,\\text{A}$) ثم ينزل إلى $2.2\\,\\text{A}$ حين تستقرّ السرعة. وعند $\\tau_m = 38.4\\,\\text{ms}$ تبلغ السرعة $63\\,\\%$ من قيمتها النهائية.',
          en: 'At switch-on the current climbs towards $U/R = 10\\,\\text{A}$ (simulated peak $\\approx 9.5\\,\\text{A}$), then falls back to $2.2\\,\\text{A}$ as the speed settles. At $\\tau_m = 38.4\\,\\text{ms}$ the speed reaches $63\\,\\%$ of its final value.',
        },
        howItWorks: {
          fr: '- À $t = 0$ : $\\Omega = 0$, donc $E = 0$ et $I \\to U/R$. Le pic est un peu inférieur à $10\\,\\text{A}$ car l’inductance retarde la montée du courant pendant que le rotor commence déjà à tourner.\n- Le couple de démarrage $k \\cdot I$ accélère l’inertie $J$.\n- $\\tau_m = J R / k^2 = 2 \\cdot 10^{-5} \\times 1{,}2 / 0{,}025^2 = 38{,}4\\,\\text{ms}$.\n\nAugmentez $J$ (volant d’inertie) : le démarrage dure plus longtemps et le pic de courant se prolonge.',
          ar: '- عند $t = 0$: $\\Omega = 0$ إذن $E = 0$ و $I \\to U/R$. القمّة أقلّ قليلاً من $10\\,\\text{A}$ لأن المحاثة تؤخّر صعود التيار بينما يبدأ الدوّار في الدوران.\n- يسرّع عزم الإقلاع $k \\cdot I$ العطالة $J$.\n- $\\tau_m = J R / k^2 = 2 \\cdot 10^{-5} \\times 1.2 / 0.025^2 = 38.4\\,\\text{ms}$.\n\nزد $J$ (حدّافة): يدوم الإقلاع أطول وتطول قمّة التيار.',
          en: '- At $t = 0$: $\\Omega = 0$, so $E = 0$ and $I \\to U/R$. The peak is slightly below $10\\,\\text{A}$ because the inductance delays the current rise while the rotor already starts turning.\n- The starting torque $k \\cdot I$ accelerates the inertia $J$.\n- $\\tau_m = J R / k^2 = 2 \\cdot 10^{-5} \\times 1.2 / 0.025^2 = 38.4\\,\\text{ms}$.\n\nIncrease $J$ (flywheel): start-up lasts longer and the current peak is prolonged.',
        },
        components: ['J = 2·10⁻⁵ kg·m²', 'L = 1 mH', 'τ_m = 38.4 ms'],
      },
      {
        id: 'dc-overload',
        pageRef: 'Ex. 3.3',
        title: { fr: 'Moteur calé', ar: 'محرّك متوقّف', en: 'Stalled Motor' },
        summary: {
          fr: 'Une charge de $300\\,\\text{mN·m}$ dépasse le couple de démarrage ($245\\,\\text{mN·m}$) : le moteur ne tourne pas, absorbe $10\\,\\text{A}$ et dissipe $120\\,\\text{W}$.',
          ar: 'حمل $300\\,\\text{mN·m}$ يتجاوز عزم الإقلاع ($245\\,\\text{mN·m}$): لا يدور المحرّك ويمتصّ $10\\,\\text{A}$ ويبدّد $120\\,\\text{W}$.',
          en: 'A $300\\,\\text{mN·m}$ load exceeds the starting torque ($245\\,\\text{mN·m}$): the motor does not turn, draws $10\\,\\text{A}$ and dissipates $120\\,\\text{W}$.',
        },
        howItWorks: {
          fr: '- Couple de démarrage : $k \\cdot U/R - T_0 = 0{,}025 \\times 10 - 0{,}005 = 245\\,\\text{mN·m}$.\n- $300\\,\\text{mN·m} > 245\\,\\text{mN·m}$ : le rotor reste bloqué, $E = 0$.\n- Toute la puissance $U \\cdot I = 120\\,\\text{W}$ part en chaleur dans $R$ : le bobinage grille en quelques dizaines de secondes sans protection.',
          ar: '- عزم الإقلاع: $k \\cdot U/R - T_0 = 0.025 \\times 10 - 0.005 = 245\\,\\text{mN·m}$.\n- $300\\,\\text{mN·m} > 245\\,\\text{mN·m}$: يبقى الدوّار عالقاً، $E = 0$.\n- كل القدرة $U \\cdot I = 120\\,\\text{W}$ تتحوّل إلى حرارة في $R$: يحترق اللفّ في بضع عشرات من الثواني دون حماية.',
          en: '- Starting torque: $k \\cdot U/R - T_0 = 0.025 \\times 10 - 0.005 = 245\\,\\text{mN·m}$.\n- $300\\,\\text{mN·m} > 245\\,\\text{mN·m}$: the rotor stays blocked, $E = 0$.\n- All the power $U \\cdot I = 120\\,\\text{W}$ becomes heat in $R$: without protection the winding burns out in a few tens of seconds.',
        },
        components: ['T_L = 300 mN·m', 'I_d = 10 A', 'P = 120 W'],
      },
    ],
    prediction: {
      question: {
        fr: 'Le MCC de l’exemple 3.1 tourne à vide à $\\approx 4490\\,\\text{min}^{-1}$. On le freine progressivement jusqu’à $100\\,\\text{mN·m}$. Que fait le courant ?',
        ar: 'يدور محرّك المثال 3.1 على الفراغ بـ $\\approx 4490\\,\\text{min}^{-1}$. نكبحه تدريجياً حتى $100\\,\\text{mN·m}$. ماذا يفعل التيار؟',
        en: 'The motor of example 3.1 runs unloaded at $\\approx 4490\\,\\text{min}^{-1}$. It is gradually braked up to $100\\,\\text{mN·m}$. What does the current do?',
      },
      options: [
        { fr: 'Il reste constant, seule la vitesse change', ar: 'يبقى ثابتاً، والسرعة وحدها تتغيّر', en: 'It stays constant, only the speed changes' },
        { fr: 'Il augmente proportionnellement au couple', ar: 'يزداد بالتناسب مع العزم', en: 'It rises in proportion to the torque' },
        { fr: 'Il diminue car le moteur ralentit', ar: 'ينقص لأن المحرّك يتباطأ', en: 'It falls because the motor slows down' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : il augmente.** $I = (T_L + T_0)/k$ : de $0{,}2\\,\\text{A}$ à vide à $4{,}2\\,\\text{A}$ à $100\\,\\text{mN·m}$. La vitesse baisse un peu, ce qui diminue $E$ et laisse passer ce courant supplémentaire.',
        ar: '**الجواب: يزداد.** $I = (T_L + T_0)/k$: من $0.2\\,\\text{A}$ على الفراغ إلى $4.2\\,\\text{A}$ عند $100\\,\\text{mN·m}$. تنخفض السرعة قليلاً فتنقص $E$ ويمرّ هذا التيار الإضافي.',
        en: '**Answer: it rises.** $I = (T_L + T_0)/k$: from $0.2\\,\\text{A}$ unloaded to $4.2\\,\\text{A}$ at $100\\,\\text{mN·m}$. Speed drops a little, which lowers $E$ and lets this extra current through.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Avec un petit MCC, un ampèremètre et une alimentation, faites freiner l’arbre avec les doigts : le courant monte immédiatement. Puis mesurez $R$ à l’ohmmètre (rotor bloqué) et $k = E/\\Omega$ en l’entraînant avec une perceuse.',
      ar: '**نصيحة تربوية.** بمحرّك صغير وأمّيتر ومصدر تغذية، اطلب كبح المحور بالأصابع: يرتفع التيار فوراً. ثم قس $R$ بالأوممتر (الدوّار عالق) و $k = E/\\Omega$ بتدويره بمثقاب.',
      en: '**Teaching tip.** With a small DC motor, an ammeter and a supply, have students brake the shaft with their fingers: the current rises at once. Then measure $R$ with an ohmmeter (rotor blocked) and $k = E/\\Omega$ by spinning it with a drill.',
    },
  },

  // ------------------------------------------------------------------ 4
  {
    id: 4,
    slug: 'motor-induction',
    pageRef: 'Ch. 4 · Asynchrone',
    title: {
      fr: 'Moteurs asynchrones (induction)',
      ar: 'المحرّكات اللاتزامنية (التحريضية)',
      en: 'Induction (Asynchronous) Motors',
    },
    subtitle: {
      fr: 'Trois bobines alimentées en triphasé créent un **champ tournant** à $n_s = 60 f/p$. Le rotor, sans aucune connexion électrique, est entraîné par les courants que ce champ **induit** en lui : il tourne toujours un peu moins vite, avec un **glissement** $g$.',
      ar: 'ثلاث وشائع تُغذّى بالتيار الثلاثي تولّد **حقلاً دوّاراً** بسرعة $n_s = 60 f/p$. والدوّار، دون أيّ توصيل كهربائي، تديره التيارات التي **يحرّضها** فيه هذا الحقل: فيدور دائماً أبطأ قليلاً بـ **انزلاق** $g$.',
      en: 'Three coils fed with three-phase current create a **rotating field** at $n_s = 60 f/p$. The rotor, with no electrical connection at all, is driven by the currents this field **induces** in it: it always turns slightly slower, with a **slip** $s$.',
    },
    analogyTitle: { fr: 'Le chien qui court après la balle', ar: 'الكلب الذي يجري خلف الكرة', en: 'The Dog Chasing the Ball' },
    analogyText: {
      fr: 'Le champ tournant est une balle lancée sans fin ; le rotor est un chien qui la poursuit.\n\n- S’il la rattrapait, il n’aurait plus de raison de courir : **pas d’écart, pas de couple**.\n- Plus il porte une charge lourde, plus il reste en retard : le glissement augmente.\n- Trop lourd, il s’effondre : c’est le **décrochage** au-delà du couple maximal.',
      ar: 'الحقل الدوّار كرة تُرمى بلا نهاية؛ والدوّار كلب يطاردها.\n\n- لو أدركها لما بقي له سبب للجري: **لا فارق، لا عزم**.\n- كلما حمل حِملاً أثقل بقي متأخّراً أكثر: يزداد الانزلاق.\n- وإذا ثقل كثيراً سقط: إنه **الانفلات** بعد العزم الأقصى.',
      en: 'The rotating field is a ball thrown forever; the rotor is a dog chasing it.\n\n- If it caught up, it would have no reason to run: **no gap, no torque**.\n- The heavier its load, the further behind it stays: slip increases.\n- Too heavy and it collapses: that is **pull-out** beyond the breakdown torque.',
    },
    theory: [
      {
        fr: "### Le champ tournant (Ferraris, Tesla)\nTrois bobines décalées de $120°$ dans l’espace, parcourues par trois courants décalés de $120°$ dans le temps, produisent un champ d’amplitude constante qui **tourne**. Avec $p$ paires de pôles :\n$$n_s = \\dfrac{60 \\cdot f}{p}$$\nÀ $50\\,\\text{Hz}$ : $3000$, $1500$, $1000$ ou $750\\,\\text{min}^{-1}$ pour $p = 1$ à $4$.\n\n[Exemple : $p = 3$ à $60\\,\\text{Hz}$ : $n_s = 1200\\,\\text{min}^{-1}$.]\n\n[À retenir : la vitesse du champ ne dépend que de la fréquence et du nombre de pôles.]",
        ar: "### الحقل الدوّار (فيراريس، تسلا)\nثلاث وشائع مزاحة بـ $120°$ في المكان، يمرّ فيها ثلاثة تيارات مزاحة بـ $120°$ في الزمن، تولّد حقلاً ثابت الشدّة **يدور**. ومع $p$ زوجاً من الأقطاب:\n$$n_s = \\dfrac{60 \\cdot f}{p}$$\nعند $50\\,\\text{Hz}$: $3000$ أو $1500$ أو $1000$ أو $750\\,\\text{min}^{-1}$ لـ $p = 1$ إلى $4$.\n\n[مثال : $p = 3$ عند $60\\,\\text{Hz}$: $n_s = 1200\\,\\text{min}^{-1}$.]\n\n[للتذكّر : سرعة المجال تتعلّق فقط بالتردّد وعدد الأقطاب.]",
        en: "### The rotating field (Ferraris, Tesla)\nThree coils $120°$ apart in space, carrying three currents $120°$ apart in time, produce a constant-amplitude field that **rotates**. With $p$ pole pairs:\n$$n_s = \\dfrac{60 \\cdot f}{p}$$\nAt $50\\,\\text{Hz}$: $3000$, $1500$, $1000$ or $750\\,\\text{min}^{-1}$ for $p = 1$ to $4$.\n\n[Example : $p = 3$ at $60\\,\\text{Hz}$: $n_s = 1200\\,\\text{min}^{-1}$.]\n\n[Key point : the field speed depends only on frequency and the number of poles.]",
      },
      {
        fr: "### Glissement et courants induits\nLe rotor à **cage d’écureuil** (barres d’aluminium court-circuitées) voit le champ défiler à la vitesse relative $n_s - n$. Il y naît des courants de fréquence $f_r = g \\cdot f$, avec :\n$$g = \\dfrac{n_s - n}{n_s}$$\nCes courants, plongés dans le champ, produisent le couple (force de Laplace). Typiquement $g = 2$ à $6\\,\\%$ en charge nominale.\n\n[Exemple : $n_s = 1500$, $n = 1440\\,\\text{min}^{-1}$ : $g = 4\\,\\%$ et courants rotoriques à $f_r = 2\\,\\text{Hz}$.]\n\n[À retenir : sans glissement, pas de courant induit, donc pas de couple.]",
        ar: "### الانزلاق والتيارات المحرَّضة\nيرى الدوّار **القفصي** (قضبان ألومنيوم مقصورة) الحقلَ يمرّ بالسرعة النسبية $n_s - n$. فتنشأ فيه تيارات تردّدها $f_r = g \\cdot f$، مع:\n$$g = \\dfrac{n_s - n}{n_s}$$\nهذه التيارات المغمورة في الحقل تولّد العزم (قوّة لابلاس). عادةً $g = 2$ إلى $6\\,\\%$ عند الحمل الاسمي.\n\n[مثال : $n_s = 1500$ و$n = 1440\\,\\text{min}^{-1}$: $g = 4\\,\\%$ وتيارات الدوّار بتردّد $f_r = 2\\,\\text{Hz}$.]\n\n[للتذكّر : بدون انزلاق لا تيار مُتحرَّض، إذن لا عزم.]",
        en: "### Slip and induced currents\nThe **squirrel-cage** rotor (short-circuited aluminium bars) sees the field sweep past at the relative speed $n_s - n$. Currents of frequency $f_r = s \\cdot f$ appear in it, with:\n$$s = \\dfrac{n_s - n}{n_s}$$\nThese currents, sitting in the field, produce the torque (Laplace force). Typically $s = 2$ to $6\\,\\%$ at rated load.\n\n[Example : $n_s = 1500$, $n = 1440\\,\\text{min}^{-1}$: $g = 4\\,\\%$ and rotor currents at $f_r = 2\\,\\text{Hz}$.]\n\n[Key point : no slip, no induced current, so no torque.]",
      },
      {
        fr: "### La courbe couple-vitesse\n- **Démarrage** ($g = 1$) : couple $T_d$ modeste, courant $I_d$ de 5 à 8 fois $I_n$.\n- **Couple maximal** $T_{max}$ (de décrochage), typiquement 2 à 3 fois $T_n$.\n- **Zone stable** entre $T_{max}$ et $n_s$ : la vitesse varie peu avec la charge.\n\nAugmenter la résistance rotorique $R_2$ (rotor bobiné) déplace $T_{max}$ vers les basses vitesses **sans changer sa valeur** : on gagne du couple au démarrage.\n\n[Exemple : moteur de $I_n = 3{,}5\\,\\text{A}$ : environ $20\\,\\text{A}$ au démarrage direct, pendant une ou deux secondes.]\n\n[À retenir : démarrage = gros courant, couple modeste ; régime = petite zone stable près de $n_s$.]",
        ar: "### منحنى العزم-السرعة\n- **الإقلاع** ($g = 1$): عزم $T_d$ متواضع وتيار $I_d$ من 5 إلى 8 أضعاف $I_n$.\n- **العزم الأقصى** $T_{max}$ (الانفلات)، عادةً 2 إلى 3 أضعاف $T_n$.\n- **المنطقة المستقرّة** بين $T_{max}$ و $n_s$: تتغيّر السرعة قليلاً مع الحمل.\n\nزيادة مقاومة الدوّار $R_2$ (دوّار ملفوف) تنقل $T_{max}$ نحو السرعات المنخفضة **دون تغيير قيمته**: فنكسب عزماً عند الإقلاع.\n\n[مثال : محرّك $I_n = 3{,}5\\,\\text{A}$: نحو $20\\,\\text{A}$ عند الإقلاع المباشر لثانية أو ثانيتين.]\n\n[للتذكّر : الإقلاع = تيار كبير وعزم متواضع؛ والتشغيل = منطقة مستقرة صغيرة قرب $n_s$.]",
        en: "### The torque-speed curve\n- **Start** ($s = 1$): modest torque $T_d$, current $I_d$ 5 to 8 times $I_n$.\n- **Breakdown torque** $T_{max}$, typically 2 to 3 times $T_n$.\n- **Stable zone** between $T_{max}$ and $n_s$: speed varies little with load.\n\nRaising the rotor resistance $R_2$ (wound rotor) moves $T_{max}$ to lower speeds **without changing its value**: starting torque increases.\n\n[Example : a motor with $I_n = 3.5\\,\\text{A}$: about $20\\,\\text{A}$ at direct start, for a second or two.]\n\n[Key point : start = big current, modest torque; running = a small stable zone near $n_s$.]",
      },
      {
        fr: "### Plaque signalétique et couplage\nUne plaque « 230/400 V » signifie : couplage **triangle** sur un réseau 230 V entre phases, **étoile** sur un réseau 400 V. Chaque bobine reçoit alors $230\\,\\text{V}$. Le facteur de puissance d’un petit moteur est de l’ordre de $0{,}75$ à $0{,}85$.\n\n[Note pédagogique : le modèle utilisé est le schéma équivalent monophasé complet ($R_1$, $X_1$, $X_m$, $R_2/g$, $X_2$) avec pertes fer et frottements.]\n\n[Exemple : plaque $230/400\\,\\text{V}$ sur réseau $400\\,\\text{V}$ : couplage étoile. En triangle, chaque bobine recevrait $400\\,\\text{V}$ au lieu de $230$ et chaufferait.]\n\n[À retenir : le bon couplage est celui qui met $230\\,\\text{V}$ sur chaque bobine.]",
        ar: "### لوحة البيانات والتوصيل\nلوحة « 230/400 V » تعني: توصيل **مثلّث** على شبكة 230 V بين الأطوار، و**نجمة** على شبكة 400 V. فتتلقّى كل وشيعة $230\\,\\text{V}$. ومعامل قدرة محرّك صغير في حدود $0.75$ إلى $0.85$.\n\n[ملاحظة تربوية : النموذج المستعمل هو المخطّط المكافئ الأحادي الكامل ($R_1$ و $X_1$ و $X_m$ و $R_2/g$ و $X_2$) مع ضياع الحديد والاحتكاك.]\n\n[مثال : لوحة $230/400\\,\\text{V}$ على شبكة $400\\,\\text{V}$: ربط نجمي. وفي الربط المثلّثي تتلقّى كل وشيعة $400\\,\\text{V}$ بدل $230$ فتسخن.]\n\n[للتذكّر : الربط الصحيح هو الذي يضع $230\\,\\text{V}$ على كل وشيعة.]",
        en: "### Nameplate and connection\nA “230/400 V” nameplate means: **delta** connection on a 230 V line-to-line grid, **star** on a 400 V grid. Each coil then gets $230\\,\\text{V}$. The power factor of a small motor is around $0.75$ to $0.85$.\n\n[Teaching note: the model is the full per-phase equivalent circuit ($R_1$, $X_1$, $X_m$, $R_2/s$, $X_2$) with iron and friction losses.]\n\n[Example : a $230/400\\,\\text{V}$ plate on a $400\\,\\text{V}$ grid: star connection. In delta, each winding would see $400\\,\\text{V}$ instead of $230$ and overheat.]\n\n[Key point : the right connection is the one that puts $230\\,\\text{V}$ on each winding.]",
      },
    ],
    formula: '$n_s = \\dfrac{60 f}{p} \\quad \\cdot \\quad g = \\dfrac{n_s - n}{n_s} \\quad \\cdot \\quad f_r = g \\cdot f \\quad \\cdot \\quad P_a = 3 V I \\cos\\varphi$',
    formulaVars: [
      { symbol: '$n_s$', meaning: { fr: 'Vitesse du champ tournant', ar: 'سرعة الحقل الدوّار', en: 'Rotating-field speed' }, unit: '$\\text{min}^{-1}$' },
      { symbol: '$g$', meaning: { fr: 'Glissement', ar: 'الانزلاق', en: 'Slip' }, unit: '—' },
      { symbol: '$f_r$', meaning: { fr: 'Fréquence des courants rotoriques', ar: 'تردّد تيارات الدوّار', en: 'Rotor current frequency' }, unit: '$\\text{Hz}$' },
      { symbol: '$\\cos\\varphi$', meaning: { fr: 'Facteur de puissance', ar: 'معامل القدرة', en: 'Power factor' }, unit: '—' },
    ],
    examples: [
      {
        id: 'async-nominal',
        pageRef: 'Ex. 4.1',
        title: { fr: 'Moteur 1,5 kW, 4 pôles, en charge', ar: 'محرّك 1.5 kW بأربعة أقطاب تحت الحمل', en: '1.5 kW 4-Pole Motor under Load' },
        summary: {
          fr: 'À $10\\,\\text{N·m}$ : $n = 1447\\,\\text{min}^{-1}$, $g = 3{,}5\\,\\%$, $I = 3{,}2\\,\\text{A}$, $\\cos\\varphi = 0{,}77$, $P_u = 1{,}52\\,\\text{kW}$ et $\\eta \\approx 86\\,\\%$.',
          ar: 'عند $10\\,\\text{N·m}$: $n = 1447\\,\\text{min}^{-1}$ و $g = 3.5\\,\\%$ و $I = 3.2\\,\\text{A}$ و $\\cos\\varphi = 0.77$ و $P_u = 1.52\\,\\text{kW}$ و $\\eta \\approx 86\\,\\%$.',
          en: 'At $10\\,\\text{N·m}$: $n = 1447\\,\\text{min}^{-1}$, $s = 3.5\\,\\%$, $I = 3.2\\,\\text{A}$, $\\cos\\varphi = 0.77$, $P_u = 1.52\\,\\text{kW}$ and $\\eta \\approx 86\\,\\%$.',
        },
        howItWorks: {
          fr: '1. $p = 2$ à $50\\,\\text{Hz}$ : $n_s = 60 \\times 50 / 2 = 1500\\,\\text{min}^{-1}$.\n2. Le point de fonctionnement est l’intersection de la courbe moteur et de la droite de charge : $n = 1447\\,\\text{min}^{-1}$.\n3. $g = (1500 - 1447)/1500 = 3{,}5\\,\\%$ : les courants rotoriques n’ont qu’une fréquence de $1{,}77\\,\\text{Hz}$.\n4. $P_a = 3 \\times 230 \\times 3{,}21 \\times 0{,}77 + 60\\,\\text{W (fer)} \\approx 1{,}77\\,\\text{kW}$, d’où $\\eta = 1515/1769 \\approx 86\\,\\%$.',
          ar: '1. $p = 2$ عند $50\\,\\text{Hz}$: $n_s = 60 \\times 50 / 2 = 1500\\,\\text{min}^{-1}$.\n2. نقطة العمل هي تقاطع منحنى المحرّك مع خطّ الحمل: $n = 1447\\,\\text{min}^{-1}$.\n3. $g = (1500 - 1447)/1500 = 3.5\\,\\%$: تردّد تيارات الدوّار $1.77\\,\\text{Hz}$ فقط.\n4. $P_a = 3 \\times 230 \\times 3.21 \\times 0.77 + 60\\,\\text{W (حديد)} \\approx 1.77\\,\\text{kW}$، ومنه $\\eta = 1515/1769 \\approx 86\\,\\%$.',
          en: '1. $p = 2$ at $50\\,\\text{Hz}$: $n_s = 60 \\times 50 / 2 = 1500\\,\\text{min}^{-1}$.\n2. The operating point is where the motor curve meets the load line: $n = 1447\\,\\text{min}^{-1}$.\n3. $s = (1500 - 1447)/1500 = 3.5\\,\\%$: the rotor currents are only at $1.77\\,\\text{Hz}$.\n4. $P_a = 3 \\times 230 \\times 3.21 \\times 0.77 + 60\\,\\text{W (iron)} \\approx 1.77\\,\\text{kW}$, hence $\\eta = 1515/1769 \\approx 86\\,\\%$.',
        },
        components: ['400 V Y · 50 Hz', 'p = 2', 'T_L = 10 N·m', 'R₁ = 3.2 Ω', 'R₂′ = 2.9 Ω'],
      },
      {
        id: 'async-start',
        pageRef: 'Ex. 4.2',
        title: { fr: 'Courant de démarrage', ar: 'تيار الإقلاع', en: 'Starting Current' },
        summary: {
          fr: 'À l’arrêt, le même moteur absorbe $17{,}5\\,\\text{A}$ ($5{,}5 \\times I_n$) avec un $\\cos\\varphi$ de $0{,}44$, pour un couple de démarrage de $15\\,\\text{N·m}$ seulement.',
          ar: 'عند التوقّف يمتصّ المحرّك نفسه $17.5\\,\\text{A}$ ($5.5 \\times I_n$) بـ $\\cos\\varphi$ يساوي $0.44$، مقابل عزم إقلاع $15\\,\\text{N·m}$ فقط.',
          en: 'At standstill the same motor draws $17.5\\,\\text{A}$ ($5.5 \\times I_n$) at $\\cos\\varphi = 0.44$, for a starting torque of only $15\\,\\text{N·m}$.',
        },
        howItWorks: {
          fr: '- À $g = 1$, le rotor est vu comme un secondaire en court-circuit : seules les petites impédances $R_1 + R_2$ et $X_1 + X_2$ limitent le courant.\n- Sur le graphe « Courant et cos φ », le courant reste élevé jusqu’au couple maximal puis s’effondre près de $n_s$.\n- Remèdes : démarrage **étoile-triangle** (courant ÷ 3), **démarreur progressif**, ou **variateur**.',
          ar: '- عند $g = 1$ يبدو الدوّار كثانوي في قصر: لا يحدّ التيار إلا الممانعات الصغيرة $R_1 + R_2$ و $X_1 + X_2$.\n- على منحنى « التيار و cos φ » يبقى التيار مرتفعاً حتى العزم الأقصى ثم ينهار قرب $n_s$.\n- الحلول: إقلاع **نجمة-مثلّث** (التيار ÷ 3)، **مُقلع تدريجي**، أو **مغيّر**.',
          en: '- At $s = 1$, the rotor acts as a short-circuited secondary: only the small impedances $R_1 + R_2$ and $X_1 + X_2$ limit the current.\n- On the “Current and cos φ” plot, current stays high up to breakdown then collapses near $n_s$.\n- Remedies: **star-delta** starting (current ÷ 3), a **soft starter**, or a **drive**.',
        },
        components: ['g = 1', 'I_d = 17.5 A', 'T_d = 15 N·m'],
      },
      {
        id: 'async-overload',
        pageRef: 'Ex. 4.3',
        title: { fr: 'Surcharge : décrochage', ar: 'الحمل الزائد: الانفلات', en: 'Overload: Pull-Out' },
        summary: {
          fr: 'Une charge de $35\\,\\text{N·m}$ dépasse le couple maximal ($30{,}2\\,\\text{N·m}$) : le moteur décroche, cale et absorbe en permanence $17{,}5\\,\\text{A}$.',
          ar: 'حمل $35\\,\\text{N·m}$ يتجاوز العزم الأقصى ($30.2\\,\\text{N·m}$): ينفلت المحرّك ويتوقّف ويمتصّ باستمرار $17.5\\,\\text{A}$.',
          en: 'A $35\\,\\text{N·m}$ load exceeds the breakdown torque ($30.2\\,\\text{N·m}$): the motor pulls out, stalls and draws $17.5\\,\\text{A}$ continuously.',
        },
        howItWorks: {
          fr: '- Tant que $T_L < T_{max}$, le moteur trouve un point stable sur la partie droite de la courbe.\n- Au-delà, aucune intersection : il ralentit, passe sous la vitesse du couple maximal et s’arrête.\n- Le **relais thermique** (ou disjoncteur moteur) doit couper avant que les bobinages ne surchauffent.',
          ar: '- ما دام $T_L < T_{max}$ يجد المحرّك نقطة مستقرّة على الجزء الأيمن من المنحنى.\n- بعد ذلك لا تقاطع: يتباطأ ويتجاوز سرعة العزم الأقصى نحو الأدنى ويتوقّف.\n- يجب أن يفصل **المرحّل الحراري** (أو قاطع المحرّك) قبل أن تسخن اللفّات.',
          en: '- As long as $T_L < T_{max}$, the motor finds a stable point on the right-hand part of the curve.\n- Beyond that there is no intersection: it slows down, drops past the breakdown speed and stops.\n- The **thermal overload relay** (or motor circuit breaker) must trip before the windings overheat.',
        },
        components: ['T_L = 35 N·m', 'T_max = 30.2 N·m'],
      },
    ],
    prediction: {
      question: {
        fr: 'On double la résistance rotorique $R_2$ d’un moteur asynchrone à rotor bobiné. Le couple maximal…',
        ar: 'نضاعف مقاومة دوّار محرّك لاتزامني بدوّار ملفوف $R_2$. العزم الأقصى…',
        en: 'The rotor resistance $R_2$ of a wound-rotor induction motor is doubled. The breakdown torque…',
      },
      options: [
        { fr: 'double', ar: 'يتضاعف', en: 'doubles' },
        { fr: 'reste le même, mais apparaît à plus basse vitesse', ar: 'يبقى نفسه لكنه يظهر عند سرعة أدنى', en: 'stays the same but occurs at a lower speed' },
        { fr: 'est divisé par deux', ar: 'ينقسم على اثنين', en: 'is halved' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : même valeur, glissement plus grand.** $T_{max}$ ne dépend pas de $R_2$, seul le glissement où il apparaît est proportionnel à $R_2$. Essayez : avec $R_2 = 8\\,\\Omega$, le couple de démarrage passe de $15$ à $28\\,\\text{N·m}$, mais la vitesse en charge tombe à $1353\\,\\text{min}^{-1}$ (plus de pertes rotoriques).',
        ar: '**الجواب: القيمة نفسها بانزلاق أكبر.** لا يتعلّق $T_{max}$ بـ $R_2$، وإنما الانزلاق الذي يظهر عنده يتناسب مع $R_2$. جرّب: مع $R_2 = 8\\,\\Omega$ ينتقل عزم الإقلاع من $15$ إلى $28\\,\\text{N·m}$، لكن السرعة تحت الحمل تنزل إلى $1353\\,\\text{min}^{-1}$ (ضياع أكبر في الدوّار).',
        en: '**Answer: same value, larger slip.** $T_{max}$ does not depend on $R_2$; only the slip at which it occurs is proportional to $R_2$. Try it: with $R_2 = 8\\,\\Omega$, starting torque rises from $15$ to $28\\,\\text{N·m}$, but the loaded speed drops to $1353\\,\\text{min}^{-1}$ (more rotor losses).',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Mesurez la vitesse d’un moteur de ventilateur ou de perceuse à colonne au tachymètre optique : les élèves constatent qu’elle est toujours un peu sous $1500$ ou $3000\\,\\text{min}^{-1}$. Une boussole posée près d’un stator triphasé alimenté sous tension réduite montre le champ tournant.',
      ar: '**نصيحة تربوية.** قِس سرعة محرّك مروحة أو مثقاب عمودي بمقياس سرعة ضوئي: يلاحظ التلاميذ أنها دائماً أدنى قليلاً من $1500$ أو $3000\\,\\text{min}^{-1}$. وبوصلة قرب ساكن ثلاثي مغذّى بجهد منخفض تُظهر الحقل الدوّار.',
      en: '**Teaching tip.** Measure the speed of a fan or pillar-drill motor with an optical tachometer: students see it is always slightly below $1500$ or $3000\\,\\text{min}^{-1}$. A compass next to a three-phase stator fed at reduced voltage shows the rotating field.',
    },
  },

  // ------------------------------------------------------------------ 5
  {
    id: 5,
    slug: 'motor-synchronous',
    pageRef: 'Ch. 5 · Synchrone',
    title: {
      fr: 'Moteurs synchrones',
      ar: 'المحرّكات التزامنية',
      en: 'Synchronous Motors',
    },
    subtitle: {
      fr: 'Le rotor est un **aimant** (permanent ou électro-aimant) qui s’accroche au champ tournant : il tourne **exactement** à $n_s = 60 f/p$. La charge ne change pas la vitesse, seulement l’**angle interne** $\\delta$.',
      ar: 'الدوّار **مغنطيس** (دائم أو كهربائي) يتعلّق بالحقل الدوّار: فيدور **تماماً** بـ $n_s = 60 f/p$. لا يغيّر الحمل السرعة، بل **الزاوية الداخلية** $\\delta$ فقط.',
      en: 'The rotor is a **magnet** (permanent or electromagnet) that locks onto the rotating field: it turns at **exactly** $n_s = 60 f/p$. Load does not change the speed, only the **load angle** $\\delta$.',
    },
    analogyTitle: { fr: 'L’aimant tiré par un ressort', ar: 'المغنطيس المشدود بنابض', en: 'The Magnet on a Spring' },
    analogyText: {
      fr: 'Le champ tournant tire le rotor comme par un **ressort** :\n\n- à vide, le ressort est détendu ($\\delta \\approx 0$) ;\n- en charge, il s’étire ($\\delta$ augmente) mais la vitesse reste la même ;\n- s’il s’étire trop ($\\delta > 90°$), il « lâche » : le rotor **décroche** et s’arrête.',
      ar: 'يسحب الحقل الدوّار الدوّارَ كأنه بـ **نابض**:\n\n- على الفراغ يكون النابض مرتخياً ($\\delta \\approx 0$)؛\n- تحت الحمل يتمطّط ($\\delta$ تزداد) لكن السرعة تبقى نفسها؛\n- وإذا تمطّط أكثر من اللازم ($\\delta > 90°$) « يُفلت »: **ينفلت** الدوّار ويتوقّف.',
      en: 'The rotating field pulls the rotor as if by a **spring**:\n\n- with no load the spring is slack ($\\delta \\approx 0$);\n- under load it stretches ($\\delta$ grows) but the speed stays the same;\n- stretched too far ($\\delta > 90°$) it “lets go”: the rotor **pulls out** and stops.',
    },
    theory: [
      {
        fr: "### Constitution\n- **Stator** : identique à celui d’un moteur asynchrone (bobinage triphasé, champ tournant).\n- **Rotor** : aimants permanents (PMSM) ou bobine d’**excitation** alimentée en continu par des bagues. L’excitation fixe la f.é.m. $E$ induite dans le stator.\n\n[À retenir : synchrone = stator d’asynchrone + rotor aimanté ou excité.]",
        ar: "### التكوين\n- **الساكن**: مماثل لساكن المحرّك اللاتزامني (لفّ ثلاثي وحقل دوّار).\n- **الدوّار**: مغانط دائمة (PMSM) أو وشيعة **تهييج** تُغذّى بالمستمر عبر حلقات. يحدّد التهييج القوّة ض.ك $E$ المحرَّضة في الساكن.\n\n[للتذكّر : التزامني = ساكن لاتزامني + دوّار ممغنط أو مُثار.]",
        en: "### Construction\n- **Stator**: identical to an induction motor’s (three-phase winding, rotating field).\n- **Rotor**: permanent magnets (PMSM) or an **excitation** coil fed with DC through slip rings. The excitation sets the EMF $E$ induced in the stator.\n\n[Key point : synchronous = an induction-motor stator + a magnet or excited rotor.]",
      },
      {
        fr: "### Couple et angle interne\nEn négligeant la résistance (modèle de Behn-Eschenburg, réactance synchrone $X_s$) :\n$$P = \\dfrac{3 V E}{X_s}\\sin\\delta \\qquad T = \\dfrac{P}{\\Omega_s} = T_{max}\\sin\\delta$$\nLe couple est maximal à $\\delta = 90°$. Au-delà, il diminue alors que la charge demande plus : c’est la **perte de synchronisme**.\n\n[Exemple : $T_{max} = 20\\,\\text{N·m}$ et charge de $10\\,\\text{N·m}$ : $\\sin\\delta = 0{,}5$, soit $\\delta = 30°$.]\n\n[À retenir : la charge augmente $\\delta$ ; au-delà de $90°$, le moteur décroche.]",
        ar: "### العزم والزاوية الداخلية\nبإهمال المقاومة (نموذج بين-إيشنبورغ، المفاعلة التزامنية $X_s$):\n$$P = \\dfrac{3 V E}{X_s}\\sin\\delta \\qquad T = \\dfrac{P}{\\Omega_s} = T_{max}\\sin\\delta$$\nيكون العزم أقصى عند $\\delta = 90°$. بعدها ينقص بينما يطلب الحمل أكثر: إنه **فقدان التزامن**.\n\n[مثال : $T_{max} = 20\\,\\text{N·m}$ وحمل $10\\,\\text{N·m}$: $\\sin\\delta = 0{,}5$، أي $\\delta = 30°$.]\n\n[للتذكّر : الحمل يزيد $\\delta$؛ وفوق $90°$ يفقد المحرّك التزامن.]",
        en: "### Torque and load angle\nNeglecting resistance (Behn-Eschenburg model, synchronous reactance $X_s$):\n$$P = \\dfrac{3 V E}{X_s}\\sin\\delta \\qquad T = \\dfrac{P}{\\Omega_s} = T_{max}\\sin\\delta$$\nTorque peaks at $\\delta = 90°$. Beyond that it falls while the load wants more: this is **loss of synchronism**.\n\n[Example : $T_{max} = 20\\,\\text{N·m}$ and a $10\\,\\text{N·m}$ load: $\\sin\\delta = 0.5$, so $\\delta = 30°$.]\n\n[Key point : load increases $\\delta$; beyond $90°$ the motor pulls out.]",
      },
      {
        fr: "### Le démarrage, un problème\nBranché directement sur le réseau, un moteur synchrone **ne démarre pas** seul : le champ tourne trop vite pour que le rotor l’accroche. Solutions : une **cage d’amortisseurs** (il démarre en asynchrone puis s’accroche), ou un **variateur** qui monte la fréquence progressivement.\n\n[Exemple : à $50\\,\\text{Hz}$, le champ s’inverse toutes les $10\\,\\text{ms}$ : le rotor, immobile et lourd, reçoit des poussées alternées et ne fait que vibrer.]\n\n[À retenir : il faut amener le rotor près de $n_s$ avant qu’il s’accroche.]",
        ar: "### الإقلاع، مشكلة\nعند وصله مباشرة بالشبكة **لا يُقلع** المحرّك التزامني وحده: يدور الحقل أسرع من أن يتعلّق به الدوّار. الحلول: **قفص مخمِّد** (يُقلع لاتزامنياً ثم يتعلّق)، أو **مغيّر** يرفع التردّد تدريجياً.\n\n[مثال : عند $50\\,\\text{Hz}$ ينعكس المجال كل $10\\,\\text{ms}$: الدوّار الساكن والثقيل يتلقّى دفعات متناوبة فيهتزّ فقط.]\n\n[للتذكّر : يجب إيصال الدوّار قرب $n_s$ قبل أن يتزامن.]",
        en: "### Starting is a problem\nConnected straight to the grid, a synchronous motor **does not start** on its own: the field turns too fast for the rotor to lock on. Solutions: a **damper cage** (it starts as an induction motor, then locks), or a **drive** that ramps the frequency up.\n\n[Example : at $50\\,\\text{Hz}$ the field reverses every $10\\,\\text{ms}$: the heavy, stationary rotor gets alternating pushes and just vibrates.]\n\n[Key point : the rotor must be brought close to $n_s$ before it locks in.]",
      },
      {
        fr: "### L’excitation règle le cos φ\nÀ puissance constante, faire varier $E$ change le courant et son déphasage (**courbe en V**) :\n- **sous-excité** ($E$ faible) : il consomme de la puissance réactive, comme une bobine ;\n- **surexcité** ($E$ élevée) : il en **fournit**, comme un condensateur. On l’utilise pour relever le $\\cos\\varphi$ d’une usine.\n\n[À retenir : surexcité = condensateur, sous-excité = bobine.]",
        ar: "### التهييج يضبط cos φ\nعند قدرة ثابتة، تغيير $E$ يغيّر التيار وانزياحه (**منحنى V**):\n- **تحت التهييج** ($E$ ضعيفة): يستهلك قدرة ردّية كالوشيعة؛\n- **فوق التهييج** ($E$ مرتفعة): **يعطيها** كالمكثّف. ويُستعمل لرفع $\\cos\\varphi$ مصنع.\n\n[للتذكّر : مُفرط الإثارة = مكثّف، ناقص الإثارة = وشيعة.]",
        en: "### Excitation sets the cos φ\nAt constant power, varying $E$ changes the current and its phase (**V-curve**):\n- **under-excited** (low $E$): it absorbs reactive power, like an inductor;\n- **over-excited** (high $E$): it **supplies** it, like a capacitor. It is used to improve a factory’s $\\cos\\varphi$.\n\n[Key point : over-excited = capacitor, under-excited = inductor.]",
      },
    ],
    formula: '$n = n_s = \\dfrac{60 f}{p} \\quad \\cdot \\quad T = \\dfrac{3 V E}{X_s \\cdot \\Omega_s} \\sin\\delta$',
    formulaVars: [
      { symbol: '$E$', meaning: { fr: 'F.é.m. due à l’excitation', ar: 'ق.د.ك الناتجة عن التهييج', en: 'EMF due to excitation' }, unit: '$\\text{V}$' },
      { symbol: '$X_s$', meaning: { fr: 'Réactance synchrone', ar: 'المفاعلة التزامنية', en: 'Synchronous reactance' }, unit: '$\\Omega$' },
      { symbol: '$\\delta$', meaning: { fr: 'Angle interne (retard du rotor)', ar: 'الزاوية الداخلية (تأخّر الدوّار)', en: 'Load angle (rotor lag)' }, unit: '$°$' },
    ],
    examples: [
      {
        id: 'sync-load',
        pageRef: 'Ex. 5.1',
        title: { fr: 'Synchrone 4 pôles chargé à 15 N·m', ar: 'تزامني بأربعة أقطاب بحمل 15 N·m', en: '4-Pole Synchronous at 15 N·m' },
        summary: {
          fr: 'Avec $V = E = 230\\,\\text{V}$ et $X_s = 30\\,\\Omega$ : $T_{max} = 33{,}7\\,\\text{N·m}$. À $15\\,\\text{N·m}$, $\\delta = 26{,}4°$ et la vitesse reste exactement $1500\\,\\text{min}^{-1}$.',
          ar: 'مع $V = E = 230\\,\\text{V}$ و $X_s = 30\\,\\Omega$: $T_{max} = 33.7\\,\\text{N·m}$. وعند $15\\,\\text{N·m}$ تكون $\\delta = 26.4°$ وتبقى السرعة تماماً $1500\\,\\text{min}^{-1}$.',
          en: 'With $V = E = 230\\,\\text{V}$ and $X_s = 30\\,\\Omega$: $T_{max} = 33.7\\,\\text{N·m}$. At $15\\,\\text{N·m}$, $\\delta = 26.4°$ and the speed stays exactly $1500\\,\\text{min}^{-1}$.',
        },
        howItWorks: {
          fr: '1. $\\Omega_s = 2\\pi \\times 50 / 2 = 157{,}1\\,\\text{rad/s}$.\n2. $T_{max} = 3 \\times 230 \\times 230 / (30 \\times 157{,}1) = 33{,}7\\,\\text{N·m}$.\n3. $\\sin\\delta = 15/33{,}7$ donc $\\delta = 26{,}4°$.\n4. Le courant vaut $3{,}5\\,\\text{A}$ avec $\\cos\\varphi = 0{,}97$ (légèrement inductif).\n\nAugmentez la charge : $\\delta$ grandit, la vitesse ne bouge pas.',
          ar: '1. $\\Omega_s = 2\\pi \\times 50 / 2 = 157.1\\,\\text{rad/s}$.\n2. $T_{max} = 3 \\times 230 \\times 230 / (30 \\times 157.1) = 33.7\\,\\text{N·m}$.\n3. $\\sin\\delta = 15/33.7$ إذن $\\delta = 26.4°$.\n4. يساوي التيار $3.5\\,\\text{A}$ بـ $\\cos\\varphi = 0.97$ (حثّي قليلاً).\n\nزد الحمل: تكبر $\\delta$ ولا تتحرّك السرعة.',
          en: '1. $\\Omega_s = 2\\pi \\times 50 / 2 = 157.1\\,\\text{rad/s}$.\n2. $T_{max} = 3 \\times 230 \\times 230 / (30 \\times 157.1) = 33.7\\,\\text{N·m}$.\n3. $\\sin\\delta = 15/33.7$ so $\\delta = 26.4°$.\n4. The current is $3.5\\,\\text{A}$ with $\\cos\\varphi = 0.97$ (slightly lagging).\n\nIncrease the load: $\\delta$ grows, the speed does not move.',
        },
        components: ['V = 230 V', 'E = 230 V', 'X_s = 30 Ω', 'p = 2', 'T_L = 15 N·m'],
      },
      {
        id: 'sync-pullout',
        pageRef: 'Ex. 5.2',
        title: { fr: 'Perte de synchronisme', ar: 'فقدان التزامن', en: 'Loss of Synchronism' },
        summary: {
          fr: 'À $40\\,\\text{N·m}$, la charge dépasse $T_{max} = 33{,}7\\,\\text{N·m}$ : aucun angle ne convient, le rotor décroche du champ et s’arrête.',
          ar: 'عند $40\\,\\text{N·m}$ يتجاوز الحمل $T_{max} = 33.7\\,\\text{N·m}$: لا زاوية مناسبة، فينفلت الدوّار من الحقل ويتوقّف.',
          en: 'At $40\\,\\text{N·m}$ the load exceeds $T_{max} = 33.7\\,\\text{N·m}$: no angle works, the rotor slips out of the field and stops.',
        },
        howItWorks: {
          fr: '- $\\sin\\delta = 40/33{,}7 > 1$ : impossible.\n- Le rotor glisse d’un pôle à l’autre, le couple moyen devient nul et des à-coups violents apparaissent.\n- Remède : **augmenter $E$** (l’excitation) relève $T_{max}$ proportionnellement. Essayez $E = 300\\,\\text{V}$.',
          ar: '- $\\sin\\delta = 40/33.7 > 1$: مستحيل.\n- ينزلق الدوّار من قطب إلى آخر فيصبح العزم المتوسّط منعدماً وتظهر رجّات عنيفة.\n- الحلّ: **زيادة $E$** (التهييج) ترفع $T_{max}$ بالتناسب. جرّب $E = 300\\,\\text{V}$.',
          en: '- $\\sin\\delta = 40/33.7 > 1$: impossible.\n- The rotor slips from pole to pole, the mean torque becomes zero and violent jerks appear.\n- Remedy: **raising $E$** (the excitation) increases $T_{max}$ proportionally. Try $E = 300\\,\\text{V}$.',
        },
        components: ['T_L = 40 N·m', 'T_max = 33.7 N·m'],
      },
      {
        id: 'sync-vcurve',
        pageRef: 'Ex. 5.3',
        title: { fr: 'Courbe en V : surexcitation', ar: 'منحنى V: فوق التهييج', en: 'V-Curve: Over-Excitation' },
        summary: {
          fr: 'À même charge, $E = 280\\,\\text{V}$ rend le moteur **capacitif** : $\\cos\\varphi = 0{,}96$ en avance et il fournit $\\approx 0{,}70\\,\\text{kvar}$ au réseau. $\\delta$ diminue à $21{,}5°$.',
          ar: 'عند الحمل نفسه تجعل $E = 280\\,\\text{V}$ المحرّك **سعوياً**: $\\cos\\varphi = 0.96$ متقدّماً ويعطي $\\approx 0.70\\,\\text{kvar}$ للشبكة. وتنقص $\\delta$ إلى $21.5°$.',
          en: 'At the same load, $E = 280\\,\\text{V}$ makes the motor **capacitive**: $\\cos\\varphi = 0.96$ leading and it supplies $\\approx 0.70\\,\\text{kvar}$ to the grid. $\\delta$ drops to $21.5°$.',
        },
        howItWorks: {
          fr: '- La courbe $I(E)$ a la forme d’un **V** : le courant est minimal quand $\\cos\\varphi = 1$.\n- À gauche du minimum le moteur est sous-excité (inductif), à droite surexcité (capacitif).\n- La puissance active $P = 2{,}36\\,\\text{kW}$ ne change pas : seule la puissance réactive suit l’excitation.',
          ar: '- للمنحنى $I(E)$ شكل **V**: يكون التيار أدنى حين $\\cos\\varphi = 1$.\n- يسار الحدّ الأدنى يكون المحرّك تحت التهييج (حثّياً)، ويمينه فوق التهييج (سعوياً).\n- لا تتغيّر القدرة الفعّالة $P = 2.36\\,\\text{kW}$: وحدها القدرة الردّية تتبع التهييج.',
          en: '- The $I(E)$ curve is **V-shaped**: current is minimum when $\\cos\\varphi = 1$.\n- Left of the minimum the motor is under-excited (lagging), to the right over-excited (leading).\n- Active power $P = 2.36\\,\\text{kW}$ does not change: only reactive power follows the excitation.',
        },
        components: ['E = 280 V', 'T_L = 15 N·m', 'Q ≈ −0.70 kvar'],
      },
    ],
    prediction: {
      question: {
        fr: 'Un moteur synchrone 4 pôles est alimenté par un variateur à $40\\,\\text{Hz}$. Sa charge double. Sa vitesse devient…',
        ar: 'محرّك تزامني بأربعة أقطاب يغذّيه مغيّر بـ $40\\,\\text{Hz}$. يتضاعف حمله. تصبح سرعته…',
        en: 'A 4-pole synchronous motor is fed by a drive at $40\\,\\text{Hz}$. Its load doubles. Its speed becomes…',
      },
      options: [
        { fr: '1200 min⁻¹, inchangée (si T < T_max)', ar: '1200 min⁻¹ دون تغيير (إذا T < T_max)', en: '1200 min⁻¹, unchanged (if T < T_max)' },
        { fr: 'Un peu moins de 1200 min⁻¹', ar: 'أقل قليلاً من 1200 min⁻¹', en: 'Slightly below 1200 min⁻¹' },
        { fr: '600 min⁻¹', ar: '600 min⁻¹', en: '600 min⁻¹' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : 1200 min⁻¹.** $n = 60 \\times 40 / 2 = 1200\\,\\text{min}^{-1}$ quelle que soit la charge, tant que $\\delta < 90°$. Seul l’angle interne augmente. « Un peu moins » décrirait un moteur asynchrone.',
        ar: '**الجواب: 1200 min⁻¹.** $n = 60 \\times 40 / 2 = 1200\\,\\text{min}^{-1}$ مهما كان الحمل ما دامت $\\delta < 90°$. وحدها الزاوية الداخلية تزداد. « أقل قليلاً » يصف محرّكاً لاتزامنياً.',
        en: '**Answer: 1200 min⁻¹.** $n = 60 \\times 40 / 2 = 1200\\,\\text{min}^{-1}$ whatever the load, as long as $\\delta < 90°$. Only the load angle increases. “Slightly below” would describe an induction motor.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Éclairez l’arbre d’un moteur synchrone avec un stroboscope réglé sur $n_s$ : un repère paraît immobile, puis recule légèrement quand on freine (angle $\\delta$), alors que pour un asynchrone il « défile » en permanence.',
      ar: '**نصيحة تربوية.** أضئ محور محرّك تزامني بمِسراع (ستروبوسكوب) مضبوط على $n_s$: تبدو علامة ساكنة ثم تتراجع قليلاً عند الكبح (الزاوية $\\delta$)، بينما في اللاتزامني « تنزلق » باستمرار.',
      en: '**Teaching tip.** Light a synchronous motor’s shaft with a strobe set to $n_s$: a mark appears frozen, then shifts back slightly when braked (angle $\\delta$), whereas on an induction motor it keeps “drifting”.',
    },
  },

  // ------------------------------------------------------------------ 6
  {
    id: 6,
    slug: 'motor-stepper',
    pageRef: 'Ch. 6 · Pas à pas',
    title: {
      fr: 'Moteurs pas à pas',
      ar: 'المحرّكات الخطوية',
      en: 'Stepper Motors',
    },
    subtitle: {
      fr: 'Chaque impulsion envoyée au driver fait tourner le rotor d’un **angle fixe**. On connaît la position en **comptant les impulsions**, sans capteur, tant que le couple disponible reste supérieur à la charge.',
      ar: 'كل نبضة تُرسَل إلى المشغّل تدير الدوّار بـ **زاوية ثابتة**. نعرف الموضع بـ **عدّ النبضات** دون مستشعر، ما دام العزم المتاح أكبر من الحمل.',
      en: 'Each pulse sent to the driver turns the rotor by a **fixed angle**. The position is known by **counting pulses**, without a sensor, as long as the available torque exceeds the load.',
    },
    analogyTitle: { fr: 'Monter un escalier', ar: 'صعود الدرج', en: 'Climbing Stairs' },
    analogyText: {
      fr: 'Le rotor monte un escalier **marche par marche** :\n\n- chaque impulsion = une marche ($1{,}8°$) ;\n- les micro-pas découpent chaque marche en petites marches ;\n- monter trop vite avec un sac trop lourd, c’est **rater des marches** sans que personne ne s’en aperçoive.',
      ar: 'يصعد الدوّار درجاً **درجةً درجة**:\n\n- كل نبضة = درجة ($1.8°$)؛\n- الخطوات الدقيقة تقسّم كل درجة إلى درجات صغيرة؛\n- الصعود بسرعة كبيرة بكيس ثقيل يعني **تفويت درجات** دون أن ينتبه أحد.',
      en: 'The rotor climbs a staircase **one step at a time**:\n\n- each pulse = one step ($1.8°$);\n- microstepping cuts each step into smaller steps;\n- climbing too fast with a heavy bag means **missing steps** without anyone noticing.',
    },
    theory: [
      {
        fr: "### Types et angle de pas\n- **À aimant permanent** : $7{,}5°$ à $15°$ par pas, bon marché.\n- **À réluctance variable** : rotor en fer denté, sans aimant.\n- **Hybride** : aimant + dents fines, le plus courant ($200$ pas/tour, $1{,}8°$).\n$$\\alpha = \\dfrac{360°}{N_{pas} \\cdot \\mu} \\qquad n = \\dfrac{60 \\cdot f}{N_{pas} \\cdot \\mu}$$\noù $\\mu$ est la subdivision en micro-pas.\n\n[Exemple : $200$ pas, $\\mu = 16$ : $3200$ micro-pas/tour, $\\alpha \\approx 0{,}11°$ ; à $3200\\,\\text{Hz}$, $n = 60\\,\\text{min}^{-1}$.]\n\n[À retenir : angle = $360°$ divisé par (pas × micro-pas).]",
        ar: "### الأنواع وزاوية الخطوة\n- **بمغنطيس دائم**: $7.5°$ إلى $15°$ لكل خطوة، رخيص.\n- **بممانعة متغيّرة**: دوّار حديدي مسنّن بلا مغنطيس.\n- **هجين**: مغنطيس + أسنان دقيقة، الأكثر انتشاراً ($200$ خطوة/دورة، $1.8°$).\n$$\\alpha = \\dfrac{360°}{N_{pas} \\cdot \\mu} \\qquad n = \\dfrac{60 \\cdot f}{N_{pas} \\cdot \\mu}$$\nحيث $\\mu$ تقسيم الخطوة الدقيقة.\n\n[مثال : $200$ خطوة و$\\mu = 16$: $3200$ خطوة دقيقة/دورة، $\\alpha \\approx 0{,}11°$؛ وعند $3200\\,\\text{Hz}$ يكون $n = 60\\,\\text{min}^{-1}$.]\n\n[للتذكّر : الزاوية = $360°$ مقسومة على (الخطوات × الخطوات الدقيقة).]",
        en: "### Types and step angle\n- **Permanent magnet**: $7.5°$ to $15°$ per step, cheap.\n- **Variable reluctance**: toothed iron rotor, no magnet.\n- **Hybrid**: magnet + fine teeth, the most common ($200$ steps/rev, $1.8°$).\n$$\\alpha = \\dfrac{360°}{N_{steps} \\cdot \\mu} \\qquad n = \\dfrac{60 \\cdot f}{N_{steps} \\cdot \\mu}$$\nwhere $\\mu$ is the microstep division.\n\n[Example : $200$ steps, $\\mu = 16$: $3200$ microsteps/turn, $\\alpha \\approx 0.11°$; at $3200\\,\\text{Hz}$, $n = 60\\,\\text{min}^{-1}$.]\n\n[Key point : angle = $360°$ divided by (steps × microsteps).]",
      },
      {
        fr: "### Pas entier, demi-pas, micro-pas\nEn **pas entier**, les deux phases sont alternativement inversées. En **micro-pas**, le driver dose les courants des deux phases en sinus et cosinus : la position est plus fine et le mouvement plus doux. Attention : le couple **par micro-pas** n’est que $T_m \\sin(90°/\\mu)$, la précision réelle dépend donc de la charge.\n\n[Exemple : $\\mu = 16$ : $\\sin(5{,}6°) \\approx 0{,}10$, chaque micro-pas ne dispose que d’environ $10\\,\\%$ du couple maximal.]\n\n[À retenir : le micro-pas apporte la douceur, pas une précision garantie.]",
        ar: "### خطوة كاملة، نصف خطوة، خطوة دقيقة\nفي **الخطوة الكاملة** يُعكس الطوران بالتناوب. وفي **الخطوة الدقيقة** يجرّع المشغّل تياري الطورين جيباً وجيب تمام: فيكون الموضع أدقّ والحركة أنعم. انتبه: العزم **لكل خطوة دقيقة** ليس إلا $T_m \\sin(90°/\\mu)$، فالدقّة الفعلية تتعلّق بالحمل.\n\n[مثال : $\\mu = 16$: $\\sin(5{,}6°) \\approx 0{,}10$، فلا تملك كل خطوة دقيقة سوى نحو $10\\,\\%$ من العزم الأقصى.]\n\n[للتذكّر : الخطوة الدقيقة تعطي النعومة لا دقّة مضمونة.]",
        en: "### Full step, half step, microstep\nIn **full step**, the two phases are reversed alternately. In **microstepping**, the driver sets the two phase currents as sine and cosine: finer position and smoother motion. Beware: the torque **per microstep** is only $T_m \\sin(90°/\\mu)$, so the real accuracy depends on the load.\n\n[Example : $\\mu = 16$: $\\sin(5.6°) \\approx 0.10$, each microstep only has about $10\\,\\%$ of the maximum torque.]\n\n[Key point : microstepping brings smoothness, not guaranteed precision.]",
      },
      {
        fr: "### Pourquoi le couple chute avec la vitesse\nChaque phase est une inductance $L$. Quand la cadence augmente, le courant n’a plus le temps d’atteindre sa valeur dans la bobine : le couple disponible diminue, environ comme\n$$T(f) \\approx \\dfrac{T_m}{\\sqrt{1 + (\\omega_e L / R_{eff})^2}}$$\nUn driver à hacheur alimenté sous une tension plus élevée ($R_{eff} = U / I_n$) repousse cette limite.\n\n[Exemple : passer de $12$ à $24\\,\\text{V}$ (même $I_n$) double $R_{eff}$ : la cadence à laquelle le couple tombe de moitié double aussi.]\n\n[À retenir : tension d’alimentation élevée = couple conservé à haute vitesse.]",
        ar: "### لماذا ينخفض العزم مع السرعة\nكل طور محاثة $L$. حين تزداد الوتيرة لا يجد التيار وقتاً ليبلغ قيمته في الوشيعة: فينقص العزم المتاح تقريباً مثل\n$$T(f) \\approx \\dfrac{T_m}{\\sqrt{1 + (\\omega_e L / R_{eff})^2}}$$\nمشغّل بمقطّع يُغذّى بجهد أعلى ($R_{eff} = U / I_n$) يبعد هذا الحدّ.\n\n[مثال : الانتقال من $12$ إلى $24\\,\\text{V}$ (بنفس $I_n$) يضاعف $R_{eff}$: فتتضاعف أيضاً السرعة التي ينخفض عندها العزم إلى النصف.]\n\n[للتذكّر : جهد تغذية مرتفع = عزم محفوظ عند السرعات العالية.]",
        en: "### Why torque drops with speed\nEach phase is an inductance $L$. As the step rate rises, the current no longer has time to reach its value in the coil: the available torque falls roughly as\n$$T(f) \\approx \\dfrac{T_m}{\\sqrt{1 + (\\omega_e L / R_{eff})^2}}$$\nA chopper driver fed from a higher voltage ($R_{eff} = U / I_n$) pushes this limit back.\n\n[Example : going from $12$ to $24\\,\\text{V}$ (same $I_n$) doubles $R_{eff}$: the step rate at which torque halves doubles too.]\n\n[Key point : higher supply voltage = torque kept at high speed.]",
      },
      {
        fr: "### Boucle ouverte : le risque\nSi la charge dépasse le couple disponible, le rotor **perd des pas** et le driver ne le sait pas. On prévoit une marge (souvent $\\times 2$), des rampes d’accélération, ou un capteur (moteurs pas à pas « boucle fermée »).\n\n[Note pédagogique : le modèle ignore la résonance à basse vitesse et la f.c.é.m., qui réduisent encore le couple en pratique.]\n\n[Exemple : charge de $0{,}2\\,\\text{N·m}$ : choisissez un moteur qui donne $0{,}4\\,\\text{N·m}$ à la vitesse visée, pas à l’arrêt.]\n\n[À retenir : marge ×2 et rampes d’accélération, sinon des pas se perdent sans alerte.]",
        ar: "### الحلقة المفتوحة: الخطر\nإذا تجاوز الحمل العزم المتاح **يضيّع الدوّار خطوات** ولا يعلم المشغّل بذلك. نترك هامشاً (غالباً $\\times 2$) ومنحدرات تسارع، أو نضيف مستشعراً (محرّكات خطوية « بحلقة مغلقة »).\n\n[ملاحظة تربوية : يهمل النموذج الرنين في السرعة المنخفضة والقوّة ض.ك.ع، وهما يقلّلان العزم أكثر في الواقع.]\n\n[مثال : حمل $0{,}2\\,\\text{N·m}$: اختر محرّكاً يعطي $0{,}4\\,\\text{N·m}$ عند السرعة المطلوبة لا عند السكون.]\n\n[للتذكّر : هامش ×2 ومنحدرات تسارع، وإلا ضاعت خطوات دون إنذار.]",
        en: "### Open loop: the risk\nIf the load exceeds the available torque, the rotor **loses steps** and the driver does not know. Designers keep a margin (often $\\times 2$), use acceleration ramps, or add a sensor (“closed-loop” steppers).\n\n[Teaching note: the model ignores low-speed resonance and back-EMF, which reduce torque further in practice.]\n\n[Example : a $0.2\\,\\text{N·m}$ load: choose a motor that gives $0.4\\,\\text{N·m}$ at the target speed, not at standstill.]\n\n[Key point : ×2 margin and acceleration ramps, or steps get lost without warning.]",
      },
    ],
    formula: '$\\alpha = \\dfrac{360°}{N_{pas} \\cdot \\mu} \\quad \\cdot \\quad n = \\dfrac{60 \\cdot f}{N_{pas} \\cdot \\mu} \\quad \\cdot \\quad T(f) = \\dfrac{T_m}{\\sqrt{1 + (\\omega_e L / R_{eff})^2}}$',
    formulaVars: [
      { symbol: '$\\alpha$', meaning: { fr: 'Angle par impulsion', ar: 'الزاوية لكل نبضة', en: 'Angle per pulse' }, unit: '$°$' },
      { symbol: '$f$', meaning: { fr: 'Fréquence des impulsions', ar: 'تردّد النبضات', en: 'Pulse rate' }, unit: '$\\text{Hz}$' },
      { symbol: '$\\mu$', meaning: { fr: 'Subdivision en micro-pas', ar: 'تقسيم الخطوة الدقيقة', en: 'Microstep division' }, unit: '—' },
      { symbol: '$T_m$', meaning: { fr: 'Couple de maintien', ar: 'عزم المسك', en: 'Holding torque' }, unit: '$\\text{N·m}$' },
    ],
    examples: [
      {
        id: 'step-basic',
        pageRef: 'Ex. 6.1',
        title: { fr: 'NEMA 17 en pas entier à 1 kHz', ar: 'NEMA 17 بخطوة كاملة عند 1 kHz', en: 'NEMA 17 Full-Step at 1 kHz' },
        summary: {
          fr: '$1000$ impulsions par seconde à $1{,}8°$ : $n = 300\\,\\text{min}^{-1}$. Le couple disponible vaut encore $430\\,\\text{mN·m}$ sur $450$, largement au-dessus de la charge de $100\\,\\text{mN·m}$.',
          ar: '$1000$ نبضة في الثانية بـ $1.8°$: $n = 300\\,\\text{min}^{-1}$. ويبقى العزم المتاح $430\\,\\text{mN·m}$ من $450$، فوق الحمل $100\\,\\text{mN·m}$ بكثير.',
          en: '$1000$ pulses per second at $1.8°$: $n = 300\\,\\text{min}^{-1}$. Available torque is still $430\\,\\text{mN·m}$ out of $450$, well above the $100\\,\\text{mN·m}$ load.',
        },
        howItWorks: {
          fr: '1. $n = 60 \\times 1000 / 200 = 300\\,\\text{min}^{-1}$.\n2. Driver $24\\,\\text{V}$, $1{,}7\\,\\text{A}$ : $R_{eff} = 24/1{,}7 = 14{,}1\\,\\Omega$.\n3. $\\omega_e = 2\\pi \\times 1000/4$ ; $\\omega_e L / R_{eff} \\approx 0{,}31$ : le couple ne perd que $5\\,\\%$.\n4. La fréquence de coupure est $\\approx 3{,}2\\,\\text{kHz}$ ($960\\,\\text{min}^{-1}$) : au-delà, le couple chute vite.',
          ar: '1. $n = 60 \\times 1000 / 200 = 300\\,\\text{min}^{-1}$.\n2. مشغّل $24\\,\\text{V}$ و $1.7\\,\\text{A}$: $R_{eff} = 24/1.7 = 14.1\\,\\Omega$.\n3. $\\omega_e = 2\\pi \\times 1000/4$؛ $\\omega_e L / R_{eff} \\approx 0.31$: لا يفقد العزم إلا $5\\,\\%$.\n4. تردّد القطع $\\approx 3.2\\,\\text{kHz}$ ($960\\,\\text{min}^{-1}$): بعده ينخفض العزم بسرعة.',
          en: '1. $n = 60 \\times 1000 / 200 = 300\\,\\text{min}^{-1}$.\n2. $24\\,\\text{V}$, $1.7\\,\\text{A}$ driver: $R_{eff} = 24/1.7 = 14.1\\,\\Omega$.\n3. $\\omega_e = 2\\pi \\times 1000/4$; $\\omega_e L / R_{eff} \\approx 0.31$: torque loses only $5\\,\\%$.\n4. The corner rate is $\\approx 3.2\\,\\text{kHz}$ ($960\\,\\text{min}^{-1}$): beyond it, torque drops fast.',
        },
        components: ['200 steps/rev', 'T_m = 0.45 N·m', 'L = 2.8 mH', '24 V / 1.7 A'],
      },
      {
        id: 'step-fast',
        pageRef: 'Ex. 6.2',
        title: { fr: 'Trop vite : perte de pas', ar: 'أسرع من اللازم: ضياع الخطوات', en: 'Too Fast: Missed Steps' },
        summary: {
          fr: 'À $6\\,\\text{kHz}$ ($1800\\,\\text{min}^{-1}$), le couple disponible tombe à $212\\,\\text{mN·m}$, sous la charge de $250\\,\\text{mN·m}$ : le rotor décroche.',
          ar: 'عند $6\\,\\text{kHz}$ ($1800\\,\\text{min}^{-1}$) ينخفض العزم المتاح إلى $212\\,\\text{mN·m}$ دون الحمل $250\\,\\text{mN·m}$: ينفلت الدوّار.',
          en: 'At $6\\,\\text{kHz}$ ($1800\\,\\text{min}^{-1}$) the available torque drops to $212\\,\\text{mN·m}$, below the $250\\,\\text{mN·m}$ load: the rotor pulls out.',
        },
        howItWorks: {
          fr: '- Sur le graphe « Position », le rotor s’arrête après quelques pas alors que la consigne continue.\n- Solutions : réduire la vitesse (sous $\\approx 4{,}5\\,\\text{kHz}$ ici), augmenter la tension du driver (essayez $48\\,\\text{V}$), ou choisir un moteur à plus faible inductance.',
          ar: '- على منحنى « الموضع » يتوقّف الدوّار بعد بضع خطوات بينما يستمرّ الأمر.\n- الحلول: خفض السرعة (تحت $\\approx 4.5\\,\\text{kHz}$ هنا)، أو رفع جهد المشغّل (جرّب $48\\,\\text{V}$)، أو اختيار محرّك بمحاثة أقلّ.',
          en: '- On the “Position” plot, the rotor stops after a few steps while the command keeps going.\n- Fixes: slow down (below $\\approx 4.5\\,\\text{kHz}$ here), raise the driver voltage (try $48\\,\\text{V}$), or pick a lower-inductance motor.',
        },
        components: ['f = 6 kHz', 'T_L = 250 mN·m'],
      },
      {
        id: 'step-micro',
        pageRef: 'Ex. 6.3',
        title: { fr: 'Micro-pas 1/16', ar: 'خطوة دقيقة 1/16', en: '1/16 Microstepping' },
        summary: {
          fr: 'En $1/16$, un tour demande $3200$ impulsions : $\\alpha = 0{,}1125°$. À $3{,}2\\,\\text{kHz}$ le moteur tourne à $60\\,\\text{min}^{-1}$, mais le couple par micro-pas n’est que de $44\\,\\text{mN·m}$.',
          ar: 'في $1/16$ تتطلّب الدورة $3200$ نبضة: $\\alpha = 0.1125°$. وعند $3.2\\,\\text{kHz}$ يدور المحرّك بـ $60\\,\\text{min}^{-1}$، لكن العزم لكل خطوة دقيقة لا يتجاوز $44\\,\\text{mN·m}$.',
          en: 'At $1/16$, one revolution takes $3200$ pulses: $\\alpha = 0.1125°$. At $3.2\\,\\text{kHz}$ the motor turns at $60\\,\\text{min}^{-1}$, but the torque per microstep is only $44\\,\\text{mN·m}$.',
        },
        howItWorks: {
          fr: '- $\\alpha = 360 / (200 \\times 16) = 0{,}1125°$.\n- $T_{\\mu} = 0{,}45 \\times \\sin(90°/16) \\approx 44\\,\\text{mN·m}$ : une petite charge suffit à « retenir » un micro-pas, la position réelle peut retarder d’un ou deux micro-pas.\n- L’intérêt principal du micro-pas est la **douceur** (moins de vibrations et de bruit) plus que la précision.',
          ar: '- $\\alpha = 360 / (200 \\times 16) = 0.1125°$.\n- $T_{\\mu} = 0.45 \\times \\sin(90°/16) \\approx 44\\,\\text{mN·m}$: يكفي حمل صغير « لاحتجاز » خطوة دقيقة، وقد يتأخّر الموضع الفعلي بخطوة أو خطوتين دقيقتين.\n- الفائدة الأساسية للخطوة الدقيقة هي **النعومة** (اهتزاز وضجيج أقلّ) أكثر من الدقّة.',
          en: '- $\\alpha = 360 / (200 \\times 16) = 0.1125°$.\n- $T_{\\mu} = 0.45 \\times \\sin(90°/16) \\approx 44\\,\\text{mN·m}$: a small load can “hold back” a microstep, so the real position may lag by one or two microsteps.\n- The main benefit of microstepping is **smoothness** (less vibration and noise) rather than accuracy.',
        },
        components: ['μ = 16', 'f = 3.2 kHz', 'α = 0.1125°'],
      },
    ],
    prediction: {
      question: {
        fr: 'On passe un moteur 200 pas de « pas entier » à « 1/8 » sans changer la fréquence des impulsions. Sa vitesse…',
        ar: 'ننقل محرّكاً بـ 200 خطوة من « خطوة كاملة » إلى « 1/8 » دون تغيير تردّد النبضات. سرعته…',
        en: 'A 200-step motor is switched from “full step” to “1/8” without changing the pulse rate. Its speed…',
      },
      options: [
        { fr: 'ne change pas', ar: 'لا تتغيّر', en: 'does not change' },
        { fr: 'est multipliée par 8', ar: 'تُضرب في 8', en: 'is multiplied by 8' },
        { fr: 'est divisée par 8', ar: 'تُقسم على 8', en: 'is divided by 8' },
      ],
      correctIndex: 2,
      explanation: {
        fr: '**Réponse : divisée par 8.** Chaque impulsion ne fait plus avancer que d’un huitième de pas : il faut $1600$ impulsions par tour au lieu de $200$. Pour garder la vitesse, il faut multiplier la fréquence par 8.',
        ar: '**الجواب: تُقسم على 8.** لم تعد كل نبضة تقدّم إلا ثُمن خطوة: يلزم $1600$ نبضة للدورة بدل $200$. وللحفاظ على السرعة يجب ضرب التردّد في 8.',
        en: '**Answer: divided by 8.** Each pulse now advances only one eighth of a step: $1600$ pulses per turn instead of $200$. To keep the speed, multiply the pulse rate by 8.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Avec un driver A4988 ou DRV8825 et une carte Arduino, faites tourner un moteur d’imprimante 3D en augmentant la fréquence jusqu’au décrochage : il se met à vibrer et siffler sans tourner. Recommencez avec une rampe d’accélération.',
      ar: '**نصيحة تربوية.** بمشغّل A4988 أو DRV8825 وبطاقة Arduino، أدِر محرّك طابعة ثلاثية الأبعاد مع رفع التردّد حتى الانفلات: يبدأ بالاهتزاز والصفير دون دوران. ثم أعد التجربة بمنحدر تسارع.',
      en: '**Teaching tip.** With an A4988 or DRV8825 driver and an Arduino, run a 3D-printer motor and raise the rate until it stalls: it vibrates and whistles without turning. Then try again with an acceleration ramp.',
    },
  },

  // ------------------------------------------------------------------ 7
  {
    id: 7,
    slug: 'motor-bldc',
    pageRef: 'Ch. 7 · Brushless',
    title: {
      fr: 'Moteurs brushless (BLDC)',
      ar: 'المحرّكات بدون فرش (BLDC)',
      en: 'Brushless DC Motors (BLDC)',
    },
    subtitle: {
      fr: 'Un BLDC, c’est un MCC « retourné » : les **aimants tournent**, les **bobines sont fixes**, et une **électronique** remplace le collecteur. On garde la commande simple du continu sans l’usure des balais.',
      ar: 'محرّك BLDC هو محرّك تيار مستمر « مقلوب »: **المغانط تدور** و**الوشائع ثابتة**، و**إلكترونيات** تحلّ محلّ المبدّل. نحتفظ بسهولة التحكّم في المستمر دون تآكل الفرش.',
      en: 'A BLDC is a DC motor “turned inside out”: the **magnets spin**, the **coils stay still**, and **electronics** replace the commutator. You keep the simple DC control without brush wear.',
    },
    analogyTitle: { fr: 'Le chef d’orchestre', ar: 'قائد الأوركسترا', en: 'The Conductor' },
    analogyText: {
      fr: 'Le contrôleur (ESC) est un chef d’orchestre qui regarde où se trouve le rotor et donne le signal aux **deux bobines** qui doivent tirer à cet instant.\n\n- S’il se trompe de tempo, le moteur cogne ou s’arrête.\n- Il ne « lit » le rotor qu’à l’aide de capteurs Hall ou de la f.c.é.m. de la phase non alimentée.',
      ar: 'المتحكّم (ESC) قائد أوركسترا ينظر أين يوجد الدوّار ويعطي الإشارة لـ **الوشيعتين** اللتين يجب أن تسحبا في تلك اللحظة.\n\n- إذا أخطأ الإيقاع يرتجّ المحرّك أو يتوقّف.\n- ولا « يقرأ » الدوّار إلا بمستشعرات هول أو بالقوّة ض.ك.ع للطور غير المغذّى.',
      en: 'The controller (ESC) is a conductor who watches where the rotor is and signals the **two coils** that must pull at that instant.\n\n- If it gets the tempo wrong, the motor cogs or stops.\n- It only “reads” the rotor through Hall sensors or the back-EMF of the unpowered phase.',
    },
    theory: [
      {
        fr: "### Constitution\n- **Rotor** : aimants permanents (néodyme), à l’intérieur (inrunner) ou à l’extérieur (outrunner, drones).\n- **Stator** : trois phases (A, B, C) bobinées sur des dents.\n- **Onduleur** : trois demi-ponts à transistors (6 interrupteurs) alimentés par une tension continue.\n\n[À retenir : un BLDC est un MCC retourné : les aimants tournent, l’électronique remplace le collecteur.]",
        ar: "### التكوين\n- **الدوّار**: مغانط دائمة (نيوديميوم)، في الداخل (inrunner) أو في الخارج (outrunner، الطائرات المسيّرة).\n- **الساكن**: ثلاثة أطوار (A و B و C) ملفوفة على أسنان.\n- **العاكس**: ثلاثة أنصاف جسور بترانزستورات (6 مفاتيح) تُغذّى بجهد مستمر.\n\n[للتذكّر : BLDC هو محرّك تيار مستمر مقلوب: المغانط تدور، والإلكترونيات تحلّ محلّ المبدّل.]",
        en: "### Construction\n- **Rotor**: permanent magnets (neodymium), inside (inrunner) or outside (outrunner, drones).\n- **Stator**: three phases (A, B, C) wound on teeth.\n- **Inverter**: three transistor half-bridges (6 switches) fed from a DC voltage.\n\n[Key point : a BLDC is an inside-out DC motor: the magnets turn, electronics replace the commutator.]",
      },
      {
        fr: "### Commutation en 6 étapes\nLa f.c.é.m. de chaque phase est **trapézoïdale**. À chaque instant, l’onduleur alimente **deux phases** (une à $+$, une à $-$) et laisse la troisième en l’air. Tous les $60°$ électriques, il passe à la combinaison suivante : $A^+B^-$, $A^+C^-$, $B^+C^-$, $B^+A^-$, $C^+A^-$, $C^+B^-$.\n\nLes moteurs à f.c.é.m. **sinusoïdale** (PMSM) sont plutôt pilotés en commande vectorielle (FOC), plus silencieuse.\n\n[Exemple : moteur à $4$ paires de pôles : $6 \\times 4 = 24$ commutations par tour mécanique.]\n\n[À retenir : deux phases alimentées ; la troisième, en l’air, permet de lire la f.c.é.m. sans capteur.]",
        ar: "### التبديل بـ 6 خطوات\nالقوّة ض.ك.ع لكل طور **شبه منحرفة**. في كل لحظة يغذّي العاكس **طورين** (واحد بـ $+$ وواحد بـ $-$) ويترك الثالث معلّقاً. وكل $60°$ كهربائية ينتقل إلى التوليفة التالية: $A^+B^-$ و $A^+C^-$ و $B^+C^-$ و $B^+A^-$ و $C^+A^-$ و $C^+B^-$.\n\nأما المحرّكات ذات القوّة ض.ك.ع **الجيبية** (PMSM) فتُقاد غالباً بالتحكّم الشعاعي (FOC)، وهو أهدأ.\n\n[مثال : محرّك بـ $4$ أزواج أقطاب: $6 \\times 4 = 24$ تبديلاً في كل دورة ميكانيكية.]\n\n[للتذكّر : طوران مغذّيان؛ والثالث الحرّ يسمح بقراءة القوة المحرّكة العكسية دون حسّاس.]",
        en: "### Six-step commutation\nEach phase’s back-EMF is **trapezoidal**. At any instant the inverter feeds **two phases** (one at $+$, one at $-$) and leaves the third floating. Every $60°$ electrical it moves to the next combination: $A^+B^-$, $A^+C^-$, $B^+C^-$, $B^+A^-$, $C^+A^-$, $C^+B^-$.\n\nMotors with a **sinusoidal** back-EMF (PMSM) are usually driven with field-oriented control (FOC), which is quieter.\n\n[Example : a motor with $4$ pole pairs: $6 \\times 4 = 24$ commutations per mechanical turn.]\n\n[Key point : two phases driven; the floating third lets you read the back-EMF without a sensor.]",
      },
      {
        fr: "### La constante $K_v$\nLes fabricants donnent $K_v$ en $\\text{min}^{-1}/\\text{V}$ : la vitesse à vide par volt. Elle se convertit en constante de couple :\n$$k = K_t = \\dfrac{60}{2\\pi \\cdot K_v}$$\nUn $K_v$ élevé donne un moteur rapide mais peu coupleux. Le reste du comportement est celui d’un MCC : $U = k\\Omega + R I$.\n\n[Exemple : $K_v = 1000\\,\\text{min}^{-1}/\\text{V}$ : $k \\approx 9{,}5\\,\\text{mN·m/A}$ ; sous $12\\,\\text{V}$, environ $12\\,000\\,\\text{min}^{-1}$ à vide.]\n\n[À retenir : $K_v$ élevé = rapide ; $K_v$ faible = coupleux.]",
        ar: "### الثابت $K_v$\nيعطي المصنّعون $K_v$ بـ $\\text{min}^{-1}/\\text{V}$: السرعة على الفراغ لكل فولط. ويتحوّل إلى ثابت عزم:\n$$k = K_t = \\dfrac{60}{2\\pi \\cdot K_v}$$\n$K_v$ مرتفع يعطي محرّكاً سريعاً لكن ضعيف العزم. وباقي السلوك سلوك محرّك تيار مستمر: $U = k\\Omega + R I$.\n\n[مثال : $K_v = 1000\\,\\text{min}^{-1}/\\text{V}$: $k \\approx 9{,}5\\,\\text{mN·m/A}$؛ وتحت $12\\,\\text{V}$ نحو $12\\,000\\,\\text{min}^{-1}$ دون حمل.]\n\n[للتذكّر : $K_v$ كبير = سريع؛ $K_v$ صغير = عزم كبير.]",
        en: "### The $K_v$ constant\nManufacturers give $K_v$ in $\\text{min}^{-1}/\\text{V}$: no-load speed per volt. It converts into a torque constant:\n$$k = K_t = \\dfrac{60}{2\\pi \\cdot K_v}$$\nA high $K_v$ gives a fast but low-torque motor. The rest of the behaviour is that of a DC motor: $U = k\\Omega + R I$.\n\n[Example : $K_v = 1000\\,\\text{min}^{-1}/\\text{V}$: $k \\approx 9.5\\,\\text{mN·m/A}$; at $12\\,\\text{V}$, about $12\\,000\\,\\text{min}^{-1}$ unloaded.]\n\n[Key point : high $K_v$ = fast; low $K_v$ = high torque.]",
      },
      {
        fr: "### Avantages et limites\n- **+** pas d’usure de balais, rendement élevé ($80$ à $95\\,\\%$), puissance massique, refroidissement facile (bobines au stator).\n- **−** électronique indispensable, démarrage délicat sans capteur, coût.\n- Usages : drones, ventilateurs de PC, disques durs, vélos et voitures électriques, outillage haut de gamme.\n\n[Exemple : un ventilateur de PC tourne des dizaines de milliers d’heures : aucun balai ne s’use, seuls les roulements vieillissent.]\n\n[À retenir : brushless = durée de vie et rendement, au prix d’une électronique.]",
        ar: "### المزايا والحدود\n- **+** لا تآكل للفرش، مردود مرتفع ($80$ إلى $95\\,\\%$)، قدرة كتلية، تبريد سهل (الوشائع في الساكن).\n- **−** الإلكترونيات ضرورية، إقلاع دقيق دون مستشعر، كلفة.\n- الاستعمالات: الطائرات المسيّرة، مراوح الحاسوب، الأقراص الصلبة، الدرّاجات والسيارات الكهربائية، الأدوات الراقية.\n\n[مثال : مروحة الحاسوب تدور عشرات آلاف الساعات: لا فُرش تتآكل، والمحامل وحدها تشيخ.]\n\n[للتذكّر : بدون فُرش = عمر طويل ومردود، مقابل إلكترونيات.]",
        en: "### Pros and limits\n- **+** no brush wear, high efficiency ($80$ to $95\\,\\%$), power density, easy cooling (coils on the stator).\n- **−** electronics required, tricky sensorless start, cost.\n- Uses: drones, PC fans, hard drives, e-bikes and electric cars, high-end tools.\n\n[Example : a PC fan runs for tens of thousands of hours: no brushes wear, only the bearings age.]\n\n[Key point : brushless = lifetime and efficiency, at the cost of electronics.]",
      },
    ],
    formula: '$k = \\dfrac{60}{2\\pi K_v} \\quad \\cdot \\quad U = k \\cdot \\Omega + R \\cdot I \\quad \\cdot \\quad T_{hélice} = k_p \\cdot \\Omega^2$',
    formulaVars: [
      { symbol: '$K_v$', meaning: { fr: 'Vitesse à vide par volt', ar: 'السرعة على الفراغ لكل فولط', en: 'No-load speed per volt' }, unit: '$\\text{min}^{-1}/\\text{V}$' },
      { symbol: '$k$', meaning: { fr: 'Constante de couple', ar: 'ثابت العزم', en: 'Torque constant' }, unit: '$\\text{N·m/A}$' },
      { symbol: '$k_p$', meaning: { fr: 'Coefficient de l’hélice', ar: 'معامل المروحة', en: 'Propeller coefficient' }, unit: '$\\text{N·m·s}^2$' },
    ],
    examples: [
      {
        id: 'bldc-drone',
        pageRef: 'Ex. 7.1',
        title: { fr: 'Moteur de drone plein gaz', ar: 'محرّك طائرة مسيّرة بكامل الخانق', en: 'Drone Motor at Full Throttle' },
        summary: {
          fr: '$K_v = 920$ sur $11{,}1\\,\\text{V}$ : $10\\,212\\,\\text{min}^{-1}$ à vide, mais $9230\\,\\text{min}^{-1}$ avec l’hélice, pour $10{,}7\\,\\text{A}$ ($118\\,\\text{W}$) et $\\eta \\approx 86\\,\\%$.',
          ar: '$K_v = 920$ على $11.1\\,\\text{V}$: $10\\,212\\,\\text{min}^{-1}$ على الفراغ، لكن $9230\\,\\text{min}^{-1}$ مع المروحة، مقابل $10.7\\,\\text{A}$ ($118\\,\\text{W}$) و $\\eta \\approx 86\\,\\%$.',
          en: '$K_v = 920$ on $11.1\\,\\text{V}$: $10\\,212\\,\\text{min}^{-1}$ unloaded, but $9230\\,\\text{min}^{-1}$ with the propeller, at $10.7\\,\\text{A}$ ($118\\,\\text{W}$) and $\\eta \\approx 86\\,\\%$.',
        },
        howItWorks: {
          fr: '1. $k = 60/(2\\pi \\times 920) = 10{,}4\\,\\text{mN·m/A}$.\n2. Équilibre : le couple moteur $k(U - k\\Omega)/R$ égale le couple d’hélice $k_p\\Omega^2$ (+ pertes) pour $\\Omega = 967\\,\\text{rad/s}$.\n3. $I = (11{,}1 - 10{,}03)/0{,}1 = 10{,}7\\,\\text{A}$.\n4. Couple d’hélice $\\approx 106\\,\\text{mN·m}$, puissance utile $\\approx 102\\,\\text{W}$.',
          ar: '1. $k = 60/(2\\pi \\times 920) = 10.4\\,\\text{mN·m/A}$.\n2. التوازن: عزم المحرّك $k(U - k\\Omega)/R$ يساوي عزم المروحة $k_p\\Omega^2$ (+ الضياع) عند $\\Omega = 967\\,\\text{rad/s}$.\n3. $I = (11.1 - 10.03)/0.1 = 10.7\\,\\text{A}$.\n4. عزم المروحة $\\approx 106\\,\\text{mN·m}$ والقدرة النافعة $\\approx 102\\,\\text{W}$.',
          en: '1. $k = 60/(2\\pi \\times 920) = 10.4\\,\\text{mN·m/A}$.\n2. Balance: motor torque $k(U - k\\Omega)/R$ equals propeller torque $k_p\\Omega^2$ (+ losses) at $\\Omega = 967\\,\\text{rad/s}$.\n3. $I = (11.1 - 10.03)/0.1 = 10.7\\,\\text{A}$.\n4. Propeller torque $\\approx 106\\,\\text{mN·m}$, output power $\\approx 102\\,\\text{W}$.',
        },
        components: ['K_v = 920', '3S 11.1 V', 'R = 0.1 Ω', 'I₀ = 0.5 A'],
      },
      {
        id: 'bldc-half',
        pageRef: 'Ex. 7.2',
        title: { fr: 'Mi-gaz : la loi du cube', ar: 'نصف الخانق: قانون المكعّب', en: 'Half Throttle: the Cube Law' },
        summary: {
          fr: 'À $50\\,\\%$ de gaz, la vitesse tombe à $4806\\,\\text{min}^{-1}$ (÷ 1,9) mais la puissance absorbée chute à $18\\,\\text{W}$ (÷ 6,5) : la puissance d’une hélice varie comme $\\Omega^3$.',
          ar: 'عند $50\\,\\%$ من الخانق تنزل السرعة إلى $4806\\,\\text{min}^{-1}$ (÷ 1.9) لكن القدرة الممتصّة تنهار إلى $18\\,\\text{W}$ (÷ 6.5): قدرة المروحة تتغيّر مع $\\Omega^3$.',
          en: 'At $50\\,\\%$ throttle, speed drops to $4806\\,\\text{min}^{-1}$ (÷ 1.9) but input power falls to $18\\,\\text{W}$ (÷ 6.5): propeller power varies as $\\Omega^3$.',
        },
        howItWorks: {
          fr: '- La commande règle la tension moyenne : $U = 0{,}5 \\times 11{,}1 = 5{,}55\\,\\text{V}$.\n- Puissance utile : $102 / 14{,}4 \\approx 7{,}1 = 1{,}92^3$ ✓.\n- Le rapport des puissances absorbées est un peu plus faible (6,5) car le rendement baisse à $80\\,\\%$.',
          ar: '- يضبط الأمر الجهد المتوسّط: $U = 0.5 \\times 11.1 = 5.55\\,\\text{V}$.\n- القدرة النافعة: $102 / 14.4 \\approx 7.1 = 1.92^3$ ✓.\n- نسبة القدرات الممتصّة أقلّ قليلاً (6.5) لأن المردود ينخفض إلى $80\\,\\%$.',
          en: '- The throttle sets the average voltage: $U = 0.5 \\times 11.1 = 5.55\\,\\text{V}$.\n- Output power: $102 / 14.4 \\approx 7.1 = 1.92^3$ ✓.\n- The input-power ratio is a bit lower (6.5) because efficiency drops to $80\\,\\%$.',
        },
        components: ['α = 50 %', 'U = 5.55 V'],
      },
      {
        id: 'bldc-commutation',
        pageRef: 'Ex. 7.3',
        title: { fr: 'Lire la commutation', ar: 'قراءة التبديل', en: 'Reading the Commutation' },
        summary: {
          fr: 'À $\\theta = 100°$ électriques, $e_A$ est au plateau positif et $e_C$ au plateau négatif : l’onduleur alimente $A^+C^-$. Faites varier $\\theta$ et suivez les 6 secteurs.',
          ar: 'عند $\\theta = 100°$ كهربائية يكون $e_A$ على الهضبة الموجبة و $e_C$ على الهضبة السالبة: يغذّي العاكس $A^+C^-$. غيّر $\\theta$ وتتبّع القطاعات الستّة.',
          en: 'At $\\theta = 100°$ electrical, $e_A$ is on its positive plateau and $e_C$ on its negative one: the inverter feeds $A^+C^-$. Vary $\\theta$ and follow the 6 sectors.',
        },
        howItWorks: {
          fr: '- On alimente toujours les deux phases dont la f.c.é.m. est **sur un plateau** : le couple est alors constant.\n- La troisième phase passe par zéro : sa f.c.é.m. sert de « capteur » aux contrôleurs sans capteur Hall.\n- Un moteur à $p$ paires de pôles fait $p$ cycles électriques par tour mécanique.',
          ar: '- نغذّي دائماً الطورين اللذين تكون قوّتهما ض.ك.ع **على هضبة**: فيكون العزم ثابتاً.\n- يمرّ الطور الثالث بالصفر: تستعمل المتحكّمات دون مستشعر هول قوّته ض.ك.ع « مستشعراً ».\n- محرّك بـ $p$ زوجاً من الأقطاب ينجز $p$ دورات كهربائية في كل دورة ميكانيكية.',
          en: '- The two phases whose back-EMF is **on a plateau** are always the ones fed: torque is then constant.\n- The third phase crosses zero: its back-EMF serves as the “sensor” for controllers without Hall sensors.\n- A motor with $p$ pole pairs goes through $p$ electrical cycles per mechanical turn.',
        },
        components: ['θ = 100°', 'A+ C−', '6 sectors × 60°'],
      },
    ],
    prediction: {
      question: {
        fr: 'Le même moteur $920\\,K_v$ passe d’une batterie 3S ($11{,}1\\,\\text{V}$) à une 4S ($14{,}8\\,\\text{V}$). Sa vitesse à vide devient environ…',
        ar: 'ينتقل المحرّك نفسه $920\\,K_v$ من بطارية 3S ($11.1\\,\\text{V}$) إلى 4S ($14.8\\,\\text{V}$). تصبح سرعته على الفراغ تقريباً…',
        en: 'The same $920\\,K_v$ motor moves from a 3S ($11.1\\,\\text{V}$) to a 4S ($14.8\\,\\text{V}$) battery. Its no-load speed becomes about…',
      },
      options: [
        { fr: '10 200 min⁻¹', ar: '10 200 min⁻¹', en: '10,200 min⁻¹' },
        { fr: '13 600 min⁻¹', ar: '13 600 min⁻¹', en: '13,600 min⁻¹' },
        { fr: '18 200 min⁻¹', ar: '18 200 min⁻¹', en: '18,200 min⁻¹' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : ≈ 13 600 min⁻¹.** $n_0 \\approx K_v \\cdot U = 920 \\times 14{,}8$. Avec l’hélice, la puissance augmente bien plus (loi du cube) : il faut vérifier que le moteur et l’ESC la supportent.',
        ar: '**الجواب: ≈ 13 600 min⁻¹.** $n_0 \\approx K_v \\cdot U = 920 \\times 14.8$. ومع المروحة تزداد القدرة أكثر بكثير (قانون المكعّب): يجب التحقّق من أن المحرّك والمتحكّم يتحمّلانها.',
        en: '**Answer: ≈ 13,600 min⁻¹.** $n_0 \\approx K_v \\cdot U = 920 \\times 14.8$. With the propeller, power rises much more (cube law): check that the motor and ESC can handle it.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Ouvrez un ventilateur de PC : on y voit les bobines fixes, l’aimant en anneau dans le rotor et le petit capteur Hall sur le circuit. Un oscilloscope sur une phase d’un moteur de drone entraîné à la main montre la f.c.é.m. trapézoïdale.',
      ar: '**نصيحة تربوية.** افتح مروحة حاسوب: نرى الوشائع الثابتة والمغنطيس الحلقي في الدوّار ومستشعر هول الصغير على الدارة. وراسم إشارة على طور محرّك طائرة مسيّرة يُدار باليد يُظهر القوّة ض.ك.ع شبه المنحرفة.',
      en: '**Teaching tip.** Open a PC fan: you see the fixed coils, the ring magnet in the rotor and the small Hall sensor on the board. An oscilloscope on one phase of a hand-spun drone motor shows the trapezoidal back-EMF.',
    },
  },

  // ------------------------------------------------------------------ 8
  {
    id: 8,
    slug: 'motor-efficiency',
    pageRef: 'Ch. 8 · Rendement',
    title: {
      fr: 'Couple, puissance et rendement',
      ar: 'العزم والقدرة والمردود',
      en: 'Torque, Power and Efficiency',
    },
    subtitle: {
      fr: 'La puissance mécanique est le produit du couple par la vitesse, $P = T \\cdot \\Omega$. Entre la prise et l’arbre, une partie de l’énergie se perd en **chaleur** : le rendement $\\eta$ mesure ce qui reste.',
      ar: 'القدرة الميكانيكية جداء العزم في السرعة، $P = T \\cdot \\Omega$. وبين المأخذ والمحور يضيع جزء من الطاقة **حرارةً**: يقيس المردود $\\eta$ ما يبقى.',
      en: 'Mechanical power is torque times speed, $P = T \\cdot \\Omega$. Between the socket and the shaft, part of the energy is lost as **heat**: efficiency $\\eta$ measures what remains.',
    },
    analogyTitle: { fr: 'L’eau perdue', ar: 'الماء الضائع', en: 'The Spilled Water' },
    analogyText: {
      fr: 'Toute l’eau qui arrive (puissance absorbée) ne fait pas tourner la roue :\n\n- une partie **fuit** par les frottements du canal (pertes Joule, qui croissent comme $I^2$) ;\n- une partie sert à vaincre les frottements de l’axe (pertes mécaniques) ;\n- le reste fait le travail utile.\n\nFreiner fort la roue donne beaucoup de travail, mais avec beaucoup de fuites.',
      ar: 'ليس كل الماء القادم (القدرة الممتصّة) يدير العجلة:\n\n- جزء **يتسرّب** باحتكاك القناة (ضياع جول، يتزايد مع $I^2$)؛\n- وجزء يُصرف لتجاوز احتكاك المحور (الضياع الميكانيكي)؛\n- والباقي ينجز العمل النافع.\n\nكبح العجلة بقوّة يعطي عملاً كثيراً لكن مع تسرّب كثير.',
      en: 'Not all the incoming water (input power) turns the wheel:\n\n- some **leaks** through channel friction (copper losses, growing as $I^2$);\n- some overcomes shaft friction (mechanical losses);\n- the rest does useful work.\n\nBraking the wheel hard yields a lot of work, but with a lot of leakage.',
    },
    theory: [
      {
        fr: "### Couple et puissance\n$$P_u = T \\cdot \\Omega \\qquad \\Omega = \\dfrac{2\\pi n}{60}$$\nUn moteur de $1{,}5\\,\\text{kW}$ à $1450\\,\\text{min}^{-1}$ fournit $T = 1500/151{,}8 \\approx 9{,}9\\,\\text{N·m}$. À même puissance, un moteur **lent** doit fournir un **grand couple** (il est plus gros) : c’est l’intérêt des réducteurs.\n\n[Exemple : même $1{,}5\\,\\text{kW}$ à $2900\\,\\text{min}^{-1}$ : $T \\approx 4{,}9\\,\\text{N·m}$, la moitié.]\n\n[À retenir : à puissance égale, moitié de vitesse = double de couple.]",
        ar: "### العزم والقدرة\n$$P_u = T \\cdot \\Omega \\qquad \\Omega = \\dfrac{2\\pi n}{60}$$\nمحرّك $1.5\\,\\text{kW}$ عند $1450\\,\\text{min}^{-1}$ يعطي $T = 1500/151.8 \\approx 9.9\\,\\text{N·m}$. وعند القدرة نفسها يجب على محرّك **بطيء** أن يعطي **عزماً كبيراً** (فهو أضخم): هذه فائدة المخفّضات.\n\n[مثال : نفس $1{,}5\\,\\text{kW}$ عند $2900\\,\\text{min}^{-1}$: $T \\approx 4{,}9\\,\\text{N·m}$، أي النصف.]\n\n[للتذكّر : بنفس القدرة، نصف السرعة = ضعف العزم.]",
        en: "### Torque and power\n$$P_u = T \\cdot \\Omega \\qquad \\Omega = \\dfrac{2\\pi n}{60}$$\nA $1.5\\,\\text{kW}$ motor at $1450\\,\\text{min}^{-1}$ delivers $T = 1500/151.8 \\approx 9.9\\,\\text{N·m}$. At equal power, a **slow** motor must deliver a **large torque** (it is bigger): that is why gearboxes are used.\n\n[Example : the same $1.5\\,\\text{kW}$ at $2900\\,\\text{min}^{-1}$: $T \\approx 4.9\\,\\text{N·m}$, half as much.]\n\n[Key point : at equal power, half the speed = twice the torque.]",
      },
      {
        fr: "### Bilan des puissances\n$$P_a = P_u + P_J + P_{fer} + P_{méca}$$\n- **Pertes Joule** $R \\cdot I^2$ dans les bobinages ;\n- **pertes fer** (hystérésis, courants de Foucault) dans les tôles ;\n- **pertes mécaniques** (roulements, ventilation).\n$$\\eta = \\dfrac{P_u}{P_a}$$\n\n[Exemple : $P_a = 1{,}76\\,\\text{kW}$, $P_u = 1{,}5\\,\\text{kW}$ : $\\eta = 85\\,\\%$ et $260\\,\\text{W}$ partent en chaleur.]\n\n[À retenir : tout ce qui n’arrive pas sur l’arbre devient chaleur.]",
        ar: "### حصيلة القدرات\n$$P_a = P_u + P_J + P_{fer} + P_{méca}$$\n- **ضياع جول** $R \\cdot I^2$ في اللفّات؛\n- **ضياع الحديد** (التخلّف المغناطيسي وتيارات فوكو) في الصفائح؛\n- **الضياع الميكانيكي** (المدحرجات والتهوية).\n$$\\eta = \\dfrac{P_u}{P_a}$$\n\n[مثال : $P_a = 1{,}76\\,\\text{kW}$ و$P_u = 1{,}5\\,\\text{kW}$: $\\eta = 85\\,\\%$ و$260\\,\\text{W}$ تذهب حرارة.]\n\n[للتذكّر : كل ما لا يصل إلى العمود يصبح حرارة.]",
        en: "### Power balance\n$$P_a = P_u + P_J + P_{iron} + P_{mech}$$\n- **Copper losses** $R \\cdot I^2$ in the windings;\n- **iron losses** (hysteresis, eddy currents) in the laminations;\n- **mechanical losses** (bearings, ventilation).\n$$\\eta = \\dfrac{P_u}{P_a}$$\n\n[Example : $P_a = 1.76\\,\\text{kW}$, $P_u = 1.5\\,\\text{kW}$: $\\eta = 85\\,\\%$ and $260\\,\\text{W}$ goes to heat.]\n\n[Key point : whatever does not reach the shaft becomes heat.]",
      },
      {
        fr: "### Rendement maximal ≠ puissance maximale\nPour un MCC avec un couple de pertes constant :\n- le rendement est **maximal** à faible charge, pour $I = \\sqrt{I_0 \\cdot I_d}$ ;\n- la puissance utile est **maximale** vers la moitié du couple de démarrage, avec un rendement d’environ $50\\,\\%$ au mieux.\nOn dimensionne donc un moteur pour travailler **près du rendement maximal**, pas de la puissance maximale.\n\n[Exemple : $I_0 = 0{,}2\\,\\text{A}$, $I_d = 12\\,\\text{A}$ : rendement maximal vers $I = \\sqrt{2{,}4} \\approx 1{,}55\\,\\text{A}$, très loin des $6\\,\\text{A}$ de la puissance maximale.]\n\n[À retenir : on dimensionne pour le rendement maximal, pas pour la puissance maximale.]",
        ar: "### المردود الأقصى ≠ القدرة القصوى\nلمحرّك تيار مستمر بعزم ضياع ثابت:\n- يكون المردود **أقصى** في الحمل الخفيف عند $I = \\sqrt{I_0 \\cdot I_d}$؛\n- وتكون القدرة النافعة **قصوى** قرب نصف عزم الإقلاع، بمردود $50\\,\\%$ على الأكثر تقريباً.\nلذلك نحدّد أبعاد المحرّك ليعمل **قرب المردود الأقصى** لا قرب القدرة القصوى.\n\n[مثال : $I_0 = 0{,}2\\,\\text{A}$ و$I_d = 12\\,\\text{A}$: المردود الأقصى قرب $I = \\sqrt{2{,}4} \\approx 1{,}55\\,\\text{A}$، بعيداً جداً عن $6\\,\\text{A}$ للقدرة القصوى.]\n\n[للتذكّر : نختار المحرّك للمردود الأقصى لا للقدرة القصوى.]",
        en: "### Peak efficiency ≠ peak power\nFor a DC motor with a constant loss torque:\n- efficiency is **maximum** at light load, at $I = \\sqrt{I_0 \\cdot I_{stall}}$;\n- output power is **maximum** around half the stall torque, at roughly $50\\,\\%$ efficiency at best.\nSo a motor is sized to work **near peak efficiency**, not near peak power.\n\n[Example : $I_0 = 0.2\\,\\text{A}$, $I_d = 12\\,\\text{A}$: peak efficiency near $I = \\sqrt{2.4} \\approx 1.55\\,\\text{A}$, far from the $6\\,\\text{A}$ of peak power.]\n\n[Key point : size for peak efficiency, not for peak power.]",
      },
      {
        fr: "### Plaque signalétique et classes IE\nLa plaque donne les grandeurs **nominales** : puissance **utile** (sur l’arbre), tension, courant, vitesse, $\\cos\\varphi$, rendement. En Europe, les moteurs asynchrones industriels doivent atteindre au moins la classe **IE3** (environ $85$ à $96\\,\\%$ selon la puissance).\n\n[Exemple : plaque $1{,}5\\,\\text{kW}$, $\\eta = 85\\,\\%$ : le moteur absorbe environ $1{,}76\\,\\text{kW}$ au réseau.]\n\n[À retenir : la plaque donne la puissance utile, pas la puissance absorbée.]",
        ar: "### لوحة البيانات وفئات IE\nتعطي اللوحة المقادير **الاسمية**: القدرة **النافعة** (على المحور)، الجهد، التيار، السرعة، $\\cos\\varphi$، المردود. وفي أوروبا يجب أن تبلغ المحرّكات اللاتزامنية الصناعية الفئة **IE3** على الأقلّ (قرابة $85$ إلى $96\\,\\%$ حسب القدرة).\n\n[مثال : لوحة $1{,}5\\,\\text{kW}$ و$\\eta = 85\\,\\%$: يسحب المحرّك نحو $1{,}76\\,\\text{kW}$ من الشبكة.]\n\n[للتذكّر : اللوحة تعطي القدرة المفيدة لا القدرة الممتصّة.]",
        en: "### Nameplate and IE classes\nThe nameplate gives the **rated** values: **output** power (at the shaft), voltage, current, speed, $\\cos\\varphi$, efficiency. In Europe, industrial induction motors must reach at least class **IE3** (about $85$ to $96\\,\\%$ depending on power).\n\n[Example : a $1.5\\,\\text{kW}$ plate, $\\eta = 85\\,\\%$: the motor draws about $1.76\\,\\text{kW}$ from the grid.]\n\n[Key point : the plate gives output power, not input power.]",
      },
    ],
    formula: '$P_u = T \\cdot \\Omega \\quad \\cdot \\quad P_a = U \\cdot I \\quad \\cdot \\quad \\eta = \\dfrac{P_u}{P_a} \\quad \\cdot \\quad I_{\\eta max} = \\sqrt{I_0 \\cdot I_d}$',
    formulaVars: [
      { symbol: '$P_u$', meaning: { fr: 'Puissance utile (arbre)', ar: 'القدرة النافعة (المحور)', en: 'Output power (shaft)' }, unit: '$\\text{W}$' },
      { symbol: '$P_a$', meaning: { fr: 'Puissance absorbée', ar: 'القدرة الممتصّة', en: 'Input power' }, unit: '$\\text{W}$' },
      { symbol: '$I_0$', meaning: { fr: 'Courant à vide', ar: 'التيار على الفراغ', en: 'No-load current' }, unit: '$\\text{A}$' },
      { symbol: '$I_d$', meaning: { fr: 'Courant de démarrage (calé)', ar: 'تيار الإقلاع (متوقّف)', en: 'Stall current' }, unit: '$\\text{A}$' },
    ],
    examples: [
      {
        id: 'eff-nominal',
        pageRef: 'Ex. 8.1',
        title: { fr: 'Bilan de puissance du MCC 12 V', ar: 'حصيلة قدرة محرّك 12 V', en: 'Power Balance of the 12 V Motor' },
        summary: {
          fr: 'À $50\\,\\text{mN·m}$ : $P_a = 26{,}4\\,\\text{W}$ = $18{,}7\\,\\text{W}$ utiles + $5{,}8\\,\\text{W}$ Joule + $1{,}9\\,\\text{W}$ de frottements. $\\eta = 70{,}9\\,\\%$.',
          ar: 'عند $50\\,\\text{mN·m}$: $P_a = 26.4\\,\\text{W}$ = $18.7\\,\\text{W}$ نافعة + $5.8\\,\\text{W}$ جول + $1.9\\,\\text{W}$ احتكاك. $\\eta = 70.9\\,\\%$.',
          en: 'At $50\\,\\text{mN·m}$: $P_a = 26.4\\,\\text{W}$ = $18.7\\,\\text{W}$ useful + $5.8\\,\\text{W}$ copper + $1.9\\,\\text{W}$ friction. $\\eta = 70.9\\,\\%$.',
        },
        howItWorks: {
          fr: '1. $P_a = U \\cdot I = 12 \\times 2{,}2 = 26{,}4\\,\\text{W}$.\n2. $P_u = T \\cdot \\Omega = 0{,}05 \\times 374{,}4 = 18{,}7\\,\\text{W}$.\n3. $P_J = R \\cdot I^2 = 1{,}2 \\times 2{,}2^2 = 5{,}8\\,\\text{W}$ ; $P_{méca} = T_0 \\cdot \\Omega = 1{,}9\\,\\text{W}$.\n4. Vérification : $18{,}7 + 5{,}8 + 1{,}9 = 26{,}4\\,\\text{W}$ ✓.',
          ar: '1. $P_a = U \\cdot I = 12 \\times 2.2 = 26.4\\,\\text{W}$.\n2. $P_u = T \\cdot \\Omega = 0.05 \\times 374.4 = 18.7\\,\\text{W}$.\n3. $P_J = R \\cdot I^2 = 1.2 \\times 2.2^2 = 5.8\\,\\text{W}$؛ $P_{méca} = T_0 \\cdot \\Omega = 1.9\\,\\text{W}$.\n4. التحقّق: $18.7 + 5.8 + 1.9 = 26.4\\,\\text{W}$ ✓.',
          en: '1. $P_a = U \\cdot I = 12 \\times 2.2 = 26.4\\,\\text{W}$.\n2. $P_u = T \\cdot \\Omega = 0.05 \\times 374.4 = 18.7\\,\\text{W}$.\n3. $P_J = R \\cdot I^2 = 1.2 \\times 2.2^2 = 5.8\\,\\text{W}$; $P_{mech} = T_0 \\cdot \\Omega = 1.9\\,\\text{W}$.\n4. Check: $18.7 + 5.8 + 1.9 = 26.4\\,\\text{W}$ ✓.',
        },
        components: ['U = 12 V', 'T = 50 mN·m', 'R = 1.2 Ω', 'T₀ = 5 mN·m'],
      },
      {
        id: 'eff-best',
        pageRef: 'Ex. 8.2',
        title: { fr: 'Le point de rendement maximal', ar: 'نقطة المردود الأقصى', en: 'The Peak-Efficiency Point' },
        summary: {
          fr: '$I = \\sqrt{0{,}2 \\times 10} \\approx 1{,}41\\,\\text{A}$, soit $T \\approx 30\\,\\text{mN·m}$ : $\\eta = 73{,}7\\,\\%$ à $3935\\,\\text{min}^{-1}$, pour seulement $12{,}5\\,\\text{W}$ utiles.',
          ar: '$I = \\sqrt{0.2 \\times 10} \\approx 1.41\\,\\text{A}$، أي $T \\approx 30\\,\\text{mN·m}$: $\\eta = 73.7\\,\\%$ عند $3935\\,\\text{min}^{-1}$ مقابل $12.5\\,\\text{W}$ نافعة فقط.',
          en: '$I = \\sqrt{0.2 \\times 10} \\approx 1.41\\,\\text{A}$, i.e. $T \\approx 30\\,\\text{mN·m}$: $\\eta = 73.7\\,\\%$ at $3935\\,\\text{min}^{-1}$, for only $12.5\\,\\text{W}$ of output.',
        },
        howItWorks: {
          fr: '- Les pertes Joule ($R I^2$) croissent avec la charge, les pertes mécaniques ($T_0 \\Omega$) sont presque fixes.\n- Le rendement est maximal quand elles sont **égales** : ici $2{,}4\\,\\text{W}$ contre $2{,}1\\,\\text{W}$.\n- Sur le graphe, le marqueur se trouve au sommet de la courbe $\\eta$.',
          ar: '- يتزايد ضياع جول ($R I^2$) مع الحمل، أما الضياع الميكانيكي ($T_0 \\Omega$) فشبه ثابت.\n- يكون المردود أقصى حين **يتساويان**: هنا $2.4\\,\\text{W}$ مقابل $2.1\\,\\text{W}$.\n- على المنحنى تقع العلامة في قمّة منحنى $\\eta$.',
          en: '- Copper losses ($R I^2$) grow with load, mechanical losses ($T_0 \\Omega$) are nearly fixed.\n- Efficiency peaks when they are **equal**: here $2.4\\,\\text{W}$ versus $2.1\\,\\text{W}$.\n- On the plot, the marker sits at the top of the $\\eta$ curve.',
        },
        components: ['I₀ = 0.2 A', 'I_d = 10 A', 'T ≈ 30 mN·m'],
      },
      {
        id: 'eff-max-power',
        pageRef: 'Ex. 8.3',
        title: { fr: 'Puissance maximale', ar: 'القدرة القصوى', en: 'Maximum Power' },
        summary: {
          fr: 'À $123\\,\\text{mN·m}$ (moitié du couple de démarrage), le moteur donne son maximum, $28{,}8\\,\\text{W}$, mais absorbe $61\\,\\text{W}$ : $\\eta = 47\\,\\%$, et $31\\,\\text{W}$ chauffent le bobinage.',
          ar: 'عند $123\\,\\text{mN·m}$ (نصف عزم الإقلاع) يعطي المحرّك أقصاه $28.8\\,\\text{W}$، لكنه يمتصّ $61\\,\\text{W}$: $\\eta = 47\\,\\%$ و $31\\,\\text{W}$ تسخّن اللفّ.',
          en: 'At $123\\,\\text{mN·m}$ (half the stall torque) the motor gives its maximum, $28.8\\,\\text{W}$, but draws $61\\,\\text{W}$: $\\eta = 47\\,\\%$, and $31\\,\\text{W}$ heat the winding.',
        },
        howItWorks: {
          fr: '- $P_u = T \\cdot \\Omega$ est le produit d’une grandeur qui croît ($T$) et d’une qui décroît ($\\Omega$) : il passe par un maximum au milieu.\n- $I = (U/R + T_0/k)/2 = 5{,}1\\,\\text{A}$, $n = 2246\\,\\text{min}^{-1}$.\n- Les moteurs de perceuse ou de modélisme travaillent brièvement ici ; en continu, ils surchaufferaient.',
          ar: '- $P_u = T \\cdot \\Omega$ جداء مقدار يتزايد ($T$) ومقدار يتناقص ($\\Omega$): فيمرّ بقيمة قصوى في الوسط.\n- $I = (U/R + T_0/k)/2 = 5.1\\,\\text{A}$، $n = 2246\\,\\text{min}^{-1}$.\n- تعمل محرّكات المثاقب والنماذج هنا لفترات قصيرة؛ وبشكل مستمر تسخن أكثر من اللازم.',
          en: '- $P_u = T \\cdot \\Omega$ is the product of a rising quantity ($T$) and a falling one ($\\Omega$): it peaks in the middle.\n- $I = (U/R + T_0/k)/2 = 5.1\\,\\text{A}$, $n = 2246\\,\\text{min}^{-1}$.\n- Drill and model motors work here briefly; continuously they would overheat.',
        },
        components: ['T = 123 mN·m', 'I = 5.1 A', 'P_J = 31 W'],
      },
    ],
    prediction: {
      question: {
        fr: 'Un moteur absorbe $2\\,\\text{kW}$ et fournit $1{,}5\\,\\text{kW}$ sur l’arbre pendant 1 heure. Quelle énergie est transformée en chaleur ?',
        ar: 'يمتصّ محرّك $2\\,\\text{kW}$ ويعطي $1.5\\,\\text{kW}$ على المحور لمدّة ساعة. ما الطاقة المتحوّلة إلى حرارة؟',
        en: 'A motor draws $2\\,\\text{kW}$ and delivers $1.5\\,\\text{kW}$ at the shaft for 1 hour. How much energy turns into heat?',
      },
      options: [
        { fr: '0,5 kWh', ar: '0.5 kWh', en: '0.5 kWh' },
        { fr: '1,5 kWh', ar: '1.5 kWh', en: '1.5 kWh' },
        { fr: '3,5 kWh', ar: '3.5 kWh', en: '3.5 kWh' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : 0,5 kWh.** Pertes $= P_a - P_u = 0{,}5\\,\\text{kW}$, pendant $1\\,\\text{h}$. Le rendement vaut $1{,}5/2 = 75\\,\\%$. Ces $500\\,\\text{W}$ doivent être évacués par le ventilateur du moteur.',
        ar: '**الجواب: 0.5 kWh.** الضياع $= P_a - P_u = 0.5\\,\\text{kW}$ لمدّة $1\\,\\text{h}$. المردود $1.5/2 = 75\\,\\%$. ويجب أن تُطرد هذه $500\\,\\text{W}$ بمروحة المحرّك.',
        en: '**Answer: 0.5 kWh.** Losses $= P_a - P_u = 0.5\\,\\text{kW}$, for $1\\,\\text{h}$. Efficiency is $1.5/2 = 75\\,\\%$. These $500\\,\\text{W}$ must be removed by the motor’s fan.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Montez un petit frein de Prony (ficelle + dynamomètre autour d’une poulie) sur un MCC : en mesurant $F$, $r$, $n$, $U$ et $I$, les élèves tracent eux-mêmes $\\eta(T)$ et retrouvent son maximum à faible charge.',
      ar: '**نصيحة تربوية.** ركّب مكبح بروني صغيراً (خيط + مقياس قوّة حول بكرة) على محرّك تيار مستمر: بقياس $F$ و $r$ و $n$ و $U$ و $I$ يرسم التلاميذ بأنفسهم $\\eta(T)$ ويجدون قيمته القصوى عند الحمل الخفيف.',
      en: '**Teaching tip.** Fit a small Prony brake (string + spring scale around a pulley) on a DC motor: by measuring $F$, $r$, $n$, $U$ and $I$, students plot $\\eta(T)$ themselves and find its peak at light load.',
    },
  },

  // ------------------------------------------------------------------ 9
  {
    id: 9,
    slug: 'motor-drives',
    pageRef: 'Ch. 9 · Commande',
    title: {
      fr: 'Commande et variation de vitesse',
      ar: 'التحكّم وتغيير السرعة',
      en: 'Control and Speed Variation',
    },
    subtitle: {
      fr: 'Pour changer la vitesse, on agit sur ce qui la fixe : la **tension** pour un MCC (hacheur MLI), la **fréquence** pour un moteur alternatif (variateur U/f). L’électronique de puissance le fait presque sans pertes en **découpant** la tension.',
      ar: 'لتغيير السرعة نؤثّر فيما يحدّدها: **الجهد** لمحرّك التيار المستمر (مقطّع PWM)، و**التردّد** للمحرّك المتناوب (مغيّر U/f). وتفعل إلكترونيات القدرة ذلك تقريباً دون ضياع بـ **تقطيع** الجهد.',
      en: 'To change speed, act on what sets it: the **voltage** for a DC motor (PWM chopper), the **frequency** for an AC motor (V/f drive). Power electronics does this almost losslessly by **chopping** the voltage.',
    },
    analogyTitle: { fr: 'Le robinet tout-ou-rien', ar: 'الصنبور كلّ-أو-لا-شيء', en: 'The On-Off Tap' },
    analogyText: {
      fr: 'Plutôt que d’entrouvrir un robinet (ce qui gaspille la pression), on l’ouvre et le ferme **très vite** :\n\n- la roue, lourde, ne voit que le **débit moyen** ;\n- ouvert la moitié du temps = moitié du débit ;\n- si l’on bat trop lentement, la roue sent chaque à-coup.',
      ar: 'بدل فتح الصنبور جزئياً (ما يهدر الضغط)، نفتحه ونغلقه **بسرعة كبيرة**:\n\n- لا ترى العجلة الثقيلة إلا **التدفّق المتوسّط**؛\n- مفتوح نصف الوقت = نصف التدفّق؛\n- وإذا كان الإيقاع بطيئاً جداً تحسّ العجلة بكل رجّة.',
      en: 'Instead of half-opening a tap (which wastes pressure), it is opened and closed **very fast**:\n\n- the heavy wheel only sees the **average flow**;\n- open half the time = half the flow;\n- switch too slowly and the wheel feels every jolt.',
    },
    theory: [
      {
        fr: "### Hacheur série (MLI)\nUn transistor (MOSFET) relie le moteur à $U$ pendant $\\alpha T$, puis l’ouvre. Une **diode de roue libre** assure la continuité du courant dans l’inductance de l’induit pendant l’ouverture.\n$$\\langle u \\rangle = \\alpha \\cdot U \\qquad \\Omega \\approx \\dfrac{\\alpha U - R \\langle i \\rangle}{k}$$\nLe transistor est soit bloqué, soit saturé : il dissipe très peu.\n\n[Exemple : $U = 24\\,\\text{V}$, $\\alpha = 0{,}5$ : $12\\,\\text{V}$ en moyenne, le moteur tourne à peu près à mi-vitesse.]\n\n[À retenir : $\\alpha$ règle la tension moyenne, donc la vitesse, sans pertes.]",
        ar: "### المقطّع التسلسلي (PWM)\nيصل ترانزستور (MOSFET) المحرّكَ بـ $U$ خلال $\\alpha T$ ثم يفتح. ويضمن **دايود العجلة الحرّة** استمرار التيار في محاثة المتحرّض أثناء الفتح.\n$$\\langle u \\rangle = \\alpha \\cdot U \\qquad \\Omega \\approx \\dfrac{\\alpha U - R \\langle i \\rangle}{k}$$\nيكون الترانزستور إمّا محجوباً أو مشبعاً: فيبدّد قليلاً جداً.\n\n[مثال : $U = 24\\,\\text{V}$ و$\\alpha = 0{,}5$: $12\\,\\text{V}$ في المتوسط، فيدور المحرّك بنحو نصف السرعة.]\n\n[للتذكّر : $\\alpha$ تضبط الجهد المتوسّط، إذن السرعة، دون ضياع.]",
        en: "### Series chopper (PWM)\nA transistor (MOSFET) connects the motor to $U$ for $\\alpha T$, then opens. A **freewheel diode** keeps the current flowing in the armature inductance while it is open.\n$$\\langle u \\rangle = \\alpha \\cdot U \\qquad \\Omega \\approx \\dfrac{\\alpha U - R \\langle i \\rangle}{k}$$\nThe transistor is either off or saturated: it dissipates very little.\n\n[Example : $U = 24\\,\\text{V}$, $\\alpha = 0.5$: $12\\,\\text{V}$ on average, the motor runs at roughly half speed.]\n\n[Key point : $\\alpha$ sets the average voltage, hence the speed, without losses.]",
      },
      {
        fr: "### Ondulation et fréquence de découpage\nL’inductance $L$ lisse le courant ; l’ondulation vaut environ\n$$\\Delta I \\approx \\dfrac{U \\cdot \\alpha (1 - \\alpha)}{L \\cdot f}$$\nmaximale à $\\alpha = 0{,}5$. Au-dessus de $\\approx 20\\,\\text{kHz}$, le découpage devient inaudible. Trop lent, le courant s’annule à chaque période (**conduction discontinue**) : la vitesse n’est plus proportionnelle à $\\alpha$.\n\n[Exemple : $U = 24\\,\\text{V}$, $\\alpha = 0{,}5$, $L = 1\\,\\text{mH}$, $f = 20\\,\\text{kHz}$ : $\\Delta I \\approx 0{,}3\\,\\text{A}$.]\n\n[À retenir : plus $L$ et $f$ sont grands, plus le courant est lisse.]",
        ar: "### التموّج وتردّد التقطيع\nتنعّم المحاثة $L$ التيار؛ ويساوي التموّج تقريباً\n$$\\Delta I \\approx \\dfrac{U \\cdot \\alpha (1 - \\alpha)}{L \\cdot f}$$\nويكون أقصى عند $\\alpha = 0.5$. وفوق $\\approx 20\\,\\text{kHz}$ يصبح التقطيع غير مسموع. وإذا كان بطيئاً جداً ينعدم التيار في كل دور (**توصيل متقطّع**): فلا تعود السرعة متناسبة مع $\\alpha$.\n\n[مثال : $U = 24\\,\\text{V}$ و$\\alpha = 0{,}5$ و$L = 1\\,\\text{mH}$ و$f = 20\\,\\text{kHz}$: $\\Delta I \\approx 0{,}3\\,\\text{A}$.]\n\n[للتذكّر : كلما كبرت $L$ و$f$ كان التيار أنعم.]",
        en: "### Ripple and switching frequency\nThe inductance $L$ smooths the current; the ripple is about\n$$\\Delta I \\approx \\dfrac{U \\cdot \\alpha (1 - \\alpha)}{L \\cdot f}$$\nmaximum at $\\alpha = 0.5$. Above $\\approx 20\\,\\text{kHz}$ switching becomes inaudible. Too slow, and the current drops to zero every period (**discontinuous conduction**): speed is no longer proportional to $\\alpha$.\n\n[Example : $U = 24\\,\\text{V}$, $\\alpha = 0.5$, $L = 1\\,\\text{mH}$, $f = 20\\,\\text{kHz}$: $\\Delta I \\approx 0.3\\,\\text{A}$.]\n\n[Key point : the larger $L$ and $f$, the smoother the current.]",
      },
      {
        fr: "### Sens de rotation et freinage\nUn **pont en H** (4 transistors) inverse la polarité : marche avant, arrière, et freinage (en court-circuitant l’induit ou en renvoyant l’énergie à la batterie). C’est le principe des drivers L298, DRV8871, etc.\n\n[Exemple : fermer en même temps les deux transistors d’un même bras relie le $+$ au $-$ : c’est le court-circuit (shoot-through) que les drivers évitent par un temps mort.]\n\n[À retenir : pont en H : diagonales pour tourner, jamais les deux transistors d’un bras ensemble.]",
        ar: "### اتجاه الدوران والكبح\n**جسر H** (4 ترانزستورات) يعكس القطبية: إلى الأمام، إلى الخلف، والكبح (بقصر المتحرّض أو بإعادة الطاقة إلى البطارية). وهو مبدأ المشغّلات L298 و DRV8871 وغيرها.\n\n[مثال : غلق ترانزستوري الذراع نفسه معاً يصل $+$ بـ $-$: هذا هو القصر الذي تتجنّبه المشغّلات بزمن ميت.]\n\n[للتذكّر : جسر H: الأقطار للدوران، ولا ترانزستورَي الذراع نفسه معاً أبداً.]",
        en: "### Direction and braking\nAn **H-bridge** (4 transistors) reverses the polarity: forward, reverse and braking (by shorting the armature or returning energy to the battery). This is how L298, DRV8871 and similar drivers work.\n\n[Example : switching on both transistors of the same leg joins $+$ to $-$: that is the shoot-through short that drivers avoid with a dead time.]\n\n[Key point : H-bridge: diagonals to turn, never both transistors of a leg together.]",
      },
      {
        fr: "### Variateur de fréquence (U/f)\nUn redresseur, un bus continu et un onduleur MLI triphasé fabriquent une tension de fréquence $f$ réglable. Pour garder le flux constant, on varie $V$ **proportionnellement** à $f$ ($230\\,\\text{V}$ à $50\\,\\text{Hz}$, $115\\,\\text{V}$ à $25\\,\\text{Hz}$). Au-dessus de $50\\,\\text{Hz}$, $V$ plafonne : c’est le **défluxage**.\n\n[Note pédagogique : à basse fréquence la chute dans $R_1$ réduit le couple maximal ; les variateurs ajoutent un « boost » de tension pour compenser.]\n\n[Exemple : à $40\\,\\text{Hz}$, le variateur applique $230 \\times 40/50 = 184\\,\\text{V}$ pour garder le même flux.]\n\n[À retenir : $V/f$ constant = flux constant = couple disponible à toute vitesse.]",
        ar: "### مغيّر التردّد (U/f)\nمقوّم وناقل مستمر وعاكس PWM ثلاثي تصنع جهداً بتردّد $f$ قابل للضبط. وللحفاظ على التدفّق ثابتاً نغيّر $V$ **بالتناسب** مع $f$ ($230\\,\\text{V}$ عند $50\\,\\text{Hz}$ و $115\\,\\text{V}$ عند $25\\,\\text{Hz}$). وفوق $50\\,\\text{Hz}$ يُحدّ $V$: إنه **إضعاف الحقل**.\n\n[ملاحظة تربوية : في التردّدات المنخفضة يقلّل الهبوط في $R_1$ العزم الأقصى؛ وتضيف المغيّرات « دفعة » جهد للتعويض.]\n\n[مثال : عند $40\\,\\text{Hz}$ يطبّق المغيّر $230 \\times 40/50 = 184\\,\\text{V}$ للحفاظ على التدفّق نفسه.]\n\n[للتذكّر : $V/f$ ثابت = تدفّق ثابت = عزم متاح بكل سرعة.]",
        en: "### Frequency drive (V/f)\nA rectifier, a DC bus and a three-phase PWM inverter produce a voltage of adjustable frequency $f$. To keep the flux constant, $V$ is varied **in proportion** to $f$ ($230\\,\\text{V}$ at $50\\,\\text{Hz}$, $115\\,\\text{V}$ at $25\\,\\text{Hz}$). Above $50\\,\\text{Hz}$, $V$ is capped: this is **field weakening**.\n\n[Teaching note: at low frequency the drop across $R_1$ reduces the breakdown torque; drives add a voltage “boost” to compensate.]\n\n[Example : at $40\\,\\text{Hz}$ the drive applies $230 \\times 40/50 = 184\\,\\text{V}$ to keep the same flux.]\n\n[Key point : constant $V/f$ = constant flux = torque available at every speed.]",
      },
    ],
    formula: '$\\langle u \\rangle = \\alpha U \\quad \\cdot \\quad \\Delta I \\approx \\dfrac{U \\alpha (1-\\alpha)}{L f} \\quad \\cdot \\quad \\dfrac{V}{f} = \\text{cste}$',
    formulaVars: [
      { symbol: '$\\alpha$', meaning: { fr: 'Rapport cyclique', ar: 'النسبة الدورية', en: 'Duty cycle' }, unit: '—' },
      { symbol: '$f$', meaning: { fr: 'Fréquence de découpage ou du variateur', ar: 'تردّد التقطيع أو المغيّر', en: 'Switching or drive frequency' }, unit: '$\\text{Hz}$' },
      { symbol: '$L$', meaning: { fr: 'Inductance de l’induit', ar: 'محاثة المتحرّض', en: 'Armature inductance' }, unit: '$\\text{H}$' },
    ],
    examples: [
      {
        id: 'pwm-20k',
        pageRef: 'Ex. 9.1',
        title: { fr: 'Hacheur 20 kHz, α = 50 %', ar: 'مقطّع 20 kHz، α = 50 %', en: '20 kHz Chopper, α = 50 %' },
        summary: {
          fr: 'Le MCC de 12 V reçoit en moyenne $6\\,\\text{V}$ et tourne à $1283\\,\\text{min}^{-1}$. Le courant ($2{,}2\\,\\text{A}$ en moyenne) n’ondule que de $150\\,\\text{mA}$.',
          ar: 'يتلقّى محرّك 12 V في المتوسّط $6\\,\\text{V}$ ويدور بـ $1283\\,\\text{min}^{-1}$. ولا يتموّج التيار ($2.2\\,\\text{A}$ في المتوسّط) إلا بـ $150\\,\\text{mA}$.',
          en: 'The 12 V motor receives $6\\,\\text{V}$ on average and turns at $1283\\,\\text{min}^{-1}$. The current ($2.2\\,\\text{A}$ average) ripples by only $150\\,\\text{mA}$.',
        },
        howItWorks: {
          fr: '1. $\\langle u \\rangle = 0{,}5 \\times 12 = 6\\,\\text{V}$.\n2. La charge impose $\\langle i \\rangle = 2{,}2\\,\\text{A}$ (comme au chapitre 3).\n3. $\\Omega = (6 - 1{,}2 \\times 2{,}2)/0{,}025 = 134\\,\\text{rad/s}$, soit $1283\\,\\text{min}^{-1}$.\n4. $\\Delta I \\approx 12 \\times 0{,}25 / (10^{-3} \\times 20\\,000) = 150\\,\\text{mA}$ : le courant est quasi continu.',
          ar: '1. $\\langle u \\rangle = 0.5 \\times 12 = 6\\,\\text{V}$.\n2. يفرض الحمل $\\langle i \\rangle = 2.2\\,\\text{A}$ (كما في الفصل 3).\n3. $\\Omega = (6 - 1.2 \\times 2.2)/0.025 = 134\\,\\text{rad/s}$، أي $1283\\,\\text{min}^{-1}$.\n4. $\\Delta I \\approx 12 \\times 0.25 / (10^{-3} \\times 20\\,000) = 150\\,\\text{mA}$: التيار شبه مستمر.',
          en: '1. $\\langle u \\rangle = 0.5 \\times 12 = 6\\,\\text{V}$.\n2. The load sets $\\langle i \\rangle = 2.2\\,\\text{A}$ (as in chapter 3).\n3. $\\Omega = (6 - 1.2 \\times 2.2)/0.025 = 134\\,\\text{rad/s}$, i.e. $1283\\,\\text{min}^{-1}$.\n4. $\\Delta I \\approx 12 \\times 0.25 / (10^{-3} \\times 20\\,000) = 150\\,\\text{mA}$: the current is nearly smooth.',
        },
        components: ['U = 12 V', 'α = 50 %', 'f = 20 kHz', 'L = 1 mH'],
      },
      {
        id: 'pwm-slow',
        pageRef: 'Ex. 9.2',
        title: { fr: 'Découpage trop lent (500 Hz)', ar: 'تقطيع بطيء جداً (500 Hz)', en: 'Switching Too Slow (500 Hz)' },
        summary: {
          fr: 'À $500\\,\\text{Hz}$ et faible charge ($20\\,\\text{mN·m}$), le courant s’annule à chaque période : la tension moyenne monte à $8{,}6\\,\\text{V}$ au lieu de $6\\,\\text{V}$ et le moteur tourne à $2812\\,\\text{min}^{-1}$ au lieu des $\\approx 1830$ prévus par $\\alpha U$.',
          ar: 'عند $500\\,\\text{Hz}$ وحمل خفيف ($20\\,\\text{mN·m}$) ينعدم التيار في كل دور: يرتفع الجهد المتوسّط إلى $8.6\\,\\text{V}$ بدل $6\\,\\text{V}$ ويدور المحرّك بـ $2812\\,\\text{min}^{-1}$ بدل $\\approx 1830$ المتوقّعة من $\\alpha U$.',
          en: 'At $500\\,\\text{Hz}$ and light load ($20\\,\\text{mN·m}$), the current drops to zero every period: the average voltage rises to $8.6\\,\\text{V}$ instead of $6\\,\\text{V}$ and the motor turns at $2812\\,\\text{min}^{-1}$ instead of the $\\approx 1830$ predicted by $\\alpha U$.',
        },
        howItWorks: {
          fr: '- Quand le courant s’annule, la diode se bloque et la tension aux bornes du moteur remonte à $E$ (au lieu de $0$).\n- La tension moyenne n’est donc plus $\\alpha U$ : elle dépend de la charge, et la commande devient non linéaire.\n- Le couple pulse à $500\\,\\text{Hz}$ : bruit et vibrations. Remède : augmenter $f$ ou ajouter une self.',
          ar: '- حين ينعدم التيار ينحجب الدايود ويعود الجهد بين طرفي المحرّك إلى $E$ (بدل $0$).\n- فلا يعود الجهد المتوسّط $\\alpha U$: بل يتعلّق بالحمل، ويصبح التحكّم غير خطّي.\n- يتذبذب العزم بـ $500\\,\\text{Hz}$: ضجيج واهتزاز. الحلّ: رفع $f$ أو إضافة وشيعة.',
          en: '- When the current reaches zero, the diode turns off and the motor voltage rises back to $E$ (instead of $0$).\n- The average voltage is therefore no longer $\\alpha U$: it depends on the load, and control becomes non-linear.\n- Torque pulses at $500\\,\\text{Hz}$: noise and vibration. Fix: raise $f$ or add an inductor.',
        },
        components: ['f = 500 Hz', 'T_L = 20 mN·m', 'L = 1 mH'],
      },
      {
        id: 'vfd-25hz',
        pageRef: 'Ex. 9.3',
        title: { fr: 'Variateur U/f à 25 Hz', ar: 'مغيّر U/f عند 25 Hz', en: 'V/f Drive at 25 Hz' },
        summary: {
          fr: 'Le moteur 1,5 kW du chapitre 4 reçoit $115\\,\\text{V}$ à $25\\,\\text{Hz}$ : $n_s = 750\\,\\text{min}^{-1}$ et il tourne à $693\\,\\text{min}^{-1}$ à $10\\,\\text{N·m}$. Le glissement en tr/min reste voisin ($57$ contre $53\\,\\text{min}^{-1}$ à $50\\,\\text{Hz}$).',
          ar: 'يتلقّى محرّك 1.5 kW من الفصل 4 جهد $115\\,\\text{V}$ عند $25\\,\\text{Hz}$: $n_s = 750\\,\\text{min}^{-1}$ ويدور بـ $693\\,\\text{min}^{-1}$ عند $10\\,\\text{N·m}$. ويبقى الانزلاق بـ tr/min متقارباً ($57$ مقابل $53\\,\\text{min}^{-1}$ عند $50\\,\\text{Hz}$).',
          en: 'The 1.5 kW motor of chapter 4 receives $115\\,\\text{V}$ at $25\\,\\text{Hz}$: $n_s = 750\\,\\text{min}^{-1}$ and it runs at $693\\,\\text{min}^{-1}$ at $10\\,\\text{N·m}$. The slip in rpm stays similar ($57$ versus $53\\,\\text{min}^{-1}$ at $50\\,\\text{Hz}$).',
        },
        howItWorks: {
          fr: '- $V/f = 230/50 = 4{,}6\\,\\text{V/Hz}$ : à $25\\,\\text{Hz}$, $V = 115\\,\\text{V}$.\n- La courbe de couple est **translatée** vers les basses vitesses (voir le réseau de courbes).\n- Le couple maximal baisse de $30{,}2$ à $23{,}8\\,\\text{N·m}$ : à basse fréquence, la chute de tension dans $R_1$ pèse davantage.',
          ar: '- $V/f = 230/50 = 4.6\\,\\text{V/Hz}$: عند $25\\,\\text{Hz}$ يكون $V = 115\\,\\text{V}$.\n- يُزاح منحنى العزم **انسحابياً** نحو السرعات المنخفضة (انظر شبكة المنحنيات).\n- ينخفض العزم الأقصى من $30.2$ إلى $23.8\\,\\text{N·m}$: في التردّد المنخفض يزداد ثقل الهبوط في $R_1$.',
          en: '- $V/f = 230/50 = 4.6\\,\\text{V/Hz}$: at $25\\,\\text{Hz}$, $V = 115\\,\\text{V}$.\n- The torque curve is **shifted** towards lower speeds (see the family of curves).\n- Breakdown torque drops from $30.2$ to $23.8\\,\\text{N·m}$: at low frequency the drop across $R_1$ weighs more.',
        },
        components: ['f = 25 Hz', 'V = 115 V', 'T_L = 10 N·m'],
      },
    ],
    prediction: {
      question: {
        fr: 'On double la fréquence de découpage d’un hacheur (même $\\alpha$, même moteur). L’ondulation du courant…',
        ar: 'نضاعف تردّد تقطيع مقطّع (نفس $\\alpha$ ونفس المحرّك). تموّج التيار…',
        en: 'The switching frequency of a chopper is doubled (same $\\alpha$, same motor). The current ripple…',
      },
      options: [
        { fr: 'est divisée par 2', ar: 'ينقسم على 2', en: 'is halved' },
        { fr: 'ne change pas', ar: 'لا يتغيّر', en: 'does not change' },
        { fr: 'double', ar: 'يتضاعف', en: 'doubles' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : divisée par 2.** $\\Delta I \\approx U \\alpha (1-\\alpha) / (L f)$ est inversement proportionnelle à $f$. La vitesse moyenne, elle, ne change pas. Contrepartie : les pertes de commutation du transistor doublent.',
        ar: '**الجواب: ينقسم على 2.** $\\Delta I \\approx U \\alpha (1-\\alpha) / (L f)$ يتناسب عكسياً مع $f$. أما السرعة المتوسّطة فلا تتغيّر. والمقابل: يتضاعف ضياع التبديل في الترانزستور.',
        en: '**Answer: halved.** $\\Delta I \\approx U \\alpha (1-\\alpha) / (L f)$ is inversely proportional to $f$. The average speed does not change. The trade-off: transistor switching losses double.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Avec un Arduino (`analogWrite`, $\\approx 490\\,\\text{Hz}$), un MOSFET logique et une diode 1N5819, faites varier la vitesse d’un petit MCC. À l’oscilloscope, comparez la tension moteur à faible charge (conduction discontinue, paliers à $E$) et à forte charge.',
      ar: '**نصيحة تربوية.** بـ Arduino (`analogWrite`، $\\approx 490\\,\\text{Hz}$) و MOSFET منطقي ودايود 1N5819، غيّر سرعة محرّك صغير. وعلى راسم الإشارة قارن جهد المحرّك في الحمل الخفيف (توصيل متقطّع، هضاب عند $E$) والحمل الثقيل.',
      en: '**Teaching tip.** With an Arduino (`analogWrite`, $\\approx 490\\,\\text{Hz}$), a logic-level MOSFET and a 1N5819 diode, vary the speed of a small DC motor. On the scope, compare the motor voltage at light load (discontinuous conduction, steps at $E$) and heavy load.',
    },
  },

  // ------------------------------------------------------------------ 10
  {
    id: 10,
    slug: 'motor-applications',
    pageRef: 'Ch. 10 · Applications',
    title: {
      fr: 'Applications principales',
      ar: 'التطبيقات الرئيسية',
      en: 'Main Applications',
    },
    subtitle: {
      fr: 'Choisir un moteur, c’est d’abord connaître sa **charge** : couple constant (levage, convoyeur), couple croissant avec la vitesse (ventilateur, pompe) ou positionnement précis (robotique, impression 3D). La puissance, la vitesse et la commande en découlent.',
      ar: 'اختيار محرّك يبدأ بمعرفة **حمله**: عزم ثابت (الرفع، الناقل)، أو عزم يزداد مع السرعة (المروحة، المضخّة)، أو تموضع دقيق (الروبوتات، الطباعة ثلاثية الأبعاد). ومنه تُستنتج القدرة والسرعة والتحكّم.',
      en: 'Choosing a motor starts with knowing its **load**: constant torque (hoisting, conveyors), torque rising with speed (fans, pumps) or precise positioning (robotics, 3D printing). Power, speed and control follow from that.',
    },
    analogyTitle: { fr: 'Le bon outil pour le bon travail', ar: 'الأداة المناسبة للعمل المناسب', en: 'The Right Tool for the Job' },
    analogyText: {
      fr: 'Comme on ne prend pas un camion pour livrer une lettre ni un vélo pour déménager :\n\n- **levage** : beaucoup de force, peu de vitesse → réducteur ;\n- **ventilation** : la puissance chute très vite quand on ralentit → variateur ;\n- **positionnement** : des petits pas comptés → pas à pas ou servomoteur.',
      ar: 'كما لا نأخذ شاحنة لإيصال رسالة ولا درّاجة للانتقال من بيت:\n\n- **الرفع**: قوّة كبيرة وسرعة قليلة ← مخفّض؛\n- **التهوية**: تنخفض القدرة بسرعة كبيرة حين نبطئ ← مغيّر؛\n- **التموضع**: خطوات صغيرة معدودة ← محرّك خطوي أو مؤازر.',
      en: 'Just as you would not use a truck to deliver a letter or a bicycle to move house:\n\n- **hoisting**: lots of force, little speed → gearbox;\n- **ventilation**: power drops very fast as you slow down → drive;\n- **positioning**: small counted steps → stepper or servomotor.',
    },
    theory: [
      {
        fr: "### Les trois profils de charge\n- **Couple constant** ($T$ = cste, $P \\propto n$) : levage, convoyeurs, compresseurs à piston.\n- **Couple quadratique** ($T \\propto n^2$, $P \\propto n^3$) : ventilateurs, pompes centrifuges.\n- **Puissance constante** ($T \\propto 1/n$) : enrouleurs, broches de machines-outils.\n\n[Exemple : ventilateur à mi-vitesse : couple divisé par $4$, puissance par $8$.]\n\n[À retenir : identifiez le profil de charge avant de choisir moteur et variateur.]",
        ar: "### ملامح الحمل الثلاثة\n- **عزم ثابت** ($T$ = ثابت، $P \\propto n$): الرفع، الناقلات، الضواغط المكبسية.\n- **عزم تربيعي** ($T \\propto n^2$، $P \\propto n^3$): المراوح، المضخّات الطاردة.\n- **قدرة ثابتة** ($T \\propto 1/n$): آلات اللفّ، محاور آلات التشغيل.\n\n[مثال : مروحة بنصف السرعة: العزم مقسوم على $4$ والقدرة على $8$.]\n\n[للتذكّر : حدّد نوع الحمل قبل اختيار المحرّك والمغيّر.]",
        en: "### The three load profiles\n- **Constant torque** ($T$ = const, $P \\propto n$): hoists, conveyors, piston compressors.\n- **Quadratic torque** ($T \\propto n^2$, $P \\propto n^3$): fans, centrifugal pumps.\n- **Constant power** ($T \\propto 1/n$): winders, machine-tool spindles.\n\n[Example : a fan at half speed: torque divided by $4$, power by $8$.]\n\n[Key point : identify the load profile before choosing motor and drive.]",
      },
      {
        fr: "### Dimensionner : la chaîne cinématique\nPour un treuil : $P = m g v$ à la charge, divisé par le rendement du réducteur $\\eta$. Le réducteur de rapport $i$ divise la vitesse et multiplie le couple :\n$$n_m = i \\cdot n_{charge} \\qquad T_m = \\dfrac{T_{charge}}{i \\cdot \\eta}$$\nOn choisit ensuite la puissance normalisée immédiatement supérieure ($0{,}75$ ; $1{,}1$ ; $1{,}5$ ; $2{,}2\\,\\text{kW}$…).\n\n[Exemple : treuil, $100\\,\\text{kg}$ à $0{,}5\\,\\text{m/s}$ : $P = 490\\,\\text{W}$ ; avec $\\eta = 0{,}8$, $613\\,\\text{W}$ → moteur de $0{,}75\\,\\text{kW}$.]\n\n[À retenir : puissance de la charge ÷ rendement, puis valeur normalisée supérieure.]",
        ar: "### تحديد الأبعاد: السلسلة الحركية\nلرافعة: $P = m g v$ عند الحمل، مقسومة على مردود المخفّض $\\eta$. يقسم المخفّض ذو النسبة $i$ السرعة ويضاعف العزم:\n$$n_m = i \\cdot n_{charge} \\qquad T_m = \\dfrac{T_{charge}}{i \\cdot \\eta}$$\nثم نختار القدرة القياسية الأعلى مباشرة ($0.75$؛ $1.1$؛ $1.5$؛ $2.2\\,\\text{kW}$…).\n\n[مثال : رافعة، $100\\,\\text{kg}$ بسرعة $0{,}5\\,\\text{m/s}$: $P = 490\\,\\text{W}$؛ ومع $\\eta = 0{,}8$ تصبح $613\\,\\text{W}$ ← محرّك $0{,}75\\,\\text{kW}$.]\n\n[للتذكّر : قدرة الحمل ÷ المردود، ثم القيمة المعيارية الأعلى.]",
        en: "### Sizing: the drive train\nFor a hoist: $P = m g v$ at the load, divided by the gearbox efficiency $\\eta$. A gearbox of ratio $i$ divides the speed and multiplies the torque:\n$$n_m = i \\cdot n_{load} \\qquad T_m = \\dfrac{T_{load}}{i \\cdot \\eta}$$\nThen pick the next standard power up ($0.75$; $1.1$; $1.5$; $2.2\\,\\text{kW}$…).\n\n[Example : a winch, $100\\,\\text{kg}$ at $0.5\\,\\text{m/s}$: $P = 490\\,\\text{W}$; with $\\eta = 0.8$, $613\\,\\text{W}$ → a $0.75\\,\\text{kW}$ motor.]\n\n[Key point : load power ÷ efficiency, then the next standard rating up.]",
      },
      {
        fr: "### Quel moteur pour quoi ?\n- **Industrie, pompes, ventilation** → asynchrone + variateur ;\n- **petits appareils sur batterie** → MCC à balais ;\n- **drones, véhicules électriques, ventilateurs PC** → brushless / synchrone à aimants ;\n- **positionnement sans capteur** → pas à pas ;\n- **vitesse liée au réseau, grosses puissances** → synchrone.\n\n[À retenir : il n’y a pas de meilleur moteur, seulement le bon moteur pour l’usage.]",
        ar: "### أيّ محرّك لأيّ غرض؟\n- **الصناعة، المضخّات، التهوية** ← لاتزامني + مغيّر؛\n- **الأجهزة الصغيرة بالبطارية** ← محرّك تيار مستمر بفرش؛\n- **الطائرات المسيّرة، السيارات الكهربائية، مراوح الحاسوب** ← بدون فرش / تزامني بمغانط؛\n- **التموضع دون مستشعر** ← خطوي؛\n- **سرعة مرتبطة بالشبكة، قدرات كبيرة** ← تزامني.\n\n[للتذكّر : لا يوجد محرّك أفضل، بل المحرّك المناسب للاستعمال.]",
        en: "### Which motor for what?\n- **Industry, pumps, ventilation** → induction + drive;\n- **small battery appliances** → brushed DC;\n- **drones, EVs, PC fans** → brushless / PM synchronous;\n- **sensorless positioning** → stepper;\n- **grid-locked speed, large power** → synchronous.\n\n[Key point : there is no best motor, only the right motor for the job.]",
      },
      {
        fr: "### Économies d’énergie\nLes moteurs électriques consomment de l’ordre de la **moitié** de l’électricité mondiale. Pour une pompe ou un ventilateur, réduire la vitesse de $20\\,\\%$ avec un variateur divise la puissance par environ $2$ ($0{,}8^3 = 0{,}51$), alors qu’un étranglement par vanne ne fait gagner que peu.\n\n[Exemple : pompe de $10\\,\\text{kW}$ ralentie à $80\\,\\%$ : environ $5{,}1\\,\\text{kW}$ ; sur $4000\\,\\text{h/an}$, près de $20\\,000\\,\\text{kWh}$ économisés.]\n\n[À retenir : sur pompes et ventilateurs, un variateur rapporte gros.]",
        ar: "### توفير الطاقة\nتستهلك المحرّكات الكهربائية قرابة **نصف** الكهرباء في العالم. وبالنسبة لمضخّة أو مروحة، خفض السرعة بـ $20\\,\\%$ بمغيّر يقسم القدرة على $2$ تقريباً ($0.8^3 = 0.51$)، بينما لا يوفّر الخنق بصمام إلا قليلاً.\n\n[مثال : مضخّة $10\\,\\text{kW}$ مُبطّأة إلى $80\\,\\%$: نحو $5{,}1\\,\\text{kW}$؛ وعلى $4000$ ساعة سنوياً يُوفَّر قرابة $20\\,000\\,\\text{kWh}$.]\n\n[للتذكّر : على المضخّات والمراوح يوفّر المغيّر كثيراً.]",
        en: "### Saving energy\nElectric motors use roughly **half** of the world’s electricity. For a pump or fan, cutting the speed by $20\\,\\%$ with a drive roughly halves the power ($0.8^3 = 0.51$), whereas throttling with a valve saves little.\n\n[Example : a $10\\,\\text{kW}$ pump slowed to $80\\,\\%$: about $5.1\\,\\text{kW}$; over $4000\\,\\text{h/yr}$, nearly $20\\,000\\,\\text{kWh}$ saved.]\n\n[Key point : on pumps and fans, a variable-speed drive pays off big.]",
      },
    ],
    formula: '$P = m g v / \\eta \\quad \\cdot \\quad T_m = \\dfrac{T_{ch}}{i \\cdot \\eta} \\quad \\cdot \\quad P_{ventilateur} \\propto n^3$',
    formulaVars: [
      { symbol: '$i$', meaning: { fr: 'Rapport de réduction', ar: 'نسبة التخفيض', en: 'Gear ratio' }, unit: '—' },
      { symbol: '$\\eta$', meaning: { fr: 'Rendement de la transmission', ar: 'مردود النقل', en: 'Transmission efficiency' }, unit: '—' },
      { symbol: '$v$', meaning: { fr: 'Vitesse de la charge', ar: 'سرعة الحمل', en: 'Load speed' }, unit: '$\\text{m/s}$' },
    ],
    examples: [
      {
        id: 'app-fan',
        pageRef: 'Ex. 10.1',
        title: { fr: 'Ventilateur à 35 Hz', ar: 'مروحة عند 35 Hz', en: 'Fan at 35 Hz' },
        summary: {
          fr: 'Le moteur 1,5 kW entraîne un ventilateur ($T \\propto n^2$). À $35\\,\\text{Hz}$ il tourne à $1024\\,\\text{min}^{-1}$ et n’absorbe que $650\\,\\text{W}$, soit $37\\,\\%$ des $1{,}76\\,\\text{kW}$ consommés à $50\\,\\text{Hz}$.',
          ar: 'يدير محرّك 1.5 kW مروحة ($T \\propto n^2$). عند $35\\,\\text{Hz}$ يدور بـ $1024\\,\\text{min}^{-1}$ ولا يمتصّ إلا $650\\,\\text{W}$، أي $37\\,\\%$ من $1.76\\,\\text{kW}$ المستهلكة عند $50\\,\\text{Hz}$.',
          en: 'The 1.5 kW motor drives a fan ($T \\propto n^2$). At $35\\,\\text{Hz}$ it turns at $1024\\,\\text{min}^{-1}$ and draws only $650\\,\\text{W}$, i.e. $37\\,\\%$ of the $1.76\\,\\text{kW}$ used at $50\\,\\text{Hz}$.',
        },
        howItWorks: {
          fr: '- Vitesse : $1024/1447 \\approx 0{,}71$ de la vitesse à $50\\,\\text{Hz}$.\n- Couple : $10 \\times (1024/1450)^2 \\approx 5\\,\\text{N·m}$.\n- Puissance utile $\\propto n^3$ : $0{,}71^3 \\approx 0{,}35$ ; la puissance absorbée suit ($37\\,\\%$, un peu plus à cause des pertes fixes).\n\nBalayez $f$ de $10$ à $50\\,\\text{Hz}$ pour voir la courbe en $f^3$.',
          ar: '- السرعة: $1024/1447 \\approx 0.71$ من السرعة عند $50\\,\\text{Hz}$.\n- العزم: $10 \\times (1024/1450)^2 \\approx 5\\,\\text{N·m}$.\n- القدرة النافعة $\\propto n^3$: $0.71^3 \\approx 0.35$؛ وتتبعها القدرة الممتصّة ($37\\,\\%$، أكثر قليلاً بسبب الضياع الثابت).\n\nمرّر $f$ من $10$ إلى $50\\,\\text{Hz}$ لترى المنحنى بـ $f^3$.',
          en: '- Speed: $1024/1447 \\approx 0.71$ of the speed at $50\\,\\text{Hz}$.\n- Torque: $10 \\times (1024/1450)^2 \\approx 5\\,\\text{N·m}$.\n- Output power $\\propto n^3$: $0.71^3 \\approx 0.35$; input power follows ($37\\,\\%$, a bit more because of fixed losses).\n\nSweep $f$ from $10$ to $50\\,\\text{Hz}$ to see the $f^3$ curve.',
        },
        components: ['1.5 kW 4-pole', 'T = 10 N·m @ 1450 min⁻¹', 'f = 35 Hz'],
      },
      {
        id: 'app-hoist',
        pageRef: 'Ex. 10.2',
        title: { fr: 'Treuil de 200 kg', ar: 'رافعة 200 kg', en: '200 kg Hoist' },
        summary: {
          fr: 'Lever $200\\,\\text{kg}$ à $0{,}5\\,\\text{m/s}$ : $981\\,\\text{W}$ utiles, $1{,}15\\,\\text{kW}$ au moteur. Avec un tambour de $10\\,\\text{cm}$ et un réducteur $20{:}1$, le moteur tourne à $955\\,\\text{min}^{-1}$ et fournit $11{,}5\\,\\text{N·m}$ → moteur normalisé de $1{,}5\\,\\text{kW}$.',
          ar: 'رفع $200\\,\\text{kg}$ بسرعة $0.5\\,\\text{m/s}$: $981\\,\\text{W}$ نافعة و $1.15\\,\\text{kW}$ عند المحرّك. ومع أسطوانة $10\\,\\text{cm}$ ومخفّض $20{:}1$ يدور المحرّك بـ $955\\,\\text{min}^{-1}$ ويعطي $11.5\\,\\text{N·m}$ ← محرّك قياسي $1.5\\,\\text{kW}$.',
          en: 'Lifting $200\\,\\text{kg}$ at $0.5\\,\\text{m/s}$: $981\\,\\text{W}$ useful, $1.15\\,\\text{kW}$ at the motor. With a $10\\,\\text{cm}$ drum and a $20{:}1$ gearbox, the motor turns at $955\\,\\text{min}^{-1}$ and delivers $11.5\\,\\text{N·m}$ → a standard $1.5\\,\\text{kW}$ motor.',
        },
        howItWorks: {
          fr: '1. $P = m g v = 200 \\times 9{,}81 \\times 0{,}5 = 981\\,\\text{W}$.\n2. $P_m = 981 / 0{,}85 = 1{,}15\\,\\text{kW}$.\n3. Tambour : $\\Omega = v/r = 5\\,\\text{rad/s}$ ; moteur : $\\times 20 = 100\\,\\text{rad/s} = 955\\,\\text{min}^{-1}$.\n4. $T_m = m g r / (i \\eta) = 1962 \\times 0{,}1 / 17 = 11{,}5\\,\\text{N·m}$.\n\nAvec $955\\,\\text{min}^{-1}$, un moteur 6 pôles ($n_s = 1000\\,\\text{min}^{-1}$) conviendrait directement.',
          ar: '1. $P = m g v = 200 \\times 9.81 \\times 0.5 = 981\\,\\text{W}$.\n2. $P_m = 981 / 0.85 = 1.15\\,\\text{kW}$.\n3. الأسطوانة: $\\Omega = v/r = 5\\,\\text{rad/s}$؛ المحرّك: $\\times 20 = 100\\,\\text{rad/s} = 955\\,\\text{min}^{-1}$.\n4. $T_m = m g r / (i \\eta) = 1962 \\times 0.1 / 17 = 11.5\\,\\text{N·m}$.\n\nمع $955\\,\\text{min}^{-1}$ يناسب مباشرةً محرّك بستة أقطاب ($n_s = 1000\\,\\text{min}^{-1}$).',
          en: '1. $P = m g v = 200 \\times 9.81 \\times 0.5 = 981\\,\\text{W}$.\n2. $P_m = 981 / 0.85 = 1.15\\,\\text{kW}$.\n3. Drum: $\\Omega = v/r = 5\\,\\text{rad/s}$; motor: $\\times 20 = 100\\,\\text{rad/s} = 955\\,\\text{min}^{-1}$.\n4. $T_m = m g r / (i \\eta) = 1962 \\times 0.1 / 17 = 11.5\\,\\text{N·m}$.\n\nAt $955\\,\\text{min}^{-1}$, a 6-pole motor ($n_s = 1000\\,\\text{min}^{-1}$) would fit directly.',
        },
        components: ['m = 200 kg', 'v = 0.5 m/s', 'r = 10 cm', 'i = 20', 'η = 85 %'],
      },
      {
        id: 'app-printer',
        pageRef: 'Ex. 10.3',
        title: { fr: 'Axe d’imprimante 3D', ar: 'محور طابعة ثلاثية الأبعاد', en: '3D Printer Axis' },
        summary: {
          fr: 'NEMA 17 en $1/16$ à $8\\,\\text{kHz}$ : $150\\,\\text{min}^{-1}$ et $445\\,\\text{mN·m}$ disponibles pour $150\\,\\text{mN·m}$ de charge. Sur une vis de $8\\,\\text{mm}$ par tour, chaque micro-pas déplace l’axe de $2{,}5\\,\\mu\\text{m}$.',
          ar: 'NEMA 17 بـ $1/16$ عند $8\\,\\text{kHz}$: $150\\,\\text{min}^{-1}$ و $445\\,\\text{mN·m}$ متاحة مقابل حمل $150\\,\\text{mN·m}$. وعلى لولب بخطوة $8\\,\\text{mm}$ لكل دورة تحرّك كل خطوة دقيقة المحور بـ $2.5\\,\\mu\\text{m}$.',
          en: 'NEMA 17 at $1/16$ and $8\\,\\text{kHz}$: $150\\,\\text{min}^{-1}$ with $445\\,\\text{mN·m}$ available for a $150\\,\\text{mN·m}$ load. On an $8\\,\\text{mm}$-lead screw, each microstep moves the axis by $2.5\\,\\mu\\text{m}$.',
        },
        howItWorks: {
          fr: '- $n = 60 \\times 8000 / 3200 = 150\\,\\text{min}^{-1}$, soit $150 \\times 8 = 1200\\,\\text{mm/min} = 20\\,\\text{mm/s}$.\n- Résolution : $8\\,\\text{mm} / 3200 = 2{,}5\\,\\mu\\text{m}$ par micro-pas.\n- La marge de couple ($445$ contre $150\\,\\text{mN·m}$, $\\approx \\times 3$) évite les pertes de pas dans les accélérations.\n\nUtilisez l’outil « Pas à pas sur vis » pour d’autres réglages.',
          ar: '- $n = 60 \\times 8000 / 3200 = 150\\,\\text{min}^{-1}$، أي $150 \\times 8 = 1200\\,\\text{mm/min} = 20\\,\\text{mm/s}$.\n- الدقّة: $8\\,\\text{mm} / 3200 = 2.5\\,\\mu\\text{m}$ لكل خطوة دقيقة.\n- هامش العزم ($445$ مقابل $150\\,\\text{mN·m}$، $\\approx \\times 3$) يجنّب ضياع الخطوات في التسارعات.\n\nاستعمل أداة « محرّك خطوي على لولب » لضبوط أخرى.',
          en: '- $n = 60 \\times 8000 / 3200 = 150\\,\\text{min}^{-1}$, i.e. $150 \\times 8 = 1200\\,\\text{mm/min} = 20\\,\\text{mm/s}$.\n- Resolution: $8\\,\\text{mm} / 3200 = 2.5\\,\\mu\\text{m}$ per microstep.\n- The torque margin ($445$ versus $150\\,\\text{mN·m}$, $\\approx \\times 3$) avoids missed steps during accelerations.\n\nUse the “Stepper on a lead screw” tool for other settings.',
        },
        components: ['NEMA 17', 'μ = 16', 'f = 8 kHz', 'lead = 8 mm'],
      },
    ],
    prediction: {
      question: {
        fr: 'Une pompe centrifuge passe de $100\\,\\%$ à $80\\,\\%$ de sa vitesse grâce à un variateur. Sa puissance devient environ…',
        ar: 'تنتقل مضخّة طاردة من $100\\,\\%$ إلى $80\\,\\%$ من سرعتها بفضل مغيّر. تصبح قدرتها تقريباً…',
        en: 'A centrifugal pump goes from $100\\,\\%$ to $80\\,\\%$ of its speed with a drive. Its power becomes about…',
      },
      options: [
        { fr: '80 %', ar: '80 %', en: '80 %' },
        { fr: '64 %', ar: '64 %', en: '64 %' },
        { fr: '51 %', ar: '51 %', en: '51 %' },
      ],
      correctIndex: 2,
      explanation: {
        fr: '**Réponse : ≈ 51 %.** $P \\propto n^3$ et $0{,}8^3 = 0{,}512$. Le couple, lui, tombe à $0{,}8^2 = 64\\,\\%$. C’est pourquoi les variateurs sur pompes et ventilateurs sont rentabilisés en quelques mois.',
        ar: '**الجواب: ≈ 51 %.** $P \\propto n^3$ و $0.8^3 = 0.512$. أما العزم فينزل إلى $0.8^2 = 64\\,\\%$. لذلك تسترجع المغيّرات على المضخّات والمراوح ثمنها في بضعة أشهر.',
        en: '**Answer: ≈ 51 %.** $P \\propto n^3$ and $0.8^3 = 0.512$. Torque drops to $0.8^2 = 64\\,\\%$. That is why drives on pumps and fans pay for themselves within months.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Proposez un mini-projet : chaque groupe reçoit une application (portail, tapis roulant, ventilateur, table traçante) et doit justifier le type de moteur, la puissance, le réducteur et la commande à partir du profil de charge.',
      ar: '**نصيحة تربوية.** اقترح مشروعاً صغيراً: يتلقّى كل فريق تطبيقاً (بوّابة، بساط متحرّك، مروحة، راسمة) ويجب أن يبرّر نوع المحرّك والقدرة والمخفّض والتحكّم انطلاقاً من ملمح الحمل.',
      en: '**Teaching tip.** Run a mini-project: each group gets an application (gate, treadmill, fan, plotter) and must justify the motor type, power, gearbox and control from the load profile.',
    },
  },
  // ------------------------------------------------------------------ 11
  {
    id: 11,
    slug: "motor-power-stages",
    pageRef: "Ch. 11 · Étages de puissance",
    title: {
      fr: "Étages de puissance : low side, high side, demi-pont, pont en H",
      ar: "مراحل القدرة: low side وhigh side ونصف جسر وجسر H",
      en: "Power Stages: Low Side, High Side, Half Bridge, H-Bridge",
    },
    subtitle: {
      fr: "Le hacheur du chapitre 9 utilisait un seul transistor. Selon **où** on place les interrupteurs, on obtient quatre étages qui diffèrent par la commande de grille, les pertes, le **freinage** et le **sens de rotation**.",
      ar: "استعمل مقطّع الفصل 9 ترانزستوراً واحداً. وحسب **موضع** المفاتيح نحصل على أربع مراحل تختلف في قيادة البوابة والضياع و**الكبح** و**اتجاه الدوران**.",
      en: "The chapter 9 chopper used a single transistor. Depending on **where** the switches go, you get four stages that differ in gate drive, losses, **braking** and **direction of rotation**.",
    },
    analogyTitle: {
      fr: "Les vannes d’une roue à aubes",
      ar: "صمّامات العجلة المائية",
      en: "The valves of a water wheel",
    },
    analogyText: {
      fr: "La roue (moteur) est entre un réservoir haut ($+U$) et le sol (masse) :\n\n- **une vanne en bas** ou **en haut** : la roue tourne dans un seul sens ;\n- **deux vannes** en totem : on peut aussi bloquer la roue en refermant le circuit sur elle-même (frein) ;\n- **quatre vannes** en croix : l’eau traverse la roue dans un sens ou dans l’autre.",
      ar: "العجلة (المحرّك) بين خزّان علوي ($+U$) والأرض (الأرضي):\n\n- **صمّام في الأسفل** أو **في الأعلى**: تدور العجلة في اتجاه واحد؛\n- **صمّامان** في عمود: يمكن أيضاً إيقاف العجلة بغلق الدارة عليها (كبح)؛\n- **أربعة صمّامات** متقاطعة: يعبر الماء العجلة في هذا الاتجاه أو ذاك.",
      en: "The wheel (motor) sits between a high tank ($+U$) and the floor (ground):\n\n- **one valve at the bottom** or **at the top**: the wheel turns one way only;\n- **two valves** stacked: you can also lock the wheel by closing the loop on itself (brake);\n- **four valves** in a cross: the water flows through the wheel one way or the other.",
    },
    theory: [
      {
        fr: "### Côté bas (low side)\nImaginez un robinet placé sur le tuyau de **retour** : l’eau arrive toujours en haut, on ouvre ou on ferme en bas.\n\n- Le moteur est relié au $+U$ ; un **MOSFET N** le relie à la masse.\n- Sa source est à $0\\,\\text{V}$ : la tension de commande **est** $V_{GS}$. Un microcontrôleur peut piloter directement un MOSFET « logic level ».\n- À l’ouverture, le courant de la bobine continue dans la **diode de roue libre** montée aux bornes du moteur (cathode vers $+U$).\n- Limites : **un seul sens** de rotation, pas de freinage actif, et les deux bornes du moteur restent à $+U$ à l’arrêt.\n\n[Exemple : MCC de $12\\,\\text{V}$, $2{,}2\\,\\text{A}$, $\\alpha = 50\\,\\%$, $R_{DS(on)} = 20\\,\\text{m}\\Omega$ : le transistor perd $48\\,\\text{mW}$, la diode Schottky $0{,}5 \\times 0{,}45 \\times 2{,}2 \\approx 0{,}5\\,\\text{W}$, dix fois plus.]\n\n[À retenir : côté bas = la commande la plus simple, car la source est à la masse.]",
        ar: "### الجهة السفلى (low side)\nتخيّل صنبوراً على أنبوب **العودة**: يصل الماء دائماً من الأعلى، ونفتح أو نغلق في الأسفل.\n\n- المحرّك موصول بـ $+U$؛ و**ترانزستور MOSFET N** يصله بالأرضي.\n- منبعه عند $0\\,\\text{V}$: جهد الأمر **هو** $V_{GS}$. ويستطيع متحكّم دقيق قيادة MOSFET من نوع « logic level » مباشرة.\n- عند الفتح يستمرّ تيار الوشيعة في **دايود العجلة الحرّة** المركّب على طرفي المحرّك (المهبط نحو $+U$).\n- الحدود: **اتجاه دوران واحد**، لا كبح فعّال، ويبقى طرفا المحرّك عند $+U$ في التوقّف.\n\n[مثال : محرّك $12\\,\\text{V}$ و$2{,}2\\,\\text{A}$ و$\\alpha = 50\\,\\%$ و$R_{DS(on)} = 20\\,\\text{m}\\Omega$: يضيع في الترانزستور $48\\,\\text{mW}$، وفي دايود شوتكي $0{,}5 \\times 0{,}45 \\times 2{,}2 \\approx 0{,}5\\,\\text{W}$، أي عشرة أضعاف.]\n\n[للتذكّر : الجهة السفلى = أبسط قيادة، لأن المنبع على الأرضي.]",
        en: "### Low side\nPicture a tap on the **return** pipe: water always arrives at the top, and you open or close at the bottom.\n\n- The motor is tied to $+U$; an **N-MOSFET** ties it to ground.\n- Its source sits at $0\\,\\text{V}$: the drive voltage **is** $V_{GS}$. A microcontroller can drive a logic-level MOSFET directly.\n- At turn-off, the coil current carries on through the **freewheel diode** across the motor (cathode to $+U$).\n- Limits: **one direction** only, no active braking, and both motor terminals stay at $+U$ when it is off.\n\n[Example : a $12\\,\\text{V}$, $2.2\\,\\text{A}$ DC motor, $\\alpha = 50\\,\\%$, $R_{DS(on)} = 20\\,\\text{m}\\Omega$: the transistor loses $48\\,\\text{mW}$, the Schottky diode $0.5 \\times 0.45 \\times 2.2 \\approx 0.5\\,\\text{W}$, ten times more.]\n\n[Key point : low side = the simplest drive, because the source is at ground.]",
      },
      {
        fr: "### Côté haut (high side)\n- L’interrupteur relie le moteur au $+U$ ; l’autre borne du moteur reste **à la masse**.\n- Avantage : un fil du moteur qui touche le châssis ne le met pas en marche. C’est la règle en automobile.\n- Difficulté : la source d’un MOSFET N **monte jusqu’à** $U$. Pour le garder passant, il faut $V_G \\approx U + 10\\,\\text{V}$, fournie par un condensateur de **bootstrap** (rechargé à chaque période, donc $\\alpha < 100\\,\\%$) ou une **pompe de charge**.\n- Alternative : un **MOSFET P**, passant quand on tire sa grille vers le bas. Plus simple, mais son $R_{DS(on)}$ est 2 à 3 fois plus grand à taille égale.\n\n[Exemple : sous $12\\,\\text{V}$, un MOSFET N côté haut demande $22\\,\\text{V}$ sur sa grille ; un MOSFET P se commande en tirant sa grille à $2\\,\\text{V}$ ($V_{GS} = -10\\,\\text{V}$).]\n\n[À retenir : côté haut = charge à la masse, mais commande de grille « flottante ».]",
        ar: "### الجهة العليا (high side)\n- يصل المفتاح المحرّكَ بـ $+U$؛ ويبقى الطرف الآخر للمحرّك **على الأرضي**.\n- الميزة: سلك محرّك يلمس الهيكل لا يشغّله. وهذه القاعدة في السيارات.\n- الصعوبة: منبع MOSFET N **يرتفع حتى** $U$. ولإبقائه موصلاً يلزم $V_G \\approx U + 10\\,\\text{V}$، يوفّرها مكثّف **bootstrap** (يُعاد شحنه في كل دور، إذن $\\alpha < 100\\,\\%$) أو **مضخّة شحن**.\n- البديل: **MOSFET P** يوصل حين نسحب بوابته نحو الأسفل. أبسط، لكن $R_{DS(on)}$ أكبر بمرّتين إلى ثلاث بالحجم نفسه.\n\n[مثال : تحت $12\\,\\text{V}$ يتطلّب MOSFET N في الجهة العليا $22\\,\\text{V}$ على بوابته؛ ويُقاد MOSFET P بسحب بوابته إلى $2\\,\\text{V}$ ($V_{GS} = -10\\,\\text{V}$).]\n\n[للتذكّر : الجهة العليا = حمل على الأرضي، لكن قيادة بوابة « عائمة ».]",
        en: "### High side\n- The switch ties the motor to $+U$; the other motor terminal stays **grounded**.\n- Advantage: a motor wire touching the chassis does not start it. This is the rule in cars.\n- Difficulty: an N-MOSFET source **rises up to** $U$. To keep it on, the gate needs $V_G \\approx U + 10\\,\\text{V}$, supplied by a **bootstrap** capacitor (recharged every period, so $\\alpha < 100\\,\\%$) or a **charge pump**.\n- Alternative: a **P-MOSFET**, which turns on when its gate is pulled low. Simpler, but its $R_{DS(on)}$ is 2 to 3 times higher for the same size.\n\n[Example : at $12\\,\\text{V}$, a high-side N-MOSFET needs $22\\,\\text{V}$ on its gate; a P-MOSFET is driven by pulling its gate down to $2\\,\\text{V}$ ($V_{GS} = -10\\,\\text{V}$).]\n\n[Key point : high side = grounded load, but a “floating” gate drive.]",
      },
      {
        fr: "### Demi-pont (half bridge)\nDeux MOSFET N empilés (haut et bas), le moteur relié à leur point milieu.\n\n- Commandes **complémentaires** : quand le haut s’ouvre, le bas se ferme et prend la place de la diode. C’est le **redressement synchrone** : la perte passe de $V_F \\cdot I$ à $I^2 \\cdot R_{DS(on)}$.\n- Fermer le bas seul **court-circuite l’induit** : la f.c.é.m. débite dans le moteur, qui freine (2 quadrants : moteur et frein).\n- Entre les deux commandes, un **temps mort** (quelques centaines de ns) évite que les deux transistors conduisent ensemble. Pendant ce temps, la diode interne du MOSFET du bas assure la roue libre.\n\n[Exemple : à $2{,}2\\,\\text{A}$ en roue libre, une diode Schottky dissipe $0{,}45 \\times 2{,}2 \\approx 1\\,\\text{W}$ ; le MOSFET du bas, $2{,}2^2 \\times 0{,}02 \\approx 0{,}1\\,\\text{W}$. Et le moteur s’arrête en $31\\,\\text{ms}$ freiné, contre $48\\,\\text{ms}$ en roue libre.]\n\n[À retenir : demi-pont = rendement et freinage, à condition de respecter le temps mort.]",
        ar: "### نصف الجسر (half bridge)\nترانزستورا MOSFET N فوق بعضهما (علوي وسفلي)، والمحرّك موصول بنقطتهما الوسطى.\n\n- أوامر **متكاملة**: حين ينفتح العلوي يُغلق السفلي ويحلّ محلّ الدايود. هذا هو **التقويم المتزامن**: ينتقل الضياع من $V_F \\cdot I$ إلى $I^2 \\cdot R_{DS(on)}$.\n- إغلاق السفلي وحده **يقصّر المتحرّض**: تصبّ القوة المحرّكة العكسية في المحرّك فيكبح (ربعان: محرّك وكابح).\n- بين الأمرين **زمن ميت** (بضع مئات من ns) يمنع توصيل الترانزستورين معاً. وخلاله يؤمّن الدايود الداخلي للترانزستور السفلي العجلة الحرّة.\n\n[مثال : عند $2{,}2\\,\\text{A}$ في العجلة الحرّة يبدّد دايود شوتكي $0{,}45 \\times 2{,}2 \\approx 1\\,\\text{W}$؛ والترانزستور السفلي $2{,}2^2 \\times 0{,}02 \\approx 0{,}1\\,\\text{W}$. ويتوقّف المحرّك في $31\\,\\text{ms}$ مع الكبح، مقابل $48\\,\\text{ms}$ في الدوران الحرّ.]\n\n[للتذكّر : نصف الجسر = مردود وكبح، بشرط احترام الزمن الميت.]",
        en: "### Half bridge\nTwo stacked N-MOSFETs (top and bottom), with the motor tied to their midpoint.\n\n- **Complementary** commands: when the top one opens, the bottom one closes and takes the diode’s place. This is **synchronous rectification**: the loss drops from $V_F \\cdot I$ to $I^2 \\cdot R_{DS(on)}$.\n- Closing only the bottom one **shorts the armature**: the back-EMF drives current through the motor, which brakes (2 quadrants: motoring and braking).\n- Between the two commands, a **dead time** (a few hundred ns) stops both transistors conducting together. During it, the bottom MOSFET’s body diode handles the freewheeling.\n\n[Example : at $2.2\\,\\text{A}$ freewheeling, a Schottky diode dissipates $0.45 \\times 2.2 \\approx 1\\,\\text{W}$; the bottom MOSFET, $2.2^2 \\times 0.02 \\approx 0.1\\,\\text{W}$. And the motor stops in $31\\,\\text{ms}$ when braked, versus $48\\,\\text{ms}$ coasting.]\n\n[Key point : half bridge = efficiency and braking, provided the dead time is respected.]",
      },
      {
        fr: "### Pont en H (full bridge)\nDeux demi-ponts, le moteur **entre** leurs points milieux : Q1–Q2 en haut, Q3–Q4 en bas.\n\n- **Avant** : Q1 + Q4 fermés, le courant traverse le moteur de gauche à droite ;\n- **arrière** : Q2 + Q3 fermés, le courant est inversé ;\n- **frein** : Q3 + Q4 fermés, l’induit est court-circuité ;\n- **roue libre** : tout ouvert, le moteur ralentit seul.\n\n- C’est le seul étage **4 quadrants** : il tourne et freine dans les deux sens.\n- Le courant traverse toujours **deux** transistors : $2 \\cdot I^2 \\cdot R_{DS(on)}$.\n- Interdit : Q1 + Q3 ou Q2 + Q4 (un même côté) = court-circuit de l’alimentation.\n\n[Exemple : même moteur en marche arrière : $-1248\\,\\text{min}^{-1}$ avec des MOSFET de $20\\,\\text{m}\\Omega$. Un vieux pont bipolaire L298 perd jusqu’à $3{,}2\\,\\text{V}$ à $1\\,\\text{A}$ : un quart de l’alimentation de $12\\,\\text{V}$.]\n\n[À retenir : pont en H = deux sens et freinage ; jamais deux transistors du même côté.]",
        ar: "### جسر H (full bridge)\nنصفا جسر والمحرّك **بين** نقطتيهما الوسطيين: Q1–Q2 في الأعلى وQ3–Q4 في الأسفل.\n\n- **أمامي**: Q1 + Q4 مغلقان، يعبر التيار المحرّك من اليسار إلى اليمين؛\n- **خلفي**: Q2 + Q3 مغلقان، التيار معكوس؛\n- **كبح**: Q3 + Q4 مغلقان، المتحرّض مقصور؛\n- **دوران حرّ**: الكل مفتوح، يتباطأ المحرّك وحده.\n\n- إنها المرحلة الوحيدة ذات **4 أرباع**: تدير وتكبح في الاتجاهين.\n- يعبر التيار دائماً **ترانزستورين**: $2 \\cdot I^2 \\cdot R_{DS(on)}$.\n- ممنوع: Q1 + Q3 أو Q2 + Q4 (الجهة نفسها) = قصر التغذية.\n\n[مثال : المحرّك نفسه في الدوران الخلفي: $-1248\\,\\text{min}^{-1}$ مع ترانزستورات $20\\,\\text{m}\\Omega$. وجسر L298 الثنائي القطب القديم يضيع حتى $3{,}2\\,\\text{V}$ عند $1\\,\\text{A}$: ربع تغذية $12\\,\\text{V}$.]\n\n[للتذكّر : جسر H = اتجاهان وكبح؛ ولا ترانزستورين من الجهة نفسها أبداً.]",
        en: "### H-bridge (full bridge)\nTwo half bridges with the motor **between** their midpoints: Q1–Q2 on top, Q3–Q4 at the bottom.\n\n- **Forward**: Q1 + Q4 on, current flows through the motor left to right;\n- **reverse**: Q2 + Q3 on, the current is reversed;\n- **brake**: Q3 + Q4 on, the armature is shorted;\n- **coast**: everything off, the motor slows by itself.\n\n- It is the only **four-quadrant** stage: it drives and brakes in both directions.\n- The current always flows through **two** transistors: $2 \\cdot I^2 \\cdot R_{DS(on)}$.\n- Forbidden: Q1 + Q3 or Q2 + Q4 (same side) = a short across the supply.\n\n[Example : the same motor in reverse: $-1248\\,\\text{min}^{-1}$ with $20\\,\\text{m}\\Omega$ MOSFETs. An old bipolar L298 bridge loses up to $3.2\\,\\text{V}$ at $1\\,\\text{A}$: a quarter of the $12\\,\\text{V}$ supply.]\n\n[Key point : H-bridge = both directions and braking; never two transistors on the same side.]",
      },
    ],
    formula: "$\\text{LS/HS : } \\langle u \\rangle = \\alpha (U - I R_{DS}) - (1-\\alpha) V_F \\quad \\cdot \\quad \\text{½H / H : } \\langle u \\rangle \\approx \\alpha U - n \\, I R_{DS}$",
    formulaVars: [
      {
        symbol: "$\\alpha$",
        meaning: {
          fr: "Rapport cyclique",
          ar: "النسبة الدورية",
          en: "Duty cycle",
        },
        unit: "—",
      },
      {
        symbol: "$R_{DS}$",
        meaning: {
          fr: "Résistance du MOSFET passant",
          ar: "مقاومة MOSFET الموصل",
          en: "On-state MOSFET resistance",
        },
        unit: "$\\Omega$",
      },
      {
        symbol: "$V_F$",
        meaning: {
          fr: "Chute de la diode de roue libre",
          ar: "هبوط دايود العجلة الحرّة",
          en: "Freewheel diode drop",
        },
        unit: "$\\text{V}$",
      },
      {
        symbol: "$n$",
        meaning: {
          fr: "Transistors en série (1 demi-pont, 2 pont en H)",
          ar: "الترانزستورات على التوالي (1 نصف جسر، 2 جسر H)",
          en: "Transistors in series (1 half bridge, 2 H-bridge)",
        },
        unit: "—",
      },
    ],
    examples: [
      {
        id: "stage-low",
        pageRef: "Ex. 11.1",
        title: {
          fr: "Côté bas + diode Schottky",
          ar: "الجهة السفلى + دايود شوتكي",
          en: "Low Side + Schottky Diode",
        },
        summary: {
          fr: "Le MCC de $12\\,\\text{V}$ ($2{,}2\\,\\text{A}$) piloté à $\\alpha = 50\\,\\%$ par un IRLZ44N côté bas reçoit $5{,}75\\,\\text{V}$ et tourne à $1189\\,\\text{min}^{-1}$. L’étage perd $570\\,\\text{mW}$, dont $495\\,\\text{mW}$ dans la diode.",
          ar: "محرّك $12\\,\\text{V}$ ($2{,}2\\,\\text{A}$) يقوده IRLZ44N في الجهة السفلى عند $\\alpha = 50\\,\\%$ يتلقّى $5{,}75\\,\\text{V}$ ويدور بـ $1189\\,\\text{min}^{-1}$. وتضيع المرحلة $570\\,\\text{mW}$، منها $495\\,\\text{mW}$ في الدايود.",
          en: "The $12\\,\\text{V}$ DC motor ($2.2\\,\\text{A}$) driven at $\\alpha = 50\\,\\%$ by a low-side IRLZ44N receives $5.75\\,\\text{V}$ and turns at $1189\\,\\text{min}^{-1}$. The stage loses $570\\,\\text{mW}$, $495\\,\\text{mW}$ of it in the diode.",
        },
        howItWorks: {
          fr: "1. $\\langle u \\rangle = 0{,}5 \\times (12 - 2{,}2 \\times 0{,}02) - 0{,}5 \\times 0{,}45 = 5{,}75\\,\\text{V}$.\n2. $\\Omega = (5{,}75 - 1{,}2 \\times 2{,}2)/0{,}025 = 124{,}5\\,\\text{rad/s}$, soit $1189\\,\\text{min}^{-1}$ (contre $1283$ avec des composants parfaits).\n3. Transistor : $0{,}5 \\times 2{,}2^2 \\times 0{,}02 = 48\\,\\text{mW}$ ; commutation : $12 \\times 2{,}2 \\times 50\\,\\text{ns} \\times 20\\,\\text{kHz} = 26\\,\\text{mW}$ ; diode : $0{,}5 \\times 0{,}45 \\times 2{,}2 = 495\\,\\text{mW}$.",
          ar: "1. $\\langle u \\rangle = 0{,}5 \\times (12 - 2{,}2 \\times 0{,}02) - 0{,}5 \\times 0{,}45 = 5{,}75\\,\\text{V}$.\n2. $\\Omega = (5{,}75 - 1{,}2 \\times 2{,}2)/0{,}025 = 124{,}5\\,\\text{rad/s}$، أي $1189\\,\\text{min}^{-1}$ (مقابل $1283$ بمكوّنات مثالية).\n3. الترانزستور: $0{,}5 \\times 2{,}2^2 \\times 0{,}02 = 48\\,\\text{mW}$؛ التبديل: $12 \\times 2{,}2 \\times 50\\,\\text{ns} \\times 20\\,\\text{kHz} = 26\\,\\text{mW}$؛ الدايود: $0{,}5 \\times 0{,}45 \\times 2{,}2 = 495\\,\\text{mW}$.",
          en: "1. $\\langle u \\rangle = 0.5 \\times (12 - 2.2 \\times 0.02) - 0.5 \\times 0.45 = 5.75\\,\\text{V}$.\n2. $\\Omega = (5.75 - 1.2 \\times 2.2)/0.025 = 124.5\\,\\text{rad/s}$, i.e. $1189\\,\\text{min}^{-1}$ (versus $1283$ with ideal parts).\n3. Transistor: $0.5 \\times 2.2^2 \\times 0.02 = 48\\,\\text{mW}$; switching: $12 \\times 2.2 \\times 50\\,\\text{ns} \\times 20\\,\\text{kHz} = 26\\,\\text{mW}$; diode: $0.5 \\times 0.45 \\times 2.2 = 495\\,\\text{mW}$.",
        },
        components: [
          "Q1 IRLZ44N",
          "D1 SS54",
          "α = 50 %",
          "f = 20 kHz",
        ],
      },
      {
        id: "stage-high",
        pageRef: "Ex. 11.2",
        title: {
          fr: "Côté haut : la grille à 22 V",
          ar: "الجهة العليا: البوابة عند 22 V",
          en: "High Side: the Gate at 22 V",
        },
        summary: {
          fr: "Mêmes pertes et même vitesse qu’en côté bas ($1189\\,\\text{min}^{-1}$), mais le moteur reste à la masse. Pour que le MOSFET N reste passant, sa grille doit monter à $22\\,\\text{V}$ alors que l’alimentation ne fait que $12\\,\\text{V}$.",
          ar: "الضياع والسرعة نفسهما كما في الجهة السفلى ($1189\\,\\text{min}^{-1}$)، لكن المحرّك يبقى على الأرضي. ولكي يبقى MOSFET N موصلاً يجب أن ترتفع بوابته إلى $22\\,\\text{V}$ بينما التغذية $12\\,\\text{V}$ فقط.",
          en: "Same losses and same speed as low side ($1189\\,\\text{min}^{-1}$), but the motor stays grounded. To keep the N-MOSFET on, its gate must rise to $22\\,\\text{V}$ although the supply is only $12\\,\\text{V}$.",
        },
        howItWorks: {
          fr: "- Passant, la source du MOSFET est à $\\approx 12\\,\\text{V}$ : il faut $V_G = 12 + 10 = 22\\,\\text{V}$.\n- Le **bootstrap** : quand le nœud retombe à $0\\,\\text{V}$ (roue libre), un condensateur se charge à $\\approx 10\\,\\text{V}$ par une diode ; il « monte » ensuite avec la source et alimente la grille.\n- Il faut donc des périodes de roue libre : $\\alpha = 100\\,\\%$ en continu est impossible sans pompe de charge.",
          ar: "- في التوصيل يكون منبع الترانزستور عند $\\approx 12\\,\\text{V}$: يلزم $V_G = 12 + 10 = 22\\,\\text{V}$.\n- **bootstrap**: حين تعود العقدة إلى $0\\,\\text{V}$ (العجلة الحرّة) يُشحن مكثّف إلى $\\approx 10\\,\\text{V}$ عبر دايود؛ ثم « يصعد » مع المنبع ويغذّي البوابة.\n- لذا تلزم فترات عجلة حرّة: $\\alpha = 100\\,\\%$ باستمرار مستحيلة دون مضخّة شحن.",
          en: "- When on, the MOSFET source sits at $\\approx 12\\,\\text{V}$: the gate needs $V_G = 12 + 10 = 22\\,\\text{V}$.\n- **Bootstrap**: when the node drops back to $0\\,\\text{V}$ (freewheeling), a capacitor charges to $\\approx 10\\,\\text{V}$ through a diode; it then “rides up” with the source and feeds the gate.\n- So freewheeling periods are needed: a steady $\\alpha = 100\\,\\%$ is impossible without a charge pump.",
        },
        components: [
          "Q1 IRFZ44N",
          "D1 SS54",
          "C_boot 100 nF",
          "V_G = 22 V",
        ],
      },
      {
        id: "stage-half",
        pageRef: "Ex. 11.3",
        title: {
          fr: "Demi-pont : rendement et freinage",
          ar: "نصف الجسر: مردود وكبح",
          en: "Half Bridge: Efficiency and Braking",
        },
        summary: {
          fr: "Le MOSFET du bas remplace la diode : les pertes tombent de $570$ à $137\\,\\text{mW}$ et le moteur monte à $1264\\,\\text{min}^{-1}$. Commandé en **frein**, il s’arrête en $31\\,\\text{ms}$ au lieu de $48\\,\\text{ms}$ en roue libre.",
          ar: "يحلّ الترانزستور السفلي محلّ الدايود: ينخفض الضياع من $570$ إلى $137\\,\\text{mW}$ ويرتفع المحرّك إلى $1264\\,\\text{min}^{-1}$. وبأمر **الكبح** يتوقّف في $31\\,\\text{ms}$ بدل $48\\,\\text{ms}$ في الدوران الحرّ.",
          en: "The bottom MOSFET replaces the diode: losses fall from $570$ to $137\\,\\text{mW}$ and the motor rises to $1264\\,\\text{min}^{-1}$. Commanded to **brake**, it stops in $31\\,\\text{ms}$ instead of $48\\,\\text{ms}$ coasting.",
        },
        howItWorks: {
          fr: "1. Roue libre par le MOSFET du bas : $2{,}2^2 \\times 0{,}02 \\approx 97\\,\\text{mW}$ au lieu de $\\approx 1\\,\\text{W}$ pour la diode (à pleine roue libre).\n2. Temps mort $200\\,\\text{ns}$ deux fois par période de $50\\,\\mu\\text{s}$ : $0{,}8\\,\\%$ du temps dans la diode interne, $14\\,\\text{mW}$.\n3. Frein : $I = -k\\Omega_0/(R + R_{DS}) = -0{,}025 \\times 132/1{,}22 \\approx -2{,}7\\,\\text{A}$. Ce couple s’ajoute à celui de la charge.",
          ar: "1. العجلة الحرّة عبر الترانزستور السفلي: $2{,}2^2 \\times 0{,}02 \\approx 97\\,\\text{mW}$ بدل $\\approx 1\\,\\text{W}$ للدايود (في عجلة حرّة كاملة).\n2. زمن ميت $200\\,\\text{ns}$ مرّتين في كل دور $50\\,\\mu\\text{s}$: $0{,}8\\,\\%$ من الوقت في الدايود الداخلي، أي $14\\,\\text{mW}$.\n3. الكبح: $I = -k\\Omega_0/(R + R_{DS}) = -0{,}025 \\times 132/1{,}22 \\approx -2{,}7\\,\\text{A}$. ويُضاف هذا العزم إلى عزم الحمل.",
          en: "1. Freewheeling through the bottom MOSFET: $2.2^2 \\times 0.02 \\approx 97\\,\\text{mW}$ instead of $\\approx 1\\,\\text{W}$ for the diode (at full freewheel).\n2. $200\\,\\text{ns}$ dead time twice per $50\\,\\mu\\text{s}$ period: $0.8\\,\\%$ of the time in the body diode, $14\\,\\text{mW}$.\n3. Brake: $I = -k\\Omega_0/(R + R_{DS}) = -0.025 \\times 132/1.22 \\approx -2.7\\,\\text{A}$. This torque adds to the load torque.",
        },
        components: [
          "Q1, Q2 IRFZ44N",
          "temps mort 200 ns",
          "driver IR2104",
        ],
      },
      {
        id: "stage-full",
        pageRef: "Ex. 11.4",
        title: {
          fr: "Pont en H : marche arrière",
          ar: "جسر H: دوران خلفي",
          en: "H-Bridge: Reverse",
        },
        summary: {
          fr: "En fermant la diagonale Q2–Q3, la tension moyenne devient $-5{,}91\\,\\text{V}$ : le moteur tourne à $-1248\\,\\text{min}^{-1}$. Deux transistors toujours en série : $234\\,\\text{mW}$ de pertes, encore 2,4 fois moins qu’avec la diode.",
          ar: "بإغلاق القطر Q2–Q3 يصبح الجهد المتوسّط $-5{,}91\\,\\text{V}$: يدور المحرّك بـ $-1248\\,\\text{min}^{-1}$. ترانزستوران دائماً على التوالي: $234\\,\\text{mW}$ من الضياع، أقلّ بـ 2.4 مرّة مما مع الدايود.",
          en: "Closing diagonal Q2–Q3 makes the average voltage $-5.91\\,\\text{V}$: the motor turns at $-1248\\,\\text{min}^{-1}$. Two transistors always in series: $234\\,\\text{mW}$ of losses, still 2.4 times less than with the diode.",
        },
        howItWorks: {
          fr: "1. MLI « unipolaire » : un bras découpe, l’autre garde son transistor du bas fermé.\n2. $\\langle u \\rangle = 0{,}5 \\times 12 - 2 \\times 2{,}2 \\times 0{,}02 - 0{,}008 \\times (0{,}8 - 0{,}044) \\approx 5{,}91\\,\\text{V}$, de signe inversé.\n3. Pertes : $2 \\times 2{,}2^2 \\times 0{,}02 = 194\\,\\text{mW}$ + temps mort $14\\,\\text{mW}$ + commutation $26\\,\\text{mW}$.",
          ar: "1. PWM « أحادي القطب »: ذراع يقطّع والآخر يُبقي ترانزستوره السفلي مغلقاً.\n2. $\\langle u \\rangle = 0{,}5 \\times 12 - 2 \\times 2{,}2 \\times 0{,}02 - 0{,}008 \\times (0{,}8 - 0{,}044) \\approx 5{,}91\\,\\text{V}$، بإشارة معكوسة.\n3. الضياع: $2 \\times 2{,}2^2 \\times 0{,}02 = 194\\,\\text{mW}$ + الزمن الميت $14\\,\\text{mW}$ + التبديل $26\\,\\text{mW}$.",
          en: "1. “Unipolar” PWM: one leg switches, the other keeps its bottom transistor on.\n2. $\\langle u \\rangle = 0.5 \\times 12 - 2 \\times 2.2 \\times 0.02 - 0.008 \\times (0.8 - 0.044) \\approx 5.91\\,\\text{V}$, with reversed sign.\n3. Losses: $2 \\times 2.2^2 \\times 0.02 = 194\\,\\text{mW}$ + dead time $14\\,\\text{mW}$ + switching $26\\,\\text{mW}$.",
        },
        components: [
          "Q1–Q4 IRFZ44N",
          "Q2 + Q3",
          "DRV8871",
        ],
      },
    ],
    prediction: {
      question: {
        fr: "Même moteur, même charge, $\\alpha = 50\\,\\%$ : on remplace l’étage côté bas + diode par un demi-pont. Les pertes de l’étage…",
        ar: "المحرّك والحمل نفسهما و$\\alpha = 50\\,\\%$: نستبدل مرحلة الجهة السفلى + الدايود بنصف جسر. ضياع المرحلة…",
        en: "Same motor, same load, $\\alpha = 50\\,\\%$: the low-side + diode stage is replaced by a half bridge. The stage losses…",
      },
      options: [
        {
          fr: "sont divisées par environ 4",
          ar: "تنقسم على 4 تقريباً",
          en: "drop by about 4×",
        },
        {
          fr: "ne changent pas",
          ar: "لا تتغيّر",
          en: "do not change",
        },
        {
          fr: "doublent, car il y a deux transistors",
          ar: "تتضاعف لأن هناك ترانزستورين",
          en: "double, because there are two transistors",
        },
      ],
      correctIndex: 0,
      explanation: {
        fr: "**Réponse : divisées par environ 4** ($570 \\to 137\\,\\text{mW}$). Il y a bien deux transistors, mais ils ne conduisent **jamais ensemble** : à chaque instant, un seul $R_{DS(on)}$ de $20\\,\\text{m}\\Omega$ remplace la diode et ses $0{,}45\\,\\text{V}$.",
        ar: "**الجواب: تنقسم على 4 تقريباً** ($570 \\to 137\\,\\text{mW}$). هناك فعلاً ترانزستوران، لكنهما **لا يوصلان معاً أبداً**: في كل لحظة تحلّ $R_{DS(on)}$ واحدة قيمتها $20\\,\\text{m}\\Omega$ محلّ الدايود و$0{,}45\\,\\text{V}$.",
        en: "**Answer: about 4× lower** ($570 \\to 137\\,\\text{mW}$). There are indeed two transistors, but they **never conduct together**: at any instant a single $20\\,\\text{m}\\Omega$ $R_{DS(on)}$ replaces the diode and its $0.45\\,\\text{V}$.",
      },
    },
    teacherNote: {
      fr: "**Conseil pédagogique.** Faites dessiner le chemin du courant pendant $\\alpha T$ et pendant $(1-\\alpha) T$ pour chaque étage, puis pour le frein et la roue libre. Un module DRV8871 ou BTS7960 et un petit MCC suffisent pour comparer à l’oscilloscope l’arrêt freiné et l’arrêt en roue libre.",
      ar: "**نصيحة تربوية.** اطلب رسم مسار التيار خلال $\\alpha T$ وخلال $(1-\\alpha) T$ لكل مرحلة، ثم للكبح والدوران الحرّ. ويكفي وحدة DRV8871 أو BTS7960 ومحرّك صغير لمقارنة التوقّف المكبوح والتوقّف الحرّ على راسم الإشارة.",
      en: "**Teaching tip.** Have students draw the current path during $\\alpha T$ and during $(1-\\alpha) T$ for each stage, then for brake and coast. A DRV8871 or BTS7960 module and a small DC motor are enough to compare braked and coasting stops on a scope.",
    },
  },
];
