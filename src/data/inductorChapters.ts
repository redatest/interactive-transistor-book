import { ChapterDef } from '../types';

export const INDUCTOR_CHAPTERS: ChapterDef[] = [
  // ------------------------------------------------------------------ 1
  {
    id: 1,
    slug: 'inductor-definition',
    pageRef: 'Ch. 1 · Définition',
    title: {
      fr: 'Définition et principe : un fil enroulé qui crée un champ',
      ar: 'التعريف والمبدأ: سلك ملفوف يُنشئ حقلاً مغناطيسياً',
      en: 'Definition and Principle: a Wound Wire That Creates a Field',
    },
    subtitle: {
      fr: 'Une bobine est un **fil conducteur enroulé en spires**. Parcourue par un courant $I$, elle crée un **champ magnétique** $B$ et un flux $\\Phi$ ; elle s’**oppose à toute variation** de ce courant (loi de Lenz).',
      ar: 'الوشيعة هي **سلك ناقل ملفوف على شكل لفّات**. عندما يمرّ فيها تيار $I$ تُنشئ **حقلاً مغناطيسياً** $B$ وتدفقاً $\\Phi$، و**تعارض كل تغيّر** في هذا التيار (قانون لنز).',
      en: 'An inductor is a **conducting wire wound into turns**. When a current $I$ flows, it creates a **magnetic field** $B$ and a flux $\\Phi$; it **opposes any change** in that current (Lenz’s law).',
    },
    analogyTitle: {
      fr: 'Une roue à aubes munie d’un lourd volant d’inertie',
      ar: 'دولاب مائي مزوّد بحذّافة ثقيلة',
      en: 'A Water Wheel Fitted With a Heavy Flywheel',
    },
    analogyText: {
      fr: 'Placez dans un tuyau une roue à aubes reliée à un **volant très lourd**.\n\n- Pour **mettre l’eau en mouvement**, il faut d’abord lancer le volant : le débit monte lentement.\n- Une fois lancé, le volant **entretient le débit** même si la pompe faiblit.\n- Si l’on ferme brutalement une vanne, le volant pousse l’eau avec violence : c’est le **coup de bélier**.\n\nLe débit d’eau est le courant $I$, la masse du volant est l’inductance $L$.',
      ar: 'ضع في أنبوب دولاباً مائياً موصولاً **بحذّافة ثقيلة جداً**.\n\n- **لتحريك الماء** يجب أولاً تدوير الحذّافة: يرتفع التدفق ببطء.\n- بعد انطلاقها **تحافظ الحذّافة على التدفق** حتى لو ضعفت المضخة.\n- إذا أُغلق صمام فجأة، تدفع الحذّافة الماء بعنف: إنها **المطرقة المائية**.\n\nتدفق الماء هو التيار $I$، وكتلة الحذّافة هي المحاثة $L$.',
      en: 'Put a paddle wheel in a pipe, connected to a **very heavy flywheel**.\n\n- To **get the water moving**, you must first spin up the flywheel: the flow rises slowly.\n- Once spinning, the flywheel **keeps the flow going** even if the pump weakens.\n- If a valve is slammed shut, the flywheel shoves the water violently: that is **water hammer**.\n\nThe water flow is the current $I$, the flywheel’s mass is the inductance $L$.',
    },
    theory: [
      {
        fr: "### Le courant crée un champ\nComme un aimant fabriqué à la demande : tant que le courant passe, la bobine aimante ; coupez-le, le champ disparaît.\n\nChaque spire parcourue par un courant crée un petit champ magnétique. En empilant $N$ spires, ces champs **s’additionnent** : à l’intérieur d’une bobine longue, $B = \\mu_0 \\mu_r \\dfrac{N I}{l}$, uniforme et dirigé selon l’axe (règle de la main droite).\n\n[Exemple : $500$ spires sur $5\\,\\text{cm}$ dans l’air, $I = 1\\,\\text{A}$ : $B = 4\\pi \\times 10^{-7} \\times 500 / 0{,}05 \\approx 12{,}6\\,\\text{mT}$.]\n\n[À retenir : plus de spires ou plus de courant = un champ plus fort.]",
        ar: "### التيار يُنشئ حقلاً\nكمغناطيس يُصنع عند الطلب: ما دام التيار يمرّ تُمغنط الوشيعة؛ اقطعه فيختفي الحقل.\n\nكل لفّة يمرّ فيها تيار تُنشئ حقلاً مغناطيسياً صغيراً. وعند تكديس $N$ لفّة **تتجمّع** هذه الحقول: داخل وشيعة طويلة $B = \\mu_0 \\mu_r \\dfrac{N I}{l}$، وهو منتظم وموجّه وفق المحور (قاعدة اليد اليمنى).\n\n[مثال : $500$ لفّة على $5\\,\\text{cm}$ في الهواء و$I = 1\\,\\text{A}$: $B = 4\\pi \\times 10^{-7} \\times 500 / 0{,}05 \\approx 12{,}6\\,\\text{mT}$.]\n\n[للتذكّر : لفّات أكثر أو تيار أكبر = حقل أقوى.]",
        en: "### Current creates a field\nLike a magnet made on demand: while current flows the coil is magnetic; cut it and the field disappears.\n\nEach turn carrying a current creates a small magnetic field. Stacking $N$ turns makes these fields **add up**: inside a long coil, $B = \\mu_0 \\mu_r \\dfrac{N I}{l}$, uniform and directed along the axis (right-hand rule).\n\n[Example : $500$ turns over $5\\,\\text{cm}$ in air, $I = 1\\,\\text{A}$: $B = 4\\pi \\times 10^{-7} \\times 500 / 0.05 \\approx 12.6\\,\\text{mT}$.]\n\n[Key point : more turns or more current = a stronger field.]",
      },
      {
        fr: "### Flux et définition de L\nLe champ traverse la section $A$ de chaque spire : flux $\\Phi = B \\cdot A$. Le **flux total** embrassé par les $N$ spires est proportionnel au courant. Le coefficient de proportionnalité est l’**inductance** :\n$$L = \\dfrac{N \\Phi}{I}$$\n\n[Exemple : si $1\\,\\text{A}$ produit un flux total $N\\Phi = 2\\,\\text{mWb}$, alors $L = 2\\,\\text{mH}$.]\n\n[À retenir : $L$ dit combien de flux la bobine crée par ampère.]",
        ar: "### التدفق وتعريف L\nيخترق الحقل مقطع كل لفّة $A$: التدفق $\\Phi = B \\cdot A$. **التدفق الكلي** الذي تحيط به $N$ لفّة يتناسب مع التيار. ومعامل التناسب هو **المحاثة**:\n$$L = \\dfrac{N \\Phi}{I}$$\n\n[مثال : إذا أنتج $1\\,\\text{A}$ تدفّقاً كلياً $N\\Phi = 2\\,\\text{mWb}$ فإن $L = 2\\,\\text{mH}$.]\n\n[للتذكّر : $L$ تقول كم من التدفّق تنتج الوشيعة لكل أمبير.]",
        en: "### Flux and the definition of L\nThe field crosses each turn’s cross-section $A$: flux $\\Phi = B \\cdot A$. The **flux linkage** of the $N$ turns is proportional to the current. The proportionality coefficient is the **inductance**:\n$$L = \\dfrac{N \\Phi}{I}$$\n\n[Example : if $1\\,\\text{A}$ produces a total flux $N\\Phi = 2\\,\\text{mWb}$, then $L = 2\\,\\text{mH}$.]\n\n[Key point : $L$ tells how much flux the coil makes per amp.]",
      },
      {
        fr: "### Loi de Faraday et loi de Lenz\nSi le flux varie, une tension apparaît aux bornes de la bobine (**induction**, loi de Faraday). Son signe est tel qu’elle **s’oppose à la cause qui lui donne naissance** (loi de Lenz) : la bobine freine la montée du courant et retarde sa disparition.\n\n[Exemple : une ampoule en série avec une grosse bobine s’allume avec un retard visible quand on ferme l’interrupteur.]\n\n[À retenir : la bobine s’oppose aux **variations** du courant, pas au courant lui-même.]",
        ar: "### قانون فاراداي وقانون لنز\nإذا تغيّر التدفق ظهر جهد بين طرفي الوشيعة (**التحريض**، قانون فاراداي). وإشارته تجعله **يعارض السبب الذي أحدثه** (قانون لنز): تكبح الوشيعة صعود التيار وتؤخّر اختفاءه.\n\n[مثال : مصباح على التوالي مع وشيعة كبيرة يضيء بتأخّر ملحوظ عند غلق القاطع.]\n\n[للتذكّر : الوشيعة تعارض **تغيّرات** التيار، لا التيار نفسه.]",
        en: "### Faraday’s law and Lenz’s law\nIf the flux changes, a voltage appears across the coil (**induction**, Faraday’s law). Its sign is such that it **opposes the cause that produces it** (Lenz’s law): the coil slows the current’s rise and delays its disappearance.\n\n[Example : a bulb in series with a large coil lights with a visible delay when you close the switch.]\n\n[Key point : the coil opposes **changes** in current, not the current itself.]",
      },
      {
        fr: "### Le rôle du noyau\nUn noyau magnétique (ferrite, fer) **canalise le champ** et multiplie le flux par sa perméabilité relative $\\mu_r$. Attention : avec un barreau ouvert, la perméabilité **effective** (10 à 100) est bien plus faible que celle du matériau (jusqu’à plusieurs milliers).\n\n[Note pédagogique : en courant continu établi, une bobine idéale se comporte comme un simple fil (tension nulle).]\n\n[Exemple : un barreau de ferrite ($\\mu_{eff} \\approx 50$) glissé dans une bobine à air multiplie son inductance par environ 50.]\n\n[À retenir : un noyau donne plus de $L$ sans plus de spires, mais il peut saturer (chapitre 9).]",
        ar: "### دور النواة\nالنواة المغناطيسية (فريت، حديد) **توجّه الحقل** وتضاعف التدفق بنفاذيتها النسبية $\\mu_r$. انتبه: مع قضيب مفتوح تكون النفاذية **الفعلية** (من 10 إلى 100) أضعف بكثير من نفاذية المادة (حتى عدة آلاف).\n\n[ملاحظة تربوية : في التيار المستمر المستقر تتصرّف الوشيعة المثالية كسلك عادي (جهد معدوم).]\n\n[مثال : قضيب فريت ($\\mu_{eff} \\approx 50$) يُدخل في وشيعة هوائية يضاعف محاثتها نحو 50 مرة.]\n\n[للتذكّر : النواة تعطي $L$ أكبر دون لفّات إضافية، لكنها قد تتشبّع (الفصل 9).]",
        en: "### The role of the core\nA magnetic core (ferrite, iron) **channels the field** and multiplies the flux by its relative permeability $\\mu_r$. Beware: with an open rod, the **effective** permeability (10 to 100) is far lower than the material’s (up to several thousand).\n\n[Teaching note: in steady direct current, an ideal coil behaves like a plain wire (zero voltage).]\n\n[Example : a ferrite rod ($\\mu_{eff} \\approx 50$) slid into an air coil multiplies its inductance by about 50.]\n\n[Key point : a core gives more $L$ without more turns, but it can saturate (chapter 9).]",
      },
    ],
    formula: '$B = \\mu_0 \\mu_r \\dfrac{N I}{l} \\quad \\cdot \\quad \\Phi = B \\cdot A \\quad \\cdot \\quad L = \\dfrac{N \\Phi}{I}$',
    formulaVars: [
      { symbol: '$B$', meaning: { fr: 'Champ magnétique dans la bobine', ar: 'الحقل المغناطيسي داخل الوشيعة', en: 'Magnetic field inside the coil' }, unit: '$\\text{T}$' },
      { symbol: '$N\\Phi$', meaning: { fr: 'Flux total embrassé par les N spires', ar: 'التدفق الكلي عبر N لفّة', en: 'Flux linkage of the N turns' }, unit: '$\\text{Wb}$' },
      { symbol: '$L$', meaning: { fr: 'Inductance (flux par ampère)', ar: 'المحاثة (التدفق لكل أمبير)', en: 'Inductance (flux per ampere)' }, unit: '$\\text{H}$' },
    ],
    examples: [
      {
        id: 'coil-air',
        pageRef: 'Ex. 1.1',
        title: { fr: 'Bobine à air de 100 spires', ar: 'وشيعة هوائية من 100 لفّة', en: '100-Turn Air-Core Coil' },
        summary: {
          fr: '100 spires sur un tube de $20\\,\\text{mm}$ de diamètre et $50\\,\\text{mm}$ de long : $1\\,\\text{A}$ crée $B \\approx 2{,}5\\,\\text{mT}$ et un flux total de $79\\,\\mu\\text{Wb}$, soit $L \\approx 79\\,\\mu\\text{H}$.',
          ar: '100 لفّة على أنبوب قطره $20\\,\\text{mm}$ وطوله $50\\,\\text{mm}$: يُنشئ تيار $1\\,\\text{A}$ حقلاً $B \\approx 2.5\\,\\text{mT}$ وتدفقاً كلياً $79\\,\\mu\\text{Wb}$، أي $L \\approx 79\\,\\mu\\text{H}$.',
          en: '100 turns on a $20\\,\\text{mm}$ diameter, $50\\,\\text{mm}$ long tube: $1\\,\\text{A}$ creates $B \\approx 2.5\\,\\text{mT}$ and a flux linkage of $79\\,\\mu\\text{Wb}$, hence $L \\approx 79\\,\\mu\\text{H}$.',
        },
        howItWorks: {
          fr: '1. **Section.** $A = \\pi (10\\,\\text{mm})^2 \\approx 314\\,\\text{mm}^2$.\n2. **Champ.** $B = 4\\pi \\cdot 10^{-7} \\times \\dfrac{100 \\times 1\\,\\text{A}}{0{,}05\\,\\text{m}} \\approx 2{,}51\\,\\text{mT}$.\n3. **Flux total.** $N\\Phi = 100 \\times 2{,}51\\,\\text{mT} \\times 314\\,\\text{mm}^2 \\approx 79\\,\\mu\\text{Wb}$.\n4. **Inductance.** $L = N\\Phi / I = 79\\,\\mu\\text{H}$.\n\nFaites varier $I$ : le flux suit en ligne droite, mais $L$ (la pente) **ne change pas** : c’est une propriété de la bobine, pas du courant.',
          ar: '1. **المقطع.** $A = \\pi (10\\,\\text{mm})^2 \\approx 314\\,\\text{mm}^2$.\n2. **الحقل.** $B = 4\\pi \\cdot 10^{-7} \\times \\dfrac{100 \\times 1\\,\\text{A}}{0.05\\,\\text{m}} \\approx 2.51\\,\\text{mT}$.\n3. **التدفق الكلي.** $N\\Phi = 100 \\times 2.51\\,\\text{mT} \\times 314\\,\\text{mm}^2 \\approx 79\\,\\mu\\text{Wb}$.\n4. **المحاثة.** $L = N\\Phi / I = 79\\,\\mu\\text{H}$.\n\nغيّر $I$: يتبعه التدفق في خط مستقيم، لكن $L$ (الميل) **لا تتغيّر**: إنها خاصية للوشيعة وليست للتيار.',
          en: '1. **Cross-section.** $A = \\pi (10\\,\\text{mm})^2 \\approx 314\\,\\text{mm}^2$.\n2. **Field.** $B = 4\\pi \\cdot 10^{-7} \\times \\dfrac{100 \\times 1\\,\\text{A}}{0.05\\,\\text{m}} \\approx 2.51\\,\\text{mT}$.\n3. **Flux linkage.** $N\\Phi = 100 \\times 2.51\\,\\text{mT} \\times 314\\,\\text{mm}^2 \\approx 79\\,\\mu\\text{Wb}$.\n4. **Inductance.** $L = N\\Phi / I = 79\\,\\mu\\text{H}$.\n\nVary $I$: the flux follows in a straight line, but $L$ (the slope) **does not change**: it is a property of the coil, not of the current.',
        },
        components: ['N = 100', 'Ø 20 mm', 'l = 50 mm', 'µr = 1', 'I = 1 A'],
      },
      {
        id: 'coil-ferrite',
        pageRef: 'Ex. 1.2',
        title: { fr: 'Même bobine avec un barreau de ferrite', ar: 'الوشيعة نفسها مع قضيب فريت', en: 'Same Coil With a Ferrite Rod' },
        summary: {
          fr: 'En glissant un barreau de ferrite ($\\mu_r$ effectif $\\approx 50$), le flux est multiplié par 50 : $L$ passe de $79\\,\\mu\\text{H}$ à environ $3{,}9\\,\\text{mH}$ sans ajouter une seule spire.',
          ar: 'عند إدخال قضيب فريت ($\\mu_r$ الفعلية $\\approx 50$) يتضاعف التدفق 50 مرة: تنتقل $L$ من $79\\,\\mu\\text{H}$ إلى حوالي $3.9\\,\\text{mH}$ دون إضافة أي لفّة.',
          en: 'Sliding in a ferrite rod (effective $\\mu_r \\approx 50$) multiplies the flux by 50: $L$ goes from $79\\,\\mu\\text{H}$ to about $3.9\\,\\text{mH}$ without adding a single turn.',
        },
        howItWorks: {
          fr: '- Le noyau offre au champ un chemin **beaucoup plus facile** que l’air : $B$ et $N\\Phi$ sont multipliés par $\\mu_r$.\n- Le même courant de $1\\,\\text{A}$ stocke donc **50 fois plus d’énergie** ($\\approx 2\\,\\text{mJ}$).\n- C’est le principe des antennes ferrite des récepteurs AM et des bobines d’accord réglables (on enfonce plus ou moins le noyau).\n\n**Limite** : au-delà d’un certain champ, le noyau **sature** et $\\mu_r$ s’effondre (chapitre 9).',
          ar: '- تقدّم النواة للحقل مساراً **أسهل بكثير** من الهواء: يتضاعف $B$ و$N\\Phi$ بالمعامل $\\mu_r$.\n- لذلك يخزّن التيار نفسه $1\\,\\text{A}$ **طاقة أكبر بخمسين مرة** ($\\approx 2\\,\\text{mJ}$).\n- وهذا مبدأ هوائيات الفريت في أجهزة استقبال AM والوشائع القابلة للتوليف (نُدخل النواة بدرجة أكبر أو أقل).\n\n**الحدّ**: فوق حقل معيّن **تتشبّع** النواة وتنهار $\\mu_r$ (الفصل 9).',
          en: '- The core offers the field a **much easier** path than air: $B$ and $N\\Phi$ are multiplied by $\\mu_r$.\n- The same $1\\,\\text{A}$ current therefore stores **50 times more energy** ($\\approx 2\\,\\text{mJ}$).\n- This is the principle of ferrite antennas in AM receivers and of tunable coils (the core is pushed in more or less).\n\n**Limit**: beyond a certain field, the core **saturates** and $\\mu_r$ collapses (chapter 9).',
        },
        components: ['N = 100', 'Ferrite µr,eff ≈ 50', 'L ≈ 3.9 mH'],
      },
    ],
    prediction: {
      question: {
        fr: 'Une bobine idéale est branchée depuis longtemps sur une pile de $9\\,\\text{V}$ via une résistance. Le courant est stable. Quelle est la tension aux bornes de la bobine ?',
        ar: 'وشيعة مثالية موصولة منذ مدة طويلة ببطارية $9\\,\\text{V}$ عبر مقاومة. التيار مستقر. ما الجهد بين طرفي الوشيعة؟',
        en: 'An ideal coil has been connected for a long time to a $9\\,\\text{V}$ battery through a resistor. The current is steady. What is the voltage across the coil?',
      },
      options: [
        { fr: '$0\\,\\text{V}$ : le courant ne varie plus', ar: '$0\\,\\text{V}$: التيار لم يعد يتغيّر', en: '$0\\,\\text{V}$: the current no longer changes' },
        { fr: '$9\\,\\text{V}$ : toute la tension est sur la bobine', ar: '$9\\,\\text{V}$: الجهد كله على الوشيعة', en: '$9\\,\\text{V}$: all the voltage is across the coil' },
        { fr: 'Elle dépend du nombre de spires', ar: 'يتعلّق بعدد اللفّات', en: 'It depends on the number of turns' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : $0\\,\\text{V}$.** La tension induite n’existe que si le **flux varie**. Courant constant → flux constant → aucune tension. En continu établi, la bobine idéale est un simple fil ; seule sa résistance de cuivre (chapitre 9) provoque une petite chute.',
        ar: '**الجواب: $0\\,\\text{V}$.** لا يوجد الجهد المتحرّض إلا إذا **تغيّر التدفق**. تيار ثابت ← تدفق ثابت ← لا جهد. في المستمر المستقر تكون الوشيعة المثالية مجرّد سلك؛ ومقاومة النحاس وحدها (الفصل 9) تسبّب هبوطاً صغيراً.',
        en: '**Answer: $0\\,\\text{V}$.** The induced voltage only exists if the **flux changes**. Constant current → constant flux → no voltage. In steady DC, the ideal coil is just a wire; only its copper resistance (chapter 9) causes a small drop.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Approchez une boussole d’une bobine alimentée, puis inversez le courant : l’aiguille bascule. Montrez ensuite qu’un aimant déplacé dans la bobine fait dévier un galvanomètre, **mais seulement pendant le mouvement**.',
      ar: '**نصيحة تربوية.** قرّب بوصلة من وشيعة مغذّاة ثم اعكس التيار: تنقلب الإبرة. ثم بيّن أن مغناطيساً يتحرّك داخل الوشيعة يحرّف مؤشر الغلفانومتر، **لكن فقط أثناء الحركة**.',
      en: '**Teaching tip.** Bring a compass near a powered coil, then reverse the current: the needle flips. Then show that a magnet moved inside the coil deflects a galvanometer, **but only while it moves**.',
    },
  },

  // ------------------------------------------------------------------ 2
  {
    id: 2,
    slug: 'inductance-formulas',
    pageRef: 'Ch. 2 · Inductance',
    title: {
      fr: 'Inductance : unité, ordres de grandeur et formules',
      ar: 'المحاثة: الوحدة والمقادير والصيغ',
      en: 'Inductance: Unit, Orders of Magnitude and Formulas',
    },
    subtitle: {
      fr: 'L’inductance se mesure en **henrys** ($1\\,\\text{H} = 1\\,\\text{V}\\cdot\\text{s}/\\text{A}$). Pour un solénoïde, elle croît comme le **carré du nombre de spires** : $L = \\mu_0 \\mu_r \\dfrac{N^2 A}{l}$.',
      ar: 'تُقاس المحاثة **بالهنري** ($1\\,\\text{H} = 1\\,\\text{V}\\cdot\\text{s}/\\text{A}$). في الوشيعة الطويلة تزداد مع **مربّع عدد اللفّات**: $L = \\mu_0 \\mu_r \\dfrac{N^2 A}{l}$.',
      en: 'Inductance is measured in **henries** ($1\\,\\text{H} = 1\\,\\text{V}\\cdot\\text{s}/\\text{A}$). For a solenoid, it grows as the **square of the number of turns**: $L = \\mu_0 \\mu_r \\dfrac{N^2 A}{l}$.',
    },
    analogyTitle: {
      fr: 'Un volant deux fois plus large et deux fois plus rapide',
      ar: 'حذّافة أعرض مرتين وأسرع مرتين',
      en: 'A Flywheel Twice as Wide and Twice as Fast',
    },
    analogyText: {
      fr: 'Doubler les spires agit **deux fois** :\n\n- chaque ampère crée un champ **2 fois plus fort** (plus de spires qui poussent) ;\n- ce champ est capté par **2 fois plus de spires**.\n\nRésultat : l’inertie électrique est multipliée par $2 \\times 2 = 4$.',
      ar: 'مضاعفة اللفّات تؤثّر **مرتين**:\n\n- كل أمبير يُنشئ حقلاً **أقوى بمرتين** (لفّات أكثر تدفع)؛\n- وهذا الحقل تلتقطه **لفّات أكثر بمرتين**.\n\nالنتيجة: يتضاعف القصور الكهربائي بمعامل $2 \\times 2 = 4$.',
      en: 'Doubling the turns acts **twice**:\n\n- each ampere creates a field **2 times stronger** (more turns pushing);\n- this field is picked up by **2 times more turns**.\n\nResult: the electrical inertia is multiplied by $2 \\times 2 = 4$.',
    },
    theory: [
      {
        fr: "### L’unité : le henry\nUne bobine vaut $1\\,\\text{H}$ si un courant variant de $1\\,\\text{A}$ par seconde fait apparaître $1\\,\\text{V}$ à ses bornes. En électronique, on rencontre surtout :\n\n- $\\text{nH}$ : pistes et bobines HF ;\n- $\\mu\\text{H}$ : alimentations à découpage, filtres ;\n- $\\text{mH}$ : filtres audio, selfs de filtrage ;\n- $\\text{H}$ : primaires de transformateurs secteur.\n\n[Exemple : self de $10\\,\\mu\\text{H}$ dont le courant varie de $1\\,\\text{A}$ en $1\\,\\mu\\text{s}$ : $u = 10\\,\\text{V}$.]\n\n[À retenir : henry = volts par (ampère par seconde).]",
        ar: "### الوحدة: الهنري\nتساوي الوشيعة $1\\,\\text{H}$ إذا كان تيار يتغيّر بمقدار $1\\,\\text{A}$ في الثانية يُظهر $1\\,\\text{V}$ بين طرفيها. في الإلكترونيات نصادف خاصة:\n\n- $\\text{nH}$: المسارات والوشائع عالية التردد؛\n- $\\mu\\text{H}$: مغذّيات التقطيع والمرشحات؛\n- $\\text{mH}$: مرشحات الصوت ووشائع التنعيم؛\n- $\\text{H}$: الملفّات الابتدائية لمحولات الشبكة.\n\n[مثال : وشيعة $10\\,\\mu\\text{H}$ يتغيّر تيارها $1\\,\\text{A}$ في $1\\,\\mu\\text{s}$: $u = 10\\,\\text{V}$.]\n\n[للتذكّر : الهنري = فولط لكل (أمبير في الثانية).]",
        en: "### The unit: the henry\nA coil is $1\\,\\text{H}$ if a current changing by $1\\,\\text{A}$ per second produces $1\\,\\text{V}$ across it. In electronics you mostly meet:\n\n- $\\text{nH}$: PCB traces and RF coils;\n- $\\mu\\text{H}$: switch-mode supplies, filters;\n- $\\text{mH}$: audio filters, smoothing chokes;\n- $\\text{H}$: mains-transformer primaries.\n\n[Example : a $10\\,\\mu\\text{H}$ inductor whose current changes $1\\,\\text{A}$ in $1\\,\\mu\\text{s}$: $u = 10\\,\\text{V}$.]\n\n[Key point : henry = volts per (amp per second).]",
      },
      {
        fr: "### Formule du solénoïde long\n$$L = \\mu_0 \\mu_r \\dfrac{N^2 A}{l}$$\navec $\\mu_0 = 4\\pi \\cdot 10^{-7}\\,\\text{H/m}$. $L$ croît comme $N^2$ et comme la section $A$, mais **diminue si la bobine s’allonge** (spires plus espacées).\n\n[Exemple : doubler le nombre de spires multiplie $L$ par 4 ; doubler la longueur à $N$ égal la divise par 2.]\n\n[À retenir : $L \\propto N^2$ : les spires comptent au carré.]",
        ar: "### صيغة الوشيعة الطويلة\n$$L = \\mu_0 \\mu_r \\dfrac{N^2 A}{l}$$\nمع $\\mu_0 = 4\\pi \\cdot 10^{-7}\\,\\text{H/m}$. تزداد $L$ مع $N^2$ ومع المقطع $A$، لكنها **تنقص إذا طالت الوشيعة** (لفّات متباعدة أكثر).\n\n[مثال : مضاعفة عدد اللفّات تضرب $L$ في 4؛ ومضاعفة الطول بنفس $N$ تقسمها على 2.]\n\n[للتذكّر : $L \\propto N^2$: اللفّات تُحسب بالمربّع.]",
        en: "### Long-solenoid formula\n$$L = \\mu_0 \\mu_r \\dfrac{N^2 A}{l}$$\nwith $\\mu_0 = 4\\pi \\cdot 10^{-7}\\,\\text{H/m}$. $L$ grows as $N^2$ and with the cross-section $A$, but **decreases if the coil gets longer** (turns more spread out).\n\n[Example : doubling the turns multiplies $L$ by 4; doubling the length at the same $N$ halves it.]\n\n[Key point : $L \\propto N^2$: turns count squared.]",
      },
      {
        fr: "### Bobines courtes : formule de Wheeler\nLa formule du solénoïde n’est exacte que si $l \\gg d$. Pour une bobine à une couche réelle, on utilise la formule empirique de **Wheeler** (précise à $\\pm 1\\,\\%$ si $l > 0{,}4\\,d$, dimensions en pouces) :\n$$L(\\mu\\text{H}) = \\dfrac{d^2 N^2}{18\\,d + 40\\,l}$$\n\n[Exemple : $N = 20$, $d = 0{,}5''$, $l = 1''$ : $L = 0{,}25 \\times 400 / (9 + 40) \\approx 2{,}0\\,\\mu\\text{H}$.]\n\n[À retenir : bobine courte : Wheeler ; bobine longue : formule du solénoïde.]",
        ar: "### الوشائع القصيرة: صيغة Wheeler\nلا تكون صيغة الوشيعة الطويلة دقيقة إلا إذا كان $l \\gg d$. لوشيعة حقيقية ذات طبقة واحدة نستعمل صيغة **Wheeler** التجريبية (دقيقة بحدود $\\pm 1\\,\\%$ إذا كان $l > 0.4\\,d$، والأبعاد بالبوصة):\n$$L(\\mu\\text{H}) = \\dfrac{d^2 N^2}{18\\,d + 40\\,l}$$\n\n[مثال : $N = 20$ و$d = 0{,}5''$ و$l = 1''$: $L = 0{,}25 \\times 400 / (9 + 40) \\approx 2{,}0\\,\\mu\\text{H}$.]\n\n[للتذكّر : وشيعة قصيرة: ويلر؛ وشيعة طويلة: صيغة الملف اللولبي.]",
        en: "### Short coils: Wheeler’s formula\nThe solenoid formula is only exact when $l \\gg d$. For a real single-layer coil, use **Wheeler’s** empirical formula (accurate to $\\pm 1\\,\\%$ for $l > 0.4\\,d$, dimensions in inches):\n$$L(\\mu\\text{H}) = \\dfrac{d^2 N^2}{18\\,d + 40\\,l}$$\n\n[Example : $N = 20$, $d = 0.5''$, $l = 1''$: $L = 0.25 \\times 400 / (9 + 40) \\approx 2.0\\,\\mu\\text{H}$.]\n\n[Key point : short coil: Wheeler; long coil: the solenoid formula.]",
      },
      {
        fr: "### Lire une bobine du commerce\n- **Code CMS à 3 chiffres** en $\\mu\\text{H}$ : « 100 » $= 10 \\times 10^0 = 10\\,\\mu\\text{H}$, « 221 » $= 220\\,\\mu\\text{H}$, « 4R7 » $= 4{,}7\\,\\mu\\text{H}$.\n- **Code couleurs** (bobines axiales) : comme les résistances, mais en $\\mu\\text{H}$.\n- La fiche technique donne aussi $I_{sat}$, $I_{rms}$ et la résistance $R_{DC}$ (chapitre 9).\n\n[Exemple : « 470 » = $47 \\times 10^0 = 47\\,\\mu\\text{H}$ ; « 2R2 » = $2{,}2\\,\\mu\\text{H}$.]\n\n[À retenir : code à 3 chiffres en µH ; le R marque la virgule.]",
        ar: "### قراءة وشيعة تجارية\n- **رمز CMS بثلاثة أرقام** بالميكروهنري: «100» $= 10 \\times 10^0 = 10\\,\\mu\\text{H}$، «221» $= 220\\,\\mu\\text{H}$، «4R7» $= 4.7\\,\\mu\\text{H}$.\n- **رمز الألوان** (الوشائع المحورية): مثل المقاومات لكن بالميكروهنري.\n- تعطي ورقة البيانات أيضاً $I_{sat}$ و$I_{rms}$ والمقاومة $R_{DC}$ (الفصل 9).\n\n[مثال : « 470 » = $47 \\times 10^0 = 47\\,\\mu\\text{H}$؛ « 2R2 » = $2{,}2\\,\\mu\\text{H}$.]\n\n[للتذكّر : رمز من 3 أرقام بالميكروهنري؛ والحرف R يمثّل الفاصلة.]",
        en: "### Reading a commercial inductor\n- **3-digit SMD code** in $\\mu\\text{H}$: “100” $= 10 \\times 10^0 = 10\\,\\mu\\text{H}$, “221” $= 220\\,\\mu\\text{H}$, “4R7” $= 4.7\\,\\mu\\text{H}$.\n- **Colour code** (axial inductors): like resistors, but in $\\mu\\text{H}$.\n- The datasheet also gives $I_{sat}$, $I_{rms}$ and the resistance $R_{DC}$ (chapter 9).\n\n[Example : “470” = $47 \\times 10^0 = 47\\,\\mu\\text{H}$; “2R2” = $2.2\\,\\mu\\text{H}$.]\n\n[Key point : 3-digit code in µH; R marks the decimal point.]",
      },
    ],
    formula: '$L = \\mu_0 \\mu_r \\dfrac{N^2 A}{l} \\quad \\cdot \\quad A = \\pi \\left(\\dfrac{d}{2}\\right)^2 \\quad \\cdot \\quad 1\\,\\text{H} = 1\\,\\dfrac{\\text{V}\\cdot\\text{s}}{\\text{A}}$',
    formulaVars: [
      { symbol: '$N$', meaning: { fr: 'Nombre de spires (effet au carré)', ar: 'عدد اللفّات (تأثير تربيعي)', en: 'Number of turns (squared effect)' }, unit: '—' },
      { symbol: '$A,\\ l$', meaning: { fr: 'Section et longueur de l’enroulement', ar: 'مقطع اللفّ وطوله', en: 'Winding cross-section and length' }, unit: '$\\text{m}^2,\\ \\text{m}$' },
      { symbol: '$\\mu_r$', meaning: { fr: 'Perméabilité relative du noyau (air = 1)', ar: 'النفاذية النسبية للنواة (الهواء = 1)', en: 'Core relative permeability (air = 1)' }, unit: '—' },
    ],
    examples: [
      {
        id: 'solenoid-formula',
        pageRef: 'Ex. 2.1',
        title: { fr: 'Calculer L : 200 spires, Ø 10 mm, 40 mm', ar: 'حساب L: 200 لفّة، Ø 10 mm، 40 mm', en: 'Computing L: 200 Turns, Ø 10 mm, 40 mm' },
        summary: {
          fr: 'Un enroulement de 200 spires sur un mandrin de $10\\,\\text{mm}$, long de $40\\,\\text{mm}$, donne $L \\approx 99\\,\\mu\\text{H}$ : la valeur typique d’une self de filtrage.',
          ar: 'لفّ من 200 لفّة على قالب قطره $10\\,\\text{mm}$ وطوله $40\\,\\text{mm}$ يعطي $L \\approx 99\\,\\mu\\text{H}$: وهي القيمة النموذجية لوشيعة ترشيح.',
          en: 'A 200-turn winding on a $10\\,\\text{mm}$ former, $40\\,\\text{mm}$ long, gives $L \\approx 99\\,\\mu\\text{H}$: a typical filter-choke value.',
        },
        howItWorks: {
          fr: '1. **Section** : $A = \\pi (5\\,\\text{mm})^2 = 78{,}5\\,\\text{mm}^2 = 7{,}85 \\cdot 10^{-5}\\,\\text{m}^2$.\n2. **Formule** : $L = 4\\pi \\cdot 10^{-7} \\times \\dfrac{200^2 \\times 7{,}85 \\cdot 10^{-5}}{0{,}040} \\approx 98{,}7\\,\\mu\\text{H}$.\n3. **Courbe** : le graphe trace $L(N)$, une **parabole** ; le point violet marque votre bobine.\n\nComme $l = 4\\,d$, la formule du solénoïde long reste correcte (Wheeler donne $\\approx 88\\,\\mu\\text{H}$, soit $10\\,\\%$ de moins à cause des effets de bord).',
          ar: '1. **المقطع**: $A = \\pi (5\\,\\text{mm})^2 = 78.5\\,\\text{mm}^2 = 7.85 \\cdot 10^{-5}\\,\\text{m}^2$.\n2. **الصيغة**: $L = 4\\pi \\cdot 10^{-7} \\times \\dfrac{200^2 \\times 7.85 \\cdot 10^{-5}}{0.040} \\approx 98.7\\,\\mu\\text{H}$.\n3. **المنحنى**: يرسم البيان $L(N)$، وهو **قطع مكافئ**؛ النقطة البنفسجية تمثّل وشيعتك.\n\nبما أن $l = 4\\,d$ تبقى صيغة الوشيعة الطويلة مقبولة (تعطي صيغة Wheeler $\\approx 88\\,\\mu\\text{H}$، أي أقل بـ $10\\,\\%$ بسبب تأثيرات الأطراف).',
          en: '1. **Cross-section**: $A = \\pi (5\\,\\text{mm})^2 = 78.5\\,\\text{mm}^2 = 7.85 \\cdot 10^{-5}\\,\\text{m}^2$.\n2. **Formula**: $L = 4\\pi \\cdot 10^{-7} \\times \\dfrac{200^2 \\times 7.85 \\cdot 10^{-5}}{0.040} \\approx 98.7\\,\\mu\\text{H}$.\n3. **Curve**: the graph plots $L(N)$, a **parabola**; the violet marker is your coil.\n\nSince $l = 4\\,d$, the long-solenoid formula is still fair (Wheeler gives $\\approx 88\\,\\mu\\text{H}$, i.e. $10\\,\\%$ less due to end effects).',
        },
        components: ['N = 200', 'Ø 10 mm', 'l = 40 mm', 'L ≈ 99 µH'],
      },
      {
        id: 'double-turns',
        pageRef: 'Ex. 2.2',
        title: { fr: 'Doubler les spires : L × 4', ar: 'مضاعفة اللفّات: L × 4', en: 'Doubling the Turns: L × 4' },
        summary: {
          fr: 'Avec 400 spires sur le même mandrin, $L$ passe de $99\\,\\mu\\text{H}$ à $395\\,\\mu\\text{H}$ : **4 fois plus**, et non 2.',
          ar: 'مع 400 لفّة على القالب نفسه تنتقل $L$ من $99\\,\\mu\\text{H}$ إلى $395\\,\\mu\\text{H}$: **أكبر بأربع مرات** وليس بمرتين.',
          en: 'With 400 turns on the same former, $L$ goes from $99\\,\\mu\\text{H}$ to $395\\,\\mu\\text{H}$: **4 times more**, not 2.',
        },
        howItWorks: {
          fr: '- Le champ $B$ double (2 fois plus de spires sur la même longueur).\n- Le flux de chaque spire double, et il y a 2 fois plus de spires qui le captent.\n- D’où $L \\propto N^2$ : $\\dfrac{400^2}{200^2} = 4$.\n\n**En pratique**, il faut un fil plus fin pour loger deux couches, ce qui **augmente la résistance** de la bobine.',
          ar: '- يتضاعف الحقل $B$ (لفّات أكثر بمرتين على الطول نفسه).\n- يتضاعف تدفق كل لفّة، ويوجد عدد لفّات مضاعف يلتقطه.\n- ومن هنا $L \\propto N^2$: $\\dfrac{400^2}{200^2} = 4$.\n\n**عملياً** يلزم سلك أرفع لوضع طبقتين، مما **يزيد مقاومة** الوشيعة.',
          en: '- The field $B$ doubles (twice as many turns over the same length).\n- Each turn’s flux doubles, and twice as many turns pick it up.\n- Hence $L \\propto N^2$: $\\dfrac{400^2}{200^2} = 4$.\n\n**In practice**, a thinner wire is needed to fit two layers, which **increases the coil’s resistance**.',
        },
        components: ['N = 400', 'Ø 10 mm', 'l = 40 mm', 'L ≈ 395 µH'],
      },
    ],
    prediction: {
      question: {
        fr: 'Vous rembobinez une self de $100\\,\\mu\\text{H}$ en gardant le même mandrin, mais avec **3 fois plus** de spires. Quelle inductance obtenez-vous ?',
        ar: 'تعيد لفّ وشيعة قيمتها $100\\,\\mu\\text{H}$ على القالب نفسه، لكن بعدد لفّات **أكبر بثلاث مرات**. ما المحاثة التي تحصل عليها؟',
        en: 'You rewind a $100\\,\\mu\\text{H}$ choke on the same former, but with **3 times more** turns. What inductance do you get?',
      },
      options: [
        { fr: '$300\\,\\mu\\text{H}$', ar: '$300\\,\\mu\\text{H}$', en: '$300\\,\\mu\\text{H}$' },
        { fr: '$900\\,\\mu\\text{H}$', ar: '$900\\,\\mu\\text{H}$', en: '$900\\,\\mu\\text{H}$' },
        { fr: '$33\\,\\mu\\text{H}$', ar: '$33\\,\\mu\\text{H}$', en: '$33\\,\\mu\\text{H}$' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : $900\\,\\mu\\text{H}$.** $L \\propto N^2$, donc $L \\times 3^2 = 9 \\times 100\\,\\mu\\text{H}$.',
        ar: '**الجواب: $900\\,\\mu\\text{H}$.** $L \\propto N^2$، إذن $L \\times 3^2 = 9 \\times 100\\,\\mu\\text{H}$.',
        en: '**Answer: $900\\,\\mu\\text{H}$.** $L \\propto N^2$, so $L \\times 3^2 = 9 \\times 100\\,\\mu\\text{H}$.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Faites bobiner aux élèves 50 puis 100 spires sur un tube PVC et mesurez au LCR-mètre : le rapport proche de 4 (un peu moins à cause des effets de bord) ancre durablement la loi en $N^2$.',
      ar: '**نصيحة تربوية.** اطلب من الطلاب لفّ 50 ثم 100 لفّة على أنبوب PVC وقِس بجهاز LCR: النسبة القريبة من 4 (أقل قليلاً بسبب تأثيرات الأطراف) ترسّخ قانون $N^2$.',
      en: '**Teaching tip.** Have students wind 50 then 100 turns on a PVC tube and measure with an LCR meter: the ratio close to 4 (slightly less due to end effects) firmly anchors the $N^2$ law.',
    },
  },

  // ------------------------------------------------------------------ 3
  {
    id: 3,
    slug: 'voltage-current',
    pageRef: 'Ch. 3 · u = L di/dt',
    title: {
      fr: 'Relation tension-courant : u = L · di/dt',
      ar: 'العلاقة بين الجهد والتيار: u = L · di/dt',
      en: 'Voltage-Current Relationship: u = L · di/dt',
    },
    subtitle: {
      fr: 'La tension aux bornes d’une bobine ne dépend **pas du courant** mais de **sa vitesse de variation** : $u = L \\dfrac{di}{dt}$. Conséquence majeure : le courant dans une bobine **ne peut pas changer instantanément**.',
      ar: 'لا يتعلّق الجهد بين طرفي الوشيعة **بالتيار** بل **بسرعة تغيّره**: $u = L \\dfrac{di}{dt}$. والنتيجة الأهم: التيار في الوشيعة **لا يمكن أن يتغيّر لحظياً**.',
      en: 'The voltage across a coil depends **not on the current** but on **how fast it changes**: $u = L \\dfrac{di}{dt}$. Major consequence: the current in a coil **cannot change instantly**.',
    },
    analogyTitle: {
      fr: 'Accélérer un volant demande un effort',
      ar: 'تسريع الحذّافة يتطلّب جهداً',
      en: 'Accelerating a Flywheel Takes Effort',
    },
    analogyText: {
      fr: 'Pour un volant, l’effort à fournir dépend de l’**accélération**, pas de la vitesse :\n\n- **vitesse constante** → aucun effort (comme $u = 0$ à courant constant) ;\n- **accélérer vite** → gros effort (grand $di/dt$, grande tension) ;\n- **freiner** → le volant pousse en sens inverse (tension négative).',
      ar: 'في الحذّافة يتعلّق الجهد المطلوب **بالتسارع** وليس بالسرعة:\n\n- **سرعة ثابتة** ← لا جهد (مثل $u = 0$ عند تيار ثابت)؛\n- **تسريع سريع** ← جهد كبير ($di/dt$ كبير، جهد كبير)؛\n- **الكبح** ← تدفع الحذّافة في الاتجاه المعاكس (جهد سالب).',
      en: 'For a flywheel, the effort needed depends on **acceleration**, not speed:\n\n- **constant speed** → no effort (like $u = 0$ at constant current);\n- **fast acceleration** → large effort (large $di/dt$, large voltage);\n- **braking** → the flywheel pushes back the other way (negative voltage).',
    },
    theory: [
      {
        fr: "### La loi fondamentale\nEn convention récepteur :\n$$u_L(t) = L \\dfrac{di}{dt}$$\nPour une rampe de courant linéaire, $\\dfrac{di}{dt} = \\dfrac{\\Delta I}{\\Delta t}$ est constant : la tension est donc **constante** pendant toute la rampe.\n\n[Exemple : courant qui monte de $0$ à $2\\,\\text{A}$ en $1\\,\\text{ms}$ dans $10\\,\\text{mH}$ : $u = 0{,}01 \\times 2\\,000 = 20\\,\\text{V}$ pendant toute la rampe.]\n\n[À retenir : la tension dépend de la **vitesse** de variation du courant, pas de sa valeur.]",
        ar: "### القانون الأساسي\nباصطلاح المستقبِل:\n$$u_L(t) = L \\dfrac{di}{dt}$$\nفي حالة تيار يتغيّر خطياً يكون $\\dfrac{di}{dt} = \\dfrac{\\Delta I}{\\Delta t}$ ثابتاً: إذن يكون الجهد **ثابتاً** طوال هذا التغيّر.\n\n[مثال : تيار يرتفع من $0$ إلى $2\\,\\text{A}$ في $1\\,\\text{ms}$ داخل $10\\,\\text{mH}$: $u = 0{,}01 \\times 2\\,000 = 20\\,\\text{V}$ طوال المنحدر.]\n\n[للتذكّر : الجهد يتعلّق **بسرعة** تغيّر التيار لا بقيمته.]",
        en: "### The fundamental law\nIn the passive-sign convention:\n$$u_L(t) = L \\dfrac{di}{dt}$$\nFor a linear current ramp, $\\dfrac{di}{dt} = \\dfrac{\\Delta I}{\\Delta t}$ is constant: the voltage is therefore **constant** throughout the ramp.\n\n[Example : current rising from $0$ to $2\\,\\text{A}$ in $1\\,\\text{ms}$ through $10\\,\\text{mH}$: $u = 0.01 \\times 2{,}000 = 20\\,\\text{V}$ for the whole ramp.]\n\n[Key point : the voltage depends on **how fast** the current changes, not its value.]",
      },
      {
        fr: "### Triangle de courant → créneau de tension\n- Courant qui **monte** : $u > 0$.\n- Courant **constant** : $u = 0$.\n- Courant qui **descend** : $u < 0$ (la bobine devient une **source**).\n\nUn courant en triangle produit donc une tension en **créneaux**. C’est exactement ce qui se passe dans une alimentation à découpage.\n\n[Exemple : dans un abaisseur $12 \\to 5\\,\\text{V}$, la self voit $+7\\,\\text{V}$ quand son courant monte et $-5\\,\\text{V}$ quand il redescend.]\n\n[À retenir : courant en triangle ↔ tension en créneaux.]",
        ar: "### مثلث التيار ← مربّعات الجهد\n- تيار **صاعد**: $u > 0$.\n- تيار **ثابت**: $u = 0$.\n- تيار **نازل**: $u < 0$ (تصبح الوشيعة **مصدراً**).\n\nإذن التيار المثلثي يُنتج جهداً على شكل **نبضات مربّعة**. وهذا بالضبط ما يحدث في مغذّية التقطيع.\n\n[مثال : في مخفّض $12 \\to 5\\,\\text{V}$ ترى الوشيعة $+7\\,\\text{V}$ عندما يرتفع تيارها و$-5\\,\\text{V}$ عندما ينخفض.]\n\n[للتذكّر : تيار مثلّثي ↔ جهد مربّع.]",
        en: "### Triangle current → square voltage\n- **Rising** current: $u > 0$.\n- **Constant** current: $u = 0$.\n- **Falling** current: $u < 0$ (the coil becomes a **source**).\n\nA triangular current therefore produces a **square-wave** voltage. That is exactly what happens in a switch-mode power supply.\n\n[Example : in a $12 \\to 5\\,\\text{V}$ buck, the inductor sees $+7\\,\\text{V}$ while its current rises and $-5\\,\\text{V}$ while it falls.]\n\n[Key point : triangle current ↔ square voltage.]",
      },
      {
        fr: "### Continuité du courant\nUn saut instantané de courant ($\\Delta t \\to 0$) exigerait une tension **infinie**. Le courant dans une bobine est donc toujours **continu** : juste après une commutation, il garde la valeur qu’il avait juste avant.\n\n[Exemple : juste avant l’ouverture d’un interrupteur, $0{,}5\\,\\text{A}$ circulent dans la bobine : juste après, toujours $0{,}5\\,\\text{A}$, par le chemin qu’ils trouvent.]\n\n[À retenir : le courant d’une bobine ne saute jamais ; sa tension, si.]",
        ar: "### استمرارية التيار\nالقفزة اللحظية للتيار ($\\Delta t \\to 0$) تتطلّب جهداً **لانهائياً**. لذلك يكون التيار في الوشيعة دائماً **مستمراً**: مباشرة بعد التبديل يحتفظ بالقيمة التي كانت له مباشرة قبله.\n\n[مثال : قبيل فتح القاطع يمرّ $0{,}5\\,\\text{A}$ في الوشيعة: وبعده مباشرة دائماً $0{,}5\\,\\text{A}$، عبر أي مسار يجده.]\n\n[للتذكّر : تيار الوشيعة لا يقفز أبداً؛ أما جهدها فيمكن.]",
        en: "### Continuity of current\nAn instantaneous jump in current ($\\Delta t \\to 0$) would require an **infinite** voltage. The current in a coil is therefore always **continuous**: just after switching, it keeps the value it had just before.\n\n[Example : just before a switch opens, $0.5\\,\\text{A}$ flows in the coil: just after, still $0.5\\,\\text{A}$, through whatever path it finds.]\n\n[Key point : a coil’s current never jumps; its voltage can.]",
      },
      {
        fr: "### Le danger de la coupure brutale\nInterrompre en $10\\,\\mu\\text{s}$ un courant de $1\\,\\text{A}$ dans $10\\,\\text{mH}$ donne :\n$$u = 10\\,\\text{mH} \\times \\dfrac{-1\\,\\text{A}}{10\\,\\mu\\text{s}} = -1\\,000\\,\\text{V}$$\nC’est cette surtension qui fait **claquer** les transistors qui commandent relais et moteurs sans diode de protection.\n\n[Exemple : avec une diode de roue libre, la même coupure reste limitée à $V_s + 0{,}7\\,\\text{V}$, soit $12{,}7\\,\\text{V}$ sur une alimentation de $12\\,\\text{V}$.]\n\n[À retenir : toute bobine commandée par un transistor a besoin d’un chemin pour son courant à la coupure.]",
        ar: "### خطر القطع المفاجئ\nقطع تيار $1\\,\\text{A}$ في وشيعة $10\\,\\text{mH}$ خلال $10\\,\\mu\\text{s}$ يعطي:\n$$u = 10\\,\\text{mH} \\times \\dfrac{-1\\,\\text{A}}{10\\,\\mu\\text{s}} = -1\\,000\\,\\text{V}$$\nهذا الجهد الزائد هو ما **يُتلف** الترانزستورات التي تتحكّم بالمرحّلات والمحرّكات دون دايود حماية.\n\n[مثال : مع دايود عجلة حرّة يبقى القطع نفسه محدوداً عند $V_s + 0{,}7\\,\\text{V}$، أي $12{,}7\\,\\text{V}$ على تغذية $12\\,\\text{V}$.]\n\n[للتذكّر : كل وشيعة يتحكّم فيها ترانزستور تحتاج مساراً لتيارها عند القطع.]",
        en: "### The danger of an abrupt cut-off\nInterrupting $1\\,\\text{A}$ in $10\\,\\text{mH}$ within $10\\,\\mu\\text{s}$ gives:\n$$u = 10\\,\\text{mH} \\times \\dfrac{-1\\,\\text{A}}{10\\,\\mu\\text{s}} = -1\\,000\\,\\text{V}$$\nThis overvoltage is what **kills** the transistors driving relays and motors without a protection diode.\n\n[Example : with a flyback diode, the same turn-off is clamped to $V_s + 0.7\\,\\text{V}$, i.e. $12.7\\,\\text{V}$ on a $12\\,\\text{V}$ supply.]\n\n[Key point : every transistor-driven coil needs a path for its current at turn-off.]",
      },
    ],
    formula: '$u_L = L \\dfrac{di}{dt} \\quad \\cdot \\quad \\dfrac{di}{dt} = \\dfrac{\\Delta I}{\\Delta t} \\quad \\cdot \\quad i(0^+) = i(0^-)$',
    formulaVars: [
      { symbol: '$u_L$', meaning: { fr: 'Tension aux bornes de la bobine', ar: 'الجهد بين طرفي الوشيعة', en: 'Voltage across the coil' }, unit: '$\\text{V}$' },
      { symbol: '$di/dt$', meaning: { fr: 'Vitesse de variation du courant', ar: 'سرعة تغيّر التيار', en: 'Rate of change of current' }, unit: '$\\text{A/s}$' },
      { symbol: '$L$', meaning: { fr: 'Inductance', ar: 'المحاثة', en: 'Inductance' }, unit: '$\\text{H}$' },
    ],
    examples: [
      {
        id: 'didt-ramp',
        pageRef: 'Ex. 3.1',
        title: { fr: 'Rampe de 1 A en 2 ms dans 10 mH', ar: 'تغيّر خطي بمقدار 1 A خلال 2 ms في 10 mH', en: '1 A Ramp in 2 ms Through 10 mH' },
        summary: {
          fr: 'Le courant monte de $0$ à $1\\,\\text{A}$ en $2\\,\\text{ms}$ puis redescend en $2\\,\\text{ms}$ : la bobine présente $+5\\,\\text{V}$ puis $-5\\,\\text{V}$, et $0\\,\\text{V}$ entre les impulsions.',
          ar: 'يصعد التيار من $0$ إلى $1\\,\\text{A}$ خلال $2\\,\\text{ms}$ ثم ينزل خلال $2\\,\\text{ms}$: تُظهر الوشيعة $+5\\,\\text{V}$ ثم $-5\\,\\text{V}$، و$0\\,\\text{V}$ بين النبضات.',
          en: 'The current rises from $0$ to $1\\,\\text{A}$ in $2\\,\\text{ms}$ then falls back in $2\\,\\text{ms}$: the coil shows $+5\\,\\text{V}$ then $-5\\,\\text{V}$, and $0\\,\\text{V}$ between pulses.',
        },
        howItWorks: {
          fr: '1. **Montée.** $\\dfrac{di}{dt} = \\dfrac{1\\,\\text{A}}{2\\,\\text{ms}} = 500\\,\\text{A/s}$, donc $u = 0{,}01 \\times 500 = +5\\,\\text{V}$.\n2. **Descente.** Même pente en sens inverse : $u = -5\\,\\text{V}$.\n3. **Palier à zéro.** Le courant ne varie pas : $u = 0\\,\\text{V}$.\n\nSur l’oscilloscope, le **triangle** orange (courant) produit des **créneaux** violets (tension). Réduisez le temps de montée : la tension grimpe d’autant.',
          ar: '1. **الصعود.** $\\dfrac{di}{dt} = \\dfrac{1\\,\\text{A}}{2\\,\\text{ms}} = 500\\,\\text{A/s}$، إذن $u = 0.01 \\times 500 = +5\\,\\text{V}$.\n2. **النزول.** الميل نفسه في الاتجاه المعاكس: $u = -5\\,\\text{V}$.\n3. **الاستقرار عند الصفر.** التيار لا يتغيّر: $u = 0\\,\\text{V}$.\n\nعلى راسم الإشارة يُنتج **المثلث** البرتقالي (التيار) **نبضات مربّعة** بنفسجية (الجهد). قلّل زمن الصعود: يرتفع الجهد بالقدر نفسه.',
          en: '1. **Rise.** $\\dfrac{di}{dt} = \\dfrac{1\\,\\text{A}}{2\\,\\text{ms}} = 500\\,\\text{A/s}$, so $u = 0.01 \\times 500 = +5\\,\\text{V}$.\n2. **Fall.** Same slope in reverse: $u = -5\\,\\text{V}$.\n3. **Zero plateau.** The current does not change: $u = 0\\,\\text{V}$.\n\nOn the scope, the orange **triangle** (current) produces violet **square pulses** (voltage). Shorten the rise time: the voltage climbs accordingly.',
        },
        components: ['L = 10 mH', 'ΔI = 1 A', 't_r = 2 ms', 't_f = 2 ms'],
      },
      {
        id: 'didt-abrupt',
        pageRef: 'Ex. 3.2',
        title: { fr: 'Coupure en 10 µs : −1 000 V', ar: 'قطع خلال 10 µs: −1000 V', en: 'Cut-off in 10 µs: −1,000 V' },
        summary: {
          fr: 'La même bobine, mais un interrupteur coupe le courant en $10\\,\\mu\\text{s}$ : la pente est 200 fois plus raide et la tension atteint $-1\\,000\\,\\text{V}$.',
          ar: 'الوشيعة نفسها، لكن قاطعاً يقطع التيار خلال $10\\,\\mu\\text{s}$: الميل أشدّ بمئتي مرة ويبلغ الجهد $-1\\,000\\,\\text{V}$.',
          en: 'The same coil, but a switch cuts the current in $10\\,\\mu\\text{s}$: the slope is 200 times steeper and the voltage reaches $-1,000\\,\\text{V}$.',
        },
        howItWorks: {
          fr: '- $\\dfrac{di}{dt} = \\dfrac{-1\\,\\text{A}}{10\\,\\mu\\text{s}} = -100\\,000\\,\\text{A/s}$.\n- $u = 0{,}01 \\times (-100\\,000) = -1\\,000\\,\\text{V}$.\n\nC’est le principe de la **bobine d’allumage** automobile (plusieurs dizaines de kV) et de l’étincelle aux contacts d’un interrupteur. Dans un circuit électronique, c’est un **danger** que l’on neutralise avec une diode de roue libre.',
          ar: '- $\\dfrac{di}{dt} = \\dfrac{-1\\,\\text{A}}{10\\,\\mu\\text{s}} = -100\\,000\\,\\text{A/s}$.\n- $u = 0.01 \\times (-100\\,000) = -1\\,000\\,\\text{V}$.\n\nوهذا مبدأ **وشيعة الإشعال** في السيارات (عشرات الكيلوفولت) والشرارة عند ملامسات القاطع. أما في الدارة الإلكترونية فهو **خطر** نعالجه بدايود الحماية.',
          en: '- $\\dfrac{di}{dt} = \\dfrac{-1\\,\\text{A}}{10\\,\\mu\\text{s}} = -100,000\\,\\text{A/s}$.\n- $u = 0.01 \\times (-100,000) = -1,000\\,\\text{V}$.\n\nThis is the principle of the car **ignition coil** (tens of kV) and of the spark at a switch’s contacts. In an electronic circuit it is a **hazard**, neutralised with a flyback diode.',
        },
        components: ['L = 10 mH', 'ΔI = 1 A', 't_f = 10 µs', 'u ≈ −1 kV'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans une bobine de $2\\,\\text{mH}$, le courant passe de $0$ à $3\\,\\text{A}$ en $1\\,\\text{ms}$ à vitesse constante. Quelle tension mesure-t-on pendant la montée ?',
        ar: 'في وشيعة $2\\,\\text{mH}$ ينتقل التيار من $0$ إلى $3\\,\\text{A}$ خلال $1\\,\\text{ms}$ بسرعة ثابتة. ما الجهد المقيس أثناء الصعود؟',
        en: 'In a $2\\,\\text{mH}$ coil, the current goes from $0$ to $3\\,\\text{A}$ in $1\\,\\text{ms}$ at a constant rate. What voltage is measured during the rise?',
      },
      options: [
        { fr: '$6\\,\\text{mV}$', ar: '$6\\,\\text{mV}$', en: '$6\\,\\text{mV}$' },
        { fr: '$6\\,\\text{V}$, constante pendant la montée', ar: '$6\\,\\text{V}$، ثابت طوال الصعود', en: '$6\\,\\text{V}$, constant during the rise' },
        { fr: 'Une tension qui croît de $0$ à $6\\,\\text{V}$', ar: 'جهد يزداد من $0$ إلى $6\\,\\text{V}$', en: 'A voltage rising from $0$ to $6\\,\\text{V}$' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : $6\\,\\text{V}$ constants.** $u = L \\dfrac{\\Delta I}{\\Delta t} = 0{,}002 \\times \\dfrac{3}{0{,}001} = 6\\,\\text{V}$. La pente étant constante, la tension l’est aussi ; elle ne « suit » pas le courant.',
        ar: '**الجواب: $6\\,\\text{V}$ ثابتة.** $u = L \\dfrac{\\Delta I}{\\Delta t} = 0.002 \\times \\dfrac{3}{0.001} = 6\\,\\text{V}$. بما أن الميل ثابت فالجهد ثابت أيضاً؛ إنه لا «يتبع» التيار.',
        en: '**Answer: a constant $6\\,\\text{V}$.** $u = L \\dfrac{\\Delta I}{\\Delta t} = 0.002 \\times \\dfrac{3}{0.001} = 6\\,\\text{V}$. The slope being constant, so is the voltage; it does not “follow” the current.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Comparez avec le condensateur ($i = C\\,du/dt$) : les deux lois sont **duales**. Au GBF, injectez un triangle dans une bobine en série avec une petite résistance de mesure et observez le créneau à l’oscilloscope.',
      ar: '**نصيحة تربوية.** قارن مع المكثف ($i = C\\,du/dt$): القانونان **متقابلان**. باستعمال مولّد الإشارات أدخل إشارة مثلثية في وشيعة موصولة على التوالي بمقاومة قياس صغيرة ولاحظ الإشارة المربّعة على راسم الإشارة.',
      en: '**Teaching tip.** Compare with the capacitor ($i = C\\,du/dt$): the two laws are **duals**. With a function generator, inject a triangle into a coil in series with a small sense resistor and watch the square wave on the scope.',
    },
  },

  // ------------------------------------------------------------------ 4
  {
    id: 4,
    slug: 'stored-energy',
    pageRef: 'Ch. 4 · Énergie',
    title: {
      fr: 'Énergie stockée dans une bobine : W = ½ L I²',
      ar: 'الطاقة المخزّنة في الوشيعة: W = ½ L I²',
      en: 'Energy Stored in an Inductor: W = ½ L I²',
    },
    subtitle: {
      fr: 'Une bobine parcourue par un courant stocke une énergie **magnétique** $W = \\tfrac{1}{2} L I^2$. Elle la restitue dès que le courant diminue, ce qui peut produire de **très hautes tensions**.',
      ar: 'الوشيعة التي يمرّ فيها تيار تختزن طاقة **مغناطيسية** $W = \\tfrac{1}{2} L I^2$. وتعيدها بمجرد أن ينقص التيار، مما قد يُنتج **جهوداً عالية جداً**.',
      en: 'A coil carrying a current stores **magnetic** energy $W = \\tfrac{1}{2} L I^2$. It gives it back as soon as the current decreases, which can produce **very high voltages**.',
    },
    analogyTitle: {
      fr: 'L’énergie cinétique du volant',
      ar: 'الطاقة الحركية للحذّافة',
      en: 'The Flywheel’s Kinetic Energy',
    },
    analogyText: {
      fr: 'Un volant lancé stocke $\\tfrac{1}{2} J \\omega^2$ ; une bobine stocke $\\tfrac{1}{2} L I^2$ : même forme mathématique.\n\n- Doubler la vitesse **quadruple** l’énergie.\n- Pour arrêter le volant, il faut **dissiper** cette énergie quelque part (frein, frottement).\n\nPour la bobine, ce « frein » est une résistance, une diode… ou une étincelle.',
      ar: 'الحذّافة المنطلقة تختزن $\\tfrac{1}{2} J \\omega^2$؛ والوشيعة تختزن $\\tfrac{1}{2} L I^2$: الصيغة الرياضية نفسها.\n\n- مضاعفة السرعة **تضاعف الطاقة أربع مرات**.\n- لإيقاف الحذّافة يجب **تبديد** هذه الطاقة في مكان ما (مكبح، احتكاك).\n\nبالنسبة للوشيعة يكون هذا «المكبح» مقاومة أو دايوداً… أو شرارة.',
      en: 'A spinning flywheel stores $\\tfrac{1}{2} J \\omega^2$; a coil stores $\\tfrac{1}{2} L I^2$: the same mathematical form.\n\n- Doubling the speed **quadruples** the energy.\n- To stop the flywheel, this energy must be **dissipated** somewhere (brake, friction).\n\nFor the coil, this “brake” is a resistor, a diode… or a spark.',
    },
    theory: [
      {
        fr: "### D’où vient la formule\nPendant l’établissement du courant, la source fournit la puissance $p = u \\cdot i = L\\,i\\,\\dfrac{di}{dt}$. En intégrant de $0$ à $I$ :\n$$W = \\int_0^I L\\,i\\,di = \\tfrac{1}{2} L I^2$$\n\n[Exemple : $L = 10\\,\\text{mH}$ parcourue par $2\\,\\text{A}$ : $W = 0{,}5 \\times 0{,}01 \\times 4 = 20\\,\\text{mJ}$.]\n\n[À retenir : $W = \\tfrac12 L I^2$ : courant ×2 → énergie ×4.]",
        ar: "### من أين تأتي الصيغة\nأثناء نشوء التيار يقدّم المصدر القدرة $p = u \\cdot i = L\\,i\\,\\dfrac{di}{dt}$. وبالمكاملة من $0$ إلى $I$:\n$$W = \\int_0^I L\\,i\\,di = \\tfrac{1}{2} L I^2$$\n\n[مثال : $L = 10\\,\\text{mH}$ يمرّ فيها $2\\,\\text{A}$: $W = 0{,}5 \\times 0{,}01 \\times 4 = 20\\,\\text{mJ}$.]\n\n[للتذكّر : $W = \\tfrac12 L I^2$: التيار ×2 ← الطاقة ×4.]",
        en: "### Where the formula comes from\nWhile the current builds up, the source supplies the power $p = u \\cdot i = L\\,i\\,\\dfrac{di}{dt}$. Integrating from $0$ to $I$:\n$$W = \\int_0^I L\\,i\\,di = \\tfrac{1}{2} L I^2$$\n\n[Example : $L = 10\\,\\text{mH}$ carrying $2\\,\\text{A}$: $W = 0.5 \\times 0.01 \\times 4 = 20\\,\\text{mJ}$.]\n\n[Key point : $W = \\tfrac12 L I^2$: current ×2 → energy ×4.]",
      },
      {
        fr: "### Une énergie stockée dans le champ\nL’énergie ne réside pas dans le cuivre mais dans le **champ magnétique** (et, dans une bobine à noyau, surtout dans son **entrefer**). Une bobine idéale ne dissipe rien : elle **emprunte** l’énergie puis la **rend**.\n\n[Exemple : en alternatif, une bobine idéale absorbe puis rend son énergie deux fois par période, sans chauffer.]\n\n[À retenir : l’énergie est dans le champ ; dans une bobine à noyau, surtout dans l’entrefer.]",
        ar: "### طاقة مخزّنة في الحقل\nلا توجد الطاقة في النحاس بل في **الحقل المغناطيسي** (وفي الوشيعة ذات النواة توجد خاصة في **الفجوة الهوائية**). الوشيعة المثالية لا تبدّد شيئاً: إنها **تستعير** الطاقة ثم **تعيدها**.\n\n[مثال : في المتناوب تمتصّ الوشيعة المثالية طاقتها ثم تعيدها مرّتين في كل دور دون أن تسخن.]\n\n[للتذكّر : الطاقة في الحقل؛ وفي الوشيعة ذات النواة، أساساً في الفجوة الهوائية.]",
        en: "### Energy stored in the field\nThe energy does not sit in the copper but in the **magnetic field** (and, in a cored coil, mostly in its **air gap**). An ideal coil dissipates nothing: it **borrows** the energy and then **returns** it.\n\n[Example : in AC, an ideal coil takes in and gives back its energy twice per cycle, without heating.]\n\n[Key point : the energy is in the field; in a cored coil, mostly in the air gap.]",
      },
      {
        fr: "### Restitution dans une résistance\nSi l’on ouvre le circuit en laissant une résistance $R$ aux bornes de la bobine, le courant continue d’y circuler : il part de $I$ (continuité !) et décroît avec $\\tau = L/R$. La tension initiale vaut $u_R = R \\cdot I$ : **plus $R$ est grande, plus le pic est élevé**.\n\n[Exemple : $1\\,\\text{A}$ dans $10\\,\\text{mH}$, ouverture sur $100\\,\\Omega$ : pic de $100\\,\\text{V}$ et $\\tau = 100\\,\\mu\\text{s}$ ; sur $1\\,\\text{k}\\Omega$ : $1\\,000\\,\\text{V}$ et $\\tau = 10\\,\\mu\\text{s}$.]\n\n[À retenir : à la coupure, la bobine impose son courant : c’est la résistance qui fixe la tension.]",
        ar: "### تفريغ الطاقة في مقاومة\nإذا فُتحت الدارة مع ترك مقاومة $R$ بين طرفي الوشيعة، يستمر التيار في المرور فيها: ينطلق من $I$ (الاستمرارية!) ويتناقص بثابت زمن $\\tau = L/R$. الجهد الابتدائي $u_R = R \\cdot I$: **كلما كبرت $R$ ارتفعت الذروة**.\n\n[مثال : $1\\,\\text{A}$ في $10\\,\\text{mH}$ مع فتح على $100\\,\\Omega$: ذروة $100\\,\\text{V}$ و$\\tau = 100\\,\\mu\\text{s}$؛ وعلى $1\\,\\text{k}\\Omega$: $1\\,000\\,\\text{V}$ و$\\tau = 10\\,\\mu\\text{s}$.]\n\n[للتذكّر : عند القطع تفرض الوشيعة تيارها: والمقاومة هي التي تحدّد الجهد.]",
        en: "### Release into a resistor\nIf the circuit is opened while leaving a resistor $R$ across the coil, the current keeps flowing through it: it starts at $I$ (continuity!) and decays with $\\tau = L/R$. The initial voltage is $u_R = R \\cdot I$: **the larger $R$, the higher the peak**.\n\n[Example : $1\\,\\text{A}$ in $10\\,\\text{mH}$, opened into $100\\,\\Omega$: a $100\\,\\text{V}$ peak and $\\tau = 100\\,\\mu\\text{s}$; into $1\\,\\text{k}\\Omega$: $1{,}000\\,\\text{V}$ and $\\tau = 10\\,\\mu\\text{s}$.]\n\n[Key point : at turn-off the coil sets the current: the resistance sets the voltage.]",
      },
      {
        fr: "### Ordres de grandeur\n- Self CMS $10\\,\\mu\\text{H}$ à $2\\,\\text{A}$ : $20\\,\\mu\\text{J}$ (rechargée $500\\,000$ fois par seconde dans un convertisseur).\n- Bobine d’allumage $\\approx 5\\,\\text{mH}$ à $6\\,\\text{A}$ : $\\approx 90\\,\\text{mJ}$, suffisant pour une étincelle de bougie.\n\nUne bobine stocke peu d’énergie par rapport à une batterie, mais peut la libérer **très vite**.\n\n[À retenir : peu d’énergie, mais libérée très vite : idéal pour la transférer par petits paquets, très souvent.]",
        ar: "### مقادير نموذجية\n- وشيعة CMS قيمتها $10\\,\\mu\\text{H}$ عند $2\\,\\text{A}$: $20\\,\\mu\\text{J}$ (تُعاد تعبئتها $500\\,000$ مرة في الثانية في المحوّل).\n- وشيعة إشعال $\\approx 5\\,\\text{mH}$ عند $6\\,\\text{A}$: $\\approx 90\\,\\text{mJ}$، تكفي لشرارة شمعة الاحتراق.\n\nتخزّن الوشيعة طاقة قليلة مقارنة بالبطارية، لكنها تستطيع تحريرها **بسرعة كبيرة**.\n\n[للتذكّر : طاقة قليلة لكنها تُحرَّر بسرعة كبيرة: مثالية لنقلها في دفعات صغيرة ومتكرّرة جداً.]",
        en: "### Orders of magnitude\n- $10\\,\\mu\\text{H}$ SMD choke at $2\\,\\text{A}$: $20\\,\\mu\\text{J}$ (refilled $500,000$ times per second in a converter).\n- Ignition coil $\\approx 5\\,\\text{mH}$ at $6\\,\\text{A}$: $\\approx 90\\,\\text{mJ}$, enough for a spark-plug spark.\n\nA coil stores little energy compared with a battery, but can release it **very fast**.\n\n[Key point : little energy, but released very fast: ideal for moving it in small, very frequent packets.]",
      },
    ],
    formula: '$W = \\tfrac{1}{2} L I^2 \\quad \\cdot \\quad u_R(0^+) = R \\cdot I \\quad \\cdot \\quad \\tau = \\dfrac{L}{R}$',
    formulaVars: [
      { symbol: '$W$', meaning: { fr: 'Énergie magnétique stockée', ar: 'الطاقة المغناطيسية المخزّنة', en: 'Stored magnetic energy' }, unit: '$\\text{J}$' },
      { symbol: '$I$', meaning: { fr: 'Courant dans la bobine (effet au carré)', ar: 'التيار في الوشيعة (تأثير تربيعي)', en: 'Coil current (squared effect)' }, unit: '$\\text{A}$' },
      { symbol: '$\\tau$', meaning: { fr: 'Durée caractéristique de restitution', ar: 'المدة المميّزة للتفريغ', en: 'Characteristic release time' }, unit: '$\\text{s}$' },
    ],
    examples: [
      {
        id: 'energy-store',
        pageRef: 'Ex. 4.1',
        title: { fr: '10 mH à 2 A : 20 mJ stockés', ar: '10 mH عند 2 A: تخزين 20 mJ', en: '10 mH at 2 A: 20 mJ Stored' },
        summary: {
          fr: '$W = \\tfrac{1}{2} \\times 0{,}01 \\times 2^2 = 20\\,\\text{mJ}$. La courbe $W(I)$ est une **parabole** : à $4\\,\\text{A}$, on stockerait $80\\,\\text{mJ}$.',
          ar: '$W = \\tfrac{1}{2} \\times 0.01 \\times 2^2 = 20\\,\\text{mJ}$. المنحنى $W(I)$ **قطع مكافئ**: عند $4\\,\\text{A}$ نخزّن $80\\,\\text{mJ}$.',
          en: '$W = \\tfrac{1}{2} \\times 0.01 \\times 2^2 = 20\\,\\text{mJ}$. The $W(I)$ curve is a **parabola**: at $4\\,\\text{A}$, $80\\,\\text{mJ}$ would be stored.',
        },
        howItWorks: {
          fr: '1. **Calcul.** $W = \\tfrac{1}{2} L I^2 = 0{,}5 \\times 10\\,\\text{mH} \\times (2\\,\\text{A})^2 = 20\\,\\text{mJ}$.\n2. **Effet du courant.** Déplacez le curseur $I$ : l’énergie suit la parabole. Doubler le courant **quadruple** l’énergie.\n3. **Restitution.** Avec $R = 10\\,\\Omega$ en décharge, le pic n’est que de $20\\,\\text{V}$ et la restitution dure $\\approx 5\\,\\text{ms}$.',
          ar: '1. **الحساب.** $W = \\tfrac{1}{2} L I^2 = 0.5 \\times 10\\,\\text{mH} \\times (2\\,\\text{A})^2 = 20\\,\\text{mJ}$.\n2. **تأثير التيار.** حرّك مؤشر $I$: تتبع الطاقة القطع المكافئ. مضاعفة التيار **تضاعف** الطاقة **أربع مرات**.\n3. **التفريغ.** مع $R = 10\\,\\Omega$ للتفريغ لا تتجاوز الذروة $20\\,\\text{V}$ ويدوم التفريغ $\\approx 5\\,\\text{ms}$.',
          en: '1. **Calculation.** $W = \\tfrac{1}{2} L I^2 = 0.5 \\times 10\\,\\text{mH} \\times (2\\,\\text{A})^2 = 20\\,\\text{mJ}$.\n2. **Effect of current.** Move the $I$ slider: the energy follows the parabola. Doubling the current **quadruples** the energy.\n3. **Release.** With $R = 10\\,\\Omega$ for discharge, the peak is only $20\\,\\text{V}$ and the release lasts $\\approx 5\\,\\text{ms}$.',
        },
        components: ['L = 10 mH', 'I = 2 A', 'R = 10 Ω', 'W = 20 mJ'],
      },
      {
        id: 'energy-release',
        pageRef: 'Ex. 4.2',
        title: { fr: 'Décharge dans 1 kΩ : pic de 500 V', ar: 'التفريغ في 1 kΩ: ذروة 500 V', en: 'Release Into 1 kΩ: a 500 V Peak' },
        summary: {
          fr: 'Une bobine de $100\\,\\text{mH}$ à $0{,}5\\,\\text{A}$ ($12{,}5\\,\\text{mJ}$) est déchargée dans $1\\,\\text{k}\\Omega$ : la tension bondit à $500\\,\\text{V}$, mais tout est terminé en $0{,}5\\,\\text{ms}$.',
          ar: 'وشيعة $100\\,\\text{mH}$ عند $0.5\\,\\text{A}$ ($12.5\\,\\text{mJ}$) تُفرَّغ في $1\\,\\text{k}\\Omega$: يقفز الجهد إلى $500\\,\\text{V}$، لكن كل شيء ينتهي خلال $0.5\\,\\text{ms}$.',
          en: 'A $100\\,\\text{mH}$ coil at $0.5\\,\\text{A}$ ($12.5\\,\\text{mJ}$) is released into $1\\,\\text{k}\\Omega$: the voltage jumps to $500\\,\\text{V}$, but it is all over within $0.5\\,\\text{ms}$.',
        },
        howItWorks: {
          fr: '- **Continuité** : juste après l’ouverture, $i = 0{,}5\\,\\text{A}$ traverse la résistance, donc $u = 1\\,000 \\times 0{,}5 = 500\\,\\text{V}$.\n- **Durée** : $\\tau = \\dfrac{0{,}1}{1\\,000} = 100\\,\\mu\\text{s}$ ; après $5\\tau = 0{,}5\\,\\text{ms}$, le courant est quasi nul.\n- **Bilan** : l’aire sous $R\\,i^2$ vaut exactement les $12{,}5\\,\\text{mJ}$ stockés.\n\nAugmentez $R$ : la décharge devient plus **brève** mais plus **violente**.',
          ar: '- **الاستمرارية**: مباشرة بعد الفتح يعبر $i = 0.5\\,\\text{A}$ المقاومة، إذن $u = 1\\,000 \\times 0.5 = 500\\,\\text{V}$.\n- **المدة**: $\\tau = \\dfrac{0.1}{1\\,000} = 100\\,\\mu\\text{s}$؛ بعد $5\\tau = 0.5\\,\\text{ms}$ يصبح التيار شبه معدوم.\n- **الحصيلة**: المساحة تحت $R\\,i^2$ تساوي تماماً $12.5\\,\\text{mJ}$ المخزّنة.\n\nزِد $R$: يصبح التفريغ **أقصر** لكن **أعنف**.',
          en: '- **Continuity**: just after opening, $i = 0.5\\,\\text{A}$ flows through the resistor, so $u = 1,000 \\times 0.5 = 500\\,\\text{V}$.\n- **Duration**: $\\tau = \\dfrac{0.1}{1,000} = 100\\,\\mu\\text{s}$; after $5\\tau = 0.5\\,\\text{ms}$, the current is practically zero.\n- **Balance**: the area under $R\\,i^2$ equals exactly the $12.5\\,\\text{mJ}$ stored.\n\nIncrease $R$: the release becomes **shorter** but more **violent**.',
        },
        components: ['L = 100 mH', 'I = 0.5 A', 'R = 1 kΩ', 'u_max = 500 V'],
      },
    ],
    prediction: {
      question: {
        fr: 'Une bobine stocke $8\\,\\text{mJ}$ à $1\\,\\text{A}$. Quelle énergie stocke-t-elle à $3\\,\\text{A}$ (sans saturation) ?',
        ar: 'تخزّن وشيعة $8\\,\\text{mJ}$ عند $1\\,\\text{A}$. ما الطاقة التي تخزّنها عند $3\\,\\text{A}$ (دون تشبّع)؟',
        en: 'A coil stores $8\\,\\text{mJ}$ at $1\\,\\text{A}$. How much energy does it store at $3\\,\\text{A}$ (no saturation)?',
      },
      options: [
        { fr: '$24\\,\\text{mJ}$', ar: '$24\\,\\text{mJ}$', en: '$24\\,\\text{mJ}$' },
        { fr: '$72\\,\\text{mJ}$', ar: '$72\\,\\text{mJ}$', en: '$72\\,\\text{mJ}$' },
        { fr: '$8\\,\\text{mJ}$, l’énergie dépend seulement de L', ar: '$8\\,\\text{mJ}$، الطاقة تتعلّق بـ L فقط', en: '$8\\,\\text{mJ}$, energy depends only on L' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : $72\\,\\text{mJ}$.** $W \\propto I^2$ : $8\\,\\text{mJ} \\times 3^2 = 72\\,\\text{mJ}$.',
        ar: '**الجواب: $72\\,\\text{mJ}$.** $W \\propto I^2$: $8\\,\\text{mJ} \\times 3^2 = 72\\,\\text{mJ}$.',
        en: '**Answer: $72\\,\\text{mJ}$.** $W \\propto I^2$: $8\\,\\text{mJ} \\times 3^2 = 72\\,\\text{mJ}$.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Expérience classique : une lampe néon (amorçage $\\approx 90\\,\\text{V}$) en parallèle sur une bobine de transformateur alimentée par une pile de $4{,}5\\,\\text{V}$. À l’ouverture, le néon **flashe** : preuve que l’énergie stockée crée une tension bien supérieure à celle de la pile.',
      ar: '**نصيحة تربوية.** تجربة كلاسيكية: مصباح نيون (جهد إشعال $\\approx 90\\,\\text{V}$) على التوازي مع ملفّ محوّل تغذّيه بطارية $4.5\\,\\text{V}$. عند الفتح **يومض** النيون: دليل على أن الطاقة المخزّنة تُنشئ جهداً أعلى بكثير من جهد البطارية.',
      en: '**Teaching tip.** Classic experiment: a neon lamp (strike voltage $\\approx 90\\,\\text{V}$) in parallel with a transformer winding powered by a $4.5\\,\\text{V}$ battery. When opened, the neon **flashes**: proof that the stored energy creates a voltage far above the battery’s.',
    },
  },

  // ------------------------------------------------------------------ 5
  {
    id: 5,
    slug: 'inductive-reactance',
    pageRef: 'Ch. 5 · Réactance',
    title: {
      fr: 'Réactance inductive et comportement en alternatif',
      ar: 'المفاعلة الحثية والسلوك في التيار المتناوب',
      en: 'Inductive Reactance and AC Behaviour',
    },
    subtitle: {
      fr: 'En sinusoïdal, la bobine oppose au courant une **réactance** $X_L = 2\\pi f L$ qui **croît avec la fréquence**. Le courant y est en **retard de 90°** sur la tension.',
      ar: 'في النظام الجيبي تعارض الوشيعة التيار **بمفاعلة** $X_L = 2\\pi f L$ **تزداد مع التردد**. ويكون التيار فيها **متأخراً بـ 90°** عن الجهد.',
      en: 'In sinusoidal operation, the coil opposes the current with a **reactance** $X_L = 2\\pi f L$ that **grows with frequency**. The current lags the voltage **by 90°**.',
    },
    analogyTitle: {
      fr: 'Secouer un volant d’avant en arrière',
      ar: 'هزّ حذّافة ذهاباً وإياباً',
      en: 'Shaking a Flywheel Back and Forth',
    },
    analogyText: {
      fr: 'Essayez de faire tourner un volant lourd **alternativement** dans un sens puis dans l’autre.\n\n- Lentement : il suit sans peine.\n- Rapidement : il n’a **pas le temps** de prendre de la vitesse, il bouge à peine.\n\nPlus la fréquence est élevée, plus la bobine « résiste ». Et le volant est toujours **en retard** sur la poussée.',
      ar: 'حاول تدوير حذّافة ثقيلة **بالتناوب** في اتجاه ثم في الاتجاه الآخر.\n\n- ببطء: تتبعك دون عناء.\n- بسرعة: **لا يتّسع لها الوقت** لتكتسب سرعة، فبالكاد تتحرّك.\n\nكلما ارتفع التردد «قاومت» الوشيعة أكثر. وتكون الحذّافة دائماً **متأخرة** عن الدفع.',
      en: 'Try turning a heavy flywheel **alternately** one way then the other.\n\n- Slowly: it follows easily.\n- Quickly: it has **no time** to pick up speed and barely moves.\n\nThe higher the frequency, the more the coil “resists”. And the flywheel always **lags** behind the push.',
    },
    theory: [
      {
        fr: "### La réactance $X_L$\nAvec $i(t) = I\\sqrt{2}\\sin(\\omega t)$, la loi $u = L\\,di/dt$ donne $u(t) = L\\omega I \\sqrt{2}\\cos(\\omega t)$. Le rapport des amplitudes est :\n$$X_L = L\\omega = 2\\pi f L \\quad (\\Omega)$$\nEn continu ($f = 0$), $X_L = 0$ : la bobine est un fil.\n\n[Exemple : $L = 10\\,\\text{mH}$ : $X_L = 3{,}14\\,\\Omega$ à $50\\,\\text{Hz}$, mais $628\\,\\Omega$ à $10\\,\\text{kHz}$.]\n\n[À retenir : fréquence ×10 → réactance ×10 : l’inverse du condensateur.]",
        ar: "### المفاعلة $X_L$\nمع $i(t) = I\\sqrt{2}\\sin(\\omega t)$ يعطي القانون $u = L\\,di/dt$ العلاقة $u(t) = L\\omega I \\sqrt{2}\\cos(\\omega t)$. ونسبة السعتين هي:\n$$X_L = L\\omega = 2\\pi f L \\quad (\\Omega)$$\nفي المستمر ($f = 0$) يكون $X_L = 0$: الوشيعة مجرّد سلك.\n\n[مثال : $L = 10\\,\\text{mH}$: $X_L = 3{,}14\\,\\Omega$ عند $50\\,\\text{Hz}$، لكن $628\\,\\Omega$ عند $10\\,\\text{kHz}$.]\n\n[للتذكّر : التردّد ×10 ← المفاعلة ×10: عكس المكثّف.]",
        en: "### The reactance $X_L$\nWith $i(t) = I\\sqrt{2}\\sin(\\omega t)$, the law $u = L\\,di/dt$ gives $u(t) = L\\omega I \\sqrt{2}\\cos(\\omega t)$. The ratio of amplitudes is:\n$$X_L = L\\omega = 2\\pi f L \\quad (\\Omega)$$\nAt DC ($f = 0$), $X_L = 0$: the coil is a wire.\n\n[Example : $L = 10\\,\\text{mH}$: $X_L = 3.14\\,\\Omega$ at $50\\,\\text{Hz}$, but $628\\,\\Omega$ at $10\\,\\text{kHz}$.]\n\n[Key point : frequency ×10 → reactance ×10: the opposite of a capacitor.]",
      },
      {
        fr: "### Déphasage de 90°\n$\\cos$ est en **avance d’un quart de période** sur $\\sin$ : la tension est en avance de $90^\\circ$ sur le courant (ou le courant en **retard**). En notation complexe : $\\underline{Z}_L = jL\\omega$.\n\n[Exemple : à $50\\,\\text{Hz}$ (période $20\\,\\text{ms}$), le courant d’une bobine idéale atteint son maximum $5\\,\\text{ms}$ après la tension.]\n\n[À retenir : bobine : courant en retard ; condensateur : courant en avance.]",
        ar: "### فرق طور قدره 90°\nالدالة $\\cos$ **متقدّمة بربع دور** على $\\sin$: يتقدّم الجهد بـ $90^\\circ$ على التيار (أو يتأخّر التيار). وبالترميز العقدي: $\\underline{Z}_L = jL\\omega$.\n\n[مثال : عند $50\\,\\text{Hz}$ (دور $20\\,\\text{ms}$) يبلغ تيار الوشيعة المثالية أقصاه بعد الجهد بـ $5\\,\\text{ms}$.]\n\n[للتذكّر : الوشيعة: التيار متأخّر؛ المكثّف: التيار متقدّم.]",
        en: "### 90° phase shift\n$\\cos$ **leads** $\\sin$ by a quarter period: the voltage leads the current by $90^\\circ$ (the current **lags**). In complex notation: $\\underline{Z}_L = jL\\omega$.\n\n[Example : at $50\\,\\text{Hz}$ ($20\\,\\text{ms}$ period), an ideal coil’s current peaks $5\\,\\text{ms}$ after the voltage.]\n\n[Key point : inductor: current lags; capacitor: current leads.]",
      },
      {
        fr: "### Circuit R-L série\nLes tensions $U_R$ et $U_L$ sont à $90^\\circ$ : elles s’additionnent **vectoriellement** (Pythagore), pas arithmétiquement :\n$$|Z| = \\sqrt{R^2 + X_L^2} \\qquad \\varphi = \\arctan\\dfrac{X_L}{R}$$\nÀ la fréquence $f_c = \\dfrac{R}{2\\pi L}$, on a $X_L = R$ et $\\varphi = 45^\\circ$.\n\n[Exemple : $R = X_L = 100\\,\\Omega$ : $|Z| = 141\\,\\Omega$ et $\\varphi = 45°$ ; avec $L = 10\\,\\text{mH}$, cela se produit à $f_c \\approx 1{,}6\\,\\text{kHz}$.]\n\n[À retenir : des tensions déphasées s’additionnent comme les côtés d’un triangle rectangle.]",
        ar: "### دارة R-L على التوالي\nالجهدان $U_R$ و$U_L$ متعامدان بزاوية $90^\\circ$: يُجمعان **شعاعياً** (فيثاغورس) وليس حسابياً:\n$$|Z| = \\sqrt{R^2 + X_L^2} \\qquad \\varphi = \\arctan\\dfrac{X_L}{R}$$\nعند التردد $f_c = \\dfrac{R}{2\\pi L}$ يكون $X_L = R$ و$\\varphi = 45^\\circ$.\n\n[مثال : $R = X_L = 100\\,\\Omega$: $|Z| = 141\\,\\Omega$ و$\\varphi = 45°$؛ ومع $L = 10\\,\\text{mH}$ يحدث ذلك عند $f_c \\approx 1{,}6\\,\\text{kHz}$.]\n\n[للتذكّر : الجهود المتعامدة تُجمع كضلعي مثلث قائم.]",
        en: "### Series R-L circuit\n$U_R$ and $U_L$ are $90^\\circ$ apart: they add **as vectors** (Pythagoras), not arithmetically:\n$$|Z| = \\sqrt{R^2 + X_L^2} \\qquad \\varphi = \\arctan\\dfrac{X_L}{R}$$\nAt the frequency $f_c = \\dfrac{R}{2\\pi L}$, $X_L = R$ and $\\varphi = 45^\\circ$.\n\n[Example : $R = X_L = 100\\,\\Omega$: $|Z| = 141\\,\\Omega$ and $\\varphi = 45°$; with $L = 10\\,\\text{mH}$ this happens at $f_c \\approx 1.6\\,\\text{kHz}$.]\n\n[Key point : phase-shifted voltages add like the sides of a right triangle.]",
      },
      {
        fr: "### Pas de puissance active\nUne bobine idéale absorbe de l’énergie pendant un quart de période et la **rend** au suivant : sa puissance moyenne est **nulle**. Elle consomme seulement de la puissance **réactive** $Q = X_L I^2$ (en $\\text{var}$).\n\n[Exemple : $1\\,\\text{A}$ efficace dans $X_L = 100\\,\\Omega$ : $Q = 100\\,\\text{var}$, mais $0\\,\\text{W}$ consommé.]\n\n[À retenir : le réactif circule sans être consommé, mais il charge quand même les câbles.]",
        ar: "### لا قدرة فعّالة\nتمتصّ الوشيعة المثالية الطاقة خلال ربع دور و**تعيدها** في الربع التالي: قدرتها المتوسطة **معدومة**. ولا تستهلك إلا قدرة **ردّية** $Q = X_L I^2$ (بالـ $\\text{var}$).\n\n[مثال : $1\\,\\text{A}$ فعّال في $X_L = 100\\,\\Omega$: $Q = 100\\,\\text{var}$، لكن $0\\,\\text{W}$ مستهلكة.]\n\n[للتذكّر : القدرة الردّية تدور دون أن تُستهلك، لكنها تُحمّل الكابلات مع ذلك.]",
        en: "### No active power\nAn ideal coil absorbs energy for a quarter period and **returns** it the next: its average power is **zero**. It only draws **reactive** power $Q = X_L I^2$ (in $\\text{var}$).\n\n[Example : $1\\,\\text{A}$ RMS in $X_L = 100\\,\\Omega$: $Q = 100\\,\\text{var}$, but $0\\,\\text{W}$ used.]\n\n[Key point : reactive power circulates without being used, but it still loads the cables.]",
      },
    ],
    formula: '$X_L = 2\\pi f L \\quad \\cdot \\quad |Z| = \\sqrt{R^2 + X_L^2} \\quad \\cdot \\quad \\varphi = \\arctan\\dfrac{X_L}{R}$',
    formulaVars: [
      { symbol: '$X_L$', meaning: { fr: 'Réactance inductive (∝ f)', ar: 'المفاعلة الحثية (∝ f)', en: 'Inductive reactance (∝ f)' }, unit: '$\\Omega$' },
      { symbol: '$|Z|$', meaning: { fr: 'Impédance du circuit R-L', ar: 'ممانعة دارة R-L', en: 'R-L circuit impedance' }, unit: '$\\Omega$' },
      { symbol: '$\\varphi$', meaning: { fr: 'Retard du courant sur la tension', ar: 'تأخّر التيار عن الجهد', en: 'Current lag behind the voltage' }, unit: '$^\\circ$' },
    ],
    examples: [
      {
        id: 'xl-mains',
        pageRef: 'Ex. 5.1',
        title: { fr: '100 mH sur 12 V / 50 Hz', ar: '100 mH على 12 V / 50 Hz', en: '100 mH on 12 V / 50 Hz' },
        summary: {
          fr: 'À $50\\,\\text{Hz}$, $X_L = 31{,}4\\,\\Omega$. Avec $R = 10\\,\\Omega$ en série, $|Z| = 33\\,\\Omega$, $I = 364\\,\\text{mA}$ et le courant est en retard de $72^\\circ$.',
          ar: 'عند $50\\,\\text{Hz}$ تكون $X_L = 31.4\\,\\Omega$. ومع $R = 10\\,\\Omega$ على التوالي $|Z| = 33\\,\\Omega$ و$I = 364\\,\\text{mA}$ ويتأخّر التيار بـ $72^\\circ$.',
          en: 'At $50\\,\\text{Hz}$, $X_L = 31.4\\,\\Omega$. With $R = 10\\,\\Omega$ in series, $|Z| = 33\\,\\Omega$, $I = 364\\,\\text{mA}$ and the current lags by $72^\\circ$.',
        },
        howItWorks: {
          fr: '1. $X_L = 2\\pi \\times 50 \\times 0{,}1 = 31{,}4\\,\\Omega$.\n2. $|Z| = \\sqrt{10^2 + 31{,}4^2} = 33{,}0\\,\\Omega$.\n3. $I = \\dfrac{12}{33{,}0} = 364\\,\\text{mA}$.\n4. $\\varphi = \\arctan(31{,}4/10) = 72{,}3^\\circ$.\n\n**Contrôle** : $U_R = 3{,}64\\,\\text{V}$ et $U_L = 11{,}4\\,\\text{V}$ ; leur somme arithmétique ($15\\,\\text{V}$) dépasse $12\\,\\text{V}$, mais $\\sqrt{3{,}64^2 + 11{,}4^2} = 12\\,\\text{V}$.',
          ar: '1. $X_L = 2\\pi \\times 50 \\times 0.1 = 31.4\\,\\Omega$.\n2. $|Z| = \\sqrt{10^2 + 31.4^2} = 33.0\\,\\Omega$.\n3. $I = \\dfrac{12}{33.0} = 364\\,\\text{mA}$.\n4. $\\varphi = \\arctan(31.4/10) = 72.3^\\circ$.\n\n**تحقّق**: $U_R = 3.64\\,\\text{V}$ و$U_L = 11.4\\,\\text{V}$؛ مجموعهما الحسابي ($15\\,\\text{V}$) يتجاوز $12\\,\\text{V}$، لكن $\\sqrt{3.64^2 + 11.4^2} = 12\\,\\text{V}$.',
          en: '1. $X_L = 2\\pi \\times 50 \\times 0.1 = 31.4\\,\\Omega$.\n2. $|Z| = \\sqrt{10^2 + 31.4^2} = 33.0\\,\\Omega$.\n3. $I = \\dfrac{12}{33.0} = 364\\,\\text{mA}$.\n4. $\\varphi = \\arctan(31.4/10) = 72.3^\\circ$.\n\n**Check**: $U_R = 3.64\\,\\text{V}$ and $U_L = 11.4\\,\\text{V}$; their arithmetic sum ($15\\,\\text{V}$) exceeds $12\\,\\text{V}$, but $\\sqrt{3.64^2 + 11.4^2} = 12\\,\\text{V}$.',
        },
        components: ['L = 100 mH', 'R = 10 Ω', '12 V~ 50 Hz'],
      },
      {
        id: 'xl-frequency',
        pageRef: 'Ex. 5.2',
        title: { fr: 'X_L en fonction de f : 1 mH de 10 Hz à 1 MHz', ar: 'X_L بدلالة f: 1 mH من 10 Hz إلى 1 MHz', en: 'X_L Versus f: 1 mH From 10 Hz to 1 MHz' },
        summary: {
          fr: 'Une self de $1\\,\\text{mH}$ vaut $0{,}06\\,\\Omega$ à $10\\,\\text{Hz}$, $63\\,\\Omega$ à $10\\,\\text{kHz}$ et $6{,}3\\,\\text{k}\\Omega$ à $1\\,\\text{MHz}$ : elle **laisse passer le continu et bloque la HF**.',
          ar: 'وشيعة $1\\,\\text{mH}$ تساوي $0.06\\,\\Omega$ عند $10\\,\\text{Hz}$ و$63\\,\\Omega$ عند $10\\,\\text{kHz}$ و$6.3\\,\\text{k}\\Omega$ عند $1\\,\\text{MHz}$: إنها **تمرّر المستمر وتحجب الترددات العالية**.',
          en: 'A $1\\,\\text{mH}$ choke is $0.06\\,\\Omega$ at $10\\,\\text{Hz}$, $63\\,\\Omega$ at $10\\,\\text{kHz}$ and $6.3\\,\\text{k}\\Omega$ at $1\\,\\text{MHz}$: it **passes DC and blocks RF**.',
        },
        howItWorks: {
          fr: '- Le graphe log-log montre une **droite** de pente 1 : $X_L$ décuple quand $f$ décuple.\n- La ligne pointillée orange est $R = 47\\,\\Omega$ : elles se croisent à $f_c = \\dfrac{47}{2\\pi \\times 0{,}001} \\approx 7{,}5\\,\\text{kHz}$.\n- À $10\\,\\text{kHz}$ : $X_L = 62{,}8\\,\\Omega$, $|Z| = 78{,}5\\,\\Omega$, $I = 63{,}7\\,\\text{mA}$ sous $5\\,\\text{V}$.\n\nC’est le principe du **filtre passe-bas R-L** et des selfs d’arrêt HF.',
          ar: '- يُظهر البيان اللوغاريتمي **خطاً مستقيماً** ميله 1: تتضاعف $X_L$ عشر مرات عندما يتضاعف $f$ عشر مرات.\n- الخط البرتقالي المتقطّع هو $R = 47\\,\\Omega$: يتقاطعان عند $f_c = \\dfrac{47}{2\\pi \\times 0.001} \\approx 7.5\\,\\text{kHz}$.\n- عند $10\\,\\text{kHz}$: $X_L = 62.8\\,\\Omega$ و$|Z| = 78.5\\,\\Omega$ و$I = 63.7\\,\\text{mA}$ تحت $5\\,\\text{V}$.\n\nوهذا مبدأ **مرشح الترددات المنخفضة R-L** ووشائع حجب الترددات العالية.',
          en: '- The log-log graph shows a **straight line** of slope 1: $X_L$ goes up tenfold when $f$ does.\n- The orange dashed line is $R = 47\\,\\Omega$: they cross at $f_c = \\dfrac{47}{2\\pi \\times 0.001} \\approx 7.5\\,\\text{kHz}$.\n- At $10\\,\\text{kHz}$: $X_L = 62.8\\,\\Omega$, $|Z| = 78.5\\,\\Omega$, $I = 63.7\\,\\text{mA}$ at $5\\,\\text{V}$.\n\nThis is the principle of the **R-L low-pass filter** and of RF chokes.',
        },
        components: ['L = 1 mH', 'R = 47 Ω', '5 V~', 'f = 10 kHz'],
      },
    ],
    prediction: {
      question: {
        fr: 'Une bobine présente $X_L = 100\\,\\Omega$ à $1\\,\\text{kHz}$. Que vaut sa réactance à $5\\,\\text{kHz}$ ?',
        ar: 'وشيعة مفاعلتها $X_L = 100\\,\\Omega$ عند $1\\,\\text{kHz}$. كم تساوي مفاعلتها عند $5\\,\\text{kHz}$؟',
        en: 'A coil has $X_L = 100\\,\\Omega$ at $1\\,\\text{kHz}$. What is its reactance at $5\\,\\text{kHz}$?',
      },
      options: [
        { fr: '$20\\,\\Omega$', ar: '$20\\,\\Omega$', en: '$20\\,\\Omega$' },
        { fr: '$500\\,\\Omega$', ar: '$500\\,\\Omega$', en: '$500\\,\\Omega$' },
        { fr: '$2\\,500\\,\\Omega$', ar: '$2\\,500\\,\\Omega$', en: '$2,500\\,\\Omega$' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : $500\\,\\Omega$.** $X_L$ est **proportionnelle** à $f$ (et non à $f^2$) : $100 \\times 5 = 500\\,\\Omega$. C’est l’inverse du condensateur, dont $X_C = 1/(2\\pi f C)$ diminue.',
        ar: '**الجواب: $500\\,\\Omega$.** $X_L$ **تتناسب طردياً** مع $f$ (وليس مع $f^2$): $100 \\times 5 = 500\\,\\Omega$. وهذا عكس المكثف الذي تتناقص مفاعلته $X_C = 1/(2\\pi f C)$.',
        en: '**Answer: $500\\,\\Omega$.** $X_L$ is **proportional** to $f$ (not to $f^2$): $100 \\times 5 = 500\\,\\Omega$. It is the opposite of a capacitor, whose $X_C = 1/(2\\pi f C)$ decreases.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Faites construire le diagramme de Fresnel : $\\vec{U_R}$ horizontal, $\\vec{U_L}$ vertical. Les élèves voient immédiatement pourquoi les tensions efficaces ne s’additionnent pas et d’où vient $\\varphi$.',
      ar: '**نصيحة تربوية.** اطلب من الطلاب رسم مخطط فرينل: $\\vec{U_R}$ أفقي و$\\vec{U_L}$ عمودي. يرون فوراً لماذا لا تُجمع الجهود الفعّالة حسابياً ومن أين تأتي $\\varphi$.',
      en: '**Teaching tip.** Have students draw the phasor (Fresnel) diagram: $\\vec{U_R}$ horizontal, $\\vec{U_L}$ vertical. They immediately see why RMS voltages do not add arithmetically and where $\\varphi$ comes from.',
    },
  },

  // ------------------------------------------------------------------ 6
  {
    id: 6,
    slug: 'series-parallel',
    pageRef: 'Ch. 6 · Associations',
    title: {
      fr: 'Associations série et parallèle de bobines',
      ar: 'تركيب الوشائع على التوالي وعلى التوازي',
      en: 'Series and Parallel Combinations of Inductors',
    },
    subtitle: {
      fr: 'Sans couplage magnétique entre elles, les bobines s’associent **comme des résistances** : elles s’**additionnent en série** et suivent la **loi des inverses en parallèle**.',
      ar: 'في غياب اقتران مغناطيسي بينها تُركّب الوشائع **مثل المقاومات**: **تُجمع على التوالي** وتخضع **لقانون المقلوبات على التوازي**.',
      en: 'With no magnetic coupling between them, inductors combine **like resistors**: they **add in series** and follow the **reciprocal law in parallel**.',
    },
    analogyTitle: {
      fr: 'Des volants sur un même arbre ou sur des arbres séparés',
      ar: 'حذّافات على محور واحد أو على محاور منفصلة',
      en: 'Flywheels on One Shaft or on Separate Shafts',
    },
    analogyText: {
      fr: '- **En série**, tout le débit passe par chaque roue : c’est comme fixer plusieurs volants **sur le même arbre**, les inerties s’additionnent.\n- **En parallèle**, le débit se partage entre plusieurs roues indépendantes : l’ensemble démarre **plus facilement** que la plus légère seule.',
      ar: '- **على التوالي** يمرّ التدفق كله عبر كل دولاب: كأننا نثبّت عدة حذّافات **على المحور نفسه**، فتُجمع العطالات.\n- **على التوازي** يتوزّع التدفق على عدة دواليب مستقلة: تنطلق المجموعة **بسهولة أكبر** من أخفّ دولاب وحده.',
      en: '- **In series**, the entire flow passes through each wheel: like fixing several flywheels **on the same shaft**, the inertias add up.\n- **In parallel**, the flow is shared between independent wheels: the whole set starts **more easily** than the lightest one alone.',
    },
    theory: [
      {
        fr: "### En série : même courant\nLe même courant $i$ traverse chaque bobine, donc toutes ont le même $di/dt$. Les tensions s’additionnent :\n$$u = (L_1 + L_2)\\dfrac{di}{dt} \\Rightarrow L_{eq} = L_1 + L_2 \\ (+ L_3)$$\n\n[Exemple : $10\\,\\text{mH} + 22\\,\\text{mH} = 32\\,\\text{mH}$.]\n\n[À retenir : en série, les inductances s’additionnent, comme les résistances.]",
        ar: "### على التوالي: التيار نفسه\nيعبر التيار نفسه $i$ كل وشيعة، فلها جميعاً $di/dt$ نفسه. وتُجمع الجهود:\n$$u = (L_1 + L_2)\\dfrac{di}{dt} \\Rightarrow L_{eq} = L_1 + L_2 \\ (+ L_3)$$\n\n[مثال : $10\\,\\text{mH} + 22\\,\\text{mH} = 32\\,\\text{mH}$.]\n\n[للتذكّر : على التوالي تُجمع المحاثات كالمقاومات.]",
        en: "### In series: same current\nThe same current $i$ flows through every coil, so all have the same $di/dt$. The voltages add:\n$$u = (L_1 + L_2)\\dfrac{di}{dt} \\Rightarrow L_{eq} = L_1 + L_2 \\ (+ L_3)$$\n\n[Example : $10\\,\\text{mH} + 22\\,\\text{mH} = 32\\,\\text{mH}$.]\n\n[Key point : in series, inductances add, like resistors.]",
      },
      {
        fr: "### En parallèle : même tension\nToutes les bobines voient la même tension $u$ : $\\dfrac{di_k}{dt} = \\dfrac{u}{L_k}$. Les courants s’additionnent :\n$$\\dfrac{1}{L_{eq}} = \\dfrac{1}{L_1} + \\dfrac{1}{L_2} \\ \\left(+ \\dfrac{1}{L_3}\\right)$$\n$L_{eq}$ est toujours **plus petite que la plus petite** bobine.\n\n[Exemple : $10 \\parallel 10\\,\\text{mH} = 5\\,\\text{mH}$ ; $10 \\parallel 40\\,\\text{mH} = 8\\,\\text{mH}$.]\n\n[À retenir : en parallèle, même règle que les résistances : « produit sur somme » pour deux.]",
        ar: "### على التوازي: الجهد نفسه\nترى كل الوشائع الجهد نفسه $u$: $\\dfrac{di_k}{dt} = \\dfrac{u}{L_k}$. وتُجمع التيارات:\n$$\\dfrac{1}{L_{eq}} = \\dfrac{1}{L_1} + \\dfrac{1}{L_2} \\ \\left(+ \\dfrac{1}{L_3}\\right)$$\nتكون $L_{eq}$ دائماً **أصغر من أصغر** وشيعة.\n\n[مثال : $10 \\parallel 10\\,\\text{mH} = 5\\,\\text{mH}$؛ $10 \\parallel 40\\,\\text{mH} = 8\\,\\text{mH}$.]\n\n[للتذكّر : على التوازي نفس قاعدة المقاومات: « الجداء على المجموع » لاثنتين.]",
        en: "### In parallel: same voltage\nAll coils see the same voltage $u$: $\\dfrac{di_k}{dt} = \\dfrac{u}{L_k}$. The currents add:\n$$\\dfrac{1}{L_{eq}} = \\dfrac{1}{L_1} + \\dfrac{1}{L_2} \\ \\left(+ \\dfrac{1}{L_3}\\right)$$\n$L_{eq}$ is always **smaller than the smallest** coil.\n\n[Example : $10 \\parallel 10\\,\\text{mH} = 5\\,\\text{mH}$; $10 \\parallel 40\\,\\text{mH} = 8\\,\\text{mH}$.]\n\n[Key point : in parallel, same rule as resistors: “product over sum” for two.]",
      },
      {
        fr: "### Partage des tensions et des courants\n- **Série** : la tension se partage **proportionnellement** à $L_k$ : $u_k = u \\cdot L_k / L_{eq}$.\n- **Parallèle** : le courant se partage en **inverse** de $L_k$ : la plus petite bobine prend le plus de courant.\n\n[Exemple : $10$ et $30\\,\\text{mH}$ en série sous $8\\,\\text{V}$ : $2\\,\\text{V}$ sur la première, $6\\,\\text{V}$ sur la seconde.]\n\n[À retenir : série : la grosse bobine prend la grosse tension ; parallèle : la petite prend le gros courant.]",
        ar: "### تقاسم الجهود والتيارات\n- **على التوالي**: يتوزّع الجهد **بالتناسب** مع $L_k$: $u_k = u \\cdot L_k / L_{eq}$.\n- **على التوازي**: يتوزّع التيار **عكسياً** مع $L_k$: الوشيعة الأصغر تأخذ التيار الأكبر.\n\n[مثال : $10$ و$30\\,\\text{mH}$ على التوالي تحت $8\\,\\text{V}$: $2\\,\\text{V}$ على الأولى و$6\\,\\text{V}$ على الثانية.]\n\n[للتذكّر : توالي: الوشيعة الكبيرة تأخذ الجهد الكبير؛ توازي: الصغيرة تأخذ التيار الكبير.]",
        en: "### Sharing voltages and currents\n- **Series**: the voltage is shared **in proportion** to $L_k$: $u_k = u \\cdot L_k / L_{eq}$.\n- **Parallel**: the current is shared **inversely** to $L_k$: the smallest coil takes the most current.\n\n[Example : $10$ and $30\\,\\text{mH}$ in series across $8\\,\\text{V}$: $2\\,\\text{V}$ on the first, $6\\,\\text{V}$ on the second.]\n\n[Key point : series: the big coil takes the big voltage; parallel: the small one takes the big current.]",
      },
      {
        fr: "### Attention au couplage\nCes formules supposent que les bobines **ne s’influencent pas** (éloignées ou à angle droit). Si leurs champs se mélangent, il faut ajouter la mutuelle : $L_{eq} = L_1 + L_2 \\pm 2M$ en série (chapitre 7).\n\n[Note pédagogique : en parallèle, de petites différences de résistance $R_{DC}$ déséquilibrent fortement le partage du courant continu.]\n\n[Exemple : $L_1 = L_2 = 10\\,\\text{mH}$ en série avec $M = 5\\,\\text{mH}$ : $30\\,\\text{mH}$ si les champs s’ajoutent, $10\\,\\text{mH}$ s’ils s’opposent.]\n\n[À retenir : pour des bobines indépendantes, éloignez-les ou croisez leurs axes à $90°$.]",
        ar: "### انتبه إلى الاقتران\nتفترض هذه الصيغ أن الوشائع **لا يؤثّر بعضها في بعض** (متباعدة أو متعامدة). وإذا تداخلت حقولها وجب إضافة المحاثة المتبادلة: $L_{eq} = L_1 + L_2 \\pm 2M$ على التوالي (الفصل 7).\n\n[ملاحظة تربوية : على التوازي تُخلّ فروق صغيرة في المقاومة $R_{DC}$ بتوزيع التيار المستمر بشدة.]\n\n[مثال : $L_1 = L_2 = 10\\,\\text{mH}$ على التوالي مع $M = 5\\,\\text{mH}$: $30\\,\\text{mH}$ إذا تجمّعت الحقول، و$10\\,\\text{mH}$ إذا تعاكست.]\n\n[للتذكّر : لوشائع مستقلّة، أبعدها أو اجعل محاورها متعامدة.]",
        en: "### Beware of coupling\nThese formulas assume the coils **do not influence each other** (far apart or at right angles). If their fields mix, the mutual inductance must be added: $L_{eq} = L_1 + L_2 \\pm 2M$ in series (chapter 7).\n\n[Teaching note: in parallel, small differences in $R_{DC}$ strongly unbalance the DC current sharing.]\n\n[Example : $L_1 = L_2 = 10\\,\\text{mH}$ in series with $M = 5\\,\\text{mH}$: $30\\,\\text{mH}$ if the fields add, $10\\,\\text{mH}$ if they oppose.]\n\n[Key point : for independent coils, space them apart or set their axes at $90°$.]",
      },
    ],
    formula: '$L_{série} = L_1 + L_2 + L_3 \\quad \\cdot \\quad \\dfrac{1}{L_{//}} = \\dfrac{1}{L_1} + \\dfrac{1}{L_2} + \\dfrac{1}{L_3} \\quad \\cdot \\quad L \\parallel L = \\dfrac{L}{2}$',
    formulaVars: [
      { symbol: '$L_{eq}$', meaning: { fr: 'Inductance équivalente', ar: 'المحاثة المكافئة', en: 'Equivalent inductance' }, unit: '$\\text{mH}$' },
      { symbol: '$u_k / u$', meaning: { fr: 'Part de tension (série)', ar: 'حصة الجهد (توالي)', en: 'Voltage share (series)' }, unit: '$\\%$' },
      { symbol: '$i_k / i$', meaning: { fr: 'Part de courant (parallèle)', ar: 'حصة التيار (توازي)', en: 'Current share (parallel)' }, unit: '$\\%$' },
    ],
    examples: [
      {
        id: 'series-2',
        pageRef: 'Ex. 6.1',
        title: { fr: '10 mH + 22 mH en série = 32 mH', ar: '10 mH + 22 mH على التوالي = 32 mH', en: '10 mH + 22 mH in Series = 32 mH' },
        summary: {
          fr: 'Deux selfs en série donnent $32\\,\\text{mH}$. La self de $22\\,\\text{mH}$ reçoit $69\\,\\%$ de la tension totale.',
          ar: 'وشيعتان على التوالي تعطيان $32\\,\\text{mH}$. وتتلقّى وشيعة $22\\,\\text{mH}$ نسبة $69\\,\\%$ من الجهد الكلي.',
          en: 'Two chokes in series give $32\\,\\text{mH}$. The $22\\,\\text{mH}$ choke receives $69\\,\\%$ of the total voltage.',
        },
        howItWorks: {
          fr: '1. $L_{eq} = 10 + 22 = 32\\,\\text{mH}$.\n2. Même $di/dt$ partout, donc $u_1 / u = 10/32 = 31\\,\\%$ et $u_2 / u = 22/32 = 69\\,\\%$.\n3. Le graphe montre que $L_{eq}$ croît **linéairement** avec $L_2$ et reste toujours au-dessus de $L_1$ (pointillés).',
          ar: '1. $L_{eq} = 10 + 22 = 32\\,\\text{mH}$.\n2. $di/dt$ نفسه في كل مكان، إذن $u_1 / u = 10/32 = 31\\,\\%$ و$u_2 / u = 22/32 = 69\\,\\%$.\n3. يُظهر البيان أن $L_{eq}$ تزداد **خطياً** مع $L_2$ وتبقى دائماً فوق $L_1$ (الخط المتقطّع).',
          en: '1. $L_{eq} = 10 + 22 = 32\\,\\text{mH}$.\n2. Same $di/dt$ everywhere, so $u_1 / u = 10/32 = 31\\,\\%$ and $u_2 / u = 22/32 = 69\\,\\%$.\n3. The graph shows that $L_{eq}$ grows **linearly** with $L_2$ and always stays above $L_1$ (dashed).',
        },
        components: ['L₁ = 10 mH', 'L₂ = 22 mH', 'L_eq = 32 mH'],
      },
      {
        id: 'parallel-2',
        pageRef: 'Ex. 6.2',
        title: { fr: '10 mH // 10 mH = 5 mH', ar: '10 mH // 10 mH = 5 mH', en: '10 mH // 10 mH = 5 mH' },
        summary: {
          fr: 'Deux bobines identiques en parallèle divisent l’inductance par 2 et **se partagent le courant à 50/50** : on double ainsi le courant admissible.',
          ar: 'وشيعتان متماثلتان على التوازي تقسمان المحاثة على 2 و**تتقاسمان التيار مناصفة**: وهكذا يتضاعف التيار المسموح به.',
          en: 'Two identical coils in parallel halve the inductance and **share the current 50/50**: this doubles the allowable current.',
        },
        howItWorks: {
          fr: '- $L_{eq} = \\dfrac{10 \\times 10}{10 + 10} = 5\\,\\text{mH}$.\n- Chaque bobine porte la moitié du courant.\n- Sur le graphe, $L_{eq}$ **plafonne** sous $L_1$ quand $L_2$ augmente : même une bobine énorme en parallèle ne dépasse jamais $L_1$.',
          ar: '- $L_{eq} = \\dfrac{10 \\times 10}{10 + 10} = 5\\,\\text{mH}$.\n- تحمل كل وشيعة نصف التيار.\n- على البيان **تبقى** $L_{eq}$ **تحت** $L_1$ عندما تزداد $L_2$: حتى وشيعة ضخمة على التوازي لا تتجاوز أبداً $L_1$.',
          en: '- $L_{eq} = \\dfrac{10 \\times 10}{10 + 10} = 5\\,\\text{mH}$.\n- Each coil carries half the current.\n- On the graph, $L_{eq}$ **levels off** below $L_1$ as $L_2$ grows: even a huge coil in parallel never exceeds $L_1$.',
        },
        components: ['L₁ = 10 mH', 'L₂ = 10 mH', 'L_eq = 5 mH'],
      },
      {
        id: 'parallel-3',
        pageRef: 'Ex. 6.3',
        title: { fr: 'Trois bobines en parallèle (10, 22, 47 mH)', ar: 'ثلاث وشائع على التوازي (10، 22، 47 mH)', en: 'Three Coils in Parallel (10, 22, 47 mH)' },
        summary: {
          fr: '$\\dfrac{1}{L_{eq}} = \\dfrac{1}{10} + \\dfrac{1}{22} + \\dfrac{1}{47}$, soit $L_{eq} \\approx 6{,}0\\,\\text{mH}$. La bobine de $10\\,\\text{mH}$ prend $60\\,\\%$ du courant.',
          ar: '$\\dfrac{1}{L_{eq}} = \\dfrac{1}{10} + \\dfrac{1}{22} + \\dfrac{1}{47}$، أي $L_{eq} \\approx 6.0\\,\\text{mH}$. وتأخذ وشيعة $10\\,\\text{mH}$ نسبة $60\\,\\%$ من التيار.',
          en: '$\\dfrac{1}{L_{eq}} = \\dfrac{1}{10} + \\dfrac{1}{22} + \\dfrac{1}{47}$, i.e. $L_{eq} \\approx 6.0\\,\\text{mH}$. The $10\\,\\text{mH}$ coil takes $60\\,\\%$ of the current.',
        },
        howItWorks: {
          fr: '1. Somme des inverses : $0{,}100 + 0{,}0455 + 0{,}0213 = 0{,}1667\\,\\text{mH}^{-1}$.\n2. $L_{eq} = 1 / 0{,}1667 = 6{,}00\\,\\text{mH}$, bien inférieure à $10\\,\\text{mH}$.\n3. Parts de courant : $6/10 = 60\\,\\%$, $6/22 = 27\\,\\%$, $6/47 = 13\\,\\%$. Total : $100\\,\\%$.',
          ar: '1. مجموع المقلوبات: $0.100 + 0.0455 + 0.0213 = 0.1667\\,\\text{mH}^{-1}$.\n2. $L_{eq} = 1 / 0.1667 = 6.00\\,\\text{mH}$، وهي أقل بكثير من $10\\,\\text{mH}$.\n3. حصص التيار: $6/10 = 60\\,\\%$ و$6/22 = 27\\,\\%$ و$6/47 = 13\\,\\%$. المجموع: $100\\,\\%$.',
          en: '1. Sum of reciprocals: $0.100 + 0.0455 + 0.0213 = 0.1667\\,\\text{mH}^{-1}$.\n2. $L_{eq} = 1 / 0.1667 = 6.00\\,\\text{mH}$, well below $10\\,\\text{mH}$.\n3. Current shares: $6/10 = 60\\,\\%$, $6/22 = 27\\,\\%$, $6/47 = 13\\,\\%$. Total: $100\\,\\%$.',
        },
        components: ['10 mH', '22 mH', '47 mH', 'L_eq ≈ 6 mH'],
      },
    ],
    prediction: {
      question: {
        fr: 'Vous placez en parallèle une bobine de $4\\,\\text{mH}$ et une de $12\\,\\text{mH}$ (sans couplage). Quelle est l’inductance équivalente ?',
        ar: 'تضع على التوازي وشيعة $4\\,\\text{mH}$ وأخرى $12\\,\\text{mH}$ (دون اقتران). ما المحاثة المكافئة؟',
        en: 'You put a $4\\,\\text{mH}$ coil in parallel with a $12\\,\\text{mH}$ one (no coupling). What is the equivalent inductance?',
      },
      options: [
        { fr: '$16\\,\\text{mH}$', ar: '$16\\,\\text{mH}$', en: '$16\\,\\text{mH}$' },
        { fr: '$8\\,\\text{mH}$', ar: '$8\\,\\text{mH}$', en: '$8\\,\\text{mH}$' },
        { fr: '$3\\,\\text{mH}$', ar: '$3\\,\\text{mH}$', en: '$3\\,\\text{mH}$' },
      ],
      correctIndex: 2,
      explanation: {
        fr: '**Réponse : $3\\,\\text{mH}$.** Produit sur somme : $\\dfrac{4 \\times 12}{4 + 12} = \\dfrac{48}{16} = 3\\,\\text{mH}$, bien inférieur à $4\\,\\text{mH}$.',
        ar: '**الجواب: $3\\,\\text{mH}$.** الضرب على الجمع: $\\dfrac{4 \\times 12}{4 + 12} = \\dfrac{48}{16} = 3\\,\\text{mH}$، وهي أقل من $4\\,\\text{mH}$.',
        en: '**Answer: $3\\,\\text{mH}$.** Product over sum: $\\dfrac{4 \\times 12}{4 + 12} = \\dfrac{48}{16} = 3\\,\\text{mH}$, well below $4\\,\\text{mH}$.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Mesurez deux bobines au LCR-mètre, en série, éloignées puis collées bout à bout dans le même sens : la valeur mesurée dépasse $L_1 + L_2$. C’est l’introduction idéale à l’inductance mutuelle.',
      ar: '**نصيحة تربوية.** قِس وشيعتين بجهاز LCR على التوالي، متباعدتين ثم ملتصقتين طرفاً لطرف في الاتجاه نفسه: القيمة المقيسة تتجاوز $L_1 + L_2$. وهذا مدخل مثالي إلى المحاثة المتبادلة.',
      en: '**Teaching tip.** Measure two coils in series with an LCR meter, far apart then placed end to end in the same direction: the measured value exceeds $L_1 + L_2$. It is the ideal introduction to mutual inductance.',
    },
  },

  // ------------------------------------------------------------------ 7
  {
    id: 7,
    slug: 'mutual-transformer',
    pageRef: 'Ch. 7 · Mutuelle',
    title: {
      fr: 'Inductance mutuelle et transformateurs',
      ar: 'المحاثة المتبادلة والمحوّلات',
      en: 'Mutual Inductance and Transformers',
    },
    subtitle: {
      fr: 'Quand le flux d’une bobine traverse une seconde bobine, une variation de courant dans la première **induit une tension** dans la seconde : c’est l’**inductance mutuelle** $M = k\\sqrt{L_1 L_2}$, base du **transformateur**.',
      ar: 'عندما يعبر تدفق وشيعة وشيعةً ثانية، يؤدّي تغيّر التيار في الأولى إلى **تحريض جهد** في الثانية: إنها **المحاثة المتبادلة** $M = k\\sqrt{L_1 L_2}$، أساس **المحوّل**.',
      en: 'When one coil’s flux passes through a second coil, a change of current in the first **induces a voltage** in the second: that is **mutual inductance** $M = k\\sqrt{L_1 L_2}$, the basis of the **transformer**.',
    },
    analogyTitle: {
      fr: 'Deux roues reliées par une courroie',
      ar: 'دولابان تربطهما سير',
      en: 'Two Wheels Linked by a Belt',
    },
    analogyText: {
      fr: 'Le primaire et le secondaire sont deux roues reliées par une **courroie** (le flux magnétique dans le noyau).\n\n- Une petite poulie motrice reliée à une grande poulie : la grande tourne **moins vite** mais avec **plus de force** (rapport de transformation).\n- Une courroie qui patine, c’est un **couplage $k < 1$** : une partie du mouvement est perdue.',
      ar: 'الملفّ الابتدائي والثانوي دولابان يربطهما **سير** (التدفق المغناطيسي في النواة).\n\n- بكرة محرّكة صغيرة موصولة ببكرة كبيرة: تدور الكبيرة **أبطأ** لكن **بقوة أكبر** (نسبة التحويل).\n- السير الذي ينزلق هو **اقتران $k < 1$**: يضيع جزء من الحركة.',
      en: 'The primary and secondary are two wheels linked by a **belt** (the magnetic flux in the core).\n\n- A small drive pulley linked to a large pulley: the large one turns **slower** but with **more force** (turns ratio).\n- A slipping belt is a **coupling $k < 1$**: part of the motion is lost.',
    },
    theory: [
      {
        fr: "### Inductance mutuelle\nUne partie du flux de la bobine 1 traverse la bobine 2. La tension induite dans la bobine 2 vaut :\n$$u_2 = M \\dfrac{di_1}{dt} \\qquad M = k\\sqrt{L_1 L_2}$$\nLe **coefficient de couplage** $k$ va de $0$ (bobines indépendantes) à $\\approx 1$ (noyau commun).\n\n[Exemple : $L_1 = L_2 = 10\\,\\text{mH}$, $k = 0{,}5$ : $M = 5\\,\\text{mH}$ ; une rampe de $1\\,\\text{A/ms}$ au primaire induit $5\\,\\text{V}$ au secondaire.]\n\n[À retenir : aucun contact électrique : c’est le flux qui transporte l’énergie.]",
        ar: "### المحاثة المتبادلة\nيعبر جزء من تدفق الوشيعة 1 الوشيعةَ 2. والجهد المتحرّض في الوشيعة 2 هو:\n$$u_2 = M \\dfrac{di_1}{dt} \\qquad M = k\\sqrt{L_1 L_2}$$\nيتراوح **معامل الاقتران** $k$ من $0$ (وشيعتان مستقلّتان) إلى $\\approx 1$ (نواة مشتركة).\n\n[مثال : $L_1 = L_2 = 10\\,\\text{mH}$ و$k = 0{,}5$: $M = 5\\,\\text{mH}$؛ ومنحدر $1\\,\\text{A/ms}$ في الأوّلي يحرّض $5\\,\\text{V}$ في الثانوي.]\n\n[للتذكّر : لا تماس كهربائي: التدفّق هو الذي ينقل الطاقة.]",
        en: "### Mutual inductance\nPart of coil 1’s flux crosses coil 2. The voltage induced in coil 2 is:\n$$u_2 = M \\dfrac{di_1}{dt} \\qquad M = k\\sqrt{L_1 L_2}$$\nThe **coupling coefficient** $k$ ranges from $0$ (independent coils) to $\\approx 1$ (common core).\n\n[Example : $L_1 = L_2 = 10\\,\\text{mH}$, $k = 0.5$: $M = 5\\,\\text{mH}$; a $1\\,\\text{A/ms}$ ramp on the primary induces $5\\,\\text{V}$ on the secondary.]\n\n[Key point : no electrical contact: the flux carries the energy.]",
      },
      {
        fr: "### Le transformateur idéal\nAvec $k = 1$, le même flux traverse chaque spire des deux enroulements. La tension par spire est identique, d’où :\n$$\\dfrac{U_2}{U_1} = \\dfrac{N_2}{N_1} = m \\qquad \\dfrac{I_2}{I_1} = \\dfrac{N_1}{N_2}$$\nLa puissance se conserve : $U_1 I_1 = U_2 I_2$. Abaisser la tension **augmente** le courant disponible.\n\n[Exemple : transformateur $230 \\to 12\\,\\text{V}$ ($m \\approx 0{,}052$) : $1\\,\\text{A}$ au secondaire ne demande qu’environ $52\\,\\text{mA}$ au primaire.]\n\n[À retenir : tension multipliée par $m$, courant divisé par $m$ : la puissance reste la même.]",
        ar: "### المحوّل المثالي\nمع $k = 1$ يعبر التدفق نفسه كل لفّة من الملفّين. فيكون الجهد لكل لفّة متماثلاً، ومنه:\n$$\\dfrac{U_2}{U_1} = \\dfrac{N_2}{N_1} = m \\qquad \\dfrac{I_2}{I_1} = \\dfrac{N_1}{N_2}$$\nتُحفظ القدرة: $U_1 I_1 = U_2 I_2$. خفض الجهد **يزيد** التيار المتاح.\n\n[مثال : محوّل $230 \\to 12\\,\\text{V}$ ($m \\approx 0{,}052$): $1\\,\\text{A}$ في الثانوي لا يتطلّب سوى نحو $52\\,\\text{mA}$ في الأوّلي.]\n\n[للتذكّر : الجهد مضروب في $m$ والتيار مقسوم على $m$: تبقى القدرة نفسها.]",
        en: "### The ideal transformer\nWith $k = 1$, the same flux passes through every turn of both windings. The voltage per turn is identical, hence:\n$$\\dfrac{U_2}{U_1} = \\dfrac{N_2}{N_1} = m \\qquad \\dfrac{I_2}{I_1} = \\dfrac{N_1}{N_2}$$\nPower is conserved: $U_1 I_1 = U_2 I_2$. Stepping the voltage down **increases** the available current.\n\n[Example : a $230 \\to 12\\,\\text{V}$ transformer ($m \\approx 0.052$): $1\\,\\text{A}$ on the secondary only needs about $52\\,\\text{mA}$ on the primary.]\n\n[Key point : voltage times $m$, current divided by $m$: the power stays the same.]",
      },
      {
        fr: "### Courant magnétisant et fuites\nMême à vide, le primaire absorbe un **courant magnétisant** $U_1 / (2\\pi f L_1)$, déphasé de $90^\\circ$. Si $k < 1$, le flux de **fuite** agit comme une bobine en série : la tension secondaire **baisse quand on charge**.\n\n[Exemple : primaire de $10\\,\\text{H}$ sur $230\\,\\text{V}$ $50\\,\\text{Hz}$ : $230 / 3\\,142 \\approx 73\\,\\text{mA}$ de courant magnétisant, même sans charge.]\n\n[À retenir : un transformateur à vide consomme du réactif, presque pas d’actif.]",
        ar: "### تيار المغنطة والتسرّب\nحتى دون حمل يمتصّ الابتدائي **تيار مغنطة** $U_1 / (2\\pi f L_1)$ متأخّراً بـ $90^\\circ$. وإذا كان $k < 1$ يعمل تدفق **التسرّب** كوشيعة على التوالي: **ينخفض الجهد الثانوي عند التحميل**.\n\n[مثال : أوّلي $10\\,\\text{H}$ على $230\\,\\text{V}$ $50\\,\\text{Hz}$: تيار ممغنط $230 / 3\\,142 \\approx 73\\,\\text{mA}$ حتى دون حمل.]\n\n[للتذكّر : المحوّل دون حمل يستهلك قدرة ردّية، وتقريباً لا قدرة فعّالة.]",
        en: "### Magnetising current and leakage\nEven with no load, the primary draws a **magnetising current** $U_1 / (2\\pi f L_1)$, $90^\\circ$ out of phase. If $k < 1$, the **leakage** flux acts like a series coil: the secondary voltage **drops under load**.\n\n[Example : a $10\\,\\text{H}$ primary on $230\\,\\text{V}$ $50\\,\\text{Hz}$: $230 / 3{,}142 \\approx 73\\,\\text{mA}$ of magnetising current, even unloaded.]\n\n[Key point : an unloaded transformer draws reactive power, almost no real power.]",
      },
      {
        fr: "### Pourquoi pas en continu\nUn transformateur ne fonctionne qu’en **régime variable** : en continu, $di_1/dt = 0$ donc $u_2 = 0$, et le primaire n’est plus limité que par sa résistance de cuivre : il **chauffe et brûle**.\n\n[Note pédagogique : les points sur le symbole indiquent les extrémités de même polarité instantanée.]\n\n[Exemple : un primaire de $50\\,\\Omega$ branché sur $230\\,\\text{V}$ continu : $4{,}6\\,\\text{A}$ et plus de $1\\,\\text{kW}$ de chaleur, il grille en quelques secondes.]\n\n[À retenir : transformateur = alternatif uniquement.]",
        ar: "### لماذا لا يعمل في المستمر\nلا يعمل المحوّل إلا في **النظام المتغيّر**: في المستمر $di_1/dt = 0$ إذن $u_2 = 0$، ولا يحدّ تيار الابتدائي إلا مقاومة النحاس: **فيسخن ويحترق**.\n\n[ملاحظة تربوية : تشير النقاط على الرمز إلى الأطراف ذات القطبية اللحظية نفسها.]\n\n[مثال : أوّلي $50\\,\\Omega$ موصول بـ $230\\,\\text{V}$ مستمر: $4{,}6\\,\\text{A}$ وأكثر من $1\\,\\text{kW}$ من الحرارة، فيحترق في ثوانٍ.]\n\n[للتذكّر : المحوّل = للمتناوب فقط.]",
        en: "### Why not on DC\nA transformer only works with **changing** signals: on DC, $di_1/dt = 0$ so $u_2 = 0$, and the primary is limited only by its copper resistance: it **overheats and burns**.\n\n[Teaching note: the dots on the symbol mark the ends with the same instantaneous polarity.]\n\n[Example : a $50\\,\\Omega$ primary on $230\\,\\text{V}$ DC: $4.6\\,\\text{A}$ and over $1\\,\\text{kW}$ of heat, it burns out in seconds.]\n\n[Key point : transformer = AC only.]",
      },
    ],
    formula: '$M = k\\sqrt{L_1 L_2} \\quad \\cdot \\quad u_2 = M \\dfrac{di_1}{dt} \\quad \\cdot \\quad \\dfrac{U_2}{U_1} = \\dfrac{N_2}{N_1} = \\dfrac{I_1}{I_2}$',
    formulaVars: [
      { symbol: '$M$', meaning: { fr: 'Inductance mutuelle', ar: 'المحاثة المتبادلة', en: 'Mutual inductance' }, unit: '$\\text{H}$' },
      { symbol: '$k$', meaning: { fr: 'Coefficient de couplage (0 à 1)', ar: 'معامل الاقتران (من 0 إلى 1)', en: 'Coupling coefficient (0 to 1)' }, unit: '—' },
      { symbol: '$m$', meaning: { fr: 'Rapport de transformation N₂/N₁', ar: 'نسبة التحويل N₂/N₁', en: 'Turns ratio N₂/N₁' }, unit: '—' },
    ],
    examples: [
      {
        id: 'transfo-step-down',
        pageRef: 'Ex. 7.1',
        title: { fr: 'Transformateur 230 V → 12 V', ar: 'محوّل 230 V ← 12 V', en: '230 V → 12 V Transformer' },
        summary: {
          fr: '1 150 spires au primaire, 60 au secondaire : $m = 0{,}052$, donc $230\\,\\text{V} \\rightarrow 12\\,\\text{V}$. Sur $10\\,\\Omega$, le secondaire fournit $1{,}2\\,\\text{A}$.',
          ar: '1150 لفّة في الابتدائي و60 في الثانوي: $m = 0.052$، إذن $230\\,\\text{V} \\rightarrow 12\\,\\text{V}$. وعلى $10\\,\\Omega$ يقدّم الثانوي $1.2\\,\\text{A}$.',
          en: '1,150 primary turns, 60 secondary turns: $m = 0.052$, so $230\\,\\text{V} \\rightarrow 12\\,\\text{V}$. Into $10\\,\\Omega$, the secondary supplies $1.2\\,\\text{A}$.',
        },
        howItWorks: {
          fr: '1. **Rapport** : $m = 60 / 1\\,150 = 0{,}0522$, donc $U_2 \\approx 230 \\times 0{,}0522 = 12{,}0\\,\\text{V}$ à vide.\n2. **En charge** ($k = 0{,}99$) : le simulateur résout les équations couplées et trouve $U_2 \\approx 11{,}9\\,\\text{V}$ : la fuite coûte peu.\n3. **Courant primaire** : $\\approx 160\\,\\text{mA}$, dont $62\\,\\text{mA}$ « utiles » ($1{,}19\\,\\text{A} \\times 0{,}052$) et le reste en courant magnétisant ($230\\,\\text{V} / (2\\pi \\cdot 50 \\cdot 5\\,\\text{H}) \\approx 146\\,\\text{mA}$, déphasé de $90^\\circ$).',
          ar: '1. **النسبة**: $m = 60 / 1\\,150 = 0.0522$، إذن $U_2 \\approx 230 \\times 0.0522 = 12.0\\,\\text{V}$ دون حمل.\n2. **تحت الحمل** ($k = 0.99$): تحلّ المحاكاة المعادلات المقترنة وتجد $U_2 \\approx 11.9\\,\\text{V}$: التسرّب لا يكلّف كثيراً.\n3. **التيار الابتدائي**: $\\approx 160\\,\\text{mA}$، منها $62\\,\\text{mA}$ «مفيدة» ($1.19\\,\\text{A} \\times 0.052$) والباقي تيار مغنطة ($230\\,\\text{V} / (2\\pi \\cdot 50 \\cdot 5\\,\\text{H}) \\approx 146\\,\\text{mA}$، متأخّر بـ $90^\\circ$).',
          en: '1. **Ratio**: $m = 60 / 1,150 = 0.0522$, so $U_2 \\approx 230 \\times 0.0522 = 12.0\\,\\text{V}$ with no load.\n2. **Under load** ($k = 0.99$): the simulator solves the coupled equations and finds $U_2 \\approx 11.9\\,\\text{V}$: leakage costs little.\n3. **Primary current**: $\\approx 160\\,\\text{mA}$, of which $62\\,\\text{mA}$ is “useful” ($1.19\\,\\text{A} \\times 0.052$) and the rest magnetising current ($230\\,\\text{V} / (2\\pi \\cdot 50 \\cdot 5\\,\\text{H}) \\approx 146\\,\\text{mA}$, $90^\\circ$ out of phase).',
        },
        components: ['N₁ = 1150', 'N₂ = 60', 'L₁ = 5 H', 'k = 0.99', 'R = 10 Ω'],
      },
      {
        id: 'mutual-coupling',
        pageRef: 'Ex. 7.2',
        title: { fr: 'Deux bobines à air faiblement couplées (k = 0,3)', ar: 'وشيعتان هوائيتان باقتران ضعيف (k = 0.3)', en: 'Two Loosely Coupled Air Coils (k = 0.3)' },
        summary: {
          fr: 'Deux bobines identiques de $100\\,\\mu\\text{H}$ posées côte à côte ($k = 0{,}3$) à $100\\,\\text{kHz}$ : le secondaire chargé par $50\\,\\Omega$ ne reçoit qu’environ $1\\,\\text{V}$ sur $5\\,\\text{V}$.',
          ar: 'وشيعتان متماثلتان $100\\,\\mu\\text{H}$ متجاورتان ($k = 0.3$) عند $100\\,\\text{kHz}$: لا يتلقّى الثانوي المحمّل بـ $50\\,\\Omega$ إلا حوالي $1\\,\\text{V}$ من $5\\,\\text{V}$.',
          en: 'Two identical $100\\,\\mu\\text{H}$ coils side by side ($k = 0.3$) at $100\\,\\text{kHz}$: the secondary loaded with $50\\,\\Omega$ receives only about $1\\,\\text{V}$ out of $5\\,\\text{V}$.',
        },
        howItWorks: {
          fr: '- $M = 0{,}3 \\times 100\\,\\mu\\text{H} = 30\\,\\mu\\text{H}$.\n- La réactance de fuite du secondaire est importante ($\\approx 60\\,\\Omega$ à $100\\,\\text{kHz}$) face à la charge de $50\\,\\Omega$ : la tension s’effondre.\n- Poussez $k$ vers $1$ : $U_2$ remonte vers $5\\,\\text{V}$.\n\nC’est la situation des **chargeurs sans fil** (Qi) : on y ajoute des condensateurs de résonance pour compenser le faible couplage.',
          ar: '- $M = 0.3 \\times 100\\,\\mu\\text{H} = 30\\,\\mu\\text{H}$.\n- مفاعلة التسرّب في الثانوي كبيرة ($\\approx 60\\,\\Omega$ عند $100\\,\\text{kHz}$) مقارنة بالحمل $50\\,\\Omega$: فينهار الجهد.\n- ادفع $k$ نحو $1$: يرتفع $U_2$ نحو $5\\,\\text{V}$.\n\nوهذه حالة **الشواحن اللاسلكية** (Qi): تُضاف إليها مكثفات رنين لتعويض الاقتران الضعيف.',
          en: '- $M = 0.3 \\times 100\\,\\mu\\text{H} = 30\\,\\mu\\text{H}$.\n- The secondary leakage reactance is large ($\\approx 60\\,\\Omega$ at $100\\,\\text{kHz}$) compared with the $50\\,\\Omega$ load: the voltage collapses.\n- Push $k$ towards $1$: $U_2$ climbs back towards $5\\,\\text{V}$.\n\nThis is the situation of **wireless chargers** (Qi): resonance capacitors are added to compensate for the weak coupling.',
        },
        components: ['L₁ = L₂ = 100 µH', 'k = 0.3', 'f = 100 kHz', 'R = 50 Ω'],
      },
    ],
    prediction: {
      question: {
        fr: 'Un transformateur idéal a $N_1 = 500$ et $N_2 = 50$. Le secondaire débite $2\\,\\text{A}$. Quel courant (hors magnétisation) circule au primaire ?',
        ar: 'محوّل مثالي له $N_1 = 500$ و$N_2 = 50$. يقدّم الثانوي $2\\,\\text{A}$. ما التيار (دون تيار المغنطة) الذي يمرّ في الابتدائي؟',
        en: 'An ideal transformer has $N_1 = 500$ and $N_2 = 50$. The secondary delivers $2\\,\\text{A}$. What current (excluding magnetising) flows in the primary?',
      },
      options: [
        { fr: '$20\\,\\text{A}$', ar: '$20\\,\\text{A}$', en: '$20\\,\\text{A}$' },
        { fr: '$2\\,\\text{A}$', ar: '$2\\,\\text{A}$', en: '$2\\,\\text{A}$' },
        { fr: '$0{,}2\\,\\text{A}$', ar: '$0.2\\,\\text{A}$', en: '$0.2\\,\\text{A}$' },
      ],
      correctIndex: 2,
      explanation: {
        fr: '**Réponse : $0{,}2\\,\\text{A}$.** $I_1 = I_2 \\cdot \\dfrac{N_2}{N_1} = 2 \\times \\dfrac{50}{500} = 0{,}2\\,\\text{A}$. Le primaire est à tension 10 fois plus haute, donc à courant 10 fois plus faible : la puissance se conserve.',
        ar: '**الجواب: $0.2\\,\\text{A}$.** $I_1 = I_2 \\cdot \\dfrac{N_2}{N_1} = 2 \\times \\dfrac{50}{500} = 0.2\\,\\text{A}$. جهد الابتدائي أعلى بعشر مرات، إذن تياره أضعف بعشر مرات: القدرة محفوظة.',
        en: '**Answer: $0.2\\,\\text{A}$.** $I_1 = I_2 \\cdot \\dfrac{N_2}{N_1} = 2 \\times \\dfrac{50}{500} = 0.2\\,\\text{A}$. The primary is at 10 times the voltage, hence 10 times less current: power is conserved.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Avec deux bobines de démonstration et un noyau en U démontable, montrez l’effet du noyau sur $k$ : sans noyau, un voyant au secondaire reste éteint ; en fermant le circuit magnétique, il s’allume franchement.',
      ar: '**نصيحة تربوية.** باستعمال وشيعتين تعليميتين ونواة على شكل U قابلة للفك، بيّن تأثير النواة على $k$: دون نواة يبقى مصباح الثانوي مطفأً؛ وعند إغلاق الدارة المغناطيسية يضيء بوضوح.',
      en: '**Teaching tip.** With two demonstration coils and a removable U core, show the core’s effect on $k$: without the core, a lamp on the secondary stays off; when the magnetic circuit is closed, it lights up brightly.',
    },
  },

  // ------------------------------------------------------------------ 8
  {
    id: 8,
    slug: 'rl-transient',
    pageRef: 'Ch. 8 · Circuit RL',
    title: {
      fr: 'Circuits RL : régime transitoire et constante τ = L/R',
      ar: 'دارات RL: النظام الانتقالي وثابت الزمن τ = L/R',
      en: 'RL Circuits: Transient Response and τ = L/R',
    },
    subtitle: {
      fr: 'À la fermeture, le courant d’un circuit RL **ne bondit pas** : il monte en exponentielle vers $E/R$ avec la constante de temps $\\tau = L/R$. Il atteint **63 %** à $t = \\tau$ et **99 %** à $5\\tau$.',
      ar: 'عند غلق الدارة لا **يقفز** تيار دارة RL: يصعد أُسّياً نحو $E/R$ بثابت زمن $\\tau = L/R$. ويبلغ **63 %** عند $t = \\tau$ و**99 %** عند $5\\tau$.',
      en: 'When switched on, the current in an RL circuit **does not jump**: it rises exponentially towards $E/R$ with the time constant $\\tau = L/R$. It reaches **63 %** at $t = \\tau$ and **99 %** at $5\\tau$.',
    },
    analogyTitle: {
      fr: 'Le volant qui prend progressivement sa vitesse',
      ar: 'الحذّافة التي تكتسب سرعتها تدريجياً',
      en: 'The Flywheel Gradually Picking Up Speed',
    },
    analogyText: {
      fr: 'Au démarrage, toute la pression de la pompe sert à **accélérer le volant** ; plus il tourne vite, plus le frottement du tuyau ($R$) consomme de pression, et moins il en reste pour accélérer.\n\nLa vitesse s’approche donc de sa limite **de plus en plus lentement** : c’est l’exponentielle.',
      ar: 'عند الانطلاق يُستعمل ضغط المضخة كله في **تسريع الحذّافة**؛ وكلما دارت أسرع استهلك احتكاك الأنبوب ($R$) ضغطاً أكبر، وبقي للتسريع ضغط أقل.\n\nلذلك تقترب السرعة من حدّها **ببطء متزايد**: إنها الدالة الأسّية.',
      en: 'At start-up, all the pump pressure goes into **accelerating the flywheel**; the faster it spins, the more pressure the pipe friction ($R$) uses up, and the less is left for accelerating.\n\nThe speed therefore approaches its limit **more and more slowly**: that is the exponential.',
    },
    theory: [
      {
        fr: "### Équation du circuit\nLoi des mailles avec une source $E$, une résistance $R$ et une bobine $L$ :\n$$E = R\\,i + L\\dfrac{di}{dt}$$\nSolution avec $i(0) = 0$ : $i(t) = \\dfrac{E}{R}\\left(1 - e^{-t/\\tau}\\right)$, avec $\\tau = \\dfrac{L}{R}$.\n\n[Exemple : $E = 12\\,\\text{V}$, $R = 12\\,\\Omega$, $L = 120\\,\\text{mH}$ : $\\tau = 10\\,\\text{ms}$ et le courant tend vers $1\\,\\text{A}$.]\n\n[À retenir : $\\tau = L/R$ ; le courant final ne dépend que de $R$.]",
        ar: "### معادلة الدارة\nقانون الحلقات مع مصدر $E$ ومقاومة $R$ ووشيعة $L$:\n$$E = R\\,i + L\\dfrac{di}{dt}$$\nالحلّ مع $i(0) = 0$: $i(t) = \\dfrac{E}{R}\\left(1 - e^{-t/\\tau}\\right)$، مع $\\tau = \\dfrac{L}{R}$.\n\n[مثال : $E = 12\\,\\text{V}$ و$R = 12\\,\\Omega$ و$L = 120\\,\\text{mH}$: $\\tau = 10\\,\\text{ms}$ ويؤول التيار إلى $1\\,\\text{A}$.]\n\n[للتذكّر : $\\tau = L/R$؛ والتيار النهائي يتعلّق بـ $R$ فقط.]",
        en: "### Circuit equation\nLoop law with a source $E$, a resistor $R$ and a coil $L$:\n$$E = R\\,i + L\\dfrac{di}{dt}$$\nSolution with $i(0) = 0$: $i(t) = \\dfrac{E}{R}\\left(1 - e^{-t/\\tau}\\right)$, with $\\tau = \\dfrac{L}{R}$.\n\n[Example : $E = 12\\,\\text{V}$, $R = 12\\,\\Omega$, $L = 120\\,\\text{mH}$: $\\tau = 10\\,\\text{ms}$ and the current heads for $1\\,\\text{A}$.]\n\n[Key point : $\\tau = L/R$; the final current depends only on $R$.]",
      },
      {
        fr: "### La tension de la bobine décroît\n$u_L(t) = E\\,e^{-t/\\tau}$ : à $t = 0^+$, **toute la tension** est sur la bobine ($i = 0$, donc $u_R = 0$) ; en fin de régime, $u_L \\to 0$ et la bobine n’est plus qu’un fil.\n\n[Exemple : mêmes valeurs : $u_L = 12\\,\\text{V}$ à $t = 0$, $4{,}4\\,\\text{V}$ à $10\\,\\text{ms}$, presque $0$ à $50\\,\\text{ms}$.]\n\n[À retenir : au départ la bobine prend toute la tension ; à la fin, plus rien.]",
        ar: "### جهد الوشيعة يتناقص\n$u_L(t) = E\\,e^{-t/\\tau}$: عند $t = 0^+$ يكون **الجهد كله** على الوشيعة ($i = 0$، إذن $u_R = 0$)؛ وفي نهاية النظام $u_L \\to 0$ ولا تعود الوشيعة إلا سلكاً.\n\n[مثال : بالقيم نفسها: $u_L = 12\\,\\text{V}$ عند $t = 0$، و$4{,}4\\,\\text{V}$ عند $10\\,\\text{ms}$، وتقريباً $0$ عند $50\\,\\text{ms}$.]\n\n[للتذكّر : في البداية تأخذ الوشيعة كل الجهد؛ وفي النهاية لا شيء.]",
        en: "### The coil’s voltage decays\n$u_L(t) = E\\,e^{-t/\\tau}$: at $t = 0^+$, **all the voltage** is across the coil ($i = 0$, so $u_R = 0$); at the end of the transient, $u_L \\to 0$ and the coil is just a wire.\n\n[Example : same values: $u_L = 12\\,\\text{V}$ at $t = 0$, $4.4\\,\\text{V}$ at $10\\,\\text{ms}$, almost $0$ at $50\\,\\text{ms}$.]\n\n[Key point : at first the coil takes all the voltage; at the end, none.]",
      },
      {
        fr: "### Repères à retenir\n- Montée : $63\\,\\%$ à $\\tau$, $86\\,\\%$ à $2\\tau$, $95\\,\\%$ à $3\\tau$, $99{,}3\\,\\%$ à $5\\tau$ de $E/R$.\n- La **tangente à l’origine** coupe l’asymptote $E/R$ exactement à $t = \\tau$ : c’est la méthode graphique pour mesurer $\\tau$ à l’oscilloscope.\n\n[Exemple : $\\tau = 10\\,\\text{ms}$ : $0{,}63\\,\\text{A}$ à $10\\,\\text{ms}$, $0{,}95\\,\\text{A}$ à $30\\,\\text{ms}$, régime établi à $50\\,\\text{ms}$.]\n\n[À retenir : $\\tau$ → $63\\,\\%$ ; $5\\tau$ → terminé, comme pour le RC.]",
        ar: "### معالم يجب حفظها\n- الصعود: $63\\,\\%$ عند $\\tau$، و$86\\,\\%$ عند $2\\tau$، و$95\\,\\%$ عند $3\\tau$، و$99.3\\,\\%$ عند $5\\tau$ من $E/R$.\n- **المماس عند الأصل** يقطع الخط المقارب $E/R$ تماماً عند $t = \\tau$: وهي الطريقة البيانية لقياس $\\tau$ على راسم الإشارة.\n\n[مثال : $\\tau = 10\\,\\text{ms}$: $0{,}63\\,\\text{A}$ عند $10\\,\\text{ms}$ و$0{,}95\\,\\text{A}$ عند $30\\,\\text{ms}$، والنظام مستقر عند $50\\,\\text{ms}$.]\n\n[للتذكّر : $\\tau$ ← $63\\,\\%$؛ $5\\tau$ ← انتهى، كما في RC.]",
        en: "### Key landmarks\n- Rise: $63\\,\\%$ at $\\tau$, $86\\,\\%$ at $2\\tau$, $95\\,\\%$ at $3\\tau$, $99.3\\,\\%$ at $5\\tau$ of $E/R$.\n- The **tangent at the origin** meets the $E/R$ asymptote exactly at $t = \\tau$: this is the graphical method to measure $\\tau$ on a scope.\n\n[Example : $\\tau = 10\\,\\text{ms}$: $0.63\\,\\text{A}$ at $10\\,\\text{ms}$, $0.95\\,\\text{A}$ at $30\\,\\text{ms}$, settled at $50\\,\\text{ms}$.]\n\n[Key point : $\\tau$ → $63\\,\\%$; $5\\tau$ → done, as with RC.]",
      },
      {
        fr: "### Rupture du courant\nSi l’on remplace la source par un court-circuit (la bobine reste fermée sur $R$), le courant **décroît** : $i(t) = \\dfrac{E}{R} e^{-t/\\tau}$ et $u_L = -R\\,i$ : la bobine devient le **générateur** du circuit.\n\n[Note pédagogique : $\\tau = L/R$ augmente quand $R$ diminue, contrairement au circuit RC où $\\tau = RC$.]\n\n[Exemple : $1\\,\\text{A}$ établi, on court-circuite la source : $0{,}37\\,\\text{A}$ après $10\\,\\text{ms}$, et $u_L = -4{,}4\\,\\text{V}$ à cet instant.]\n\n[À retenir : en roue libre, la bobine devient la source et vide son énergie dans $R$.]",
        ar: "### انقطاع التيار\nإذا عُوّض المصدر بدارة قصيرة (تبقى الوشيعة مغلقة على $R$) **يتناقص** التيار: $i(t) = \\dfrac{E}{R} e^{-t/\\tau}$ و$u_L = -R\\,i$: تصبح الوشيعة **مولّد** الدارة.\n\n[ملاحظة تربوية : يزداد $\\tau = L/R$ عندما تنقص $R$، عكس دارة RC حيث $\\tau = RC$.]\n\n[مثال : بعد استقرار $1\\,\\text{A}$ نقصر المصدر: $0{,}37\\,\\text{A}$ بعد $10\\,\\text{ms}$، و$u_L = -4{,}4\\,\\text{V}$ في تلك اللحظة.]\n\n[للتذكّر : في العجلة الحرّة تصبح الوشيعة هي المصدر وتفرغ طاقتها في $R$.]",
        en: "### Current decay\nIf the source is replaced by a short circuit (the coil stays closed on $R$), the current **decays**: $i(t) = \\dfrac{E}{R} e^{-t/\\tau}$ and $u_L = -R\\,i$: the coil becomes the circuit’s **generator**.\n\n[Teaching note: $\\tau = L/R$ increases when $R$ decreases, unlike the RC circuit where $\\tau = RC$.]\n\n[Example : with $1\\,\\text{A}$ flowing, short the source: $0.37\\,\\text{A}$ after $10\\,\\text{ms}$, and $u_L = -4.4\\,\\text{V}$ at that moment.]\n\n[Key point : freewheeling, the coil becomes the source and empties its energy into $R$.]",
      },
    ],
    formula: '$\\tau = \\dfrac{L}{R} \\quad \\cdot \\quad i(t) = \\dfrac{E}{R}\\left(1 - e^{-t/\\tau}\\right) \\quad \\cdot \\quad u_L(t) = E\\,e^{-t/\\tau}$',
    formulaVars: [
      { symbol: '$\\tau$', meaning: { fr: 'Constante de temps', ar: 'ثابت الزمن', en: 'Time constant' }, unit: '$\\text{s}$' },
      { symbol: '$E/R$', meaning: { fr: 'Courant final (régime établi)', ar: 'التيار النهائي (النظام الدائم)', en: 'Final (steady-state) current' }, unit: '$\\text{A}$' },
      { symbol: '$u_L$', meaning: { fr: 'Tension aux bornes de la bobine', ar: 'الجهد بين طرفي الوشيعة', en: 'Voltage across the coil' }, unit: '$\\text{V}$' },
    ],
    examples: [
      {
        id: 'rl-rise',
        pageRef: 'Ex. 8.1',
        title: { fr: 'Établissement : 12 V, 100 Ω, 100 mH', ar: 'نشوء التيار: 12 V و100 Ω و100 mH', en: 'Build-Up: 12 V, 100 Ω, 100 mH' },
        summary: {
          fr: '$\\tau = 0{,}1 / 100 = 1\\,\\text{ms}$ et $I_{max} = 120\\,\\text{mA}$. À $t = 1\\,\\text{ms}$, le courant vaut $75{,}9\\,\\text{mA}$ ($63\\,\\%$) et la bobine a encore $4{,}4\\,\\text{V}$.',
          ar: '$\\tau = 0.1 / 100 = 1\\,\\text{ms}$ و$I_{max} = 120\\,\\text{mA}$. عند $t = 1\\,\\text{ms}$ يكون التيار $75.9\\,\\text{mA}$ ($63\\,\\%$) وما زال على الوشيعة $4.4\\,\\text{V}$.',
          en: '$\\tau = 0.1 / 100 = 1\\,\\text{ms}$ and $I_{max} = 120\\,\\text{mA}$. At $t = 1\\,\\text{ms}$, the current is $75.9\\,\\text{mA}$ ($63\\,\\%$) and the coil still has $4.4\\,\\text{V}$.',
        },
        howItWorks: {
          fr: '1. **$t = 0^+$** : $i = 0$, $u_L = 12\\,\\text{V}$ (la bobine « bloque »).\n2. **$t = \\tau$** : $i = 120 \\times 0{,}632 = 75{,}9\\,\\text{mA}$ ; $u_R = 7{,}59\\,\\text{V}$, $u_L = 4{,}41\\,\\text{V}$.\n3. **$t = 5\\tau$** : $i \\approx 119{,}2\\,\\text{mA}$, quasi établi.\n\nÀ chaque instant, $u_R + u_L = 12\\,\\text{V}$ (loi des mailles, vérifiée en bas de la carte de calcul).',
          ar: '1. **$t = 0^+$**: $i = 0$ و$u_L = 12\\,\\text{V}$ (الوشيعة «تحجب»).\n2. **$t = \\tau$**: $i = 120 \\times 0.632 = 75.9\\,\\text{mA}$؛ $u_R = 7.59\\,\\text{V}$ و$u_L = 4.41\\,\\text{V}$.\n3. **$t = 5\\tau$**: $i \\approx 119.2\\,\\text{mA}$، شبه مستقر.\n\nفي كل لحظة $u_R + u_L = 12\\,\\text{V}$ (قانون الحلقات، مُتحقَّق منه أسفل بطاقة الحساب).',
          en: '1. **$t = 0^+$**: $i = 0$, $u_L = 12\\,\\text{V}$ (the coil “blocks”).\n2. **$t = \\tau$**: $i = 120 \\times 0.632 = 75.9\\,\\text{mA}$; $u_R = 7.59\\,\\text{V}$, $u_L = 4.41\\,\\text{V}$.\n3. **$t = 5\\tau$**: $i \\approx 119.2\\,\\text{mA}$, practically settled.\n\nAt every instant, $u_R + u_L = 12\\,\\text{V}$ (loop law, checked at the bottom of the calculation card).',
        },
        components: ['E = 12 V', 'R = 100 Ω', 'L = 100 mH', 'τ = 1 ms'],
      },
      {
        id: 'rl-decay',
        pageRef: 'Ex. 8.2',
        title: { fr: 'Extinction : la bobine alimente la résistance', ar: 'الانطفاء: الوشيعة تغذّي المقاومة', en: 'Decay: the Coil Powers the Resistor' },
        summary: {
          fr: 'On retire la source : le courant repart de $120\\,\\text{mA}$ et s’éteint avec le même $\\tau = 1\\,\\text{ms}$. La tension de la bobine devient **négative** ($-12\\,\\text{V}$ au départ).',
          ar: 'نزيل المصدر: ينطلق التيار من $120\\,\\text{mA}$ وينطفئ بثابت الزمن نفسه $\\tau = 1\\,\\text{ms}$. ويصبح جهد الوشيعة **سالباً** ($-12\\,\\text{V}$ في البداية).',
          en: 'The source is removed: the current starts from $120\\,\\text{mA}$ and dies out with the same $\\tau = 1\\,\\text{ms}$. The coil voltage becomes **negative** ($-12\\,\\text{V}$ at first).',
        },
        howItWorks: {
          fr: '- **Continuité** : à $t = 0^+$, $i = 120\\,\\text{mA}$ comme juste avant.\n- La bobine pousse ce courant à travers $R$ : $u_L = -R\\,i = -12\\,\\text{V}$.\n- À $t = \\tau$, il reste $37\\,\\%$ ($44\\,\\text{mA}$) ; à $5\\tau$, moins de $1\\,\\%$.\n\nC’est exactement ce que fait une **diode de roue libre** : elle offre ce chemin de décharge au courant de la bobine.',
          ar: '- **الاستمرارية**: عند $t = 0^+$ يكون $i = 120\\,\\text{mA}$ كما كان قبل ذلك مباشرة.\n- تدفع الوشيعة هذا التيار عبر $R$: $u_L = -R\\,i = -12\\,\\text{V}$.\n- عند $t = \\tau$ يبقى $37\\,\\%$ ($44\\,\\text{mA}$)؛ وعند $5\\tau$ أقل من $1\\,\\%$.\n\nوهذا بالضبط ما يفعله **دايود الحماية**: يوفّر هذا المسار لتفريغ تيار الوشيعة.',
          en: '- **Continuity**: at $t = 0^+$, $i = 120\\,\\text{mA}$ as just before.\n- The coil pushes this current through $R$: $u_L = -R\\,i = -12\\,\\text{V}$.\n- At $t = \\tau$, $37\\,\\%$ remains ($44\\,\\text{mA}$); at $5\\tau$, less than $1\\,\\%$.\n\nThis is exactly what a **flyback diode** does: it offers this discharge path to the coil’s current.',
        },
        components: ['I₀ = 120 mA', 'R = 100 Ω', 'L = 100 mH', 'τ = 1 ms'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans un circuit RL, on **double la résistance** $R$ (même $L$, même $E$). Que deviennent $\\tau$ et le courant final ?',
        ar: 'في دارة RL **نضاعف المقاومة** $R$ (بنفس $L$ و$E$). ماذا يحدث لـ $\\tau$ وللتيار النهائي؟',
        en: 'In an RL circuit, the **resistance $R$ is doubled** (same $L$, same $E$). What happens to $\\tau$ and the final current?',
      },
      options: [
        { fr: '$\\tau$ double, le courant final est divisé par 2', ar: '$\\tau$ يتضاعف، والتيار النهائي يُقسم على 2', en: '$\\tau$ doubles, the final current is halved' },
        { fr: '$\\tau$ est divisé par 2, le courant final aussi', ar: '$\\tau$ يُقسم على 2، وكذلك التيار النهائي', en: '$\\tau$ is halved, and so is the final current' },
        { fr: '$\\tau$ ne change pas, seul le courant final change', ar: '$\\tau$ لا يتغيّر، والتيار النهائي وحده يتغيّر', en: '$\\tau$ is unchanged, only the final current changes' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : les deux sont divisés par 2.** $\\tau = L/R$ et $I_{max} = E/R$ : doubler $R$ rend le régime **deux fois plus rapide** mais **deux fois plus faible**. (Pour un RC, au contraire, $\\tau = RC$ doublerait.)',
        ar: '**الجواب: كلاهما يُقسم على 2.** $\\tau = L/R$ و$I_{max} = E/R$: مضاعفة $R$ تجعل النظام **أسرع بمرتين** لكن **أضعف بمرتين**. (أما في RC فإن $\\tau = RC$ يتضاعف.)',
        en: '**Answer: both are halved.** $\\tau = L/R$ and $I_{max} = E/R$: doubling $R$ makes the response **twice as fast** but **twice as small**. (For an RC, on the contrary, $\\tau = RC$ would double.)',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Au GBF (créneau basse fréquence), visualisez $u_R$ (image du courant) à l’oscilloscope. Faites mesurer $\\tau$ par la méthode des 63 % puis par la tangente, et comparez à $L/R$ en incluant la résistance du fil de la bobine.',
      ar: '**نصيحة تربوية.** باستعمال مولّد الإشارات (إشارة مربّعة منخفضة التردد) اعرض $u_R$ (صورة التيار) على راسم الإشارة. اطلب قياس $\\tau$ بطريقة 63 % ثم بالمماس، وقارن مع $L/R$ مع احتساب مقاومة سلك الوشيعة.',
      en: '**Teaching tip.** With a function generator (low-frequency square wave), display $u_R$ (image of the current) on the scope. Have students measure $\\tau$ with the 63 % method then with the tangent, and compare with $L/R$, including the coil wire’s resistance.',
    },
  },

  // ------------------------------------------------------------------ 9
  {
    id: 9,
    slug: 'real-inductors',
    pageRef: 'Ch. 9 · Bobines réelles',
    title: {
      fr: 'Bobines réelles : résistance, capacité parasite et saturation',
      ar: 'الوشائع الحقيقية: المقاومة والسعة الطفيلية والتشبّع',
      en: 'Real Inductors: Resistance, Parasitic Capacitance and Saturation',
    },
    subtitle: {
      fr: 'Une vraie bobine n’est pas une inductance pure : son fil a une **résistance** $R_{DC}$, ses spires voisines forment une **capacité parasite** $C_p$, et son noyau **sature** au-delà de $I_{sat}$.',
      ar: 'الوشيعة الحقيقية ليست محاثة صافية: لسلكها **مقاومة** $R_{DC}$، ولفّاتها المتجاورة تشكّل **سعة طفيلية** $C_p$، ونواتها **تتشبّع** فوق $I_{sat}$.',
      en: 'A real coil is not a pure inductance: its wire has a **resistance** $R_{DC}$, neighbouring turns form a **parasitic capacitance** $C_p$, and its core **saturates** beyond $I_{sat}$.',
    },
    analogyTitle: {
      fr: 'Un volant avec frottements, ressort et limite de vitesse',
      ar: 'حذّافة مع احتكاك ونابض وحدّ للسرعة',
      en: 'A Flywheel With Friction, a Spring and a Speed Limit',
    },
    analogyText: {
      fr: '- Les **paliers frottent** : de l’énergie est perdue en chaleur ($R_{DC}$).\n- L’arbre est un peu **élastique** : secoué très vite, il oscille sur lui-même au lieu d’entraîner le volant ($C_p$, résonance).\n- Au-delà d’une certaine vitesse, le volant **patine** sur son arbre : il n’apporte plus d’inertie (saturation).',
      ar: '- **المحامل تحتكّ**: تضيع طاقة على شكل حرارة ($R_{DC}$).\n- المحور **مرن** قليلاً: عند هزّه بسرعة كبيرة يتذبذب على نفسه بدل أن يجرّ الحذّافة ($C_p$، الرنين).\n- فوق سرعة معيّنة **تنزلق** الحذّافة على محورها: فلا تضيف أي عطالة (التشبّع).',
      en: '- The **bearings rub**: energy is lost as heat ($R_{DC}$).\n- The shaft is slightly **springy**: shaken very fast, it oscillates on its own instead of driving the flywheel ($C_p$, resonance).\n- Beyond a certain speed, the flywheel **slips** on its shaft: it no longer adds inertia (saturation).',
    },
    theory: [
      {
        fr: "### Résistance du fil et facteur de qualité\nLe cuivre impose une résistance série $R_s$ (notée $R_{DC}$ ou DCR) : pertes $P = I^2 R_s$. On caractérise la « pureté » d’une bobine par son **facteur de qualité** :\n$$Q = \\dfrac{X_L}{R_s} = \\dfrac{2\\pi f L}{R_s}$$\nEn haute fréquence, l’**effet de peau** et les pertes du noyau augmentent la résistance effective : le $Q$ réel est souvent bien inférieur à ce calcul.\n\n[Exemple : $100\\,\\mu\\text{H}$ avec $R_s = 0{,}5\\,\\Omega$ à $100\\,\\text{kHz}$ : $X_L = 62{,}8\\,\\Omega$, donc $Q \\approx 126$.]\n\n[À retenir : $Q$ élevé = bobine « pure », peu de pertes.]",
        ar: "### مقاومة السلك وعامل الجودة\nيفرض النحاس مقاومة على التوالي $R_s$ (يُرمز لها $R_{DC}$ أو DCR): الضياع $P = I^2 R_s$. ونميّز «نقاء» الوشيعة **بعامل الجودة**:\n$$Q = \\dfrac{X_L}{R_s} = \\dfrac{2\\pi f L}{R_s}$$\nفي الترددات العالية يزيد **المفعول القشري** وضياع النواة المقاومةَ الفعلية: فيكون $Q$ الحقيقي غالباً أقل بكثير من هذا الحساب.\n\n[مثال : $100\\,\\mu\\text{H}$ مع $R_s = 0{,}5\\,\\Omega$ عند $100\\,\\text{kHz}$: $X_L = 62{,}8\\,\\Omega$، إذن $Q \\approx 126$.]\n\n[للتذكّر : $Q$ كبير = وشيعة « نقية » وضياع قليل.]",
        en: "### Wire resistance and quality factor\nCopper imposes a series resistance $R_s$ (called $R_{DC}$ or DCR): losses $P = I^2 R_s$. A coil’s “purity” is characterised by its **quality factor**:\n$$Q = \\dfrac{X_L}{R_s} = \\dfrac{2\\pi f L}{R_s}$$\nAt high frequency, the **skin effect** and core losses raise the effective resistance: the real $Q$ is often well below this calculation.\n\n[Example : $100\\,\\mu\\text{H}$ with $R_s = 0.5\\,\\Omega$ at $100\\,\\text{kHz}$: $X_L = 62.8\\,\\Omega$, so $Q \\approx 126$.]\n\n[Key point : high $Q$ = a “pure” coil, low losses.]",
      },
      {
        fr: "### Capacité parasite et autorésonance\nLes spires voisines, séparées par un isolant mince, forment un petit condensateur $C_p$ (quelques pF) **en parallèle** sur la bobine. À la fréquence\n$$f_{SRF} = \\dfrac{1}{2\\pi\\sqrt{L\\,C_p}}$$\nles deux se compensent (**autorésonance**, impédance maximale). Au-delà, le composant devient **capacitif**. Règle pratique : n’utiliser une bobine qu’en dessous de $f_{SRF}/10$ environ.\n\n[Exemple : $100\\,\\mu\\text{H}$ avec $C_p = 5\\,\\text{pF}$ : $f_{SRF} \\approx 7{,}1\\,\\text{MHz}$ ; usage sûr jusqu’à environ $700\\,\\text{kHz}$.]\n\n[À retenir : au-dessus de sa SRF, une bobine n’est plus une bobine.]",
        ar: "### السعة الطفيلية والرنين الذاتي\nتشكّل اللفّات المتجاورة المفصولة بعازل رقيق مكثفاً صغيراً $C_p$ (بضع pF) **على التوازي** مع الوشيعة. وعند التردد\n$$f_{SRF} = \\dfrac{1}{2\\pi\\sqrt{L\\,C_p}}$$\nيعوّض أحدهما الآخر (**الرنين الذاتي**، ممانعة عظمى). وفوقه يصبح المكوّن **سعوياً**. قاعدة عملية: لا تُستعمل الوشيعة إلا تحت $f_{SRF}/10$ تقريباً.\n\n[مثال : $100\\,\\mu\\text{H}$ مع $C_p = 5\\,\\text{pF}$: $f_{SRF} \\approx 7{,}1\\,\\text{MHz}$؛ واستعمال آمن حتى نحو $700\\,\\text{kHz}$.]\n\n[للتذكّر : فوق SRF لم تعد الوشيعة وشيعة.]",
        en: "### Parasitic capacitance and self-resonance\nNeighbouring turns, separated by thin insulation, form a small capacitor $C_p$ (a few pF) **in parallel** with the coil. At the frequency\n$$f_{SRF} = \\dfrac{1}{2\\pi\\sqrt{L\\,C_p}}$$\nthe two cancel out (**self-resonance**, maximum impedance). Above it, the component becomes **capacitive**. Rule of thumb: only use a coil below about $f_{SRF}/10$.\n\n[Example : $100\\,\\mu\\text{H}$ with $C_p = 5\\,\\text{pF}$: $f_{SRF} \\approx 7.1\\,\\text{MHz}$; safe to use up to about $700\\,\\text{kHz}$.]\n\n[Key point : above its SRF, an inductor is no longer an inductor.]",
      },
      {
        fr: "### Saturation du noyau\nUn noyau ferromagnétique ne peut canaliser qu’un champ limité ($\\approx 0{,}3\\,\\text{T}$ pour une ferrite, $\\approx 1{,}5\\,\\text{T}$ pour du fer). Au-delà, $\\mu_r$ chute et **$L$ s’effondre**. Les fabricants définissent $I_{sat}$ comme le courant qui fait baisser $L$ de $20$ à $30\\,\\%$ (selon la marque). Un convertisseur dont la self sature voit son courant **s’emballer** : $di/dt = u/L$ explose.\n\n[Exemple : self $22\\,\\mu\\text{H}$, $I_{sat} = 3\\,\\text{A}$ : à $3\\,\\text{A}$ elle ne vaut plus que $15$ à $18\\,\\mu\\text{H}$, et l’ondulation de courant augmente d’autant.]\n\n[À retenir : dimensionnez $I_{sat}$ sur le courant **crête**, avec de la marge.]",
        ar: "### تشبّع النواة\nلا تستطيع النواة الحديدومغناطيسية توجيه إلا حقل محدود ($\\approx 0.3\\,\\text{T}$ للفريت و$\\approx 1.5\\,\\text{T}$ للحديد). وفوق ذلك تنخفض $\\mu_r$ و**تنهار $L$**. يعرّف المصنّعون $I_{sat}$ بأنه التيار الذي يخفض $L$ بنسبة $20$ إلى $30\\,\\%$ (حسب الشركة). والمحوّل الذي تتشبّع وشيعته **ينفلت** تياره: إذ يرتفع $di/dt = u/L$ بشدة.\n\n[مثال : وشيعة $22\\,\\mu\\text{H}$ و$I_{sat} = 3\\,\\text{A}$: عند $3\\,\\text{A}$ لا تساوي إلا $15$ إلى $18\\,\\mu\\text{H}$، ويزداد تموّج التيار بالقدر نفسه.]\n\n[للتذكّر : اختر $I_{sat}$ على أساس التيار **الذروي** مع هامش.]",
        en: "### Core saturation\nA ferromagnetic core can only carry a limited field ($\\approx 0.3\\,\\text{T}$ for ferrite, $\\approx 1.5\\,\\text{T}$ for iron). Beyond that, $\\mu_r$ drops and **$L$ collapses**. Manufacturers define $I_{sat}$ as the current that lowers $L$ by $20$ to $30\\,\\%$ (depending on the brand). A converter whose choke saturates sees its current **run away**: $di/dt = u/L$ shoots up.\n\n[Example : a $22\\,\\mu\\text{H}$ inductor with $I_{sat} = 3\\,\\text{A}$: at $3\\,\\text{A}$ it is only $15$ to $18\\,\\mu\\text{H}$, and the current ripple grows accordingly.]\n\n[Key point : size $I_{sat}$ for the **peak** current, with margin.]",
      },
      {
        fr: "### Choisir une bobine sur fiche technique\n- $L$ et sa tolérance ($\\pm 20\\,\\%$ typique) ;\n- $I_{sat}$ > courant **crête** du montage ;\n- $I_{rms}$ (échauffement, souvent $+40\\,^\\circ\\text{C}$) > courant **efficace** ;\n- $R_{DC}$ faible pour le rendement ;\n- $f_{SRF}$ très supérieure à la fréquence d’utilisation.\n\n[Note pédagogique : le simulateur utilise un modèle de saturation simplifié où $L$ baisse de 30 % à $I = I_{sat}$.]\n\n[Exemple : sortie $2\\,\\text{A}$ avec $0{,}6\\,\\text{A}$ d’ondulation : crête $2{,}3\\,\\text{A}$ ; on prend $I_{sat} \\geq 3\\,\\text{A}$ et $I_{rms} \\geq 2{,}5\\,\\text{A}$.]\n\n[À retenir : crête → $I_{sat}$ ; efficace → $I_{rms}$ ; fréquence → SRF.]",
        ar: "### اختيار وشيعة من ورقة البيانات\n- $L$ ودقّتها ($\\pm 20\\,\\%$ عادةً)؛\n- $I_{sat}$ > التيار **الأقصى** في الدارة؛\n- $I_{rms}$ (التسخين، غالباً $+40\\,^\\circ\\text{C}$) > التيار **الفعّال**؛\n- $R_{DC}$ صغيرة من أجل المردود؛\n- $f_{SRF}$ أعلى بكثير من تردد الاستعمال.\n\n[ملاحظة تربوية : تستعمل المحاكاة نموذج تشبّع مبسّطاً تنخفض فيه $L$ بنسبة 30 % عند $I = I_{sat}$.]\n\n[مثال : خرج $2\\,\\text{A}$ مع تموّج $0{,}6\\,\\text{A}$: الذروة $2{,}3\\,\\text{A}$؛ نأخذ $I_{sat} \\geq 3\\,\\text{A}$ و$I_{rms} \\geq 2{,}5\\,\\text{A}$.]\n\n[للتذكّر : الذروة ← $I_{sat}$؛ الفعّال ← $I_{rms}$؛ التردّد ← SRF.]",
        en: "### Choosing a coil from a datasheet\n- $L$ and its tolerance (typically $\\pm 20\\,\\%$);\n- $I_{sat}$ > the circuit’s **peak** current;\n- $I_{rms}$ (heating, often $+40\\,^\\circ\\text{C}$) > the **RMS** current;\n- low $R_{DC}$ for efficiency;\n- $f_{SRF}$ far above the operating frequency.\n\n[Teaching note: the simulator uses a simplified saturation model where $L$ drops by 30 % at $I = I_{sat}$.]\n\n[Example : $2\\,\\text{A}$ output with $0.6\\,\\text{A}$ ripple: $2.3\\,\\text{A}$ peak; choose $I_{sat} \\geq 3\\,\\text{A}$ and $I_{rms} \\geq 2.5\\,\\text{A}$.]\n\n[Key point : peak → $I_{sat}$; RMS → $I_{rms}$; frequency → SRF.]",
      },
    ],
    formula: '$Q = \\dfrac{2\\pi f L}{R_s} \\quad \\cdot \\quad f_{SRF} = \\dfrac{1}{2\\pi\\sqrt{L C_p}} \\quad \\cdot \\quad P_{Cu} = I^2 R_s$',
    formulaVars: [
      { symbol: '$R_s$', meaning: { fr: 'Résistance du fil (DCR)', ar: 'مقاومة السلك (DCR)', en: 'Wire resistance (DCR)' }, unit: '$\\Omega$' },
      { symbol: '$C_p$', meaning: { fr: 'Capacité parasite entre spires', ar: 'السعة الطفيلية بين اللفّات', en: 'Inter-turn parasitic capacitance' }, unit: '$\\text{pF}$' },
      { symbol: '$I_{sat}$', meaning: { fr: 'Courant de saturation', ar: 'تيار التشبّع', en: 'Saturation current' }, unit: '$\\text{A}$' },
    ],
    examples: [
      {
        id: 'srf-q',
        pageRef: 'Ex. 9.1',
        title: { fr: 'Self 100 µH : autorésonance à 5 MHz', ar: 'وشيعة 100 µH: رنين ذاتي عند 5 MHz', en: '100 µH Choke: Self-Resonance at 5 MHz' },
        summary: {
          fr: 'Avec $C_p = 10\\,\\text{pF}$, une self de $100\\,\\mu\\text{H}$ résonne à $5{,}0\\,\\text{MHz}$. En dessous elle est inductive, au-dessus elle se comporte comme un condensateur.',
          ar: 'مع $C_p = 10\\,\\text{pF}$ ترنّ وشيعة $100\\,\\mu\\text{H}$ عند $5.0\\,\\text{MHz}$. تحته تكون حثّية، وفوقه تتصرّف كمكثف.',
          en: 'With $C_p = 10\\,\\text{pF}$, a $100\\,\\mu\\text{H}$ choke resonates at $5.0\\,\\text{MHz}$. Below it the choke is inductive, above it behaves like a capacitor.',
        },
        howItWorks: {
          fr: '1. $f_{SRF} = \\dfrac{1}{2\\pi\\sqrt{100\\,\\mu\\text{H} \\times 10\\,\\text{pF}}} \\approx 5{,}03\\,\\text{MHz}$.\n2. Le graphe compare $|Z|$ réel (violet) à la droite idéale $2\\pi f L$ : ils se confondent jusqu’à $\\approx 500\\,\\text{kHz}$, puis le pic de résonance apparaît, suivi d’une **pente descendante** (comportement capacitif).\n3. À $100\\,\\text{kHz}$, $Q \\approx 314$ selon le modèle DC (en réalité plutôt 30 à 80 à cause des pertes AC).\n\nDéplacez la fréquence au-delà de $5\\,\\text{MHz}$ pour voir l’avertissement.',
          ar: '1. $f_{SRF} = \\dfrac{1}{2\\pi\\sqrt{100\\,\\mu\\text{H} \\times 10\\,\\text{pF}}} \\approx 5.03\\,\\text{MHz}$.\n2. يقارن البيان $|Z|$ الحقيقي (بنفسجي) بالخط المثالي $2\\pi f L$: يتطابقان حتى $\\approx 500\\,\\text{kHz}$، ثم تظهر قمة الرنين، يليها **ميل نازل** (سلوك سعوي).\n3. عند $100\\,\\text{kHz}$ يكون $Q \\approx 314$ حسب نموذج المستمر (وفي الواقع بين 30 و80 بسبب ضياعات المتناوب).\n\nحرّك التردد فوق $5\\,\\text{MHz}$ لترى التحذير.',
          en: '1. $f_{SRF} = \\dfrac{1}{2\\pi\\sqrt{100\\,\\mu\\text{H} \\times 10\\,\\text{pF}}} \\approx 5.03\\,\\text{MHz}$.\n2. The graph compares the real $|Z|$ (violet) with the ideal $2\\pi f L$ line: they match up to $\\approx 500\\,\\text{kHz}$, then the resonance peak appears, followed by a **falling slope** (capacitive behaviour).\n3. At $100\\,\\text{kHz}$, $Q \\approx 314$ according to the DC model (in reality more like 30 to 80 because of AC losses).\n\nMove the frequency above $5\\,\\text{MHz}$ to see the warning.',
        },
        components: ['L = 100 µH', 'R_DC = 0.2 Ω', 'C_p = 10 pF', 'SRF ≈ 5 MHz'],
      },
      {
        id: 'saturation',
        pageRef: 'Ex. 9.2',
        title: { fr: 'Saturation d’une self 22 µH (I_sat = 3 A)', ar: 'تشبّع وشيعة 22 µH (I_sat = 3 A)', en: 'Saturation of a 22 µH Choke (I_sat = 3 A)' },
        summary: {
          fr: 'À $2\\,\\text{A}$, la self garde $\\approx 21\\,\\mu\\text{H}$. Poussée à $3\\,\\text{A}$ elle tombe à $15{,}4\\,\\mu\\text{H}$ ($-30\\,\\%$), puis s’effondre au-delà.',
          ar: 'عند $2\\,\\text{A}$ تحافظ الوشيعة على $\\approx 21\\,\\mu\\text{H}$. وعند $3\\,\\text{A}$ تنخفض إلى $15.4\\,\\mu\\text{H}$ ($-30\\,\\%$)، ثم تنهار بعد ذلك.',
          en: 'At $2\\,\\text{A}$, the choke keeps $\\approx 21\\,\\mu\\text{H}$. Pushed to $3\\,\\text{A}$ it drops to $15.4\\,\\mu\\text{H}$ ($-30\\,\\%$), then collapses beyond.',
        },
        howItWorks: {
          fr: '- La courbe $L_{eff}(I)$ reste **plate** tant que le noyau n’est pas saturé, puis plonge.\n- La ligne rouge pointillée marque $0{,}7\\,L_0$, la définition de $I_{sat}$ retenue ici.\n- Dans un convertisseur, une baisse de $L$ fait **augmenter l’ondulation** ($\\Delta I \\propto 1/L$), ce qui augmente le courant crête… et accentue la saturation : c’est un **emballement**.\n\nRègle de conception : $I_{sat} \\geq 1{,}2$ à $1{,}5 \\times I_{crête}$.',
          ar: '- يبقى المنحنى $L_{eff}(I)$ **مستوياً** ما دامت النواة غير مشبّعة، ثم يهبط.\n- يشير الخط الأحمر المتقطّع إلى $0.7\\,L_0$، وهو تعريف $I_{sat}$ المعتمد هنا.\n- في المحوّل يؤدّي انخفاض $L$ إلى **زيادة التموّج** ($\\Delta I \\propto 1/L$)، فيزداد التيار الأقصى… ويشتدّ التشبّع: إنه **انفلات**.\n\nقاعدة التصميم: $I_{sat} \\geq 1.2$ إلى $1.5 \\times I_{max}$.',
          en: '- The $L_{eff}(I)$ curve stays **flat** as long as the core is not saturated, then plunges.\n- The red dashed line marks $0.7\\,L_0$, the $I_{sat}$ definition used here.\n- In a converter, a drop in $L$ **increases the ripple** ($\\Delta I \\propto 1/L$), which raises the peak current… and worsens saturation: it is a **runaway**.\n\nDesign rule: $I_{sat} \\geq 1.2$ to $1.5 \\times I_{peak}$.',
        },
        components: ['L₀ = 22 µH', 'I_sat = 3 A', 'R_DC = 50 mΩ'],
      },
    ],
    prediction: {
      question: {
        fr: 'Une bobine de $10\\,\\mu\\text{H}$ a une capacité parasite de $2{,}5\\,\\text{pF}$. Jusqu’à quelle fréquence environ peut-on l’utiliser comme une vraie inductance ?',
        ar: 'وشيعة $10\\,\\mu\\text{H}$ لها سعة طفيلية $2.5\\,\\text{pF}$. حتى أي تردد تقريباً يمكن استعمالها كمحاثة حقيقية؟',
        en: 'A $10\\,\\mu\\text{H}$ coil has a parasitic capacitance of $2.5\\,\\text{pF}$. Up to roughly what frequency can it be used as a true inductance?',
      },
      options: [
        { fr: '≈ $3\\,\\text{MHz}$ (SRF/10, avec SRF ≈ $32\\,\\text{MHz}$)', ar: '≈ $3\\,\\text{MHz}$ (SRF/10، مع SRF ≈ $32\\,\\text{MHz}$)', en: '≈ $3\\,\\text{MHz}$ (SRF/10, with SRF ≈ $32\\,\\text{MHz}$)' },
        { fr: 'Sans limite : une bobine reste toujours inductive', ar: 'دون حدّ: الوشيعة تبقى دائماً حثّية', en: 'No limit: a coil always stays inductive' },
        { fr: '≈ $320\\,\\text{MHz}$', ar: '≈ $320\\,\\text{MHz}$', en: '≈ $320\\,\\text{MHz}$' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : ≈ $3\\,\\text{MHz}$.** $f_{SRF} = \\dfrac{1}{2\\pi\\sqrt{10^{-5} \\times 2{,}5 \\cdot 10^{-12}}} \\approx 31{,}8\\,\\text{MHz}$. Pour que $C_p$ reste négligeable, on se limite à environ un dixième de cette valeur.',
        ar: '**الجواب: ≈ $3\\,\\text{MHz}$.** $f_{SRF} = \\dfrac{1}{2\\pi\\sqrt{10^{-5} \\times 2.5 \\cdot 10^{-12}}} \\approx 31.8\\,\\text{MHz}$. ولكي تبقى $C_p$ مهملة نكتفي بحوالي عُشر هذه القيمة.',
        en: '**Answer: ≈ $3\\,\\text{MHz}$.** $f_{SRF} = \\dfrac{1}{2\\pi\\sqrt{10^{-5} \\times 2.5 \\cdot 10^{-12}}} \\approx 31.8\\,\\text{MHz}$. To keep $C_p$ negligible, stay at about a tenth of that value.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Mesurez la même self au multimètre ($R_{DC}$) puis au LCR-mètre à $1\\,\\text{kHz}$ et $100\\,\\text{kHz}$ : l’écart sur $R$ illustre l’effet de peau. Si possible, montrez la saturation en alimentant la self par une source de courant réglable tout en mesurant $L$.',
      ar: '**نصيحة تربوية.** قِس الوشيعة نفسها بالمتعدّد ($R_{DC}$) ثم بجهاز LCR عند $1\\,\\text{kHz}$ و$100\\,\\text{kHz}$: الفرق في $R$ يوضّح المفعول القشري. وإن أمكن بيّن التشبّع بتغذية الوشيعة من مصدر تيار قابل للضبط مع قياس $L$.',
      en: '**Teaching tip.** Measure the same choke with a multimeter ($R_{DC}$) then with an LCR meter at $1\\,\\text{kHz}$ and $100\\,\\text{kHz}$: the difference in $R$ illustrates the skin effect. If possible, demonstrate saturation by feeding the choke from an adjustable current source while measuring $L$.',
    },
  },

  // ------------------------------------------------------------------ 10
  {
    id: 10,
    slug: 'applications',
    pageRef: 'Ch. 10 · Applications',
    title: {
      fr: 'Applications principales : convertisseurs, filtres et protection',
      ar: 'التطبيقات الرئيسية: المحوّلات والمرشحات والحماية',
      en: 'Main Applications: Converters, Filters and Protection',
    },
    subtitle: {
      fr: 'Les bobines sont partout : elles **stockent l’énergie** dans les alimentations à découpage, **filtrent** les signaux avec les condensateurs, **isolent et adaptent** les tensions (transformateurs) et imposent une **protection** des transistors qui les commandent.',
      ar: 'الوشائع في كل مكان: **تخزّن الطاقة** في مغذّيات التقطيع، و**ترشّح** الإشارات مع المكثفات، و**تعزل وتكيّف** الجهود (المحوّلات)، وتفرض **حماية** الترانزستورات التي تتحكّم بها.',
      en: 'Inductors are everywhere: they **store energy** in switch-mode supplies, **filter** signals together with capacitors, **isolate and adapt** voltages (transformers) and require **protection** for the transistors that drive them.',
    },
    analogyTitle: {
      fr: 'Le volant au service de la machine',
      ar: 'الحذّافة في خدمة الآلة',
      en: 'The Flywheel at the Machine’s Service',
    },
    analogyText: {
      fr: '- **Convertisseur** : la pompe donne des à-coups (hacheur), le volant les **lisse** en un débit régulier.\n- **Filtre** : le volant refuse les vibrations rapides, il ne transmet que les mouvements lents.\n- **Relais** : si l’on bloque brutalement l’eau, le volant crée un **coup de bélier** ; il faut une soupape de décharge (la diode).',
      ar: '- **المحوّل**: تعطي المضخة دفعات متقطّعة (المقطّع)، والحذّافة **تُنعّمها** إلى تدفق منتظم.\n- **المرشح**: ترفض الحذّافة الاهتزازات السريعة ولا تنقل إلا الحركات البطيئة.\n- **المرحّل**: إذا أوقفنا الماء فجأة تُحدث الحذّافة **مطرقة مائية**؛ فيلزم صمام تصريف (الدايود).',
      en: '- **Converter**: the pump gives jolts (chopper), the flywheel **smooths** them into a steady flow.\n- **Filter**: the flywheel refuses fast vibrations, it only passes slow movements.\n- **Relay**: if the water is blocked abruptly, the flywheel creates **water hammer**; a relief valve (the diode) is needed.',
    },
    theory: [
      {
        fr: "### Le convertisseur abaisseur (Buck)\nUn transistor hache la tension d’entrée à la fréquence $f$ avec un rapport cyclique $D$. La bobine reçoit $V_{in} - V_{out}$ pendant $D \\cdot T$, puis $-V_{out}$ : son courant monte et descend en **triangle** autour de $I_{out}$.\n$$V_{out} = D \\cdot V_{in} \\qquad \\Delta I_L = \\dfrac{(V_{in} - V_{out})\\,D}{L\\,f}$$\nOn vise souvent $\\Delta I_L \\approx 20$ à $40\\,\\%$ de $I_{out}$.\n\n[Exemple : $V_{in} = 12\\,\\text{V}$, $V_{out} = 5\\,\\text{V}$ ($D \\approx 0{,}42$), $L = 47\\,\\mu\\text{H}$, $f = 200\\,\\text{kHz}$ : $\\Delta I_L \\approx 7 \\times 0{,}42 / (47 \\times 10^{-6} \\times 2 \\times 10^5) \\approx 0{,}31\\,\\text{A}$.]\n\n[À retenir : rapport cyclique $= V_{out}/V_{in}$ ; $L$ plus grande = ondulation plus faible.]",
        ar: "### المحوّل الخافض (Buck)\nيقطّع ترانزستور جهد الدخل بالتردد $f$ وبنسبة دورة $D$. تتلقّى الوشيعة $V_{in} - V_{out}$ خلال $D \\cdot T$، ثم $-V_{out}$: فيصعد تيارها وينزل على شكل **مثلث** حول $I_{out}$.\n$$V_{out} = D \\cdot V_{in} \\qquad \\Delta I_L = \\dfrac{(V_{in} - V_{out})\\,D}{L\\,f}$$\nنستهدف غالباً $\\Delta I_L \\approx 20$ إلى $40\\,\\%$ من $I_{out}$.\n\n[مثال : $V_{in} = 12\\,\\text{V}$ و$V_{out} = 5\\,\\text{V}$ ($D \\approx 0{,}42$) و$L = 47\\,\\mu\\text{H}$ و$f = 200\\,\\text{kHz}$: $\\Delta I_L \\approx 7 \\times 0{,}42 / (47 \\times 10^{-6} \\times 2 \\times 10^5) \\approx 0{,}31\\,\\text{A}$.]\n\n[للتذكّر : النسبة الدورية $= V_{out}/V_{in}$؛ و$L$ أكبر = تموّج أصغر.]",
        en: "### The step-down (Buck) converter\nA transistor chops the input voltage at frequency $f$ with a duty cycle $D$. The coil receives $V_{in} - V_{out}$ during $D \\cdot T$, then $-V_{out}$: its current rises and falls in a **triangle** around $I_{out}$.\n$$V_{out} = D \\cdot V_{in} \\qquad \\Delta I_L = \\dfrac{(V_{in} - V_{out})\\,D}{L\\,f}$$\nA ripple $\\Delta I_L \\approx 20$ to $40\\,\\%$ of $I_{out}$ is a common target.\n\n[Example : $V_{in} = 12\\,\\text{V}$, $V_{out} = 5\\,\\text{V}$ ($D \\approx 0.42$), $L = 47\\,\\mu\\text{H}$, $f = 200\\,\\text{kHz}$: $\\Delta I_L \\approx 7 \\times 0.42 / (47 \\times 10^{-6} \\times 2 \\times 10^5) \\approx 0.31\\,\\text{A}$.]\n\n[Key point : duty cycle $= V_{out}/V_{in}$; larger $L$ = smaller ripple.]",
      },
      {
        fr: "### Le filtre LC passe-bas\nBobine en série, condensateur en parallèle sur la charge : à basse fréquence $X_L \\approx 0$ et $X_C$ est grand (tout passe) ; à haute fréquence c’est l’inverse. Fréquence de coupure :\n$$f_0 = \\dfrac{1}{2\\pi\\sqrt{LC}}$$\nAu-delà, l’atténuation est de $-40\\,\\text{dB}$ par décade (deux fois plus raide qu’un RC). Un filtre peu amorti **résonne** près de $f_0$.\n\n[Exemple : $L = 100\\,\\mu\\text{H}$, $C = 100\\,\\mu\\text{F}$ : $f_0 \\approx 1{,}6\\,\\text{kHz}$ ; à $16\\,\\text{kHz}$, le bruit est divisé par environ 100.]\n\n[À retenir : LC : $-40\\,\\text{dB}$ par décade, mais attention à la résonance vers $f_0$.]",
        ar: "### مرشح LC للترددات المنخفضة\nوشيعة على التوالي ومكثف على التوازي مع الحمل: في الترددات المنخفضة $X_L \\approx 0$ و$X_C$ كبيرة (يمرّ كل شيء)؛ وفي الترددات العالية العكس. تردد القطع:\n$$f_0 = \\dfrac{1}{2\\pi\\sqrt{LC}}$$\nوفوقه يكون التخميد $-40\\,\\text{dB}$ لكل عقد (أشدّ بمرتين من RC). والمرشح الضعيف التخميد **يرنّ** قرب $f_0$.\n\n[مثال : $L = 100\\,\\mu\\text{H}$ و$C = 100\\,\\mu\\text{F}$: $f_0 \\approx 1{,}6\\,\\text{kHz}$؛ وعند $16\\,\\text{kHz}$ يُقسم الضجيج على نحو 100.]\n\n[للتذكّر : LC: $-40\\,\\text{dB}$ لكل عقد، لكن انتبه للرنين قرب $f_0$.]",
        en: "### The LC low-pass filter\nCoil in series, capacitor across the load: at low frequency $X_L \\approx 0$ and $X_C$ is large (everything passes); at high frequency it is the opposite. Cut-off frequency:\n$$f_0 = \\dfrac{1}{2\\pi\\sqrt{LC}}$$\nAbove it, attenuation is $-40\\,\\text{dB}$ per decade (twice as steep as an RC). A lightly damped filter **rings** near $f_0$.\n\n[Example : $L = 100\\,\\mu\\text{H}$, $C = 100\\,\\mu\\text{F}$: $f_0 \\approx 1.6\\,\\text{kHz}$; at $16\\,\\text{kHz}$ the noise is divided by about 100.]\n\n[Key point : LC: $-40\\,\\text{dB}$ per decade, but watch for resonance near $f_0$.]",
      },
      {
        fr: "### La diode de roue libre\nUn relais, un moteur ou une électrovanne est une bobine. Quand le transistor de commande se bloque, le courant de la bobine **doit continuer** (chapitre 3) : sans chemin, la tension grimpe jusqu’à faire claquer le transistor. Une diode en inverse aux bornes de la bobine (1N4148, 1N4007) **écrête** à $V_s + 0{,}7\\,\\text{V}$.\n\nInconvénient : le relais retombe plus lentement. Une Zener en série avec la diode accélère la retombée.\n\n[Exemple : relais $12\\,\\text{V}$ commandé par un BC547 ($V_{CE,max} = 45\\,\\text{V}$) : sans diode, la pointe dépasse largement $45\\,\\text{V}$ ; avec une 1N4148, elle reste à $12{,}7\\,\\text{V}$.]\n\n[À retenir : bobine commandée = diode de roue libre, cathode côté $+$.]",
        ar: "### دايود الحماية (Flyback)\nالمرحّل والمحرّك والصمام الكهربائي كلّها وشائع. عندما ينقطع ترانزستور التحكم **يجب أن يستمر** تيار الوشيعة (الفصل 3): ودون مسار يرتفع الجهد حتى يُتلف الترانزستور. دايود معكوس بين طرفي الوشيعة (1N4148 أو 1N4007) **يقصّ** الجهد عند $V_s + 0.7\\,\\text{V}$.\n\nالعيب: يتحرّر المرحّل ببطء أكبر. ودايود زينر على التوالي مع الدايود يسرّع التحرّر.\n\n[مثال : مرحّل $12\\,\\text{V}$ يقوده BC547 ($V_{CE,max} = 45\\,\\text{V}$): دون دايود تتجاوز الذروة $45\\,\\text{V}$ بكثير؛ ومع 1N4148 تبقى عند $12{,}7\\,\\text{V}$.]\n\n[للتذكّر : وشيعة مُتحكَّم فيها = دايود عجلة حرّة، والمهبط جهة $+$.]",
        en: "### The flyback diode\nA relay, motor or solenoid valve is a coil. When the driving transistor turns off, the coil current **must continue** (chapter 3): with no path, the voltage climbs until the transistor breaks down. A reverse diode across the coil (1N4148, 1N4007) **clamps** at $V_s + 0.7\\,\\text{V}$.\n\nDrawback: the relay releases more slowly. A Zener in series with the diode speeds up the release.\n\n[Example : a $12\\,\\text{V}$ relay driven by a BC547 ($V_{CE,max} = 45\\,\\text{V}$): without a diode the spike goes far above $45\\,\\text{V}$; with a 1N4148 it stays at $12.7\\,\\text{V}$.]\n\n[Key point : driven coil = flyback diode, cathode to $+$.]",
      },
      {
        fr: "### Autres applications\n- **Transformateurs** d’alimentation, d’isolement et d’impulsions.\n- **Selfs de mode commun** contre les parasites (CEM) sur les câbles.\n- **Circuits LC accordés** : radio, oscillateurs, détecteurs de métaux.\n- **Capteurs inductifs** de proximité, transformateurs de courant, recharge sans fil.\n- **Ballasts** et bobines d’allumage.\n\n[Exemple : un chargeur de téléphone sans fil couple deux bobines plates à travers quelques millimètres, vers $100$ à $200\\,\\text{kHz}$.]\n\n[À retenir : transformer, filtrer, accorder, détecter : partout, une bobine.]",
        ar: "### تطبيقات أخرى\n- **محوّلات** التغذية والعزل والنبضات.\n- **وشائع النمط المشترك** ضد التشويش (التوافق الكهرومغناطيسي) على الكوابل.\n- **دارات LC المولّفة**: الراديو والمذبذبات وكواشف المعادن.\n- **الحسّاسات الحثّية** للقرب، ومحوّلات التيار، والشحن اللاسلكي.\n- **الكوابح الكهربائية (Ballasts)** ووشائع الإشعال.\n\n[مثال : شاحن الهاتف اللاسلكي يربط وشيعتين مسطّحتين عبر بضعة مليمترات، عند نحو $100$ إلى $200\\,\\text{kHz}$.]\n\n[للتذكّر : التحويل، الترشيح، التوليف، الكشف: في كل مكان وشيعة.]",
        en: "### Other applications\n- Power, isolation and pulse **transformers**.\n- **Common-mode chokes** against interference (EMC) on cables.\n- **Tuned LC circuits**: radio, oscillators, metal detectors.\n- Inductive proximity **sensors**, current transformers, wireless charging.\n- **Ballasts** and ignition coils.\n\n[Example : a wireless phone charger couples two flat coils across a few millimetres, at about $100$ to $200\\,\\text{kHz}$.]\n\n[Key point : transform, filter, tune, sense: a coil everywhere.]",
      },
    ],
    formula: '$V_{out} = D\\,V_{in} \\quad \\cdot \\quad \\Delta I_L = \\dfrac{(V_{in} - V_{out})D}{L f} \\quad \\cdot \\quad f_0 = \\dfrac{1}{2\\pi\\sqrt{LC}}$',
    formulaVars: [
      { symbol: '$D$', meaning: { fr: 'Rapport cyclique du hacheur', ar: 'نسبة دورة المقطّع', en: 'Chopper duty cycle' }, unit: '$\\%$' },
      { symbol: '$\\Delta I_L$', meaning: { fr: 'Ondulation crête-à-crête du courant', ar: 'تموّج التيار من القمة إلى القمة', en: 'Peak-to-peak current ripple' }, unit: '$\\text{A}$' },
      { symbol: '$f_0$', meaning: { fr: 'Fréquence de coupure du filtre LC', ar: 'تردد قطع مرشح LC', en: 'LC filter cut-off frequency' }, unit: '$\\text{Hz}$' },
    ],
    examples: [
      {
        id: 'buck-ripple',
        pageRef: 'Ex. 10.1',
        title: { fr: 'Buck 12 V → 5 V, 2 A, 22 µH à 200 kHz', ar: 'Buck من 12 V إلى 5 V، 2 A، 22 µH عند 200 kHz', en: 'Buck 12 V → 5 V, 2 A, 22 µH at 200 kHz' },
        summary: {
          fr: '$D = 41{,}7\\,\\%$, ondulation $\\Delta I_L = 0{,}66\\,\\text{A}$ (33 % de $I_{out}$) et courant crête $2{,}33\\,\\text{A}$ : il faut une self avec $I_{sat} \\geq 3\\,\\text{A}$.',
          ar: '$D = 41.7\\,\\%$، وتموّج $\\Delta I_L = 0.66\\,\\text{A}$ (33 % من $I_{out}$) وتيار أقصى $2.33\\,\\text{A}$: يلزم وشيعة بـ $I_{sat} \\geq 3\\,\\text{A}$.',
          en: '$D = 41.7\\,\\%$, ripple $\\Delta I_L = 0.66\\,\\text{A}$ (33 % of $I_{out}$) and peak current $2.33\\,\\text{A}$: a choke with $I_{sat} \\geq 3\\,\\text{A}$ is needed.',
        },
        howItWorks: {
          fr: '1. **Rapport cyclique** : $D = 5/12 = 0{,}417$ ; $T_{on} = 2{,}08\\,\\mu\\text{s}$ sur $T = 5\\,\\mu\\text{s}$.\n2. **Pente** pendant $T_{on}$ : $\\dfrac{12 - 5}{22\\,\\mu\\text{H}} = 0{,}32\\,\\text{A}/\\mu\\text{s}$.\n3. **Ondulation** : $0{,}32 \\times 2{,}08 = 0{,}66\\,\\text{A}$ crête-à-crête.\n4. **Crête** : $2 + 0{,}33 = 2{,}33\\,\\text{A}$.\n\nDivisez $L$ par 2 : l’ondulation double. Réduisez $I_{out}$ sous $0{,}33\\,\\text{A}$ : le convertisseur passe en **mode discontinu**.',
          ar: '1. **نسبة الدورة**: $D = 5/12 = 0.417$؛ $T_{on} = 2.08\\,\\mu\\text{s}$ من $T = 5\\,\\mu\\text{s}$.\n2. **الميل** أثناء $T_{on}$: $\\dfrac{12 - 5}{22\\,\\mu\\text{H}} = 0.32\\,\\text{A}/\\mu\\text{s}$.\n3. **التموّج**: $0.32 \\times 2.08 = 0.66\\,\\text{A}$ من القمة إلى القمة.\n4. **القيمة القصوى**: $2 + 0.33 = 2.33\\,\\text{A}$.\n\nاقسم $L$ على 2: يتضاعف التموّج. خفّض $I_{out}$ تحت $0.33\\,\\text{A}$: يدخل المحوّل **النمط المتقطّع**.',
          en: '1. **Duty cycle**: $D = 5/12 = 0.417$; $T_{on} = 2.08\\,\\mu\\text{s}$ out of $T = 5\\,\\mu\\text{s}$.\n2. **Slope** during $T_{on}$: $\\dfrac{12 - 5}{22\\,\\mu\\text{H}} = 0.32\\,\\text{A}/\\mu\\text{s}$.\n3. **Ripple**: $0.32 \\times 2.08 = 0.66\\,\\text{A}$ peak-to-peak.\n4. **Peak**: $2 + 0.33 = 2.33\\,\\text{A}$.\n\nHalve $L$: the ripple doubles. Reduce $I_{out}$ below $0.33\\,\\text{A}$: the converter enters **discontinuous mode**.',
        },
        components: ['V_in = 12 V', 'V_out = 5 V', 'L = 22 µH', 'f = 200 kHz', 'I_out = 2 A'],
      },
      {
        id: 'lc-filter',
        pageRef: 'Ex. 10.2',
        title: { fr: 'Filtre LC : 1 mH + 10 µF (f₀ ≈ 1,6 kHz)', ar: 'مرشح LC: 1 mH + 10 µF (f₀ ≈ 1.6 kHz)', en: 'LC Filter: 1 mH + 10 µF (f₀ ≈ 1.6 kHz)' },
        summary: {
          fr: 'Le filtre coupe à $f_0 = 1{,}59\\,\\text{kHz}$. Un parasite à $10\\,\\text{kHz}$ est atténué d’environ $32\\,\\text{dB}$ (divisé par $\\approx 40$ en tension).',
          ar: 'يقطع المرشح عند $f_0 = 1.59\\,\\text{kHz}$. ويُخمَّد تشويش عند $10\\,\\text{kHz}$ بحوالي $32\\,\\text{dB}$ (يُقسم على $\\approx 40$ في الجهد).',
          en: 'The filter cuts off at $f_0 = 1.59\\,\\text{kHz}$. Interference at $10\\,\\text{kHz}$ is attenuated by about $32\\,\\text{dB}$ (divided by $\\approx 40$ in voltage).',
        },
        howItWorks: {
          fr: '- $f_0 = \\dfrac{1}{2\\pi\\sqrt{1\\,\\text{mH} \\times 10\\,\\mu\\text{F}}} = 1\\,592\\,\\text{Hz}$.\n- Chargé par $10\\,\\Omega$, le facteur $Q = R\\sqrt{C/L} = 1$ : la réponse reste plate sans pic marqué.\n- Augmentez $R$ (charge plus légère) : $Q$ monte et une **bosse de résonance** apparaît à $f_0$. C’est pourquoi les filtres d’entrée des convertisseurs doivent être **amortis**.',
          ar: '- $f_0 = \\dfrac{1}{2\\pi\\sqrt{1\\,\\text{mH} \\times 10\\,\\mu\\text{F}}} = 1\\,592\\,\\text{Hz}$.\n- مع حمل $10\\,\\Omega$ يكون العامل $Q = R\\sqrt{C/L} = 1$: تبقى الاستجابة مستوية دون قمة واضحة.\n- زِد $R$ (حمل أخفّ): يرتفع $Q$ وتظهر **حدبة رنين** عند $f_0$. ولهذا يجب **تخميد** مرشحات دخل المحوّلات.',
          en: '- $f_0 = \\dfrac{1}{2\\pi\\sqrt{1\\,\\text{mH} \\times 10\\,\\mu\\text{F}}} = 1,592\\,\\text{Hz}$.\n- Loaded with $10\\,\\Omega$, the factor $Q = R\\sqrt{C/L} = 1$: the response stays flat with no marked peak.\n- Increase $R$ (lighter load): $Q$ rises and a **resonance bump** appears at $f_0$. That is why converter input filters must be **damped**.',
        },
        components: ['L = 1 mH', 'C = 10 µF', 'R = 10 Ω', 'f₀ ≈ 1.6 kHz'],
      },
      {
        id: 'relay-flyback',
        pageRef: 'Ex. 10.3',
        title: { fr: 'Relais 12 V et diode de roue libre', ar: 'مرحّل 12 V ودايود الحماية', en: '12 V Relay and Flyback Diode' },
        summary: {
          fr: 'Bobine de relais $200\\,\\text{mH}$ / $400\\,\\Omega$ ($30\\,\\text{mA}$). Sans diode, le modèle prédit $\\approx 1{,}35\\,\\text{kV}$ sur le transistor ; avec une diode, la tension reste à $12{,}7\\,\\text{V}$.',
          ar: 'وشيعة مرحّل $200\\,\\text{mH}$ / $400\\,\\Omega$ ($30\\,\\text{mA}$). دون دايود يتوقّع النموذج $\\approx 1.35\\,\\text{kV}$ على الترانزستور؛ ومع الدايود يبقى الجهد عند $12.7\\,\\text{V}$.',
          en: 'Relay coil $200\\,\\text{mH}$ / $400\\,\\Omega$ ($30\\,\\text{mA}$). Without a diode, the model predicts $\\approx 1.35\\,\\text{kV}$ on the transistor; with a diode, the voltage stays at $12.7\\,\\text{V}$.',
        },
        howItWorks: {
          fr: '1. **Énergie stockée** : $\\tfrac{1}{2} \\times 0{,}2 \\times 0{,}03^2 = 90\\,\\mu\\text{J}$.\n2. **Sans diode** : cette énergie ne peut aller que dans la capacité parasite ($\\approx 100\\,\\text{pF}$) : $V = I\\sqrt{L/C} \\approx 1{,}3\\,\\text{kV}$. Un BC547 ($V_{CEO} = 45\\,\\text{V}$) claque bien avant.\n3. **Avec diode** (cathode au $+12\\,\\text{V}$) : le courant tourne dans la boucle bobine-diode et s’éteint en $\\approx 5\\tau = 2{,}5\\,\\text{ms}$.\n\nBasculez la diode pour comparer les deux oscillogrammes.',
          ar: '1. **الطاقة المخزّنة**: $\\tfrac{1}{2} \\times 0.2 \\times 0.03^2 = 90\\,\\mu\\text{J}$.\n2. **دون دايود**: لا يمكن لهذه الطاقة أن تذهب إلا إلى السعة الطفيلية ($\\approx 100\\,\\text{pF}$): $V = I\\sqrt{L/C} \\approx 1.3\\,\\text{kV}$. وينهار BC547 ($V_{CEO} = 45\\,\\text{V}$) قبل ذلك بكثير.\n3. **مع الدايود** (المهبط على $+12\\,\\text{V}$): يدور التيار في حلقة الوشيعة والدايود وينطفئ خلال $\\approx 5\\tau = 2.5\\,\\text{ms}$.\n\nبدّل حالة الدايود لمقارنة الإشارتين.',
          en: '1. **Stored energy**: $\\tfrac{1}{2} \\times 0.2 \\times 0.03^2 = 90\\,\\mu\\text{J}$.\n2. **Without a diode**: this energy can only go into the parasitic capacitance ($\\approx 100\\,\\text{pF}$): $V = I\\sqrt{L/C} \\approx 1.3\\,\\text{kV}$. A BC547 ($V_{CEO} = 45\\,\\text{V}$) breaks down long before.\n3. **With a diode** (cathode to $+12\\,\\text{V}$): the current circulates in the coil-diode loop and dies out in $\\approx 5\\tau = 2.5\\,\\text{ms}$.\n\nToggle the diode to compare the two waveforms.',
        },
        components: ['Relais 12 V / 400 Ω', 'L ≈ 200 mH', '1N4007', 'BC547'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans un Buck, vous **doublez la fréquence de découpage** (même $L$, mêmes tensions). Que devient l’ondulation du courant dans la bobine ?',
        ar: 'في محوّل Buck **تضاعف تردد التقطيع** (بنفس $L$ والجهود نفسها). ماذا يحدث لتموّج التيار في الوشيعة؟',
        en: 'In a Buck converter, you **double the switching frequency** (same $L$, same voltages). What happens to the coil current ripple?',
      },
      options: [
        { fr: 'Elle double', ar: 'يتضاعف', en: 'It doubles' },
        { fr: 'Elle est divisée par 2', ar: 'يُقسم على 2', en: 'It is halved' },
        { fr: 'Elle ne change pas', ar: 'لا يتغيّر', en: 'It does not change' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : divisée par 2.** $\\Delta I_L = \\dfrac{(V_{in} - V_{out})D}{L f}$ : $f$ au dénominateur. C’est pourquoi les convertisseurs modernes à $1$–$2\\,\\text{MHz}$ utilisent des selfs minuscules de $1$ à $2\\,\\mu\\text{H}$.',
        ar: '**الجواب: يُقسم على 2.** $\\Delta I_L = \\dfrac{(V_{in} - V_{out})D}{L f}$: يوجد $f$ في المقام. ولهذا تستعمل المحوّلات الحديثة عند $1$–$2\\,\\text{MHz}$ وشائع صغيرة جداً من $1$ إلى $2\\,\\mu\\text{H}$.',
        en: '**Answer: halved.** $\\Delta I_L = \\dfrac{(V_{in} - V_{out})D}{L f}$: $f$ is in the denominator. That is why modern $1$–$2\\,\\text{MHz}$ converters use tiny $1$ to $2\\,\\mu\\text{H}$ chokes.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Sur une carte Arduino avec relais, mesurez à l’oscilloscope le collecteur du transistor au relâchement, avec puis sans la diode (sonde 10×, et attention : retirez la diode **brièvement** seulement). Le pic sans diode convainc définitivement.',
      ar: '**نصيحة تربوية.** على بطاقة أردوينو مع مرحّل، قِس بالراسم جهد مجمّع الترانزستور عند التحرّر، مع الدايود ثم دونه (مسبار 10×، وانتبه: انزع الدايود **لفترة قصيرة** فقط). الذروة دون دايود تُقنع نهائياً.',
      en: '**Teaching tip.** On an Arduino relay board, scope the transistor collector at release, with then without the diode (10× probe, and be careful: remove the diode only **briefly**). The peak without the diode is utterly convincing.',
    },
  },
];
