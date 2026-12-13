import { BiText, ChapterDef } from '../types';
import { createDefaultLiParams, LiSimParams } from '../utils/liionPhysics';

const t = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

/** Préréglage du banc pour chaque exemple du cas « chargeur Li-ion USB ». */
export function buildLiParams(chapterId: number, exampleId?: string): LiSimParams {
  const ex = exampleId ?? '';
  const d = (id: string, o: Partial<LiSimParams> = {}) => createDefaultLiParams({ chapterId, exampleId: id, ...o });
  switch (chapterId) {
    case 1:
      if (ex === 'li1-cv') return d(ex, { soc: 0.97 });
      if (ex === 'li1-done') return d(ex, { soc: 0.995 });
      return d('li1-cc');
    case 2:
      if (ex === 'li2-500') return d(ex, { rprog: 2400, soc: 0.2 });
      if (ex === 'li2-small') return d(ex, { cap: 500, soc: 0.2 });
      return d('li2-1a', { soc: 0.2 });
    case 3:
      if (ex === 'li3-throttle') return d(ex, { soc: 0.05, vusb: 5.5, tamb: 40, probe: 'pass' });
      if (ex === 'li3-4v5') return d(ex, { soc: 0.05, vusb: 4.5, probe: 'pass' });
      return d('li3-hot', { soc: 0.05, probe: 'pass' });
    case 4:
      if (ex === 'li4-cold') return d(ex, { tamb: -5, probe: 'cell' });
      if (ex === 'li4-hot') return d(ex, { tamb: 48, probe: 'cell' });
      return d('li4-pre', { soc: 0 });
    case 5:
      if (ex === 'li5-pathr') return d(ex, { fault: 'path-r', probe: 'cell' });
      if (ex === 'li5-cv') return d(ex, { fault: 'cv-high', soc: 0.9, probe: 'cell' });
      return d('li5-cable', { fault: 'cable', probe: 'input' });
    default:
      return d('li1-cc');
  }
}

const VARS = [
  { symbol: '$I_{CC}$', meaning: t('Courant de la phase à courant constant', 'تيار طور التيار الثابت', 'Constant-current phase current'), unit: '$\\text{A}$' },
  { symbol: '$R_{PROG}$', meaning: t('Résistance de programmation (broche PROG)', 'مقاومة البرمجة (الطرف PROG)', 'Programming resistor (PROG pin)'), unit: '$1{,}2\\,\\text{k}\\Omega$' },
  { symbol: '$V_{REG}$', meaning: t('Tension de fin de charge', 'جهد نهاية الشحن', 'End-of-charge voltage'), unit: '$4{,}20\\,\\text{V}$' },
  { symbol: '$OCV$', meaning: t('Tension à vide de la cellule', 'جهد الخلية في الفراغ', 'Cell open-circuit voltage'), unit: '$2{,}7 \\dots 4{,}2\\,\\text{V}$' },
];

export const LI_CHAPTERS: ChapterDef[] = [
  // ------------------------------------------------------------------ 1 · CC/CV
  {
    id: 1,
    slug: 'liion-ccv',
    pageRef: 'Cas 1 · Charge CC/CV',
    title: t('La charge CC/CV', 'الشحن CC/CV', 'CC/CV Charging'),
    subtitle: t(
      'Une petite carte USB qui recharge une cellule Li-ion de $2\\,000\\,\\text{mAh}$ : un chargeur linéaire de type TP4056 pousse d’abord un **courant constant**, puis tient une **tension constante** de $4{,}20\\,\\text{V}$ jusqu’à ce que le courant s’éteigne.',
      'بطاقة USB صغيرة تعيد شحن خلية Li-ion سعتها $2\\,000\\,\\text{mAh}$: يدفع شاحن خطي من نوع TP4056 أولاً **تياراً ثابتاً**، ثم يحافظ على **جهد ثابت** قدره $4.20\\,\\text{V}$ حتى يخبو التيار.',
      'A small USB board recharging a $2\\,000\\,\\text{mAh}$ Li-ion cell: a TP4056-type linear charger first pushes a **constant current**, then holds a **constant voltage** of $4.20\\,\\text{V}$ until the current dies away.'
    ),
    analogyTitle: t('Remplir une bouteille au robinet', 'ملء قارورة من الصنبور', 'Filling a Bottle at the Tap'),
    analogyText: t(
      'On remplit d’abord une bouteille **à plein débit** : c’est rapide et sans risque tant qu’elle est loin d’être pleine.\n\n- Près du goulot, on **réduit le débit** pour ne pas déborder : c’est la phase à tension constante.\n- On s’arrête quand le filet d’eau devient minuscule : c’est la fin de charge à $C/10$.\n- Forcer le débit jusqu’au bout ferait déborder : une cellule Li-ion au-delà de $4{,}2\\,\\text{V}$ s’abîme.',
      'نملأ القارورة أولاً **بكامل التدفّق**: الأمر سريع ودون خطر ما دامت بعيدة عن الامتلاء.\n\n- قرب العنق **نخفّض التدفّق** كي لا تفيض: هذا هو طور الجهد الثابت.\n- نتوقّف حين يصبح خيط الماء ضئيلاً: هذه نهاية الشحن عند $C/10$.\n- فرض التدفّق حتى النهاية يجعلها تفيض: خلية Li-ion فوق $4.2\\,\\text{V}$ تتلف.',
      'You first fill a bottle **at full flow**: fast and safe while it is far from full.\n\n- Near the neck you **slow the flow** so it does not overflow: that is the constant-voltage phase.\n- You stop when the trickle becomes tiny: that is end of charge at $C/10$.\n- Forcing full flow to the end would overflow: a Li-ion cell above $4.2\\,\\text{V}$ gets damaged.'
    ),
    theory: [
      {
        fr: "### Deux régulations, une seule à la fois\nLe chargeur contient un **MOSFET P ballast** entre l’entrée $5\\,\\text{V}$ et la broche BAT, et deux boucles qui le pilotent :\n\n- une boucle de **courant** qui tient $I_{CC}$ ;\n- une boucle de **tension** qui empêche la broche BAT de dépasser $4{,}20\\,\\text{V}$.\n\nC’est toujours la plus restrictive qui commande. Cellule vide : la tension est loin de $4{,}2\\,\\text{V}$, la boucle de courant commande (**CC**). Cellule presque pleine : la boucle de tension prend la main (**CV**) et le courant décroît tout seul.\n\n[Exemple : à $30\\,\\%$ de charge, la cellule est à $3{,}64\\,\\text{V}$ à vide ; le chargeur pousse $1\\,\\text{A}$ et la broche BAT monte à $3{,}77\\,\\text{V}$.]\n\n[À retenir : CC tant que $V_{BAT} < 4{,}2\\,\\text{V}$, puis CV jusqu’à $I < C/10$.]",
        ar: "### تنظيمان، واحد فقط في كل لحظة\nيحتوي الشاحن على **ترانزستور MOSFET من نوع P للتمرير** بين المدخل $5\\,\\text{V}$ والطرف BAT، وحلقتين تقودانه:\n\n- حلقة **تيار** تحافظ على $I_{CC}$؛\n- حلقة **جهد** تمنع الطرف BAT من تجاوز $4.20\\,\\text{V}$.\n\nتتحكّم دائماً الحلقة الأكثر تقييداً. خلية فارغة: الجهد بعيد عن $4.2\\,\\text{V}$ فتتحكّم حلقة التيار (**CC**). خلية شبه ممتلئة: تتسلّم حلقة الجهد القيادة (**CV**) فيتناقص التيار وحده.\n\n[مثال : عند $30\\,\\%$ من الشحن تكون الخلية عند $3.64\\,\\text{V}$ في الفراغ؛ يدفع الشاحن $1\\,\\text{A}$ ويصعد الطرف BAT إلى $3.77\\,\\text{V}$.]\n\n[للتذكّر : CC ما دام $V_{BAT} < 4.2\\,\\text{V}$، ثم CV حتى $I < C/10$.]",
        en: "### Two regulators, one at a time\nThe charger contains a **P-MOSFET pass element** between the $5\\,\\text{V}$ input and the BAT pin, and two loops driving it:\n\n- a **current** loop holding $I_{CC}$;\n- a **voltage** loop stopping the BAT pin from exceeding $4.20\\,\\text{V}$.\n\nThe more restrictive one is always in charge. Empty cell: the voltage is far from $4.2\\,\\text{V}$, the current loop rules (**CC**). Nearly full cell: the voltage loop takes over (**CV**) and the current falls on its own.\n\n[Example : at $30\\,\\%$ charge the cell sits at $3.64\\,\\text{V}$ open-circuit; the charger pushes $1\\,\\text{A}$ and the BAT pin rises to $3.77\\,\\text{V}$.]\n\n[Key point : CC while $V_{BAT} < 4.2\\,\\text{V}$, then CV until $I < C/10$.]",
      },
      {
        fr: "### Pourquoi le courant décroît en CV\nLa cellule se comporte comme une source $OCV$ en série avec une résistance $R_b$ (résistance interne $80\\,\\text{m}\\Omega$ + deux MOSFET de protection $2 \\times 25\\,\\text{m}\\Omega$). Broche BAT tenue à $4{,}20\\,\\text{V}$ :\n\n$I = \\dfrac{4{,}20 - OCV}{R_b}$.\n\nÀ mesure que l’$OCV$ monte, l’écart se réduit et le courant tend vers zéro. Le chargeur s’arrête à $I_{CC}/10$.\n\n[Exemple : à $97\\,\\%$, $OCV = 4{,}155\\,\\text{V}$ ; $I = 0{,}045 / 0{,}13 = 346\\,\\text{mA}$.]\n\n[À retenir : la phase CV ajoute les derniers $10\\,\\%$ environ, mais prend près d’un quart du temps total.]",
        ar: "### لماذا يتناقص التيار في CV\nتتصرّف الخلية كمنبع $OCV$ على التوالي مع مقاومة $R_b$ (مقاومة داخلية $80\\,\\text{m}\\Omega$ + ترانزستوري حماية $2 \\times 25\\,\\text{m}\\Omega$). والطرف BAT مثبّت عند $4.20\\,\\text{V}$:\n\n$I = \\dfrac{4.20 - OCV}{R_b}$.\n\nكلما صعد $OCV$ تقلّص الفرق واقترب التيار من الصفر. يتوقّف الشاحن عند $I_{CC}/10$.\n\n[مثال : عند $97\\,\\%$ يكون $OCV = 4.155\\,\\text{V}$؛ $I = 0.045 / 0.13 = 346\\,\\text{mA}$.]\n\n[للتذكّر : يضيف طور CV نحو $10\\,\\%$ الأخيرة لكنه يأخذ قرابة ربع الزمن الكلّي.]",
        en: "### Why the current falls in CV\nThe cell behaves like an $OCV$ source in series with a resistance $R_b$ ($80\\,\\text{m}\\Omega$ internal + two protection MOSFETs $2 \\times 25\\,\\text{m}\\Omega$). With the BAT pin held at $4.20\\,\\text{V}$:\n\n$I = \\dfrac{4.20 - OCV}{R_b}$.\n\nAs the $OCV$ rises the gap shrinks and the current heads to zero. The charger stops at $I_{CC}/10$.\n\n[Example : at $97\\,\\%$, $OCV = 4.155\\,\\text{V}$; $I = 0.045 / 0.13 = 346\\,\\text{mA}$.]\n\n[Key point : the CV phase adds roughly the last $10\\,\\%$ but takes nearly a quarter of the total time.]",
      },
    ],
    formula: '$I = \\min\\left(I_{CC},\\ \\dfrac{V_{REG} - OCV}{R_b}\\right) \\quad \\cdot \\quad \\text{fin : } I < \\dfrac{I_{CC}}{10}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'li1-cc',
        pageRef: 'Ex. 1.1',
        title: t('Phase CC à 30 %', 'طور CC عند 30 %', 'CC Phase at 30 %'),
        summary: t(
          '$1\\,\\text{A}$ constant, broche BAT à $3{,}77\\,\\text{V}$ ; charge complète en $1\\,\\text{h}\\,38$.',
          '$1\\,\\text{A}$ ثابت، الطرف BAT عند $3.77\\,\\text{V}$؛ يكتمل الشحن في $1\\,\\text{h}\\,38$.',
          '$1\\,\\text{A}$ constant, BAT pin at $3.77\\,\\text{V}$; full charge in $1\\,\\text{h}\\,38$.'
        ),
        howItWorks: t(
          '1. $R_{PROG} = 1{,}2\\,\\text{k}\\Omega$ fixe $I_{CC} = 1200 / 1200 = 1\\,\\text{A}$.\n2. La cellule à $3{,}64\\,\\text{V}$ à vide en reçoit $1\\,\\text{A}$ : la broche BAT monte à $3{,}64 + 1 \\times 0{,}13 = 3{,}77\\,\\text{V}$.\n3. La phase CC dure $1\\,\\text{h}\\,14$, puis la CV $24\\,\\text{min}$.\n\nSur l’oscilloscope « Courbe de charge », repérez le coude où le courant commence à baisser.',
          '1. تثبّت $R_{PROG} = 1.2\\,\\text{k}\\Omega$ التيار $I_{CC} = 1200 / 1200 = 1\\,\\text{A}$.\n2. تتلقّى الخلية التي جهدها في الفراغ $3.64\\,\\text{V}$ تياراً $1\\,\\text{A}$: يصعد الطرف BAT إلى $3.64 + 1 \\times 0.13 = 3.77\\,\\text{V}$.\n3. يدوم طور CC ‏$1\\,\\text{h}\\,14$ ثم CV ‏$24\\,\\text{min}$.\n\nعلى راسم «منحنى الشحن» حدّد المنعطف الذي يبدأ عنده التيار بالانخفاض.',
          '1. $R_{PROG} = 1.2\\,\\text{k}\\Omega$ sets $I_{CC} = 1200 / 1200 = 1\\,\\text{A}$.\n2. The cell at $3.64\\,\\text{V}$ open-circuit receives $1\\,\\text{A}$: the BAT pin rises to $3.64 + 1 \\times 0.13 = 3.77\\,\\text{V}$.\n3. The CC phase lasts $1\\,\\text{h}\\,14$, then CV $24\\,\\text{min}$.\n\nOn the “Charge curve” scope, find the knee where the current starts to drop.'
        ),
        components: ['TP4056', 'R_PROG 1,2 kΩ', 'Li-ion 2000 mAh'],
      },
      {
        id: 'li1-cv',
        pageRef: 'Ex. 1.2',
        title: t('Phase CV à 97 %', 'طور CV عند 97 %', 'CV Phase at 97 %'),
        summary: t(
          'Broche BAT bloquée à $4{,}20\\,\\text{V}$, le courant n’est plus que $346\\,\\text{mA}$.',
          'الطرف BAT مثبّت عند $4.20\\,\\text{V}$ والتيار لم يعد سوى $346\\,\\text{mA}$.',
          'BAT pin locked at $4.20\\,\\text{V}$, the current is down to $346\\,\\text{mA}$.'
        ),
        howItWorks: t(
          '- La boucle de tension commande : $V_{BAT} = 4{,}20\\,\\text{V}$ exactement.\n- La cellule à $4{,}155\\,\\text{V}$ à vide n’accepte plus que $(4{,}20 - 4{,}155)/0{,}13 = 346\\,\\text{mA}$.\n- Il reste $13\\,\\text{min}$ avant que le courant passe sous $100\\,\\text{mA}$.',
          '- تتحكّم حلقة الجهد: $V_{BAT} = 4.20\\,\\text{V}$ بالضبط.\n- لم تعد الخلية التي جهدها $4.155\\,\\text{V}$ في الفراغ تقبل إلا $(4.20 - 4.155)/0.13 = 346\\,\\text{mA}$.\n- تبقى $13\\,\\text{min}$ قبل أن ينزل التيار تحت $100\\,\\text{mA}$.',
          '- The voltage loop rules: $V_{BAT} = 4.20\\,\\text{V}$ exactly.\n- The cell at $4.155\\,\\text{V}$ open-circuit only accepts $(4.20 - 4.155)/0.13 = 346\\,\\text{mA}$.\n- $13\\,\\text{min}$ remain before the current falls below $100\\,\\text{mA}$.'
        ),
        components: ['V_REG 4,20 V', 'R_b 0,13 Ω'],
      },
      {
        id: 'li1-done',
        pageRef: 'Ex. 1.3',
        title: t('Charge terminée', 'اكتمل الشحن', 'Charge Complete'),
        summary: t(
          'Le courant est passé sous $C/10$ : le MOSFET ballast s’ouvre, la LED verte s’allume.',
          'نزل التيار تحت $C/10$: ينفتح ترانزستور التمرير ويضيء المصباح الأخضر.',
          'The current fell below $C/10$: the pass MOSFET opens, the green LED lights.'
        ),
        howItWorks: t(
          '- La cellule reste à $4{,}19\\,\\text{V}$ à vide : elle est chargée à $99\\,\\%$ environ.\n- Plus aucun courant ne traverse U1 : sa température retombe à l’ambiante.\n- La sortie CHRG (LED rouge) se libère, la sortie STDBY (LED verte) passe à la masse.',
          '- تبقى الخلية عند $4.19\\,\\text{V}$ في الفراغ: هي مشحونة بنحو $99\\,\\%$.\n- لم يعد أي تيار يعبر U1: تعود حرارته إلى المحيط.\n- يتحرّر المخرج CHRG (المصباح الأحمر) وينزل المخرج STDBY (المصباح الأخضر) إلى الأرضي.',
          '- The cell stays at $4.19\\,\\text{V}$ open-circuit: it is about $99\\,\\%$ charged.\n- No current flows through U1 any more: its temperature returns to ambient.\n- The CHRG output (red LED) is released, the STDBY output (green LED) is pulled to ground.'
        ),
        components: ['LED CHRG', 'LED STDBY'],
      },
    ],
    prediction: {
      question: t(
        'En phase CV, que fait le courant si l’on attend ?',
        'في طور CV، ماذا يفعل التيار إذا انتظرنا؟',
        'In the CV phase, what does the current do if you wait?'
      ),
      options: [
        t('Il reste égal à $I_{CC}$', 'يبقى مساوياً لـ $I_{CC}$', 'It stays at $I_{CC}$'),
        t('Il décroît, car l’écart $4{,}2\\,\\text{V} - OCV$ se réduit', 'يتناقص لأن الفرق $4.2\\,\\text{V} - OCV$ يتقلّص', 'It falls, because the $4.2\\,\\text{V} - OCV$ gap shrinks'),
        t('Il augmente pour finir plus vite', 'يزداد لينتهي أسرع', 'It rises to finish faster'),
      ],
      correctIndex: 1,
      explanation: t(
        'Avec la broche BAT tenue à $4{,}20\\,\\text{V}$, seul l’écart avec la tension à vide pousse le courant à travers $R_b$. Quand l’$OCV$ s’en approche, le courant tend vers zéro.',
        'مع تثبيت الطرف BAT عند $4.20\\,\\text{V}$ لا يدفع التيار عبر $R_b$ إلا الفرق مع جهد الفراغ. وحين يقترب $OCV$ منه يقترب التيار من الصفر.',
        'With the BAT pin held at $4.20\\,\\text{V}$, only the gap to the open-circuit voltage drives current through $R_b$. As the $OCV$ approaches it, the current heads to zero.'
      ),
    },
    teacherNote: t(
      'Faire tracer à la main $I(t)$ et $V(t)$ avant d’ouvrir l’oscilloscope : beaucoup d’élèves pensent que la tension monte linéairement jusqu’au bout.',
      'اطلب رسم $I(t)$ و$V(t)$ باليد قبل فتح الراسم: يظنّ كثير من التلاميذ أن الجهد يصعد خطياً حتى النهاية.',
      'Have students sketch $I(t)$ and $V(t)$ by hand before opening the scope: many think the voltage rises linearly to the end.'
    ),
  },
  // ------------------------------------------------------------------ 2 · R_PROG
  {
    id: 2,
    slug: 'liion-prog',
    pageRef: 'Cas 2 · Programmer le courant',
    title: t('Programmer le courant avec R_PROG', 'برمجة التيار بـ R_PROG', 'Setting the Current with R_PROG'),
    subtitle: t(
      'Une seule résistance sur la broche PROG fixe le courant de charge : $I_{CC} = 1200\\,\\text{V} / R_{PROG}$. Elle se choisit selon la **capacité de la cellule** et la puissance que la carte peut dissiper.',
      'مقاومة واحدة على الطرف PROG تحدّد تيار الشحن: $I_{CC} = 1200\\,\\text{V} / R_{PROG}$. تُختار حسب **سعة الخلية** والقدرة التي تستطيع البطاقة تبديدها.',
      'A single resistor on the PROG pin sets the charge current: $I_{CC} = 1200\\,\\text{V} / R_{PROG}$. It is chosen from the **cell capacity** and the power the board can dissipate.'
    ),
    analogyTitle: t('Le diaphragme d’une pompe', 'حجاب المضخّة', 'The Pump’s Orifice'),
    analogyText: t(
      'La pompe (le chargeur) recopie le débit qui passe dans un petit trou de réglage.\n\n- Petit trou ($R_{PROG}$ grand) : petit débit, longue charge.\n- Grand trou ($R_{PROG}$ petit) : gros débit, charge rapide, mais pompe plus chaude.\n- Le réservoir (la cellule) a sa propre limite : on ne le remplit pas plus vite que ce qu’il supporte.',
      'تنسخ المضخّة (الشاحن) التدفّق الذي يمرّ في ثقب ضبط صغير.\n\n- ثقب صغير ($R_{PROG}$ كبيرة): تدفّق صغير وشحن طويل.\n- ثقب كبير ($R_{PROG}$ صغيرة): تدفّق كبير وشحن سريع لكن المضخّة أسخن.\n- للخزّان (الخلية) حدّه الخاص: لا نملؤه أسرع مما يحتمل.',
      'The pump (the charger) copies the flow through a small setting hole.\n\n- Small hole (large $R_{PROG}$): small flow, long charge.\n- Large hole (small $R_{PROG}$): big flow, fast charge, but a hotter pump.\n- The tank (the cell) has its own limit: you don’t fill it faster than it can take.'
    ),
    theory: [
      {
        fr: "### Un miroir de courant\nLe chargeur maintient $1\\,\\text{V}$ sur la broche PROG ; le courant qui sort de PROG est une copie réduite ($1/1200$) du courant de charge. D’où :\n\n$I_{CC} = \\dfrac{1\\,\\text{V}}{R_{PROG}} \\times 1200$.\n\nLa tension de PROG sert aussi de **mesure** : $V_{PROG} = I_{BAT} \\cdot R_{PROG} / 1200$ ; un microcontrôleur peut la lire.\n\n[Exemple : $2{,}4\\,\\text{k}\\Omega$ donne $500\\,\\text{mA}$ ; $10\\,\\text{k}\\Omega$ donne $120\\,\\text{mA}$.]\n\n[À retenir : $R_{PROG}$ ne règle que la phase CC ; le seuil $4{,}20\\,\\text{V}$ est interne.]",
        ar: "### مرآة تيار\nيحافظ الشاحن على $1\\,\\text{V}$ على الطرف PROG؛ والتيار الخارج منه نسخة مصغّرة ($1/1200$) من تيار الشحن. ومنه:\n\n$I_{CC} = \\dfrac{1\\,\\text{V}}{R_{PROG}} \\times 1200$.\n\nيصلح جهد PROG أيضاً **للقياس**: $V_{PROG} = I_{BAT} \\cdot R_{PROG} / 1200$؛ ويمكن لمتحكّم دقيق قراءته.\n\n[مثال : تعطي $2.4\\,\\text{k}\\Omega$ تياراً $500\\,\\text{mA}$؛ وتعطي $10\\,\\text{k}\\Omega$ تياراً $120\\,\\text{mA}$.]\n\n[للتذكّر : لا تضبط $R_{PROG}$ إلا طور CC؛ أما العتبة $4.20\\,\\text{V}$ فداخلية.]",
        en: "### A current mirror\nThe charger holds $1\\,\\text{V}$ on the PROG pin; the current out of PROG is a scaled ($1/1200$) copy of the charge current. Hence:\n\n$I_{CC} = \\dfrac{1\\,\\text{V}}{R_{PROG}} \\times 1200$.\n\nThe PROG voltage is also a **measurement**: $V_{PROG} = I_{BAT} \\cdot R_{PROG} / 1200$; a microcontroller can read it.\n\n[Example : $2.4\\,\\text{k}\\Omega$ gives $500\\,\\text{mA}$; $10\\,\\text{k}\\Omega$ gives $120\\,\\text{mA}$.]\n\n[Key point : $R_{PROG}$ only sets the CC phase; the $4.20\\,\\text{V}$ threshold is internal.]",
      },
      {
        fr: "### Le taux C\nOn exprime le courant en multiples de la capacité : $1\\,\\text{C}$ pour une cellule de $2\\,000\\,\\text{mAh}$, c’est $2\\,\\text{A}$.\n\n- $0{,}5\\,\\text{C}$ : valeur courante, ménage la cellule.\n- $1\\,\\text{C}$ : maximum habituel des fiches techniques.\n- Au-delà : échauffement et vieillissement accélérés.\n\nDiviser le courant par deux ne double pas tout à fait le temps : seule la phase CC s’allonge, la phase CV dure à peu près autant.\n\n[Exemple : depuis $20\\,\\%$, $1\\,\\text{A}$ charge en $1\\,\\text{h}\\,50$ et $500\\,\\text{mA}$ en $3\\,\\text{h}\\,26$.]\n\n[À retenir : choisir $R_{PROG}$ pour rester sous $1\\,\\text{C}$ de la plus petite cellule prévue.]",
        ar: "### المعدّل C\nنعبّر عن التيار بمضاعفات السعة: $1\\,\\text{C}$ لخلية $2\\,000\\,\\text{mAh}$ يعني $2\\,\\text{A}$.\n\n- $0.5\\,\\text{C}$: قيمة شائعة ترفق بالخلية.\n- $1\\,\\text{C}$: الحدّ الأقصى المعتاد في أوراق البيانات.\n- ما فوقه: تسخين وتقادم متسارعان.\n\nتقسيم التيار على اثنين لا يضاعف الزمن تماماً: يطول طور CC وحده، أما طور CV فيدوم تقريباً المدّة نفسها.\n\n[مثال : من $20\\,\\%$ يشحن $1\\,\\text{A}$ في $1\\,\\text{h}\\,50$ و$500\\,\\text{mA}$ في $3\\,\\text{h}\\,26$.]\n\n[للتذكّر : اختر $R_{PROG}$ لتبقى تحت $1\\,\\text{C}$ لأصغر خلية متوقّعة.]",
        en: "### The C-rate\nCurrent is expressed in multiples of capacity: $1\\,\\text{C}$ for a $2\\,000\\,\\text{mAh}$ cell is $2\\,\\text{A}$.\n\n- $0.5\\,\\text{C}$: a common value, kind to the cell.\n- $1\\,\\text{C}$: the usual datasheet maximum.\n- Beyond: faster heating and ageing.\n\nHalving the current does not quite double the time: only the CC phase gets longer, the CV phase lasts about as long.\n\n[Example : from $20\\,\\%$, $1\\,\\text{A}$ charges in $1\\,\\text{h}\\,50$ and $500\\,\\text{mA}$ in $3\\,\\text{h}\\,26$.]\n\n[Key point : pick $R_{PROG}$ to stay below $1\\,\\text{C}$ of the smallest cell you expect.]",
      },
    ],
    formula: '$I_{CC} = \\dfrac{1200\\,\\text{V}}{R_{PROG}} \\quad \\cdot \\quad \\text{taux} = \\dfrac{I_{CC}}{Q}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'li2-1a',
        pageRef: 'Ex. 2.1',
        title: t('1,2 kΩ : 1 A, soit 0,5 C', '1.2 kΩ: ‏1 A أي 0.5 C', '1.2 kΩ: 1 A, i.e. 0.5 C'),
        summary: t(
          'Cellule de $2\\,000\\,\\text{mAh}$ à $20\\,\\%$ : $1\\,\\text{h}\\,50$, dont $1\\,\\text{h}\\,26$ en CC.',
          'خلية $2\\,000\\,\\text{mAh}$ عند $20\\,\\%$: ‏$1\\,\\text{h}\\,50$ منها $1\\,\\text{h}\\,26$ في CC.',
          '$2\\,000\\,\\text{mAh}$ cell at $20\\,\\%$: $1\\,\\text{h}\\,50$, of which $1\\,\\text{h}\\,26$ in CC.'
        ),
        howItWorks: t(
          '- $I_{CC} = 1200 / 1200 = 1\\,\\text{A} = 0{,}5\\,\\text{C}$.\n- U1 dissipe $1{,}15\\,\\text{W}$ au départ : $T_j = 94\\,°\\text{C}$.\n- Le passage en CV se fait vers $91\\,\\%$ de charge.',
          '- $I_{CC} = 1200 / 1200 = 1\\,\\text{A} = 0.5\\,\\text{C}$.\n- يبدّد U1 ‏$1.15\\,\\text{W}$ في البداية: $T_j = 94\\,°\\text{C}$.\n- يحدث الانتقال إلى CV نحو $91\\,\\%$ من الشحن.',
          '- $I_{CC} = 1200 / 1200 = 1\\,\\text{A} = 0.5\\,\\text{C}$.\n- U1 dissipates $1.15\\,\\text{W}$ at the start: $T_j = 94\\,°\\text{C}$.\n- The switch to CV happens at about $91\\,\\%$ charge.'
        ),
        components: ['R_PROG 1,2 kΩ', '0,5 C'],
      },
      {
        id: 'li2-500',
        pageRef: 'Ex. 2.2',
        title: t('2,4 kΩ : 500 mA', '2.4 kΩ: ‏500 mA', '2.4 kΩ: 500 mA'),
        summary: t(
          'Moitié moins de courant, $3\\,\\text{h}\\,26$ au lieu de $1\\,\\text{h}\\,50$, mais U1 reste à $64\\,°\\text{C}$.',
          'نصف التيار، $3\\,\\text{h}\\,26$ بدل $1\\,\\text{h}\\,50$، لكن يبقى U1 عند $64\\,°\\text{C}$.',
          'Half the current, $3\\,\\text{h}\\,26$ instead of $1\\,\\text{h}\\,50$, but U1 stays at $64\\,°\\text{C}$.'
        ),
        howItWorks: t(
          '- La dissipation tombe à $0{,}65\\,\\text{W}$ : la carte reste tiède.\n- La phase CC dure $3\\,\\text{h}\\,02$ ; la CV prend toujours $24\\,\\text{min}$ : elle commence plus tard, mais s’arrête aussi plus bas ($50\\,\\text{mA}$).\n- Bon choix pour un port USB d’ordinateur limité à $500\\,\\text{mA}$.',
          '- ينخفض التبديد إلى $0.65\\,\\text{W}$: تبقى البطاقة فاترة.\n- يدوم طور CC ‏$3\\,\\text{h}\\,02$؛ ويأخذ CV دائماً $24\\,\\text{min}$: يبدأ متأخّراً لكنه يتوقّف أيضاً عند قيمة أدنى ($50\\,\\text{mA}$).\n- اختيار جيّد لمنفذ USB في حاسوب محدود بـ $500\\,\\text{mA}$.',
          '- Dissipation falls to $0.65\\,\\text{W}$: the board stays lukewarm.\n- The CC phase lasts $3\\,\\text{h}\\,02$; CV still takes $24\\,\\text{min}$: it starts later, but also stops lower ($50\\,\\text{mA}$).\n- A good choice for a computer USB port limited to $500\\,\\text{mA}$.'
        ),
        components: ['R_PROG 2,4 kΩ', 'USB 500 mA'],
      },
      {
        id: 'li2-small',
        pageRef: 'Ex. 2.3',
        title: t('Petite cellule de 500 mAh', 'خلية صغيرة 500 mAh', 'Small 500 mAh Cell'),
        summary: t(
          'Même $R_{PROG}$ de $1{,}2\\,\\text{k}\\Omega$ : $1\\,\\text{A}$ dans $500\\,\\text{mAh}$, c’est $2\\,\\text{C}$.',
          'نفس $R_{PROG}$ ‏$1.2\\,\\text{k}\\Omega$: ‏$1\\,\\text{A}$ في $500\\,\\text{mAh}$ يعني $2\\,\\text{C}$.',
          'Same $1.2\\,\\text{k}\\Omega$ $R_{PROG}$: $1\\,\\text{A}$ into $500\\,\\text{mAh}$ is $2\\,\\text{C}$.'
        ),
        howItWorks: t(
          '- La charge ne dure que $27\\,\\text{min}$, mais à $2\\,\\text{C}$ la plupart des cellules vieillissent vite.\n- Le chargeur ne connaît pas la capacité : c’est au concepteur d’ajuster $R_{PROG}$.\n- Pour $0{,}5\\,\\text{C}$, il faudrait $250\\,\\text{mA}$, soit $R_{PROG} = 4{,}8\\,\\text{k}\\Omega$ (valeur normalisée $4{,}7\\,\\text{k}\\Omega$).',
          '- لا يدوم الشحن إلا $27\\,\\text{min}$، لكن عند $2\\,\\text{C}$ تتقادم معظم الخلايا بسرعة.\n- لا يعرف الشاحن السعة: على المصمّم ضبط $R_{PROG}$.\n- لبلوغ $0.5\\,\\text{C}$ يلزم $250\\,\\text{mA}$ أي $R_{PROG} = 4.8\\,\\text{k}\\Omega$ (القيمة المعيارية $4.7\\,\\text{k}\\Omega$).',
          '- The charge only takes $27\\,\\text{min}$, but at $2\\,\\text{C}$ most cells age quickly.\n- The charger does not know the capacity: it is up to the designer to set $R_{PROG}$.\n- For $0.5\\,\\text{C}$ you need $250\\,\\text{mA}$, i.e. $R_{PROG} = 4.8\\,\\text{k}\\Omega$ (standard value $4.7\\,\\text{k}\\Omega$).'
        ),
        components: ['500 mAh', '2 C'],
      },
    ],
    prediction: {
      question: t(
        'On remplace $R_{PROG} = 1{,}2\\,\\text{k}\\Omega$ par $2{,}4\\,\\text{k}\\Omega$. Le temps de charge…',
        'نستبدل $R_{PROG} = 1.2\\,\\text{k}\\Omega$ بـ $2.4\\,\\text{k}\\Omega$. زمن الشحن…',
        'We replace $R_{PROG} = 1.2\\,\\text{k}\\Omega$ with $2.4\\,\\text{k}\\Omega$. The charge time…'
      ),
      options: [
        t('reste le même', 'يبقى نفسه', 'stays the same'),
        t('double à peu près, un peu moins', 'يتضاعف تقريباً، أقل قليلاً', 'roughly doubles, slightly less'),
        t('est divisé par deux', 'يُقسَم على اثنين', 'is halved'),
      ],
      correctIndex: 1,
      explanation: t(
        'Le courant CC est divisé par deux, donc la phase CC dure deux fois plus. La phase CV, elle, dure à peu près autant ($24\\,\\text{min}$) : au total $3\\,\\text{h}\\,26$ contre $1\\,\\text{h}\\,50$ depuis $20\\,\\%$.',
        'يُقسَم تيار CC على اثنين فيدوم طور CC ضعف المدّة. أما طور CV فيدوم تقريباً المدّة نفسها ($24\\,\\text{min}$): المجموع $3\\,\\text{h}\\,26$ مقابل $1\\,\\text{h}\\,50$ انطلاقاً من $20\\,\\%$.',
        'The CC current is halved, so the CC phase lasts twice as long. The CV phase lasts about the same ($24\\,\\text{min}$): $3\\,\\text{h}\\,26$ in total versus $1\\,\\text{h}\\,50$ from $20\\,\\%$.'
      ),
    },
    teacherNote: t(
      'Faire calculer $R_{PROG}$ pour trois cellules courantes (500, 1 000, 2 500 mAh) à $0{,}5\\,\\text{C}$, puis choisir les valeurs normalisées E12.',
      'اطلب حساب $R_{PROG}$ لثلاث خلايا شائعة (500 و1 000 و2 500 mAh) عند $0.5\\,\\text{C}$، ثم اختيار القيم المعيارية E12.',
      'Have students compute $R_{PROG}$ for three common cells (500, 1 000, 2 500 mAh) at $0.5\\,\\text{C}$, then pick E12 standard values.'
    ),
  },
  // ------------------------------------------------------------------ 3 · Thermique
  {
    id: 3,
    slug: 'liion-thermal',
    pageRef: 'Cas 3 · La chaleur du ballast',
    title: t('La chaleur du transistor ballast', 'حرارة ترانزستور التمرير', 'The Pass Transistor’s Heat'),
    subtitle: t(
      'Un chargeur linéaire jette en chaleur toute la tension qu’il ne transmet pas : $P = (V_{IN} - V_{BAT}) \\cdot I$. Cellule vide, c’est plus d’un watt dans un boîtier SOP-8. La **régulation thermique** réduit alors le courant.',
      'يرمي الشاحن الخطي حرارةً كلَّ الجهد الذي لا ينقله: $P = (V_{IN} - V_{BAT}) \\cdot I$. حين تكون الخلية فارغة يتجاوز ذلك واطاً في علبة SOP-8. فيخفّض **التنظيم الحراري** التيار.',
      'A linear charger throws away as heat all the voltage it does not pass on: $P = (V_{IN} - V_{BAT}) \\cdot I$. With an empty cell that is over a watt in an SOP-8 package. **Thermal regulation** then cuts the current.'
    ),
    analogyTitle: t('Le frein d’un camion en descente', 'مكبح شاحنة في منحدر', 'A Truck’s Brakes Downhill'),
    analogyText: t(
      'Pour descendre à vitesse constante, le camion transforme en chaleur toute l’énergie de la pente.\n\n- Plus la pente ($V_{IN} - V_{BAT}$) est forte, plus les freins chauffent.\n- Plus le camion est lourd (le courant), plus ils chauffent aussi.\n- Quand les freins deviennent trop chauds, le chauffeur ralentit : c’est la régulation thermique.',
      'لتنزل الشاحنة بسرعة ثابتة تحوّل حرارةً كل طاقة المنحدر.\n\n- كلما اشتدّ المنحدر ($V_{IN} - V_{BAT}$) سخنت المكابح أكثر.\n- وكلما ثقلت الشاحنة (التيار) سخنت أكثر أيضاً.\n- حين تسخن المكابح كثيراً يبطئ السائق: هذا هو التنظيم الحراري.',
      'To go downhill at constant speed, the truck turns all the slope’s energy into heat.\n\n- The steeper the slope ($V_{IN} - V_{BAT}$), the hotter the brakes.\n- The heavier the truck (the current), the hotter too.\n- When the brakes get too hot, the driver slows down: that is thermal regulation.'
    ),
    theory: [
      {
        fr: "### Où va l’énergie\nLe MOSFET ballast fonctionne en **régime linéaire** : il fait chuter la différence entre $V_{IN}$ et $V_{BAT}$.\n\n$P_{U1} = (V_{IN} - V_{BAT}) \\cdot I_{BAT}$ et $T_j = T_a + P_{U1} \\cdot R_{th(j\\text{-}a)}$.\n\nLe rendement vaut à peu près $V_{cell}/V_{USB}$ : de $68\\,\\%$ cellule vide à $84\\,\\%$ cellule pleine.\n\n[Exemple : à $5\\,\\%$ de charge et $1\\,\\text{A}$, U1 dissipe $(4{,}85 - 3{,}43) \\times 1 = 1{,}42\\,\\text{W}$ ; avec $60\\,°\\text{C/W}$, $T_j = 110\\,°\\text{C}$.]\n\n[À retenir : un chargeur linéaire chauffe surtout en début de charge.]",
        ar: "### إلى أين تذهب الطاقة\nيعمل ترانزستور التمرير في **النظام الخطي**: يُسقط الفرق بين $V_{IN}$ و$V_{BAT}$.\n\n$P_{U1} = (V_{IN} - V_{BAT}) \\cdot I_{BAT}$ و$T_j = T_a + P_{U1} \\cdot R_{th(j\\text{-}a)}$.\n\nيساوي المردود تقريباً $V_{cell}/V_{USB}$: من $68\\,\\%$ والخلية فارغة إلى $84\\,\\%$ والخلية ممتلئة.\n\n[مثال : عند $5\\,\\%$ من الشحن و$1\\,\\text{A}$ يبدّد U1 ‏$(4.85 - 3.43) \\times 1 = 1.42\\,\\text{W}$؛ ومع $60\\,°\\text{C/W}$ تكون $T_j = 110\\,°\\text{C}$.]\n\n[للتذكّر : يسخن الشاحن الخطي خاصةً في بداية الشحن.]",
        en: "### Where the energy goes\nThe pass MOSFET works in the **linear region**: it drops the difference between $V_{IN}$ and $V_{BAT}$.\n\n$P_{U1} = (V_{IN} - V_{BAT}) \\cdot I_{BAT}$ and $T_j = T_a + P_{U1} \\cdot R_{th(j\\text{-}a)}$.\n\nEfficiency is roughly $V_{cell}/V_{USB}$: from $68\\,\\%$ with an empty cell to $84\\,\\%$ with a full one.\n\n[Example : at $5\\,\\%$ charge and $1\\,\\text{A}$, U1 dissipates $(4.85 - 3.43) \\times 1 = 1.42\\,\\text{W}$; at $60\\,°\\text{C/W}$, $T_j = 110\\,°\\text{C}$.]\n\n[Key point : a linear charger runs hottest at the start of charge.]",
      },
      {
        fr: "### La régulation thermique\nUn capteur sur la puce compare $T_j$ à $120\\,°\\text{C}$. Au-delà, le courant est réduit pour que la puissance ne dépasse pas :\n\n$P_{max} = \\dfrac{120 - T_a}{R_{th(j\\text{-}a)}}$.\n\nLa charge continue, simplement plus lentement : pas de coupure, pas de danger. Le cuivre autour de la semelle du boîtier fait baisser $R_{th}$ et donc le besoin de réduire.\n\n[Exemple : à $40\\,°\\text{C}$ ambiants, $P_{max} = 80/60 = 1{,}33\\,\\text{W}$.]\n\n[À retenir : la régulation thermique allonge la charge mais protège la puce.]",
        ar: "### التنظيم الحراري\nيقارن مستشعر على الشريحة $T_j$ بـ $120\\,°\\text{C}$. وفوقها يُخفَّض التيار كي لا تتجاوز القدرة:\n\n$P_{max} = \\dfrac{120 - T_a}{R_{th(j\\text{-}a)}}$.\n\nيستمرّ الشحن ببطء فقط: لا قطع ولا خطر. ويخفّض النحاس حول قاعدة العلبة $R_{th}$ فتقلّ الحاجة إلى التخفيض.\n\n[مثال : عند $40\\,°\\text{C}$ محيطاً يكون $P_{max} = 80/60 = 1.33\\,\\text{W}$.]\n\n[للتذكّر : يطيل التنظيم الحراري الشحن لكنه يحمي الشريحة.]",
        en: "### Thermal regulation\nAn on-chip sensor compares $T_j$ with $120\\,°\\text{C}$. Above it, the current is cut so that the power does not exceed:\n\n$P_{max} = \\dfrac{120 - T_a}{R_{th(j\\text{-}a)}}$.\n\nCharging continues, just more slowly: no cut-off, no danger. Copper around the package’s exposed pad lowers $R_{th}$ and so the need to throttle.\n\n[Example : at $40\\,°\\text{C}$ ambient, $P_{max} = 80/60 = 1.33\\,\\text{W}$.]\n\n[Key point : thermal regulation lengthens the charge but protects the chip.]",
      },
    ],
    formula: '$P_{U1} = (V_{IN} - V_{BAT})\\,I \\quad \\cdot \\quad T_j = T_a + P_{U1} R_{th} \\le 120\\,°\\text{C}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'li3-hot',
        pageRef: 'Ex. 3.1',
        title: t('Cellule vide à 1 A', 'خلية فارغة عند 1 A', 'Empty Cell at 1 A'),
        summary: t(
          '$1{,}42\\,\\text{W}$ dans U1, $T_j = 110\\,°\\text{C}$ : juste sous le seuil de régulation.',
          '$1.42\\,\\text{W}$ في U1 و$T_j = 110\\,°\\text{C}$: تحت عتبة التنظيم مباشرة.',
          '$1.42\\,\\text{W}$ in U1, $T_j = 110\\,°\\text{C}$: just under the regulation threshold.'
        ),
        howItWorks: t(
          '- Cellule à $3{,}30\\,\\text{V}$ à vide, broche BAT à $3{,}43\\,\\text{V}$, VCC à $4{,}85\\,\\text{V}$.\n- U1 doit faire chuter $1{,}42\\,\\text{V}$ sous $1\\,\\text{A}$.\n- Sur la sonde « Ballast U1 », la puissance diminue à mesure que la cellule se charge.',
          '- الخلية عند $3.30\\,\\text{V}$ في الفراغ، والطرف BAT عند $3.43\\,\\text{V}$، وVCC عند $4.85\\,\\text{V}$.\n- على U1 أن يُسقط $1.42\\,\\text{V}$ تحت $1\\,\\text{A}$.\n- على مسبار «ترانزستور التمرير U1» تتناقص القدرة كلما شُحنت الخلية.',
          '- Cell at $3.30\\,\\text{V}$ open-circuit, BAT pin at $3.43\\,\\text{V}$, VCC at $4.85\\,\\text{V}$.\n- U1 must drop $1.42\\,\\text{V}$ at $1\\,\\text{A}$.\n- On the “U1 pass” probe, the power falls as the cell charges.'
        ),
        components: ['P = 1,42 W', 'R_th 60 °C/W'],
      },
      {
        id: 'li3-throttle',
        pageRef: 'Ex. 3.2',
        title: t('Chargeur 5,5 V à 40 °C', 'شاحن 5.5 V عند 40 °C', '5.5 V Adapter at 40 °C'),
        summary: t(
          'Le courant tombe à $662\\,\\text{mA}$ pour tenir $T_j = 120\\,°\\text{C}$ ; la charge prend $2\\,\\text{h}\\,24$.',
          'ينزل التيار إلى $662\\,\\text{mA}$ لتبقى $T_j = 120\\,°\\text{C}$؛ ويأخذ الشحن $2\\,\\text{h}\\,24$.',
          'The current drops to $662\\,\\text{mA}$ to hold $T_j = 120\\,°\\text{C}$; the charge takes $2\\,\\text{h}\\,24$.'
        ),
        howItWorks: t(
          '1. Un adaptateur un peu haut ($5{,}5\\,\\text{V}$) dans une pièce chaude ($40\\,°\\text{C}$) : double peine.\n2. $P_{max} = (120 - 40)/60 = 1{,}33\\,\\text{W}$ ; le courant se règle pour que $P_{U1}$ ne la dépasse pas.\n3. La régulation thermique reste active pendant $1\\,\\text{h}\\,37$, jusqu’à ce que $V_{BAT}$ ait assez monté.',
          '1. محوّل مرتفع قليلاً ($5.5\\,\\text{V}$) في غرفة حارّة ($40\\,°\\text{C}$): عقوبة مضاعفة.\n2. $P_{max} = (120 - 40)/60 = 1.33\\,\\text{W}$؛ ويضبط التيار نفسه كي لا تتجاوزها $P_{U1}$.\n3. يبقى التنظيم الحراري نشطاً $1\\,\\text{h}\\,37$ حتى يرتفع $V_{BAT}$ بما يكفي.',
          '1. A slightly high adapter ($5.5\\,\\text{V}$) in a hot room ($40\\,°\\text{C}$): a double penalty.\n2. $P_{max} = (120 - 40)/60 = 1.33\\,\\text{W}$; the current settles so that $P_{U1}$ does not exceed it.\n3. Thermal regulation stays active for $1\\,\\text{h}\\,37$, until $V_{BAT}$ has risen enough.'
        ),
        components: ['T_a 40 °C', 'V_USB 5,5 V'],
      },
      {
        id: 'li3-4v5',
        pageRef: 'Ex. 3.3',
        title: t('Entrée à 4,5 V', 'مدخل عند 4.5 V', '4.5 V Input'),
        summary: t(
          'Moins de marge à chuter : $0{,}92\\,\\text{W}$ seulement, $T_j = 80\\,°\\text{C}$, rendement $85\\,\\%$ sur la charge.',
          'هامش أقلّ للإسقاط: $0.92\\,\\text{W}$ فقط و$T_j = 80\\,°\\text{C}$ ومردود $85\\,\\%$ على الشحن.',
          'Less headroom to drop: only $0.92\\,\\text{W}$, $T_j = 80\\,°\\text{C}$, $85\\,\\%$ efficiency over the charge.'
        ),
        howItWorks: t(
          '- Un chargeur linéaire préfère une entrée **juste suffisante** : tout surplus de tension devient chaleur.\n- Contrepartie : dès $70\\,\\%$ de charge, la marge ne suffit plus. U1 passe en chute de tension et le courant baisse ($714\\,\\text{mA}$ à $90\\,\\%$) : $2\\,\\text{h}\\,13$ au lieu de $2\\,\\text{h}\\,08$.\n- Le rendement moyen passe de $77\\,\\%$ (à $5\\,\\text{V}$) à $85\\,\\%$.',
          '- يفضّل الشاحن الخطي مدخلاً **كافياً بالكاد**: كل فائض في الجهد يصير حرارة.\n- في المقابل: ابتداءً من $70\\,\\%$ من الشحن لا يعود الهامش كافياً. يدخل U1 هبوط الجهد وينخفض التيار ($714\\,\\text{mA}$ عند $90\\,\\%$): ‏$2\\,\\text{h}\\,13$ بدل $2\\,\\text{h}\\,08$.\n- يرتفع المردود المتوسّط من $77\\,\\%$ (عند $5\\,\\text{V}$) إلى $85\\,\\%$.',
          '- A linear charger likes an input that is **just enough**: any extra voltage becomes heat.\n- The trade-off: from $70\\,\\%$ charge the headroom runs out. U1 enters dropout and the current falls ($714\\,\\text{mA}$ at $90\\,\\%$): $2\\,\\text{h}\\,13$ instead of $2\\,\\text{h}\\,08$.\n- Average efficiency rises from $77\\,\\%$ (at $5\\,\\text{V}$) to $85\\,\\%$.'
        ),
        components: ['V_USB 4,5 V', 'η 85 %'],
      },
    ],
    prediction: {
      question: t(
        'À quel moment de la charge U1 chauffe-t-il le plus ?',
        'في أيّ لحظة من الشحن يسخن U1 أكثر؟',
        'At which point of the charge does U1 run hottest?'
      ),
      options: [
        t('Au début de la phase CC, cellule vide', 'في بداية طور CC، والخلية فارغة', 'At the start of the CC phase, empty cell'),
        t('À la fin de la phase CV', 'في نهاية طور CV', 'At the end of the CV phase'),
        t('Toujours pareil', 'دائماً بالقدر نفسه', 'Always the same'),
      ],
      correctIndex: 0,
      explanation: t(
        'En CC le courant est maximal et $V_{BAT}$ minimal : l’écart $V_{IN} - V_{BAT}$ et le courant sont tous deux au plus haut. En CV le courant s’effondre et la chaleur avec lui.',
        'في CC يكون التيار أقصى و$V_{BAT}$ أدنى: الفرق $V_{IN} - V_{BAT}$ والتيار كلاهما في القمّة. وفي CV ينهار التيار ومعه الحرارة.',
        'In CC the current is highest and $V_{BAT}$ lowest: the $V_{IN} - V_{BAT}$ gap and the current are both at their peak. In CV the current collapses, and the heat with it.'
      ),
    },
    teacherNote: t(
      'Comparer avec un chargeur à découpage : à $1\\,\\text{A}$ sous $5\\,\\text{V}$, un rendement de $90\\,\\%$ ne laisserait que $0{,}4\\,\\text{W}$ de pertes. Discuter du coût et de l’encombrement.',
      'قارن بشاحن بالتقطيع: عند $1\\,\\text{A}$ تحت $5\\,\\text{V}$ لا يترك مردود $90\\,\\%$ إلا $0.4\\,\\text{W}$ من الضياع. ناقش الكلفة والحجم.',
      'Compare with a switching charger: at $1\\,\\text{A}$ from $5\\,\\text{V}$, $90\\,\\%$ efficiency would leave only $0.4\\,\\text{W}$ of losses. Discuss cost and board space.'
    ),
  },
  // ------------------------------------------------------------------ 4 · Précharge et température
  {
    id: 4,
    slug: 'liion-safety',
    pageRef: 'Cas 4 · Précharge et température',
    title: t('Précharge et fenêtre de température', 'الشحن التمهيدي ونافذة الحرارة', 'Pre-charge and Temperature Window'),
    subtitle: t(
      'Une cellule très déchargée se ranime doucement, à $C/10$, jusqu’à $2{,}9\\,\\text{V}$. Et une thermistance contre la cellule **interdit** la charge sous $0\\,°\\text{C}$ et au-dessus de $45\\,°\\text{C}$.',
      'تُنعَش الخلية المفرَّغة جداً برفق، عند $C/10$، حتى $2.9\\,\\text{V}$. وتمنع مقاومةٌ حرارية ملاصقة للخلية الشحنَ تحت $0\\,°\\text{C}$ وفوق $45\\,°\\text{C}$.',
      'A deeply discharged cell is revived gently, at $C/10$, up to $2.9\\,\\text{V}$. And a thermistor against the cell **forbids** charging below $0\\,°\\text{C}$ and above $45\\,°\\text{C}$.'
    ),
    analogyTitle: t('Réveiller un randonneur épuisé', 'إيقاظ متنزّه منهك', 'Reviving an Exhausted Hiker'),
    analogyText: t(
      'On ne fait pas avaler un repas complet à quelqu’un d’épuisé : on commence par quelques gorgées.\n\n- La précharge, ce sont ces gorgées : $C/10$ tant que la cellule est sous $2{,}9\\,\\text{V}$.\n- Par grand froid, on attend qu’il se réchauffe avant de le faire manger : charger sous $0\\,°\\text{C}$ abîme la cellule.\n- En pleine canicule non plus : la chaleur use la cellule plus vite.',
      'لا نُطعم شخصاً منهكاً وجبة كاملة: نبدأ ببضع رشفات.\n\n- الشحن التمهيدي هو هذه الرشفات: $C/10$ ما دامت الخلية تحت $2.9\\,\\text{V}$.\n- في البرد الشديد ننتظر أن يدفأ قبل إطعامه: الشحن تحت $0\\,°\\text{C}$ يتلف الخلية.\n- ولا في الحرّ الشديد: الحرارة تُبلي الخلية أسرع.',
      'You don’t make an exhausted person swallow a full meal: you start with a few sips.\n\n- Pre-charge is those sips: $C/10$ while the cell is below $2.9\\,\\text{V}$.\n- In bitter cold you wait for them to warm up before feeding them: charging below $0\\,°\\text{C}$ damages the cell.\n- Not in a heatwave either: heat wears the cell out faster.'
    ),
    theory: [
      {
        fr: "### La précharge\nSous $2{,}9\\,\\text{V}$, la cellule a peut-être été trop déchargée : sa chimie est fragile, voire endommagée. Le chargeur limite le courant à $I_{CC}/10$.\n\n- Si la tension remonte normalement, il passe en CC.\n- Juste après, U1 chauffe fort : la cellule est basse et le courant saute à $1\\,\\text{A}$.\n\n[Exemple : depuis $2{,}7\\,\\text{V}$, la précharge à $100\\,\\text{mA}$ dure $16\\,\\text{min}$ ; puis la régulation thermique agit $3\\,\\text{min}$ au début du CC.]\n\n[À retenir : la précharge évite d’envoyer le plein courant dans une cellule peut-être défectueuse.]",
        ar: "### الشحن التمهيدي\nتحت $2.9\\,\\text{V}$ ربما فُرّغت الخلية أكثر من اللازم: كيمياؤها هشّة بل قد تكون متضرّرة. يحدّ الشاحن التيار عند $I_{CC}/10$.\n\n- إذا ارتفع الجهد طبيعياً ينتقل إلى CC.\n- مباشرة بعدها يسخن U1 كثيراً: الخلية منخفضة والتيار يقفز إلى $1\\,\\text{A}$.\n\n[مثال : انطلاقاً من $2.7\\,\\text{V}$ يدوم الشحن التمهيدي عند $100\\,\\text{mA}$ ‏$16\\,\\text{min}$؛ ثم يعمل التنظيم الحراري $3\\,\\text{min}$ في بداية CC.]\n\n[للتذكّر : يتجنّب الشحن التمهيدي إرسال التيار الكامل إلى خلية قد تكون معيبة.]",
        en: "### Pre-charge\nBelow $2.9\\,\\text{V}$ the cell may have been over-discharged: its chemistry is fragile, possibly damaged. The charger limits the current to $I_{CC}/10$.\n\n- If the voltage recovers normally, it moves to CC.\n- Right after, U1 runs hot: the cell is low and the current jumps to $1\\,\\text{A}$.\n\n[Example : from $2.7\\,\\text{V}$, pre-charge at $100\\,\\text{mA}$ lasts $16\\,\\text{min}$; then thermal regulation acts for $3\\,\\text{min}$ at the start of CC.]\n\n[Key point : pre-charge avoids pushing full current into a possibly faulty cell.]",
      },
      {
        fr: "### La fenêtre de température\nUne thermistance CTN collée à la cellule forme un pont diviseur sur la broche TEMP. Hors de la fenêtre, la charge est **suspendue** (pas arrêtée) :\n\n- **sous $0\\,°\\text{C}$** : les ions lithium se déposent en lithium métallique sur l’anode (« plating »), irréversible et dangereux ;\n- **au-dessus de $45\\,°\\text{C}$** : l’électrolyte se dégrade plus vite.\n\nLa résistance interne augmente aussi au froid : $+3\\,\\%$ par degré sous $25\\,°\\text{C}$ dans ce modèle.\n\n[À retenir : une cellule Li-ion peut se **décharger** au froid, mais ne doit pas s’y **charger**.]",
        ar: "### نافذة الحرارة\nتشكّل مقاومة حرارية NTC ملاصقة للخلية مقسّم جهد على الطرف TEMP. وخارج النافذة يُعلَّق الشحن (دون أن يتوقّف نهائياً):\n\n- **تحت $0\\,°\\text{C}$**: تترسّب أيونات الليثيوم ليثيوماً معدنياً على المصعد («plating»)، وهو أمر لا رجعة فيه وخطِر؛\n- **فوق $45\\,°\\text{C}$**: يتحلّل الإلكتروليت أسرع.\n\nتزداد المقاومة الداخلية أيضاً في البرد: $+3\\,\\%$ لكل درجة تحت $25\\,°\\text{C}$ في هذا النموذج.\n\n[للتذكّر : يمكن لخلية Li-ion أن **تُفرَّغ** في البرد لكن لا يجب أن **تُشحَن** فيه.]",
        en: "### The temperature window\nAn NTC thermistor stuck to the cell forms a divider on the TEMP pin. Outside the window, charging is **suspended** (not ended):\n\n- **below $0\\,°\\text{C}$**: lithium ions plate out as metallic lithium on the anode, irreversible and dangerous;\n- **above $45\\,°\\text{C}$**: the electrolyte degrades faster.\n\nInternal resistance also rises in the cold: $+3\\,\\%$ per degree below $25\\,°\\text{C}$ in this model.\n\n[Key point : a Li-ion cell may **discharge** in the cold, but must not **charge** there.]",
      },
    ],
    formula: '$I = \\dfrac{I_{CC}}{10} \\text{ si } OCV < 2{,}9\\,\\text{V} \\quad \\cdot \\quad I = 0 \\text{ si } T \\notin [0\\,;\\,45]\\,°\\text{C}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'li4-pre',
        pageRef: 'Ex. 4.1',
        title: t('Cellule à 2,7 V', 'خلية عند 2.7 V', 'Cell at 2.7 V'),
        summary: t(
          '$100\\,\\text{mA}$ pendant $16\\,\\text{min}$, puis $1\\,\\text{A}$ ; charge complète en $2\\,\\text{h}\\,28$.',
          '$100\\,\\text{mA}$ لمدّة $16\\,\\text{min}$ ثم $1\\,\\text{A}$؛ يكتمل الشحن في $2\\,\\text{h}\\,28$.',
          '$100\\,\\text{mA}$ for $16\\,\\text{min}$, then $1\\,\\text{A}$; full charge in $2\\,\\text{h}\\,28$.'
        ),
        howItWorks: t(
          '1. Broche BAT à $2{,}71\\,\\text{V}$ : sous le seuil de $2{,}9\\,\\text{V}$, précharge à $I_{CC}/10$.\n2. À $2{,}9\\,\\text{V}$, saut à $1\\,\\text{A}$ : U1 atteint $120\\,°\\text{C}$ et se régule quelques minutes.\n3. Sur la courbe, repérez la marche du courant au bout de $16\\,\\text{min}$.',
          '1. الطرف BAT عند $2.71\\,\\text{V}$: تحت العتبة $2.9\\,\\text{V}$، شحن تمهيدي عند $I_{CC}/10$.\n2. عند $2.9\\,\\text{V}$ قفزة إلى $1\\,\\text{A}$: يبلغ U1 ‏$120\\,°\\text{C}$ وينظّم نفسه بضع دقائق.\n3. على المنحنى حدّد درجة التيار بعد $16\\,\\text{min}$.',
          '1. BAT pin at $2.71\\,\\text{V}$: below the $2.9\\,\\text{V}$ threshold, pre-charge at $I_{CC}/10$.\n2. At $2.9\\,\\text{V}$, a jump to $1\\,\\text{A}$: U1 reaches $120\\,°\\text{C}$ and throttles for a few minutes.\n3. On the curve, find the current step after $16\\,\\text{min}$.'
        ),
        components: ['Précharge C/10', 'Seuil 2,9 V'],
      },
      {
        id: 'li4-cold',
        pageRef: 'Ex. 4.2',
        title: t('Garage à −5 °C', 'مرآب عند −5 °C', 'Garage at −5 °C'),
        summary: t(
          'La broche TEMP voit la CTN froide : charge suspendue, $0\\,\\text{mA}$.',
          'يرى الطرف TEMP مقاومة NTC باردة: الشحن معلّق و$0\\,\\text{mA}$.',
          'The TEMP pin sees the cold NTC: charge suspended, $0\\,\\text{mA}$.'
        ),
        howItWorks: t(
          '- La cellule reste à $3{,}64\\,\\text{V}$ : rien ne bouge.\n- Remontez la température au-dessus de $0\\,°\\text{C}$ : la charge reprend seule.\n- À $0\\,°\\text{C}$, la résistance interne est déjà $75\\,\\%$ plus élevée qu’à $25\\,°\\text{C}$ dans ce modèle.',
          '- تبقى الخلية عند $3.64\\,\\text{V}$: لا شيء يتحرّك.\n- ارفع الحرارة فوق $0\\,°\\text{C}$: يستأنف الشحن وحده.\n- عند $0\\,°\\text{C}$ تكون المقاومة الداخلية أعلى بـ $75\\,\\%$ منها عند $25\\,°\\text{C}$ في هذا النموذج.',
          '- The cell stays at $3.64\\,\\text{V}$: nothing moves.\n- Raise the temperature above $0\\,°\\text{C}$: charging resumes on its own.\n- At $0\\,°\\text{C}$ the internal resistance is already $75\\,\\%$ higher than at $25\\,°\\text{C}$ in this model.'
        ),
        components: ['CTN 10 kΩ', 'Broche TEMP'],
      },
      {
        id: 'li4-hot',
        pageRef: 'Ex. 4.3',
        title: t('Tableau de bord à 48 °C', 'لوحة سيارة عند 48 °C', 'Car Dashboard at 48 °C'),
        summary: t(
          'Au-dessus de $45\\,°\\text{C}$, la charge est suspendue jusqu’au refroidissement.',
          'فوق $45\\,°\\text{C}$ يُعلَّق الشحن حتى يبرد.',
          'Above $45\\,°\\text{C}$, charging is suspended until it cools down.'
        ),
        howItWorks: t(
          '- Un téléphone posé au soleil derrière un pare-brise dépasse facilement $45\\,°\\text{C}$.\n- La broche TEMP coupe le courant : la cellule ne vieillit pas plus vite à cause de la charge.\n- Redescendez à $45\\,°\\text{C}$ : la charge reprend.',
          '- يتجاوز هاتف موضوع تحت الشمس خلف الزجاج الأمامي $45\\,°\\text{C}$ بسهولة.\n- يقطع الطرف TEMP التيار: لا تتقادم الخلية أسرع بسبب الشحن.\n- انزل إلى $45\\,°\\text{C}$: يُستأنف الشحن.',
          '- A phone left in the sun behind a windscreen easily exceeds $45\\,°\\text{C}$.\n- The TEMP pin cuts the current: the cell does not age faster because of charging.\n- Drop back to $45\\,°\\text{C}$: charging resumes.'
        ),
        components: ['T > 45 °C'],
      },
    ],
    prediction: {
      question: t(
        'Pourquoi interdire la charge sous $0\\,°\\text{C}$, alors que la décharge reste permise ?',
        'لماذا يُمنع الشحن تحت $0\\,°\\text{C}$ بينما يبقى التفريغ مسموحاً؟',
        'Why forbid charging below $0\\,°\\text{C}$ while discharging stays allowed?'
      ),
      options: [
        t('Parce que la cellule gèle', 'لأن الخلية تتجمّد', 'Because the cell freezes'),
        t('Parce que le lithium se dépose en métal sur l’anode', 'لأن الليثيوم يترسّب معدناً على المصعد', 'Because lithium plates out as metal on the anode'),
        t('Parce que le chargeur ne fonctionne pas au froid', 'لأن الشاحن لا يعمل في البرد', 'Because the charger does not work in the cold'),
      ],
      correctIndex: 1,
      explanation: t(
        'En charge, les ions doivent **entrer** dans le graphite ; au froid ils n’y arrivent pas assez vite et se déposent en surface. En décharge, ils en **sortent** : pas de dépôt.',
        'عند الشحن يجب أن **تدخل** الأيونات الغرافيت؛ وفي البرد لا تبلغه بالسرعة الكافية فتترسّب على السطح. وعند التفريغ **تخرج** منه: لا ترسّب.',
        'When charging, ions must **enter** the graphite; in the cold they cannot get in fast enough and deposit on the surface. When discharging they **leave** it: no deposit.'
      ),
    },
    teacherNote: t(
      'Montrer une fiche technique de cellule : les plages de température de charge et de décharge y sont différentes. Faire repérer les deux.',
      'اعرض ورقة بيانات خلية: نطاقا حرارة الشحن والتفريغ مختلفان. اطلب تحديدهما.',
      'Show a cell datasheet: the charge and discharge temperature ranges differ. Have students find both.'
    ),
  },
  // ------------------------------------------------------------------ 5 · Pannes et protection
  {
    id: 5,
    slug: 'liion-faults',
    pageRef: 'Cas 5 · Pannes et protection',
    title: t('Pannes et carte de protection', 'الأعطال وبطاقة الحماية', 'Faults and the Protection Board'),
    subtitle: t(
      'Entre le chargeur et la cellule, un DW01A pilote deux MOSFET N tête-bêche (FS8205A) : il coupe la charge à $4{,}30\\,\\text{V}$, la décharge à $2{,}4\\,\\text{V}$ et les surintensités. Trois pannes réelles à diagnostiquer.',
      'بين الشاحن والخلية يقود DW01A ترانزستوري MOSFET من نوع N متعاكسين (FS8205A): يقطع الشحن عند $4.30\\,\\text{V}$ والتفريغ عند $2.4\\,\\text{V}$ والتيارات الزائدة. ثلاثة أعطال حقيقية للتشخيص.',
      'Between the charger and the cell, a DW01A drives two back-to-back N-MOSFETs (FS8205A): it cuts charging at $4.30\\,\\text{V}$, discharge at $2.4\\,\\text{V}$, and over-currents. Three real faults to diagnose.'
    ),
    analogyTitle: t('Deux vannes anti-retour en sens opposés', 'صمّاما عدم رجوع في اتجاهين متعاكسين', 'Two Check Valves Facing Opposite Ways'),
    analogyText: t(
      'Chaque MOSFET a une diode interne : seul, il ne pourrait bloquer qu’un sens. Montés **tête-bêche**, ils forment deux vannes indépendantes.\n\n- Vanne « charge » fermée : le courant peut encore sortir de la cellule, pas y entrer.\n- Vanne « décharge » fermée : l’inverse.\n- Le DW01A surveille la tension de la cellule et décide quelle vanne fermer.',
      'لكل MOSFET دايود داخلي: وحده لا يستطيع أن يحجب إلا اتجاهاً واحداً. وحين يُركَّبان **متعاكسين** يشكّلان صمّامين مستقلّين.\n\n- صمّام «الشحن» مغلق: يمكن للتيار أن يخرج من الخلية لا أن يدخلها.\n- صمّام «التفريغ» مغلق: العكس.\n- يراقب DW01A جهد الخلية ويقرّر أيّ صمّام يغلق.',
      'Each MOSFET has an internal diode: on its own it could block only one direction. Mounted **back to back**, they form two independent valves.\n\n- “Charge” valve closed: current can still leave the cell, not enter it.\n- “Discharge” valve closed: the opposite.\n- The DW01A watches the cell voltage and decides which valve to close.'
    ),
    theory: [
      {
        fr: "### La protection DW01A + FS8205A\nLes deux MOSFET sont en série dans le **retour négatif** de la cellule, sources reliées. Le DW01A commande séparément leurs grilles (OC et OD) :\n\n- cellule $> 4{,}30\\,\\text{V}$ : il bloque le MOSFET de **charge** ;\n- cellule $< 2{,}4\\,\\text{V}$ : il bloque le MOSFET de **décharge** ;\n- chute sur les deux MOSFET $> 150\\,\\text{mV}$ : surintensité, il coupe la décharge.\n\nEn fonctionnement normal, ils ne coûtent que $2 \\times 25\\,\\text{m}\\Omega$.\n\n[À retenir : la protection est un **dernier rempart**. C’est le chargeur qui doit s’arrêter à $4{,}20\\,\\text{V}$.]",
        ar: "### الحماية DW01A + FS8205A\nالترانزستوران على التوالي في **الرجوع السالب** للخلية، ومنبعاهما موصولان. يقود DW01A بوابتيهما على حدة (OC وOD):\n\n- الخلية $> 4.30\\,\\text{V}$: يحجب ترانزستور **الشحن**؛\n- الخلية $< 2.4\\,\\text{V}$: يحجب ترانزستور **التفريغ**؛\n- الهبوط على الترانزستورين $> 150\\,\\text{mV}$: تيار زائد، فيقطع التفريغ.\n\nفي العمل العادي لا يكلّفان إلا $2 \\times 25\\,\\text{m}\\Omega$.\n\n[للتذكّر : الحماية **آخر خط دفاع**. على الشاحن أن يتوقّف عند $4.20\\,\\text{V}$.]",
        en: "### The DW01A + FS8205A protection\nThe two MOSFETs sit in series in the cell’s **negative return**, sources joined. The DW01A drives their gates separately (OC and OD):\n\n- cell $> 4.30\\,\\text{V}$: it blocks the **charge** MOSFET;\n- cell $< 2.4\\,\\text{V}$: it blocks the **discharge** MOSFET;\n- drop across both MOSFETs $> 150\\,\\text{mV}$: over-current, it cuts discharge.\n\nIn normal operation they cost only $2 \\times 25\\,\\text{m}\\Omega$.\n\n[Key point : protection is a **last line of defence**. It is the charger that must stop at $4.20\\,\\text{V}$.]",
      },
      {
        fr: "### Diagnostiquer avec trois tensions\nTrois mesures au voltmètre suffisent pour la plupart des pannes :\n\n1. **VCC de U1** sous charge : s’il s’effondre alors que le connecteur affiche $5\\,\\text{V}$, le câble ou le connecteur est en cause.\n2. **Broche BAT** comparée aux **bornes de la cellule** : un écart de plus de $0{,}1\\,\\text{V}$ à $1\\,\\text{A}$ signale une résistance série anormale (soudure, MOSFET de protection).\n3. **Cellule en fin de charge** : au-dessus de $4{,}20\\,\\text{V}$, la régulation CV de U1 est fausse.\n\n[À retenir : comparer les tensions de part et d’autre de chaque élément série localise la résistance parasite.]",
        ar: "### التشخيص بثلاثة جهود\nتكفي ثلاثة قياسات بالفولتمتر لمعظم الأعطال:\n\n1. **VCC لـ U1** تحت الحمل: إذا انهار بينما يُظهر الموصل $5\\,\\text{V}$ فالكابل أو الموصل هو السبب.\n2. **الطرف BAT** مقارنةً بـ **طرفي الخلية**: فرق يتجاوز $0.1\\,\\text{V}$ عند $1\\,\\text{A}$ يدلّ على مقاومة تسلسلية غير طبيعية (لحام، ترانزستور حماية).\n3. **الخلية في نهاية الشحن**: فوق $4.20\\,\\text{V}$ يكون تنظيم CV في U1 خاطئاً.\n\n[للتذكّر : مقارنة الجهود على جانبي كل عنصر تسلسلي تحدّد موضع المقاومة الطفيلية.]",
        en: "### Diagnosing with three voltages\nThree voltmeter readings are enough for most faults:\n\n1. **U1’s VCC** under load: if it collapses while the connector reads $5\\,\\text{V}$, the cable or connector is to blame.\n2. **BAT pin** versus the **cell terminals**: a gap over $0.1\\,\\text{V}$ at $1\\,\\text{A}$ points to abnormal series resistance (solder joint, protection MOSFET).\n3. **Cell at end of charge**: above $4.20\\,\\text{V}$, U1’s CV regulation is wrong.\n\n[Key point : comparing voltages on both sides of each series element locates the stray resistance.]",
      },
    ],
    formula: '$V_{BAT} - V_{cell} = I \\cdot 2R_{DS(8205A)} \\quad \\cdot \\quad V_{cell} > 4{,}30\\,\\text{V} \\Rightarrow \\text{OC} = 0$',
    formulaVars: VARS,
    examples: [
      {
        id: 'li5-cable',
        pageRef: 'Ex. 5.1',
        title: t('Câble USB trop fin', 'كابل USB رفيع جداً', 'USB Cable Too Thin'),
        summary: t(
          '$1\\,\\Omega$ de câble : VCC tombe à $4{,}08\\,\\text{V}$, le courant à $919\\,\\text{mA}$.',
          'كابل $1\\,\\Omega$: ينزل VCC إلى $4.08\\,\\text{V}$ والتيار إلى $919\\,\\text{mA}$.',
          '$1\\,\\Omega$ of cable: VCC falls to $4.08\\,\\text{V}$, the current to $919\\,\\text{mA}$.'
        ),
        howItWorks: t(
          '1. Le chargeur (connecteur) affiche $5{,}0\\,\\text{V}$, mais la broche VCC ne voit que $4{,}08\\,\\text{V}$.\n2. Le MOSFET ballast est complètement ouvert : U1 est en **chute de tension** et ne peut plus tenir $1\\,\\text{A}$.\n3. Effet paradoxal : U1 chauffe moins ($43\\,°\\text{C}$) car la chaleur part dans le câble. La charge dure $1\\,\\text{h}\\,59$ au lieu de $1\\,\\text{h}\\,38$.',
          '1. يُظهر الشاحن (الموصل) $5.0\\,\\text{V}$ لكن الطرف VCC لا يرى إلا $4.08\\,\\text{V}$.\n2. ترانزستور التمرير مفتوح كلياً: U1 في **هبوط الجهد** ولا يستطيع الحفاظ على $1\\,\\text{A}$.\n3. أثر مفارق: يسخن U1 أقلّ ($43\\,°\\text{C}$) لأن الحرارة تذهب إلى الكابل. يدوم الشحن $1\\,\\text{h}\\,59$ بدل $1\\,\\text{h}\\,38$.',
          '1. The charger (connector) reads $5.0\\,\\text{V}$, but the VCC pin sees only $4.08\\,\\text{V}$.\n2. The pass MOSFET is fully on: U1 is in **dropout** and cannot hold $1\\,\\text{A}$.\n3. A paradox: U1 runs cooler ($43\\,°\\text{C}$) because the heat goes into the cable. The charge takes $1\\,\\text{h}\\,59$ instead of $1\\,\\text{h}\\,38$.'
        ),
        components: ['R_câble 1 Ω', 'Chute de tension'],
      },
      {
        id: 'li5-pathr',
        pageRef: 'Ex. 5.2',
        title: t('MOSFET de protection dégradé', 'ترانزستور حماية متدهور', 'Degraded Protection MOSFET'),
        summary: t(
          '$2 \\times 0{,}25\\,\\Omega$ au lieu de $2 \\times 25\\,\\text{m}\\Omega$ : CV dès $27\\,\\%$, charge arrêtée à $96\\,\\%$.',
          '$2 \\times 0.25\\,\\Omega$ بدل $2 \\times 25\\,\\text{m}\\Omega$: CV منذ $27\\,\\%$ والشحن يتوقّف عند $96\\,\\%$.',
          '$2 \\times 0.25\\,\\Omega$ instead of $2 \\times 25\\,\\text{m}\\Omega$: CV from $27\\,\\%$, charge stops at $96\\,\\%$.'
        ),
        howItWorks: t(
          '1. Broche BAT à $4{,}20\\,\\text{V}$, cellule à $3{,}72\\,\\text{V}$ seulement : il manque $0{,}48\\,\\text{V}$, perdus dans les MOSFET.\n2. U1 croit la cellule presque pleine et passe en CV beaucoup trop tôt.\n3. Le FS8205A dissipe $0{,}47\\,\\text{W}$ dans un boîtier minuscule ; la charge dure $2\\,\\text{h}\\,47$ et s’arrête à $96\\,\\%$.\n\nSur la sonde « Cellule », comparez la tension de la cellule aux $4{,}20\\,\\text{V}$ de la broche BAT.',
          '1. الطرف BAT عند $4.20\\,\\text{V}$ والخلية عند $3.72\\,\\text{V}$ فقط: ينقص $0.48\\,\\text{V}$ ضاعت في الترانزستورين.\n2. يظنّ U1 أن الخلية شبه ممتلئة فينتقل إلى CV مبكراً جداً.\n3. يبدّد FS8205A ‏$0.47\\,\\text{W}$ في علبة صغيرة جداً؛ ويدوم الشحن $2\\,\\text{h}\\,47$ ويتوقّف عند $96\\,\\%$.\n\nعلى مسبار «الخلية» قارن جهد الخلية بـ $4.20\\,\\text{V}$ على الطرف BAT.',
          '1. BAT pin at $4.20\\,\\text{V}$, cell at only $3.72\\,\\text{V}$: $0.48\\,\\text{V}$ is missing, lost in the MOSFETs.\n2. U1 thinks the cell is nearly full and enters CV far too early.\n3. The FS8205A dissipates $0.47\\,\\text{W}$ in a tiny package; the charge takes $2\\,\\text{h}\\,47$ and stops at $96\\,\\%$.\n\nOn the “Cell” probe, compare the cell voltage with the BAT pin’s $4.20\\,\\text{V}$.'
        ),
        components: ['FS8205A', 'R_DS 0,25 Ω'],
      },
      {
        id: 'li5-cv',
        pageRef: 'Ex. 5.3',
        title: t('Régulation CV à 4,35 V', 'تنظيم CV عند 4.35 V', 'CV Regulation at 4.35 V'),
        summary: t(
          'U1 ne s’arrête plus à $4{,}20\\,\\text{V}$ ; le DW01A coupe la charge à $4{,}30\\,\\text{V}$ au bout de $13\\,\\text{min}$.',
          'لم يعد U1 يتوقّف عند $4.20\\,\\text{V}$؛ يقطع DW01A الشحن عند $4.30\\,\\text{V}$ بعد $13\\,\\text{min}$.',
          'U1 no longer stops at $4.20\\,\\text{V}$; the DW01A cuts the charge at $4.30\\,\\text{V}$ after $13\\,\\text{min}$.'
        ),
        howItWorks: t(
          '1. Un chargeur prévu pour une autre chimie (cellules haute tension à $4{,}35\\,\\text{V}$), ou une référence interne dérivée.\n2. La cellule reste en CC et dépasse $100\\,\\%$ : sa tension à vide grimpe au-delà de $4{,}2\\,\\text{V}$.\n3. Aux bornes, la cellule atteint $4{,}30\\,\\text{V}$ : le DW01A bloque le MOSFET de charge. La cellule est sauvée, mais elle a été légèrement surchargée.',
          '1. شاحن مصمّم لكيمياء أخرى (خلايا عالية الجهد عند $4.35\\,\\text{V}$) أو مرجع داخلي منحرف.\n2. تبقى الخلية في CC وتتجاوز $100\\,\\%$: يصعد جهدها في الفراغ فوق $4.2\\,\\text{V}$.\n3. على الطرفين تبلغ الخلية $4.30\\,\\text{V}$: يحجب DW01A ترانزستور الشحن. نجت الخلية لكنها شُحنت زيادة قليلاً.',
          '1. A charger meant for another chemistry ($4.35\\,\\text{V}$ high-voltage cells), or a drifted internal reference.\n2. The cell stays in CC and goes past $100\\,\\%$: its open-circuit voltage climbs above $4.2\\,\\text{V}$.\n3. At its terminals the cell reaches $4.30\\,\\text{V}$: the DW01A blocks the charge MOSFET. The cell is saved, but it was slightly overcharged.'
        ),
        components: ['DW01A', 'Seuil 4,30 V'],
      },
    ],
    prediction: {
      question: t(
        'À $1\\,\\text{A}$, la broche BAT lit $4{,}20\\,\\text{V}$ et la cellule $3{,}72\\,\\text{V}$. Où chercher ?',
        'عند $1\\,\\text{A}$ يقرأ الطرف BAT ‏$4.20\\,\\text{V}$ والخلية $3.72\\,\\text{V}$. أين نبحث؟',
        'At $1\\,\\text{A}$ the BAT pin reads $4.20\\,\\text{V}$ and the cell $3.72\\,\\text{V}$. Where do you look?'
      ),
      options: [
        t('Le câble USB', 'كابل USB', 'The USB cable'),
        t('Entre U1 et la cellule : soudures, MOSFET de protection', 'بين U1 والخلية: اللحامات وترانزستورا الحماية', 'Between U1 and the cell: solder joints, protection MOSFETs'),
        t('La résistance R_PROG', 'المقاومة R_PROG', 'The R_PROG resistor'),
      ],
      correctIndex: 1,
      explanation: t(
        'L’écart de $0{,}48\\,\\text{V}$ sous $1\\,\\text{A}$ révèle environ $0{,}5\\,\\Omega$ **en série dans le chemin de la cellule**. Le câble agirait côté entrée (VCC), et $R_{PROG}$ ne change que la consigne de courant.',
        'يكشف الفرق $0.48\\,\\text{V}$ تحت $1\\,\\text{A}$ نحو $0.5\\,\\Omega$ **على التوالي في مسار الخلية**. أما الكابل فيؤثّر في جهة المدخل (VCC)، ولا تغيّر $R_{PROG}$ إلا قيمة التيار المضبوطة.',
        'The $0.48\\,\\text{V}$ gap at $1\\,\\text{A}$ reveals about $0.5\\,\\Omega$ **in series in the cell path**. The cable would act on the input side (VCC), and $R_{PROG}$ only changes the current setpoint.'
      ),
    },
    teacherNote: t(
      'Pour la panne 5.1, faire mesurer V_USB au connecteur puis VCC sur U1 pendant la charge : l’écart, divisé par le courant, donne la résistance du câble.',
      'في العطل 5.1 اطلب قياس V_USB عند الموصل ثم VCC على U1 أثناء الشحن: الفرق مقسوماً على التيار يعطي مقاومة الكابل.',
      'For fault 5.1, have students measure V_USB at the connector then VCC on U1 while charging: the difference divided by the current gives the cable resistance.'
    ),
  },
];
