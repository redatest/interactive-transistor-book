import { BiText, ChapterDef } from '../types';
import { createDefaultMfParams, MfSimParams } from '../utils/miniFlybackPhysics';

const t = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

/** Préréglage du banc pour chaque exemple du mini-module Flyback (d'après la photo réelle). */
export function buildMfParams(chapterId: number, exampleId?: string): MfSimParams {
  const ex = exampleId ?? '';
  const d = (id: string, o: Partial<MfSimParams> = {}) => createDefaultMfParams({ chapterId, exampleId: id, ...o });
  switch (chapterId) {
    case 1:
      if (ex === 'mf1-us') return d(ex, { vac: 115, probe: 'bus' });
      if (ex === 'mf1-high') return d(ex, { vac: 245, probe: 'bus' });
      return d('mf1-photo', { vac: 220, probe: 'bus' });
    case 2:
      if (ex === 'mf2-small') return d(ex, { c1: 4.7e-6, iOut: 0.9, probe: 'bus' });
      if (ex === 'mf2-big') return d(ex, { c1: 22e-6, iOut: 0.9, probe: 'bus' });
      return d('mf2-bus', { c1: 10e-6, iOut: 0.6, probe: 'bus' });
    case 3:
      if (ex === 'mf3-40k') return d(ex, { fSw: 40e3, probe: 'drain' });
      if (ex === 'mf3-80k') return d(ex, { fSw: 80e3, probe: 'drain' });
      return d('mf3-drain', { fSw: 65e3, probe: 'drain' });
    case 4:
      if (ex === 'mf4-light') return d(ex, { iOut: 0.05, probe: 'sec' });
      if (ex === 'mf4-limit') return d(ex, { iOut: 1.2, vac: 115, probe: 'sec' });
      return d('mf4-d3', { iOut: 0.6, probe: 'sec' });
    case 5:
      if (ex === 'mf5-d3') return d(ex, { fault: 'd3-open', probe: 'sec' });
      if (ex === 'mf5-r6') return d(ex, { fault: 'r6-open', iOut: 0.05, probe: 'sec' });
      if (ex === 'mf5-c1') return d(ex, { fault: 'c1-dry', iOut: 0.8, probe: 'bus' });
      return d('mf5-eff', { probe: 'eff' });
    default:
      return d('mf1-photo', { probe: 'bus' });
  }
}

const VARS = [
  { symbol: '$V_{DC}$', meaning: t('Bus continu haute tension après BR1 et C1', 'خط الجهد العالي المستمر بعد BR1 وC1', 'High-voltage DC bus after BR1 and C1'), unit: '$\\approx 310\\,\\text{V}$' },
  { symbol: '$f_{sw}$', meaning: t('Fréquence de découpage du contrôleur PSR', 'تردّد التقطيع في متحكّم PSR', 'PSR switcher operating frequency'), unit: '$35\\text{–}85\\,\\text{kHz}$' },
  { symbol: '$n = N_p/N_s$', meaning: t('Rapport de spires du transfo ferrite T1', 'نسبة لفّات محوّل الفيريت T1', 'Ferrite transformer T1 turns ratio'), unit: '$16$' },
  { symbol: '$V_r$', meaning: t('Tension réfléchie côté primaire', 'الجهد المنعكس على الابتدائي', 'Reflected secondary voltage'), unit: '$\\approx 87\\,\\text{V}$' },
  { symbol: '$D3, R6$', meaning: t('Diode Schottky et résistance de précharge du secondaire', 'دايود شوتكي ومقاومة الحمل الأدنى', 'Secondary Schottky diode & preload resistor'), unit: '—' },
];

export const MF_CHAPTERS: ChapterDef[] = [
  // ------------------------------------------------------------------ 1 · Lire la photo
  {
    id: 1,
    slug: 'minifly-photo',
    pageRef: 'Cas 1 · Lecture de la carte',
    title: t('Architecture du mini-module : pont avant le transfo !', 'بنية الوحدة المصغّرة: القنطرة قبل المحوّل!', 'Module Architecture: Why the Bridge Sits Before the Transformer'),
    subtitle: t(
      'Cette minuscule carte verte (à peine 3 cm) remplace un gros transformateur 50 Hz lourd. De gauche à droite : `L/N` → `BR1` → `C1 (400 V)` → `T1` (ruban rouge) → `CY1` → `D3` / `R6` → `C2` → `+ / −`.',
      'هذه البطاقة الخضراء الصغيرة تحلّ محلّ محوّل 50 Hz الثقيل. من اليسار إلى اليمين: `L/N` ← `BR1` ← `C1 (400 V)` ← `T1` (شريط أحمر) ← `CY1` ← `D3` / `R6` ← `C2` ← `+ / −`.',
      'This tiny green board (~3 cm) replaces a heavy 50 Hz iron transformer. Left to right: `L/N` → `BR1` → `C1 (400 V)` → `T1` (red tape) → `CY1` → `D3` / `R6` → `C2` → `+ / −`.'
    ),
    analogyTitle: t('Le secret : aller 1 300 fois plus vite', 'السرّ: السرعة أعلى 1300 مرّة', 'The Secret: Running 1,300× Faster'),
    analogyText: t(
      'Un gros transformateur 50 Hz ressemble à une grosse pompe lente qui pousse 50 fois par seconde.\n\n- Ici, on **redresse d’abord** le secteur en continu (~310 V) grâce au petit pont noir `BR1`.\n- Puis une puce cachée sous le PCB redécoupe ce continu à **65 000 Hz** : le noyau ferrite `T1` peut devenir minuscule !',
      'المحوّل العادي 50 Hz كمضخّة بطيئة تدفع 50 مرّة في الثانية.\n\n- هنا **نقوّم الشبكة أوّلاً** إلى مستمر (~310 V) عبر القنطرة الصغيرة `BR1`.\n- ثم تقطّعه شريحة أسفل البطاقة عند **65 000 Hz** ليصبح محوّل الفيريت صغيراً جداً.',
      'A classic 50 Hz transformer is a big, slow pump pushing 50 times per second.\n\n- Here we **rectify mains first** to ~310 V DC via the tiny black bridge `BR1`.\n- Then an IC hidden underneath chops that DC at **65,000 Hz**, letting ferrite transformer `T1` stay tiny!'
    ),
    theory: [
      {
        fr: "### Pourquoi le pont est-il AVANT T1 sur cette carte ?\nContrairement à l’alimentation linéaire 50 Hz, le transformateur `T1` à ruban rouge n’est **jamais** relié directement au secteur 50 Hz.\n\n- `BR1` (pont CMS `MB6S`/`MB10S`) redresse le $220\\,\\text{V}\\sim$ dès l’entrée `L / N`.\n- `C1` (le gros cylindre bleu `400 V` couché) stocke ce continu autour de $310\\,\\text{V}$.\n- La puce PSR (sous la carte) découpe ensuite ce `310 V` à $65\\,\\text{kHz}$ dans le primaire de `T1`.\n\n[À retenir : **pont avant transfo = alimentation à découpage (SMPS)** ; **transfo avant pont = alimentation linéaire 50 Hz**.]",
        ar: "### لماذا توجد القنطرة قبل T1 في هذه البطاقة؟\nعلى عكس التغذية الخطية 50 Hz، لا يُوصل محوّل الفيريت `T1` مباشرة بالشبكة.\n\n- تقوّم `BR1` جهد $220\\,\\text{V}\\sim$ عند الدخول مباشرة.\n- يخزّن المكثّف الأزرق `C1` (`400 V`) الجهد المستمر عند قرابة $310\\,\\text{V}$.\n- ثم تقطّعه الشريحة السفلية بتردّد $65\\,\\text{kHz}$.",
        en: "### Why is the bridge BEFORE T1 on this board?\nUnlike a 50 Hz linear supply, the red-taped ferrite transformer `T1` is **never** wired directly to the 50 Hz mains.\n\n- `BR1` (SMD `MB6S`/`MB10S` bridge) rectifies $220\\,\\text{V}\\sim$ right at `L / N`.\n- `C1` (the lying blue `400 V` electrolytic) stores that DC near $310\\,\\text{V}$.\n- The PSR IC under the PCB chops that `310 V` at $65\\,\\text{kHz}$ into `T1`.\n\n[Key point : **bridge before transformer = SMPS**; **transformer before bridge = 50 Hz linear supply**.]",
      },
      {
        fr: "### Entrée universelle 110 V – 245 V~\nComme le contrôleur PSR ajuste automatiquement son temps de conduction `t_on`, la même carte fonctionne aussi bien sur $115\\,\\text{V}\\sim$ (Amérique) que sur $230\\,\\text{V}\\sim$ (Europe/Maghreb) sans sélecteur.",
        ar: "### دخل عالمي 110 V – 245 V~\nلأن المتحكّم يعدّل زمن التوصيل تلقائياً، تعمل نفس البطاقة على $115\\,\\text{V}\\sim$ و$230\\,\\text{V}\\sim$ دون مفتاح تبديل.",
        en: "### Universal 110 V – 245 V~ input\nBecause the PSR controller automatically adjusts on-time `t_on`, the exact same board works on both $115\\,\\text{V}\\sim$ and $230\\,\\text{V}\\sim$ with no selector switch.",
      },
    ],
    formula: '$V_{DC,\\text{crête}} = V_{ac}\\sqrt{2} - 1{,}4\\,\\text{V} \\approx 310\\,\\text{V}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'mf1-photo',
        pageRef: 'Ex. 1.1',
        title: t('Réseau nominal 220 V~', 'شبكة اسمية 220 V~', 'Nominal 220 V~ mains'),
        summary: t('Explorez la **carte PCB** et le **schéma animé** pour suivre le trajet `L/N` → `BR1` → `C1` → `T1` → `D3` / `C2`.', 'استكشفوا **البطاقة الإلكترونية** و**المخطط المتحرّك** لتتبّع المسار `L/N` ← `BR1` ← `C1` ← `T1` ← `D3` / `C2`.', 'Explore the **PCB board** and **animated schematic** to follow `L/N` → `BR1` → `C1` → `T1` → `D3` / `C2`.'),
        howItWorks: t('1. Comparez la trace bleue (`V_C1` ≈ 300–310 V continu) avec la sinusoïde orange `v_secteur`.\n2. Aucun transformateur 50 Hz lourd : tout est géré à $65\\,\\text{kHz}$.', '1. قارنوا المنحنى الأزرق (`V_C1` ≈ 300–310 V) بالموجة الجيبية البرتقالية.', '1. Compare the blue `V_C1` DC trace (~300–310 V) with the dashed orange mains sine wave.'),
        components: ['BR1 MB6S', 'C1 10 µF / 400 V', 'T1 EE13', 'D3', 'R6', 'C2'],
      },
      {
        id: 'mf1-us',
        pageRef: 'Ex. 1.2',
        title: t('Entrée basse 115 V~', 'دخل منخفض 115 V~', 'Low mains 115 V~'),
        summary: t('Le bus tombe à $\\approx 160\\,\\text{V}$ DC, mais la sortie reste à $5{,}00\\,\\text{V}$ grâce à l’augmentation automatique de `D`.', 'يهبط الخط إلى $\\approx 160\\,\\text{V}$ لكن الخرج يبقى $5.00\\,\\text{V}$.', 'The bus drops to $\\approx 160\\,\\text{V}$ DC while output stays locked at $5.00\\,\\text{V}$ by widening `D`.'),
        howItWorks: t('1. Regardez la carte `Rapport cyclique D` presque doubler par rapport à 220 V~.', '1. لاحظوا تضاعف نسبة الدور `D` تقريباً.', '1. Watch duty cycle `D` nearly double compared to 220 V~.'),
        components: ['BR1', 'U1 PSR'],
      },
      {
        id: 'mf1-high',
        pageRef: 'Ex. 1.3',
        title: t('Réseau élevé 245 V~', 'شبكة مرتفعة 245 V~', 'High mains 245 V~'),
        summary: t('Le bus grimpe vers $345\\,\\text{V}$ DC : d’où l’obligation absolue d’un condensateur `C1` isolé à **$400\\,\\text{V}$** !', 'يصل الخط إلى $345\\,\\text{V}$: لذا يجب أن يتحمّل `C1` جهد **$400\\,\\text{V}$**!', 'The bus climbs near $345\\,\\text{V}$ DC — that is why `C1` MUST be rated at **$400\\,\\text{V}$**!'),
        howItWorks: t('1. Vérifiez aussi la carte `Pic V_DS (U1)` sous la limite $650\\,\\text{V}$.', '1. تحقّقوا من ذروة `V_DS` دون $650\\,\\text{V}$.', '1. Check `Peak V_DS (U1)` staying safely below $650\\,\\text{V}$.'),
        components: ['C1 400 V', 'U1 650 V'],
      },
    ],
    prediction: {
      question: t('Sur cette carte, quelle tension continue trouve-t-on aux bornes du gros condensateur bleu `C1` (400 V) quand la carte est branchée sur $220\\,\\text{V}\\sim$ ?', 'ما الجهد المستمر على المكثّف الأزرق `C1` عند التوصيل بشبكة $220\\,\\text{V}\\sim$؟', 'On this board, what DC voltage sits across the blue `C1` (400 V) cap when plugged into $220\\,\\text{V}\\sim$?'),
      options: [t('≈ 5 V DC', '≈ 5 V DC', '≈ 5 V DC'), t('≈ 220 V DC', '≈ 220 V DC', '≈ 220 V DC'), t('≈ 310 V DC', '≈ 310 V DC', '≈ 310 V DC')],
      correctIndex: 2,
      explanation: t('Il est relié juste après le pont `BR1` : il se charge donc à la crête du secteur $220\\sqrt{2} - 1{,}4 \\approx 310\\,\\text{V}$ DC !', 'يُوصل مباشرة بعد `BR1` فيشحن إلى قيمة الذروة $\\approx 310\\,\\text{V}$ DC.', 'It sits directly after bridge `BR1`, charging to the mains peak $220\\sqrt{2} - 1.4 \\approx 310\\,\\text{V}$ DC!'),
    },
    teacherNote: t('Rappeler la sécurité avant tout : même débranchée, la patte de C1 peut rester chargée à 300 V pendant plusieurs secondes ! Toujours décharger avec une résistance avant de toucher la carte.', 'تنبيه أمان مهم: يبقى المكثّف C1 مشحوناً بـ 300 V حتى بعد فصل الكهرباء!', 'Safety reminder: blue cap C1 can stay charged near 300 V after unplugging — always discharge it through a resistor first.'),
  },

  // ------------------------------------------------------------------ 2 · Bus HV 400 V
  {
    id: 2,
    slug: 'minifly-bus',
    pageRef: 'Cas 2 · Condensateur 400 V',
    title: t('Le condensateur bleu C1 (400 V) et l’ondulation du bus HV', 'المكثّف الأزرق C1 (400 V) وتموّج خط الجهد العالي', 'The Blue C1 (400 V) Cap & HV Bus Ripple'),
    subtitle: t(
      'Dans cette carte ultra-compacte, `C1` fait seulement $4{,}7\\,\\mu\\text{F}$ à $10\\,\\mu\\text{F}$ sous $400\\,\\text{V}$ — suffisant car à $310\\,\\text{V}$ le courant est minuscule.',
      'في هذه البطاقة المصغّرة تبلغ سعة `C1` فقط $4.7\\text{–}10\\,\\mu\\text{F}$ بجهد $400\\,\\text{V}$ لأن التيار عند $310\\,\\text{V}$ صغير جداً.',
      'In this compact board, `C1` is only $4.7\\text{–}10\\,\\mu\\text{F}$ at $400\\,\\text{V}$ — plenty because current at $310\\,\\text{V}$ is tiny.'
    ),
    analogyTitle: t('Petit courant, petit réservoir', 'تيار صغير = خزّان صغير', 'Tiny Current, Tiny Tank'),
    analogyText: t(
      'Pour transporter $5\\,\\text{W}$ :\n\n- En $5\\,\\text{V}$, il faut **$1\\,\\text{A}$** → gros condensateur `470 µF`.\n- En $310\\,\\text{V}$, il suffit de **$0{,}016\\,\\text{A}$** (`16 mA` !) → un minuscule `10 µF / 400 V` tient facilement les $10\\,\\text{ms}$ entre deux crêtes.',
      'لنقل $5\\,\\text{W}$:\n\n- عند $5\\,\\text{V}$ يلزم **$1\\,\\text{A}$**.\n- عند $310\\,\\text{V}$ يكفي **$16\\,\\text{mA}$ فقط**!',
      'To carry $5\\,\\text{W}$:\n\n- At $5\\,\\text{V}$, you need **$1\\,\\text{A}$** → bulky `470 µF`.\n- At $310\\,\\text{V}$, you only need **$16\\,\\text{mA}$** → a tiny `10 µF / 400 V` easily bridges $10\\,\\text{ms}$!'
    ),
    theory: [
      {
        fr: "### Pourquoi 10 µF suffit-il en haute tension ?\nAvec $\\Delta V_{DC} \\approx I_{bus} / (100\\,C_1)$, pour $I_{bus} \\approx 16\\,\\text{mA}$ et $C_1 = 10\\,\\mu\\text{F}$ :\n\n$\\Delta V_{DC} \\approx \\dfrac{0{,}016}{100 \\times 10\\times 10^{-6}} \\approx 16\\,\\text{V}$ (seulement $5\\,\\%$ de $310\\,\\text{V}$ !).",
        ar: "### لماذا تكفي 10 µF عند الجهد العالي؟\nبحسب $\\Delta V_{DC} \\approx I_{bus} / (100\\,C_1)$ نحصل على نحو $16\\,\\text{V}$ فقط أي $5\\,\\%$ من $310\\,\\text{V}$.",
        en: "### Why is 10 µF enough on the HV bus?\nWith $\\Delta V_{DC} \\approx I_{bus} / (100\\,C_1)$, for $16\\,\\text{mA}$ and $10\\,\\mu\\text{F}$: $\\Delta V_{DC} \\approx 16\\,\\text{V}$ (only $5\\%$ of $310\\,\\text{V}$!).",
      },
      {
        fr: "### Rôle du petit condensateur vert `C_aux` (à côté de BR1)\nLe petit électrolytique vert visible juste à côté du pont alimente la broche $V_{CC}$ du contrôleur caché dessous (entre $12$ et $18\\,\\text{V}$).",
        ar: "### دور المكثّف الأخضر الصغير `C_aux`\nيغذّي هذا المكثّف الصغير بجانب القنطرة طرف $V_{CC}$ للشريحة السفلية ($12\\text{–}18\\,\\text{V}$).",
        en: "### Role of the small green `C_aux` cap\nThe tiny green cap beside the bridge powers the hidden controller IC's $V_{CC}$ rail ($12\\text{–}18\\,\\text{V}$).",
      },
    ],
    formula: '$I_{bus} = \\dfrac{P_{in}}{V_{DC}}, \\qquad \\Delta V_{DC} \\approx \\dfrac{I_{bus}}{100\\,C_1}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'mf2-bus',
        pageRef: 'Ex. 2.1',
        title: t('Nominal C1 = 10 µF à 0,6 A', 'المرجع C1 = 10 µF عند 0,6 A', 'Nominal 10 µF at 0.6 A'),
        summary: t('Ondulation modeste autour de $12\\text{–}15\\,\\text{V}$ sur un bus à $305\\,\\text{V}$.', 'تموّج طفيف نحو $12\\text{–}15\\,\\text{V}$ فوق خط $305\\,\\text{V}$.', 'Modest ~12–15 V ripple on a ~305 V DC bus.'),
        howItWorks: t('1. Comparez avec l’alimentation linéaire où `C1` devait faire `2200 µF` !', '1. قارنوا مع التغذية الخطية التي تحتاج `2200 µF`!', '1. Contrast with the 50 Hz linear supply needing `2200 µF`!'),
        components: ['C1 10 µF / 400 V'],
      },
      {
        id: 'mf2-small',
        pageRef: 'Ex. 2.2',
        title: t('Petit C1 = 4,7 µF à 0,9 A', 'C1 صغير 4,7 µF عند 0,9 A', 'Small 4.7 µF at 0.9 A'),
        summary: t('L’ondulation HV double instantanément : le contrôleur compense en modulant `D` à 100 Hz.', 'يتضاعف تموّج HV فيعوّض المتحكّم بتعديل `D`.', 'HV ripple doubles immediately; the IC compensates by modulating `D` at 100 Hz.'),
        howItWorks: t('1. Surveillez l’augmentation de `Ondulation HV`.', '1. راقبوا ارتفاع `تموّج HV`.', '1. Watch `HV ripple` double.'),
        components: ['C1 4,7 µF / 400 V'],
      },
      {
        id: 'mf2-big',
        pageRef: 'Ex. 2.3',
        title: t('Confortable C1 = 22 µF à 0,9 A', 'C1 مريح 22 µF عند 0,9 A', 'Generous 22 µF at 0.9 A'),
        summary: t('Bus quasi plat même à forte charge : plus de marge si le secteur s’effondre.', 'خط شبه مستقر حتى عند الحمل الكامل.', 'Nearly flat bus even at heavy load, with extra hold-up margin.'),
        howItWorks: t('1. La tension minimale `V_DC,min` remonte nettement.', '1. يرتفع أدنى جهد بشكل واضح.', '1. Minimum bus voltage climbs noticeably.'),
        components: ['C1 22 µF / 400 V'],
      },
    ],
    prediction: {
      question: t('Pourquoi un `10 µF` suffit-il côté $310\\,\\text{V}$ alors qu’il faut `470 µF` côté $5\\,\\text{V}$ ?', 'لماذا يكفي `10 µF` جهة $310\\,\\text{V}$ بينما يلزم `470 µF` جهة $5\\,\\text{V}$؟', 'Why is `10 µF` enough at $310\\,\\text{V}$ while $5\\,\\text{V}$ needs `470 µF`?'),
      options: [t('Parce que le courant primaire est ~60× plus faible', 'لأن التيار الابتدائي أصغر بنحو 60×', 'Because primary current is ~60× lower'), t('Parce que la diode D3 est bleue', 'لأن D3 أزرق', 'Because D3 is blue'), t('Parce que le cuivre est plus épais', 'لأن النحاس أسمك', 'Because copper is thicker')],
      correctIndex: 0,
      explanation: t('À puissance égale, $I = P/V$ : à $310\\,\\text{V}$, le courant est environ 60 fois plus faible qu’à $5\\,\\text{V}$.', 'عند نفس القدرة يكون التيار عند $310\\,\\text{V}$ أصغر بـ 60 مرّة.', 'At equal power $I = P/V$, current at $310\\,\\text{V}$ is ~60× smaller than at $5\\,\\text{V}$.'),
    },
    teacherNote: t('C’est aussi pourquoi les pannes les plus fréquentes de ces petits chargeurs viennent du dessèchement de C1 (bleu) ou C2 (vert) par la chaleur.', 'لهذا أغلب أعطال هذه الشواحن سببها جفاف المكثّف C1 أو C2.', 'This also explains why dry C1/C2 electrolytics are the top failure mode in tiny wall adapters.'),
  },

  // ------------------------------------------------------------------ 3 · Flyback 65 kHz
  {
    id: 3,
    slug: 'minifly-switch',
    pageRef: 'Cas 3 · Découpage Flyback',
    title: t('Découpage Flyback DCM et signal V_DS sur le transformateur T1', 'تقطيع Flyback وموجة V_DS على المحوّل T1', 'DCM Flyback Switching & V_DS on Transformer T1'),
    subtitle: t(
      'Le transformateur ferrite `T1` (ruban rouge) stocke l’énergie magnétique quand le MOSFET interne ferme, puis la restitue à `D3` quand il ouvre.',
      'يخزّن محوّل الفيريت `T1` الطاقة عند إغلاق MOSFET الداخلي ويفرّغها نحو `D3` عند فتحه.',
      'Ferrite transformer `T1` (red tape) stores magnetic energy while the internal MOSFET is ON, then dumps it into `D3` when it turns OFF.'
    ),
    analogyTitle: t('Stocker puis relâcher (comme un arc)', 'شدّ ثم إطلاق (كالقوس)', 'Draw and Release (Like a Bow)'),
    analogyText: t(
      'En mode **Flyback** :\n\n- **Phase ON** : `D3` est bloquée, l’énergie s’accumule dans l’entrefer de `T1`.\n- **Phase OFF** : la polarité s’inverse, `D3` conduit et toute l’énergie se vide dans `C2`.\n- **Pause DCM** : avant le cycle suivant, la bobine oscille librement.',
      'في وضع **Flyback**:\n\n- عند **ON**: يتخزّن المجال في `T1`.\n- عند **OFF**: يوصل `D3` لتفريغ الطاقة في `C2`.',
      'In **Flyback** mode:\n\n- **ON time**: `D3` blocks while energy builds in `T1`’s core gap.\n- **OFF time**: polarity flips, `D3` conducts and empties the core into `C2`.\n- **DCM ring**: before the next pulse, residual inductance rings gently.'
    ),
    theory: [
      {
        fr: "### Lire la tension de drain V_DS\nÀ l’oscilloscope (sonde différentielle HV !), on reconnaît immédiatement les 4 temps :\n\n1. **ON** : $V_{DS} \\approx 0\\,\\text{V}$ (MOSFET saturé).\n2. **Pic de fuite** : pointe brève $+V_{spike}$ absorbée par le snubber RCD.\n3. **Plateau réfléchi** : $V_{DC} + n(V_{out} + V_F) \\approx 310 + 87 = 397\\,\\text{V}$.\n4. **Oscillation libre** : retour doux autour de $V_{DC}$.",
        ar: "### قراءة جهد المصبّ V_DS\nأربع مراحل واضحة: ON عند الصفر، ذروة التسريب، الهضبة المنعكسة ($V_{DC}+V_r$)، ثم التذبذب الحر.",
        en: "### Reading the V_DS drain waveform\nFour clear stages on a HV differential probe: ON near 0 V, brief leakage spike, reflected plateau ($V_{DC} + V_r$), then gentle DCM ringing.",
      },
      {
        fr: "### Régulation côté primaire (PSR)\nSur ce module, il n’y a **pas d’optocoupleur** : la puce mesure le plateau réfléchi sur un petit enroulement auxiliaire pendant la conduction de `D3` pour deviner `V_out` !",
        ar: "### التنظيم من جهة الابتدائي (PSR)\nلا يوجد مقرنة ضوئية في هذه الوحدة: تقيس الشريحة الهضبة المنعكسة عبر ملف مساعد لتثبيت 5 V!",
        en: "### Primary-Side Regulation (PSR)\nNotice there is **no optocoupler** on this module: the IC senses the reflected plateau on an auxiliary winding while `D3` conducts to regulate `V_out`!",
      },
    ],
    formula: '$V_{DS,pk} = V_{DC} + \\dfrac{N_p}{N_s}(V_{out} + V_F) + V_{spike}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'mf3-drain',
        pageRef: 'Ex. 3.1',
        title: t('Nominal 65 kHz (DCM propre)', 'المرجع 65 kHz (وضع DCM نقي)', 'Nominal 65 kHz (clean DCM)'),
        summary: t('On distingue nettement les 4 zones : $0\\,\\text{V}$, pic, plateau $\\approx 400\\,\\text{V}$ et oscillation libre.', 'تظهر المراحل الأربع بوضوح دون تجاوز حد 650 V.', 'All 4 stages are clearly visible, well under the 650 V ceiling.'),
        howItWorks: t('1. Comparez la courbe violette `V_DS` au plafond rouge `650 V`.', '1. قارنوا المنحنى البنفسجي بالحد الأحمر 650 V.', '1. Compare the purple `V_DS` trace to the red `650 V` limit.'),
        components: ['T1 EE13', 'U1 PSR'],
      },
      {
        id: 'mf3-40k',
        pageRef: 'Ex. 3.2',
        title: t('Basse fréquence 40 kHz', 'تردّد منخفض 40 kHz', 'Lower frequency 40 kHz'),
        summary: t('À puissance égale, chaque impulsion stocke plus d’énergie : `I_pk` grimpe et `C2` ondule davantage.', 'عند تردّد أقل تزداد طاقة كل نبضة ويزداد التموّج.', 'Each pulse stores more energy: `I_pk` rises and output ripple increases.'),
        howItWorks: t('1. Passez sur « Diode D3 & 5 V » pour observer la hausse d’ondulation HF.', '1. تفحّصوا ارتفاع التموّج على «D3 و5 V».', '1. Switch to “D3 & 5 V” to see HF ripple increase.'),
        components: ['T1', 'U1 PSR'],
      },
      {
        id: 'mf3-80k',
        pageRef: 'Ex. 3.3',
        title: t('Haute fréquence 80 kHz', 'تردّد مرتفع 80 kHz', 'Higher frequency 80 kHz'),
        summary: t('Ondulation plus fine et impulsions plus courtes, mais les pertes de commutation montent légèrement.', 'تموّج أنعم لكن ضياعات التبديل تزيد قليلاً.', 'Finer ripple and shorter pulses, at slightly higher switching loss.'),
        howItWorks: t('1. Observez les deux cycles resserrés et la marge de découpage DCM.', '1. لاحظوا قِصر الدورات.', '1. Notice the tighter period and DCM margin.'),
        components: ['T1', 'U1 PSR'],
      },
    ],
    prediction: {
      question: t('Comment ce mini-module régule-t-il le $5\\,\\text{V}$ sans optocoupleur ?', 'كيف تثبّت هذه الوحدة جهد $5\\,\\text{V}$ دون مقرنة ضوئية؟', 'How does this mini module regulate $5\\,\\text{V}$ without an optocoupler?'),
      options: [t('Par un LM7805 caché', 'عبر LM7805 مخفي', 'With a hidden LM7805'), t('En mesurant la tension réfléchie sur l’enroulement auxiliaire (PSR)', 'بقياس الجهد المنعكس عبر الملف المساعد (PSR)', 'By sensing reflected voltage on the auxiliary winding (PSR)'), t('Elle ne régule pas', 'لا تنظم أصلاً', 'It does not regulate')],
      correctIndex: 1,
      explanation: t('La régulation côté primaire (PSR) lit la tension réfléchie proportionnelle à `V_out + V_F` pendant la conduction de `D3`.', 'تقرأ تقنية PSR الجهد المنعكس المتناسب مع جهد الخرج.', 'PSR senses the reflected voltage proportional to `V_out + V_F` while `D3` conducts.'),
    },
    teacherNote: t('Insister sur la différence de taille avec le transformateur 50 Hz : même puissance, mais volume 10× plus petit grâce à 65 kHz.', 'إبراز فرق الحجم مقارنة بالمحوّل 50 Hz لنفس القدرة.', 'Highlight the ~10× size reduction vs a 50 Hz transformer at the exact same 5 W output.'),
  },

  // ------------------------------------------------------------------ 4 · D3, R6, C2, CY1
  {
    id: 4,
    slug: 'minifly-sec',
    pageRef: 'Cas 4 · Secondaire (D3, R6, C2)',
    title: t('Sortie basse tension : diode D3, résistance R6, C2 et sécurité CY1', 'الخرج الثانوي: D3 وR6 وC2 ومكثّف الأمان CY1', 'Secondary Output: D3, R6, C2 & Safety Cap CY1'),
    subtitle: t(
      'Côté secondaire, on retrouve la diode rapide `D3` et la résistance de précharge `R6`, juste à côté du condensateur vert `C2` et du disque bleu `CY1`.',
      'في جهة الثانوي نجد دايود شوتكي `D3` ومقاومة الحمل الأدنى `R6` بجانب المكثّف الأخضر `C2` والقرص الأزرق `CY1`.',
      'On the secondary side sit fast diode `D3` and preload resistor `R6`, right next to green cap `C2` and blue disc `CY1`.'
    ),
    analogyTitle: t('Le clapet rapide et la soupape anti-emballage', 'الصمّام السريع ومقاومة الاستقرار', 'Fast Valve & Anti-Float Bleed'),
    analogyText: t(
      'Trois rôles complémentaires à droite de `T1` :\n\n- **`D3`** : diode rapide/Schottky qui laisse passer les impulsions de $65\\,\\text{kHz}$ vers `C2`.\n- **`R6`** : petite charge permanente qui évite au `5 V` de grimper à vide.\n- **`CY1`** (bleu) : referme le chemin des parasites haute fréquence sans laisser passer le $50\\,\\text{Hz}$.',
      'ثلاثة أدوار متكاملة: `D3` لتقويم نبضات 65 kHz، `R6` لمنع ارتفاع الجهد عند اللاحمل، و`CY1` الأزرق لتقليل التشويش بأمان.',
      'Three roles on the right: `D3` rectifies 65 kHz pulses into `C2`, `R6` bleeds excess energy so no-load stays at 5 V, and blue `CY1` shunts EMI safely.'
    ),
    theory: [
      {
        fr: "### Pourquoi une diode rapide (`D3`) et non une 1N4007 ?\nUne diode classique `1N4007` met plusieurs microsecondes à se bloquer : à $65\\,\\text{kHz}$ (période $15\\,\\mu\\text{s}$), elle chaufferait et détruirait le module ! On utilise une diode rapide ou **Schottky** (`SS34`, $V_F \\approx 0{,}45\\,\\text{V}$).",
        ar: "### لماذا دايود شوتكي سريع (`D3`) وليس 1N4007؟\nالدايود العادي بطيء جداً عند $65\\,\\text{kHz}$؛ لذلك نستخدم شوتكي سريع بهبوط $0.45\\,\\text{V}$.",
        en: "### Why a fast Schottky diode (`D3`) instead of 1N4007?\nA slow `1N4007` takes microseconds to recover — at $65\\,\\text{kHz}$ ($15\\,\\mu\\text{s}$ period) it would overheat immediately. A Schottky like `SS34` ($V_F \\approx 0.45\\,\\text{V}$) switches fast and cool.",
      },
      {
        fr: "### À quoi sert `R6` juste sous `D3` ?\nÀ vide (`I_out = 0`), les petits pics de fuite chargent progressivement `C2` au-dessus de `5 V`. La résistance **`R6`** ($1\\text{–}2{,}2\\,\\text{k}\\Omega$) consomme environ $3\\,\\text{mA}$ pour stabiliser la sortie.",
        ar: "### ما فائدة `R6` أسفل `D3`؟\nعند اللاحمل تمتص `R6` بضعة ملي أمبير فتمنع ارتفاع الخرج فوق `5 V`.",
        en: "### Why is `R6` right beneath `D3`?\nAt no load, tiny leakage pulses gradually pump `C2` above 5 V. Bleed resistor **`R6`** (~$1\\text{–}2.2\\,\\text{k}\\Omega$) draws ~3 mA to hold 5.0 V steady.",
      },
    ],
    formula: '$\\Delta V_{out} \\approx \\dfrac{I_{out}\\,D}{f_{sw}\\,C_2} + I_{sec,pk}\\cdot ESR$',
    formulaVars: VARS,
    examples: [
      {
        id: 'mf4-d3',
        pageRef: 'Ex. 4.1',
        title: t('Impulsions triangulaires dans D3 à 0,6 A', 'نبضات مثلثية في D3 عند 0,6 A', 'Triangular pulses in D3 at 0.6 A'),
        summary: t('Le courant `i_D3` retombe exactement à zéro avant le cycle suivant : c’est la signature du mode DCM.', 'يهبط تيار `i_D3` إلى الصفر قبل النبضة التالية.', '`i_D3` returns all the way to zero before the next cycle — classic DCM signature.'),
        howItWorks: t('1. Comparez `i_D3` (bleu) et `V_out` (vert) quasi plat à `5,00 V`.', '1. قارنوا `i_D3` مع الخرج الأخضر الثابت عند 5,00 V.', '1. Compare blue `i_D3` pulses with steady green `5.00 V`.'),
        components: ['D3 Schottky', 'C2 470 µF', 'R6 1,5 kΩ'],
      },
      {
        id: 'mf4-light',
        pageRef: 'Ex. 4.2',
        title: t('Faible charge 0,05 A (R6 veille)', 'حمل خفيف 0,05 A', 'Light load 0.05 A (R6 working)'),
        summary: t('Les impulsions deviennent minuscules mais `R6` maintient la sortie pile à `5,00 V`.', 'تبقي `R6` الجهد عند `5,00 V` حتى مع حمل خفيف.', 'Pulses shrink while `R6` keeps the rail pinned at `5.00 V`.'),
        howItWorks: t('1. Essayez ensuite la panne **« R6 coupée »** pour voir le `5 V` dériver vers `6,8 V` !', '1. جرّبوا عطل «R6 مقطوعة» لتروا ارتفاع الجهد!', '1. Try the **“R6 open”** fault next to see output drift up to `6.8 V`!'),
        components: ['R6'],
      },
      {
        id: 'mf4-limit',
        pageRef: 'Ex. 4.3',
        title: t('Surcharge 1,2 A à 115 V~', 'حمل زائد 1,2 A عند 115 V~', 'Overload 1.2 A at 115 V~'),
        summary: t('Quand `D + D_démag` atteint la limite DCM, la sortie s’effondre volontairement en limitation de puissance.', 'عند بلوغ حد القدرة يهبط الخرج لحماية الدارة.', 'When `D + D_demag` hits the DCM limit, output folds back to protect the core.'),
        howItWorks: t('1. Regardez la carte `Sortie 5 V (C2)` baisser sous `5 V`.', '1. راقبوا هبوط الخرج تحت 5 V.', '1. Watch `5 V output` sag below 5 V.'),
        components: ['T1', 'U1 PSR'],
      },
    ],
    prediction: {
      question: t('Quel est le rôle du disque céramique bleu **`CY1`** placé entre primaire et secondaire ?', 'ما دور القرص الأزرق **`CY1`** بين الابتدائي والثانوي؟', 'What is the job of the blue ceramic disc **`CY1`** between primary and secondary?'),
      options: [t('Alimenter le secondaire en 50 Hz', 'تغذية الثانوي بـ 50 Hz', 'Feed 50 Hz power to secondary'), t('Évacuer les parasites HF (EMI) tout en assurant l’isolation de sécurité', 'تفريغ التشويش عالي التردّد مع ضمان العزل الآمن', 'Bypass HF EMI while keeping safety isolation'), t('Remplacer le pont redresseur', 'العمل بدل القنطرة', 'Replace the bridge rectifier')],
      correctIndex: 1,
      explanation: t('Un condensateur de classe Y1 est conçu pour relier primaire et secondaire sans jamais se mettre en court-circuit, afin de réduire le bruit HF.', 'صُمّم مكثّف Y1 لتقليل التشويش بأمان دون خطر قصر.', 'A Class-Y1 safety cap bridges primary to secondary to shunt HF EMI while failing open-safe.'),
    },
    teacherNote: t('Bien rappeler de ne JAMAIS remplacer un condensateur Y1 bleu par un condensateur céramique ordinaire : c’est une barrière vitale contre le 220 V.', 'لا يُستبدل مكثّف Y1 الأزرق بمكثّف عادي أبداً لأنه حاجز أمان حيوي.', 'Stress never to replace a blue Y1 safety cap with an ordinary ceramic capacitor.'),
  },

  // ------------------------------------------------------------------ 5 · Comparaison & Pannes
  {
    id: 5,
    slug: 'minifly-compare',
    pageRef: 'Cas 5 · Rendement & Pannes',
    title: t('Comparer au linéaire 50 Hz et dépanner C1, D3, R6', 'المقارنة بالتغذية الخطية وتشخيص الأعطال', 'Comparing vs 50 Hz Linear & Fixing C1, D3, R6'),
    subtitle: t(
      'Le rendement du mini-module Flyback (~75 %) écrase celui du linéaire LM7805 (~34 %) — et nous allons diagnostiquer les 3 pannes les plus courantes de la carte.',
      'مردود Flyback (~75 %) يفوق بكثير التغذية الخطية (~34 %)، وسنشخّص الأعطال الثلاثة الأكثر شيوعاً.',
      'The mini Flyback’s ~75% efficiency crushes the LM7805 linear supply’s ~34% — and we’ll diagnose the board’s 3 most common faults.'
    ),
    analogyTitle: t('Même 5 V, deux philosophies', 'نفس الـ 5 V، فلسفتان مختلفتان', 'Same 5 V, Two Philosophies'),
    analogyText: t(
      'Choisir entre les deux cas pratiques :\n\n- **Linéaire 220 V / 5 V** (cas 14) : lourd et chaud (~34 %), mais silence électrique parfait pour l’audio et les mesures sensibles.\n- **Mini-Flyback** (cas 15) : minuscule, léger et sobre (~75 %), idéal pour chargeurs USB et appareils domestiques.',
      'الخطي: ثقيل وحارّ لكن هادئ جداً. Flyback: صغير وفعّال ومثالي للشواحن.',
      'Linear: heavy & warm (~34%) but dead quiet for audio/precision. Mini-Flyback: tiny, cool & efficient (~75%) for chargers and gadgets.'
    ),
    theory: [
      {
        fr: "### Les 3 pannes classiques de cette carte\n1. **`C1` bleu sec (400 V)** : perte de capacité → énorme ondulation 100 Hz sur le bus HV, ronflement et clignotement.\n2. **`D3` coupée** (ou en court-circuit) : sortie à `0,00 V` alors que `C1` est toujours chargé à `310 V`.\n3. **`R6` coupée** : la sortie monte au-dessus de `5 V` à vide (risque pour l’appareil branché !).",
        ar: "### الأعطال الثلاثة الأكثر شيوعاً\n1. جفاف `C1` الأزرق.\n2. انقطاع `D3` (0 V في الخرج مع وجود 310 V على `C1`).\n3. انقطاع `R6` (ارتفاع الجهد فوق 5 V عند اللاحمل).",
        en: "### The 3 classic faults on this board\n1. **Dry blue `C1` (400 V)**: huge 100 Hz HV ripple, hum and flickering.\n2. **Open `D3`**: `0.00 V` output even though `C1` still holds `310 V`.\n3. **Open `R6`**: output floats above `5 V` at light load.",
      },
    ],
    formula: '$\\eta_{\\text{Flyback}} \\approx 72\\text{–}80\\,\\% \\quad \\gg \\quad \\eta_{\\text{LM7805}} \\approx 30\\text{–}40\\,\\%$',
    formulaVars: VARS,
    examples: [
      {
        id: 'mf5-eff',
        pageRef: 'Ex. 5.1',
        title: t('Duel rendement : Flyback vs LM7805', 'مقارنة المردود: Flyback مقابل LM7805', 'Efficiency duel: Flyback vs LM7805'),
        summary: t('La courbe verte (Flyback) reste largement au-dessus de la courbe orange pointillée (linéaire) sur toute la plage.', 'يتفوّق المنحنى الأخضر على البرتقالي عبر كامل المدى.', 'The green Flyback curve stays roughly double the dashed orange linear curve across the entire load range.'),
        howItWorks: t('1. À `0,6 A`, le Flyback ne perd qu’environ `1 W` contre plus de `5 W` dans un LM7805 !', '1. عند `0,6 A` يبدّد Flyback نحو `1 W` فقط مقابل أكثر من `5 W`!', '1. At `0.6 A`, Flyback wastes ~`1 W` vs over `5 W` in an LM7805!'),
        components: ['U1 PSR', 'T1'],
      },
      {
        id: 'mf5-c1',
        pageRef: 'Ex. 5.2',
        title: t('Panne 1 : condensateur bleu C1 sec', 'العطل 1: جفاف المكثّف الأزرق C1', 'Fault 1: dried-out blue C1'),
        summary: t('La capacité chute à $1\\,\\mu\\text{F}$ : le bus $310\\,\\text{V}$ plonge violemment toutes les $10\\,\\text{ms}$.', 'يهبط خط 310 V بشدّة كل 10 ms.', 'Capacity falls to $1\\,\\mu\\text{F}$: the $310\\,\\text{V}$ bus plunges violently every $10\\,\\text{ms}$.'),
        howItWorks: t('1. Observez les creux profonds sur `V_C1 (400 V)`.', '1. راقبوا الهبوط العميق على `V_C1`.', '1. Watch the deep troughs on `V_C1 (400 V)`.'),
        components: ['C1 400 V (sec)'],
      },
      {
        id: 'mf5-d3',
        pageRef: 'Ex. 5.3',
        title: t('Panne 2 : diode D3 coupée (0 V sortie)', 'العطل 2: دايود D3 مقطوع', 'Fault 2: open D3 (0 V output)'),
        summary: t('Sortie morte à `0,00 V` alors que le bus primaire est parfaitement alimenté à `310 V`.', 'خرج ميت رغم وجود 310 V على الابتدائي.', 'Dead `0.00 V` output even though the primary bus sits at `310 V`.'),
        howItWorks: t('1. Sur le schéma, `D3` est marquée `✕` et `i_D3` reste plat à zéro.', '1. يبقى `i_D3` صفراً تماماً.', '1. `i_D3` stays flat at zero on the scope.'),
        components: ['D3 (coupée)'],
      },
      {
        id: 'mf5-r6',
        pageRef: 'Ex. 5.4',
        title: t('Panne 3 : résistance R6 coupée (surtension)', 'العطل 3: مقاومة R6 مقطوعة', 'Fault 3: open R6 (over-voltage)'),
        summary: t('À faible charge (`0,05 A`), la sortie dérive à `6,2 V` au lieu de `5,00 V`.', 'عند الحمل الخفيف يرتفع الخرج فوق `5 V`.', 'At light load (`0.05 A`), the output floats up to `6.2 V` instead of `5.00 V`.'),
        howItWorks: t('1. Vérifiez `Sortie 5 V (C2)` passant au rouge.', '1. لاحظوا تحوّل قراءة الخرج إلى الأحمر.', '1. Check `5 V output` turning red.'),
        components: ['R6 (coupée)'],
      },
    ],
    prediction: {
      question: t('Sur cette carte, `C1` affiche bien `310 V` DC, mais la sortie est à `0,00 V`. Quel composant côté secondaire vérifier en premier ?', 'يوجد `310 V` على `C1` لكن الخرج `0,00 V`. ما أوّل مكوّن نفحصه في الثانوي؟', '`C1` reads a healthy `310 V` DC, yet the output is `0.00 V`. Which secondary part do you check first?'),
      options: [t('La diode D3', 'الدايود D3', 'Diode D3'), t('La couleur du ruban rouge', 'لون الشريط الأحمر', 'The red tape color'), t('Le condensateur CY1', 'المكثّف CY1', 'Capacitor CY1')],
      correctIndex: 0,
      explanation: t('Une diode `D3` coupée (ou un condensateur `C2` en court-circuit) empêche toute énergie d’apparaître sur `+ / −`.', 'انقطاع `D3` يمنع وصول أي جهد إلى الخرج.', 'An open `D3` (or shorted `C2`) blocks any energy from appearing across `+ / −`.'),
    },
    teacherNote: t('Faire toujours tester `D3` hors tension en mode diode après avoir déchargé `C1` !', 'فحص `D3` بوضع الدايود بعد تفريغ `C1`.', 'Always test `D3` in diode mode after powering off and discharging `C1`.'),
  },
];
