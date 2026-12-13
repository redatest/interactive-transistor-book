import { ChapterDef } from '../types';

export const CAP_CHAPTERS: ChapterDef[] = [
  // ------------------------------------------------------------------ 1
  {
    id: 1,
    slug: 'cap-principle',
    pageRef: 'Ch. 1 · Principe',
    title: {
      fr: 'Principe de fonctionnement : deux armatures et un isolant',
      ar: 'مبدأ العمل: لبوسان وعازل',
      en: 'Working Principle: Two Plates and an Insulator',
    },
    subtitle: {
      fr: 'Un condensateur est formé de **deux conducteurs** séparés par un **isolant** (le diélectrique). Le courant ne le traverse pas : il **déplace des charges** d’une armature vers l’autre en passant par le circuit extérieur.',
      ar: 'يتكوّن المكثّف من **ناقلين** يفصل بينهما **عازل** (العازل الكهربائي). لا يعبره التيار: بل **ينقل الشحنات** من لبوس إلى آخر عبر الدارة الخارجية.',
      en: 'A capacitor is made of **two conductors** separated by an **insulator** (the dielectric). Current does not cross it: it **moves charge** from one plate to the other through the outside circuit.',
    },
    analogyTitle: { fr: 'La membrane élastique', ar: 'الغشاء المرن', en: 'The Elastic Membrane' },
    analogyText: {
      fr: 'Imaginez un tuyau coupé par une **membrane en caoutchouc** :\n\n- une pompe (la tension) pousse l’eau d’un côté ;\n- la membrane se **tend** : l’eau ne la traverse pas, mais autant d’eau entre d’un côté qu’il en sort de l’autre ;\n- plus la membrane est tendue, plus elle repousse : le débit s’arrête quand sa poussée égale celle de la pompe ;\n- relâchez la pompe : la membrane **rend** l’eau stockée.',
      ar: 'تخيّل أنبوباً يقطعه **غشاء مطّاطي**:\n\n- مضخّة (الجهد) تدفع الماء من جهة؛\n- **يتمدّد** الغشاء: لا يعبره الماء، لكن ما يدخل من جهة يساوي ما يخرج من الأخرى؛\n- كلّما تمدّد الغشاء دفع أكثر: يتوقّف التدفّق حين يساوي دفعه دفع المضخّة؛\n- أوقف المضخّة: **يعيد** الغشاء الماء المخزّن.',
      en: 'Picture a pipe cut by a **rubber membrane**:\n\n- a pump (the voltage) pushes water on one side;\n- the membrane **stretches**: water does not cross it, but as much water enters one side as leaves the other;\n- the more it stretches, the harder it pushes back: flow stops when its push equals the pump’s;\n- release the pump: the membrane **gives back** the stored water.',
    },
    theory: [
      {
        fr: "### Charge des armatures\nComme deux réservoirs séparés par une membrane : l’eau poussée d’un côté repousse celle de l’autre, sans jamais traverser.\n\nRelié à un générateur, le condensateur se charge : des électrons quittent une armature et s’accumulent sur l’autre. Les deux armatures portent des charges **égales et opposées** $+Q$ et $-Q$ : le condensateur reste globalement neutre.\n\n[Exemple : $100\\,\\mu\\text{F}$ chargé sous $9\\,\\text{V}$ porte $Q = C U = 0{,}9\\,\\text{mC}$ : $+0{,}9\\,\\text{mC}$ sur une armature, $-0{,}9\\,\\text{mC}$ sur l’autre.]\n\n[À retenir : aucun courant ne traverse l’isolant : les charges s’accumulent de part et d’autre.]",
        ar: "### شحن اللبوسين\nكخزّانين تفصلهما غشاء: الماء المدفوع من جهة يدفع ماء الجهة الأخرى دون أن يعبر أبداً.\n\nعند ربطه بمولّد يُشحن المكثّف: تغادر الإلكترونات لبوساً وتتراكم على الآخر. يحمل اللبوسان شحنتين **متساويتين ومتعاكستين** $+Q$ و $-Q$: يبقى المكثّف متعادلاً إجمالاً.\n\n[مثال : مكثّف $100\\,\\mu\\text{F}$ مشحون تحت $9\\,\\text{V}$ يحمل $Q = C U = 0{,}9\\,\\text{mC}$: $+0{,}9\\,\\text{mC}$ على لبوس و$-0{,}9\\,\\text{mC}$ على الآخر.]\n\n[للتذكّر : لا يعبر أي تيار العازل: تتراكم الشحنات على جانبيه.]",
        en: "### Charging the plates\nLike two tanks separated by a membrane: water pushed in on one side pushes water out on the other, without ever crossing.\n\nConnected to a source, the capacitor charges: electrons leave one plate and pile up on the other. The plates carry **equal and opposite** charges $+Q$ and $-Q$: the capacitor stays neutral overall.\n\n[Example : $100\\,\\mu\\text{F}$ charged to $9\\,\\text{V}$ holds $Q = C U = 0.9\\,\\text{mC}$: $+0.9\\,\\text{mC}$ on one plate, $-0.9\\,\\text{mC}$ on the other.]\n\n[Key point : no current crosses the insulator: charges build up on either side.]",
      },
      {
        fr: "### Le champ dans le diélectrique\nEntre les armatures règne un champ électrique uniforme :\n$$E = \\frac{U}{d}$$\nC’est lui qui stocke l’énergie. Chaque isolant supporte un champ maximal (rigidité diélectrique) : environ $3\\,\\text{kV/mm}$ pour l’air sec, beaucoup plus pour les films plastiques ou l’oxyde d’aluminium.\n\n[Exemple : $100\\,\\text{V}$ sur $0{,}1\\,\\text{mm}$ : $E = 1\\,\\text{kV/mm}$, sous la limite de l’air sec ($3\\,\\text{kV/mm}$).]\n\n[À retenir : la tension maximale d’un condensateur dépend de l’épaisseur et de la solidité de son isolant.]",
        ar: "### الحقل في العازل\nيسود بين اللبوسين حقل كهربائي منتظم:\n$$E = \\frac{U}{d}$$\nهو الذي يخزّن الطاقة. يتحمّل كل عازل حقلاً أقصى (المتانة العازلة): نحو $3\\,\\text{kV/mm}$ للهواء الجاف وأكثر بكثير للأغشية البلاستيكية أو أكسيد الألومنيوم.\n\n[مثال : $100\\,\\text{V}$ على $0{,}1\\,\\text{mm}$: $E = 1\\,\\text{kV/mm}$، تحت حدّ الهواء الجاف ($3\\,\\text{kV/mm}$).]\n\n[للتذكّر : أقصى جهد للمكثّف يتعلّق بسمك عازله ومتانته.]",
        en: "### The field in the dielectric\nA uniform electric field exists between the plates:\n$$E = \\frac{U}{d}$$\nIt is the field that stores the energy. Each insulator withstands a maximum field (dielectric strength): about $3\\,\\text{kV/mm}$ for dry air, much more for plastic films or aluminium oxide.\n\n[Example : $100\\,\\text{V}$ across $0.1\\,\\text{mm}$: $E = 1\\,\\text{kV/mm}$, below the dry-air limit ($3\\,\\text{kV/mm}$).]\n\n[Key point : a capacitor’s maximum voltage is set by the thickness and strength of its insulator.]",
      },
      {
        fr: "### Le rôle du diélectrique\nUn isolant de permittivité relative $\\varepsilon_r$ se **polarise** : ses molécules s’orientent et compensent une partie du champ. À tension égale, les armatures peuvent alors porter $\\varepsilon_r$ fois plus de charge.\n\n[Exemple : remplacer l’air par du polypropylène ($\\varepsilon_r = 2{,}2$) multiplie la capacité par $2{,}2$, à dimensions égales.]\n\n[À retenir : $\\varepsilon_r$ élevé = plus de charge pour la même tension.]",
        ar: "### دور العازل\nعازل ذو سماحية نسبية $\\varepsilon_r$ **يستقطب**: تتوجّه جزيئاته وتعوّض جزءاً من الحقل. وبالجهد نفسه يحمل اللبوسان عندئذ شحنة أكبر بـ $\\varepsilon_r$ مرّة.\n\n[مثال : استبدال الهواء بالبولي بروبيلين ($\\varepsilon_r = 2{,}2$) يضاعف السعة $2{,}2$ مرة بالأبعاد نفسها.]\n\n[للتذكّر : $\\varepsilon_r$ كبيرة = شحنة أكبر للجهد نفسه.]",
        en: "### What the dielectric does\nAn insulator of relative permittivity $\\varepsilon_r$ **polarises**: its molecules align and cancel part of the field. At the same voltage the plates can then hold $\\varepsilon_r$ times more charge.\n\n[Example : replacing air with polypropylene ($\\varepsilon_r = 2.2$) multiplies the capacitance by $2.2$, same size.]\n\n[Key point : higher $\\varepsilon_r$ = more charge for the same voltage.]",
      },
      {
        fr: "### Isolé, il garde sa charge\nDébranché, un condensateur idéal conserve $Q$ indéfiniment. Insérer alors un diélectrique **à charge constante** fait **baisser** la tension ($U = Q/C$) et l’énergie : le diélectrique est aspiré entre les armatures.\n\n[Note : dans la simulation, le cas « isolé » suppose une charge dans l’air puis l’insertion du diélectrique après débranchement.]\n\n[Exemple : chargé à $10\\,\\text{V}$ dans l’air puis débranché : avec un diélectrique $\\varepsilon_r = 2$, $C$ double et la tension tombe à $5\\,\\text{V}$.]\n\n[À retenir : isolé, c’est $Q$ qui reste constant ; branché, c’est $U$.]",
        ar: "### معزولاً يحتفظ بشحنته\nبعد فصله يحتفظ المكثّف المثالي بـ $Q$ إلى ما لا نهاية. إدخال عازل عندئذ **بشحنة ثابتة** **يُخفض** الجهد ($U = Q/C$) والطاقة: يُجذب العازل بين اللبوسين.\n\n[ملاحظة: في المحاكاة تفترض حالة « المعزول » شحناً في الهواء ثم إدخال العازل بعد الفصل.]\n\n[مثال : مشحون عند $10\\,\\text{V}$ في الهواء ثم مفصول: مع عازل $\\varepsilon_r = 2$ تتضاعف $C$ وينخفض الجهد إلى $5\\,\\text{V}$.]\n\n[للتذكّر : مفصولاً تبقى $Q$ ثابتة؛ وموصولاً يبقى $U$ ثابتاً.]",
        en: "### Isolated, it keeps its charge\nDisconnected, an ideal capacitor keeps $Q$ forever. Inserting a dielectric **at constant charge** then **lowers** the voltage ($U = Q/C$) and the energy: the dielectric is pulled in between the plates.\n\n[Note: in the simulation, the “isolated” case assumes charging in air, then inserting the dielectric after disconnection.]\n\n[Example : charged to $10\\,\\text{V}$ in air then disconnected: with an $\\varepsilon_r = 2$ dielectric, $C$ doubles and the voltage drops to $5\\,\\text{V}$.]\n\n[Key point : isolated, $Q$ stays constant; connected, $U$ does.]",
      },
    ],
    formula: '$Q = C \\cdot U \\quad \\cdot \\quad E = \\dfrac{U}{d}$',
    formulaVars: [
      { symbol: '$Q$', meaning: { fr: 'Charge d’une armature', ar: 'شحنة لبوس', en: 'Charge on one plate' }, unit: '$\\text{C}$' },
      { symbol: '$U$', meaning: { fr: 'Tension aux bornes', ar: 'الجهد بين الطرفين', en: 'Voltage across' }, unit: '$\\text{V}$' },
      { symbol: '$d$', meaning: { fr: 'Épaisseur du diélectrique', ar: 'سمك العازل', en: 'Dielectric thickness' }, unit: '$\\text{m}$' },
      { symbol: '$E$', meaning: { fr: 'Champ électrique', ar: 'الحقل الكهربائي', en: 'Electric field' }, unit: '$\\text{V/m}$' },
    ],
    examples: [
      {
        id: 'plates-air',
        pageRef: 'Ex. 1.1',
        title: { fr: 'Deux plaques dans l’air', ar: 'صفيحتان في الهواء', en: 'Two Plates in Air' },
        summary: {
          fr: 'Deux plaques de $100\\,\\text{cm}^2$ à $1\\,\\text{mm}$ sous $100\\,\\text{V}$ : $C = 88{,}5\\,\\text{pF}$, $Q = 8{,}85\\,\\text{nC}$. Une charge minuscule : il faut de grandes surfaces et de faibles épaisseurs.',
          ar: 'صفيحتان مساحتهما $100\\,\\text{cm}^2$ على بعد $1\\,\\text{mm}$ تحت $100\\,\\text{V}$: $C = 88.5\\,\\text{pF}$ و $Q = 8.85\\,\\text{nC}$. شحنة ضئيلة: نحتاج مساحات كبيرة وسماكات صغيرة.',
          en: 'Two $100\\,\\text{cm}^2$ plates $1\\,\\text{mm}$ apart at $100\\,\\text{V}$: $C = 88.5\\,\\text{pF}$, $Q = 8.85\\,\\text{nC}$. A tiny charge: large areas and thin gaps are needed.',
        },
        howItWorks: {
          fr: '1. $C = \\varepsilon_0 A / d = 8{,}85\\times10^{-12} \\times 0{,}01 / 0{,}001 = 88{,}5\\,\\text{pF}$.\n2. $Q = C U = 8{,}85\\,\\text{nC}$.\n3. $E = U/d = 0{,}1\\,\\text{kV/mm}$, loin des $3\\,\\text{kV/mm}$ de claquage de l’air.\n4. Énergie : $W = \\tfrac12 C U^2 = 443\\,\\text{nJ}$.',
          ar: '1. $C = \\varepsilon_0 A / d = 8.85\\times10^{-12} \\times 0.01 / 0.001 = 88.5\\,\\text{pF}$.\n2. $Q = C U = 8.85\\,\\text{nC}$.\n3. $E = U/d = 0.1\\,\\text{kV/mm}$، بعيداً عن $3\\,\\text{kV/mm}$ لانهيار الهواء.\n4. الطاقة: $W = \\tfrac12 C U^2 = 443\\,\\text{nJ}$.',
          en: '1. $C = \\varepsilon_0 A / d = 8.85\\times10^{-12} \\times 0.01 / 0.001 = 88.5\\,\\text{pF}$.\n2. $Q = C U = 8.85\\,\\text{nC}$.\n3. $E = U/d = 0.1\\,\\text{kV/mm}$, far from air’s $3\\,\\text{kV/mm}$ breakdown.\n4. Energy: $W = \\tfrac12 C U^2 = 443\\,\\text{nJ}$.',
        },
        components: ['A = 100 cm²', 'd = 1 mm', 'U = 100 V', 'εr = 1'],
      },
      {
        id: 'plates-dielectric',
        pageRef: 'Ex. 1.2',
        title: { fr: 'Avec un diélectrique (εr = 4)', ar: 'مع عازل (εr = 4)', en: 'With a Dielectric (εr = 4)' },
        summary: {
          fr: 'Une plaque de verre époxy ($\\varepsilon_r = 4$) entre les armatures, générateur branché : $C = 354\\,\\text{pF}$, $Q = 35{,}4\\,\\text{nC}$. La charge est multipliée par 4 à tension égale.',
          ar: 'صفيحة إيبوكسي زجاجي ($\\varepsilon_r = 4$) بين اللبوسين والمولّد موصول: $C = 354\\,\\text{pF}$ و $Q = 35.4\\,\\text{nC}$. تتضاعف الشحنة 4 مرّات بالجهد نفسه.',
          en: 'An epoxy-glass sheet ($\\varepsilon_r = 4$) between the plates, source connected: $C = 354\\,\\text{pF}$, $Q = 35.4\\,\\text{nC}$. The charge is multiplied by 4 at the same voltage.',
        },
        howItWorks: {
          fr: '- $U$ est imposée par le générateur ($100\\,\\text{V}$), $E = U/d$ ne change pas.\n- La polarisation du diélectrique permet d’accumuler 4 fois plus de charge : le générateur fournit $26{,}6\\,\\text{nC}$ de plus.\n- Énergie stockée : $W = 1{,}77\\,\\mu\\text{J}$ (×4).',
          ar: '- يفرض المولّد $U$ ($100\\,\\text{V}$)، فلا يتغيّر $E = U/d$.\n- يسمح استقطاب العازل بتراكم شحنة أكبر بأربع مرّات: يقدّم المولّد $26.6\\,\\text{nC}$ إضافية.\n- الطاقة المخزّنة: $W = 1.77\\,\\mu\\text{J}$ (×4).',
          en: '- $U$ is set by the source ($100\\,\\text{V}$), $E = U/d$ is unchanged.\n- Dielectric polarisation lets 4 times more charge build up: the source supplies $26.6\\,\\text{nC}$ more.\n- Stored energy: $W = 1.77\\,\\mu\\text{J}$ (×4).',
        },
        components: ['εr = 4', 'U = 100 V', 'C = 354 pF'],
      },
      {
        id: 'plates-isolated',
        pageRef: 'Ex. 1.3',
        title: { fr: 'Condensateur débranché', ar: 'مكثّف مفصول', en: 'Disconnected Capacitor' },
        summary: {
          fr: 'Chargé à $100\\,\\text{V}$ dans l’air puis débranché, on insère le diélectrique : $Q$ reste $8{,}85\\,\\text{nC}$, la tension tombe à $25\\,\\text{V}$ et l’énergie à $111\\,\\text{nJ}$.',
          ar: 'بعد شحنه بـ $100\\,\\text{V}$ في الهواء ثم فصله نُدخل العازل: تبقى $Q$ مساوية لـ $8.85\\,\\text{nC}$، وينخفض الجهد إلى $25\\,\\text{V}$ والطاقة إلى $111\\,\\text{nJ}$.',
          en: 'Charged to $100\\,\\text{V}$ in air then disconnected, the dielectric is inserted: $Q$ stays $8.85\\,\\text{nC}$, the voltage drops to $25\\,\\text{V}$ and the energy to $111\\,\\text{nJ}$.',
        },
        howItWorks: {
          fr: '1. Sans circuit, la charge ne peut ni entrer ni sortir : $Q$ est constante.\n2. $C$ passe à $354\\,\\text{pF}$, donc $U = Q/C = 25\\,\\text{V}$.\n3. $W = Q^2/(2C)$ passe de $443$ à $111\\,\\text{nJ}$ : les $332\\,\\text{nJ}$ manquants sont le travail des forces qui **aspirent** la plaque.',
          ar: '1. بلا دارة لا تدخل الشحنة ولا تخرج: $Q$ ثابتة.\n2. تصبح $C$ مساوية لـ $354\\,\\text{pF}$، إذن $U = Q/C = 25\\,\\text{V}$.\n3. تنتقل $W = Q^2/(2C)$ من $443$ إلى $111\\,\\text{nJ}$: الـ $332\\,\\text{nJ}$ الناقصة هي عمل القوى التي **تجذب** الصفيحة.',
          en: '1. With no circuit, charge can neither enter nor leave: $Q$ is constant.\n2. $C$ becomes $354\\,\\text{pF}$, so $U = Q/C = 25\\,\\text{V}$.\n3. $W = Q^2/(2C)$ falls from $443$ to $111\\,\\text{nJ}$: the missing $332\\,\\text{nJ}$ is the work of the forces **pulling** the sheet in.',
        },
        components: ['Q = 8.85 nC', 'εr: 1 → 4', 'U: 100 → 25 V'],
      },
    ],
    prediction: {
      question: {
        fr: 'Un condensateur chargé est débranché. On **écarte** ses armatures (d × 2). Sa tension…',
        ar: 'مكثّف مشحون مفصول. **نُبعد** لبوسيه (d × 2). جهده…',
        en: 'A charged capacitor is disconnected. Its plates are **pulled apart** (d × 2). Its voltage…',
      },
      options: [
        { fr: 'double', ar: 'يتضاعف', en: 'doubles' },
        { fr: 'est divisée par 2', ar: 'ينقسم على 2', en: 'is halved' },
        { fr: 'ne change pas', ar: 'لا يتغيّر', en: 'does not change' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : elle double.** $Q$ est constante (circuit ouvert) et $C = \\varepsilon A/d$ est divisée par 2 : $U = Q/C$ double. Le champ $E = U/d$ reste le même. L’énergie double aussi : c’est le travail fourni pour séparer les armatures qui s’attirent.',
        ar: '**الجواب: يتضاعف.** $Q$ ثابتة (دارة مفتوحة) و $C = \\varepsilon A/d$ تنقسم على 2: يتضاعف $U = Q/C$. يبقى الحقل $E = U/d$ نفسه. وتتضاعف الطاقة أيضاً: إنها العمل المبذول لفصل لبوسين يتجاذبان.',
        en: '**Answer: it doubles.** $Q$ is constant (open circuit) and $C = \\varepsilon A/d$ is halved: $U = Q/C$ doubles. The field $E = U/d$ stays the same. The energy doubles too: it is the work done to separate plates that attract each other.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Deux feuilles d’aluminium et une pochette plastique suffisent à fabriquer un condensateur mesurable au multimètre (quelques nF). Faites varier la surface de recouvrement et l’épaisseur (plusieurs pochettes) pour retrouver $C \\propto A/d$.',
      ar: '**نصيحة تربوية.** تكفي ورقتا ألومنيوم وغلاف بلاستيكي لصنع مكثّف يُقاس بالمتعدّد (بضعة nF). غيّر مساحة التراكب والسمك (عدّة أغلفة) لإيجاد $C \\propto A/d$.',
      en: '**Teaching tip.** Two aluminium foil sheets and a plastic sleeve are enough to build a capacitor measurable with a multimeter (a few nF). Vary the overlap area and thickness (several sleeves) to find $C \\propto A/d$.',
    },
  },

  // ------------------------------------------------------------------ 2
  {
    id: 2,
    slug: 'cap-capacitance',
    pageRef: 'Ch. 2 · Capacité',
    title: {
      fr: 'Capacité : unité et formules',
      ar: 'السعة: الوحدة والصيغ',
      en: 'Capacitance: Unit and Formulas',
    },
    subtitle: {
      fr: 'La **capacité** $C = Q/U$ mesure la charge stockée par volt. Elle ne dépend que de la **géométrie** et du **diélectrique** : $C = \\varepsilon_0 \\varepsilon_r A / d$.',
      ar: '**السعة** $C = Q/U$ تقيس الشحنة المخزّنة لكل فولط. ولا تتعلّق إلا **بالهندسة** و**العازل**: $C = \\varepsilon_0 \\varepsilon_r A / d$.',
      en: '**Capacitance** $C = Q/U$ measures the charge stored per volt. It depends only on **geometry** and **dielectric**: $C = \\varepsilon_0 \\varepsilon_r A / d$.',
    },
    analogyTitle: { fr: 'La largeur du réservoir', ar: 'عرض الخزّان', en: 'The Tank’s Width' },
    analogyText: {
      fr: 'Un réservoir vertical se remplit d’eau :\n\n- la **hauteur** d’eau est la tension $U$ ;\n- le **volume** stocké est la charge $Q$ ;\n- la **section** du réservoir est la capacité $C$.\n\nUn réservoir large stocke beaucoup d’eau pour une faible hauteur : c’est une grande capacité.',
      ar: 'خزّان عمودي يمتلئ بالماء:\n\n- **ارتفاع** الماء هو الجهد $U$؛\n- **الحجم** المخزّن هو الشحنة $Q$؛\n- **مقطع** الخزّان هو السعة $C$.\n\nالخزّان العريض يخزّن ماءً كثيراً بارتفاع قليل: إنها سعة كبيرة.',
      en: 'A vertical tank fills with water:\n\n- the water **height** is the voltage $U$;\n- the stored **volume** is the charge $Q$;\n- the tank’s **cross-section** is the capacitance $C$.\n\nA wide tank stores a lot of water at a low height: that is a large capacitance.',
    },
    theory: [
      {
        fr: "### Le farad\n$1\\,\\text{F} = 1\\,\\text{C/V}$ est une unité énorme. En pratique :\n- $\\text{pF}$ ($10^{-12}$) : céramiques de haute fréquence ;\n- $\\text{nF}$ ($10^{-9}$) et $\\mu\\text{F}$ ($10^{-6}$) : découplage, filtrage, liaison ;\n- $\\text{mF}$ et plus : électrolytiques de puissance ;\n- $\\text{F}$ : supercondensateurs.\n\n[Exemple : un découplage typique fait $100\\,\\text{nF} = 0{,}1\\,\\mu\\text{F}$ ; un supercondensateur de $1\\,\\text{F}$ vaut dix millions de fois plus.]\n\n[À retenir : pF → nF → µF : chaque pas multiplie par $1\\,000$.]",
        ar: "### الفاراد\n$1\\,\\text{F} = 1\\,\\text{C/V}$ وحدة ضخمة. عملياً:\n- $\\text{pF}$ ($10^{-12}$): خزفيات التردّد العالي؛\n- $\\text{nF}$ ($10^{-9}$) و $\\mu\\text{F}$ ($10^{-6}$): فصل التغذية والترشيح والربط؛\n- $\\text{mF}$ فأكثر: كهركيميائيات القدرة؛\n- $\\text{F}$: المكثّفات الفائقة.\n\n[مثال : مكثّف فصل نموذجي قيمته $100\\,\\text{nF} = 0{,}1\\,\\mu\\text{F}$؛ ومكثّف فائق $1\\,\\text{F}$ أكبر منه بعشرة ملايين مرة.]\n\n[للتذكّر : pF ← nF ← µF: كل خطوة تضرب في $1\\,000$.]",
        en: "### The farad\n$1\\,\\text{F} = 1\\,\\text{C/V}$ is a huge unit. In practice:\n- $\\text{pF}$ ($10^{-12}$): high-frequency ceramics;\n- $\\text{nF}$ ($10^{-9}$) and $\\mu\\text{F}$ ($10^{-6}$): decoupling, filtering, coupling;\n- $\\text{mF}$ and above: power electrolytics;\n- $\\text{F}$: supercapacitors.\n\n[Example : a typical decoupling cap is $100\\,\\text{nF} = 0.1\\,\\mu\\text{F}$; a $1\\,\\text{F}$ supercapacitor is ten million times larger.]\n\n[Key point : pF → nF → µF: each step is ×$1{,}000$.]",
      },
      {
        fr: "### Le condensateur plan\n$$C = \\varepsilon_0 \\varepsilon_r \\frac{A}{d}, \\qquad \\varepsilon_0 = 8{,}85 \\times 10^{-12}\\,\\text{F/m}$$\nTrois leviers : **grande surface** $A$, **faible épaisseur** $d$, **permittivité** $\\varepsilon_r$ élevée (air 1, polypropylène 2,2, oxyde d’aluminium ≈ 9,5, céramique X7R ≈ 2000 à 4000).\n\n[Exemple : deux plaques de $10 \\times 10\\,\\text{cm}$ dans l’air, à $1\\,\\text{mm}$ : $C = 8{,}85 \\times 10^{-12} \\times 0{,}01 / 0{,}001 \\approx 89\\,\\text{pF}$, très peu.]\n\n[À retenir : grande surface, faible épaisseur, bon diélectrique : c’est tout le secret d’une grande capacité.]",
        ar: "### المكثّف المستوي\n$$C = \\varepsilon_0 \\varepsilon_r \\frac{A}{d}, \\qquad \\varepsilon_0 = 8.85 \\times 10^{-12}\\,\\text{F/m}$$\nثلاث روافع: **مساحة كبيرة** $A$، **سمك صغير** $d$، **سماحية** $\\varepsilon_r$ مرتفعة (الهواء 1، البولي بروبيلين 2.2، أكسيد الألومنيوم ≈ 9.5، خزف X7R ≈ 2000 إلى 4000).\n\n[مثال : صفيحتان $10 \\times 10\\,\\text{cm}$ في الهواء على بعد $1\\,\\text{mm}$: $C = 8{,}85 \\times 10^{-12} \\times 0{,}01 / 0{,}001 \\approx 89\\,\\text{pF}$، قليلة جداً.]\n\n[للتذكّر : مساحة كبيرة، سمك صغير، عازل جيد: هذا كل سرّ السعة الكبيرة.]",
        en: "### The parallel-plate capacitor\n$$C = \\varepsilon_0 \\varepsilon_r \\frac{A}{d}, \\qquad \\varepsilon_0 = 8.85 \\times 10^{-12}\\,\\text{F/m}$$\nThree levers: **large area** $A$, **thin gap** $d$, **high permittivity** $\\varepsilon_r$ (air 1, polypropylene 2.2, aluminium oxide ≈ 9.5, X7R ceramic ≈ 2000 to 4000).\n\n[Example : two $10 \\times 10\\,\\text{cm}$ plates in air, $1\\,\\text{mm}$ apart: $C = 8.85 \\times 10^{-12} \\times 0.01 / 0.001 \\approx 89\\,\\text{pF}$, very little.]\n\n[Key point : large area, thin gap, good dielectric: that is the whole secret of a large capacitance.]",
      },
      {
        fr: "### Les technologies\n- **Céramique multicouche (MLCC)** : des centaines de couches empilées, petit volume ; la capacité X7R/Y5V baisse avec la tension continue appliquée.\n- **Film** (polyester, polypropylène) : stable, faibles pertes, non polarisé.\n- **Électrolytique aluminium** : oxyde de quelques dizaines de nm sur un ruban gravé ; grande capacité mais **polarisé**.\n- **Supercondensateur** : double couche électrochimique, quelques volts seulement.\n\n[Exemple : $1\\,000\\,\\mu\\text{F}$ sous $25\\,\\text{V}$ → électrolytique ; $100\\,\\text{nF}$ de découplage → céramique ; filtre audio précis → film.]\n\n[À retenir : un électrolytique est polarisé : le $+$ au $+$, sinon il peut gonfler ou exploser.]",
        ar: "### التقنيات\n- **خزفي متعدّد الطبقات (MLCC)**: مئات الطبقات المكدّسة في حجم صغير؛ تنخفض سعة X7R/Y5V مع الجهد المستمرّ المطبّق.\n- **غشائي** (بوليستر، بولي بروبيلين): مستقرّ، ضعيف الضياع، غير مستقطب.\n- **كهركيميائي ألومنيوم**: أكسيد ببضع عشرات من nm على شريط محفور؛ سعة كبيرة لكنه **مستقطب**.\n- **مكثّف فائق**: طبقة مزدوجة كهركيميائية، بضعة فولطات فقط.\n\n[مثال : $1\\,000\\,\\mu\\text{F}$ تحت $25\\,\\text{V}$ ← كيميائي؛ $100\\,\\text{nF}$ للفصل ← خزفي؛ مرشّح صوتي دقيق ← غشائي.]\n\n[للتذكّر : المكثّف الكيميائي مستقطب: $+$ إلى $+$، وإلا قد ينتفخ أو ينفجر.]",
        en: "### Technologies\n- **Multilayer ceramic (MLCC)**: hundreds of stacked layers in a small volume; X7R/Y5V capacitance drops with applied DC voltage.\n- **Film** (polyester, polypropylene): stable, low loss, non-polarised.\n- **Aluminium electrolytic**: an oxide a few tens of nm thick on an etched foil; large capacitance but **polarised**.\n- **Supercapacitor**: electrochemical double layer, only a few volts.\n\n[Example : $1{,}000\\,\\mu\\text{F}$ at $25\\,\\text{V}$ → electrolytic; $100\\,\\text{nF}$ decoupling → ceramic; precise audio filter → film.]\n\n[Key point : an electrolytic is polarised: $+$ to $+$, or it can bulge or burst.]",
      },
      {
        fr: "### Lire la valeur\nUn code à 3 chiffres donne la valeur en pF : deux chiffres significatifs puis le multiplicateur. $104 = 10 \\times 10^4\\,\\text{pF} = 100\\,\\text{nF}$. Une lettre suit souvent pour la tolérance (J ±5 %, K ±10 %, M ±20 %). Voir l’onglet **Outils**.\n\n[Exemple : $472\\text{K}$ = $47 \\times 10^2\\,\\text{pF} = 4{,}7\\,\\text{nF}$ à $\\pm 10\\,\\%$.]\n\n[À retenir : deux chiffres, puis le nombre de zéros, en picofarads.]",
        ar: "### قراءة القيمة\nرمز من 3 أرقام يعطي القيمة بـ pF: رقمان معنويان ثم المضاعف. $104 = 10 \\times 10^4\\,\\text{pF} = 100\\,\\text{nF}$. وغالباً يتبعه حرف للتفاوت (J ±5 %، K ±10 %، M ±20 %). انظر تبويب **الأدوات**.\n\n[مثال : $472\\text{K}$ = $47 \\times 10^2\\,\\text{pF} = 4{,}7\\,\\text{nF}$ بتفاوت $\\pm 10\\,\\%$.]\n\n[للتذكّر : رقمان ثم عدد الأصفار، بالبيكوفاراد.]",
        en: "### Reading the value\nA 3-digit code gives the value in pF: two significant digits then the multiplier. $104 = 10 \\times 10^4\\,\\text{pF} = 100\\,\\text{nF}$. A letter often follows for tolerance (J ±5 %, K ±10 %, M ±20 %). See the **Tools** tab.\n\n[Example : $472\\text{K}$ = $47 \\times 10^2\\,\\text{pF} = 4.7\\,\\text{nF}$ at $\\pm 10\\,\\%$.]\n\n[Key point : two digits, then the number of zeros, in picofarads.]",
      },
    ],
    formula: '$C = \\dfrac{Q}{U} = \\varepsilon_0 \\varepsilon_r \\dfrac{A}{d}$',
    formulaVars: [
      { symbol: '$C$', meaning: { fr: 'Capacité', ar: 'السعة', en: 'Capacitance' }, unit: '$\\text{F}$' },
      { symbol: '$\\varepsilon_r$', meaning: { fr: 'Permittivité relative', ar: 'السماحية النسبية', en: 'Relative permittivity' }, unit: '—' },
      { symbol: '$A$', meaning: { fr: 'Surface en regard', ar: 'المساحة المتقابلة', en: 'Facing area' }, unit: '$\\text{m}^2$' },
      { symbol: '$d$', meaning: { fr: 'Épaisseur', ar: 'السمك', en: 'Gap' }, unit: '$\\text{m}$' },
    ],
    examples: [
      {
        id: 'cap-plates',
        pageRef: 'Ex. 2.1',
        title: { fr: 'Condensateur plan à air', ar: 'مكثّف مستوٍ هوائي', en: 'Air Parallel-Plate Capacitor' },
        summary: {
          fr: '$100\\,\\text{cm}^2$, $1\\,\\text{mm}$, air : $88{,}5\\,\\text{pF}$ seulement. Pour obtenir $1\\,\\mu\\text{F}$ ainsi, il faudrait plus de $110\\,\\text{m}^2$ de plaques.',
          ar: '$100\\,\\text{cm}^2$ و $1\\,\\text{mm}$ وهواء: $88.5\\,\\text{pF}$ فقط. وللحصول على $1\\,\\mu\\text{F}$ بهذه الطريقة نحتاج أكثر من $110\\,\\text{m}^2$ من الصفائح.',
          en: '$100\\,\\text{cm}^2$, $1\\,\\text{mm}$, air: only $88.5\\,\\text{pF}$. Getting $1\\,\\mu\\text{F}$ this way would take over $110\\,\\text{m}^2$ of plates.',
        },
        howItWorks: {
          fr: '- $C = 8{,}85\\times10^{-12} \\times 10^{-2} / 10^{-3} = 88{,}5\\,\\text{pF}$.\n- Pour $1\\,\\mu\\text{F}$ : $A = C d / \\varepsilon_0 = 10^{-6} \\times 10^{-3} / 8{,}85\\times10^{-12} \\approx 113\\,\\text{m}^2$.\n- D’où les trois leviers : réduire $d$, augmenter $\\varepsilon_r$, empiler ou enrouler.',
          ar: '- $C = 8.85\\times10^{-12} \\times 10^{-2} / 10^{-3} = 88.5\\,\\text{pF}$.\n- لـ $1\\,\\mu\\text{F}$: $A = C d / \\varepsilon_0 = 10^{-6} \\times 10^{-3} / 8.85\\times10^{-12} \\approx 113\\,\\text{m}^2$.\n- ومن هنا الروافع الثلاث: تقليص $d$، رفع $\\varepsilon_r$، التكديس أو اللفّ.',
          en: '- $C = 8.85\\times10^{-12} \\times 10^{-2} / 10^{-3} = 88.5\\,\\text{pF}$.\n- For $1\\,\\mu\\text{F}$: $A = C d / \\varepsilon_0 = 10^{-6} \\times 10^{-3} / 8.85\\times10^{-12} \\approx 113\\,\\text{m}^2$.\n- Hence the three levers: shrink $d$, raise $\\varepsilon_r$, stack or roll.',
        },
        components: ['A = 100 cm²', 'd = 1 mm', 'air'],
      },
      {
        id: 'cap-mlcc',
        pageRef: 'Ex. 2.2',
        title: { fr: 'Céramique multicouche', ar: 'خزفي متعدّد الطبقات', en: 'Multilayer Ceramic' },
        summary: {
          fr: '100 couches de $1\\,\\text{mm}^2$, $5\\,\\mu\\text{m}$ de céramique $\\varepsilon_r = 2000$ : $3{,}54\\,\\text{nF}$ par couche, $354\\,\\text{nF}$ au total dans un boîtier de quelques millimètres.',
          ar: '100 طبقة بمساحة $1\\,\\text{mm}^2$ و $5\\,\\mu\\text{m}$ من خزف $\\varepsilon_r = 2000$: $3.54\\,\\text{nF}$ لكل طبقة، و $354\\,\\text{nF}$ إجمالاً في علبة ببضعة ملّيمترات.',
          en: '100 layers of $1\\,\\text{mm}^2$, $5\\,\\mu\\text{m}$ of $\\varepsilon_r = 2000$ ceramic: $3.54\\,\\text{nF}$ per layer, $354\\,\\text{nF}$ in total in a package a few millimetres across.',
        },
        howItWorks: {
          fr: '1. Une couche : $8{,}85\\times10^{-12} \\times 2000 \\times 10^{-6} / 5\\times10^{-6} = 3{,}54\\,\\text{nF}$.\n2. Les électrodes sont reliées alternativement aux deux bornes : les couches sont **en parallèle**.\n3. $C = 100 \\times 3{,}54\\,\\text{nF} = 354\\,\\text{nF}$.',
          ar: '1. طبقة واحدة: $8.85\\times10^{-12} \\times 2000 \\times 10^{-6} / 5\\times10^{-6} = 3.54\\,\\text{nF}$.\n2. تُربط الأقطاب بالتناوب إلى الطرفين: الطبقات **على التوازي**.\n3. $C = 100 \\times 3.54\\,\\text{nF} = 354\\,\\text{nF}$.',
          en: '1. One layer: $8.85\\times10^{-12} \\times 2000 \\times 10^{-6} / 5\\times10^{-6} = 3.54\\,\\text{nF}$.\n2. Electrodes connect alternately to the two terminals: the layers are **in parallel**.\n3. $C = 100 \\times 3.54\\,\\text{nF} = 354\\,\\text{nF}$.',
        },
        components: ['N = 100', 'A = 1 mm²', 'd = 5 µm', 'εr = 2000'],
      },
      {
        id: 'cap-electrolytic',
        pageRef: 'Ex. 2.3',
        title: { fr: 'Électrolytique aluminium', ar: 'كهركيميائي ألومنيوم', en: 'Aluminium Electrolytic' },
        summary: {
          fr: 'Un ruban gravé de $500\\,\\text{cm}^2$ couvert d’oxyde de $14\\,\\text{nm}$ ($\\varepsilon_r = 9{,}5$) : $300\\,\\mu\\text{F}$. L’oxyde très mince limite la tension et impose une **polarité**.',
          ar: 'شريط محفور مساحته $500\\,\\text{cm}^2$ مغطّى بأكسيد سمكه $14\\,\\text{nm}$ ($\\varepsilon_r = 9.5$): $300\\,\\mu\\text{F}$. الأكسيد الرقيق جداً يحدّ الجهد ويفرض **قطبية**.',
          en: 'An etched foil of $500\\,\\text{cm}^2$ coated with $14\\,\\text{nm}$ of oxide ($\\varepsilon_r = 9.5$): $300\\,\\mu\\text{F}$. The very thin oxide limits the voltage and imposes a **polarity**.',
        },
        howItWorks: {
          fr: '- $C = 8{,}85\\times10^{-12} \\times 9{,}5 \\times 0{,}05 / 1{,}4\\times10^{-8} \\approx 300\\,\\mu\\text{F}$.\n- L’épaisseur d’oxyde est formée électrochimiquement, environ $1{,}4\\,\\text{nm}$ par volt de tension de formation.\n- En inverse, l’oxyde se dissout : courant de fuite, échauffement, gaz, voire explosion.',
          ar: '- $C = 8.85\\times10^{-12} \\times 9.5 \\times 0.05 / 1.4\\times10^{-8} \\approx 300\\,\\mu\\text{F}$.\n- يُكوَّن سمك الأكسيد كهركيميائياً، نحو $1.4\\,\\text{nm}$ لكل فولط من جهد التكوين.\n- بالعكس يذوب الأكسيد: تيار تسرّب وتسخين وغاز بل وانفجار.',
          en: '- $C = 8.85\\times10^{-12} \\times 9.5 \\times 0.05 / 1.4\\times10^{-8} \\approx 300\\,\\mu\\text{F}$.\n- The oxide thickness is grown electrochemically, about $1.4\\,\\text{nm}$ per volt of forming voltage.\n- Reverse-biased, the oxide dissolves: leakage, heating, gas, even explosion.',
        },
        components: ['A = 500 cm²', 'd = 14 nm', 'εr = 9.5', 'polarised'],
      },
    ],
    prediction: {
      question: {
        fr: 'On double la surface $A$ **et** l’épaisseur $d$ d’un condensateur plan. Sa capacité…',
        ar: 'نضاعف المساحة $A$ **والسمك** $d$ لمكثّف مستوٍ. سعته…',
        en: 'A parallel-plate capacitor’s area $A$ **and** gap $d$ are both doubled. Its capacitance…',
      },
      options: [
        { fr: 'double', ar: 'تتضاعف', en: 'doubles' },
        { fr: 'ne change pas', ar: 'لا تتغيّر', en: 'does not change' },
        { fr: 'est multipliée par 4', ar: 'تُضرب في 4', en: 'is multiplied by 4' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : inchangée.** $C \\propto A/d$ : les deux facteurs 2 se compensent. En revanche, la tension de claquage double (le diélectrique est deux fois plus épais) et le volume est multiplié par 4.',
        ar: '**الجواب: لا تتغيّر.** $C \\propto A/d$: يتعادل العاملان 2. في المقابل يتضاعف جهد الانهيار (العازل أسمك مرّتين) ويتضاعف الحجم 4 مرّات.',
        en: '**Answer: unchanged.** $C \\propto A/d$: the two factors of 2 cancel. On the other hand the breakdown voltage doubles (the dielectric is twice as thick) and the volume is multiplied by 4.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Faites mesurer au capacimètre un MLCC X7R de $10\\,\\mu\\text{F}$ puis polarisez-le à sa tension nominale : sa capacité réelle peut chuter de plus de moitié. C’est un écart fréquent entre valeur marquée et valeur en service.',
      ar: '**نصيحة تربوية.** اطلب قياس MLCC من نوع X7R بسعة $10\\,\\mu\\text{F}$ بمقياس السعة ثم استقطبه بجهده الاسمي: قد تنخفض سعته الفعلية إلى أقل من النصف. إنه فرق شائع بين القيمة المكتوبة والقيمة في الخدمة.',
      en: '**Teaching tip.** Have students measure a $10\\,\\mu\\text{F}$ X7R MLCC with a capacitance meter, then bias it at its rated voltage: its real capacitance can drop by more than half. It is a common gap between marked and in-service value.',
    },
  },

  // ------------------------------------------------------------------ 3
  {
    id: 3,
    slug: 'cap-didt',
    pageRef: 'Ch. 3 · i = C du/dt',
    title: {
      fr: 'Relation tension-courant : i = C du/dt',
      ar: 'علاقة الجهد بالتيار: i = C du/dt',
      en: 'Voltage–Current Relation: i = C du/dt',
    },
    subtitle: {
      fr: 'Le courant dans un condensateur n’est pas lié à la tension, mais à sa **vitesse de variation**. Tension constante : courant nul. Tension qui varie vite : courant fort.',
      ar: 'لا يرتبط التيار في المكثّف بالجهد بل **بسرعة تغيّره**. جهد ثابت: تيار منعدم. جهد يتغيّر بسرعة: تيار قوي.',
      en: 'The current in a capacitor is not tied to the voltage but to its **rate of change**. Constant voltage: zero current. Fast-changing voltage: strong current.',
    },
    analogyTitle: { fr: 'Le débit et le niveau', ar: 'التدفّق والمستوى', en: 'Flow and Level' },
    analogyText: {
      fr: 'Dans un réservoir, le **débit** d’entrée n’est pas fixé par le niveau d’eau, mais par la **vitesse à laquelle il monte** :\n\n- niveau stable → débit nul, même si le réservoir est plein ;\n- niveau qui monte lentement → petit débit ;\n- niveau qui monte vite → gros débit.\n\nPlus le réservoir est large ($C$), plus il faut de débit pour faire monter le niveau à la même vitesse.',
      ar: 'في خزّان، لا يحدّد مستوى الماء **التدفّق** الداخل بل **سرعة ارتفاعه**:\n\n- مستوى ثابت ← تدفّق منعدم حتى لو كان الخزّان ممتلئاً؛\n- مستوى يرتفع ببطء ← تدفّق صغير؛\n- مستوى يرتفع بسرعة ← تدفّق كبير.\n\nكلّما كان الخزّان أعرض ($C$) احتجنا تدفّقاً أكبر لرفع المستوى بالسرعة نفسها.',
      en: 'In a tank, the inflow is not set by the water level but by **how fast it rises**:\n\n- steady level → zero flow, even if the tank is full;\n- slowly rising level → small flow;\n- fast rising level → large flow.\n\nThe wider the tank ($C$), the more flow it takes to raise the level at the same speed.',
    },
    theory: [
      {
        fr: "### D’où vient la relation\nLe courant ne dépend pas de la tension elle-même, mais de **la vitesse à laquelle elle change**.\n\nPar définition $i = dq/dt$ et $q = C u$. Si $C$ est constante :\n$$i = C \\frac{du}{dt}$$\nEn convention récepteur, $i > 0$ quand le condensateur se charge ($u$ augmente) et $i < 0$ quand il se décharge.\n\n[Exemple : $C = 10\\,\\mu\\text{F}$ et une tension qui monte de $5\\,\\text{V}$ en $1\\,\\text{ms}$ : $i = 10^{-5} \\times 5\\,000 = 50\\,\\text{mA}$.]\n\n[À retenir : tension constante = courant nul, même si la tension est élevée.]",
        ar: "### من أين تأتي العلاقة\nلا يتعلّق التيار بالجهد نفسه، بل **بسرعة تغيّره**.\n\nبالتعريف $i = dq/dt$ و $q = C u$. إذا كانت $C$ ثابتة:\n$$i = C \\frac{du}{dt}$$\nباصطلاح المستقبِل يكون $i > 0$ حين يُشحن المكثّف ($u$ يزداد) و $i < 0$ حين يُفرَّغ.\n\n[مثال : $C = 10\\,\\mu\\text{F}$ وجهد يرتفع $5\\,\\text{V}$ في $1\\,\\text{ms}$: $i = 10^{-5} \\times 5\\,000 = 50\\,\\text{mA}$.]\n\n[للتذكّر : جهد ثابت = تيار منعدم، حتى لو كان الجهد مرتفعاً.]",
        en: "### Where the relation comes from\nThe current does not depend on the voltage itself, but on **how fast it changes**.\n\nBy definition $i = dq/dt$ and $q = C u$. If $C$ is constant:\n$$i = C \\frac{du}{dt}$$\nWith the load convention, $i > 0$ when the capacitor charges ($u$ rising) and $i < 0$ when it discharges.\n\n[Example : $C = 10\\,\\mu\\text{F}$ and a voltage rising $5\\,\\text{V}$ in $1\\,\\text{ms}$: $i = 10^{-5} \\times 5{,}000 = 50\\,\\text{mA}$.]\n\n[Key point : constant voltage = zero current, however high the voltage.]",
      },
      {
        fr: "### Rampe → courant constant\nUne tension triangulaire a des pentes constantes : le courant est un **créneau**. Inversement, un courant constant $I$ fait monter la tension en rampe : $u(t) = u_0 + I t / C$. C’est le principe des générateurs de rampe et des intégrateurs.\n\n[Exemple : $I = 1\\,\\text{mA}$ dans $C = 1\\,\\mu\\text{F}$ : la tension monte de $1\\,\\text{V}$ par milliseconde.]\n\n[À retenir : courant constant ↔ rampe de tension : $\\Delta u = I \\cdot \\Delta t / C$.]",
        ar: "### منحدر ← تيار ثابت\nللجهد المثلّثي ميول ثابتة: التيار **مربّع**. وبالعكس يرفع تيار ثابت $I$ الجهد على شكل منحدر: $u(t) = u_0 + I t / C$. إنه مبدأ مولّدات المنحدر والمكاملات.\n\n[مثال : $I = 1\\,\\text{mA}$ في $C = 1\\,\\mu\\text{F}$: يرتفع الجهد $1\\,\\text{V}$ كل ميلي ثانية.]\n\n[للتذكّر : تيار ثابت ↔ جهد منحدر: $\\Delta u = I \\cdot \\Delta t / C$.]",
        en: "### Ramp → constant current\nA triangle voltage has constant slopes: the current is a **square wave**. Conversely, a constant current $I$ ramps the voltage: $u(t) = u_0 + I t / C$. This is the principle of ramp generators and integrators.\n\n[Example : $I = 1\\,\\text{mA}$ into $C = 1\\,\\mu\\text{F}$: the voltage rises $1\\,\\text{V}$ per millisecond.]\n\n[Key point : constant current ↔ voltage ramp: $\\Delta u = I \\cdot \\Delta t / C$.]",
      },
      {
        fr: "### Sinus → courant en avance\nLa dérivée d’un sinus est un cosinus : le courant atteint son maximum quand la tension passe par zéro. Il est **en avance de 90°** sur la tension, avec $\\hat I = C \\omega \\hat U$.\n\n[Exemple : $C = 1\\,\\mu\\text{F}$ sous $10\\,\\text{V}$ crête à $50\\,\\text{Hz}$ : $\\hat I = 10^{-6} \\times 314 \\times 10 \\approx 3{,}1\\,\\text{mA}$.]\n\n[À retenir : dans un condensateur, le courant est en avance d’un quart de période sur la tension.]",
        ar: "### جيبي ← تيار متقدّم\nمشتقّة الجيب جيب تمام: يبلغ التيار أقصاه حين يمرّ الجهد بالصفر. فهو **متقدّم بـ 90°** على الجهد، مع $\\hat I = C \\omega \\hat U$.\n\n[مثال : $C = 1\\,\\mu\\text{F}$ تحت $10\\,\\text{V}$ ذروة عند $50\\,\\text{Hz}$: $\\hat I = 10^{-6} \\times 314 \\times 10 \\approx 3{,}1\\,\\text{mA}$.]\n\n[للتذكّر : في المكثّف يتقدّم التيار على الجهد بربع دور.]",
        en: "### Sine → leading current\nThe derivative of a sine is a cosine: current peaks when the voltage crosses zero. It **leads the voltage by 90°**, with $\\hat I = C \\omega \\hat U$.\n\n[Example : $C = 1\\,\\mu\\text{F}$ at $10\\,\\text{V}$ peak, $50\\,\\text{Hz}$: $\\hat I = 10^{-6} \\times 314 \\times 10 \\approx 3.1\\,\\text{mA}$.]\n\n[Key point : in a capacitor, current leads voltage by a quarter of a period.]",
      },
      {
        fr: "### La tension ne saute pas\nUn saut instantané de $u$ exigerait un courant infini. Conséquence pratique : **la tension d’un condensateur est continue**. Un front très raide produit une pointe de courant (courant d’appel), limitée en réalité par les résistances du circuit et l’ESR.\n\n[Exemple : $1\\,000\\,\\mu\\text{F}$ vide branché sur $12\\,\\text{V}$ avec $0{,}1\\,\\Omega$ d’ESR et de câblage : pointe de $120\\,\\text{A}$ à la mise sous tension.]\n\n[À retenir : la tension d’un condensateur ne peut pas sauter ; son courant, si.]",
        ar: "### الجهد لا يقفز\nقفزة لحظية في $u$ تتطلّب تياراً لانهائياً. النتيجة العملية: **جهد المكثّف مستمرّ**. والجبهة شديدة الانحدار تنتج نبضة تيار (تيار الاندفاع)، يحدّها في الواقع مقاومات الدارة و ESR.\n\n[مثال : مكثّف $1\\,000\\,\\mu\\text{F}$ فارغ يوصل بـ $12\\,\\text{V}$ مع $0{,}1\\,\\Omega$ من ESR والأسلاك: ذروة $120\\,\\text{A}$ عند التشغيل.]\n\n[للتذكّر : جهد المكثّف لا يقفز؛ أما تياره فيمكن.]",
        en: "### The voltage cannot jump\nAn instant jump in $u$ would require infinite current. Practical consequence: **a capacitor’s voltage is continuous**. A very steep edge produces a current spike (inrush), limited in reality by circuit resistance and ESR.\n\n[Example : an empty $1{,}000\\,\\mu\\text{F}$ connected to $12\\,\\text{V}$ through $0.1\\,\\Omega$ of ESR and wiring: a $120\\,\\text{A}$ spike at switch-on.]\n\n[Key point : a capacitor’s voltage cannot jump; its current can.]",
      },
    ],
    formula: '$i = C \\dfrac{du}{dt}$',
    formulaVars: [
      { symbol: '$i$', meaning: { fr: 'Courant instantané', ar: 'التيار اللحظي', en: 'Instantaneous current' }, unit: '$\\text{A}$' },
      { symbol: '$C$', meaning: { fr: 'Capacité', ar: 'السعة', en: 'Capacitance' }, unit: '$\\text{F}$' },
      { symbol: '$du/dt$', meaning: { fr: 'Vitesse de variation de la tension', ar: 'سرعة تغيّر الجهد', en: 'Voltage slew rate' }, unit: '$\\text{V/s}$' },
    ],
    examples: [
      {
        id: 'didt-triangle',
        pageRef: 'Ex. 3.1',
        title: { fr: 'Tension triangulaire', ar: 'جهد مثلّثي', en: 'Triangle Voltage' },
        summary: {
          fr: '$10\\,\\mu\\text{F}$, triangle $\\pm 5\\,\\text{V}$ à $100\\,\\text{Hz}$ : pente $2\\,\\text{kV/s}$, courant en créneau de $\\pm 20\\,\\text{mA}$.',
          ar: '$10\\,\\mu\\text{F}$ ومثلّث $\\pm 5\\,\\text{V}$ عند $100\\,\\text{Hz}$: ميل $2\\,\\text{kV/s}$ وتيار مربّع $\\pm 20\\,\\text{mA}$.',
          en: '$10\\,\\mu\\text{F}$, $\\pm 5\\,\\text{V}$ triangle at $100\\,\\text{Hz}$: $2\\,\\text{kV/s}$ slope, $\\pm 20\\,\\text{mA}$ square current.',
        },
        howItWorks: {
          fr: '1. La tension passe de $-5$ à $+5\\,\\text{V}$ en une demi-période ($5\\,\\text{ms}$) : $du/dt = 10 / 0{,}005 = 2000\\,\\text{V/s}$.\n2. $i = 10\\times10^{-6} \\times 2000 = 20\\,\\text{mA}$.\n3. Sur la descente, la pente change de signe : $i = -20\\,\\text{mA}$.',
          ar: '1. ينتقل الجهد من $-5$ إلى $+5\\,\\text{V}$ في نصف دور ($5\\,\\text{ms}$): $du/dt = 10 / 0.005 = 2000\\,\\text{V/s}$.\n2. $i = 10\\times10^{-6} \\times 2000 = 20\\,\\text{mA}$.\n3. في النزول يغيّر الميل إشارته: $i = -20\\,\\text{mA}$.',
          en: '1. The voltage goes from $-5$ to $+5\\,\\text{V}$ in half a period ($5\\,\\text{ms}$): $du/dt = 10 / 0.005 = 2000\\,\\text{V/s}$.\n2. $i = 10\\times10^{-6} \\times 2000 = 20\\,\\text{mA}$.\n3. On the way down the slope changes sign: $i = -20\\,\\text{mA}$.',
        },
        components: ['C = 10 µF', 'Û = 5 V', 'f = 100 Hz'],
      },
      {
        id: 'didt-sine',
        pageRef: 'Ex. 3.2',
        title: { fr: 'Tension sinusoïdale', ar: 'جهد جيبي', en: 'Sine Voltage' },
        summary: {
          fr: 'Même condensateur, sinus de $5\\,\\text{V}$ crête à $100\\,\\text{Hz}$ : pente maximale $3{,}14\\,\\text{kV/s}$, courant crête $31{,}4\\,\\text{mA}$, **en avance de 90°**.',
          ar: 'المكثّف نفسه وجيب ذروته $5\\,\\text{V}$ عند $100\\,\\text{Hz}$: ميل أقصى $3.14\\,\\text{kV/s}$ وتيار ذروة $31.4\\,\\text{mA}$ **متقدّم بـ 90°**.',
          en: 'Same capacitor, $5\\,\\text{V}$ peak sine at $100\\,\\text{Hz}$: maximum slope $3.14\\,\\text{kV/s}$, peak current $31.4\\,\\text{mA}$, **leading by 90°**.',
        },
        howItWorks: {
          fr: '- $u = \\hat U \\sin \\omega t$ donne $i = C \\omega \\hat U \\cos \\omega t$.\n- $\\omega \\hat U = 2\\pi \\times 100 \\times 5 = 3142\\,\\text{V/s}$, d’où $\\hat I = 31{,}4\\,\\text{mA}$.\n- Le courant est maximal au passage par zéro de la tension, nul à ses crêtes.',
          ar: '- $u = \\hat U \\sin \\omega t$ يعطي $i = C \\omega \\hat U \\cos \\omega t$.\n- $\\omega \\hat U = 2\\pi \\times 100 \\times 5 = 3142\\,\\text{V/s}$، ومنه $\\hat I = 31.4\\,\\text{mA}$.\n- يكون التيار أقصى عند مرور الجهد بالصفر ومنعدماً عند ذروتيه.',
          en: '- $u = \\hat U \\sin \\omega t$ gives $i = C \\omega \\hat U \\cos \\omega t$.\n- $\\omega \\hat U = 2\\pi \\times 100 \\times 5 = 3142\\,\\text{V/s}$, hence $\\hat I = 31.4\\,\\text{mA}$.\n- Current peaks when the voltage crosses zero and is zero at its peaks.',
        },
        components: ['C = 10 µF', 'Û = 5 V', 'f = 100 Hz', 'φ = +90°'],
      },
      {
        id: 'didt-step',
        pageRef: 'Ex. 3.3',
        title: { fr: 'Front raide : courant d’appel', ar: 'جبهة حادّة: تيار الاندفاع', en: 'Steep Edge: Inrush Current' },
        summary: {
          fr: 'Créneau de $\\pm 5\\,\\text{V}$ dont les fronts durent $1\\,\\mu\\text{s}$ : $du/dt = 10\\,\\text{MV/s}$ et une pointe théorique de $100\\,\\text{A}$ dans $10\\,\\mu\\text{F}$.',
          ar: 'مربّع $\\pm 5\\,\\text{V}$ تدوم جبهاته $1\\,\\mu\\text{s}$: $du/dt = 10\\,\\text{MV/s}$ ونبضة نظرية $100\\,\\text{A}$ في $10\\,\\mu\\text{F}$.',
          en: 'A $\\pm 5\\,\\text{V}$ square wave with $1\\,\\mu\\text{s}$ edges: $du/dt = 10\\,\\text{MV/s}$ and a theoretical $100\\,\\text{A}$ spike into $10\\,\\mu\\text{F}$.',
        },
        howItWorks: {
          fr: '- Entre les fronts, $u$ est constante : $i = 0$.\n- Pendant un front, $du/dt = 10\\,\\text{V} / 1\\,\\mu\\text{s} = 10^7\\,\\text{V/s}$, donc $i = 100\\,\\text{A}$.\n- En pratique, la résistance interne de la source, les pistes et l’ESR limitent ce pic ; il faut néanmoins en tenir compte (thermistance CTN, démarrage progressif).',
          ar: '- بين الجبهات يكون $u$ ثابتاً: $i = 0$.\n- أثناء الجبهة $du/dt = 10\\,\\text{V} / 1\\,\\mu\\text{s} = 10^7\\,\\text{V/s}$، إذن $i = 100\\,\\text{A}$.\n- عملياً تحدّ المقاومة الداخلية للمصدر والمسارات و ESR هذه الذروة؛ لكن يجب أخذها بالحسبان (مقاوم حراري NTC، إقلاع تدريجي).',
          en: '- Between edges $u$ is constant: $i = 0$.\n- During an edge, $du/dt = 10\\,\\text{V} / 1\\,\\mu\\text{s} = 10^7\\,\\text{V/s}$, so $i = 100\\,\\text{A}$.\n- In practice source resistance, traces and ESR limit this peak; it must still be accounted for (NTC thermistor, soft start).',
        },
        components: ['C = 10 µF', 'ΔU = 10 V', 't_r = 1 µs'],
      },
    ],
    prediction: {
      question: {
        fr: 'On double la **fréquence** d’une tension triangulaire de même amplitude aux bornes d’un condensateur. Le courant…',
        ar: 'نضاعف **تردّد** جهد مثلّثي بالسعة نفسها بين طرفي مكثّف. التيار…',
        en: 'The **frequency** of a same-amplitude triangle voltage across a capacitor is doubled. The current…',
      },
      options: [
        { fr: 'double', ar: 'يتضاعف', en: 'doubles' },
        { fr: 'est divisé par 2', ar: 'ينقسم على 2', en: 'is halved' },
        { fr: 'ne change pas', ar: 'لا يتغيّر', en: 'does not change' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : il double.** Même excursion en deux fois moins de temps : la pente $du/dt$ double, donc $i = C\\,du/dt$ double. C’est déjà l’idée de la réactance : un condensateur « conduit » mieux à haute fréquence.',
        ar: '**الجواب: يتضاعف.** المدى نفسه في نصف الزمن: يتضاعف الميل $du/dt$ فيتضاعف $i = C\\,du/dt$. هذه بالفعل فكرة الممانعة: المكثّف « يوصل » أفضل في التردّد العالي.',
        en: '**Answer: it doubles.** The same swing in half the time: the slope $du/dt$ doubles, so $i = C\\,du/dt$ doubles. This is already the idea of reactance: a capacitor “conducts” better at high frequency.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** À l’oscilloscope, mesurez le courant via une petite résistance série ($10\\,\\Omega$) avec un GBF en triangle : le créneau de courant apparaît immédiatement. Passez en sinus et comparez la phase des deux voies.',
      ar: '**نصيحة تربوية.** بالراسم، قِس التيار عبر مقاومة صغيرة على التوالي ($10\\,\\Omega$) مع مولّد إشارات مثلّثي: يظهر مربّع التيار فوراً. انتقل إلى الجيب وقارن طور القناتين.',
      en: '**Teaching tip.** On the oscilloscope, measure current through a small series resistor ($10\\,\\Omega$) with a triangle function generator: the square current shows up at once. Switch to sine and compare the phase of the two channels.',
    },
  },

  // ------------------------------------------------------------------ 4
  {
    id: 4,
    slug: 'cap-energy',
    pageRef: 'Ch. 4 · Énergie',
    title: {
      fr: 'Énergie stockée dans un condensateur',
      ar: 'الطاقة المخزّنة في المكثّف',
      en: 'Energy Stored in a Capacitor',
    },
    subtitle: {
      fr: 'Un condensateur chargé stocke $W = \\tfrac12 C U^2$ dans le champ électrique. Il la rend très vite, d’où son usage pour les **impulsions** de forte puissance.',
      ar: 'يخزّن المكثّف المشحون $W = \\tfrac12 C U^2$ في الحقل الكهربائي. ويعيدها بسرعة كبيرة، ومن هنا استعماله في **النبضات** عالية القدرة.',
      en: 'A charged capacitor stores $W = \\tfrac12 C U^2$ in the electric field. It gives it back very quickly, hence its use for high-power **pulses**.',
    },
    analogyTitle: { fr: 'Le ressort comprimé', ar: 'النابض المضغوط', en: 'The Compressed Spring' },
    analogyText: {
      fr: 'Comprimer un ressort demande de plus en plus d’effort au fur et à mesure :\n\n- la force croît avec l’écrasement, comme la tension avec la charge ;\n- l’énergie est l’**aire du triangle** effort × déplacement, d’où le facteur ½ ;\n- relâché d’un coup, le ressort rend toute son énergie en un instant.',
      ar: 'ضغط نابض يتطلّب جهداً متزايداً شيئاً فشيئاً:\n\n- تزداد القوّة مع الانضغاط كما يزداد الجهد مع الشحنة؛\n- الطاقة هي **مساحة المثلّث** قوّة × إزاحة، ومن هنا العامل ½؛\n- إذا أُطلق دفعة واحدة يعيد النابض كل طاقته في لحظة.',
      en: 'Compressing a spring takes more and more effort as you go:\n\n- the force grows with compression, like voltage with charge;\n- the energy is the **triangle area** force × displacement, hence the ½ factor;\n- released at once, the spring returns all its energy in an instant.',
    },
    theory: [
      {
        fr: "### Pourquoi ½\nApporter une petite charge $dq$ sous la tension $u = q/C$ coûte $dW = u\\,dq$. En intégrant de 0 à $Q$ :\n$$W = \\frac{Q^2}{2C} = \\frac12 C U^2 = \\frac12 Q U$$\nLa tension n’atteint $U$ qu’à la fin : en moyenne, la charge a été transportée sous $U/2$.\n\n[Exemple : $1\\,000\\,\\mu\\text{F}$ sous $12\\,\\text{V}$ : $W = 0{,}5 \\times 0{,}001 \\times 144 = 72\\,\\text{mJ}$.]\n\n[À retenir : $W = \\tfrac12 C U^2$ : le ½ vient de la tension qui monte progressivement.]",
        ar: "### لماذا ½\nإحضار شحنة صغيرة $dq$ تحت الجهد $u = q/C$ يكلّف $dW = u\\,dq$. وبالتكامل من 0 إلى $Q$:\n$$W = \\frac{Q^2}{2C} = \\frac12 C U^2 = \\frac12 Q U$$\nلا يبلغ الجهد $U$ إلا في النهاية: في المتوسط نُقلت الشحنة تحت $U/2$.\n\n[مثال : $1\\,000\\,\\mu\\text{F}$ تحت $12\\,\\text{V}$: $W = 0{,}5 \\times 0{,}001 \\times 144 = 72\\,\\text{mJ}$.]\n\n[للتذكّر : $W = \\tfrac12 C U^2$: يأتي النصف من الجهد الذي يرتفع تدريجياً.]",
        en: "### Why ½\nBringing a small charge $dq$ in at voltage $u = q/C$ costs $dW = u\\,dq$. Integrating from 0 to $Q$:\n$$W = \\frac{Q^2}{2C} = \\frac12 C U^2 = \\frac12 Q U$$\nThe voltage only reaches $U$ at the end: on average the charge was moved at $U/2$.\n\n[Example : $1{,}000\\,\\mu\\text{F}$ at $12\\,\\text{V}$: $W = 0.5 \\times 0.001 \\times 144 = 72\\,\\text{mJ}$.]\n\n[Key point : $W = \\tfrac12 C U^2$: the ½ comes from the voltage rising gradually.]",
      },
      {
        fr: "### La moitié se perd en charge\nCharger un condensateur à travers une résistance depuis une source fixe $U$ : la source fournit $Q U = C U^2$, le condensateur garde $\\tfrac12 C U^2$ et la résistance dissipe **l’autre moitié**, quelle que soit sa valeur. Seuls une charge progressive ou un convertisseur évitent cette perte.\n\n[Exemple : pour charger $1\\,000\\,\\mu\\text{F}$ à $12\\,\\text{V}$, la source fournit $144\\,\\text{mJ}$ : $72\\,\\text{mJ}$ stockés, $72\\,\\text{mJ}$ perdus en chaleur dans $R$.]\n\n[À retenir : charge à travers une résistance : $50\\,\\%$ de pertes, quelle que soit $R$.]",
        ar: "### النصف يضيع أثناء الشحن\nشحن مكثّف عبر مقاومة من مصدر ثابت $U$: يقدّم المصدر $Q U = C U^2$ ويحتفظ المكثّف بـ $\\tfrac12 C U^2$ وتبدّد المقاومة **النصف الآخر**، مهما كانت قيمتها. وحدهما الشحن التدريجي أو المحوّل يتجنّبان هذا الضياع.\n\n[مثال : لشحن $1\\,000\\,\\mu\\text{F}$ إلى $12\\,\\text{V}$ يعطي المصدر $144\\,\\text{mJ}$: تُخزَّن $72\\,\\text{mJ}$ وتضيع $72\\,\\text{mJ}$ حرارةً في $R$.]\n\n[للتذكّر : الشحن عبر مقاومة: $50\\,\\%$ من الضياع مهما كانت $R$.]",
        en: "### Half is lost while charging\nCharging a capacitor through a resistor from a fixed source $U$: the source supplies $Q U = C U^2$, the capacitor keeps $\\tfrac12 C U^2$ and the resistor dissipates **the other half**, whatever its value. Only gradual charging or a converter avoids this loss.\n\n[Example : to charge $1{,}000\\,\\mu\\text{F}$ to $12\\,\\text{V}$, the source supplies $144\\,\\text{mJ}$: $72\\,\\text{mJ}$ stored, $72\\,\\text{mJ}$ lost as heat in $R$.]\n\n[Key point : charging through a resistor: $50\\,\\%$ loss, whatever $R$.]",
      },
      {
        fr: "### Énergie volumique\nL’énergie croît avec $U^2$ : doubler la tension quadruple l’énergie. Mais la tension est limitée par le diélectrique. Les condensateurs stockent peu d’énergie par kilogramme comparés aux batteries, mais ils la délivrent avec une **puissance** bien supérieure.\n\n[Exemple : passer de $12$ à $24\\,\\text{V}$ sur $1\\,000\\,\\mu\\text{F}$ fait passer l’énergie de $72$ à $288\\,\\text{mJ}$.]\n\n[À retenir : tension ×2 → énergie ×4.]",
        ar: "### الطاقة الحجمية\nتزداد الطاقة مع $U^2$: مضاعفة الجهد تضاعف الطاقة 4 مرّات. لكن العازل يحدّ الجهد. تخزّن المكثّفات طاقة قليلة لكل كيلوغرام مقارنة بالبطاريات، لكنها تسلّمها **بقدرة** أكبر بكثير.\n\n[مثال : الانتقال من $12$ إلى $24\\,\\text{V}$ على $1\\,000\\,\\mu\\text{F}$ ينقل الطاقة من $72$ إلى $288\\,\\text{mJ}$.]\n\n[للتذكّر : الجهد ×2 ← الطاقة ×4.]",
        en: "### Energy density\nEnergy grows with $U^2$: doubling the voltage quadruples the energy. But voltage is limited by the dielectric. Capacitors store little energy per kilogram compared with batteries, but deliver it with far greater **power**.\n\n[Example : going from $12$ to $24\\,\\text{V}$ on $1{,}000\\,\\mu\\text{F}$ takes the energy from $72$ to $288\\,\\text{mJ}$.]\n\n[Key point : voltage ×2 → energy ×4.]",
      },
      {
        fr: "### Sécurité\nUn condensateur de forte valeur ou de haute tension reste chargé après coupure. Au-delà de quelques joules ou de $50\\,\\text{V}$, il faut le **décharger avec une résistance** adaptée avant toute intervention, jamais avec un tournevis.\n\n[Exemple : un $470\\,\\mu\\text{F}$ $400\\,\\text{V}$ d’alimentation secteur stocke $37{,}6\\,\\text{J}$ ; à travers $10\\,\\text{k}\\Omega$, il faut environ $5\\tau = 23\\,\\text{s}$ pour le vider.]\n\n[À retenir : vérifiez toujours au voltmètre qu’un gros condensateur est déchargé avant d’y toucher.]",
        ar: "### السلامة\nيبقى المكثّف ذو القيمة الكبيرة أو الجهد العالي مشحوناً بعد قطع التغذية. فوق بضعة جولات أو $50\\,\\text{V}$ يجب **تفريغه بمقاومة** مناسبة قبل أي تدخّل، لا بمفكّ أبداً.\n\n[مثال : مكثّف $470\\,\\mu\\text{F}$ $400\\,\\text{V}$ في تغذية القطاع يخزّن $37{,}6\\,\\text{J}$؛ وعبر $10\\,\\text{k}\\Omega$ يحتاج نحو $5\\tau = 23\\,\\text{s}$ لتفريغه.]\n\n[للتذكّر : تحقّق دائماً بالفولطمتر من تفريغ المكثّف الكبير قبل لمسه.]",
        en: "### Safety\nA large or high-voltage capacitor stays charged after power-off. Above a few joules or $50\\,\\text{V}$, it must be **discharged through a suitable resistor** before any work, never with a screwdriver.\n\n[Example : a $470\\,\\mu\\text{F}$ $400\\,\\text{V}$ mains-supply capacitor stores $37.6\\,\\text{J}$; through $10\\,\\text{k}\\Omega$ it takes about $5\\tau = 23\\,\\text{s}$ to empty.]\n\n[Key point : always check with a voltmeter that a large capacitor is discharged before touching it.]",
      },
    ],
    formula: '$W = \\dfrac12 C U^2 = \\dfrac{Q^2}{2C}$',
    formulaVars: [
      { symbol: '$W$', meaning: { fr: 'Énergie stockée', ar: 'الطاقة المخزّنة', en: 'Stored energy' }, unit: '$\\text{J}$' },
      { symbol: '$C$', meaning: { fr: 'Capacité', ar: 'السعة', en: 'Capacitance' }, unit: '$\\text{F}$' },
      { symbol: '$U$', meaning: { fr: 'Tension de charge', ar: 'جهد الشحن', en: 'Charge voltage' }, unit: '$\\text{V}$' },
    ],
    examples: [
      {
        id: 'energy-half',
        pageRef: 'Ex. 4.1',
        title: { fr: 'Le bilan de la charge', ar: 'حصيلة الشحن', en: 'The Charging Balance' },
        summary: {
          fr: '$1000\\,\\mu\\text{F}$ chargé à $12\\,\\text{V}$ à travers $10\\,\\Omega$ : la source fournit $144\\,\\text{mJ}$, le condensateur en garde $72$ et la résistance en dissipe $72$.',
          ar: '$1000\\,\\mu\\text{F}$ مشحون إلى $12\\,\\text{V}$ عبر $10\\,\\Omega$: يقدّم المصدر $144\\,\\text{mJ}$، يحتفظ المكثّف بـ $72$ وتبدّد المقاومة $72$.',
          en: '$1000\\,\\mu\\text{F}$ charged to $12\\,\\text{V}$ through $10\\,\\Omega$: the source supplies $144\\,\\text{mJ}$, the capacitor keeps $72$ and the resistor dissipates $72$.',
        },
        howItWorks: {
          fr: '1. $W_C = \\tfrac12 \\times 10^{-3} \\times 144 = 72\\,\\text{mJ}$.\n2. $W_{\\text{source}} = Q U = 12\\,\\text{mC} \\times 12\\,\\text{V} = 144\\,\\text{mJ}$.\n3. $W_R = 72\\,\\text{mJ}$. Le courant initial vaut $1{,}2\\,\\text{A}$ et $\\tau = 10\\,\\text{ms}$ : changer $R$ change la durée, pas le bilan.',
          ar: '1. $W_C = \\tfrac12 \\times 10^{-3} \\times 144 = 72\\,\\text{mJ}$.\n2. $W_{\\text{source}} = Q U = 12\\,\\text{mC} \\times 12\\,\\text{V} = 144\\,\\text{mJ}$.\n3. $W_R = 72\\,\\text{mJ}$. التيار الابتدائي $1.2\\,\\text{A}$ و $\\tau = 10\\,\\text{ms}$: تغيير $R$ يغيّر المدّة لا الحصيلة.',
          en: '1. $W_C = \\tfrac12 \\times 10^{-3} \\times 144 = 72\\,\\text{mJ}$.\n2. $W_{\\text{source}} = Q U = 12\\,\\text{mC} \\times 12\\,\\text{V} = 144\\,\\text{mJ}$.\n3. $W_R = 72\\,\\text{mJ}$. The initial current is $1.2\\,\\text{A}$ and $\\tau = 10\\,\\text{ms}$: changing $R$ changes the duration, not the balance.',
        },
        components: ['C = 1000 µF', 'U = 12 V', 'R = 10 Ω'],
      },
      {
        id: 'energy-flash',
        pageRef: 'Ex. 4.2',
        title: { fr: 'Flash photo', ar: 'وميض آلة التصوير', en: 'Camera Flash' },
        summary: {
          fr: '$120\\,\\mu\\text{F}$ sous $330\\,\\text{V}$ : $6{,}53\\,\\text{J}$ et $39{,}6\\,\\text{mC}$. Libérés en $\\approx 1\\,\\text{ms}$ dans le tube, ils donnent plusieurs kilowatts.',
          ar: '$120\\,\\mu\\text{F}$ تحت $330\\,\\text{V}$: $6.53\\,\\text{J}$ و $39.6\\,\\text{mC}$. تُحرَّر في $\\approx 1\\,\\text{ms}$ في الأنبوب فتعطي عدّة كيلوواط.',
          en: '$120\\,\\mu\\text{F}$ at $330\\,\\text{V}$: $6.53\\,\\text{J}$ and $39.6\\,\\text{mC}$. Released in $\\approx 1\\,\\text{ms}$ into the tube, they give several kilowatts.',
        },
        howItWorks: {
          fr: '- $W = \\tfrac12 \\times 120\\times10^{-6} \\times 330^2 = 6{,}53\\,\\text{J}$.\n- Charge via $100\\,\\Omega$ (convertisseur simplifié) : $\\tau = 12\\,\\text{ms}$, $I_0 = 3{,}3\\,\\text{A}$.\n- Décharge : $6{,}5\\,\\text{J}$ en $1\\,\\text{ms}$ ≈ $6{,}5\\,\\text{kW}$ moyens. **Danger** : $330\\,\\text{V}$ restent stockés appareil éteint.',
          ar: '- $W = \\tfrac12 \\times 120\\times10^{-6} \\times 330^2 = 6.53\\,\\text{J}$.\n- الشحن عبر $100\\,\\Omega$ (محوّل مبسّط): $\\tau = 12\\,\\text{ms}$ و $I_0 = 3.3\\,\\text{A}$.\n- التفريغ: $6.5\\,\\text{J}$ في $1\\,\\text{ms}$ ≈ $6.5\\,\\text{kW}$ في المتوسط. **خطر**: تبقى $330\\,\\text{V}$ مخزّنة والجهاز مطفأ.',
          en: '- $W = \\tfrac12 \\times 120\\times10^{-6} \\times 330^2 = 6.53\\,\\text{J}$.\n- Charging through $100\\,\\Omega$ (simplified converter): $\\tau = 12\\,\\text{ms}$, $I_0 = 3.3\\,\\text{A}$.\n- Discharge: $6.5\\,\\text{J}$ in $1\\,\\text{ms}$ ≈ $6.5\\,\\text{kW}$ on average. **Danger**: $330\\,\\text{V}$ stays stored with the device off.',
        },
        components: ['C = 120 µF', 'U = 330 V', 'R = 100 Ω'],
      },
      {
        id: 'energy-supercap',
        pageRef: 'Ex. 4.3',
        title: { fr: 'Supercondensateur 10 F', ar: 'مكثّف فائق 10 F', en: '10 F Supercapacitor' },
        summary: {
          fr: '$10\\,\\text{F}$ sous $2{,}7\\,\\text{V}$ : $36{,}5\\,\\text{J}$ et $27\\,\\text{C}$. Énormément de charge, mais une tension faible : l’énergie reste modeste face à une pile AA (≈ $10\\,\\text{kJ}$).',
          ar: '$10\\,\\text{F}$ تحت $2.7\\,\\text{V}$: $36.5\\,\\text{J}$ و $27\\,\\text{C}$. شحنة هائلة لكن جهد ضعيف: تبقى الطاقة متواضعة أمام بطارية AA (≈ $10\\,\\text{kJ}$).',
          en: '$10\\,\\text{F}$ at $2.7\\,\\text{V}$: $36.5\\,\\text{J}$ and $27\\,\\text{C}$. A huge charge but a low voltage: the energy stays modest next to an AA cell (≈ $10\\,\\text{kJ}$).',
        },
        howItWorks: {
          fr: '- $W = \\tfrac12 \\times 10 \\times 2{,}7^2 = 36{,}5\\,\\text{J}$.\n- Avec $1\\,\\Omega$ : $\\tau = 10\\,\\text{s}$, charge complète en $\\approx 50\\,\\text{s}$.\n- Atout : des centaines de milliers de cycles et de fortes puissances. Limite : $2{,}7\\,\\text{V}$ par élément, donc des mises en série avec équilibrage.',
          ar: '- $W = \\tfrac12 \\times 10 \\times 2.7^2 = 36.5\\,\\text{J}$.\n- مع $1\\,\\Omega$: $\\tau = 10\\,\\text{s}$ وشحن كامل في $\\approx 50\\,\\text{s}$.\n- الميزة: مئات آلاف الدورات وقدرات كبيرة. الحدّ: $2.7\\,\\text{V}$ لكل عنصر، لذا تُربط على التوالي مع موازنة.',
          en: '- $W = \\tfrac12 \\times 10 \\times 2.7^2 = 36.5\\,\\text{J}$.\n- With $1\\,\\Omega$: $\\tau = 10\\,\\text{s}$, full charge in $\\approx 50\\,\\text{s}$.\n- Strength: hundreds of thousands of cycles and high power. Limit: $2.7\\,\\text{V}$ per cell, so series strings with balancing.',
        },
        components: ['C = 10 F', 'U = 2.7 V', 'R = 1 Ω'],
      },
    ],
    prediction: {
      question: {
        fr: 'On charge un condensateur à $2U$ au lieu de $U$. L’énergie stockée…',
        ar: 'نشحن مكثّفاً إلى $2U$ بدل $U$. الطاقة المخزّنة…',
        en: 'A capacitor is charged to $2U$ instead of $U$. The stored energy…',
      },
      options: [
        { fr: 'double', ar: 'تتضاعف', en: 'doubles' },
        { fr: 'est multipliée par 4', ar: 'تُضرب في 4', en: 'is multiplied by 4' },
        { fr: 'ne change pas', ar: 'لا تتغيّر', en: 'does not change' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : ×4.** $W = \\tfrac12 C U^2$ : la charge double **et** la tension moyenne de transport double. C’est pourquoi les flashs et défibrillateurs travaillent à haute tension.',
        ar: '**الجواب: ×4.** $W = \\tfrac12 C U^2$: تتضاعف الشحنة **ويتضاعف** متوسّط جهد النقل. لهذا تعمل أجهزة الوميض ومزيلات الرجفان بجهد عالٍ.',
        en: '**Answer: ×4.** $W = \\tfrac12 C U^2$: the charge doubles **and** the average transport voltage doubles. That is why flashes and defibrillators work at high voltage.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Chargez un $1000\\,\\mu\\text{F}$ à $12\\,\\text{V}$ puis déchargez-le dans un petit moteur qui soulève une masse : on retrouve un ordre de grandeur de quelques dizaines de millijoules utiles, bien moins que les $72\\,\\text{mJ}$ stockés à cause des pertes.',
      ar: '**نصيحة تربوية.** اشحن $1000\\,\\mu\\text{F}$ إلى $12\\,\\text{V}$ ثم فرّغه في محرّك صغير يرفع كتلة: نجد رتبة بضع عشرات من الملّيجول المفيدة، أقلّ بكثير من $72\\,\\text{mJ}$ المخزّنة بسبب الضياع.',
      en: '**Teaching tip.** Charge a $1000\\,\\mu\\text{F}$ to $12\\,\\text{V}$ then discharge it into a small motor lifting a mass: you get a few tens of useful millijoules, well below the $72\\,\\text{mJ}$ stored because of losses.',
    },
  },

  // ------------------------------------------------------------------ 5
  {
    id: 5,
    slug: 'cap-combination',
    pageRef: 'Ch. 5 · Associations',
    title: {
      fr: 'Associations série et parallèle',
      ar: 'التركيب على التوالي وعلى التوازي',
      en: 'Series and Parallel Combinations',
    },
    subtitle: {
      fr: 'Les règles sont **inversées** par rapport aux résistances : en parallèle les capacités s’**additionnent**, en série ce sont leurs **inverses**.',
      ar: 'القواعد **معكوسة** مقارنة بالمقاومات: على التوازي **تُجمع** السعات، وعلى التوالي تُجمع **مقلوباتها**.',
      en: 'The rules are **reversed** compared with resistors: in parallel capacitances **add**, in series their **reciprocals** add.',
    },
    analogyTitle: { fr: 'Réservoirs côte à côte ou empilés', ar: 'خزّانات متجاورة أو مكدّسة', en: 'Tanks Side by Side or Stacked' },
    analogyText: {
      fr: '- **Parallèle** : des réservoirs posés côte à côte et reliés par le fond forment un seul grand réservoir : les sections s’ajoutent.\n- **Série** : des membranes placées l’une derrière l’autre dans le même tuyau. Le même volume les traverse toutes, mais chacune résiste : l’ensemble est **plus raide** que la plus souple.',
      ar: '- **التوازي**: خزّانات موضوعة جنباً إلى جنب ومتّصلة من القاع تشكّل خزّاناً واحداً كبيراً: تُجمع المقاطع.\n- **التوالي**: أغشية متتالية في الأنبوب نفسه. يعبرها الحجم نفسه كلّها لكن كلّاً منها يقاوم: المجموع **أصلب** من أكثرها ليونة.',
      en: '- **Parallel**: tanks set side by side and joined at the bottom form one big tank: the cross-sections add.\n- **Series**: membranes placed one after another in the same pipe. The same volume moves through all of them, but each one resists: the set is **stiffer** than the softest.',
    },
    theory: [
      {
        fr: "### En parallèle\nMême tension $U$ pour tous, charges qui s’ajoutent :\n$$C_{\\text{eq}} = C_1 + C_2 + C_3$$\nLa tension admissible est celle du condensateur **le plus faible**. On met souvent un électrolytique et une céramique en parallèle pour couvrir basses et hautes fréquences.\n\n[Exemple : $100\\,\\mu\\text{F}$ $25\\,\\text{V}$ et $47\\,\\mu\\text{F}$ $16\\,\\text{V}$ en parallèle : $147\\,\\mu\\text{F}$, mais limités à $16\\,\\text{V}$.]\n\n[À retenir : en parallèle, les capacités s’additionnent et la tension max est celle du plus faible.]",
        ar: "### على التوازي\nالجهد نفسه $U$ للجميع والشحنات تُجمع:\n$$C_{\\text{eq}} = C_1 + C_2 + C_3$$\nالجهد المسموح هو جهد المكثّف **الأضعف**. غالباً نضع كهركيميائياً وخزفياً على التوازي لتغطية التردّدات المنخفضة والعالية.\n\n[مثال : $100\\,\\mu\\text{F}$ $25\\,\\text{V}$ و$47\\,\\mu\\text{F}$ $16\\,\\text{V}$ على التوازي: $147\\,\\mu\\text{F}$، لكن بحدّ $16\\,\\text{V}$.]\n\n[للتذكّر : على التوازي تُجمع السعات، وأقصى جهد هو جهد الأضعف.]",
        en: "### In parallel\nSame voltage $U$ for all, charges add up:\n$$C_{\\text{eq}} = C_1 + C_2 + C_3$$\nThe allowed voltage is that of the **weakest** capacitor. An electrolytic and a ceramic are often paralleled to cover low and high frequencies.\n\n[Example : $100\\,\\mu\\text{F}$ $25\\,\\text{V}$ and $47\\,\\mu\\text{F}$ $16\\,\\text{V}$ in parallel: $147\\,\\mu\\text{F}$, but limited to $16\\,\\text{V}$.]\n\n[Key point : in parallel, capacitances add and the maximum voltage is the weakest one’s.]",
      },
      {
        fr: "### En série\nLa **même charge** $Q$ traverse tous les condensateurs (les armatures intérieures sont isolées) :\n$$\\frac{1}{C_{\\text{eq}}} = \\frac{1}{C_1} + \\frac{1}{C_2} + \\frac{1}{C_3}$$\n$C_{\\text{eq}}$ est plus petite que la plus petite des capacités. Pour deux : $C_{\\text{eq}} = C_1 C_2 / (C_1 + C_2)$.\n\n[Exemple : $10$ et $10\\,\\mu\\text{F}$ en série donnent $5\\,\\mu\\text{F}$ ; $10$ et $40\\,\\mu\\text{F}$ donnent $8\\,\\mu\\text{F}$.]\n\n[À retenir : les condensateurs se combinent à l’inverse des résistances.]",
        ar: "### على التوالي\n**الشحنة نفسها** $Q$ تعبر كل المكثّفات (اللبوسات الداخلية معزولة):\n$$\\frac{1}{C_{\\text{eq}}} = \\frac{1}{C_1} + \\frac{1}{C_2} + \\frac{1}{C_3}$$\n$C_{\\text{eq}}$ أصغر من أصغر السعات. ولاثنين: $C_{\\text{eq}} = C_1 C_2 / (C_1 + C_2)$.\n\n[مثال : $10$ و$10\\,\\mu\\text{F}$ على التوالي تعطي $5\\,\\mu\\text{F}$؛ و$10$ و$40\\,\\mu\\text{F}$ تعطي $8\\,\\mu\\text{F}$.]\n\n[للتذكّر : تُركَّب المكثّفات عكس المقاومات.]",
        en: "### In series\nThe **same charge** $Q$ passes through every capacitor (the inner plates are isolated):\n$$\\frac{1}{C_{\\text{eq}}} = \\frac{1}{C_1} + \\frac{1}{C_2} + \\frac{1}{C_3}$$\n$C_{\\text{eq}}$ is smaller than the smallest capacitance. For two: $C_{\\text{eq}} = C_1 C_2 / (C_1 + C_2)$.\n\n[Example : $10$ and $10\\,\\mu\\text{F}$ in series give $5\\,\\mu\\text{F}$; $10$ and $40\\,\\mu\\text{F}$ give $8\\,\\mu\\text{F}$.]\n\n[Key point : capacitors combine the opposite way to resistors.]",
      },
      {
        fr: "### Partage des tensions en série\nAvec $Q$ commune, $U_k = Q / C_k$ : **le plus petit condensateur prend la plus grande tension**. Mettre deux condensateurs $16\\,\\text{V}$ en série ne garantit pas $32\\,\\text{V}$ si leurs valeurs diffèrent (tolérance, fuites).\n\n[Exemple : $10\\,\\mu\\text{F}$ et $40\\,\\mu\\text{F}$ en série sous $25\\,\\text{V}$ : le $10\\,\\mu\\text{F}$ prend $20\\,\\text{V}$, le $40\\,\\mu\\text{F}$ seulement $5\\,\\text{V}$.]\n\n[À retenir : en série, le petit condensateur prend la grosse tension.]",
        ar: "### تقاسم الجهود على التوالي\nمع $Q$ مشتركة يكون $U_k = Q / C_k$: **أصغر مكثّف يأخذ أكبر جهد**. وضع مكثّفين $16\\,\\text{V}$ على التوالي لا يضمن $32\\,\\text{V}$ إذا اختلفت قيمتاهما (التفاوت، التسرّب).\n\n[مثال : $10\\,\\mu\\text{F}$ و$40\\,\\mu\\text{F}$ على التوالي تحت $25\\,\\text{V}$: يأخذ $10\\,\\mu\\text{F}$ جهداً $20\\,\\text{V}$ و$40\\,\\mu\\text{F}$ فقط $5\\,\\text{V}$.]\n\n[للتذكّر : على التوالي يأخذ المكثّف الصغير الجهد الكبير.]",
        en: "### Voltage sharing in series\nWith a common $Q$, $U_k = Q / C_k$: **the smallest capacitor takes the largest voltage**. Putting two $16\\,\\text{V}$ capacitors in series does not guarantee $32\\,\\text{V}$ if their values differ (tolerance, leakage).\n\n[Example : $10\\,\\mu\\text{F}$ and $40\\,\\mu\\text{F}$ in series on $25\\,\\text{V}$: the $10\\,\\mu\\text{F}$ takes $20\\,\\text{V}$, the $40\\,\\mu\\text{F}$ only $5\\,\\text{V}$.]\n\n[Key point : in series, the small capacitor takes the big voltage.]",
      },
      {
        fr: "### Équilibrage\nEn courant continu, ce sont les **fuites** qui décident à long terme du partage. On place une résistance d’équilibrage identique en parallèle sur chaque élément (bancs de supercondensateurs, bus haute tension).\n\n[Exemple : deux supercondensateurs $2{,}7\\,\\text{V}$ en série sur $5\\,\\text{V}$ : une résistance identique sur chacun impose $2{,}5\\,\\text{V}$ à chaque élément.]\n\n[À retenir : en série, une résistance d’équilibrage identique sur chaque élément.]",
        ar: "### الموازنة\nفي التيار المستمرّ تحدّد **التسرّبات** تقاسم الجهد على المدى الطويل. نضع مقاومة موازنة متطابقة على التوازي مع كل عنصر (مجموعات المكثّفات الفائقة، خطوط الجهد العالي).\n\n[مثال : مكثّفان فائقان $2{,}7\\,\\text{V}$ على التوالي تحت $5\\,\\text{V}$: مقاومة متماثلة على كلّ منهما تفرض $2{,}5\\,\\text{V}$ على كل عنصر.]\n\n[للتذكّر : على التوالي، مقاومة موازنة متماثلة على كل عنصر.]",
        en: "### Balancing\nIn DC, it is **leakage** that decides the long-term sharing. An identical balancing resistor is placed across each element (supercapacitor banks, high-voltage buses).\n\n[Example : two $2.7\\,\\text{V}$ supercaps in series on $5\\,\\text{V}$: an identical resistor across each forces $2.5\\,\\text{V}$ per cell.]\n\n[Key point : in series, an identical balancing resistor across each cell.]",
      },
    ],
    formula: '$C_{\\parallel} = \\sum C_k \\quad \\cdot \\quad \\dfrac{1}{C_{\\text{série}}} = \\sum \\dfrac{1}{C_k}$',
    formulaVars: [
      { symbol: '$C_{\\text{eq}}$', meaning: { fr: 'Capacité équivalente', ar: 'السعة المكافئة', en: 'Equivalent capacitance' }, unit: '$\\text{F}$' },
      { symbol: '$Q$', meaning: { fr: 'Charge commune (série)', ar: 'الشحنة المشتركة (توالي)', en: 'Common charge (series)' }, unit: '$\\text{C}$' },
      { symbol: '$U_k$', meaning: { fr: 'Tension sur l’élément k', ar: 'الجهد على العنصر k', en: 'Voltage on element k' }, unit: '$\\text{V}$' },
    ],
    examples: [
      {
        id: 'comb-parallel',
        pageRef: 'Ex. 5.1',
        title: { fr: '10 + 22 + 47 µF en parallèle', ar: '10 + 22 + 47 µF على التوازي', en: '10 + 22 + 47 µF in Parallel' },
        summary: {
          fr: 'Sous $12\\,\\text{V}$ : $C_{\\text{eq}} = 79\\,\\mu\\text{F}$, $Q = 948\\,\\mu\\text{C}$, $W = 5{,}69\\,\\text{mJ}$.',
          ar: 'تحت $12\\,\\text{V}$: $C_{\\text{eq}} = 79\\,\\mu\\text{F}$ و $Q = 948\\,\\mu\\text{C}$ و $W = 5.69\\,\\text{mJ}$.',
          en: 'At $12\\,\\text{V}$: $C_{\\text{eq}} = 79\\,\\mu\\text{F}$, $Q = 948\\,\\mu\\text{C}$, $W = 5.69\\,\\text{mJ}$.',
        },
        howItWorks: {
          fr: '- Tous voient $12\\,\\text{V}$.\n- Charges : $120$, $264$ et $564\\,\\mu\\text{C}$, total $948\\,\\mu\\text{C}$.\n- $C_{\\text{eq}} = Q/U = 79\\,\\mu\\text{F}$ : la somme directe.',
          ar: '- يرى الجميع $12\\,\\text{V}$.\n- الشحنات: $120$ و $264$ و $564\\,\\mu\\text{C}$، المجموع $948\\,\\mu\\text{C}$.\n- $C_{\\text{eq}} = Q/U = 79\\,\\mu\\text{F}$: المجموع المباشر.',
          en: '- All see $12\\,\\text{V}$.\n- Charges: $120$, $264$ and $564\\,\\mu\\text{C}$, total $948\\,\\mu\\text{C}$.\n- $C_{\\text{eq}} = Q/U = 79\\,\\mu\\text{F}$: the plain sum.',
        },
        components: ['10 µF', '22 µF', '47 µF', 'U = 12 V'],
      },
      {
        id: 'comb-series',
        pageRef: 'Ex. 5.2',
        title: { fr: 'Les mêmes en série sous 30 V', ar: 'نفسها على التوالي تحت 30 V', en: 'The Same in Series at 30 V' },
        summary: {
          fr: '$C_{\\text{eq}} = 6{,}00\\,\\mu\\text{F}$, $Q = 180\\,\\mu\\text{C}$. Le $10\\,\\mu\\text{F}$ prend $18\\,\\text{V}$ : il **dépasse** sa tension nominale de $16\\,\\text{V}$ alors que la somme vaut $48\\,\\text{V}$.',
          ar: '$C_{\\text{eq}} = 6.00\\,\\mu\\text{F}$ و $Q = 180\\,\\mu\\text{C}$. يأخذ $10\\,\\mu\\text{F}$ جهد $18\\,\\text{V}$: **يتجاوز** جهده الاسمي $16\\,\\text{V}$ مع أن المجموع $48\\,\\text{V}$.',
          en: '$C_{\\text{eq}} = 6.00\\,\\mu\\text{F}$, $Q = 180\\,\\mu\\text{C}$. The $10\\,\\mu\\text{F}$ takes $18\\,\\text{V}$: it **exceeds** its $16\\,\\text{V}$ rating although the sum is $48\\,\\text{V}$.',
        },
        howItWorks: {
          fr: '1. $1/C_{\\text{eq}} = 1/10 + 1/22 + 1/47 = 0{,}1667\\,\\mu\\text{F}^{-1}$, soit $6{,}00\\,\\mu\\text{F}$.\n2. $Q = 6\\,\\mu\\text{F} \\times 30\\,\\text{V} = 180\\,\\mu\\text{C}$.\n3. $U_1 = 18\\,\\text{V}$, $U_2 = 8{,}18\\,\\text{V}$, $U_3 = 3{,}83\\,\\text{V}$ ; $W = 2{,}7\\,\\text{mJ}$.',
          ar: '1. $1/C_{\\text{eq}} = 1/10 + 1/22 + 1/47 = 0.1667\\,\\mu\\text{F}^{-1}$، أي $6.00\\,\\mu\\text{F}$.\n2. $Q = 6\\,\\mu\\text{F} \\times 30\\,\\text{V} = 180\\,\\mu\\text{C}$.\n3. $U_1 = 18\\,\\text{V}$ و $U_2 = 8.18\\,\\text{V}$ و $U_3 = 3.83\\,\\text{V}$؛ $W = 2.7\\,\\text{mJ}$.',
          en: '1. $1/C_{\\text{eq}} = 1/10 + 1/22 + 1/47 = 0.1667\\,\\mu\\text{F}^{-1}$, i.e. $6.00\\,\\mu\\text{F}$.\n2. $Q = 6\\,\\mu\\text{F} \\times 30\\,\\text{V} = 180\\,\\mu\\text{C}$.\n3. $U_1 = 18\\,\\text{V}$, $U_2 = 8.18\\,\\text{V}$, $U_3 = 3.83\\,\\text{V}$; $W = 2.7\\,\\text{mJ}$.',
        },
        components: ['10 µF / 16 V', '22 µF / 16 V', '47 µF / 16 V', 'U = 30 V'],
      },
      {
        id: 'comb-mixed',
        pageRef: 'Ex. 5.3',
        title: { fr: 'Montage mixte', ar: 'تركيب مختلط', en: 'Mixed Network' },
        summary: {
          fr: '$C_1 = 10\\,\\mu\\text{F}$ en série avec $C_2 \\parallel C_3 = 69\\,\\mu\\text{F}$ : $C_{\\text{eq}} = 8{,}73\\,\\mu\\text{F}$. Sous $12\\,\\text{V}$, $U_1 = 10{,}5\\,\\text{V}$ et $U_2 = U_3 = 1{,}52\\,\\text{V}$.',
          ar: '$C_1 = 10\\,\\mu\\text{F}$ على التوالي مع $C_2 \\parallel C_3 = 69\\,\\mu\\text{F}$: $C_{\\text{eq}} = 8.73\\,\\mu\\text{F}$. تحت $12\\,\\text{V}$ يكون $U_1 = 10.5\\,\\text{V}$ و $U_2 = U_3 = 1.52\\,\\text{V}$.',
          en: '$C_1 = 10\\,\\mu\\text{F}$ in series with $C_2 \\parallel C_3 = 69\\,\\mu\\text{F}$: $C_{\\text{eq}} = 8.73\\,\\mu\\text{F}$. At $12\\,\\text{V}$, $U_1 = 10.5\\,\\text{V}$ and $U_2 = U_3 = 1.52\\,\\text{V}$.',
        },
        howItWorks: {
          fr: '1. Parallèle d’abord : $22 + 47 = 69\\,\\mu\\text{F}$.\n2. Série : $10 \\times 69 / 79 = 8{,}73\\,\\mu\\text{F}$.\n3. $Q = 105\\,\\mu\\text{C}$ ; $U_1 = Q/10\\,\\mu\\text{F} = 10{,}5\\,\\text{V}$, le reste $1{,}52\\,\\text{V}$ sur le groupe parallèle.',
          ar: '1. التوازي أولاً: $22 + 47 = 69\\,\\mu\\text{F}$.\n2. التوالي: $10 \\times 69 / 79 = 8.73\\,\\mu\\text{F}$.\n3. $Q = 105\\,\\mu\\text{C}$؛ $U_1 = Q/10\\,\\mu\\text{F} = 10.5\\,\\text{V}$ والباقي $1.52\\,\\text{V}$ على مجموعة التوازي.',
          en: '1. Parallel first: $22 + 47 = 69\\,\\mu\\text{F}$.\n2. Series: $10 \\times 69 / 79 = 8.73\\,\\mu\\text{F}$.\n3. $Q = 105\\,\\mu\\text{C}$; $U_1 = Q/10\\,\\mu\\text{F} = 10.5\\,\\text{V}$, the remaining $1.52\\,\\text{V}$ across the parallel group.',
        },
        components: ['C₁ = 10 µF', 'C₂ = 22 µF', 'C₃ = 47 µF', 'U = 12 V'],
      },
    ],
    prediction: {
      question: {
        fr: 'Deux condensateurs identiques de $100\\,\\mu\\text{F}$ sont mis **en série**. La capacité équivalente vaut…',
        ar: 'مكثّفان متطابقان $100\\,\\mu\\text{F}$ يوضعان **على التوالي**. السعة المكافئة…',
        en: 'Two identical $100\\,\\mu\\text{F}$ capacitors are placed **in series**. The equivalent capacitance is…',
      },
      options: [
        { fr: '200 µF', ar: '200 µF', en: '200 µF' },
        { fr: '50 µF', ar: '50 µF', en: '50 µF' },
        { fr: '100 µF', ar: '100 µF', en: '100 µF' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : 50 µF.** En série, c’est comme doubler l’épaisseur du diélectrique : $C$ est divisée par 2. En contrepartie, la tension admissible double (si les deux sont bien équilibrés).',
        ar: '**الجواب: 50 µF.** على التوالي كأننا ضاعفنا سمك العازل: تنقسم $C$ على 2. وفي المقابل يتضاعف الجهد المسموح (إذا كانا متوازنين جيداً).',
        en: '**Answer: 50 µF.** In series it is like doubling the dielectric thickness: $C$ is halved. In return the allowed voltage doubles (if the two are well balanced).',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Insistez sur le parallèle avec les ressorts (raideur $1/C$) plutôt qu’avec les résistances : les élèves inversent souvent les deux règles. Faites vérifier au capacimètre les trois cas de l’onglet Outils.',
      ar: '**نصيحة تربوية.** ركّز على المقارنة بالنوابض (الصلابة $1/C$) بدل المقاومات: كثيراً ما يعكس التلاميذ القاعدتين. اطلب التحقّق بمقياس السعة من الحالات الثلاث في تبويب الأدوات.',
      en: '**Teaching tip.** Stress the comparison with springs (stiffness $1/C$) rather than resistors: students often swap the two rules. Have them check the three cases from the Tools tab with a capacitance meter.',
    },
  },

  // ------------------------------------------------------------------ 6
  {
    id: 6,
    slug: 'cap-dc-ac',
    pageRef: 'Ch. 6 · Continu / alternatif',
    title: {
      fr: 'Comportement en continu et en alternatif',
      ar: 'السلوك في التيار المستمرّ والمتناوب',
      en: 'Behaviour in DC and AC',
    },
    subtitle: {
      fr: 'En régime continu établi, un condensateur est un **circuit ouvert**. En alternatif, il se charge et se décharge sans cesse : un courant circule dans le circuit. Il **bloque le continu et laisse passer l’alternatif**.',
      ar: 'في النظام المستمرّ المستقرّ يكون المكثّف **دارة مفتوحة**. وفي المتناوب يُشحن ويُفرَّغ باستمرار: يسري تيار في الدارة. إنه **يحجب المستمرّ ويمرّر المتناوب**.',
      en: 'In steady-state DC, a capacitor is an **open circuit**. In AC it keeps charging and discharging: current flows in the circuit. It **blocks DC and passes AC**.',
    },
    analogyTitle: { fr: 'La membrane dans le tuyau', ar: 'الغشاء في الأنبوب', en: 'The Membrane in the Pipe' },
    analogyText: {
      fr: '- Une pompe qui pousse **toujours dans le même sens** tend la membrane jusqu’à l’équilibre, puis plus rien ne bouge.\n- Une pompe qui fait **aller-retour** fait osciller la membrane : l’eau bouge en permanence de part et d’autre, sans jamais traverser.\n\nPlus les allers-retours sont rapides, moins la membrane a le temps de se tendre, et moins elle gêne.',
      ar: '- مضخّة تدفع **دائماً في الاتجاه نفسه** تمدّ الغشاء حتى التوازن ثم لا يتحرّك شيء.\n- مضخّة **ذهاب وإياب** تجعل الغشاء يهتزّ: يتحرّك الماء باستمرار من الجهتين دون أن يعبر أبداً.\n\nكلّما كان الذهاب والإياب أسرع قلّ وقت تمدّد الغشاء وقلّ إعاقته.',
      en: '- A pump that always pushes **the same way** stretches the membrane to equilibrium, then nothing moves.\n- A pump going **back and forth** makes the membrane oscillate: water moves constantly on both sides without ever crossing.\n\nThe faster the back-and-forth, the less time the membrane has to stretch, and the less it gets in the way.',
    },
    theory: [
      {
        fr: "### En continu\nÀ la mise sous tension, le condensateur vide se comporte comme un **court-circuit** : $I_0 = U/R$. Puis il se charge et le courant décroît. Une fois chargé ($u_C = U$), $du/dt = 0$ donc $i = 0$ : **circuit ouvert**.\n\n[Exemple : $R = 1\\,\\text{k}\\Omega$, $C = 100\\,\\mu\\text{F}$ sous $10\\,\\text{V}$ : $10\\,\\text{mA}$ au départ, quasiment $0$ après $0{,}5\\,\\text{s}$ ($5\\tau$).]\n\n[À retenir : en continu : court-circuit au départ, circuit ouvert à la fin.]",
        ar: "### في المستمرّ\nعند التشغيل يتصرّف المكثّف الفارغ **كدارة قصيرة**: $I_0 = U/R$. ثم يُشحن ويتناقص التيار. وحين يُشحن ($u_C = U$) يكون $du/dt = 0$ إذن $i = 0$: **دارة مفتوحة**.\n\n[مثال : $R = 1\\,\\text{k}\\Omega$ و$C = 100\\,\\mu\\text{F}$ تحت $10\\,\\text{V}$: $10\\,\\text{mA}$ في البداية، وتقريباً $0$ بعد $0{,}5\\,\\text{s}$ ($5\\tau$).]\n\n[للتذكّر : في التيار المستمر: قصر في البداية، ودارة مفتوحة في النهاية.]",
        en: "### In DC\nAt switch-on, the empty capacitor behaves as a **short circuit**: $I_0 = U/R$. Then it charges and the current decays. Once charged ($u_C = U$), $du/dt = 0$ so $i = 0$: **open circuit**.\n\n[Example : $R = 1\\,\\text{k}\\Omega$, $C = 100\\,\\mu\\text{F}$ on $10\\,\\text{V}$: $10\\,\\text{mA}$ at first, almost $0$ after $0.5\\,\\text{s}$ ($5\\tau$).]\n\n[Key point : in DC: a short at first, an open circuit at the end.]",
      },
      {
        fr: "### En alternatif\nAvec une tension sinusoïdale, le courant est permanent et en avance de $90°$ sur $u_C$. Dans un circuit RC série, les tensions $U_R$ et $U_C$ sont en quadrature :\n$$U = \\sqrt{U_R^2 + U_C^2}, \\qquad Z = \\sqrt{R^2 + X_C^2}$$\nLa somme arithmétique $U_R + U_C$ dépasse $U$ : c’est normal.\n\n[Exemple : $U_R = 6\\,\\text{V}$ et $U_C = 8\\,\\text{V}$ mesurés : $U = \\sqrt{36 + 64} = 10\\,\\text{V}$, et non $14\\,\\text{V}$.]\n\n[À retenir : en alternatif, deux tensions en quadrature s’additionnent comme les côtés d’un triangle rectangle.]",
        ar: "### في المتناوب\nمع جهد جيبي يكون التيار دائماً ومتقدّماً بـ $90°$ على $u_C$. في دارة RC على التوالي يكون الجهدان $U_R$ و $U_C$ متعامدين:\n$$U = \\sqrt{U_R^2 + U_C^2}, \\qquad Z = \\sqrt{R^2 + X_C^2}$$\nالمجموع الحسابي $U_R + U_C$ يتجاوز $U$: هذا طبيعي.\n\n[مثال : $U_R = 6\\,\\text{V}$ و$U_C = 8\\,\\text{V}$ مقيسان: $U = \\sqrt{36 + 64} = 10\\,\\text{V}$، لا $14\\,\\text{V}$.]\n\n[للتذكّر : في المتناوب يُجمع جهدان متعامدان كضلعي مثلث قائم.]",
        en: "### In AC\nWith a sine voltage, the current is permanent and leads $u_C$ by $90°$. In a series RC circuit, $U_R$ and $U_C$ are in quadrature:\n$$U = \\sqrt{U_R^2 + U_C^2}, \\qquad Z = \\sqrt{R^2 + X_C^2}$$\nThe arithmetic sum $U_R + U_C$ exceeds $U$: this is normal.\n\n[Example : $U_R = 6\\,\\text{V}$ and $U_C = 8\\,\\text{V}$ measured: $U = \\sqrt{36 + 64} = 10\\,\\text{V}$, not $14\\,\\text{V}$.]\n\n[Key point : in AC, two quadrature voltages add like the sides of a right triangle.]",
      },
      {
        fr: "### Signal mixte : condensateur de liaison\nUne tension continue + alternative appliquée à un RC série : en régime établi, le condensateur se charge à la composante continue et la **bloque** ; la composante alternative passe sur $R$ si $X_C \\ll R$. C’est le rôle des condensateurs de liaison entre étages audio.\n\n[Exemple : $5\\,\\text{V}$ continu + $100\\,\\text{mV}$ à $1\\,\\text{kHz}$, $C = 10\\,\\mu\\text{F}$, $R = 10\\,\\text{k}\\Omega$ : $X_C \\approx 16\\,\\Omega \\ll R$, seuls les $100\\,\\text{mV}$ passent.]\n\n[À retenir : en série, le condensateur bloque le continu et laisse passer l’alternatif.]",
        ar: "### إشارة مختلطة: مكثّف الربط\nجهد مستمرّ + متناوب مطبّق على RC على التوالي: في النظام المستقرّ يُشحن المكثّف بالمركّبة المستمرّة و**يحجبها**؛ وتمرّ المركّبة المتناوبة على $R$ إذا كان $X_C \\ll R$. هذا دور مكثّفات الربط بين الطوابق الصوتية.\n\n[مثال : $5\\,\\text{V}$ مستمر + $100\\,\\text{mV}$ عند $1\\,\\text{kHz}$، $C = 10\\,\\mu\\text{F}$، $R = 10\\,\\text{k}\\Omega$: $X_C \\approx 16\\,\\Omega \\ll R$، فتمرّ الـ $100\\,\\text{mV}$ وحدها.]\n\n[للتذكّر : على التوالي يحجب المكثّف المستمر ويمرّر المتناوب.]",
        en: "### Mixed signal: coupling capacitor\nDC + AC applied to a series RC: in steady state the capacitor charges to the DC component and **blocks** it; the AC component appears across $R$ if $X_C \\ll R$. This is the role of coupling capacitors between audio stages.\n\n[Example : $5\\,\\text{V}$ DC + $100\\,\\text{mV}$ at $1\\,\\text{kHz}$, $C = 10\\,\\mu\\text{F}$, $R = 10\\,\\text{k}\\Omega$: $X_C \\approx 16\\,\\Omega \\ll R$, only the $100\\,\\text{mV}$ gets through.]\n\n[Key point : in series, the capacitor blocks DC and passes AC.]",
      },
      {
        fr: "### Le découplage, l’inverse\nPlacé **en parallèle** sur une alimentation, le condensateur court-circuite l’alternatif (le bruit) vers la masse et laisse le continu intact. Même propriété, câblage différent.\n\n[Exemple : $100\\,\\text{nF}$ au plus près d’un circuit intégré : à $10\\,\\text{MHz}$, $X_C \\approx 0{,}16\\,\\Omega$, le bruit part à la masse.]\n\n[À retenir : en parallèle sur l’alimentation, il absorbe le bruit et garde le continu.]",
        ar: "### فصل التغذية، العكس\nموضوعاً **على التوازي** مع تغذية يقصّر المكثّف المتناوب (الضجيج) نحو الأرضي ويترك المستمرّ سليماً. الخاصية نفسها بتوصيل مختلف.\n\n[مثال : $100\\,\\text{nF}$ أقرب ما يمكن من الدارة المتكاملة: عند $10\\,\\text{MHz}$ يكون $X_C \\approx 0{,}16\\,\\Omega$، فيذهب الضجيج إلى الأرضي.]\n\n[للتذكّر : على التوازي مع التغذية يمتصّ الضجيج ويحفظ المستمر.]",
        en: "### Decoupling, the reverse\nPlaced **in parallel** across a supply, the capacitor shorts AC (noise) to ground and leaves DC intact. Same property, different wiring.\n\n[Example : $100\\,\\text{nF}$ right next to an IC: at $10\\,\\text{MHz}$, $X_C \\approx 0.16\\,\\Omega$, so the noise goes to ground.]\n\n[Key point : across the supply, it soaks up noise and keeps the DC.]",
      },
    ],
    formula: '$Z = \\sqrt{R^2 + X_C^2} \\quad \\cdot \\quad \\tan\\varphi = \\dfrac{X_C}{R}$',
    formulaVars: [
      { symbol: '$Z$', meaning: { fr: 'Impédance du RC série', ar: 'ممانعة RC على التوالي', en: 'Series RC impedance' }, unit: '$\\Omega$' },
      { symbol: '$X_C$', meaning: { fr: 'Réactance capacitive', ar: 'الممانعة السعوية', en: 'Capacitive reactance' }, unit: '$\\Omega$' },
      { symbol: '$\\varphi$', meaning: { fr: 'Avance du courant sur la tension', ar: 'تقدّم التيار على الجهد', en: 'Current lead over voltage' }, unit: '$°$' },
    ],
    examples: [
      {
        id: 'dcac-dc',
        pageRef: 'Ex. 6.1',
        title: { fr: 'Échelon continu', ar: 'درجة مستمرّة', en: 'DC Step' },
        summary: {
          fr: '$12\\,\\text{V}$, $100\\,\\Omega$, $100\\,\\mu\\text{F}$ : $120\\,\\text{mA}$ à l’instant initial, puis le courant s’annule en quelques $\\tau = 10\\,\\text{ms}$.',
          ar: '$12\\,\\text{V}$ و $100\\,\\Omega$ و $100\\,\\mu\\text{F}$: $120\\,\\text{mA}$ في اللحظة الأولى، ثم ينعدم التيار خلال بضع $\\tau = 10\\,\\text{ms}$.',
          en: '$12\\,\\text{V}$, $100\\,\\Omega$, $100\\,\\mu\\text{F}$: $120\\,\\text{mA}$ at the first instant, then the current dies out within a few $\\tau = 10\\,\\text{ms}$.',
        },
        howItWorks: {
          fr: '- À $t = 0$ : $u_C = 0$, toute la tension est sur $R$, $I_0 = 12/100 = 120\\,\\text{mA}$.\n- $i(t) = I_0 e^{-t/\\tau}$ avec $\\tau = RC = 10\\,\\text{ms}$.\n- Après $5\\tau = 50\\,\\text{ms}$ : $i < 1\\,\\text{mA}$, la lampe s’éteint.',
          ar: '- عند $t = 0$: $u_C = 0$، كل الجهد على $R$، $I_0 = 12/100 = 120\\,\\text{mA}$.\n- $i(t) = I_0 e^{-t/\\tau}$ مع $\\tau = RC = 10\\,\\text{ms}$.\n- بعد $5\\tau = 50\\,\\text{ms}$: $i < 1\\,\\text{mA}$، ينطفئ المصباح.',
          en: '- At $t = 0$: $u_C = 0$, all the voltage is across $R$, $I_0 = 12/100 = 120\\,\\text{mA}$.\n- $i(t) = I_0 e^{-t/\\tau}$ with $\\tau = RC = 10\\,\\text{ms}$.\n- After $5\\tau = 50\\,\\text{ms}$: $i < 1\\,\\text{mA}$, the lamp goes out.',
        },
        components: ['U = 12 V', 'R = 100 Ω', 'C = 100 µF'],
      },
      {
        id: 'dcac-ac',
        pageRef: 'Ex. 6.2',
        title: { fr: 'Le même RC en 50 Hz', ar: 'RC نفسها في 50 Hz', en: 'The Same RC at 50 Hz' },
        summary: {
          fr: '$12\\,\\text{V}$ efficaces à $50\\,\\text{Hz}$ : $X_C = 31{,}8\\,\\Omega$, $Z = 105\\,\\Omega$, $I = 114\\,\\text{mA}$ en permanence, avance $17{,}7°$.',
          ar: '$12\\,\\text{V}$ فعّالة عند $50\\,\\text{Hz}$: $X_C = 31.8\\,\\Omega$ و $Z = 105\\,\\Omega$ و $I = 114\\,\\text{mA}$ بشكل دائم وتقدّم $17.7°$.',
          en: '$12\\,\\text{V}$ rms at $50\\,\\text{Hz}$: $X_C = 31.8\\,\\Omega$, $Z = 105\\,\\Omega$, $I = 114\\,\\text{mA}$ permanently, $17.7°$ lead.',
        },
        howItWorks: {
          fr: '1. $X_C = 1/(2\\pi \\times 50 \\times 100\\times10^{-6}) = 31{,}8\\,\\Omega$.\n2. $Z = \\sqrt{100^2 + 31{,}8^2} = 105\\,\\Omega$, $I = 12/105 = 114\\,\\text{mA}$.\n3. $U_R = 11{,}4\\,\\text{V}$, $U_C = 3{,}64\\,\\text{V}$ : leur somme ($15\\,\\text{V}$) dépasse $12\\,\\text{V}$ à cause du déphasage.',
          ar: '1. $X_C = 1/(2\\pi \\times 50 \\times 100\\times10^{-6}) = 31.8\\,\\Omega$.\n2. $Z = \\sqrt{100^2 + 31.8^2} = 105\\,\\Omega$، $I = 12/105 = 114\\,\\text{mA}$.\n3. $U_R = 11.4\\,\\text{V}$ و $U_C = 3.64\\,\\text{V}$: مجموعهما ($15\\,\\text{V}$) يتجاوز $12\\,\\text{V}$ بسبب فرق الطور.',
          en: '1. $X_C = 1/(2\\pi \\times 50 \\times 100\\times10^{-6}) = 31.8\\,\\Omega$.\n2. $Z = \\sqrt{100^2 + 31.8^2} = 105\\,\\Omega$, $I = 12/105 = 114\\,\\text{mA}$.\n3. $U_R = 11.4\\,\\text{V}$, $U_C = 3.64\\,\\text{V}$: their sum ($15\\,\\text{V}$) exceeds $12\\,\\text{V}$ because of the phase shift.',
        },
        components: ['U = 12 V~', 'f = 50 Hz', 'R = 100 Ω', 'C = 100 µF'],
      },
      {
        id: 'dcac-coupling',
        pageRef: 'Ex. 6.3',
        title: { fr: 'Condensateur de liaison', ar: 'مكثّف الربط', en: 'Coupling Capacitor' },
        summary: {
          fr: '$5\\,\\text{V}$ continus + $1\\,\\text{V}$ crête à $100\\,\\text{Hz}$ ; $1\\,\\mu\\text{F}$ et $10\\,\\text{k}\\Omega$ : sortie sans continu, signal transmis à $98{,}8\\,\\%$ ($f_c = 15{,}9\\,\\text{Hz}$).',
          ar: '$5\\,\\text{V}$ مستمرّة + $1\\,\\text{V}$ ذروة عند $100\\,\\text{Hz}$؛ $1\\,\\mu\\text{F}$ و $10\\,\\text{k}\\Omega$: خرج بلا مستمرّ والإشارة تمرّ بنسبة $98.8\\,\\%$ ($f_c = 15.9\\,\\text{Hz}$).',
          en: '$5\\,\\text{V}$ DC + $1\\,\\text{V}$ peak at $100\\,\\text{Hz}$; $1\\,\\mu\\text{F}$ and $10\\,\\text{k}\\Omega$: DC-free output, signal passed at $98.8\\,\\%$ ($f_c = 15.9\\,\\text{Hz}$).',
        },
        howItWorks: {
          fr: '- Le condensateur se charge à $5\\,\\text{V}$ et n’y touche plus : $0\\,\\text{V}$ continu en sortie.\n- À $100\\,\\text{Hz}$, $X_C = 1{,}59\\,\\text{k}\\Omega \\ll 10\\,\\text{k}\\Omega$ : gain $1/\\sqrt{1 + (f_c/f)^2} = 0{,}988$.\n- Choisir $C$ pour que $f_c$ soit bien sous la plus basse fréquence utile (≈ $20\\,\\text{Hz}$ en audio).',
          ar: '- يُشحن المكثّف إلى $5\\,\\text{V}$ ولا يتغيّر بعدها: $0\\,\\text{V}$ مستمرّ في الخرج.\n- عند $100\\,\\text{Hz}$ يكون $X_C = 1.59\\,\\text{k}\\Omega \\ll 10\\,\\text{k}\\Omega$: الكسب $1/\\sqrt{1 + (f_c/f)^2} = 0.988$.\n- اختر $C$ بحيث يكون $f_c$ أدنى بكثير من أصغر تردّد مفيد (≈ $20\\,\\text{Hz}$ في الصوت).',
          en: '- The capacitor charges to $5\\,\\text{V}$ and stays there: $0\\,\\text{V}$ DC at the output.\n- At $100\\,\\text{Hz}$, $X_C = 1.59\\,\\text{k}\\Omega \\ll 10\\,\\text{k}\\Omega$: gain $1/\\sqrt{1 + (f_c/f)^2} = 0.988$.\n- Choose $C$ so that $f_c$ is well below the lowest useful frequency (≈ $20\\,\\text{Hz}$ in audio).',
        },
        components: ['5 V DC + 1 V~', 'C = 1 µF', 'R = 10 kΩ'],
      },
    ],
    prediction: {
      question: {
        fr: 'Une lampe en série avec un gros condensateur est alimentée en **continu** $12\\,\\text{V}$. Que fait-elle ?',
        ar: 'مصباح على التوالي مع مكثّف كبير يُغذّى **بمستمرّ** $12\\,\\text{V}$. ماذا يفعل؟',
        en: 'A lamp in series with a large capacitor is fed **DC** $12\\,\\text{V}$. What does it do?',
      },
      options: [
        { fr: 'Elle reste allumée', ar: 'يبقى مضاءً', en: 'It stays lit' },
        { fr: 'Elle s’allume brièvement puis s’éteint', ar: 'يضيء لحظة ثم ينطفئ', en: 'It flashes briefly then goes out' },
        { fr: 'Elle ne s’allume jamais', ar: 'لا يضيء أبداً', en: 'It never lights' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : un bref éclat.** Le courant de charge traverse la lampe pendant quelques constantes de temps, puis s’annule. En alternatif, la même lampe resterait allumée (plus ou moins fort selon $X_C$).',
        ar: '**الجواب: وميض قصير.** يعبر تيار الشحن المصباح خلال بضعة ثوابت زمنية ثم ينعدم. وفي المتناوب يبقى المصباح نفسه مضاءً (بشدّة تتبع $X_C$).',
        en: '**Answer: a brief flash.** The charging current flows through the lamp for a few time constants, then dies out. In AC the same lamp would stay lit (more or less brightly depending on $X_C$).',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Montrez la lampe + condensateur en continu puis sur un transformateur $12\\,\\text{V}$ alternatif. Mesurez $U_R$ et $U_C$ au multimètre : leur somme dépasse $U$, ce qui motive la construction de Fresnel.',
      ar: '**نصيحة تربوية.** اعرض المصباح + المكثّف في المستمرّ ثم على محوّل $12\\,\\text{V}$ متناوب. قِس $U_R$ و $U_C$ بالمتعدّد: مجموعهما يتجاوز $U$، ما يبرّر إنشاء فريزنل.',
      en: '**Teaching tip.** Show the lamp + capacitor on DC, then on a $12\\,\\text{V}$ AC transformer. Measure $U_R$ and $U_C$ with a multimeter: their sum exceeds $U$, which motivates the phasor (Fresnel) diagram.',
    },
  },

  // ------------------------------------------------------------------ 7
  {
    id: 7,
    slug: 'cap-reactance',
    pageRef: 'Ch. 7 · Réactance',
    title: {
      fr: 'Réactance capacitive',
      ar: 'الممانعة السعوية',
      en: 'Capacitive Reactance',
    },
    subtitle: {
      fr: 'En sinusoïdal, le condensateur oppose au courant une **réactance** $X_C = 1/(C\\omega)$ qui **diminue quand la fréquence augmente**. Il ne dissipe pas d’énergie : il l’emprunte et la rend.',
      ar: 'في النظام الجيبي يعارض المكثّف التيار **بممانعة** $X_C = 1/(C\\omega)$ **تتناقص حين يزداد التردّد**. لا يبدّد طاقة: يستعيرها ويعيدها.',
      en: 'In sinusoidal operation the capacitor opposes current with a **reactance** $X_C = 1/(C\\omega)$ that **falls as frequency rises**. It dissipates no energy: it borrows and returns it.',
    },
    analogyTitle: { fr: 'La balançoire poussée', ar: 'الأرجوحة المدفوعة', en: 'The Pushed Swing' },
    analogyText: {
      fr: 'Pousser une membrane en va-et-vient :\n\n- **lentement**, elle a le temps de se tendre complètement et résiste fort : peu de débit ;\n- **rapidement**, elle bouge à peine et presque rien ne s’oppose : beaucoup de débit ;\n- une membrane **plus souple** (grand $C$) se laisse mener plus facilement.\n\nAucun frottement : l’énergie poussée revient à chaque retour.',
      ar: 'دفع غشاء ذهاباً وإياباً:\n\n- **ببطء** يجد وقتاً ليتمدّد كلياً ويقاوم بقوّة: تدفّق قليل؛\n- **بسرعة** يكاد لا يتحرّك ولا يعارض شيء تقريباً: تدفّق كبير؛\n- الغشاء **الأكثر ليونة** ($C$ كبيرة) ينقاد بسهولة أكبر.\n\nلا احتكاك: تعود الطاقة المدفوعة عند كل رجوع.',
      en: 'Pushing a membrane back and forth:\n\n- **slowly**, it has time to stretch fully and resists strongly: little flow;\n- **quickly**, it barely moves and almost nothing opposes: lots of flow;\n- a **softer** membrane (large $C$) is easier to drive.\n\nNo friction: the energy pushed in comes back at each return.',
    },
    theory: [
      {
        fr: "### Définition\n$$X_C = \\frac{U_{\\text{eff}}}{I_{\\text{eff}}} = \\frac{1}{C \\omega} = \\frac{1}{2\\pi f C}$$\nExprimée en ohms, elle s’utilise comme une résistance pour les **amplitudes**, mais le courant est déphasé de $+90°$. En notation complexe : $\\underline{Z}_C = \\dfrac{1}{jC\\omega}$.\n\n[Exemple : $C = 1\\,\\mu\\text{F}$ à $50\\,\\text{Hz}$ : $X_C = 1/(2\\pi \\times 50 \\times 10^{-6}) \\approx 3{,}18\\,\\text{k}\\Omega$.]\n\n[À retenir : plus la fréquence ou la capacité est grande, plus $X_C$ est faible.]",
        ar: "### التعريف\n$$X_C = \\frac{U_{\\text{eff}}}{I_{\\text{eff}}} = \\frac{1}{C \\omega} = \\frac{1}{2\\pi f C}$$\nتُقاس بالأوم وتُستعمل كمقاومة **للسعات**، لكن التيار مزاح بـ $+90°$. بالترميز العقدي: $\\underline{Z}_C = \\dfrac{1}{jC\\omega}$.\n\n[مثال : $C = 1\\,\\mu\\text{F}$ عند $50\\,\\text{Hz}$: $X_C = 1/(2\\pi \\times 50 \\times 10^{-6}) \\approx 3{,}18\\,\\text{k}\\Omega$.]\n\n[للتذكّر : كلما كبر التردّد أو السعة صغرت $X_C$.]",
        en: "### Definition\n$$X_C = \\frac{U_{\\text{rms}}}{I_{\\text{rms}}} = \\frac{1}{C \\omega} = \\frac{1}{2\\pi f C}$$\nIn ohms, it is used like a resistance for **amplitudes**, but the current is shifted by $+90°$. In complex form: $\\underline{Z}_C = \\dfrac{1}{jC\\omega}$.\n\n[Example : $C = 1\\,\\mu\\text{F}$ at $50\\,\\text{Hz}$: $X_C = 1/(2\\pi \\times 50 \\times 10^{-6}) \\approx 3.18\\,\\text{k}\\Omega$.]\n\n[Key point : the higher the frequency or the capacitance, the lower $X_C$.]",
      },
      {
        fr: "### Les deux extrêmes\n- $f \\to 0$ : $X_C \\to \\infty$, circuit ouvert (continu).\n- $f \\to \\infty$ : $X_C \\to 0$, court-circuit.\nEntre les deux, $X_C$ est **inversement proportionnelle** à $f$ : une droite de pente $-1$ en échelles logarithmiques.\n\n[Exemple : le même $1\\,\\mu\\text{F}$ vaut $3{,}18\\,\\text{k}\\Omega$ à $50\\,\\text{Hz}$ et $159\\,\\Omega$ à $1\\,\\text{kHz}$.]\n\n[À retenir : fréquence ×10 → réactance ÷10.]",
        ar: "### الطرفان\n- $f \\to 0$: $X_C \\to \\infty$، دارة مفتوحة (مستمرّ).\n- $f \\to \\infty$: $X_C \\to 0$، دارة قصيرة.\nوبينهما تتناسب $X_C$ **عكسياً** مع $f$: مستقيم ميله $-1$ بسلّمين لوغاريتميين.\n\n[مثال : المكثّف نفسه $1\\,\\mu\\text{F}$ يساوي $3{,}18\\,\\text{k}\\Omega$ عند $50\\,\\text{Hz}$ و$159\\,\\Omega$ عند $1\\,\\text{kHz}$.]\n\n[للتذكّر : التردّد ×10 ← المفاعلة ÷10.]",
        en: "### The two extremes\n- $f \\to 0$: $X_C \\to \\infty$, open circuit (DC).\n- $f \\to \\infty$: $X_C \\to 0$, short circuit.\nIn between, $X_C$ is **inversely proportional** to $f$: a slope $-1$ line on log-log axes.\n\n[Example : the same $1\\,\\mu\\text{F}$ is $3.18\\,\\text{k}\\Omega$ at $50\\,\\text{Hz}$ and $159\\,\\Omega$ at $1\\,\\text{kHz}$.]\n\n[Key point : frequency ×10 → reactance ÷10.]",
      },
      {
        fr: "### Puissance réactive\nLa puissance instantanée $u \\cdot i$ alterne de signe : la moyenne est **nulle**. On définit la puissance réactive $Q = U I = U^2 / X_C$ en $\\text{var}$. Les condensateurs **fournissent** du réactif : ils compensent celui des moteurs (relèvement du facteur de puissance).\n\n[Exemple : $230\\,\\text{V}$ sur $X_C = 3{,}18\\,\\text{k}\\Omega$ : $Q = 230^2 / 3\\,180 \\approx 16{,}6\\,\\text{var}$, pour une puissance active nulle.]\n\n[À retenir : un condensateur idéal échange de l’énergie sans en consommer.]",
        ar: "### القدرة الردّية\nتتناوب إشارة القدرة اللحظية $u \\cdot i$: المتوسّط **منعدم**. نعرّف القدرة الردّية $Q = U I = U^2 / X_C$ بالـ $\\text{var}$. المكثّفات **تقدّم** الردّي: تعوّض ردّي المحرّكات (تحسين معامل القدرة).\n\n[مثال : $230\\,\\text{V}$ على $X_C = 3{,}18\\,\\text{k}\\Omega$: $Q = 230^2 / 3\\,180 \\approx 16{,}6\\,\\text{var}$، بقدرة فعّالة منعدمة.]\n\n[للتذكّر : المكثّف المثالي يتبادل الطاقة دون أن يستهلكها.]",
        en: "### Reactive power\nThe instantaneous power $u \\cdot i$ alternates in sign: its average is **zero**. Reactive power $Q = U I = U^2 / X_C$ is defined in $\\text{var}$. Capacitors **supply** reactive power: they offset that of motors (power-factor correction).\n\n[Example : $230\\,\\text{V}$ across $X_C = 3.18\\,\\text{k}\\Omega$: $Q = 230^2 / 3{,}180 \\approx 16.6\\,\\text{var}$, with zero real power.]\n\n[Key point : an ideal capacitor trades energy without using any.]",
      },
      {
        fr: "### Limiter un courant sans chauffer\nComme $X_C$ ne dissipe rien, un condensateur en série sur le secteur peut limiter un courant sans perte (alimentation capacitive). Il faut un modèle **X2** prévu pour le secteur, une résistance de décharge en parallèle et une résistance série contre le courant d’appel.\n\n[Exemple : $470\\,\\text{nF}$ X2 sur $230\\,\\text{V}$ $50\\,\\text{Hz}$ : $X_C \\approx 6{,}8\\,\\text{k}\\Omega$, soit environ $34\\,\\text{mA}$ disponibles sans chauffer.]\n\n[À retenir : une alimentation capacitive n’est pas isolée du secteur : on la traite comme le secteur lui-même.]",
        ar: "### تحديد التيار دون تسخين\nبما أن $X_C$ لا تبدّد شيئاً يمكن لمكثّف على التوالي مع الشبكة أن يحدّ تياراً دون ضياع (تغذية سعوية). يلزم طراز **X2** مخصّص للشبكة ومقاومة تفريغ على التوازي ومقاومة على التوالي ضدّ تيار الاندفاع.\n\n[مثال : $470\\,\\text{nF}$ من نوع X2 على $230\\,\\text{V}$ $50\\,\\text{Hz}$: $X_C \\approx 6{,}8\\,\\text{k}\\Omega$، أي نحو $34\\,\\text{mA}$ متاحة دون تسخين.]\n\n[للتذكّر : التغذية السعوية غير معزولة عن القطاع: نتعامل معها كالقطاع نفسه.]",
        en: "### Limiting current without heat\nSince $X_C$ dissipates nothing, a capacitor in series with the mains can limit current losslessly (capacitive dropper). It needs a mains-rated **X2** part, a parallel bleeder resistor and a series resistor against inrush.\n\n[Example : $470\\,\\text{nF}$ X2 on $230\\,\\text{V}$ $50\\,\\text{Hz}$: $X_C \\approx 6.8\\,\\text{k}\\Omega$, about $34\\,\\text{mA}$ available without heating.]\n\n[Key point : a capacitive supply is not isolated from the mains: treat it as the mains itself.]",
      },
    ],
    formula: '$X_C = \\dfrac{1}{2\\pi f C} \\quad \\cdot \\quad I = \\dfrac{U}{X_C}$',
    formulaVars: [
      { symbol: '$X_C$', meaning: { fr: 'Réactance', ar: 'الممانعة', en: 'Reactance' }, unit: '$\\Omega$' },
      { symbol: '$f$', meaning: { fr: 'Fréquence', ar: 'التردّد', en: 'Frequency' }, unit: '$\\text{Hz}$' },
      { symbol: '$Q$', meaning: { fr: 'Puissance réactive', ar: 'القدرة الردّية', en: 'Reactive power' }, unit: '$\\text{var}$' },
    ],
    examples: [
      {
        id: 'xc-50hz',
        pageRef: 'Ex. 7.1',
        title: { fr: '10 µF à 50 Hz', ar: '10 µF عند 50 Hz', en: '10 µF at 50 Hz' },
        summary: {
          fr: '$X_C = 318\\,\\Omega$ : sous $12\\,\\text{V}$ efficaces, $I = 37{,}7\\,\\text{mA}$ et $Q = 0{,}452\\,\\text{var}$, pour une puissance active nulle.',
          ar: '$X_C = 318\\,\\Omega$: تحت $12\\,\\text{V}$ فعّالة يكون $I = 37.7\\,\\text{mA}$ و $Q = 0.452\\,\\text{var}$، بقدرة فعّالة منعدمة.',
          en: '$X_C = 318\\,\\Omega$: at $12\\,\\text{V}$ rms, $I = 37.7\\,\\text{mA}$ and $Q = 0.452\\,\\text{var}$, with zero active power.',
        },
        howItWorks: {
          fr: '- $X_C = 1/(2\\pi \\times 50 \\times 10^{-5}) = 318\\,\\Omega$.\n- $I = 12 / 318 = 37{,}7\\,\\text{mA}$.\n- $Q = U I = 0{,}452\\,\\text{var}$ ; $P = 0$.',
          ar: '- $X_C = 1/(2\\pi \\times 50 \\times 10^{-5}) = 318\\,\\Omega$.\n- $I = 12 / 318 = 37.7\\,\\text{mA}$.\n- $Q = U I = 0.452\\,\\text{var}$؛ $P = 0$.',
          en: '- $X_C = 1/(2\\pi \\times 50 \\times 10^{-5}) = 318\\,\\Omega$.\n- $I = 12 / 318 = 37.7\\,\\text{mA}$.\n- $Q = U I = 0.452\\,\\text{var}$; $P = 0$.',
        },
        components: ['C = 10 µF', 'f = 50 Hz', 'U = 12 V~'],
      },
      {
        id: 'xc-1khz',
        pageRef: 'Ex. 7.2',
        title: { fr: 'Le même à 1 kHz', ar: 'نفسه عند 1 kHz', en: 'The Same at 1 kHz' },
        summary: {
          fr: 'Fréquence ×20 → réactance ÷20 : $X_C = 15{,}9\\,\\Omega$, $I = 754\\,\\text{mA}$. Le condensateur « laisse passer » vingt fois plus de courant.',
          ar: 'التردّد ×20 ← الممانعة ÷20: $X_C = 15.9\\,\\Omega$ و $I = 754\\,\\text{mA}$. « يمرّر » المكثّف تياراً أكبر بعشرين مرّة.',
          en: 'Frequency ×20 → reactance ÷20: $X_C = 15.9\\,\\Omega$, $I = 754\\,\\text{mA}$. The capacitor “lets through” twenty times more current.',
        },
        howItWorks: {
          fr: '- $X_C = 1/(2\\pi \\times 1000 \\times 10^{-5}) = 15{,}9\\,\\Omega$.\n- $I = 12/15{,}9 = 754\\,\\text{mA}$, $Q = 9{,}05\\,\\text{var}$.\n- C’est ce comportement qu’exploitent les filtres : passe-haut en série, passe-bas en parallèle.',
          ar: '- $X_C = 1/(2\\pi \\times 1000 \\times 10^{-5}) = 15.9\\,\\Omega$.\n- $I = 12/15.9 = 754\\,\\text{mA}$ و $Q = 9.05\\,\\text{var}$.\n- هذا السلوك هو ما تستغلّه المرشّحات: ممرّر للعالي على التوالي وممرّر للمنخفض على التوازي.',
          en: '- $X_C = 1/(2\\pi \\times 1000 \\times 10^{-5}) = 15.9\\,\\Omega$.\n- $I = 12/15.9 = 754\\,\\text{mA}$, $Q = 9.05\\,\\text{var}$.\n- Filters exploit exactly this: high-pass in series, low-pass in parallel.',
        },
        components: ['C = 10 µF', 'f = 1 kHz', 'U = 12 V~'],
      },
      {
        id: 'xc-dropper',
        pageRef: 'Ex. 7.3',
        title: { fr: 'Alimentation capacitive 230 V', ar: 'تغذية سعوية 230 V', en: '230 V Capacitive Dropper' },
        summary: {
          fr: '$470\\,\\text{nF}$ X2 sur le secteur : $X_C = 6{,}77\\,\\text{k}\\Omega$, $I = 34\\,\\text{mA}$. Une résistance de même valeur dissiperait $7{,}8\\,\\text{W}$ ; le condensateur, presque rien.',
          ar: '$470\\,\\text{nF}$ X2 على الشبكة: $X_C = 6.77\\,\\text{k}\\Omega$ و $I = 34\\,\\text{mA}$. مقاومة بالقيمة نفسها كانت ستبدّد $7.8\\,\\text{W}$؛ والمكثّف تقريباً لا شيء.',
          en: '$470\\,\\text{nF}$ X2 on the mains: $X_C = 6.77\\,\\text{k}\\Omega$, $I = 34\\,\\text{mA}$. A resistor of the same value would dissipate $7.8\\,\\text{W}$; the capacitor, almost nothing.',
        },
        howItWorks: {
          fr: '1. $X_C = 1/(2\\pi \\times 50 \\times 4{,}7\\times10^{-7}) = 6{,}77\\,\\text{k}\\Omega$.\n2. $I \\approx 230 / 6770 = 34\\,\\text{mA}$ (la charge en aval étant faible devant $X_C$).\n3. $Q = 7{,}81\\,\\text{var}$, mais $P \\approx 0$. **Attention** : montage non isolé, dangereux au toucher.',
          ar: '1. $X_C = 1/(2\\pi \\times 50 \\times 4.7\\times10^{-7}) = 6.77\\,\\text{k}\\Omega$.\n2. $I \\approx 230 / 6770 = 34\\,\\text{mA}$ (الحمل اللاحق صغير أمام $X_C$).\n3. $Q = 7.81\\,\\text{var}$ لكن $P \\approx 0$. **انتباه**: تركيب غير معزول وخطير عند اللمس.',
          en: '1. $X_C = 1/(2\\pi \\times 50 \\times 4.7\\times10^{-7}) = 6.77\\,\\text{k}\\Omega$.\n2. $I \\approx 230 / 6770 = 34\\,\\text{mA}$ (the downstream load being small next to $X_C$).\n3. $Q = 7.81\\,\\text{var}$, but $P \\approx 0$. **Caution**: non-isolated circuit, dangerous to touch.',
        },
        components: ['C = 470 nF X2', 'U = 230 V~', 'f = 50 Hz'],
      },
    ],
    prediction: {
      question: {
        fr: 'À fréquence fixe, on remplace un condensateur par un autre **deux fois plus gros**. Le courant alternatif…',
        ar: 'بتردّد ثابت نستبدل مكثّفاً بآخر **أكبر بمرّتين**. التيار المتناوب…',
        en: 'At fixed frequency, a capacitor is replaced by one **twice as large**. The AC current…',
      },
      options: [
        { fr: 'double', ar: 'يتضاعف', en: 'doubles' },
        { fr: 'est divisé par 2', ar: 'ينقسم على 2', en: 'is halved' },
        { fr: 'ne change pas', ar: 'لا يتغيّر', en: 'does not change' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : il double.** $X_C = 1/(2\\pi f C)$ est divisée par 2, donc $I = U/X_C$ double. Un gros condensateur « conduit » mieux l’alternatif : à l’inverse d’une bobine.',
        ar: '**الجواب: يتضاعف.** تنقسم $X_C = 1/(2\\pi f C)$ على 2 فيتضاعف $I = U/X_C$. المكثّف الكبير « يوصل » المتناوب أفضل: عكس الوشيعة.',
        en: '**Answer: it doubles.** $X_C = 1/(2\\pi f C)$ is halved, so $I = U/X_C$ doubles. A large capacitor “conducts” AC better: the opposite of an inductor.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Avec un GBF et un ampèremètre alternatif, relevez $I$ pour 50, 100, 200, 500 et $1000\\,\\text{Hz}$ : tracer $I/U$ en fonction de $f$ donne une droite passant par l’origine, de pente $2\\pi C$.',
      ar: '**نصيحة تربوية.** بمولّد إشارات وأمبيرمتر متناوب سجّل $I$ عند 50 و 100 و 200 و 500 و $1000\\,\\text{Hz}$: رسم $I/U$ بدلالة $f$ يعطي مستقيماً يمرّ بالأصل ميله $2\\pi C$.',
      en: '**Teaching tip.** With a function generator and an AC ammeter, record $I$ at 50, 100, 200, 500 and $1000\\,\\text{Hz}$: plotting $I/U$ against $f$ gives a straight line through the origin with slope $2\\pi C$.',
    },
  },

  // ------------------------------------------------------------------ 8
  {
    id: 8,
    slug: 'cap-rc',
    pageRef: 'Ch. 8 · Circuits RC',
    title: {
      fr: 'Circuits RC : le régime transitoire',
      ar: 'دارات RC: النظام الانتقالي',
      en: 'RC Circuits: the Transient Response',
    },
    subtitle: {
      fr: 'À travers une résistance, un condensateur se charge et se décharge **exponentiellement**. Un seul paramètre fixe le rythme : la constante de temps $\\tau = RC$.',
      ar: 'عبر مقاومة يُشحن المكثّف ويُفرَّغ **أسّياً**. وسيط واحد يحدّد الإيقاع: الثابت الزمني $\\tau = RC$.',
      en: 'Through a resistor, a capacitor charges and discharges **exponentially**. A single parameter sets the pace: the time constant $\\tau = RC$.',
    },
    analogyTitle: { fr: 'Remplir par un tuyau étroit', ar: 'الملء عبر أنبوب ضيّق', en: 'Filling Through a Narrow Pipe' },
    analogyText: {
      fr: 'Un réservoir ($C$) se remplit depuis un bassin de niveau fixe ($U$) par un tuyau étroit ($R$) :\n\n- au début, la différence de niveau est grande : le débit est fort ;\n- plus le réservoir se remplit, plus la différence diminue et plus le débit ralentit ;\n- le niveau s’approche du bassin sans jamais l’atteindre tout à fait.\n\nTuyau plus étroit ou réservoir plus large : tout prend plus de temps.',
      ar: 'خزّان ($C$) يمتلئ من حوض ثابت المستوى ($U$) عبر أنبوب ضيّق ($R$):\n\n- في البداية فرق المستوى كبير: التدفّق قوي؛\n- كلّما امتلأ الخزّان قلّ الفرق وتباطأ التدفّق؛\n- يقترب المستوى من الحوض دون أن يبلغه تماماً.\n\nأنبوب أضيق أو خزّان أعرض: كل شيء يأخذ وقتاً أطول.',
      en: 'A tank ($C$) fills from a fixed-level basin ($U$) through a narrow pipe ($R$):\n\n- at first the level difference is large: strong flow;\n- as the tank fills, the difference shrinks and the flow slows;\n- the level approaches the basin without ever quite reaching it.\n\nA narrower pipe or wider tank: everything takes longer.',
    },
    theory: [
      {
        fr: "### Charge\nLoi des mailles : $U = R i + u_C$ avec $i = C\\,du_C/dt$. Solution avec $u_C(0) = 0$ :\n$$u_C(t) = U\\left(1 - e^{-t/\\tau}\\right), \\qquad i(t) = \\frac{U}{R} e^{-t/\\tau}$$\n\n[Exemple : $U = 10\\,\\text{V}$, $R = 10\\,\\text{k}\\Omega$, $C = 100\\,\\mu\\text{F}$ ($\\tau = 1\\,\\text{s}$) : $u_C = 6{,}3\\,\\text{V}$ à $1\\,\\text{s}$, $8{,}6\\,\\text{V}$ à $2\\,\\text{s}$.]\n\n[À retenir : même équation, deux courbes : $u_C$ monte pendant que $i$ s’éteint.]",
        ar: "### الشحن\nقانون العروات: $U = R i + u_C$ مع $i = C\\,du_C/dt$. الحلّ مع $u_C(0) = 0$:\n$$u_C(t) = U\\left(1 - e^{-t/\\tau}\\right), \\qquad i(t) = \\frac{U}{R} e^{-t/\\tau}$$\n\n[مثال : $U = 10\\,\\text{V}$ و$R = 10\\,\\text{k}\\Omega$ و$C = 100\\,\\mu\\text{F}$ ($\\tau = 1\\,\\text{s}$): $u_C = 6{,}3\\,\\text{V}$ عند $1\\,\\text{s}$ و$8{,}6\\,\\text{V}$ عند $2\\,\\text{s}$.]\n\n[للتذكّر : معادلة واحدة ومنحنيان: يرتفع $u_C$ بينما يخبو $i$.]",
        en: "### Charging\nLoop law: $U = R i + u_C$ with $i = C\\,du_C/dt$. Solution with $u_C(0) = 0$:\n$$u_C(t) = U\\left(1 - e^{-t/\\tau}\\right), \\qquad i(t) = \\frac{U}{R} e^{-t/\\tau}$$\n\n[Example : $U = 10\\,\\text{V}$, $R = 10\\,\\text{k}\\Omega$, $C = 100\\,\\mu\\text{F}$ ($\\tau = 1\\,\\text{s}$): $u_C = 6.3\\,\\text{V}$ at $1\\,\\text{s}$, $8.6\\,\\text{V}$ at $2\\,\\text{s}$.]\n\n[Key point : one equation, two curves: $u_C$ rises while $i$ dies away.]",
      },
      {
        fr: "### Repères à retenir\n- $t = \\tau$ : $63{,}2\\,\\%$ de la charge (décharge : reste $36{,}8\\,\\%$).\n- $t = \\tau \\ln 2 \\approx 0{,}69\\,\\tau$ : moitié.\n- $t = 5\\tau$ : $99{,}3\\,\\%$, régime considéré comme établi.\n- La tangente à l’origine coupe l’asymptote à $t = \\tau$.\n\n[Exemple : avec $\\tau = 1\\,\\text{s}$ : moitié à $0{,}69\\,\\text{s}$, $63\\,\\%$ à $1\\,\\text{s}$, chargé à $5\\,\\text{s}$.]\n\n[À retenir : $\\tau$ → $63\\,\\%$ ; $5\\tau$ → terminé.]",
        ar: "### معالم يجب حفظها\n- $t = \\tau$: $63.2\\,\\%$ من الشحن (في التفريغ يبقى $36.8\\,\\%$).\n- $t = \\tau \\ln 2 \\approx 0.69\\,\\tau$: النصف.\n- $t = 5\\tau$: $99.3\\,\\%$، يُعتبر النظام مستقرّاً.\n- يقطع المماس عند الأصل المقارب عند $t = \\tau$.\n\n[مثال : مع $\\tau = 1\\,\\text{s}$: النصف عند $0{,}69\\,\\text{s}$، و$63\\,\\%$ عند $1\\,\\text{s}$، ومشحون عند $5\\,\\text{s}$.]\n\n[للتذكّر : $\\tau$ ← $63\\,\\%$؛ $5\\tau$ ← انتهى.]",
        en: "### Landmarks\n- $t = \\tau$: $63.2\\,\\%$ charged (discharge: $36.8\\,\\%$ left).\n- $t = \\tau \\ln 2 \\approx 0.69\\,\\tau$: halfway.\n- $t = 5\\tau$: $99.3\\,\\%$, considered settled.\n- The tangent at the origin hits the asymptote at $t = \\tau$.\n\n[Example : with $\\tau = 1\\,\\text{s}$: half at $0.69\\,\\text{s}$, $63\\,\\%$ at $1\\,\\text{s}$, charged at $5\\,\\text{s}$.]\n\n[Key point : $\\tau$ → $63\\,\\%$; $5\\tau$ → done.]",
      },
      {
        fr: "### Décharge\nSans source : $u_C(t) = U_0\\, e^{-t/\\tau}$, et le courant circule en sens inverse. L’énergie $\\tfrac12 C U_0^2$ est entièrement dissipée dans $R$.\n\n[Exemple : $100\\,\\mu\\text{F}$ chargé à $10\\,\\text{V}$ sur $10\\,\\text{k}\\Omega$ : $3{,}7\\,\\text{V}$ après $1\\,\\text{s}$, et ses $5\\,\\text{mJ}$ finissent en chaleur dans $R$.]\n\n[À retenir : en décharge, le courant change de sens mais $u_C$ reste continue.]",
        ar: "### التفريغ\nبلا مصدر: $u_C(t) = U_0\\, e^{-t/\\tau}$ ويسري التيار في الاتجاه المعاكس. تتبدّد الطاقة $\\tfrac12 C U_0^2$ كلّها في $R$.\n\n[مثال : $100\\,\\mu\\text{F}$ مشحون عند $10\\,\\text{V}$ على $10\\,\\text{k}\\Omega$: $3{,}7\\,\\text{V}$ بعد $1\\,\\text{s}$، وتنتهي طاقته $5\\,\\text{mJ}$ حرارةً في $R$.]\n\n[للتذكّر : عند التفريغ يغيّر التيار اتجاهه لكن $u_C$ يبقى مستمراً.]",
        en: "### Discharging\nWithout a source: $u_C(t) = U_0\\, e^{-t/\\tau}$, and the current flows the other way. The energy $\\tfrac12 C U_0^2$ is entirely dissipated in $R$.\n\n[Example : $100\\,\\mu\\text{F}$ charged to $10\\,\\text{V}$ into $10\\,\\text{k}\\Omega$: $3.7\\,\\text{V}$ after $1\\,\\text{s}$, and its $5\\,\\text{mJ}$ ends up as heat in $R$.]\n\n[Key point : on discharge, the current reverses but $u_C$ stays continuous.]",
      },
      {
        fr: "### Réponse à un créneau\nTout dépend du rapport entre $\\tau$ et la demi-période $T/2$ :\n- $\\tau \\ll T/2$ : $u_C$ suit le créneau, $u_R$ montre des pointes (**dérivateur**) ;\n- $\\tau \\gg T/2$ : $u_C$ ondule faiblement autour de la valeur moyenne (**intégrateur**, filtre).\nEn régime établi, les niveaux bas et haut sont symétriques : $u_{\\text{haut}} + u_{\\text{bas}} = U$.\n\n[Exemple : créneau de $1\\,\\text{kHz}$ ($T/2 = 0{,}5\\,\\text{ms}$) : avec $\\tau = 10\\,\\mu\\text{s}$, $u_C$ recopie le créneau ; avec $\\tau = 10\\,\\text{ms}$, $u_C$ reste presque à la moyenne.]\n\n[À retenir : $\\tau$ petit devant $T/2$ : on voit les fronts ; $\\tau$ grand : on voit la moyenne.]",
        ar: "### الاستجابة لمربّع\nيتعلّق كل شيء بالنسبة بين $\\tau$ ونصف الدور $T/2$:\n- $\\tau \\ll T/2$: يتبع $u_C$ المربّع ويُظهر $u_R$ نبضات (**مفاضل**)؛\n- $\\tau \\gg T/2$: يتموّج $u_C$ قليلاً حول القيمة المتوسّطة (**مكامل**، مرشّح).\nفي النظام المستقرّ يكون المستويان المنخفض والعالي متناظرين: $u_{\\text{haut}} + u_{\\text{bas}} = U$.\n\n[مثال : إشارة مربّعة $1\\,\\text{kHz}$ ($T/2 = 0{,}5\\,\\text{ms}$): مع $\\tau = 10\\,\\mu\\text{s}$ ينسخ $u_C$ الإشارة؛ ومع $\\tau = 10\\,\\text{ms}$ يبقى $u_C$ قرب المتوسط.]\n\n[للتذكّر : $\\tau$ صغير أمام $T/2$: نرى الحواف؛ $\\tau$ كبير: نرى المتوسط.]",
        en: "### Square-wave response\nEverything depends on the ratio of $\\tau$ to the half-period $T/2$:\n- $\\tau \\ll T/2$: $u_C$ follows the square wave, $u_R$ shows spikes (**differentiator**);\n- $\\tau \\gg T/2$: $u_C$ ripples slightly around the average (**integrator**, filter).\nIn steady state the low and high levels are symmetric: $u_{\\text{high}} + u_{\\text{low}} = U$.\n\n[Example : $1\\,\\text{kHz}$ square wave ($T/2 = 0.5\\,\\text{ms}$): with $\\tau = 10\\,\\mu\\text{s}$, $u_C$ copies the square; with $\\tau = 10\\,\\text{ms}$, $u_C$ stays near the average.]\n\n[Key point : $\\tau$ small next to $T/2$: you see the edges; $\\tau$ large: you see the average.]",
      },
    ],
    formula: '$\\tau = R C \\quad \\cdot \\quad u_C = U\\left(1 - e^{-t/\\tau}\\right)$',
    formulaVars: [
      { symbol: '$\\tau$', meaning: { fr: 'Constante de temps', ar: 'الثابت الزمني', en: 'Time constant' }, unit: '$\\text{s}$' },
      { symbol: '$R$', meaning: { fr: 'Résistance', ar: 'المقاومة', en: 'Resistance' }, unit: '$\\Omega$' },
      { symbol: '$u_C$', meaning: { fr: 'Tension du condensateur', ar: 'جهد المكثّف', en: 'Capacitor voltage' }, unit: '$\\text{V}$' },
    ],
    examples: [
      {
        id: 'rc-charge',
        pageRef: 'Ex. 8.1',
        title: { fr: 'Charge à travers 10 kΩ', ar: 'الشحن عبر 10 kΩ', en: 'Charging Through 10 kΩ' },
        summary: {
          fr: '$10\\,\\text{k}\\Omega$, $100\\,\\mu\\text{F}$, $9\\,\\text{V}$ : $\\tau = 1\\,\\text{s}$. $u_C = 5{,}69\\,\\text{V}$ à $1\\,\\text{s}$, moitié à $0{,}69\\,\\text{s}$, chargé à $5\\,\\text{s}$.',
          ar: '$10\\,\\text{k}\\Omega$ و $100\\,\\mu\\text{F}$ و $9\\,\\text{V}$: $\\tau = 1\\,\\text{s}$. $u_C = 5.69\\,\\text{V}$ عند $1\\,\\text{s}$، النصف عند $0.69\\,\\text{s}$، مشحون عند $5\\,\\text{s}$.',
          en: '$10\\,\\text{k}\\Omega$, $100\\,\\mu\\text{F}$, $9\\,\\text{V}$: $\\tau = 1\\,\\text{s}$. $u_C = 5.69\\,\\text{V}$ at $1\\,\\text{s}$, half at $0.69\\,\\text{s}$, charged at $5\\,\\text{s}$.',
        },
        howItWorks: {
          fr: '1. $\\tau = 10^4 \\times 10^{-4} = 1\\,\\text{s}$ ; $I_0 = 9/10^4 = 900\\,\\mu\\text{A}$.\n2. $u_C(\\tau) = 9 \\times 0{,}632 = 5{,}69\\,\\text{V}$.\n3. $t_{1/2} = \\tau \\ln 2 = 693\\,\\text{ms}$ ; à $5\\tau$, $u_C = 8{,}94\\,\\text{V}$.',
          ar: '1. $\\tau = 10^4 \\times 10^{-4} = 1\\,\\text{s}$؛ $I_0 = 9/10^4 = 900\\,\\mu\\text{A}$.\n2. $u_C(\\tau) = 9 \\times 0.632 = 5.69\\,\\text{V}$.\n3. $t_{1/2} = \\tau \\ln 2 = 693\\,\\text{ms}$؛ عند $5\\tau$ يكون $u_C = 8.94\\,\\text{V}$.',
          en: '1. $\\tau = 10^4 \\times 10^{-4} = 1\\,\\text{s}$; $I_0 = 9/10^4 = 900\\,\\mu\\text{A}$.\n2. $u_C(\\tau) = 9 \\times 0.632 = 5.69\\,\\text{V}$.\n3. $t_{1/2} = \\tau \\ln 2 = 693\\,\\text{ms}$; at $5\\tau$, $u_C = 8.94\\,\\text{V}$.',
        },
        components: ['R = 10 kΩ', 'C = 100 µF', 'U = 9 V'],
      },
      {
        id: 'rc-discharge',
        pageRef: 'Ex. 8.2',
        title: { fr: 'Décharge', ar: 'التفريغ', en: 'Discharge' },
        summary: {
          fr: 'Le même condensateur chargé à $9\\,\\text{V}$ se décharge dans $10\\,\\text{k}\\Omega$ : $3{,}31\\,\\text{V}$ après $1\\,\\text{s}$, soit $36{,}8\\,\\%$.',
          ar: 'المكثّف نفسه مشحوناً إلى $9\\,\\text{V}$ يُفرَّغ في $10\\,\\text{k}\\Omega$: $3.31\\,\\text{V}$ بعد $1\\,\\text{s}$، أي $36.8\\,\\%$.',
          en: 'The same capacitor charged to $9\\,\\text{V}$ discharges into $10\\,\\text{k}\\Omega$: $3.31\\,\\text{V}$ after $1\\,\\text{s}$, i.e. $36.8\\,\\%$.',
        },
        howItWorks: {
          fr: '- $u_C(t) = 9\\, e^{-t}$ ($t$ en secondes).\n- Le courant part de $-900\\,\\mu\\text{A}$ et décroît avec la même constante de temps.\n- L’énergie dissipée dans $R$ vaut $\\tfrac12 \\times 10^{-4} \\times 81 = 4{,}05\\,\\text{mJ}$.',
          ar: '- $u_C(t) = 9\\, e^{-t}$ ($t$ بالثواني).\n- ينطلق التيار من $-900\\,\\mu\\text{A}$ ويتناقص بالثابت الزمني نفسه.\n- الطاقة المبدّدة في $R$ تساوي $\\tfrac12 \\times 10^{-4} \\times 81 = 4.05\\,\\text{mJ}$.',
          en: '- $u_C(t) = 9\\, e^{-t}$ ($t$ in seconds).\n- The current starts at $-900\\,\\mu\\text{A}$ and decays with the same time constant.\n- The energy dissipated in $R$ is $\\tfrac12 \\times 10^{-4} \\times 81 = 4.05\\,\\text{mJ}$.',
        },
        components: ['U₀ = 9 V', 'R = 10 kΩ', 'C = 100 µF'],
      },
      {
        id: 'rc-square',
        pageRef: 'Ex. 8.3',
        title: { fr: 'Réponse à un créneau 1 kHz', ar: 'الاستجابة لمربّع 1 kHz', en: 'Response to a 1 kHz Square Wave' },
        summary: {
          fr: '$1\\,\\text{k}\\Omega$, $100\\,\\text{nF}$ : $\\tau = 100\\,\\mu\\text{s}$ pour $T/2 = 500\\,\\mu\\text{s}$. $u_C$ va presque de $0{,}03$ à $4{,}97\\,\\text{V}$ : comportement **dérivateur**, pointes sur $u_R$.',
          ar: '$1\\,\\text{k}\\Omega$ و $100\\,\\text{nF}$: $\\tau = 100\\,\\mu\\text{s}$ مقابل $T/2 = 500\\,\\mu\\text{s}$. يكاد $u_C$ يذهب من $0.03$ إلى $4.97\\,\\text{V}$: سلوك **مفاضل** ونبضات على $u_R$.',
          en: '$1\\,\\text{k}\\Omega$, $100\\,\\text{nF}$: $\\tau = 100\\,\\mu\\text{s}$ against $T/2 = 500\\,\\mu\\text{s}$. $u_C$ swings almost from $0.03$ to $4.97\\,\\text{V}$: **differentiator** behaviour, spikes on $u_R$.',
        },
        howItWorks: {
          fr: '- Rapport $\\tau/(T/2) = 0{,}2$ : chaque demi-période dure $5\\tau$.\n- Niveaux établis : $u_{\\text{haut}} = U/(1 + e^{-5}) = 4{,}97\\,\\text{V}$, $u_{\\text{bas}} = 0{,}03\\,\\text{V}$.\n- Augmentez $C$ : l’ondulation diminue et $u_C$ tend vers $2{,}5\\,\\text{V}$ (intégrateur).',
          ar: '- النسبة $\\tau/(T/2) = 0.2$: كل نصف دور يدوم $5\\tau$.\n- المستويات المستقرّة: $u_{\\text{haut}} = U/(1 + e^{-5}) = 4.97\\,\\text{V}$ و $u_{\\text{bas}} = 0.03\\,\\text{V}$.\n- كبّر $C$: يقلّ التموّج ويتّجه $u_C$ نحو $2.5\\,\\text{V}$ (مكامل).',
          en: '- Ratio $\\tau/(T/2) = 0.2$: each half-period lasts $5\\tau$.\n- Settled levels: $u_{\\text{high}} = U/(1 + e^{-5}) = 4.97\\,\\text{V}$, $u_{\\text{low}} = 0.03\\,\\text{V}$.\n- Increase $C$: the ripple shrinks and $u_C$ tends to $2.5\\,\\text{V}$ (integrator).',
        },
        components: ['R = 1 kΩ', 'C = 100 nF', 'U = 5 V', 'f = 1 kHz'],
      },
    ],
    prediction: {
      question: {
        fr: 'Un RC atteint $63\\,\\%$ de sa charge en $2\\,\\text{s}$. Combien de temps faut-il pour être pratiquement chargé ($> 99\\,\\%$) ?',
        ar: 'تبلغ RC نسبة $63\\,\\%$ من شحنها في $2\\,\\text{s}$. كم يلزم لتُشحن عملياً ($> 99\\,\\%$)؟',
        en: 'An RC reaches $63\\,\\%$ of its charge in $2\\,\\text{s}$. How long until it is practically charged ($> 99\\,\\%$)?',
      },
      options: [
        { fr: '4 s', ar: '4 s', en: '4 s' },
        { fr: '10 s', ar: '10 s', en: '10 s' },
        { fr: '3,2 s', ar: '3.2 s', en: '3.2 s' },
      ],
      correctIndex: 1,
      explanation: {
        fr: '**Réponse : 10 s.** $63\\,\\%$ correspond à $\\tau = 2\\,\\text{s}$. Il faut $5\\tau = 10\\,\\text{s}$ pour $99{,}3\\,\\%$. L’exponentielle ralentit : chaque $\\tau$ ne comble que $63\\,\\%$ de **ce qui reste**.',
        ar: '**الجواب: 10 s.** $63\\,\\%$ توافق $\\tau = 2\\,\\text{s}$. نحتاج $5\\tau = 10\\,\\text{s}$ لبلوغ $99.3\\,\\%$. الأسّي يتباطأ: كل $\\tau$ تملأ $63\\,\\%$ فقط **مما تبقّى**.',
        en: '**Answer: 10 s.** $63\\,\\%$ corresponds to $\\tau = 2\\,\\text{s}$. It takes $5\\tau = 10\\,\\text{s}$ for $99.3\\,\\%$. The exponential slows down: each $\\tau$ only fills $63\\,\\%$ of **what is left**.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Avec $\\tau = 1\\,\\text{s}$ ou plus, un simple voltmètre et un chronomètre suffisent pour relever la courbe. Au-dessous, passez à l’oscilloscope avec un GBF en créneau et faites mesurer $\\tau$ par la méthode des $63\\,\\%$.',
      ar: '**نصيحة تربوية.** مع $\\tau = 1\\,\\text{s}$ أو أكثر يكفي فولطمتر بسيط وميقاتية لتسجيل المنحنى. ودون ذلك انتقل إلى الراسم مع مولّد مربّع واطلب قياس $\\tau$ بطريقة $63\\,\\%$.',
      en: '**Teaching tip.** With $\\tau = 1\\,\\text{s}$ or more, a plain voltmeter and a stopwatch are enough to record the curve. Below that, use an oscilloscope with a square-wave generator and have students measure $\\tau$ with the $63\\,\\%$ method.',
    },
  },

  // ------------------------------------------------------------------ 9
  {
    id: 9,
    slug: 'cap-real',
    pageRef: 'Ch. 9 · Condensateurs réels',
    title: {
      fr: 'Condensateurs réels : ESR, ESL, fuites…',
      ar: 'المكثّفات الحقيقية: ESR و ESL والتسرّب…',
      en: 'Real Capacitors: ESR, ESL, Leakage…',
    },
    subtitle: {
      fr: 'Un vrai condensateur contient aussi une **résistance série** (ESR), une **inductance série** (ESL) et une **résistance de fuite**. Elles limitent ses performances à haute fréquence et le font chauffer.',
      ar: 'يحتوي المكثّف الحقيقي أيضاً على **مقاومة تسلسلية** (ESR) و**محاثة تسلسلية** (ESL) و**مقاومة تسرّب**. تحدّ من أدائه في التردّدات العالية وتسخّنه.',
      en: 'A real capacitor also contains a **series resistance** (ESR), a **series inductance** (ESL) and a **leakage resistance**. They limit its high-frequency performance and make it heat up.',
    },
    analogyTitle: { fr: 'La membrane imparfaite', ar: 'الغشاء غير المثالي', en: 'The Imperfect Membrane' },
    analogyText: {
      fr: '- **ESR** : la membrane frotte un peu à chaque mouvement et chauffe.\n- **ESL** : l’eau dans les tuyaux d’accès a de l’inertie : à très haute cadence, elle ne suit plus.\n- **Fuite** : un minuscule trou dans la membrane laisse passer un filet d’eau continu.',
      ar: '- **ESR**: يحتكّ الغشاء قليلاً عند كل حركة فيسخن.\n- **ESL**: للماء في أنابيب الوصول عطالة: بإيقاع عالٍ جداً لا يتبع.\n- **التسرّب**: ثقب صغير في الغشاء يمرّر خيط ماء مستمرّاً.',
      en: '- **ESR**: the membrane rubs a little at every movement and heats up.\n- **ESL**: the water in the access pipes has inertia: at very high rates it can no longer follow.\n- **Leakage**: a tiny hole in the membrane lets a steady trickle through.',
    },
    theory: [
      {
        fr: "### Le modèle\n$$\\underline{Z} = \\text{ESR} + j\\omega\\,\\text{ESL} + \\frac{1}{jC\\omega} \\quad (\\text{avec } R_f \\text{ en parallèle sur } C)$$\n- Basse fréquence : $|Z| \\approx X_C$ (capacitif).\n- À $f_0 = 1/(2\\pi\\sqrt{\\text{ESL}\\cdot C})$ : $|Z| \\approx \\text{ESR}$, minimum.\n- Au-delà : $|Z| \\approx \\omega\\,\\text{ESL}$, le composant est **inductif**.\n\n[Exemple : $100\\,\\text{nF}$ céramique avec $\\text{ESL} = 1\\,\\text{nH}$ : $f_0 = 1/(2\\pi\\sqrt{10^{-9} \\times 10^{-7}}) \\approx 16\\,\\text{MHz}$ ; au-delà, il se comporte comme une bobine.]\n\n[À retenir : un condensateur réel n’est capacitif qu’en dessous de sa fréquence de résonance.]",
        ar: "### النموذج\n$$\\underline{Z} = \\text{ESR} + j\\omega\\,\\text{ESL} + \\frac{1}{jC\\omega} \\quad (\\text{مع } R_f \\text{ على التوازي مع } C)$$\n- في التردّد المنخفض: $|Z| \\approx X_C$ (سعوي).\n- عند $f_0 = 1/(2\\pi\\sqrt{\\text{ESL}\\cdot C})$: $|Z| \\approx \\text{ESR}$، أدنى قيمة.\n- بعده: $|Z| \\approx \\omega\\,\\text{ESL}$، المكوّن **محاثي**.\n\n[مثال : $100\\,\\text{nF}$ خزفي مع $\\text{ESL} = 1\\,\\text{nH}$: $f_0 = 1/(2\\pi\\sqrt{10^{-9} \\times 10^{-7}}) \\approx 16\\,\\text{MHz}$؛ وبعدها يتصرّف كوشيعة.]\n\n[للتذكّر : المكثّف الحقيقي سعوي فقط تحت تردّد رنينه.]",
        en: "### The model\n$$\\underline{Z} = \\text{ESR} + j\\omega\\,\\text{ESL} + \\frac{1}{jC\\omega} \\quad (\\text{with } R_f \\text{ across } C)$$\n- Low frequency: $|Z| \\approx X_C$ (capacitive).\n- At $f_0 = 1/(2\\pi\\sqrt{\\text{ESL}\\cdot C})$: $|Z| \\approx \\text{ESR}$, minimum.\n- Above: $|Z| \\approx \\omega\\,\\text{ESL}$, the part is **inductive**.\n\n[Example : $100\\,\\text{nF}$ ceramic with $\\text{ESL} = 1\\,\\text{nH}$: $f_0 = 1/(2\\pi\\sqrt{10^{-9} \\times 10^{-7}}) \\approx 16\\,\\text{MHz}$; above that it behaves like an inductor.]\n\n[Key point : a real capacitor is only capacitive below its resonant frequency.]",
      },
      {
        fr: "### ESR et échauffement\nLe courant d’ondulation dissipe $P = I_{\\text{eff}}^2 \\cdot \\text{ESR}$. Les fiches techniques donnent un **courant d’ondulation maximal**. On exprime aussi les pertes par $\\tan\\delta = \\text{ESR} \\cdot C\\omega$. La durée de vie d’un électrolytique est divisée par 2 environ tous les $10\\,°\\text{C}$.\n\n[Exemple : $1\\,\\text{A}$ d’ondulation dans $0{,}1\\,\\Omega$ d’ESR chauffe de $0{,}1\\,\\text{W}$ ; un électrolytique donné pour $2\\,000\\,\\text{h}$ à $105\\,°\\text{C}$ tient environ $16\\,000\\,\\text{h}$ à $75\\,°\\text{C}$.]\n\n[À retenir : ESR faible et température basse = longue vie.]",
        ar: "### ESR والتسخين\nيبدّد تيار التموّج $P = I_{\\text{eff}}^2 \\cdot \\text{ESR}$. تعطي أوراق البيانات **تيار تموّج أقصى**. ونعبّر أيضاً عن الضياع بـ $\\tan\\delta = \\text{ESR} \\cdot C\\omega$. ينقسم عمر الكهركيميائي على 2 تقريباً كل $10\\,°\\text{C}$.\n\n[مثال : $1\\,\\text{A}$ من التموّج في ESR قدرها $0{,}1\\,\\Omega$ يسخّن بـ $0{,}1\\,\\text{W}$؛ ومكثّف كيميائي مضمون $2\\,000\\,\\text{h}$ عند $105\\,°\\text{C}$ يدوم نحو $16\\,000\\,\\text{h}$ عند $75\\,°\\text{C}$.]\n\n[للتذكّر : ESR صغيرة وحرارة منخفضة = عمر طويل.]",
        en: "### ESR and heating\nRipple current dissipates $P = I_{\\text{rms}}^2 \\cdot \\text{ESR}$. Datasheets give a **maximum ripple current**. Losses are also expressed as $\\tan\\delta = \\text{ESR} \\cdot C\\omega$. An electrolytic’s lifetime roughly halves every $10\\,°\\text{C}$.\n\n[Example : $1\\,\\text{A}$ of ripple in $0.1\\,\\Omega$ ESR makes $0.1\\,\\text{W}$ of heat; an electrolytic rated $2{,}000\\,\\text{h}$ at $105\\,°\\text{C}$ lasts about $16{,}000\\,\\text{h}$ at $75\\,°\\text{C}$.]\n\n[Key point : low ESR and low temperature = long life.]",
      },
      {
        fr: "### Fuites\nLe diélectrique n’est pas parfait : $I_f = U / R_f$. Un condensateur isolé se décharge avec $\\tau_f = R_f C$. Ordres de grandeur : µA pour les électrolytiques, nA ou moins pour films et céramiques.\n\n[Exemple : $100\\,\\mu\\text{F}$ avec $R_f = 1\\,\\text{M}\\Omega$ : $\\tau_f = 100\\,\\text{s}$, il perd l’essentiel de sa charge en quelques minutes.]\n\n[À retenir : pour garder une charge longtemps, préférez un film ou une céramique à un électrolytique.]",
        ar: "### التسرّب\nالعازل ليس مثالياً: $I_f = U / R_f$. المكثّف المعزول يتفرّغ بـ $\\tau_f = R_f C$. الرتب: µA للكهركيميائيات و nA أو أقل للأغشية والخزفيات.\n\n[مثال : $100\\,\\mu\\text{F}$ مع $R_f = 1\\,\\text{M}\\Omega$: $\\tau_f = 100\\,\\text{s}$، فيفقد معظم شحنته في بضع دقائق.]\n\n[للتذكّر : للاحتفاظ بشحنة طويلاً، فضّل الغشائي أو الخزفي على الكيميائي.]",
        en: "### Leakage\nThe dielectric is not perfect: $I_f = U / R_f$. An isolated capacitor self-discharges with $\\tau_f = R_f C$. Orders of magnitude: µA for electrolytics, nA or less for film and ceramic.\n\n[Example : $100\\,\\mu\\text{F}$ with $R_f = 1\\,\\text{M}\\Omega$: $\\tau_f = 100\\,\\text{s}$, so it loses most of its charge in a few minutes.]\n\n[Key point : to hold a charge for long, prefer film or ceramic over electrolytic.]",
      },
      {
        fr: "### Autres défauts\n- Dérive avec la température et la tension (céramiques X7R, Y5V).\n- Absorption diélectrique : une tension réapparaît après une décharge brève.\n- Vieillissement des électrolytiques : la capacité baisse, l’ESR monte.\n\n[Note : la simulation garde une ESR constante, alors qu’elle varie avec la fréquence et la température, et ignore l’absorption diélectrique.]\n\n[Exemple : un $10\\,\\mu\\text{F}$ céramique X5R de $6{,}3\\,\\text{V}$ utilisé sous $5\\,\\text{V}$ peut perdre la moitié de sa capacité, voire plus.]\n\n[À retenir : lisez la courbe capacité-tension d’une céramique avant de compter sur sa valeur nominale.]",
        ar: "### عيوب أخرى\n- انحراف مع الحرارة والجهد (خزفيات X7R و Y5V).\n- الامتصاص العازل: يظهر جهد من جديد بعد تفريغ قصير.\n- تقادم الكهركيميائيات: تنخفض السعة وترتفع ESR.\n\n[ملاحظة: تُبقي المحاكاة ESR ثابتة، مع أنها تتغيّر مع التردّد والحرارة، وتتجاهل الامتصاص العازل.]\n\n[مثال : مكثّف خزفي $10\\,\\mu\\text{F}$ من نوع X5R لـ $6{,}3\\,\\text{V}$ يُستعمل تحت $5\\,\\text{V}$ قد يفقد نصف سعته أو أكثر.]\n\n[للتذكّر : اقرأ منحنى السعة-الجهد للمكثّف الخزفي قبل الاعتماد على قيمته الاسمية.]",
        en: "### Other defects\n- Drift with temperature and voltage (X7R, Y5V ceramics).\n- Dielectric absorption: a voltage reappears after a brief discharge.\n- Electrolytic ageing: capacitance falls, ESR rises.\n\n[Note: the simulation keeps ESR constant, although it varies with frequency and temperature, and ignores dielectric absorption.]\n\n[Example : a $10\\,\\mu\\text{F}$ X5R ceramic rated $6.3\\,\\text{V}$ used at $5\\,\\text{V}$ can lose half its capacitance or more.]\n\n[Key point : read a ceramic’s capacitance-vs-voltage curve before relying on its rated value.]",
      },
    ],
    formula: '$f_0 = \\dfrac{1}{2\\pi\\sqrt{\\text{ESL}\\cdot C}} \\quad \\cdot \\quad P = I^2 \\cdot \\text{ESR}$',
    formulaVars: [
      { symbol: '$\\text{ESR}$', meaning: { fr: 'Résistance série équivalente', ar: 'المقاومة التسلسلية المكافئة', en: 'Equivalent series resistance' }, unit: '$\\Omega$' },
      { symbol: '$\\text{ESL}$', meaning: { fr: 'Inductance série équivalente', ar: 'المحاثة التسلسلية المكافئة', en: 'Equivalent series inductance' }, unit: '$\\text{H}$' },
      { symbol: '$R_f$', meaning: { fr: 'Résistance de fuite', ar: 'مقاومة التسرّب', en: 'Leakage resistance' }, unit: '$\\Omega$' },
      { symbol: '$f_0$', meaning: { fr: 'Fréquence d’autorésonance', ar: 'تردّد الرنين الذاتي', en: 'Self-resonant frequency' }, unit: '$\\text{Hz}$' },
    ],
    examples: [
      {
        id: 'real-electro',
        pageRef: 'Ex. 9.1',
        title: { fr: 'Électrolytique 1000 µF', ar: 'كهركيميائي 1000 µF', en: '1000 µF Electrolytic' },
        summary: {
          fr: 'ESR $50\\,\\text{m}\\Omega$, ESL $20\\,\\text{nH}$ : $f_0 = 35{,}6\\,\\text{kHz}$. Avec $2\\,\\text{A}$ d’ondulation à $100\\,\\text{Hz}$, il dissipe $200\\,\\text{mW}$ ; fuite $250\\,\\mu\\text{A}$ sous $25\\,\\text{V}$.',
          ar: 'ESR $50\\,\\text{m}\\Omega$ و ESL $20\\,\\text{nH}$: $f_0 = 35.6\\,\\text{kHz}$. مع $2\\,\\text{A}$ تموّج عند $100\\,\\text{Hz}$ يبدّد $200\\,\\text{mW}$؛ تسرّب $250\\,\\mu\\text{A}$ تحت $25\\,\\text{V}$.',
          en: 'ESR $50\\,\\text{m}\\Omega$, ESL $20\\,\\text{nH}$: $f_0 = 35.6\\,\\text{kHz}$. With $2\\,\\text{A}$ of ripple at $100\\,\\text{Hz}$ it dissipates $200\\,\\text{mW}$; leakage $250\\,\\mu\\text{A}$ at $25\\,\\text{V}$.',
        },
        howItWorks: {
          fr: '1. $f_0 = 1/(2\\pi\\sqrt{20\\times10^{-9} \\times 10^{-3}}) = 35{,}6\\,\\text{kHz}$.\n2. À $100\\,\\text{Hz}$ : $|Z| \\approx X_C = 1{,}59\\,\\Omega$, $\\tan\\delta = 0{,}0314$.\n3. $P = 2^2 \\times 0{,}05 = 200\\,\\text{mW}$ ; $I_f = 25\\,\\text{V} / 100\\,\\text{k}\\Omega = 250\\,\\mu\\text{A}$, $\\tau_f = 100\\,\\text{s}$.',
          ar: '1. $f_0 = 1/(2\\pi\\sqrt{20\\times10^{-9} \\times 10^{-3}}) = 35.6\\,\\text{kHz}$.\n2. عند $100\\,\\text{Hz}$: $|Z| \\approx X_C = 1.59\\,\\Omega$ و $\\tan\\delta = 0.0314$.\n3. $P = 2^2 \\times 0.05 = 200\\,\\text{mW}$؛ $I_f = 25\\,\\text{V} / 100\\,\\text{k}\\Omega = 250\\,\\mu\\text{A}$ و $\\tau_f = 100\\,\\text{s}$.',
          en: '1. $f_0 = 1/(2\\pi\\sqrt{20\\times10^{-9} \\times 10^{-3}}) = 35.6\\,\\text{kHz}$.\n2. At $100\\,\\text{Hz}$: $|Z| \\approx X_C = 1.59\\,\\Omega$, $\\tan\\delta = 0.0314$.\n3. $P = 2^2 \\times 0.05 = 200\\,\\text{mW}$; $I_f = 25\\,\\text{V} / 100\\,\\text{k}\\Omega = 250\\,\\mu\\text{A}$, $\\tau_f = 100\\,\\text{s}$.',
        },
        components: ['C = 1000 µF', 'ESR = 50 mΩ', 'ESL = 20 nH', 'R_f = 100 kΩ'],
      },
      {
        id: 'real-mlcc',
        pageRef: 'Ex. 9.2',
        title: { fr: 'Céramique de découplage 100 nF', ar: 'خزفي فصل التغذية 100 nF', en: '100 nF Decoupling Ceramic' },
        summary: {
          fr: 'ESR $10\\,\\text{m}\\Omega$, ESL $1\\,\\text{nH}$ : $f_0 = 15{,}9\\,\\text{MHz}$. À $10\\,\\text{MHz}$, $|Z| = 96{,}8\\,\\text{m}\\Omega$ : idéal pour absorber les pointes de courant d’un circuit logique.',
          ar: 'ESR $10\\,\\text{m}\\Omega$ و ESL $1\\,\\text{nH}$: $f_0 = 15.9\\,\\text{MHz}$. عند $10\\,\\text{MHz}$ يكون $|Z| = 96.8\\,\\text{m}\\Omega$: مثالي لامتصاص نبضات تيار دارة منطقية.',
          en: 'ESR $10\\,\\text{m}\\Omega$, ESL $1\\,\\text{nH}$: $f_0 = 15.9\\,\\text{MHz}$. At $10\\,\\text{MHz}$, $|Z| = 96.8\\,\\text{m}\\Omega$: ideal for absorbing a logic chip’s current spikes.',
        },
        howItWorks: {
          fr: '- $X_C(10\\,\\text{MHz}) = 159\\,\\text{m}\\Omega$, $X_L = 62{,}8\\,\\text{m}\\Omega$ : ils se retranchent, reste $96\\,\\text{m}\\Omega$.\n- Fuite $5\\,\\text{V} / 10\\,\\text{G}\\Omega = 500\\,\\text{pA}$ : négligeable.\n- Chaque millimètre de piste ajoute ≈ $1\\,\\text{nH}$ : l’ESL réelle dépend surtout du **routage**.',
          ar: '- $X_C(10\\,\\text{MHz}) = 159\\,\\text{m}\\Omega$ و $X_L = 62.8\\,\\text{m}\\Omega$: يُطرحان ويبقى $96\\,\\text{m}\\Omega$.\n- تسرّب $5\\,\\text{V} / 10\\,\\text{G}\\Omega = 500\\,\\text{pA}$: مهمل.\n- كل ملّيمتر من المسار يضيف ≈ $1\\,\\text{nH}$: تتعلّق ESL الحقيقية أساساً **بالتوجيه**.',
          en: '- $X_C(10\\,\\text{MHz}) = 159\\,\\text{m}\\Omega$, $X_L = 62.8\\,\\text{m}\\Omega$: they subtract, leaving $96\\,\\text{m}\\Omega$.\n- Leakage $5\\,\\text{V} / 10\\,\\text{G}\\Omega = 500\\,\\text{pA}$: negligible.\n- Each millimetre of trace adds ≈ $1\\,\\text{nH}$: the real ESL depends mostly on **layout**.',
        },
        components: ['C = 100 nF', 'ESR = 10 mΩ', 'ESL = 1 nH', 'f = 10 MHz'],
      },
      {
        id: 'real-leak',
        pageRef: 'Ex. 9.3',
        title: { fr: 'Autodécharge par fuite', ar: 'التفريغ الذاتي بالتسرّب', en: 'Self-Discharge by Leakage' },
        summary: {
          fr: '$100\\,\\mu\\text{F}$ chargé à $12\\,\\text{V}$ puis isolé, $R_f = 10\\,\\text{M}\\Omega$ : fuite $1{,}2\\,\\mu\\text{A}$, $\\tau_f = 1000\\,\\text{s}$. Il perd $63\\,\\%$ de sa tension en un peu moins de 17 minutes.',
          ar: '$100\\,\\mu\\text{F}$ مشحون إلى $12\\,\\text{V}$ ثم معزول، $R_f = 10\\,\\text{M}\\Omega$: تسرّب $1.2\\,\\mu\\text{A}$ و $\\tau_f = 1000\\,\\text{s}$. يفقد $63\\,\\%$ من جهده في أقل بقليل من 17 دقيقة.',
          en: '$100\\,\\mu\\text{F}$ charged to $12\\,\\text{V}$ then isolated, $R_f = 10\\,\\text{M}\\Omega$: $1.2\\,\\mu\\text{A}$ leakage, $\\tau_f = 1000\\,\\text{s}$. It loses $63\\,\\%$ of its voltage in just under 17 minutes.',
        },
        howItWorks: {
          fr: '- $I_f = 12 / 10^7 = 1{,}2\\,\\mu\\text{A}$ au départ.\n- $u(t) = 12\\, e^{-t/1000}$ : $4{,}4\\,\\text{V}$ après $1000\\,\\text{s}$.\n- D’où les supercondensateurs « basse fuite » et les films pour les mémoires analogiques (échantillonneurs-bloqueurs).',
          ar: '- $I_f = 12 / 10^7 = 1.2\\,\\mu\\text{A}$ في البداية.\n- $u(t) = 12\\, e^{-t/1000}$: $4.4\\,\\text{V}$ بعد $1000\\,\\text{s}$.\n- ومن هنا المكثّفات الفائقة « ضعيفة التسرّب » والأغشية للذواكر التماثلية (عيّنة-احتفاظ).',
          en: '- $I_f = 12 / 10^7 = 1.2\\,\\mu\\text{A}$ initially.\n- $u(t) = 12\\, e^{-t/1000}$: $4.4\\,\\text{V}$ after $1000\\,\\text{s}$.\n- Hence “low-leakage” supercapacitors and film parts for analog memories (sample-and-hold).',
        },
        components: ['C = 100 µF', 'U₀ = 12 V', 'R_f = 10 MΩ'],
      },
    ],
    prediction: {
      question: {
        fr: 'Au-dessus de sa fréquence d’autorésonance $f_0$, un condensateur…',
        ar: 'فوق تردّد رنينه الذاتي $f_0$، المكثّف…',
        en: 'Above its self-resonant frequency $f_0$, a capacitor…',
      },
      options: [
        { fr: 'se comporte comme une inductance', ar: 'يتصرّف كمحاثة', en: 'behaves like an inductor' },
        { fr: 'devient un court-circuit parfait', ar: 'يصبح دارة قصيرة مثالية', en: 'becomes a perfect short' },
        { fr: 'se comporte comme une résistance pure', ar: 'يتصرّف كمقاومة صرفة', en: 'behaves like a pure resistor' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : comme une inductance.** Au-delà de $f_0$, $\\omega\\,\\text{ESL}$ l’emporte sur $1/(C\\omega)$ : $|Z|$ remonte avec la fréquence. On associe donc des valeurs différentes (par ex. $10\\,\\mu\\text{F}$ + $100\\,\\text{nF}$ + $1\\,\\text{nF}$) pour couvrir une large bande.',
        ar: '**الجواب: كمحاثة.** بعد $f_0$ يتغلّب $\\omega\\,\\text{ESL}$ على $1/(C\\omega)$: يرتفع $|Z|$ مع التردّد. لذا نجمع قيماً مختلفة (مثلاً $10\\,\\mu\\text{F}$ + $100\\,\\text{nF}$ + $1\\,\\text{nF}$) لتغطية نطاق واسع.',
        en: '**Answer: like an inductor.** Above $f_0$, $\\omega\\,\\text{ESL}$ outweighs $1/(C\\omega)$: $|Z|$ rises with frequency. Different values are therefore combined (e.g. $10\\,\\mu\\text{F}$ + $100\\,\\text{nF}$ + $1\\,\\text{nF}$) to cover a wide band.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** Un ESR-mètre (ou testeur de composants à bas coût) permet de comparer un électrolytique neuf et un vieux condensateur gonflé récupéré sur une alimentation : l’ESR peut être multipliée par 10.',
      ar: '**نصيحة تربوية.** يسمح مقياس ESR (أو فاحص مكوّنات زهيد) بمقارنة كهركيميائي جديد بمكثّف قديم منتفخ مأخوذ من تغذية: قد تتضاعف ESR عشر مرّات.',
      en: '**Teaching tip.** An ESR meter (or a cheap component tester) lets students compare a new electrolytic with an old bulging one salvaged from a power supply: the ESR can be ten times higher.',
    },
  },

  // ------------------------------------------------------------------ 10
  {
    id: 10,
    slug: 'cap-applications',
    pageRef: 'Ch. 10 · Applications',
    title: {
      fr: 'Applications principales',
      ar: 'التطبيقات الرئيسية',
      en: 'Main Applications',
    },
    subtitle: {
      fr: 'Lisser une tension, mesurer le temps, filtrer des fréquences, stocker une impulsion : presque chaque carte électronique contient des dizaines de condensateurs.',
      ar: 'تنعيم جهد، قياس الزمن، ترشيح التردّدات، تخزين نبضة: تحتوي كل لوحة إلكترونية تقريباً على عشرات المكثّفات.',
      en: 'Smoothing a voltage, timing, filtering frequencies, storing a pulse: almost every circuit board contains dozens of capacitors.',
    },
    analogyTitle: { fr: 'Le château d’eau', ar: 'الخزّان المرتفع', en: 'The Water Tower' },
    analogyText: {
      fr: 'Un château d’eau est rempli par une pompe qui fonctionne par à-coups. Entre deux remplissages, il continue d’alimenter les robinets : la pression baisse un peu, puis remonte au coup de pompe suivant.\n\nUn grand château d’eau (grand $C$) ou une faible consommation (petit $I$) donnent une pression presque constante.',
      ar: 'يُملأ الخزّان المرتفع بمضخّة تعمل بدفعات. وبين ملأين يواصل تغذية الصنابير: ينخفض الضغط قليلاً ثم يرتفع عند الدفعة التالية.\n\nخزّان كبير ($C$ كبيرة) أو استهلاك ضعيف ($I$ صغير) يعطيان ضغطاً شبه ثابت.',
      en: 'A water tower is filled by a pump that works in bursts. Between fills it keeps feeding the taps: the pressure drops a little, then rises again at the next stroke.\n\nA big tower (large $C$) or low consumption (small $I$) gives a nearly constant pressure.',
    },
    theory: [
      {
        fr: "### Lissage\nAprès un pont de diodes, le condensateur se charge à la crête $\\hat U - 2 \\times 0{,}7\\,\\text{V}$ puis alimente seul la charge. Ondulation crête à crête (double alternance) :\n$$\\Delta U \\approx \\frac{I}{2 f C}$$\nCette formule suppose une décharge pendant toute la demi-période : elle **surestime** un peu l’ondulation réelle.\n\n[Exemple : $I = 0{,}5\\,\\text{A}$, $f = 50\\,\\text{Hz}$, $C = 2\\,200\\,\\mu\\text{F}$ : $\\Delta U \\approx 0{,}5 / (2 \\times 50 \\times 0{,}0022) \\approx 2{,}3\\,\\text{V}$.]\n\n[À retenir : ondulation ÷2 ↔ capacité ×2.]",
        ar: "### التنعيم\nبعد جسر الدايودات يُشحن المكثّف إلى الذروة $\\hat U - 2 \\times 0.7\\,\\text{V}$ ثم يغذّي الحمل وحده. التموّج من ذروة إلى ذروة (تقويم كامل):\n$$\\Delta U \\approx \\frac{I}{2 f C}$$\nتفترض هذه الصيغة تفريغاً طوال نصف الدور: فهي **تبالغ** قليلاً في التموّج الحقيقي.\n\n[مثال : $I = 0{,}5\\,\\text{A}$ و$f = 50\\,\\text{Hz}$ و$C = 2\\,200\\,\\mu\\text{F}$: $\\Delta U \\approx 0{,}5 / (2 \\times 50 \\times 0{,}0022) \\approx 2{,}3\\,\\text{V}$.]\n\n[للتذكّر : التموّج ÷2 ↔ السعة ×2.]",
        en: "### Smoothing\nAfter a diode bridge, the capacitor charges to the peak $\\hat U - 2 \\times 0.7\\,\\text{V}$ then feeds the load alone. Peak-to-peak ripple (full-wave):\n$$\\Delta U \\approx \\frac{I}{2 f C}$$\nThis formula assumes discharge over the whole half-period: it slightly **overestimates** the real ripple.\n\n[Example : $I = 0.5\\,\\text{A}$, $f = 50\\,\\text{Hz}$, $C = 2{,}200\\,\\mu\\text{F}$: $\\Delta U \\approx 0.5 / (2 \\times 50 \\times 0.0022) \\approx 2.3\\,\\text{V}$.]\n\n[Key point : ripple ÷2 ↔ capacitance ×2.]",
      },
      {
        fr: "### Temporisation\nUn comparateur détecte quand $u_C$ franchit un seuil $k U$ : $t = -RC \\ln(1 - k)$. Le NE555 en monostable utilise $k = 2/3$ : $T = RC \\ln 3 \\approx 1{,}1\\,RC$, indépendant de la tension d’alimentation.\n\n[Exemple : $R = 100\\,\\text{k}\\Omega$, $C = 10\\,\\mu\\text{F}$ : $T = 1{,}1 \\times 1 = 1{,}1\\,\\text{s}$.]\n\n[À retenir : durée ≈ $1{,}1\\,RC$ pour un 555, quelle que soit l’alimentation.]",
        ar: "### التوقيت\nيكشف مقارن متى يتجاوز $u_C$ عتبة $k U$: $t = -RC \\ln(1 - k)$. يستعمل NE555 أحادي الاستقرار $k = 2/3$: $T = RC \\ln 3 \\approx 1.1\\,RC$، مستقلّاً عن جهد التغذية.\n\n[مثال : $R = 100\\,\\text{k}\\Omega$ و$C = 10\\,\\mu\\text{F}$: $T = 1{,}1 \\times 1 = 1{,}1\\,\\text{s}$.]\n\n[للتذكّر : المدّة ≈ $1{,}1\\,RC$ للدارة 555 مهما كانت التغذية.]",
        en: "### Timing\nA comparator detects when $u_C$ crosses a threshold $k U$: $t = -RC \\ln(1 - k)$. The NE555 monostable uses $k = 2/3$: $T = RC \\ln 3 \\approx 1.1\\,RC$, independent of the supply voltage.\n\n[Example : $R = 100\\,\\text{k}\\Omega$, $C = 10\\,\\mu\\text{F}$: $T = 1.1 \\times 1 = 1.1\\,\\text{s}$.]\n\n[Key point : duration ≈ $1.1\\,RC$ for a 555, whatever the supply.]",
      },
      {
        fr: "### Filtrage\nRC passe-bas (sortie sur $C$) : $f_c = 1/(2\\pi R C)$, puis $-20\\,\\text{dB}$ par décade. Passe-haut (sortie sur $R$) : l’inverse. En combinant des condensateurs et des bobines, on obtient des filtres plus raides.\n\n[Exemple : $R = 1{,}6\\,\\text{k}\\Omega$, $C = 100\\,\\text{nF}$ : $f_c \\approx 1\\,\\text{kHz}$ ; à $10\\,\\text{kHz}$, le signal est divisé par 10 ($-20\\,\\text{dB}$).]\n\n[À retenir : à la coupure, $-3\\,\\text{dB}$ ; une décade plus loin, $-20\\,\\text{dB}$.]",
        ar: "### الترشيح\nRC ممرّر للمنخفض (الخرج على $C$): $f_c = 1/(2\\pi R C)$ ثم $-20\\,\\text{dB}$ لكل عقد. ممرّر للعالي (الخرج على $R$): العكس. وبالجمع بين المكثّفات والوشائع نحصل على مرشّحات أشدّ انحداراً.\n\n[مثال : $R = 1{,}6\\,\\text{k}\\Omega$ و$C = 100\\,\\text{nF}$: $f_c \\approx 1\\,\\text{kHz}$؛ وعند $10\\,\\text{kHz}$ تُقسم الإشارة على 10 ($-20\\,\\text{dB}$).]\n\n[للتذكّر : عند القطع $-3\\,\\text{dB}$؛ وبعد عقد واحد $-20\\,\\text{dB}$.]",
        en: "### Filtering\nRC low-pass (output across $C$): $f_c = 1/(2\\pi R C)$, then $-20\\,\\text{dB}$ per decade. High-pass (output across $R$): the reverse. Combining capacitors and inductors gives steeper filters.\n\n[Example : $R = 1.6\\,\\text{k}\\Omega$, $C = 100\\,\\text{nF}$: $f_c \\approx 1\\,\\text{kHz}$; at $10\\,\\text{kHz}$ the signal is divided by 10 ($-20\\,\\text{dB}$).]\n\n[Key point : at cutoff, $-3\\,\\text{dB}$; one decade further, $-20\\,\\text{dB}$.]",
      },
      {
        fr: "### Et aussi\n- Découplage et réservoir local des circuits intégrés.\n- Démarrage et marche des moteurs monophasés.\n- Compensation du facteur de puissance.\n- Capteurs capacitifs (écrans tactiles, niveau, humidité).\n- Mémoire DRAM : un minuscule condensateur par bit.\n\n[Note : la simulation du lissage suppose des diodes idéales à seuil $0{,}7\\,\\text{V}$ et une charge à courant constant.]\n\n[Exemple : un écran tactile repère le doigt parce qu’il ajoute quelques picofarads au capteur sous la vitre.]\n\n[À retenir : stocker, filtrer, temporiser, détecter : partout, un condensateur.]",
        ar: "### وأيضاً\n- فصل التغذية والخزّان المحلّي للدارات المتكاملة.\n- إقلاع وتشغيل المحرّكات أحادية الطور.\n- تعويض معامل القدرة.\n- المستشعرات السعوية (الشاشات اللمسية، المستوى، الرطوبة).\n- ذاكرة DRAM: مكثّف صغير جداً لكل بت.\n\n[ملاحظة: تفترض محاكاة التنعيم دايودات مثالية بعتبة $0.7\\,\\text{V}$ وحملاً بتيار ثابت.]\n\n[مثال : تكتشف الشاشة اللمسية الإصبع لأنه يضيف بضعة بيكوفاراد إلى الحسّاس تحت الزجاج.]\n\n[للتذكّر : التخزين، الترشيح، التوقيت، الكشف: في كل مكان مكثّف.]",
        en: "### And also\n- Decoupling and local reservoir for ICs.\n- Starting and running single-phase motors.\n- Power-factor correction.\n- Capacitive sensors (touch screens, level, humidity).\n- DRAM memory: one tiny capacitor per bit.\n\n[Note: the smoothing simulation assumes ideal diodes with a $0.7\\,\\text{V}$ drop and a constant-current load.]\n\n[Example : a touchscreen finds your finger because it adds a few picofarads to the sensor under the glass.]\n\n[Key point : store, filter, time, sense: a capacitor everywhere.]",
      },
    ],
    formula: '$\\Delta U \\approx \\dfrac{I}{2 f C} \\quad \\cdot \\quad T = RC \\ln 3 \\quad \\cdot \\quad f_c = \\dfrac{1}{2\\pi R C}$',
    formulaVars: [
      { symbol: '$\\Delta U$', meaning: { fr: 'Ondulation crête à crête', ar: 'التموّج من ذروة إلى ذروة', en: 'Peak-to-peak ripple' }, unit: '$\\text{V}$' },
      { symbol: '$I$', meaning: { fr: 'Courant de charge', ar: 'تيار الحمل', en: 'Load current' }, unit: '$\\text{A}$' },
      { symbol: '$T$', meaning: { fr: 'Durée de temporisation', ar: 'مدّة التوقيت', en: 'Timing duration' }, unit: '$\\text{s}$' },
      { symbol: '$f_c$', meaning: { fr: 'Fréquence de coupure', ar: 'تردّد القطع', en: 'Cut-off frequency' }, unit: '$\\text{Hz}$' },
    ],
    examples: [
      {
        id: 'app-smoothing',
        pageRef: 'Ex. 10.1',
        title: { fr: 'Alimentation 12 V lissée', ar: 'تغذية 12 V منعّمة', en: 'Smoothed 12 V Supply' },
        summary: {
          fr: 'Transformateur $12\\,\\text{V}$, pont, $2200\\,\\mu\\text{F}$, $0{,}5\\,\\text{A}$ : crête $15{,}6\\,\\text{V}$, ondulation simulée $1{,}91\\,\\text{V}$ (formule : $2{,}27\\,\\text{V}$), moyenne $14{,}7\\,\\text{V}$.',
          ar: 'محوّل $12\\,\\text{V}$ وجسر و $2200\\,\\mu\\text{F}$ و $0.5\\,\\text{A}$: ذروة $15.6\\,\\text{V}$ وتموّج محاكى $1.91\\,\\text{V}$ (الصيغة: $2.27\\,\\text{V}$) ومتوسّط $14.7\\,\\text{V}$.',
          en: '$12\\,\\text{V}$ transformer, bridge, $2200\\,\\mu\\text{F}$, $0.5\\,\\text{A}$: $15.6\\,\\text{V}$ peak, simulated ripple $1.91\\,\\text{V}$ (formula: $2.27\\,\\text{V}$), average $14.7\\,\\text{V}$.',
        },
        howItWorks: {
          fr: '1. Crête : $12\\sqrt2 - 1{,}4 = 15{,}6\\,\\text{V}$.\n2. Estimation : $0{,}5 / (2 \\times 50 \\times 2200\\times10^{-6}) = 2{,}27\\,\\text{V}$.\n3. La simulation donne $1{,}91\\,\\text{V}$ car le condensateur se recharge avant la fin de la demi-période ; les diodes ne conduisent que $\\approx 16\\,\\%$ du temps, par **pointes** de courant.',
          ar: '1. الذروة: $12\\sqrt2 - 1.4 = 15.6\\,\\text{V}$.\n2. التقدير: $0.5 / (2 \\times 50 \\times 2200\\times10^{-6}) = 2.27\\,\\text{V}$.\n3. تعطي المحاكاة $1.91\\,\\text{V}$ لأن المكثّف يُعاد شحنه قبل نهاية نصف الدور؛ لا توصل الدايودات إلا $\\approx 16\\,\\%$ من الوقت، **بنبضات** تيار.',
          en: '1. Peak: $12\\sqrt2 - 1.4 = 15.6\\,\\text{V}$.\n2. Estimate: $0.5 / (2 \\times 50 \\times 2200\\times10^{-6}) = 2.27\\,\\text{V}$.\n3. The simulation gives $1.91\\,\\text{V}$ because the capacitor recharges before the half-period ends; the diodes conduct only $\\approx 16\\,\\%$ of the time, in current **pulses**.',
        },
        components: ['12 V~ / 50 Hz', '4 × 1N4007', 'C = 2200 µF', 'I = 0.5 A'],
      },
      {
        id: 'app-timer',
        pageRef: 'Ex. 10.2',
        title: { fr: 'Temporisation 555', ar: 'توقيت 555', en: '555 Timer' },
        summary: {
          fr: '$100\\,\\text{k}\\Omega$ et $100\\,\\mu\\text{F}$ sous $9\\,\\text{V}$ : le seuil de $6\\,\\text{V}$ est atteint après $T = 1{,}1\\,RC = 11{,}0\\,\\text{s}$.',
          ar: '$100\\,\\text{k}\\Omega$ و $100\\,\\mu\\text{F}$ تحت $9\\,\\text{V}$: تُبلغ العتبة $6\\,\\text{V}$ بعد $T = 1.1\\,RC = 11.0\\,\\text{s}$.',
          en: '$100\\,\\text{k}\\Omega$ and $100\\,\\mu\\text{F}$ at $9\\,\\text{V}$: the $6\\,\\text{V}$ threshold is reached after $T = 1.1\\,RC = 11.0\\,\\text{s}$.',
        },
        howItWorks: {
          fr: '- $\\tau = 10^5 \\times 10^{-4} = 10\\,\\text{s}$.\n- Seuil $2/3 \\times 9 = 6\\,\\text{V}$ : $t = \\tau \\ln 3 = 11{,}0\\,\\text{s}$.\n- Si la pile descend à $8\\,\\text{V}$, le seuil devient $5{,}33\\,\\text{V}$ mais $t$ ne change pas. La tolérance de $C$ (souvent ±20 %) domine l’erreur.',
          ar: '- $\\tau = 10^5 \\times 10^{-4} = 10\\,\\text{s}$.\n- العتبة $2/3 \\times 9 = 6\\,\\text{V}$: $t = \\tau \\ln 3 = 11.0\\,\\text{s}$.\n- إذا نزلت البطارية إلى $8\\,\\text{V}$ تصبح العتبة $5.33\\,\\text{V}$ لكن $t$ لا يتغيّر. يهيمن تفاوت $C$ (غالباً ±20 %) على الخطأ.',
          en: '- $\\tau = 10^5 \\times 10^{-4} = 10\\,\\text{s}$.\n- Threshold $2/3 \\times 9 = 6\\,\\text{V}$: $t = \\tau \\ln 3 = 11.0\\,\\text{s}$.\n- If the battery drops to $8\\,\\text{V}$, the threshold becomes $5.33\\,\\text{V}$ but $t$ is unchanged. $C$’s tolerance (often ±20 %) dominates the error.',
        },
        components: ['R = 100 kΩ', 'C = 100 µF', 'U = 9 V', 'NE555'],
      },
      {
        id: 'app-lowpass',
        pageRef: 'Ex. 10.3',
        title: { fr: 'Filtre passe-bas RC', ar: 'مرشّح RC ممرّر للمنخفض', en: 'RC Low-Pass Filter' },
        summary: {
          fr: '$1600\\,\\Omega$ et $100\\,\\text{nF}$ : $f_c = 995\\,\\text{Hz}$. À $10\\,\\text{kHz}$, il ne reste que $9{,}9\\,\\%$ du signal ($-20{,}1\\,\\text{dB}$), déphasé de $-84°$.',
          ar: '$1600\\,\\Omega$ و $100\\,\\text{nF}$: $f_c = 995\\,\\text{Hz}$. عند $10\\,\\text{kHz}$ لا يبقى إلا $9.9\\,\\%$ من الإشارة ($-20.1\\,\\text{dB}$) بإزاحة $-84°$.',
          en: '$1600\\,\\Omega$ and $100\\,\\text{nF}$: $f_c = 995\\,\\text{Hz}$. At $10\\,\\text{kHz}$ only $9.9\\,\\%$ of the signal remains ($-20.1\\,\\text{dB}$), shifted by $-84°$.',
        },
        howItWorks: {
          fr: '1. $f_c = 1/(2\\pi \\times 1600 \\times 10^{-7}) = 995\\,\\text{Hz}$.\n2. $|H| = 1/\\sqrt{1 + (f/f_c)^2} = 0{,}099$ à $10\\,\\text{kHz}$.\n3. $\\varphi = -\\arctan(f/f_c) = -84{,}3°$. Une décade au-dessus de $f_c$ : $-20\\,\\text{dB}$.',
          ar: '1. $f_c = 1/(2\\pi \\times 1600 \\times 10^{-7}) = 995\\,\\text{Hz}$.\n2. $|H| = 1/\\sqrt{1 + (f/f_c)^2} = 0.099$ عند $10\\,\\text{kHz}$.\n3. $\\varphi = -\\arctan(f/f_c) = -84.3°$. عقد واحد فوق $f_c$: $-20\\,\\text{dB}$.',
          en: '1. $f_c = 1/(2\\pi \\times 1600 \\times 10^{-7}) = 995\\,\\text{Hz}$.\n2. $|H| = 1/\\sqrt{1 + (f/f_c)^2} = 0.099$ at $10\\,\\text{kHz}$.\n3. $\\varphi = -\\arctan(f/f_c) = -84.3°$. One decade above $f_c$: $-20\\,\\text{dB}$.',
        },
        components: ['R = 1.6 kΩ', 'C = 100 nF', 'f = 10 kHz'],
      },
    ],
    prediction: {
      question: {
        fr: 'Dans une alimentation lissée, le courant consommé **double**. Pour garder la même ondulation, il faut…',
        ar: 'في تغذية منعّمة **يتضاعف** التيار المستهلك. للحفاظ على التموّج نفسه يجب…',
        en: 'In a smoothed supply the load current **doubles**. To keep the same ripple, you need to…',
      },
      options: [
        { fr: 'doubler C', ar: 'مضاعفة C', en: 'double C' },
        { fr: 'quadrupler C', ar: 'ضرب C في 4', en: 'quadruple C' },
        { fr: 'diviser C par 2', ar: 'قسمة C على 2', en: 'halve C' },
      ],
      correctIndex: 0,
      explanation: {
        fr: '**Réponse : doubler C.** $\\Delta U \\approx I/(2fC)$ : l’ondulation est proportionnelle à $I/C$. Attention : un plus gros condensateur augmente aussi les pointes de courant dans les diodes et le courant d’appel à la mise sous tension.',
        ar: '**الجواب: مضاعفة C.** $\\Delta U \\approx I/(2fC)$: التموّج يتناسب مع $I/C$. انتباه: المكثّف الأكبر يزيد أيضاً نبضات التيار في الدايودات وتيار الاندفاع عند التشغيل.',
        en: '**Answer: double C.** $\\Delta U \\approx I/(2fC)$: the ripple is proportional to $I/C$. Beware: a bigger capacitor also raises the diode current pulses and the switch-on inrush.',
      },
    },
    teacherNote: {
      fr: '**Conseil pédagogique.** À l’oscilloscope en couplage AC, comparez l’ondulation avec $470$, $1000$ et $2200\\,\\mu\\text{F}$ sous la même charge, puis mesurez-la et confrontez-la à $I/(2fC)$. Ne travaillez qu’au secondaire d’un transformateur, jamais sur le secteur direct.',
      ar: '**نصيحة تربوية.** بالراسم في وضع الربط AC قارن التموّج مع $470$ و $1000$ و $2200\\,\\mu\\text{F}$ تحت الحمل نفسه، ثم قِسه وقارنه بـ $I/(2fC)$. اعمل فقط على الثانوي لمحوّل، لا على الشبكة مباشرة أبداً.',
      en: '**Teaching tip.** On an AC-coupled oscilloscope, compare the ripple with $470$, $1000$ and $2200\\,\\mu\\text{F}$ under the same load, then measure it against $I/(2fC)$. Only work on a transformer’s secondary, never directly on the mains.',
    },
  },
];
