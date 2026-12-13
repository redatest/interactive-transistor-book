import { BiText, ChapterDef } from '../types';
import { createDefaultDmParams, DmSimParams } from '../utils/dimmerPhysics';

const t = (fr: string, ar: string, en: string): BiText => ({ fr, ar, en });

/** Préréglage du banc pour chaque exemple du cas « gradateur à triac ». */
export function buildDmParams(chapterId: number, exampleId?: string): DmSimParams {
  const ex = exampleId ?? '';
  const d = (id: string, o: Partial<DmSimParams> = {}) => createDefaultDmParams({ chapterId, exampleId: id, ...o });
  switch (chapterId) {
    case 1:
      if (ex === 'dm1-full') return d(ex, { pot: 0 });
      if (ex === 'dm1-low') return d(ex, { pot: 0.9, probe: 'triac' });
      return d('dm1-half', { pot: 0.5 });
    case 2:
      if (ex === 'dm2-single') return d(ex, { pot: 1, net: 'single', probe: 'trigger' });
      if (ex === 'dm2-double') return d(ex, { pot: 1, probe: 'trigger' });
      return d('dm2-trigger', { pot: 0.5, probe: 'trigger' });
    case 3:
      if (ex === 'dm3-full') return d(ex, { load: 'fan', power: 60, pot: 0, probe: 'triac' });
      if (ex === 'dm3-snubber') return d(ex, { load: 'fan', power: 60, pot: 0.4, probe: 'triac' });
      return d('dm3-fan', { load: 'fan', power: 60, pot: 0.4 });
    case 4:
      if (ex === 'dm4-1kw') return d(ex, { power: 1000, pot: 0 });
      if (ex === 'dm4-choke') return d(ex, { power: 1000, pot: 0.5 });
      return d('dm4-harm', { pot: 0.5, probe: 'spectrum' });
    case 5:
      if (ex === 'dm5-cdry') return d(ex, { pot: 1, fault: 'c-dry' });
      if (ex === 'dm5-snub') return d(ex, { load: 'fan', power: 60, pot: 0.4, fault: 'snub-open', probe: 'triac' });
      return d('dm5-short', { pot: 0.7, fault: 'triac-short' });
    default:
      return d('dm1-half', { pot: 0.5 });
  }
}

const VARS = [
  { symbol: '$\\alpha$', meaning: t('Angle d’amorçage, compté depuis le passage par zéro', 'زاوية القدح محسوبة من المرور بالصفر', 'Firing angle, counted from the zero crossing'), unit: '$0 \\dots 180°$' },
  { symbol: '$V$', meaning: t('Tension efficace du secteur', 'الجهد الفعّال للشبكة', 'Mains RMS voltage'), unit: '$230\\,\\text{V}$' },
  { symbol: '$P_{max}$', meaning: t('Puissance de la charge en pleine onde', 'قدرة الحمل بالموجة الكاملة', 'Load power at full wave'), unit: '$\\text{W}$' },
  { symbol: '$V_{BO}$', meaning: t('Tension de retournement du DIAC DB3', 'جهد انقلاب DIAC ‏DB3', 'DB3 DIAC breakover voltage'), unit: '$32\\,\\text{V}$' },
];

export const DM_CHAPTERS: ChapterDef[] = [
  // ------------------------------------------------------------------ 1 · Découpage de phase
  {
    id: 1,
    slug: 'dimmer-phase',
    pageRef: 'Cas 1 · Découpage de phase',
    title: t('Le découpage de phase', 'تقطيع الطور', 'Phase-Angle Control'),
    subtitle: t(
      'Un variateur mural 230 V pour lampe halogène de $500\\,\\text{W}$ : un triac BTA16-600 ne laisse passer chaque alternance qu’à partir de l’angle $\\alpha$. Plus $\\alpha$ est grand, moins la lampe reçoit de puissance.',
      'مغيّر إضاءة جداري 230 V لمصباح هالوجين $500\\,\\text{W}$: لا يمرّر الترياك BTA16-600 كل نصف موجة إلا ابتداءً من الزاوية $\\alpha$. كلما كبرت $\\alpha$ قلّت القدرة التي يتلقّاها المصباح.',
      'A 230 V wall dimmer for a $500\\,\\text{W}$ halogen lamp: a BTA16-600 triac lets each half-cycle through only from angle $\\alpha$ onwards. The larger $\\alpha$, the less power the lamp receives.'
    ),
    analogyTitle: t('Le portier qui ouvre en retard', 'البوّاب الذي يفتح متأخّراً', 'The Late Doorman'),
    analogyText: t(
      'À chaque demi-période, une foule se présente à une porte.\n\n- Le portier (le triac) n’ouvre qu’après un certain délai (l’angle $\\alpha$).\n- Une fois ouverte, la porte reste ouverte jusqu’à ce que la foule soit passée (le courant s’annule).\n- Plus il ouvre tard, moins de monde passe : la lampe éclaire moins.',
      'في كل نصف دور يتقدّم جمهور إلى باب.\n\n- لا يفتح البوّاب (الترياك) إلا بعد تأخير معيّن (الزاوية $\\alpha$).\n- وما إن يُفتح الباب حتى يبقى مفتوحاً إلى أن يمرّ الجمهور (ينعدم التيار).\n- كلما فتح متأخّراً مرّ عدد أقلّ: يضيء المصباح أقلّ.',
      'Every half-period, a crowd arrives at a door.\n\n- The doorman (the triac) only opens after a certain delay (angle $\\alpha$).\n- Once open, the door stays open until the crowd has passed (the current reaches zero).\n- The later he opens, the fewer get through: the lamp gives less light.'
    ),
    theory: [
      {
        fr: "### Couper le début de chaque alternance\nLe triac est un interrupteur bidirectionnel **à verrouillage** :\n\n- il reste bloqué tant que sa gâchette ne reçoit pas d’impulsion ;\n- une impulsion à l’angle $\\alpha$ le rend passant ;\n- il se bloque seul quand le courant s’annule, à la fin de l’alternance.\n\nLa charge reçoit donc des « morceaux » de sinusoïde, de $\\alpha$ à $180°$, puis de $180° + \\alpha$ à $360°$.\n\n[Exemple : $\\alpha = 89°$ sur la lampe de $500\\,\\text{W}$ : $254\\,\\text{W}$, $164\\,\\text{V}$ efficaces.]\n\n[À retenir : le triac ne règle pas une tension, il choisit **quand** commencer à conduire.]",
        ar: "### قطع بداية كل نصف موجة\nالترياك قاطع ثنائي الاتجاه **ذو قفل**:\n\n- يبقى محجوباً ما دامت بوابته لا تتلقّى نبضة؛\n- تجعله نبضة عند الزاوية $\\alpha$ موصلاً؛\n- ينحجب وحده حين ينعدم التيار في نهاية نصف الموجة.\n\nفيتلقّى الحمل «قطعاً» من الجيب من $\\alpha$ إلى $180°$ ثم من $180° + \\alpha$ إلى $360°$.\n\n[مثال : ‏$\\alpha = 89°$ على مصباح $500\\,\\text{W}$: ‏$254\\,\\text{W}$ و$164\\,\\text{V}$ فعّالة.]\n\n[للتذكّر : لا يضبط الترياك جهداً بل يختار **متى** يبدأ بالتوصيل.]",
        en: "### Cutting the start of each half-cycle\nThe triac is a bidirectional **latching** switch:\n\n- it stays off as long as its gate receives no pulse;\n- a pulse at angle $\\alpha$ turns it on;\n- it turns itself off when the current reaches zero, at the end of the half-cycle.\n\nThe load therefore receives “slices” of sine wave, from $\\alpha$ to $180°$, then from $180° + \\alpha$ to $360°$.\n\n[Example : $\\alpha = 89°$ on the $500\\,\\text{W}$ lamp: $254\\,\\text{W}$, $164\\,\\text{V}$ RMS.]\n\n[Key point : the triac does not regulate a voltage, it chooses **when** to start conducting.]",
      },
      {
        fr: "### La loi de puissance\nSur une charge résistive :\n\n$\\dfrac{P}{P_{max}} = 1 - \\dfrac{\\alpha}{\\pi} + \\dfrac{\\sin 2\\alpha}{2\\pi}$.\n\nLa relation n’est pas linéaire :\n\n- de $0$ à $45°$, la puissance baisse à peine ($91\\,\\%$ à $45°$) ;\n- autour de $90°$, elle est divisée par deux ;\n- au-delà de $140°$, il ne reste que quelques pour cent.\n\nLimite du modèle : un filament réel voit sa résistance baisser quand il refroidit ; ici, la lampe est une résistance fixe.\n\n[À retenir : $\\alpha = 90°$ donne la moitié de la puissance, pas la moitié de la tension.]",
        ar: "### قانون القدرة\nعلى حمل مقاوم:\n\n$\\dfrac{P}{P_{max}} = 1 - \\dfrac{\\alpha}{\\pi} + \\dfrac{\\sin 2\\alpha}{2\\pi}$.\n\nالعلاقة غير خطية:\n\n- من $0$ إلى $45°$ لا تكاد القدرة تنخفض ($91\\,\\%$ عند $45°$)؛\n- حول $90°$ تُقسَم على اثنين؛\n- بعد $140°$ لا يبقى إلا بضعة بالمئة.\n\nحدود النموذج: تنخفض مقاومة الفتيل الحقيقي حين يبرد؛ وهنا المصباح مقاومة ثابتة.\n\n[للتذكّر : ‏$\\alpha = 90°$ تعطي نصف القدرة لا نصف الجهد.]",
        en: "### The power law\nOn a resistive load:\n\n$\\dfrac{P}{P_{max}} = 1 - \\dfrac{\\alpha}{\\pi} + \\dfrac{\\sin 2\\alpha}{2\\pi}$.\n\nThe relationship is not linear:\n\n- from $0$ to $45°$, power barely drops ($91\\,\\%$ at $45°$);\n- around $90°$, it is halved;\n- beyond $140°$, only a few percent remain.\n\nModel limit: a real filament’s resistance falls as it cools; here the lamp is a fixed resistor.\n\n[Key point : $\\alpha = 90°$ gives half the power, not half the voltage.]",
      },
    ],
    formula: '$\\dfrac{P}{P_{max}} = 1 - \\dfrac{\\alpha}{\\pi} + \\dfrac{\\sin 2\\alpha}{2\\pi}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'dm1-half',
        pageRef: 'Ex. 1.1',
        title: t('Mi-course : α = 89°', 'منتصف المسار: α = 89°', 'Mid-Travel: α = 89°'),
        summary: t(
          'Potentiomètre à mi-course : $254\\,\\text{W}$ sur $500$, soit $51\\,\\%$.',
          'المقاومة المتغيّرة في منتصف مسارها: ‏$254\\,\\text{W}$ من $500$، أي $51\\,\\%$.',
          'Pot at mid-travel: $254\\,\\text{W}$ of $500$, i.e. $51\\,\\%$.'
        ),
        howItWorks: t(
          '1. La formule donne $1 - 89/180 + \\sin(178°)/2\\pi = 0{,}51$.\n2. La tension efficace sur la lampe tombe à $164\\,\\text{V}$, le courant à $1{,}55\\,\\text{A}$.\n3. Sur l’oscilloscope « Charge », la courbe orange ne démarre qu’au sommet de chaque alternance.',
          '1. تعطي الصيغة $1 - 89/180 + \\sin(178°)/2\\pi = 0.51$.\n2. ينخفض الجهد الفعّال على المصباح إلى $164\\,\\text{V}$ والتيار إلى $1.55\\,\\text{A}$.\n3. على راسم «الحمل» لا يبدأ المنحنى البرتقالي إلا عند قمّة كل نصف موجة.',
          '1. The formula gives $1 - 89/180 + \\sin(178°)/2\\pi = 0.51$.\n2. The lamp’s RMS voltage falls to $164\\,\\text{V}$, the current to $1.55\\,\\text{A}$.\n3. On the “Load” scope, the orange curve only starts at the peak of each half-cycle.'
        ),
        components: ['BTA16-600', 'DB3', 'P1 220 kΩ'],
      },
      {
        id: 'dm1-full',
        pageRef: 'Ex. 1.2',
        title: t('Pleine lumière', 'إضاءة كاملة', 'Full Brightness'),
        summary: t(
          'Potentiomètre en butée : $\\alpha = 18°$, $493\\,\\text{W}$, soit $99\\,\\%$.',
          'المقاومة المتغيّرة في حدّها: ‏$\\alpha = 18°$، ‏$493\\,\\text{W}$ أي $99\\,\\%$.',
          'Pot at its stop: $\\alpha = 18°$, $493\\,\\text{W}$, i.e. $99\\,\\%$.'
        ),
        howItWorks: t(
          '- Le DIAC a besoin de $32\\,\\text{V}$ : il ne peut pas s’amorcer à $0°$, d’où un $\\alpha$ minimal.\n- Les $18°$ perdus ne coûtent que $1\\,\\%$ de puissance : le début de l’alternance porte très peu d’énergie.\n- La résistance $R_1 = 3{,}3\\,\\text{k}\\Omega$ en série avec le potentiomètre fixe cette butée.',
          '- يحتاج DIAC إلى $32\\,\\text{V}$: لا يمكنه القدح عند $0°$، ومن هنا $\\alpha$ دنيا.\n- لا تكلّف الدرجات الـ $18$ الضائعة إلا $1\\,\\%$ من القدرة: بداية نصف الموجة تحمل طاقة ضئيلة جداً.\n- المقاومة $R_1 = 3.3\\,\\text{k}\\Omega$ على التوالي مع المقاومة المتغيّرة تثبّت هذا الحدّ.',
          '- The DIAC needs $32\\,\\text{V}$: it cannot fire at $0°$, hence a minimum $\\alpha$.\n- The $18°$ lost cost only $1\\,\\%$ of power: the start of the half-cycle carries very little energy.\n- The $R_1 = 3.3\\,\\text{k}\\Omega$ resistor in series with the pot sets this stop.'
        ),
        components: ['R1 3,3 kΩ'],
      },
      {
        id: 'dm1-low',
        pageRef: 'Ex. 1.3',
        title: t('Veilleuse : α = 143°', 'إضاءة خافتة: α = 143°', 'Night-Light: α = 143°'),
        summary: t(
          '$26\\,\\text{W}$ seulement ($5\\,\\%$) : le triac bloque presque toute l’alternance.',
          '$26\\,\\text{W}$ فقط ($5\\,\\%$): يحجب الترياك معظم نصف الموجة.',
          'Only $26\\,\\text{W}$ ($5\\,\\%$): the triac blocks almost the whole half-cycle.'
        ),
        howItWorks: t(
          '- Sur la sonde « Triac », $v_T$ suit le secteur jusqu’à $143°$, puis tombe à $\\approx 1\\,\\text{V}$.\n- Le courant ne circule que pendant les $37°$ restants.\n- Le facteur de puissance chute à $0{,}23$ : le courant arrive tard, en pointes étroites.',
          '- على مسبار «الترياك» يتبع $v_T$ الشبكة حتى $143°$ ثم يسقط إلى $\\approx 1\\,\\text{V}$.\n- لا يمرّ التيار إلا خلال الدرجات الـ $37$ المتبقية.\n- ينخفض عامل القدرة إلى $0.23$: يصل التيار متأخّراً في نبضات ضيّقة.',
          '- On the “Triac” probe, $v_T$ follows the mains until $143°$, then drops to $\\approx 1\\,\\text{V}$.\n- Current flows only during the remaining $37°$.\n- The power factor falls to $0.23$: the current arrives late, in narrow spikes.'
        ),
        components: ['α 143°', 'PF 0,23'],
      },
    ],
    prediction: {
      question: t(
        'Avec $\\alpha = 90°$ sur une lampe, la puissance vaut…',
        'مع $\\alpha = 90°$ على مصباح، تساوي القدرة…',
        'With $\\alpha = 90°$ on a lamp, the power is…'
      ),
      options: [t('environ 25 %', 'نحو 25 %', 'about 25 %'), t('environ 50 %', 'نحو 50 %', 'about 50 %'), t('environ 71 %', 'نحو 71 %', 'about 71 %')],
      correctIndex: 1,
      explanation: t(
        'À $90°$, on garde exactement la seconde moitié de chaque alternance, qui porte la moitié de l’énergie : $1 - 1/2 + 0 = 0{,}5$. La tension efficace, elle, vaut $\\sqrt{0{,}5} = 71\\,\\%$.',
        'عند $90°$ نحتفظ بالنصف الثاني من كل نصف موجة تماماً، وهو يحمل نصف الطاقة: $1 - 1/2 + 0 = 0.5$. أمّا الجهد الفعّال فيساوي $\\sqrt{0.5} = 71\\,\\%$.',
        'At $90°$ we keep exactly the second half of each half-cycle, which carries half the energy: $1 - 1/2 + 0 = 0.5$. The RMS voltage, on the other hand, is $\\sqrt{0.5} = 71\\,\\%$.'
      ),
    },
    teacherNote: t(
      'Sécurité : tout le montage est au potentiel du secteur, potentiomètre compris. Mesures à l’oscilloscope uniquement avec sonde différentielle ou transformateur d’isolement.',
      'سلامة: الدارة كلها بجهد الشبكة بما فيها المقاومة المتغيّرة. القياس بالراسم فقط بمسبار تفاضلي أو محوّل عزل.',
      'Safety: the whole circuit is at mains potential, pot included. Scope measurements only with a differential probe or an isolation transformer.'
    ),
  },
  // ------------------------------------------------------------------ 2 · Déclenchement
  {
    id: 2,
    slug: 'dimmer-trigger',
    pageRef: 'Cas 2 · Réseau de déclenchement',
    title: t('Le réseau de déclenchement RC + DIAC', 'شبكة القدح RC + DIAC', 'The RC + DIAC Trigger Network'),
    subtitle: t(
      'Le potentiomètre et un condensateur retardent une copie de la tension secteur. Quand elle atteint $32\\,\\text{V}$, le DIAC DB3 bascule et envoie une impulsion dans la gâchette. Un **double** réseau RC étend la plage de réglage.',
      'تؤخّر المقاومة المتغيّرة ومكثّف نسخة من جهد الشبكة. حين تبلغ $32\\,\\text{V}$ ينقلب DIAC ‏DB3 ويرسل نبضة إلى البوابة. وتوسّع شبكة RC **مزدوجة** مجال الضبط.',
      'The pot and a capacitor delay a copy of the mains voltage. When it reaches $32\\,\\text{V}$, the DB3 DIAC breaks over and sends a pulse into the gate. A **double** RC network widens the adjustment range.'
    ),
    analogyTitle: t('Le seau qui bascule', 'الدلو الذي ينقلب', 'The Tipping Bucket'),
    analogyText: t(
      'Un seau se remplit par un robinet (le potentiomètre) et bascule d’un coup quand il est plein (le DIAC).\n\n- Robinet ouvert : le seau bascule tôt dans l’alternance.\n- Robinet presque fermé : il bascule tard, ou jamais.\n- Le basculement est brutal : une impulsion nette, pas un filet d’eau.',
      'يمتلئ دلو من صنبور (المقاومة المتغيّرة) وينقلب دفعة واحدة حين يمتلئ (DIAC).\n\n- صنبور مفتوح: ينقلب الدلو مبكّراً في نصف الموجة.\n- صنبور شبه مغلق: ينقلب متأخّراً أو لا ينقلب أبداً.\n- الانقلاب مفاجئ: نبضة واضحة لا خيط ماء.',
      'A bucket fills from a tap (the pot) and tips over all at once when full (the DIAC).\n\n- Tap open: the bucket tips early in the half-cycle.\n- Tap nearly closed: it tips late, or never.\n- The tipping is abrupt: a clean pulse, not a trickle.'
    ),
    theory: [
      {
        fr: "### Retard et atténuation du réseau RC\nLe réseau est branché **aux bornes du triac**. Tant que le triac est bloqué, il voit le secteur ; dès qu’il conduit, il ne voit plus que $\\approx 1\\,\\text{V}$.\n\nUn seul réseau $R_a C$ retarde la tension de $\\varphi = \\arctan(\\omega R_a C)$, mais il l’**atténue** aussi d’un facteur $\\sqrt{1 + (\\omega R_a C)^2}$. Pour un grand retard, l’amplitude devient trop faible pour atteindre $32\\,\\text{V}$.\n\n[Exemple : réseau simple, potentiomètre en butée basse : $\\alpha$ ne dépasse pas $95°$, la lampe garde $44\\,\\%$ de sa puissance.]\n\n[À retenir : un RC simple ne sait pas à la fois retarder beaucoup et garder assez d’amplitude.]",
        ar: "### تأخير شبكة RC وتوهينها\nالشبكة موصولة **على طرفي الترياك**. ما دام الترياك محجوباً ترى الشبكة؛ وما إن يوصل لا ترى إلا $\\approx 1\\,\\text{V}$.\n\nتؤخّر شبكة $R_a C$ واحدة الجهد بمقدار $\\varphi = \\arctan(\\omega R_a C)$ لكنها **توهّنه** أيضاً بعامل $\\sqrt{1 + (\\omega R_a C)^2}$. ولتأخير كبير تصير السعة أضعف من أن تبلغ $32\\,\\text{V}$.\n\n[مثال : شبكة بسيطة والمقاومة المتغيّرة في أقصاها: لا تتجاوز $\\alpha$ ‏$95°$ ويحتفظ المصباح بـ $44\\,\\%$ من قدرته.]\n\n[للتذكّر : لا تستطيع RC البسيطة أن تؤخّر كثيراً وتحتفظ بسعة كافية في آن واحد.]",
        en: "### Delay and attenuation of the RC network\nThe network is connected **across the triac**. While the triac is off, it sees the mains; as soon as it conducts, it sees only $\\approx 1\\,\\text{V}$.\n\nA single $R_a C$ network delays the voltage by $\\varphi = \\arctan(\\omega R_a C)$, but it also **attenuates** it by a factor $\\sqrt{1 + (\\omega R_a C)^2}$. For a large delay the amplitude becomes too small to reach $32\\,\\text{V}$.\n\n[Example : single network, pot at its low stop: $\\alpha$ does not exceed $95°$, the lamp keeps $44\\,\\%$ of its power.]\n\n[Key point : a single RC cannot both delay a lot and keep enough amplitude.]",
      },
      {
        fr: "### Le double réseau RC\nUn second étage $R_2 = 10\\,\\text{k}\\Omega$, $C_2 = 47\\,\\text{nF}$ prend la tension de $C_1$ et la retarde encore. Comme $C_1$ reste chargé plus longtemps, $C_2$ peut atteindre $32\\,\\text{V}$ très tard dans l’alternance.\n\n- Avec le même potentiomètre de $220\\,\\text{k}\\Omega$, $\\alpha$ va de $18°$ à $167°$.\n- La lampe descend à $1\\,\\text{W}$ : l’extinction est quasi complète.\n- Le second réseau réduit aussi l’**hystérésis** du montage simple (la lampe s’allume et s’éteint pour deux positions différentes du bouton). Le simulateur part d’un état déchargé et ne la montre pas.\n\n[À retenir : le double RC élargit la plage de réglage sans changer de potentiomètre.]",
        ar: "### شبكة RC المزدوجة\nطور ثانٍ $R_2 = 10\\,\\text{k}\\Omega$ و$C_2 = 47\\,\\text{nF}$ يأخذ جهد $C_1$ ويؤخّره أكثر. ولأن $C_1$ يبقى مشحوناً مدّة أطول يستطيع $C_2$ أن يبلغ $32\\,\\text{V}$ متأخّراً جداً في نصف الموجة.\n\n- بالمقاومة المتغيّرة نفسها $220\\,\\text{k}\\Omega$ تمتدّ $\\alpha$ من $18°$ إلى $167°$.\n- ينزل المصباح إلى $1\\,\\text{W}$: انطفاء شبه تامّ.\n- تقلّل الشبكة الثانية أيضاً **التخلّف** في الدارة البسيطة (يضيء المصباح وينطفئ عند وضعين مختلفين للزر). تنطلق المحاكاة من حالة مفرّغة ولا تُظهره.\n\n[للتذكّر : توسّع RC المزدوجة مجال الضبط دون تغيير المقاومة المتغيّرة.]",
        en: "### The double RC network\nA second stage $R_2 = 10\\,\\text{k}\\Omega$, $C_2 = 47\\,\\text{nF}$ takes the voltage on $C_1$ and delays it further. Because $C_1$ stays charged longer, $C_2$ can reach $32\\,\\text{V}$ very late in the half-cycle.\n\n- With the same $220\\,\\text{k}\\Omega$ pot, $\\alpha$ ranges from $18°$ to $167°$.\n- The lamp goes down to $1\\,\\text{W}$: almost completely off.\n- The second network also reduces the simple circuit’s **hysteresis** (the lamp turns on and off at two different knob positions). The simulator starts from a discharged state and does not show it.\n\n[Key point : the double RC widens the adjustment range without changing the pot.]",
      },
    ],
    formula: '$\\varphi = \\arctan(\\omega R_a C_1) \\quad \\cdot \\quad |v_{C2}| \\geq V_{BO} = 32\\,\\text{V}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'dm2-trigger',
        pageRef: 'Ex. 2.1',
        title: t('Le condensateur C2 atteint 32 V', 'المكثّف C2 يبلغ 32 V', 'Capacitor C2 Reaches 32 V'),
        summary: t(
          'Mi-course : $v_{C2}$ croise $+32\\,\\text{V}$ à $89°$, puis $-32\\,\\text{V}$ à $269°$.',
          'منتصف المسار: يقطع $v_{C2}$ ‏$+32\\,\\text{V}$ عند $89°$ ثم $-32\\,\\text{V}$ عند $269°$.',
          'Mid-travel: $v_{C2}$ crosses $+32\\,\\text{V}$ at $89°$, then $-32\\,\\text{V}$ at $269°$.'
        ),
        howItWorks: t(
          '- Sur la sonde « Déclenchement », la courbe violette monte jusqu’à la ligne pointillée de $32\\,\\text{V}$.\n- Au basculement, $C_2$ se décharge en partie dans la gâchette : la courbe chute d’un coup.\n- Les deux alternances sont symétriques : le DB3 bascule à $\\pm 32\\,\\text{V}$.',
          '- على مسبار «القدح» يصعد المنحنى البنفسجي حتى الخط المنقّط $32\\,\\text{V}$.\n- عند الانقلاب يفرّغ $C_2$ جزءاً من شحنته في البوابة: يسقط المنحنى دفعة واحدة.\n- نصفا الموجة متناظران: ينقلب DB3 عند $\\pm 32\\,\\text{V}$.',
          '- On the “Trigger” probe, the violet curve rises to the dashed $32\\,\\text{V}$ line.\n- At breakover, $C_2$ partly discharges into the gate: the curve drops at once.\n- Both half-cycles are symmetric: the DB3 breaks over at $\\pm 32\\,\\text{V}$.'
        ),
        components: ['C1 100 nF', 'R2 10 kΩ', 'C2 47 nF'],
      },
      {
        id: 'dm2-single',
        pageRef: 'Ex. 2.2',
        title: t('Réseau simple : plage limitée', 'شبكة بسيطة: مجال محدود', 'Single Network: Limited Range'),
        summary: t(
          'Potentiomètre en butée : $\\alpha = 95°$ seulement, la lampe garde $222\\,\\text{W}$ ($44\\,\\%$).',
          'المقاومة المتغيّرة في حدّها: ‏$\\alpha = 95°$ فقط، ويحتفظ المصباح بـ $222\\,\\text{W}$ ($44\\,\\%$).',
          'Pot at its stop: $\\alpha = 95°$ only, the lamp keeps $222\\,\\text{W}$ ($44\\,\\%$).'
        ),
        howItWorks: t(
          '- $R_a = 223\\,\\text{k}\\Omega$ et $C_1 = 100\\,\\text{nF}$ : $\\omega R_a C_1 = 7$, l’amplitude sur $C_1$ tombe à $46\\,\\text{V}$.\n- Cette amplitude atteint encore $32\\,\\text{V}$, mais pas assez tard pour éteindre la lampe.\n- Pour descendre plus bas, il faudrait un potentiomètre plus gros… et la lampe s’éteindrait brusquement.',
          '- ‏$R_a = 223\\,\\text{k}\\Omega$ و$C_1 = 100\\,\\text{nF}$: ‏$\\omega R_a C_1 = 7$ وتنخفض السعة على $C_1$ إلى $46\\,\\text{V}$.\n- ما زالت هذه السعة تبلغ $32\\,\\text{V}$ لكن ليس متأخّراً بما يكفي لإطفاء المصباح.\n- للنزول أكثر يلزم مقاومة متغيّرة أكبر… فينطفئ المصباح فجأة.',
          '- $R_a = 223\\,\\text{k}\\Omega$ and $C_1 = 100\\,\\text{nF}$: $\\omega R_a C_1 = 7$, the amplitude on $C_1$ falls to $46\\,\\text{V}$.\n- This amplitude still reaches $32\\,\\text{V}$, but not late enough to dim the lamp out.\n- To go lower you would need a bigger pot… and the lamp would cut out abruptly.'
        ),
        components: ['RC simple', 'α max 95°'],
      },
      {
        id: 'dm2-double',
        pageRef: 'Ex. 2.3',
        title: t('Réseau double : α = 167°', 'شبكة مزدوجة: α = 167°', 'Double Network: α = 167°'),
        summary: t(
          'Même potentiomètre en butée : la lampe ne reçoit plus que $1\\,\\text{W}$.',
          'المقاومة المتغيّرة نفسها في حدّها: لا يتلقّى المصباح إلا $1\\,\\text{W}$.',
          'Same pot at its stop: the lamp now receives only $1\\,\\text{W}$.'
        ),
        howItWorks: t(
          '- $v_{C2}$ ne franchit $32\\,\\text{V}$ qu’à $167°$, juste avant la fin de l’alternance.\n- Le triac ne conduit que $13°$ par alternance : le filament reste à peine rouge.\n- Passez le sélecteur sur « RC simple » pour comparer les deux réseaux à potentiomètre égal.',
          '- لا يتجاوز $v_{C2}$ ‏$32\\,\\text{V}$ إلا عند $167°$ قبيل نهاية نصف الموجة.\n- لا يوصل الترياك إلا $13°$ في كل نصف موجة: يبقى الفتيل بالكاد أحمر.\n- بدّل المحدِّد إلى «RC بسيطة» لمقارنة الشبكتين بالمقاومة المتغيّرة نفسها.',
          '- $v_{C2}$ crosses $32\\,\\text{V}$ only at $167°$, just before the end of the half-cycle.\n- The triac conducts only $13°$ per half-cycle: the filament barely glows red.\n- Switch the selector to “Single RC” to compare both networks at the same pot setting.'
        ),
        components: ['RC double', 'α max 167°'],
      },
    ],
    prediction: {
      question: t(
        'Le DIAC est remplacé par un fil. Que se passe-t-il ?',
        'استُبدل DIAC بسلك. ماذا يحدث؟',
        'The DIAC is replaced by a wire. What happens?'
      ),
      options: [
        t('Rien : le DIAC ne sert qu’à protéger', 'لا شيء: لا يفيد DIAC إلا في الحماية', 'Nothing: the DIAC is only for protection'),
        t('Le triac s’amorce dès quelques volts, presque à 0°, avec un courant de gâchette faible et mal défini', 'يُقدح الترياك ابتداءً من بضعة فولتات تقريباً عند 0° بتيار بوابة ضعيف وغير محدّد', 'The triac fires from a few volts, nearly at 0°, with a weak, ill-defined gate current'),
        t('La lampe s’éteint', 'ينطفئ المصباح', 'The lamp goes out'),
      ],
      correctIndex: 1,
      explanation: t(
        'Sans seuil de $32\\,\\text{V}$, le condensateur alimente la gâchette en continu dès que sa tension dépasse $\\approx 1\\,\\text{V}$. L’amorçage n’est plus net et ne dépend presque plus du potentiomètre. Le DIAC transforme une tension qui monte lentement en **impulsion** franche.',
        'دون عتبة $32\\,\\text{V}$ يغذّي المكثّف البوابة باستمرار ما إن يتجاوز جهده $\\approx 1\\,\\text{V}$. لا يعود القدح واضحاً ولا يكاد يتعلّق بالمقاومة المتغيّرة. يحوّل DIAC جهداً يصعد ببطء إلى **نبضة** واضحة.',
        'Without the $32\\,\\text{V}$ threshold, the capacitor feeds the gate continuously as soon as its voltage exceeds $\\approx 1\\,\\text{V}$. Firing is no longer clean and barely depends on the pot. The DIAC turns a slowly rising voltage into a sharp **pulse**.'
      ),
    },
    teacherNote: t(
      'Faire relever $\\alpha$ pour cinq positions du potentiomètre, en RC simple puis en RC double, et tracer les deux courbes sur le même graphique.',
      'اطلب قياس $\\alpha$ لخمسة أوضاع للمقاومة المتغيّرة بـ RC بسيطة ثم مزدوجة ورسم المنحنيين على الرسم نفسه.',
      'Have students record $\\alpha$ for five pot positions, with single then double RC, and plot both curves on the same graph.'
    ),
  },
  // ------------------------------------------------------------------ 3 · Charge inductive
  {
    id: 3,
    slug: 'dimmer-inductive',
    pageRef: 'Cas 3 · Ventilateur et snubber',
    title: t('Ventilateur : charge inductive et snubber', 'المروحة: حمل حثّي وsnubber', 'Fan: Inductive Load and Snubber'),
    subtitle: t(
      'Le même variateur pilote un ventilateur de $60\\,\\text{W}$ ($\\cos\\varphi = 0{,}7$). Le courant continue après la fin de l’alternance de tension, et au blocage le triac subit un saut de tension brutal : le **snubber** $100\\,\\Omega$ + $100\\,\\text{nF}$ le ralentit.',
      'يقود مغيّر الإضاءة نفسه مروحة $60\\,\\text{W}$ ‏($\\cos\\varphi = 0.7$). يستمرّ التيار بعد نهاية نصف موجة الجهد، وعند الحجب يتعرّض الترياك لقفزة جهد مفاجئة: يبطّئها **الـ snubber** ‏$100\\,\\Omega$ + $100\\,\\text{nF}$.',
      'The same dimmer drives a $60\\,\\text{W}$ fan ($\\cos\\varphi = 0.7$). The current continues after the voltage half-cycle ends, and at turn-off the triac sees a sudden voltage jump: the $100\\,\\Omega$ + $100\\,\\text{nF}$ **snubber** slows it down.'
    ),
    analogyTitle: t('Le volant d’inertie', 'دولاب القصور الذاتي', 'The Flywheel'),
    analogyText: t(
      'Un volant lancé continue de tourner après qu’on a cessé de pousser.\n\n- L’inductance du moteur est ce volant : le courant ne s’arrête pas en même temps que la tension.\n- Quand il s’arrête enfin, la tension a déjà changé de signe : elle se présente d’un coup aux bornes du triac.\n- Le snubber est un frein doux qui étale ce choc.',
      'الدولاب المُطلق يستمرّ في الدوران بعد أن نكفّ عن دفعه.\n\n- حثّ المحرّك هو هذا الدولاب: لا يتوقّف التيار في الوقت نفسه مع الجهد.\n- وحين يتوقّف أخيراً يكون الجهد قد غيّر إشارته: يظهر دفعة واحدة على طرفي الترياك.\n- الـ snubber مكبح ليّن يوزّع هذه الصدمة.',
      'A spinning flywheel keeps turning after you stop pushing.\n\n- The motor’s inductance is that flywheel: the current does not stop at the same time as the voltage.\n- When it finally stops, the voltage has already changed sign: it appears all at once across the triac.\n- The snubber is a gentle brake that spreads out this shock.'
    ),
    theory: [
      {
        fr: "### Le courant en retard\nLe ventilateur est modélisé par $R = 432\\,\\Omega$ en série avec $L = 1{,}4\\,\\text{H}$ : déphasage $\\varphi = 45{,}6°$.\n\n- Le courant démarre à zéro à l’amorçage $\\alpha$, puis suit le secteur avec un retard.\n- Il ne s’annule qu’à l’angle d’**extinction** $\\beta > 180°$.\n- Si $\\alpha \\leq \\varphi$, le courant de l’alternance précédente n’est pas encore éteint : le triac conduit en permanence, le ventilateur est à pleine vitesse.\n\nLimite du modèle : un vrai moteur a aussi une force contre-électromotrice qui dépend de sa vitesse ; ici, c’est un simple circuit R-L.\n\n[Exemple : $\\alpha = 88°$, extinction à $\\beta = 215°$ : le triac conduit $127°$ par alternance.]\n\n[À retenir : sur charge inductive, le triac se bloque **après** le passage par zéro de la tension.]",
        ar: "### التيار المتأخّر\nتُمثَّل المروحة بـ $R = 432\\,\\Omega$ على التوالي مع $L = 1.4\\,\\text{H}$: انزياح $\\varphi = 45.6°$.\n\n- يبدأ التيار من الصفر عند القدح $\\alpha$ ثم يتبع الشبكة بتأخير.\n- لا ينعدم إلا عند زاوية **الانطفاء** $\\beta > 180°$.\n- إذا كانت $\\alpha \\leq \\varphi$ لا يكون تيار نصف الموجة السابق قد انطفأ بعد: يوصل الترياك باستمرار والمروحة بأقصى سرعة.\n\nحدود النموذج: للمحرّك الحقيقي أيضاً قوة محرّكة كهربائية عكسية تتعلّق بسرعته؛ هنا مجرّد دارة R-L.\n\n[مثال : ‏$\\alpha = 88°$ والانطفاء عند $\\beta = 215°$: يوصل الترياك $127°$ في كل نصف موجة.]\n\n[للتذكّر : على الحمل الحثّي ينحجب الترياك **بعد** مرور الجهد بالصفر.]",
        en: "### The lagging current\nThe fan is modelled as $R = 432\\,\\Omega$ in series with $L = 1.4\\,\\text{H}$: phase shift $\\varphi = 45.6°$.\n\n- The current starts at zero at firing $\\alpha$, then follows the mains with a lag.\n- It only reaches zero at the **extinction** angle $\\beta > 180°$.\n- If $\\alpha \\leq \\varphi$, the previous half-cycle’s current has not yet died out: the triac conducts continuously and the fan runs at full speed.\n\nModel limit: a real motor also has a back-EMF that depends on its speed; here it is a plain R-L circuit.\n\n[Example : $\\alpha = 88°$, extinction at $\\beta = 215°$: the triac conducts $127°$ per half-cycle.]\n\n[Key point : on an inductive load, the triac turns off **after** the voltage zero crossing.]",
      },
      {
        fr: "### Le (dV/dt) de commutation\nQuand le courant s’annule à $\\beta$, la tension secteur vaut déjà $V_{saut} = \\hat V \\sin(\\beta - 180°)$, soit environ $230\\,\\text{V}$ avec ce ventilateur. Elle apparaît d’un coup aux bornes du triac.\n\n- Sans snubber, seule la capacité parasite ($\\approx 50\\,\\text{pF}$) freine la montée : $dV/dt \\approx V_{saut}/\\sqrt{LC} = 25\\,\\text{V/µs}$.\n- Un triac standard ne tolère que $\\approx 5\\,\\text{V/µs}$ en commutation : il se **réamorce** sans impulsion de gâchette.\n- Avec $R_s = 100\\,\\Omega$, $C_s = 100\\,\\text{nF}$ : $dV/dt \\approx 0{,}5\\,\\text{V/µs}$.\n\nRevers du snubber : $C_s$ laisse passer $\\approx 7\\,\\text{mA}$ à $50\\,\\text{Hz}$ même triac bloqué, ce qui peut faire luire une petite lampe LED.\n\n[À retenir : sur moteur, snubber obligatoire, ou triac « snubberless » (BTA16-600**B**W).]",
        ar: "### ‏(dV/dt) التبديل\nحين ينعدم التيار عند $\\beta$ يكون جهد الشبكة قد بلغ $V_{saut} = \\hat V \\sin(\\beta - 180°)$، أي نحو $230\\,\\text{V}$ مع هذه المروحة. يظهر دفعة واحدة على طرفي الترياك.\n\n- دون snubber لا تبطّئ الصعود إلا السعة الطفيلية ($\\approx 50\\,\\text{pF}$): ‏$dV/dt \\approx V_{saut}/\\sqrt{LC} = 25\\,\\text{V/µs}$.\n- لا يتحمّل ترياك عادي إلا $\\approx 5\\,\\text{V/µs}$ عند التبديل: **يعود للقدح** دون نبضة بوابة.\n- مع $R_s = 100\\,\\Omega$ و$C_s = 100\\,\\text{nF}$: ‏$dV/dt \\approx 0.5\\,\\text{V/µs}$.\n\nعيب الـ snubber: يمرّر $C_s$ نحو $7\\,\\text{mA}$ عند $50\\,\\text{Hz}$ حتى والترياك محجوب، ما قد يجعل مصباح LED صغيراً يتوهّج.\n\n[للتذكّر : على المحرّك الـ snubber إلزامي، أو ترياك «snubberless» ‏(BTA16-600**B**W).]",
        en: "### Commutation (dV/dt)\nWhen the current reaches zero at $\\beta$, the mains voltage is already $V_{jump} = \\hat V \\sin(\\beta - 180°)$, about $230\\,\\text{V}$ with this fan. It appears all at once across the triac.\n\n- Without a snubber, only the stray capacitance ($\\approx 50\\,\\text{pF}$) slows the rise: $dV/dt \\approx V_{jump}/\\sqrt{LC} = 25\\,\\text{V/µs}$.\n- A standard triac only tolerates $\\approx 5\\,\\text{V/µs}$ at commutation: it **re-fires** without a gate pulse.\n- With $R_s = 100\\,\\Omega$, $C_s = 100\\,\\text{nF}$: $dV/dt \\approx 0.5\\,\\text{V/µs}$.\n\nDownside of the snubber: $C_s$ passes $\\approx 7\\,\\text{mA}$ at $50\\,\\text{Hz}$ even with the triac off, which can make a small LED lamp glow.\n\n[Key point : on a motor, a snubber is mandatory, or use a “snubberless” triac (BTA16-600**B**W).]",
      },
    ],
    formula: '$\\dfrac{dV}{dt} \\approx V_{saut} \\cdot \\max\\left(\\dfrac{R_s}{L}, \\dfrac{1}{\\sqrt{L C_s}}\\right) \\quad \\cdot \\quad \\varphi = \\arccos 0{,}7$',
    formulaVars: VARS,
    examples: [
      {
        id: 'dm3-fan',
        pageRef: 'Ex. 3.1',
        title: t('Ventilateur à mi-vitesse', 'مروحة بنصف السرعة', 'Fan at Half Speed'),
        summary: t(
          '$\\alpha = 88°$, $\\beta = 215°$ : $24{,}4\\,\\text{W}$ sur $60$, le courant déborde sur l’alternance suivante.',
          '$\\alpha = 88°$ و$\\beta = 215°$: ‏$24.4\\,\\text{W}$ من $60$، ويمتدّ التيار إلى نصف الموجة التالي.',
          '$\\alpha = 88°$, $\\beta = 215°$: $24.4\\,\\text{W}$ of $60$, the current spills into the next half-cycle.'
        ),
        howItWorks: t(
          '- Sur la sonde « Charge », la tension du ventilateur devient **négative** après $180°$ : c’est l’inductance qui pousse encore le courant.\n- Le facteur de puissance tombe à $0{,}45$.\n- La puissance n’obéit plus à la formule de la lampe : à même $\\alpha$, la lampe recevrait $51\\,\\%$.',
          '- على مسبار «الحمل» يصير جهد المروحة **سالباً** بعد $180°$: الحثّ هو الذي ما زال يدفع التيار.\n- ينخفض عامل القدرة إلى $0.45$.\n- لم تعد القدرة تتبع صيغة المصباح: عند $\\alpha$ نفسها يتلقّى المصباح $51\\,\\%$.',
          '- On the “Load” probe, the fan voltage goes **negative** after $180°$: the inductance is still pushing the current.\n- The power factor falls to $0.45$.\n- Power no longer follows the lamp formula: at the same $\\alpha$, the lamp would receive $51\\,\\%$.'
        ),
        components: ['L 1,4 H', 'β 215°'],
      },
      {
        id: 'dm3-full',
        pageRef: 'Ex. 3.2',
        title: t('α ≤ φ : pleine vitesse', 'α ≤ φ: سرعة كاملة', 'α ≤ φ: Full Speed'),
        summary: t(
          'Potentiomètre en butée : l’amorçage arrive avant l’extinction, le courant redevient sinusoïdal.',
          'المقاومة المتغيّرة في حدّها: يصل القدح قبل الانطفاء فيعود التيار جيبياً.',
          'Pot at its stop: firing comes before extinction, the current becomes sinusoidal again.'
        ),
        howItWorks: t(
          '- Le courant de l’alternance précédente s’éteint à $\\varphi = 45{,}6°$ ; l’impulsion suivante tombe au même endroit.\n- Le triac ne se bloque pratiquement plus : $60\\,\\text{W}$, $\\cos\\varphi = 0{,}70$, aucune harmonique.\n- Sur la sonde « Triac », $v_T$ reste à $\\approx \\pm 1\\,\\text{V}$.',
          '- ينطفئ تيار نصف الموجة السابق عند $\\varphi = 45.6°$؛ وتقع النبضة التالية في المكان نفسه.\n- لا يكاد الترياك ينحجب: ‏$60\\,\\text{W}$ و$\\cos\\varphi = 0.70$ دون توافقيات.\n- على مسبار «الترياك» يبقى $v_T$ عند $\\approx \\pm 1\\,\\text{V}$.',
          '- The previous half-cycle’s current dies out at $\\varphi = 45.6°$; the next pulse lands at the same point.\n- The triac practically no longer turns off: $60\\,\\text{W}$, $\\cos\\varphi = 0.70$, no harmonics.\n- On the “Triac” probe, $v_T$ stays at $\\approx \\pm 1\\,\\text{V}$.'
        ),
        components: ['φ 45,6°'],
      },
      {
        id: 'dm3-snubber',
        pageRef: 'Ex. 3.3',
        title: t('Le snubber au travail', 'الـ snubber يعمل', 'The Snubber at Work'),
        summary: t(
          'Au blocage, $dV/dt = 0{,}5\\,\\text{V/µs}$ : dix fois moins que la limite du triac.',
          'عند الحجب ‏$dV/dt = 0.5\\,\\text{V/µs}$: أقلّ بعشر مرّات من حدّ الترياك.',
          'At turn-off, $dV/dt = 0.5\\,\\text{V/µs}$: ten times below the triac’s limit.'
        ),
        howItWorks: t(
          '- Sur la sonde « Triac », $v_T$ saute de $\\approx 1\\,\\text{V}$ à la tension du secteur à l’instant $\\beta$.\n- Le condensateur $C_s$ absorbe ce saut : la montée dure quelques centaines de microsecondes au lieu de quelques microsecondes.\n- La carte « dV/dt au blocage » reste verte.',
          '- على مسبار «الترياك» يقفز $v_T$ من $\\approx 1\\,\\text{V}$ إلى جهد الشبكة في اللحظة $\\beta$.\n- يمتصّ المكثّف $C_s$ هذه القفزة: يدوم الصعود بضع مئات من الميكروثواني بدل بضع ميكروثوان.\n- تبقى بطاقة «dV/dt عند الحجب» خضراء.',
          '- On the “Triac” probe, $v_T$ jumps from $\\approx 1\\,\\text{V}$ to the mains voltage at instant $\\beta$.\n- Capacitor $C_s$ absorbs this jump: the rise takes a few hundred microseconds instead of a few microseconds.\n- The “dV/dt at turn-off” card stays green.'
        ),
        components: ['R_s 100 Ω', 'C_s 100 nF X2'],
      },
    ],
    prediction: {
      question: t(
        'Sur un moteur, quand le triac se bloque-t-il ?',
        'على محرّك، متى ينحجب الترياك؟',
        'On a motor, when does the triac turn off?'
      ),
      options: [
        t('Au passage par zéro de la tension', 'عند مرور الجهد بالصفر', 'At the voltage zero crossing'),
        t('Au passage par zéro du courant, après celui de la tension', 'عند مرور التيار بالصفر، بعد مرور الجهد', 'At the current zero crossing, after the voltage one'),
        t('Quand l’impulsion de gâchette s’arrête', 'حين تتوقّف نبضة البوابة', 'When the gate pulse stops'),
      ],
      correctIndex: 1,
      explanation: t(
        'Un triac verrouillé ne se bloque que lorsque son courant passe sous le courant de maintien. Avec une inductance, cela arrive après le zéro de tension, à l’angle $\\beta$ : la tension inverse est alors déjà là, d’où le saut de tension.',
        'لا ينحجب الترياك المقفل إلا حين ينخفض تياره تحت تيار المسك. ومع الحثّ يحدث ذلك بعد صفر الجهد عند الزاوية $\\beta$: يكون الجهد العكسي حاضراً حينها، ومن هنا قفزة الجهد.',
        'A latched triac only turns off when its current drops below the holding current. With an inductance, that happens after the voltage zero, at angle $\\beta$: the reverse voltage is already there, hence the voltage jump.'
      ),
    },
    teacherNote: t(
      'Les variateurs pour lampes ne sont pas faits pour les moteurs : vérifier la mention « charge inductive » sur la notice avant de brancher un ventilateur.',
      'مغيّرات إضاءة المصابيح ليست مصمّمة للمحرّكات: تحقّق من عبارة «حمل حثّي» في الكتيّب قبل توصيل مروحة.',
      'Lamp dimmers are not designed for motors: check for “inductive load” in the datasheet before connecting a fan.'
    ),
  },
  // ------------------------------------------------------------------ 4 · Harmoniques, antiparasitage, thermique
  {
    id: 4,
    slug: 'dimmer-emc',
    pageRef: 'Cas 4 · Harmoniques et thermique',
    title: t('Harmoniques, antiparasitage et dissipation', 'التوافقيات ومكافحة التشويش والتبديد', 'Harmonics, Suppression and Dissipation'),
    subtitle: t(
      'Couper la sinusoïde a un prix : le courant contient des harmoniques, chaque amorçage produit un front raide qui parasite la radio, et le triac chauffe. La self de $1\\,\\text{mH}$ et le radiateur répondent à ces deux derniers problèmes.',
      'لقطع الجيب ثمن: يحتوي التيار على توافقيات، وكل قدح يُحدث جبهة حادّة تشوّش على الراديو، ويسخن الترياك. الوشيعة $1\\,\\text{mH}$ والمشتّت يجيبان عن المشكلتين الأخيرتين.',
      'Cutting the sine wave has a price: the current contains harmonics, each firing creates a steep edge that interferes with radio, and the triac heats up. The $1\\,\\text{mH}$ choke and the heatsink address the last two problems.'
    ),
    analogyTitle: t('La porte qui claque', 'الباب الذي يُصفَق', 'The Slamming Door'),
    analogyText: t(
      'Ouvrir une porte d’un coup fait du bruit dans toute la maison.\n\n- Le front de courant à l’amorçage est ce claquement : il « s’entend » en radio AM.\n- Un groom de porte (la self) ralentit l’ouverture sans empêcher le passage.\n- Les gonds (le triac) s’usent et chauffent à chaque passage : il faut les graisser (le radiateur).',
      'فتح الباب دفعة واحدة يُحدث ضجيجاً في البيت كله.\n\n- جبهة التيار عند القدح هي هذه الصفقة: «تُسمع» في راديو AM.\n- مُغلِق الباب (الوشيعة) يبطّئ الفتح دون منع المرور.\n- المفصّلات (الترياك) تتآكل وتسخن عند كل مرور: يجب تشحيمها (المشتّت).',
      'Flinging a door open makes a noise throughout the house.\n\n- The current edge at firing is that slam: it can be “heard” on AM radio.\n- A door closer (the choke) slows the opening without blocking the way.\n- The hinges (the triac) wear and heat with each passage: they need grease (the heatsink).'
    ),
    theory: [
      {
        fr: "### Un courant riche en harmoniques\nLe courant découpé n’est plus une sinusoïde. Sa décomposition contient le fondamental à $50\\,\\text{Hz}$ et les rangs **impairs** $150$, $250$, $350\\,\\text{Hz}$…\n\n- À $\\alpha = 89°$ sur la lampe, l’harmonique 3 vaut $53\\,\\%$ du fondamental, et la distorsion totale $64\\,\\%$.\n- Le facteur de puissance tombe à $0{,}71$ alors que la charge est une résistance pure : la perte vient de la **forme** du courant, pas d’un déphasage.\n\n[À retenir : $\\text{PF} = P / (V \\cdot I_{eff})$ baisse avec la distorsion, même sur une charge résistive.]",
        ar: "### تيار غنيّ بالتوافقيات\nلم يعد التيار المقطّع جيبياً. يحتوي تحليله على الأساسي عند $50\\,\\text{Hz}$ والرتب **الفردية** $150$ و$250$ و$350\\,\\text{Hz}$…\n\n- عند $\\alpha = 89°$ على المصباح تساوي التوافقية 3 ‏$53\\,\\%$ من الأساسي، والتشويه الكلّي $64\\,\\%$.\n- ينخفض عامل القدرة إلى $0.71$ مع أن الحمل مقاومة خالصة: يأتي الضياع من **شكل** التيار لا من انزياح.\n\n[للتذكّر : ‏$\\text{PF} = P / (V \\cdot I_{eff})$ ينخفض مع التشويه حتى على حمل مقاوم.]",
        en: "### A harmonic-rich current\nThe chopped current is no longer a sine wave. Its decomposition contains the $50\\,\\text{Hz}$ fundamental and the **odd** orders $150$, $250$, $350\\,\\text{Hz}$…\n\n- At $\\alpha = 89°$ on the lamp, the 3rd harmonic is $53\\,\\%$ of the fundamental, and total distortion $64\\,\\%$.\n- The power factor falls to $0.71$ although the load is a pure resistor: the loss comes from the current’s **shape**, not from a phase shift.\n\n[Key point : $\\text{PF} = P / (V \\cdot I_{rms})$ drops with distortion, even on a resistive load.]",
      },
      {
        fr: "### Self d’antiparasitage et radiateur\n**Self** : à l’amorçage, le courant passerait de $0$ à plusieurs ampères en une microseconde. En série, $L = 1\\,\\text{mH}$ étale cette montée sur $t_r \\approx 2{,}2\\,L/R$ :\n\n- $21\\,\\text{µs}$ pour la lampe de $500\\,\\text{W}$ ($R = 106\\,\\Omega$) ;\n- $42\\,\\text{µs}$ pour $1\\,\\text{kW}$ ($R = 53\\,\\Omega$).\n\nUn condensateur X2 sur l’entrée complète le filtre.\n\n**Radiateur** : le triac dissipe environ $V_{T0} \\cdot I_{moy} + r_T \\cdot I_{eff}^2$. À $1\\,\\text{kW}$ en pleine onde, $3{,}7\\,\\text{W}$. Sur un radiateur de $6\\,\\text{°C/W}$, $T_j = 53\\,°\\text{C}$ ; sans radiateur ($60\\,\\text{°C/W}$), le calcul donnerait plus de $240\\,°\\text{C}$.\n\n[À retenir : au-delà de quelques centaines de watts, un triac sans radiateur est condamné.]",
        ar: "### وشيعة مكافحة التشويش والمشتّت\n**الوشيعة**: عند القدح ينتقل التيار من $0$ إلى عدّة أمبيرات في ميكروثانية. على التوالي توزّع $L = 1\\,\\text{mH}$ هذا الصعود على $t_r \\approx 2.2\\,L/R$:\n\n- ‏$21\\,\\text{µs}$ لمصباح $500\\,\\text{W}$ ‏($R = 106\\,\\Omega$)؛\n- ‏$42\\,\\text{µs}$ لـ $1\\,\\text{kW}$ ‏($R = 53\\,\\Omega$).\n\nيكمل مكثّف X2 على المدخل المرشّح.\n\n**المشتّت**: يبدّد الترياك نحو $V_{T0} \\cdot I_{moy} + r_T \\cdot I_{eff}^2$. عند $1\\,\\text{kW}$ بموجة كاملة ‏$3.7\\,\\text{W}$. على مشتّت $6\\,\\text{°C/W}$ تكون $T_j = 53\\,°\\text{C}$؛ ودون مشتّت ($60\\,\\text{°C/W}$) يعطي الحساب أكثر من $240\\,°\\text{C}$.\n\n[للتذكّر : فوق بضع مئات من الواط يكون الترياك دون مشتّت محكوماً عليه.]",
        en: "### Suppression choke and heatsink\n**Choke**: at firing, the current would go from $0$ to several amps in a microsecond. In series, $L = 1\\,\\text{mH}$ spreads this rise over $t_r \\approx 2.2\\,L/R$:\n\n- $21\\,\\text{µs}$ for the $500\\,\\text{W}$ lamp ($R = 106\\,\\Omega$);\n- $42\\,\\text{µs}$ for $1\\,\\text{kW}$ ($R = 53\\,\\Omega$).\n\nAn X2 capacitor on the input completes the filter.\n\n**Heatsink**: the triac dissipates about $V_{T0} \\cdot I_{avg} + r_T \\cdot I_{rms}^2$. At $1\\,\\text{kW}$ full wave, $3.7\\,\\text{W}$. On a $6\\,\\text{°C/W}$ heatsink, $T_j = 53\\,°\\text{C}$; without a heatsink ($60\\,\\text{°C/W}$), the calculation would give over $240\\,°\\text{C}$.\n\n[Key point : beyond a few hundred watts, a triac without a heatsink is doomed.]",
      },
    ],
    formula: '$\\text{PF} = \\dfrac{P}{V \\cdot I_{eff}} \\quad \\cdot \\quad t_r \\approx 2{,}2\\,\\dfrac{L}{R} \\quad \\cdot \\quad T_j = T_a + P_T \\sum R_{th}$',
    formulaVars: VARS,
    examples: [
      {
        id: 'dm4-harm',
        pageRef: 'Ex. 4.1',
        title: t('Spectre du courant à mi-course', 'طيف التيار في منتصف المسار', 'Current Spectrum at Mid-Travel'),
        summary: t(
          'H3 $= 53\\,\\%$, H5 $= 18\\,\\%$, H7 $= 18\\,\\%$ ; distorsion $64\\,\\%$, PF $0{,}71$.',
          'H3 ‏$= 53\\,\\%$ وH5 ‏$= 18\\,\\%$ وH7 ‏$= 18\\,\\%$؛ تشويه $64\\,\\%$ وPF ‏$0.71$.',
          'H3 $= 53\\,\\%$, H5 $= 18\\,\\%$, H7 $= 18\\,\\%$; distortion $64\\,\\%$, PF $0.71$.'
        ),
        howItWorks: t(
          '- Seuls les rangs impairs apparaissent : les deux alternances sont symétriques.\n- Un immeuble entier de variateurs à mi-course charge le neutre en harmonique 3.\n- Déplacez le potentiomètre : vers la pleine lumière, les harmoniques s’effondrent.',
          '- لا تظهر إلا الرتب الفردية: نصفا الموجة متناظران.\n- بناية كاملة من مغيّرات الإضاءة في منتصف مسارها تُثقل الحيادي بالتوافقية 3.\n- حرّك المقاومة المتغيّرة: نحو الإضاءة الكاملة تنهار التوافقيات.',
          '- Only odd orders appear: both half-cycles are symmetric.\n- A whole building of dimmers at mid-travel loads the neutral with 3rd harmonic.\n- Move the pot: towards full brightness, the harmonics collapse.'
        ),
        components: ['THD_I 64 %', 'PF 0,71'],
      },
      {
        id: 'dm4-1kw',
        pageRef: 'Ex. 4.2',
        title: t('1 kW à pleine puissance', '1 kW بالقدرة الكاملة', '1 kW at Full Power'),
        summary: t(
          '$4{,}3\\,\\text{A}$ efficaces, $3{,}7\\,\\text{W}$ dans le triac, $T_j = 53\\,°\\text{C}$ sur radiateur.',
          '$4.3\\,\\text{A}$ فعّالة و$3.7\\,\\text{W}$ في الترياك و$T_j = 53\\,°\\text{C}$ على المشتّت.',
          '$4.3\\,\\text{A}$ RMS, $3.7\\,\\text{W}$ in the triac, $T_j = 53\\,°\\text{C}$ on the heatsink.'
        ),
        howItWorks: t(
          '1. Chute de $\\approx 1\\,\\text{V}$ dans le triac × $3{,}9\\,\\text{A}$ moyens ≈ $3{,}3\\,\\text{W}$, plus $0{,}5\\,\\text{W}$ dans la résistance interne.\n2. Résistances thermiques en série : $1{,}2 + 0{,}5 + 6 = 7{,}7\\,\\text{°C/W}$.\n3. $25 + 3{,}7 \\times 7{,}7 = 53\\,°\\text{C}$ : marge confortable sous $125\\,°\\text{C}$.',
          '1. هبوط $\\approx 1\\,\\text{V}$ في الترياك × $3.9\\,\\text{A}$ متوسّطة ≈ $3.3\\,\\text{W}$، زائد $0.5\\,\\text{W}$ في المقاومة الداخلية.\n2. مقاومات حرارية على التوالي: $1.2 + 0.5 + 6 = 7.7\\,\\text{°C/W}$.\n3. ‏$25 + 3.7 \\times 7.7 = 53\\,°\\text{C}$: هامش مريح تحت $125\\,°\\text{C}$.',
          '1. $\\approx 1\\,\\text{V}$ drop in the triac × $3.9\\,\\text{A}$ average ≈ $3.3\\,\\text{W}$, plus $0.5\\,\\text{W}$ in the internal resistance.\n2. Thermal resistances in series: $1.2 + 0.5 + 6 = 7.7\\,\\text{°C/W}$.\n3. $25 + 3.7 \\times 7.7 = 53\\,°\\text{C}$: a comfortable margin below $125\\,°\\text{C}$.'
        ),
        components: ['BTA16-600', 'Radiateur 6 °C/W'],
      },
      {
        id: 'dm4-choke',
        pageRef: 'Ex. 4.3',
        title: t('1 kW à mi-course : rôle de la self', '1 kW في منتصف المسار: دور الوشيعة', '1 kW at Mid-Travel: the Choke’s Role'),
        summary: t(
          'Amorçage au sommet de l’alternance : $325\\,\\text{V}$ appliqués d’un coup, front étalé sur $42\\,\\text{µs}$.',
          'قدح عند قمّة نصف الموجة: ‏$325\\,\\text{V}$ تُطبَّق دفعة واحدة، وجبهة موزّعة على $42\\,\\text{µs}$.',
          'Firing at the peak of the half-cycle: $325\\,\\text{V}$ applied at once, edge spread over $42\\,\\text{µs}$.'
        ),
        howItWorks: t(
          '- À $\\alpha \\approx 90°$, le saut de courant est maximal : $325 / 53 = 6{,}1\\,\\text{A}$.\n- Sans self, ce front contiendrait des composantes jusqu’à plusieurs mégahertz, en pleine bande AM.\n- Le calcul de la carte « Calculs » donne le temps de montée pour la charge choisie.',
          '- عند $\\alpha \\approx 90°$ تكون قفزة التيار قصوى: $325 / 53 = 6.1\\,\\text{A}$.\n- دون وشيعة تحتوي هذه الجبهة على مركّبات حتى عدّة ميغاهرتز في قلب نطاق AM.\n- يعطي حساب بطاقة «الحسابات» زمن الصعود للحمل المختار.',
          '- At $\\alpha \\approx 90°$, the current step is largest: $325 / 53 = 6.1\\,\\text{A}$.\n- Without a choke, this edge would contain components up to several megahertz, right in the AM band.\n- The “Calculations” card gives the rise time for the chosen load.'
        ),
        components: ['L1 1 mH', 'C_X2 100 nF'],
      },
    ],
    prediction: {
      question: t(
        'Une lampe purement résistive sur gradateur à mi-course a un facteur de puissance…',
        'مصباح مقاوم خالص على مغيّر إضاءة في منتصف المسار له عامل قدرة…',
        'A purely resistive lamp on a dimmer at mid-travel has a power factor…'
      ),
      options: [t('égal à 1 : c’est une résistance', 'يساوي 1: إنها مقاومة', 'equal to 1: it is a resistor'), t('d’environ 0,7', 'نحو 0.7', 'of about 0.7'), t('nul', 'معدوم', 'of zero')],
      correctIndex: 1,
      explanation: t(
        'La tension du secteur reste sinusoïdale mais le courant ne l’est plus : $I_{eff}$ contient des harmoniques qui ne transportent aucune puissance moyenne. $P / (V \\cdot I_{eff}) = 0{,}71$ à $\\alpha = 89°$.',
        'يبقى جهد الشبكة جيبياً لكن التيار لم يعد كذلك: يحتوي $I_{eff}$ على توافقيات لا تنقل أيّ قدرة متوسّطة. ‏$P / (V \\cdot I_{eff}) = 0.71$ عند $\\alpha = 89°$.',
        'The mains voltage stays sinusoidal but the current does not: $I_{rms}$ contains harmonics that carry no average power. $P / (V \\cdot I_{rms}) = 0.71$ at $\\alpha = 89°$.'
      ),
    },
    teacherNote: t(
      'Expérience simple : un poste radio AM posé près d’un variateur à mi-course grésille ; il se tait à pleine lumière.',
      'تجربة بسيطة: جهاز راديو AM قرب مغيّر إضاءة في منتصف مساره يطقطق؛ ويصمت عند الإضاءة الكاملة.',
      'Simple experiment: an AM radio placed near a dimmer at mid-travel crackles; it falls silent at full brightness.'
    ),
  },
  // ------------------------------------------------------------------ 5 · Pannes
  {
    id: 5,
    slug: 'dimmer-faults',
    pageRef: 'Cas 5 · Pannes',
    title: t('Pannes du gradateur', 'أعطال مغيّر الإضاءة', 'Dimmer Faults'),
    subtitle: t(
      'Trois pannes réelles : triac claqué (lumière à fond), condensateur de déclenchement desséché (on ne peut plus baisser), snubber coupé sur un ventilateur (vitesse impossible à régler).',
      'ثلاثة أعطال حقيقية: ترياك منهار (إضاءة قصوى)، مكثّف قدح جافّ (لا يمكن الخفض)، snubber مقطوع على مروحة (سرعة لا يمكن ضبطها).',
      'Three real faults: blown triac (full brightness), dried-out trigger capacitor (cannot dim down), open snubber on a fan (speed cannot be set).'
    ),
    analogyTitle: t('Le robinet bloqué', 'الصنبور العالق', 'The Stuck Tap'),
    analogyText: t(
      'Un robinet peut tomber en panne de trois façons.\n\n- Bloqué grand ouvert : le triac en court-circuit.\n- Poignée qui patine : le condensateur desséché, on tourne mais rien ne change en bas de course.\n- Robinet qui se rouvre tout seul : le triac qui se réamorce sans ordre.',
      'قد يتعطّل الصنبور بثلاث طرق.\n\n- عالق مفتوحاً تماماً: الترياك في قصر.\n- مقبض ينزلق: المكثّف الجافّ، ندير لكن لا شيء يتغيّر في أسفل المسار.\n- صنبور ينفتح وحده: الترياك الذي يعود للقدح دون أمر.',
      'A tap can fail in three ways.\n\n- Stuck wide open: the shorted triac.\n- Slipping handle: the dried-out capacitor, you turn but nothing changes at the bottom of the travel.\n- A tap that reopens by itself: the triac re-firing without a command.'
    ),
    theory: [
      {
        fr: "### Le triac claqué\nUne surintensité (filament qui casse et forme un arc, court-circuit en aval) ou une surtension détruit la puce du triac, presque toujours en **court-circuit** MT1-MT2.\n\n- La lampe s’allume à pleine puissance dès qu’on ferme l’interrupteur.\n- Le potentiomètre n’a plus aucun effet ; le réseau RC ne voit plus de tension.\n- Mesure, **hors tension** : quelques ohms entre MT1 et MT2 au lieu de plusieurs mégohms.\n\n[À retenir : « lumière à fond, réglage sans effet » = triac en court-circuit, 9 fois sur 10.]",
        ar: "### الترياك المنهار\nتيار زائد (فتيل ينقطع ويُحدث قوساً، قصر في الأسفل) أو جهد زائد يتلف شريحة الترياك، وغالباً بـ **قصر** بين MT1 وMT2.\n\n- يضيء المصباح بكامل قدرته ما إن يُغلَق القاطع.\n- لم يعد للمقاومة المتغيّرة أيّ أثر؛ لا ترى شبكة RC أيّ جهد.\n- القياس **دون جهد**: بضعة أومات بين MT1 وMT2 بدل عدّة ميغاأوم.\n\n[للتذكّر : «إضاءة قصوى وضبط بلا أثر» = ترياك في قصر، 9 مرّات من 10.]",
        en: "### The blown triac\nAn overcurrent (a filament breaking and arcing, a short downstream) or a surge destroys the triac die, almost always as a **short** MT1-MT2.\n\n- The lamp comes on at full power as soon as the switch is closed.\n- The pot no longer has any effect; the RC network sees no voltage.\n- Measurement, **power off**: a few ohms between MT1 and MT2 instead of several megohms.\n\n[Key point : “full brightness, knob has no effect” = shorted triac, 9 times out of 10.]",
      },
      {
        fr: "### Condensateur desséché et snubber coupé\n**$C_1$ desséché** : un condensateur film ancien perd de la capacité. Ici, $100\\,\\text{nF} \\to 22\\,\\text{nF}$ : la constante de temps est divisée par 4,5, le retard maximal aussi.\n\n- Potentiomètre en butée : $\\alpha = 80°$ au lieu de $167°$ ;\n- la lampe ne descend plus sous $60\\,\\%$.\n\n**Snubber coupé** ($R_s$ ouverte) : sans effet visible sur une lampe, mais sur le ventilateur le triac se réamorce à chaque blocage ($dV/dt \\approx 25\\,\\text{V/µs}$). Le ventilateur tourne à pleine vitesse quel que soit le réglage.\n\n[À retenir : une panne de snubber ne se voit qu’avec une charge inductive.]",
        ar: "### مكثّف جافّ وsnubber مقطوع\n**$C_1$ جافّ**: يفقد مكثّف الفيلم القديم سعته. هنا $100\\,\\text{nF} \\to 22\\,\\text{nF}$: يُقسَم ثابت الزمن على 4.5 والتأخير الأقصى كذلك.\n\n- المقاومة المتغيّرة في حدّها: ‏$\\alpha = 80°$ بدل $167°$؛\n- لم يعد المصباح ينزل تحت $60\\,\\%$.\n\n**snubber مقطوع** ($R_s$ مفتوحة): دون أثر ظاهر على مصباح، لكن على المروحة يعود الترياك للقدح عند كل حجب ($dV/dt \\approx 25\\,\\text{V/µs}$). تدور المروحة بأقصى سرعة مهما كان الضبط.\n\n[للتذكّر : لا يُرى عطل الـ snubber إلا مع حمل حثّي.]",
        en: "### Dried-out capacitor and open snubber\n**$C_1$ dried out**: an old film capacitor loses capacitance. Here $100\\,\\text{nF} \\to 22\\,\\text{nF}$: the time constant is divided by 4.5, and so is the maximum delay.\n\n- Pot at its stop: $\\alpha = 80°$ instead of $167°$;\n- the lamp no longer goes below $60\\,\\%$.\n\n**Open snubber** ($R_s$ open): no visible effect on a lamp, but on the fan the triac re-fires at every turn-off ($dV/dt \\approx 25\\,\\text{V/µs}$). The fan runs at full speed whatever the setting.\n\n[Key point : a snubber fault only shows up with an inductive load.]",
      },
    ],
    formula: '$\\tau = R_a C_1 \\quad \\cdot \\quad R_{MT1\\text{-}MT2} \\ll 1\\,\\text{k}\\Omega$',
    formulaVars: VARS,
    examples: [
      {
        id: 'dm5-short',
        pageRef: 'Ex. 5.1',
        title: t('Triac en court-circuit', 'ترياك في قصر', 'Shorted Triac'),
        summary: t(
          'Potentiomètre presque au minimum, et pourtant $500\\,\\text{W}$ dans la lampe.',
          'المقاومة المتغيّرة قرب الأدنى، ومع ذلك $500\\,\\text{W}$ في المصباح.',
          'Pot almost at minimum, yet $500\\,\\text{W}$ in the lamp.'
        ),
        howItWorks: t(
          '- Sur la sonde « Charge », la courbe orange recouvre la sinusoïde du secteur.\n- Sur la sonde « Déclenchement », $C_2$ reste à zéro : le réseau RC est court-circuité.\n- Remplacement : BTA16-600B (ou BTA16-600BW, plus robuste en $dV/dt$).',
          '- على مسبار «الحمل» يغطّي المنحنى البرتقالي جيب الشبكة.\n- على مسبار «القدح» يبقى $C_2$ عند الصفر: شبكة RC مقصورة.\n- الاستبدال: BTA16-600B (أو BTA16-600BW الأمتن في $dV/dt$).',
          '- On the “Load” probe, the orange curve lies on the mains sine wave.\n- On the “Trigger” probe, $C_2$ stays at zero: the RC network is shorted.\n- Replacement: BTA16-600B (or BTA16-600BW, more robust in $dV/dt$).'
        ),
        components: ['BTA16-600 HS', 'R ≈ 0 Ω'],
      },
      {
        id: 'dm5-cdry',
        pageRef: 'Ex. 5.2',
        title: t('C1 desséché (22 nF)', 'C1 جافّ (22 nF)', 'C1 Dried Out (22 nF)'),
        summary: t(
          'Potentiomètre en butée : $\\alpha = 80°$, la lampe reste à $302\\,\\text{W}$ ($60\\,\\%$).',
          'المقاومة المتغيّرة في حدّها: ‏$\\alpha = 80°$، ويبقى المصباح عند $302\\,\\text{W}$ ‏($60\\,\\%$).',
          'Pot at its stop: $\\alpha = 80°$, the lamp stays at $302\\,\\text{W}$ ($60\\,\\%$).'
        ),
        howItWorks: t(
          '- La plage de réglage est écrasée vers le haut : seule la première partie de la course agit.\n- En pleine lumière, rien ne change ($\\alpha = 15°$) : le client se plaint seulement de « ne plus pouvoir baisser ».\n- Remplacement : condensateur film polyester $100\\,\\text{nF}$ $400\\,\\text{V}$.',
          '- ينضغط مجال الضبط نحو الأعلى: لا يعمل إلا الجزء الأول من المسار.\n- في الإضاءة الكاملة لا يتغيّر شيء ($\\alpha = 15°$): يشتكي الزبون فقط من «عدم القدرة على الخفض».\n- الاستبدال: مكثّف فيلم بوليستر $100\\,\\text{nF}$ ‏$400\\,\\text{V}$.',
          '- The adjustment range is squashed towards the top: only the first part of the travel works.\n- At full brightness nothing changes ($\\alpha = 15°$): the customer only complains about “not being able to dim down”.\n- Replacement: $100\\,\\text{nF}$ $400\\,\\text{V}$ polyester film capacitor.'
        ),
        components: ['C1 22 nF', 'α max 80°'],
      },
      {
        id: 'dm5-snub',
        pageRef: 'Ex. 5.3',
        title: t('Snubber coupé, ventilateur', 'snubber مقطوع، مروحة', 'Open Snubber, Fan'),
        summary: t(
          '$dV/dt = 25\\,\\text{V/µs}$ au blocage : le triac se réamorce, le ventilateur tourne à $60\\,\\text{W}$.',
          '$dV/dt = 25\\,\\text{V/µs}$ عند الحجب: يعود الترياك للقدح وتدور المروحة بـ $60\\,\\text{W}$.',
          '$dV/dt = 25\\,\\text{V/µs}$ at turn-off: the triac re-fires, the fan runs at $60\\,\\text{W}$.'
        ),
        howItWorks: t(
          '- Le potentiomètre est réglé comme à l’exemple 3.1 ($24{,}4\\,\\text{W}$ attendus).\n- À chaque passage par zéro du courant, le saut de tension réamorce le triac sans impulsion.\n- Sur la sonde « Triac », $v_T$ ne quitte plus $\\approx \\pm 1\\,\\text{V}$ : il ne se bloque jamais.',
          '- المقاومة المتغيّرة مضبوطة كما في المثال 3.1 (المتوقّع $24.4\\,\\text{W}$).\n- عند كل مرور للتيار بالصفر تعيد قفزة الجهد قدح الترياك دون نبضة.\n- على مسبار «الترياك» لا يغادر $v_T$ قيمة $\\approx \\pm 1\\,\\text{V}$: لا ينحجب أبداً.',
          '- The pot is set as in example 3.1 ($24.4\\,\\text{W}$ expected).\n- At each current zero crossing, the voltage jump re-fires the triac without a pulse.\n- On the “Triac” probe, $v_T$ never leaves $\\approx \\pm 1\\,\\text{V}$: it never turns off.'
        ),
        components: ['R_s ouverte', '(dV/dt)c 5 V/µs'],
      },
    ],
    prediction: {
      question: t(
        'Un variateur fonctionne parfaitement avec une lampe, mais pas avec un ventilateur qui reste à fond. Que suspecter ?',
        'مغيّر إضاءة يعمل جيّداً مع مصباح لكن ليس مع مروحة تبقى بأقصى سرعة. ماذا نشتبه؟',
        'A dimmer works perfectly with a lamp, but not with a fan that stays at full speed. What do you suspect?'
      ),
      options: [
        t('Le triac en court-circuit', 'الترياك في قصر', 'A shorted triac'),
        t('Le snubber ou un triac inadapté aux charges inductives', 'الـ snubber أو ترياك غير ملائم للأحمال الحثّية', 'The snubber, or a triac unsuited to inductive loads'),
        t('Le potentiomètre', 'المقاومة المتغيّرة', 'The pot'),
      ],
      correctIndex: 1,
      explanation: t(
        'Un triac en court-circuit allumerait aussi la lampe à fond. Ici, seul le ventilateur pose problème : c’est le saut de tension au blocage, propre aux charges inductives, qui réamorce le triac.',
        'الترياك في قصر يضيء المصباح أيضاً بأقصى قدرة. هنا المروحة وحدها هي المشكلة: قفزة الجهد عند الحجب، الخاصة بالأحمال الحثّية، هي التي تعيد قدح الترياك.',
        'A shorted triac would also run the lamp at full. Here only the fan misbehaves: it is the voltage jump at turn-off, specific to inductive loads, that re-fires the triac.'
      ),
    },
    teacherNote: t(
      'Méthode : toujours essayer le variateur sur une lampe à incandescence avant d’accuser la charge. Puis mesurer hors tension : triac, condensateur ($C$-mètre), résistance du snubber.',
      'الطريقة: جرّب مغيّر الإضاءة دائماً على مصباح متوهّج قبل اتّهام الحمل. ثم قِس دون جهد: الترياك والمكثّف (مقياس السعة) ومقاومة الـ snubber.',
      'Method: always try the dimmer on an incandescent lamp before blaming the load. Then measure power off: triac, capacitor (C-meter), snubber resistor.'
    ),
  },
];
